---
id: visual-02
title: البرومبت البصري وتقييم التكوين
path: visual
order: 2
level: 1
minutes_estimate: 8          # path without account, steps 1-5. With ChatGPT Images add 2-4 min of generation (VF-IM-04). Estimate until measured.
first_success_at: "4:30"     # the assembled prompt reaches 8 of 8 elements and is saved (screen 4.2)
produces: visual-prompt      # prompt v1 (4.2) and v2 after one change (5.3), plus the image review and decision (5.2)
genuine_material:
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l06-prompt.md     # also .json; worked example (4.1)
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l06-change.md     # also .json; one change (5.3)
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-06/1-prompt.txt
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-06/2-one-change.txt
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-06/eight-elements.txt   # downloadable sheet (6.1)
  - ../AI-Mastery-Arabic-Course/manuscript/module-03/lesson-06.md      # our review of the runs (word count, what was left out, what was guessed)
  - ../AI-Mastery-Arabic-Course/prompts/cards/P08.md                   # basis of the prompt template
  - ../AI-Mastery-Arabic-Course/prompts/cards/P07.md                   # step 7, several directions before generating
tool_facts:
  - "[[tool:chatgpt-images.min_age]] VF-OA-02"
  - "[[tool:chatgpt-images.account_required]] tools.json account_required (partial) + VF-IM-02"
  - "[[tool:chatgpt-images.access]] VF-IM-01"
  - "[[tool:chatgpt-images.saudi_availability]] VF-OA-08 (tool sheet only)"
  - "[[tool:chatgpt-images.verified_on]] 2026-12-08"
  - "VF-IM-03, VF-IM-04, VF-IM-05, VF-IM-07, VF-IM-08, VF-OA-03, VF-OA-04, VF-OA-05, VF-OA-10"
  - "[[tool:higgsfield.min_age]], [[tool:higgsfield.access]], [[tool:adobe-firefly.min_age]], [[tool:adobe-firefly.access]] (records pending)"
---

## Overview

**Objective.** The learner turns the visual direction from `visual-01` into an image prompt with eight elements, uses it in ChatGPT Images or takes the no-account path, judges the image with five composition questions, decides to accept, revise or reject it, and changes one element of the prompt.

**Educational purpose.** Directive §11 asks for writing visual prompts, generating images and evaluating composition. The lesson follows the evidence order: the eight elements are named before use (`C7` pretraining). A genuine run is the worked example, with one self-explanation question (`C2`). The learner then completes a prompt with two parts left blank, as a middle lesson in a path should (`C3`, LEARNING_MODEL §6 rule 3). Evaluation comes before improvement, and every AI output ends with the accept, revise or reject decision (`C24`).

**Continuity.** The `PromptBuilder` reads the latest `visual-direction` from «أعمالي». If there is none, the lesson was opened directly. Then it loads the coffee defaults of `visual-01` and links back to that lesson. The expert skip link (Copy on 1.1) appears on steps 1 to 3 and opens 6.1 (LEARNING_MODEL §2 rule 6).

**Project data.** «مقهى الركن» and «معرض الأفكار» are both fictional (`L-TRAIN`). «معرض الأفكار» appears only in the genuine worked example (4.1, 5.3).

**New terms (2).** البرومبت (2.1) · التكوين (2.1). Both are in the glossary with these lessons as first use.

### Timing (lesson clock starts when screen 1.1 opens)

| Screen | Seconds | Cumulative at end |
|---|---|---|
| 1.1 Result | 15 | 0:15 |
| 2.1 Idea | 35 | 0:50 |
| 3.1 Tool, full screen and path choice | 70 | 2:00 |
| 4.1 Worked example, genuine run | 70 | 3:10 |
| 4.2 PromptBuilder, **first success when 8 of 8 is reached and saved** | 80 | 4:30 |
| 4.3 Generate (no-account path: look at the ready image) | 20 | 4:50 |
| 5.1 Spot three problems | 60 | 5:50 |
| 5.2 Five questions and the decision | 60 | 6:50 |
| 5.3 One change | 75 | 8:05 |
| 5.4 Finish | 15 | 8:20 |

With ChatGPT Images, screen 4.3 takes 2 to 4 minutes, because generation can take a few minutes (VF-IM-04). All times are estimates until measured.

### Labels used in this lesson

- `L-TRAIN`: «بيانات تدريبية»
- `L-TEMPLATE`: «من قالب داخل المدرسة · تجميع آلي من قالب، بدون ذكاء اصطناعي»
- `L-RULE`: «فحص آلي بسيط»
- `L-ILLUS`: «رسم بالكود من المدرسة»
- `L-GEN`: «صورة مولّدة: ChatGPT Images · {النموذج} · {التاريخ}»
- `L-RUN-CLAUDE`: «نتيجة حقيقية: Claude Code في وضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude · claude-sonnet-5-5 · 8 ديسمبر 2026»

`L-RUN-CLAUDE` is used for two stored runs. `l06-prompt` ran at 2026-12-08T13:29:38Z; `l06-change` ran at 13:30:07Z in the same conversation (`resumed_from: l06-prompt`). Both records say: "Claude Code CLI print mode (no tools, neutral system prompt) — stands in for a plain Claude chat". The outputs are shown unedited; the table is the run's own.

### Assets

| ID | Asset | Status | Label on screen | Notes |
|---|---|---|---|---|
| `l06-prompt`, `l06-change` | Genuine Claude runs | **exists** | `L-RUN-CLAUDE` + `L-TRAIN` | The request opens on demand. The output paragraph and its eight-row table are shown in full (71 and 76 words) |
| `coffee-prompt-default` | The coffee prompt built by the template from the `visual-01` defaults | **to produce** (data) | `L-TEMPLATE` | Defaults: `ref-morning`, cup, quiet space on the right, photographic style, usage 1:1 |
| `coffee-image-default` | The image shown on 1.1 and on the no-account path of 4.3 | **to produce** | `L-GEN` if a genuine ChatGPT Images run of `coffee-prompt-default` is stored with tool, model, date, run ID, settings and exact prompt. Otherwise `L-ILLUS` | The two disclosure lines in 1.1 and the two lines in 4.3 differ by kind. An illustration is never paired with the prompt as if it came from it |
| `coffee-weak` | Prepared image with three planted problems | **to produce** | `L-ILLUS` + the planted-problems tag | Hand-coded SVG in the default palette. Problems: letter-like marks on the cup sleeve; an oversized pastry as a second focal point; elements filling the frame so no quiet area is left. The palette stays correct on purpose. Hotspot regions stored with the asset |
| `eight-elements.txt` | Blank sheet of the eight elements | **exists** (previous course starter) | none | Download in 6.1 |
| `prompt-card` | Display of a prompt with numbered element markers | **to produce** (component) | per content | Used on 1.1, 4.1, 4.2, 5.3 |

### Genuine material reused and what we say about it

- `l06-prompt`: 71 words, counted by us. It left out the name, the number of projects, the date and the city. It said their place is the page text. We did not write a style, so it chose a realistic photograph. Source: our review in lesson 6 of the earlier course.
- `l06-change`: a word diff of the two paragraphs (checked 2026-12-08) shows only two changes. «صورة فوتوغرافية واقعية أفقية» became «رسم توضيحي مسطح أفقي», and «بكاميرا فوق سطح العمل مباشرة» was added. The rest is word for word. Claude also named two possible conflicts; the panel shows its sentence unedited.
- `P08` gives the template structure; `P07` and lesson 6's three-direction grid feed step 7.

### Placeholders used

| Placeholder | Value checked 2026-12-08 | Source |
|---|---|---|
| `[[tool:chatgpt-images.min_age]]` | 13 or the country minimum; under 18 needs a parent's or guardian's permission | VF-OA-02; `tools.json` (verified) |
| `[[tool:chatgpt-images.account_required]]` | You may be asked to log in or create a free account before generating; Free includes image creation with its own limit | `tools.json` `account_required` (partial); VF-IM-02 |
| `[[tool:chatgpt-images.access]]` | web, desktop app, iOS and Android apps | VF-IM-01 |
| `[[tool:chatgpt-images.saudi_availability]]` | Saudi Arabia is supported | VF-OA-08 |
| `[[tool:chatgpt-images.verified_on]]` | 8 December 2026 | `tools.json` `verified_on` |
| `[[tool:higgsfield.min_age]]`, `[[tool:higgsfield.access]]` | not bound | no record in `tools.json`; draft notes in `research/tools/notes/creative-resources.md` §1 |
| `[[tool:adobe-firefly.min_age]]`, `[[tool:adobe-firefly.access]]` | not bound | no record; previous research is partial (verified-facts §5) |

### Open questions

1. **Genuine coffee run.** `coffee-image-default` should be a genuine ChatGPT Images run of `coffee-prompt-default`, stored with its record. It needs owner approval and an account with image quota (LEARNING_MODEL Q2). The same run would answer whether ChatGPT Images follows an Arabic prompt well; no verified fact covers that yet. If it does not, should the builder also offer an English version of the same template?
2. **Reference photos and AI tools.** This lesson never asks the learner to upload the Unsplash reference into an AI tool; the reference reaches the prompt only as words. Draft tool notes report that Unsplash's terms restrict use in AI and machine-learning datasets. Until a licence review answers whether an upload as a reference is allowed, keep it this way.
3. **Prompt studio.** Step 7 names `P07`. Will `P07` to `P12` exist in the prompt studio? If not, the panel shows the template read-only.
4. **Higgsfield and Firefly.** Panel 7.4 ships only when both tool records exist.

---

## Screen 1.1 · Result · A prompt and a judged image
Time: ~15 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] برومبت بثمانية عناصر، وصورة تحكم عليها
[sub] في هذا الدرس تحوّل اتجاهك البصري إلى برومبت، ثم تحكم على الصورة بخمسة أسئلة.
[label] كيف انصنعت؟
[body] ولّدنا الصورة بأداة ChatGPT Images من هذا البرومبت نفسه، ولم نعدّل فيها شيئًا.
[body] هذا رسم صنعناه بالكود بالاتجاه البصري نفسه، لا بهذا البرومبت ولا بمولّد صور.
[label] أعرف هذا، وديني للتمرين
[cta] أبدأ

**Interaction**
- Component: `ResultShowcase` with two parts side by side on desktop and stacked on a phone: the `prompt-card` of `coffee-prompt-default` with eight numbered markers, and `coffee-image-default` with five check marks for the questions of 5.2.
- Data: `coffee-prompt-default`, `coffee-image-default` (manifest `kind`). The first `[body]` line shows only for `kind = generated`, with the run record. The second shows only for `kind = illustration`.
- States: default · disclosure open.
- Feedback: none.
- Purpose: show the two things the learner makes and judges in this lesson before any explanation (`C10`, `C11`).
- Label: `L-TRAIN`; `L-TEMPLATE` on the prompt; `L-GEN` or `L-ILLUS` on the image.
- Next: «أبدأ» opens 2.1. The skip link opens 6.1.

## Screen 2.1 · Idea · The tool draws only what can be seen
Time: ~35 s · Level 1 · Optional: no

**Copy**
[h] أداة الصور ترسم ما يُرى فقط
[body] البرومبت (Prompt) طلب تكتبه للأداة. صِف فيه ما تراه العين في 8 عناصر، فكل عنصر لا تكتبه تختاره الأداة عنك.
[label] الموضوع
[body] ما نراه أولًا، مثل كوب القهوة الباردة.
[label] البيئة
[body] مكان المشهد، مثل طاولة قرب نافذة.
[label] التكوين (Composition)
[body] ترتيب العناصر في الإطار، وأين تبقى المساحة الفارغة.
[label] الإضاءة
[body] نوع الضوء واتجاهه، مثل ضوء نافذة جانبي.
[label] الألوان
[body] ألوان لوحتك، ولمسة صغيرة واحدة.
[label] المزاج
[body] الإحساس الذي يصل، مثل الهدوء والانتعاش.
[label] الأسلوب
[body] صورة فوتوغرافية، أو رسم توضيحي، أو غيرهما.
[label] الاستخدام
[body] أين تظهر الصورة، وبأي مقاس.
[label] وين النص العربي؟
[faq] لم توثّق OpenAI، حتى 8 ديسمبر 2026، كيف تظهر الحروف العربية داخل الصور المولّدة. لذلك نكتب الرسالة فوق الصورة بأنفسنا في الدرس الثالث، ونصحّحها في دقيقة إن تغيّرت.
[cta] أختار الأداة

**Interaction**
- Component: `Diagram` with eight element nodes in two rows of four. Each node reveals its one sentence; the matching numbered marker lights up on the small `prompt-card` from 1.1. The expert skip link of 1.1 stays as the secondary action.
- Data: static copy. The FAQ rests on VF-IM-07 (the language of added text is not specified) and the course rule in verified-facts §4; the date is shown because VF-IM-07 changes often.
- States: nodes closed · one open · all seen. The button works from the start.
- Feedback: not graded; signalling only.
- Purpose: name the eight parts before the learner uses them in 4.1 and 4.2 (`C7` pretraining), next to a real prompt (`C4`). Body visible before any node opens: 20 words. The node sentences (51 words) open one at a time.
- Label: none.
- Next: «أختار الأداة» opens 3.1.

## Screen 3.1 · Tool · ChatGPT Images, with the no-account path
Time: ~70 s · Level 1 · Optional: no

**Copy**
[h] الأداة: ChatGPT Images
[sub] تصنع صورة من البرومبت الذي تكتبه.
[body] العمر: [[tool:chatgpt-images.min_age]]
[body] الحساب: [[tool:chatgpt-images.account_required]]
[ui] تحققنا منها في [[tool:chatgpt-images.verified_on]].
[label] عندي حساب وعمري يسمح
[label] بدون حساب
[label] البطاقة كاملة
[ui] اخترت ChatGPT Images، وتنسخ البرومبت إليها بعد قليل.
[ui] اخترت المسار بدون حساب: تحكم على صورة جاهزة بالأسئلة نفسها.
[cta] أبني البرومبت

**Interaction**
- Component: `ToolChip` header, `PathChoice` (two options, radio group), link «البطاقة كاملة» to the tool directory with a return link. The skip link for experts stays in the header.
- Data: `tools.json` `chatgpt-images`. Values verified on 2026-12-08: minimum age 13 or the country minimum, with a parent's or guardian's permission under 18 (VF-OA-02). Account: the learner may be asked to log in or create a free account (partial); Free includes image creation with its own limit (VF-IM-02). The tool sheet adds access (VF-IM-01), Saudi availability (VF-OA-08), plan-dependent limits (VF-IM-03) and the docs link. No price appears.
- States: no path · account path · no-account path. Stored as `toolPath.visual` (`chatgpt-images` or `ready-files`) and switchable from the lesson header.
- Feedback (Copy order): one confirmation per path.
- Purpose: the full tool step of LEARNING_MODEL §3, here because this is the lesson where the learner opens the external tool. The age line comes before the account line, and the no-account path sits on the same screen (`CONTENT_GUIDELINES.md` §7.4). The privacy rule comes on 4.3, right before the first real tool use (§8.5). Words after binding: 49.
- Label: none.
- Next: «أبني البرومبت» opens 4.1.

## Screen 4.1 · Try · A genuine worked example
Time: ~70 s · Level 1 · Optional: no

**Copy**
[label] بيانات تدريبية
[h] مثال حقيقي: من الاتجاه إلى البرومبت
[sub] أعطينا Claude اتجاه «معرض الأفكار» البصري، وطلبنا برومبتًا بثمانية عناصر. المس عنصرًا لترى كلماته.
[label] اعرض طلبنا كاملًا
[label] ماذا لاحظنا؟
[body] عددنا كلمات البرومبت بأنفسنا: 71 كلمة، داخل المدى المطلوب.
[body] ترك الاسم والعدد والتاريخ والمدينة، وقال إن مكانها نص الصفحة.
[sub] عنصر واحد لم نكتبه، فاختاره Claude. أيّها؟
[label] الأسلوب
[label] الألوان
[label] الاستخدام
[ui] صحيح: لم نكتب الأسلوب، فاختار «صورة فوتوغرافية واقعية».
[ui] هذا العنصر موجود في طلبنا. ابحث عن عنصر لم نذكره.
[cta] أبني برومبتي

**Interaction**
- Component: `RealOutput` (`l06-prompt`) with eight element chips, a «ماذا لاحظنا؟» disclosure holding our two review notes, then a three-option `ChoiceCards` question. Visible instructions: 27 words.
- Data: `l06-prompt.json`. The `prompt` opens behind «اعرض طلبنا كاملًا». The `output` is shown in full, unedited. The highlight map is the output's own two-column table, parsed from the stored text. So no highlight is our interpretation.
- States: no chip · chip selected (its words highlighted in the paragraph) · question answered.
- Feedback (Copy order): style is right; colours or usage get the second message. Colours and usage were in our request: the request named the palette and said «صورة أفقية 16:9 لأعلى الصفحة التعريفية».
- Purpose: a worked example from a real run (`C2`), read element by element with words next to their label (`C4`). The question is a self-explanation prompt that shows the core idea of 2.1 in real output: what you leave out, the tool chooses (`C2`, `C15`).
- Label: `L-RUN-CLAUDE` at the start of the output block; `L-TRAIN`.
- Next: «أبني برومبتي» opens 4.2.

## Screen 4.2 · Try · Complete your prompt (first success)
Time: ~80 s · Level 1 · Optional: no

**Copy**
[h] كمّل برومبت إعلانك
[sub] عبّأنا 6 عناصر من اتجاهك البصري، وبقي الأسلوب والاستخدام لك.
[label] صورة فوتوغرافية واقعية
[label] تصوير منتج قريب
[label] رسم توضيحي مسطح
[label] منشور مربع 1:1
[label] منشور طولي 4:5
[label] قصة عمودية 9:16
[label] الممنوع
[ui] ما تكتبه يبقى في متصفحك فقط.
[ui] لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.
[ui] {k} من 8 عناصر.
[ui] الأسلوب فارغ، فستختاره الأداة عنك. اختر واحدًا.
[ui] الاستخدام فارغ: أين تنشر الصورة أولًا، وبأي مقاس؟
[ui] طلبت كتابة داخل الصورة. احذفها، فالنص نكتبه فوقها في الدرس الثالث.
[ui] حذفت سطر الممنوع، فقد تظهر حروف أو شعارات. أعده.
[ui] تمام، العناصر الثمانية موجودة، وحفظنا البرومبت في «أعمالي».
[label] ليش نمنع الأشخاص؟
[faq] سياسات OpenAI تمنع استخدام صورة شخص حقيقي أو صوته من دون موافقته، إن كان ذلك يوهم الناس بأنه حقيقي. وفي هذا التمرين نمنع الأشخاص كلهم، فلا يظهر شبه غير مقصود.
[cta] انسخ البرومبت
[ui] انتسخ.

**Prompt template** (Arabic, `dir="rtl" lang="ar"`). One sentence per element, in this order: style with usage, subject, environment, composition, lighting, colours, mood, forbidden.

```text
{الأسلوب}، {الاستخدام}.
في الصورة {الموضوع}.
المكان {البيئة}.
{التكوين}.
{الإضاءة}.
الألوان {الألوان}.
المزاج {المزاج}.
{الممنوع}.
```

**Filled example** (`coffee-prompt-default`; colour names are examples until `palette-ref-morning` exists)

```text
صورة فوتوغرافية واقعية، مربعة بنسبة 1:1 لمنشور على وسائل التواصل.
في الصورة كوب قهوة باردة بالهيل، وبجانبه حبات هيل قليلة.
المكان طاولة خشب فاتحة قرب نافذة في مقهى صغير.
الكوب في يسار الإطار، ويمين الصورة مساحة هادئة فارغة لرسالة نكتبها لاحقًا.
ضوء نافذة جانبي ناعم.
الألوان كريمي وبنّي دافئ، مع لمسة خضراء صغيرة واحدة.
المزاج هادئ ومنعش.
بلا كتابة أو حروف أو أرقام أو شعارات أو أشخاص.
```

**Slot map.** Values come from the `visual-direction` work item, and every value stays editable. The filled example shows the default of each slot. Other values:

- Style (الأسلوب): blank. One of the three style chips.
- Usage (الاستخدام): blank. Chip 4:5 writes the 1:1 sentence with «طولية بنسبة 4:5» instead.
- Usage, chip 9:16 writes: «عمودية بنسبة 9:16 لقصة على الجوال».
- Subject, when the main element is cardamom: «حبات هيل قريبة من الكاميرا، وخلفها كوب قهوة باردة».
- Subject, when the main element is the storefront: «واجهة مقهى صغير في حي سكني، وعلى حافة نافذته كوب».
- Environment for `ref-dark-table`: «سطح خشب داكن في ركن مقهى هادئ».
- Environment for `ref-street-colour`: «حافة أمام جدار ملوّن في حي سكني».
- Composition (التكوين): the pattern is subject side, then quiet side. A quiet top puts the subject in the lower half, and a quiet bottom puts it in the upper half.
- Lighting and mood (الإضاءة، المزاج): the reference's light and mood descriptors.
- Colours (الألوان): Arabic names of background and support, then the accent as «مع لمسة … صغيرة واحدة».
- Forbidden (الممنوع): the fixed last line of the filled example, editable.

**Interaction**
- Component: `PromptBuilder` with eight labelled fields and the forbidden line, a live assembled prompt (real text, copyable), and a counter. Style and usage are chip groups; the other six fields are pre-filled text inputs.
- Data: the latest `visual-direction` from `works[]` (or the coffee defaults); template `tpl.visual.image-prompt` above. Saved as `works[]` item `{type: "visual-prompt", version: 1, directionRef, elements{...}, text, day}` when the counter reaches 8.
- States: 6 of 8 · 7 of 8 · 8 of 8 saved · text requested · forbidden line removed · copied.
- Feedback (Copy order): privacy footer once; then the counter; style empty; usage empty. Next, a field asks for text in the image. The rule looks for words such as «اكتب» «عنوان» «نص» «حروف» «شعار» outside the forbidden line. Then: forbidden line removed; 8 of 8 saved; copy confirmation.
- Purpose: a completion task on the learner's own direction with two parts left blank (`C3`), where each element is visibly one sentence, so the later one-change edit has an obvious unit. The forbidden line and its FAQ apply VF-OA-10 and the course rule on Arabic text.
- Label: `L-TEMPLATE` on the assembled prompt; `L-RULE` on messages 2 to 6.
- Next: «انسخ البرومبت» copies and opens 4.3. This lesson's first success is the saved 8-of-8 prompt, at about 4:30.

## Screen 4.3 · Try · Generate, or look at the ready image
Time: 2-4 min with the tool · ~20 s without · Level 1 · Optional: no

**Copy**
[h] ولّد صورتك في ChatGPT Images
[ui] لا تكتب في أي أداة معلومة لا تريد أن يراها شخص آخر.
[body] افتح ChatGPT Images من البطاقة.
[body] اختر المقاس من القائمة إن ظهرت.
[body] الصق البرومبت وأرسله، وانتظر بضع دقائق إن لزم.
[body] نزّل الصورة، ثم ارجع إلى هنا.
[ui] تحققنا من هذه الخطوات في [[tool:chatgpt-images.verified_on]].
[ui] إن وصلت إلى حد الاستخدام، فستعرض لك الأداة موعد المحاولة التالية. أكمل بالصورة الجاهزة.
[label] اعرض صورتك هنا
[ui] الصورة تبقى في هذه الصفحة، ولا نحفظها.
[cta] أتدرّب أولًا
[h] صورة جاهزة لتحكم عليها
[body] ولّدنا هذه الصورة ببرومبت المثال، لا ببرومبتك. احكم عليها بالأسئلة نفسها.
[body] هذا رسم بالكود بالاتجاه نفسه، لا صورة مولّدة. احكم عليه بالأسئلة نفسها.
[cta] أتدرّب أولًا

**Interaction**
- Component: account path: `StepDemo` with four steps, a `ToolChip` link to the tool, and an optional local image viewer. No-account path: `ResultShowcase`.
- Data: account path: steps rest on VF-IM-01, VF-IM-04, VF-IM-05 and VF-IM-03 (dated line). If no size menu appears, the prompt already describes the shape, which VF-IM-05 also allows. The learner's image may be opened in the page for 5.1 and 5.2; it is never stored or sent. No-account path: `coffee-image-default` and its manifest; the first `[body]` line shows for `kind = generated`, the second for `kind = illustration`.
- States: account path: steps 1 to 4 · image shown here · limit reached (switches to the ready image). No-account path: shown.
- Feedback: none graded.
- Purpose: run the prompt in the real tool at the learner's pace (`C6`), with an honest fallback that never pretends a ready image came from the learner's prompt. The privacy line opens the account path because this is the first real tool use (`CONTENT_GUIDELINES.md` §8.5). Instructions on the account path: 30 words.
- Label: account path: none. No-account path: `L-GEN` or `L-ILLUS`, plus `L-TRAIN`.
- Next: «أتدرّب أولًا» (both paths) opens 5.1.

## Screen 5.1 · Improve · Three problems in one ad
Time: ~60 s · Level 1 · Optional: no

**Copy**
[h] ثلاث مشاكل في إعلان واحد
[sub] المس كل مشكلة تمنع هذا الإعلان من إيصال رسالته.
[label] مشاكل مقصودة للتدريب
[ui] حروف تشبه الكتابة على الكوب. النص نكتبه فوق الصورة، لا داخلها.
[ui] كعكة كبيرة تنافس الكوب، فصار في الإعلان رسالتان.
[ui] التكوين بلا مساحة هادئة للرسالة: العناصر تملأ الإطار.
[ui] هذا الجزء سليم. انظر إلى ما يشدّ عينك أولًا.
[label] اعرض المشكلة
[ui] وجدت الثلاث، وبقيت ألوان لوحتك كما هي، وهذا جيد.
[cta] أحكم على صورتي

**Interaction**
- Component: `SpotTheProblem` with three hotspots (buttons in reading order, with keyboard access).
- Data: `coffee-weak` with stored hotspot regions for letters, second focal point and missing quiet space.
- States: 0 to 3 found · miss · hint shown · all found.
- Feedback (Copy order): one message per hotspot, then a neutral message for a tap outside them. After two misses, «اعرض المشكلة» marks one problem. The closing message, once all three are found, names the criterion that passes.
- Purpose: practise four of the five questions of 5.2 on a picture where the problems are known, before judging an unknown image (`C2`). The passing palette shows that judging means naming what works too (`CONTENT_GUIDELINES.md` §10).
- Label: `L-ILLUS` and the planted-problems tag at the start of the block; `L-TRAIN`.
- Next: «أحكم على صورتي» opens 5.2.

## Screen 5.2 · Improve · Five questions and your decision
Time: ~60 s · Level 1 · Optional: no

**Copy**
[h] احكم على صورتك
[body] العنصر الرئيسي يُرى أولًا
[body] مساحة هادئة للرسالة
[body] لا حروف ولا شعارات ولا وجوه
[body] رسالة واحدة
[body] ألوان لوحتك غالبة
[sub] قبل أن تستخدم أي نتيجة: هل أقبلها، أعدّلها، أم أرفضها؟ ولماذا؟
[label] أقبلها
[label] أعدّلها
[label] أرفضها
[label] سببك في سطر
[ui] الصورة تجتاز الأسئلة الخمسة، وحفظنا قرارك وسببه.
[ui] لم يتحقق «{criterion}»، فنبدأ التعديل منه.
[cta] أعدّل البرومبت

**Interaction**
- Component: `Checklist` (five native checkboxes, checked means yes), then a decision `ChoiceCards` group with a one-line reason field.
- Data: the image from 4.3 (the learner's, shown locally, or the ready image). Saved to `works[]` as `{type: "image-review", promptRef, answers[5], decision, reason, day}`.
- States: unanswered · answered · decision chosen · reason written.
- Feedback (Copy order): all five yes; the first unmet question is named and carried into 5.3 as the suggested element (subject for questions 1 and 4, composition for 2, forbidden line for 3, colours for 5).
- Purpose: judge a real AI output against stated criteria (`C24`, LEARNING_MODEL §5 rule 7). The decision is recorded and never graded. The `[sub]` line is the recommended verification wording of `CONTENT_GUIDELINES.md` §11. Words on screen: 40.
- Label: inherited from the image (none for the learner's own image).
- Next: «أعدّل البرومبت» opens 5.3.

## Screen 5.3 · Improve · Change one element only
Time: ~75 s · Level 1 · Optional: no

**Copy**
[h] غيّر عنصرًا واحدًا فقط
[sub] في المثال الحقيقي طلبنا تغيير الأسلوب وحده.
[label] قبل
[label] بعد
[body] تغيّرت كلمات الأسلوب والزاوية، ومعها كلمة واحدة، وبقي الباقي حرفًا بحرف.
[os] تنبيه من الأداة
[sub] الآن غيّر عنصرًا واحدًا في برومبتك، وابدأ بما لم يتحقق.
[ui] غيّرت عنصرًا واحدًا: {element}. انسخ البرومبت الجديد وجرّبه.
[ui] غيّرت عنصرًا بالفعل. احفظ هذا التغيير أولًا، ثم جرّب غيره.
[cta] أحفظ التغيير

**Interaction**
- Component: `DiffView` of the two genuine paragraphs (word level; changed words marked by weight and an underline, never colour alone), the run's own conflict sentence with the `[os]` marker, then `PromptBuilder` in one-field mode with a `DiffView` of the learner's prompt.
- Data: `l06-prompt.json` and `l06-change.json` outputs; the diff is computed from the stored text and the conflict sentence is shown unedited. The learner's prompt v1 from 4.2; the suggested field comes from 5.2. Saved as version 2.
- States: example viewed · one field unlocked · edited · second edit attempted · saved.
- Feedback (Copy order): one element changed; second element attempted (the other fields stay locked until save).
- Purpose: one change at a time, so the learner knows which request caused which difference (P10 «خطأ شائع», `C2`). The genuine conflict note, marked «تنبيه من الأداة», teaches that one edit can touch another element and that the decision stays with the learner. Words on screen, buttons included: 39.
- Label: `L-RUN-CLAUDE` and `L-TRAIN` on the example; `L-TEMPLATE` and `L-RULE` on the learner's part.
- Next: «أحفظ التغيير» opens 5.4.

## Screen 5.4 · Improve · Your prompt before and after
Time: ~15 s · Level 1 · Optional: no

**Copy**
[h] برومبتك قبل وبعد
[sub] غيّرت عنصرًا واحدًا، وتعرف لماذا غيّرته.
[ui] حفظنا النسختين في «أعمالي».
[card] الدرس التالي | صلّح مشكلة واحدة، ثم المقاسات والنص العربي · نحو 8 دقائق تقديرًا
[cta] أجرّب على منتجي

**Interaction**
- Component: `DiffView` of the learner's v1 and v2; the next-lesson card is the secondary action.
- Data: `works[]` versions 1 and 2. Reaching this screen marks `lessons.visual-02` finished.
- States: shown.
- Feedback: the saved line.
- Purpose: end with the learner's own before and after and an honest next step (LEARNING_MODEL §8.3, §8.4).
- Label: `L-TEMPLATE`.
- Next: «أجرّب على منتجي» opens 6.1; the card starts `visual-03`.

## Screen 6.1 · Apply · A prompt for your own product
Time: 3-10 min · Level 1 · Optional: yes (tracked separately)

**Copy**
[h] دورك: برومبت لمنتجك أنت
[body] اكتب برومبت صورة لمنتجك من اتجاهك البصري، ثم احكم على أول صورة بالأسئلة الخمسة.
[label] نزّل ورقة العناصر
[body] العناصر الثمانية كلها مكتوبة
[body] الأسلوب والاستخدام من اختياري أنا
[body] مساحة هادئة محجوزة للرسالة
[body] سطر الممنوع في آخر البرومبت
[body] قرار مكتوب بسبب واحد
[label] احفظ التحدي لبعدين
[cta] كمّلت

**Interaction**
- Component: `Challenge` with an empty `PromptBuilder` (labels and examples only, no pre-fill), `PromptCard` download, `Checklist`.
- Data: the own-product `visual-direction` from `visual-01` step 6 if it exists; otherwise empty fields. «نزّل ورقة العناصر» downloads `eight-elements.txt` from the previous course starter, unchanged.
- States: not started · in progress · checklist partly ticked · done · saved for later.
- Feedback: rule messages of 4.2 apply; the checklist is self-assessed.
- Purpose: apply the eight elements without scaffolding (`C3` fading, `C11` application).
- Label: `L-TEMPLATE` on the assembled prompt.
- Next: «كمّلت» opens 6.2.

## Screen 6.2 · Apply · Three quick questions
Time: ~60 s · Level 1 · Optional: yes

**Copy**
[h] 3 أسئلة سريعة تثبّت الفكرة
[sub] في المثال الحقيقي لم نكتب الأسلوب. ماذا حدث؟
[label] اختاره Claude بنفسه
[label] ترك الأسلوب فارغًا
[label] سألنا عن الأسلوب
[ui] صحيح: اختار «صورة فوتوغرافية واقعية»، فاكتب ما يهمك قبل أن تختاره الأداة.
[ui] راجع الرد في المثال: الأسلوب فيه، ونحن لم نكتبه.
[sub] لماذا نكتب في البرومبت: بلا كتابة أو حروف؟
[label] لنكتب النص بأنفسنا
[label] لتصير الصورة أجمل
[label] لأن الأداة لا تكتب
[ui] صحيح: النص العربي نكتبه فوق الصورة، فنتحكم في حروفه وتصحيحه.
[ui] الأداة تستطيع كتابة نص إن طلبته، لكن لغته غير موثّقة، فنكتبه بأنفسنا.
[sub] طلبنا تغيير الأسلوب فقط. ما الكلمة التي تغيّرت ولم نطلبها؟
[label] «أفقية» صارت «أفقي»
[label] «نيلي» صارت «أزرق»
[label] لم يتغيّر غير الأسلوب
[ui] صحيح: تغيّرت لتوافق كلمة «رسم». تغيير صغير، لكن قارن قبل أن تقبل.
[ui] انظر إلى المقارنة مرة أخرى، وابحث عن كلمة تغيّر آخرها.
[cta] انتهيت

**Interaction**
- Component: `QuickCheck` with three items: recall from the genuine run, a why-question, and spot the tool's unrequested change (LEARNING_MODEL §3 step 6).
- Data: answers are facts from the stored runs. Item 1 is the style chosen in `l06-prompt`. Item 3 is the agreement change found in the diff of `l06-change`. The second explanation rests on VF-IM-07.
- States: unanswered · answered · explained.
- Feedback (Copy order): right then other, for each question.
- Purpose: retrieval (`C14`), one explanatory question (`C15`), and checking a tool's output against the request (`C24`).
- Label: `L-RUN-CLAUDE` next to items 1 and 3.
- Next: «انتهيت» opens 7.

## Screen 7 · Go deeper · Panels
Time: optional · Level 1-2 · Optional: yes (never counted for completion)

**Copy**
[label] نموذجان وعملان
[body] في أداة مثل ChatGPT قد تجد نموذجين: نموذج لغوي يكتب النص، ونموذج صور يصنع الصورة.
[body] يمكنك أن تطلب من مساعد محادثة كتابة البرومبت من اتجاهك، كما في المثال الحقيقي، ثم تراجعه قبل التوليد.
[body] السبب عملي: تراجع سطرًا مكتوبًا في دقيقة، والصورة قد تأخذ بضع دقائق، وعدد الصور تحدده خطتك.
[body] تحققنا من الوقت والحد في [[tool:chatgpt-images.verified_on]].
[label] ثلاثة اتجاهات قبل التوليد
[body] قبل أن تولّد، اكتب اتجاهين أو ثلاثة تختلف في العنصر الرئيسي أو زاوية الكاميرا، وتبقى ألوانها ثابتة.
[body] ثم اختر واحدًا بمعيار مكتوب، مثل: يبقى العنصر الرئيسي واضحًا في المقاسات الثلاثة.
[body] البرومبت P07 يطلب هذه الاتجاهات من مساعد محادثة، دون أن يولّد أي صورة.
[label] من يملك الصورة المولّدة؟
[body] بحسب شروط OpenAI، الصورة التي تولّدها ملكك أمام OpenAI، بقدر ما يسمح القانون، وقد يحصل غيرك على صورة مشابهة.
[body] واذكر أنها مولّدة، ولا تنسبها إلى مصوّر أو رسّام.
[body] وتحمل صور ChatGPT علامات مصدر مثل C2PA وSynthID، لكنها لا تظهر في كل الحالات، فلا تعدّها دليلًا. تحققنا من ذلك في 8 ديسمبر 2026.
[label] أدوات أخرى في الدليل
[body] في دليل الأدوات بطاقات لأدوات إبداعية أخرى، منها Higgsfield وAdobe Firefly.
[body] لكل أداة عمر أدنى وشروط مختلفة، فافتح بطاقتها قبل أي حساب: [[tool:higgsfield.min_age]] لـ Higgsfield، و[[tool:adobe-firefly.min_age]] لـ Adobe Firefly.
[cta] الدرس التالي

**Interaction**
- Component: four `Disclosure` panels, closed by default, none nested; panel 4 holds two `ToolChip` links.
- Data: panel 1 rests on the previous course's lesson 6 text and VF-IM-03, VF-IM-04. Panel 2 summarises lesson 6's three-direction grid for «معرض الأفكار» and `P07` (template read-only if the studio lacks it). Panel 3 rests on VF-OA-03, VF-OA-04, VF-OA-05 and VF-IM-08 (changes often, so dated). Panel 4 binds `[[tool:higgsfield.min_age]]`, `[[tool:higgsfield.access]]`, `[[tool:adobe-firefly.min_age]]` and `[[tool:adobe-firefly.access]]`, and ships only when both records exist.
- States: each panel closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). Panel 1 separates the model that writes from the model that draws. Panel 2 is Level 2 practice in choosing between directions. Panel 3 covers ownership and provenance honestly. Panel 4 points to justified alternatives named in directive §11 without unverified claims. Word counts: 55, 43, 52 and 29.
- Label: none.
- Next: «الدرس التالي» starts `visual-03`.
