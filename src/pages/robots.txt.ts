// Search engines and AI assistants are all welcome, so there is one rule for everyone.
// Photos of real people, many of them children, are the exception: they illustrate the pages, but
// shouldn't turn up in image search or training sets.
// Crawlers read this file only at the root of a domain, so it takes effect on growpaintball.org.
import type { APIRoute } from 'astro';
import { approvedPaths } from '../lib/content/approved.mjs';
import { withBase } from '../lib/url';

const photos = Object.keys(import.meta.glob('../assets/photos/*')).map((file) => file.split('/').pop()!.replace(/\.\w+$/, ''));

// The sitemap lists approved pages only, so there is none until something is approved.
export const GET: APIRoute = ({ site }) =>
  new Response([
    'User-agent: *',
    ...photos.map((name) => `Disallow: ${withBase(`/_astro/${name}.`)}`),
    'Allow: /',
    ...(approvedPaths.length === 0 ? [] : ['', `Sitemap: ${new URL(withBase('/sitemap-index.xml'), site)}`]),
    '',
  ].join('\n'));
