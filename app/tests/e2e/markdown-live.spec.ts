import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { parseBlocks, parseInline, safeHref } from '../../src/exercises/markdown-live/markdown';
import { projectBrief } from '../../src/exercises/markdown-live/starters';
import { collectErrors, focusInfo } from './helpers';

const LAB = '/learn/lab-markdown-live/';

declare global {
  interface Window {
    __xss?: number;
  }
}

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function open(page: Page) {
  await page.goto(LAB);
  const root = page.locator('[data-exercise="markdown-live"]');
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute('data-ready', 'true');
  return root;
}

/** Put the caret at the end of the editor and type (Enter included). */
async function typeAtEnd(page: Page, editor: Locator, text: string) {
  await editor.evaluate((element: HTMLTextAreaElement) => {
    element.focus();
    element.setSelectionRange(element.value.length, element.value.length);
  });
  await page.keyboard.type(text);
}

/** On phones the preview is behind the «الشكل» switch. */
async function showPreview(root: Locator, projectName: string) {
  if (projectName.endsWith('390')) await root.getByRole('button', { name: 'الشكل', exact: true }).click();
}

test.describe('parser (runs once)', () => {
  test.beforeEach(({ browserName }, testInfo) => {
    test.skip(browserName !== 'chromium' || testInfo.project.name !== 'chromium-1280', 'pure functions run once');
  });

  test('blocks: headings, nested lists, tasks, code, quotes, tables, rules', () => {
    const blocks = parseBlocks('# عنوان\n\nفقرة\nتكملة\n\n- أ\n  - ب\n- [x] منجز\n- [ ] مفتوح\n\n1. واحد\n2. اثنان\n\n> اقتباس\n\n```js\nconst a = 1;\n```\n\n---\n\n| أ | ب |\n|---|---|\n| 1 | 2 |\n\n#بلا مسافة\n-بلا مسافة');
    expect(blocks.map((block) => block.type)).toEqual(['heading', 'paragraph', 'list', 'list', 'quote', 'code', 'hr', 'table', 'paragraph']);
    const bullet = blocks[2];
    expect(bullet?.type === 'list' && bullet.items.length).toBe(3);
    expect(bullet?.type === 'list' && bullet.items[0]?.children.some((child) => child.type === 'list')).toBe(true);
    expect(bullet?.type === 'list' && bullet.items.map((item) => item.checked)).toEqual([null, true, false]);
    const ordered = blocks[3];
    expect(ordered?.type === 'list' && ordered.ordered).toBe(true);
    const code = blocks[5];
    expect(code?.type === 'code' && code.value).toBe('const a = 1;');
    // «#» or «-» without a space is ordinary text, as in CommonMark.
    expect(blocks[8]?.type).toBe('paragraph');
  });

  test('inline: code, strong, emphasis, safe links only, images never load, escapes', () => {
    expect(parseInline('`a*b*` **قوي** *مائل* \\*حرفي\\*')).toEqual([
      { type: 'code', value: 'a*b*' },
      { type: 'text', value: ' ' },
      { type: 'strong', children: [{ type: 'text', value: 'قوي' }] },
      { type: 'text', value: ' ' },
      { type: 'em', children: [{ type: 'text', value: 'مائل' }] },
      { type: 'text', value: ' *حرفي*' },
    ]);
    expect(parseInline('[دليل](https://example.com/a)')).toEqual([{ type: 'link', href: 'https://example.com/a', children: [{ type: 'text', value: 'دليل' }] }]);
    for (const unsafe of ['javascript:alert(1)', 'data:text/html,x', 'vbscript:x', '/relative', './brief.md']) {
      expect(safeHref(unsafe), unsafe).toBeNull();
      expect(parseInline(`[x](${unsafe})`).some((node) => node.type === 'link'), unsafe).toBe(false);
    }
    expect(parseInline('![شعار](https://example.com/logo.png)')).toEqual([{ type: 'image', alt: 'شعار' }]);
    expect(parseInline('<script>alert(1)</script>')).toEqual([{ type: 'text', value: '<script>alert(1)</script>' }]);
  });

  test('the starter is the PROJECT_BRIEF example with the eight parts of directive §13', () => {
    const headings = parseBlocks(projectBrief)
      .filter((block) => block.type === 'heading')
      .map((block) => (block.type === 'heading' ? block.children.map((child) => (child.type === 'text' ? child.value : '')).join('') : ''));
    expect(headings).toEqual(['موجز المشروع: معرض الأفكار', 'اسم المشروع', 'الهدف', 'الجمهور', 'ألوان الهوية', 'الخطوط', 'قواعد التصميم', 'القيود التقنية', 'معايير الجودة']);
  });
});

test('the starter document is rendered, and typing updates the preview at once', async ({ page }, testInfo) => {
  const errors = collectErrors(page);
  const root = await open(page);
  const rendered = root.locator('[data-rendered]');
  await showPreview(root, testInfo.project.name);
  // Markdown «#» becomes h3 here (the lesson page owns h1 and h2); its visual level is kept in data-md-level.
  await expect(rendered.locator('h3[data-md-level="1"]')).toHaveText('موجز المشروع: معرض الأفكار');
  await expect(rendered.locator('h4[data-md-level="2"]')).toHaveCount(8);
  await expect(rendered.getByText('بيانات تدريبية: «معرض الأفكار» مشروع خيالي للتدريب.')).toBeVisible();

  if (testInfo.project.name.endsWith('390')) await root.getByRole('button', { name: 'النص', exact: true }).click();
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  await typeAtEnd(page, editor, '\n## قسم جديد\n- قاعدة جديدة\n');
  await showPreview(root, testInfo.project.name);
  await expect(rendered.locator('h4', { hasText: 'قسم جديد' })).toBeVisible();
  await expect(rendered.locator('li', { hasText: 'قاعدة جديدة' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('safe preview: raw HTML is shown as text, no script runs, unsafe links are not links', async ({ page }, testInfo) => {
  const errors = collectErrors(page);
  const root = await open(page);
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  const attack = '\n<img src=x onerror="window.__xss=1">\n\n<script>window.__xss=2</script>\n\n[اضغط](javascript:window.__xss=3)\n\n![صورة](https://example.com/x.png)\n';
  await editor.fill(`${projectBrief}${attack}`);
  await showPreview(root, testInfo.project.name);
  const rendered = root.locator('[data-rendered]');
  await expect(rendered.getByText('<script>window.__xss=2</script>')).toBeVisible();
  await expect(rendered.locator('script, img, iframe, object, embed')).toHaveCount(0);
  await expect(rendered.locator('a[href^="javascript"]')).toHaveCount(0);
  await expect(rendered.locator('[data-md="image"]')).toContainText('صورة');
  await rendered.getByText('اضغط').click();
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  expect(errors).toEqual([]);
});

test('direction: Arabic blocks right-to-left, English and code left-to-right, file names keep their order', async ({ page }, testInfo) => {
  const root = await open(page);
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  await editor.fill('# دليل الملفات\n\nThis line is English.\n\n- `README.md` للناس، وتقرؤه الأداة حين تحتاجه\n- AGENTS.md يقرؤه Codex قبل أي عمل\n\n```\nnpm run build\n```\n');
  await showPreview(root, testInfo.project.name);
  const rendered = root.locator('[data-rendered]');
  const direction = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).direction);
  expect(await direction(rendered.locator('h3'))).toBe('rtl');
  expect(await direction(rendered.getByText('This line is English.').locator('xpath=ancestor::p'))).toBe('ltr');
  expect(await direction(rendered.locator('li').first())).toBe('rtl');
  expect(await direction(rendered.locator('li').nth(1))).toBe('rtl');
  expect(await direction(rendered.locator('pre'))).toBe('ltr');
  expect(await direction(rendered.locator('li code'))).toBe('ltr');
  // The editor gives each line its own direction (on phones it is hidden behind the switch now).
  expect(await root.locator('textarea').evaluate((element) => getComputedStyle(element).unicodeBidi)).toBe('plaintext');
});

test('snippet buttons insert Markdown at the cursor, and the simple check coaches each finished line', async ({ page }) => {
  const root = await open(page);
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  // A plain first line: only lines the learner finishes after this count.
  await editor.fill('قواعدي\n');
  const coach = root.locator('p[data-coach]');

  await typeAtEnd(page, editor, '#عنوان\n');
  await expect(coach).toHaveAttribute('data-coach', 'headingSpace');
  await expect(coach).toContainText('فحص آلي بسيط');
  await expect(coach).toContainText('ضع مسافة بعد #، ثم اكتب العنوان.');

  await typeAtEnd(page, editor, '- قاعدة أولى\n');
  await expect(root.locator('p[data-coach]')).toHaveAttribute('data-coach', 'rule');

  await typeAtEnd(page, editor, '## الحدود\n');
  await expect(root.locator('p[data-coach]')).toHaveAttribute('data-coach', 'done');
  await expect(root.locator('p[data-coach]')).toContainText('كتبت أول ملف Markdown.');

  await editor.fill('سطر أول');
  await root.getByRole('button', { name: '# عنوان' }).click();
  await expect(editor).toHaveValue('سطر أول\n# عنوان');
  await root.getByRole('button', { name: '- قاعدة' }).click();
  await expect(editor).toHaveValue('سطر أول\n# عنوان\n- قاعدة');
  // The inserted word is selected, so typing replaces it.
  await page.keyboard.type('لا خطوط من الإنترنت');
  await expect(editor).toHaveValue('سطر أول\n# عنوان\n- لا خطوط من الإنترنت');
  // «**مهم**» wraps the selected words.
  await editor.evaluate((element: HTMLTextAreaElement) => element.setSelectionRange(0, 3));
  await root.getByRole('button', { name: /مهم/ }).click();
  await expect(editor).toHaveValue(/^\*\*سطر\*\* أول\n/);
});

test('download as .md gives exactly the text; reset brings back the starter', async ({ page }) => {
  const root = await open(page);
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  await typeAtEnd(page, editor, '\n- قاعدة من عندي\n');
  const [download] = await Promise.all([page.waitForEvent('download'), root.getByRole('button', { name: /نزّل الملف/ }).click()]);
  expect(download.suggestedFilename()).toBe('PROJECT_BRIEF.md');
  expect(await readFile(await download.path(), 'utf8')).toBe(`${projectBrief}\n- قاعدة من عندي\n`);
  await expect(root.getByText('بدأ تنزيل الملف.')).toBeVisible();

  await root.getByRole('button', { name: 'استرجع النص الأصلي' }).click();
  await expect(editor).toHaveValue(projectBrief);
  await expect(root.getByRole('button', { name: 'استرجع النص الأصلي' })).toBeDisabled();
});

test('side by side when wide; one pane at a time with the «النص / الشكل» switch on phones', async ({ page }, testInfo) => {
  const root = await open(page);
  const textPane = root.locator('[data-pane="text"]');
  const previewPane = root.locator('[data-pane="preview"]');
  const toPreview = root.getByRole('button', { name: 'الشكل', exact: true });
  if (testInfo.project.name.endsWith('1280')) {
    await expect(textPane).toBeVisible();
    await expect(previewPane).toBeVisible();
    await expect(toPreview).toBeHidden();
    const text = await textPane.boundingBox();
    const preview = await previewPane.boundingBox();
    // Right-to-left: the text pane sits on the start (right) side.
    expect(text && preview && text.x > preview.x).toBe(true);
  } else {
    await expect(textPane).toBeVisible();
    await expect(previewPane).toBeHidden();
    await expect(root.getByRole('button', { name: 'النص', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await toPreview.click();
    await expect(toPreview).toHaveAttribute('aria-pressed', 'true');
    await expect(previewPane).toBeVisible();
    await expect(textPane).toBeHidden();
  }
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('keyboard: snippet buttons and the editor are reachable with a visible focus', async ({ page, browserName }) => {
  const root = await open(page);
  const heading = root.getByRole('button', { name: '# عنوان' });
  await heading.focus();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('Enter');
  const editor = root.getByRole('textbox', { name: /نص الملف/ });
  await expect(editor).toBeFocused();
  // Inserted on a new line after the caret's line (the caret starts at the top).
  await expect(editor).toHaveValue(/^# موجز المشروع: معرض الأفكار\n# عنوان\n/);
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(root.getByRole('button', { name: /نزّل الملف/ })).toBeFocused();
});

test('axe finds nothing serious, before and after editing', async ({ page }, testInfo) => {
  const root = await open(page);
  expect(await blockingAxe(page)).toEqual([]);
  await root.getByRole('textbox', { name: /نص الملف/ }).fill(`${projectBrief}\n| الملف | من يقرؤه |\n|---|---|\n| \`CLAUDE.md\` | Claude Code |\n\n- [x] منجز\n\n[دليل](https://example.com)\n`);
  await showPreview(root, testInfo.project.name);
  expect(await blockingAxe(page)).toEqual([]);
});

test('without JavaScript the starter is readable, rendered, and the editor still holds the text', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const root = page.locator('[data-exercise="markdown-live"]');
  await expect(root.locator('textarea')).toHaveValue(projectBrief);
  await expect(root.locator('[data-rendered] h3')).toHaveText('موجز المشروع: معرض الأفكار');
  await expect(root.getByText('المعاينة الحية تحتاج JavaScript. هذا شكل النص الأصلي.')).toBeVisible();
  await expect(root.getByRole('button', { name: '# عنوان' })).toBeHidden();
  await context.close();
});
