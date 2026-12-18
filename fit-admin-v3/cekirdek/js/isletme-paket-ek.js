/* Fit Admin · Listeleme Paketi Düzenle. Ortak betiklerden ÖNCE yüklenir: alanlar dolu değerle kurulur.
   Kayıt: <script type="application/json" id="pkKayit">{"varsayilan":"id","kayitlar":{"id":{…}}}
   Eski "Neler içeriyor" metni (ozellik) virgülden bölünür; [data-es] ile eşleşen parça kutuyu işaretler,
   eşleşmeyen parça "Diğer özellikler" çiplerine düşer, hiçbir parça kaybolmaz. */
(function(){
  'use strict';
  var D = document, $ = function(s, k){ return (k || D).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); };
  var F = $('#hbForm'), Q = new URLSearchParams(location.search), YER = $('[data-pk-yer]'); if (!F) return;
  function kucuk(x){ return String(x).toLocaleLowerCase('tr').replace(/["“”.]/g, '').replace(/\s+/g, ' ').trim(); }
  function alan(a){ return $('[data-alan-id="' + a + '"]', F); }
  function cevir(metin){
    var K = $$('input[data-es]', F), diger = [];
    String(metin || '').split(/[,;·•|\n]+/).map(function(x){ return x.trim(); }).filter(Boolean).forEach(function(p){
      var k = K.filter(function(x){ return x.getAttribute('data-es').split('|').some(function(y){ return kucuk(y) === kucuk(p); }); })[0];
      if (k) k.checked = true; else diger.push(p);
    });
    return diger;
  }
  if (Q.get('yeni') !== '1') {
    var V = JSON.parse($('#pkKayit').textContent), id = Q.get('id'); if (!V.kayitlar[id]) id = V.varsayilan;
    var K = V.kayitlar[id];
    $$('input[data-es]', F).forEach(function(x){ x.checked = false; });
    alan('ozellik-diger').setAttribute('data-deger', cevir(K.ozellik).join('|'));
    alan('ozellik').value = K.ozellik; if (K.ust) alan('ust').checked = true;
    ['ad', 'aciklama', 'ucret', 'gorsel', 'kampanya-sayisi'].forEach(function(a){ var i = alan(a); i.value = K[a] || ''; if (i.matches('input')) i.setAttribute('value', K[a] || ''); else i.textContent = K[a] || ''; });
    ['sure', 'durum'].forEach(function(a){
      var s = alan(a), o = $('button[data-deger="' + K[a] + '"]', s); $$('.is-sec', s).forEach(function(x){ x.classList.remove('is-sec'); });
      s.setAttribute('data-deger', K[a]); if (o) { o.classList.add('is-sec'); $('.ks-deger', s).textContent = o.getAttribute('data-ad'); }
    });
    $$('input[data-pk-yuzey]', F).forEach(function(x){ x.checked = (K.yuzey || []).indexOf(x.value) > -1; });
    $('.pnl-page-head .ph-sub').textContent = K.ad; D.title = K.ad + ' · ' + D.title;
    $('.status-dot', F).setAttribute('data-state', K.durum);
    var ab = $('[data-pk-abone]'); ab.textContent = K.abone + ' işletme'; ab.href = 'isletme-paketleri.html?sekme=sgAbone&suz-paket=' + id;
  }
  /* yerler yalnız üst sıra ya da etiket seçiliyse sorulur */
  function ciz(){ YER.hidden = !(alan('ust').checked || alan('etiket').checked); }
  F.addEventListener('change', ciz); ciz(); D.addEventListener('DOMContentLoaded', ciz);
})();
