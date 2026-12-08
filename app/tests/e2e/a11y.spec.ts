import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LESSON, ROUTES, waitForIslands } from './helpers';

const WCAG_A_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function audit(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_A_AA).analyze();
  const blocking = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
  test.info().annotations.push({
    type: 'axe',
    description: `${results.violations.length} violation(s), ${blocking.length} serious/critical, ${results.passes.length} rules passed`,
  });
  return { all: results.violations, blocking };
}

function describe(violations: Awaited<ReturnType<typeof audit>>['all']) {
  return violations.map((violation) => `${violation.impact} ${violation.id}: ${violation.help} (${violation.nodes.length} node(s))`);
}

for (const route of [...ROUTES, '/this-page-does-not-exist/']) {
  test(`${route}: axe-core WCAG A/AA finds nothing serious or critical`, async ({ page }) => {
    await page.goto(route);
    await waitForIslands(page);
    const { all, blocking } = await audit(page);
    expect(describe(blocking)).toEqual([]);
    // Moderate and minor findings are not tolerated either while the skeleton is this small.
    expect(describe(all)).toEqual([]);
  });
}

test('lesson page after interaction (copied status, lesson completed) stays clean', async ({ page }) => {
  await page.goto(LESSON);
  await waitForIslands(page);
  await page.locator('[data-exercise="prompt-box"] textarea').fill('نص تجريبي');
  await page.getByRole('button', { name: 'أنهيت هذا الدرس' }).click();
  const { all } = await audit(page);
  expect(describe(all)).toEqual([]);
});
