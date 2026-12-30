// @ts-check
// Which paths are ready for search: only pages where the words and everything shown on them are approved.
// `astro.config.mjs` needs this before Astro's own content reader exists, so it reads the files directly.
import { readdirSync, readFileSync } from 'node:fs';

/** @param {string} type @returns {any[]} */
const read = (type) =>
  readdirSync(`./src/content/${type}`)
    .filter((file) => file.endsWith('.json'))
    .map((file) => ({ ...JSON.parse(readFileSync(`./src/content/${type}/${file}`, 'utf8')), slug: file.replace(/\.json$/, '') }));

const fields = read('fields').filter((field) => field.listing_status === 'approved');

/** What each kind of section shows from other content. @type {Record<string, (section: any) => any[]>} */
const shows = {
  field_finder: () => fields,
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
  ...fields.filter((field) => !field.preview).map((field) => `/fields/${field.slug}`),
];
