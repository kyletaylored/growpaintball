// What stands on the Ways to play stage for each theme, and where each piece comes on from.
import type { ImageMetadata } from 'astro';
// The woods players stand in every set until the castle and turf sheets are approved.
import pine from '../assets/art/prop_pine.webp';
import castle from '../assets/art/layers/castle_castle.webp';
import cratesRight from '../assets/art/layers/castle_crates_right.webp';
import barrels from '../assets/art/layers/turf_barrels.webp';
import beam from '../assets/art/layers/turf_beam.webp';
import cone from '../assets/art/layers/turf_cone.webp';
import stands from '../assets/art/layers/turf_stands.webp';
import fort from '../assets/art/layers/woods_fort.webp';
import kidRed from '../assets/art/layers/woods_kid_red.webp';
import kidYellow from '../assets/art/layers/woods_kid_yellow.webp';
import logs from '../assets/art/layers/woods_logs.webp';
import pineTall from '../assets/art/layers/woods_pine_tall.webp';
import pineWide from '../assets/art/layers/woods_pine_wide.webp';
import bush from '../assets/art/layers/woods_bush.webp';
import sun from '../assets/art/layers/woods_sun.webp';

export interface Prop {
  art: ImageMetadata;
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
      { art: pineTall, from: 'below', x: 20, foot: 24, tall: 58, behind: true },
      { art: pine, from: 'below', x: 80, foot: 24, tall: 58, behind: true },
      { art: pineWide, from: 'below', x: 49, foot: 24, tall: 40, behind: true, wide: true },
      { art: kidYellow, from: 'below', x: 32, foot: 20, tall: 50, behind: true },
      { art: kidRed, from: 'below', x: 62, foot: 34, tall: 48, behind: true, mirror: true },
      { art: pine, from: 'left', x: 4, foot: 14, tall: 84 },
      { art: pine, from: 'right', x: 97, foot: 14, tall: 88 },
      { art: logs, from: 'left', x: 30, foot: 11, tall: 28 },
      { art: bush, from: 'left', x: 12, foot: 6, tall: 18, wide: true },
      { art: fort, from: 'right', x: 66, foot: 12, tall: 42 },
    ],
  },
  scenario: {
    sky: 'scene-prop-light',
    hills: 'scene-far',
    floor: 'scene-sky',
    props: [
      { art: pineTall, from: 'below', x: 28, foot: 22, tall: 60, behind: true },
      { art: pineTall, from: 'below', x: 72, foot: 22, tall: 54, behind: true },
      { art: castle, from: 'below', x: 50, foot: 22, tall: 74, behind: true },
      { art: kidYellow, from: 'below', x: 20, foot: 26, tall: 50, behind: true },
      { art: kidRed, from: 'below', x: 80, foot: 26, tall: 50, behind: true, mirror: true },
      { art: pine, from: 'left', x: 3, foot: 14, tall: 80, wide: true },
      { art: pine, from: 'right', x: 98, foot: 14, tall: 84, wide: true },
      { art: logs, from: 'left', x: 20, foot: 12, tall: 30 },
      { art: cratesRight, from: 'right', x: 80, foot: 14, tall: 32 },
    ],
  },
  tournament: {
    sky: 'scene-sky',
    hills: 'scene-near',
    floor: 'scene-mid',
    props: [
      { art: stands, from: 'above', x: 50, foot: 30, tall: 48, behind: true },
      { art: kidYellow, from: 'below', x: 37, foot: 18, tall: 48, behind: true },
      { art: kidRed, from: 'below', x: 63, foot: 18, tall: 48, behind: true, mirror: true },
      { art: barrels, from: 'left', x: 11, foot: 14, tall: 50 },
      { art: barrels, from: 'right', x: 89, foot: 14, tall: 50, mirror: true },
      { art: beam, from: 'left', x: 34, foot: 10, tall: 28 },
      { art: beam, from: 'right', x: 66, foot: 10, tall: 28, mirror: true },
      { art: cone, from: 'left', x: 4, foot: 10, tall: 30, wide: true },
      { art: cone, from: 'right', x: 96, foot: 10, tall: 30, wide: true },
    ],
  },
};
