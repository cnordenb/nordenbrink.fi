import { levels, parseCalendar, weekday, type Calendar } from "../src/portfolio/calendar.ts";

export type Load = () => Promise<Calendar | null>;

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

export function githubCalendar(account: string): Load {
  return async () => {
    try {
      const response = await fetch(`https://github.com/users/${encodeURIComponent(account)}/contributions`);
      if (!response.ok) throw new Error(`GitHub answered ${response.status}.`);
      return calendarIn(await response.text());
    } catch (error) {
      console.error("The commit graph could not be fetched from GitHub:", error);
      return null;
    }
  };
}

export function hourly(load: Load): Load {
  let kept: Calendar | null = null;
  let asked = Number.NEGATIVE_INFINITY;
  return async () => {
    if (Date.now() - asked >= hourMs) {
      asked = Date.now();
      kept = (await load()) ?? kept;
    }
    return kept;
  };
}
