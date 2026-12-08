// Build every Creativia Academy logo file (svg/) and the three boards (boards/*.html).
// Run from the repository root: node brand/selected/logo/tools/ca-build.mjs
// Then: node brand/selected/logo/tools/export.mjs, then render the boards (commands in LOGO.md).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { arabicWord, latinWord, monogram, setWord, shape, parse, emit, tf, bboxSegs, subpaths, FONT, COL, THEMES, bboxOf, place } from './ca.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const LOGO = path.join(here, '..'), SVG = path.join(LOGO, 'svg'), BOARDS = path.join(LOGO, 'boards');
for (const d of [SVG, BOARDS]) fs.mkdirSync(d, { recursive: true });
const n2 = (v) => (+v.toFixed(2)).toString();

// ---------- normalised parts (baseline y = 0, left x = 0) ----------
function norm0(parts, baselineY) { const b = bboxOf(...parts.map((p) => p).filter(Boolean)); return parts.map((d) => (d ? place(d, 1, -b.x0, -baselineY) : d)); }
const BASE_MK = shape(FONT.markazi, 'ك', { wght: 620 })[0].y;
const AR = (() => { const w = arabicWord(); const [ink, sig] = norm0([w.ink, w.sig], BASE_MK); return { ink, sig }; })();
const LA = (() => { const w = latinWord(); const [ink, sig] = norm0([w.ink, w.sig], shape(FONT.markazi, 'C', { wght: 640 })[0].y); return { ink, sig }; })();
const MONO = (() => { const w = monogram(); const [ink, sig] = norm0([w.ink, w.sig], shape(FONT.markazi, 'C', { wght: 700 })[0].y); return { ink, sig }; })();
function setNorm(font, text, opts = {}) { const inst = shape(font, text, opts); const w = setWord(font, text, opts); return norm0([w.ink], inst[0].y)[0]; }
const AKAD = setNorm(FONT.plexAr, 'أكاديمي');
const AKADIYA = setNorm(FONT.plexAr, 'أكاديمية');
const ACADEMY = setNorm(FONT.plex, 'ACADEMY', { wght: 560, track: 150 });
const bb = (...d) => bboxOf(...d);

// ---------- compositions (all in design units, y = 0 at the baseline of the main word) ----------
// item = {d, fill:'fg'|'sig', s, x, y}  (path scaled by s, then moved to x,y)
function compose(items) {
  const placed = items.map((it) => ({ ...it, D: place(it.d, it.s ?? 1, it.x ?? 0, it.y ?? 0) }));
  const b = bboxOf(...placed.map((p) => p.D));
  return { placed, b };
}
function svgOf(comp, theme, title, { pad = 0, bg = false } = {}) {
  const t = THEMES[theme]; const { b } = comp;
  const vb = `${n2(b.x0 - pad)} ${n2(b.y0 - pad)} ${n2(b.w + 2 * pad)} ${n2(b.h + 2 * pad)}`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${n2(b.w + 2 * pad)}" height="${n2(b.h + 2 * pad)}" role="img" aria-label="${title}"><title>${title}</title>`;
  if (bg) s += `<rect x="${n2(b.x0 - pad)}" y="${n2(b.y0 - pad)}" width="${n2(b.w + 2 * pad)}" height="${n2(b.h + 2 * pad)}" fill="${t.bg}"/>`;
  const fg = comp.placed.filter((p) => p.fill !== 'sig').map((p) => p.D).join(' ');
  const sg = comp.placed.filter((p) => p.fill === 'sig').map((p) => p.D).join(' ');
  s += `<path fill="${t.fg}" d="${fg}"/>`;
  if (sg) s += `<path fill="${t.sig}" d="${sg}" class="signal"/>`;
  return s + '</svg>\n';
}
const arB = bb(AR.ink, AR.sig), laB = bb(LA.ink, LA.sig);
// Arabic wordmark: «كريتيفيا» + «أكاديمي» (secondary, IBM Plex Sans Arabic) on the same baseline, to the left
const kS = 0.40, akB = bb(AKAD);
function arabicBlock(x = 0, y = 0, sc = 1) {
  const gap = 120 * sc;
  const akW = akB.w * kS * sc;
  return [
    { d: AKAD, s: kS * sc, x: x, y: y },
    { d: AR.ink, s: sc, x: x + akW + gap, y }, { d: AR.sig, s: sc, x: x + akW + gap, y, fill: 'sig' },
  ];
}
// Latin wordmark: «Creativia» + «ACADEMY» (IBM Plex Sans, tracked caps) beneath, left-aligned
const acS = 0.30, acB = bb(ACADEMY);
function latinBlock(x = 0, y = 0, sc = 1) {
  return [
    { d: LA.ink, s: sc, x, y }, { d: LA.sig, s: sc, x, y, fill: 'sig' },
    { d: ACADEMY, s: acS * sc, x: x + 6 * sc, y: y + 330 * sc },
  ];
}
const files = {};
const arComp = compose(arabicBlock());
const laComp = compose(latinBlock());
// stacked bilingual lockups, centred
function stack(top, bottom, gap) {
  const t = compose(top), b = compose(bottom);
  const W = Math.max(t.b.w, b.b.w);
  const dxT = (W - t.b.w) / 2 - t.b.x0, dxB = (W - b.b.w) / 2 - b.b.x0;
  const dyB = t.b.y1 + gap - b.b.y0;
  const mv = (items, dx, dy) => items.map((i) => ({ ...i, x: (i.x ?? 0) + dx, y: (i.y ?? 0) + dy }));
  return compose([...mv(top, dxT, 0), ...mv(bottom, dxB, dyB)]);
}
const lockArFirst = stack(arabicBlock(), latinBlock(0, 0, 0.62), 150);
const lockLaFirst = stack(latinBlock(0, 0, 0.62), arabicBlock(), 150);
// alternative Arabic order «أكاديمية كريتيفيا»: «أكاديمية» on the right of the main word
const akyB = bb(AKADIYA);
const altComp = compose([{ d: AR.ink, x: 0 }, { d: AR.sig, x: 0, fill: 'sig' }, { d: AKADIYA, s: kS, x: arB.w + 120 }]);
// main word alone, Latin word alone
const arWord = compose([{ d: AR.ink }, { d: AR.sig, fill: 'sig' }]);
const laWord = compose([{ d: LA.ink }, { d: LA.sig, fill: 'sig' }]);

for (const th of ['light', 'dark', 'mono']) {
  files[`creativia-wordmark-ar-${th}.svg`] = svgOf(arComp, th, 'كريتيفيا أكاديمي');
  files[`creativia-wordmark-latin-${th}.svg`] = svgOf(laComp, th, 'Creativia Academy');
}
for (const th of ['light', 'dark']) {
  files[`creativia-word-ar-${th}.svg`] = svgOf(arWord, th, 'كريتيفيا');
  files[`creativia-word-latin-${th}.svg`] = svgOf(laWord, th, 'Creativia');
  files[`creativia-lockup-ar-first-${th}.svg`] = svgOf(lockArFirst, th, 'كريتيفيا أكاديمي Creativia Academy');
  files[`creativia-lockup-latin-first-${th}.svg`] = svgOf(lockLaFirst, th, 'Creativia Academy كريتيفيا أكاديمي');
  files[`creativia-wordmark-ar-alt-order-${th}.svg`] = svgOf(altComp, th, 'أكاديمية كريتيفيا');
}
// icon + favicon: the C with the Cobalt stroke on a rounded square
const monoB = bb(MONO.ink, MONO.sig);
function iconSVG(theme, kind) {
  const t = THEMES[theme]; const S = 512, rx = kind === 'icon' ? 114 : 100;
  const box = kind === 'icon' ? 300 : 404;
  const s = box / Math.max(monoB.w, monoB.h);
  const dx = (S - monoB.w * s) / 2 - monoB.x0 * s - (kind === 'icon' ? 4 : 2), dy = (S - monoB.h * s) / 2 - monoB.y0 * s + 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="Creativia Academy"><title>Creativia Academy</title><rect width="${S}" height="${S}" rx="${rx}" fill="${t.bg}"/><path fill="${t.fg}" d="${place(MONO.ink, s, dx, dy)}"/><path fill="${t.sig}" d="${place(MONO.sig, s, dx, dy)}" class="signal"/></svg>\n`;
}
for (const th of ['light', 'dark']) { files[`creativia-icon-${th}.svg`] = iconSVG(th, 'icon'); files[`creativia-favicon-${th}.svg`] = iconSVG(th, 'favicon'); }
for (const [k, v] of Object.entries(files)) fs.writeFileSync(path.join(SVG, k), v);

// ================================================================== boards
const inl = (svg, style) => svg.replace('<svg ', `<svg style="${style}" `).replace(/ width="[\d.]+" height="[\d.]+"/, '');
const CSS = `
@font-face{font-family:"Markazi Text";src:url("../../../assets/fonts/markazitext/MarkaziText%5Bwght%5D.ttf") format("truetype");font-weight:400 700;font-display:block}
@font-face{font-family:"IBM Plex Sans Arabic";src:url("../../../assets/fonts/ibmplexsansarabic/IBMPlexSansArabic-Regular.ttf") format("truetype");font-weight:400;font-display:block}
@font-face{font-family:"IBM Plex Sans Arabic";src:url("../../../assets/fonts/ibmplexsansarabic/IBMPlexSansArabic-SemiBold.ttf") format("truetype");font-weight:600;font-display:block}
@font-face{font-family:"IBM Plex Sans";src:url("../../../assets/fonts/ibmplexsans/IBMPlexSans%5Bwdth,wght%5D.ttf") format("truetype");font-weight:100 700;font-display:block}
html,body{margin:0;background:${COL.porcelain}}
body{width:1600px;height:1000px;overflow:hidden;color:${COL.ink};font-family:"IBM Plex Sans Arabic","IBM Plex Sans",sans-serif}
.board{box-sizing:border-box;width:1600px;height:1000px;padding:38px 54px 28px;display:flex;flex-direction:column;gap:14px}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.5px solid ${COL.ink};padding-bottom:10px}
h1{font-family:"Markazi Text",serif;font-size:46px;font-weight:600;margin:0;line-height:1.1}
.sub{font-size:16px;color:${COL.slate};margin:6px 0 0;line-height:1.5}
.meta{font:500 13px "IBM Plex Sans",sans-serif;color:${COL.slate};direction:ltr;white-space:nowrap;letter-spacing:.08em}
.card{background:${COL.paper};border:1px solid ${COL.rule};border-radius:14px;padding:14px 18px;box-sizing:border-box;position:relative;min-height:0}
.dark{background:${COL.stage};border-color:${COL.stage};color:${COL.porcelain}}
.k{font-size:13.5px;color:${COL.slate};font-weight:600;margin:0 0 8px}
.dark .k{color:#A3ABB6}
p{margin:0}
.lat{font-family:"IBM Plex Sans",sans-serif;direction:ltr;unicode-bidi:isolate}
footer{margin-top:auto;display:flex;justify-content:space-between;font-size:12.5px;color:${COL.slate}}
`;
const page = (title, body, extra = '') => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}${extra}</style></head><body><div class="board">${body}</div></body></html>\n`;
const head = (n, h, sub) => `<header><div><h1>${h}</h1><p class="sub">${sub}</p></div><div class="meta">CREATIVIA ACADEMY — LOGO ${n} / 03</div></header>`;
const draw = (parts, h, { pad = 20, sig = COL.cobalt, fg = COL.ink, style = '' } = {}) => {
  const b = bboxOf(...parts.map((p) => p.d));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(b.x0 - pad)} ${n2(b.y0 - pad)} ${n2(b.w + 2 * pad)} ${n2(b.h + 2 * pad)}" style="height:${h}px;${style}" aria-hidden="true">`;
  for (const p of parts) s += `<path fill="${p.fill === 'sig' ? sig : p.fill || fg}" d="${p.d}"${p.op ? ` opacity="${p.op}"` : ''}/>`;
  return s + '</svg>';
};

// ---------- exploration variants (Markazi base) ----------
const plain = arabicWord({ shaq: false });
const glyphs = shape(FONT.markazi, 'كريتيفيا', { wght: 620 }).map((g) => {
  const segs = tf(parse(g.d), (x, y) => [x + g.x, y + g.y - BASE_MK]);
  const subs = subpaths(segs).map((sp) => ({ sp, b: bboxSegs(sp), d: emit(sp) }));
  return { g, subs };
});
const allInk = (skip = () => false) => glyphs.flatMap((G, gi) => G.subs.filter((s, si) => !skip(gi, si, s)).map((s) => s.d)).join(' ');
const isDot = (s) => s.b.w > 80 && s.b.w < 175 && s.b.h > 80 && s.b.h < 175 && (s.b.y0 > 20 || s.b.y1 < -330);
// shift helper so the variants share the normalised frame
const PL = (() => { const [ink] = norm0([plain.ink], BASE_MK); return ink; })();
// 02: dot pairs written as one stroke
function dashD(cx, cy, w, h, slope = 10, r = 0) { const s = (w * Math.tan((slope * Math.PI) / 180)) / 2; return `M${n2(cx - w / 2)} ${n2(cy - h / 2 + s)} L${n2(cx + w / 2)} ${n2(cy - h / 2 - s)} L${n2(cx + w / 2)} ${n2(cy + h / 2 - s)} L${n2(cx - w / 2)} ${n2(cy + h / 2 + s)} Z`; }
const v2 = (() => {
  const parts = []; let first = true;
  const order = glyphs.map((G, gi) => gi).reverse(); // right to left
  const pairsByGlyph = {};
  glyphs.forEach((G, gi) => { const dots = G.subs.filter(isDot); if (dots.length === 2) pairsByGlyph[gi] = dots; });
  parts.push({ d: allInk((gi, si, s) => pairsByGlyph[gi] && isDot(s)) });
  for (const gi of order) {
    const dots = pairsByGlyph[gi]; if (!dots) continue;
    const x0 = Math.min(dots[0].b.x0, dots[1].b.x0), x1 = Math.max(dots[0].b.x1, dots[1].b.x1), y0 = Math.min(dots[0].b.y0, dots[1].b.y0), y1 = Math.max(dots[0].b.y1, dots[1].b.y1);
    parts.push({ d: dashD((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.98, (y1 - y0) * 0.62), fill: first ? 'sig' : undefined }); first = false;
  }
  return parts;
})();
// 03: the final alif as the caret (leftmost glyph)
const v3 = [{ d: allInk((gi) => gi === 0) }, { d: glyphs[0].subs.map((s) => s.d).join(' '), fill: 'sig' }];
// 04: the single dot of ف in Cobalt
const fIdx = glyphs.findIndex((G) => G.subs.filter(isDot).length === 1);
const v4 = [{ d: allInk((gi, si, s) => gi === fIdx && isDot(s)) }, { d: glyphs[fIdx].subs.filter(isDot).map((s) => s.d).join(' '), fill: 'sig' }];
// 05: the counter of ف lit (the result window)
const fCounter = glyphs[fIdx].subs.filter((s) => !isDot(s)).sort((a, b) => a.b.w * a.b.h - b.b.w * b.b.h).find((s) => s.b.w > 100 && s.b.h > 80);
const v5 = [{ d: allInk() }, { d: fCounter ? fCounter.d : '', fill: 'sig' }];
// 06: C and its mirror facing: Latin C + the bowl of an Arabic kaf (two scripts, one ring)
const cOnly = MONO.ink; const cB = bb(cOnly);
const mirror = emit(tf(parse(cOnly), (x, y) => [2 * cB.x1 + 40 - x, y]));
const v6 = [{ d: cOnly }, { d: mirror }, { d: emit(tf(parse(MONO.sig), (x, y) => [2 * cB.x1 + 40 - x, y])), fill: 'sig' }];
// 07: a non-letter symbol: one written stroke becomes a tile
const v7 = [{ d: dashD(170, 340, 300, 64, 27), fill: 'sig' }, { d: 'M0 0 L340 0 L340 260 L0 260 Z M60 60 L60 200 L280 200 L280 60 Z' }];
const v1 = [{ d: AR.ink }, { d: AR.sig, fill: 'sig' }];

function board1() {
  const tiles = [
    { n: '01', name: 'الجرّة الأولى', chosen: true, art: draw(v1, 96), small: draw(v1, 20, { pad: 4 }), extra: draw([{ d: LA.ink }, { d: LA.sig, fill: 'sig' }], 40),
      idea: 'جرّة الكاف (المشق) هي الحركة التي تجعل الشكل كافًا. نرسمها أطول وبالأزرق، والحرف C يأخذ الجرّة نفسها.', risk: 'المختارة: علامة واحدة تعمل بالعربي واللاتيني، وتبقى في 16 بكسل.' },
    { n: '02', name: 'نقطتان بحركة واحدة', art: draw(v2, 96), small: draw(v2, 20, { pad: 4 }),
      idea: 'كل نقطتين تُكتبان شرطة كما في الرقعة، والأولى زرقاء.', risk: 'خمس علامات تحت الكلمة وفوقها: مزدحمة، ولا تنتقل إلى اللاتيني.' },
    { n: '03', name: 'الألف مؤشر', art: draw(v3, 96), small: draw(v3, 20, { pad: 4 }),
      idea: 'الألف الأخيرة في مكان مؤشر الكتابة، فنلوّنها.', risk: 'تعود إلى «كلمة + خط أزرق»، وتشبه علامة Codecademy باللاتيني.' },
    { n: '04', name: 'نقطة الفاء', art: draw(v4, 96), small: draw(v4, 20, { pad: 4 }),
      idea: 'نقطة واحدة زرقاء: أول شيء يُصنع.', risk: 'قريبة من فكرة النقطة الملوّنة في المسار A، وتختفي في الصغير.' },
    { n: '05', name: 'نافذة الفاء', art: draw(v5, 96), small: draw(v5, 20, { pad: 4 }),
      idea: 'فراغ الفاء نافذة تظهر فيها النتيجة.', risk: 'صغيرة جدًا، ولا معنى لها في اللاتيني.' },
    { n: '06', name: 'C ومرآتها', art: draw(v6, 96), small: draw(v6, 20, { pad: 4 }),
      idea: 'جسم الكاف الأولى قوس مقلوب من C: حرفان متقابلان يصنعان شكلًا واحدًا.', risk: 'يشبه «cc» في Creative Commons وحرفَي شانيل المتقابلين.' },
    { n: '07', name: 'جرّة تصير شيئًا', art: draw(v7, 90), small: draw(v7, 20, { pad: 4 }),
      idea: 'رمز بلا حروف: جرّة مكتوبة تحت مربع مصنوع.', risk: 'يشبه أيقونة شاشة أو زر إخراج، ولا يحمل الاسم.' },
  ];
  const html = tiles.map((t) => `<div class="tile${t.chosen ? ' chosen' : ''}"><div class="th"><span class="tn lat">${t.n}</span><span class="tname">${t.name}</span>${t.chosen ? '<span class="pick">المختارة</span>' : ''}</div>
<div class="art">${t.art}</div>${t.extra ? `<div class="art2">${t.extra}</div>` : ''}<div class="small"><span class="lat">20 px</span>${t.small}</div><p class="idea">${t.idea}</p><p class="risk">${t.risk}</p></div>`).join('\n');
  const body = head('01', 'الشعار: سبع أفكار لـ«كريتيفيا أكاديمي»', 'الأساس خط Markazi Text التحريري (OFL) مع تعديل مرسوم. الفكرة من المسار B: الكلام يصير شيئًا. الأزرق لون الإشارة الوحيد.')
    + `<div class="grid">${html}<div class="tile why"><p class="k">لماذا 01؟</p><p class="idea">الجرّة حركة قلم واحدة تحسم الحرف، كما تحسم التفصيلة النتيجة في الدرس. هي الشيء الوحيد الأزرق، وهي نفسها في «كريتيفيا» وفي C، فتعمل الأيقونة بلا عربية.</p><p class="risk">الحرفان متقابلان في الفكرة 06، لكننا لم نستعمل الدائرة ولا الحرفين معًا حتى لا نقترب من cc وشانيل.</p></div></div>
<footer><span>كل الأشكال من مسارات حقيقية: Markazi Text وIBM Plex (OFL) مع الجرّة المرسومة. لا تقليد لخط ثمانية ولا لشعارها.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr;gap:12px;flex:1;min-height:0}
.tile{background:${COL.paper};border:1px solid ${COL.rule};border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
.tile.chosen{outline:3px solid ${COL.cobalt};outline-offset:-2px;border-color:${COL.cobalt}}
.th{display:flex;align-items:center;gap:10px}.tn{font-size:12.5px;color:${COL.slate}}.tname{font-size:18px;font-weight:600}
.pick{margin-inline-start:auto;font-size:12.5px;font-weight:600;color:#fff;background:${COL.cobalt};border-radius:6px;padding:2px 8px}
.art{height:110px;display:flex;align-items:center;justify-content:center}
.art2{display:flex;justify-content:center;margin-top:-6px}
.small{display:flex;align-items:center;gap:10px;height:24px;border-top:1px dashed ${COL.rule};padding-top:6px}.small .lat{font-size:11px;color:${COL.slate}}
.idea{font-size:14px;line-height:1.55}.risk{font-size:13px;line-height:1.5;color:${COL.slate}}
.chosen .risk{color:${COL.cobalt};font-weight:600}
.why{background:${COL.mist};border-color:${COL.mist};justify-content:center;gap:10px}
`;
  return page('Creativia: استكشاف الشعار', body, extra);
}

function constructionSVG() {
  const base = arabicWord.base; // from the last arabicWord() call with shaq = true
  const ws = shape(FONT.markazi, 'كريتيفيا', { wght: 620 }); const k = ws[ws.length - 1]; // the initial ك of the word
  // draw the kaf (body) + the original shaq outline + the new stroke, in glyph-local coordinates
  const w = arabicWord(); void w;
  const b = arabicWord.base;
  const segs = parse(k.d);
  const body = emit(segs);
  const orig = `M${n2(b.p24[0])} ${n2(b.p24[1])} L${n2(b.p25[0])} ${n2(b.p25[1])} L${n2(b.p26[0])} ${n2(b.p26[1])} L${n2(b.p27[0])} ${n2(b.p27[1])} Z`;
  const sig = place(w.sig, 1, -b.gx, -b.gy);
  const vb = '-80 -720 640 800';
  const ang = 27, len = 380, x0 = b.p24[0], y0 = b.p24[1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" style="width:100%;height:100%" aria-label="البناء">
<line x1="-80" x2="560" y1="0" y2="0" stroke="${COL.rule}" stroke-width="2"/>
<path d="${body}" fill="${COL.mist}" stroke="${COL.ink}" stroke-width="2.2"/>
<path d="${orig}" fill="none" stroke="${COL.slate}" stroke-width="2.2" stroke-dasharray="9 7"/>
<path d="${sig}" fill="${COL.cobalt}" fill-opacity=".9"/>
<line x1="${n2(x0)}" y1="${n2(y0)}" x2="${n2(x0 + len)}" y2="${n2(y0)}" stroke="${COL.cobalt}" stroke-width="1.6" stroke-dasharray="4 5"/>
<path d="M${n2(x0 + 150)} ${n2(y0)} A150 150 0 0 0 ${n2(x0 + 150 * Math.cos((ang * Math.PI) / 180))} ${n2(y0 - 150 * Math.sin((ang * Math.PI) / 180))}" fill="none" stroke="${COL.cobalt}" stroke-width="1.6"/>
<text x="${n2(x0 + 160)}" y="${n2(y0 - 24)}" font-size="30" fill="${COL.cobalt}" font-family="IBM Plex Sans" direction="ltr">27°</text>
<text x="${n2(b.p26[0] - 40)}" y="${n2(b.p26[1] + 60)}" font-size="26" fill="${COL.slate}" font-family="IBM Plex Sans" direction="ltr">Markazi</text>
<text x="300" y="-660" font-size="26" fill="${COL.cobalt}" font-family="IBM Plex Sans" direction="ltr">×1.22</text>
</svg>`;
}

function board2() {
  const wa = inl(files['creativia-wordmark-ar-light.svg'], 'width:640px;height:auto');
  const wl = inl(files['creativia-wordmark-latin-light.svg'], 'width:440px;height:auto');
  const la1 = inl(files['creativia-lockup-ar-first-light.svg'], 'width:100%;height:auto;max-height:160px');
  const la2 = inl(files['creativia-lockup-latin-first-dark.svg'], 'width:100%;height:auto;max-height:160px');
  const alt = inl(files['creativia-wordmark-ar-alt-order-light.svg'], 'width:330px;height:auto');
  const icL = inl(files['creativia-icon-light.svg'], 'width:120px;height:120px');
  const icD = inl(files['creativia-icon-dark.svg'], 'width:120px;height:120px');
  const fvL = inl(files['creativia-favicon-light.svg'], 'width:48px;height:48px');
  const fvD = inl(files['creativia-favicon-dark.svg'], 'width:48px;height:48px');
  const body = head('02', 'الشعار المختار: الجرّة الأولى', 'جرّة واحدة بالأزرق: مشق الكاف في «كريتيفيا»، وطرف الحرف C في Creativia. هي الحركة التي تحسم الحرف، كما تحسم التفصيلة النتيجة.')
    + `<div class="g2">
<div class="col">
  <div class="card hero"><p class="k">العربي: «كريتيفيا» كلمة رئيسية، و«أكاديمي» كلمة ثانوية</p><div class="hw">${wa}</div>
  <div class="notes"><div><b>الأساس</b><p>Markazi Text بوزن 620، خط نسخ تحريري هادئ (OFL).</p></div><div><b>المرسوم</b><p>مشق الكاف أطول بنسبة 22% وبزاوية 27°، ينفصل عن الجسم بقطع نظيف.</p></div><div><b>الثانوية</b><p>«أكاديمي» بخط IBM Plex Sans Arabic، خط الواجهة نفسه.</p></div></div></div>
  <div class="row2">
    <div class="card"><p class="k">اللاتيني وحده: علامة كاملة</p><div class="cen">${wl}</div><p class="sn">Creativia بـ Markazi Text اللاتيني (من عائلة الخط العربي نفسها)، وACADEMY بـ IBM Plex Sans بحروف كبيرة متباعدة.</p></div>
    <div class="card cons"><p class="k">البناء: المشق الأصلي (منقّط) والجرّة الجديدة</p><div class="cw">${constructionSVG()}</div></div>
  </div>
</div>
<div class="col">
  <div class="row2b">
    <div class="card"><p class="k">ثنائي اللغة: العربي أولًا</p><div class="cen">${la1}</div></div>
    <div class="card dark"><p class="k">ثنائي اللغة: اللاتيني أولًا، داكن</p><div class="cen">${la2}</div></div>
  </div>
  <div class="card"><p class="k">ترتيب بديل بالعربي: «أكاديمية كريتيفيا»</p><div class="cen">${alt}</div></div>
  <div class="card icons"><p class="k">الأيقونة: C والجرّة، تعمل بلا عربية</p><div class="ir">${icL}${icD}<div class="fv">${fvL}${fvD}<span>للمتصفح</span></div>
  <p class="in">للقارئ اللاتيني: C. للقارئ العربي: مشق الكاف نفسه بالأزرق. ليست مؤشر كتابة، ولا دائرة، ولا حرفين.</p></div></div>
</div></div>
<footer><span>الملفات في <bdi class="lat">brand/selected/logo/svg/</bdi> و<bdi class="lat">png/</bdi>. مسارات الخطوط من OFL، ونص الترخيص بجانبها.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.g2{display:grid;grid-template-columns:820px minmax(0,1fr);gap:14px;flex:1;min-height:0}.g2>*,.row2>*,.row2b>*{min-width:0}
.col{display:flex;flex-direction:column;gap:12px;min-height:0}
.hero{flex:1;display:flex;flex-direction:column}.hw{flex:1;display:flex;align-items:center;justify-content:center}
.notes{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;border-top:1px solid ${COL.rule};padding-top:10px}
.notes b{font-size:14.5px}.notes p{font-size:13.5px;line-height:1.55;color:${COL.slate};margin-top:2px}
.row2{display:grid;grid-template-columns:1fr 290px;gap:12px;height:300px}
.row2b{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.cen{display:flex;justify-content:center;align-items:center;padding:8px 0}
.sn{font-size:13px;line-height:1.55;color:${COL.slate};margin-top:6px}
.cons{display:flex;flex-direction:column}.cw{flex:1;min-height:0}
.icons{flex:1}.ir{display:flex;align-items:center;gap:18px}
.fv{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;color:${COL.slate}}
.in{font-size:13.5px;line-height:1.6;color:${COL.slate};flex:1}
`;
  return page('Creativia: الشعار المختار', body, extra);
}

function board3() {
  const sizes = [32, 24, 20, 16];
  const rows = sizes.map((s) => `<tr><td class="lat">${s} px</td>
<td>${inl(files['creativia-word-ar-light.svg'], `height:${s}px;width:auto`)}</td>
<td>${inl(files['creativia-word-latin-light.svg'], `height:${s}px;width:auto`)}</td>
<td>${inl(files['creativia-icon-light.svg'], `width:${s}px;height:${s}px`)}</td>
<td>${inl(files['creativia-favicon-light.svg'], `width:${s}px;height:${s}px`)}</td>
<td class="dk">${inl(files['creativia-favicon-dark.svg'], `width:${s}px;height:${s}px`)}</td></tr>`).join('');
  const zoom = `<div class="zoom">${[16, 20].map((s) => `<figure><img src="../png/test/favicon-light-${s}.png" style="width:${s * 4}px;height:${s * 4}px"><figcaption class="lat">favicon ${s} ×4</figcaption></figure>`).join('')}
<figure><img src="../png/test/word-ar-light-20.png" style="width:177px;height:60px"><figcaption class="lat">عربي 20 ×3</figcaption></figure></div>`;
  // clear space: unit = the height of the drawn stroke's bounding box (the Cobalt stroke)
  const sB = bb(AR.sig); const u = Math.round(sB.h);
  const W = bb(AR.ink, AR.sig);
  const vx = W.x0 - u - 30, vy = W.y0 - u - 30, vw = W.w + 2 * u + 60, vh = W.h + 2 * u + 60;
  const clear = `<svg viewBox="${n2(vx)} ${n2(vy)} ${n2(vw)} ${n2(vh)}" style="width:100%;height:100%"><rect x="${n2(W.x0 - u)}" y="${n2(W.y0 - u)}" width="${n2(W.w + 2 * u)}" height="${n2(W.h + 2 * u)}" fill="none" stroke="${COL.cobalt}" stroke-width="2" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/><rect x="${n2(W.x0)}" y="${n2(W.y0)}" width="${n2(W.w)}" height="${n2(W.h)}" fill="none" stroke="${COL.rule}" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x="${n2(W.x1)}" y="${n2(W.y0 - u)}" width="${u}" height="${u}" fill="${COL.cobalt}" opacity=".12"/><rect x="${n2(W.x0 - u)}" y="${n2(W.y1)}" width="${u}" height="${u}" fill="${COL.cobalt}" opacity=".12"/><path fill="${COL.ink}" d="${AR.ink}"/><path fill="${COL.cobalt}" d="${AR.sig}"/></svg>`;
  const m = (art, txt) => `<div class="mu"><div class="ma">${art}<svg class="x" viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="#B3261E" stroke-width="2.4" stroke-linecap="round"/></svg></div><p>${txt}</p></div>`;
  const base = [{ d: AR.ink }, { d: AR.sig, fill: 'sig' }];
  const misuse = [
    m(draw(base, 40, { sig: '#E0A100' }), 'لا تغيّر لون الجرّة.'),
    m(draw([{ d: PL }], 40), 'لا تكتب الاسم بالخط الجاهز بلا الجرّة.'),
    m(draw(base, 40, { style: 'transform:scaleX(1.35)' }), 'لا تمدّ ولا تضغط.'),
    m(draw([{ d: AR.ink }, { d: place(AR.sig, 1, 0, -90), fill: 'sig' }], 40), 'لا تفصل الجرّة عن الحرف.'),
    m(draw(base, 40, { fg: COL.ink }).replace('style="height:40px;', 'style="height:40px;background:#2251D1;padding:4px;border-radius:6px;'), 'لا تضعه على الأزرق.'),
    m(draw(base, 40, { style: 'filter:drop-shadow(0 3px 2px rgba(0,0,0,.4))' }), 'لا ظلال ولا تدرج ولا لمعان.'),
  ].join('');
  const sw = (hex, name, role) => `<div class="sw"><span class="chip" style="background:${hex};border:1px solid ${COL.rule}"></span><div><b class="lat">${name} ${hex}</b><p>${role}</p></div></div>`;
  const look = [
    ['Codecademy', 'C وبجانبه خط قائم يشبه المؤشر', 'لا خط قائم ولا مؤشر؛ الجرّة مائلة وملتصقة بالحرف'],
    ['Creative Commons', 'cc داخل دائرة', 'C واحدة بلا دائرة'],
    ['Coursera', 'كلمة زرقاء', 'الأزرق على جرّة واحدة فقط، والكلمة بالحبر'],
    ['Adobe Creative Cloud', 'Cc على أحمر', 'لا مربع ملوّن ولا حرفين'],
    ['Ć (حرف لاتيني)', 'C عليها علامة منفصلة', 'الجرّة متصلة بطرف الحرف؛ قاعدة: لا تُفصل'],
  ].map((r) => `<tr><td class="lat">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
  const body = head('03', 'المقاسات والقواعد', 'اختبار بالبكسل الحقيقي، المسافة الحرة، الألوان، الاستعمال الخاطئ، والتشابه مع علامات عالمية.')
    + `<div class="g3">
<div class="card size"><p class="k">أصغر حجم: بالبكسل الحقيقي (الصف = الارتفاع)</p>
<table><thead><tr><th></th><th>عربي</th><th>لاتيني</th><th>الأيقونة</th><th>المتصفح</th><th class="dk">داكن</th></tr></thead><tbody>${rows}</tbody></table>
${zoom}
<p class="verdict"><b>النتيجة:</b> أيقونة المتصفح تبقى C بجرّة زرقاء في 16 بكسل. الأيقونة العادية من 24 بكسل. الكلمة العربية تُقرأ من 20 بكسل، واللاتينية من 16. أقل حجم مقترح للكلمتين: 24 بكسل.</p></div>
<div class="mid">
  <div class="card clear"><p class="k">المسافة الحرة = ارتفاع الجرّة من كل جهة</p><div class="cv">${clear}</div></div>
  <div class="card colors"><p class="k">الألوان: الأزرق للجرّة وحدها</p>${sw(COL.ink, 'Ink', 'الحروف على الفاتح')}${sw(COL.porcelain, 'Porcelain', 'الخلفية، والحروف على الداكن')}${sw(COL.cobalt, 'Cobalt', 'الجرّة على الفاتح')}${sw(COL.cobaltStage, 'Cobalt on stage', 'الجرّة على الداكن')}${sw(COL.stage, 'Stage', 'خلفية النسخة الداكنة')}<p class="cn">نسخة بلون واحد (حبر فقط) للطباعة بلون واحد.</p></div>
</div>
<div class="side">
  <div class="card mis"><p class="k">استعمال خاطئ</p><div class="mg">${misuse}</div></div>
  <div class="card look"><p class="k">تشابه محتمل مع علامات عالمية (مقارنة بصرية، ليست فحصًا قانونيًا)</p><table><thead><tr><th>العلامة</th><th>شكلها</th><th>الفرق عندنا</th></tr></thead><tbody>${look}</tbody></table>
  <p class="sn">بحثان على الويب (2026-12-08) لم يجدا «Creativia Academy». الأقرب: Creativ Academy وCreative Academy وCreatio Academy.</p></div>
</div></div>
<footer><span>العرض الحقيقي: Chromium بدقة 2× ثم تصغير. التكبير ×4 من صور بدقة 1×.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.g3{display:grid;grid-template-columns:520px 430px 1fr;gap:12px;flex:1;min-height:0}
.size table{border-collapse:collapse;width:100%}.size th{font-size:12px;font-weight:600;color:${COL.slate};text-align:center;padding:4px}
.size td{padding:8px 5px;border-top:1px solid ${COL.mist};text-align:center;vertical-align:middle}.size td.lat{font-size:12px;color:${COL.slate};text-align:start}
.size td svg{display:inline-block;vertical-align:middle}.size .dk{background:${COL.stage}}.size th.dk{color:#A3ABB6}
.zoom{display:flex;gap:14px;align-items:flex-end;margin-top:12px;padding-top:10px;border-top:1px dashed ${COL.rule}}
.zoom figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:4px}.zoom img{image-rendering:pixelated;border:1px solid ${COL.rule}}.zoom figcaption{font-size:11px;color:${COL.slate}}
.verdict{font-size:14px;line-height:1.6;margin-top:10px}
.mid,.side{display:flex;flex-direction:column;gap:12px;min-height:0}
.clear{height:300px;display:flex;flex-direction:column}.cv{flex:1;min-height:0}
.colors{flex:1}.sw{display:flex;gap:12px;align-items:center;margin:5px 0}.chip{width:34px;height:34px;border-radius:8px;flex:none}
.sw b{font-size:13px}.sw p{font-size:12.5px;color:${COL.slate}}.cn{font-size:12.5px;color:${COL.slate};margin-top:6px}
.mg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.mu{display:flex;flex-direction:column;gap:5px}
.ma{height:62px;border:1px solid ${COL.mist};border-radius:10px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:${COL.porcelain}}
.x{position:absolute;top:5px;left:5px;width:16px;height:16px}.mu p{font-size:12px;line-height:1.45;color:${COL.slate}}
.look{flex:1}.look table{border-collapse:collapse;width:100%;font-size:12.5px}.look th{text-align:start;color:${COL.slate};font-weight:600;padding:3px 6px}
.look td{border-top:1px solid ${COL.mist};padding:5px 6px;line-height:1.4}.look td.lat{font-weight:600}
.sn{font-size:12.5px;line-height:1.5;color:${COL.slate};margin-top:6px}
`;
  return page('Creativia: المقاسات والقواعد', body, extra);
}

fs.writeFileSync(path.join(BOARDS, 'logo-01-exploration.html'), board1());
fs.writeFileSync(path.join(BOARDS, 'logo-02-final.html'), board2());
fs.writeFileSync(path.join(BOARDS, 'logo-03-sizes-and-rules.html'), board3());
fs.writeFileSync(path.join(SVG, 'creativia-construction.svg'), constructionSVG().replace('style="width:100%;height:100%" ', 'width="640" height="800" '));
console.log('svg files:', Object.keys(files).length + 1);
