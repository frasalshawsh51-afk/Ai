import { expect, test } from '@playwright/test';
import { ROUTES, collectErrors, waitForIslands } from './helpers';

for (const route of ROUTES) {
  test(`${route} is Arabic RTL, has no horizontal overflow and no errors`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await waitForIslands(page);

    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    const layout = await page.evaluate(() => {
      const heading = document.querySelector('h1');
      const range = document.createRange();
      if (heading) range.selectNodeContents(heading);
      const text = range.getBoundingClientRect();
      const box = heading?.getBoundingClientRect();
      return {
        direction: getComputedStyle(document.body).direction,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        headingTextRight: text.right,
        headingBoxRight: box?.right ?? 0,
        headingCount: document.querySelectorAll('h1').length,
      };
    });
    expect(layout.direction).toBe('rtl');
    expect(layout.headingCount).toBe(1);
    // Right-to-left: the heading text starts at the right edge of its box.
    expect(Math.abs(layout.headingBoxRight - layout.headingTextRight)).toBeLessThanOrEqual(2);
    // No horizontal scrolling at this viewport width.
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);

    expect(errors).toEqual([]);
  });
}

test('the Arabic UI font from tokens.css (--font-ui) loads and renders Arabic text', async ({ page }) => {
  await page.goto('/');
  const font = await page.evaluate(async () => {
    await document.fonts.ready;
    const stack = getComputedStyle(document.documentElement).getPropertyValue('--font-ui');
    const family = (stack.split(',')[0] ?? '').trim().replace(/["']/g, '');
    const faces = [...document.fonts].filter((face) => face.family.replace(/["']/g, '') === family);
    return {
      family,
      statuses: faces.map((face) => face.status),
      usable: document.fonts.check(`18px "${family}"`, 'ماذا تريد'),
      bodyFamily: getComputedStyle(document.body).fontFamily,
    };
  });
  expect(font.family.length).toBeGreaterThan(0);
  expect(font.statuses).toContain('loaded');
  expect(font.usable).toBe(true);
  expect(font.bodyFamily).toContain(font.family);
});
