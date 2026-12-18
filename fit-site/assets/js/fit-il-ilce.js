/* =====================================================================
   DADAFIT · İL VE İLÇE SEÇİCİ
   <select data-fit-il="grup"> ve <select data-fit-ilce="grup">
   Seçenekler il-ilce.js'ten (81 il, 973 ilçe) gelir; o dosya bundan önce yüklenir.
   Değer <select>'te durur, yerine aramalı liste görünür (görünüm: fit-shell.css .fk-cc-*).
   İl değişince ilçe boşalır. Seçimde input ve change olayları atılır.
   ===================================================================== */
(function (kok) {
  'use strict';
  var d = kok.document, V = kok.KB_IL_ILCE || [], no = 0;
  function kucuk(x) { return String(x).toLocaleLowerCase('tr').trim(); }
  function kacis(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function doldur(s, l, bos) { s.innerHTML = '<option value="">' + bos + '</option>' + l.map(function (x) { return '<option>' + kacis(x) + '</option>'; }).join(''); s.value = ''; }
  function kur(s) {
    if (s.__fitIl) return;
    var ilMi = s.hasAttribute('data-fit-il'), ad = ilMi ? 'İl' : 'İlçe', k = s.parentNode, id = s.id || 'fitIl' + (++no), imlec = 0, l = [];
    var kap = d.createElement('div'), b = d.createElement('button'), p = d.createElement('div');
    kap.className = 'fk-tel fit-il'; b.type = 'button'; b.className = 'fk-select fit-il-btn'; b.id = id + '-sec';
    b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    p.className = 'fk-cc-pop'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', ad + ' seç');
    p.innerHTML = '<div class="fk-cc-search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="text" autocomplete="off" placeholder="' + ad + ' ara" aria-label="' + ad + ' ara"></div><ul class="fk-cc-list" role="listbox" tabindex="-1" aria-label="' + ad + '"></ul><p class="fk-cc-bos" hidden>Eşleşen ' + kucuk(ad) + ' yok.</p>';
    k.insertBefore(kap, s); kap.appendChild(s); kap.appendChild(b); kap.appendChild(p); s.hidden = true; s.tabIndex = -1;
    var et = s.id && d.querySelector('label[for="' + s.id + '"]'); if (et) et.setAttribute('for', b.id);
    var ara = p.querySelector('input'), ul = p.querySelector('ul'), bosYazi = p.querySelector('.fk-cc-bos');
    function secenekler() { return [].slice.call(s.options).map(function (o) { return o.value; }).filter(Boolean); }
    function yaz() { var kapali = !secenekler().length; b.disabled = kapali; b.textContent = s.value || (ilMi ? 'İl seç' : kapali ? 'Önce il seç' : 'İlçe seç'); b.classList.toggle('is-bos', !s.value); b.setAttribute('aria-label', ad + ': ' + (s.value || 'seçilmedi')); }
    function ciz() {
      var q = kucuk(ara.value); l = secenekler().filter(function (x) { return kucuk(x).indexOf(q) > -1; });
      l.sort(function (x, y) { return (kucuk(y).indexOf(q) === 0) - (kucuk(x).indexOf(q) === 0); });
      imlec = Math.max(0, Math.min(imlec, l.length - 1));
      ul.innerHTML = l.map(function (x, i) { return '<li role="option" data-n="' + i + '" aria-selected="' + (x === s.value) + '"' + (i === imlec ? ' class="on"' : '') + '><span class="ad">' + kacis(x) + '</span></li>'; }).join('');
      ul.hidden = !l.length; bosYazi.hidden = !!l.length; var on = ul.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    }
    function ac() { p.hidden = false; b.setAttribute('aria-expanded', 'true'); ara.value = ''; imlec = Math.max(0, secenekler().indexOf(s.value)); ciz(); ara.focus(); }
    function kapat(odak) { if (p.hidden) return; p.hidden = true; b.setAttribute('aria-expanded', 'false'); if (odak) b.focus(); }
    function sec(v) { var n = s.value !== v; s.value = v; yaz(); kapat(true); if (n) ['input', 'change'].forEach(function (t) { s.dispatchEvent(new Event(t, { bubbles: true })); }); }
    b.addEventListener('click', function () { if (p.hidden) ac(); else kapat(true); });
    ara.addEventListener('input', function (e) { e.stopPropagation(); imlec = 0; ciz(); });
    ara.addEventListener('change', function (e) { e.stopPropagation(); });
    ul.addEventListener('click', function (e) { var x = e.target.closest('li'); if (x) sec(l[+x.getAttribute('data-n')]); });
    p.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); kapat(true); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); imlec += e.key === 'ArrowDown' ? 1 : -1; ciz(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (l[imlec]) sec(l[imlec]); }
      else if (e.key === 'Tab') kapat(false);
    });
    d.addEventListener('click', function (e) { if (!kap.contains(e.target)) kapat(false); });
    s.__fitIl = { yaz: yaz, btn: b };
    if (ilMi) {
      doldur(s, V.map(function (x) { return x[0]; }), 'İl seç');
      s.addEventListener('change', function () { var c = d.querySelector('select[data-fit-ilce="' + s.getAttribute('data-fit-il') + '"]'); if (!c) return; var y = V.filter(function (x) { return x[0] === s.value; })[0]; doldur(c, y ? y[1] : [], 'İlçe seç'); if (c.__fitIl) c.__fitIl.yaz(); c.dispatchEvent(new Event('change', { bubbles: true })); });
    } else if (!s.value) doldur(s, [], 'Önce il seç');
    yaz();
  }
  kok.FIT_IL_ILCE = { kur: function (k) { [].forEach.call((k || d).querySelectorAll('select[data-fit-il],select[data-fit-ilce]'), kur); } };
  kok.FIT_IL_ILCE.kur();
})(window);
