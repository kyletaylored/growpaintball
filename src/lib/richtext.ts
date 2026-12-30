import type { RichText } from './content';

type Block = Extract<RichText[number], { _type: 'block' }>;
export interface Heading {
  id: string;
  text: string;
}

const words = (block: Block) => block.children.map((child) => child.text).join('');

/** The address of every heading, by block key. "What to bring" becomes "what-to-bring"; a repeat gets a number. */
export function headingIds(body: RichText): Map<string, string> {
  const ids = new Map<string, string>();
  for (const block of body) {
    if (block._type !== 'block' || !block.style.startsWith('h')) continue;
    const base = words(block).toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'part';
    // These belong to the page itself: its frame, its contents list and the sign-up form.
    let id = /^(main|join|contents)(-|$)/.test(base) ? `about-${base}` : base;
    for (let n = 2; [...ids.values()].includes(id); n += 1) id = `${base}-${n}`;
    ids.set(block._key, id);
  }
  return ids;
}

/** The main headings, for a list of contents. */
export function contents(body: RichText): Heading[] {
  const ids = headingIds(body);
  return body.flatMap((block) => (block._type === 'block' && block.style === 'h2' ? [{ id: ids.get(block._key)!, text: words(block) }] : []));
}
