import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.ts";
import { fileStore, klocCounter, parseSettings, synced, uncounted } from "./sync.ts";
import { resendMailer } from "./contact.ts";
import { githubCalendar, githubCodeGraph } from "./github.ts";

const { RESEND_API_KEY = "", MAIL_TO = "", MAIL_FROM = "" } = process.env;
const { PORT = "3000", HOST = "127.0.0.1", KLOC_COUNTER = "", CATALOGUE_FILE = "" } = process.env;
const config = { apiKey: RESEND_API_KEY, to: MAIL_TO, from: MAIL_FROM };
const configured = Object.values(config).every(Boolean);
const webRoot = fileURLToPath(new URL("../web/", import.meta.url));
const settings = parseSettings(JSON.parse(readFileSync(new URL("github.json", import.meta.url), "utf8")));
const count = KLOC_COUNTER === "" ? uncounted : await klocCounter(KLOC_COUNTER, settings.account);
const ownFile = fileURLToPath(new URL("catalogue.json", import.meta.url));
const catalogueFile = CATALOGUE_FILE === "" ? ownFile : CATALOGUE_FILE;
const catalogue = synced(settings, count, fileStore(catalogueFile));

if (!configured) {
  console.warn("RESEND_API_KEY, MAIL_TO or MAIL_FROM is not set: the contact form says it is not set up.");
}

if (KLOC_COUNTER === "") {
  console.warn("KLOC_COUNTER is not set: the lines of the projects are not counted.");
}

const send = configured ? resendMailer(config) : null;
const commitGraph = githubCalendar(settings.account);
const codeGraph = githubCodeGraph(settings.codeGraph);

createApp({ webRoot, send, commitGraph, codeGraph, catalogue }).listen(Number(PORT), HOST, () => {
  console.log(`portfolioshowoff is served at http://${HOST}:${PORT}/`);
});
