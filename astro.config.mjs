// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Where the site is published. To move to the custom domain, change only this line
// to 'https://growpaintball.org/' (and set the domain in the repository's Pages settings).
const SITE_URL = 'https://kyletaylored.com/growpaintball/';

const { origin, pathname } = new URL(SITE_URL);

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
  integrations: [devPages, sitemap({ filter: (page) => !/\/(404|dev\/)/.test(page) })],
  site: origin,
  base: pathname.replace(/\/$/, '') || '/',
  output: 'static',
  // /play is written as play.html, so GitHub Pages serves the PRD's paths without a redirect.
  build: { format: 'file' },
});
