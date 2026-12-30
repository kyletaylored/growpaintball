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
from shapely.geometry import Polygon
from shapely.ops import unary_union

tokens = {t["name"]: t["value"]["recreational"] for t in json.loads(Path("design/tokens.json").read_text("utf8"))["color"]["tokens"]}
LEAF, SUN, PAPER, INK = tokens["scene-near"], tokens["sun"], tokens["paper-raised"], tokens["ink"]
PAINT = "#3f7fdc"  # The logo's own blue; it isn't a site token.
FONT = TTFont("src/assets/fonts/BowlbyOne-Regular.woff2")
OUT = Path("src/assets/logo")

TILT = -15  # The seam leans; level, it looks like a game logo.


def leaf(base, tip, bulge, tolerance, skew=.42):
    dx, dy = tip[0] - base[0], tip[1] - base[1]
    length, power = math.hypot(dx, dy), math.log(.5) / math.log(skew)
    side = lambda s, b: [(length * t, s * b * math.sin(math.pi * t ** power) ** .8) for t in (i / 40 for i in range(41))]
    shape = Polygon(side(1, bulge[0]) + side(-1, bulge[1])[::-1]).buffer(0)
    shape = affinity.rotate(shape, math.degrees(math.atan2(dy, dx)), origin=(0, 0))
    return affinity.translate(shape, *base).simplify(tolerance)


def symbol(cx=0, cy=0, r=100):
    """A two-tone paintball split like a seed: lower shell, cracked upper shell, sprout."""
    k = r / 80
    at = lambda points: Polygon([(cx + x * k, cy + y * k) for x, y in points])
    lean = lambda shape: affinity.rotate(shape, TILT, origin=(cx, cy))
    # A circle cut with scissors: 22 short straight edges, very slightly uneven.
    wobble = [0, .5, -.6, .3, -.2, .7, -.5, .1, -.7, .4, 0]
    ball = at([(80 * (1 + wobble[i % 11] / 100) * math.cos(math.tau * i / 22), 80 * (1 + wobble[i % 11] / 100) * math.sin(math.tau * i / 22)) for i in range(22)])
    below, seam = lean(at([(-400, 0), (400, 0), (400, 400), (-400, 400)])), lean(at([(-400, -3.6), (400, -3.6), (400, 3.6), (-400, 3.6)]))
    crack = at([(-38, -95), (-14, 8), (14, 8), (32, -95)])
    stem = at([(-9, 4), (-9, -60), (-6, -104), (9, -104), (8, -60), (10, 2)]).difference(below).difference(seam)
    big = leaf((cx - k, cy - 94 * k), (cx + 66 * k, cy - 166 * k), (27 * k, 25 * k), .5 * k)
    small = leaf((cx + 4 * k, cy - 91 * k), (cx - 62 * k, cy - 136 * k), (22 * k, 22 * k), .5 * k)
    sprout = unary_union([part.buffer(.05) for part in (stem, big, small)]).simplify(.1)
    return ball.intersection(below).difference(seam), ball.difference(below).difference(seam).difference(crack), sprout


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
    lower, upper, sprout = shapes
    return path(d(lower), SUN) + path(d(upper), PAINT) + path(d(sprout), LEAF)


def single(shapes, fill):
    """One color works as is, because the seam and the crack keep the parts apart."""
    return path("".join(d(s) for s in shapes), fill)


def wordmark(style, ink):
    size, room = 150, 8 if style == "backed" else 5
    first, x = letters("GR", size)
    shapes = symbol(x + room + 54, -53, 54)
    last, width = letters("W", size, x + (room + 54) * 2)
    fit = size * width / letters("PAINTBALL", size)[1]
    second, _ = letters("PAINTBALL", fit, 0, fit * .85)
    body = path(first + last + second, ink)
    if style == "single":
        body += single(shapes, ink)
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
save(OUT / "symbol-one-color-dark.svg", single(mark, INK), square(mark, 8))
save(OUT / "symbol-one-color-white.svg", single(mark, "#ffffff"), square(mark, 8))
Path("public").mkdir(exist_ok=True)
save("public/favicon.svg", path(d(backing(mark, 9)), PAPER) + paint(mark), square(mark, 10))
