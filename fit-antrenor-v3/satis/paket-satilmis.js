/* Satılmış paket çöpe taşınmaz (Diet diyetisyen panelindeki kuralla aynı; bkz. oradaki satis/paket-kip.js).
   İade edilmiş satış da satıştır: satış kaydı durduğu için paket de durur. Yayından kaldırmak her zaman mümkündür.
   Liste: satılmış satır data-satilmis taşır, çöp düğmesi yoktur; toplu seçimde seçimden çıkar.
   Paket formu: çöp düğmesindeki data-satilmis-paketler="kimlik kimlik"; adreste kimlik yoksa ilk kimlik açıktır. */
(function(){
  'use strict';
  function uyar(m){ window.kbBildir(m, null, 'uyari'); }
  window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('#lPaketler [data-toplu="cop"], [data-satilmis-paketler]'); if (!b) return;
    if (b.hasAttribute('data-satilmis-paketler')) {
      var S = b.getAttribute('data-satilmis-paketler').split(' '), id = new URLSearchParams(location.search).get('id') || S[0]; if (S.indexOf(id) < 0) return;
      e.preventDefault(); e.stopImmediatePropagation(); uyar('Satılmış paket çöpe taşınmaz; yayından kaldırabilirsin'); return;
    }
    var K = Array.prototype.map.call(document.querySelectorAll('#lPaketler tr[data-satilmis]'), function(r){ return r.querySelector('.kb-onay-kutu'); }).filter(function(k){ return k && k.checked; }); if (!K.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    K.forEach(function(k){ k.checked = false; k.dispatchEvent(new Event('change', { bubbles: true })); });
    uyar((K.length === 1 ? 'Satılmış paket' : 'Satılmış ' + K.length + ' paket') + ' çöpe taşınmaz; seçimden çıkarıldı. Yayından kaldırabilirsin');
  }, true);
})();
