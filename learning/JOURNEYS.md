# JOURNEYS: the first five minutes, step by step

Owner: learning-design track (Phase Two). Created 2026-12-08. Each journey below is a timing walk-through for a first-time visitor, built from the screen specs in `lessons/`. All times are **estimates** (reading at a beginner's pace, typing on a phone keyboard, no hesitation counted beyond what the screen asks). They must be replaced by measured times from a pilot (`LEARNING_MODEL.md` Q3); nothing here claims human testing.

Directive §28 asks for a meaningful first learning experience within about five minutes, and says a first-time learner must be able to: understand where to begin, select a path, complete a first interaction, understand the next step, copy and adapt a useful prompt, identify an appropriate tool, and complete a small practical project. The last section maps those abilities to the journeys.

## Summary

| Journey | Entry | First visible success | At |
|---|---|---|---|
| (a) Beginner website | Homepage → «بناء المواقع» | The learner's own page layout on a phone screen, with their idea, facts and button | **3:45** |
| (b) Intro visual design | Homepage → «تصميم الصور والهوية» | The learner's visual direction card for a coffee promo: purpose, message, reference, palette | **3:55** (3:40 when opened directly) |
| (c) Interactive AI introduction | Homepage → «ما أعرف من وين أبدأ» → `ai-intro` | A clear six-part request assembled, each part linked to what it changed in a real output | **4:00** (3:30 when opened directly) |
| (d) Markdown and project rules | Homepage → «الوكلاء الأذكياء» → `context-markdown` | The learner's first Markdown file, rendered live | **2:55** |
| (e) Prompt studio | Header → «استوديو البرومبت» | A complete, structured prompt of their own, copied | **2:45** (prompt complete at 2:03) |
| (f) Tool directory from a lesson | Any lesson step 3 → tool chip | Tool facts with their check date, without losing the lesson | under 1 s to open; 20–40 s to read |

---

## (a) The beginner website journey

**Visitor:** first visit, on a phone, no account anywhere, has a small business idea.
**Lesson:** `lessons/website-01.md`.

| # | Screen | The learner does | Sees | s | Total |
|---|---|---|---|---|---|
| 1 | Homepage | Reads the question, taps «بناء المواقع» | Seven destinations, the website card shows a real agent-built page | 15 | 0:15 |
| 2 | 1.1 النتيجة | Looks, may switch phone/desktop, taps «أبي أبني مثلها» | The real «معرض الأفكار» page, labelled as a real Claude Code result | 15 | 0:30 |
| 3 | 2.1 الفكرة | Reads one sentence, sees the three parts marked on the page | «أنت تصف، والوكيل يكتب، وأنت تراجع»; العنوان، الوصف، الزر | 30 | 1:00 |
| 4 | 3.1 الأداة | Reads the strip | «هذا الدرس لا يحتاج حسابًا» | 15 | 1:15 |
| 5 | 4.1 فكرتك | Taps an example or types one line | Feedback that the idea is clear | 45 | 2:00 |
| 6 | 4.2 الجمهور والفعل | Picks an audience and one action; the button text is suggested | «اقترحنا لك نص زر» | 55 | 2:55 |
| 7 | 4.3 صفحتك | Adds one or two facts (place, hours) | **Their page in a phone frame: title, facts, button.** Labelled «من قالب داخل المدرسة» | 50 | **3:45** ✔ first success |
| 8 | 5.1 حسّن | Compares «اضغط هنا» with their own button, chooses | The clearer button, and why | 45 | 4:30 |
| 9 | 5.2 ملفاتك | Opens one file, copies or downloads | `brief.md`, `copy.txt`, `AGENTS.md`, `CLAUDE.md` and a build prompt made from their answers | 40 | 5:10 |

**What next is always visible:** the finish card names `website-02` («أول صفحة حقيقية») with two ways in: Claude Code on a computer, or the ready files from a genuine run on any device.

**The next ten minutes (`website-02`).** With no account, path B reaches a real agent-built page at **2:50** into the lesson (prompt → real reply → the files it wrote → the page opens). With Claude Code already installed, path A reaches the learner's own page at about **5:30** (open the folder in Manual mode, paste the prompt, the agent works for about a minute, approve, open `index.html`); a first install adds 3–5 minutes once. Then `website-03` (find a real problem by eye at **2:30**, then diagnose before fixing) and `website-04` (delivery note at **3:00**).

**Branches.**
- On a phone, the learner finishes `website-01` and path B of `website-02` fully; for path A, «انسخ رابط مشروعك» carries their answers to a computer without an account.
- Under 18 or without a paid plan: path B (ready files) or path C (Codex, whose age and plan rules differ; shown before any account step).

---

## (b) The intro visual design journey (coffee-shop promo)

**Visitor:** first visit, on a phone, runs or wants to promote a small shop.
**Lesson:** `lessons/visual-01.md` (purpose → references → palette), continued in `visual-02.md` (visual prompt → composition) and `visual-03.md` (fix one problem → sizes → Arabic text). Training project «مقهى الركن» (بيانات تدريبية).

Timing from the delivered script (`lessons/visual-01.md`, lesson clock plus 15 s on the homepage):

| # | Screen | The learner does | Sees | s | Total |
|---|---|---|---|---|---|
| 1 | Homepage | Taps «تصميم الصور والهوية» | The card's promo result | 15 | 0:15 |
| 2 | 1.1 النتيجة | Looks at the finished promo, may switch sizes | The promo in 1:1, 4:5 and 9:16, labelled by its real source | 15 | 0:30 |
| 3 | 2.1 الفكرة | Reads one line, taps up to four diagram nodes | One message, for one viewer, in about one second | 30 | 1:00 |
| 4 | 3.1 الأداة | Reads the strip | No account needed; references from licensed photos; the palette is made in the school | 15 | 1:15 |
| 5 | 4.1 الهدف والرسالة | Taps a purpose, taps or types a message of 6 words or fewer | Their message | 40 | 1:55 |
| 6 | 4.2 المرجع | Picks 1 of 3 reference photos, taps two or more qualities | Their reference and what they like in it | 50 | 2:45 |
| 7 | 4.3 الألوان | Reads four colours and the contrast line, may swap one | A palette from their reference, with text contrast stated in words | 70 | **3:55** |
| 8 | 4.4 اتجاهك البصري | Sees the card, saves it | **Their visual direction card: purpose, message in their palette, reference, qualities** | 20 | 4:15 ✔ first success appears at **3:55** |
| 9 | 5.1 حسّن | Moves a before/after slider: busy versus one focus | One improvement | 30 | 4:45 |
| 10 | 5.2 حسّن بطاقتك | Picks one main element and the quiet space for the message | Their card, improved | 30 | 5:15 |
| 11 | 5.3 | Sees their card before and after | Saved to «أعمالي» | 15 | 5:30 |

**What next:** `visual-02` builds the image prompt from the direction card and evaluates composition; `visual-03` fixes one problem, crops for 1:1, 4:5 and 9:16, and adds the Arabic headline outside the generated image.

**Honesty points:** a reference photo is for inspiration, never the final promo; generated images for the coffee shop are produced and labelled before launch, or replaced by an SVG illustration labelled «رسم بالكود من المدرسة» (`LEARNING_MODEL.md` Q2).

---

## (c) The interactive AI introduction

**Visitor:** first visit, has never used ChatGPT or Claude, does not know where to start.
**Lesson:** `lessons/ai-intro.md`. Every output shown is a genuine stored run (Claude Code without tools standing in for a Claude chat, claude-sonnet-5-5, 8 December 2026), not a simulation; only one planted-error quiz item is a labelled simulation.

| # | Screen | The learner does | Sees | s | Total |
|---|---|---|---|---|---|
| 1 | Homepage | Taps «ما أعرف من وين أبدأ» | The chooser sheet | 10 | 0:10 |
| 2 | Chooser | Answers three questions: idea / never used AI / phone | One question per screen | 25 | 0:35 |
| 3 | Result | Reads «مقترح لك», taps «أبدأ الدرس» | `ai-intro` with its why line | 10 | 0:45 |
| 4 | 1.1 النتيجة | Switches between two tabs | Two requests, two real outputs, five seconds apart | 20 | 1:05 |
| 5 | 2.1 الفكرة | Reads one marked sentence | The tool says it assumed | 30 | 1:35 |
| 6 | 3.1 الأداة | Reads the strip | No account needed; ages in the tool sheets | 15 | 1:50 |
| 7 | 4.1 التخمينات | Taps the sentences with no basis in the facts card | Feedback per sentence | 60 | 2:50 |
| 8 | 4.2 الطلب الواضح | Adds six parts one by one | **Each part lights up what it changed in the real strong output** | 70 | **4:00** ✔ first success |
| 9 | 4.3 طلبك | Picks an example idea, fills six short fields | Their own request assembled, with rule-based hints | 75 | 5:15 |
| 10 | 5.1 حسّن | Answers which part changed | A real one-change follow-up | 45 | 6:00 |

Opened directly (for example from «كتابة المحتوى»), the first success arrives at **3:30**.

**What next:** the finish card offers «خلّنا نبني أول موقع لك» (`website-01`).

---

## (d) The Markdown and project-rules lesson

**Visitor:** has used AI tools a lot and is tired of re-explaining their project (chooser rule R2), or arrives from «الوكلاء الأذكياء», or comes after `website-04`.
**Lesson:** `lessons/context-markdown.md` (Level 2).

| # | Screen | The learner does | Sees | s | Total |
|---|---|---|---|---|---|
| 1 | Homepage | Taps «الوكلاء الأذكياء» | Destination page with two working entries | 15 | 0:15 |
| 2 | Destination page | Taps «ملف القواعد» | `context-markdown` | 15 | 0:30 |
| 3 | 1.1 النتيجة | Taps the two rule markers | A real agent run: the first file it read was `AGENTS.md`, and it followed two rules found only there | 20 | 0:50 |
| 4 | 2.1 الفكرة | Reads the owner's question and three file cards | «ليش كل مرة أرجع أشرح للذكاء الاصطناعي مشروعي من البداية؟» | 40 | 1:30 |
| 5 | 3.1 الأداة | Reads the strip | The editor is in the school; no account | 15 | 1:45 |
| 6 | 4.1 اكتب | Adds a `#` heading and one `-` rule | **Their own Markdown rendered live** | 70 | **2:55** ✔ first success |
| 7 | 4.2 مع وبدون | Predicts, then reveals | Real run with the file; labelled simulation without it | 60 | 3:55 |
| 8 | 5.1 حسّن | Rewrites one vague rule with a number | A checkable rule added to their file | 50 | 4:45 |
| 9 | 5.2 كل معلومة في ملفها | Sorts eight facts into three files | Brief, design system, agent rules | 50 | 5:35 |

**What next:** templates to download and two prompts: one to draft the files with Claude or ChatGPT, one to tell the coding agent to use them.

---

## (e) The prompt studio

**Visitor:** any learner; the studio is reachable from the header on every page, from step 6 of lessons («افتح في الاستوديو»), and from the destination pages for video, content and agents.
**Spec:** `lessons/prompt-studio.md`. No AI runs inside the studio (decision D4); every assembled prompt is labelled «من قالب داخل المدرسة».

Timing from the delivered spec (`lessons/prompt-studio.md` §8), goal «صفحة موقع», on a phone:

| # | Screen | The learner does | Sees | s | Total |
|---|---|---|---|---|---|
| 1 | Homepage bar | Taps «افتح الاستوديو» | Nine goal cards in three groups | 6 | 0:06 |
| 2 | 1 Goal | Taps «صفحة موقع» | The first of five short fields | 15 | 0:21 |
| 3 | 2.1 What | Taps an example, edits two words | Field accepted | 30 | 0:51 |
| 4 | 2.2 Audience | Types four words | Field accepted | 20 | 1:11 |
| 5 | 2.3 Style | Taps an example | Field accepted | 12 | 1:23 |
| 6 | 2.4 Must contain | Types six words; a hint asks for a number; adds one | Field accepted | 28 | 1:51 |
| 7 | 2.5 Avoid | Taps an example, then «اعرض البرومبت» | **The complete prompt, assembled from their words** | 12 | **2:03** |
| 8 | 3 Prompt | Reads it, opens one «ليش هذا الجزء؟» note | Why the part exists | 30 | 2:33 |
| 9 | 4 Tool | Keeps Claude Code, reads what changed | Agent lines added (work in the folder, report) | 7 | 2:40 |
| 10 | 5 Copy | Taps «انسخ البرومبت» | **A complete prompt of their own, copied** | 5 | **2:45** ✔ first success |

Fast path about 1:40; slow path about 3:30; from a lesson's step 6 with prefilled fields about 1:00. For chat goals no chat tool is preselected on a first visit, because the text is identical for Claude and ChatGPT and their age rules differ.

---

## (f) How the tool directory is reached from lessons

The directory (directive §19) is a separate, verified catalogue owned by the tools-research track. Lessons reach it without leaving the lesson.

| # | Where | The learner does | Happens | Time |
|---|---|---|---|---|
| 1 | Step 3 «الأداة» of any lesson | Taps a tool chip (for example «Claude Code») | A side sheet opens with the tool record: what it does, when to use it, access, account or plan, minimum age, check date, official link | under 1 s |
| 2 | Sheet | Reads | Facts come from `research/tools/tools.json`, never from lesson copy; «تحققنا في …» shows the record date | 20–40 s |
| 3 | Sheet | Taps «البطاقة كاملة» | The full directory card opens; a sticky «ارجع للدرس» link names the lesson and step | 1 s |
| 4 | Directory card | Reads «أول تمرين عملي» | It links to the lesson screen where the tool is first used (for example `website-02` 4A.1) | — |
| 5 | Any directory page | Taps «ارجع للدرس» | The learner lands on the exact screen, with inputs kept (`lastSeen`) | 1 s |

Other entries: the prompt studio's tool switch opens the same sheet; the homepage header has «دليل الأدوات»; each directory card lists «مسارات مرتبطة» back into lessons.

Rules: the sheet traps focus while open and returns focus to the chip; the lesson never loses state; tools named in Phase Three lessons are Claude Code, Codex, Claude, ChatGPT, ChatGPT Images, Unsplash and Coolors. All seven have records in `research/tools/tools.json` (checked 2026-12-08), and every lesson placeholder resolves to a real key, except two proposed fields: `instruction_files` and `ui.manual_mode`.

---

## Directive §28 abilities, mapped

| A first-time learner can… | Where it happens | Evidence in the spec |
|---|---|---|
| understand where to begin | Homepage question, chooser | `HOMEPAGE_IA.md` §3, §6 |
| select a path | Seven destinations, chooser result | `HOMEPAGE_IA.md` §5 |
| complete a first interaction | Step 4 of every first lesson | journeys (a)–(e) |
| understand the next step | Every screen's last line or button; finish cards | `LEARNING_MODEL.md` §2 rule 4 |
| copy and adapt a useful prompt | `website-01` 5.2, `ai-intro` 4.3, the studio | journeys (a), (c), (e) |
| identify an appropriate tool | Step 3 of every lesson, tool sheets | journey (f), `website-02` 3.1 |
| complete a small practical project | `website-01` to `website-04` | journey (a) and its next ten minutes |

---

## Reconciliation with the delivered lesson files

Checked on 2026-12-08 against the delivered scripts.

| Journey | Planned first success | Delivered first success | Source |
|---|---|---|---|
| (a) Website | 3:45 | 3:45 (3:30 in the lesson) | `lessons/website-01.md` |
| (b) Visual | 3:40 to 3:55 | 3:55 (3:40 in the lesson; card saved at 4:00) | `lessons/visual-01.md` overview |
| (c) AI introduction | 4:00 | 4:00 via the chooser (3:15 in the lesson) | `lessons/ai-intro.md` |
| (d) Markdown and rules | 2:55 | 2:55 (2:25 in the lesson) | `lessons/context-markdown.md` |
| (e) Prompt studio | 2:55 | 2:45 (prompt complete at 2:03) | `lessons/prompt-studio.md` §8 |

Later lessons of each path start from their own clock: `website-02` 2:50 with ready files or about 5:30 with Claude Code installed; `website-03` 2:30; `website-04` 3:00; `visual-02` 4:30 (a complete eight-element prompt of their own); `visual-03` 5:40 (the promo in three sizes with a live Arabic message).
