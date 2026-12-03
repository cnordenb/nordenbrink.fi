import type { Locator, Page } from "@playwright/test";
import { manyProjects, quietYear, serveCodeGraph, serveCommitGraph, serveProjects, sizes, textBox, topCentre,
  twoLanguages, expect, test } from "./fixtures.ts";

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

test("Test 65: the portfolio page has the title Portfolio at the top centre", async ({ page }) => {
  await page.goto("/portfolio/");
  const title = page.getByRole("heading", { level: 1, name: "Portfolio", exact: true });
  expect(topCentre(page, await textBox(title))).toEqual({ centred: true, top: true });
});

test("Test 66: the portfolio page has the tabs Browse and Overview", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab")).toHaveText(["Browse", "Overview"]);
});

test("Test 67: the portfolio page opens on the Browse tab", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("tab", { name: "Browse" })).toHaveAttribute("aria-selected", "true");
});

test("Test 68: the bottom bar has a link to the account on GitHub", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: /^GitHub/ }))
    .toHaveAttribute("href", "https://github.com/cnordenb");
});

test("Test 69: the search bar reads Search by tech or skill until something is typed", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("searchbox"))
    .toHaveAttribute("placeholder", 'Search by tech or skill, eg. "Rust" or "CI/CD"');
});

test("Test 70: typing in the search bar lists only the matching projects", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("searchbox").fill("pyth");
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["crapper"]);
});

test("Test 71: the Browse tab has a Sort by menu", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByLabel("Sort by").locator("option")).toHaveText(["Recently updated", "Name", "Size"]);
});

test("Test 72: the Filters button opens a popup with a filter for each tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await expect(page.locator("label:has(input[type=checkbox]):visible"))
    .toHaveText(["CSS", "Python", "TypeScript", "React", "pytest", "LCOV", "Node.js"]);
});

test("Test 73: choosing a filter lists only the projects with that tag", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByRole("checkbox", { name: "Node.js" }).check();
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("heading")).toHaveText(["ledgerly", "passgen"]);
});

test("Test 74: the list of projects scrolls when it is longer than the screen", async ({ page }) => {
  await serveProjects(page, manyProjects);
  await page.goto("/portfolio/");
  const list = page.getByRole("list", { name: "Projects" });
  await expect.poll(() => list.evaluate((element) => ({
    overflow: getComputedStyle(element).overflowY,
    scrolls: element.scrollHeight > element.clientHeight,
  }))).toEqual({ overflow: "auto", scrolls: true });
});

test("Test 75: Browse's scrollbar is the page's own, 30 pixels wide, beside the projects", async ({ page }) => {
  await serveProjects(page, manyProjects);
  await page.goto("/portfolio/");
  const list = page.getByRole("list", { name: "Projects" });
  await list.locator("li").last().waitFor();
  await list.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  await expect.poll(() => list.evaluate((element) => {
    const box = (selector: string) => document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
    const [track, thumb] = [box(".scrollbar"), box(".scrollbar .thumb")];
    const right = Math.max(...[...element.querySelectorAll("li *")].map((part) => part.getBoundingClientRect().right));
    const share = ((track.height - 12) * element.clientHeight) / element.scrollHeight;
    const sized = Math.abs(thumb.height - share) <= 1;
    return { browsers: getComputedStyle(element).scrollbarWidth, width: track.width, sized,
      clear: right <= track.left, atEnd: Math.abs(thumb.bottom - track.bottom) <= 7 };
  })).toEqual({ browsers: "none", width: 30, sized: true, clear: true, atEnd: true });
});

test("Test 76: each project shows its name, KLOC, description, tags and last commit", async ({ page }) => {
  await page.goto("/portfolio/");
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("listitem").filter({ hasText: /^crapper/ }))
    .toHaveText(/^crapper.*3\.0 KLOC.*About crapper\..*Python.*pytest.*LCOV.*Last commit 01\.11\.2026$/s);
});

test("Test 77: each project links to its repository on GitHub, in a new tab", async ({ page }) => {
  await page.goto("/portfolio/");
  const link = page.getByRole("list", { name: "Projects" }).getByRole("link", { name: /^crapper/ });
  expect(await link.evaluate((found: HTMLAnchorElement) => [found.href, found.target]))
    .toEqual(["https://github.com/cnordenb/crapper", "_blank"]);
});

test("Test 78: the Overview tab has a pie chart of the languages", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: "Languages: TypeScript 50%, CSS 25%, Python 25%", exact: true }))
    .toBeVisible();
});

test("Test 79: each slice of the pie chart covers its language's share of the pie", async ({ page }) => {
  await serveProjects(page, twoLanguages);
  await overview(page);
  expect(await sliceShares(page.getByRole("img", { name: /^Languages:/ }))).toEqual([70, 30]);
});

test("Test 80: each language has its colour from the catalogue, in the pie and in the legend", async ({ page }) => {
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

test("Test 81: the Overview tab has a table of the total and average KLOC", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("table", { name: "Size" }))
    .toHaveText(/Total KLOC\s*12\.0[\s\S]*Average KLOC per project\s*4\.0/);
});

test("Test 82: the Overview tab has a graph of the commits, live from GitHub", async ({ page }) => {
  await overview(page);
  await expect(page.getByRole("img", { name: "1,234 contributions in the last year", exact: true })).toBeVisible();
});

test("Test 83: each day of the commit graph is in its week and weekday, in its level's colour", async ({ page }) => {
  await overview(page);
  const { days } = await drawing(page.getByRole("img", { name: /in the last year$/ }));
  expect(days).toEqual([[0, 6, 0], [1, 0, 1], [1, 1, 2], [1, 2, 3], [1, 3, 4], [1, 4, 0], [1, 5, 0], [1, 6, 1],
    [2, 0, 0], [2, 1, 2], [2, 2, 4]].map(([week, day, level]) => ({ week, day, level })));
});

test("Test 84: the commit graph names each month above its first week, the first if 3 weeks wide", async ({ page }) => {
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

test("Test 85: the Overview tab has the code graph, a bar up and a bar down for each day's lines", async ({ page }) => {
  await overview(page);
  const graph = page.getByRole("img", { name: "1,600 lines added and 900 removed in the last 3 days" });
  const bars = await graph.locator("rect").evaluateAll((drawn) => drawn.map((bar) => {
    const { top, bottom } = bar.getBoundingClientRect();
    const box = bar.closest("svg")?.getBoundingClientRect();
    const inside = box !== undefined && top >= box.top && bottom <= box.bottom;
    return { tip: bar.textContent ?? "", top, bottom, inside };
  }));
  const zero = bars[0]?.bottom ?? 0;
  const hundred = (zero - (bars[0]?.top ?? 0)) / 12;
  const hundreds = (from: number, to: number) => Math.round((to - from) / hundred);
  expect(bars.map(({ tip, top, bottom, inside }) => [tip, hundreds(top, zero), hundreds(zero, bottom), inside]))
    .toEqual([["1,200 lines added on 2026-11-28", 12, 0, true], ["300 lines removed on 2026-11-28", 0, 3, true],
      ["400 lines added on 2026-11-30", 4, 0, true], ["600 lines removed on 2026-11-30", 0, 6, true]]);
});

test("Test 86: the Overview tab fits its box without scrolling on a tablet, laptop and desktop", async ({ page }) => {
  const scrolling = [];
  for (const size of sizes.filter(({ width }) => width >= 768)) {
    await page.setViewportSize(size);
    await overview(page);
    await expect(page.getByRole("img", { name: /removed in the last 3 days$/ })).toBeVisible();
    const fits = await page.locator("#overview").evaluate((tab) => tab.scrollHeight <= tab.clientHeight
      && tab.scrollWidth <= tab.clientWidth);
    if (!fits) scrolling.push(size.name);
  }
  expect(scrolling).toEqual([]);
});

test("Test 87: each project's name and description start at the left edge of the list", async ({ page }) => {
  await page.goto("/portfolio/");
  const list = page.getByRole("list", { name: "Projects" });
  await list.getByRole("heading").first().waitFor();
  expect(await list.evaluate((element) => {
    const left = element.getBoundingClientRect().left;
    const textLeft = (part: Element) => {
      const range = document.createRange();
      range.selectNodeContents(part);
      return Math.round(range.getBoundingClientRect().left - left);
    };
    return [...element.querySelectorAll(".project")].map((item) => [...item.querySelectorAll("h2 a, .description")]
      .map(textLeft));
  })).toEqual([[0, 0], [0, 0], [0, 0]]);
});

test("Test 88: the filters' checkboxes are 1.25rem square, at the popup's left edge", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Filters" }).click();
  const boxes = await page.getByRole("checkbox").evaluateAll((all) => all.map((box) => {
    const shape = box.getBoundingClientRect();
    const popup = box.closest(".popup")?.getBoundingClientRect() ?? shape;
    const edge = popup.left + parseFloat(getComputedStyle(box.closest(".popup") ?? box).paddingLeft) + 1.5;
    return [Math.round(shape.width), Math.round(shape.height), Math.round(shape.left - edge) + 0];
  }));
  expect(boxes).toEqual(boxes.map(() => [20, 20, 0]));
});
