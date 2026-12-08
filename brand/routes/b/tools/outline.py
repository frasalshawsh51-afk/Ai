# Flatten an hb-view SVG (glyph defs + <use>) into one absolute path, report its ink bbox.
# Usage: python3 -I tools/outline.py <hb.svg>  → prints JSON {d, bbox:[minx,miny,maxx,maxy]}
import sys, re, json
src = open(sys.argv[1], encoding='utf-8').read()
glyphs = {}
for gid, body in re.findall(r'<g id="(glyph-[^"]+)">(.*?)</g>', src, re.S):
    ds = re.findall(r'd="([^"]*)"', body)
    glyphs[gid] = ' '.join(ds)
uses = re.findall(r'<use xlink:href="#(glyph-[^"]+)" x="([-\d.]+)" y="([-\d.]+)"', src)
out, xs, ys = [], [], []
tok = re.compile(r'([MLCZ])|(-?\d+(?:\.\d+)?)')
for gid, ux, uy in uses:
    ux, uy = float(ux), float(uy)
    parts, nums, cmd = [], [], None
    for c, n in tok.findall(glyphs.get(gid, '')):
        if c:
            parts.append(c); continue
        nums.append(float(n))
        if len(nums) == 2:
            x, y = nums[0] + ux, nums[1] + uy
            xs.append(x); ys.append(y)
            parts.append(f'{x:.2f} {y:.2f}'); nums = []
    out.append(' '.join(parts))
print(json.dumps({'d': ' '.join(out), 'bbox': [min(xs), min(ys), max(xs), max(ys)]}))
