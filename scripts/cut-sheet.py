"""Cut an approved asset sheet into loose pieces.

Run: uv run --with numpy --with opencv-python-headless scripts/cut-sheet.py sheet_woods
Finds every piece by its distance from the sheet's flat key color, reads them left to right in two rows,
and writes src/assets/art/layers/<set>_<name>.webp. Refuses a sheet that isn't approved, unless --trial DIR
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
    "sheet_turf": ["kid_pink", "kid_yellow", "wedge", "can", "beam", "cone", "pennants", "splat"],
}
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
    out = OUT / f"{sheet.removeprefix('sheet_')}_{name}.webp"
    cv2.imwrite(str(out), piece, [cv2.IMWRITE_WEBP_QUALITY, 86])
    print(f"{out.name:26} {piece.shape[1]}x{piece.shape[0]}  {out.stat().st_size // 1024} KB")
