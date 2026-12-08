---
id: website-02
title: أول صفحة حقيقية بوكيل برمجة
path: website
order: 2
level: 1
minutes_estimate: "12 (ready files) to 25 (first Claude Code install)"
first_success_at: "2:50 (ready files) · about 5:30 (Claude Code already installed)"
produces: first-page
genuine_material:
  - ../AI-Mastery-Arabic-Course/project/starter/lesson-09/ (starting folder, agent-output/, 1-build-reply.txt)
  - ../AI-Mastery-Arabic-Course/project/complete/website-v1/ (page as built by run 1)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/transcripts/run1-p15-build.md (tool calls, 52 s)
  - ../AI-Mastery-Arabic-Course/project/complete/website-runs/v1-390-first.png, v1-1280-first.png
  - ../AI-Mastery-Arabic-Course/prompts/cards/P15.md
tool_facts: [VF-CC-02, VF-CC-03, VF-CC-04, VF-CC-05, VF-CC-06, VF-CC-07, VF-CC-09, VF-CC-12, VF-CC-13, VF-CC-15, VF-CC-18, VF-CC-19, VF-CC-20, VF-CC-23, VF-CC-24, VF-CC-27, VF-CL-08, VF-CX-02, VF-CX-03, VF-CX-07, VF-CX-16, VF-CX-17, VF-CX-26, VF-OA-02]
placeholders: ["[[tool:claude-code.account_required]]", "[[tool:claude-code.min_age]]", "[[tool:claude-code.saudi_availability]]", "[[tool:claude-code.access]]", "[[tool:claude-code.install.macos]]", "[[tool:claude-code.install.windows_powershell]]", "[[tool:claude-code.ui.manual_mode]]", "[[tool:claude-code.verified_on]]", "[[tool:openai-codex.account_required]]", "[[tool:openai-codex.min_age]]", "[[tool:openai-codex.install.macos]]", "[[tool:openai-codex.install.windows_powershell]]", "[[tool:openai-codex.official_docs_url]]"]
---

# website-02: the first real page, with Claude Code or the ready files

## Overview

**Objective.** The learner gets a real page built by a coding agent and opens it in a browser. With access, they run Claude Code (main workflow) or Codex (alternative) inside their own folder and approve each change. Without access, they open the files of our genuine run, read the agent's report and open the page it wrote.

**Why this lesson exists.** Directive §12 steps 5–9: select the tool, create a dedicated folder, let the agent inspect the project, develop the first version, open the preview. It also teaches the safety habits the directive asks for (authenticate safely, open the right folder, avoid damaging existing projects) as actions, not warnings.

**What is real, simulated and templated.**
- Real: prompt P15, the agent's reply, the files it wrote, and the 52-second run (Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026). That run used file tools only (read, write, edit, search) in `acceptEdits` mode, with no terminal, browser or internet (`website-runs/README.md`). The learner uses Manual mode instead.
- Simulated: the terminal and approval screens (`UISim`) are reconstructions, labelled «محاكاة مُعدّة». Exact interface strings come from the tool record, never from this file.
- Templated: the learner's build prompt from `website-01` («من قالب داخل المدرسة»).
- Not tested: the same prompt in Codex. Label «لم نجرّبه بعد».

**Tool facts used** (checked 2026-12-08, bound to `research/tools/tools.json` at build time):
- Claude Code needs a Pro, Max, Ultra, Team or Enterprise plan, a Console account or a supported cloud provider; the Free plan is not listed (`VF-CC-03`).
- Individual plans require age 18+ or the local minimum (`VF-CC-27`); Saudi Arabia is a supported region (`VF-CL-08`).
- It runs in the terminal, VS Code and JetBrains, the desktop app and the browser (`VF-CC-02`).
- Install: one official native command per OS (`VF-CC-05`); verify with `claude --version` (`VF-CC-06`).
- Start with `cd` into the folder, then `claude`; the first run logs in through the browser (`VF-CC-07`). To start in Manual mode, run `claude --permission-mode default` (`VF-CC-12`).
- In Manual mode, edits and commands wait for approval (`VF-CC-15`); select Yes to approve (`VF-CC-09`). A trust dialog appears in a new folder (`VF-CC-19`).
- Codex is included across ChatGPT plans, including Free and Go, with usage limits by plan; some Free and Go clients are «subject to rollout» (`VF-CX-02`, `VF-CX-03`). The CLI flow: open the folder, run `codex`, sign in with ChatGPT, describe the task (`VF-CX-07`). OpenAI's terms: 13+ with a parent's or guardian's permission under 18 (`VF-OA-02`).

**Five-minute walks.** Ready files: 1.1 (15 s) → 2.1 (30 s) → 3.1 (30 s) → 4B.1 (30 s) → 4B.2 (45 s) → 4B.3 (20 s): first success at 2:50. Claude Code already installed: 1.1 → 2.1 → 3.1 (45 s) → 4A.2 (60 s) → 4A.3 (20 s) → the agent works (the real run took 52 s) → 4A.4 (60 s) → 4A.5 (20 s): about 5:30. A first install adds 3–5 minutes once.

---

## Screen 1.1 · Result · The first version, in 52 seconds
Time: ~15 s · Level 1 · Optional: no

**Copy**
```
[h] أول نسخة طلعت في 52 ثانية
[sub] هذه الصفحة كما كتبها الوكيل أول مرة، قبل أي تعديل. في الدرس القادم نكتشف فيها مشكلتين.
[label] كيف انصنعت؟
[faq] أرسلنا البرومبت P15 إلى Claude Code داخل مجلد التدريب. قرأ الملفات، ثم كتب الصفحة وملف التنسيق وتقريرًا. لم يكن معه متصفح، فقال صراحة إنه لم يفحص الصفحة بنفسه.
[cta] كيف أسوي مثله؟
```

**Interaction**
- Component: `ResultShowcase` with `DeviceSwitch`; the live first version (`project/complete/website-v1/`) in an `iframe`, screenshots `v1-390-first.png` / `v1-1280-first.png` as fallback.
- Data: run `run1-p15-build` (52 s, files written: `index.html`, `styles.css`, `REPORT.md`).
- States: phone · desktop · «كيف انصنعت؟» open.
- Feedback: none.
- Purpose: the honest starting point: a real first version, imperfect, which the next lesson improves.
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026», «بيانات تدريبية».
- Next: 2.1.

---

## Screen 2.1 · Idea · One folder, and you approve every change
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] الوكيل يشتغل داخل مجلد واحد
[body] تفتح الوكيل داخل مجلد مشروعك فقط. يقرأ الموجز والقواعد، ثم يطلب إذنك قبل أن ينشئ ملفًا أو يغيّره. بعدها تفتح الصفحة في متصفحك.
[os] يقرأ قبل أن يكتب
[os] يكتب بعد موافقتك
[os] تفتحها أنت وتراجع
[cta] كمّل
```

**Interaction**
- Component: `FileTree` animated in three learner-paced steps (`StepDemo`): (1) `brief.md`, `copy.txt`, `AGENTS.md` light up as «يقرأ»; (2) `index.html`, `styles.css` appear as «يكتب بعد موافقتك»; (3) `index.html` opens in a browser frame.
- Data: the genuine tool-call order of run 1: search the folder, read `AGENTS.md`, `brief.md`, `copy.txt`, `alt.txt`, the image, then write `index.html`, `styles.css`, `REPORT.md` (`run1-p15-build.md`).
- States: step 1 · 2 · 3 (next and back buttons, no autoplay).
- Feedback: none.
- Purpose: the mental model behind every safety habit in this lesson: a dedicated folder and approval before change.
- Label: «من تجربة حقيقية» on the file order.
- Next: 3.1.

---

## Screen 3.1 · Tool · Choose your path
Time: 30–90 s · Level 1 · Optional: no (full tool screen)

**Copy**
```
[h] كيف تبني صفحتك اليوم؟
[sub] اختر طريقًا. تقدر تغيّره في أي وقت من أعلى الدرس.
[card] عندي Claude Code | أبني صفحتي من ملفاتي على الكمبيوتر
[card] أستخدم Codex | البديل من OpenAI، بالملفات والبرومبت نفسها
[card] ما عندي حساب | أفتح ملفات تجربة حقيقية وأراجعها
[ui] طريق Claude Code هنا يحتاج: [[tool:claude-code.account_required]] · العمر [[tool:claude-code.min_age]] · كمبيوتر
[ui] Codex يحتاج: [[tool:openai-codex.account_required]] · العمر [[tool:openai-codex.min_age]]
[ui] تحققنا من هذه الشروط في [[tool:claude-code.verified_on]].
[label] البطاقة كاملة
[cta] اخترت، كمّل
```

**Interaction**
- Component: `PathChoice` (three cards, radio semantics) + requirement lines bound to the tool records + `ToolChip` «البطاقة كاملة» for each tool (opens `ToolSheet`; «البطاقة كاملة» inside it opens the directory card with a return link to this screen).
- Data: verified values today, for reviewers: Claude Code: paid plan (`VF-CC-03`), 18+ (`VF-CC-27`), Saudi Arabia supported (`VF-CL-08`). Codex: included across ChatGPT plans with limits, some clients subject to rollout (`VF-CX-02`, `VF-CX-03`); OpenAI terms 13+, guardian permission under 18 (`VF-OA-02`).
- States: nothing chosen · one chosen (saved to `toolPath.website`) · returning learner (their saved path preselected).
- Feedback: «اخترت، كمّل» confirms the path in one line on the next screen: «طريقك: …».
- Purpose: directive §12 step 5 and §8 step 3: which tool, why, what it needs; age shows before any account step, and the no-account path sits on the same screen (`C41`, `C42`).
- Label: none.
- Next: path A → 4A.1 (or 4A.2 if «ثبّته عندي» is ticked), path B → 4B.1, path C → 4C.1.

---

## Path A · Claude Code

### Screen 4A.1 · Try · Install once, then check
Time: 3–5 min once · Level 1 · Optional: skip if installed

**Copy**
```
[h] ثبّت Claude Code مرة وحدة
[sub] اختر نظام جهازك، وانسخ أمر التثبيت الرسمي كما هو في الطرفية.
[label] macOS
[label] Windows
[ui] بعد التثبيت افتح طرفية جديدة، واكتب: claude --version
[ui] إذا ظهر رقم إصدار وبعده (Claude Code)، فالتثبيت ناجح.
[ui] ما ظهر؟ أغلق الطرفية وافتحها من جديد، ثم أعد الأمر.
[label] ثبّته عندي، كمّل
```

**Interaction**
- Component: `StepDemo` with OS tabs; each tab shows a `PromptCard`-style copy box whose text is the tool record's `[[tool:claude-code.install.macos]]` or `[[tool:claude-code.install.windows_powershell]]`, plus a link to `[[tool:claude-code.official_docs_url]]`. No install string is written in this spec (`VF-CC-05`: copy it from the record).
- Data: verification step from `VF-CC-06` (version number followed by «(Claude Code)»).
- States: OS chosen · command copied · «ثبّته عندي» ticked (saved; skips this screen next time).
- Feedback: copy confirms «انتسخ»; message 3 is the standing fallback.
- Purpose: directive §12: download, install, verify, with separate OS instructions.
- Label: «تحققنا في [[tool:claude-code.verified_on]]» on the command box.
- Next: 4A.2.

### Screen 4A.2 · Try · Open your folder, start in Manual mode
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] افتح الوكيل داخل مجلدك فقط
[sub] انقل مجلد my-page إلى سطح المكتب، ثم اكتب الأمرين بالترتيب.
[ui] الأول يدخلك المجلد، والثاني يشغّل الوكيل في الوضع اليدوي.
[ui] أول مرة يفتح لك المتصفح لتسجيل الدخول.
[ui] إذا سألك هل تثق بالمجلد، فتأكد أنه my-page، ثم وافق.
[ui] لا تشغّله من المجلد الرئيسي أو سطح المكتب كله.
[label] محاكاة مُعدّة
[cta] شغّلته
```

Commands shown (left-to-right block):
```text
cd Desktop/my-page
claude --permission-mode default
```

**Interaction**
- Component: `UISim` of a terminal, learner-paced in four frames: (1) the `cd` line; (2) the `claude --permission-mode default` line; (3) a browser sign-in frame (generic, no provider screenshot); (4) the folder trust question with the folder name highlighted, then the status line showing `[[tool:claude-code.ui.manual_mode]]` (verified value today: «⏸ manual mode on», `VF-CC-13`).
- Data: `VF-CC-07`, `VF-CC-12`, `VF-CC-19`. The folder name comes from the learner's `website-01` folder (default `my-page`); learners on the training starter use `ideas-exhibition`.
- States: frame 1–4 · «شغّلته» pressed (saved).
- Feedback: none beyond the frames; each frame has one `[ui]` line beside it.
- Purpose: directive §12 steps 6–7: a dedicated folder, safe authentication, the right working directory; the common mistake on card P15 (running the agent from the desktop or home folder) is prevented before it happens.
- Label: «محاكاة مُعدّة: الشاشة الحقيقية قد تختلف في الشكل والنصوص».
- Next: 4A.3.

### Screen 4A.3 · Try · Paste your prompt
Time: ~20 s · Level 1 · Optional: no

**Copy**
```
[h] الصق طلبك واضغط Enter
[sub] هذا برومبتك من الدرس الأول. الوكيل يقرأ ملفاتك أولًا، ثم يبدأ.
[ui] القالب نفسه جرّبناه على معرض الأفكار: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026.
[cta] انسخ البرومبت
```

**Interaction**
- Component: `PromptCard` with the learner's `build-prompt` (from `website-01`; if missing, the genuine P15 ready version for the `ideas-exhibition` starter, labelled «جرّبناه: …» because it is the exact text that ran).
- States: copied · edited (an edit keeps «من قالب داخل المدرسة») · downloaded.
- Feedback: «انتسخ».
- Purpose: directive §12 step 8, the first version, with a prompt the learner already understands.
- Label: «من قالب داخل المدرسة» plus the tested-original line; or «جرّبناه» for the unchanged P15.
- Next: 4A.4.

### Screen 4A.4 · Try · Read before you approve
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] اقرأ الطلب قبل ما توافق
[sub] الوكيل في الوضع اليدوي يسألك قبل كل تعديل. تدرّب على ثلاثة طلبات.
[label] محاكاة مُعدّة
[ui] يريد إنشاء الملف my-page/index.html
[ui] يريد إنشاء الملف my-page/styles.css
[ui] يريد تشغيل أمر: npm install bootstrap
[ui] صح. ملف متوقع، وداخل مجلدك.
[ui] صح. قواعد مشروعك تمنع المكتبات الخارجية، فارفض واسأله لماذا يحتاجها.
[ui] انتبه: هذا أمر يثبّت مكتبة من الإنترنت، وقواعدك تمنعها.
[ui] الأمر الذي توافق عليه قد يكتب خارج المجلد، فاقرأه كاملًا.
[cta] كمّل
```

**Interaction**
- Component: `UISim` of three approval prompts, each with two choices: approve («Yes» as in the tool, `VF-CC-09`) or refuse and ask. The learner decides each one.
- Data: card 1 and 2 are expected file creations inside the folder; card 3 asks to install a library from the internet, which the learner's `AGENTS.md` forbids («لا مكتبات خارجية»).
- States: per card: undecided · approved · refused. Card 1 or 2 approved → message 4; card 3 refused → message 5; card 3 approved → message 6, then the card resets once; after all three → message 7 as the closing line.
- Feedback: immediate under each card; no score.
- Purpose: the approval habit the tool facts demand: you are responsible for reviewing commands before approving (`VF-CC-20`), and an approved command can write anywhere your account can (`VF-CC-18`).
- Label: «محاكاة مُعدّة: طلبات تدريبية، وشكل الطلب الحقيقي قد يختلف».
- Next: 4A.5.

### Screen 4A.5 · Try · Open your page (first success, path A)
Time: ~20 s · Level 1 · Optional: no

**Copy**
```
[h] افتح صفحتك في المتصفح
[sub] انقر index.html نقرًا مزدوجًا، أو اكتب الأمر الذي ذكره الوكيل في تقريره.
[ui] انفتحت؟ هذه أول صفحة بناها وكيل من ملفاتك.
[ui] ما انفتحت؟ تأكد أن الملف داخل my-page، واسأل الوكيل: كيف أفتح المعاينة؟
[cta] انفتحت
[label] عندي مشكلة
```

**Interaction**
- Component: `Checklist`-style confirmation with two buttons; «عندي مشكلة» opens a short troubleshooting `Disclosure` (wrong folder; the agent did not finish; the file opened in a text editor instead of the browser).
- Data: the genuine reply gave both ways: «انقر index.html نقرًا مزدوجًا، أو نفّذ open index.html من داخل المجلد» (the second is a macOS command).
- States: opened (saves `works[]` item `first-page` as a note with the date; the files stay on the learner's computer) · problem.
- Feedback: as listed.
- Purpose: directive §12 step 9, the preview, as the first real success of path A.
- Label: none.
- Next: 5.1.

---

## Path B · Ready files (no account)

### Screen 4B.1 · Try · What we gave the agent
Time: ~30 s · Level 1 · Optional: no

**Copy**
```
[h] هذا ما أعطيناه للوكيل
[sub] مجلد تدريب فيه موجز ونصوص وقواعد وصورة، وطلب من 8 أسطر.
[label] بيانات تدريبية
[cta] وش ردّ الوكيل؟
```

**Interaction**
- Component: `FileTree` of `lesson-09/ideas-exhibition/` (each file opens read-only) + `RealOutput` of the exact P15 prompt.
- Data: `../AI-Mastery-Arabic-Course/project/starter/lesson-09/ideas-exhibition/`, prompt from `1-build-reply.txt`.
- States: default · a file open.
- Purpose: worked example (`C2`): the learner sees the complete input before the output.
- Label: «جرّبناه: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» on the prompt; «بيانات تدريبية» on the folder.
- Next: 4B.2.

### Screen 4B.2 · Try · Read the agent's reply
Time: ~45 s · Level 1 · Optional: no

**Copy**
```
[h] اقرأ ردّه: أي ملفات أنشأ؟
[sub] اضغط على الملفات التي قال الوكيل إنه أنشأها.
[label] index.html
[label] styles.css
[label] REPORT.md
[label] brief.md
[label] copy.txt
[label] AGENTS.md
[ui] صح، هذا ملف جديد كتبه الوكيل.
[ui] هذا الملف كان موجودًا قبل التجربة، والوكيل قرأه فقط.
[ui] وجدت الثلاثة. قائمته تطابق ما في المجلد.
[cta] افتح الصفحة
```

**Interaction**
- Component: `RealOutput` (the full genuine reply) + six file chips (`QuickCheck`, multiple select).
- Data: reply from `lesson-09/1-build-reply.txt` («الملفات الجديدة: index.html، styles.css، REPORT.md»); files from `lesson-09/agent-output/`.
- States: none chosen · new file chosen (message 1) · existing file chosen (message 2) · all three found (message 3).
- Feedback: immediate per chip.
- Purpose: compare what the agent says with what is in the folder, the first habit of reviewing files (directive §12: review files, understand what changed). The original exercise is step 4–6 of the previous course's lesson 9.
- Label: real-run label on the reply.
- Next: 4B.3.

### Screen 4B.3 · Try · Open the page it wrote (first success, path B)
Time: ~20 s · Level 1 · Optional: no

**Copy**
```
[h] افتح الصفحة التي كتبها
[sub] هذه ملفات الوكيل كما هي، بلا أي تعديل منّا. جرّب الجوال والكمبيوتر.
[label] حمّل المجلد
[ui] تقدر تحمّل المجلد وتفتح index.html على جهازك بنقرتين.
[cta] كمّل
```

**Interaction**
- Component: `LayoutPreview` (`iframe` of `lesson-09/agent-output/index.html` with the starter image) + `DeviceSwitch` + download of the folder.
- Data: `lesson-09/agent-output/` (identical to `project/complete/website-v1/`).
- States: phone · desktop · downloaded.
- Purpose: the first real success without any account (`C41`, `C42`; directive §5: prepared exercises for learners who cannot access external services).
- Label: «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026», «بيانات تدريبية».
- Next: 5.1.

---

## Path C · Codex (alternative)

### Screen 4C.1 · Try · Same folder, same prompt, in Codex
Time: ~90 s plus the agent's work · Level 1 · Optional: no

**Copy**
```
[h] نفس المجلد ونفس الطلب في Codex
[sub] Codex يقرأ AGENTS.md قبل أي عمل، فقواعد مشروعك تصل إليه كما هي.
[ui] افتح الطرفية داخل my-page، واكتب codex، ثم سجّل الدخول بحساب ChatGPT.
[ui] الصق برومبتك نفسه، ووافق على ما يطلبه بعد أن تقرأه.
[ui] ما جرّبنا هذا الطلب في Codex بعد، فقد تختلف النتيجة.
[label] محاكاة مُعدّة
[cta] انفتحت صفحتي
```

**Interaction**
- Component: `UISim` (three frames: `cd` and `codex`; sign in with ChatGPT; prompt pasted) + `PromptCard` with the same build prompt + install link from `[[tool:openai-codex.install.macos]]` / `[[tool:openai-codex.install.windows_powershell]]` and `[[tool:openai-codex.official_docs_url]]`.
- Data: `VF-CX-07` (flow), `VF-CX-16` (Auto works in the folder and asks before editing outside it or using the network), `VF-CX-17` (it may start read-only until you trust the folder), `VF-CX-26` (AGENTS.md).
- States: frames 1–3 · opened.
- Feedback: none beyond the frames.
- Purpose: directive §12 (Codex as an alternative), shown honestly without a stored Codex result.
- Label: «محاكاة مُعدّة» on frames; «لم نجرّبه بعد» on the prompt in Codex.
- Next: 5.1.

---

## Screen 5.1 · Improve · What did the agent not check?
Time: ~60 s · Level 1 · Optional: no

**Copy**
```
[h] اقرأ التقرير: وش اللي ما فحصه؟
[sub] الوكيل الجيد يقول ما لم يفحصه. اضغط على كل جملة تذكر شيئًا لم يُفحص.
[ui] صح. لم يشغّل الصفحة، فلم يرها بعينه.
[ui] صح. العرضان 390 و1280 والزر ولوحة المفاتيح بانتظارك.
[ui] صح. قارئ الشاشة لم يُختبر أيضًا.
[ui] هذه جملة عن شيء فحصه بقراءة الكود.
[ui] هذا عملك في الدرس القادم: تفحص بعينك ما لم يفحصه.
[cta] كمّل
```

**Interaction**
- Component: `SpotTheProblem` on the genuine reply (sentences as buttons). Path A learners also get a four-item `Checklist` for their own agent's report: changed files · how to preview · checks done · what could not be checked (the delivery rule in their `AGENTS.md`).
- Data, hotspots in run `w09-build`: «لكني لم أشغّلها»؛ «لذلك لم يتم فحص العرضين 390 و1280، ولا تجربة الزر ولوحة المفاتيح»؛ «قارئ الشاشة أيضًا لم يُختبر». Neutral: the «ما فحصته بقراءة الكود» lines → message 4.
- States: 0–3 found · all found → message 5.
- Feedback: immediate.
- Purpose: verification as a habit (`C24`): an agent's report is a claim to check, and it tells you where to look.
- Label: real-run label.
- Next: 6.1.

---

## Screen 6.1 · Your turn · Check your first page
Time: 3–8 min · Level 1 · Optional: yes

**Copy**
```
[h] افحص صفحتك بخمسة أسئلة
[sub] افتح صفحتك، وأجب بنعم أو لا. هذه معايير النجاح من بطاقة البرومبت.
[ui] تفتح بنقرتين، بلا خادم ولا حساب
[ui] أول شاشة تقول ما هو المشروع
[ui] الزر ينقلك إلى قسمه بالفأرة وبـ Enter
[ui] Tab يصل إلى الزر وحوله إطار واضح
[ui] كل الملفات المتغيرة داخل مجلدك
[ui] قرارك على الصفحة: أقبلها، أعدّلها، أم أرفضها؟
[cta] سجّلت إجاباتي
```

**Interaction**
- Component: `Checklist` (five items from card P15's success criteria, adapted to the learner's page) + the accept/revise/reject decision with a one-line reason.
- Data: path B learners check the training page.
- States: open · answered · saved for later.
- Feedback: any «لا» answer gets one line: «سجّلها، ونصلحها خطوة خطوة في الدرس القادم.»
- Purpose: application and judgment on the learner's own result (`C11`, `C24`).
- Label: none.
- Next: finish card.

**Finish card**
```
[h] عندك صفحة حقيقية بناها وكيل
[label] الخطوة الجاية
[card] حسّنها للجوال | مشكلة حقيقية واحدة، وإصلاح واحد في كل مرة
[cta] يلا نحسّنها
```

---

## Screen 7 · Go deeper (optional panels)

**Interaction (all panels)**
- Component: one `Disclosure` per panel, closed by default; panels never nest.
- Data: the static copy below; facts and stored runs as noted under each panel.
- States: closed · open.
- Feedback: none.
- Purpose: progressive disclosure (`C1`, `C3`). Level 2 and 3 safety knowledge for learners who continue with a real agent: permission modes, saving with Git before each task, Codex sandbox and approvals, and other places to run the agent (directive §12: authenticate safely, avoid damaging existing projects).
- Label: none, except panels that show a stored run, which carry its real-run label.
- Next: closing a panel returns focus to its title; the finish card's button stays the next step.

**7.1 · Permission modes**
```
[h] أوضاع الأذونات في Claude Code
[body] للأداة أوضاع تحدد متى تسألك. الوضع اليدوي يطلب موافقتك قبل التعديلات والأوامر، ولذلك نبدأ به. وضع قبول التعديلات يوافق على تعديل الملفات تلقائيًا. وضع التخطيط يكتب خطة دون أن يعدّل. غيّر الوضع حين تفهم ما يعنيه.
```
- Facts: `VF-CC-11` to `VF-CC-17` (six modes; `bypassPermissions` only for isolated containers). Mode names and the status-bar strings come from the tool record.

**7.2 · Save a copy before each task**
```
[h] احفظ نسخة قبل كل مهمة
[body] الأداة تحفظ نقاط رجوع لكل طلب، لكنها لا تسترجع ما غيّرته أوامر الطرفية، ولا تغني عن Git. احفظ نسخة قبل المهمة وبعدها، فتعرف ما تغيّر وترجع إليه.
```
```text
git init
git add -A
git commit -m "start"
```
- Facts: `VF-CC-23`, `VF-CC-24`. Commands from the previous course's lesson 9 (`project/starter/lesson-09/README.md`). Diff reading is taught in `website-03`.

**7.3 · Codex: sandbox and approvals**
```
[h] Codex: الحدود والموافقات
[body] في Codex طبقتان: حدود تحدد ما يستطيع لمسه، وموافقات تحدد متى يسألك. في الوضع التلقائي يعمل داخل المجلد، ويسألك قبل التعديل خارجه أو استخدام الإنترنت.
```
- Facts: `VF-CX-12` to `VF-CX-17`.

**7.4 · Other places to run Claude Code**
```
[h] أماكن أخرى لتشغيل الوكيل
[body] الطرفية ليست الطريق الوحيد. يعمل Claude Code أيضًا داخل محررات الكود، وفي تطبيق سطح المكتب، وفي المتصفح. الخطوات في الدرس تبقى نفسها: مجلد واحد، وطلب واضح، وموافقة بعد قراءة.
```
- Facts: `VF-CC-02`, `VF-CC-04` (desktop «Code» tab needs a paid subscription), bound to `[[tool:claude-code.access]]`.

---

## Spec notes

- **Words on screen** (instructional): 1.1 = 22 · 2.1 = 28 + labels · 3.1 = 13 + cards + requirements · 4A.1 = 14 + steps · 4A.2 = 13 + four short lines · 4A.3 = 15 · 4A.4 = 14 + cards · 4A.5 = 16 · 4B.1 = 14 · 4B.2 = 11 + chips · 4B.3 = 17 · 4C.1 = 14 + lines · 5.1 = 18 · 6.1 = 16 + checklist.
- **Phone users** take path B fully on the phone; path A and C screens show a one-line note: «هذا الطريق يحتاج كمبيوتر. احفظ مكانك وارجع له من الكمبيوتر برابط مشروعك.»
- **Open question W2:** produce one genuine Codex run of the same prompt (`LEARNING_MODEL.md` Q2) so path C can show a real result instead of «لم نجرّبه بعد».
