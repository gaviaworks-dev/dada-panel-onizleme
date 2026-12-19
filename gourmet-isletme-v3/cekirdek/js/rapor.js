/* Rapor çekirdeği · kaynak: ortak-v3/rapor/rapor.js (panel kopyaları elle değiştirilmez; `node ortak-v3/rapor/uret.cjs` dağıtır)
   Veri: assets/ornek-raporlar/veri.js (window.RAPOR). Ekran, PDF ve CSV aynı hesap işlevlerinden geçer.
   RP.hesap.*    tarih, toplam, dağıtım (en büyük kalan: satırlar toplamı tutar), reklam raporu
   RP.cizgi/sutun  bağımlılıksız SVG grafik: eksen, birim, üzerine gelme/dokunma/ok tuşlarıyla değer, tablo karşılığı
   [data-rp="…"]  sayfa türü: sistem · site · katalog · envanter · disa · performans · rapor · raporlar
   Reklam veren kipi (RAPOR.verenKipi, yalnız reklam veren paneli): veride tek markanın kayıtları vardır; adresteki rapor listede yoksa
   hiçbir rapor açılmaz, "Kreatif" yerine "Reklam görseli" yazar. Yönetim panelinde kip kapalıdır, davranış değişmez. */
(function(){
  'use strict';
  var RP = window.RP = {}, R = function(){ return window.RAPOR || {}; };
  var AY = ['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'], AYU = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN = ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'], GUNU = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
  var esc = RP.esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var $ = function(s, k){ return (k || document).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  var KIP = RP.verenKipi = function(){ return !!R().verenKipi; }, GOR = RP.gorselAdi = function(){ return KIP() ? 'Reklam görseli' : 'Kreatif'; };
  /* reklam verene görünen dil: kampanya → reklam, kreatif → reklam görseli. Kayıt adlarına dokunmaz; yönetimde metin olduğu gibi kalır. */
  RP.soz = function(m){
    if(!KIP() || !/kampanya|kreatif/i.test(m)) return m;
    var ad = [], bh = function(k, y){ return k === k.toLocaleUpperCase('tr-TR') && k !== k.toLocaleLowerCase('tr-TR') ? y.charAt(0).toLocaleUpperCase('tr-TR') + y.slice(1) : y; };
    (R().reklam.kampanyalar || []).forEach(function(K){ [K.ad].concat((K.kreatif || []).map(function(k){ return k.ad; })).forEach(function(a){ if(/kampanya|kreatif/i.test(a) && m.indexOf(a) > -1){ ad.push(a); m = m.split(a).join('\u0001' + (ad.length - 1) + '\u0001'); } }); });
    m = m.replace(/Kampanya(?:nın)? başından/g, 'Yayın başından').replace(/kampanya(?:nın)? başından/g, 'yayın başından')
      .replace(/([Kk])ampanya(sı|nın|yı|yla|ya(?![a-zçğıöşü]))?/g, function(_, k, e){ return bh(k, 'reklam') + (e ? e.slice(1) : ''); }).replace(/KAMPANYA/g, 'REKLAM')
      .replace(/([Kk])reatif(lerin|leri|ler|inin|ini|in|i)?/g, function(_, k, e){ return bh(k, 'reklam görsel') + ({ lerin:'lerinin', leri:'lerini', ler:'leri', inin:'inin', ini:'ini', 'in':'inin', i:'ini' }[e] || 'i'); }).replace(/KREATİF/g, 'REKLAM GÖRSELİ');
    return m.replace(/\u0001(\d+)\u0001/g, function(_, i){ return ad[+i]; });
  };
  RP.sozHtml = function(h){ return KIP() ? String(h).replace(/(^|>)([^<]+)/g, function(_, a, t){ return a + RP.soz(t); }) : h; };
  function sozKur(kap){
    var isle = function(d){ if(d.nodeType === 3){ var y = RP.soz(d.nodeValue); if(y !== d.nodeValue) d.nodeValue = y; return; } if(d.nodeType !== 1) return; ['aria-label', 'title'].forEach(function(a){ var v = d.getAttribute(a), y = v && RP.soz(v); if(v && y !== v) d.setAttribute(a, y); }); Array.prototype.forEach.call(d.childNodes, isle); };
    isle(kap); new MutationObserver(function(L){ L.forEach(function(x){ if(x.type === 'characterData') isle(x.target); else Array.prototype.forEach.call(x.addedNodes, isle); }); }).observe(kap, { childList:true, subtree:true, characterData:true });
  }

  /* ---------- tarih (gün numarası, UTC) ---------- */
  var gun = RP.gun = function(s){ var p = String(s).slice(0, 10).split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); };
  var tar = function(g){ return new Date(g * 864e5); };
  var iso = RP.iso = function(g){ return tar(g).toISOString().slice(0, 10); };
  var ikiH = function(n){ return (n < 10 ? '0' : '') + n; };
  var hg = RP.hg = function(g){ return (tar(g).getUTCDay() + 6) % 7; };
  var trT = RP.tarih = function(g){ var d = tar(g); return ikiH(d.getUTCDate()) + '.' + ikiH(d.getUTCMonth() + 1) + '.' + d.getUTCFullYear(); };
  var kT = RP.kisaTarih = function(g){ var d = tar(g); return d.getUTCDate() + ' ' + AY[d.getUTCMonth()]; };
  RP.uzunTarih = function(g){ var d = tar(g); return d.getUTCDate() + ' ' + AYU[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
  RP.aralik = function(a, b){ return a === b ? trT(a) : trT(a) + ' – ' + trT(b); };
  RP.gunAdi = function(g, uzun){ return (uzun ? GUNU : GUN)[hg(g)]; };
  RP.GUNLER = GUNU;
  var bugun = RP.bugun = function(){ var n = window.kbSimdi ? window.kbSimdi() : (function(){ var d = new Date(); return { y:d.getFullYear(), a:d.getMonth(), g:d.getDate() }; })(); return Math.round(Date.UTC(n.y, n.a, n.g) / 864e5); };

  /* ---------- sayı biçimi ---------- */
  var sayi = RP.sayi = function(n, b){ return n == null || isNaN(n) ? '—' : Number(n).toLocaleString('tr-TR', { minimumFractionDigits: b || 0, maximumFractionDigits: b || 0 }); };
  var yuzde = RP.yuzde = function(n, b){ return n == null || isNaN(n) ? '—' : '%' + sayi(n, b == null ? 1 : b); };
  var kisa = RP.kisa = function(n){ if(n == null) return '—'; var m = Math.abs(n), k = function(v, e){ return (Math.round(v * 10) / 10).toLocaleString('tr-TR') + e; }; return m >= 1e6 ? k(n / 1e6, ' Mn') : m >= 1e4 ? k(n / 1e3, ' B') : m >= 10 || m === Math.round(m) ? sayi(Math.round(n)) : (Math.round(n * 100) / 100).toLocaleString('tr-TR'); };
  var sure = function(s){ s = Math.round(s); var d = Math.floor(s / 60); return d ? d + ' dk ' + (s % 60 ? s % 60 + ' sn' : '') : s + ' sn'; };
  var bicim = RP.bicim = function(v, tip){ if(v == null || isNaN(v)) return '—'; return tip === 'yuzde' ? yuzde(v) : tip === 'yuzde2' ? yuzde(v, 2) : tip === 'sure' ? sure(v).trim() : tip === 'saat' ? sayi(v, 1) + ' sa' : tip === 'tl' ? '₺' + sayi(v) : tip === 'ondalik' ? sayi(v, 1) : tip === 'puan' ? sayi(v, 2) : sayi(v); };
  var eksenBicim = function(v, tip){ return tip === 'yuzde' || tip === 'yuzde2' ? '%' + (Math.round(v * 100) / 100).toLocaleString('tr-TR') : tip === 'sure' ? (v >= 60 ? (Math.round(v / 6) / 10).toLocaleString('tr-TR') + ' dk' : v + ' sn') : tip === 'tl' ? '₺' + kisa(v) : kisa(v); };

  /* ---------- hesap ---------- */
  var H = RP.hesap = {};
  function gur(s){ var h = 2166136261; for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 1540483477); h ^= h >>> 15; return (h >>> 0) / 4294967296; }
  H.gur = gur;
  /* toplamı tutan tam sayı dağıtımı (en büyük kalan) */
  var dagit = H.dagit = function(toplam, agirlik){
    var s = agirlik.reduce(function(a, b){ return a + b; }, 0); if(!s || !toplam) return agirlik.map(function(){ return 0; });
    var ham = agirlik.map(function(w){ return toplam * w / s; }), al = ham.map(Math.floor), kal = toplam - al.reduce(function(a, b){ return a + b; }, 0);
    ham.map(function(v, i){ return [v - al[i], i]; }).sort(function(a, b){ return b[0] - a[0] || a[1] - b[1]; }).slice(0, kal).forEach(function(x){ al[x[1]]++; });
    return al;
  };
  var REF = gun('2026-12-01'), sin = function(x, a, b){ return Math.max(a, Math.min(b, x)); };
  var egim = function(b, g){ return Math.pow(1 + (b || 0), sin((g - REF) / 30, -12, 4)); };
  var HAFTA = [1, .97, .98, 1, 1.02, 1.08, 1.1];
  var ilkGun = function(o){ return gun(o.ilk || R().ilk || '2026-03-01'); };
  /* ölçünün bir günkü değeri; ölçüm başlamadan önce null */
  H.gunluk = function(o, g, kat){
    if(g < ilkGun(o)) return null;
    var h = (o.h || R().hafta || HAFTA)[hg(g)], oy = o.oy == null ? .07 : o.oy, v = o.taban * (o.tip && /sure|puan|ondalik|saat/.test(o.tip) ? 1 + (h - 1) * .25 : h) * egim(o.b, g) * (1 + (gur(o.id + g) - .5) * 2 * oy);
    if(o.ort) return v; v *= kat == null ? 1 : kat; return v < 5 ? Math.floor(v + gur(o.id + 'k' + g)) : Math.round(v);
  };
  H.seri = function(tum, o, a, b, kat){
    var c = [], g, p, q;
    if(o.oran){ p = H.seri(tum, tum[o.oran[0]], a, b, kat); q = H.seri(tum, tum[o.oran[1]], a, b, kat); for(g = 0; g < p.length; g++) c.push(p[g] == null || !q[g] ? null : p[g] / q[g] * (o.carpan || 100)); return c; }
    for(g = a; g <= b; g++) c.push(H.gunluk(o, g, kat)); return c;
  };
  H.toplam = function(tum, o, a, b, kat){
    if(o.oran){ var p = H.toplam(tum, tum[o.oran[0]], a, b, kat), q = H.toplam(tum, tum[o.oran[1]], a, b, kat); return p == null || !q ? null : p / q * (o.carpan || 100); }
    if(o.fark){ var fa = H.toplam(tum, tum[o.fark[0]], a, b, kat), fb = H.toplam(tum, tum[o.fark[1]], a, b, kat); return fa == null || fb == null ? null : fa - fb; }
    if(a < ilkGun(o)) return null;
    var s = 0, n = 0; for(var g = a; g <= b; g++){ var v = H.gunluk(o, g, kat); if(v != null){ s += v; n++; } }
    return !n ? null : o.ort ? s / n : s;
  };
  H.karsi = function(a, b, kip){ if(kip === 'yok') return null; if(kip === 'yil'){ var f = function(g){ var d = tar(g); return Math.round(Date.UTC(d.getUTCFullYear() - 1, d.getUTCMonth(), d.getUTCDate()) / 864e5); }; return [f(a), f(b)]; } var n = b - a + 1; return [a - n, a - 1]; };
  /* değişim: {y: yön, m: metin}; önceki yoksa ya da çok azsa yüzde verilmez */
  H.degisim = function(v, o, tip){
    if(v == null) return { y:'flat', m:'Ölçüm yok' };
    if(o == null) return { y:'flat', m:'Önceki dönem ölçülmedi', yok:1 };
    if(/yuzde/.test(tip || '')){ var f = Math.round((v - o) * (tip === 'yuzde2' ? 100 : 10)) / (tip === 'yuzde2' ? 100 : 10); return { y: f > 0 ? 'up' : f < 0 ? 'down' : 'flat', m: f === 0 ? 'Değişmedi' : (f > 0 ? '+' : '−') + sayi(Math.abs(f), tip === 'yuzde2' ? 2 : 1) + ' puan', d:f }; }
    if(!/sure|puan|ondalik|saat/.test(tip || '') && o < 20) return { y:'flat', m:'Karşılaştırmaya yetmeyen veri', az:1 };
    if(o > 0 && v / o >= 10) return { y:'up', m:sayi(v / o, 1) + ' katı', d:(v - o) / o * 100 };
    var y = (v - o) / o * 100, r = Math.round(y * 10) / 10; return { y: r > 0 ? 'up' : r < 0 ? 'down' : 'flat', m: r === 0 ? 'Değişmedi' : (r > 0 ? '+' : '−') + '%' + sayi(Math.abs(r), 1), d:r };
  };
  /* kırılım tablosu: kapalı tabloda satırlar toplamı tutar; açık tabloda (ilk N) pay toplamın payıdır */
  H.tablo = function(tum, T, a, b, kat){
    var orta = (a + b) / 2, w = T.satir.map(function(s){ return s[2] * egim(s[3], orta); }), M = H.toplam(tum, tum[T.olcu[0]], a, b, kat);
    if(M == null) return null;
    var ana = T.kapali ? dagit(M, w) : w.map(function(x){ return Math.round(M * x); }), kolon = [ana];
    T.olcu.slice(1).forEach(function(id, k){
      var o = tum[id], m = H.toplam(tum, o, a, b, kat), c = T.satir.map(function(s){ return (s[4] || [])[k]; }).map(function(x){ return x == null ? 1 : x; });
      if(o.fark){ var f0 = kolon[T.olcu.indexOf(o.fark[0])], f1 = kolon[T.olcu.indexOf(o.fark[1])]; kolon.push(f0.map(function(x, i){ return x == null || f1[i] == null ? null : x - f1[i]; })); return; }
      if(o.oran && o.satirOrani && T.olcu.indexOf(o.oran[0]) > -1){ var pd = H.toplam(tum, tum[o.oran[1]], a, b, kat); kolon.push(kolon[T.olcu.indexOf(o.oran[0])].map(function(x){ return x == null || !pd ? null : x / pd * (o.carpan || 100); })); return; }
      if(m == null){ kolon.push(c.map(function(){ return null; })); return; }
      if(o.ort || o.oran){ var sw = 0, sc = 0; w.forEach(function(x, i){ sw += x; sc += x * c[i]; }); var or = T.kapali ? sc / sw : 1; kolon.push(c.map(function(x){ return m * x / or; })); }
      else kolon.push(T.kapali ? dagit(m, w.map(function(x, i){ return x * c[i]; })) : w.map(function(x, i){ return Math.round(m * x * c[i]); }));
    });
    return { toplam:M, satir: T.satir.map(function(s, i){ return { ad:s[0], alt:s[1], git:s[5], v:kolon.map(function(k){ return k[i]; }) }; }) };
  };

  /* ---------- reklam raporu (PDF, CSV ve ekran aynı nesneyi okur) ---------- */
  var RK = function(){ return R().reklam; };
  H.kampanya = function(id){ return RK().kampanyalar.filter(function(k){ return k.id === id; })[0]; };
  var top4 = function(){ return { s:0, g:0, t:0, d:0 }; }, ekle = function(h, o){ h.s += o.s; h.g += o.g; h.t += o.t; h.d += o.d; return h; };
  H.kreatifTop = function(kr, K, a, b){ var t = top4(), i0 = gun(K.ilk); for(var g = Math.max(a, i0); g <= b; g++){ var i = g - i0; if(i < kr.g.length){ t.s += kr.s[i]; t.g += kr.g[i]; t.t += kr.t[i]; t.d += kr.d[i]; } } return t; };
  H.ctr = function(o){ return o.g ? o.t / o.g * 100 : null; };
  /* dağılım: satırlar dönem toplamını tutar; tıklama ayrıca dağıtılır */
  H.kirilim = function(top, dizi){
    var w = dizi.map(function(x){ return x[2]; }), g = dagit(top.g, w), s = dagit(top.s, w), d = dagit(top.d, w), t = dagit(top.t, dizi.map(function(x, i){ return g[i] * (x[3] == null ? 1 : x[3]); }));
    return dizi.map(function(x, i){ return { ad:x[0], alt:x[1] || '', s:s[i], g:g[i], t:t[i], d:d[i], ek:x[4] }; }).filter(function(x){ return x.g || x.t; }).sort(function(p, q){ return (p.ad === 'Diğer') - (q.ad === 'Diğer') || q.g - p.g; });
  };
  /* kampanya toplamı (sunucusu yalnız kampanya başına gösterim ve tıklama tutan marka): dönem, gün ve kırılım yok */
  H.gunSay = function(k, b){ return Math.max(0, Math.min(b, gun(k.bit)) - gun(k.bas) + 1); };
  H.toplamRapor = function(kid, bas, bit){
    var K = H.kampanya(kid), RKL = RK(), b = gun(bit), hz = RKL.raporlar.filter(function(r){ return r.kampanya === kid && r.bit === bit; })[0];
    var sat = function(k){ var x = hz ? hz.olcum[k.id] : [k.g, k.t], n = H.gunSay(k, b); return { id:k.id, ad:k.ad, alt:k.yer, kod:k.kod, g:x[0], t:x[1], gunler:n, ort: n ? Math.round(x[0] / n) : null, limit:k.limit, bas:gun(k.bas), bit:gun(k.bit), durum:k.durum }; };
    var o = sat(K), L = RKL.kampanyalar.filter(function(k){ return k.veren === K.veren; }).map(sat).filter(function(x){ return x.g; }).sort(function(p, q){ return q.g - p.g; }), tp = L.reduce(function(s, x){ s.g += x.g; s.t += x.t; return s; }, { g:0, t:0 }), hp = RKL.kampanyalar.map(sat).reduce(function(s, x){ s.g += x.g; s.t += x.t; return s; }, { g:0, t:0 }), m = [];
    o.ctr = H.ctr(o); o.limitOran = o.limit ? o.g / o.limit * 100 : null; tp.ctr = H.ctr(tp);
    if(o.g){
      if(o.limit) m.push(o.g >= o.limit ? ['Gösterim limiti doldu.', sayi(o.limit) + ' gösterimin tamamı kullanıldı.'] : ['Gösterim limiti sürüyor.', sayi(o.limit) + ' gösterimin ' + yuzde(o.limitOran, 0) + ' kadarı kullanıldı; ' + sayi(o.limit - o.g) + ' gösterim kaldı.']);
      m.push(['Günlük ortalama:', sayi(o.ort) + ' gösterim. Kampanya ' + o.gunler + (o.bit > b ? ' gündür yayında.' : ' gün yayında kaldı.')]);
      if(!KIP()){ /* bütün kampanyaların ortalaması yalnız yönetimde */ var of = H.ctr(hp), f = of ? o.ctr / of * 100 - 100 : 0; m.push(['CTR ' + yuzde(o.ctr, 2) + '.', Math.abs(f) < 3 ? R().ad + '’teki bütün kampanyaların ortalamasına yakın (' + yuzde(of, 2) + ').' : R().ad + '’teki bütün kampanyaların ortalaması ' + yuzde(of, 2) + '; bu kampanya ' + yuzde(Math.abs(f), 0) + ' daha ' + (f > 0 ? 'yüksek.' : 'düşük.')]); }
      if(L.length > 1) m.push([K.veren + ' toplamı:', L.length + ' kampanyada ' + sayi(tp.g) + ' gösterim ve ' + sayi(tp.t) + ' tıklama.']);
    }
    return { toplam:1, kampanya:K, veren:K.veren, ad:K.ad, kod:K.kod, bas:gun(K.bas), bit:b, ozet:o, liste:L, listeTop:tp, maddeler:m };
  };
  H.rapor = function(kid, bas, bit){
    if(RK().toplam) return H.toplamRapor(kid, bas, bit);
    var K = H.kampanya(kid), RKL = RK(), a = gun(bas), b = gun(bit), n = b - a + 1, o = H.karsi(a, b, 'onceki'), i0 = gun(K.ilk), i, g;
    var top = top4(), on = top4(), kr = K.kreatif.map(function(k){ var t = H.kreatifTop(k, K, a, b), ilk = null, son = null; for(i = Math.max(0, a - i0); i <= b - i0 && i < k.g.length; i++) if(k.g[i]){ if(ilk == null) ilk = i + i0; son = i + i0; } ekle(top, t); ekle(on, H.kreatifTop(k, K, o[0], o[1])); t.ad = k.ad; t.alan = k.alan; t.kod = k.kod; t.boy = k.boy; t.ilk = ilk; t.son = son; return t; }).filter(function(k){ return k.g || k.s; });
    var yer = {}; kr.forEach(function(k){ var A = RKL.alanlar[k.alan]; ekle(yer[k.alan] = yer[k.alan] || { s:0, g:0, t:0, d:0, ad:A[0], alt:k.alan, sayfa:A[1] }, k); });
    yer = Object.keys(yer).map(function(x){ return yer[x]; }).sort(function(p, q){ return q.g - p.g; });
    var syf = {}; yer.forEach(function(y){ ekle(syf[y.sayfa] = syf[y.sayfa] || { s:0, g:0, t:0, d:0, ad:y.sayfa, alt:'' }, y); });
    syf = Object.keys(syf).map(function(x){ return syf[x]; }).sort(function(p, q){ return q.g - p.g; });
    var gn = [], og = [], sik = K.siklik || 2;
    for(g = a; g <= b; g++){ var t = top4(); K.kreatif.forEach(function(k){ var j = g - i0; if(j >= 0 && j < k.g.length) ekle(t, { s:k.s[j], g:k.g[j], t:k.t[j], d:k.d[j] }); }); t.gun = g; t.tekil = t.g ? Math.max(1, Math.round(t.g / sik)) : 0; gn.push(t); }
    for(g = o[0]; g <= o[1]; g++){ var u = 0, var1 = g >= i0; K.kreatif.forEach(function(k){ var j = g - i0; if(j >= 0 && j < k.g.length) u += k.g[j]; }); og.push(var1 ? u : null); }
    var olculen = gn.filter(function(x){ return x.g; }), tk = olculen.length ? Math.round(olculen.reduce(function(s, x){ return s + x.tekil; }, 0) / olculen.length) : null, D = K.dagilim || RKL.dagilim;
    var oncekiVar = on.g > 0 && o[0] >= i0;
    var ic = (RKL.icerik || []).map(function(x){ var s = syf.filter(function(y){ return y.ad === x.sayfa; })[0]; return { baslik:x.baslik, sutun:x.sutun, yer:x.yer, satir: s ? x.satir.map(function(r){ var gg = Math.round(s.g * r[1]); return { ad:r[0], alt:'', g:gg, t:Math.round(s.t * r[1] * (r[2] || 1)), s:null, d:null }; }).filter(function(r){ return r.g; }) : [] }; });
    var V = { kampanya:K, veren:K.veren, ad:K.ad, kod:K.kod, bas:a, bit:b, gunSayisi:n, obas:o[0], obit:o[1], ozet:top, onceki: oncekiVar ? on : null, oncekiGunluk: oncekiVar ? og : [], gunluk:gn, yerlesim:yer, sayfa:syf, kreatif: kr.sort(function(p, q){ return q.g - p.g; }), icerik:ic,
      cihaz:H.kirilim(top, D.cihaz), kanal:H.kirilim(top, D.kanal), dil:H.kirilim(top, D.dil), uyelik:H.kirilim(top, D.uyelik), konum:H.kirilim(top, D.konum) };
    top.ctr = H.ctr(top); on.ctr = H.ctr(on); top.gorunurluk = top.s ? top.g / top.s * 100 : null; top.tekil = tk; top.siklik = tk ? top.g / olculen.length / tk : null;
    top.hedef = K.hedef ? Math.round(K.hedef[0] * n / K.hedef[1]) : null; if(K.hedef && n === K.hedef[1]) top.hedef = K.hedef[0]; top.hedefOran = top.hedef ? top.g / top.hedef * 100 : null;
    top.takipci = K.takipci == null ? null : Math.round(K.takipci * n / 31); top.bot = Math.round(top.g * (K.bot || .0053014)); top.gosterimsiz = Math.round(top.t * (K.gosterimsiz || .22668));
    if(K.dongusuz || !top.d) top.d = top.d || 0;
    /* etkileşim ve Dada Route satırları (yalnız olan kampanyada) */
    if(K.etkilesim) V.etkilesim = K.etkilesim.map(function(e){ var s = kr.filter(function(k){ return e[2].indexOf(k.kod) > -1; }).reduce(function(m, k){ return m + k.g; }, 0); return { ad:e[0], alt:e[1], sayi:Math.round(s * e[3]) }; }).filter(function(e){ return e.sayi; });
    if(K.rota) V.rota = yer.filter(function(y){ return K.rota[y.alt]; }).map(function(y){ var x = K.rota[y.alt]; return { ad:y.ad, alt:y.alt, g:y.g, t:y.t, ekle:Math.round(y.g * x[0]), durak:Math.round(y.g * x[1]), etki:Math.round(y.g * x[2]) }; });
    if(V.rota && V.rota.length){ var rt = V.rota.reduce(function(m, r){ m.g += r.g; m.t += r.t; m.ekle += r.ekle; m.durak += r.durak; m.etki += r.etki; return m; }, { g:0, t:0, ekle:0, durak:0, etki:0 }); V.rotaTop = rt;
      var hd = K.rotaHedef, dg = dagit(rt.g, hd.map(function(x){ return x[2]; })), dt = dagit(rt.t, hd.map(function(x){ return x[2]; })), de = dagit(rt.ekle, hd.map(function(x){ return x[2]; })), dd = dagit(rt.durak, hd.map(function(x){ return x[2]; })); V.rotaHedef = hd.map(function(x, i){ return { ad:x[0], alt:x[1], g:dg[i], t:dt[i], ekle:de[i], durak:dd[i] }; });
      var ek = dagit(rt.etki, K.oge.map(function(x){ return x[2]; })); V.oge = K.oge.map(function(x, i){ return { ad:x[0], alt:x[1], sayi:ek[i], pay: rt.etki ? ek[i] / rt.etki * 100 : null }; }).filter(function(x){ return x.sayi; }); }
    var hf = [0,0,0,0,0,0,0], hs = [0,0,0,0,0,0,0]; gn.forEach(function(x){ hf[hg(x.gun)] += x.g; hs[hg(x.gun)]++; }); V.hafta = hf.map(function(x, j){ return { ad:GUNU[j], ort: hs[j] ? Math.round(x / hs[j]) : null }; }).filter(function(x){ return x.ort != null; });
    V.maddeler = maddeler(V); return V;
  };
  /* reklam veren paneli · seçili reklamlar, seçili dönem. Her reklam H.rapor ile kendi dağılımından hesaplanır, aynı adlı satırlar toplanır; toplam = reklam toplamlarının toplamı.
     Ölçüm olmayan gün boş kalır (yok:1); hedef yalnız ölçülen günler kadardır. kip: 'yok' → karşılaştırma yok, kiyas: son 28 (yetmezse 7) gün */
  H.toplu = function(KL, a, b, kip){
    var L = KL.map(function(K){ return H.rapor(K.id, iso(a), iso(b)); }), cok = KL.length > 1, V = Object.assign({}, L[0]), n = b - a + 1, g, SY = ['s', 'g', 't', 'd'], o = top4();
    var hep = function(al){ return L.reduce(function(s, v){ return s.concat(v[al] || []); }, []); }, son = function(K){ return gun(K.ilk) + Math.max.apply(null, K.kreatif.map(function(k){ return k.g.length; })) - 1; };
    var birles = function(D, al, say){ var m = {}, S = []; D.forEach(function(r){ var x = m[r[al]]; if(!x){ S.push(m[r[al]] = Object.assign({}, r)); return; } say.forEach(function(z){ if(r[z] != null) x[z] = (x[z] || 0) + r[z]; }); }); return S; }, sirala = function(S){ return S.sort(function(p, q){ return (p.ad === 'Diğer') - (q.ad === 'Diğer') || q.g - p.g; }); };
    var donem = function(x, y){ var t = top4(); KL.forEach(function(K){ K.kreatif.forEach(function(k){ ekle(t, H.kreatifTop(k, K, x, y)); }); }); t.ctr = H.ctr(t); return t; }, ilk = Math.min.apply(null, KL.map(function(K){ return gun(K.ilk); })), sonG = Math.max.apply(null, KL.map(son));
    L.forEach(function(v){ ekle(o, v.ozet); }); o.ctr = H.ctr(o); o.gorunurluk = o.s ? o.g / o.s * 100 : null; ['bot', 'gosterimsiz'].forEach(function(z){ o[z] = L.reduce(function(s, v){ return s + v.ozet[z]; }, 0); });
    o.tekil = cok ? null : L[0].ozet.tekil; o.siklik = cok ? null : L[0].ozet.siklik;   /* aynı kişi iki reklamı da görebilir: tekil toplanmaz */
    var gs = function(K){ return Math.max(0, Math.min(b, son(K)) - Math.max(a, gun(K.ilk)) + 1); }, hd = KL.every(function(K){ return K.hedef; }), hg1 = [];
    for(g = a; g <= b; g++) hg1.push(KL.reduce(function(s, K){ return s + (K.hedef && g >= gun(K.ilk) && g <= son(K) ? K.hedef[0] / K.hedef[1] : 0); }, 0));
    o.hedef = hd ? Math.round(hg1.reduce(function(s, x){ return s + x; }, 0)) || null : null; o.hedefOran = o.hedef ? o.g / o.hedef * 100 : null; V.hedefGunluk = o.hedef ? hg1 : null;
    o.takipci = KL.some(function(K){ return K.takipci != null; }) ? KL.reduce(function(s, K){ return s + Math.round((K.takipci || 0) * gs(K) / 31); }, 0) : null;
    V.canli = 1; V.coklu = cok; V.ozet = o; V.bas = a; V.bit = b; V.gunSayisi = n; V.kampanyalar = KL.map(function(K, i){ return { ad:K.ad, alt:K.kod, g:L[i].ozet.g, t:L[i].ozet.t }; }).filter(function(x){ return x.g; });
    V.gunluk = L[0].gunluk.map(function(_, i){ var t = top4(), x = a + i; L.forEach(function(v){ ekle(t, v.gunluk[i]); }); t.gun = x; t.tekil = cok ? null : L[0].gunluk[i].tekil; if(!KL.some(function(K){ return x >= gun(K.ilk) && x <= son(K); })) t.yok = 1; return t; });
    V.yerlesim = sirala(birles(hep('yerlesim'), 'alt', SY)); V.sayfa = sirala(birles(hep('sayfa'), 'ad', SY)); ['cihaz', 'kanal', 'dil', 'uyelik', 'konum'].forEach(function(z){ V[z] = sirala(birles(hep(z).map(function(r){ r.anah = r.ad + '|' + r.alt; return r; }), 'anah', SY)); });
    V.kreatif = L.reduce(function(s, v){ return s.concat(v.kreatif.map(function(k){ return cok ? Object.assign({}, k, { reklam:v.ad }) : k; })); }, []).sort(function(p, q){ return q.g - p.g; });
    V.icerik = L[0].icerik.map(function(ic, i){ return Object.assign({}, ic, { satir:birles(L.reduce(function(s, v){ return s.concat(v.icerik[i].satir); }, []), 'ad', ['g', 't']).sort(function(p, q){ return q.g - p.g; }) }); });
    V.etkilesim = birles(hep('etkilesim'), 'ad', ['sayi']); V.rota = birles(hep('rota'), 'alt', ['g', 't', 'ekle', 'durak', 'etki']); V.rotaHedef = birles(hep('rotaHedef'), 'ad', ['g', 't', 'ekle', 'durak']); V.oge = birles(hep('oge'), 'ad', ['sayi']);
    V.rotaTop = V.rota.reduce(function(m, r){ ['g', 't', 'ekle', 'durak', 'etki'].forEach(function(z){ m[z] += r[z]; }); return m; }, { g:0, t:0, ekle:0, durak:0, etki:0 }); V.oge.forEach(function(x){ x.pay = V.rotaTop.etki ? x.sayi / V.rotaTop.etki * 100 : null; });
    var hf = [0,0,0,0,0,0,0], hs = [0,0,0,0,0,0,0]; V.gunluk.forEach(function(x){ if(!x.yok){ hf[hg(x.gun)] += x.g; hs[hg(x.gun)]++; } }); V.hafta = hf.map(function(x, j){ return { ad:GUNU[j], ort: hs[j] ? Math.round(x / hs[j]) : null }; }).filter(function(x){ return x.ort != null; });
    var kr = H.karsi(a, b, kip), e = kr && kr[0] >= ilk ? donem(kr[0], kr[1]) : null; V.karsiz = !kr; V.yil = kip === 'yil'; V.onceki = e && e.g ? e : null; V.oncekiGunluk = []; V.obas = kr ? kr[0] : a; V.obit = kr ? kr[1] : b;
    if(V.onceki) for(g = kr[0]; g <= kr[1]; g++) V.oncekiGunluk.push(donem(g, g).g);
    if(!kr) [28, 7].some(function(k){ var y = Math.min(b, sonG), x = y - k + 1; if(x < a || x - k < ilk) return false; V.kiyas = { gun:k, bu:donem(x, y), once:donem(x - k, x - 1) }; return true; }); if(kr) V.kiyas = null;
    V.maddeler = maddeler(V); return V;
  };
  /* "Bu dönemin özeti": yalnız satırlardan çıkan cümleler (canlı ReklamRaporOzeti kuralları) */
  function maddeler(V){
    var o = V.ozet, m = [], f;
    if(!o.g) return m;
    if(o.hedef){ f = o.g - o.hedef; m.push(f >= 0 ? ['Gösterim hedefi tamamlandı.', sayi(o.hedef) + ' görünür gösterim hedefi ' + (f ? sayi(f) + ' gösterim fazlasıyla ' : '') + 'karşılandı.'] : ['Gösterim hedefi sürüyor.', sayi(o.hedef) + ' görünür gösterim hedefinin ' + yuzde(o.hedefOran, 0) + ' kadarı tamamlandı.']); }
    var y = V.yerlesim[0]; if(y) m.push([y.ad, 'en çok görülen yerleşim oldu. Görünür gösterimde ' + yuzde(y.g / o.g * 100, 0) + ' pay aldı; CTR ' + yuzde(H.ctr(y), 2) + '.']);
    var k = V.kreatif.filter(function(x){ return x.g >= Math.max(30, o.g * .02); }).sort(function(p, q){ return H.ctr(q) - H.ctr(p); })[0]; if(k && V.kreatif.length > 1 && k.t) m.push(['En yüksek CTR:', k.ad + ' (' + V_alan(k) + '), ' + yuzde(H.ctr(k), 2) + '.']);
    var is = [0, 0], so = [0, 0]; V.gunluk.forEach(function(g){ var h = hg(g.gun) > 4 ? so : is; h[0] += g.g; h[1]++; });
    if(is[1] >= 5 && so[1] >= 2){ var p = (so[0] / so[1]) / (is[0] / is[1]) * 100 - 100; if(Math.abs(p) >= 3) m.push(['Hafta sonu ve hafta içi.', 'Cumartesi ve pazar günlük ortalaması, hafta içine göre ' + yuzde(Math.abs(p), 0) + ' daha ' + (p > 0 ? 'yüksek.' : 'düşük.')]); }
    return m;
  }
  function V_alan(k){ return RK().alanlar[k.alan][0]; }
  RP.alanAdi = V_alan;
  RP.kreatifTarih = function(k){ return k.ilk == null ? '—' : RP.aralik(k.ilk, k.son); };

  /* ---------- CSV ---------- */
  var hucre = function(x){ x = x == null ? '' : String(x); if(/^[=+\-@\t]/.test(x) && isNaN(+x.replace(',', '.'))) x = "'" + x; return /[;"\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
  var csv = RP.csv = function(satir){ return '\ufeff' + satir.map(function(s){ return s.map(hucre).join(';'); }).join('\r\n') + '\r\n'; };
  var oranC = function(n){ return n == null ? '' : n.toFixed(2).replace('.', ','); };
  RP.raporCsv = function(V){
    if(V.toplam) return csv([['Reklam veren', V.veren], ['Kampanya', V.ad], ['Kampanya kodu', V.kod], ['Sayım aralığı', RP.aralik(V.bas, V.bit)], ['ÖRNEK VERİ', 'Demo kampanya; gerçek ölçüm değildir.'], [], ['Kampanya', 'Yerleşim', 'Başlangıç', 'Bitiş', 'Durum', 'Yayın günü', 'Gösterim', 'Tıklama', 'CTR %', 'Günlük ortalama gösterim', 'Gösterim limiti']].concat(V.liste.map(function(x){ return [x.ad, x.alt, iso(x.bas), iso(x.bit), x.durum, x.gunler, x.g, x.t, oranC(H.ctr(x)), x.ort, x.limit || '']; }), [['Toplam', '', '', '', '', '', V.listeTop.g, V.listeTop.t, oranC(V.listeTop.ctr), '', '']]));
    var c = [['Reklam veren', V.veren], ['Kampanya', V.ad], ['Kampanya kodu', V.kod], ['Dönem', RP.aralik(V.bas, V.bit)], ['Karşılaştırma', RP.aralik(V.obas, V.obit)], ['ÖRNEK VERİ', (R().ornekNot ? R().ornekNot + '. ' : '') + 'Demo kampanya; gerçek ölçüm değildir.'], [], ['Bölüm', 'Ad', 'Ayrıntı', 'Sunulan', 'Görünür gösterim', 'Döngü gösterimi', 'Tıklama', 'CTR %']], o = V.ozet;
    var yaz = function(b, L){ L.forEach(function(r){ c.push([b, r.ad, r.alt, r.s, r.g, r.d, r.t, oranC(H.ctr(r))]); }); };
    c.push(['Toplam', 'Dönem', '', o.s, o.g, o.d, o.t, oranC(o.ctr)]); if(V.onceki) c.push(['Toplam', 'Önceki dönem', '', V.onceki.s, V.onceki.g, V.onceki.d, V.onceki.t, oranC(V.onceki.ctr)]);
    yaz('Yerleşim', V.yerlesim); yaz('Sayfa türü', V.sayfa); V.icerik.forEach(function(i){ yaz(i.sutun, i.satir); }); yaz('Cihaz', V.cihaz); yaz('Web ve uygulama', V.kanal); yaz('Dil', V.dil); yaz('Konum', V.konum); yaz('Üyelik', V.uyelik);
    yaz('Kreatif', V.kreatif.map(function(k){ return { ad:k.ad, alt:V_alan(k) + ' · ' + k.kod, s:k.s, g:k.g, d:k.d, t:k.t }; }));
    (V.etkilesim || []).forEach(function(e){ c.push(['Etkileşim', e.ad, e.alt, '', '', '', e.sayi, '']); });
    (V.rota || []).forEach(function(r){ c.push(['Dada Route', r.ad, 'Güzergâha Ekle ' + r.ekle + ' · Eklenen durak ' + r.durak + ' · Etkileşim ' + r.etki, '', r.g, '', r.t, oranC(H.ctr(r))]); });
    (V.oge || []).forEach(function(r){ c.push(['Seçenek ve nokta', r.ad, r.alt, '', '', '', r.sayi, '']); });
    c.push(['Elenen', 'Bot imzası ve hız kuralı (olay)', o.bot], ['Elenen', 'Gösterimsiz tıklama (olay)', o.gosterimsiz], [], ['Gün', 'Sunulan', 'Görünür gösterim', 'Döngü gösterimi', 'Tıklama', 'CTR %', 'Günlük tekil']);
    V.gunluk.forEach(function(g){ c.push([iso(g.gun), g.s, g.g, g.d, g.t, oranC(H.ctr(g)), g.tekil]); });
    return csv(c);
  };
  var indir = RP.indir = function(ad, metin, tur){ var b = metin instanceof Blob ? metin : new Blob([metin], { type: tur || 'text/csv;charset=utf-8' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); bildir(ad + ' indirildi'); };
  var bildir = RP.bildir = function(m, t){ if(window.kbBildir) window.kbBildir(m, null, t); };
  RP.slug = function(s){ return s.toLocaleLowerCase('tr-TR').replace(/[çğıöşü]/g, function(c){ return { 'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u' }[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };

  /* ---------- grafik ---------- */
  function olcek(mx){ if(!(mx > 0)) return [0, 1]; var h = mx / 4, u = Math.pow(10, Math.floor(Math.log(h) / Math.LN10 + 1e-9)), ad = [1, 2, 2.5, 5, 10].map(function(c){ return c * u; }).filter(function(c){ return c >= h * (1 - 1e-9); })[0], n = Math.ceil(mx / ad - 1e-9), L = []; for(var i = 0; i <= n; i++) L.push(+(i * ad).toPrecision(12)); return L; }
  /* o: {tur:'cizgi'|'sutun', etiket:[…], uzun:[…], seri:[{ad, v:[…], kesik}], tip, birim, ad, yuk, hedef:bool}  →  SVG metni (w piksel) */
  var svg = RP.svg = function(o, w){
    var hp = [], i; o.seri.forEach(function(s){ s.v.forEach(function(v){ if(v != null) hp.push(v); }); });
    var tam = !/yuzde|puan|ondalik|sure|saat|tl/.test(o.tip || ''), E = olcek(Math.max.apply(null, hp.concat([0]))); if(tam && E[1] % 1){ var ta = Math.ceil(E[1]), em = Math.max.apply(null, hp.concat([1])); E = []; for(i = 0; i < em + ta; i += ta) E.push(i); } /* adet ekseni tam sayıyla ilerler, çizgi kartı aşmaz */ var mx = E[E.length - 1];
    var h = o.yuk || 230, sol = Math.max.apply(null, E.map(function(e){ return eksenBicim(e, o.tip).length; })) * 6.6 + 12, ust = 22, alt = 26, sag = o.ucAd ? 78 : 14, n = o.etiket.length, pw = w - sol - sag, ph = h - ust - alt;
    var sut = o.tur === 'sutun', x = function(i){ return sut ? sol + (i + .5) * pw / n : sol + (n === 1 ? pw / 2 : i * pw / (n - 1)); }, y = function(v){ return ust + ph - v / mx * ph; }, s = '';
    s += '<text class="rpg-birim" x="' + sol + '" y="11">' + esc(o.birim || '') + '</text>';
    E.forEach(function(e){ s += '<line class="' + (e ? 'rpg-izgara' : 'rpg-taban') + '" x1="' + sol + '" x2="' + (w - sag) + '" y1="' + y(e).toFixed(1) + '" y2="' + y(e).toFixed(1) + '"/><text class="rpg-eksen" text-anchor="end" x="' + (sol - 8) + '" y="' + (y(e) + 4).toFixed(1) + '">' + eksenBicim(e, o.tip) + '</text>'; });
    var eniz = Math.max.apply(null, o.etiket.map(function(t){ return String(t).length; })) * 6.4 + 14, adim = Math.max(1, Math.ceil(n * eniz / pw)); if(!sut) [1, 2, 3, 5, 7, 10, 14, 15, 21, 28, 30, 45, 60, 90].some(function(k){ if(k >= adim){ adim = k; return true; } });
    var son = -1e9; for(i = 0; i < n; i += adim){ if(i !== n - 1 && !sut && (n - 1 - i) * pw / (n - 1) < eniz) continue; son = i; s += '<text class="rpg-eksen" text-anchor="' + (!sut && i === 0 && n > 1 ? 'start' : !sut && i === n - 1 && n > 1 && !o.ucAd ? 'end' : 'middle') + '" x="' + x(i).toFixed(1) + '" y="' + (h - 7) + '">' + esc(o.etiket[i]) + '</text>'; }
    if(!sut && n > 1 && son !== n - 1) s += '<text class="rpg-eksen" text-anchor="' + (o.ucAd ? 'middle' : 'end') + '" x="' + x(n - 1).toFixed(1) + '" y="' + (h - 7) + '">' + esc(o.etiket[n - 1]) + '</text>';
    if(sut){ var bw = Math.min(28, Math.max(3, pw / n - (n > 40 ? 1 : 4))), tr = Math.min(4, bw / 2); o.seri[0].v.forEach(function(v, i){ if(v == null) return; var yy = y(v), bh = ust + ph - yy; if(bh < .5) return; var r = Math.min(tr, bh); s += '<path class="rpg-sutun" data-i="' + i + '" d="M' + (x(i) - bw / 2).toFixed(1) + ' ' + (ust + ph) + 'v' + (-(bh - r)).toFixed(1) + 'q0 ' + (-r) + ' ' + r + ' ' + (-r) + 'h' + (bw - 2 * r).toFixed(1) + 'q' + r + ' 0 ' + r + ' ' + r + 'v' + (bh - r).toFixed(1) + 'z"/>'; if(o.degerli && pw / n > 26) s += '<text class="rpg-deger" text-anchor="middle" x="' + x(i).toFixed(1) + '" y="' + (yy - 5).toFixed(1) + '">' + esc(kisa(v)) + '</text>'; }); }
    else{
      var uc = []; o.seri.slice().reverse().forEach(function(se){ var d = '', ac = false, yal = [], sonI = -1; se.v.forEach(function(v, i){ if(v == null){ ac = false; return; } d += (ac ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); if(!ac && (i === n - 1 || se.v[i + 1] == null)) yal.push(i); ac = true; sonI = i; }); s += '<path class="rpg-cizgi' + (se.kesik ? ' kesik' : '') + '" d="' + d + '"/>'; yal.forEach(function(i){ s += '<circle class="rpg-uc" r="4" cx="' + x(i) + '" cy="' + y(se.v[i]) + '"/>'; }); if(sonI > -1){ if(!se.kesik) s += '<circle class="rpg-uc" r="4" cx="' + x(sonI).toFixed(1) + '" cy="' + y(se.v[sonI]).toFixed(1) + '"/>'; uc.push([y(se.v[sonI]), se.ad, x(sonI)]); } });
      if(o.ucAd){ uc.sort(function(a, b){ return a[0] - b[0]; }); for(i = 1; i < uc.length; i++) if(uc[i][0] - uc[i - 1][0] < 13) uc[i][0] = uc[i - 1][0] + 13; uc.forEach(function(u){ s += '<text class="rpg-ad" x="' + (u[2] + 9).toFixed(1) + '" y="' + (u[0] + 4).toFixed(1) + '">' + esc(u[1]) + '</text>'; }); }
    }
    return { svg:'<svg class="rpg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + s + '<line class="rpg-imlec" y1="' + ust + '" y2="' + (ust + ph) + '" hidden></line></svg>', x:x, y:y, n:n, sol:sol, pw:pw };
  };
  /* etkileşimli grafik: kap içine çizer; başlık ve "Tablo" düğmesi kartta */
  RP.grafik = function(kap, o){
    var L = null, sec = -1;
    kap.className = 'rp-grafik'; kap.tabIndex = 0; kap.setAttribute('role', 'group'); kap.setAttribute('aria-roledescription', 'grafik'); kap.setAttribute('aria-label', o.ad + '. Değerleri sağ ve sol ok tuşlarıyla gezin.');
    kap.innerHTML = (o.seri.length > 1 ? '<div class="rp-lejant">' + o.seri.map(function(s){ return '<span class="' + (s.kesik ? 'kesik' : '') + '">' + esc(s.ad) + '</span>'; }).join('') + '</div>' : '') + '<div class="rp-cizim"></div><div class="rp-ipucu" hidden></div><div class="sr-only" aria-live="polite"></div>';
    var C = $('.rp-cizim', kap), T = $('.rp-ipucu', kap), A = $('[aria-live]', kap);
    function ciz(){ var w = Math.floor(C.clientWidth); if(w < 60) return; if(L && L.w === w) return; L = svg(o, w); L.w = w; C.innerHTML = L.svg; sec = -1; T.hidden = true; }
    function goster(i, soyle){
      if(!L) return; i = sin(i, 0, L.n - 1); sec = i; var im = $('.rpg-imlec', C), sut = o.tur === 'sutun', px = L.x(i);
      if(!sut){ im.removeAttribute('hidden'); im.setAttribute('x1', px); im.setAttribute('x2', px); } $$('.rpg-nokta', C).forEach(function(e){ e.remove(); }); $$('.rpg-sutun', C).forEach(function(e){ e.classList.toggle('is-sec', +e.dataset.i === i); });
      var sv = $('svg', C); if(!sut) o.seri.forEach(function(s){ if(s.v[i] == null) return; var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('class', 'rpg-nokta' + (s.kesik ? ' kesik' : '')); c.setAttribute('r', 4.5); c.setAttribute('cx', px); c.setAttribute('cy', L.y(s.v[i])); sv.appendChild(c); });
      T.innerHTML = '<b>' + esc((o.uzun || o.etiket)[i]) + '</b>' + o.seri.map(function(s){ return '<span class="' + (s.kesik ? 'kesik' : '') + '"><i></i>' + esc(s.ad) + (s.uzun && s.uzun[i] ? ' <small>' + esc(s.uzun[i]) + '</small>' : '') + '<em>' + (s.v[i] == null ? 'ölçüm yok' : bicim(s.v[i], o.tip)) + '</em></span>'; }).join(''); T.hidden = false;
      var tw = T.offsetWidth, w = C.clientWidth, sl = px + 14; if(sl + tw > w) sl = px - tw - 14; T.style.left = Math.max(0, Math.min(sl, w - tw)) + 'px'; T.style.top = (C.offsetTop + 18) + 'px';
      if(soyle) A.textContent = (o.uzun || o.etiket)[i] + ': ' + o.seri.map(function(s){ return s.ad + ' ' + (s.v[i] == null ? 'ölçüm yok' : bicim(s.v[i], o.tip)); }).join(', ');
    }
    function gizle(){ if(!L) return; sec = -1; T.hidden = true; var im = $('.rpg-imlec', C); if(im) im.setAttribute('hidden', ''); $$('.rpg-nokta', C).forEach(function(e){ e.remove(); }); $$('.rpg-sutun.is-sec', C).forEach(function(e){ e.classList.remove('is-sec'); }); }
    function yer(e){ var r = C.getBoundingClientRect(), px = e.clientX - r.left, f = (px - L.sol) / L.pw; goster(Math.round(o.tur === 'sutun' ? f * L.n - .5 : f * (L.n - 1))); }
    C.addEventListener('pointermove', function(e){ if(L) yer(e); }); C.addEventListener('pointerdown', function(e){ if(L) yer(e); });
    C.addEventListener('pointerleave', function(e){ if(e.pointerType === 'mouse') gizle(); }); kap.addEventListener('blur', gizle);
    document.addEventListener('pointerdown', function(e){ if(!kap.contains(e.target)) gizle(); });
    kap.addEventListener('keydown', function(e){ var k = e.key; if(k === 'ArrowRight') goster(sec < 0 ? 0 : sec + 1, 1); else if(k === 'ArrowLeft') goster(sec < 0 ? L.n - 1 : sec - 1, 1); else if(k === 'Home') goster(0, 1); else if(k === 'End') goster(L.n - 1, 1); else if(k === 'Escape') gizle(); else return; e.preventDefault(); });
    ciz(); if(window.ResizeObserver) new ResizeObserver(ciz).observe(C); else addEventListener('resize', ciz);
  };
  var dgH = function(d, ters){ return '<span class="rp-dgs ' + (d.d ? ((d.d > 0) !== !!ters ? 'iyi' : 'kotu') : '') + '">' + (d.d ? '<i class="fa-solid fa-arrow-' + (d.d > 0 ? 'up' : 'down') + '" aria-hidden="true"></i>' : '') + esc(d.yok ? '—' : d.az ? 'az veri' : d.m) + '</span>'; };
  RP.degisimHtml = dgH;
  /* sutun: [{ad, say}] · satir: [[html|metin …]] ; ilk sütun ana; telefonda satır etiketli karta döner */
  var tabloH = RP.tabloH = function(T){
    return '<div class="ptable-wrap rp-tw"><table class="ptable rp-tablo' + (T.sik ? ' sik' : '') + '"><caption class="sr-only">' + esc(T.ad) + '</caption><thead><tr>' + T.sutun.map(function(s, i){ return '<th scope="col"' + (i ? ' class="say"' : '') + '>' + esc(s) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + T.satir.map(function(r){ return '<tr' + (r.sinif ? ' class="' + r.sinif + '"' : '') + '>' + r.map(function(h, i){ return i ? '<td class="say" data-etk="' + esc(T.sutun[i]) + '">' + h + '</td>' : '<th scope="row" class="rp-ana">' + h + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  var anaH = RP.anaH = function(ad, alt, git){ return (git ? '<a class="rp-ad" href="' + esc(git) + '">' + esc(ad) + '</a>' : '<span class="rp-ad">' + esc(ad) + '</span>') + (alt ? '<span class="rp-alt">' + esc(alt) + '</span>' : ''); };
  /* grafik kartı: başlık + (ölçü seçimi) + "Tablo" düğmesi */
  RP.grafikKarti = function(kap, o, ek){
    var id = 'rpt' + (RP._n = (RP._n || 0) + 1);
    kap.innerHTML = '<div class="pc-head rp-bas"><h2 class="pc-title">' + esc(o.baslik || o.ad) + '</h2><div class="rp-bas-sag">' + (ek || '') + '<button type="button" class="btn btn-ghost btn-sm" data-rp-tablo aria-expanded="false" aria-controls="' + id + '"><i class="fa-solid fa-table" aria-hidden="true"></i><span>Tablo</span></button></div></div><div class="pc-body rp-gov"><div></div><div id="' + id + '" class="rp-gtablo" hidden>' + tabloH({ ad:o.ad, sik:1, sutun:[o.ilkSutun || 'Gün'].concat(o.seri.map(function(s){ return s.ad; })), satir:o.etiket.map(function(e, i){ return [esc((o.uzun || o.etiket)[i])].concat(o.seri.map(function(s){ return s.v[i] == null ? '—' : bicim(s.v[i], o.tip); })); }) }) + '</div>' + (o.not ? '<p class="fhint">' + esc(o.not) + '</p>' : '') + '</div>';
    RP.grafik($('.rp-gov > div', kap), o);
    $('[data-rp-tablo]', kap).addEventListener('click', function(){ var t = document.getElementById(id), g = $('.rp-grafik', kap), ac = t.hidden; t.hidden = !ac; g.hidden = ac; this.setAttribute('aria-expanded', ac); $('span', this).textContent = ac ? 'Grafik' : 'Tablo'; $('i', this).className = 'fa-solid ' + (ac ? 'fa-chart-line' : 'fa-table'); });
  };
  RP.kpi = function(k){ var t = k.git ? 'a' : 'div'; return '<' + t + ' class="kpi-card' + (k.ton ? ' ' + k.ton : '') + '"' + (k.git ? ' href="' + esc(k.git) + '"' : '') + '><div class="kpi-ico"><i class="fa-solid ' + k.ikon + '" aria-hidden="true"></i></div><div><div class="kpi-num">' + k.deger + '</div><div class="kpi-lbl">' + esc(k.ad) + '</div>' + (k.alt ? '<div class="kpi-delta ' + (k.yon || 'sade') + '">' + (k.ok ? '<i class="fa-solid fa-arrow-' + k.ok + '" aria-hidden="true"></i>' : '') + esc(k.alt) + '</div>' : '') + '</div></' + t + '>'; };
  RP.kpiler = function(L){ return '<div class="kpi-grid rp-kpi n' + L.length + '">' + L.map(RP.kpi).join('') + '</div>'; };
  var bos = RP.bos = function(b, m, ek){ return '<div class="pnl-empty"><div class="pe-ico"><i class="fa-solid fa-chart-simple" aria-hidden="true"></i></div><h2>' + esc(b) + '</h2><p>' + esc(m) + '</p>' + (ek || '') + '</div>'; };

  /* ---------- dönem seçimi ---------- */
  var ayBasi = function(d, fark){ return Math.round(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + fark, 1) / 864e5); };
  /* hazır dönem → [ilk gün, son gün]; bugün dışındakiler dünde biter (gece toplanan sayım) */
  var hazirDonem = RP.hazirDonem = function(k, bg){ var b = tar(bg), a; if(k === 'bugun') return [bg, bg]; if(k === 'tum'){ var ks = RK().kampanyalar.map(function(K){ return gun(K.ilk); }); return [Math.min.apply(null, ks.concat([bg - 1])), bg - 1]; } if(k === 'gecen') return [ayBasi(b, -1), ayBasi(b, 0) - 1]; if(k === 'ay' || k === 'ceyrek'){ a = ayBasi(b, k === 'ay' ? 0 : -(b.getUTCMonth() % 3)); return [a, Math.max(a, bg - 1)]; } return [bg - (+k), bg - 1]; };
  RP.gecenDilim = function(a, b, kip){ return kip === 'yil' ? 'geçen yıla göre' : b > a ? 'önceki ' + (b - a + 1) + ' güne göre' : a === bugun() ? 'düne göre' : 'önceki güne göre'; };
  RP.tekGun = function(kart, g){ kart.innerHTML = '<div class="pc-head"><h2 class="pc-title">Günlük eğilim</h2></div>' + bos('Tek gün seçili', 'Eğilim için en az iki günlük dönem seçin.' + (g === bugun() ? ' Bugünün sayımı gün bitince tamamlanır.' : '')); };
  RP.donem = function(kok, degisti){
    var A = $('.kb-aralik', kok), D = { kip:'28', a:0, b:0 }, hazir = false, bg = bugun();
    function hesapla(){
      var on = $('[data-aralik].is-on, [data-rp-aralik].is-on', A), k = on ? (on.dataset.aralik || on.dataset.rpAralik) : 'ozel', b = tar(bg), s = $$('.kb-tarih-sec', A).map(function(t){ return t.dataset.secili; });
      D.kip = k; D.ad = on ? on.textContent.trim() : 'Özel';
      if(k === 'ozel'){ var iki = s.map(function(x){ var d = x && new Date(x); if(!x) return null; var m = /^(\d{4})-(\d\d?)-(\d\d?)/.exec(x); return m ? Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5) : isNaN(d) ? null : Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }); if(iki[0] != null && iki[1] != null){ D.a = Math.min(iki[0], iki[1]); D.b = Math.min(Math.max(iki[0], iki[1]), bg); if(D.a > D.b) D.a = D.b; } }
      else { var hd = hazirDonem(k, bg); D.a = hd[0]; D.b = hd[1]; }
    }
    function cal(){ hesapla(); if(hazir) degisti(D); }
    A.addEventListener('kb-aralik', function(){ $$('[data-rp-aralik]', A).forEach(function(b){ b.classList.remove('is-on'); b.setAttribute('aria-pressed', false); }); setTimeout(cal, 0); });
    A.addEventListener('click', function(e){ var b = e.target.closest('[data-rp-aralik]'); if(!b) return; $$('[data-aralik],[data-rp-aralik]', A).forEach(function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); cal(); var t = $$('.kb-tarih-sec', A); if(t[0] && t[0].kbAyarla){ var f = function(g){ var d = tar(g); return { y:d.getUTCFullYear(), a:d.getUTCMonth(), g:d.getUTCDate(), h:0, m:0 }; }; t[0].kbAyarla(f(D.a)); t[1].kbAyarla(f(D.b)); } });
    hesapla(); hazir = true; return D;
  };
  var secDeger = RP.secDeger = function(kok, ad, yedek){ var s = $('.kb-secim[data-rp-sec="' + ad + '"], .kb-secim[data-suz="' + ad + '"]', kok); return s ? (s.dataset.deger || yedek || '') : (yedek || ''); };

  /* ---------- bölüm çizimi (sistem raporu ve site istatistikleri) ---------- */
  function suzgecKat(S, kok){ var kat = 1, F = {}; (S.suzgec || []).forEach(function(f){ var v = secDeger(kok, f.id).split('|').filter(Boolean); if(!v.length) return; F[f.id] = v; kat *= f.sec.filter(function(x){ return v.indexOf(x[0]) > -1; }).reduce(function(t, x){ return t + x[1]; }, 0); }); return { kat:kat, F:F }; }
  function bolum(S, B, D, kip, kok, hedef){
    var tum = S.olcu, fk = suzgecKat(S, kok), kat = fk.kat, kar = H.karsi(D.a, D.b, kip), h = '', a = D.a, b = D.b;
    var dilim = RP.gecenDilim(a, b, kip);
    var deg = B.kpi.map(function(id){ var o = tum[id], v = H.toplam(tum, o, a, b, kat), e = kar ? H.toplam(tum, o, kar[0], kar[1], kat) : null, d = kar ? H.degisim(v, e, o.tip) : null; return { id:id, o:o, v:v, e:e, d:d }; });
    h += RP.kpiler(deg.map(function(x){ var o = x.o, d = x.d, iyi = d && d.d ? ((d.d > 0) !== !!o.ters ? 'up' : 'down') : 'flat'; return { ad:o.ad, ikon:o.ikon || 'fa-chart-simple', ton:o.ton || '', git:o.git, deger:bicim(x.v, o.tip), alt: !d ? o.alt || '' : d.d ? d.m + ' ' + dilim : d.m, yon: d ? iyi : '', ok: d && d.d ? (d.d > 0 ? 'up' : 'down') : '' }; }));
    var bakVar = bakilacak(S, B, deg, a, b, kar, kat, dilim), gr = B.grafik || [];
    if(gr.length) h += '<div class="' + (bakVar.length ? 'dash-2 rp-ikili' : 'dash-row') + '"><section class="pnl-card" data-rp-grafik></section>' + (bakVar.length ? '<section class="pnl-card rp-bak"><div class="pc-head"><h2 class="pc-title">Neye bakılmalı</h2></div><ul>' + bakVar.map(function(m){ return '<li class="' + m.ton + '"><i class="fa-solid ' + m.ikon + '" aria-hidden="true"></i><div><b>' + esc(m.b) + '</b><span>' + esc(m.m) + '</span>' + (m.git ? '<a href="' + esc(m.git) + '">' + esc(m.gitAd || 'Listeyi aç') + '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' : '') + '</div></li>'; }).join('') + '</ul></section>' : '') + '</div>';
    var tb = (B.tablo || []), gj = (B.gunici || []).filter(function(g){ return a < b || g.tur !== 'hafta'; }); h += '<div class="rp-izgara">' + gj.map(function(g, i){ return '<section class="pnl-card" data-rp-gunici="' + i + '"></section>'; }).join('') + tb.map(function(t, i){ return '<section class="pnl-card' + (t.genis ? ' genis' : '') + '" data-rp-t="' + i + '"></section>'; }).join('') + '</div>' + (B.not ? '<p class="fhint rp-not">' + esc(B.not) + '</p>' : '');
    hedef.innerHTML = h;
    var csvler = []; csvler.push(['Ölçü', 'Dönem', kar ? 'Karşılaştırma' : '', kar ? 'Değişim' : '']); deg.forEach(function(x){ csvler.push([x.o.ad, hamDeger(x.v, x.o.tip), kar ? hamDeger(x.e, x.o.tip) : '', x.d && x.d.d ? x.d.m : '']); });
    if(gr.length) (function(){
      var kart = $('[data-rp-grafik]', hedef), sec = hedef._olc && gr.indexOf(hedef._olc) > -1 ? hedef._olc : gr[0];
      function ciz(){ hedef._olc = sec; var o = tum[sec], v = H.seri(tum, o, a, b, kat), e = kar ? H.seri(tum, o, kar[0], kar[1], kat) : null, et = [], uz = [], uo = []; for(var g = a; g <= b; g++){ et.push(kT(g)); uz.push(kT(g) + ' ' + GUN[hg(g)]); if(kar) uo.push(g - a <= kar[1] - kar[0] ? kT(kar[0] + g - a) : ''); }
        if(e) e = et.map(function(_, i){ return e[i] == null ? null : e[i]; }); var se = [{ ad:'Bu dönem', v:v }]; if(e && e.some(function(x){ return x != null; })) se.push({ ad: kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem', v:e, kesik:1, uzun:uo });
        RP.grafikKarti(kart, { baslik: gr.length > 1 ? 'Günlük eğilim' : 'Günlük ' + o.ad.toLocaleLowerCase('tr-TR'), ad:'Günlük ' + o.ad, birim:o.birim || o.ad, tip:o.tip, etiket:et, uzun:uz, seri:se }, gr.length > 1 ? '<div class="rp-segment" role="group" aria-label="Ölçü">' + gr.map(function(id){ return '<button type="button" data-olc="' + id + '" aria-pressed="' + (id === sec) + '">' + esc(tum[id].kisa || tum[id].ad) + '</button>'; }).join('') + '</div>' : '');
        $$('[data-olc]', kart).forEach(function(x){ x.addEventListener('click', function(){ sec = x.dataset.olc; ciz(); var y = $('[data-olc="' + sec + '"]', kart); if(y) y.focus(); }); }); }
      if(a === b) RP.tekGun(kart, a); else ciz(); csvler.push([], ['Gün'].concat(gr.map(function(id){ return tum[id].ad; }))); var ser = gr.map(function(id){ return H.seri(tum, tum[id], a, b, kat); }); for(var g = a; g <= b; g++) csvler.push([iso(g)].concat(ser.map(function(s, i){ return hamDeger(s[g - a], tum[gr[i]].tip); })));
    })();
    gj.forEach(function(g, i){ var o = tum[g.olcu], M = H.toplam(tum, o, a, b, kat), gs = b - a + 1, v, et, uz; if(g.tur === 'hafta'){ var say = [0,0,0,0,0,0,0], tp = say.slice(); H.seri(tum, o, a, b, kat).forEach(function(x, j){ if(x != null){ tp[hg(a + j)] += x; say[hg(a + j)]++; } }); v = tp.map(function(x, j){ return say[j] ? Math.round(x / say[j]) : null; }); et = GUN; uz = GUNU; } else { v = M == null ? [] : dagit(M, g.profil).map(function(x){ return Math.round(x / gs); }); et = v.map(function(_, j){ return ikiH(j); }); uz = v.map(function(_, j){ return ikiH(j) + '.00 – ' + ikiH((j + 1) % 24) + '.00'; }); } RP.grafikKarti($('[data-rp-gunici="' + i + '"]', hedef), { tur:'sutun', baslik:g.ad, ad:g.ad, birim:'Günlük ortalama ' + o.ad.toLocaleLowerCase('tr-TR'), etiket:et, uzun:uz, ilkSutun: g.tur === 'hafta' ? 'Gün' : 'Saat', seri:[{ ad:o.ad, v:v }], yuk:200 }); });
    tb.forEach(function(T, i){ var kart = $('[data-rp-t="' + i + '"]', hedef), T2 = T; if(T.suz && fk.F[T.suz]) { T2 = Object.assign({}, T, { satir:T.satir.filter(function(s){ return fk.F[T.suz].indexOf(s[0]) > -1; }) }); } tabloKarti(S, T2, kart, a, b, kar, kat, csvler); });
    hedef._csv = csvler; hedef._donem = [a, b, kar];
  }
  var hamDeger = function(v, tip){ return v == null ? '' : /yuzde|puan|ondalik|saat/.test(tip || '') ? (Math.round(v * 100) / 100).toString().replace('.', ',') : Math.round(v); };
  function tabloKarti(S, T, kart, a, b, kar, kat, csvler){
    var tum = S.olcu, d = H.tablo(tum, T, a, b, kat), e = kar ? H.tablo(tum, T, kar[0], kar[1], kat) : null, o0 = tum[T.olcu[0]];
    var bas = [T.sutun].concat(T.olcu.map(function(id){ return tum[id].kisa || tum[id].ad; })); if(T.kapali) bas.push('Pay'); bas.push('Değişim');
    var bsl = '<div class="pc-head rp-bas"><h2 class="pc-title">' + esc(T.ad) + '</h2>' + '<div class="rp-bas-sag">' + (T.git ? '<a class="pc-link" href="' + esc(T.git) + '">' + esc(T.gitAd || 'Listeyi aç') + '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' : '') + (T.ara ? '<label class="rp-ara"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="' + esc(T.ad) + ' içinde ara"></label>' : '') + '</div></div>';
    if(!d || !d.toplam){ kart.innerHTML = bsl + bos('Bu dönemde ölçüm yok', 'Daha geniş bir dönem seçin.'); return; }
    var az = d.toplam < 20, L = d.satir.map(function(r, i){ var dg = e ? H.degisim(r.v[0], e.satir[i].v[0], o0.tip) : null; return { r:r, dg:dg }; }); if(T.sirala !== false) L.sort(function(p, q){ return (p.r.ad === 'Diğer') - (q.r.ad === 'Diğer') || q.r.v[0] - p.r.v[0]; });
    csvler && csvler.push([], [T.ad].concat(bas.slice(1)));
    var satir = L.map(function(x){ var r = x.r, c = [anaH(r.ad, r.alt, r.git)]; r.v.forEach(function(v, k){ c.push(bicim(v, tum[T.olcu[k]].tip)); }); if(T.kapali) c.push(yuzde(r.v[0] / d.toplam * 100)); c.push(x.dg ? dgH(x.dg, T.ters) : '—'); csvler && csvler.push([r.ad].concat(r.v.map(function(v, k){ return hamDeger(v, tum[T.olcu[k]].tip); }), T.kapali ? [hamDeger(r.v[0] / d.toplam * 100, 'yuzde')] : [], [x.dg && x.dg.d ? x.dg.m : ''])); return c; });
    kart.innerHTML = bsl + tabloH({ ad:T.ad, sutun:bas, satir:satir }) + (az ? '<p class="fhint rp-ic">Az veri: oranlar yanıltıcı olabilir.</p>' : '') + (T.not ? '<p class="fhint rp-ic">' + esc(T.not) + '</p>' : '');
    var ar = $('.rp-ara input', kart); if(ar) ar.addEventListener('input', function(){ var q = ar.value.toLocaleLowerCase('tr-TR').trim(), n = 0; $$('tbody tr', kart).forEach(function(tr){ var g = tr.textContent.toLocaleLowerCase('tr-TR').indexOf(q) > -1; tr.hidden = !g; if(g) n++; }); var y = $('.rp-yok', kart); if(!n && !y){ y = document.createElement('p'); y.className = 'fhint rp-ic rp-yok'; y.textContent = 'Bu aramayla eşleşen satır yok.'; kart.appendChild(y); } else if(n && y) y.remove(); });
  }
  /* karar maddeleri: kötüleşen ölçü, en çok yükselen/düşen satır, bekleyen iş */
  function bakilacak(S, B, deg, a, b, kar, kat, dilim){
    var L = [], tum = S.olcu;
    if(kar){
      deg.filter(function(x){ return x.d && x.d.d && ((x.d.d > 0) === !!x.o.ters); }).sort(function(p, q){ return Math.abs(q.d.d / (q.v || 1)) - Math.abs(p.d.d / (p.v || 1)); }).slice(0, 1).forEach(function(x){ L.push({ ton:'kotu', ikon: x.d.d > 0 ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down', b:x.o.ad + (x.d.d > 0 ? ' yükseldi' : ' düştü'), m:x.d.m + ' ' + dilim + ': ' + bicim(x.e, x.o.tip) + ' → ' + bicim(x.v, x.o.tip), git:x.o.git }); });
      var T = (B.tablo || [])[B.bakTablo || 0]; if(T){ var d = H.tablo(tum, T, a, b, kat), e = H.tablo(tum, T, kar[0], kar[1], kat); if(d && e){ var y = d.satir.map(function(r, i){ return { r:r, e:e.satir[i].v[0], d:H.degisim(r.v[0], e.satir[i].v[0]) }; }).filter(function(x){ return x.d.d && x.r.ad !== 'Diğer'; }).sort(function(p, q){ return q.d.d - p.d.d; }), o = tum[T.olcu[0]], ad = (o.kisa || o.ad).toLocaleLowerCase('tr-TR');
        if(y.length > 1){ var u = y[0], s = y[y.length - 1]; if(u.d.d > 2) L.push({ ton: T.ters ? 'kotu' : 'iyi', ikon:'fa-arrow-trend-up', b:'En çok yükselen: ' + u.r.ad, m:u.d.m + ' ' + ad + ' (' + bicim(u.e, o.tip) + ' → ' + bicim(u.r.v[0], o.tip) + ')', git:u.r.git, gitAd:'Kaydı aç' }); if(s.d.d < -2) L.push({ ton: T.ters ? 'iyi' : 'kotu', ikon:'fa-arrow-trend-down', b:'En çok düşen: ' + s.r.ad, m:s.d.m + ' ' + ad + ' (' + bicim(s.e, o.tip) + ' → ' + bicim(s.r.v[0], o.tip) + ')', git:s.r.git, gitAd:'Kaydı aç' }); } } }
    }
    (B.bak || []).forEach(function(x){ L.push({ ton:'is', ikon:'fa-list-check', b:x[0], m:x[1], git:x[2], gitAd:x[3] }); });
    return L.slice(0, 5);
  }

  /* ---------- sayfa: sistem raporu / site istatistikleri ---------- */
  function sekmeliSayfa(kok, S){
    var son = null, D = RP.donem(kok, ciz), dur = new URLSearchParams(location.search).get('durum');
    function aktif(){ var t = $('.sa-form-tab.is-on[data-panel]', kok) || $('.sa-form-tab[data-panel]', kok); return S.bolum.filter(function(b){ return 'rp-' + b.id === t.dataset.panel; })[0] || S.bolum[0]; }
    function ciz(){ var B = aktif(), p = document.getElementById('rp-' + B.id), fb = $('.filter-bar', kok), et = $('.kb-arac-etiket', kok); if(fb) fb.classList.toggle('rp-gizli', !!B.anlik); if(dur === 'yok' && S.ga) return;
      if(B.anlik) anlik(S, B, p); else bolum(S, B, D, secDeger(kok, 'karsi', 'onceki'), kok, p); son = p; var d = $('[data-rp-donem]', kok.parentNode); if(d) d.textContent = B.anlik ? 'Son 30 dakika' : RP.aralik(D.a, D.b); }
    kok.addEventListener('click', function(e){ if(e.target.closest('.sa-form-tab[data-panel]')) setTimeout(ciz, 0); }); kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); });
    document.addEventListener('click', function(e){ var c = e.target.closest('[data-rp-csv]'), y = e.target.closest('[data-rp-yenile]'); if(c && son && son._csv){ var B = aktif(), n = [S.ad + ' · ' + B.ad], d = son._donem; indir(RP.slug(R().marka + '-' + B.ad) + '-' + (d ? iso(d[0]) + '_' + iso(d[1]) : 'anlik') + '.csv', csv([[R().ad + ' · ' + S.ad + ' · ' + B.ad], ['Dönem', d ? RP.aralik(d[0], d[1]) : 'Son 30 dakika'], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], []].concat(son._csv))); } if(y){ ciz(); bildir('Veriler yenilendi'); } });
    ciz(); setTimeout(ciz, 60);
  }
  function anlik(S, B, p){
    var v = []; for(var i = 0; i < 30; i++) v.push(Math.round(B.dakika * (1 + (gur('dk' + i) - .5) * .5) * (1 + i * .006))); var T = v.reduce(function(a, b){ return a + b; }, 0), su = Math.round(B.simdi);
    p.innerHTML = RP.kpiler([{ ad:'Şu an etkin kullanıcı', ikon:'fa-signal', ton:'ok', deger:sayi(su), alt:'Son 5 dakika' }, { ad:'Son 30 dakikada kullanıcı', ikon:'fa-users', ton:'info', deger:sayi(B.kullanici), alt:'Tekil' }, { ad:'Sayfa görüntüleme', ikon:'fa-eye', deger:sayi(T), alt:'Son 30 dakika' }]) + '<section class="pnl-card dash-row" data-rp-grafik></section><div class="rp-izgara">' + B.tablo.map(function(t, i){ return '<section class="pnl-card" data-rp-t="' + i + '"></section>'; }).join('') + '</div>';
    RP.grafikKarti($('[data-rp-grafik]', p), { tur:'sutun', ad:'Dakikada sayfa görüntüleme', birim:'Sayfa görüntüleme', ilkSutun:'Dakika', etiket:v.map(function(_, i){ return i === 29 ? 'şimdi' : (29 - i) % 5 ? '' : '−' + (29 - i); }), uzun:v.map(function(_, i){ return i === 29 ? 'Şimdi' : (29 - i) + ' dakika önce'; }), seri:[{ ad:'Sayfa görüntüleme', v:v }] });
    var cs = [['Dakika', 'Sayfa görüntüleme']].concat(v.map(function(x, i){ return [i - 29, x]; })); B.tablo.forEach(function(t, i){ var n = dagit(B.kullanici, t.satir.map(function(s){ return s[2]; })); $('[data-rp-t="' + i + '"]', p).innerHTML = '<div class="pc-head"><h2 class="pc-title">' + esc(t.ad) + '</h2></div>' + tabloH({ ad:t.ad, sutun:[t.sutun, 'Kullanıcı'], satir:t.satir.map(function(s, j){ return [anaH(s[0], s[1]), sayi(n[j])]; }) }); cs.push([], [t.ad, 'Kullanıcı']); t.satir.forEach(function(s, j){ cs.push([s[0], n[j]]); }); }); p._csv = cs; p._donem = null;
  }

  /* ---------- sayfa: dışa aktarma ---------- */
  function disa(kok){
    var D = RP.donem(kok, onz), kap = $('[data-rp-onizleme]', kok), veri = null;
    function tur(){ var r = $('input[name="rpTur"]:checked', kok); return R().disa.filter(function(t){ return t.id === (r ? r.value : ''); })[0]; }
    function bicimi(){ return ($('input[name="rpBicim"]:checked', kok) || {}).value || 'csv'; }
    function bolumler(){ var T = tur(); return T.ozel ? $$('input[name="rpBolum"]:checked', kok).map(function(i){ return i.value; }) : T.bolum; }
    function bul(k){ var p = k.split('.'), S = p[0] === 'site' ? R().site : R().sistem; return [S, S.bolum.filter(function(b){ return b.id === p[1]; })[0]]; }
    function topla(tr, bl, a, b, kar){ return bl.map(function(k){ var x = bul(k), S = x[0], B = x[1], L = []; L.push({ ad:B.ad, baslik:['Ölçü', 'Dönem'].concat(kar ? ['Karşılaştırma', 'Değişim'] : []), satir:B.kpi.map(function(id){ var o = S.olcu[id], v = H.toplam(S.olcu, o, a, b), e = kar && H.toplam(S.olcu, o, kar[0], kar[1]); return [o.ad, bicim(v, o.tip)].concat(kar ? [bicim(e, o.tip), H.degisim(v, e, o.tip).m] : []); }) }); if(tr.id !== 'ozet') (B.tablo || []).forEach(function(T){ var c = []; tabloKarti(S, T, document.createElement('div'), a, b, kar, 1, c); if(c.length > 1) L.push({ ad:T.ad, baslik:[T.sutun].concat(c[1].slice(1)), satir:c.slice(2) }); }); return L; }).reduce(function(a, b){ return a.concat(b); }, []); }
    function onz(){ var T = tur(); $$('[data-rp-ozel]', kok).forEach(function(e){ e.hidden = !T.ozel; }); veri = bolumler().length ? topla(T, bolumler(), D.a, D.b, H.karsi(D.a, D.b, secDeger(kok, 'karsi', 'onceki'))) : []; var n = veri.reduce(function(s, v){ return s + v.satir.length; }, 0);
      kap.innerHTML = '<div class="pc-head rp-bas"><h2 class="pc-title">Önizleme · ' + esc(T.ad) + '</h2><span class="kb-sayi">' + RP.aralik(D.a, D.b) + ' · ' + sayi(n) + ' satır</span></div>' + (!veri.length ? bos('Bölüm seçilmedi', 'Özel raporda en az bir bölüm seçin.') : veri.map(function(v){ return '<h3 class="rp-ara-bas">' + esc(v.ad) + '</h3>' + tabloH({ ad:v.ad, sutun:v.baslik, satir:v.satir.map(function(s){ return s.map(function(c, i){ return i ? esc(c === '' ? '—' : c) : anaH(c); }); }) }); }).join('')); }
    kok.addEventListener('change', onz); kok.addEventListener('kb-secim', function(){ setTimeout(onz, 0); });
    kok.addEventListener('click', function(e){ if(!e.target.closest('[data-rp-indir]')) return; if(!veri || !veri.length){ bildir('Önce en az bir bölüm seçin', 'uyari'); return; } var ad = RP.slug(R().marka + '-' + tur().ad) + '-' + iso(D.a) + '_' + iso(D.b), bi = bicimi(), duz = [[R().ad + ' · ' + tur().ad], ['Dönem', RP.aralik(D.a, D.b)], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.']]; veri.forEach(function(v){ duz.push([], [v.ad].concat(v.baslik.slice(1))); v.satir.forEach(function(s){ duz.push(s); }); });
      if(bi === 'csv') indir(ad + '.csv', csv(duz)); else if(bi === 'xlsx' && window.kbXlsx){ window.kbXlsx(ad + '.xlsx', duz[0], duz.slice(1), 'Rapor'); bildir(ad + '.xlsx indirildi'); } else { document.body.classList.add('rp-yazdir'); window.print(); document.body.classList.remove('rp-yazdir'); } KY.unshift([tur().id, D.a, D.b, bi, veri.reduce(function(s, v){ return s + v.satir.length; }, 0), 'Siz', 'Az önce', tur().ozel ? bolumler() : null]); kayitCiz(); });
    var ib = (new URLSearchParams(location.search).get('bolum') || '').split(','), ot = $('input[name="rpTur"][value="ozel"]', kok), io = $$('input[name="rpBolum"]', kok).filter(function(i){ return ib.indexOf(i.value) > -1; }); if(io.length && ot){ ot.checked = true; $$('input[name="rpBolum"]', kok).forEach(function(i){ i.checked = io.indexOf(i) > -1; }); }
    /* indirme kaydı: dosya saklanmaz; aynı seçim yeniden kurulur */
    var turBul = function(id){ return R().disa.filter(function(t){ return t.id === id; })[0]; }, KY = (R().indirme || []).map(function(x){ var z = x[4].slice(0, 10).split('.').reverse().join('-'), d = hazirDonem(x[1], gun(z)), T = turBul(x[0]); return [x[0], d[0], d[1], x[2], topla(T, T.bolum, d[0], d[1], H.karsi(d[0], d[1], 'onceki')).reduce(function(s, v){ return s + v.satir.length; }, 0), x[3], x[4], null]; });
    function kayitCiz(){ var K = $('[data-rp-kayit]', kok); if(!K) return; K.innerHTML = tabloH({ ad:'Son indirmeler', sutun:['Rapor', 'Biçim', 'Satır', 'İndiren', 'Zaman', ''], satir:KY.slice(0, 10).map(function(x, i){ var T = turBul(x[0]); return [anaH(T.ad, RP.aralik(x[1], x[2])), ({ csv:'CSV', xlsx:'Excel', pdf:'PDF' })[x[3]], sayi(x[4]), esc(x[5]), '<span class="kb-tarih">' + esc(x[6]) + '</span>', '<span class="row-acts"><button type="button" class="ia-btn" data-rp-yine="' + i + '" aria-label="' + esc(T.ad) + ' raporunu aynı seçimle hazırla" title="Aynı seçimle hazırla"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i></button></span>']; }) }); }
    kok.addEventListener('click', function(e){ var y = e.target.closest('[data-rp-yine]'); if(!y) return; var x = KY[+y.dataset.rpYine], f = function(g){ var d = tar(g); return { y:d.getUTCFullYear(), a:d.getUTCMonth(), g:d.getUTCDate(), h:0, m:0 }; }, t = $$('.kb-tarih-sec', kok), oz = $('[data-aralik="ozel"]', kok);
      $('input[name="rpTur"][value="' + x[0] + '"]', kok).checked = true; $('input[name="rpBicim"][value="' + x[3] + '"]', kok).checked = true; if(x[7]) $$('input[name="rpBolum"]', kok).forEach(function(i){ i.checked = x[7].indexOf(i.value) > -1; });
      oz.click(); t[0].kbAyarla(f(x[1])); t[1].kbAyarla(f(x[2])); $('.kb-aralik', kok).dispatchEvent(new CustomEvent('kb-aralik', { bubbles:true, detail:{} })); $('[data-rp-form]', kok).scrollIntoView({ block:'start' }); $('[data-rp-indir]', kok).focus({ preventScroll:true }); bildir('Seçim hazır; İndir ile dosyayı alın'); });
    kayitCiz();
    onz(); setTimeout(onz, 60);
  }

  /* ---------- kampanya toplamı: ortak tablo, performans ve rapor sayfası ---------- */
  RP.limitMetin = function(x){ return x.limit ? yuzde(x.g / x.limit * 100, 0) : 'Limitsiz'; };
  function toplamTablo(V){ return tabloH({ ad:'Reklam verenin kampanyaları', sutun:['Kampanya', 'Gösterim', 'Tıklama', 'CTR', 'Günlük ortalama', 'Limit', 'Durum'], satir:V.liste.map(function(x){ return [anaH(x.ad, x.alt + ' · ' + RP.aralik(x.bas, x.bit)), sayi(x.g), sayi(x.t), yuzde(H.ctr(x), 2), sayi(x.ort), RP.limitMetin(x), esc(x.durum)]; }).concat(V.liste.length > 1 ? [topS(['Toplam', sayi(V.listeTop.g), sayi(V.listeTop.t), yuzde(V.listeTop.ctr, 2), '—', '—', '—'])] : []) }); }
  function performansToplam(kok){
    var RKL = RK(), tb = $('[data-rp-liste]', kok), gov = $('[data-rp-ozet]', kok), ara = $('.fb-search input', kok), bg = bugun(), sr = null;
    function ciz(){
      var c = $('[data-rp-kaynak].is-on', kok), ky = c ? c.dataset.rpKaynak : 'demo', kir = secDeger(kok, 'kirilim', 'kampanya'), dr = secDeger(kok, 'durum').split('|').filter(Boolean), q = (ara.value || '').toLocaleLowerCase('tr-TR').trim();
      if(ky !== 'demo'){ gov.innerHTML = ''; sr = null; tb.innerHTML = bos(ky === 'gercek' ? 'Gerçek ölçüm henüz yok' : 'Önizleme sayımı yok', ky === 'gercek' ? 'Sunucu sayımı başlayınca gerçek gösterim ve tıklamalar burada toplanır.' : 'Yönetici önizlemeleri sayım üretmedi.', '<button type="button" class="btn btn-ghost btn-sm" data-rp-demo>Örnek sayımı göster</button>'); return; }
      var L = RKL.kampanyalar.filter(function(k){ return !dr.length || dr.indexOf(k.durum) > -1; }), o = L.reduce(function(s, k){ s.g += k.g; s.t += k.t; return s; }, { g:0, t:0 }), ya = L.filter(function(k){ return k.durum === 'Yayında'; }), dl = ya.filter(function(k){ return k.limit && k.g / k.limit >= .8; });
      gov.innerHTML = RP.kpiler([{ ad:'Gösterim', ikon:'fa-eye', ton:'info', deger:sayi(o.g), alt:'Kampanya başından beri' }, { ad:'Tıklama', ikon:'fa-hand-pointer', ton:'ok', deger:sayi(o.t), alt:'Kampanya başından beri' }, { ad:'Tıklama oranı', ikon:'fa-percent', deger:yuzde(H.ctr(o), 2), alt:'Tıklama ÷ gösterim' }, { ad:'Yayındaki kampanya', ikon:'fa-bullhorn', deger:sayi(ya.length), alt: dl.length ? dl.length + ' kampanyada limit dolmak üzere' : 'Limiti dolmak üzere olan yok' }]);
      var S;
      if(kir === 'marka'){ var M = {}; L.forEach(function(k){ var x = M[k.veren] = M[k.veren] || { ad:k.veren, n:0, g:0, t:0 }; x.n++; x.g += k.g; x.t += k.t; }); S = Object.keys(M).map(function(k){ M[k].alt = M[k].n + ' kampanya'; return M[k]; }); }
      else S = L.map(function(k){ var n = H.gunSay(k, bg); return { ad:k.ad, alt:k.veren + ' · ' + k.yer, g:k.g, t:k.t, ort: n ? Math.round(k.g / n) : null, limit:k.limit, durum:k.durum, gun:RP.aralik(gun(k.bas), gun(k.bit)) }; });
      S = S.filter(function(x){ return !q || (x.ad + ' ' + x.alt).toLocaleLowerCase('tr-TR').indexOf(q) > -1; }).sort(function(p, r){ return r.g - p.g; }); sr = { kir:kir, L:S };
      if(!S.length){ tb.innerHTML = bos('Sonuç yok', 'Aramayı kısaltın ya da süzgeci kaldırın.'); return; }
      var mk = kir === 'marka', tt = ['Toplam', sayi(o.g), sayi(o.t), yuzde(H.ctr(o), 2)].concat(mk ? ['%100,0'] : ['—', '—', '—']);
      tb.innerHTML = tabloH({ ad:'Ölçümler', sutun:[mk ? 'Reklam veren' : 'Kampanya', 'Gösterim', 'Tıklama', 'Tıklama oranı'].concat(mk ? ['Gösterim payı'] : ['Günlük ortalama', 'Limit', 'Durum']), satir:S.map(function(x){ return [anaH(x.ad, x.alt + (x.gun ? ' · ' + x.gun : '')), sayi(x.g), sayi(x.t), yuzde(H.ctr(x), 2)].concat(mk ? [yuzde(x.g / o.g * 100)] : [sayi(x.ort), RP.limitMetin(x), esc(x.durum)]); }).concat(q ? [] : [topS(tt)]) });
    }
    kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); }); ara.addEventListener('input', ciz);
    document.addEventListener('click', function(e){ var k = e.target.closest('[data-rp-kaynak]'); if(e.target.closest('[data-rp-demo]')) k = $('[data-rp-kaynak="demo"]', kok); if(k){ $$('[data-rp-kaynak]', kok).forEach(function(x){ x.classList.toggle('is-on', x === k); x.setAttribute('aria-pressed', x === k); }); ciz(); }
      if(e.target.closest('[data-rp-csv]')){ if(!sr || !sr.L.length){ bildir('Bu görünümde aktarılacak satır yok', 'uyari'); return; } indir(R().marka + '-reklam-performans-' + iso(bg) + '.csv', csv([['Sayım', 'Kampanya başından ' + RP.uzunTarih(bg) + ' gününe kadar'], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], [], [sr.kir === 'marka' ? 'Reklam veren' : 'Kampanya', 'Ayrıntı', 'Gösterim', 'Tıklama', 'Tıklama oranı %', 'Günlük ortalama', 'Gösterim limiti', 'Durum']].concat(sr.L.map(function(x){ return [x.ad, x.alt, x.g, x.t, oranC(H.ctr(x)), x.ort || '', x.limit || '', x.durum || '']; })))); } });
    ciz(); setTimeout(ciz, 60);
  }

  /* ---------- sayfa: reklam performansı ---------- */
  function performans(kok){
    if(RK().toplam){ if(!KIP()) performansToplam(kok); return; }
    var RKL = RK(), D = RP.donem(kok, ciz), tb = $('[data-rp-liste]', kok), ara = $('.fb-search input', kok), sr = null, SZ = { tur:[], sayfa:[], kampanya:[] };
    var uygun = function(k){ return (!SZ.tur.length || SZ.tur.indexOf(k.tur) > -1) && (!SZ.sayfa.length || SZ.sayfa.indexOf(RKL.alanlar[k.alan][1]) > -1); };
    var konPay = function(K, kon){ if(!kon.length) return null; var dag = (K.dagilim || RKL.dagilim).konum, t = dag.reduce(function(s, x){ return s + x[2]; }, 0); return dag.filter(function(x){ return kon.indexOf(x[0]) > -1; }).reduce(function(s, x){ return s + x[2]; }, 0) / t; };
    function kaynak(){ var c = $('[data-rp-kaynak].is-on', kok); return c ? c.dataset.rpKaynak : 'demo'; }
    /* tıklama dışı eylemler: Güzergâha Ekle, eklenen durak, etkileşim (olan markada) */
    var eylem = function(K, k, o){ var q = K.rota && K.rota[k.alan]; if(q){ o.re = o.g * q[0]; o.rd = o.g * q[1]; o.et = o.g * q[2]; } (K.etkilesim || []).forEach(function(e){ if(e[2].indexOf(k.kod) > -1) o.et = (o.et || 0) + o.g * e[3]; }); return o; };
    /* [data-suz="kampanya"] yalnız reklam veren panelinde vardır */
    function kampanyalar(){ return RKL.kampanyalar.filter(function(K){ return !SZ.kampanya.length || SZ.kampanya.indexOf(K.id) > -1; }); }
    function satirlar(a, b, kir, kon){
      var M = {}, top = top4();
      kampanyalar().forEach(function(K){ var pay = konPay(K, kon);
        var i0 = gun(K.ilk), L = []; K.kreatif.filter(uygun).forEach(function(k){ if(kir === 'gun'){ for(var g = Math.max(a, i0); g <= b && g - i0 < k.g.length; g++){ var i = g - i0; L.push([iso(g), trT(g), GUNU[hg(g)], eylem(K, k, { s:k.s[i], g:k.g[i], t:k.t[i], d:k.d[i] }), g]); } return; } var o = eylem(K, k, H.kreatifTop(k, K, a, b)); if(!o.g && !o.s) return; var A = RKL.alanlar[k.alan]; L.push(kir === 'alan' ? [k.alan, A[0], KIP() ? A[1] : k.alan, o] : kir === 'sayfa' ? [A[1], A[1], '', o] : kir === 'tur' ? [k.tur, k.tur, 'Reklam türü', o] : kir === 'kampanya' ? [K.id, K.ad, (KIP() ? '' : K.veren + ' · ') + K.kod, o] : kir === 'marka' ? [K.veren, K.veren, 'Reklam veren', o] : [K.id + k.kod, k.ad, A[0] + ' · ' + k.kod, o]); });
        L.forEach(function(x){ ['re', 'rd', 'et'].forEach(function(z){ x[3][z] = x[3][z] || 0; }); });
        if(pay != null){ ['s', 'g', 't', 'd', 're', 'rd', 'et'].forEach(function(z){ var tt = L.reduce(function(s, x){ return s + x[3][z]; }, 0), d = z.length > 1 ? L.map(function(x){ return x[3][z] * pay; }) : dagit(Math.round(tt * pay), L.map(function(x){ return x[3][z]; })); L.forEach(function(x, i){ x[3][z] = d[i]; }); }); }
        L.forEach(function(x){ var m = M[x[0]] = M[x[0]] || { ad:x[1], alt:x[2], s:0, g:0, t:0, d:0, re:0, rd:0, et:0, sira:x[4] }; ekle(m, x[3]); m.re += x[3].re; m.rd += x[3].rd; m.et += x[3].et; ekle(top, x[3]); }); });
      return { top:top, L:Object.keys(M).map(function(k){ M[k].id = k; return M[k]; }) };
    }
    function seri(a, b, al, kon){ var R1 = satirlar(a, b, 'gun', kon), m = {}; R1.L.forEach(function(x){ m[x.sira] = x; }); var v = []; for(var g = a; g <= b; g++) v.push(m[g] ? (al === 'ctr' ? H.ctr(m[g]) : m[g][al]) : null); return v; }
    var alan = 'g';
    function ciz(){
      var kir = secDeger(kok, 'kirilim', 'alan'), kip = D.kip === 'tum' ? 'yok' : secDeger(kok, 'karsi', 'onceki'), kon = secDeger(kok, 'konum').split('|').filter(Boolean), kar = H.karsi(D.a, D.b, kip), gov = $('[data-rp-ozet]', kok), kirAd = { alan:'Alan', sayfa:'Sayfa', tur:'Tür', kampanya:'Kampanya', marka:'Marka', kreatif:GOR(), gun:'Gün' }[kir], ekk = $('[data-rp-ek]', kok); if(ekk) ekk.innerHTML = ''; if(KIP()) $$('.kb-secim[data-rp-sec="karsi"]', kok).forEach(function(x){ x.style.display = D.kip === 'tum' ? 'none' : ''; }); SZ.tur = secDeger(kok, 'tur').split('|').filter(Boolean); SZ.sayfa = secDeger(kok, 'sayfa').split('|').filter(Boolean); SZ.kampanya = secDeger(kok, 'kampanya').split('|').filter(Boolean);
      if(kaynak() !== 'demo'){ var gr = kaynak() === 'gercek'; gov.innerHTML = ''; tb.innerHTML = bos(gr ? 'Gerçek ölçüm henüz yok' : 'Önizleme sayımı yok', gr ? 'Genel yayın açılınca gerçek gösterim ve tıklamalar burada toplanır.' : 'Yönetici önizlemeleri bu dönemde sayım üretmedi.', '<button type="button" class="btn btn-ghost btn-sm" data-rp-demo>Örnek sayımı göster</button>'); sr = null; return; }
      var X = satirlar(D.a, D.b, kir, kon), Y = kar ? satirlar(kar[0], kar[1], kir, kon) : null, o = X.top, e = Y && Y.top.g ? Y.top : null, dil = RP.gecenDilim(D.a, D.b, kip);
      var kt = function(ad, ikon, ton, v, ev, tip, git){ var d = kar ? H.degisim(v, ev, tip) : null; return { ad:ad, ikon:ikon, ton:ton, deger:bicim(v, tip), alt: d ? (d.d ? d.m + ' ' + dil : d.m) : '', yon: d && d.d ? (d.d > 0 ? 'up' : 'down') : 'flat', ok: d && d.d ? (d.d > 0 ? 'up' : 'down') : '', git:git }; };
      gov.innerHTML = RP.kpiler([kt('Görünür gösterim', 'fa-eye', 'info', o.g, e && e.g), kt('Tıklama', 'fa-hand-pointer', 'ok', o.t, e && e.t), kt('Tıklama oranı', 'fa-percent', '', H.ctr(o), e && H.ctr(e), 'yuzde2'), kt('Görünürlük oranı', 'fa-bullseye', 'info', o.s ? o.g / o.s * 100 : null, e && e.s ? e.g / e.s * 100 : null, 'yuzde'), kt('Döngü gösterimi', 'fa-arrows-rotate', '', o.d, e && e.d), { ad:'Ölçülen kampanya', ikon:'fa-bullhorn', deger:sayi(satirlar(D.a, D.b, 'kampanya', kon).L.filter(function(x){ return x.g; }).length), alt:'Dönemde sayımı olan' }]) + '<section class="pnl-card dash-row" data-rp-grafik></section>';
      (function grafik(){ var kart = $('[data-rp-grafik]', gov); if(D.a === D.b){ RP.tekGun(kart, D.a); return; } var A = { g:['Görünür gösterim', null], t:['Tıklama', null], ctr:['Tıklama oranı', 'yuzde2'] }, et = [], uz = [], uo = []; for(var g = D.a; g <= D.b; g++){ et.push(kT(g)); uz.push(kT(g) + ' ' + GUN[hg(g)]); if(kar) uo.push(kT(kar[0] + g - D.a)); } var se = [{ ad:'Bu dönem', v:seri(D.a, D.b, alan, kon) }]; if(e) se.push({ ad: kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem', v:seri(kar[0], kar[1], alan, kon), kesik:1, uzun:uo });
        RP.grafikKarti(kart, { baslik:'Günlük eğilim', ad:'Günlük ' + A[alan][0], birim:A[alan][0], tip:A[alan][1], etiket:et, uzun:uz, seri:se }, '<div class="rp-segment" role="group" aria-label="Ölçü">' + Object.keys(A).map(function(k){ return '<button type="button" data-olc="' + k + '" aria-pressed="' + (k === alan) + '">' + (k === 'g' ? 'Gösterim' : k === 'ctr' ? 'Oran' : 'Tıklama') + '</button>'; }).join('') + '</div>'); $$('[data-olc]', kart).forEach(function(x){ x.addEventListener('click', function(){ alan = x.dataset.olc; grafik(); var y = $('[data-olc="' + alan + '"]', kart); if(y) y.focus(); }); }); })();
      var q = (ara && ara.value || '').toLocaleLowerCase('tr-TR').trim(), L = X.L.filter(function(x){ return !q || (x.ad + ' ' + x.alt).toLocaleLowerCase('tr-TR').indexOf(q) > -1; }).sort(function(p, r){ return kir === 'gun' ? r.sira - p.sira : r.g - p.g; }), em = {}; if(Y) Y.L.forEach(function(x){ em[x.id] = x; });
      sr = { kir:kirAd, L:L, kon:kon, rota:RKL.kampanyalar.some(function(K){ return K.rota || K.etkilesim; }) }; if(!L.length){ tb.innerHTML = q ? bos('Bu aramayla sonuç yok', 'Arama metnini kısaltın.') : bos('Bu dönemde ölçüm yok', 'Daha geniş bir dönem seçin.'); return; }
      tb.innerHTML = tabloH({ ad:'Ölçümler', sutun:[kirAd, 'Görünür', 'Tıklama', 'Tıklama oranı', 'Görünürlük', 'Döngü'].concat(kir === 'gun' ? [] : ['Değişim']), satir:L.map(function(x){ var ay = kir === 'gun' ? null : H.degisim(x.g, Y ? (em[x.id] ? em[x.id].g : null) : null), git = kir === 'kampanya' && RKL.kampanyaGit ? RKL.kampanyaGit : ''; return [anaH(x.ad, x.alt, git), sayi(x.g), sayi(x.t), yuzde(H.ctr(x), 2), x.s ? yuzde(x.g / x.s * 100) : '—', sayi(x.d)].concat(kir === 'gun' ? [] : [ay ? dgH(ay) : '—']); }).concat(q ? [] : [(function(){ var r = ['Toplam', sayi(o.g), sayi(o.t), yuzde(H.ctr(o), 2), o.s ? yuzde(o.g / o.s * 100) : '—', sayi(o.d)].concat(kir === 'gun' ? [] : [e ? dgH(H.degisim(o.g, e.g)) : '—']); r.sinif = 'toplam'; return r; })()]) });
      kisalt(L.length);
      if(ekk) ekk.innerHTML = ekler(D.a, D.b, kon);
      kimGordu(D.a, D.b);
    }
    /* [data-rp-kim="cihaz|kanal|konum|uyelik"] olan sayfada: rapordaki dağılımın aynısı, kampanya kampanya toplanır */
    function kimGordu(a, b){
      $$('[data-rp-kim]', kok).forEach(function(kart){
        var M = {}, tp = top4();
        kampanyalar().forEach(function(K){ var t = top4(); K.kreatif.forEach(function(k){ ekle(t, H.kreatifTop(k, K, a, b)); }); if(!t.g) return; ekle(tp, t); H.kirilim(t, (K.dagilim || RKL.dagilim)[kart.dataset.rpKim]).forEach(function(x){ ekle(M[x.ad] = M[x.ad] || { ad:x.ad, alt:x.alt, s:0, g:0, t:0, d:0 }, x); }); });
        var L = Object.keys(M).map(function(k){ return M[k]; }).sort(function(p, q){ return (p.ad === 'Diğer') - (q.ad === 'Diğer') || q.g - p.g; });
        kart.innerHTML = '<div class="pc-head"><h2 class="pc-title">' + esc(kart.dataset.ad) + '</h2></div>' + (L.length ? tabloH({ ad:kart.dataset.ad, sutun:krSutun(kart.dataset.sutun, 1), satir:krSatir(L, tp, 1) }) : '<p class="fhint rp-ic">Bu dönemde kayıt yok.</p>');
      });
    }
    /* uzun kırılımda önce ilk 12 satır; kalanı tek düğmeyle (gün kırılımı tam kalır) */
    var acik = false;
    function kisalt(n){
      if(acik || n <= 16 || secDeger(kok, 'kirilim', 'alan') === 'gun') return;
      var t = $$('tbody tr', tb).slice(12, n), k = document.createElement('div'); t.forEach(function(x){ x.hidden = true; });
      k.className = 'rp-devam'; k.innerHTML = '<button type="button" class="btn btn-ghost btn-sm">Kalan ' + (n - 12) + ' satırı göster</button>';
      $('button', k).addEventListener('click', function(){ acik = true; k.hidden = true; t.forEach(function(x){ x.hidden = false; }); var ilk = $('.rp-ad', t[0]); ilk.tabIndex = -1; ilk.focus(); });
      tb.appendChild(k);
    }
    /* Dada Route ve etkileşim ölçüleri (olan markada) */
    function ekler(a, b, kon){
      var rt = {}, et = [], kart = function(ad, sutun, satir, not){ return '<section class="pnl-card dash-row"><div class="pc-head"><h2 class="pc-title">' + ad + '</h2></div>' + tabloH({ ad:ad, sutun:sutun, satir:satir }) + (not ? '<p class="fhint rp-ic">' + not + '</p>' : '') + '</section>'; };
      RKL.kampanyalar.forEach(function(K){ var p = konPay(K, kon), kr = K.kreatif.filter(uygun).map(function(k){ var o = H.kreatifTop(k, K, a, b); return { k:k, g:o.g * (p == null ? 1 : p), t:o.t * (p == null ? 1 : p) }; });
        kr.forEach(function(x){ var q = K.rota && K.rota[x.k.alan]; if(!q || !x.g) return; var y = rt[x.k.alan] = rt[x.k.alan] || { g:0, t:0, e:0, d:0, s:0 }; y.g += x.g; y.t += x.t; y.e += x.g * q[0]; y.d += x.g * q[1]; y.s += x.g * q[2]; });
        (K.etkilesim || []).forEach(function(e){ var g = kr.filter(function(x){ return e[2].indexOf(x.k.kod) > -1; }).reduce(function(s, x){ return s + x.g; }, 0); if(g) et.push({ ad:e[0], alt:K.ad + (e[1] ? ' · ' + e[1] : ''), g:g, n:g * e[3] }); }); });
      var tr0 = [0, 0, 0, 0, 0], R0 = Object.keys(rt).map(function(k){ var y = rt[k], v = [y.g, y.t, y.e, y.d, y.s].map(Math.round); v.forEach(function(n, i){ tr0[i] += n; }); return [anaH(RKL.alanlar[k][0], KIP() ? '' : k)].concat(v.map(function(n){ return sayi(n); })); }); if(R0.length > 1) R0.push(topS(['Toplam'].concat(tr0.map(function(n){ return sayi(n); }))));
      return (R0.length ? kart('Dada Route', ['Yerleşim', 'Görünür', 'Tıklama', 'Güzergâha Ekle', 'Eklenen durak', 'Etkileşim'], R0) : '') + (et.length ? kart('Etkileşim', ['Etkileşim', 'Sayı', 'Oran'], et.sort(function(x, y){ return y.n - x.n; }).map(function(x){ return [anaH(x.ad, x.alt), sayi(x.n), yuzde(x.n / x.g * 100, 2)]; }), 'Etkileşim, tıklama sayısına girmez. Oran görünür gösterime göredir.') : '');
    }
    kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); }); if(ara) ara.addEventListener('input', ciz);
    document.addEventListener('click', function(e){ var k = e.target.closest('[data-rp-kaynak]'); if(e.target.closest('[data-rp-demo]')) k = $('[data-rp-kaynak="demo"]', kok); if(k){ $$('[data-rp-kaynak]', kok).forEach(function(x){ x.classList.toggle('is-on', x === k); x.setAttribute('aria-pressed', x === k); }); ciz(); }
      if(e.target.closest('[data-rp-csv]')){ if(!sr){ bildir('Bu görünümde aktarılacak satır yok', 'uyari'); return; } indir(R().marka + '-reklam-performans-' + iso(D.a) + '_' + iso(D.b) + '.csv', csv([['Dönem', RP.aralik(D.a, D.b)], ['Sayım kaynağı', 'Örnek']].concat(KIP() ? [['Reklam veren', R().veren], ['Kampanya', SZ.kampanya.length ? kampanyalar().map(function(K){ return K.ad; }).join(', ') : 'Bütün kampanyalar']] : [], [['Konum', sr.kon.length ? sr.kon.join(', ') : 'Bütün konumlar'], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], [], [sr.kir, 'Ayrıntı', 'Sunulan', 'Görünür gösterim', 'Döngü gösterimi', 'Tıklama', 'Tıklama oranı %'].concat(sr.rota ? ['Güzergâha Ekle tıklaması', 'Güzergâha eklenen durak', 'Etkileşim'] : [])], sr.L.map(function(x){ return [x.ad, x.alt, x.s, x.g, x.d, x.t, oranC(H.ctr(x))].concat(sr.rota ? [Math.round(x.re), Math.round(x.rd), Math.round(x.et)] : []); })))); } });
    ciz(); setTimeout(ciz, 60);
  }

  /* ---------- sayfa: rapor detayı ---------- */
  RP.raporBul = function(){ var q = new URLSearchParams(location.search), L = RK().raporlar, r; if(q.get('kampanya') && q.get('bas') && q.get('bit')){ r = L.filter(function(x){ return x.kampanya === q.get('kampanya') && x.bas === q.get('bas') && x.bit === q.get('bit'); })[0]; return r || { id:null, kampanya:q.get('kampanya'), bas:q.get('bas'), bit:q.get('bit'), durum:'Taslak', olusturuldu:'Şimdi' }; } return L.filter(function(x){ return x.id === q.get('rapor'); })[0] || L[0]; };
  /* reklam veren yalnız kendi dosyasındaki raporu açar; adreste başka kimlik varsa hiçbir sayı çizilmez */
  var asilBul = RP.raporBul; RP.raporBul = function(){ if(!KIP()) return asilBul(); var id = new URLSearchParams(location.search).get('rapor'); return RK().raporlar.filter(function(x){ return x.id === id; })[0] || null; };
  RP.yabanci = function(kok){ if(window.RV && window.RV.yok){ $$('.rp-ornek').forEach(function(x){ x.remove(); }); window.RV.yok('rapor/index.html', 'Raporlarıma Dön'); return; } $$('[data-rp-veren]').forEach(function(x){ x.textContent = 'Rapor'; }); $$('.rp-ornek, [data-rp-pdf], [data-rp-ac], [data-rp-csv]').forEach(function(x){ x.hidden = true; }); kok.innerHTML = '<section class="pnl-card">' + bos('Bu kayıt hesabınıza ait değil', 'Size gönderilen raporlar Raporlarım sayfasında.', '<a class="btn btn-ghost btn-sm" href="index.html">Raporlarıma Dön</a>') + '</section>'; };
  var krSutun = function(b, pay){ return [b, 'Görünür gösterim'].concat(pay ? ['Pay'] : [], ['Tıklama', 'CTR']); };
  var krSatir = function(L, top, pay){ return L.map(function(r){ return [anaH(r.ad, r.alt), sayi(r.g)].concat(pay ? [yuzde(r.g / top.g * 100)] : [], [sayi(r.t), yuzde(H.ctr(r), 2)]); }); };
  var topS = function(d){ d.sinif = 'toplam'; return d; };
  RP.raporKartlari = function(V){
    if(V.toplam){ var q = V.ozet, z = function(ad, ikon, ton, deger, alt){ return { ad:ad, ikon:ikon, ton:ton, deger:deger, alt:alt, yon:'sade' }; }; return [z('Gösterim', 'fa-eye', 'info', sayi(q.g), 'Kampanya başından beri'), z('Tıklama', 'fa-hand-pointer', 'ok', sayi(q.t), 'Kampanya başından beri'), z('CTR', 'fa-percent', '', yuzde(q.ctr, 2), 'Tıklama ÷ gösterim'), q.limit ? z('Gösterim limiti', 'fa-flag-checkered', '', yuzde(q.limitOran, 0), sayi(q.g) + ' / ' + sayi(q.limit)) : z('Günlük ortalama', 'fa-calendar-day', '', sayi(q.ort), q.gunler + ' yayın günü')]; }
    var o = V.ozet, e = V.onceki, dg = function(v, w, t){ if(V.karsiz) return { alt:RP.aralik(V.bas, V.bit), yon:'sade' }; var d = H.degisim(v, w, t); return { alt: d.yok ? 'Önceki dönem verisi yok' : d.d ? d.m + (V.yil ? ' geçen yıla göre' : ' önceki döneme göre') : d.m, yon: d.d ? (d.d > 0 ? 'up' : 'down') : 'flat', ok: d.d ? (d.d > 0 ? 'up' : 'down') : '' }; }, k = function(ad, ikon, ton, deger, x){ return Object.assign({ ad:ad, ikon:ikon, ton:ton, deger:deger, yon:'sade' }, typeof x === 'string' ? { alt:x } : x); };
    var KL = [k('Görünür gösterim', 'fa-eye', 'info', sayi(o.g), dg(o.g, e && e.g)), k('Tıklama', 'fa-hand-pointer', 'ok', sayi(o.t), dg(o.t, e && e.t)), k('CTR', 'fa-percent', '', yuzde(o.ctr, 2), e ? (V.yil ? 'Geçen yıl: ' : 'Önceki dönem: ') + yuzde(e.ctr, 2) : V.karsiz ? 'Tıklama ÷ görünür gösterim' : 'Önceki dönem verisi yok'), k('Günlük ortalama tekil', 'fa-user', 'info', sayi(o.tekil), 'Dönem toplamı değildir'),
      k('Görünürlük oranı', 'fa-bullseye', 'info', yuzde(o.gorunurluk), 'Görünür ÷ sunulan'), k('Günlük sıklık', 'fa-repeat', '', o.siklik == null ? '—' : sayi(o.siklik, 1) + ' kez', 'Gün içinde kişi başına'), o.hedef ? k('Hedefe ulaşma', 'fa-flag-checkered', o.g >= o.hedef ? 'ok' : '', yuzde(o.hedefOran, 0), sayi(o.g) + ' / ' + sayi(o.hedef)) : k('Döngü gösterimi', 'fa-arrows-rotate', '', sayi(o.d), 'Görünür gösterimden ayrı'), o.takipci == null ? (o.hedef ? k('Döngü gösterimi', 'fa-arrows-rotate', '', sayi(o.d), 'Görünür gösterimden ayrı') : k('Sunulan gösterim', 'fa-layer-group', '', sayi(o.s), 'Sayfada yüklenen'))  : k('Yeni marka takipçisi', 'fa-user-plus', 'ok', sayi(o.takipci), 'Dönem içinde')]; return V.coklu ? KL.filter(function(x){ return x.ad !== 'Günlük ortalama tekil' && x.ad !== 'Günlük sıklık'; }) : KL;
  };
  RP.teslimat = function(V){ var t = 0, v = V.gunluk.map(function(g){ t += g.g; return g.yok ? null : t; }), n = v.length, h = V.ozet.hedef, hb = 0; if(V.hedefGunluk) return [{ ad:'Teslim', v:v }, { ad:'Hedef', kesik:1, v:V.hedefGunluk.map(function(x, i){ hb += x; return V.gunluk[i].yok ? null : Math.round(hb); }) }]; return [{ ad:'Teslim', v:v }].concat(h ? [{ ad:'Hedef', kesik:1, v:v.map(function(_, i){ return Math.round(h * (i + 1) / n); }) }] : []); };
  RP.toplamKunye = function(V){ var k = V.kampanya, o = V.ozet; return [['Yayın', RP.aralik(gun(k.bas), gun(k.bit))], ['Yayın günü', o.gunler + ' gün'], ['Yerleşim', k.yer], ['Cihaz', k.cihaz], ['Hedef kitle', k.kitle], ['Gösterim limiti', o.limit ? sayi(o.limit) : 'Yok'], ['Günlük ortalama', sayi(o.ort) + ' gösterim'], ['Durum', k.durum]]; };
  function raporSayfa(kok){
    var r = RP.raporBul(); if(!r){ RP.yabanci(kok); return; } var V = H.rapor(r.kampanya, r.bas, r.bit), o = V.ozet, e = V.onceki, yol = RK().yol;
    $$('[data-rp-veren]').forEach(function(x){ x.textContent = V.veren; }); $$('[data-rp-alt]').forEach(function(x){ x.textContent = V.ad + ' · ' + RP.aralik(V.bas, V.bit); }); document.title = V.veren + ' · ' + document.title.replace(/^[^·]*· /, '');
    var ton = { 'Taslak':'wait', 'Gönderildi':'ok', 'Gönderilemedi':'warm', 'Gönderim sırasında':'info' }[r.durum] || 'off'; $$('[data-rp-durum]').forEach(function(x){ x.className = 'pstat ' + ton; x.textContent = r.durum; });
    $$('[data-rp-gonderim]').forEach(function(x){ x.hidden = x.dataset.rpGonderim !== r.durum; });
    $$('[data-rp-pdf]').forEach(function(x){ if(r.id){ x.href = yol + r.id + '.pdf'; if(!KIP()) x.setAttribute('download', r.id + '.pdf'); } else { x.removeAttribute('download'); x.href = '#'; x.addEventListener('click', function(ev){ ev.preventDefault(); RP.sponsorYazdir && RP.sponsorYazdir(V); }); } });
    $$('[data-rp-ac]').forEach(function(x){ x.addEventListener('click', function(){ if(r.id) window.open(yol + r.id + '.pdf', '_blank', 'noopener'); else RP.sponsorYazdir && RP.sponsorYazdir(V); }); });
    $$('[data-rp-csv]').forEach(function(x){ x.addEventListener('click', function(){ indir((r.id || RP.slug(V.veren + '-' + r.bas + '-' + r.bit)) + '.csv', RP.raporCsv(V)); }); });
    bolumCiz(V);
  }
  /* raporun bölümleri: rapor sayfası ve reklam veren panelindeki Performansım aynı çizimi kullanır */
  function bolumCiz(V){
    V.gunluk = V.gunluk || []; var o = V.ozet, e = V.onceki, ga = V.gunluk.map(function(g){ return kT(g.gun); }), gu = V.gunluk.map(function(g){ return kT(g.gun) + ' ' + GUN[hg(g.gun)]; }), ou = V.gunluk.map(function(_, i){ return kT(V.obas + i); });
    var P = { ozet:$('#rp-ozet'), nerede:$('#rp-nerede'), kim:$('#rp-kim'), icerik:$('#rp-icerik'), kreatif:$('#rp-kreatif'), gunluk:$('#rp-gunluk') }, K = function(b, g, sn){ return '<section class="pnl-card' + (sn ? ' ' + sn : '') + '"><div class="pc-head"><h2 class="pc-title">' + esc(b) + '</h2></div>' + g + '</section>'; };
    var kir = function(b, st, L, pay, not, sn, tp){ return K(b, L.length ? tabloH({ ad:b, sutun:krSutun(st, pay), satir:krSatir(L, o, pay).concat(tp ? [topS(['Toplam', sayi(o.g)].concat(pay ? ['%100,0'] : [], [sayi(o.t), yuzde(o.ctr, 2)]))] : []) }) + (not ? '<p class="fhint rp-ic">' + esc(not) + '</p>' : '') : '<p class="fhint rp-ic">Bu dönemde kayıt yok.</p>', sn); };
    /* Tüm süre seçiliyken önceki dönem yoktur: son günler, aynı uzunluktaki önceki günlerle karşılaştırılır */
    function kiyasKart(){ var z = V.kiyas, ad = 'Önceki dönemle karşılaştırma'; return K(ad, z ? tabloH({ ad:ad, sutun:['Metrik', 'Önceki ' + z.gun + ' gün', 'Son ' + z.gun + ' gün', 'Değişim'], satir:[['Görünür gösterim', 'g'], ['Tıklama', 't'], ['Döngü gösterimi', 'd']].map(function(m){ return [anaH(m[0], m[1] === 'd' ? 'Ayrı sayılır' : ''), sayi(z.once[m[1]]), sayi(z.bu[m[1]]), dgH(H.degisim(z.bu[m[1]], z.once[m[1]]))]; }) }) : bos('Önceki dönem yok', 'Karşılaştırma için en az iki haftalık ölçüm gerekir.')); }
    if(V.toplam){
      if(!o.g){ P.ozet.innerHTML = '<section class="pnl-card">' + bos('Henüz gösterim yok', 'Kampanya yayına girince sayılar burada toplanır.') + '</section>'; return; }
      P.ozet.innerHTML = RP.kpiler(RP.raporKartlari(V)) + '<div class="rp-izgara"><section class="pnl-card"><div class="pc-head"><h2 class="pc-title">Rapor özeti</h2></div><ul class="rp-madde">' + V.maddeler.map(function(m){ return '<li><b>' + esc(m[0]) + '</b> ' + esc(m[1]) + '</li>'; }).join('') + '</ul></section>' + K('Kampanya künyesi', '<dl class="rp-kunye">' + RP.toplamKunye(V).map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>') + '</div>';
      $('#rp-kampanya').innerHTML = K(V.veren + ' kampanyaları', toplamTablo(V)); return;
    }
    if(!o.g && V.canli){ Object.keys(P).forEach(function(z){ P[z].innerHTML = '<section class="pnl-card">' + bos('Bu dönemde gösterim yok', 'Tarih aralığını genişletin.') + '</section>'; }); return; }
    if(!o.g){ P.ozet.innerHTML = RP.kpiler(RP.raporKartlari(V)) + '<section class="pnl-card">' + bos('Bu dönemde gösterim kaydedilmedi', 'Kampanya bu tarihlerde yayında değildi.') + '</section>'; return; }
    P.ozet.innerHTML = RP.kpiler(RP.raporKartlari(V)) + '<div class="rp-izgara"><section class="pnl-card' + (V.kiyasYok ? ' genis' : '') + '"><div class="pc-head"><h2 class="pc-title">Bu dönemin özeti</h2></div><ul class="rp-madde">' + V.maddeler.map(function(m){ return '<li><b>' + esc(m[0]) + '</b> ' + esc(m[1]) + '</li>'; }).join('') + '</ul></section>'
      + (V.karsiz ? V.kiyasYok ? '' : kiyasKart() : K(V.yil ? 'Geçen yılla karşılaştırma' : 'Önceki dönemle karşılaştırma', tabloH({ ad:V.yil ? 'Geçen yılla karşılaştırma' : 'Önceki dönemle karşılaştırma', sutun:['Metrik', V.yil ? 'Geçen yıl' : 'Önceki dönem', 'Bu dönem', 'Değişim'], satir:[['Görünür gösterim', 'g'], ['Tıklama', 't'], ['Döngü gösterimi', 'd']].map(function(m){ return [anaH(m[0], m[1] === 'd' ? 'Ayrı sayılır' : ''), e ? sayi(e[m[1]]) : '—', sayi(o[m[1]]), dgH(H.degisim(o[m[1]], e ? e[m[1]] : null))]; }) }))) + '<section class="pnl-card genis" data-g="teslim"></section><section class="pnl-card genis" data-g="g"></section><section class="pnl-card" data-g="t"></section><section class="pnl-card" data-g="ctr"></section><section class="pnl-card genis" data-g="hafta"></section></div>';
    P.nerede.innerHTML = '<div class="rp-izgara">' + K('Yerleşime göre', tabloH({ ad:'Yerleşime göre', sutun:['Yerleşim', 'Sunulan', 'Görünür', 'Görünürlük', 'Döngü', 'Tıklama', 'CTR'], satir:V.yerlesim.map(function(y){ return [anaH(y.ad, KIP() ? '' : y.alt), sayi(y.s), sayi(y.g), yuzde(y.g / y.s * 100), sayi(y.d), sayi(y.t), yuzde(H.ctr(y), 2)]; }).concat([topS(['Toplam', sayi(o.s), sayi(o.g), yuzde(o.gorunurluk), sayi(o.d), sayi(o.t), yuzde(o.ctr, 2)])]) }), 'genis') + kir('Sayfa türüne göre', 'Sayfa türü', V.sayfa, 1, '', 'genis', 1) + '</div>';
    P.kim.innerHTML = '<div class="rp-izgara">' + kir('Cihaz', 'Cihaz', V.cihaz, 1) + kir('Web ve uygulama', 'Kanal', V.kanal, 1) + kir('Dil', 'Dil', V.dil, 1) + kir('Üyelik', 'Kitle', V.uyelik, 1, R().uyelikNotu) + kir('Konum', 'Konum', V.konum, 1, 'Konum gösterim anında belirlenir; çok küçük konumlar “Diğer”e katılır.', 'genis', 1) + '</div>';
    P.icerik.innerHTML = '<div class="rp-izgara">' + V.icerik.map(function(i){ if(KIP() && !i.satir.length) return '<section class="pnl-card' + (V.icerik.length === 1 ? ' genis' : '') + '"><div class="pc-head"><h2 class="pc-title">' + esc(i.baslik) + '</h2></div>' + bos('Gösterim yok', 'Bu dönemde ' + i.yer + ' gösterim yok.') + '</section>'; return kir(i.baslik, i.sutun, i.satir, 0, i.satir.length ? '' : 'Bu dönemde ' + i.yer + ' gösterim yok.', V.icerik.length === 1 ? 'genis' : ''); }).join('')
      + (V.rota && V.rota.length ? K('Dada Route', tabloH({ ad:'Dada Route', sutun:['Yerleşim', 'Görünür', 'Tıklama', 'Güzergâha Ekle', 'Eklenen durak', 'Etkileşim'], satir:V.rota.map(function(x){ return [anaH(x.ad, KIP() ? '' : x.alt), sayi(x.g), sayi(x.t), sayi(x.ekle), sayi(x.durak), sayi(x.etki)]; }).concat([topS(['Toplam', sayi(V.rotaTop.g), sayi(V.rotaTop.t), sayi(V.rotaTop.ekle), sayi(V.rotaTop.durak), sayi(V.rotaTop.etki)])]) }), 'genis') + K('Hedef türüne göre', tabloH({ ad:'Hedef türüne göre', sutun:['Hedef', 'Görünür', 'Tıklama', 'Güzergâha Ekle', 'Eklenen durak'], satir:V.rotaHedef.map(function(x){ return [anaH(x.ad, x.alt), sayi(x.g), sayi(x.t), sayi(x.ekle), sayi(x.durak)]; }) })) + K('En çok seçilen seçenekler', tabloH({ ad:'En çok seçilen seçenekler ve tıklanan noktalar', sutun:['Seçenek ya da nokta', 'Sayı', 'Pay'], satir:V.oge.map(function(x){ return [anaH(x.ad, x.alt), sayi(x.sayi), yuzde(x.pay)]; }) })) : '')
      + (V.etkilesim && V.etkilesim.length ? K('Etkileşim', tabloH({ ad:'Etkileşim', sutun:['Etkileşim', 'Sayı'], satir:V.etkilesim.map(function(x){ return [anaH(x.ad, x.alt), sayi(x.sayi)]; }) }) + '<p class="fhint rp-ic">Tıklama ve CTR sayısına girmez.</p>', 'genis') : '') + '</div>';
    P.kreatif.innerHTML = (V.coklu && V.kampanyalar.length > 1 ? kir('Reklamlara göre', 'Reklam', V.kampanyalar, 1, '', 'dash-row', 1) : '') + K(GOR() + ' karşılaştırması', tabloH({ ad:GOR() + ' karşılaştırması', sutun:[GOR(), 'Yayın günleri', 'Görünür gösterim', 'Tıklama', 'CTR'], satir:V.kreatif.map(function(k){ return [anaH(k.ad, (k.reklam ? k.reklam + ' · ' : '') + V_alan(k) + ' · ' + k.kod), RP.kreatifTarih(k), sayi(k.g), sayi(k.t), yuzde(H.ctr(k), 2)]; }).concat([topS(['Toplam', '', sayi(o.g), sayi(o.t), yuzde(o.ctr, 2)])]) }));
    P.gunluk.innerHTML = K('Günlük veriler', tabloH({ ad:'Günlük veriler', sik:1, sutun:['Gün', 'Sunulan', 'Görünür', 'Döngü', 'Tıklama', 'CTR', 'Tekil'], satir:V.gunluk.map(function(g){ if(g.yok) return [esc(kT(g.gun) + ' ' + GUN[hg(g.gun)]), '—', '—', '—', '—', '—', '—']; var s = [esc(kT(g.gun) + ' ' + GUN[hg(g.gun)]), sayi(g.s), sayi(g.g), sayi(g.d), sayi(g.t), yuzde(H.ctr(g), 2), sayi(g.tekil)]; if(hg(g.gun) > 4) s.sinif = 'hs'; return s; }).concat([topS(['Toplam', sayi(o.s), sayi(o.g), sayi(o.d), sayi(o.t), yuzde(o.ctr, 2), '—'])]) }) + '<p class="fhint rp-ic">Hafta sonu satırları açık zeminlidir. Tekil ziyaretçi günler arasında toplanmaz.</p>');
    var ot = $('#rp-olcum [data-rp-elenen]'); if(ot) ot.textContent = 'Bu dönem elenen bot olayı: ' + sayi(o.bot) + '. Gösterimsiz tıklama: ' + sayi(o.gosterimsiz) + '.';
    var G = function(k){ return $('[data-g="' + k + '"]', P.ozet); };
    if(V.gunluk.length < 2){ RP.tekGun(G('teslim'), V.bas); ['g', 't', 'ctr', 'hafta'].forEach(function(k){ G(k).remove(); }); return; }
    RP.grafikKarti(G('teslim'), { baslik: o.hedef ? 'Hedefe göre teslimat' : 'Birikimli teslimat', ad:'Birikimli görünür gösterim', birim:'Birikimli görünür gösterim', etiket:ga, uzun:gu, seri:RP.teslimat(V) });
    var og = V.oncekiGunluk.length ? [{ ad:V.yil ? 'Geçen yıl' : 'Önceki dönem', kesik:1, v:V.oncekiGunluk, uzun:ou }] : []; RP.grafikKarti(G('g'), { ad:'Günlük görünür gösterim', birim:'Görünür gösterim', etiket:ga, uzun:gu, seri:[{ ad:'Bu dönem', v:V.gunluk.map(function(g){ return g.yok ? null : g.g; }) }].concat(og) });
    RP.grafikKarti(G('t'), { ad:'Günlük tıklama', birim:'Tıklama', etiket:ga, uzun:gu, yuk:200, seri:[{ ad:'Tıklama', v:V.gunluk.map(function(g){ return g.yok ? null : g.t; }) }] }); RP.grafikKarti(G('ctr'), { ad:'Günlük CTR', birim:'Tıklama ÷ görünür gösterim', tip:'yuzde2', etiket:ga, uzun:gu, yuk:200, seri:[{ ad:'CTR', v:V.gunluk.map(function(g){ return H.ctr(g); }) }] });
    RP.grafikKarti(G('hafta'), { tur:'sutun', ad:'Haftanın günlerine göre ortalama', birim:'Günlük ortalama görünür gösterim', ilkSutun:'Gün', degerli:1, yuk:200, etiket:V.hafta.map(function(h){ return ({ Pazartesi:'Pzt', Cumartesi:'Cmt' }[h.ad] || h.ad.slice(0, 3)); }), uzun:V.hafta.map(function(h){ return h.ad; }), seri:[{ ad:'Ortalama', v:V.hafta.map(function(h){ return h.ort; }) }] });
  }

  /* ---------- sayfa: reklam veren paneli · Performansım (aynı bölümler, seçilen tarih ve reklam) ---------- */
  function performansVeren(kok){
    var RKL = RK(), D = RP.donem(kok, ciz), eski = '';
    function ciz(){
      var s = secDeger(kok, 'kampanya').split('|').filter(Boolean), KL = RKL.kampanyalar.filter(function(K){ return !s.length || s.indexOf(K.id) > -1; }), kip = D.kip === 'tum' ? 'yok' : secDeger(kok, 'karsi', 'onceki'), im = [D.a, D.b, kip, s.join()].join('|');
      $$('.kb-secim[data-rp-sec="karsi"]', kok).forEach(function(x){ x.style.display = D.kip === 'tum' ? 'none' : ''; }); if(im === eski) return; eski = im;
      var V = H.toplu(KL, D.a, D.b, kip); V.kiyasYok = kip === 'yok' && D.kip !== 'tum'; bolumCiz(V); if(RP.kartEk) RP.kartEk($('#rp-ozet'));
    }
    kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); }); ciz();
  }

  /* ---------- sayfa: rapor listesi (yeni rapor formu) ---------- */
  function raporlarSayfa(kok){
    var F = $('[data-rp-form]', kok), O = $('[data-rp-onizleme]', kok); if(!F) return; var RKL = RK();
    var al = function(ad){ var s = $('[data-rp-al="' + ad + '"]', F); return s; };
    function yeniK(v){ return RKL.kampanyalar.filter(function(x){ return x.veren === v; }).sort(function(p, q){ return p.bas < q.bas ? 1 : p.bas > q.bas ? -1 : 0; })[0]; }
    function oku(){ var v = al('veren').dataset.deger, k = al('kampanya').dataset.deger, t = RKL.toplam ? (function(){ var w = k ? H.kampanya(k) : yeniK(v); return w ? [w.bas, w.bit < iso(bugun()) ? w.bit : iso(bugun())] : v ? [iso(bugun()), iso(bugun())] : ['', '']; })() : [al('bas'), al('bit')].map(function(x){ var m = /^(\d{4})-(\d\d?)-(\d\d?)/.exec(x.dataset.secili || x.dataset.deger || ''); return m ? m[1] + '-' + ikiH(+m[2]) + '-' + ikiH(+m[3]) : ''; }), ok = true; (RKL.toplam ? [['veren', v]] : [['veren', v], ['bas', t[0]], ['bit', t[1]]]).forEach(function(x){ var fr = al(x[0]).closest('.frow'); fr.classList.toggle('has-error', !x[1]); if(!x[1]) ok = false; }); var hata = $('[data-rp-hata]', F); hata.hidden = true; if(ok && (t[0] > t[1] || gun(t[1]) - gun(t[0]) > 365)){ hata.hidden = false; $('span', hata).textContent = t[0] > t[1] ? 'Bitiş, başlangıçtan önce olamaz.' : 'Rapor dönemi en çok 366 gün olabilir.'; ok = false; } if(!ok) return null; var kl = RKL.kampanyalar.filter(function(x){ return x.veren === v; }), K = k ? H.kampanya(k) : RKL.toplam ? yeniK(v) : kl[0]; return { veren:v, K:K, bas:t[0], bit:t[1] }; }
    F.addEventListener('click', function(e){ var b = e.target.closest('[data-rp-onizle],[data-rp-olustur]'); if(!b) return; e.preventDefault(); var x = oku(); if(!x){ var ilk = $('.frow.has-error button', F); if(ilk) ilk.focus(); return; }
      var V = x.K && H.rapor(x.K.id, x.bas, x.bit), git = x.K ? RKL.raporSayfa + '?kampanya=' + x.K.id + '&bas=' + x.bas + '&bit=' + x.bit : '';
      if(b.hasAttribute('data-rp-olustur') && V && V.ozet.g){ location.href = git; return; }
      O.hidden = false; if(!V || !V.ozet.g){ O.innerHTML = RKL.toplam ? bos('Henüz gösterim yok', x.veren + ' için sayılmış gösterim bulunamadı; rapor boş olur.') : bos('Bu dönemde gösterim yok', x.veren + ' için seçilen dönemde sayım bulunamadı; rapor boş olur.'); O.scrollIntoView({ block:'nearest' }); return; }
      var hz = RKL.raporlar.filter(function(r){ return r.kampanya === x.K.id && r.bas === x.bas && r.bit === x.bit; })[0];
      O.innerHTML = '<div class="pc-head rp-bas"><h2 class="pc-title">Önizleme · ' + esc(V.veren) + '</h2><div class="rp-bas-sag">' + (hz ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + RKL.yol + hz.id + '.pdf"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i>PDF’i aç</a>' : '<button type="button" class="btn btn-ghost btn-sm" data-rp-yazdir><i class="fa-solid fa-file-pdf" aria-hidden="true"></i>PDF’i aç</button>') + '<a class="btn btn-acc btn-sm" href="' + git + '"><i class="fa-solid fa-file-circle-check" aria-hidden="true"></i>Oluştur</a></div></div><div class="pc-body">' + RP.kpiler(RP.raporKartlari(V).slice(0, 4)) + '</div>' + (V.toplam ? toplamTablo(V) : tabloH({ ad:'Yerleşim önizlemesi', sutun:['Yerleşim', 'Görünür gösterim', 'Tıklama', 'CTR'], satir:krSatir(V.yerlesim, V.ozet) }));
      var y = $('[data-rp-yazdir]', O); if(y) y.addEventListener('click', function(){ RP.sponsorYazdir(V); }); O.scrollIntoView({ block:'start', behavior:'smooth' }); });
    F.addEventListener('kb-secim', function(e){ if(e.target !== al('veren')) return; var v = al('veren').dataset.deger; $$('.kb-secim-liste button[data-veren]', al('kampanya')).forEach(function(b){ b.hidden = !!v && b.dataset.veren !== v; }); var s = $('.kb-secim-liste button.is-sec', al('kampanya')); if(s && s.hidden) $('.kb-secim-liste button', al('kampanya')).click(); });
  }

  /* ---------- kayıtlı görünüm: sekme + dönem + karşılaştırma (bu tarayıcıda) ---------- */
  var GK = function(){ return 'rp-gorunum-' + R().marka; }, gorOku = function(){ try { return JSON.parse(localStorage.getItem(GK())) || []; } catch(_){ return []; } }, gorYaz = function(L){ try { localStorage.setItem(GK(), JSON.stringify(L)); return true; } catch(_){ return false; } };
  function gorunumKaydet(kok){
    var b = $('[data-rp-kaydet]'); if(!b) return;
    var q = new URLSearchParams(location.search), don = q.get('donem'), kar = q.get('karsi');
    setTimeout(function(){ var d = don && $('[data-aralik="' + don + '"],[data-rp-aralik="' + don + '"]', kok), s = kar && $('[data-rp-sec="karsi"] .kb-secim-liste [data-deger="' + kar + '"]', kok); if(d && !d.classList.contains('is-on')) d.click(); if(s && !s.classList.contains('is-sec')) s.click(); }, 80);
    b.addEventListener('click', function(){
      var t = $('.sa-form-tab.is-on[data-panel]', kok), a = $('[data-aralik].is-on, [data-rp-aralik].is-on', kok), k = a ? a.dataset.aralik || a.dataset.rpAralik : '', ka = secDeger(kok, 'karsi', 'onceki');
      if(!k || k === 'ozel'){ bildir('Özel tarih kaydedilmez; hazır bir dönem seçin', 'uyari'); return; }
      var x = { ad:t.textContent.trim(), alt:a.textContent.trim() + ' · ' + ({ onceki:'Önceki dönemle', yil:'Geçen yılla', yok:'Karşılaştırma yok' })[ka], git:'index.html?sekme=' + t.dataset.panel + '&donem=' + k + '&karsi=' + ka }, L = gorOku().filter(function(y){ return y.git !== x.git; }); L.unshift(x);
      bildir(gorYaz(L.slice(0, 20)) ? 'Görünüm kaydedildi; Hazır Raporlar sayfasında' : 'Tarayıcı kayda izin vermedi', gorOku().length ? '' : 'uyari'); });
  }
  /* ---------- sayfa: hazır raporlar (listeler ortak bileşenle; toplu işlem, planlı gönderim, kayıtlı görünümler) ---------- */
  function hazirSayfa(kok){
    var P = R().planli, F = $('[data-rp-plan-form]', kok), T = $('[data-rp-plan]', kok), G = $('[data-rp-gorunum]', kok), L = P ? P.satir.map(function(r){ return r.slice(); }) : [], duz = -1, cok = null;
    var ALAN = ['rapor', 'siklik', 'alici', 'bicim'], sec = function(a){ return $('[data-rp-pl="' + a + '"]', F); }, satirAd = function(tr){ return tr.dataset.baslik; };
    var secili = function(liste){ return $$('tr[data-satir]', liste).filter(function(r){ var k = $('.kb-onay-kutu', r); return k && k.checked && r._kbGecti !== false; }); }, birak = function(liste){ var b = $('[data-secim-temizle]', liste); if(b) b.click(); };
    var sekme = function(id){ var b = $('.sa-form-tab[data-panel="rp-' + id + '"]', kok); if(b && !b.classList.contains('is-on')) b.click(); };
    function sec1(a, v){ var b = $$('.kb-secim-liste button', sec(a)).filter(function(x){ return x.dataset.deger === v; })[0]; if(b) b.click(); }
    function ciz(){ T.innerHTML = tabloH({ ad:'Planlı gönderimler', sutun:['Rapor', 'Sıklık', 'Alıcı rolü', 'Biçim', 'Sonraki gönderim', 'Durum', ''], satir:L.map(function(r, i){ return [anaH(r[0]), esc(r[1]), esc(r[2]), esc(r[3]), '<span class="kb-tarih">' + esc(r[5] ? r[4] : '—') + '</span>', '<span class="pstat ' + (r[5] ? 'ok' : 'off') + '">' + (r[5] ? 'Aktif' : 'Duraklatıldı') + '</span>', '<span class="row-acts"><button type="button" class="ia-btn" data-pl-duz="' + i + '" aria-label="' + esc(r[0]) + ' gönderimini düzenle" title="Düzenle"><i class="fa-solid fa-pen" aria-hidden="true"></i></button><button type="button" class="ia-btn" data-pl-dur="' + i + '" aria-label="' + esc(r[0]) + ' gönderimini ' + (r[5] ? 'duraklat' : 'sürdür') + '" title="' + (r[5] ? 'Duraklat' : 'Sürdür') + '"><i class="fa-solid fa-' + (r[5] ? 'pause' : 'play') + '" aria-hidden="true"></i></button></span>']; }) }); }
    /* i: düzenlenen satır (-1 yeni) · adlar: listeden seçilen raporlar (hepsine aynı plan) */
    function ac(i, adlar){ duz = i; cok = adlar && adlar.length > 1 ? adlar : null; sekme('planli'); F.hidden = false; var r = L[i]; ALAN.forEach(function(a, j){ sec1(a, r ? r[j] : ''); sec(a).closest('.frow').classList.remove('has-error'); }); if(adlar) sec1('rapor', adlar[0]); sec('rapor').closest('.frow').hidden = !!cok; var n = $('[data-rp-pl-cok]', F); n.hidden = !cok; n.textContent = cok ? cok.length + ' rapor: ' + cok.join(', ') : ''; $('[data-rp-plan-kaydet] span', F).textContent = r ? 'Kaydet' : 'Ekle'; F.scrollIntoView({ block:'nearest' }); $$('.kb-secim-btn', F).filter(function(b){ return b.offsetParent; })[0].focus(); }
    var HAP = { pasif:'<span class="pstat off">Pasif</span>' };
    function pasif(tr, ps){ /* ps: pasif yap · değilse etkinleştir */
      var kd = $('[data-kt-durum]', tr), b = $('[data-kt-pasif]', tr); if(!tr._ilk) tr._ilk = tr.dataset.durum === 'pasif' ? ['guncel', '<span class="pstat ok">Güncel</span>'] : [tr.dataset.durum, kd.innerHTML];
      tr.dataset.durum = ps ? 'pasif' : tr._ilk[0]; kd.innerHTML = ps ? HAP.pasif : tr._ilk[1]; b.dataset.ktPasif = ps ? 1 : 0; b.title = ps ? 'Etkinleştir' : 'Pasif yap'; b.setAttribute('aria-label', satirAd(tr) + (ps ? ' etkinleştir' : ' pasif yap')); $('i', b).className = 'fa-solid fa-' + (ps ? 'play' : 'pause'); }
    var yenile = function(liste){ liste.dispatchEvent(new CustomEvent('kb-liste-yenile')); };
    kok.addEventListener('click', function(e){
      var rt = e.target.closest('[data-rt]'); if(rt){ var li = rt.closest('[data-liste]'), S = secili(li); if(!S.length) return;
        if(rt.dataset.rt === 'aktar'){ var bl = []; S.forEach(function(r){ if(r.dataset.bolum && bl.indexOf(r.dataset.bolum) < 0) bl.push(r.dataset.bolum); }); if(!bl.length){ bildir('Seçilen raporlar kendi sayfasından indirilir', 'uyari'); return; } location.href = 'disa-aktarim.html?bolum=' + bl.join(','); }
        if(rt.dataset.rt === 'plan'){ var adl = S.map(satirAd); birak(li); ac(-1, adl); }
        if(rt.dataset.rt === 'pasif'){ var D = S.filter(function(r){ return r.dataset.durum !== 'pasif'; }); birak(li); if(!D.length){ bildir('Seçilen raporlar zaten pasif', 'bilgi'); return; } D.forEach(function(r){ pasif(r, true); }); yenile(li); if(window.kbBildir) window.kbBildir(D.length + ' rapor pasife alındı', function(){ D.forEach(function(r){ pasif(r, false); }); yenile(li); }); }
        return; }
      /* listede hazır "Bu yıl": ortak tarih aralığında yok */
      var yl = e.target.closest('[data-rp-yil]'); if(yl){ var A = yl.closest('.kb-aralik'), bg = bugun(), y = tar(bg).getUTCFullYear(), t = $$('.kb-tarih-sec', A); t[0].kbAyarla({ y:y, a:0, g:1, h:0, m:0 }); t[1].kbAyarla({ y:y, a:tar(bg).getUTCMonth(), g:tar(bg).getUTCDate(), h:0, m:0 }); $$('.ka-hazir button', A).forEach(function(b){ b.classList.toggle('is-on', b === yl); b.setAttribute('aria-pressed', b === yl); }); A.dispatchEvent(new CustomEvent('kb-aralik', { bubbles:true, detail:{ bas:y + '-01-01', bit:iso(bg) } })); return; }
      var ab = e.target.closest('.ka-hazir [data-aralik]'); if(ab) $$('[data-rp-yil]', ab.parentNode).forEach(function(b){ b.classList.remove('is-on'); b.setAttribute('aria-pressed', false); });
      if(!P) return;
      var d = e.target.closest('[data-pl-duz]'), u = e.target.closest('[data-pl-dur]');
      if(e.target.closest('[data-rp-plan-ekle]')) ac(-1);
      var kp = e.target.closest('[data-kt-plan]'), ks = e.target.closest('[data-kt-pasif]');
      if(kp) ac(-1, [kp.dataset.ktPlan]);
      if(ks){ var ps = ks.dataset.ktPasif === '1', tr = ks.closest('tr'); pasif(tr, !ps); yenile(tr.closest('[data-liste]')); bildir(ps ? 'Rapor etkinleştirildi' : 'Rapor pasife alındı'); }
      if(d) ac(+d.dataset.plDuz);
      if(u){ var i = +u.dataset.plDur; L[i][5] = L[i][5] ? 0 : 1; ciz(); $('[data-pl-dur="' + i + '"]', T).focus(); bildir(L[i][5] ? 'Gönderim sürüyor' : 'Gönderim duraklatıldı'); }
      if(e.target.closest('[data-rp-plan-vaz]')){ F.hidden = true; $('[data-rp-plan-ekle]', kok).focus(); }
      if(e.target.closest('[data-rp-plan-kaydet]')){ var v = ALAN.map(function(a){ return sec(a).dataset.deger; }), ok = true; ALAN.forEach(function(a, j){ sec(a).closest('.frow').classList.toggle('has-error', !v[j]); if(!v[j]) ok = false; }); if(!ok){ $('.has-error button', F).focus(); return; }
        var s = P.siklik.filter(function(x){ return x[0] === v[1]; })[0], r = v.concat([s[1], duz > -1 ? L[duz][5] : 1]); if(duz > -1) L[duz] = r; else (cok || [v[0]]).forEach(function(a){ var q = r.slice(); q[0] = a; L.push(q); }); ciz(); F.hidden = true; $('[data-rp-plan-ekle]', kok).focus(); bildir(duz > -1 ? 'Planlı gönderim güncellendi' : cok ? cok.length + ' planlı gönderim eklendi' : 'Planlı gönderim eklendi'); }
      var g = e.target.closest('[data-gor-sil]'); if(g){ var K = gorOku(); K.splice(+g.dataset.gorSil, 1); gorYaz(K); gor(); bildir('Kayıtlı görünüm kaldırıldı'); }
    });
    function gor(){ var K = gorOku(); G.innerHTML = K.length ? tabloH({ ad:'Kayıtlı görünümler', sutun:['Görünüm', ''], satir:K.map(function(x, i){ return [anaH(x.ad, x.alt, x.git), '<span class="row-acts"><a class="pc-link" href="' + esc(x.git) + '">Aç<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><button type="button" class="ia-btn" data-gor-sil="' + i + '" aria-label="' + esc(x.ad) + ' görünümünü kaldır" title="Kaldır"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>']; }) }) : bos('Kayıtlı görünüm yok', 'Sistem Raporu sayfasında “Görünümü kaydet” ile eklenir.'); }
    if(P) ciz(); if(G) gor();
  }

  /* ---------- kurulum ---------- */
  function kur(){ var k = $('[data-rp]'); if(k && window.RAPOR && k.dataset.rp === 'hazir'){ hazirSayfa(k); return; } if(k && window.RAPOR && k.dataset.rp === 'sistem') gorunumKaydet(k); if(!k || !window.RAPOR) return; if(KIP()) sozKur(k); var t = k.dataset.rp; if(t === 'sistem') sekmeliSayfa(k, R().sistem); else if(t === 'site') sekmeliSayfa(k, R().site); else if(t === 'disa') disa(k); else if(t === 'performans') performans(k); else if(t === 'rapor') k.hasAttribute('data-rp-canli') ? performansVeren(k) : raporSayfa(k); else if(t === 'raporlar') raporlarSayfa(k); k.classList.add('rp-hazir'); }
  if(!document.documentElement.hasAttribute('data-rp-bekle')){ if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur(); }
})();
