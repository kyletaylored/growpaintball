# Grow Paintball

Public website for Grow Paintball: five main pages, a field finder, and a gear donation form that will connect to a review queue later. Static Astro site on GitHub Pages now; EmDash on Cloudflare later.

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

## Working in parallel

Generating art and building the site can happen in separate sessions. Art sessions change `art-pipeline/` and `src/assets/art/`. Site sessions change everything else. Use a branch for each step in the build plan.
