export const githubProfile = "https://github.com/Wavv24";
export const calendarUrl = "https://github.com/users/Wavv24/contributions";

export type Calendar = {
  start: string;
  counts: number[];
  levels: string;
};

const dayMs = 86_400_000;

export function dateAt(start: string, index: number) {
  return new Date(Date.parse(start) + index * dayMs);
}

// GitHub groups cells by weekday. Join each tooltip to its cell before sorting.
export function parseCalendar(html: string): Calendar {
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)) {
    counts.set(id, count.toLowerCase() === "no" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days: { date: string; count: number; level: string }[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? "");
    if (!date || !level || count === undefined || !Number.isSafeInteger(count) || (level === "0") !== (count === 0)) {
      throw new Error("Incomplete GitHub day");
    }
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.length > 371 || new Date(days[0].date).getUTCDay() !== 0 ||
      days.some((day, i) => Date.parse(day.date) !== dateAt(days[0].date, i).getTime())) {
    throw new Error("Incomplete GitHub calendar");
  }
  return { start: days[0].date, counts: days.map(day => day.count), levels: days.map(day => day.level).join("") };
}
