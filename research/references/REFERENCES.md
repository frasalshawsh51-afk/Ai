# References — what the school learns from Brilliant, Linear, Duolingo and Framer

Owner: brand-strategy track (research helper) · Written 2026-12-08 · Write scope: this file only.
Input: `docs/OWNER_VISION_AR.md` names the four references "not to imitate, but to learn from their philosophy". `docs/MASTER_DIRECTIVE.md` gives the product rules this file applies them to.

## How to read this file
- **Seen** means text read on the company's own official page on **2026-12-08**. Short quotes are evidence only.
- **Observation** means my reading of how a page is built. It is not a claim the company makes.
- **Assumption** means not verified.
- We learn principles. We never reuse their copy, logos, illustrations, characters, code or distinctive layouts (directive §14).
- Visual traits such as colour, darkness or illustration style were **not** checked as images in this pass (text fetch only). See "Gaps" at the end.

## The strongest lesson from each
- **Brilliant:** the learner reaches the answer by acting on something visual, one concept per step. Hints guide; they never give the answer away (B1, B2).
- **Linear:** precision you feel. A few source decisions (base, accent, contrast) and strict alignment produce a calm, consistent system (L1, L2).
- **Duolingo:** do something in the first minute, on one clear path of small steps (D1, D2).
- **Framer:** describe, refine, publish, then show the made work with its maker and process (F1, F3).

## Pages read (all accessed 2026-12-08)
| Company | Official page | Result |
|---|---|---|
| Brilliant | https://brilliant.org/ | Read |
| Brilliant | https://brilliant.org/about/ | Read. The "Our method" heading had no extractable text. |
| Brilliant | https://brilliant.org/coding-skills/ | Partly read: the response body was incomplete. Only the opening sections were used. |
| Linear | https://linear.app/ | Read |
| Linear | https://linear.app/method | Read (chapter index) |
| Linear | https://linear.app/now/how-we-redesigned-the-linear-ui | Read. Post dated March 28, 2024, by Karri Saarinen and 3 others. |
| Duolingo | https://www.duolingo.com/ | **Not readable.** The fetch returned only the title "Duolingo" (the page renders client-side). |
| Duolingo | https://www.duolingo.com/approach | **Not readable.** Same result as above. |
| Duolingo | https://design.duolingo.com/ | Redirects to https://blog.duolingo.com/hub/design/. Only the footer was extractable; the article list was not. |
| Duolingo | https://blog.duolingo.com/duolingo-teaching-method/ | Read (the official blog: "The Duolingo Method") |
| Duolingo | https://blog.duolingo.com/new-duolingo-home-screen-design/ | Read. Says the new home screen launched November 1, 2022. |
| Duolingo | https://blog.duolingo.com/streak-milestone-design-animation/ | Read |
| Framer | https://www.framer.com/ | Read |
| Framer | https://www.framer.com/design/ | Read |
| Framer | https://www.framer.com/academy/ | Read |
| Framer | https://www.framer.com/community/gallery/ | Read |

---

## 1. Brilliant (brilliant.org)
**What they do.** It calls itself "Your Personal Tutor for Math and Coding". It designs "learning that's interactive, adaptive, and fun" and delivers it "through a personal tutor" ([homepage title](https://brilliant.org/), [about](https://brilliant.org/about/), 2026-12-08).

**B1 — Lead learners to the answer instead of giving it.**
- Seen: Its tutor "asks guiding questions, sketches on your screen, and helps you work through each step. He gets you to the answer without giving it to you." ([brilliant.org](https://brilliant.org/), 2026-12-08)
- For us: In the "Try it" and "Improve it" steps, the learner acts first. Examples: pick the missing context, or choose the stronger of two prompts. Help comes in three layers: a question, then a hint, then the worked answer («جرّب أولًا» → «تلميح» → «أرني الحل»). We run no live AI inside the product (decision D4). Every hint is prepared for its exercise, and simulations are labelled.

**B2 — Make the idea something you can see and touch.**
- Seen: "A visual, interactive tutor"; "Learn … on a shared interactive canvas" ([brilliant.org](https://brilliant.org/), 2026-12-08). "Designing learning that's interactive, adaptive, and fun" ([about](https://brilliant.org/about/), 2026-12-08).
- For us: Teach **one concept per interactive step**, as something the learner changes. Examples: switch project context on and off and watch a prepared result change; drag a before/after slider. No step should be "read, then press Next" (directive §9).

**B3 — Fixate on one beginner question at a time.**
- Seen: "What's the best way to teach variables to a beginner? This is the kind of question that everyone at Brilliant … obsesses over." "We read every piece of feedback." ([about](https://brilliant.org/about/), 2026-12-08)
- For us: Each lesson's design note starts from one beginner question: «لماذا أشرح مشروعي من البداية في كل مرة؟». The lesson answers only that question. We try the explanation with a few beginners before polishing it. Assumption: early tests will be informal. We will not claim test results we do not have.

**B4 — Judgement is the skill in the AI era: specify, then check.**
- Seen: "Natural language instructions can be ambiguous, and generated code still needs to be tested, debugged, and evaluated." Foundations help you "specify what you want, recognize when AI gets it wrong, and guide it toward a better solution" ([coding-skills](https://brilliant.org/coding-skills/), 2026-12-08). The homepage lists AI topics such as "Writing specs for AI" and "Verifying AI code" ([brilliant.org](https://brilliant.org/), 2026-12-08).
- For us: Every "create first" lesson ends with a short **check** moment: a 3–5 item checklist plus one "spot the problem" exercise. This keeps "create first" from turning into "accept whatever the AI gives" (directive §4 and §8, step 6).

**B5 — Always show what to practise next.**
- Seen: "Start at the right level, with a plan that adapts"; "See what you've mastered and what still needs work" ([brilliant.org](https://brilliant.org/), 2026-12-08).
- For us: We keep a light, local version with no account (directive §24). A two-question check sits behind «لا أعرف من أين أبدأ». A visible «الخطوة التالية» appears on every screen (directive §6). Assumption: simple rules are enough at launch, and adaptive plans can wait.

**Don't borrow:** an on-demand tutor persona like Brilliant's Koji, who "reviews everything" you upload (we run no live AI in the product, decision D4), the homework and test-prep framing, or Brilliant's own illustration and character style.

---

## 2. Linear (linear.app)
**What they do.** "The product development system for teams and agents. Purpose-built for planning and building products." ([linear.app](https://linear.app/), 2026-12-08)

**L1 — Precision you feel before you see it.**
- Seen: The redesign adjusted the sidebar, tabs, headers and panels "to reduce visual noise, maintain visual alignment, and increase the hierarchy". The team spent time "aligning labels, icons, and buttons, both vertically and horizontally". They describe the result as "something that you'll feel after a few minutes of using the app." ([redesign post](https://linear.app/now/how-we-redesigned-the-linear-ui), 2026-12-08)
- For us: Set one spacing scale and one alignment grid from day one, and run RTL checks:
  - icons that point a direction are mirrored;
  - Latin tool names (Claude Code, Markdown) sit cleanly inside Arabic lines;
  - numbers line up;
  - every screen gets a QA pass at phone width (390 px).

**L2 — A few source decisions generate the whole visual system.**
- Seen: Linear generates its themes in the LCH colour space. "Instead of having to define 98 specific variables for each theme, we defined three: base color, accent color, and contrast." The contrast variable lets them "automatically include super high-contrast themes for users who need it for accessibility reasons." ([redesign post](https://linear.app/now/how-we-redesigned-the-linear-ui), 2026-12-08)
- For us: Derive the design tokens from a handful of inputs (base, accent, contrast) in a perceptual colour space. Our recommendation, not Linear's: CSS `oklch()`. A high-contrast mode then comes almost free. The visual-identity path can teach learners the same idea: "a design system is a few decisions applied everywhere."

**L3 — Expressive headings, calm reading text.**
- Seen: "We started using Inter Display to add more expression to our headings while maintaining their readability and kept using regular Inter for the rest of the text elements." ([redesign post](https://linear.app/now/how-we-redesigned-the-linear-ui), 2026-12-08)
- For us: Use a display cut or heavier weight for Arabic headings, and a text cut built for long reading on mobile. Keep one family logic across Arabic and Latin (directive §3, Typography). This is a rule for the typography track, not a font choice.

**L4 — Cut the noise: neutral base, rationed accent, real screens.**
- Seen: The team returned "to a more neutral and timeless appearance" by "limiting how much chrome (blue in our case) was used" ([redesign post](https://linear.app/now/how-we-redesigned-the-linear-ui), 2026-12-08). A homepage pillar reads "Reduces noise and restores momentum" ([linear.app](https://linear.app/), 2026-12-08).
- Observation: The homepage's main imagery is the product itself (an issue view with its activity log, and code diffs), and its pillars carry figure labels ("Fig 0.1–0.3").
- For us: Keep the accent colour for the one primary action and for the learner's own result; everything else stays neutral. Show real interfaces and real outputs, dated and labelled, instead of robots or glowing brains (directive §3, §21). Figure-style captions can label interactive diagrams.

**L5 — Write the method down; scope work down.**
- Seen: "The Linear Method — Practices for building" is published as short numbered chapters (1.1–3.6), including "Scope projects down", "Generate momentum" and "Launch and keep launching" ([method](https://linear.app/method), 2026-12-08).
- For us: Publish a short «طريقتنا» page of numbered principles, starting with "Create first. Understand through practice. Master gradually." Scope every learner project to the smallest thing that works; the first website is one page.

**Don't borrow:** expert density (the redesign set out to increase "density of navigation elements", which suits a daily work tool, not first-time learners who need generous space and large type, directive §22), or developer-tool jargon. Any "dark developer-tool look" is an assumption that was not checked as an image; the post says Linear supports both light and dark modes.

---

## 3. Duolingo (duolingo.com; read via its official blog)
**What they do.** A language-learning app (with sister apps for reading and math) whose courses follow "the Duolingo Method: 5 principles that guide how we create new learning content, design engaging lessons, and build courses" ([method post](https://blog.duolingo.com/duolingo-teaching-method/), 2026-12-08).

**D1 — Do something in the first minute: easy first, then apply.**
- Seen: "When you start a lesson on Duolingo, you dive right into what you want to learn." Lessons "start with simpler material in easier exercises … and then lead you through more challenging examples so you can apply what you've learned to new contexts", with "optional hints and bite-sized explanations" ([method post](https://blog.duolingo.com/duolingo-teaching-method/), 2026-12-08).
- For us: The first screen of every lesson is an action, not a paragraph. The first exercise is almost impossible to fail. The last one applies the idea to the learner's own project (directive §8, step 6). Explanations stay tiny and optional, behind a «لماذا؟» expander.

**D2 — A clear path answers "am I doing this right?"**
- Seen: "Learners … not sure whether they're using Duolingo the 'correct' or 'best' way." The response was "a clear path to follow" and "a path that you'll follow step by step". Unit headers were revised "to be a bit more descriptive, for example, 'get directions'", and tips moved into a "guidebook" for each unit ([home-screen post](https://blog.duolingo.com/new-duolingo-home-screen-design/), 2026-12-08).
- For us: Each destination offers one recommended path with the next step highlighted, while free exploration stays open (directive §22). Units are named for what you will be able to make. Deeper notes live in an optional «دليل الوحدة» (progressive disclosure, directive §8, step 7).

**D3 — Small units and short lessons; improving counts as progress.**
- Seen: "Lessons are grouped into smaller units" and "Practice is also forward progress" ([home-screen post](https://blog.duolingo.com/new-duolingo-home-screen-design/), 2026-12-08). "Bite-sized lessons that take just a few minutes to complete" ([method post](https://blog.duolingo.com/duolingo-teaching-method/), 2026-12-08).
- For us: Size each lesson step to a few minutes on a phone. Frame "Improve it" as moving forward, never as failing or going back.

**D4 — Celebrate real milestones with good timing and a way to share.**
- Seen: A milestone "should be celebrated"; "Timing is everything in animation"; and a "share card" lets learners "save, post, or #humblebrag" their achievements ([streak animation post](https://blog.duolingo.com/streak-milestone-design-animation/), 2026-12-08). Characters "celebrate your accomplishments" ([method post](https://blog.duolingo.com/duolingo-teaching-method/), 2026-12-08).
- For us: Celebrate **made things**, such as a first page done or a first prompt that worked, not time spent. Use one short, well-timed moment and a saveable card of what they made («هذه أول صفحة صنعتها»). Saving is a local download; we never post on anyone's behalf.

**D5 — Test whether a metaphor travels.**
- Seen: Research showed that "some learners new to Duolingo don't understand the streak". The team's hypothesis was that "the analogy of 'keeping the flame alive' or being 'on fire' … is not shared by all cultures". The redesign aimed to be "as universally understood as possible" ([streak animation post](https://blog.duolingo.com/streak-milestone-design-animation/), 2026-12-08).
- For us: Check every icon, metaphor and idiom with Arabic-speaking beginners. Avoid idioms translated from English. Anything that implies direction, such as progress bars, "next" arrows or sliders, must follow RTL.

**Don't borrow:** points, streaks and competing with friends as the engine of motivation (the method post says this gamification "keeps you wanting to return"), or the mascot, the character cast and their art style. Our directive asks for "curiosity rather than pressure" (§22).

---

## 4. Framer (framer.com)
**What they do.** "Framer is the pro website builder with a world-class design agent. Build your website with agents and make it your own on an editable design canvas." ([framer.com](https://www.framer.com/), 2026-12-08)

**F1 — Describe, refine, publish, starting from an idea.**
- Seen: The homepage steps are "Start with the agent — Describe what you need", "Refine on the canvas — Everything stays editable" and "Publish complete sites instantly". The page closes on idea starters: "Create personal portfolio, Build startup site, Launch landing page, Start company blog" ([framer.com](https://www.framer.com/), 2026-12-08). The first Academy lesson: "Start with a clear prompt, refine what it creates on the canvas, check every layout, then preview and publish." ([academy](https://www.framer.com/academy/), 2026-12-08)
- For us: The website path's first session follows the same arc: describe the idea, improve one thing, preview it. The target is a visible page within about five minutes (directive §28). The homepage destinations work as idea starters phrased as things to make, under «ماذا تريد أن تصنع اليوم؟». For beginners, "publish" means a local preview or download; real deployment comes later.

**F2 — Name lessons by their outcome and keep them short.**
- Seen: Lessons are titled as tasks, such as "Polish your pages with the Agent", "Build layouts that resize correctly in Framer" and "Review Agent changes safely with Branching". The listed run times range from 2:14 to 9:24 ([academy](https://www.framer.com/academy/), 2026-12-08).
- For us: Title each lesson with a verb and its result: «اجعل موقعك يناسب الجوال», not «التصميم المتجاوب». Show the expected time on each lesson card.

**F3 — Show made work, credited and one click from the live site.**
- Seen: The gallery invites you to "Explore standout websites made in Framer and find inspiration for your next project". Each entry shows its maker's name and an "Open" link to the live site ([gallery](https://www.framer.com/community/gallery/), 2026-12-08). The homepage has a "Shipped with Framer" section ([framer.com](https://www.framer.com/), 2026-12-08).
- For us: The project showcase leads with the result. It then shows the maker, the tools used and the prompt or process behind it, so a showcase item is also a lesson. Until real learners exist, it holds only the founder's own work and clearly labelled examples. Hard rule: no invented learner results or testimonials.

**F4 — The learner stays in control; AI output is a draft.**
- Seen: "Every change the agent makes is fully editable. Move it, restyle it, tweak it by hand. You're never stuck in a prompt loop." References work as "a starting point": "Drop in images or share a URL" ([design](https://www.framer.com/design/), 2026-12-08).
- For us: The prompt studio's output is always editable text. Lessons show when a hand edit beats re-prompting. When we teach references, we teach adapting them (what to keep, what to change), never cloning a reference site (directive §14).

**F5 — Motion that answers the learner and stays light.**
- Seen: "Interactions. Clicks, hovers, and taps that make your site respond." "Animations … performant out of the box." ([design](https://www.framer.com/design/), 2026-12-08)
- For us: Motion responds to a learner's action or explains a change, such as a before/after morph or a new step sliding in from the reading side. It respects `prefers-reduced-motion`, avoids autoplay loops and stays within a mobile performance budget.

**Don't borrow:** the effects showroom — "Shaders. Drop in gradients, glass, and particles for a premium feel" ([design](https://www.framer.com/design/), 2026-12-08) — or motion for its own sake. The directive rules out animation "merely to impress" and excessive gradients (§9, §21).

---

## Synthesis — principle → school surface
● primary effect · ○ secondary effect

| # | Principle (source) | Homepage | Lesson step | Feedback | Tool cards | Project showcase | Motion |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 1 | Act in the first minute: easy first, then apply to your own project (D1, F1) | ● | ● | ○ | | | |
| 2 | One concept per interactive step you can touch (B2) | | ● | | | | ○ |
| 3 | Learner moves first; hints come in layers: question → hint → answer (B1) | | ● | ● | | | |
| 4 | Make, then check: a checklist and a spot-the-problem exercise (B4) | | ● | ● | ○ | | |
| 5 | One recommended path; the next step is always visible (D2, B5) | ● | ● | ○ | | | |
| 6 | Small steps; improving counts as progress; celebrate made things, not time (D3, D4) | | ○ | ● | | ○ | ○ |
| 7 | Test icons and metaphors with Arabic-speaking beginners; direction follows RTL (D5) | ● | ○ | ● | ○ | | ○ |
| 8 | Precision you feel: one spacing scale, RTL alignment checks (L1) | ● | ● | ● | ● | ● | |
| 9 | A few inputs build the visual system; neutral base, rationed accent, contrast mode (L2, L4) | ● | ● | ○ | ● | ○ | |
| 10 | Expressive headings, calm reading text (L3) | ● | ● | | ● | ○ | |
| 11 | Lessons named by outcome, with time shown; projects scoped small (F2, L5) | ● | ● | | ○ | | |
| 12 | Show made work: result, maker, tools, process; real or clearly labelled (F3, L4) | ● | | | ○ | ● | |
| 13 | AI output is an editable draft; references are starting points to adapt (F4) | | ● | | ● | ○ | |
| 14 | Motion answers the learner and explains a change; reduced motion respected (F5) | ○ | ● | ○ | | | ● |

## Where the references pull against our directive (and our call)
- **Density.** Linear's redesign increased the density of navigation elements. We choose "large readable typography; meaningful white space" (directive §22).
- **Motivation.** Duolingo's method post credits points, streaks and competing with friends with bringing learners back. Our policy: we celebrate outputs, with no streak loss, no leaderboards and no guilt reminders ("curiosity rather than pressure", §22).
- **Effects.** Framer sells shaders and particles. For us, motion must explain a change or acknowledge an action (§9).
- **Live tutor.** Brilliant's Koji answers on demand ("get instant help"). Assumption: that requires a live AI service, which the pages read do not describe. We ship prepared hints and labelled simulations (decision D4, §10).

## Gaps and follow-ups
- Duolingo's homepage and Approach page were not readable by fetch, so its homepage design is unverified. The design-hub article list was not extractable either; every Duolingo item above comes from three official blog posts. The dates of the method and streak posts did not appear in the extracts.
- Brilliant's "Our method" section had no extractable text, and the coding-skills page was only partly read.
- Visual traits (palette, dark or light, illustration style, motion feel) were not inspected as images. Before the visual routes quote any visual trait of these sites, a route designer should screenshot the public pages (no sign-in) and review them as images (project AGENTS.md).
