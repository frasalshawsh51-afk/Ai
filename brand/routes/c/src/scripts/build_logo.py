#!/usr/bin/env python3
"""Build Route C logo SVGs (own work). Letters are outlines of Baloo Bhaijaan 2 / Rubik (OFL),
shaped with HarfBuzz (hb-view); the diacritic is replaced by a hand-drawn marker stroke.
Run from the project root:  python3 brand/routes/c/src/scripts/build_logo.py"""
import os, re, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from marker import marker, centre_d

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../../.."))
FONTS = os.path.join(ROOT, "brand/assets/fonts")
BALOO = os.path.join(FONTS, "baloobhaijaan2/BalooBhaijaan2[wght].ttf")
RUBIK = os.path.join(FONTS, "rubik/Rubik[wght].ttf")
OUT = os.path.join(ROOT, "brand/routes/c/src/logo")
os.makedirs(OUT, exist_ok=True)
ENV = dict(os.environ, LC_ALL="en_US.UTF-8", LANG="en_US.UTF-8")

INK, PAPER, SUN, TOMATO = "#1C1C1C", "#FFFCF5", "#FFC531", "#C8372A"

def shape(text, font, wght, size=200):
    """Return glyphs [(name, d, x, y)] in visual order, via hb-view (outlines) + hb-shape (names)."""
    with tempfile.TemporaryDirectory() as td:
        tf = os.path.join(td, "t.txt"); open(tf, "w", encoding="utf-8").write(text)
        sv = os.path.join(td, "o.svg")
        subprocess.run(["hb-view", f"--font-file={font}", f"--variations=wght={wght}", f"--font-size={size}",
                        "--margin=0", "--output-format=svg", f"--text-file={tf}", "-o", sv], check=True, env=ENV)
        svg = open(sv, encoding="utf-8").read()
        names = subprocess.run(["hb-shape", f"--font-file={font}", f"--variations=wght={wght}", f"--text-file={tf}",
                                "--no-clusters", "--no-positions"], capture_output=True, text=True, env=ENV, check=True).stdout
    names = names.strip().strip("[]").split("|")
    defs = dict(re.findall(r'<g id="(glyph-[\d-]+)">\s*<path d="([^"]*)"', svg))
    uses = re.findall(r'<use xlink:href="#(glyph-[\d-]+)" x="([-\d.]+)" y="([-\d.]+)"', svg)
    out = []
    for i, (gid, x, y) in enumerate(uses):
        out.append((names[i] if i < len(names) else gid, defs.get(gid, ""), float(x), float(y)))
    return out

def bbox(glyphs):
    xs, ys = [], []
    for _, d, gx, gy in glyphs:
        nums = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", d)]
        xs += [gx + n for n in nums[0::2]]; ys += [gy + n for n in nums[1::2]]
    return min(xs), min(ys), max(xs), max(ys)

def glyph_paths(glyphs, fill):
    return "\n".join(f'<path transform="translate({x:.2f} {y:.2f})" d="{d}" fill="{fill}"/>' for _, d, x, y in glyphs if d)

def shadda_points(cx, cy, w, h, tilt=-0.10):
    # hand-drawn shadda, written right to left like a pen would: a tall right tip, a short middle
    # tooth, round valleys (U, not V) and a lifted left tip. Wide and low, so it never reads as a Latin W.
    raw = [(0.50, -0.55), (0.46, -0.05), (0.38, 0.36), (0.27, 0.50), (0.16, 0.38), (0.09, 0.02),
           (0.04, -0.10), (-0.02, 0.14), (-0.10, 0.44), (-0.22, 0.52), (-0.34, 0.40), (-0.43, 0.08), (-0.50, -0.30)]
    pts = []
    for u, v in raw:
        x, y = u * w, v * h
        pts.append((cx + x, cy + y + x * tilt))
    return pts

def fatha_points(cx, cy, w, h):
    return [(cx + w*0.5, cy - h*0.5), (cx + w*0.05, cy - h*0.05), (cx - w*0.5, cy + h*0.5)]

def wordmark(text, mark, fill, mark_fill, scale_mark=1.75, stroke=16, seed=7, pad=24):
    """Arabic wordmark; `mark` is the hb glyph-name prefix of the diacritic to hand-draw."""
    g = shape(text, BALOO, 800)
    letters = [t for t in g if not t[0].startswith(mark)]
    marks = [t for t in g if t[0].startswith(mark)]
    x0, y0, x1, y1 = bbox(letters)
    mx0, my0, mx1, my1 = bbox(marks)
    cx, cy = (mx0 + mx1) / 2, (my0 + my1) / 2
    w, h = (mx1 - mx0) * scale_mark, (my1 - my0) * scale_mark
    if mark.startswith("shadda"):
        w *= 1.05; h *= 0.72  # wider and lower than the font's shadda
    cy -= h * 0.22  # give the bigger mark room above the letters
    pts = shadda_points(cx, cy, w, h) if mark.startswith("shadda") else fatha_points(cx, cy, w, h)
    md = marker(pts, stroke, seed=seed, start=0.62, end=0.55, wobble=0.10)
    top = min(y0, cy - h * 0.75)
    vb = (x0 - pad, top - pad, (x1 - x0) + 2 * pad, (y1 - top) + 2 * pad)
    body = glyph_paths(letters, fill) + f'\n<path class="mark" d="{md}" fill="{mark_fill}"/>'
    centre = centre_d(pts)
    return vb, body, centre

def svg(vb, body, bg=None, title="", extra=""):
    rect = f'<rect x="{vb[0]:.1f}" y="{vb[1]:.1f}" width="{vb[2]:.1f}" height="{vb[3]:.1f}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]:.1f} {vb[1]:.1f} {vb[2]:.1f} {vb[3]:.1f}" '
            f'role="img" aria-label="{title}"><title>{title}</title>{rect}\n{body}{extra}\n</svg>\n')

def write(name, content):
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(content)

# 1. Arabic wordmark «سوّي», light and dark
vb, body, centre = wordmark("سوّي", "shadda", INK, TOMATO)
write("sawwi-wordmark-light.svg", svg(vb, body, None, "سوّي"))
vbd, bodyd, _ = wordmark("سوّي", "shadda", PAPER, SUN)
write("sawwi-wordmark-dark.svg", svg(vbd, bodyd, INK, "سوّي"))
write("sawwi-shadda-centreline.txt", centre + "\n")

# 2. Latin «sawwi» (Rubik 700) and the bilingual lockup
lat = shape("sawwi", RUBIK, 700, 200)
lx0, ly0, lx1, ly1 = bbox(lat)
def lockup(fill, mark_fill, bg, name):
    s = 0.36  # Latin size relative to Arabic
    ax0, ay0, aw, ah = vb
    lw = (lx1 - lx0) * s
    gap = 18
    tx = ax0 + (aw - lw) / 2 - lx0 * s
    ty = ay0 + ah + gap - ly0 * s
    latin = f'<g transform="translate({tx:.1f} {ty:.1f}) scale({s})">{glyph_paths(lat, fill)}</g>'
    body_ar = wordmark("سوّي", "shadda", fill, mark_fill)[1]
    total_h = ah + gap + (ly1 - ly0) * s + 26
    write(name, svg((ax0, ay0, aw, total_h), body_ar + "\n" + latin, bg, "سوّي — Sawwi"))
lockup(INK, TOMATO, None, "sawwi-lockup-light.svg")
lockup(PAPER, SUN, INK, "sawwi-lockup-dark.svg")

# 3. Latin wordmark with the shadda over «ww»
names_lat = subprocess.run(["hb-shape", f"--font-file={RUBIK}", "--variations=wght=700", "--font-size=200"],
                           input="sawwi", capture_output=True, text=True, env=ENV).stdout
ww = [t for t in lat if t[0] == "w"]
wx0 = min(t[2] for t in ww); wx1 = max(t[2] for t in ww) + (bbox([ww[-1]])[2] - ww[-1][2])
pts = shadda_points((wx0 + wx1) / 2, ly0 - 40, (wx1 - wx0) * 0.55, 34)
latin_body = glyph_paths(lat, INK) + f'\n<path d="{marker(pts, 17, seed=7, start=0.75, end=0.6, wobble=0.1)}" fill="{TOMATO}"/>'
write("sawwi-latin-light.svg", svg((lx0 - 20, ly0 - 100, lx1 - lx0 + 40, ly1 - ly0 + 124), latin_body, None, "Sawwi"))

# 4. Symbol / app icon: the hand-drawn shadda alone
# «ـّـ»: a hand-drawn shadda over a crisp kashida (tatweel), the way Arabic shows a diacritic alone.
# The precise bar is the product; the marker stroke is the person. Both layers of the identity in one sign.
def icon(bg, fg, bar, name, seed=7):
    pts = shadda_points(256, 214, 270, 120)
    d = marker(pts, 36, seed=seed, start=0.7, end=0.6, wobble=0.06)
    body = (f'<rect width="512" height="512" rx="116" fill="{bg}"/>\n'
            f'<rect x="96" y="318" width="320" height="52" rx="26" fill="{bar}"/>\n<path d="{d}" fill="{fg}"/>')
    write(name, svg((0, 0, 512, 512), body, None, "سوّي"))
    return d
icon_d = icon(SUN, INK, INK, "sawwi-symbol-light.svg")
icon(INK, SUN, PAPER, "sawwi-symbol-dark.svg")
write("sawwi-symbol-centreline.txt", centre_d(shadda_points(256, 214, 270, 120)) + "\n")

# 5. Swap test: same system with other working names (hand-drawn fatha)
for text, nm in (("نَبني", "swap-nabni"), ("صَنعة", "swap-san3a")):
    v, b, _ = wordmark(text, "fatha", INK, TOMATO, scale_mark=1.5, stroke=20)
    write(nm + ".svg", svg(v, b, None, text))
print("logo files:", sorted(os.listdir(OUT)))
