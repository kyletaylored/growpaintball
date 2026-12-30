// @ts-check
// Which paths are ready for search: only pages where the words and everything shown on them are approved.
// `astro.config.mjs` needs this before Astro's own content reader exists, so it reads the files directly.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

/** @param {string} type @returns {any[]} */
const read = (type) =>
  // Git doesn't keep an empty folder, so a type with no entries has none.
  (existsSync(`./src/content/${type}`) ? readdirSync(`./src/content/${type}`) : [])
    .filter((file) => file.endsWith('.json'))
    .map((file) => ({ ...JSON.parse(readFileSync(`./src/content/${type}/${file}`, 'utf8')), slug: file.replace(/\.json$/, '') }));

const fields = read('fields').filter((field) => field.listing_status === 'approved');

const events = read('events').filter((event) => event.event_status !== 'draft');
// An event also shows its field, and a field page shows its events.
const eventReady = (/** @type {any} */ event) => !event.preview && fields.some((field) => field.slug === event.field && !field.preview);

/** What each kind of section shows from other content. @type {Record<string, (section: any) => any[]>} */
const shows = {
  field_finder: () => fields,
  event_finder: () => events.map((event) => ({ preview: !eventReady(event) })),
  event_list: (section) => events.filter((event) => !section.event_type || event.event_type === section.event_type).map((event) => ({ preview: !eventReady(event) })),
  post_list: () => read('posts'),
  gear_list: () => read('gear_items').filter((item) => item.gear_status === 'listed'),
  merch: () => read('merch_items').filter((item) => item.availability !== 'retired'),
  logo_strip: () => read('sponsors'),
  stats: () => read('impact_reports'),
  paper_scene: () => read('ways_to_play'),
  faq: (section) => read('faqs').filter((faq) => !section.audiences || section.audiences.includes(faq.audience)),
};

const pages = read('pages').filter((page) =>
  !page.preview && page.sections.every((/** @type {any} */ section) => (shows[section._type]?.(section) ?? []).every((entry) => !entry.preview)));

// Gear pages stay out until bidding exists. Privacy and Terms join when they have real text.
export const approvedPaths = [
  ...pages.map((page) => (page.slug === 'home' ? '/' : `/${page.slug}`)),
  ...fields.filter((field) => !field.preview && events.every((event) => event.field !== field.slug || !event.preview)).map((field) => `/fields/${field.slug}`),
  ...events.filter(eventReady).map((event) => `/events/${event.slug}`),
  ...read('posts').filter((post) => !post.preview).map((post) => `/blog/${post.slug}`),
];
