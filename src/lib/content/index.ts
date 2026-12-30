// The only place that reads content. Pages and components call these functions,
// so moving to EmDash changes this folder and nothing else.
import { getCollection, getEntry, type CollectionEntry, type CollectionKey } from 'astro:content';

export type Entry<Name extends CollectionKey> = CollectionEntry<Name>['data'] & { slug: string };

export type Field = Entry<'fields'>;
/** An event together with the field that hosts it. */
export type FieldEvent = Omit<Entry<'events'>, 'field'> & { field: Field; ends: string };
export type Post = Entry<'posts'>;
export type RichText = Post['body'];
export type GearItem = Entry<'gear_items'>;
export type WayToPlay = Entry<'ways_to_play'>;
export type Sponsor = Entry<'sponsors'>;
export type ImpactReport = Entry<'impact_reports'>;
export type MerchItem = Entry<'merch_items'>;
export type Faq = Entry<'faqs'>;
export type Page = Entry<'pages'>;
export type Section = Page['sections'][number];
export type SiteSettings = Entry<'site_settings'>;

async function all<Name extends CollectionKey>(name: Name): Promise<Entry<Name>[]> {
  const entries = await getCollection(name);
  return entries.map((e) => ({ ...e.data, slug: e.id }));
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

/** Only approved fields are ever listed. */
export const getFields = async (): Promise<Field[]> =>
  (await all('fields')).filter((f) => f.listing_status === 'approved').sort((a, b) => a.name.localeCompare(b.name));

/** Every announced event, soonest first, joined to its field. Past ones are hidden in the browser, so the site needn't be rebuilt daily. */
export async function getEvents(): Promise<FieldEvent[]> {
  const [events, fields] = await Promise.all([all('events'), getFields()]);
  return events
    .filter((event) => event.event_status !== 'draft')
    .map((event) => {
      const field = fields.find((f) => f.slug === event.field);
      if (!field) throw new Error(`Event "${event.slug}" names a field that isn't approved or doesn't exist: ${event.field}`);
      const ends = event.end_date ?? event.start_date;
      return { ...event, field, ends, end_date: ends === event.start_date ? undefined : ends };
    })
    .sort((a, b) => `${a.start_date}${a.start_time}`.localeCompare(`${b.start_date}${b.start_time}`));
}

/** Newest first. */
export const getPosts = async (): Promise<Post[]> => (await all('posts')).sort((a, b) => b.published_on.localeCompare(a.published_on));

export const getGearItems = async (): Promise<GearItem[]> =>
  (await all('gear_items')).filter((g) => g.gear_status === 'listed').sort((a, b) => a.end_date.localeCompare(b.end_date));

export const getWaysToPlay = async (): Promise<WayToPlay[]> => (await all('ways_to_play')).sort(byOrder);

export const getSponsors = async (): Promise<Sponsor[]> => (await all('sponsors')).sort(byOrder);

export const getLatestImpactReport = async (): Promise<ImpactReport | undefined> =>
  (await all('impact_reports')).sort((a, b) => b.period_end.localeCompare(a.period_end))[0];

export const getMerchItems = async (): Promise<MerchItem[]> =>
  (await all('merch_items')).filter((m) => m.availability !== 'retired').sort((a, b) => a.order - b.order);

export const getFaqs = async (audiences?: Faq['audience'][]): Promise<Faq[]> =>
  (await all('faqs')).filter((f) => !audiences || audiences.includes(f.audience)).sort(byOrder);

export async function getPage(slug: string): Promise<Page> {
  const entry = await getEntry('pages', slug);
  if (!entry) throw new Error(`Missing page content: src/content/pages/${slug}.json`);
  return { ...entry.data, slug: entry.id };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const entry = await getEntry('site_settings', 'main');
  if (!entry) throw new Error('Missing src/content/site_settings/main.json');
  return { ...entry.data, slug: entry.id };
}
