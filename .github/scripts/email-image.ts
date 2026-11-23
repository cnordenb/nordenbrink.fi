import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const address = process.argv[2] ?? "";
const contactPage = new URL("../../web/contact/index.html", import.meta.url).href;
const picture = fileURLToPath(new URL("../../web/contact/email.png", import.meta.url));
const above = 18;
const below = 5;
const sharpness = 4;

if (address === "") throw new Error("Give the address to draw: npm run email-image -- name@example.com");

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: sharpness, viewport: { width: 1280, height: 800 } });
await page.goto(contactPage);
const clip = await page.locator(".email").evaluate((old, [text, up, down]) => {
  const written = document.createElement("span");
  const baseline = document.createElement("span");
  written.textContent = text;
  written.style.color = "#000000";
  baseline.style.display = "inline-block";
  old.replaceWith(written, baseline);
  document.documentElement.style.background = "transparent";
  document.body.style.background = "transparent";
  const { left, right } = written.getBoundingClientRect();
  const x = Math.floor(left) - 1;
  return { x, y: baseline.getBoundingClientRect().bottom - up, width: Math.ceil(right) + 1 - x, height: up + down };
}, [address, above, below] as const);
await page.screenshot({ path: picture, clip, omitBackground: true });
await browser.close();
console.log(`${picture} now shows ${address}, ${clip.width} by ${clip.height} px. Write it in words in the alt text.`);
