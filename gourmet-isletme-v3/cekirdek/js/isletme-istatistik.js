/* İşletme ve salon istatistikleri (madde 115) · kaynak: ortak-v3/js/isletme-istatistik.js (panel kopyaları elle değiştirilmez; ortak-v3/dagit.py dağıtır)
   Tarih, kıyas, grafik, tablo ve CSV rapor çekirdeğindendir (ortak-v3/rapor/rapor.js, window.RP); burada yalnız bu sayfanın verisi ve bölümleri kurulur.
   Veri: panelin isletme/istatistik.js dosyası (window.ISTATISTIK). Sayılar örnektir.
     isletme.<kod>.sube.<kod>.a.<ölçü> = [son 30 gün, son 7 gün, önceki 30 gün]; günlük sayılar bu toplamlara göre dağıtılır, eski aylar geriye doğru azalır.
     Böylece her dönem, her sekme ve "Tüm şubeler" aynı günlük sayılardan toplanır; kırılım satırları her zaman toplamı tutar.
   Her sekme parça listesi üretir (kpi, grafik, tablo, madde, bak); ekran, CSV ve yazdırma aynı listeyi okur.
   Seçiciler: üst çubukta [data-dp-sube] (şube) ve [data-mekan-sec] (mekân); üstte şube seçici yoksa süzgeç satırındaki [data-isi-sube]. */
(function(){
  'use strict';
  var V = window.ISTATISTIK, RP = window.RP, KOK = document.getElementById('istIc'); if(!V || !RP || !KOK) return;
  var H = RP.hesap, gun = RP.gun, sayi = RP.sayi, yuzde = RP.yuzde, esc = RP.esc, hg = RP.hg, kT = RP.kisaTarih, bicim = RP.bicim;
  var $ = function(s, k){ return (k || document).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var BUGUN = RP.bugun(), DUN = BUGUN - 1, EN_AZ = 5, topla = function(l){ return l.reduce(function(t, x){ return t + x; }, 0); }, kucuk = function(s){ return s.toLocaleLowerCase('tr-TR'); };
  var O = V.olcu, SEKME = [], D, DON = 'gun', DUNYA = {};

  /* türetilen ölçüler: görüntülenme = site içinden + site dışından; düğme tıklaması = dört düğmenin toplamı */
  Object.keys(V.isletme).forEach(function(m){ var B = V.isletme[m].sube; Object.keys(B).forEach(function(k){ var a = B[k].a; a.kic = a.gor.map(function(x){ return Math.round(x * V.icPay); }); a.kdis = a.gor.map(function(x, i){ return x - a.kic[i]; }); a.tik.forEach(function(x, i){ H.dagit(x, V.tikPay).forEach(function(n, j){ var id = O.tik.topla[j]; (a[id] = a[id] || [])[i] = n; }); }); }); });

  /* ---------- seçim ---------- */
  function secili(){
    var m = $('.kb-secim[data-mekan-sec]'), M = V.isletme[m && m.dataset.deger] || V.isletme[V.ana], u = $('[data-dp-sube]'), f = $('[data-isi-sube]'), hep = Object.keys(M.sube), k;
    if(f){ f.hidden = !!u || hep.length < 2; }
    k = u ? u.getAttribute('data-deger') : f && !f.hidden ? f.dataset.deger || 'tumu' : 'tumu';
    var L = k === 'tumu' || !k ? hep : M.sube[k] ? [k] : [];
    return { M:M, kod:k || 'tumu', L:L.map(function(x){ var s = M.sube[x]; s.kod = x; s.anahtar = M.ad + '/' + x; return s; }), ad: hep.length < 2 ? '' : k === 'tumu' || !k ? 'Tüm şubeler' : M.sube[k] ? M.sube[k].ad : '' };
  }

  /* ---------- günlük sayılar ---------- */
  function seri(s, id){
    var k = s.anahtar + '|' + id; if(DUNYA[k]) return DUNYA[k];
    var i0 = gun(s.ilk), v = [], c = s.a[id] || [0, 0, 0], o = O[id] || {}, g, t;
    for(g = i0; g <= DUN; g++) v.push(0);
    var koy = function(a, b, T){
      a = Math.max(a, i0); if(b < a || !T) return; var w = [], az = T / (b - a + 1) < 3;
      for(g = a; g <= b; g++) w.push((o.hafta || V.hafta)[hg(g)] * (az ? .12 + 1.76 * H.gur(k + g) : 1 + (H.gur(s.anahtar + g) - .5) * .26 + (H.gur(k + g) - .5) * (o.sakin ? .05 : .22)) * (1 + (g - b) * .002));
      H.dagit(T, w).forEach(function(x, i){ v[a - i0 + i] += x; });
    };
    var gunlu = s.gun && s.gun[id];
    if(gunlu) Object.keys(gunlu).forEach(function(x){ v[gun(x) - i0] += gunlu[x]; }); else { koy(DUN - 6, DUN, c[1]); koy(DUN - 29, DUN - 7, c[0] - c[1]); }
    koy(DUN - 59, DUN - 30, c[2]);
    if(o.hepsi) koy(i0, DUN - 60, Math.max(0, s[o.hepsi] - c[0] - c[2]));
    else for(g = DUN - 60, t = c[2]; g >= i0; g -= 30){ t *= .974; koy(g - 29, g, Math.round(t * Math.min(30, g - i0 + 1) / 30)); }
    return DUNYA[k] = v;
  }
  /* kati: kıyas döneminde ölçümü sonradan başlayan şube sayılmaz */
  function sube(s, id, a, b, kati){
    var i0 = gun(s.ilk); if(b < i0 || (kati && a < i0)) return null;
    if(O[id] && O[id].topla) return topla(O[id].topla.map(function(x){ return sube(s, x, a, b, kati); }));
    var v = seri(s, id), t = 0; for(var g = Math.max(a, i0); g <= Math.min(b, DUN); g++) t += v[g - i0]; return t;
  }
  function top(L, id, a, b, kati){
    var o = O[id] || {}, t = null;
    if(o.oran){ var p = top(L, o.oran[0], a, b, kati), q = top(L, o.oran[1], a, b, kati); return p == null || !q ? null : p / q * (o.carpan || 100); }
    L.forEach(function(s){ var x = sube(s, id, a, b, kati); if(x != null) t = (t || 0) + x; }); return t;
  }
  function gunluk(L, id, a, b){ var r = []; for(var g = a; g <= b; g++) r.push(top(L, id, g, g)); return r; }

  /* ---------- kırılım: her şubede toplam ağırlıklara dağıtılır, şubeler satır satır toplanır ---------- */
  function kirilim(K, L, a, b, kati){
    if(K.olcuSatir){ var n0 = top(L, K.olcu[0], a, b, kati); return n0 == null ? null : { toplam:[n0], satir:K.satir.map(function(r){ return { r:r, ad:r.ad, alt:r.alt, v:[top(L, r.id, a, b, kati)] }; }) }; } /* satırlar ayrı ölçülür (düğmeler, talep sonuçları); toplamları K.olcu[0] eder */
    var M = {}, S = [], var_ = false, bt = null;
    L.forEach(function(s){
      var R = K.sube && K.sube[s.kod] || K.satir, n = K.olcu.map(function(id, j){
        var T = sube(s, id, a, b, kati); if(T == null) return null; var_ = true;
        if(K.bul){ T = kirilim(V[K.bul[0]], [s], a, b).satir.filter(function(x){ return x.ad === K.bul[1]; })[0].v[0]; bt = (bt || 0) + T; } /* başka tablonun tek satırını açar */
        var w = R.map(function(r){ var x = r.w; x = x && x.length ? x[j] : x || 0; return (K.agirlik && K.agirlik[s.kod] ? null : x * (1 + (r.b || 0) * ((a + b) / 2 - DUN + 14) / 30)); });
        if(K.agirlik && K.agirlik[s.kod]) w = K.agirlik[s.kod][j];
        return K.acik ? w.map(function(x){ return Math.round(T * x / 100); }) : H.dagit(T, w);
      });
      R.forEach(function(r, i){ var k = r.ad + '|' + (r.alt || ''), m = M[k]; if(!m){ m = M[k] = { r:r, ad:r.ad, alt:r.alt, git:r.git, v:K.olcu.map(function(){ return null; }) }; S.push(m); } n.forEach(function(x, j){ if(x) m.v[j] = (m.v[j] || 0) + x[i]; }); });
    });
    return var_ ? { satir:S, toplam:K.olcu.map(function(id){ return K.bul ? bt : top(L, id, a, b, kati); }) } : null;
  }
  /* kırılımı tablo parçasına çevirir */
  function kirTablo(K, X){
    var d = kirilim(K, X.L, X.a, X.b), e = X.kar && kirilim(K, X.L, X.kar[0], X.kar[1], true), j = K.degisen || 0, S = d ? d.satir : [], T = d ? d.toplam : [], tam = K.payOlcu ? top(X.L, K.payOlcu, X.a, X.b) : T[0];
    var em = {}; if(e) e.satir.forEach(function(x){ em[x.ad + '|' + (x.alt || '')] = x.v[j]; });
    S.forEach(function(x){ x.e = e ? em[x.ad + '|' + (x.alt || '')] : null; if(x.e === undefined) x.e = null; });
    if(K.gizle){
      var az = S.filter(function(x){ return x.ad !== 'Diğer' && x.v[0] < EN_AZ; }); S = S.filter(function(x){ return az.indexOf(x) < 0; });
      if(az.length){ var dg = S.filter(function(x){ return x.ad === 'Diğer'; })[0]; if(!dg) S.push(dg = { ad:'Diğer', v:K.olcu.map(function(){ return 0; }), e: e ? 0 : null }); az.forEach(function(x){ x.v.forEach(function(v, i){ dg.v[i] += v; }); if(e) dg.e = (dg.e || 0) + (x.e || 0); }); }
    }
    if(K.sirala !== false) S.sort(function(p, q){ return (p.ad === 'Diğer') - (q.ad === 'Diğer') || q.v[0] - p.v[0]; });
    var hepsi = S; if(K.ilk) S = S.slice(0, K.ilk);
    /* kıyas kapalıysa ya da hiçbir satırda yeterli sayı yoksa Değişim sütunu açılmaz */
    var dgs = !K.degisimsiz && X.kar && S.some(function(x){ var d = H.degisim(x.v[j], x.e); return !d.az && !d.yok; });
    var ek = K.ek || [], sut = [K.sutun].concat(ek.filter(function(x){ return x.once; }).map(function(x){ return x.ad; }), K.olcu.map(function(id, i){ return K.baslik && K.baslik[i] || O[id].kisa || O[id].ad; }), ek.filter(function(x){ return !x.once; }).map(function(x){ return x.ad; }), K.pay ? ['Pay'] : [], dgs ? ['Değişim'] : []);
    var tipE = function(on){ return ek.filter(function(x){ return !!x.once === on; }); };
    var sat = function(x, tp){ return tipE(true).map(function(q){ return tp ? q.toplam ? { n:topla(S.map(function(y){ return q.al(y.r || {}, X) || 0; })) } : '' : { n:q.al(x.r || {}, X), tip:q.tip }; }).concat(x.v.map(function(v){ return { n:v }; }), tipE(false).map(function(q){ return tp ? q.toplam ? { n:topla(S.map(function(y){ return q.al(y.r || {}, X) || 0; })) } : '' : { n:q.al(x.r || {}, X), tip:q.tip }; }), K.pay ? [{ n: tam ? x.v[0] / tam * 100 : null, tip:'yuzde' }] : [], dgs ? [{ d:H.degisim(x.v[j], x.e) }] : []); };
    return { t:'tablo', ad:K.ad, genis:K.genis, sutun:sut, satir:S.map(function(x){ return { ad:x.ad, alt:x.alt, git:x.git, r:x.r, h:sat(x) }; }), toplam: K.acik || K.ilk ? null : sat({ v:T, e: e ? e.toplam[j] : null }, 1), not:K.not, ara:K.ara, bag:K.bag, bos: !d || !T[0] && !K.sifirli, ham:hepsi };
  }

  /* ---------- dönem parçaları ---------- */
  function haftalar(a, b){ var L = [], g = a; while(g <= b){ var s = Math.min(b, g + 6 - hg(g)); L.push([g, s]); g = s + 1; } return L; }
  function aylar(a, b){ var L = [], g = a; while(g <= b){ var d = new Date(g * 864e5), s = Math.min(b, Math.round(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) / 864e5) - 1); L.push([g, s]); g = s + 1; } return L; }
  var arA = function(x){ var p = kT(x[0]).split(' '), q = kT(x[1]).split(' '); return x[0] === x[1] ? kT(x[0]) : p[1] === q[1] ? p[0] + '–' + q.join(' ') : kT(x[0]) + ' – ' + kT(x[1]); };
  var ayA = function(x){ return RP.uzunTarih(x[0]).split(' ').slice(1).join(' '); };
  function dilimler(a, b){ return b - a > 119 ? haftalar(a, b) : null; }

  /* ---------- ortak parçalar ---------- */
  function kpi(X, id, ek){
    var o = O[id], v = top(X.L, id, X.a, X.b), e = X.kar ? top(X.L, id, X.kar[0], X.kar[1], true) : null, d = X.kar ? H.degisim(v, e, o.tip) : null;
    return Object.assign({ ad:o.ad, ikon:o.ikon, ton:o.ton || '', git:o.git, n:v, e:X.kar ? e : undefined, tip:o.tip, d:d, alt: !d ? '' : d.d ? d.m + ' ' + X.dilim : d.m, yon: d && d.d ? ((d.d > 0) !== !!o.ters ? 'up' : 'down') : 'flat', ok: d && d.d ? (d.d > 0 ? 'up' : 'down') : '' }, ek || {});
  }
  function sabit(ad, ikon, ton, n, tip, alt, git){ return { ad:ad, ikon:ikon, ton:ton, n:n, tip:tip, alt:alt, yon:'sade', git:git }; }
  /* günlük eğilim; dört aydan uzun dönemde haftalık toplam */
  function egilim(X, ids, genis){
    var a = X.a, b = X.b, hf = dilimler(a, b), et = [], uz = [], uo = [], g;
    if(hf) hf.forEach(function(x){ et.push(kT(x[0])); uz.push(arA(x)); }); else for(g = a; g <= b; g++){ et.push(kT(g)); uz.push(kT(g) + ' ' + RP.gunAdi(g)); }
    var kay = X.kar ? X.kar[0] - a : 0; (hf || et.map(function(_, i){ return [a + i, a + i]; })).forEach(function(x){ uo.push(arA([x[0] + kay, x[1] + kay])); });
    return { t:'grafik', ad: hf ? 'Haftalık eğilim' : 'Günlük eğilim', genis:genis, tek: a === b, etiket:et, uzun:uz, uo:uo, ilkSutun: hf ? 'Hafta' : 'Gün', oncekiAd: X.kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem', sec:ids.map(function(id){
      var al = function(k, kati){ return hf ? hf.map(function(x){ return top(X.L, id, x[0] + k, x[1] + k, kati); }) : gunluk(X.L, id, a + k, b + k); }, e = X.kar && top(X.L, id, X.kar[0], X.kar[1], true) != null ? al(kay, true) : null;
      return { id:id, ad:O[id].ad, kisa:O[id].kisa, tip:O[id].tip, v:al(0), e:e }; }) };
  }
  function haftalik(X, ids){ var hf = haftalar(X.a, X.b); return { t:'grafik', tur:'sutun', ad:'Haftalık seyir', genis:1, etiket:hf.map(function(x){ return arA(x); }), uzun:hf.map(function(x){ return arA(x) + (x[1] - x[0] < 6 ? ' · ' + (x[1] - x[0] + 1) + ' gün' : ''); }), ilkSutun:'Hafta', sec:ids.map(function(id){ return { id:id, ad:O[id].ad, kisa:O[id].kisa, v:hf.map(function(x){ return top(X.L, id, x[0], x[1]); }) }; }), not: hf.some(function(x){ return x[1] - x[0] < 6; }) ? 'Dönemin ilk ve son haftası eksik gün içerebilir.' : '' }; }
  function gunlere(X, id){ var t = [0,0,0,0,0,0,0], n = t.slice(); gunluk(X.L, id, X.a, X.b).forEach(function(v, i){ if(v != null){ t[hg(X.a + i)] += v; n[hg(X.a + i)]++; } }); return t.map(function(x, i){ return n[i] ? Math.round(x / n[i]) : null; }); }
  function pay(p, q){ return q ? p / q * 100 : null; }

  /* ---------- sekmeler ---------- */
  var T = {};
  T.ozet = function(X){
    var P = [{ t:'kpi', L:V.ozetKpi.map(function(id){ return kpi(X, id); }).concat([puanKpi(X)]) }], bak = [], y = yorum(X);
    /* neye bakılmalı: bekleyen iş, en çok düşen ve en çok yükselen ölçü */
    var bk = bekleyen(X); if(bk) bak.push({ ton:'is', ikon:'fa-list-check', b:bk + ' ' + V.talepAd + ' yanıt bekliyor', m:'Şu an bekleyenler, bugün gelenler dahil.', git:V.talepGit, gitAd:'Taleplere Git' });
    if(y.bekleyen) bak.push({ ton:'is', ikon:'fa-reply', b:y.bekleyen + ' ' + V.yorumAd + ' yanıt bekliyor', m:'Yanıt oranı ' + yuzde(pay(y.yanitli, y.n), 0) + '.', git:V.yorumGit, gitAd:'Yanıtla' });
    if(X.kar){ var dg = V.bakOlcu.map(function(id){ return kpi(X, id); }).filter(function(k){ return k.d && k.d.d; }).sort(function(p, q){ return q.d.d - p.d.d; }); var en = dg[0], az = dg[dg.length - 1];
      if(en && en.d.d > 0) bak.push({ ton:'iyi', ikon:'fa-arrow-trend-up', b:'En çok artan: ' + en.ad, m:en.d.m + ' (' + sayi(en.e) + ' → ' + sayi(en.n) + ')' }); if(az && az.d.d < 0) bak.push({ ton:'kotu', ikon:'fa-arrow-trend-down', b:'En çok azalan: ' + az.ad, m:az.d.m + ' (' + sayi(az.e) + ' → ' + sayi(az.n) + ')' }); }
    P.push(Object.assign(egilim(X, V.egilimOlcu), { ikili:1 }), { t:'bak', ad:'Neye bakılmalı', L:bak, ikili:2 });
    P.push({ t:'madde', ad:'Dönemin özeti', L:ozetle(X), genis:!V.benzer }); if(V.benzer) P.push(benzer(X));
    if(X.kar && kpi(X, V.kiyasOlcu[0]).e != null) P.push({ t:'tablo', ad:'Önceki dönemle kıyas', baslik: X.kip === 'yil' ? 'Geçen yılla kıyas' : 'Önceki dönemle kıyas', genis:1, sutun:['Ölçü', 'Bu dönem', X.kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem', 'Değişim'], satir:V.kiyasOlcu.map(function(id){ var k = kpi(X, id); return { ad:k.ad, h:[{ n:k.n, tip:k.tip }, { n:k.e, tip:k.tip }, { d:k.d }] }; }), not: X.eksik.length ? X.eksik.map(function(s){ return s.ad; }).join(', ') + ' o dönemde henüz yayında değildi; kıyasta yok.' : '' });
    if(X.L.length > 1) P.push(subeler(X));
    return P;
  };
  function subeler(X){ var kr = !!X.kar; return { t:'tablo', ad:'Şubelere göre', genis:1, sutun:['Şube'].concat(V.subeOlcu.map(function(id){ return O[id].kisa || O[id].ad; }), ['Puan'], kr ? ['Değişim'] : []), satir:X.L.map(function(s){ var x = Object.assign({}, X, { L:[s] }), p = yorum(x); return { ad:s.ad, alt: X.eksik.indexOf(s) > -1 ? RP.tarih(gun(s.ilk)) + ' tarihinde yayına girdi' : '', h:V.subeOlcu.map(function(id){ return { n:top([s], id, X.a, X.b) }; }).concat([{ n:p.puan, tip:'ondalik' }], kr ? [{ d:H.degisim(top([s], 'gor', X.a, X.b), top([s], 'gor', X.kar[0], X.kar[1], true)) }] : []) }; }).sort(function(p, q){ return q.h[0].n - p.h[0].n; }), toplam:V.subeOlcu.map(function(id){ return { n:top(X.L, id, X.a, X.b) }; }).concat([{ n:yorum(X).puan, tip:'ondalik' }], kr ? [{ d:H.degisim(top(X.L, 'gor', X.a, X.b), top(X.L, 'gor', X.kar[0], X.kar[1], true)) }] : []), not: kr ? 'Değişim, görüntülenmeye göredir.' : '' }; }
  /* benzer mekânların ortalaması: ad ve tek tek sayı yoktur */
  function benzer(X){ var n = topla(X.L.map(function(s){ return Math.max(0, X.b - Math.max(X.a, gun(s.ilk)) + 1); })), B = V.benzer, y = yorum(X); return { t:'tablo', ad:B.ad, ornek:1, sutun:['Ölçü', 'Sizin ortalamanız', 'Benzerlerin ortalaması'], satir:B.satir.map(function(r){ var v = r.id === 'puan' ? y.puan : r.gunluk ? top(X.L, r.id, X.a, X.b) / n : top(X.L, r.id, X.a, X.b); return { ad:r.ad, h:[{ n:v, tip:r.tip }, { n:r.v, tip:r.tip }] }; }), not:(X.L.length > 1 ? 'Sizin değeriniz şube başına ortalamadır. ' : '') + B.not }; }
  function ozetle(X){
    var g = top(X.L, 'gor', X.a, X.b), z = top(X.L, 'ziy', X.a, X.b), L = [], e = X.kar && top(X.L, 'gor', X.kar[0], X.kar[1], true), d = X.kar && H.degisim(g, e);
    L.push(['Sayfanız ' + sayi(g) + ' kez görüntülendi.', d && d.d ? X.oncekiAd + ' ' + sayi(e) + ' idi (' + d.m + ').' : z ? 'Ziyaretçi sayısı ' + sayi(z) + '.' : '']);
    var h = gunlere(X, 'gor'), i = h.indexOf(Math.max.apply(null, h.map(function(x){ return x || 0; }))); if(X.b - X.a > 5 && h[i]) L.push(['En yoğun gün ' + RP.GUNLER[i] + '.', 'Günde ortalama ' + sayi(h[i]) + ' görüntülenme.']);
    var k = kirTablo(V.kaynakIc, X).ham.concat(kirTablo(V.kaynakDis, X).ham).sort(function(p, q){ return q.v[0] - p.v[0]; })[0]; if(k && k.v[0]) L.push(['En çok getiren yer: ' + k.ad + '.', 'Görüntülenmenin ' + yuzde(pay(k.v[0], g), 0) + ' kadarı buradan geldi.']);
    var t = kirTablo(dugme(), X).ham[0]; if(t && t.v[0]) L.push(['En çok kullanılan düğme: ' + t.ad + '.', sayi(t.v[0]) + ' kez dokunuldu.']);
    var q = top(X.L, V.talepOlcu, X.a, X.b); if(q && z) L.push(['Her 1.000 ziyaretçiden ' + sayi(q / z * 1000) + ' kişi ' + V.talepFiil + '.', 'Dönemde ' + sayi(q) + ' talep geldi.']);
    return L;
  }
  function huni(X){ var z = top(X.L, 'ziy', X.a, X.b); return { t:'tablo', ad:V.huni.ad, sutun:['Adım', 'Sayı', 'Ziyaretçiye oranı'], satir:V.huni.satir.map(function(r){ var n = r.yuzde ? topla(X.L.map(function(s){ return Math.round((sube(s, 'ziy', X.a, X.b) || 0) * r.yuzde / 100); })) : top(X.L, r.id, X.a, X.b); return { ad:r.ad, alt:r.alt, h:[{ n:n }, { n:pay(n, z), tip:'yuzde' }] }; }) }; }
  function parcali(ad, sutun, id, sirala){ return { ad:ad, sutun:sutun, olcu:[id], pay:1, sirala:sirala, satir:O[id].topla.map(function(x){ return { ad:O[x].ad, alt:O[x].alt, id:x }; }), olcuSatir:1 }; }
  function dugme(){ return parcali('Düğme tıklamaları', 'Düğme', 'tik'); }

  T.goruntulenme = function(X){
    var g = top(X.L, 'gor', X.a, X.b), sv = H.dagit(g, V.saat), n = X.b - X.a + 1, P = [{ t:'kpi', L:[kpi(X, 'gor'), kpi(X, 'ziy'), kpi(X, 'kisi'), gunOrt(X)] }, egilim(X, ['gor', 'ziy'], 1)];
    if(n > 1) P.push({ t:'grafik', tur:'sutun', ad:'Günlere göre', etiket:RP.GUNLER.map(function(x){ return x.slice(0, 3) === 'Cum' ? (x === 'Cuma' ? 'Cum' : 'Cmt') : x === 'Pazartesi' ? 'Pzt' : x.slice(0, 3); }), uzun:RP.GUNLER, ilkSutun:'Gün', birim:'Günlük ortalama görüntülenme', sec:[{ ad:'Görüntülenme', v:gunlere(X, 'gor') }], yuk:210 });
    P.push({ t:'grafik', tur:'sutun', ad:'Saatlere göre', etiket:sv.map(function(_, i){ return (i < 10 ? '0' : '') + i; }), uzun:sv.map(function(_, i){ var f = function(x){ return (x < 10 ? '0' : '') + x + '.00'; }; return f(i) + ' – ' + f((i + 1) % 24); }), ilkSutun:'Saat', birim:'Dönemde toplam görüntülenme', sec:[{ ad:'Görüntülenme', v:sv }], yuk:210 });
    P.push(kirTablo(V.yeniGeri, X), kirTablo(V.bolum, X)); if(X.b - X.a > 7) P.push(haftalik(X, V.haftalikOlcu));
    return P;
  };
  function gunOrt(X){ var say = function(a, b){ return topla(gunluk(X.L, 'gor', a, b).map(function(v){ return v == null ? 0 : 1; })); }, v = top(X.L, 'gor', X.a, X.b) / Math.max(1, say(X.a, X.b)), en = gunluk(X.L, 'gor', X.a, X.b), m = Math.max.apply(null, en); return sabit('Günlük ortalama', 'fa-calendar-day', '', Math.round(v), null, 'En yüksek: ' + kT(X.a + en.indexOf(m)) + ', ' + sayi(m)); }
  T.kaynak = function(X){
    var ic = kirTablo(V.kaynakIc, X), ds = kirTablo(V.kaynakDis, X), g = top(X.L, 'gor', X.a, X.b), i = ic.ham.reduce(function(t, x){ return t + x.v[0]; }, 0), d = g - i, en = ic.ham.concat(ds.ham).sort(function(p, q){ return q.v[0] - p.v[0]; })[0], e = X.kar ? top(X.L, 'kic', X.kar[0], X.kar[1], true) : null, e2 = X.kar ? top(X.L, 'kdis', X.kar[0], X.kar[1], true) : null;
    return [{ t:'kpi', L:[kpi(X, 'gor'), kpi(X, 'kic'), kpi(X, 'kdis'), sabit('En çok getiren', 'fa-trophy', 'ok', en.v[0], null, en.ad)] }, ic, ds, kirTablo(V.arama, X)];
  };
  T.kim = function(X){ var a = kirTablo(V.yeniGeri, X).ham, z = top(X.L, 'ziy', X.a, X.b), s = kirTablo(V.sehir, X), c = kirTablo(V.cihaz, X).ham.slice().sort(function(p, q){ return q.v[0] - p.v[0]; })[0];
    return [{ t:'kpi', L:[kpi(X, 'ziy'), sabit('Yeni ziyaretçi', 'fa-user-plus', 'ok', pay(a[0].v[0], z), 'yuzde', sayi(a[0].v[0]) + ' kişi'), sabit('En çok gelinen yer', 'fa-location-dot', '', s.ham[0].v[0], null, s.ham[0].ad), sabit('En çok kullanılan cihaz', 'fa-mobile-screen', 'info', pay(c.v[0], z), 'yuzde', c.ad)] }, Object.assign(s, { genis:1 }), kirTablo(V.cihaz, X), kirTablo(V.kanal, X), kirTablo(V.dil, X), kirTablo(V.uyelik, X)]; };
  T.etkilesim = function(X){
    var z = top(X.L, 'ziy', X.a, X.b), yap = { t:'tablo', ad:'Sayfada yapılanlar', sutun:['Eylem', 'Sayı', '100 ziyaretçide'].concat(X.kar ? ['Değişim'] : []), satir:V.eylem.map(function(id){ var k = kpi(X, id); return { ad:k.ad, alt:O[id].alt, h:[{ n:k.n }, { n:pay(k.n, z), tip:'ondalik' }].concat(X.kar ? [{ d:k.d }] : []) }; }) };
    return [{ t:'kpi', L:[kpi(X, 'tik'), kpi(X, 'tikoran')].concat(V.etkilesimKpi.map(function(id){ return kpi(X, id); })) }, egilim(X, ['tik'].concat(O.tik.topla), 1), kirTablo(dugme(), X), yap].concat(V.etkilesim.map(function(K){ return K.ozel ? K.ozel(X, { top:top, kirTablo:kirTablo, H:H }) : kirTablo(K, X); }));
  };
  T.talep = function(X){ return V.talep(X, { top:top, kpi:kpi, sabit:sabit, kirTablo:kirTablo, egilim:egilim, huni:huni, parcali:parcali, pay:pay, bekleyen:bekleyen, sayi:sayi, yuzde:yuzde, GUN:RP.GUNLER, H:H, topla:topla }); };
  function bekleyen(X){ return topla(X.L.map(function(s){ return s.bekleyen || 0; })); }
  function yorum(X){
    var r = { dag:[0,0,0,0,0], sure:[0,0,0], bekleyen:0, inceleme:0 }; X.L.forEach(function(s){ var y = s.yorum; if(!y) return; y.dag.forEach(function(x, i){ r.dag[i] += x; }); y.sure.forEach(function(x, i){ r.sure[i] += x; }); r.bekleyen += y.bekleyen; r.inceleme += y.inceleme || 0; });
    r.n = topla(r.dag); r.yanitli = topla(r.sure); r.puan = r.n ? r.dag.reduce(function(t, x, i){ return t + x * (5 - i); }, 0) / r.n : null; return r;
  }
  function puanKpi(X){ var y = yorum(X); return { ad:'Ortalama puan', ikon:'fa-star', ton:'ok', n:y.puan, tip:'ondalik', alt: y.n ? y.n + ' ' + V.yorumAd : 'Henüz ' + V.yorumAd + ' yok', yon:'sade', git:V.yorumGit }; }
  T.degerlendirme = function(X){
    var y = yorum(X), b = DUN, ay = aylar(Math.round(Date.UTC(new Date(b * 864e5).getUTCFullYear(), new Date(b * 864e5).getUTCMonth() - 5, 1) / 864e5), b), P = [{ t:'kpi', L:[puanKpi(X), sabit('Yanıt oranı', 'fa-reply', 'warm', pay(y.yanitli, y.n), 'yuzde0', y.yanitli + ' ' + V.yorumAd + ' yanıtlandı'), sabit('Yanıt bekleyen', 'fa-hourglass-half', '', y.bekleyen, null, 'Şu an', V.yorumGit), kpi(X, 'yor')] }];
    if(!y.n) return [{ t:'bos', ad:'Henüz ' + V.yorumAd + ' yok', m:'İlk ' + V.yorumAd + ' yayımlanınca puanlar burada toplanır.' }];
    P.push({ t:'grafik', tur:'sutun', ad:'Puan dağılımı', etiket:['5 yıldız', '4', '3', '2', '1'], uzun:['5 yıldız', '4 yıldız', '3 yıldız', '2 yıldız', '1 yıldız'], ilkSutun:'Puan', birim:'Bütün ' + V.yorumCok, degerli:1, sec:[{ ad:'Sayı', v:y.dag }], yuk:210 });
    P.push({ t:'grafik', tur:'sutun', ad:'Aylara göre gelen', etiket:ay.map(function(x){ return kT(x[0]).split(' ')[1]; }), uzun:ay.map(ayA), ilkSutun:'Ay', birim:'Son 6 ay', degerli:1, sec:[{ ad:'Sayı', v:ay.map(function(x){ return top(X.L, 'yor', x[0], x[1]); }) }], yuk:210 });
    P.push({ t:'tablo', ad:'Yanıt süresi', sutun:['Süre', 'Sayı', 'Pay'], satir:[['24 saat içinde', y.sure[0]], ['1–3 gün', y.sure[1]], ['3 günden uzun', y.sure[2]], ['Yanıt bekliyor', y.bekleyen], ['İncelemede', y.inceleme]].filter(function(r, i){ return i < 4 || r[1]; }).map(function(r){ return { ad:r[0], h:[{ n:r[1] }, { n:pay(r[1], y.n), tip:'yuzde' }] }; }), toplam:[{ n:y.n }, { n:100, tip:'yuzde' }], genis: X.L.length < 2 });
    if(X.L.length > 1) P.push({ t:'tablo', ad:'Şubelere göre', sutun:['Şube', 'Puan', 'Sayı', 'Yanıt oranı'], satir:X.L.map(function(s){ var q = yorum({ L:[s] }); return { ad:s.ad, h:[{ n:q.puan, tip:'ondalik' }, { n:q.n }, { n:pay(q.yanitli, q.n), tip:'yuzde0' }] }; }), toplam:[{ n:y.puan, tip:'ondalik' }, { n:y.n }, { n:pay(y.yanitli, y.n), tip:'yuzde0' }] });
    return P;
  };
  T.gunluk = function(X, yazdir){
    var k = yazdir ? (X.b - X.a > 31 ? 'hafta' : 'gun') : DON, B = (k === 'hafta' ? haftalar(X.a, X.b) : k === 'ay' ? aylar(X.a, X.b) : haftalar(X.a, X.b).reduce(function(l, x){ for(var g = x[0]; g <= x[1]; g++) l.push([g, g]); return l; }, [])).reverse();
    return [{ t:'tablo', ad: { gun:'Gün gün', hafta:'Hafta hafta', ay:'Ay ay' }[k], genis:1, dokum:1, sik:1, sutun:[{ gun:'Gün', hafta:'Hafta', ay:'Ay' }[k]].concat(V.gunlukOlcu.map(function(id){ return O[id].kisa || O[id].ad; })), satir:B.map(function(x){ var n = x[1] - x[0] + 1; return { ad: k === 'gun' ? kT(x[0]) + ' ' + RP.gunAdi(x[0]) : k === 'ay' ? ayA(x) : arA(x), c: k === 'gun' ? RP.iso(x[0]) : null, h:V.gunlukOlcu.map(function(id){ return { n:top(X.L, id, x[0], x[1]) }; }) }; }), toplam:V.gunlukOlcu.map(function(id){ return { n:top(X.L, id, X.a, X.b) }; }) }];
  };
  SEKME = ['ozet', 'goruntulenme', 'kaynak', 'kim', 'etkilesim', 'talep', 'degerlendirme', 'gunluk'].map(function(k){ return { id:k, p:document.getElementById('ist-' + k), dug:$('[data-panel="ist-' + k + '"]') }; });

  /* ---------- çizim ---------- */
  var B0 = function(v, tip){ return tip === 'yuzde0' ? yuzde(v, 0) : bicim(v, tip); };
  var hucre = function(x){ return x == null || x === '' ? '—' : typeof x === 'string' ? esc(x) : 'd' in x ? (x.d ? RP.degisimHtml(x.d) : '—') : x.durum ? '<span class="pstat ' + x.durum[0] + '">' + esc(x.durum[1]) + '</span>' : typeof x.n === 'string' ? esc(x.n) : B0(x.n, x.tip); };
  var ham = function(x){ return x == null ? '' : typeof x === 'string' ? x : 'd' in x ? (x.d ? x.d.d ? x.d.m : x.d.yok ? '' : 'az veri' : '') : x.durum ? x.durum[1] : x.n == null ? '' : typeof x.n === 'string' ? x.n : /yuzde|ondalik|saat/.test(x.tip || '') ? String(Math.round(x.n * 100) / 100).replace('.', ',') : Math.round(x.n); };
  function tabloH(P, kisa){
    var L = P.satir.map(function(r){ return [RP.anaH(r.ad, r.alt, r.git)].concat(r.h.map(hucre)); }); if(P.toplam){ var t = ['Toplam'].concat(P.toplam.map(hucre)); t.sinif = 'toplam'; if(P.dokum) L.unshift(t); else if(P.satir.length > 1) L.push(t); }
    return RP.tabloH({ ad:P.baslik || P.ad, sutun:P.sutun, satir:L, sik:P.sik });
  }
  function grafikO(P, s){ var sut = P.tur === 'sutun', se = [{ ad: sut ? s.ad : 'Bu dönem', v:s.v }]; if(!sut && s.e && s.e.some(function(x){ return x != null; })) se.push({ ad:P.oncekiAd, v:s.e, kesik:1, uzun:P.uo });
    return { tur:P.tur, baslik:P.ad, ad:P.ad + (P.sec.length > 1 ? ', ' + s.ad : ''), birim: P.degerli ? ' ' : P.birim || s.ad, tip:s.tip, etiket:P.etiket, uzun:P.uzun, ilkSutun:P.ilkSutun, seri:se, yuk:P.yuk, degerli:P.degerli, not:P.not || (P.degerli ? P.birim + '.' : '') }; }
  function bas(P, sag){ return '<div class="pc-head rp-bas"><h2 class="pc-title">' + esc(P.baslik || P.ad) + (P.ornek ? ' <span class="rp-ornek">ÖRNEK</span>' : '') + '</h2>' + (sag ? '<div class="rp-bas-sag">' + sag + '</div>' : '') + '</div>'; }
  function kartlar(L){ return '<div class="kpi-grid rp-kpi n' + L.length + '">' + L.map(function(k){ return RP.kpi(Object.assign({}, k, { deger:B0(k.n, k.tip) })); }).join('') + '</div>'; }
  var bakH = function(P){ return P.L.length ? '<ul>' + P.L.map(function(m){ return '<li class="' + m.ton + '"><i class="fa-solid ' + m.ikon + '" aria-hidden="true"></i><div><b>' + esc(m.b) + '</b><span>' + esc(m.m) + '</span>' + (m.git ? '<a href="' + esc(m.git) + '">' + esc(m.gitAd) + '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' : '') + '</div></li>'; }).join('') + '</ul>' : '<p class="fhint rp-ic">Bekleyen iş ya da belirgin bir değişim yok.</p>'; };
  var maddeH = function(P){ return '<ul class="rp-madde">' + P.L.map(function(m){ return '<li><b>' + esc(m[0]) + '</b> ' + esc(m[1]) + '</li>'; }).join('') + '</ul>'; };
  var notH = function(P){ return P.not ? '<p class="fhint rp-ic">' + esc(P.not) + '</p>' : ''; };
  var azH = function(P){ return P.bos ? RP.bos('Bu dönemde kayıt yok', 'Daha geniş bir dönem seçin.') : tabloH(P) + notH(P); };
  var sinif = function(P){ return 'pnl-card' + (P.genis ? ' genis' : '') + (P.t === 'bak' ? ' rp-bak' : ''); };

  var OLC = {};
  function ciz(S, X){
    var L = T[S.id](X), h = '', ac = false; S.L = L;
    L.forEach(function(P, i){
      if(P.t === 'kpi'){ h += (ac ? '</div>' : '') + kartlar(P.L); ac = false; return; }
      if(P.ikili === 1){ h += '<div class="dash-2 rp-ikili"><section class="pnl-card" data-isi-p="' + i + '"></section>'; return; }
      if(P.ikili === 2){ h += '<section class="' + sinif(P) + '" data-isi-p="' + i + '"></section></div>'; return; }
      if(!ac){ h += '<div class="rp-izgara">'; ac = true; } h += '<section class="' + sinif(P) + '" data-isi-p="' + i + '"></section>';
    });
    S.p.innerHTML = h + (ac ? '</div>' : '');
    $$('[data-isi-p]', S.p).forEach(function(K){ parca(L[+K.dataset.isiP], K, S, X); });
  }
  function parca(P, K, S, X){
    if(P.t === 'bak') K.innerHTML = bas(P) + bakH(P); else if(P.t === 'madde') K.innerHTML = bas(P) + maddeH(P); else if(P.t === 'bos'){ K.classList.add('genis'); K.innerHTML = RP.bos(P.ad, P.m); }
    else if(P.t === 'grafik'){
      if(P.tek){ RP.tekGun(K, X.a); return; }
      /* seçilen ölçü şube ve dönem değişince korunur */
      var an = S.id + '/' + P.ad, sec = P.sec.filter(function(s){ return s.id === OLC[an]; })[0] || P.sec[0], yaz = function(odak){ RP.grafikKarti(K, grafikO(P, sec), P.sec.length > 1 ? '<div class="rp-segment" role="group" aria-label="Ölçü">' + P.sec.map(function(s){ return '<button type="button" data-olc="' + s.id + '" aria-pressed="' + (s === sec) + '">' + esc(s.kisa || s.ad) + '</button>'; }).join('') + '</div>' : ''); if(odak) $('[data-olc="' + sec.id + '"]', K).focus(); $$('[data-olc]', K).forEach(function(b){ b.addEventListener('click', function(){ sec = P.sec.filter(function(s){ return s.id === b.dataset.olc; })[0]; OLC[an] = sec.id; yaz(1); }); }); };
      yaz();
    } else {
      var sag = P.dokum ? '<div class="rp-segment" role="group" aria-label="Döküm">' + [['gun', 'Gün'], ['hafta', 'Hafta'], ['ay', 'Ay']].map(function(x){ return '<button type="button" data-dokum="' + x[0] + '" aria-pressed="' + (x[0] === DON) + '">' + x[1] + '</button>'; }).join('') + '</div>' : (P.bag ? '<a class="pc-link" href="' + esc(P.bag[0]) + '">' + esc(P.bag[1]) + '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' : '') + (P.ara ? '<label class="rp-ara"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="' + esc(P.ad) + ' içinde ara"></label>' : '');
      K.innerHTML = bas(P, sag) + azH(P);
      $$('[data-dokum]', K).forEach(function(b){ b.addEventListener('click', function(){ DON = b.dataset.dokum; ciz(S, X); $('[data-dokum="' + DON + '"]', S.p).focus(); }); });
      var ar = $('.rp-ara input', K); if(ar) ar.addEventListener('input', function(){ var q = kucuk(ar.value).trim(), n = 0; $$('tbody tr', K).forEach(function(r){ var g = kucuk(r.textContent).indexOf(q) > -1 && !(q && r.classList.contains('toplam')); r.hidden = !g; if(g) n++; }); var y = $('.rp-yok', K); if(y) y.remove(); if(!n) K.insertAdjacentHTML('beforeend', '<p class="fhint rp-ic rp-yok">Bu aramayla eşleşen satır yok.</p>'); });
      var sr = $$('tbody tr', K); if(sr.length > 34){ sr.slice(32).forEach(function(r){ r.hidden = true; }); K.insertAdjacentHTML('beforeend', '<div class="rp-devam"><button type="button" class="btn btn-ghost btn-sm">Kalan ' + (sr.length - 32) + ' satırı göster</button></div>'); $('.rp-devam button', K).addEventListener('click', function(){ sr.forEach(function(r){ r.hidden = false; }); this.parentNode.remove(); }); }
    }
  }

  /* ---------- sayfa ---------- */
  var f2 = function(g){ var d = new Date(g * 864e5); return { y:d.getUTCFullYear(), a:d.getUTCMonth(), g:d.getUTCDate(), h:0, m:0 }; };
  var filtre = $('.filter-bar', KOK), bosK = document.getElementById('istBos'), panel = $('.isi-paneller', KOK), son = null;
  function durum(){
    var S = secili(), a = D.a, b = Math.min(D.b, DUN), kip = RP.secDeger(KOK, 'karsi', 'onceki');
    var X = { S:S, L:S.L, a:a, b:b, kip:kip, kar: b < a ? null : H.karsi(a, b, kip), dilim:RP.gecenDilim(a, b, kip), oncekiAd: kip === 'yil' ? 'Geçen yıl' : 'Önceki dönem' };
    X.L = S.L.filter(function(s){ return gun(s.ilk) <= b; }); X.eksik = X.kar && X.L.length > 1 ? X.L.filter(function(s){ return gun(s.ilk) > X.kar[0]; }) : []; return X;
  }
  function aktif(){ return SEKME.filter(function(s){ return s.dug.classList.contains('is-on'); })[0] || SEKME[0]; }
  function yenile(){
    var X = durum(), S = X.S; son = X;
    $$('[data-isi-ad]').forEach(function(e){ e.textContent = S.M.ad; }); $$('[data-isi-sube-ad]').forEach(function(e){ e.textContent = S.ad ? ' · ' + S.ad : ''; });
    if(D.kip !== 'ozel'){ var t = $$('.kb-aralik .kb-tarih-sec', KOK), o = f2(D.a); if(t[0] && t[0].kbAyarla){ t[0].kbAyarla(o); t[1].kbAyarla(f2(Math.min(D.b, DUN))); } }
    var yayinsiz = !S.L.length; bosK.hidden = !yayinsiz; KOK.hidden = yayinsiz; $$('[data-isi-csv],[data-isi-yazdir]').forEach(function(x){ x.disabled = yayinsiz || !X.L.length; });
    if(yayinsiz) return;
    var N = $('[data-isi-not]', KOK), ilk = S.L.map(function(s){ return gun(s.ilk); }).sort(function(p, q){ return p - q; })[0], yeni = X.L.length && DUN - ilk < 30;
    N.hidden = !yeni; if(yeni) $('span', N).innerHTML = '<b>Sayfanız ' + RP.tarih(ilk) + ' tarihinde yayına girdi.</b> ' + sayi(DUN - ilk + 1) + ' günlük ölçüm var; kıyas için en az iki dönem gerekir.';
    SEKME.forEach(function(s){ s.eski = true; });
    if(!X.L.length){ var bug = X.b < X.a; SEKME.forEach(function(s){ s.L = null; s.p.innerHTML = '<section class="pnl-card">' + RP.bos(bug ? 'Bugünün sayımı henüz tamamlanmadı' : 'Bu dönemde ölçüm yok', bug ? 'Sayılar her gece toplanır; yarın burada görünür.' : 'Sayfanız ' + RP.tarih(ilk) + ' tarihinde yayına girdi. Daha yakın bir dönem seçin.') + '</section>'; s.eski = false; }); return; }
    goster();
  }
  function goster(){ var s = aktif(); if(s.eski && son && son.L.length){ ciz(s, son); s.eski = false; } }

  /* ---------- CSV ve yazdırma ---------- */
  function bolumCsv(L){
    var c = []; L.forEach(function(P){
      if(P.t === 'kpi'){ c.push(['Ölçü', 'Dönem', 'Karşılaştırma', 'Değişim']); P.L.forEach(function(k){ c.push([k.ad, ham(k), k.e == null ? '' : ham({ n:k.e, tip:k.tip }), k.d ? ham({ d:k.d }) : '']); }); c.push([]); }
      else if(P.t === 'grafik' && !P.tek){ c.push([P.ilkSutun].concat(P.sec.map(function(s){ return s.ad; }))); P.etiket.forEach(function(_, i){ c.push([P.uzun[i]].concat(P.sec.map(function(s){ return ham({ n:s.v[i], tip:s.tip }); }))); }); c.push([]); }
      else if(P.t === 'tablo' && !P.bos){ c.push([P.ad].concat(P.sutun.slice(1))); P.satir.forEach(function(r){ c.push([r.c || r.ad + (r.alt ? ' · ' + r.alt : '')].concat(r.h.map(ham))); }); if(P.toplam) c.push(['Toplam'].concat(P.toplam.map(ham))); c.push([]); }
      else if(P.t === 'madde'){ P.L.forEach(function(m){ c.push([P.ad, m[0] + ' ' + m[1]]); }); c.push([]); }
    }); return c;
  }
  function baslik(X){ return [['İşletme', X.S.M.ad], ['Şube', X.S.ad || '—'], ['Dönem', RP.aralik(X.a, X.b)], ['Karşılaştırma', X.kar ? RP.aralik(X.kar[0], X.kar[1]) : 'Yok'], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.']]; }
  function csvIndir(){ var s = aktif(), X = son; if(!X || !X.L.length || !s.L) return; RP.indir(RP.slug(X.S.M.ad + (X.S.ad ? '-' + X.S.ad : '') + '-' + s.dug.textContent.trim()) + '-' + RP.iso(X.a) + '_' + RP.iso(X.b) + '.csv', RP.csv([['İstatistikler · ' + s.dug.textContent.trim()]].concat(baslik(X), [[]], bolumCsv(s.L)))); }
  /* yazdırma: bütün sekmeler tek belgede; tarayıcının yazdırma penceresinden PDF olarak kaydedilir */
  function ciktiKur(){
    var X = son, K = $('.isi-cikti'); if(!K || !X || !X.L.length) return false;
    var h = '<header><h1>İstatistikler · ' + esc(X.S.M.ad) + '</h1><dl>' + baslik(X).slice(1, 4).map(function(x){ return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl><span class="rp-ornek">ÖRNEK VERİ</span></header>';
    SEKME.forEach(function(s){ h += '<section class="isi-bolum"><h2>' + esc(s.dug.textContent.trim()) + '</h2>' + T[s.id](X, true).map(function(P){
      if(P.t === 'kpi') return '<table class="isi-ct"><tbody>' + P.L.map(function(k){ return '<tr><th scope="row">' + esc(k.ad) + '</th><td>' + B0(k.n, k.tip) + '</td><td>' + esc(k.alt || '') + '</td></tr>'; }).join('') + '</tbody></table>';
      if(P.t === 'bos') return '<p>' + esc(P.ad) + '</p>'; if(P.t === 'bak' || (P.t === 'grafik' && P.tek)) return '';
      var g = '<div class="isi-parca' + (P.satir && P.satir.length > 14 ? ' uzun' : '') + '"><h3>' + esc(P.baslik || P.ad) + (P.ornek ? ' (örnek)' : '') + '</h3>';
      if(P.t === 'madde') return g + maddeH(P) + '</div>';
      if(P.t === 'grafik'){ var o = grafikO(P, P.sec[0]); return g + (o.seri.length > 1 ? '<div class="rp-lejant">' + o.seri.map(function(q){ return '<span class="' + (q.kesik ? 'kesik' : '') + '">' + esc(q.ad) + '</span>'; }).join('') + '</div>' : '') + RP.svg(Object.assign(o, { yuk:180 }), 680).svg + '</div>'; }
      return g + (P.bos ? '<p>Bu dönemde kayıt yok.</p>' : tabloH(P) + notH(P)) + '</div>'; }).join('') + '</section>'; });
    K.innerHTML = h; return true;
  }
  window.addEventListener('beforeprint', function(){ if(ciktiKur()) document.body.classList.add('isi-yazdir'); });
  window.addEventListener('afterprint', function(){ document.body.classList.remove('isi-yazdir'); });
  document.addEventListener('click', function(e){ var t = e.target.closest ? e.target : null; if(!t) return; if(t.closest('[data-isi-csv]')) csvIndir(); if(t.closest('[data-isi-yazdir]') && ciktiKur()){ document.body.classList.add('isi-yazdir'); window.print(); } });

  /* ---------- kurulum ---------- */
  D = RP.donem(KOK, yenile);
  KOK.addEventListener('click', function(e){ if(e.target.closest('.sa-form-tab[data-panel]')) setTimeout(goster, 0); });
  document.addEventListener('kb-secim', function(e){ var t = e.target.closest && e.target.closest('[data-rp-sec],[data-isi-sube],[data-mekan-sec]'); if(!t) return; if(t.matches('[data-mekan-sec]')){ var f = $('[data-isi-sube]'); if(f && f.dataset.deger && f.dataset.deger !== 'tumu'){ var y = $('button[data-deger="tumu"]', f); if(y) y.click(); } } setTimeout(yenile, 0); });
  var US = $('[data-dp-sube]'); if(US) new MutationObserver(yenile).observe(US, { attributes:true, attributeFilter:['data-deger'] });
  yenile(); window.dadaIstatistik = { veri:function(id, a, b){ return top(durum().L, id, gun(a), gun(b)); }, durum:durum, sekme:SEKME };
})();
