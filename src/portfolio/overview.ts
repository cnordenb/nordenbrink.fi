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
  const sorted = [...lines].toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const kept: Lines[] = sorted.length <= slices ? sorted
    : [...sorted.slice(0, slices - 1), ["Other", sum(sorted.slice(slices - 1))]];
  return kept.map(([language, count]) => ({ language, lines: count, fraction: count / sum(sorted) }));
}

export function klocStats(projects: readonly Project[]): Kloc {
  const total = projects.reduce((sum, project) => sum + linesOf(project), 0) / 1000;
  return { total, average: projects.length === 0 ? 0 : total / projects.length };
}

export function formatKloc(kloc: number): string {
  return kloc.toFixed(1);
}
