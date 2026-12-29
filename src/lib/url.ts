const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A site path such as "/play", with Astro's base path in front. */
export const withBase = (path: string): string => `${base}${path}`;
