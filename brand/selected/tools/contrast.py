#!/usr/bin/env python3
"""WCAG 2.x contrast for every colour pair the «كريتيفيا أكاديمي» design system uses.

Reads the palette straight from brand/selected/tokens.css (so the table can never drift from the
tokens), computes the relative-luminance ratio (https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio)
and writes brand/selected/contrast.md. Exit code 1 if any pair is under its threshold.

Thresholds (WCAG 2.2 AA): text 4.5:1 (we hold large text to 4.5:1 too), UI components and
graphical objects 3:1 (1.4.11). Decorative pairs are listed with «decorative» and not judged.
Usage: python3 brand/selected/tools/contrast.py
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOKENS = HERE.parent / 'tokens.css'
OUT = HERE.parent / 'contrast.md'

css = TOKENS.read_text(encoding='utf-8')
palette = {m.group(1): m.group(2).upper() for m in re.finditer(r'--([a-z-]+):\s*(#[0-9A-Fa-f]{6})\b', css)}
palette['white'] = '#FFFFFF'


def lum(hex_):
    rgb = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = lum(palette[a]), lum(palette[b])
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


T, U, D = 'text', 'ui', 'decorative'
PAIRS = [
    # Text on the light surfaces
    ('ink', 'porcelain', T, 'body text, headings on the page'),
    ('ink', 'paper', T, 'text on cards, tiles, fields'),
    ('ink', 'mist', T, 'text on quiet fills and hover'),
    ('slate', 'porcelain', T, 'secondary text, captions, «الخطوة 4 من 7»'),
    ('slate', 'paper', T, 'secondary text on cards and tiles'),
    ('slate', 'mist', T, 'secondary text on quiet fills'),
    ('cobalt', 'porcelain', T, 'links, step label «جرّب»'),
    ('cobalt', 'paper', T, 'links on cards'),
    ('cobalt', 'mist', T, 'links on quiet fills'),
    ('white', 'cobalt', T, 'primary button label'),
    ('white', 'cobalt-press', T, 'primary button label, hover and pressed'),
    ('paper', 'ink', T, 'check mark and label on the selected badge'),
    ('alert', 'porcelain', T, 'system problem message (copy failed)'),
    ('alert', 'paper', T, 'system problem message in a card'),
    # Sentence parts
    ('ink', 'mint', T, 'marked part «ماذا» and its tag'),
    ('ink', 'sky', T, 'marked part «لمن» and its tag'),
    ('ink', 'sand', T, 'marked part «الأسلوب» and its tag'),
    # The stage
    ('on-stage', 'stage', T, 'text on the result stage'),
    ('on-stage-muted', 'stage', T, 'secondary text and label metadata on the stage'),
    ('on-stage', 'stage-raise', T, 'text on a raised stage panel'),
    ('on-stage-muted', 'stage-raise', T, 'secondary text on a raised stage panel'),
    ('cobalt-on-stage', 'stage', T, 'link on the stage'),
    # UI components and graphics (3:1)
    ('cobalt', 'porcelain', U, 'focus outline, caret, progress «now», primary button edge'),
    ('cobalt', 'paper', U, 'focus outline on cards and tiles'),
    ('cobalt', 'mist', U, 'focus outline on quiet fills'),
    ('cobalt-on-stage', 'stage', U, 'focus outline and caret on the stage'),
    ('ink', 'porcelain', U, 'field border, selected tile border, progress «done»'),
    ('ink', 'paper', U, 'selected tile border on a white tile'),
    ('slate', 'porcelain', U, 'control border (chips, quiet button), dashed «محاكاة جاهزة» on light'),
    ('slate', 'paper', U, 'control border inside cards'),
    ('pewter', 'porcelain', U, 'progress «to do» segment, idle tile border'),
    ('pewter', 'paper', U, 'progress «to do» inside a card'),
    ('pewter', 'mist', U, 'progress «to do» on a quiet fill'),
    ('on-stage-muted', 'stage', U, 'dashed or solid source label border on the stage'),
    ('line-what', 'porcelain', U, 'connector, bracket, dashed slot «ماذا» on the page'),
    ('line-what', 'paper', U, 'connector and dashed slot «ماذا» in a field or card'),
    ('line-what', 'mist', U, 'bracket «ماذا» on a light result frame'),
    ('line-what', 'stage', U, 'connector and bracket «ماذا» on the stage'),
    ('line-what', 'mint', U, 'underline of «ماذا» on its own tint'),
    ('line-who', 'porcelain', U, 'connector, bracket, dashed slot «لمن»'),
    ('line-who', 'paper', U, 'dashed slot «لمن» in a field; weak-note edge and «؟» icon'),
    ('line-who', 'mist', U, 'bracket «لمن» on a light result frame'),
    ('line-who', 'stage', U, 'connector and bracket «لمن» on the stage'),
    ('line-who', 'sky', U, 'underline of «لمن» on its own tint'),
    ('line-style', 'porcelain', U, 'connector, bracket, dashed slot «الأسلوب»'),
    ('line-style', 'paper', U, 'dashed slot «الأسلوب» in a field or card'),
    ('line-style', 'mist', U, 'bracket «الأسلوب» on a light result frame'),
    ('line-style', 'stage', U, 'connector and bracket «الأسلوب» on the stage'),
    ('line-style', 'sand', U, 'underline of «الأسلوب» on its own tint'),
    ('alert', 'paper', U, 'alert icon and edge in a card'),
    # Decorative only (never the only boundary of a control)
    ('rule', 'porcelain', D, 'hairline dividers'),
    ('mist', 'porcelain', D, 'quiet fill against the page (the frame is defined by content or a border)'),
    ('paper', 'porcelain', D, 'white card on the page (cards add a hairline and elevation-1)'),
    ('mint', 'porcelain', D, 'part tint against the page (the tag text and underline carry the meaning)'),
    ('sky', 'porcelain', D, 'part tint against the page'),
    ('sand', 'porcelain', D, 'part tint against the page'),
    ('stage', 'porcelain', D, 'the stage against the page'),
]

need = {T: 4.5, U: 3.0}
rows, fails = [], []
for fg, bg, kind, use in PAIRS:
    r = ratio(fg, bg)
    if kind == D:
        verdict = 'decorative'
    else:
        ok = r >= need[kind]
        verdict = 'pass' if ok else 'FAIL'
        if not ok:
            fails.append((fg, bg, r))
    rows.append(f"| `{fg}` {palette[fg]} | `{bg}` {palette[bg]} | {kind} | {use} | {r:.2f}:1 | {need.get(kind, '—') if kind != D else '—'} | {verdict} |")

judged = sum(1 for p in PAIRS if p[2] != D)
lowest_text = min((ratio(f, b), f, b) for f, b, k, _ in PAIRS if k == T)
lowest_ui = min((ratio(f, b), f, b) for f, b, k, _ in PAIRS if k == U)
md = [
    '# Contrast of every colour pair in the «كريتيفيا أكاديمي» design system',
    '',
    'Generated by `brand/selected/tools/contrast.py` from `brand/selected/tokens.css` (WCAG 2.x relative-luminance formula, '
    'https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio). Thresholds, WCAG 2.2 AA: text 4.5:1 (held for large text too), '
    'UI components and graphics 3:1 (SC 1.4.11). Decorative pairs are listed but not judged; none of them is the only cue for anything.',
    '',
    '| Foreground | Background | Kind | Where it is used | Ratio | Needs | Result |',
    '|---|---|---|---|---|---|---|',
    *rows,
    '',
    f'**{judged} judged pairs, {len(fails)} below threshold.** Lowest text pair: `{lowest_text[1]}` on `{lowest_text[2]}` {lowest_text[0]:.2f}:1. '
    f'Lowest UI pair: `{lowest_ui[1]}` on `{lowest_ui[2]}` {lowest_ui[0]:.2f}:1.',
    '',
]
OUT.write_text('\n'.join(md), encoding='utf-8')
print(f'{judged} judged pairs, {len(fails)} failing; lowest text {lowest_text[0]:.2f} ({lowest_text[1]}/{lowest_text[2]}), lowest UI {lowest_ui[0]:.2f} ({lowest_ui[1]}/{lowest_ui[2]})')
for f in fails:
    print('FAIL', f)
sys.exit(1 if fails else 0)
