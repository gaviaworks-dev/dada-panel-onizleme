/* DadaFit sayfa çizicileri (16 Ara 2026). Yalnız reklam açıkken yüklenir (reklam.js → yerlesim satırı `betik: "fit"`).
   Native liste (FEED) kartları listenin KENDİ kart anatomisiyle çizilir: egzersiz kartı (.ex-card, egzersiz-kutuphane-v1),
   program kartı (.pr-card, program-liste-v1), challenge kartı (.cc-card, challenge-merkezi-v1). Organik kart DOM'u değişmez; sponsorlu
   kart kanonun işaretlerini taşır (bilesen.js B.susle: data-native-sponsor, sol marka şeridi, "Sponsorlu" hapı, kartın sonunda kimlik
   satırı "logo · Sponsorlu · Marka →"). Kaydet düğmesi ve "Örnek veri" gibi organik meta sponsorlu kartta yoktur. */
(function () {
  'use strict';
  var R = window.dgReklam, B = window.dgReklamBilesen;
  if (!R || !B || !R.ciz) { return; }
  var KOK = document.documentElement.dataset.kok || './';
  var kac = B.kac;
  var ik = function (i) { return '<i class="fa-solid ' + i + '" aria-hidden="true"></i>'; };
  var url = function (p) { return /^(https?:|data:|\/)/.test(p || '') ? p : KOK + p; };
  var bg = function (k) { return k.gorsel ? ' style="background-image:url(\'' + url(k.gorsel) + '\')"' : ''; };
  var seviye = function (s) { return /orta/i.test(s) ? 2 : /ileri/i.test(s) ? 3 : 1; };

  /* Egzersiz kartı: .ex-card > .ex-media (kategori, seviye, ekipman) + .ex-body (başlık, özet, alt satır) */
  function egzersiz(k, o) {
    var lv = seviye(k.seviye);
    var h = '<div class="ex-card"><div class="ex-media"' + bg(k) + '><span class="ex-cat">' + kac(k.kategori || '') + '</span>' +
      '<span class="ex-level lv' + lv + '"><span class="ex-pips"><i></i><i></i><i></i></span>' + kac(k.seviye || '') + '</span>' +
      (k.ekipman ? '<div class="ex-tags"><span class="ex-tag">' + ik('fa-dumbbell') + ' ' + kac(k.ekipman) + '</span></div>' : '') + '</div>' +
      '<div class="ex-body"><h3><a class="kyt-link" ' + B.bag(k) + '>' + kac(k.baslik) + '</a></h3><p>' + kac(k.metin) + '</p>' +
      '<div class="ex-foot"><span class="meta">' + ik('fa-clock') + ' ' + kac(k.sure || '') + '</span><span class="go">' + kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right') + '</span></div></div></div>';
    return B.susle(h, k, o, '.ex-foot');
  }
  /* Program kartı: .pr-card > .pr-media (hedef, seviye, etiketler) + .pr-body (başlık, özet, hafta omurgası, plan, alt satır) */
  function program(k, o) {
    var lv = seviye(k.seviye), hafta = parseInt(k.hafta, 10) || 4, omurga = '';
    for (var i = 0; i < hafta; i++) { omurga += '<span class="pr-week"></span>'; }
    var h = '<div class="pr-card"><div class="pr-media"' + bg(k) + '><span class="pr-goal">' + kac(k.hedefEtiket || '') + '</span>' +
      '<span class="pr-level lv' + lv + '"><span class="pr-pips"><i></i><i></i><i></i></span>' + kac(k.seviye || '') + '</span>' +
      '<div class="pr-tags"><span class="pr-tag"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ' + kac(k.hafta || '') + '</span>' +
      (k.ekipman ? '<span class="pr-tag">' + ik('fa-person') + ' ' + kac(k.ekipman) + '</span>' : '') + '</div></div>' +
      '<div class="pr-body"><h3><a class="kyt-link" ' + B.bag(k) + '>' + kac(k.baslik) + '</a></h3><p>' + kac(k.metin) + '</p>' +
      '<div class="pr-spine" aria-hidden="true">' + omurga + '</div><div class="pr-plan">' + ik('fa-calendar-week') + ' ' + kac(k.plan || '') + '</div>' +
      '<div class="pr-foot"><span class="meta">' + ik('fa-bullhorn') + ' Marka iş birliği</span><span class="go">' + kac(k.cta || 'Programı Aç') + ' ' + ik('fa-arrow-right') + '</span></div></div></div>';
    return B.susle(h, k, o, '.pr-foot');
  }
  /* Challenge kartı: .cc-card (fotoğraf zemin) > tip rozeti + içerik (ad, özet, ödül satırı, eylem) */
  function challenge(k, o) {
    var h = '<div class="cc-card rk-cc"' + (k.gorsel ? ' style="min-height:300px;background-image:url(\'' + url(k.gorsel) + '\')"' : '') + '>' +
      '<span class="cm-len">' + ik(k.tipIkon || 'fa-bolt') + ' ' + kac(k.tipEtiket || '') + '</span>' +
      '<div class="rk-cc-ic"><b class="rk-cc-ad">' + kac(k.baslik) + '</b><p class="rk-cc-ozet">' + kac(k.metin) + '</p>' +
      '<p class="rk-cc-odul">' + ik('fa-gift') + ' ' + kac(k.odul || '') + (k.gun ? ' · ' + kac(k.gun) : '') + '</p>' +
      '<a class="btn btn-primary rk-cc-eylem" ' + B.bag(k) + '>' + ik('fa-plus') + ' ' + kac(k.cta || 'Katıl ve başla') + '</a></div></div>';
    return B.susle(h, k, o, '.rk-cc-eylem');
  }
  /* Klon kart (16 Ara, 2. tur; her sayfada native): listenin İLK organik kartı kopyalanır, görseli, başlığı, özeti ve bağları kreatifle
     değişir; kayıt kimliği, kaydet/beğen düğmeleri ve organik meta (etiket, puan, seviye, avatar) kopyadan çıkar. Böylece native kart
     hangi listede olursa olsun o listenin kartı gibi görünür (Gastro "native = organik kart anatomisi"). Organik kart yoksa konsept kartı. */
  var ATIL = /(^|-)(save|kaydet|fav|favori|like|begen|badge|rozet|chip|tag|tags|pill|stat|stats|meta|rating|puan|avatar|pips|level|seviye|lv\d|ex-level|ex-tags|count|sayac)($|-)/;
  function atilirMi(e) { return e.tagName === 'BUTTON' || [].some.call(e.classList, function (c) { return ATIL.test(c); }); }
  function klon(k, o) {
    var kap = o.liste;
    var org = kap && [].filter.call(kap.children, function (c) { return c.tagName !== 'TEMPLATE' && !c.hasAttribute('data-rk-birim') && c.offsetHeight > 0; })[0];
    if (!org) { return B.kart.konsept(k, o); }
    var c = org.cloneNode(true), oT = [org].concat([].slice.call(org.querySelectorAll('*'))), cT = [c].concat([].slice.call(c.querySelectorAll('*')));
    /* Görsel: ilk <img> ya da arka plan görseli olan ilk öğe (hesaplanmış stil organik karttan okunur) */
    var img = c.querySelector('img'), gorselOk = false;
    if (img && k.gorsel) { img.src = url(k.gorsel); img.removeAttribute('srcset'); img.alt = ''; gorselOk = true; }
    for (var i = 0; !gorselOk && k.gorsel && i < oT.length; i++) {
      if (/url\(/.test(getComputedStyle(oT[i]).backgroundImage)) { cT[i].style.backgroundImage = 'url(\'' + url(k.gorsel) + '\')'; cT[i].style.backgroundSize = 'cover'; cT[i].style.backgroundPosition = 'center'; gorselOk = true; }
    }
    cT.forEach(function (e) {
      ['id', 'data-kayit', 'data-slug', 'data-git', 'data-id', 'onclick', 'aria-describedby', 'aria-labelledby'].forEach(function (a) { e.removeAttribute(a); });
    });
    [].slice.call(c.querySelectorAll('*')).forEach(function (e) { if (e.isConnected !== false && c.contains(e) && atilirMi(e)) { e.remove(); } });
    var bas = c.querySelector('h2,h3,h4,h5') || c.querySelector('b,strong');
    if (bas) { var ba = bas.querySelector('a'); (ba || bas).textContent = k.baslik || ''; }
    var p = [].filter.call(c.querySelectorAll('p'), function (e) { return !bas || !bas.contains(e); })[0];
    if (p) { p.textContent = k.metin || ''; }
    var cta = [].filter.call(c.querySelectorAll('[class*="go"],[class*="cta"],[class*="more"]'), function (e) { return e.children.length <= 1 && e.textContent.trim().length < 30; })[0];
    if (cta) { cta.innerHTML = kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right'); }
    /* Bağlar: hepsi kreatifin hedefine (B.bag: iç hedef aynı sekmede, dış hedef yeni sekmede, rel=sponsored) */
    var ornek = document.createElement('template'); ornek.innerHTML = '<a ' + B.bag(k) + '></a>';
    var ab = ornek.content.firstChild;
    [c].concat([].slice.call(c.querySelectorAll('a'))).forEach(function (a) {
      if (a.tagName !== 'A') { return; }
      ['href', 'target', 'rel'].forEach(function (x) { a.removeAttribute(x); });
      [].forEach.call(ab.attributes, function (x) { a.setAttribute(x.name, x.value); });
    });
    c.classList.add('rk-klon');
    return B.susle(c.outerHTML, k, o);
  }
  var KART = { egzersiz: egzersiz, program: program, challenge: challenge, klon: klon };
  var native = function (k, o) { return (KART[k.kart] || B.native)(k, o); };
  window.dgFitNative = native; /* fit-baslat.js satır tamamlayıcı aynı kart çizicisini kullanır */
  ['EK-FEED', 'PL-FEED', 'CM-FEED', 'GN-FEED', 'AS-FEED', 'ED-FEED', 'SL-FEED', 'RT-FEED', 'AN-FEED', 'SB-FEED'].forEach(function (kod) { R.ciz(kod, native); });
})();
