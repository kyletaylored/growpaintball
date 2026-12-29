// Makes web-sized images from approved art. Run: npm run art
// Reads art-pipeline/manifest.json, skips anything not approved, and writes src/assets/art/.
// Astro makes the final AVIF/WebP sizes from these at build time.
import { access, mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT = 'src/assets/art';
const SIZE = { scene: 2400, prop: 1200, fx: 1200 };
const { assets } = JSON.parse(await readFile('art-pipeline/manifest.json', 'utf8'));
const exists = (p) => access(p).then(() => true, () => false);
await mkdir(OUT, { recursive: true });

for (const a of assets) {
  if (!SIZE[a.kind]) continue; // boards are reference only
  if (a.stages?.concept?.status !== 'approved') {
    console.log(`skip  ${a.id} (not approved)`);
    continue;
  }
  const src = path.resolve(a.stages.concept.image);
  const cutout = path.join(path.dirname(src), 'cutout.png');
  const useCutout = a.kind !== 'scene' && (await exists(cutout));
  let img = sharp(useCutout ? cutout : src, { limitInputPixels: 40_000_000 });
  if (useCutout) img = sharp(await img.trim().toBuffer());
  const out = path.join(OUT, `${a.id}.webp`);
  await img.resize({ width: SIZE[a.kind], height: SIZE[a.kind], fit: 'inside', withoutEnlargement: true }).webp({ quality: 88 }).toFile(out);
  const { size } = await stat(out);
  console.log(`wrote ${out} (${Math.round(size / 1024)} KB${useCutout ? ', transparent' : ''})`);
}
