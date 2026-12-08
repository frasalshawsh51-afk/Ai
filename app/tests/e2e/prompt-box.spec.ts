import { expect, test } from '@playwright/test';
import { LESSON, collectErrors, waitForIslands } from './helpers';

declare global {
  interface Window {
    __copiedText?: string;
  }
}

const EDITED = 'اكتب وصفًا قصيرًا لصفحة موقع مكتبة صغيرة. الجمهور: طلاب المدارس. الأسلوب: مرح.';

test('the prompt box island: edit, copy, then restore the original text', async ({ page, context, browserName }) => {
  const errors = collectErrors(page);
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  // Record what the page hands to the clipboard API (all engines). Chromium also checks the real clipboard below.
  await page.addInitScript(() => {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;
    const original = clipboard.writeText.bind(clipboard);
    clipboard.writeText = async (text: string) => {
      window.__copiedText = text;
      return original(text);
    };
  });

  await page.goto(LESSON);
  await waitForIslands(page);
  const box = page.locator('[data-exercise="prompt-box"]');
  const field = box.getByRole('textbox', { name: 'طلبك' });
  const copy = box.getByRole('button', { name: 'نسخ', exact: true });
  const reset = box.getByRole('button', { name: 'استرجع النص الأصلي' });

  await expect(box).toHaveAttribute('data-ready', 'true');
  await expect(field).toHaveValue(/مقهى صغير/);
  await expect(reset).toBeDisabled();

  await field.fill(EDITED);
  await expect(reset).toBeEnabled();
  await copy.click();

  await expect(box.getByRole('status')).toHaveText('نُسخ الطلب.');
  expect(await page.evaluate(() => window.__copiedText)).toBe(EDITED);
  if (browserName === 'chromium') {
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EDITED);
  }

  // Editing again clears the old status; restoring brings back the lesson's prompt.
  await field.press('End');
  await field.pressSequentially(' شكرًا');
  await expect(box.getByRole('status')).toHaveText('');
  await reset.click();
  await expect(field).toHaveValue(/مقهى صغير/);
  await expect(reset).toBeDisabled();

  expect(errors).toEqual([]);
});

test('without JavaScript the prompt is still readable and the buttons are inert', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LESSON);
  const box = page.locator('[data-exercise="prompt-box"]');
  await expect(box.getByRole('textbox')).toHaveValue(/مقهى صغير/);
  await expect(box.getByRole('button', { name: 'نسخ', exact: true })).toBeDisabled();
  await context.close();
});
