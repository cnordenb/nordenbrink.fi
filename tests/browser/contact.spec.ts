import type { Locator, Page } from "@playwright/test";
import { bottomRight, box, fields, sizes, textBox, topCentre, expect, test } from "./fixtures.ts";

const filled = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.", website: "" };

async function send(page: Page): Promise<void> {
  await page.goto("/contact/");
  await page.getByRole("textbox", { name: fields.name }).fill(filled.name);
  await page.getByRole("textbox", { name: fields.email }).fill(filled.email);
  await page.getByRole("textbox", { name: fields.message }).fill(filled.message);
  await page.getByRole("button", { name: "Send message" }).click();
}

test("Test 33: the contact page has the title Contact at the top centre", async ({ page }) => {
  await page.goto("/contact/");
  const title = page.getByRole("heading", { level: 1, name: "Contact", exact: true });
  expect(topCentre(page, await textBox(title))).toEqual({ centred: true, top: true });
});

test("Test 34: the contact form has name, email and message fields and a send button", async ({ page }) => {
  await page.goto("/contact/");
  const form = page.getByRole("form", { name: "Contact" });
  const count = (role: "textbox" | "button", name: string) => form.getByRole(role, { name, exact: true }).count();
  const parts = [await count("textbox", fields.name), await count("textbox", fields.email),
    await count("textbox", fields.message), await count("button", "Send message")];
  expect(parts).toEqual([1, 1, 1, 1]);
});

test("Test 35: a filled-in message is sent, and the sender is thanked", async ({ page }) => {
  await page.route("**/api/contact", (route) => {
    const complete = route.request().postData() === JSON.stringify(filled);
    const refused = { status: 400, json: { error: "Incomplete." } };
    return route.fulfill(complete ? { json: {} } : refused);
  });
  await send(page);
  await expect(page.getByRole("status")).toHaveText("Thanks, your message has been sent.");
});

test("Test 36: a message that cannot be sent shows the reason the server gives", async ({ page }) => {
  const reason = "The message could not be sent. Please try again later.";
  await page.route("**/api/contact", (route) => route.fulfill({ status: 502, json: { error: reason } }));
  await send(page);
  await expect(page.getByRole("status")).toHaveText(reason);
});

test("Test 37: after the server refuses a message, the send button sends it again", async ({ page }) => {
  let answered = 0;
  await page.route("**/api/contact", (route) => {
    answered += 1;
    return route.fulfill(answered === 1 ? { status: 429, json: { error: "Too many messages." } } : { json: {} });
  });
  await send(page);
  await page.getByText("Too many messages.").waitFor();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toHaveText("Thanks, your message has been sent.");
});

async function drag(page: Page, message: Locator, down: number): Promise<number> {
  const corner = await box(message);
  const grip = { x: corner.x + corner.width - 5, y: corner.y + corner.height - 5 };
  await page.mouse.move(grip.x, grip.y);
  await page.mouse.down();
  await page.mouse.move(grip.x, grip.y + down, { steps: 4 });
  await page.mouse.up();
  return (await box(message)).height;
}

test("Test 38: the message box can be dragged taller, and not shorter than it starts", async ({ page }) => {
  await page.goto("/contact/");
  const message = page.getByRole("textbox", { name: fields.message });
  const start = (await box(message)).height;
  expect([await drag(page, message, 40), await drag(page, message, -400)]).toEqual([start + 40, start]);
});

test("Test 39: the message box dragged as tall as it goes leaves the send button on the screen", async ({ page }) => {
  const pushed = [];
  for (const size of sizes) {
    await page.setViewportSize(size);
    await page.goto("/contact/");
    await drag(page, page.getByRole("textbox", { name: fields.message }), 3000);
    const button = await box(page.getByRole("button", { name: "Send message" }));
    const scrolls = await page.evaluate(() => document.documentElement.scrollHeight > innerHeight);
    if (scrolls || button.y + button.height > size.height) pushed.push(size.name);
  }
  expect(pushed).toEqual([]);
});

test("Test 40: the email address is shown as a picture, and not written in the page", async ({ page }) => {
  await page.goto("/contact/");
  const drawn = await page.getByRole("img", { name: / at .+ dot / })
    .evaluateAll((found) => found.map((picture) => picture instanceof HTMLImageElement && picture.naturalWidth > 0));
  const written = /[\w.-]+@[\w-]+\.\w/.test(await page.content());
  expect({ drawn, written }).toEqual({ drawn: [true], written: false });
});

test("Test 41: the contact page has a link to LinkedIn at the bottom right", async ({ page }) => {
  await page.goto("/contact/");
  const link = page.getByRole("link", { name: /^LinkedIn/ }).and(page.locator("[href*='linkedin.com/in/']"));
  expect(bottomRight(page, await box(link))).toEqual({ right: true, bottom: true });
});
