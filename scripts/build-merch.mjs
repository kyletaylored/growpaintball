// Draws the sample shop pictures: flat cut-paper products with the logo on them. Run: npm run merch
// Reads src/assets/logo/ (from build-logo.py) and writes src/assets/merch/, the phone home-screen icon and the share picture. These are mockups, not photos of real items.
import { mkdir, readFile, stat } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = 'src/assets/merch';
const { color } = JSON.parse(await readFile('design/tokens.json', 'utf8'));
const c = Object.fromEntries(color.tokens.map((t) => [t.name, t.value.recreational]));

const place = async (file, x, y, width, turn = 0) => {
  const svg = await readFile(`src/assets/logo/${file}.svg`, 'utf8');
  const [, box] = svg.match(/viewBox="([^"]+)"/);
  const [, , w, h] = box.split(' ').map(Number);
  const height = (width * h) / w;
  return svg
    .replace('<svg ', `<g transform="rotate(${turn} ${x} ${y})"><svg x="${x - width / 2}" y="${y - height / 2}" width="${width}" height="${height}" `)
    .replace('</svg>', '</svg></g>');
};
// One paper layer: a shape with a small shadow under it.
const cut = (fill, points) => `<g filter="url(#lift)"><path fill="${fill}" d="${points}"/></g>`;
const flat = (fill, d, opacity = 1) => `<path fill="${fill}" d="${d}" opacity="${opacity}"/>`;
const stitches = (d, stroke) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="5" stroke-dasharray="15 11" stroke-linecap="round"/>`;

const items = {
  tee: cut(c.field, 'M290 96L196 130L62 262L150 372L214 326L206 706L594 700L588 326L650 374L740 258L606 130L512 96L472 134L402 148L330 134Z')
    + flat(c['scene-near'], 'M290 96L330 134L402 148L472 134L512 96L492 90L456 116L402 124L346 116L310 90Z')
    + flat(c['scene-near'], 'M214 326L222 250L230 706L206 706Z', 0.45) + flat(c['scene-near'], 'M588 326L578 250L570 700L594 700Z', 0.45)
    + (await place('logo-on-color', 401, 320, 310)),
  hoodie: cut(c.ink, 'M286 150L186 188L76 620L170 650L222 470L216 712L586 708L578 470L632 650L726 616L612 186L514 150Z')
    + cut(c.ink, 'M280 176L300 76L400 40L502 78L520 176L462 236L400 254L336 236Z')
    + flat(c['scene-near'], 'M322 170L336 104L400 80L466 106L478 170L438 210L400 220L360 210Z')
    + cut(c['ink-muted'], 'M286 536L514 534L556 650L540 672L260 674L246 652Z')
    + flat(c['paper-raised'], 'M352 232L362 234L364 316L354 316Z') + flat(c['paper-raised'], 'M438 234L448 232L450 300L440 300Z')
    + (await place('logo-on-color', 401, 426, 250)),
  cap: cut(c['scene-mid'], 'M150 470L164 340L230 230L330 168L440 164L548 214L622 312L644 452L400 500Z')
    + flat(c.field, 'M330 168L440 164L400 158ZM394 164L402 164L412 490L398 492Z', 0.5)
    + cut(c.sun, 'M138 462L392 494L652 440L730 520L738 578L640 596L402 566L196 566L112 532Z')
    + flat(c['scene-prop'], 'M150 482L394 514L660 458L652 440L392 494L138 462Z', 0.55)
    + cut(c.sun, 'M362 152L392 140L424 150L420 170L366 172Z')
    + (await place('symbol-on-color', 392, 326, 224)),
  bottle: cut(c.ink, 'M330 60L470 58L476 150L324 152Z') + cut(c['ink-muted'], 'M310 140L490 138L494 184L306 186Z')
    + cut(c.sun, 'M300 180L500 178L548 252L552 724L536 744L264 746L248 726L250 254Z')
    + flat(c['paper-raised'], 'M276 268L300 262L302 700L278 704Z', 0.45)
    + flat(c['scene-prop'], 'M249 690L552 688L552 724L536 744L264 746L248 726Z', 0.5)
    + (await place('symbol-on-color', 400, 460, 226)),
  stickers:
    cut(c['paper-raised'], 'M96 154L560 74L604 316L138 396Z') + (await place('logo', 350, 234, 380, -9.6))
    + `<g filter="url(#lift)">${await place('symbol-on-color', 262, 560, 320, -4)}</g>`
    + cut(c.field, 'M470 430L730 462L700 690L442 660Z') + (await place('logo-one-color-white', 586, 560, 208, 7)),
  patch: cut(c.field, 'M400 70L522 90L628 154L700 254L728 376L706 500L640 606L540 682L418 714L294 700L186 640L108 544L74 424L88 300L146 190L238 110Z')
    + cut(c['paper-raised'], 'M400 112L506 130L598 186L660 274L684 378L666 484L608 578L522 644L416 670L308 658L214 606L148 522L118 420L130 312L180 216L260 146Z')
    + stitches('M400 90L514 110L614 170L680 264L706 378L686 492L624 592L530 662L416 692L302 680L200 622L128 534L96 422L108 306L164 204L250 128Z', c.sun)
    + (await place('symbol', 400, 388, 400)),
};

const defs = `<defs>
  <filter id="lift" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="3" dy="9" stdDeviation="6" flood-color="${c.ink}" flood-opacity=".3"/></filter>
</defs>`;
const grain = await sharp('src/assets/textures/paper-grain.webp').png().toBuffer();
await mkdir(OUT, { recursive: true });
for (const [name, body] of Object.entries(items)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">${defs}${body}</svg>`;
  const out = `${OUT}/${name}.webp`;
  await sharp(Buffer.from(svg)).composite([{ input: grain, tile: true, blend: 'atop' }]).webp({ quality: 88 }).toFile(out);
  console.log(`wrote ${out} (${Math.round((await stat(out)).size / 1024)} KB)`);
}

const icon = await sharp('src/assets/logo/symbol-on-color.svg', { density: 200 }).resize(156).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 3, background: c.field } }).composite([{ input: icon }]).png().toFile('public/apple-touch-icon.png');
console.log('wrote public/apple-touch-icon.png');

// The picture shown when a page is shared: the logo on a paper sheet over the approved woods scene.
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${defs}${cut(c['paper-raised'], 'M250 112L610 100L952 114L946 330L954 520L600 532L246 518L252 340Z')}${await place('logo', 600, 316, 560)}</svg>`;
await sharp('src/assets/art/scene_woods.webp').resize(1200, 630, { fit: 'cover' }).composite([{ input: Buffer.from(sheet) }]).webp({ quality: 86 }).toFile('src/assets/logo/share.webp');
console.log('wrote src/assets/logo/share.webp');
