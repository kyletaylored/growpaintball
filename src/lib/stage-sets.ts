// What stands on the Ways to play stage for each theme, and where each piece comes on from.
import type { ImageMetadata } from 'astro';
import pine from '../assets/art/prop_pine.webp';
import castle from '../assets/art/layers/castle_castle.webp';
import cratesLeft from '../assets/art/layers/castle_crates_left.webp';
import cratesRight from '../assets/art/layers/castle_crates_right.webp';
import barrels from '../assets/art/layers/turf_barrels.webp';
import beam from '../assets/art/layers/turf_beam.webp';
import cone from '../assets/art/layers/turf_cone.webp';
import stands from '../assets/art/layers/turf_stands.webp';
import fort from '../assets/art/layers/woods_fort.webp';
import spool from '../assets/art/layers/woods_spool.webp';
import sun from '../assets/art/layers/woods_sun.webp';

export interface Prop {
  /** A cutout, or a player on a popsicle stick. */
  art: ImageMetadata | { jersey: string; marker: string };
  from: 'left' | 'right' | 'below' | 'above';
  /** Center, as a share of the stage's width. */
  x: number;
  /** Foot and height, as shares of the stage's height. */
  foot: number;
  tall: number;
  /** Stands behind the floor sheet, so it can rise from under it. */
  behind?: boolean;
  mirror?: boolean;
  /** Left out on phones, where the stage is narrow. */
  wide?: boolean;
}
export interface StageSet {
  /** Token names for the painted sheets. */
  sky: string;
  hills: string;
  floor: string;
  props: Prop[];
}

export const stageSets: Record<'recreational' | 'scenario' | 'tournament', StageSet> = {
  recreational: {
    sky: 'scene-sky',
    hills: 'scene-far',
    floor: 'scene-mid',
    props: [
      { art: sun, from: 'above', x: 34, foot: 66, tall: 24, behind: true },
      { art: pine, from: 'below', x: 22, foot: 24, tall: 52, behind: true },
      { art: pine, from: 'below', x: 80, foot: 24, tall: 58, behind: true },
      { art: pine, from: 'below', x: 47, foot: 24, tall: 40, behind: true, wide: true },
      { art: { jersey: 'var(--sun)', marker: 'var(--splat)' }, from: 'below', x: 34, foot: 24, tall: 38, behind: true },
      { art: { jersey: 'var(--splat)', marker: 'var(--scene-near)' }, from: 'below', x: 62, foot: 34, tall: 38, behind: true, mirror: true },
      { art: pine, from: 'left', x: 4, foot: 14, tall: 84 },
      { art: pine, from: 'right', x: 97, foot: 14, tall: 88 },
      { art: spool, from: 'left', x: 34, foot: 13, tall: 26 },
      { art: fort, from: 'right', x: 66, foot: 12, tall: 42 },
    ],
  },
  scenario: {
    sky: 'scene-prop-light',
    hills: 'scene-far',
    floor: 'scene-sky',
    props: [
      { art: pine, from: 'below', x: 28, foot: 22, tall: 54, behind: true, wide: true },
      { art: pine, from: 'below', x: 72, foot: 22, tall: 50, behind: true, wide: true },
      { art: castle, from: 'below', x: 50, foot: 22, tall: 74, behind: true },
      { art: { jersey: 'var(--scene-prop-light)', marker: 'var(--scene-paint)' }, from: 'below', x: 20, foot: 28, tall: 38, behind: true },
      { art: { jersey: 'var(--scene-paint)', marker: 'var(--scene-prop-light)' }, from: 'below', x: 82, foot: 28, tall: 38, behind: true, mirror: true },
      { art: pine, from: 'left', x: 3, foot: 14, tall: 80 },
      { art: pine, from: 'right', x: 98, foot: 14, tall: 84 },
      { art: cratesLeft, from: 'left', x: 20, foot: 14, tall: 32 },
      { art: cratesRight, from: 'right', x: 80, foot: 14, tall: 32 },
    ],
  },
  tournament: {
    sky: 'scene-sky',
    hills: 'scene-near',
    floor: 'scene-mid',
    props: [
      { art: stands, from: 'above', x: 50, foot: 30, tall: 48, behind: true },
      { art: { jersey: 'var(--scene-prop)', marker: 'var(--scene-prop-light)' }, from: 'below', x: 33, foot: 22, tall: 36, behind: true },
      { art: { jersey: 'var(--scene-prop-light)', marker: 'var(--scene-prop)' }, from: 'below', x: 67, foot: 22, tall: 36, behind: true, mirror: true },
      { art: barrels, from: 'left', x: 16, foot: 14, tall: 50 },
      { art: barrels, from: 'right', x: 84, foot: 14, tall: 50, mirror: true },
      { art: beam, from: 'left', x: 34, foot: 10, tall: 28 },
      { art: beam, from: 'right', x: 66, foot: 10, tall: 28, mirror: true },
      { art: cone, from: 'left', x: 4, foot: 10, tall: 30, wide: true },
      { art: cone, from: 'right', x: 96, foot: 10, tall: 30, wide: true },
    ],
  },
};
