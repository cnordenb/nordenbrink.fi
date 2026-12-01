import { test } from "node:test";
import assert from "node:assert/strict";
import { klocStats, languageShares } from "../../src/portfolio/overview.ts";
import { percent } from "../../src/portfolio/charts.ts";
import type { Project } from "../../src/portfolio/catalogue.ts";

function project(name: string, languages: Record<string, number>): Project {
  return { name, description: "", url: `https://github.com/cnordenb/${name}`, updated: "2026-11-01", languages,
    frameworks: [], technologies: [] };
}

const projects = [
  project("crapper", { Python: 3000 }),
  project("ledgerly", { TypeScript: 5000, CSS: 3000 }),
  project("passgen", { TypeScript: 1000 }),
];

test("Test 8: each language's share of the pie is its lines out of all lines, largest first, none if no lines", () => {
  assert.deepEqual(languageShares([...projects, project("notes", { Go: 0 })]), [
    { language: "TypeScript", lines: 6000, fraction: 0.5 },
    { language: "CSS", lines: 3000, fraction: 0.25 },
    { language: "Python", lines: 3000, fraction: 0.25 },
  ]);
});

test("Test 9: the stats are the total KLOC and the average KLOC per project", () => {
  assert.deepEqual(klocStats(projects), { total: 12, average: 4 });
});

test("Test 10: the pie names six languages, or five and the rest together as Other", () => {
  const six = { A: 700, B: 600, C: 500, D: 400, E: 300, F: 200 };
  const slices = (languages: Record<string, number>) => languageShares([project("polyglot", languages)])
    .map((share) => `${share.language} ${share.lines} ${percent(share.fraction)}`);
  assert.deepEqual([slices(six), slices({ ...six, G: 100 })], [
    ["A 700 26%", "B 600 22%", "C 500 19%", "D 400 15%", "E 300 11%", "F 200 7%"],
    ["A 700 25%", "B 600 21%", "C 500 18%", "D 400 14%", "E 300 11%", "Other 300 11%"],
  ]);
});
