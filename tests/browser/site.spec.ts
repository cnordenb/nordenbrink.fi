import type { Locator, Page } from "@playwright/test";
import { box, fields, serveProjects, sizes, tagline, expect, test } from "./fixtures.ts";

test.beforeEach(({ page }) => serveProjects(page));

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

test("Test 68: the logo on the contact and portfolio pages leads to the landing page", async ({ page }) => {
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

test("Test 69: the landing and contact pages fit every screen without scrolling", async ({ page }) => {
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

test("Test 70: every page shows all its parts within the screen on every device", async ({ page }) => {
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

test("Test 71: every page but the landing page follows the device's choice of light or dark mode", async ({ page }) => {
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
