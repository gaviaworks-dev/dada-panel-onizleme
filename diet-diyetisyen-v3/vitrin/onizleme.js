/* Profilde Görünüm (sayfaya özel): [data-oz="alan etiketi"] öğesi, aynı etiketli alanı yazdıkça gösterir. */
(function(){
  'use strict';
  var O = Array.prototype.slice.call(document.querySelectorAll('[data-oz]')); if (!O.length) return;
  function alan(ad){ return Array.prototype.filter.call(document.querySelectorAll('.frow'), function(f){ var e = f.querySelector('label, .flabel'); return e && e.textContent.replace('*', '').trim() === ad; })[0]; }
  function deger(f){ if (!f) return ''; var s = f.querySelector('.kb-secim'); if (s) return s.dataset.deger ? s.querySelector('.ks-deger').textContent.trim() : ''; var g = f.querySelector('input, textarea'); return g ? g.value.trim() : ''; }
  function ciz(){ O.forEach(function(o){ var v = deger(alan(o.dataset.oz)); if (v && o.hasAttribute('data-oz-para')) { v = v.replace(/^[₺€$£]/, ''); var n = parseFloat(v.replace(/\./g, '').replace(',', '.')); if (/^\d+(\.\d{1,2})?$/.test(v)) n = parseFloat(v); v = isNaN(n) ? v : n.toLocaleString('tr-TR'); } o.textContent = v || '—'; }); }
  ['input', 'change', 'click'].forEach(function(t){ document.addEventListener(t, function(){ setTimeout(ciz, 0); }); });
  ciz();
})();
