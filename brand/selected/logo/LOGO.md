# Logo: «كريتيفيا أكاديمي» / Creativia Academy

Owner: logo designer (route B, selected identity). Version 2, 2026-12-08 (Asia/Riyadh). Status: proposal for the owner; nothing is published or registered. **Trademark status: «غير متحقق»** (no SAIP, WIPO or national search has been done).

This version follows three owner decisions sent on 2026-12-08:
- 21:50: the name changed from «يصير» to «كريتيفيا أكاديمي» / Creativia Academy.
- 22:00: the identity should be editorial and refined. It uses Markazi Text for display and IBM Plex Sans Arabic for UI. It must not use or imitate Thmanyah.
- 22:05: the Latin name is a first-class identity, and the icon must work without Arabic.

The «يصير» lettering study was removed from this folder. Its rule carries over: one Cobalt stroke is the signal, and it is part of a letter, never a separate cursor.

Boards (1600×1000 PNG; 2× copies in `boards/2x/`; sources are the `.html` files next to them):
`boards/logo-01-exploration.png`, `boards/logo-02-final.png`, `boards/logo-03-sizes-and-rules.png`.

## 1. Concept in two lines

**«الجرّة الأولى» (the first stroke).** The shaq of ك is the slanted top stroke that makes the shape a kaf. We redraw it longer and set it in Cobalt. The Latin C takes the same stroke at its top terminal.
It is one pen gesture that decides the letter, the way one added detail decides the result in route B («كلامك يصير شيئًا»). It is the only Cobalt element in every version.

## 2. Why this idea (board 01)

Seven ideas were drawn on the Markazi base and compared at 96 px and at 20 px:

| # | Idea | Verdict |
|---|---|---|
| 01 | The shaq of ك in Cobalt, the same stroke on the Latin C | **Chosen.** One mark works in both scripts, survives 16 px and comes from Arabic letter structure. |
| 02 | Two dots written as one stroke (the Ruq'a habit), the first in Cobalt | The word has four dot pairs and one single dot, so five marks crowd the word. Latin has no equivalent. |
| 03 | The final alif as the caret | This is again «word + blue bar», the critique of route B's first logo. In Latin it is close to Codecademy's «C|». |
| 04 | The single dot of ف in Cobalt | Close to route A's coloured dot. It disappears at small sizes. |
| 05 | The counter of ف as a lit window | Too small, and it means nothing in Latin. |
| 06 | C and its mirror (the bowl of an initial ك) facing each other | Strong idea, but close to Creative Commons «cc» and Chanel's facing Cs. |
| 07 | A non-letter symbol: a written stroke under a made tile | Reads as a screen or «eject» icon and does not carry the name. |

Why 01 wins against the brief:
- **Words become things:** the decisive stroke is the moment a shape becomes a specific letter.
- **Calm and editorial:** the rest of the word is quiet Naskh, so there is one gesture, not decoration.
- **Global:** the icon is a C, so no Arabic is needed, and an Arabic reader still sees the kaf's own stroke.
- **Not a cursor, not AI imagery:** there is no robot, brain, sparkle, chip or circuit.

## 3. Construction (what is custom)

| Element | Source | Change |
|---|---|---|
| «كريتيفيا» | Markazi Text (OFL), weight 620, shaped with HarfBuzz `hb-view`, converted to paths | The original shaq of the initial ك is removed and redrawn: **27°**, **1.22×** the original length, and the same end-cut direction. The ink diagonal now ends in a clean cut where the stroke begins (see `svg/creativia-construction.svg`, where the original shaq is dashed). The stroke keeps the junction corner, so it reads as one pen stroke laid over the body. |
| «Creativia» | Markazi Text Latin (OFL), weight 640 | The top terminal of C is removed and replaced by the same 27° stroke. It is 92 units thick, starts 34 units inside the bowl so the join is covered, and has the same end cut. |
| Monogram «C» | Markazi Text Latin, weight 700 | The same change, with a 268-unit stroke. |
| «أكاديمي» / «أكاديمية» | IBM Plex Sans Arabic SemiBold (OFL), set at 0.40 of the main word, same baseline, 120-unit gap | No change. It is a secondary word in the UI face. |
| «ACADEMY» | IBM Plex Sans (OFL), weight 560, caps, +150 units tracking, 0.30 of the main word, 330 units under the baseline | No change. |

Everything is plain SVG `path` data: no fonts, clip paths or transforms in the files. Two shapes per file: ink and `class="signal"`.

**Latin choice and why:** Markazi Text's own Latin for «Creativia». It is the companion Latin in the same font file («Copyright 2017 The Markazi Text Project Authors»). Same family, so contrast, stress and colour match the Arabic word, with no extra licence or file. IBM Plex Sans caps for «ACADEMY» because Plex is the UI family (IBM Plex Sans Arabic in the product), giving the usual editorial pairing: a serif name with a sans descriptor. IBM Plex Serif was not used because it is not in `brand/assets/fonts/` and would add a third family.

## 4. Lockups

| File (light / dark / mono) | Use |
|---|---|
| `creativia-wordmark-ar-*` | «كريتيفيا أكاديمي»: the Arabic wordmark. |
| `creativia-word-ar-*` | «كريتيفيا» alone, for tight spaces (≥ 24 px high). |
| `creativia-wordmark-latin-*` | «Creativia / ACADEMY»: the standalone Latin wordmark, used internationally. |
| `creativia-word-latin-*` | «Creativia» alone. |
| `creativia-lockup-ar-first-*` | Bilingual, Arabic over Latin, centred. |
| `creativia-lockup-latin-first-*` | Bilingual, Latin over Arabic, centred. |
| `creativia-wordmark-ar-alt-order-*` | Alternative Arabic order «أكاديمية كريتيفيا». |
| `creativia-icon-*` | App icon, 512, radius 114. |
| `creativia-favicon-*` | Small sizes, 512, radius 100, larger C. |

## 5. Colour

- **Ink** `#12161C`: letters on light.
- **Porcelain** `#F7F7F4`: background, and letters on dark.
- **Cobalt** `#2251D1`: the stroke on light (6.18:1 on Porcelain).
- **Cobalt on stage** `#8DAAF7`: the stroke on dark (7.89:1 on Stage).
- **Stage** `#14171C`: background of the dark version.

Cobalt appears **only** as the stroke, never as a background or a second element. The `mono` files set the stroke in Ink for one-colour printing.

## 6. Sizes: real-pixel test (board 03, `png/test/`)

Rendered in Chromium at 1× (the 4× zoom on the board uses these files) and at 2× downscaled. I viewed them at real size:

| Asset | 16 px | 20 px | 24 px | 32 px |
|---|---|---|---|---|
| Favicon (light and dark) | C and blue stroke clear | clear | clear | clear |
| App icon | C small, stroke visible | readable | clear | clear |
| «كريتيفيا» (height = whole word) | readable, dots faint | readable | clear | clear |
| «Creativia» | readable | clear | clear | clear |

**Minimums:**
- Favicon: 16 px.
- App icon: 24 px.
- Word marks: 24 px high on screen.
- «كريتيفيا أكاديمي» with its secondary word was not in the size test. Estimate: 32 px or more, because «أكاديمي» is set at 0.40 of the main word.
- Print minimums are not tested. As a proposal, use at least 10 mm high for the word marks.

## 7. Clear space and misuse

- Clear space on every side equals the height of the Cobalt stroke's bounding box.
- Do not:
  - recolour the stroke;
  - set the name in the plain font without the drawn stroke;
  - stretch or condense;
  - detach the stroke from the letter (it then reads as an accent, «Ć»);
  - place the logo on Cobalt or on busy photos;
  - add shadows, gradients, glow or stars.

## 8. Look-alike and name check

Visual comparison from general knowledge of these marks. No images were fetched and this is not a legal search:
- **Codecademy** (C with a bar like a cursor): we use no upright bar.
- **Creative Commons** («cc» in a circle) and **Adobe Creative Cloud** («Cc» on a colour field): we use one C, with no circle and no field.
- **Coursera** (blue wordmark): our blue is only the stroke. This is the closest colour risk.
- **Ć** (Latin letter with an acute): the stroke must stay attached.

Name: two web searches on 2026-12-08 (`"Creativia Academy"` and `"Creativia" academy OR school OR brand logo`) found no organisation of that name. Closest names found:
- Creativ Academy, Weapon Agency, 2021: https://journalofcyberpolicy.com/?p=29075
- Creative Academy, Teesside University: https://www.tees.ac.uk/schools/mima/creativeacademy/
- Creatio Academy, software training: https://academy.creatio.com/

This is weak evidence. A trademark search for «Creativia», «كريتيفيا» and the C mark in Nice classes 41, 9 and 42 is still needed.

## 9. Licences

- Outlines come from **Markazi Text** (SIL OFL 1.1, no Reserved Font Name), **IBM Plex Sans Arabic** and **IBM Plex Sans** (SIL OFL 1.1, Reserved Font Name «Plex»).
- The OFL allows using and modifying the outlines in artwork such as a logo.
- We distribute no font, and nothing here is named after a source font. Do not call the lettering «Markazi» or «Plex».
- The licence texts are kept alongside in `licences/`.
- The shaq stroke and the C terminal are our own drawing.
- Nothing is taken from, or drawn after, the Thmanyah typeface or logo.

## 10. Files and rebuild

```
svg/      21 SVG files (section 4 + creativia-construction.svg)
png/      icon 1024/512/180, favicon 16/32/48, favicon.ico (16+32+48), word marks and lockups at 400 px high
png/test/ real-size renders at 16, 20, 24 and 32 px
boards/   three boards (.html source, .png 1600×1000, 2x/ 3200×2000)
tools/    ca.mjs (shaping + drawn stroke), ca-build.mjs (files + boards), export.mjs (PNG + test)
licences/ OFL texts
```
From the repository root (needs `hb-view` from HarfBuzz, and Playwright from `app/node_modules`):
```
node brand/selected/logo/tools/ca-build.mjs
node brand/selected/logo/tools/export.mjs
node tools/render.mjs brand/selected/logo/boards/logo-01-exploration.html brand/selected/logo/boards/2x/logo-01-exploration 1600 --full
sips -z 1000 1600 brand/selected/logo/boards/2x/logo-01-exploration-1600.png --out brand/selected/logo/boards/logo-01-exploration.png
```
Repeat the last two lines for boards 02 and 03.

## 11. Risks

| Risk | Note |
|---|---|
| Customisation depth | The custom part is one redrawn stroke on Markazi outlines (plus the C terminal), not a full custom alphabet. A type designer's pass on spacing, the ف loop and the dot sizes would make «كريتيفيا» more ownable. |
| Loanword legibility | «كريتيفيا» is a transliteration, and its Arabic reading depends on the dots. It is clear from 20 px. Below that, use the icon. |
| «Ć» reading | Polish and Croatian readers may read the C with a stroke as Ć if the stroke is detached or too short. Keep the stroke attached (misuse rule). |
| Blue and learning | Coursera's blue is similar. Keep Cobalt to the stroke only. |
| Generic C monograms | Many brands use a C. Distinctiveness rests on the 27° stroke. Test recognition with real users before launch. |
| Name and trademark | Not searched. «غير متحقق». |
