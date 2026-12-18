/* Listeden açılan kayıt (sayfaya özel; çekirdek betiklerinden ÖNCE yüklenir).
   Sayfadaki <script type="application/json" data-kayitlar> : { "<?id=>": kayıt }. Adreste id yoksa sayfanın kendi örneği kalır.
   kayıt: h başlık · alt alt satır · d [[eski, yeni]] metin ve öznitelik değişimi · a { "Alan adı": değer } · o { "Özet adı": html }
          g { "#bölüm": html } · n { "seçici": { öznitelik: değer ya da null } }
   ?yeni=1&danisan=… : yeni kayıt ekranında danışan seçili gelir. */
(function(){
  'use strict';
  var Q = new URLSearchParams(location.search), M = document.querySelector('main');
  function hepsi(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function ad(x){ return (x ? x.textContent : '').replace('*', '').replace(/\s+/g, ' ').trim(); }
  function satir(isim){ return hepsi('.frow, .sc-field', M).filter(function(f){ return ad(f.querySelector('label:not(.toggle):not(.kb-secenek), .flabel')) === isim; })[0]; }
  function secim(s, v){
    var b = hepsi('.kb-secim-liste button', s).filter(function(x){ return x.getAttribute('data-deger') === v; })[0], y = s.querySelector('.ks-deger');
    s.setAttribute('data-deger', v); s.classList.toggle('is-dolu', !!v); if (y) y.textContent = b ? b.getAttribute('data-ad') : s.getAttribute('data-bos') || '';
    hepsi('.is-sec', s).forEach(function(x){ x.classList.remove('is-sec'); }); if (b) b.classList.add('is-sec');
  }
  function yaz(isim, v){
    if (typeof v === 'boolean') { hepsi('input[type="checkbox"]', M).forEach(function(x){ if (x.getAttribute('aria-label') === isim) { x.checked = v; x.toggleAttribute('checked', v); } }); return; }
    var f = satir(isim), x; if (!f) return;
    if ((x = f.querySelector('.kb-secim'))) { secim(x, v); return; }
    if ((x = f.querySelector('.kb-tarih-sec, [data-bagla]'))) { x.setAttribute('data-deger', v); return; }
    if ((x = f.querySelector('.kz-alan, .kb-dosya'))) { x.innerHTML = v; return; }
    if ((x = f.querySelector('textarea'))) { x.value = v; x.defaultValue = v; return; }
    if ((x = f.querySelector('input'))) { x.value = v; x.setAttribute('value', v); }
  }
  function ozet(isim, html){
    hepsi('.kb-degerler dt, .kb-ozet-dl dt, .dp-ozet small', M).forEach(function(t){ if (ad(t) === isim && t.nextElementSibling) t.nextElementSibling.innerHTML = html; });
  }
  function degis(kok, L){
    function c(s){ L.forEach(function(x){ s = s.split(x[0]).join(x[1]); }); return s; }
    function nitelik(e){ Array.prototype.slice.call(e.attributes).forEach(function(a){ if (/^(class|id|style)$/.test(a.name)) return; var y = c(a.value); if (y !== a.value) e.setAttribute(a.name, y); }); }
    var w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { if (n.parentElement && n.parentElement.closest('.kb-secim-liste, [data-kayitlar]')) continue; var y = c(n.nodeValue); if (y !== n.nodeValue) n.nodeValue = y; }
    if (kok.attributes) nitelik(kok);
    hepsi('*', kok).forEach(function(e){
      if (e.closest('.kb-secim-liste, [data-kayitlar]')) return; /* seçenek listesi bütün kişileri taşır */
      nitelik(e); if (e.content) degis(e.content, L);
    });
  }
  if (!M) return;
  if (Q.get('yeni') === '1') {
    var dk = Q.get('danisan') || '', df = dk && satir('Danışan'), ds = df && df.querySelector('.kb-secim');
    if (ds && hepsi('button[data-deger]', ds).some(function(b){ return b.getAttribute('data-deger') === dk; })) ds.setAttribute('data-yeni-deger', dk);
    var sk = Q.get('sablon') || '', sf = sk && satir('Plan şablonu'), ss = sf && sf.querySelector('.kb-secim'), so = ss && hepsi('button[data-deger]', ss).filter(function(b){ return b.getAttribute('data-deger') === sk; })[0];
    if (so) { ss.setAttribute('data-yeni-deger', sk); window.addEventListener('load', function(){ var g = satir('Plan adı'), i = g && g.querySelector('input'); if (i && !i.value) { i.value = so.getAttribute('data-ad'); i.dispatchEvent(new Event('input', { bubbles: true })); } }); }
    return;
  }
  var V = document.querySelector('[data-kayitlar]'), K = V && JSON.parse(V.textContent)[Q.get('id')]; if (!K) return;
  M.setAttribute('data-kayit-varsayilan', Q.get('id')); /* kaydı bu betik doldurdu; ortak kayit-doldur.js üstüne yazmasın */
  if (K.d) { degis(M, K.d); hepsi('body template').forEach(function(t){ if (M.contains(t)) return; degis(t, K.d); degis(t.content, K.d); }); }
  var h = M.querySelector('.pnl-page-head h1'), s = M.querySelector('.pnl-page-head .ph-sub');
  if (K.h && h) h.textContent = K.h;
  if (K.alt != null && s) s.textContent = K.alt;
  function her(o, f){ Object.keys(o || {}).forEach(function(q){ f(q, o[q]); }); }
  her(K.g, function(q, v){ hepsi(q, M).forEach(function(e){ e.innerHTML = v; }); });
  her(K.a, yaz);
  her(K.o, ozet);
  her(K.n, function(q, v){ hepsi(q, M).forEach(function(e){ her(v, function(a, d){ if (d === null) e.removeAttribute(a); else e.setAttribute(a, d); }); }); });
})();
