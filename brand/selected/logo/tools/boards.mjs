// Board pages (1600×1000 CSS px) for the «يصير» logo. Called by build.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { yseer, yaInitial, sawwi, BASE } from './letters.mjs';
import { C, files, sketch, groupPaths, groupBox, inl, n2, fc } from './assets.mjs';
import { bbox } from './geom.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const BOARDS = path.join(here, '..', 'boards');

const CSS = `
@font-face{font-family:"Readex Pro";src:url("../../../assets/fonts/readexpro/ReadexPro%5BHEXP,wght%5D.ttf") format("truetype");font-weight:160 700;font-display:block}
@font-face{font-family:"JetBrains Mono";src:url("../../../assets/fonts/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf") format("truetype");font-weight:100 800;font-display:block}
html,body{margin:0;background:${C.porcelain}}
body{width:1600px;height:1000px;overflow:hidden;color:${C.ink};font-family:"Readex Pro",sans-serif}
.board{box-sizing:border-box;width:1600px;height:1000px;padding:40px 56px 30px;display:flex;flex-direction:column;gap:16px}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.5px solid ${C.ink};padding-bottom:12px}
h1{font-size:38px;font-weight:700;margin:0;line-height:1.2}
.sub{font-size:17px;color:${C.slate};margin:6px 0 0;line-height:1.5}
.meta{font:500 14px "JetBrains Mono",monospace;color:${C.slate};direction:ltr;white-space:nowrap}
.card{background:${C.paper};border:1px solid ${C.rule};border-radius:16px;padding:16px 18px;box-sizing:border-box;position:relative}
.dark{background:${C.stage};border-color:${C.stage};color:${C.porcelain}}
.k{font-size:14px;color:${C.slate};font-weight:500;margin:0 0 8px}
.dark .k{color:#A3ABB6}
p{margin:0}
.mono{font-family:"JetBrains Mono",monospace;direction:ltr;unicode-bidi:isolate}
footer{margin-top:auto;display:flex;justify-content:space-between;font-size:13px;color:${C.slate}}
`;
const page = (title, body, extra = '') => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}${extra}</style></head><body><div class="board">${body}</div></body></html>\n`;
const head = (n, h, sub) => `<header><div><h1>${h}</h1><p class="sub">${sub}</p></div><div class="meta">يصير Yseer &nbsp; LOGO ${n} / 03</div></header>`;

// ------------------------------------------------------------------ board 1: exploration
function board1() {
  const W = yseer();
  const a = W.anchors, p = W.p;
  const tiles = [];
  // 0 before
  tiles.push({ n: '00', name: 'قبل: خط جاهز ومؤشر', art: `<img src="../../../routes/b/src/logo/yseer-wordmark-light.svg" style="height:84px" alt="">`, small: `<img src="../../../routes/b/src/logo/yseer-wordmark-light.svg" style="height:20px" alt="">`,
    idea: 'Readex Pro كما هو، وبعده مؤشر أزرق.', risk: 'حكم المراجعتين: عام، والأيقونة «ي|» تشبه أي مؤشر كتابة.', before: true });
  // 1 chosen
  tiles.push({ n: '01', name: 'النقطتان شرطة', chosen: true, g: W, opt: {},
    idea: 'نقطتا الياء تُكتبان شرطة واحدة كما في الرقعة. الشرطة الأولى زرقاء: المؤشر استلقى وصار نقطتين.',
    risk: 'المختارة: تُقرأ فورًا، وتبقى واضحة في 16 بكسل، ولا تأتي إلا من العربية.' });
  // 2 caret = tooth
  tiles.push({ n: '02', name: 'المؤشر سنّ الياء', g: W, opt: { dots: 'pair', over: `<rect x="${-p.V}" y="-300" width="${p.V}" height="262" rx="6" fill="${C.cobalt}"/>`, extraBox: { x0: -p.V, y0: -300, x1: 0, y1: 0 } },
    idea: 'السنّ الأول هو المؤشر نفسه: أطول وأزرق.', risk: 'حين يطول يُقرأ «لـ»، ويبقى مؤشرًا مألوفًا.' });
  // 3 ر → connector
  const Wn = yseer({ noTail: true }); const xo = Wn.anchors.xo;
  const conn = `<path d="M${xo + 44} ${-p.Hb / 2} H${xo - 6} a44 44 0 0 0 -44 44 V96 a40 40 0 0 1 -40 40 H${xo - 210}" fill="none" stroke="${C.cobalt}" stroke-width="26"/><rect x="${xo - 276}" y="106" width="60" height="60" rx="8" fill="${C.cobalt}"/>`;
  tiles.push({ n: '03', name: 'الراء تمدّ الخط', g: Wn, opt: { dots: 'pair', over: conn, extraBox: { x0: xo - 280, y0: -214, x1: 0, y1: 170 } },
    idea: 'ذيل الراء ينعطف ويصير خط الربط إلى الشيء المصنوع.', risk: 'يشبه مخطط دوائر، وتضعف الراء دون الخط الأزرق.' });
  // 4 ص counter = stage
  const cx0 = a.xLL + p.V + 14, cx1 = a.xLR - p.V - 14, cy0 = -p.T + p.Ht + 14, cy1 = -p.Hb - 14;
  tiles.push({ n: '04', name: 'بطن الصاد مسرح', g: W, opt: { dots: 'pair', over: `<rect x="${cx0}" y="${cy0}" width="${cx1 - cx0}" height="${cy1 - cy0}" rx="26" fill="${C.cobalt}"/>` },
    idea: 'فراغ الصاد شاشة صغيرة يظهر فيها الشيء.', risk: 'يشبه بطارية أو شاشة، ويختفي الفراغ تحت 24 بكسل.' });
  // 5 kashida
  const Wk = yseer({ K1: 330 }); const ak = Wk.anchors;
  tiles.push({ n: '05', name: 'الكشيدة زمن الصنع', g: Wk, opt: { dots: 'pair', over: `<rect x="${ak.x2R + 34}" y="${-p.Hb}" width="${ak.xsL - ak.x2R - 68}" height="${p.Hb}" fill="${C.cobalt}"/>` },
    idea: 'الكشيدة الممدودة هي الوقت بين الكلام والنتيجة.', risk: 'تشبه شريط تحميل، والكلمة تطول كثيرًا.' });
  // 6 weight progression
  const Ww = yseer({ V: 48, V1: 26, Vs: 44, V2: 66, Ht: 42, hA: 26, hB: 46, hC: 68, wt: 88, Rb: 46, Rr: 130 });
  tiles.push({ n: '06', name: 'يثقل حتى يصير', g: Ww, opt: { dots: 'pair' },
    idea: 'يبدأ الخط رفيعًا كالكتابة، وينتهي ثقيلًا كالشيء.', risk: 'يبدو خطأ في الوزن، ويضعف أوله في الأحجام الصغيرة.' });
  // 7 three teeth = three parts
  const teeth = [[a.x1L, 0, p.T1, C.mint], [a.xsL, a.xsR, p.Ts, C.sky], [a.x2L, a.x2R, p.T2, C.sand]];
  const tints = teeth.map(([l, r, h, col]) => `<rect x="${l - 18}" y="${-h - 18}" width="${r - l + 36}" height="${h + 18 - p.Hb + 8}" rx="10" fill="${col}"/>`).join('');
  tiles.push({ n: '07', name: 'ثلاثة أسنان، ثلاثة أجزاء', g: W, opt: { dots: 'pair', under: tints },
    idea: 'أسنان «يصير» الثلاثة بألوان الجملة: ماذا، لمن، الأسلوب.', risk: 'ثلاثة ألوان في الشعار، والأزرق يفقد دوره.' });

  const tileHTML = tiles.map((t) => {
    const art = t.before ? t.art : sketch(t.g, { ...t.opt, h: 92 });
    const small = t.before ? t.small : sketch(t.g, { ...t.opt, h: 20, pad: 6 });
    return `<div class="tile${t.chosen ? ' chosen' : ''}"><div class="th"><span class="tn mono">${t.n}</span><span class="tname">${t.name}</span>${t.chosen ? '<span class="pick">المختارة</span>' : ''}</div>
<div class="art">${art}</div><div class="small"><span class="mono">20 px</span>${small}</div><p class="idea">${t.idea}</p><p class="risk">${t.risk}</p></div>`;
  }).join('\n');

  // rasm strip
  const rasm = sketch(W, { dots: 'none', h: 46, pad: 8 });
  const full = sketch(W, { h: 46, pad: 8 });
  const body = head('01', 'الشعار: سبع أفكار من حروف «يصير»', 'كل فكرة تبدأ من بنية الحرف العربي ومعنى الاسم: الكلام يصير شيئًا. لا روبوت ولا دماغ ولا نجمة. الأزرق لون الإشارة الوحيد.')
    + `<div class="grid">${tileHTML}</div>
<div class="why card"><div class="rs">${rasm}<span class="arr">بلا نقاط تحتمل: نصير، بصير، تصير، يصبر، يضير</span></div>
<div class="rs">${full}<span class="arr">بالنقاط تصير كلمة واحدة</span></div>
<p class="wtxt"><b>لماذا 01؟</b> النقاط هي التفاصيل التي تحسم المعنى، وهذا درس المدرسة نفسه: سطر بلا «لمن» و«الأسلوب» يحتمل نتائج كثيرة. والمؤشر لم يعد علامة بجانب الكلمة، بل صار جزءًا من حرف فيها.</p></div>
<footer><span>رسم مبني بالكامل: خطوط مستقيمة وأقواس دائرية وزاوية قلم واحدة. لم يُنسخ شكل من خط جاهز.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex:1;min-height:0}
.tile{background:${C.paper};border:1px solid ${C.rule};border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:6px;min-height:0}
.tile.chosen{outline:3px solid ${C.cobalt};outline-offset:-2px;border-color:${C.cobalt}}
.th{display:flex;align-items:center;gap:10px}
.tn{font-size:13px;color:${C.slate}}
.tname{font-size:18px;font-weight:600}
.pick{margin-inline-start:auto;font-size:13px;font-weight:600;color:${C.paper};background:${C.cobalt};border-radius:6px;padding:2px 8px}
.art{height:104px;display:flex;align-items:center;justify-content:center}
.small{display:flex;align-items:center;gap:10px;height:24px;border-top:1px dashed ${C.rule};padding-top:6px}
.small .mono{font-size:11px;color:${C.slate}}
.idea{font-size:14.5px;line-height:1.5}
.risk{font-size:13.5px;line-height:1.45;color:${C.slate}}
.chosen .risk{color:${C.cobalt};font-weight:500}
.why{display:flex;align-items:center;gap:26px;padding:12px 20px}
.rs{display:flex;align-items:center;gap:12px;white-space:nowrap}
.arr{font-size:14px;color:${C.slate}}
.wtxt{font-size:14.5px;line-height:1.55;flex:1}
`;
  return page('يصير: استكشاف الشعار', body, extra);
}

// ------------------------------------------------------------------ board 2: final + construction
function constructionSVG() {
  const g = yseer(); const p = g.p, a = g.anchors; const b = groupBox(g);
  const P = groupPaths(g);
  const padL = 150, padR = 40, padT = 70, padB = 60;
  const x0 = b.x0 - padL, y0 = b.y0 - padT, w = b.w + padL + padR, h = b.h + padT + padB;
  const fs_ = 17;
  const hl = (y, label, col = C.slate, dash = '6 6') => `<line x1="${x0 + 8}" x2="${b.x1 + 30}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="1.4" stroke-dasharray="${dash}" vector-effect="non-scaling-stroke"/><text x="${x0 + 10}" y="${y - 6}" font-size="${fs_}" fill="${col}" font-family="JetBrains Mono" direction="ltr">${label}</text>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(x0)} ${n2(y0)} ${n2(w)} ${n2(h)}" style="width:100%;height:100%" aria-label="رسم البناء">`;
  // module squares on the stems
  s += `<path fill="${C.mist}" d="${[P.main, ...P.dashes].join(' ')}"/>`;
  s += hl(0, 'baseline 0') + hl(-p.Hb, 'kashida 56') + hl(-p.T, 'ص 188') + hl(-p.T2, 'ي 200', C.slate, '2 6') + hl(-p.T1, 'يـ 214') + hl(p.Dgap, 'dash 44', C.cobalt, '2 5') + hl(p.Dd, 'ر −118');
  // stems
  for (const x of [a.xR, a.x1L, a.xsR, a.xsL, a.x2R, a.x2L]) s += `<line x1="${x}" x2="${x}" y1="${-p.T1 - 40}" y2="${p.Dd + 20}" stroke="${C.rule}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  // fillet circles (large ones)
  const all = [fc(g.outer, { clockwise: true }), fc(g.counter, { clockwise: false })];
  for (const r of all) for (const q of r.fillets) if (q.r >= 30) s += `<circle cx="${n2(q.c[0])}" cy="${n2(q.c[1])}" r="${n2(q.r)}" fill="none" stroke="${C.lwho}" stroke-width="1.2" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><circle cx="${n2(q.c[0])}" cy="${n2(q.c[1])}" r="3.5" fill="${C.lwho}"/>`;
  s += `<path fill="none" stroke="${C.ink}" stroke-width="1.6" vector-effect="non-scaling-stroke" d="${P.main}"/>`;
  s += `<path fill="none" stroke="${C.cobalt}" stroke-width="1.6" vector-effect="non-scaling-stroke" d="${P.dashes[0]}"/><path fill="none" stroke="${C.ink}" stroke-width="1.6" vector-effect="non-scaling-stroke" d="${P.dashes[1]}"/>`;
  // pen angle at the first tooth
  const ang = (12 * Math.PI) / 180;
  s += `<line x1="${-p.V - 70}" y1="${-p.T1 + p.V * Math.tan(ang) + 70 * Math.tan(ang)}" x2="${50}" y2="${-p.T1 - 50 * Math.tan(ang)}" stroke="${C.cobalt}" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`;
  s += `<text x="${-p.V - 76}" y="${-p.T1 - 22}" font-size="${fs_}" fill="${C.cobalt}" font-family="JetBrains Mono" text-anchor="end" direction="ltr">12°</text>`;
  // module V square
  s += `<rect x="${a.x2L}" y="${-p.T2 - 70}" width="${p.V}" height="${p.V}" fill="none" stroke="${C.ink}" stroke-width="1.2" vector-effect="non-scaling-stroke"/><text x="${a.x2L + p.V / 2}" y="${-p.T2 - 80}" font-size="${fs_}" text-anchor="middle" fill="${C.ink}" font-family="JetBrains Mono" direction="ltr">V=60</text>`;
  return s + '</svg>';
}

function board2() {
  const W = yseer();
  const hero = inl(files['yseer-wordmark-light.svg'], 'style="width:600px;height:auto"');
  const rasm = sketch(W, { dots: 'none', h: 64, pad: 8 });
  const full = sketch(W, { h: 64, pad: 8 });
  const lockL = inl(files['yseer-lockup-light.svg'], 'style="height:122px;width:auto"');
  const lockD = inl(files['yseer-lockup-dark.svg'], 'style="height:122px;width:auto"');
  const rowL = inl(files['yseer-lockup-row-light.svg'], 'style="height:40px;width:auto"');
  const icL = inl(files['yseer-icon-light.svg'], 'style="width:132px;height:132px"');
  const icD = inl(files['yseer-icon-dark.svg'], 'style="width:132px;height:132px"');
  const fvL = inl(files['yseer-favicon-light.svg'], 'style="width:56px;height:56px"');
  const fvD = inl(files['yseer-favicon-dark.svg'], 'style="width:56px;height:56px"');
  const body = head('02', 'الشعار المختار: النقطتان شرطة', 'حروف مرسومة لـ«يصير»: سنّ وقوس وزاوية قلم واحدة. المؤشر استلقى تحت الياء الأولى وصار نقطتيها.')
    + `<div class="g2">
<div class="col">
  <div class="card hero"><p class="k">الكلمة (عربي)، فاتح</p><div class="hw">${hero}</div>
    <div class="notes"><div><b>الشرطة</b><p>نقطتا الياء بحركة قلم واحدة، كما تُكتب في الرقعة. الأولى بالأزرق، والثانية بلون الحبر.</p></div>
    <div><b>الزاوية</b><p>زاوية واحدة (12°) تقطع رؤوس الأسنان وتميل بها الشرطة.</p></div>
    <div><b>الصاد</b><p>كتف دائري من اليمين وجدار قائم من اليسار، فيبقى الفراغ واضحًا في الصغير.</p></div></div></div>
  <div class="card story"><p class="k">الفكرة في سطر: النقاط تحسم الكلمة، والتفاصيل تحسم النتيجة</p>
    <div class="st"><div class="sx">${rasm}<span>«ىصىر» بلا نقاط</span></div><div class="ar">←</div><div class="sx"><span class="rd">نصير؟ بصير؟ تصير؟ يصبر؟ يضير؟</span><span>خمس قراءات على الأقل</span></div><div class="ar">←</div><div class="sx">${full}<span>بالنقطتين: «يصير»</span></div></div>
    <p class="sn">في الدرس: سطرك بلا «لمن» مثل كلمة بلا نقاط، يحتمل أشياء كثيرة. أضف التفصيلة، فتصير النتيجة ما تقصده، وتعرف ليش صار.</p></div>
</div>
<div class="col">
  <div class="card cons"><p class="k">رسم البناء: خط القاعدة، الارتفاعات، الأقواس، الزاوية</p><div class="cw">${constructionSVG()}</div></div>
  <div class="row2">
    <div class="card lk"><p class="k">عربي ولاتيني</p>${lockL}<div class="rowl">${rowL}</div></div>
    <div class="card lk dark"><p class="k">على المسرح</p>${lockD}</div>
  </div>
  <div class="card icons"><p class="k">أيقونة التطبيق وأيقونة المتصفح، فاتح وداكن</p><div class="ir">${icL}${icD}<div class="fv">${fvL}${fvD}<span>للمتصفح: أثقل وأقرب</span></div>
  <p class="in">«يـ» أول حرف في الاسم، وتحته الشرطة الزرقاء. ليست مؤشرًا بجانب حرف: هي نقطتا الحرف نفسه.</p></div></div>
</div></div>
<footer><span>الملفات: <span class="mono">brand/selected/logo/svg/</span> و<span class="mono">png/</span>. «Yseer» من Readex Pro (OFL) محوّل إلى مسارات.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.g2{display:grid;grid-template-columns:760px 1fr;gap:16px;flex:1;min-height:0}
.col{display:flex;flex-direction:column;gap:14px;min-height:0}
.hero{flex:1;display:flex;flex-direction:column}
.hw{flex:1;display:flex;align-items:center;justify-content:center;padding:10px 0}
.notes{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;border-top:1px solid ${C.rule};padding-top:12px}
.notes b{font-size:15px}.notes p{font-size:14px;line-height:1.55;color:${C.slate};margin-top:3px}
.story .st{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 10px}
.sx{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:${C.slate}}
.rd{font-size:17px;color:${C.ink};font-weight:500}
.ar{font-size:22px;color:${C.slate}}
.sn{font-size:15px;line-height:1.6}
.cons{height:340px;display:flex;flex-direction:column}
.cw{flex:1;min-height:0}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.lk{height:220px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start}
.lk .k{align-self:flex-start}
.rowl{margin-top:16px;border-top:1px dashed ${C.rule};padding-top:12px;width:100%;display:flex;justify-content:center}
.icons{flex:1}
.ir{display:flex;align-items:center;gap:22px}
.fv{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12.5px;color:${C.slate}}
.fv svg{display:block}
.in{font-size:14px;line-height:1.6;color:${C.slate};flex:1}
`;
  return page('يصير: الشعار المختار', body, extra);
}

// ------------------------------------------------------------------ board 3: sizes and rules
function board3() {
  const sizes = [32, 24, 20, 16];
  const W = yseer(); const b = groupBox(W);
  const rows = sizes.map((s) => `<tr><td class="mono">${s} px</td>
<td>${inl(files['yseer-wordmark-light.svg'], `style="height:${s}px;width:auto"`)}</td>
<td>${inl(files['yseer-icon-light.svg'], `style="width:${s}px;height:${s}px"`)}</td>
<td>${inl(files['yseer-favicon-light.svg'], `style="width:${s}px;height:${s}px"`)}</td>
<td class="dk">${inl(files['yseer-favicon-dark.svg'], `style="width:${s}px;height:${s}px"`)}</td>
<td class="dk">${inl(files['yseer-wordmark-dark.svg'], `style="height:${s}px;width:auto"`)}</td></tr>`).join('');
  const zoom = `<div class="zoom">${[16, 20].map((s) => `<figure><img src="../png/test/favicon-light-${s}.png" style="width:${s * 4}px;height:${s * 4}px"><figcaption class="mono">${s}px ×4</figcaption></figure>`).join('')}
<figure><img src="../png/test/icon-light-16.png" style="width:64px;height:64px"><figcaption class="mono">icon 16 ×4</figcaption></figure>
<figure><img src="../png/test/wordmark-light-16.png" style="height:64px;width:auto"><figcaption class="mono">word 16 ×4</figcaption></figure></div>`;

  // clear space: unit = dash length (Dw = 120 u)
  const u = W.p.Dw; const pad = u;
  const P = groupPaths(W);
  const vx = b.x0 - pad - 30, vy = b.y0 - pad - 30, vw = b.w + 2 * pad + 60, vh = b.h + 2 * pad + 60;
  const dashBox = (x, y) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" fill="${C.cobalt}" opacity=".10"/><line x1="${x}" x2="${x + u}" y1="${y + u / 2}" y2="${y + u / 2}" stroke="${C.cobalt}" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`;
  const clear = `<svg viewBox="${vx} ${vy} ${vw} ${vh}" style="width:100%;height:100%"><rect x="${b.x0 - pad}" y="${b.y0 - pad}" width="${b.w + 2 * pad}" height="${b.h + 2 * pad}" fill="none" stroke="${C.cobalt}" stroke-width="1.4" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/><rect x="${b.x0}" y="${b.y0}" width="${b.w}" height="${b.h}" fill="none" stroke="${C.rule}" stroke-width="1" vector-effect="non-scaling-stroke"/>${dashBox(b.x1, b.y0 - pad)}${dashBox(b.x0 - pad, b.y1)}<path fill="${C.ink}" d="${P.main}"/><path fill="${C.cobalt}" d="${P.dashes[0]}"/><path fill="${C.ink}" d="${P.dashes[1]}"/></svg>`;

  // misuse
  const m = (art, txt) => `<div class="mu"><div class="ma">${art}<svg class="x" viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="#B3261E" stroke-width="2.4" stroke-linecap="round"/></svg></div><p>${txt}</p></div>`;
  const wm = (st = '', o = {}) => `<div style="${st}">${sketch(W, { h: 44, pad: 6, ...o })}</div>`;
  const misuse = [
    m(wm('', { sig: '#E0A100' }), 'لا تغيّر لون الشرطة. الأزرق وحده لون الإشارة.'),
    m(wm('', { dots: 'pair' }), 'لا تعِد النقطتين ولا المؤشر القديم بدل الشرطة.'),
    m(wm('transform:scaleX(1.35)'), 'لا تمدّ الكلمة ولا تضغطها.'),
    m(`<span style="font:700 34px 'Readex Pro';line-height:1">يصير<span style="color:${C.cobalt}">|</span></span>`, 'لا تكتب الاسم بخط جاهز. استعمل الملف المرسوم.'),
    m(wm('', { fg: C.ink, sig: C.cobalt, over: '' }).replace('<div style="">', `<div style="background:#2251D1;padding:4px 8px;border-radius:6px">`), 'لا تضعه على الأزرق ولا على صورة مزدحمة.'),
    m(wm('filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))'), 'لا ظلال ولا تدرج ولا لمعان ولا نجوم.'),
  ].join('');

  // swap test
  const swapL = inl(files['swap-sawwi-light.svg'], 'style="height:108px;width:auto"');
  const swapW = inl(files['yseer-wordmark-light.svg'], 'style="height:76px;width:auto"');

  const sw = (hex, name, role, dark) => `<div class="sw"><span class="chip" style="background:${hex};${dark ? '' : `border:1px solid ${C.rule}`}"></span><div><b>${name}</b> <span class="mono">${hex}</span><p>${role}</p></div></div>`;
  const body = head('03', 'المقاسات والقواعد', 'اختبار بالحجم الحقيقي، والمسافة الحرة، والألوان، والاستعمال الخاطئ، واختبار تبديل الاسم.')
    + `<div class="g3">
<div class="card size"><p class="k">أصغر حجم: معروض بالبكسل الحقيقي (الصف = الارتفاع)</p>
<table><thead><tr><th></th><th>الكلمة</th><th>الأيقونة</th><th>المتصفح</th><th class="dk">داكن</th><th class="dk">الكلمة، داكن</th></tr></thead><tbody>${rows}</tbody></table>
${zoom}
<p class="verdict"><b>النتيجة:</b> أيقونة المتصفح تبقى «يـ» مع شرطة زرقاء في 16 بكسل. الأيقونة العادية تبدأ من 24 بكسل. الكلمة تُقرأ من 20 بكسل، وأقل حجم مسموح لها 24 بكسل (12 مم في الطباعة).</p></div>
<div class="mid">
  <div class="card clear"><p class="k">المسافة الحرة = طول الشرطة من كل جهة</p><div class="cv">${clear}</div></div>
  <div class="card colors"><p class="k">الألوان: الأزرق للشرطة الأولى فقط</p>
  ${sw(C.ink, 'Ink', 'الحروف على الفاتح')}${sw(C.porcelain, 'Porcelain', 'الخلفية، والحروف على الداكن')}${sw(C.cobalt, 'Cobalt', 'الشرطة على الفاتح', true)}${sw(C.cobaltStage, 'Cobalt on stage', 'الشرطة على الداكن', true)}${sw(C.stage, 'Stage', 'خلفية النسخة الداكنة', true)}
  <p class="cn">نسخة بلون واحد (حبر فقط) للطباعة بلون واحد.</p></div>
</div>
<div class="side">
  <div class="card mis"><p class="k">استعمال خاطئ</p><div class="mg">${misuse}</div></div>
  <div class="card swap"><p class="k">اختبار التبديل: لو تغيّر الاسم إلى «سوّي»</p><div class="sp">${swapL}<span class="ar">→</span>${swapW}</div>
  <p class="sn">القواعد نفسها: السنّ نفسه، والزاوية نفسها، وأول نقطتين في الكلمة تصيران شرطة زرقاء. الشدّة بلون الحبر، بلا رسم يد.</p></div>
</div></div>
<footer><span>الاختبار: Chromium بنسبة 1× للتكبير، و2× ثم تصغير للعرض الحقيقي.</span><span>العلامة التجارية: غير متحقق</span></footer>`;
  const extra = `
.g3{display:grid;grid-template-columns:540px 470px 1fr;gap:14px;flex:1;min-height:0}
.size table{border-collapse:collapse;width:100%}
.size th{font-size:12.5px;font-weight:500;color:${C.slate};text-align:center;padding:4px}
.size td{padding:9px 6px;border-top:1px solid ${C.mist};text-align:center;vertical-align:middle}
.size td.mono{font-size:12px;color:${C.slate};text-align:start}
.size td svg{display:inline-block;vertical-align:middle}
.size .dk{background:${C.stage}}
.size th.dk{color:#A3ABB6}
.zoom{display:flex;gap:16px;align-items:flex-end;margin-top:14px;padding-top:12px;border-top:1px dashed ${C.rule}}
.zoom figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:4px}
.zoom img{image-rendering:pixelated;border:1px solid ${C.rule}}
.zoom figcaption{font-size:11px;color:${C.slate}}
.verdict{font-size:14.5px;line-height:1.6;margin-top:12px}
.mid,.side{display:flex;flex-direction:column;gap:14px;min-height:0}
.clear{height:330px;display:flex;flex-direction:column}.cv{flex:1;min-height:0}
.colors{flex:1}
.sw{display:flex;gap:12px;align-items:center;margin:6px 0}
.chip{width:38px;height:38px;border-radius:8px;flex:none}
.sw b{font-size:14px}.sw .mono{font-size:12.5px;color:${C.slate}}.sw p{font-size:13px;color:${C.slate}}
.cn{font-size:13px;color:${C.slate};margin-top:8px}
.mg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
.mu{display:flex;flex-direction:column;gap:6px}
.ma{height:70px;border:1px solid ${C.mist};border-radius:10px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:${C.porcelain}}
.x{position:absolute;top:5px;left:5px;width:18px;height:18px}
.mu p{font-size:12.5px;line-height:1.45;color:${C.slate}}
.swap{flex:1}
.sp{display:flex;align-items:center;justify-content:space-around;margin:8px 0 10px}
.sp .ar{font-size:22px;color:${C.slate}}
.sn{font-size:14px;line-height:1.6;color:${C.slate}}
`;
  return page('يصير: المقاسات والقواعد', body, extra);
}

export function buildBoards() {
  fs.writeFileSync(path.join(BOARDS, 'logo-01-exploration.html'), board1());
  fs.writeFileSync(path.join(BOARDS, 'logo-02-final.html'), board2());
  fs.writeFileSync(path.join(BOARDS, 'logo-03-sizes-and-rules.html'), board3());
  fs.writeFileSync(path.join(here, '..', 'svg', 'yseer-construction.svg'), constructionSVG().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="560" ').replace(' style="width:100%;height:100%"', ''));
}
