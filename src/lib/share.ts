// The picture shown when a page is shared, one per section of the site. Approved art only.
import type { ImageMetadata } from 'astro';
import paintball from '../assets/art/prop_paintball.webp';
import cone from '../assets/art/prop_cone.webp';
import spool from '../assets/art/prop_spool.webp';
import splat from '../assets/art/fx_paint_splat.webp';
import castle from '../assets/art/scene_castle.webp';
import turf from '../assets/art/scene_turf.webp';
import woods from '../assets/art/scene_woods.webp';

interface Share {
  image: ImageMetadata;
  alt: string;
}

const fallback: Share = { image: woods, alt: 'A paper clearing with tall pines and a cardboard fort' };

const sections: Record<string, Share> = {
  play: { image: castle, alt: 'A purple paper castle at sunset' },
  fields: { image: turf, alt: 'A bright paper arena with a green field and colorful bunkers' },
  support: { image: paintball, alt: 'A red paper paintball sprouting two green leaves' },
  donate: { image: spool, alt: 'A cardboard cable spool' },
  sponsors: { image: cone, alt: 'A paper cone marker' },
  contact: { image: splat, alt: 'A red paint splat cut from paper' },
};

/** "/donate/gear/x" uses the Donate picture; anything unlisted uses the woods. */
export const shareFor = (path = '/'): Share => sections[path.split('/')[1] ?? ''] ?? fallback;
