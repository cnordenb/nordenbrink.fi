import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseCatalogue } from "../src/portfolio/catalogue.ts";
import { createApp } from "./app.ts";
import { resendMailer } from "./contact.ts";
import { githubCalendar } from "./github.ts";

const { RESEND_API_KEY = "", MAIL_TO = "", MAIL_FROM = "" } = process.env;
const { PORT = "3000", HOST = "127.0.0.1" } = process.env;
const config = { apiKey: RESEND_API_KEY, to: MAIL_TO, from: MAIL_FROM };
const configured = Object.values(config).every(Boolean);
const webRoot = fileURLToPath(new URL("../web/", import.meta.url));
const { account } = parseCatalogue(JSON.parse(readFileSync(`${webRoot}portfolio/projects.json`, "utf8")));

if (!configured) {
  console.warn("RESEND_API_KEY, MAIL_TO or MAIL_FROM is not set: the contact form says it is not set up.");
}

const send = configured ? resendMailer(config) : null;

createApp({ webRoot, send, commitGraph: githubCalendar(account) }).listen(Number(PORT), HOST, () => {
  console.log(`portfolioshowoff is served at http://${HOST}:${PORT}/`);
});
