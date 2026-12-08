// Independent render audit for the three routes (review panel; read-only on route files).
// For each route's home and lesson «جرّب» screen, at 390x844, in Chromium and WebKit:
//  - every visible text element: font size, weight, family stack, colour, effective background, WCAG ratio
//  - whether the first-choice font family is really used (Chromium: CDP platform fonts; both: width test)
//  - clipped boxes, tap targets < 44 px, and where the key homepage strings sit (first screen or not)
// Usage (from ai-school root): node brand/review/audit_render.mjs  → brand/review/audit_render.json + summary on stdout
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);

const ROUTES = ['a', 'b', 'c'];
const SCREENS = ['home', 'lesson-try'];
const KEY = ['ماذا تريد أن تصنع اليوم؟', 'حوّل فكرتك إلى تصميم', 'ابنِ موقعك بلغتك', 'من الفكرة إلى المشهد', 'ابنِ فريق عملك الذكي', 'ما أعرف من وين أبدأ', 'ابدأ أول مشروع', 'اكتب في سطر واحد', 'محاكاة جاهزة', 'الخطوة 4 من 7'];
const VW = 390, VH = 844;

function inPage(KEY, VH) {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  function effBg(el) {
    const stack = []; let onImage = false;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) onImage = true;
      const c = parse(cs.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = stack.length - 1; i >= 0; i--) bg = over(stack[i], bg);
    return { bg, onImage };
  }
  const out = []; let id = 0;
  const all = document.body.querySelectorAll('*');
  for (const el of all) {
    if (el.closest('svg')) continue;
    const own = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!own) continue;
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    if (el.closest('[aria-hidden="true"]') && !el.closest('[aria-hidden="true"]').querySelector('text')) { /* decorative but visible: still audit */ }
    // visually-hidden (sr-only) check
    if (r.width <= 1 && r.height <= 1) continue;
    if (cs.clip && cs.clip !== 'auto' && /rect\(0/.test(cs.clip)) continue;
    const fg = parse(cs.color); const { bg, onImage } = effBg(el);
    const f2 = over(fg, bg);
    const l1 = L(f2), l2 = L(bg); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    el.setAttribute('data-audit-id', String(id));
    out.push({ id, text: own.slice(0, 48), size: parseFloat(cs.fontSize), weight: cs.fontWeight, family: cs.fontFamily, lh: cs.lineHeight, color: cs.color, bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`, onImage, ratio: Math.round(ratio * 100) / 100, top: Math.round(r.top), bottom: Math.round(r.bottom), firstScreen: r.top < VH && r.bottom > 0, fullyFirstScreen: r.top >= 0 && r.bottom <= VH });
    id++;
  }
  // width test: is the first-choice family used?
  const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0'; document.body.appendChild(probe);
  for (const o of out) {
    const fams = o.family.split(',').map(s => s.trim()); if (fams.length < 2) { o.firstUsed = 'n/a'; continue; }
    probe.style.fontSize = o.size + 'px'; probe.style.fontWeight = o.weight; probe.textContent = o.text;
    probe.style.fontFamily = o.family; const w1 = probe.getBoundingClientRect().width;
    probe.style.fontFamily = fams.slice(1).join(','); const w2 = probe.getBoundingClientRect().width;
    o.firstUsed = Math.abs(w1 - w2) > 0.5;
  }
  probe.remove();
  // clipped boxes
  const clipped = [];
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (!/(hidden|clip)/.test(cs.overflow + cs.overflowX + cs.overflowY)) continue;
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
      const t = (el.innerText || '').trim().slice(0, 40); if (t) clipped.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 40), text: t, sh: el.scrollHeight, ch: el.clientHeight, sw: el.scrollWidth, cw: el.clientWidth });
    }
  }
  // tap targets
  const targets = [];
  for (const el of document.querySelectorAll('a[href], button, input, textarea, select, [role="button"], summary')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    if (r.width < 44 || r.height < 44) targets.push({ tag: el.tagName.toLowerCase(), text: ((el.innerText || el.getAttribute('aria-label') || el.value || '').trim()).slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) });
  }
  // key strings position
  const keys = {};
  for (const k of KEY) {
    let best = null;
    for (const el of all) { if (el.closest('svg')) continue; const t = (el.textContent || '').replace(/\s+/g, ' ').trim(); if (t.includes(k)) { const r = el.getBoundingClientRect(); if (r.width && r.height) best = { top: Math.round(r.top), bottom: Math.round(r.bottom) }; } }
    keys[k] = best ? { ...best, fullyFirstScreen: best.top >= 0 && best.bottom <= VH } : null;
  }
  const fonts = [...document.fonts].map(f => `${f.family.replace(/"/g, '')} ${f.weight} ${f.style} → ${f.status}`);
  const docH = document.documentElement.scrollHeight;
  const reduced = [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.conditionText && r.conditionText.includes('prefers-reduced-motion')); } catch { return false; } });
  return { out, clipped, targets, keys, fonts, docH, reduced };
}

const results = {};
for (const engName of ['chromium', 'webkit']) {
  const browser = await pw[engName].launch();
  for (const r of ROUTES) for (const s of SCREENS) {
    const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    const file = path.resolve(`brand/routes/${r}/src/${s}.html`);
    await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const data = await page.evaluate(`(${inPage.toString()})(${JSON.stringify(KEY)}, ${VH})`);
    if (engName === 'chromium') {
      try {
        const cdp = await ctx.newCDPSession(page);
        await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
        const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-audit-id]' });
        for (const nid of nodeIds) {
          const { attributes } = await cdp.send('DOM.getAttributes', { nodeId: nid });
          const idx = attributes.indexOf('data-audit-id'); const aid = Number(attributes[idx + 1]);
          const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: nid });
          const o = data.out.find(x => x.id === aid); if (o) o.platformFonts = fonts.map(f => `${f.familyName}${f.isCustomFont ? '' : ' (system)'}:${f.glyphCount}`).join(' + ');
        }
      } catch (e) { data.cdpError = String(e); }
    }
    results[`${r}/${s}/${engName}`] = data;
    await ctx.close();
  }
  await browser.close();
}
fs.writeFileSync('brand/review/audit_render.json', JSON.stringify(results, null, 1));

// summary
for (const [k, d] of Object.entries(results)) {
  const small = d.out.filter(o => o.size < 16);
  const low = d.out.filter(o => !o.onImage && o.ratio < 4.5 && !(o.size >= 24 || (o.size >= 18.66 && Number(o.weight) >= 700) ) ).concat(d.out.filter(o => !o.onImage && o.ratio < 3));
  const notFirst = d.out.filter(o => o.firstUsed === false);
  const sys = d.out.filter(o => o.platformFonts && /\(system\)/.test(o.platformFonts));
  console.log(`\n### ${k}  docHeight=${d.docH}px  reducedMotionRule=${d.reduced}`);
  console.log(`text elements=${d.out.length}; <16px: ${small.length}; contrast below AA (non-image): ${low.length}; first family not used (width test): ${notFirst.length}; system-font glyphs (CDP): ${sys.length}`);
  for (const o of small) console.log(`  small ${o.size}px w${o.weight} «${o.text}» firstScreen=${o.firstScreen} ratio=${o.ratio}`);
  for (const o of low) console.log(`  LOW ${o.ratio}:1 ${o.size}px «${o.text}» ${o.color} on ${o.bg}`);
  for (const o of notFirst) console.log(`  FALLBACK? «${o.text}» stack=${o.family.slice(0, 60)}`);
  for (const o of sys) console.log(`  SYSTEM GLYPHS «${o.text}» → ${o.platformFonts}`);
  for (const c of d.clipped) console.log(`  clipped ${c.tag}.${c.cls} «${c.text}» sh${c.sh}/ch${c.ch} sw${c.sw}/cw${c.cw}`);
  for (const t of d.targets) console.log(`  target<44 ${t.tag} «${t.text}» ${t.w}x${t.h}`);
  console.log('  keys: ' + Object.entries(d.keys).filter(([, v]) => v).map(([kk, v]) => `${kk.slice(0, 18)}@${v.top}${v.fullyFirstScreen ? '✓' : '✗'}`).join(' | '));
}
