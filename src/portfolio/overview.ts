import { linesOf, type Project } from "./catalogue.ts";
import { fail, field, list, matching } from "../fields.ts";

export type Share = {
  readonly language: string;
  readonly lines: number;
  readonly fraction: number;
};

export type Kloc = {
  readonly total: number;
  readonly average: number;
};

export type CodeDay = {
  readonly date: string;
  readonly added: number;
  readonly removed: number;
};

export const slices = 6;

export function colourOf(colours: Readonly<Record<string, string>>, language: string): string {
  return colours[language] ?? "var(--muted)";
}

type Lines = readonly [string, number];

function sum(counts: readonly Lines[]): number {
  return counts.reduce((total, [, count]) => total + count, 0);
}

export function languageShares(projects: readonly Project[]): Share[] {
  const lines = new Map<string, number>();
  for (const project of projects) {
    for (const [language, count] of Object.entries(project.languages)) {
      lines.set(language, (lines.get(language) ?? 0) + count);
    }
  }
  const sorted = [...lines].filter(([, count]) => count > 0)
    .toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const kept: Lines[] = sorted.length <= slices ? sorted
    : [...sorted.slice(0, slices - 1), ["Other", sum(sorted.slice(slices - 1))]];
  return kept.map(([language, count]) => ({ language, lines: count, fraction: count / sum(sorted) }));
}

export function klocStats(projects: readonly Project[]): Kloc {
  const total = projects.reduce((sum, project) => sum + linesOf(project), 0) / 1000;
  return { total, average: projects.length === 0 ? 0 : total / projects.length };
}

export type Stacked = {
  readonly tag: string;
  readonly projects: number;
};

export function stackOf(projects: readonly Project[]): Stacked[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tag of new Set([...project.frameworks, ...project.technologies])) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts].map(([tag, count]) => ({ tag, projects: count }))
    .toSorted((a, b) => b.projects - a.projects || a.tag.localeCompare(b.tag));
}

export function largestOf(projects: readonly Project[]): Project | undefined {
  return projects.toSorted((a, b) => linesOf(b) - linesOf(a))[0];
}

export function latestOf(projects: readonly Project[]): Project | undefined {
  return projects.toSorted((a, b) => b.updated.localeCompare(a.updated))[0];
}

export function formatKloc(kloc: number): string {
  return kloc.toFixed(1);
}

function lineCount(value: unknown, where: string): number {
  return Number.isInteger(value) && Number(value) >= 0 ? Number(value) : fail(where, "a count of lines");
}

export function parseCodeDays(data: unknown): CodeDay[] {
  return list(field(data, "days"), "days").map((day) => ({
    date: matching(field(day, "date"), "a day's date", /^\d{4}-\d{2}-\d{2}$/, "a date"),
    added: lineCount(field(day, "added"), "lines added"),
    removed: lineCount(field(day, "removed"), "lines removed"),
  }));
}
