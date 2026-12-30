# Grow Paintball art bible

Status: approved
<!-- Change to "Status: approved" once the user signs off. -->

## 1. The project

A website for Grow Paintball ([PRD](../docs/PRD.md)). The art is a paintball world made of cut paper.

Audience: parents and first-time players first, then supporters, gear donors and field owners.

| Where art appears | Asset | Shown at |
|---|---|---|
| Page openings | `prop_pine` and cutouts of `scene_woods` and `sheet_woods` | Full width, in layers |
| Play, Recreational | Cutouts of `scene_woods` and `sheet_woods` | Full width, as stage props |
| Play, Woodsball (including scenario) | Cutouts of `scene_castle` and `sheet_castle` | Same |
| Play, Tournament | Cutouts of `scene_turf` and `sheet_turf` | Same |
| Share images | Full approved scenes and objects | 1200 by 630 |
| Section accents | `prop_pine`, `prop_spool`, `fx_paint_splat` | 120 to 480px, as cutouts |

Text over a scene always sits on its own paper sheet.

## 2. Look and feel

**Style reference:** `assets/board_art_direction/concept.png` (approved). It is the third take, made on
`gemini-3-pro-image-preview`, with panel 4 pasted in from the first take.

A handmade miniature stage built from cut construction paper, photographed straight on.
Playful, welcoming, family friendly, handmade, bold.

## 3. Shape language

- Scenes are layered sheets of solid-colored paper on a miniature stage.
- Single objects are dimensional paper models (rolled, folded and stacked paper), as in panels 7 to 9.
- Crisp, slightly uneven scissor-cut edges (not torn or fuzzy).
- Sheets a few millimeters apart in clear layers, short soft shadows between them.
- Subtle real paper grain. Bold, simple silhouettes.
- Even, soft daylight from the upper left, in every scene. Sunset is shown by paper color, not by changing the light.

## 4. Color

| Set | Colors |
|---|---|
| Woods (also spool and paper ball) | sky #BFE3F2, greens #4D9A68 / #1C5A3D, wood #C98B4E, sun #FFC22E, red-orange #C43A24 |
| Castle at sunset | purple #4B356F, plum #8B4F7D, orange #FF8A5C, rust #C2603F |
| Turf field (also cone bunker) | blue #3F7FDC, pale blue #CFE6FF, pink #F0476F, yellow #FFD23C |

Site UI and text colors live in [`design/tokens.json`](../design/tokens.json), with one theme per scene. The `scene-*` tokens there use the palettes above.

## 5. Technical budget

Page openings are layered: loose cutouts move on their own over paper hills made in code. No live 3D.

- `npm run art` turns approved images into web versions in `src/assets/art/`: 2400px scenes, 1200px objects.
- Budget: 250 KB per scene and 160 KB per object before Astro makes the smaller sizes.
- An object with a `cutout.png` beside its `concept.png` is exported with a transparent background.
- `scripts/cut-layers.py` cuts loose pieces out of approved images into `src/assets/art/layers/`.
- New pieces come from one asset sheet per way to play (`sheet_woods`, `sheet_castle`, `sheet_turf`): eight cutouts on one flat key color, which costs one image instead of eight.
- Budget: about 40 KB per layer.

## 6. Content rules

Never: text, letters, numbers, logos or watermarks inside artwork; realistic people; animals; realistic weapons;
military symbols; camouflage; blood; printed gradients; drawn outlines; glossy plastic; 3D cartoon rendering;
torn fuzzy edges; clutter.

Paper players are allowed: kids as flat paper puppets on popsicle sticks, always in a full-face mask with a visible lens, holding a chunky
toy-like marker. They aim across the scene at cover, never at the viewer, and paint lands on cover, not on a player.
Never base one on a real child.

The referee is an adult and the only figure that faces the viewer. They wear a full-face mask with a visible lens and never hold
a marker. They wear what real referees wear, yellow and near-black stripes, with a dark cap and yellow mask frame so the head stands
out from the sky. Head, body, upper arms and forearms are separate pieces, so they can be posed.

### Known differences in the reference board (do not copy)

- Panel 2: the castle is tan; the castle set should use purple and plum.
- Panel 1: wood grain on the fort and a light flare in the sky; use solid matte paper and even light.
- Panel 3: the two front beams differ in color; turf layouts should mirror exactly.

## 7. Acceptance checklist

1. Looks photographed from real cut paper, not rendered or drawn.
2. Flat solid colors from the right set; no printed gradients or outlines.
3. Visible layers with short soft shadows, lit from the upper left.
4. Silhouette reads at small size.
5. Nothing from the content rules.
6. Set pieces and objects look made by the same hand.

## 8. Prompt fields

In pipeline.json: `concept.style` and `concept.style_lock`.

## 9. Known limits of approved assets

| Asset | Limit | Use |
|---|---|---|
| `prop_paintball` | Looks like a tomato or apple | Don't use for the logo, home page or social images |
| `prop_cone` | Looks like a party hat, not a bunker | Decoration only |
| `prop_spool`, `fx_paint_splat` | No cutout yet | Needs `cutout.png` before use as an accent |

## 10. Art still needed

| Asset | Description | Needed for |
|---|---|---|
| Logo symbol | See [LOGO.md](../docs/LOGO.md) | Header, icon, share images |
| `fx_paint_splat`, `prop_spool` cutouts | Transparent versions of the approved images | Section accents |
| `sheet_referee` | The jointed referee in six pieces. Flat shapes in `PaperReferee.astro` until then | Safety section on Play |
| `step_camera` | A paper camera beside a folded paper jersey | Donate, step 1 |
| `step_clipboard` | A cardboard clipboard with three paper check marks and blank lines | Donate, step 2 |
| `step_sprout` | A two-leaf sprout growing from a flat red-orange paint splat | Donate, step 3 |
| `prop_bunker_wedge`, `prop_bunker_can` | Padded inflatable tournament bunkers, tall wedge and fat cylinder, sitting directly on the ground | Tournament accents (optional) |

The three step images should share one camera angle, scale and plain off-white background. Vector versions in `design/reference.html` fill in until then.
