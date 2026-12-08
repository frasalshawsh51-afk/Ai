#!/usr/bin/env python3
"""Route A (صَنعة) — build outlined logo SVGs from OFL fonts with HarfBuzz (hb-view).
Concept: the calligrapher's dot (النقطة), the unit of measure of Arabic script, is the one
"made object" in the name. The nun's dot is drawn in Clay; the symbol places that dot on a bench.
Usage (from project root): python3 -I brand/routes/a/tools/build_logo.py
Writes: brand/routes/a/src/logo/*.svg
"""
import os
import re
import subprocess
import tempfile

ROOT = os.getcwd()
FONTS = os.path.join(ROOT, "brand/assets/fonts")
MARKAZI = os.path.join(FONTS, "markazitext/MarkaziText[wght].ttf")
OUT = os.path.join(ROOT, "brand/routes/a/src/logo")
os.makedirs(OUT, exist_ok=True)

C = {"ink": "#221E1A", "paper": "#F4EEE3", "clay": "#A8481F", "clay_light": "#E58A5C",
     "walnut": "#221E1A", "graphite": "#655E54", "paper_dim": "#CFC6B8"}

NUM = re.compile(r"-?\d+(?:\.\d+)?")


def shape(text, font, wght, size=400):
    """Return list of (path_d, x, y) for each glyph, using hb-view SVG output."""
    with tempfile.TemporaryDirectory() as td:
        fn = os.path.join(td, "o.svg")
        subprocess.run(["hb-view", f"--variations=wght={wght}", f"--font-size={size}", "--margin=0",
                        "-O", "svg", "-o", fn, font, text], check=True)
        s = open(fn, encoding="utf-8").read()
    paths = dict(re.findall(r'<g id="(glyph-\d+-\d+)">\s*<path d="([^"]*)"', s))
    uses = re.findall(r'<use xlink:href="#(glyph-\d+-\d+)" x="([-\d.]+)" y="([-\d.]+)"/>', s)
    return [(paths.get(g, ""), float(x), float(y)) for g, x, y in uses]


def translate_path(d, dx, dy, k=1.0):
    """Absolute-coordinate path (hb-view emits M/L/C/Z absolute) → scaled + translated."""
    out, toks = [], re.findall(r"[MLCZ]|-?\d+(?:\.\d+)?", d)
    i, coord = 0, 0
    for t in toks:
        if t in "MLCZ":
            out.append(t); coord = 0
        else:
            v = float(t)
            v = v * k + (dx if coord % 2 == 0 else dy)
            out.append(f"{v:.2f}"); coord += 1
    return " ".join(out)


def bbox(d):
    nums = [float(n) for n in NUM.findall(d)]
    xs, ys = nums[0::2], nums[1::2]
    return min(xs), min(ys), max(xs), max(ys)


def word(text, font, wght, k, x0, base):
    """Outline a run; returns (path_d, bbox)."""
    ds = []
    for d, x, y in shape(text, font, wght):
        if d:
            ds.append(translate_path(d, x0 + x * k, base + (y - y) , k) if False else translate_path(d, 0, 0))
    return ds


def run_paths(text, font, wght, k, x0, base):
    parts = []
    for d, x, y in shape(text, font, wght):
        if not d:
            continue
        # glyph coords are relative to (x, y) with y = baseline; scale k about origin then move
        parts.append(translate_path(d, x0 + x * k, base, k))
    d = " ".join(parts)
    return d, bbox(d)


# Markazi's own nun dot (tilted square at the calligraphic pen angle), glyph units at size 400:
DOT = [(57.617188, -142.578125), (21.875, -169.140625), (43.945312, -197.265625), (79.492188, -170.703125)]
NUN_X = 384.765625  # nun glyph origin within «صنعة» at size 400
CHOSEN = "v2-start-touch"


def dot_polygon(cx, cy, scale):
    mx = sum(p[0] for p in DOT) / 4
    my = sum(p[1] for p in DOT) / 4
    pts = [((x - mx) * scale + cx, (y - my) * scale + cy) for x, y in DOT]
    return "M " + " L ".join(f"{x:.2f} {y:.2f}" for x, y in pts) + " Z", pts


def wordmark_ar(k=1.0, x0=0.0, base=0.0, dot_scale=1.18):
    d, bb = run_paths("صٮعة", MARKAZI, 700, k, x0, base)
    mx = sum(p[0] for p in DOT) / 4
    my = sum(p[1] for p in DOT) / 4
    cx, cy = x0 + (NUN_X + mx) * k, base + my * k
    dd, pts = dot_polygon(cx, cy, k * dot_scale)
    xs = [p[0] for p in pts] + [bb[0], bb[2]]
    ys = [p[1] for p in pts] + [bb[1], bb[3]]
    return d, dd, (min(xs), min(ys), max(xs), max(ys))


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" '
            f'role="img" aria-label="{title}">\n<title>{title}</title>\n{body}\n</svg>\n')


def write(name, content):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", name)


def build():
    # ---- Arabic wordmark (light + dark) ----
    d, dd, bb = wordmark_ar(k=1.0, x0=0, base=0)
    pad = 24
    w, h = bb[2] - bb[0] + 2 * pad, bb[3] - bb[1] + 2 * pad
    tx, ty = -bb[0] + pad, -bb[1] + pad
    for theme, fg, dot, bg in (("light", C["ink"], C["clay"], None), ("dark", C["paper"], C["clay_light"], C["walnut"])):
        bgr = f'<rect width="{w:.0f}" height="{h:.0f}" fill="{bg}"/>' if bg else ""
        body = (f'{bgr}<g transform="translate({tx:.2f} {ty:.2f})">'
                f'<path fill="{fg}" d="{d}"/><path fill="{dot}" d="{dd}"/></g>')
        write(f"sanaa-wordmark-ar-{theme}.svg", svg(w, h, body, "صَنعة"))

    # ---- Construction drawing: baseline (the bench) + ring around the made dot ----
    mx0 = sum(p[0] for p in DOT) / 4
    my0 = sum(p[1] for p in DOT) / 4
    dcx, dcy = NUN_X + mx0, my0
    body = (f'<g transform="translate({tx:.2f} {ty:.2f})">'
            f'<line x1="{bb[0]-20:.1f}" y1="0" x2="{bb[2]+20:.1f}" y2="0" stroke="#2A5674" stroke-width="2" stroke-dasharray="8 6"/>'
            f'<path fill="{C["ink"]}" d="{d}"/><path fill="{C["clay"]}" d="{dd}"/>'
            f'<circle cx="{dcx:.1f}" cy="{dcy:.1f}" r="52" fill="none" stroke="#2A5674" stroke-width="2" stroke-dasharray="6 5"/></g>')
    write("sanaa-wordmark-construction.svg", svg(w, h, body, "صَنعة — البناء"))

    # ---- Arabic + Latin lockup (horizontal, RTL: Arabic on the right) ----
    ld, lbb = run_paths("Sanʿa", MARKAZI, 600, 0.62, 0, 0)
    gap, rule_w = 44, 3
    lw = lbb[2] - lbb[0]
    aw = bb[2] - bb[0]
    H = bb[3] - bb[1] + 2 * pad
    W = pad + lw + gap + rule_w + gap + aw + pad
    lat_tx = pad - lbb[0]
    ar_tx = pad + lw + gap + rule_w + gap - bb[0]
    base_y = pad - bb[1]
    rule_x = pad + lw + gap
    for theme, fg, dot, sub, bg in (("light", C["ink"], C["clay"], C["graphite"], None),
                                    ("dark", C["paper"], C["clay_light"], C["paper_dim"], C["walnut"])):
        bgr = f'<rect width="{W:.0f}" height="{H:.0f}" fill="{bg}"/>' if bg else ""
        body = (f'{bgr}<g transform="translate({ar_tx:.2f} {base_y:.2f})"><path fill="{fg}" d="{d}"/><path fill="{dot}" d="{dd}"/></g>'
                f'<rect x="{rule_x:.2f}" y="{base_y - 210:.2f}" width="{rule_w}" height="{230:.0f}" fill="{sub}" opacity=".55"/>'
                f'<g transform="translate({lat_tx:.2f} {base_y:.2f})"><path fill="{fg}" d="{ld}"/></g>')
        write(f"sanaa-lockup-ar-latin-{theme}.svg", svg(W, H, body, "صَنعة Sanʿa"))

    # ---- Symbol / app icon: the dot placed on the bench ----
    # v2: the bench runs the width of the tile; the dot rests at the START of the bench
    # (right side, RTL) touching it — the first piece of work, room left for what comes next.
    # v1 (centred dot hovering over a short bar) read as an «eject» key and was rejected.
    S = 512
    mx = sum(p[0] for p in DOT) / 4
    my = sum(p[1] for p in DOT) / 4

    def symbol(sc, bench_x0, bench_x1, bench_y, bench_h, dot_cx, gap):
        pts = [((x - mx) * sc, (y - my) * sc) for x, y in DOT]
        lowest = max(p[1] for p in pts)
        cy = bench_y - gap - lowest
        dot = "M " + " L ".join(f"{x + dot_cx:.2f} {y + cy:.2f}" for x, y in pts) + " Z"
        bench = (bench_x0, bench_y, bench_x1 - bench_x0, bench_h)
        return dot, bench

    variants = {
        "v1-centre-gap": symbol(3.0, 106, 406, 318, 44, 256, 10),
        "v2-start-touch": symbol(3.0, 96, 416, 322, 46, 316, 0),
        "v3-start-gap": symbol(3.0, 96, 416, 322, 44, 330, 12),
    }
    os.makedirs(os.path.join(OUT, "explore"), exist_ok=True)
    for name, (dot, (bx, by, bw, bh)) in variants.items():
        body = (f'<rect width="{S}" height="{S}" rx="116" fill="{C["paper"]}"/>'
                f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="8" fill="{C["ink"]}"/>'
                f'<path fill="{C["clay"]}" d="{dot}"/>')
        write(f"explore/symbol-{name}.svg", svg(S, S, body, name))

    dot, (bx, by, bw, bh) = variants[CHOSEN]
    for theme, bg, bench, dcol in (("light", C["paper"], C["ink"], C["clay"]), ("dark", C["walnut"], C["paper"], C["clay_light"])):
        body = (f'<rect width="{S}" height="{S}" rx="116" fill="{bg}"/>'
                f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="8" fill="{bench}"/>'
                f'<path fill="{dcol}" d="{dot}"/>')
        write(f"sanaa-symbol-{theme}.svg", svg(S, S, body, "صَنعة — الرمز"))
    # transparent symbol (no tile), for use beside the wordmark
    body = (f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="8" fill="{C["ink"]}"/>'
            f'<path fill="{C["clay"]}" d="{dot}"/>')
    write("sanaa-symbol-mark.svg", svg(S, S, body, "صَنعة — الرمز"))


def swap_lockup(word, dotless, latin, glyph_idx, dot_pick, fname, title):
    """Swap test (brief §9 / lead v1.2): same symbol + same treatment on another name.
    glyph_idx: index (visual order, hb-view) of the letter whose dot turns Clay;
    dot_pick: which of that letter's dots (sorted right→left, i.e. reading order)."""
    k = 1.0
    sd = shape(word, MARKAZI, 700)
    sl = shape(dotless, MARKAZI, 700)
    ink_parts, clay = [], None
    for i, ((d1, x, y), (d0, _, _)) in enumerate(zip(sd, sl)):
        subs1 = [t.strip() + " Z" for t in d1.split("Z") if t.strip() and t.strip() != "M"]
        subs0 = [t.strip() + " Z" for t in d0.split("Z") if t.strip() and t.strip() != "M"]
        extra = [t for t in subs1 if t not in subs0]
        base = [t for t in subs1 if t in subs0]
        if i == glyph_idx and extra:
            extra.sort(key=lambda t: -sum(bbox(t)[0::2]))  # rightmost first
            clay_sub = extra[min(dot_pick, len(extra) - 1)]
            others = [t for t in extra if t is not clay_sub]
            bx = bbox(clay_sub)
            cx, cy = (bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2
            # enlarge the made dot 12 % about its own centre (same treatment as صنعة, a little less: paired dots sit close)
            nums = re.findall(r"[MLCZ]|-?\d+(?:\.\d+)?", clay_sub)
            out, j = [], 0
            for t in nums:
                if t in "MLCZ":
                    out.append(t); j = 0
                else:
                    v = float(t); c = cx if j % 2 == 0 else cy
                    out.append(f"{(v - c) * 1.12 + c:.2f}"); j += 1
            clay = translate_path(" ".join(out), x, 0)
            ink_parts += [translate_path(t, x, 0) for t in base + others]
        else:
            ink_parts += [translate_path(t, x, 0) for t in subs1]
    d = " ".join(ink_parts)
    bb = bbox(d + " " + (clay or ""))
    ld, lbb = run_paths(latin, MARKAZI, 600, 0.62, 0, 0)
    pad, gap, rule_w = 24, 44, 3
    # symbol (no tile) at the start (right)
    S = 512
    mx = sum(p[0] for p in DOT) / 4
    my = sum(p[1] for p in DOT) / 4
    sym_h = bb[3] - bb[1]
    sk = sym_h * 0.78 / 210.0
    lw, aw = lbb[2] - lbb[0], bb[2] - bb[0]
    sym_w = 320 * sk
    H = sym_h + 2 * pad
    W = pad + lw + gap + rule_w + gap + aw + pad  # same layout as the صنعة lockup; the symbol is shown beside it on board 03
    base_y = pad - bb[1]
    lat_tx = pad - lbb[0]
    rule_x = pad + lw + gap
    ar_tx = rule_x + rule_w + gap - bb[0]
    sx = ar_tx + bb[2] + gap
    pts = [((px - mx) * 3.0, (py - my) * 3.0) for px, py in DOT]
    lowest = max(p[1] for p in pts)
    dot = "M " + " L ".join(f"{px + 316 - 96:.2f} {py + 322 - lowest - 158:.2f}" for px, py in pts) + " Z"
    sym = (f'<g transform="translate({sx:.2f} {base_y - 210 * sk:.2f}) scale({sk:.4f})">'
           f'<rect x="0" y="164" width="320" height="46" rx="8" fill="{C["ink"]}"/><path fill="{C["clay"]}" d="{dot}"/></g>')
    body = (f'<g transform="translate({ar_tx:.2f} {base_y:.2f})"><path fill="{C["ink"]}" d="{d}"/>'
            f'<path fill="{C["clay"]}" d="{clay}"/></g>'
            f'<rect x="{rule_x:.2f}" y="{base_y - 210:.2f}" width="{rule_w}" height="230" fill="{C["graphite"]}" opacity=".55"/>'
            f'<g transform="translate({lat_tx:.2f} {base_y:.2f})"><path fill="{C["ink"]}" d="{ld}"/></g>')
    write(fname, svg(W, H, body, title))


if __name__ == "__main__":
    build()
    # «يصير»: initial ي is the last glyph in visual order; its right-hand dot becomes the Clay dot
    swap_lockup("يصير", "ٮصٮر", "Yseer", 3, 0, "swap-yseer-lockup-light.svg", "يصير Yseer — swap test")
