---
id: visual-03
title: صلّح مشكلة واحدة، ثم المقاسات والنص العربي
path: visual
order: 3
level: 1
minutes_estimate: 8          # no-account path, steps 1-5. The edit in ChatGPT Images adds 1-3 min. Estimate until measured.
first_success_at: "5:40"     # the promo in three sizes with a live Arabic message is visible and saved (screen 4.5)
produces: promo-set          # fix request, three crop frames, the text layer, the decision, and three exported JPG files
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/complete/images/mistake-center-crop.jpg   # also in project/starter/lesson-07/
  - ../AI-Mastery-Arabic-Course/project/complete/images/ideas-portrait.jpg
  - ../AI-Mastery-Arabic-Course/project/complete/images/v1/ideas-portrait-title-v1.jpg
  - ../AI-Mastery-Arabic-Course/project/complete/images/ideas-portrait-title.jpg
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-07/title-layer.html        # reference implementation of a live text layer
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l07-alt.md                   # also .json and starter 1-alt-text.txt
  - ../AI-Mastery-Arabic-Course/manuscript/module-03/lesson-07.md                 # five checks, crop numbers, v1 review, file sizes
  - ../AI-Mastery-Arabic-Course/prompts/cards/P10.md                              # one-change fix template
  - ../AI-Mastery-Arabic-Course/prompts/cards/P09.md                              # reframe for vertical
  - ../AI-Mastery-Arabic-Course/prompts/cards/P11.md                              # alt text (step 7)
tool_facts:
  - "VF-IM-05 Resize and aspect ratio (tools.json capability, verified)"
  - "VF-IM-06 Comment on the web (tools.json capability, verified); Edit and the Remove brush on mobile (verified-facts); edits may reach beyond the selected area"
  - "VF-IM-07 (language of added text not specified), VF-IM-08 (C2PA and SynthID are not proof)"
  - "[[tool:chatgpt-images.verified_on]] 2026-12-08"
  - "C26 (WCAG 2.2 contrast; no Arabic size equivalent)"
---

## Overview

**Objective.** The learner finishes the coffee promo, or their own. They write a fix request for one problem, compare the versions, and set three crop frames (1:1, 4:5, 9:16). When a crop cannot hold the main element and the quiet space, they ask for a new arrangement instead. They place the Arabic message as live text over the image, check its contrast at the weakest point and keep it out of the safe zones. Then they make one improvement, run a five-item check, decide to accept, revise or reject, and download three JPG files.

**Educational purpose.** Directive §11 lists correcting visual mistakes, preparing image sizes and adding readable Arabic typography. As the last lesson of the path, support fades: the fix request starts empty, with examples only (`C3`). Genuine mistakes from the earlier course are the worked examples (`C2`). These are the centre crop and the first poster version, with our own measured numbers. Contrast is measured, not judged by eye (`C26`). The lesson ends with the standing decision (`C24`).

**Continuity.** The lesson reads the `visual-direction` (message, palette) and the `image-review` from «أعمالي». The tool path chosen in `visual-02` (`toolPath.visual`) decides which variant of 4.2, 4.4 and 4.5 appears, and the learner can switch it in the lesson header. The skip link for experts (Copy on 1.1) appears on steps 1 to 3 and opens 6.1.

**Project data.** «مقهى الركن» (`L-TRAIN`). «معرض الأفكار» appears in the genuine examples of 4.3, 5.1 and 6.2.

**New terms (3).** نسبة الأبعاد (2.1) · هامش الأمان (4.5) · النص البديل (6.2). The second is not in the glossary yet; see open question 2.

### Timing (lesson clock starts when screen 1.1 opens; no-account path)

| Screen | Seconds | Cumulative at end |
|---|---|---|
| 1.1 Result | 15 | 0:15 |
| 2.1 Idea | 30 | 0:45 |
| 3.1 Tool strip | 20 | 1:05 |
| 4.1 Write one fix request | 60 | 2:05 |
| 4.2 Compare the fix | 40 | 2:45 |
| 4.3 Genuine crop mistake | 30 | 3:15 |
| 4.4 Three crop frames | 70 | 4:25 |
| 4.5 Arabic message layer, **first success: the promo in three sizes is visible and saved** | 75 | 5:40 |
| 5.1 One improvement | 60 | 6:40 |
| 5.2 Check, decide, download | 60 | 7:40 |
| 5.3 Finish | 15 | 7:55 |

On the account path, 4.2 adds the edit in ChatGPT Images (1 to 3 minutes), and 4.4 may add a Resize or a new arrangement. All times are estimates until measured.

### Labels used in this lesson

- `L-TRAIN`: «بيانات تدريبية»
- `L-TEMPLATE`: «من قالب داخل المدرسة · تجميع آلي من قالب، بدون ذكاء اصطناعي»
- `L-RULE`: «فحص آلي بسيط»
- `L-ILLUS`: «رسم بالكود من المدرسة»
- `L-GEN`: «صورة مولّدة: ChatGPT Images · {النموذج} · {التاريخ}»
- `L-RUN-CLAUDE`: «نتيجة حقيقية: Claude Code في وضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude · claude-sonnet-5-5 · 8 ديسمبر 2026»

`L-RUN-CLAUDE` here is run `l07-alt` (2026-12-08T13:30:25Z, not resumed). Its record says "Claude Code CLI print mode (no tools, neutral system prompt) — stands in for a plain Claude chat". Claude did not see the image; it received a written description. The screen says so.

### Assets

| ID | Asset | Status | Label on screen | Notes |
|---|---|---|---|---|
| `coffee-promo-1x1`, `-4x5`, `-9x16` | Finished promo with a live text layer | **to produce** (shared with `visual-01` 1.1) | `L-GEN` or `L-ILLUS`, plus `L-TRAIN` | The message is never inside the generated pixels |
| `coffee-fix-before`, `coffee-fix-after` | One-problem fix shown on the no-account path | **to produce** | Preferred: `L-GEN` for a genuine ChatGPT Images edit (Comment) of `coffee-image-default` with the 4.1 filled example, stored with record. Fallback: `L-ILLUS` pair with its own line saying it only explains the idea | The fallback is never shown as a tool edit |
| `coffee-base` | The fixed square image used for cropping, with `boxes.json` (main-element box, quiet-space box) | **to produce** | as its source | Boxes drive the automatic crop feedback |
| `coffee-reframe-9x16` | A vertical version with a new arrangement | **to produce** | `L-GEN` (genuine Resize or `P09` run) or `L-ILLUS` | Shown when the crop cannot hold the cup and the quiet space |
| `mistake-center-crop.jpg`, `ideas-portrait.jpg` | Genuine crop mistake and the new arrangement | **exists** | `L-ILLUS` + `L-TRAIN` | Hand-coded SVG rendered in Chromium; the crop made with FFmpeg (`licenses.md` §4) |
| `ideas-portrait-title-v1.jpg`, `ideas-portrait-title.jpg` | First and final poster versions | **exists** | `L-ILLUS` + `L-TRAIN` | The v1 fault is real and was found by the earlier course's checks |
| `title-layer.html` | Reference implementation of a text layer over an image | **exists** | none (not shown) | Use as an engineering reference only; fonts come from `DESIGN_SYSTEM.md`, not from this file |
| `l07-alt` | Genuine alt-text run | **exists** | `L-RUN-CLAUDE` + `L-TRAIN` | Output shown unedited, including Claude's own count line |
| `safe-zones` | Safe-zone constants per size | **to produce** (school rule) | on-screen note in 4.5 | Proposed: 9:16 top 12% and bottom 20%; 1:1 and 4:5 a 6% margin on every side. A school rule, not a platform number; see open question 3 |

### Genuine material reused and what we say about it

- Centre crop (lesson 7 of the earlier course): 608 of 1920 pixels of width remained, scaled up 1.78 times. The tablet was cut, and no space was left for the title.
- Poster v1 and final (lesson 7): in v1 the two-line title pushed the visit details down to the drawings, and two lines became hard to read. In the final, the title is one line and the drawings moved down.
- File sizes (lesson 7; the files themselves are 2,511,852, 159,750 and 66,088 bytes): PNG 2.5 MB, JPG 160 KB, WebP 66 KB at 1920 × 1080. JPG is about 15 times smaller than PNG, with no visible difference in that drawing.
- `l07-alt`: Claude's line says «عدد الكلمات: 16». The text has 17 words, counted on 2026-12-08 and in lesson 7.
- `P10` template structure, `P09` reframe advice («اترك أسفل الصورة بسيطًا»), `P11` alt-text rules.

### Open questions

1. **Genuine edit, Resize and reframe runs.** `coffee-fix-*` and `coffee-reframe-9x16` should be genuine ChatGPT Images runs (owner approval, LEARNING_MODEL Q2). Until then the illustration fallbacks carry `L-ILLUS` and their own honesty line.
2. **Glossary.** Please add the safe-zone term with the plain meaning used on screen 4.5. Also add the alt-text term from the earlier course's glossary.
3. **Safe-zone numbers.** The overlay values are a school rule, labelled as such on screen. Should the tools-research track verify official guidance for the platforms Saudi learners use most, so the overlay can cite it?
4. **Provenance on export.** The browser export draws the learner's image and text into a new JPG, which may drop embedded provenance data (C2PA, VF-IM-08). The screen says so and tells the learner to keep the original. Alternatively, should the school export only a transparent text layer?
5. **Next step after the path.** 5.3 offers `website-01` as the next step, so the promo goes onto a page. Its title and minutes are read from that lesson's front matter.
6. **Title wording.** The brief gave «صلّح مشكلة وحدة…». This script uses «واحدة» so the title keeps one dialect word («صلّح»), as D3 rule 2 asks. Revert if the lead prefers the original.

---

## Screen 1.1 · Result · The promo, ready in three sizes
Time: ~15 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] إعلانك جاهز بثلاثة مقاسات
[sub] في هذا الدرس تصلح مشكلة واحدة، وتجهّز المقاسات، وتكتب الرسالة العربية فوق الصورة.
[label] مربع 1:1
[label] منشور 4:5
[label] قصة 9:16
[label] كيف انصنعت؟
[body] ولّدنا الصورة بأداة ChatGPT Images، والرسالة نص حي في طبقة فوقها، لا جزء منها.
[body] رسمنا الصورة بالكود. أما الرسالة فنص يُكتب فوق الرسم، ويُعدَّل دون رسم جديد.
[label] أعرف هذا، وديني للتمرين
[cta] أبدأ

**Interaction**
- Component: `ResultShowcase` with the three-way size switch of `visual-01` 1.1. The message is live text, selectable and read by screen readers.
- Data: `coffee-promo-*`; the first `[body]` line for `kind = generated` (with its run record), the second for `kind = illustration`.
- States: default (9:16 first, because this lesson ends with the vertical) · size switched · disclosure open.
- Feedback: none.
- Purpose: show the finished goal of the whole path, and show that the text is a separate layer (`C10`, `C11`).
- Label: `L-TRAIN`; `L-GEN` or `L-ILLUS` on the image.
- Next: «أبدأ» opens 2.1. The skip link opens 6.1.

## Screen 2.1 · Idea · Generating is not the end of the work
Time: ~30 s · Level 1 · Optional: no

**Copy**
[h] توليد الصورة ليس نهاية العمل
[body] الإعلان الجاهز هو الذي راجعته: أربع خطوات تحوّل الصورة إلى إعلان يُقرأ.
[label] أصلح
[body] طلب واحد لعيب واحد، حتى تعرف ما الذي تغيّر.
[label] جهّز المقاسات
[body] نسبة الأبعاد (Aspect ratio) علاقة العرض بالارتفاع، ولكل مكان نشر نسبته.
[label] اكتب الرسالة
[body] الرسالة نص حي فوق الصورة، تعدّله دون صورة جديدة.
[label] افحص ونزّل
[body] اقرأ كل سطر على الجوال، ثم نزّل الملفات.
[label] ليش طلب واحد؟
[faq] حين تجمع ثلاثة طلبات في رسالة واحدة، قد تتغير الصورة كلها، ولا تعرف أي طلب سبّب أي تغيير. ابدأ بأوضح عيب للعين.
[cta] نبدأ بالإصلاح

**Interaction**
- Component: `Diagram` as a four-node flow (fix, sizes, message, check and download); each node reveals one sentence, and the matching part of the 1.1 thumbnail lights up. The skip link stays as the secondary action.
- Data: static copy. The FAQ follows `P10` «خطأ شائع» and «التصحيح السريع». The heading adapts lesson 7's closing line: «توليد النتيجة ليس نهاية العمل».
- States: nodes closed · one open · all seen.
- Feedback: not graded.
- Purpose: name the four steps and the term نسبة الأبعاد before use (`C7` pretraining). Body visible before any node opens: 12 words. The node sentences (37 words) open one at a time.
- Label: none.
- Next: «نبدأ بالإصلاح» opens 3.1.

## Screen 3.1 · Tool · One strip
Time: ~20 s · Level 1 · Optional: no

**Copy**
[h] الإصلاح في الأداة، والباقي هنا
[card] ChatGPT Images | للإصلاح: Comment على الويب، أو Edit على الجوال
[card] المقاسات والنص | تجهّزها هنا بلا حساب، وتنزّل الملفات من الصفحة
[ui] تحققنا من أسماء الأوامر في [[tool:chatgpt-images.verified_on]].
[cta] أكتب طلب الإصلاح

**Interaction**
- Component: `ToolChip` for ChatGPT Images (opens `ToolSheet`); the second card is plain text. The lesson header shows the current tool path with a switch. The skip link stays in the header.
- Data: «Comment» comes from the `chatgpt-images` capability list in `tools.json` (verified 2026-12-08). «Edit» on mobile comes from VF-IM-06. The learner saw the full tool screen, with age and account, in `visual-02` 3.1; the sheet repeats both.
- States: default · sheet open.
- Feedback: none.
- Purpose: density rule of LEARNING_MODEL §3 step 3. The tool was introduced in the previous lesson, so one strip says which part happens where.
- Label: none.
- Next: «أكتب طلب الإصلاح» opens 4.1.

## Screen 4.1 · Try · One problem per request
Time: ~60 s · Level 1 · Optional: no

**Copy**
[h] مشكلة واحدة في كل طلب
[sub] اكتب الطلب في ثلاثة أجزاء: المشكلة ومكانها، ثم التصحيح، ثم ما يبقى كما هو.
[label] المشكلة
[label] مكانها
[label] التصحيح
[label] ما يبقى كما هو
[label] حروف تشبه الكتابة
[label] على غلاف الكوب
[label] غلاف بلا حروف
[label] التكوين والألوان والإضاءة
[ui] ما تكتبه يبقى في متصفحك فقط.
[ui] لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.
[ui] في طلبك تصحيحان. اكتب واحدًا، وابدأ بأوضحهما للعين.
[ui] أين المشكلة في الصورة؟ اذكر مكانها بكلمات قليلة.
[ui] اكتب ما يجب أن يبقى، مثل التكوين والألوان.
[ui] «{word}» لا تُرى بالعين. صِف التصحيح بشيء تراه.
[ui] طلب واحد واضح. انسخه، ثم قارن النسختين.
[cta] انسخ الطلب
[ui] انتسخ.

**Assembled request, filled example** (Arabic, `dir="rtl" lang="ar"`). The template is the `P10` «القالب» section, verbatim, with the four slots.

```text
في الصورة الأخيرة مشكلة واحدة: حروف تشبه الكتابة على غلاف الكوب.
غيّر هذا الجزء فقط: اجعل الغلاف بلا حروف، بلونه الحالي.
أبقِ كل شيء آخر كما هو: التكوين والألوان والإضاءة والمساحة الهادئة.
```

**Interaction**
- Component: `PromptBuilder` with four fields, examples as tappable chips (support fades: nothing is pre-filled), a live assembled request, and copy.
- Data: template `tpl.visual.fix-request` (`P10`). When an `image-review` exists, the first unmet criterion from `visual-02` 5.2 is offered as the first chip. Saved as `works[]` item `{type: "fix-request", text, fields{...}, day}`.
- States: empty · partly filled · two fixes · vague fix · valid · copied.
- Feedback (Copy order): privacy footer once, then five rule messages.
  1. Two fixes. The fix field holds two or more verbs from a fixed list, for example «اجعل» «غيّر» «أزل» «احذف» «كبّر» «انقل». Or the problem field joins two problem words with «و».
  2. The place field is empty.
  3. The keep field is empty.
  4. The fix uses a word the eye cannot check. The list includes «أجمل» «أفضل» «أحلى» «احترافي», and `{word}` is the word found.
  5. Valid.
- Purpose: one change per request, so the learner can tell which request caused which change (`P10`, `C2`). The rules check only what they can check (LEARNING_MODEL §5 rule 6).
- Label: `L-TEMPLATE` on the assembled request; `L-RULE` on messages 1 to 5; `L-TRAIN` on the coffee chips.
- Next: «انسخ الطلب» copies and opens 4.2.

## Screen 4.2 · Try · Compare before and after the fix
Time: ~40 s without the tool · 1-3 min with it · Level 1 · Optional: no

**Copy**
[h] أرسل الطلب، ثم قارن النسختين
[body] على الويب: افتح الصورة، واختر Comment، والمس مكان المشكلة، ثم الصق الطلب.
[body] على الجوال: اختر Edit والمس مكان المشكلة، أو امسح العنصر بفرشاة Remove.
[ui] نزّل النسخة السابقة قبل كل تعديل، فقد يمتد التعديل خارج المكان الذي اخترته.
[ui] تحققنا من هذه الخطوات في [[tool:chatgpt-images.verified_on]].
[label] اعرض صورتك هنا
[h] قبل الإصلاح وبعده
[body] هذا تعديل حقيقي بالطلب نفسه، ولم نغيّر في النتيجة شيئًا.
[body] رسمان بالكود يوضحان الفكرة، وليسا تعديلًا من الأداة.
[label] قبل
[label] بعد
[body] اختفت المشكلة التي سمّيتها
[body] بقي التكوين والألوان والإضاءة
[body] لا مشكلة جديدة قرب مكان التعديل
[cta] أجهّز المقاسات

**Interaction**
- Component: account path: `StepDemo` (two short steps, web and mobile) and an optional local image viewer for the new version. No-account path: `BeforeAfter` (range input with a «قبل / بعد» toggle). Both paths end with a three-item `Checklist` taken from the `P10` success criteria.
- Data: account path: steps from the tool record and VF-IM-06, including "edits may reach beyond the selected area". No-account path: `coffee-fix-before` and `coffee-fix-after` with a `kind` field. The first `[body]` line after «قبل الإصلاح وبعده» shows for a genuine edit run, the second for illustrations.
- States: account path: steps shown · new image opened here. No-account path: before · after. Checklist: 0 to 3 ticked.
- Feedback: the checklist is self-assessed, not scored.
- Purpose: compare two versions side by side before accepting a change (`P10` «المخرج المتوقع»). Downloading the earlier version first protects the work the learner already accepted. Instructions on the account path: 29 words.
- Label: account path: none. No-account path: `L-GEN` or `L-ILLUS`, plus `L-TRAIN`.
- Next: «أجهّز المقاسات» opens 4.3.

## Screen 4.3 · Try · A genuine crop mistake
Time: ~30 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] القصّ من الوسط يضيّع الصورة
[sub] من مشروع «معرض الأفكار»: قصصنا شريطًا عموديًا من وسط صورة أفقية، ثم رتّبنا العناصر من جديد.
[os] الجهاز اللوحي مقطوع
[os] لا مكان للعنوان
[os] العناصر كاملة في الأسفل
[os] الأعلى هادئ للعنوان
[label] ليش صار الرسم أنعم؟
[faq] بقي من عرض الصورة 608 بكسل من 1920، فكبّرناه 1.78 مرة ليملأ الإطار، فصار الرسم أنعم من أصله.
[cta] أجرّب على صورتي

**Interaction**
- Component: `BeforeAfter` in toggle mode (the two images have different content, so a slider would mislead), with two numbered markers on each image.
- Data: `mistake-center-crop.jpg` and `ideas-portrait.jpg`; numbers from lesson 7 of the earlier course.
- States: mistake shown · new arrangement shown · FAQ open.
- Feedback: none graded.
- Purpose: a genuine mistake as a worked example before the learner crops their own image (`C2`). The markers sit on the faults (`C4`, `C7` signalling). Instructions: 21 words.
- Label: `L-ILLUS` on each image; `L-TRAIN`.
- Next: «أجرّب على صورتي» opens 4.4.

## Screen 4.4 · Try · Three crop frames on your image
Time: ~70 s · Level 1 · Optional: no

**Copy**
[h] جرّب المقاسات الثلاثة على صورتك
[sub] حرّك الإطار في كل مقاس، حتى يبقى العنصر الرئيسي كاملًا ومعه مساحة للرسالة.
[label] مربع 1:1
[label] منشور 4:5
[label] قصة 9:16
[label] المس العنصر الرئيسي
[ui] {element} كامل، والمساحة الهادئة داخل الإطار.
[ui] {element} مقطوع عند الحافة. حرّك الإطار.
[ui] الإطار لا يتسع للعنصر والمساحة معًا. اطلب ترتيبًا جديدًا لهذا المقاس.
[label] اعرض النسخة المرتبة
[label] انسخ طلب الترتيب
[ui] حفظنا إطارات المقاسات الثلاثة.
[cta] أكتب الرسالة

**Reframe request** (account path, from `P09`, filled from the learner's direction; coffee example)

```text
حوّل الصورة الأخيرة إلى صورة عمودية 9:16 لقصة على الجوال.
أبقِ الموضوع كما هو: الكوب وحبات الهيل، والألوان والإضاءة نفسها.
أعد ترتيب التكوين: ضع الكوب في الثلث الأوسط، واترك مساحة هادئة في الأعلى لرسالة نكتبها لاحقًا.
اترك أسفل الصورة بسيطًا، فقد تغطيه أزرار التطبيق والنصوص.
لا تمدّ الصورة ولا تشوّه النسب، ولا تضع فيها كتابة أو شعارات أو أشخاصًا.
```

**Interaction**
- Component: `CropFrame` with three tabs (toggle buttons with `aria-pressed`). Each tab shows a frame of fixed ratio over the image; drag, or use the arrow keys, to move it. On the learner's own image, «المس العنصر الرئيسي» places one marker first.
- Data: no-account path: `coffee-base` with `boxes.json`. The rule checks that the main-element box sits inside the frame with a 4% margin, and that a quiet-space box of at least 30% of the frame width fits beside it. Account path: the learner's image, shown locally and never stored, with the tapped point instead of a box; the quiet-space part becomes a self-check. Saved: the three frames as relative rectangles in the `promo-set` work item.
- States: per tab: fits · element cut · cannot hold both. Then: all three set · saved.
- Feedback (Copy order): fits; element cut; cannot hold both. On the third, the no-account path offers «اعرض النسخة المرتبة» (`coffee-reframe-9x16`). The account path offers «انسخ طلب الترتيب» (the request above) and names Resize as the other route (step 7).
- Purpose: test a crop instead of guessing (LEARNING_MODEL §4 `CropFrame`). With a square source, 4:5 usually fits by cropping and 9:16 usually does not. The learner discovers this on their own image, the same lesson as the genuine mistake in 4.3 (`C11` application).
- Label: `L-RULE` on messages; the reframed image carries `L-GEN` or `L-ILLUS`; `L-TEMPLATE` on the request.
- Next: «أكتب الرسالة» opens 4.5.

## Screen 4.5 · Try · Your Arabic message over the image (first success)
Time: ~75 s · Level 1 · Optional: no

**Copy**
[h] اكتب رسالتك فوق الصورة
[sub] اختر الشكل الأوضح لرسالتك، ثم ضعه في المساحة الهادئة.
[label] رفيع وصغير
[label] عريض وكبير
[label] عريض فوق العناصر
[label] خلفية خلف النص
[body] هامش الأمان (Safe zone): أطراف قد تغطيها أزرار التطبيق، فأبعد النص عنها.
[ui] رسمنا الهامش بقاعدة من المدرسة، لا برقم رسمي من التطبيقات.
[ui] الخط الرفيع الصغير يضيع على شاشة الجوال. جرّب العريض.
[ui] فوق العناصر يصير التباين {ratio} إلى 1 فقط. انقل النص.
[ui] يُقرأ بوضوح: أضعف نقطة تحت النص تبلغ {ratio} إلى 1.
[ui] النص داخل هامش الأمان، وقد تغطيه أزرار التطبيق. حرّكه للداخل.
[ui] حفظنا إعلانك بثلاثة مقاسات في «أعمالي».
[cta] أحسّنه

**Interaction**
- Component: `TypeCompare` shows three treatments of the learner's message on the real background, as live text. Then each of the three frames gets a draggable text box with the safe-zone overlay. An optional solid panel can sit behind the text («خلفية خلف النص»).
- Data: the message and palette from the `visual-direction` (text colour, background colour for the panel). Fonts, weights and sizes come from `DESIGN_SYSTEM.md`; this script compares weight, size and position only. Contrast uses the WCAG formula between the text colour and each background pixel under the text box, read from the image layer. The ratio shown is the 2nd percentile, so stray edge pixels do not decide, truncated to one decimal. With the panel on, the ratio is the palette pair from `visual-01` 4.3. Safe zones come from `safe-zones`.
- States: treatment chosen · text box placed · inside a safe zone · contrast passing · contrast failing · panel on · saved.
- Feedback (Copy order): the school-rule note sits beside the overlay. Then four messages: thin and small; over the elements (always shown with its ratio); readable (4.5 or more); inside a safe zone. Never blocks.
- Purpose: Arabic text as live text over the image, never generated pixels (verified-facts §4 course rule; VF-IM-07). Readability is judged by a number at the weakest point (`C26`), on the learner's own image. This is the visible first success of the lesson: three sizes, each with a readable message (LEARNING_MODEL §3 step 4). Instructions: 25 words.
- Label: `L-RULE` on messages; `L-TEMPLATE` on the composed preview.
- Next: «أحسّنه» saves the `promo-set` and opens 5.1.

## Screen 5.1 · Improve · Every line on a quiet background
Time: ~60 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] كل سطر على خلفية هادئة
[sub] في نسختنا الأولى نزلت التفاصيل إلى الرسوم، فصعبت قراءة سطرين.
[label] قبل
[label] بعد
[os] سطران فوق الرسوم
[os] العنوان سطر واحد
[sub] الآن غيّر شيئًا واحدًا في إعلانك: اختصر الرسالة، أو انقلها إلى مكان أهدأ.
[ui] صارت الرسالة سطرًا واحدًا في المقاسات الثلاثة.
[ui] صار كل سطر يُقرأ: التباين {ratio} إلى 1.
[ui] غيّرت شيئين. أبقِ واحدًا، وجرّب الآخر بعده.
[cta] أفحص وأنزّل

**Interaction**
- Component: `BeforeAfter` in toggle mode for the genuine posters, then a one-change edit on the learner's promo (message field or text-box position, the other locked until saved).
- Data: `ideas-portrait-title-v1.jpg` and `ideas-portrait-title.jpg`, with markers. The learner's `promo-set` is version 1; the change is saved as version 2.
- States: example before · after · one change made · second change attempted · saved.
- Feedback (Copy order): the message now fits one line in all three sizes; every line now passes at its weakest point; two changes attempted. The rule detects line count from the rendered text box and contrast as in 4.5.
- Purpose: one improvement shown on genuine work and then made on the learner's own (`C2`; LEARNING_MODEL §3 step 5). Words on screen, buttons and the data label included: 40.
- Label: `L-ILLUS` and `L-TRAIN` on the example; `L-RULE` on messages.
- Next: «أفحص وأنزّل» opens 5.2.

## Screen 5.2 · Improve · Check, decide, download
Time: ~60 s · Level 1 · Optional: no

**Copy**
[h] افحص وقرّر
[body] العنصر الرئيسي كامل في المقاسات
[body] الرسالة نص فوق الصورة
[body] التباين 4.5 إلى 1 أو أكثر
[body] النص خارج هامش الأمان
[body] قرأت كل سطر بجوالي
[sub] قرارك: تقبلها، أو تعدّلها، أو ترفضها؟ ولماذا؟
[label] أقبلها
[label] أعدّلها
[label] أرفضها
[label] سببك في سطر
[ui] ملفنا صورة جديدة قد تفقد علامات المصدر، فاحتفظ بصورتك الأصلية.
[ui] جهّزنا 3 ملفات JPG بأسماء لاتينية صغيرة.
[cta] نزّل الملفات

**Interaction**
- Component: `Checklist` (five native checkboxes; items 1, 3 and 4 are pre-ticked when the rules confirmed them, and stay editable), decision `ChoiceCards` with a reason field, and a download button.
- Data: the `promo-set` v2. Export draws image and text into a canvas at 1080 px width: 1080 × 1080, 1080 × 1350 and 1080 × 1920, JPG. Files are `promo-1x1.jpg`, `promo-4x5.jpg` and `promo-9x16.jpg`. The decision is saved as `{decision, reason, day}`; the image itself is never stored.
- States: checklist partly ticked · decision chosen · downloaded.
- Feedback (Copy order): the provenance line shows before the first download (VF-IM-08; open question 4); then the confirmation.
- Purpose: a stated checklist (`P08` to `P11` success criteria of the earlier course) and the standing decision on an AI-made result (`C24`). The `[sub]` shortens the recommended wording of `CONTENT_GUIDELINES.md` §11 to fit the budget. The checklist sits after the improvement, so it confirms rather than discovers. Item 5 sends the learner to a real phone, as lesson 7 did. Words on screen, buttons included: 40.
- Label: `L-TEMPLATE` on the export preview.
- Next: «نزّل الملفات» downloads the three files and opens 5.3.

## Screen 5.3 · Improve · You made the promo
Time: ~15 s · Level 1 · Optional: no

**Copy**
[h] صنعت إعلانك
[sub] من هدف ورسالة إلى إعلان بثلاثة مقاسات، ونصه العربي يُقرأ.
[ui] حفظنا القرار والإطارات والنص في «أعمالي».
[card] الخطوة التالية | ضع إعلانك في صفحة: {عنوان website-01} · {دقائقه}
[cta] أجرّب على منتجي

**Interaction**
- Component: `BeforeAfter` (toggle) between the learner's raw image from `visual-02` and the finished promo; the next-step card is the secondary action.
- Data: `works[]`. Reaching this screen marks `lessons.visual-03` finished and the visual path complete; the path page lists the three artefacts.
- States: before · after.
- Feedback: the saved line.
- Purpose: end the path with the learner's own before and after (LEARNING_MODEL §8.3) and one honest next step with its minutes (§8.4).
- Label: `L-TEMPLATE`; `L-TRAIN` in coffee mode.
- Next: «أجرّب على منتجي» opens 6.1; the card opens `website-01`.

## Screen 6.1 · Apply · Your product's promo in three sizes
Time: 5-10 min · Level 1 · Optional: yes (tracked separately)

**Copy**
[h] دورك: إعلان منتجك بثلاثة مقاسات
[body] خذ صورة منتجك من الدرس السابق، وأصلح فيها مشكلة واحدة، ثم جهّز المقاسات والرسالة.
[body] طلب إصلاح واحد لعيب واحد
[body] العنصر الرئيسي كامل في كل مقاس
[body] الرسالة طبقة نص، لا حروف مولّدة
[body] تباين النص لا يقل عن 4.5 إلى 1
[body] نص بديل يذكر الرسالة كاملة
[label] احفظ التحدي لبعدين
[cta] كمّلت

**Interaction**
- Component: `Challenge` that reopens 4.1 to 5.2 in own-product mode, and `Checklist`.
- Data: the own-product `visual-direction` and `visual-prompt`, if they exist. The image is opened locally and never stored.
- States: not started · in progress · checklist partly ticked · done · saved for later.
- Feedback: rule messages from 4.1 to 5.1 apply; the checklist is self-assessed.
- Purpose: the last lesson of the path gives a checklist only (LEARNING_MODEL §6 rule 3; `C3`). The fifth item links to the alt-text panel in step 7.
- Label: as in 4.1 to 5.2.
- Next: «كمّلت» opens 6.2.

## Screen 6.2 · Apply · Three quick questions
Time: ~70 s · Level 1 · Optional: yes

**Copy**
[h] 3 أسئلة سريعة تثبّت الفكرة
[sub] تريد نسخة عمودية من صورة أفقية لوسائل التواصل. ماذا تطلب؟
[label] قصّ الصورة من وسطها
[label] إعادة ترتيب العناصر
[label] عنوان كبير داخل الصورة
[ui] صحيح: تبقى العناصر كاملة، ويُحجز مكان الرسالة.
[ui] قصّ الوسط يقطع العناصر عند الحواف، ويضيّع مكان الرسالة.
[ui] العربية داخل الصور المولّدة غير موثّقة، فاكتب الرسالة فوق الصورة.
[sub] لماذا نطلب إصلاح مشكلة واحدة في كل رسالة؟
[label] لنعرف ما الذي تغيّر
[label] لتبقى الرسالة قصيرة
[label] لأن الصورة تصير أوضح
[ui] صحيح: مع طلب واحد تعرف أي تغيير جاء منه.
[ui] مع طلبين معًا لا تعرف ما الذي غيّر ماذا، فتصعب المراجعة.
[sub] طلبنا من Claude نصًا بديلًا (Alt Text) يصف صورة لمن لا يراها. قال إن نصه 16 كلمة. عدّها بنفسك.
[body] لم يرَ Claude الصورة، بل أعطيناه وصفًا مكتوبًا لها.
[label] 16 كلمة
[label] 17 كلمة
[label] 18 كلمة
[ui] صحيح: 17 كلمة. ما زال داخل المدى، لكن عدّ الأداة ليس دليلًا.
[ui] عدّها مرة أخرى كلمة كلمة: النص 17 كلمة، لا 16.
[cta] انتهيت

**Interaction**
- Component: `QuickCheck` with three items: recall (from the lesson 7 quiz of the earlier course), a why-question, and spot the tool's error (`l07-alt`, a `RealOutput` with words numbered on request).
- Data: item 3 shows `l07-alt` output unedited: the alt text and Claude's own count line. Our count is 17 (rechecked 2026-12-08); the requested range was 10 to 20 words.
- States: unanswered · answered · explained.
- Feedback (Copy order): item 1 right, crop, text inside; item 2 right, then the shared explanation for both other options; item 3 right, then other.
- Purpose: retrieval (`C14`), one explanatory question (`C15`), and a genuine tool error found by counting (`C24`: check output against the request). It also introduces the alt-text term for step 7.
- Label: `L-RUN-CLAUDE` and `L-TRAIN` on item 3.
- Next: «انتهيت» opens 7.

## Screen 7 · Go deeper · Panels
Time: optional · Level 1-2 · Optional: yes (never counted for completion)

**Copy**
[label] النص البديل لإعلانك
[body] النص البديل جملة قصيرة يقرؤها قارئ الشاشة لمن لا يرى الصورة، ويعرضها المتصفح إن لم تظهر.
[body] إعلانك المنزَّل فيه رسالة مكتوبة، فانقلها كاملة في النص البديل، ثم صِف الصورة في كلمات قليلة.
[body] البرومبت P11 يطلب نصًا بديلًا من مساعد محادثة. وفي تجربتنا لم يرَ Claude الصورة، فلم يكن نصه أدق من وصفنا.
[label] أي صيغة أختار؟
[body] حفظنا رسمًا أفقيًا من مشروع «معرض الأفكار» بثلاث صيغ، بالأبعاد نفسها 1920 × 1080.
[body] كان حجم PNG نحو 2.5 ميغابايت، وJPG نحو 160 كيلوبايت، وWebP نحو 66 كيلوبايت.
[body] اخترنا JPG للنشر، فهو أصغر من PNG بنحو 15 مرة، ولم نرَ فرقًا بالعين في هذا الرسم. واحتفظنا بنسخة PNG للتعديل.
[label] Resize أم ترتيب جديد؟
[body] في ChatGPT Images أمر Resize يغيّر نسبة أبعاد صورة موجودة، على الويب والجوال. تحققنا منه في 8 ديسمبر 2026.
[body] والبرومبت P09 يطلب ترتيبًا جديدًا للعناصر نفسها. جرّب الطريقتين، وقارن النتيجتين بالمعايير نفسها.
[label] التباين فوق صورة
[body] فوق لون واحد يكفي رقم واحد للتباين، أما فوق صورة فيتغيّر اللون تحت كل حرف.
[body] لذلك نقيس أضعف نقطة تحت النص، لا المتوسط. فإن لم تكفِ، انقل النص، أو ضع خلفه لونًا من لوحتك.
[cta] العودة إلى المسار

**Interaction**
- Component: four `Disclosure` panels, closed by default, none nested.
- Data: panel 1 uses the earlier course's lesson 7 definition and exercise answer, plus `P11`. It also uses the `l07-alt` note that Claude saw only a written description. Panel 2 uses the measured sizes listed in the overview. Panel 3 uses VF-IM-05 (dated) and the tool tips of `P09`. Panel 4 explains the 4.5 method (Level 2).
- States: each panel closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). Panel 1 covers alt text for an image that contains text. Panel 2 covers export formats with our own numbers. Panel 3 is the Resize alternative named in directive §11 work on sizes. Panel 4 explains why we measure the weakest point (`C26`). Word counts: 52, 48, 32 and 34.
- Label: none (no stored output is shown in full here).
- Next: «العودة إلى المسار» opens the visual path page.
