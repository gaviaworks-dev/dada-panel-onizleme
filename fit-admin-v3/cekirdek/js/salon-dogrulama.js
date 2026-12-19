/* Madde 107 · salon formundaki "Son doğrulama tarihi". Sitedeki "Bilgiler yakın zamanda doğrulandı" satırı bunu okur
   (biçim: docs/v3/sahiplenme-sozlesme.md). ÖNİZLEME: kaydedilince localStorage dadaSalon:fit = { "<salon>": { dogrulama: "YYYY-AA-GG" | "" } }. */
(function(){
  'use strict';
  var A = 'dadaSalon:fit', E = document.querySelector('[data-alan-id="son-dogrulama-tarihi"]'), q = new URLSearchParams(location.search), ID = q.get('id') || 'ornek-spor-merkezi'; if (!E || q.has('yeni')) return;
  function oku(){ try { var v = JSON.parse(localStorage.getItem(A) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  var k = oku()[ID]; if (k && typeof k.dogrulama === 'string') E.setAttribute('data-deger', k.dogrulama); else if (ID !== 'ornek-spor-merkezi') E.setAttribute('data-deger', '');
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b) return;
    setTimeout(function(){ if (document.querySelector('#hbForm .frow.has-error') || b.closest('.kb-kaydet').classList.contains('is-kirli')) return; var D = oku(); D[ID] = Object.assign({}, D[ID], { dogrulama: (E.getAttribute('data-deger') || '').slice(0, 10) }); try { localStorage.setItem(A, JSON.stringify(D)); } catch (x) {} }, 0);
  });
})();
