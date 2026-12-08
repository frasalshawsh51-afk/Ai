# Selected identity: Route B «كلامك يصير شيئًا» — name «كريتيفيا أكاديمي» (Creativia Academy)

> **Update 2026-12-08 21:40:** the owner chose the name «كريتيفيا أكاديمي» / Creativia Academy and asked for type «ذكي وراقٍ جدًا» like Thmanyah's. See PROJECT_STATUS D16–D18. The visual system below is unchanged; the name section is superseded.

Decision by the lead agent, 2026-12-08 21:11 (Asia/Riyadh). Reversible (the app reads one token file). Owner informed in chat with boards.

## Evidence
| | A Open Workshop | B Words Become Things | C Scribble to Shipped |
|---|---|---|---|
| Lead (`brand/review/EVALUATION_LEAD.md`, written before reading the panel) | 7.2 | **8.15** | 7.7 |
| Independent panel, unweighted /100 (`EVALUATION_INDEPENDENT.md`) | 66 | **73** | 69 |
| Independent panel, weighted by directive §28 | 6.33 | **7.58** | 6.93 |
| Carries the name «يصير» | 5 | **9** | 6 |

Both reviews independently chose B, with C second. Neither is user testing.

## Why B
1. The identity itself teaches the core skill: each tinted part of the learner's sentence (ماذا / لمن / الأسلوب) is linked to the part of the result it produced; a missing «لمن؟» shows as a missing part of the result.
2. It scales to all seven paths without new art for every screen.
3. It is distinct from Arabic competitors: HalaGPT, the closest one, already uses a cream background, an Aref Ruqaa headline with a yellow highlighter and IBM Plex Sans Arabic — C's signature and part of A's (panel, §5, competitor captures 2026-12-08T18:05Z).
4. Concept line and name are one idea: «كلامك يصير موقع».

## Required fixes before B becomes the design system (both reviews)
1. **Phone homepage:** the five destinations must start on the first screen (today the first card starts at 945 px on an 844 px screen). Replace the three chips with a five-destination selector that changes the example. Borrow C's 2×2 tile + «ما أعرف من وين أبدأ» row + button layout, redrawn in B's style (small made results on light frames, no doodles).
2. **Real-looking results:** no flat placeholder drawings inside the stage. Use genuine outputs we own (Claude Code-built pages from `runs/` and the old course's website runs) or licensed photos; keep «محاكاة مُعدّة» / «نتيجة حقيقية — الأداة، النموذج، التاريخ» labels.
3. **Accessibility:** focus as `outline` (chips lost it to box-shadow); tap targets ≥ 44–48 px; teaching labels ≥ 16 px; unfilled progress segments ≥ 3:1; connector descriptions tested with a screen reader.
4. **Colour load on phones:** at most one tint, one line colour and the cobalt on a phone screen; the dark stage only behind a result and ≤ 30% of the first screen; never a page background.
5. **Logo and device to production grade:** custom lettering for «يصير» (not stock Readex with a plain caret); an app icon that is not a generic text cursor; the connector as a robust component (one active line on phones, fixed routing, never crossing, reduced-motion end state).
6. Long-text face: test IBM Plex Sans Arabic against Readex Pro for paragraphs in «تعمّق أكثر».
7. Fonts as subset WOFF2 with `font-display: swap`.

## Borrowed (only these)
- From C: the phone homepage layout (fix 1) and the before/after card with exactly one change — in B the change is the tinted word that was added.
- From A: real photography only inside results, never as decoration.

## Name
«يصير» Yseer — the strategist's recommendation (`brand/strategy/NAMES.md`). Domains on 2026-12-08: yseer.sa, yseerschool.com, yseer.school not registered; yseer.com registered. Trademark «غير متحقق» (SAIP and WIPO searches needed). Latin look-alike risk: «Yesser» (Saudi e-government programme). Nothing registered or bought.
