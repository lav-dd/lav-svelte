import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: "http://localhost:4173",
    // 入っているChromiumを使うとき: PLAYWRIGHT_CHROMIUM=/path/to/chromium npm test
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM },
  },
  webServer: {
    command: "npx vite build && npx vite preview",
    port: 4173,
    reuseExistingServer: false,
  },
});
