import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createApp } from "../../server/app.ts";
import type { Mail } from "../../server/contact.ts";
import { resendMailer } from "../../server/mailer.ts";

const message = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.", website: "" };
const webRoot = fileURLToPath(new URL("../../web/", import.meta.url));

async function start(t: TestContext, mailed: Mail[]): Promise<string> {
  const server = createApp({ webRoot, send: async (mail) => (mailed.push(mail), true) });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  t.after(() => server.close());
  const address = server.address();
  if (address === null || typeof address === "string") throw new Error("The server has no port.");
  return `http://127.0.0.1:${address.port}`;
}

async function post(origin: string, body: object, forwardedFor = ""): Promise<number> {
  const forwarded = forwardedFor === "" ? {} : { "X-Forwarded-For": forwardedFor };
  const response = await fetch(`${origin}/api/contact`, { method: "POST",
    headers: { "Content-Type": "application/json", ...forwarded }, body: JSON.stringify(body) });
  return response.status;
}

async function sendFive(origin: string, forwardedFor: (sent: number) => string): Promise<number[]> {
  const statuses = [];
  for (let sent = 0; sent < 5; sent++) statuses.push(await post(origin, message, forwardedFor(sent)));
  return statuses;
}

test("Test 11: the website serves its three pages: landing, portfolio and contact", async (t) => {
  const origin = await start(t, []);
  const types = await Promise.all(["/", "/portfolio/", "/contact/"]
    .map(async (path) => (await fetch(`${origin}${path}`)).headers.get("content-type")));
  assert.deepEqual(types, ["text/html; charset=utf-8", "text/html; charset=utf-8", "text/html; charset=utf-8"]);
});

test("Test 12: a page's folder without the closing slash leads to the page's own index.html", async (t) => {
  const origin = await start(t, []);
  assert.equal((await fetch(`${origin}/portfolio`)).url, `${origin}/portfolio/`);
});

test("Test 13: a filled-in message is mailed, with its sender to reply to", async (t) => {
  const mailed: Mail[] = [];
  await post(await start(t, mailed), message);
  assert.deepEqual(mailed, [{ name: "Ada Lovelace", email: "ada@example.com", text: "Hello there." }]);
});

test("Test 14: a message with an invalid email address is refused and not mailed", async (t) => {
  const mailed: Mail[] = [];
  const status = await post(await start(t, mailed), { ...message, email: "ada@example" });
  assert.deepEqual({ status, mailed: mailed.length }, { status: 400, mailed: 0 });
});

test("Test 15: a message with the hidden field filled in, as by a bot, is not mailed", async (t) => {
  const mailed: Mail[] = [];
  const status = await post(await start(t, mailed), { ...message, website: "https://spam.example" });
  assert.deepEqual({ status, mailed: mailed.length }, { status: 200, mailed: 0 });
});

test("Test 16: a sixth message from one address within ten minutes is refused", async (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  const origin = await start(t, []);
  const statuses = await sendFive(origin, () => "");
  t.mock.timers.tick(10 * 60 * 1000 - 1000);
  statuses.push(await post(origin, message));
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});

test("Test 17: a made-up address put before the proxy's in X-Forwarded-For does not escape the limit", async (t) => {
  const origin = await start(t, []);
  await sendFive(origin, (sent) => `10.0.0.${sent}, 203.0.113.7`);
  assert.equal(await post(origin, message, "10.0.0.9, 203.0.113.7"), 429);
});

test("Test 18: a visitor behind the proxy can still send after another visitor's five messages", async (t) => {
  const origin = await start(t, []);
  await sendFive(origin, () => "203.0.113.7");
  assert.equal(await post(origin, message, "198.51.100.4"), 200);
});

test("Test 19: a message is handed to Resend for the inbox, with its sender to reply to", async (t) => {
  const fetched = t.mock.method(globalThis, "fetch", async () => new Response("{}"));
  const send = resendMailer({ apiKey: "key", to: "inbox@example.com", from: "Website <site@example.com>" });
  await send({ name: "Ada Lovelace", email: "ada@example.com", text: "Hello there." });
  assert.deepEqual(JSON.parse(String(fetched.mock.calls[0]?.arguments[1]?.body)), {
    from: "Website <site@example.com>",
    to: "inbox@example.com",
    reply_to: "Ada Lovelace <ada@example.com>",
    subject: "Contact form: Ada Lovelace",
    text: "From: Ada Lovelace <ada@example.com>\n\nHello there.",
  });
});
