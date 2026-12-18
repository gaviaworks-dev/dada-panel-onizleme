/* DADAFIT · İşletmeni Ekle: seçenekler, telefon, çalışma saatleri, fiyat aralığı, dosya ve alan denetimi.
   Seçenekler fit-salon-veri.js'ten; tarih-saat alanlarını fit-tarih-sec.js, ülke kodunu fit-ulke.js sürer. */
(function () {
  'use strict';
  var d = document, V = window.FIT_SALON_VERI || {};
  function $(s, k) { return (k || d).querySelector(s); }
  function hepsi(s, k) { return [].slice.call((k || d).querySelectorAll(s)); }

  /* ---- seçenekler ---- */
  hepsi('[data-salon-veri]').forEach(function (kap) {
    var tur = kap.getAttribute('data-salon-veri');
    kap.innerHTML = (V[tur] || []).map(function (x) {
      return tur === 'branslar' ? '<button class="karo" type="button" data-v="' + x[0] + '" aria-pressed="false"><i class="fa-solid fa-' + x[2] + '" aria-hidden="true"></i>' + x[1] + '</button>'
        : '<label class="anahtar"><input type="checkbox" name="' + tur + '" value="' + x[0] + '"> ' + x[1] + '</label>';
    }).join('');
  });
  if (window.FIT_ULKE) window.FIT_ULKE.kur();

  /* ---- hata satırı (fit-shell.css .fk-hata) ---- */
  function hata(el, m) {
    var f = el.closest('.fk-field'), h = $(':scope > .fk-hata', f);
    if (!h) { if (!m) return; h = d.createElement('div'); h.className = 'fk-hata'; h.setAttribute('role', 'alert'); h.innerHTML = '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span>'; f.appendChild(h); }
    h.classList.toggle('show', !!m); $('span', h).textContent = m || '';
    hepsi('.fk-input,.fk-select,.fk-textarea', f).forEach(function (x) { x.classList.toggle('is-err', !!m); });
  }

  /* ---- telefon: Türkiye'de 10 hane, (5xx) xxx xx xx ---- */
  function telKok(i) { return i.closest('[data-cc-kok]'); }
  function trMi(i) { return $('input[type="hidden"]', telKok(i)).value === 'TR'; }
  function rakam(i) { var r = i.value.replace(/\D/g, ''); if (trMi(i)) { if (r.length > 10 && r.indexOf('90') === 0) r = r.slice(2); r = r.replace(/^0+/, '').slice(0, 10); } else r = r.slice(0, 14); return r; }
  function telYaz(i) {
    var r = rakam(i), v = r;
    if (trMi(i) && r) v = '(' + r.slice(0, 3) + (r.length >= 3 ? ')' : '') + (r.length > 3 ? ' ' + r.slice(3, 6) : '') + (r.length > 6 ? ' ' + r.slice(6, 8) : '') + (r.length > 8 ? ' ' + r.slice(8) : '');
    if (v !== i.value) i.value = v; i.placeholder = trMi(i) ? '(5__) ___ __ __' : 'Telefon numarası';
  }
  hepsi('[data-cc-kok] .fk-input').forEach(function (i) {
    i.addEventListener('input', function (e) { if (e.inputType === 'deleteContentBackward' && /\)$/.test(i.value) === false && rakam(i).length === 3) { i.value = rakam(i); return; } telYaz(i); });
    i.addEventListener('blur', function () { telYaz(i); });
    i.addEventListener('focus', function () { telYaz(i); }); /* ülke değişince seçici odağı buraya verir */
  });

  /* ---- fiyat: yalnız rakam, binlik ayraçlı ---- */
  function sayi(i) { var r = i.value.replace(/\D/g, ''); return r ? +r : null; }
  hepsi('[data-fiyat]').forEach(function (i) {
    i.addEventListener('input', function () { var r = i.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 7); i.value = r.replace(/\B(?=(\d{3})+$)/g, '.'); });
    i.addEventListener('blur', function () { hata(i, fiyatHata()); }); /* change değil: WebKit, değeri kodla biçimlenen kutuda change atmıyor */
  });
  function fiyatHata() { var a = sayi($('[data-fiyat="az"]')), c = sayi($('[data-fiyat="cok"]')); return a != null && c != null && a > c ? 'En az fiyat, en çok fiyattan büyük olamaz.' : ''; }

  /* ---- çalışma saatleri ---- */
  var S = $('[data-ie-saat]'), G = hepsi('.ie-gun', S), H724 = $('#ie724');
  function gun(g) { return { kapali: $('input[type="checkbox"]', g), ac: $('[data-uc="ac"]', g), kapa: $('[data-uc="kapa"]', g) }; }
  function gunHata(g) { var x = gun(g), ad = $('b', g).textContent; if (H724.checked || x.kapali.checked) return ''; if (!x.ac.value !== !x.kapa.value) return ad + ': ' + (x.ac.value ? 'kapanış' : 'açılış') + ' saatini seç.'; return x.ac.value && x.ac.value === x.kapa.value ? ad + ': açılış ve kapanış aynı olamaz.' : ''; }
  function saatCiz() {
    $('[data-ie-gunler]', S).hidden = H724.checked;
    G.forEach(function (g) { var x = gun(g); g.classList.toggle('is-kapali', x.kapali.checked); });
    var bozuk = G.filter(function (g) { return gunHata(g); }); if (!bozuk.length) hata(S, '');
  }
  S.addEventListener('change', saatCiz); saatCiz();
  $('[data-ie-kopyala]', S).addEventListener('click', function () {
    var p = gun(G[0]); if (!p.kapali.checked && !(p.ac.value && p.kapa.value)) { hata(S, 'Önce pazartesinin açılış ve kapanış saatini seç.'); return; }
    G.slice(1, 5).forEach(function (g) { var x = gun(g); x.kapali.checked = p.kapali.checked; x.ac.value = p.ac.value; x.kapa.value = p.kapa.value; }); saatCiz();
  });

  /* ---- dosya düğmeleri ---- */
  hepsi('[data-dosya]').forEach(function (k) {
    var i = $('input[type="file"]', k), y = $('.ie-dosya-ad', k);
    $('button', k).addEventListener('click', function () { i.click(); });
    i.addEventListener('change', function () { var n = i.files.length; y.textContent = n ? (n === 1 ? i.files[0].name : n + ' dosya seçildi') : ''; if (n) hata(k, ''); });
  });

  /* ---- denetim ---- */
  var ILETI = { ieAd: 'Salon adını yaz.', ieIl: 'İl seç.', ieIlce: 'İlçe seç.', ieKonum: 'Açık adresi yaz.', ieYet: 'Yetkilinin adını soyadını yaz.', isSalon: 'Salonu seç.', isAd: 'Adını soyadını yaz.', isGorev: 'Salondaki görevini seç.', isNot: 'Salonla ilgini kısaca yaz.' };
  function alanHata(i) {
    var v = i.value.trim();
    if (i.type === 'tel') { var r = rakam(i); return !r ? 'Telefon numaranı yaz.' : trMi(i) ? (r.length === 10 ? '' : 'Numara 10 haneli olmalı.') : r.length < 6 ? 'Numara eksik görünüyor.' : ''; }
    if (i.required && !v) return i.type === 'email' ? 'E-posta adresini yaz.' : ILETI[i.id] || 'Bu alan zorunlu.';
    if (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Geçerli bir e-posta yaz.';
    if (i.id === 'ieWeb' && v && !/^(https?:\/\/)?[^\s.]+(\.[^\s.]+)+$/i.test(v)) return 'Geçerli bir web adresi yaz.';
    return '';
  }
  var ALAN = 'input.fk-input:not([data-fiyat]):not([data-fts]):not([type="time"]),select.fk-select,textarea.fk-textarea';
  function bolumHatalari(D) {
    var l = []; function ekle(el, m) { hata(el, m); if (m) l.push(el); }
    hepsi(ALAN, D).forEach(function (i) { ekle(i, alanHata(i)); });
    var b = $('[data-salon-veri="branslar"]', D); if (b) ekle(b, $('[aria-pressed="true"]', b) ? '' : 'En az bir branş seç.');
    if (D.contains(S)) { var g = G.filter(function (x) { return gunHata(x); })[0]; ekle(S, g ? gunHata(g) : ''); ekle($('[data-fiyat="az"]'), fiyatHata()); }
    hepsi('[data-dosya][data-gerekli]', D).forEach(function (k) { ekle(k, $('input', k).files.length ? '' : 'Belge yükle.'); });
    return l.sort(function (x, y) { return x.compareDocumentPosition(y) & 4 ? -1 : 1; });
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ie-gonder]');
    if (b) {
      var l = bolumHatalari(b.closest('[data-d]'));
      if (l.length) { e.preventDefault(); e.stopPropagation(); var f = l[0].closest('.fk-field'); f.scrollIntoView({ block: 'center' }); var o = f.querySelector('.fit-il-btn,.fk-input:not([type="hidden"]),.fk-select,.fk-textarea,.karo,button'); if (o) o.focus({ preventScroll: true }); return; }
      setTimeout(function () { var k = $('[data-d="gonderildi"]'); if (k) k.scrollIntoView({ block: 'center' }); }, 0);
    }
    if (e.target.closest('[data-salon-veri="branslar"] .karo')) setTimeout(function () { var k = $('[data-salon-veri="branslar"]'); if ($('[aria-pressed="true"]', k)) hata(k, ''); }, 0);
  }, true);
  ['input', 'change'].forEach(function (t) { d.addEventListener(t, function (e) { var i = e.target; if (i.matches && i.matches(ALAN)) { var h = i.closest('.fk-field').querySelector(':scope > .fk-hata.show'); if (h && !alanHata(i)) hata(i, ''); } }); });
})();
