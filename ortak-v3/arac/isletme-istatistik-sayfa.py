#!/usr/bin/env python3
"""İstatistikler sayfasının gövdesini iki işletme paneline aynı düzende yazar (madde 115).
Kullanım: python3 -I ortak-v3/arac/isletme-istatistik-sayfa.py
Menü, üst çubuk ve öbür betikler o anki dosyadan alınır; yalnız başlık, <main> içi ve istatistik bağlantıları yazılır. Önce: dagit.py <panel> --cekirdek"""
import hashlib, os, re
B = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
P = {'gourmet-isletme-v3': ('Kıyı Balık Lokantası', [('moda', 'Moda'), ('arnavutkoy', 'Arnavutköy'), ('cunda', 'Cunda')], 'DadaGourmet İşletme Paneli', ''),
     'fit-isletme-v3': ('Örnek Spor Merkezi', [], 'DadaFit Spor Merkezi', '<section class="pnl-card dp-ust-bosluk" hidden data-canlida-durur><div class="pc-head"><h2 class="pc-title"><i class="fa-solid fa-hourglass-start" aria-hidden="true"></i>Henüz Ölçülmeyen</h2></div><div class="act-list dp-duz-liste"><div class="act-row"><span class="act-ico"><i class="fa-solid fa-users" aria-hidden="true"></i></span><span class="act-info"><b>Ders Doluluğu</b><span>Katılan üye ve bekleme listesi</span></span><span class="pstat off">Veri yok</span></div></div></section>\n')}
SEKME = [('ozet', 'Özet', 'fa-gauge-high'), ('goruntulenme', 'Görüntülenme', 'fa-eye'), ('kaynak', 'Nereden Geldiler', 'fa-route'), ('kim', 'Kimler', 'fa-users'), ('etkilesim', 'Etkileşim', 'fa-hand-pointer'), ('talep', 'Talepler', 'fa-inbox'), ('degerlendirme', 'Değerlendirmeler', 'fa-star'), ('gunluk', 'Günlük Veri', 'fa-table')]
i = lambda a: f'<i class="fa-solid {a}" aria-hidden="true"></i>'
def secim(oz, kid, etk, dg, sec, ek=''):
    ad = dict(sec)[dg]
    return f'<div class="kb-secim" {oz} data-deger="{dg}" data-bos="{ad}"{ek}><button type="button" class="kb-secim-btn" data-acilir="{kid}" aria-expanded="false" aria-haspopup="listbox"><span class="ks-etk">{etk}:</span><span class="ks-deger">{ad}</span>{i("fa-chevron-down")}</button><div class="pnl-menu kb-secim-menu" id="{kid}"><div class="kb-secim-liste" role="listbox" aria-label="{etk}">' + ''.join(f'<button type="button" data-deger="{k}" data-ad="{a}"' + (' class="is-sec"' if k == dg else '') + f'>{a}</button>' for k, a in sec) + '</div></div></div>'
def tarih(kid, ad): return f'<div class="kb-tarih-sec" id="{kid}" data-saatsiz><button type="button" class="kb-tarih-btn" data-acilir="{kid}m" aria-expanded="false" aria-haspopup="dialog" aria-label="{ad}">{i("fa-calendar-days")}<span class="kt-deger"></span></button><div class="pnl-menu kb-tarih-menu" id="{kid}m" role="dialog" aria-label="{ad}"></div></div>'
def govde(ad, sube, alt):
    hazir = ''.join(f'<button type="button" {"data-rp-aralik" if k == "gecen" else "data-aralik"}="{k}"' + (' class="is-on" aria-pressed="true"' if k == '30' else ' aria-pressed="false"') + f'>{a}</button>' for k, a in [('7', 'Son 7 gün'), ('30', 'Son 30 gün'), ('90', 'Son 90 gün'), ('ay', 'Bu ay'), ('gecen', 'Geçen ay'), ('365', 'Son 1 yıl'), ('ozel', 'Özel')])
    return f'''<main class="pnl-main" id="icerik">
<div class="pnl-page-head"><div><h1>İstatistikler <span class="rp-ornek">ÖRNEK VERİ</span></h1><div class="ph-sub kb-tek"><span data-isi-ad>{ad}</span><span data-isi-sube-ad></span></div></div><div class="ph-actions"><button type="button" class="btn btn-ghost btn-sm" data-isi-csv>{i("fa-file-csv")}CSV İndir</button><button type="button" class="btn btn-ghost btn-sm" data-isi-yazdir>{i("fa-print")}PDF ya da Yazdır</button></div></div>
<div id="istBos" hidden><section class="pnl-card"><div class="pnl-empty"><div class="pe-ico">{i("fa-hourglass-half")}</div><h2>Bu şubenin sayfası henüz yayında değil</h2><p>Sayfa yayına girince istatistikler burada görünür.</p></div></section></div>
<div id="istIc" class="rp-sayfa" data-sekmeli><section class="pnl-card" aria-label="Dönem ve bölümler"><div class="sa-form-tabs" role="tablist" aria-label="İstatistik bölümleri">{"".join(f'<button type="button" class="sa-form-tab{" is-on" if not n else ""}" role="tab" aria-selected="{"false" if n else "true"}" data-panel="ist-{k}">{i(ik)}{a}</button>' for n, (k, a, ik) in enumerate(SEKME))}</div><div class="filter-bar"><div class="kb-aralik"><div class="ka-hazir" role="group" aria-label="Hazır dönem">{hazir}</div>{tarih("isBas", "Başlangıç tarihi")}<span class="ka-tire">–</span>{tarih("isBit", "Bitiş tarihi")}</div>{secim('data-rp-sec="karsi"', 'isKar', 'Karşılaştır', 'onceki', [('onceki', 'Önceki dönem'), ('yil', 'Geçen yıl'), ('yok', 'Yok')])}{secim('data-isi-sube', 'isSube', 'Şube', 'tumu', [('tumu', 'Tüm şubeler')] + sube) if sube else ''}</div></section>
<div class="kb-bant bilgi isi-not" data-isi-not hidden>{i("fa-seedling")}<span></span></div>
<div class="isi-paneller">
{chr(10).join(f'<div class="sa-form-panel" id="ist-{k}" role="tabpanel" aria-label="{a}"{" hidden" if n else ""}></div>' for n, (k, a, _) in enumerate(SEKME))}
</div></div>
{alt}<div class="isi-cikti"></div>
</main>'''
for k, (ad, sube, son, alt) in P.items():
    p = B + k + '/isletme/index.html'; s = open(p, encoding='utf-8', newline='').read()
    s, n = re.subn(r'<main class="pnl-main" id="icerik">.*?</main>', lambda _: govde(ad, sube, alt), s, flags=re.S); assert n == 1
    s = re.sub(r'<title>.*?</title>', f'<title>İstatistikler · {son}</title>', s)
    s = re.sub(r'<script src="[^"]*(?:/|")(?:rapor|isletme-istatistik)\.js[^>]*></script>\n?|<script src="istatistik\.js[^>]*></script>\n?|<link rel="stylesheet" href="[^"]*/(?:rapor|isletme-istatistik)\.css[^>]*>\n?', '', s)
    oz = lambda f: hashlib.md5(open(os.path.normpath(B + k + '/isletme/' + f), 'rb').read()).hexdigest()[:8]
    css = ''.join(f'<link rel="stylesheet" href="{f}?v={oz(f)}">\n' for f in ('../cekirdek/css/rapor.css', '../cekirdek/css/isletme-istatistik.css'))
    s = s.replace('<!--P:bas-->', css + '<!--P:bas-->', 1)
    a = '<script src="../cekirdek/js/kabuk.js'; assert s.count(a) == 1; s = s.replace(a, f'<script src="istatistik.js?v={oz("istatistik.js")}"></script>\n' + a)   # örnek gün tarih seçiciden önce kurulur
    s = s.replace('</body>', ''.join(f'<script src="{f}?v={oz(f)}"></script>\n' for f in ('../cekirdek/js/rapor.js', '../cekirdek/js/isletme-istatistik.js')) + '</body>')
    open(p, 'w', encoding='utf-8', newline='').write(s); print(k, 'isletme/index.html yazıldı')
