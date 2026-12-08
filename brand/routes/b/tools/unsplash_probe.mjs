// Short-lived: open Unsplash photo pages in headless Chromium, print title, author, licence, image URL.
// Usage: node tools/unsplash_probe.mjs <url> [url...]
import { pathToFileURL } from 'node:url';
const pw = await import(new URL('../../../../app/node_modules/playwright-core/index.mjs', import.meta.url).href);
const browser = await pw.chromium.launch();
const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', locale: 'en-US' });
for (const url of process.argv.slice(2)) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForSelector('meta[property="og:image"]', { state: 'attached', timeout: 25000 });
    const info = await page.evaluate(() => {
      const m = p => document.querySelector(`meta[property="${p}"],meta[name="${p}"]`)?.content || '';
      const body = document.body.innerText;
      return { title: m('og:title'), img: m('og:image'), desc: m('og:description'),
        freeLicence: /Free to use under the Unsplash License/i.test(body), plus: /Unsplash\+/.test(body) && /Get Unsplash\+|Unlock|premium/i.test(body),
        licenceLine: (body.match(/[^\n]*Unsplash License[^\n]*/) || [''])[0] };
    });
    console.log(JSON.stringify({ url, ...info }));
  } catch (e) { console.log(JSON.stringify({ url, error: String(e).slice(0, 120) })); }
  await page.close();
}
await browser.close();
