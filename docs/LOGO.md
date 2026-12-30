# Logo

The logo says "something is growing here" and "paintball" at the same moment. The "o" in Grow is a two-tone paintball that has split open like a seed, with a sprout growing from the seam. On its own, the paintball and sprout are the symbol.

It's flat, with small straight facets as if cut with scissors. Paper texture belongs in the artwork and on mockups, not in the logo files.

## Files

All are in `src/assets/logo/`, with the letters saved as outlines, so no font is needed.

| Use | File |
| --- | --- |
| On white or light paper | `logo.svg` |
| On green, dark or photos | `logo-on-color.svg` |
| One color, for stamps, embroidery and engraving | `logo-one-color-dark.svg`, `logo-one-color-white.svg` |
| Small or square spaces | `symbol.svg`, `symbol-on-color.svg`, and one-color versions |
| Browser tab and phone home screen | `public/favicon.svg`, `public/apple-touch-icon.png` |

To change the drawing, edit `scripts/build-logo.py`, then run these. The second redraws the shop mockups and the phone icon. Don't edit the SVG files by hand.

```
uv run --with shapely,fonttools,brotli python scripts/build-logo.py
npm run merch
```

## Using it

- Leave clear space around it of at least half the ball's width.
- Use the full logo at 104px wide or more, and the symbol below that.
- On yellow, blue or green, use `symbol-on-color.svg` or a one-color version; without the paper edge, part of the ball or sprout disappears.
- Keep blue on top and the seam tilted. Yellow on top looks like an orange, and a level seam looks like a game logo.
- Don't recolor the parts, tilt the full logo on the site, or add shadows and outlines.
- Don't put it next to the red paintball with leaves. That one looks like a tomato.

## Colors

Upper shell `#3F7FDC` (the logo's own blue), lower shell `sun`, sprout `scene-near`, letters `ink` or `paper-raised`.

## Before printing

Search for similar marks. Sprouts, leaves and split circles are common in logos.
