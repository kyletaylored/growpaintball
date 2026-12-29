// Cuts paper edges: each returns a CSS clip-path for a sheet whose top edge is a row of hills,
// bushes or straight scissor cuts. The same seed always gives the same edge.
type Edge = 'hills' | 'bushes' | 'cuts';

const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const polygon = (points: [number, number][]) =>
  `polygon(${points.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(',')},100% 100%,0 100%)`;

/** `depth` is how much of the sheet's height the edge may use, 0 to 100. */
export function paperEdge(edge: Edge, seed: number, count: number, depth = 100): string {
  const next = random(seed * 7919 + 1);
  next();
  const points: [number, number][] = [];
  if (edge === 'cuts') {
    for (let i = 0; i <= count; i++) points.push([(i / count) * 100, next() * depth]);
    return polygon(points);
  }
  if (edge === 'bushes') {
    const sizes = Array.from({ length: count }, () => 0.55 + next());
    const total = sizes.reduce((sum, size) => sum + size, 0);
    let left = 0;
    for (const size of sizes) {
      const width = (size / total) * 100;
      const base = (0.62 + next() * 0.2) * depth;
      const rise = Math.min(base, (0.3 + size * 0.24) * depth);
      for (let step = 0; step <= 8; step++) {
        const angle = Math.PI * (step / 8);
        points.push([left + (0.5 - Math.cos(angle) * 0.5) * width, base - Math.sin(angle) * rise]);
      }
      left += width;
    }
    return polygon(points);
  }
  const [a, b] = [next() * 6, next() * 6];
  for (let i = 0; i <= 48; i++) {
    const x = (i / 48) * Math.PI * 2;
    const wave = Math.sin((x * count) / 2 + a) * 0.65 + Math.sin(x * count * 0.85 + b) * 0.35;
    points.push([(i / 48) * 100, ((wave + 1) / 2) * depth]);
  }
  return polygon(points);
}
