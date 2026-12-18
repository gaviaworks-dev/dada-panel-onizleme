/* İstatistikler: dönem seçimi sayaçları, grafikleri ve tabloları değiştirir.
   Veri sayfadaki <script data-donem-veri> içindedir; sayfa "Bu ay" ile açılır.
   d: data-d alanları · grafik: [ad, oran, metin] satırları (boş dizi = veri yok) · tablo: satır kimliği → sütun → değer */
(function(){
  'use strict';
  var kap = document.querySelector('[data-donem]'), kaynak = document.querySelector('script[data-donem-veri]');
  if (!kap || !kaynak) return;
  var V = JSON.parse(kaynak.textContent);
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function el(ad, metin, sinif){ var x = document.createElement(ad); if (metin != null) x.textContent = metin; if (sinif) x.className = sinif; return x; }

  function grafikYaz(G, satirlar){
    G.textContent = '';
    if (!satirlar.length) { G.appendChild(el('p', 'Bu dönem için veri yok.', 'pe-veri-yok')); return; }
    satirlar.forEach(function(s){
      var r = el('div', null, 'dp-cubuk'), c = el('i'); c.style.setProperty('--oran', s[1] + '%');
      r.appendChild(el('span', s[0])); r.appendChild(c); r.appendChild(el('b', s[2])); G.appendChild(r);
    });
  }
  function tabloYaz(L, satirlar){
    Object.keys(satirlar).forEach(function(id){
      var tr = L.querySelector('tr[data-satir="' + id + '"]'); if (!tr) return;
      Object.keys(satirlar[id]).forEach(function(etk){
        var td = tr.querySelector('td[data-etk="' + etk + '"]'), deger = satirlar[id][etk]; if (!td) return;
        td.firstElementChild.textContent = deger; td.classList.toggle('m-yok', deger === '—');
      });
      tr.setAttribute('data-ara', $$(':scope > td:not(.m-eylem)', tr).map(function(td){ return $$('.rcp-name, .kb-alt-not, .kb-kisa, .kb-tarih, .pstat', td).map(function(x){ return x.textContent; }).join(' '); }).join(' '));
    });
    L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
  }
  function uygula(k){
    var v = V[k]; if (!v) return;
    $$('[data-d]').forEach(function(x){ var m = v.d[x.getAttribute('data-d')]; if (m == null) return; x.textContent = m; x.classList.toggle('is-yok', m === 'Veri yok'); });
    $$('[data-d-grafik]').forEach(function(G){ grafikYaz(G, v.grafik[G.getAttribute('data-d-grafik')] || []); });
    Object.keys(v.tablo).forEach(function(id){ var L = document.getElementById(id); if (L) tabloYaz(L, v.tablo[id]); });
    $$('[data-aktar-dosya]').forEach(function(b){ b.setAttribute('data-aktar-dosya', b.getAttribute('data-aktar-dosya').replace(/-(son|bu)-.*$/, '') + '-' + v.dosya); });
  }
  kap.addEventListener('click', function(e){
    var c = e.target.closest('.chip[data-donem-sec]'); if (!c || c.classList.contains('is-on')) return;
    $$('.chip', kap).forEach(function(x){ x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
    uygula(c.getAttribute('data-donem-sec'));
  });
  /* veri/seans-ozet.js bu ayı seans listesinden hesaplayıp veriyi yeniler */
  window.kbDonemYenile = function(){ V = JSON.parse(kaynak.textContent); var c = kap.querySelector('.chip.is-on'); uygula(c ? c.getAttribute('data-donem-sec') : '30'); };
  window.kbDonemYenile();
})();
