# Grow Paintball website PRD

Last updated December 29, 2026. Build order: [BUILD_PLAN.md](BUILD_PLAN.md).

GrowPaintball.org gives anyone who wants paintball to grow a direct way to help: try it, support it, donate gear, or find a field worth visiting. The MVP is a six-page static site, due in about two months, with a gear donation form that is ready to connect to a review queue.

Items marked **Proposed** still need agreement.

## Goals

- **Get new players to try paintball.** Show parents and first-timers what it is and why it’s worth a day out.
- **Prepare to collect usable gear.** Build the donation form now, and connect it to an admin review queue later.
- **Show where support goes.** Report money raised, money spent and kids sponsored in public.
- **Send people to good fields.** List only fields that have been vetted.
- **Move to a CMS without a redesign.** Build pages from reusable sections and structured content from the start.

## Site map

The main navigation has six pages. Everything else is reached from the footer or from links within pages.

| Page | Path | Job |
| --- | --- | --- |
| Home | `/` | Explain the mission and send each visitor to the right action; includes About and FAQ |
| Play | `/play` | Help a newcomer picture their first day and compare the ways to play |
| Support | `/support` | One-time or monthly support, public reporting, sample merchandise |
| Donate | `/donate` | Explain and collect gear donations; preview auction items |
| Fields | `/fields` | Find a vetted field on a map |
| Events | `/events` | Find a day to play, on a calendar and in a list |

| Secondary page | Path | Reached from |
| --- | --- | --- |
| Discover Paintball | `/discover` | Home, Play, Events and the footer |
| Blog | `/blog` | Footer |
| Post | `/blog/[slug]` | Blog and links from other pages |
| About | `/about` | Footer and Home |
| Contact | `/contact` | Footer and any page |
| Sponsors | `/sponsors` | Footer, Home and Support |
| Field detail | `/fields/[slug]` | Fields |
| Event | `/events/[slug]` | Events, Discover Paintball and the field's page |
| Gear item | `/donate/gear/[slug]` | Donate |
| Privacy, Terms | `/privacy`, `/terms` | Footer and forms |

## Page requirements

### Home

1. Opening carousel with three messages: the mission, with Play and Donate gear; Discover Paintball days; and passing on gear. The visitor turns it; it never turns by itself.
2. “How do you want to grow paintball?” with four choices: Play, Support, Donate, Fields.
3. Impact figures, taken from the same reports as the Support page.
4. About: why this exists, the “many hands make light work” idea, and who runs it.
5. Sponsor logos, linking to Sponsors.
6. FAQ, covering newcomers, parents, donors and fields.

### Play

- **Your first day:** what happens, what to wear, what gear is provided, and how safety works.
- **How kids are kept safe:** the precautions to expect at a well-run field, a referee who acts out each call, and questions for parents to ask a field. It describes good fields; it doesn't promise that nobody gets hurt.
- **Why paintball:** teamwork, activity, problem-solving and new friends.
- **Ways to play:** an interactive scene that switches between Recreational, Woodsball and Tournament. Scenario is a kind of woodsball, so it is described there.
- **Next step:** find a field.

The Ways to play scene looks like a diorama built from construction paper. Choosing a way to play swaps the background, scenery, cards and color theme, as if a new set of cutouts slid into place.

- The three choices work by mouse, touch and keyboard, and each has its own link, such as `/play#woodsball`. `/play#scenario` opens Woodsball.
- All three descriptions are in the page’s HTML, so search engines and screen readers get everything.
- People who prefer reduced motion get an instant swap.
- The first scene loads with the page. The other two load when needed, so they don’t slow it down.
- Each set is made of separate cutouts from the approved art. They come on and leave like props in a stage play.

### Support

- Choose one-time or monthly, then a small preset amount or a custom one. **Proposed** presets: $5, $10, $25 and $50.
- Explain what support pays for in plain words. Don’t state “$X sponsors one kid” until the real cost is known.
- **Where the money goes:** money raised, money spent by category, kids sponsored, gear items sold, the reporting period and the date last updated.
- **Sample merchandise:** six mockups of print-on-demand items with sample prices, marked “Coming soon”.
- [OVRLND](https://ovrlnd.com/) is the reference for mixing memberships, one-time packages and merchandise. Its prize-entry mechanic is not in scope.

In the MVP, choosing an amount shows that support isn’t open yet. The “Tell me when this opens” form is ready to connect, like the others. No payment is taken.

### Donate

1. **How it works**, as three illustrated cards: *Show us your gear*, *We review it*, *It helps a kid play*.
2. **What we accept:** clean, working gear, or gear that needs only a small repair, with examples of what to leave out.
3. **How sales help:** approved gear is sold, and the proceeds fund kids’ first days of paintball.
4. **Donation form**, described below.
5. **Auction preview:** draft items with photo, condition, current bid and time left, all marked “Preview”. Bid buttons are inactive.

Bidding, payment and shipping are a later phase.

### Fields

- **Map first:** approved fields appear as pins. Selecting a pin highlights its card, and selecting a card highlights its pin.
- **Search below the map:** by name, city or state, with filters for way to play, rental gear, minimum age and group bookings.
- **Near me:** sorts by distance after the visitor agrees to share their location. The location isn’t stored.
- **Without the map:** the full list still works if the map fails to load, and every field can be found without using it.
- **Field detail:** address, directions link, hours, contact, ways to play, amenities, photos and why it was selected.
- **Field standard:** published on the page with a “Suggest or apply” link to Contact.

**Proposed** standard, based on common problems at local fields: clean rental gear with full tanks, safe bunkers, attentive referees, kids kept separate from experienced adults, fresh paint, and a welcoming experience for parents.

### Events

- **Kinds:** Discover Paintball days, open play, scenario games and tournaments. Every event belongs to one approved field.
- **Calendar and list:** a month calendar with a search by place, kind and "good for beginners". Choosing a day narrows the list. The full list works without the calendar.
- **Event page:** date, time, field, ages, cost, what to expect, a calendar file, and how to sign up: our form, the field's own page, or just turn up.
- **Field pages** list what's coming up there.
- Past events disappear by themselves in the visitor's browser, and their sign-up closes.

### Discover Paintball

For people who want to try paintball but not alone. A field sets a day; newcomers sign up alone or with others, and the field plays them as one group, with a staff member who stays with them.

- **Light sign-up:** name, email, group size, the age group of the youngest player, an optional note, and two confirmations: 18 or older with a guardian for any children, and agreement to share the answers with the host field. Never ask for children's names, birthdays or medical details.
- **Connected version:** the service sends each sign-up only to the field named in it, confirms by email, and lets people cancel. Delete sign-ups soon after the event. The PRD's rules on private details apply.
- **Host standard (proposed):** newcomers get their own group and staff member, clean rental gear, and games apart from experienced players.
- **No sign-up near you:** a short form asks for an email address and a city.

### Blog and other long pages

Posts, events and anything else written in the CMS editor share one full-page layout: a tall sheet over the woods, the text in one readable column, and facts or a list of contents beside it (above it on phones). Editors can use headings, lists, links, pictures with captions, tables, quotes, buttons and dividers, and every one of them has a style.

### Contact and Sponsors

- **Contact:** one form with a topic (general, field, sponsor, group, event, volunteer or press) that also works from links such as `/contact?topic=field`.
- **Sponsors:** why companies support the program, ways to contribute (gear, swag, money or prizes), current sponsors, and a link to Contact.
- List a company only after it has approved the use of its name and logo.
- Wording: “sponsors” means companies. For people funding a child’s first day, use “supporters” who “sponsor a kid”.

## Gear donation form and review queue

The MVP builds the form and leaves the connection open. The service that stores submissions and runs the queue is chosen later. Until then, the form checks its fields but says donations aren’t open yet, and sends nothing. The rest of this section describes the connected version.

**The donor provides:** name, email, city and state, item type, brand and model, condition, description, 1–6 photos, and confirmation that they own the gear and are 18 or older. The confirmation screen says not to ship anything yet.

**The admin sees:** a list filtered by status, a detail view with photos, private notes, and a history of who changed what.

| Status | Meaning | Next |
| --- | --- | --- |
| New | Just submitted | Needs info, Approved or Declined |
| Needs info | Waiting for the donor’s reply | Approved or Declined |
| Approved | Donor has shipping or drop-off instructions | Received |
| Declined | Not a fit; donor has been told | Closed |
| Received | In hand and inspected | Listed or Declined |
| Listed | Published as a gear item | Sold |
| Sold | Proceeds counted in the impact report | Closed |

- Notify admins by email when an item arrives. Email donors when it is submitted, approved or declined, or when more information is needed.
- Keep donor details and submitted photos private. Publishing an item copies only its approved details and photos.
- Block spam, limit file size and type, and remove location data from photos.
- Only named admins can sign in.

## Content types

Structured content lives apart from page layouts so it can move into EmDash later. Use only field types that EmDash supports, such as text, number, select, image, reference and rich text.

| Type | Key fields |
| --- | --- |
| **Field** | Name, slug, status, street address, city, state, ZIP, latitude, longitude, phone, website, hours, ways to play, minimum age, rentals, group bookings, amenities, photos, summary, why selected, date reviewed |
| Event | Name, slug, type, status, field (reference), start and end dates, times, summary, details (rich text), cost, minimum age, good for beginners, how to sign up, sign-up link, preview flag |
| Post | Title, slug, summary, author, date published, date updated, lead picture, text (rich text), preview flag |
| Gear item | Title, slug, category, brand, condition, description, photos, starting bid, end date, status, preview flag |
| Way to play | Name, slug, summary, what to expect, good for, theme, scene layers |
| Sponsor | Name, logo, website, contribution, order, approval date |
| Impact report | Period, money raised, money spent by category, kids sponsored, gear sold, notes, date updated |
| Merch item | Name, description, image, price, status, store link, order |
| FAQ | Question, answer, audience, order |
| Page | Title, slug, search description, ordered list of sections |
| Site settings | Navigation, footer, contact details, social links |

Field coordinates are looked up once when a field is added, then stored. Visitors’ browsers never have to look up addresses.

## Technical approach

Start on GitHub Pages with Astro, then move the same project to EmDash on Cloudflare. EmDash is itself an [Astro integration](https://docs.emdashcms.com/deployment/cloudflare/), so page components and styles carry over.

| Area | MVP | After the move |
| --- | --- | --- |
| Hosting | GitHub Pages, published by GitHub Actions | Cloudflare Workers |
| Pages | Astro static output | Astro server output, as EmDash requires |
| Content | Files in the repository, checked against a schema | EmDash collections in a D1 database |
| Forms | Finished forms with an open connection point; nothing is sent | Connected to a service, to be chosen |
| Review queue and admin sign-in | Not included | An EmDash plugin or a separate service |
| Map | MapLibre with OpenFreeMap tiles (**Proposed**) | Unchanged |

**GitHub Pages can’t receive form submissions.** It serves static files only. All forms go through one shared submit function with a setting for the service address. While that setting is empty, forms show their “not open yet” message. Adding a service later shouldn’t change any page.

**Move to Cloudflare before taking money.** GitHub [doesn’t allow](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) Pages sites that mainly handle commercial transactions, or that handle sensitive ones such as card numbers.

**Rules that keep the move simple**

- Pages are ordered lists of sections, such as hero, steps, cards, stats and FAQ. No one-off page layouts.
- Components receive content as inputs and never load it themselves. One data layer reads from files now and EmDash later.
- URLs stay the same after the move.
- Colors, type and spacing come only from design tokens.
- The repository holds no donor details, submitted photos or secrets.

**Quality targets**

- On a mid-range phone, the main content appears within 2.5 seconds.
- Pages meet WCAG 2.2 AA.
- Every page has a unique title, description and share image.
- The site has a sitemap and structured data for the organization, FAQs and fields. See [SEO.md](SEO.md).

## Design

[DESIGN.md](DESIGN.md) sets the colors, type and voice. The [art bible](../art-pipeline/art-bible.md) covers artwork, and [LOGO.md](LOGO.md) covers the logo. Its idea is a cut-paper world: bright, handmade and welcoming, with a theme for each way to play.

Reuse component structure from [The Leftovers design system](https://theleftoverspb.com/design), not its look.

| Leftovers component | Use here |
| --- | --- |
| Section, PageHeader, CtaStrip | Page structure |
| ProcessSteps | Three donation steps |
| ImpactBand, StatNumber | Impact reporting |
| PricingCard | Support amounts |
| ProductCard | Gear and merchandise |
| LogoStrip, SponsorBand | Sponsors |
| FaqAccordion | Home FAQ |
| FormField, RadioGroup, CheckboxGroup | Forms and field filters |
| Pill, ImagePlaceholder, icons | Labels, draft images and interface icons |

Three parts are new: the paper scene, the map with its field cards, and the review queue.

## Money wording

Grow Paintball is not a registered nonprofit. Until that changes:

- Say “Contributions are voluntary and are not tax-deductible” wherever support or gear is requested.
- Don’t use “charity”, “nonprofit”, “foundation” or “tax-deductible gift” to describe the organization.
- Show zero or “First report coming soon” until there are real figures. Never publish sample numbers as results.

## Phases

| Phase | Includes |
| --- | --- |
| 1. Foundation | Design system, logo, repository, content schemas, core components |
| 2. MVP | Six main pages, Contact, Sponsors, Ways to play scene, field map and search, donation form ready to connect, auction and merchandise previews |
| 3. CMS and submissions | Move to EmDash on Cloudflare; Matt can edit content; connect forms to the review queue |
| 4. Money | One-time and monthly payments, live impact reports, print-on-demand store |
| 5. Auctions | Bidding, payment, shipping and donor updates |

Phase 4 starts once there is a legal entity, a payment account and a check of the fundraising rules where supporters live.

### The MVP is done when

- [ ] All six main pages, Contact and Sponsors are live with approved copy
- [ ] A donor can fill in the gear form and choose photos on a phone, and is told clearly that donations aren’t open yet
- [ ] Setting a service address connects the forms without changing any page
- [ ] The Ways to play scene works by touch, by keyboard and with reduced motion
- [ ] A visitor can find a field by map, search or filter, and by list alone
- [ ] Preview items and draft content are clearly marked
- [ ] Every listed field and sponsor has given permission
- [ ] Quality targets are met on every page

## Open questions

| Question | Who |
| --- | --- |
| Which service will receive forms and run the review queue, and when? | Kyle |
| Who are the first admins, and which inbox gets notifications? | Matt |
| Which fields can be listed at launch? | Matt |
| Is “Give It a Shot” a program name, a tagline or neither? | Matt |
| Which gear items and merchandise ideas should appear as previews? | Matt |

## Sources

- [The Leftovers design system](https://theleftoverspb.com/design)
- [OVRLND](https://ovrlnd.com/)
- [EmDash: Deploy to Cloudflare](https://docs.emdashcms.com/deployment/cloudflare/)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
