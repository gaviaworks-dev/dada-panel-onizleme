/* Paket yayını iki kipte çalışır (canlı ayar: config/hizalama/v2.php paket_dogrudan_yayin, varsayılan açık).
   Açık: kaydedilen paket ve fiyat hemen yayına girer. Kapalı (?kip=onay ile görülür): yeni paket ve yayındaki fiyat değişikliği onaya gider.
   [data-kip-onay="metin"]: onay kipinde yazılacak metin · [data-kaydet][data-kip-yeni]: yeni paketin bildirimi · [data-kip-fiyat]: onaydaki fiyat */
(function(){
  'use strict';
  var onay = /[?&]kip=onay/.test(location.search), yeni = /[?&]yeni=1/.test(location.search);
  function hepsi(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  /* satır menüsü: yalnız o satırın durumunda geçerli işlemler */
  var GOSTER = { 'yayinda': /Yayından kaldır/, 'onay-bekliyor': /Yayından kaldır/, 'reddedildi': /onaya gönder/, 'yayinda-degil': onay ? /onaya gönder/ : /Yeniden yayınla/ };
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-diger]'), r = b && b.closest('tr[data-satir]'); if (!r) return;
    var k = GOSTER[r.getAttribute('data-durum')]; if (!k) return;
    hepsi('.kb-diger-menu button').forEach(function(x){ x.hidden = !k.test(x.textContent); });
  }, true);
  /* satılmış paket silinmez */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-paket-sil]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.kbBildir('Satılmış paket silinmez; yayından kaldırabilirsin', null, 'uyari');
  }, true);
  if (!onay) return;
  hepsi('[data-kip-onay]').forEach(function(x){ x.textContent = x.getAttribute('data-kip-onay'); });
  hepsi('[data-kaydet][data-kip-yeni]').forEach(function(b){
    b.setAttribute('data-yeni-bildir', b.getAttribute('data-kip-yeni')); if (!yeni) return;
    b.setAttribute('data-bildir', b.getAttribute('data-kip-yeni'));
  });
  /* yayındaki paketin fiyatı değişirse yeni fiyat onaya gider, eski fiyat geçerli kalır */
  var F = hepsi('#hizmetForm .frow').filter(function(f){ var l = f.querySelector('label'); return l && l.textContent.replace('*', '').trim() === 'Fiyat'; })[0], g = F && F.querySelector('input'), ilk = g && g.value, Y = document.querySelector('[data-kip-fiyat]');
  if (g && Y && !yeni) document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]:not([data-kaydet-tur])'); if (!b) return; var d = !!g.value.trim() && g.value.trim() !== ilk;
    b.setAttribute('data-bildir', d ? 'Güncellendi; yeni fiyat onaya gönderildi' : 'Hizmet paketi güncellendi');
    Y.textContent = d ? g.value + ' ₺ · Onayda' : '—';
  }, true);
})();
