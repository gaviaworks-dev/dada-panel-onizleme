/* Program formu (madde 83 ve 85): egzersiz satırı, özetler ve kayıt biçimi. Fit Admin ile antrenör panelinde aynı dosya kullanılır.
   Kayıt biçimi: { alan: { <data-alan-id>: değer }, gunler: [ … ] } · ayrıntısı docs/v3/durum-rapor.md.
   programForm.doldur(form, kayit)  kaydı forma yazar; kabuk.js'ten ÖNCE çağrılır (form "kaydedilmedi" olmaz)
   programForm.gunleriYaz(gunler)   yalnız haftalık planı yazar; bilesen.js ve v3.js'ten önce çağrılır
   programForm.oku(form)            formdan { alan, gunler } okur
   programForm.ayristir(metin)      "3 × 8-12", "3x30 sn", "30 dk", "12/12", "AMRAP" gibi eski yazımı böler; anlaşılmayan metin not'a gider
   Bu dosya <main>'den sonra, kabuk.js'ten önce yüklenir. */
(function () {
  'use strict';
  /* süre hesabının tek varsayımı burada: bir tekrar kaç saniye */
  var TEKRAR_SN = 3;
  /* programın en uzun süresi; sitede de aynı sınır var */
  var EN_HAFTA = 52;
  var D = document, YENI = new URLSearchParams(location.search).get('yeni') === '1', SAY = 0;
  function $$(s, k) { return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function tz(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function sayi(v) { v = tz(v).replace(',', '.'); if (!v) return null; v = +v; return isFinite(v) && v >= 0 ? v : null; }
  function tr(n) { return Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 1, useGrouping: false }); }
  function sn(x) { return x ? x.deger * (x.birim === 'dk' ? 60 : 1) : 0; }
  var TARAF = { 'her-bacak': 'her bacak', 'her-kol': 'her kol', 'her-taraf': 'her taraf' };

  /* ---------- eski yazım ---------- */
  function birim(b) { return /^(dk|dakika|min)/i.test(b) ? 'dk' : 'sn'; }
  function sureOku(m) { var x = tz(m).match(/^(\d+(?:[.,]\d+)?)\s*(sn|saniye|dk|dakika|sec|min)\.?$/i); return x ? { deger: sayi(x[1]), birim: birim(x[2]) } : null; }
  function tarafOku(m) { m = tz(m).toLocaleLowerCase('tr').replace(/[().]/g, ''); return /^her (bacak|bacağa|bacak için)$/.test(m) ? 'her-bacak' : /^her kol( için)?$/.test(m) ? 'her-kol' : /^her (taraf|yan|iki taraf)( için)?$/.test(m) ? 'her-taraf' : null; }
  function ayristir(metin, dinlenme, not) {
    var r = { set: null, 'hedef-turu': 'tekrar', tekrar: null, sure: null, dinlenme: null, taraf: null, not: tz(not) }, m = tz(metin), k = m, x, t;
    function notaEkle(s) { r.not = r.not ? r.not + ' · ' + s : s; }
    if ((t = tarafOku(r.not))) { r.taraf = t; r.not = ''; }
    if ((x = k.match(/^(\d+)\s*(?:set)?\s*[×xX*]\s*(.+)$/))) { r.set = +x[1]; k = tz(x[2]); }
    else if ((x = k.match(/^(\d+)\s*set$/i))) { r.set = +x[1]; k = ''; }
    if ((x = k.match(/^(.*?)\s*\(?(her (?:bacak|kol|taraf|yan))(?: için)?\)?$/i)) && (t = tarafOku(x[2]))) { r.taraf = r.taraf || t; k = tz(x[1]); }
    k = k.replace(/\s*tekrar$/i, '');
    if (k) {
      if ((t = sureOku(k))) { r['hedef-turu'] = 'sure'; r.sure = t; if (r.set == null) r.set = 1; }
      else if ((x = k.match(/^(\d+)\s*[-–—]\s*(\d+)$/))) r.tekrar = { enaz: Math.min(+x[1], +x[2]), encok: Math.max(+x[1], +x[2]) };
      else if ((x = k.match(/^(\d+)\s*\/\s*(\d+)$/)) && x[1] === x[2]) { r.tekrar = { enaz: +x[1], encok: +x[1] }; r.taraf = r.taraf || 'her-taraf'; }
      else if (/^\d+$/.test(k)) r.tekrar = { enaz: +k, encok: +k };
      else notaEkle(k);
    }
    m = tz(dinlenme);
    if (m) { if (/^\d+$/.test(m)) r.dinlenme = { deger: +m, birim: 'sn' }; else if ((t = sureOku(m))) r.dinlenme = t; else notaEkle('Dinlenme: ' + m); }
    return r;
  }
  /* kayıttaki egzersiz: yeni biçim olduğu gibi; eski düz yazım ("tekrar":"8-12","birim":"sn") bölünür */
  function duzelt(e) {
    if (typeof e.tekrar !== 'string' && typeof e.tekrar !== 'number' && typeof e.dinlenme !== 'string' && typeof e.dinlenme !== 'number') return e;
    var b = e['tekrar-birimi'] || e.birim, m = tz(e.tekrar), y = ayristir((e.set ? e.set + ' × ' : '') + m + (b && b !== 'tekrar' && /\d$/.test(m) ? ' ' + b : ''), e.dinlenme, e.not);
    return Object.assign({}, e, y, { set: e.set || y.set, taraf: e.taraf || y.taraf });
  }

  /* ---------- özet ve süre ---------- */
  function hedefYazi(e) {
    if (e['hedef-turu'] === 'sure') return e.sure ? tr(e.sure.deger) + ' ' + e.sure.birim : '';
    var t = e.tekrar; return t ? (t.enaz === t.encok ? t.enaz : t.enaz + '–' + t.encok) + ' tekrar' : '';
  }
  function ozet(e, vars) {
    var h = hedefYazi(e), p = [], d = e.dinlenme;
    p.push(e.set && h ? e.set + ' set × ' + h : e.set ? e.set + ' set' : h);
    if (e.taraf) p.push(TARAF[e.taraf]);
    if (d) p.push(d.deger ? tr(d.deger) + ' ' + d.birim + ' dinlenme' : 'dinlenme yok'); else if (vars && e.set > 1) p.push(vars + ' sn dinlenme (programdan)');
    return p.filter(Boolean).join(' · ');
  }
  function sureSn(e, vars) {
    var is = e['hedef-turu'] === 'sure' ? sn(e.sure) : e.tekrar ? (e.tekrar.enaz + e.tekrar.encok) / 2 * TEKRAR_SN : 0;
    return (e.set || 0) * (is * (e.taraf ? 2 : 1) + (e.dinlenme ? sn(e.dinlenme) : e.set > 1 ? vars || 0 : 0));
  }

  /* ---------- alan okuma ve yazma ---------- */
  function al(B, id) { return $$('[data-alan-id="' + id + '"]', B).filter(function (x) { return x.closest('.kb-blok') === B; })[0]; }
  function deg(B, id) { var x = al(B, id); return x ? x.matches('input,textarea') ? x.value : x.getAttribute('data-deger') || '' : ''; }
  function secimYaz(s, v, ad) {
    v = v == null ? '' : String(v); var m = s.querySelector('.kb-secim-btn').getAttribute('data-acilir'), L = s.querySelector('.kb-secim-liste') || (D.getElementById(m) || D).querySelector('.kb-secim-liste'), b = L ? $$('button[data-deger]', L) : [], o = b.filter(function (x) { return (x.getAttribute('data-deger') || '') === v; })[0];
    if (!o && v && L) { o = D.createElement('button'); o.type = 'button'; o.setAttribute('data-deger', v); o.setAttribute('data-ad', ad || v); o.textContent = ad || v; L.appendChild(o); b.push(o); }
    b.forEach(function (x) { x.classList.toggle('is-sec', x === o); });
    s.setAttribute('data-deger', v); s.classList.toggle('is-dolu', !!v); s.querySelector('.ks-deger').textContent = v ? o ? o.getAttribute('data-ad') || tz(o.textContent) : ad || v : s.getAttribute('data-bos') || 'Seçin';
  }
  function turYaz(x, v) { x.setAttribute('data-deger', v); $$('[data-v]', x).forEach(function (b) { var on = b.getAttribute('data-v') === v; b.setAttribute('aria-checked', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; b.classList.toggle('is-on', on); }); turGoster(x.closest('.kb-blok')); }
  function turGoster(B) { var t = deg(B, 'hedef-turu'); $$('[data-eg-tur]', B).forEach(function (f) { f.hidden = f.getAttribute('data-eg-tur') !== t; }); }
  /* kayıttan gelen zengin metin: yalnız bilinen biçim etiketleri kalır */
  var IZIN = /^(P|BR|STRONG|B|EM|I|U|S|H2|H3|H4|UL|OL|LI|BLOCKQUOTE|A)$/;
  function temizHtml(v) {
    v = String(v || ''); if (!v) return ''; if (v.indexOf('<') < 0) { var p = D.createElement('p'); p.textContent = v; return p.outerHTML; }
    var d = new DOMParser().parseFromString(v, 'text/html').body;
    (function gez(k) { Array.prototype.slice.call(k.childNodes).forEach(function (n) {
      if (n.nodeType === 3) return; if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(n.nodeName)) { n.remove(); return; }
      gez(n); var h = n.nodeName === 'A' ? n.getAttribute('href') || '' : ''; Array.prototype.slice.call(n.attributes).forEach(function (a) { n.removeAttribute(a.name); });
      if (n.nodeName === 'A' && /^(https?:|mailto:)/i.test(h)) n.setAttribute('href', h); else if (n.nodeName === 'A' || !IZIN.test(n.nodeName)) { while (n.firstChild) k.insertBefore(n.firstChild, n); n.remove(); }
    }); })(d);
    return d.innerHTML;
  }
  function yaz(x, v) {
    if (x.matches('input[type=checkbox]')) { x.checked = !!v; x.toggleAttribute('checked', !!v); }
    else if (x.matches('textarea')) { x.value = v == null ? '' : v; x.textContent = x.value; }
    else if (x.matches('input')) { x.value = v == null ? '' : v; x.setAttribute('value', x.value); }
    else if (x.matches('[role=radiogroup]')) $$('input[type=radio]', x).forEach(function (r) { r.checked = r.value === String(v); r.toggleAttribute('checked', r.checked); });
    else if (x.matches('.kb-secim')) secimYaz(x, v);
    else if (x.matches('.kb-editor')) x.querySelector('.ke-alan').innerHTML = temizHtml(v);
    else if (x.matches('[data-bagla]')) x.setAttribute('data-deger', [].concat(v || []).join('|'));
    else if (x.matches('[data-bloklar]')) { bosalt(x); [].concat(v || []).forEach(function (t) { yaz(yeniBlok(x).querySelector('textarea,input'), t); }); }
    else if (x.matches('[data-video]')) { if (v && v.ad) { x.setAttribute('data-ilk', v.ad); x.setAttribute('data-ilk-alt', v.alt || ''); } else x.removeAttribute('data-ilk'); }
    else x.setAttribute('data-deger', v == null ? '' : v);
  }
  function okuAlan(x) {
    if (x.matches('input[type=checkbox]')) return x.checked;
    if (x.matches('input[type=number]')) return sayi(x.value);
    if (x.matches('input,textarea')) return x.value.trim();
    if (x.matches('[role=radiogroup]')) { var r = x.querySelector('input:checked'); return r ? r.value : ''; }
    if (x.matches('.kb-editor')) { var e = x.querySelector('.ke-alan'); return e._kbEditor ? e._kbEditor.isEmpty ? '' : e._kbEditor.getHTML() : e.textContent.trim() ? e.innerHTML : ''; }
    if (x.matches('[data-bagla]')) return x.kbDeger ? x.kbDeger() : (x.getAttribute('data-deger') || '').split('|').filter(Boolean);
    if (x.matches('[data-bloklar]')) return $$(':scope > .kbl-liste > .kb-blok', x).map(function (b) { return tz(b.querySelector('textarea,input').value); }).filter(Boolean);
    if (x.matches('[data-video]')) { var v = x.kbVideo; return v && v.tur !== 'dosya' ? { ad: v.ad, alt: v.alt, url: v.url || '' } : null; }
    return x.getAttribute('data-deger') || '';
  }
  /* kayda girmeyenler: dosyalar ve DadaFit'in belirlediği alanlar ([data-salt]) */
  function atla(x) { return x.closest('#blGun,template') || x.matches('[data-ft-gorsel],.kb-dosya,[data-salt],[data-alan-id="kapak-aciklamasi"],[data-alan-id="haftalik-evreler"]'); }

  /* ---------- gün ve egzersiz ---------- */
  function liste(K) { return K.querySelector(':scope > .kbl-liste'); }
  function bosalt(K) { liste(K).textContent = ''; var b = K.querySelector(':scope > .kbl-bos'); if (b) b.hidden = false; }
  function kimlik(B) { var y = {}, n = ++SAY; $$('[id]', B).forEach(function (e) { y[e.id] = e.id + '-k' + n; e.id = y[e.id]; }); $$('[for],[data-acilir],[data-blok-ekle]', B).forEach(function (e) { ['for', 'data-acilir'].forEach(function (a) { var v = e.getAttribute(a); if (v && y[v]) e.setAttribute(a, y[v]); }); var h = e.getAttribute('data-blok-ekle'); if (h && y[h.slice(1)]) e.setAttribute('data-blok-ekle', '#' + y[h.slice(1)]); }); }
  function yeniBlok(K) { var B = K.querySelector(':scope > template[data-blok-sablon]').content.firstElementChild.cloneNode(true); kimlik(B); liste(K).appendChild(B); var b = K.querySelector(':scope > .kbl-bos'); if (b) b.hidden = true; return B; }
  function egOku(B) {
    var s = al(B, 'egzersiz'), tur = deg(B, 'hedef-turu') || 'tekrar', az = sayi(deg(B, 'tekrar-enaz')), cok = sayi(deg(B, 'tekrar-encok')), su = sayi(deg(B, 'sure-deger')), di = sayi(deg(B, 'dinlenme-deger'));
    if (az == null) az = cok; if (cok == null) cok = az;
    return { slug: s.getAttribute('data-deger') || '', ad: s.getAttribute('data-deger') ? tz(s.querySelector('.ks-deger').textContent) : '', bolum: deg(B, 'bolum'), set: sayi(deg(B, 'set')), 'hedef-turu': tur,
      tekrar: tur === 'tekrar' && az != null ? { enaz: Math.min(az, cok), encok: Math.max(az, cok) } : null, sure: tur === 'sure' && su ? { deger: su, birim: deg(B, 'sure-birim') || 'sn' } : null,
      dinlenme: di != null ? { deger: di, birim: deg(B, 'dinlenme-birim') || 'sn' } : null, taraf: deg(B, 'taraf') || null, not: deg(B, 'not').trim() };
  }
  function egYaz(B, e) {
    e = duzelt(e); secimYaz(al(B, 'egzersiz'), e.slug || (e.ad ? 'ad:' + e.ad : ''), e.ad); secimYaz(al(B, 'bolum'), e.bolum); secimYaz(al(B, 'taraf'), e.taraf); yaz(al(B, 'set'), e.set);
    var t = e.tekrar; yaz(al(B, 'tekrar-enaz'), t && t.enaz); yaz(al(B, 'tekrar-encok'), t && t.encok !== t.enaz ? t.encok : null);
    yaz(al(B, 'sure-deger'), e.sure && e.sure.deger); secimYaz(al(B, 'sure-birim'), e.sure ? e.sure.birim : 'sn'); yaz(al(B, 'dinlenme-deger'), e.dinlenme && e.dinlenme.deger); secimYaz(al(B, 'dinlenme-birim'), e.dinlenme ? e.dinlenme.birim : 'sn');
    yaz(al(B, 'not'), e.not); turYaz(al(B, 'hedef-turu'), e['hedef-turu'] === 'sure' ? 'sure' : 'tekrar');
  }
  function egKutu(G) { return G.querySelector('[data-blok-ad="Egzersiz"]'); }
  var GUN = ['gun-basligi', 'gun', 'gun-tipi', 'hafta', 'calisan-bolge', 'tahmini-sure-dk', 'gun-aciklamasi'];
  function gunOku(G) {
    var r = {}; GUN.forEach(function (k) { var v = deg(G, k); r[k] = /^(gun|hafta|tahmini-sure-dk)$/.test(k) ? sayi(v) : tz(v); }); r['gun-tipi'] = r['gun-tipi'] || 'antrenman';
    r.egzersizler = r['gun-tipi'] === 'dinlenme' ? [] : $$(':scope > .kbl-liste > .kb-blok', egKutu(G)).map(egOku).filter(function (e) { return e.slug; }).map(function (e) { if (e.slug.indexOf('ad:') === 0) e.slug = ''; return e; }); return r;
  }
  function gunYaz(G, r) {
    GUN.forEach(function (k) { var x = al(G, k), v = r[k]; if (x.matches('.kb-secim')) secimYaz(x, k === 'gun-tipi' ? v || 'antrenman' : v, k === 'hafta' && v ? v + '. hafta' : ''); else yaz(x, v); });
    var K = egKutu(G); bosalt(K); (r.egzersizler || []).forEach(function (e) { var B = yeniBlok(K); B.classList.add('is-kapali'); egYaz(B, e); });
  }
  /* hafta kopyalama (program-ek.js): günleri listenin sonuna kapalı ekler, bileşenleri hepsi için bir kez kurar */
  function gunEkle(L) { var G = D.getElementById('blGun'), Y = L.map(function (r) { var B = yeniBlok(G); B.classList.add('is-kapali'); gunYaz(B, r); return B; }); if (window.kbSecimKur) window.kbSecimKur(G); if (window.kbKur) window.kbKur(G); return Y; }
  function gunler() { return $$('#blGun > .kbl-liste > .kb-blok'); }
  function vars() { var x = D.querySelector('[data-alan-id="varsayilan-dinlenme-sn"]'); return x ? sayi(x.value) || 0 : 0; }
  function gunHesap(G) { var v = vars(), E = gunOku(G).egzersizler; return { egz: E, set: E.reduce(function (a, e) { return a + (e.set || 0); }, 0), dk: Math.ceil(E.reduce(function (a, e) { return a + sureSn(e, v); }, 0) / 60) }; }

  function tazele() {
    var v = vars();
    $$('.eg').forEach(function (B) { var o = B.querySelector('[data-eg-ozet]'), d = al(B, 'dinlenme-deger'); o.value = ozet(egOku(B), v); d.placeholder = v ? String(v) : '—'; turGoster(B); });
    gunler().forEach(function (G) {
      var h = gunHesap(G), o = G.querySelector('[data-eg-gun-ozet]'), dinlen = deg(G, 'gun-tipi') === 'dinlenme', s = al(G, 'tahmini-sure-dk'); $$('[data-eg-bolum]', G).forEach(function (x) { x.hidden = dinlen; });
      if (o) o.value = dinlen ? 'Dinlenme' : h.egz.length ? h.egz.length + ' egzersiz · ' + h.set + ' set · ~' + h.dk + ' dk' : 'Egzersiz yok'; if (s) s.placeholder = h.dk && !dinlen ? '~' + h.dk : '';
    });
  }
  var YAYIN = false; /* özet olayları yayılırken her biri için bütün plan yeniden hesaplanmaz */
  function ozetYenile() { tazele(); YAYIN = true; try { $$('#blGun [data-eg-ozet],#blGun [data-eg-gun-ozet]').forEach(function (o) { o.dispatchEvent(new CustomEvent('change', { bubbles: true })); }); } finally { YAYIN = false; } }

  function oku(F) {
    var r = { alan: {}, gunler: gunler().map(gunOku) }; $$('[data-alan-id]', F).forEach(function (x) { if (!atla(x)) r.alan[x.getAttribute('data-alan-id')] = okuAlan(x); });
    if (r.alan['sure-hafta'] > EN_HAFTA) r.alan['sure-hafta'] = EN_HAFTA; var n = r.alan['sure-hafta'], E = {}; $$('.pe-evre', F).forEach(function (e) { E[e.getAttribute('data-hafta')] = e.querySelector('.kb-secim').getAttribute('data-deger') || ''; });
    if (F.querySelector('[data-pe-hafta]')) { r.alan['haftalik-evreler'] = []; for (var i = 1; i <= (n || 0); i++) r.alan['haftalik-evreler'].push(E[i] || ''); } return r;
  }
  function doldur(F, kayit) {
    var A = kayit.alan || {}; $$('[data-alan-id]', F).forEach(function (x) { var k = x.getAttribute('data-alan-id'); if (!atla(x) && Object.prototype.hasOwnProperty.call(A, k)) yaz(x, A[k]); });
    var H = F.querySelector('[data-pe-hafta]'), T = H && H.querySelector('template[data-pe-evre]');
    if (T && Array.isArray(A['haftalik-evreler'])) { var kap = H.querySelector('.pe-hafta-evre'); $$('.pe-evre', kap).forEach(function (e) { e.remove(); }); A['haftalik-evreler'].forEach(function (v, i) { var e = T.content.firstElementChild.cloneNode(true), n = i + 1; e.setAttribute('data-hafta', n); e.querySelector('.kb-secim-menu').id = 'scEvre' + n; var b = e.querySelector('.kb-secim-btn'); b.setAttribute('data-acilir', 'scEvre' + n); b.setAttribute('aria-label', n + '. haftanın evresi'); secimYaz(e.querySelector('.kb-secim'), v, v); kap.appendChild(e); }); }
    if (Array.isArray(kayit.gunler)) gunleriYaz(kayit.gunler); else tazele();
  }
  function gunleriYaz(L) { var G = D.getElementById('blGun'); if (!G) return; bosalt(G); L.forEach(function (r) { var B = yeniBlok(G); B.classList.add('is-kapali'); gunYaz(B, r); }); tazele(); }

  /* ---------- satırın davranışı ---------- */
  function boy(t) { if (!t.offsetWidth) return; t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }
  function haber(x) { x.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  ['input', 'change', 'kb-secim', 'kb-blok', 'kb-sira', 'kb-degisti'].forEach(function (o) { D.addEventListener(o, function (e) { var t = e.target; if (YAYIN || !t.closest) return; if (t.closest('#blGun')) tazele(); else if (t.matches('[data-alan-id="varsayilan-dinlenme-sn"]') && o === 'input') ozetYenile(); if (o === 'input' && t.matches('.eg-not')) boy(t); }, true); });
  D.addEventListener('change', function (e) { /* aralık ters yazıldıysa yer değiştirir */
    if (!e.target.matches || !e.target.matches('[data-alan-id="tekrar-enaz"],[data-alan-id="tekrar-encok"]')) return; var B = e.target.closest('.eg'), a = al(B, 'tekrar-enaz'), c = al(B, 'tekrar-encok'), x = sayi(a.value), y = sayi(c.value); if (x != null && y != null && y < x) { a.value = y; c.value = x; ozetYenile(); }
  });
  D.addEventListener('keydown', function (e) { var b = e.target.closest && e.target.closest('.eg-tur [data-v]'); if (!b || !/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return; e.preventDefault(); var y = $$('[data-v]', b.parentNode).filter(function (x) { return x !== b; })[0]; y.click(); y.focus(); });
  D.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null, b = t && t.closest('.eg-tur [data-v]'), k = t && t.closest('[data-eg-kopyala]');
    if (b) { if (b.getAttribute('aria-checked') !== 'true') { turYaz(b.parentNode, b.getAttribute('data-v')); haber(b.parentNode); } return; }
    if (k) { var B = k.closest('.eg'), K = B.closest('[data-bloklar]'), r = egOku(B); K.kbEkle(); var Y = liste(K).lastElementChild; egYaz(Y, r); liste(K).insertBefore(Y, B.nextElementSibling); K.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); liste(K).dispatchEvent(new CustomEvent('kb-sira', { bubbles: true })); haber(Y.querySelector('[data-eg-ozet]')); if (window.kbBildir) window.kbBildir('Egzersiz kopyalandı: ' + r.ad); return; }
    if (t && t.closest('.kbl-bas')) setTimeout(function () { var x = t.closest('.kb-blok'); if (x) $$('.eg-not', x).forEach(boy); }, 0);
  });
  /* zorunlu alan eksikse kapalı satır ve gün açılır; çekirdek o tıklamayı durdurduğu için pencereden dinlenir */
  function hataAc() { $$('#blGun .frow.has-error').forEach(function (r) { var B = r.closest('.kb-blok'); while (B) { if (B.classList.contains('is-kapali')) { var d = B.querySelector(':scope > .kbl-bas [data-blok-katla]'); if (d) d.click(); } B = B.parentNode.closest('.kb-blok'); } }); }
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-kaydet]')) setTimeout(hataAc, 0); }, true);
  /* kütüphaneden gelen egzersiz: ilk antrenman gününe eklenir ve açık gelir */
  function egzersizEkle(slug) {
    if (!gunler().length) { var y = D.querySelector('[data-blok-ekle="#blGun"]'); if (y) y.click(); }
    var G = gunler().filter(function (g) { return deg(g, 'gun-tipi') !== 'dinlenme'; })[0]; if (!G) return ''; var kt = G.querySelector(':scope > .kbl-bas [data-blok-katla]'); if (G.classList.contains('is-kapali')) kt.click();
    var K = egKutu(G), B = $$(':scope > .kbl-liste > .kb-blok', K).filter(function (x) { return !deg(x, 'egzersiz'); })[0]; if (!B) { K.kbEkle(); B = liste(K).lastElementChild; }
    var s = al(B, 'egzersiz'), m = D.getElementById(s.querySelector('.kb-secim-btn').getAttribute('data-acilir')) || s, o = $$('button[data-deger]', m).filter(function (x) { return x.getAttribute('data-deger') === slug || (x.getAttribute('data-ad') || '').toLocaleLowerCase('tr') === String(slug).toLocaleLowerCase('tr'); })[0]; if (!o) return '';
    secimYaz(s, o.getAttribute('data-deger')); haber(s); return o.getAttribute('data-ad');
  }
  if (!YENI) tazele(); else D.addEventListener('DOMContentLoaded', function () { setTimeout(ozetYenile, 0); });
  window.programForm = { TEKRAR_SN: TEKRAR_SN, EN_HAFTA: EN_HAFTA, gunEkle: gunEkle, ayristir: ayristir, ozet: ozet, sureSn: sureSn, oku: oku, doldur: doldur, gunleriYaz: gunleriYaz, gunler: gunler, gunHesap: gunHesap, gunOku: gunOku, egzersizEkle: egzersizEkle, hataAc: hataAc, tazele: ozetYenile };
})();
