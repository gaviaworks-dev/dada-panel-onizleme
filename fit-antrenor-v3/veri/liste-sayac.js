/* Sayaç = liste. Karttaki sayı aynı sayfadaki satırlardan hesaplanır; satır eklenince, silinince ya da durumu değişince yenilenir.
   data-ls-say="#liste|özellik|değer" satır sayısı · data-ls-topla="#liste|Sütun" para toplamı
   data-ls-puan="#liste|ort|adet|tavsiye" (biri) · data-ls-dagilim="#liste" puan çubukları. Tavsiye: 4 ve 5 yıldız. */
(function(){
  'use strict';
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  function satirlar(L){ return Array.prototype.filter.call(L.querySelectorAll('tbody tr[data-satir]'), function(r){ return r.getAttribute('data-durum') !== 'cop'; }); }
  function sutun(L, ad){ var n = -1; her('thead th', function(h, i){ if (h.textContent.trim().toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr')) n = i; }, L); return n; }
  function degerler(L, ad){ var n = sutun(L, ad); return n < 0 ? [] : satirlar(L).map(function(r){ return r.cells[n] ? r.cells[n].textContent.trim() : ''; }); }
  function yaz(x, m){ if (x.textContent !== m) x.textContent = m; }
  function puanlar(L){ return degerler(L, 'Puan').map(function(t){ return parseInt(t, 10); }).filter(function(p){ return p >= 1 && p <= 5; }); }
  function hesapla(){
    her('[data-ls-say]', function(x){ var a = x.getAttribute('data-ls-say').split('|'), L = document.querySelector(a[0]); if (L) yaz(x, String(satirlar(L).filter(function(r){ return r.getAttribute('data-' + a[1]) === a[2]; }).length)); });
    her('[data-ls-topla]', function(x){
      var a = x.getAttribute('data-ls-topla').split('|'), L = document.querySelector(a[0]); if (!L) return;
      var t = degerler(L, a[1]).reduce(function(n, m){ return n + (parseFloat(m.replace(/[^\d,]/g, '').replace(',', '.')) || 0); }, 0);
      yaz(x, t.toLocaleString('tr-TR', { minimumFractionDigits: t % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' ₺');
    });
    her('[data-ls-puan]', function(x){
      var a = x.getAttribute('data-ls-puan').split('|'), L = document.querySelector(a[0]); if (!L) return; var P = puanlar(L), n = P.length;
      if (a[1] === 'adet') yaz(x, n + ' değerlendirme');
      if (a[1] === 'ort') yaz(x, n ? (P.reduce(function(t, p){ return t + p; }, 0) / n).toFixed(1).replace('.', ',') : '—');
      if (a[1] === 'tavsiye') yaz(x, n ? '%' + Math.round(100 * P.filter(function(p){ return p >= 4; }).length / n) : '—');
    });
    her('[data-ls-dagilim]', function(K){
      var L = document.querySelector(K.getAttribute('data-ls-dagilim')); if (!L) return; var P = puanlar(L);
      her('.dp-cubuk', function(c){ var y = parseInt(c.querySelector('span').textContent, 10), n = P.filter(function(p){ return p === y; }).length; c.querySelector('i').style.setProperty('--oran', (P.length ? Math.round(100 * n / P.length) : 0) + '%'); yaz(c.querySelector('b'), String(n)); }, K);
    });
  }
  hesapla();
  if (window.MutationObserver) her('[data-liste] tbody', function(t){ new MutationObserver(hesapla).observe(t, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-durum'] }); });
})();
