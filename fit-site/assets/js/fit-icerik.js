/* DadaFit · egzersiz kütüphanesinde onaylanan antrenör düzenlemeleri (madde 90, 91). ÖNİZLEME: kayıt yalnız bu tarayıcıda durur.
   Okuduğu: localStorage "dadaIcerik:fit" → "egzersiz:<id>" (biçim: docs/v3/icerik-onay-sozlesme.md). Yazmaz.
   Yalnız onaylanan hâl ve yalnız antrenörün değiştirdiği alanlar (`degisen`) sayfadaki değerin üstüne yazılır. Metinler kaçırılır. */
(function (kok) {
  'use strict';
  var D; try { D = JSON.parse(kok.localStorage.getItem('dadaIcerik:fit') || '{}'); } catch (e) { D = {}; }
  if (!D || typeof D !== 'object') D = {};
  function nesne(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function mt(x, n) { return typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, n || 300) : ''; }
  function kac(t) { return t.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var H = {};
  Object.keys(D).forEach(function (a) {
    var k = D[a]; if (a.indexOf('egzersiz:') || !nesne(k) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k.site || '')) return;
    var h = k.durum === 'onaylandi' ? k : nesne(k.onayli) ? k.onayli : null; if (!h || !nesne(h.alan) || !nesne(h.yazi)) return;
    var dg = Array.isArray(h.degisen) ? h.degisen : [], A = h.alan, o = {};
    function y(id) { return dg.indexOf(id) >= 0 && Array.isArray(h.yazi[id]) ? mt(h.yazi[id][1], 500) : ''; }
    if (y('ad')) o.ad = kac(y('ad')); if (y('aciklama')) o.ozet = kac(y('aciklama')); if (y('zorluk')) { o.seviye = kac(y('zorluk')); o.kademe = { baslangic: 1, orta: 2, ileri: 3 }[A.zorluk]; }
    if (y('ekipman')) o.ekipman = kac(y('ekipman')); if (y('kas-grubu')) o.bolge = kac(y('kas-grubu'));
    if (dg.indexOf('hedef-kaslar') >= 0 && Array.isArray(A['hedef-kaslar'])) { var ks = A['hedef-kaslar'].map(function (x) { return mt(x, 60); }).filter(Boolean); if (ks.length) { o.birincil = ks; o.ikincil = []; } }
    if (dg.indexOf('form-ipuclari') >= 0 && Array.isArray(A['form-ipuclari'])) { var ip = A['form-ipuclari'].map(function (x) { return nesne(x) ? mt(x.metin) : ''; }).filter(Boolean); if (ip.length) o.ipuclari = ip.map(function (x, i) { return ['fa-solid fa-lightbulb', 'İpucu ' + (i + 1), x]; }); }
    if (nesne(h.kapak) && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(h.kapak.veri || '')) o.kapak = h.kapak.veri;
    H[k.site] = o;
  });
  kok.FIT_ICERIK = {
    /* egzersiz-detay-v1.html: VERI tablosu */
    uygula: function (V) { Object.keys(H).forEach(function (s) { if (V[s]) Object.assign(V[s], H[s]); }); },
    /* egzersiz-kutuphane-v1.html: kartlar */
    kartlar: function () {
      Object.keys(H).forEach(function (s) {
        var o = H[s], b = document.querySelector('.ex-card .kyt-btn[data-slug="' + s + '"]'), c = b && b.closest('.ex-card'); if (!c) return;
        function yz(q, v) { var e = c.querySelector(q); if (e && v) e.innerHTML = v; }
        if (o.ad) { c.setAttribute('data-name', new DOMParser().parseFromString(o.ad, 'text/html').body.textContent); b.setAttribute('data-ad', c.getAttribute('data-name')); }
        yz('.ex-body h3 a', o.ad); yz('.ex-body p', o.ozet); if (o.kapak) c.querySelector('.ex-media').style.backgroundImage = 'url("' + o.kapak + '")';
        var l = c.querySelector('.ex-level'); if (o.kademe && l) { c.setAttribute('data-seviye', o.kademe); l.className = 'ex-level lv' + o.kademe; l.lastChild.textContent = o.seviye; }
        var t = c.querySelector('.ex-tag'); if (o.ekipman && t) { while (t.lastChild && t.lastChild.nodeType === 3) t.lastChild.remove(); t.insertAdjacentHTML('beforeend', ' ' + o.ekipman); }
      });
    }
  };
  if (document.getElementById('libGrid')) kok.FIT_ICERIK.kartlar();
})(window);
