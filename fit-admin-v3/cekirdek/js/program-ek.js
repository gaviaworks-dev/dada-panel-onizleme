/* Fit Admin · haftalık plan: hafta seçici, haftanın evresi, sitedeki rozet önizlemesi, toplam antrenman */
(function () {
  'use strict';
  var H = document.querySelector('[data-pe-hafta]'), G = document.getElementById('blGun'); if (!H || !G) return;
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var liste = $(':scope > .kbl-liste', G), bas = $('.pe-hafta-bas', H), sekmeler = $('.pe-sekmeler', H), sablon = $('template[data-pe-evre]', H), kap = $('.pe-hafta-evre', H);
  var sure = $('#a-sure-hafta'), gun = $('#a-haftada-kac-gun'), toplam = $('[data-pe-toplam]'), dinlen = $('#a-varsayilan-dinlenme'), secili = 1, SON = 0;

  function gunler() { return $$(':scope > .kb-blok', liste); }
  function alan(B, id) { return $$('[data-alan-id="' + id + '"]', B).filter(function (x) { return x.closest('.kb-blok') === B; })[0]; }
  function haftasi(B) { var s = alan(B, 'hafta'); return s ? +s.dataset.deger || 0 : 0; }
  function sayi() { if (!sure) return +H.dataset.haftaSayisi || 0; var n = parseInt(sure.value, 10); return n > 0 ? Math.min(n, 104) : 0; }
  function evre(n) { return $('.pe-evre[data-hafta="' + n + '"]', kap); }
  function evreSec(n) {
    var e = evre(n); if (e) return e;
    e = sablon.content.firstElementChild.cloneNode(true); e.setAttribute('data-hafta', n);
    $('.kb-secim-menu', e).id = 'scEvre' + n; var b = $('.kb-secim-btn', e); b.setAttribute('data-acilir', 'scEvre' + n); b.setAttribute('aria-label', n + '. haftanın evresi');
    kap.appendChild(e); if (window.kbSecimKur) window.kbSecimKur(e); return e;
  }
  function evreAd(n) { var e = evre(n), s = e && $('.kb-secim', e); return s && s.dataset.deger || ''; }
  function yazSecim(s, d) { s.dataset.deger = d; s.classList.toggle('is-dolu', !!d); $('.ks-deger', s).textContent = d || s.dataset.bos; $$('button[data-deger]', s).forEach(function (o) { o.classList.toggle('is-sec', !!d && o.getAttribute('data-deger') === d); }); }

  /* "Hangi haftalar" seçenekleri programın süresini izler */
  function haftaSecenek(n) {
    gunler().concat($$(':scope > template[data-blok-sablon]', G).map(function (t) { return t.content.firstElementChild; })).forEach(function (B) {
      var s = $('[data-alan-id="hafta"]', B); if (!s) return;
      var L = $('.kb-secim-liste', s), v = +s.dataset.deger || 0, son = Math.max(n, v);
      if ($$('button[data-deger]', L).length === son + 1) return;
      var y = s.cloneNode(true); y.removeAttribute('data-kuruldu'); $$('.kb-secim-ara,.kb-secim-bos', y).forEach(function (x) { x.remove(); }); L = $('.kb-secim-liste', y);
      L.innerHTML = '<button type="button" data-deger="" data-ad="Her hafta">Her hafta</button>';
      for (var i = 1; i <= son; i++) L.insertAdjacentHTML('beforeend', '<button type="button" data-deger="' + i + '" data-ad="' + i + '. hafta"' + (i === v ? ' class="is-sec"' : '') + '>' + i + '. hafta</button>');
      s.replaceWith(y); if (B.isConnected && window.kbSecimKur) window.kbSecimKur(y.parentNode);
    });
  }
  function rozetler() {
    var v = dinlen ? dinlen.value.trim() : '';
    $$('input[data-alan-id="dinlenme-sn"]', G).forEach(function (i) { i.placeholder = v || '—'; });
    $$('[data-pe-onizle]', G).forEach(function (p) {
      var r = p.parentNode, set = $('[data-alan-id="set"]', r).value.trim(), t = $('[data-alan-id="tekrar"]', r).value.trim(), b = $('[data-alan-id="tekrar-birimi"]', r).dataset.deger || 'tekrar', d = $('[data-alan-id="dinlenme-sn"]', r).value.trim();
      var m = t ? t + (b === 'tekrar' ? '' : ' ' + b) : '', y = set && m ? set + ' × ' + m : m || set, dd = d || v;
      p.textContent = ''; p.hidden = !y && !dd;
      if (y) { var s = document.createElement('span'), ik = document.createElement('i'); s.className = 'pe-rozet'; ik.className = 'fa-solid ' + (b === 'tekrar' ? 'fa-repeat' : 'fa-clock'); ik.setAttribute('aria-hidden', 'true'); s.append(ik, y); p.append('Sitede:', s); }
      if (+dd > 0) p.append(dd + ' sn dinlenme' + (d ? '' : ' (programdan)'));
    });
  }
  function ciz() {
    var n = sayi(), B = gunler(), en = B.reduce(function (a, x) { return Math.max(a, haftasi(x)); }, 0), son = n ? Math.max(n, en) : 0, i;
    if (n !== SON) { haftaSecenek(n || en); SON = n; B = gunler(); }
    if (toplam) { var g = parseInt(gun.value, 10); toplam.textContent = n && g > 0 ? (n * g).toLocaleString('tr-TR') : '—'; }
    if (son && secili > son) secili = son;
    bas.hidden = !son; sekmeler.textContent = '';
    for (i = 1; i <= son; i++) {
      var b = document.createElement('button'), k = document.createElement('b'), a = document.createElement('small'); b.type = 'button';
      b.className = 'pe-sekme' + (i === secili ? ' is-on' : '') + (i > n ? ' is-disi' : ''); b.setAttribute('aria-pressed', i === secili ? 'true' : 'false'); b.dataset.hafta = i;
      k.textContent = i + '. hafta'; a.textContent = i > n ? 'Süre dışında' : evreAd(i) || 'Evre yok'; a.title = a.textContent; b.append(k, a); sekmeler.appendChild(b); evreSec(i);
    }
    if (!son) { var p = document.createElement('p'); p.className = 'fhint'; p.style.gridColumn = '1/-1'; p.textContent = 'Önce programın kaç hafta sürdüğünü yazın.'; sekmeler.appendChild(p); }
    $$('.pe-evre', kap).forEach(function (e) { e.hidden = +e.dataset.hafta !== secili; });
    var sira = 0, ant = 0;
    B.forEach(function (x) { var h = haftasi(x), gor = !son || !h || h === secili; x.hidden = !gor; if (!gor) return; var no = $('.kbl-no', x); if (no) no.textContent = ++sira; if ((alan(x, 'gun-tipi') || { dataset: {} }).dataset.deger !== 'dinlenme') ant++; });
    $('[data-pe-ad]', H).textContent = secili + '. hafta'; $('[data-pe-say]', H).textContent = ant ? ant + ' antrenman günü' : 'Antrenman günü yok';
    $('[data-pe-yay]', H).hidden = secili >= n;
    rozetler();
  }
  var sonra; function planla() { clearTimeout(sonra); sonra = setTimeout(ciz, 0); }

  sekmeler.addEventListener('click', function (e) { var b = e.target.closest('.pe-sekme'); if (!b) return; secili = +b.dataset.hafta; ciz(); var y = $('.pe-sekme.is-on', sekmeler); if (y) y.focus({ preventScroll: true }); });
  $('[data-pe-yay]', H).addEventListener('click', function () {
    var d = evreAd(secili), n = sayi(), eski = []; for (var i = secili + 1; i <= n; i++) { var s = $('.kb-secim', evreSec(i)); eski.push([s, s.dataset.deger || '']); yazSecim(s, d); }
    function haber() { ciz(); H.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
    haber(); if (window.kbBildir) window.kbBildir((d || 'Evre yok') + ' sonraki ' + eski.length + ' haftaya yazıldı', function () { eski.forEach(function (x) { yazSecim(x[0], x[1]); }); haber(); });
  });
  /* "30 sn" diye yazılırsa birim kendiliğinden seçilir */
  G.addEventListener('change', function (e) {
    if (!e.target.matches('[data-alan-id="tekrar"]')) return; var m = e.target.value.trim().match(/^(.+?)\s*(sn|saniye|dk|dakika|tekrar)$/i); if (!m) return;
    e.target.value = m[1]; var s = $('[data-alan-id="tekrar-birimi"]', e.target.closest('.kb-sat-ust')); yazSecim(s, /^s/i.test(m[2]) ? 'sn' : /^d/i.test(m[2]) ? 'dk' : 'tekrar'); rozetler();
  });
  ['input', 'kb-secim', 'kb-blok', 'kb-sira', 'kb-degisti'].forEach(function (o) { G.addEventListener(o, planla); if (o === 'kb-secim') kap.addEventListener(o, planla); });
  [sure, gun, dinlen].forEach(function (x) { if (x) x.addEventListener('input', planla); });
  /* başka haftadaki eksik gün kaydı sessizce geçilmesin */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-kaydet]')) return;
    var B = gunler().filter(function (x) { var b = alan(x, 'gun-basligi'); return x.hidden && b && !b.value.trim(); })[0]; if (B) { secili = haftasi(B); ciz(); }
  }, true);
  ciz(); setTimeout(ciz, 60);
})();
