# Grow Paintball

Public website for Grow Paintball: six main pages, a field finder, an events calendar, and a gear donation form that will connect to a review queue later. Static Astro site on GitHub Pages now; EmDash on Cloudflare later.

## Where the answers are

| Question | File |
| --- | --- |
| What to build | `docs/PRD.md` |
| What to build next | `docs/BUILD_PLAN.md` |
| Colors, type, voice | `docs/DESIGN.md`, `design/tokens.json` |
| Component markup and notes | `design/reference.html`, `design/COMPONENTS.md` |
| Artwork rules and gaps | `art-pipeline/art-bible.md` |
| Which art is approved | `art-pipeline/manifest.json` |

If two files disagree, say so and ask. Don't pick one silently.

## Commands

- `npm run tokens`: rebuild `src/styles/tokens.css`. Fails if text contrast is too low.
- `npm run art`: rebuild `src/assets/art/` from approved images.

## Rules

- This repository is public. Never commit donor details, submitted photos, private notes, keys or anything from `.env`.
- Style with token variables only. Don't write hex colors in components. Don't edit `tokens.css` by hand.
- Use images from `src/assets/art/`. Never import from `art-pipeline/`; those files are up to 19 MB each.
- Don't change an asset's approval status in the manifest. Only Kyle approves art.
- Text over a scene always sits on its own paper sheet (`sheet gp-cut`), never straight on the art.
- Anything that moves by itself must stop with the Pause motion button and stay still with reduced motion.
- Pages are lists of reusable sections. Components take content as props and never load it.
- Build paths from Astro's `base` setting, because the preview site runs under `/growpaintball/`.
- Don't build a backend. Forms go through `src/lib/submit.ts` and stay unconnected until `PUBLIC_INTAKE_URL` is set.
- Mark sample content as a preview. Never publish made-up impact figures, fields, sponsors or testimonials.
- Don't call the organization a charity, nonprofit or foundation.
- Meet WCAG 2.2 AA. Everything works by keyboard and with reduced motion.

## Pull requests

A pull request that changes how anything looks (layout, colors, type, art, photos, components) must show screenshots in its description.

- Show each changed part at desktop (1280px) and phone (390px) width. Add a "before" picture when it replaces something already on the site.
- Look at every screenshot before attaching it. Don't attach a broken or half-loaded page.
- Upload with `gh pr create --attach` or `gh pr edit --attach`. Write `![What it shows](./shot.png)` in the description and pass `--attach ./shot.png`; `gh` swaps in the hosted address. With `--body-file`, keep that file next to the images and run `gh` from there.
- If a later push changes the look, replace the screenshots.
- Never commit screenshots or put them on a branch. Keep them outside the repository.
- They are public, so use sample content only: no donor details, private notes or photos that aren't cleared for the site.
- Changes with nothing to see (docs, build scripts) don't need them.

## Working in parallel

Generating art and building the site can happen in separate sessions. Art sessions change `art-pipeline/` and `src/assets/art/`. Site sessions change everything else. Use a branch for each step in the build plan.
