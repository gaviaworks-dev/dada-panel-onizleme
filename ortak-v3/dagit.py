#!/usr/bin/env python3
"""Ortak V3 çekirdeğini panellere dağıtır ve sayfalardaki bağlantıları tazeler.
Kullanım: python3 -I ortak-v3/dagit.py [panel-klasörü …]   (boş: bütün paneller)
Tek kaynak ortak-v3/js ve ortak-v3/css. Panellerin cekirdek/ kopyaları elle değiştirilmez."""
import glob, hashlib, json, os, re, sys
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
GASTRO = dict(ad='DadaGastro', alan='dadagastro.com', tutamac='@dadagastro', ornek='tarifler/mercimek-corbasi', v2='gastro-admin')
DIET = dict(ad='Dada Diet', alan='dadadiet.com', tutamac='@dadadiet', ornek='beslenme', v2='diet-admin')
GOURMET = dict(ad='DadaGourmet', alan='dadagourmet.com', tutamac='@dadagourmet', ornek='mekanlar', v2='gourmet-admin')
FIT = dict(ad='DadaFit', alan='dadafit.com.tr', tutamac='@dadafit', ornek='programlar', v2='fit-admin')
PANEL = {'gastro-admin-v3': GASTRO, 'diet-admin-v3': DIET, 'diet-diyetisyen-v3': DIET, 'gourmet-admin-v3': GOURMET, 'gourmet-isletme-v3': GOURMET, 'fit-admin-v3': FIT, 'fit-antrenor-v3': FIT, 'fit-isletme-v3': FIT,
  'gastro-reklamveren-v3': GASTRO, 'gourmet-reklamveren-v3': GOURMET, 'fit-reklamveren-v3': FIT, 'diet-reklamveren-v3': DIET}   # sayfalarını ortak-v3/reklamveren/uret.cjs üretir
ICERIK = ('gastro-admin-v3',)   # Marka İçerikleri (madde 126) yalnız burada
JS = ['kabuk', 'bilesen', 'tarih-sec', 'form', 'alan', 'kirp', 'satir', 'medya', 'editor', 'v3', 'il-ilce', 'kayit-doldur']
YONETIM_JS = ['reklam-marka', 'sektor', 'uye-onay', 'uye-kayit', 'uye-liste','talep-detay', 'reklam-gb', 'reklam-gb-admin']; YONETIM_CSS = ['reklam-marka', 'talep-detay', 'reklam-gb']   # yalnız dört yönetim paneli
DESTEK = ('gastro-admin-v3', 'gourmet-admin-v3', 'fit-admin-v3', 'diet-admin-v3', 'fit-antrenor-v3', 'fit-isletme-v3', 'gourmet-isletme-v3', 'diet-diyetisyen-v3')   # destek talebi: yanıt e-postayla
ISTATISTIK = ('gourmet-isletme-v3', 'fit-isletme-v3')   # İstatistikler sayfası: rapor çekirdeği + isletme-istatistik
MESAJ = ('fit-antrenor-v3', 'diet-diyetisyen-v3', 'fit-isletme-v3')   # ortak sohbet bileşeni
CSS = ['bilesen', 'tarih-sec', 'v3']          # fit-ek, revize, kabuk ve tema markaya özeldir
oku = lambda p: open(p, encoding='utf-8', newline='').read()
def yaz(p, s):
    if not os.path.isfile(p) or oku(p) != s: open(p, 'w', encoding='utf-8', newline='').write(s); return 1
    return 0
def havuz(m):
    s = oku(B + m['v2'] + '/cekirdek/js/medya.js'); a = re.search(r"  var HAVUZ = (\[\[.*?\]\]);", s, re.S).group(1)
    return [list(x) for x in re.findall(r"\['([^']*)', '([^']*)', '([^']*)'\]", a)]
def markala(f, s, m):
    if m is not GASTRO:
        h = havuz(m)
        s = re.sub(r'(?m)^  var HAVUZ = \[\[".*\]\];', lambda _: '  var HAVUZ = ' + json.dumps([x + [''] for x in h], ensure_ascii=False) + ';', s)
        s = re.sub(r"  var HAVUZ = \[\['.*?\]\];", lambda _: '  var HAVUZ = ' + json.dumps(h, ensure_ascii=False) + ';', s, flags=re.S)
    for a, b in [('tarifler/mercimek-corbasi', m['ornek']), ('dadagastro.com', m['alan']), ('@dadagastro', m['tutamac']), ('DadaGastro', m['ad'])]: s = s.replace(a, b)
    return s
def dagit(k):
    m = PANEL[k]; K = B + k + '/'; n = 0
    for d in ('js', 'css'): os.makedirs(K + 'cekirdek/' + d, exist_ok=True)
    js, css = (JS + YONETIM_JS, CSS + YONETIM_CSS) if '-admin-' in k else (JS, CSS)
    if k in ICERIK: js, css = js + ['marka-icerik', 'marka-icerik-admin'], css + ['marka-icerik']
    if k in DESTEK: js, css = js + ['destek'], css + ['destek']
    if k in MESAJ: js, css = js + ['mesaj'], css + ['mesaj']
    for f in js: n += yaz(K + 'cekirdek/js/' + f + '.js', markala(f, oku(B + 'ortak-v3/js/' + f + '.js'), m))
    for f in css: n += yaz(K + 'cekirdek/css/' + f + '.css', oku(B + 'ortak-v3/css/' + f + '.css'))
    if k in ICERIK: n += yaz(K + 'cekirdek/js/marka-icerik-ornek.js', oku(B + 'ortak-v3/marka-icerik/' + k.split('-')[0] + '.js'))   # markaya göre örnek içerikler
    if k in ISTATISTIK:
        for f in ('rapor/rapor.js', 'js/isletme-istatistik.js', 'rapor/rapor.css', 'css/isletme-istatistik.css'): n += yaz(K + 'cekirdek/' + f[-3:].strip('.') + '/' + f.split('/')[1], oku(B + 'ortak-v3/' + f))
    if not os.path.isfile(K + 'cekirdek/css/revize.css'): yaz(K + 'cekirdek/css/revize.css', oku(B + 'fit-admin-v3/cekirdek/css/revize.css'))
    if '--cekirdek' in sys.argv: print(k, '· çekirdek', n); return
    oz = {}
    def ozet(p):
        if p not in oz: oz[p] = hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
        return oz[p]
    sayfa = 0
    for p in glob.glob(K + '**/*.html', recursive=True):
        s = oku(p); d = os.path.dirname(p); kok = os.path.relpath(K, d).replace(os.sep, '/'); kok = '' if kok == '.' else kok + '/'
        if 'bilesen.js' in s:
            on = re.search(r'src="([^"]*)bilesen\.js', s).group(1); co = re.search(r'href="([^"]*)bilesen\.css', s); co = co.group(1) if co else None
            def js_ekle(ad, sonra):
                nonlocal s
                if re.search(r'src="[^"]*/?' + re.escape(ad) + r'\.js', s): return
                x = [y for y in re.finditer(r'<script src="[^"]*?(' + '|'.join(sonra) + r')\.js[^>]*></script>\n?', s)]
                if x: s = s[:x[-1].end()] + f'<script src="{on}{ad}.js?v=0"></script>\n' + s[x[-1].end():]
            js_ekle('tarih-sec', ['bilesen'])
            if 'kb-editor' in s:
                if 'tiptap.min.js' not in s:
                    x = re.search(r'<script src="[^"]*satir\.js', s) or re.search(r'<script src="[^"]*medya\.js', s)
                    if x: s = s[:x.start()] + f'<script src="{kok}assets/vendor/tiptap-2.27.3/tiptap.min.js?v=0"></script>\n' + s[x.start():]
                js_ekle('editor', ['tiptap\\.min'])
            js_ekle('medya', ['satir', 'kirp', 'alan', 'form']); js_ekle('v3', ['medya', 'dis'] if 'dis.js' in s else ['medya'])
            if co:
                son = [y for y in re.finditer(r'<link rel="stylesheet" href="[^"]*"[^>]*>\n?', s)]
                for ad in ['tarih-sec', 'revize', 'v3']:
                    if not re.search(r'href="[^"]*/?' + ad + r'\.css', s):
                        son = [y for y in re.finditer(r'<link rel="stylesheet" href="[^"]*"[^>]*>\n?', s)]
                        s = s[:son[-1].end()] + f'<link rel="stylesheet" href="{co}{ad}.css?v=0">\n' + s[son[-1].end():]
        def f(x):
            q = os.path.normpath(os.path.join(d, x.group(2))); return x.group(1) + x.group(2) + '?v=' + ozet(q) if os.path.isfile(q) else x.group(0)
        s = re.sub(r'((?:src|href)=")([^"?:]+\.(?:css|js))\?v=\w+', f, s)
        sayfa += yaz(p, s)
    vt = K + 'assets/vendor/tiptap-2.27.3/tiptap.min.js'
    print(k, '· çekirdek', n, '· sayfa', sayfa, '' if os.path.isfile(vt) else '· UYARI tiptap yok')
for k in ([x for x in sys.argv[1:] if x[0] != '-'] or PANEL): dagit(k.rstrip('/').split('/')[-1])
