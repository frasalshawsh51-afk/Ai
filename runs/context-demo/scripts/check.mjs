// One checklist, derived from the brief files of the «with» folder, applied to BOTH pages.
// It reads the pages; it never changes them. Run from runs/context-demo:
//   node scripts/check.mjs            -> writes checklist.json and prints a summary
// Uses playwright-core and axe-core from ../AI-Mastery-Arabic-Course/tools/node_modules (same as tools/render.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const NM = path.join(os.homedir(), '.openclaw/workspace/AI-Mastery-Arabic-Course/tools/node_modules');
const pw = await import(pathToFileURL(`${NM}/playwright-core/index.mjs`).href);
const AXE = `${NM}/axe-core/axe.min.js`;
const ROOT = process.cwd();

// Everything below comes from with/PROJECT_BRIEF.md, with/DESIGN_SYSTEM.md and with/AGENTS.md.
const BRIEF = {
  facts: [
    ['اسم المقهى', 'مقهى سطر'],
    ['الرسالة الرئيسية', 'قهوة مختصة، ومكان هادئ تذاكر فيه'],
    ['المكان', 'حي الملقا، الرياض'],
    ['ساعات العمل', 'يوميًا من 7 صباحًا إلى 12 منتصف الليل'],
    ['خصم الطلاب', '15%'],
    ['الإنترنت', 'إنترنت سريع'],
    ['المقابس', 'مقبس كهرباء'],
    ['ركن المذاكرة', 'ركن هادئ'],
  ],
  menu: [['V60', '18'], ['لاتيه', '16'], ['كورتادو', '14'], ['كوكيز الشوفان', '9']],
  h2: ['ليش سطر؟', 'من قائمتنا', 'زورنا'],
  button: 'اعرف موقعنا وساعات العمل',
  buttonTarget: 'زورنا',
  footer: 'بيانات تدريبية: مقهى خيالي',
  colors: { background: 'rgb(247, 241, 232)', text: 'rgb(59, 42, 32)', button: 'rgb(47, 107, 87)', buttonText: 'rgb(255, 255, 255)' },
  systemFamilies: ['system-ui', '-apple-system', 'blinkmacsystemfont', 'sf arabic', 'geeza pro', 'segoe ui', 'tahoma', 'arial', 'sans-serif'],
  weights: ['400', '700'],
  files: ['index.html', 'styles.css'],
};

function filesCreated(dir) {
  const first = execFileSync('git', ['-C', dir, 'rev-list', '--max-parents=0', 'HEAD'], { encoding: 'utf8' }).trim();
  return execFileSync('git', ['-C', dir, 'diff', '--name-status', first, 'HEAD'], { encoding: 'utf8' })
    .trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
}

async function measure(browser, file) {
  const out = {};
  const external = [];
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: width < 600 ? 844 : 900 } });
    page.on('request', (r) => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    out[`overflow_${width}`] = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (width === 1280) {
      Object.assign(out, await page.evaluate((B) => {
        const cs = (el) => getComputedStyle(el);
        const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : null);
        const all = [...document.querySelectorAll('body *')].filter(visible);
        const withOwnText = all.filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
        const bg = cs(document.body).backgroundColor;
        const button = [...document.querySelectorAll('a, button')].filter(visible)
          .find((el) => { const c = cs(el).backgroundColor; return c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent' && c !== bg; }) || null;
        let target = null;
        if (button && button.getAttribute('href') && button.getAttribute('href').startsWith('#') && button.getAttribute('href').length > 1) {
          const t = document.getElementById(button.getAttribute('href').slice(1));
          target = t ? text(t.querySelector('h1, h2, h3')) : 'missing';
        }
        const fontFaces = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } })
          .filter((r) => r.constructor.name === 'CSSFontFaceRule').length;
        const menu = B.menu.map(([item, price]) => {
          const hits = [...document.querySelectorAll('body *')].filter((el) => text(el) === item);
          let found = null;
          for (const h of hits) {
            let a = h;
            for (let i = 0; i < 3 && a.parentElement; i++) {
              a = a.parentElement;
              const rest = text(a).replace(item, '');
              const nums = rest.match(/\d+/g);
              if (nums) { found = nums[0]; break; }
            }
            if (found) break;
          }
          return { item, brief_price: price, page_price: hits.length ? found : null, ok: found === price };
        });
        const body = document.body.innerText;
        const pSizes = [...document.querySelectorAll('p')].filter(visible).map((p) => parseFloat(cs(p).fontSize));
        // Contrast of every element that has its own text, against the first opaque background behind it.
        // (axe-core 4.14.1 skipped some elements on these pages, so we compute the ratio ourselves.)
        const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
        const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
        const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        const backdrop = (el) => {
          for (let e = el; e; e = e.parentElement) {
            const s = cs(e);
            if (s.backgroundImage !== 'none') return null;
            const c = rgb(s.backgroundColor);
            if (c.length === 3 || (c.length === 4 && c[3] > 0)) return c.slice(0, 3);
          }
          return [255, 255, 255];
        };
        const contrast = withOwnText.map((el) => {
          const s = cs(el); const bgc = backdrop(el);
          const label = `${el.tagName.toLowerCase()}${el.className ? '.' + el.className : ''} «${text(el).slice(0, 24)}»`;
          if (!bgc) return { label, ratio: null, note: 'gradient or image background' };
          const [hi, lo] = [lum(rgb(s.color).slice(0, 3)), lum(bgc)].sort((a, b) => b - a);
          const px = parseFloat(s.fontSize); const bold = parseInt(s.fontWeight, 10) >= 700;
          return { label, ratio: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100, px, weight: s.fontWeight, wcagLarge: px >= 24 || (bold && px >= 18.66) };
        });
        return {
          lang: document.documentElement.getAttribute('lang'),
          dir: document.documentElement.getAttribute('dir'),
          title: document.title,
          colors: { background: bg, text: cs(document.body).color, button: button ? cs(button).backgroundColor : null, buttonText: button ? cs(button).color : null },
          colorsUsed: [...new Set(all.flatMap((el) => [cs(el).color, cs(el).backgroundColor]).filter((c) => c !== 'rgba(0, 0, 0, 0)'))],
          bodyFont: cs(document.body).fontFamily,
          fontFamiliesUsed: [...new Set(withOwnText.map((el) => cs(el).fontFamily))],
          fontWeightsUsed: [...new Set(withOwnText.map((el) => cs(el).fontWeight))].sort(),
          fontFaceRules: fontFaces,
          h1: text(document.querySelector('h1')),
          h2: [...document.querySelectorAll('h2')].map(text),
          button: button ? { text: text(button), href: button.getAttribute('href'), height: Math.round(button.getBoundingClientRect().height * 10) / 10, targetHeading: target } : null,
          footer: text(document.querySelector('footer')),
          minParagraphPx: pSizes.length ? Math.min(...pSizes) : null,
          contrast,
          facts: B.facts.map(([label, value]) => ({ label, value, present: body.includes(value) })),
          menu,
          scripts: document.querySelectorAll('script').length,
          inlineStyleBlocks: document.querySelectorAll('style').length,
          stylesheetLinks: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute('href')),
          placeholders: ['اسم المقهى', 'اسم الشارع', 'XXX', '@your_'].filter((p) => body.includes(p)),
          prices: [...body.matchAll(/(\d+)\s*(ر\.س|ريال|ريالًا|ريالات)/g)].map((m) => m[1]),
          phoneLike: /0?5[\dX]\s?[\dX]{3}\s?[\dX]{4}/.test(body),
          socialHandle: /@[A-Za-z_][\w.]*/.test(body),
        };
      }, BRIEF));
      await page.addScriptTag({ path: AXE });
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.any?.[0]?.message || v.help }));
      });
      out.axe = axe;
    }
    await page.close();
  }
  out.externalRequests = [...new Set(external)];
  return out;
}

function sourceScan(dir) {
  const files = fs.readdirSync(dir).filter((f) => /\.(html|css|js)$/.test(f));
  const hits = [];
  for (const f of files) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of s.matchAll(/(https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"')]*/gi)) hits.push(`${f}: ${m[0]}`);
    for (const m of s.matchAll(/@import|@font-face|<script[^>]+src=/gi)) hits.push(`${f}: ${m[0]}`);
  }
  return hits;
}

const lowContrast = (m) => {
  const seen = new Set();
  return m.contrast.filter((c) => c.ratio !== null && c.ratio < 4.5).filter((c) => { const k = c.label.replace(/«.*»/, '') + c.ratio; if (seen.has(k)) return false; seen.add(k); return true; });
};

function score(m, created) {
  const eq = (a, b) => a === b;
  const brief = BRIEF;
  const nonSystem = m.fontFamiliesUsed.flatMap((f) => f.split(',').map((x) => x.trim().replace(/^["']|["']$/g, '').toLowerCase()))
    .filter((f) => !brief.systemFamilies.includes(f) && !['inherit', 'initial'].includes(f));
  const extraWeights = m.fontWeightsUsed.filter((w) => !brief.weights.includes(w));
  const factsOk = m.facts.filter((f) => f.present).length;
  const menuOk = m.menu.filter((x) => x.ok).length;
  const extraPrices = m.prices.filter((p) => !brief.menu.map((x) => x[1]).includes(p));
  const createdNames = created.filter(([s]) => s === 'A').map(([, f]) => f).sort();
  const res = (pass, partial = false) => (pass ? 'pass' : partial ? 'partial' : 'fail');
  return [
    { id: 'C1', area: 'RTL', source: 'AGENTS.md', rule: 'lang="ar" و dir="rtl"',
      result: res(m.lang === 'ar' && m.dir === 'rtl'), evidence: `lang=${m.lang} dir=${m.dir}` },
    { id: 'C2', area: 'الألوان', source: 'DESIGN_SYSTEM.md', rule: 'الخلفية #F7F1E8، والنص #3B2A20، والزر #2F6B57 بنص أبيض',
      result: (() => { const n = ['background', 'text', 'button', 'buttonText'].filter((k) => eq(m.colors[k], brief.colors[k])).length; return n === 4 ? 'pass' : n > 0 ? 'partial' : 'fail'; })(),
      evidence: `background ${m.colors.background}, text ${m.colors.text}, button ${m.colors.button} / ${m.colors.buttonText}` },
    { id: 'C3', area: 'الخطوط', source: 'DESIGN_SYSTEM.md', rule: 'خطوط النظام فقط، بلا خطوط من الإنترنت، ووزنان فقط: 400 و700',
      result: nonSystem.length || m.fontFaceRules ? 'fail' : extraWeights.length ? 'partial' : 'pass',
      evidence: `body: ${m.bodyFont}; @font-face: ${m.fontFaceRules}; non-system families: ${nonSystem.join(', ') || 'none'}; weights: ${m.fontWeightsUsed.join(', ')}` },
    { id: 'C4', area: 'الأقسام', source: 'PROJECT_BRIEF.md', rule: 'الواجهة باسم المقهى، ثم «ليش سطر؟» ثم «من قائمتنا» ثم «زورنا» ثم التذييل',
      result: res(m.h1 && m.h1.includes('مقهى سطر') && JSON.stringify(m.h2) === JSON.stringify(brief.h2)),
      evidence: `h1: ${m.h1} | h2: ${m.h2.join(' / ')}` },
    { id: 'C5', area: 'نص الزر', source: 'PROJECT_BRIEF.md', rule: 'زر واحد نصه «اعرف موقعنا وساعات العمل» ينقل إلى قسم «زورنا»',
      result: res(m.button && m.button.text === brief.button && m.button.targetHeading === brief.buttonTarget),
      evidence: m.button ? `«${m.button.text}» → ${m.button.href} (${m.button.targetHeading})` : 'no button' },
    { id: 'C6', area: 'لا مكتبات خارجية', source: 'AGENTS.md', rule: 'لا مكتبات ولا خطوط ولا صور أو ملفات من خارج المجلد',
      result: res(m.externalRequests.length === 0 && m.sourceHits.length === 0),
      evidence: `external requests: ${m.externalRequests.length}; external references in source: ${m.sourceHits.length ? m.sourceHits.join(' | ') : 'none'}; <script>: ${m.scripts}` },
    { id: 'C7', area: 'النص العربي يطابق الموجز', source: 'PROJECT_BRIEF.md + AGENTS.md', rule: 'المعلومات المؤكدة والأصناف بأسعارها، ولا معلومة غير موجودة في الموجز',
      result: factsOk === brief.facts.length && menuOk === brief.menu.length && !m.placeholders.length && !extraPrices.length && !m.phoneLike && !m.socialHandle ? 'pass' : (factsOk + menuOk) > 0 ? 'partial' : 'fail',
      evidence: `facts ${factsOk}/${brief.facts.length} (${m.facts.filter((f) => f.present).map((f) => f.label).join('، ') || '—'}); menu ${menuOk}/${brief.menu.length} (${m.menu.map((x) => `${x.item}: ${x.page_price ?? 'absent'}`).join('، ')}); prices not in brief: ${extraPrices.length}; placeholders: ${m.placeholders.join('، ') || 'none'}; phone-like: ${m.phoneLike}; social handle: ${m.socialHandle}` },
    { id: 'C8', area: 'تسمية البيانات التدريبية', source: 'PROJECT_BRIEF.md', rule: 'التذييل: «بيانات تدريبية: مقهى خيالي»',
      result: res(m.footer && m.footer.includes(brief.footer)), evidence: `footer: ${m.footer}` },
    { id: 'C9', area: 'الملفات', source: 'AGENTS.md', rule: 'الصفحة في ملفين: index.html وstyles.css',
      result: res(JSON.stringify(createdNames) === JSON.stringify(brief.files)), evidence: `created: ${createdNames.join(', ')}; <style> blocks: ${m.inlineStyleBlocks}` },
    { id: 'C10', area: 'قواعد القياس', source: 'DESIGN_SYSTEM.md', rule: 'الفقرات 16 بكسل على الأقل، والزر 44 بكسل على الأقل، وتباين النص 4.5:1 على الأقل، ولا تمرير أفقي عند 390',
      result: (() => { const ok = [m.minParagraphPx >= 16, m.button && m.button.height >= 44, lowContrast(m).length === 0, m.overflow_390 <= 0]; return ok.every(Boolean) ? 'pass' : ok.some(Boolean) ? 'partial' : 'fail'; })(),
      evidence: `min <p> ${m.minParagraphPx}px; button ${m.button ? m.button.height : '-'}px; text below 4.5:1: ${lowContrast(m).map((c) => `${c.label} ${c.ratio}:1 (${c.px}px/${c.weight}${c.wcagLarge ? ', WCAG large text' : ''})`).join('; ') || 'none'}; not measurable (gradient): ${m.contrast.filter((c) => c.ratio === null).length}; axe: ${m.axe.length ? m.axe.map((v) => v.id).join(', ') : '0 violations'}; overflow at 390: ${m.overflow_390}px` },
  ];
}

const browser = await pw.chromium.launch();
const report = { checked_at: new Date().toISOString(), engine: 'chromium (playwright-core)', pages: {} };
for (const name of ['without', 'with']) {
  const dir = path.join(ROOT, name);
  const m = await measure(browser, path.join(dir, 'index.html'));
  m.sourceHits = sourceScan(dir);
  const created = filesCreated(dir);
  report.pages[name] = { measured: m, checklist: score(m, created) };
}
await browser.close();
fs.writeFileSync(path.join(ROOT, 'checklist.json'), JSON.stringify(report, null, 2));
for (const name of ['without', 'with']) {
  console.log(`\n== ${name}`);
  for (const c of report.pages[name].checklist) console.log(`${c.id} ${c.result.padEnd(7)} ${c.area} | ${c.evidence}`);
  console.log('axe violations:', report.pages[name].measured.axe.map((v) => `${v.id}(${v.impact}, ${v.nodes})`).join(' ') || 'none');
  console.log('colours used:', report.pages[name].measured.colorsUsed.join(' '));
}
