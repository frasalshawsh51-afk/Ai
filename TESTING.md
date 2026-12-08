# TESTING

Run from `app/`. Install once: `npm ci`.

| Command | What it checks |
|---|---|
| `npm run typecheck` | `astro check` + `tsc --noEmit` |
| `npm run lint` | ESLint (incl. React hooks and JSX a11y rules) + token contract (`scripts/check-tokens.mjs`) |
| `npm run build` | static build into `dist/`; content schemas validated (broken lesson, path, template or tool record fails) |
| `npx playwright test` | unit + end-to-end tests against `dist/` (run the build first) |
| `npm run check` | all of the above in order |

Matrix: `unit` + Chromium and WebKit at **390 px** (phone, touch) and **1280 px**.

Coverage (e2e): Arabic RTL, no horizontal overflow and no console errors on every page; the Arabic font from `tokens.css` loads; skip link first and focus ring visible on every keyboard stop; reduced motion honoured; progress saved locally, survives reload, corrupted values ignored; prompt box edit → copy → restore, and readable without JavaScript; Arabic 404 with status 404; pages without islands ship no JavaScript; templates download as plain files; `robots.txt` disallows crawling while private; the tool directory is built from `../research/tools/tools.json`; axe-core WCAG A/AA: no serious or critical findings (also after interaction).

## Latest run — 2026-12-08 20:26 (Asia/Riyadh), lead agent
- typecheck: 0 errors, 0 warnings, 1 hint (deprecated `document.execCommand('copy')` kept as the clipboard fallback on purpose)
- lint: OK; token contract OK
- build: 12 pages in 414 ms; `dist/` 508 KB; 14 tool records read from the research file
- Playwright: **103 passed, 15 skipped, 0 failed** in 17.9 s (the 15 skips are HTTP-level checks that run once, on chromium-1280)
