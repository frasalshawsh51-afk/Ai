#!/usr/bin/env python3
"""Builds src/motion.html: Route C motion principles with inline SVG (so CSS can drive every stroke).
Run from the project root: python3 brand/routes/c/src/scripts/build_motion.py"""
import os, re
HERE = os.path.dirname(__file__)
SRC = os.path.abspath(os.path.join(HERE, ".."))

def inner(path, cls=""):
    s = open(os.path.join(SRC, path), encoding="utf-8").read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    body = re.sub(r"^.*?<svg[^>]*>", "", s, flags=re.S)
    body = re.sub(r"</svg>\s*$", "", body).replace("<title>", "<!--").replace("</title>", "-->")
    i = 0
    def add(m):
        nonlocal i
        i += 1
        return f'<path pathLength="1" style="--i:{i}" class="ink"'
    body = re.sub(r'<path class="ink"', add, body)
    return f'<svg class="{cls}" viewBox="{vb}" aria-hidden="true">{body}</svg>'

sketch = inner("art/hero-sketch-cafe.svg", "draw")
scrib = inner("art/shadda-scribble.svg", "scrib")
clean = re.sub(r"<title>.*?</title>", "", open(os.path.join(SRC, "logo/sawwi-symbol-light.svg"), encoding="utf-8").read())
clean = clean.replace("<svg ", '<svg class="clean" aria-hidden="true" ', 1)
check = inner("art/mark-check.svg", "draw")
rect = inner("art/scribble-site.svg", "draw")

def frames(svg_html, kind):
    cells = []
    for t, lab in ((0.15, "0.15 ث"), (0.45, "0.45 ث"), (0.8, "0.8 ث"), (2.0, "النهاية")):
        cells.append(f'<figure class="kf {kind}" style="--t:{t}s">{svg_html}<figcaption>{lab}</figcaption></figure>')
    return "".join(cells)

html = f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>سوّي: مبادئ الحركة</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<style>
body{{padding:24px var(--gutter) 48px}}
.wrap{{max-width:1200px;margin:0 auto}}
.grid{{display:grid;gap:20px;margin-top:20px}}
.demo{{padding:18px}}
.demo .stagebox{{background:var(--c-paper-2);border-radius:16px;height:300px;display:grid;place-items:center;position:relative;overflow:hidden}}
.demo h2{{font:600 20px/1.4 var(--f-ui);margin:14px 0 4px}}
.demo p{{margin:0;color:var(--c-ink-2);font:var(--t-small)}}
.replay{{margin-top:14px}}
svg.draw{{height:260px;width:auto}}
/* 1. a line draws itself: like a pen, slow start, quick middle, soft landing; strokes follow each other */
.play svg .ink{{stroke-dasharray:1;stroke-dashoffset:1;animation:draw var(--d-draw) var(--e-pen) forwards;animation-delay:calc(var(--i) * 70ms)}}
.play svg .hl{{transform-box:fill-box;transform-origin:right center;transform:scaleX(0);animation:swipe 420ms var(--e-out) forwards;animation-delay:900ms}}
@keyframes draw{{to{{stroke-dashoffset:0}}}}
@keyframes swipe{{to{{transform:scaleX(1)}}}}
/* 2. scribble → clean: the scribble is drawn, then the clean mark snaps in (the only overshoot in the system) */
.sc{{position:relative;width:200px;height:200px}}
.sc svg{{position:absolute;inset:0;width:100%;height:100%}}
.play .sc .scrib{{animation:out 260ms var(--e-out) forwards;animation-delay:1000ms}}
.play .sc .clean{{opacity:0;transform:scale(.86);animation:snap var(--d-clean) var(--e-snap) forwards;animation-delay:1050ms}}
@keyframes out{{to{{opacity:0;transform:scale(.96)}}}}
@keyframes snap{{to{{opacity:1;transform:scale(1)}}}}
/* 3. button: rough marker box → crisp button */
.bt{{position:relative;width:300px;height:160px;display:grid;place-items:center}}
.bt svg{{position:absolute;inset:0;width:100%;height:100%}}
.bt .btn{{opacity:0}}
.play .bt svg{{animation:out 240ms var(--e-out) forwards;animation-delay:1300ms}}
.play .bt .btn{{animation:snap var(--d-clean) var(--e-snap) forwards;animation-delay:1350ms;transform:scale(.9)}}
/* 4. progress is a stroke being drawn */
.pg{{width:86%}}
.pg .progress i.fill{{background:var(--c-ink);opacity:1;transform-origin:right;transform:scaleX(0)}}
.play .pg .progress i.fill{{animation:swipe 600ms var(--e-pen) forwards;animation-delay:400ms}}
.pg .tick{{width:70px;margin:18px auto 0}}
.pg svg.draw{{height:64px}}
.play .pg .tick .ink{{animation-delay:1000ms}}
/* key frames (static, for the board): each copy is paused at time --t */
.kfs{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}}
@media (min-width:900px){{.kfs{{grid-template-columns:repeat(4,minmax(0,1fr))}}}}
.kf{{margin:0;background:var(--c-paper-2);border-radius:14px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px}}
.kf svg{{height:170px;width:auto;max-width:100%}}
.kf figcaption{{font:500 15px/1.3 var(--f-ui);color:var(--c-ink-2)}}
.kf .ink{{stroke-dasharray:1;stroke-dashoffset:1;animation:draw var(--d-draw) var(--e-pen) forwards paused;animation-delay:calc(var(--i) * 70ms - var(--t))}}
.kf .hl{{transform-box:fill-box;transform-origin:right center;transform:scaleX(0);animation:swipe 420ms var(--e-out) forwards paused;animation-delay:calc(900ms - var(--t))}}
.kf.sym{{position:relative}}
.kf.sym .box{{position:relative;width:100%;max-width:170px;aspect-ratio:1}}
.kf.sym .box svg{{position:absolute;inset:0;width:100%;height:100%}}
.kf.sym .scrib{{animation:out 260ms var(--e-out) forwards paused;animation-delay:calc(1000ms - var(--t))}}
.kf.sym .clean{{opacity:0;transform:scale(.86);animation:snap var(--d-clean) var(--e-snap) forwards paused;animation-delay:calc(1050ms - var(--t))}}
.rm{{margin-top:28px;padding:18px}}
@media (min-width:900px){{.grid{{grid-template-columns:1fr 1fr}}}}
/* reduced motion: end states only, nothing moves */
@media (prefers-reduced-motion:reduce){{
  .play svg .ink,.kf .ink{{stroke-dashoffset:0;animation:none}}
  .play svg .hl,.kf .hl{{transform:none;animation:none}}
  .play .sc .scrib,.play .bt svg,.kf.sym .scrib{{display:none}}
  .play .sc .clean,.play .bt .btn,.kf.sym .clean{{opacity:1;transform:none;animation:none}}
  .pg .progress i.fill{{transform:none}}
}}
</style>
</head>
<body>
<!--ICONS--><!--/ICONS-->
<div class="wrap">
  <h1 class="h1">الحركة: الخط يُرسم، ثم يستقيم</h1>
  <p class="small" style="margin-top:6px">كل حركة تشرح تغييرًا. مع «تقليل الحركة» تظهر النتيجة النهائية فورًا.</p>
  <div class="grid play" id="demos">
    <section class="card demo"><div class="stagebox">{sketch}</div><h2>1. الخط يرسم نفسه</h2><p>760 م.ث لكل خط، والخطوط تتتابع كيد تكتب.</p></section>
    <section class="card demo"><div class="stagebox"><div class="sc">{scrib}{clean}</div></div><h2>2. من خربشة إلى شكل نظيف</h2><p>الخربشة تختفي، والشكل النظيف يثبت بقفزة صغيرة واحدة.</p></section>
    <section class="card demo"><div class="stagebox"><div class="bt">{rect}<a class="btn btn-primary" href="#">ابدأ أول مشروع</a></div></div><h2>3. المسودة تصير زرًّا</h2><p>المربع المرسوم باليد يتحوّل إلى زر حقيقي تضغطه.</p></section>
    <section class="card demo"><div class="stagebox"><div class="pg"><div class="progress"><i class="done"></i><i class="done"></i><i class="done"></i><i class="fill"></i><i></i><i></i><i></i></div><div class="tick">{check}</div></div></div><h2>4. التقدّم خط يُرسم</h2><p>الخطوة المنجزة تُحبَّر، ثم علامة صح خضراء.</p></section>
  </div>
  <button class="btn btn-secondary replay" onclick="var d=document.getElementById('demos');d.classList.remove('play');void d.offsetWidth;d.classList.add('play')">أعد التشغيل</button>

  <section class="card rm" id="frames">
    <h2 class="h3">لقطات ثابتة</h2>
    <div class="kfs">{frames(sketch, "sk")}</div>
    <div class="kfs">{"".join(f'<figure class="kf sym" style="--t:{t}s"><div class="box">{scrib}{clean}</div><figcaption>{lab}</figcaption></figure>' for t, lab in ((0.3, "0.3 ث"), (0.9, "0.9 ث"), (1.2, "1.2 ث"), (2.0, "النهاية")))}</div>
  </section>
</div>
</body>
</html>
'''
open(os.path.join(SRC, "motion.html"), "w", encoding="utf-8").write(html)
print("motion.html written")
