// @ts-check
import { defineConfig } from 'astro/config';

// Where the site is published. To move to the custom domain, change only this line
// to 'https://growpaintball.org/' (and set the domain in the repository's Pages settings).
const SITE_URL = 'https://kyletaylored.com/growpaintball/';

const { origin, pathname } = new URL(SITE_URL);

export default defineConfig({
  site: origin,
  base: pathname.replace(/\/$/, '') || '/',
  output: 'static',
  // /play is written as play.html, so GitHub Pages serves the PRD's paths without a redirect.
  build: { format: 'file' },
});
