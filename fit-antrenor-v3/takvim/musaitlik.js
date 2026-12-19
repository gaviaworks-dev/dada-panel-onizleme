/* Müsaitlik sayfası (Fit antrenör ve Diet diyetisyen panelinde birebir aynı; kaynak: fit-antrenor-v3).
   takvim-ortak.js'ten sonra, çekirdek betiklerinden ÖNCE bağlanır: kayıtlı değerler bileşenler kurulmadan yazılır.
   Yönetim yeri ızgaradır; çalışma saatleri tek satır özet olarak durur (ızgaradan hesaplanır), [data-ms-duzenle] gün listesini açar.
   Sayfa: [data-ms] (ızgarayı bu dosya çizer) · [data-ms-ozet] özet · [data-ms-gunler] gün listesi · .kb-secim[data-ms-sure], .kb-secim[data-ms-bosluk], [data-ms-elle] · [data-ms-hazir] hazır düzen · [data-ms-pencere] Hızlı Kural penceresi · [data-ms-kopya-ac] gün listesini kopya simgeleriyle açar (gun-kopya.js) · [data-ms-yer] yüz yüze yeri
   data-ms-turler="online,yuz,ikisi"  hücreye dokundukça sırayla gelen görüşme şekilleri; sonu hep Kapalı.
   Saatler dakika olarak tutulur. Hücreler (saat kutuları) her çizimde çalışma aralığı + seans süresi + boşluktan üretilir; taralı alana dokununca o saat aralığa eklenip açılır. */
(function(){
  'use strict';
  var T = window.kbTakvim, KOK = document.querySelector('[data-ms]'); if (!T || !KOK) return;
  var F = KOK.closest('[data-form]'), GUN = T.GUN, KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], TURLER = KOK.getAttribute('data-ms-turler').split(','), SOZ = KOK.getAttribute('data-ms-soz') || 'seans', DETAY = KOK.getAttribute('data-ms-detay');
  var IKON = { online: ['fa-video'], yuz: ['fa-location-dot'], ikisi: ['fa-video', 'fa-location-dot'], '': ['fa-xmark'] }, AD = { online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de', '': 'Kapalı' };
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ikon(t){ return IKON[t].map(function(i){ return '<i class="fa-solid ' + i + '" aria-hidden="true"></i>'; }).join(''); }
  function aralik(b, t){ return T.saat(b) + '–' + T.saat(t); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g || null, t); }
  function secimYaz(S, v, ad){
    if (!S) return; var m = $('.kb-secim-btn', S), L = $('.kb-secim-liste', S) || (m && $('#' + m.getAttribute('data-acilir') + ' .kb-secim-liste')), d = $('.ks-deger', S);
    var o = L && $$('button[data-deger]', L).filter(function(x){ return x.getAttribute('data-deger') === v; })[0]; S.setAttribute('data-deger', v); S.classList.add('is-dolu'); if (d) d.textContent = ad || (o ? o.getAttribute('data-ad') : v);
    if (L) $$('button[data-deger]', L).forEach(function(x){ x.classList.toggle('is-sec', x === o); });
  }

  /* ---------- kayıtlı form değerleri (öbür sekmeler) ---------- */
  function alanlar(){
    var L = []; if (!F) return L;
    $$('.frow, .toggle-row', F).forEach(function(r){
      if (r.closest('[data-ms-gunler], [data-bloklar], template')) return; var l = $('.flabel, label[for]', r), x = $('.kb-secim, input:not([readonly]), textarea', r); if (!x) return;
      var ad = x.type === 'checkbox' ? x.getAttribute('aria-label') : l ? l.textContent.replace(/\s*\*\s*$/, '').trim() : ''; if (ad) L.push([ad, x]);
    }); return L;
  }
  (function(){ var D = T.form(); alanlar().forEach(function(a){ var v = D[a[0]], x = a[1]; if (v === undefined) return; if (x.type === 'checkbox') { x.checked = v; x.toggleAttribute('checked', v); } else if (x.matches('.kb-secim')) secimYaz(x, v[0], v[1]); else { x.value = v; x.defaultValue = v; } }); })();

  /* ---------- durum ---------- */
  var H = (function(h){ h.gunler.forEach(function(G){ G.aralik = G.aralik.map(function(a){ return [T.dk(a[0]), T.dk(a[1])]; }); G.acik = G.acik.concat(G.gizli || []).map(function(a){ return [T.dk(a[0]), T.dk(a[1]), a[2]]; }).sort(function(x, y){ return x[0] - y[0]; }); delete G.gizli; }); return h; })(T.hafta());
  var YIGIN = [], acikGun = -1, liste = false, coklu = false, SEC = {}, capa = null, HUC = [], SATIR = [], odak = null, sayac = 0;
  var sS = $('[data-ms-sure]'), sB = $('[data-ms-bosluk]'), iE = $('[data-ms-elle]'), iY = $('[data-ms-yer]');
  function tgl(a){ return $('[data-ms-sekil="' + a + '"]'); }
  function sekil(){ var o = tgl('online'), y = tgl('yuz'); H.online = !o || o.checked; H.yuz = !y || y.checked; }
  function turler(){ return TURLER.filter(function(t){ return T.etkin(H, t) === t; }); }
  function ilkTur(){ return turler()[0] || 'online'; }
  function kirlet(){ if (F) F.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  function iz(){ YIGIN.push(JSON.stringify(H)); if (YIGIN.length > 50) YIGIN.shift(); }
  function geriAl(){ if (!YIGIN.length) return; H = JSON.parse(YIGIN.pop()); sekil(); ayarYaz(); birak(); ciz(); gunler(); kirlet(); duyur('Son değişiklik geri alındı'); }
  function duyur(m){ var d = $('[data-ms-duyur]', KOK); if (d) d.textContent = m; }

  /* ---------- açık aralık işlemleri ---------- */
  function duzle(A){ A.sort(function(x, y){ return x[0] - y[0]; }); var R = []; A.forEach(function(x){ if (x[1] <= x[0]) return; var s = R[R.length - 1]; if (s && s[1] === x[0] && s[2] === x[2]) s[1] = x[1]; else R.push(x.slice()); }); return R; }
  function boya(g, b, t, tur){ var A = []; H.gunler[g].acik.forEach(function(x){ if (x[1] <= b || x[0] >= t) { A.push(x); return; } if (x[0] < b) A.push([x[0], b, x[2]]); if (x[1] > t) A.push([t, x[1], x[2]]); }); if (tur) A.push([b, t, tur]); H.gunler[g].acik = duzle(A); }
  function cikar(P, Q){ Q.forEach(function(q){ var Y = []; P.forEach(function(p){ if (q[1] <= p[0] || q[0] >= p[1]) { Y.push(p); return; } if (p[0] < q[0]) Y.push([p[0], q[0]]); if (p[1] > q[1]) Y.push([q[1], p[1]]); }); P = Y; }); return P; }
  function birlestir(A){ A = A.slice().sort(function(x, y){ return x[0] - y[0]; }); var R = []; A.forEach(function(x){ var s = R[R.length - 1]; if (s && s[1] >= x[0]) s[1] = Math.max(s[1], x[1]); else R.push(x.slice()); }); return R; }
  /* aralıkta olup kapalı duran saatler açılır (yanındaki saatin şekliyle); daralınca silinmez, yalnız görünmez */
  function aralikYaz(g, Y){
    var G = H.gunler[g], A = cikar(Y, G.acik); A.forEach(function(p){ var k = G.acik.filter(function(x){ return x[1] === p[0] || x[0] === p[1]; })[0] || G.acik.slice().sort(function(x, y){ return Math.abs(x[0] - p[0]) - Math.abs(y[0] - p[0]); })[0], t = k && T.etkin(H, k[2]) || ilkTur(); boya(g, p[0], p[1], t); });
    G.aralik = Y.slice().sort(function(x, y){ return x[0] - y[0]; });
  }
  function adim(){ return H.sure + H.bosluk; }
  /* günün çalışma aralıkları, ızgarada kapatılan saatler düşülmüş hâliyle */
  function calisan(g){
    var G = H.gunler[g], R = []; G.aralik.forEach(function(a){ var K = [], b = a[0]; for (; b + H.sure <= a[1]; b += adim()) if (!G.acik.some(function(x){ return x[0] < b + H.sure && x[1] > b; })) K.push([b, Math.min(a[1], b + adim())]); if (!K.length) R.push(a.slice()); else cikar([a], K).forEach(function(p){ if (p[1] - p[0] >= H.sure) R.push(p); }); });
    return R.sort(function(x, y){ return x[0] - y[0]; });
  }
  /* ızgaradan açılan saat çalışma aralığına katılır; komşu aralığın saatleri kaymaz */
  function ekle(x){
    var G = H.gunler[x.g], e = Math.min(x.b + adim(), Math.max(x.sinir, x.t)), A = cikar(G.aralik, [[x.b, e]]), R = []; A.push([x.b, e]); A.sort(function(p, q){ return p[0] - q[0]; }).forEach(function(q){ var p = R[R.length - 1]; if (p && p[1] === q[0] && (q[0] - p[0]) % adim() === 0) p[1] = q[1]; else R.push(q.slice()); });
    G.aralik = R; return e;
  }

  /* ---------- seanslar ---------- */
  function planli(){ return T.seanslar().filter(function(s){ return s.durum === 'planlandi' || s.durum === 'onay-bekliyor'; }).map(function(s){ return { s: s, g: T.haftaGunu(s.tarih), b: T.dk(s.bas), t: T.dk(s.bit) }; }); }
  function disinda(x){ return !H.gunler[x.g].aralik.some(function(a){ return a[0] <= x.b && a[1] >= x.t; }); }
  function bagla(s){ return DETAY ? DETAY + '?id=' + encodeURIComponent(s.id) : 'canli-takvim.html'; }
  function trGun(t){ return t.split('-').reverse().join('.'); }

  /* ---------- ızgara ---------- */
  function ciz(){
    var P = planli(), L = [], B = {}, A0 = [], i, h = ''; HUC = [];
    for (i = 0; i < 7; i++) { T.uret(H, i).forEach(function(x){ var d = P.filter(function(p){ return p.g === i && p.b < x.t && p.t > x.b; }); L.push({ g: i, b: x.b, t: x.t, son: x.son, tur: x.tur, tip: d.length ? 'dolu' : 'saat', S: d }); }); }
    P.filter(function(p){ return !L.some(function(x){ return x.tip === 'dolu' && x.S.indexOf(p) >= 0; }); }).forEach(function(p){ var v = L.filter(function(x){ return x.tip === 'tasan' && x.g === p.g && x.b < p.t && x.t > p.b; })[0]; if (v) { v.S.push(p); v.t = Math.max(v.t, p.t); } else L.push({ g: p.g, b: p.b, t: p.t, tip: 'tasan', S: [p] }); });
    L.forEach(function(x){ B[x.b] = Math.max(B[x.b] || 0, x.t); }); SATIR = Object.keys(B).map(Number).sort(function(a, b){ return a - b; });
    var n = SATIR.length; L.forEach(function(x){ x.r1 = SATIR.indexOf(x.b); x.r2 = x.r1 + 1; while (x.r2 < n && SATIR[x.r2] < x.t) x.r2++; });
    for (i = 0; i < 7; i++) { /* taralı alan tek parça çizilir; üstünde her saat ayrı tutulur ki dokununca ya da sürükleyince açılsın */
      var D = L.filter(function(x){ return x.g === i; }); for (var r = 0; r < n;) {
        var v0 = D.filter(function(x){ return x.r1 <= r && x.r2 > r; })[0]; if (v0) { r = v0.r2; continue; }
        var sn = D.filter(function(x){ return x.r1 > r; }).sort(function(p, q){ return p.r1 - q.r1; })[0], sr = sn ? sn.r1 : n, sinir = sn ? sn.b : 1439; A0.push([i, r, sr]);
        while (r < sr) { var b0 = SATIR[r], r2 = r + 1; while (r2 < sr && SATIR[r2] < b0 + H.sure) r2++; if (b0 + H.sure > sinir) break; L.push({ g: i, b: b0, t: b0 + H.sure, sinir: sinir, tur: '', tip: 'saat', dis: true, r1: r, r2: r2, S: [] }); r = r2; }
        r = sr;
      }
    }
    HUC = L.sort(function(a, b){ return a.r1 - b.r1 || a.g - b.g; });
    h += '<div class="ms-kose"></div>'; for (i = 0; i < 7; i++) h += '<button type="button" class="ms-bas" data-ms-gun="' + i + '" style="grid-column:' + (i + 2) + '" aria-label="' + GUN[i] + ': bütün saatleri seç" title="' + GUN[i] + ' gününü seç">' + KISA[i] + '</button>';
    SATIR.forEach(function(b, r){ var ara = r && b - SATIR[r - 1] > Math.max(H.sure + H.bosluk, 60); h += '<button type="button" class="ms-saat' + (ara ? ' is-ara' : '') + '" data-ms-satir="' + r + '" style="grid-row:' + (r + 2) + '" aria-label="' + T.saat(b) + ': bütün günleri seç" title="' + aralik(b, B[b]) + '">' + T.saat(b) + '<small>' + T.saat(B[b]) + '</small></button>'; });
    A0.forEach(function(a){ h += '<span class="ms-tarali" aria-hidden="true" style="grid-column:' + (a[0] + 2) + ';grid-row:' + (a[1] + 2) + '/' + (a[2] + 2) + '"></span>'; });
    HUC.forEach(function(x, k){
      var st = ' style="grid-column:' + (x.g + 2) + ';grid-row:' + (x.r1 + 2) + '/' + (x.r2 + 2) + '" data-ms-h="' + k + '" tabindex="-1"', ad = GUN[x.g] + ' ' + aralik(x.b, x.t), s = x.S[0] && x.S[0].s, u = x.S.some(disinda);
      if (x.dis) h += '<button type="button" class="ms-hucre is-dis" data-tur=""' + st + ' aria-label="' + ad + ' · Kapalı" title="' + aralik(x.b, x.t) + ' · Kapalı. Dokun, saat açılsın"></button>';
      else if (s) h += '<a class="ms-hucre is-dolu' + (u ? ' is-uyari' : '') + '" draggable="false" href="' + bagla(s) + '"' + st + ' title="' + esc(x.S.map(function(p){ return p.s.tam + ' · ' + trGun(p.s.tarih) + ' ' + T.yaz(p.s.bas, p.s.bit); }).join('\n')) + '" aria-label="' + GUN[x.g] + ' dolu: ' + esc(x.S.map(function(p){ return p.s.tam + ' ' + T.yaz(p.s.bas, p.s.bit); }).join(', ')) + (u ? ', çalışma aralığının dışında' : '') + '"><i class="fa-solid ' + (u ? 'fa-triangle-exclamation' : 'fa-user') + '" aria-hidden="true"></i><span class="ms-uzun">' + esc(s.ad) + (x.S.length > 1 ? ' +' + (x.S.length - 1) : '') + (p0(x) ? '<small>' + T.yaz(s.bas, s.bit) + '</small>' : '') + '</span><span class="ms-kisa">' + esc(s.ad.split(/\s+/).map(function(w){ return w.charAt(0); }).join('').slice(0, 2)) + '</span></a>';
      else h += '<button type="button" class="ms-hucre" data-tur="' + x.tur + '"' + st + ' aria-label="' + ad + ' · ' + AD[x.tur] + '" title="' + aralik(x.b, x.t) + ' · ' + AD[x.tur] + '">' + ikon(x.tur) + '<span class="ms-uzun">' + AD[x.tur] + (x.r2 - x.r1 > 1 ? '<small>' + aralik(x.b, x.t) + '</small>' : '') + '</span></button>';
    });
    function p0(x){ return x.S[0].b !== x.b || x.S[0].t !== x.t; }
    var Z = $('[data-ms-izgara]', KOK), bosMu = !n; Z.innerHTML = h; Z.hidden = bosMu; $('[data-ms-bos]', KOK).hidden = !bosMu;
    $$('[data-ms-h]', Z).forEach(function(e){ HUC[+e.getAttribute('data-ms-h')].el = e; });
    var ilk = odak && bul(odak.g, odak.b) || HUC.filter(function(x){ return x.tip === 'saat'; })[0] || HUC[0]; if (ilk) ilk.el.tabIndex = 0;
    var T_ = P.filter(disinda), U = $('[data-ms-uyari]', KOK); U.hidden = !T_.length; if (T_.length) $('div', U).innerHTML = '<b>' + T_.length + ' ' + SOZ + ' çalışma saatlerinin dışında.</b> Silinmez; yerinde durur. ' + T_.map(function(p){ return '<a class="kb-bag" href="' + bagla(p.s) + '">' + esc(p.s.tam) + ', ' + trGun(p.s.tarih) + ' ' + T.yaz(p.s.bas, p.s.bit) + '</a>'; }).join(' ');
    $('[data-ms-geri]', KOK).hidden = !YIGIN.length; ozet(); boyaSec(); say(P.length);
  }
  /* özet satırı uzayıp kısalınca dokunulan yer (ızgara ya da gün listesi) parmağın altından kaymaz */
  function sabit(sec, is){ var e = $(sec), a = e.getBoundingClientRect().top; is(); var k = e.getBoundingClientRect().top - a; if (Math.abs(k) > .4) window.scrollBy({ top: k, behavior: 'instant' }); }
  /* özet: aynı saatte çalışılan günler birlikte yazılır */
  function ozet(){
    var O = $('[data-ms-ozet]'), K = []; if (!O) return; H.gunler.forEach(function(G, g){ var A = calisan(g).map(function(x){ return aralik(x[0], x[1]); }).join(', '), k = K.filter(function(x){ return x[0] === A; })[0]; if (k) k[1].push(g); else K.push([A, [g]]); });
    O.innerHTML = K.map(function(k){
      var P = []; k[1].forEach(function(g){ var s = P[P.length - 1]; if (s && s[1] === g - 1) s[1] = g; else P.push([g, g]); }); var ad = k[1].length === 7 ? 'Her gün' : k[1].length === 1 ? (k[0] ? KISA[k[1][0]] : GUN[k[1][0]]) : P.map(function(p){ return p[0] === p[1] ? KISA[p[0]] : KISA[p[0]] + (p[1] - p[0] > 1 ? '–' : ', ') + KISA[p[1]]; }).join(', ');
      return '<span><b>' + ad + '</b> ' + (k[0] || 'kapalı') + '</span>';
    }).join('<i aria-hidden="true"> · </i>');
  }
  function bul(g, b){ return HUC.filter(function(x){ return x.g === g && x.b === b; })[0]; }
  function say(n){
    var a = 0, o = 0, y = 0; HUC.forEach(function(x){ if (x.tip !== 'saat' || !x.tur) return; var d = (x.t - x.b) / 60; a += d; if (x.tur !== 'yuz') o += d; if (x.tur !== 'online') y += d; });
    function yz(s, v){ $$(s).forEach(function(e){ e.textContent = String(Math.round(v * 10) / 10).replace('.', ','); }); } yz('[data-ms-acik-say]', a); yz('[data-ms-say-online]', o); yz('[data-ms-say-yuz]', y); yz('[data-ms-say-dolu]', n);
  }

  /* ---------- seçim ---------- */
  function ak(x){ return x.g + ':' + x.b; }
  function secili(){ return HUC.filter(function(x){ return x.tip === 'saat' && SEC[ak(x)]; }); }
  function boyaSec(){ HUC.forEach(function(x){ if (!x.el) return; var s = x.tip === 'saat' && !!SEC[ak(x)]; x.el.classList.toggle('is-secili', s); if (x.tip === 'saat') { if (s) x.el.setAttribute('aria-pressed', 'true'); else x.el.removeAttribute('aria-pressed'); } }); }
  function birak(){ SEC = {}; coklu = false; if (IZ) IZ.classList.remove('is-coklu'); boyaSec(); kutuKapat(); }
  function dortgen(a, b, ek){ /* iki hücre arasındaki dikdörtgen */
    var g1 = Math.min(a.g, b.g), g2 = Math.max(a.g, b.g), r1 = Math.min(a.r1, b.r1), r2 = Math.max(a.r2, b.r2); SEC = Object.assign({}, ek || {}); HUC.forEach(function(x){ if (x.tip === 'saat' && x.g >= g1 && x.g <= g2 && x.r1 < r2 && x.r2 > r1) SEC[ak(x)] = 1; }); boyaSec();
  }
  function secKume(f){ var L = HUC.filter(function(x){ return x.tip === 'saat' && f(x); }), ic = L.filter(function(x){ return !x.dis; }); if (ic.length) L = ic; /* taralı saatler yalnız gün bütünüyle kapalıysa seçilir */ if (!coklu) SEC = {}; var hepsi = coklu && L.length && L.every(function(x){ return SEC[ak(x)]; }); L.forEach(function(x){ if (hepsi) delete SEC[ak(x)]; else SEC[ak(x)] = 1; }); boyaSec(); kutuKapat(); if (secili().length) kutuAc(); return L.length; }
  function turYaz(L, tur){ iz(); L.forEach(function(x){ if (!x.dis) boya(x.g, x.b, x.son, tur); else if (tur) boya(x.g, x.b, ekle(x), tur); }); sabit("[data-ms-izgara]", function(){ ciz(); gunler(); }); kirlet(); duyur(L.length === 1 ? GUN[L[0].g] + ' ' + T.saat(L[0].b) + ' ' + AD[tur] : L.length + ' saat: ' + AD[tur]); }
  function dondur(x){ var D = turler().concat(['']), i = D.indexOf(x.tur); turYaz([x], D[(i + 1) % D.length]); }

  /* ---------- seçimin yanındaki küçük pencere ---------- */
  var KUTU = null;
  function yerMetni(){ return iY ? iY.value.trim() : H.yer || ''; }
  function kutuKapat(){ if (KUTU) { KUTU.remove(); KUTU = null; $('.ms-sar', KOK).style.paddingBottom = ''; } }
  function altaAl(){ /* çoklu seçimde ekranın altında, kaydet çubuğunun üstünde durur: ızgara görünür kalır */
    var kb = $('.kb-kaydet'), r = kb && kb.getBoundingClientRect(), k = $('.ms-sar', KOK).getBoundingClientRect(), dip = r && r.height && r.top < innerHeight ? r.top : innerHeight, gen = document.documentElement.clientWidth, w = Math.min(560, Math.max(k.width, gen - 32), gen - 16);
    KUTU.classList.add('is-alt'); KUTU.style.width = w + 'px'; KUTU.style.left = Math.max(8, Math.min(gen - w - 8, k.left + (k.width - w) / 2)) + 'px'; KUTU.style.bottom = innerHeight - dip + 8 + 'px'; KUTU.style.maxHeight = Math.max(240, dip - 88) + 'px'; $('.ms-sar', KOK).style.paddingBottom = KUTU.offsetHeight + 'px'; /* son saatler pencerenin altında kalmasın */
  }
  function kutuAc(odakla){
    kutuKapat(); var L = secili(); if (!L.length) return; var kap = $('.ms-sar', KOK), y = yerMetni(), G = {}; L.forEach(function(x){ G[x.g] = 1; }); var gk = Object.keys(G), ort = L.every(function(x){ return x.tur === L[0].tur; }) ? L[0].tur : null;
    KUTU = document.createElement('div'); KUTU.className = 'ms-kutu'; KUTU.setAttribute('role', 'dialog'); KUTU.setAttribute('aria-label', 'Seçilen saatlerin görüşme şekli');
    KUTU.innerHTML = '<div class="ms-kutu-bas"><b>' + L.length + ' saat seçildi</b><span>' + (gk.length === 1 ? GUN[gk[0]] : gk.length + ' gün') + '</span><button type="button" class="ia-btn" data-ms-vazgec aria-label="Seçimi bırak" title="Seçimi bırak"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><div class="ms-kutu-tur">' + turler().concat(['']).map(function(t){ return '<button type="button" data-ms-yap="' + t + '"' + (ort === t ? ' class="is-sec" aria-pressed="true"' : '') + '>' + ikon(t) + AD[t] + '</button>'; }).join('') + '</div>' + (y && turler().some(function(t){ return t !== 'online'; }) ? '<p class="ms-kutu-yer"><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>' + esc(y) + '</span>' + (iY ? '<button type="button" class="kb-bag" data-ms-yer-ac>Değiştir</button>' : '') + '</p>' : '');
    kap.appendChild(KUTU);
    if (coklu) altaAl(); else {
      var k = kap.getBoundingClientRect(), R = L.map(function(x){ return x.el.getBoundingClientRect(); }), sol = Math.min.apply(0, R.map(function(r){ return r.left; })), sag = Math.max.apply(0, R.map(function(r){ return r.right; })), ust = Math.min.apply(0, R.map(function(r){ return r.top; })), alt = Math.max.apply(0, R.map(function(r){ return r.bottom; })), w = KUTU.offsetWidth, hh = KUTU.offsetHeight, kb = $('.kb-kaydet'), dip = Math.min(innerHeight, kb ? kb.getBoundingClientRect().top : innerHeight) - 8, tepe = 72;
      var x = sag + 8, y0 = Math.max(tepe, Math.min(alt - hh, dip - hh)); /* önce sağı, sonra altı, sonra üstü; hiçbiri olmazsa ekranın içinde kal */
      if (x + w > k.right) { x = sol - 8 - w; if (x < k.left) { x = Math.max(k.left, Math.min(sol, k.right - w)); y0 = alt + 8 + hh <= dip ? alt + 8 : ust - 8 - hh >= tepe ? ust - 8 - hh : Math.max(tepe, dip - hh); } }
      KUTU.style.left = x - k.left + 'px'; KUTU.style.top = y0 - k.top + 'px';
    }
    if (odakla) $('[data-ms-yap]', KUTU).focus();
  }

  /* ---------- fare, dokunma ---------- */
  var bas = null, yut = 0, IZ;
  function hucre(e){ var d = e && e.closest && e.closest('[data-ms-h]'); return d && KOK.contains(d) ? HUC[+d.getAttribute('data-ms-h')] : null; }
  function basla(){ bas.sur = true; bas.ek = coklu ? Object.assign({}, SEC) : {}; if (bas.dokun && bas.x.tip === 'saat') { coklu = true; IZ.classList.add('is-coklu'); } kutuKapat(); dortgen(bas.x, bas.x, bas.ek); IZ.classList.add('is-surukle'); }
  function bitir(iptal){ if (!bas) return; clearTimeout(bas.z); var s = bas.sur; bas = null; IZ.classList.remove('is-surukle'); if (s && !iptal) { yut = Date.now(); if (secili().length) kutuAc(); else birak(); } }
  function kur(){
    IZ = $('[data-ms-izgara]', KOK);
    IZ.addEventListener('pointerdown', function(e){ var x = hucre(e.target); if (!x || e.button) return; bitir(true); bas = { x: x, px: e.clientX, py: e.clientY, dokun: e.pointerType !== 'mouse', id: e.pointerId }; if (bas.dokun) { var b0 = bas; bas.z = setTimeout(function(){ if (bas === b0) { basla(); if (navigator.vibrate) try { navigator.vibrate(12); } catch (z) {} } }, 350); } });
    document.addEventListener('pointermove', function(e){
      if (!bas || e.pointerId !== bas.id) return;
      if (!bas.sur) { var u = Math.abs(e.clientX - bas.px) + Math.abs(e.clientY - bas.py); if (bas.dokun) { if (u > 12) { clearTimeout(bas.z); bas = null; } return; } var y0 = hucre(document.elementFromPoint(e.clientX, e.clientY)); if (!y0 || y0 === bas.x) return; basla(); }
      var y = hucre(document.elementFromPoint(e.clientX, e.clientY)); if (y && y !== bas.son) { bas.son = y; dortgen(bas.x, y, bas.ek); }
    });
    document.addEventListener('pointerup', function(e){ if (bas && e.pointerId === bas.id) bitir(); }); document.addEventListener('pointercancel', function(){ bitir(true); });
    IZ.addEventListener('touchmove', function(e){ if (bas && bas.sur) e.preventDefault(); }, { passive: false });
    IZ.addEventListener('contextmenu', function(e){ if (bas && bas.dokun || Date.now() - yut < 600) e.preventDefault(); }); IZ.addEventListener('dragstart', function(e){ e.preventDefault(); });
    IZ.addEventListener('click', function(e){
      if (Date.now() - yut < 400) { yut = 0; e.preventDefault(); e.stopPropagation(); return; }
      var g = e.target.closest('[data-ms-gun]'), r = e.target.closest('[data-ms-satir]'), x = hucre(e.target);
      if (g) { var gn = +g.getAttribute('data-ms-gun'); if (!secKume(function(y){ return y.g === gn; })) bildir(GUN[gn] + ' gününde boş saat yok'); return; }
      if (r) { var rn = +r.getAttribute('data-ms-satir'); if (!secKume(function(y){ return y.r1 <= rn && y.r2 > rn; })) bildir('Bu saatte değiştirilecek boş saat yok'); return; }
      if (!x) return; odak = x;
      if (x.tip !== 'saat') { if (coklu) e.preventDefault(); return; }
      if (coklu) { if (SEC[ak(x)]) delete SEC[ak(x)]; else SEC[ak(x)] = 1; boyaSec(); if (secili().length) kutuAc(); else birak(); return; }
      var kl = document.activeElement === x.el; birak(); dondur(x); if (kl) { var y = bul(x.g, x.b); if (y) y.el.focus({ preventScroll: true }); }
    });
    /* klavye: oklar gezer, Shift+ok seçer, boşluk şekli değiştirir ya da seçimin penceresini açar, Esc bırakır */
    IZ.addEventListener('keydown', function(e){
      var x = hucre(e.target), yon = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!x) return;
      if (yon) {
        e.preventDefault(); var g = x.g + yon[0], r = yon[1] > 0 ? x.r2 : yon[1] < 0 ? x.r1 - 1 : x.r1, y = HUC.filter(function(z){ return z.g === g && z.r1 <= r && z.r2 > r; })[0]; if (!y) return;
        if (e.shiftKey) { if (!capa) capa = x; kutuKapat(); dortgen(capa, y); } else { capa = null; if (!coklu && secili().length) birak(); }
        $$('[data-ms-h][tabindex="0"]', IZ).forEach(function(z){ z.tabIndex = -1; }); y.el.tabIndex = 0; y.el.focus(); odak = y;
      } else if (e.key === ' ' || e.key === 'Enter') { if (!coklu && secili().length > 1) { e.preventDefault(); capa = null; kutuAc(true); } else if (e.key === ' ' && x.el.tagName === 'A') { e.preventDefault(); x.el.click(); } }
    });
  }
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && (KUTU || secili().length)) { var o = odak && bul(odak.g, odak.b); birak(); capa = null; if (o) o.el.focus(); }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && YIGIN.length && KOK.contains(document.activeElement) && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); geriAl(); }
  });
  document.addEventListener('pointerdown', function(e){ if (KUTU && !coklu && !e.target.closest('.ms-kutu, [data-ms-izgara]')) birak(); });

  /* ---------- çalışma aralıkları ---------- */
  function saatAlan(id, v, ad){ return '<div class="kb-tarih-sec is-dolu" data-yalniz-saat data-dakika-adim="5" data-hizli-saat="07.00,08.00,09.00,10.00,11.00,12.00,13.00,14.00,15.00,16.00,17.00,18.00,19.00,20.00,21.00,22.00" data-deger="' + T.saat(v) + '" data-vazgec data-ms-ar="' + id + '"><button type="button" class="kb-tarih-btn" data-acilir="msAr' + sayac + id + '" aria-expanded="false" aria-haspopup="dialog" aria-label="' + ad + '"><i class="fa-solid fa-clock" aria-hidden="true"></i><span class="kt-deger">' + T.saat(v) + '</span></button><div class="pnl-menu kb-tarih-menu" id="msAr' + sayac + id + '" role="dialog" aria-label="' + ad + ' seç"></div></div>'; }
  function gunler(anahtar){
    var K = $('[data-ms-gunler]'), D = $('[data-ms-duzenle]'); if (!K) return; K.hidden = !liste; D.setAttribute('aria-expanded', liste); $('span', D).textContent = liste ? 'Listeyi Kapat' : 'Saatleri Düzenle'; $$('.kb-tarih-menu[id^="msAr"]').forEach(function(m){ m.remove(); }); sayac++; if (!liste) { K.innerHTML = ''; return; }
    K.innerHTML = H.gunler.map(function(G, g){
      var a = g === acikGun, A = calisan(g);
      return '<div class="ms-gun' + (a ? ' is-acik' : '') + (A.length ? '' : ' is-kapali') + '" data-ms-gunu="' + g + '"><button type="button" class="ms-gun-bas" aria-expanded="' + a + '" data-ms-ac="' + g + '"><b>' + GUN[g] + '</b><span>' + (A.length ? A.map(function(x){ return '<span>' + aralik(x[0], x[1]) + '</span>'; }).join('') : 'Kapalı') + '</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><button type="button" class="gk-dugme" data-ms-kopya="' + g + '" aria-haspopup="dialog" aria-expanded="false" aria-label="Kopyala: ' + GUN[g] + ' saatleri" title="Bu günün saatlerini kopyala"><i class="fa-solid fa-copy" aria-hidden="true"></i></button>' +
        (a ? '<div class="ms-gun-ic">' + A.map(function(x, i){ return '<div class="ms-ar">' + saatAlan('b' + i, x[0], GUN[g] + ' ' + (i + 1) + '. aralık başlangıcı') + '<span aria-hidden="true">–</span>' + saatAlan('t' + i, x[1], GUN[g] + ' ' + (i + 1) + '. aralık bitişi') + '<button type="button" class="ia-btn danger" data-ms-ar-sil="' + i + '" aria-label="' + aralik(x[0], x[1]) + ' aralığını kaldır" title="Aralığı kaldır"><i class="fa-solid fa-trash" aria-hidden="true"></i></button></div>'; }).join('') + (A.some(function(x){ return x[1] - x[0] < H.sure; }) ? '<p class="fhint">' + H.sure + ' dakikadan kısa aralıkta saat açılmaz.</p>' : '') +
        '<div class="ms-gun-alt"><button type="button" class="btn btn-ghost btn-sm" data-ms-ar-ekle><i class="fa-solid fa-plus" aria-hidden="true"></i>Aralık Ekle</button></div></div>' : '') + '</div>';
    }).join(''); if (window.kbKur) window.kbKur(K); var f = anahtar && $(anahtar, K); if (f) f.focus({ preventScroll: true });
  }
  function listeyeGit(){ var r = $('[data-ms-gunler]').getBoundingClientRect(), kb = $('.kb-kaydet').getBoundingClientRect(), f = Math.min(r.bottom + 12 - Math.min(innerHeight, kb.top), r.top - 150); if (f > 0) window.scrollBy({ top: f, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); }
  /* son düzenlenen aralık geçerlidir: üstüne geldiği aralıkların yerini alır, bitişik olanla birleşir */
  function aralikKoy(g, A, yeni, anahtar){ if (yeni) A = A.filter(function(x){ return x === yeni || x[1] <= yeni[0] || x[0] >= yeni[1]; }); iz(); aralikYaz(g, birlestir(A)); birak(); sabit('[data-ms-gunler]', function(){ ciz(); gunler(anahtar); }); kirlet(); duyur(GUN[g] + ' ' + (A.length ? A.map(function(x){ return aralik(x[0], x[1]); }).join(', ') : 'kapalı')); }
  /* hazır saate dokununca hemen uygulanır; ayrıca Uygula'ya basmak gerekmez */
  window.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('.kb-tarih-menu[id^="msAr"] [data-hizli]'), m = b && b.closest('.kb-tarih-menu'); if (m) setTimeout(function(){ var u = $('[data-kt="tamam"]', m); if (u) u.click(); }, 0); }, true);
  document.addEventListener('change', function(e){
    var x = e.target; if (!x.closest) return;
    if (x.matches('[data-ms-ar]')) { /* bitiş başlangıcı geçmezse aralığın uzunluğu korunur */
      e.stopPropagation(); var g = +x.closest('[data-ms-gunu]').getAttribute('data-ms-gunu'), k = x.getAttribute('data-ms-ar'), A = calisan(g), a = A[+k.slice(1)], v = T.dk(x.getAttribute('data-deger')), uz; if (v == null || !a) { gunler(); return; } uz = a[1] - a[0];
      if (k.charAt(0) === 'b') { a[0] = v; if (a[1] <= v) a[1] = Math.min(1439, v + uz); } else { a[1] = v; if (a[0] >= v) a[0] = Math.max(0, v - uz); } if (a[1] <= a[0]) { gunler(); return; }
      var si = birlestir(A.filter(function(y){ return y === a || y[1] <= a[0] || y[0] >= a[1]; })).map(function(y){ return y[0] <= a[0] && y[1] >= a[1]; }).indexOf(true); aralikKoy(g, A, a, '[data-ms-ar="' + k.charAt(0) + si + '"] .kb-tarih-btn');
    }
    else if (x === iE) elle();
    else if (x.matches('[data-ms-sekil]')) { sekil(); birak(); ciz(); }
    else if (x === iY) H.yer = iY.value.trim();
  });

  /* ---------- seans süresi, boşluk ---------- */
  function ayarYaz(){ var v = H.sure + '-dk', L = sS && sureler(); if (sS) { var var_ = L.indexOf(v) >= 0; secimYaz(sS, var_ ? v : 'elle'); elleGoster(!var_); if (iE) iE.value = H.sure; } if (sB) secimYaz(sB, H.bosluk ? H.bosluk + '-dk' : 'yok', H.bosluk ? H.bosluk + ' dk' : 'Yok'); }
  function sureler(){ var m = $('.kb-secim-btn', sS), L = $('.kb-secim-liste', sS) || $('#' + m.getAttribute('data-acilir')); return $$('button[data-deger]', L).map(function(x){ return x.getAttribute('data-deger'); }); }
  function elleGoster(a){ var r = iE && iE.closest('.frow'); if (r) r.hidden = !a; }
  function sureAyar(n){ if (n === H.sure) return; iz(); var eski = H.sure + '-dk'; $$('.kb-secim[data-ms-kanal-sure]').forEach(function(k){ if (k.getAttribute('data-deger') === eski) secimYaz(k, n + '-dk', n + ' dk'); }); H.sure = n; birak(); ciz(); kirlet(); duyur('Saatler ' + n + ' dakikalık'); }
  function elle(){ var n = Math.round(+iE.value); if (!(n >= 10 && n <= 240)) { bildir('Süre 10 ile 240 dakika arasında olmalı', null, 'uyari'); iE.value = H.sure; return; } iE.value = n; sureAyar(n); }
  document.addEventListener('kb-secim', function(e){
    if (e.target === sS) { var v = sS.getAttribute('data-deger'); if (v === 'elle') { elleGoster(true); if (iE) { iE.value = H.sure; iE.focus(); iE.select(); } } else { elleGoster(false); sureAyar(parseInt(v, 10)); } }
    else if (e.target === sB) { var b = parseInt(sB.getAttribute('data-deger'), 10) || 0; if (b !== H.bosluk) { iz(); H.bosluk = b; birak(); ciz(); kirlet(); } }
  });

  /* ---------- düğmeler ---------- */
  function menuKapat(){ var m = $('.ms-hazir [data-acilir]'); if (m && m.getAttribute('aria-expanded') === 'true') m.click(); }
  /* kaynak gün satırın kendisi; hedef küçük menüde seçilir ve anında uygulanır. Planlı seanslar yerinde kalır */
  function kopyala(g){
    function yenile(){ birak(); sabit('[data-ms-gunler]', function(){ ciz(); gunler(); }); kirlet(); }
    window.kbGunKopya.ac({ dugme: function(){ return $('[data-ms-kopya="' + g + '"]'); }, gun: g, al: function(){ return JSON.stringify(H.gunler); },
      uygula: function(L){ iz(); L.forEach(function(x){ H.gunler[x] = JSON.parse(JSON.stringify(H.gunler[g])); }); yenile(); },
      koy: function(hal, L){ var E = JSON.parse(hal); iz(); L.forEach(function(x){ H.gunler[x] = E[x]; }); yenile(); } });
  }
  function pencereGun(P){ return $$('[data-hk-gunler] input:checked', P).map(function(x){ return +x.value; }); }
  function kapat(P){ var k = $('[data-kapat]', P); if (window.kbKapat) window.kbKapat(); else if (k) k.click(); }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-ms-ac],[data-ms-ar-ekle],[data-ms-ar-sil],[data-ms-kopya],[data-ms-kopya-ac],[data-ms-geri],[data-ms-duzenle],[data-ms-pencere],[data-ms-yap],[data-ms-vazgec],[data-ms-yer-ac],[data-ms-sec],[data-ms-uygula],[data-ms-kayitli],[data-ms-hazir]'); if (!b) return;
    function v(a){ return b.hasAttribute('data-ms-' + a); }
    var P = b.closest('.kb-cekmece, .kb-pencere'), g, A;
    if (v('ac')) { g = +b.getAttribute('data-ms-ac'); acikGun = acikGun === g ? -1 : g; gunler('[data-ms-ac="' + g + '"]'); }
    else if (v('duzenle')) { liste = !liste; if (!liste) acikGun = -1; gunler(); if (liste) listeyeGit(); }
    else if (v('pencere')) { menuKapat(); window.kbAc(b.getAttribute('data-ms-pencere'), 'pencere'); }
    else if (v('ar-ekle')) { g = acikGun; A = calisan(g); var bos = cikar([[480, 1320]], A).filter(function(x){ return x[1] - x[0] >= H.sure; }), s = A.length ? A[A.length - 1][1] : 0, y = !A.length ? [540, 1020] : null; if (!y) { var sn = bos.filter(function(x){ return x[0] >= s; })[0]; y = sn ? (sn[1] - sn[0] >= 60 + H.sure ? [sn[0] + 60, Math.min(sn[1], sn[0] + 240)] : sn) : bos[0]; } if (!y) { bildir('Bu günde boş saat kalmadı', null, 'uyari'); return; } A.push(y); aralikKoy(g, A, null, '[data-ms-ar-ekle]'); }
    else if (v('ar-sil')) { g = acikGun; A = calisan(g); A.splice(+b.getAttribute('data-ms-ar-sil'), 1); aralikKoy(g, A, null, '[data-ms-ar-ekle]'); }
    else if (v('kopya')) kopyala(+b.getAttribute('data-ms-kopya'));
    else if (v('kopya-ac')) { menuKapat(); liste = true; acikGun = -1; gunler('[data-ms-kopya="0"]'); listeyeGit(); bildir('Kopyalamak istediğin günün yanındaki simgeye dokun'); }
    else if (v('geri')) geriAl();
    else if (v('yap')) { var L = secili(); birak(); capa = null; turYaz(L, b.getAttribute('data-ms-yap')); }
    else if (v('vazgec')) { birak(); capa = null; }
    else if (v('yer-ac')) { birak(); var p = iY.closest('.sa-form-panel'), t = p && $('[data-panel="' + p.id + '"]'); if (t) t.click(); iY.focus(); }
    else if (v('sec')) { var l = b.getAttribute('data-ms-sec').split(','); $$('[data-hk-gunler] input', P).forEach(function(x){ x.checked = l.indexOf(x.value) >= 0; }); }
    else if (v('uygula')) {
      var d = function(a){ var x = $('[data-hk="' + a + '"]', P); return x ? x.getAttribute('data-deger') || '' : ''; }, gn = pencereGun(P), bs = T.dk(d('bas')), bt = T.dk(d('bit')), ar = T.dk(d('ara')), kl = ($('[data-hk-kalan]', P) || {}).checked, tr = d('tur') || ilkTur();
      if (!gn.length || bs == null || bt == null || bt <= bs) { bildir(gn.length ? 'Bitiş, başlangıçtan sonra olmalı' : 'En az bir gün seç', null, 'uyari'); return; }
      var pr = ar == null ? [[bs, bt]] : cikar([[bs, bt]], [[ar, ar + 60]]); iz();
      gn.forEach(function(x){ var G = H.gunler[x]; if (kl) { G.acik = []; G.aralik = pr.map(function(p){ return p.slice(); }); } else G.aralik = birlestir(G.aralik.concat(pr)); pr.forEach(function(p){ boya(x, p[0], p[1], tr); }); });
      kapat(P); birak(); ciz(); gunler(); kirlet(); bildir(gn.length + ' günde ' + aralik(bs, bt) + ' açıldı', geriAl);
    }
    else if (v('hazir')) { /* açık saatlerin şekli korunur, yeni saatler yanındakinin şeklini alır */
      var hz = b.getAttribute('data-ms-hazir').split('|'), hd = hz[0].split(',').map(Number), ha = hz[1].split(',').map(function(x){ return x.split('-').map(T.dk); }); iz();
      H.gunler.forEach(function(G, i){ aralikYaz(i, hd.indexOf(i) >= 0 ? ha.map(function(x){ return x.slice(); }) : []); }); menuKapat(); acikGun = -1; birak(); ciz(); gunler(); kirlet(); bildir(b.textContent.trim() + ' uygulandı', geriAl);
    }
    else if (v('kayitli')) window.kbOnay({ baslik: 'Kaydedilmiş düzene dönülsün mü?', metin: 'Kaydetmediğin değişiklikler silinir.', evet: 'Geri Dön', ikon: 'fa-rotate-left', evetIs: function(){ window.kbGecisOnayli = true; location.reload(); } });
  });

  /* ---------- kaydet ---------- */
  window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b || !F) return;
    if (window.kbEksikler && window.kbEksikler(F).length) return; birak();
    var D = {}; alanlar().forEach(function(a){ var x = a[1]; D[a[0]] = x.type === 'checkbox' ? x.checked : x.matches('.kb-secim') ? [x.getAttribute('data-deger'), ($('.ks-deger', x) || {}).textContent || ''] : x.value; });
    if (iY) H.yer = iY.value.trim(); T.form(D); T.haftaYaz({ sure: H.sure, bosluk: H.bosluk, yer: H.yer, online: H.online, yuz: H.yuz, gunler: H.gunler.map(gunYaz) }); YIGIN = []; ciz();
  }, true);
  /* acik: çalışma aralığının içindeki saatler · gizli: aralık daraltılınca görünmeyen saatler (aralık yeniden genişleyince şekliyle döner) */
  function gunYaz(G){
    var ic = [], dis = []; function s(a){ return a.map(function(v){ return +v === v ? T.saat(v) : v; }); }
    G.acik.forEach(function(x){ var D = cikar([[x[0], x[1]]], G.aralik); D.forEach(function(p){ dis.push([p[0], p[1], x[2]]); }); cikar([[x[0], x[1]]], D).forEach(function(p){ ic.push([p[0], p[1], x[2]]); }); });
    var R = { aralik: G.aralik.map(s), acik: ic.map(s) }; if (dis.length) R.gizli = dis.map(s); return R;
  }

  kur(); sekil(); ayarYaz(); ciz(); gunler();
  /* başka sekmede seans kaydedilirse dolu saatler yenilenir */
  window.addEventListener('storage', function(){ setTimeout(ciz, 0); });
})();
