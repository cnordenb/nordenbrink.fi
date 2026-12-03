import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test as base, type Locator, type Page } from "@playwright/test";

export { expect } from "@playwright/test";

const webRoot = fileURLToPath(new URL("../../web/", import.meta.url));

async function coverage(page: Page, folder: string, use: () => Promise<void>): Promise<void> {
  await page.coverage.startJSCoverage({ resetOnNavigation: false });
  await use();
  const result = (await page.coverage.stopJSCoverage())
    .filter((entry) => new URL(entry.url).pathname.startsWith("/js/"))
    .map((entry) => ({ ...entry, url: pathToFileURL(join(webRoot, new URL(entry.url).pathname)).href }));
  writeFileSync(join(folder, `coverage-browser-${randomUUID()}.json`), JSON.stringify({ result }));
}

export const test = base.extend<{ jsCoverage: void }>({
  jsCoverage: [async ({ page }, use) => {
    const folder = process.env["NODE_V8_COVERAGE"];
    await (folder ? coverage(page, folder, use) : use());
  }, { auto: true }],
});

export const tagline = "Software Engineer in Lahti, Finland.";

export const fields = {
  name: "Your name (required)",
  email: "Your email (if you want a reply)",
  message: "Your message (required)",
};

export type Size = { readonly name: string; readonly width: number; readonly height: number };

export type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number };

export const sizes: readonly Size[] = [
  { name: "phone", width: 360, height: 640 },
  { name: "phone on its side", width: 640, height: 360 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "desktop", width: 1920, height: 1080 },
];

function project(name: string, updated: string, languages: Record<string, number>, frameworks: string[] = [],
  technologies: string[] = []) {
  return { name, description: `About ${name}.`, url: `https://github.com/cnordenb/${name}`, updated, languages,
    frameworks, technologies };
}

const colours = { Python: "#3572A5", TypeScript: "#3178C6", CSS: "#663399", Go: "#00ADD8" };

export const catalogue = {
  account: "cnordenb",
  colours,
  projects: [
    project("crapper", "2026-11-01", { Python: 3000 }, ["pytest"], ["LCOV"]),
    project("ledgerly", "2026-06-12", { TypeScript: 5000, CSS: 3000 }, ["React"], ["Node.js"]),
    project("passgen", "2025-12-24", { TypeScript: 1000 }, [], ["Node.js"]),
  ],
};

export const twoLanguages = {
  account: "cnordenb",
  colours,
  projects: [project("ledgerly", "2026-06-12", { TypeScript: 7000, CSS: 3000 })],
};

export const manyProjects = {
  account: "cnordenb",
  colours,
  projects: Array.from({ length: 40 }, (_, index) => project(`project-${index + 1}`, "2026-01-01", { Go: 1000 })),
};

function day(date: string, contributionCount: number, contributionLevel: string) {
  return { date, contributionCount, contributionLevel };
}

export const commitGraph = {
  totalContributions: 1234,
  weeks: [
    { contributionDays: [day("2026-10-31", 0, "NONE")] },
    { contributionDays: [day("2026-11-01", 1, "FIRST_QUARTILE"), day("2026-11-02", 3, "SECOND_QUARTILE"),
      day("2026-11-03", 6, "THIRD_QUARTILE"), day("2026-11-04", 9, "FOURTH_QUARTILE"), day("2026-11-05", 0, "NONE"),
      day("2026-11-06", 0, "NONE"), day("2026-11-07", 2, "FIRST_QUARTILE")] },
    { contributionDays: [day("2026-11-08", 0, "NONE"), day("2026-11-09", 4, "SECOND_QUARTILE"),
      day("2026-11-10", 12, "FOURTH_QUARTILE")] },
  ],
};

export function quietYear(from: string, to: string): object {
  const weeks: { contributionDays: object[] }[] = [];
  for (let time = Date.parse(from); time <= Date.parse(to); time += 24 * 60 * 60 * 1000) {
    const date = new Date(time);
    if (date.getUTCDay() === 0 || weeks.length === 0) weeks.push({ contributionDays: [] });
    weeks.at(-1)?.contributionDays.push(day(date.toISOString().slice(0, 10), 0, "NONE"));
  }
  return { totalContributions: 0, weeks };
}

export async function serveProjects(page: Page, data: object = catalogue): Promise<void> {
  await page.route("**/api/catalogue", (route) => route.fulfill({ json: data }));
}

export const codeDays = [
  { date: "2026-11-28", added: 1200, removed: 300 },
  { date: "2026-11-29", added: 0, removed: 0 },
  { date: "2026-11-30", added: 400, removed: 600 },
];

export async function serveCodeGraph(page: Page): Promise<void> {
  await page.route("**/api/code-graph", (route) => route.fulfill({ json: { days: codeDays } }));
}

export async function serveCommitGraph(page: Page, data: object = commitGraph): Promise<void> {
  await page.route("**/api/commit-graph", (route) => route.fulfill({ json: data }));
}

export function textBox(locator: Locator): Promise<Box> {
  return locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const { x, y, width, height } = range.getBoundingClientRect();
    return { x, y, width, height };
  });
}

export async function box(locator: Locator): Promise<Box> {
  const found = await locator.boundingBox({ timeout: 2000 });
  if (found === null) throw new Error(`${locator} is not shown.`);
  return found;
}

export function screen(page: Page): Size {
  const size = page.viewportSize();
  if (size === null) throw new Error("The page has no viewport.");
  return { name: "screen", ...size };
}

export function bottomRight(page: Page, shown: Box): { right: boolean; bottom: boolean } {
  const view = screen(page);
  return { right: shown.x >= view.width / 2, bottom: shown.y >= view.height * 3 / 4 };
}

export function topCentre(page: Page, shown: Box): { centred: boolean; top: boolean } {
  const view = screen(page);
  return { centred: Math.abs(shown.x + shown.width / 2 - view.width / 2) <= 2,
    top: shown.y + shown.height <= view.height / 4 };
}
