import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { vagueVsSpecific, withAndWithoutRules } from '../../src/exercises/prompt-compare/examples';
import { collectErrors, focusInfo } from './helpers';

const LAB = '/learn/lab-prompt-compare/';

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function open(page: Page, index = 0) {
  await page.goto(LAB);
  const compare = page.locator('[data-exercise="prompt-compare"]').nth(index);
  await compare.scrollIntoViewIfNeeded();
  await expect(compare).toHaveAttribute('data-ready', 'true');
  return compare;
}

test('both results carry their source label; stored outputs are shown exactly', async ({ page }) => {
  const errors = collectErrors(page);
  const compare = await open(page);
  const outputs = compare.locator('[data-part="output"]');
  await expect(outputs).toHaveCount(2);
  for (const output of await outputs.all()) {
    const label = output.locator('[data-source]');
    await expect(label).toHaveAttribute('data-source', 'real');
    await expect(label).toContainText('نتيجة حقيقية');
    await expect(label).toContainText('claude-sonnet-5-5');
    await expect(label).toContainText('8 ديسمبر 2026');
  }
  await expect(compare.locator('[data-run-id="l04-weak"]')).toHaveCount(1);
  await expect(compare.locator('[data-run-id="l04-strong"]')).toHaveCount(1);
  await expect(compare.getByText('بيانات تدريبية')).toHaveCount(1);

  // Exact text: only the direction of `code` runs is isolated, no character changes.
  const texts = await outputs.locator('[lang="ar"]').evaluateAll((nodes) => nodes.map((node) => node.textContent));
  expect(texts).toEqual(vagueVsSpecific.sides.map((side) => side.output));
  expect(errors).toEqual([]);
});

test('the simulated side is labelled «محاكاة مُعدّة» and code runs stay left-to-right', async ({ page }) => {
  const compare = await open(page, 1);
  const labels = compare.locator('[data-source]');
  await expect(labels.nth(0)).toHaveAttribute('data-source', 'real');
  await expect(labels.nth(0)).toContainText('Claude Code 2.1.337');
  await expect(labels.nth(1)).toHaveAttribute('data-source', 'simulation');
  await expect(labels.nth(1)).toContainText('محاكاة مُعدّة');
  await expect(labels.nth(1)).toContainText('لم نشغّل هذه التجربة بعد');
  // No model name is ever attached to a simulation.
  await expect(labels.nth(1)).not.toContainText('claude-');

  const code = compare.locator('[data-part="output"] [lang="ar"] bdi[dir="ltr"]').first();
  await expect(code).toHaveText('`lang="ar"`');
  expect(await code.evaluate((node) => getComputedStyle(node).direction)).toBe('ltr');
  const texts = await compare.locator('[data-part="output"] [lang="ar"]').evaluateAll((nodes) => nodes.map((node) => node.textContent));
  expect(texts).toEqual(withAndWithoutRules.sides.map((side) => side.output));
});

test('marking differences gives immediate, specific feedback, a hint after two misses, then the summary', async ({ page }) => {
  const compare = await open(page);
  const status = compare.getByRole('status');
  const count = compare.locator('[data-found]');
  await expect(count).toHaveText('وجدت 0 من 3');

  await compare.getByLabel('ظهر الموعد والمكان والدخول المجاني').check();
  await expect(compare.locator('[data-mark="facts"]')).toHaveAttribute('data-state', 'correct');
  await expect(compare.locator('[data-mark="facts"]')).toContainText('صح. الطلب الثاني أعطى البيانات، فلم تخمّنها الأداة.');
  await expect(status).toHaveText('صح. الطلب الثاني أعطى البيانات، فلم تخمّنها الأداة.');
  await expect(count).toHaveText('وجدت 1 من 3');

  // A mark that is not a difference: kind, specific feedback, no red cross.
  await compare.getByLabel('استُخدم نموذج أقوى في الطلب الثاني').check();
  await expect(compare.locator('[data-mark="model"]')).toHaveAttribute('data-state', 'rethink');
  await expect(status).toHaveText('انظر إلى سطر المصدر: الأداة والنموذج نفسهما. الفرق في الطلب.');
  await expect(compare.getByText('خذ تلميحًا')).toHaveCount(0);
  await compare.getByLabel('النتيجة الثانية أطول من الأولى').check();
  await expect(compare.getByText('خذ تلميحًا: قارن آخر سطر في كل نتيجة.')).toBeVisible();

  // The feedback stays linked to its checkbox for screen readers.
  const described = await compare.getByLabel('استُخدم نموذج أقوى في الطلب الثاني').getAttribute('aria-describedby');
  expect(described).toBeTruthy();
  await expect(page.locator(`[id="${described}"]`)).toContainText('الأداة والنموذج نفسهما');

  // Unchecking removes the feedback.
  await compare.getByLabel('استُخدم نموذج أقوى في الطلب الثاني').uncheck();
  await expect(compare.locator('[data-mark="model"]')).toHaveAttribute('data-state', 'idle');

  await compare.getByLabel('جاء عنوان ووصف وزر بالطول المطلوب').check();
  await compare.getByLabel('اختفى سطر «افترضتُ» من آخر النتيجة').check();
  await expect(count).toHaveText('وجدت الفروق الثلاثة، وكلها جاءت من أجزاء الطلب.');
  await expect(compare).toHaveAttribute('data-complete', 'true');
  await expect(status).toContainText('وجدت الفروق الثلاثة');
  await expect(compare.getByRole('button', { name: 'اعرض الفروق' })).toHaveCount(0);
});

test('«اعرض الفروق» reveals every difference without blocking the learner', async ({ page }) => {
  const compare = await open(page, 1);
  await compare.getByRole('button', { name: 'اعرض الفروق' }).click();
  await expect(compare.locator('[data-state="revealed"]')).toHaveCount(2);
  await expect(compare.locator('[data-mark="font"]')).toContainText('فرق');
  await expect(compare.locator('[data-mark="language"]')).toHaveAttribute('data-state', 'idle');
  await expect(compare).toHaveAttribute('data-complete', 'true');
});

test('keyboard: Tab reaches the marks, Space marks, the focus ring is visible', async ({ page, browserName }) => {
  const compare = await open(page);
  const first = compare.getByLabel('ظهر الموعد والمكان والدخول المجاني');
  // Start just before the marks: the «كيف انصنعت؟» summary.
  await compare.locator('summary').focus();
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(first).toBeFocused();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('Space');
  await expect(first).toBeChecked();
  await expect(compare.locator('[data-mark="facts"]')).toHaveAttribute('data-state', 'correct');
});

test('side by side when wide, stacked when narrow; long requests fold on narrow screens', async ({ page }, testInfo) => {
  const compare = await open(page);
  const sides = compare.locator('article');
  const first = await sides.nth(0).boundingBox();
  const second = await sides.nth(1).boundingBox();
  if (!first || !second) throw new Error('sides not rendered');
  const toggle = compare.getByRole('button', { name: 'اعرض الطلب كاملًا' });
  if (testInfo.project.name.endsWith('1280')) {
    // Right-to-left: the first request sits on the start (right) side.
    expect(first.x).toBeGreaterThan(second.x);
    expect(Math.abs(first.y - second.y)).toBeLessThan(2);
    await expect(toggle).toBeHidden();
  } else {
    expect(second.y).toBeGreaterThan(first.y + first.height - 1);
    const lastLine = compare.locator('article').nth(1).getByText('بعدها اكتب سطرًا واحدًا');
    await expect(lastLine).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(lastLine).toBeVisible();
    await expect(compare.getByRole('button', { name: 'اختصر الطلب' })).toHaveAttribute('aria-expanded', 'true');
  }
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('axe finds nothing serious before and after marking', async ({ page }) => {
  const compare = await open(page);
  await page.locator('[data-exercise="prompt-compare"]').nth(1).scrollIntoViewIfNeeded();
  await expect(page.locator('[data-exercise="prompt-compare"]').nth(1)).toHaveAttribute('data-ready', 'true');
  expect(await blockingAxe(page)).toEqual([]);
  await compare.getByLabel('ظهر الموعد والمكان والدخول المجاني').check();
  await compare.getByLabel('استُخدم نموذج أقوى في الطلب الثاني').check();
  await compare.getByRole('button', { name: 'اعرض الفروق' }).click();
  await compare.locator('summary').click();
  expect(await blockingAxe(page)).toEqual([]);
});

test('without JavaScript both sides are readable and the differences are listed', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const compare = page.locator('[data-exercise="prompt-compare"]').first();
  await expect(compare.getByText('اكتب وصفًا لمعرض الأفكار')).toBeVisible();
  await expect(compare.getByText('افترضتُ أن المعرض قسم في موقع أو تطبيق.', { exact: false })).toBeVisible();
  await expect(compare.getByText('بعدها اكتب سطرًا واحدًا', { exact: false })).toBeVisible();
  await expect(compare.locator('fieldset')).toBeHidden();
  await expect(compare.getByText('الاختيار هنا يحتاج JavaScript')).toBeVisible();
  await expect(compare.getByRole('listitem').filter({ hasText: 'ظهر الموعد والمكان والدخول المجاني' })).toBeVisible();
  // Marks that are not differences are not listed as differences.
  await expect(compare.getByRole('listitem').filter({ hasText: 'استُخدم نموذج أقوى' })).toBeHidden();
  await context.close();
});
