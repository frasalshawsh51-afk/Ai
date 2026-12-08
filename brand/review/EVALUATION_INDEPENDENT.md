# EVALUATION_INDEPENDENT: the three visual routes

Reviewer: an independent evaluation panel. One subagent covered three roles: creative director, accessibility reviewer and beginner-experience reviewer. I made none of the three routes. Dates: 2026-12-08, 21:00 to 21:30 (Asia/Riyadh).
Status: **complete**. The verdict is in §7.

**What this is and is not.** This is an expert review based on renders, measurements and the project documents. **No user testing took place.** The persona sections in §4 are expert walk-throughs, not observations of real people. Each designer's self-scores in `ROUTE.md` are treated as claims. Every score here rests on a render, a measurement or a file I opened.

**Inputs read:**
- `docs/MASTER_DIRECTIVE.md` §3, §4, §7, §8, §22, §28, §30
- `docs/OWNER_VISION_AR.md`
- `brand/strategy/CREATIVE_BRIEF.md` v1.2, `BRAND_STRATEGY.md` v1.1, `NAMES.md` v1.1
- `research/typography/TYPOGRAPHY.md`, `research/audience/AUDIENCE.md`, `research/references/COMPETITIVE_LANDSCAPE.md`
- `ROUTE.md` for A, B and C
- all 18 boards and the phone previews, opened as images

## 0. Evidence produced by this review (all in `brand/review/`)

| File | What it is |
|---|---|
| `renders/{a,b,c}-{home,lesson-try}-{chromium,webkit}-390.png` and `…-full-390.png` | My own renders at 390 px with `tools/render.mjs`: 24 images, first screen (390×844) and full page |
| `contrast_tokens.py` → `contrast_tokens.md` | WCAG ratios recomputed straight from each route's `tokens.css` (46 pairs) |
| `audit_render.mjs` → `audit_render.json` | For every visible text element in both engines: font size, family, real platform font (Chromium CDP), colour against its effective background, WCAG ratio, clipping, tap targets, and where the key homepage strings sit |
| `focus_check.mjs` → `renders/focus-*.png` | Keyboard Tab through the first 6 stops under `prefers-reduced-motion: reduce`, in both engines |
| `competitors.mjs` → `renders/competitors/*.png` | First screens of Arabic competitor homepages at 390 px, captured 2026-12-08T18:05Z (HalaGPT, Arabian AI School and almentor; Hsoub returned 403 and Satr was blocked by Cloudflare) |

## 1. Measured results

### 1.1 Rendering in Chromium and WebKit (390 px)

| Check | A | B | C |
|---|---|---|---|
| Horizontal overflow (home and lesson, both engines, viewport and full page) | 0 px | 0 px | 0 px |
| Fonts loaded in both engines; Chromium CDP platform fonts | all loaded; Markazi, Plex Sans Arabic, Plex Sans, Plex Mono. No system glyphs. | all loaded; Readex Pro, Noto Naskh. No system glyphs. | all loaded; Baloo Bhaijaan 2, Rubik¹, Aref Ruqaa. No system glyphs. |
| Engine differences | **Lesson H2 wraps differently.** Chromium: «…ماذا يبيع / مشروعك، ولمن؟». WebKit: «…ماذا / يبيع مشروعك، ولمن؟». Likely cause: Markazi is registered with an Arabic-only `unicode-range` (`tokens.css` l.14), so word spaces come from IBM Plex Sans (CDP shows «IBM Plex Sans + Markazi Text» on heading runs). | 2 px vertical shift; connectors draw correctly in WebKit | 1 px |
| Clipped Arabic | none | none (only `.sr-only` lists, clipped on purpose) | none |
| Visible text under 16 px, first screen, home | none | **6 UI labels**: part tags «ماذا»/«لمن» 14 px, «محاكاة جاهزة» 14, «صفحة المقهى» 14, «مثال» 15, «كلامك يصير:» 15. Also 12–13 px inside the café mock, including the connector's target «مكان هادئ للمذاكرة» at 13 px. | 10 px text inside the website tile mock («قهوة مختصة للطلاب») |
| Visible text under 16 px, lesson «جرّب» | «محاكاة جاهزة» 15 px; 14–15 px inside the result mock | «الخطوة 4 من 7» 15, «سطرك» 15, tags 14, «مثال»/«سطر واحد» 14 | tag «جرّب» 15, «محاكاة جاهزة» 15 |
| Rendered text below WCAG AA (not on photos) | 0 | 0 | 0 |
| Keyboard focus visible (both engines) | **yes**: 3 px Blueprint outline on every stop | **no on the chips** «موقع/صورة/مشهد»: `.chip`'s own `box-shadow` overrides the `:focus-visible` box-shadow ring (`base.css` l.12) | **no on the destination tiles**: `.dest` shadows override the `:focus-visible` ring (`tokens.css` l.102) |
| Tap targets under 44 px | logo link 81×30 | logo 123×30; **chips 69–75×40**, although ROUTE §8 says 48 px minimum | logo 49×34 |
| Reduced motion | `@media` present; 0 running animations under `reduce` | same, plus `connect.js` | same |
| Fonts as shipped | raw TTF, `font-display: block` on 9 faces (text stays invisible while fonts load on slow mobile) | raw TTF, `swap` | raw TTF, `swap` |

¹ CDP reports «Rubik Light». That is the default instance name of the variable font, not the weight in use.

WCAG note: every route passes 2.5.8 Target Size (Minimum, 24 px). **B and C fail 2.4.7 Focus Visible (AA) on the homepage's main choice controls.** The cause is a common one: the focus ring is a `box-shadow`, and components that set their own `box-shadow` silently remove it. A uses `outline` and does not have the problem.

### 1.2 What is on the first phone screen (390×844), measured

Top edge (`top`) of each key string, in CSS px. «✓» means fully inside the first screen.

| String | A | B | C |
|---|---|---|---|
| «ماذا تريد أن تصنع اليوم؟» | 100 ✓ | 68 ✓ | 84 ✓ |
| «ابدأ أول مشروع» | 286 ✓ (above the destinations) | 742 ✓ | 756 ✓ |
| Destinations 1–2 (images, websites) | 595 ✓ | 945 ✗ | 370 ✓ |
| Destinations 3–4 (video, agents) | 895 ✗ | 1163, 1264 ✗ | 573 ✓ |
| «ما أعرف من وين أبدأ» | 1018 ✗ | a link at 806–854, cut by the bottom edge (partial); the card at 1374 ✗ | 675 ✓ |
| Page height | 1441 | 1476 | 1573 |

Only C meets directive §7 on the first phone screen: one question, the destinations, «ما أعرف من وين أبدأ» and the button. B shows one worked example and three chips (موقع، صورة، مشهد), and its five destination cards start below the fold. A shows two of the five.

### 1.3 Contrast recomputed from `tokens.css` (`contrast_tokens.md`)

Every text pair matches the designers' claims: all main text pairs are ≥ 4.5:1. The only pairs under threshold are non-text, and each has a mitigation:
- **A:** Clay text on Bench is 4.40:1. The designer bans it and uses Clay-deep (6.08:1). Bench against Paper is 1.14:1; the tray is decorative and defined by its edge and shadow.
- **B:** the «to do» progress segments (Mist on Porcelain) are 1.09:1, so they almost vanish. The text «الخطوة 4 من 7» carries the information, but the bar can read as finished.
- **C:** the Sunflower fill against the page is 1.54:1. The 2 px Ink outline gives the boundary (16.6:1). The card hairline is 1.29:1, which is decorative.

The lowest text pairs that pass are C's Tomato on its tint (4.65:1) and Sky on the sketch band (4.52:1). Both are at the edge, with no margin for later tint changes.

### 1.4 Competitor first screens (distinctiveness evidence, 2026-12-08T18:05Z)

- **HalaGPT** (https://hala.academy/), the closest competitor in mechanics according to `COMPETITIVE_LANDSCAPE.md`:
  - warm cream background with a geometric pattern;
  - headline in **Aref Ruqaa** with a **yellow highlighter swipe** under «الذكاء الاصطناعي»;
  - amber button;
  - body in **IBM Plex Sans Arabic** (computed font family).
- **Arabian AI School:** light grey, an orange button, thmanyahSans, a dark partner band.
- **almentor:** a dark UI, a red button, instructor photos, Noto Kufi.

**Observation:** C's signature moves are Ruqaa notes, yellow highlighter, warm cream and a yellow primary button, and the closest competitor already shows them on its first screen. A shares HalaGPT's warm cream and its body face. B (cool porcelain, Readex Pro, a Naskh line for the learner, one cobalt signal) does not resemble any of the captured sites.

## 2. Board and preview review (creative director)

**Route A, The Open Workshop.**
- *Craft.* A has the most finished boards of the set: an editorial Markazi + Plex pairing, a disciplined palette, one photo grade and clean logo construction.
- *The imagery works against the product:*
  - Four of the five homepage destination photos show hands drawing on paper with pens. Images, websites, video and agents look interchangeable.
  - The photos show the traditional skill the school says you do not need.
  - The video photo carries English handwriting («Band had a bad experience…»).
  - The moodboard (fountain pens, watercolour, gift wrap, a Chemex) reads as stationery or lifestyle, which is the risk the brief predicted.
- *The devices* (bench, tape, ruler, pin) describe progress and storage, not the learning skill. The «Improve» step has no device of its own.
- *Copy.* The homepage publishes the internal essence line as a three-verb list («تصنع الشيء / ثم تفهمه / ثم تتقنه»). Brief §1 keeps that line internal and says public slogans avoid verb triads.
- *The «يصير» swap on board 03* works mechanically. The meaning does not carry over (§5).

**Route B, Words Become Things.**
- *Clarity.* Board 01 is the clearest single picture of what the school does: one Arabic sentence whose tinted words connect to the parts of a site, an image and a scene.
- *The weak-attempt state is the best teaching moment in all 18 boards.* A dashed «لمن؟» slot in the sentence connects to a dashed empty region in the result.
- *Weaknesses:*
  - The made results are flat placeholder vectors (a coffee-cup icon, brown circles). They do not look like the «professional image / landing page» that directive §8 asks for in «See the Result».
  - The black stage is heavy on a phone. The first screen carries a cobalt button, a black chip, two tints, two line colours and the stage at once.
  - The wordmark is Readex Pro with a plain bar caret. The designer says it needs a type designer's pass, and it does.
  - The destination thumbnails on desktop are bland.

**Route C, Scribble to Shipped.**
- *Strengths:*
  - The strongest phone homepage: every choice is on one screen, with big friendly targets.
  - The most memorable mark: the red-pen shadda on «سوّي».
  - A clear pen-colour code (idea, improve, done, guide) and a before/after learning card with one change between the two states.
- *Weaknesses:*
  - The boards are the least finished. Cards on 01, 02 and 06 are half empty, and board 05 clips the destination row.
  - The marker lines are generated jitter, not drawn by an illustrator. They read as «doodle edtech» more than authored work.
  - The website tile shows a **green check on a first visit**, and green means «تمّ» (done) in C's own code.
  - The red Ruqaa «لمن؟» on the learner's own line looks like teacher marking. `AUDIENCE.md` lists looking stupid as a main fear.
  - Baloo 800, Sunflower and the doodles together read young: §4, Sultan and Nouf.

## 3. Accessibility summary (accessibility reviewer)

| | A | B | C |
|---|---|---|---|
| Text contrast | all AA (measured) | all AA (measured) | all AA (measured) |
| Focus visible | **pass** | **fail on chips** | **fail on destination tiles** |
| Smallest UI text on phone | 15 px (one label) | 14 px (key teaching tags) | 15 px (two labels) |
| Targets | ok | chips 40 px tall | ok |
| Reduced motion | ok | ok, plus a hidden text list for every connector (not tested with a screen reader) | ok |
| Meaning by colour alone | no | no (tags name every part) | partly: a pen colour carries meaning, though a text label is usually present |

## 4. Persona walk-through: EXPERT REVIEW, not user testing

The question for each persona: what do they understand in 5 seconds on the phone homepage? Do they know what to do next, do they feel «أقدر أسويها», and would a professional take it seriously? The personas are the fictional sketches in `AUDIENCE.md`. This is my professional judgment from the 390×844 renders, not the behaviour of real people.

| Persona | A (bench) | B (sentence → thing) | C (scribble → shipped) |
|---|---|---|---|
| **Reem, 15, complete beginner** | Sees a big calm question and photos of adults sketching on paper. May think «this is a drawing class». Knows to press the button, but not what she will make. «أقدر؟»: unsure, because sketching looks like a skill she lacks. | Sees an ordinary sentence turn into a café page within 5 s and understands «I write, it becomes a site». «أقدر؟»: yes, writing a line is easy. May find it a bit text-heavy and austere, and does not see video or agents until she scrolls. | Instantly reads four friendly choices plus «ما أعرف من وين أبدأ». Knows exactly what to tap. «أقدر؟»: strongest of the three. |
| **Abu Fahad, café owner** | Feels at home: warm, café-like. Sees «ابنِ موقعك بلغتك», but the photo shows a hand-drawn wireframe, not a site. Takes it seriously. | Sees his own case, a café sentence becoming a café page labelled «محاكاة جاهزة». Clear and credible. The flat café art looks cheap next to what he expects. | Understands the choices. The yellow and doodles feel like a students' or children's app, so he takes it a little less seriously. |
| **Nouf, freelancer / creator** | Likes the editorial taste; the stock-photo feel is familiar. Unsure what AI output she would get. | Respects the precision of «which word made which part», which is her client-brief skill. Worries that the results look generic, because the flat mocks undersell them. | Finds it fun. Doodle edtech is a common look, and it resembles HalaGPT's handwriting and highlighter. |
| **Sultan, designer** | The most premium type and layout. He judges the craft «good» and the concept «a stationery brand». | The grid, type and hairlines read as product-grade, close to Linear. He would ask for a custom logotype and real result art. | Rounded Baloo, auto-jittered lines and primary yellow make him doubt the craft. Highest risk of «amateur». |
| **Next step obvious?** | yes (button), but destinations 3 to 5 are below the fold | yes (button + «ما أعرف…»); destination choice is below the fold | yes, everything is on one screen |

## 5. Name-route fit: carrying «يصير»

- **A (5/10).**
  - What works: the swap lockup on board 03 is clean (Markazi «يصير», a Clay dot under the first ي, the same bench symbol).
  - What is lost: the system's meaning is «صنعة». The dot is «the unit of measure in calligraphy», the bench is a workshop, and the Clay dot on ي is arbitrary.
  - The serif «Yseer» reads like a publisher or law firm.
  - Nothing in the workshop says «becomes» or «it can be done».
- **B (9/10).**
  - The territory was built from the name: «كلامك يصير شيئًا» is both the concept and the brand line, and the caret makes the verb happen now.
  - The stretched kashida («يصيـر») reads as «still being written».
  - Only weakness: the wordmark is a stock face plus a generic caret and needs custom lettering.
- **C (6/10).**
  - The story fits: board 01 literally says «…ويصير أوضح مع كل خطوة».
  - The logo does not: «يصير» has no shadda, so the swap rule gives a red fatha on ي («يَصير»). That is a correction mark on a word that is not wrong, and the «تشديد = strengthening» idea is lost.
  - The loud, playful tone suits the casual imperative «سوّي» better than the calm «يصير».

## 6. Scores (1–10) with one line of evidence each

### Route A: The Open Workshop

| Criterion | Score | Evidence |
|---|---|---|
| Arabic readability | 8 | Plex Arabic 18/1.8 body; Markazi only ≥ 31 px; only one UI label under 16 px (15 px); one harmless WebKit wrap difference. |
| Visual comfort | 8 | Warm, low-glare paper, 14.3:1 text, calm spacing; the beige-on-beige bench (1.14:1) is decorative only. |
| Educational suitability | 6 | Bench, tag, ruler and pin map to progress and storage, not to expressing, evaluating or improving; «Improve» has no device. |
| Memorability | 6 | The Clay dot on a bench bar is subtle; warm craft is a common lifestyle look; the destination photos are interchangeable. |
| Accessibility | 8 | Every text pair passes AA; visible 3 px focus outline on every Tab stop in both engines; reduced motion OK; one 15 px label. |
| Professional quality | 8 | The most finished boards and the best type pairing; lost points for English handwriting in a hero photo and the stationery/lifestyle reading. |
| Mobile experience | 6 | Only 2 of 5 destinations on the first 390×844 screen (others at 895 and 1018 px); the lesson screen is tidy with a sticky action. |
| Long-term scalability | 5 | Photo-led: 4 of 5 home photos are already near-identical pen-sketch shots; one photo's licence is unverified; each path needs new photos. |
| Distinctiveness | 5 | Warm cream + IBM Plex Sans Arabic is already HalaGPT's look (captured); terracotta craft is common in lifestyle brands. |
| «I can make this» | 6 | Shows people sketching by hand, the skill the school says you don't need; no made digital result on the first screen. |
| **Total** | **66** | |

### Route B: Words Become Things

| Criterion | Score | Evidence |
|---|---|---|
| Arabic readability | 7 | Readex 18 px body and a 24 px Naskh learner line read well; but the key teaching labels are 14–15 px and the connector target is 13 px (measured). |
| Visual comfort | 7 | Calm light page with one signal colour; the black stage block and up to six accents on the first screen are heavy. |
| Educational suitability | 9 | The device is the skill: word → region mapping for what, for whom and style; the weak state is the same device (dashed slot → dashed empty region). |
| Memorability | 7 | Tinted words with connector lines are a retellable signature; the logo (stock Readex + bar caret) is weak. |
| Accessibility | 6 | All text AA and a hidden text list for the connectors; but no visible focus on the chips (WCAG 2.4.7 fail), chips 40 px tall, 14 px tags. |
| Professional quality | 7 | Product-grade grid, type and hairlines; the results are flat placeholder vectors and the wordmark is unedited. |
| Mobile experience | 7 | Question + example + result + button on the first screen; but 0 of 5 destination cards above the fold (first at 945 px) and about 250 px empty on the lesson screen (content ends at 490 px, button at 772 px). |
| Long-term scalability | 8 | One device covers images, video, agents and project files (ROUTE §2); imagery lives inside results the lessons need anyway; connector routing needs engineering. |
| Distinctiveness | 7 | Unlike every captured Arabic competitor; white + cobalt and «sentence → result» sit near generic SaaS and AI-tool patterns. |
| «I can make this» | 8 | One ordinary sentence visibly becomes a café page on the first screen, labelled as a simulation; a bit austere for a 15-year-old. |
| **Total** | **73** | |

### Route C: Scribble to Shipped

| Criterion | Score | Evidence |
|---|---|---|
| Arabic readability | 8 | Baloo 800 headings and Rubik 18/1.75 body are clear; Ruqaa only at 26 px or more; two 15 px labels and 10 px mock text. |
| Visual comfort | 6 | A full-width Sunflower button, heavy black outlines, 4 px marker lines and a yellow highlight in every tile: the noisiest of the three. |
| Educational suitability | 8 | The pen code and before/after card teach «start rough → one improvement → done»; red-pen marking on the learner's own line risks feeling like being corrected. |
| Memorability | 8 | The red-pen shadda on «سوّي» is the most memorable mark, but it depends on that name. |
| Accessibility | 6 | All text AA and reduced motion OK; no visible focus on the destination tiles (WCAG 2.4.7 fail); a green «done» check on an untouched tile. |
| Professional quality | 5 | Crisp UI, but unfinished boards (empty half-cards, clipped destination row), generated jitter lines and a young tone. |
| Mobile experience | 9 | All 4 destinations, «ما أعرف من وين أبدأ» and the button fully on the first screen (measured 370–756 px). |
| Long-term scalability | 6 | Every new path and lesson needs composed marker drawings (designer's own risk 3); the colour code and tokens scale. |
| Distinctiveness | 4 | HalaGPT already pairs a Ruqaa headline, a yellow highlighter, cream and an amber button (captured); doodle edtech is common. |
| «I can make this» | 9 | Friendly, low-threat, and a scribble already turned into a real page; every choice is visible. |
| **Total** | **69** | |

**Weighted check.** I mapped the criteria onto the §28 weights:
- beginner experience 25% = mean of mobile, «I can make this» and comfort;
- educational effectiveness 20% = educational suitability;
- brand and visual 20% = mean of memorability, distinctiveness and professional quality;
- practical usefulness 15% = scalability;
- technical 10% = accessibility;
- readability 5%;
- maintainability 5% = scalability.

Result: **B 7.58 · C 6.93 · A 6.33.** The order is the same as the unweighted totals.

**Where I differ most from the designers' self-scores:**
- A's mobile, educational, scalability and distinctiveness scores are lower than A claims.
- B's accessibility and readability are lower, because of the measured small labels and the missing focus ring.
- C's distinctiveness is much lower, because of the HalaGPT overlap, and so are its comfort and professional quality.

## 7. Verdict

**Recommended: Route B, «كلامك يصير شيئًا» (Words Become Things), with the name «يصير».**
**Runner-up: Route C.** C has the best beginner homepage, but it overlaps visually with HalaGPT, it carries a professional-credibility risk, and its logo depends on «سوّي».
**Third: Route A.** A has the best craft, but its imagery points at hand-sketching, it is the least scalable, and its devices do not teach.

### Three strongest reasons

1. **The identity itself teaches the learning model.**
   - The word → region connector makes directive §4's first skills visible: say what you want, for whom, in which style; check the result; improve one thing.
   - The weak-attempt feedback is the same device: a dashed slot connects to a dashed empty region.
   - A's and C's signature devices describe progress or polish. B's describes the skill.
2. **It scales to all seven paths without new art for every screen.**
   - The same sentence → result mapping covers images (style → palette), video (scene → frame), agents (role → card), project files (a `CLAUDE.md` line → the part of the page it governs) and foundations (vague against specific).
   - Imagery lives inside results that each lesson needs anyway.
   - A already shows its photo-supply limit: 4 of 5 home photos are near-identical. C needs composed drawings per lesson.
3. **It is the most distinctive against the captured Arabic competitors and is native to «يصير».**
   - Cool porcelain, Readex Pro, a Naskh learner line and one cobalt signal look like none of the captured sites. C mirrors HalaGPT's Ruqaa, yellow highlighter and cream; A shares its cream and Plex Arabic.
   - The name and the concept are one sentence: «كلامك يصير موقع».

### The 5 most important fixes for B before it becomes the design system

1. **Phone homepage: destinations on the first screen.**
   - Bring the five destinations and «ما أعرف من وين أبدأ» into the first 390×844 screen. The first destination card is now at 945 px.
   - Replace the three chips with a compact five-destination selector that drives the example: the sentence and its result change per destination. Shrink the example to fit.
   - Make clear it is a lesson, not a generator, for example «هذا ما ستتعلّم صنعه».
2. **Results must look like real, professional made things.**
   - Replace the flat placeholder vectors (cup icon, brown circles) with high-quality results: a real licensed photo in the café page, a properly typeset poster, real storyboard frames. Keep «محاكاة جاهزة».
   - This is directive §8's «See the Result», and it is also the fix for «austere for a 15-year-old».
3. **Accessibility and size floor.**
   - Draw focus with `outline` (or a ring that component shadows cannot override). WCAG 2.4.7 now fails on the chips.
   - Chips must be at least 44–48 px tall (now 40).
   - Teaching labels go to at least 16 px on phones: part tags «ماذا/لمن» 14 → 16, «محاكاة جاهزة» 14, «مثال», «كلامك يصير:» and «الخطوة 4 من 7» 15. Scale the result mock so the connector target («مكان هادئ للمذاكرة», now 13 px) is at least 16 px.
   - The «to do» progress segments need ≥ 3:1 (now 1.09:1).
   - Run VoiceOver and TalkBack on the hidden connector lists.
4. **Lighter colour load on the phone.**
   - Test a lighter gallery frame (Ink hairline on Paper or Mist) for phones, or cap the black stage at a smaller share of the first screen.
   - Stop the selected chip from being a second black block.
   - Allow at most one tint + one connector colour + cobalt per phone screen.
   - Test IBM Plex Sans Arabic for long «تعمّق أكثر» text, because Readex costs about 40% more lines.
5. **Make the mark and the device production-grade.**
   - Give «يصير» a custom lettering pass: kashida length, caret gap, the final ي, the Latin «Yseer».
   - Give the caret a proportion or shape of its own, so «ي|» is not a generic text-cursor icon. Test it at 16 px.
   - Build the connector as a component: «one line at a time» fallback on wrapping or crossing, re-run on content change, and the two-line limit on phones enforced in code.

### Borrowings (at most two; both fit B's «your words become things» logic)

1. **From C: the phone homepage layout.** A compact 2×2 destination grid + a full-width «ما أعرف من وين أبدأ» row + the button, all inside the first screen (C measured 370–756 px). Re-skin it in B's language: each tile shows a small made result on a light frame, with no doodles.
2. **From C: the before/after «one change» card.** Two states side by side, with the single change between them. In B, that change is the tinted word that was added (for example «للطلاب»). It gives directive §8's «Improve It» a still, reduced-motion form.

Not borrowed: A's photography layer and C's marker layer. Either would add a second visual language and clutter B.

## 8. Rendering and production problems found (for the lead)

- **No overflow** in any of the 24 renders.
- **No font fallback in either engine:** CDP shows only the intended faces in Chromium, and every face reports `loaded` in WebKit.
- **A:** the lesson H2 wraps differently in WebKit and Chromium. The Markazi `unicode-range` excludes the space, so spaces render in IBM Plex Sans. Fix: add U+0020 and U+00A0 to the range.
- **A:** `font-display: block` on 9 faces. Text stays invisible while fonts load on slow phones.
- **All routes:** fonts ship as raw TTF. Subset and convert to WOFF2 before launch.
- **B and C:** no visible keyboard focus on the main homepage choices (chips; destination tiles), in both engines.
- **B:** chips are 40 px tall, under the route's own 48 px rule. Six first-screen UI labels are 14–15 px.
- **C:** a green «done» check on an untouched destination tile. 10 px text inside the tile mock.
- **Boards:**
  - C's boards are 3200×2000, not 1600×1000.
  - B's `boards/2x/*-1600.png` files are also 3200×2000; the name is misleading.
  - C board 05 clips the destination row.
- **Copy:**
  - A shows the internal essence triad on the public homepage.
  - A's video photo carries English handwriting.
