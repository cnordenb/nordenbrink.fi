import { fileURLToPath } from "node:url";
import { createApp } from "./app.ts";
import { resendMailer } from "./mailer.ts";

const { RESEND_API_KEY = "", MAIL_TO = "", MAIL_FROM = "", PORT = "3000", HOST = "127.0.0.1" } = process.env;
const config = { apiKey: RESEND_API_KEY, to: MAIL_TO, from: MAIL_FROM };
const configured = Object.values(config).every(Boolean);
const webRoot = fileURLToPath(new URL("../web/", import.meta.url));

if (!configured) {
  console.warn("RESEND_API_KEY, MAIL_TO or MAIL_FROM is not set: the contact form says it is not set up.");
}

createApp({ webRoot, send: configured ? resendMailer(config) : null }).listen(Number(PORT), HOST, () => {
  console.log(`portfolioshowoff is served at http://${HOST}:${PORT}/`);
});
