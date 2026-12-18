/* Diyetisyen paneli · Bildirimler: "Tümünü Okundu Say" yeni satırları okundu yapar (geri alınabilir) */
(function(){
  'use strict';
  var b = document.querySelector('[data-pe-hepsi-okundu]'); if (!b) return;
  var K = document.querySelector(b.getAttribute('data-pe-hepsi-okundu')); if (!K) return;
  function yenile(){ K.dispatchEvent(new CustomEvent('kb:liste-yenile')); var s = K.querySelector('.chip.is-on[data-sekme]'); if (s) s.click(); }
  b.addEventListener('click', function(){
    var y = Array.prototype.slice.call(K.querySelectorAll('tr[data-durum="yeni"]'));
    if (!y.length) { if (window.kbBildir) window.kbBildir('Yeni bildirim yok'); return; }
    y.forEach(function(t){ t.setAttribute('data-durum', 'okundu'); var p = t.querySelector('.pstat'); p.textContent = 'Okundu'; p.className = 'pstat off'; var o = t.querySelector('[aria-label="Okundu işaretle"]'); if (o) o.hidden = true; });
    yenile();
    if (window.kbBildir) window.kbBildir(y.length + ' bildirim okundu', function(){ y.forEach(function(t){ t.setAttribute('data-durum', 'yeni'); var p = t.querySelector('.pstat'); p.textContent = 'Yeni'; p.className = 'pstat wait'; var o = t.querySelector('[aria-label="Okundu işaretle"]'); if (o) o.hidden = false; }); yenile(); });
  });
})();
