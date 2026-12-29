// Compiles design/tokens.json into src/styles/tokens.css. Run: npm run tokens
// Fails if any text or border pair drops below its contrast target.
import { readFile, writeFile } from 'node:fs/promises';

const t = JSON.parse(await readFile('design/tokens.json', 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const first = themes[0];
const color = Object.fromEntries(t.color.tokens.map((c) => [c.name, c.value]));

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const pairs = [
  ...['ink', 'ink-muted', 'field'].flatMap((f) => ['paper', 'paper-raised', 'paper-sunk'].map((b) => [f, b, 4.5])),
  ['splat', 'paper', 4.5], ['splat', 'paper-raised', 4.5],
  ['on-field', 'field', 4.5], ['on-sun', 'sun', 4.5], ['on-splat', 'splat', 4.5],
  ['line', 'paper', 3], ['line', 'paper-raised', 3],
];
const failures = themes.flatMap((theme) =>
  pairs
    .map(([f, b, min]) => [theme, f, b, min, contrast(color[f][theme], color[b][theme])])
    .filter(([, , , min, ratio]) => ratio < min),
);
if (failures.length) {
  for (const [theme, f, b, min, ratio] of failures) console.error(`${theme}: ${f} on ${b} is ${ratio.toFixed(2)}, needs ${min}`);
  process.exit(1);
}

let css = '/* Generated from design/tokens.json by npm run tokens. Do not edit. */\n';
for (const f of t.type.fonts) {
  css += `@font-face {\n  font-family: "${f.family}";\n  src: url("../assets/${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-display: swap;\n}\n`;
}
for (const id of themes) {
  css += `${id === first ? ':root,\n' : ''}[data-theme="${id}"] {\n`;
  for (const c of t.color.tokens) css += `  --${c.name}: ${c.value[id] ?? c.value[first]};\n`;
  css += '}\n';
}
css += ':root {\n';
for (const k of ['spacing', 'radius']) for (const x of t[k].tokens) css += `  --${x.name}: ${x.value};\n`;
for (const [k, v] of Object.entries(t.type.families)) css += `  --font-${k}: ${v};\n`;
css += '}\n';
for (const g of t.type.groups) {
  for (const s of g.styles) {
    css += `.${s.name} {\n  font-family: var(--font-${g.family});\n  font-size: ${s.fontSize};\n  line-height: ${s.lineHeight};\n  font-weight: ${s.fontWeight};\n}\n`;
  }
}
await writeFile('src/styles/tokens.css', css);
console.log(`Wrote src/styles/tokens.css (${themes.length} themes, contrast OK)`);
