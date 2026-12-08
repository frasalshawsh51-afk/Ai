import { expect, test } from '@playwright/test';
import { LESSON, LESSON_ID, LESSON_PATH, PROGRESS_KEY, collectErrors, waitForIslands } from './helpers';

test('lesson completion is saved locally, survives a reload and shows on the path page', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto(LESSON);
  await waitForIslands(page);
  const toggle = page.getByRole('button', { name: 'أنهيت هذا الدرس' });

  await expect(toggle).toBeEnabled();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-feature="lesson-complete"] [role="status"]')).toHaveText('حُفظ تقدمك على هذا الجهاز.');

  await page.reload();
  await waitForIslands(page);
  await expect(toggle).toBeEnabled();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');

  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), PROGRESS_KEY);
  expect(stored.version).toBe(1);
  expect(typeof stored.lessons[LESSON_ID].completedAt).toBe('string');

  await page.goto(LESSON_PATH);
  await waitForIslands(page);
  await expect(page.locator(`[data-lesson-id="${LESSON_ID}"]`)).toHaveAttribute('data-complete', 'true');
  await expect(page.getByText('أنهيت 1 من 1')).toBeVisible();

  // Undo, and the undo also survives a reload.
  await page.goto(LESSON);
  await waitForIslands(page);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await waitForIslands(page);
  await expect(toggle).toBeEnabled();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  expect(errors).toEqual([]);
});

test('a corrupted progress value is ignored without breaking the page', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript((key) => localStorage.setItem(key, '{not json'), PROGRESS_KEY);
  await page.goto(LESSON);
  await waitForIslands(page);
  const toggle = page.getByRole('button', { name: 'أنهيت هذا الدرس' });
  await expect(toggle).toBeEnabled();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});
