// Build every «يصير» logo asset and the three board pages from the constructed lettering.
// Run from ai-school/:  node brand/selected/logo/tools/build.mjs
// Then: node brand/selected/logo/tools/export.mjs  (PNG exports + real-size test)  and render the boards.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { filletContour, bbox } from './geom.mjs';
import { yseer, yaInitial, sawwi, BASE, dashContour } from './letters.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '..');            // brand/selected/logo
const SVG = path.join(ROOT, 'svg');
const BOARDS = path.join(ROOT, 'boards');
for (const d of [SVG, BOARDS]) fs.mkdirSync(d, { recursive: true });

export const C = {
  ink: '#12161C', porcelain: '#F7F7F4', paper: '#FFFFFF', mist: '#EDEEE9', rule: '#D6D9D3', slate: '#56606E',
  cobalt: '#2251D1', cobaltStage: '#8DAAF7', stage: '#14171C', stageRaise: '#1F242B',
  mint: '#CDEDDC', sky: '#CFE8F4', sand: '#F4E2BF', lwhat: '#2B8A5C', lwho: '#2B7DAF', lstyle: '#A87314',
};
const THEMES = {
  light: { fg: C.ink, sig: C.cobalt, bg: C.porcelain },
  dark: { fg: C.porcelain, sig: C.cobaltStage, bg: C.stage },
  mono: { fg: C.ink, sig: C.ink, bg: C.porcelain },
};
const warnings = [];
const fc = (c, o) => { const r = filletContour(c, o); warnings.push(...r.warnings); return r; };
const n2 = (v) => (+v.toFixed(2)).toString();

// ---------- path helpers ----------
function mapPath(d, fn) { // map every coordinate pair of an absolute M/L/C/A/Z path
  const out = []; const tok = d.match(/[MLCAZ]|-?\d*\.?\d+(?:e-?\d+)?/g); let cmd = '', buf = [];
  const flush = () => {
    if (!buf.length) return;
    if (cmd === 'A') { for (let i = 0; i < buf.length; i += 7) { const [rx, ry, rot, la, sw, x, y] = buf.slice(i, i + 7); const [X, Y] = fn(x, y); const k = fn.k || 1; out.push(`${n2(rx * k)} ${n2(ry * k)} ${rot} ${la} ${sw} ${n2(X)} ${n2(Y)}`); } }
    else for (let i = 0; i < buf.length; i += 2) { const [X, Y] = fn(buf[i], buf[i + 1]); out.push(`${n2(X)} ${n2(Y)}`); }
    buf = [];
  };
  for (const t of tok) { if (/[MLCAZ]/.test(t)) { flush(); cmd = t; out.push(t); } else buf.push(+t); }
  flush();
  return out.join(' ').replace(/([MLCAZ]) /g, '$1');
}
const placer = (s, dx, dy) => { const fn = (x, y) => [x * s + dx, y * s + dy]; fn.k = s; return fn; };

// ---------- Latin «Yseer» from Readex Pro (OFL) via hb-view SVG ----------
function latin(file) {
  const src = fs.readFileSync(file, 'utf8');
  const glyphs = {};
  for (const m of src.matchAll(/<g id="(glyph-[^"]+)">([\s\S]*?)<\/g>/g)) glyphs[m[1]] = [...m[2].matchAll(/d="([^"]*)"/g)].map((x) => x[1]).join(' ');
  const parts = [];
  for (const m of src.matchAll(/<use xlink:href="#(glyph-[^"]+)" x="([-\d.]+)" y="([-\d.]+)"/g)) {
    const ux = +m[2], uy = +m[3];
    parts.push(mapPath(glyphs[m[1]] || '', (x, y) => [x + ux, y + uy]));
  }
  const d = parts.join(' ');
  const nums = d.match(/-?\d*\.?\d+/g).map(Number); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < nums.length; i += 2) { x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]); y0 = Math.min(y0, nums[i + 1]); y1 = Math.max(y1, nums[i + 1]); }
  return { d, b: { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 } };
}
const LAT = latin(path.join(ROOT, 'work', 'latin-700.svg'));

// ---------- glyph groups → path data ----------
function groupPaths(g) { // returns {main, sig[], ink[]} path strings in design units
  const main = [fc(g.outer, { clockwise: true }).d, g.counter ? fc(g.counter, { clockwise: false }).d : ''].join(' ').trim();
  const extra = [];
  if (g.shadda) extra.push(fc(g.shadda, { clockwise: true }).d);
  if (g.ya) extra.push(fc(g.ya, { clockwise: true }).d);
  const dashes = (g.dashes || (g.dash ? [g.dash] : [])).map((d) => fc(d, { clockwise: true }).d);
  return { main, extra, dashes };
}
function groupBox(g) {
  const all = [g.outer].concat(g.counter ? [g.counter] : [], g.dashes || [], g.dash ? [g.dash] : [], g.shadda ? [g.shadda] : [], g.ya ? [g.ya] : []);
  return bbox(all);
}

// Wordmark SVG (tight box). sigIndex: which dash carries the signal colour.
function wordmarkSVG(g, theme, { title = 'يصير', sigIndex = 0, pad = 0 } = {}) {
  const t = THEMES[theme] || theme; const P = groupPaths(g); const b = groupBox(g);
  const vb = `${n2(b.x0 - pad)} ${n2(b.y0 - pad)} ${n2(b.w + 2 * pad)} ${n2(b.h + 2 * pad)}`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${n2(b.w + 2 * pad)}" height="${n2(b.h + 2 * pad)}" role="img" aria-label="${title}"><title>${title}</title>`;
  s += `<path fill="${t.fg}" d="${[P.main, ...P.extra].join(' ')}"/>`;
  P.dashes.forEach((d, i) => { s += `<path fill="${i === sigIndex ? t.sig : t.fg}" d="${d}"${i === sigIndex ? ' class="signal"' : ''}/>`; });
  return s + '</svg>\n';
}

// Stacked lockup: Arabic wordmark, «Yseer» right-aligned beneath.
function lockupSVG(theme) {
  const t = THEMES[theme]; const g = yseer(); const P = groupPaths(g); const b = groupBox(g);
  const cap = 120, s = cap / 700, gap = 92;
  const lw = LAT.b.w * s;
  const lx = b.x1 - lw - LAT.b.x0 * s - 6, ly = b.y1 + gap + cap; // baseline of Latin
  const latD = mapPath(LAT.d, placer(s, lx, ly - 0));
  const H = b.h + gap + cap + 2;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(b.x0)} ${n2(b.y0)} ${n2(b.w)} ${n2(H)}" width="${n2(b.w)}" height="${n2(H)}" role="img" aria-label="يصير Yseer"><title>يصير Yseer</title>`;
  out += `<path fill="${t.fg}" d="${P.main}"/>`;
  P.dashes.forEach((d, i) => { out += `<path fill="${i === 0 ? t.sig : t.fg}" d="${d}"/>`; });
  out += `<path fill="${t.fg}" d="${latD}"/>`;
  return out + '</svg>\n';
}
// Horizontal lockup for headers: «Yseer» | يصير
function lockupRowSVG(theme) {
  const t = THEMES[theme]; const g = yseer(); const P = groupPaths(g); const b = groupBox(g);
  const cap = 132, s = cap / 700, gap = 80, rule = 4;
  const lw = LAT.b.w * s;
  const ruleX = b.x0 - gap; const lx1 = ruleX - gap; const lx0 = lx1 - lw;
  const latD = mapPath(LAT.d, placer(s, lx0 - LAT.b.x0 * s, -g.p.Hb / 2 + 0));
  const x0 = lx0, W = b.x1 - x0;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(x0)} ${n2(b.y0)} ${n2(W)} ${n2(b.h)}" width="${n2(W)}" height="${n2(b.h)}" role="img" aria-label="Yseer يصير"><title>Yseer يصير</title>`;
  out += `<path fill="${t.fg}" d="${P.main}"/>`;
  P.dashes.forEach((d, i) => { out += `<path fill="${i === 0 ? t.sig : t.fg}" d="${d}"/>`; });
  out += `<rect x="${n2(ruleX - rule / 2)}" y="${n2(-g.p.T1 + 10)}" width="${rule}" height="${n2(g.p.T1 + 90)}" fill="${t.fg}" opacity=".35"/>`;
  out += `<path fill="${t.fg}" d="${latD}"/>`;
  return out + '</svg>\n';
}

// App icon / favicon: «يـ» + signal dash on a rounded square.
const ICON = { size: 512, rx: 114, glyphH: 300 };
const FAV = { size: 512, rx: 100, glyphH: 372, over: { V: 88, Hb: 80, T1: 214, ext: 112, Rb: 104, rIn: 18, Dw: 156, Dt: 68, Dgap: 50, Dslope: 9, dashShift: 30, rTop: 6 } };
function iconSVG(theme, kind = 'icon') {
  const t = THEMES[theme]; const spec = kind === 'icon' ? ICON : FAV;
  const g = yaInitial(kind === 'icon' ? { ext: 156 } : spec.over); const b = groupBox(g); const P = groupPaths(g);
  const s = spec.glyphH / b.h; const S = spec.size;
  const dx = (S - b.w * s) / 2 - b.x0 * s + (kind === 'icon' ? 6 : 4), dy = (S - b.h * s) / 2 - b.y0 * s - 4;
  const fn = placer(s, dx, dy);
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="يصير"><title>يصير</title>`;
  out += `<rect width="${S}" height="${S}" rx="${spec.rx}" fill="${t.bg}"/>`;
  out += `<path fill="${t.fg}" d="${mapPath(P.main, fn)}"/>`;
  out += `<path fill="${t.sig}" d="${mapPath(P.dashes[0], fn)}"/>`;
  return out + '</svg>\n';
}

// Swap test «سوّي»
function swapSVG(theme) { return wordmarkSVG(sawwi(), theme, { title: 'سوّي' }); }

// ---------- write production SVGs ----------
const files = {};
const W = yseer();
for (const th of ['light', 'dark', 'mono']) files[`yseer-wordmark-${th}.svg`] = wordmarkSVG(W, th);
for (const th of ['light', 'dark']) {
  files[`yseer-lockup-${th}.svg`] = lockupSVG(th);
  files[`yseer-lockup-row-${th}.svg`] = lockupRowSVG(th);
  files[`yseer-icon-${th}.svg`] = iconSVG(th, 'icon');
  files[`yseer-favicon-${th}.svg`] = iconSVG(th, 'favicon');
  files[`swap-sawwi-${th}.svg`] = swapSVG(th);
}
for (const [k, v] of Object.entries(files)) fs.writeFileSync(path.join(SVG, k), v);

// ---------- inline helpers for boards ----------
const inl = (svg, attrs = '') => svg.replace(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" /, `<svg xmlns="http://www.w3.org/2000/svg" ${attrs} `).replace(/ width="[\d.]+" height="[\d.]+"/, '');
// custom drawing: g + overlay elements in design units
function sketch(g, { fg = C.ink, sig = C.cobalt, dots = 'dash', under = '', over = '', h = 120, pad = 24, sigIndex = 0, extraBox = null } = {}) {
  const P = groupPaths(g); let b = groupBox(g);
  if (extraBox) b = { x0: Math.min(b.x0, extraBox.x0), y0: Math.min(b.y0, extraBox.y0), x1: Math.max(b.x1, extraBox.x1), y1: Math.max(b.y1, extraBox.y1) };
  b.w = b.x1 - b.x0; b.h = b.y1 - b.y0;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(b.x0 - pad)} ${n2(b.y0 - pad)} ${n2(b.w + 2 * pad)} ${n2(b.h + 2 * pad)}" style="height:${h}px" aria-hidden="true">${under}`;
  s += `<path fill="${fg}" d="${[P.main, ...P.extra].join(' ')}"/>`;
  if (dots === 'dash') P.dashes.forEach((d, i) => { s += `<path fill="${i === sigIndex ? sig : fg}" d="${d}"/>`; });
  if (dots === 'inkdash') P.dashes.forEach((d) => { s += `<path fill="${fg}" d="${d}"/>`; });
  if (dots === 'pair') for (const cx of [g.anchors.c1, g.anchors.c2]) s += twoDots(cx, g.p.Dgap + 4, fg);
  return s + over + '</svg>';
}
function twoDots(cx, y, fill, size = 44, gap = 14) {
  return `<rect x="${n2(cx - gap / 2 - size)}" y="${n2(y)}" width="${size}" height="${size}" rx="7" fill="${fill}"/><rect x="${n2(cx + gap / 2)}" y="${n2(y)}" width="${size}" height="${size}" rx="7" fill="${fill}"/>`;
}

export { files, sketch, twoDots, groupPaths, groupBox, wordmarkSVG, lockupSVG, lockupRowSVG, iconSVG, swapSVG, inl, mapPath, placer, warnings, LAT, n2, fc };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { buildBoards } = await import('./boards.mjs');
  buildBoards();
  console.log('svg:', Object.keys(files).length, 'files →', path.relative(process.cwd(), SVG));
  console.log('warnings:', warnings.length ? [...new Set(warnings)] : 'none');
}
