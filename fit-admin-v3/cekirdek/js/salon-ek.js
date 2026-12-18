/* Fit Admin · salon formları (salon.html, salon-basvuru.html)
   1) Çalışma saatleri: salon sahibinin panelindeki bileşenle aynı işaretleme ve kurallar
      (kaynak: fit-isletme-v3/cekirdek/js/dis.js · "çalışma saatleri"); ek olarak 7/24.
      .dp-saat-blok > .se-724 input + .dp-saat × 7 (.toggle input + .ds-aralik [data-ds=ac|kapa]).
   2) Fiyat aralığı: [data-se-fiyat] içinde [data-fiyat-ucu="az"] ve [data-fiyat-ucu="cok"].
   3) Deneme dersi özelliği kapanınca [data-se-deneme] grubu "yok" olur, açılınca eski seçim döner.
   4) [data-se-eski]: yalnız eski kayıtta serbest metin varsa görünen satır. */
(function(){
  'use strict';
  var D = document, $ = function(s, k){ return (k || D).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); };
  var KIS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function kirlet(el){ el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }

  /* ---------- 1) çalışma saatleri ---------- */
  function uclar(R){ return $$('.ds-aralik [data-ds]', R); }
  function acikMi(R){ return $('.toggle input', R).checked; }
  function gunHata(R){ /* kapanış açılıştan küçükse gece yarısını geçer; hata değildir */
    if (!acikMi(R)) return '';
    var g = uclar(R), a = g[0].value, k = g[1].value;
    if (!a !== !k) return a ? 'Kapanış saatini seçin' : 'Açılış saatini seçin';
    return a && a === k ? 'Açılış ve kapanış aynı olamaz' : '';
  }
  function gunCiz(R, goster){
    var acik = acikMi(R), y = $('.dp-acik-yazi', R), h = $('.ds-hata', R), m = gunHata(R);
    R.classList.toggle('is-kapali', !acik); if (y) y.textContent = acik ? 'Açık' : 'Kapalı';
    if (m && !goster && !/aynı/.test(m)) m = ''; /* eksik uç yalnız kaydederken uyarılır */
    R.classList.toggle('is-hata', !!m); h.hidden = !m; h.textContent = m;
  }
  function gunYaz(R){ if (!acikMi(R)) return 'kapalı'; var g = uclar(R); return g[0].value && g[1].value ? g[0].value.replace(':', '.') + '–' + g[1].value.replace(':', '.') : ''; }
  function ozet(B){
    if ($('.se-724 input', B).checked) return '7/24 açık';
    var y = $$('.dp-saat', B).map(gunYaz), p = [], i = 0;
    if (y.every(function(x){ return !x || x === 'kapalı'; })) return '';
    while (i < 7) { var k = i; while (k < 6 && y[k + 1] === y[i]) k++; p.push((k > i ? KIS[i] + '–' + KIS[k] : KIS[i]) + ' ' + (y[i] || 'saat girilmedi')); i = k + 1; }
    return p.join(' · ');
  }
  function blokCiz(B){
    var o = ozet(B); B.classList.toggle('is-724', $('.se-724 input', B).checked);
    $('[data-dp-saat-ozet]', B).textContent = o || 'Saat girilmedi';
    var kart = $('[data-se-saat-yazisi]'); if (kart) kart.placeholder = o || 'Saatleri girince buraya yazılır';
  }
  $$('.dp-saat-blok').forEach(function(B){
    var R = $$('.dp-saat', B);
    function yenile(){ R.forEach(function(r){ gunCiz(r); }); blokCiz(B); }
    ['input', 'change', 'kb-tarih'].forEach(function(t){ B.addEventListener(t, yenile); });
    $$('[data-se-saat]', B).forEach(function(b){ b.addEventListener('click', function(){
      var tur = b.getAttribute('data-se-saat'), once = R.map(function(r){ var g = uclar(r); return [acikMi(r), g[0].value, g[1].value]; }), ilk = once[0];
      if (tur === 'kopyala' && ilk[0] && !(ilk[1] && ilk[2])) { bildir('Önce pazartesi saatlerini girin', null, 'uyari'); return; }
      function koy(r, v){ $('.toggle input', r).checked = v[0]; var g = uclar(r); g[0].value = v[1] || ''; g[1].value = v[2] || ''; }
      R.forEach(function(r, n){
        if (tur === 'kopyala' && n > 0 && n < 5) koy(r, ilk);
        if (tur === 'hepsi') koy(r, ilk);
        if (tur === 'haftasonu' && n > 4) $('.toggle input', r).checked = false;
      });
      yenile(); kirlet(B);
      bildir({ kopyala: 'Pazartesi saatleri hafta içine uygulandı', hepsi: 'Pazartesi saatleri bütün günlere uygulandı', haftasonu: 'Cumartesi ve pazar kapalı yapıldı' }[tur], function(){ R.forEach(function(r, n){ koy(r, once[n]); }); yenile(); });
    }); });
    setTimeout(yenile, 0);
  });

  /* ---------- 2) en az – en çok fiyat ---------- */
  function sayi(i){ var v = i.getAttribute('data-sayi'); if (v == null || !i.value) v = i.value.replace(/\./g, '').replace(',', '.'); return v === '' ? null : parseFloat(v); }
  function fiyatHata(F){ var a = sayi($('[data-fiyat-ucu="az"]', F)), c = sayi($('[data-fiyat-ucu="cok"]', F)); return a != null && c != null && a > c ? 'En az fiyat, en çok fiyattan büyük olamaz.' : ''; }
  function fiyatCiz(F){ var m = fiyatHata(F), r = F.closest('.frow'); r.classList.toggle('has-error', !!m); if (m) $('.ferr span', r).textContent = m; }
  $$('[data-se-fiyat]').forEach(function(F){ F.addEventListener('focusout', function(){ setTimeout(function(){ fiyatCiz(F); }, 0); }); });

  /* ---------- 3) deneme dersi ---------- */
  var DG = $('[data-se-deneme]'), DK = $('[data-se-ozellik="deneme-dersi"]');
  if (DG && DK) {
    var son = ($('input:checked', DG) || {}).value; if (!son || son === 'yok') son = 'ucretsiz';
    DK.addEventListener('change', function(){
      var s = $('input:checked', DG); if (!DK.checked && s && s.value !== 'yok') son = s.value;
      $('input[value="' + (DK.checked ? son : 'yok') + '"]', DG).checked = true;
    });
  }

  /* ---------- 4) eski serbest metin ---------- */
  $$('[data-se-eski]').forEach(function(x){ var i = $('input,textarea', x); x.hidden = !i || !i.value.trim(); });

  /* ---------- kaydetmeden önce denetim ---------- */
  window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b) return;
    var F = D.getElementById(b.closest('.kb-kaydet').getAttribute('data-form-icin')), ilk = null, ileti = '';
    if (!F) return;
    $$('[data-se-fiyat]', F).forEach(function(f){ fiyatCiz(f); if (fiyatHata(f) && !ilk) { ilk = f; ileti = fiyatHata(f); } });
    $$('.dp-saat-blok:not(.is-724)', F).forEach(function(B){ $$('.dp-saat', B).forEach(function(r){ gunCiz(r, true); if (gunHata(r) && !ilk) { B.open = true; ilk = r; ileti = $('b', r).textContent + ': ' + gunHata(r); } }); });
    if (!ilk) return;
    e.preventDefault(); e.stopImmediatePropagation(); bildir(ileti, null, 'uyari');
    var p = ilk.closest('.sa-form-panel'); if (p && p.hidden) { var s = $('.sa-form-tab[data-panel="' + p.id + '"]'); if (s) s.click(); }
    ilk.scrollIntoView({ block: 'center' }); var o = $('input:not([type=checkbox]), .kb-tarih-btn', ilk); if (o) o.focus({ preventScroll: true });
  }, true);
})();
