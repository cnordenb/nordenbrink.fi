import { createRequire } from "node:module";
import type { Locator, Page } from "@playwright/test";
import { box, fields, serveCodeGraph, serveCommitGraph, serveProjects, sizes, tagline, expect,
  test } from "./fixtures.ts";

test.beforeEach(({ page }) => serveProjects(page));

const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const wcag22aa = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

type Violation = { readonly id: string; readonly nodes: readonly { readonly target: readonly string[] }[] };
type Results = { readonly violations: readonly Violation[]; readonly incomplete: readonly Violation[] };
type Axe = { readonly run: (context: Document, options: object) => Promise<Results> };

async function failures(page: Page, path: string, open: (page: Page) => Promise<void> = async () => {}) {
  const found = [];
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto(path);
    await open(page);
    await page.addStyleTag({ content: "canvas { display: none; }" });
    await page.addScriptTag({ path: axe });
    const ids = await page.evaluate(async (tags) => {
      const { axe: checker } = window as typeof window & { axe: Axe };
      const { violations, incomplete } = await checker.run(document, { runOnly: { type: "tag", values: tags } });
      const drawn = (target: readonly string[]) => document.querySelector(target.join(" "))?.closest("[role=img]");
      const unjudged = incomplete.filter(({ id }) => id === "color-contrast")
        .map((found) => ({ ...found, nodes: found.nodes.filter(({ target }) => !drawn(target)) }));
      return [...violations, ...unjudged]
        .flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id} at ${target.join(" ")}`));
    }, wcag22aa);
    found.push(...ids.map((id) => `${colorScheme}: ${id}`));
  }
  return found;
}

const home = (page: Page) => page.getByRole("banner").getByRole("link", { name: "Home" });

const parts: Readonly<Record<string, (page: Page) => Locator[]>> = {
  "/": (page) => [page.getByRole("img"), page.getByRole("heading", { level: 1 }),
    page.getByText(tagline, { exact: true }), page.getByText("software by default"),
    page.getByRole("link", { name: "Portfolio" }), page.getByRole("link", { name: "Contact" })],
  "/contact/": (page) => [home(page), page.getByRole("heading", { level: 1, name: "Contact" }),
    page.getByRole("textbox", { name: fields.name }), page.getByRole("textbox", { name: fields.email }),
    page.getByRole("textbox", { name: fields.message }), page.getByRole("button", { name: "Send message" }),
    page.getByRole("link", { name: /^LinkedIn/ })],
  "/portfolio/": (page) => [home(page), page.getByRole("heading", { level: 1, name: "Portfolio" }),
    page.getByRole("tab", { name: "Browse" }), page.getByRole("tab", { name: "Overview" }),
    page.getByRole("searchbox"), page.getByLabel("Sort by"), page.getByRole("button", { name: "Filters" }),
    page.getByRole("list", { name: "Projects" }), page.getByRole("link", { name: /^GitHub/ })],
};

test("Test 87: the logo on the contact and portfolio pages leads to the landing page", async ({ page }) => {
  const reached = [];
  for (const path of ["/contact/", "/portfolio/"]) {
    await page.goto(path);
    await home(page).click();
    reached.push(new URL(page.url()).pathname);
  }
  expect(reached).toEqual(["/", "/"]);
});

async function inView(part: Locator, width: number, height: number): Promise<boolean> {
  const shown = await box(part).catch(() => null);
  return shown !== null && shown.x >= 0 && shown.y >= 0 && shown.x + shown.width <= width
    && shown.y + shown.height <= height;
}

test("Test 88: the landing and contact pages fit every screen without scrolling", async ({ page }) => {
  const scrolling = [];
  for (const path of ["/", "/contact/"]) {
    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.goto(path);
      const fits = await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight
        && document.documentElement.scrollWidth <= innerWidth);
      if (!fits) scrolling.push(`${path} on a ${size.name}`);
    }
  }
  expect(scrolling).toEqual([]);
});

test("Test 89: every page shows all its parts within the screen on every device", async ({ page }) => {
  const missing = [];
  for (const [path, partsOf] of Object.entries(parts)) {
    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.goto(path);
      for (const part of partsOf(page)) {
        if (!(await inView(part, size.width, size.height))) missing.push(`${part} on ${path} on a ${size.name}`);
      }
    }
  }
  expect(missing).toEqual([]);
});

test("Test 90: every page but the landing page follows the device's choice of light or dark mode", async ({ page }) => {
  const unchanged = [];
  for (const path of Object.keys(parts)) {
    const colours = [];
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      colours.push(await page.evaluate(() => {
        const { color, backgroundColor } = getComputedStyle(document.body);
        return `${color} on ${backgroundColor}`;
      }));
    }
    if (colours[0] === colours[1]) unchanged.push(path);
  }
  expect(unchanged).toEqual(["/"]);
});

test.describe("accessibility", () => {
  test.use({ bypassCSP: true });

  test("Test 91: the landing page meets WCAG 2.2 AA in light and dark mode", async ({ page }) => {
    expect(await failures(page, "/")).toEqual([]);
  });

  test("Test 92: the portfolio page meets WCAG 2.2 AA in light and dark mode, on both tabs", async ({ page }) => {
    await serveCommitGraph(page);
    await serveCodeGraph(page);
    const browse = await failures(page, "/portfolio/");
    const overview = await failures(page, "/portfolio/",
      (shown) => shown.getByRole("tab", { name: "Overview" }).click());
    expect([...browse, ...overview]).toEqual([]);
  });

  test("Test 93: the contact page meets WCAG 2.2 AA in light and dark mode", async ({ page }) => {
    expect(await failures(page, "/contact/")).toEqual([]);
  });
});
