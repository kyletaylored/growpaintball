// The players and cover in a page opening. `woods` has its own drawing, with flag and shots, in PaperWorld.
import type { ImageMetadata } from 'astro';
import castle from '../assets/art/layers/castle_castle.webp';
import crates from '../assets/art/layers/castle_crates.webp';
import kidOrange from '../assets/art/layers/castle_kid_orange.webp';
import kidPlum from '../assets/art/layers/castle_kid_plum.webp';
import beam from '../assets/art/layers/turf_beam.webp';
import can from '../assets/art/layers/turf_can.webp';
import kidPink from '../assets/art/layers/turf_kid_pink.webp';
import kidBob from '../assets/art/layers/turf_kid_yellow.webp';
import stands from '../assets/art/layers/turf_stands.webp';
import wedge from '../assets/art/layers/turf_wedge.webp';
import logs from '../assets/art/layers/woods_logs.webp';

export interface CastPiece {
  art: ImageMetadata;
  /** Center, as a share of the play area's width. */
  x: number;
  /** Foot and width, as shares of the scene's height. */
  foot: number;
  wide: number;
  mirror?: boolean;
  /** A player, who pops up from behind the piece drawn next. */
  player?: boolean;
}

export const casts: Record<'castle' | 'arena', CastPiece[]> = {
  castle: [
    { art: castle, x: 74, foot: 24, wide: 62 },
    { art: kidOrange, x: 20, foot: 13, wide: 32, player: true },
    { art: logs, x: 18, foot: 12, wide: 38 },
    { art: kidPlum, x: 63, foot: 15, wide: 32, mirror: true, player: true },
    { art: crates, x: 66, foot: 11, wide: 36 },
  ],
  arena: [
    { art: stands, x: 50, foot: 34, wide: 92 },
    { art: kidPink, x: 18, foot: 17, wide: 32, player: true },
    { art: beam, x: 20, foot: 12, wide: 42 },
    { art: can, x: 50, foot: 13, wide: 17 },
    { art: kidBob, x: 80, foot: 36, wide: 32, mirror: true, player: true },
    { art: wedge, x: 84, foot: 11, wide: 34 },
  ],
};
