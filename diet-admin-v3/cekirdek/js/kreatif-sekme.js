/* Kreatif formu: tür ya da alan değişip Türe Özel sekmesi boşalınca Bilgiler sekmesi açılır (dört yönetim panelinde aynı dosya).
   Sekmenin görünmesi ve kaybolması rapor-sekme.css içinde. */
(function(){
  'use strict';
  var P = document.getElementById('pTur'), T = document.querySelector('.sa-form-tab[data-panel="pTur"]'), B = document.querySelector('.sa-form-tab[data-panel="pBilgi"]'); if (!P || !T || !B) return;
  function bak(){ if (!P.hidden && !P.querySelector(':scope > .form-sec:not([hidden])')) B.click(); }
  new MutationObserver(bak).observe(P, { attributes: true, attributeFilter: ['hidden'], subtree: true }); setTimeout(bak, 300);
})();
