import { approvedPaths } from './content/approved.mjs';

export const launched = new URL(import.meta.env.SITE).hostname === 'growpaintball.org';

/**
 * Whether search engines may list a page. The preview address never is. On the real domain a page is
 * listed once its words and everything it shows are approved, so samples are never what people find.
 */
export const searchable = (path?: string) => launched && path !== undefined && approvedPaths.includes(path);

export const ORGANIZATION = 'Grow Paintball';

/** Breadcrumbs for a page two levels down, such as a field. */
export const breadcrumbs = (trail: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.name, item: step.url })),
});
