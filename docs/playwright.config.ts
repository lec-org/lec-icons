import { defineConfig, devices } from '@playwright/test';

const basePath = (process.env.DOCS_BASE_PATH || '/').replace(/\/*$/, '/');
const baseURL = new URL(basePath, 'http://127.0.0.1:5177').href;

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    actionTimeout: 8000,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm exec vite preview --host 127.0.0.1 --port 5177 --strictPort',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
