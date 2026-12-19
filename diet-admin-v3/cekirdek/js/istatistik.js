/* Ziyaretçiler ve Etkileşimler · kaynak: ortak-v3/rapor/istatistik.js (panel kopyaları elle değiştirilmez; `node ortak-v3/rapor/istatistik.cjs` dağıtır)
   Hesap rapor.js'tedir (window.RP). Ortak sayılar RAPOR.site'tan okunur: aynı dönem ve cihazda site.html ile aynı çıkar.
   Yalnız bu iki sayfanın sayıları ISTATISTIK'tedir. Her kartın Google Analytics 4 karşılığı kartın üstündeki "GA4:" notunda yazılıdır.
   [data-ist="ziyaretci|etkilesim"] sayfa türü · site.html'de yalnız bağlantılar çalışır: [data-ist-bag] seçili dönemi öbür sayfaya taşır. */
(function(){
  'use strict';
  var RP = window.RP, R = window.RAPOR, V = window.ISTATISTIK, kok = document.querySelector('.rp-sayfa[data-ist], .rp-sayfa[data-rp="site"]'); if(!RP || !R || !V || !kok) return;
  var H = RP.hesap, esc = RP.esc, sayi = RP.sayi, bicim = RP.bicim, gur = H.gur, S = R.site;
  var $ = function(s, k){ return (k || document).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var kucuk = function(s){ return s.toLocaleLowerCase('tr-TR'); }, top = function(L){ return L.reduce(function(a, b){ return a + b; }, 0); }, ikiH = function(n){ return (n < 10 ? '0' : '') + n; };
  var ESIK = 10; /* bundan az kişinin satırı tek tek gösterilmez */

  /* ---------- seçili dönemi öbür sayfaya taşıma ---------- */
  function secili(){
    var o = {}, b = $('[data-aralik].is-on, [data-rp-aralik].is-on', kok), k = b ? b.dataset.aralik || b.dataset.rpAralik : '', t = $$('.kb-aralik .kb-tarih-sec', kok).map(function(x){ return (/^\d{4}-\d\d?-\d\d?/.exec(x.dataset.secili || '') || [''])[0]; });
    if(k && k !== 'ozel') o.donem = k; else if(t[0] && t[1]){ o.donem = 'ozel'; o.bas = t[0]; o.bit = t[1]; }
    o.karsi = RP.secDeger(kok, 'karsi', 'onceki'); ['cihaz', 'platform'].forEach(function(x){ var d = RP.secDeger(kok, x); if(d) o[x] = d; }); return o;
  }
  function baglar(){ var o = secili(); $$('[data-ist-bag]').forEach(function(a){ var h = a.getAttribute('href').split('?'), q = new URLSearchParams(h[1] || ''); ['donem', 'bas', 'bit', 'karsi', 'cihaz', 'platform'].forEach(function(k){ q.delete(k); }); Object.keys(o).forEach(function(k){ if(!(k === 'karsi' && o[k] === 'onceki')) q.set(k, o[k]); }); a.setAttribute('href', h[0] + (String(q) ? '?' + q : '')); }); }
  function adresten(){
    var q = new URLSearchParams(location.search), d = q.get('donem'), k = q.get('karsi'), kb = k && $$('.kb-secim[data-rp-sec="karsi"] .kb-secim-liste [data-deger]', kok).filter(function(x){ return x.dataset.deger === k; })[0];
    if(kb && !kb.classList.contains('is-sec')) kb.click();
    ['cihaz', 'platform'].forEach(function(ad){ var s = $('.kb-secim[data-suz="' + ad + '"]', kok), o = s ? $$('[data-deger]:not([data-deger=""])', s) : [], v = (q.get(ad) || '').split('|').filter(function(x){ return o.some(function(y){ return y.dataset.deger === x; }); }); if(!v.length) return;
      s.dataset.deger = v.join('|'); s.classList.add('is-dolu'); o.forEach(function(x){ x.classList.toggle('is-sec', v.indexOf(x.dataset.deger) > -1); }); $('.ks-deger', s).textContent = v.length > 1 ? v.length + ' seçili' : o.filter(function(x){ return x.dataset.deger === v[0]; })[0].dataset.ad; s.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:v.join('|') } })); });
    if(d === 'ozel' && q.get('bas') && q.get('bit')){ var t = $$('.kb-aralik .kb-tarih-sec', kok), f = function(x){ var p = x.split('-'); return { y:+p[0], a:+p[1] - 1, g:+p[2], h:0, m:0 }; }; $('[data-aralik="ozel"]', kok).click(); if(t[1] && t[1].kbAyarla){ t[0].kbAyarla(f(q.get('bas'))); t[1].kbAyarla(f(q.get('bit'))); $('.kb-aralik', kok).dispatchEvent(new CustomEvent('kb-aralik', { bubbles:true, detail:{} })); } }
    else if(d){ var b = $$('[data-aralik],[data-rp-aralik]', kok).filter(function(x){ return (x.dataset.aralik || x.dataset.rpAralik) === d; })[0]; if(b && !b.classList.contains('is-on')) b.click(); }
  }
  ['click', 'kb-secim', 'kb-aralik'].forEach(function(o){ kok.addEventListener(o, function(){ setTimeout(baglar, 20); }); });
  var hazirla = function(){ setTimeout(function(){ adresten(); baglar(); }, 90); };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hazirla); else hazirla();
  var TUR = kok.dataset.ist; if(!TUR) return;

  /* ---------- ölçüler: site.html ölçüleri + yalnız bu sayfalarda olanlar ---------- */
  var tum = Object.assign({}, S.olcu), G = S.olcu.gor, K = S.olcu.kullanici, ek = function(id, ad, taban, x){ tum[id] = Object.assign({ id:'is' + id, ad:ad, taban:taban, b:G.b }, x); };
  ek('oturumK', 'Kişi başına ziyaret', 0, { oran:['ziyaret', 'kullanici'], carpan:1, tip:'puan' });            /* GA4: sessionsPerUser */
  ek('haftaGun', 'Haftada geldiği gün', V.hafta, { ort:1, tip:'ondalik', oy:.06, b:.01 });                     /* GA4: dauPerWau × 7 */
  ek('ayGun', 'Ayda geldiği gün', V.ay, { ort:1, tip:'ondalik', oy:.05, b:.012 });                             /* GA4: dauPerMau × 30 */
  ek('kaydir', 'Sonuna inen görüntüleme', G.taban * V.kaydir, { oy:.05, b:G.b + .008 });                       /* GA4: eventCount, eventName=scroll (sayfanın %90'ı) */
  ek('sona', 'Sonuna inen', 0, { oran:['kaydir', 'gor'], tip:'yuzde' });
  ek('paylas', 'Paylaşım', G.taban * V.paylas, { oy:.16, b:.05 });                                             /* GA4: eventCount, eventName=share */
  ek('dis', 'Dışarı giden tıklama', G.taban * V.dis, { oy:.12, b:.035 });                                      /* GA4: eventCount, eventName=click, outbound=true */
  ek('etkK', 'Etkileşim yapan kişi', K.taban * V.etkPay, { oy:.07, b:.04 });                                   /* GA4: totalUsers, eventName ∈ etkileşim listesi */
  if(tum.arama){ ek('aramaS', 'Sonuç açan arama', tum.arama.taban * V.aramaS, { oy:.08, b:.035 }); ek('aramaSO', 'Sonuç açan', 0, { oran:['aramaS', 'arama'], tip:'yuzde' }); } /* GA4: view_search_results ardından select_content */

  /* cihaz × platform payları: satır toplamı site.html'deki cihaz payı (uygulama yalnız telefon ve tablette) */
  var ORTAK = { 'Mobil':{ web:.611, ios:.073, android:.056 }, 'Masaüstü':{ web:.22, ios:0, android:0 }, 'Tablet':{ web:.029, ios:.007, android:.004 } }, PAD = { web:'Web sitesi', ios:'iOS uygulaması', android:'Android uygulaması' };
  /* F.cihaz ve F.platform: seçilenlerin listesi, boşsa hepsi. cp: cihazın seçili platformlardaki payı */
  var sec = function(L, x){ return !L.length || L.indexOf(x) > -1; }, uygMi = function(F){ return F.platform.length && F.platform.indexOf('web') < 0; };
  function cihazPay(c, F){ return top(Object.keys(PAD).filter(function(p){ return sec(F.platform, p); }).map(function(p){ return ORTAK[c][p]; })); }
  function katsayi(F){ if(!F.platform.length) return F.cihaz.length ? S.suzgec[0].sec.filter(function(x){ return sec(F.cihaz, x[0]); }).reduce(function(t, x){ return t + x[1]; }, 0) : 1; return top(Object.keys(ORTAK).filter(function(c){ return sec(F.cihaz, c); }).map(function(c){ return cihazPay(c, F); })); }

  /* ---------- hesap: d = {a, b, kat} ---------- */
  var T = function(id, d){ return d ? H.toplam(tum, tum[id], d.a, d.b, d.kat) : null; };
  var sTablo = function(bolum, ad){ var b = S.bolum.filter(function(x){ return x.id === bolum; })[0]; return b && b.tablo.filter(function(t){ return t.ad === ad; })[0]; };
  var tablo = function(t, d){ var r = d && H.tablo(tum, t, d.a, d.b, d.kat); return r ? r.satir : null; };
  var bul = function(L, ad){ return L && L.filter(function(x){ return x.ad === ad; })[0]; };
  /* GA4: eventCount ve totalUsers, boyut eventName. Hedefe bağlı olay, sayısını site.html Hedefler tablosundan alır */
  function olaylar(d){
    var ben = V.olay.map(function(x){ return x[1]; }), hep = sTablo('hedef', 'Bütün etkinlikler').satir, pv = hep.filter(function(x){ return x[1] === 'page_view'; })[0], duz = pv && pv[4] && pv[4][0] > 1; /* kişi payı satır ağırlığına bölünmüş mü */
    var L = hep.filter(function(x){ return x[1] !== 'page_view' && ben.indexOf(x[1]) < 0; }).map(function(x){ return duz ? x : [x[0], x[1], x[2], x[3], [x[4][0] / x[2]]]; }).concat(V.olay.filter(function(x){ return typeof x[2] === 'number'; }).map(function(x){ return [x[0], x[1], x[2], x[3], [x[4] / x[2]]]; })), o = tablo({ olcu:['olay', 'kullanici'], satir:L }, d), h = tablo(sTablo('hedef', 'Hedefler'), d); if(!o) return null;
    o = o.map(function(x){ return { ad:x.ad, kod:x.alt, n:x.v[0], k:Math.min(x.v[0], x.v[1]) }; });
    V.olay.forEach(function(x){ if(x[2].hedef){ var r = bul(h, x[2].hedef); if(r) o.push({ ad:x[0], kod:x[1], n:r.v[1], k:Math.min(r.v[1], r.v[2]) }); } });
    var p = T('paylas', d); o.push({ ad:'Paylaşma', kod:'share', n:p, k:Math.round(p * .74) }); return o;
  }
  var olay = function(L, kod){ return L && L.filter(function(x){ return x.kod === kod; })[0]; };
  function gunluk(kod, n, d){ var s = H.seri(tum, tum.olay, d.a, d.b, d.kat); return H.dagit(n, s.map(function(v, i){ return (v || 0) * (1 + (gur(kod + (d.a + i)) - .5) * .26); })); }
  /* GA4: cohortActiveUsers ÷ cohortTotalUsers, boyut cohortNthWeek; grup = ilk ziyaret haftası (firstSessionDate) */
  function kohort(d){
    var son = Math.min(d.b, RP.bugun() - 1), pzr = son - (RP.hg(son) + 1) % 7, L = [], azalma = [1, .66, .52, .45, .41, .38, .36];
    for(var i = 7; i >= 0; i--){ var bas = pzr - 6 - i * 7, n = H.toplam(tum, tum.yeni, bas, bas + 6, d.kat); if(n == null) continue; L.push({ bas:bas, n:n, r:azalma.map(function(z, k){ return bas + 6 + (k + 1) * 7 <= son ? Math.round(n * V.r1 * z * (1 + (gur('kh' + bas + k) - .5) * .2)) : null; }) }); }
    return L;
  }
  function birHafta(d){ if(!d) return null; var L = kohort(d).filter(function(x){ return x.r[0] != null; }); return L.length ? top(L.map(function(x){ return x.r[0]; })) / top(L.map(function(x){ return x.n; })) * 100 : null; }
  /* GA4: newUsers, boyut firstUserDefaultChannelGroup; sayı site.html "Yeni kullanıcıların ilk kanalı" ile aynı */
  function ilkKanal(d){ var t = sTablo('trafik', 'Yeni kullanıcıların ilk kanalı'); return tablo(t, d); }
  /* GA4: newUsers, boyut firstUserSourceMedium; her kaynak kendi kanalının payıdır */
  var KAYNAK = { 'google / organic':['Google araması', 'Organik arama'], 'bing / organic':['Bing araması', 'Organik arama'], '(direct) / (none)':['Doğrudan', 'Doğrudan'], 'instagram.com / social':['Instagram', 'Organik sosyal'], 'pinterest.com / referral':['Pinterest', 'Yönlendirme'], 'bulten / email':['E-posta bülteni', 'E-posta'], 'google / cpc':['Google reklamı', 'Ücretli arama'] };
  function ilkKaynak(d){ var k = ilkKanal(d), g = sTablo('trafik', 'Kanallar').satir; return k && sTablo('trafik', 'Kaynak ve ortam').satir.filter(function(x){ return KAYNAK[x[0]]; }).map(function(x){ var c = KAYNAK[x[0]], w = g.filter(function(y){ return y[0] === c[1]; })[0][2]; return { ad:c[0], alt:c[0] === c[1] ? '' : c[1], v:[Math.round(bul(k, c[1]).v[0] * Math.min(1, x[2] / w))] }; }); }
  /* hedef → [sayfayı açan, doldurmaya başlayan, gönderen] kişi. GA4: totalUsers; page_view, form_start, hedef olayı (key event) */
  function formlar(d){ var h = tablo(sTablo('hedef', 'Hedefler'), d); return h && h.filter(function(x){ return V.form[x.ad]; }).map(function(x){ var f = V.form[x.ad], n = x.v[2], oy = function(k, g){ return 1 + (gur(x.ad + k + Math.round((d.a + d.b) / 14)) - .5) * g; }, b = Math.round(n * (1 + (f[1] - 1) * oy('b', .2))); return { ad:x.ad, git:f[2], v:[Math.max(b, Math.round(n * f[0] * oy('a', .12))), b, n] }; }); }
  /* GA4: eventCount (etkileşim olayları), screenPageViews, scroll; boyut pagePath */
  function sayfalar(d, T0){ var t = sTablo('icerik', 'Sayfalar'), L = tablo(t, d), g = T('gor', d), so = T('sona', d); return L && L.map(function(x){ var m = V.sayfa[x.ad] || [1, '']; return { ad:x.ad, alt:x.alt, git:m[1], kisi:x.v[1], v:[Math.round(x.v[0] * (T0 / g) * m[0]), x.v[0], so * (.72 + gur('sn' + x.ad) * .62)] }; }); }

  /* ---------- çizim ---------- */
  var D = null, CSV = null;
  var deg = function(v, e, tip){ return D.kar ? H.degisim(v, e, tip) : null; };
  function kpi(ad, ikon, ton, v, e, tip, ters){
    var d = deg(v, e, tip); CSV.push([ad, ham(v, tip), D.kar ? ham(e, tip) : '', d && d.d ? d.m : '']);
    return { ad:ad, ikon:ikon, ton:ton, deger:bicim(v, tip), alt: !d ? '' : d.d ? d.m + ' ' + D.dilim : d.m, yon: d ? (d.d ? ((d.d > 0) !== !!ters ? 'up' : 'down') : 'flat') : '', ok: d && d.d ? (d.d > 0 ? 'up' : 'down') : '' };
  }
  var ham = function(v, tip){ return v == null || isNaN(v) ? '' : /yuzde|puan|ondalik/.test(tip || '') ? (Math.round(v * 100) / 100).toString().replace('.', ',') : Math.round(v); };
  var okI = '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>', bagH = function(b){ return b ? '<a class="pc-link" href="' + esc(b[1]) + '"' + (/^(site|ziyaretciler|etkilesimler)\.html/.test(b[1]) ? ' data-ist-bag' : '') + '>' + esc(b[0]) + okI + '</a>' : ''; };
  var baslik = function(ad, sag){ return '<div class="pc-head rp-bas"><h2 class="pc-title">' + esc(ad) + '</h2>' + (sag ? '<div class="rp-bas-sag">' + sag + '</div>' : '') + '</div>'; };
  var segment = function(ad, L, sec){ return '<div class="rp-segment" role="group" aria-label="' + ad + '">' + L.map(function(x, i){ return '<button type="button" data-ist-sec="' + i + '" aria-pressed="' + (i === sec) + '">' + esc(x) + '</button>'; }).join('') + '</div>'; };
  /* tablo kartı. o: {ad, sutun, kolon:[[ad, tip]], satir:[{ad, alt, git, v, kisi}], once:[…], pay, bag, not, ters, ara, sirala, csv, ana: değişim ve sıranın dayandığı sütun} */
  function tabloKarti(kart, o, sag){
    var bas = [o.sutun].concat(o.kolon.map(function(k){ return k[0]; }), o.pay ? ['Pay'] : [], ['Değişim']), L = (o.satir || []).filter(function(x){ return x.v[0] != null; }), ai = o.ana || 0, M = top(L.map(function(x){ return x.v[ai]; }));
    sag = (sag || '') + bagH(o.bag) + (o.ara ? '<label class="rp-ara"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="' + esc(o.ad) + ' içinde ara"></label>' : '');
    if(!M){ kart.innerHTML = baslik(o.ad, sag) + RP.bos(o.bosBaslik || 'Bu dönemde ölçüm yok', o.bosMetin || 'Daha geniş bir dönem seçin.'); return; }
    var kisi = function(x){ return x.kisi == null ? x.v[ai] : x.kisi; }, az = L.filter(function(x){ return kisi(x) < ESIK; }); L = L.filter(function(x){ return kisi(x) >= ESIK; });
    if(o.sirala !== false) L.sort(function(p, q){ return (p.ad === 'Diğer') - (q.ad === 'Diğer') || q.v[ai] - p.v[ai]; });
    if(!o.csvYok) CSV.push([], [o.csv || o.ad].concat(bas.slice(1)));
    var satir = L.map(function(x){ var e = bul(o.once, x.ad), g = D.kar ? H.degisim(x.v[ai], e ? e.v[ai] : null, o.kolon[ai][1]) : null;
      if(!o.csvYok) CSV.push([x.ad].concat(x.v.map(function(v, i){ return ham(v, o.kolon[i][1]); }), o.pay ? [ham(x.v[0] / M * 100, 'yuzde')] : [], [g && g.d ? g.m : '']));
      return [RP.anaH(x.ad, x.alt, x.git)].concat(x.v.map(function(v, i){ return bicim(v, o.kolon[i][1]); }), o.pay ? [RP.yuzde(x.v[0] / M * 100)] : [], [g ? RP.degisimHtml(g, o.ters) : '—']); });
    if(az.length && !o.csvYok) CSV.push(['Az görülenler (' + az.length + ' satır)', 'gösterilmez']);
    kart.innerHTML = baslik(o.ad, sag) + (satir.length ? RP.tabloH({ ad:o.ad, sutun:bas, satir:satir }) : RP.bos('Gösterilecek kadar kayıt yok', 'Daha geniş bir dönem seçin.')) + (az.length ? '<p class="fhint rp-ic">' + az.length + ' satır gizli: ' + ESIK + ' kişiden az.</p>' : '') + (o.not ? '<p class="fhint rp-ic">' + esc(o.not) + '</p>' : '');
    var ar = $('.rp-ara input', kart); if(ar) ar.addEventListener('input', function(){ var q = kucuk(ar.value).trim(), n = 0; $$('tbody tr', kart).forEach(function(tr){ var g = kucuk(tr.textContent).indexOf(q) > -1; tr.hidden = !g; if(g) n++; }); var y = $('.rp-yok', kart); if(!n && !y){ y = document.createElement('p'); y.className = 'fhint rp-ic rp-yok'; y.textContent = 'Bu aramayla eşleşen satır yok.'; kart.appendChild(y); } else if(n && y) y.remove(); });
  }
  /* seçenekli kart: üstteki düğme kartın içeriğini değiştirir, CSV hepsini taşır */
  var SECIM = {};
  function secenekli(kart, id, etiket, L){ SECIM[id] = Math.min(SECIM[id] || 0, L.length - 1); L.forEach(function(x){ x.csv && x.csv(); });
    (function ciz(odak){ L[SECIM[id]].ciz(kart, segment(etiket, L.map(function(x){ return x.ad; }), SECIM[id])); $$('[data-ist-sec]', kart).forEach(function(b){ b.addEventListener('click', function(){ SECIM[id] = +b.dataset.istSec; ciz(1); baglar(); }); }); if(odak) $$('[data-ist-sec]', kart)[SECIM[id]].focus(); })(); }
  var tabloSec = function(o){ return { ad:o.kisa, csv:function(){ var k = document.createElement('div'); tabloKarti(k, o); }, ciz:function(kart, sag){ tabloKarti(kart, Object.assign({ csvYok:1 }, o), sag); } }; };
  /* günlük eğilim: L = [{ad, kisa, tip, v:[…], e:[…]}] */
  function egilim(kart, id, L){
    var a = D.s.a, b = D.s.b, et = [], uz = [], uo = []; if(a === b){ RP.tekGun(kart, a); return; }
    for(var g = a; g <= b; g++){ et.push(RP.kisaTarih(g)); uz.push(RP.kisaTarih(g) + ' ' + RP.gunAdi(g)); if(D.kar) uo.push(D.kar.a + g - a <= D.kar.b ? RP.kisaTarih(D.kar.a + g - a) : ''); }
    CSV.push([], ['Gün'].concat(L.map(function(x){ return x.ad; }))); for(g = a; g <= b; g++) CSV.push([RP.iso(g)].concat(L.map(function(x){ return ham(x.v[g - a], x.tip); })));
    secenekli(kart, id, 'Ölçü', L.map(function(x){ return { ad:x.kisa || x.ad, ciz:function(k, sag){ var se = [{ ad:'Bu dönem', v:x.v }], e = x.e && et.map(function(_, i){ return x.e[i] == null ? null : x.e[i]; }); if(e && e.some(function(v){ return v != null; })) se.push({ ad:D.kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem', v:e, kesik:1, uzun:uo }); RP.grafikKarti(k, { baslik:'Günlük eğilim', ad:'Günlük ' + x.ad, birim:x.ad, tip:x.tip, etiket:et, uzun:uz, seri:se }, sag); } }; }));
  }
  var olcuSeri = function(id, kisa){ var o = tum[id]; return { ad:o.ad, kisa:kisa || o.kisa, tip:o.tip, v:H.seri(tum, o, D.s.a, D.s.b, D.s.kat), e:D.kar && H.seri(tum, o, D.kar.a, D.kar.b, D.kar.kat) }; };
  function bakKarti(kart, L){ kart.innerHTML = baslik('Neye bakılmalı') + '<ul>' + L.map(function(m){ return '<li class="' + m[0] + '"><i class="fa-solid ' + m[1] + '" aria-hidden="true"></i><div><b>' + esc(m[2]) + '</b><span>' + esc(m[3]) + '</span>' + (m[4] ? bagH([m[5] || 'Aç', m[4]]).replace('class="pc-link" ', '') : '') + '</div></li>'; }).join('') + '</ul>'; }
  /* iki dönemi satır satır kıyaslayıp en çok yükselen ve düşeni verir */
  function uclar(L, E, birim){ var y = (L || []).map(function(x){ var e = bul(E, x.ad); return { x:x, e:e ? e.v[0] : null, d:e ? H.degisim(x.v[0], e.v[0]) : {} }; }).filter(function(p){ return p.d.d && p.x.ad !== 'Diğer'; }).sort(function(p, q){ return q.d.d - p.d.d; }), c = [], m = function(p){ return p.d.m + ' ' + birim + ' (' + sayi(p.e) + ' → ' + sayi(p.x.v[0]) + ')'; };
    if(y.length > 1){ if(y[0].d.d > 2) c.push(['iyi', 'fa-arrow-trend-up', 'En çok yükselen: ' + y[0].x.ad, m(y[0]), y[0].x.git, 'Ekranı aç']); var s = y[y.length - 1]; if(s.d.d < -2) c.push(['kotu', 'fa-arrow-trend-down', 'En çok düşen: ' + s.x.ad, m(s), s.x.git, 'Ekranı aç']); } return c; }
  /* GA4: sessions, boyut dayOfWeek × hour. Gün toplamı gerçek günlerden, saat toplamı site.html saat grafiğinden; hücreler ikisini de tutar */
  function yogunluk(){
    var d = D.s, g = [0,0,0,0,0,0,0], n = g.slice(), P = S.bolum[0].gunici[0].profil; H.seri(tum, tum.ziyaret, d.a, d.b, d.kat).forEach(function(v, i){ if(v != null){ g[RP.hg(d.a + i)] += v; n[RP.hg(d.a + i)]++; } });
    var C = H.dagit(top(g), P), W = g.map(function(t, i){ return P.map(function(p, s){ return t ? p * (i > 4 ? (s > 5 && s < 9 ? .62 : s > 9 && s < 17 ? 1.28 : .97) : 1) * (1 + (gur('gs' + i + '-' + s) - .5) * .12) : 0; }); });
    for(var k = 0; k < 25; k++){ C.forEach(function(c, s){ var t = top(W.map(function(w){ return w[s]; })) || 1; W.forEach(function(w){ w[s] *= c / t; }); }); W.forEach(function(w, i){ var t = top(w) || 1; w.forEach(function(_, s){ w[s] *= g[i] / t; }); }); }
    return W.map(function(w, i){ return n[i] ? w.map(function(v){ return v / n[i]; }) : null; });
  }
  function isi(kart){
    var W = yogunluk(), bl = innerWidth < 900 ? 3 : 1, h = [], en = { v:-1 }, i; kart._isi = bl;
    for(i = 0; i < 24; i += bl) h.push(i);
    var L = W.map(function(w, g){ return w && h.map(function(s){ var v = top(w.slice(s, s + bl)); if(v > en.v) en = { v:v, g:g, s:s }; return v; }); }), ar = function(s){ return ikiH(s) + '.00–' + ikiH((s + bl) % 24) + '.00'; };
    if(!kart._csv){ kart._csv = 1; CSV.push([], ['Gün / saat (günlük ortalama ziyaret)'].concat(W[0] || W.some(Boolean) ? P24() : [])); W.forEach(function(w, g){ if(w) CSV.push([RP.GUNLER[g]].concat(w.map(Math.round))); }); }
    kart.innerHTML = baslik('Gün ve saat yoğunluğu', '<span class="ist-en">En yoğun: <b>' + RP.GUNLER[en.g] + ' ' + ar(en.s) + '</b></span>') + '<div class="pc-body ist-isi-kap"><table class="ist-isi"><caption class="sr-only">Güne ve saate göre günlük ortalama ziyaret</caption><thead><tr><td></td>' + h.map(function(s){ return '<th scope="col">' + ikiH(s) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + L.map(function(w, g){ return w ? '<tr><th scope="row" aria-label="' + RP.GUNLER[g] + '">' + RP.gunAdi(g + 4) + '</th>' + w.map(function(v, j){ return hucre(v / en.v, RP.kisa(v < 10 ? Math.round(v) : v).replace(' ', ' '), RP.GUNLER[g] + ' ' + ar(h[j]) + ': ' + sayi(Math.round(v)) + ' ziyaret'); }).join('') + '</tr>' : ''; }).join('') + '</tbody></table><p class="fhint">Seçili dönemde günlük ortalama ziyaret' + (bl > 1 ? ', üç saatlik dilimlerle' : '') + '.</p></div>';
  }
  var P24 = function(){ var c = []; for(var i = 0; i < 24; i++) c.push(ikiH(i)); return c; };
  var hucre = function(o, m, ip){ return '<td style="--o:' + (Math.round((.04 + Math.max(0, o) * .42) * 1000) / 1000) + '" title="' + esc(ip) + '">' + m + '</td>'; };

  /* ---------- bölümler ---------- */
  var iskelet = function(p, kp, L){ p.innerHTML = RP.kpiler(kp) + L.map(function(x){ return Array.isArray(x) ? '<div class="dash-2 rp-ikili"><section class="pnl-card" data-k="' + x[0] + '"></section><section class="pnl-card rp-bak" data-k="' + x[1] + '"></section></div>' : x.izgara ? '<div class="rp-izgara">' + x.izgara.map(function(k){ return '<section class="pnl-card' + (k.charAt(0) === '*' ? ' genis' : '') + '" data-k="' + k.replace('*', '') + '"></section>'; }).join('') + '</div>' : '<section class="pnl-card dash-row" data-k="' + x + '"></section>'; }).join(''); return function(k){ return $('[data-k="' + k + '"]', p); }; };
  var ok = function(id, ikon, ton, ad){ var o = tum[id]; return kpi(ad || o.ad, ikon || o.ikon, ton == null ? o.ton || '' : ton, T(id, D.s), T(id, D.kar), o.tip, o.ters); };
  var B = {};

  /* GA4: activeUsers, newUsers, totalUsers[newVsReturning=returning], sessions, engagementRate, averageSessionDuration */
  B['is-ozet'] = function(p){
    var k = iskelet(p, [ok('kullanici'), ok('yeni'), ok('geri'), ok('ziyaret'), ok('etkO'), ok('sure')], [['egilim', 'bak'], 'isi', 'yg']);
    egilim(k('egilim'), 'ozet', [olcuSeri('kullanici', 'Kullanıcı'), olcuSeri('yeni', 'Yeni'), olcuSeri('geri', 'Geri dönen')]);
    var r = birHafta(D.s), u = uclar(ilkKanal(D.s), ilkKanal(D.kar), 'yeni kullanıcı'); u.forEach(function(x){ x[4] = 'ziyaretciler.html?sekme=is-kazanim'; x[5] = 'Nereden geldiklerine bak'; });
    if(r != null) u.push(['is', 'fa-rotate', '100 yeni kullanıcıdan ' + Math.round(r) + ' kişi ertesi hafta dönüyor', 'Son sekiz haftanın ortalaması.', 'ziyaretciler.html?sekme=is-geri', 'Geri gelmeye bak']); bakKarti(k('bak'), u);
    isi(k('isi'));
    /* GA4: boyut newVsReturning; activeUsers, sessions, engagementRate */
    var yg = function(d){ if(!d || T('yeni', d) == null) return null; var y = T('yeni', d), g = T('geri', d), z = T('ziyaret', d), e = T('etkO', d), s = T('sure', d), zz = H.dagit(z, [y, g * 1.9]), ort = (zz[0] * .9 + zz[1] * 1.22) / z, or2 = (zz[0] * .86 + zz[1] * 1.28) / z; return [{ ad:'Yeni', v:[y, zz[0], e * .9 / ort, s * .86 / or2] }, { ad:'Geri dönen', v:[g, zz[1], e * 1.22 / ort, s * 1.28 / or2] }]; };
    tabloKarti(k('yg'), { ad:'Yeni ve geri dönen', sutun:'Ziyaretçi', kolon:[['Kullanıcı'], ['Ziyaret'], ['Etkileşim', 'yuzde'], ['Süre', 'sure']], satir:yg(D.s), once:yg(D.kar), sirala:false, not:'İki grup ayrı sayılır; toplamları kullanıcı sayısına eşit olmayabilir.' });
  };
  /* GA4: boyut platform (web, iOS, Android); activeUsers, sessions, engagementRate */
  function platformT(){ var c = Object.keys(ORTAK).filter(function(x){ return sec(D.F.cihaz, x); }), s = Object.keys(PAD).filter(function(p){ return sec(D.F.platform, p); }).map(function(p){ return [PAD[p], '', top(c.map(function(x){ return ORTAK[x][p]; })), { web:0, ios:.05, android:.04 }[p], { web:[.98, .96], ios:[1.14, 1.2], android:[1.09, 1.16] }[p].concat()]; }).filter(function(x){ return x[2]; }), t = { olcu:['kullanici', 'ziyaret', 'etkO'], kapali:1, satir:s.map(function(x){ return [x[0], x[1], x[2], x[3], [x[4][1], x[4][0]]]; }) };
    return { ad:'Web ve uygulama', sutun:'Platform', kolon:[['Kullanıcı'], ['Ziyaret'], ['Etkileşim', 'yuzde']], pay:1, satir:tablo(t, D.s), once:tablo(t, D.kar) }; }

  B['is-kazanim'] = function(p){
    var L = ilkKanal(D.s), E = ilkKanal(D.kar), say = function(X, a){ return X && top(a.map(function(n){ return bul(X, n).v[0]; })); }, k3 = function(ad, ik, ton, a){ return kpi(ad, ik, ton, say(L, a), say(E, a)); };
    var k = iskelet(p, [ok('yeni'), k3('Aramadan gelen', 'fa-magnifying-glass', 'info', ['Organik arama', 'Ücretli arama']), k3('Sosyal medyadan gelen', 'fa-hashtag', '', ['Organik sosyal']), k3('Doğrudan gelen', 'fa-link', '', ['Doğrudan'])], [{ izgara:['*kanal', 'kaynak', 'kampanya'] }]);
    /* GA4: newUsers, engagementRate, 1. hafta geri gelme (cohort); boyut firstUserDefaultChannelGroup */
    var C = { 'Organik arama':[1, .92], 'Doğrudan':[1.05, 1.5], 'Organik sosyal':[.9, .7], 'Yönlendirme':[.97, .95], 'E-posta':[1.2, 1.9], 'Ücretli arama':[.88, .6], 'Bildirim':[1.25, 2.3] }, e = T('etkO', D.s), r = birHafta(D.s), m = top(L.map(function(x){ return x.v[0]; })), or = [0, 1].map(function(i){ return top(L.map(function(x){ return x.v[0] * C[x.ad][i]; })) / m; });
    tabloKarti(k('kanal'), { ad:'Yeni kullanıcıyı getiren kanal', sutun:'İlk geldiği kanal', kolon:[['Yeni kullanıcı'], ['Etkileşim', 'yuzde'], ['Ertesi hafta dönen', 'yuzde']], pay:1, satir:L.map(function(x){ return { ad:x.ad, v:[x.v[0], e * C[x.ad][0] / or[0], r == null ? null : r * C[x.ad][1] / or[1]] }; }), once:E, bag:['Bütün ziyaretlerin kaynağı', 'site.html?sekme=rp-trafik'] });
    tabloKarti(k('kaynak'), { ad:'İlk geldiği yer', sutun:'Kaynak', kolon:[['Yeni kullanıcı']], satir:ilkKaynak(D.s), once:ilkKaynak(D.kar) });
    /* GA4: newUsers, boyut firstUserCampaignName */
    var kt = { olcu:['yeni'], satir:sTablo('trafik', 'Kampanyalar').satir }; tabloKarti(k('kampanya'), { ad:'Yeni kullanıcı getiren kampanya', sutun:'Kampanya', kolon:[['Yeni kullanıcı']], satir:tablo(kt, D.s), once:tablo(kt, D.kar) });
  };

  B['is-yer'] = function(p){
    /* GA4: activeUsers, sessionsPerUser; boyut country | city | language. Kullanıcı sayısı site.html Ziyaretçiler sekmesiyle aynı */
    var yer = function(kisa, ad, sutun){ var t = sTablo('ziyaretci', ad), y = { olcu:['kullanici', 'oturumK'], kapali:t.kapali, satir:t.satir.map(function(x){ return [x[0], x[1], x[2], x[3], [1 + (gur('yr' + x[0]) - .5) * .24]]; }) }; return tabloSec({ kisa:kisa, ad:'Ziyaretçinin yeri', csv:ad, sutun:sutun, kolon:[['Kullanıcı'], ['Kişi başına ziyaret', 'puan']], pay:t.kapali, satir:tablo(y, D.s), once:tablo(y, D.kar) }); };
    /* GA4: sessions, engagementRate; boyut deviceCategory | browser | operatingSystem */
    var AILE = { 'Android':'m', 'iOS':'m', 'Windows':'d', 'macOS':'d', 'Samsung Internet':'m' }, cih = function(kisa, ad, sutun){ var t = sTablo('cihaz', ad), F = D.F, s = t.satir.filter(function(x){ var a = AILE[x[0]]; if(kisa === 'Cihaz') return sec(F.cihaz, x[0]); if(kisa === 'Sistem' && uygMi(F)) return F.platform.indexOf(kucuk(x[0])) > -1; return !a || !F.cihaz.length || F.cihaz.some(function(c){ return a === (c === 'Masaüstü' ? 'd' : 'm'); }); });
      if(kisa === 'Cihaz' && F.platform.length) s = s.map(function(x){ x = x.slice(); x[2] = cihazPay(x[0], F); return x; }).filter(function(x){ return x[2]; }); if(kisa === 'Tarayıcı' && uygMi(F)) s = []; var y = { olcu:['ziyaret', 'etkO'], kapali:1, satir:s }; return tabloSec({ kisa:kisa, ad:'Kullandığı cihaz', csv:ad, sutun:sutun, kolon:[['Ziyaret'], ['Etkileşim', 'yuzde']], pay:1, satir:s.length ? tablo(y, D.s) : [], once:s.length && D.kar ? tablo(y, D.kar) : null, bosBaslik:s.length ? '' : 'Uygulamada tarayıcı yok', bosMetin:s.length ? '' : 'Tarayıcıları görmek için platformu web sitesi seçin.' }); };
    var pay = function(d, bolum, ad, L, ters){ var r = d && tablo(sTablo(bolum, ad), d); if(!r) return null; var m = top(r.map(function(x){ return x.v[0]; })), s = top(r.filter(function(x){ return L.indexOf(x.ad) > -1; }).map(function(x){ return x.v[0]; })); return m ? (ters ? m - s : s) / m * 100 : null; };
    var uyg = function(d){ if(!d) return null; var t = platformT(), L = d === D.s ? t.satir : t.once; if(!L) return null; var m = top(L.map(function(x){ return x.v[0]; })); return m ? top(L.filter(function(x){ return x.ad !== PAD.web; }).map(function(x){ return x.v[0]; })) / m * 100 : null; };
    var tel = function(d){ var F = D.F, r = d && tablo(Object.assign({}, sTablo('cihaz', 'Cihaz türü'), { satir:sTablo('cihaz', 'Cihaz türü').satir.filter(function(x){ return sec(F.cihaz, x[0]); }).map(function(x){ x = x.slice(); if(F.platform.length) x[2] = cihazPay(x[0], F); return x; }) }), d), m = bul(r, 'Mobil'); return r ? (m ? m.v[0] : 0) / top(r.map(function(x){ return x.v[0]; })) * 100 : null; };
    var k = iskelet(p, [kpi('Telefondan gelen', 'fa-mobile-screen', 'info', tel(D.s), tel(D.kar), 'yuzde'), kpi('Uygulamadan gelen', 'fa-cube', '', uyg(D.s), uyg(D.kar), 'yuzde'), kpi('Yurt dışından gelen', 'fa-earth-europe', '', pay(D.s, 'ziyaretci', 'Ülkeler', ['Türkiye'], 1), pay(D.kar, 'ziyaretci', 'Ülkeler', ['Türkiye'], 1), 'yuzde'), kpi('Türkçe dışında dil', 'fa-language', '', pay(D.s, 'ziyaretci', 'Diller', ['Türkçe'], 1), pay(D.kar, 'ziyaretci', 'Diller', ['Türkçe'], 1), 'yuzde')], [{ izgara:['yer', 'cihaz', '*pl'] }]);
    secenekli(k('yer'), 'yer', 'Yer', [yer('Ülke', 'Ülkeler', 'Ülke'), yer('Şehir', 'Şehirler', 'Şehir'), yer('Dil', 'Diller', 'Dil')]);
    secenekli(k('cihaz'), 'cihaz', 'Cihaz', [cih('Cihaz', 'Cihaz türü', 'Cihaz'), cih('Tarayıcı', 'Tarayıcı', 'Tarayıcı'), cih('Sistem', 'İşletim sistemi', 'Sistem')]);
    tabloKarti(k('pl'), Object.assign(platformT(), { bag:['Yaş, bölge ve ekran boyutu', 'site.html?sekme=rp-ziyaretci'] }));
  };

  B['is-geri'] = function(p){
    var k = iskelet(p, [ok('geri'), kpi('Ertesi hafta dönen', 'fa-calendar-week', 'ok', birHafta(D.s), birHafta(D.kar), 'yuzde'), ok('haftaGun', 'fa-calendar-day', ''), ok('ayGun', 'fa-calendar-days', '')], ['egilim', { izgara:['*kohort', '*kanal'] }]);
    egilim(k('egilim'), 'geri', [olcuSeri('geri', 'Geri dönen'), olcuSeri('oturumK', 'Kişi başına ziyaret')]);
    var L = kohort(D.s), en = Math.max.apply(null, L.map(function(x){ return x.r[0] == null ? 0 : x.r[0] / x.n; }).concat([.0001])), kt = k('kohort');
    CSV.push([], ['İlk geldiği hafta', 'Yeni kullanıcı'].concat([1,2,3,4,5,6,7].map(function(i){ return i + '. hafta dönen'; }))); L.forEach(function(x){ CSV.push([RP.aralik(x.bas, x.bas + 6), x.n].concat(x.r.map(function(v){ return v == null ? '' : v; }))); });
    kt.innerHTML = baslik('Yeni gelenlerin kaçı geri geliyor', '<span class="ist-en">' + (L.length ? 'Son ' + L.length + ' hafta' : '') + '</span>') + (L.length && top(L.map(function(x){ return x.n; })) ? '<div class="pc-body ist-isi-kap"><table class="ist-isi kohort"><caption class="sr-only">İlk geldiği haftaya göre sonraki haftalarda geri gelenlerin oranı</caption><thead><tr><th scope="col">İlk hafta</th><th scope="col">Yeni</th>' + [1,2,3,4,5,6,7].map(function(i){ return '<th scope="col"><span class="ist-uzun">' + i + '. hafta</span><span class="ist-kisa" aria-hidden="true">' + i + '.</span></th>'; }).join('') + '</tr></thead><tbody>'
      + L.slice().reverse().map(function(x){ return '<tr><th scope="row">' + RP.kisaTarih(x.bas) + '</th><td class="duz"><span class="ist-uzun">' + sayi(x.n) + '</span><span class="ist-kisa" aria-hidden="true">' + RP.kisa(x.n) + '</span></td>' + x.r.map(function(v, i){ return v == null ? '<td class="bos"><span class="sr-only">Hafta bitmedi</span></td>' : v < ESIK && x.n ? '<td class="duz">az</td>' : hucre(v / x.n / en, RP.yuzde(v / x.n * 100, x.n < 1e3 ? 0 : 1), RP.aralik(x.bas, x.bas + 6) + ' arası gelen ' + sayi(x.n) + ' kişiden ' + sayi(v) + ' kişi ' + (i + 1) + '. haftada geri geldi'); }).join('') + '</tr>'; }).join('') + '</tbody></table><p class="fhint">Her satır o hafta ilk kez gelenler. Dönemin bitişine göre son sekiz tam hafta alınır; boş kutuların haftası daha bitmedi.</p></div>' : RP.bos('Bu dönemde ölçüm yok', 'Daha yeni bir dönem seçin.'));
    /* GA4: totalUsers[newVsReturning=returning]; boyut sessionDefaultChannelGroup */
    var C = { 'Organik arama':.78, 'Doğrudan':1.7, 'Organik sosyal':.8, 'Yönlendirme':.75, 'E-posta':2.1, 'Ücretli arama':.5, 'Bildirim':2.9 }, t = { olcu:['geri', 'oturumK'], kapali:1, satir:sTablo('trafik', 'Kanallar').satir.map(function(x){ return [x[0], '', x[2] * C[x[0]], x[3], [.85 + C[x[0]] * .14]]; }) }, git = { 'Bildirim':V.push }, b = function(d){ var r = tablo(t, d); return r && r.map(function(x){ x.git = git[x.ad]; return x; }); };
    tabloKarti(k('kanal'), { ad:'Geri dönenleri getiren kanal', sutun:'Kanal', kolon:[['Geri dönen'], ['Kişi başına ziyaret', 'puan']], pay:1, satir:b(D.s), once:b(D.kar) });
  };

  var etkSatir = function(L){ return L && L.map(function(x){ return { ad:x.ad, git:V.git[x.kod], kisi:x.k, v:[x.n, x.k, x.n / (x.k || 1)] }; }); }, etkTop = function(L){ return L ? top(L.map(function(x){ return x.n; })) : null; };
  B['is-olaylar'] = function(p){
    var L = olaylar(D.s), E = olaylar(D.kar), n = etkTop(L), ne = etkTop(E), ki = T('etkK', D.s), ke = T('etkK', D.kar), IK = { save_item:'fa-bookmark', cooking_mode_started:'fa-fire-burner', pantry_item_added:'fa-box-open', reservation_requested:'fa-calendar-check', directions_clicked:'fa-diamond-turn-right', workout_started:'fa-dumbbell', workout_completed:'fa-flag-checkered', program_started:'fa-list-check', calculator_used:'fa-calculator', test_completed:'fa-clipboard-question' };
    /* GA4: eventCount, totalUsers ve eventCountPerUser; süzgeç eventName ∈ etkileşim listesi */
    var k = iskelet(p, [kpi('Etkileşim', 'fa-hand-pointer', 'info', n, ne), kpi('Etkileşim yapan kişi', 'fa-users', '', ki, ke), kpi('Kişi başına etkileşim', 'fa-layer-group', '', ki ? n / ki : null, ke ? ne / ke : null, 'ondalik')].concat(V.birincil.map(function(c){ var x = olay(L, c), e = olay(E, c); return kpi(x.ad, IK[c], 'ok', x.n, e && e.n); })), [['egilim', 'bak'], { izgara:['*liste', 'yol', 'dis'] }]);
    egilim(k('egilim'), 'olay', V.birincil.map(function(c){ var x = olay(L, c), e = olay(E, c), kisaAd = { save_item:'Kaydetme', cooking_mode_started:'Pişirme', pantry_item_added:'Dolap', reservation_requested:'Rezervasyon', directions_clicked:'Yol tarifi', workout_started:'Başlatma', workout_completed:'Bitirme', program_started:'Program', calculator_used:'Hesaplama', test_completed:'Test' }; return { ad:x.ad, kisa:kisaAd[c], v:gunluk(c, x.n, D.s), e:e && gunluk(c, e.n, D.kar) }; }));
    var bk = uclar(etkSatir(L), etkSatir(E), 'kez'); var F = formlar(D.s), z = F.filter(function(x){ return x.v[2] >= ESIK; }).sort(function(a, b){ return a.v[2] / a.v[1] - b.v[2] / b.v[1]; })[0]; if(z) bk.push(['is', 'fa-list-check', z.ad + ': başlayanın ' + RP.yuzde(100 - z.v[2] / z.v[1] * 100, 0) + ' kadarı bırakıyor', 'En çok yarıda kalan form bu.', 'etkilesimler.html?sekme=is-formlar', 'Adımlara bak']); bakKarti(k('bak'), bk);
    tabloKarti(k('liste'), { ad:'Yapılanlar', sutun:'Etkileşim', kolon:[['Sayı'], ['Kişi'], ['Kişi başına', 'ondalik']], satir:etkSatir(L), once:etkSatir(E), bag:['Hedefler', 'site.html?sekme=rp-hedef'] });
    /* GA4: share olayı, boyut method */
    var pt = { olcu:['paylas'], kapali:1, satir:V.paylasim }; tabloKarti(k('yol'), { ad:'Nasıl paylaşılıyor', sutun:'Paylaşım yolu', kolon:[['Paylaşma']], pay:1, satir:tablo(pt, D.s), once:tablo(pt, D.kar) });
    /* GA4: click olayı (outbound), boyut linkDomain */
    var dt = { olcu:['dis'], kapali:1, satir:V.disYer }; tabloKarti(k('dis'), { ad:'Siteden nereye gidiliyor', sutun:'Gidilen yer', kolon:[['Tıklama']], pay:1, satir:tablo(dt, D.s), once:tablo(dt, D.kar) });
  };

  B['is-sayfalar'] = function(p){
    var L = olaylar(D.s), E = olaylar(D.kar), n = etkTop(L), ne = etkTop(E), g = T('gor', D.s), ge = T('gor', D.kar);
    var k = iskelet(p, [ok('gor'), kpi('100 görüntülemede etkileşim', 'fa-hand-pointer', '', n / g * 100, ge ? ne / ge * 100 : null, 'ondalik'), kpi('Sayfanın sonuna inen', 'fa-arrow-down-long', 'ok', T('sona', D.s), T('sona', D.kar), 'yuzde'), ok('dis', 'fa-arrow-up-right-from-square', '')], [{ izgara:['*sayfa', '*tur'].concat(V.video ? ['*video'] : []) }]);
    var S1 = sayfalar(D.s, n), E1 = D.kar && sayfalar(D.kar, ne), yuz = function(L){ return L && L.map(function(x){ return Object.assign({}, x, { v:[x.v[0], x.v[1], x.v[0] / x.v[1] * 100, x.v[2]] }); }); };
    tabloKarti(k('sayfa'), { ad:'En çok etkileşim alan sayfalar', sutun:'Sayfa', kolon:[['Etkileşim'], ['Görüntüleme'], ['100 görüntülemede', 'ondalik'], ['Sonuna inen', 'yuzde']], ara:1, satir:yuz(S1), once:yuz(E1), bag:['Bütün sayfalar', 'site.html?sekme=rp-icerik'] });
    /* GA4: scroll ÷ page_view ve userEngagementDuration; boyut contentGroup */
    var t = sTablo('icerik', 'İçerik türleri'), y = { olcu:['gor', 'sona', 'sure'], kapali:1, satir:t.satir.map(function(x){ return [x[0], /\d/.test(x[1]) ? '' : x[1], x[2], x[3], [.7 + gur('tr' + x[0]) * .65, x[4] ? x[4][0] : 1]]; }) };
    tabloKarti(k('tur'), { ad:'Hangi tür sonuna kadar okunuyor', sutun:'Sayfa türü', kolon:[['Görüntüleme'], ['Sonuna inen', 'yuzde'], ['Süre', 'sure']], satir:tablo(y, D.s), once:tablo(y, D.kar) });
    /* GA4: video_start ve video_complete; boyut videoTitle */
    if(V.video){ var vd = function(L){ var x = olay(L, V.videoOlay), or = x && x; return L && V.video.map(function(v){ var n = Math.round(or.n * v[1] * Math.pow(1 + v[2], (L === E ? -1 : 0))); return { ad:v[0], git:v[4], v:[n, Math.round(n * v[3]), v[3] * 100] }; }); }; tabloKarti(k('video'), { ad:'En çok izlenen videolar', sutun:'Video', kolon:[['İzleme'], ['Sonuna kadar izleme'], ['Bitirme oranı', 'yuzde']], satir:vd(L), once:vd(E) }); }
  };

  B['is-formlar'] = function(p){
    var F = formlar(D.s), E = formlar(D.kar), bir = function(L){ if(!L) return null; var b = top(L.map(function(x){ return x.v[1]; })); return b ? 100 - top(L.map(function(x){ return x.v[2]; })) / b * 100 : null; }, bs = function(L){ return L && top(L.map(function(x){ return x.v[1]; })); };
    /* GA4: totalUsers; form_start, form_submit ve hedef olayları. Hedefe ulaşan sayısı site.html Hedefler sekmesiyle aynı */
    var k = iskelet(p, [kpi('Form doldurmaya başlayan', 'fa-pen-to-square', 'info', bs(F), bs(E)), ok('hedefK', 'fa-bullseye', 'ok'), kpi('Yarıda bırakılan', 'fa-person-walking-arrow-right', '', bir(F), bir(E), 'yuzde', 1), tum.arama ? ok('arama') : ok('hedefO')], [{ izgara:['*huni', '*form'].concat(tum.arama ? ['*arama'] : []) }]);
    /* GA4: huni raporu (runFunnelReport); adımlar page_view, form_start ve olay adlarıdır */
    var OL = olaylar(D.s), OE = olaylar(D.kar), deger = function(q, d, f, o){ if(!d) return null; if(q.p) return Math.round(T('kullanici', d) * q.p); if(q.olay) return (olay(o, q.olay) || {}).k; return (bul(f, q.form) || { v:[] }).v[q.k]; };
    secenekli(k('huni'), 'huni', 'Yol', V.yol.map(function(y){ var v = y.adim.map(function(a){ return deger(a[1], D.s, F, OL); }), e = y.adim.map(function(a){ return deger(a[1], D.kar, E, OE); }), son = v.length - 1, or = v[0] ? v[son] / v[0] * 100 : null, oe = D.kar && e[0] ? e[son] / e[0] * 100 : null, kayip = v.map(function(x, i){ return i ? 1 - x / v[i - 1] : 0; }), en = kayip.indexOf(Math.max.apply(null, kayip));
      return { ad:y.ad, csv:function(){ CSV.push([], ['Adımlar · ' + y.ad, 'Kişi', 'Önceki adımdan geçen']); y.adim.forEach(function(a, i){ CSV.push([a[0], v[i], i ? ham(v[i] / v[i - 1] * 100, 'yuzde') : '']); }); }, ciz:function(kart, sag){ var g = deg(or, oe, 'yuzde2');
        kart.innerHTML = baslik('Adım adım nerede bırakılıyor', sag) + (v[son] >= ESIK ? '<ol class="ist-yol">' + y.adim.map(function(a, i){ return '<li' + (i === en ? ' class="en"' : '') + '><div><b>' + esc(a[0]) + '</b><span>' + sayi(v[i]) + ' kişi</span></div><div class="cubuk"><i style="width:' + Math.max(.6, v[i] / v[0] * 100).toFixed(1) + '%"></i></div><small>' + (i ? 'Önceki adımdan geçen ' + RP.yuzde(v[i] / v[i - 1] * 100) + ', bırakan ' + sayi(v[i - 1] - v[i]) + ' kişi' : 'Başlangıç') + '</small></li>'; }).join('') + '</ol><p class="fhint rp-ic">Baştan sona tamamlayan ' + RP.yuzde(or, 2) + (g && g.d ? ' (' + g.m + ' ' + D.dilim + ')' : '') + '.</p>' : RP.bos('Gösterilecek kadar kayıt yok', 'Daha geniş bir dönem seçin.')); } }; }));
    var fs = function(L){ return L && L.map(function(x){ return { ad:x.ad, git:x.git, kisi:x.v[2], v:[x.v[0], x.v[1], x.v[2], x.v[1] ? 100 - x.v[2] / x.v[1] * 100 : null] }; }); };
    tabloKarti(k('form'), { ad:'Formlar', sutun:'Form', ana:2, not:'Değişim, formu gönderenlere göredir.', kolon:[['Sayfayı açan'], ['Başlayan'], ['Gönderen'], ['Yarıda bırakan', 'yuzde']], satir:fs(F), once:fs(E), bag:['Hedefler', 'site.html?sekme=rp-hedef'] });
    /* GA4: view_search_results, select_content; boyut searchTerm. Arama sayısı site.html Arama sekmesiyle aynı */
    if(tum.arama){ var at = sTablo('arama', 'En çok aranan'), q = { olcu:['arama', 'aramaSO'], satir:at.satir.map(function(x){ return [x[0], x[1], x[2], x[3], [.82 + gur('ar' + x[0]) * .34]]; }) }; tabloKarti(k('arama'), { ad:'Aradığını buluyor mu', sutun:'Aranan', kolon:[['Arama'], ['Sonuç açan', 'yuzde']], satir:tablo(q, D.s), once:tablo(q, D.kar), bag:['Sonuçsuz aramalar', 'site.html?sekme=rp-arama'] }); }
  };

  /* ---------- sayfa ---------- */
  var don = RP.donem(kok, ciz), dur = new URLSearchParams(location.search).get('durum'), son = null, AD = { ziyaretci:'Ziyaretçiler', etkilesim:'Etkileşimler' }[TUR];
  function ciz(){
    if(dur === 'yok') return; var t = $('.sa-form-tab.is-on[data-panel]', kok), p = document.getElementById(t.dataset.panel), coklu = function(ad){ return RP.secDeger(kok, ad).split('|').filter(Boolean); }, F = { cihaz:coklu('cihaz'), platform:coklu('platform') }, kip = RP.secDeger(kok, 'karsi', 'onceki'), kr = H.karsi(don.a, don.b, kip), kat = katsayi(F);
    D = { s:{ a:don.a, b:don.b, kat:kat }, kar:kr && { a:kr[0], b:kr[1], kat:kat }, F:F, kip:kip, dilim:RP.gecenDilim(don.a, don.b, kip) }; CSV = [['Ölçü', 'Dönem', D.kar ? 'Karşılaştırma' : '', D.kar ? 'Değişim' : '']];
    if(D.kar && T('kullanici', D.kar) == null) D.karYok = 1;
    if(!kat || !T('kullanici', D.s)){ p.innerHTML = '<section class="pnl-card">' + (kat ? RP.bos('Bu dönemde ölçüm yok', 'Ölçüm ' + RP.tarih(RP.gun(R.ilk || '2026-03-01')) + ' tarihinde başladı. Daha yeni bir dönem seçin.') : RP.bos('Bu seçimde ziyaret yok', 'Uygulama yalnız telefon ve tablette kullanılıyor. Cihaz ya da platform seçimini değiştirin.')) + '</section>'; CSV = null; }
    else B[t.dataset.panel](p);
    son = { csv:CSV, ad:t.textContent.trim(), a:don.a, b:don.b, F:F }; baglar();
  }
  kok.addEventListener('click', function(e){ if(e.target.closest('.sa-form-tab[data-panel]')) setTimeout(ciz, 0); }); kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); });
  document.addEventListener('click', function(e){
    if(e.target.closest('[data-rp-csv]')){ if(!son || !son.csv){ RP.bildir('Bu görünümde aktarılacak satır yok', 'uyari'); return; }
      RP.indir(RP.slug(R.marka + '-' + AD + '-' + son.ad) + '-' + RP.iso(son.a) + '_' + RP.iso(son.b) + '.csv', RP.csv([[R.ad + ' · ' + AD + ' · ' + son.ad], ['Dönem', RP.aralik(son.a, son.b)], ['Cihaz', son.F.cihaz.join(', ') || 'Tümü'], ['Platform', son.F.platform.map(function(x){ return PAD[x]; }).join(', ') || 'Tümü'], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], []].concat(son.csv))); }
    if(e.target.closest('[data-rp-yenile]')){ ciz(); RP.bildir('Veriler yenilendi'); } });
  var zm; addEventListener('resize', function(){ clearTimeout(zm); zm = setTimeout(function(){ var k = $('[data-k="isi"]'); if(k && k._isi && k._isi !== (innerWidth < 900 ? 3 : 1)){ isi(k); } }, 150); });
  ciz(); setTimeout(ciz, 60); kok.classList.add('rp-hazir');
})();
