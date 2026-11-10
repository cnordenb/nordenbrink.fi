import { gzipSync } from "node:zlib";
import { box, screen, textBox, expect, test } from "./fixtures.ts";

test("Test 25: the landing page has one logo, one header, two lines of text and two buttons", async ({ page }) => {
  await page.goto("/");
  const parts = {
    logos: await page.getByRole("img").count(),
    headers: await page.getByRole("heading").count(),
    lines: await page.locator("p").count(),
    buttons: await page.getByRole("link").count(),
  };
  expect(parts).toEqual({ logos: 1, headers: 1, lines: 2, buttons: 2 });
});

test("Test 26: the logo is in the top left corner", async ({ page }) => {
  await page.goto("/");
  const logo = await box(page.getByRole("img"));
  const view = screen(page);
  expect({ left: logo.x + logo.width <= view.width / 4, top: logo.y + logo.height <= view.height / 4 })
    .toEqual({ left: true, top: true });
});

test("Test 27: the header reads Carl Nordenbrink", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carl Nordenbrink");
});

test("Test 28: the header is at the top centre", async ({ page }) => {
  await page.goto("/");
  const header = await textBox(page.getByRole("heading", { level: 1 }));
  const view = screen(page);
  expect({
    centred: Math.abs(header.x + header.width / 2 - view.width / 2) <= 1,
    top: header.y + header.height <= view.height / 4,
  }).toEqual({ centred: true, top: true });
});

test("Test 29: the tagline reads Software Engineer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Software Engineer", { exact: true })).toBeVisible();
});

test("Test 30: the tagline is below the header", async ({ page }) => {
  await page.goto("/");
  const header = await box(page.getByRole("heading", { level: 1 }));
  const tagline = await box(page.getByText("Software Engineer", { exact: true }));
  expect(tagline.y).toBeGreaterThanOrEqual(header.y + header.height);
});

test("Test 31: the intro line reads Maintainable software by default", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("software by default")).toHaveText("Maintainable software by default");
});

test("Test 32: the intro line is at the centre of the screen", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const view = screen(page);
  expect({
    across: Math.abs(intro.x + intro.width / 2 - view.width / 2) <= 2,
    down: Math.abs(intro.y + intro.height / 2 - view.height / 2) <= 2,
  }).toEqual({ across: true, down: true });
});

test("Test 33: the intro line is above the two buttons", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const buttons = await Promise.all((await page.getByRole("link").all()).map(box));
  expect(intro.y + intro.height).toBeLessThanOrEqual(Math.min(...buttons.map((button) => button.y)));
});

test("Test 34: the intro line's word turns into the next word of the list", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.clock.runFor(3000);
  await expect(page.getByText("software by default")).toHaveText("Accessible software by default");
});

test("Test 35: the intro line's word fades out before it turns", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const word = page.getByText("Maintainable", { exact: true });
  await page.clock.runFor(3000);
  const fading = () => word.evaluate((element) => {
    const opacity = Number(getComputedStyle(element).opacity);
    return opacity > 0 && opacity < 1;
  });
  await expect.poll(fading).toBe(true);
});

test("Test 36: the two buttons read Portfolio and Contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link")).toHaveText(["Portfolio", "Contact"]);
});

test("Test 37: the Portfolio button leads to the portfolio page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
});

test("Test 38: the Contact button leads to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
});

test("Test 39: the Portfolio button has a colour of its own", async ({ page }) => {
  await page.goto("/");
  const colour = (name: string) => page.getByRole("link", { name })
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(await colour("Portfolio")).not.toBe(await colour("Contact"));
});

test("Test 40: the landing page weighs at most 14 kB gzipped", async ({ page }) => {
  const bodies = new Map<string, Promise<Buffer>>();
  page.on("response", (response) => {
    bodies.set(response.url(), response.body());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const sizes = await Promise.all([...bodies.values()].map(async (body) => gzipSync(await body).length));
  expect(sizes.reduce((sum, size) => sum + size, 0)).toBeLessThanOrEqual(14000);
});
