/**
 * Phase Three lessons (learning/lessons/*.md built as app/src/content/lessons/*.mdx).
 * For every lesson, in Chromium and WebKit at 390 and 1280 px:
 * - the page loads with one h1, Arabic RTL, no console errors;
 * - the seven-step frame (LessonStepper) reaches its last step with the keyboard
 *   only (Tab to «التالي», then Enter), and no step causes sideways scrolling;
 * - axe-core (WCAG A/AA) finds nothing serious or critical on any step.
 * Every image and stored page the lessons use must exist (status 200).
 *
 * SHOTS=1 also saves one phone screenshot per lesson step to ../tmp/lesson-shots/
 * (outside the repository's tracked files) for a visual review.
 */
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const LESSONS = [
  'ai-intro',
  'website-01',
  'website-02',
  'website-03',
  'website-04',
  'context-markdown',
  'visual-01',
  'visual-02',
  'visual-03',
  'prompt-studio',
] as const;

const SHOT_DIR = fileURLToPath(new URL('../../../tmp/lesson-shots/', import.meta.url));
const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** Errors from the page itself. Sandboxed preview frames may log that they blocked a script: that is the sandbox working. */
function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    if (/Blocked script execution|sandboxed/i.test(text)) return;
    errors.push(`console: ${text}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help} → ${violation.nodes.map((node) => node.target.join(' ')).join(' | ')}`);
}

async function overflow(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

/** Press Tab until «التالي» has focus (keyboard only), then Enter. Safari moves to buttons and links with Option+Tab. */
async function nextByKeyboard(page: Page, browserName: string): Promise<void> {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  const next = page.locator('[data-exercise="lesson-stepper"] > div:last-child button', { hasText: /^التالي/ });
  for (let presses = 0; presses < 400; presses += 1) {
    if (await next.evaluate((button) => button === document.activeElement)) {
      await page.keyboard.press('Enter');
      return;
    }
    await page.keyboard.press(tab);
  }
  throw new Error('«التالي» was not reached with Tab');
}

for (const id of LESSONS) {
  test(`${id}: loads, one h1, every step by keyboard, no overflow, axe clean`, async ({ page, browserName }, testInfo) => {
    test.setTimeout(120_000);
    const errors = collectPageErrors(page);
    const response = await page.goto(`/learn/${id}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toHaveCount(1);

    const stepper = page.locator('[data-exercise="lesson-stepper"]');
    await expect(stepper).toHaveCount(1);
    await expect(stepper).toHaveAttribute('data-ready', 'true');
    const total = await stepper.locator('section[data-step]').count();
    expect(total).toBeGreaterThanOrEqual(5);

    const shots = process.env.SHOTS === '1' && testInfo.project.name === 'chromium-390';
    if (shots) mkdirSync(SHOT_DIR, { recursive: true });

    for (let index = 0; index < total; index += 1) {
      const visible = stepper.locator('section[data-step]:visible');
      await expect(visible).toHaveCount(1);
      await expect(visible.locator('h2')).toContainText(`الخطوة ${index + 1} من ${total}`);
      // Islands inside the step hydrate before we check the step.
      await page.waitForFunction(() => document.querySelectorAll('section[data-step]:not([hidden]) astro-island[ssr]').length === 0);
      expect(await overflow(page), `step ${index + 1}: sideways scrolling`).toBeLessThanOrEqual(0);
      expect(await blockingAxe(page), `step ${index + 1}`).toEqual([]);
      if (shots) {
        const key = await visible.getAttribute('data-step');
        await visible.screenshot({ path: `${SHOT_DIR}${id}-${index + 1}-${key}.png` });
      }
      if (index < total - 1) {
        await nextByKeyboard(page, browserName);
        await expect(stepper.locator('section[data-step]:visible h2')).toBeFocused();
      }
    }
    await expect(stepper.getByText('هذه آخر خطوة في الدرس.')).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('every image, stored page and download a lesson links to exists', async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-1280', 'HTTP checks run once');
  const seen = new Set<string>();
  for (const id of LESSONS) {
    await page.goto(`/learn/${id}/`);
    const urls = await page.evaluate(() => {
      const out: string[] = [];
      for (const image of document.querySelectorAll('img[src]')) out.push(image.getAttribute('src') ?? '');
      for (const frame of document.querySelectorAll('iframe[src]')) out.push(frame.getAttribute('src') ?? '');
      for (const link of document.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href') ?? '';
        if (href.startsWith('/media/') || href.startsWith('/templates/') || href.startsWith('/learn/') || href.startsWith('/paths/')) out.push(href);
      }
      return out;
    });
    for (const url of urls) {
      if (!url.startsWith('/') || seen.has(url)) continue;
      seen.add(url);
      const response = await request.get(url);
      expect(response.status(), `${id}: ${url}`).toBe(200);
    }
  }
  expect(seen.size).toBeGreaterThan(10);
});

test('real results carry their label; simulations never carry a model name', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-1280', 'content check runs once');
  for (const id of LESSONS) {
    await page.goto(`/learn/${id}/`);
    const labels = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-source]')).map((element) => ({
        kind: element.getAttribute('data-source'),
        text: element.textContent ?? '',
      })),
    );
    for (const label of labels) {
      if (label.kind === 'real') expect(label.text, id).toMatch(/(نتيجة حقيقية|جرّبناه)[\s\S]*claude-sonnet-5-5[\s\S]*2026/);
      if (label.kind === 'simulation') expect(label.text, id).not.toMatch(/claude-|gpt-/i);
    }
  }
});
