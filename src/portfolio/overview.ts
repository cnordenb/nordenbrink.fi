import { field } from "../fields.ts";
import { linesOf, type Project } from "./catalogue.ts";

export type Share = {
  readonly language: string;
  readonly lines: number;
  readonly fraction: number;
};

export type Kloc = {
  readonly total: number;
  readonly average: number;
};

export type Week = {
  readonly start: string;
  readonly commits: number;
};

const dayMs = 24 * 60 * 60 * 1000;

export function languageShares(projects: readonly Project[]): Share[] {
  const lines = new Map<string, number>();
  for (const project of projects) {
    for (const [language, count] of Object.entries(project.languages)) {
      lines.set(language, (lines.get(language) ?? 0) + count);
    }
  }
  const all = [...lines.values()].reduce((sum, count) => sum + count, 0);
  return [...lines]
    .map(([language, count]) => ({ language, lines: count, fraction: count / all }))
    .toSorted((a, b) => b.lines - a.lines || a.language.localeCompare(b.language));
}

export function klocStats(projects: readonly Project[]): Kloc {
  const total = projects.reduce((sum, project) => sum + linesOf(project), 0) / 1000;
  return { total, average: projects.length === 0 ? 0 : total / projects.length };
}

export function formatKloc(kloc: number): string {
  return kloc.toFixed(1);
}

function commitsIn(payload: unknown): number {
  const size = field(payload, "size");
  const commits = field(payload, "commits");
  if (typeof size === "number") return size;
  return Array.isArray(commits) ? commits.length : 1;
}

function pushDay(event: unknown): string | null {
  const created = field(event, "created_at");
  if (field(event, "type") !== "PushEvent" || typeof created !== "string") return null;
  return created.slice(0, 10);
}

export function weeklyCommits(events: readonly unknown[], today: string, weeks: number): Week[] {
  const end = Date.parse(today);
  const counts = Array.from({ length: weeks }, () => 0);
  for (const event of events) {
    const day = pushDay(event);
    if (day === null) continue;
    const index = weeks - 1 - Math.floor((end - Date.parse(day)) / dayMs / 7);
    if (index >= 0 && index < weeks) counts[index] = (counts[index] ?? 0) + commitsIn(field(event, "payload"));
  }
  return counts.map((commits, index) => ({
    start: new Date(end - ((weeks - index) * 7 - 1) * dayMs).toISOString().slice(0, 10),
    commits,
  }));
}

export function commitCount(commits: number): string {
  return `${commits} ${commits === 1 ? "commit" : "commits"}`;
}

export function commitSummary(weeks: readonly Week[]): string {
  const total = weeks.reduce((sum, week) => sum + week.commits, 0);
  return `${commitCount(total)} in the last ${weeks.length} weeks`;
}
