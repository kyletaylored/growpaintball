import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { schemas } from './lib/content/schemas';

// Each entry is one JSON file; its file name is its slug.
const json = (name: string) => glob({ pattern: '*.json', base: `./src/content/${name}` });

// Written out one by one so Astro can infer each collection's type.
export const collections = {
  fields: defineCollection({ loader: json('fields'), schema: ({ image }: SchemaContext) => schemas(image).fields }),
  events: defineCollection({ loader: json('events'), schema: ({ image }: SchemaContext) => schemas(image).events }),
  posts: defineCollection({ loader: json('posts'), schema: ({ image }: SchemaContext) => schemas(image).posts }),
  gear_items: defineCollection({ loader: json('gear_items'), schema: ({ image }: SchemaContext) => schemas(image).gear_items }),
  ways_to_play: defineCollection({ loader: json('ways_to_play'), schema: ({ image }: SchemaContext) => schemas(image).ways_to_play }),
  sponsors: defineCollection({ loader: json('sponsors'), schema: ({ image }: SchemaContext) => schemas(image).sponsors }),
  impact_reports: defineCollection({ loader: json('impact_reports'), schema: ({ image }: SchemaContext) => schemas(image).impact_reports }),
  merch_items: defineCollection({ loader: json('merch_items'), schema: ({ image }: SchemaContext) => schemas(image).merch_items }),
  faqs: defineCollection({ loader: json('faqs'), schema: ({ image }: SchemaContext) => schemas(image).faqs }),
  pages: defineCollection({ loader: json('pages'), schema: ({ image }: SchemaContext) => schemas(image).pages }),
  site_settings: defineCollection({ loader: json('site_settings'), schema: ({ image }: SchemaContext) => schemas(image).site_settings }),
};
