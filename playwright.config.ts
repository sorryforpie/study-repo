import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const chromium =
  process.env.CHROMIUM_EXECUTABLE ||
  (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);

export default defineConfig({
  testDir: './tests',
  testMatch: /.*\.spec\.ts/,
  timeout: 60000,
  expect: { timeout: 12000 },
  reporter: 'list',
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:8787',
    timezoneId: 'America/Toronto',
    colorScheme: 'light',
    viewport: { width: 1366, height: 900 },
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: { executablePath: chromium },
      },
    },
    { name: 'webkit', use: { browserName: 'webkit' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
  webServer: {
    command: 'npm run start:test',
    url: 'http://127.0.0.1:8787/api/profile',
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
