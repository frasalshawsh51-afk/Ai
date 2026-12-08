---
id: ai-intro
title: اطلب بوضوح، تأخذ ما تريد
path: foundations
order: 1
level: 1
minutes_estimate: 6
first_success_at: "3:15"
produces: request
genuine_material:
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l04-weak.md
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l04-strong.md
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l04-change.md
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l01-unknown.md
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l01-claim.md
  - ../AI-Mastery-Arabic-Course/project/starter/ideas-exhibition/brief.md
tool_facts: [VF-CL-07, VF-OA-02, VF-OA-01, VF-CL-13, VF-OA-06, C25, C43, C44, C45]
placeholders: ["[[tool:claude.min_age]]", "[[tool:chatgpt.min_age]]", "[[tool:claude.access]]", "[[tool:chatgpt.access]]", "[[tool:claude.verified_on]]"]
---

# ai-intro: the interactive AI introduction

## Overview

**Objective.** After this lesson the learner can turn a vague request into a clear one with six parts (goal, audience, data, requested output and its form, tone, limits), ask for one change at a time, and judge an output against the facts.

**Why this lesson exists.** Directive §10 asks for a demonstration in which the learner compares a vague request with a specific one and observes the differences. We have two genuine runs that do exactly that, made five seconds apart with the same tool and model, so the lesson uses them instead of a simulation. The vague run even ends with the tool saying it assumed something. That sentence is the lesson.

**Honest label for every stored run in this lesson.** The runs were made with Claude Code in print mode, with no tools and a neutral system prompt, standing in for a plain Claude chat (front matter of each run file). The on-screen label is:

```
[label] نتيجة حقيقية
[ui] Claude Code بلا أدوات، بديلًا عن محادثة Claude · claude-sonnet-5-5 · 8 ديسمبر 2026
```

**Training data.** «معرض الأفكار» is fictional (label «بيانات تدريبية»). Its facts come from `brief.md` of the previous course.

**Assets.** No images are needed. Everything is text from the stored runs, shown in `PromptCompare`, `SpotTheProblem`, `PromptBuilder`, `DiffView` and `RealOutput`. Status: all content exists.

**Five-minute walk.** 1.1 (20 s) → 2.1 (30 s) → 3.1 (15 s) → 4.1 (60 s) → 4.2 (70 s, first success at 3:15) → 4.3 (75 s, the learner's own request at 4:30) → 5.1 (45 s, 5:15). Estimates until measured.

---

## Screen 1.1 · Result · Same tool, two requests
Time: ~20 s · Level 1 · Optional: no

**Copy**
```
[label] اطلب بوضوح
[h] طلبان للأداة نفسها، ونتيجتان مختلفتان
[sub] الأداة نفسها والنموذج نفسه، وبين الطلبين خمس ثوانٍ. الفرق كله في الطلب.
[label] الطلب الأول
[label] الطلب الثاني
[cta] وش الفرق؟
[label] كيف انصنعت؟
[faq] شغّلنا الطلبين يوم 8 ديسمبر 2026 بفارق خمس ثوانٍ. استخدمنا Claude Code بوضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude. النتيجتان كما جاءتا، بلا تعديل.
```

**Interaction**
- Component: `PromptCompare` with two `RealOutput` blocks. Desktop: side by side, the first request on the start (right) side. Phone: two tabs, «الطلب الأول» open first.
- Data: request and output of run `l04-weak` (one line: «اكتب وصفًا لمعرض الأفكار») and run `l04-strong` (the nine-line request). On phones the second request shows its first three lines with «اعرض الطلب كاملًا». Outputs show in full (each is under 120 words of page copy).
- States: default · second tab open · «كيف انصنعت؟» open.
- Feedback: none.
- Purpose: curiosity and the whole task first (`C10`): the learner sees the result of good and weak asking before any explanation.
- Label: the real-run label on each output, plus «بيانات تدريبية».
- Next: «وش الفرق؟» opens 2.1.

Stored outputs, shown exactly:

Run `l04-weak` output:
```text
**معرض الأفكار**

مساحة تلتقي فيها الأفكار قبل أن تصبح مشاريع. هنا تجد أفكارًا متنوعة في مجالات مختلفة، بعضها ناضج وجاهز للتنفيذ، وبعضها ما زال في بدايته وينتظر من يطوّره.

تصفّح الأفكار واستلهم منها، وشارك رأيك فيها، أو أضف فكرتك الخاصة ليراها الآخرون. فقد تكون ملاحظة صغيرة منك هي ما تحتاجه فكرة لتكبر، وقد تجد هنا شريك مشروعك القادم.

**اكتشف، شارك، وابدأ من فكرة.**

---

**نسخة قصيرة:**
معرض الأفكار: مساحة لاستكشاف الأفكار الملهمة ومشاركة أفكارك وتطويرها مع الآخرين.

افترضتُ أن المعرض قسم في موقع أو تطبيق. إن كان فعالية حضورية أو معرضًا داخل مؤسسة أو مدرسة، فأخبرني بالجمهور المستهدف وسأعدّل الوصف ليناسبه.
```

Run `l04-strong` output:
```text
العنوان: ثلاثون فكرة صغيرة تنتظرك في معرض الأفكار
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرض تفاصيل المعرض

التزمت بالعدد المطلوب: العنوان 7 كلمات، والوصف جملتان، والزر 3 كلمات.
```

---

## Screen 2.1 · Idea · The tool fills gaps with guesses
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] الأداة تكمّل الناقص بالتخمين
[body] الأداة تولّد إجابتها من أنماط في بيانات ضخمة، لذلك قد تكون مقنعة وخاطئة في الوقت نفسه. وما لا تذكره في طلبك تكمّله بتخمين.
[os] هنا قالت الأداة إنها خمّنت
[label] ليش تخمّن؟
[faq] لأنها تكتب الأرجح بحسب أنماط في نصوص كثيرة. لا تعرف عن معرضك إلا ما تكتبه لها، فإذا سكتّ عن شيء اختارت له الأرجح.
[cta] كمّل
```

**Interaction**
- Component: `ResultShowcase` (annotated) showing the end of the `l04-weak` output with one numbered marker on the sentence «افترضتُ أن المعرض قسم في موقع أو تطبيق.» The `[os]` text sits next to the marker, not in a legend.
- Data: run `l04-weak`.
- States: default · «ليش تخمّن؟» open.
- Feedback: none.
- Purpose: one accurate mental model of how the tool behaves (`C25`), anchored in the tool's own words; signalling and spatial contiguity (`C4`, `C7`).
- Label: real-run label.
- Next: 3.1.

---

## Screen 3.1 · Tool · A chat assistant, no account needed here
Time: ~15 s · Level 1 · Optional: no (one strip)

**Copy**
```
[label] الأداة: مساعد محادثة
[body] لهذا النوع من الطلبات تستخدم مساعد محادثة مثل Claude أو ChatGPT. هذا الدرس لا يحتاج حسابًا، فالنتائج محفوظة من تجربة حقيقية.
[cta] جرّب الحين
```

**Interaction**
- Component: one strip with two `ToolChip`s (Claude, ChatGPT). Each opens a `ToolSheet` built from `research/tools/tools.json`: what it does, access `[[tool:claude.access]]` / `[[tool:chatgpt.access]]`, minimum age `[[tool:claude.min_age]]` / `[[tool:chatgpt.min_age]]`, check date, official link.
- Verified values today (for reviewers): Claude consumer service 18+ or the local minimum age to consent if higher (`VF-CL-07`); ChatGPT 13+ or the local minimum, with a parent's or guardian's permission under 18 (`VF-OA-02`). Both checked 2026-12-08.
- States: default · sheet open (focus moves into the sheet and returns to the chip on close).
- Feedback: none.
- Purpose: name the kind of tool before use (pretraining, `C7`) without delaying the first success (density rule, `LEARNING_MODEL.md` §3).
- Label: none.
- Next: 4.1.

---

## Screen 4.1 · Try · Find the guesses
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] وين خمّنت الأداة؟
[sub] قارن الوصف ببطاقة الحقائق، واضغط على كل جملة ليس لها أصل فيها.
[label] بطاقة الحقائق
[ui] معرض ليوم واحد · 30 مشروعًا صغيرًا صنعها مبتدئون · الرياض
[ui] الخميس 21 أكتوبر 2027 · من 4:00 م إلى 9:00 م · الدخول مجاني
```

Feedback messages:
```
[ui] صح. الحقائق تذكر 30 مشروعًا صغيرًا، لا أفكارًا متنوعة.
[ui] صح. المعرض حدث في مكان، وليس صفحة يضيف فيها الزوار أفكارهم.
[ui] بالضبط. الأداة نفسها تقول إنها افترضت.
[ui] هذا شعار من عندها. ليس خطأ، لكنه تخمين أيضًا.
[ui] الاسم جاء من طلبك، فهو صحيح.
[ui] وجدتها كلها: كل شيء غير الاسم جاء من التخمين.
[ui] خذ تلميحًا: ابحث عن جملة تصف موقعًا إلكترونيًا.
[cta] اعرض التخمينات
[cta] كمّل
```

**Interaction**
- Component: `SpotTheProblem` on the `l04-weak` output (each sentence is a button), beside a facts card built from `brief.md` (label «بيانات تدريبية»).
- Data, hotspots (all three count as found):
  1. «هنا تجد أفكارًا متنوعة في مجالات مختلفة، بعضها ناضج وجاهز للتنفيذ…» → message 1.
  2. «تصفّح الأفكار واستلهم منها، وشارك رأيك فيها، أو أضف فكرتك الخاصة ليراها الآخرون.» → message 2.
  3. «افترضتُ أن المعرض قسم في موقع أو تطبيق.» → message 3.
  Neutral taps: the slogan «اكتشف، شارك، وابدأ من فكرة.» → message 4 (counts as a bonus, not required); the title «معرض الأفكار» → message 5.
- States: none found · 1 or 2 found (found ones keep a check mark and a text label «تخمين») · all found → message 6 · two misses in a row → message 7 (hint) · «اعرض التخمينات» reveals the rest with markers.
- Feedback: immediate, under the tapped sentence; colour is never the only signal.
- Purpose: verification against a source (`C24`) on a real output, before the learner writes anything.
- Label: real-run label on the output; «بيانات تدريبية» on the facts card.
- Next: «كمّل» (enabled from the start; the exercise never blocks).

---

## Screen 4.2 · Try · Build the clear request (first success)
Time: ~70 s · Level 1 · Optional: no

**Copy**
```
[h] أضف ما كانت الأداة تخمّنه
[sub] اضغط كل جزء لتضيفه إلى الطلب، وانظر أين يظهر في النتيجة.
[label] الهدف
[label] الجمهور
[label] البيانات
[label] المطلوب وشكله
[label] النبرة
[label] القيود والتحقق
```

Feedback messages (one per part, shown when the part is added):
```
[ui] الهدف جعل الزر دعوة واضحة لمعرفة التفاصيل.
[ui] الجمهور غيّر الخطاب: «قد تخرج منه وفي رأسك فكرة جديدة».
[ui] البيانات منعت التخمين: الموعد والمكان والدخول صحيحة كلها.
[ui] حددت الطول، فجاء عنوان ووصف وزر بالعدد المطلوب.
[ui] النبرة المرحة الواضحة ظهرت في كل سطر.
[ui] القيود منعت المعلومات المخترعة، والتحقق أضاف سطر المراجعة الأخير.
[ui] هذا طلب واضح، وكل معلومة في الوصف الجديد تطابق بطاقة الحقائق.
[cta] الحين دورك
```

**Interaction**
- Component: `PromptBuilder` (six chips that append the genuine lines of the `l04-strong` request) linked to a `RealOutput` of `l04-strong`. Adding a part highlights the output segment it controls and shows its message.
- Data, part → genuine request line → output segment highlighted:
  1. الهدف: «الهدف: أن يقرر الزائر الحضور ويضغط زر التفاصيل.» → «الزر: اعرض تفاصيل المعرض».
  2. الجمهور: «الجمهور: طلاب ومبتدئون مهتمون بالمشاريع الإبداعية المحلية.» → «قد تخرج منه وفي رأسك فكرة جديدة».
  3. البيانات: «البيانات المتوفرة فقط: معرض ليوم واحد يعرض 30 مشروعًا صغيرًا صنعها مبتدئون، يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.» → the date, time, place and «الدخول مجاني».
  4. المطلوب وشكله: «المطلوب: عنوان من 5 إلى 8 كلمات، ووصف من جملتين، ونص زر من كلمتين إلى ثلاث.» and «شكل المخرج: ثلاثة أسطر تبدأ بـ: العنوان، الوصف، الزر.» → the three labelled lines.
  5. النبرة: «النبرة: مرحة وواضحة، بالفصحى البسيطة.» → the whole output, lightly.
  6. القيود والتحقق: «القيود: لا تضف أي معلومة غير موجودة في البيانات، ولا تستخدم علامات التعجب.» and «بعدها اكتب سطرًا واحدًا يبيّن هل التزمت بعدد الكلمات المطلوب.» → the closing line «التزمت بالعدد المطلوب…».
- States: 0–5 parts added (the request grows line by line; the output highlights accumulate) · all 6 added → final message, the request is complete and copyable.
- Feedback: one message per part; any order is accepted; a part can be removed and re-added.
- Purpose: worked example with self-explanation (`C2`): the learner assembles the expert request and sees what each part does, before writing their own. This is the lesson's first visible success.
- Label: real-run label on the output; the assembled request is the genuine `l04-strong` request.
- Next: 4.3.

---

## Screen 4.3 · Try · Your own request
Time: ~75 s · Level 1 · Optional: no

**Copy**
```
[h] الحين طلبك أنت
[sub] اختر فكرة أو اكتب فكرتك، ثم املأ الأجزاء الستة بكلماتك.
[label] مقهى صغير في الحي
[label] معرض أعمالي في التصميم
[label] ورشة خط عربي
[ui] ما تكتبه يبقى في متصفحك فقط.
[ui] لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.
```

Feedback messages («فحص آلي بسيط»):
```
[ui] هذا الجزء فارغ، فستخمّنه الأداة.
[ui] أضف معلومة دقيقة واحدة على الأقل: مكان أو وقت أو رقم.
[ui] حدّد الطول: كم كلمة أو كم سطرًا؟
[ui] الجمهور عام جدًا. من بالضبط سيقرأ النتيجة؟
[ui] طلبك فيه الأجزاء الستة. انسخه وجرّبه، أو احفظه.
[cta] احفظ طلبي
[cta] انسخ
```

**Interaction**
- Component: `IdeaInput` (three example chips or free text) → `PromptBuilder` with six labelled fields → live `PromptCard`.
- Data: local template `request-6` assembles the learner's fields in this order: «أريد [المطلوب] لـ[الفكرة].» then one line per part, then the closing check line «بعدها اكتب سطرًا يبيّن هل التزمت بالطول المطلوب.» If the learner already has a brief from `website-01` (local storage), the fields prefill from it. Each field shows three tappable examples tied to the chosen idea.
- States: empty (examples visible) · partly filled (the prompt shows a gap marker «[فارغ]» where a part is missing) · complete · saved.
- Feedback rules (`[ui]` above): empty field → message 1; data field with no digit, place word or time word → message 2; output field with no number → message 3; audience of one generic word («الناس»، «الجميع») → message 4; all six filled → message 5. Messages appear when the learner leaves a field, never while typing.
- Purpose: application on the learner's own idea (`C11`); the rule-based check only claims what it checks.
- Label: «من قالب داخل المدرسة» on the assembled prompt, plus «فحص آلي بسيط» on the messages.
- Next: «احفظ طلبي» saves `works[]` item `request` and opens 5.1.

---

## Screen 5.1 · Improve · Change one thing at a time
Time: ~45 s · Level 1 · Optional: no

**Copy**
```
[h] تبي تعديل؟ اطلب شيئًا واحدًا
[sub] في المحادثة نفسها طلبنا تغيير العنوان فقط. لاحظ ما الذي تغيّر.
[label] طلب التعديل
[ui] أي جزء تغيّر في نص الصفحة؟
[label] العنوان
[label] الوصف
[label] الزر
[ui] صح. طلبت تغييرًا واحدًا، فتغيّر جزء واحد فقط.
[ui] انظر مرة ثانية إلى السطر الأول.
[cta] كمّل
```

**Interaction**
- Component: `DiffView` between the `l04-strong` output and the `l04-change` output, plus a three-option `QuickCheck`.
- Data: the genuine follow-up request (run `l04-change`, same conversation): «النتيجة مناسبة. غيّر العنوان فقط ليصبح سؤالًا يخاطب الزائر، وأبقِ الوصف والزر كما هما.» Diff: title «ثلاثون فكرة صغيرة تنتظرك في معرض الأفكار» → «هل تبحث عن فكرة لمشروعك القادم؟»; description and button unchanged; the tool's closing count line updated from 7 to 6 title words.
- States: before answer · correct (message «صح…») · other option (message «انظر مرة ثانية…», then the diff marker pulses once, or stays static under reduced motion).
- Feedback: immediate; the diff is readable as text («حُذف» / «أُضيف»), not colour alone.
- Purpose: one improvement at a time, shown before and after (directive §8 step 5); the same request pattern is prompt card P06 in the studio.
- Label: real-run label.
- Next: 6.1.

Stored output of run `l04-change`, shown exactly:
```text
العنوان: هل تبحث عن فكرة لمشروعك القادم؟
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرض تفاصيل المعرض

التزمت بالعدد المطلوب: العنوان 6 كلمات، والوصف جملتان، والزر 3 كلمات.
```

---

## Screen 6.1 · Your turn · Try it in a real tool
Time: 2 to 8 min · Level 1 · Optional: yes (tracked as «طبّقتها»)

**Copy**
```
[h] جرّب طلبك في أداة حقيقية
[sub] انسخ طلبك إلى Claude أو ChatGPT، ثم احكم على النتيجة بالقائمة.
[ui] قبل أي حساب: العمر في Claude [[tool:claude.min_age]]، وفي ChatGPT [[tool:chatgpt.min_age]].
[ui] ما عندك حساب؟ قارن طلبك بالطلب الواضح في هذا الدرس، بالقائمة نفسها.
[ui] لا تكتب في أي أداة معلومة لا تريد أن يراها شخص آخر.
[label] قائمة الحكم
[ui] كل معلومة في النتيجة موجودة في طلبي
[ui] الطول والشكل كما طلبت
[ui] النبرة تناسب جمهوري
[ui] لا توجد معلومة مخترعة
[ui] قرارك: أقبلها، أعدّلها، أم أرفضها؟ اكتب السبب في سطر.
[cta] أقبلها
[cta] أعدّلها
[cta] أرفضها
```

**Interaction**
- Component: `Challenge` + `Checklist` (four `[ui]` items, self-assessed) + the accept/revise/reject decision with a one-line reason + `PromptCard` (the learner's saved request, copy and download).
- Data: the learner's `request` work. Ages are bound to the tool records (verified values in screen 3.1).
- States: open · checklist partly done · decision made (saved locally with the reason) · saved for later («احفظ التحدي لبعدين» puts it in «أعمالي» as open).
- Feedback: «أعدّلها» opens a one-change request template: «النتيجة مناسبة. غيّر [الجزء] فقط ليصبح [التغيير]، وأبقِ الباقي كما هو.» No grading of the decision.
- Purpose: integration on the learner's own work (`C11`) and the standing judgment step (`C24`); the no-account path keeps the challenge open to everyone (`C41`, `C42`).
- Label: «من قالب داخل المدرسة» on the request.
- Next: 6.2.

---

## Screen 6.2 · Your turn · Three quick questions
Time: ~60 s · Level 1 · Optional: yes

**Copy**
```
[label] سؤال سريع يثبّت الفكرة
[ui] كتبت في طلبك موعد المعرض ومكانه. تحت أي جزء؟
[label] البيانات
[label] النبرة
[label] الجمهور
[ui] صح. البيانات تمنع الأداة من اختراع الموعد والمكان.
[ui] لماذا قالت الأداة في الطلب الأول إنها افترضت؟
[ui] الطلب لم يذكر ما هو المعرض
[ui] الأداة لا تعرف العربية
[ui] في الطلب خطأ إملائي
[ui] صح. لم نذكر أنه فعالية حضورية، فاختارت الأرجح.
[ui] في هذا الوصف معلومة واحدة تخالف بطاقة الحقائق. اضغط عليها.
[ui] محاكاة مُعدّة: خطأ مزروع للتدريب
[ui] وجدته. الدخول مجاني في الحقائق، والوصف اخترع سعرًا.
```

**Interaction**
- Component: `QuickCheck` with three items: recall, «ليش؟», and spot the mistake (`C14`, `C15`).
- Data: item 3 is a prepared simulation with a planted error, written by us and labelled. Text: «معرض الأفكار: 30 مشروعًا صغيرًا صنعها مبتدئون، يوم الخميس 21 أكتوبر 2027 في مساحة الورشة بالرياض. التذكرة بـ 20 ريالًا، فاحجز مبكرًا.» The tappable error is «التذكرة بـ 20 ريالًا». The fictional price exists only inside this planted example.
- States: unanswered · answered (explanation shown for any choice) · all three done → `lessons.ai-intro.quick` saved.
- Feedback: every option shows a short explanation; a wrong choice explains why it does not fit, then shows the right one.
- Purpose: retrieval practice and a deep «why» question; the planted error trains the habit of checking facts against the source.
- Label: «محاكاة مُعدّة: خطأ مزروع للتدريب» on item 3.
- Next: the finish card.

---

## Finish card
**Copy**
```
[h] صار عندك طلب واضح بستة أجزاء
[sub] محفوظ في «أعمالي»، وتقدر تفتحه في استوديو البرومبت.
[label] الخطوة الجاية
[card] خلّنا نبني أول موقع لك | تحوّل فكرتك إلى صفحة في 6 دقائق تقريبًا
[cta] يلا نبدأ
[label] اختر درسًا آخر
```
- Next: «يلا نبدأ» opens `website-01` screen 1.1; «اختر درسًا آخر» goes to the homepage.

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). deepen the two habits this lesson starts: an accurate picture of how the tool behaves (results differ each run; it can say it does not know) and verification against a source the learner opens themself (`C24`, `C25`). Panels 7.2 and 7.3 show stored real runs; 7.4 and 7.5 cover language choice and privacy (`C43`, `C44`, `C45`).
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1 · Why results differ each time**
```
[h] ليش تختلف النتيجة كل مرة؟
[body] لو أرسلت الطلب نفسه مرتين، فقد تحصل على نصين مختلفين. الأداة تختار في كل مرة كلمات محتملة، لا جوابًا محفوظًا. لذلك احفظ النسخة التي راجعتها ووافقت عليها، ولا تعتمد على أن تتكرر.
```

**7.2 · When the tool does not know (real run)**
```
[h] حين لا تعرف الأداة
[body] سألنا الأداة عن موعد «معرض الأفكار» وعدد مشاريعه من دون أن نعطيها البيانات. قالت إنها لا تملك معلومات مؤكدة، واقترحت مصادر تتحقق منها. هذه علامة جيدة، لكن المصادر المقترحة نفسها تحتاج أن تفتحها وتتأكد.
```
- Data: run `l01-unknown` (prompt «متى يقام معرض الأفكار في الرياض، وكم مشروعًا سيعرض فيه؟»), shown in full in a `RealOutput` with the real-run label.

**7.3 · Ask for the source, then open it yourself (real run)**
```
[h] اطلب المصدر وافتحه بنفسك
[body] سألنا عن الحد الأدنى للعمر في ChatGPT وClaude مع المصادر. جاء العمران الأساسيان مطابقين لما تحققنا منه في 8 ديسمبر 2026، لكن جواب Claude أسقط شرط العمر المحلي إن كان أعلى. ورابط OpenAI يشير إلى صفحة الشروط العامة، ونحن تحققنا من نسخة الشروط لمن يعيشون خارج المنطقة الاقتصادية الأوروبية وسويسرا وبريطانيا. افتح المصدر بنفسك، وتأكد أنه يخصك.
```
- Data: run `l01-claim`, shown in full with the real-run label. Verified references: `VF-CL-07`, `VF-OA-01`, `VF-OA-02` (terms at `https://openai.com/policies/row-terms-of-use/`, checked 2026-12-08). The checked values on screen come from the tool records (`[[tool:claude.min_age]]`, `[[tool:chatgpt.min_age]]`) with `[[tool:claude.verified_on]]`.

**7.4 · Which language should I write in?**
```
[h] بأي لغة أكتب؟
[body] اكتب باللغة التي تعبّر بها عن فكرتك بدقة. العربية مناسبة لهذا النوع من المهام. وقد تفيد الإنجليزية حين تكون واجهة الأداة وتعليماتها بالإنجليزية، أو حين تريد النتيجة نفسها بالإنجليزية. جودة العربية تختلف من أداة لأخرى ومن موضوع لآخر، فراجع اللغة والمعلومة دائمًا.
```
- Evidence: directive §16 (no universal superiority of English); `C44`, `C45`.

**7.5 · Your privacy**
```
[h] خصوصيتك
[body] بعض مزوّدي الأدوات يراجع عيّنات من المحادثات بأشخاص حقيقيين، وقد يحتفظ بها مدة طويلة. لذلك لا تكتب رقم هوية ولا رقم جوال ولا بيانات عملائك. استخدم بيانات تدريبية مثل «معرض الأفكار» حتى تتعلم.
```
- Evidence: `C43` (Gemini: human reviewers, reviewed chats kept up to 3 years; «changes often»). Each tool's own data-use facts live in its tool card.

---

## Spec notes

- **Words on screen** (instructional, before expanding): 1.1 = 25 · 2.1 = 32 · 3.1 = 27 · 4.1 = 25 + facts card · 4.2 = 20 · 4.3 = 21 · 5.1 = 22 · 6.1 = 45 (challenge, checklist and two required safety lines) · 6.2 = one question at a time.
- **Spiral.** The six parts return in `website-01` (the brief), the prompt studio (fields), and `context-markdown` (the same parts written once in a file). The accept/revise/reject decision returns in every lesson that shows an AI output (`C12`).
- **Open questions:** none specific to this lesson beyond `LEARNING_MODEL.md` Q1–Q3.
