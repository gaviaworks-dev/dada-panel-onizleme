#!/usr/bin/env python3
"""İki işletme panelinin (Gourmet, Fit) yan menüsünü ve Mekân / Salon Bilgileri sekme şeridini yazar (madde 114).
İki panelin menü grupları ve satır adları kendine özeldir; şerit ve davranışı ortaktır. Tek kaynak aşağıdaki DUZEN ve SEKME. Dosyalar ve adresler değişmez; yalnız menüdeki yer, satır adı ve sekme şeridi yazılır.
Kullanım: python3 -I ortak-v3/arac/menu-isletme.py [--kontrol]      (--kontrol: yazmaz, fark varsa çıkış kodu 1)
Yazdıkları: moduller.json (gruplar, menu_sirasi, sekmeler, menu_ust, başlık) · cekirdek/js/kayit.js (arama kutusunun okuduğu ad ve grup)
· her sayfada <nav class="sa-menu"> · <body data-menu-ust> · sekmeli sayfalarda <!--P:sekme-->…<!--/P:sekme--> · cekirdek/{css,js}/isletme-sekme.*"""
import glob, hashlib, html, json, os, re, sys
B = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
KONTROL = '--kontrol' in sys.argv
P = ['gourmet', 'fit']
# Her panelin kendi menüsü: (grup kimliği, grup adı, [sayfalar, sırayla]). Satır adı moduller.json'daki başlıktır.
DESTEK = ('hesap', 'Hesap ve Destek', ['destek.liste', 'destek.sss', 'kimlik-yetki.profil', 'kimlik-yetki.bildirim-tercihleri', 'kimlik-yetki.hareketler'])
DUZEN = {   # iki panelin iskeleti aynı: Genel Bakış · Mekân / Salon Sayfası · Talepler ve Yorumlar · (markaya özel gruplar) · İşletme · Hesap ve Destek; ortak satırlar aynı sırada, markaya özel satır grubun sonunda
 'gourmet': [
  ('panel', None, ['kontrol-paneli.ana']),
  ('mekan', 'Mekân Sayfası', ['mekan.bilgiler', 'mekan.subeler', 'menu.etkinlikler', 'mekan.degisiklik-talepleri']),
  ('talep', 'Talepler ve Yorumlar', ['talep.rezervasyonlar', 'talep.yorumlar']),
  ('isletme', 'İşletme', ['isletme.istatistik', 'isletme.belgeler', 'isletme.sirket', 'isletme.abonelik', 'isletme.faturalar', 'isletme.basvurular']), DESTEK],
 'fit': [
  ('panel', None, ['kontrol-paneli.ana']),
  ('salon', 'Salon Sayfası', ['salon.bilgiler', 'ekip.subeler', 'uyelik.etkinlikler', 'salon.degisiklik-talepleri']),
  ('talep', 'Talepler ve Yorumlar', ['talep.deneme-talepleri', 'talep.yorumlar', 'talep.uyelik-talepleri', 'talep.mesajlar']),
  ('uyelik', 'Üyelik ve Dersler', ['uyelik.paketler', 'uyelik.dersler', 'uyelik.deneme', 'uyelik.kampanyalar']),
  ('ekip', 'Ekip', ['ekip.antrenorler', 'ekip.kullanicilar']),
  ('isletme', 'İşletme', ['isletme.istatistik', 'isletme.belgeler', 'isletme.sirket', 'isletme.abonelik', 'isletme.faturalar', 'isletme.basvurular']), DESTEK],
}
# ilk sekmenin sayfası menüdeki satırdır; öbür sekmelerde de o satır seçili görünür
SEKME = {
 'gourmet': [('Bilgiler', 'mekan.bilgiler'), ('Adres ve İletişim', 'mekan.konum'), ('Görseller', 'mekan.fotograflar'), ('Çalışma Saatleri', 'mekan.saatler'), ('Özel Günler', 'mekan.ozel-gunler'), ('Özellikler', 'mekan.ozellikler'),
  ('Menü', 'menu.menu'), ('Rezervasyon Ayarları', 'menu.rezervasyon-ayarlari'), ('Yayın Durumu', 'mekan.yayin')],
 'fit': [('Bilgiler', 'salon.bilgiler'), ('Adres ve İletişim', 'salon.konum'), ('Görseller', 'salon.gorseller'), ('Çalışma Saatleri', 'salon.saatler'), ('Özel Günler', 'salon.ozel-gunler'), ('Ekipman ve Olanaklar', 'salon.olanaklar'),
  ('Salon Alanları', 'salon.alanlar'), ('Yayın Durumu', 'salon.yayin')],
}
# menüde satırı olmayan alt sayfa → bağlı olduğu sayfa (sekmeyse seçili satır yine Mekân / Salon Bilgileri olur)
UST = {
 'gourmet': {'mekan.ozel-gun': 'mekan.ozel-gunler', 'menu.menu-kalemi': 'menu.menu', 'menu.etkinlik': 'menu.etkinlikler'},
 'fit': {'salon.ozel-gun': 'salon.ozel-gunler', 'salon.alan': 'salon.alanlar', 'salon.degisiklik-talebi': 'salon.degisiklik-talepleri', 'isletme.basvuru': 'isletme.basvurular', 'uyelik.paket': 'uyelik.paketler', 'uyelik.ders': 'uyelik.dersler', 'uyelik.kampanya': 'uyelik.kampanyalar', 'uyelik.etkinlik': 'uyelik.etkinlikler',
  'talep.talep': 'talep.deneme-talepleri', 'talep.yorum': 'talep.yorumlar', 'kimlik-yetki.bildirimler': 'kimlik-yetki.bildirim-tercihleri', 'kimlik-yetki.oturumlar': 'kimlik-yetki.profil', 'ekip.antrenor': 'ekip.antrenorler', 'ekip.kullanici': 'ekip.kullanicilar', 'ekip.sube': 'ekip.subeler', 'isletme.belge': 'isletme.belgeler', 'isletme.banka-hesabi': 'isletme.sirket', 'destek.talep': 'destek.liste'},
}
SON_AD = {'gourmet': 'DadaGourmet İşletme Paneli', 'fit': 'DadaFit Spor Merkezi'}
NAV = re.compile(r'(<div class="sa-mnav">).*?(</div><div class="sa-menu-foot">)', re.S)
SK = re.compile(r'<!--P:sekme-->.*?<!--/P:sekme-->', re.S)
oku = lambda f: open(f, encoding='utf-8', newline='').read()
esc = lambda s: html.escape(str(s), quote=True)
hata = fark = 0
def say(*a):
    global hata; hata += 1; print('HATA', *a)
def yaz(f, yeni):
    global fark
    if os.path.isfile(f) and oku(f) == yeni: return 0
    fark += 1
    if not KONTROL: open(f, 'w', encoding='utf-8', newline='').write(yeni)
    return 1
for p in P:
    kok = B + p + '-isletme-v3/'; K = json.loads(oku(kok + 'moduller.json')); rozet = json.loads(oku(kok + 'veri/panel.json'))['rozetler']
    SAY = {m['id'] + '.' + s['id']: (s, m) for m in K['moduller'] for s in m['sayfalar']}
    G = [(g, a, [(SAY[i][0]['baslik'] if i in SAY else i, i) for i in L]) for g, a, L in DUZEN[p]]
    T = SEKME[p]; SAHIP = T[0][1]; sek = {i: ad for ad, i in T}
    menude = {i: (ad, gad) for _, gad, L in G for ad, i in L}; ustad = menude[SAHIP][0]
    for i in [*menude, *sek]:
        if i not in SAY: say(p, 'kayıtta yok', i)
    if hata: continue
    # 1 · kayıt
    K['gruplar'] = [{'id': g, 'ad': a, 'sira': k} for k, (g, a, _) in enumerate(G, 1)]
    K['menu_sirasi'] = {g: [i for _, i in L] for g, _, L in G}; K['sekmeler'] = {SAHIP: [{'sayfa': i, 'ad': ad} for ad, i in T]}
    ust = dict(K.get('menu_ust') or {}); ust.update(UST[p]); ust.update({i: SAHIP for i in sek if i != SAHIP})
    ust = {i: SAHIP if v in sek else v for i, v in ust.items()}; K['menu_ust'] = dict(sorted(ust.items()))
    for i, (s, m) in SAY.items():
        eski = bool(s.get('menude')); s['menude'] = i in menude
        if eski and not s['menude'] and i not in sek: say(p, 'menüden düşen satır', i)
        if i in sek and i != SAHIP: s['baslik'] = sek[i]
        g = next((g for g, _, L in G if i in [x for _, x in L] or (i in sek and SAHIP in [x for _, x in L])), None)
        if g and g != m['grup']: s['grup'] = g
        else: s.pop('grup', None)
    for m in K['moduller']:
        if m['grup'] not in K['menu_sirasi']: m['grup'] = G[1][0] if any(m['id'] + '.' + s['id'] in sek for s in m['sayfalar']) else 'isletme'
        for s in m['sayfalar']:
            if s.get('grup') == m['grup']: s.pop('grup')
    yaz(kok + 'moduller.json', json.dumps(K, ensure_ascii=False, indent=1) + ('\n' if oku(kok + 'moduller.json').endswith('\n') else ''))
    # 2 · arama kutusu: menü satırında grubun adı, sekmede Mekân / Salon Bilgileri
    jf = kok + 'cekirdek/js/kayit.js'; j = oku(jf); gad = {g['id']: g['ad'] for g in K['gruplar']}
    for i, (s, m) in SAY.items():
        a = ustad if i in sek and i != SAHIP else menude[i][1] if i in menude else ustad if ust.get(i) == SAHIP else gad.get(m['grup'])
        j, k = re.subn(r'("%s": \{\s*"baslik": )"[^"]*"(,\s*"ikon": "[^"]*",\s*"modul_ad": )"[^"]*"' % re.escape(i), lambda x: x[1] + json.dumps(s['baslik'], ensure_ascii=False) + x[2] + json.dumps(a or s['baslik'], ensure_ascii=False), j, count=1)
        if not k: say(p, 'kayit.js içinde yok', i)
    yaz(jf, j)
    # 3 · şeridin stili ve davranışı
    v = {}
    for t in ('css', 'js'):
        y = oku(B + 'ortak-v3/isletme/sekme.' + t); yaz(kok + 'cekirdek/' + t + '/isletme-sekme.' + t, y); v[t] = hashlib.md5(y.encode()).hexdigest()[:8]
    # 4 · sayfalar
    sayfa = degisen = 0; gorulen = set()
    for f in sorted(glob.glob(kok + '**/*.html', recursive=True)):
        s = s0 = oku(f)
        if not NAV.search(s): continue
        sayfa += 1; git = lambda i: esc(os.path.relpath(kok + SAY[i][0]['dosya'], os.path.dirname(f)).replace(os.sep, '/'))
        def satir(i, ad):
            q, m = SAY[i]; r = rozet.get(q.get('rozet')); r = f'<span class="pl-cnt">{esc(r)}</span>' if r else ''
            return f'<a class="sa-mlink" href="{git(i)}" data-sayfa="{i}" data-roller="{" ".join(q.get("roller") or m["roller"])}" data-tip="{esc(ad)}"><i class="fa-solid {q["ikon"]}" aria-hidden="true"></i><span class="ml-ad">{esc(ad)}</span>{r}</a>'
        ic = ''
        for g, a, L in G:
            l = ''.join(satir(i, ad) for ad, i in L)
            ic += l if a is None or len(L) == 1 else f'<div class="sa-mgrp" data-grup="{g}"><button class="sa-msec" type="button" aria-expanded="true">{esc(a)}<i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="sa-mgrp-list"><div>{l}</div></div></div>'
        ic += '<div hidden data-arama-sekme>' + ''.join(satir(i, ad) for ad, i in T[1:]) + '</div>'   # menüde görünmez; arama kutusu sekmeleri buradan bulur
        s = NAV.sub(lambda x: x[1] + ic + x[2], s, count=1)
        b = re.search(r'<body\b[^>]*>', s); i = re.search(r'data-sayfa="([^"]+)"', b[0]); i = i and i[1]; y = re.sub(r'\sdata-menu-ust="[^"]*"', '', b[0])
        if ust.get(i): y = y[:-1] + f' data-menu-ust="{ust[i]}">'
        s = s[:b.start()] + y + s[b.end():]
        if i in sek:
            gorulen.add(i); ad = sek[i]
            if not SK.search(s): say(f, 'sekme yeri (<!--P:sekme-->) yok')
            if f'<h1>{ustad}</h1>' not in s: say(f, 'sayfa başlığı', ustad, 'değil')
            bas = (ustad if i == SAHIP else ad + ' · ' + ustad) + ' · ' + SON_AD[p]; s = re.sub(r'<title>.*?</title>', lambda _: f'<title>{esc(bas)}</title>', s, count=1)
            on = os.path.relpath(kok + 'cekirdek', os.path.dirname(f)).replace(os.sep, '/')
            l = ''.join(f'<a class="sa-form-tab{" is-on" if x == i else ""}" href="{git(x)}"{" aria-current=" + chr(34) + "page" + chr(34) if x == i else ""}>{esc(a)}</a>' for a, x in T)
            s = SK.sub(lambda _: f'<!--P:sekme--><div class="sk-kap"><nav class="kb-seg-serit sk-serit" aria-label="{esc(ustad)}">{l}</nav></div><script src="{on}/js/isletme-sekme.js?v={v["js"]}"></script><!--/P:sekme-->', s)
            css = f'<link rel="stylesheet" href="{on}/css/isletme-sekme.css?v={v["css"]}">'
            s, k = re.subn(r'<link rel="stylesheet" href="[^"]*isletme-sekme\.css[^"]*">', css, s)
            if not k: s = re.sub(r'(<link rel="stylesheet" href="[^"]*/v3\.css[^"]*">\n)', lambda x: x[1] + css + '\n', s, count=1)
            if css not in s: say(f, 'stil bağlantısı konamadı')
        elif SK.search(s): say(f, 'sekme olmayan sayfada şerit yeri')
        degisen += yaz(f, s)
    if gorulen != set(sek): say(p, 'sayfası bulunamayan sekme', set(sek) - gorulen)
    print(p, '· sayfa', sayfa, '· değişen', degisen, '· menü', len(menude), 'satır · sekme', len(sek))
if KONTROL and fark: print('FARK', fark, 'dosya kaynakla aynı değil')
sys.exit(1 if hata or (KONTROL and fark) else 0)
