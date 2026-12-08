#!/usr/bin/env python3
"""Inline the icon sprite into Route A HTML files (file:// blocks external <use> references).
Replaces everything between <!--SPRITE:START--> and <!--SPRITE:END--> with a hidden <svg> holding
all <symbol>s from src/icons.svg (canonical, drawn by the icon set) + src/icons-extra.svg (UI chrome).
Usage (project root): python3 -I brand/routes/a/tools/inline_sprite.py brand/routes/a/src/*.html brand/routes/a/boards/*.html
"""
import os
import re
import sys

BASE = "brand/routes/a/src"
symbols = []
for name in ("icons.svg", "icons-extra.svg"):
    p = os.path.join(BASE, name)
    if os.path.exists(p):
        s = open(p, encoding="utf-8").read()
        symbols += re.findall(r"<symbol\b.*?</symbol>", s, flags=re.S)
sprite = ('<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">'
          + "".join(symbols) + "</svg>")
pat = re.compile(r"<!--SPRITE:START-->.*?<!--SPRITE:END-->", re.S)
for f in sys.argv[1:]:
    s = open(f, encoding="utf-8").read()
    if "<!--SPRITE:START-->" not in s:
        continue
    s2 = pat.sub(lambda m: "<!--SPRITE:START-->" + sprite + "<!--SPRITE:END-->", s)
    if s2 != s:
        open(f, "w", encoding="utf-8").write(s2)
        print("inlined", len(symbols), "symbols →", f)
