#!/usr/bin/env python3
"""Dört yönetim panelinin yan menüsünü aynı düzene getirir (madde 111).
Tek kaynak: <panel>/moduller.json "menu_sirasi" (grup → sayfa kimlikleri, sırayla). Dosyalar ve adresler değişmez; yalnız menüdeki yer değişir.
Kullanım: python3 -I ortak-v3/arac/menu-esitle.py [--kontrol] [--kur]
  --kur: menu_sirasi'nı aşağıdaki ortak düzenden yeniden yazar (bugünkü menüdeki öbür gruplar olduğu gibi kalır)."""
import glob, json, os, re, sys
B = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
P = ['gastro', 'gourmet', 'fit', 'diet']
KONTROL = '--kontrol' in sys.argv
# ortak gruplar: menü adına göre sıra; panelde olmayan ad atlanır
ORTAK = {
 'reklam-satis': ['Reklam Alanları', 'Reklam ve Sponsorluk', 'Reklam Verenler', 'Kreatifler', 'Reklam Noktaları', 'Konumlar', 'Reklam Paketleri', 'Rezervasyon Takvimi', 'Sektörler', 'Araç Modelleri', 'Komisyon', 'Performans ve Metrikler', 'Reklam Raporları', 'Sponsorlar', 'Sunum Ayarları', 'Önizleme', 'Reklam Teklifleri'],
 'uye': ['Üyeler', 'Hoş Geldin Sihirbazı', 'Rozetler ve Kademeler', 'Destek Talepleri', 'Geri Bildirimler', 'Moderasyon', 'İçerik Onayları', 'Destek Grupları', 'Formlar ve Başvurular', 'Bildirim Şablonları', 'Duyurular', 'İletişim Kayıtları', 'Değerlendirmeler', 'Mesaj Denetimi', 'Davet ve Referans', 'Veri ve İzin Talepleri', 'Push Bildirimleri'],
 'site': ['Medya Kütüphanesi', 'Menü ve Navigasyon', 'Çapraz Marka Kartları', 'Sıkça Sorulan Sorular', 'Arama Yönetimi', 'Yönlendirmeler', 'Dil ve Çeviri', 'Çeviri Eksikleri', 'İçe ve Dışa Aktarım', 'Sistem Bildirimleri', 'Görevler', 'Ana Sayfa Düzeni', 'Ana Sayfa Sırası', 'Partner Başvuruları', 'Arayüz Kapsamı'],
 'sistem': ['Kullanıcılar', 'Roller ve Yetki', 'Site Ayarları', 'Taksonomi', 'Entegrasyonlar', 'Özellik Anahtarları', 'Yasal Metinler', 'Sayfalar', 'Sistem Raporu', 'Site İstatistikleri', 'Denetim İzi', 'Sistem Sağlığı'],
}
AD = {'gourmet': {'raporlar.liste': 'Sistem Raporu'}}   # sayfanın kendi başlığı da bu
NAV = re.compile(r'<nav class="sa-menu".*?</nav>', re.S)
GRUP = re.compile(r'(<div class="sa-mgrp[^"]*" data-grup="([^"]+)">.*?<div class="sa-mgrp-list"><div>)(.*?)(</div></div></div>)', re.S)
BAG = re.compile(r'<a class="sa-mlink.*?</a>', re.S)
kim = lambda a: re.search(r'data-sayfa="([^"]+)"', a)[1]
def adi(a): return re.search(r'class="ml-ad">([^<]+)', a)[1].replace('&amp;', '&')
hata = 0
def say(*a):
    global hata; hata += 1; print('HATA', *a)
for p in P:
    kok = B + p + '-admin-v3/'; kf = kok + 'moduller.json'; K = json.load(open(kf, encoding='utf-8'))
    def adla(n):
        for i, y in AD.get(p, {}).items(): n = re.sub(r'(data-sayfa="%s"[^>]*data-tip=")[^"]*("[^>]*>.*?class="ml-ad">)[^<]*' % re.escape(i), lambda m: m[1] + y + m[2] + y, n, count=1, flags=re.S)
        return n
    if '--kur' in sys.argv:
        n = adla(NAV.search(open(kok + 'moduller/kontrol-paneli/index.html', encoding='utf-8').read())[0])
        G = [(g[2], BAG.findall(g[3])) for g in GRUP.finditer(n)]; H = {adi(a): kim(a) for _, L in G for a in L}
        ortak = {a for L in ORTAK.values() for a in L}; S = {}
        for g, L in G:
            S[g] = [H[a] for a in ORTAK[g] if a in H] if g in ORTAK else [kim(a) for a in L if adi(a) not in ortak]
            for a in L:
                if g in ORTAK and adi(a) not in ortak: say(p, 'ortak düzende yeri yok:', adi(a))
        K['menu_sirasi'] = S
    S = K['menu_sirasi']; yer = {i: g for g, L in S.items() for i in L}; gad = {g['id']: g['ad'] for g in K['gruplar']}; tasinan = set()
    for m in K['moduller']:
        for s in m['sayfalar']:
            i = m['id'] + '.' + s['id']
            if i in yer:
                s['menude'] = True
                if yer[i] != m['grup']: s['grup'] = yer[i]; tasinan.add(i)
                else: s.pop('grup', None)
                if i in AD.get(p, {}): s['baslik'] = AD[p][i]
    n = 0; F = sorted(glob.glob(kok + '**/*.html', recursive=True))
    for f in F:
        s = open(f, encoding='utf-8', newline='').read(); v = NAV.search(s)
        if not v: continue
        nav = adla(v[0]); L = {}
        for g in GRUP.finditer(nav):
            if re.sub(BAG, '', g[3]).strip(): say(f, 'grup içinde tanınmayan parça', g[2])
            for a in BAG.findall(g[3]):
                if kim(a) in L: say(f, 'iki kez', kim(a))
                L[kim(a)] = a
        if set(L) != set(yer): say(f, 'menü kayıtla uyuşmuyor', set(L) ^ set(yer)); continue
        if {g[2] for g in GRUP.finditer(nav)} != set(S): say(f, 'grup eksik'); continue
        y = GRUP.sub(lambda g: g[1] + ''.join(L[i] for i in S[g[2]]) + g[4], nav)
        if y != v[0]:
            n += 1
            if not KONTROL: open(f, 'w', encoding='utf-8', newline='').write(s[:v.start()] + y + s[v.end():])
    # arama kutusu grup adını kayit.js'ten okur
    jf = kok + 'cekirdek/js/kayit.js'; j = open(jf, encoding='utf-8').read(); j0 = j
    for i in yer:
        ad = gad[yer[i]] if i in tasinan else None
        if ad: j = re.sub(r'("%s": \{\s*"baslik": "[^"]*",\s*"ikon": "[^"]*",\s*"modul_ad": ")[^"]*' % re.escape(i), lambda m: m[1] + ad, j)
        if ad and not re.search(r'"%s": \{[^}]*"modul_ad": "%s"' % (re.escape(i), re.escape(ad)), j): say(p, 'kayit.js', i)
    for i, y in AD.get(p, {}).items(): j = re.sub(r'("%s": \{\s*"baslik": ")[^"]*' % re.escape(i), lambda m: m[1] + y, j)
    eski = open(kf, encoding='utf-8').read(); kd = json.loads(eski) != K
    girinti = len((re.search(r'\n( +)"', eski) or [0, '  '])[1]); yeni = json.dumps(K, ensure_ascii=False, indent=girinti) + '\n'
    if not KONTROL:
        if kd: open(kf, 'w', encoding='utf-8').write(yeni)
        if j != j0: open(jf, 'w', encoding='utf-8').write(j)
    print(p, 'sayfa', len(F), 'değişen', n, 'kayıt', 'değişti' if kd or j != j0 else 'aynı', 'grubu değişen', sorted(tasinan))
    if KONTROL and (n or kd or j != j0): hata += 1
sys.exit(1 if hata else 0)
