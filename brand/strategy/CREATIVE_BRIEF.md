# CREATIVE_BRIEF: three creative territories for the visual routes

Owner: `brand-strategy` (brand strategist and naming lead). Version 1.2, 2026-12-08 20:40 (Asia/Riyadh).
Change in 1.1 (20:10): Territory C's paired name changed from «نبني» to «سوّي» Sawwi, because nabni.sa is already registered to a Saudi company with that name (evidence in `NAMES.md`).
Changes in 1.2 (20:40). The concepts, palettes, type and the shared test content did not change. What changed:
1. The recommended name is now «يصير» (Territory B's name). «صنعة» is not recommended: San3a Tech, a maker-education company in Cairo, lists a brand called «San3a Academy», and its workshop world overlaps Territory A (`NAMES.md` §4.1, §5).
2. Route A keeps «صنعة» for now, but its wordmark must be easy to swap.
3. New rule in §5: never show «AI SCHOOL» or «مدرسة الذكاء الاصطناعي» as a name.
4. Territory B gets one more risk line.
Inputs: `docs/MASTER_DIRECTIVE.md` (§3 brand, §4 philosophy, §5 audience, §6 language, §21 visuals, §22 UX, §30 direction), `docs/OWNER_VISION_AR.md`, `PROJECT_STATUS.md` (D1 to D6).
Companion files: `NAMES.md` (names, domain evidence, risks), `BRAND_STRATEGY.md` (positioning, voice), `research/audience/AUDIENCE.md`, `research/references/REFERENCES.md`.
If this brief conflicts with the directive, the directive wins. Designers: read sections 1 to 6 once, then your territory in section 7.

---

## 1. Brand essence (one line)

**«القدرة أولًا: تصنع الشيء، ثم تفهمه، ثم تتقنه.»**

Capability first: you make the thing, then you understand it, then you master it.
Built from the directive («Create first. Understand through practice. Master gradually.») and the owner's own rule «نعطيه القدرة أولًا، ثم نعطيه المعرفة المتقدمة».
This is an internal line for the team, not a public slogan. Public slogans avoid three-verb lists, because two Arabic AI platforms already use them (`NAMES.md` §6).

The emotional arc every route must carry (directive §30): «ما أعرف أسويها» ← «أقدر أصنعها» ← «أصنع شغلًا احترافيًا بنفسي».

## 2. Audience (one paragraph)

Arabic speakers, starting with Saudi Arabia, who have an idea and lack the traditional skill to make it: a curious 15-year-old, a small-business owner who needs a page and a promotional image, a freelancer or content creator who wants to deliver more, and a designer who wants to build what they design. They are motivated by a concrete result they can show someone, not by knowing about AI. *Assumptions, to be tested (see `research/audience/AUDIENCE.md`):* most first visits happen on a phone; most visitors read Arabic far more comfortably than English; many have tried a tutorial that opened with theory or English jargon and stopped; their main fears are looking stupid, paying for the wrong subscription and getting lost among tools; sessions are short.

## 3. Personality: five traits

| Trait | Is | Is not |
|---|---|---|
| **The mentor beside you** («معلّم الصنعة») | shows first, then hands over; one clear next step; patient | a lecturer, a guru, a hype influencer |
| **Practical** («عملي») | starts from a real result; every screen leads to making something | theory-first, syllabus-first, AI news |
| **Warm and familiar** («قريب») | Saudi-familiar phrasing in short hooks; light humour; respects the learner's time | childish, slang everywhere, over-friendly |
| **Precise** («دقيق») | correct names for tools, files and buttons; verified facts; tidy layouts | pedantic, jargon-first, cluttered |
| **Honest and calm** («صادق وهادئ») | realistic promises; labels simulations; admits limits | «become an expert in 5 minutes», fear of missing out, countdown pressure |

## 4. The identity tensions (directive §3) and what each means on screen

| Tension | On screen |
|---|---|
| Intelligence without complexity | Smart results, few words. One idea per screen. Technical terms appear only when the learner asks («تعمّق أكثر»). |
| Creativity without chaos | Expressive moments inside a strict grid. One accent at a time. Creative energy goes into the learner's work, never into decoration. |
| Technology without intimidation | No robots, circuits, code rain or glowing brains. Show people, materials, words and results instead. |
| Education without boredom | Interaction before explanation. Every step ends with something made or changed. Progress is visible. |
| Professionalism without unnecessary formality | Typography and spacing at the level of the best product sites; copy that sounds like a person. |
| Confidence without exaggerated promises | Real outputs (with tool, model, date) or clearly labelled prepared simulations. No «master AI in a day». |
| Simplicity without visual emptiness | Generous space filled with purposeful content: result previews, before and after, diagrams. Empty is not the same as simple. |

## 5. Non-negotiables for every route

- **Arabic-first RTL.** Design the Arabic screen first; Latin is the guest. Mirror direction-dependent icons (arrows, progress, sliders). Latin tool names (Claude Code, Markdown, `README.md`) sit naturally inside Arabic lines.
- **Readable type.** No thin weights for body text, no small text. Proposed floor for Arabic body on mobile: 18 px with generous line height (to be validated by the typography research in `research/typography/`).
- **Contrast** at least WCAG 2.2 AA: 4.5:1 for normal text, 3:1 for large text and UI components (https://www.w3.org/TR/WCAG22/, accessed 2026-12-08). The palette ratios below were computed with the WCAG formula; re-check every final pair.
- **Motion** always has a reduced-motion version; keyboard focus is always visible.
- **Not allowed by default** (directive §3, §21): purple, neon gradients, dark-by-default UI, robots, glowing brains, circuit patterns, generic AI art, the sparkle-star «AI» icon (observation: it has become a generic AI symbol). A route may break one of these only with a one-line reason that comes from the product's purpose.
- **Assets:** own work, OFL fonts, Unsplash under the Unsplash License, other clearly licensed sources; every external asset logged in `brand/assets/ASSET_REGISTER.md`. Never present an AI-generated image as a photograph.
- **Tool facts** (price, account, age limits) come only from `research/tools/`. Until verified, show the placeholder «[يُؤكَّد]».
- **Names in mockups:** use the route's paired name or «[الاسم]». Never show «AI SCHOOL», «AI School» or «مدرسة الذكاء الاصطناعي» as a name: another Arabic platform uses it (https://arabianaischool.com/). Avoid «أكاديمية», «منصة عربية» and «رحلة» as lead words (`NAMES.md` §6).
- **Mobile first:** design the phone version of the homepage and of a lesson step before the desktop version.

Font licences: every face named in section 7 has an `OFL.txt` in the official Google Fonts repository, checked with `curl` on `https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/OFL.txt` (HTTP 200 for ibmplexsansarabic, ibmplexsans, ibmplexmono, markazitext, readexpro, notonaskharabic, jetbrainsmono, baloobhaijaan2, rubik, arefruqaa, caveat; 2026-12-08T16:59:48Z). Script coverage: the `METADATA.pb` of IBM Plex Sans Arabic, Markazi Text, Readex Pro, Noto Naskh Arabic, Baloo Bhaijaan 2, Rubik and Aref Ruqaa lists both the `arabic` and `latin` subsets (same repository, 2026-12-08T17:15:58Z). Typographic quality (Arabic joining, weights, mobile rendering) is still to be tested by each route.

## 6. Shared test content (use these exact strings in all three routes)

The same words in every route make the comparison fair. The learning-design track owns final lesson copy; these strings are for visual testing only. Owner lines are kept word for word.

| Element | Arabic |
|---|---|
| Hero question (owner) | «ماذا تريد أن تصنع اليوم؟» |
| Sub-line (owner) | «ابدأ بفكرتك. تعلّم وأنت تصنعها.» |
| Destination 1, images and identity (owner) | «حوّل فكرتك إلى تصميم» |
| Destination 2, websites (owner) | «ابنِ موقعك بلغتك» |
| Destination 3, video (owner) | «من الفكرة إلى المشهد» |
| Destination 4, AI agents (owner) | «ابنِ فريق عملك الذكي» |
| Destination 5, not sure (owner) | «ما أعرف من وين أبدأ» |
| Primary button | «ابدأ أول مشروع» |
| Lesson step label | «جرّب» |
| Progress | «الخطوة 4 من 7» |
| Instruction | «اكتب في سطر واحد: ماذا يبيع مشروعك، ولمن؟» |
| Field example (fictional) | «مقهى صغير في الرياض يقدّم قهوة مختصة للطلاب» |
| Result label | «محاكاة جاهزة» |
| Feedback after a weak attempt | «فكرتك واضحة، وينقصها شيء واحد: لمن هذا الموقع؟ أضفه وجرّب مرة ثانية.» |
| Encouragement after success | «أول نسخة من موقعك جاهزة. الخطوة التالية: نحسّن شكله على الجوال.» |
| Tool card | «Claude Code» · «ماذا يفعل؟» · «متى تستخدمه؟» · «هل يحتاج حسابًا؟ [يُؤكَّد]» |

Screens every route must show with this content: homepage (phone and desktop), one lesson step «جرّب» (phone), one feedback state, one tool card, one learning card.

---

## 7. Three creative territories

Each territory starts from a different part of the product's purpose. They differ in what the learner *is*, what the hero visual *is*, and what motion and colour *mean*, not only in colour.

| | A. The Open Workshop | B. Words Become Things | C. Scribble to Shipped |
|---|---|---|---|
| Comes from | learning by making; choosing the right tool | natural language as the way to make | create first; progressive mastery; «Improve It» |
| The learner is | a maker at a bench | an author whose words turn into things | a builder whose sketch gets sharper |
| Hero visual | real made objects and tools | the learner's sentence | a sketch becoming a finished product |
| Light / dark | light (paper) | light, with a dark stage only for results | light and bright |
| Warm / cool | warm | cool neutral | warm with fresh accents |
| Editorial / playful | editorial craft | editorial, typographic | playful |
| Calm / energetic | calm, steady | calm, precise | energetic, controlled |
| Main imagery | real photography of making | product UI and type | original marker illustration over UI |
| Paired name | «صَنعة» Sanʿa (not recommended, see `NAMES.md` §5) | «يصير» Yseer (recommended) | «سوّي» Sawwi (second choice) |

### Territory A: «الورشة المفتوحة» The Open Workshop

**Core metaphor.** A maker's workbench. Your idea is the raw material on the bench. The tools hang within reach and you take the one the job needs (directive §19: choose the right tool, not every tool). Work in progress is pinned on the wall. The mentor stands beside you and hands you the next tool. You walk into a workshop; you do not sit in a classroom.

**Mood words.** crafted, warm, honest, tactile, steady, generous, grounded.

**Position.** Light (paper) · warm · editorial craft (closer to editorial than playful) · calm and steady.

**Signature device.** The bench: a horizontal tray where tools and materials sit. Lessons place objects on it; finished work gets pinned to the wall above it.

**Palette hypothesis.**

| Role | Name | Hex | Contrast (computed) |
|---|---|---|---|
| Background | Paper | `#F4EEE3` | |
| Text | Ink | `#221E1A` | 14.3:1 on Paper |
| Primary action | Clay | `#A8481F` | white on Clay 5.8:1; Clay text on Paper 5.0:1 |
| Done, progress | Olive | `#4F5E27` | 6.1:1 on Paper |
| Links, info | Blueprint | `#2A5674` | 6.8:1 on Paper |
| Secondary text | Graphite | `#6B645A` | 5.1:1 on Paper |

Subtle paper grain on large surfaces only, never behind body text.

**Type hypothesis (OFL).** Arabic headings: Markazi Text (Naskh-rooted, warm; test at large sizes). Arabic body and UI: IBM Plex Sans Arabic. Latin: IBM Plex Sans; IBM Plex Mono for file names and prompts. The Plex family gives one voice across Arabic and Latin.

**Imagery.** Real photography of hands making things: sketching, arranging photos, a laptop on a working desk, packaging, a coffee bar being set up (Unsplash, warm grade, logged). Product UI shown as objects on the bench. Icon family drawn as line tools: pencil, brush, ruler, camera, folder.

**Motion idea.** Objects are placed: they slide in and settle with a little weight (ease-out, no bounce). Picking a tool lifts it slightly. Saving pins the card to the wall. Reduced motion: fades only.

**Homepage scene.** «ماذا تريد أن تصنع اليوم؟» above a bench of five workstations, each showing a real made object (a poster, a page, a film frame, a team board, a question mark).

**Learning card.** A work card: photo of the result on top, the step written on a tag, one action.

**Risk.** It can read as nostalgic, as a handicraft market or as coffee-shop branding instead of a technology school. Texture and photos can slide into decoration. Warm browns are common in lifestyle brands. Mitigation: crisp, modern product UI on the bench; texture used sparingly; photography only of real making.
Name risk: with «صنعة» the route sits next to San3a Tech (Cairo). That company runs maker spaces and lists Fab Lab Egypt and «San3a Academy» among its brands (`NAMES.md` §4.1). If this route wins on visuals, it will most likely carry «يصير» or «سوّي», so show the bench system with a swappable wordmark.

**Paired name direction.** **«صَنعة» Sanʿa**: the craft a person masters; the same root as «تصنع» in the hero question, and close to «صناعة المحتوى» that creators already use. Not recommended as the final name because of the collision above; the word still works in copy. Details and domain evidence in `NAMES.md`.

### Territory B: «كلامك يصير شيئًا» Words Become Things

**Core metaphor.** The sentence is the material. A line of Arabic written by the learner is selected, marked and turned into a thing: a page, an image, a scene. The interface shows the mapping: each marked part of the sentence (what, for whom, which style) connects to the part of the result it produced. Learning means writing clearer sentences and watching the result change (directive §4: understanding what you want, expressing it clearly, giving context).

**Mood words.** clear, literate, precise, confident, calm, quietly delightful.

**Position.** Light by default, with a dark stage used only to present results, like a gallery wall · cool neutral with one signal colour · editorial and typographic · calm and precise.

**Signature device.** Selection and connector: a word marked in a tint links by a thin line to the region of the result it changed.

**Palette hypothesis.**

| Role | Name | Hex | Contrast (computed) |
|---|---|---|---|
| Background | Porcelain | `#F7F7F4` | |
| Text | Ink | `#12161C` | 16.9:1 on Porcelain |
| Secondary text | Slate | `#56606E` | 5.9:1 on Porcelain |
| Caret, selection, primary action | Selection Cobalt | `#2251D1` | 6.2:1 on Porcelain; white on Cobalt 6.6:1 |
| Sentence parts (backgrounds only) | Mint («ماذا»), Sky («لمن»), Sand («الأسلوب») | tints, to be set | text stays Ink |
| Result stage | Stage | `#14171C` | Porcelain on Stage 16.7:1 |

Why blue here and not elsewhere: it is the colour of selected text in an editor, which is the territory's metaphor. Cobalt is common in tech brands, so it stays a signal and never fills large areas.

**Type hypothesis (OFL).** Arabic display and UI: Readex Pro (Arabic and Latin in one family). The learner's own sentence: Noto Naskh Arabic, so «your words» look like writing. Latin: Readex Pro. Mono: JetBrains Mono for prompts and file names.

**Imagery.** Product UI and typography first; diagrams that connect words to results. Photography appears only inside results (for example the café page a learner made). No illustrated characters.

**Motion idea.** A caret blinks; words get selected and tinted; the tint travels along the connector and the matching part of the result updates while layout blocks fall into place. Short and smooth. Reduced motion: the tint appears and the result cross-fades.

**Homepage scene.** The hero question is an editable line with a blinking caret and three suggestion chips. Choosing one assembles a small preview of a site, an image or a storyboard, labelled «محاكاة جاهزة».

**Learning card.** A sentence card: the learner's sentence with its tinted parts on top, the result thumbnail below, one suggestion to improve it.

**Risk.** It can look like a chat or prompt tool rather than a school, feel austere to a 15-year-old, or collapse into the generic AI text box. It depends on excellent Arabic typesetting. The dark stage can creep into a dark UI. Mitigation: show made results at large size, keep the caret playful, never use chat bubbles as the main pattern.
Word risk: do not name the device, a section or a feature «سطر». Satr («سطر») is Tuwaiq Academy's learning platform, so the word already belongs to Saudi learning (`research/references/COMPETITIVE_LANDSCAPE.md` §A1). Plain use in an instruction, such as «اكتب في سطر واحد», is fine.

**Paired name direction.** **«يصير» Yseer**: in فصحى «صار يصير» means «becomes»; in Saudi everyday speech «يصير» means «it can be done». «كلامك يصير موقع». **This is the recommended name direction.** Proposed brand line: «يصير، وتعرف ليش صار» (`BRAND_STRATEGY.md` §6). Details and domain evidence in `NAMES.md`.

### Territory C: «من الخربشة إلى المنتج» Scribble to Shipped

**Core metaphor.** Every project starts as a scribble and gets sharper with each step. Mastery is visible as fidelity: a marker sketch becomes a wireframe, then a finished page. The learner's progress is drawn, not counted. Comes from «create first» (start rough, start now), progressive mastery and the «Improve It» step (one improvement at a time, before and after).

**Mood words.** playful, optimistic, energetic, encouraging, human, bold.

**Position.** Light and bright · warm with fresh accents · playful · energetic but controlled.

**Signature device.** The stroke that cleans up: a hand-drawn marker line that snaps into a precise UI edge when a step succeeds.

**Palette hypothesis.** The colours are semantic and teach the steps: idea, fix, done.

| Role | Name | Hex | Contrast (computed) |
|---|---|---|---|
| Background | Warm White | `#FFFCF5` | |
| Lines and text | Marker Black | `#1C1C1C` | 16.6:1 on Warm White |
| Your idea, draft (backgrounds only) | Sunflower | `#FFC531` | Marker Black on Sunflower 10.8:1 |
| What to improve | Tomato | `#C8372A` | 5.1:1 on Warm White |
| Done | Green | `#157A45` | 5.3:1 on Warm White; white on Green 5.4:1 |
| Sketch guides, links | Sky | `#1F6FC0` | 5.0:1 on Warm White |

**Type hypothesis (OFL).** Arabic display: Baloo Bhaijaan 2 (rounded, friendly). Arabic body and UI: Rubik (Arabic and Latin). Annotations: Aref Ruqaa (the familiar Ruqʿa handwriting style), large sizes only. Latin: Rubik; handwritten accents in Caveat, sparingly.

**Imagery.** Original illustration in marker style, drawn by the route designer as SVG and layered over real product UI. Before and after sliders. No mascots, no robots, no stock photos except as content inside results.

**Motion idea.** SVG lines draw themselves; scribbles morph into clean shapes; a scribbled check mark appears on success; the progress bar is a stroke being drawn. Reduced motion: end states only.

**Homepage scene.** Five rough scribbles (a poster, a site, a film frame, a team, a question mark). Tapping one cleans it up into a polished preview of that path.

**Learning card.** A two-state card: the sketch on one side, the finished piece on the other, and the one improvement between them.

**Risk.** It can feel childish to professionals and designers; hand-drawn style can look messy (the «creativity without chaos» tension); illustration takes real production time; doodle styles are common in education brands; handwriting faces lose legibility at small sizes. Mitigation: sketches only at the edges of the experience, crisp UI wherever the learner reads or acts.

**Paired name direction.** **«سوّي» Sawwi**: in Saudi speech «سوّي» means «make it»; in فصحى «سوّى الشيء» means he shaped it and made it even and right. The name holds both ends of the territory: start rough now, finish well-formed. Details and domain evidence in `NAMES.md`.

---

## 8. What every route delivers (from `PROJECT_STATUS.md`)

Concept, moodboard, palette, Arabic and Latin typography, logo concept, iconography, illustration direction, photography direction, UI examples (desktop and mobile), motion principles, learning cards: all as rendered previews (PNG) inspected as images, in `brand/routes/<a|b|c>/`.

Evaluation criteria (directive §3): Arabic readability; visual comfort; educational suitability; memorability; accessibility; professional quality; mobile experience; long-term scalability; distinctiveness. Add one question from §30: does a first-time visitor feel «I can make this»?

## 9. Names in the routes

The paired names are working hypotheses. Domain evidence (RDAP and SaudiNIC WHOIS, with method and timestamp) and risks are in `NAMES.md`. Trademark availability: «غير متحقق». The recommended name is «يصير», with «سوّي» second; the visual route is still chosen on the rendered previews. Build each logo concept so the wordmark can be swapped without redrawing the system. Do not design a robot, brain, chip or sparkle symbol.
