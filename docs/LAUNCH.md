# Launch list

Build plan steps 1 to 6 are done, plus the accessibility, speed and search-setup parts of step 7.
The preview is `noindex` everywhere. See [SEO.md](SEO.md) for how search listing works and the steps for moving to growpaintball.org.

## Still needed before launch

### Decisions
- [ ] Which service receives forms and runs the review queue (Kyle)
- [ ] First admins, and which inbox gets notifications (Matt)
- [ ] Which fields are listed at launch (Matt)
- [ ] Whether "Give It a Shot" is a program name, a tagline or neither (Matt)
- [ ] Which gear and merch ideas appear as previews, and what the shop really sells and charges (Matt)

### Content
- [ ] Approve or rewrite all copy, then set `preview: false` on each page, FAQ and way to play
- [ ] Confirm the impact report (real figures, or zero with "First report coming soon" and no "placeholder" note), then set `preview: false`
- [ ] Have Matt Engles approve his name, wording and links on About and Home, and add a photo if he wants one
- [ ] Write the Privacy and Terms pages. Privacy must cover the forms and the map tile host
- [ ] Approve the first post, and delete `posts/sample-every-style.json`
- [ ] Replace sample fields, events, sponsors, gear and merch, or remove them. The sample events end on May 2, 2027
- [ ] Approve the Discover Paintball promises with the first host field: own group, a staff member all day, rental gear, and a guardian for every child
- [ ] Search for other uses of the name "Discover Paintball" before printing it or signing up fields. A quick web search on 2026-12-30 found none, which isn't a legal check
- [ ] Written permission from every listed field and sponsor
- [ ] Photos for the remaining "Photo to come" slots, with written guardian permission for children and location data removed. The four photos in `src/assets/photos/` are done: Kyle confirmed the photographer's and guardians' permission on 2026-12-29, and all hidden camera data is removed. Keep the signed forms outside this repository
- [ ] Have someone who runs a field check the safety section on Play and the referee's signals. The signals come from the 2009 National Professional Paintball League rulebook, section 11.06
- [ ] Check the safety, waiver, air tank and accepted-gear wording with someone who runs a field, and the "First-timer questions" on Play (ages, what a hit feels like, low-impact paintball)
- [ ] When donations or support open, remove "aren’t open yet" and "isn’t open yet" from those pages' `search_description`
- [ ] Approve the field standard

### Technical
- [ ] Set the `PUBLIC_INTAKE_URL` repository variable, then rebuild. The service must:
  - accept a multipart POST from the site's origin and answer 2xx directly, without a redirect
  - check every field, file type and file size again, and limit spam
  - remove location data from donor photos, and keep donor details and photos private
  - email the admins and the donor (see the gear form section of `PRD.md`)
- [ ] Test on a real phone, in Safari and Firefox, and with a screen reader
- [ ] Search for similar marks before printing the logo on anything
- [ ] Accept the logo share image (Play and Fields have their own), or ask for one per page as `PRD.md` says
- [ ] Move to growpaintball.org and set up search tools, following the steps in [SEO.md](SEO.md). `noindex` lifts by itself, page by page, once a page and everything it shows are approved. Add `/privacy` and `/terms` to `src/lib/content/approved.mjs` when their text is ready

## Decisions made while building

Each is also in its pull request.

| Area | Decision |
| --- | --- |
| Content | Site settings is read from `main.json`; a second, unused sample entry meets the two-sample rule and can be deleted at launch. `status` is named `listing_status`, `gear_status` or `availability` because EmDash reserves `status`. Descriptions are plain text. |
| Events | An event's `field` is the field's slug, which becomes a reference in EmDash; the build fails if the field isn't approved. |
| Rich text | Post text and event details use the Portable Text shapes that EmDash's editor saves, drawn with the same library EmDash uses. One difference: a picture names a file, where EmDash names an entry in its media library. |
| Sections | Added `post_list`, `event_finder`, `event_list`, `text`, `people`, `photos`, `merch`, `gear_list`, `form`, `field_finder`, `paper_scene` and `amount_picker` to the planned types. |
| Draft marking | One "Draft copy" tag at the top of each page, plus tags on sample entries. |
| Navigation | "Donate gear" is the button, in the build plan’s order (before Fields). |
| Look | Edge-to-edge paper scenery, a bold green header, colored bands, and words on sheets, following The Leftovers' approach but not its artwork. Scenery moves until paused. Each way to play has its own two players, always in a full mask with a visible lens. |
| Ways to play | Recreational, Woodsball and Tournament. Kyle: woodsball is the main category and scenario is part of it. The Woodsball wording is a draft. |
| Phones | Base styles are for phones. The logo is the same everywhere, only smaller on narrow screens. |
| Forms | Closed until a service address is set. Up to six photos of 10 MB each. |
| Fields | OpenFreeMap tiles, Google Maps for directions. The map starts after the page is idle so text shows first. |
| Logo and shop | The logo is drawn by `scripts/build-logo.py` and the shop mockups by `npm run merch`; no generated art. The six items and their prices are samples. An item marked `available` needs a price and a store link, and then shows a Buy button. |
| Share images | The logo over the woods scene, except Play and Fields, which use their own approved scenes. |
| Structured data | Written only for entries that are not marked preview, so there is none yet, except the group's own name, address and logo on the home page. |

## Measured

Lighthouse, mobile profile, on a local copy: accessibility and best practices 100 on the pages measured;
main content in about 1 s; performance 100 except Fields (84, from the map library). The only search
finding is `noindex`. This is a lab measurement, not a real phone.
