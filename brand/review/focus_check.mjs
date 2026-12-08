// Keyboard focus + reduced-motion spot check on each route's phone home (Chromium and WebKit, 390x844).
// Tabs through the first 6 stops, records the focused element and its focus indicator, screenshots stop 3.
// Usage (from ai-school root): node brand/review/focus_check.mjs
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
for (const eng of ['chromium', 'webkit']) {
  const browser = await pw[eng].launch();
  for (const r of ['a', 'b', 'c']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(path.resolve(`brand/routes/${r}/src/home.html`)).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const stops = [];
    for (let i = 1; i <= 6; i++) {
      await page.keyboard.press(eng === 'webkit' ? 'Alt+Tab' : 'Tab');
      const info = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); return { tag: e.tagName.toLowerCase(), text: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 28), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, shadow: cs.boxShadow.slice(0, 50) }; });
      stops.push(info);
      if (i === 3) await page.screenshot({ path: `brand/review/renders/focus-${r}-${eng}-390.png` });
    }
    const anims = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
    console.log(`${r}/${eng}: running animations under reduced motion = ${anims}`);
    stops.forEach((s, i) => console.log(`  tab ${i + 1}: ${s ? `${s.tag} «${s.text}» outline=${s.outline} shadow=${s.shadow}` : 'body (no focus)'}`));
    await ctx.close();
  }
  await browser.close();
}
