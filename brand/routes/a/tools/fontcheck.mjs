// Route A helper: prove that web fonts load (no fallback) in a rendered page.
// Usage (from project root): node brand/routes/a/tools/fontcheck.mjs <file.html> [width]
// Prints every @font-face with its status after fonts.ready; exits 1 if any used face errored.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const [file, w = '390'] = process.argv.slice(2);
const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(w), height: 900 } });
await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const faces = await page.evaluate(() => [...document.fonts].map(f => `${f.family} ${f.weight} ${f.status}`));
const used = await page.evaluate(() => {
  const out = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (!el.childNodes.length) continue;
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) out.add(getComputedStyle(el).fontFamily.split(',')[0].trim());
  }
  return [...out];
});
let bad = faces.filter(f => f.endsWith('error'));
console.log(faces.join('\n'));
console.log('first-choice families used by text:', used.join(' | '));
console.log(bad.length ? `ERROR faces: ${bad.length}` : 'fonts OK (no errored faces)');
await browser.close();
process.exit(bad.length ? 1 : 0);
