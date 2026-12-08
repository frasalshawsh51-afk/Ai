# Body-font test: IBM Plex Sans Arabic against Readex Pro for long paragraphs («للتعمّق»)

Run 2026-12-08 (Asia/Riyadh) by the design-system agent. Required by `brand/selected/SELECTION.md` fix 6.

## Method
- Page: `body-font.html` (this folder). One «للتعمّق» panel (Readex Pro heading, three paragraphs, 87 words, with `Claude Code`, `CLAUDE.md` and a number), the same text in three columns:
  1. Readex Pro 400, 18 px (19 px from 900 px), line height 1.75 — the school's UI face;
  2. IBM Plex Sans Arabic 400, 18 px (19 px), line height 1.8;
  3. Readex Pro 400, 17 px (18 px) — to check whether simply shrinking Readex would do the same (17 px Readex has about the same letter height as 18 px Plex: 85 × 17 ≈ 79 × 18, letter heights from `research/typography/TYPOGRAPHY.md`).
- Fonts: the subset WOFF2 files that ship (`brand/selected/fonts/`).
- Measured with `brand/selected/tools/measure.mjs` in Chromium and WebKit: rendered line boxes per paragraph (Range client rects), panel height, characters per line. Rendered with `tools/render.mjs` and inspected as images: `body-font-390.png`, `body-font-1280.png`.

## Results (identical in Chromium and WebKit; 0 px horizontal overflow)

| Column width | Face | Size | Lines | Panel height | Characters per line |
|---|---|---|---|---|---|
| 390 px phone (350 px text) | Readex Pro | 18 px | 16 | 589 px | 30 |
| 390 px phone | **IBM Plex Sans Arabic** | 18 px | **13** | **505 px** | **37** |
| 390 px phone | Readex Pro | 17 px | 16 | 562 px | 30 |
| 1280 px desktop, 3 columns (≈ 330 px text) | Readex Pro | 19 px | 16 | 654 px | 30 |
| 1280 px desktop | **IBM Plex Sans Arabic** | 19 px | **13** | **565 px** | **37** |
| 1280 px desktop | Readex Pro | 18 px | 16 | 628 px | 30 |

A first run with two wide desktop columns (≈ 520 px text) gave 10 lines for both faces: at wide measures and short paragraphs the difference disappears.

## What the images show
- Readex Pro paragraphs on a phone break after 4–5 words; the texture is dark and the rhythm choppy. Good for one to three sentences (a lesson screen), tiring for a 120-word panel.
- IBM Plex Sans Arabic carries 5–7 words per line, a lighter and more even texture, Latin (`Claude Code`) that matches its Arabic, and clear dots at 18 px. It sits well under a Readex Pro heading (no clash: Readex for the voice, Plex for reading).
- Shrinking Readex to 17 px saves **no** lines (16 → 16): its width, not its size, makes the lines long. It also breaks the 18 px body floor.

## Decision
- **Short texts and UI** (lesson screens with ≤ 45 words per paragraph, buttons, labels, cards, headings): **Readex Pro**, body 18/19 px, line height 1.75.
- **Long reading** («للتعمّق» panels, tool-card details, «عن المدرسة», any text block over about 60 words): **IBM Plex Sans Arabic** 400 (600 for emphasis), 18/19 px, line height 1.8, measure 38em. Token `--font-reading`.
- Cost: one extra file (38 KB, plus 42 KB only where 600 is used), loaded only on pages that use `--font-reading`.
- Watch: HalaGPT uses IBM Plex Sans Arabic as its body face (`brand/review/EVALUATION_INDEPENDENT.md` §1.4). It stays acceptable here because Plex only appears inside long reading panels; the identity rests on Readex Pro, the Naskh learner line and the connector.

Not tested: reading speed or comprehension with real learners (no user test took place); Android system rendering.
