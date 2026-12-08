# Arabic typography test (lead agent)

Run 2026-12-08 20:10 (Asia/Riyadh). Purpose: give the three visual routes and the final selection the same evidence about Arabic faces on a phone. Owner of this file: the lead agent. Routes may append notes at the end under their letter.

## Method
- 16 OFL faces (all from the official Google Fonts repository, `github.com/google/fonts/tree/main/ofl`, with `OFL.txt`): the 11 named in `brand/strategy/CREATIVE_BRIEF.md` (`brand/assets/fonts/`) plus 10 further candidates (`research/typography/fonts/`; 5 of them shown below, the rest kept for later tests).
- Same content for every face: heading «ماذا تريد أن تصنع اليوم؟» at 28 px / 700; a realistic lesson paragraph at **18 px / 400, line height 1.75**, mixing Arabic with `Claude Code`, `README.md` and numbers; the shared feedback line at 16 px.
- Rendered in Chromium at **390 px** (phone), device scale 2: `specimen-mobile.html` → `specimen-part1.png` … `specimen-part4.png` (inspected as images). Metrics from `document.fonts.check` and canvas text metrics.

## Results (18 px body, 390 px column, 350 px text width)
| # | Face | Loaded | Lines for the paragraph | Relative letter height¹ | Relative width² | Observation |
|---|---|---|---|---|---|---|
| 1 | IBM Plex Sans Arabic | yes | 5 | 79 | 900 | Clear, calm, compact; same family as Plex Sans/Mono, so Latin tool names sit naturally. Strong body and UI face. |
| 2 | Readex Pro | yes | 7 | 85 | 1036 | Large and open, very legible, friendly geometry; built-in Latin. Strong for headings and UI; long paragraphs take ~40% more lines. |
| 3 | Noto Naskh Arabic | yes | 5 | 72 | 871 | Most "bookish" and comfortable for long reading; no Latin glyphs (Latin falls back), so pair it explicitly. Good for "the learner's own words". |
| 4 | Markazi Text | yes | 5 | 61 | 751 | Elegant but small at 18 px; use only for display sizes (≥ 32 px). |
| 5 | Rubik | yes | 6 | 75 | 974 | Rounded, modern, consistent Arabic/Latin; slightly tight joins at 16 px. |
| 6 | Baloo Bhaijaan 2 | yes | 5 | 70 | 921 | Friendly and rounded; fine for display; playful tone. |
| 7 | Alexandria | yes | 7 | 98 | 1073 | Big and wide; impressive headings; too space-hungry for body text on phones. |
| 8 | Tajawal | yes | 6 | 83 | 965 | Light strokes at Regular; needs Medium for body on phones. |
| 9 | Almarai | yes | 6 | 92 | 939 | Clean, large letter height, own Latin; very legible on phones. |
| 10 | Cairo | yes | 6 | 93 | 949 | Legible but very widely used in Arabic web, so less distinctive. |
| 11 | Noto Sans Arabic | yes | 6 | 72 | 937 | Neutral and reliable; less character. |
| 12 | Noto Kufi Arabic | yes | 7 | 95 | 1053 | Wide Kufi; good for short UI, heavy for paragraphs. |
| 13 | Vazirmatn | yes | 6 | 78 | 953 | Very even, good for body; built-in Latin. |
| 14 | Beiruti | yes | 5 | 73 | 750 | Condensed; small at 18 px; display only. |
| 15 | Zain | yes | 7 | 93 | 1099 | Airy and large; space-hungry. |
| 16 | Amiri | yes | 5 | 96 | 810 | Classical Naskh with serif Latin; formal, bookish; not for UI. |

¹ ink height of «ممممنننسس» at 100 px (bowls and teeth; higher reads larger at the same font size). ² advance width of the hero question at 100 px.

## Findings for every route
1. **Body text on phones: 18 px with line height 1.7–1.8** reads comfortably in every sans face tested. Faces with a small letter height (Markazi, Beiruti) need ≥ 20 px or should be display-only.
2. **Body face shortlist:** IBM Plex Sans Arabic (compact, calm, matched Latin + mono), Almarai and Vazirmatn (large letter height, own Latin), Noto Naskh Arabic (long reading; needs an explicit Latin pair).
3. **Display/heading shortlist:** Readex Pro, Alexandria, Baloo Bhaijaan 2, Markazi Text (≥ 32 px).
4. **Latin inside Arabic:** tool and file names (`Claude Code`, `README.md`) look best when the Arabic face has a designed Latin (Plex, Readex, Rubik, Almarai, Vazirmatn). Naskh faces without Latin must declare the Latin fallback explicitly.
5. **Separator trap:** a middle dot «·» next to numbers («من 7 · عرض») reads like the Arabic zero «٠». Use «،» or «—» or spacing between numbers in Arabic UI.
6. **Weights:** no body text below Regular (400); Tajawal Regular is too light on phones.
7. **Distinctiveness:** Cairo and Tajawal are very common on Arabic websites; prefer them only if a route has a strong reason.

## Route notes
(append below: «### Route A/B/C» with what you tested and decided)

### Route C
Tested 2026-12-08 at 390 px (Chromium, `brand/routes/c/tmp/typetest.html`, inspected as PNG): hero «ماذا تريد أن تصنع اليوم؟» in Baloo Bhaijaan 2 700/800 (34 px) against Rubik 700/800 (32 px); Rubik 400 body at 18 and 17 px / 1.75; Aref Ruqaa 400/700 at 22 and 28 px; Caveat 600.
Decided: **Baloo Bhaijaan 2 800** for display and H1–H2 only (≥ 24 px; warmer Arabic curves than Rubik 800, which looked mechanical); **Rubik** for body, UI and Latin, body **18 px / 1.75** on phones (finding 1 holds; 16 px only for captions because of Rubik's tight joins); **Aref Ruqaa 700 ≥ 24 px** for the mentor's notes only (22 px Regular already looks thin); Caveat only for Latin notes on English material. Logo letters are Baloo Bhaijaan 2 800 outlines shaped with HarfBuzz (`hb-view`, needs `LC_ALL=en_US.UTF-8` for Arabic input). Two extra traps found: dates such as «2026-12-08» flip to «08-12-2026» inside Arabic lines unless wrapped in `<bdi dir="ltr">`; Latin tool and file names need `unicode-bidi: isolate`. Fonts verified loaded (no fallback) with `brand/routes/c/src/scripts/fontcheck.mjs`.

### Route B
(route B designer, 2026-12-08 21:15) Two voices. **Readex Pro** is the school's voice for display, headings, UI and body: body 18 px on phones (19 px desktop), line height 1.75, weight 400. Its large letter height reads well, and we accept the ~40% extra lines because a lesson screen carries one idea and at most three sentences. **Noto Naskh Arabic** 500 is reserved for the learner's own sentence (24 px phone, 34 px desktop, line height 1.85/1.75); Latin inside it falls back to Readex Pro on purpose. **JetBrains Mono** for file names and commands, always isolated LTR. Display 36/64 px at 700; smallest text 14 px (tags, stage labels, weight 500). The logo uses Readex Pro 600 with the HEXP axis at 60 (outlined). Verified: all faces load in Chromium renders (`brand/routes/b/previews/qa-fonts-1280.png`); separator «·» avoided next to numbers; dates isolated with `<bdi dir="ltr">`. Open: test IBM Plex Sans Arabic for long «تعمّق أكثر» text; WebKit render not checked. Details: `brand/routes/b/ROUTE.md` §4.
