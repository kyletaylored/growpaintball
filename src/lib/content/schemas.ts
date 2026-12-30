// One schema per content type in the PRD. Names and value shapes follow EmDash field types
// (string, text, url, number, integer, boolean, select, multiSelect, image, repeater, blocks),
// so the same entries can move there later. `slug`, `id` and `status` are reserved by EmDash:
// the slug is the file name, and status fields have their own names.
import type { SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { audienceValues, castValues, conditionValues, eventTypeValues, gearCategoryValues, refereeCallValues, themeValues, wayToPlayValues, iconValues } from '../options';

type ImageHelper = SchemaContext['image'];

const text = z.string().trim().min(1);
const calendarDate = z.iso.date();
const icon = z.enum(iconValues);
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use a 24-hour time, such as "09:30".');
const money = z.number().nonnegative();
const count = z.number().int().nonnegative();
const path = z.string().regex(/^\/(?!\/)/, 'Use a site path that starts with one slash, such as "/play".');

const picture = (image: ImageHelper) => z.strictObject({ src: image(), alt: text });
const link = z.strictObject({ label: text, path });

// Rich text, in the Portable Text shapes that EmDash's editor saves. The one difference: an image names a file in
// `src/assets/` instead of an entry in EmDash's media library.
// A site path, a full web address, an email or phone link, or a heading on the same page.
const address = z.string().regex(/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)./i, 'Start a link with "/", "https://", "mailto:", "tel:" or "#".');
const span = z.strictObject({ _type: z.literal('span'), _key: text, text: z.string(), marks: z.array(z.string()).default([]) });
const markDefs = z.array(z.strictObject({ _key: text, _type: z.literal('link'), href: address })).default([]);
const cell = z.strictObject({ _type: z.literal('tableCell'), _key: text, isHeader: z.boolean().optional(), content: z.array(span), markDefs });
const richText = (image: SchemaContext['image']) => z.array(z.discriminatedUnion('_type', [
  z.strictObject({
    _type: z.literal('block'), _key: text,
    // The page's title is the h1, so text starts at h2.
    style: z.enum(['normal', 'h2', 'h3', 'h4', 'blockquote']).default('normal'),
    listItem: z.enum(['bullet', 'number']).optional(),
    level: z.number().int().min(1).max(3).optional(),
    children: z.array(span).min(1), markDefs,
  }),
  z.strictObject({ _type: z.literal('image'), _key: text, asset: image(), alt: text, caption: text.optional(), alignment: z.enum(['center', 'wide']).default('center') }),
  z.strictObject({ _type: z.literal('table'), _key: text, hasHeaderRow: z.boolean().default(false), rows: z.array(z.strictObject({ _type: z.literal('tableRow'), _key: text, cells: z.array(cell).min(1) })).min(1) }),
  z.strictObject({ _type: z.literal('pullquote'), _key: text, text, citation: text.optional() }),
  z.strictObject({ _type: z.literal('button'), _key: text, text, url: address }),
  z.strictObject({ _type: z.literal('break'), _key: text }),
])).min(1).refine((blocks) => new Set(blocks.map((block) => block._key)).size === blocks.length, { message: 'Two blocks have the same _key.' });

/** Page sections, shaped like EmDash `blocks`: `_type` picks the section, `_key` is unique on the page. */
const section = (image: ImageHelper) => {
  const base = { _key: text };
  const heading = { heading: text, intro: text.optional() };
  const step = z.strictObject({ title: text, body: text, icon: icon.optional(), illustration: z.enum(['send', 'review', 'play']).optional() });
  return z.discriminatedUnion('_type', [
    z.strictObject({ ...base, _type: z.literal('hero'), heading: text, body: text, actions: z.array(link).max(2).default([]), scene: z.enum(['full', 'short']).default('short'), cast: z.enum(castValues).optional() }),
    // An opening with several messages. The visitor turns them; they never turn by themselves.
    z.strictObject({ ...base, _type: z.literal('hero_carousel'), label: text, slides: z.array(z.strictObject({ heading: text, body: text, actions: z.array(link).min(1).max(2), cast: z.enum(castValues) })).min(2).max(4) }),
    z.strictObject({ ...base, _type: z.literal('action_chooser'), ...heading, choices: z.array(link.extend({ body: text, icon: icon.optional() })).min(2) }),
    z.strictObject({ ...base, _type: z.literal('steps'), ...heading, steps: z.array(step).min(2) }),
    z.strictObject({ ...base, _type: z.literal('text'), ...heading, body: text, link: link.optional() }),
    // People shown by name. Each needs that person's OK before the page is approved.
    z.strictObject({
      ...base, _type: z.literal('people'), ...heading,
      people: z.array(z.strictObject({
        name: text, role: text, body: text, image: picture(image).optional(),
        links: z.array(z.strictObject({ label: text, url: z.url() })).default([]),
      })).min(1),
    }),
    z.strictObject({ ...base, _type: z.literal('paper_scene'), ...heading }),
    z.strictObject({ ...base, _type: z.literal('amount_picker'), ...heading, presets: z.array(z.number().int().positive()).min(2) }),
    z.strictObject({ ...base, _type: z.literal('card_grid'), ...heading, cards: z.array(z.strictObject({ title: text, body: text, icon: icon.optional(), link: link.optional() })).min(1) }),
    z.strictObject({
      ...base, _type: z.literal('safety'), ...heading,
      points: z.array(z.strictObject({ title: text, body: text, icon: icon.optional() })).min(1),
      referee: z.strictObject({
        heading: text,
        // `pose` describes the referee's position for people who can't see it.
        calls: z.array(z.strictObject({ call: z.enum(refereeCallValues), label: text, body: text, pose: text })).min(1),
        note: text.optional(),
      }),
      questions: z.strictObject({ heading: text, items: z.array(text).min(1) }),
    }),
    z.strictObject({ ...base, _type: z.literal('stats'), ...heading }),
    z.strictObject({ ...base, _type: z.literal('merch'), ...heading }),
    // `wanted` describes the photo to use; `image` is added once there is one with permission.
    z.strictObject({ ...base, _type: z.literal('photos'), ...heading, photos: z.array(z.strictObject({ wanted: text, image: picture(image).optional() })).min(1) }),
    z.strictObject({ ...base, _type: z.literal('gear_list'), ...heading }),
    z.strictObject({ ...base, _type: z.literal('field_finder'), ...heading }),
    // The calendar with its search. One per page.
    z.strictObject({ ...base, _type: z.literal('event_finder'), ...heading }),
    // The next few events, of one type or all of them.
    z.strictObject({ ...base, _type: z.literal('event_list'), ...heading, event_type: z.enum(eventTypeValues).optional(), limit: z.number().int().positive().default(3) }),
    z.strictObject({ ...base, _type: z.literal('post_list'), ...heading }),
    z.strictObject({ ...base, _type: z.literal('form'), ...heading, form: z.enum(['contact', 'donation', 'interest', 'discover']) }),
    z.strictObject({ ...base, _type: z.literal('logo_strip'), ...heading, link: link.optional() }),
    z.strictObject({ ...base, _type: z.literal('faq'), ...heading, audiences: z.array(z.enum(audienceValues)).optional() }),
    z.strictObject({ ...base, _type: z.literal('cta'), ...heading, actions: z.array(link).min(1).max(2) }),
  ]);
};

export const schemas = (image: ImageHelper) => ({
  fields: z.strictObject({
    name: text,
    listing_status: z.enum(['draft', 'approved', 'archived']),
    street_address: text,
    city: text,
    state: z.string().regex(/^[A-Z]{2}$/),
    zip: z.string().regex(/^\d{5}$/),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    phone: text,
    website: z.url(),
    hours: text,
    ways_to_play: z.array(z.enum(wayToPlayValues)).min(1),
    minimum_age: z.number().int().min(0).max(21),
    rentals: z.boolean(),
    group_bookings: z.boolean(),
    amenities: z.array(text).default([]),
    photos: z.array(picture(image)).default([]),
    summary: text,
    why_selected: text,
    date_reviewed: calendarDate,
    preview: z.boolean(),
  }),
  events: z.strictObject({
    name: text,
    event_type: z.enum(eventTypeValues),
    event_status: z.enum(['draft', 'scheduled', 'full', 'cancelled']),
    // The slug of the field that hosts it. The build fails if there is no such approved field.
    field: text,
    start_date: calendarDate,
    // Only for events longer than a day.
    end_date: calendarDate.optional(),
    // The field's own local time.
    start_time: clock,
    end_time: clock,
    summary: text,
    details: richText(image),
    cost: text,
    minimum_age: z.number().int().min(0).max(21),
    beginner_friendly: z.boolean(),
    // `here` shows our form, `field` links to the field's own page, `none` means just turn up.
    sign_up: z.enum(['here', 'field', 'none']),
    sign_up_link: z.url().optional(),
    preview: z.boolean(),
  })
    .refine((e) => (e.end_date ?? e.start_date) >= e.start_date, { message: 'The event ends before it starts.', path: ['end_date'] })
    .refine((e) => (e.end_date && e.end_date > e.start_date) || e.end_time > e.start_time, { message: 'The event ends before it starts.', path: ['end_time'] })
    .refine((e) => e.sign_up !== 'field' || e.sign_up_link, { message: 'Signing up with the field needs a sign_up_link.', path: ['sign_up_link'] }),
  posts: z.strictObject({
    title: text,
    // Shown under the title, in the list and in search results.
    summary: text,
    author: text,
    published_on: calendarDate,
    updated_on: calendarDate.optional(),
    image: picture(image).optional(),
    body: richText(image),
    preview: z.boolean(),
  }),
  gear_items: z.strictObject({
    title: text,
    category: z.enum(gearCategoryValues),
    brand: text,
    condition: z.enum(conditionValues),
    description: text,
    photos: z.array(picture(image)).default([]),
    starting_bid: money,
    end_date: calendarDate,
    gear_status: z.enum(['draft', 'listed', 'sold', 'closed']),
    preview: z.boolean(),
  }),
  ways_to_play: z.strictObject({
    name: text,
    summary: text,
    what_to_expect: text,
    good_for: text,
    // Smaller kinds of play that belong to this one, each with its own link.
    includes: z.array(z.strictObject({ name: text, slug: text, body: text })).default([]),
    theme: z.enum(themeValues),
    scene_layers: z.array(picture(image)).min(1),
    order: count,
    preview: z.boolean(),
  }),
  sponsors: z.strictObject({
    name: text,
    logo: picture(image).optional(),
    website: z.url(),
    contribution: z.enum(['gear', 'swag', 'money', 'prizes']),
    order: count,
    approval_date: calendarDate.optional(),
    preview: z.boolean(),
  }).refine((s) => s.preview || s.approval_date, { message: 'A real sponsor needs an approval_date.', path: ['approval_date'] }),
  impact_reports: z.strictObject({
    period: text,
    period_end: calendarDate,
    money_raised: money,
    money_spent: z.array(z.strictObject({ category: text, amount: money })).default([]),
    kids_sponsored: count,
    gear_sold: count,
    notes: text.optional(),
    date_updated: calendarDate,
    preview: z.boolean(),
  }),
  merch_items: z.strictObject({
    name: text,
    description: text.optional(),
    image: picture(image).optional(),
    price: money.optional(),
    availability: z.enum(['coming_soon', 'available', 'retired']),
    store_link: z.url().optional(),
    order: count,
    preview: z.boolean(),
  }).refine((m) => m.availability !== 'available' || (m.price !== undefined && m.store_link), { message: 'An item for sale needs a price and a store_link.', path: ['store_link'] }),
  faqs: z.strictObject({
    question: text,
    answer: text,
    audience: z.enum(audienceValues),
    order: count,
    preview: z.boolean(),
  }),
  pages: z.strictObject({
    title: text,
    // The title shown in search results and the browser tab, when it should say more than `title`.
    search_title: text.optional(),
    search_description: text,
    sections: z.array(section(image)).refine((s) => new Set(s.map((x) => x._key)).size === s.length, 'Section _key values must be unique.'),
    preview: z.boolean(),
  }),
  site_settings: z.strictObject({
    // At most one item is drawn as the header's button.
    navigation: z.array(link.extend({ button: z.boolean().optional() })).min(1)
      .refine((items) => items.filter((i) => i.button).length <= 1, 'Only one navigation item can be the button.'),
    footer: z.array(link).min(1),
    contact_email: z.email().optional(),
    social_links: z.array(z.strictObject({ label: text, url: z.url() })).default([]),
    preview: z.boolean(),
  }),
});
