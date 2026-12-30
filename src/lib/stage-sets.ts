// What stands on the Ways to play stage for each theme, and where each piece comes on from.
import type { ImageMetadata } from 'astro';
import pine from '../assets/art/prop_pine.webp';
import castle from '../assets/art/layers/castle_castle.webp';
import crates from '../assets/art/layers/castle_crates.webp';
import kidOrange from '../assets/art/layers/castle_kid_orange.webp';
import kidPlum from '../assets/art/layers/castle_kid_plum.webp';
import beam from '../assets/art/layers/turf_beam.webp';
import can from '../assets/art/layers/turf_can.webp';
import cone from '../assets/art/layers/turf_cone.webp';
import kidPink from '../assets/art/layers/turf_kid_pink.webp';
import kidBob from '../assets/art/layers/turf_kid_yellow.webp';
import stands from '../assets/art/layers/turf_stands.webp';
import wedge from '../assets/art/layers/turf_wedge.webp';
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
  /** Where it stands on wide screens, when the words take center stage. False leaves it out. */
  desk?: { x: number; foot?: number; tall?: number } | false;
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
      { art: sun, from: 'above', x: 34, foot: 66, tall: 24, behind: true, desk: { x: 27 } },
      { art: pineTall, from: 'below', x: 20, foot: 24, tall: 58, behind: true, desk: { x: 9 } },
      { art: pine, from: 'below', x: 80, foot: 24, tall: 58, behind: true, desk: { x: 72 } },
      { art: pineWide, from: 'below', x: 49, foot: 24, tall: 40, behind: true, wide: true, desk: { x: 29 } },
      { art: kidYellow, from: 'below', x: 32, foot: 20, tall: 50, behind: true, desk: { x: 18.5 } },
      { art: kidRed, from: 'below', x: 62, foot: 34, tall: 48, behind: true, mirror: true, desk: { x: 82 } },
      { art: pine, from: 'left', x: 4, foot: 14, tall: 84, desk: { x: -4 } },
      { art: pine, from: 'right', x: 97, foot: 14, tall: 88, desk: { x: 103 } },
      { art: logs, from: 'left', x: 30, foot: 11, tall: 28, desk: { x: 16 } },
      { art: bush, from: 'left', x: 12, foot: 6, tall: 18, wide: true, desk: { x: 4 } },
      { art: fort, from: 'right', x: 66, foot: 12, tall: 42, desk: { x: 85 } },
    ],
  },
  scenario: {
    sky: 'scene-prop-light',
    hills: 'scene-far',
    floor: 'scene-sky',
    props: [
      { art: pineWide, from: 'below', x: 23, foot: 22, tall: 68, behind: true, desk: { x: 90 } },
      { art: pineTall, from: 'below', x: 72, foot: 22, tall: 54, behind: true, desk: { x: 73 } },
      { art: castle, from: 'below', x: 50, foot: 22, tall: 74, behind: true, desk: { x: 20 } },
      { art: kidOrange, from: 'below', x: 20, foot: 26, tall: 50, behind: true, desk: { x: 18.5 } },
      { art: kidPlum, from: 'below', x: 80, foot: 26, tall: 50, behind: true, mirror: true, desk: { x: 83 } },
      { art: pine, from: 'left', x: 3, foot: 14, tall: 80, wide: true, desk: { x: -4 } },
      { art: pine, from: 'right', x: 98, foot: 14, tall: 84, wide: true, desk: { x: 104 } },
      { art: logs, from: 'left', x: 20, foot: 12, tall: 30, desk: { x: 16 } },
      { art: crates, from: 'right', x: 80, foot: 12, tall: 32, desk: { x: 84 } },
    ],
  },
  tournament: {
    sky: 'scene-sky',
    hills: 'scene-near',
    floor: 'scene-mid',
    props: [
      { art: stands, from: 'above', x: 50, foot: 30, tall: 48, behind: true, desk: { x: 50, foot: 31, tall: 58 } },
      { art: kidPink, from: 'below', x: 36, foot: 18, tall: 48, behind: true, desk: { x: 18 } },
      { art: kidBob, from: 'below', x: 64, foot: 18, tall: 48, behind: true, mirror: true, desk: { x: 82 } },
      { art: wedge, from: 'left', x: 13, foot: 13, tall: 46, desk: { x: 5 } },
      { art: wedge, from: 'right', x: 87, foot: 13, tall: 46, mirror: true, desk: { x: 95 } },
      { art: can, from: 'below', x: 50, foot: 14, tall: 32, wide: true, desk: false },
      { art: beam, from: 'left', x: 34, foot: 9, tall: 25, desk: { x: 18 } },
      { art: beam, from: 'right', x: 66, foot: 9, tall: 25, mirror: true, desk: { x: 82 } },
      { art: cone, from: 'left', x: 3, foot: 8, tall: 28, wide: true },
      { art: cone, from: 'right', x: 97, foot: 8, tall: 28, mirror: true, wide: true },
    ],
  },
};
