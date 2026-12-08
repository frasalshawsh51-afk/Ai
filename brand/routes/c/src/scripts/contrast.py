#!/usr/bin/env python3
"""WCAG 2.2 contrast ratios for every text/background pair used by Route C.
Run: python3 brand/routes/c/src/scripts/contrast.py  (prints a Markdown table)."""

P = {
    "paper":        "#FFFCF5",  # Warm White, page background
    "surface":      "#FFFFFF",  # cards and UI panels
    "paper-2":      "#F6F0E2",  # sketch band (sections where drawings live)
    "ink":          "#1C1C1C",  # Marker Black: text and lines
    "ink-2":        "#57524A",  # secondary text
    "line-strong":  "#8C8476",  # input borders (non-text, needs 3:1)
    "sunflower":    "#FFC531",  # highlighter: your idea, primary button fill
    "sun-tint":     "#FFF0C2",  # idea backgrounds
    "tomato":       "#C8372A",  # red pen: what to improve
    "tomato-tint":  "#FEEFEC",
    "green":        "#157A45",  # green pen: done
    "green-tint":   "#E2F2E8",
    "sky":          "#1F6FC0",  # blue pencil: guides, links, focus
    "sky-tint":     "#ECF4FC",
    "white":        "#FFFFFF",
    "sheet":        "#FBF6EA",  # the sketch paper sheet behind drawings
}

def lum(hexc):
    h = hexc.lstrip('#')
    rgb = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

def ratio(a, b):
    la, lb = lum(P[a]), lum(P[b])
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

# (foreground, background, use, minimum)
PAIRS = [
    ("ink", "paper", "body text, headings", 4.5),
    ("ink", "surface", "text on cards", 4.5),
    ("ink", "paper-2", "text in sketch band", 4.5),
    ("ink", "sunflower", "primary button label, highlighted idea", 4.5),
    ("ink", "sun-tint", "learner's idea field", 4.5),
    ("ink", "tomato-tint", "text in 'improve' panel", 4.5),
    ("ink", "green-tint", "text in 'done' panel", 4.5),
    ("ink", "sky-tint", "text in 'info' panel", 4.5),
    ("ink-2", "paper", "secondary text", 4.5),
    ("ink-2", "surface", "secondary text on cards", 4.5),
    ("ink-2", "paper-2", "secondary text in sketch band", 4.5),
    ("ink-2", "sun-tint", "hint inside idea field", 4.5),
    ("ink-2", "green-tint", "caption in 'done' panel", 4.5),
    ("tomato", "paper", "'improve' label text", 4.5),
    ("tomato", "surface", "'improve' label on cards", 4.5),
    ("tomato", "tomato-tint", "'improve' label in its panel", 4.5),
    ("green", "paper", "'done' label text", 4.5),
    ("green", "surface", "'done' label on cards", 4.5),
    ("green", "green-tint", "'done' label in its panel", 4.5),
    ("white", "green", "success button label", 4.5),
    ("sky", "paper", "links", 4.5),
    ("sky", "surface", "links on cards", 4.5),
    ("sky", "sky-tint", "link in info panel", 4.5),
    ("paper", "ink", "dark band text, dark logo", 4.5),
    ("sunflower", "ink", "highlight word on dark band", 4.5),
    ("tomato", "paper-2", "red-pen note in sketch band", 4.5),
    ("sky", "paper-2", "blue-pencil note in sketch band", 4.5),
    ("green", "paper-2", "green-pen note in sketch band", 4.5),
    ("tomato", "sun-tint", "red-pen note on the learner's idea", 4.5),
    ("ink", "sheet", "text on sketch paper", 4.5),
    ("ink-2", "sheet", "secondary text on sketch paper", 4.5),
    ("line-strong", "surface", "input border (non-text)", 3.0),
    ("line-strong", "paper", "input border on page (non-text)", 3.0),
    ("sky", "paper", "focus ring (non-text)", 3.0),
    ("ink", "sunflower", "button outline vs fill (non-text)", 3.0),
    ("ink", "paper", "sunflower button outline vs page (non-text)", 3.0),
]

if __name__ == "__main__":
    print("| Foreground | Background | Use | Ratio | Needs | Pass |")
    print("|---|---|---|---|---|---|")
    fails = 0
    for fg, bg, use, need in PAIRS:
        r = ratio(fg, bg)
        ok = r >= need
        fails += 0 if ok else 1
        print(f"| {fg} `{P[fg]}` | {bg} `{P[bg]}` | {use} | {r:.2f}:1 | {need}:1 | {'yes' if ok else 'NO'} |")
    print(f"\n{len(PAIRS)} pairs, {fails} failing.")
    # Not used as text (documented): sunflower on paper
    print(f"Reference only (never text): sunflower on paper {ratio('sunflower','paper'):.2f}:1, line-strong vs paper-2 {ratio('line-strong','paper-2'):.2f}:1")
