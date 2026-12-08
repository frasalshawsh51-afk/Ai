---
id: website-01
title: خلّنا نبني أول موقع لك
path: website
order: 1
level: 1
minutes_estimate: 6
first_success_at: "3:30"
produces: brief, page-layout, build-prompt, project-folder
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/complete/website/ (final page after runs 1–4)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/v2-390-first.png, v2-1280-first.png
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/README.md (run table, durations)
  - ../AI-Mastery-Arabic-Course/prompts/cards/P15.md (build prompt, run run1-p15)
  - ../AI-Mastery-Arabic-Course/project/starter/ideas-exhibition/AGENTS.md, CLAUDE.md, brief.md, copy.txt
tool_facts: [VF-CC-01, VF-CC-25, VF-CX-01, VF-CX-26, INSTRUCTION_FILES.md §2]
placeholders: ["[[tool:claude-code.account_required]]", "[[tool:openai-codex.account_required]]"]
---

# website-01: from an idea to a page plan you can see

## Overview

**Objective.** The learner turns an idea into a short page brief (what it is, for whom, the one action, the facts), sees it as a page layout on a phone screen, and leaves with a project folder and a build prompt for a coding agent.

**Why this lesson exists.** Directive §12 says the first website experience should show that a learner can begin building with natural language, through steps 1–4 of its progression: define the idea, its purpose, references, and the desired experience. The coding agent runs in `website-02`. This lesson gives a visible result in about three and a half minutes without any account, and names the three parts of a page (العنوان، الوصف، الزر) before the learner needs them (`C7`).

**What is real and what is templated.**
- The finished page in screen 1.1 is a real Claude Code result: run 1 built it from prompt P15, and runs 2–4 fixed two problems (`website-runs/README.md`). Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026». The illustration inside the page is «رسم بالكود من المدرسة» (`../AI-Mastery-Arabic-Course/sources/licenses.md`).
- The learner's page layout, brief, files and prompt are assembled by our own code from their answers. Label: «من قالب داخل المدرسة». No AI runs in this lesson.

**Assets.** All exist: the final page files and its 390/1280 screenshots. The live page can be embedded as an `iframe` from a copy of `project/complete/website/` inside the app's assets (licence: own work).

**Five-minute walk.** Homepage click (15 s) → 1.1 (15 s) → 2.1 (30 s) → 3.1 (15 s) → 4.1 (45 s) → 4.2 (55 s) → 4.3 (50 s, first success at 3:30 in the lesson, 3:45 from the homepage) → 5.1 (45 s) → 5.2 (40 s, folder and prompt ready at 4:55 in the lesson).

---

## Screen 1.1 · Result · A real page from an Arabic request
Time: ~15 s · Level 1 · Optional: no

**Copy**
```
[label] بناء المواقع · الدرس 1
[h] صفحة كاملة من طلب عربي
[sub] كتبنا لوكيل برمجة 8 أسطر بالعربي ومعها موجز ونصوص، فبنى هذه الصفحة.
[cta] أبي أبني مثلها
[label] كيف انصنعت؟
[faq] بنى Claude Code الصفحة في 52 ثانية من البرومبت P15 وملفات المشروع. ثم وجدنا فيها مشكلتين، وطلبنا إصلاح كل واحدة وحدها. نعرض التجربة كاملة في الدرس 3.
```

**Interaction**
- Component: `ResultShowcase` with `DeviceSwitch` (390 / 1280). The page is the live final page in an `iframe` (title: «صفحة معرض الأفكار، بيانات تدريبية»); the screenshots `v2-390-first.png` and `v2-1280-first.png` are the fallback.
- Data: `project/complete/website/` (final), run table from `website-runs/README.md` (run 1: 52 s).
- States: phone view (default on phones) · desktop view (default on desktop) · «كيف انصنعت؟» open, showing the eight-line prompt P15 and a `FileTree` of the files the agent read (`AGENTS.md`, `brief.md`, `copy.txt`, `images/alt.txt`, `images/hero.jpg`) and wrote (`index.html`, `styles.css`, `REPORT.md`), taken from the run transcript.
- Feedback: none.
- Purpose: show the whole task first (`C10`) and make the goal believable with a real result.
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» and «بيانات تدريبية».
- Next: «أبي أبني مثلها» opens 2.1.

---

## Screen 2.1 · Idea · You describe, the agent writes, you review
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] أنت تصف، والوكيل يكتب، وأنت تراجع
[body] لا تحتاج أن تكتب الكود بنفسك. تحتاج أن تعرف ماذا تريد، وأن تقوله بوضوح، ثم تراجع ما كتبه الوكيل.
[label] العنوان
[label] الوصف
[label] الزر
[os] ماذا تقدّم، ولمن
[os] ما يحتاج الزائر أن يعرفه
[os] الفعل الواحد المطلوب منه
[cta] كمّل
```

**Interaction**
- Component: `Diagram` with three nodes («أنت تصف» → «الوكيل يكتب الملفات» → «أنت تراجع وتطلب تحسينًا»), beside the real page with three numbered markers on its title, description and button. Each marker shows its `[label]` and `[os]` line next to it.
- Data: the final page (screen 1.1).
- States: default · a node or marker focused (its partner highlights).
- Feedback: none.
- Purpose: one mental model of the workflow, and the names of the three page parts the learner fills next (pretraining, `C7`; spatial contiguity, `C4`).
- Label: real-result label stays on the page preview.
- Next: 3.1.

---

## Screen 3.1 · Tool · Not needed yet
Time: ~15 s · Level 1 · Optional: no (one strip)

**Copy**
```
[label] الأداة: وكيل برمجة
[body] هذا الدرس لا يحتاج حسابًا. في الدرس القادم يبني صفحتك وكيل برمجة مثل Claude Code، ومن ليس عنده حساب يكمل بملفات جاهزة من تجربة حقيقية.
[cta] جرّب الحين
```

**Interaction**
- Component: one strip with two `ToolChip`s: Claude Code (main workflow) and Codex (alternative, decision D2). Each opens a `ToolSheet` from `research/tools/tools.json`, including whether an account or plan is needed (`[[tool:claude-code.account_required]]`, `[[tool:openai-codex.account_required]]`).
- Verified today (for reviewers): Claude Code reads the codebase, edits files and runs commands (`VF-CC-01`); Codex is OpenAI's coding agent (`VF-CX-01`). Plans and ages appear in `website-02` before any account step.
- States: default · sheet open.
- Feedback: none.
- Purpose: name the tool category early without delaying the first success (density rule).
- Label: none.
- Next: 4.1.

---

## Screen 4.1 · Try · Your idea in one line
Time: ~45 s · Level 1 · Optional: no

**Copy**
```
[h] وش فكرة صفحتك؟
[sub] اكتب فكرتك في سطر واحد: ما هي، وأين أو لمن. أو اختر مثالًا وعدّله.
[label] مقهى صغير في الحي
[label] معرض أعمالي في التصميم
[label] ورشة خط عربي للمبتدئين
[label] حلويات منزلية بالطلب
[label] اسم مشروعك (اختياري)
[ui] ما تكتبه يبقى في متصفحك فقط.
[ui] أضف كلمة أو كلمتين: ما هو، ولمن؟
[ui] اختصرها في سطر واحد، والتفاصيل تأتي بعد قليل.
[ui] واضحة. الآن نحدد من يزور الصفحة.
[cta] كمّل
```

**Interaction**
- Component: `IdeaInput` (one line, up to 80 characters) with four example chips, plus an optional short field «اسم مشروعك».
- Data: saves `inputs.website-01.idea` and `inputs.website-01.name` locally.
- States: empty (chips visible) · typing · too short (fewer than 3 words → message 2) · too long (more than 12 words → message 3) · valid (message 4) · chip chosen (text placed in the field, editable).
- Feedback: messages appear when the learner pauses or leaves the field, never per keystroke.
- Purpose: directive §12 step 1, defining the idea; the chips remove the blank-box fear.
- Label: none.
- Next: 4.2 (enabled once the field has any text; an empty field shows message 2 on «كمّل»).

---

## Screen 4.2 · Try · Who visits, and what should they do?
Time: ~55 s · Level 1 · Optional: no

**Copy**
```
[h] لمن الصفحة؟ ووش المطلوب من الزائر؟
[sub] اختر جمهورًا واحدًا وفعلًا واحدًا. الصفحة الواحدة تنجح حين تطلب شيئًا واحدًا.
[label] جيران الحي
[label] طلاب ومبتدئون
[label] أصحاب مشاريع صغيرة
[label] اكتب جمهورك
[label] يزورنا
[label] يتواصل معي
[label] يحجز مكانه
[label] يشوف أعمالي
[label] يطلب منّا
[label] نص الزر
[ui] اقترحنا لك نص زر. عدّله إن أردت.
[ui] الجمهور عام جدًا. من بالضبط سيفتح الصفحة؟
[ui] اختصر الزر إلى ثلاث كلمات أو أقل.
```

Suggested button text per action (editable):
```
[label] اعرف موقعنا
[label] تواصل معي
[label] احجز مقعدك
[label] شاهد أعمالي
[label] اطلب الآن
```

**Interaction**
- Component: two `ChoiceCards` groups (audience with a free-text option; one action) and a short text field for the button, prefilled from the action.
- Data: saves `audience`, `action`, `button`. Action → button suggestion and target section: visit → «اعرف موقعنا» / «قسم الزيارة»; contact → «تواصل معي» / «قسم التواصل»; book → «احجز مقعدك» / «قسم الحجز»; see work → «شاهد أعمالي» / «قسم الأعمال»; order → «اطلب الآن» / «قسم الطلب».
- States: nothing chosen · audience chosen · action chosen (button prefilled, message 1) · custom audience of one generic word such as «الناس» or «الجميع» (message 2) · button over 3 words (message 3).
- Feedback: as listed; the learner can continue with any state after one reminder.
- Purpose: directive §12 step 2, the website's purpose; one page, one action (the same rule as the real page's «اعرف تفاصيل الزيارة»).
- Label: none.
- Next: 4.3.

---

## Screen 4.3 · Try · Your page appears (first success)
Time: ~50 s · Level 1 · Optional: no

**Copy**
```
[h] هذي صفحتك على شاشة جوال
[sub] أضف حتى ثلاث معلومات مؤكدة يحتاجها الزائر، وشاهدها تظهر في الصفحة.
[label] المكان
[label] الأوقات
[label] ما يميزك
[ui] لا تكتب رقم جوالك هنا. أضفه بنفسك في الملف لاحقًا.
[ui] معلومة واضحة. أضف واحدة أخرى أو كمّل.
[ui] اكتب ما تعرفه فقط. ما لا تعرفه يبقى فارغًا، ولا نخترعه.
[label] من قالب داخل المدرسة
[ui] مخطط من كلماتك، بدون ذكاء اصطناعي. الوكيل يكتب الصفحة الحقيقية في الدرس القادم.
[cta] شفتها، كمّل
```

**Interaction**
- Component: up to three short fact fields (6 words each, with example chips per idea) → `LayoutPreview` in a phone frame, with `DeviceSwitch` to 1280.
- Data: local template `page-layout-1` renders a real RTL HTML page from the learner's words. Parts, each with its numbered marker from screen 2.1: (1) العنوان = the project name if given, else the idea line; (2) الوصف = the idea line under the name, then the facts as short lines; (3) الزر = the button text, linking to an empty target section titled with the target name («قسم الزيارة»…). With no facts, part 2 shows a dashed frame with the line «هنا الوصف: يكتبه الوكيل من موجزك» (an annotation in the layout, not filler text).
- States: preview updates live as facts are typed · 0 facts (dashed frame) · 1–3 facts · phone or desktop view.
- Feedback: message 1 under the fact fields when a field contains digits that look like a phone number (7 digits or more); message 2 after a fact is added; message 3 is the standing helper line.
- Purpose: the first visible success: the learner's own idea as a page on a phone, in about 3.5 minutes; it maps brief → page parts (directive §12 step 4, the desired experience).
- Label: «من قالب داخل المدرسة» with the line «مخطط من كلماتك، بدون ذكاء اصطناعي…» at the top of the preview.
- Next: saves `works[]` items `brief` and `page-layout`, then opens 5.1.

---

## Screen 5.1 · Improve · A button that names the result
Time: ~45 s · Level 1 · Optional: no

**Copy**
```
[h] أي زر يقول للزائر ماذا يحدث؟
[sub] نفس صفحتك مرتين، والفرق في الزر فقط. اختر الأوضح للزائر.
[label] اضغط هنا
[ui] بالضبط. زرك يسمّي النتيجة، فيعرف الزائر إلى أين يذهب.
[ui] «اضغط هنا» لا يقول ماذا يحدث بعد الضغط. قارنه بزرك.
[ui] هذا الزر لا يقول ماذا يحدث بعد الضغط. جرّب: {suggestion}
[cta] كمّل
```

**Interaction**
- Component: `BeforeAfter` (two copies of the learner's `LayoutPreview`: one with «اضغط هنا», one with their button), as a slider on desktop and a «قبل / بعد» toggle on phones; the learner taps the clearer one.
- Data: the learner's button; the real page's button «اعرف تفاصيل الزيارة» appears as a small reference under the comparison.
- States: unanswered · chose their button (message 1) · chose «اضغط هنا» (message 2, then the comparison stays for a second look) · their own button is itself vague, i.e. one of «اضغط هنا»، «المزيد»، «هنا»، «إرسال» (message 3 with a suggestion from the action, and a one-tap «استخدم الاقتراح»).
- Feedback: immediate; the preview updates if the learner accepts a suggestion.
- Purpose: one improvement at a time, before and after (directive §8 step 5); the learner judges their own result.
- Label: «من قالب داخل المدرسة» on both previews.
- Next: 5.2.

---

## Screen 5.2 · Improve · Your folder and your prompt are ready
Time: ~40 s · Level 1 · Optional: no

**Copy**
```
[h] ملفاتك وطلبك للوكيل جاهزة
[sub] جهّزنا من إجاباتك مجلدًا فيه موجز صفحتك ونصوصها وقواعد الوكيل، وبرومبت تلصقه كما هو.
[label] brief.md
[label] copy.txt
[label] AGENTS.md
[label] CLAUDE.md
[ui] موجز صفحتك: الفكرة والجمهور والهدف والمعلومات المؤكدة.
[ui] نصوص صفحتك، وأسطر «ملاحظة:» موجهة لك وحدك.
[ui] قواعد يقرؤها الوكيل قبل أي تعديل. نشرحها في درس لاحق.
[ui] سطر @AGENTS.md فيه يضيف قواعدك إلى بداية كل جلسة في Claude Code.
[ui] القالب نفسه جرّبناه على معرض الأفكار: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026.
[cta] حمّل المجلد
[label] انسخ رابط مشروعك
[ui] الرابط يحمل إجاباتك داخله، فافتحه على الكمبيوتر لتكمل هناك.
```

**Interaction**
- Component: `FileTree` of the folder `my-page/` (each file opens a read-only preview with its one-line `[ui]` explanation) + `PromptCard` (the build prompt: copy, edit, download as `.txt`).
- Data: local templates `brief-1`, `copy-1`, `agents-1`, `claude-1`, `build-prompt-1` (texts below). The folder name defaults to `my-page` (lowercase Latin letters, no spaces) and can be renamed.
- «انسخ رابط مشروعك»: copies a link whose fragment (`#p=…`) carries the learner's answers, encoded, about 2 KB at most. Fragments are not sent to a server, so the data still never leaves the learner's control; opening the link on another device asks before importing. This replaces accounts for the phone → computer handoff (dependency for the architecture track).
- States: default · file preview open · copied (message «انتسخ») · downloaded.
- Feedback: copy and download confirm in text.
- Purpose: bridge to the real build; the learner sees that the agent works from files, not from memory (sets up `context-markdown`).
- Label: «من قالب داخل المدرسة» on every generated file and on the prompt, plus the line naming the tested original (CONTENT_GUIDELINES §6).
- Next: saves `works[]` items `project-folder` and `build-prompt`; opens 6.1.

### Generated files (local templates)

`brief-1` → `brief.md`:
```markdown
# موجز صفحة {name}

| البند | القيمة |
|---|---|
| ما هو | {idea} |
| الجمهور | {audience} |
| الهدف | أن {action_sentence} |
| الدعوة إلى الإجراء | زر «{button}» ينقل الزائر إلى {target} |
| معلومات مؤكدة | {facts} |

## معايير النجاح
- يعرف الزائر ما هو المشروع في أول شاشة.
- ينقل زر «{button}» الزائر إلى {target}.
- تعمل الصفحة عند عرض 390 و1280 بكسل، وبلوحة المفاتيح وحدها.
```
`{action_sentence}` per action: «يزورنا الزائر»، «يتواصل الزائر معي»، «يحجز الزائر مكانه»، «يشاهد الزائر أعمالي»، «يطلب الزائر منّا». `{name}` falls back to `{idea}`. Empty facts become «لا توجد بعد».

`copy-1` → `copy.txt`:
```text
نصوص صفحة {name}
ملاحظة: الأسطر التي تبدأ بـ «ملاحظة:» لك وحدك، وليست من نصوص الصفحة.

[أعلى الصفحة]
العنوان: {name}
الوصف: {idea}
الزر: {button}
ملاحظة: الوكيل يكتب الوصف النهائي من هذا السطر ومن الموجز. راجعه قبل أن تعتمده.

[{target}]
{facts_lines}
ملاحظة: أضف هنا رقم التواصل أو الرابط بنفسك إن احتجت إليه.
```

`agents-1` → `AGENTS.md` (adapted from the genuine training folder of the previous course):
```markdown
# تعليمات المشروع لوكيل البرمجة

- هذا مجلد صفحة تعريفية عربية لـ{name}.
- اعمل داخل هذا المجلد فقط، ولا تعدّل أي ملف خارجه.
- اقرأ `brief.md` و`copy.txt` قبل أي تعديل. لا تضف معلومة غير موجودة فيهما.
- الأسطر التي تبدأ بـ «ملاحظة:» في `copy.txt` موجهة لي، فلا تضعها في الصفحة.
- الصفحة بالعربية: `lang="ar"` و`dir="rtl"`.
- استخدم HTML وCSS فقط، وJavaScript عند الحاجة الحقيقية فقط. لا مكتبات خارجية، ولا خطوط من الإنترنت.
- يجب أن تعمل الصفحة بفتح `index.html` مباشرة، من دون خادم أو حساب.
- راعِ إمكانية الوصول: تباين كافٍ، وتركيز ظاهر عند التنقل بلوحة المفاتيح، ونص بديل للصور.
- في آخر كل مهمة اذكر: الملفات التي غيّرتها، وطريقة فتح المعاينة، والفحوص التي نفذتها، وما تعذّر فحصه.
```

`claude-1` → `CLAUDE.md`:
```markdown
# تعليمات Claude Code

<!-- السطر التالي يضيف ملف AGENTS.md إلى ما يقرؤه Claude Code في بداية كل جلسة. -->
@AGENTS.md
```
Why both files: Codex reads `AGENTS.md` before any work (`VF-CX-26`); Claude Code reads `CLAUDE.md` at the start of every session (`VF-CC-25`). By default Claude Code reads `AGENTS.md` by itself only when no `CLAUDE.md` exists, and a sentence that asks it in words to read `AGENTS.md` does not guarantee the file is loaded; the documented method is an `@AGENTS.md` import line in `CLAUDE.md`, which never loads the file twice (`research/tools/INSTRUCTION_FILES.md` §2, verified 2026-12-08, «changes often»). The `@AGENTS.md` line must stay outside backticks and code blocks, because imports inside them are ignored. HTML comments are stripped before Claude reads the file, so the explanatory comment costs nothing.

Difference from the genuine training folder: its `CLAUDE.md` asked in words («اقرأ ملف `AGENTS.md` قبل أي تعديل»), and in run 1 the agent did open `AGENTS.md` first. The school's template uses the documented import instead, so learners do not depend on that choice. `context-markdown` turns this difference into its Level 2 improvement step.

`build-prompt-1` (the genuine P15 with its blanks filled from the learner's answers; the image line is dropped because the learner has no image yet):
```text
اعمل داخل مجلد `{folder}` لـ{name}. اقرأ ملفات المشروع الموجودة أولًا: `brief.md` و `copy.txt`.
أنشئ أو حسّن صفحة عربية RTL من HTML و CSS، واستخدم JavaScript فقط إن احتجت إليه.
اجعل زر «{button}» ينتقل إلى {target} داخل الصفحة.
استخدم البيانات في `copy.txt` كما هي، ولا تضف معلومة غير موجودة فيها.
افحص الصفحة عند 390 و1280 بكسل، وجرّب الزر والتنقل بلوحة المفاتيح.
سجّل الملفات التي غيّرتها، وطريقة فتح المعاينة، ونتيجة الفحوص التي نفذتها.
عند تعذّر اختبار معيّن، اذكره بوضوح.
حافظ على كل التغييرات داخل مجلد `{folder}`.
```

---

## Screen 6.1 · Your turn · Review your own brief
Time: 2–5 min · Level 1 · Optional: yes (tracked as «طبّقتها»)

**Copy**
```
[h] راجع موجزك قبل أن يبني منه الوكيل
[sub] الوكيل يبني مما تكتبه بالضبط. افتح `brief.md` واحكم عليه بهذه القائمة.
[ui] فكرتي مكتوبة في سطر واحد واضح
[ui] جمهوري محدد، وليس «الجميع»
[ui] للزائر فعل واحد، وزر يسمّيه
[ui] كل معلومة في الموجز صحيحة ومؤكدة
[ui] لا رقم جوال ولا بيانات شخصية في الملفات
[cta] عدّل موجزي
[cta] الموجز جاهز
```

**Interaction**
- Component: `Checklist` (five self-checked items) + «عدّل موجزي», which reopens 4.1–4.3 with the answers kept.
- Data: the learner's `brief`.
- States: open · partly checked · all checked («الموجز جاهز» saves `lessons.website-01.challengeDone`).
- Feedback: unchecked items stay neutral; no score.
- Purpose: judging one's own input before handing it to an agent (directive §4: evaluating results starts with the request).
- Label: none.
- Next: finish card.

---

## Finish card
**Copy**
```
[h] صار عندك موجز ومخطط وطلب جاهز
[sub] في الدرس القادم يحوّل وكيل برمجة ملفاتك إلى صفحة حقيقية، أو تفتح ملفات تجربتنا إن لم يكن عندك حساب.
[label] الخطوة الجاية
[card] أول صفحة حقيقية | تبنيها بـ Claude Code أو تفتحها من الملفات الجاهزة
[cta] يلا نبنيها
```
- Next: `website-02` screen 1.1.

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). optional answers to the first questions a beginner asks after seeing their layout: one page or a whole site, what HTML, CSS and JavaScript are, where design ideas come from (directive §12 step 3, §14), and whether Codex works with the same folder (decision D2).
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1**
```
[h] صفحة واحدة أو موقع كامل؟
[body] الصفحة التعريفية صفحة واحدة لهدف واحد، تدعو الزائر إلى فعل واحد. ابدأ بها، فهي أسرع في البناء والمراجعة. حين تنجح، تضيف صفحات أخرى بالطريقة نفسها: موجز، ثم بناء، ثم مراجعة.
```

**7.2**
```
[h] HTML وCSS وJavaScript في سطر
[body] HTML يكتب محتوى الصفحة وترتيبها: العناوين والفقرات والأزرار. CSS يحدد شكلها: الألوان والمسافات وترتيبها على الجوال والحاسوب. JavaScript يضيف سلوكًا يتفاعل مع الزائر، وكثير من الصفحات البسيطة لا تحتاجه. زر الصفحة الحقيقية في الدرس رابط داخلي، بدون JavaScript.
```
- Evidence for the last sentence: the genuine run-1 reply («زر «اعرف تفاصيل الزيارة» رابط إلى قسم التفاصيل، دون JavaScript»).

**7.3**
```
[h] من وين أجيب أفكار للشكل؟
[body] ابدأ بمراجع: صفحات أو صور أعجبتك. اكتب ما يعجبك فيها، وما لا يعجبك، وما تريد أن تأخذه منها لمشروعك. خذ الفكرة لا التصميم نفسه، ولا تنسخ شعارًا أو هوية علامة أخرى. نتدرب على تحليل المراجع في مسار تصميم الصور.
```
- Link: `visual-01` screen 4.2 (reference analysis). Directive §12 step 3 and §14.

**7.4**
```
[h] أستخدم Codex بدل Claude Code؟
[body] نعم، المجلد نفسه يصلح للأداتين. Codex يقرأ ملف AGENTS.md قبل أي عمل، وClaude Code يقرأ CLAUDE.md، وفيه سطر يضيف AGENTS.md نفسه. البرومبت أيضًا يصلح كما هو. تفاصيل الوصول والخطط في بطاقة كل أداة.
```
- Facts: `VF-CX-26`, `VF-CC-25`, `research/tools/INSTRUCTION_FILES.md` §1–§2 (`@AGENTS.md` import); tool cards via `ToolChip`.

---

## Spec notes

- **Words on screen** (instructional, before expanding): 1.1 = 23 · 2.1 = 26 + markers · 3.1 = 29 · 4.1 = 19 + chips · 4.2 = 21 + chips · 4.3 = 22 + preview line · 5.1 = 20 · 5.2 = 25 + file notes · 6.1 = 18 + checklist.
- **Dependencies for the build:** local templates listed above; fragment-link import (screen 5.2); a zip download of the folder (or per-file downloads); the live page copy as an app asset.
- **Open question W1:** confirm that the fragment link (`#p=…`) is acceptable as the phone → computer handoff, given that anyone who receives the link can read the answers inside it. The screen says so in one line.
