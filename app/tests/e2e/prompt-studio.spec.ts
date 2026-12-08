import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { assemble, checkField, cleanValue, studio, toMarkdown, type StudioValues } from '../../src/exercises/prompt-studio/engine';
import { collectErrors, focusInfo } from './helpers';

const LAB = '/learn/lab-prompt-studio/';

/** Golden examples G-1 to G-3, copied from learning/lessons/prompt-studio.md §4.4 (version of 2026-12-08 20:58). */
const G1 = `اعمل داخل مجلد هذا المشروع فقط، ولا تعدّل أي ملف خارجه.
اقرأ ملفات المشروع الموجودة أولًا، قبل أي تعديل.
المهمة: صفحة تعريفية لمقهى صغير.
زوار الصفحة: سكان الحي الباحثون عن قهوة قريبة.
أسلوب التصميم: دافئ وبسيط بألوان القهوة.
يجب أن تحتوي الصفحة على: 4 أقسام، منها القائمة وساعات العمل.
تجنّب: نماذج تسجيل أو مكتبات خارجية.
اكتب الصفحة بالعربية من اليمين إلى اليسار، واجعلها تعمل بفتح الملف مباشرة.
لا تخترع معلومات عن المشروع، مثل المواعيد والأسعار والمكان؛ اكتب مكانها [يؤكد لاحقًا].
افحص الصفحة عند عرض 390 و1280 بكسل إن استطعت، واذكر طريقة فتح المعاينة.
نفّذ هذه المهمة وحدها، ولا تضف ميزات لم أطلبها.
في النهاية اكتب لي بالعربية: الملفات التي غيّرتها، وما فحصته، وما تعذّر فحصه.`;

const G2 = `اصنع صورة واحدة بهذه المواصفات.
الشكل: صورة مربعة 1:1.
الموضوع: إعلان لمشروب بارد في مقهى صغير.
الأسلوب والمزاج: صورة فوتوغرافية دافئة وهادئة.
ما يجب أن يظهر فيها: كوب واحد قريب، ومساحة فارغة يمينًا.
لا تضع داخل الصورة أي كتابة أو حروف أو أرقام أو شعارات.
اترك مساحة هادئة لعنوان عربي أضيفه بنفسي بعد التوليد.
إن نقصك تفصيل، فاختر الأبسط، ولا تضف عناصر لم أذكرها.`;

const G3 = `أريد نصًا لمشروعي.
المطلوب: عنوان ووصف وزر لصفحة مقهى.
القارئ: زوار يفتحون الصفحة أول مرة.
يجب أن يحتوي النص على: عنوان من 5 إلى 8 كلمات.
لا تضف معلومة من عندك، واكتب [يؤكد لاحقًا] مكان أي تاريخ أو رقم أو اسم ناقص.
في آخر الرد اكتب سطرًا يبيّن هل التزمت بالطول المطلوب.
إن نقصتك معلومة فاسألني قبل أن تفترض.
اكتب الرد بالعربية الفصحى البسيطة.`;

function columnA(goal: string, skip: string[] = []): StudioValues {
  const examples = studio.examples[goal];
  if (!examples) throw new Error(`no examples for ${goal}`);
  const pick = (field: 'what' | 'audience' | 'style' | 'must' | 'avoid') => (skip.includes(field) ? '' : (examples[field][0] ?? ''));
  return { what: pick('what'), audience: pick('audience'), style: pick('style'), must: pick('must'), avoid: pick('avoid'), advanced: {} };
}

test.describe('engine (runs once)', () => {
  test.beforeEach(({ browserName }, testInfo) => {
    test.skip(browserName !== 'chromium' || testInfo.project.name !== 'chromium-1280', 'pure functions run once');
  });

  test('golden examples G-1, G-2 and G-3 assemble exactly', () => {
    expect(assemble('website', 'claude-code', 'basic', columnA('website')).text).toBe(G1);
    expect(assemble('image', 'chatgpt-images', 'basic', { ...columnA('image', ['audience', 'avoid']), ratio: '1:1' }).text).toBe(G2);
    const g3 = assemble('content', 'claude', 'basic', columnA('content', ['style', 'avoid']));
    expect(g3.text).toBe(G3);
    expect(g3.askAdded).toBe(true);
  });

  test('Codex gets the same text as Claude Code; Claude and ChatGPT share one text', () => {
    const values = columnA('website');
    expect(assemble('website', 'openai-codex', 'basic', values).text).toBe(G1);
    expect(assemble('website', 'chatgpt', 'basic', values).text).toBe(assemble('website', 'claude', 'basic', values).text);
  });

  test('every goal and target assembles; no slot, token or advanced marker leaks into the text', () => {
    for (const goal of studio.goals) {
      for (const target of goal.targets) {
        for (const mode of ['basic', 'advanced'] as const) {
          const values = columnA(goal.id);
          values.advanced = { files: 'brief.md', data: 'الخميس 21 أكتوبر 2027', criteria: 'لا تمرير أفقي عند 390 بكسل', checks: 'عدّ كلمات كل سطر', folder: 'my-site', format: 'جدول', limits: 'بلا مكتبات', lang: 'en', askAlways: true };
          const result = assemble(goal.id, target, mode, values);
          expect(result.empty, `${goal.id}/${target}/${mode}`).toBe(false);
          expect(result.text, `${goal.id}/${target}/${mode}`).not.toMatch(/[{}\u27e8\u27e9]|^\+ /m);
          for (const line of result.lines) expect(line.text, `${goal.id}/${target}`).toMatch(/[.\u061f:\]]$/u);
        }
      }
    }
  });

  test('advanced mode: folder, files, list values and the checked line', () => {
    const values = columnA('website');
    values.must = 'القائمة\nساعات العمل.';
    values.advanced = { folder: 'my-cafe-site', files: '`brief.md` و`copy.txt`', criteria: 'لا تمرير أفقي عند 390 بكسل\nالزر ينقل إلى قسم التفاصيل' };
    const lines = assemble('website', 'claude-code', 'advanced', values).text.split('\n');
    expect(lines[0]).toBe('اعمل داخل مجلد `my-cafe-site` فقط، ولا تعدّل أي ملف خارجه.');
    expect(lines[1]).toBe('اقرأ هذه الملفات أولًا، قبل أي تعديل: `brief.md` و`copy.txt`.');
    expect(lines).toContain('يجب أن تحتوي الصفحة على:');
    expect(lines).toContain('1. القائمة.');
    expect(lines).toContain('2. ساعات العمل.');
    expect(lines).toContain('معايير القبول، وكل معيار يُفحص بنعم أو لا:');
    const chat = assemble('content', 'claude', 'advanced', columnA('content')).text;
    expect(chat).toContain('اذكر في النهاية ما فحصته، وما تعذّر فحصه.');
    expect(assemble('content', 'claude', 'basic', columnA('content')).text).not.toContain('ما تعذّر فحصه');
  });

  test('checks: privacy first, then specific nudges, then OK', () => {
    expect(checkField('what', 'صفحة لمقهى رقمي 0551234567', 'website', 'claude-code')?.id).toBe('V-PII');
    expect(checkField('what', 'صفحة', 'website', 'claude-code')?.id).toBe('V-SHORT-1');
    expect(checkField('what', '', 'website', 'claude-code', true)?.id).toBe('V-REQ');
    expect(checkField('audience', 'الجميع في الحي', 'website', 'claude-code')?.text).toContain('«الجميع» واسع جدًا');
    expect(checkField('style', 'احترافي', 'website', 'claude-code')?.text).toContain('كلمة «احترافي» وحدها');
    expect(checkField('must', 'القائمة وساعات العمل', 'website', 'claude-code')?.id).toBe('V-NUM');
    expect(checkField('must', 'القائمة و٣ صور', 'website', 'claude-code')?.id).toBe('OK-must');
    expect(checkField('what', 'غلاف لصفحة متجر عطور منزلية', 'website', 'claude-code')?.id).toBe('OK-what');
    const goal = checkField('what', 'صورة لإعلان مقهى صغير', 'website', 'claude-code');
    expect(goal?.id).toBe('V-GOAL');
    expect(goal?.switchGoal).toBe('image');
    expect(checkField('avoid', 'كلمة المرور في الملف', 'project-rules', 'claude')?.id).toBe('V-SECRET');
    expect(checkField('must', 'اكتب اسم المقهى على الصورة', 'image', 'chatgpt-images')?.id).toBe('V-TEXTIMG');
    expect(checkField('audience', '', 'website', 'claude-code', true)?.kind).toBe('skipped');
    expect(cleanValue('  صفحة   تعريفية لمقهى.  ')).toBe('صفحة تعريفية لمقهى');
  });

  test('the .md file follows §9.2 without the middle dot separator', () => {
    const md = toMarkdown({
      title: 'صفحة تعريفية لمقهى صغير',
      text: G1,
      goalTitle: 'صفحة موقع',
      targetName: 'Claude Code',
      checklist: ['القائمة، وساعات العمل، وزر الموقع'],
      labels: { label: 'من قالب داخل المدرسة', tool: 'الأداة', goal: 'الهدف', date: 'التاريخ', prompt: 'البرومبت', checklist: 'قائمتك للحكم على الناتج', before: 'قبل أن تستخدم الناتج', decision: 'أقبله، أم أعدّله، أم أرفضه؟ ولماذا؟' },
      date: '2026-12-08',
    });
    expect(md).toContain('# صفحة تعريفية لمقهى صغير\n\nمن قالب داخل المدرسة\nالأداة: Claude Code، الهدف: صفحة موقع، التاريخ: 2026-12-08');
    expect(md).toContain(`\`\`\`text\n${G1}\n\`\`\``);
    expect(md).toContain('- [ ] القائمة، وساعات العمل، وزر الموقع');
    expect(md).not.toContain('\u00b7');
  });
});

/* ------------------------------------------------------------------ */
/* The studio in the page                                               */
/* ------------------------------------------------------------------ */

declare global {
  interface Window {
    __copiedText?: string;
  }
}

async function blockingAxe(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.help}`);
}

async function openStudio(page: Page) {
  await page.goto(LAB);
  const studioRoot = page.locator('[data-exercise="prompt-studio"]');
  await expect(studioRoot).toHaveAttribute('data-ready', 'true');
  return studioRoot;
}

async function fillColumnA(page: Page) {
  for (const field of ['what', 'audience', 'style', 'must', 'avoid']) {
    await page.locator(`[data-field="${field}"] button`).first().click();
  }
}

async function promptLines(page: Page): Promise<string> {
  const lines = await page.locator('[data-prompt-text] li span[id*="-line-"]').allTextContents();
  return lines.join('\n');
}

test('choose a goal, tap the examples: the page shows golden G-1, line by line', async ({ page }) => {
  const errors = collectErrors(page);
  const root = await openStudio(page);
  await expect(root.getByText('سيظهر برومبتك هنا')).toHaveCount(0);
  await root.getByLabel('صفحة موقع').check();
  await expect(root).toHaveAttribute('data-goal', 'website');
  await expect(root).toHaveAttribute('data-target', 'claude-code');
  await expect(root.getByText('سيظهر برومبتك هنا، سطرًا مع كل إجابة.')).toBeVisible();
  await expect(root.getByRole('button', { name: 'انسخ البرومبت' })).toBeDisabled();

  await fillColumnA(page);
  await expect(root.locator('[data-filled]')).toHaveText('برومبتك الآن: 5 من 5 أجزاء');
  expect(await promptLines(page)).toBe(G1);
  // The label is text at the start of the block: no AI involved.
  await expect(root.locator('[data-source="template"]')).toContainText('من قالب داخل المدرسة');
  await expect(root.locator('[data-source="template"]')).toContainText('بدون ذكاء اصطناعي');
  // The note before pasting is bound to the tool record, never typed from memory:
  // the expected text is read from the same research file the build read.
  const records = JSON.parse(await readFile(new URL('../../../research/tools/tools.json', import.meta.url), 'utf8')) as {
    tools: Array<{ id: string; install?: { start?: string } }>;
  };
  const start = records.tools.find((record) => record.id === 'claude-code')?.install?.start ?? '';
  const manualMode = /claude --permission-mode \S+/.exec(start)?.[0];
  if (manualMode) await expect(root.getByText(manualMode)).toBeVisible();
  else await expect(root.getByText('[[tool:')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('«ليش؟» opens one note at a time, names its field, and Escape returns focus', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);
  const buttons = root.locator('[data-prompt-text] button[aria-expanded]');
  const third = buttons.nth(2);
  await third.click();
  await expect(third).toHaveAttribute('aria-expanded', 'true');
  const note = root.locator(`[id="${await third.getAttribute('aria-controls')}"]`);
  await expect(note).toContainText('ليش هذا الجزء؟');
  await expect(note).toContainText('من خانة: ماذا تريد أن تصنع؟');
  await expect(note).toContainText('سطر المطلوب يحدد نوع الناتج');
  await expect(root.locator('[data-field="what"]')).toHaveAttribute('data-highlight', 'true');

  await buttons.nth(3).click();
  await expect(third).toHaveAttribute('aria-expanded', 'false');
  await expect(root.locator('[data-prompt-text] [aria-expanded="true"]')).toHaveCount(1);

  await buttons.nth(3).focus();
  await page.keyboard.press('Escape');
  await expect(buttons.nth(3)).toHaveAttribute('aria-expanded', 'false');
  await expect(buttons.nth(3)).toBeFocused();
});

test('checks are local, labelled «فحص آلي بسيط», and offer the right help', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  const what = root.locator('[data-field="what"] textarea');
  await what.fill('صفحة');
  await what.blur();
  const check = root.locator('[data-field="what"] [role="status"]');
  await expect(check).toContainText('فحص آلي بسيط');
  await expect(check).toContainText('بداية جيدة. أضف لمن أو لأي مشروع');
  await expect(check).toHaveAttribute('data-rule', 'V-SHORT-1');

  // A second miss on the same field offers a worked example.
  await what.fill('صورة لإعلان مقهى صغير');
  await what.blur();
  await expect(check).toHaveAttribute('data-rule', 'V-GOAL');
  await expect(check).toContainText('خذ مثالًا جاهزًا');
  await check.getByRole('button', { name: 'غيّر الهدف' }).click();
  await expect(root).toHaveAttribute('data-goal', 'image');
  await expect(root).toHaveAttribute('data-target', 'chatgpt-images');
  await expect(root.getByText('غيّرت الهدف، وبقيت إجاباتك.')).toBeVisible();

  const audience = root.locator('[data-field="audience"] textarea');
  await audience.fill('رقمي 0551234567');
  await audience.blur();
  await expect(root.locator('[data-field="audience"] [role="status"]')).toHaveAttribute('data-rule', 'V-PII');
});

test('switching the tool changes the prompt and says what changed', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);
  await root.getByRole('radio', { name: 'Codex' }).check();
  await expect(root).toHaveAttribute('data-target', 'openai-codex');
  await expect(root.getByText('Codex يأخذ الأسطر نفسها')).toBeVisible();
  expect(await promptLines(page)).toBe(G1);

  await root.getByRole('radio', { name: 'Claude', exact: true }).check();
  await expect(root.getByText('الموقع يُبنى في وكيل برمجة؛ هنا يصير الطلب موجزًا')).toBeVisible();
  expect(await promptLines(page)).toMatch(/^أريد موجزًا لصفحة موقع قبل أن أطلب بناءها من وكيل برمجة\./);

  await root.getByRole('radio', { name: 'ChatGPT', exact: true }).check();
  await expect(root.getByText('النص لا يتغير بين Claude وChatGPT')).toBeVisible();
});

test('advanced mode adds optional fields; a folder name changes the first line', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);
  await root.getByRole('radio', { name: 'متقدم' }).check();
  await expect(root).toHaveAttribute('data-mode', 'advanced');
  await expect(root.getByText(/أضفنا \d+ خانات اختيارية/)).toBeVisible();
  const folder = root.getByRole('textbox', { name: 'اسم المجلد', exact: true });
  await folder.fill('my-cafe-site');
  await expect(root.locator('[data-prompt-text] li').first()).toContainText('اعمل داخل مجلد `my-cafe-site` فقط');
  await folder.fill('My Site');
  await folder.blur();
  await expect(root.locator('[data-field="folder"] [role="status"]')).toContainText('بحروف إنجليزية صغيرة');

  await root.getByRole('radio', { name: 'أساسي' }).check();
  await expect(root.getByText('أخفينا الخانات المتقدمة، وقيمها محفوظة إن رجعت إليها.')).toBeVisible();
  expect(await promptLines(page)).toBe(G1);
});

test('copy hands over exactly the prompt, then shows the checklist', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.addInitScript(() => {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;
    const original = clipboard.writeText.bind(clipboard);
    clipboard.writeText = async (text: string) => {
      window.__copiedText = text;
      return original(text);
    };
  });
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);
  await root.getByRole('button', { name: 'انسخ البرومبت' }).click();
  await expect(root.getByText('انتسخ. افتح Claude Code داخل مجلدك، ثم الصقه.', { exact: false })).toBeVisible();
  await expect(root.getByText('لا تكتب في أي أداة معلومة لا تريد أن يراها شخص آخر.', { exact: false })).toBeVisible();
  expect(await page.evaluate(() => window.__copiedText)).toBe(G1);
  await expect(root.getByRole('group', { name: 'قائمتك للحكم على الناتج' })).toBeVisible();
  await expect(root.getByRole('checkbox', { name: '4 أقسام، منها القائمة وساعات العمل' })).toBeVisible();
});

test('download as .txt (prompt only) and .md (with the checklist)', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);

  const [txt] = await Promise.all([page.waitForEvent('download'), root.locator('[data-download="txt"]').click()]);
  expect(txt.suggestedFilename()).toMatch(/^prompt-website-claude-code-\d{4}-\d{2}-\d{2}\.txt$/);
  expect(await readFile(await txt.path(), 'utf8')).toBe(G1);
  await expect(root.getByText('بدأ تنزيل الملف.')).toBeVisible();

  const [md] = await Promise.all([page.waitForEvent('download'), root.locator('[data-download="md"]').click()]);
  expect(md.suggestedFilename()).toMatch(/^prompt-website-claude-code-\d{4}-\d{2}-\d{2}\.md$/);
  const body = await readFile(await md.path(), 'utf8');
  expect(body).toMatch(/^# صفحة تعريفية لمقهى صغير\n/);
  expect(body).toContain('الأداة: Claude Code، الهدف: صفحة موقع');
  expect(body).toContain(`\`\`\`text\n${G1}\n\`\`\``);
  expect(body).toContain('- [ ] 4 أقسام، منها القائمة وساعات العمل');
});

test('hand edits are kept, labelled, and protected from re-assembly', async ({ page }) => {
  const root = await openStudio(page);
  await root.getByLabel('صفحة موقع').check();
  await fillColumnA(page);
  await root.getByRole('button', { name: 'عدّل النص' }).click();
  const editor = root.getByRole('textbox', { name: 'نص البرومبت' });
  await expect(editor).toHaveValue(G1);
  await editor.fill(`${G1}\nسطر أضفته بنفسي.`);
  await expect(root.locator('[data-source="template"]')).toContainText('من قالب داخل المدرسة، وعدّلته أنت');

  await root.locator('[data-field="avoid"] textarea').fill('تمرير أفقي على الجوال');
  await expect(root.getByText('عدّلت النص بيدك. تغيير الخانات الآن يعيد التجميع ويمحو تعديلك.')).toBeVisible();
  await expect(editor).toHaveValue(`${G1}\nسطر أضفته بنفسي.`);
  await root.getByRole('button', { name: 'أعد التجميع' }).first().click();
  await expect(root.getByText('عدّلت النص بيدك.')).toHaveCount(0);
  expect(await promptLines(page)).toContain('تجنّب: تمرير أفقي على الجوال.');
});

test('keyboard: choose a goal, use an example, reach the prompt actions with a visible focus', async ({ page, browserName }) => {
  const root = await openStudio(page);
  const firstGoal = root.getByRole('radio', { name: /صورة لمشروعك/ });
  await firstGoal.focus();
  await page.keyboard.press('Space');
  await expect(root).toHaveAttribute('data-goal', 'image');
  if (browserName === 'chromium') {
    // Arrow keys move between native radios (WebKit keeps this to its own platform rules).
    await page.keyboard.press('ArrowLeft');
    await expect(root).not.toHaveAttribute('data-goal', 'image');
  }

  const chip = root.locator('[data-field="what"] button').first();
  await chip.focus();
  const info = await focusInfo(page);
  expect(info?.focusVisible).toBe(true);
  expect(info && info.outlineStyle !== 'none' && info.outlineWidth >= 2).toBe(true);
  await page.keyboard.press('Enter');
  await expect(root.locator('[data-field="what"] textarea')).toBeFocused();
  await expect(root.locator('[data-field="what"] textarea')).not.toHaveValue('');
});

test('no horizontal overflow and nothing serious for axe, also in advanced mode with a note open', async ({ page }) => {
  const root = await openStudio(page);
  expect(await blockingAxe(page)).toEqual([]);
  await root.getByLabel('مشهد فيديو').check();
  await fillColumnA(page);
  await root.getByRole('radio', { name: 'متقدم' }).check();
  await root.locator('[data-prompt-text] button[aria-expanded]').first().click();
  expect(await blockingAxe(page)).toEqual([]);
  const width = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(width[0]).toBeLessThanOrEqual(width[1] ?? 0);
});

test('without JavaScript the templates are shown as text to copy', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(LAB);
  const root = page.locator('[data-exercise="prompt-studio"]');
  await expect(root.getByText('الاستوديو يحتاج JavaScript. هذه القوالب نفسها نصًا تنسخه.')).toBeVisible();
  await expect(root.locator('details')).toHaveCount(9);
  await expect(root.getByRole('group', { name: 'اصنع شيئًا جديدًا' })).toBeHidden();
  await root.locator('details summary').nth(1).click();
  await expect(root.locator('details').nth(1)).toContainText('المهمة: [ماذا تريد أن تصنع؟].');
  await context.close();
});
