/* Reklam veren panelinin rapor sayfaları · kaynak: ortak-v3/rapor/rapor-veren.js (panel kopyası elle değiştirilmez)
   Sayfalar bütün reklam verenlere ortaktır; satırlar ve seçenekler oturumdaki markanın dosyasından (veri/rapor/<kimlik>.js) gelir.
   Ortak bileşenlerden önce çalışır: liste ve seçim kutuları dolu kurulur. Hesap yapmaz, sayıları RP.hesap verir.
   [data-rv-raporlar]  Raporlarım satırları · [data-rv-kampanya]  performans sayfasının kampanya seçimi */
(function(){
  'use strict';
  var R = window.RAPOR, RK = R && R.reklam, $ = function(s, k){ return (k || document).querySelector(s); };
  var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var ik = function(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; };
  var bos = function(b, m, ek){ return '<section class="pnl-card"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-chart-simple') + '</div><h2>' + esc(b) + '</h2><p>' + esc(m) + '</p>' + (ek || '') + '</div></section>'; };
  var ornek = function(){ document.querySelectorAll('.rp-ornek').forEach(function(x){ x.hidden = true; }); };

  /* ---------- Raporlarım ---------- */
  var tb = $('[data-rv-raporlar]');
  if(tb){
    var L = RK ? RK.raporlar.slice() : [], RP = window.RP;
    if(!L.length){ ornek(); $('#rpListe').outerHTML = bos('Henüz rapor yok', 'Kampanyanızın dönem raporu hazır olunca burada listelenir.', '<a class="btn btn-ghost btn-sm" href="performans.html">Performansımı Aç</a>'); }
    else tb.innerHTML = L.map(function(r){
      var V = RP.hesap.rapor(r.kampanya, r.bas, r.bit), o = V.ozet, dn = RP.aralik(RP.gun(r.bas), RP.gun(r.bit)), h = 'rapor.html?rapor=' + encodeURIComponent(r.id), d = esc(V.ad + ' · ' + dn), y = esc(RK.yol + r.id);
      return '<tr data-satir="' + esc(r.id) + '" data-baslik="' + d + '" data-href="' + h + '" data-kampanya="' + esc(r.kampanya) + '" data-ara="' + esc(V.ad + ' ' + V.kod + ' ' + dn) + '"><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><a class="rcp-name" href="' + h + '">' + esc(V.ad) + '</a><div class="rcp-by">' + dn + '</div></div></div></td>'
        + '<td><span class="kb-kisa">' + RP.sayi(o.g) + '</span></td><td><span class="kb-kisa">' + RP.sayi(o.t) + '</span><div class="rcp-by">' + RP.yuzde(o.ctr, 2) + ' CTR</div></td><td class="kb-gizle-t"><span class="kb-tarih">' + esc(r.olusturuldu) + '</span></td>'
        + '<td><div class="row-acts"><a class="ia-btn" href="' + h + '" aria-label="' + d + ' raporunu aç" title="Aç">' + ik('fa-eye') + '</a><a class="ia-btn" href="' + y + '.pdf" target="_blank" rel="noopener" aria-label="' + d + ' PDF Görüntüle" title="PDF Görüntüle">' + ik('fa-file-pdf') + '</a></div></td></tr>';
    }).join('');
  }

  /* ---------- Performansım ---------- */
  var S = $('[data-rv-kampanya]');
  if(S){
    var K = RK ? RK.kampanyalar : [], kok = $('[data-rp]');
    if(!K.length){ ornek(); kok.outerHTML = bos('Henüz ölçüm yok', 'Kampanyanız yayına girince gösterim ve tıklamalar burada toplanır.', '<a class="btn btn-ghost btn-sm" href="../reklam/index.html">Kampanyalarımı Aç</a>'); return; }
    var kl = $('.kb-secim', S), q = (new URLSearchParams(location.search).get('kampanya') || '').toLowerCase(), sec = K.filter(function(k){ return q && (k.id === q || String(k.kod).toLowerCase() === q); })[0];
    $('.kb-secim-liste', kl).insertAdjacentHTML('beforeend', K.map(function(k){ return '<button type="button" data-deger="' + esc(k.id) + '" data-ad="' + esc(k.ad) + '"' + (sec === k ? ' class="is-sec"' : '') + '>' + esc(k.ad) + '<span class="ks-alt">' + esc(k.kod) + '</span></button>'; }).join(''));
    if(sec){ kl.dataset.deger = sec.id; kl.classList.add('is-dolu'); $('.ks-deger', kl).textContent = sec.ad; }
  }

  /* ---------- Rapor: geri bildirim bağı bu rapora gider ---------- */
  var gb = $('[data-rv-gb]');
  if(gb){ var id = new URLSearchParams(location.search).get('rapor'), r = RK && RK.raporlar.filter(function(x){ return x.id === id; })[0]; if(r) gb.href += '?rapor=' + encodeURIComponent(r.id); else gb.hidden = true; }
})();
