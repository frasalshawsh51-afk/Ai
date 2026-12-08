---
id: context-markdown
title: ملف يعرّف الوكيل بمشروعك
path: context
order: 1
level: 2
minutes_estimate: 8
first_success_at: "2:25"
produces: agents-md, project-files
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/starter/ideas-exhibition/ (AGENTS.md, CLAUDE.md, brief.md, copy.txt)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/transcripts/run1-p15-build.md (tool calls of run 1)
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-09/1-build-reply.txt (run w09-build)
  - ../AI-Mastery-Arabic-Course/project/complete/website-v1/index.html (no «ملاحظة:» lines)
  - ../AI-Mastery-Arabic-Course/manuscript/demo-runs/l04-weak.md (a chat run without context)
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-10/1-p16-reply.txt (a checkable rule)
tool_facts: [VF-CC-08, VF-CC-25, VF-CC-26, VF-CX-25, VF-CX-26, VF-OC-17, INSTRUCTION_FILES.md §0–§2]
placeholders: ["[[tool:claude-code.instruction_files]]", "[[tool:openai-codex.instruction_files]]", "[[tool:claude.instruction_files]]", "[[tool:chatgpt.instruction_files]]"]
templates: learning/lessons/templates/context/ (README.md, AGENTS.md, CLAUDE.md, PROJECT_BRIEF.md, DESIGN_SYSTEM.md)
---

# context-markdown: one file that introduces your project to the agent

## Overview

**Objective.** The learner understands why they keep re-explaining their project, writes a first Markdown instruction file with a live preview, sees the difference project rules make, turns a vague rule into a checkable one, and leaves with templates for `AGENTS.md`, `CLAUDE.md`, `PROJECT_BRIEF.md`, `DESIGN_SYSTEM.md` and `README.md`.

**Why this lesson exists.** Directive §13 calls this a critical differentiator and gives the opening question verbatim. The owner's sequence puts it after the first success: «بعد نجاحه نعلّمه تدريجيًا ملفات Markdown، وقواعد المشروع، وإدارة السياق» (`docs/OWNER_VISION_AR.md`). It is a Level 2 lesson that still gives a visible result in under three minutes.

**What the genuine run shows (verified by reading the transcript of run 1).**
1. The build prompt P15 did not mention `AGENTS.md`; it listed `brief.md`, `copy.txt` and `images/alt.txt`.
2. The folder contained `CLAUDE.md` with one sentence asking, in words, to read `AGENTS.md` before any change. Claude Code reads `CLAUDE.md` at the start of every session (`VF-CC-25`). The official docs say such a sentence does not load `AGENTS.md`; Claude sees it only if it decides to open it (`research/tools/INSTRUCTION_FILES.md` §0, verified 2026-12-08). In this run it did open it.
3. After listing the folder, the first file the agent read was `AGENTS.md`.
4. It followed two rules that exist only in `AGENTS.md`: it used no external libraries or fonts (it searched its own files for external links and reported «لا مكتبات ولا خطوط ولا روابط خارجية»), and it kept the «ملاحظة:» lines of `copy.txt` out of the page (the generated `index.html` contains none).
5. The run had file tools only, in `acceptEdits` mode, with no terminal, browser or internet.

We state these facts and no more; we do not claim which file caused which behaviour beyond what the transcript shows. Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026».

**What is simulated.** There is no genuine coding-agent run without project files. The «without» side of screen 4.2 is a prepared simulation, labelled «محاكاة مُعدّة», with a production protocol to replace it (end of this file).

**Five-minute walk.** 1.1 (20 s) → 2.1 (40 s) → 3.1 (15 s) → 4.1 (70 s, first success at 2:25: the learner's own Markdown rendered) → 4.2 (60 s, 3:25) → 5.1 (50 s, 4:15) → 5.2 (50 s, 5:05).

---

## Screen 1.1 · Result · Rules written once, followed by the agent
Time: ~20 s · Level 2 · Optional: no

**Copy**
```
[label] قواعد المشروع
[h] قواعد كتبناها مرة، فاتبعها الوكيل
[sub] طلبنا لم يذكر ملف القواعد. لكن الوكيل فتحه أولًا، واتبع قاعدتين لا توجدان إلا فيه.
[os] أول ملف قرأه
[os] قاعدة: لا خطوط من الإنترنت
[os] قاعدة: أسطر الملاحظة ليست للصفحة
[label] كيف عرف؟
[faq] في المجلد ملف CLAUDE.md يقرؤه Claude Code في بداية كل جلسة، وفيه جملة تطلب قراءة AGENTS.md قبل أي تعديل. ففتحه الوكيل قبل أن يكتب شيئًا.
[cta] كمّل
```

**Interaction**
- Component: `FileTree` of the training folder with `AGENTS.md` marked «أول ملف قرأه», beside a `RealOutput` excerpt of the agent's reply («لا مكتبات ولا خطوط ولا روابط خارجية») and a small list of its tool calls in order (search the folder, read `AGENTS.md`, `brief.md`, `copy.txt`, `alt.txt`, the image; write `index.html`, `styles.css`; search for external links; write `REPORT.md`).
- Data: `run1-p15-build.md` (tool calls), `lesson-09/1-build-reply.txt` (reply), `ideas-exhibition/AGENTS.md`.
- States: default · a rule marker focused (it highlights the matching line in `AGENTS.md` and the matching evidence).
- Feedback: none.
- Purpose: show the payoff of project files with real evidence before any explanation (`C10`).
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026», «بيانات تدريبية».
- Next: «كمّل» opens 2.1.

---

## Screen 2.1 · Idea · Why you keep explaining from scratch
Time: ~40 s · Level 2 · Optional: no

**Copy**
```
[sub] ليش كل مرة أرجع أشرح للذكاء الاصطناعي مشروعي من البداية؟
[body] الأداة تعمل بما يصلها في الجلسة. فإذا لم يصلها مشروعك، شرحته من جديد. الحل أن تكتب مشروعك مرة في ملفات داخل مجلده، وبعض الأدوات تقرأ ملفًا معيّنًا تلقائيًا في بداية كل جلسة.
[card] CLAUDE.md | يقرؤه Claude Code في بداية كل جلسة
[card] AGENTS.md | يقرؤه Codex قبل أي عمل
[card] README.md | للناس، وتقرؤه الأداة حين تحتاجه
[label] ليش Markdown؟
[faq] لأنه نص عادي بعلامات قليلة: سطر يبدأ بـ # عنوان، وسطر يبدأ بشرطة بند في قائمة. يقرؤه الناس مرتبًا، وتقرؤه الأدوات بسهولة.
[cta] كمّل
```

**Interaction**
- Component: `Diagram` («أنت تكتب الملف مرة» → «الملف في مجلد المشروع» → «الأداة تقرؤه في بداية الجلسة») with three file cards.
- Data, facts behind the cards: `VF-CC-25` (CLAUDE.md read at the start of every session), `VF-CX-26` (Codex reads AGENTS.md before any work), `VF-CC-08` (Claude Code reads project files as needed). OpenClaw also injects `AGENTS.md` at session start (`VF-OC-17`), shown in panel 7.1. Which other files each tool discovers comes from `[[tool:claude-code.instruction_files]]` and `[[tool:openai-codex.instruction_files]]` (tools-research track, `research/tools/INSTRUCTION_FILES.md`).
- Note on the opening line: it is the owner's verbatim question (directive §13). It is longer than an `[h]` heading, so it is tagged `[sub]` for the checker and displayed as the screen's large opening line.
- States: default · «ليش Markdown؟» open.
- Feedback: none.
- Purpose: name the problem in the learner's own words, then one accurate model of the fix; the difference between a regular Markdown document and an instruction file is introduced with three concrete cards (directive §13).
- Label: none.
- Next: 3.1.

---

## Screen 3.1 · Tool · The editor is here
Time: ~15 s · Level 2 · Optional: no (one strip)

**Copy**
```
[label] الأداة: محرر داخل المدرسة
[body] هذا الدرس لا يحتاج حسابًا. تكتب الملف هنا وترى شكله فورًا، ثم تحمّله إلى مجلد مشروعك.
[cta] اكتب الحين
```

**Interaction**
- Component: one strip; `ToolChip`s for Claude Code and Codex open their cards at the «ملفات التعليمات» section.
- Purpose: no account barrier for a Level 2 skill; tools appear only as context.
- Label: none.
- Next: 4.1.

---

## Screen 4.1 · Try · Your first Markdown file (first success)
Time: ~70 s · Level 2 · Optional: no

**Copy**
```
[h] اكتب أول ملف Markdown
[sub] هذا ملف القواعد لمشروعك. أضف عنوانًا يبدأ بـ #، ثم قاعدة واحدة تبدأ بشرطة.
[label] # عنوان
[label] - قاعدة
[label] **مهم**
[ui] هذا عنوان. علامة # في أول السطر تجعله عنوانًا.
[ui] ضع مسافة بعد #، ثم اكتب العنوان.
[ui] هذه قاعدة في قائمة. كل قاعدة في سطر يبدأ بشرطة.
[ui] ضع مسافة بعد الشرطة، ثم اكتب القاعدة.
[ui] كتبت أول ملف Markdown. الوكيل يقرأ النص، والناس يقرؤون الشكل المرتب.
[ui] ما تكتبه يبقى في متصفحك فقط.
[cta] احفظ الملف
```

**Interaction**
- Component: `MarkdownEditor` with a live preview (side by side on desktop; a «النص / الشكل» toggle on phones) and three snippet chips that insert `# `, `- ` and `**…**` at the cursor.
- Data: prefilled with the learner's `AGENTS.md` from `website-01` (template `agents-1`) if it exists in local storage; otherwise a short version of the genuine `ideas-exhibition/AGENTS.md` (first four rules), labelled «بيانات تدريبية».
- States: prefilled · heading added (message 1) · `#` without a space (message 2) · rule added (message 3) · `-` without a space (message 4) · heading and rule both added (message 5) · saved.
- Feedback: rule-based on the line the learner just finished; messages 1–4 appear beside that line; message 5 once.
- Purpose: the live editor the directive asks for: write Markdown and see it rendered immediately; only `#`, `-` and `**` are taught now (`C1`, few new elements).
- Label: «فحص آلي بسيط» on messages.
- Next: «احفظ الملف» saves `works[]` item `agents-md` and opens 4.2.

---

## Screen 4.2 · Try · With the file and without it
Time: ~60 s · Level 2 · Optional: no

**Copy**
```
[h] توقّع: وش يصير بدون الملف؟
[sub] نفس الطلب ونفس المجلد، لكن بدون ملفات القواعد والموجز. اختر ما تتوقعه، ثم قارن.
[ui] يستخدم خطًا من الإنترنت
[ui] يضع أسطر الملاحظة داخل الصفحة
[ui] يخترع معلومة ليست في الملفات
[ui] لا يذكر ما لم يفحصه
[label] مع الملف
[label] بدون الملف
[ui] توقعك في محله: بدون القواعد يملأ الوكيل الفراغ بالأرجح عنده.
[ui] القواعد لا تجعل الوكيل مثاليًا، لكنها تحوّل التخمين إلى شروط تقدر تراجعها.
[cta] كمّل
```

**Interaction**
- Component: `ChoiceCards` (multi-select predictions) → `PromptCompare` with two columns: «مع الملف» and «بدون الملف».
- Data:
  - «مع الملف» = genuine run 1: reply excerpt («لا مكتبات ولا خطوط ولا روابط خارجية»), the fact that `index.html` contains no «ملاحظة:» line, and the report sections (files, preview, checks, what was not checked). Real-run label.
  - «بدون الملف» = prepared simulation, labelled. Content: a three-line agent summary written by us, «أنشأت الصفحة واستخدمت خطًا عربيًا من الإنترنت ليبدو أجمل. وضعت كل نصوص copy.txt في الصفحة. افتح index.html للمعاينة.», and a page preview whose visible text includes the line «ملاحظة: نص الزر من موجز الدرس 5.» It represents risks the rules address; it is not a recorded behaviour.
  - Supporting genuine evidence from chat: run `l04-weak` ends with «افترضتُ أن المعرض قسم في موقع أو تطبيق» (real-run label with the tool note from `ai-intro`).
- States: predictions open · revealed · message 7 after reveal · message 8 as the closing line.
- Feedback: any set of predictions is accepted; after reveal, each prediction that matches the simulated column gets a check mark, and the learner sees which one is from the genuine run.
- Purpose: directive §13: demonstrate an agent without clear context versus with structured instructions; prediction before reveal makes the learner commit to a mental model (`C8`, generative activity).
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» on the left column; «محاكاة مُعدّة: لم نشغّل هذه التجربة بعد، وتمثّل ما قد يحدث بدون الملف» on the right column.
- Next: 5.1.

---

## Screen 5.1 · Improve · From a wish to a rule the agent can check
Time: ~50 s · Level 2 · Optional: no

**Copy**
```
[h] حوّل الرغبة إلى قاعدة تنفحص
[sub] القاعدة الجيدة لها جواب نعم أو لا. اختر قاعدة غامضة، وأعد كتابتها برقم أو شرط.
[ui] اجعل الموقع جميلًا ومريحًا
[ui] اهتم بالجوال
[ui] لا تطوّل
[ui] قاعدة يقدر الوكيل يفحصها، وتقدر أنت تراجعها.
[ui] أضف رقمًا أو شرطًا واضحًا: متى تكون القاعدة متحققة؟
[label] مثال من تجربة حقيقية
[ui] نص الفقرات 16 بكسل على الأقل، وارتفاع الزر 44 بكسل على الأقل.
[cta] أضفها لملفي
```

**Interaction**
- Component: `BeforeAfter` (vague rule → checkable rule) + a one-field edit: the learner picks one of three vague rules and rewrites it; the rewritten rule is added to their `AGENTS.md` in the editor.
- Data: the example criterion is quoted from the genuine P16 prompt (point 5), which the agent checked and reported on (run `w10-p16`: it found the footer at 15.2 px and raised it to 16 px).
- States: rule chosen · rewritten with a digit, or with a condition word such as «لا» أو «فقط» أو «على الأقل» أو «دائمًا» (message 4) · rewritten without one (message 5) · added.
- Feedback: «فحص آلي بسيط»: it checks for a number or a condition word only, and says no more than that.
- Purpose: one improvement, before and after; checkable rules are what make rules reviewable (directive §13: design rules, quality requirements).
- Label: real-run label on the example; «فحص آلي بسيط» on messages.
- Next: 5.2.

---

## Screen 5.2 · Improve · Each fact in its file
Time: ~50 s · Level 2 · Optional: no

**Copy**
```
[h] كل معلومة في ملفها
[sub] اسحب كل معلومة إلى الملف المناسب، أو اضغطها ثم اضغط الملف.
[label] PROJECT_BRIEF.md
[label] DESIGN_SYSTEM.md
[label] AGENTS.md
[ui] اسم المشروع
[ui] الهدف
[ui] الجمهور
[ui] ألوان الهوية
[ui] الخطوط
[ui] قواعد التصميم
[ui] القيود التقنية
[ui] معايير الجودة
[ui] صح. الموجز يقول ماذا ولمن ولماذا.
[ui] صح. نظام التصميم يقول كيف يبدو المشروع.
[ui] صح. ملف الوكيل يقول كيف يعمل وكيف يسلّم.
[ui] ممكن، لكن مكانها الأوضح ملف آخر. جرّب مرة ثانية.
[cta] كمّل
```

**Interaction**
- Component: `DragSort` with a tap-to-place and keyboard alternative: eight items into three files.
- Data: the eight items are directive §13's example project content. Answer key: `PROJECT_BRIEF.md` ← name, objective, audience; `DESIGN_SYSTEM.md` ← brand colours, typography, design rules; `AGENTS.md` ← technical constraints, quality requirements.
- States: unsorted · item placed correctly (messages 9–11 by file) · item placed elsewhere (message 12, the item returns) · all placed.
- Feedback: immediate; a second miss on the same item shows the right file with a marker.
- Purpose: separate project knowledge into files with one job each, so each stays short and current (directive §13 and §25's «authoritative source per category», applied to the learner's project).
- Label: none.
- Next: 6.1.

---

## Screen 6.1 · Your turn · Write your project files
Time: 5–15 min · Level 2 · Optional: yes

**Copy**
```
[h] دورك: اكتب ملفات مشروعك
[sub] حمّل القوالب، واملأها لمشروعك، ثم ضعها في مجلده. ابدأ بخمس قواعد في AGENTS.md.
[ui] خمس قواعد، كل قاعدة في سطر يبدأ بشرطة
[ui] كل قاعدة لها جواب نعم أو لا
[ui] قاعدة تقول أين يعمل الوكيل وأين لا يعمل
[ui] قاعدة تقول كيف يسلّم: الملفات والمعاينة والفحوص
[ui] لا كلمة مرور ولا مفتاح ولا بيانات شخصية في الملفات
[label] حمّل القوالب
[cta] كتبتها
```

**Interaction**
- Component: `Checklist` (five items) + `MarkdownEditor` (the learner's `AGENTS.md` from 4.1, 5.1) + downloads of the five templates in `learning/lessons/templates/context/` + two `PromptCard`s (below).
- Data: templates; the learner's saved file.
- States: open · partly done · done · saved for later.
- Feedback: unchecked items stay neutral.
- Purpose: integration (`C11`); directive §13: downloadable templates, using ChatGPT or Claude to draft the documents, and instructing the coding agent to use them.
- Label: «من قالب داخل المدرسة» on templates; «لم نجرّبه بعد» on both prompts.
- Next: finish card.

Prompt 1, to draft the files with Claude or ChatGPT («لم نجرّبه بعد»):
```text
أريد ملفات تعريف لمشروعي يقرؤها وكيل برمجة.
هذا موجز مشروعي:
{brief}
اكتب ثلاثة ملفات Markdown قصيرة بالعربية:
1. PROJECT_BRIEF.md: اسم المشروع، والهدف في جملة، والجمهور، والرسالة الرئيسية.
2. DESIGN_SYSTEM.md: الألوان، والخطوط، وقواعد التصميم، كل قاعدة في سطر.
3. AGENTS.md: أين يعمل الوكيل، وما يتجنبه، والقيود التقنية، ومعايير الجودة، وكيف يسلّم.
اجعل كل قاعدة قابلة للفحص بنعم أو لا، ولا يزيد أي ملف على 20 سطرًا.
لا تضف معلومة غير موجودة في الموجز. إن نقصتك معلومة فاكتب سؤالك في آخر الرد بدل أن تخمّن.
```

Prompt 2, to tell the coding agent to use them («لم نجرّبه بعد»):
```text
اقرأ AGENTS.md وPROJECT_BRIEF.md وDESIGN_SYSTEM.md قبل أي تعديل، والتزم بها.
إذا تعارضت قاعدة في هذه الملفات مع طلبي، فاسألني قبل أن تعدّل.
في آخر المهمة اذكر القواعد التي طبّقتها، وأي قاعدة لم تستطع تطبيقها.
```

**Finish card**
```
[h] صار لمشروعك ملف يعرّفه
[sub] اكتبه مرة، وحدّثه حين يتغير شيء في مشروعك.
[label] الخطوة الجاية
[card] استوديو البرومبت | حوّل قواعدك وفكرتك إلى طلب جاهز لأي أداة
[cta] افتح الاستوديو
```

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). Level 2 and 3 depth on project context: ordinary versus instruction files, rules as guidance rather than locks, starter files written by the tool, nested files, the import line Claude Code documents, and keeping files short and current (directive §13: verify each tool's discovery behaviour).
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1**
```
[h] ملف عادي أم ملف تعليمات؟
[body] ملف Markdown العادي، مثل README.md، يقرؤه الناس، وتقرؤه الأداة حين تحتاجه. ملف التعليمات تقرؤه أداة معيّنة تلقائيًا: Claude Code يقرأ CLAUDE.md في بداية كل جلسة، وCodex يقرأ AGENTS.md قبل أي عمل، وOpenClaw يضيف AGENTS.md إلى بداية الجلسة. وفي مشاريع ChatGPT وClaude تكتب التعليمات في خانة تعليمات المشروع، فتصل إلى كل محادثة فيه.
```
- Facts: `VF-CC-08`, `VF-CC-25`, `VF-CX-26`, `VF-OC-17`. Other discovery rules: `[[tool:claude-code.instruction_files]]`, `[[tool:openai-codex.instruction_files]]`. Chat assistants' project instructions: `[[tool:claude.instruction_files]]`, `[[tool:chatgpt.instruction_files]]` (proposed field; verified today in `research/tools/INSTRUCTION_FILES.md` §1: project instructions apply to every chat in a ChatGPT or Claude project).

**7.2**
```
[h] القواعد توجيه، لا أقفال
[body] الوكيل يقرأ القواعد ويحاول اتباعها، لكنها لا تمنعه تقنيًا من شيء. الحدود الحقيقية هي وضع الأذونات الذي تختاره، ومراجعتك لكل أمر قبل أن توافق عليه.
```
- Facts: `VF-CC-26` (CLAUDE.md guides Claude; it is not enforced configuration), `VF-OC-17` (guidance, does not control which tools exist). The same note appears in the genuine training `AGENTS.md` of the previous course.

**7.3**
```
[h] أداة تكتب لك أول نسخة
[body] في Claude Code ينشئ الأمر /init ملف CLAUDE.md، ويؤكد الأمر /context all أنه تحمّل. وفي Codex ينشئ /init هيكل AGENTS.md. اقرأ ما كتبته الأداة، واحذف ما لا يخص مشروعك.
```
- Facts: `VF-CC-25`, `VF-CX-25`. Commands shown left-to-right and bound to the tool records.

**7.4**
```
[h] ملفات داخل ملفات
[body] في Codex، الملف الأقرب إلى المجلد الذي تعمل فيه يتقدم على الملفات الأبعد. وبعد تعديل AGENTS.md أعد تشغيل Codex ليقرأ النسخة الجديدة.
```
- Facts: `VF-CX-26`.

**7.5**
```
[h] سطر واحد يضمن أن يقرأ Claude Code قواعدك
[body] في تجربتنا كتبنا في CLAUDE.md جملة تطلب قراءة AGENTS.md، ففتحه الوكيل. لكن وثائق Claude Code تقول إن الجملة وحدها لا تضمن ذلك. الطريقة الموثقة أن تكتب في CLAUDE.md سطرًا فيه @AGENTS.md وحده، فيُضاف الملف إلى بداية كل جلسة. اكتبه خارج علامات الكود، فالأداة تتجاهله داخلها.
```
- Facts: `research/tools/INSTRUCTION_FILES.md` §0 and §2 (verified 2026-12-08, «changes often»): a sentence in `CLAUDE.md` asking to read `AGENTS.md` does not load it; `@AGENTS.md` imports it and never loads it twice; imports inside code spans and fenced blocks are ignored; by default Claude Code (v2.1.277+) reads `AGENTS.md` by itself only when no `CLAUDE.md` exists. Bound to `[[tool:claude-code.instruction_files]]`. The school's `CLAUDE.md` templates (`website-01`, `templates/context/CLAUDE.md`) already use the import.

**7.6**
```
[h] اجعلها قصيرة ومحدّثة
[body] الملف الطويل يضيع فيه المهم. اكتب القاعدة في سطر، واحذف ما لم يعد صحيحًا، وسجّل القرارات المهمة في ملف حالة مثل PROJECT_STATUS.md. وإذا استخدمت Git، فاحفظ كل تعديل على القواعد، لتعرف متى تغيّرت ولماذا.
```

---

## Production protocol: replace the simulation with two genuine runs

Owner approval needed (`LEARNING_MODEL.md` Q2).

1. **Setup.** Two copies of the training folder in a temporary place outside the school, each under Git with a first commit: folder A without `AGENTS.md`, `CLAUDE.md` and `brief.md` (only `copy.txt` and `images/`); folder B complete, with the school's `CLAUDE.md` template that imports `@AGENTS.md`.
2. **Run.** In each folder, start Claude Code in Manual mode (`claude --permission-mode default`), send the identical prompt «ابنِ صفحة تعريفية عربية لمعرض الأفكار من الملفات الموجودة في هذا المجلد. افحصها واذكر ما غيّرته.», approve file edits inside the folder only, and refuse any command that installs packages.
3. **Record.** Tool and version, model, date, the prompt, the full reply, the transcript, `git diff`, screenshots at 390 and 1280, and our automated test results. Store them under `learning/runs/context-ab/` with the privacy redaction used in the previous course (`website-runs/README.md`).
4. **Replace.** Swap the right column of screen 4.2 for run A, keep the label «نتيجة حقيقية: …», and update the copy to describe only what run A actually did. If run A shows no visible difference, say so; that is also a finding.

## Spec notes

- **Words on screen** (instructional): 1.1 = 27 · 2.1 = 45 + cards · 3.1 = 20 · 4.1 = 15 + chips · 4.2 = 20 + options · 5.1 = 18 + options · 5.2 = 13 + items · 6.1 = 18 + checklist.
- **Spiral.** The six parts of a clear request (`ai-intro`) reappear as the sections of `PROJECT_BRIEF.md`; the approval habit (`website-02`) reappears in panel 7.2.
- **Resolved C1 (2026-12-08):** the verified discovery rules in `research/tools/INSTRUCTION_FILES.md` recommend an `@AGENTS.md` import in `CLAUDE.md`, so every `CLAUDE.md` the school generates uses it (panel 7.5). The genuine training folder keeps its original sentence, because it is the evidence of run 1.
- **Words on screen 1.1** include the «كيف عرف؟» answer only when opened.
