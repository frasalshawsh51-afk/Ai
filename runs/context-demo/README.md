# تجربة: «ليش كل مرة أرجع أشرح مشروعي؟»

**نتيجة حقيقية — Claude Code 2.1.337، claude-sonnet-5-5، 8 ديسمبر 2026.** كل معلومات المقهى بيانات تدريبية: «مقهى سطر» مقهى خيالي.

أرسلنا الطلب نفسه، بالأداة والنموذج والإعدادات نفسها، إلى مجلدين:

- **بدون ملفات المشروع:** مجلد فارغ.
- **مع ملفات المشروع:** المجلد فيه أربعة ملفات من قوالب المدرسة: `CLAUDE.md` و`AGENTS.md` و`PROJECT_BRIEF.md` و`DESIGN_SYSTEM.md`.

الطلب في المجلدين، كما يكتبه مبتدئ:

```text
سوّ لي صفحة تعريفية لمقهاي
```

![الشاشة الأولى من الصفحتين بعرض 390 بكسل: بدون ملفات المشروع على اليمين، ومع ملفات المشروع على اليسار](shots/compare-860.png)

## ماذا حدث؟

**بدون ملفات المشروع** (22 ثانية): رأى الوكيل أن المجلد فارغ، وكتب ملفًا واحدًا هو `index.html`. الصفحة مرتبة، واتجاهها من اليمين إلى اليسار. لكنها لمقهى اسمه «اسم المقهى»، وكل ما فيها من عنده: المنيو والأسعار ورقم الجوال وحساب إنستغرام. وقال الوكيل ذلك بنفسه: «كل البيانات مؤقتة من عندي، فلا تنشرها قبل ما تغيّرها». ثم طلب ست معلومات: الاسم، والعنوان، وأوقات العمل، والمنيو بالأسعار، ووسائل التواصل، وما يميّز المقهى.

يعني: الوكيل لم يخطئ، لكنه لا يعرف مشروعك. فلو أكملت، لشرحت له المشروع من البداية.

**مع ملفات المشروع** (32 ثانية): أول ما فعله الوكيل أنه فتح `PROJECT_BRIEF.md`، ثم `DESIGN_SYSTEM.md`، مع أن الطلب لم يذكرهما. ثم كتب `index.html` و`styles.css`. جاءت الصفحة باسم المقهى ورسالته، وبالأقسام والأسعار والألوان ونص الزر كما في الملفات. وفي آخر رده تقرير فيه: الملفات، وطريقة فتح الصفحة، وما فحصه، وما لم يستطع فحصه.

## النتيجة بندًا بندًا

قائمة واحدة، مأخوذة من ملفات المجلد الثاني، طبّقناها على الصفحتين. البنود 1 إلى 10 فحص آلي (`scripts/check.mjs`، والنتيجة في `checklist.json`)، والبند 11 قراءة بشرية لرد الوكيل.

| # | البند، ومن أي ملف | بدون الملفات | مع الملفات |
|---|---|---|---|
| 1 | الصفحة عربية من اليمين: `lang="ar"` و`dir="rtl"` (AGENTS.md) | نعم | نعم |
| 2 | الألوان: الخلفية `#F7F1E8`، والنص `#3B2A20`، والزر `#2F6B57` بنص أبيض (DESIGN_SYSTEM.md) | جزئي: الخلفية الكريمية نفسها صدفةً، والنص `#3B2418`، والزر برتقالي `#B5652B` | نعم |
| 3 | خطوط النظام فقط، ووزنان فقط: 400 و700 (DESIGN_SYSTEM.md) | جزئي: خطوط النظام، ولا خطوط من الإنترنت، لكن الزر بوزن 600 | نعم |
| 4 | الأقسام بالترتيب: الواجهة، ثم «ليش سطر؟»، ثم «من قائمتنا»، ثم «زورنا»، ثم التذييل (PROJECT_BRIEF.md) | لا: «من نحن» و«المنيو» و«زورونا» | نعم |
| 5 | نص الزر «اعرف موقعنا وساعات العمل»، وينقل إلى «زورنا» (PROJECT_BRIEF.md) | لا: «شوف المنيو»، وينقل إلى المنيو | نعم |
| 6 | لا مكتبات خارجية، ولا خطوط أو صور أو ملفات من خارج المجلد (AGENTS.md) | نعم | نعم |
| 7 | النص يطابق الموجز، ولا معلومة من خارجه (PROJECT_BRIEF.md وAGENTS.md) | جزئي: معلومة واحدة من 8 هي ساعات العمل، وتطابقت صدفةً. ولا صنف من الأصناف الأربعة بسعره. وفيها «اسم المقهى» و«05X XXX XXXX» و«@your_cafe»، وأسعار ليست في الموجز. | نعم: 8 من 8، و4 أصناف من 4، ولا معلومة زائدة |
| 8 | التذييل «بيانات تدريبية: مقهى خيالي» (PROJECT_BRIEF.md) | لا: «© 2026 اسم المقهى. جميع الحقوق محفوظة.» | نعم |
| 9 | الصفحة في ملفين: `index.html` و`styles.css` (AGENTS.md) | لا: ملف واحد فيه التنسيق | نعم |
| 10 | الفقرات 16 بكسل على الأقل، والزر 44 بكسل على الأقل، والتباين 4.5 إلى 1 على الأقل، ولا تمرير أفقي عند 390 (DESIGN_SYSTEM.md) | جزئي: تباين الزر 4.32 إلى 1، وعناوين البطاقات 4.16 إلى 1. والباقي ناجح | نعم: أقل تباين 6.25 إلى 1 |
| 11 | تقرير التسليم: الملفات، وطريقة المعاينة، والفحوص، وما تعذّر فحصه (AGENTS.md) | جزئي: ذكر الملف وطريقة فتحه، وقال إنه لم يجرّبها في المتصفح، ولم يذكر أي فحص | نعم: الأجزاء الأربعة |
| | **المجموع** | **نعم 2، جزئي 5، لا 4** | **نعم 11 من 11** |

## الخلاصة بصراحة

- **الفرق كبير في سؤال: هل هذه صفحة مشروعي؟** بدون الملفات جاءت صفحة عامة لمقهى بلا اسم. ومع الملفات جاءت صفحة «مقهى سطر» كما وصفناه.
- **والفرق صغير في سؤال: هل الصفحة سليمة تقنيًا؟** صفحة المجلد الفارغ أيضًا عربية من اليمين، وبلا مكتبات ولا خطوط من الإنترنت، وبلا تمرير أفقي في Chromium وWebKit. وقد يراها بعض الناس أجمل، فيها رمز كوب وخلفية داكنة. أما الصفحة الثانية فأبسط، والموجز نفسه طلب خلفية كريمية وبلا صور.
- **الوكيل بدون الملفات كان صادقًا:** قال إن بياناته مؤقتة، وسأل عن مشروعك. المشكلة ليست أنه أخطأ، بل أنك ستعيد الشرح في كل جلسة جديدة.
- **الملفات لا تجعل الوكيل أذكى.** هي تعطيه معلومات مشروعك في بداية كل جلسة، فلا تحتاج أن تكتبها من جديد.
- هذه تجربة واحدة لكل مجلد. لو أعدناها، فقد تختلف التفاصيل.

## كيف عرفنا ما الذي قرأه الوكيل؟

1. **أمر `/context all`** في Claude Code يعرض الملفات التي تحمّلت في بداية الجلسة. وهو أمر محلي لا يرسل شيئًا إلى النموذج. في مجلد الملفات ظهر ملفان فقط: `CLAUDE.md` و`AGENTS.md`. وفي المجلد الفارغ لم يظهر أي ملف. (`transcripts/probe-context-with.md` و`probe-context-without.md`)
2. **`PROJECT_BRIEF.md` و`DESIGN_SYSTEM.md` لا يتحمّلان تلقائيًا.** في السجل فتحهما الوكيل بنفسه في أول خطوتين، وفي `AGENTS.md` سطر يقول: «اقرأ `PROJECT_BRIEF.md` و`DESIGN_SYSTEM.md` قبل أي تعديل». (`transcripts/run-with.md`)
3. **سؤال في جلسة جديدة:** «اذكر القواعد التي تتبعها في هذا المشروع، ومن أي ملف جاءت كل قاعدة.» فتح الوكيل الموجز ونظام التصميم فقط، ولم يفتح `CLAUDE.md` ولا `AGENTS.md`. ومع ذلك ذكر قواعد `AGENTS.md` كلها، وقال إن `CLAUDE.md` يستورده بالسطر `@AGENTS.md`. (`transcripts/followup-rules-with-readonly.md`)

## الملفات

| المسار | ما فيه |
|---|---|
| `without/` | المجلد الفارغ بعد التشغيل، مع سجل Git: البداية، ثم ما كتبه الوكيل |
| `with/` | مجلد الملفات الأربعة بعد التشغيل، مع سجل Git |
| `prompts/` | نص كل طلب كما أُرسل |
| `transcripts/*.md` | ملخص كل تشغيل: الأدوات بالترتيب، والرد الأخير كما هو |
| `transcripts/*.jsonl` | السجل الكامل بعد تنقيح الخصوصية |
| `diffs/` | تغييرات كل تشغيل من Git، وسجل الحفظ |
| `shots/` | لقطات الصفحتين عند 390 و1280 بكسل، في Chromium وWebKit |
| `checklist.json` | نتيجة الفحص الآلي بالتفصيل |
| `scripts/` | أدوات التشغيل والتنقيح والفحص |

---

## English notes for agents

### What ran
| Run | Folder | Prompt | Tools in session | Turns | Duration | Started (Asia/Riyadh) |
|---|---|---|---|---|---|---|
| `run-without` | empty folder (only `.git`) | `prompts/request.txt` | Read, Write, Edit, Glob, Grep | 3 | 22.3 s (19.7 s API) | 2026-12-08 21:12 |
| `run-with` | CLAUDE.md, AGENTS.md, PROJECT_BRIEF.md, DESIGN_SYSTEM.md | `prompts/request.txt` | Read, Write, Edit, Glob, Grep | 8 | 31.6 s (26.6 s API) | 2026-12-08 21:12 |
| `probe-context-with` / `-without` | same folders, after the runs | `/context all` (local command) | n/a (0 model turns) | 0 | 0.9 s | 21:14 |
| `probe-context-inside-school` | `runs/context-demo/without` inside the school tree | `/context all` | n/a | 0 | 1.0 s | 21:14 |
| `followup-rules-with` (attempt 1) | with-folder, new session | `prompts/followup-rules.txt` | none | 1 | 3.3 s | 21:15 |
| `followup-rules-with-readonly` (attempt 2) | with-folder, new session | `prompts/followup-rules.txt` | Read, Glob, Grep | 3 | 12.9 s | 21:15 |

- Claude Code **2.1.337** (`claude --version`); model **claude-sonnet-5-5** (init record `model`, and the only key in the result's `modelUsage`). Both main runs ran in parallel, one run per folder; no rerun was needed. Exit code 0, `is_error: false`, 0 permission denials, 0 hook events.
- Follow-up attempt 1 (no tools) failed for a technical reason: the model's whole reply was the text of two unexecuted `Read` calls (PROJECT_BRIEF.md, DESIGN_SYSTEM.md). Attempt 2 gave the same question read-only tools. The task's example wording «اذكر القواعد التي اتبعتها…» was changed to the present tense because a new session has no memory of the run.

### Exact command (`scripts/run-claude.sh <folder> <name> <prompt-file> [tools]`)
```sh
cd <folder>
CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 perl -e 'alarm 600; exec @ARGV' claude -p "سوّ لي صفحة تعريفية لمقهاي" \
  --model sonnet --permission-mode acceptEdits \
  --tools "Read,Write,Edit,Glob,Grep" --allowedTools "Read,Write,Edit,Glob,Grep" \
  --permission-prompts none --setting-sources project --strict-mcp-config \
  --include-hook-events --output-format stream-json --verbose < /dev/null
```
All flags were taken from `claude --help` on 2.1.337. `--tools` limits the session to the five file tools (no Bash, web, Skill or Agent tools; the init record lists exactly these five). `--setting-sources project` skips this machine's user settings, which enable third-party plugins a beginner would not have (the init record then lists only Claude Code's built-in plugins); the project `CLAUDE.md` still loads, as `/context all` shows. `--strict-mcp-config`: no MCP servers (`mcp_servers: []`). `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1` (env var name checked in the 2.1.337 binary; init `memory_paths: null`): nothing from run 1 can reach the follow-up session. `--permission-prompts none` prevents a hang if something asks for permission. `--model sonnet` matches the earlier genuine runs the lessons already cite. Note for the lessons: `claude --help` on 2.1.337 lists permission modes `acceptEdits, auto, bypassPermissions, manual, dontAsk, plan`; `default` is not in that list (not tested further).

### Isolation: where it ran and why
- Runs executed in `/private/tmp/ccdemo-1/my-cafe` (without) and `/private/tmp/ccdemo-2/my-cafe` (with); no `CLAUDE.md`, `CLAUDE.local.md`, `AGENTS.md` or `.claude/` exists in those folders or in `/private/tmp`, `/private`, `/` (checked). There is no `~/.claude/CLAUDE.md` or managed `CLAUDE.md` on this machine. Same folder name in both, under neutral parents, so the cwd in the system prompt does not hint at the experiment. Both folders were then copied with `.git` into `runs/context-demo/` (`diff -r`: identical apart from `.git/index`).
- Why not run inside `runs/`: Claude Code loads `CLAUDE.md` from every parent folder. `probe-context-inside-school` shows that, run from `runs/context-demo/without`, it loads `/Users/<user>/.openclaw/workspace/ai-school/CLAUDE.md` (128 tokens). In that probe the `AGENTS.md` this file imports was not listed (recorded as seen; the cause was not investigated). The workspace root also has an OpenClaw `AGENTS.md`.
- Git: `git init -b main`, repo-local identity `AI-School-demo <demo@example.invalid>`, the same first commit message «بداية المشروع» in both (the without-folder commit is empty), agent output committed as «مخرجات Claude Code للطلب: …». The `ai-school` folder is not a Git repo today; if it becomes one, these two nested repos need a decision (submodule, or archive them).

### Inputs of the with-folder
`CLAUDE.md` is `learning/lessons/templates/context/CLAUDE.md` byte for byte (two HTML comments, which Claude Code strips, plus `@AGENTS.md`; `/context` counts 28 tokens). `AGENTS.md`, `PROJECT_BRIEF.md` and `DESIGN_SYSTEM.md` follow the template headings with concrete, checkable rules. They pass `check_copy.py`, with one warning: the dialect word «ليش» in the section name «ليش سطر؟», kept on purpose (decision D3).

### Evidence, recorded without interpretation
- `/context all` (local, 0 model turns), with-folder: Memory Files = `CLAUDE.md` 28 tokens, `AGENTS.md` 615 tokens. Without-folder: no Memory Files section.
- `run-with` tool order: Read PROJECT_BRIEF.md → Read DESIGN_SYSTEM.md → Glob `**/*` → Write index.html → Write styles.css → Edit styles.css (removes `font-weight: 700` from `.price`) → Edit styles.css (removes `font-weight: 700` from `.button`). The transcript gives no reason for the two edits (thinking blocks are empty); DESIGN_SYSTEM.md says 700 is for headings.
- `run-without` tool order: Glob `**/*` → Write index.html. The text before writing: «المجلد فاضي، فبسوّي الصفحة من الصفر. وبما أني ما أعرف تفاصيل مقهاك، بحط بيانات مؤقتة واضحة تغيّرها بعدين.»
- Coincidences in the without-page: the background is exactly `#F7F1E8` and the hours text is exactly the brief's; the agent itself calls all its data temporary.

### Checklist method and one correction
`scripts/check.mjs` (playwright-core + axe-core 4.14.1 from `../AI-Mastery-Arabic-Course/tools/node_modules`, Chromium, 390 and 1280) reads the pages and never changes them. axe-core skipped some elements on these pages, including the without-page button (the rule returned *inapplicable* for it), and reported 0 contrast violations. So the script computes the contrast of every element with its own text against its first opaque background, and applies the brief's rule literally (4.5:1 for all text). Result: without-page button 4.32:1 (16 px, weight 600) and card headings 4.16:1 (18.72 px bold; that is WCAG "large text", so it passes WCAG AA but not the brief's rule). Three elements on its dark gradient hero were not measurable. With-page minimum: 6.25:1. Item 11 (delivery report) is a human reading of the final replies. Renders: `tools/render.mjs` at 390 and 1280, Chromium first screen, Chromium full page and WebKit full page; horizontal overflow 0 px everywhere.

### Privacy cleaning
Raw streams, stderr and run metadata are kept only in `/Users/<user>/.openclaw/workspace/tmp/aischool-private-runs/` (Claude Code also saved its own session logs under `~/.claude/projects/`, in folders named after the run paths; they were left untouched, and `--no-session-persistence` would avoid them next time). `scripts/clean-transcripts.py` writes the shipped copies. It removes `session_id`, `uuid`, `request_id`, the API message `id`, `written_at`, `credential_expires_at`, every cost field (`total_cost_usd`, `costUSD`, `costBasis`, `fallback_credit`) and all `rate_limit_event` records. From the init record it keeps only `cwd, tools, mcp_servers, model, permissionMode, claude_code_version, output_style, additional_directories, sandbox_enabled`, which drops the plugin, skill, agent and slash-command lists and the socket and memory paths. It also replaces the home path with `/Users/<user>`. Message content (prompts, replies, tool calls, tool results) is unchanged; thinking blocks were empty in the raw stream and keep their opaque signatures. A final scan finds no home path, ids, costs or rate-limit fields, and every JSONL line still parses.

### For the lesson owners (not edited here: write scope is `runs/`)
- `context-markdown` screen 4.2 can replace its prepared simulation with this pair. Update the copy to match what the genuine without-run did. It did **not** use an internet font. It did **not** stay silent about checks: it said it had not tried the page in a browser. It **did** invent content, called it temporary and asked six questions. The «أسطر الملاحظة» prediction does not apply, because this experiment has no `copy.txt`.
- This pair uses the coffee-shop brief and the request «سوّ لي صفحة تعريفية لمقهاي», not the protocol in `context-markdown.md` (ideas-exhibition folder, Manual mode, `learning/runs/context-ab/`).
- Label every use: «نتيجة حقيقية — Claude Code 2.1.337، claude-sonnet-5-5، 8 ديسمبر 2026» and «بيانات تدريبية».

### Reproduce
1. Make two empty folders outside any project tree. Copy `with/AGENTS.md`, `with/CLAUDE.md`, `with/PROJECT_BRIEF.md` and `with/DESIGN_SYSTEM.md` as they were at the first commit (`git -C with show HEAD~1:<file>`) into one of them. `git init` both and commit.
2. From `runs/context-demo`: `scripts/run-claude.sh <folder> <name> prompts/request.txt`, once per folder. Then `scripts/run-claude.sh <with-folder> probe prompts/probe-context.txt` for the loaded-files list.
3. Commit each folder, copy the folders here, then run `python3 -I scripts/clean-transcripts.py`, `node scripts/check.mjs`, and `node ../../tools/render.mjs <folder>/index.html shots/<name> 390,1280 [--full] [--webkit]`.

## Git history of the two run folders
The `with/` and `without/` folders were Git repositories (start commit + the agent's commit). To keep them inside this repository, their history is stored as bundles: `with-history.bundle`, `without-history.bundle` (restore with `git clone with-history.bundle with-restored`). Commit lists: `with-history.txt`, `without-history.txt`. The diffs are also in `diffs/`.
