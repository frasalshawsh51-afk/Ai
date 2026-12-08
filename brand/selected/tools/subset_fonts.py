#!/usr/bin/env python3
"""Build the «كريتيفيا أكاديمي» web fonts: subset WOFF2 files with their OFL.txt.

Sources: brand/assets/fonts/<family>/ (official Google Fonts repository, SIL OFL 1.1, downloaded 2026-12-08).
Output:  brand/selected/fonts/<family>/  and  app/src/assets/fonts/<family>/  (identical files);
         alternatives (not loaded) only in brand/selected/fonts/alternatives/.

Subset = Arabic (U+0600–06FF, 0750–077F, 08A0–08FF, FB50–FDFF, FE70–FEFF) + Basic Latin + the
punctuation and bidi controls the school writes («» ، ؛ ؟ – — … ‹› arrows, ZWNJ/ZWJ, LRM/RLM, isolates).
All OpenType layout features are kept (Arabic shaping needs them). Variable axes are kept for weight
and pinned for Readex Pro's HEXP (alternative face only).

Run with the project venv (fontTools + brotli):
  <venv>/bin/python brand/selected/tools/subset_fonts.py
"""
import io
import shutil
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[3]          # ai-school/
SRC = ROOT / 'brand' / 'assets' / 'fonts'
OUTS = [ROOT / 'brand' / 'selected' / 'fonts', ROOT / 'app' / 'src' / 'assets' / 'fonts']

ARABIC = ['U+0600-06FF', 'U+0750-077F', 'U+08A0-08FF', 'U+FB50-FDFF', 'U+FE70-FEFF']
# The learner's Naskh: core Arabic only (61 KB instead of 96 KB) and NO Latin letters, so Latin words
# inside the learner's sentence fall back to Readex Pro on purpose (--font-learner).
ARABIC_CORE = ['U+0600-06FF', 'U+FE70-FEFF', 'U+FDF2', 'U+FDFA']
LATIN = ['U+0020-007E', 'U+00A0', 'U+00A9', 'U+00AB', 'U+00B7', 'U+00BB', 'U+00D7']
LATIN_NO_LETTERS = ['U+0020-0040', 'U+005B-0060', 'U+007B-007E', 'U+00A0', 'U+00AB', 'U+00BB']
# Global-ready Latin (English and other Latin-script languages later): Latin-1 Supplement + Latin Extended-A.
LATIN_WIDE = ['U+0020-007E', 'U+00A0-00FF', 'U+0100-017F', 'U+0131', 'U+0152-0153', 'U+02C6', 'U+02DA', 'U+02DC', 'U+2122']
PUNCT = ['U+200B-200F', 'U+2010-2015', 'U+2018-201F', 'U+2022', 'U+2026', 'U+202A-202E', 'U+2039-203A',
         'U+2060', 'U+2066-2069', 'U+2190-2193', 'U+2212', 'U+25CC']

APP = 'app'   # shipped in the app and in brand/selected/fonts/
ALT = 'alt'   # alternatives only (brand/selected/fonts/alternatives/), not loaded anywhere

JOBS = [
    # (where, family folder, source file, output file, axis limits, unicode ranges)
    # Display: Markazi Text (editorial naskh) for the wordmark, display, H1 and H2 at 28 px or more.
    (APP, 'markazitext', 'MarkaziText[wght].ttf', 'markazi-text/MarkaziText-arabic-latin-wght.woff2',
     {'wght': (400, 700)}, ARABIC_CORE + LATIN + PUNCT),
    # Accented Latin for later languages, split out with unicode-range so Arabic pages never download it.
    (APP, 'markazitext', 'MarkaziText[wght].ttf', 'markazi-text/MarkaziText-latin-ext-wght.woff2',
     {'wght': (400, 700)}, ['U+00A0-00FF', 'U+0100-017F', 'U+0131', 'U+0152-0153', 'U+02C6', 'U+02DA', 'U+02DC', 'U+2122']),
    # LTR (English) UI face and the learner's line in LTR: IBM Plex Sans upright and italic, width pinned to 100.
    # Declared in tokens; browsers download them only on pages whose text uses them (lang="en").
    (APP, 'ibmplexsans', 'IBMPlexSans[wdth,wght].ttf', 'ibm-plex-sans/IBMPlexSans-latin-wght.woff2',
     {'wght': (400, 600), 'wdth': 100}, LATIN_WIDE + PUNCT),
    (APP, 'ibmplexsans', 'IBMPlexSans-Italic[wdth,wght].ttf', 'ibm-plex-sans/IBMPlexSans-Italic-latin-wght.woff2',
     {'wght': (400, 600), 'wdth': 100}, LATIN_WIDE + PUNCT),
    # Body and UI: IBM Plex Sans Arabic 400 and 600 (its Latin is IBM Plex Sans).
    (APP, 'ibmplexsansarabic', 'IBMPlexSansArabic-Regular.ttf', 'ibm-plex-sans-arabic/IBMPlexSansArabic-arabic-latin-400.woff2',
     None, ARABIC + LATIN + PUNCT),
    (APP, 'ibmplexsansarabic', 'IBMPlexSansArabic-SemiBold.ttf', 'ibm-plex-sans-arabic/IBMPlexSansArabic-arabic-latin-600.woff2',
     None, ARABIC + LATIN + PUNCT),
    # The learner's sentence: Noto Naskh Arabic, core Arabic, no Latin letters.
    (APP, 'notonaskharabic', 'NotoNaskhArabic[wght].ttf', 'noto-naskh-arabic/NotoNaskhArabic-arabic-wght.woff2',
     {'wght': (400, 700)}, ARABIC_CORE + LATIN_NO_LETTERS + PUNCT),
    # Code and file names: IBM Plex Mono 400 (same superfamily as the UI face).
    (APP, 'ibmplexmono', 'IBMPlexMono-Regular.ttf', 'ibm-plex-mono/IBMPlexMono-latin-400.woff2',
     None, LATIN + ['U+2010-2015', 'U+2018-201F', 'U+2026', 'U+2190-2193']),
    # Alternatives kept for a quick swap through tokens (route B's original faces). Not loaded.
    (ALT, 'readexpro', 'ReadexPro[HEXP,wght].ttf', 'alternatives/readex-pro/ReadexPro-arabic-latin-wght.woff2',
     {'HEXP': 0, 'wght': (300, 700)}, ARABIC + LATIN + PUNCT),
    (ALT, 'jetbrainsmono', 'JetBrainsMono[wght].ttf', 'alternatives/jetbrains-mono/JetBrainsMono-latin-wght.woff2',
     {'wght': (400, 600)}, LATIN + ['U+2010-2015', 'U+2018-201F', 'U+2026', 'U+2190-2193']),
]


def unicodes(ranges):
    out = []
    for r in ranges:
        r = r.replace('U+', '')
        if '-' in r:
            a, b = r.split('-')
            out.extend(range(int(a, 16), int(b, 16) + 1))
        else:
            out.append(int(r, 16))
    return out


def build(where, folder, src_name, out_rel, limits, ranges):
    font = TTFont(SRC / folder / src_name, lazy=False)
    if limits:
        font = instancer.instantiateVariableFont(font, limits, updateFontNames=False)
        buffer = io.BytesIO()          # round-trip so the subsetter sees fully compiled tables
        font.save(buffer)
        buffer.seek(0)
        font = TTFont(buffer, lazy=False)
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    options.name_IDs = ['*']
    options.name_languages = ['*']
    options.notdef_outline = True
    options.glyph_names = False
    options.hinting = False
    sub = subset.Subsetter(options)
    sub.populate(unicodes=unicodes(ranges))
    sub.subset(font)
    results = []
    for out_root in (OUTS if where == APP else OUTS[:1]):
        target = out_root / out_rel
        target.parent.mkdir(parents=True, exist_ok=True)
        font.flavor = 'woff2'
        font.save(target)
        shutil.copyfile(SRC / folder / 'OFL.txt', target.parent / 'OFL.txt')
        results.append(target)
    src_size = (SRC / folder / src_name).stat().st_size
    print(f'{out_rel}: {src_size/1024:.0f} KB TTF -> {results[0].stat().st_size/1024:.0f} KB WOFF2')


if __name__ == '__main__':
    for job in JOBS:
        build(*job)
