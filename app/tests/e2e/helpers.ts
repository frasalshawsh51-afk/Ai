import type { Page } from '@playwright/test';

/** Every page route of the skeleton. Update when routes are added or the sample lesson is replaced. */
export const ROUTES = [
  '/',
  '/paths/ai-foundations/',
  '/paths/websites/',
  '/learn/first-prompt/',
  '/tools/',
  '/studio/',
] as const;

export const LESSON = '/learn/first-prompt/';
export const LESSON_ID = 'first-prompt';
export const LESSON_PATH = '/paths/ai-foundations/';
export const PROGRESS_KEY = 'ai-school.progress.v1';

/** Collects console errors and uncaught page errors. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

/** Waits until every island on the page has hydrated (Astro removes the `ssr` attribute). */
export async function waitForIslands(page: Page): Promise<void> {
  await page.evaluate(() => {
    for (const island of document.querySelectorAll('astro-island[ssr]')) island.scrollIntoView({ block: 'center' });
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => document.querySelectorAll('astro-island[ssr]').length === 0);
}

export interface FocusInfo {
  tag: string;
  text: string;
  className: string;
  focusVisible: boolean;
  outlineStyle: string;
  outlineWidth: number;
  boxShadow: string;
  inViewport: boolean;
  width: number;
  height: number;
}

export async function focusInfo(page: Page): Promise<FocusInfo | null> {
  return page.evaluate(() => {
    const element = document.activeElement;
    if (!element || element === document.body) return null;
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return {
      tag: element.tagName.toLowerCase(),
      text: (element.textContent ?? '').trim().slice(0, 40),
      className: typeof element.className === 'string' ? element.className : '',
      focusVisible: element.matches(':focus-visible'),
      outlineStyle: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth) || 0,
      boxShadow: style.boxShadow,
      inViewport: rect.bottom > 0 && rect.right > 0 && rect.left < window.innerWidth && rect.top < window.innerHeight,
      width: rect.width,
      height: rect.height,
    };
  });
}

/** Longest duration in a computed `transition-duration` list such as "0.15s, 0.15s". */
export function maxSeconds(value: string): number {
  return Math.max(...value.split(',').map((part) => (part.trim().endsWith('ms') ? Number.parseFloat(part) / 1000 : Number.parseFloat(part))));
}
