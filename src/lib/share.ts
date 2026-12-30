// The picture shown when a page is shared: the logo, or the section's own scene. Approved art only.
import type { ImageMetadata } from 'astro';
import castle from '../assets/art/scene_castle.webp';
import turf from '../assets/art/scene_turf.webp';
import logo from '../assets/logo/share.webp';

interface Share {
  image: ImageMetadata;
  alt: string;
}

const fallback: Share = { image: logo, alt: 'The Grow Paintball logo on a paper sheet, in a paper woodland' };

const sections: Record<string, Share> = {
  play: { image: castle, alt: 'A purple paper castle at sunset' },
  events: { image: turf, alt: 'A bright paper arena with a green field and colorful bunkers' },
  fields: { image: turf, alt: 'A bright paper arena with a green field and colorful bunkers' },
};

/** "/fields/x" uses the Fields picture; anything unlisted uses the logo. */
export const shareFor = (path = '/'): Share => sections[path.split('/')[1] ?? ''] ?? fallback;
