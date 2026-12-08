import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { LESSON } from './helpers';

const RESEARCH_TOOLS = fileURLToPath(new URL('../../../research/tools/tools.json', import.meta.url));

test.describe('static output', () => {
  // HTTP-level checks: the result is the same in every browser, so run them once.
  test.beforeEach(({ browserName }, testInfo) => {
    test.skip(browserName !== 'chromium' || testInfo.project.name !== 'chromium-1280', 'HTTP checks run once');
  });

  test('unknown URLs get the Arabic 404 page with status 404', async ({ page }) => {
    const response = await page.goto('/no-such-page/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('الصفحة غير موجودة');
  });

  test('pages without islands ship no JavaScript', async ({ request }) => {
    for (const route of ['/', '/paths/websites/', '/tools/', '/studio/']) {
      const html = await (await request.get(route)).text();
      expect(html, route).not.toContain('<script');
    }
  });

  test('project templates download as plain files', async ({ page, request }) => {
    await page.goto(LESSON);
    const link = page.locator('a[download]');
    await expect(link).toHaveAttribute('href', '/templates/PROJECT_BRIEF.md');
    const response = await request.get('/templates/PROJECT_BRIEF.md');
    expect(response.status()).toBe(200);
    expect(await response.text()).toMatch(/^# PROJECT_BRIEF\.md/);
  });

  test('the private site asks crawlers not to index it', async ({ page, request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
    await page.goto('/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });

  test('the tool directory is built from the research file when it exists', async ({ page }) => {
    await page.goto('/tools/');
    const expected = existsSync(RESEARCH_TOOLS) ? 'research' : 'fixture';
    await expect(page.locator('[data-tools-source]')).toHaveAttribute('data-tools-source', expected);
    expect(await page.locator('[data-tool-id]').count()).toBeGreaterThan(0);
  });
});
