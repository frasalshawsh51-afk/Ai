---
id: visual-01
title: من الهدف إلى الاتجاه البصري
path: visual
order: 1
level: 1
minutes_estimate: 5          # steps 1-5 (about 5:15 on the lesson clock); step 6 adds 3-8 min. Estimate until measured.
first_success_at: "3:40"     # the «اتجاهك البصري» card appears (screen 4.4)
produces: visual-direction   # «اتجاهك البصري» card, saved to «أعمالي» (v1 at 4.4, v2 at 5.2)
genuine_material:
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/p12-run.md   # step 7 panel, Level 2
  - ../AI-Mastery-Arabic-Course/prompts/cards/P12.md              # mini identity guide prompt and its run note
  - ../AI-Mastery-Arabic-Course/prompts/cards/P07.md              # idea of fixed vs varying elements (step 7 reference only)
tool_facts:
  - "[[tool:unsplash.access]] tools.json unsplash.access (verified 2026-12-08)"
  - "[[tool:unsplash.licensing]] tools.json unsplash.licensing (verified 2026-12-08)"
  - "[[tool:chatgpt-images.access]] VF-IM-01 (web, desktop, iOS, Android; checked 2026-12-08)"
  - "[[tool:coolors.official_docs_url]] tools.json coolors (the palette pick of the tools-research track, verified 2026-12-08)"
  - "[[tool:claude.min_age]] C41 (18+ or local minimum, whichever is higher)"
  - "[[tool:chatgpt.min_age]] VF-OA-02 (13+; under 18 needs parent or guardian permission)"
  - "VF-OA-05 (do not present output as human-generated), C26 (WCAG 2.2 contrast)"
---

## Overview

**Objective.** In about five minutes the learner turns one promo idea into a saved visual direction: a purpose, a viewer, a message of 6 words or fewer, one licensed reference photo with the qualities they like, and a four-colour palette whose text contrast is checked. Then they make one improvement: a single main element and a quiet space for the message.

**Educational purpose.** Directive §4 lists the first abilities as knowing what you want, finding references and developing judgement. This lesson makes those three concrete before any AI tool appears, so the visual prompt in `visual-02` is built from decisions the learner already owns. Steps 1-2 show the whole task and name its parts (`C10`, `C11`, `C7` pretraining). Step 4 is a fully worked completion path with defaults, as the first lesson of a path should be (`C2`, `C3`). Step 5 is one change shown before and after (`C2`, `C7` signalling).

**Project data.** «مقهى الركن», a small neighbourhood coffee shop in Riyadh, launches a new drink: «قهوة باردة بالهيل». Viewers: employees and students passing in the morning. Sizes: 1:1, 4:5, 9:16. No prices, no dates, no real brands, no real people. Every screen that uses it shows `L-TRAIN`. The learner can switch to their own product at 4.1 («أستخدم منتجي») and at every later input.

**New terms (5, each shown with English at first use).** المرجع البصري (4.2) · لوحة الألوان (4.3) · التباين (4.3) · الاتجاه البصري (4.4) · الترخيص (7.2). Two of these need a glossary change; see open question 2.

### Five-minute timing (lesson clock starts when screen 1.1 opens)

| Screen | What the learner does | Seconds | Cumulative at end |
|---|---|---|---|
| 1.1 Result | looks at the finished promo, may switch sizes | 15 | 0:15 |
| 2.1 Idea | reads one line, taps up to four diagram nodes | 30 | 0:45 |
| 3.1 Tool strip | sees that no account is needed, may open a tool sheet | 15 | 1:00 |
| 4.1 Purpose and message | taps a purpose, taps or types a message | 40 | 1:40 |
| 4.2 Reference | picks 1 of 3 photos, taps 2 or more qualities | 50 | 2:30 |
| 4.3 Palette | reads 4 colours and the contrast line, may swap | 70 | 3:40 |
| 4.4 Direction card | **first success: the card appears at 3:40** and is saved | 20 | 4:00 |
| 5.1 Improve, before and after | moves the slider | 30 | 4:30 |
| 5.2 Improve, own card | picks one main element and the quiet space | 30 | 5:00 |
| 5.3 Finish | sees own card before and after | 15 | 5:15 |

Steps 1-4 end at 4:00. With about 20 s on the homepage (estimate; the homepage belongs to the learning-design track), the first success appears at about 4:00 after arrival, inside the five-minute target of directive §28. All times are estimates until a think-aloud pilot (LEARNING_MODEL Q3).

### Labels used in this lesson (text exactly as on screen)

- `L-TRAIN`: «بيانات تدريبية»
- `L-TEMPLATE`: «من قالب داخل المدرسة · تجميع آلي من قالب، بدون ذكاء اصطناعي»
- `L-RULE`: «فحص آلي بسيط»
- `L-SIM`: «محاكاة مُعدّة»
- `L-ILLUS`: «رسم بالكود من المدرسة»
- `L-PHOTO`: «صورة فوتوغرافية: {المصوّر} · Unsplash · {الترخيص}» (values from the asset register)
- `L-GEN`: «صورة مولّدة: ChatGPT Images · {النموذج} · {التاريخ}» (only for a stored genuine run)
- `L-RUN-P12`: «نتيجة حقيقية: Claude Code في وضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude · claude-sonnet-5-5 · 8 ديسمبر 2026»

`L-RUN-P12` follows the run record exactly: `p12-run`, tool "Claude Code CLI print mode (no tools, neutral system prompt) — stands in for a plain Claude chat", model `claude-sonnet-5-5`, run at 2026-12-08T13:07:00Z.

### Assets

| ID | Asset | Status | Label on screen | Notes |
|---|---|---|---|---|
| `coffee-promo-1x1`, `-4x5`, `-9x16` | Finished promo in three sizes, Arabic headline as a live HTML text layer | **to produce** (shared with `visual-03` screen 1.1) | `L-GEN` if a genuine ChatGPT Images run is stored with tool, model, date, run ID and exact prompt; otherwise `L-ILLUS` (hand-coded SVG). Plus `L-TRAIN` | Never ship 1.1 with a placeholder or a made-up "AI" image. A genuine run needs owner approval (LEARNING_MODEL Q2). The headline is never inside the generated pixels |
| `ref-morning`, `ref-dark-table`, `ref-street-colour` | Three reference photographs | **to produce (select)** from Unsplash | `L-PHOTO` per photo | Photo brief below. Record author, URL, licence and date in `brand/assets/ASSET_REGISTER.md`. If no suitable photo exists for a slot, use an owner photo (recorded), never an AI image, because this screen teaches photography as reference |
| `palette-<ref>` | Four role colours plus two alternates per role, HEX and Arabic name, per photo | **to produce** after the photos are chosen | none (data) | Extract 8 candidates per photo at build time (median cut), then a designer assigns roles. Default text on background must reach at least 4.5:1, ideally 7:1 |
| `colour-names-ar` | Local table that names any HEX in Arabic | **to produce** (data, below) | none | Used for uploaded photos in step 6 |
| `busy-vs-focus` | Two SVG compositions that take the learner's palette as CSS variables | **to produce** | `L-ILLUS` | Before: cup, beans, cardamom, pastry, pattern, three accent spots, no free area. After: one cup, cardamom as a small detail, one accent, a large quiet area with the learner's message as live text |
| `spot-card-contrast` | Prepared direction card with one planted error | **to produce** (template + data below) | `L-SIM` + `L-TRAIN` | Message colour #C9B28F on background #F4ECDF: 1.75:1 (shown as 1.7). Fixed version #6B4F3A on the same background: 6.39:1 |
| `diagram-purpose` | Four-node diagram for 2.1 | **to produce** (component) | none | Nodes link to regions of the 1.1 thumbnail |
| `p12-run` | Genuine run (mini identity guide) | **exists** | `L-RUN-P12` | Only the colour table is excerpted, unedited. The full text opens on request |

**Photo brief for the three references** (selection criteria; the descriptor chips in 4.2 must be true of the chosen photo):

| Slot | Must show | Must not show |
|---|---|---|
| `ref-morning` | one glass of iced coffee near a window, soft warm side light, light neutral wall, wide calm empty area | people, faces, hands with rings or tattoos, logos, readable text, brand packaging |
| `ref-dark-table` | close top-down shot of coffee and spice on a dark wood or stone surface, one pool of light | same as above |
| `ref-street-colour` | a cup on a ledge in front of a strongly coloured wall in daylight, subject in the centre | same as above |

The three slots differ on purpose: light background, dark background and bold colour, so the palettes and the later contrast decisions differ visibly. Each slot's name and its four descriptor chips (light, colours, arrangement, mood) are the 4.2 Copy lines, in order: names 1 to 3, then chips 1 to 4 for `ref-morning`, 5 to 8 for `ref-dark-table` and 9 to 12 for `ref-street-colour`. A photo is accepted only if all four of its chips are true of it.

**`colour-names-ar` vocabulary.** OKLCH hue and lightness bands decide the name. The modifiers are «فاتح» and «داكن».

- Neutrals: أبيض، عاجي، كريمي، رملي، بيج، رمادي، رمادي دافئ، أسود
- Browns and yellows: بنّي، قهوائي، طيني، ذهبي، أصفر، برتقالي
- Others: أخضر، زيتوني، أحمر، وردي، بنفسجي، أزرق، كحلي، فيروزي

### Genuine material reused

- `p12-run` with prompt card `P12` (step 7, Level 2). The panel's observations come from the card's run note and from the stored output. The output gives HEX codes with shares of 65%, 30% and 5%. It names the colour pairs to check and invents no contrast numbers. It gives no quiet space for the title, because the request gave no composition.
- Nothing else from the previous course appears in this lesson; its genuine runs and images are used in `visual-02` and `visual-03`.

### Placeholders used

| Placeholder | Value checked 2026-12-08 | Source |
|---|---|---|
| `[[tool:unsplash.access]]` | the website unsplash.com and an iOS app; the site has no Arabic interface | `tools.json` `unsplash.access` (verified) |
| `[[tool:unsplash.licensing]]` | free to download, copy, modify and use, including commercial use, without permission or credit; not allowed: selling photos without significant change, compiling photos for a competing service, using them to train AI; Unsplash+ photos have a separate paid licence. Minimum age 13 (`unsplash.min_age`) | `tools.json` `unsplash.licensing` (verified) |
| `[[tool:chatgpt-images.access]]` | web, desktop app, iOS and Android apps | VF-IM-01; `tools.json` `chatgpt-images.access` (verified) |
| `[[tool:coolors.official_docs_url]]` | https://coolors-help.zendesk.com/hc/en-us; Coolors needs no account to generate palettes or check contrast; users must be older than 14, and minors use it under adult supervision (`coolors.min_age`) | `tools.json` `coolors` (verified) |
| `[[tool:claude.min_age]]` | 18 or the local minimum, whichever is higher | C41 |
| `[[tool:chatgpt.min_age]]` | 13 or the country minimum; under 18 needs a parent's or guardian's permission | VF-OA-02; `tools.json` `chatgpt.min_age` |

### Open questions

1. **Coffee promo asset.** Screen 1.1 needs `coffee-promo-*`. A genuine ChatGPT Images run needs owner approval and an account with image quota (the previous course's account was blocked until 10 December 2026, 11:40). Until then the fallback is an original SVG illustration labelled `L-ILLUS`. Which one should Phase Three ship?
2. **Glossary. Resolved 2026-12-08:** التباين now starts in `visual-01`, and المرجع البصري was added with the proposed meaning (`CONTENT_GUIDELINES.md` §5).
3. **Tool ids and fields. Resolved 2026-12-08:** placeholders now use the `tools.json` IDs and keys. Records exist for `unsplash`, `chatgpt` and the palette pick `coolors`; values are bound in the table above.
4. **Uploads in step 6. Resolved 2026-12-08:** acceptable under `LEARNING_MODEL.md` §7. The photo stays in the open page only; the school stores the HEX values and nothing else, and the screen says so in one line.
5. **Provenance wording for `L-ILLUS`. Resolved 2026-12-08:** the label is now «رسم بالكود من المدرسة», and its «كيف انصنع؟» line says that an AI agent wrote the SVG code under the school's direction (`CONTENT_GUIDELINES.md` §6).

---

## Screen 1.1 · Result · The finished promo in three sizes
Time: ~15 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] إعلان «مقهى الركن» بثلاثة مقاسات
[sub] هذا مثال لما ستصنعه في 3 دروس قصيرة، ونبدأ اليوم بالاتجاه البصري.
[label] مربع 1:1
[label] منشور 4:5
[label] قصة 9:16
[label] كيف انصنعت؟
[body] صنعنا الصورة بأداة ChatGPT Images من البرومبت المعروض هنا، ثم كتبنا النص العربي في طبقة فوقها.
[body] رسمنا الصورة بالكود بالاتجاه البصري نفسه، والنص العربي مكتوب في طبقة فوقها.
[cta] يلا نبدأ

**Interaction**
- Component: `ResultShowcase` with a three-way size switch (toggle buttons with `aria-pressed`, the `DeviceSwitch` pattern).
- Data: `coffee-promo-1x1`, `-4x5`, `-9x16` with a manifest field `kind: generated | illustration`. The first `[body]` line shows only when `kind = generated`, with the run record (tool, model, date, run ID, exact prompt). The second shows only when `kind = illustration`.
- States: default (4:5 shown first) · size switched · «كيف انصنعت؟» open.
- Feedback: none.
- Purpose: show the whole task before its parts (`C10`, `C11` demonstration). The three sizes preview what `visual-03` teaches without naming any term yet (`C7` pretraining comes in 2.1).
- Label: `L-TRAIN` once, plus `L-GEN` or `L-ILLUS` from the manifest, at the start of the image block.
- Next: «يلا نبدأ» opens 2.1.

## Screen 2.1 · Idea · One message for one viewer
Time: ~30 s · Level 1 · Optional: no

**Copy**
[h] رسالة واحدة لشخص واحد في ثانية
[body] قبل الألوان والصور، قرّر ماذا تقول الصورة ولمن.
[label] الهدف
[body] أن يجرّب المارّة قهوة الهيل الباردة.
[label] المشاهد
[body] موظف أو طالب يمرّ صباحًا في طريقه.
[label] الرسالة
[body] جملة قصيرة تُفهم بلمحة، مثل اسم المشروب الجديد.
[label] القرارات البصرية
[body] الضوء والألوان وترتيب العناصر تخدم هذه الرسالة وحدها.
[label] ليش رسالة واحدة؟
[faq] من يمرّ بالإعلان قد يراه لحظة ثم يكمل طريقه. فكرتان في صورة واحدة تتنافسان على هذه اللحظة، فاترك الثانية للنص المرافق.
[cta] نختار الأداة

**Interaction**
- Component: `Diagram` with four nodes in reading order (right to left): purpose, viewer, message, visual decisions. Each node reveals its one sentence. A small thumbnail of the 1.1 promo sits beside the diagram.
- Data: static copy; thumbnail from `coffee-promo-4x5`.
- States: nodes closed · one node open · all seen. The button works from the start; tapping nodes is optional.
- Feedback: not graded. Opening a node highlights its partner in the thumbnail: message to the headline area, visual decisions to the cup and its colours, purpose to the whole frame. The viewer node has no region.
- Purpose: name the four decisions the learner makes in step 4 before they make them (`C7` pretraining). One sentence per node sits next to its part of the picture (`C4`), with no separate legend (`C5`). Body words: 37.
- Label: `L-TRAIN`.
- Next: «نختار الأداة» opens 3.1.

## Screen 3.1 · Tool · One strip
Time: ~15 s · Level 1 · Optional: no

**Copy**
[h] هذا الدرس ما يحتاج حساب
[card] Unsplash | صور فوتوغرافية للإلهام، اخترنا لك منها ثلاثًا
[card] لوحة الألوان | تصنعها هنا من الصورة التي تختارها
[card] ChatGPT Images | نصنع به الصورة في الدرس التالي
[cta] أكتب هدفي

**Interaction**
- Component: two `ToolChip` cards (Unsplash, ChatGPT Images) that open `ToolSheet`; the palette card is plain text because the palette is made in the school.
- Data: `tools.json` records `unsplash` (`[[tool:unsplash.access]]`, `[[tool:unsplash.licensing]]`, `[[tool:unsplash.verified_on]]`) and `chatgpt-images` (`[[tool:chatgpt-images.access]]`, VF-IM-01). If the Unsplash record is still missing at build time, its card shows no chip and links to the official site from the asset register.
- States: default · sheet open · sheet closed (focus returns to the chip).
- Feedback: none. Nothing is stored; the tool path for the visual path is chosen in `visual-02` screen 3.1.
- Purpose: density rule of LEARNING_MODEL §3 step 3. The try step happens inside the school, so the tool step collapses to one strip and the first success is not delayed. The strip still says where the material comes from and which tool comes next (directive §8.3). No account step here, so no age line is needed; the age appears in `visual-02` before the account step.
- Label: none.
- Next: «أكتب هدفي» opens 4.1.

## Screen 4.1 · Try · Purpose and message
Time: ~40 s · Level 1 · Optional: no

**Copy**
[h] وش رسالة صورتك؟
[sub] اختر هدفًا، ثم اكتب رسالة من 6 كلمات أو أقل.
[label] أعلن عن منتج جديد
[label] أدعو الناس للزيارة
[label] أعرّف بالمكان
[label] المشاهد
[label] موظفون وطلاب يمرّون صباحًا
[label] غيّر
[label] رسالتك
[os] قهوة باردة بالهيل
[os] جديدنا: قهوة باردة بالهيل
[os] جرّب الهيل في قهوتك الباردة
[label] أستخدم منتجي
[label] اسم منتجك
[ui] ما تكتبه يبقى في متصفحك فقط.
[ui] لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.
[ui] اكتب رسالتك، أو المس مثالًا وعدّله.
[ui] رسالتك {n} كلمات، فاختصرها إلى 6 أو أقل لتُقرأ بلمحة.
[ui] هل في رسالتك فكرتان؟ اختر واحدة للصورة، والثانية للنص المرافق.
[ui] تمام، رسالة واحدة في {n} كلمات. الآن اختر مرجعًا.
[ui] خذ مثالًا جاهزًا، ثم عدّله بكلماتك.
[cta] أختار المرجع

**Interaction**
- Component: `ChoiceCards` (purpose, radio group) + `IdeaInput` (message) with three tappable examples. The viewer is pre-filled from the project and editable with «غيّر». «أستخدم منتجي» is the one secondary action. It clears the coffee defaults and shows «اسم منتجك» with an empty viewer field.
- Data: project defaults `data.visual.coffee` (`L-TRAIN`); the first purpose chip is pre-selected. Stored in `works[]` as a draft `visual-direction`: `{project, product, purpose, viewer, message}`.
- States: empty · typing · too long · two ideas · valid · second miss.
- Feedback (Copy order): the two privacy lines are the shared `IdeaInput` footer, shown once. Then the five rule messages:
  1. empty on submit;
  2. more than 6 words. `{n}` agrees with the noun: plural from 3 to 10, singular from 11;
  3. a separator mark between words (Arabic comma, full stop, semicolon, question or exclamation mark). It is phrased as a question, not a verdict;
  4. valid, 1 to 6 words. The app writes the dual and singular forms for 1 and 2;
  5. after two misses, the examples are highlighted. The learner can always continue.
- Purpose: start from purpose and message, the first abilities in directive §4. The 6-word limit is a school rule that keeps the message readable at a glance and fits the `[os]` budget it will use in `visual-03`. Examples remove the empty-box problem (LEARNING_MODEL §3 step 4).
- Label: `L-TRAIN` (coffee mode only); `L-RULE` next to messages 2 to 4.
- Next: «أختار المرجع» opens 4.2, enabled once a purpose is chosen and the message is valid or the learner has seen message 5.

## Screen 4.2 · Try · Pick a reference and what you like
Time: ~50 s · Level 1 · Optional: no

**Copy**
[h] أي صورة أقرب لإعلانك؟
[sub] المرجع البصري (Reference) صورة تلهمك فقط، ولن تكون صورة إعلانك.
[label] ضوء الصباح
[label] طاولة داكنة
[label] ألوان الحي
[sub] المس شيئين أو أكثر يعجبانك فيها.
[label] الضوء
[label] الألوان
[label] ترتيب العناصر
[label] الإحساس
[label] ضوء نافذة جانبي ناعم
[label] كريمي وبنّي دافئ
[label] كوب واحد وفراغ واسع
[label] هادئ ومنعش
[label] ضوء مركّز على الكوب
[label] بنّي داكن ولمسة ذهبية
[label] لقطة قريبة من الأعلى
[label] عميق ودافئ
[label] شمس نهار واضحة
[label] جدار ملوّن وألوان جريئة
[label] الكوب في وسط الإطار
[label] حيوي ومرح
[ui] اخترت «{name}». الآن المس شيئين يعجبانك فيها.
[ui] أخذنا «{aspect}». اختر شيئًا آخر يعجبك.
[ui] تمام، هذه كلماتك: {words}. نستخرج الآن ألوانك.
[cta] أستخرج ألواني

**Interaction**
- Component: `ChoiceCards` with three photos (radio group), then four aspect chips (multi-select). Tapping an aspect places a numbered marker on the photo where that quality is, with its descriptor chip beside the marker.
- Data: `ref-morning`, `ref-dark-table`, `ref-street-colour` with descriptor sets from the photo brief (overview). Marker positions are stored per photo. The chosen reference ID and descriptor words are added to the draft `visual-direction` as `referenceId` and `likes[]`.
- States: no photo · photo chosen · one aspect · two or more aspects. The learner can change the photo at any time; aspects reset with a one-line notice.
- Feedback (Copy order): (1) photo chosen; (2) one aspect chosen; (3) two or more aspects. Not graded: every photo and aspect is valid.
- Purpose: reference analysis from directive §14, starting with "what I like". The descriptor sits on the photo where the quality is (`C4`, `C7` signalling), so the learner sees that a reference gives words and decisions, not pixels to copy. The honesty line in `[sub]` says the reference is for inspiration only.
- Label: `L-PHOTO` on each photo, from the asset register. `L-TRAIN` on the screen.
- Next: «أستخرج ألواني» opens 4.3, enabled after one photo and at least one aspect.

## Screen 4.3 · Try · Palette from the reference
Time: ~70 s · Level 1 · Optional: no

**Copy**
[h] ألوانك من الصورة نفسها
[sub] لوحة الألوان (Color palette): خلفية ونص ولون مساعد، ولمسة صغيرة تلفت النظر.
[label] الخلفية
[label] النص
[label] لون مساعد
[label] اللمسة
[body] التباين (Contrast) بين النص والخلفية: {ratio} إلى 1.
[ui] يُقرأ بوضوح: الحد الأدنى 4.5 إلى 1.
[ui] أقل من الحد الأدنى: اختر لونًا أغمق أو أفتح للنص.
[label] اقلب الخلفية والنص
[label] بدائل من الصورة
[label] ليش 4.5 إلى 1؟
[faq] هذا الحد الأدنى لتباين النص العادي في معيار الوصول WCAG 2.2. يسمح المعيار بأقل للنص الكبير، لكنه لا يحدد ما يقابل «الكبير» في الخط العربي، فنطبّق 4.5 على كل نص.
[cta] أشوف اتجاهي

**Interaction**
- Component: `PaletteGenerator`. Four swatches, each with its role, Arabic name and HEX (HEX isolated left to right). A live preview sets the learner's message in the text colour on the background colour. The accent is a short underline. «اقلب الخلفية والنص» swaps the two roles. Tapping a swatch shows «بدائل من الصورة»: two alternates from the same photo.
- Data: `palette-<referenceId>` (build-time extraction, curated). Contrast is computed in the browser with the WCAG 2.x relative-luminance formula. The ratio is truncated to one decimal, never rounded up, so 4.47 shows as 4.4 and fails. The palette is added to the draft `visual-direction` with its ratio.
- States: default palette (passes) · swapped · alternate chosen · passing · failing.
- Feedback (Copy order): the `[body]` line updates live; then (1) ratio of 4.5 or more; (2) ratio under 4.5. Never blocks: a failing palette can still continue, and the card in 4.4 then shows message 2 next to the colours.
- Purpose: choose a small palette from a reference and test text contrast (LEARNING_MODEL §4 `PaletteGenerator`). Contrast is taught as a number the learner can check, with colour names and ratios in text, not colour alone (`C26`). The rule is 4.5:1 for all text because WCAG gives no Arabic equivalent for "large text" (`C26` note).
- Label: none. The ratio is a calculation, not a judgement, and the disclosure under it names the standard.
- Next: «أشوف اتجاهي» builds the card and opens 4.4. This tap is the 3:40 moment.

## Screen 4.4 · Try · «اتجاهك البصري» (first success)
Time: ~20 s (appears at 3:40) · Level 1 · Optional: no

**Copy**
[h] هذا اتجاهك البصري
[sub] الاتجاه البصري (Visual direction): وصف قصير لشكل إعلانك، تعود إليه في كل صورة.
[label] الهدف
[label] المشاهد
[label] الرسالة
[label] المرجع
[label] الألوان
[label] كلماتك
[ui] حفظناه في «أعمالي».
[label] عدّل اختياراتي
[cta] أحسّنه

**Interaction**
- Component: `ResultShowcase` rendering the template `tpl.visual.direction-card`: reference thumbnail with its photo label, four swatches with names, roles and HEX, the learner's message set live in their palette, the chosen descriptor words, and the purpose and viewer.
- Data: the `visual-direction` work item, saved as version 1 to `works[]` the moment the card renders: `{type: "visual-direction", version: 1, project, product, purpose, viewer, message, referenceId, likes[], palette{bg, text, support, accent, ratio}, mainElement: null, quietSpace: null, day}`. An uploaded reference (step 6) is never stored; the card then shows the palette and the words only.
- States: rendered · saved · storage blocked (the standard LEARNING_MODEL §7 line replaces the saved message) · failing contrast (4.3 message 2 shown beside the swatches).
- Feedback: the saved line only.
- Purpose: the first visible success of the visual path, made entirely from the learner's own choices (LEARNING_MODEL §8.1; `C17`). It becomes the input of the `PromptBuilder` in `visual-02`, so the next lesson starts from work the learner already owns.
- Label: `L-TEMPLATE` on the card; `L-PHOTO` on the thumbnail; `L-TRAIN` in coffee mode.
- Next: «أحسّنه» opens 5.1. «عدّل اختياراتي» returns to 4.1 with all choices kept.

## Screen 5.1 · Improve · Busy or one focus
Time: ~30 s · Level 1 · Optional: no

**Copy**
[h] عنصر رئيسي واحد يكفي
[sub] حرّك المؤشر: الاتجاه نفسه بعناصر كثيرة، ثم بعنصر رئيسي واحد.
[label] قبل
[label] بعد
[os] أين تنظر أولًا؟
[os] لا مكان للرسالة
[os] ثلاث لمسات تتنافس
[os] الكوب أول ما تراه
[os] مساحة هادئة للرسالة
[os] لمسة واحدة فقط
[cta] أطبّقه على اتجاهي

**Interaction**
- Component: `BeforeAfter` (a real range input; a «قبل / بعد» toggle is the alternative). Three numbered markers on each side carry the `[os]` notes inside the picture.
- Data: `busy-vs-focus` SVG templates coloured with the learner's palette through CSS variables; the message on the "after" side is the learner's own, as live text.
- States: slider at «قبل» · moved · at «بعد». No completion condition.
- Feedback: none graded; the markers are the explanation.
- Purpose: a worked contrast of a weak and a strong version that differ in one thing, the number of focal elements (`C2`). Notes sit on the picture (`C4`) and the marker numbers guide the eye (`C7` signalling). Showing it in the learner's own colours makes the change about their work, not ours. Words on screen, buttons and toggles included: 38.
- Label: `L-ILLUS`.
- Next: «أطبّقه على اتجاهي» opens 5.2.

## Screen 5.2 · Improve · Choose one main element and the quiet space
Time: ~30 s · Level 1 · Optional: no

**Copy**
[h] وش العنصر الرئيسي في إعلانك؟
[sub] اختر عنصرًا واحدًا، ثم مكانًا هادئًا تُكتب فيه الرسالة.
[label] كوب القهوة الباردة
[label] حبات الهيل قريبة
[label] واجهة المقهى
[label] أعلى الصورة
[label] يمين الصورة
[label] أسفل الصورة
[ui] تمام: {element} يخدم هدفك «{purpose}».
[ui] الهيل يعرّف بالنكهة لا بالمشروب، فاجعله تفصيلة بجانب الكوب.
[ui] الواجهة تعرّف بالمكان، وهدفك منتج جديد. جرّب الكوب.
[ui] مكان مناسب: تُقرأ الرسالة أولًا، ولا تغطي العنصر الرئيسي.
[ui] أسفل القصة قد تغطيه أزرار التطبيق، فجرّب الأعلى أو اليمين.
[cta] أحدّث اتجاهي

**Interaction**
- Component: two `ChoiceCards` groups (main element, quiet space), each a radio group. In own-product mode the element group becomes an `IdeaInput` with examples built from the product name.
- Data: rule table `rules.visual.main-element` (`L-RULE`):

| Purpose chosen in 4.1 | Fits (message 1) | Nudge |
|---|---|---|
| chip 1, new product | cup | cardamom: message 2 · storefront: message 3 |
| chip 2, invite a visit | cup or storefront | cardamom: message 2 |
| chip 3, introduce the place | storefront | cup and cardamom: message 1 (not wrong; the learner decides) |

  Quiet space: top or right gives message 4; bottom gives message 5. The result is saved as version 2 of the same work item (`mainElement`, `quietSpace`).
- States: nothing chosen · element chosen · both chosen · saved.
- Feedback (Copy order): messages 1 to 5 as mapped above. Never blocks; the learner may keep any choice.
- Purpose: the learner makes the same one change on their own result (LEARNING_MODEL §3 step 5). Choosing the element against the stated purpose practises judgement, and the quiet space prepares the composition and text decisions of `visual-02` and `visual-03`. Message 5 follows the course's tested advice for vertical images (prompt card `P09`): the bottom of a story may sit under app buttons.
- Label: `L-RULE` on the messages; `L-TRAIN` in coffee mode.
- Next: «أحدّث اتجاهي» saves version 2 and opens 5.3.

## Screen 5.3 · Improve · Your card before and after
Time: ~15 s · Level 1 · Optional: no

**Copy**
[h] اتجاهك قبل وبعد
[sub] أضفت عنصرًا رئيسيًا ومكانًا للرسالة، فصار اتجاهك جاهزًا لصناعة الصورة.
[ui] حفظنا النسخة الجديدة في «أعمالي».
[card] الدرس التالي | البرومبت البصري وتقييم التكوين · نحو 7 دقائق تقديرًا
[cta] أجرّب على منتجي

**Interaction**
- Component: `BeforeAfter` (toggle) showing version 1 and version 2 of the learner's own card; the next-lesson card is the one secondary action.
- Data: `works[]` versions 1 and 2. Reaching this screen marks `lessons.visual-01` as finished (steps 1 to 5) and schedules the spaced review (LEARNING_MODEL §7).
- States: before · after.
- Feedback: the saved line.
- Purpose: every lesson ends with a before and after of the learner's own result (LEARNING_MODEL §8.3), and the finish screen names what they made and the next lesson with its minutes (§8.4).
- Label: `L-TEMPLATE`.
- Next: «أجرّب على منتجي» opens 6.1. The next-lesson card starts `visual-02`.

## Screen 6.1 · Apply · A direction for your own product
Time: 3-8 min · Level 1 · Optional: yes (tracked separately)

**Copy**
[h] دورك: اتجاه لمنتجك أنت
[body] اختر منتجًا من مشروعك أو فكرتك، واصنع له اتجاهًا بصريًا بالخطوات نفسها.
[body] للمرجع: اختر من صورنا الثلاث، أو ارفع صورة من جهازك.
[ui] الصورة تبقى في هذه الصفحة، ونحفظ ألوانها فقط.
[ui] لا ترفع صورة فيها أشخاص أو بيانات خاصة.
[body] رسالة واحدة لا تزيد على 6 كلمات
[body] مرجع واحد، وأعرف ما أعجبني فيه
[body] أربعة ألوان، لكل لون دور
[body] تباين النص 4.5 إلى 1 أو أكثر
[body] عنصر رئيسي واحد ومساحة هادئة للرسالة
[label] احفظ التحدي لبعدين
[cta] كمّلت

**Interaction**
- Component: `Challenge` that reopens 4.1 to 5.2 in own-product mode, then `Checklist` (five native checkboxes, the last five `[body]` lines).
- Data: a second `visual-direction` work item with `project: "own"`. An uploaded photo is read into a canvas, never stored or sent; the browser extracts six candidates (k-means), assigns roles (lightest to background, darkest to text, most saturated to accent, the rest to support), names them with `colour-names-ar`, and computes the contrast.
- States: not started · in progress · checklist partly ticked · done · saved for later.
- Feedback: the checklist is self-assessed with no score (LEARNING_MODEL §3 step 6). Rule-based messages from 4.1 to 5.2 apply as before.
- Purpose: application to a new case (`C11` application) with fading support: the same steps without the coffee defaults (`C3`).
- Label: `L-TEMPLATE` on the extracted palette and the card.
- Next: «كمّلت» opens 6.2. «احفظ التحدي لبعدين» stores it as open in «أعمالي».

## Screen 6.2 · Apply · Three quick questions
Time: ~60 s · Level 1 · Optional: yes

**Copy**
[h] 3 أسئلة سريعة تثبّت الفكرة
[sub] ماذا تقرر قبل أن تختار الألوان والمرجع؟
[label] الهدف والرسالة ولمن
[label] نوع الخط
[label] مقاسات الصورة
[ui] صحيح: الهدف والمشاهد والرسالة تحدد ما يخدمه كل لون وكل عنصر.
[ui] الخط والمقاس يأتيان لاحقًا، فابدأ بما تريد قوله ولمن.
[sub] لماذا لا نستخدم صورة المرجع نفسها في الإعلان؟
[label] لأنها لا تُظهر منتجك
[label] لأن الصور الفوتوغرافية ممنوعة
[label] لأن ألوانها لا تناسبنا
[ui] صحيح: المرجع يُظهر منتج غيرك ومكانه، وإعلانك يُظهر منتجك ورسالتك.
[ui] قد تسمح الرخصة باستخدامها، لكنها لا تُظهر منتجك ولا رسالتك.
[sub] في هذا الاتجاه مشكلة واحدة تصعّب القراءة. المس مكانها.
[ui] لون الرسالة قريب من الخلفية: التباين 1.7 إلى 1، والحد الأدنى 4.5.
[cta] انتهيت

**Interaction**
- Component: `QuickCheck` with three items: recall (question 1), an explanatory why-question (question 2), and spot the problem (question 3, a `SpotTheProblem` on `spot-card-contrast`). The lesson has no AI output. So the third item is a planted error in a prepared card, not a tool error.
- Data: options and explanations in the Copy block; the planted card uses #C9B28F on #F4ECDF (1.75:1, shown as 1.7). After the answer, the card shows the fixed colour #6B4F3A (6.39:1, shown as 6.3).
- States: unanswered · answered correctly · answered otherwise (explanation shown) · all done.
- Feedback (Copy order): question 1, right then other; question 2, right then other; question 3, the explanation after any tap, with the marker on the message.
- Purpose: retrieval of the lesson's three decisions (`C14`), one explanatory question (`C15`), and practice in seeing a contrast failure that the eye can miss (`C26`). Results are stored locally and never graded.
- Label: `L-SIM` and `L-TRAIN` on the planted card.
- Next: «انتهيت» opens 7.

## Screen 7 · Go deeper · Panels
Time: optional · Level 1-2 · Optional: yes (never counted for completion)

**Copy**
[label] أربع طرق لصناعة صورة
[body] التصوير الفوتوغرافي: كاميرا تلتقط مكانًا وأشياء موجودة فعلًا، فاطلب موافقة كل شخص يظهر فيها.
[body] الصورة المولّدة: نموذج يصنعها من وصف مكتوب، فراجع تفاصيلها، واذكر أنها مولّدة.
[body] التصميم الجرافيكي: أشكال وألوان ونصوص ترتبها في محرر أو صفحة، ويبقى النص قابلًا للتعديل.
[body] تعديل الصور: تغيّر صورة موجودة، فتقصّها أو تصحّح ضوءها أو تزيل عنصرًا منها.
[body] إعلان «مقهى الركن» يجمع طريقتين: صورة تصنعها في الدرس التالي، ونصًا عربيًا تكتبه فوقها في الدرس الثالث.
[label] من المرجع إلى فكرتك
[body] اسأل المرجع أربعة أسئلة: ماذا يعجبني فيه؟ وماذا لا يناسب مشروعي؟ وماذا أحتفظ به؟ وماذا أغيّر؟
[body] مثال من «ضوء الصباح»: أحتفظ بالضوء الجانبي والفراغ الواسع، وأغيّر المشروب إلى قهوتنا بالهيل.
[body] خذ من المرجع لغته البصرية: نوع الضوء، والألوان، وطريقة ترتيب العناصر. ولا تنسخ شعارًا أو هوية مميزة لجهة أخرى، ولا صورة شخص.
[body] الترخيص (License) إذن مكتوب يحدد كيف تستخدم صورة غيرك، فاقرأه قبل أي استخدام: [[tool:unsplash.licensing]]
[label] أدوات الألوان على الويب
[body] بعض أدوات الويب تستخرج لوحة ألوان من صورة، وتحسب التباين بين لونين.
[body] بطاقتها في دليل الأدوات فيها رابطها وشروطها: [[tool:coolors.official_docs_url]]
[label] دليل هوية في صفحة
[body] حين يكبر مشروعك، اجمع قراراتك في صفحة واحدة: الألوان والخط وقواعد الصور والممنوعات.
[body] جرّبنا البرومبت (Prompt) P12 على مشروع «معرض الأفكار». اقترح الرد رموز ألوان ونسبة كل لون، وسمّى الأزواج التي تحتاج فحص تباين.
[body] لكنه لم يذكر مكان العنوان في قواعد الصور، لأننا لم نكتب التكوين في الطلب. ما لا تكتبه لا يظهر في الدليل.
[label] اعرض الرد كاملًا
[body] لتجرّبه بنفسك تحتاج حسابًا في مساعد محادثة، ولكل أداة حدّ أدنى للعمر: [[tool:claude.min_age]] لـ Claude، و[[tool:chatgpt.min_age]] لـ ChatGPT.
[cta] الدرس التالي

**Interaction**
- Component: four `Disclosure` panels, all closed by default, none nested: (1) four ways to make an image; (2) from reference to your idea; (3) palette tools on the web; (4) a one-page identity guide (Level 2) with a `RealOutput` excerpt and a `ToolChip` for Claude.
- Data: panel 1 and 2 static copy. Panel 2 binds `[[tool:unsplash.licensing]]`. Panel 3 binds `[[tool:coolors.official_docs_url]]`; the `coolors` record exists (verified 2026-12-08). If a record is ever missing at build time, the panel is hidden rather than shown empty (LEARNING_MODEL §3 step 7: no «قريبًا» panels). Panel 4 excerpts the `p12-run` colour table unedited, with «…» marking the cut. The full output sits behind «اعرض الرد كاملًا».
- States: each panel closed · open.
- Feedback: none.
- Purpose: directive §11 asks for four things here. Panel 1 separates photography, generated imagery, graphic design and editing; its line on generated images applies VF-OA-05. Panels 2 and 3 cover licences and palette platforms. Panel 4 is the learner's own identity document (Level 2). Panel 2 applies directive §14: like, dislike, keep, change, and never copy logos or distinctive identities. Panel 4 uses a genuine run to show that a tool includes only what the request contains (`C24`: check what is missing). Word counts: 70, 66, 20 and 73, all under 120.
- Label: panel 4 excerpt carries `L-RUN-P12` at its start; the excerpt is `«معرض الأفكار»` data, so `L-TRAIN` too.
- Next: «الدرس التالي» goes to the first screen of `visual-02`.
