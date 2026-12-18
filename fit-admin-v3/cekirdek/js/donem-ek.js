/* Fit Admin · Dönem önerileri: Ramazan döneminde Ramazan etiketleri ve örnekleri, öbür dönemlerde genel olanlar.
   Yalnız etiket ve yer tutucu değişir; yazılmış değere dokunulmaz. Dönem, Türkçe adından anlaşılır. */
(function () {
  'use strict';
  var ad = document.querySelector('[data-alan-id="donem-adi"]'), alanlar = document.querySelectorAll('[data-donem-oneri]');
  if (!ad || !alanlar.length) return;
  function turkce() { var d = document.querySelector('[data-dil-secici] .is-on[data-dil]'); return !d || d.dataset.dil === 'tr'; }
  function uygula() {
    if (!turkce() || (window.kbGezinme && window.kbGezinme())) return; /* dil değişirken ve çeviri yazılırken dönemin türü değişmez */
    var r = /ramazan/.test(ad.value.toLocaleLowerCase('tr'));
    Array.prototype.forEach.call(alanlar, function (a) {
      var e = a.getAttribute(r ? 'data-ramazan-ad' : 'data-genel-ad'), l = document.querySelector('label[for="' + a.id + '"]');
      a.placeholder = a.getAttribute(r ? 'data-ramazan-ornek' : 'data-genel-ornek');
      if (e && l) l.textContent = e;
    });
  }
  ad.addEventListener('input', uygula); ad.addEventListener('change', uygula); document.addEventListener('kb-dil-degisti', function () { setTimeout(uygula, 0); });
  uygula();
})();
