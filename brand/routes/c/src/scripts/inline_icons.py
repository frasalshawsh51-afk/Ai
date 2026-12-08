#!/usr/bin/env python3
"""Copy src/icons.svg (single source) into every HTML file between <!--ICONS--> and <!--/ICONS-->.
(file:// pages cannot <use> an external sprite in Chromium, so screens carry an inline copy.)
Run: python3 brand/routes/c/src/scripts/inline_icons.py <file.html> [...]"""
import os, re, sys
SRC = os.path.join(os.path.dirname(__file__), "..", "icons.svg")
sprite = open(SRC, encoding="utf-8").read().strip()
for f in sys.argv[1:]:
    s = open(f, encoding="utf-8").read()
    s2 = re.sub(r"<!--ICONS-->.*?<!--/ICONS-->", lambda m: "<!--ICONS-->" + sprite + "<!--/ICONS-->", s, flags=re.S)
    open(f, "w", encoding="utf-8").write(s2)
    print("icons inlined:", f)
