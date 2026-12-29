# Build plan

Each step is one pull request. Requirements come from the [PRD](PRD.md).

| Step | Delivers | Depends on |
| --- | --- | --- |
| 1. Shell | Astro site on GitHub Pages with header, footer, themes and fonts | This branch |
| 2. Content | Schemas, data layer and sample content for every type | 1 |
| 3. Sections | Reusable sections and components from `design/reference.html` | 1, 2 |
| 4. Home and Play | Both pages, including the Ways to play stage | 3 |
| 5. Support, Donate, Sponsors, Contact | Four pages, with forms that check input but don't send yet | 3 |
| 6. Fields | Map, search, filters and field pages | 3 |
| 7. Intake service | Donation form storage, photo uploads, review queue, contact and interest forms | 2, and Kyle's approval |
| 8. Launch check | Accessibility, speed, search setup, domain | 4 to 7 |

Steps 4, 5 and 6 can run in parallel sessions after step 3. Step 7 can start after step 2.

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

- Home: use `scene_woods` for the opening, with text beside or below it.
- Play: the Ways to play stage uses `scene_woods`, `scene_castle` and `scene_turf`. Support `/play#scenario` links, keyboard control and reduced motion.

## 5. Support, Donate, Sponsors, Contact

- Show the "not tax-deductible" sentence wherever support or gear is requested.
- Auction and merchandise items are previews with inactive buttons.
- Until step 7 is live, submit buttons say the form isn't open yet. Never pretend a form was sent.

## 6. Fields

- Map on top, search and results below, with pins and cards kept in sync.
- Load the map code only on this page. The list must work without it.

## 7. Intake service

Needs Kyle's approval of the Cloudflare Worker approach in the PRD.

- Lives in `services/intake/` with its own `package.json`.
- Agree on the request format in step 2, so the form and the service can be built separately.
- Test that photos and donor details can't be opened without signing in.

## 8. Launch check

Work through "The MVP is done when" in the PRD, then connect the domain and allow indexing.
