import { test } from "node:test";
import assert from "node:assert/strict";
import { browse, noFilters, type View } from "../../src/portfolio/browse.ts";
import type { Project } from "../../src/portfolio/catalogue.ts";

function project(name: string, updated: string, languages: Record<string, number>, frameworks: string[],
  technologies: string[]): Project {
  return { name, description: "", url: `https://github.com/cnordenb/${name}`, updated, languages, frameworks,
    technologies };
}

const projects = [
  project("crapper", "2026-11-01", { Python: 4000 }, ["pytest"], ["LCOV"]),
  project("ledgerly", "2026-06-12", { TypeScript: 8000, CSS: 1000 }, ["React"], ["Node.js"]),
  project("blokkstakker", "2025-12-24", { JavaScript: 900, HTML: 100 }, [], ["Canvas"]),
];

const start: View = { query: "", filters: noFilters, sort: "updated" };

function names(view: Partial<View>): string[] {
  return browse(projects, { ...start, ...view }).map((found) => found.name);
}

test("Test 1: searching by a language lists the projects written in it", () => {
  assert.deepEqual(names({ query: "pyth" }), ["crapper"]);
});

test("Test 2: searching by a framework lists the projects that use it", () => {
  assert.deepEqual(names({ query: "React" }), ["ledgerly"]);
});

test("Test 3: searching by a technology lists the projects that use it", () => {
  assert.deepEqual(names({ query: "js" }), ["ledgerly"]);
});

test("Test 4: sorting by name orders the projects from A to Z", () => {
  assert.deepEqual(names({ sort: "name" }), ["blokkstakker", "crapper", "ledgerly"]);
});

test("Test 5: sorting by recently updated puts the newest project first", () => {
  assert.deepEqual(names({ sort: "updated" }), ["crapper", "ledgerly", "blokkstakker"]);
});

test("Test 6: sorting by size puts the project with the most lines first", () => {
  assert.deepEqual(names({ sort: "size" }), ["ledgerly", "crapper", "blokkstakker"]);
});

test("Test 7: filters keep the projects with any chosen tag of each kind chosen", () => {
  const filters = { ...noFilters, languages: new Set(["Python", "TypeScript"]), technologies: new Set(["Node.js"]) };
  assert.deepEqual(names({ filters }), ["ledgerly"]);
});
