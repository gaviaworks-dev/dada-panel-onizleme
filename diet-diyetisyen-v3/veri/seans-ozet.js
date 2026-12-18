/* Seans ve kazanç özeti, tek hesap (antrenör ve diyetisyen paneli aynı dosyayı kullanır).
   Bu ay: seans listesinden (veri/takvim.js ve seans sayfalarında kaydedilen değişiklikler). Kapanmış aylar: veri/donem.js içindeki kendi toplamı.
   Seans = tamamlanan. Katılım = tamamlanan / (tamamlanan + gelmedi + iptal). Kazanç = tamamlanan seans × paketin seans ücreti, hizmet payı düşülür.
   Önce veri/takvim.js, veri/donem.js; sonra bu dosya; İstatistikler'de istatistik-donem.js'ten önce bağlanır.
   [data-so="adet|brut|pay|net|katilim"] tek değer · [data-so-aylar] aylık net çubukları · [data-so-satir] hakediş listesinde bu ayın satırı */

/* Talep kabul oranı, tek hesap (Yeni Talepler ve İstatistikler aynı işlevi okur).
   Sonuçlanan: veri/donem.js "talep" listesi + bu oturumda verilen kararlar (dp_talepler; karar günü = panelin bugünü).
   kbTalepOzet(dönem): '30' bu ay, '90' son 3 ay, '12' hepsi → { sonuc, kabul, oran, yazi } */
(function(){
  'use strict';
  var D = window.KB_DONEM; if (!D || !D.talep) return;
  function ek(n){ return '’' + (n % 10 ? ['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'][n % 10] : n === 0 ? 'ı' : ['', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'][Math.floor(n / 10) % 10] || 'ü'); }
  window.kbTalepOzet = function(k){
    var T = {}, S = {}, p = D.ay.split('-'), geri = { 30: 0, 90: 2 }[k], ilk = geri == null ? '' : new Date(Date.UTC(+p[0], +p[1] - 1 - geri, 1)).toISOString().slice(0, 10);
    D.talep.forEach(function(t){ T[t.id] = t; }); try { S = JSON.parse(sessionStorage.getItem('dp_talepler') || '{}') || {}; } catch (e) {}
    Object.keys(S).forEach(function(i){ if (S[i] && S[i].gecmis) T[i] = { sonuc: S[i].sonuc, tarih: D.bugun }; });
    var L = Object.keys(T).map(function(i){ return T[i]; }).filter(function(t){ return t.tarih >= ilk; }), n = L.length, m = L.filter(function(t){ return t.sonuc === 'kabul'; }).length;
    return { sonuc: n, kabul: m, oran: n ? '%' + Math.round(100 * m / n) : 'Veri yok', yazi: n ? 'Sonuçlanan ' + n + ' talebin ' + m + ek(m) : 'Sonuçlanan talep yok' };
  };
})();

(function(){
  'use strict';
  var D = window.KB_DONEM, T = window.KB_TAKVIM; if (!D || !T) return;
  var GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  function kurus(n){ return Math.round(n * 100) / 100; }
  function tl(n, tam){ n = tam ? Math.round(n) : kurus(n); return n.toLocaleString('tr-TR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' ₺'; }
  function yuzde(a, b){ return b ? '%' + Math.round(100 * a / b) : 'Veri yok'; }
  function dk(s){ var p = String(s).split(/[.:]/); return +p[0] * 60 + +p[1]; }
  function kayitli(){ try { return JSON.parse(localStorage.getItem('kb_takvim:' + ((location.pathname.match(/\/([\w-]+-v\d+)\//) || [])[1] || 'panel')) || '{}') || {}; } catch (e) { return {}; } }
  function seanslar(){
    if (window.kbTakvim && window.kbTakvim.seanslar) return window.kbTakvim.seanslar();
    var S = kayitli().seans || {}, v = {}, L = T.seanslar.map(function(s){ v[s.id] = 1; return Object.assign({}, s, S[s.id]); });
    Object.keys(S).forEach(function(i){ if (!v[i]) L.push(S[i]); }); return L;
  }
  function topla(L, k){ return L.reduce(function(n, x){ return n + x[k]; }, 0); }

  function hesapla(){
    var L = seanslar(), B = L.filter(function(s){ return String(s.tarih).slice(0, 7) === D.ay; }), K = {};
    function say(d, M){ return (M || B).filter(function(s){ return String(s.durum).indexOf(d) === 0; }).length; }
    var tam = B.filter(function(s){ return s.durum === 'tamamlandi'; }), brut = kurus(tam.reduce(function(n, s){ return n + (D.ucret[s.danisan] || 0); }, 0)), pay = kurus(brut * D.pay / 100);
    B.forEach(function(s){ var i = s.danisan, t = s.durum === 'tamamlandi'; if (!t && !/^(gelmedi|iptal)/.test(s.durum)) return; K[i] = K[i] || [0, 0]; K[i][1]++; if (t) K[i][0]++; });
    return { adet: tam.length, gelmedi: say('gelmedi'), iptal: say('iptal'), online: tam.filter(function(s){ return s.tur === 'online'; }).length, brut: brut, pay: pay, net: kurus(brut - pay), kisi: K,
      planli: say('planlandi', L), onay: say('onay', L), sonuc: say('sonuc', L), doluluk: doluluk(B) };
  }
  /* ayın başından bugüne: seans alınan saat / açık saat */
  function doluluk(B){
    var h = kayitli().hafta || T.hafta, A = { online: 0, yuz: 0 }, S = { online: 0, yuz: 0 }, g = GUN.map(function(){ return [0, 0]; }), p = D.ay.split('-'), son = +D.bugun.slice(8);
    for (var n = 1; n <= son; n++) {
      var t = D.ay + '-' + ('0' + n).slice(-2), w = (new Date(+p[0], +p[1] - 1, n).getDay() + 6) % 7; if ((T.kapali || []).some(function(x){ return t >= x[0] && t <= x[1]; })) continue;
      h.gunler[w].acik.forEach(function(x){ var m = dk(x[1]) - dk(x[0]); g[w][1] += m; if (x[2] !== 'yuz') A.online += m; if (x[2] !== 'online') A.yuz += m; });
    }
    B.forEach(function(s){ if (s.tarih > D.bugun || /^(iptal|ertelendi|reddedildi)/.test(s.durum)) return; var q = s.tarih.split('-'), m = dk(s.bit) - dk(s.bas), w = (new Date(+q[0], +q[1] - 1, +q[2]).getDay() + 6) % 7; S[s.tur === 'online' ? 'online' : 'yuz'] += m; g[w][0] += m; });
    return { metin: yuzde(S.online, A.online) + ' · ' + yuzde(S.yuz, A.yuz), gun: g.map(function(x, i){ var o = x[1] ? Math.min(100, Math.round(100 * x[0] / x[1])) : 0; return [GUN[i], o, x[1] ? '%' + o : 'Kapalı']; }) };
  }
  function cubuk(L, yaz){ var e = Math.max.apply(null, L.map(function(x){ return x[1]; }).concat(1)); return L.map(function(x){ return [x[0], Math.round(100 * x[1] / e), yaz ? yaz(x[1]) : String(x[1])]; }); }

  function rapor(o){
    var x = document.querySelector('script[data-donem-veri]'), V; if (!x) return; V = JSON.parse(x.textContent);
    var bu = { ad: D.ad, adet: o.adet, net: o.net }, AD = D.birim, ANA = V['30'].tablo[D.tablo];
    [['30', 1], ['90', 2], ['12', D.kapanan.length]].forEach(function(z){
      var v = V[z[0]], K = z[0] === '30' ? [] : D.kapanan.slice(-z[1]), e = D.ek[z[0]] || { online: 0, gelmedi: 0, iptal: 0 }, ay = D.kapanan.slice(-z[1]).concat([bu]);
      var n = topla(K, 'adet') + o.adet, gel = e.gelmedi + o.gelmedi, ip = e.iptal + o.iptal, on = e.online + o.online, net = topla(K, 'net') + o.net, top = n + gel + ip, once = D.kapanan.slice(-z[1] - 3, -z[1]), son = D.kapanan[D.kapanan.length - 1], d = v.d;
      d[AD] = String(n); d[AD + '-alt'] = z[0] === '30' ? son.ad + ' ' + son.adet : z[0] === '90' ? 'Önceki 3 ay ' + topla(once, 'adet') : D.kapanan[0].ad + ' – ' + D.ad;
      d.katilim = yuzde(n, top); d['katilim-alt'] = gel + ' gelmedi, ' + ip + ' iptal';
      d.online = yuzde(on, n); d['online-alt'] = n ? 'Yüz yüze %' + (100 - Math.round(100 * on / n)) : 'Tamamlanan yok';
      d.doluluk = z[0] === '30' ? o.doluluk.metin : 'Veri yok';
      d.tamamlandi = String(n); d.gelmedi = String(gel); d.iptal = String(ip); d['gelmedi-oran'] = yuzde(gel, top); d['iptal-oran'] = yuzde(ip, top); d.planlandi = String(o.planli); d.onay = String(o.onay); d.sonuc = String(o.sonuc);
      if (window.kbTalepOzet) { var tp = window.kbTalepOzet(z[0]); d.talep = tp.oran; d['talep-alt'] = tp.yazi; }
      d.net = tl(net); d['net-alt'] = z[0] === '30' ? son.ad + ' ' + tl(son.net) : z[0] === '90' ? 'Önceki 3 ay ' + tl(topla(once, 'net')) : D.kapanan[0].ad + ' – ' + D.ad;
      d.basi = n ? tl(net / n, 1) : 'Veri yok'; d['basi-alt'] = n + ' ' + AD;
      v.grafik['ay-' + AD] = cubuk(ay.map(function(a){ return [a.ad, a.adet]; })); v.grafik['ay-net'] = cubuk(ay.map(function(a){ return [a.ad, a.net]; }), tl);
      v.grafik.gun = z[0] === '30' ? o.doluluk.gun : []; if (v.grafik.bicim) v.grafik.bicim = [['Online', n ? Math.round(100 * on / n) : 0, String(on)], ['Yüz yüze', n ? Math.round(100 * (n - on) / n) : 0, String(n - on)]];
      Object.keys(ANA).forEach(function(i){ var k = o.kisi[i], t = v.tablo[D.tablo][i]; if (t) t['Bu ay katılım'] = k ? k[0] + ' / ' + k[1] : '—'; });
    });
    x.textContent = JSON.stringify(V); if (window.kbDonemYenile) window.kbDonemYenile();
  }
  function satirYaz(r, o){
    var L = r.closest('table'), m = { brüt: tl(o.brut), 'hizmet payı': tl(o.pay), net: tl(o.net) }; m[D.birim] = String(o.adet);
    her('thead th', function(h, i){ var d = m[h.textContent.trim().toLocaleLowerCase('tr')], c = r.cells[i] && r.cells[i].querySelector('.kb-kisa'); if (d && c && c.textContent !== d) c.textContent = d; }, L);
    r.setAttribute('data-ara', Array.prototype.map.call(r.querySelectorAll('.rcp-name,.kb-kisa,.pstat,.kb-tarih'), function(x){ return x.textContent.trim(); }).join(' '));
  }
  function yaz(){
    var o = hesapla(), m = { adet: String(o.adet), brut: tl(o.brut), pay: tl(o.pay), net: tl(o.net), katilim: yuzde(o.adet, o.adet + o.gelmedi + o.iptal) };
    her('[data-so]', function(x){ x.textContent = m[x.getAttribute('data-so')]; });
    her('[data-so-satir]', function(r){ satirYaz(r, o); });
    her('[data-so-aylar]', function(G){
      G.textContent = ''; cubuk(D.kapanan.concat([{ ad: D.ad, net: o.net }]).map(function(a){ return [a.ad, a.net]; }), tl).forEach(function(s){
        var r = document.createElement('div'), a = document.createElement('span'), c = document.createElement('i'), b = document.createElement('b'); r.className = 'dp-cubuk'; a.textContent = s[0]; c.style.setProperty('--oran', s[1] + '%'); b.textContent = s[2]; r.appendChild(a); r.appendChild(c); r.appendChild(b); G.appendChild(r); });
    });
    rapor(o);
  }
  yaz();
  window.addEventListener('storage', function(e){ if (!e.key || e.key.indexOf('kb_takvim:') === 0) yaz(); });
  window.addEventListener('pageshow', function(e){ if (e.persisted) yaz(); });
})();
