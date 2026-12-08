# LEARNING_MODEL: the reusable lesson and how learners move through the school

Owner: learning-design track (Phase Two). Created 2026-12-08. Authoritative for the lesson structure, interaction catalogue, feedback rules, levels, local progress and the lesson-script format. Writing rules are in `../CONTENT_GUIDELINES.md`; the philosophy behind the model is in `EDUCATIONAL_PHILOSOPHY.md`. Nothing here decides colours, fonts or the brand name.

Evidence IDs (`C1`–`C45`) refer to `../../AI-Mastery-Arabic-Course/sources/research/learning-design.md`; `VF-` IDs to `../../AI-Mastery-Arabic-Course/sources/verified-facts.md`.

---

## 1. The lesson in one line

**A lesson is one small thing the learner makes, in seven steps, where only the first five are needed to finish.**

| # | Step (directive §8) | On-screen label | Job | Required to finish the lesson |
|---|---|---|---|---|
| 1 | See the Result | «النتيجة» | Show what they are about to make | yes |
| 2 | Understand the Idea | «الفكرة» | The one idea that makes it work | yes |
| 3 | Choose the Tool | «الأداة» | Which tool, why, and the no-account path | yes (can be one strip) |
| 4 | Try It | «جرّب» | Make the first version of their own | yes, the first success |
| 5 | Improve It | «حسّن» | One improvement, before and after | yes |
| 6 | Apply Independently | «دورك» | A short challenge with a checklist | no, tracked separately |
| 7 | Go Deeper | «للتعمّق» | Optional depth, Levels 2 and 3 | never |

Why this order works with the evidence:
- Steps 1–2 give the whole task first and name its parts before use (Merrill's problem-centred activation and demonstration, `C10`–`C11`; pretraining, `C7`).
- Step 4 is a worked example turned into a completion task on the learner's own idea (`C2`, `C3`).
- Step 5 compares a weak and a strong version, one change at a time (worked example plus self-explanation, `C2`).
- Step 6 is application and retrieval (`C11`, `C14`, `C15`).
- Step 7 is progressive disclosure, so experts are not slowed and beginners are not overloaded (`C1`, `C3`).

## 2. Global screen rules

1. One step per screen on a phone (390 px). On a desktop (1280 px) a step may sit beside its preview, but still one primary action.
2. A thin progress line always shows the seven labels with the current one marked, plus «الخطوة 4 من 7» as text for screen readers (`C7` segmenting).
3. Every screen has exactly one primary button and at most one secondary action («تخطَّ»، «اعرض مثالًا»، «أعرف هذا»).
4. The last line or the button names the next step («الخطوة الجاية: نحسّن الزر»).
5. Learner-paced only. Nothing advances by itself; animations play on request and respect reduced motion (`C6`).
6. «أعرف هذا، وديني للتمرين» appears on steps 1–3 of every lesson after the first in a path. It jumps to step 6 (expertise reversal, `C3`).
7. The learner can leave at any screen and come back to the same screen (§7).

## 3. Screen spec per step

Word budgets count the instructional words visible before anything is expanded. Tags refer to `CONTENT_GUIDELINES.md` §3.

### Step 1 · «النتيجة» (See the Result)
- **The screen does:** shows the finished result of this lesson, large, in its real context (a page in a phone frame, a promo image in a feed-sized frame, a project folder). One line says what it is and roughly how long it takes to reach.
- **Max words:** 25 (`[h]` 8 + `[sub]` 14 + `[cta]` 3), plus the result label.
- **Allowed interactions:** `ResultShowcase`, `DeviceSwitch`, `BeforeAfter` (when the lesson is about improving). Tap or keyboard to switch view; nothing to solve.
- **Feedback:** none needed.
- **Labels:** mandatory on the result: «نتيجة حقيقية: …», «محاكاة مُعدّة», «رسم بالكود من المدرسة», or a photo credit.
- **Optional (disclosure):** «كيف انصنعت؟» opens the run record: tool, version, model, date, the exact prompt, and a link to the stored files.
- **Time:** 10–20 s.

### Step 2 · «الفكرة» (Understand the Idea)
- **The screen does:** states the one idea that makes the result possible, in at most three sentences, next to one diagram or annotated preview.
- **Max words:** 45 body + `[h]`. Each diagram node reveals at most one sentence.
- **Allowed interactions:** `Diagram` (tap a node), `StepDemo` (play one step at a time), annotated `ResultShowcase` with numbered markers.
- **Feedback:** not graded. A tapped node highlights its partner in the picture (signalling, `C7`).
- **Optional:** one «ليش؟» answer (`[faq]`, 40 words).
- **Time:** 20–40 s.

### Step 3 · «الأداة» (Choose the Tool)
- **The screen does:** names the tool for this task and says why, where to open it, what the learner provides, and whether an account, plan or minimum age applies. Offers the path choice on the same screen: «عندي الأداة» or «بدون حساب» (ready files, stored real runs, or a labelled simulation).
- **Max words:** 50, with every tool fact bound to `[[tool:<id>.<field>]]` (`CONTENT_GUIDELINES.md` §7).
- **Allowed interactions:** `ToolChip` (opens `ToolSheet`, a side sheet built from `research/tools/tools.json`), `PathChoice` (two options), link «البطاقة كاملة» to the tool directory with a return link to this screen.
- **Feedback:** confirms the chosen path in one line and stores it (§7). The learner can switch path at any time from the lesson header.
- **Rules:** minimum age appears before any account step; the no-account path is never hidden; Claude Code is the main coding workflow and Codex the alternative (decision D2).
- **Density rule:** when the Try step happens inside the school, step 3 collapses to one strip («هذا الدرس ما يحتاج حساب») with the tool chip, so the first success is not delayed. The full tool screen appears in the lesson where the learner actually opens the external tool.
- **Time:** 10–30 s (strip) or 60–120 s (full).

### Step 4 · «جرّب» (Try It)
- **The screen does:** one interactive task that turns the learner's own input into a visible result. This is the first success of the lesson.
- **Max words:** 30 of instructions; each feedback message 14 (`[ui]`).
- **Allowed interactions:** `IdeaInput`, `ChoiceCards`, `PromptBuilder`, `PaletteGenerator`, `LayoutPreview`, `DeviceSwitch`, `DragSort`, `UISim`, `PromptCompare`, `MarkdownEditor`, `FileTree`, `TypeCompare`, `CropFrame`, `Storyboard`.
- **Feedback:** immediate, rule-based, specific and kind (§5). Every input has tappable examples, so nobody faces an empty box.
- **Exit:** the result is visible and saved to «أعمالي» (§7).
- **Time:** 60–180 s.

### Step 5 · «حسّن» (Improve It)
- **The screen does:** shows how a weak result becomes stronger with one change, then lets the learner make that change on their own result.
- **Max words:** 40.
- **Allowed interactions:** `BeforeAfter`, `PromptCompare`, `SpotTheProblem` (tap the problem in a preview), `DiffView`, one-field edit with live preview.
- **Feedback:** names the problem found and its effect; after two misses, «اعرض المشكلة» reveals it with a marker.
- **Rule:** one improvement per screen. A second improvement is a second screen or goes to step 6.
- **Time:** 45–120 s.

### Step 6 · «دورك» (Apply Independently)
- **The screen does:** a short challenge on the learner's own project, a checklist to judge the result, and three quick questions.
- **Max words:** challenge 30; checklist up to 5 items of 8 words or fewer; each quick question 20.
- **Allowed interactions:** `Challenge`, `Checklist` (self-check), `PromptCard` (copy, edit, download), `QuickCheck` (one recall, one «ليش؟», one «اكتشف خطأ الأداة», `C14`–`C16`), and the standing decision «أقبلها / أعدّلها / أرفضها» with one reason (`C24`).
- **Feedback:** the checklist is self-assessed with no score; each quick question explains its answer immediately.
- **Optional:** «احفظ التحدي لبعدين» keeps it in «أعمالي» as open.
- **Time:** 2–10 min, outside the five-minute path.

### Step 7 · «للتعمّق» (Go Deeper)
- **The screen does:** collapsed panels with deeper knowledge: how it works, Level 2 and 3 practice, alternatives (for example Codex), official documentation.
- **Max words:** 120 per panel; a panel never contains another panel.
- **Allowed interactions:** `Disclosure`, `AgentFlow`, `FileTree`, `ToolChip`.
- **Rule:** never required and never counted for completion. A panel exists only when its content exists; no «قريبًا» panels.

## 4. Interaction catalogue

Every component below maps to the directive §9 list. Each one must state its educational purpose in the lesson spec; a component without a purpose is removed.

| Component | Directive §9 item | Educational purpose | Keyboard and accessibility notes |
|---|---|---|---|
| `PromptBuilder` | visual prompt builders | See how each part of a prompt changes what the tool must guess | Fields are real form controls with labels; the assembled prompt is live text |
| `Diagram` | interactive diagrams | Build a mental model by exploring parts in order | Nodes are buttons in reading order; each reveal is announced |
| `BeforeAfter` | before-and-after sliders | See the effect of one change | The slider is a real range input; a «قبل / بعد» toggle is the alternative |
| `PaletteGenerator` | color palette generators | Choose a small palette from a reference and test text contrast | Colours have names and contrast ratios in text, not colour alone |
| `TypeCompare` | typography comparison tools | Judge Arabic readability at real sizes on a real background | Text stays live text, never an image |
| `LayoutPreview` | website layout previews | Map the learner's brief to the parts of a page | Preview is an `iframe` with a title; parts have numbered markers |
| `DeviceSwitch` | mobile and desktop preview switches | Check the same page at 390 and 1280 px | Two toggle buttons with `aria-pressed` |
| `StepDemo` | animated step-by-step demonstrations | Follow a procedure one step at a time, at the learner's pace | Next and back buttons; no autoplay; static frames under reduced motion |
| `UISim` | clickable interface simulations | Rehearse a tool screen (terminal, approval prompt) safely | Always labelled «محاكاة مُعدّة»; reconstructed, never presented as a screenshot |
| `DragSort` | drag-and-drop visual exercises | Classify or order (brief lines to page parts, files to tools) | Every drag has a tap-to-place and keyboard alternative |
| `Storyboard` | interactive storyboards | Plan shots in order (video path, Phase Four) | Cards reorder with buttons |
| `PromptCompare` | prompt comparison exercises | Compare a vague and a specific request and what each produced | Side by side on desktop, stacked with a tab switch on phone |
| `PromptCard` | copyable and editable prompts | Adapt a real prompt to the learner's project | Copy gives text feedback «انتسخ»; edit is a real textarea; download as `.txt` or `.md` |
| `Checklist` | project-building checklists | Judge a result against stated criteria | Native checkboxes |
| `FileTree` | interactive file-tree explorers | See which files exist and which file a tool reads automatically | Tree with arrow-key navigation |
| `AgentFlow` | agent workflow diagrams | See who does what, with which permissions | Same as `Diagram` |
| `Challenge`, `QuickCheck` | short practical challenges | Apply and retrieve | Answers explained in text |
| `Disclosure` | expandable advanced explanations | Progressive disclosure | Native `details`/`summary` or an equivalent button |
| `MarkdownEditor` | live Markdown editor (directive §13) | Write Markdown and see the rendered result instantly | Editor and preview are both readable by screen readers; the toggle is a button on phones |
| `ResultShowcase`, `RealOutput` | supports «See the Result» | Show a real artifact or stored run with its label and metadata | Label is text at the start of the block |
| `ToolChip`, `ToolSheet` | links to the tool directory (§19) | Reach tool facts without leaving the lesson | Sheet traps focus while open and returns focus on close |
| `PathChoice`, `ChoiceCards`, `IdeaInput` | «select a target audience, write an idea» (§8 Try It) | Make choices concrete and personal | Radio-group semantics; inputs show examples to tap |
| `SpotTheProblem`, `DiffView`, `CropFrame` | variants of simulations, before/after and layout previews | Find a real problem; read what changed; test a crop | Hotspots are buttons; diffs are text |

## 5. Feedback model

Feedback rules apply to every interaction (copy rules in `CONTENT_GUIDELINES.md` §10).

1. **Local and immediate.** All feedback comes from rules in the browser; no paid AI API (decision D4). Rule-based feedback on free text is labelled «فحص آلي بسيط».
2. **Specific.** It names what the learner did and what is missing, with their own words where possible.
3. **Kind and forward.** It starts with what works and ends with one next action.
4. **Help fades in four rungs.** (1) a nudge on the first miss; (2) a hint that points at the part to look at; (3) «اعرض مثالًا» with a worked example the learner can edit; (4) «اعرض الحل». The learner can continue at any rung; the lesson never blocks.
5. **No grades and no red crosses.** Correct states use a check mark and words; incomplete states use a neutral marker and words. Colour is never the only signal.
6. **Truthful scope.** Rule-based checks only claim what they check: «ذكرت الجمهور» is checkable; «برومبتك ممتاز» is not.
7. **The standing AI decision.** Every task that shows an AI output ends with «أقبلها / أعدّلها / أرفضها» and one reason (`C24`). The school records the choice locally and never grades it, except in planted-error exercises where the error is known.

## 6. Levels 1–3 as depth, not gates

| Level (directive §23) | Label | What it holds in Phase Three | Where it appears |
|---|---|---|---|
| 1 · Start Creating | «ابدأ الصناعة» | ai-intro, website-01 to 04, visual-01 to 03, prompt studio basic mode | Lesson cards and the core of every lesson |
| 2 · Create Professionally | «اصنع باحتراف» | context-markdown, prompt studio advanced mode, visual direction documents, review checklists | Its own lessons, and step 7 panels inside Level 1 lessons |
| 3 · Build Advanced Systems | «ابنِ أنظمة متقدمة» | Only panels with real content in Phase Three: Git checkpoints, permission modes, project rules for several agents | Step 7 panels; full lessons arrive in Phase Four |

Rules:
1. Levels never lock anything. Any lesson opens from the homepage or the path page.
2. A lesson card shows its level as a quiet text label. There are no level-up screens.
3. Inside a path, help fades: the first lesson is fully worked; the middle lessons are completion tasks with one or two parts left blank; the last lesson gives a checklist only (`C3`, `C13`).
4. A Level 2 lesson opened directly starts with a 15-second «اللي تحتاجه من قبل» strip with links, not a test.

## 7. Local progress (no account)

The school works without an account (directive §24). Progress lives in the learner's browser only.

**What is stored** (one `localStorage` key, `school:v1`, JSON):

| Field | Holds | Why |
|---|---|---|
| `schema` | version number | Safe migrations |
| `lastSeen` | lesson ID and screen number | «كمّل من حيث وقفت» |
| `chooser` | the three answers and the recommended lesson | The homepage keeps the recommendation |
| `toolPath` | per path: `claude-code`, `codex`, or `ready-files` | Lessons show the right instructions |
| `lessons.<id>` | steps reached, finished date, challenge done, quick-check results | Progress line and path page |
| `works[]` | the learner's artifacts as small JSON: idea, brief, prompts, palette, Markdown text, checklist answers | «أعمالي», re-rendered from data |
| `review[]` | lesson IDs and the date after which a short review is offered | Spaced review (`C12`) |
| `studio` | the prompt studio's unsaved draft: goal, target tool, mode, field values, screen | Continue a prompt later; cleared when saved to `works[]` or discarded |
| `prefs` | reduced motion override, form of address (if Q1 is accepted) | Comfort |

**What is never stored:** names, emails, phone numbers, account IDs, uploaded images or files (they live only in the open page), analytics identifiers. Nothing leaves the device; there is no server.

**Behaviour:**
- **Dates** are stored as days, not timestamps.
- **Size cap** about 200 KB. When full, the oldest finished works are dropped with a one-line notice.
- **Private browsing or blocked storage:** everything works in the session, with one line: «تقدّمك هنا ما ينحفظ بعد ما تقفل الصفحة.»
- **Several tabs:** last write wins; other tabs refresh on the `storage` event.
- **Reset:** «امسح بياناتي» in the footer and in «أعمالي», with a confirmation.
- **Move devices (Level 2):** «انقل تقدّمك» downloads one JSON file; importing it asks before replacing.
- **Spaced review:** when a lesson is finished, a three-question review is offered on the first return visit 14 days or more later, as one dismissable card on the homepage. No notifications, no emails.

## 8. Motivation without gimmicks

What we use:
1. **A real result in about five minutes** in the first lesson of each path, because early engagement decides whether people continue (`C17`).
2. **The learner's own work as progress.** «أعمالي» shows what they made: a brief, a page preview, a palette, a prompt, an `AGENTS.md`. Finishing a lesson adds a piece, not points.
3. **Visible improvement.** Every lesson ends with a before and after of the learner's own result.
4. **Honest next step.** The finish screen names what they made and offers one next lesson with its minutes.
5. **Choice.** Free destinations, skippable steps, «أعرف هذا». Autonomy is part of the design, not a setting.

What we do not use: points, streaks, levels-up, leaderboards, badges, confetti, countdowns, loss-aversion lines, notifications or reminder emails. Light behavioural nudges lost most of their effect at scale (`C18`), and the directive asks for curiosity rather than pressure (§22). A single short check-mark animation on finishing a step is allowed when motion is not reduced.

## 9. Lesson-script format (`learning/lessons/*.md`)

Each lesson script has front matter, an English overview, then one section per screen.

```markdown
---
id: website-01
title: (Arabic title)
path: website            # website | visual | foundations | context | studio
order: 1
level: 1
minutes_estimate: 6      # estimate until measured
first_success_at: "3:30" # mm:ss from lesson start
produces: brief          # artifact saved to «أعمالي»
genuine_material: [paths of reused real runs or files]
tool_facts: [VF- IDs used, placeholders used]
---

## Overview
Objective, educational purpose, assets (exists / to produce), open questions.

## Screen 4.1 · Try · Write the idea
Time: ~60 s · Level 1 · Optional: no

**Copy**
[h] (Arabic heading, 8 words or fewer)
[sub] (Arabic sub line)
[cta] (button)

**Interaction**
- Component: `IdeaInput` → `LayoutPreview`
- Data: (where content comes from; local template ID; stored run ID)
- States: empty · typing · valid · needs-more · saved
- Feedback: (rule → `[ui]` message, written in the Copy block)
- Purpose: (why this interaction exists)
- Label: none | «محاكاة مُعدّة» | «نتيجة حقيقية: …» | «من قالب داخل المدرسة»
- Next: (what the button does)
```

Numbering: screen `4.1` is the first screen of step 4. Feedback and system messages are written in the Copy block with `[ui]`, and the Interaction list refers to them in English.

## 10. Accessibility and direction for every interaction

The baseline is WCAG 2.2 AA (`C26`–`C32`):
- text contrast 4.5:1 and component contrast 3:1;
- reflow at 320 px without sideways scrolling (previews may scroll inside their own frame);
- everything works by keyboard, with a visible focus that sticky bars never cover;
- targets of at least 24 × 24 px, and 44 px for primary buttons on phones;
- language of parts marked (`lang="en"` on English labels and prompts);
- reduced motion respected everywhere.

For direction, pages are `dir="rtl"`; English runs are isolated (`C38`–`C40`); prompt and code blocks carry their own direction; previews of the learner's page are RTL documents of their own.

## 11. Open questions for the lead

- **Q1 · Form of address.** Should we offer a one-time choice between masculine and feminine address (stored locally), or keep masculine imperatives plus first-person buttons? The default in all scripts is masculine imperatives plus first-person buttons.
- **Q2 · Genuine runs to produce.** Four short real runs would replace prepared simulations:
  - a Claude Code run without project files and one with `AGENTS.md` and `brief.md` (context-markdown);
  - one ChatGPT Images run for the coffee promo (visual path);
  - one Codex run of the website prompt, to show the alternative honestly.
  
  Cost reference: the six website runs of the previous course cost 0.584 USD in total on the production account. Owner approval is needed for any account use.
- **Q3 · Measured times.** All minute values are estimates. A think-aloud pilot with 5–8 learners (no claims of testing until it happens) should replace them.
