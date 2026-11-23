import type { Locator, Page } from "@playwright/test";
import { manyProjects, quietYear, serveCodeGraph, serveCommitGraph, serveProjects, twoLanguages, expect,
  test } from "./fixtures.ts";

test.beforeEach(async ({ page }) => {
  await serveProjects(page);
  await serveCommitGraph(page);
  await serveCodeGraph(page);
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

type Drawing = { days: { week: number; day: number; level: number }[]; months: { name: string; week: number }[] };

function drawing(graph: Locator): Promise<Drawing> {
  return graph.evaluate((drawn) => {
    const swatches = [...document.querySelectorAll(".levels i")];
    const levels = swatches.map((swatch) => getComputedStyle(swatch).backgroundColor);
    const cells = [...drawn.querySelectorAll("rect")].map((cell) => ({ at: cell.getBoundingClientRect(), cell }));
    const xs = cells.map(({ at }) => at.x);
    const ys = cells.map(({ at }) => at.y);
    const [left, top] = [Math.min(...xs), Math.min(...ys)];
    const step = (values: number[], start: number) => Math.min(...values.map((at) => at - start).filter((d) => d > 1));
    const week = (x: number) => Math.round((x - left) / step(xs, left));
    const days = cells.map(({ at, cell }) => ({ week: week(at.x), day: Math.round((at.y - top) / step(ys, top)),
      level: levels.indexOf(getComputedStyle(cell).fill) }));
    const months = [...drawn.querySelectorAll("text")].filter((text) => text.getBoundingClientRect().bottom <= top)
      .map((text) => ({ name: text.textContent ?? "", week: week(text.getBoundingClientRect().x) }));
    return { days, months };
  });
}

test("Test 52: the portfolio page has the tabs Browse and Overview", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab")).toHaveText(["Browse", "Overview"]);
});

test("Test 53: the portfolio page opens on the Browse tab", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab", { name: "Browse" })).toHaveAttribute("aria-selected", "true");
});

test("Test 54: the search bar reads Search by tech, eg. Python until something is typed", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("searchbox")).toHaveAttribute("placeholder", "Search by tech, eg. Python");
});

test("Test 55: typing in the search bar lists only the matching projects", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("searchbox").fill("pyth");
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["crapper"]);
});

test("Test 56: the Browse tab has a Sort by menu", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByLabel("Sort by").locator("option")).toHaveText(["Recently updated", "Name", "Size"]);
});

test("Test 57: the Filters button opens a popup with a filter for each tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await expect(page.locator("label:has(input[type=checkbox]):visible"))
    .toHaveText(["CSS", "Python", "TypeScript", "React", "pytest", "LCOV", "Node.js"]);
});

test("Test 58: choosing a filter lists only the projects with that tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByRole("checkbox", { name: "Node.js" }).check();
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["ledgerly", "passgen"]);
});

test("Test 59: the list of projects scrolls when it is longer than the screen", async ({ page }) => {
  await serveProjects(page, manyProjects);
  await page.goto("/portfolio/");
  const list = page.getByRole("list", { name: "Projects" });
  await expect.poll(() => list.evaluate((element) => ({
    overflow: getComputedStyle(element).overflowY,
    scrolls: element.scrollHeight > element.clientHeight,
  }))).toEqual({ overflow: "auto", scrolls: true });
});

test("Test 60: the Overview tab has a pie chart of the languages", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: "Languages: TypeScript 50%, CSS 25%, Python 25%", exact: true }))
    .toBeVisible();
});

test("Test 61: each slice of the pie chart covers its language's share of the pie", async ({ page }) => {
  await serveProjects(page, twoLanguages);
  await overview(page);
  expect(await sliceShares(page.getByRole("img", { name: /^Languages:/ }))).toEqual([70, 30]);
});

test("Test 62: each language has its colour from the catalogue, in the pie and in the legend", async ({ page }) => {
  await overview(page);
  const slices = await page.getByRole("img", { name: /^Languages:/ }).locator("path, circle")
    .evaluateAll((drawn) => drawn.map((slice) => getComputedStyle(slice).fill));
  const legend = await page.locator("#legend li").evaluateAll((items) => items.map((item) => [item.textContent,
    getComputedStyle(item.querySelector(".swatch") ?? item).backgroundColor].join(" ")));
  expect({ slices, legend }).toEqual({
    slices: ["rgb(49, 120, 198)", "rgb(102, 51, 153)", "rgb(53, 114, 165)"],
    legend: ["TypeScript 50% rgb(49, 120, 198)", "CSS 25% rgb(102, 51, 153)", "Python 25% rgb(53, 114, 165)"],
  });
});

test("Test 63: the Overview tab has a table of the total and average KLOC", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("table", { name: "Size" }).getByRole("row"))
    .toHaveText([/^Total KLOC\s*12\.0$/, /^Average KLOC per project\s*4\.0$/]);
});

test("Test 64: the Overview tab has a graph of the commits, live from GitHub", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: "1,234 contributions in the last year", exact: true })).toBeVisible();
});

test("Test 65: each day of the commit graph is in its week and weekday, in its level's colour", async ({ page }) => {
  await overview(page);
  const { days } = await drawing(page.getByRole("img", { name: /in the last year$/ }));
  expect(days).toEqual([[0, 6, 0], [1, 0, 1], [1, 1, 2], [1, 2, 3], [1, 3, 4], [1, 4, 0], [1, 5, 0], [1, 6, 1],
    [2, 0, 0], [2, 1, 2], [2, 2, 4]].map(([week, day, level]) => ({ week, day, level })));
});

test("Test 66: the commit graph names each month above its first week, the first if 3 weeks wide", async ({ page }) => {
  const named = async (from: string, to: string) => {
    await serveCommitGraph(page, quietYear(from, to));
    await overview(page);
    const { months } = await drawing(page.getByRole("img", { name: /in the last year$/ }));
    return months.map(({ name, week }) => `${name} ${week}`).join(" ");
  };
  expect([await named("2025-11-16", "2026-11-14"), await named("2025-11-23", "2026-11-21")]).toEqual([
    "Nov 0 Dec 3 Jan 7 Feb 11 Mar 15 Apr 20 May 24 Jun 29 Jul 33 Aug 37 Sep 42 Oct 46 Nov 50",
    "Dec 2 Jan 6 Feb 10 Mar 14 Apr 19 May 23 Jun 28 Jul 32 Aug 36 Sep 41 Oct 45 Nov 49",
  ]);
});

test("Test 67: the Overview tab has the code graph", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: /^Code per day:/ })).toHaveJSProperty("naturalWidth", 840);
});
