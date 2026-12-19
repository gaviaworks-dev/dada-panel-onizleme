/* Doğru kayıt (54g): ?id= ile açılan düzenleme sayfasını listedeki kaydın bilgileriyle doldurur. v3.js yükler.
   Sayfadaki örnek kayıt zaten istenen kayıtsa hiçbir şeye dokunmaz. Bilinmeyen alan örnek değerini korur; yalnız başka kaydın adını taşıyan değer temizlenir. */
(function(){
  'use strict';
  var D = window.KB_KAYITLAR, id = new URLSearchParams(location.search).get('id'); if (!D || !id) return;
  /* sayfa kendi tam kayıtlarını taşıyorsa listedeki kısaltılmış bilgi üstüne yazılmaz */
  var TAM = document.getElementById('dpKayitlar'); if (TAM) try { if (Object.prototype.hasOwnProperty.call(JSON.parse(TAM.textContent), id)) return; } catch (e) {}
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function k(x){ return tz(x).toLocaleLowerCase('tr').replace(/\s*\*$/, ''); }
  function slug(x){ return k(x).replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(x){ return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var R = D.r[id], M = document.querySelector('main') || document;
  function kreatifler(){ /* reklam alanı: o alanda yayındaki kreatifler */
    var L = D.kr && D.kr[id]; if (!L) return;
    $$('[data-alan-kreatifler]').forEach(function(K){ var h = K.getAttribute('data-alan-kreatifler');
      K.innerHTML = L.length ? L.map(function(x){ return '<a class="act-row" href="' + h + encodeURIComponent(x[0]) + '"><span class="act-ico"><i class="fa-solid fa-image" aria-hidden="true"></i></span><span class="act-info"><b>' + esc(x[1]) + '</b><span>' + esc([x[2], x[3].split(' · ').pop()].filter(Boolean).join(' · ')) + '</span></span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></a>'; }).join('') : '<p class="fhint">Bu alanda kreatif yok.</p>'; });
    $$('[data-alan-kampanyalar]').forEach(function(K){ var h = K.getAttribute('data-alan-kampanyalar'), P = D.kp && D.kp[id] || [];
      K.innerHTML = P.length ? P.map(function(x){ return '<a class="act-row" href="' + h + encodeURIComponent(x[0]) + '"><span class="act-ico"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i></span><span class="act-info"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></span><span class="act-tag"><span class="pstat">' + esc(x[3]) + '</span></span></a>'; }).join('') : '<p class="fhint">Kampanya listesinde bu alan görünmüyor.</p>'; });
    $$('[data-alan-nokta-bag]').forEach(function(K){ var h = K.getAttribute('data-alan-nokta-bag'), N = D.nk && D.nk[id] || [], s = K.closest('section'); if (s) s.hidden = !N.length;
      K.innerHTML = N.map(function(x){ return '<a class="act-row" href="' + h + encodeURIComponent(x[0]) + '"><span class="act-ico"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></span><span class="act-info"><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></a>'; }).join(''); });
    $$('[data-alan-kreatif-say]').forEach(function(x){ x.textContent = L.length; });
  }
  kreatifler(); if (!R || id === D.b) return;
  var F = $$('[data-form]', M), T = R.t.map(k), ara = ' ' + k(R.s) + ' ', dolu = [];
  if (window.kbKilitle) window.kbKilitle(true);
  function etiket(el){ var r = el.closest('.frow, .sc-field, .toggle-row'), l = r && r.querySelector('label:not(.toggle), .flabel'); return l ? k(l.textContent) : ''; }
  function gizli(el){ return el.closest('template, .pnl-menu, [data-liste], .kb-blok, .kb-dil'); }
  function yaz(el, v){ el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); if (el.matches('[data-para], [data-tam]')) el.dispatchEvent(new Event('blur')); dolu.push(el); }
  function sec(sc, b){ sc.setAttribute('data-deger', b ? b.getAttribute('data-deger') : ''); sc.classList.toggle('is-dolu', !!b); $$('.is-sec', sc).forEach(function(x){ x.classList.remove('is-sec'); }); if (b) b.classList.add('is-sec');
    var l = sc.querySelector('.ks-deger'); if (l) l.textContent = b ? b.getAttribute('data-ad') || tz(b.textContent) : sc.getAttribute('data-bos') || 'Seçin'; dolu.push(sc); sc.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: sc.getAttribute('data-deger') } })); }
  /* paket alımı ve fatura: listede ilk sütun üyedir; numara ve paket başlığın altında, üye künyede yazar */
  var SATIS = R.k['Fatura no'] || R.k.Paket && (R.k['Ücret'] || R.k['İşlem no']);
  /* 1 · ad ve başlık */
  var adEl = M.querySelector('[data-kayit-adi]'); if (adEl) yaz(adEl, R.a);
  $$('.ph-sub').slice(0, 1).forEach(function(x){ x.textContent = [R.a, R.b].concat(SATIS ? [R.k['Fatura no'], R.k['İşlem no'], R.k.Paket] : []).filter(Boolean).join(' · '); });
  $$('[data-kayit-alt]', M).forEach(function(x){ if (R.b) yaz(x, R.b); });
  if (R.o) { /* ölçü: listedeki ölçü yazısından; oran ya da piksel yazmıyorsa sayı alanları boş kalır */
    var al = function(x){ return M.querySelector('[data-alan-id="' + x + '"]'); }, px = /(\d{2,4})×(\d{2,4})(?!\s*\/)/.exec(R.o), or_ = /(\d{1,2}):(\d{1,2})/.exec(R.o), BOY = { '4:5': [960, 1200], '16:9': [1600, 900], '4:3': [1200, 900] }, kom = /^Komşu kart/.test(R.o), b2 = px ? [px[1], px[2]] : or_ ? BOY[or_[0]] : kom ? BOY['4:3'] : null;
    [['olcu-masaustu-mobil', R.o], ['gorsel-orani', or_ ? or_[0] : kom ? '4:3 kart görseli' : ''], ['genislik', b2 ? b2[0] : ''], ['yukseklik', b2 ? b2[1] : '']].forEach(function(x){ var e = al(x[0]); if (e) yaz(e, x[1]); });
  }
  var ILLER = $$('input[data-il]', M).map(function(e){ return [e, k(e.value)]; });
  /* 2 · sütun adı alan adıyla aynıysa */
  var kol = {}; Object.keys(R.k).forEach(function(x){ kol[k(x)] = R.k[x]; });
  function bul(sc, ad){ ad = k(ad); return $$('.kb-secim-liste [data-deger]', sc).filter(function(b){ return k(b.getAttribute('data-ad') || b.textContent) === ad; })[0]; }
  $$('input.finput, textarea.ftext', M).forEach(function(el){
    if (dolu.indexOf(el) > -1 || gizli(el) || /checkbox|radio|file/.test(el.type)) return; var e = etiket(el), v = kol[e]; if (v == null) return;
    if (el.hasAttribute('data-renk') || el.type === 'email' || el.type === 'url') return; if (el.type === 'number' || el.matches('[data-para], [data-tam]')) { v = v.replace(/[^\d,]/g, '').replace(',', '.'); if (!v) return; }
    yaz(el, v);
  });
  /* il kayıttan gelip değiştiyse ve kayıtta ilçe yoksa örnek kaydın ilçesi kalmaz (İzmir / Kadıköy olmasın) */
  ILLER.forEach(function(x){
    if (k(x[0].value) === x[1]) return;
    $$('input[data-ilce="' + x[0].getAttribute('data-il') + '"]', M).forEach(function(i){ if (dolu.indexOf(i) < 0 && i.value && x[0].closest('[data-form]') === i.closest('[data-form]')) yaz(i, ''); });
  });
  /* 3 · seçim kutuları: sütun, yoksa satırdaki tek eşleşen seçenek */
  $$('.kb-secim[data-deger]', M).forEach(function(sc){
    if (sc.closest('template, [data-liste], .kb-blok, .kb-tel, .kb-liste-ust') || sc.previousElementSibling && sc.previousElementSibling.matches('.kb-il-deger')) return;
    var v = kol[etiket(sc)], b = v && bul(sc, v); if (b) { sec(sc, b); return; }
    var O = $$('.kb-secim-liste [data-deger]', sc).filter(function(x){ return T.indexOf(k(x.getAttribute('data-ad') || x.textContent)) > -1; }); if (O.length === 1) sec(sc, O[0]);
  });
  $$('.side-card .kb-secim[data-alan-id="durum"]', M).forEach(function(sc){ var h = k(R.k.Durum || ''), es = { 'yayında': 'aktif', 'aktif': 'yayında', 'etkin': 'aktif', 'pasif': 'pasif' }; var b = bul(sc, h) || (es[h] && bul(sc, es[h])); if (b && dolu.indexOf(sc) < 0) sec(sc, b); });
  /* 4 · kod, renk ve kimlik */
  var renk = (R.s.match(/#[0-9a-f]{6}\b/i) || [])[0]; if (renk) $$('input[data-renk]', M).slice(0, 1).forEach(function(x){ yaz(x, renk); });
  /* 5 · başka kaydın adını taşıyan değerler: adla değiştir, kalan iz varsa boşalt */
  var eskiAd = D.a || (D.r[D.b] || {}).a || '', eA = k(eskiAd), eS = slug(eskiAd), yS = slug(R.a);
  function iz(v){ var x = k(v), y = ' ' + slug(v) + ' '; return D.w.some(function(w){ return x.indexOf(w) > -1 || y.indexOf(slug(w)) > -1; }); }
  function cevir(v){
    var x = v; if (D.b && x === D.b) return id; if (D.b && x === D.b.toUpperCase()) return id.toUpperCase();
    if (eA.length > 2) { var n = x.toLocaleLowerCase('tr').indexOf(eA); if (n > -1) x = x.slice(0, n) + R.a + x.slice(n + eA.length); }
    if (eS.length > 2 && x.indexOf(eS) > -1) x = x.split(eS).join(yS); if (D.b && D.b.length > 2 && x.indexOf(D.b) > -1) x = x.split(D.b).join(id);
    return iz(x) && !iz(R.a) ? '' : x;
  }
  $$('input.finput, textarea.ftext', M).forEach(function(el){ if (dolu.indexOf(el) > -1 || gizli(el) || !el.value || /checkbox|radio|file/.test(el.type)) return; var y = cevir(el.value); if (y !== el.value) yaz(el, y); });
  /* bölüm bloklarındaki başlıklar: yalnız kayıt adı değişir, metin boşaltılmaz */
  if (eA.length > 2) $$('.kb-blok input.finput, .kb-blok textarea.ftext', M).forEach(function(el){ if (el.closest('template') || !el.value) return; var n = el.value.toLocaleLowerCase('tr').indexOf(eA); if (n > -1) yaz(el, el.value.slice(0, n) + R.a + el.value.slice(n + eA.length)); });
  $$('.ke-alan', M).forEach(function(el){ if (gizli(el)) return; var t = tz(el.textContent); if (!t) return; var y = cevir(t); if (y !== t && window.kbEditorYaz) window.kbEditorYaz(el, y ? '<p>' + esc(y) + '</p>' : '<p></p>'); });
  /* 6 · salt okunur özetlerde başka kaydın satırları görünmez; ada bağlı bağlantılar yeni kayda gider */
  if (SATIS) $$('.kb-degerler > div', M).forEach(function(x){ var t = x.querySelector('dt'), d = x.querySelector('dd'); if (t && d && k(t.textContent) === 'üye') d.textContent = [R.a].concat(String(R.b || '').split(' · ').filter(function(y){ return y.indexOf('@') > 0; })).join(' · '); });
  $$('.kb-degerler > div, .act-list:not([data-alan-kreatifler]) > .act-row', M).forEach(function(x){ if (iz(x.textContent) && !iz(R.a)) x.hidden = true; });
  if (D.b) $$('main a[href*="id=' + D.b + '"], .ph-actions a[href*="=' + D.b + '"]').forEach(function(a){ a.setAttribute('href', a.getAttribute('href').replace('=' + D.b, '=' + encodeURIComponent(id))); });
  /* 7 · görsel: listede küçük görsel varsa o, yoksa örnek görsel yalnız başka kaydın adını taşıyorsa kalkar */
  $$('[data-ft-gorsel]', M).filter(function(x){ return !gizli(x); }).forEach(function(x, n){ if (n === 0 && R.g && x._kbKoy) x._kbKoy({ ad: R.a, bilgi: 'kayıtlı görsel', url: R.g }); else if (x._kbKoy && x.getAttribute('data-ornek') && iz(x.getAttribute('data-ornek'))) x._kbKoy(null); });
  document.title = document.title.replace(eskiAd || '\u0000', R.a);
  setTimeout(function(){ if (window.kbKilitle) window.kbKilitle(false); document.documentElement.setAttribute('data-kayit-dolu', id); }, 60);
})();
