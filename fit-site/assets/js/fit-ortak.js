
/* ==== DEMO DOLGUSU BAŞ ====
   Maket gezilirken hesap ekranları boş durmasın diye örnek bir kullanıcının kayıtları tarayıcı deposuna bir kez yazılır.
   Kayıtlar modüllerin KENDİ kapılarından geçer (FIT_SHELL.state.antrenmanTamamla · programBasla · randevuAl); sayılar
   ekranlarda bu kayıtlardan hesaplanır. Depoda zaten kayıt varsa dokunulmaz. ?demo=0 → demo kayıtları silinir ve kapanır;
   ?demo=1 → yeniden yazılır. Hepsi ÖRNEK VERİDİR. */
(function () {
  'use strict';
  var K = 'dm_fit_demo_v1', LS;
  try { LS = window.localStorage; LS.getItem(K); } catch (e) { return; }
  var q = location.search, SIL = ['dm_fit', 'dm_fit_challenge_v1', 'dm_fit_su_v1', 'dm_fit_kayit_v1', 'dm_fit_test_v1', 'dm_fit_rozet_v1', 'dm_fit_planlar_v1'];
  if (/[?&]demo=0/.test(q)) { if (LS.getItem(K) === '1') SIL.forEach(function (a) { LS.removeItem(a); }); LS.setItem(K, '0'); return; }
  if (/[?&]demo=1/.test(q)) { SIL.forEach(function (a) { LS.removeItem(a); }); LS.removeItem(K); }
  if (LS.getItem(K)) return;
  var S = window.FIT_SHELL && window.FIT_SHELL.state; if (!S || !S.antrenmanTamamla) return;
  var s0 = S.read(); if ((s0.gecmis && s0.gecmis.length) || s0.program) { LS.setItem(K, 'var'); return; }   /* gerçek kayıt var: dokunma */
  function gun(n, saat) { var t = new Date(); t.setDate(t.getDate() - n); t.setHours(saat || 19, 10, 0, 0); return t; }
  function anahtar(t) { var a = String(t.getMonth() + 1), g = String(t.getDate()); return t.getFullYear() + '-' + (a.length < 2 ? '0' + a : a) + '-' + (g.length < 2 ? '0' + g : g); }
  var H = [['hava-squat', 'Hava Squat (Bodyweight Squat)'], ['sinav', 'Şınav (Push-up)'], ['plank', 'Plank (Şınav Duruşu)'], ['kopru', 'Köprü (Glute Bridge)'], ['hamle', 'Hamle (Lunge)'], ['goblet-squat', 'Goblet Squat'], ['superman', 'Superman (Yüzüstü Uzanma)'], ['dead-bug', 'Dead Bug (Ölü Böcek)']];
  var GUNLER = [27, 25, 24, 22, 20, 19, 17, 15, 14, 12, 11, 10, 8, 7, 6];           /* program öncesi 15 kayıt */
  var SON = [5, 4, 3, 1, 0];                                                        /* program içinde 5 kayıt */
  function kayit(n, i) { var h = H[i % H.length], set = 3 + (i % 2), tek = 10 + (i % 4) * 2;
    S.antrenmanTamamla({ ad: h[1], slug: h[0], dk: 14 + (i * 3) % 18, kcal: 90 + (i * 17) % 130, kaynak: 'olculdu', tarihISO: gun(n).toISOString(), metrik: { set: set, tekrar: set * tek, dk: 14 + (i * 3) % 18 } }); }
  try {
    /* depo yarım kurulmuş olabilir (ör. yalnız örnek randevu yazılmış): eksik diziler tamamlanır */
    ['gecmis', 'arsiv', 'bildirimler', 'randevular'].forEach(function (k) { if (!Array.isArray(s0[k])) s0[k] = []; });
    if (!s0.bugun) s0.bugun = { tarih: null, dk: 0, kcal: 0, tamam: false, su: 0, gunSonu: null };
    S.write(s0);
    GUNLER.forEach(kayit);
    S.programBasla({ slug: '12-hafta-guc-temeli', ad: 'Yeni Başlayan 4 Hafta', toplam: 12, baslangic: anahtar(gun(5)), gunler: [1, 3, 5], saat: '19:00' });
    SON.forEach(function (n, i) { kayit(n, GUNLER.length + i); });
    if (S.randevuAl && !s0.randevular.length) { var r = gun(-3); S.randevuAl({ antrenor: 'Derya Yıldız', slug: 'derya-yildiz', hizmet: 'Birebir online seans', fiyat: null, tarih: anahtar(r), saat: '19:00', durum: 'onaylandi' }); }
    LS.setItem('dm_fit_challenge_v1', JSON.stringify({ surum: 1, katilim: {
      'hareket-aliskanligi': { slug: 'hareket-aliskanligi', baslangic: gun(12, 8).toISOString(), durum: 'devam', bitis: null, tur: 1 },
      'bin-tekrar': { slug: 'bin-tekrar', baslangic: gun(8, 8).toISOString(), durum: 'devam', bitis: null, tur: 1 } } }));
    var su = { surum: 1, birim: 'bardak', bardakMl: 200, hedefMl: 2000, gunler: {}, hatirlatma: { acik: true, sikligiDk: 90, bas: '08:00', son: '22:00' } };
    for (var i = 0; i < 12; i++) su.gunler[anahtar(gun(i))] = { ml: [1600, 2000, 2200, 1800, 2000, 2400, 1400, 2000, 2000, 1800, 2200, 2000][i], guncelleme: gun(i, 21).toISOString() };
    LS.setItem('dm_fit_su_v1', JSON.stringify(su));
    var U = 'https://images.unsplash.com/photo-', F = '?w=700&q=80&auto=format&fit=crop&exp=7&gam=6&sat=-12';
    LS.setItem('dm_fit_kayit_v1', JSON.stringify({ surum: 1, kayitlar: [
      { tur: 'hareket', slug: 'goblet-squat', ad: 'Goblet Squat', href: 'egzersiz-detay-v1.html?slug=goblet-squat', gorsel: U + '1574680096145-d05b474e2155' + F, meta: 'Bacak · Dambıl / Kettlebell', tarih: gun(2).toISOString() },
      { tur: 'hareket', slug: 'hava-squat', ad: 'Hava Squat (Bodyweight Squat)', href: 'egzersiz-detay-v1.html?slug=hava-squat', gorsel: U + '1605296867304-46d5465a13f1' + F, meta: 'Bacak · Ekipmansız', tarih: gun(6).toISOString() },
      { tur: 'program', slug: '12-hafta-guc-temeli', ad: 'Yeni Başlayan 4 Hafta', href: 'program-detay-v1.html?slug=12-hafta-guc-temeli', gorsel: '', meta: 'Program', tarih: gun(5).toISOString() },
      { tur: 'challenge', slug: 'hareket-aliskanligi', ad: '30 Günde Hareket Alışkanlığı', href: 'challenge-v1.html?slug=hareket-aliskanligi', gorsel: '', meta: 'Alışkanlık', tarih: gun(12).toISOString() },
      { tur: 'antrenor', slug: 'derya-yildiz', ad: 'Derya Yıldız', href: 'antrenor-detay-v1.html?slug=derya-yildiz', gorsel: '', meta: 'Mobilite & Pilates', tarih: gun(9).toISOString() } ] }));
    LS.setItem(K, '1');
  } catch (e) { return; }
  location.reload();
})();
/* ==== DEMO DOLGUSU SON ==== */
/* =====================================================================
   DADAFIT — ORTAK BİLEŞEN DAVRANIŞLARI                (Tur 1 · 2026-12-06)
   ---------------------------------------------------------------------
   Eşi: assets/css/fit-ortak.css. Brif: "Dada Fit — Arayüz Tasarım Brifi".

   NEDEN fit-shell.js'in İÇİNDE DEĞİL: 22 kanon ekranı (fit-*.html)
   fit-shell.js yüklemez; kabukları sayfaya basılıdır. Yeni şablon
   davranışı (arama paneli, seri/puan, Pro kapısı bağı) iki ailede de
   çalışsın diye ayrı dosyada durur ve her sayfadan <script> ile çağrılır.

   İÇİNDEKİLER
     1 · Seri + puan   → [data-seri-puan] · [data-seri-sayac]
     2 · Arama         → ayrı sayfa fit-arama.html (panel yok; ?ara= oraya yönlenir)
     3 · Pro kapısı    → [data-pro-gate]
     4 · Kas haritası  → [data-kas-harita]
     5 · Pro durumu    → body.is-pro
     6 · Gövde dikişi  → .fit-seam / .is-onbanner (hero'ya radyüslü biniş)
     Demo parametreleri: ?ara=1 · ?ornek=1 · ?seri= · ?puan= · ?beslenme= · ?pro=1

   SAYI UYDURULMAZ: seri ve puan FIT_ROZET'in ölçtüğü değerdir (yerel
   kayıt). Ölçüm yoksa sıfır basılmaz, boş durum cümlesi basılır.
   ===================================================================== */
(function (kok) {
  'use strict';
  var d = document;

  /* Bu dosyanın klasörü — kardeş modülleri (fit-rozet.js) ve svg'leri
     sayfanın nerede durduğundan bağımsız bulmak için. */
  var KOK_JS = 'assets/js/';
  try {
    var ben = d.currentScript || d.querySelector('script[src*="fit-ortak.js"]');
    if (ben) KOK_JS = (ben.getAttribute('src') || '').replace(/fit-ortak\.js.*$/, '') || KOK_JS;
  } catch (e) {}
  var KOK_SVG = KOK_JS.replace(/js\/$/, 'svg/');

  /* Adres betik yüklenirken okunur: bazı sayfalar parametreleri sonradan adresten temizliyor. */
  var ADRES_ARA = location.search;
  /* İNCELEME KİPİ — durum şeritleri tasarım inceleme aracıdır; site normal gezilirken görünmez.
     Adreste ?inceleme=1 varsa (ekranlar dizinindeki bağlantılar böyle açar) görünür;
     ?durum=… şerit görünmeden de ilgili durumu açar. */
  if (/[?&]inceleme=1/.test(ADRES_ARA) || /stil-sayfasi-v1/.test(location.pathname)) document.documentElement.classList.add('inceleme');
  function qs(ad) {
    var m = new RegExp('[?&]' + ad + '=([^&#]*)').exec(ADRES_ARA);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function kacis(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function sayi(n) { return Number(n).toLocaleString('tr-TR'); }
  /* Türkçe duyarlı sadeleştirme — ana sayfanın arama kutusuyla aynı kural. */
  function sade(s) {
    return (s || '').toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
      .replace(/\s+/g, ' ').trim();
  }

  /* ==================================================================
     1 · SERİ + PUAN
     ================================================================== */
  /* İki halka: dış = hareket, iç = beslenme. Oran 0–100.
     Halka serinin 7 günlük dilimini gösterir (7 günde bir tur atar). */
  function seriHalka(hareket, beslenme, etiket) {
    return '<span class="seri-halka" role="img" aria-label="' + kacis(etiket || 'Seri halkaları') + '">' +
      '<svg viewBox="0 0 44 44" aria-hidden="true">' +
      '<circle class="sh-iz" cx="22" cy="22" r="19"/>' +
      '<circle class="sh-dolu sh-hareket" cx="22" cy="22" r="19" pathLength="100" style="--o:' + (hareket || 0) + '"/>' +
      '<circle class="sh-iz" cx="22" cy="22" r="12.5"/>' +
      '<circle class="sh-dolu sh-beslenme" cx="22" cy="22" r="12.5" pathLength="100" style="--o:' + (beslenme || 0) + '"/>' +
      '</svg></span>';
  }
  function dilim(gun) { return gun > 0 ? Math.round(((gun % 7) || 7) / 7 * 100) : 0; }

  /* Ölçüm: FIT_ROZET (yerel kayıt). Beslenme serisi Gastro'dan gelir;
     bağlantı bu prototipte yok → null (halka boş kalır, sayı basılmaz).
     ?seri= ?beslenme= ?puan= yalnız tasarım incelemesi için örnek değer
     basar ve `ornek:true` döner — çağıran "Örnek veri" işaretini koyar. */
  function olcum() {
    var o = { seri: 0, beslenme: null, puan: 0, telafi: 2, ornek: false };
    try {
      if (kok.FIT_ROZET) {
        var ol = kok.FIT_ROZET.olcular();
        o.seri = (ol && ol.seri) || 0;
        o.puan = kok.FIT_ROZET.puan() || 0;
      }
    } catch (e) {}
    var qSeri = qs('seri'), qBes = qs('beslenme'), qPuan = qs('puan');
    if (qs('ornek') === '1') {            /* ?ornek=1 → tasarım incelemesi için dolu hâl */
      if (qSeri === null) qSeri = '12';
      if (qBes === null) qBes = '4';
      if (qPuan === null) qPuan = '1250';
    }
    if (qSeri !== null || qPuan !== null || qBes !== null) {
      o.ornek = true;
      if (qSeri !== null) o.seri = parseInt(qSeri, 10) || 0;
      if (qBes !== null) o.beslenme = parseInt(qBes, 10) || 0;
      if (qPuan !== null) o.puan = parseInt(qPuan, 10) || 0;
    }
    return o;
  }

  function seriPuanBas() {
    var o = olcum();
    [].forEach.call(d.querySelectorAll('[data-seri-puan]'), function (el) {
      if (!o.seri && !o.puan) {
        el.innerHTML = seriHalka(0, 0, 'Seri henüz başlamadı') + '<span class="sp-bos">Seriyi başlat</span>';
        el.setAttribute('href', 'programini-bul-v1.html');
        el.setAttribute('aria-label', 'Seriyi başlat — sana uygun programı bul');
        return;
      }
      var h = '<span class="sp-seri">' +
        seriHalka(dilim(o.seri), dilim(o.beslenme || 0), 'Hareket serisi ' + o.seri + ' gün') +
        (o.seri ? '<b>' + sayi(o.seri) + '</b><small>gün</small>' : '<small>Seri yok</small>') + '</span>';
      if (o.puan) h += '<span class="sp-puan"><i class="fa-solid fa-star" aria-hidden="true"></i><b>' + sayi(o.puan) + '</b><small>puan</small></span>';
      el.innerHTML = h;
      el.setAttribute('href', 'fit-rozetlerim.html');
      el.setAttribute('aria-label', 'Serin ' + o.seri + ' gün, puanın ' + sayi(o.puan));
      el.setAttribute('title', 'Seri ' + o.seri + ' gün · ' + sayi(o.puan) + ' puan');
    });
    /* Büyük seri sayacı (ana sayfa, Hesabım, Enerji Defterim). */
    [].forEach.call(d.querySelectorAll('[data-seri-sayac]'), function (el) {
      var bes = o.beslenme;
      var h = seriHalka(dilim(o.seri), dilim(bes || 0), 'Hareket ve beslenme serisi') + '<div class="ss-govde">';
      if (o.seri) h += '<div class="ss-sayi">' + sayi(o.seri) + '<small>gün seri</small></div>';
      else h += '<div class="ss-sayi"><small>Serin bugün başlayabilir</small></div>';
      h += '<ul class="ss-ayrim"><li>Hareket' + (o.seri ? ' · ' + sayi(o.seri) + ' gün' : '') + '</li>' +
        '<li class="beslenme">Beslenme' + (bes ? ' · ' + sayi(bes) + ' gün' : ' · Gastro’da öğün işaretleyince dolar') + '</li></ul>' +
        '<span class="ss-telafi"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Bu ay ' + o.telafi + ' telafi hakkın var</span>' +
        '</div>';
      el.innerHTML = h;
      if (o.ornek && !el.querySelector('.ornek-veri')) {
        el.insertAdjacentHTML('beforeend', '<span class="ornek-veri"><i class="fa-solid fa-flask" aria-hidden="true"></i> Örnek veri</span>');
      }
    });
  }

  /* ==================================================================
     2 · ARAMA PANELİ — beş grup
     ------------------------------------------------------------------
     Dizin: egzersiz ve program adları Egzersizler / Tüm Programlar
     sayfalarının kartlarından alındı (uydurulmadı). Challenge tek kalem
     (sitedeki 30 günlük challenge). Antrenör ve salon listesi henüz
     dolmadı → o iki grup "yakında" cümlesi basar, sahte sonuç basmaz.
     ================================================================== */
  var KAS = { bacak: 'Bacak', karin: 'Karın', sirt: 'Sırt', gogus: 'Göğüs', omuz: 'Omuz', kalca: 'Kalça',
    triceps: 'Triceps', biceps: 'Biceps', tumvucut: 'Tüm vücut' };
  var EKIPMAN = { ekipmansiz: 'Ekipmansız', dambil: 'Dambıl', kettlebell: 'Kettlebell',
    direncbandi: 'Direnç bandı', barfiksbari: 'Barfiks barı', vucut: 'Vücut ağırlığı', bant: 'Bant' };
  var SEVIYE = { 1: 'Başlangıç', 2: 'Orta', 3: 'İleri' };
  var HEDEF = { guc: 'Güç', kilo: 'Yağ yakımı', mobilite: 'Mobilite', dayaniklilik: 'Dayanıklılık' };

  var EGZERSIZ = [
    ['Goblet Squat', 'bacak', 'dambil', 2, 'goblet-squat'], ['Hava Squat (Bodyweight Squat)', 'bacak', 'ekipmansiz', 1, 'hava-squat'],
    ['Plank (Şınav Duruşu)', 'karin', 'ekipmansiz', 2, 'plank'], ['Burpee', 'tumvucut', 'ekipmansiz', 3, 'burpee'],
    ['Dambıl Kürek Çekme', 'sirt', 'dambil', 2, 'dambil-kurek'], ['Dağ Tırmanışı (Mountain Climber)', 'karin', 'ekipmansiz', 2, 'dag-tirmanisi'],
    ['Barfiks (Pull-up)', 'sirt', 'barfiksbari', 3, 'barfiks'], ['Şınav (Push-up)', 'gogus', 'ekipmansiz', 2, 'sinav'],
    ['Hamle (Lunge)', 'bacak', 'ekipmansiz', 1, 'hamle'], ['Dambıl Göğüs Press', 'gogus', 'dambil', 2, 'dambil-gogus-press'],
    ['Dambıl Omuz Press', 'omuz', 'dambil', 2, 'dambil-omuz-press'], ['Yan Plank', 'karin', 'ekipmansiz', 2, 'yan-plank'],
    ['Sehpa Dips (Bench Dips)', 'triceps', 'ekipmansiz', 2, 'sehpa-dips'], ['Dambıl Biceps Curl', 'biceps', 'dambil', 1, 'dambil-biceps'],
    ['Dead Bug (Ölü Böcek)', 'karin', 'ekipmansiz', 1, 'dead-bug'], ['Bulgar Split Squat', 'bacak', 'ekipmansiz', 3, 'bulgar-split-squat'],
    ['Kettlebell Swing', 'tumvucut', 'kettlebell', 3, 'kettlebell-swing'], ['Dambıl Romanya Deadlift', 'bacak', 'dambil', 2, 'dambil-romanya'],
    ['Ters Şınav (Inverted Row)', 'sirt', 'ekipmansiz', 2, 'ters-sinav'], ['Bant Çekme (Band Row)', 'sirt', 'direncbandi', 1, 'bant-cekme'],
    ['Superman (Yüzüstü Uzanma)', 'sirt', 'ekipmansiz', 1, 'superman'], ['Köprü (Glute Bridge)', 'kalca', 'ekipmansiz', 2, 'kopru'],
    ['Tek Bacak Köprü', 'kalca', 'ekipmansiz', 2, 'tek-bacak-kopru'], ['Bant Yana Açma', 'omuz', 'direncbandi', 2, 'bant-yana-acma'],
    ['Yüzücü (Y-T-W Kaldırış)', 'sirt', 'ekipmansiz', 1, 'yuzucu']
  ].map(function (x) {
    return { ad: x[0], alt: KAS[x[1]] + ' · ' + SEVIYE[x[3]] + ' · ' + EKIPMAN[x[2]], href: 'egzersiz-detay-v1.html?slug=' + x[4] };
  });
  var PROGRAM = [
    ['8 Haftalık Güç Temeli', 'guc', 8, 2, '8-hafta-guc-temeli'], ['Evde HIIT', 'kilo', 4, 2, 'evde-hiit-4-hafta'],
    ['Yeni Başlayan 4 Hafta', 'guc', 4, 1, 'yeni-baslayan-4-hafta'], ['Mobilite & Esneklik', 'mobilite', 4, 1, 'mobilite-esneklik-4-hafta'],
    ['Düşük Tempo Kondisyon', 'dayaniklilik', 8, 1, 'dusuk-tempo-kondisyon-8-hafta'], ['Dik Duruş Programı', 'mobilite', 12, 2, 'dik-durus-12-hafta'],
    ['Yağ Yakım Devresi', 'kilo', 8, 2, 'yag-yakim-devresi-8-hafta'], ['Koşuya Hazırlık 12 Hafta', 'dayaniklilik', 12, 3, 'kosuya-hazirlik-12-hafta'],
    ['İleri Güç & Hacim', 'guc', 12, 3, 'ileri-guc-hacim-12-hafta']
  ].map(function (x) {
    return { ad: x[0], alt: HEDEF[x[1]] + ' · ' + x[2] + ' hafta · ' + SEVIYE[x[3]], href: 'program-detay-v1.html?slug=' + x[4] };
  });
  var CHALLENGE = [
    { ad: '30 Günde Hareket Alışkanlığı', alt: 'Dada challenge’ı · 30 gün', href: 'challenge-v1.html' }
  ];

  var GRUPLAR = [
    { key: 'egzersiz', ad: 'Egzersiz', ikon: 'fa-solid fa-dumbbell', veri: EGZERSIZ, tumu: 'Tüm egzersizler', href: 'egzersiz-kutuphane-v1.html' },
    { key: 'program', ad: 'Program', ikon: 'fa-solid fa-clipboard-list', veri: PROGRAM, tumu: 'Tüm programlar', href: 'program-liste-v1.html' },
    { key: 'challenge', ad: 'Challenge', ikon: 'fa-solid fa-trophy', veri: CHALLENGE, tumu: 'Challenge sayfası', href: 'challenge-merkezi-v1.html' },
    { key: 'antrenor', ad: 'Antrenör', ikon: 'fa-solid fa-user-tie', veri: [], tumu: 'Antrenörler sayfası', href: 'antrenorler-v1.html',
      bos: 'Antrenör listesi yakında dolacak.' },
    { key: 'salon', ad: 'Salon', ikon: 'fa-solid fa-location-dot', veri: [], tumu: 'Salonlar sayfası', href: 'salonlar-v1.html',
      bos: 'Salon rehberi dolunca burada aranır.' }
  ];
  GRUPLAR.forEach(function (g) { g.veri.forEach(function (v) { v.anahtar = sade(v.ad + ' ' + v.alt); }); });
  var EN_COK = 4;

  function araBas(q) {
    var govde = d.getElementById('fitAraGovde');
    if (!govde) return;
    var s = sade(q), toplam = 0;
    var kolonlar = GRUPLAR.map(function (g) {
      var bas = '<h3><i class="' + g.ikon + '" aria-hidden="true"></i> ' + g.ad;
      var ic = '';
      if (!s) {
        bas += '</h3>';
        ic = g.href ? '<a class="ara-tumu" href="' + g.href + '">' + g.tumu + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>'
                    : '<p class="ara-yok">' + g.bos + '</p>';
      } else {
        var bulunan = g.veri.filter(function (v) { return v.anahtar.indexOf(s) > -1; });
        toplam += bulunan.length;
        bas += (bulunan.length ? '<span class="say">' + bulunan.length + '</span>' : '') + '</h3>';
        if (bulunan.length) {
          ic = bulunan.slice(0, EN_COK).map(function (v) {
            return '<a class="ara-sonuc" href="' + v.href + '"><b>' + kacis(v.ad) + '</b><small>' + kacis(v.alt) + '</small></a>';
          }).join('');
          if (bulunan.length > EN_COK && g.href) {
            ic += '<a class="ara-tumu" href="' + g.href + '">' + (bulunan.length - EN_COK) + ' sonuç daha <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>';
          }
        } else {
          ic = '<p class="ara-yok">' + (g.veri.length ? 'Bu grupta eşleşme yok.' : g.bos) + '</p>';
        }
      }
      return '<section class="ara-grup" data-ara-grup="' + g.key + '">' + bas + ic + '</section>';
    }).join('');

    if (s && !toplam) {
      /* Boş durum: ikon, kısa cümle, tek eylem (kabuğun .lib-empty'si). */
      govde.innerHTML =
        '<div class="lib-empty show"><div class="ico"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></div>' +
        '<h3>“' + kacis(q) + '” için sonuç bulamadık</h3>' +
        '<p>Hareket adı, kas grubu ya da program adıyla yeniden dene.</p>' +
        '<button class="btn btn-fit" type="button" data-ara-temizle><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Aramayı temizle</button></div>';
      return;
    }
    govde.innerHTML =
      '<p class="ara-ipucu">' + (s ? '<b>' + toplam + '</b> sonuç · beş grupta' : 'Beş grupta ararız: egzersiz, program, challenge, antrenör, salon.') + '</p>' +
      '<div class="ara-gruplar">' + kolonlar + '</div>';
  }

  function aramaKur() {
    /* 2026-12-15 · arama ayrı sayfada (fit-arama.html, Gastro /ara kalıbı). Sayfa içi panel yok;
       eski demo bağlantısı (?ara=…) arama sayfasına taşınır ki kırık kalmasın. */
    var q = qs('ara');
    if (q !== null && !/fit-arama\.html$/.test(location.pathname)) {
      location.replace('fit-arama.html' + (q && q !== '1' ? '?q=' + encodeURIComponent(q) : ''));
    }
  }

  /* ==================================================================
     3 · PRO KAPISI — [data-pro-gate] taşıyan her şey #proGate'i açar
     ------------------------------------------------------------------
     Kapının markup'ı kabukta (fit-shell.js · LGGATE_HTML) hep vardı ama
     bağı yalnız ana sayfanın kendi <script>'indeydi. Bağ buraya alındı:
     kilitli kart hangi sayfada olursa olsun aynı kapıyı açar.
     ================================================================== */
  function proKapiKur() {
    var kapi = d.getElementById('proGate'), perde = d.getElementById('pgOverlay');
    if (!kapi || !perde || kapi.getAttribute('data-ortak-bagli')) return;
    kapi.setAttribute('data-ortak-bagli', '1');
    var bas0 = (d.getElementById('pgTitle') || {}).textContent, ack0 = (d.getElementById('pgDesc') || {}).textContent;
    var donus = null;
    function ac(baslik, aciklama) {
      d.getElementById('pgTitle').textContent = baslik || bas0;
      d.getElementById('pgDesc').textContent = aciklama || ack0;
      if (kapi.classList.contains('show')) return;
      donus = d.activeElement;
      kapi.classList.add('show'); perde.classList.add('show');
      d.documentElement.style.overflow = 'hidden';
      var k = d.getElementById('pgClose'); if (k) k.focus();
    }
    function kapat() {
      if (!kapi.classList.contains('show')) return;
      kapi.classList.remove('show'); perde.classList.remove('show');
      d.documentElement.style.overflow = '';
      if (donus && donus.focus) donus.focus();
    }
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-pro-gate]');
      if (t) {
        if (d.body.classList.contains('is-pro')) return;   /* Pro kullanıcıda kilit yok */
        e.preventDefault();
        ac(t.getAttribute('data-pro-title'), t.getAttribute('data-pro-desc'));
        return;
      }
      if (e.target.closest('#pgClose') || e.target === perde) kapat();
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') kapat(); });
    if (location.search.indexOf('pg=1') > -1) ac();
  }

  /* ==================================================================
     4 · KAS HARİTASI — Anatomi sayfasının gövde figürü
     ------------------------------------------------------------------
     <div class="kas-harita" data-kas-harita data-model="kadin|erkek"
          data-kaslar="quadriceps:3,gogus:1"></div>
     Figür dosyaları Anatomi'ninkilerle AYNI (assets/svg/govde-*.svg);
     yeni çizim yok. Yoğunluk 1–3 → .y1 .y2 .y3.
     ================================================================== */
  function kasHaritaKur() {
    [].forEach.call(d.querySelectorAll('[data-kas-harita]'), function (el) {
      if (el.getAttribute('data-kuruldu') || el.closest('[hidden]')) return;
      el.setAttribute('data-kuruldu', '1');
      var model = el.getAttribute('data-model') === 'erkek' ? 'erkek' : 'kadin';
      var yogun = {};
      (el.getAttribute('data-kaslar') || '').split(',').forEach(function (p) {
        var a = p.split(':'); if (a[0]) yogun[a[0].trim()] = Math.max(1, Math.min(3, parseInt(a[1], 10) || 1));
      });
      var yonler = (el.getAttribute('data-yon') || 'on,arka').split(',');
      if (yonler.length === 1) el.classList.add('tek');
      yonler.forEach(function (yon) {
        var fig = d.createElement('figure');
        fig.innerHTML = '<figcaption>' + (yon === 'arka' ? 'Arka' : 'Ön') + '</figcaption>';
        el.appendChild(fig);
        /* Revize 35b · kural: gövde haritası ağ isteğine bağlı değil — gömülü harita (anatomi-govde.js) varsa o, yoksa
           önce dosya istenir, olmazsa gömülü harita dosyası yüklenip ondan çizilir (file:// açılışta da boyalı görünür). */
        function gomuluAl() {
          var k = model + '-' + yon;
          if (kok.FIT_GOVDE && kok.FIT_GOVDE[k]) return Promise.resolve(kok.FIT_GOVDE[k]);
          return new Promise(function (ok, red) {
            var sc = d.querySelector('script[data-govde]');
            if (!sc) { sc = d.createElement('script'); sc.src = KOK_JS + 'anatomi-govde.js'; sc.setAttribute('data-govde', '1'); d.head.appendChild(sc); }
            sc.addEventListener('load', function () { kok.FIT_GOVDE && kok.FIT_GOVDE[k] ? ok(kok.FIT_GOVDE[k]) : red(); });
            sc.addEventListener('error', red);
            if (kok.FIT_GOVDE && kok.FIT_GOVDE[k]) ok(kok.FIT_GOVDE[k]);
          });
        }
        (kok.FIT_GOVDE ? gomuluAl() : fetch(KOK_SVG + 'govde-' + model + '-' + yon + '.svg').then(function (r) {
          if (!r.ok) throw new Error(r.status); return r.text();
        }).catch(gomuluAl)).then(function (svg) {
          var kap = d.createElement('div');
          kap.innerHTML = svg.replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '');
          var s = kap.querySelector('svg'); if (!s) return;
          s.removeAttribute('aria-labelledby'); s.setAttribute('aria-hidden', 'true');
          [].forEach.call(s.querySelectorAll('title,desc'), function (t) { t.remove(); });
          [].forEach.call(s.querySelectorAll('.an-bolge'), function (b) {
            b.removeAttribute('tabindex'); b.removeAttribute('role'); b.removeAttribute('aria-pressed');
            var y = yogun[b.getAttribute('data-kas')]; if (y) b.classList.add('y' + y);
          });
          fig.insertBefore(s, fig.firstChild);
        }).catch(function () {
          /* Sayfa diskten (file://) açıldıysa tarayıcı fetch'e izin vermez —
             Anatomi sayfasının da aynı kısıtı var. Figürün kendisi (boyasız)
             yine görünsün; boyama sunucudan açılınca çalışır. */
          var kok = KOK_JS.replace(/assets\/js\/$/, '');
          fig.insertAdjacentHTML('afterbegin',
            '<img class="kas-yedek" alt="' + (yon === 'arka' ? 'Arka' : 'Ön') + ' gövde figürü" src="' + kok +
            '../fit-ortak/img/anatomi/govde-' + model + '-' + yon + '.png">');
          if (!el.querySelector('.kas-yedek-not')) el.insertAdjacentHTML('beforeend',
            '<p class="ara-yok kas-yedek-not">Kas boyaması, sayfa bir sunucudan açıldığında görünür; dosyadan açınca tarayıcı izin vermez.</p>');
        });
      });
    });
  }

  /* ==================================================================
     5 · PRO DURUMU — body.is-pro
     ------------------------------------------------------------------
     Kabuk (fit-shell.js) ?pro=1'i dm_user'a yazar ve sınıfı basar; kanon
     ekranlarının gömülü betiği Pro'yu bilmez. Sınıf burada da basılır ki
     "Pro kullanıcıda Pro'ya Geç gizli" kuralı iki ailede aynı çalışsın.
     ================================================================== */
  function proDurum() {
    try {
      var u = JSON.parse(localStorage.getItem('dm_user') || 'null');
      var q = location.search;
      if (q.indexOf('pro=1') > -1) { u = u || { auth: true, roles: ['kullanici'], verified: false, level: 0 }; u.auth = true; u.pro = true; localStorage.setItem('dm_user', JSON.stringify(u)); d.body.classList.add('is-auth'); }
      else if (q.indexOf('pro=0') > -1 && u) { u.pro = false; localStorage.setItem('dm_user', JSON.stringify(u)); }
      d.body.classList.toggle('is-pro', !!(u && u.auth && u.pro));
    } catch (e) {}
  }

  /* ================================================================== */
  /* ==================================================================
     6 · DURUM ŞERİDİ + SEÇİM KAROLARI (Tur 2–6)
     ------------------------------------------------------------------
     Brif her ekranın durumlarını ayrı ister. `.durum-serit` içindeki
     sekme, en yakın [data-durum-kap] içinde `data-d` taşıyan parçaları
     açar/kapatır (`data-d="a b"` → a ya da b durumunda görünür).
     ?durum=x aynı durumu adresten açar. Yalnız tasarım incelemesi içindir.
     `.karolar[data-secim="tek|cok"]` karolarında seçim tutulur.
     ================================================================== */
  function durumKur() {
    [].forEach.call(d.querySelectorAll('.durum-serit'), function (serit) {
      var kap = serit.closest('[data-durum-kap]') || d;
      var sekmeler = [].slice.call(serit.querySelectorAll('[data-durum]'));
      function ac(ad) {
        sekmeler.forEach(function (t) { t.setAttribute('aria-selected', t.getAttribute('data-durum') === ad ? 'true' : 'false'); });
        [].forEach.call(kap.querySelectorAll('[data-d]'), function (el) {
          if (((el.parentElement && el.parentElement.closest('[data-durum-kap]')) || d) !== kap) return;   /* iç içe kap: parça, en yakın ÜST kabın şeridine bağlıdır */
          el.hidden = (' ' + el.getAttribute('data-d') + ' ').indexOf(' ' + ad + ' ') < 0;
        });
        kasHaritaKur();
      }
      sekmeler.forEach(function (t) { t.addEventListener('click', function () { ac(t.getAttribute('data-durum')); }); });
      /* ?durum=a,b → virgülle birden çok şerit aynı anda açılır (iç içe durumlar) */
      var qq = (qs('durum') || '').split(','), ilk = sekmeler[0] && sekmeler[0].getAttribute('data-durum');
      var q = qq.filter(function (x) { return sekmeler.some(function (t) { return t.getAttribute('data-durum') === x; }); })[0];
      var DEMO = { 'r7-yok': 'r7-ozet', 'r8-yok': 'r8-kurulu', 'r2-kapali': 'r2-normal', 'r10-hedefyok': 'r10-hedef', 'r4-notkapali': 'r4-not', 'r4-kapali': 'r4-acik', 'r9-yok': 'r9-kurulu', 'yok': /challenge-v1/.test(d.body.getAttribute('data-fit-page') || '') ? 'bekliyor' : 'var' }, dv = null;
      try { if (kok.localStorage.getItem('dm_fit_demo_v1') === '1' && DEMO[ilk] && sekmeler.some(function (t) { return t.getAttribute('data-durum') === DEMO[ilk]; })) dv = DEMO[ilk]; } catch (e) {}
      ac(q || dv || ilk);
    });
    d.addEventListener('click', function (e) {
      var k = e.target.closest('.karolar[data-secim] .karo'); if (!k) return;
      var g = k.closest('.karolar');
      if (g.getAttribute('data-secim') === 'cok') k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      else [].forEach.call(g.querySelectorAll('.karo'), function (x) { x.setAttribute('aria-pressed', x === k ? 'true' : 'false'); });
    });
    /* [data-ac="#id"] → hedefi gösterir (sayfa içi panel); [data-kapat] en yakın paneli gizler */
    d.addEventListener('click', function (e) {
      var a = e.target.closest('[data-ac]');
      if (a) { var h = d.querySelector(a.getAttribute('data-ac')); if (h) { e.preventDefault(); h.hidden = false; h.scrollIntoView({ block: 'nearest' }); var o = h.querySelector('h3,h4,button,input,select'); if (o) { o.setAttribute('tabindex', '-1'); o.focus({ preventScroll: true }); } } return; }
      var k = e.target.closest('[data-kapat]');
      if (k) { var p = k.closest('[data-panel]'); if (p) { e.preventDefault(); p.hidden = true; } }
    });
  }

  /* ==================================================================
     6 · BANNER → GÖVDE DİKİŞİ (2026-12-15 · tek kaynak)
     ------------------------------------------------------------------
     Koyu hero'nun altındaki beyaz gövde, üst köşeleri radyüslü olarak
     hero'nun üstüne 22px biner (etkinlikler-v1 referansı · biçim
     fit-shell.css → .fit-seam / .fit-seam.is-onbanner).
     Önceden bu karar fit-shell.js'te YÜKLEMEDE BİR KEZ veriliyordu:
     o anda hero'nun altındaki bölüm henüz gizliyse dikiş yanlış bölüme
     düşüyordu (ölçüldü: challenge-merkezi → 3. bölüm, program-detay →
     sonradan gizlenen bölüm; ana sayfada zamanlamaya göre düz). Ayrıca
     fit-shell.js yüklemeyen kanon ekranları (fit-arama, fit-giris) hiç
     dikiş almıyordu. Artık her sayfada burada kurulur ve yerleşim
     değiştikçe (görünür olan bölüm, pencere genişliği) yeniden hesaplanır.
     Eleme ölçütleri eskisiyle aynı: gizli / sıfır alanlı blok atlanır,
     yapışkan ray komşuluğu keser, saydam tam-en sarmalayıcının içine
     inilir. Ek: hero'nun dibinde duran dar yüzen kart şeridi
     (.wrap.fit-band-panel) gövdenin başına alınır ki gövde hero'ya binsin.
     ================================================================== */
  var DIKIS_BAN = '.lib-top,.cp-top,.kp-top,.ol-top,.ed-top,.fs-top,.pd-hero,.chl-hero,.df-top,.au-top,.ke-top,.arama-hero,.giris-hero';
  function dikisHedef() {
    var main = d.querySelector('main.page-main') || d.querySelector('main');
    if (!main) return null;
    /* hero main'in doğrudan çocuğu olmayabilir (fit-antrenor-ol: saydam .zebra içinde) →
       hero'dan sonra gelenler = kendi kardeşleri, sonra her atasının sonraki kardeşleri */
    var ban = null, kids = [].slice.call(main.children);
    for (var i = 0; i < kids.length && !ban; i++) {
      if (kids[i].matches && kids[i].matches(DIKIS_BAN)) ban = kids[i];
      else if (kids[i].getClientRects().length && kids[i].getBoundingClientRect().top < 300) ban = kids[i].querySelector(':scope > ' + DIKIS_BAN.split(',').join(', :scope > '));
    }
    if (!ban) return null;
    var kuyruk = [];
    for (var x = ban; x && x !== main; x = x.parentElement) { for (var n = x.nextElementSibling; n; n = n.nextElementSibling) kuyruk.push(n); }
    var esik = main.clientWidth * 0.94, komsu = true, serit = null;
    while (kuyruk.length) {
      var el = kuyruk.shift(), kutu = el.getBoundingClientRect();
      if (el.getClientRects().length === 0 || kutu.width < 1 || kutu.height < 1) continue;
      var cs = getComputedStyle(el);
      if (cs.position === 'absolute' || cs.position === 'fixed') continue;
      if (cs.position === 'sticky') { komsu = false; continue; }
      /* hero'nun dibindeki yüzen kart şeridi (dar ekranda tam-en olur) komşuluğu kesmez; gövdenin başına alınır */
      if (komsu && !serit && el.classList.contains('fit-band-panel')) { serit = el; continue; }
      if (kutu.width < esik) { komsu = false; continue; }
      var bg = cs.backgroundColor;
      if (!bg || bg === 'transparent' || /^rgba\([^)]*,\s*0\)$/.test(bg)) {
        kuyruk = [].slice.call(el.children).concat(kuyruk); komsu = false; continue;
      }
      return { main: main, el: el, komsu: komsu, serit: serit };
    }
    return { main: main, el: null };
  }
  function dikisKur() {
    var h = dikisHedef();
    if (!h) return;
    if (h.serit && h.el && h.komsu) { h.el.insertBefore(h.serit, h.el.firstChild); }
    [].forEach.call(h.main.querySelectorAll('.fit-seam'), function (x) {
      if (x !== h.el) x.classList.remove('fit-seam', 'is-onbanner');
    });
    if (!h.el) return;
    /* yalnız değişirse yaz: aynı değeri yazmak da değişiklik kaydı üretir → gözlemci döngüsü */
    if (!h.el.classList.contains('fit-seam')) h.el.classList.add('fit-seam');
    if (h.el.classList.contains('is-onbanner') !== !!h.komsu) h.el.classList.toggle('is-onbanner', !!h.komsu);
  }
  function dikisIzle() {
    dikisKur();
    var zaman = null;
    function tekrar() { clearTimeout(zaman); zaman = setTimeout(dikisKur, 120); }
    kok.addEventListener('load', tekrar);
    kok.addEventListener('resize', tekrar);
    var main = d.querySelector('main.page-main') || d.querySelector('main');
    if (main && kok.MutationObserver) {
      /* gizli bölüm açılınca / kapanınca (hidden · class · style) yeniden karar */
      /* oturum durumu (body.is-auth) hero ile gövde arasındaki "Bugün" şeridini açıp kapatır */
      new MutationObserver(tekrar).observe(d.body, { attributes: true, attributeFilter: ['class'] });
      new MutationObserver(function (l) {
        for (var i = 0; i < l.length; i++) {
          var r = l[i];
          if (r.type === 'attributes' && r.attributeName === 'class' && (r.oldValue || '').replace(/\s*\b(fit-seam|is-onbanner)\b/g, '') === String(r.target.className).replace(/\s*\b(fit-seam|is-onbanner)\b/g, '')) continue;   /* yalnız dikiş sınıfı değişti */
          tekrar(); return;
        }
      }).observe(main, { attributes: true, attributeOldValue: true, attributeFilter: ['hidden', 'class', 'style'], subtree: true, childList: true });
    }
  }

  /* Kelime markası — kabuğun header'ındaki <svg>'nin kopyası (tek kaynak). */
  function kelimeMarka() {
    var m = d.querySelector('.fit-word-mark');
    return m ? m.outerHTML.replace(/<title>.*?<\/title>/, '') : '<b>dadafit</b>';
  }
  kok.FIT_ORTAK = { kelimeMarka: kelimeMarka, seriHalka: seriHalka, olcum: olcum, yenile: seriPuanBas, kasHarita: kasHaritaKur, sayi: sayi };

  function kur() {
    proDurum(); aramaKur(); proKapiKur(); durumKur(); kasHaritaKur(); seriPuanBas(); dikisIzle();
    [].forEach.call(d.querySelectorAll('[data-kelime-marka]'), function (el) { if (!el.firstChild) el.innerHTML = kelimeMarka(); });
    /* kanıt tipi ve akış tepkisi: tek seçim / aç-kapa */
    d.addEventListener('click', function (e) {
      var k = e.target.closest('.kanit-tip'); if (k) { [].forEach.call(k.parentNode.querySelectorAll('.kanit-tip'), function (x) { x.setAttribute('aria-pressed', x === k ? 'true' : 'false'); }); return; }
      var a = e.target.closest('.ag-dugme[aria-pressed]'); if (a) a.setAttribute('aria-pressed', a.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
    /* FIT_ROZET sonradan yüklenir (kabuk DOMContentLoaded'da çağırır);
       kanon ekranında hiç yoksa burada çağrılır. Hazır olunca yeniden bas. */
    if (!kok.FIT_ROZET && !d.querySelector('script[src*="fit-rozet.js"]')) {
      var sc = d.createElement('script'); sc.src = KOK_JS + 'fit-rozet.js'; sc.defer = true;
      sc.onload = seriPuanBas; d.body.appendChild(sc);
    }
    var deneme = 0, bekle = setInterval(function () {
      if (kok.FIT_ROZET) { clearInterval(bekle); seriPuanBas(); try { kok.FIT_ROZET.dinle(seriPuanBas); } catch (e) {} }
      else if (++deneme > 40) clearInterval(bekle);
    }, 150);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', kur); else kur();
})(window);
/* ==== REVİZE 2 BAŞ ==== */
/* =====================================================================
   ARAYÜZ REVİZE BRİFİ 2 — ortak davranışlar (R1–R10).
   Hepsi tasarım prototipidir: yanıtlar, bildirimler ve veriler örnektir;
   sunucuya hiçbir şey gitmez.
   ===================================================================== */
(function (kok) {
  'use strict';
  var d = kok.document;
  /* Adres, betik yüklenirken okunur: kabuk sonradan ?auth=… parametrelerini adresten temizliyor. */
  var ARA = kok.location.search;
  function qs(ad) { var m = new RegExp('[?&]' + ad + '=([^&#]*)').exec(ARA); return m ? decodeURIComponent(m[1]) : ''; }
  function hepsi(sec, kap) { return [].slice.call((kap || d).querySelectorAll(sec)); }
  function ik(ad) { return '<i class="fa-solid fa-' + ad + '" aria-hidden="true"></i>'; }
  function kacis(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* 1 · [data-durum-git="x"] → en yakın durum şeridinde x sekmesini açar (akış tıklanarak ilerler) */
  function durumGit(el, ad) {
    var kap = el.closest('[data-durum-kap]');
    while (kap) {
      var t = hepsi('.durum-serit [data-durum="' + ad + '"]', kap).filter(function (x) { return x.closest('[data-durum-kap]') === kap; })[0];
      if (t) { t.click(); return true; }
      kap = kap.parentElement && kap.parentElement.closest('[data-durum-kap]');
    }
    var g = d.querySelector('.durum-serit [data-durum="' + ad + '"]');   /* gövdeye taşınmış panelden çağrı */
    if (g) { g.click(); return true; }
    return false;
  }
  /* 2 · [data-onay-kosul="#kutu"] → onay kutusu işaretlenmeden etkinleşmeyen düğme */
  function kosulKur() {
    hepsi('[data-onay-kosul]').forEach(function (b) {
      var k = d.querySelector(b.getAttribute('data-onay-kosul')); if (!k) return;
      function yaz() { b.disabled = !k.checked; b.setAttribute('aria-disabled', k.checked ? 'false' : 'true'); }
      k.addEventListener('change', yaz); yaz();
    });
  }
  /* 3 · Hareket molası kurulum önizlemesi (R9) */
  function molaKur() {
    hepsi('[data-mola-kur]').forEach(function (kap) {
      var cikti = kap.querySelector('[data-mola-onizleme]'); if (!cikti) return;
      function secili(ad) { var g = kap.querySelector('[data-mola="' + ad + '"]'); return g ? hepsi('.karo[aria-pressed="true"]', g).map(function (k) { return k.getAttribute('data-v') || k.textContent.trim(); }) : []; }
      function saat(dk) { var s = Math.floor(dk / 60), m = Math.round(dk % 60 / 30) * 30; if (m === 60) { s++; m = 0; } return (s < 10 ? '0' : '') + s + ':' + (m ? '30' : '00'); }
      function yaz() {
        var gun = secili('gun'), n = +(secili('adet')[0] || 3);
        var b = kap.querySelector('[data-mola-bas]'), s = kap.querySelector('[data-mola-son]');
        var bas = b ? +b.value.split(':')[0] * 60 + +b.value.split(':')[1] : 540, son = s ? +s.value.split(':')[0] * 60 + +s.value.split(':')[1] : 1080;
        if (!gun.length || son <= bas) { cikti.textContent = 'Önizleme için en az bir gün ve geçerli bir saat aralığı seç.'; return; }
        var ar = (son - bas) / (n + 1), saatler = [];
        for (var i = 1; i <= n; i++) saatler.push(saat(bas + ar * i));
        var hafta = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'], ici = gun.length === 5 && hafta.every(function (g) { return gun.indexOf(g) > -1; });
        var gunAd = gun.length === 7 ? 'Her gün' : ici ? 'Hafta içi' : gun.join(', ');
        var liste = saatler.length > 1 ? saatler.slice(0, -1).join(', ') + ' ve ' + saatler[saatler.length - 1] : saatler[0];
        var son2 = +liste.slice(-2, -1) ; var ek = /00$/.test(liste) ? "'da" : "'da";
        cikti.textContent = gunAd + ' ' + liste + ek + ' hatırlatacağız.';
      }
      kap.addEventListener('click', function (e) { if (e.target.closest('.karo')) setTimeout(yaz, 0); });
      kap.addEventListener('change', yaz); yaz();
    });
  }
  /* 4 · Etkinlik takvimi süzgeci + tek hedef (R10) */
  function takvimKur() {
    hepsi('[data-takvim]').forEach(function (kap) {
      var sec = hepsi('select[data-suz]', kap), bos = kap.querySelector('[data-takvim-bos]');
      function suz() {
        var kosul = {}; sec.forEach(function (s) { kosul[s.getAttribute('data-suz')] = s.value; });
        var gorunen = 0;
        hepsi('.etkinlik-kart', kap).forEach(function (k) {
          var uy = Object.keys(kosul).every(function (a) { var v = kosul[a]; if (!v) return true; return (' ' + (k.getAttribute('data-' + a) || '') + ' ').indexOf(' ' + v + ' ') > -1; });
          k.hidden = !uy; if (uy) gorunen++;
        });
        hepsi('.ay-grup', kap).forEach(function (g) { g.hidden = !hepsi('.etkinlik-kart', g).some(function (k) { return !k.hidden; }); });
        if (bos) bos.hidden = gorunen > 0;
      }
      sec.forEach(function (s) { s.addEventListener('change', suz); });
      hepsi('[data-suz-temizle]', kap).forEach(function (b) { b.addEventListener('click', function () { sec.forEach(function (s) { s.value = ''; }); suz(); }); });
      suz();
    });
    d.addEventListener('click', function (e) {
      /* yalnız etkinlik "Hedefim yap" düğmeleri: program kartları da data-hedef (program amacı) taşır; onlara dokunulmaz */
      var h = e.target.closest('button[data-hedef]'); if (!h) return;
      e.preventDefault(); e.stopPropagation();
      var ad = h.getAttribute('data-hedef'), ac = h.getAttribute('aria-pressed') !== 'true';
      hepsi('button[data-hedef]').forEach(function (x) {
        var benim = x.getAttribute('data-hedef') === ad && ac;
        x.setAttribute('aria-pressed', benim ? 'true' : 'false');
        x.innerHTML = benim ? ik('check') + ' Hedefin' : ik('bullseye') + ' Hedefim yap';
        var k = x.closest('.etkinlik-kart'); if (k) k.classList.toggle('hedef', benim);
      });
    }, true);
  }
  /* 5 · Küçük etkileşimler: geri bildirim, katılımcı şeridi, tepki, check-in, oynat/duraklat */
  function ufakKur() {
    d.addEventListener('click', function (e) {
      var g = e.target.closest('[data-durum-git]');
      if (g) { e.preventDefault(); durumGit(g, g.getAttribute('data-durum-git')); }
      var gb = e.target.closest('.geri-bildirim .simge-dugme');
      if (gb) hepsi('.simge-dugme', gb.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === gb && gb.getAttribute('aria-pressed') !== 'true' ? 'true' : 'false'); });
      var dr = e.target.closest('.ks-daralt');
      if (dr) { var s = dr.closest('.katilim-serit'), dar = s.classList.toggle('dar'); dr.setAttribute('aria-expanded', dar ? 'false' : 'true'); dr.setAttribute('aria-label', dar ? 'Şeridi genişlet' : 'Şeridi daralt'); }
      var tp = e.target.closest('[data-tepki]');
      if (tp) {
        var kap = tp.closest('[data-tepki-kap]') || tp.parentNode.parentNode, b = kap.querySelector('.tepki-balon');
        if (b) { b.innerHTML = tp.innerHTML + ' gönderildi'; b.hidden = false; clearTimeout(b._t); b._t = setTimeout(function () { b.hidden = true; }, 2000); }
      }
      var ck = e.target.closest('[data-checkin-kaydet]');
      if (ck) {
        var p = ck.closest('[data-checkin]'), y = hepsi('.karo[aria-pressed="true"]', p).map(function (k) { return k.getAttribute('data-v'); });
        var sev = (y.indexOf('az') > -1 || y.indexOf('yorgun') > -1) ? 'r2-hafif' : (y.indexOf('iyi') > -1 && y.indexOf('dinc') > -1) ? 'r2-guclu' : 'r2-normal';
        if (y.length < 2) return;
        durumGit(ck, sev); p.hidden = true;
      }
      var gz = e.target.closest('[data-gizle]');
      if (gz) { var h = gz.closest(gz.getAttribute('data-gizle')); if (h) h.hidden = true; }
    });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      hepsi('.yan-panel[data-panel]').forEach(function (p) { if (!p.hidden && !p.hasAttribute('data-d')) p.hidden = true; });
      if (kok.FIT_MENTOR) kok.FIT_MENTOR.kapat();
    });
  }

  /* 6 · DADA MENTOR ASİSTANI (R3) — ortak kabuk bileşeni */
  var SAYFA = (d.body.getAttribute('data-fit-page') || kok.location.pathname.split('/').pop().replace('.html', '') || '');
  var ONERI = {
    'dadafit-hub-v1': ['Bugün ne yapayım?', '15 dakikam var', 'Evde ekipmansız ne yapabilirim?'],
    'egzersiz-detay-v1': ['Bu hareketin kolay hali?', 'Hangi kası çalıştırır?', 'Kaç set yapmalıyım?'],
    'antrenman-ozeti-v1': ['Yarın ne yapmalıyım?', 'Bugünkü seansı yorumla', 'Dinlenme gününde ne yapılır?'],
    'program-detay-v1': ['Bu program bana uygun mu?', 'Haftada kaç gün gerekir?', 'Bir günü kaçırırsam ne olur?']
  };
  var GENEL = ['Bugün ne yapayım?', '15 dakikam var', 'Yeni başlıyorum, nereden başlamalıyım?'];
  var mentor = { el: null, fab: null, baglam: '', gecmis: [] };
  /* kanon hesap ekranları (kabuk betiği yüklenmez) yalnızca girişliyken görülür */
  function girisli() { return d.body.classList.contains('is-auth') || !kok.FIT_SHELL || /[?&]auth=1/.test(ARA); }
  function mentorKur() {
    if (SAYFA === 'antrenman-ekrani-v1' || d.body.hasAttribute('data-mentor-yok')) return;   /* antrenman ekranında gizli */
    var f = d.createElement('button'); f.type = 'button'; f.className = 'mentor-fab'; f.id = 'mentorFab';
    f.setAttribute('aria-label', 'Dada Mentor’a sor'); f.setAttribute('aria-haspopup', 'dialog'); f.innerHTML = ik('compass') + '<span>Mentör</span>';
    var p = d.createElement('aside'); p.className = 'yan-panel tam mentor-panel'; p.id = 'mentorPanel'; p.hidden = true;
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Dada Mentor · Fit');
    p.innerHTML = '<div class="yp-bas"><h3><span class="mentor-imge">' + ik('compass') + '</span>Dada Mentor · Fit</h3>' +
      '<button class="simge-dugme" type="button" data-mentor="gecmis" aria-label="Konuşma geçmişi">' + ik('clock-rotate-left') + '</button>' +
      '<button class="simge-dugme" type="button" data-mentor="kapat" aria-label="Paneli kapat">' + ik('xmark') + '</button></div>' +
      '<div class="yp-govde" id="mentorGovde" aria-live="polite"></div>' +
      '<div class="yp-alt" id="mentorAlt"><form class="mp-yazi" id="mentorForm"><label class="sr-only" for="mentorGirdi">Mentor’a sor</label>' +
      '<input id="mentorGirdi" type="text" placeholder="Mentor’a sor" autocomplete="off" /><button class="simge-dugme" type="submit" aria-label="Gönder">' + ik('arrow-up') + '</button></form>' +
      '<p class="mp-not">Genel bilgilendirme amaçlıdır, tıbbi tavsiye değildir.</p></div>';
    d.body.appendChild(f); d.body.appendChild(p); mentor.el = p; mentor.fab = f;
    f.addEventListener('click', function () { ac('', 'bos'); });
    p.addEventListener('click', function (e) {
      var m = e.target.closest('[data-mentor]'); if (!m) return;
      var ne = m.getAttribute('data-mentor');
      if (ne === 'kapat') kapat();
      else if (ne === 'gecmis') durum('gecmis');
      else if (ne === 'baglam-kapat') { mentor.baglam = ''; var c = p.querySelector('.mp-baglam'); if (c) c.remove(); }
      else if (ne === 'oneri') sor(m.textContent.trim());
      else if (ne === 'tekrar') sor(mentor.sonSoru || 'Bugün ne yapayım?');
      else if (ne === 'yeni') durum('bos');
      else if (ne === 'ekle') { m.innerHTML = ik('check') + ' Planına eklendi'; m.disabled = true; }
    });
    p.querySelector('#mentorForm').addEventListener('submit', function (e) { e.preventDefault(); var g = p.querySelector('#mentorGirdi'), t = g.value.trim(); if (t) { g.value = ''; sor(t); } });
    d.addEventListener('click', function (e) {
      var a = e.target.closest('[data-mentor-ac]'); if (!a) return;
      e.preventDefault(); ac(a.getAttribute('data-mentor-ac') || '', 'bos');
    });
    var q = qs('durum').split(',').filter(function (x) { return /^r3-/.test(x); })[0];
    if (q && q !== 'r3-kapali') ac(qs('baglam'), q.slice(3));
  }
  function govde() { return mentor.el.querySelector('#mentorGovde'); }
  function baglamHtml() { return mentor.baglam ? '<span class="mp-baglam">' + kacis(mentor.baglam) + '<button type="button" data-mentor="baglam-kapat" aria-label="Bağlamı kaldır">' + ik('xmark') + '</button></span>' : ''; }
  function kartHtml() {
    return '<div class="mini-kart"><span class="mn-gorsel">' + ik('person-walking') + '</span><div class="mn-govde"><b>15 Dakika Tüm Vücut</b><span>Başlangıç · Ekipmansız · 15 dk</span>' +
      '<div class="mn-eylem"><button class="metin-dugme" type="button" data-mentor="ekle">' + ik('plus') + ' Planıma ekle</button><a class="metin-dugme" href="program-detay-v1.html">Aç ' + ik('arrow-right') + '</a></div></div></div>';
  }
  function yanit(soru) {
    var s = soru.toLocaleLowerCase('tr');
    if (/ağr|agri|sızı|acıyor|yaralan|sakat/.test(s)) return 'agri';
    if (/hata/.test(s)) return 'hata';
    if (/ne yapayım|dakikam|ekipmansız|nereden başla|yarın/.test(s)) return 'kartli';
    return 'yanit';
  }
  var METIN = {
    yanit: 'Bu hareket ağırlıklı olarak ön bacak ve kalça kaslarını çalıştırır; karın bölgesi dengeyi sağlar. İlk haftalarda 2–3 set, 8–12 tekrar iyi bir başlangıçtır.',
    kartli: '15 dakikan varsa tüm vücudu çalıştıran kısa bir seans iyi gider. Ekipman gerekmez; ısınmayı atlamadan başlayabilirsin.',
    agri: 'Diz çevresini zorlamadan devam etmek için bugün Goblet Squat’ı atlayabilirsin. Yerine sandalyeye otur-kalk ya da kalça köprüsü deneyebilirsin; ikisi de dizine daha az yük bindirir.'
  };
  function durum(ad, soru) {
    var g = govde(), alt = mentor.el.querySelector('#mentorAlt'); alt.hidden = false;
    var bas = baglamHtml();
    var soruB = '<div class="balon ben">' + kacis(soru || mentor.sonSoru || 'Bugün ne yapayım?') + '</div>';
    if (ad === 'giris' || (!girisli() && ad !== 'kapali')) {
      alt.hidden = true;
      g.innerHTML = '<div class="lib-empty show"><div class="ico">' + ik('lock') + '</div><h3>Mentor’la konuşmak için giriş yap</h3><p>Sorularına antrenman geçmişine göre yanıt verebilmesi için hesabın gerekiyor.</p><a class="btn btn-fit" href="fit-giris.html?return=' + encodeURIComponent(SAYFA + '.html') + '">Giriş Yap</a></div>';
    } else if (ad === 'gecmis') {
      alt.hidden = true;
      g.innerHTML = '<div class="sira" style="justify-content:space-between"><b>Geçmiş konuşmalar</b><span class="ornek-veri">' + ik('flask') + ' Örnek veri</span></div><ul class="mp-gecmis">' +
        ['Yarın ne yapmalıyım?|Dün · Antrenman özeti', 'Bu hareketin kolay hali?|3 gün önce · Goblet Squat', '15 dakikam var|Geçen hafta · Ana sayfa'].map(function (x) { var a = x.split('|'); return '<li><button type="button" data-mentor="oneri"><b>' + a[0] + '</b><span>' + a[1] + '</span></button></li>'; }).join('') +
        '</ul><button class="btn btn-ghost" type="button" data-mentor="yeni">' + ik('plus') + ' Yeni Konuşma</button>';
    } else if (ad === 'yaziyor') {
      g.innerHTML = bas + soruB + '<div class="balon" aria-label="Mentor yazıyor"><span class="yaziyor"><i></i><i></i><i></i></span></div>';
    } else if (ad === 'yanit' || ad === 'kartli') {
      g.innerHTML = bas + soruB + '<div class="balon">' + METIN[ad] + '</div>' + (ad === 'kartli' ? kartHtml() : '');
    } else if (ad === 'agri') {
      g.innerHTML = bas + '<div class="balon ben">' + kacis(soru || 'Dizim ağrıyor') + '</div>' +
        '<div class="hr-note" role="note">' + ik('shield-heart') + '<p><b>Ağrın sürüyorsa bir sağlık uzmanına danış.</b></p></div>' +
        '<div class="balon">' + METIN.agri + '</div><a class="metin-dugme" href="saglik-bilgilendirme-v1.html">' + ik('shield-heart') + ' Sağlık Bilgilendirme</a>';
    } else if (ad === 'hata') {
      g.innerHTML = bas + soruB + '<div class="balon">Yanıt alınamadı. Bağlantını kontrol edip yeniden deneyebilirsin.<div class="sira ust"><button class="btn btn-ghost" type="button" data-mentor="tekrar">' + ik('rotate-right') + ' Tekrar Dene</button></div></div>';
    } else {
      var on = ONERI[SAYFA] || GENEL;
      g.innerHTML = bas + '<p class="mp-karsilama">Merhaba, ben Mentor. Hareketle ilgili ne sormak istersin?</p><div class="mp-oneri">' +
        on.map(function (x) { return '<button class="chip" type="button" data-mentor="oneri">' + x + '</button>'; }).join('') + '</div>';
    }
    mentor.durumAd = ad; g.scrollTop = g.scrollHeight;
  }
  function sor(t) {
    if (!girisli()) { durum('giris'); return; }
    mentor.sonSoru = t; durum('yaziyor', t);
    clearTimeout(mentor.zm); mentor.zm = setTimeout(function () { durum(yanit(t), t); }, 900);
  }
  function ac(baglam, ad) {
    if (!mentor.el) return;
    if (baglam) mentor.baglam = baglam;
    mentor.el.hidden = false; d.body.classList.add('mentor-acik'); mentor.fab.setAttribute('aria-expanded', 'true');
    durum(ad || 'bos');
    var g = mentor.el.querySelector('#mentorGirdi'); if (g && !mentor.el.querySelector('#mentorAlt').hidden && kok.innerWidth > 640) g.focus({ preventScroll: true });
  }
  function kapat() { if (!mentor.el || mentor.el.hidden) return; mentor.el.hidden = true; d.body.classList.remove('mentor-acik'); mentor.fab.setAttribute('aria-expanded', 'false'); clearTimeout(mentor.zm); mentor.fab.focus({ preventScroll: true }); }
  kok.FIT_MENTOR = { ac: ac, kapat: kapat, durum: function (ad, baglam) { if (ad === 'kapali') return kapat(); ac(baglam || '', ad); } };

  /* 7 · Yüzen düğmeler imzanın üstüne binmez; mesaj düğmesi varsa Mentor onun üstünde durur */
  function sohbetKur() {
    /* Sağ alttaki antrenör sohbeti düğmesi her sayfada durur. Üyede fit-mesaj.js kendi düğmesini kurar;
       ziyaretçide (ve o betiğin yüklenmediği sayfalarda) aynı yerde, ne olduğunu söyleyen küçük bir kutu açar. */
    if (SAYFA === 'antrenman-ekrani-v1' || SAYFA === 'mesajlarim-v1') return;
    setTimeout(function () {
      var m = d.getElementById('msjFab');
      if (m) { if (m.tagName === 'A' && !m.getAttribute('aria-label')) m.setAttribute('aria-label', 'Antrenör sohbeti — henüz antrenörün yok, antrenörlere göz at'); return; }
      var b = d.createElement('button'); b.type = 'button'; b.id = 'msjFab'; b.className = 'msj-fab'; b.setAttribute('aria-label', 'Antrenör sohbeti'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'sohbetKutu'); b.innerHTML = ik('comment-dots');
      /* Revize 32 · Dada Diyet şablonu: sohbet ekranın sağından tam yükseklikte panel olarak açılır, arkası kararır.
         Yapı bütün Dada sitelerinde ortaktır (şablon: docs/sohbet-paneli.html); renk markanınkidir. */
      var uye = d.body.classList.contains('is-auth');
      var ov = d.createElement('div'); ov.className = 'sohbet-ov'; ov.hidden = true;
      var k = d.createElement('aside'); k.className = 'sohbet-panel'; k.id = 'sohbetKutu'; k.hidden = true; k.setAttribute('role', 'dialog'); k.setAttribute('aria-modal', 'true'); k.setAttribute('aria-labelledby', 'sohbetBaslik');
      k.innerHTML = '<div class="sp-ust"><div><h2 id="sohbetBaslik">Antrenör sohbeti</h2><p>' + (uye ? 'Antrenörünle yazışmaların burada.' : 'Görüşmeye başlamak için giriş yap.') + '</p></div>' +
        '<a class="sp-ik" href="mesajlarim-v1.html" target="_blank" rel="noopener" aria-label="Sohbeti ayrı pencerede aç" title="Ayrı pencerede aç">' + ik('arrow-up-right-from-square') + '</a>' +
        '<button type="button" class="sp-ik" data-sp-kapat aria-label="Kapat" title="Kapat">' + ik('xmark') + '</button></div>' +
        '<div class="sp-govde"><div class="sp-bos"><span class="sp-bos-ik">' + ik('comment-dots') + '</span>' +
        (uye ? '<h3>Henüz bir antrenörün yok</h3><p>Bir antrenörle çalışmaya başladığında yazışmaların burada açılır; dosya, fotoğraf ve sesli mesaj gönderebilirsin.</p><a class="btn btn-primary" href="mesajlarim-v1.html">' + ik('message') + ' Mesajlarım</a>'
             : '<h3>Antrenörünle yazışmak için giriş yap</h3><p>Görüşmeler seninle doğrulanmış antrenörün arasında geçer. Mesajlarını görmek ve kaldığın yerden devam etmek için giriş yap.</p><a class="btn btn-primary" href="fit-giris.html?return=mesajlarim-v1.html">' + ik('right-to-bracket') + ' Giriş yap</a>') +
        '<a class="sp-link" href="antrenorler-v1.html">Antrenörlere göz at ' + ik('arrow-right') + '</a></div></div>';
      d.body.appendChild(b); d.body.appendChild(ov); d.body.appendChild(k);
      function ac() { ov.hidden = false; k.hidden = false; requestAnimationFrame(function () { ov.classList.add('acik'); k.classList.add('acik'); }); b.setAttribute('aria-expanded', 'true'); d.documentElement.classList.add('sp-kilit'); var f = k.querySelector('[data-sp-kapat]'); if (f) f.focus(); }
      function kapa() { ov.classList.remove('acik'); k.classList.remove('acik'); b.setAttribute('aria-expanded', 'false'); d.documentElement.classList.remove('sp-kilit'); setTimeout(function () { if (!k.classList.contains('acik')) { ov.hidden = true; k.hidden = true; } }, 220); b.focus(); }
      b.addEventListener('click', function () { if (k.hidden) ac(); else kapa(); });
      ov.addEventListener('click', kapa);
      k.querySelector('[data-sp-kapat]').addEventListener('click', kapa);
      d.addEventListener('keydown', function (e) {
        if (k.hidden) return;
        if (e.key === 'Escape') { kapa(); return; }
        if (e.key === 'Tab') { var o = k.querySelectorAll('a[href],button'), a = o[0], z = o[o.length - 1]; if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); } }
      });
    }, 350);
  }
  function yuzenKur() {
    function gorunur(e) { if (!e || e.hidden) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none'; }
    function olc() {
      var H = kok.innerHeight, W = kok.innerWidth;
      var fab = d.getElementById('mentorFab'), msj = d.getElementById('msjFab'), ust = d.querySelector('.to-top');
      /* çerez şeridi açıksa: yan panelin yazı alanı altında kalmasın; Mentör hapı şeridin üstüne çıkar */
      var cerez = d.getElementById('cookieBanner'), pay = 0, solKalk = 0;
      if (cerez && cerez.classList.contains('show') && gorunur(cerez)) { var cr = cerez.getBoundingClientRect();
        if (cr.top < H && (W <= 640 || cr.right > W - 380)) pay = Math.round(H - cr.top);
        if (fab && gorunur(fab)) { fab.style.bottom = ''; var fb = parseFloat(getComputedStyle(fab).bottom) || 22; if (cr.left < 260 && cr.top < H - fb + 4) fab.style.bottom = Math.round(H - cr.top + 12) + 'px'; } }
      else if (fab) fab.style.bottom = '';
      /* BÜTÜNLÜK KURALI (2026-12-11 · Beyar: "Mentör ile sohbet yere düşüyor, bir bütün olmalı"):
         çerez bandı Mentör'ü kaldırıyorsa sohbet ve yukarı düğmesi de AYNI çizgiye kalkar; band kapanınca üçü birlikte iner.
         Önce: Mentör 114px'te, sohbet 22px'te duruyordu (ölçüm @1440; @375 292 ↔ 85). */
      var ortakAlt = fab && fab.style.bottom ? parseFloat(fab.style.bottom) : 0;
      if (msj) msj.style.bottom = ortakAlt ? ortakAlt + 'px' : '';
      if (ust) ust.style.bottom = ortakAlt ? (ortakAlt + (msj && gorunur(msj) ? msj.getBoundingClientRect().height + 12 : 0)) + 'px' : '';
      d.body.style.setProperty('--cerez-pay', pay + 'px');
      /* "Gavia Works" imzası (sağ alt) ve alt bilgi satırı: düğmeler üstüne binmez, kalkar */
      var imza = d.querySelector('.foot-bottom a[href*="gaviaworks"]'), kalk = 0, fbot = d.querySelector('.foot-bottom');
      var enAlt = Math.min.apply(null, [msj, ust].filter(gorunur).map(function (e) { return parseFloat(getComputedStyle(e).bottom) || 22; }).concat([9999]));
      if (imza && enAlt < 9999) { var r = imza.getBoundingClientRect(); if (r.height && r.top < H) kalk = Math.max(0, H - r.top + 10 - enAlt); }
      if (fbot && fab && gorunur(fab)) { var fr = fbot.getBoundingClientRect(), b0 = parseFloat(getComputedStyle(fab).bottom) || 22; if (fr.height && fr.top < H) solKalk = Math.max(0, H - fr.top + 10 - b0); }
/* HİZA KURALI (2026-12-11): alt bilgi sabit ve içeriğin ALTINDA durur; yalnız gerçekten göründüğünde kalkılır ve
         sol (Mentör) ile sağ (sohbet · yukarı) AYNI miktarda kalkar — iki yan hep aynı hizada kalır. */
      var acik = false; if (fbot) { var f2 = fbot.getBoundingClientRect(); if (f2.height && f2.top < H) { var ue = d.elementFromPoint(Math.round(W / 2), Math.min(H - 2, Math.round(f2.top + f2.height / 2))); acik = !!(ue && ue.closest && ue.closest('.footer')); } }
      /* 2026-12-12 · Beyar: sayfa sonunda Mentör ve sohbet yukarı çıkmasın; Dada Diet'teki gibi hep alt kenarda (22px) dursun. Ölçüm: Diet @1280 sayfa sonu msjFab bottom 22px. */
      var ortak = 0;
      d.body.style.setProperty('--imza-kalk', ortak + 'px');
      d.body.style.setProperty('--imza-kalk-sol', ortak + 'px');
    }
    kok.addEventListener('scroll', olc, { passive: true }); kok.addEventListener('resize', olc);
    olc(); setTimeout(olc, 400); setTimeout(olc, 1500); setTimeout(olc, 3500);
    if (kok.MutationObserver) { var mo = new MutationObserver(function () { setTimeout(olc, 60); setTimeout(olc, 500); }); var cb = d.getElementById('cookieBanner'); if (cb) mo.observe(cb, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] }); mo.observe(d.body, { childList: true }); }
  }
  /* 8 · Mentor durum şeridi (stil sayfası): [data-mentor-durum] */
  function seritKur() {
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mentor-durum]'); if (!t) return;
      hepsi('[data-mentor-durum]', t.parentNode).forEach(function (x) { x.setAttribute('aria-selected', x === t ? 'true' : 'false'); });
      kok.FIT_MENTOR.durum(t.getAttribute('data-mentor-durum'), t.getAttribute('data-baglam') || '');
    });
  }
  /* 9 · Yan paneller gövdeye taşınır (üst öğenin transform/filter'ı fixed'i bozmasın);
        [data-durum-panel="x y"] paneli, şeritte x ya da y durumu seçilince açılır. */
  function panelKur() {
    hepsi('.yan-panel[data-panel]').forEach(function (p) { d.body.appendChild(p); });
    function uygula(ad) { hepsi('[data-durum-panel]').forEach(function (p) { p.hidden = (' ' + p.getAttribute('data-durum-panel') + ' ').indexOf(' ' + ad + ' ') < 0; }); }
    d.addEventListener('click', function (e) { var t = e.target.closest('.durum-serit [data-durum]'); if (t) uygula(t.getAttribute('data-durum')); });
    qs('durum').split(',').forEach(function (x) { if (/^r\d+p?-/.test(x) && d.querySelector('[data-durum-panel~="' + x + '"]')) uygula(x); });
    d.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role="button"][data-ac]')) { e.preventDefault(); e.target.click(); } });
    if (qs('okunakli') === '1') d.body.classList.add('okunakli');
    /* [data-goster-on="r6- r7-"]: yalnız inceleme kipinde ya da adresteki durum bu öneklerden biriyle başlıyorsa görünür. */
    var ink = d.documentElement.classList.contains('inceleme'), dq = qs('durum').split(',');
    hepsi('[data-goster-on]').forEach(function (e) {
      var on = e.getAttribute('data-goster-on').split(' ');
      e.hidden = !(ink || dq.some(function (x) { return on.some(function (p) { return p && x.indexOf(p) === 0; }); }));
    });
  }
  /* ZEBRA (Gastro kurgusu): ana içerikteki açık zeminli bölümler art arda aynı renkte gelmez. Koyu bantlar ve
     150 px'ten kısa şeritler sayılmaz. Bölümün kendi rengi korunur; yalnızca öncekiyle aynı gelen çevrilir. */
  function zebraKur() {
    var m = d.querySelector('main'); if (!m) return;
    var A = 'rgb(255, 255, 255)', B = 'rgb(249, 249, 249)';
    var GOVDE = getComputedStyle(d.body).backgroundColor; if (GOVDE !== A) GOVDE = B;
    function uygula() {
      var onceki = null;
      hepsi('section', m).forEach(function (s) {
        if (s.parentElement.closest('section')) return;
        s.classList.remove('zebra-beyaz', 'zebra-krem', 'zebra-dolgu');
        var c = getComputedStyle(s); if (c.display === 'none' || s.offsetHeight < 150) return;
        var bg = c.backgroundColor;
        if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') { if (s.getBoundingClientRect().width < m.clientWidth * 0.94 || s.querySelector(':scope > .lib-top, :scope > [class*="bant"]')) return; bg = GOVDE; }
        if (bg !== A && bg !== B) return;
        if (onceki === bg) { var krem = bg === A; s.classList.add(krem ? 'zebra-krem' : 'zebra-beyaz'); if (parseFloat(c.paddingTop) < 40) s.classList.add('zebra-dolgu'); bg = krem ? B : A; }
        onceki = bg;
      });
    }
    uygula(); kok.addEventListener('load', function () { setTimeout(uygula, 300); });
  }
  /* HESAP EKRANLARI · DEMO: bu ekranlar boş bir hesabın sabit görüntüsüdür (motorları makette yüklü değil). Demo açıkken
     sayaçlar ve "katıldığın challenge" alanı, demo deposundaki kayıtlardan hesaplanıp doldurulur. ÖRNEK VERİ. */
  function hesapDemoKur() {
    var dm, ch; try { if (kok.localStorage.getItem('dm_fit_demo_v1') !== '1') return; dm = JSON.parse(kok.localStorage.getItem('dm_fit') || '{}'); ch = JSON.parse(kok.localStorage.getItem('dm_fit_challenge_v1') || '{}').katilim || {}; } catch (e) { return; }
    d.body.classList.add('ornek');   /* ana sayfa: boş durumlar yerine "Örnek veri" etiketli dolu içerik */
    var g = dm.gecmis || []; if (!g.length) return;
    function gunAd(t) { return String(t || '').slice(0, 10); }
    var gunler = {}; g.forEach(function (x) { gunler[gunAd(x.tarihISO)] = 1; }); var aktifGun = Object.keys(gunler).length;
    var KAD = [['Yeni Başlayan', 0, 1], ['İlk Adım', 100, 7], ['Düzenli', 300, 20], ['Kararlı', 650, 45]], puan = g.length * 15 + 40, rozet = Math.min(8, 2 + Math.floor(aktifGun / 4));
    var kad = KAD.filter(function (k) { return puan >= k[1] && aktifGun >= k[2]; }).pop(), sonraki = KAD[KAD.indexOf(kad) + 1];
    var SAY = { 'Tamamlanan antrenman': g.length, 'Aktif program': dm.program ? 1 : 0, 'Kazanılan rozet': rozet, 'Challenge': Object.keys(ch).length, 'Toplam puan': puan, 'Aktif gün': aktifGun };
    hepsi('.sayac').forEach(function (s) { var l = s.querySelector('span'), b = s.querySelector('b'); if (l && b && SAY[l.textContent.trim()] != null) b.textContent = SAY[l.textContent.trim()]; });
    var DEMO = ' <span class="ornek-veri"><i class="fa-solid fa-flask" aria-hidden="true"></i> Demo veri</span>';
    var a = d.getElementById('chmAktif');
    if (a && a.querySelector('.bos-durum')) {
      var h = '';
      function kart(ikon, ad, slug, satir, yuzde, not) { return '<div class="fp-card" style="margin-bottom:16px"><div class="ozet-bas"><h3><i class="fa-solid fa-' + ikon + '" aria-hidden="true"></i> ' + ad + '</h3><span class="fp-badge ok">Devam ediyor</span></div><p>' + satir + '</p><div class="fp-bar" role="img" aria-label="İlerleme yüzde ' + yuzde + '"><span style="width:' + yuzde + '%"></span></div><p class="fpx-note">' + not + DEMO + '</p><p style="margin-top:14px"><a class="btn btn-fit" href="challenge-v1.html?slug=' + slug + '">Challenge’a Git <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></p></div>'; }
      if (ch['hareket-aliskanligi']) { var b0 = gunAd(ch['hareket-aliskanligi'].baslangic), gecen = Math.min(30, Math.round((Date.now() - new Date(ch['hareket-aliskanligi'].baslangic)) / 864e5) + 1), isaret = Object.keys(gunler).filter(function (x) { return x >= b0; }).length;
        h += kart('seedling', '30 Günde Hareket Alışkanlığı', 'hareket-aliskanligi', '<b>' + gecen + '. gün</b> · ' + isaret + ' gün işaretlendi · ayda 2 telafi hakkın duruyor', Math.round(isaret / 30 * 100), 'Alışkanlık: her gün 10–15 dakika. Günü işaretlemen yeterli.'); }
      if (ch['bin-tekrar']) { var b1 = gunAd(ch['bin-tekrar'].baslangic), tek = g.filter(function (x) { return gunAd(x.tarihISO) >= b1; }).reduce(function (t, x) { return t + ((x.metrik && x.metrik.tekrar) || 36); }, 0);
        h += kart('gauge-high', '21 Günde 1.000 Tekrar', 'bin-tekrar', '<b>' + tek + ' / 1.000 tekrar</b> · yalnız ölçülmüş kayıtlar sayılır', Math.min(100, Math.round(tek / 10)), 'Süreli hedef: antrenman sayfasında işaretlediğin her set buraya sayılır.'); }
      if (h) a.innerHTML = h;
    }
    var st = d.getElementById('rzStat');
    if (st) { var bl = st.querySelectorAll('.galeri-hap b'); if (bl[0] && bl[1]) { var top = (+bl[0].textContent || 0) + (+bl[1].textContent || 0); bl[0].textContent = rozet; bl[1].textContent = Math.max(0, top - rozet); } if (bl[3]) bl[3].textContent = puan; }
    var rk = d.getElementById('rzRank');
    if (rk && rk.classList.contains('bos-durum') && kad) { rk.classList.remove('bos-durum'); rk.innerHTML = '<div class="ozet-bas"><h3><i class="fa-solid fa-stairs" aria-hidden="true"></i> Kademen: ' + kad[0] + '</h3><span class="fp-badge ok">' + puan + ' puan · ' + aktifGun + ' aktif gün</span></div>' + (sonraki ? '<p>Sıradaki kademe <b>' + sonraki[0] + '</b>: ' + sonraki[1] + ' puan ve ' + sonraki[2] + ' aktif gün ister.</p><div class="fp-bar"><span style="width:' + Math.min(100, Math.round(Math.min(puan / sonraki[1], aktifGun / sonraki[2]) * 100)) + '%"></span></div>' : '') + '<p class="fpx-note">' + DEMO + '</p>'; }
  }
  /* BOŞLUK: aynı kabın içinde alt alta gelen iki kutu (zemini/kenarlığı ve yuvarlak köşesi olan blok) birbirine yapışmaz —
     aralarında 8 px'ten az boşluk varsa alttakine tasarım dilindeki kart aralığı (20 px) verilir. Bilerek bitişik kurulan
     parçalar (sihirbaz adım çubuğu + kart, sekme rayı, kartın kendi iç bantları) kapsam dışıdır. */
  function yapisikBul(){
    var W=innerWidth, YOK=/attach|seam|stepper|sekme|tab|fb-|modal|yan-panel|leaflet|sd-cubuk|fit-pane|durum-serit/;
    function gor(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'}
    function kutu(e){ if(!e||!e.getBoundingClientRect) return false; if(/^(SECTION|MAIN|HEADER|FOOTER|LI|TR|TD|TH|BUTTON|A|INPUT|SELECT|TEXTAREA|LABEL|SPAN|I|B|SVG|IMG|DETAILS|SUMMARY)$/i.test(e.tagName)) return false;
      var r=e.getBoundingClientRect(); if(r.width<240||r.height<40||r.width>W*0.985) return false; var c=getComputedStyle(e); if(c.position==='fixed'||c.position==='sticky'||c.position==='absolute') return false;
      if(parseFloat(c.borderTopLeftRadius)<8) return false; var bg=c.backgroundColor; var dolu=(bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')||c.backgroundImage!=='none'||parseFloat(c.borderTopWidth)>0; return dolu&&!YOK.test((e.className||'').toString()); }
    function ilkKutu(e){ if(kutu(e)) return e; var k=e.firstElementChild; while(k&&!gor(k)) k=k.nextElementSibling; if(!k) return null; var r=e.getBoundingClientRect(),q=k.getBoundingClientRect(); return (Math.abs(q.top-r.top)<2&&kutu(k))?k:(Math.abs(q.top-r.top)<2?ilkKutu2(k,r):null); }
    function ilkKutu2(e,r){ var k=e.firstElementChild; while(k&&!gor(k)) k=k.nextElementSibling; if(!k) return null; var q=k.getBoundingClientRect(); return (Math.abs(q.top-r.top)<2&&kutu(k))?k:null; }
    function sonKutu(e){ if(kutu(e)) return e; var k=e.lastElementChild; while(k&&!gor(k)) k=k.previousElementSibling; if(!k) return null; var r=e.getBoundingClientRect(),q=k.getBoundingClientRect(); return (Math.abs(q.bottom-r.bottom)<2&&kutu(k))?k:null; }
    var o=[], main=document.querySelector('main'); if(!main) return o;
    [].forEach.call(main.querySelectorAll('*'),function(p){ if(p.children.length<2) return; var pc=getComputedStyle(p); if(/^(UL|OL|TABLE|TBODY|NAV)$/i.test(p.tagName)||YOK.test((p.className||'').toString())) return;
      var pk=kutu(p)&&pc.overflow==='hidden';
      var ch=[].filter.call(p.children,function(x){return gor(x)&&!/absolute|fixed|sticky/.test(getComputedStyle(x).position)});
      for(var i=0;i<ch.length-1;i++){ var a=ch[i],b=ch[i+1],ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect(); var gap=rb.top-ra.bottom; if(gap<-1||gap>=8) continue; if(Math.min(ra.right,rb.right)-Math.max(ra.left,rb.left)<120) continue;
        /* aynı bileşenden 3+ kardeş = bilerek sık kurulmuş bir liste (set satırları, tablo benzeri satırlar): boşluk verilmez, tıklayınca kayma olmaz */
        var c0=(a.classList&&a.classList[0])||''; if(c0&&b.classList&&b.classList[0]===c0&&p.querySelectorAll(':scope > .'+CSS.escape(c0)).length>=3) continue;
        var ka=sonKutu(a),kb=ilkKutu(b); if(!ka||!kb||pk) continue; if(YOK.test((a.className||'')+' '+(b.className||''))) continue;
        o.push({a:a,b:b,gap:gap,ad:(p.className||p.tagName).toString().split(' ')[0].slice(0,22)+' :: '+(a.className||a.tagName).toString().slice(0,26)+' ↧ '+(b.className||b.tagName).toString().slice(0,26)+' ('+Math.round(gap)+'px)'}); } });
    return o; }
  
  function boslukKur() {
    function olc() { hepsi('[data-bosluk]').forEach(function (e) { e.style.marginTop = ''; e.removeAttribute('data-bosluk'); });
      yapisikBul().forEach(function (z) { z.b.style.marginTop = (parseFloat(getComputedStyle(z.b).marginTop) || 0) + 20 - Math.max(0, z.gap) + 'px'; z.b.setAttribute('data-bosluk', '1'); }); }
    var t; function sonra() { clearTimeout(t); t = setTimeout(olc, 150); }
    olc(); setTimeout(olc, 800); setTimeout(olc, 1900); kok.addEventListener('resize', sonra); kok.addEventListener('load', sonra); d.addEventListener('click', function () { setTimeout(olc, 250); });
  }
  /* HİZA: aynı kabın içinde alt alta düşen düğmeler farklı genişlikte kalmaz — en geniş olanın genişliğini alır.
     Yan yana sığan düğmelere dokunulmaz. Yeniden boyutlanınca ve durum değişince yeniden ölçülür. */
  function hizaKur() {
    function olc() {
      var kaplar = [];
      hepsi('main .btn, .yan-panel .btn, .cp-actions .btn').forEach(function (b) { var p = b.parentElement; if (p && kaplar.indexOf(p) < 0) kaplar.push(p); });
      kaplar.forEach(function (p) {
        var bl = [].filter.call(p.children, function (c) { return c.classList && c.classList.contains('btn') && c.offsetWidth > 0 && !/ico|simge/.test(c.className); });
        bl.forEach(function (b) { b.style.minWidth = ''; });
        if (bl.length < 2) return;
        var r = bl.map(function (b) { return b.getBoundingClientRect(); });
        var gruplar = [];   /* aynı sol kenarda, alt alta gelenler */
        r.forEach(function (x, i) { var g = gruplar.filter(function (g) { return Math.abs(r[g[0]].left - x.left) < 3 && g.every(function (k) { return Math.abs(r[k].top - x.top) > 8; }); })[0]; if (g) g.push(i); else gruplar.push([i]); });
        var en = p.clientWidth - parseFloat(getComputedStyle(p).paddingLeft) - parseFloat(getComputedStyle(p).paddingRight);
        gruplar.forEach(function (g) { if (g.length < 2) return; var w = Math.min(en, Math.max.apply(null, g.map(function (k) { return r[k].width; }))); g.forEach(function (k) { if (Math.abs(r[k].width - w) > 2) { bl[k].style.minWidth = Math.ceil(w) + 'px'; bl[k].style.justifyContent = 'center'; } }); });
      });
    }
    var t; function sonra() { clearTimeout(t); t = setTimeout(olc, 120); }
    olc(); setTimeout(olc, 700); setTimeout(olc, 1800); kok.addEventListener('resize', sonra); kok.addEventListener('load', sonra); d.addEventListener('click', function () { setTimeout(olc, 200); });
  }
  function kur() { kosulKur(); hesapDemoKur(); zebraKur(); boslukKur(); hizaKur(); molaKur(); takvimKur(); ufakKur(); mentorKur(); sohbetKur(); yuzenKur(); seritKur(); panelKur(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', kur); else kur();
})(window);
/* ==== REVİZE 2 SON ==== */
/* ==== REVİZE 32 · METİN YASLAMA (justify) KURALI ====
   Akan paragraflar iki yana yaslanır; başlık, düğme, etiket, tablo, form, footer ve kısa satırlar sola yaslı kalır.
   Ölçüye bağlı: yalnız en az 480px genişliğinde ve en az 3 satırlık paragraflar yaslanır (dar kartta kelime arası delik açılmasın).
   Türkçe tireleme fit-type.css'te açık. Sınıf: .jt (fit-type.css). */
(function (kok) {
  var d = kok.document, DISI = 'footer,nav,header,button,a.btn,label,table,form,.btn,[class*="badge"],[class*="chip"],[class*="cip"],[class*="rozet"],.eyebrow,.crumb,.pd-crumb,.sohbet-panel,.durum-serit,.ornek-veri';
  function yasla() {
    var w = kok.innerWidth;
    d.querySelectorAll('main p, main li').forEach(function (p) {
      if (p.closest(DISI)) { p.classList.remove('jt'); return; }
      if (p.tagName === 'LI' && p.querySelector('i,svg') && p.textContent.length < 120) { p.classList.remove('jt'); return; }
      var r = p.getBoundingClientRect(), lh = parseFloat(getComputedStyle(p).lineHeight) || 22;
      /* Revize 35 · yaslama sınırı: satır başına en az ~65 karakter düşmüyorsa (dar ölçü) ya da giriş/öz metniyse yaslanmaz —
         aksi hâlde kelime araları açılır. Kalıcı denetim: site_r32_test.py "yaslama-araligi" */
      var fs = parseFloat(getComputedStyle(p).fontSize) || 16, kps = r.width / (fs * 0.52);
      var yasl = w > 400 && r.width >= 480 && r.height >= lh * 2.6 && kps >= 65 && !p.matches('.lead,.giris-metni,.sec-head p,.lib-sub,.kimlik-giris');
      p.classList.toggle('jt', yasl);
    });
  }
  var zm; function planla() { clearTimeout(zm); zm = setTimeout(yasla, 150); }
  if (d.readyState === 'complete') setTimeout(yasla, 400); else kok.addEventListener('load', function () { setTimeout(yasla, 400); });
  kok.addEventListener('resize', planla);
  new MutationObserver(planla).observe(d.documentElement, { childList: true, subtree: true });
})(window);

/* Revize 35 · kural: sekme çubuğu taşıyorsa kayar sınıfı (kenar solması) ve seçili sekme görünür alanda. */
(function(){
  function ayarla(){
    document.querySelectorAll('.sekmeler').forEach(function(n){
      var tas = n.scrollWidth > n.clientWidth + 2; n.classList.toggle('kayar', tas);
      if(!tas) return;
      var a = n.querySelector('.sekme.aktif,[aria-selected="true"]'); if(!a) return;
      var nl = n.getBoundingClientRect(), al = a.getBoundingClientRect();
      if(al.left < nl.left + 24 || al.right > nl.right - 24) n.scrollLeft += (al.left + al.width / 2) - (nl.left + nl.width / 2);
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ayarla); else ayarla();
  window.addEventListener('resize', function(){ clearTimeout(ayarla.t); ayarla.t = setTimeout(ayarla, 120); });
  document.addEventListener('click', function(e){ if(e.target.closest('.sekmeler .sekme')) setTimeout(ayarla, 60); });
})();

/* Revize 35 · vitrin bağlantılarında sayfa geçişi: tıklanınca kısa solma, varış sayfası yumuşak açılır.
   Yalnız [data-gecis] işaretli ya da rota vitrinindeki bağlantılar; yeni sekme / değiştirici tuşlarda devre dışı. */
(function(){
  var az = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if(sessionStorage.getItem('fitGecis')){ sessionStorage.removeItem('fitGecis'); if(!az){ document.documentElement.classList.add('gecis-gir'); setTimeout(function(){ document.documentElement.classList.remove('gecis-gir'); }, 400); } } } catch(e){}
  document.addEventListener('click', function(e){
    var a = e.target.closest('#rotaVitrin a[href], a[data-gecis]'); if(!a || az) return;
    if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || a.target === '_blank') return;
    var u = new URL(a.href, location.href); if(u.origin !== location.origin || u.href === location.href) return;
    e.preventDefault(); try { sessionStorage.setItem('fitGecis', '1'); } catch(_){}
    document.documentElement.classList.add('gecis-cik'); setTimeout(function(){ location.href = u.href; }, 200);
  });
  window.addEventListener('pageshow', function(){ document.documentElement.classList.remove('gecis-cik'); });
})();
