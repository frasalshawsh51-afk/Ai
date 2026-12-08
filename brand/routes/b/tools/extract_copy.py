# Collect the visible Arabic text of each route-B HTML page into tools/copy/<name>.txt (one segment per line) for check_copy.py.
import glob, os, re
from html.parser import HTMLParser
AR = re.compile(r'[؀-ۿ]')
class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.skip = 0; self.out = []; self.buf = []
    BLOCK = {'p','h1','h2','h3','h4','li','div','span','figcaption','dt','dd','button','a','b','text','title','mark','section','header','nav','label'}
    def handle_starttag(self, t, a):
        if t in ('script','style','svg') and t != 'svg': self.skip += 1
        if t in ('script','style'): pass
        if t in ('p','h1','h2','h3','h4','li','dt','dd','figcaption','button','a','title','div'): self.flush()
    def handle_endtag(self, t):
        if t in ('script','style'): self.skip -= 1
        if t in ('p','h1','h2','h3','h4','li','dt','dd','figcaption','button','a','title','div'): self.flush()
    def handle_data(self, d):
        if self.skip <= 0: self.buf.append(d)
    def flush(self):
        s = re.sub(r'\s+', ' ', ''.join(self.buf)).strip(); self.buf = []
        if s and AR.search(s) and s not in self.out: self.out.append(s)
files = sorted(glob.glob('src/*.html') + glob.glob('src/boards/*.html'))
for f in files:
    p = P(); p.feed(open(f, encoding='utf-8').read()); p.flush()
    name = os.path.basename(f).replace('.html', '')
    open(f'tools/copy/{name}.txt', 'w', encoding='utf-8').write('\n'.join(p.out) + '\n')
    print(name, len(p.out))
