import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectErrors, focusInfo } from './helpers';

const LAB = '/learn/lab-device-preview/';

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

/**
 * Playwright's trace recorder (trace: 'retain-on-failure' in the config) tries to snapshot
 * inside the sandboxed frame, and the browser logs that it blocked the recorder's script.
 * Verified: the message disappears with --trace off. Every other error still fails the test.
 */
function realErrors(errors: string[]): string[] {
  return errors.filter((error) => !error.includes("Blocked script execution in 'about:srcdoc'"));
}

async function open(page: Page) {
  await page.goto(LAB);
  const root = page.locator('[data-exercise="device-preview"]');
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute('data-ready', 'true');
  await expect(root.locator('[data-scaled="true"]')).toHaveCount(1);
  return root;
}

/** In the sample page, two columns means the picture sits beside the heading, not under it. */
async function layout(page: Page) {
  const frame = page.frameLocator('[data-exercise="device-preview"] iframe');
  const heading = await frame.locator('h1').boundingBox();
  const picture = await frame.locator('.art').boundingBox();
  if (!heading || !picture) throw new Error('sample page not rendered');
  return picture.y < heading.y + heading.height ? 'columns' : 'stacked';
}

test('phone first: the frame is 390 px wide inside, scaled to fit, and the page stacks', async ({ page }) => {
  const errors = collectErrors(page);
  const root = await open(page);
  const iframe = root.locator('iframe');
  await expect(iframe).toHaveAttribute('width', '390');
  await expect(iframe).toHaveAttribute('title', 'صفحة معرض الأفكار، بيانات تدريبية');
  await expect(root.getByRole('button', { name: /جوال/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(root.locator('figcaption')).toContainText(/جوال: عرض 390 بكسل/);
  // The frame box never overflows its column.
  const box = await root.locator('[data-scaled]').boundingBox();
  const column = await root.boundingBox();
  expect(box && column && box.width <= column.width + 1).toBe(true);
  await expect.poll(() => layout(page)).toBe('stacked');
  expect(realErrors(errors)).toEqual([]);
});

test('desktop: the same page at 1280 px switches to its two-column layout', async ({ page }) => {
  const root = await open(page);
  await root.getByRole('button', { name: /كمبيوتر/ }).click();
  await expect(root).toHaveAttribute('data-device', 'desktop');
  await expect(root.locator('iframe')).toHaveAttribute('width', '1280');
  await expect(root.getByRole('button', { name: /كمبيوتر/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(root.getByRole('button', { name: /جوال/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(root.locator('figcaption')).toContainText(/كمبيوتر: عرض 1280 بكسل، مصغّرة إلى \d+٪/);
  await expect(root.getByRole('status')).toContainText('كمبيوتر: عرض 1280 بكسل');
  await expect.poll(() => layout(page)).toBe('columns');
});

test('keyboard: the switch works with Tab and Enter; the focus ring is visible', async ({ page, browserName }) => {
  const root = await open(page);
  const desktop = root.getByRole('button', { name: /كمبيوتر/ });
  await root.getByRole('button', { name: /جوال/ }).focus();
  // Safari moves to buttons with Option+Tab.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(desktop).toBeFocused();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('Enter');
  await expect(root).toHaveAttribute('data-device', 'desktop');
});

test('the page inside cannot run scripts; the frame has a name; RTL scaling keeps it on the right', async ({ page }) => {
  const root = await open(page);
  await expect(root.locator('iframe')).toHaveAttribute('sandbox', '');
  await root.getByRole('button', { name: /كمبيوتر/ }).click();
  const frame = await root.locator('[data-scaled]').boundingBox();
  const iframe = await root.locator('iframe').boundingBox();
  expect(frame && iframe && Math.abs(frame.x + frame.width - (iframe.x + iframe.width)) < 3).toBe(true);
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('axe finds nothing serious in either view', async ({ page }) => {
  const root = await open(page);
  expect(await blockingAxe(page)).toEqual([]);
  await root.getByRole('button', { name: /كمبيوتر/ }).click();
  expect(await blockingAxe(page)).toEqual([]);
});

test('without JavaScript the page is shown at the column width with a short note', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const root = page.locator('[data-exercise="device-preview"]');
  await expect(root.locator('iframe')).toBeVisible();
  await expect(root.getByText('التبديل بين الشاشتين يحتاج JavaScript.', { exact: false })).toBeVisible();
  await expect(root.getByRole('button', { name: /جوال/ })).toBeHidden();
  await context.close();
});
