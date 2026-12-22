import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// The test needs the same two secrets as the site, to delete its own entry afterwards.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const url = "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  timeout: 90_000,
  expect: { timeout: 20_000 },
  use: { baseURL: url, trace: "retain-on-failure" },
  projects: [
    // A phone-sized screen in the Chrome that is already installed, so no browser download is needed.
    { name: "phone", use: { ...devices["Pixel 5"], channel: "chrome" } },
  ],
  webServer: {
    command: "pnpm dev",
    url,
    reuseExistingServer: true,
    timeout: 120_000,
    // Gives Node more time to reach the database on a slow connection.
    env: { NODE_OPTIONS: "--network-family-autoselection-attempt-timeout=3000" },
  },
});
