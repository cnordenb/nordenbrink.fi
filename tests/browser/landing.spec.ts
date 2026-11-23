import { gzipSync } from "node:zlib";
import { box, screen, tagline, textBox, expect, test } from "./fixtures.ts";

test("Test 36: the landing page has one logo, one header, two lines of text and two buttons", async ({ page }) => {
  await page.goto("/");
  const parts = {
    logos: await page.getByRole("img").count(),
    headers: await page.getByRole("heading").count(),
    lines: await page.locator("p").count(),
    buttons: await page.getByRole("link").count(),
  };
  expect(parts).toEqual({ logos: 1, headers: 1, lines: 2, buttons: 2 });
});

test("Test 37: the logo is centred above the intro line", async ({ page }) => {
  await page.goto("/");
  const logo = await box(page.getByRole("img"));
  const intro = await textBox(page.getByText("software by default"));
  const view = screen(page);
  expect({ centred: Math.abs(logo.x + logo.width / 2 - view.width / 2) <= 1, above: logo.y + logo.height <= intro.y })
    .toEqual({ centred: true, above: true });
});

test("Test 38: the header reads Carl Nordenbrink", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Carl Nordenbrink");
});

test("Test 39: the header is at the top left", async ({ page }) => {
  await page.goto("/");
  const header = await textBox(page.getByRole("heading", { level: 1 }));
  const view = screen(page);
  expect({ left: header.x + header.width <= view.width / 2, top: header.y + header.height <= view.height / 4 })
    .toEqual({ left: true, top: true });
});

test("Test 40: the tagline reads Software Engineer in Lahti, Finland.", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(tagline, { exact: true })).toBeVisible();
});

test("Test 41: the tagline is at the bottom right", async ({ page }) => {
  await page.goto("/");
  const line = await textBox(page.getByText(tagline, { exact: true }));
  const view = screen(page);
  expect({ right: line.x >= view.width / 2, bottom: line.y >= view.height * 3 / 4 })
    .toEqual({ right: true, bottom: true });
});

test("Test 42: the intro line reads Maintainable software by default.", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("software by default"))
    .toHaveText("Maintainable software by default.", { useInnerText: true });
});

test("Test 43: the intro line is at the centre of the screen", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const view = screen(page);
  expect({
    across: Math.abs(intro.x + intro.width / 2 - view.width / 2) <= 2,
    down: Math.abs(intro.y + intro.height / 2 - view.height / 2) <= 2,
  }).toEqual({ across: true, down: true });
});

test("Test 44: the intro line is above the two buttons", async ({ page }) => {
  await page.goto("/");
  const intro = await textBox(page.getByText("software by default"));
  const buttons = await Promise.all((await page.getByRole("link").all()).map(box));
  expect(intro.y + intro.height).toBeLessThanOrEqual(Math.min(...buttons.map((button) => button.y)));
});

test("Test 45: the intro line's word turns into the next word of the list", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.clock.fastForward(3000);
  await expect(page.getByText("software by default"))
    .toHaveText("Accessible software by default.", { useInnerText: true });
});

test("Test 46: the intro line's word fades out before it turns", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const word = page.getByText("Maintainable", { exact: true });
  await page.clock.fastForward(2600);
  const fading = () => word.evaluate((element) => {
    const opacity = Number(getComputedStyle(element).opacity);
    return opacity > 0 && opacity < 1;
  });
  await expect.poll(fading).toBe(true);
});

test("Test 47: the two buttons read Portfolio and Contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link")).toHaveText(["Portfolio", "Contact"]);
});

test("Test 48: the Portfolio button leads to the portfolio page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
});

test("Test 49: the Contact button leads to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
});

test("Test 50: the Portfolio button has a colour of its own", async ({ page }) => {
  await page.goto("/");
  const colour = (name: string) => page.getByRole("link", { name })
    .evaluate((element) => getComputedStyle(element).color);
  expect(await colour("Portfolio")).not.toBe(await colour("Contact"));
});

test("Test 51: the landing page weighs at most 14 kB gzipped", async ({ page }) => {
  const bodies = new Map<string, Promise<Buffer>>();
  page.on("response", (response) => {
    bodies.set(response.url(), response.body());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const sizes = await Promise.all([...bodies.values()].map(async (body) => gzipSync(await body).length));
  expect(sizes.reduce((sum, size) => sum + size, 0)).toBeLessThanOrEqual(14000);
});
