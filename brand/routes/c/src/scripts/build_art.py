#!/usr/bin/env python3
"""Route C hand-drawn marker illustrations (own work, drawn as SVG paths).
Lines are jittered centre lines with round caps: a felt-tip on paper, never clip art.
Run from the project root: python3 brand/routes/c/src/scripts/build_art.py"""
import os, sys, math, random
sys.path.insert(0, os.path.dirname(__file__))
from marker import catmull, marker

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../../.."))
OUT = os.path.join(ROOT, "brand/routes/c/src/art")
os.makedirs(OUT, exist_ok=True)
INK, SUN, TOMATO, GREEN, SKY, PAPER2 = "#1C1C1C", "#FFC531", "#C8372A", "#157A45", "#1F6FC0", "#F6F0E2"

class Pen:
    def __init__(self, seed=1, j=1.4):
        self.r = random.Random(seed); self.j = j
    def jit(self, pts, j=None):
        j = self.j if j is None else j
        return [(x + (self.r.random() - .5) * 2 * j, y + (self.r.random() - .5) * 2 * j) for x, y in pts]
    def path(self, pts, j=None, samples=8):
        c = catmull(self.jit(pts, j), samples)
        return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in c)
    def line(self, x1, y1, x2, y2, bow=2.0):
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = x2 - x1, y2 - y1; d = math.hypot(dx, dy) or 1
        b = (self.r.random() - .5) * 2 * bow
        return self.path([(x1, y1), (mx - dy / d * b, my + dx / d * b), (x2, y2)], j=0.6)
    def rect(self, x, y, w, h, over=6):
        # starts a little before the top-right corner (right-to-left hand) and overshoots at the end
        pts = [(x + w - over, y + 1), (x + w * .5, y - 1), (x + 2, y + 1), (x - 1, y + h * .5), (x + 1, y + h - 1),
               (x + w * .5, y + h + 1), (x + w, y + h - 1), (x + w + 1, y + h * .5), (x + w - 1, y + 4), (x + w - over - 10, y - 2)]
        return self.path(pts, samples=6)
    def ellipse(self, cx, cy, rx, ry, turns=1.08, start=-1.9):
        n = 22; pts = []
        for i in range(n + 1):
            a = start + 2 * math.pi * turns * i / n
            k = 1 + (self.r.random() - .5) * .05
            pts.append((cx + math.cos(a) * rx * k, cy + math.sin(a) * ry * k))
        return self.path(pts, j=0.5, samples=5)
    def scribble_text(self, x, y, w, amp=3.0, waves=None):
        # a written line seen from far away: right to left waves
        waves = waves or max(3, int(w / 11))
        pts = [(x + w - i * w / waves, y + (amp if i % 2 else -amp) * (0.6 + self.r.random() * .5)) for i in range(waves + 1)]
        return self.path(pts, j=0.4, samples=5)
    def fill(self, x, y, w, h, angle=-0.35, gap=7):
        # hatching like a quick marker fill, kept inside the box
        lines = []
        k = math.tan(angle)
        t = -h
        while t < w + h:
            x1, y1 = x + t, y + h; x2, y2 = x + t + h * -k * -1, y
            # clip by simple bounds
            p1 = (max(x, min(x + w, x1)), y1); p2 = (max(x, min(x + w, x2)), y2)
            if abs(p1[0] - p2[0]) > 2:
                lines.append(self.line(p1[0], p1[1], p2[0], p2[1], 0.8))
            t += gap
        return " ".join(lines)

def svg(vb, inner, label=""):
    w, h = vb
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">'
            f'<title>{label}</title>{inner}</svg>\n')

def strokes(d, color=INK, w=4, cls="ink"):
    return (f'<path class="{cls}" d="{d}" fill="none" stroke="{color}" stroke-width="{w}" '
            f'stroke-linecap="round" stroke-linejoin="round"/>')

def blob(x, y, w, h, seed=5, color=SUN, op=1):
    """Highlighter swipe: a soft, slightly uneven band."""
    r = random.Random(seed)
    pts = [(x + w, y + h * .2), (x + w * .66, y + h * (.05 + r.random() * .08)), (x + w * .33, y + h * (.1 + r.random() * .08)),
           (x, y + h * .18), (x - 2, y + h * .55), (x + 2, y + h * .92), (x + w * .4, y + h * (.95 - r.random() * .06)),
           (x + w * .75, y + h * (.88 + r.random() * .06)), (x + w + 2, y + h * .8), (x + w, y + h * .2)]
    c = catmull(pts, 6)
    d = "M" + " L".join(f"{a:.1f} {b:.1f}" for a, b in c) + "Z"
    return f'<path class="hl" d="{d}" fill="{color}" opacity="{op}"/>'

def write(name, content):
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(content)

W, H = 240, 160
# ---------- 1. Poster / identity ----------
p = Pen(11)
inner = blob(70, 26, 100, 70, 3)
inner += strokes(p.rect(62, 14, 116, 132)) + strokes(p.ellipse(120, 62, 26, 26))
inner += strokes(p.line(80, 108, 160, 108)) + strokes(p.scribble_text(88, 124, 64, 2.4))
inner += strokes(p.line(190, 30, 214, 20) + " " + p.line(192, 44, 220, 44) + " " + p.line(190, 58, 214, 68), w=3.4)
write("scribble-poster.svg", svg((W, H), inner, "خربشة: تصميم"))

# ---------- 2. Website ----------
p = Pen(21)
inner = blob(132, 52, 70, 46, 8)
inner += strokes(p.rect(24, 14, 192, 132))
inner += strokes(p.line(26, 36, 214, 36, 1.2))
inner += "".join(strokes(p.ellipse(x, 25, 3.5, 3.5, 1.0), w=3) for x in (200, 188, 176))
inner += strokes(p.rect(138, 50, 60, 52, 4)) + strokes(p.line(140, 52, 196, 100, 1) + " " + p.line(196, 52, 140, 100, 1), w=3)
inner += strokes(p.scribble_text(48, 58, 74, 3)) + strokes(p.scribble_text(60, 74, 62, 2.6)) + strokes(p.scribble_text(70, 89, 52, 2.6))
inner += strokes(p.rect(48, 112, 64, 22, 3))
write("scribble-site.svg", svg((W, H), inner, "خربشة: موقع"))

# ---------- 3. Video / film frame ----------
p = Pen(31)
inner = blob(92, 50, 60, 58, 12)
inner += strokes(p.rect(30, 22, 180, 116))
inner += strokes(p.line(30, 42, 210, 42, 1)) + strokes(p.line(30, 118, 210, 118, 1))
inner += "".join(strokes(p.line(x, 28, x, 36, 0.3), w=3.4) + strokes(p.line(x, 124, x, 132, 0.3), w=3.4) for x in (46, 72, 98, 124, 150, 176, 198))
inner += strokes(p.path([(108, 58), (108, 104), (146, 80), (106, 56)], j=0.8))
write("scribble-film.svg", svg((W, H), inner, "خربشة: فيديو"))

# ---------- 4. A team of helpers (three task notes and the hand-offs between them) ----------
p = Pen(41)
inner = blob(160, 34, 52, 40, 21)
for (x, y) in ((158, 26), (92, 84), (26, 26)):
    inner += strokes(p.rect(x, y, 58, 50, 4))
    inner += strokes(p.line(x + 46, y + 16, x + 14, y + 16, 1), w=3) + strokes(p.line(x + 46, y + 30, x + 22, y + 30, 1), w=3)
inner += strokes(p.path([(166, 82), (158, 104), (152, 108)]), w=3.4) + strokes(p.path([(162, 102), (152, 109), (150, 98)]), w=3.4)
inner += strokes(p.path([(90, 108), (68, 100), (60, 80)]), w=3.4) + strokes(p.path([(70, 86), (60, 78), (54, 89)]), w=3.4)
write("scribble-team.svg", svg((W, H), inner, "خربشة: فريق عمل"))

# ---------- 5. Not sure: a question mark and a dotted way to an X ----------
p = Pen(51)
inner = blob(30, 92, 50, 42, 30)
inner += strokes(p.path([(150, 50), (156, 30), (176, 20), (196, 28), (198, 48), (180, 62), (176, 80)]), w=5)
inner += strokes(p.ellipse(176, 96, 2.8, 2.8, 1.0), w=5)
dots = [(160, 110), (140, 118), (118, 116), (98, 108), (80, 110)]
inner += "".join(strokes(p.line(x, y, x - 8, y + (1 if i % 2 else -1), 0.4), w=3.4) for i, (x, y) in enumerate(dots))
inner += strokes(p.line(44, 100, 66, 124, 1) + " " + p.line(66, 100, 44, 124, 1), w=5)
write("scribble-question.svg", svg((W, H), inner, "خربشة: ما أعرف من وين أبدأ"))

# ---------- 6. Hero sketch: the café page as a phone-size sketch (pairs with the crisp page) ----------
p = Pen(61, 1.6)
HW, HH = 360, 520
inner = blob(40, 88, 280, 170, 41, SUN, 0.9)
inner += strokes(p.rect(24, 20, 312, 480), w=4.5)
inner += strokes(p.scribble_text(250, 46, 60, 2.4), w=3.4) + strokes(p.line(46, 46, 70, 46, 1) + " " + p.line(46, 54, 70, 54, 1), w=3.4)
inner += strokes(p.rect(48, 80, 264, 180, 5), w=4)
inner += strokes(p.path([(60, 246), (120, 170), (160, 214), (210, 150), (300, 246)], j=1.2), w=3.6)
inner += strokes(p.ellipse(250, 118, 16, 16), w=3.6)
inner += strokes(p.scribble_text(110, 300, 200, 4, 14), w=5) + strokes(p.scribble_text(150, 332, 160, 3, 12), w=3.6)
inner += strokes(p.scribble_text(90, 362, 220, 2.6, 16), w=3.2) + strokes(p.scribble_text(130, 386, 180, 2.6, 13), w=3.2)
inner += strokes(p.rect(176, 420, 136, 46, 4), w=4) + strokes(p.scribble_text(198, 443, 92, 2.2, 7), w=3)
write("hero-sketch-cafe.svg", svg((HW, HH), inner, "مسودة صفحة المقهى بالقلم"))

# ---------- 7. Annotation marks ----------
p = Pen(71)
write("mark-arrow.svg", svg((160, 90), strokes(p.path([(150, 18), (110, 10), (60, 22), (26, 56), (18, 76)]), w=4.5) +
                         strokes(p.path([(8, 58), (18, 78), (36, 66)], j=0.5), w=4.5), "سهم"))
p = Pen(72)
write("mark-circle.svg", svg((220, 90), strokes(p.ellipse(110, 46, 100, 36, 1.12, -2.6), w=4.5), "دائرة"))
p = Pen(73)
write("mark-check.svg", svg((90, 80), strokes(p.path([(10, 42), (24, 52), (34, 68), (56, 34), (84, 8)], j=0.6), GREEN, 7), "تمّ"))
p = Pen(74)
write("mark-caret.svg", svg((60, 70), strokes(p.path([(8, 56), (30, 14), (52, 58)], j=0.8), TOMATO, 5.5), "أضف هنا"))
p = Pen(75)
write("mark-underline.svg", svg((300, 24), strokes(p.path([(296, 10), (220, 14), (140, 12), (60, 15), (6, 12)], j=1.0), INK, 5), "خط"))
write("mark-highlight.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 60" preserveAspectRatio="none">' + blob(4, 4, 292, 52, 9) + '</svg>\n')

# ---------- 8. Logo-motion helpers: the scribbled shadda before it cleans up ----------
p = Pen(81, 2.2)
sc = ""
for k in range(3):
    pts = [(256 + 135 - k * 6, 160 + k * 4), (300, 250), (262, 170 + k * 6), (230, 250), (190, 168 - k * 4), (150, 245), (118, 168 + k * 5)]
    sc += strokes(p.path(pts, j=5), INK, 14)
write("shadda-scribble.svg", svg((512, 512), f'<rect width="512" height="512" rx="116" fill="{SUN}"/>' + sc, "شدّة مخربشة"))
print("art:", sorted(os.listdir(OUT)))
