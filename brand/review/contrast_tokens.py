#!/usr/bin/env python3
"""Recompute WCAG 2.x contrast for each route's main text/background pairs,
reading the hex values straight from brand/routes/<r>/src/tokens.css
(independent of the designers' own contrast scripts).

Usage: python3 -I brand/review/contrast_tokens.py   (run from the ai-school root)
Writes brand/review/contrast_tokens.md
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]

def tokens(route):
    css = (ROOT / f"brand/routes/{route}/src/tokens.css").read_text(encoding="utf-8")
    return {m.group(1): m.group(2).upper() for m in re.finditer(r"--([a-z0-9-]+)\s*:\s*(#[0-9A-Fa-f]{6})\b", css)}

def lum(hex_):
    h = hex_.lstrip("#")
    rgb = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

# (foreground token or literal, background token or literal, use, need)
PAIRS = {
    "a": [
        ("ink", "paper", "body + headings on page", 4.5),
        ("graphite", "paper", "secondary text", 4.5),
        ("graphite", "bench", "captions on the bench tray", 4.5),
        ("ink", "sheet", "card + field text", 4.5),
        ("ink", "tape", "step tag «جرّب»", 4.5),
        ("#FFFFFF", "clay", "primary button label", 4.5),
        ("clay", "paper", "Clay text on page", 4.5),
        ("clay", "bench", "Clay text on bench (designer bans it)", 4.5),
        ("olive", "paper", "done label", 4.5),
        ("blueprint", "blueprint-wash", "«محاكاة جاهزة» label", 4.5),
        ("clay-deep", "clay-wash", "weak-feedback title", 4.5),
        ("olive", "olive-wash", "success title", 4.5),
        ("line", "paper", "field border (non-text)", 3.0),
        ("line", "bench", "ruler ticks (non-text)", 3.0),
        ("bench", "paper", "bench tray vs page (surface edge)", 3.0),
        ("blueprint", "paper", "focus ring (non-text)", 3.0),
    ],
    "b": [
        ("ink", "porcelain", "body + headings", 4.5),
        ("slate", "porcelain", "secondary text", 4.5),
        ("slate", "mist", "secondary text on quiet fill", 4.5),
        ("ink", "paper", "field / card text", 4.5),
        ("#FFFFFF", "cobalt", "primary button label", 4.5),
        ("cobalt", "porcelain", "links, «جرّب» label", 4.5),
        ("ink", "part-what", "Mint-tinted word", 4.5),
        ("ink", "part-who", "Sky-tinted word", 4.5),
        ("ink", "part-style", "Sand-tinted word", 4.5),
        ("on-stage", "stage", "text on result stage", 4.5),
        ("on-stage-muted", "stage", "secondary text on stage", 4.5),
        ("line-what", "porcelain", "connector «ماذا» (non-text)", 3.0),
        ("line-who", "porcelain", "connector «لمن» (non-text)", 3.0),
        ("line-style", "porcelain", "connector «الأسلوب» (non-text)", 3.0),
        ("line-who", "stage", "connector crossing the stage (non-text)", 3.0),
        ("line-style", "part-style", "underline on its own tint (non-text)", 3.0),
        ("mist", "porcelain", "todo progress segment vs page (non-text)", 3.0),
        ("cobalt", "porcelain", "focus ring (non-text)", 3.0),
    ],
    "c": [
        ("c-ink", "c-paper", "body + headings", 4.5),
        ("c-ink-2", "c-paper", "secondary text", 4.5),
        ("c-ink", "c-surface", "card text", 4.5),
        ("c-ink", "c-sun", "primary button label (Ink on Sunflower)", 4.5),
        ("c-ink", "c-sun-tint", "learner idea field", 4.5),
        ("c-tomato", "c-tomato-tint", "«improve» label in its panel", 4.5),
        ("c-green", "c-green-tint", "«done» label in its panel", 4.5),
        ("c-sky", "c-paper", "links, blue-pencil notes", 4.5),
        ("c-sky", "c-paper-2", "blue Ruqaa note on sketch band", 4.5),
        ("#FFFFFF", "c-green", "success button label", 4.5),
        ("c-sun", "c-paper", "Sunflower vs page (button fill edge, non-text)", 3.0),
        ("c-line-strong", "c-paper", "field border (non-text)", 3.0),
        ("c-line", "c-paper", "card hairline (decorative; non-text)", 3.0),
        ("c-sky", "c-paper", "focus ring (non-text)", 3.0),
    ],
}

def resolve(tok, t):
    return tok.upper() if tok.startswith("#") else t[tok]

def main():
    out = ["# Contrast recomputed from each route's tokens.css", "",
           "Script: `brand/review/contrast_tokens.py` (WCAG 2.x relative luminance; 4.5:1 text, 3:1 non-text and large text).", ""]
    fails = []
    for r, pairs in PAIRS.items():
        t = tokens(r)
        out += [f"## Route {r.upper()}", "", "| Foreground | Background | Use | Ratio | Needs | Result |", "|---|---|---|---|---|---|"]
        for fg, bg, use, need in pairs:
            f, b = resolve(fg, t), resolve(bg, t)
            rt = ratio(f, b)
            res = "pass" if rt >= need else "**FAIL**"
            if rt < need:
                fails.append(f"{r.upper()}: {fg} on {bg} ({use}) {rt:.2f}:1 < {need}")
            out.append(f"| {fg} `{f}` | {bg} `{b}` | {use} | {rt:.2f}:1 | {need}:1 | {res} |")
        out.append("")
    out += ["## Below threshold", ""] + ([f"- {x}" for x in fails] or ["- none"]) + [""]
    p = ROOT / "brand/review/contrast_tokens.md"
    p.write_text("\n".join(out), encoding="utf-8")
    print("\n".join(out))

if __name__ == "__main__":
    main()
