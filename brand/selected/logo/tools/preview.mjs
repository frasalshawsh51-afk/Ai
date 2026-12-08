// Quick preview: writes work/preview.html with the current lettering (ink on porcelain) at several sizes.
// Usage (from ai-school/): node brand/selected/logo/tools/preview.mjs && node tools/render.mjs brand/selected/logo/work/preview.html brand/selected/logo/work/preview 1400 --full
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { filletContour, bbox } from './geom.mjs';
import { yseer, yaInitial, sawwi } from './letters.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'work');
fs.mkdirSync(out, { recursive: true });

const INK = '#12161C', COBALT = '#2251D1';
function wordSVG(g, { h = 200, guides = false, ink = INK, sig = COBALT } = {}) {
  const shapes = [g.outer, g.counter].filter(Boolean);
  const all = shapes.concat(g.dashes || [], g.dash ? [g.dash] : [], g.shadda ? [g.shadda] : [], g.ya ? [g.ya] : []);
  const b = bbox(all), pad = 30;
  const vb = `${(b.x0 - pad).toFixed(1)} ${(b.y0 - pad).toFixed(1)} ${(b.w + 2 * pad).toFixed(1)} ${(b.h + 2 * pad).toFixed(1)}`;
  const main = [filletContour(g.outer, { clockwise: true }).d, g.counter ? filletContour(g.counter, { clockwise: false }).d : ''].join(' ');
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" height="${h}">`;
  if (guides) s += `<g stroke="#d33" stroke-width="1" opacity=".5"><line x1="-2000" x2="2000" y1="0" y2="0"/><line x1="-2000" x2="2000" y1="${-g.p.T}" y2="${-g.p.T}"/><line x1="-2000" x2="2000" y1="${-g.p.Hb}" y2="${-g.p.Hb}"/></g>`;
  s += `<path fill="${ink}" d="${main}"/>`;
  (g.dashes || []).forEach((d, i) => { s += `<path fill="${i === 0 ? sig : ink}" d="${filletContour(d).d}"/>`; });
  if (g.dash) s += `<path fill="${sig}" d="${filletContour(g.dash).d}"/>`;
  if (g.shadda) s += `<path fill="${ink}" d="${filletContour(g.shadda).d}"/>`;
  if (g.ya) s += `<path fill="${ink}" d="${filletContour(g.ya).d}"/>`;
  return s + '</svg>';
}

const w = yseer();
const warn = [w.outer, w.counter, ...w.dashes].flatMap((c) => filletContour(c).warnings);
const ya = yaInitial();
const sw = sawwi();
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:30px;background:#F7F7F4;font:14px system-ui}div{margin:10px 0}</style>
<div>${wordSVG(w, { h: 300, guides: true })}</div>
<div>${wordSVG(w, { h: 120 })} ${wordSVG(w, { h: 48 })} ${wordSVG(w, { h: 24 })} ${wordSVG(w, { h: 16 })}</div>
<div>${wordSVG(ya, { h: 200 })} ${wordSVG(sw, { h: 260, guides: true })}</div>
<pre>${warn.join('\n')}</pre>`;
fs.writeFileSync(path.join(out, 'preview.html'), html);
console.log('warnings:', warn.length ? warn : 'none', 'bbox', JSON.stringify(bbox([w.outer, ...w.dashes])));
