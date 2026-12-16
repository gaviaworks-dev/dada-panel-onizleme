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
      (k.tipEtiket ? '<span class="cm-len">' + ik(k.tipIkon || 'fa-bolt') + ' ' + kac(k.tipEtiket) + '</span>' : '') +
      '<div class="rk-cc-ic"><b class="rk-cc-ad">' + kac(k.baslik) + '</b><p class="rk-cc-ozet">' + kac(k.metin) + '</p>' +
      (k.odul ? '<p class="rk-cc-odul">' + ik('fa-gift') + ' ' + kac(k.odul) + (k.gun ? ' · ' + kac(k.gun) : '') + '</p>' : '') +
      '<a class="btn btn-primary rk-cc-eylem" ' + B.bag(k) + '>' + ik(k.odul ? 'fa-plus' : 'fa-arrow-right') + ' ' + kac(k.cta || 'Katıl ve başla') + '</a></div></div>';
    return B.susle(h, k, o, '.rk-cc-eylem');
  }
  /* Klon kart (16 Ara, 2. tur; her sayfada native): listenin İLK organik kartı kopyalanır, görseli, başlığı, özeti ve bağları kreatifle
     değişir; kayıt kimliği, kaydet/beğen düğmeleri ve organik meta (etiket, puan, seviye, avatar) kopyadan çıkar. Böylece native kart
     hangi listede olursa olsun o listenin kartı gibi görünür (Gastro "native = organik kart anatomisi"). Organik kart yoksa konsept kartı. */
  var ATIL = /(^|-)(save|kaydet|fav|favori|like|begen|badge|rozet|chip|tag|tags|pill|stat|stats|meta|rating|puan|avatar|pips|level|seviye|lv\d|ex-level|ex-tags|count|sayac|partner|brans|status|durum|fiyat|actions|dist|olcu|olcu2|yer|akt|km|motif-ik)($|-)/;  /* rota kartı: ölçü, konum, aktivite, km (16.12.2026) */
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
    /* Organik kartın görseli yer tutucuysa (ikonlu boş medya) kreatifin görseli medya alanına basılır: sponsorlu kartta yer tutucu kalmaz */
    if (!gorselOk && k.gorsel) {
      var med = c.querySelector('[class*="media"],[class*="fig"],[class*="gorsel"],[class*="thumb"],.bg,.rt-motif');
      if (med) { med.style.backgroundImage = 'url(\'' + url(k.gorsel) + '\')'; med.classList.add('rk-klon-gorsel'); gorselOk = true; }
    }
    cT.forEach(function (e) {
      ['id', 'data-kayit', 'data-slug', 'data-git', 'data-id', 'onclick', 'aria-describedby', 'aria-labelledby'].forEach(function (a) { e.removeAttribute(a); });
    });
    [].slice.call(c.querySelectorAll('*')).forEach(function (e) { if (c.contains(e) && atilirMi(e)) { e.remove(); } /* klon belgeye bağlı değil: isConnected hep false, denetim c.contains ile */ });
    var bas = c.querySelector('h2,h3,h4,h5') || c.querySelector('b,strong');
    if (bas) { var ba = bas.querySelector('a'); (ba || bas).textContent = k.baslik || ''; }
    var p = [].filter.call(c.querySelectorAll('p'), function (e) { return !bas || !bas.contains(e); })[0];
    if (p) { p.textContent = k.metin || ''; }
    /* CTA: sınıf ADI go/cta/more (alt dize değil: SVG'deki "mt-iz-golge" eşleşip yazı yola basılıyordu) */
    var cta = [].filter.call(c.querySelectorAll('[class]'), function (e) {
      return !e.closest('svg') && [].some.call(e.classList, function (x) { return /(^|-)(go|cta|more)($|-)/.test(x); }) && e.children.length <= 1 && e.textContent.trim().length < 30;
    })[0];
    /* Yedek: alt düğme (.btn; "Parkuru incele", "Detayı incele") organik metinle kalmasın */
    if (!cta) { cta = [].filter.call(c.querySelectorAll('a.btn,span.btn'), function (e) { return e.textContent.trim().length < 30; }).pop(); }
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
    /* Kimlik satırı kartın kökünde değil, başlığın gövdesinde (organik metinle aynı dolgu): kenara yapışmaz, kesilmez */
    var t2 = document.createElement('template'); t2.innerHTML = B.susle(c.outerHTML, k, o);
    var kart = t2.content.firstElementChild, kim = kart && kart.querySelector(':scope > .rk-native-kimlik'), bb = kart && kart.querySelector('h2,h3,h4,h5');
    var govde = bb && bb.parentElement !== kart ? bb.parentElement : null;
    if (kim && govde) { govde.appendChild(kim); }
    return kart ? kart.outerHTML : '';
  }
  /* Satır listesi native'i (16.12.2026 · Gastro/Diyet sözlüğündeki sponsorlu satır): sözlük terim satırı (.sz-item) ve soru-cevap
     satırı (.qa) kalıbında; açılır/kapanır düğme yerine kreatifin hedefine giden bağlantı. "Sponsorlu · Demo" hapı ve marka kimliği. */
  function satir(k, o) {
    var sz = o.liste.classList.contains('sz-card');
    var ic = '<span class="rk-satir-metin"><b>' + kac(k.baslik) + '</b><span>' + kac(k.metin || '') + '</span></span>' +
      '<span class="rk-satir-cta">' + kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right') + '</span>';
    var h = sz
      ? '<div class="sz-item rk-satir"><a class="sz-row rk-satir-bag" ' + B.bag(k) + '><span class="sr-ltr" aria-hidden="true">' + ik('fa-bullhorn') + '</span>' + ic + '</a></div>'
      : '<div class="qa rk-satir"><a class="qa-head rk-satir-bag" ' + B.bag(k) + '><span class="qa-ico">' + ik('fa-bullhorn') + '</span>' + ic + '</a></div>';
    return B.susle(h, k, o);
  }
  var KART = { egzersiz: egzersiz, program: program, challenge: challenge, klon: klon };
  /* Challenge ızgarası (.cc-card) klonlanmaz: organik kartın ilerleme çubuğu, "Katıldın" durumu ve "Devam et" eylemi sponsorlu
     karta taşınırdı (16.12.2026). Listede challenge kartı varsa her kreatif challenge kart kalıbıyla çizilir. */
  var native = function (k, o) {
    var L = o && o.liste && o.liste.classList ? o.liste : null;
    if (L && (L.classList.contains('sz-card') || L.classList.contains('qa-list'))) { return satir(k, o); }
    var cc = L && L.querySelector(':scope > .cc-card:not([data-rk-birim])');
    return (cc ? challenge : KART[k.kart] || B.native)(k, o);
  };
  window.dgFitNative = native; /* fit-baslat.js satır tamamlayıcı aynı kart çizicisini kullanır */
  ['EK-FEED', 'PL-FEED', 'CM-FEED', 'GN-FEED', 'AS-FEED', 'ED-FEED', 'SL-FEED', 'RT-FEED', 'AN-FEED', 'SB-FEED'].forEach(function (kod) { R.ciz(kod, native); });
})();

/* Ana sayfa modül sponsorları (16 Ara 2026, 3. tur). Beyar: "burda neden reklam modülü yok, olması lazım".
   Gastro ana sayfası: modülün içinde "Günün tarifi — [logo] Orkide sponsorluğunda" şeridi ve karuselin başında sponsorlu kutucuk.
   Fit'te: reklamsız her hub modülünün başlık açıklamasının altına "[logo] Marka sponsorluğunda · Demo" şeridi; tıklayınca
   markanın sponsorlu seçkisi (egzersiz-kutuphane-v1.html?secki=…) açılır. Rotalar'da ayrıca aktivite ızgarasına sponsorlu kutucuk.
   Izgara satırı bozulmaz: şerit akışta tek satırdır, kart sayısını değiştirmez. Reklam kapanınca hepsi kalkar. */
(function () {
  'use strict';
  var d = document, R = window.dgReklam, B = window.dgReklamBilesen;
  if (!R || !B || !d.getElementById('rotaVitrin')) { return; }
  var kac = B.kac;
  var MOD = { vitrin: ['decathlon', 'decathlon-kettlebell', 'Egzersizlerin ekipmanı'], donem: ['bauerfeind', 'bauerfeind-isinma', 'Dönemin ısınma rehberi'],
    antrenor: ['proteinocean', 'proteinocean-guc', 'Koçluk programlarının beslenme ortağı'], rotalar: ['asics', 'asics-kosu', 'Rotaların koşu ortağı'],
    challenge: ['erikli', 'erikli-kardiyo', 'Challenge su ortağı'], 'sehir-ligi': ['garmin', 'garmin-kardiyo', 'Şehir Ligi zaman ortağı'],
    kopru: ['solgar', 'solgar-kis', 'Köprünün sağlık ortağı'], enerji: ['therabody', 'therabody-toparlanma', 'Toparlanma ortağı'],
    uygulama: ['nike', null, 'Uygulamanın giyim ortağı'] };
  function bolum(id) {
    if (id === 'enerji') { var h = [].filter.call(d.querySelectorAll('section.sec h2'), function (x) { return /Enerjini hesapla/.test(x.textContent); })[0]; return h && h.closest('section'); }
    return d.getElementById(id);
  }
  function hedef(m, s) { return s ? 'egzersiz-kutuphane-v1.html?secki=' + s : m.site; }
  function kur() {
    [].forEach.call(d.querySelectorAll('.rk-modul-sp,.rk-rv-sp'), function (e) { e.remove(); });
    if (!R.durum().acik) { return; }
    var V = window.DG_REKLAM_VERI || {}, M = V.markalar || {};
    Object.keys(MOD).forEach(function (id) {
      var b = bolum(id), x = MOD[id], m = M[x[0]];
      if (!b || !m || b.querySelector('[data-rk-birim]')) { return; }
      var h2 = b.querySelector('h2'), sh = h2 && h2.closest('.sec-head'), p = sh || (h2 && h2.nextElementSibling && h2.nextElementSibling.tagName === 'P' ? h2.nextElementSibling : h2);
      if (!p) { return; }
      var dis = !x[1];
      var a = d.createElement('a');
      a.className = 'rk-modul-sp'; a.href = hedef(m, x[1]); a.setAttribute('data-rk-marka', x[0]);
      if (dis) { a.target = '_blank'; a.rel = 'sponsored noopener'; }
      a.style.setProperty('--sp-renk', m.renk || '#222');
      a.innerHTML = '<span class="rk-modul-sp-ust">' + kac(x[2]) + '</span><span class="rk-modul-sp-logo" lang="en">' + kac(m.kisaAd || m.ad) + '</span>' +
        '<span class="rk-modul-sp-yazi">sponsorluğunda</span>' + (m.demo ? '<span class="rk-modul-sp-demo">Demo</span>' : '') + '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
      a.setAttribute('aria-label', x[2] + ': ' + m.ad + ' sponsorluğunda (sponsorlu bağlantı)');
      p.insertAdjacentElement('afterend', a);
    });
    var akt = d.getElementById('rvAkt'), ma = M.asics;
    if (akt && ma && akt.children.length) {
      var t = d.createElement('a');
      t.className = 'rk-rv-sp'; t.href = hedef(ma, 'asics-kosu'); t.setAttribute('data-rk-marka', 'asics');
      t.innerHTML = '<span class="rk-rv-sp-logo" lang="en">ASICS</span><span class="rk-rv-sp-metin"><b>Koşu seçkisi</b><em>Sponsorlu' + (ma.demo ? ' · Demo' : '') + '</em></span>';
      akt.appendChild(t);
    }
  }
  var zam = 0;
  function planla() { clearTimeout(zam); zam = setTimeout(kur, 300); }
  d.addEventListener('dg-reklam-degisti', planla);
  var akt = d.getElementById('rvAkt');
  if (akt && window.MutationObserver) { new MutationObserver(function (l) { if (l.some(function (r) { return [].some.call(r.addedNodes, function (n) { return n.nodeType === 1 && !n.classList.contains('rk-rv-sp'); }); })) { planla(); } }).observe(akt, { childList: true }); }
  planla();
})();
