"""Cut an approved asset sheet into loose pieces.

Run: uv run --with numpy --with opencv-python-headless scripts/cut-sheet.py sheet_woods
Finds every piece by its distance from the sheet's flat key color, reads them left to right in two rows,
and writes src/assets/art/layers/<set>_<name>.webp. Delete the pieces the site does not use. Refuses a sheet that isn't approved, unless --trial DIR
is given, which writes to that folder instead so the cutouts can be judged first.
"""
import json
import sys
from pathlib import Path

import cv2
import numpy as np

NAMES = {
    "sheet_woods": ["kid_yellow", "kid_red", "pine_tall", "pine_wide", "bush", "logs", "wall", "splat"],
    "sheet_castle": ["kid_orange", "kid_plum", "tower", "pennant", "wall", "crates", "ridge", "splat"],
    "sheet_referee": ["head", "body", "upper_arm", "forearm_open", "forearm_point", "forearm_fist"],
    "sheet_turf": ["kid_pink", "kid_yellow", "wedge", "can", "beam", "cone", "pennants", "splat"],
}
# The turf masks were generated without a lens, so eyes looked unprotected. Kyle asked for lenses, 2026-12-29.
# Traced around each opening, in the finished cutout's pixels.
LENSES = {
    "turf_kid_pink": [(101, 110), (103, 106), (111, 103), (189, 101), (196, 101), (199, 118), (196, 138), (191, 138), (172, 162), (164, 164), (140, 159), (107, 145), (101, 137)],
    "turf_kid_yellow": [(91, 81), (92, 76), (97, 73), (191, 69), (193, 69), (196, 88), (190, 109), (185, 110), (167, 134), (157, 137), (132, 132), (95, 116), (91, 112)],
}
LENS_BGR = np.float32([240, 224, 206])
# Curved blue pieces that picked up green light from the backdrop along their sides.
GREEN_CAST = {"turf_cone"}
# The referee's shirt came with short sleeves and a white back collar. Cut along this outline, so the jointed arms
# replace the sleeves and the neck shows inside the collar. In the finished cutout's pixels.
OUTLINES = {
    "referee_body": [(190, 40), (262, 14), (299, 3), (359, 79), (423, 2), (452, 14), (526, 40), (540, 130), (545, 210), (556, 556),
                     (384, 556), (384, 720), (334, 720), (334, 556), (163, 556), (170, 210), (176, 130)],
}
# (from row, to row, times): repeats part of a popsicle stick, so it reaches down behind the bushes.
LONGER_STICK = {"referee_body": (600, 700, 4)}


def cut_outline(piece, points):
    big = np.zeros((piece.shape[0] * 4, piece.shape[1] * 4), np.uint8)
    cv2.fillPoly(big, [np.int32(np.float32(points) * 4)], 255)
    keep = cv2.resize(big, piece.shape[1::-1], interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    out = piece.copy()
    out[..., 3] = (out[..., 3] * keep).astype(np.uint8)
    return out


def add_lens(piece, points):
    """Lay one sheet of pale blue over the opening, with a lighter strip as its shine."""
    def cover(shape, strength):
        big = np.zeros((piece.shape[0] * 4, piece.shape[1] * 4), np.uint8)
        cv2.fillPoly(big, [np.int32(np.float32(shape) * 4)], 255)
        return cv2.resize(big, piece.shape[1::-1], interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255 * strength
    out = piece.astype(np.float32)
    lens = cover(points, 0.86)
    out[..., :3] = out[..., :3] * (1 - lens) + LENS_BGR * lens
    out[..., 3:] = np.maximum(out[..., 3:], cover(points, 1) * 255)
    left, top = np.min(points, axis=0)
    right, bottom = np.max(points, axis=0)
    wide = right - left
    strip = [(left + wide * .62, top), (left + wide * .76, top), (left + wide * .52, bottom), (left + wide * .38, bottom)]
    shine = cover(strip, 0.45) * cover(points, 1)
    out[..., :3] = out[..., :3] * (1 - shine) + 255 * shine
    return out.astype(np.uint8)


sheet = sys.argv[1]
trial = Path(sys.argv[3]) if sys.argv[2:3] == ["--trial"] else None
asset = next(a for a in json.loads(Path("art-pipeline/manifest.json").read_text(encoding="utf-8"))["assets"] if a["id"] == sheet)
stage = asset["stages"]["concept"]
if stage["status"] != "approved" and not trial:
    sys.exit(f"{sheet} is not approved")
OUT = trial or Path("src/assets/art/layers")
OUT.mkdir(parents=True, exist_ok=True)

img = cv2.imread(stage["image"]).astype(np.float32)
key = np.median(np.concatenate([img[:40].reshape(-1, 3), img[-40:].reshape(-1, 3)]), axis=0)
# How much key color each pixel holds. A shadow on the backdrop is only darker key color, so it counts as backdrop.
strong = key > 128
excess = img[..., strong].min(axis=2) - img[..., ~strong].max(axis=2)
share = excess / np.maximum(img[..., strong].max(axis=2), 1)
full = (key[strong].min() - key[~strong].max()) / key[strong].max()
alpha = np.clip((0.62 - share / full) / 0.34, 0, 1)
# Take the key's tint out of the soft edge only, so colors inside a piece stay as they are.
edge = cv2.dilate((alpha < 0.5).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
clean = img.copy()
for c in np.where(strong)[0]:
    clean[..., c] = np.where(edge & (excess > 0), np.minimum(img[..., c], img[..., ~strong].max(axis=2) + 6), img[..., c])
solid = cv2.morphologyEx((alpha > 0.5).astype(np.uint8), cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
count, labels, stats, centers = cv2.connectedComponentsWithStats(solid)
big = [i for i in range(1, count) if stats[i, cv2.CC_STAT_AREA] > img.shape[0] * img.shape[1] * 0.002]
big.sort(key=lambda i: (centers[i][1] > img.shape[0] / 2, centers[i][0]))
names = NAMES[sheet]
if len(big) != len(names):
    sys.exit(f"expected {len(names)} pieces, found {len(big)}: pieces may touch")
for name, i in zip(names, big):
    near = cv2.dilate((labels == i).astype(np.uint8), np.ones((9, 9), np.uint8))
    a = (cv2.erode(alpha * near, np.ones((3, 3), np.uint8)) * 255).astype(np.uint8)
    ys, xs = np.where(a > 8)
    box = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    piece = np.dstack([clean.astype(np.uint8), a])[box]
    scale = min(1, 760 / max(piece.shape[:2]))
    piece = cv2.resize(piece, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    name = f"{sheet.removeprefix('sheet_')}_{name}"
    if name in GREEN_CAST:
        b, g, r = (piece[..., c].astype(np.float32) for c in range(3))
        piece[..., 1] = np.where(b > r, np.minimum(g, r + 0.46 * (b - r)), g).astype(np.uint8)
    if name in LENSES:
        piece = add_lens(piece, LENSES[name])
    if name in OUTLINES:
        piece = cut_outline(piece, OUTLINES[name])
    if name in LONGER_STICK:
        top, bottom, times = LONGER_STICK[name]
        part = piece[top:bottom]
        # Every other copy is flipped, so the wood grain meets at each join.
        piece = np.vstack([piece[:bottom]] + [part[::-1] if i % 2 == 0 else part for i in range(times)])
    out = OUT / f"{name}.webp"
    cv2.imwrite(str(out), piece, [cv2.IMWRITE_WEBP_QUALITY, 86])
    print(f"{out.name:26} {piece.shape[1]}x{piece.shape[0]}  {out.stat().st_size // 1024} KB")
