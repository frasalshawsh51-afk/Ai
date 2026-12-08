// «كريتيفيا أكاديمي» / Creativia Academy — logo geometry from OFL outlines (shaped with HarfBuzz hb-view)
// plus one drawn element: «الجرّة» (the shaq of ك), redrawn longer and set in Cobalt; the same stroke
// replaces the top terminal of the Latin «C». Everything is converted to plain SVG paths.
// Run from the repository root: node brand/selected/logo/tools/ca.mjs  (needs hb-view on PATH)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const LOGO = path.join(here, '..');
const REPO = path.join(LOGO, '..', '..', '..');
const FONT = {
  markazi: path.join(REPO, 'brand/assets/fonts/markazitext/MarkaziText[wght].ttf'),
  plexAr: path.join(REPO, 'brand/assets/fonts/ibmplexsansarabic/IBMPlexSansArabic-SemiBold.ttf'),
  plex: path.join(REPO, 'brand/assets/fonts/ibmplexsans/IBMPlexSans[wdth,wght].ttf'),
};
export const COL = { ink: '#12161C', porcelain: '#F7F7F4', cobalt: '#2251D1', cobaltStage: '#8DAAF7', stage: '#14171C', slate: '#56606E', rule: '#D6D9D3', mist: '#EDEEE9', paper: '#FFFFFF' };
export const THEMES = { light: { fg: COL.ink, sig: COL.cobalt, bg: COL.porcelain }, dark: { fg: COL.porcelain, sig: COL.cobaltStage, bg: COL.stage }, mono: { fg: COL.ink, sig: COL.ink, bg: COL.porcelain } };
const n2 = (v) => (+v.toFixed(2)).toString();

// ---------- shaping: hb-view SVG → glyph instances with absolute coordinates ----------
function shape(font, text, { wght, size = 1000, extra = [] } = {}) {
  const args = ['--font-size=' + size, '--output-format=svg', ...extra];
  if (wght) args.push(`--variations=wght=${wght}`);
  const svg = execFileSync('hb-view', [...args, font, text], { encoding: 'utf8' });
  const glyphs = {};
  for (const m of svg.matchAll(/<g id="(glyph-[^"]+)">([\s\S]*?)<\/g>/g)) glyphs[m[1]] = [...m[2].matchAll(/d="([^"]*)"/g)].map((x) => x[1]).join(' ');
  const inst = [];
  for (const m of svg.matchAll(/<use xlink:href="#(glyph-[^"]+)" x="([-\d.]+)" y="([-\d.]+)"/g)) inst.push({ id: m[1], x: +m[2], y: +m[3], d: glyphs[m[1]] || '' });
  return inst; // visual order, left → right
}
// path ⇄ segments
function parse(d) {
  const tok = d.match(/[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || []; const segs = []; let i = 0;
  while (i < tok.length) {
    const c = tok[i++];
    if (c === 'Z') { segs.push({ c, p: [] }); continue; }
    const n = c === 'C' ? 3 : 1; const p = [];
    for (let k = 0; k < n; k++) { p.push([+tok[i], +tok[i + 1]]); i += 2; }
    segs.push({ c, p });
  }
  return segs;
}
const emit = (segs) => segs.map((s) => s.c + (s.p.length ? s.p.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(' ') : '')).join(' ');
const tf = (segs, fn) => segs.map((s) => ({ c: s.c, p: s.p.map(([x, y]) => fn(x, y)) }));
function subpaths(segs) { const out = []; let cur = null; for (const s of segs) { if (s.c === 'M') { cur = [s]; out.push(cur); } else if (cur) cur.push(s); } return out; }
function bboxSegs(segs) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of segs) for (const [x, y] of s.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 }; }
// pair index (as plotted: every coordinate pair, including control points) → segment cut helpers
function pairsOf(segs) { const pts = []; for (const s of segs) for (const q of s.p) pts.push(q); return pts; }
function removePairs(segs, from, to, replaceWith) { // drop segments whose end pair index is in [from, to]; insert replacement segs
  let idx = -1; const out = []; let inserted = false;
  for (const s of segs) {
    const end = idx + s.p.length; idx = end;
    if (s.p.length && end >= from && end <= to) { if (!inserted) { out.push(...replaceWith); inserted = true; } continue; }
    out.push(s);
  }
  return out;
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const norm = (a) => { const l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; };
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
function lineHit(p, d, q, e) { const t = cross(sub(q, p), e) / cross(d, e); return add(p, mul(d, t)); }

// The drawn stroke: a quad on base edge (top, bottom), running along dir for length L, end cut along cutDir.
export const SHAQ = { angle: 27, cut: [0.10, 1], scale: 1.22 };
function shaqQuad(top, bottom, L, dir, cutDir) {
  const T1 = add(top, mul(dir, L));
  const T2 = lineHit(bottom, dir, T1, cutDir);
  return [top, T1, T2, bottom];
}
const quadPath = (q) => `M${q.map((p) => `${n2(p[0])} ${n2(p[1])}`).join(' L')} Z`;

// ---------- the Arabic word «كريتيفيا» ----------
export function arabicWord({ wght = 620, shaq = true } = {}) {
  const inst = shape(FONT.markazi, 'كريتيفيا', { wght });
  const parts = [];
  let sig = '';
  inst.forEach((g, k) => {
    let segs = parse(g.d);
    const last = k === inst.length - 1; // rightmost glyph = initial ك
    if (last && shaq) {
      const P = pairsOf(segs);
      const p23 = P[23], p24 = P[24], p25 = P[25], p27 = P[27];
      const ang = (SHAQ.angle * Math.PI) / 180;
      const dir = norm([Math.cos(ang), -Math.sin(ang)]);
      const L = Math.hypot(...sub(p25, p24)) * SHAQ.scale;
      segs = removePairs(segs, 24, 26, []); // ink body: 23 → 27 (the diagonal ends in a clean cut)
      const q = shaqQuad(p24, p27, L, dir, norm(SHAQ.cut));
      const pent = [p23, q[0], q[1], q[2], q[3]];   // the drawn stroke keeps the junction corner
      sig = quadPath(pent.map(([x, y]) => [x + g.x, y + g.y]));
      arabicWord.base = { p23, p24, p25, p26: P[26], p27, gx: g.x, gy: g.y };
    }
    parts.push(emit(tf(segs, (x, y) => [x + g.x, y + g.y])));
  });
  return { ink: parts.join(' '), sig, inst };
}

// ---------- Latin «C» with the same stroke, and the word «Creativia» ----------
function cWithShaq(g, { L = 300, thick = 92, back = 34 } = {}) {
  let segs = parse(g.d); const P = pairsOf(segs);
  const bottom = P[29];
  const ang = (SHAQ.angle * Math.PI) / 180, dir = [Math.cos(ang), -Math.sin(ang)];
  const nUp = [-Math.sin(ang), -Math.cos(ang)];
  segs = removePairs(segs, 21, 29, [{ c: 'L', p: [bottom] }]);
  const B = add(bottom, mul(dir, -back));            // start a little inside the bowl so the join is covered
  const A = add(B, mul(nUp, thick));
  const q = shaqQuad(A, B, L + back, dir, norm(SHAQ.cut));
  return { ink: emit(tf(segs, (x, y) => [x + g.x, y + g.y])), sig: quadPath(q.map(([x, y]) => [x + g.x, y + g.y])) };
}
export function latinWord({ wght = 640, shaq = true, text = 'Creativia' } = {}) {
  const inst = shape(FONT.markazi, text, { wght });
  let ink = '', sig = '';
  inst.forEach((g, k) => {
    if (k === 0 && shaq) { const c = cWithShaq(g, { L: 250 }); ink += c.ink + ' '; sig = c.sig; return; }
    ink += emit(tf(parse(g.d), (x, y) => [x + g.x, y + g.y])) + ' ';
  });
  return { ink: ink.trim(), sig };
}
export function monogram({ wght = 700 } = {}) {
  const g = shape(FONT.markazi, 'C', { wght })[0];
  return cWithShaq(g, { L: 268 });
}
// supporting words, set (not drawn): IBM Plex Sans Arabic / IBM Plex Sans (OFL)
export function setWord(font, text, { wght, size = 1000, track = 0 } = {}) {
  const inst = shape(font, text, { wght, size, extra: track ? [`--features=`] : [] });
  let d = '';
  inst.forEach((g, k) => { d += emit(tf(parse(g.d), (x, y) => [x + g.x + k * track, y + g.y])) + ' '; });
  return { ink: d.trim() };
}
export { shape, parse, emit, tf, bboxSegs, subpaths, FONT };

// bbox of a set of path strings
export function bboxOf(...ds) { return bboxSegs(ds.filter(Boolean).flatMap((d) => parse(d))); }
// move/scale a path string
export function place(d, s, dx, dy) { return emit(tf(parse(d), (x, y) => [x * s + dx, y * s + dy])); }
