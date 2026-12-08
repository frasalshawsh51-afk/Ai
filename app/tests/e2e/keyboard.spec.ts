import { expect, test, type Page } from '@playwright/test';
import { LESSON, focusInfo, waitForIslands } from './helpers';

/** Safari only moves focus to links with Option+Tab; other engines use Tab. */
function tabKey(browserName: string): string {
  return browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
}

async function expectVisibleFocus(page: Page, stop: number) {
  const info = await focusInfo(page);
  expect(info, `focus stop ${stop} exists`).not.toBeNull();
  if (!info) return;
  const ring = (info.outlineStyle !== 'none' && info.outlineWidth >= 2) || info.boxShadow !== 'none';
  expect(ring, `focus stop ${stop} (${info.tag} "${info.text}") shows a focus ring`).toBe(true);
  expect(info.focusVisible, `focus stop ${stop} matches :focus-visible`).toBe(true);
  // Smooth scrolling (no reduced-motion preference) brings the element into view over a few frames.
  await expect.poll(async () => (await focusInfo(page))?.inViewport, { message: `focus stop ${stop} is scrolled into view` }).toBe(true);
}

test('skip link comes first, is visible on focus and moves focus to the main content', async ({ page, browserName }) => {
  await page.goto(LESSON);
  await waitForIslands(page);
  await page.keyboard.press(tabKey(browserName));

  const first = await focusInfo(page);
  expect(first?.className).toContain('skip-link');
  expect(first?.width ?? 0).toBeGreaterThan(10);
  await expectVisibleFocus(page, 1);

  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('every keyboard stop on the lesson page shows a visible focus ring', async ({ page, browserName }) => {
  await page.goto(LESSON);
  await waitForIslands(page);
  const seen = new Set<string>();
  for (let stop = 1; stop <= 12; stop += 1) {
    await page.keyboard.press(tabKey(browserName));
    const info = await focusInfo(page);
    if (!info) break;
    seen.add(info.tag);
    await expectVisibleFocus(page, stop);
  }
  // The walk reached links, the prompt text field and buttons.
  expect([...seen].sort()).toEqual(expect.arrayContaining(['a', 'button', 'textarea']));
});
