/* Seanslar, Filtreler penceresi: danışan seçeneklerinde tam adın yanında küçük üye no. Çok danışan olunca çıkan arama ortaktır, numarayı da bulur.
   Numaralar veri/danisanlar.js içindedir (örnek). Süzme işine dokunmaz. */
(function(){
  'use strict'; var D = window.KB_DANISAN; if (!D) return;
  function kur(){
    Array.prototype.forEach.call(document.querySelectorAll('.kb-arac-grup[data-suz="danisan"]'), function(G){
      if (G.hasAttribute('data-uye-no')) return; G.setAttribute('data-uye-no', '');
      var L = Array.prototype.slice.call(G.querySelectorAll('.kb-secenek'));
      L.forEach(function(l){ var d = D[l.querySelector('input').value]; if (!d) return; var k = document.createElement('span'); k.className = 'ks-alt'; k.textContent = d[1]; k.title = 'Üye no ' + d[1]; l.appendChild(k); });
    });
  }
  kur(); document.addEventListener('DOMContentLoaded', kur);
})();
