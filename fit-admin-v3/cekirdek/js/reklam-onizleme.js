/* =====================================================================
   REKLAM ÖNİZLEME EKRANI · dört yönetim panelinde aynı dosya
   Veri: veri/reklam-onizleme.js (window.KB_REKLAM_ONIZLEME). Çizim: reklam.js [data-rk-onizleme="#ozForm"].
   Bu dosya reklam.js'ten ÖNCE yüklenir. Adres: ?id=<kampanya> (eski ?kampanya= de okunur) · &kreatif=<id> · Gastro'da ?alan=<kod>.
   ===================================================================== */
(function(){
  'use strict';
  var V = window.KB_REKLAM_ONIZLEME, M = document.querySelector('main'), L = document.querySelector('[data-oz-liste]'); if (!V || !L) return;
  var K = V.kampanyalar, kap = document.title.split(' · ').slice(-1)[0], A = [], sec = null, kr = null;
  try { A = JSON.parse(document.getElementById('rkAlanlar').textContent); } catch (e) {}
  function $(s, k){ return (k || M).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || M).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ya(s){ return s === 0 || s ? esc(s) : '—'; }
  function rozet(d){ return d ? '<span class="pstat ' + esc(d[1]) + '">' + esc(d[0]) + '</span>' : '—'; }
  function sade(s){ return String(s || '').toLocaleLowerCase('tr-TR'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function url(id, k){ return '?id=' + encodeURIComponent(id) + (k ? '&kreatif=' + encodeURIComponent(k) : ''); }
  function bul(v){ return v ? K.filter(function(x){ return x.id === v || x.kod === v; })[0] : null; }

  /* ---------- sağdaki liste ---------- */
  L.innerHTML = K.map(function(x){
    return '<a class="act-row" href="' + esc(url(x.id)) + '" data-oz-kampanya="' + esc(x.id) + '" data-ara="' + esc(sade([x.ad, x.kod, x.firma].join(' '))) + '"><span class="act-info"><b>' + esc(x.ad) + '</b><span>' + esc([x.kod, x.firma].filter(Boolean).join(' · ')) + '</span></span>' + (x.durum ? rozet(x.durum) : '') + '</a>';
  }).join('');
  var sayac = $('[data-oz-sayi]'); if (sayac) sayac.textContent = K.length;
  var ara = $('[data-oz-ara]'), bos = $('[data-oz-bos]');
  if (ara) ara.addEventListener('input', function(){ var q = sade(ara.value.trim()), n = 0; $$('.act-row', L).forEach(function(r){ r.hidden = q && r.getAttribute('data-ara').indexOf(q) < 0; if (!r.hidden) n++; }); if (bos) bos.hidden = n > 0; });

  /* ---------- önizleme formu: reklam.js değerleri buradan okur ---------- */
  var F = $('#ozForm');
  function formYaz(x, k){
    var t = V.tanim[k.kod] || {}, bicim = t.bicim || 'native_strip', d = { tur: bicim, marka: x.firma, gorsel: k.gorsel, 'gorsel-turu': k.gorsel ? (k.gt || 'sahne') : 'urun', 'birincil-renk': k.renk, 'ust-satir': k.ust, baslik: k.baslik || x.firma, metin: k.metin, teklif: k.teklif, toplam: k.toplam, dugme: k.dugme, 'gorunum-orani': k.oran, 'sol-etiket': (k.uc || [])[0], 'sag-etiket': (k.uc || [])[1] };
    function nit(o){ return Object.keys(o).map(function(a){ return ' data-deger-' + a + '="' + esc(o[a]) + '"'; }).join(''); }
    F.innerHTML = Object.keys(d).map(function(a){ return '<input type="hidden" data-alan-id="' + a + '" value="' + esc(d[a] || '') + '">'; }).join('')
      + '<div data-alan-id="alan" data-deger="' + esc(k.kod) + '"><div class="kb-secim-liste"><button type="button" data-deger="' + esc(k.kod) + '" data-bicim="' + esc(bicim) + '" data-cizim="' + esc(t.cizim || '') + '" data-ob="' + esc(t.ob || '') + '" data-om="' + esc(t.om || '') + '"></button></div></div>'
      + (k.nokta ? '<table data-rk-noktalar data-olcek="1000"><tbody>' + k.nokta.map(function(n){ return '<tr data-satir' + nit({ x: n.x, y: n.y, baslik: n.ad, metin: n.alt }) + '></tr>'; }).join('') + '</tbody></table>' : '')
      + (k.urun ? '<table data-rk-secenekler><tbody>' + k.urun.map(function(u){ return '<tr data-satir' + nit({ metin: u.ad, fiyat: u.fiyat, rozet: u.rozet, gorsel_url: u.gorsel }) + '></tr>'; }).join('') + '</tbody></table>' : '')
      + (k.soru ? '<div data-rk-soru="' + esc(k.soru[0]) + '" data-rk-secler="' + esc(k.soru[1].join('|')) + '"></div>' : '');
    F.dispatchEvent(new Event('input', { bubbles: true })); cihazSec((t.cizim || bicim) === 'side');
  }
  /* yan alan reklamı telefonda gösterilmez: önizleme masaüstünde açılır, sonraki kreatifte telefona döner */
  var oto = false;
  function cihazSec(yan){
    var b = $('[data-rk-onizleme] [data-cihaz="' + (yan ? 'masaustu' : 'telefon') + '"]');
    if (!b) { window.addEventListener('load', function(){ if ($('[data-rk-onizleme] [data-cihaz]')) cihazSec(yan); }, { once: true }); return; }
    if (yan && !b.classList.contains('is-on')) { b.click(); oto = true; } else if (!yan && oto) { b.click(); oto = false; }
  }
  M.addEventListener('click', function(e){ if (e.isTrusted && e.target.closest('[data-cihaz]')) oto = false; });
  function kreatifAc(x, id){
    var k = x.kreatif.filter(function(y){ return y.id === id; })[0] || x.kreatif[0]; kr = k || null;
    $$('[data-oz-kreatif]').forEach(function(b){ var on = !!k && b.getAttribute('data-oz-kreatif') === k.id; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $('[data-oz-sahne]').hidden = !k; if (!k) return; formYaz(x, k);
    var t = V.tanim[k.kod] || {}, olcu = k.olcu || (t.ob ? (t.ob === t.om ? t.ob : 'Masaüstü ' + t.ob + ' · Mobil ' + t.om) : '');
    $('[data-oz-kreatif-bilgi]').innerHTML = [['Kreatif', ya(k.ad)], ['Reklam alanı', ya([k.alan, k.alan === k.kod ? '' : k.kod].filter(Boolean).join(' · '))], ['Durum', rozet(k.durum)], ['Ölçü', ya(olcu)], ['Başlık', ya(k.baslik)], ['Metin', ya(k.metin)], ['Düğme', ya(k.dugme)], ['Hedef adres', k.hedef ? '<span class="oz-adres">' + esc(k.hedef) + '</span>' : '—']].map(function(r){ return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
    $('[data-oz-gorselsiz]').hidden = !!(k.gorsel || k.urun); $('[data-oz-kreatif-duzenle]').setAttribute('href', k.href);
  }

  /* ---------- kampanya ---------- */
  function bolum(tur){ $$('[data-oz-tur]').forEach(function(e){ e.hidden = e.getAttribute('data-oz-tur') !== tur; }); }
  function baslik(ad, alt, duz, don){
    $('[data-rk-baslik]').textContent = ad; $('[data-rk-alt]').textContent = alt; document.title = ad + ' · Önizleme · ' + kap;
    var d = $('[data-rk-duzenle]'); d.hidden = !duz; if (duz) d.setAttribute('href', duz); $('[data-rk-kapat]').setAttribute('href', don);
  }
  function ac(x, kid){
    sec = x; bolum('kampanya'); baslik(x.ad, [x.kod, x.firma].filter(Boolean).join(' · '), x.duzenle, V.liste);
    $('[data-oz-durum]').innerHTML = x.durum ? rozet(x.durum) : '';
    $('[data-oz-kunye]').innerHTML = x.kunye.map(function(r){ return '<dt>' + esc(r[0]) + '</dt><dd>' + ya(r[1]) + '</dd>'; }).join('');
    $('[data-oz-alanlar]').innerHTML = x.alan.map(function(a){ return '<tr><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name">' + esc(a.ad) + '</div><div class="rcp-by">' + esc([a.kod, a.olcu].filter(Boolean).join(' · ')) + '</div></div></div></td><td class="m-alt">' + ya(a.konum) + '</td><td class="m-alt"><span class="kb-tarih">' + ya(a.donem) + '</span></td><td class="m-durum">' + rozet(a.durum) + '</td></tr>'; }).join('');
    $('[data-oz-alan-tablo]').hidden = !x.alan.length; $('[data-oz-alan-yok]').hidden = !!x.alan.length;
    var n = $('[data-oz-alan-not]'); n.hidden = !(x.alanSayi > x.alan.length && x.alan.length); n.firstChild.textContent = x.alanSayi + ' rezervasyondan ' + x.alan.length + ' tanesi listeleniyor. ';
    $('[data-oz-kreatifler]').innerHTML = x.kreatif.map(function(k){ return '<button type="button" data-oz-kreatif="' + esc(k.id) + '" title="' + esc(k.ad) + '"><b>' + esc(k.kod) + '</b><span>' + esc(k.alan === k.kod ? k.ad : k.alan) + '</span></button>'; }).join('');
    $('[data-oz-kreatifler]').hidden = x.kreatif.length < 2;
    var kn = $('[data-oz-kreatif-not]'); kn.hidden = !(x.kreatifSayi > x.kreatif.length && x.kreatif.length); kn.firstChild.textContent = x.kreatifSayi + ' kreatiften ' + x.kreatif.length + ' tanesi listeleniyor. ';
    $('[data-oz-kreatif-yok]').hidden = !!x.kreatif.length; $('[data-oz-kreatif-yok] p').textContent = x.kreatifSayi ? 'Kampanyada ' + x.kreatifSayi + ' kreatif var; Kreatifler ekranında açılır.' : 'Kreatif eklenince önizlemesi burada görünür.';
    kreatifAc(x, kid);
    $$('.act-row', L).forEach(function(r){ var on = r.getAttribute('data-oz-kampanya') === x.id; r.classList.toggle('is-secili', on); if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current'); });
  }
  function alanAc(a){
    sec = null; bolum('alan'); baslik(a.ad, a.kod, '../site/reklam-alani.html?id=' + encodeURIComponent(a.kod), '../site/reklam-alanlar.html');
    $$('[data-oz-tur="alan"] [data-oz]').forEach(function(e){ var v = a[e.getAttribute('data-oz')]; e.textContent = v || v === 0 ? v : '—'; });
    var r = $('[data-oz-alan-durum]'); if (r) { r.textContent = a.durumAd; r.className = 'pstat ' + (a.satista ? 'ok' : 'off'); }
    $$('.act-row', L).forEach(function(x){ x.classList.remove('is-secili'); x.removeAttribute('aria-current'); });
  }
  function gorunur(r){ if (r && L.scrollHeight > L.clientHeight) L.scrollTop += r.getBoundingClientRect().top - L.getBoundingClientRect().top - (L.clientHeight - r.offsetHeight) / 2; }
  function adresten(){
    var p = new URLSearchParams(location.search), al = p.get('alan'), a = al && A.filter(function(o){ return String(o.id) === al || o.kod === al; })[0], id = p.get('id') || p.get('kampanya'), x = bul(id), yok = $('[data-oz-bulunamadi]');
    if (yok) yok.hidden = !id || !!x; if (a) return alanAc(a); ac(x || K[0], p.get('kreatif')); gorunur($('.act-row.is-secili', L));
  }
  function yaz(u){ try { history.pushState(null, '', u); } catch (e) { location.href = u; return false; } return true; }

  L.addEventListener('click', function(e){
    var r = e.target.closest('[data-oz-kampanya]'); if (!r || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); var x = bul(r.getAttribute('data-oz-kampanya'));
    if (x !== sec && yaz(url(x.id))) { var y = $('[data-oz-bulunamadi]'); if (y) y.hidden = true; ac(x); }
    if (M.getBoundingClientRect().top < 0) window.scrollTo(0, 0); var d = $('[data-oz-duyuru]'); if (d) d.textContent = x.ad + ' gösteriliyor';
  });
  M.addEventListener('click', function(e){ var b = e.target.closest('[data-oz-kreatif]'); if (!b || !sec || (kr && b.getAttribute('data-oz-kreatif') === kr.id)) return; if (yaz(url(sec.id, b.getAttribute('data-oz-kreatif')))) kreatifAc(sec, b.getAttribute('data-oz-kreatif')); });
  window.addEventListener('popstate', adresten); adresten();
})();
