/* Fit Admin · Salon Branşları (Taksonomi türü)
   Salonda kullanılan branş silinmez, yalnız pasife alınır. Öbür taksonomi türlerine karışmaz. */
(function(){
  'use strict';
  var TUR = 'salon-branslari', L = document.querySelector('[data-tak-liste]');
  function dur(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  function kilitli(r){ return r && r.dataset.durum === TUR && +r.getAttribute('data-salon') > 0; }
  function uyar(ad, n){ window.kbBildir('“' + ad + '” ' + n + ' salonda kullanılıyor, silinmez. Durumunu Pasif yaparsanız seçeneklerden kalkar.', null, 'uyari'); }
  if (L) {
    document.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('[data-tak-liste] [data-sil], [data-tak-liste] [data-toplu="cop"]'); if (!b) return;
      if (b.hasAttribute('data-sil')) { var r = b.closest('tr'); if (kilitli(r)) { dur(e); uyar(r.dataset.baslik, r.getAttribute('data-salon')); } return; }
      var k = Array.prototype.filter.call(L.querySelectorAll('tr.is-secili[data-satir]'), kilitli);
      if (!k.length) return;
      dur(e);
      if (k.length === 1) uyar(k[0].dataset.baslik, k[0].getAttribute('data-salon'));
      else window.kbBildir('Seçilen ' + k.length + ' branş salonlarda kullanılıyor, silinmez. Pasif Yap ile seçeneklerden kaldırabilirsiniz.', null, 'uyari');
    }, true);
    return;
  }
  var q = new URLSearchParams(location.search), n = +q.get('kayit');
  if (document.body.getAttribute('data-sayfa') !== 'hareket.taksonomi-terim' || q.get('tur') !== TUR || !(n > 0)) return;
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.ph-actions .danger[data-onay-baslik]'); if (!b) return;
    dur(e); uyar(q.get('ad') || '', n);
  }, true);
})();
