/* Kayıt sayfası tıklanan kaydı gösterir: ?id= değeri #dpKayitlar içinde varsa başlık, alanlar, özet ve bağlı listeler ona göre yazılır.
   Bileşenlerden önce çalışır; bu yüzden form "kaydedilmedi" olmaz. Gerçek sistemde kayıt sunucudan gelir, bu dosya kalkar. */
(function(){
  'use strict';
  var V = document.getElementById('dpKayitlar'), M = document.getElementById('icerik'), q = new URLSearchParams(location.search), R = null;
  if (!V || !M || q.get('yeni') === '1') return;
  try { R = JSON.parse(V.textContent)[q.get('id')]; } catch (e) {}
  if (!R) return;
  function her(s, f, k){ Array.prototype.forEach.call((k || M).querySelectorAll(s), f); }
  function cevir(t, L){ (L || []).forEach(function(x){ t = t.split(x[0]).join(x[1]); }); return t; }
  /* adlar (seçenek listeleri dışında) ve bağlantılar */
  if (R.m) { var y = document.createTreeWalker(M, NodeFilter.SHOW_TEXT), n; while ((n = y.nextNode())) { if (n.parentNode.closest('[role=listbox],script,template')) continue; var a = cevir(n.nodeValue, R.m); if (a !== n.nodeValue) n.nodeValue = a; } her('img[alt]', function(i){ i.alt = cevir(i.alt, R.m); }); }
  if (R.bag) her('a[href]', function(a){ a.setAttribute('href', cevir(a.getAttribute('href'), R.bag)); });
  if (R.h1) her('h1', function(h){ h.textContent = R.h1; });
  if (R.alt) her('.ph-sub', function(h){ h.textContent = R.alt; });
  function alan(el, v){
    if (el.matches('input[type=checkbox]')) { el.checked = !!v; el.toggleAttribute('checked', !!v); }
    else if (el.matches('textarea')) { el.value = v; el.textContent = v; }
    else if (el.matches('input')) { el.setAttribute('value', v); el.value = v; }
    else if (el.matches('.kb-secim')) { var ad = ''; her('[role=listbox] button[data-deger]', function(b){ var s = b.getAttribute('data-deger') === v; b.classList.toggle('is-sec', s); if (s) ad = b.getAttribute('data-ad'); }, el); el.setAttribute('data-deger', ad ? v : ''); el.classList.toggle('is-dolu', !!ad); el.querySelector('.ks-deger').textContent = ad || el.getAttribute('data-bos') || 'Seçin'; }
    else if (el.matches('.kb-editor')) el.querySelector('.ke-alan').innerHTML = !v ? '' : v.charAt(0) === '<' ? v : '<p>' + v.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>';
    else if (el.matches('.kb-dosya')) her('.kb-dosya-oge', function(o){ if (v) o.setAttribute('data-ad', v); else o.remove(); }, el);
    else if (el.matches('[data-bloklar]')) { if (v === null) her('.kbl-liste > .kb-blok', function(b){ b.remove(); }, el); }
    else el.setAttribute('data-deger', v);
  }
  Object.keys(R.alan || {}).forEach(function(k){ her('[data-alan-id="' + k + '"]', function(el){ if (!el.closest('template')) alan(el, R.alan[k]); }); });
  function yaz(e, v){ if (Array.isArray(v)) { e.innerHTML = '<span class="pstat ' + v[0] + '"></span>'; e.firstChild.textContent = v[1]; } else e.textContent = v; }
  her('dt, .dp-ozet small', function(e){ var t = e.textContent.trim(); if (!R.dl || !(t in R.dl)) return; var h = e.parentNode.querySelector('dd, b'); if (h) yaz(h, R.dl[t]); if (R.etiket && R.etiket[t]) e.textContent = R.etiket[t]; });
  if (R.nokta) her('.side-card .status-dot', function(d){ d.title = R.nokta; d.setAttribute('data-state', /Yayında|Aktif|Doğrulandı|Ödendi|Yanıtlandı|Tamamlandı|Varsayılan|Çözüldü/.test(R.nokta) ? 'yayinda' : /Planlandı|Sürüyor|bekliyor|İnceleniyor/i.test(R.nokta) ? 'zamanli' : 'taslak'); });
  Object.keys(R.satir || {}).forEach(function(k){ var t = M.querySelector('#' + k + ' [data-satirlar]'); if (t) t.innerHTML = R.satir[k]; });
  (R.gizle || []).forEach(function(s){ her(s, function(e){ e.hidden = true; }); });
  (R.goster || []).forEach(function(s){ her(s, function(e){ e.hidden = false; }); });
  if (R.destek === 'cozuldu' || R.destek === 'kapatildi') { her('[data-dp-destek="kapat"], .dp-yanit', function(e){ e.hidden = true; }); her('[data-dp-destek="ac"]', function(e){ e.hidden = false; }); }
})();
