// First-screen captures of Arabic competitor homepages at 390x844 (visual distinctiveness evidence only).
// Usage (from ai-school root): node brand/review/competitors.mjs
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
const pw = await import(new URL('../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const SITES = [
  ['halagpt', 'https://hala.academy/'],
  ['hsoub', 'https://academy.hsoub.com/'],
  ['arabianaischool', 'https://arabianaischool.com/'],
  ['almentor', 'https://www.almentor.net/ar'],
  ['satr', 'https://satr.codes/'],
];
fs.mkdirSync('brand/review/renders/competitors', { recursive: true });
const browser = await pw.chromium.launch();
for (const [name, url] of SITES) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, locale: 'ar-SA' });
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(3500);
    const out = `brand/review/renders/competitors/${name}-390.png`;
    await page.screenshot({ path: out });
    const fonts = await page.evaluate(() => [...new Set([...document.querySelectorAll('h1,h2,p,a,button')].slice(0, 40).map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim()))].slice(0, 5).join(' | '));
    console.log(`${name}: ${out}  fonts: ${fonts}  (${new Date().toISOString()})`);
  } catch (e) { console.log(`${name}: FAILED ${String(e).slice(0, 120)}`); }
  await page.close();
}
await browser.close();
