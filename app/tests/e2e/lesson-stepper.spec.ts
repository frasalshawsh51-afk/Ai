import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectErrors, focusInfo } from './helpers';

const LAB = '/learn/lab-lesson-stepper/';
const STEPS_KEY = 'ai-school.steps.v1';
const STEP_NAMES = ['النتيجة', 'الفكرة', 'الأداة', 'جرّب', 'حسّن', 'دورك', 'للتعمّق'];

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function open(page: Page) {
  await page.goto(LAB);
  const stepper = page.locator('[data-exercise="lesson-stepper"]');
  await expect(stepper).toHaveAttribute('data-ready', 'true');
  return stepper;
}

function visibleStep(page: Page) {
  return page.locator('[data-exercise="lesson-stepper"] section[data-step]:visible');
}

test('one step at a time: next and back, position in words, focus on the new step', async ({ page }) => {
  const errors = collectErrors(page);
  const stepper = await open(page);

  await expect(visibleStep(page)).toHaveCount(1);
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'result');
  await expect(visibleStep(page).getByRole('heading', { level: 2 })).toHaveText(/الخطوة 1 من 7.*النتيجة/);
  await expect(stepper.locator('[aria-current="step"]')).toHaveText('النتيجة');
  // The first step has no «السابق»; the next button names the next step.
  await expect(stepper.getByRole('button', { name: 'السابق' })).toHaveCount(0);

  await stepper.getByRole('button', { name: 'التالي: الفكرة' }).click();
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'idea');
  await expect(stepper.locator('[aria-current="step"]')).toHaveText('الفكرة');
  // Focus moves to the heading of the new step, so screen readers read where the learner is.
  await expect(page.locator('section[data-step="idea"] h2')).toBeFocused();

  await stepper.getByRole('button', { name: 'السابق' }).click();
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'result');
  await expect(page.locator('section[data-step="result"] h2')).toBeFocused();

  // Walk to the end: every label appears once as the current step.
  for (let index = 1; index < STEP_NAMES.length; index += 1) {
    await stepper.getByRole('button', { name: `التالي: ${STEP_NAMES[index]}` }).click();
    await expect(stepper.locator('[aria-current="step"]')).toHaveText(STEP_NAMES[index] ?? '');
  }
  await expect(visibleStep(page).getByRole('heading', { level: 2 })).toHaveText(/الخطوة 7 من 7.*للتعمّق.*اختيارية/);
  await expect(stepper.getByText('هذه آخر خطوة في الدرس.')).toBeVisible();
  await expect(stepper.getByRole('button', { name: /^التالي/ })).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('the reached step is saved locally and the lesson reopens where the learner stopped', async ({ page }) => {
  const stepper = await open(page);
  await stepper.getByRole('button', { name: 'التالي: الفكرة' }).click();
  await stepper.getByRole('button', { name: 'التالي: الأداة' }).click();
  await stepper.getByRole('button', { name: 'التالي: جرّب' }).click();
  await stepper.getByRole('button', { name: 'السابق' }).click();

  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), STEPS_KEY);
  expect(stored.version).toBe(1);
  expect(stored.lessons['lab-lesson-stepper']).toMatchObject({ current: 2, reached: 3, total: 7 });
  expect(stored.lessons['lab-lesson-stepper'].updatedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);

  await page.reload();
  await expect(stepper).toHaveAttribute('data-ready', 'true');
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'tool');
  await expect(stepper.getByText('رجعناك إلى الخطوة 3، آخر خطوة فتحتها.')).toBeVisible();
  // Steps reached earlier keep their «done» state on the progress line.
  await expect(stepper.locator('li[data-state="done"]')).toHaveCount(3);

  await stepper.getByRole('button', { name: 'ابدأ من الأول' }).click();
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'result');
  await expect(stepper.getByText('رجعناك إلى الخطوة 3، آخر خطوة فتحتها.')).toHaveCount(0);
});

test('«أعرف هذا» jumps from the first steps to the practice step', async ({ page }) => {
  const stepper = await open(page);
  await stepper.getByRole('button', { name: 'أعرف هذا، وديني للتمرين' }).click();
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'apply');
  await expect(visibleStep(page).getByRole('heading', { level: 2 })).toHaveText(/الخطوة 6 من 7.*دورك/);
  await expect(stepper.getByRole('button', { name: 'أعرف هذا، وديني للتمرين' })).toHaveCount(0);
});

test('keyboard: next with Enter, focus is visible, content of the step is reachable, disclosure opens', async ({ page, browserName }) => {
  const stepper = await open(page);
  const next = stepper.getByRole('button', { name: 'التالي: الفكرة' });
  await next.focus();
  await page.keyboard.press('Enter');
  const heading = page.locator('section[data-step="idea"] h2');
  await expect(heading).toBeFocused();

  // The next Tab stop is inside the new step: the «تعمّق أكثر» disclosure.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  const summary = visibleStep(page).locator('summary');
  await expect(summary).toBeFocused();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('Enter');
  await expect(visibleStep(page).locator('details')).toHaveAttribute('open', '');
  await expect(visibleStep(page).getByText('لا تعرف عن مشروعك إلا ما تكتبه لها')).toBeVisible();

  // Space on a focused button also moves on.
  await stepper.getByRole('button', { name: 'التالي: الأداة' }).focus();
  await page.keyboard.press('Space');
  await expect(page.locator('section[data-step="tool"] h2')).toBeFocused();
});

test('a nested island inside a step works when its step is shown', async ({ page }) => {
  const stepper = await open(page);
  await stepper.getByRole('button', { name: 'أعرف هذا، وديني للتمرين' }).click();
  await stepper.getByRole('button', { name: 'السابق' }).click();
  await stepper.getByRole('button', { name: 'السابق' }).click();
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'try');
  const box = visibleStep(page).locator('[data-exercise="prompt-box"]');
  await expect(box).toHaveAttribute('data-ready', 'true');
  await box.getByRole('textbox', { name: 'طلبك' }).fill('اكتب وصفًا قصيرًا لمكتبة صغيرة.');
  await expect(box.getByRole('button', { name: 'استرجع النص الأصلي' })).toBeEnabled();
});

test('arrows point the reading direction: «التالي» left and «السابق» right in Arabic', async ({ page }) => {
  const stepper = await open(page);
  await stepper.getByRole('button', { name: 'التالي: الفكرة' }).click();
  const transforms = await stepper.locator('svg[data-direction]').evaluateAll((icons) =>
    icons.map((icon) => [icon.getAttribute('data-direction'), getComputedStyle(icon).transform]),
  );
  expect(transforms).toEqual([
    ['back', 'matrix(-1, 0, 0, 1, 0, 0)'],
    ['forward', 'matrix(-1, 0, 0, 1, 0, 0)'],
  ]);
  // Back sits on the start (right) side, next on the end (left) side.
  const back = await stepper.getByRole('button', { name: 'السابق' }).boundingBox();
  const next = await stepper.getByRole('button', { name: /^التالي/ }).boundingBox();
  expect(back && next && back.x > next.x).toBe(true);
});

test('no horizontal overflow and nothing serious for axe, before and after interaction', async ({ page }) => {
  const stepper = await open(page);
  expect(await blockingAxe(page)).toEqual([]);
  await stepper.getByRole('button', { name: 'أعرف هذا، وديني للتمرين' }).click();
  await stepper.getByRole('button', { name: 'التالي: للتعمّق' }).click();
  await visibleStep(page).locator('summary').first().click();
  expect(await blockingAxe(page)).toEqual([]);
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('a corrupted saved value is ignored', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript((key) => localStorage.setItem(key, '{"version":1,"lessons":{"lab-lesson-stepper":{"current":99}}}'), STEPS_KEY);
  await open(page);
  await expect(visibleStep(page)).toHaveAttribute('data-step', 'result');
  expect(errors).toEqual([]);
});

test('without JavaScript every step is readable in order and the buttons are hidden', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const sections = page.locator('[data-exercise="lesson-stepper"] section[data-step]');
  await expect(sections).toHaveCount(7);
  for (const section of await sections.all()) await expect(section).toBeVisible();
  await expect(page.getByRole('button', { name: /^التالي/ })).toBeHidden();
  await context.close();
});
