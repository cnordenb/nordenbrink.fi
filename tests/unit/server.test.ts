import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createApp } from "../../server/app.ts";
import { resendMailer, type Mail, type Send } from "../../server/contact.ts";
import { githubCalendar, type Load } from "../../server/github.ts";
import type { Calendar } from "../../src/portfolio/calendar.ts";

const message = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.", website: "" };
const webRoot = fileURLToPath(new URL("../../web/", import.meta.url));
const resend = { apiKey: "key", to: "inbox@example.com", from: "Website <site@example.com>" };
const calendar: Calendar = { totalContributions: 3, weeks: [{ contributionDays: [
  { date: "2026-11-10", contributionCount: 3, contributionLevel: "FOURTH_QUARTILE" }] }] };

function githubDay(date: string, at: string, level: number, tip: string): string {
  return `<td tabindex="0" style="width: 11px" data-date="${date}" id="contribution-day-component-${at}" `
    + `data-level="${level}" role="gridcell" class="ContributionCalendar-day"></td>\n<tool-tip `
    + `for="contribution-day-component-${at}" popover="manual" class="sr-only position-absolute">${tip}</tool-tip>`;
}

const githubPage = `<table><tbody>
<tr>${githubDay("2026-11-01", "0-0", 0, "No contributions on November 1st.")}
${githubDay("2026-11-08", "0-1", 4, "1,234 contributions on November 8th.")}</tr>
<tr>${githubDay("2026-11-02", "1-0", 1, "1 contribution on November 2nd.")}
${githubDay("2026-11-09", "1-1", 2, "2 contributions on November 9th.")}</tr>
</tbody></table>
<div style="width: 10px; height: 10px" id="contribution-graph-legend-level-0" data-level="0"
  class="ContributionCalendar-day rounded-1 mr-1"></div>`;

async function start(t: TestContext, mailed: Mail[], send?: Send, commitGraph: Load = async () => null) {
  const server = createApp({ webRoot, send: send ?? (async (mail) => (mailed.push(mail), true)), commitGraph });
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

function fakeFetch(t: TestContext, site: string, answer: (input: string, init?: RequestInit) => Response) {
  const real = globalThis.fetch;
  return t.mock.method(globalThis, "fetch", async (input: string, init?: RequestInit) =>
    input.startsWith(site) ? answer(input, init) : real(input, init));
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
  await resendMailer(resend)({ name: "Ada Lovelace", email: "ada@example.com", text: "Hello there." });
  assert.deepEqual(JSON.parse(String(fetched.mock.calls[0]?.arguments[1]?.body)), {
    from: "Website <site@example.com>",
    to: "inbox@example.com",
    reply_to: "Ada Lovelace <ada@example.com>",
    subject: "Contact form: Ada Lovelace",
    text: "From: Ada Lovelace <ada@example.com>\n\nHello there.",
  });
});

test("Test 20: a message without an email address reaches the inbox, with no address to reply to", async (t) => {
  let mailed: unknown = null;
  fakeFetch(t, "https://api.resend.com/", (_, init) => (mailed = JSON.parse(String(init?.body)), new Response("{}")));
  await post(await start(t, [], resendMailer(resend)), { ...message, email: "" });
  assert.deepEqual(mailed, {
    from: "Website <site@example.com>",
    to: "inbox@example.com",
    subject: "Contact form: Ada Lovelace",
    text: "From: Ada Lovelace\n\nHello there.",
  });
});

test("Test 21: the website serves the commit graph of the account's page on GitHub, day by day", async (t) => {
  fakeFetch(t, "https://github.com/", (input) => input === "https://github.com/users/cnordenb/contributions"
    ? new Response(githubPage) : new Response("Not Found", { status: 404 }));
  const origin = await start(t, [], undefined, githubCalendar("cnordenb"));
  assert.deepEqual(await (await fetch(`${origin}/api/commit-graph`)).json(), { totalContributions: 1237, weeks: [
    { contributionDays: [{ date: "2026-11-01", contributionCount: 0, contributionLevel: "NONE" },
      { date: "2026-11-02", contributionCount: 1, contributionLevel: "FIRST_QUARTILE" }] },
    { contributionDays: [{ date: "2026-11-08", contributionCount: 1234, contributionLevel: "FOURTH_QUARTILE" },
      { date: "2026-11-09", contributionCount: 2, contributionLevel: "SECOND_QUARTILE" }] },
  ] });
});

test("Test 22: the website asks GitHub for the commit graph again only once it is an hour old", async (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  let asked = 0;
  const origin = await start(t, [], undefined, async () => (asked += 1, calendar));
  const counts = [];
  for (const wait of [0, 60 * 60 * 1000 - 1000, 1000]) {
    t.mock.timers.tick(wait);
    await fetch(`${origin}/api/commit-graph`);
    counts.push(asked);
  }
  assert.deepEqual(counts, [1, 1, 2]);
});
