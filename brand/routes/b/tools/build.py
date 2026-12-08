# Inline src/icons.svg into every HTML page between <!--ICONS--> and <!--/ICONS--> (file:// pages cannot <use> external sprites).
import re, glob
sprite = open('src/icons.svg', encoding='utf-8').read().strip()
for f in glob.glob('src/*.html') + glob.glob('src/boards/*.html'):
    s = open(f, encoding='utf-8').read()
    n = re.sub(r'<!--ICONS-->.*?<!--/ICONS-->', lambda m: '<!--ICONS-->' + sprite + '<!--/ICONS-->', s, flags=re.S)
    if n != s:
        open(f, 'w', encoding='utf-8').write(n); print('icons →', f)
