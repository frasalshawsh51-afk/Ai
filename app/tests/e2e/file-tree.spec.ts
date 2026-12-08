import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { myPageProject, type TreeFile } from '../../src/exercises/file-tree/projects';
import { collectErrors } from './helpers';

const LAB = '/learn/lab-file-tree/';

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function open(page: Page) {
  await page.goto(LAB);
  const root = page.locator('[data-exercise="file-tree"]');
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute('data-ready', 'true');
  return root;
}

function item(root: Locator, path: string) {
  return root.locator(`[role="treeitem"][data-path="${path}"]`);
}

function fileData(name: string): TreeFile {
  const found = myPageProject.children.find((child) => child.name === name);
  if (!found || found.kind !== 'file') throw new Error(name);
  return found;
}

test('a real tree: named, levels, folders expandable, files selectable', async ({ page }) => {
  const errors = collectErrors(page);
  const root = await open(page);
  const tree = root.getByRole('tree', { name: 'ملفات المشروع' });
  await expect(tree).toBeVisible();
  await expect(item(root, 'my-page')).toHaveAttribute('aria-expanded', 'true');
  await expect(item(root, 'my-page')).toHaveAttribute('aria-level', '1');
  await expect(item(root, 'my-page/AGENTS.md')).toHaveAttribute('aria-level', '2');
  await expect(item(root, 'my-page/AGENTS.md')).toHaveAttribute('aria-selected', 'false');
  await expect(item(root, 'my-page/src')).toHaveAttribute('aria-expanded', 'false');
  await expect(root.getByRole('treeitem', { name: 'AGENTS.md' })).toHaveCount(1);
  // Only one item is in the Tab order (roving tabindex).
  await expect(root.locator('[role="treeitem"][tabindex="0"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('opening a file shows its exact content, its job, and which tools read it', async ({ page }) => {
  const root = await open(page);
  await item(root, 'my-page/AGENTS.md').click();
  await expect(item(root, 'my-page/AGENTS.md')).toHaveAttribute('aria-selected', 'true');
  const panel = root.locator('[data-panel="file"]');
  await expect(panel.getByRole('heading')).toHaveText('AGENTS.md');
  await expect(panel).toContainText('قواعد المشروع للوكيل: أين يعمل، وما يتجنبه، وكيف يسلّم.');
  await expect(root.getByRole('status')).toHaveText('فتحت AGENTS.md');
  expect(await panel.locator('[data-format="markdown"]').textContent()).toBe(fileData('AGENTS.md').content);

  // Facts from research/tools/INSTRUCTION_FILES.md (checked 2026-12-08).
  const status = (tool: string) => panel.locator('[data-status]').filter({ hasText: tool }).getAttribute('data-status');
  expect(await status('Claude Code')).toBe('import');
  expect(await status('Codex')).toBe('auto');
  expect(await status('OpenClaw')).toBe('auto');
  await expect(panel).toContainText('المصدر: التوثيق الرسمي لكل أداة، تحققنا منه في 8 ديسمبر 2026.');

  await item(root, 'my-page/CLAUDE.md').click();
  await expect(panel.getByRole('heading')).toHaveText('CLAUDE.md');
  await expect(panel.locator('[data-format="markdown"]')).toContainText('@AGENTS.md');
  expect(await status('Claude Code')).toBe('auto');
  expect(await status('Codex')).toBe('no');
  expect(await status('OpenClaw')).toBe('no');

  await item(root, 'my-page/README.md').click();
  for (const tool of ['Claude Code', 'Codex', 'OpenClaw']) expect(await status(tool)).toBe('open');
});

test('code files show left-to-right; Markdown lines keep their own direction', async ({ page }) => {
  const root = await open(page);
  await item(root, 'my-page/src').click();
  await expect(item(root, 'my-page/src')).toHaveAttribute('aria-expanded', 'true');
  await item(root, 'my-page/src/index.html').click();
  const panel = root.locator('[data-panel="file"]');
  await expect(panel.getByRole('heading')).toHaveText('src/index.html');
  const pre = panel.locator('pre');
  expect(await pre.evaluate((element) => getComputedStyle(element).direction)).toBe('ltr');
  await expect(pre).toContainText('<html lang="ar" dir="rtl">');

  await item(root, 'my-page/CLAUDE.md').click();
  expect(await panel.locator('[data-format="markdown"]').evaluate((element) => getComputedStyle(element).unicodeBidi)).toBe('plaintext');
});

test('keyboard (right-to-left): arrows move, ← opens, → closes, Home/End jump, Enter opens a file', async ({ page, browserName }) => {
  const root = await open(page);
  await item(root, 'my-page').focus();
  await expect(item(root, 'my-page')).toBeFocused();
  // The ring is drawn around the focused row.
  const ring = await item(root, 'my-page').evaluate((element) => {
    const style = getComputedStyle(element);
    return { style: style.outlineStyle, width: Number.parseFloat(style.outlineWidth) };
  });
  expect(ring.style).not.toBe('none');
  expect(ring.width).toBeGreaterThanOrEqual(2);

  await page.keyboard.press('ArrowDown');
  await expect(item(root, 'my-page/README.md')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(item(root, 'my-page/AGENTS.md')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(item(root, 'my-page/AGENTS.md')).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('End');
  await expect(item(root, 'my-page/src')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(item(root, 'my-page/src')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(item(root, 'my-page/src/index.html')).toBeFocused();
  await page.keyboard.press(' ');
  await expect(root.locator('[data-panel="file"]').getByRole('heading')).toHaveText('src/index.html');
  await page.keyboard.press('ArrowRight');
  await expect(item(root, 'my-page/src')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(item(root, 'my-page/src')).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Home');
  await expect(item(root, 'my-page')).toBeFocused();

  // Tab leaves the tree in one step (one Tab stop).
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(root.locator('[role="treeitem"]:focus')).toHaveCount(0);
});

test('axe finds nothing serious; no horizontal overflow', async ({ page }) => {
  const root = await open(page);
  expect(await blockingAxe(page)).toEqual([]);
  await item(root, 'my-page/src').click();
  await item(root, 'my-page/src/styles.css').click();
  expect(await blockingAxe(page)).toEqual([]);
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('without JavaScript every file is listed with its job and automatic readers', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const root = page.locator('[data-exercise="file-tree"]');
  await expect(root.getByText('المستكشف يحتاج JavaScript.', { exact: false })).toBeVisible();
  await expect(root.getByRole('tree')).toBeHidden();
  await expect(root.locator('li').filter({ hasText: 'CLAUDE.md' }).filter({ hasText: 'Claude Code: تلقائيًا' })).toBeVisible();
  await context.close();
});
