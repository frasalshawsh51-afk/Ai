import { expect, test, type Page } from '@playwright/test';
import { LESSON, maxSeconds, waitForIslands } from './helpers';

async function motionState(page: Page) {
  return page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const link = document.querySelector('.destinations a');
    return {
      token: root.getPropertyValue('--motion-duration-fast').trim(),
      scrollBehavior: root.scrollBehavior,
      linkTransition: link ? getComputedStyle(link).transitionDuration : '',
    };
  });
}

async function buttonTransition(page: Page) {
  await page.goto(LESSON);
  await waitForIslands(page);
  return page.locator('[data-exercise="prompt-box"] button').first().evaluate((element) => getComputedStyle(element).transitionDuration);
}

test('reduced motion is honoured when the user asks for it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const state = await motionState(page);
  expect(maxSeconds(state.token)).toBe(0);
  expect(state.scrollBehavior).toBe('auto');
  expect(maxSeconds(state.linkTransition)).toBeLessThan(0.001);
  expect(maxSeconds(await buttonTransition(page))).toBeLessThan(0.001);
});

test('motion tokens apply when the user has no preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const state = await motionState(page);
  expect(maxSeconds(state.token)).toBeGreaterThan(0.05);
  expect(state.scrollBehavior).toBe('smooth');
  expect(maxSeconds(state.linkTransition)).toBeGreaterThan(0.05);
  expect(maxSeconds(await buttonTransition(page))).toBeGreaterThan(0.05);
});
