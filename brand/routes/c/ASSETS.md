# Route C — external assets

Route: «من الخربشة إلى المنتج» Scribble to Shipped (working name «سوّي» Sawwi). Owner: `brand-route-c`. Logged 2026-12-08 (Asia/Riyadh).
Everything not listed here is own work made for this route: all illustrations (`src/art/*.svg`, drawn as SVG paths by `src/scripts/build_art.py`), the hand-drawn shadda and fatha marks in the logo (`src/scripts/marker.py`, `build_logo.py`), the icon set (`src/icons.svg`), all HTML/CSS and the boards. No AI image generator was used. No illustration is presented as a photograph.

## Photos (Unsplash License — https://unsplash.com/license)

| File | Photographer | Photo page | Licence | Downloaded | Used in |
|---|---|---|---|---|---|
| `photos/unsplash-Lmz2D7ZLhJM-tim-umphreys.jpg` (1400 × 933, from `images.unsplash.com/photo-1547240089-0b75465f8e80`) | Tim Umphreys (@timumphreys) | https://unsplash.com/photos/milk-being-poured-on-cappuccino-Lmz2D7ZLhJM | Unsplash License (free use, no permission needed; not an Unsplash+ photo: API fields `premium: false`, `plus: false`) | 2026-12-08 20:27 +03 | Content inside the fictional café page result (home, lesson feedback, learning card, boards 01, 04, 05, 06). Never used as decoration or as a brand image. |

Search and metadata came from `https://unsplash.com/napi/photos/Lmz2D7ZLhJM` (2026-12-08). Rejected candidates (not used, not kept in `photos/`): Pete Willis `QfTpbOey94s`, Daniel Lincoln `4MCJpRp_xbw`, Zoshua Colah `pqltPFdZaUw`, Armin Lotfi `gURxlcD9I0U`.

## Fonts (SIL Open Font License 1.1, local files in `brand/assets/fonts/`, downloaded by the lead 2026-12-08 from `github.com/google/fonts/tree/main/ofl/<family>`)

| Family | Role in Route C | File |
|---|---|---|
| Baloo Bhaijaan 2 | Arabic display and headings; letter outlines of the «سوّي», «نَبني», «صَنعة» wordmarks (converted to paths with HarfBuzz `hb-view`; the OFL allows use in logos) | `baloobhaijaan2/BalooBhaijaan2[wght].ttf` |
| Rubik | Arabic and Latin body text and UI; outlines of the Latin «sawwi» | `rubik/Rubik[wght].ttf` |
| Aref Ruqaa | Mentor's handwritten notes, ≥ 24 px only | `arefruqaa/ArefRuqaa-Regular.ttf`, `ArefRuqaa-Bold.ttf` |
| Caveat | Latin handwritten notes on English material only (board 02 sample) | `caveat/Caveat[wght].ttf` |
| JetBrains Mono | Declared in tokens for future code blocks only; not used in any screen | `jetbrainsmono/JetBrainsMono[wght].ttf` |

## Tool facts

The Claude Code tool card uses `what_ar` and `when_ar` from `research/tools/tools.json` (status `verified`, source https://code.claude.com/docs/en/overview, checked 2026-12-08). The account question keeps «[يُؤكَّد]» as the shared brief string requires.

## Names

«سوّي» follows `brand/strategy/CREATIVE_BRIEF.md` v1.1 and `NAMES.md` (nabni.sa is registered to a Saudi company, so «نبني» was dropped as the name; it appears only in the swap test). Trademark status: «غير متحقق».
