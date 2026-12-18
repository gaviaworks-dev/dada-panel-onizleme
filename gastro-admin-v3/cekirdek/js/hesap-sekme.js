/* Sosyal medya hesapları: Gönderi Hesapları ve Video Hesapları sekmeleri (dört yönetim panelinde aynı dosya) · adres ?bolum=video
   Liste tektir; öteki sekmenin satırları data-kapali-sayfa ile kapanır, sayaçlar ve süzgeçler açık sekmeye göre çalışır.
   Aranan hesap yalnız öteki sekmedeyse o sekme açılır. */
(function(){
  'use strict';
  var L = document.getElementById('hsListe'), B = L && Array.prototype.slice.call(L.querySelectorAll('[data-hs-sekme]')); if (!B || !B.length) return;
  var VIDEO = ['youtube-shorts', 'instagram-reels', 'tiktok'], acik = '', ara = L.querySelector('[data-liste-ara]'), tr = function(s){ return (s || '').toLocaleLowerCase('tr-TR').trim(); };
  function satirlar(){ return Array.prototype.slice.call(L.querySelectorAll('tbody[data-satirlar] tr[data-satir]')); }
  function yeri(r){ return VIDEO.indexOf(r.getAttribute('data-platform')) > -1 ? 'video' : 'gonderi'; }
  function ac(ad, adres){
    acik = ad; B.forEach(function(b){ var on = b.getAttribute('data-hs-sekme') === ad; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    satirlar().forEach(function(r){ r.toggleAttribute('data-kapali-sayfa', yeri(r) !== ad); });
    L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
    if (adres) { var u = new URL(location.href); if (ad === 'video') u.searchParams.set('bolum', ad); else u.searchParams.delete('bolum'); try { history.replaceState(history.state, '', u); } catch (e) {} }
  }
  B.forEach(function(b){ b.addEventListener('click', function(){ ac(b.getAttribute('data-hs-sekme'), 1); }); });
  if (ara) ara.addEventListener('input', function(){ setTimeout(function(){
    var v = tr(ara.value); if (!v) return; var M = satirlar().filter(function(r){ return r.getAttribute('data-durum') !== 'cop' && tr(r.getAttribute('data-ara')).indexOf(v) > -1; });
    if (M.length && !M.some(function(r){ return yeri(r) === acik; })) ac(yeri(M[0]), 1);
  }, 0); });
  function basla(){ ac(new URLSearchParams(location.search).get('bolum') === 'video' ? 'video' : 'gonderi'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(basla, 0); }); else setTimeout(basla, 0);
})();
