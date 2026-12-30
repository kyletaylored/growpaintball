// Browser helpers for event lists. Dates are "2027-03-13" strings, so they compare as text.
const two = (n: number) => String(n).padStart(2, '0');

/** Today where the visitor is. */
export const today = (now = new Date()): string => `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

export interface EventFacts {
  start: string;
  end: string;
  type: string;
  name: string;
  place: string;
  beginner: boolean;
  /** "full" or "cancelled", said beside the name in the calendar. */
  note?: string;
}
export interface EventFilters {
  text: string;
  type: string;
  beginner: boolean;
  day: string;
}

export const onDay = (event: EventFacts, day: string): boolean => event.start <= day && day <= event.end;

export const eventMatches = (event: EventFacts, { text, type, beginner, day }: EventFilters): boolean => {
  const words = text.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const hay = `${event.name} ${event.place}`.toLowerCase();
  return words.every((word) => hay.includes(word)) && (!type || event.type === type) && (!beginner || event.beginner) && (!day || onDay(event, day));
};

/** The weeks of a month, Sunday first. Days outside the month are undefined. */
export function monthWeeks(month: string): (string | undefined)[][] {
  const [year = 0, m = 1] = month.split('-').map(Number);
  const blank = new Date(Date.UTC(year, m - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const cells = [...Array<undefined>(blank), ...Array.from({ length }, (_, i) => `${month}-${two(i + 1)}`)];
  while (cells.length % 7) cells.push(undefined);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

export const moveMonth = (month: string, by: number): string => {
  const [year = 0, m = 1] = month.split('-').map(Number);
  const date = new Date(Date.UTC(year, m - 1 + by, 1));
  return `${date.getUTCFullYear()}-${two(date.getUTCMonth() + 1)}`;
};
