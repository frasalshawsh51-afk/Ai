// Route A helper: freeze CSS animations at given times and screenshot them (motion key frames),
// and render 1600×1000 boards at 1× (exact board size).
// Usage (project root):
//   node brand/routes/a/tools/keyframes.mjs frames <file.html> <outPrefix> <selector> <t1,t2,...> [--rm]
//   node brand/routes/a/tools/keyframes.mjs board <file.html> <out.png>
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const [mode, file, out, ...rest] = process.argv.slice(2);
const browser = await pw.chromium.launch();
if (mode === 'frames') {
  const [selector, times, ...flags] = rest;
  const rm = flags.includes('--rm');
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm ? 'reduce' : 'no-preference' });
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  for (const t of times.split(',').map(Number)) {
    await page.evaluate((t) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = t; } }, t);
    const el = await page.$(selector);
    const name = `${out}-${rm ? 'rm-' : ''}${String(t).padStart(4, '0')}.png`;
    await el.screenshot({ path: name });
    console.log(name);
  }
} else if (mode === 'board') {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const dims = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1600, height: 1000 } });
  console.log(`${out}  (page ${dims[0]}×${dims[1]}; ${dims[0] > 1600 || dims[1] > 1000 ? 'OVERFLOWS board' : 'fits 1600×1000'})`);
}
await browser.close();
