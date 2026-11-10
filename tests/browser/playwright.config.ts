import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";

const ci = Boolean(process.env["CI"]);

export default defineConfig({
  testDir: ".",
  testMatch: "*.spec.ts",
  fullyParallel: false,
  workers: 1,
  forbidOnly: ci,
  reporter: "list",
  outputDir: fileURLToPath(new URL("../../test-results/", import.meta.url)),
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: "npm run build && node server/main.ts",
    cwd: process.cwd(),
    url: "http://127.0.0.1:4173/",
    env: { PORT: "4173" },
    reuseExistingServer: !ci,
  },
});
