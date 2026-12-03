import { field, fail, list } from "../src/fields.ts";
import { levels, parseCalendar, type Calendar } from "../src/portfolio/calendar.ts";
import type { Load } from "./github.ts";

export type Forgejo = { readonly url: string; readonly user: string; readonly token: string };

type Entry = { readonly timestamp: number; readonly contributions: number };

const dayMs = 24 * 60 * 60 * 1000;
const weeksShown = 53;

function whole(value: unknown, where: string): number {
  return Number.isInteger(value) ? Number(value) : fail(where, "a whole number");
}

function entries(data: unknown): Entry[] {
  return list(data, "Forgejo's heatmap").map((entry) => ({
    timestamp: whole(field(entry, "timestamp"), "A heatmap timestamp"),
    contributions: whole(field(entry, "contributions"), "A heatmap count"),
  }));
}

function dateOf(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function countOn(counts: ReadonlyMap<string, number>, date: string): number {
  return counts.get(date) ?? 0;
}

function countsByDate(found: readonly Entry[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const entry of found) {
    const date = dateOf(entry.timestamp * 1000);
    counts.set(date, countOn(counts, date) + entry.contributions);
  }
  return counts;
}

export function heatmapCalendar(found: readonly Entry[], now: number): Calendar {
  const today = Date.parse(dateOf(now));
  const start = today - (new Date(today).getUTCDay() + 7 * (weeksShown - 1)) * dayMs;
  const counts = countsByDate(found);
  const days = Array.from({ length: (today - start) / dayMs + 1 }, (_, index) => {
    const date = dateOf(start + index * dayMs);
    return { date, contributionCount: countOn(counts, date) };
  });
  const most = Math.max(1, ...days.map((day) => day.contributionCount));
  const weeks = Array.from({ length: weeksShown }, (_, week) => ({
    contributionDays: days.slice(week * 7, week * 7 + 7)
      .map((day) => ({ ...day, contributionLevel: levels[Math.ceil((4 * day.contributionCount) / most)] })),
  }));
  return parseCalendar({ totalContributions: days.reduce((sum, day) => sum + day.contributionCount, 0), weeks });
}

function headersFor(token: string): Record<string, string> {
  return token === "" ? {} : { Authorization: `token ${token}` };
}

async function heatmapOf(url: string, headers: Record<string, string>): Promise<Calendar> {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`Forgejo answered ${response.status}.`);
  return heatmapCalendar(entries(await response.json()), Date.now());
}

function logged(error: unknown): null {
  console.error("The commit graph could not be fetched from Forgejo:", error);
  return null;
}

export function forgejoCalendar(forgejo: Forgejo): Load<Calendar> {
  if (forgejo.url === "") return async () => null;
  const url = `${forgejo.url}/api/v1/users/${encodeURIComponent(forgejo.user)}/heatmap`;
  const headers = headersFor(forgejo.token);
  return () => heatmapOf(url, headers).catch(logged);
}
