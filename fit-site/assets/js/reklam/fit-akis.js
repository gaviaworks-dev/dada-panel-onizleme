/* DadaFit reklam akışı (17 Ara 2026) · kart listelerinde reklamın TEK yerleşim motoru. reklam.js yükler, yalnız reklam açıkken çalışır.
   Eskiden üç ayrı kod aynı ızgaraya kart ekliyordu (reklam.js native yerleri, fit-baslat.js satır tamamlayıcı, FIT_PAGI sayfa boyu); biri
   öbürünün hesabını bozunca ortada delik kalıyordu. Artık tek kural var:
   1) Hücre hesabı: organik kart + native = tam satır. Native sayısı son satırın eksiğidir (k sütunda k − n mod k). Satır zaten tamsa ve liste
      uzunsa (≥ 3 satır, en çok 3 sütun) bir satır dolusu native satırlara dağılır. Native hep satır SONUNA oturur, organik sıra değişmez.
   2) Banner: yalnız TAM satırların arasına, kabın bütün genişliğinde (grid-column 1 / -1). 3+ sütunda 2, 2 sütunda 3 satırda bir; iki satırlık
      listede tek ara. Listenin başına ve sonuna konmaz, listede en çok 3. Tek sütunda (telefon, soru-cevap, sözlük) karta göre eşit aralık.
   3) Seçim: aynı kreatif sayfada bir kez; aynı marka önce hiç görünmemişlerden sonra. Sayfanın markası (kurallar.sayfaMarka) öne alınır.
   4) Yeniden yerleşim: süzgeç, sıralama, sayfa (fit-liste-cizildi), sütun sayısı değişince hepsi sökülüp yeniden kurulur.
   5) Zemin: bölüm arasındaki reklam ayrı bant açmaz; komşu bölümün zeminini alır (zeminKur), dolgusu da ona göre kısalır. */
(function () {
  'use strict';
  var d = document, R = window.dgReklam;
  if (!R || window.dgReklamAkis) { return; }
  var listeler = [], acik = false;
  var gorunur = function (e) { return e.getClientRects().length > 0; };
  var bizim = function (e) { return e.hasAttribute('data-rk-birim'); };
  var veri = function () { return window.DG_REKLAM_VERI; };
  var ana = function () { return d.getElementById('pageMain') || d.querySelector('main') || d.body; };
  var dugum = function (h) { var t = d.createElement('template'); t.innerHTML = String(h || '').trim(); return t.content.firstElementChild; };

  function kolon(g) {
    var s = getComputedStyle(g);
    if (!gorunur(g)) { return 0; }
    if (/grid/.test(s.display)) { return /column/.test(s.gridAutoFlow) ? 0 : Math.max(1, s.gridTemplateColumns.split(' ').filter(function (x) { return x && x !== 'none'; }).length); }
    /* Yatay kayan şerit (telefonda drag-scroll) satır değildir: içine banner girmez */
    if (/flex/.test(s.display) && s.flexWrap === 'nowrap' && /row/.test(s.flexDirection)) { return 0; }
    return 1;
  }
  /* ── Havuz: alanın kendi havuzu, sonra genel havuz; sayfada izinli olanlar ── */
  function havuz(kod, genel) {
    var V = veri(), izin = window.dgReklamIzinli || function () { return true; }, h = [];
    [].concat(V.alanlar[kod] || [], V.alanlar[genel] || []).filter(izin).forEach(function (x) { if (!h.some(function (y) { return y.id === x.id; })) { h.push(x); } });
    return window.dgReklamTercih ? window.dgReklamTercih('-FEED', h) : h;
  }
  function sayfada() {
    var s = { id: {}, banner: {}, native: {} };
    [].forEach.call(d.querySelectorAll('[data-rk-birim]'), function (e) {
      if (e.closest('[data-rk-side-pair],.rk-std')) { return; }
      var x = e.hasAttribute('data-rk-kreatif') ? e : e.querySelector('[data-rk-kreatif]'), m = e.hasAttribute('data-rk-marka') ? e : e.querySelector('[data-rk-marka]');
      if (x) { s.id[x.getAttribute('data-rk-kreatif')] = 1; }
      if (m) { var a = m.getAttribute('data-rk-marka'), t = e.hasAttribute('data-native-sponsor') ? 'native' : 'banner'; s[t][a] = (s[t][a] || 0) + 1; }
    });
    return s;
  }
  function sec(h, adet, tur, haric) {
    var s = sayfada(), cik = [], bas = window.dgReklamTercihMarka ? window.dgReklamTercihMarka() || [] : [];
    for (var i = 0; i < adet; i++) {
      var en = null, puan = Infinity;
      h.forEach(function (x, j) {
        if (s.id[x.id] || cik.indexOf(x) >= 0 || cik.some(function (c) { return c.marka === x.marka; }) && h.length > adet + 3) { return; }
        /* sayfanın kendi markası başka türde göründü diye geri düşmez (hareket: Decathlon, program: Proteinocean) */
        var p = (s[tur][x.marka] || 0) * 100 + (bas.indexOf(x.marka) >= 0 ? 0 : ((s.banner[x.marka] || 0) + (s.native[x.marka] || 0)) * 40) + (haric && haric.indexOf(x.marka) >= 0 ? 70 : 0) + j;
        if (p < puan) { puan = p; en = x; }
      });
      if (!en) { break; }
      cik.push(en); s[tur][en.marka] = (s[tur][en.marka] || 0) + 1;
    }
    return cik;
  }
  function isaretle(el, kod, k) {
    el.setAttribute('data-rk-birim', kod); el.setAttribute('data-rk-akis', '');
    if (k.id) { el.setAttribute('data-rk-kreatif', k.id); }
    if ((veri().markalar[k.marka] || {}).demo) { el.classList.add('rk-demo'); }
    return el;
  }
  function bannerCiz(k) {
    var el = dugum(window.dgReklamBilesen.t1(k, { kod: 'GN-ARA' }));
    if (!el) { return null; }
    el.classList.add('rk-ara');
    return isaretle(el, 'GN-ARA', k);
  }

  /* ── 1 ve 2 · Yer hesabı (saf işlev): n organik kart, k sütun → native ve banner yerleri ── */
  function plan(n, k, o) {
    var p = { native: [], banner: [] }, i;
    if (n < 1 || k < 1) { return p; }
    if (k === 1) {
      if (n < 4) { return p; }
      var b = Math.min(o.satir && n > 40 ? 4 : 3, Math.max(1, Math.floor(n / 5))), ad = o.satir && n > 40 ? 24 : n / (b + 1);
      for (i = 1; i <= b; i++) { p.banner.push(Math.round(ad * i)); }
      var m1 = !o.native ? 0 : n >= 10 ? 2 : 1;
      /* native, banner aralıklarının ortasına: banner ile bitişmez */
      if (m1) { p.native.push(Math.round((p.banner[p.banner.length - 1] + Math.min(n, p.banner[p.banner.length - 1] + ad)) / 2)); }
      if (m1 > 1) { p.native.unshift(Math.max(1, Math.round(p.banner[0] / 2))); }
      p.native = p.native.filter(function (x) { return x <= n && p.banner.indexOf(x) < 0; });
      if (!o.banner) { p.banner = []; }
      return p;
    }
    var r = n % k, m = r ? k - r : 0;
    if (m && (m > n || (m > 2 && n < 2 * k))) { m = 0; }
    if (!r && o.uzat && k <= 3 && n >= 3 * k) { m = k; }
    if (!o.native) { m = 0; }
    var satir = Math.floor((n + m) / k), son = {};
    for (i = 0; i < m; i++) { var s = Math.min(satir - 1, m === 1 ? 0 : Math.round(i * (satir - 1) / (m - 1))); son[s] = (son[s] || 0) + 1; }
    /* organik sırası: her satırın sonundaki native sayısı kadar organik eksilir */
    var gecen = 0;
    for (i = 0; i < satir; i++) { gecen += k - (son[i] || 0); for (var j = 0; j < (son[i] || 0); j++) { p.native.push(gecen); } if (o.banner) { p['s' + i] = gecen; } }
    if (o.banner && satir >= 2 && (n + m) % k === 0 || o.banner && satir >= 2) {
      var adim = k >= 3 ? 2 : 3;
      for (i = adim; i < satir && p.banner.length < 3; i += adim) { p.banner.push(p['s' + (i - 1)]); }
      if (!p.banner.length) { p.banner.push(p.s0); }
    }
    return p;
  }

  function sayim(g) { return [].filter.call(g.children, function (e) { return e.tagName !== 'TEMPLATE' && !bizim(e) && gorunur(e); }).length; }
  function sok(L) { [].forEach.call(L.el.querySelectorAll(':scope > [data-rk-akis]'), function (e) { e.remove(); }); }
  function duzen(L) {
    if (L.mesgul) { return; }
    L.mesgul = true;
    sok(L);
    var g = L.el, k = L.k = kolon(g);
    var org = [].filter.call(g.children, function (e) { return e.tagName !== 'TEMPLATE' && !bizim(e) && gorunur(e); });
    var gen = g.clientWidth, tam = k > 1 ? org.filter(function (e) { return e.offsetWidth > gen * 0.92; }) : [];
    if (k && org.length && !tam.length && window.dgFitNative) {
      var satirListe = g.matches('.sz-card,.qa-list');
      var yuk = org.length ? org[0].offsetHeight : 0;
      var p = plan(org.length, k, { native: L.native, banner: L.banner && (satirListe || yuk > 150), uzat: L.uzat && !(L.pagi && L.pagi.sayfaSayisi() > 1), satir: satirListe });
      var nk = sec(havuz(L.kod, 'GN-FEED'), p.native.length, 'native'), bk = sec(havuz('GN-T1', 'GN-T1'), p.banner.length, 'banner', nk.map(function (x) { return x.marka; }));
      var yer = [];
      p.native.forEach(function (y, i) { if (nk[i]) { var el = dugum(window.dgFitNative(nk[i], { kod: L.kod, liste: g, sira: y })); if (el) { yer.push({ y: y, s: 0, el: isaretle(el, L.kod, nk[i]) }); } } });
      p.banner.forEach(function (y, i) { if (bk[i]) { var el = bannerCiz(bk[i]); if (el) { yer.push({ y: y, s: 1, el: el }); } } });
      /* sondan başa eklenir: aynı yerde önce native (satır sonu), ardından banner */
      yer.sort(function (a, b) { return b.y - a.y || b.s - a.s; }).forEach(function (x) { org[x.y - 1].after(x.el); });
    }
    L.say = org.length;
    L.mesgul = false;
    yiginSonra();
    if (R.yogunluk) { R.yogunluk(); }
  }
  var kare = 0, bekleyen = [];
  function sonra(L) { if (bekleyen.indexOf(L) < 0) { bekleyen.push(L); } if (!kare) { kare = requestAnimationFrame(function () { kare = 0; var b = bekleyen; bekleyen = []; if (acik) { b.forEach(duzen); } }); } }

  function ekle(el, o) {
    if (listeler.some(function (L) { return L.el === el; })) { return; }
    var L = { el: el, kod: o.kod || 'GN-FEED', native: o.native !== false, banner: !!o.banner, uzat: !!o.uzat, k: 0, mesgul: false };
    Object.defineProperty(L, 'pagi', { get: function () { return el.fitPagi || null; } });
    L.g = new MutationObserver(function (q) {
      if (q.some(function (r) { if (r.type === 'attributes') { return r.target.parentElement === el && !bizim(r.target) && r.target.tagName !== 'TEMPLATE' && L.say !== sayim(el); } return [].concat([].slice.call(r.addedNodes), [].slice.call(r.removedNodes)).some(function (n) { return n.nodeType === 1 && !bizim(n) && n.tagName !== 'TEMPLATE'; }); })) { sonra(L); }
    });
    /* Süzgeç kartları silmeden gizliyorsa (style / hidden / class) görünen sayı değişir: yeniden yerleşir */
    L.g.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'hidden', 'class'] });
    L.ro = 'ResizeObserver' in window ? new ResizeObserver(function () { if (kolon(el) !== L.k) { sonra(L); } }) : null;
    if (L.ro) { L.ro.observe(el); }
    listeler.push(L);
    if (acik) { duzen(L); }
    return L;
  }
  /* Yarım satır bırakan öbür kart ızgaraları: yalnız native ile tamamlanır (banner yok) */
  function yarimlar() {
    var kok = ana();
    [].forEach.call(kok.querySelectorAll('*'), function (g) {
      if (g.hasAttribute('data-fit-pagi') || g.hasAttribute('data-rk-dolgusuz') || listeler.some(function (L) { return L.el === g; }) || g.closest('[data-rk-birim],.rk-sar,.rk-slot,header,footer,nav,dialog,form,[hidden]') || !gorunur(g)) { return; }
      var k = kolon(g), w = g.clientWidth;
      if (k < 2) { return; }
      var c = [].filter.call(g.children, function (e) { return e.tagName !== 'TEMPLATE' && gorunur(e); });
      var kart = c.filter(function (e) { return e.offsetHeight > 100 && e.offsetWidth < w * 0.6 && e.querySelector('h2,h3,h4,b,strong'); });
      if (kart.length < 2 || kart.length < c.length || kart.length % k === 0) { return; }
      /* yalnız görselli içerik kartları: sayaç, sertifika, kaynak gibi kutuların yanına reklam kartı girmez (onları fit-ortak.js izgaraKur tamamlar) */
      if (!kart[0].querySelector('img,[class*="media"],[class*="-fig"],.rt-motif') && !/url\(/.test(getComputedStyle(kart[0]).backgroundImage)) { return; }
      ekle(g, { kod: 'GN-FEED', banner: false });
    });
  }

  /* ── Ana sayfa akışı: bölümler arasında iki geniş reklam birimi en çok bu kadar uzaklaşır; arası uzunsa bölüm sınırına banner girer ── */
  function bolumArasi() {
    [].forEach.call(d.querySelectorAll('[data-rk-bolum-arasi]'), function (e) { e.remove(); });
    var m = ana(); if (!m.querySelector('#vitrin') || !m.querySelector('#salonlar')) { return; }
    var S = [].filter.call(m.children, function (e) { return e.tagName !== 'TEMPLATE' && gorunur(e) && e.offsetHeight > 60; }), son = 0, say = 0, aralik = innerWidth < 768 ? 2600 : 1500;
    S.forEach(function (e, i) {
      if (bizim(e)) { son = e.getBoundingClientRect().bottom + scrollY; return; }
      var alt = e.getBoundingClientRect().bottom + scrollY, n = S[i + 1];
      if (!n || bizim(n) || say >= 4 || i === 0 || alt - son < aralik * 0.75) { return; }
      /* sıradaki basılı reklam yakınsa (bir bölüm sonra) araya girilmez */
      var nn = S[i + 2]; if (nn && bizim(nn) && n.offsetHeight < aralik * 0.5) { return; }
      var k = sec(havuz('GN-T1', 'GN-T1'), 1, 'banner')[0], el = k && bannerCiz(k); if (!el) { return; }
      el.classList.remove('rk-ara'); el.removeAttribute('data-rk-birim'); el.removeAttribute('data-rk-akis');
      var sar = d.createElement('div'); sar.className = 'wrap rk-sar'; sar.setAttribute('data-rk-birim', 'GN-ARA'); sar.setAttribute('data-rk-bolum-arasi', ''); sar.appendChild(el);
      e.after(sar); son = alt; say++;
    });
  }

  /* ── 5 · Zemin ── */
  var saydam = /^(transparent|rgba\(\d+, \d+, \d+, 0\))$/;
  function zemin(e) {
    for (var x = e; x && x !== d.documentElement; x = x.parentElement) {
      var s = getComputedStyle(x);
      if (x !== d.body && /url\(|gradient/.test(s.backgroundImage)) { return null; }
      if (!saydam.test(s.backgroundColor)) { return s.backgroundColor; }
      if (x === e) { /* bölüm zeminsiz ama içindeki tam genişlik kap boyalı olabilir */
        var ic = [].filter.call(x.children, function (c) { return gorunur(c) && c.offsetWidth >= x.clientWidth * 0.98 && !saydam.test(getComputedStyle(c).backgroundColor); }).pop();
        if (ic && ic.offsetHeight > x.offsetHeight * 0.6) { return getComputedStyle(ic).backgroundColor; }
      }
    }
    return 'rgb(255, 255, 255)';
  }
  function parlak(c) { var m = (c || '').match(/[\d.]+/g); return m && (+m[0] + +m[1] + +m[2]) / 3 > 215; }
  function komsu(e, yon) { var x = e[yon]; while (x && (x.tagName === 'TEMPLATE' || /^(SCRIPT|STYLE|LINK)$/.test(x.tagName) || !gorunur(x) || x.offsetHeight < 24 || bizim(x) || /fixed|absolute/.test(getComputedStyle(x).position))) { x = x[yon]; } return x; }
  function dolgu(e, uc) { if (!e) { return 0; } var v = parseFloat(getComputedStyle(e)[uc === 'ust' ? 'paddingTop' : 'paddingBottom']) || 0, c = uc === 'ust' ? e.firstElementChild : e.lastElementChild; return v || (c && gorunur(c) ? parseFloat(getComputedStyle(c)[uc === 'ust' ? 'paddingTop' : 'paddingBottom']) || 0 : 0); }
  /* 6) Yığın: araya içerik girmeden art arda iki geniş reklam ya da 0,75 ekran içinde aynı markanın iki geniş birimi yan yana durmaz.
     Sonradan konan (önce akış bandı GN-ARA, yoksa alttaki) gizlenir. Silinmez: genişlik ya da süzgeç değişince karar baştan verilir. */
  function yiginCoz() {
    if (!acik) { return; }
    [].forEach.call(d.querySelectorAll('[data-rk-yigin-gizli]'), function (e) { e.removeAttribute('data-rk-yigin-gizli'); });
    var m = ana(), w = m.clientWidth, ekran = innerHeight * 0.75;
    var U = [].filter.call(m.querySelectorAll('[data-rk-birim]'), function (e) {
      return !e.parentElement.closest('[data-rk-birim]') && gorunur(e) && !/^STD-/.test(e.getAttribute('data-rk-birim')) && e.offsetHeight > 90 && e.offsetWidth > w * 0.55;
    }).map(function (e) {
      var r = e.getBoundingClientRect(), ic = e.hasAttribute('data-rk-marka') ? e : e.querySelector('[data-rk-marka]'), cs = getComputedStyle(e);
      return { e: e, ust: r.top + parseFloat(cs.paddingTop), alt: r.bottom - parseFloat(cs.paddingBottom), marka: ic ? ic.getAttribute('data-rk-marka') : '', ara: e.getAttribute('data-rk-birim') === 'GN-ARA' };
    }).sort(function (a, b) { return a.ust - b.ust; });
    for (var i = 1; i < U.length; i++) {
      var a = U[i - 1], b = U[i], ara = b.ust - a.alt;
      if (ara < 100 || (a.marka && a.marka === b.marka && ara < ekran)) {
        var git = a.ara && !b.ara ? a : b;
        git.e.setAttribute('data-rk-yigin-gizli', '');
        U.splice(U.indexOf(git), 1); i = Math.max(0, i - 2);
      }
    }
  }
  /* 7) Yazı markası levhasına sığar: kutu görünür olunca (ya da genişliği değişince) ölçülür, taşıyorsa punto küçülür */
  var levhaRO = 'ResizeObserver' in window ? new ResizeObserver(function (q) { q.forEach(function (x) { sigdir(x.target); }); }) : null;
  function sigdir(kap) {
    var w = kap.querySelector(':scope > .rk-wordmark'); if (!w || !kap.clientWidth) { return; }
    w.style.removeProperty('font-size');
    var cs = getComputedStyle(kap), yer = kap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), r = d.createRange(); r.selectNodeContents(w);
    var en = r.getBoundingClientRect().width * 1.08;
    if (en > yer && yer > 10) { w.style.setProperty('font-size', Math.max(7, Math.floor(parseFloat(getComputedStyle(w).fontSize) * yer / en * 0.97 * 10) / 10) + 'px', 'important'); }
  }
  function levhalar() { [].forEach.call(d.querySelectorAll('.rk-wordmark'), function (w) { var k = w.parentElement; if (k.matches('.rk-native-wordmark')) { return; } sigdir(k); if (levhaRO) { levhaRO.observe(k); } }); }
  d.addEventListener('dg-reklam-degisti', function () { setTimeout(levhalar, 60); setTimeout(levhalar, 900); });

  var yZaman = 0;
  /* Kardeşin alt dolgusu yalnız GÖRÜNMEZ kapsa boşluktur; zeminli ya da çerçeveli kartta dolgu kartın içindedir */
  function icPay(o) {
    var p = 0;
    for (var e = o; e && gorunur(e); e = e.lastElementChild) {
      var s = getComputedStyle(e);
      if (s.backgroundImage !== 'none' || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor) || parseFloat(s.borderBottomWidth) > 0) { break; }
      p += parseFloat(s.paddingBottom) || 0;
    }
    return p;
  }
  /* Vitrin, pano ve fit-int birimlerinin kendi üst boşluğu yoktur; boşluğu olmayan bir kardeşin ardına konduğunda karta yapışıyordu
     (hareket-rehberi, programlar-merkezi…). Aradaki gerçek boşluk 16 pikselden azsa bölüm aralığı verilir. */
  function aralik() {
    [].forEach.call(d.querySelectorAll('.rk-vitrin,.rk-pano,.rk-fit-int'), function (e) {
      if (e.hasAttribute('data-rk-ara')) { e.removeAttribute('data-rk-ara'); e.style.marginTop = ''; }
      if (!gorunur(e) || e.matches('.rk-sar')) { return; }
      var o = e.previousElementSibling;
      while (o && (!gorunur(o) || /absolute|fixed/.test(getComputedStyle(o).position))) { o = o.previousElementSibling; }
      if (!o) { return; }
      var bo = e.getBoundingClientRect(), oo = o.getBoundingClientRect(), bos = bo.top - oo.bottom;
      if (bos < -2 || oo.right <= bo.left + 4 || oo.left >= bo.right - 4) { return; }   /* yan yana duran birim */
      if (bos + icPay(o) < 16) { e.setAttribute('data-rk-ara', ''); e.style.marginTop = (innerWidth < 641 ? 24 : 32) + 'px'; }
    });
  }
  function yiginSonra() { clearTimeout(yZaman); yZaman = setTimeout(function () { yiginCoz(); aralik(); }, 60); }

  function zeminKur() {
    [].forEach.call(d.querySelectorAll('.rk-sar[data-rk-birim]'), function (e) {
      if (!gorunur(e) || e.classList.contains('rk-govdede')) { return; }
      var ust = komsu(e, 'previousElementSibling'), alt = komsu(e, 'nextElementSibling');
      var zu = ust && zemin(ust), za = alt && zemin(alt), herou = !!(ust && (ust.matches('[data-rk-hero],.rk-hero') || ust.querySelector(':scope > [data-rk-hero]')));
      var ustten = !herou && zu && parlak(zu), renk = ustten ? zu : za && parlak(za) ? za : zemin(e.parentElement) || 'rgb(255, 255, 255)';
      if (!parlak(renk)) { renk = 'rgb(255, 255, 255)'; }
      e.style.setProperty('--rk-zemin', renk);
      /* Aynı zeminde dolgu bir kez: komşunun kendi alt/üst boşluğu varsa reklamınki düşer */
      var du = zu === renk ? dolgu(ust, 'alt') : 0, da = za === renk ? dolgu(alt, 'ust') : 0;
      e.style.paddingTop = (du >= 24 ? 0 : 32) + 'px';
      e.style.paddingBottom = (da >= 24 ? 0 : du >= 24 ? Math.min(du, 64) : 32) + 'px';
    });
  }

  window.dgReklamAkis = {
    plan: plan, ekle: ekle,
    /* Sayfalanan listede sayfa başına ayrılan native hücresi; reklam sayfa SAYISINI değiştirecekse 0 (FIT_PAGI sorar) */
    pay: function (el, toplam, boy) { return acik && listeler.some(function (L) { return L.el === el && L.native; }) && toplam > boy && Math.ceil(toplam / (boy - 1)) === Math.ceil(toplam / boy) ? 1 : 0; },
    kur: function () { acik = true; listeler.forEach(duzen); },
    bitir: function () { if (window.FIT_IZGARA) { window.FIT_IZGARA.sifirla(); } yarimlar(); bolumArasi(); yiginCoz(); aralik(); zeminKur(); setTimeout(function () { yiginCoz(); aralik(); zeminKur(); }, 450); },
    sok: function () {
      acik = false;
      listeler.forEach(function (L) { sok(L); L.g.disconnect(); if (L.ro) { L.ro.disconnect(); } });
      listeler = []; bekleyen = [];
      [].forEach.call(d.querySelectorAll('[data-rk-akis],[data-rk-bolum-arasi]'), function (e) { e.remove(); });
    },
    ac: function () { acik = true; },
    duzen: function () { if (acik) { listeler.forEach(duzen); } }
  };
  d.addEventListener('fit-liste-cizildi', function () { if (acik) { listeler.forEach(duzen); } });
  window.addEventListener('load', function () { if (acik) { setTimeout(function () { yiginCoz(); aralik(); zeminKur(); }, 700); } });
})();
