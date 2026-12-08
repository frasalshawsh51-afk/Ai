// Render one state of an example page to PNG (a hash such as #d-content selects a destination; --reduce emulates
// reduced motion; --focus=<selector> focuses an element with the keyboard first). Companion to tools/render.mjs.
// Usage: node brand/selected/tools/render-state.mjs <file.html> <out.png> <width> [--hash=#id] [--height=844] [--full] [--webkit] [--reduce] [--tab=N]
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const pw = await import(new URL('../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const [file, out, widthArg = '390', ...flags] = process.argv.slice(2);
const width = Number(widthArg);
const get = (name) => flags.find((f) => f.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const height = Number(get('height') ?? (width < 600 ? 844 : 800));
const engine = flags.includes('--webkit') ? pw.webkit : pw.chromium;
const browser = await engine.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: flags.includes('--reduce') ? 'reduce' : 'no-preference' });
await page.goto(pathToFileURL(path.resolve(file)).href + (get('hash') ?? ''), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
const tabs = Number(get('tab') ?? 0);
for (let i = 0; i < tabs; i++) await page.keyboard.press(flags.includes('--webkit') ? 'Alt+Tab' : 'Tab');
if (tabs) await page.waitForTimeout(200);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
await page.screenshot({ path: out, fullPage: flags.includes('--full') });
console.log(`${out}  (horizontal overflow: ${overflow}px)`);
await browser.close();
