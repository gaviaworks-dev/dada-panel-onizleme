/* DADAFIT · İşletmeni Ekle: seçenekler, telefon, çalışma saatleri, fiyat aralığı, dosya ve alan denetimi.
   Seçenekler fit-salon-veri.js'ten; tarih-saat alanlarını fit-tarih-sec.js, ülke kodunu fit-ulke.js sürer. */
(function () {
  'use strict';
  var d = document, V = window.FIT_SALON_VERI || {}, K = window.FIT_SAHIPLEN;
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
  function dosyaHata(k) { var m = ''; [].forEach.call($('input', k).files, function (f) { m = m || K.dosyaHata(f); }); return m; }
  hepsi('[data-dosya]').forEach(function (k) {
    var i = $('input[type="file"]', k), y = $('.ie-dosya-ad', k);
    $('button', k).addEventListener('click', function () { i.click(); });
    i.addEventListener('change', function () { var n = i.files.length; y.textContent = n ? (n === 1 ? i.files[0].name : n + ' dosya seçildi') : ''; hata(k, dosyaHata(k)); });
  });

  /* ---- gönder: kayıt fit-sahiplen.js üzerinden yönetim paneline düşer ---- */
  function yaz(s) { var e = $(s); return e ? e.value.trim().replace(/\s+/g, ' ') : ''; }
  function tel(s) { var i = $(s), k = $('.fk-cc-dial', telKok(i)).textContent.trim(); return (k || '+90') + ' ' + i.value.trim(); }
  function isaretli(tur) { return hepsi('[data-salon-veri="' + tur + '"] input:checked').map(function (i) { return i.parentNode.textContent.trim(); }); }
  function genel(D, m) { var h = $('[data-ie-genel]', D); h.classList.toggle('show', !!m); $('span', h).textContent = m || ''; }
  function gonder(b, D, sahip) {
    var k, dosya = []; genel(D, '');
    if (sahip) {
      var s = $('#isSalon').selectedOptions[0], g = $('#isGorev').selectedOptions[0], t = $('#isBelge').selectedOptions[0];
      k = { tur: 'sahiplenme', salon: { kimlik: s.value, ad: s.getAttribute('data-ad'), yer: s.getAttribute('data-yer') }, kisi: yaz('#isAd'), gorev: g.value, gorevAd: g.textContent, telefon: tel('#isTel'), eposta: yaz('#isEp').toLowerCase(), aciklama: $('#isNot').value.trim() };
      if (K.liste().some(function (x) { return x.tur === 'sahiplenme' && K.acikMi(x) && x.salon.kimlik === k.salon.kimlik && x.eposta === k.eposta; })) { genel(D, 'Bu salon için gönderdiğin talep hâlâ inceleniyor. Durumunu başvurularından izleyebilirsin.'); return; }
      dosya.push([$('[data-dosya] input', D).files[0], t.textContent, t.value]);
    } else {
      k = { tur: 'basvuru', salon: { kimlik: '', ad: yaz('#ieAd'), yer: [$('#ieIlce').value, $('#ieIl').value].filter(Boolean).join(', ') }, il: $('#ieIl').value, ilce: $('#ieIlce').value, adres: yaz('#ieKonum'),
        branslar: hepsi('[data-salon-veri="branslar"] [aria-pressed="true"]').map(function (x) { return x.textContent.trim(); }), kisi: yaz('#ieYet'), telefon: tel('#ieTel'), eposta: yaz('#ieEp').toLowerCase(), web: yaz('#ieWeb'),
        yediYirmiDort: H724.checked, saatler: G.map(function (g) { var x = gun(g); return { kapali: x.kapali.checked, ac: x.kapali.checked ? '' : x.ac.value, kapa: x.kapali.checked ? '' : x.kapa.value }; }),
        fiyat: { az: sayi($('[data-fiyat="az"]')), cok: sayi($('[data-fiyat="cok"]')) }, ozellikler: isaretli('ozellikler'), olanaklar: isaretli('olanaklar') };
      hepsi('[data-belge]', D).forEach(function (x) { var f = $('input', x).files[0]; if (f) dosya.push([f, x.getAttribute('data-belge-ad'), x.getAttribute('data-belge')]); });
      [].slice.call($('#ieB4 input[multiple]').files).forEach(function (f, n) { dosya.push([f, 'Salon fotoğrafı ' + (n + 1), 'fotograf']); });
    }
    b.setAttribute('aria-busy', 'true'); b.disabled = true;
    K.dosyalariOku(dosya, function (L) {
      k.belgeler = L; var ok = K.ekle(k); b.removeAttribute('aria-busy'); b.disabled = false;
      if (!ok) { genel(D, 'Gönderilemedi: tarayıcının kayıt alanı kapalı ya da dolu.'); return; }
      K.kur(); $('.durum-serit [data-durum="gonderildi"]').click();
      try { history.replaceState(null, '', location.pathname + '?durum=gonderildi'); } catch (e) {}
      var y = $('[data-d="gonderildi"]'); y.scrollIntoView({ block: 'center' }); var h = $('h3', y); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    });
  }

  /* ---- üst başlık açık bölüme göre; ?salon= ile gelen salon seçili ---- */
  var SS = $('#isSalon'), QS = new URLSearchParams(location.search).get('salon');
  if (QS && hepsi('option', SS).some(function (o) { return o.value === QS; })) SS.value = QS;
  var UST = { yeni: ['Salon başvurusu', $('[data-ie-baslik]').textContent, $('[data-ie-spot]').textContent, 'İşletmeni Ekle'], sahiplen: ['Sahiplenme talebi', 'Bu işletme senin mi?', 'Talebin onaylanınca salon panelin açılır. Yeni başvuru açılmaz, talep doğrudan bu salona bağlanır.', 'Sahiplenme Talebi'], gonderildi: ['Başvuruların', 'Başvuru durumu', 'Gönderdiğin sahiplenme taleplerini ve salon başvurularını buradan izle.', 'Başvuru Durumu'] };
  function ustYaz() {
    var a = hepsi('[data-durum-kap] > .wrap > [data-d]').filter(function (x) { return !x.hidden; })[0], u = UST[a ? a.getAttribute('data-d') : 'yeni'], s = SS.selectedOptions[0];
    $('[data-ie-ust]').textContent = u[0]; $('[data-ie-spot]').textContent = u[2]; $('[data-ie-yol]').textContent = u[3];
    $('[data-ie-baslik]').textContent = u[1] + (u === UST.sahiplen && s && s.value ? ' ' + s.getAttribute('data-ad') : '');
    d.title = u[3] + ' · DadaFit';
  }
  SS.addEventListener('change', ustYaz); new MutationObserver(ustYaz).observe($('[data-durum-kap]'), { subtree: true, attributes: true, attributeFilter: ['hidden'] }); ustYaz();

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
    hepsi('[data-dosya]', D).forEach(function (k) { var m = k.hasAttribute('data-gerekli') && !$('input', k).files.length ? 'Belge yükle.' : dosyaHata(k); if (m || !l.length || l[l.length - 1].closest('.fk-field') !== k.closest('.fk-field')) ekle(k, m); });
    return l.sort(function (x, y) { return x.compareDocumentPosition(y) & 4 ? -1 : 1; });
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ie-gonder]');
    if (b) {
      e.preventDefault(); e.stopPropagation(); if (b.disabled || b.getAttribute('aria-busy') === 'true') return;
      var D = b.closest('[data-d]'), l = bolumHatalari(D);
      if (l.length) { var f = l[0].closest('.fk-field'); f.scrollIntoView({ block: 'center' }); var o = f.querySelector('.fit-il-btn,.fk-input:not([type="hidden"]),.fk-select,.fk-textarea,.karo,button'); if (o) o.focus({ preventScroll: true }); return; }
      gonder(b, D, D.getAttribute('data-d') === 'sahiplen'); return;
    }
    if (e.target.closest('[data-salon-veri="branslar"] .karo')) setTimeout(function () { var k = $('[data-salon-veri="branslar"]'); if ($('[aria-pressed="true"]', k)) hata(k, ''); }, 0);
  }, true);
  ['input', 'change'].forEach(function (t) { d.addEventListener(t, function (e) { var i = e.target; if (i.matches && i.matches(ALAN)) { var h = i.closest('.fk-field').querySelector(':scope > .fk-hata.show'); if (h && !alanHata(i)) hata(i, ''); } }); });
})();
