# CONTENT_GUIDELINES: how the school writes

Owner: learning-design track (Phase Two). Created 2026-12-08. This file is the authoritative source for writing rules (see the table in `AGENTS.md`). It covers register, word budgets, terminology, labels for simulations and real outputs, tool facts, numbers and RTL, and the copy check. Visual rules (colours, fonts, spacing) belong to `DESIGN_SYSTEM.md` after Phase One. Tool facts themselves belong to `research/tools/`.

Evidence IDs such as `C8` or `VF-CC-27` point to `../AI-Mastery-Arabic-Course/sources/research/learning-design.md` and `../AI-Mastery-Arabic-Course/sources/verified-facts.md` (both checked 2026-12-08).

---

## 1. Who we write for

One reader: an Arabic speaker, often Saudi, who has an idea and no technical training. Assume a 15-year-old reading level (directive §5) and assume a phone. The reader is curious, short on time, and slightly afraid of looking stupid. Every screen answers one question for that reader: **what do I do next?** (directive §6).

The voice is an experienced creative mentor sitting next to the learner: warm, direct, practical, never academic and never salesy. It talks to the learner, not about the product. Conversational style helps learning (`C8`); conversational here means clear and direct, not slang.

## 2. Register (decision D3)

| Where | Register | Example |
|---|---|---|
| Hooks, screen headings, buttons, chooser questions | Light Saudi phrasing allowed, at most one dialect word per line | «خلّنا نبني أول موقع لك» (owner's example) · «ليش كل مرة أرجع أشرح للذكاء الاصطناعي مشروعي من البداية؟» (directive §13) · «ما أعرف من وين أبدأ» |
| Explanations, steps, feedback that teaches | Simple, clear فصحى | «وكيل البرمجة يقرأ ملفات مجلدك، ثم يكتب الصفحة ويعدّلها بحسب طلبك.» |
| Safety, privacy, age, licences, tool facts | Simple فصحى only, no dialect, no jokes | «لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.» |
| Prompts the learner copies | فصحى, because tools and other Arab readers must understand them | «أريد صفحة تعريفية لمقهى صغير في الرياض.» |

Rules:
1. Dialect words that fit hooks and buttons: خلّنا، وش، ليش، الحين، أبي، تبي، وين، كذا، يلا، وريني. Never use them in a sentence that teaches, warns or states a fact.
2. One dialect word per line is enough. Two make the line feel forced.
3. Prefer first-person buttons, because Arabic first-person verbs are the same for women and men: «أبدأ»، «جرّبتها»، «كمّلت». Instructions use the singular imperative («اكتب»، «اختر»). See open question Q1 in `learning/LEARNING_MODEL.md` §11 about a feminine form of address.
4. Never write about AI as if it thinks or understands. Say what it does: «الأداة تولّد إجابتها من أنماط في بيانات ضخمة، لذلك قد تكون مقنعة وخاطئة في الوقت نفسه.» (recommended wording, `C25`).
5. Never promise ease, speed or results we did not observe. Show the step instead of calling it easy.
6. No company talk. The school never says what it is proud of or what it believes. It shows what the learner gets.

## 3. Word budgets

The budgets match the tags of the copy checker (`check_copy.py`), so lesson scripts can tag each Arabic line and the checker enforces the limit.

| Element | Checker tag | Max words | Notes |
|---|---|---|---|
| Screen heading | `[h]` | 8 | No full stop. One idea. |
| Sub line under a heading | `[sub]` | 20 | One sentence. |
| Button | `[cta]` | 3 | A verb or a first-person phrase. |
| Chip, tab, short label | `[label]` | 4 | No full stop. |
| Card | `[card] title \| body` | 5 / 12 | Title, then one line. |
| Text on an image or preview | `[os]` | 6 | Large, high contrast. |
| Feedback or system message | `[ui]` | 14 | What happened, then what to do. |
| Expandable answer («ليش؟») | `[faq]` | 40 | Opens only on request. |
| Body paragraph | `[body]` | 45 per paragraph | Sentences of 20 words or fewer. At most two paragraphs per screen. |

Per-screen totals for each of the seven lesson steps are in `learning/LEARNING_MODEL.md` §3. Words the learner types, prompts inside a copy box and stored real outputs do not count toward the screen budget, because they are material to study, not instructions. A stored output longer than 120 words shows a marked excerpt first and the full text behind «اعرض الرد كاملًا».

When a screen does not fit its budget, cut an idea or move it to «للتعمّق». Never shrink the type or the spacing to make text fit.

## 4. Screen-writing rules

1. **One idea and one primary action per screen** (directive §22). A second action is always secondary in weight («تخطَّ»، «اعرض الحل»).
2. **Show before telling.** The result, picture or interaction comes first; the sentence explains what the learner is looking at (`C7`, multimedia and coherence).
3. **Put the words next to the thing they explain.** Annotate inside the preview or screenshot with numbered markers; no separate legend (`C4`).
4. **Do not repeat what the picture already says** (`C5`).
5. **Name a part before the learner must use it.** At most five new terms per lesson, each shown at first use (`C7`, pretraining).
6. **Every screen ends with the next step.** The last line or the button says exactly what happens next: «الخطوة الجاية: نفتح الصفحة على الجوال».
7. **Honest time.** Each lesson card shows its measured or estimated minutes. Estimates are marked as estimates until real reading times exist (`C19`, `C20`).
8. **Quizzes are practice, not exams.** Say «سؤال سريع يثبّت الفكرة»، never «اختبار» (`C14`, recommended wording).

## 5. Terminology

Use the Arabic term, with the English in brackets at its first use in each lesson: «البرومبت (Prompt)». After that, Arabic only. English interface labels appear exactly as on screen, isolated left-to-right (§9). Tool and file names are never translated: Claude Code، Codex، ChatGPT، `AGENTS.md`.

| Arabic | English | Plain meaning to give the learner | First lesson |
|---|---|---|---|
| البرومبت | Prompt | الطلب الذي تكتبه للأداة لتحصل على نتيجة | ai-intro |
| مساعد المحادثة | Chat assistant | أداة تكتب لها في محادثة فتردّ عليك، مثل Claude أو ChatGPT | ai-intro |
| السياق | Context | ما تشرحه للأداة عن العمل: لمن هو، ولماذا، وما المتوفر لديك | ai-intro |
| المعلومة المختلقة | Hallucination | معلومة تكتبها الأداة بثقة، وهي خاطئة أو غير موجودة في مصادرك | ai-intro |
| التحقق | Verification | أن تقارن النتيجة بالمصدر قبل أن تستخدمها | ai-intro |
| الموجز | Brief | صفحة قصيرة تجمع الهدف والجمهور والرسالة والقيود | website-01 |
| الصفحة التعريفية | Landing page | صفحة واحدة لهدف واحد، تدعو الزائر إلى فعل واحد | website-01 |
| الدعوة إلى الإجراء | Call to action (CTA) | الزر أو العبارة التي تطلب من الزائر فعلًا واحدًا | website-01 |
| وكيل البرمجة | Coding agent | وكيل يعمل داخل مجلد مشروعك: يقرأ الملفات ويكتبها ويشغّل الأوامر بإذنك | website-02 |
| المجلد | Folder | مكان على جهازك يجمع ملفات مشروع واحد | website-02 |
| الطرفية | Terminal | نافذة نصية تكتب فيها أوامر للحاسوب | website-02 |
| المعاينة المحلية | Local preview | أن تفتح الصفحة من ملف على جهازك في المتصفح قبل أي نشر | website-02 |
| الأذونات | Permissions | ما يُسمح للأداة أن تقرأه أو تكتبه أو تشغّله | website-02 |
| التصميم المتجاوب | Responsive design | صفحة تبقى مقروءة وسهلة على الجوال والحاسوب | website-03 |
| الفرق بين نسختين | Diff | عرض يبيّن الأسطر المحذوفة والمضافة بين نسختين | website-03 |
| Git | Git (version control) | برنامج يحفظ نسخًا من ملفاتك لتعود إليها | website-02 |
| ملف Markdown | Markdown file | ملف نصي بعلامات بسيطة مثل `#` للعنوان و`-` للقائمة | context-markdown |
| ملف التعليمات | Instruction file | ملف تقرؤه أداة معيّنة تلقائيًا في بداية كل جلسة، مثل `CLAUDE.md` | context-markdown |
| قواعد المشروع | Project rules | تعليمات ثابتة للوكيل: ماذا يفعل، وماذا يتجنب، وكيف يسلّم | context-markdown |
| الاتجاه البصري | Visual direction | وصف قصير لشكل الصور: الألوان والعناصر والإضاءة والتكوين | visual-01 |
| لوحة الألوان | Color palette | مجموعة ألوان قليلة ثابتة يستخدمها المشروع | visual-01 |
| المرجع البصري | Visual reference | صورة تلهمك بضوئها وألوانها وترتيبها، ولا تصير جزءًا من عملك | visual-01 |
| التكوين | Composition | ترتيب العناصر داخل الإطار، وأين تبقى المساحة الفارغة | visual-02 |
| نسبة الأبعاد | Aspect ratio | العلاقة بين العرض والارتفاع، مثل 1:1 أو 9:16 | visual-03 |
| التباين | Contrast | الفرق في الإضاءة بين لون النص ولون خلفيته | visual-01 |
| الترخيص | License | الإذن المكتوب الذي يحدد كيف تستخدم مادة يملكها غيرك | visual-01 |

Most definitions above come from the previous course glossary (`../AI-Mastery-Arabic-Course/manuscript/appendices/glossary.json`). Add a new term here before a lesson uses it.

Words to avoid: «سحري»، «بضغطة زر»، «يفهمك»، «يفكّر مثلك»، «احترافي» as empty praise, «رحلة» for a lesson sequence (say «المسار» or name the steps), «منصة متكاملة». The checker lists more (§12).

## 6. Labels for AI outputs, simulations and templates

Every block that shows a result carries exactly one of these labels, visible without hovering, at the start of the block, in text (an icon alone is not enough), and readable by screen readers.

| Label (Arabic, on screen) | Use it when | Required metadata |
|---|---|---|
| «نتيجة حقيقية: [الأداة] · [النموذج] · [التاريخ]» | A stored output that a real tool produced | Tool and version, model, date, run ID, path to the stored file. Show the output unedited; a cut is marked with «…» and noted in the spec |
| «محاكاة مُعدّة» | We wrote the content to show a representative behaviour, or reconstructed a tool screen | Nothing pretends to be live. Never attach a model name. Add one line on what it represents |
| «من قالب داخل المدرسة» | Output assembled by our own code from the learner's input (prompt studio, preview from a template) | Say that no AI is involved: «تجميع آلي من قالب، بدون ذكاء اصطناعي» |
| «فحص آلي بسيط» | Rule-based feedback on the learner's text | The rule list lives in the lesson spec |
| «بيانات تدريبية» | Any fictional project data (معرض الأفكار، مقهى الركن) | Once per screen that uses the data |

Labels for images: «صورة فوتوغرافية: [المصوّر] · [المصدر] · [الترخيص]»، «رسم بالكود من المدرسة»، «رسم: [اسم المصمم]»، «صورة مولّدة: [الأداة] · [النموذج] · [التاريخ]». Every external image is recorded in `brand/assets/ASSET_REGISTER.md`.

«رسم بالكود من المدرسة» means an illustration drawn as SVG code, not made by an image model. When an AI agent wrote that code, as for every illustration reused from the previous course (`../AI-Mastery-Arabic-Course/sources/licenses.md` §4), its «كيف انصنع؟» line says so: «رسمناه بكود SVG، لا بمولّد صور. كتب الكود وكيل ذكاء اصطناعي بتوجيه منّا.» Never call such an image «أصلي» or hand-made without that line. «رسم: [اسم المصمم]» is only for work drawn by a named person.

Labels for prompts the learner copies (prompt studio, prompt cards):

| Label | Use it when |
|---|---|
| «جرّبناه: [الأداة] · [النموذج] · [التاريخ]» | The prompt (or the exact filled version shown) was run and its output is stored. Link to the run |
| «لم نجرّبه بعد» | Written by us, not yet run in that tool. Codex prompts carry this label until a real Codex run exists |
| «من قالب داخل المدرسة» | Assembled live from the learner's fields |

The label «جرّبناه» belongs only to the exact text that was run. A prompt filled from a tested template (for the learner's own project, or a second fictional project) is labelled «من قالب داخل المدرسة» or «لم نجرّبه بعد», and may add one line that names the tested original and its run: «القالب نفسه جرّبناه على معرض الأفكار: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026».

Wording rule for stored runs: say what was run, how, and when. Example from the previous course: the chat runs used «Claude Code في وضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude». The label must say that, not «محادثة Claude».

Never write «الذكاء الاصطناعي يكتب الآن» or show a typing animation over prepared content. A prepared simulation may animate (reveal line by line) only if the label stays visible and reduced-motion users get the full text at once.

## 7. Tool facts

1. **Never invent** a price, age, country, limit, button name, menu path or feature.
2. **Bind, do not hard-code.** Lesson copy refers to tool facts with a placeholder that the app fills from `research/tools/tools.json`: `[[tool:<tool-id>.<field>]]`, for example `[[tool:claude-code.min_age]]`. The lesson spec writes the value verified on 2026-12-08 next to it, with its `VF-` ID, so reviewers can read the screen today.
3. **Prices never appear in lessons.** The tool card shows them with the check date.
4. **Age before any account step.** Every screen that sends the learner to create an account shows the minimum age first, and offers the no-account path on the same screen.
5. **«Changes often» facts carry the date** on screen: «تحققنا منها في 8 ديسمبر 2026». The app reads `checked_on` from the tool record.
6. **Exact strings** (install commands, permission flags, menu names) come from the tool record, never from memory. If the record is missing, the screen shows the official documentation link instead.
7. **Lesson copy explains; the tool card informs.** A lesson says why this tool fits this task. The card (directive §19) holds access, plans, install steps, limits and documentation.

Placeholder fields follow the tool records in `research/tools/tools.json` (tool IDs and keys as written there, checked 2026-12-08). The app reads the field's `value` (or its Arabic note) and the record's `verified_on`.

| Placeholder field | Key in `tools.json` | Meaning |
|---|---|---|
| `min_age` | `min_age` | Minimum age from the provider's terms |
| `account_required` | `account_required` | Whether an account or a paid plan is needed |
| `access` | `access` | Where the learner opens the tool (web, desktop, terminal, IDE) |
| `install.macos` · `install.windows_powershell` · `install.check` · `install.start` | `install` | Official install, check and start commands, copied from the vendor page |
| `official_docs_url` | `official_docs_url` | Official documentation link |
| `licensing` | `licensing` | Licence terms for media and output |
| `saudi_availability` | `saudi_availability` | Availability in Saudi Arabia |
| `verified_on` | `verified_on` | Date the record was last verified |
| `instruction_files` | proposed, not in `tools.json` yet | Which instruction files the tool reads automatically, and when. The verified source today is `research/tools/INSTRUCTION_FILES.md` §1 |
| `ui.<name>` | proposed, not in `tools.json` yet | An exact interface string used inside a simulation, for example `ui.manual_mode` |

Tool IDs in use: `claude`, `chatgpt`, `claude-code`, `openai-codex`, `chatgpt-images`, `unsplash`, `coolors`, `higgsfield`, `adobe-firefly`, `openclaw`.

**Missing field rule.** If a placeholder has no value at build time, the screen never shows the raw placeholder. A fact falls back to «راجع الصفحة الرسمية» with the official link; an interface string inside a simulation falls back to a plain Arabic description, for example «الوضع اليدوي يعمل».

## 8. Training data and privacy

1. Fictional projects carry the label «بيانات تدريبية»: «معرض الأفكار» (from the previous course, reused with its genuine runs) and «مقهى الركن» (new, for the visual path).
2. The school never asks for a name, email, phone number or photo of the learner.
3. Fields that accept free text show this line once: «لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.»
4. Everything the learner types stays in the browser (see `learning/LEARNING_MODEL.md` §7). Say so in one line where the learner first types: «ما تكتبه يبقى في متصفحك فقط.»
5. Teach the privacy rule before the first real tool use: some providers have people who review chats (`C43`, Gemini).

## 9. Numbers, dates, punctuation and direction

- **Digits:** Western digits (0–9) everywhere, as in the previous course, because learners must match numbers in tool interfaces (`C36`). Never mix digit systems in one file. This is reversible if Phase One typography decides otherwise.
- **Agreement:** 3 to 10 take the plural («5 مشاريع»), 11 to 99 take the singular («30 مشروعًا»).
- **Dates and times:** «8 ديسمبر 2026»، «4:00 م».
- **Punctuation:** Arabic comma «،», semicolon «؛» and question mark «؟». Quotes in «». No space before punctuation. No long dashes inside Arabic sentences; use «،» or «:». At most one exclamation mark per lesson, and never in feedback about a mistake.
- **Direction:** pages use `lang="ar" dir="rtl"`. Every English label, file name, path, URL or command inside Arabic text is isolated with `<bdi>` or `dir="ltr" lang="en"` (`C38`–`C40`). Prompt and code blocks set their own direction: Arabic prompts `dir="rtl" lang="ar"`, English prompts and code `dir="ltr" lang="en"`.
- **Typography in copy:** never justify Arabic text and never letter-space it (`C33`, `C37`). Emphasis is by weight, not italics.

## 10. Feedback copy

Feedback is **immediate, specific and kind**:

1. **Immediate:** it appears where the learner acted, without a page change.
2. **Specific:** it names what the learner did, using their own words where possible, and what is still missing.
3. **Kind:** it never says «خطأ»، «فاشل» or «للأسف». It starts with what works.
4. **Short:** at most 14 words (`[ui]`).
5. **Forward:** it ends with one next action.
6. **Never blocks:** after two tries the learner sees «اعرض مثالًا»، and they can always continue.

| Situation | Write | Do not write |
|---|---|---|
| Right | «تمام، ذكرت الجمهور. الآن حدّد شكل النتيجة.» | «إجابة صحيحة! +10» |
| Partly right | «الجمهور واضح. بقي الطول: كم سطرًا تريد؟» | «إجابة ناقصة» |
| Off track | «هذا يصف المقهى، لا الصورة. ماذا يظهر في الصورة؟» | «خطأ، حاول مرة أخرى» |
| Second miss | «خذ مثالًا جاهزًا، ثم عدّله بكلماتك.» | «انتهت المحاولات» |

## 11. Saying the right thing about AI

Reused from the recommended wording in `learning-design.md`:

| Topic | Say | Never say |
|---|---|---|
| How AI works | «الأداة تولّد إجابتها من أنماط في بيانات ضخمة، لذلك قد تكون مقنعة وخاطئة في الوقت نفسه.» | that AI understands you or thinks like you |
| Verification | «قبل أن تستخدم أي نتيجة: هل أقبلها، أعدّلها، أم أرفضها؟ ولماذا؟» | that results are accurate, or to paste them directly |
| Arabic quality | «جودة العربية تختلف من أداة لأخرى ومن موضوع لآخر؛ راجع اللغة والمعلومة دائمًا.» | that the tool writes Arabic exactly like a person |
| Privacy | «لا تكتب في أي أداة معلومة لا تريد أن يراها شخص آخر.» | that chats are fully private |
| Age | «لكل أداة حدّ أدنى للعمر في شروطها؛ تحقّق منه قبل إنشاء حساب.» | that the school's reading level means any tool is allowed |
| Learning evidence | «الدروس قصيرة لتناسب وقتك.» | scientific claims or effect sizes |

## 12. The copy check

Run on every file in `learning/` and on this file:

```
python3 ~/.openclaw/agents/main/agent/workshop-skills/sharp-arabic-copy/scripts/check_copy.py <file> --type any
```

- **Errors: zero.** The checker's error list covers empty openers, calques, inflated claims and over-budget tagged lines.
- **Warnings:** fix them, except dialect warnings on `[h]`, `[cta]`, `[label]` and hook lines, which D3 allows. A dialect warning on a teaching line is a real problem.
- In lesson scripts, tag each on-screen Arabic line with the checker's tags (`[h]`, `[sub]`, `[cta]`, `[label]`, `[card]`, `[os]`, `[ui]`, `[faq]`, `[body]`). Never use the block tags `[section]`, `[page]`, `[pkg]` or `[post]` in Markdown specs, because they swallow the lines that follow.
- The checker does not judge truth or taste. A reviewer still reads every screen against §2, §6 and §7.
