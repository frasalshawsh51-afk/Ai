#!/usr/bin/env python3
"""Route A (صَنعة) — WCAG 2.2 contrast for every colour pair the route uses.
Formula: https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio (relative luminance, sRGB).
Usage: python3 -I brand/routes/a/tools/contrast.py [--md]
"""
import sys

P = {
    # neutrals
    "paper": "#F4EEE3", "sheet": "#FFFCF7", "bench": "#E8DFCF", "tape": "#EFE2BF",
    "ink": "#221E1A", "graphite": "#655E54", "line": "#857A6C", "rule": "#D9CEBC",
    # accents
    "clay": "#A8481F", "clay-deep": "#86391A", "clay-wash": "#F7E4D8",
    "olive": "#4F5E27", "olive-wash": "#E5E8D2",
    "blueprint": "#2A5674", "blueprint-wash": "#E0E8ED",
    # dark surface (footer, dark logo, app icon dark)
    "walnut": "#221E1A", "paper-dim": "#CFC6B8", "clay-light": "#E58A5C", "olive-light": "#B7C77F",
    "white": "#FFFFFF",
}

# (foreground, background, use, kind)  kind: text = 4.5 needed, large = 3.0, ui = 3.0
PAIRS = [
    ("ink", "paper", "body + headings on page", "text"),
    ("graphite", "paper", "secondary text, captions", "text"),
    ("clay", "paper", "text link-style action, step label", "text"),
    ("olive", "paper", "done label", "text"),
    ("blueprint", "paper", "links, info", "text"),
    ("ink", "sheet", "card + input text", "text"),
    ("graphite", "sheet", "card secondary text, placeholder", "text"),
    ("clay", "sheet", "card action text", "text"),
    ("olive", "sheet", "done text on card", "text"),
    ("blueprint", "sheet", "links on card", "text"),
    ("ink", "bench", "text on the bench tray", "text"),
    ("graphite", "bench", "captions on the bench", "text"),
    ("clay-deep", "bench", "action text on the bench (Clay text is never used on Bench)", "text"),
    ("ink", "tape", "tag text (step tag «جرّب»)", "text"),
    ("clay-deep", "tape", "tag accent text", "text"),
    ("sheet", "clay", "primary button label", "text"),
    ("white", "clay", "primary button label (white)", "text"),
    ("sheet", "clay-deep", "primary button pressed", "text"),
    ("sheet", "olive", "done chip label", "text"),
    ("sheet", "blueprint", "info chip label", "text"),
    ("ink", "clay-wash", "weak-attempt feedback text", "text"),
    ("clay-deep", "clay-wash", "weak-attempt feedback title", "text"),
    ("ink", "olive-wash", "success feedback text", "text"),
    ("olive", "olive-wash", "success feedback title", "text"),
    ("ink", "blueprint-wash", "simulation / info note text", "text"),
    ("blueprint", "blueprint-wash", "simulation label «محاكاة جاهزة»", "text"),
    ("sheet", "ink", "mini-site button in result object", "text"),
    ("clay-deep", "paper", "board numbers, station icons, emphasis", "text"),
    ("blueprint", "bench", "link on the bench («تعمّق أكثر»)", "text"),
    ("sheet", "graphite", "label on graphite swatch", "text"),
    ("paper", "walnut", "text on dark surface", "text"),
    ("paper-dim", "walnut", "secondary text on dark", "text"),
    ("clay-light", "walnut", "accent text on dark", "text"),
    ("olive-light", "walnut", "done on dark", "text"),
    # UI components and graphics (WCAG 1.4.11, 3:1)
    ("line", "sheet", "input / card border", "ui"),
    ("line", "paper", "input border on page", "ui"),
    ("clay", "paper", "primary button shape on page", "ui"),
    ("clay", "bench", "primary button shape on bench", "ui"),
    ("olive", "bench", "ruler progress fill on bench", "ui"),
    ("olive", "sheet", "ruler progress fill on sheet", "ui"),
    ("line", "bench", "ruler ticks (empty) on bench", "ui"),
    ("blueprint", "paper", "focus ring on page", "ui"),
    ("blueprint", "sheet", "focus ring on card", "ui"),
    ("clay-light", "walnut", "logo dot on dark", "ui"),
    ("clay", "paper", "logo dot on light", "ui"),
]


def lum(hex_):
    h = hex_.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    r, g, b = out
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    la, lb = lum(P[a]), lum(P[b])
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def main():
    md = "--md" in sys.argv
    fails = 0
    if md:
        print("| Foreground | Background | Use | Ratio | Needs | Result |")
        print("|---|---|---|---|---|---|")
    for fg, bg, use, kind in PAIRS:
        r = ratio(fg, bg)
        need = 4.5 if kind == "text" else 3.0
        ok = r >= need
        fails += 0 if ok else 1
        tag = ("AAA" if r >= 7 else "AA") if (ok and kind == "text") else ("pass" if ok else "FAIL")
        if md:
            print(f"| {fg} `{P[fg]}` | {bg} `{P[bg]}` | {use} | {r:.2f}:1 | {need}:1 | {tag} |")
        else:
            print(f"{fg:>14} {P[fg]} on {bg:<15} {P[bg]}  {r:5.2f}:1  need {need}  {tag:4}  {use}")
    print(f"\n{len(PAIRS)} pairs, {fails} failing")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
