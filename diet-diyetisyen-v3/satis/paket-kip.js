/* Paket yayını iki kipte çalışır (canlı ayar: config/hizalama/v2.php paket_dogrudan_yayin, varsayılan açık).
   Açık: kaydedilen paket ve fiyat hemen yayına girer. Kapalı (?kip=onay ile görülür): yeni paket ve yayındaki fiyat değişikliği onaya gider.
   [data-kip-onay="metin"]: onay kipinde yazılacak metin · [data-kaydet][data-kip-yeni]: yeni paketin bildirimi · [data-kip-fiyat]: onaydaki fiyat */
(function(){
  'use strict';
  var onay = /[?&]kip=onay/.test(location.search), yeni = /[?&]yeni=1/.test(location.search);
  function hepsi(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  /* satır menüsü: yalnız o satırın durumunda geçerli işlemler */
  var GOSTER = { 'yayinda': /Yayından kaldır/, 'onay-bekliyor': /Yayından kaldır/, 'reddedildi': /onaya gönder/, 'yayinda-degil': onay ? /onaya gönder/ : /Yeniden yayınla/, 'cop': /geri al/ };
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-diger]'), r = b && b.closest('tr[data-satir]'); if (!r) return;
    var k = GOSTER[r.getAttribute('data-durum')]; if (!k) return;
    hepsi('.kb-diger-menu button').forEach(function(x){ x.hidden = !k.test(x.textContent); });
  }, true);
  /* satılmış paket çöpe taşınmaz: toplu seçimde satılmış olanlar seçimden çıkar */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('#pkListe [data-toplu="cop"]'); if (!b) return;
    var S = hepsi('#pkListe tr[data-satir][data-satilmis]').filter(function(r){ var k = r.querySelector('.kb-onay-kutu'); return k && k.checked; }); if (!S.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    S.forEach(function(r){ var k = r.querySelector('.kb-onay-kutu'); k.checked = false; k.dispatchEvent(new Event('change', { bubbles: true })); });
    window.kbBildir(S.length === 1 ? 'Satılmış paket çöpe taşınmaz; seçimden çıkarıldı. Yayından kaldırabilirsin' : 'Satılmış ' + S.length + ' paket çöpe taşınmaz; seçimden çıkarıldı. Yayından kaldırabilirsin', null, 'uyari');
  }, true);
  /* kayıt sayfası: satılmış paket çöpe taşınmaz */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-paket-sil]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.kbBildir('Satılmış paket çöpe taşınmaz; yayından kaldırabilirsin', null, 'uyari');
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
