import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures.ts";

const filled = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.", website: "" };

async function send(page: Page): Promise<void> {
  await page.goto("/contact/");
  await page.getByRole("textbox", { name: "Name" }).fill(filled.name);
  await page.getByRole("textbox", { name: "Email" }).fill(filled.email);
  await page.getByRole("textbox", { name: "Message" }).fill(filled.message);
  await page.getByRole("button", { name: "Send message" }).click();
}

test("Test 20: the contact page keeps the header and tagline of the landing page", async ({ page }) => {
  await page.goto("/");
  const landing = await page.getByRole("banner").innerText();
  await page.goto("/contact/");
  expect(await page.getByRole("banner").innerText()).toBe(landing);
});

test("Test 21: the contact form has name, email and message fields and a send button", async ({ page }) => {
  await page.goto("/contact/");
  const form = page.getByRole("form", { name: "Contact" });
  const count = (role: "textbox" | "button", name: string) => form.getByRole(role, { name, exact: true }).count();
  const parts = [await count("textbox", "Name"), await count("textbox", "Email"), await count("textbox", "Message"),
    await count("button", "Send message")];
  expect(parts).toEqual([1, 1, 1, 1]);
});

test("Test 22: a filled-in message is sent, and the sender is thanked", async ({ page }) => {
  await page.route("**/api/contact", (route) => {
    const complete = route.request().postData() === JSON.stringify(filled);
    const refused = { status: 400, json: { error: "Incomplete." } };
    return route.fulfill(complete ? { json: {} } : refused);
  });
  await send(page);
  await expect(page.getByRole("status")).toHaveText("Thanks, your message has been sent.");
});

test("Test 23: a message that cannot be sent shows the reason the server gives", async ({ page }) => {
  const reason = "The message could not be sent. Please try again later.";
  await page.route("**/api/contact", (route) => route.fulfill({ status: 502, json: { error: reason } }));
  await send(page);
  await expect(page.getByRole("status")).toHaveText(reason);
});

test("Test 24: after the server refuses a message, the send button sends it again", async ({ page }) => {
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
