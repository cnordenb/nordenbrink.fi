import { field } from "../fields.ts";

export const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"] as const;

export type Level = (typeof levels)[number];

export type Day = {
  readonly date: string;
  readonly contributionCount: number;
  readonly contributionLevel: Level;
};

export type Week = { readonly contributionDays: readonly Day[] };

export type Calendar = {
  readonly totalContributions: number;
  readonly weeks: readonly Week[];
};

export type Month = { readonly name: string; readonly week: number };

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fail(what: string): never {
  throw new Error(`The commit graph has no ${what}.`);
}

function count(value: unknown, what: string): number {
  return Number.isInteger(value) && Number(value) >= 0 ? Number(value) : fail(what);
}

function list(value: unknown, what: string): readonly unknown[] {
  return Array.isArray(value) && value.length > 0 ? value : fail(what);
}

function level(value: unknown): Level {
  return levels.find((name) => name === value) ?? fail("level");
}

function day(value: unknown): Day {
  const date = field(value, "date");
  return {
    date: typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : fail("date"),
    contributionCount: count(field(value, "contributionCount"), "count"),
    contributionLevel: level(field(value, "contributionLevel")),
  };
}

export function parseCalendar(data: unknown): Calendar {
  return {
    totalContributions: count(field(data, "totalContributions"), "total"),
    weeks: list(field(data, "weeks"), "weeks")
      .map((week) => ({ contributionDays: list(field(week, "contributionDays"), "days").map(day) })),
  };
}

export function weekday(day: Pick<Day, "date">): number {
  return new Date(`${day.date}T00:00:00Z`).getUTCDay();
}

export function contributions(count: number): string {
  return `${count.toLocaleString("en")} ${count === 1 ? "contribution" : "contributions"}`;
}

function monthOf(week: Week): number {
  return Number(week.contributionDays[0]?.date.slice(5, 7) ?? 0);
}

export function months(weeks: readonly Week[]): Month[] {
  const starts = weeks.map(monthOf);
  const named = starts.flatMap((month, week) =>
    (month === starts[week - 1] ? [] : [{ name: monthNames[month - 1] ?? "", week }]));
  return (named[1]?.week ?? weeks.length) < 3 ? named.slice(1) : named;
}
