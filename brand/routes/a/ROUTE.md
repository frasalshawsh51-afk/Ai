# Route A — «الورشة المفتوحة» The Open Workshop · working name «صَنعة» Sanʿa

Owner: `brand-route-a` (visual identity designer / art director). Version 1, 2026-12-08 (Asia/Riyadh).
Inputs: `docs/MASTER_DIRECTIVE.md` §3 §21 §22 §30, `brand/strategy/CREATIVE_BRIEF.md` §1–§9 (Territory A). `BRAND_STRATEGY.md` and `NAMES.md` did not exist yet when this route was built.
**Name status (lead update, brief v1.2):** «صنعة» is no longer the recommended name (a «San3a Academy» brand exists in the same field, `NAMES.md` §4.1). The route keeps «صنعة» so the concept stays whole; board 03 proves the logo system does not depend on that word with a swap lockup for «يصير» (`src/logo/swap-yseer-lockup-light.svg`).
Everything here is private and local.

## 0. Files

| What | Where |
|---|---|
| Boards for the owner (1600×1000 PNG) | `boards/01-concept-moodboard.png` … `boards/06-cards-icons-motion.png` (HTML sources beside them) |
| Tokens (colour, type, spacing, radii, shadows, motion) | `src/tokens.css` · components `src/components.css` · lesson screens `src/lesson.css` |
| Logo (outlined SVG, no font needed) | `src/logo/` — `sanaa-wordmark-ar-{light,dark}.svg`, `sanaa-lockup-ar-latin-{light,dark}.svg`, `sanaa-symbol-{light,dark}.svg` (app icon), `sanaa-symbol-mark.svg`, `sanaa-wordmark-construction.svg`; explorations in `src/logo/explore/`; minimum-size test `src/logo-sheet.html` → `previews/logo-sheet-*.png` |
| Icons | `src/icons.svg` (16-icon sprite) + `src/icons-extra.svg` (menu, close) · sheet `src/icons-sheet.html` |
| Screens (shared test strings of brief §6) | `src/home.html` (phone + desktop), `src/lesson-try.html`, `src/feedback-weak.html`, `src/feedback-success.html`, `src/tool-card.html`, `src/learning-card.html`, `src/motion.html` |
| Previews | `previews/*-390.png`, `previews/*-1280.png` (home, lesson-try, feedback-weak, feedback-success, tool-card, learning-card, motion, icons-sheet, type-specimen, logo-sheet); motion key frames `previews/kf-place-*.png`, `previews/kf-pin-*.png`, `previews/motion-kf-*.png` (`-rm-` = reduced motion); photo contact sheet `previews/photos-contact-sheet-1280.png` |
| Scripts | `tools/contrast.py` (WCAG), `tools/build_logo.py` (HarfBuzz outlines), `tools/inline_sprite.py`, `tools/keyframes.mjs` (key frames + 1× boards), `tools/fontcheck.mjs` |
| External assets | `ASSETS.md` |

## 1. Concept

**You walk into a workshop, not a classroom.** Your idea is the raw material on the bench; the tools hang within reach and you take the one the job needs; the mentor hands you the next tool; finished work is pinned to the wall above the bench. The learner is a maker at a bench.

Four objects carry the whole system, and each one is a learning action, not decoration:

| Object | Learning action | Where it appears |
|---|---|---|
| **The bench** «الطاولة» (warm tray with a darker front edge) | where results are *placed* — what you make lands here | homepage destinations, the result of «جرّب», tool pegboard |
| **The tape tag** «الشريط» (masking-tape label) | the name of the current step — «جرّب» | lesson steps, learning cards |
| **The ruler** «المسطرة» | progress is *measured*, segment by segment, filling from the reading start (right) | «الخطوة 4 من 7», cards |
| **The pin** «الدبوس» | finished work is *pinned* to your wall — proof you made something | success state, «done» cards |

The logo ties it to Arabic craft: in Arabic calligraphy **the dot is the unit of measure** for every letter. In «صَنعة» the nun's dot is the one made object — drawn in Clay — and the symbol is that dot *placed at the start of the bench*.

### How it answers each identity tension (directive §3)

| Tension | Route A answer on screen |
|---|---|
| Intelligence without complexity | One question per screen in a large Naskh heading; the result appears as one object on the bench. No AI imagery at all — the intelligence shows in what lands on the bench. |
| Creativity without chaos | Photos and tags are the only "loose" elements; everything else sits on a strict 4-pt grid with crisp 10–14 px radii. One hot colour (Clay) per screen, used only for the primary action. |
| Technology without intimidation | Hands, paper, cameras, laptops on a desk — tools people already know. Technical things (files, prompts) appear as tidy objects in IBM Plex Mono, never as code rain or circuits. Blueprint blue is the only "technical" colour, used for links, focus and the simulation label. |
| Education without boredom | Every step ends with an object placed on the bench or pinned to the wall; the ruler fills visibly. |
| Professionalism without unnecessary formality | Editorial type (Markazi + Plex), restrained palette, precise ruler marks; copy stays short and spoken. |
| Confidence without exaggerated promises | Results are labelled «محاكاة جاهزة» in Blueprint; tool facts carry their check date or «[يُؤكَّد]». The success message names the next real step instead of praise. |
| Simplicity without visual emptiness | Space is filled with made things (photos of real making, the result object), not with gradients or blobs. |

## 2. Palette — roles

Light (paper) by default. **One accent at a time.** Clay is reserved for the primary action and the logo dot.

| Role | Name | Hex | Rule |
|---|---|---|---|
| Page background | Paper «ورق» | `#F4EEE3` | default surface |
| Cards, inputs | Sheet «صفحة» | `#FFFCF7` | a fresh sheet on the bench |
| Signature surface | Bench «طاولة» | `#E8DFCF` + edge `#D3C5AE` | trays and pegboards only; defined by its edge and shadows, never by colour alone |
| Step tag | Tape «شريط» | `#EFE2BF` | one tag per screen |
| Text | Ink «حبر» | `#221E1A` | body + headings |
| Secondary text | Graphite «رصاص» | `#655E54` | captions, meta (darkened from the brief's `#6B645A` so it also passes on Bench: 4.84:1) |
| Borders, ruler ticks | Line | `#857A6C` | UI boundaries ≥ 3:1 |
| Hairlines | Rule | `#D9CEBC` | decorative only, never the only cue |
| Primary action | Clay «طين» | `#A8481F` (pressed `#86391A`) | one per screen |
| Done, progress | Olive «زيتون» | `#4F5E27` | ruler fill, «تمّ», pins on done cards |
| Links, focus, simulation | Blueprint «مخطّط» | `#2A5674` | the technical counterweight |
| Feedback surfaces | Clay wash `#F7E4D8` · Olive wash `#E5E8D2` · Blueprint wash `#E0E8ED` | | text on them stays Ink |
| Dark surface (footer, dark logo, app icon) | Walnut `#221E1A` · Paper-dim `#CFC6B8` · Clay-light `#E58A5C` · Olive-light `#B7C77F` | | dark is never the default UI |

## 3. Contrast — every text/background pair used (WCAG 2.2, computed by `tools/contrast.py`)

Needs: 4.5:1 for text, 3:1 for UI components and graphics (https://www.w3.org/TR/WCAG22/). **45 pairs, 0 failing.** The one failing candidate found during design — Clay text on Bench, 4.40:1 — is banned: on the bench, Clay-coloured text uses Clay-deep `#86391A` (6.08:1).

| Foreground | Background | Use | Ratio | Needs | Result |
|---|---|---|---|---|---|
| ink `#221E1A` | paper `#F4EEE3` | body + headings on page | 14.33:1 | 4.5:1 | AAA |
| graphite `#655E54` | paper `#F4EEE3` | secondary text, captions | 5.54:1 | 4.5:1 | AA |
| clay `#A8481F` | paper `#F4EEE3` | text link-style action, step label | 5.04:1 | 4.5:1 | AA |
| olive `#4F5E27` | paper `#F4EEE3` | done label | 6.14:1 | 4.5:1 | AA |
| blueprint `#2A5674` | paper `#F4EEE3` | links, info | 6.78:1 | 4.5:1 | AA |
| ink `#221E1A` | sheet `#FFFCF7` | card + input text | 16.17:1 | 4.5:1 | AAA |
| graphite `#655E54` | sheet `#FFFCF7` | card secondary text, placeholder | 6.25:1 | 4.5:1 | AA |
| clay `#A8481F` | sheet `#FFFCF7` | card action text | 5.68:1 | 4.5:1 | AA |
| olive `#4F5E27` | sheet `#FFFCF7` | done text on card | 6.93:1 | 4.5:1 | AA |
| blueprint `#2A5674` | sheet `#FFFCF7` | links on card | 7.65:1 | 4.5:1 | AAA |
| ink `#221E1A` | bench `#E8DFCF` | text on the bench tray | 12.52:1 | 4.5:1 | AAA |
| graphite `#655E54` | bench `#E8DFCF` | captions on the bench | 4.84:1 | 4.5:1 | AA |
| clay-deep `#86391A` | bench `#E8DFCF` | action text on the bench (Clay text is never used on Bench) | 6.08:1 | 4.5:1 | AA |
| ink `#221E1A` | tape `#EFE2BF` | tag text (step tag «جرّب») | 12.85:1 | 4.5:1 | AAA |
| clay-deep `#86391A` | tape `#EFE2BF` | tag accent text / icon | 6.24:1 | 4.5:1 | AA |
| sheet `#FFFCF7` | clay `#A8481F` | primary button label | 5.68:1 | 4.5:1 | AA |
| white `#FFFFFF` | clay `#A8481F` | primary button label (white) | 5.81:1 | 4.5:1 | AA |
| sheet `#FFFCF7` | clay-deep `#86391A` | primary button pressed | 7.85:1 | 4.5:1 | AAA |
| sheet `#FFFCF7` | olive `#4F5E27` | done chip label | 6.93:1 | 4.5:1 | AA |
| sheet `#FFFCF7` | blueprint `#2A5674` | info chip label | 7.65:1 | 4.5:1 | AAA |
| ink `#221E1A` | clay-wash `#F7E4D8` | weak-attempt feedback text | 13.43:1 | 4.5:1 | AAA |
| clay-deep `#86391A` | clay-wash `#F7E4D8` | weak-attempt feedback title | 6.52:1 | 4.5:1 | AA |
| ink `#221E1A` | olive-wash `#E5E8D2` | success feedback text | 13.25:1 | 4.5:1 | AAA |
| olive `#4F5E27` | olive-wash `#E5E8D2` | success feedback title | 5.67:1 | 4.5:1 | AA |
| ink `#221E1A` | blueprint-wash `#E0E8ED` | simulation / info note text | 13.35:1 | 4.5:1 | AAA |
| blueprint `#2A5674` | blueprint-wash `#E0E8ED` | simulation label «محاكاة جاهزة» | 6.31:1 | 4.5:1 | AA |
| sheet `#FFFCF7` | ink `#221E1A` | mini-site button in result object | 16.17:1 | 4.5:1 | AAA |
| clay-deep `#86391A` | paper `#F4EEE3` | board numbers, station icons, emphasis | 6.96:1 | 4.5:1 | AA |
| blueprint `#2A5674` | bench `#E8DFCF` | link on the bench («تعمّق أكثر») | 5.92:1 | 4.5:1 | AA |
| sheet `#FFFCF7` | graphite `#655E54` | label on graphite swatch | 6.25:1 | 4.5:1 | AA |
| paper `#F4EEE3` | walnut `#221E1A` | text on dark surface | 14.33:1 | 4.5:1 | AAA |
| paper-dim `#CFC6B8` | walnut `#221E1A` | secondary text on dark | 9.79:1 | 4.5:1 | AAA |
| clay-light `#E58A5C` | walnut `#221E1A` | accent text on dark | 6.40:1 | 4.5:1 | AA |
| olive-light `#B7C77F` | walnut `#221E1A` | done on dark | 9.06:1 | 4.5:1 | AAA |
| line `#857A6C` | sheet `#FFFCF7` | input / card border | 4.11:1 | 3.0:1 | pass |
| line `#857A6C` | paper `#F4EEE3` | input border on page | 3.64:1 | 3.0:1 | pass |
| clay `#A8481F` | paper `#F4EEE3` | primary button shape on page | 5.04:1 | 3.0:1 | pass |
| clay `#A8481F` | bench `#E8DFCF` | primary button shape on bench | 4.40:1 | 3.0:1 | pass |
| olive `#4F5E27` | bench `#E8DFCF` | ruler progress fill on bench | 5.36:1 | 3.0:1 | pass |
| olive `#4F5E27` | sheet `#FFFCF7` | ruler progress fill on sheet | 6.93:1 | 3.0:1 | pass |
| line `#857A6C` | bench `#E8DFCF` | ruler ticks (empty) on bench | 3.18:1 | 3.0:1 | pass |
| blueprint `#2A5674` | paper `#F4EEE3` | focus ring on page | 6.78:1 | 3.0:1 | pass |
| blueprint `#2A5674` | sheet `#FFFCF7` | focus ring on card | 7.65:1 | 3.0:1 | pass |
| clay-light `#E58A5C` | walnut `#221E1A` | logo dot on dark | 6.40:1 | 3.0:1 | pass |
| clay `#A8481F` | paper `#F4EEE3` | logo dot on light | 5.04:1 | 3.0:1 | pass |

Not counted as text pairs: Bench vs Paper (1.1:1) and the Rule hairline are decorative; no information depends on them. Photos never carry body text; the «؟» on the "not sure" photo sits on a 90 % Sheet disc (Ink on Sheet).

## 4. Type system

| Use | Face (OFL) | Weight | Mobile size / line height | Desktop size / line height |
|---|---|---|---|---|
| Display (hero question) | **Markazi Text** (Arabic only via `unicode-range`) | 650 | 46 / 1.22 | 78 / 1.14 |
| H1 | Markazi Text | 650 | 38 / 1.28 | 56 / 1.2 |
| H2 (lesson question) | Markazi Text | 600–650 | 31 / 1.32 | 40 / 1.3 |
| H3 (card titles, UI headings) | **IBM Plex Sans Arabic** | 600 | 20 / 1.55 | 24 / 1.5 |
| Body | IBM Plex Sans Arabic | 400 | **18 / 1.8** | 19 / 1.85 |
| Small (meta, captions) | IBM Plex Sans Arabic | 400 | 16 / 1.7 | 16 / 1.7 |
| UI label | IBM Plex Sans Arabic | 500 | 16 / 1.4 | 16 / 1.4 |
| Button | IBM Plex Sans Arabic | 600 | 18 | 18 |
| Latin-only blocks | IBM Plex Sans | 400–600 | as body | as body |
| Files, prompts | IBM Plex Mono | 400–500 | 15 / 1.6 | 16 / 1.6 |
| Wordmark lockup Latin | Markazi Text Latin («Sanʿa») | 600 | logo only | logo only |

Rules:
- Markazi Text has a small Arabic eye: use it **only at 24 px and above** and only for headings. Body, labels and anything interactive use IBM Plex Sans Arabic. Tested side by side with Plex Arabic Bold as display (`previews/type-specimen-*.png`): Markazi reads warmer and more "written by a person"; Plex Bold reads colder and more like a dashboard.
- Latin inside Arabic headings (e.g. «Claude Code») falls through to IBM Plex Sans because the Markazi face is registered with an Arabic `unicode-range`. If Latin often appears in headings, add a heading-only Plex Sans face with `size-adjust: ~88%` to match Markazi's smaller Arabic.
- Body measure ≤ 34 em; no thin weights below 400; minimum text 15 px (mono meta) and 16 px for Arabic.
- Fonts load as real files (`font-display: block`); `tools/fontcheck.mjs` proves every face reports `loaded` and that text uses the intended first-choice family.

Spacing: 4-pt scale (4 8 12 16 24 32 48 64 96 128), gutters 20 / 32 / 56 px. Radii: tag 3, control 10, card 14, sheet 22. Shadows describe objects resting on a bench (`--shadow-rest`), lifted (`--shadow-lift`) and pinned (`--shadow-pinned`).

## 5. Logo

- **Wordmark «صَنعة»:** set in Markazi Text 700, converted to outlines with HarfBuzz (`tools/build_logo.py`), so the files need no font. The nun's dot is Markazi's own calligraphic dot (a square tilted at the pen angle), enlarged 18 % and drawn in Clay. Every other letter is Ink. Nothing is added: no swoosh, no badge.
- **Why the dot:** in Arabic calligraphy the dot made by the reed pen is the unit that measures every letter. Mastery starts with one dot; making starts with one piece. It is Arabic-native, it is literally *made by hand*, and it survives at 16 px.
- **Symbol / app icon:** the same dot resting on the start (right, RTL) of a long bench. v1 (centred dot hovering over a short bar) looked like an «eject» key and was rejected; v2 places the piece at the start of the bench with room left for what comes next (`src/logo/explore/`).
- **Lockup:** Arabic wordmark on the right, a hairline, Latin «Sanʿa» in Markazi Latin (same family, same stroke logic). Light and dark versions.
- **Minimum sizes:** wordmark 18 px tall (14 px fails: the dot merges), symbol 16 px. Clear space = the width of two dots.
- **Swap rule (brief §9):** the system is not tied to the word. Any name with a dotted letter takes the Clay dot on one dot, and the symbol stays as it is. **Tested** with «يصير» (board 03): same Markazi 700 outlines, the right-hand dot under the first ي becomes Clay (enlarged 12 %, because paired dots sit close), same hairline lockup with «Yseer», same symbol. `tools/build_logo.py` `swap_lockup()` builds any name in one call.
- Do not: colour the whole word; put a dot over ص (it would read ض); rotate or outline the wordmark; place it on busy photos.

## 6. Iconography, illustration, photography, motion

**Icons.** Line tools from a maker's workshop: brush (images), browser window (websites), film camera (video), three people (team — never robots), sheet with pen nib (content), folder (project), question mark (not sure), pencil (try), sliders (improve), arrows (next/back), check (done), push pin, copy, wrench, magnifier (go deeper). 24 px grid, 1.75 px stroke, round caps and joins, `currentColor`, one small solid accent at most. Direction-dependent icons carry `.icon--dir` and are mirrored with `[dir="rtl"] .icon--dir { transform: scaleX(-1) }`, so «التالي» points left and «رجوع» points right in Arabic. Forbidden: sparkle stars, robots, brains, circuits, wands, light bulbs.

**Illustration.** This route is photography-led. Illustration is limited to **blueprint drawings**: thin Blueprint lines (dashed for guides) on Sheet, used to explain structure — a file tree, an agent workflow, a page layout. No characters, no mascots, no decorative blobs.

**Photography.** Real hands making real things: sketching, arranging prints, a laptop on a working desk, a camera on a table, sticky notes on a wall, packaging, a coffee bar being set up. Warm natural light, uncluttered, overhead or three-quarter bench angles. No identifiable faces as hero images, no visible third-party logos, no posed "stock smiles". One grade for the whole family (`.ph { filter: saturate(.9) sepia(.06) contrast(1.02) }`). Unsplash under the Unsplash License, each logged in `ASSETS.md` (10 photos; `a-09-wall` is not used because the jacketed figure reads corporate; `a-04-video` has no archived photo page, so its licence must be re-checked on the live page before publication). Never an AI image presented as a photo; learner results are shown as objects on the bench labelled «محاكاة جاهزة» or with tool, model and date when real. Long-term: commission own photography of real learners' hands and real outputs (see risks).

**Motion — objects are placed, lifted and pinned.** Movement has weight and stops cleanly: ease-out, no bounce, no overshoot, no looping decoration.

| Principle | Use | Duration · easing · distance |
|---|---|---|
| Place «ضَع» | a new result or object appears on the bench | 420 ms · `cubic-bezier(.2,.8,.25,1)` · rises 14 px + fades in |
| Lift «اِرفع» | hover / select a tool or destination | 220 ms · `cubic-bezier(.3,.7,.4,1)` · −4 px (UI), shadow deepens |
| Pin «ثبّت» | finished work goes to the wall | 520 ms · `cubic-bezier(.25,.9,.3,1)` · rises, tilts −1.5°, pin drops in at ~350 ms |
| Measure «قِس» | progress | 420 ms · segment fills from the reading start (right in RTL) |
| Press | button | 120 ms · 1 px down |

**Reduced motion** (`prefers-reduced-motion: reduce`, implemented in `tokens.css` and `motion.html`): no travel, no tilt, no scale. Place → 180 ms fade; Lift → a 3 px Clay outline instead of movement; Pin → the card is already in place and the pin fades in; Measure → the segment appears with a fade. Feedback is never removed, only made still. `motion.html#rm` forces this mode for review; key frames of both modes are in `previews/motion-kf-*.png`.

## 7. Learning-card anatomy (a work card)

1. **Result photo** (16:10) — what you will make or made; real photo or labelled result.
2. **Tape tag** on the photo edge — the step, e.g. «جرّب» (Ink on Tape, −1.5°).
3. **Title** — the destination in Markazi 30 px («ابنِ موقعك بلغتك»).
4. **One instruction line** in Plex 18 px («اكتب في سطر واحد: ماذا يبيع مشروعك، ولمن؟»).
5. **Footer** — mini ruler «الخطوة 4 من 7» + **one action** (Clay primary when in progress, quiet button when new, «افتح» when done).
States: new · in progress · done (pinned, Olive check «تمّ»). One card = one action.

## 8. Risks (honest)

1. **Reads as artisan / coffee-shop / lifestyle** — warm paper + terracotta + craft photos is a familiar lifestyle palette, and the shared test example is a café, which amplifies it. Mitigation: crisp product UI objects on the bench, Blueprint as the technical counterweight, ruler precision, café only as learner content.
2. **Photography supply** — free photos of hands making things without faces or logos are limited and inconsistent; every new path needs new images. Mitigation: one CSS grade, strict art direction, and later a small own shoot of real learners' hands and real outputs.
3. **Markazi at small sizes** — its Arabic eye is small; misuse below 24 px hurts readability. Rule enforced in tokens (headings only).
4. **Beige-on-beige surfaces** — Bench vs Paper is 1.1:1; the bench is defined by its edge and object shadows. On poor screens the tray may disappear (no information is lost).
5. **Charm overuse** — rotated tags, pins and tape become cute if repeated. Rule: one tag per screen, pins only for finished work.
6. **Lower energy for a 15-year-old** — calm and editorial; may feel "grown-up". Mitigation: real results at large size and visible progress.
7. **«ما أعرف من وين أبدأ» falls below the fold on a 390×844 phone** (hero + 2×2 bench push it to ~1250 px). Next iteration: test it as the first full-width row of the bench.
8. **Name** — «صنعة» has a same-field conflict (lead update); the system survives the swap (board 03), but the concept's wordplay on «تصنع» is lost with another name.

## 9. Self-scores (1–10, honest)

| Criterion | Score | Why |
|---|---|---|
| Arabic readability | 8 | Plex Sans Arabic 18/1.8 body is clear on a 390 px phone; Markazi headings are warm and legible at ≥ 31 px; Markazi is not usable small. |
| Visual comfort | 8 | Warm paper, low glare, 14:1 text, generous space; risk of monotone beige. |
| Educational suitability | 8 | Bench / tag / ruler / pin each map to a learning action (place a result, name the step, measure progress, keep proof). |
| Memorability | 7 | The Clay dot and the bench symbol are simple and Arabic-native; the palette alone is not ownable. |
| Accessibility | 8 | 45 pairs ≥ AA, visible focus ring, 54 px targets, reduced-motion variant, RTL-mirrored icons; rotated tags need care. |
| Professional quality | 7 | Editorial and tidy; depends on photo curation to stay premium. |
| Mobile experience | 8 | Designed phone-first; sticky one-action footer; 2×2 bench + "not sure" row fits a 390 px screen. |
| Long-term scalability | 7 | Token-based and photo-led; photography is the bottleneck for new paths. |
| Distinctiveness | 6 | Unusual among AI schools (no dark, no purple, no AI imagery), but warm-craft is a common look in other categories. |
| «I can make this?» (first-time visitor) | 8 | The first screen shows hands, materials and five made objects with one button; nothing looks like code or a robot. |
