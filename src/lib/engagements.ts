import type { CollectionEntry } from 'astro:content';

export type Engagement = CollectionEntry<'engagements'>;

/** Today's date as YYYY-MM-DD (build time). */
export const todayISO = (): string => new Date().toISOString().slice(0, 10);

/** Last day of the event (end if given, otherwise start). */
export const lastDay = (e: Engagement): string => e.data.end ?? e.data.start;

/**
 * An engagement is upcoming until its last day has passed.
 * The site is rebuilt daily (see .github/workflows/deploy.yml), so entries
 * move from "Upcoming" to "Past Events" on their own.
 */
export const isUpcoming = (e: Engagement, today = todayISO()): boolean => lastDay(e) >= today;

export const byStartAsc = (a: Engagement, b: Engagement) =>
  a.data.start.localeCompare(b.data.start) || a.id.localeCompare(b.id);

export const byStartDesc = (a: Engagement, b: Engagement) => byStartAsc(b, a);

export const speakersOf = (e: Engagement) => {
  const names = Array.isArray(e.data.speaker) ? e.data.speaker : [e.data.speaker];
  const ids = Array.isArray(e.data.speakerId) ? e.data.speakerId : [e.data.speakerId];
  return names.map((name, idx) => ({ name, id: ids[idx] ?? ids[0] }));
};
