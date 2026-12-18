#!/usr/bin/env python3
"""Reklam bileşenlerini dört yönetim paneline dağıtır. Kullanım: python3 -I ortak-v3/reklam/dagit.py
Yalnız cekirdek/js/reklam.js ve cekirdek/css/reklam.css yazılır; yalnız reklam sayfalarındaki bu iki bağlantının ?v değeri tazelenir."""
import glob, hashlib, os, re
B = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
K = os.path.dirname(os.path.abspath(__file__)) + '/'
PANEL = ['gastro-admin-v3', 'diet-admin-v3', 'gourmet-admin-v3', 'fit-admin-v3']
oku = lambda p: open(p, encoding='utf-8', newline='').read()
def yaz(p, s):
    if os.path.isfile(p) and oku(p) == s: return 0
    open(p, 'w', encoding='utf-8', newline='').write(s); return 1
js, css = oku(K + 'reklam.js'), oku(K + 'reklam.css')
oz = lambda s: hashlib.md5(s.encode()).hexdigest()[:8]
for k in PANEL:
    n = yaz(B + k + '/cekirdek/js/reklam.js', js) + yaz(B + k + '/cekirdek/css/reklam.css', css); s = 0
    for d in ['moduller/reklam-satis/*.html', 'moduller/reklam/*.html', 'moduller/site/reklam*.html']:
        for p in glob.glob(B + k + '/' + d):
            t = oku(p); y = re.sub(r'(cekirdek/js/reklam\.js)(\?v=\w*)?"', r'\1?v=' + oz(js) + '"', t); y = re.sub(r'(cekirdek/css/reklam\.css)(\?v=\w*)?"', r'\1?v=' + oz(css) + '"', y)
            if y != t: yaz(p, y); s += 1
    print(k, '· dosya', n, '· sayfa', s)
