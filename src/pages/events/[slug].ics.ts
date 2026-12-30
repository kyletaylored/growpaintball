// A calendar file for each event. Times have no time zone on purpose: they are the field's local time.
import type { APIRoute } from 'astro';
import { getEvents, type FieldEvent } from '../../lib/content';
import { withBase } from '../../lib/url';

export async function getStaticPaths() {
  return (await getEvents()).filter((event) => event.event_status !== 'cancelled').map((event) => ({ params: { slug: event.slug }, props: { event } }));
}

const safe = (value: string) => value.replace(/[\\;,]/g, '\\$&').replaceAll('\n', '\\n');
const stamp = (date: string, time: string) => `${date}T${time}00`.replace(/[-:]/g, '');
/** Lines may hold 75 bytes; longer ones continue after a line break and a space. */
const fold = (line: string) => {
  const parts: string[] = [];
  let part = '';
  for (const letter of line) {
    if (new TextEncoder().encode(part + letter).length > 73) {
      parts.push(part);
      part = '';
    }
    part += letter;
  }
  return [...parts, part].join('\r\n ');
};

export const GET: APIRoute<{ event: FieldEvent }> = ({ props: { event }, site }) => {
  const { field } = event;
  const url = new URL(withBase(`/events/${event.slug}`), site).href;
  // A longer event is an all-day entry, because the hours apply to each day. The end is the day after.
  const after = new Date(`${event.ends}T00:00:00Z`);
  after.setUTCDate(after.getUTCDate() + 1);
  const when = event.end_date
    ? [`DTSTART;VALUE=DATE:${event.start_date.replaceAll('-', '')}`, `DTEND;VALUE=DATE:${after.toISOString().slice(0, 10).replaceAll('-', '')}`]
    : [`DTSTART:${stamp(event.start_date, event.start_time)}`, `DTEND:${stamp(event.start_date, event.end_time)}`];
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Grow Paintball//Events//EN', 'BEGIN:VEVENT',
    `UID:${event.slug}@growpaintball.org`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    ...when,
    `SUMMARY:${safe(event.name)}`,
    `LOCATION:${safe(`${field.name}, ${field.street_address}, ${field.city}, ${field.state} ${field.zip}`)}`,
    `DESCRIPTION:${safe(`${event.summary}\n${url}`)}`,
    `URL:${url}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ];
  return new Response(lines.map(fold).join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
