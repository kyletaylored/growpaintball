"""Draws the logo files from one set of shapes. The letters are Bowlby One, saved as outlines.

Run from the repo root:
  uv run --with shapely,fonttools,brotli python scripts/build-logo.py
Writes src/assets/logo/*.svg and public/favicon.svg.
"""
import json
import math
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from shapely import affinity
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union

tokens = {t["name"]: t["value"]["recreational"] for t in json.loads(Path("design/tokens.json").read_text("utf8"))["color"]["tokens"]}
LEAF, SUN, PAPER, INK = tokens["scene-near"], tokens["sun"], tokens["paper-raised"], tokens["ink"]
PAINT = "#3f7fdc"  # The logo's own blue; it isn't a site token.
FONT = TTFont("src/assets/fonts/BowlbyOne-Regular.woff2")
OUT = Path("src/assets/logo")

# Paint arms: angle, reach, size of the round end, neck. Uneven on purpose, or it looks like a gear.
ARMS = [(14, 108, 15, 9), (48, 86, 9, 7), (-22, 86, 8, 8), (-52, 112, 17, 10), (-98, 90, 9, 8),
        (-128, 108, 14, 9), (-166, 84, 8, 8), (166, 110, 16, 10), (128, 92, 10, 8)]


def splat(cx, cy, k, core=(63, 59), squash=.94):
    parts = [affinity.translate(affinity.scale(Point(0, 0).buffer(1, quad_segs=32), core[0] * k, core[1] * k), cx, cy)]
    for angle, reach, bulb, neck in ARMS:
        c, s = math.cos(math.radians(angle)), math.sin(math.radians(angle)) * squash
        end = (cx + reach * k * c, cy - reach * k * s)
        root = (cx + core[0] * k * .6 * c, cy - core[1] * k * .6 * s)
        n = math.hypot(end[0] - root[0], end[1] - root[1])
        px, py = -(end[1] - root[1]) / n * neck * k, (end[0] - root[0]) / n * neck * k
        parts += [Polygon([(root[0] + px * 2, root[1] + py * 2), (end[0] + px * .7, end[1] + py * .7),
                           (end[0] - px * .7, end[1] - py * .7), (root[0] - px * 2, root[1] - py * 2)]),
                  Point(end).buffer(bulb * k)]
    return unary_union(parts).buffer(13 * k).buffer(-13 * k).simplify(.7 * k)


def leaf(base, tip, bulge, tolerance, skew=.42):
    dx, dy = tip[0] - base[0], tip[1] - base[1]
    length, power = math.hypot(dx, dy), math.log(.5) / math.log(skew)
    side = lambda s, b: [(length * t, s * b * math.sin(math.pi * t ** power) ** .8) for t in (i / 40 for i in range(41))]
    shape = Polygon(side(1, bulge[0]) + side(-1, bulge[1])[::-1]).buffer(0)
    shape = affinity.rotate(shape, math.degrees(math.atan2(dy, dx)), origin=(0, 0))
    return affinity.translate(shape, *base).simplify(tolerance)


def symbol(cx=0, cy=0, k=1.0, height=74):
    """Splat, stem, big leaf, small leaf."""
    x, y, h = cx - 2 * k, cy + 34 * k, height * k
    stem = Polygon([(x - 12 * k, y), (x - 12 * k, y - h * .5), (x - 6 * k, y - h), (x + 12 * k, y - h),
                    (x + 8 * k, y - h * .5), (x + 10 * k, y + 1 * k)])
    big = leaf((x, y - h + 10 * k), (x + 82 * k, y - h - 88 * k), (33 * k, 31 * k), .6 * k)
    small = leaf((x + 4 * k, y - h + 13 * k), (x - 72 * k, y - h - 52 * k), (27 * k, 27 * k), .6 * k)
    return splat(cx, cy, k), stem, big, small


def d(shape):
    out = ""
    for p in getattr(shape, "geoms", [shape]):
        for ring in [p.exterior, *p.interiors]:
            out += "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in list(ring.coords)[:-1]) + "Z"
    return out


def letters(word, size, x=0.0, y=0.0):
    glyphs, cmap, scale = FONT.getGlyphSet(), FONT.getBestCmap(), size / FONT["head"].unitsPerEm
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    for ch in word:
        glyph = glyphs[cmap[ord(ch)]]
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, y)))
        x += glyph.width * scale
    return pen.getCommands(), x


path = lambda data, fill: f'<path fill="{fill}" d="{data}"/>'
backing = lambda shapes, by: unary_union(shapes).buffer(by).buffer(by * .7).buffer(-by * .7).simplify(.3)


def paint(shapes):
    s, stem, big, small = shapes
    return path(d(s), PAINT) + path(d(unary_union([stem, big])), LEAF) + path(d(small), SUN)


def single(shapes, gap, fill):
    """One color: thin gaps keep the parts apart."""
    s, stem, big, small = shapes
    plant = unary_union([stem, big]).difference(small.buffer(gap))
    return path(d(s.difference(unary_union([plant, small]).buffer(gap))) + d(plant) + d(small), fill)


def wordmark(style, ink):
    size, k, room = 150, .62, 8 if style == "backed" else 4
    first, x = letters("GR", size)
    shapes = symbol(0, -53, k, 88)
    move = x + room - shapes[0].bounds[0]
    shapes = [affinity.translate(s, move, 0) for s in shapes]
    last, width = letters("W", size, shapes[0].bounds[2] + room)
    fit = size * width / letters("PAINTBALL", size)[1]
    second, _ = letters("PAINTBALL", fit, 0, fit * .85)
    body = path(first + last + second, ink)
    if style == "single":
        body += single(shapes, 3, ink)
    else:
        body += (path(d(backing(shapes, 6)), ink) if style == "backed" else "") + paint(shapes)
    top = unary_union(shapes).bounds[1] - 8
    # The W leans out past its own width, so leave room on both sides.
    return body, (-8, top, width + 16, fit * .85 + 6 - top)


def save(target, body, box, extra=""):
    x, y, w, h = box
    Path(target).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:.0f} {y:.0f} {w:.0f} {h:.0f}"{extra}>{body}</svg>\n', "utf8")
    print(f"wrote {target} ({len(body) // 1024 + 1} KB, {w:.0f} x {h:.0f})")


def square(shapes, pad):
    x0, y0, x1, y1 = unary_union(shapes).bounds
    side = max(x1 - x0, y1 - y0) + pad * 2
    return ((x0 + x1 - side) / 2, (y0 + y1 - side) / 2, side, side)


OUT.mkdir(parents=True, exist_ok=True)
save(OUT / "logo.svg", *wordmark("plain", INK))
# currentColor lets a page set the letter color with CSS (see .wordmark svg); the attribute is for the file on its own.
save(OUT / "logo-on-color.svg", *wordmark("backed", "currentColor"), f' color="{PAPER}"')
save(OUT / "logo-one-color-dark.svg", *wordmark("single", INK))
save(OUT / "logo-one-color-white.svg", *wordmark("single", "#ffffff"))
mark = symbol()
save(OUT / "symbol.svg", paint(mark), square(mark, 8))
save(OUT / "symbol-on-color.svg", path(d(backing(mark, 11)), PAPER) + paint(mark), square(mark, 14))
save(OUT / "symbol-one-color-dark.svg", single(mark, 5, INK), square(mark, 8))
save(OUT / "symbol-one-color-white.svg", single(mark, 5, "#ffffff"), square(mark, 8))
Path("public").mkdir(exist_ok=True)
save("public/favicon.svg", path(d(backing(mark, 9)), PAPER) + paint(mark), square(mark, 10))
