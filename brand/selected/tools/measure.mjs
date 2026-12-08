// Measure a rendered example page: overflow, fonts, small text, tap targets, focus style, key positions.
// Usage: node brand/selected/tools/measure.mjs <file.html> <width> [--webkit] [--height=844] [--eval=<js expression>]
// Prints JSON. Uses playwright-core from ../AI-Mastery-Arabic-Course/tools/node_modules (same as tools/render.mjs).
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const pw = await import(new URL('../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const [file, widthArg = '390', ...flags] = process.argv.slice(2);
const width = Number(widthArg);
const heightFlag = flags.find((f) => f.startsWith('--height='));
const height = heightFlag ? Number(heightFlag.split('=')[1]) : width < 600 ? 844 : 800;
const evalFlag = flags.find((f) => f.startsWith('--eval='));
const reduce = flags.includes('--reduce');
const engine = flags.includes('--webkit') ? pw.webkit : pw.chromium;
const browser = await engine.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: reduce ? 'reduce' : 'no-preference' });
await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const report = await page.evaluate(() => {
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0 && !el.closest('.visually-hidden,.sr-only,[hidden]'); };
  const small = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || el.closest('svg') || el.closest('[data-result-content]')) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 16) small.push({ text: el.textContent.trim().slice(0, 30), fs });
  }
  const targets = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])')) {
    if (!vis(el) && !(el.matches('input') && el.closest('label') && vis(el.closest('label')))) continue;
    const box = (el.matches('input[type=radio],input[type=checkbox]') && el.closest('label')) ? el.closest('label').getBoundingClientRect() : el.getBoundingClientRect();
    if (box.height < 44 || box.width < 44) targets.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(box.width), h: Math.round(box.height) });
  }
  const fonts = {};
  for (const f of ['Readex Pro', 'Noto Naskh Arabic', 'IBM Plex Sans Arabic', 'JetBrains Mono']) fonts[f] = document.fonts.check(`16px "${f}"`, 'نص');
  const marks = {};
  document.querySelectorAll('[data-measure]').forEach((el) => { const r = el.getBoundingClientRect(); marks[el.dataset.measure] = { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), height: Math.round(r.height), visible: vis(el) }; });
  return {
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    pageHeight: document.documentElement.scrollHeight,
    fonts, smallText: small.slice(0, 20), smallTargets: targets.slice(0, 20), marks,
    metrics: window.__metrics || null,
  };
});
if (evalFlag) report.eval = await page.evaluate(evalFlag.slice(7));
console.log(JSON.stringify(report, null, 1));
await browser.close();
