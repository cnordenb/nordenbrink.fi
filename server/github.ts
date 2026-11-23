import { levels, parseCalendar, weekday, type Calendar } from "../src/portfolio/calendar.ts";

export type Load<T> = () => Promise<T | null>;

type Found = { readonly date: string; readonly contributionCount: number; readonly contributionLevel: unknown };

const hourMs = 60 * 60 * 1000;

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

function pictureIn(page: string): string {
  if (!page.includes("<svg")) throw new Error("The code graph is not an SVG picture.");
  return page;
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

export function githubCodeGraph(url: string): Load<string> {
  return fetched("code graph", url, pictureIn);
}

export function hourly<T>(load: Load<T>): Load<T> {
  let kept: T | null = null;
  let asked = Number.NEGATIVE_INFINITY;
  let loading: Promise<void> = Promise.resolve();
  return async () => {
    if (Date.now() - asked >= hourMs) {
      asked = Date.now();
      loading = load().then((loaded) => {
        kept = loaded ?? kept;
      });
    }
    if (kept === null) await loading;
    return kept;
  };
}
