# Route B «كلامك يصير شيئًا»: Words Become Things (working name «يصير» Yseer)

Owner: route B designer (visual identity and art direction). Version 1, 2026-12-08 21:10 (Asia/Riyadh).
Inputs: `docs/MASTER_DIRECTIVE.md` §3, §21, §22, §30; `brand/strategy/CREATIVE_BRIEF.md` §1–§9 (Territory B); `brand/strategy/BRAND_STRATEGY.md`; `brand/strategy/NAMES.md`; `research/typography/TYPOGRAPHY.md`; `learning/HOMEPAGE_IA.md` (labels only).
Status: a proposal for comparison with routes A and C. Nothing is published. The name «يصير» is a working hypothesis (trademark «غير متحقق», see `NAMES.md`).

**Boards for the owner** (1600×1000 PNG, `boards/`; 2× copies in `boards/2x/`; sources in `src/boards/`):
`01-concept-moodboard.png`, `02-palette-type.png`, `03-logo.png`, `04-mobile.png`, `05-desktop.png`, `06-cards-icons-motion.png`.

---

## 1. The idea in three lines

1. The learner's sentence is the material. They write one line in Arabic; the school shows which word made which part of the result.
2. The signature: a word in the sentence is tinted by its job (ماذا، لمن، الأسلوب) and a thin line joins it to the part of the result it changed.
3. The school speaks in a clean sans (Readex Pro); the learner writes in a Naskh (Noto Naskh Arabic). Results sit on a dark «stage», like work on a gallery wall; everything else is light.

Why this fits the product: directive §4 says the first abilities are «understanding what they want; expressing their ideas clearly; providing useful context … evaluating results … requesting improvements». Route B makes exactly those abilities visible. The feedback system is the same device: a missing part of the sentence is a dashed empty slot, and the result shows the matching empty place (`previews/feedback-weak-390.png`).

### How it answers each identity tension (directive §3)

| Tension | Route B on screen |
|---|---|
| Intelligence without complexity | One line of text is enough to start. Smartness is shown as a visible mapping (word → part of result), not as AI imagery or jargon. |
| Creativity without chaos | Colour is rationed: Cobalt for actions only; three pale tints for sentence parts; the creative colour lives inside the learner's result (the café page has its own warm palette). Lines are orthogonal, at most two per phone screen, and never cross. |
| Technology without intimidation | No robots, chips, glow, sparkles or chat bubbles. The «interface of AI» is a sentence and a result; the caret is the most familiar sign of writing there is. |
| Education without boredom | The lesson is an experiment: change a word, watch one part of the result change. Feedback is a gap to fill, not a red error. |
| Professionalism without unnecessary formality | Editorial type scale, strict grid, precise hairlines; copy in short sentences with light Saudi hooks where the brief allows. |
| Confidence without exaggerated promises | Every result carries «محاكاة جاهزة» in a dashed frame (dashed = prepared or not yet verified). Unverified tool facts carry the same dashed «[يُؤكَّد]». |
| Simplicity without visual emptiness | Space is filled with made things at a readable size (the café page, poster, storyboard, team board), not with decoration. |

## 2. The signature device: mark and connect

| Rule | Detail |
|---|---|
| Marking | A sentence part gets a tint behind the word plus a 2 px underline in the part's line colour. Text stays Ink. Parts: Mint «ماذا»، Sky «لمن»، Sand «الأسلوب». |
| Text cue, not colour alone | A row of tags («ماذا» «لمن» «الأسلوب») names the parts; a missing part is a dashed tag with «؟». Results carry crop-mark brackets in the same line colour. |
| Connector | 1.5 px line, orthogonal with 10 px rounded elbows; a 3.5 px dot under the word; it ends at the bracket of the changed region. Drawn by `src/connect.js` from real layout positions, after the fonts load. |
| Phone (390 px, RTL) | Route «down → across → down», at most two lines per screen. Ordering rule that prevents crossings: the word on the right goes to the region on the right; when targets sit in one column, the line from the lower word takes the lane closer to the result. Marks never wrap (`white-space: nowrap`). |
| Desktop | Route «down → across → up → into the region» from the text column to the stage beside it (`previews/home-1280.png`). |
| Missing part | Dashed slot in the sentence → dashed line → dashed empty region in the result. |
| Limits | Never more than three connectors on any screen (two on phones); never a grid of lines; no nodes or pads, so the device does not read as a circuit. |
| Beyond websites | Images: «الأسلوب» → palette and light of the poster. Video: «المشهد» → a storyboard frame. Agents: «الدور» → an agent card. Project files: a line in `CLAUDE.md` → the part of the page it governs. |

### The stage rule (keeps the UI light by default)

- The stage (`#14171C`) appears only behind a fresh result being presented, at most one per screen and at most about a third of the first viewport (home phone: about 30%, measured on `previews/home-390.png`).
- Never behind navigation, instructions, feedback or body text. History, thumbnails and learning cards show results on light frames (Mist), not on mini stages.
- There is no dark theme in this proposal. A user-chosen dark mode would be a separate, later decision.

## 3. Palette

Roles: Porcelain page, Paper surfaces, Ink text, Slate secondary text, **Cobalt** the only signal (caret, primary button, links, focus, current step), three sentence-part tints with deeper line colours, and the Stage for results. Cobalt never fills large areas; it is the colour of selected text and of the caret, which is the territory's metaphor.

| Role | Name | Hex | Token |
|---|---|---|---|
| Page background | Porcelain | `#F7F7F4` | `--porcelain` |
| Cards, fields | Paper | `#FFFFFF` | `--paper` |
| Quiet fills, tracks | Mist | `#EDEEE9` | `--mist` |
| Decorative hairlines only | Rule | `#D6D9D3` | `--rule` |
| Text, icons | Ink | `#12161C` | `--ink` |
| Secondary text | Slate | `#56606E` | `--slate` |
| Caret, action, link, focus | Cobalt | `#2251D1` (pressed `#1B44B3`) | `--cobalt` |
| Part «ماذا» | Mint tint / line | `#CDEDDC` / `#2B8A5C` | `--part-what` / `--line-what` |
| Part «لمن» | Sky tint / line | `#CFE8F4` / `#2B7DAF` | `--part-who` / `--line-who` |
| Part «الأسلوب» | Sand tint / line | `#F4E2BF` / `#A87314` | `--part-style` / `--line-style` |
| Result stage | Stage / raised | `#14171C` / `#1F242B` | `--stage` |
| Text on stage | Porcelain / Muted | `#F7F7F4` / `#A3ABB6` | `--on-stage` |
| Caret on stage | Cobalt on stage | `#8DAAF7` | `--cobalt-on-stage` |

The café result uses its own palette (`#F3EBDD`, `#2B1D14`, `#6B4A33`, `#8A4B2A`, `#E7D6BD`): it is the learner's made thing, not the school's UI.

### Contrast (every pair used)

Computed with `tools/contrast.py` (WCAG 2.x relative-luminance formula; thresholds from WCAG 2.2: 4.5:1 normal text, 3:1 large text and UI components, https://www.w3.org/TR/WCAG22/). Text pairs are held to 4.5:1 even when large.

| Foreground | Background | Use | Ratio | Needs | Pass |
|---|---|---|---|---|---|
| ink `#12161C` | porcelain `#F7F7F4` | body text, headings | 16.91:1 | 4.5:1 | yes |
| ink `#12161C` | paper `#FFFFFF` | text on cards and fields | 18.15:1 | 4.5:1 | yes |
| ink `#12161C` | mist `#EDEEE9` | text on quiet fills | 15.56:1 | 4.5:1 | yes |
| slate `#56606E` | porcelain `#F7F7F4` | secondary text, labels | 5.94:1 | 4.5:1 | yes |
| slate `#56606E` | paper `#FFFFFF` | secondary text on cards | 6.38:1 | 4.5:1 | yes |
| slate `#56606E` | mist `#EDEEE9` | secondary text on fills, storyboard numbers | 5.47:1 | 4.5:1 | yes |
| cobalt `#2251D1` | porcelain `#F7F7F4` | links, step label «جرّب» | 6.18:1 | 4.5:1 | yes |
| cobalt `#2251D1` | paper `#FFFFFF` | links on cards | 6.63:1 | 4.5:1 | yes |
| white `#FFFFFF` | cobalt `#2251D1` | primary button label | 6.63:1 | 4.5:1 | yes |
| white `#FFFFFF` | cobaltpress `#1B44B3` | primary button, pressed | 8.32:1 | 4.5:1 | yes |
| paper `#FFFFFF` | ink `#12161C` | selected chip label | 18.15:1 | 4.5:1 | yes |
| ink `#12161C` | mint `#CDEDDC` | sentence part «ماذا» (Mint tint) | 14.47:1 | 4.5:1 | yes |
| ink `#12161C` | sky `#CFE8F4` | sentence part «لمن» (Sky tint) | 14.26:1 | 4.5:1 | yes |
| ink `#12161C` | sand `#F4E2BF` | sentence part «الأسلوب» (Sand tint) | 14.24:1 | 4.5:1 | yes |
| onstage `#F7F7F4` | stage `#14171C` | text on the result stage | 16.74:1 | 4.5:1 | yes |
| onstagemuted `#A3ABB6` | stage `#14171C` | secondary text on the stage | 7.75:1 | 4.5:1 | yes |
| cobaltstage `#8DAAF7` | stage `#14171C` | links / caret on the stage | 7.89:1 | 4.5:1 | yes |
| onstage `#F7F7F4` | stageraise `#1F242B` | text on raised stage panels | 14.54:1 | 4.5:1 | yes |
| cink `#2B1D14` | cbg `#F3EBDD` | café result: headline (own palette) | 13.77:1 | 4.5:1 | yes |
| csoft `#6B4A33` | cbg `#F3EBDD` | café result: nav, sub-line | 6.69:1 | 4.5:1 | yes |
| csoft `#6B4A33` | paper `#FFFFFF` | café result: eyebrow «مكان هادئ للمذاكرة» | 7.92:1 | 4.5:1 | yes |
| white `#FFFFFF` | cbtn `#8A4B2A` | café result: button | 6.73:1 | 4.5:1 | yes |
| cink `#2B1D14` | paper `#FFFFFF` | café result: strip labels | 16.30:1 | 4.5:1 | yes |
| lwhat `#2B8A5C` | porcelain `#F7F7F4` | connector / bracket «ماذا» on the page | 4.00:1 | 3.0:1 | yes |
| lwhat `#2B8A5C` | paper `#FFFFFF` | connector on cards | 4.29:1 | 3.0:1 | yes |
| lwhat `#2B8A5C` | stage `#14171C` | connector crossing the stage | 4.19:1 | 3.0:1 | yes |
| lwhat `#2B8A5C` | cbg `#F3EBDD` | bracket on the café page | 3.63:1 | 3.0:1 | yes |
| lwhat `#2B8A5C` | mint `#CDEDDC` | underline on its own tint | 3.42:1 | 3.0:1 | yes |
| lwho `#2B7DAF` | porcelain `#F7F7F4` | connector / dashed slot «لمن» | 4.20:1 | 3.0:1 | yes |
| lwho `#2B7DAF` | paper `#FFFFFF` | dashed slot inside the field, weak-note icon | 4.51:1 | 3.0:1 | yes |
| lwho `#2B7DAF` | stage `#14171C` | connector crossing the stage | 3.98:1 | 3.0:1 | yes |
| lwho `#2B7DAF` | cbg `#F3EBDD` | bracket / empty region on the café page | 3.81:1 | 3.0:1 | yes |
| lwho `#2B7DAF` | sky `#CFE8F4` | underline on its own tint | 3.54:1 | 3.0:1 | yes |
| lstyle `#A87314` | porcelain `#F7F7F4` | connector / dashed slot «الأسلوب» | 3.82:1 | 3.0:1 | yes |
| lstyle `#A87314` | paper `#FFFFFF` | dashed slot on cards | 4.10:1 | 3.0:1 | yes |
| lstyle `#A87314` | stage `#14171C` | connector crossing the stage | 4.39:1 | 3.0:1 | yes |
| lstyle `#A87314` | cbg `#F3EBDD` | bracket on a result | 3.46:1 | 3.0:1 | yes |
| lstyle `#A87314` | sand `#F4E2BF` | underline on its own tint | 3.21:1 | 3.0:1 | yes |
| cobalt `#2251D1` | porcelain `#F7F7F4` | focus ring, caret, progress «now» | 6.18:1 | 3.0:1 | yes |
| cobaltstage `#8DAAF7` | stage `#14171C` | caret on the stage, dark logo caret | 7.89:1 | 3.0:1 | yes |
| ink `#12161C` | porcelain `#F7F7F4` | field border, progress «done», sheet rule | 16.91:1 | 3.0:1 | yes |
| slate `#56606E` | paper `#FFFFFF` | chip border, dashed «محاكاة جاهزة» border on light | 6.38:1 | 3.0:1 | yes |
| onstagemuted `#A3ABB6` | stage `#14171C` | dashed «محاكاة جاهزة» border on the stage | 7.75:1 | 3.0:1 | yes |

43 pairs, 0 below the WCAG 2.2 AA threshold.

Notes: the Rule hairline (`#D6D9D3`) is decorative and never the only boundary of a control (fields use an Ink border, chips a Slate border). The progress bar is also given as text («الخطوة 4 من 7»). Tints are backgrounds only; their text is always Ink.

## 4. Type system: two voices

| Voice | Face (OFL) | Use | Why |
|---|---|---|---|
| The school | **Readex Pro** (variable wght 160–700, HEXP axis) | display, headings, UI, body, Latin tool names | Lead's phone test: large letter height (85) and open forms; built-in Latin, so `Claude Code` sits naturally in Arabic lines. |
| The learner | **Noto Naskh Arabic** (wght 400–700) | only the sentence the learner writes (and examples of it) | «Your words look like writing». Lead's test: most comfortable for reading. No Latin glyphs: Latin falls back to Readex Pro on purpose (`--font-learner`). |
| Files and commands | **JetBrains Mono** | `README.md`, `CLAUDE.md`, commands, specs | Clear 0/O and l/1; always set LTR and isolated. |

Sizes (px; line-height; weight). Phone values are the floor; desktop applies from 900 px.

| Role | Phone | Desktop | Line height | Weight |
|---|---|---|---|---|
| Display (hero question) | 36 | 64 | 1.30 / 1.20 | 700 |
| H1 | 30 | 44 | 1.35 / 1.25 | 700 |
| H2 | 24 | 32 | 1.40 / 1.35 | 600 |
| H3 | 20 | 24 | 1.45 / 1.40 | 600 |
| Lesson instruction | 24 | 24 | 1.5 | 600 |
| Body | **18** | 19 | 1.75 | 400 |
| Learner sentence (Naskh) | 24 | 34 | 1.85 / 1.75 | 500 |
| Small, captions | 15 | 15 | 1.6 | 400 |
| UI labels, chips | 16 | 16 | 1.4 | 500–600 |
| Buttons | 17 | 17 | 1.2 | 600 |
| Tags, stage labels (minimum) | 14 | 14 | 1.0 | 500 |
| Mono | 15 | 15 | 1.6 | 400 |

Tested in this route: all four faces load in the renders (`previews/qa-fonts-1280.png`: `document.fonts.check` = true, and widths differ from the system fallback). Arabic body stays at 18 px on phones as the lead's test recommends; Readex Pro costs about 40% more lines than IBM Plex Sans Arabic, which is acceptable because a lesson screen holds one idea and at most three sentences. For long «تعمّق أكثر» text, IBM Plex Sans Arabic is the fallback to test. No weight below 400 for text. No «·» next to numbers (typography finding 5); dates are isolated LTR (`<bdi dir="ltr">2026-12-08</bdi>`).

## 5. Logo

- **Wordmark:** «يصير» set in Readex Pro at weight 600 with the HEXP (expansion) axis at 60, which stretches the connections like a word still being written. A Cobalt **caret** stands at the end of the word (on its left, where an Arabic caret sits after typing). The name is a verb; the caret makes it a verb happening now. In motion the caret blinks; in print it is solid.
- **Lockup:** wordmark + «Yseer» (Readex Pro 500) right-aligned beneath. Light and dark versions (`src/logo/yseer-wordmark-*.svg`, `yseer-lockup-*.svg`).
- **Symbol / app icon:** «ي» + caret on Porcelain (light) or Stage (dark), `yseer-icon-*.svg`; a heavier small-size variant `yseer-favicon-*.svg` for 16–32 px.
- **Minimum size (board 03, checked at real pixels):** the wordmark reads at 16 px height; the favicon variant is recognisable at 16 px; the standard icon needs 24 px.
- **Swappable:** if the name changes, set the new word in the same face and axis values and keep the caret; nothing else in the system depends on the letters.
- **Construction:** outlines come from the OFL font via HarfBuzz (`hb-view`) and `tools/outline.py`; composition in `tools/make_logo.py`. It is a typographic concept, not a final custom-drawn logotype: kerning and the caret gap need a type designer's pass.

## 6. Iconography, illustration, photography, motion

**Icons** (`src/icons.svg`, 18 symbols): 24 px grid, 1.75 stroke, round caps and joins, no fills, `currentColor`. Text lines inside icons start from the right. «التالي» points left and «رجوع» points right in the Arabic UI; in a Latin context they are mirrored (`transform: scaleX(-1)`). Media «play» is not mirrored. Set: images, website, video, agents, content, project, not-sure (an Arabic «؟»), try (caret + lines), improve (sliders), next, back, done, tool, copy, file, preview, link (word → thing, the device as an icon), menu.

**Illustration:** none as decoration. The only drawings are the made results themselves (café page, poster, storyboard, team board), flat vector, in the result's own palette, always inside a «محاكاة جاهزة» frame. No characters or mascots.

**Photography:** only inside results (for example a real coffee photo on the café page a learner built), from Unsplash under the Unsplash License, logged in `ASSETS.md`, no visible brands. **Not done in this pass:** Unsplash blocked this machine (details and candidate photos in `ASSETS.md`), so the café result uses own vector art. Grade when added: natural light, warm but not orange, no heavy filters; the photo stays inside the result frame.

**Motion** (`src/motion.html`, key frames on board 06): motion explains a change, then stops.

| Step | What moves | Duration / easing |
|---|---|---|
| 1 Write | caret blinks (starts solid for 2.4 s) | 1060 ms cycle, `steps(1)` |
| 2 Mark | the tint sweeps across the word from its start (right) to its end | 220 ms, `cubic-bezier(.2,.7,.2,1)` |
| 3 Connect | the line draws from the word to the region | 320 ms, same ease-out; 380 ms stagger between lines |
| 4 Change | only the changed region fades and rises 6 px into place | 280 ms fade, 360 ms settle |
| Total | under 1.4 s; everything else on screen stays still | |

**Reduced motion** (`prefers-reduced-motion: reduce`, set in `tokens.css`, `base.css`, `connect.js`, `motion.html`): no typing sequence, no sweep, no drawing, no blinking; tints and lines appear at once; the changed region cross-fades in 120 ms.

## 7. Learning card and tool card

**Learning card (a sentence card)**, `src/cards.html`, `previews/cards-*.png`:
1. Overline: path name and the part tags (a missing part shows as a dashed tag).
2. The learner's sentence in Naskh, with tinted parts.
3. The result on a light Mist frame, with «محاكاة جاهزة» (or tool, model and date for a real output) and the version.
4. One improvement: «حسّن خطوة واحدة: أضف [الأسلوب؟] …» with one quiet button «حسّن».

**Tool card «Claude Code»:** name and path; «ماذا يفعل؟» and «متى تستخدمه؟» from `research/tools/tools.json` (verified 2026-12-08, source line on the card); «هل يحتاج حسابًا؟ [يُؤكَّد]» with the dashed «not verified» marker; one primary action, one quiet action.

## 8. Component foundations (in `src/base.css`, `src/lesson.css`)

Writing sheet (no box, an Ink baseline) on home; a bordered field inside lessons; part marks; dashed slots; tags; connector layer; region brackets; stage with «محاكاة جاهزة»; primary and quiet buttons (52 px high, 48 px minimum touch target); toggle chips («كلامك يصير: موقع، صورة، مشهد»); 7-segment progress that fills from the right; feedback notes (a weak note has a Sky edge and a «؟» icon; success has an Ink edge and a check); focus ring = 2 px Porcelain gap + 2 px Cobalt.

## 9. Files

| Path | What |
|---|---|
| `src/tokens.css` | colours, type scale (phone + desktop), spacing, radii, lines, shadows, motion durations and easings, reduced motion |
| `src/fonts.css` | `@font-face` (relative paths to `brand/assets/fonts/`) |
| `src/base.css`, `src/lesson.css`, `src/results.css` | components, lesson layout, made-result mocks |
| `src/connect.js` | the connector |
| `src/home.html` | homepage, responsive (phone + desktop) |
| `src/lesson-try.html` | lesson step «جرّب» |
| `src/feedback-weak.html`, `src/feedback-success.html` | feedback states |
| `src/cards.html` | tool card «Claude Code» and learning card |
| `src/motion.html` | live motion demo with reduced-motion support and a replay button |
| `src/icons.svg` | 18 icons (inlined into pages by `tools/build.py`, because `file://` pages cannot load an external sprite) |
| `src/logo/` | wordmark, lockup, icon, favicon (light and dark), `explore/` raw outlines |
| `src/qa-fonts.html` | font-loading check |
| `previews/` | every screen at 390 and 1280 (`home-full-*` = full page), `motion-*` is a mid-animation snapshot (deterministic frames are on board 06) |
| `tools/` | contrast, outline, logo, board and copy scripts; `contrast-table.md`; `copy/` extracted Arabic text |

## 10. Verification

- Horizontal overflow: 0 px for every screen at 390 and 1280 and every board at 1600 (`tools/render.mjs` output).
- Fonts: loaded in Chromium renders (`previews/qa-fonts-1280.png`).
- Contrast: 43 pairs, all at or above WCAG 2.2 AA (table above). Lowest text pair 5.47:1 (Slate on Mist); lowest UI pair 3.21:1 (Sand line on its own tint).
- Copy: Arabic text of all 12 pages extracted (`tools/extract_copy.py`) and checked with `check_copy.py --type any`: 0 errors. Remaining warnings are intentional: the owner's dialect line «ما أعرف من وين أبدأ», repeated words between the page title and the H1, and repeated text across the five motion key frames.
- Every PNG in `previews/` and `boards/` was opened and inspected as an image. Fixes made after inspection: connector containing block, connector timing after font load, crossing lines on desktop and on boards 01 and 06, date direction, «[يُؤكَّد]» marker colour, hex-code direction on board 02, a dark block outside a result on board 01.
- Not done: no human testing; no screen-reader test; no WebKit render; no photos (blocked).

## 11. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Looks like a chat or prompt tool | No input box with a send arrow and no bubbles on the home page: the sentence is typeset on a writing line, and the result is shown large beside it. Keep the made result at least as big as the sentence on every key screen. |
| The stage turns into a dark UI | Stage rule (§2): results only, one per screen, about a third of the viewport at most; thumbnails on light frames. A reviewer should reject any dark panel that does not hold a result. |
| Connectors become clutter or cross on real content | Two lines per phone screen, routing rules in §2, marks never wrap. Dynamic text can still wrap badly: in the product, fall back to «one line at a time» (the active part only) when the router detects a crossing. |
| Connectors look like circuits | No pads, no grids, at most three lines, rounded elbows, colours from the sentence tints. |
| Austere for a 15-year-old | Warmth comes from the results (the café page palette), the blinking caret and short Saudi hooks; consider a slightly larger, friendlier result set for younger learners. |
| Readex Pro body is space-hungry | Lesson screens hold one idea; test IBM Plex Sans Arabic for long «تعمّق أكثر» text. |
| Cobalt is common in tech brands | It is never a fill colour for large areas; the identity rests on the tinted sentence and the caret, not on the blue. |
| «يصير» name risks (Yesser look-alike in Latin; «ما يصير» as a scold; a verb as a noun) | From `NAMES.md`. The system is built so the word can be swapped (§5). |
| Accessibility of the mapping | The lines are visual, so `connect.js` also writes a visually hidden list for each scope (««للطلاب» صنعت: مكان هادئ للمذاكرة»; for a missing part: «ينقص سطرك: لمن؟ …»). Not yet tested with VoiceOver or TalkBack. |
| Engineering cost | `connect.js` is about 90 lines and measures real layout; it must re-run on font load and resize (done) and on content change. |

## 12. Honest self-scores (1–10)

| Criterion | Score | Why |
|---|---|---|
| Arabic readability | 8 | 18 px Readex body with a large letter height; Naskh 24 px for the learner's line; Latin isolated. Readex paragraphs run long. |
| Visual comfort | 8 | Light, calm, one signal colour. The stage is a heavy dark block on the phone home (about 30% of the first screen). |
| Educational suitability | 9 | The device teaches the core skill (say what, for whom, in which style) and the feedback is the same device. |
| Memorability | 7 | Tinted sentence + line + caret is a clear combination, but highlights and carets are familiar UI motifs. |
| Accessibility | 7 | All 43 pairs pass AA, text cues for every colour, reduced motion, visible focus, a hidden text list for every connector. No screen-reader or keyboard test run yet. |
| Professional quality | 8 | Editorial grid and type at product-site level; results are simple vectors because photos were blocked. |
| Mobile experience | 8 | Designed at 390 first; question, sentence, result and CTA fit the first screen; the hero is dense. |
| Long-term scalability | 8 | Same device for images, video, agents and project files; a small token set. Needs routing care with real dynamic text. |
| Distinctiveness | 7 | I have not seen the sentence-to-result mapping used as a school identity (assessment, no market review in this pass). Blue accents are common. |
| «I can make this» for a first-time visitor | 8 | One ordinary sentence visibly becomes a page within the first screen; the weak-attempt state says what is missing instead of «wrong». |
