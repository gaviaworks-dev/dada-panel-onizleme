/* =====================================================================
   DADAFIT · TARİH VE SAAT SEÇİCİ
   Sitedeki bütün tarih / saat alanları tarayıcının kendi penceresi yerine
   bu seçiciyi açar. Mantık fit-admin-v3/cekirdek/js/tarih-sec.js'ten uyarlandı.

   Sayfada hiçbir şey değişmez: <input type="date|time|datetime-local"> aynen
   yazılır, bu dosya onu gizler ve yerine düğme koyar. Alanın kimliği, adı ve
   değeri (YYYY-AA-GG · SS:DD) aynı kalır; seçimde input ve change olayları atılır.
   Sonradan eklenen alanlar da yakalanır.

   SEÇENEKLER (input üzerinde)
   min / data-enaz="bugun"   daha eski günler seçilemez
   data-gecmis               kısayollar geçmişe bakar (Bugün · Dün · 1 hafta önce)
   data-hizli="07:00,19:00"  saat kısayolları · data-hizli="0" kısayolsuz
   step="900"                dakika adımı (saniye; varsayılan 5 dakika)
   data-native               dokunma, tarayıcının kendi alanı kalsın
   ===================================================================== */
(function (kok) {
  'use strict';
  if (kok.FIT_TARIH_SEC) return;
  var d = kok.document, SEC = 'input[type="date"],input[type="time"],input[type="datetime-local"]';
  var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var AYK = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  var GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], GUNK = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  var no = 0, acik = null;
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function ymd(t) { return t.getFullYear() + '-' + iki(t.getMonth() + 1) + '-' + iki(t.getDate()); }
  function gunEkle(n) { var b = new Date(); return new Date(b.getFullYear(), b.getMonth(), b.getDate() + n); }

  /* biçim: ben.js gibi kendi yanından yüklenir */
  (function () {
    var ben = d.currentScript || d.querySelector('script[src*="fit-tarih-sec.js"]'), yol = ben ? (ben.getAttribute('src') || '').replace(/js\/fit-tarih-sec\.js.*$/, '') : 'assets/';
    if (d.querySelector('link[href*="fit-tarih-sec.css"]')) return;
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = yol + 'css/fit-tarih-sec.css'; d.head.appendChild(l);
  })();

  function coz(v, kip) {
    var m; v = String(v || '');
    if (kip === 'time') { m = /^(\d{1,2}):(\d{2})/.exec(v); return m ? { h: Math.min(23, +m[1]), m: Math.min(59, +m[2]) } : null; }
    m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(v);
    return m ? { y: +m[1], a: +m[2] - 1, g: +m[3], h: +(m[4] || 9), m: +(m[5] || 0) } : null;
  }
  function tarihStr(s) { return s.y + '-' + iki(s.a + 1) + '-' + iki(s.g); }
  function saatStr(s) { return iki(s.h) + ':' + iki(s.m); }
  function deger(s, kip) { return !s ? '' : kip === 'time' ? saatStr(s) : kip === 'date' ? tarihStr(s) : tarihStr(s) + 'T' + saatStr(s); }
  function metin(s, kip) {
    if (kip === 'time') return saatStr(s);
    var t = s.g + ' ' + AYK[s.a] + ' ' + s.y + ' ' + GUNK[new Date(s.y, s.a, s.g).getDay()];
    return kip === 'date' ? t : t + ' · ' + saatStr(s);
  }

  function kur(inp) {
    if (inp.__fts || inp.hasAttribute('data-native')) return;
    var kip = inp.getAttribute('type'), id = inp.id || ('fts' + (++no)), odak = d.activeElement === inp;
    var temizlenir = !inp.required && !inp.getAttribute('value') && !inp.hasAttribute('data-mola-bas') && !inp.hasAttribute('data-mola-son');
    var kap = d.createElement('span'), btn = d.createElement('button');
    kap.className = 'fts'; btn.type = 'button'; btn.id = id + '-sec';
    btn.className = (inp.className + ' fts-btn').trim(); btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    if (inp.getAttribute('style')) kap.setAttribute('style', inp.getAttribute('style'));
    var et = inp.id ? d.querySelector('label[for="' + inp.id + '"]') : null, ad = inp.getAttribute('aria-label') || '';
    if (et) { ad = ad || et.textContent.replace('*', '').trim(); et.setAttribute('for', btn.id); }
    else if (!ad && inp.closest('label')) ad = inp.closest('label').textContent.trim();
    ad = ad || (kip === 'time' ? 'Saat' : 'Tarih');
    inp.parentNode.insertBefore(kap, inp); kap.appendChild(inp); kap.appendChild(btn);
    inp.type = 'hidden'; inp.setAttribute('data-fts', kip);
    function yaz() {
      var s = coz(inp.value, kip); kap.hidden = inp.hidden;
      btn.innerHTML = ik(kip === 'time' ? 'clock' : 'calendar-days') + '<span>' + (s ? metin(s, kip) : (inp.getAttribute('data-bos') || (kip === 'time' ? 'Saat seç' : kip === 'date' ? 'Tarih seç' : 'Tarih ve saat seç'))) + '</span>' + ik('chevron-down');
      btn.classList.toggle('is-bos', !s); btn.disabled = inp.disabled;
      btn.setAttribute('aria-label', ad + ': ' + (s ? metin(s, kip) : 'seçilmedi'));
    }
    inp.__fts = { inp: inp, btn: btn, kip: kip, ad: ad, yaz: yaz, temizlenir: temizlenir };
    inp.focus = function () { btn.focus(); };
    if (kok.MutationObserver) new MutationObserver(yaz).observe(inp, { attributes: true, attributeFilter: ['value', 'disabled', 'hidden'] });
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (acik && acik.k.inp === inp) kapat(true); else ac(inp.__fts); });
    yaz(); if (odak) btn.focus();
  }

  function enAz(inp) { return inp.getAttribute('min') || (inp.getAttribute('data-enaz') === 'bugun' ? ymd(new Date()) : ''); }

  function ac(k) {
    kapat(false);
    var s = coz(k.inp.value, k.kip), b = new Date(), adim = Math.max(1, Math.min(30, Math.round((+k.inp.getAttribute('step') || 300) / 60))), az = enAz(k.inp).slice(0, 10), cok = (k.inp.getAttribute('max') || '').slice(0, 10);
    var t = s ? Object.assign({ y: b.getFullYear(), a: b.getMonth(), g: b.getDate() }, s) : { y: b.getFullYear(), a: b.getMonth(), g: b.getDate(), h: k.kip === 'time' ? 19 : 9, m: 0 };
    if (!s && az && tarihStr(t) < az) { var zz = coz(az, 'date'); t.y = zz.y; t.a = zz.a; t.g = zz.g; }
    var gor = { y: t.y, a: t.a }, secili = !!s;
    var ortu = d.createElement('div'), kutu = d.createElement('div');
    ortu.className = 'fts-ortu'; kutu.className = 'fts-kutu fts-' + k.kip; kutu.setAttribute('role', 'dialog'); kutu.setAttribute('aria-label', k.ad); kutu.tabIndex = -1;
    var ev = k.btn.closest('dialog[open]') || d.body; ev.appendChild(ortu); ev.appendChild(kutu);
    acik = { k: k, kutu: kutu, ortu: ortu }; k.btn.setAttribute('aria-expanded', 'true');

    function yasak(y) { return (az && y < az) || (cok && y > cok); }
    function hizli() {
      var h = k.inp.getAttribute('data-hizli'); if (h === '0') return '';
      var l;
      if (k.kip === 'time') l = (h || '07:30,12:30,18:30,20:00').split(',').map(function (x) { return [x.trim(), x.trim()]; });
      else {
        var pz = (8 - (b.getDay() || 7)) % 7 || 7;
        l = (k.inp.hasAttribute('data-gecmis') ? [['Bugün', 0], ['Dün', -1], ['1 hafta önce', -7]] : [['Bugün', 0], ['Yarın', 1], ['Pazartesi', pz]]).map(function (x) { return [x[0], ymd(gunEkle(x[1]))]; }).filter(function (x) { return !yasak(x[1]); });
      }
      return '<div class="fts-hizli" role="group" aria-label="Kısayollar">' + l.map(function (x) {
        var on = secili && (k.kip === 'time' ? saatStr(t) === x[1] : tarihStr(t) === x[1]);
        return '<button type="button" data-hizli="' + x[1] + '" aria-pressed="' + on + '">' + x[0] + '</button>'; }).join('') + '</div>';
    }
    function takvim() {
      var bas = (new Date(gor.y, gor.a, 1).getDay() + 6) % 7, son = new Date(gor.y, gor.a + 1, 0).getDate(), bg = ymd(b), h = '';
      var geriYok = az && gor.y + '-' + iki(gor.a + 1) <= az.slice(0, 7), ileriYok = cok && gor.y + '-' + iki(gor.a + 1) >= cok.slice(0, 7);
      h += '<div class="fts-ay"><button type="button" data-ay="-1" aria-label="Önceki ay"' + (geriYok ? ' disabled' : '') + '>' + ik('chevron-left') + '</button><b aria-live="polite">' + AY[gor.a] + ' ' + gor.y + '</b><button type="button" data-ay="1" aria-label="Sonraki ay"' + (ileriYok ? ' disabled' : '') + '>' + ik('chevron-right') + '</button></div><div class="fts-gunler">';
      ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].forEach(function (x) { h += '<span aria-hidden="true">' + x + '</span>'; });
      for (var i = 0; i < bas; i++) h += '<span></span>';
      for (var g = 1; g <= son; g++) {
        var y = gor.y + '-' + iki(gor.a + 1) + '-' + iki(g), sc = secili && tarihStr(t) === y;
        h += '<button type="button" data-gun="' + g + '"' + (y === bg ? ' class="bugun"' : '') + (sc ? ' aria-pressed="true"' : '') + (yasak(y) ? ' disabled' : '') + ' aria-label="' + g + ' ' + AY[gor.a] + ' ' + GUN[new Date(gor.y, gor.a, g).getDay()] + '">' + g + '</button>';
      }
      return h + '</div>';
    }
    function saat() {
      function bir(a, ad, ar) { return '<div class="fts-adim"><button type="button" data-adim="' + a + ',-' + ar + '" aria-label="' + ad + ' azalt">' + ik('minus') + '</button><input inputmode="numeric" maxlength="2" data-alan="' + a + '" aria-label="' + ad + '" value="' + iki(t[a]) + '"><button type="button" data-adim="' + a + ',' + ar + '" aria-label="' + ad + ' artır">' + ik('plus') + '</button></div>'; }
      return '<div class="fts-saat">' + bir('h', 'Saat', 1) + '<b aria-hidden="true">:</b>' + bir('m', 'Dakika', adim) + '</div>';
    }
    function ciz() {
      kutu.innerHTML = '<div class="fts-bas"><b>' + k.ad.replace(/</g, '&lt;') + '</b><button type="button" data-is="vazgec" aria-label="Kapat">' + ik('xmark') + '</button></div>' + hizli() + (k.kip !== 'time' ? takvim() : '') + (k.kip !== 'date' ? saat() : '') +
        ((k.temizlenir && k.inp.value) || k.kip !== 'date' ? '<div class="fts-alt">' + (k.temizlenir && k.inp.value ? '<button type="button" data-is="temizle">Temizle</button>' : '<button type="button" data-is="vazgec">Vazgeç</button>') + (k.kip !== 'date' ? '<button type="button" class="ana" data-is="tamam">Uygula</button>' : '') + '</div>' : '');
    }
    function ver(v) {
      var i = k.inp, n = i.value !== v; i.value = v; k.yaz(); kapat(true);
      if (n) { i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }
    }
    kutu.addEventListener('input', function (e) {
      e.stopPropagation(); var a = e.target.getAttribute('data-alan'), v = parseInt(e.target.value.replace(/\D/g, ''), 10); if (!a || isNaN(v)) return;
      t[a] = Math.max(0, Math.min(a === 'h' ? 23 : 59, v)); secili = true;
    });
    kutu.addEventListener('change', function (e) { e.stopPropagation(); var a = e.target.getAttribute('data-alan'); if (a) e.target.value = iki(t[a]); });
    kutu.addEventListener('focusin', function (e) { if (e.target.select && e.target.hasAttribute('data-alan')) e.target.select(); });
    kutu.addEventListener('click', function (e) {
      e.stopPropagation(); var x = e.target.closest('button'); if (!x) return; var ds = x.dataset;
      if (ds.ay) { gor.a += +ds.ay; if (gor.a < 0) { gor.a = 11; gor.y--; } if (gor.a > 11) { gor.a = 0; gor.y++; } ciz(); var o = kutu.querySelector('[data-ay="' + ds.ay + '"]'); if (o) o.focus(); }
      else if (ds.gun) { t.y = gor.y; t.a = gor.a; t.g = +ds.gun; secili = true; if (k.kip === 'date') ver(tarihStr(t)); else { ciz(); kutu.querySelector('[data-gun="' + ds.gun + '"]').focus(); } }
      else if (ds.adim) { var p = ds.adim.split(','), n = +p[1]; if (p[0] === 'h') t.h = (t.h + n + 24) % 24; else t.m = n > 0 ? (Math.floor(t.m / adim) * adim + adim) % 60 : (Math.ceil(t.m / adim) * adim - adim + 60) % 60; kutu.querySelector('[data-alan="' + p[0] + '"]').value = iki(t[p[0]]); }
      else if (ds.hizli) {
        if (k.kip === 'time') { ver(ds.hizli); return; }
        var z = coz(ds.hizli, 'date'); t.y = z.y; t.a = z.a; t.g = z.g; secili = true; gor = { y: z.y, a: z.a };
        if (k.kip === 'date') ver(ds.hizli); else ciz();
      }
      else if (ds.is === 'temizle') ver('');
      else if (ds.is === 'tamam') ver(deger(t, k.kip));
      else if (ds.is === 'vazgec') kapat(true);
    });
    kutu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); kapat(true); return; }
      if (e.key === 'Enter' && e.target.hasAttribute('data-alan')) { e.preventDefault(); ver(deger(t, k.kip)); return; }
      if (e.target.hasAttribute('data-alan') && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); kutu.querySelector('[data-adim="' + e.target.getAttribute('data-alan') + ',' + (e.key === 'ArrowUp' ? '' : '-') + (e.target.getAttribute('data-alan') === 'h' ? 1 : adim) + '"]').click(); return; }
      var ok = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (ok && e.target.dataset.gun) {
        e.preventDefault(); var n = new Date(gor.y, gor.a, +e.target.dataset.gun + ok); if (yasak(ymd(n))) return;
        if (n.getMonth() !== gor.a) { gor = { y: n.getFullYear(), a: n.getMonth() }; ciz(); }
        kutu.querySelector('[data-gun="' + n.getDate() + '"]').focus(); return;
      }
      if (e.key === 'Tab') { var f = [].slice.call(kutu.querySelectorAll('button:not([disabled]),input')), i0 = f.indexOf(d.activeElement); if (e.shiftKey && i0 <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i0 === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    ortu.addEventListener('click', function (e) { e.stopPropagation(); kapat(true); });
    ciz(); yerles();
    (kutu.querySelector('[data-gun][aria-pressed="true"]') || kutu.querySelector('.bugun:not([disabled])') || kutu).focus({ preventScroll: true });
  }
  /* geniş ekranda düğmenin altı (sığmazsa üstü); telefonda ekranın altında kart (CSS) */
  function yerles() {
    if (!acik) return; if (!acik.k.btn.isConnected) { kapat(false); return; }
    var c = acik.kutu; if (kok.innerWidth <= 640) { c.style.left = c.style.top = ''; return; }
    var r = acik.k.btn.getBoundingClientRect(), w = c.offsetWidth, h = c.offsetHeight, ust = r.bottom + 8;
    if (ust + h > kok.innerHeight - 8) ust = r.top - h - 8 >= 8 ? r.top - h - 8 : Math.max(8, kok.innerHeight - h - 8);
    c.style.top = ust + 'px'; c.style.left = Math.max(8, Math.min(r.left, d.documentElement.clientWidth - w - 8)) + 'px';
  }
  function kapat(odak) {
    if (!acik) return; var z = acik; acik = null; z.kutu.remove(); z.ortu.remove(); z.k.btn.setAttribute('aria-expanded', 'false');
    if (odak && z.k.btn.isConnected) z.k.btn.focus({ preventScroll: true });
  }
  kok.addEventListener('resize', yerles); kok.addEventListener('scroll', yerles, true);

  function tara(k) { [].forEach.call((k || d).querySelectorAll(SEC), kur); }
  kok.FIT_TARIH_SEC = { tara: tara, kapat: kapat };
  function basla() {
    tara();
    if (kok.MutationObserver) new MutationObserver(function (l) { if (l.some(function (x) { return x.addedNodes.length; })) tara(); }).observe(d.body, { childList: true, subtree: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', basla); else basla();
})(window);
