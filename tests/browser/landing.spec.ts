import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import type { Page } from "@playwright/test";
import { bottomRight, box, screen, tagline, textBox, expect, test } from "./fixtures.ts";

const adjectives = ["Maintainable", "Accessible", "Secure", "Tested", "Sustainable", "Usable", "Robust", "Available"];

type Rain = { readonly painted: number; readonly notGreen: number; readonly behindParts: number };

function read(path: string): string {
  return readFileSync(new URL(path, import.meta.url), "utf8");
}

function monogram(page: Page, svg: string): Promise<boolean[]> {
  return page.evaluate(async (drawn) => {
    const size = 200;
    const picture = new Image();
    picture.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(drawn)}`;
    await picture.decode();
    const pen = document.createElement("canvas").getContext("2d");
    if (pen === null) throw new Error("This browser cannot draw on a canvas.");
    pen.canvas.width = pen.canvas.height = size;
    pen.drawImage(picture, 0, 0, size, size);
    const pixels = pen.getImageData(0, 0, size, size).data;
    return Array.from({ length: size * size }, (_, at) =>
      (pixels[at * 4 + 3] ?? 0) > 128 && (pixels[at * 4 + 2] ?? 0) - (pixels[at * 4] ?? 0) > 60);
  }, svg);
}

async function nextWord(page: Page, before: string): Promise<string> {
  await page.clock.fastForward(2600);
  let shown = "";
  await expect.poll(async () => (shown = (await page.locator(".words > .on").allInnerTexts()).join()))
    .not.toMatch(new RegExp(`^(${before})?$`));
  return shown;
}

function rain(page: Page): Promise<Rain> {
  return page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen) throw new Error("The landing page has no canvas for the rain.");
    const ratio = canvas.width / canvas.clientWidth;
    const { data } = pen.getImageData(0, 0, canvas.width, canvas.height);
    const boxes = [...document.querySelectorAll("h1, p, a, svg")].map((part) => part.getBoundingClientRect())
      .map(({ left, top, right, bottom }) => [left, top, right, bottom].map((at) => at * ratio));
    const inside = (x: number, y: number) => boxes.some(([left = 0, top = 0, right = 0, bottom = 0]) =>
      x >= Math.ceil(left) && y >= Math.ceil(top) && x + 1 <= Math.floor(right) && y + 1 <= Math.floor(bottom));
    const found = { painted: 0, notGreen: 0, behindParts: 0 };
    for (let at = 0; at < data.length / 4; at++) {
      const [red = 0, green = 0, blue = 0, alpha = 0] = data.subarray(at * 4, at * 4 + 4);
      if (alpha === 0) continue;
      found.painted += 1;
      if (green + 8 < Math.max(red, blue)) found.notGreen += 1;
      if (inside(at % canvas.width, Math.floor(at / canvas.width))) found.behindParts += 1;
    }
    return found;
  });
}

async function rainFallen(page: Page): Promise<Rain> {
  await page.goto("/");
  await expect.poll(async () => (await rain(page)).painted).toBeGreaterThan(0);
  return rain(page);
}

test("Test 42: the landing page has one logo, one header, two lines of text and two buttons", async ({ page }) => {
  await page.goto("/");
  const parts = {
    logos: await page.getByRole("img").count(),
    headers: await page.getByRole("heading").count(),
    lines: await page.locator("p").count(),
    buttons: await page.getByRole("link").count(),
  };
  expect(parts).toEqual({ logos: 1, headers: 1, lines: 2, buttons: 2 });
});

test("Test 43: the logo is the monogram of nordenbrink.fi/brand/logo.svg", async ({ page }) => {
  const brand = await monogram(page, read("brand-logo.svg"));
  const logo = await monogram(page, read("../../web/logo.svg"));
  const overlap = brand.filter((on, at) => on && logo[at]).length / brand.filter((on, at) => on || logo[at]).length;
  expect(overlap).toBeGreaterThanOrEqual(0.9);
});

test("Test 44: the logo is centred above the intro line", async ({ page }) => {
  await page.goto("/");
  const logo = await box(page.getByRole("img"));
  const intro = await textBox(page.getByText("software by default"));
  const view = screen(page);
  expect({ centred: Math.abs(logo.x + logo.width / 2 - view.width / 2) <= 1, above: logo.y + logo.height <= intro.y })
    .toEqual({ centred: true, above: true });
});

test("Test 45: the header reads Carl Nordenbrink", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carl Nordenbrink");
});

test("Test 46: the header is at the top left", async ({ page }) => {
  await page.goto("/");
  const header = await textBox(page.getByRole("heading", { level: 1 }));
  const view = screen(page);
  expect({ left: header.x + header.width <= view.width / 2, top: header.y + header.height <= view.height / 4 })
    .toEqual({ left: true, top: true });
});

test("Test 47: the tagline reads Software Engineer in Lahti, Finland.", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(tagline, { exact: true })).toBeVisible();
});

test("Test 48: the tagline is at the bottom right", async ({ page }) => {
  await page.goto("/");
  const line = await textBox(page.getByText(tagline, { exact: true }));
  expect(bottomRight(page, line)).toEqual({ right: true, bottom: true });
});

test("Test 49: the intro line reads Maintainable software by default.", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("software by default"))
    .toHaveText("Maintainable software by default.", { useInnerText: true });
});

test("Test 50: the intro line's adjectives come in the order of the list", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const shown = [(await page.locator(".words > .on").allInnerTexts()).join()];
  while (shown.length < adjectives.length) shown.push(await nextWord(page, shown.at(-1) ?? ""));
  expect(shown).toEqual(adjectives);
});

test("Test 51: the intro line is at the centre of the screen", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const view = screen(page);
  expect({
    across: Math.abs(intro.x + intro.width / 2 - view.width / 2) <= 2,
    down: Math.abs(intro.y + intro.height / 2 - view.height / 2) <= 2,
  }).toEqual({ across: true, down: true });
});

test("Test 52: the intro line is above the two buttons", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const buttons = await Promise.all((await page.getByRole("link").all()).map(box));
  expect(intro.y + intro.height).toBeLessThanOrEqual(Math.min(...buttons.map((button) => button.y)));
});

test("Test 53: every 2.6 seconds the word turns, and after the last the first comes again", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  let shown = adjectives[0] ?? "";
  for (const _ of adjectives) shown = await nextWord(page, shown);
  expect(shown).toBe(adjectives[0]);
});

test("Test 54: the intro line's word fades out before it turns", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.evaluate(() => {
    const seen: { readonly at: number; readonly shown: number }[] = [];
    Object.assign(window, { seen });
    const words = document.querySelector(".words");
    new MutationObserver(() => seen.push({ at: performance.now(), shown: words?.querySelectorAll(".on").length ?? 0 }))
      .observe(words ?? document, { attributes: true, subtree: true });
  });
  await page.clock.fastForward(2600);
  const hidden = () => page.evaluate(() => {
    const { seen } = window as typeof window & { seen: { readonly at: number; readonly shown: number }[] };
    const gone = seen.find(({ shown }) => shown === 0);
    const back = seen.find(({ at, shown }) => shown === 1 && gone !== undefined && at > gone.at);
    return gone === undefined || back === undefined ? null : back.at - gone.at;
  });
  await expect.poll(hidden).toBeGreaterThanOrEqual(350);
});

test("Test 55: the intro line's word stays on a device set to reduce motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await page.clock.fastForward(2600 * 2);
  await expect(page.locator(".words > .on")).toHaveText(adjectives[0] ?? "", { timeout: 1500 });
});

test("Test 56: the two buttons read Portfolio and Contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link")).toHaveText(["Portfolio", "Contact"]);
});

test("Test 57: the Portfolio button leads to the portfolio page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
});

test("Test 58: the Contact button leads to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
});

test("Test 59: the Portfolio button has a colour of its own", async ({ page }) => {
  await page.goto("/");
  const colour = (name: string) => page.getByRole("link", { name })
    .evaluate((element) => getComputedStyle(element).color);
  expect(await colour("Portfolio")).not.toBe(await colour("Contact"));
});

test("Test 60: the background shows the rain in green", async ({ page }) => {
  const { notGreen } = await rainFallen(page);
  expect(notGreen).toBe(0);
});

test("Test 61: the rain is never drawn behind the text, the logo or the buttons", async ({ page }) => {
  const { behindParts } = await rainFallen(page);
  expect(behindParts).toBe(0);
});

test("Test 62: no rain falls on a device set to reduce motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  expect((await rain(page)).painted).toBe(0);
});

test("Test 63: the intro line's word turns when no fade runs, as in a tab in the background", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.locator(".words > span").evaluateAll((words) => words.forEach((word) => word.style.transition = "none"));
  await nextWord(page, adjectives[0] ?? "");
  expect(await nextWord(page, adjectives[1] ?? "")).toBe(adjectives[2]);
});

test("Test 64: the landing page weighs at most 14 kB gzipped", async ({ page }) => {
  const bodies = new Map<string, Promise<Buffer>>();
  page.on("response", (response) => {
    bodies.set(response.url(), response.body());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const sizes = await Promise.all([...bodies.values()].map(async (body) => gzipSync(await body).length));
  expect(sizes.reduce((sum, size) => sum + size, 0)).toBeLessThanOrEqual(14000);
});
