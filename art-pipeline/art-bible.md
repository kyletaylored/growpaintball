# Grow Paintball art bible

Status: approved
<!-- Change to "Status: approved" once the user signs off. -->

## 1. The project

A website for Grow Paintball (PRD still to be written). The art is a paintball world made of cut paper.
Open: audience, page layout and the sizes the art appears at. These come with the PRD.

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

Open: colors for material close-ups and for site UI and text.

## 5. Technical budget

Open: depends on whether the site uses flat images, layered parallax cutouts or live 3D.

## 6. Content rules

Never: text, letters, numbers, logos or watermarks inside artwork; people; animals; realistic weapons;
military symbols; camouflage; blood; printed gradients; drawn outlines; glossy plastic; 3D cartoon rendering;
torn fuzzy edges; clutter.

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
