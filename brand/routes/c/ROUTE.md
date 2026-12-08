# Route C: «من الخربشة إلى المنتج» Scribble to Shipped

Working name: **«سوّي» Sawwi**. Owner: `brand-route-c`. Version 1, 2026-12-08 (Asia/Riyadh).
Note on the name: the task called this route «نبني». `CREATIVE_BRIEF.md` v1.1 and `NAMES.md` §4.4 replaced it with «سوّي» because nabni.sa is registered to «شركة نبني لخدمات الأعمال». This route follows the brief. The logo system is built so the name can change; board 03 shows «نَبني» and «صَنعة» in the same system. Trademark status of every name: «غير متحقق».

## 1. Concept

**Every project starts as a scribble and gets sharper with each step.** The learner's progress is shown as fidelity (scribble, then draft, then a finished page), not as points.

**The mentor's pen on your work.** The marker drawings are the mentor's hand beside you («معلّم الصنعة»). The pen sketches your idea, circles what to improve, adds the missing word and ticks what is done. Each drawn line has one of those jobs; none of them is decoration.

**Two layers that never mix.**
1. *The crisp layer* is where the learner reads and acts: real type, straight edges, hairlines, large targets, AA contrast. Fields, buttons, feedback, cards and tool facts are always crisp.
2. *The marker layer* sits at the edges: sketches in thumbnails, notes in the margin, an arrow, a highlighter swipe behind one word. It never sits under body text and never carries information that the crisp layer does not also give.

That rule is the answer to the brief's main risk («childish / messy»). The illustration has a job and a place, so a designer or a business owner sees a precise product with a human hand on it, not a doodle site.

**Signature device: the stroke that cleans up.** A marker line snaps into a precise UI edge when a step succeeds: the scribbled box becomes the real button, the scribbled shadda becomes the logo. On the homepage the chosen path's scribble is already cleaned into a real preview.

## 2. How the route answers each identity tension

| Tension | Route C on screen |
|---|---|
| Intelligence without complexity | One task per screen («اكتب في سطر واحد»). The mentor's note says one thing («سطر واحد يكفي»). Tool facts stay in a crisp card with three questions. |
| Creativity without chaos | Creative energy lives in the marker layer, inside fixed places (thumbnails, margins, one highlight per heading). The grid, type and buttons stay strict. One accent colour per screen. |
| Technology without intimidation | No robots, chips, circuits or sparkles. AI appears only as what it helps you make: a café page that grows from a sketch. The agents path is drawn as three task notes handing work on, not as a machine. |
| Education without boredom | The interface shows the learner's attempt being marked like a teacher's notebook: red caret where the missing word goes, green tick when done. Progress is a line being inked. |
| Professionalism without unnecessary formality | Product-grade UI (Rubik, hairlines, 8-point spacing, real photo inside the result). Warmth comes from Ruqʿa notes and short Saudi-familiar hooks, not from loose layout. |
| Confidence without exaggerated promises | Every result carries the dashed «محاكاة جاهزة» label. Tool facts show their source date; the account question shows «[يُؤكَّد]». Success copy names the made thing and the next step only. |
| Simplicity without visual emptiness | White space is filled with purposeful drawings: the five scribbles are the five destinations; the sketch behind the finished page is the promise in one image. |

## 3. Palette: «علبة أقلام المعلّم» (the mentor's pen case)

Each colour is a pen with one job. The learner learns the code once: yellow is your idea, red is what to improve, green is done, blue is guidance.

| Token | Name | Hex | Role |
|---|---|---|---|
| `--c-paper` | ورق Warm White | `#FFFCF5` | page background |
| `--c-surface` | Surface | `#FFFFFF` | cards, panels (crisp layer) |
| `--c-paper-2` | مسودة Sketch band | `#F6F0E2` | where drawings live (thumbnails, sketch bands) |
| `--c-ink` | حبر Marker Black | `#1C1C1C` | text, lines, outlines |
| `--c-ink-2` | Secondary ink | `#57524A` | secondary text |
| `--c-line` / `--c-line-strong` | Hairline / Input border | `#E6DFD0` / `#8C8476` | dividers (decorative) / field borders (3:1) |
| `--c-sun` | فكرتك Sunflower | `#FFC531` | highlighter: your idea, the start, primary button fill. **Never text on light.** |
| `--c-tomato` | حسّن Tomato | `#C8372A` | red pen: what to improve |
| `--c-green` | تمّ Green | `#157A45` | green pen: done |
| `--c-sky` | إرشاد Sky | `#1F6FC0` | blue pencil (the illustrator's non-photo blue): guides, links, focus ring |
| tints | idea / improve / done / guide | `#FFF0C2` / `#FEEFEC` / `#E2F2E8` / `#ECF4FC` | panel backgrounds |
| `sheet` | Sketch paper | `#FBF6EA` | paper sheet behind drawings |

Changed from the brief's hypothesis: tomato and sky tints were lightened (`#FCE6E2` → `#FEEFEC`, `#E4EFFA` → `#ECF4FC`) because the first values gave 4.35:1 and 4.40:1 for their own label text. Dark mode is not the default; the dark logo and a dark band are the only dark uses.

### WCAG 2.2 contrast for every text/background pair used

Computed with `src/scripts/contrast.py` (WCAG relative-luminance formula). **36 pairs, 0 failing.**

| Foreground | Background | Use | Ratio | Needs |
|---|---|---|---|---|
| ink `#1C1C1C` | paper `#FFFCF5` | body text, headings | 16.63:1 | 4.5 |
| ink | surface `#FFFFFF` | text on cards | 17.04:1 | 4.5 |
| ink | paper-2 `#F6F0E2` | text in sketch band | 15.00:1 | 4.5 |
| ink | sunflower `#FFC531` | primary button label, highlighted word | 10.78:1 | 4.5 |
| ink | sun-tint `#FFF0C2` | learner's idea field | 15.01:1 | 4.5 |
| ink | tomato-tint `#FEEFEC` | text in «improve» panel | 15.23:1 | 4.5 |
| ink | green-tint `#E2F2E8` | text in «done» panel | 14.69:1 | 4.5 |
| ink | sky-tint `#ECF4FC` | text in info panel | 15.35:1 | 4.5 |
| ink-2 `#57524A` | paper | secondary text | 7.56:1 | 4.5 |
| ink-2 | surface | secondary text on cards | 7.75:1 | 4.5 |
| ink-2 | paper-2 | secondary text in sketch band | 6.82:1 | 4.5 |
| ink-2 | sun-tint | hint inside idea field | 6.82:1 | 4.5 |
| ink-2 | green-tint | caption in «done» panel | 6.68:1 | 4.5 |
| tomato `#C8372A` | paper | «improve» text | 5.08:1 | 4.5 |
| tomato | surface | «improve» label on cards | 5.20:1 | 4.5 |
| tomato | tomato-tint | «improve» label in its panel | 4.65:1 | 4.5 |
| green `#157A45` | paper | «done» text | 5.25:1 | 4.5 |
| green | surface | «done» label on cards | 5.38:1 | 4.5 |
| green | green-tint | «done» label in its panel | 4.64:1 | 4.5 |
| white `#FFFFFF` | green | success button label | 5.38:1 | 4.5 |
| sky `#1F6FC0` | paper | links, blue-pencil notes | 5.01:1 | 4.5 |
| sky | surface | links on cards | 5.13:1 | 4.5 |
| sky | sky-tint | «[يُؤكَّد]» label | 4.62:1 | 4.5 |
| paper | ink | dark band, dark logo | 16.63:1 | 4.5 |
| sunflower | ink | highlight on dark band | 10.78:1 | 4.5 |
| tomato | paper-2 | red-pen note in sketch band | 4.58:1 | 4.5 |
| sky | paper-2 | blue-pencil note in sketch band | 4.52:1 | 4.5 |
| green | paper-2 | green-pen note in sketch band | 4.74:1 | 4.5 |
| tomato | sun-tint | red-pen note on the learner's idea («لمن؟») | 4.58:1 | 4.5 |
| ink | sheet `#FBF6EA` | text on sketch paper | 15.80:1 | 4.5 |
| ink-2 | sheet | secondary text on sketch paper | 7.18:1 | 4.5 |
| line-strong `#8C8476` | surface | input border (non-text) | 3.70:1 | 3.0 |
| line-strong | paper | input border on page (non-text) | 3.61:1 | 3.0 |
| sky | paper | focus ring (non-text) | 5.01:1 | 3.0 |
| ink | sunflower | button outline vs fill (non-text) | 10.78:1 | 3.0 |
| ink | paper | sunflower button outline vs page (non-text) | 16.63:1 | 3.0 |

Reference only, never used for text: sunflower on paper 1.54:1. The Ruqʿa notes on tints are also ≥ 24 px bold (large text, needs 3:1), so their margin is wider than the table shows.

## 4. Type system

Tested at 390 px in Chromium (`tmp/typetest.html`, rendered and inspected), using the lead's phone test in `research/typography/TYPOGRAPHY.md`.

| Role | Face (OFL) | Weight | Mobile size / line height | Desktop size / line height |
|---|---|---|---|---|
| Display (hero) | Baloo Bhaijaan 2 | 800 | 40 / 1.25 | 64 / 1.15 |
| H1 | Baloo Bhaijaan 2 | 800 | 32 / 1.3 | 44 / 1.2 |
| H2 | Baloo Bhaijaan 2 | 700 | 26 / 1.35 | 32 / 1.3 |
| H3 | Rubik | 600 | 21 / 1.45 | 24 / 1.4 |
| Lesson instruction (lead) | Rubik | 500 | 20 / 1.6 | 21 / 1.6 |
| Body | Rubik | 400 | **18 / 1.75** | 19 / 1.75 |
| Small (captions, meta) | Rubik | 400 | 16 / 1.6 | 16 / 1.6 |
| UI labels, buttons | Rubik | 500–600 | 17–18 / 1.3 | 17 / 1.3 |
| Status label («محاكاة جاهزة») | Rubik | 600 | 15 / 1.3, short words only | 15 / 1.3 |
| Mentor's note | Aref Ruqaa | 700 | ≥ 26 (never below 24) | 30 |
| Latin | Rubik (same family, designed Latin) | as Arabic role | | |
| Latin notes | Caveat | 600 | English material only | |
| Code blocks (future) | JetBrains Mono | 400 | utility only | |

Decisions and evidence:
- **Baloo Bhaijaan 2 for headings** (not Rubik 800): in the side-by-side test the Arabic curves of Baloo are warmer and its «سوّي» outlines are better drawn; Rubik 800 looked mechanical. Baloo is used only ≥ 24 px, so its playfulness stays in headings.
- **Rubik for body and UI**: the lead's test gives 6 lines for the test paragraph at 18 px (Plex 5, Readex 7) and notes «slightly tight joins at 16 px». So Arabic body is 18 px on phones, 16 px only for captions, and labels at 15 px are limited to two-word statuses.
- **Aref Ruqaa** is the handwriting most Saudi learners write themselves, so the notes read as a person, not a font. Only ≥ 24 px; never for instructions.
- Latin tool and file names sit inside Arabic lines with `unicode-bidi: isolate` (`.ltr`, `.file`). Dates are wrapped in `<bdi dir="ltr">` (without it «2026-12-08» flipped to «08-12-2026» in the first render).
- No middle dot «·» next to numbers in Arabic UI (lead's finding 5); board labels use «،».
- Four families sounds like many. In practice the learner meets two (Baloo for headings, Rubik for everything else); Ruqʿa appears as short notes; Caveat and the mono are reserves.

## 5. Logo concept

**«سوّي» with a hand-drawn shadda.** The letters are Baloo Bhaijaan 2 ExtraBold, shaped with HarfBuzz and converted to paths (`src/scripts/build_logo.py`). The shadda is replaced by a marker stroke drawn in red pen: written right to left, wide and low with rounded valleys, a short middle tooth and a lifted left tip, so it reads as a shadda and not as a Latin «w».

Why it fits:
- «سوّى الشيء» means he shaped it and made it right. The shadda is the mentor's mark that makes the word right, as a teacher adds the missing diacritic in red ink. Arab learners know this gesture from school.
- The shadda strengthens a letter (تشديد), as practice strengthens a skill.
- It holds both layers of the identity in one mark: a crisp printed word (the product) with one human pen stroke (the mentor).
- Bilingual: the shadda doubles the «و»; in Latin the double is «ww». The Latin «sawwi» carries the same mark over «ww».

**Symbol / app icon «ـّـ».** The shadda over a crisp kashida (tatweel), the way Arabic shows a diacritic on its own. Sunflower square with ink (light), ink square with sunflower and paper (dark). Without the kashida the mark read as a «W»; with it, it reads as Arabic.

Files (`src/logo/`): `sawwi-wordmark-light.svg`, `sawwi-wordmark-dark.svg`, `sawwi-lockup-light.svg`, `sawwi-lockup-dark.svg` (Arabic + Latin), `sawwi-latin-light.svg`, `sawwi-symbol-light.svg`, `sawwi-symbol-dark.svg`, swap tests `swap-nabni.svg`, `swap-san3a.svg`, and the stroke centre lines for animation. Minimum size test: `src/logo-minsize.html` → `previews/logo-minsize-1280.png`: the wordmark reads down to 20 px high; below that use the symbol, which holds at 16 px.

Name swap rule: «one hand-drawn diacritic on a crisp word». For «نَبني» and «صَنعة» the mark becomes a fatha (board 03). No redraw of the system is needed.

## 6. Iconography

`src/icons.svg`: 17 icons on a 24 px grid, 2 px stroke, round caps and joins, `currentColor`: images, websites, video, agents (two task cards handing work on), content, project, not-sure, try, improve (tuning sliders, not a magic wand), next, back, done, sketch, file, account, compare, menu. Icons are part of the crisp layer, so they are geometric, not hand-drawn. `i-next` and `i-back` are drawn for LTR and take `class="mirror"` in RTL. Spot use (48–52 px) puts the icon on a sketch-band tile; the active one gets the sunflower tile.

## 7. Illustration

- Own marker drawings made as SVG paths (`src/scripts/build_art.py` + `marker.py`): jittered centre lines, round caps, 3–5 px on phones, a right-to-left hand (rectangles start near the top-right corner and overshoot at the end), highlighter swipes as soft bands behind lines.
- Subjects: the thing being made (poster, page, film frame, task notes, a «?» with a dotted way to an X), and the mentor's marks (arrow, circle, caret, tick, underline, highlight).
- Colour: ink lines; one sunflower highlight per drawing; red only for «improve», green only for «done», blue only for guidance.
- Placement: thumbnails, margins, behind one heading word, the sketch paper behind a finished result. Never under body text, never inside a field or a button.
- Never: mascots, characters, robots, brains, circuits, sparkles, AI-generated art.

## 8. Photography

Photos appear only as content inside a made result (the café page's hero photo), never as decoration or mood. Unsplash under the Unsplash License, logged in `ASSETS.md`. Choose: a real subject that belongs to the learner's example, natural light, no faces needed, no visible brands. Drawings never sit on top of photos.

## 9. Motion

Demonstrated in `src/motion.html` (with key frames, `previews/motion-*.png`, board 06).

| Principle | Duration / easing | Reduced motion |
|---|---|---|
| A line draws itself, like a pen: strokes follow each other 70 ms apart | `--d-draw` 760 ms, `--e-pen` cubic-bezier(.55,.1,.35,1) | the finished drawing appears at once |
| Highlighter swipes in from the right (RTL) after the lines | 420 ms, `--e-out` | shown in place |
| Scribble → clean: the scribble fades and the clean shape snaps in with one small overshoot, used only on success | `--d-clean` 520 ms, `--e-snap` cubic-bezier(.3,1.35,.5,1) | only the clean shape is shown |
| A rough box becomes the real button | same | the button only |
| Progress is a stroke being inked, then a green tick | 600 ms + tick 760 ms | final state |
| Press feedback: the primary button drops onto its 3 px ink edge | `--d-tap` 140 ms | instant |

`tokens.css` sets every duration to 0 under `prefers-reduced-motion: reduce`; `components.css` and `motion.html` also switch animations off and show end states. Motion only explains a change (a step done, a draft becoming real); nothing loops, nothing bounces for decoration.

## 10. Learning card anatomy (`src/cards.html`)

1. Top row: the improvement tag (red pen, «تحسين واحد») and the honesty label «محاكاة جاهزة».
2. The question the improvement answers, as the title: «لمن هذا الموقع؟»
3. Two states side by side: «قبل» on the right (the sketchy, generic result) and «بعد» on the left (the finished page), in reading order.
4. Between them, one sunflower chip with the single change: «+ للطلاب».
5. One line of why: «كلمة واحدة غيّرت الصفحة: صار لها جمهور.»
6. One action: «جرّب».

The tool card («Claude Code») is fully crisp: name and vendor, a sketch band showing what it works on, three questions with icons, «[يُؤكَّد]» for the account, «آخر تحقّق» date, one action.

## 11. Screens and previews

| Screen | Source | Preview | Overflow (390 / 1280) |
|---|---|---|---|
| Home (responsive) | `src/home.html` | `previews/home-390.png`, `home-1280.png` | 0 / 0 px |
| Lesson step «جرّب» (phone) | `src/lesson-try.html` | `previews/lesson-try-390.png` | 0 px |
| Feedback: weak attempt + success | `src/feedback.html` | `previews/feedback-390.png`, `feedback-1280.png` | 0 / 0 px |
| Tool card + learning card | `src/cards.html` | `previews/cards-390.png`, `cards-1280.png`, `cards-1100.png` | 0 / 0 px |
| Motion | `src/motion.html` | `previews/motion-390.png`, `motion-1280.png` | 0 / 0 px |
| Logo minimum size | `src/logo-minsize.html` | `previews/logo-minsize-1280.png` | 0 px |

Boards (1600 × 1000, from HTML): `boards/01-concept-moodboard.png`, `02-palette-type.png`, `03-logo.png`, `04-mobile.png`, `05-desktop.png`, `06-cards-icons-motion.png`.
Rebuild: `python3 brand/routes/c/src/scripts/build_logo.py`, `build_art.py`, `build_motion.py`, `inline_icons.py <html>`; render with `node tools/render.mjs`. Font loading is checked with `node brand/routes/c/src/scripts/fontcheck.mjs <html…>` (result in §13).

## 12. Risks

1. **Childish.** Primary-colour pens and a rounded display face can read as a children's brand. Mitigation in place: a strict two-layer rule, one accent per screen, Rubik UI, real product UI and photo in results. Still the biggest risk with designers and business owners; needs a test with 3–5 of them.
2. **Hand-drawn can look messy.** Drawings were tuned (film perforations, shadda form) after inspection; in the desktop hero the arrow tip still touches the «مقهى» label. Every new drawing needs the same review, which costs production time.
3. **Illustration does not scale by itself.** Each new path or lesson needs new drawings. The generator scripts make drawing cheap, but someone with taste has to compose them.
4. **Doodle styles are common in education brands.** Distinctiveness rests on the Arabic-specific parts (the red-pen shadda, Ruqʿa notes, the RTL hand); without them it is generic.
5. **Handwriting faces.** Aref Ruqaa is unreadable below 24 px; it must stay a note, never an instruction.
6. **The name.** «سوّي» is casual; with a descriptor it works, but professionals may find it light (`NAMES.md` rates professional credibility «medium to low»). The system survives a name change.
7. **Four font families** load on first visit (about 2 MB as raw TTF). Before launch: subset and convert to WOFF2.

## 13. Verification

- Overflow: final sweep, every screen (home, lesson-try, feedback, cards, motion, logo-minsize) 0 px at 390 and at 1280. `motion.html` had 445 px at 390 in the first pass and was fixed; boards 0 px at 1600.
- Contrast: 36 / 36 pairs pass AA (`src/scripts/contrast.py`).
- Fonts (`fontcheck.mjs`, Chromium, 2026-12-08): every family used by text has status `loaded`, no fallback. home: Display 800, UI, Hand 700; lesson-try: UI, Hand 700 (no display face on lesson screens, by design); feedback: Display, UI, Hand 700; cards: Display, UI; board 02: Display, UI, Hand 700, Hand Latin. Declared but unused faces (Ruqaa 400, Caveat, JetBrains Mono) are not fetched.
- Copy: `check_copy.py --type any` on all visible Arabic text of the screens and boards: 0 errors. Remaining warnings are the owner's dialect line «ما أعرف من وين أبدأ» (intentional) and repeated labels.
- Every PNG in `previews/` and `boards/` was opened and inspected at full size; fixes made after inspection: shadda reading as «W», split before/after cutting the Arabic headline (replaced by sketch-behind-page), tick and sticky footer collisions, date bidi, board crops.

## 14. Honest self-scores (1–10)

| Criterion | Score | Why |
|---|---|---|
| Arabic readability | 8 | Rubik 18/1.75 body, Baloo only for headings, Ruqʿa only large. Rubik's joins at 16 px are a little tight. |
| Visual comfort | 7 | Warm paper, calm crisp layer; sunflower plus drawings can feel busy if the two-layer rule slips. |
| Educational suitability | 9 | The fidelity metaphor *is* the teaching model: attempt, red-pen note, improvement, tick. Feedback is placed exactly where the learner must act. |
| Memorability | 8 | The red-pen shadda and «sketch behind the page» are easy to recall and to retell. |
| Accessibility | 8 | 36/36 AA pairs, 44 px targets, focus ring, reduced-motion end states, drawings decorative (`aria-hidden`). Information never lives only in a drawing. |
| Professional quality | 6 | UI is product-grade, but the hand-drawn layer will put off some professionals; it depends on disciplined production. |
| Mobile experience | 8 | Designed at 390 first; one task per screen; sticky primary action; no overflow. |
| Long-term scalability | 6 | Tokens and icons scale; illustration needs ongoing drawing work per path. |
| Distinctiveness | 7 | Distinct in Arabic through the shadda and Ruqʿa notes; the doodle genre itself is common. |
| «I can make this» (first visit) | 9 | The whole route says «start rough, it gets better», and the homepage shows a scribble already turned into a real page. |
