// "One spin per day" uses the UK calendar date, the date a UK visitor sees on their phone.
// Vercel's servers run on UTC, which is one hour behind the UK in summer, so we never use
// the server's own date. Two things live here:
//   ukDate(now)        -> "2026-12-17", the day an entry counts for
//   nextUkMidnight(now) -> the moment the next free spin opens, for the countdown

const UK = "Europe/London";

// "en-CA" writes dates as YYYY-MM-DD, the format Postgres expects for a date column.
const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: UK,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const partsFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: UK,
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
});

/** The UK calendar date at `now`, as "YYYY-MM-DD". */
export function ukDate(now: Date = new Date()): string {
  return dateFormat.format(now);
}

/** Read the UK wall-clock time at `instant` as numbers. */
function ukParts(instant: number) {
  const parts: Record<string, number> = {};
  for (const p of partsFormat.formatToParts(instant)) {
    if (p.type !== "literal") parts[p.type] = Number(p.value);
  }
  return parts as { year: number; month: number; day: number; hour: number; minute: number; second: number };
}

/** How far the UK clock is ahead of UTC at `instant`, in milliseconds (0 in winter, 1 hour in summer). */
function ukOffset(instant: number): number {
  const p = ukParts(instant);
  const ukAsIfUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return ukAsIfUtc - Math.floor(instant / 1000) * 1000;
}

/** The exact moment the UK clock next reads 00:00, as a Date. */
export function nextUkMidnight(now: Date = new Date()): Date {
  const today = ukParts(now.getTime());
  // Midnight "tomorrow" if the UK clock were UTC. Date.UTC rolls 31 Dec into 1 Jan for us.
  const midnightAsIfUtc = Date.UTC(today.year, today.month - 1, today.day + 1);
  // The UK clock changes at 01:00 UTC, never at midnight, so the offset at this moment is the right one.
  return new Date(midnightAsIfUtc - ukOffset(midnightAsIfUtc));
}
