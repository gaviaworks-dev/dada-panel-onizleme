/* Besin Kütüphanesi listesi (madde 90): göz penceresi yalnız gösterir; düzenleme ⋯ > Düzenle ile besin.html'de.
   icerik.js'ten önce yüklenir; onaylanan değişikliğin satıra nasıl yazılacağını bu dosya söyler. */
(function(){
  'use strict';
  var AD = JSON.parse(document.currentScript.getAttribute('data-ad'));
  function sayi(v){ return v === '' || v == null ? '—' : Number(v).toLocaleString('tr-TR', { maximumFractionDigits: 2 }); }
  window.icerikSatir = function(r, h){
    var A = h.alan, n = r.querySelector('.rcp-name'), kat = AD.kat[A.kategori] || '', L = { 'Porsiyon': AD.por[A.porsiyon] || '', 'Enerji (kcal)': sayi(A.enerji), 'Lif (g)': sayi(A.lif) };
    n.textContent = n.title = A.ad; r.querySelector('.rcp-id .kb-alt-not').textContent = kat;
    Object.keys(L).forEach(function(k){ var c = r.querySelector('td[data-etk="' + k + '"] .kb-kisa'); if (c) c.textContent = L[k]; });
    r.setAttribute('data-kategori', A.kategori); r.setAttribute('data-baslik', A.ad); r.setAttribute('data-ara', [A.ad, kat, L['Porsiyon'], L['Enerji (kcal)'], L['Lif (g)']].join(' '));
  };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-bs-duzenle]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (r) a.href = 'besin.html?id=' + encodeURIComponent(r.getAttribute('data-satir'));
  }, true);
})();
