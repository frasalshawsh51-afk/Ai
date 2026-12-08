# Route B «يصير»: external assets

Owner: route B designer. Last updated 2026-12-08 21:05 (Asia/Riyadh). The lead merges this list into `brand/assets/ASSET_REGISTER.md` if route B is selected.

## Fonts (all SIL Open Font License 1.1)

Loaded from the shared folders with `@font-face` in `src/fonts.css` (relative paths, nothing copied). Source for every family: the official Google Fonts repository, `https://github.com/google/fonts/tree/main/ofl/<family>`, downloaded by the lead on 2026-12-08 20:08 (see `brand/assets/ASSET_REGISTER.md`). Each folder keeps its `OFL.txt`.

| Family | File used | Role in route B | Copyright line (first line of its `OFL.txt`) | Licence | Date used |
|---|---|---|---|---|---|
| Readex Pro | `brand/assets/fonts/readexpro/ReadexPro[HEXP,wght].ttf` | the school's voice: display, headings, UI, body, Latin; logo outlines | «Copyright 2018 The Readex Pro Project Authors (https://github.com/ThomasJockin/readexpro), with Reserved Font Name “RevReading Lexend”.» | OFL 1.1 | 2026-12-08 |
| Noto Naskh Arabic | `brand/assets/fonts/notonaskharabic/NotoNaskhArabic[wght].ttf` | the learner's voice: the sentence they write | «Copyright 2022 The Noto Project Authors (https://github.com/notofonts/arabic)» | OFL 1.1 | 2026-12-08 |
| JetBrains Mono | `brand/assets/fonts/jetbrainsmono/JetBrainsMono[wght].ttf` | file names, commands, specs | «Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)» | OFL 1.1 | 2026-12-08 |
| IBM Plex Sans Arabic | `brand/assets/fonts/ibmplexsansarabic/IBMPlexSansArabic-Regular.ttf` | declared in `fonts.css` for comparison only; not used on any screen | «Copyright © 2017 IBM Corp. with Reserved Font Name "Plex"» | OFL 1.1 | 2026-12-08 |

Reserved Font Name note: the logo does not use the name «RevReading Lexend» or «Plex»; it only uses outlines (below).

**Logo outlines.** `src/logo/*.svg` contain glyph outlines of Readex Pro (wght 600, HEXP 60; Latin wght 500), shaped with HarfBuzz `hb-view` 2026-12-08 and flattened by `tools/outline.py`. OFL 1.1 allows this: a logo made from outlined glyphs is artwork, not a font, and is not a «Modified Version» of the font software. The caret and icon shapes are own work.

## Photos

**None used.** Planned: two Unsplash photos for the café page a learner builds (a coffee bar and students studying), under the Unsplash License (https://unsplash.com/license).

Blocker, 2026-12-08 20:27–20:31 (Asia/Riyadh): from this machine, `unsplash.com` photo pages, the download endpoint and the public JSON endpoint returned a bot-protection page («Checking your browser…», then «Access Denied: error code 4d1dbaddfcc0f385») to `curl`, to headless Chromium and to the OpenClaw browser. `images.unsplash.com` answered, but without the photo page there was no way to confirm the photographer, the licence (Unsplash License or the paid Unsplash+) or the page URL. No image was downloaded or used.

Candidates found by web search (licence stated in the search snippets, not checked on the page): https://unsplash.com/photos/barista-making-coffee-behind-counter-in-cafe-GLzzp7yMoSo (Mehrpouya H) and https://unsplash.com/photos/two-women-studying-together-at-a-table-NQ5pqConI6s. To add them: open each page in a normal browser, confirm «Free to use under the Unsplash License» and that no logo is visible, download, then log photographer, page URL and date here.

## Own work (no external source)

- Café cup, poster, storyboard, team board and question-mark thumbnails: vector drawings made for this route (`src/home.html`, `src/results.css`, boards). They are drawings, not photos, and are shown inside results labelled «محاكاة جاهزة».
- Icons `src/icons.svg` (18 icons), the connector device (`src/connect.js`), the boards.
- Fictional content: the café page copy («مكان هادئ للمذاكرة», «قهوة مختصة في الرياض», «اطلب الآن») belongs to a prepared simulation.

## Tool facts shown

The tool card uses `what_ar` and `when_ar` for Claude Code from `research/tools/tools.json` (status `verified`, source https://code.claude.com/docs/en/overview, checked 2026-12-08). The account answer stays «[يُؤكَّد]» as the shared test string requires.
