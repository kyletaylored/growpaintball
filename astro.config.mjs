// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { approvedPaths } from './src/lib/content/approved.mjs';

// Where the site is published. To move to the custom domain, change only this line
// to 'https://growpaintball.org/' (and set the domain in the repository's Pages settings).
// SITE_URL in the environment overrides it for one build, to try the launch version.
const SITE_URL = process.env.SITE_URL ?? 'https://kyletaylored.com/growpaintball/';

const { origin, pathname } = new URL(SITE_URL);

// The sitemap lists only pages that are ready for search.
const prefix = pathname.replace(/\/$/, '');
const listed = (/** @type {string} */ page) => approvedPaths.includes(new URL(page).pathname.slice(prefix.length).replace(/(.)\/$/, '$1') || '/');

/**
 * /dev/components shows every component. It is left out of the production build.
 * @type {import('astro').AstroIntegration}
 */
const devPages = {
  name: 'dev-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev' || process.env.DEV_PAGES === '1') {
        injectRoute({ pattern: '/dev/components', entrypoint: './src/dev/components.astro' });
      }
    },
  },
};

export default defineConfig({
  integrations: [devPages, sitemap({ filter: listed })],
  site: origin,
  base: pathname.replace(/\/$/, '') || '/',
  output: 'static',
  // /play is written as play.html, so GitHub Pages serves the PRD's paths without a redirect.
  build: { format: 'file' },
});
