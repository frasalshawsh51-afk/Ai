// Generate app/src/styles/tokens.css from the design-system source of truth.
//   brand/selected/fonts.css  → @font-face rules with app paths (../assets/fonts/...)
//   brand/selected/tokens.css → every custom property, unchanged
// Usage (from the repo root): node brand/selected/tools/sync-app-tokens.mjs
// The app lint rule (app/scripts/check-tokens.mjs) allows raw colours and font families only in that file.
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../../../', import.meta.url);
const fonts = await readFile(new URL('brand/selected/fonts.css', root), 'utf8');
const tokens = await readFile(new URL('brand/selected/tokens.css', root), 'utf8');

const faces = [...fonts.matchAll(/(\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/\s*)?@font-face\s*{[^}]*}/g)]
  .map((m) => m[0].replace(/url\('fonts\//g, "url('../assets/fonts/"))
  .join('\n');
const body = tokens.replace(/^\/\*[\s\S]*?\*\/\s*/, ''); // drop the source header comment

const header = `/*
 * =====================================================================
 *  «كريتيفيا أكاديمي» Creativia Academy — design tokens for the app.
 *  GENERATED from brand/selected/tokens.css and brand/selected/fonts.css
 *  by brand/selected/tools/sync-app-tokens.mjs. Do not edit by hand:
 *  change the source, then run the script. Documentation: DESIGN_SYSTEM.md.
 *
 *  Rules (enforced by \`npm run lint\` -> scripts/check-tokens.mjs):
 *  - Raw colours and font-family lists live only in this file.
 *  - Components, layouts and pages use var(--token) only.
 *  - New code uses the role tokens (--color-*, --font-*, --text-*, --space-*);
 *    the legacy names at the end stay for the skeleton and the exercises.
 *  - Fonts: subset WOFF2, SIL OFL 1.1 (OFL.txt beside each file in
 *    src/assets/fonts/), font-display: swap, self-hosted only.
 * =====================================================================
 */

`;
await writeFile(new URL('app/src/styles/tokens.css', root), `${header}${faces}\n\n${body}`);
console.log('app/src/styles/tokens.css written');
