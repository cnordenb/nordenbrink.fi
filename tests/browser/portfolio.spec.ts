import type { Locator, Page } from "@playwright/test";
import { manyProjects, serveEvents, serveProjects, twoLanguages, expect, test } from "./fixtures.ts";

test.beforeEach(async ({ page }) => {
  await serveProjects(page);
  await serveEvents(page);
});

async function overview(page: Page): Promise<void> {
  await page.goto("/portfolio/");
  await page.getByRole("tab", { name: "Overview" }).click();
}

function sliceShares(pie: Locator): Promise<number[]> {
  return pie.evaluate((drawn) => {
    const points: DOMPoint[] = [];
    for (let x = -0.995; x < 1; x += 0.01) {
      for (let y = -0.995; y < 1; y += 0.01) if (x * x + y * y <= 1) points.push(new DOMPoint(x, y));
    }
    return [...drawn.querySelectorAll<SVGGeometryElement>("path, circle")]
      .map((slice) => Math.round((points.filter((point) => slice.isPointInFill(point)).length / points.length) * 100));
  });
}

function barShapes(graph: Locator): Promise<{ week: number; height: number }[]> {
  return graph.evaluate((drawn) => {
    const whole = drawn.getBoundingClientRect();
    return [...drawn.querySelectorAll("rect")].map((bar) => {
      const shown = bar.getBoundingClientRect();
      const middle = (shown.left + shown.width / 2 - whole.left) / whole.width;
      return { week: Math.floor(middle * 12), height: Math.round(((whole.bottom - shown.top) / whole.height) * 100) };
    });
  });
}

test("Test 41: the portfolio page has the tabs Browse and Overview", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab")).toHaveText(["Browse", "Overview"]);
});

test("Test 42: the portfolio page opens on the Browse tab", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab", { name: "Browse" })).toHaveAttribute("aria-selected", "true");
});

test("Test 43: the search bar reads Search by tech, eg. Python until something is typed", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("searchbox")).toHaveAttribute("placeholder", "Search by tech, eg. Python");
});

test("Test 44: typing in the search bar lists only the matching projects", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("searchbox").fill("pyth");
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["crapper"]);
});

test("Test 45: the Browse tab has a Sort by menu", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByLabel("Sort by").locator("option")).toHaveText(["Recently updated", "Name", "Size"]);
});

test("Test 46: the Filters button opens a popup with a filter for each tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await expect(page.locator("label:has(input[type=checkbox]):visible"))
    .toHaveText(["CSS", "Python", "TypeScript", "React", "pytest", "LCOV", "Node.js"]);
});

test("Test 47: choosing a filter lists only the projects with that tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByRole("checkbox", { name: "Node.js" }).check();
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["ledgerly", "passgen"]);
});

test("Test 48: the list of projects scrolls when it is longer than the screen", async ({ page }) => {
  await serveProjects(page, manyProjects);
  await page.goto("/portfolio/");
  const list = page.getByRole("list", { name: "Projects" });
  await expect.poll(() => list.evaluate((element) => ({
    overflow: getComputedStyle(element).overflowY,
    scrolls: element.scrollHeight > element.clientHeight,
  }))).toEqual({ overflow: "auto", scrolls: true });
});

test("Test 49: the Overview tab has a pie chart of the languages", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: "Languages: TypeScript 50%, CSS 25%, Python 25%", exact: true }))
    .toBeVisible();
});

test("Test 50: each slice of the pie chart covers its language's share of the pie", async ({ page }) => {
  await serveProjects(page, twoLanguages);
  await overview(page);
  expect(await sliceShares(page.getByRole("img", { name: /^Languages:/ }))).toEqual([70, 30]);
});

test("Test 51: the Overview tab has a table of the total and average KLOC", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("table", { name: "Size" }).getByRole("row"))
    .toHaveText([/^Total KLOC\s*12\.0$/, /^Average KLOC per project\s*4\.0$/]);
});

test("Test 52: the Overview tab has a graph of the commits, live from GitHub", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-10T12:00:00Z"));
  await overview(page);
  await expect(page.getByRole("img", { name: "5 commits in the last 12 weeks", exact: true })).toBeVisible();
});

test("Test 53: each bar of the commit graph stands in its week, as tall as its week's commits", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-10T12:00:00Z"));
  await overview(page);
  const heights = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 96];
  expect(await barShapes(page.getByRole("img", { name: /commits in the last/ })))
    .toEqual(heights.map((height, week) => ({ week, height })));
});
