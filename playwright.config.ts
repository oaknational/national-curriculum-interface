import { defineConfig, devices } from "@playwright/test";
import "dotenv/config";

import {
  E2E_POSTHOG_API_HOST,
  E2E_POSTHOG_API_KEY,
} from "./tests/e2e/helpers/posthog";

const DEBUG = process.env.DEBUG === "true";
const baseURL =
  process.env.BASE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");
const shouldStartWebServer = !process.env.BASE_URL && !process.env.VERCEL_URL;

const isLocalBaseURL = baseURL === "http://localhost:3000";

const shouldSendPreviewHeaders =
  !isLocalBaseURL && (!!process.env.BASE_URL || !!process.env.VERCEL_URL);

const extraHTTPHeaders = {
  ...(shouldSendPreviewHeaders && process.env.VERCEL_AUTOMATION_BYPASS_SECRET
    ? {
        "x-vercel-protection-bypass":
          process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
      }
    : {}),
  ...(shouldSendPreviewHeaders && process.env.VERCEL_AUTOMATION_BYPASS_SECRET
    ? { "x-vercel-set-bypass-cookie": "true" }
    : {}),
};

export default defineConfig({
  testDir: "./tests/e2e/tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 1 : undefined,

  /* Retry once in CI to reduce noise from transient failures */
  retries: process.env.CI ? 1 : 0,
  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: process.env.CI
    ? [
        ["github"],
        ["html", { outputFolder: "playwright-report", open: "never" }],
      ]
    : [
        ["list"],
        ["html", { outputFolder: "playwright-report", open: "always" }],
      ],

  use: {
    baseURL,
    extraHTTPHeaders:
      Object.keys(extraHTTPHeaders).length > 0 ? extraHTTPHeaders : undefined,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    launchOptions: {
      slowMo: DEBUG ? 250 : 0,
    },
  },

  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: shouldStartWebServer
    ? {
        command: "pnpm build && pnpm start",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
        env: {
          // mock data keeps results deterministic
          BACKEND: "mock",
          NEXT_PUBLIC_OAK_ASSETS_HOST: "res.cloudinary.com",
          NEXT_PUBLIC_OAK_ASSETS_PATH: "oak-web-application/image/upload",
          NEXT_PUBLIC_BASE_URL: baseURL,
          // Analytics on, but pointed at a host that never resolves.
          NEXT_PUBLIC_POSTHOG_API_KEY: E2E_POSTHOG_API_KEY,
          NEXT_PUBLIC_POSTHOG_API_HOST: E2E_POSTHOG_API_HOST,
          NEXT_PUBLIC_POSTHOG_DEBUG: "false",
          // Don't upload source maps.
          POSTHOG_API_KEY: "",
        },
      }
    : undefined,
});
