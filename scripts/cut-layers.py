"""Cut loose paper pieces out of the approved art, so scenes can be layered and moved.

Run: uv run --with pillow --with numpy --with opencv-python-headless scripts/cut-layers.py
Reads approved images only and writes src/assets/art/layers/. No image generation, no cost.

Each piece has a rough outline (in 2400px-wide coordinates) and a color rule; the rule finds the
real scissor edge inside the outline. HSV here is OpenCV's: hue 0-179, saturation and value 0-255.
"""
import json
from pathlib import Path

import cv2
import numpy as np

OUT = Path("src/assets/art/layers")
OUT.mkdir(parents=True, exist_ok=True)
approved = {
    a["id"]: a["stages"]["concept"]["image"]
    for a in json.loads(Path("art-pipeline/manifest.json").read_text(encoding="utf-8"))["assets"]
    if a.get("stages", {}).get("concept", {}).get("status") == "approved"
}


def warm(h, s, v):
    return ((h < 24) | (h > 170)) & (s > 60)


def yellow(h, s, v):
    return (h > 15) & (h < 35) & (s > 90)


def red(h, s, v):
    return ((h < 9) | (h > 172)) & (s > 140)


# name: (asset, output width, color rule, outline)
PIECES = {
    "woods_sun": ("scene_woods", 260, yellow, [(540, 80), (840, 80), (840, 380), (540, 380)]),
    "woods_flag": ("scene_woods", 360, warm, [(1405, 725), (1800, 725), (1800, 890), (1448, 890), (1448, 950), (1405, 950)]),
    "woods_fort": ("scene_woods", 900, warm, [(1070, 880), (1415, 880), (1415, 948), (1450, 948), (1450, 890), (1620, 890), (1620, 1180), (1720, 1180), (1720, 1400), (1070, 1400)]),
    "woods_spool": ("scene_woods", 300, warm, [(880, 1110), (1078, 1110), (1078, 1335), (880, 1335)]),
    "splat": ("fx_paint_splat", 600, red, None),
}

# Straight-edged props share colors with what is around them, so these are traced by hand (in 1800px-wide
# coordinates) and the edge is then snapped to the paper within a few pixels.
TRACED = {
    "castle_castle": ("scene_castle", 1000, [
        (895, 130), (907, 130), (1104, 184), (909, 228), (909, 285), (1006, 463), (977, 463), (977, 607), (973, 637), (1010, 637), (1010, 605), (1050, 605), (1050, 637),
        (1088, 637), (1088, 605), (1121, 605), (1128, 590), (1128, 516), (1108, 516), (1108, 408), (1142, 408), (1142, 440), (1175, 440), (1175, 408), (1209, 408), (1209, 440),
        (1243, 440), (1243, 408), (1277, 408), (1277, 516), (1257, 516), (1257, 620), (1274, 620), (1274, 590), (1314, 590), (1314, 697), (1294, 697), (1294, 1084), (1140, 1084),
        (1140, 1079), (692, 1080), (692, 1087), (535, 1087), (530, 704), (510, 704), (510, 598), (549, 598), (549, 629), (586, 629), (574, 513), (553, 511), (553, 406), (587, 406), (587, 438),
        (620, 438), (620, 406), (655, 406), (655, 437), (687, 437), (687, 406), (721, 406), (721, 511), (703, 513), (703, 608), (739, 608), (739, 640), (776, 640), (776, 609), (817, 609),
        (817, 637), (831, 637), (831, 463), (803, 463), (897, 285)]),
    "castle_crates_left": ("scene_castle", 460, [
        (283, 833), (383, 818), (485, 828), (487, 965), (512, 955), (603, 970), (603, 1112), (500, 1133), (409, 1116), (328, 1132), (231, 1115), (228, 975), (287, 965)]),
    "castle_crates_right": ("scene_castle", 560, [
        (1218, 838), (1304, 820), (1420, 830), (1422, 955), (1472, 963), (1535, 958), (1660, 970), (1658, 1115), (1597, 1136), (1516, 1130), (1482, 1163), (1334, 1152), (1334, 1140), (1245, 1143),
        (1143, 1125), (1143, 975), (1223, 965)]),
    "turf_stands": ("scene_turf", 1100, [
        (387, 132), (1418, 132), (1470, 178), (1470, 196), (1455, 198), (1446, 266), (1417, 236), (1409, 380), (1420, 402), (1322, 420), (1318, 570), (482, 570), (474, 415), (382, 402), (397, 380),
        (389, 236), (358, 266), (348, 199), (336, 196), (336, 178)]),
    "turf_barrels": ("scene_turf", 460, [
        (353, 420), (375, 407), (414, 403), (455, 407), (473, 418), (482, 638), (465, 650), (440, 655), (411, 654), (411, 725), (395, 738), (360, 745), (326, 743), (328, 825), (310, 841), (265, 848),
        (220, 844), (202, 832), (186, 622), (205, 605), (250, 596), (274, 596), (267, 508), (290, 492), (335, 485), (357, 486)]),
    "turf_cone": ("scene_turf", 260, [(137, 713), (233, 935), (215, 957), (185, 971), (150, 977), (105, 970), (78, 950)]),
    "turf_beam": ("scene_turf", 320, [
        (303, 885), (440, 714), (477, 715), (478, 745), (470, 757), (470, 803), (440, 803), (437, 797), (368, 893), (365, 947), (318, 947), (318, 922), (303, 918)]),
}


def load(asset):
    img = cv2.imread(approved[asset])
    return cv2.resize(img, (2400, round(img.shape[0] * 2400 / img.shape[1])), interpolation=cv2.INTER_AREA)


def save(name, img, mask, width):
    ys, xs = np.where(mask > 8)
    box = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    piece = np.dstack([img, mask])[box]
    scale = min(1, width / piece.shape[1])
    piece = cv2.resize(piece, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    out = OUT / f"{name}.webp"
    cv2.imwrite(str(out), piece, [cv2.IMWRITE_WEBP_QUALITY, 86])
    print(f"{out.name:26} {piece.shape[1]}x{piece.shape[0]}  {out.stat().st_size // 1024} KB")


for name, (asset, width, outline) in TRACED.items():
    img = load(asset)
    k = 2400 / 1800
    if name == "castle_castle":
        # The crates hide the feet of both towers: refill them with clean paper from the left tower.
        clean = img[int(836 * k):int(950 * k), int(540 * k):int(684 * k)].copy()
        for x0, x1, y0 in ((530, 690, 950), (1143, 1296, 816)):
            y, flip = int(y0 * k), False
            while y < 1090 * k:
                part = clean[::-1] if flip else clean
                h, w = min(part.shape[0], int(1090 * k) - y), int((x1 - x0) * k)
                img[y:y + h, int(x0 * k):int(x0 * k) + w] = cv2.resize(part, (w, part.shape[0]))[:h]
                y, flip = y + part.shape[0], not flip
    area = np.zeros(img.shape[:2], np.uint8)
    cv2.fillPoly(area, [np.array([(x * k, y * k) for x, y in outline], np.int32)], 255)
    if name != "castle_castle":
        guess = np.full(area.shape, cv2.GC_BGD, np.uint8)
        guess[cv2.dilate(area, np.ones((9, 9), np.uint8)) > 0] = cv2.GC_PR_BGD
        guess[area > 0] = cv2.GC_PR_FGD
        guess[cv2.erode(area, np.ones((17, 17), np.uint8)) > 0] = cv2.GC_FGD
        cv2.grabCut(img, guess, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
        area = np.where((guess == cv2.GC_FGD) | (guess == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        area = cv2.morphologyEx(area, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    save(name, img, cv2.GaussianBlur(cv2.erode(area, np.ones((3, 3), np.uint8)), (3, 3), 0), width)

for name, (asset, width, rule, outline) in PIECES.items():
    img = load(asset)
    area = np.zeros(img.shape[:2], np.uint8)
    cv2.fillPoly(area, [np.array(outline or [(0, 0), (2399, 0), (2399, 2399), (0, 2399)], np.int32)], 255)
    h, s, v = [c.astype(int) for c in cv2.split(cv2.cvtColor(cv2.GaussianBlur(img, (5, 5), 0), cv2.COLOR_BGR2HSV))]
    mask = np.where(rule(h, s, v) & (area > 0), 255, 0).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    # Keep the largest shape, and fill pinholes but not real openings such as the fort door.
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask)
    mask = np.where(labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(255 - mask)
    for i in range(1, count):
        if stats[i, cv2.CC_STAT_AREA] < 2500:
            mask[labels == i] = 255
    # Trim the pale fringe, then soften the edge by a pixel.
    save(name, img, cv2.GaussianBlur(cv2.erode(mask, np.ones((3, 3), np.uint8)), (3, 3), 0), width)
