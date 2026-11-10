import { test } from "node:test";
import assert from "node:assert/strict";
import { klocStats, languageShares, weeklyCommits } from "../../src/portfolio/overview.ts";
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

function push(day: string, size: number): unknown {
  return { type: "PushEvent", created_at: `${day}T10:00:00Z`, payload: { size } };
}

test("Test 8: each language's share of the pie is its lines out of all lines, largest first", () => {
  assert.deepEqual(languageShares(projects), [
    { language: "TypeScript", lines: 6000, fraction: 0.5 },
    { language: "CSS", lines: 3000, fraction: 0.25 },
    { language: "Python", lines: 3000, fraction: 0.25 },
  ]);
});

test("Test 9: the stats are the total KLOC and the average KLOC per project", () => {
  assert.deepEqual(klocStats(projects), { total: 12, average: 4 });
});

test("Test 10: the commit graph counts each push's commits, or one without a count, in the week it was made", () => {
  const events = [
    push("2026-11-09", 3),
    { type: "WatchEvent", created_at: "2026-11-08T10:00:00Z", payload: {} },
    push("2026-11-03", 2),
    { type: "PushEvent", created_at: "2026-10-21T10:00:00Z", payload: {} },
    push("2026-10-20", 1),
  ];
  assert.deepEqual(weeklyCommits(events, "2026-11-10", 3), [
    { start: "2026-10-21", commits: 1 },
    { start: "2026-10-28", commits: 2 },
    { start: "2026-11-04", commits: 3 },
  ]);
});
