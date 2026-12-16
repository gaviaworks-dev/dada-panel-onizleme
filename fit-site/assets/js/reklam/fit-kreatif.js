/* DadaFit creative araçları (16 Ara 2026). Yalnız reklam açıkken ve sayfada `arac` taşıyan kreatif varken yüklenir (reklam.js araclar()).
   Çekirdek sözleşmesi Gourmet ile aynı: window.dgReklamArac[ad] = { ciz(k, o) → HTML, kur(el, k, o) }. Ölçüm olayları `dg-reklam-olay`
   belge olayı ve dgReklamArac.olaylar (prototipte istek gitmez).
   1) kombin    · Kıyafet kombini: model fotoğrafında her kıyafet parçası bir nokta (nokta.js motoru), yanında parça listesi. Listeden
                  parçaya dokununca fotoğraftaki noktanın kartı açılır; fotoğraf noktaya göre kırpılmış küçük görsel olarak listede de görünür.
   2) ayakkabi  · Ayakkabı bulucu: Gastro/Gourmet kapatılabilir interaktif şerit; açılınca üç soru (zemin, mesafe, basış), sonunda model kartı.
   3) hidrasyon · Su planlayıcı: interaktif şerit; süre, yoğunluk ve hava seçilince antrenman öncesi / sırası / sonrası su miktarı ve
                  elektrolit önerisi; şişe görseli dolar. Genel bilgidir, tıbbi öneri değildir (kreatif `not`). */
(function () {
  'use strict';
  var B = window.dgReklamBilesen;
  /* nokta.js bu dosyayla aynı anda yüklenir: motor her çizimde yeniden okunur */
  var NK = function () { return window.dgReklamNokta; };
  if (!B) { return; }
  var A = window.dgReklamArac = window.dgReklamArac || {};
  A.olaylar = A.olaylar || [];
  var kac = B.kac, sayac = 0;
  var KOK = document.documentElement.dataset.kok || './';
  var url = function (p) { return /^(https?:|data:|\/)/.test(p || '') ? p : KOK + p; };
  var ik = function (i) { return '<i class="fa-solid ' + i + '" aria-hidden="true"></i>'; };
  var etiket = '<span class="rk-etiket">Sponsorlu</span>';
  function kokAttr(o, k, sinif) {
    return 'class="' + sinif + ' ' + B.marka(k).renkSinif + '" data-rk-slot="' + kac(o.kod) + '" data-rk-kod="' + kac(o.kod) + '" data-rk-marka="' + kac(k.marka) + '"' + (k.id ? ' data-rk-kreatif="' + kac(k.id) + '"' : '');
  }
  function olay(el, ad, detay) {
    var kok = el.closest('[data-rk-kod]') || el.querySelector('[data-rk-kod]') || el;
    var e = { kod: kok.getAttribute('data-rk-kod'), kreatif: kok.getAttribute('data-rk-kreatif'), olay: ad, detay: detay || {}, zaman: Date.now() };
    A.olaylar.push(e);
    document.dispatchEvent(new CustomEvent('dg-reklam-olay', { detail: e }));
  }
  /* Şerit + pano kabuğu (bilesen.js B.interaktif ile aynı DOM; pano içeriği aracın) */
  function kabuk(k, o, sinif, pano) {
    var m = B.marka(k), id = 'rk-panel-' + kac(o.kod) + '-' + (++sayac);
    return '<div data-rk-interaktif class="rk-fit-int ' + sinif + '"><aside ' + kokAttr(o, k, 'rk-slot rk-pisirme') + ' data-rk-kapatilabilir>' +
      '<span class="rk-pisirme-logo">' + B.logo(k) + '</span><span class="rk-pisirme-metin">' + etiket +
      '<b><button type="button" data-rk-ac aria-expanded="false" aria-controls="' + id + '">' + kac(k.baslik || m.ad) + ' <span aria-hidden="true">▾</span></button></b>' +
      (k.metin ? '<span class="rk-fit-int-alt">' + kac(k.metin) + '</span>' : '') + '</span>' +
      '<button type="button" class="rk-fit-int-cta" data-rk-ac-kopya>' + kac(k.cta || 'Başla') + ' ' + ik('fa-arrow-right') + '</button>' +
      '<button type="button" aria-label="Reklamı kapat" data-rk-kapat>×</button></aside>' +
      '<div class="rk-fit-pano ' + m.renkSinif + '" id="' + id + '" data-rk-panel hidden>' + pano + '</div></div>';
  }
  /* Şeritteki ikinci çağrı (masaüstünde görünür "Başla") başlık düğmesiyle aynı işi yapar */
  function kopyaBagla(el) {
    var ac = el.querySelector('[data-rk-ac]'), kopya = el.querySelector('[data-rk-ac-kopya]');
    if (ac && kopya) { kopya.addEventListener('click', function () { ac.click(); }); }
  }

  /* ── 1 · KOMBİN ────────────────────────────────────────────────────────────────────────────────────────────────────────────── */
  /* Liste küçük görseli: ana fotoğraf noktanın çevresine yakınlaştırılmış arka plan (ayrı ürün fotoğrafı gerekmez) */
  var kirp = function (k, n) { return 'background-image:url(\'' + url(k.gorsel) + '\');background-size:420%;background-position:' + (n.x / 10) + '% ' + (n.y / 10) + '%'; };
  A.kombin = {
    ciz: function (k, o) {
      var m = B.marka(k);
      var sahne = NK() ? NK().ciz(k, o) : '<img src="' + url(k.gorsel) + '" alt="' + kac(k.alt || '') + '">';
      var liste = (k.noktalar || []).map(function (n, i) {
        var nm = B.marka({ marka: n.marka || k.marka });
        return '<li><button type="button" class="rk-kombin-parca" data-rk-parca="' + i + '">' +
          '<span class="rk-kombin-kirp" style="' + kirp(k, n) + '" aria-hidden="true"></span>' +
          '<span class="rk-kombin-ad"><b>' + kac(n.urun) + '</b><span>' + kac(nm.kisaAd || nm.ad) + (n.marka ? ' · eşleşen ürün' : '') + '</span></span>' +
          '<span class="rk-kombin-fiyat">' + (n.fiyat ? kac(n.fiyat) : n.tip === 'bilgi' ? ik('fa-circle-info') : n.tip === 'nabiz' ? '<span class="rk-kombin-yeni">' + kac(n.teklif || 'Yeni') + '</span>' : '') + '</span>' + ik('fa-chevron-right') + '</button></li>';
      }).join('');
      /* Dikey kreatif (oran, ör. 4/5: tek model tam boy) fotoğrafı kırpmadan iki sütunda; dip sağ sütuna geçer */
      var dikey = k.oran ? ' style="--rk-kombin-oran:' + kac(k.oran) + '"' : '';
      return '<div role="region" ' + kokAttr(o, k, 'rk-slot rk-kombin' + (k.oran ? ' rk-kombin-dikey' : '')) + dikey + ' aria-label="Sponsorlu kombin · ' + kac(m.ad) + '">' +
        '<div class="rk-kombin-sahne">' + sahne + '</div>' +
        '<div class="rk-kombin-yan"><div class="rk-kombin-ust"><span class="rk-kombin-logo">' + B.logo(k) + '</span>' + etiket + '</div>' +
        (k.ust ? '<span class="rk-kombin-ustbaslik">' + kac(k.ust) + '</span>' : '') +
        '<h3 class="rk-kombin-baslik">' + kac(k.baslik) + '</h3>' + (k.metin ? '<p class="rk-kombin-metin">' + kac(k.metin) + '</p>' : '') +
        '<ul class="rk-kombin-liste">' + liste + '</ul></div>' +
        /* Dip: teklif, toplam ve çağrı fotoğrafın altında (masaüstünde iki sütun dengede; telefonda listenin altında) */
        '<div class="rk-kombin-dip">' + (k.teklif ? '<p class="rk-kombin-teklif">' + ik('fa-tag') + ' ' + kac(k.teklif) + '</p>' : '') +
        '<div class="rk-kombin-alt">' + (k.toplam ? '<span class="rk-kombin-toplam">' + kac(k.toplam) + '</span>' : '') +
        '<a class="rk-kombin-cta" ' + B.bag(k) + '>' + kac(k.cta || 'Kombini gör') + ' ' + ik('fa-arrow-right') + '</a></div></div></div>';
    },
    kur: function (el) {
      if (NK()) { NK().kur(el); }
      var sahne = el.querySelector('.rk-nk-sahne');
      el.querySelectorAll('[data-rk-parca]').forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation(); /* belge tıklaması açık kartı kapatmasın */
          var n = sahne && sahne.querySelectorAll('.rk-nk-nokta')[+b.getAttribute('data-rk-parca')];
          if (!n) { return; }
          if (window.matchMedia('(max-width: 640px)').matches) { sahne.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
          if (n.hidden && NK()) { NK().konumla(sahne); }
          var d = n.querySelector('.rk-nk-dugme');
          if (!n.classList.contains('rk-nk-acik')) { d.click(); }
          el.querySelectorAll('[data-rk-parca]').forEach(function (x) { x.classList.toggle('rk-kombin-secili', x === b); });
          olay(el, 'kombin_parca', { oge: n.getAttribute('data-rk-oge'), kaynak: 'liste' });
        });
      });
    }
  };

  /* ── 2 · AYAKKABI BULUCU ───────────────────────────────────────────────────────────────────────────────────────────────────── */
  function model(c) {
    if (c.zemin === 'patika') { return 'trail'; }
    if (c.basis === 'ice') { return 'stable'; }
    if (c.zemin === 'pist' && c.mesafe !== 'az') { return 'tempo'; }
    return 'glide';
  }
  A.ayakkabi = {
    ciz: function (k, o) {
      var s = k.sorular || [];
      var adimlar = s.map(function (q, i) {
        return '<fieldset class="rk-ab-adim" data-rk-adim="' + i + '"' + (i ? ' hidden' : '') + '><legend>' + '<span class="rk-ab-sira">' + (i + 1) + ' / ' + s.length + '</span>' + kac(q.soru) + '</legend>' +
          '<div class="rk-ab-secenekler">' + q.secenekler.map(function (c) {
            return '<button type="button" class="rk-ab-secenek" data-rk-soru="' + kac(q.id) + '" data-rk-cevap="' + kac(c.id) + '">' + ik(c.ikon || 'fa-circle') + '<span>' + kac(c.etiket) + '</span></button>';
          }).join('') + '</div></fieldset>';
      }).join('');
      var pano = '<div class="rk-ab"><div class="rk-ab-sorular"><div class="rk-ab-ilerleme" aria-hidden="true">' + s.map(function () { return '<span></span>'; }).join('') + '</div>' + adimlar +
        '<div class="rk-ab-sonuc" data-rk-sonuc hidden aria-live="polite"></div></div>' +
        '<div class="rk-ab-gorsel"><img src="' + url(k.gorsel) + '" alt="" loading="lazy" decoding="async"><span class="rk-ab-logo">' + B.logo(k) + '</span></div></div>';
      return kabuk(k, o, 'rk-fit-ayakkabi', pano);
    },
    kur: function (el, k) {
      kopyaBagla(el);
      var cevap = {}, adimlar = [].slice.call(el.querySelectorAll('[data-rk-adim]')), sonuc = el.querySelector('[data-rk-sonuc]');
      var cubuk = [].slice.call(el.querySelectorAll('.rk-ab-ilerleme span')), gorsel = el.querySelector('.rk-ab-gorsel');
      var git = function (i) {
        adimlar.forEach(function (a, j) { a.hidden = j !== i; });
        cubuk.forEach(function (c, j) { c.classList.toggle('rk-dolu', j < i || i < 0); });
        sonuc.hidden = i >= 0;
        if (gorsel) { gorsel.hidden = i < 0; }
      };
      el.addEventListener('click', function (e) {
        var b = e.target.closest('.rk-ab-secenek');
        if (b) {
          cevap[b.getAttribute('data-rk-soru')] = b.getAttribute('data-rk-cevap');
          var i = +b.closest('[data-rk-adim]').getAttribute('data-rk-adim');
          olay(el, 'arac_secim', { soru: b.getAttribute('data-rk-soru'), cevap: b.getAttribute('data-rk-cevap') });
          if (i + 1 < adimlar.length) { git(i + 1); adimlar[i + 1].querySelector('button').focus(); return; }
          var id = model(cevap), md = (k.modeller || {})[id] || {};
          sonuc.innerHTML = '<div class="rk-ab-kart"><span class="rk-ab-foto" style="background-image:url(\'' + url(md.gorsel) + '\')" aria-hidden="true"></span>' +
            '<div class="rk-ab-kart-metin"><span class="rk-ab-oneri">' + ik('fa-check') + ' Sana önerimiz</span><b>' + kac(md.ad) + '</b><p>' + kac(md.ozet) + '</p>' +
            '<ul>' + (md.ozellik || []).map(function (x) { return '<li>' + kac(x) + '</li>'; }).join('') + '</ul>' +
            '<div class="rk-ab-fiyat"><b>' + kac(md.fiyat) + '</b>' + (k.teklif ? '<span>' + kac(k.teklif) + '</span>' : '') + '</div>' +
            '<div class="rk-ab-eylem"><a class="rk-ab-cta" ' + B.bag(k) + '>Modeli incele ' + ik('fa-arrow-right') + '</a><button type="button" class="rk-ab-yeniden">' + ik('fa-rotate-left') + ' Yeniden</button></div></div></div>';
          git(-1);
          olay(el, 'arac_sonuc', { model: id });
          var c = sonuc.querySelector('.rk-ab-cta'); if (c) { c.focus(); }
          return;
        }
        if (e.target.closest('.rk-ab-yeniden')) { cevap = {}; git(0); adimlar[0].querySelector('button').focus(); }
      });
      git(0);
    }
  };

  /* ── 3 · SU PLANLAYICI ─────────────────────────────────────────────────────────────────────────────────────────────────────── */
  var SURE = [30, 45, 60, 90], YOGUN = [['hafif', 'Hafif', 6], ['orta', 'Orta', 8], ['yuksek', 'Yüksek', 10]], HAVA = [['serin', 'Serin', 0.9, 'fa-snowflake'], ['ilik', 'Ilık', 1, 'fa-cloud-sun'], ['sicak', 'Sıcak', 1.25, 'fa-sun']];
  var yuvarla = function (ml) { return Math.max(50, Math.round(ml / 50) * 50); };
  function grup(ad, baslik, ogeler, secili) {
    return '<div class="rk-su-grup" role="radiogroup" aria-label="' + kac(baslik) + '"><span class="rk-su-etiket">' + kac(baslik) + '</span><div class="rk-su-secenekler">' +
      ogeler.map(function (x) { return '<button type="button" role="radio" class="rk-su-secenek" data-rk-su="' + ad + '" data-deger="' + x[0] + '" aria-checked="' + (x[0] === secili) + '">' + (x[3] ? ik(x[3]) + ' ' : '') + kac(x[1]) + '</button>'; }).join('') + '</div></div>';
  }
  A.hidrasyon = {
    ciz: function (k, o) {
      var pano = '<div class="rk-su"><div class="rk-su-form">' +
        grup('sure', 'Antrenman süresi', SURE.map(function (s) { return [String(s), s + ' dk']; }), '60') +
        grup('yogun', 'Yoğunluk', YOGUN, 'orta') + grup('hava', 'Hava', HAVA, 'ilik') + '</div>' +
        '<div class="rk-su-sonuc" aria-live="polite"><div class="rk-su-sise" aria-hidden="true"><span class="rk-su-kapak"></span><span class="rk-su-govde"><span class="rk-su-dolgu"></span></span></div>' +
        '<div class="rk-su-plan"><b class="rk-su-toplam" data-rk-su-toplam></b><ul class="rk-su-adimlar" data-rk-su-adimlar></ul><p class="rk-su-elektrolit" data-rk-su-elk></p></div></div>' +
        '<div class="rk-su-urun"><span class="rk-su-logo">' + B.logo(k) + '</span><ul>' + (k.urunler || []).map(function (u) { return '<li><span>' + kac(u.ad) + '</span><b>' + kac(u.fiyat) + '</b></li>'; }).join('') + '</ul>' +
        (k.teklif ? '<span class="rk-su-teklif">' + ik('fa-tag') + ' ' + kac(k.teklif) + '</span>' : '') + '<a class="rk-su-cta" ' + B.bag(k) + '>Ürünleri gör ' + ik('fa-arrow-right') + '</a></div>' +
        (k.not ? '<p class="rk-su-not">' + ik('fa-circle-info') + ' ' + kac(k.not) + '</p>' : '') + '</div>';
      return kabuk(k, o, 'rk-fit-su', pano);
    },
    kur: function (el) {
      kopyaBagla(el);
      var s = { sure: '60', yogun: 'orta', hava: 'ilik' };
      var bul = function (d, id) { return d.filter(function (x) { return x[0] === id; })[0]; };
      var hesap = function () {
        var dk = +s.sure, oran = bul(YOGUN, s.yogun)[2] * bul(HAVA, s.hava)[2];
        var once = yuvarla(dk >= 45 ? 400 : 300), sira = yuvarla(dk * oran), sonra = yuvarla(sira * 0.5 + 150);
        var elk = dk >= 60 || (s.yogun === 'yuksek' && s.hava === 'sicak');
        el.querySelector('[data-rk-su-toplam]').textContent = 'Toplam ' + (once + sira + sonra).toLocaleString('tr-TR') + ' ml';
        el.querySelector('[data-rk-su-adimlar]').innerHTML =
          '<li>' + ik('fa-hourglass-start') + '<span>Başlamadan 1–2 saat önce</span><b>' + once + ' ml</b></li>' +
          '<li>' + ik('fa-person-running') + '<span>Antrenman sırasında, 15–20 dakikada bir yudum</span><b>' + sira + ' ml</b></li>' +
          '<li>' + ik('fa-hourglass-end') + '<span>Bitirdikten sonraki 1 saatte</span><b>' + sonra + ' ml</b></li>';
        el.querySelector('[data-rk-su-elk]').innerHTML = elk
          ? ik('fa-bolt') + ' Bu antrenmanda terle kaybedilen tuzu da yerine koy: suya bir elektrolit tableti eklenebilir.'
          : ik('fa-droplet') + ' Bu süre ve tempoda düz su yeterli.';
        el.querySelector('.rk-su-dolgu').style.height = Math.min(100, Math.round((once + sira + sonra) / 22)) + '%';
      };
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rk-su]');
        if (!b) { return; }
        var ad = b.getAttribute('data-rk-su');
        s[ad] = b.getAttribute('data-deger');
        el.querySelectorAll('[data-rk-su="' + ad + '"]').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
        hesap();
        olay(el, 'arac_secim', { alan: ad, deger: s[ad] });
      });
      hesap();
    }
  };

  /* ── 4 · VİTRİN (kaydırmalı ürün vitrini) ─────────────────────────────────────────────────────────────────────────────────────
     Başlık sütunu + yatay kaydırılan ürün kartları (scroll-snap). Oklar kart genişliği kadar kaydırır, uçta pasifleşir; telefonda
     parmakla kaydırılır. "Sepete ekle" prototipte yalnız durumu değiştirir ve ölçüm olayı yazar (istek gitmez). */
  A.vitrin = {
    ciz: function (k, o) {
      var m = B.marka(k);
      var kartlar = (k.urunler || []).map(function (u, i) {
        return '<li class="rk-vt-kart"><span class="rk-vt-foto"><img src="' + url(u.gorsel) + '" alt="" loading="lazy" decoding="async">' +
          (u.rozet ? '<span class="rk-vt-rozet">' + kac(u.rozet) + '</span>' : '') + '</span>' +
          '<span class="rk-vt-govde"><b>' + kac(u.ad) + '</b><span class="rk-vt-alt">' + kac(u.alt || '') + '</span>' +
          '<span class="rk-vt-besin">' + (u.protein ? '<span>' + ik('fa-dumbbell') + ' ' + kac(u.protein) + ' protein</span>' : '') + (u.kalori ? '<span>' + ik('fa-fire') + ' ' + kac(u.kalori) + '</span>' : '') + '</span>' +
          '<span class="rk-vt-dip"><strong>' + kac(u.fiyat || '') + '</strong><button type="button" class="rk-vt-ekle" data-rk-vt-ekle="' + i + '" aria-label="' + kac(u.ad) + ' sepete ekle">' + ik('fa-plus') + '<span>Ekle</span></button></span></span></li>';
      }).join('');
      return '<div role="region" ' + kokAttr(o, k, 'rk-slot rk-vitrin') + ' aria-label="Sponsorlu ürün vitrini · ' + kac(m.ad) + '">' +
        '<div class="rk-vt-bas"><div class="rk-vt-ust"><span class="rk-vt-logo">' + B.logo(k) + '</span>' + etiket + '</div>' +
        (k.ust ? '<span class="rk-vt-ustbaslik">' + kac(k.ust) + '</span>' : '') + '<h3>' + kac(k.baslik) + '</h3>' + (k.metin ? '<p>' + kac(k.metin) + '</p>' : '') +
        (k.teklif ? '<p class="rk-vt-teklif">' + ik('fa-tag') + ' ' + kac(k.teklif) + '</p>' : '') +
        '<div class="rk-vt-oklar"><button type="button" class="rk-vt-ok" data-rk-vt="-1" aria-label="Önceki ürünler">' + ik('fa-arrow-left') + '</button>' +
        '<button type="button" class="rk-vt-ok" data-rk-vt="1" aria-label="Sonraki ürünler">' + ik('fa-arrow-right') + '</button>' +
        '<a class="rk-vt-cta" ' + B.bag(k) + '>' + kac(k.cta || 'Tümü') + ' ' + ik('fa-arrow-right') + '</a></div></div>' +
        '<ul class="rk-vt-ray" tabindex="0" aria-label="Ürünler (yatay kaydırılır)">' + kartlar + '</ul></div>';
    },
    kur: function (el, k) {
      var ray = el.querySelector('.rk-vt-ray'), oklar = el.querySelectorAll('[data-rk-vt]');
      var durum = function () {
        var son = ray.scrollWidth - ray.clientWidth - 2;
        oklar[0].disabled = ray.scrollLeft <= 2; oklar[1].disabled = ray.scrollLeft >= son;
      };
      oklar.forEach(function (b) {
        b.addEventListener('click', function () {
          var kart = ray.querySelector('.rk-vt-kart'), adim = kart ? kart.getBoundingClientRect().width + 16 : 240;
          ray.scrollBy({ left: +b.getAttribute('data-rk-vt') * adim, behavior: 'smooth' });
          olay(el, 'vitrin_kaydir', { yon: +b.getAttribute('data-rk-vt') });
        });
      });
      ray.addEventListener('scroll', function () { requestAnimationFrame(durum); }, { passive: true });
      el.querySelectorAll('[data-rk-vt-ekle]').forEach(function (b) {
        b.addEventListener('click', function () {
          var on = b.classList.toggle('rk-vt-eklendi'), u = (k.urunler || [])[+b.getAttribute('data-rk-vt-ekle')] || {};
          b.innerHTML = on ? ik('fa-check') + '<span>Eklendi</span>' : ik('fa-plus') + '<span>Ekle</span>';
          b.setAttribute('aria-label', (u.ad || '') + (on ? ' sepette' : ' sepete ekle'));
          olay(el, on ? 'vitrin_sepete_ekle' : 'vitrin_sepetten_cikar', { urun: u.ad });
        });
      });
      requestAnimationFrame(durum);
    }
  };

  /* ── 5 · ÖNCESİ / SONRASI (kaydırıcı) ──────────────────────────────────────────────────────────────────────────────────────────
     Aynı fotoğraf iki katman: altta "önce" (soğuk ton), üstte "sonra" (sıcak, ısı haritası tonu); üst katman kaydırıcı konumuna göre
     kırpılır. Kaydırıcı gerçek <input type="range"> (klavye ve ekran okuyucu); tutamak yalnız görsel. Görsel temsilîdir (rozet). */
  A.oncesi = {
    ciz: function (k, o) {
      var m = B.marka(k), g = url(k.gorsel);
      return '<div role="region" ' + kokAttr(o, k, 'rk-slot rk-oncesi') + ' aria-label="Sponsorlu öncesi sonrası · ' + kac(m.ad) + '" style="--rk-ab:50%">' +
        '<div class="rk-os-sahne"><img class="rk-os-kat rk-os-once" src="' + g + '" alt="' + kac(k.alt || '') + '" loading="lazy" decoding="async">' +
        '<img class="rk-os-kat rk-os-sonra" src="' + g + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
        '<span class="rk-os-etiket rk-os-sol">' + kac(k.solEtiket || 'Önce') + '</span><span class="rk-os-etiket rk-os-sag">' + kac(k.sagEtiket || 'Sonra') + '</span>' +
        '<span class="rk-os-cizgi" aria-hidden="true"><span class="rk-os-tutamak">' + ik('fa-left-right') + '</span></span>' +
        '<input class="rk-os-kaydirici" type="range" min="0" max="100" value="50" aria-label="Öncesi ve sonrası karşılaştırma">' +
        '<span class="rk-os-temsili">Temsilî görsel</span></div>' +
        '<div class="rk-os-yan"><div class="rk-vt-ust"><span class="rk-vt-logo">' + B.logo(k) + '</span>' + etiket + '</div>' +
        (k.ust ? '<span class="rk-vt-ustbaslik">' + kac(k.ust) + '</span>' : '') + '<h3>' + kac(k.baslik) + '</h3>' + (k.metin ? '<p>' + kac(k.metin) + '</p>' : '') +
        (k.teklif ? '<p class="rk-vt-teklif">' + ik('fa-gift') + ' ' + kac(k.teklif) + '</p>' : '') +
        '<a class="rk-vt-cta" ' + B.bag(k) + '>' + kac(k.cta || 'İncele') + ' ' + ik('fa-arrow-right') + '</a></div></div>';
    },
    kur: function (el) {
      var r = el.querySelector('.rk-os-kaydirici'), ilk = true, kok = el.querySelector('.rk-oncesi') || el;
      r.addEventListener('input', function () {
        kok.style.setProperty('--rk-ab', r.value + '%');
        if (ilk) { ilk = false; olay(el, 'oncesi_kaydir', {}); }
      });
    }
  };

  /* ── 6 · SALON (öne çıkan spor salonu) ─────────────────────────────────────────────────────────────────────────────────────────
     Tek görsel (salon içi), konum, puan, olanaklar, kampanya geri sayımı ve deneme dersi seçici: gün sekmesi → ders saati (kalan yer).
     Ders seçilince birincil çağrı "… için yer ayır" olur; prototipte ayırma yalnız onay metni gösterir (istek gitmez). İkinci çağrı
     "Salonu incele" salon sayfasına gider. */
  var gs = function (n) { return n < 10 ? '0' + n : '' + n; };
  A.salon = {
    ciz: function (k, o) {
      var m = B.marka(k);
      var gunler = k.gunler || [];
      var sekme = gunler.map(function (g, i) { return '<button type="button" role="tab" class="rk-sl-gun" aria-selected="' + (i ? 'false' : 'true') + '" data-rk-gun="' + i + '">' + kac(g.ad) + '</button>'; }).join('');
      var dersler = gunler.map(function (g, i) {
        return '<div class="rk-sl-dersler" role="tabpanel" data-rk-gun-pano="' + i + '"' + (i ? ' hidden' : '') + '>' + g.dersler.map(function (x) {
          var az = x[2] <= 3;
          return '<button type="button" class="rk-sl-ders" aria-pressed="false" data-rk-ders="' + kac(g.ad + ' ' + x[0] + ' ' + x[1]) + '"><b>' + kac(x[0]) + '</b><span>' + kac(x[1]) + '</span>' +
            '<small class="' + (az ? 'rk-sl-az' : '') + '">' + x[2] + ' yer</small></button>';
        }).join('') + '</div>';
      }).join('');
      var ol = (k.olanaklar || []).map(function (x) { return '<li>' + ik(x[0]) + ' ' + kac(x[1]) + '</li>'; }).join('');
      return '<div role="region" ' + kokAttr(o, k, 'rk-slot rk-salon') + ' aria-label="Sponsorlu salon · ' + kac(m.ad) + '">' +
        '<div class="rk-sl-foto"><img src="' + url(k.gorsel) + '" alt="' + kac(k.alt || '') + '" loading="lazy" decoding="async">' +
        '<span class="rk-sl-ust">' + ik('fa-star') + ' ' + kac(k.ust || '') + '</span>' +
        (k.bitis ? '<span class="rk-sl-sayac" data-rk-bitis="' + kac(k.bitis) + '" aria-label="Kampanyanın bitmesine kalan süre">' + ik('fa-hourglass-half') + ' <span data-rk-kalan>—</span></span>' : '') + '</div>' +
        '<div class="rk-sl-govde"><div class="rk-vt-ust"><span class="rk-vt-logo">' + B.logo(k) + '</span>' + etiket + '</div>' +
        '<h3>' + kac(k.baslik) + '</h3><p class="rk-sl-konum">' + ik('fa-location-dot') + ' ' + kac(k.konum || '') + '</p>' +
        (k.puan ? '<p class="rk-sl-puan">' + ik('fa-star') + ' <b>' + kac(k.puan) + '</b> <span>(' + kac(k.yorum || '') + ' yorum)</span></p>' : '') +
        '<ul class="rk-sl-olanak">' + ol + '</ul>' +
        (k.teklif ? '<p class="rk-sl-teklif">' + ik('fa-gift') + ' ' + kac(k.teklif) + '</p>' : '') +
        '<div class="rk-sl-deneme"><span class="rk-sl-baslik">' + ik('fa-calendar-check') + ' Ücretsiz deneme dersi</span><div class="rk-sl-gunler" role="tablist" aria-label="Gün">' + sekme + '</div>' + dersler + '</div>' +
        '<div class="rk-sl-eylem"><button type="button" class="rk-vt-cta rk-sl-ayir" disabled>' + kac(k.cta || 'Deneme dersi ayır') + '</button>' +
        '<a class="rk-sl-incele" ' + B.bag(k) + '>' + kac(k.cta2 || 'Salonu incele') + ' ' + ik('fa-arrow-right') + '</a></div>' +
        '<p class="rk-sl-onay" role="status" aria-live="polite" hidden></p></div></div>';
    },
    kur: function (el, k) {
      var sec = null, ayir = el.querySelector('.rk-sl-ayir'), onay = el.querySelector('.rk-sl-onay'), varsay = k.cta || 'Deneme dersi ayır';
      el.querySelectorAll('[data-rk-gun]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = b.getAttribute('data-rk-gun');
          el.querySelectorAll('[data-rk-gun]').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
          el.querySelectorAll('[data-rk-gun-pano]').forEach(function (p) { p.hidden = p.getAttribute('data-rk-gun-pano') !== i; });
        });
      });
      el.querySelectorAll('[data-rk-ders]').forEach(function (b) {
        b.addEventListener('click', function () {
          sec = b.getAttribute('data-rk-ders');
          el.querySelectorAll('[data-rk-ders]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          ayir.disabled = false; ayir.textContent = sec + ' · yer ayır'; onay.hidden = true;
          olay(el, 'salon_ders_sec', { ders: sec });
        });
      });
      ayir.addEventListener('click', function () {
        if (!sec) { return; }
        onay.hidden = false; onay.innerHTML = ik('fa-circle-check') + ' ' + kac(sec) + ' deneme dersin ayrıldı. Önizleme: istek gönderilmedi.';
        ayir.disabled = true; ayir.textContent = varsay;
        olay(el, 'salon_deneme_ayir', { ders: sec });
      });
      var s = el.querySelector('[data-rk-bitis]');
      if (s) {
        var bitis = Date.parse(s.getAttribute('data-rk-bitis')), yaz = s.querySelector('[data-rk-kalan]');
        var tik = function () {
          if (!el.isConnected) { return; }
          var f = Math.max(0, bitis - Date.now()), g = Math.floor(f / 864e5), sa = Math.floor(f / 36e5) % 24, dk = Math.floor(f / 6e4) % 60;
          yaz.textContent = f ? 'Kampanya ' + g + ' gün ' + gs(sa) + ':' + gs(dk) + ' sonra bitiyor' : 'Kampanya bitti';
          if (f) { setTimeout(tik, 30000); }
        };
        tik();
      }
    }
  };
})();
