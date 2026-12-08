# Fetch an Unsplash photo page, print title / photographer / licence line, download a 1600px JPEG.
# Usage: python3 -I tools/unsplash_meta.py <photo-page-url> <out-dir>
import sys, re, urllib.request, html, os, datetime
url, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
page = urllib.request.urlopen(req, timeout=20).read().decode('utf-8', 'replace')
def meta(prop):
    m = re.search(r'<meta[^>]+(?:property|name)="%s"[^>]+content="([^"]*)"' % re.escape(prop), page)
    return html.unescape(m.group(1)) if m else ''
title = meta('og:title'); img = meta('og:image'); desc = meta('og:description') or meta('description')
plus = 'Unsplash+' in page and 'unsplash.com/plus' in page and 'premium' in page.lower()
lic_free = 'Free to use under the Unsplash License' in page
slug = url.rstrip('/').split('/')[-1]
pid = slug.split('-')[-1]
print('URL     :', url)
print('TITLE   :', title)
print('DESC    :', desc[:200])
print('FREE LIC:', lic_free, '| premium markers:', plus)
if img:
    base = img.split('?')[0]
    dl = base + '?w=1600&q=80&fm=jpg&fit=max'
    dst = os.path.join(out, pid + '.jpg')
    urllib.request.urlretrieve(dl, dst)
    print('SAVED   :', dst, os.path.getsize(dst), 'bytes', 'from', base)
print('DATE    :', datetime.datetime.now().isoformat(timespec='seconds'))
