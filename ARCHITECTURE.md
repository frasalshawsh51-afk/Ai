# ARCHITECTURE — decision record and how to extend the app

Status: technical skeleton built by the architecture spike (agent `tech-architecture`, 19:54–20:24; it stopped before writing these docs). Verified and documented by the lead agent on 2026-12-08 20:26 (Asia/Riyadh): typecheck 0 errors, lint OK, build OK (12 pages), Playwright 103 passed / 15 skipped / 0 failed. The skeleton has **no visual identity** on purpose; the brand plugs in through one token file.

## 1. Decision: Astro (static output) + React islands + MDX

| Option | Fit | Why not chosen / why chosen |
|---|---|---|
| **Astro 7, static output, React islands, MDX content collections** | **chosen** | Pre-rendered HTML for every page (fast first paint on mid-range phones, SEO-ready, works from any static host or a folder). JavaScript ships **only** for interactive islands (the test «pages without islands ship no JavaScript» enforces it). Content collections validate lessons, paths, templates and tool records with schemas at build time, so broken content fails the build. MDX lets a lesson embed interactive components between short texts. |
| Next.js App Router with `output: 'export'` + MDX | strong alternative | Excellent ecosystem, but every page hydrates the React runtime even when it is mostly text; static export disables server features we would never use anyway; more JavaScript on phones for the same result. |
| Vite + React SPA (+ MDX plugin) | rejected | Client-side rendering: slower first paint on phones, weak SEO without a pre-render step, routing and content validation would be hand-built. |

Constraints honoured (directive §24): no database, no authentication, no payments, no AI backend, no server runtime. Progress is local (`localStorage`). Nothing is published; `robots.txt` disallows crawling until `PUBLIC_INDEXABLE=true` at publication.

Versions (app/package.json): astro 7.4.14, @astrojs/react 7.1.9, @astrojs/mdx 8.1.6, react 19.3.1, TypeScript 6.0.3, ESLint 10, @playwright/test 1.65.2, @axe-core/playwright 4.14.1. Node ≥ 22.23.4 (this machine: v26.12).

## 2. Folder map (`app/`)
| Folder | What lives there |
|---|---|
| `src/content/lessons/` | One MDX file per lesson (URL `/learn/<file>/`). Frontmatter: `title`, `summary`, `level` (1–3, never a barrier), `minutes`, `templates[]`, `draft`. |
| `src/content/paths/` | One JSON per learning path (URL `/paths/<file>/`): `title`, `order`, ordered `lessons[]`. Seven paths exist as stubs: ai-foundations, websites, images-visual-identity, video, content-writing, agents-openclaw, complete-project. |
| `src/content/templates/` | `templates.json` (metadata) + `files/` (raw downloadable files, served at `/templates/<file>`). Example: `PROJECT_BRIEF.md`. |
| `../research/tools/tools.json` | **Authoritative** tool records, read at build time by `src/lib/tools/source.ts`. A broken research file fails the build; `src/data/tools/fixture.json` is used only when the research file does not exist. |
| `src/exercises/` | Interactive learning components (React islands). Today: `prompt-box` (edit, copy, restore; readable without JavaScript). |
| `src/features/` | Product features with state. Today: `progress` (lesson complete toggle, path lesson list). |
| `src/components/` | Design components: `layout/` (header, skip link), `ui/` (Button). Foundations for the design system. |
| `src/lib/` | App logic: progress store (versioned JSON in localStorage, memory fallback), clipboard (with fallback), hydration helper, URL builders, site flags, tool loader. |
| `src/i18n/ar.ts` | All interface strings (Arabic). |
| `src/layouts/BaseLayout.astro` | `<html lang="ar" dir="rtl">`, skip link, header, main landmark. |
| `src/styles/tokens.css` | **The only brand file.** Colours, font families, type scale, spacing, radii, motion. Currently a neutral placeholder marked «placeholder — replaced by DESIGN_SYSTEM». |
| `src/styles/base.css` | Accessibility foundations that stay on regardless of brand: visible focus ring, reduced-motion handling, base RTL typography. |
| `src/assets/fonts/` | Self-hosted fonts with their `OFL.txt`. Today only a test Arabic face (Noto Sans Arabic). |
| `scripts/check-tokens.mjs` | Lint rule: raw colours and font families may appear only in `tokens.css`. |
| `scripts/serve-static.mjs` | Zero-dependency static server for tests and `npm run preview`. |

Routes: `/` (central question and the seven destinations), `/paths/<slug>/`, `/learn/<lesson>/`, `/tools/`, `/studio/` (stub), `/templates/<file>`, Arabic `404`, `robots.txt`.

## 3. How the brand plugs in
1. Replace the **values** in `src/styles/tokens.css` with the selected design system (`DESIGN_SYSTEM.md`, `brand/selected/`); keep variable names, or rename everywhere in one pass.
2. Put the chosen OFL fonts in `src/assets/fonts/<family>/` with `OFL.txt` and declare them in `tokens.css`. Self-host only (no font CDN).
3. Build component foundations in `src/components/ui/` using tokens only (`npm run lint` rejects raw colours/fonts elsewhere).
4. Logo and icons as SVG in `src/assets/`; icons that point a direction must mirror in RTL.

## 4. Adding content
- **Lesson:** add `src/content/lessons/<id>.mdx` (frontmatter above) and put `<id>` in a path's `lessons` array. Interactive pieces are imported components from `src/exercises/` with a `client:` directive only where interaction is needed.
- **Path:** add `src/content/paths/<slug>.json` (`title`, `order`, `lessons`).
- **Tool:** add a record to `../research/tools/tools.json` (unique kebab-case `id`, `name`, sources and `verified_on`); the build picks it up.
- **Template:** add the file to `src/content/templates/files/` and an entry to `templates.json`.

## 5. Rules for agents working in `app/`
- Never start a dev server in an agent run; build and test the static output (`npm run build`, `npx playwright test`). Playwright starts and stops the static server itself.
- Labels: prepared simulations say «محاكاة مُعدّة» (CONTENT_GUIDELINES is authoritative for labels); stored real outputs show tool, model and date.
