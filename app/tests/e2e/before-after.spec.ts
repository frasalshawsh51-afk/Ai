import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectErrors, focusInfo, maxSeconds } from './helpers';

const LAB = '/learn/lab-before-after/';

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function open(page: Page, index = 0) {
  await page.goto(LAB);
  const root = page.locator('[data-exercise="before-after"]').nth(index);
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute('data-ready', 'true');
  return root;
}

test('slider: a real range input with a spoken value; buttons jump to «قبل» and «بعد»', async ({ page }) => {
  const errors = collectErrors(page);
  const root = await open(page);
  const range = root.getByRole('slider', { name: 'قارن بين قبل وبعد' });
  await expect(range).toHaveValue('50');
  await expect(range).toHaveAttribute('aria-valuetext', 'قبل 50٪، بعد 50٪');
  await expect(root).toHaveAttribute('data-visible', 'both');

  await root.getByRole('button', { name: 'قبل', exact: true }).click();
  await expect(range).toHaveValue('100');
  await expect(root).toHaveAttribute('data-visible', 'before');
  await expect(root.getByRole('button', { name: 'قبل', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await root.getByRole('button', { name: 'بعد', exact: true }).click();
  await expect(range).toHaveValue('0');
  await expect(root).toHaveAttribute('data-visible', 'after');
  await expect(range).toHaveAttribute('aria-valuetext', 'قبل 0٪، بعد 100٪');
  expect(errors).toEqual([]);
});

test('keyboard: arrows, Home and End move the slider; the focus ring is visible', async ({ page }) => {
  const root = await open(page);
  const range = root.getByRole('slider', { name: 'قارن بين قبل وبعد' });
  await range.focus();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('End');
  await expect(range).toHaveValue('100');
  await page.keyboard.press('Home');
  await expect(range).toHaveValue('0');
  await page.keyboard.press('ArrowUp');
  await expect(range).toHaveValue('1');
  await page.keyboard.press('PageUp');
  await expect(range).not.toHaveValue('1');
});

test('right-to-left: «قبل» is revealed from the right edge, where the slider starts', async ({ page }) => {
  const root = await open(page);
  await root.getByRole('slider', { name: 'قارن بين قبل وبعد' }).fill('70');
  const geometry = await root.evaluate((figure) => {
    const stage = figure.querySelector('[aria-hidden="true"]')?.getBoundingClientRect();
    const divider = figure.querySelector('[data-layer="before"] ~ span')?.getBoundingClientRect();
    return stage && divider ? { stageRight: stage.right, width: stage.width, dividerCenter: divider.left + divider.width / 2 } : null;
  });
  expect(geometry).not.toBeNull();
  if (!geometry) return;
  // 70% «قبل», measured from the start (right) edge.
  expect(Math.abs(geometry.stageRight - geometry.dividerCenter - 0.7 * geometry.width)).toBeLessThan(4);
  const direction = await root.locator('input[type="range"]').evaluate((element) => getComputedStyle(element).direction);
  expect(direction).toBe('rtl');
});

test('the comparison has a text alternative; the pictures are hidden from screen readers', async ({ page }) => {
  const root = await open(page);
  await expect(root.locator('[aria-hidden="true"]').first()).toContainText('اضغط هنا');
  const caption = root.locator('figcaption');
  await expect(caption).toContainText('قبل: الزر يقول «اضغط هنا»، ولا يذكر ماذا يحدث بعد الضغط.');
  await expect(caption).toContainText('بعد: الزر يقول «اعرف تفاصيل الزيارة»، فيعرف الزائر إلى أين يذهب.');
  await expect(page.getByRole('figure', { name: /الزر يقول «اضغط هنا»/ })).toHaveCount(1);
});

test('toggle mode shows one side at a time, for sides with different content', async ({ page }) => {
  const root = await open(page, 1);
  await expect(root).toHaveAttribute('data-mode', 'toggle');
  await expect(root.getByRole('slider')).toHaveCount(0);
  await expect(root.locator('[data-layer="before"]')).toBeVisible();
  await expect(root.locator('[data-layer="after"]')).toBeHidden();
  await root.getByRole('button', { name: 'بعد', exact: true }).click();
  await expect(root.locator('[data-layer="after"]')).toBeVisible();
  await expect(root.locator('[data-layer="before"]')).toBeHidden();
  await expect(root.getByRole('button', { name: 'بعد', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(root.getByRole('button', { name: 'قبل', exact: true })).toHaveAttribute('aria-pressed', 'false');
});

test('reduced motion: the jump is instant; without the preference it slides', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  let root = await open(page);
  await root.getByRole('button', { name: 'قبل', exact: true }).click();
  const reduced = await root.locator('[data-layer="before"]').evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(maxSeconds(reduced)).toBeLessThan(0.001);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  root = await open(page);
  await root.getByRole('button', { name: 'قبل', exact: true }).click();
  const moving = await root.locator('[data-layer="before"]').evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(maxSeconds(moving)).toBeGreaterThan(0.05);
});

test('axe finds nothing serious; no horizontal overflow', async ({ page }) => {
  const root = await open(page);
  await page.locator('[data-exercise="before-after"]').nth(1).scrollIntoViewIfNeeded();
  await expect(page.locator('[data-exercise="before-after"]').nth(1)).toHaveAttribute('data-ready', 'true');
  expect(await blockingAxe(page)).toEqual([]);
  await root.getByRole('slider', { name: 'قارن بين قبل وبعد' }).fill('20');
  expect(await blockingAxe(page)).toEqual([]);
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('without JavaScript both versions are shown, «قبل» first, with their labels', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  for (const index of [0, 1]) {
    const root = page.locator('[data-exercise="before-after"]').nth(index);
    const before = await root.locator('[data-layer="before"]').boundingBox();
    const after = await root.locator('[data-layer="after"]').boundingBox();
    expect(before && after && before.y < after.y).toBe(true);
    await expect(root.locator('[data-layer="after"]')).toBeVisible();
    await expect(root.getByRole('button', { name: 'قبل', exact: true })).toBeHidden();
  }
  await context.close();
});
