/* Haftalık plan (madde 102): hafta seçici, haftanın evresi, toplam antrenman, hafta kopyalama. Fit Admin ile antrenör panelinde aynı dosya kullanılır.
   Hafta sayısı yalnız programın süresinden gelir (en çok 52). Süre kısalınca yalnız o haftalara yazılmış günler onayla silinir; her hafta tekrarlanan gün kalır.
   Bir haftada, o haftaya özel gün aynı günün her hafta tekrarlananının yerine geçer (sitedeki kural). Egzersiz satırları program-form.js'te. */
(function () {
  'use strict';
  var H = document.querySelector('[data-pe-hafta]'), G = document.getElementById('blGun'); if (!H || !G) return;
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var liste = $(':scope > .kbl-liste', G), bas = $('.pe-hafta-bas', H), sekmeler = $('.pe-sekmeler', H), sablon = $('template[data-pe-evre]', H), kap = $('.pe-hafta-evre', H);
  var sure = $('#a-sure-hafta'), gun = $('#a-haftada-kac-gun'), toplam = $('[data-pe-toplam]'), secili = 1, SON = 0, EN_COK = (window.programForm || {}).EN_HAFTA || 52;

  function gunler() { return $$(':scope > .kb-blok', liste); }
  function alan(B, id) { return $$('[data-alan-id="' + id + '"]', B).filter(function (x) { return x.closest('.kb-blok') === B; })[0]; }
  function haftasi(B) { var s = alan(B, 'hafta'); return s ? +s.dataset.deger || 0 : 0; }
  function sayi() { if (!sure) return +H.dataset.haftaSayisi || 0; var n = parseInt(sure.value, 10); return n > 0 ? Math.min(n, EN_COK) : 0; }
  function yazAlan(x, v) { x.value = v; x.setAttribute('value', v); }
  /* liste "12 hafta · haftada 3 gün" yazar; ortak kayıt doldurma sayı alanına rakamları bitişik koyuyor (123). Doğrusu yazıdan okunur. */
  (function () {
    var D = window.KB_KAYITLAR, id = new URLSearchParams(location.search).get('id'), R = D && D.r && id && Object.prototype.hasOwnProperty.call(D.r, id) ? D.r[id] : null, y = R && R.k && R.k['Süre'] || '', m = /(\d+)\s*hafta(?:\D+(\d+)\s*gün)?/.exec(y);
    if (!m || !sure || sure.value !== y.replace(/\D/g, '')) return; yazAlan(sure, m[1]); if (m[2] && gun) yazAlan(gun, m[2]);
  })();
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
  /* gün numaraları sitedeki gibi: günü seçilmemiş ya da çakışan gün, kendi haftasındaki sıradaki boş güne yerleşir */
  function numaralar(B) {
    var dolu = {}; return B.map(function (x) {
      var h = haftasi(x), d = dolu[h] = dolu[h] || {}, a = alan(x, 'gun'), no = +(a && a.dataset.deger) || 0; if (!no || d[no]) { no = 0; for (var i = 1; i < 8 && !no; i++) if (!d[i]) no = i; } if (no) d[no] = 1; return no;
    });
  }
  /* haftanın günleri: o haftaya özel gün varsa o, yoksa her hafta tekrarlanan gün */
  function haftaGunleri(B, N, w) { var oz = {}; B.forEach(function (x, i) { if (haftasi(x) === w) oz[N[i]] = 1; }); return B.filter(function (x, i) { var h = haftasi(x); return h === w || (!h && !oz[N[i]]); }); }
  function ciz() {
    var n = sayi(), B = gunler(), disi = {}, L = [], i;
    if (n) { B.forEach(function (x) { var h = haftasi(x); if (h > n) disi[h] = 1; }); for (i = 1; i <= n; i++) L.push(i); L = L.concat(Object.keys(disi).map(Number).sort(function (a, b) { return a - b; })); }
    if (n !== SON) { haftaSecenek(n || B.reduce(function (a, x) { return Math.max(a, haftasi(x)); }, 0)); SON = n; B = gunler(); }
    if (toplam) { var g = parseInt(gun.value, 10); toplam.textContent = n && g > 0 ? (n * g).toLocaleString('tr-TR') : '—'; }
    var son = L.length; if (son && L.indexOf(secili) < 0) secili = n;
    bas.hidden = !son; sekmeler.textContent = '';
    L.forEach(function (i) {
      var b = document.createElement('button'), k = document.createElement('b'), a = document.createElement('small'); b.type = 'button';
      b.className = 'pe-sekme' + (i === secili ? ' is-on' : '') + (i > n ? ' is-disi' : ''); b.setAttribute('aria-pressed', i === secili ? 'true' : 'false'); b.dataset.hafta = i;
      k.textContent = i + '. hafta'; a.textContent = i > n ? 'Süre dışında' : evreAd(i) || 'Evre yok'; a.title = a.textContent; b.append(k, a); sekmeler.appendChild(b); evreSec(i);
    });
    if (!son) { var p = document.createElement('p'); p.className = 'fhint'; p.style.gridColumn = '1/-1'; p.textContent = 'Önce programın kaç hafta sürdüğünü yazın.'; sekmeler.appendChild(p); }
    $$('.pe-evre', kap).forEach(function (e) { e.hidden = +e.dataset.hafta !== secili; });
    var sira = 0, ant = 0, N = numaralar(B), bu = son ? haftaGunleri(B, N, secili) : B;
    B.forEach(function (x) { var gor = bu.indexOf(x) > -1; if (!gor && !haftasi(x)) gor = !x.classList.contains('is-kapali') || !L.some(function (w) { return haftaGunleri(B, N, w).indexOf(x) > -1; }); x.hidden = !gor; if (!gor) return; var no = $('.kbl-no', x); if (no) no.textContent = ++sira; if ((alan(x, 'gun-tipi') || { dataset: {} }).dataset.deger !== 'dinlenme') ant++; });
    $('[data-pe-ad]', H).textContent = secili + '. hafta'; $('[data-pe-say]', H).textContent = ant ? ant + ' antrenman günü' : 'Antrenman günü yok';
    $('[data-pe-yay]', H).hidden = secili >= n; $('[data-pe-kopya]', H).hidden = n < 2 || secili > n;
  }
  var sonra; function planla() { clearTimeout(sonra); sonra = setTimeout(ciz, 0); }

  sekmeler.addEventListener('click', function (e) { var b = e.target.closest('.pe-sekme'); if (!b) return; secili = +b.dataset.hafta; ciz(); var y = $('.pe-sekme.is-on', sekmeler); if (y) y.focus({ preventScroll: true }); });
  /* ---------- haftayı kopyala ve sonraki haftalara uygula ---------- */
  function haber() { liste.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); ciz(); H.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); G.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  function sakla() { var B = gunler(), E = $$('.pe-evre', kap).map(function (e) { var s = $('.kb-secim', e); return [s, s.dataset.deger || '']; }), v = sure && sure.value; return function () { gunler().forEach(function (x) { if (B.indexOf(x) < 0) x.remove(); }); B.forEach(function (x) { liste.appendChild(x); }); E.forEach(function (x) { yazSecim(x[0], x[1]); }); if (sure) { sure.value = v; ESKI = sayi(); } SON = 0; haber(); }; }
  function ozel(w) { return gunler().filter(function (x) { return haftasi(x) === w; }); }
  /* metnin öbür dilleri de kopyalanır (v3.js çevirileri alanın üstünde tutar) */
  function ceviri(a, b) { ['gun-basligi', 'calisan-bolge', 'gun-aciklamasi'].forEach(function (k) { var x = alan(a, k), y = alan(b, k); if (x && y && x._cv) ['_cv', '_ts', '_kay'].forEach(function (o) { y[o] = Object.assign({}, x[o]); }); }); }
  function yaz(gunL, T, N, B) { /* hedef haftaların özel günleri gider, yerine kaynak günler gelir */
    var R = gunL.map(function (x) { var r = window.programForm.gunOku(x); r.gun = r.gun || N[B.indexOf(x)] || null; return r; }), d = evreAd(secili), Y = [];
    T.forEach(function (w) { ozel(w).forEach(function (x) { x.remove(); }); yazSecim($('.kb-secim', evreSec(w)), d); R.forEach(function (r) { Y.push(Object.assign({}, r, { hafta: w })); }); });
    window.programForm.gunEkle(Y).forEach(function (y, i) { ceviri(gunL[i % gunL.length], y); }); haber(); if (Y.length) window.programForm.tazele();
  }
  /* kopyalanan hafta kendi günlerini alır: sonradan o hafta tek başına değiştirilebilir */
  function kopyaAc() {
    var n = sayi(), k = secili, t = document.getElementById('peKopya'), h = ''; if (!t) { t = document.createElement('template'); t.id = 'peKopya'; document.body.appendChild(t); }
    for (var i = 1; i <= n; i++) if (i !== k) { var v = ozel(i).length; h += '<label class="kb-secenek"><input type="checkbox" name="peHedef" value="' + i + '"><span>' + i + '. hafta' + (v ? ' · ' + v + ' özel gün' : '') + '</span></label>'; }
    t.setAttribute('data-baslik', k + '. haftayı kopyala'); t.setAttribute('data-alt', 'Günleri ve evresi seçilen haftalara kopyalanır');
    t.innerHTML = '<div class="frow"><span class="flabel">Hangi haftalara</span><div class="chips" role="group" aria-label="Hızlı seçim">' + (k < n ? '<button type="button" class="chip" data-pe-hizli="sonraki">Sonraki hafta</button>' : '') + '<button type="button" class="chip" data-pe-hizli="tumu">Tüm haftalar</button></div><div class="kb-secenek-grup is-kutu" role="group" aria-label="Hangi haftalara">' + h + '</div><span class="fhint">Seçilen haftanın özel günleri varsa yerine bunlar geçer.</span></div>'
      + '<div class="kb-kap-alt-cubuk"><button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-pe-kopyala><i class="fa-solid fa-copy" aria-hidden="true"></i><span>Kopyala</span></button></div>';
    window.kbAc('peKopya');
  }
  function kap_() { return $('.kb-pencere.open,.kb-cekmece.open'); }
  function hedefler(K) { return $$('input[name="peHedef"]:checked', K).map(function (x) { return +x.value; }); }
  $('[data-pe-kopya]', H).addEventListener('click', kopyaAc);
  document.addEventListener('click', function (e) {
    var h = e.target.closest && e.target.closest('[data-pe-hizli]'), b = e.target.closest && e.target.closest('[data-pe-kopyala]'), K = (h || b) && kap_(); if (!K) return;
    if (h) { var tum = h.dataset.peHizli === 'tumu'; $$('input[name="peHedef"]', K).forEach(function (x) { x.checked = tum || +x.value === secili + 1; x.dispatchEvent(new Event('change', { bubbles: true })); }); return; }
    var T = hedefler(K), B = gunler(), N = numaralar(B), L = haftaGunleri(B, N, secili); if (!T.length) { window.kbBildir('Hafta seçilmedi', null, 'uyari'); return; }
    window.kbKapat(); var geri = sakla(); yaz(L, T, N, B); window.kbBildir(secili + '. hafta ' + (T.length > 1 ? T.length + ' haftaya' : T[0] + '. haftaya') + ' kopyalandı', geri);
  });
  document.addEventListener('change', function (e) { if (!e.target.matches || !e.target.matches('input[name="peHedef"]')) return; var K = kap_(), n = K ? hedefler(K).length : 0, o = K && $('[data-pe-kopyala] span', K); if (o) o.textContent = n ? n + ' haftaya kopyala' : 'Kopyala'; });
  /* her hafta tekrarlanan günler zaten sonraki haftalarda vardır; yalnız bu haftaya özel günler ve evre yazılır */
  $('[data-pe-yay]', H).addEventListener('click', function () {
    var n = sayi(), T = [], B = gunler(), N = numaralar(B), L = ozel(secili), sil = 0; for (var i = secili + 1; i <= n; i++) { T.push(i); sil += ozel(i).length; } if (!T.length) return;
    function uygula() { var geri = sakla(); yaz(L, T, N, B); window.kbBildir(secili + '. hafta sonraki ' + T.length + ' haftaya uygulandı', geri); }
    if (!sil) { uygula(); return; }
    window.kbOnay({ ikon: 'fa-arrow-right', baslik: 'Sonraki haftalar değişsin mi?', metin: 'Sonraki ' + T.length + ' haftaya özel yazılmış ' + sil + ' gün silinir; ' + secili + '. haftanın günleri ve evresi geçer.', evet: 'Uygula', evetIs: uygula });
  });

  /* ---------- süre: en çok 52 hafta; dolu hafta silinecekse önce sorulur ---------- */
  var ESKI = new URLSearchParams(location.search).get('yeni') === '1' ? 0 : sayi(), SOR = false;
  function sureUygula() { /* true: onay penceresi açıldı */
    if (!sure || !sure.value.trim()) return false; var v = parseInt(sure.value, 10), n = Math.max(1, Math.min(EN_COK, v || 1));
    if (v > EN_COK && window.kbBildir) window.kbBildir('Program en çok ' + EN_COK + ' hafta olabilir', null, 'uyari');
    if (sure.value !== String(n)) sure.value = n;
    var dis = gunler().filter(function (x) { return haftasi(x) > n; });
    if (!ESKI || n >= ESKI || !dis.length) { ESKI = n; ciz(); return false; }
    var h = []; dis.forEach(function (x) { if (h.indexOf(haftasi(x)) < 0) h.push(haftasi(x)); }); h.sort(function (a, b) { return a - b; });
    sure.value = ESKI; ciz(); /* vazgeçilirse eski süre yerinde kalsın */
    window.kbOnay({ tehlike: true, ikon: 'fa-calendar-xmark', baslik: 'Süre ' + n + ' haftaya insin mi?', metin: (h.length > 4 ? h[0] + '. hafta ve sonrasına' : h.join(', ') + '. haftaya') + ' yazılmış ' + dis.length + ' gün silinir. Her hafta tekrarlanan günler kalır.', evet: 'Süreyi Kısalt', evetIs: function () {
      var geri = sakla(); dis.forEach(function (x) { x.remove(); }); sure.value = n; ESKI = n; haber(); window.kbBildir('Süre ' + n + ' haftaya indi, ' + dis.length + ' gün silindi', geri);
    } });
    return true;
  }
  if (sure) {
    sure.addEventListener('change', function () { SOR = sureUygula(); if (SOR) setTimeout(function () { SOR = false; }, 400); });
    /* alandan çıkmadan ya da aynı tıklamayla kaydedilirse önce süre sorulur */
    window.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('[data-kaydet],[data-sy-gonder]')) return; if (SOR || (sure.value !== String(ESKI || '') && sureUygula())) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  }

  ['input', 'kb-secim', 'kb-blok', 'kb-sira', 'kb-degisti'].forEach(function (o) { G.addEventListener(o, planla); if (o === 'kb-secim') kap.addEventListener(o, planla); });
  [sure, gun].forEach(function (x) { if (x) x.addEventListener('input', planla); });
  /* başka haftadaki eksik gün ya da egzersiz sessizce geçilmesin */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-kaydet]')) return;
    var B = gunler().filter(function (x) { return x.hidden && $$('[data-zorunlu]', x).some(function (z) { return !z.closest('[data-eg-bolum][hidden]') && (z.matches('input,textarea') ? !z.value.trim() : !z.dataset.deger); }); })[0]; if (!B) return; if (haftasi(B)) { secili = haftasi(B); ciz(); } else { var kt = $(':scope > .kbl-bas [data-blok-katla]', B); if (kt && B.classList.contains('is-kapali')) kt.click(); ciz(); }
  }, true);
  ciz(); setTimeout(ciz, 60);
})();
