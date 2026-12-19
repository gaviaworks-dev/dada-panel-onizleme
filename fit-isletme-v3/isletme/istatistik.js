/* Sayfa İstatistikleri: şube ve dönem seçimine göre kartlar, grafik ve tablolar. Sayılar örnektir.
   Hafta sırası yeniden eskiye: 07–13 Aralık, 30 Kasım–06 Aralık, 23–29 Kasım, 16–22 Kasım. */
(function(){
  var S = {
    kadikoy: { gor: [612, 578, 541, 529], ziy: [448, 421, 398, 389], tik: [74, 69, 61, 58], den: [8, 7, 6, 6], uye: [5, 1, 0, 0], alan: [2, 1, 0, 0], once: 2017 },
    atasehir: { gor: [438, 402, 391, 377], ziy: [321, 296, 284, 271], tik: [52, 47, 45, 41], den: [5, 4, 4, 3], uye: [2, 1, 1, 0], alan: [1, 0, 1, 0], once: 1490 },
    maltepe: { gor: [287, 301, 264, 259], ziy: [206, 214, 190, 187], tik: [33, 35, 29, 27], den: [3, 4, 2, 2], uye: [1, 1, 0, 0], alan: [0, 1, 0, 0], once: 1098 },
    bahcelievler: { gor: [244, 229, 231, 208], ziy: [178, 167, 166, 151], tik: [27, 24, 26, 21], den: [3, 2, 2, 1], uye: [1, 0, 0, 1], alan: [0, 0, 0, 1], once: 861 }
  };
  var ALAN = ['gor', 'ziy', 'tik', 'den', 'uye', 'alan'], SERI = ['gor', 'ziy', 'tik', 'den', 'uye'], gun = 30;
  var M = document.getElementById('icerik'), B = document.querySelector('[data-dp-sube]'); if (!M || !B) return; /* üst çubuktaki şube seçici */
  function her(q, f, k){ [].forEach.call((k || M).querySelectorAll(q), f); }
  function say(n){ return n.toLocaleString('tr-TR'); }
  function topla(l){ return l.reduce(function(t, x){ return t + x; }, 0); }
  function yuzde(a, b){ var y = b ? a / b * 100 : 0; return '%' + (y && y < 10 ? (Math.round(y * 10) / 10).toLocaleString('tr-TR') : Math.round(y)); }
  /* toplamı ağırlıklara böler; parçaların toplamı her zaman toplama eşittir */
  function bol(T, w){
    var W = topla(w) || 1, h = w.map(function(x){ return T * x / W; }), r = h.map(Math.floor), k = T - topla(r);
    h.map(function(x, i){ return [x - r[i], i]; }).sort(function(a, b){ return b[0] - a[0] || a[1] - b[1]; }).slice(0, k).forEach(function(x){ r[x[1]]++; }); return r;
  }
  function veri(k){
    if (S[k]) return S[k]; if (k !== 'tumu') return null;
    var t = { once: 0 }; ALAN.forEach(function(a){ t[a] = [0, 0, 0, 0]; });
    Object.keys(S).forEach(function(s){ t.once += S[s].once; ALAN.forEach(function(a){ S[s][a].forEach(function(x, i){ t[a][i] += x; }); }); }); return t;
  }
  function yaz(ad, v){ her('[data-i="' + ad + '"]', function(e){ e.textContent = v; }); }
  function cubuk(id, l, sirala){
    var K = document.getElementById(id); if (sirala) l = l.slice().sort(function(a, b){ return b[1] - a[1]; });
    var enb = Math.max.apply(null, l.map(function(x){ return x[1]; })) || 1; K.textContent = '';
    l.forEach(function(x){ var d = document.createElement('div'), s = document.createElement('span'), i = document.createElement('i'), b = document.createElement('b'); d.className = 'dp-cubuk'; s.textContent = x[0]; i.style.setProperty('--oran', Math.round(x[1] / enb * 100) + '%'); b.textContent = x[2] || say(x[1]); d.appendChild(s); d.appendChild(i); d.appendChild(b); K.appendChild(d); });
  }
  function satirlar(id, ad){ return [].slice.call(document.querySelectorAll('#' + id + ' tr[data-satir]')).map(function(r){ return { r: r, h: r.querySelector('[data-h="' + ad + '"]') }; }); }
  function sutun(id, ad, T){ var l = satirlar(id, ad), n = bol(T, l.map(function(x){ return +(x.h.getAttribute('data-v') || 0); })); l.forEach(function(x, i){ if (x.h.hasAttribute('data-v')) x.h.textContent = say(n[i]); }); return l.map(function(x, i){ return [x.r, n[i]]; }); }
  function ciz(){
    var kod = B.getAttribute('data-deger'), v = veri(kod), yok = !v; if (yok) v = { gor: [0, 0, 0, 0], ziy: [0, 0, 0, 0], tik: [0, 0, 0, 0], den: [0, 0, 0, 0], uye: [0, 0, 0, 0], alan: [0, 0, 0, 0], once: 0 };
    var yedi = gun === 7, D = {}; ALAN.forEach(function(a){ D[a] = yedi ? v[a][0] : topla(v[a]); });
    var donem = yedi ? 'Son 7 gün' : 'Son 30 gün', once = yedi ? v.gor[1] : v.once, f = once ? Math.round((D.gor - once) / once * 100) : 0;
    document.getElementById('istBos').hidden = !yok; document.getElementById('istIc').hidden = yok;
    ALAN.forEach(function(a){ yaz(a, say(D[a])); }); yaz('donem', donem); yaz('fark', once ? (f < 0 ? '−' : '+') + '%' + Math.abs(f) + ' önceki döneme göre' : donem);
    yaz('tekrar', 'Kişi başı ' + (D.ziy ? (Math.round(D.gor / D.ziy * 10) / 10).toLocaleString('tr-TR') : 0) + ' görüntüleme'); yaz('tik-oran', 'Ziyaretçilere oranı ' + yuzde(D.tik, D.ziy)); yaz('den-oran', 'Ziyaretçilere oranı ' + yuzde(D.den, D.ziy)); yaz('uye-oran', say(D.alan) + ' kişi üye oldu'); yaz('alan-oran', 'Üyelik talebine oranı ' + yuzde(D.alan, D.uye));
    her('#haftaListe tr[data-satir]', function(r, i){ r.setAttribute('data-seyir', SERI.map(function(a){ return say(v[a][i]); }).join('|')); SERI.forEach(function(a){ var h = r.querySelector('[data-h="' + a + '"]'); if (h) h.textContent = say(v[a][i]); }); });
    var sr = M.querySelector('[data-seri].is-on'); if (sr) sr.click();
    var t = bol(D.tik, [88, 71, 64, 39]); cubuk('istTik', [['Ara', t[0]], ['WhatsApp', t[1]], ['Yol tarifi', t[2]], ['Web sitesi', t[3]]]);
    var kw = [38, 24, 17, 13, 8], kn = bol(D.gor, kw); cubuk('istKaynak', ['Spor salonları listesi', 'Salon Bul', 'Harita', 'Arama', 'Kampanya'].map(function(a, i){ return [a, kn[i], say(kn[i]) + ' · %' + kw[i]]; }));
    cubuk('istBolum', [['Üyelik paketleri', 46], ['Görseller', 41], ['Ders programı', 37], ['Çalışma saatleri', 29], ['Yorumlar', 24]].map(function(x){ var n = Math.round(D.ziy * x[1] / 100); return [x[0], n, say(n) + ' · %' + x[1]]; }));
    /* dersler → eğitmenler ve günler aynı sayılardan toplanır */
    sutun('dersListe', 'gor', Math.round(774 * D.gor / 2260)); var G = {}, E = {}, N = {};
    sutun('dersListe', 'den', D.den).forEach(function(x){ var g = x[0].getAttribute('data-gun'), e = x[0].getAttribute('data-egitmen'); G[g] = (G[g] || 0) + x[1]; E[e] = (E[e] || 0) + x[1]; var n = x[0].getAttribute('data-baslik'); N[n] = (N[n] || 0) + x[1]; });
    cubuk('istDers', Object.keys(N).map(function(n){ return [n, N[n]]; }).sort(function(a, b){ return b[1] - a[1]; }).slice(0, 7));
    satirlar('ekipListe', 'den').forEach(function(x){ x.h.textContent = say(E[x.r.getAttribute('data-satir')] || 0); });
    cubuk('istGun', [['Pazartesi', 'pazartesi'], ['Salı', 'sali'], ['Çarşamba', 'carsamba'], ['Perşembe', 'persembe'], ['Cuma', 'cuma'], ['Cumartesi', 'cumartesi'], ['Pazar', 'pazar']].map(function(x){ return [x[0], G[x[1]] || 0]; }), true);
    sutun('paketListe', 'gor', Math.round(1271 * D.gor / 2260)); sutun('paketListe', 'uye', D.uye); sutun('paketListe', 'alan', D.alan);
  }
  her('[data-ist-donem]', function(K){ K.addEventListener('click', function(e){ var b = e.target.closest('[data-gun]'); if (!b) return; gun = +b.getAttribute('data-gun'); her('[data-gun]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }, K); ciz(); }); });
  new MutationObserver(ciz).observe(B, { attributes: true, attributeFilter: ['data-deger'] });
  ciz();
})();
