# Build plan

Each step is one pull request. Requirements come from the [PRD](PRD.md).

| Step | Delivers | Depends on |
| --- | --- | --- |
| 1. Shell | Astro site on GitHub Pages with header, footer, themes and fonts | This branch |
| 2. Content | Schemas, data layer and sample content for every type | 1 |
| 3. Sections | Reusable sections and components from `design/reference.html` | 1, 2 |
| 4. Home and Play | Both pages, including the Ways to play stage | 3 |
| 5. Support, Donate, Sponsors, Contact | Four pages, with finished forms and an open connection point | 3 |
| 6. Fields | Map, search, filters and field pages | 3 |
| 7. Launch check | Accessibility, speed, search setup, domain | 4 to 6 |
| Later. Submissions | Service for forms, photo uploads and the review queue | A decision from Kyle |

Steps 4, 5 and 6 can run in parallel sessions after step 3.

## 1. Shell

- Add Astro with strict TypeScript and static output to the existing `package.json`. Keep the `tokens` and `art` scripts.
- Publish with GitHub Actions. Until the domain is connected, the site lives at `/growpaintball/`, so build every link and image path from Astro's `base` setting.
- Navigation: Home, Play, Support, Donate, Fields. Footer: Contact, Sponsors, Privacy, Terms.
- Tell search engines not to index the site until launch.

**Done when** all pages exist as titled placeholders at their final paths, and the live preview works on a phone.

## 2. Content

- One Astro content collection per type in the PRD. Keep field names and types compatible with EmDash.
- All reads go through `src/lib/content/`. Pages and components never call `astro:content` directly, so only this folder changes when EmDash arrives.
- Mark every sample entry `preview: true`, and show a "Preview" or "Sample" tag wherever one appears.
- Don't use real field or sponsor names without permission.

**Done when** the build fails on invalid content, and each type has at least two sample entries. Impact reports start at zero.

## 3. Sections

- Port the markup in `design/reference.html` to Astro components in `src/components/`.
- Add the shared sections: hero, action chooser, steps, card grid, stats, logo strip, FAQ and call to action.
- A page is an ordered list of sections. Section props match the content schema.

**Done when** an unlinked `/dev/components` page shows every component in all three themes, and is left out of the production build.

## 4. Home and Play

- Home: layered woods scenery cut from the approved art, with the text on its own paper sheet.
- Play: a safety section for parents at `/play#safety`, with a jointed paper referee that acts out each call.
- Play: the Ways to play stage uses props cut from `scene_woods`, `scene_castle`, `scene_turf` and the three asset sheets, and changes sets like a stage play. Support `/play#woodsball` links, keyboard control and reduced motion.

## 5. Support, Donate, Sponsors, Contact

- Show the "not tax-deductible" sentence wherever support or gear is requested.
- Auction items are previews with inactive buttons. Merchandise items are samples, with one button for the whole shop that leads to the “Tell me when this opens” form.
- Send every form through one function in `src/lib/submit.ts`. It reads the service address from `PUBLIC_INTAKE_URL`.
- While that setting is empty, forms check their fields, say they aren't open yet and send nothing. Never pretend a form was sent.
- Define each form's fields and types beside the function, so a service can be built to match later.
- Don't add a Cloudflare Worker, form service or any other backend.

**Done when** a test address set in `PUBLIC_INTAKE_URL` receives each form correctly, with no page changes.

## 6. Fields

- Map on top, search and results below, with pins and cards kept in sync.
- Load the map code only on this page. The list must work without it.

## 6b. Events and Discover Paintball

- Events belong to a field and show on its page. The calendar and search sit on top of a list that works without them.
- Discover Paintball days take a light sign-up through `src/lib/submit.ts`, unconnected like every other form.
- Home opens with a carousel; Play, Events and Discover Paintball open with their own players and cover.

## 7. Launch check

Work through "The MVP is done when" in the PRD, then connect the domain and allow indexing.

## Later: submissions

Not part of the MVP. When Kyle chooses a service, it must meet the review queue requirements in the PRD, including keeping photos and donor details behind a sign-in.
