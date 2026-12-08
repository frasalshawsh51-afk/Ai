// Route C: prove the OFL fonts load (no fallback) on every screen. Short-lived; exits by itself.
// Usage (from project root): node brand/routes/c/src/scripts/fontcheck.mjs <file.html> [...]
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const browser = await pw.chromium.launch();
for (const f of process.argv.slice(2)) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(pathToFileURL(path.resolve(f)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const out = {};
    document.fonts.forEach(ff => { const k = ff.family.replace(/"/g, '') + ' ' + ff.weight; out[k] = ff.status; });
    const used = new Set();
    document.querySelectorAll('body *').forEach(el => { if (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) used.add(getComputedStyle(el).fontFamily.split(',')[0].replace(/"/g, '').trim()); });
    return { faces: out, usedFirstFamilies: [...used] };
  });
  const loaded = Object.entries(r.faces).filter(([, s]) => s === 'loaded').map(([k]) => k);
  const notLoaded = Object.entries(r.faces).filter(([, s]) => s !== 'loaded').map(([k, s]) => `${k}=${s}`);
  console.log(`${f}\n  loaded: ${loaded.join('; ')}\n  declared but unused (not fetched): ${notLoaded.join('; ') || 'none'}\n  families used by text: ${r.usedFirstFamilies.join(', ')}`);
  await page.close();
}
await browser.close();
