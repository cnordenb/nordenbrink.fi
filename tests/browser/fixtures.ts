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

export const catalogue = {
  account: "cnordenb",
  projects: [
    project("crapper", "2026-11-01", { Python: 3000 }, ["pytest"], ["LCOV"]),
    project("ledgerly", "2026-06-12", { TypeScript: 5000, CSS: 3000 }, ["React"], ["Node.js"]),
    project("passgen", "2025-12-24", { TypeScript: 1000 }, [], ["Node.js"]),
  ],
};

export const twoLanguages = {
  account: "cnordenb",
  projects: [project("ledgerly", "2026-06-12", { TypeScript: 7000, CSS: 3000 })],
};

export const manyProjects = {
  account: "cnordenb",
  projects: Array.from({ length: 40 }, (_, index) => project(`project-${index + 1}`, "2026-01-01", { Go: 100 })),
};

const events = [
  { type: "PushEvent", created_at: "2026-11-09T10:00:00Z", payload: { size: 3 } },
  { type: "PushEvent", created_at: "2026-11-03T10:00:00Z", payload: { size: 2 } },
];

export async function serveProjects(page: Page, data: object = catalogue): Promise<void> {
  await page.route("**/portfolio/projects.json", (route) => route.fulfill({ json: data }));
}

export async function serveEvents(page: Page): Promise<void> {
  await page.route("https://api.github.com/**", (route) => {
    const first = new URL(route.request().url()).searchParams.get("page") === "1";
    return route.fulfill({ json: first ? events : [] });
  });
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
