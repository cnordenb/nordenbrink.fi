import { levels, parseCalendar, weekday, type Calendar } from "../src/portfolio/calendar.ts";
import type { CodeDay } from "../src/portfolio/overview.ts";

export type Load<T> = () => Promise<T | null>;

type Found = { readonly date: string; readonly contributionCount: number; readonly contributionLevel: unknown };


function attributes(tag: string): Map<string, string> {
  return new Map([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name = "", value = ""]) => [name, value]));
}

function countIn(tip: string): number {
  const said = /^(No|[\d,]+) contributions? on /.exec(tip.trim())?.[1] ?? "";
  return said === "No" ? 0 : Number.parseInt(said.replaceAll(",", ""), 10);
}

function countsIn(page: string): Map<string, number> {
  const tips = [...page.matchAll(/<tool-tip\b([^>]*)>([^<]*)<\/tool-tip>/g)];
  return new Map(tips.map(([, tag = "", tip = ""]) => [attributes(tag).get("for") ?? "", countIn(tip)]));
}

function daysIn(page: string): Found[] {
  const counts = countsIn(page);
  return [...page.matchAll(/<td\b[^>]*\bdata-date="[^>]*>/g)].map(([tag]) => attributes(tag)).map((cell) => ({
    date: cell.get("data-date") ?? "",
    contributionCount: counts.get(cell.get("id") ?? "") ?? Number.NaN,
    contributionLevel: levels[Number(cell.get("data-level"))],
  })).toSorted((a, b) => a.date.localeCompare(b.date));
}

function calendarIn(page: string): Calendar {
  const days = daysIn(page);
  const weeks: { contributionDays: Found[] }[] = [];
  for (const day of days) {
    if (weeks.length === 0 || weekday(day) === 0) weeks.push({ contributionDays: [] });
    weeks.at(-1)?.contributionDays.push(day);
  }
  const totalContributions = days.reduce((total, day) => total + day.contributionCount, 0);
  return parseCalendar({ totalContributions, weeks });
}

type Bar = { readonly x: number; readonly date: string; readonly sign: string; readonly lines: number };

const dayMs = 24 * 60 * 60 * 1000;
const barPattern = /<rect\b([^>]*)><title>(\d{4}-\d{2}-\d{2}): ([+-])([\d,]+) (?:additions|deletions)<\/title>/g;

function barsIn(page: string): Bar[] {
  return [...page.matchAll(barPattern)].map(([, tag = "", date = "", sign = "", lines = ""]) =>
    ({ x: Number(attributes(tag).get("x")), date, sign, lines: Number(lines.replaceAll(",", "")) }));
}

function dateAfter(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * dayMs).toISOString().slice(0, 10);
}

function linesOn(bars: readonly Bar[], date: string, sign: string): number {
  return bars.filter((bar) => bar.date === date && bar.sign === sign).reduce((sum, bar) => sum + bar.lines, 0);
}

type Axis = { readonly period: number; readonly from: number; readonly to: number };

function axisIn(page: string): Axis {
  const line = /<line\b[^>]*\bx1="([\d.]+)"[^>]*\bx2="([\d.]+)"/.exec(page);
  const days = /Last (\d+) days/.exec(page);
  if (line === null || days === null) throw new Error("The code graph has no days.");
  return { period: Number(days[1]), from: Number(line[1]), to: Number(line[2]) };
}

function codeDaysIn(page: string): { days: CodeDay[] } {
  const { period, from, to } = axisIn(page);
  const bars = barsIn(page);
  const first = bars[0];
  if (first === undefined) throw new Error("The code graph has no bars.");
  const start = dateAfter(first.date, -Math.round(((first.x - from) * period) / (to - from)));
  const days = Array.from({ length: period }, (_, index) => dateAfter(start, index));
  return { days: days.map((date) => ({ date, added: linesOn(bars, date, "+"), removed: linesOn(bars, date, "-") })) };
}

export async function githubPage(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`GitHub answered ${response.status}.`);
  return response.text();
}

function fetched<T>(what: string, url: string, found: (page: string) => T): Load<T> {
  return async () => {
    try {
      return found(await githubPage(url));
    } catch (error) {
      console.error(`The ${what} could not be fetched from GitHub:`, error);
      return null;
    }
  };
}

export function githubCalendar(account: string): Load<Calendar> {
  return fetched("commit graph", `https://github.com/users/${encodeURIComponent(account)}/contributions`, calendarIn);
}

export function githubCodeGraph(url: string): Load<{ days: CodeDay[] }> {
  return fetched("code graph", url, codeDaysIn);
}

export function refreshed<T>(load: Load<T>, everyMs: number): Load<T> {
  let kept: T | null = null;
  let asked = Number.NEGATIVE_INFINITY;
  let loading: Promise<void> = Promise.resolve();
  return async () => {
    if (Date.now() - asked >= everyMs) {
      asked = Date.now();
      loading = load().then((loaded) => {
        kept = loaded ?? kept;
      });
    }
    if (kept === null) await loading;
    return kept;
  };
}
