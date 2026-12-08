---
id: website-03
title: حسّنها للجوال، مشكلة وحدة كل مرة
path: website
order: 3
level: 1
minutes_estimate: 10
first_success_at: "2:30"
produces: review-sheet, fix-request
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-10/ (review-sheet.txt, page-v1/, page-v2/, replies 1–5, diffs/, test-results.txt, check-widths.html)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/ (v1/v2 screenshots at 390 and 1280, after-click shots, test-v1.json, test-v2.json, diffs, README.md)
  - ../AI-Mastery-Arabic-Course/prompts/cards/P16.md, P17.md
tool_facts: [VF-CC-15, VF-CC-20]
placeholders: []
---

# website-03: improve it for phones, one problem at a time

## Overview

**Objective.** The learner checks a page at 390 and 1280 px by eye, finds a real problem, asks the agent for checkable mobile and RTL criteria, asks for a diagnosis before any fix, approves one small change, and checks again in a second browser.

**Why this lesson exists.** Directive §12 steps 10–13: review the visual design, improve the mobile experience, test functionality, refine. Directive §8 step 5: one important improvement at a time, with before and after. The previous course produced exactly this sequence with a real agent, so every reply, diff and test result in this lesson is genuine.

**What is real.**
- The pages: version 1 (run 1) and version 2 (after runs 2–4), built and edited by Claude Code 2.1.337 with claude-sonnet-5-5 on 8 December 2026. Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026».
- The replies and diffs of runs 2 (P16), 3a/3b (P17 diagnose and approve) and 4a/4b (the Safari follow-up). The agent had file tools only; it said every time that it could not see the page.
- The screenshots and the 35/41 → 41/41 results come from our own automated test of those pages in Chromium (390 and 1280) and WebKit (390) on the same day. Label: «لقطة من اختبارنا الآلي · 8 ديسمبر 2026».
- The human step in run 4: the producer ran the agent's suggested check in WebKit and got `true` before approving (`website-runs/README.md`).

**Assets.** All exist. The live pages `page-v1/` and `page-v2/` can be embedded; the after-click screenshots are the fallback for browsers where the focus behaviour differs.

**Five-minute walk.** 1.1 (15 s) → 2.1 (30 s) → 3.1 (15 s) → 4.1 (90 s, first success at 2:30 when the learner finds the frame) → 4.2 (75 s, 3:45) → 5.1 (60 s, 4:45) → 5.2 (75 s, 6:00).

---

## Screen 1.1 · Result · The same page after two small fixes
Time: ~15 s · Level 1 · Optional: no

**Copy**
```
[h] نفس الصفحة بعد إصلاحين صغيرين
[sub] فحصنا أول نسخة فوجدنا مشكلتين، وطلبنا إصلاح كل واحدة وحدها. اسحب لترى الفرق بعد الضغط على الزر.
[label] قبل
[label] بعد
[os] نجحت في 35 فحصًا من 41
[os] نجحت في 41 فحصًا من 41
[cta] كيف وصلنا لها؟
```

**Interaction**
- Component: `BeforeAfter` slider (toggle on phones) between `v1-390-after-click.png` and `v2-390-after-click.png` (1280 versions on desktop), with the test totals as `[os]` labels on each side.
- Data: `test-v1.json` (35 of 41), `test-v2.json` (41 of 41).
- States: slider at start, middle, end · keyboard: arrow keys move the slider.
- Feedback: none.
- Purpose: a before and after the learner will reproduce step by step (`C10`).
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» on the pages; «لقطة من اختبارنا الآلي · 8 ديسمبر 2026» on the screenshots.
- Next: 2.1.

---

## Screen 2.1 · Idea · Check, describe, diagnose, approve one change
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] افحص بعينك، ثم اطلب تعديلًا واحدًا
[body] الوكيل يكتب الكود، لكنه قد لا يرى الصفحة كما يراها زائرك. افحصها أنت، وصف ما تراه، واطلب الشرح قبل الإصلاح.
[os] افحص بعينك
[os] صف ما تراه
[os] اطلب التشخيص أولًا
[os] وافق على تعديل واحد
[os] افحص من جديد
[cta] كمّل
```

**Interaction**
- Component: `Diagram` as a five-node loop; tapping a node shows where it happens in this lesson (4.1, 4.2, 5.1, 5.1, 5.2).
- Data: none.
- States: default · node focused.
- Feedback: none.
- Purpose: one procedure for every later fix; it mirrors the real sequence of runs 2–4.
- Label: none.
- Next: 3.1.

---

## Screen 3.1 · Tool · Your agent, plus the width checker
Time: ~15 s · Level 1 · Optional: no (one strip)

**Copy**
```
[label] الوكيل وفاحص العرض
[body] تستخدم الوكيل نفسه من الدرس السابق، ولا تحتاج حسابًا جديدًا. فاحص العرض في المدرسة يعرض الصفحة بعرض جوال وعرض كمبيوتر جنبًا إلى جنب.
[cta] افحص الحين
```

**Interaction**
- Component: one strip; the `ToolChip` shows the learner's saved path (`toolPath.website`); a second chip opens the width checker (`DeviceSwitch` with 390 and 1280 side by side on desktop, a toggle on phones), modelled on `lesson-10/check-widths.html`.
- Purpose: name the checking tool before use; no new account.
- Label: none.
- Next: 4.1.

---

## Screen 4.1 · Try · Check it by eye (first success)
Time: ~90 s · Level 1 · Optional: no

**Copy**
```
[h] افحص أول نسخة بخمسة أسئلة
[sub] أجب بنعم أو لا عند كل عرض. إذا قلت لا، فاكتب ما تراه، لا السبب.
[ui] هل تظهر في أول شاشة: الاسم والموعد والمكان والزر؟
[ui] هل يخلو العرض من تمرير أفقي ومن نص مقطوع؟
[ui] اضغط الزر بالفأرة. هل يبدو كل شيء سليمًا بعده؟
[ui] اضغط Tab حتى الزر. هل يظهر حوله إطار واضح؟
[ui] هل تقرأ كل فقرة على الجوال بلا تكبير؟
[ui] وجدت مشكلة حقيقية فاتت الوكيل: إطار داكن حول قسم التفاصيل.
[ui] انظر جيدًا إلى قسم التفاصيل بعد الضغط.
[ui] فحصنا الآلي وجد هنا شيئًا لا تراه العين بسهولة: خط التذييل 15.2 بكسل.
[cta] كمّل
```

**Interaction**
- Component: `DeviceSwitch` with the live `page-v1/` + five yes/no questions (`Checklist` with a short text field after each «لا»).
- Data: questions condensed from `lesson-10/review-sheet.txt`. Known truths for feedback: Q3 is «لا» at both widths (dark frame around the whole details section after a mouse click, `v1-*-after-click.png`); Q5 looks fine to most eyes, while the automated test failed the footer paragraph at 15.2 px (`test-v1.json`).
- States: unanswered · answered. Q3 «لا» → message 6 (first success). Q3 «نعم» → message 7 and a marker on the section. After Q5, whatever the answer → message 8, showing that the tool checked what the eye missed.
- Feedback: immediate after each answer.
- Purpose: the learner finds a real defect the agent did not see; review by eye and automated tests complement each other (directive §12 steps 10 and 12; `C24`).
- Label: real-result label on the page; «لقطة من اختبارنا الآلي» on the evidence for message 8.
- Next: 4.2.

---

## Screen 4.2 · Try · Ask for checkable mobile criteria
Time: ~75 s · Level 1 · Optional: no

**Copy**
```
[h] اطلب معايير يقدر الوكيل يفحصها
[sub] اختر النقاط التي تدخل في طلبك للجوال والعربية. النقطة الجيدة لها جواب نعم أو لا.
[ui] عنصر html فيه lang="ar" وdir="rtl"
[ui] لا يظهر شريط تمرير أفقي عند 390 بكسل
[ui] نص الفقرات 16 بكسل على الأقل، والزر 44 بكسل
[ui] الأوقات مثل «4:00 م» تظهر بترتيبها الصحيح
[ui] خلّ الصفحة أحلى على الجوال
[ui] رتّبها بشكل احترافي
[ui] صح. هذه نقطة لها مقياس، فيقدر الوكيل يفحصها ويخبرك بالنتيجة.
[ui] هذه رغبة بلا مقياس. وش اللي يخليها «أحلى»؟ حوّلها إلى رقم أو شرط.
[ui] طلبك جاهز. شوف كيف ردّ الوكيل على طلب مثله.
[cta] اعرض ردّ الوكيل
```

**Interaction**
- Component: `ChoiceCards` (multi-select, six cards: four checkable criteria from P16, two vague wishes), assembling a `PromptCard` from template `mobile-check-1` (the structure of P16).
- Then: `RealOutput` of run `w10-p16`: the agent's six-row table (point, found, changed, result), its note that it fixed one thing only, and `DiffView` of `diffs/1-p16.diff` (`font-size: 0.95rem` → `1rem`).
- Data: P16 prompt and reply from `lesson-10/1-p16-reply.txt`; diff from `lesson-10/diffs/1-p16.diff`.
- States: none chosen · checkable chosen (message 7) · vague chosen (message 8, the card flips to show a checkable rewrite) · at least three checkable chosen (message 9, «اعرض ردّ الوكيل» enabled).
- Feedback: immediate per card.
- Purpose: directive §12 step 11, the mobile experience; checkable criteria produce checkable answers. The real reply shows the agent changed one line only, because only one point failed.
- Label: «من قالب داخل المدرسة» on the learner's assembled request; real-run label on the reply and diff.
- Next: 5.1.

---

## Screen 5.1 · Improve · Ask for the diagnosis before the fix
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] اطلب الشرح قبل الإصلاح
[sub] وصفنا للوكيل الإطار الذي رأيته، وطلبنا ألا يعدّل شيئًا قبل أن يشرح.
[ui] هل عدّل الوكيل أي ملف في هذا الرد؟
[label] نعم
[label] لا
[ui] صح. شرح السبب والسطر وأصغر تعديل، ثم انتظر موافقتنا.
[ui] اقرأ آخر سطر في ردّه: «الملفات التي تغيّرت: لا شيء».
[ui] بعد موافقتنا غيّر سطرًا واحدًا فقط. هذا هو الفرق.
[cta] كمّل
```

**Interaction**
- Component: `RealOutput` (excerpt of run `w10-p17-diagnose`: the element, the file and line, the smallest change, «لم أعدّل أي ملف») + a two-option `QuickCheck` + `DiffView` of the approval run (`.section:focus` → `.section:focus-visible`).
- Data: prompt and reply from `lesson-10/2-p17-diagnose-reply.txt`; approval message and reply from `3-p17-approve-reply.txt` («فتحت الصفحة في المتصفح وضغطت الزر بالفأرة، وظهر الإطار فعلًا. موافق، طبّق هذا السطر وحده.»); diff `lesson-10/diffs/2-p17.diff`.
- States: before answer · «لا» (message 4) · «نعم» (message 5) · diff shown (message 6).
- Feedback: immediate.
- Purpose: one improvement at a time, approved after reading; in Manual mode the learner's approval is the real gate (`VF-CC-15`, `VF-CC-20`).
- Label: real-run label on replies and diff.
- Next: 5.2.

The learner's own description (optional inside 5.1, «اكتب وصفك أنت»): `PromptBuilder` with three fields from P17. Feedback («فحص آلي بسيط»):
```
[label] ما تراه
[label] متى وأين
[label] المتوقع
[ui] صف ما تراه بعينك: لون، إطار، نص، مكان.
[ui] اذكر متى يظهر: بعد أي ضغطة، وعند أي عرض؟
[ui] اكتب المتوقع، فيعرف الوكيل متى ينتهي.
```

---

## Screen 5.2 · Improve · Check again, in another browser
Time: ~75 s · Level 1 · Optional: no

**Copy**
```
[h] افحص من جديد، وفي متصفح آخر
[sub] بعد الإصلاح اختفى الإطار في Chrome، وبقي في Safari على الجوال. ماذا تفعل قبل أن توافق على الإصلاح الثاني؟
[ui] أوافق فورًا، فالوكيل يعرف
[ui] أنفّذ أمر التحقق الذي اقترحه أولًا
[ui] أطلب منه تغيير التصميم كله
[ui] صح. اقترح الوكيل أمرًا يثبت السبب، وجاءت النتيجة true، فوافقنا.
[ui] الوكيل نفسه قال إنه لم يرَ المشكلة. تحقق قبل أن توافق.
[ui] تعديل واحد صغير يكفي. التغيير الكبير يفتح مشكلات جديدة.
[ui] انتبه للمقابل الذي ذكره: لن يظهر إطار على القسم مع Enter، ويبقى إطار الزر.
[cta] شفت الفرق
```

**Interaction**
- Component: three-option `QuickCheck` → `RealOutput` (excerpt of run `w10-safari-diagnose`: likely cause, the four-line change, the verification command, the trade-off) → `DiffView` of `lesson-10/diffs/3-p17-safari.diff` → `BeforeAfter` after-click v1 and v2 with the 41/41 label.
- Data: `4-safari-diagnose-reply.txt`, `5-safari-approve-reply.txt` (approval: «نفذت الفحص في Safari بعد الضغط على الزر، وكانت النتيجة true. موافق، طبّق هذا التعديل وحده.»), the verification command shown left-to-right: `document.querySelector('#details').matches(':focus-visible')`.
- States: before answer · option 2 (message 4) · option 1 (message 5) · option 3 (message 6) · after the diff (message 7).
- Feedback: immediate; every option explains itself.
- Purpose: test functionality across browsers (directive §12 step 12) and judge a fix by its trade-off; the agent named the trade-off itself, which the learner should look for in every reply.
- Label: real-run label on replies and diff; «لقطة من اختبارنا الآلي» on the screenshots.
- Next: 6.1.

---

## Screen 6.1 · Your turn · Check your own page and request one fix
Time: 5–10 min · Level 1 · Optional: yes

**Copy**
```
[h] دورك: افحص صفحتك واطلب إصلاحًا واحدًا
[sub] افتح صفحتك في فاحص العرض، وأجب عن الأسئلة الخمسة. اختر مشكلة واحدة، واكتب لها طلب تشخيص.
[ui] وجدت مشكلة وكتبت ما أراه وعند أي عرض
[ui] طلبت الشرح قبل أي تعديل
[ui] وافقت على تعديل واحد بعد قراءته
[ui] فحصت من جديد عند 390 و1280
[ui] فحصت في متصفح ثانٍ إن استطعت
[cta] سجّلت إجاباتي
```

**Interaction**
- Component: `Challenge` + `Checklist` + `PromptCard` (template `diagnose-1`, the structure of P17 with the learner's three fields).
- Data: path B learners use `page-v1/` and compare their answers with `test-results.txt` afterwards.
- States: open · partly done · done · saved for later.
- Feedback: none graded; a link «قارن بنتيجة فحصنا الآلي» for path B.
- Purpose: integration on the learner's own page (`C11`).
- Label: «من قالب داخل المدرسة» on the request.
- Next: finish card.

Template `diagnose-1` (the genuine P17 structure, blanks from the learner):
```text
اعمل داخل مجلد `{folder}` فقط.
في الصفحة مشكلة بصرية واحدة: {what_i_see}، {when_where}.
المتوقع: {expected}.
لا تعدّل أي ملف قبل أن تشرح لي: العنصر الذي يسبب المشكلة، والملف والسطر المسؤولين، وأصغر تعديل يصلحها.
إن لم تستطع إظهار المشكلة، فقل ذلك ولا تعدّل شيئًا.
بعد موافقتي، طبّق هذا التعديل وحده، ثم افحص الصفحة عند 390 و1280 بكسل.
اذكر الملفات التي تغيّرت، وما تعذّر فحصه.
```

**Finish card**
```
[h] صرت تفحص وتطلب الإصلاح بنفسك
[label] الخطوة الجاية
[card] جهّزها للتسليم | مراجعة أخيرة، وملف تسليم يفهمه غيرك
[cta] يلا نسلّمها
```

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). explain the technical reasons behind the two real fixes (focus-visible, logical properties), the Arabic numbers-and-times issue the agent raised, how to read a diff, and why checking by eye and automated tests complement each other.
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1**
```
[h] ليش focus-visible وليس focus؟
[body] من يتنقل بلوحة المفاتيح يحتاج إطارًا يبيّن مكانه في الصفحة. ومن يضغط بالفأرة لا يحتاجه، وقد يراه خطأ. لذلك تُظهر المتصفحات إطار focus-visible حين تقدّر أن المستخدم يحتاجه. وتقديرها يختلف أحيانًا، كما رأيت في Safari.
```

**7.2**
```
[h] اليمين واليسار في الصفحات العربية
[body] في الصفحة العربية لا نكتب «يسار» و«يمين» في التنسيق. نكتب «بداية» و«نهاية»، مثل margin-inline-start وtext-align: start. هكذا تنقلب الصفحة وحدها مع اتجاه اللغة.
```

**7.3**
```
[h] الأوقات والأرقام داخل الجملة العربية
[body] الرقم والإنجليزي يُكتبان من اليسار إلى اليمين داخل السطر العربي. لذلك قد تنزل «م» وحدها إلى سطر جديد بعد «4:00» على الجوال. اقترح الوكيل لفّ الوقت بعنصر يمنع الانقسام إن ظهرت المشكلة.
```
- Source: run `w10-p16` («إن حدث ذلك، فالحل أن نلف الوقت بعنصر span يمنع الانقسام»); `C35`, `C40`.

**7.4**
```
[h] كيف تقرأ الفرق بين نسختين؟
[body] في ملف الفرق، السطر الذي يبدأ بعلامة الناقص حُذف، والذي يبدأ بعلامة الزائد أُضيف. قارن كل سطر بما قاله الوكيل في ردّه. إذا تغيّر شيء لم يذكره، فاسأله عنه قبل أن تكمل.
```
- Source: `lesson-10/README.md` step 4.

**7.5**
```
[h] عينك والفحص الآلي يكمّل بعضهما
[body] فحصنا الآلي وجد خط التذييل الصغير، وأنت رأيت الإطار بعد الضغط. لا يغني أحدهما عن الآخر. وما زال هناك ما لم يُفحص: قارئ شاشة حقيقي، وجوال حقيقي، ومتصفح Firefox.
```
- Source: «ما لم يُفحص» in `website-runs/README.md`.

---

## Spec notes

- **Words on screen** (instructional): 1.1 = 25 · 2.1 = 26 + loop labels · 3.1 = 29 · 4.1 = 19 + questions · 4.2 = 19 + cards · 5.1 = 17 + excerpt · 5.2 = 24 + options · 6.1 = 22 + checklist.
- **Browser note for the build:** the after-click frame in `page-v1/` depends on the browser's focus behaviour; if the live embed does not reproduce it, show the screenshots with the test label.
