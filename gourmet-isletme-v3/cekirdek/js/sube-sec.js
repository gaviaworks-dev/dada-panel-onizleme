/* Şube seçici (madde 122) · üst çubukta, profilin solunda; spor merkezi panelindeki seçiciyle aynı yer ve aynı görünüm. Panelin tek şube seçicisidir.
   Bütün sayfalarda öbür betiklerden ÖNCE bağlanır: seçici burada kurulur, seçimi dis.js'teki [data-dp-sube] kodu uygular ve saklar (localStorage dp_sube = "<kod>" | "tumu").
   Şubeye göre değişen formlarda (Adres ve İletişim, Çalışma Saatleri, Özel Günler, Rezervasyon Ayarları) sayfanın kendi seçicisi [data-alanlar] değerleriyle buraya taşınır; orada "Tüm şubeler" yoktur, tek şube düzenlenir.
   Rezervasyonlar listesinde seçim, listenin Şube süzgecini de ayarlar; İstatistikler sayıyı buradan okur. Hesap menüsünde başka mekân seçiliyse (şubesi yok) seçici gizlenir. */
(function(){
  'use strict';
  var ANA = 'moda', MEKAN = 'kiyi-balik-lokantasi', LISTE = [['tumu', 'Tüm şubeler'], ['moda', 'Moda'], ['arnavutkoy', 'Arnavutköy'], ['cunda', 'Cunda']];
  var yer = document.querySelector('.pnl-top-tools .kb-hesap'), S = document.querySelector('#icerik .ph-actions [data-dp-sube]'), FORM = !!S, k; if (!yer) return;
  function al(){ try { return localStorage.getItem('dp_sube'); } catch (e) { return null; } }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function bul(x){ return LISTE.filter(function(s){ return s[0] === x; })[0]; }
  if (FORM) { k = S.parentNode; if (k.children.length === 1) k.remove(); }
  else {
    k = bul(al()) || LISTE[0]; S = document.createElement('div'); S.className = 'kb-secim is-dolu'; S.setAttribute('data-dp-sube', ''); S.setAttribute('data-deger', k[0]); S.setAttribute('data-bos', 'Şube seçin');
    S.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="ksSube" aria-expanded="false" aria-haspopup="listbox" aria-label="Şube seç">' + ik('fa-code-branch ks-ikon') + '<span class="ks-etk">Şube:</span><span class="ks-deger" data-dp-sube-ad>' + k[1] + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="ksSube"><div class="kb-secim-liste" role="listbox" aria-label="Şubeler">'
      + LISTE.map(function(x){ var on = x === k; return '<button type="button" data-deger="' + x[0] + '" data-sube="' + x[0] + '" data-ad="' + x[1] + '" role="option" aria-selected="' + on + '"' + (on ? ' class="is-sec is-on"' : '') + '>' + ik(x[0] === 'tumu' ? 'fa-layer-group' : 'fa-code-branch') + x[1] + (x[0] === ANA ? ' <small>Merkez</small>' : '') + '</button>'; }).join('') + '</div></div>';
  }
  S.classList.add('dp-sube-ust'); yer.parentNode.insertBefore(S, yer);
  if (FORM) return;

  /* ---------- hesap menüsündeki mekân: şubesi olmayan mekânda seçici gizli, sayılar bütün mekân için ---------- */
  function mekan(){ var m = document.querySelector('[data-mekan-sec]'), baska = !!m && m.getAttribute('data-deger') !== MEKAN; S.hidden = baska; S.setAttribute('data-deger', baska ? 'tumu' : (bul(al()) || LISTE[0])[0]); }
  document.addEventListener('kb-secim', function(e){ if (e.target.closest && e.target.closest('[data-mekan-sec]')) mekan(); });

  /* ---------- Rezervasyonlar: üstteki seçim listenin Şube süzgecidir ---------- */
  var SUZ = document.querySelector('#icerik [data-liste] .kb-secim[data-suz="sube"]'), el = false;
  function suz(){ if (!SUZ) return; var v = S.getAttribute('data-deger'), b; v = v === 'tumu' ? '' : v; if ((SUZ.getAttribute('data-deger') || '') === v) return; b = SUZ.querySelector('button[data-deger="' + v + '"]'); if (b) { el = true; b.click(); el = false; } }
  document.addEventListener('DOMContentLoaded', function(){
    mekan(); if (!SUZ) return; suz(); new MutationObserver(suz).observe(S, { attributes: true, attributeFilter: ['data-deger'] });
    SUZ.addEventListener('kb-secim', function(){ if (el) return; var v = SUZ.getAttribute('data-deger') || 'tumu', b = S.querySelector('[data-sube="' + v + '"]'); if (b && v !== S.getAttribute('data-deger')) b.click(); });
  });
})();
