/* Takvim ortak kodu (antrenör ve diyetisyen paneli aynı dosyayı kullanır) · veri: veri/takvim.js (window.KB_TAKVIM)
   veri/takvim.js'ten hemen sonra, kayıt dolduran betikten (ornek-kayit.js, kayit-sec.js) ve çekirdekten ÖNCE bağlanır.
   1) window.kbTakvim   müsaitlik, seans ve kapalı gün verisi; kaydedilen değişiklik tarayıcıda saklanır, değişince "kb-takvim" olayı atılır.
        hafta() → {sure, bosluk, yer, gunler:[{aralik:[[bas,bit]], acik:[[bas,bit,tur]]} ×7]}   (gün 0 = Pazartesi, saat "10.00")
        dilimler(gun) → [{gun, bas, bit, tur}]   süre ve boşluk ayarından üretilen saat kutuları; tur: online | yuz | ikisi | "" (kapalı)
        tk() → takvim sayfasının (takvim.js) veri biçimi
        bosKutular(tarih) → o gün randevuya açık kalan kutular (dilimler biçiminde)
        seanslar() → [{id, tarih:"2026-12-14", bas, bit, tur, ad, tam, danisan, konu, durum}]
   2) Saat alanı        "Saat" / "Yeni saat" alanı başlangıç–bitiş olur; bitiş süreye göre dolar, çakışan ya da müsait olmayan saat uyarılır.
   3) Seans listesi     kaydedilen ve yeni eklenen seanslar listede görünür. */
(function(){
  'use strict'; var V = window.KB_TAKVIM; if (!V || window.kbTakvim) return;
  var CANLI = /\/canli-[^\/]*$/.test(location.pathname) && V.canli, K = CANLI ? V.canli : V, q = new URLSearchParams(location.search), YENI = q.get('yeni') === '1';
  var ANAHTAR = 'kb_takvim:' + ((location.pathname.match(/\/([\w-]+-v\d+)\//) || [])[1] || 'panel') + (CANLI ? ':canli' : '');
  var GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], TUR = { online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de' };
  var DURUM = { planlandi: ['Planlandı', 'info'], 'onay-bekliyor': ['Onay bekliyor', 'wait'], 'sonuc-bekliyor': ['Sonuç bekliyor', 'wait'], tamamlandi: ['Tamamlandı', 'ok'], ertelendi: ['Ertelendi', 'wait'], gelmedi: ['Gelmedi', 'warm'], 'iptal-edildi': ['İptal edildi', 'off'] };
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kopya(o){ return JSON.parse(JSON.stringify(o)); }
  function dk(s){ var m = /^(\d{1,2})[.:](\d{2})/.exec(String(s || '')); return m ? +m[1] * 60 + +m[2] : null; }
  function saat(m){ return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + m % 60).slice(-2); }
  function yaz(b, t){ return t ? saat(dk(b)) + '–' + saat(dk(t)) : saat(dk(b)); }
  function trTarih(t){ return String(t).split('-').reverse().join('.'); }
  function haftaGunu(t){ var p = String(t).split('-'); return (new Date(+p[0], +p[1] - 1, +p[2]).getDay() + 6) % 7; }

  /* ---------- 1) veri ---------- */
  var KAYIT = {}; function oku(){ try { KAYIT = JSON.parse(localStorage.getItem(ANAHTAR) || '{}') || {}; } catch (e) { KAYIT = {}; } }
  function sakla(){ try { localStorage.setItem(ANAHTAR, JSON.stringify(KAYIT)); } catch (e) {} document.dispatchEvent(new CustomEvent('kb-takvim')); }
  oku();
  function hafta(){ return kopya(KAYIT.hafta || K.hafta); }
  /* bir aralığın görüşme şekli: tamamı açıksa ortak şekil, değilse kapalı */
  function turu(acik, b, t){
    var L = acik.filter(function(x){ return x[0] < t && x[1] > b; }).sort(function(x, y){ return x[0] - y[0]; }), son = b, T = {};
    for (var i = 0; i < L.length; i++) { if (L[i][0] > son) return ''; son = Math.max(son, L[i][1]); T[L[i][2]] = 1; }
    if (!L.length || son < t) return ''; return T.online && T.yuz ? L[0][2] : T.online ? 'online' : T.yuz ? 'yuz' : 'ikisi';
  }
  /* Çalışma Şekli'nde kapatılan görüşme şekli müsait sayılmaz; saatler silinmez, yeniden açılınca geri gelir */
  function etkin(h, t){ var o = h.online !== false, y = h.yuz !== false; return t === 'ikisi' ? (o && y ? t : o ? 'online' : y ? 'yuz' : '') : t === 'online' && !o || t === 'yuz' && !y ? '' : t; }
  function uret(h, g){ /* h: hafta(), saatler dakika ya da "10.00" */
    var G = h.gunler[g], A = G.acik.map(function(x){ return [+x[0] === x[0] ? x[0] : dk(x[0]), +x[1] === x[1] ? x[1] : dk(x[1]), x[2]]; }), R = [];
    G.aralik.forEach(function(x){ var b = +x[0] === x[0] ? x[0] : dk(x[0]), t = +x[1] === x[1] ? x[1] : dk(x[1]); for (; b + h.sure <= t; b += h.sure + h.bosluk) R.push({ gun: g, b: b, t: b + h.sure, son: Math.min(t, b + h.sure + h.bosluk), tur: etkin(h, turu(A, b, b + h.sure)) }); });
    return R;
  }
  function seanslar(){
    var S = KAYIT.seans || {}, L = K.seanslar.map(function(s){ return S[s.id] ? Object.assign({}, s, S[s.id]) : Object.assign({}, s); }), var_ = {}; L.forEach(function(s){ var_[s.id] = 1; });
    Object.keys(S).forEach(function(i){ if (!var_[i]) L.push(Object.assign({}, S[i])); });
    return L.sort(function(a, b){ return a.tarih + a.bas < b.tarih + b.bas ? -1 : 1; });
  }
  function seans(id){ return seanslar().filter(function(s){ return s.id === id; })[0] || null; }
  function yerTutar(s){ return !/^(iptal|ertelendi|reddedildi)/.test(s.durum || ''); }
  /* tarih + saat denetimi: [{tur:'cakisma'|'disi'|'kapali'|'sekil', metin}] */
  function denetle(o){
    var b = dk(o.bas), t = dk(o.bit), L = [], g, A; if (!o.tarih || b == null || t == null || t <= b) return L;
    var kp = (K.kapali || []).filter(function(x){ return o.tarih >= x[0] && o.tarih <= x[1]; })[0]; if (kp) L.push({ tur: 'kapali', metin: trTarih(o.tarih) + ' kapalı gün: ' + kp[2] + '.' });
    seanslar().forEach(function(s){ if (s.id !== o.id && s.tarih === o.tarih && yerTutar(s) && dk(s.bas) < t && dk(s.bit) > b) L.push({ tur: 'cakisma', metin: 'Bu saat dolu: ' + (s.tam || s.ad) + ', ' + yaz(s.bas, s.bit) + '.' }); });
    if (!kp) {
      var h = hafta(); g = haftaGunu(o.tarih); A = h.gunler[g]; var ic = A.aralik.some(function(x){ return dk(x[0]) <= b && dk(x[1]) >= t; }), tr = ic ? etkin(h, turu(A.acik.map(function(x){ return [dk(x[0]), dk(x[1]), x[2]]; }), b, t)) : '';
      if (!tr) L.push({ tur: 'disi', metin: 'Müsaitlik dışında. ' + GUN[g] + (A.aralik.length ? ' çalışma saatleri: ' + A.aralik.map(function(x){ return yaz(x[0], x[1]); }).join(', ') + '.' : ' kapalı.') });
      else if (o.tur && tr !== 'ikisi' && tr !== o.tur) L.push({ tur: 'sekil', metin: 'Bu saat yalnız ' + (tr === 'yuz' ? 'yüz yüze' : 'online') + ' görüşmeye açık.' });
    }
    return L;
  }
  window.kbTakvim = {
    GUN: GUN, TUR: TUR, dk: dk, saat: saat, yaz: yaz, hafta: hafta, seanslar: seanslar, seans: seans, yerTutar: yerTutar, denetle: denetle, turu: turu, uret: uret, haftaGunu: haftaGunu,
    kapali: function(){ return kopya(K.kapali || []); },
    dilimler: function(g){ return uret(hafta(), g).map(function(x){ return { gun: g, bas: saat(x.b), bit: saat(x.t), tur: x.tur }; }); },
    /* takvim.js'in veri biçimi: {seans:[{id, tarih, bas, bit, ad, yer, durum}], musait:[{gun, bas, bit, tur}], kapali:[{bas, bit, ad}]} */
    tk: function(){
      var h = hafta(), M = []; h.gunler.forEach(function(G, g){ G.aralik.forEach(function(a){ G.acik.forEach(function(x){ var b = Math.max(dk(a[0]), dk(x[0])), t = Math.min(dk(a[1]), dk(x[1])), r = etkin(h, x[2]); if (b < t && r) M.push({ gun: g, bas: saat(b), bit: saat(t), tur: r }); }); }); });
      return { seans: seanslar().map(function(s){ return { id: s.id, tarih: s.tarih, bas: s.bas, bit: s.bit, ad: s.ad, yer: s.tur === 'yuz' ? 'yuz-yuze' : 'online', durum: s.durum }; }), musait: M.sort(function(a, b){ return a.gun - b.gun || dk(a.bas) - dk(b.bas); }), kapali: (K.kapali || []).map(function(x){ return { bas: x[0], bit: x[1], ad: x[2] }; }) };
    },
    /* bir günün boş saat kutuları: kapalı gün boş döner, seansın değdiği kutu satılamaz sayılır (Müsaitlik sayacıyla aynı kural) */
    bosKutular: function(tarih){
      if ((K.kapali || []).some(function(x){ return tarih >= x[0] && tarih <= x[1]; })) return []; var S = seanslar().filter(function(s){ return s.tarih === tarih && yerTutar(s); });
      return this.dilimler(haftaGunu(tarih)).filter(function(x){ return x.tur && !S.some(function(s){ return dk(s.bas) < dk(x.bit) && dk(s.bit) > dk(x.bas); }); });
    },
    etkin: etkin,
    form: function(d){ if (!d) return kopya(KAYIT.form || {}); KAYIT.form = kopya(d); },
    haftaYaz: function(h){ KAYIT.hafta = kopya(h); sakla(); },
    seansYaz: function(s){ KAYIT.seans = KAYIT.seans || {}; KAYIT.seans[s.id] = Object.assign(KAYIT.seans[s.id] || {}, kopya(s)); sakla(); }
  };
  window.addEventListener('storage', function(e){ if (e.key === ANAHTAR) { oku(); document.dispatchEvent(new CustomEvent('kb-takvim')); } });

  /* adreste numara yoksa sayfadaki örnek kaydın numarası yazılır: kendi saatiyle çakışmış sayılmaz, kaydedince aynı kayda gider */
  (function(){
    var F = $('#seansForm, #randevuForm'); if (!F || YENI || q.get('id')) return; function al(x){ return x ? (x.getAttribute('data-deger') || '') : ''; }
    var D = $('.kb-secim-btn[aria-label="Danışan"]', F), d = al(D && D.closest('.kb-secim')), g = al($('.kb-tarih-sec[data-saatsiz]', F)), b = al($('.kb-tarih-sec[data-yalniz-saat]', F)), s = K.seanslar.filter(function(x){ return x.danisan === d && x.tarih === g && x.bas === b; })[0]; if (!s) return;
    q.set('id', s.id); try { history.replaceState(history.state, '', location.pathname + '?' + q + location.hash); } catch (e) {}
  })();

  /* ---------- kaydedilmiş seans açılınca form onunla dolar: sayfadaki örnek kayda yazılır, dolduran betik değişmez ---------- */
  (function(){
    var id = q.get('id'), S = !YENI && id && (KAYIT.seans || {})[id], E = S && (document.getElementById('dpKayitlar') || $('script[data-kayitlar]')); if (!E || !$('[data-form]')) return;
    var J = {}; try { J = JSON.parse(E.textContent); } catch (e) { return; }
    var s = seans(id), fit = E.id === 'dpKayitlar', R = J[id] || {}, M = $('main'), alt = $('.pnl-page-head .ph-sub'), ilk = tz(alt && alt.textContent).split(' · ')[0], ilkK = (K.seanslar.filter(function(x){ return x.tam === ilk; })[0] || {}).danisan;
    var es = K.seanslar.filter(function(x){ return x.danisan === s.danisan && J[x.id]; })[0], ek = es && J[es.id];   /* aynı danışanın başka kaydı: paket ve ödeme bilgisi oradan */
    R.alt = s.tam + ' · ' + trTarih(s.tarih) + ' ' + yaz(s.bas, s.bit); if (!M) return;
    if (fit) { R.alan = Object.assign({}, R.alan, s.alan); R.m = [[ilk, s.tam]]; R.bag = ilkK ? [[ilkK, s.danisan]] : []; if (ek) R.dl = ek.dl; R.nokta = (DURUM[s.durum] || [''])[0]; R.gizle = s.tur === 'yuz' ? ['[data-bildir^="Görüşme odası"]'] : []; }
    else { R.a = Object.assign({}, R.a, s.alan); R.d = [[ilk, s.tam]].concat(ilkK ? [[ilkK, s.danisan]] : []); if (ek) { R.o = ek.o; R.g = R.g || ek.g; } }
    J[id] = R; E.textContent = JSON.stringify(J);
  })();

  /* ---------- 2) saat alanı: başlangıç–bitiş ---------- */
  var stil = document.createElement('style'); stil.textContent = '.sa-aralik{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px}.sa-aralik>.kb-tarih-sec{min-width:0;width:100%}.sa-aralik .kb-tarih-btn{width:100%;padding-left:10px;padding-right:10px;gap:8px}.sa-aralik>span{color:var(--muted)}.sa-aralik{container-type:inline-size}@container (max-width:200px){.sa-aralik .kb-tarih-btn>i{display:none}}.sa-uyari{grid-column:1/-1}.sa-uyari p{margin:0}.sa-uyari p+p{margin-top:4px}@media(max-width:1024px){.sa-aralik .kb-tarih-btn{min-height:44px}}@media(max-width:640px){.frow:has(>.sa-aralik),.frow:has(+.frow>.sa-aralik):has(>.kb-tarih-sec){grid-column:1/-1}}'; document.head.appendChild(stil);
  function etiket(r){ var l = r && $('.flabel, label', r); return l ? tz(l.textContent).replace(/\s*\*$/, '') : ''; }
  function sureAlan(k){ return $('.kb-secim[data-alan-id="sure"], .kb-secim[data-ce-ad="sure"]', k) || $$('.frow', k).filter(function(r){ return etiket(r) === 'Süre'; }).map(function(r){ return $('.kb-secim', r); })[0] || null; }
  function sureOku(S){ return S ? parseInt(S.getAttribute('data-deger'), 10) || 0 : 0; }
  function sureYaz(S, n){ /* seçenekte olmayan süre de yazılır */
    if (!S) return; var ek = /-dk$/.test((($('button[data-deger]', S._skL || S) || {}).getAttribute ? $('button[data-deger]', S._skL || S).getAttribute('data-deger') : '')) ? '-dk' : '', d = $('.ks-deger', S), menu = $('.kb-secim-btn', S);
    var L = $('.kb-secim-liste', S) || (menu && document.getElementById(menu.getAttribute('data-acilir'))); S.setAttribute('data-deger', n + ek); S.classList.add('is-dolu'); if (d) d.textContent = n + ' dk';
    if (L) $$('button[data-deger]', L).forEach(function(x){ x.classList.toggle('is-sec', x.getAttribute('data-deger') === n + ek); });
  }
  function cevir(kok){
    $$('.kb-tarih-sec[data-yalniz-saat]', kok).forEach(function(b){
      var r = b.closest('.frow'); if (!r || b.closest('.sa-aralik') || !/^(Saat|Yeni saat)$/.test(etiket(r))) return;
      var w = document.createElement('div'); w.className = 'sa-aralik'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', etiket(r) + ': başlangıç ve bitiş'); b.parentNode.insertBefore(w, b); w.appendChild(b); w.insertAdjacentHTML('beforeend', '<span aria-hidden="true">–</span>');
      var t = b.cloneNode(true), bt = $('.kb-tarih-btn', t), mn = $('.kb-tarih-menu', t), bb = $('.kb-tarih-btn', b), bm = $('.kb-tarih-menu', b); b.setAttribute('data-sa', 'bas'); t.setAttribute('data-sa', 'bit');
      if (t.id) t.id += 'Bit'; if (bt.id) bt.id += 'Bit'; mn.id += 'Bit'; bt.setAttribute('data-acilir', mn.id);
      [[bb, bm, bb.getAttribute('aria-label') || 'Saat'], [bt, mn, 'Bitiş saati']].forEach(function(x){ x[0].setAttribute('aria-label', x[2]); x[1].setAttribute('aria-label', x[2] + ' seç'); });
      b.setAttribute('data-bos', 'Başlangıç'); t.setAttribute('data-bos', 'Bitiş'); if (t.hasAttribute('data-zorunlu')) t.setAttribute('data-zorunlu-metin', 'Bitiş saati zorunlu.');
      if (t.hasAttribute('data-ce-ad')) t.setAttribute('data-ce-ad', 'bit'); if (t.hasAttribute('data-alan-id')) t.setAttribute('data-alan-id', /^yeni/.test(b.getAttribute('data-alan-id')) ? 'yeni-bit' : 'bit');
      w.appendChild(t); r.insertAdjacentHTML('afterend', '<div class="kb-bant sa-uyari" role="status" hidden></div>');
      var S = sureAlan(kok === document ? b.closest('[data-form], .kb-kap-govde') || kok : kok), h = hafta(), yeni = kok !== document || YENI; if (S && yeni) { sureYaz(S, h.sure); if (S.hasAttribute('data-yeni-deger') && S.getAttribute('data-yeni-deger')) S.setAttribute('data-yeni-deger', S.getAttribute('data-deger')); }
      var n = sureOku(S) || h.sure, v = dk(b.getAttribute('data-deger')); t.setAttribute('data-deger', v == null ? '' : saat(Math.min(v + n, 1439)));
    });
    $$('[data-bildir*="{saat}"]', kok).forEach(function(x){ x.setAttribute('data-bildir', x.getAttribute('data-bildir').replace('{saat} saatine', '{saat}–{bit} saatine').replace(/\{saat\}(?!–)/, '{saat}–{bit}')); });
  }
  cevir(document); $$('template').forEach(function(t){ cevir(t.content); });

  function kapsam(x){ return x.closest('.kb-pencere, .kb-cekmece') || x.closest('[data-form]'); }
  function alanlar(k){
    var b = $('[data-sa="bas"]', k), t = $('[data-sa="bit"]', k); if (!b || !t) return null;
    var y = $('.kb-secim[data-alan-id="yer"]', k) || $$('.frow', k).filter(function(r){ return etiket(r) === 'Yer'; }).map(function(r){ return $('.kb-secim', r); })[0], rd = $('input[type=radio][value="yuz_yuze"]', k);
    return { b: b, t: t, g: $('.kb-tarih-sec[data-saatsiz]', k), s: sureAlan(k), u: $('.sa-uyari', k), tur: y ? (/yuz/.test(y.getAttribute('data-deger')) ? 'yuz' : 'online') : rd ? (rd.checked ? 'yuz' : 'online') : '', y: y };
  }
  function deger(e){ return e ? (e.getAttribute('data-deger') || '').replace(/^(\d\d):(\d\d)$/, '$1.$2') : ''; }
  /* uyarı, saatle aynı satırdaki son alanın altına tam genişlikte gelir */
  function uyariYeri(A){ var r = A.b.closest('.frow'), s = r, x = r; while ((x = x.nextElementSibling)) { if (x === A.u) continue; if (!x.offsetHeight || Math.abs(x.offsetTop - r.offsetTop) > 4) break; s = x; } if (s.nextElementSibling !== A.u) s.parentNode.insertBefore(A.u, s.nextSibling); }
  function kontrol(k){
    var A = k && alanlar(k); if (!A) return true; var b = dk(deger(A.b)), t = dk(deger(A.t)), ters = b != null && t != null && t <= b;
    var L = ters ? [{ metin: 'Bitiş, başlangıçtan sonra olmalı.' }] : denetle({ id: k._saId || (!YENI && q.get('id')) || '', tarih: deger(A.g), bas: deger(A.b), bit: deger(A.t), tur: A.tur });
    if (A.u) { A.u.className = 'kb-bant sa-uyari ' + (ters ? 'tehlike' : 'uyari'); var h = L.length ? '<i class="fa-solid ' + (ters ? 'fa-circle-exclamation' : 'fa-triangle-exclamation') + '" aria-hidden="true"></i><div>' + L.map(function(x){ return '<p>' + esc(x.metin) + '</p>'; }).join('') + '</div>' : ''; if (L.length) uyariYeri(A); if (A.u.innerHTML !== h) A.u.innerHTML = h; A.u.hidden = !L.length; }
    k._saSure = !ters && b != null && t != null ? t - b : k._saSure; return !ters;
  }
  function bitYaz(A, n){ var b = dk(deger(A.b)); A.t.setAttribute('data-deger', b == null ? '' : saat(Math.min(b + n, 1439))); }
  document.addEventListener('change', function(e){
    var x = e.target, k = x.closest && kapsam(x), A = k && alanlar(k); if (!A) return;
    if (x === A.b) bitYaz(A, sureOku(A.s) || k._saSure || hafta().sure);
    else if (x === A.t) { var n = dk(deger(A.t)) - dk(deger(A.b)); if (deger(A.b) && deger(A.t) && n > 0) sureYaz(A.s, n); }
    kontrol(k);
  });
  document.addEventListener('kb-secim', function(e){ var k = e.target.closest && kapsam(e.target), A = k && alanlar(k); if (!A) return; if (e.target === A.s && deger(A.b)) bitYaz(A, sureOku(A.s)); setTimeout(function(){ kontrol(k); }, 0); });
  document.addEventListener('kb-takvim', function(){ $$('[data-form]').forEach(kontrol); });
  /* açılan pencere: ilk değerler dolunca bitiş ve uyarı; ertelemede o seansın kendi süresi korunur */
  document.addEventListener('click', function(e){
    var c = e.target.closest && e.target.closest('[data-ce-ac], [data-tanim], .tk-bos'); if (!c) return; var r = c.closest('[data-satir]'), id = r ? r.getAttribute('data-satir') : !YENI && q.get('id'), s = id && seans(id);
    setTimeout(function(){ $$('.kb-pencere, .kb-cekmece').forEach(function(k){
      var A = k.hidden ? null : alanlar(k); if (!A) return; k._saId = !A.s && s ? s.id : null; k._saSure = !A.s && s ? dk(s.bit) - dk(s.bas) : 0;
      if (deger(A.b) && !(dk(deger(A.t)) > dk(deger(A.b))) || k._saSure) bitYaz(A, k._saSure || sureOku(A.s) || hafta().sure); else if (deger(A.b) && deger(A.t)) sureYaz(A.s, dk(deger(A.t)) - dk(deger(A.b))); kontrol(k);
    }); }, 120);
  });

  /* kaydetme: bitiş ≤ başlangıç durdurulur; geçerse seans saklanır */
  function topla(F, fit){ /* formdaki değerler, sayfadaki örnek kayıtla aynı anahtarlarla */
    var R = {}, kok = [F].concat($$('main .side-card')); function al(x){ return x.matches('input[type=checkbox]') ? x.checked : x.matches('.kb-secim, .kb-tarih-sec') ? deger(x) : x.matches('.kb-editor') ? ((($('.ProseMirror', x) || $('.ke-alan', x)) || {}).innerHTML || '').replace(/^<p>(<br[^>]*>)?<\/p>$/, '') : x.value; }
    kok.forEach(function(k){
      if (fit) { $$('[data-alan-id]', k).forEach(function(x){ if (!x.closest('.kb-secim-menu')) { var v = al(x); if (v !== undefined) R[x.getAttribute('data-alan-id')] = v; } }); return; }
      $$('.frow, .sc-field', k).forEach(function(r){ var ad = etiket(r), x = $('.kb-secim, .kb-tarih-sec', r) || $('.kb-editor', r) || $('textarea, input:not([type=checkbox]):not([type=radio])', r); if (ad && x) R[ad] = al(x); });
      $$('.toggle input[aria-label]', k).forEach(function(x){ R[x.getAttribute('aria-label')] = x.checked; });
    }); return R;
  }
  function kayitYap(k, pencere){
    var A = alanlar(k), D = $('.kb-secim[data-alan-id="danisan"], .kb-secim[data-ce-ad="danisan"]', k) || $$('.frow', k).filter(function(r){ return etiket(r) === 'Danışan'; }).map(function(r){ return $('.kb-secim', r); })[0]; if (!A || !D || !deger(D) || !deger(A.g)) return;
    var fit = !!$('[data-alan-id="danisan"]', k), T = $('.kb-secim[data-alan-id="tur"]', k) || $$('.frow', k).filter(function(r){ return etiket(r) === 'Tür'; }).map(function(r){ return $('.kb-secim', r); })[0], Du = !pencere && ($('main .side-card .kb-secim[data-alan-id="durum"]') || $$('main .side-card .kb-secim').filter(function(x){ return /durumu$/.test(($('.kb-secim-btn', x) || x).getAttribute('aria-label') || ''); })[0]);
    var ad = tz($('.ks-deger', D).textContent), dn = deger(D), bil = K.seanslar.filter(function(s){ return s.danisan === dn; })[0] || {}, id = !pencere && !YENI && (q.get('id') || k._saId);
    if (!id) { id = pencere || !k._saId ? trTarih(deger(A.g)).replace(/\./g, '-') + '-' + deger(A.b).replace('.', '-') : k._saId; while (!k._saId && seans(id)) id += '-2'; if (!pencere) k._saId = id; }
    window.kbTakvim.seansYaz({ id: id, tarih: deger(A.g), bas: deger(A.b), bit: deger(A.t), tur: A.tur || 'online', danisan: dn, ad: bil.ad || ad, tam: bil.tam || ad, konu: T ? tz($('.ks-deger', T).textContent) : 'Birebir ' + (/randevu/.test(document.body.getAttribute('data-sayfa') || '') || $('[data-ce-ac]') ? 'randevu' : 'seans'), durum: Du ? deger(Du) : 'planlandi', alan: pencere ? pencereAlan(A, dn, k) : topla(k, fit) });
    if (!pencere) { var a = $('.pnl-page-head .ph-sub'); if (a) a.textContent = (bil.tam || ad) + ' · ' + trTarih(deger(A.g)) + ' ' + yaz(deger(A.b), deger(A.t)); }
  }
  function pencereAlan(A, dn, k){ var p = $('[data-ce-ad="paket"]', k), n = $('[data-ce-ad="not"]', k), R = { 'Danışan': dn, 'Tarih': deger(A.g), 'Saat': deger(A.b), 'Yer': A.tur === 'yuz' ? 'yuz-yuze' : 'online', 'Süre': sureOku(A.s) + '-dk', 'Randevu durumu': 'planlandi' }; if (p) R.Paket = deger(p); if (n) R['Özel not'] = n.value; return R; }
  window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-kaydet], [data-ce-gonder], [data-dp-gonder-form]'); if (!b) return;
    var p = b.closest('.kb-pencere, .kb-cekmece'), c = b.closest('.kb-kaydet'), k = p || (c && document.getElementById(c.getAttribute('data-form-icin'))); if (!k || !alanlar(k)) return;
    if (!kontrol(k)) { e.preventDefault(); e.stopImmediatePropagation(); if (window.kbBildir) window.kbBildir('Bitiş, başlangıçtan sonra olmalı', null, 'uyari'); return; }
    if (window.kbEksikler && window.kbEksikler(p ? $('.kb-kap-govde', p) : k).length) return;
    if (p ? $('[data-ce-ad="danisan"]', p) : b.hasAttribute('data-kaydet')) kayitYap(k, !!p);
  }, true);

  /* açılış: kayıt doluysa bitişi yaz, adresten gelen gün ve saati doldur */
  function acilis(){
    $$('[data-form]').forEach(function(F){
      var A = alanlar(F); if (!A) return; var s = !YENI && q.get('id') && seans(q.get('id'));
      if (YENI) {
        if (q.get('tarih') && !deger(A.g)) A.g.setAttribute('data-deger', q.get('tarih')); if (q.get('saat') && !deger(A.b)) A.b.setAttribute('data-deger', q.get('saat').replace(':', '.'));
        var bt = q.get('bit') || q.get('bitis'); if (bt) { A.t.setAttribute('data-deger', bt.replace(':', '.')); var n = dk(bt) - dk(deger(A.b)); if (n > 0) sureYaz(A.s, n); }
        if (/yuz/.test(q.get('yer') || '') && A.y && !/yuz/.test(deger(A.y))) { var o = $('button[data-deger="yuz-yuze"]', A.y._skL || A.y); A.y.setAttribute('data-deger', 'yuz-yuze'); $('.ks-deger', A.y).textContent = 'Yüz yüze'; if (o) $$('button[data-deger]', o.parentNode).forEach(function(x){ x.classList.toggle('is-sec', x === o); }); }
      } else if (s) A.t.setAttribute('data-deger', s.bit);
      if (deger(A.b) && !deger(A.t)) bitYaz(A, sureOku(A.s) || hafta().sure);
      if (deger(A.b) && deger(A.t) && dk(deger(A.t)) > dk(deger(A.b))) sureYaz(A.s, dk(deger(A.t)) - dk(deger(A.b))); kontrol(F);
    }); if (window.kbPasifGuncelle) window.kbPasifGuncelle(); /* eksik alan sayısı */
  }
  if (!YENI) acilis(); window.addEventListener('load', function(){ setTimeout(acilis, 30); if (YENI) setTimeout(acilis, 350); /* panelin kendi adres doldurmasından sonra bir kez daha */ });

  /* ---------- 3) seans listesi: kaydedilen ve yeni seanslar (Seanslar/Randevular sayfası ve Takvim'deki Liste sekmesi) ---------- */
  (function(){
    var S = KAYIT.seans || {}; if (!Object.keys(S).length) return;
    $$('#lSeanslar tbody, #rnListe tbody, #lHafta tbody, [data-hf-liste] tbody').forEach(function(tb){
      var R = $$('tr[data-satir]', tb), th = $$('thead th', tb.closest('table')).map(function(x){ return tz(x.textContent); }); if (!R.length) return;
      Object.keys(S).forEach(function(id){
        var s = seans(id), r = R.filter(function(x){ return x.getAttribute('data-satir') === id; })[0], g = haftaGunu(s.tarih), t = s.tarih.split('-'), pz = new Date(+t[0], +t[1] - 1, +t[2] - g), ad = trTarih(s.tarih) + ' ' + yaz(s.bas, s.bit), du = DURUM[s.durum] || DURUM.planlandi, ik = th.indexOf('Paket');
        function durumu(x){ return x.getAttribute('data-durum') || tz(($('.pstat', x) || {}).textContent) === du[0] && s.durum; } function kim(x){ return x.getAttribute('data-danisan') || tz(($('.kb-kisa', x) || {}).textContent) === s.ad && s.danisan; }
        if (!r) {
          var o = R.filter(function(x){ return durumu(x) === s.durum; })[0] || R[0], es = R.filter(function(x){ return kim(x) === s.danisan; })[0]; r = o.cloneNode(true); r.innerHTML = r.innerHTML.split(o.getAttribute('data-satir')).join(id).split(esc(o.getAttribute('data-baslik'))).join(esc(ad));
          var sonra = R.filter(function(x){ return x.getAttribute('data-satir').split('-').slice(0, 3).reverse().join('-') > s.tarih; })[0]; if (tb.closest('#lHafta, [data-hf-liste]')) tb.insertBefore(r, sonra || null); else tb.insertBefore(r, tb.firstChild);
          if (ik > 0) r.cells[ik].innerHTML = es ? es.cells[ik].innerHTML : '<span class="kb-kisa">—</span>';
        }
        function koy(a, v){ if (r.hasAttribute(a)) r.setAttribute(a, v); }
        koy('data-href', (r.getAttribute('data-href') || '').replace(/id=.*/, 'id=' + id)); r.setAttribute('data-satir', id); r.setAttribute('data-baslik', ad); koy('data-durum', s.durum); koy('data-danisan', s.danisan); koy('data-danisan-ad', s.tam); koy('data-yer', s.tur === 'yuz' ? 'yuz-yuze' : 'online');
        koy('data-hafta', pz.getFullYear() + '-' + ('0' + (pz.getMonth() + 1)).slice(-2) + '-' + ('0' + pz.getDate()).slice(-2)); koy('data-gunu', s.tarih); koy('data-hf-tarih', s.tarih); koy('data-ara', [ad, GUN[g], s.konu, s.tam, TUR[s.tur], du[0]].join(' '));
        var n = $('.rcp-name', r), a = $('.rcp-by, .kb-alt-not', r), c = function(x){ return r.cells[th.indexOf(x)]; }; n.textContent = n.title = ad; if (a) a.textContent = GUN[g] + ' · ' + s.konu;
        if (c('Danışan')) $('.kb-kisa', c('Danışan')).textContent = s.ad; if (c('Yer')) $('.kb-kisa', c('Yer')).textContent = TUR[s.tur]; var p = c('Durum') && $('.pstat', c('Durum')); if (p) { p.textContent = du[0]; p.className = 'pstat ' + du[1]; }
      });
    });
  })();
})();
