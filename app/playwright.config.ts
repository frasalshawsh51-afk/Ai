import { defineConfig } from '@playwright/test';

/**
 * Tests run against the STATIC BUILD (dist/), served by a zero-dependency
 * static server that Playwright starts and stops. Run `npm run build` first.
 * Matrix: Chromium and WebKit at 390 px (phone) and 1280 px (desktop).
 */
const PORT = Number(process.env.TEST_PORT ?? 4322);

const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 };
const desktop = { viewport: { width: 1280, height: 800 } };

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    locale: 'ar-SA',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `node scripts/serve-static.mjs --dir dist --port ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
  projects: [
    { name: 'unit', testDir: './tests/unit' },
    { name: 'chromium-390', testDir: './tests/e2e', use: { browserName: 'chromium', ...phone } },
    { name: 'chromium-1280', testDir: './tests/e2e', use: { browserName: 'chromium', ...desktop } },
    { name: 'webkit-390', testDir: './tests/e2e', use: { browserName: 'webkit', ...phone } },
    { name: 'webkit-1280', testDir: './tests/e2e', use: { browserName: 'webkit', ...desktop } },
  ],
});
