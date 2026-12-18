/* Müsaitlik · Hızlı Kural, Günü Kopyala, Kaydedilmiş Düzene Dön (sayfaya özel): seçilen gün ve saat aralığını o an seçili görüşme şekliyle açar. Randevulu saatlere dokunmaz. */
(function(){
  'use strict';
  /* bir saati istenen görüşme şekline getirir (boş: kapalı); ızgaranın kendi tıklama davranışı kullanılır */
  function getir(el, tur){
    if ((el.dataset.tur || '') === tur) return 0;
    var t = document.querySelector('[data-dp-tur="' + (tur || el.dataset.tur) + '"]'), eski = document.querySelector('[data-dp-tur].is-sec'); if (t && t !== eski) t.click();
    el.click(); if (eski && eski !== t) eski.click(); return 1;
  }
  function secili(K){ return Array.prototype.map.call(K.querySelectorAll('[data-hk-gunler] input:checked'), function(x){ return x.value; }); }
  document.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('[data-hk-sec]');
    if (k) { var l = k.dataset.hkSec.split(','); k.closest('.frow').querySelectorAll('[data-hk-gunler] input').forEach(function(x){ x.checked = l.indexOf(x.value) >= 0; }); return; }
    k = e.target.closest && e.target.closest('[data-hk-geri]');
    if (k) { window.kbOnay({ baslik: 'Kaydedilmiş düzene dönülsün mü?', metin: 'Kaydetmediğin değişiklikler silinir.', evet: 'Geri Dön', ikon: 'fa-rotate-left', evetIs: function(){ window.kbGecisOnayli = true; location.reload(); } }); return; }
    k = e.target.closest && e.target.closest('[data-hk-yapistir]');
    if (k) {
      var P = k.closest('.kb-cekmece, .kb-pencere'), kay = P.querySelector('[data-hk="kaynak"]').dataset.deger, hg = secili(P).filter(function(x){ return x !== kay; }), say = 0;
      if (!hg.length) { window.kbBildir('En az bir başka gün seç', null, 'uyari'); return; }
      var HF = document.querySelector('.dp-hafta'), sira = Array.prototype.filter.call(HF.querySelectorAll('.dp-dilim'), function(x){ return x.dataset.gun === kay; });
      hg.forEach(function(g){ Array.prototype.filter.call(HF.querySelectorAll('.dp-dilim'), function(x){ return x.dataset.gun === g; }).forEach(function(x, n){ if (!x.classList.contains('is-dolu') && !sira[n].classList.contains('is-dolu')) say += getir(x, sira[n].dataset.tur || ''); }); });
      P.querySelector('[data-kapat]').click(); window.kbBildir(say ? say + ' saat değişti' : 'Günler zaten aynı'); return;
    }
    var b = e.target.closest && e.target.closest('[data-hk-uygula]'); if (!b) return;
    var K = b.closest('.kb-cekmece, .kb-pencere'), H = document.querySelector('.dp-hafta'), tur = (document.querySelector('[data-dp-tur].is-sec') || {}).dataset.dpTur;
    function d(a){ return K.querySelector('[data-hk="' + a + '"]').dataset.deger; }
    var gun = Array.prototype.map.call(K.querySelectorAll('[data-hk-gunler] input:checked'), function(x){ return x.value; }), bas = d('bas'), bit = d('bit'), ara = d('ara');
    if (!gun.length || bas >= bit) { window.kbBildir(gun.length ? 'Bitiş, başlangıçtan sonra olmalı' : 'En az bir gün seç', null, 'uyari'); return; }
    var saat = '', n = 0, kalan = !!(K.querySelector('[data-hk-kalan]') || {}).checked;
    Array.prototype.forEach.call(H.children, function(el){
      if (el.classList.contains('dh-saat')) { saat = el.textContent; return; }
      if (!el.classList.contains('dp-dilim') || el.classList.contains('is-dolu') || gun.indexOf(el.dataset.gun) < 0 || 0) return;
      if (saat < bas || saat >= bit || saat === ara) { if (kalan) n += getir(el, ''); return; }
      n += getir(el, tur);
    });
    K.querySelector('[data-kapat]').click(); window.kbBildir(n ? n + ' saat değişti' : 'Bu saatler zaten açık');
  });
})();
