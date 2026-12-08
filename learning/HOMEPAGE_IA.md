# HOMEPAGE_IA: «ماذا تريد أن تصنع اليوم؟»

Owner: learning-design track (Phase Two). Created 2026-12-08. This file fixes the homepage's content, order, priorities and click behaviour. It does not decide colours, fonts, imagery style or the brand name; those come from the selected identity (`brand/selected/`, `DESIGN_SYSTEM.md`). Heights below are content-priority budgets for the build, not visual design.

Writing rules: `../CONTENT_GUIDELINES.md`. Lesson structure and local progress: `LEARNING_MODEL.md`. Journeys and timings: `JOURNEYS.md`.

---

## 1. What the homepage must do

1. Ask one question and make the first click obvious within about 10 seconds.
2. Offer the seven destinations of directive §7, each leading straight into a practical experience, with no prerequisite modules.
3. Catch the visitor who does not know where to start, with three short questions.
4. Offer a recommended journey without forcing it.
5. Bring a returning learner back to where they stopped.

What it must not have (directive §7, §29): a syllabus, a list of lessons or tools, long explanations, testimonials, prices, counters of learners, or anything that pretends AI runs inside the page.

## 2. Page order (top to bottom)

| # | Block | Shows when | Purpose |
|---|---|---|---|
| 1 | Header | always | Brand slot, «استوديو البرومبت», «دليل الأدوات», «أعمالي» (only once the learner has saved work) |
| 2 | Hero question | always | The central question and the owner's line |
| 3 | «كمّل من حيث وقفت» strip | returning learner with `lastSeen` | One tap back to the exact screen |
| 4 | Review card | a finished lesson is 14 days old or more | Spaced review (`LEARNING_MODEL.md` §7) |
| 5 | Destinations (7 cards) | always | The main choice |
| 6 | Recommended journey | always, below the fold | A suggested order with minutes |
| 7 | Honesty strip | always | How to read the labels on results |
| 8 | Footer | always | Local-data note, «امسح بياناتي», about the founder |

## 3. Copy

### Header
```
[label] استوديو البرومبت
[label] دليل الأدوات
[label] أعمالي
```
The brand name and logo come from Phase One. On phones the three links sit behind one menu button; «أعمالي» also appears as a small icon with a visible text label once it exists.

### Hero
```
[h] ماذا تريد أن تصنع اليوم؟
[sub] ابدأ بفكرتك. تعلّم وأنت تصنعها.
```
The question is the directive's wording; the sub line is the owner's (`docs/OWNER_VISION_AR.md`). The chooser link sits directly under the sub line on every screen size:
```
[card] ما أعرف من وين أبدأ | ثلاثة أسئلة، ونقترح لك أول خطوة
```

### Returning learner
```
[ui] كمّل من حيث وقفت: {lesson_title}، الخطوة {step} من 7
[cta] كمّل
```

### Review card
```
[ui] مرّ أسبوعان على درس {lesson_title}. ثلاثة أسئلة سريعة تثبّت ما تعلمته؟
[cta] أبدأ
[cta] لاحقًا
```
«لاحقًا» hides the card until the next visit. Dismissing it twice removes it for that lesson.

### The seven destinations
Each card: title, promise, one meta line, and one real visual from the destination's first result (asset list in §8).

```
[card] تصميم الصور والهوية | حوّل فكرتك إلى تصميم
[card] بناء المواقع | ابنِ موقعك بلغتك
[card] صناعة الفيديو | من الفكرة إلى المشهد
[card] كتابة المحتوى | اكتب نصًا يفهمه جمهورك من أول سطر
[card] الوكلاء الأذكياء | ابنِ فريق عملك الذكي
[card] مشروع متكامل | اجمع الهوية والموقع والصور في مشروع واحد
[card] ما أعرف من وين أبدأ | ثلاثة أسئلة، ونقترح لك أول خطوة
```
Promises 1, 2, 3 and 5 are the owner's lines from his sketch. Titles follow directive §7 in short form. The seventh card uses the owner's sketch wording («ما أعرف من وين أبدأ»); the directive's فصحى form «لا أعرف من أين أبدأ» is the fallback if the owner prefers it (open question H2).

Meta lines (one per card):
```
[label] أول نتيجة: 5 دقائق
[label] أول صفحة: 5 دقائق
[label] ابدأ بمشهد واحد
[label] ابدأ بطلب واضح
[label] ابدأ بملف القواعد
[label] خطة من ثلاث محطات
[label] أقل من دقيقة
```
Times are estimates until measured (`LEARNING_MODEL.md` Q3). A card shows «مقترح لك» above its title after the chooser recommends it.

### Recommended journey (below the fold)
```
[h] المسار المقترح للبداية
[sub] كل محطة تنتهي بشيء صنعته بيدك، وتقدر تبدأ من أي محطة.
[card] اطلب بوضوح | طلبان للأداة نفسها، ونتيجتان مختلفتان
[card] فكرتك على صفحة | موجز صفحتك ومخططها على شاشة جوال
[card] أول صفحة حقيقية | وكيل برمجة يبنيها من ملفاتك
[card] حسّنها للجوال | مشكلة حقيقية واحدة، وإصلاح واحد
[card] ملف يعرّف مشروعك | قواعد يقرؤها الوكيل في بداية كل جلسة
[cta] ابدأ المحطة الأولى
```

### Honesty strip
```
[body] كل نتيجة في الدروس مكتوب عليها مصدرها: نتيجة حقيقية باسم الأداة وتاريخ التجربة، أو محاكاة مُعدّة، أو قالب من المدرسة.
```

### Footer
```
[ui] تقدّمك محفوظ في متصفحك فقط، ولا نطلب حسابًا.
[label] امسح بياناتي
[label] عن المدرسة
[label] دليل الأدوات
```
«عن المدرسة» names the founder and instructor, فراس الشاوش. Any biography or quote needs the owner's own text; none is invented here.

## 4. Above the fold

Heights are budgets for content priority in CSS pixels, assuming an iPhone-sized viewport of 390 × 844 with about 660 px visible under the browser bars, and a desktop window of 1280 × 800 with about 720 px visible.

### 390 px (phone, the default design target)
| Order | Element | Budget |
|---|---|---|
| 1 | Header: brand slot and one menu button | 56 px |
| 2 | Hero question (up to 2 lines) and sub line | 150 px |
| 3 | Chooser link «ما أعرف من وين أبدأ» as a full-width secondary row | 56 px |
| 4 | Destination cards in two columns: «تصميم الصور والهوية» and «بناء المواقع» fully visible, «صناعة الفيديو» and «كتابة المحتوى» partly visible | about 400 px |

The partly visible second row signals that the page scrolls. A returning learner sees the «كمّل» strip (56 px) between the hero and the cards, which pushes the second row below the fold; that is intended, because continuing is the likelier action.

### 1280 px (desktop)
| Order | Element | Budget |
|---|---|---|
| 1 | Header with the three links visible | 64 px |
| 2 | Hero question, sub line and chooser link, aligned to the start (right) | about 190 px |
| 3 | Destination grid of 4 columns × 2 rows: the six destinations, the chooser card, and an eighth tile that shows «كمّل من حيث وقفت» for a returning learner or the first stop of the recommended journey for a new visitor | about 440 px |

All seven destinations and the chooser are visible without scrolling on desktop.

### Order of the cards
Directive §7 order, which also puts the two complete Phase Three paths first: images, websites, video, content, agents, complete project, «ما أعرف من وين أبدأ». The order stays the same for everyone; personalisation only adds the «مقترح لك» label.

## 5. What each click does

| Element | Goes to | In Phase Three | Saved locally |
|---|---|---|---|
| «تصميم الصور والهوية» | `visual-01`, screen 1.1 | complete path (`lessons/visual-01.md` to `visual-03.md`) | `lastSeen` |
| «بناء المواقع» | `website-01`, screen 1.1 | complete path (`lessons/website-01.md` to `website-04.md`) | `lastSeen` |
| «صناعة الفيديو» | destination page `video` | two working entries: the prompt studio with the goal «مشهد فيديو» opened, and `visual-01` for composition | none |
| «كتابة المحتوى» | destination page `content` | two working entries: `ai-intro` (it is about writing page copy) and the studio with the goal «اكتب محتوى» | none |
| «الوكلاء الأذكياء» | destination page `agents` | two working entries: `context-markdown` (rules come before agents) and the studio with the goal «نظّم سير عمل وكيل» | none |
| «مشروع متكامل» | destination page `project` | a three-stop plan: website path → visual path → `context-markdown`, each stop linking to its first lesson | none |
| «ما أعرف من وين أبدأ» | chooser sheet (§6) | complete | `chooser` |
| «كمّل» | the exact lesson screen in `lastSeen` | complete | none |
| Review card «أبدأ» | three quick questions from the finished lesson, then back home | complete | `review[]` |
| «استوديو البرومبت» | studio home (`lessons/prompt-studio.md`) | complete | none |
| «دليل الأدوات» | tool directory | small verified directory (tools-research track) | none |
| «أعمالي» | the learner's saved works | complete | none |
| Recommended journey card | that lesson's screen 1.1 | complete | `lastSeen` |
| «امسح بياناتي» | confirmation dialog, then clears `school:v1` | complete | clears all |

### Destination pages for paths that arrive in Phase Four
Video, content, agents and complete project have full paths later (directive §27). In Phase Three their page is short, honest and useful:
```
[h] من الفكرة إلى المشهد
[sub] المسار الكامل يجهز لاحقًا، وهنا خطوتان عمليتان تبدأ بهما الآن.
[card] اكتب مشهدك الأول | استوديو البرومبت يرتّب وصف مشهدك في دقيقتين
[card] تعلّم التكوين | اختر ما يظهر في الإطار، وما يبقى فارغًا
```
The video page is the example; the content, agents and project pages follow the same pattern with the entries in the table above. There is no empty lesson page anywhere (directive §27, §29).

## 6. The chooser «ما أعرف من وين أبدأ»

A sheet (dialog) with one question per screen, three questions at most, a visible «1 من 3», a back button, and a close button. Every option is a large tap target and a native radio input. Answers are saved locally (`chooser`).

```
[h] وش عندك اليوم؟
[label] فكرة مشروع
[label] شغل قائم أبي أطوّره
[label] فضول وبس
```
```
[h] جرّبت ChatGPT أو Claude قبل؟
[label] ولا مرة
[label] مرات قليلة
[label] كثير
```
```
[h] تتعلم الحين من جوال أو كمبيوتر؟
[label] جوال
[label] كمبيوتر
```

Why these three: the first tells us the learner's goal, the second their experience with AI (beginners start with how to ask), and the third whether a coding agent on a computer is possible today. None asks for personal data or age; age is handled at each tool step with the no-account path (`CONTENT_GUIDELINES.md` §7).

### Recommendation rules (first match wins)
| Rule | Answers | Recommended | Why line |
|---|---|---|---|
| R1 | AI use = «ولا مرة» | `ai-intro` | «خمس دقائق تتعلم فيها كيف تطلب من الأداة بوضوح.» |
| R2 | goal = «شغل قائم» and AI use = «كثير» | `context-markdown` | «تكتب ملفًا يعرّف الأداة بمشروعك، فلا تعيد الشرح كل مرة.» |
| R3 | device = «كمبيوتر» | `website-01` | «تكتب فكرتك وتراها صفحة، ثم يبنيها وكيل على جهازك.» |
| R4 | device = «جوال» | `visual-01` | «تجهّز اتجاه إعلانك البصري من جوالك، بدون حساب.» |

Secondary suggestion on the result screen: the other main path (`website-01` ↔ `visual-01`); for AI use = «كثير», the prompt studio instead.

### Result screen
```
[label] مقترح لك
[card] {lesson_title} | {why_line}
[ui] تقدر تغيّر رأيك في أي وقت من الصفحة الرئيسية.
[cta] أبدأ الدرس
[label] اختر بنفسك
```
«أبدأ الدرس» opens screen 1.1 of the recommended lesson. «اختر بنفسك» closes the sheet and marks the recommended card. Time to complete the chooser: about 20–30 seconds.

## 7. The recommended journey

For a learner who wants guidance, the suggested order is:

| Stop | Lesson | Level | Estimate | What the learner holds at the end |
|---|---|---|---|---|
| 1 | `ai-intro` | 1 | 6 min | A clear request of their own, built from six parts |
| 2 | `website-01` | 1 | 6 min | A page brief and its layout on a phone screen, plus a ready prompt |
| 3 | `website-02` | 1 | 12–25 min | A first real page, built with Claude Code or opened from the ready files |
| 4 | `website-03` | 1 | 10 min | A real problem found and one fix requested and checked |
| 5 | `website-04` | 1 | 8 min | A delivery folder with a final check |
| 6 | `context-markdown` | 2 | 8 min | An `AGENTS.md` for their own project |
| 7 | `visual-01` to `visual-03` | 1 | about 25 min | A promo image direction, prompt and sized versions |

The prompt studio is available at every stop. The order never locks; any stop can be opened directly. A learner who picks a destination directly skips the journey entirely, and that is fine.

## 8. Assets the homepage needs

Each destination card shows a real result from its own path, labelled like any result (`CONTENT_GUIDELINES.md` §6).

| Card | Asset | Status | Label |
|---|---|---|---|
| بناء المواقع | The real «معرض الأفكار» page at 390 px (`../AI-Mastery-Arabic-Course/project/complete/website-runs/v2-390-first.png`) | exists | «نتيجة حقيقية: Claude Code 2.1.337 · claude-sonnet-5-5 · 8 ديسمبر 2026» |
| تصميم الصور والهوية | The coffee promo from the visual path | to produce (`lessons/visual-01.md`) | per its source |
| صناعة الفيديو | A storyboard frame strip (`../AI-Mastery-Arabic-Course/project/complete/video/storyboard-frames-v2.jpg`) | exists; check its record in `../AI-Mastery-Arabic-Course/sources/licenses.md` before reuse | «رسم بالكود من المدرسة» if confirmed |
| كتابة المحتوى | The weak and strong requests side by side (text, from the real runs `l04-weak` and `l04-strong`) | exists | real-run label with the tool note |
| الوكلاء الأذكياء | An agent workflow diagram (`AgentFlow`) | to produce | «رسم بالكود من المدرسة» |
| مشروع متكامل | Page, promo and `AGENTS.md` of one project side by side | to produce after the two paths | per source |
| ما أعرف من وين أبدأ | No image; a question mark is not needed. The card is text only | none | — |

## 9. States and edge cases

- **First visit:** no strip, no review card, no «أعمالي» link.
- **Returning learner:** the «كمّل» strip appears; on desktop it also fills the eighth tile.
- **Chooser done:** the recommended card shows «مقترح لك»; the chooser stays available.
- **Storage blocked (private browsing):** the page works; the «كمّل» strip and review card never show; one line in the footer: «تقدّمك هنا ما ينحفظ بعد ما تقفل الصفحة.»
- **Keyboard:** the first `Tab` reaches a skip link, then the header, then the chooser link, then the cards in reading order (right to left, top to bottom).
- **Reduced motion:** cards do not animate on load; hover and focus states use no movement.

## 10. Acceptance checks for the build

1. At 390 px, the question, the chooser link and at least two full destination cards are visible without scrolling.
2. At 1280 px, all seven destinations and the chooser are visible without scrolling.
3. Every card leads to a working experience; no click ends on an empty or «قريبًا» page.
4. A first-time visitor who picks «بناء المواقع» or «تصميم الصور والهوية» sees their first own result within about five minutes (timings in `JOURNEYS.md`).
5. The chooser takes three questions or fewer and always ends with one recommended lesson and a way to choose freely.
6. Nothing on the page claims a learner result, a tool fact without a date, or live AI.

## 11. Open questions for the lead

- **H1 · Phase Four destinations.** Keep the four later destinations as full cards leading to short pages with working entries (this spec), or show them with a quiet «قريبًا» label on the card? The spec keeps them full because directive §7 asks for all seven and each still leads to practice.
- **H2 · Seventh card wording.** «ما أعرف من وين أبدأ» (owner's sketch) or «لا أعرف من أين أبدأ» (directive §7)?
- **H3 · Honesty strip.** Keep it on the homepage, or move it to the first lesson screen that shows a labelled result?
