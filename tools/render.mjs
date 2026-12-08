// Render local HTML files to PNG for visual review (shared helper, owned by the lead agent).
// Usage: node tools/render.mjs <file.html> <out-prefix> [widths=390,1280] [--full] [--webkit]
// Example: node tools/render.mjs brand/routes/a/ui-home.html brand/routes/a/previews/home 390,1280 --full
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const [file, outPrefix, widthsArg = '390,1280', ...flags] = process.argv.slice(2);
if (!file || !outPrefix) { console.error('usage: node tools/render.mjs <file.html> <out-prefix> [widths] [--full] [--webkit]'); process.exit(2); }
const full = flags.includes('--full');
const engine = flags.includes('--webkit') ? pw.webkit : pw.chromium;
const browser = await engine.launch();
for (const w of widthsArg.split(',').map(Number)) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const out = `${outPrefix}-${w}.png`;
  await page.screenshot({ path: out, fullPage: full });
  console.log(`${out}  (horizontal overflow: ${overflow}px)`);
  await page.close();
}
await browser.close();
