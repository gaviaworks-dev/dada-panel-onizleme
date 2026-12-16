/* DadaFit · Sponsorlu seçki (16 Ara 2026, 3. tur)
   Beyar: "tıklıyorum, tarif seçkisi vardı Gastro'da; buranın banner'ı rengi değişebilir".
   Canlı dadagastro.com/tarifler/seckiler/<slug> düzeni: liste sayfası aynı kalır, üst bant markanın seçki bandına döner —
   "SEÇKİ" üst yazısı, marka + SPONSORLU rozeti, başlık, açıklama, hareket sayısı, sağda markanın ürün kartı.
   Fit'te: egzersiz-kutuphane-v1.html?secki=<id>. Izgara yalnız seçkinin hareketlerini gösterir; süzgeç ve sayfalama çalışır.
   Veri: DG_REKLAM_VERI.seckiler (araclar/reklam/kreatifler.json "seckiler"). Sponsorlu native kartlar buraya bağlanır. */
(function () {
  'use strict';
  var d = document, id = (location.search.match(/[?&]secki=([\w-]+)/) || [])[1];
  if (!id) { return; }
  var kac = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function kur() {
    var V = window.DG_REKLAM_VERI, S = V && V.seckiler && V.seckiler[id], top = d.querySelector('.lib-top'), grid = d.getElementById('libGrid');
    if (!S || !top || !grid) { return false; }
    var m = (V.markalar || {})[S.marka] || { ad: S.marka, renk: '#222' };
    d.documentElement.setAttribute('data-secki', id);
    /* Izgara: seçkide olmayan kartlar çıkar (DOM'dan), liste motoru "Tümü" ile yeniden süzülür */
    [].slice.call(grid.querySelectorAll('.ex-card')).forEach(function (c) {
      var s = (c.querySelector('[data-slug]') || {}).getAttribute ? c.querySelector('[data-slug]').getAttribute('data-slug') : '';
      if (S.hareketler.indexOf(s) < 0 && !c.hasAttribute('data-rk-birim')) { c.remove(); }
    });
    var hepsi = d.querySelector('#libFilters .df-fchip[data-val="all"]');
    if (hepsi) { hepsi.click(); }
    var urun = (S.urunler || []).slice(0, 2).map(function (u) {
      return '<a class="sk-urun" href="' + kac(u.hedef || '#') + '" target="_blank" rel="sponsored noopener">' +
        (u.gorsel ? '<span class="sk-urun-foto"><img src="' + kac(u.gorsel) + '" alt="" loading="lazy" decoding="async"></span>' : '<span class="sk-urun-foto sk-urun-yazi" lang="en">' + kac(m.kisaAd || m.ad) + '</span>') +
        '<b>' + kac(u.ad) + '</b>' + (u.fiyat ? '<span>' + kac(u.fiyat) + '</span>' : '') + '</a>';
    }).join('');
    top.classList.add('sk-hero');
    top.style.setProperty('--sk-renk', m.renk || '#222');
    top.style.setProperty('--sk-gorsel', 'url("' + S.gorsel + '")');
    top.innerHTML = '<div class="wrap sk-wrap"><div class="sk-sol">' +
      '<nav class="lib-crumb" aria-label="Sayfa yolu"><a href="dadafit-hub-v1.html" class="crumb-home"><i class="fa-solid fa-house" aria-hidden="true"></i><span class="sr-only">DadaFit ana sayfa</span></a>' +
      '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i><a href="egzersiz-kutuphane-v1.html">DadaFit Egzersizleri</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span class="cur">' + kac(S.baslik) + '</span></nav>' +
      '<span class="sk-ust"><i class="fa-solid fa-bookmark" aria-hidden="true"></i> Seçki</span>' +
      '<div class="sk-kimlik"><span class="sk-logo" lang="en">' + kac(m.kisaAd || m.ad) + '</span><span class="sk-rozet">Sponsorlu</span>' + (m.demo ? '<span class="sk-demo">Demo</span>' : '') + '</div>' +
      '<h1>' + kac(S.baslik) + '</h1><p class="lib-sub">' + kac(S.metin) + '</p>' +
      '<div class="lib-stats"><div class="lib-stat"><b>' + S.hareketler.length + '</b><span>hareket</span></div></div></div>' +
      (urun ? '<div class="sk-urunler" aria-label="' + kac(m.ad) + ' ürünleri">' + urun + '</div>' : '') + '</div>';
    d.title = S.baslik + ' — DadaFit';
    return true;
  }
  var n = 0;
  (function dene() { if (kur() || ++n > 40) { return; } setTimeout(dene, 100); })();
})();
