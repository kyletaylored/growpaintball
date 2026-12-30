# Component notes

Markup for each component is in [reference.html](reference.html). Open that file in a browser to see them.

## PaperScene

The interactive Ways to play stage: one set of controls swaps the scene, copy and color theme together.

- Set `data-theme` on the wrapping section to `recreational`, `scenario` (used by Woodsball) or `tournament`. Every token inside follows.
- Scenes: `scene_woods`, `scene_castle` and `scene_turf`. The new scene rises into place; reduced motion swaps it instantly.
- Load the first scene with the page and the others when the section comes near. `scene-sky` fills the space while they load.
- Controls are radio buttons, so arrow keys work. On the live site, add the choice to the URL hash.
- Keep all three descriptions in the HTML. Text over a scene always sits on its own paper sheet.
- Use one PaperScene per page.

## Button

A cut-paper button that says exactly what happens next. Use one primary button (`field`) per section. Use `gp-button--sun` for a second action in a scene and `gp-button--quiet` for low-key choices.

- Start with a verb: "Donate gear", not "Learn more".
- A disabled button explains why in its own words, such as "Bidding opens later".
- Classes: `gp-button gp-cut`, plus one modifier.

## StepCards

Three illustrated cards that explain a process in order. Used for gear donation.

- Use numbers only when the order matters.
- Keep to three steps, one or two short sentences each.
- Pictures show one object in flat cut paper, using scene tokens.

## FieldCard

A vetted field in the search results, linked to its pin on the map.

- Always show city, minimum age and rentals. Parents look for these first.
- When its pin is selected, set `--sheet:var(--paper-sunk)` and scroll the card into view.
- Map pins are `radius-ball` dots in `field`; the selected pin is larger and uses `splat`.
- Mark draft entries "Sample field". Never publish a real field without permission.

## GearCard

A donated item, used for the auction preview now and live listings later.

- Show real photos of the exact item on the live site. These cutouts are for previews only.
- State condition honestly before the price.
- Until bidding is live, keep the "Preview" tag and the disabled button.
- The heading links to `/donate/gear/[slug]`.

## ImpactStats

Public totals that show where support goes.

- Use real figures only. Start at zero and say when the first report is due.
- Always show the reporting period and the date last updated.
- Link to the breakdown of spending by category.

## AmountPicker

Choose one-time or monthly support and a small amount.

- Preselect the smallest amount.
- "Other" reveals a labeled amount field.
- Keep the tax sentence next to the button.
- When payments open, the button states the choice: "Give $5 a month".

## FormField

A labeled input with a visible border and a helpful error.

- The label is always visible. Placeholder text never replaces it.
- Errors say how to fix the problem and are linked with `aria-describedby`.
- Inputs are at least 48px tall with 17px text, so phones don’t zoom in.

## FaqItem

A question that opens to a short answer, built on native `details`.

- Write the question the way a visitor would ask it.
- Answer in the first sentence, then add detail.

## Safety calls and the paper referee

- `SafetyCalls` shows the referee beside a radio group. Each call has a label, a description, and a `pose` line that becomes the picture's text alternative.
- `PaperReferee` is a jointed figure: head, body, upper arms and forearms. `src/lib/referee.ts` holds the poses; give each hand a target and the joint angles are worked out. A hand above its elbow turns over by itself.
- To add a call, add its name in `src/lib/options.ts`, its pose in `referee.ts` and its words in the page content.
- The referee moves only after a visitor picks a call, and stays still when motion is paused or reduced. Without JavaScript, every description is listed.
