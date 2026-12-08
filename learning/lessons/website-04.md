---
id: website-04
title: جهّزها للتسليم
path: website
order: 4
level: 1
minutes_estimate: 8
first_success_at: "3:00"
produces: delivery-note, delivery-folder
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/complete/website/ (final folder, including the agent's REPORT.md from run 1)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/README.md (what was and was not checked)
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-13/delivery-checklist.md
  - ../AI-Mastery-Arabic-Course/prompts/cards/P18.md (review before delivery; not executed)
tool_facts: [VF-CC-24, VF-OA-03, VF-OA-05, VF-OA-06, VF-CL-12, VF-CL-13]
placeholders: ["[[tool:claude-code.official_docs_url]]"]
---

# website-04: get it ready to hand over

## Overview

**Objective.** The learner packs the page so someone else can open it and understand it without them: one folder, a delivery note (what is inside, how to open it, which checks passed, what was not checked, sources and rights), and a final read-only review by the agent.

**Why this lesson exists.** Directive §12 step 14 (prepare for delivery) and §4 (professional work needs testing and verification). Delivery is where beginners most often trust a «done» message. The genuine folder from the previous course shows the trap: the agent's `REPORT.md` from run 1 still lists checks as «لم يُفحص», although later runs and our test covered most of them. An honest delivery note fixes that.

**What is real, templated and untested.**
- Real: the final folder and the agent's `REPORT.md` (Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026); the list of what was not checked (`website-runs/README.md`).
- Templated: the learner's `delivery.md` (local template from `lesson-13/delivery-checklist.md`, reduced to a page-only delivery). Label «من قالب داخل المدرسة».
- Untested: the review prompt P18 was never executed (its card status is «يحتاج أداة أو حسابًا خارجيًا»). Label «لم نجرّبه بعد».

**Five-minute walk.** 1.1 (15 s) → 2.1 (30 s) → 3.1 (15 s) → 4.1 (60 s) → 4.2 (60 s, first success at 3:00: their delivery note appears) → 5.1 (45 s) → 5.2 (40 s).

---

## Screen 1.1 · Result · A folder anyone can open
Time: ~15 s · Level 1 · Optional: no

**Copy**
```
[h] مجلد يفتحه غيرك ويفهمه بدونك
[sub] هذا مجلد الصفحة الحقيقية بعد الإصلاحات: الصفحة وملفاتها، والموجز، وقواعد الوكيل، وتقريره.
[cta] وش ناقصه؟
```

**Interaction**
- Component: `FileTree` of `project/complete/website/` (every file opens read-only; `index.html` opens in a preview).
- Data: the genuine final folder.
- States: default · a file open.
- Feedback: none.
- Purpose: show the deliverable before talking about it (`C10`).
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» on agent-written files; «بيانات تدريبية».
- Next: 2.1.

---

## Screen 2.1 · Idea · A «done» message is a claim
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] «خلصت» ليست تسليمًا
[body] التسليم أن يفتح غيرك المجلد ويعرف ما فيه، وكيف يفتحه، وما فُحص، وما لم يُفحص. تقرير الوكيل بداية جيدة، لكنه يقول ما كان صحيحًا لحظة كتابته فقط.
[os] تقرير الوكيل قال: لم يُفحص
[os] فحصناه بعد ذلك ونجح
[cta] كمّل
```

**Interaction**
- Component: `ResultShowcase` of the genuine `REPORT.md` with two markers: one on its «لم يُفحص» list, one linking to our later test result (41 of 41 for the checks it lists, except the screen reader, which was never tested).
- Data: `website/REPORT.md` (written in run 1; later runs did not update it, as run 2 said: «لم أحدّث REPORT.md»), `website-runs/README.md`.
- States: default · marker focused.
- Purpose: one concrete reason why the learner writes their own delivery note (`C24`).
- Label: real-run label on the report.
- Next: 3.1.

---

## Screen 3.1 · Tool · The agent reviews, but changes nothing
Time: ~15 s · Level 1 · Optional: no (one strip)

**Copy**
```
[label] الأداة: مراجعة بلا تعديل
[body] تطلب من الوكيل نفسه مراجعة أخيرة، وتقول له صراحة ألا يعدّل أي ملف. بدون حساب؟ تراجع بنفسك بالقائمة نفسها.
[cta] كمّل
```

**Interaction**
- Component: one strip with the learner's saved tool chip.
- Purpose: name the step and keep the no-account path open.
- Label: none.
- Next: 4.1.

---

## Screen 4.1 · Try · The final review
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] اطلب مراجعة أخيرة بلا تعديل
[sub] هذا الطلب يجمع معايير النجاح من موجزك. انسخه إلى وكيلك، أو راجع بنفسك بالقائمة.
[label] لم نجرّبه بعد
[ui] الملفات المتغيرة: هل تعرف سبب كل تغيير؟
[ui] كل تاريخ ووقت ورقم يطابق copy.txt
[ui] الصفحة تعمل عند 390 و1280 وبلوحة المفاتيح
[ui] لكل صورة نص بديل
[ui] لا رقم جوال ولا بيانات شخصية في الملفات
[cta] انسخ الطلب
[label] راجعت بنفسي
```

**Interaction**
- Component: `PromptCard` (template `review-1`, the genuine P18 structure with checks from the learner's `brief.md` success criteria) + a five-item `Checklist` for the manual path.
- Data: P18 ready version for the training folder; the learner's brief from `website-01`.
- States: copied · manual checklist in progress · done.
- Feedback: copy confirms «انتسخ»; checklist items stay neutral until ticked.
- Purpose: the agent reports, the learner decides (directive §12: review files, understand what changed). The prompt forbids edits, so the review cannot damage the delivery.
- Label: «لم نجرّبه بعد» on the prompt; «من قالب داخل المدرسة» once filled with the learner's checks.
- Next: 4.2.

Template `review-1`:
```text
اعمل داخل مجلد `{folder}` فقط، ولا تعدّل أي ملف في هذه المهمة.
أريد مراجعة قبل التسليم.
1. اعرض الملفات التي تغيّرت منذ آخر حفظ في Git، ولخّص التغيير في كل ملف بسطر.
2. نبّهني إلى أي ملف تغيّر ولا أتوقعه، أو ملف خارج المجلد.
3. نفّذ هذه الفحوص:
{checks}
4. قارن كل تاريخ ووقت ورقم في الصفحة مع `copy.txt`.
شكل المخرج: جدول أعمدته: الفحص، وكيف نفّذته، والنتيجة (نجح، أو فشل، أو تعذّر).
اختم بقائمة ما يجب أن أفحصه بنفسي لأنك لم تستطع فحصه.
```
`{checks}` = the success criteria of the learner's brief, one per line starting with «-».

---

## Screen 4.2 · Try · Your delivery note (first success)
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] اكتب ملف التسليم في دقيقة
[sub] املأ أربع خانات، ونرتّبها لك في ملف delivery.md داخل مجلدك.
[label] كيف تُفتح الصفحة
[label] الفحوص التي نجحت
[label] ما لم يُفحص
[label] مصادر الصور والنصوص
[ui] اكتب ما لم يُفحص بصراحة. هذا يحميك ويحمي من يستلم.
[ui] اذكر كل أداة ذكاء اصطناعي ساعدتك.
[ui] ملف التسليم جاهز. اقرأه كأنك أول مرة تشوف المشروع.
[label] من قالب داخل المدرسة
[cta] أضفه للمجلد
```

**Interaction**
- Component: four short fields with prefilled suggestions (from the learner's saved works: the opening method from their agent's report, checks from `website-03`) → live Markdown preview of `delivery.md`.
- Data: local template `delivery-1` (below).
- States: empty fields show their suggestion in grey · filled · preview updated live · added to the folder download.
- Feedback: message 5 is the standing line under «ما لم يُفحص»; message 6 under «المصادر»; message 7 when all four are filled.
- Purpose: integration (`C11`): the learner states what was checked and what was not, and names AI help, as OpenAI's terms ask for human review and forbid presenting output as human-made (`VF-OA-05`, `VF-OA-06`); Anthropic says outputs may not always be accurate (`VF-CL-13`). First visible success of the lesson.
- Label: «من قالب داخل المدرسة».
- Next: 5.1.

Template `delivery-1` → `delivery.md`:
```markdown
# ملف التسليم: {name}

## ما في المجلد
- `index.html` و`styles.css`: الصفحة
- `brief.md` و`copy.txt`: الموجز والنصوص
- `AGENTS.md` و`CLAUDE.md`: قواعد وكيل البرمجة

## كيف تفتحها
{how_to_open}

## الفحوص التي نجحت
{checks_passed}

## ما لم يُفحص
{not_checked}

## المصادر والحقوق
{sources}
- ساعدت أداة ذكاء اصطناعي في كتابة الكود، وراجعتُ النتيجة بنفسي.
```

---

## Screen 5.1 · Improve · From «all good» to a note someone can use
Time: ~45 s · Level 1 · Optional: no

**Copy**
```
[h] أي رسالة تسلّم بها؟
[ui] خلصت الصفحة، وكل شيء تمام.
[ui] الصفحة في المجلد. افتح index.html. نجحت 5 فحوص، ولم أفحص قارئ الشاشة.
[ui] صح. من يستلم يعرف ما يفتح، وما فُحص، وما بقي.
[ui] «تمام» لا يقول للمستلم ما فُحص وما لم يُفحص.
[cta] كمّل
```

**Interaction**
- Component: `PromptCompare`-style two-message choice (a `BeforeAfter` of two delivery messages).
- Data: message 2 mirrors the facts of the training page; it is a prepared example.
- States: before choice · good choice (message 3) · vague choice (message 4).
- Feedback: immediate.
- Purpose: one improvement, before and after: the common mistake on card P18 is delivering because the agent said «done».
- Label: «محاكاة مُعدّة» on both messages (written by us as examples).
- Next: 5.2.

---

## Screen 5.2 · Improve · Pack it and open it like a stranger
Time: ~40 s · Level 1 · Optional: no

**Copy**
```
[h] احفظ نسخة، ثم افتحها كأنك غريب
[sub] احفظ آخر نسخة، وحمّل المجلد مضغوطًا، ثم افتحه في متصفح آخر أو جهاز آخر.
[ui] انفتحت الصفحة من المجلد المضغوط بعد فكّه
[ui] ملف التسليم يشرح كل شيء بدون مساعدتي
[ui] لا بيانات شخصية ولا مفاتيح في أي ملف
[cta] جاهزة للتسليم
```

Commands (left-to-right, for learners who use Git):
```text
git add -A
git commit -m "delivery"
git status
```

**Interaction**
- Component: `Checklist` (three items) + the Git commands in a copy box + «حمّل المجلد» (zip of the learner's generated files and their `delivery.md`; path B learners download the training folder with their note).
- Data: `VF-CC-24` (checkpoints do not replace version control).
- States: open · checked · downloaded.
- Feedback: «جاهزة للتسليم» saves `lessons.website-04` as finished and adds `delivery-folder` to «أعمالي».
- Purpose: directive §12 step 14 as an action; testing the package as a stranger catches missing files.
- Label: none.
- Next: finish card.

**Finish card**
```
[h] سلّمت أول صفحة كاملة
[sub] بنيتها بلغتك، وراجعتها، وحسّنتها، وكتبت ما فُحص وما لم يُفحص.
[label] الخطوة الجاية
[card] ملف يعرّف مشروعك | تكتب قواعدك مرة، ويقرؤها الوكيل في كل جلسة
[cta] يلا نكتبه
```
- Next: `context-markdown` screen 1.1 (Level 2). Secondary: «تصميم الصور والهوية».

---

## Screen 6.1 · Your turn · Deliver to a real person
Time: 5–15 min · Level 1 · Optional: yes

**Copy**
```
[h] سلّمها لشخص حقيقي
[sub] أرسل المجلد لصديق، واطلب منه أن يفتحه بدونك. اكتب أول سؤال يسألك عنه، ثم أضف جوابه إلى ملف التسليم.
[ui] فتح الصفحة بدون مساعدتي
[ui] فهم ما فُحص وما لم يُفحص
[ui] أضفت جواب سؤاله إلى الملف
[cta] سلّمتها
```

**Interaction**
- Component: `Challenge` + `Checklist`.
- Purpose: integration with a real audience (`C11`): the friend's first question shows what the note missed.
- Label: none.
- Next: back to the path page.

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). what remains after delivery and before any public release: publishing as a separate step, honest limits of what was checked, and ownership of AI output (directive §4: professional work needs verification).
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1**
```
[h] قبل أن تنشرها على الإنترنت
[body] النشر خطوة مستقلة عن التسليم. قبل أي نشر: تأكد أن كل صورة ونص مسموح لك باستخدامه، وأن البيانات حقيقية ومأذون بها، وأن الصفحة لا تكشف معلومة شخصية. أدوات النشر وشروطها في دليل الأدوات بعد التحقق منها.
```
- The directory lists deployment tools only when the tools-research track verifies them (directive §19).

**7.2**
```
[h] ما الذي يبقى خارج فحصك؟
[body] حتى بعد كل الفحوص بقيت أشياء لم نجربها في صفحة التدريب: قارئ شاشة حقيقي، ومتصفح Firefox، وجوال حقيقي بدل المحاكاة. اكتبها في ملف التسليم، فالصراحة جزء من الجودة.
```
- Source: «ما لم يُفحص» in `website-runs/README.md`.

**7.3**
```
[h] من يملك ما صنعته الأداة؟
[body] شروط الأدوات تتحدث عن حقوقك في ما تكتبه وما تولّده الأداة، لكن بعبارات مثل «إن وُجدت». لا تقدّم ما صنعته الأداة على أنه من صنع إنسان، وراجع كل نتيجة قبل أن تنشرها.
```
- Facts: `VF-CL-12` («if any»), `VF-OA-03`, `VF-OA-05`. Details in each tool card.

---

## Spec notes

- **Words on screen** (instructional): 1.1 = 21 · 2.1 = 30 + markers · 3.1 = 22 · 4.1 = 17 + checklist · 4.2 = 15 + fields · 5.1 = 5 + two messages · 5.2 = 18 + checklist · 6.1 = 26.
- **Open question W3:** the delivery note includes a fixed line about AI help. Confirm the wording with the owner, because it appears in every learner's delivery.
