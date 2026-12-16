/* DadaFit reklam önizlemesi · başlatıcı (16 Ara 2026).
   fit-ortak.js her site sayfasında bu dosyayı yükler. Gourmet prototipinde prototip.js'in "Reklam önizlemesi" bloğu ve kabuktaki
   anahtar işaretlemesi neyse burada odur:
   1) Durum: localStorage `df-reklam` ('1' açık, '0' kapalı). Önizlemede varsayılan AÇIK (Beyar reklamları görmek istiyor);
      `?reklam=1` / `?reklam=0` seçimi yazar ve adresten düşer. Açıkken köke `rk-acik`.
   2) Kök öznitelikleri: data-kok (assets köküne göreli yol), data-yol (sayfa dosya adı, .html'siz). reklam.js bunlarla çalışır.
   3) Anahtar: başlıkta arama düğmesinin solunda, mobil çekmecede dil satırının üstünde (Gourmet'teki gibi). Canlıda yalnız reklam
      önizleme izni olan yöneticide basılır.
   4) İşaretler: reklamlı sayfalarda `<template data-rk-yer>` işaretleri ve hero işareti ([data-rk-hero]). Liste yerleşim.json'dan
      (araclar/reklam/reklam_veri.py aşağıdaki bloğu yeniden yazar). Şablon boyanmaz, yer tutmaz: kapalıyken sayfa birebir aynı.
   5) Çekirdek: assets/js/reklam/reklam.js (Gourmet çekirdeğinin Fit uyarlaması). Reklam dosyaları yalnız açıkken yüklenir. */
(function () {
  'use strict';
  if (window.dgReklam) { return; }
  var d = document, kok = d.documentElement;
  var ben = d.currentScript || d.querySelector('script[src*="reklam/fit-baslat.js"]');
  var KOK = ((ben && ben.getAttribute('src')) || '').replace(/assets\/js\/reklam\/fit-baslat\.js.*$/, '') || './';
  var yol = decodeURIComponent((location.pathname.split('/').pop() || 'index.html')).replace(/\.html?$/, '') || 'index';
  kok.dataset.kok = KOK;
  kok.dataset.yol = yol;

  /* ── 1 · Durum ── */
  var A = 'df-reklam', bellek = null;
  var oku = function () { try { var v = localStorage.getItem(A); return v === null ? bellek : v; } catch (e) { return bellek; } };
  var yaz = function (v) { bellek = v; try { localStorage.setItem(A, v); return true; } catch (e) { return false; } };
  var p = new URLSearchParams(location.search).get('reklam');
  if ((p === '1' || p === '0') && yaz(p) && window.history && history.replaceState) {
    var u = new URL(location.href); u.searchParams.delete('reklam');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  }
  window.dgReklam = {
    acik: function () { var v = oku(); return v === null ? true : v === '1'; },
    ayarla: function (on) {
      yaz(on ? '1' : '0');
      kok.classList.toggle('rk-acik', !!on);
      d.dispatchEvent(new CustomEvent('dg-reklam', { detail: !!on }));
    }
  };
  if (window.dgReklam.acik()) { kok.classList.add('rk-acik'); }

  /* Anahtar ve Fit uyarlamaları her sayfada (kanon reklam stilleri yalnız açıkken reklam.js'ten) */
  if (!d.querySelector('link[href*="assets/css/fit-reklam.css"]')) {
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = KOK + 'assets/css/fit-reklam.css'; d.head.appendChild(l);
  }

  /* ── 4 · İşaretler (ÜRETİLDİ: araclar/reklam/reklam_veri.py, kaynak yerlesim.json; elle düzenlemeyin) ── */
  /*<ISARETLER>*/
  var ISARET = {"anasayfa":{"yol":"^(dadafit-hub-v1|index)$","hero":".df-top","isaretler":[{"kod":"AS-T1","sec":"#vitrin","yer":"sonra","sar":true},{"kod":"AS-KOMBIN","sec":"#donem","yer":"sonra","sar":true},{"kod":"AS-INT","sec":"#rotalar","yer":"sonra","sar":true},{"kod":"AS-VITRIN","sec":"#uygulama","yer":"once","sar":true},{"kod":"AS-FEED","liste":"#salonlar .hub-grid","sec":"#salonlar .hub-grid","yer":"sonra"}]},"egzersiz_kutuphanesi":{"yol":"^egzersiz-kutuphane-v1$","hero":".lib-top","isaretler":[{"kod":"EK-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"EK-T1","sec":"#libGrid","yer":"once"},{"kod":"EK-FILTER","sec":"#libEmpty","yer":"son"},{"kod":"EK-FEED","sec":"#libGrid","yer":"sonra","liste":"#libGrid"}]},"egzersiz_detayi":{"yol":"^egzersiz-detay-v1$","hero":".ed-top","isaretler":[{"kod":"ED-SB1","sec":".ed-alt","yer":"once","sar":true},{"kod":"ED-KOMBIN","sec":".ed-alt","yer":"sonra","sar":true},{"kod":"ED-END","sec":"#yorumlar","yer":"once","sar":true},{"kod":"ED-FEED","liste":"#edAltGrid","sec":"#edAltGrid","yer":"sonra"}]},"program_listesi":{"yol":"^program-liste-v1$","hero":".lib-top","isaretler":[{"kod":"PL-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"PL-T1","sec":"#libGrid","yer":"once"},{"kod":"PL-FEED","sec":"#libGrid","yer":"sonra","liste":"#libGrid"},{"kod":"PL-VITRIN","sec":".lib-body","yer":"sonra","sar":true}]},"program_detayi":{"yol":"^program-detay-v1$","hero":".pd-hero","isaretler":[{"kod":"PD-SB1","sec":"#genel-bakis","yer":"sonra","sar":true},{"kod":"PD-INT","sec":"#hafta-plani","yer":"sonra","sar":true},{"kod":"PD-END","sec":"#yorumlar","yer":"once","sar":true}]},"challenge_merkezi":{"yol":"^challenge-merkezi-v1$","hero":".lib-top","isaretler":[{"kod":"CM-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"CM-T1","sec":"#cmGrid","yer":"once"},{"kod":"CM-FEED","sec":"#cmGrid","yer":"sonra","liste":"#cmGrid"},{"kod":"CM-ONCESI","sec":"#cmBolum","yer":"once","sar":true}]},"salonlar":{"yol":"^salonlar-v1$","hero":".ke-top","isaretler":[{"kod":"SL-HERO","sec":".ke-top h1","yer":"sonra"},{"kod":"SL-T1","sec":"#slGrid","yer":"sonra","sar":true},{"kod":"SL-SALON","sec":"#paneSalon","yer":"ilk","sar":true},{"kod":"SL-FEED","liste":"#slGrid","sec":"#slGrid","yer":"sonra"}]},"rotalar":{"yol":"^rotalar-v1$","hero":".ke-top","isaretler":[{"kod":"RT-HERO","sec":".ke-top h1","yer":"sonra"},{"kod":"RT-INT","sec":"#ksPane","yer":"ilk"},{"kod":"RT-FEED","liste":"#ksGrid","sec":"#ksGrid","yer":"sonra"}]},"antrenorler":{"yol":"^antrenorler-v1$","hero":".lib-top","isaretler":[{"kod":"AN-T1","sec":".lib-body .wrap","yer":"ilk"},{"kod":"AN-KOMBIN","sec":".lib-body","yer":"sonra","sar":true},{"kod":"AN-FEED","liste":"#libGrid","sec":"#libGrid","yer":"sonra"}]},"salon_bul":{"yol":"^salon-bul-v1$","hero":".ke-top","isaretler":[{"kod":"SB-T1","sec":".ke-top","yer":"sonra","sar":true},{"kod":"SB-SALON","sec":".mb-sec","yer":"ilk","sar":true},{"kod":"SB-FEED","liste":"#sbGrid","sec":"#sbGrid","yer":"sonra"}]},"genel":{"yol":"^(?!(?:_ekranlar|index|fit\\-giris|fit\\-404|fit\\-bakim|fit\\-cevrimdisi|fit\\-hata\\-403|fit\\-hata\\-500|fit\\-oturum\\-suresi\\-doldu|pro\\-v1|pro\\-odeme\\-v1|pro\\-odeme\\-3d\\-v1|kocluk\\-odeme\\-v1|yasal\\-v1|saglik\\-bilgilendirme\\-v1|veri\\-islem\\-kaydi\\-v1|antrenman\\-ekrani\\-v1|mesajlarim\\-v1|destek\\-talebi\\-detay\\-v1|fit\\-hesabim|fit\\-odemelerim|fit\\-paketlerim|fit\\-planim\\-veri\\-izin\\-v1|reklam\\-ver\\-v1|stil\\-sayfasi\\-v1|hakkimizda\\-v1|iletisim\\-v1|fit\\-bildirimler|fit\\-cozum\\-merkezi|fit\\-hareket\\-profilim|isletme\\-ekle\\-v1|partner\\-ol\\-v1|fit\\-antrenor\\-ol|challenge\\-olustur\\-v1|antrenman\\-olusturucu\\-reklamsiz\\-v1)$).+$","hero":null,"isaretler":[],"genel":true}};
  /*</ISARETLER>*/

  function sayfaIsaret() {
    for (var k in ISARET) { if (new RegExp(ISARET[k].yol).test(yol)) { return ISARET[k]; } }
    return null;
  }
  /* Genel yerleşim (16 Ara, 2. tur; Beyar: "her sayfada reklam yok"): özel kaydı olmayan reklamlı sayfada işaretler sayfanın kendi
     bölümlerinden kurulur. Bölümler: <main>'in görünür çocukları (tek sarmalayıcıysa bir kat iner). Gastro ve Gourmet'teki sıra:
     hero'dan sonra geniş bant (GN-T1), içeriğin ortasında creative (GN-KRE, sayfadan sayfaya döner), içerik sonunda pano (GN-END),
     sayfadaki ilk kart ızgarasında native kart (GN-FEED; kart organik kartın kopyası olarak çizilir, sayfa/fit.js). */
  function bolumler() {
    var kap = d.querySelector('main') || d.body;
    var S = al(kap);
    for (var i = 0; i < 3 && S.length === 1 && al(S[0]).length >= 2; i++) { S = al(S[0]); }
    S = S.map(function (e) { return { el: e, sar: true }; });
    /* Çok uzun tek blok (hesap sayfalarının .zebra kabı: hero + gövde bir arada) alt alta duran iç bloklarına açılır */
    var acil = function (e) {
      var ic = al(e);
      for (var j = 0; j < 3 && ic.length === 1; j++) { ic = al(ic[0]); }
      ic = ic.filter(function (x) { return x.offsetHeight > 120; });
      var ustuste = ic.every(function (x, n) { return !n || x.getBoundingClientRect().top >= ic[n - 1].getBoundingClientRect().bottom - 1; });
      return ic.length >= 2 && ustuste ? ic.map(function (x) { return { el: x, sar: !x.closest('.wrap') }; }) : null;
    };
    for (var t = 0; t < 2; t++) {
      S = [].concat.apply([], S.map(function (s) { return s.el.offsetHeight > window.innerHeight * 1.6 ? (acil(s.el) || [s]) : [s]; }));
    }
    /* İki bölümlü sayfa (hero + tek gövde): gövdenin alt alta duran iç blokları da yer olur; .wrap içindekiler sarılmaz (çift kenar boşluğu olmasın) */
    if (S.length && S.length < 3) {
      var ic2 = acil(S[S.length - 1].el);
      if (ic2) { S = S.slice(0, -1).concat(ic2); }
    }
    return S;
  }
  function al(k) { return [].filter.call(k.children, function (e) { return /^(SECTION|DIV|ARTICLE|FORM)$/.test(e.tagName) && !e.hidden && e.offsetHeight > 60 && !e.matches('.rk-sar,[data-rk-birim],.header,.drawer,footer,.footer,template'); }); }
  function izgara() {
    var kap = d.querySelector('main') || d.body;
    var aday = kap.querySelectorAll('[class*="grid"], [id*="Grid"], [class*="list"], [class*="cards"]');
    for (var i = 0; i < aday.length; i++) {
      var g = aday[i], st = getComputedStyle(g), w = g.clientWidth;
      if (!w || !(/grid/.test(st.display) || (/flex/.test(st.display) && st.flexWrap === 'wrap')) || g.closest('[data-rk-birim],.rk-sar,.header,.drawer,footer,.footer,form,nav')) { continue; }
      var c = [].filter.call(g.children, function (e) { return e.tagName !== 'TEMPLATE' && e.offsetHeight > 120 && e.offsetWidth < w * 0.6 && e.querySelector('h2,h3,h4,b,strong'); });
      if (c.length >= 3) { return g; }
    }
    return null;
  }
  function sablon(kod, hedef, yer, sar, liste) {
    if (!hedef || d.querySelector('template[data-rk-yer="' + kod + '"]')) { return null; }
    var t = d.createElement('template');
    t.setAttribute('data-rk-yer', kod);
    if (sar) { t.setAttribute('data-rk-sar', ''); }
    if (liste) { t.setAttribute('data-rk-liste', liste); }
    if (yer === 'once') { hedef.before(t); } else { hedef.after(t); }
    return t;
  }
  var genelYenile = false;
  function genelKur(s) {
    var S = bolumler(), n = S.length;
    if (!n) { return; }
    S[0].el.setAttribute('data-rk-hero', '');
    sablon('GN-T1', S[0].el, 'sonra', S[0].sar);
    /* Pano (native) her sayfada: ≥3 blokta son bloktan sonra; 2 blokta da gövdenin sonunda, creative'in ardından */
    if (n >= 2) { sablon('GN-END', S[n - 1].el, 'sonra', S[n - 1].sar); }
    if (n >= 2) { var o = S[n >= 3 ? Math.max(1, Math.floor((n - 1) / 2)) : 1]; sablon('GN-KRE', o.el, 'sonra', o.sar); }
    var g = izgara();
    /* Kart ızgarası yoksa satır listesi (sözlük terimleri .sz-card, soru-cevap .qa-list): sponsorlu satır, seyrek (16.12.2026 ·
       Beyar: "hareket sözlüğünde native yok, Gastro'da diyette var") */
    var sl = !g && (d.querySelector('main .sz-card') || d.querySelector('main .qa-list'));
    if (sl) {
      var cok = sl.children.length > 20;
      sl.setAttribute('data-rk-adim', cok ? '12' : '3'); sl.setAttribute('data-rk-ilk', cok ? '4' : '3'); sl.setAttribute('data-rk-en-cok', cok ? '2' : '1');
      g = sl;
    }
    if (g) { g.setAttribute('data-rk-genel-liste', ''); sablon('GN-FEED', g, 'sonra', false, '[data-rk-genel-liste]'); }
    /* Kartlar sonradan basılıyorsa (sayfa betiği) ızgara bir kez daha aranır; bulunursa yerleşim yenilenir */
    else if (!genelYenile) {
      genelYenile = true;
      setTimeout(function () {
        var g2 = izgara();
        if (!g2) { return; }
        g2.setAttribute('data-rk-genel-liste', '');
        if (sablon('GN-FEED', g2, 'sonra', false, '[data-rk-genel-liste]') && window.dgReklam.yenile) { window.dgReklam.yenile(); }
      }, 1200);
    }
  }
  function isaretKoy(s) {
    if (!s) { return; }
    if (s.genel) { genelKur(s); return; }
    if (s.hero) { var h = d.querySelector(s.hero); if (h) { h.setAttribute('data-rk-hero', ''); } }
    s.isaretler.forEach(function (i) {
      var hedef = d.querySelector(i.sec);
      if (!hedef || d.querySelector('template[data-rk-yer="' + i.kod + '"]')) { return; }
      var t = d.createElement('template');
      t.setAttribute('data-rk-yer', i.kod);
      if (i.sar) { t.setAttribute('data-rk-sar', ''); }
      if (i.liste) { t.setAttribute('data-rk-liste', i.liste); }
      if (i.sutun) { t.setAttribute('data-rk-sutun', i.sutun); }
      if (i.satir) { t.setAttribute('data-rk-satir', i.satir); }
      if (i.yer === 'once') { hedef.before(t); }
      else if (i.yer === 'ilk') { hedef.insertBefore(t, hedef.firstChild); }
      else if (i.yer === 'son') { hedef.appendChild(t); }
      else { hedef.after(t); }
      /* Şablon, yerleşince ÖNÜNE basılır: "ilk" konumda reklam kabın en başına düşer */
    });
  }

  /* ── 3 · Anahtar ── */
  var BAS = '<label class="anahtar rk-anahtar rk-anahtar-bas" title="Reklam önizlemesi"><input type="checkbox" role="switch" data-rk-anahtar aria-label="Reklamlar"><span class="anahtar-ray" aria-hidden="true"></span><span class="rk-anahtar-ad" aria-hidden="true">Reklamlar</span></label>';
  var CEK = '<label class="anahtar rk-anahtar rk-cekmece-anahtar"><span class="rk-cekmece-ad"><i class="fa-solid fa-rectangle-ad" aria-hidden="true"></i> Reklamlar</span><input type="checkbox" role="switch" data-rk-anahtar aria-label="Reklamlar"><span class="anahtar-ray" aria-hidden="true"></span></label>';
  function anahtarKoy() {
    var ha = d.querySelector('.header .head-actions');
    if (ha && !ha.querySelector('[data-rk-anahtar]')) { ha.insertAdjacentHTML('afterbegin', BAS); }
    var df = d.querySelector('.drawer .drawer-foot');
    if (df && !df.querySelector('[data-rk-anahtar]')) {
      var dil = df.querySelector('.drawer-lang');
      if (dil) { dil.insertAdjacentHTML('beforebegin', CEK); } else { df.insertAdjacentHTML('beforeend', CEK); }
    }
    return !!ha;
  }

  /* Örnek bağ (hedefi olmayan kreatif) bildirimi: reklam.js `#keToast`u kullanır; Fit'te yoksa bir kez kurulur */
  function bildirimKur() {
    if (d.getElementById('keToast')) { return; }
    d.body.insertAdjacentHTML('beforeend', '<div class="rk-fit-bildirim" id="keToast" role="status" aria-live="polite"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span id="keToastMsg"></span></div>');
  }

  /* ── 4b · Satır tamamlayıcı (16 Ara, 3. tur; Beyar: "sitede böyle eksik boşluk kalmayacak", "burası eksik olmayacak") ──
     Sayfalanmayan kart ızgaralarında son satır yarım kalırsa (görünür kart sayısı sütun sayısının katı değilse) eksik yer
     native kartla (GN-FEED havuzu, sayfadaki kartın klonu) doldurulur; en çok 2 kart. Sayfalanan listeleri FIT_PAGI düzeltir
     (data-fit-pagi). Reklamlar kapalıysa ya da sayfa reklamsızsa dokunulmaz. */
  function satirTamamla() {
    [].forEach.call(d.querySelectorAll('[data-rk-tamamla]'), function (e) { e.remove(); });
    var R = window.dgReklam, V = window.DG_REKLAM_VERI, du = R && R.durum && R.durum();
    if (!R || !R.acik() || !V || !du || !du.sayfa || !window.dgFitNative) { return; }
    var havuz = [].concat(V.alanlar['GN-FEED'] || []).filter(function (x) { return !window.dgReklamIzinli || window.dgReklamIzinli(x); }), mk = du.markalar || [];
    if (window.dgReklamTercih) { havuz = window.dgReklamTercih('GN-FEED', havuz); }
    /* sıralama kararlı: sayfa tercihi korunur, sayfada zaten basılmış markalar öne alınır (marka tavanı) */
    havuz = havuz.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return ((mk.indexOf(b.x.marka) >= 0) - (mk.indexOf(a.x.marka) >= 0)) || a.i - b.i; }).map(function (o) { return o.x; });
    var kok = d.getElementById('pageMain') || d.querySelector('main') || d.body;
    [].forEach.call(kok.querySelectorAll('*'), function (g) {
      if (g.hasAttribute('data-fit-pagi') || g.closest('[data-rk-birim],.rk-sar,.rk-slot,header,footer,nav,dialog,[hidden]') || !g.getClientRects().length) { return; }
      var s = getComputedStyle(g);
      if (!/grid/.test(s.display)) { return; }
      var k = s.gridTemplateColumns.split(' ').filter(function (x) { return x && x !== 'none'; }).length;
      if (k < 2) { return; }
      var w = g.clientWidth, c = [].filter.call(g.children, function (e) { return e.tagName !== 'TEMPLATE' && e.getClientRects().length && e.offsetWidth < w * 0.9; });
      var kart = c.filter(function (e) { return !e.hasAttribute('data-rk-birim') && e.offsetHeight > 100 && e.offsetWidth < w * 0.6 && e.querySelector('h2,h3,h4,b,strong'); });  /* cc-card başlığı <b> (16.12.2026) */
      if (kart.length < 2 || kart.length < c.length - 2) { return; }
      var r = c.length % k, eksik = r ? k - r : 0;
      if (!eksik || eksik > 2) { return; }
      var kullan = [].map.call(d.querySelectorAll('[data-rk-kreatif]'), function (e) { return e.getAttribute('data-rk-kreatif'); });
      for (var i = 0; i < eksik; i++) {
        /* Aynı ızgarada aynı marka iki kez çıkmaz; sayfada hiç görünmeyen marka önce gelir (16.12.2026) */
        var gm = [].map.call(g.querySelectorAll('[data-rk-marka]'), function (e) { return e.getAttribute('data-rk-marka'); });
        var sm = [].map.call(d.querySelectorAll('[data-rk-marka]'), function (e) { return e.getAttribute('data-rk-marka'); });
        var aday = havuz.filter(function (h) { return kullan.indexOf(h.id) < 0 && gm.indexOf(h.marka) < 0; });
        var x = aday.filter(function (h) { return sm.indexOf(h.marka) < 0; })[0] || aday[0];
        if (!x) { break; }
        kullan.push(x.id);
        var t = d.createElement('template');
        t.innerHTML = String(window.dgFitNative(x, { kod: 'GN-FEED', liste: g, sira: c.length + i }) || '').trim();
        var el = t.content.firstElementChild;
        if (!el) { break; }
        el.setAttribute('data-rk-birim', 'GN-FEED'); el.setAttribute('data-rk-tamamla', '');
        if ((V.markalar[x.marka] || {}).demo) { el.classList.add('rk-demo'); }  /* R.ciz sonrası eklenir: Demo etiketi burada konur */
        g.appendChild(el);
      }
    });
  }
  var stBek = 0;
  var stSonra = function () { clearTimeout(stBek); stBek = setTimeout(satirTamamla, 250); };
  d.addEventListener('dg-reklam-degisti', stSonra);
  window.addEventListener('resize', stSonra);

  /* ── 5 · Çekirdek ── */
  function cekirdek() {
    /* Sponsorlu seçki (?secki=): reklam anahtarından bağımsız; veri.js yoksa önce o yüklenir */
    if (/[?&]secki=/.test(location.search) && !d.querySelector('script[src*="reklam/secki.js"]')) {
      var ys = function () { var s2 = d.createElement('script'); s2.src = KOK + 'assets/js/reklam/secki.js'; d.body.appendChild(s2); };
      if (window.DG_REKLAM_VERI) { ys(); } else { var v = d.createElement('script'); v.src = KOK + 'assets/js/reklam/veri.js'; v.onload = ys; d.body.appendChild(v); }
    }
    if (d.querySelector('script[src*="assets/js/reklam/reklam.js"]')) { return; }
    var s = d.createElement('script'); s.src = KOK + 'assets/js/reklam/reklam.js'; d.body.appendChild(s);
  }

  /* Başlık fit-shell.js ile basılır: hazır olana dek kısa aralıkla bakılır (en çok 3 sn), sonra işaret + çekirdek */
  function kur() {
    var deneme = 0;
    (function bekle() {
      if (anahtarKoy() || ++deneme > 30) {
        isaretKoy(sayfaIsaret());
        bildirimKur();
        cekirdek();
        return;
      }
      setTimeout(bekle, 100);
    })();
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', kur); } else { kur(); }
})();
