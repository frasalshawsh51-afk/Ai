# PROJECT_STATUS — authoritative state

Last updated: 2026-12-08 21:55 (Asia/Riyadh) by the lead agent (main OpenClaw session).

## Current phase
**Phase One — Brand and Creative Direction:** routes done and evaluated; **Route B «يصير» selected 21:12**; design system and logo refinement running. In parallel (independent of the brand): Phase Two learning design, tool research, and the technical architecture spike. No website building before a visual identity is selected.

## Decisions
| # | Decision | Why | Reversible |
|---|---|---|---|
| D1 | The interactive school replaces the PDF course as the primary product. `../AI-Mastery-Arabic-Course/` is a source of verified research, genuine AI runs and project examples, not the product. | Owner directive 19:45 | — |
| D2 | Claude Code is the main coding workflow; OpenAI Codex returns as an alternative/complementary tool (directive §12). This replaces the 17:29 «Claude only» decision, which applied to the PDF course. | New directive is explicit | Yes — owner can drop Codex again |
| D3 | Language: natural, simple Arabic familiar to Saudi users (directive §6). Short hooks and headings may use light Saudi phrasing like the owner's examples («خلّنا نبني أول موقع لك»); explanations use simple, clear فصحى. This project-specific rule overrides the general «formal فصحى» preference. | Owner directive §6 | Yes |
| D4 | No paid AI API inside the product; the prompt studio uses local templates; simulations are labelled. | Directive §20, §24 | — |
| D5 | Working folder `ai-school`; the brand name is chosen in Phase One. «AI SCHOOL» in the owner's sketch is not a decision. | Directive §3 | — |
| D7 | Brand name: «يصير» Yseer is the strategist's recommendation; final choice together with the visual route. Trademarks «غير متحقق»; nothing registered. | `brand/strategy/NAMES.md` | Yes |
| D8 | The «not sure» card uses the owner's own words «ما أعرف من وين أبدأ» (owner sketch), not «لا أعرف من أين أبدأ». | D3, owner sketch | Yes |
| D9 | Form of address: first-person buttons and neutral phrasing where natural; generic masculine imperative otherwise; no gender toggle in v1. Listed as an owner question. | Simplicity | Yes |
| D10 | Phase Four destinations stay as real cards leading to short pages with two genuinely working steps (no «قريبًا» placeholders, no empty lessons). | Directive §27, §29 | Yes |
| D11 | Phone → computer hand-off: «انسخ إجاباتي» / download file by default; a link that carries answers is optional, created by the learner, with a visible privacy note. | Privacy | Yes |
| D12 | Genuine runs: Claude Code runs are authorised now (local, isolated folders, cleaned transcripts). ChatGPT Images, Codex and ChatGPT runs wait until the owner's OpenAI limit resets (2026-12-10 11:40) and the owner confirms. | Directive §13; owner cost | Yes |
| D13 | `tools.json` gains `instruction_files` (5 tools) and `ui.manual_mode` (Claude Code) from verified sources, so lesson placeholders resolve. | Learning design request | — |
| D16 | **Name (owner decision 21:35): «كريتيفيا أكاديمي» / Creativia Academy.** Replaces «يصير». Route B's system (sentence → result) stays; «كلامك يصير شيئًا» may remain a teaching line, not the name. Checks 2026-12-08 18:37Z: creativia.com registered since 2003 and listed for sale (redirects to atom.com); not registered: creativiaacademy.com, creativia-academy.com, creativia.academy, creativia.school, creativia.ai, creativia.sa, creativia.com.sa. No «Creativia Academy» found in a web search; trademark «غير متحقق». Nothing bought. | Owner | Owner's call |
| D17 | **Typography (owner 21:36: «ذكي وراقٍ جدًا مثل ثمانية»).** The Thmanyah font cannot be used on the site: its licence (font.thmanyah.com/licenses, read 21:37) forbids web embedding that lets users extract the files, modification/derivatives, and hosting/redistribution (this repo is public). Direction: display **Markazi Text** + body/UI **IBM Plex Sans Arabic** (OFL), learner sentence Noto Naskh Arabic. Comparison `research/typography/premium-pairs-1600.png`. A paid premium licence is possible only with the owner's approval and verified prices. | Owner + licence | Yes |
| D18 | **Ambition (owner 21:36): a platform as strong as Tuwaiq Academy.** Interpreted as depth and seriousness: structured tracks with levels, many complete lessons, real projects, assessments and a learner dashboard. Accounts, certificates and enrolment need a backend and privacy work — proposed for a later phase, owner to decide. | Owner | — |
| D19 | **Global-ready brand (owner 21:40).** Arabic first, English (LTR) as a planned second locale: the Latin «Creativia Academy» wordmark and an icon that works without Arabic are first-class; the design system uses logical properties and a matching Latin type pairing; the app's i18n keeps an `en` locale possible. Global trademark search (WIPO Global Brand Database) needed before launch. | Owner | — |
| D20 | **Owner delegated creative and build decisions (21:42): «ابدأ البناء… المهم البناء والموقع والرؤية والتحركات والتمريرات وكل شي»; he will review afterwards.** Defaults taken: typography option أ (Markazi Text + IBM Plex Sans Arabic); free OFL fonts only (no paid licence); no accounts/certificates in v1 (local progress); premium motion and scroll interactions are a first-class requirement. | Owner | Yes |
| D21 | Labels: prepared simulations are labelled «محاكاة مُعدّة» everywhere (CONTENT_GUIDELINES is authoritative; the brand boards' «محاكاة جاهزة» was a test string). Real outputs: «نتيجة حقيقية — الأداة، النموذج، التاريخ». | Consistency | Yes |
| D22 | **Typography (owner 21:52, supersedes D17's face choice): Thmanyah Sans** — the face used in the owner's Arsefah project — for headings, UI and reading; IBM Plex Sans Arabic fallback. Owner's licensed files are kept local only (`brand/assets/fonts/thmanyah/`, gitignored); unmodified; web use as part of the bundled site; confirm with ask@thmanyah.com before public launch. Logo letters cannot be modified Thmanyah glyphs (derivative works); the drawn logo «الجرّة الأولى» uses OFL Markazi outlines. Proposal board for the owner: `brand/proposals/proposal-1600.png` (vision, type, 3 logo options, colours, site preview). | Owner | Yes |
| D15 | The project is a Git repository pushed to https://github.com/frasalshawsh51-afk/Ai (**public**), at the owner's request (21:40). First commit 07bdf12. The lead commits and pushes; agents never do. Nested run repos stored as bundles in `runs/context-demo/`. | Owner request | — |
| D14 | **Selected identity: Route B «كلامك يصير شيئًا», name «يصير».** Both the lead and the independent panel chose B (lead 8.15 vs C 7.7 vs A 7.2; panel weighted 7.58 vs 6.93 vs 6.33). Fixes and borrowings in `brand/selected/SELECTION.md`. | `brand/review/` | Yes (one token file) |
| D6 | Agents run on the Claude subscription (its 5-hour window reset at 19:20). If it hits the limit, respawn on the API-key profile. | Cost | Yes |

## Agents and ownership
| Track | Agent (task name) | Workspace (write scope) | Deliverables | Status |
|---|---|---|---|---|
| Brand strategy + naming | `brand-strategy` | `brand/strategy/`, `research/audience/`, `research/references/` | `BRAND_STRATEGY.md`, `NAMES.md`, `CREATIVE_BRIEF.md` (3 creative territories for the designers) | run 252668f8 · **done** 20:30 — recommended name «يصير» Yseer (second «سوّي» Sawwi); «صنعة» dropped (San3a Academy, Cairo); route C name changed «نبني» → «سوّي» (nabni.sa taken); brief v1.2 |
| Learning design (Phase Two) | `learning-design` | `learning/`, `CONTENT_GUIDELINES.md` | philosophy, learning model, homepage IA, journeys, prototype lesson scripts | run e61e733e · **done** 21:01 — philosophy, learning model, homepage IA, journeys, 9 lesson scripts + prompt studio + 5 context templates; all first results ≈ 3–4 min (estimates, untested) |
| Tool research | `tools-research` | `research/tools/` | `tools.json`, `TOOLS.md`, `INSTRUCTION_FILES.md` | run 971bef98 · **done** 20:24 — 14 verified tool records, `INSTRUCTION_FILES.md`, `TOOLS.md` (193 verified / 42 partial / 9 needs-verification facts) |
| Architecture spike | `tech-architecture` | `app/`, `ARCHITECTURE.md`, `TESTING.md` | stack decision + building, tested skeleton with no visual identity | run f3f243a1 · stalled 20:24 after building; **lead verified and documented** (`ARCHITECTURE.md`, `TESTING.md`): Astro 7 static + React islands + MDX; 103 tests pass |
| Visual routes A, B, C | `brand-route-a|b|c` | `brand/routes/<a|b|c>/`, `research/typography/` (shared, append-only) | concept, moodboard, palette, type, logo concept, icons, illustration, photography, UI examples (desktop + mobile), motion, learning cards — rendered previews | **done**: A 20:41, C 20:50, B 20:56 — 6 boards each |
| Interactive components (Phase Two prototypes) | `interaction-components` | `app/src/exercises/<component>/`, `app/src/content/lessons/lab-*.mdx`, `app/tests/e2e/<component>.spec.ts`, strings in `app/src/i18n/ar.ts` | LessonStepper, PromptCompare, PromptStudio, MarkdownLive, BeforeAfter, DevicePreview, FileTree — brand-neutral (tokens only), tested | run cf294378 · **done** 21:37 — 7 components (LessonStepper, PromptCompare, PromptStudio, MarkdownLive, BeforeAfter, DevicePreview, FileTree) with lab lessons and specs |
| Route evaluation | `brand-evaluation` (independent) + lead | `brand/review/` | `EVALUATION_INDEPENDENT.md`, `EVALUATION_LEAD.md`, `compare-routes.png` | **done** 21:12 — both chose B; `brand/selected/SELECTION.md` |
| Genuine runs (with vs without project files) | `real-runs-context` | `runs/` | `runs/context-demo/` with cleaned transcripts, diffs, shots, README | run 1f1d5dec · **done** 21:24 — same request «سوّ لي صفحة تعريفية لمقهاي», Claude Code 2.1.337 / claude-sonnet-5-5: with files 11/11 checks, without 2/11 (+5 partial); `/context all` shows CLAUDE.md + AGENTS.md loaded via `@AGENTS.md`; evidence `runs/context-demo/` (shots/compare-860.png) |
| Phase 3 lessons | `lessons-builder` | `app/src/content/lessons/` (not lab-*), `app/src/content/paths/`, `app/src/content/templates/`, `app/public/media/`, `app/tests/e2e/lessons.spec.ts` | ai-intro, website-01..04, context-markdown (real run), visual-01..03, prompt-studio lesson | run e9e4e004 started 21:43 |
| Phase 3 homepage, paths, motion & scroll | `site-experience` | `app/src/pages/index.astro`, `app/src/pages/paths/`, `app/src/components/home|paths/`, `app/src/features/motion/`, `app/public/media/home/`, home/paths specs | premium homepage (signature sentence→result hero, destinations on first phone screen, scroll storytelling), path pages, motion system | run 82af333c started 21:43 |
| Phase 3 platform pages | `platform-pages` | `app/src/pages/tools|studio|my/`, `404.astro`, `app/src/components/directory|studio|my/`, `app/src/features/tool-sheet/`, tools/studio/my specs | tool directory + detail pages, tool side sheet, prompt studio page, «تقدّمي» | run b6874a36 started 21:43 |
| Design system (from route B) | `design-system` | `DESIGN_SYSTEM.md`, `brand/selected/` (not `logo/`), `app/src/styles/`, `app/src/assets/fonts/`, `app/src/components/ui|layout/`, `BaseLayout.astro` | tokens, components foundations, guidelines, example interfaces, app integration | run 41a56df5 started 21:13 |
| Logo refinement | `logo-design` | `brand/selected/logo/` | custom «يصير» lettering, app icon, favicon, size tests, LOGO.md | run 32d82387 · **done** 21:53 — «الجرّة الأولى»: kaf stroke and C terminal in Cobalt; Arabic/Latin/bilingual lockups, icon, favicon, size tests, LOGO.md |
| Phase Three build | feature agents (to be planned) | `app/` per feature | homepage, path selection, AI intro, website journey, visual journey, Markdown lesson, prompt studio, tool directory, progress | after design system |

## Findings that changed files
- Claude Code reads `AGENTS.md` only when no `CLAUDE.md` exists, and a plain sentence asking it to read `AGENTS.md` does not load it (research/tools/INSTRUCTION_FILES.md §2, official docs checked 2026-12-08). `CLAUDE.md` now imports it with `@AGENTS.md`. The old PDF course teaches the plain-sentence version; noted in its `review/outstanding-issues.md` #17.
- Typography: lead tested 16 OFL Arabic faces at 390 px (`research/typography/TYPOGRAPHY.md`). The middle dot «·» beside numbers reads as the Arabic zero «٠»; do not use it as a separator in Arabic UI.
- No verified tool yet for adding Arabic text to images (tools research); pick one before the images path is built.

- **Claude Code permission flag:** docs (checked 21:27) say Manual mode's config value is `default` and the CLI accepts `manual` as an alias; `claude --help` on 2.1.337 lists only `manual`. Lessons teach `claude --permission-mode manual` and mention `default` (tools.json updated).
- **Real result for the context lesson:** `runs/context-demo/` replaces the prepared simulation on `context-markdown` screen 4.2 (update its copy: the real «without» run used no internet font and said it had not tested the page in a browser).
- **Usage (Claude subscription, 21:12 reading from the run's rate-limit records):** 5-hour window 69% (resets 2026-12-09 00:30), 7-day window 35% with a warning (resets 2026-12-15 02:00). Phase Three builders may need the API-key profile (D6).

## Shared helpers
- `tools/render.mjs <file.html> <out-prefix> [widths] [--full] [--webkit]` renders local HTML to PNG and prints horizontal overflow (uses playwright-core from the previous project).

## Owner questions (not blocking)
1. Approve OpenAI runs after 2026-12-10 11:40 (ChatGPT Images coffee promo, Codex build prompt, one ChatGPT brief)?
2. Wording of the fixed «a tool helped» disclosure line in delivery notes, and the disclosure for code-drawn illustrations (legal review flagged in the old course).
3. A think-aloud pilot with 5–8 learners to replace estimated times with measured ones.
4. Gender of address (D9).

## Next tasks
1. Collect strategy → spawn the three visual routes.
2. Evaluate routes with evidence; select; finalize the design system.
3. Plan and run the Phase Three build on the tested skeleton.
4. Test the full journey; quality score against directive §28.
