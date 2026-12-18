/* Atama formundaki şablon listesi · iki panelde birebir aynı dosya; birinde değişen öbürüne de kopyalanır.
   Bu tarayıcıda kaydedilen ve kopyalanan şablonlar (dadaProgram:<marka>) listeye eklenir, adı değişen hazır şablonun yeni adı yazılır.
   <script src="atama-sablon.js" data-marka="fit|diet"></script> · kaydı forma yazan betikten (ornek-kayit.js, kayit-sec.js) ÖNCE yüklenir.
   Gerçek sistemde liste sunucudan gelir, bu dosya kalkar. */
(function(){
  'use strict';
  var M = document.currentScript.getAttribute('data-marka'), K = document.getElementById('atKapak'), S = K && K.parentNode.querySelector('.kb-secim'), L = S && S.querySelector('.kb-secim-liste'), D = {}; if (!L) return;
  try { D = JSON.parse(localStorage.getItem('dadaProgram:' + M) || '{}'); } catch (e) {} if (!D || typeof D !== 'object' || Array.isArray(D)) return;
  Object.keys(D).forEach(function(id){
    var A = D[id] && D[id].alan, ad = A && String(A[M === 'diet' ? 'ad' : 'program-adi'] || '').replace(/\s+/g, ' ').trim(); if (!ad || !/^[a-z0-9-]+$/.test(id)) return;
    var b = L.querySelector('button[data-deger="' + id + '"]');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-deger', id); L.appendChild(b); }
    b.setAttribute('data-ad', ad); b.textContent = ad; if (M === 'fit' && A['ozel_program-tipi']) b.setAttribute('data-tur', A['ozel_program-tipi']);
    if (S.getAttribute('data-deger') === id) S.querySelector('.ks-deger').textContent = ad;
  });
})();
