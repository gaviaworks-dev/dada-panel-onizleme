/* İstatistikler verisi · DadaGourmet işletme paneli (örnek sayılar). Hesap ve çizim: cekirdek/js/isletme-istatistik.js
   Öbür ekranlarla aynı kalması gerekenler: 30 günde 3.412 görüntülenme (Genel Bakış), 4 bekleyen talep (Rezervasyonlar), 24 değerlendirme · 4,4 puan · %92 yanıt (Değerlendirmeler),
   42 / 31 / 18 tabak favorisi ve 14 rota (Menü). Ölçü dizileri: [son 30 gün, son 7 gün, önceki 30 gün]; son gün 11.12.2026. */
window.kbSimdi = function(){ return { y:2026, a:11, g:12, h:9, m:30 }; }; /* panelin örnek günü (veri/panel.json) */
window.ISTATISTIK = (function(){
  var yol = { rez:'../talep/index.html', yorum:'../talep/yorumlar.html' };
  var O = {
    gor:{ ad:'Görüntülenme', kisa:'Görüntülenme', ikon:'fa-eye', ton:'info', topla:['kic', 'kdis'] }, kic:{ ad:'Site içinden', ikon:'fa-store', ton:'' }, kdis:{ ad:'Site dışından', ikon:'fa-arrow-up-right-from-square', ton:'warm' },
    ziy:{ ad:'Ziyaretçi', ikon:'fa-users', ton:'ok', sakin:1 }, kisi:{ ad:'Kişi başı görüntülenme', ikon:'fa-repeat', oran:['gor', 'ziy'], carpan:1, tip:'ondalik' },
    tik:{ ad:'Düğme tıklaması', kisa:'Tıklama', ikon:'fa-hand-pointer', ton:'warm', topla:['tel', 'wa', 'yon', 'web'] }, tel:{ ad:'Ara', ikon:'fa-phone' }, wa:{ ad:'WhatsApp', ikon:'fa-comment' }, yon:{ ad:'Yol tarifi', ikon:'fa-diamond-turn-right' }, web:{ ad:'Web sitesi', ikon:'fa-globe' },
    tikoran:{ ad:'Tıklama oranı', ikon:'fa-percent', oran:['tik', 'ziy'], tip:'yuzde' }, rezoran:{ ad:'Talep oranı', ikon:'fa-percent', oran:['rez', 'ziy'], tip:'yuzde2' },
    fav:{ ad:'Favoriye ekleme', kisa:'Favori', ikon:'fa-heart', ton:'ok' }, rota:{ ad:'Rota durağı', kisa:'Rota', ikon:'fa-route', ton:'warm', alt:'Dada Route’ta güzergâha eklenme' }, pay:{ ad:'Paylaşma', ikon:'fa-share-nodes' }, grs:{ ad:'Görsel açma', ikon:'fa-image' }, men:{ ad:'Menü görüntüleme', ikon:'fa-utensils', ton:'info' },
    tfav:{ ad:'Favori' }, urun:{ ad:'Rotaya ekleme' },
    rez:{ ad:'Rezervasyon talebi', kisa:'Rezervasyon', ikon:'fa-calendar-check', git:yol.rez, topla:['gelen', 'ileri', 'gelmeyen', 'iptal', 'red', 'bek'] }, onay:{ ad:'Onaylanan rezervasyon', kisa:'Onaylanan', ikon:'fa-circle-check', ton:'ok', git:yol.rez, topla:['gelen', 'ileri', 'gelmeyen', 'iptal'] },
    gelen:{ ad:'Gerçekleşti', ikon:'fa-utensils', ton:'ok' }, ileri:{ ad:'Onaylandı', alt:'Günü henüz gelmedi' }, gelmeyen:{ ad:'Gelinmedi', ikon:'fa-user-xmark', ters:1 }, iptal:{ ad:'İptal edildi' }, red:{ ad:'Reddedildi' }, bek:{ ad:'Beklemede', alt:'Henüz yanıtlanmadı' },
    yor:{ ad:'Dönemde gelen', ikon:'fa-comment', hepsi:'yorumSay' }
  };
  /* tabak ve saat satırlarının şubeye göre ağırlıkları */
  var slot = [['Cuma', '20.00', 'Akşam yemeği', 95], ['Cumartesi', '20.00', 'Akşam yemeği', 91], ['Cumartesi', '13.00', 'Öğle yemeği', 87], ['Pazar', '13.00', 'Öğle yemeği', 83], ['Pazar', '19.30', 'Akşam yemeği', 79], ['Perşembe', '20.00', 'Akşam yemeği', 75], ['Cuma', '13.00', 'Öğle yemeği', 71], ['Çarşamba', '20.30', 'Akşam yemeği', 67], ['Salı', '13.00', 'Öğle yemeği', 58]];
  var bekler = { moda:{ 'Cuma 20.00':1, 'Salı 13.00':1 }, arnavutkoy:{ 'Pazar 19.30':1, 'Çarşamba 20.30':1 }, merkez:{ 'Cumartesi 20.00':1 } };
  return {
    marka:'gourmet', bugun:'2026-12-12', ana:'kiyi-balik-lokantasi', olcu:O, hafta:[.72, .86, .92, 1, 1.18, 1.28, 1.1], icPay:.84, tikPay:[142, 96, 171, 58],
    saat:[4, 2, 1, 1, 1, 2, 5, 11, 20, 32, 46, 68, 82, 70, 48, 42, 50, 72, 98, 112, 96, 66, 36, 14],
    talepAd:'rezervasyon talebi', talepGit:yol.rez, talepOlcu:'rez', talepFiil:'rezervasyon istedi', yorumAd:'değerlendirme', yorumCok:'değerlendirmeler', yorumGit:yol.yorum,
    ozetKpi:['gor', 'ziy', 'tik', 'fav', 'rota', 'rez', 'onay'], egilimOlcu:['gor', 'tik', 'fav', 'rez'], bakOlcu:['gor', 'ziy', 'tik', 'fav', 'rota', 'rez'], kiyasOlcu:['gor', 'ziy', 'tik', 'fav', 'rota', 'pay', 'men', 'rez', 'onay'],
    subeOlcu:['gor', 'ziy', 'tik', 'fav', 'rez'], haftalikOlcu:['gor', 'fav', 'rota', 'rez'], etkilesimKpi:['fav', 'pay', 'grs', 'men'], eylem:['fav', 'rota', 'pay', 'grs', 'men'], gunlukOlcu:['gor', 'ziy', 'tik', 'fav', 'rota', 'rez'],
    isletme:{
      'kiyi-balik-lokantasi':{ ad:'Kıyı Balık Lokantası', sube:{
        moda:{ ad:'Moda', ilk:'2025-05-12', bekleyen:2, yanit:2.6, yorumSay:13, yorum:{ dag:[9, 2, 2, 0, 0], sure:[8, 3, 1], bekleyen:1, inceleme:0 }, gun:{ yor:{ '2026-12-11':1, '2026-12-02':1, '2026-11-28':1 } },
          a:{ gor:[1842, 466, 1624], ziy:[1339, 338, 1184], tik:[252, 65, 221], fav:[108, 28, 97], rota:[41, 10, 36], pay:[23, 6, 20], grs:[338, 86, 301], men:[561, 142, 488], tfav:[49, 13, 43], urun:[8, 2, 6], gelen:[9, 1, 9], ileri:[3, 2, 0], gelmeyen:[1, 0, 1], iptal:[0, 0, 1], red:[0, 0, 1], bek:[1, 1, 0], yor:[3, 1, 1] } },
        arnavutkoy:{ ad:'Arnavutköy', ilk:'2025-05-12', bekleyen:2, yanit:3.4, yorumSay:8, yorum:{ dag:[5, 2, 0, 1, 0], sure:[4, 3, 1], bekleyen:0, inceleme:0 }, gun:{ yor:{} },
          a:{ gor:[1126, 286, 1008], ziy:[818, 207, 734], tik:[154, 39, 141], fav:[65, 18, 60], rota:[21, 5, 19], pay:[13, 3, 13], grs:[204, 51, 186], men:[329, 83, 300], tfav:[29, 8, 26], urun:[3, 1, 3], gelen:[6, 0, 6], ileri:[1, 1, 0], gelmeyen:[0, 0, 0], iptal:[1, 0, 1], red:[0, 0, 1], bek:[2, 2, 0], yor:[0, 0, 1] } },
        cunda:{ ad:'Cunda', ilk:'2025-05-12', bekleyen:0, yanit:5.1, yorumSay:3, yorum:{ dag:[1, 1, 1, 0, 0], sure:[1, 1, 0], bekleyen:1, inceleme:0 }, gun:{ yor:{ '2026-12-09':1 } },
          a:{ gor:[444, 112, 414], ziy:[330, 83, 306], tik:[61, 14, 62], fav:[25, 6, 24], rota:[26, 6, 24], pay:[5, 1, 5], grs:[82, 20, 79], men:[122, 30, 118], tfav:[13, 3, 12], urun:[3, 1, 3], gelen:[2, 0, 3], ileri:[0, 0, 0], gelmeyen:[0, 0, 0], iptal:[0, 0, 0], red:[1, 1, 1], bek:[0, 0, 0], yor:[1, 1, 0] } }
      } },
      /* yeni yayına girmiş mekân: on günlük ölçüm, önceki dönem yok */
      'ada-meyhanesi':{ ad:'Ada Meyhanesi', sube:{ merkez:{ ad:'Merkez', ilk:'2026-12-02', bekleyen:1, yanit:4.2, yorumSay:0, yorum:{ dag:[0, 0, 0, 0, 0], sure:[0, 0, 0], bekleyen:0 },
          a:{ gor:[184, 142, 0], ziy:[131, 101, 0], tik:[23, 18, 0], fav:[9, 7, 0], rota:[4, 3, 0], pay:[2, 2, 0], grs:[41, 32, 0], men:[56, 44, 0], tfav:[0, 0, 0], urun:[0, 0, 0], gelen:[1, 1, 0], ileri:[0, 0, 0], gelmeyen:[0, 0, 0], iptal:[0, 0, 0], red:[0, 0, 0], bek:[1, 1, 0], yor:[0, 0, 0] } } } }
    },
    kaynakIc:{ ad:'Site içinden', sutun:'Geldiği yer', olcu:['kic'], payOlcu:'gor', pay:1, baslik:['Görüntülenme'], satir:[{ ad:'Mekânlar listesi', w:29, b:.01 }, { ad:'Mekân Bul sihirbazı', w:17, b:.06 }, { ad:'Dada Route', w:12, b:.04 }, { ad:'Arama', w:9 }, { ad:'Harita', w:8, b:.03 }, { ad:'Gurme Lezzetler', w:5, b:-.03 }, { ad:'Etkinlikler', w:4, b:.08 }] },
    kaynakDis:{ ad:'Site dışından', sutun:'Geldiği yer', olcu:['kdis'], payOlcu:'gor', pay:1, baslik:['Görüntülenme'], satir:[{ ad:'Arama motorları', w:7 }, { ad:'Sosyal medya', w:5, b:.07 }, { ad:'Doğrudan bağlantı', w:3 }, { ad:'Diğer siteler', w:1, b:-.04 }] },
    arama:{ ad:'Aramada yazılanlar', sutun:'Kelime', genis:1, olcu:['kic'], gizle:1, baslik:['Görüntülenme'], bul:['kaynakIc', 'Arama'], pay:1, not:'Aramadan gelen görüntülenmeler. 5’ten az aranan kelimeler “Diğer”de toplanır.', satir:[{ ad:'balık lokantası', w:3.2 }, { ad:'kadıköy balık', w:2.4 }, { ad:'deniz manzaralı', w:1.5 }, { ad:'meze', w:1.2 }, { ad:'tuzda levrek', w:.9 }, { ad:'Diğer', w:1.5 }] },
    yeniGeri:{ ad:'Yeni ve geri gelen', sutun:'Ziyaretçi', olcu:['ziy'], pay:1, sirala:false, baslik:['Kişi'], satir:[{ ad:'Yeni gelen', w:64 }, { ad:'Geri gelen', alt:'Sayfanızı daha önce açmış', w:36, b:.03 }] },
    bolum:{ ad:'En çok bakılan bölümler', sutun:'Bölüm', olcu:['ziy'], acik:1, pay:1, baslik:['Kişi'], not:'Bir kişi birden çok bölüme bakabilir.', satir:[{ ad:'Menü', w:52 }, { ad:'Görseller', w:47 }, { ad:'Çalışma saatleri', w:33 }, { ad:'Adres ve harita', w:28 }, { ad:'Değerlendirmeler', w:26 }] },
    sehir:{ ad:'Şehir ve semt', sutun:'Yer', olcu:['ziy'], pay:1, gizle:1, baslik:['Kişi'], not:'5’ten az ziyaretçisi olan yerler “Diğer”de toplanır.',
      satir:[{ ad:'Kadıköy', alt:'İstanbul', w:34 }, { ad:'Üsküdar', alt:'İstanbul', w:14 }, { ad:'Ataşehir', alt:'İstanbul', w:11 }, { ad:'Beşiktaş', alt:'İstanbul', w:9 }, { ad:'Maltepe', alt:'İstanbul', w:7 }, { ad:'Şişli', alt:'İstanbul', w:6 }, { ad:'Ankara', w:5 }, { ad:'İzmir', w:4 }, { ad:'Diğer', w:10 }],
      sube:{ arnavutkoy:[{ ad:'Beşiktaş', alt:'İstanbul', w:31 }, { ad:'Sarıyer', alt:'İstanbul', w:17 }, { ad:'Şişli', alt:'İstanbul', w:14 }, { ad:'Kadıköy', alt:'İstanbul', w:9 }, { ad:'Üsküdar', alt:'İstanbul', w:8 }, { ad:'Ankara', w:6 }, { ad:'İzmir', w:4 }, { ad:'Diğer', w:11 }], cunda:[{ ad:'Ayvalık', alt:'Balıkesir', w:28 }, { ad:'İzmir', w:22 }, { ad:'Edremit', alt:'Balıkesir', w:13 }, { ad:'Kadıköy', alt:'İstanbul', w:10 }, { ad:'Bursa', w:9 }, { ad:'Ankara', w:7 }, { ad:'Diğer', w:11 }] } },
    cihaz:{ ad:'Cihaz', sutun:'Cihaz', olcu:['ziy'], pay:1, baslik:['Kişi'], satir:[{ ad:'Telefon', w:78, b:.01 }, { ad:'Bilgisayar', w:18 }, { ad:'Tablet', w:4 }] },
    kanal:{ ad:'Web ve uygulama', sutun:'Kanal', olcu:['ziy'], pay:1, baslik:['Kişi'], satir:[{ ad:'Web', w:63 }, { ad:'iPhone uygulaması', w:21, b:.05 }, { ad:'Android uygulaması', w:16, b:.05 }] },
    dil:{ ad:'Dil', sutun:'Dil', olcu:['ziy'], pay:1, gizle:1, baslik:['Kişi'], satir:[{ ad:'Türkçe', w:88 }, { ad:'İngilizce', w:8 }, { ad:'Almanca', w:2 }, { ad:'Rusça', w:1.5 }, { ad:'Diğer', w:.5 }] },
    uyelik:{ ad:'Üye ve misafir', sutun:'Ziyaretçi', olcu:['ziy'], pay:1, baslik:['Kişi'], satir:[{ ad:'Misafir', w:71 }, { ad:'DadaGourmet üyesi', w:29, b:.04 }] },
    etkilesim:[
      { ad:'Ne Yenir · Favori', sutun:'Tabak', olcu:['tfav'], bag:['../menu/index.html', 'Menüyü Aç'], satir:[{ ad:'Tuzda Levrek', alt:'İmza tabak' }, { ad:'Izgara Ahtapot', alt:'Yöresel lezzet' }, { ad:'Kabak Çiçeği Dolması', alt:'Mevsim tabağı' }], agirlik:{ moda:[[23, 17, 9]], arnavutkoy:[[13, 10, 6]], cunda:[[6, 4, 3]], merkez:[[1, 0, 0]] } },
      { ozel:function(X, y){ var d = function(id){ var v = y.top(X.L, id, X.a, X.b), e = X.kar ? y.top(X.L, id, X.kar[0], X.kar[1], true) : null; return [{ n:v }].concat(X.kar ? [{ d:y.H.degisim(v, e) }] : []); }; var u = y.top(X.L, 'urun', X.a, X.b); return { t:'tablo', ad:'Ne Alınır · Rotaya Ekleme', sutun:['Durak', 'Rotaya ekleme'].concat(X.kar ? ['Değişim'] : []), bag:['../menu/index.html', 'Menüyü Aç'], satir:[{ ad:'Mekân', alt:'Dada Route’ta güzergâha eklenme', h:d('rota') }].concat(X.S.M.sube.moda ? [{ ad:'Zeytinyağı, 500 ml', alt:'Ayvalık, Balıkesir', h:d('urun') }, { ad:'Lakerda, 250 g', alt:'İlin tescilli ürünleriyle eşleşince önerilir', h:[{ durum:['off', 'Önerilmiyor'] }].concat(X.kar ? [''] : []) }] : []) }; } }
    ],
    huni:{ ad:'Ziyaretten rezervasyona', satir:[{ id:'ziy', ad:'Ziyaretçi', alt:'Mekân sayfasını açan kişi' }, { yuzde:52, ad:'Menüye bakan', alt:'Menü bölümünü gören kişi' }, { id:'rez', ad:'Rezervasyon isteyen', alt:'Gün ve saat seçip talep gönderen' }, { id:'onay', ad:'Onaylanan' }, { id:'gelen', ad:'Gelen misafir', alt:'Gerçekleşen rezervasyon' }] },
    talep:function(X, y){
      var rez = y.top(X.L, 'rez', X.a, X.b), on = y.top(X.L, 'onay', X.a, X.b), an = y.bekleyen(X), sure = X.L.reduce(function(t, s){ return t + s.yanit; }, 0) / X.L.length;
      var S = y.kirTablo({ ad:'Dolu saatler', sutun:'Gün ve saat', genis:1, sirala:false, sifirli:1, olcu:['onay'], baslik:['Onaylı masa'], degisimsiz:1, bag:['../menu/rezervasyon-ayarlari.html', 'Rezervasyon Ayarları'], not:'Bekleyen talep şu anki durumdur, seçili döneme bağlı değildir.',
        ek:[{ ad:'Doluluk', once:1, tip:'yuzde0', al:function(r){ return r.doluluk; } }, { ad:'Bekleyen talep', toplam:1, al:function(r, X){ return X.L.reduce(function(t, s){ return t + (bekler[s.kod] && bekler[s.kod][r.ad] || 0); }, 0); } }],
        satir:slot.map(function(x){ return { ad:x[0] + ' ' + x[1], alt:x[2], gun:x[0], doluluk:x[3] }; }), agirlik:{ moda:[[4, 3, 2, 2, 1, 0, 1, 0, 0]], arnavutkoy:[[2, 2, 1, 1, 1, 1, 0, 0, 0]], cunda:[[0, 0, 1, 0, 0, 0, 0, 1, 0]], merkez:[[1, 1, 1, 0, 0, 0, 0, 0, 0]] } }, X);
      var G = y.GUN.map(function(g){ return S.ham.filter(function(r){ return r.r.gun === g; }).reduce(function(t, r){ return t + (r.v[0] || 0); }, 0); }), en = S.ham[0];
      return [{ t:'kpi', L:[y.kpi(X, 'rez'), y.kpi(X, 'onay'), y.sabit('Onay oranı', 'fa-percent', '', y.pay(on, rez), 'yuzde0', y.sayi(on) + ' / ' + y.sayi(rez) + ' talep'), y.sabit('Şu an bekleyen', 'fa-hourglass-half', 'warm', an, null, 'Bugün gelenler dahil', yol.rez), y.kpi(X, 'gelen'), y.kpi(X, 'gelmeyen'), y.sabit('Ortalama yanıt süresi', 'fa-reply', 'info', sure, 'saat', 'Talepten yanıta'), y.sabit('En dolu saat', 'fa-fire', 'ok', en.r.doluluk, 'yuzde0', en.ad)] },
        y.egilim(X, ['rez', 'onay'], 1), y.huni(X), y.kirTablo(y.parcali('Taleplerin sonucu', 'Sonuç', 'rez', false), X),
        { t:'grafik', tur:'sutun', ad:'Günlere göre rezervasyon', etiket:['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], uzun:y.GUN, ilkSutun:'Gün', birim:'Onaylı masa', degerli:1, sec:[{ ad:'Onaylı masa', v:G }], yuk:210 },
        y.kirTablo({ ad:'Kişi sayısına göre', sutun:'Masa', olcu:['rez'], pay:1, sirala:false, baslik:['Talep'], satir:[{ ad:'1–2 kişi', w:9 }, { ad:'3–4 kişi', w:11 }, { ad:'5–6 kişi', w:5 }, { ad:'7 ve üzeri', w:2 }] }, X), S];
    },
    benzer:{ ad:'Benzer mekânlarla kıyas', not:'Aynı tür ve bölgedeki en az 10 mekânın ortalamasıdır; mekân adı gösterilmez.', satir:[{ id:'gor', gunluk:1, ad:'Günlük görüntülenme', tip:'ondalik', v:31.4 }, { id:'tikoran', ad:'Tıklama oranı', tip:'yuzde', v:16.2 }, { id:'rezoran', ad:'Talep oranı', tip:'yuzde2', v:.92 }, { id:'puan', ad:'Ortalama puan', tip:'ondalik', v:4.2 }] }
  };
})();
