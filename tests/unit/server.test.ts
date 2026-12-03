import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createApp, type AppOptions } from "../../server/app.ts";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileStore, klocCounter, noStore, parseRepo, parseSettings, synced, uncounted,
  type Count, type Kept } from "../../server/sync.ts";
import { resendMailer, type Mail } from "../../server/contact.ts";
import { githubCalendar, githubCodeGraph } from "../../server/github.ts";
import type { Calendar } from "../../src/portfolio/calendar.ts";
import { tagKinds, tagsOf } from "../../src/portfolio/catalogue.ts";

const message = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello there.", website: "" };
const webRoot = fileURLToPath(new URL("../../web/", import.meta.url));
const resend = { apiKey: "key", to: "inbox@example.com", from: "Website <site@example.com>" };
const calendar: Calendar = { totalContributions: 3, weeks: [{ contributionDays: [
  { date: "2026-11-10", contributionCount: 3, contributionLevel: "FOURTH_QUARTILE" }] }] };
const dayMs = 24 * 60 * 60 * 1000;
const reposPage = "https://api.github.com/users/cnordenb/repos?type=owner&per_page=100&page=1";
const settings = parseSettings({
  account: "cnordenb",
  hidden: ["hackathon"],
  codeGraph: "https://raw.githubusercontent.com/cnordenb/cnordenb/main/code-per-day/profile-card-dark.svg",
  colours: { C: "#555555" },
});

function repository(name: string, more: object = {}): object {
  return { name, description: `About ${name}.`, html_url: `https://github.com/cnordenb/${name}`, fork: false,
    pushed_at: "2026-11-20T04:42:50Z", language: "C", topics: [], ...more };
}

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

async function start(t: TestContext, mailed: Mail[], options: Partial<AppOptions> = {}) {
  const nothing = async () => null;
  const server = createApp({ webRoot, send: async (mail) => (mailed.push(mail), true), commitGraph: nothing,
    forgejoGraph: nothing, codeGraph: nothing, catalogue: nothing, ...options });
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

async function eventually<T>(read: () => Promise<T>, done: (value: T) => boolean): Promise<T> {
  for (let tries = 0; tries < 500; tries++) {
    const value = await read();
    if (done(value)) return value;
    await new Promise((next) => setImmediate(next));
  }
  throw new Error("What was waited for never happened.");
}

async function sendThree(origin: string, forwardedFor: (sent: number) => string): Promise<number[]> {
  const statuses = [];
  for (let sent = 0; sent < 3; sent++) statuses.push(await post(origin, message, forwardedFor(sent)));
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

test("Test 16: a fourth message from one address is refused until the day ends in Helsinki", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-11-30T20:00:00Z") });
  const origin = await start(t, []);
  const statuses = await sendThree(origin, () => "");
  for (const wait of [119 * 60 * 1000, 2 * 60 * 1000]) {
    t.mock.timers.tick(wait);
    statuses.push(await post(origin, message));
  }
  assert.deepEqual(statuses, [200, 200, 200, 429, 200]);
});

test("Test 17: a made-up address put before the proxy's in X-Forwarded-For does not escape the limit", async (t) => {
  const origin = await start(t, []);
  await sendThree(origin, (sent) => `10.0.0.${sent}, 203.0.113.7`);
  assert.equal(await post(origin, message, "10.0.0.9, 203.0.113.7"), 429);
});

test("Test 18: a visitor behind the proxy can still send after another visitor's three messages", async (t) => {
  const origin = await start(t, []);
  await sendThree(origin, () => "203.0.113.7");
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
  await post(await start(t, [], { send: resendMailer(resend) }), { ...message, email: "" });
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
  const origin = await start(t, [], { commitGraph: githubCalendar("cnordenb") });
  assert.deepEqual(await (await fetch(`${origin}/api/commit-graph`)).json(), { totalContributions: 1237, weeks: [
    { contributionDays: [{ date: "2026-11-01", contributionCount: 0, contributionLevel: "NONE" },
      { date: "2026-11-02", contributionCount: 1, contributionLevel: "FIRST_QUARTILE" }] },
    { contributionDays: [{ date: "2026-11-08", contributionCount: 1234, contributionLevel: "FOURTH_QUARTILE" },
      { date: "2026-11-09", contributionCount: 2, contributionLevel: "SECOND_QUARTILE" }] },
  ] });
});

test("Test 22: the website asks GitHub for the commit graph again only once it is a day old", async (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  let asked = 0;
  const origin = await start(t, [], { commitGraph: async () => (asked += 1, calendar) });
  const counts = [];
  for (const wait of [0, dayMs - 1000, 1000]) {
    t.mock.timers.tick(wait);
    await fetch(`${origin}/api/commit-graph`);
    counts.push(asked);
  }
  assert.deepEqual(counts, [1, 1, 2]);
});

test("Test 23: the projects are the account's repositories on GitHub, but forks and hidden ones", async (t) => {
  const repos = [repository("atlas-maker"), repository("dryer", { fork: true }), repository("hackathon"),
    repository("notes", { description: null, language: null })];
  fakeFetch(t, "https://api.github.com/", (input) => input === reposPage ? Response.json(repos)
    : new Response("Not Found", { status: 404 }));
  const count: Count = async ({ language }) => (language === "" ? {} : { [language]: 1038 });
  const origin = await start(t, [], { catalogue: synced(settings, count, noStore) });
  const read = async () => (await fetch(`${origin}/api/catalogue`)).json();
  const found = await eventually(read, (body) => JSON.stringify(body).includes("1038"));
  assert.deepEqual(found, { account: "cnordenb",
    colours: { C: "#555555" }, projects: [{ name: "atlas-maker", description: "About atlas-maker.",
      url: "https://github.com/cnordenb/atlas-maker", updated: "2026-11-20", languages: { C: 1038 }, frameworks: [],
      technologies: [] }, { name: "notes", description: "", url: "https://github.com/cnordenb/notes",
      updated: "2026-11-20", languages: {}, frameworks: [], technologies: [] }] });
});

test("Test 24: the website asks GitHub for the repositories again only once they are a day old", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-11-23T12:00:00Z") });
  const asked = fakeFetch(t, "https://api.github.com/", () => Response.json([repository("atlas-maker")]));
  const origin = await start(t, [], { catalogue: synced(settings, async () => null, noStore) });
  const counts = [];
  for (const wait of [0, dayMs - 60 * 60 * 1000, 60 * 60 * 1000]) {
    t.mock.timers.tick(wait);
    await fetch(`${origin}/api/catalogue`);
    counts.push(asked.mock.calls.filter((call) => call.arguments[0] === reposPage).length);
  }
  assert.deepEqual(counts, [1, 1, 2]);
});

test("Test 25: a project's lines are counted again only after a push to its repository", async (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  const counted: string[] = [];
  const count: Count = async ({ name }) => (counted.push(name), { C: 1038 });
  let pushed = "2026-11-20T04:42:50Z";
  fakeFetch(t, "https://api.github.com/", () =>
    Response.json([repository("atlas-maker", { pushed_at: pushed }),
      repository("civeditor", { pushed_at: "2026-11-19T10:00:00Z" })]));
  const projects = synced(settings, count, noStore);
  await eventually(projects, () => counted.length >= 2);
  t.mock.timers.tick(dayMs);
  pushed = "2026-11-21T09:00:00Z";
  await eventually(projects, () => counted.length >= 3);
  await new Promise((next) => setTimeout(next, 20));
  assert.deepEqual(counted, ["atlas-maker", "civeditor", "atlas-maker"]);
});

test("Test 26: after a restart the website has the projects it read before, without asking GitHub", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "catalogue-"));
  t.after(() => rmSync(folder, { recursive: true }));
  const asked = fakeFetch(t, "https://api.github.com/", () => Response.json([repository("atlas-maker")]));
  const started = () => synced(settings, async () => ({ C: 1038 }), fileStore(join(folder, "kept.json")));
  const before = await eventually(started(), (found) => found?.projects[0]?.languages["C"] === 1038);
  const after = await started()();
  assert.deepEqual([after, asked.mock.callCount()], [before, 1]);
});

test("Test 27: a project's lines are those repo-kloc-counter counts, under its main language", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "counter-"));
  t.after(() => rmSync(folder, { recursive: true }));
  mkdirSync(join(folder, "src"));
  writeFileSync(join(folder, "src", "count.js"), "export const countRepository = async (fetch, { owner, repo }) =>\n"
    + "  ({ files: 1, lines: owner.length + repo.length, missed: 0, truncated: false });\n");
  fakeFetch(t, "https://api.github.com/repos/",
    (input) => Response.json(input.includes("atlas-maker") ? { C: 9 } : {}));
  const count = await klocCounter(folder, "cnordenb");
  const counted = [];
  for (const repo of [repository("atlas-maker"), repository("notes", { language: null })]) {
    counted.push(await count(parseRepo(repo, 0)));
  }
  assert.deepEqual(counted, [{ C: 19 }, {}]);
});

test("Test 28: a project's tags are its main language and the topics the settings spell", async (t) => {
  fakeFetch(t, "https://api.github.com/", () =>
    Response.json([repository("atlas-maker", { language: "Python", topics: ["game", "docker", "react"] })]));
  const spelled = parseSettings({ account: "cnordenb", hidden: [], codeGraph: "https://example.com/code.svg",
    colours: {}, frameworks: { react: "React" }, technologies: { docker: "Docker" } });
  const found = await synced(spelled, uncounted, noStore)();
  const tags = found?.projects.map((project) => tagKinds.map((kind) => tagsOf(project, kind)));
  assert.deepEqual(tags, [[["Python"], ["React"], ["Docker"]]]);
});

test("Test 29: the website serves the lines of each day of the code graph on the account's profile", async (t) => {
  const drawn = ['<svg viewBox="0 0 840 446"><line x1="72" y1="72" x2="808" y2="72"/>',
    '<rect x="317.33" y="40" width="200" height="32"><title>2026-11-29: +8,102 additions</title></rect>',
    '<rect x="317.33" y="72" width="200" height="16"><title>2026-11-29: -4,019 deletions</title></rect>',
    '<rect x="562.67" y="60" width="200" height="12"><title>2026-11-30: +150 additions</title></rect>',
    "<text>Last 3 days · +8,252 / -4,019 lines</text></svg>"].join("");
  fakeFetch(t, "https://raw.githubusercontent.com/", (input) => input === settings.codeGraph ? new Response(drawn)
    : new Response("Not Found", { status: 404 }));
  const origin = await start(t, [], { codeGraph: githubCodeGraph(settings.codeGraph) });
  assert.deepEqual(await (await fetch(`${origin}/api/code-graph`)).json(), { days: [
    { date: "2026-11-28", added: 0, removed: 0 },
    { date: "2026-11-29", added: 8102, removed: 4019 },
    { date: "2026-11-30", added: 150, removed: 0 },
  ] });
});

test("Test 30: the projects are answered at once, while their lines are still being counted", async (t) => {
  fakeFetch(t, "https://api.github.com/", () => Response.json([repository("atlas-maker")]));
  const counting: Count = () => new Promise(() => undefined);
  const origin = await start(t, [], { catalogue: synced(settings, counting, noStore) });
  const answer = await fetch(`${origin}/api/catalogue`, { signal: AbortSignal.timeout(5000) });
  const found = await answer.json() as { projects: { languages: object }[] };
  assert.deepEqual(found.projects.map((project) => project.languages), [{ C: 0 }]);
});

test("Test 31: the website asks GitHub for what it shows as it starts, before any visitor asks", async (t) => {
  const asked: string[] = [];
  const load = (what: string) => async () => (asked.push(what), null);
  await start(t, [], { commitGraph: load("commit graph"), codeGraph: load("code graph"), catalogue: load("projects") });
  assert.deepEqual(asked.toSorted(), ["code graph", "commit graph", "projects"]);
});

test("Test 32: a project whose lines a restart cut off from counting is counted after it", async () => {
  const entry = { repo: parseRepo(repository("atlas-maker"), 0), counted: "", languages: {} };
  const first: Kept = { read: new Date().toISOString(), entries: [entry] };
  const projects = synced(settings, async () => ({ C: 1038 }), { first, save: async () => undefined });
  const found = await eventually(projects, (catalogue) => catalogue?.projects[0]?.languages["C"] === 1038)
    .catch(() => projects());
  assert.deepEqual(found?.projects[0]?.languages, { C: 1038 });
});
