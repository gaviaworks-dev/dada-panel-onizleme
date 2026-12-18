/* Mesajlar ekranı (sayfaya özel): ?kisi= ile sohbeti açar; kendi mesajını düzenle/sil, gelen mesajı bildir.
   Canlı karşılığı: mesaj düzenle, sil, bildir (neden + açıklama). Sunucu yok: işlem ekranda sonuçlanır. */
(function(){
  'use strict';
  var S = document.querySelector('[data-dp-sohbet]') && document.querySelector('.dp-sohbet'); S = S || document.querySelector('.dp-sohbet'); if (!S) return;
  var girdi = document.getElementById('dpMesaj'), duzenlenen = null;
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function metin(m){ var t = ''; m.childNodes.forEach(function(n){ if (n.nodeType === 3) t += n.nodeValue; }); return t.trim(); }
  function metinYaz(m, v){ var yazildi = false; Array.prototype.slice.call(m.childNodes).forEach(function(n){ if (n.nodeType !== 3) return; if (!yazildi) { n.nodeValue = v; yazildi = true; } else n.remove(); }); }
  function donat(m){
    if (m.querySelector('.pe-msj-is') || !metin(m)) return; var ben = m.classList.contains('ben'), s = document.createElement('span'); s.className = 'pe-msj-is';
    s.innerHTML = ben ? '<button type="button" data-is="kopyala" aria-label="Mesajı kopyala" title="Kopyala">' + ik('fa-copy') + '</button><button type="button" data-is="duzenle" aria-label="Mesajı düzenle" title="Düzenle">' + ik('fa-pen') + '</button><button type="button" data-is="sil" aria-label="Mesajı sil" title="Sil">' + ik('fa-trash') + '</button>' : '<button type="button" data-is="bildir" data-ce-ac="ceBildir" aria-label="Mesajı bildir" title="Bildir">' + ik('fa-flag') + '</button>';
    m.appendChild(s);
  }
  function hepsi(){ S.querySelectorAll('.dp-msj').forEach(donat); }
  hepsi(); S.querySelectorAll('.dp-akis').forEach(function(a){ new MutationObserver(hepsi).observe(a, { childList: true }); });
  S.addEventListener('click', function(e){
    var b = e.target.closest('.pe-msj-is button'); if (!b) return; var m = b.closest('.dp-msj'), is = b.getAttribute('data-is');
    if (is === 'kopyala') { try { navigator.clipboard.writeText(metin(m)); } catch (x) {} window.kbBildir('Mesaj kopyalandı'); }
    if (is === 'duzenle') { duzenlenen = m; girdi.value = metin(m); girdi.focus(); S.classList.add('is-duzenle'); }
    if (is === 'sil') window.kbOnay({ tehlike: true, baslik: 'Mesaj silinsin mi?', metin: 'Mesaj iki tarafın yazışmasından da kalkar.', evet: 'Sil', evetIs: function(){ var u = m.parentNode, s = m.nextSibling; m.remove(); window.kbBildir('Mesaj silindi', function(){ u.insertBefore(m, s); }); } });
  });
  /* düzenleme açıkken Gönder yeni mesaj eklemez, eskisini değiştirir */
  function bitir(e){ if (!duzenlenen) return false; e.preventDefault(); e.stopImmediatePropagation(); var v = girdi.value.trim(); if (v) { metinYaz(duzenlenen, v); window.kbBildir('Mesaj düzeltildi'); } duzenlenen = null; girdi.value = ''; S.classList.remove('is-duzenle'); return true; }
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('[data-dp-gonder]')) bitir(e); }, true);
  document.addEventListener('keydown', function(e){ if (e.target === girdi && duzenlenen) { if (e.key === 'Enter' && !e.shiftKey) bitir(e); else if (e.key === 'Escape') { duzenlenen = null; girdi.value = ''; S.classList.remove('is-duzenle'); } } }, true);
  /* üstteki ve menüdeki bağlantılar açık sohbetin danışanına gider */
  function baglar(){
    var s = S.querySelector('.dp-kisi.is-sec'), id = s && s.getAttribute('data-dp-kisi'); if (!id) return;
    S.querySelectorAll('.dp-konu a[href]').forEach(function(a){ var h = a.getAttribute('href').split('?')[0]; if (/danisan\.html$/.test(h)) a.href = h + '?id=' + id; else if (/(randevu|atama|not)\.html$/.test(h)) a.href = h + '?yeni=1&danisan=' + id; });
  }
  S.addEventListener('click', function(e){ if (e.target.closest('.dp-kisi')) baglar(); }); baglar();
  var k = new URLSearchParams(location.search).get('kisi'), kb = k && S.querySelector('.dp-kisi[data-dp-kisi="' + k.replace(/[^a-z0-9-]/g, '') + '"]'); if (kb) kb.click();
})();
