/** "2026-12-29" -> "December 29, 2026" */
export const formatDate = (date: string): string =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

const day = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(new Date(`${date}T00:00:00Z`));

/** "Saturday, March 13, 2027", or "March 20 to 21, 2027" for a longer event. */
export function formatEventDates(start: string, end: string): string {
  if (start === end) return day(start, { dateStyle: 'full' });
  if (start.slice(0, 7) === end.slice(0, 7)) return `${day(start, { month: 'long', day: 'numeric' })} to ${Number(end.slice(8))}, ${start.slice(0, 4)}`;
  return `${formatDate(start)} to ${formatDate(end)}`;
}
export const formatMonth = (date: string): string => day(date, { month: 'short' });

/** "09:30" -> "9:30 am" */
export const formatTime = (time: string): string => {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${hour < 12 ? 'am' : 'pm'}`;
};

export const formatMoney = (amount: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger' }).format(amount);

export const sentenceCase = (value: string): string => {
  const words = value.replaceAll('_', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};
