/* DadaFit sayfa çizicileri (16 Ara 2026). Yalnız reklam açıkken yüklenir (reklam.js → yerlesim satırı `betik: "fit"`).
   Native kartlar listenin KENDİ kart anatomisiyle çizilir (`klon`); yalnız challenge kartı (.cc-card) ayrı kalıptadır. Organik kart
   DOM'u değişmez; sponsorlu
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

  /* Challenge kartı: .cc-card (fotoğraf zemin) > tip rozeti + içerik (ad, özet, ödül satırı, eylem) */
  function challenge(k, o) {
    var h = '<div class="cc-card rk-cc"' + (k.gorsel ? ' style="min-height:300px;background-image:url(\'' + url(k.gorsel) + '\')"' : '') + '>' +
      (k.tipEtiket ? '<span class="cm-len">' + ik(k.tipIkon || 'fa-bolt') + ' ' + kac(k.tipEtiket) + '</span>' : '') +
      '<div class="rk-cc-ic"><b class="rk-cc-ad">' + kac(k.baslik) + '</b><p class="rk-cc-ozet">' + kac(k.metin) + '</p>' +
      (k.odul ? '<p class="rk-cc-odul">' + ik('fa-gift') + ' ' + kac(k.odul) + (k.gun ? ' · ' + kac(k.gun) : '') + '</p>' : '') +
      '<a class="btn btn-primary rk-cc-eylem" ' + B.bag(k) + '>' + ik(k.odul ? 'fa-plus' : 'fa-arrow-right') + ' ' + kac(k.cta || 'Katıl ve başla') + '</a></div></div>';
    return B.susle(h, k, o, '.rk-cc-eylem');
  }
  /* Klon kart (17 Ara 2026, yeniden yazıldı): listenin görünen İLK organik kartı kopyalanır ve her SATIRI sponsorun bilgisiyle DOLDURULUR.
     Eski hâl organik satırları (kategori, meta, etiket) silip boş bırakıyor, kimlik satırını da sona ekliyordu: gövde boş kalıyor, başlık
     ve düğme komşu kartla hizalanmıyordu. Ayrıca `kart: egzersiz` kreatifi (.ex-card kalıbı) CSS'i olmayan listede çiziliyordu
     (hareket-rehberi, Decathlon). Artık kalıp HER ZAMAN içinde durduğu listeninkidir. Eşleme:
       görsel        → kreatifin görseli (aynı kutu, aynı oran); görsel üstündeki organik rozet, düğme, fiyat ve seviye kalkar
       başlık üstü   → "Marka iş birliği"                (organikte kategori / aktivite varsa)
       başlık, özet  → kreatifin başlığı ve metni        (organikte özet yoksa ilk bilgi satırının yerine)
       bilgi satırı  → sponsor kimliği (logo · marka)    (yoksa alt satırın sol yanı); kalan bilgi satırları kalkar
       alt satır     → kreatifin düğmesi, aynı yerde */
  var metinli = function (e) { return e.textContent.trim() !== ''; };
  function klon(k, o) {
    var kap = o.liste;
    var org = kap && [].filter.call(kap.children, function (c) { return c.tagName !== 'TEMPLATE' && !c.hasAttribute('data-rk-birim') && c.offsetHeight > 0; })[0];
    if (!org) { return B.kart.konsept(k, o); }
    var c = org.cloneNode(true), oT = [org].concat([].slice.call(org.querySelectorAll('*'))), cT = [c].concat([].slice.call(c.querySelectorAll('*')));
    var ustte = [], medya = null, i;
    for (i = 1; i < oT.length; i++) {
      if (oT[i].closest('svg')) { continue; }
      var st = getComputedStyle(oT[i]);
      if (st.position === 'absolute' && !/(^| )bg( |$)/.test(oT[i].className)) { ustte.push(cT[i]); }
      if (!medya && /url\(/.test(st.backgroundImage)) { medya = cT[i]; }
    }
    if (/url\(/.test(getComputedStyle(org).backgroundImage)) { medya = c; }
    var bas = c.querySelector('h2,h3,h4,h5') || c.querySelector('b,strong');
    if (!bas) { return B.kart.konsept(k, o); }
    ustte.concat([].slice.call(c.querySelectorAll('button,.dot,.ks-durum,.fp-badge'))).forEach(function (e) { 
      if (e.contains(bas) || !c.contains(e)) { return; }
      /* başlığın hemen üstündeki rozet satırı (uzman onayı) kalkmaz, yoksa başlık komşu karttan yukarı kayar; onay rengi alınır, metni aşağıda "Marka iş birliği" olur */
      if (e.matches('.fp-badge') && e.parentElement === bas.parentElement && ustte.indexOf(e) < 0) { e.className = 'fp-badge'; return; }
      e.remove(); });
    /* Görsel */
    var img = c.querySelector('img');
    if (k.gorsel && img) { img.src = url(k.gorsel); img.removeAttribute('srcset'); img.alt = ''; }
    else if (k.gorsel) {
      medya = medya || c.querySelector('[class*="media"],[class*="fig"],[class*="gorsel"],[class*="thumb"],.bg,.rt-motif');
      if (medya) { medya.style.backgroundImage = 'url(\'' + url(k.gorsel) + '\')'; medya.classList.add('rk-klon-gorsel'); [].slice.call(medya.children).forEach(function (e) { if (e.tagName === 'I') { e.remove(); } }); }
    }
    /* Kimlik, süzgeç verisi ve olay öznitelikleri kopyadan çıkar: sponsorlu kart süzgece, sayıma ve kayda girmez */
    [c].concat([].slice.call(c.querySelectorAll('*'))).forEach(function (e) {
      [].slice.call(e.attributes).forEach(function (a) { if (/^(id|onclick|title|aria-describedby|aria-labelledby|aria-label|data-.+)$/.test(a.name)) { e.removeAttribute(a.name); } });
    });
    c.classList.remove('reveal', 'in');
    var m = B.marka(k), mad = m.kisaAd || m.ad;
    var alt = c.querySelector('[class*="foot"],[class*="actions"]');
    var govde = bas.parentElement;
    if (!c.querySelector('h2,h3,h4,h5')) { /* başlık görselin üstünde (antrenör kartı): yanındaki satır iş birliği adı, gövde ayrı */
      [].forEach.call(govde.children, function (e) { if (e !== bas) { e.textContent = mad + ' iş birliğiyle'; } });
      govde = c.querySelector('[class*="body"]') || govde;
    }
    (bas.querySelector('a') || bas).textContent = k.baslik || '';
    bas.classList.add('rk-klon-bas');
    var sira = [].filter.call(govde.children, function (e) { return e !== bas && !(alt && (e === alt || e.contains(alt))) && !e.contains(medya) && e !== medya && metinli(e) || /spine/.test(e.className); });
    var ozet = sira.filter(function (e) { return e.tagName === 'P'; })[0], gectiBas = govde.contains(bas) ? false : true, kimYer = null;
    [].slice.call(govde.children).forEach(function (e) {
      if (e === bas) { gectiBas = true; return; }
      if (sira.indexOf(e) < 0) { return; }
      if (e === ozet) { e.textContent = k.metin || ''; return; }
      if (!gectiBas) { e.textContent = c.matches('.cc-card') ? mad + ' iş birliği' : 'Marka iş birliği'; return; }
      if (ozet && e.compareDocumentPosition(ozet) & 4) { e.textContent = mad + ' iş birliğiyle'; return; } /* başlık ile özet arası (rota konumu) */
      if (!ozet) { ozet = document.createElement('p'); ozet.textContent = k.metin || ''; ozet.classList.add('rk-klon-ek'); e.replaceWith(ozet); return; }
      if (/spine/.test(e.className)) { var hf = parseInt(k.hafta, 10) || 0; if (!hf) { e.remove(); return; } while (e.children.length > hf) { e.lastElementChild.remove(); } [].forEach.call(e.children, function (w) { w.className = 'pr-week'; }); return; }
      /* bilgi satırının kendisi kalır (çizgisi, dolgusu, yüksekliği organikle aynı); içi sponsor kimliği olur */
      if (!kimYer) { var ul = e.tagName === 'UL'; e.innerHTML = (ul ? '<li>' : '') + '<span data-rk-kim=""></span>' + (ul ? '</li>' : ''); e.classList.add('rk-kim-satir'); kimYer = e; return; }
      e.remove();
    });
    if (ozet) { ozet.classList.add('rk-klon-metin'); }
    /* Alt satır: sağdaki düğme kreatifin; yoksa kimlik gövdenin sonuna */
    var cta = [].filter.call((alt || c).querySelectorAll('[class]'), function (e) { return !e.closest('svg') && [].some.call(e.classList, function (x) { return /(^|-)(go|cta|more)($|-)/.test(x); }) && e.textContent.trim().length < 30; })[0] ||
      c.querySelector('.btn-primary') || [].slice.call(c.querySelectorAll('a.btn,span.btn')).pop();
    if (alt && alt.matches('[class*="actions"]')) { [].slice.call(alt.children).forEach(function (e) { if (cta && e !== cta) { e.remove(); } }); }
    if (cta) { cta.innerHTML = kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right'); }
    if (alt) { [].slice.call(alt.children).forEach(function (e) {
      if (cta && (e === cta || e.contains(cta))) { return; }
      if (!kimYer) { kimYer = document.createElement('span'); kimYer.setAttribute('data-rk-kim', 'alt'); e.replaceWith(kimYer); } else { e.className = 'meta'; e.innerHTML = 'Marka iş birliği'; }
    }); }
    if (!kimYer) { kimYer = document.createElement('span'); kimYer.setAttribute('data-rk-kim', ''); if (alt && govde === alt.parentElement) { alt.before(kimYer); } else { govde.appendChild(kimYer); } }
    /* Bağlar: hepsi kreatifin hedefine (B.bag: iç hedef aynı sekmede, dış hedef yeni sekmede, rel=sponsored) */
    var ornek = document.createElement('template'); ornek.innerHTML = '<a ' + B.bag(k) + '></a>';
    var ab = ornek.content.firstChild;
    [c].concat([].slice.call(c.querySelectorAll('a'))).forEach(function (a) {
      if (a.tagName !== 'A') { return; }
      ['href', 'target', 'rel'].forEach(function (x) { a.removeAttribute(x); });
      [].forEach.call(ab.attributes, function (x) { a.setAttribute(x.name, x.value); });
    });
    /* Emniyet: kopyada organik kartın uzun metni (üyenin test sonucu, açıklama) kaldıysa kart kopyalanmaz; sade sponsor kartı çizilir */
    var ilk = [].map.call(org.querySelectorAll('p,li,span,a'), function (e) { return e.textContent.trim(); }).filter(function (x) { return x.length > 25; });
    if ([].some.call(c.querySelectorAll('p,li,span,a'), function (e) { return ilk.indexOf(e.textContent.trim()) > -1; })) { return B.kart.konsept(k, o); }
    c.classList.add('rk-klon');
    var t2 = document.createElement('template'); t2.innerHTML = B.susle(c.outerHTML, k, o);
    var kart = t2.content.firstElementChild, kim = kart.querySelector(':scope > .rk-native-kimlik'), y = kart.querySelector('[data-rk-kim]');
    if (kim && y) { if (y.getAttribute('data-rk-kim') === 'alt') { kim.classList.add('rk-kim-alt'); } y.replaceWith(kim); }
    return kart.outerHTML;
  }
  /* Satır listesi native'i (16.12.2026 · Gastro/Diyet sözlüğündeki sponsorlu satır): sözlük terim satırı (.sz-item) ve soru-cevap
     satırı (.qa) kalıbında; açılır/kapanır düğme yerine kreatifin hedefine giden bağlantı. "Sponsorlu · Demo" hapı ve marka kimliği. */
  function satir(k, o) {
    var sz = o.liste.classList.contains('sz-card');
    var m = B.marka(k);
    var ic = '<span class="rk-satir-metin"><b>' + kac(k.baslik) + '</b><span><strong>' + kac(m.kisaAd || m.ad) + '</strong> · ' + kac(k.metin || '') + '</span></span>' +
      '<span class="rk-satir-cta">' + kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right') + '</span>';
    var h = sz
      ? '<div class="sz-item rk-satir"><a class="sz-row rk-satir-bag" ' + B.bag(k) + '><span class="sr-ltr" aria-hidden="true">' + ik('fa-bullhorn') + '</span>' + ic + '</a></div>'
      : '<div class="qa rk-satir"><a class="qa-head rk-satir-bag" ' + B.bag(k) + '><span class="qa-ico">' + ik('fa-bullhorn') + '</span>' + ic + '</a></div>';
    return B.susle(h, k, o);
  }
  /* Challenge ızgarası (.cc-card) klonlanmaz: organik kartın ilerleme çubuğu, "Katıldın" durumu ve "Devam et" eylemi sponsorlu
     karta taşınırdı (16.12.2026). Listede challenge kartı varsa her kreatif challenge kart kalıbıyla çizilir. */
  var native = function (k, o) {
    var L = o && o.liste && o.liste.classList ? o.liste : null;
    if (L && (L.classList.contains('sz-card') || L.classList.contains('qa-list'))) { return satir(k, o); }
    var cc = L && L.querySelector(':scope > .cc-card:not([data-rk-birim])');
    /* challenge detayındaki sade kart (.cc-body: süre · ad · özet · eylem) doğrudan klonlanır; merkezdeki ilerlemeli kart kendi kalıbıyla */
    return (cc && !cc.querySelector('.cc-body') ? challenge : klon)(k, o);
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
      hizala(a, h2);
    });
    var akt = d.getElementById('rvAkt'), ma = M.asics;
    if (akt && ma && akt.children.length) {
      var t = d.createElement('a');
      t.className = 'rk-rv-sp'; t.href = hedef(ma, 'asics-kosu'); t.setAttribute('data-rk-marka', 'asics');
      t.innerHTML = '<span class="rk-rv-sp-logo" lang="en">ASICS</span><span class="rk-rv-sp-metin"><b>Koşu seçkisi</b><em>Sponsorlu' + (ma.demo ? ' · Demo' : '') + '</em></span>';
      akt.appendChild(t);
    }
  }
  /* Şerit, bulunduğu bloğun başlığıyla aynı hizada durur: ortalı blokta (uygulama bölümü) ortalanır, sola yaslı blokta solda kalır */
  function hizala(a, bas) { a.classList.toggle('rk-orta', getComputedStyle(bas || a.parentElement).textAlign === 'center'); }
  window.addEventListener('resize', function () { [].forEach.call(d.querySelectorAll('.rk-modul-sp'), function (a) { hizala(a, a.closest('section') && a.closest('section').querySelector('h2')); }); });
  var zam = 0;
  function planla() { clearTimeout(zam); zam = setTimeout(kur, 300); }
  d.addEventListener('dg-reklam-degisti', planla);
  var akt = d.getElementById('rvAkt');
  if (akt && window.MutationObserver) { new MutationObserver(function (l) { if (l.some(function (r) { return [].some.call(r.addedNodes, function (n) { return n.nodeType === 1 && !n.classList.contains('rk-rv-sp'); }); })) { planla(); } }).observe(akt, { childList: true }); }
  planla();
})();
