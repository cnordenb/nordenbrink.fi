import type { Locator, Page } from "@playwright/test";
import { box, sizes, expect, test } from "./fixtures.ts";

const parts: Readonly<Record<string, (page: Page) => Locator[]>> = {
  "/": (page) => [page.getByRole("img"), page.getByRole("heading", { level: 1 }),
    page.getByText("Software Engineer", { exact: true }), page.getByText("software by default"),
    page.getByRole("link", { name: "Portfolio" }), page.getByRole("link", { name: "Contact" })],
  "/contact/": (page) => [page.getByRole("heading", { level: 1 }), page.getByText("Software Engineer", { exact: true }),
    page.getByRole("heading", { name: "Contact" }), page.getByRole("textbox", { name: "Name" }),
    page.getByRole("textbox", { name: "Email" }), page.getByRole("textbox", { name: "Message" }),
    page.getByRole("button", { name: "Send message" })],
  "/portfolio/": (page) => [page.getByRole("tab", { name: "Browse" }), page.getByRole("tab", { name: "Overview" }),
    page.getByRole("searchbox"), page.getByLabel("Sort by"), page.getByRole("button", { name: "Filters" }),
    page.getByRole("list", { name: "Projects" })],
};

async function inView(part: Locator, width: number, height: number): Promise<boolean> {
  const shown = await box(part).catch(() => null);
  return shown !== null && shown.x >= 0 && shown.y >= 0 && shown.x + shown.width <= width
    && shown.y + shown.height <= height;
}

test("Test 54: the landing and contact pages fit every screen without scrolling", async ({ page }) => {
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

test("Test 55: every page shows all its parts within the screen on every device", async ({ page }) => {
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

test("Test 56: every page follows the device's choice of light or dark mode", async ({ page }) => {
  const unchanged = [];
  for (const path of Object.keys(parts)) {
    const colours = [];
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      colours.push(await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
    }
    if (colours[0] === colours[1]) unchanged.push(path);
  }
  expect(unchanged).toEqual([]);
});
