// PNG exports and the real-size test renders (Chromium via playwright-core, deviceScaleFactor 1).
// Run from ai-school/ after build.mjs:  node brand/selected/logo/tools/export.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '..');
const SVG = path.join(ROOT, 'svg'), PNG = path.join(ROOT, 'png'), TEST = path.join(PNG, 'test');
fs.mkdirSync(TEST, { recursive: true });
const pw = await import(new URL('../../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const browser = await pw.chromium.launch();

async function shot(svgFile, out, { w, h, scale = 1, bg = 'transparent' }) {
  const page = await browser.newPage({ viewport: { width: Math.ceil(w) + 4, height: Math.ceil(h) + 4 }, deviceScaleFactor: scale });
  const svg = fs.readFileSync(path.join(SVG, svgFile), 'utf8').replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${w}" height="${h}"`);
  await page.setContent(`<html><body style="margin:0;background:${bg}"><div id="a" style="display:inline-block;line-height:0">${svg}</div></body></html>`);
  await page.locator('#a').screenshot({ path: out, omitBackground: bg === 'transparent' });
  await page.close();
}
const ratio = (f) => { const m = fs.readFileSync(path.join(SVG, f), 'utf8').match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/); return +m[1] / +m[2]; };

// production exports
for (const th of ['light', 'dark']) {
  for (const s of [1024, 512, 180]) await shot(`creativia-icon-${th}.svg`, path.join(PNG, `creativia-icon-${th}-${s}.png`), { w: s, h: s });
  for (const s of [16, 32, 48]) await shot(`creativia-favicon-${th}.svg`, path.join(PNG, `creativia-favicon-${th}-${s}.png`), { w: s, h: s });
  for (const f of ['wordmark-ar', 'wordmark-latin', 'lockup-ar-first', 'lockup-latin-first']) {
    const r = ratio(`creativia-${f}-${th}.svg`);
    await shot(`creativia-${f}-${th}.svg`, path.join(PNG, `creativia-${f}-${th}-400h.png`), { w: +(400 * r).toFixed(2), h: 400 });
  }
}
// real-size test renders, 1x (what a non-retina screen shows)
for (const s of [16, 20, 24, 32]) {
  await shot('creativia-icon-light.svg', path.join(TEST, `icon-light-${s}.png`), { w: s, h: s });
  await shot('creativia-favicon-light.svg', path.join(TEST, `favicon-light-${s}.png`), { w: s, h: s });
  await shot('creativia-favicon-dark.svg', path.join(TEST, `favicon-dark-${s}.png`), { w: s, h: s });
  for (const f of ['word-ar', 'word-latin']) {
    const r = ratio(`creativia-${f}-light.svg`);
    await shot(`creativia-${f}-light.svg`, path.join(TEST, `${f}-light-${s}.png`), { w: +(s * r).toFixed(2), h: s, bg: '#F7F7F4' });
  }
}
await browser.close();

// favicon.ico with embedded PNGs (16, 32, 48) — ICO allows PNG payloads
const imgs = [16, 32, 48].map((s) => ({ s, buf: fs.readFileSync(path.join(PNG, `creativia-favicon-light-${s}.png`)) }));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
let offset = 6 + 16 * imgs.length; const dir = [];
for (const { s, buf } of imgs) { const e = Buffer.alloc(16); e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12); offset += buf.length; dir.push(e); }
fs.writeFileSync(path.join(PNG, 'favicon.ico'), Buffer.concat([header, ...dir, ...imgs.map((i) => i.buf)]));
console.log('png:', fs.readdirSync(PNG).length, 'files; test:', fs.readdirSync(TEST).length);
