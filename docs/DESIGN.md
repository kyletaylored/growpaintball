# Grow Paintball design

Grow Paintball looks like a miniature world built from construction paper and cardboard: bright, handmade and easy to walk into. It should make a parent feel welcome and still make a player want to help.

Values live in [`design/tokens.json`](../design/tokens.json), components in [`design/reference.html`](../design/reference.html), and artwork rules in the [art bible](../art-pipeline/art-bible.md). There is no logo yet; see [LOGO.md](LOGO.md). Until one is chosen, set the name in Bowlby One.

## The three rules

1. **Everything is made of paper or cardboard.** In the interface, that means flat sheets with straight, slightly uneven scissor edges. In artwork, it means textured paper and simple cardboard models.
2. **Scenes are loud; reading is calm.** Color and layers belong in scenes, cards and buttons. Text sits on plain paper.
3. **One way to play, one theme.** Recreational is the default for the whole site. Scenario and Tournament appear only inside the Ways to play section.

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
| Backgrounds | `paper` for the page, `paper-sunk` for alternate bands, `paper-raised` for cards |
| Text | `ink`, and `ink-muted` for secondary text |
| Action | `field` with `on-field` |
| Highlight | `sun` with `on-sun`, as a fill only |
| Energy and errors | `splat` with `on-splat`, in small amounts |
| Artwork | `scene-*` tokens, only in illustrations and behind loading scenes |

Text pairs meet 4.5:1 contrast in all three themes. Input borders meet 3:1 on `paper` and `paper-raised`.

## Type

- **Bowlby One** is for headlines. It's heavy and wide, so keep headlines to about six words and never go below 20px.
- **Atkinson Hyperlegible Next** is for everything else. It was designed to be easy to read, which suits parents checking details on a phone.
- On phones, reduce `display-xl` to 40px and `display-lg` to 32px.
- Keep paragraphs under 68 characters wide.
- Both fonts are open source and can be hosted with the site.

## Layout and shape

- Use the spacing scale only: 24px inside cards, 64px between sections on phones, 104px on desktop.
- Cards and buttons use the `gp-cut` shape with one offset sheet beneath. Don't add borders, gradients or blurry shadows to them.
- Don't nest cut cards. Use plain paper inside a card.
- Use one full-width scene per page.
- A torn paper edge may divide two sections, at most twice per page. Cards and buttons always have cut edges.
- Separate sections with a faceted paper edge or a change of paper color, not a line.

## Motion

Paper slides and settles; it never bounces or floats forever. A new scene rises into place in half a second. With reduced motion on, show the finished state immediately.

## Icons and photos

- For small interface icons, borrow The Leftovers' stroked set (24px grid, 1.8px stroke). Don't use emoji.
- Paper art explains ideas. Photos prove things are real: fields, play days and donated gear.
- Photos show masks on during play, relaxed faces off the field, and no markers pointed at the camera. Get written permission from guardians.

## Borrowing from The Leftovers

Reuse component structure and behavior. Leave its ink, crimson and gold palette, cloud and wave patterns, pagoda dividers and licensed lettering with The Leftovers.

## Accessibility

- Controls are at least 48px tall and show a 3px focus outline.
- Color never carries meaning alone; pair it with words.
- Decorative art is hidden from screen readers. Scenes that carry meaning have a text description.
