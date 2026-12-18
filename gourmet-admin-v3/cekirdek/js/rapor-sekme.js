/* Reklam performansı ve reklam raporu sekmeleri (dört yönetim panelinde aynı dosya).
   Kartları rapor.js ve reklam-rapor-ek.js çizer; burası yalnız hangisinin göründüğünü seçer, kart taşımaz ya da silmez. Süzgeç değişince yeniden ayırır.
   Performans: [data-rps-sekme="egilim|olcumler|noktalar|route|etkilesim|satis"] · adres ?sekme=<aynı ad>
   Rapor: Özet içindeki günlük grafikler [data-rps-sekme="grafikler"] sekmesinde · adres ?sekme=grafikler */
(function(){
  'use strict';
  var K = document.querySelector('.rp-sayfa[data-rp]'), B = K && K.querySelectorAll('[data-rps-sekme]'); if (!B || !B.length) return;
  B = Array.prototype.slice.call(B); var RAPOR = K.getAttribute('data-rp') === 'rapor', sec = RAPOR ? '' : B[0].getAttribute('data-rps-sekme'), not = document.createElement('section');
  not.className = 'pnl-card rps-not'; not.innerHTML = '<div class="pnl-empty"><div class="pe-ico"><i class="fa-solid fa-chart-line" aria-hidden="true"></i></div><h2>Bu seçimde kayıt yok</h2><p></p></div>';
  function gizle(e, g){ if (e.classList.contains('rps-gizli') !== g) e.classList.toggle('rps-gizli', g); }
  function yaz(e, m){ if (e.textContent !== m) e.textContent = m; }
  function notKoy(ana, var_, metin){ if (var_) { if (not.parentNode) not.remove(); return; } yaz(not.querySelector('p'), metin); if (not.parentNode !== ana) ana.appendChild(not); }
  var AD = [['Reklam noktaları', 'noktalar'], ['Dada Route', 'route'], ['Etkileşim', 'etkilesim'], ['Satış ortaklarının', 'satis']];
  function yeri(k){ var t = ((k.querySelector('.pc-title') || {}).textContent || '').trim(), a = AD.filter(function(x){ return t.indexOf(x[0]) === 0 && B.some(function(b){ return b.getAttribute('data-rps-sekme') === x[1]; }); })[0]; return a ? a[1] : 'olcumler'; }
  function performans(){
    var oz = K.querySelector('[data-rp-ozet]'), ol = K.querySelector('[data-rp-liste]').closest('.pnl-card'), n = 0, ham = !oz.children.length;
    /* gerçek ya da önizleme sayımı boşken açıklaması Ölçümler kartındadır: her sekmede o görünür */
    /* gizliyken yeniden çizilemeyen grafiğin yeri açılınca zıplamasın diye önceden ayrılır (rapor.js yükseklikleri) */
    var c = oz.querySelector('.rp-cizim'); if (c && !c.style.minHeight) c.style.minHeight = (window.RAPOR && window.RAPOR.reklam && window.RAPOR.reklam.toplam ? 200 : 230) + 'px';
    gizle(oz, sec !== 'egilim'); gizle(ol, sec !== 'olcumler' && !(ham && sec !== 'satis')); if (sec === 'egilim' && !ham || sec === 'olcumler') n++; else if (ham && sec !== 'satis') n++;
    Array.prototype.forEach.call(K.querySelectorAll('.rp-ek > .pnl-card'), function(k){ var g = yeri(k) !== sec; gizle(k, g); if (!g) n++; });
    notKoy(K, n > 0, 'Dönemi, durumu ya da “Kimin rakamı” seçimini değiştir.');
  }
  function rapor(){
    var P = document.getElementById('rp-ozet'), gr = sec === 'grafikler', G = P.querySelectorAll('[data-g]:not([data-g="teslim"])'), iz = G.length && G[0].parentNode;
    Array.prototype.forEach.call(P.children, function(c){ if (c !== iz && c !== not) gizle(c, gr); });
    if (iz) Array.prototype.forEach.call(iz.children, function(c){ gizle(c, (Array.prototype.indexOf.call(G, c) >= 0) !== gr); });
    notKoy(P, !gr || G.length > 0, 'Bu dönemde günlük sayım yok.');
  }
  function ayir(){ if (RAPOR) rapor(); else performans(); }
  function ac(ad, adres){
    sec = ad; B.forEach(function(b){ var on = b.getAttribute('data-rps-sekme') === ad; if (!RAPOR) { b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); } }); ayir();
    if (adres) { var u = new URL(location.href); if (ad) u.searchParams.set('sekme', ad); else u.searchParams.delete('sekme'); try { history.replaceState(history.state, '', u); } catch (e) {} }
  }
  K.addEventListener('click', function(e){ var b = e.target.closest('.sa-form-tab'); if (!b) return; var s = b.getAttribute('data-rps-sekme'); if (s) ac(s, 1); else if (RAPOR) ac('', sec ? 1 : 0); });
  var q = new URLSearchParams(location.search).get('sekme'), ilk = B.filter(function(b){ return b.getAttribute('data-rps-sekme') === q; })[0];
  if (ilk) { if (RAPOR) setTimeout(function(){ ilk.click(); }, 0); else ac(q); } else ayir();
  /* ?kreatif=, ?veren=, ?sponsor= ile gelindi: seçilenin rakamı Eğilim'de yoksa karşılığının bulunduğu sekme açılır (?sekme= yazılıysa o geçerli) */
  function hedef(){
    if (!/[?&](kreatif|veren|sponsor)=[^&]/.test(location.search) || sec !== 'egilim') return;
    if (Array.prototype.some.call(K.querySelectorAll('[data-rp-ozet] .kpi-num'), function(e){ return /[1-9]/.test(e.textContent); })) return;
    var k = K.querySelector('.rp-ek > .pnl-card'), L = K.querySelector('[data-rp-liste]');
    if (k) ac(yeri(k)); else if (L && L.querySelector('tbody tr') && !L.querySelector('.pnl-empty')) ac('olcumler');
  }
  if (!RAPOR && !ilk) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(hedef, 0); }); else setTimeout(hedef, 0); }
  new MutationObserver(ayir).observe(K, { childList: true, subtree: true });
})();
