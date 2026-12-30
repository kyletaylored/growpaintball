# Grow Paintball design

Grow Paintball looks like a miniature world built from construction paper and cardboard: bright, handmade and easy to walk into. It should make a parent feel welcome and still make a player want to help.

Values live in [`design/tokens.json`](../design/tokens.json), components in [`design/reference.html`](../design/reference.html), and artwork rules in the [art bible](../art-pipeline/art-bible.md). The logo and how to use it are in [LOGO.md](LOGO.md).

## The three rules

1. **Everything is made of paper or cardboard.** In the interface, that means flat sheets of lightly grained construction paper with straight, slightly uneven scissor edges. In artwork, it means textured paper and simple cardboard models.
2. **Scenes are loud; reading is calm.** Color and layers belong in scenes, cards and buttons. Text sits on a plain paper sheet, even when the sheet floats over a scene.
3. **One way to play, one theme.** Recreational is the default for the whole site. The Woodsball (`scenario`) and Tournament colors appear only inside the Ways to play section; their players and cover may also stand in a page opening.

## Voice

Friendly, direct and practical, like the helpful person at the field counter.

| Say | Avoid |
| --- | --- |
| "Bring a friend. Rental gear is included." | "Gear up for battle!" |
| "Send us photos before you ship anything." | "Submit your donation inquiry." |
| "We couldn't use this one, but thank you." | "Your submission was rejected." |
| "A little from everyone adds up." | "Join the movement today!" |

- Use sentence case everywhere.
- Explain paintball terms the first time. Say "marker" for the equipment, and explain it once.
- Lead with friends, teamwork and trying something new. Avoid military and violent language.
- Don't call the organization a charity, nonprofit or foundation, or call contributions tax-deductible.

## Color

Use token names, never raw hex values. Changing `data-theme` updates every token.

| Job | Tokens |
| --- | --- |
| Backgrounds | Bands take turns in `field`, `sun`, `paper-sunk` and `paper`; `paper-raised` for sheets and cards |
| Text | `ink`, and `ink-muted` for secondary text |
| Action | `field` with `on-field` |
| Highlight | `sun` with `on-sun`, as a fill only |
| Energy and errors | `splat` with `on-splat`, in small amounts |
| Artwork | `scene-*` tokens, only in illustrations, scenery and the footer's ground |

Text pairs meet 4.5:1 contrast in all three themes. Input borders meet 3:1 on `paper` and `paper-raised`.

## Type

- **Bowlby One** is for headlines. It's heavy and wide, so keep headlines to about six words and never go below 20px.
- **Atkinson Hyperlegible Next** is for everything else. It was designed to be easy to read, which suits parents checking details on a phone.
- On phones, reduce `display-xl` to 40px and `display-lg` to 32px.
- Keep paragraphs under 68 characters wide.
- Both fonts are open source and can be hosted with the site.

## Layout and shape

- Use the spacing scale only: 24px inside cards, 64px between sections on phones, 104px on desktop.
- On wide screens, leave 40px between cards and between a band's heading and what follows it (24px inside a sheet). Four cards with more than a line or two each go two by two.
- Give each section one job. If it needs cards, a scene and a list, make it several bands.
- Center headings, intros, buttons, the footer, and text of up to about three lines on a wide screen. Keep longer paragraphs, lists, questions, form fields and facts left-aligned, inside a centered sheet.
- Cards and buttons use the `gp-cut` shape with one offset sheet beneath. Don't add borders, gradients or blurry shadows to them.
- Don't nest cut cards. Use plain paper inside a card.
- Everything runs edge to edge. Pages open on layered scenery, and the header is one bold `field` sheet with a cut lower edge.
- Sections are full-width bands in solid paper colors. Each band's cut edge (hills or scissor cuts, from `src/lib/paper.ts`) overlaps the one above and drops a slight shadow on it; don't use lines.
- The header, footer, scenery and the green and yellow bands carry a faint paper grain (`--grain` in `src/styles/world.css`). Light bands, cards and sheets stay smooth.
- Words that would float on a band go on a sheet. Cards sit straight on the band under a heading.
- Every page ends on the bushes and dark ground of the footer.

## Motion

The page is a paper stage, so scenery moves the way a hand would move it: pines sway, the flag waves, players pop up on popsicle sticks and take turns shooting across the scene, and each depth drifts at its own speed while scrolling.

- Choosing a way to play changes the set like a stage play: old props leave by the wings, a new sky drops, and the new props come on from the sides, the floor and above. The sets are in `src/lib/stage-sets.ts`.
- From 1000px wide, that stage fills the window: the title, choices and words stand in the middle, the players and their cover stand in the wings (`desk` in the sets), and nothing scrolls or jumps when the set changes. Below that, the words sit under the scene.
- Only the scenery at the top of a page moves by itself. Never move anything a visitor has to read.
- Players aim across the scene at cover, never at the visitor, and always wear masks.
- Use transforms and opacity only, and stop when the scene is out of view.
- Home opens with a carousel: up to four messages, each with its own cast of players and cover (`src/lib/casts.ts`). Changing the message changes the cast, like a set change. It never turns by itself, so nobody is rushed; people use the buttons, dots or a swipe.
- Other busy pages open with one cast. Quieter pages keep the plain treeline, so the scenes stay special.
- A pause button (an icon, named "Pause motion" for screen readers) stops everything and is remembered. With reduced motion on, or without JavaScript, show the still scene.
- Styles are in `src/styles/world.css`.

## Long pages

- Use `ArticleSheet` for text that people sit and read, and sections for pages people scan. Don't mix them on one page, except for a form after the text.
- Text lines stay under about 68 characters. Main headings (h2) make the list of contents, which shows from three headings up.
- The big yellow quote is for one line worth remembering, once per page.
- `/blog/sample-every-style` shows every style the editor can produce.

## Icons and photos

- Small cards can carry an icon from `src/assets/icons/`: one solid shape in one color, on a scrap of paper, so it looks cut out like everything else. Most are [Phosphor](https://phosphoricons.com/) "fill" icons (MIT); we draw paintball things ourselves.
- An icon backs up its heading and never replaces words. Give icons to every card in a group or to none, and use the same icon for the same idea across the site.
- For buttons and controls, borrow The Leftovers' stroked set (24px grid, 1.8px stroke). Don't use emoji.
- Paper art explains ideas. Photos prove things are real: fields, play days and donated gear.
- Photos show masks on during play, relaxed faces off the field, and no markers pointed at the camera. Get written permission from guardians.

## Borrowing from The Leftovers

Reuse component structure and behavior. Leave its ink, crimson and gold palette, cloud and wave patterns, pagoda dividers and licensed lettering with The Leftovers.

## Accessibility

- Controls are at least 48px tall and show a 3px focus outline.
- Color never carries meaning alone; pair it with words.
- Decorative art is hidden from screen readers. Scenes that carry meaning have a text description.
