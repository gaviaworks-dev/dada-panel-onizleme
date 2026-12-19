#!/usr/bin/env python3
"""Dört yönetim panelinin yan menüsünü aynı düzene getirir (madde 111).
Tek kaynak: <panel>/moduller.json "menu_sirasi" (grup → sayfa kimlikleri, sırayla). Dosyalar ve adresler değişmez; yalnız menüdeki yer değişir.
Kullanım: python3 -I ortak-v3/arac/menu-esitle.py [--kontrol] [--kur]
  --kur: menu_sirasi'nı aşağıdaki ortak düzenden yeniden yazar (bugünkü menüdeki öbür gruplar olduğu gibi kalır)."""
import glob, html, json, os, re, sys
B = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
P = ['gastro', 'gourmet', 'fit', 'diet']
KONTROL = '--kontrol' in sys.argv
# ortak gruplar: menü adına göre sıra; panelde olmayan ad atlanır
ORTAK = {
 'reklam-satis': ['Reklam Alanları', 'Reklam ve Sponsorluk', 'Reklam Verenler', 'Kreatifler', 'Reklam Noktaları', 'Konumlar', 'Reklam Paketleri', 'Rezervasyon Takvimi', 'Sektörler', 'Araç Modelleri', 'Komisyon', 'Performans ve Metrikler', 'Reklam Raporları', 'Sponsorlar', 'Sunum Ayarları', 'Önizleme', 'Reklam Teklifleri', 'Reklam Geri Bildirimleri', 'Marka İçerikleri'],
 'uye': ['Üyeler', 'Hoş Geldin Sihirbazı', 'Rozetler ve Kademeler', 'Destek Talepleri', 'Geri Bildirimler', 'Moderasyon', 'İçerik Onayları', 'Destek Grupları', 'Formlar ve Başvurular', 'Bildirim Şablonları', 'Duyurular', 'İletişim Kayıtları', 'Değerlendirmeler', 'Mesaj Denetimi', 'Davet ve Referans', 'Veri ve İzin Talepleri', 'Push Bildirimleri'],
 'istatistik': ['Site İstatistikleri', 'Ziyaretçiler', 'Etkileşimler'],
 'site': ['Medya Kütüphanesi', 'Menü ve Navigasyon', 'Çapraz Marka Kartları', 'Sıkça Sorulan Sorular', 'Arama Yönetimi', 'Yönlendirmeler', 'Dil ve Çeviri', 'Çeviri Eksikleri', 'İçe ve Dışa Aktarım', 'Sistem Bildirimleri', 'Görevler', 'Ana Sayfa Düzeni', 'Ana Sayfa Sırası', 'Partner Başvuruları', 'Arayüz Kapsamı'],
 'sistem': ['Kullanıcılar', 'Roller ve Yetki', 'Site Ayarları', 'Taksonomi', 'Entegrasyonlar', 'Özellik Anahtarları', 'Yasal Metinler', 'Sayfalar', 'Sistem Raporu', 'Denetim İzi', 'Sistem Sağlığı'],
}
# markaya özel gruplar: sitenin üst menüsündeki gruplar ve sıra; üst menüde olmayan ekran Satış'a ya da Diğer İçerikler'e gider
SATIS = ('satis', 'Satış', ['Paketler ve Özellikler', 'Paket Alımları', 'Ödemeler', 'İade Talepleri', 'Faturalar', 'Kuponlar'])
MARKA = {
 'diet': [
  ('saglik', 'Sağlık Araçları', ['Hesaplayıcılar', 'Sağlık Testleri', 'Akıllı Tabak ve Değişim', 'Aralıklı Oruç']),
  ('beslenme', 'Beslenme', ['Besin Kütüphanesi', 'Besin Karşılaştır', 'Kaç Kalori', 'Beslenme Rehberi', 'Beslenme İpuçları', 'Püf Noktaları', 'Dışarıda Ne Yesem']),
  ('program', 'Programlar', ['Programını Bul', 'Beslenme Programları', 'Meydan Okumalar']),
  ('diyetisyen', 'Diyetisyenler', ['Diyetisyenler', 'Hizmet Paketleri', 'Randevular', 'Hakediş Defteri']),
  ('diger', 'Diğer İçerikler', ['Sağlıklı Tarifler', 'Makro Rehberi', 'Dışarıda Konseptleri', 'Durum Önerileri', 'Tahlil Sözlüğü', 'Menü Planlayıcı', 'Öğün Şablonları', 'Barkod Kataloğu', 'Katkı ve Etiket Sözlüğü']), SATIS],
 'fit': [
  ('hareket', 'Hareket', ['DadaFit Egzersizleri', 'Hareket Rehberi', 'Spor Sözlüğü', 'Anatomi Haritası', 'Antrenman Oluşturucu']),
  ('program', 'Programlar', ['Programlar', 'Programını Bul', 'Fit Testleri']),
  ('challenge', 'Challenge', ["Challenge'lar"]),
  ('etkinlik', 'Etkinlikler', ['Etkinlikler']),
  ('antrenor', 'Antrenörler', ['Antrenörler', 'Antrenör Bul Sihirbazı', 'Antrenör Başvuruları', 'Profil Değişiklik Onayları', 'Hizmetler ve Satışlar', 'Seans ve Randevular', 'Kimlik, Vergi ve Banka', 'Panel Hesapları']),
  ('kesif', 'Spor Salonları', ['Spor Salonları', 'Salon Bul Sihirbazı', 'Salon Başvuruları', 'Sahiplenme Talepleri', 'Salon Değişiklik Onayları', 'Deneme Dersi Talepleri', 'Listeleme Paketleri']),
  ('diger', 'Diğer İçerikler', ['Dönem Programları', 'Rotalar']), SATIS],
 'gourmet': [
  ('kesif', 'Mekânlar', ['Mekânlar']),
  ('mekan-bul', 'Mekân Bul', ['Mekân Bul Sihirbazı']),
  ('lezzet', 'Gurme Lezzetler', ['Gurme Lezzetler']),
  ('route', 'Dada Route', ['Dada Route']),
  ('etkinlik', 'Etkinlikler', ['Etkinlikler']),
  ('isletme', 'İşletmeler', ['İşletme Profilleri', 'Şubeler', 'İşletme Başvuruları', 'Mekân Değişiklik Onayları', 'Rezervasyon Talepleri']),
  ('topluluk', 'Topluluk', ['Mekân Önerileri', 'Etkinlik Önerileri', 'Mekân Bilgi Hataları']),
  ('diger', 'Diğer İçerikler', ['Şehir Rehberleri', 'Konum Sözlüğü']), SATIS],
 'gastro': [
  ('tarif', 'Tarifler', ['Tarifler']),
  ('pisir', 'Ne Pişirsem?', ['Ne Pişirsem?']),
  ('dolap', 'Dolapta Ne Var?', ['Dolapta Ne Var?']),
  ('puf', 'Püf Noktaları', ['Püf Noktaları']),
  ('mutfak', 'Mutfak Sırları', ['Mutfağa Giriş', 'Mutfak Ansiklopedisi', 'Mutfak Sözlüğü', 'Ölçü Birimleri', 'Sofra Düzeni']),
  ('health', 'Dada Health', None), ('kids', 'Dada Kids', None),
  ('sef', 'Şefler', ['Şefler', 'Şef Abonelikleri', 'Onur Listesi']), ('mobil', 'Mobil Uygulama', None),
  ('diger', 'Diğer İçerikler', ['Gastro TV', 'Hazır Menüler', 'Sözlük Kategorileri']), SATIS],
}
AD = {'gourmet': {'raporlar.liste': 'Sistem Raporu'}, 'diet': {'saglik.testler': 'Sağlık Testleri', 'saglik.akilli-tabak': 'Akıllı Tabak ve Değişim'}}   # menüdeki ad sayfanın başlığı ve sitenin üst menüsüyle aynı
NAV = re.compile(r'<nav class="sa-menu".*?</nav>', re.S)
GRUP = re.compile(r'(<div class="sa-mgrp[^"]*" data-grup="([^"]+)">.*?<div class="sa-mgrp-list"><div>)(.*?)(</div></div></div>)', re.S)
BAG = re.compile(r'<a class="sa-mlink.*?</a>', re.S)
kim = lambda a: re.search(r'data-sayfa="([^"]+)"', a)[1]
def adi(a): return html.unescape(re.search(r'class="ml-ad">([^<]+)', a)[1])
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
        A = {kim(a): a for a in BAG.findall(n)}; G = [(g, [A[i] for i in L if i in A]) for g, L in K['menu_sirasi'].items()]; H = {adi(a): kim(a) for _, L in G for a in L}
        H.update({q['baslik']: m['id'] + '.' + q['id'] for m in K['moduller'] for q in m['sayfalar'] if q.get('yeni111')}); [q.pop('yeni111', None) for m in K['moduller'] for q in m['sayfalar']]
        S = {}; gor = set(); son = ['reklam-satis', 'uye', 'istatistik', 'sosyal', 'site', 'sistem']; eski = dict(G)
        for g, ad, L in MARKA[p]: S[g] = [H[a] for a in L if a in H] if L else [kim(a) for a in eski[g]]
        for g in son: S[g] = [H[a] for a in ORTAK[g] if a in H] if g in ORTAK else [kim(a) for a in eski[g]]
        for a, i in H.items():
            n = sum(i in L for L in S.values())
            if n != 1: say(p, 'düzende', n, 'kez:', a)
        ad = {g['id']: g['ad'] for g in K['gruplar']}; ad.update({g: a for g, a, _ in MARKA[p]}); ad['istatistik'] = 'İstatistikler'
        K['gruplar'] = [K['gruplar'][0]] + [{'id': g, 'ad': ad[g], 'sira': n} for n, g in enumerate(S, 2)]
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
    SAY = {m['id'] + '.' + q['id']: (q, m) for m in K['moduller'] for q in m['sayfalar']}
    n = 0; F = sorted(glob.glob(kok + '**/*.html', recursive=True))
    for f in F:
        s = open(f, encoding='utf-8', newline='').read(); v = NAV.search(s)
        if not v: continue
        nav = adla(v[0]); L = {}
        bas = re.search(r'<a class="sa-mlink[^>]*data-sayfa="kontrol-paneli\.ana".*?</a>', nav, re.S).end(); bit = [g.end() for g in GRUP.finditer(nav)][-1]; orta = nav[bas:bit]
        for a in BAG.findall(orta):
            if kim(a) in L: say(f, 'iki kez', kim(a))
            L[kim(a)] = a
        for i in yer:   # kayıtta olup sayfada olmayan satır (yeni ekran) kayıttan yazılır
            if i not in L and i in SAY:
                q, m = SAY[i]; h = os.path.relpath(kok + q['dosya'], os.path.dirname(f)); ad = q['baslik'].replace('&', '&amp;')
                L[i] = f'<a class="sa-mlink" href="{h}" data-sayfa="{i}" data-roller="{" ".join(q.get("roller") or m["roller"])}" data-tip="{ad}"><i class="fa-solid {q["ikon"]}" aria-hidden="true"></i><span class="ml-ad">{ad}</span></a>'
        if set(L) != set(yer): say(f, 'menü kayıtla uyuşmuyor', set(L) ^ set(yer)); continue
        if re.sub(r'<div class="sa-mgrp[^"]*" data-grup="[^"]+"><button class="sa-msec".*?</button><div class="sa-mgrp-list"><div>|</div></div></div>', '', BAG.sub('', orta), flags=re.S).strip(): say(f, 'menüde tanınmayan parça'); continue
        # tek satırlık grubun başlığı olmaz: satır doğrudan menüde durur
        yg = ''.join(L[S[g][0]] if len(S[g]) == 1 else f'<div class="sa-mgrp{" is-etkin" if any(" is-active" in L[i] for i in S[g]) else ""}" data-grup="{g}"><button class="sa-msec" type="button" aria-expanded="true">{gad[g]}<i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="sa-mgrp-list"><div>' + ''.join(L[i] for i in S[g]) + '</div></div></div>' for g in S)
        y = nav[:bas] + yg + nav[bit:]
        if y != v[0]:
            n += 1
            if not KONTROL: open(f, 'w', encoding='utf-8', newline='').write(s[:v.start()] + y + s[v.end():])
    # arama kutusu grup adını kayit.js'ten okur
    jf = kok + 'cekirdek/js/kayit.js'; j = open(jf, encoding='utf-8').read(); j0 = j
    mg = {m['id'] + '.' + q['id']: gad[m['grup']] for m in K['moduller'] for q in m['sayfalar'] if m['grup'] in gad and gad[m['grup']]}
    for i in {**mg, **yer}:
        ad = gad[yer[i]] if i in yer else mg[i]
        if '"%s": {' % i not in j: continue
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
