/* =====================================================================
   DADAFIT · ANTRENMAN KAYDI  (Revizyon 36)
   Dört sayfa aynı kaydı okur ve yazar:
     egzersiz-detay-v1      → hareket sayfasındaki set takibi
     antrenman-ekrani-v1    → "Başla" ile açılan antrenman ekranı
     antrenman-ozeti-v1     → biten antrenmanın özeti (?kayit=<kimlik>)
     fit-antrenmanlarim     → biten antrenmanların listesi; silme ve geri alma buradan (V3 · 116)

   SUNUCU YOK. Kayıt yalnız bu tarayıcıdadır (localStorage 'dm_fit_seans_v1').
   Canlıdaki karşılığı: PUT/DELETE /plan/seans/{…}/taslak · POST …/tamamla.

   KURALLAR
     · Süre, sayfanın saniye saymasından değil saatten okunur: sekme arkada
       kalsa, telefon kilitlense de doğru kalır.
     · Hacim = Σ (tekrar × kg), YALNIZ bitti işaretli setlerden. Ağırlıksız ve
       süreli hareket hacme girmez; tekrar / saniye olarak ayrı sayılır.
     · Kalori hesaplanmaz (kaynağı olan bir formül yok): null = bilinmiyor.
     · En çok 500 kayıt saklanır. Yer dolunca en eskisi çıkar, kaç kaydın çıktığı 'dusen' alanında
       tutulur ve Antrenmanlarım sayfasında yazar. Tarayıcının yeri dolarsa yeni kayıt yazılmaz, sayfa bunu söyler.
     · Dinlenme sırası: planın kendi süresi → kullanıcının son seçimi → 60 sn.
   ===================================================================== */
(function (kok) {
  'use strict';
  var ANAHTAR = 'dm_fit_seans_v1', EN_COK = 500, VARSAYILAN_DINLENME = 60;
  var KGLI = { 'goblet-squat': 1, 'dambil-kurek': 1, 'dambil-gogus-press': 1, 'dambil-omuz-press': 1, 'dambil-romanya': 1, 'dambil-biceps': 1, 'kettlebell-swing': 1 };
  var SURELI = { 'plank': 1, 'yan-plank': 1 };
  /* katalogdaki "çalıştırdığı bölge" yazısı → kas haritasındaki bölgeler */
  var BOLGE = {
    'Bacak': ['quadriceps', 'gluteus-maximus'], 'Kalça': ['gluteus-maximus', 'hamstring'], 'Arka bacak': ['hamstring', 'gluteus-maximus'],
    'Kalça · arka zincir': ['gluteus-maximus', 'hamstring', 'erector-spinae'], 'Göğüs': ['gogus'], 'Arka kol': ['triceps'], 'Ön kol': ['biceps'],
    'Sırt': ['latissimus', 'romboid'], 'Omuz': ['deltoid-on', 'deltoid-yan'], 'Karın': ['karin-duz'], 'Karın yanı': ['karin-yan'],
    'Karın · kondisyon': ['karin-duz'], 'Tüm vücut': ['quadriceps', 'gogus', 'karin-duz']
  };
  var KAS_AD = { 'quadriceps': 'Ön bacak', 'gluteus-maximus': 'Kalça', 'hamstring': 'Arka bacak', 'erector-spinae': 'Bel', 'gogus': 'Göğüs', 'triceps': 'Arka kol', 'biceps': 'Ön kol', 'latissimus': 'Sırt', 'romboid': 'Sırt ortası', 'deltoid-on': 'Ön omuz', 'deltoid-yan': 'Yan omuz', 'karin-duz': 'Karın', 'karin-yan': 'Karın yanı' };

  function oku() {
    var d; try { d = JSON.parse(kok.localStorage.getItem(ANAHTAR) || '{}') || {}; } catch (e) { d = {}; }
    return { acik: d.acik || null, taslak: d.taslak || {}, kayit: Array.isArray(d.kayit) ? d.kayit : [], dinlenme: d.dinlenme || null, dusen: +d.dusen || 0 };
  }
  function yaz(d) { try { kok.localStorage.setItem(ANAHTAR, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function kimlik() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function tam(x) { var n = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(n) || n < 0 ? 0 : n; }

  /* kronometre: {biriken: ms, bas: başladığı an | null} */
  var SAAT = {
    yeni: function () { return { biriken: 0, bas: null }; },
    calisiyor: function (k) { return !!(k && k.bas); },
    basla: function (k) { if (!k.bas) k.bas = Date.now(); return k; },
    dur: function (k) { if (k.bas) { k.biriken += Date.now() - k.bas; k.bas = null; } return k; },
    sn: function (k) { return k ? Math.max(0, Math.floor((k.biriken + (k.bas ? Date.now() - k.bas : 0)) / 1000)) : 0; },
    metin: function (s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60; return (h ? h + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  };

  function olcum(slug, deger) {
    if (/\b(sn|dk)\b/.test(String(deger || '')) || SURELI[slug]) return 'sure';
    return KGLI[slug] ? 'kg' : 'tekrar';
  }
  /* "30 sn" → 30 · "5 dk" → 300 · "8–10" → 10 (üst sınır) · 12 → 12 */
  function hedefSayi(deger) {
    var t = String(deger == null ? '' : deger), m = t.match(/\d+/g); if (!m) return 0;
    var n = +m[m.length - 1]; return /dk/.test(t) ? n * 60 : n;
  }
  function biten(h) { return (h.setler || []).filter(function (s) { return s.bitti; }); }

  function ozet(k) {
    var o = { sn: k.sn || 0, hareket: 0, set: 0, planSet: 0, tekrar: 0, saniye: 0, hacim: 0, zorluk: null }, z = [];
    (k.hareketler || []).forEach(function (h) {
      var b = biten(h); if (b.length) o.hareket++; o.set += b.length; o.planSet += (h.setler || []).length;
      b.forEach(function (s) { var v = tam(s.v); if (h.olcum === 'sure') o.saniye += v; else { o.tekrar += v; o.hacim += v * tam(s.kg); } if (+s.z) z.push(+s.z); });
    });
    if (z.length) o.zorluk = Math.round(z.reduce(function (a, b) { return a + b; }, 0) / z.length * 10) / 10;
    return o;
  }
  function enIyi(h) {   /* ağırlıkta en ağır set, yoksa en çok tekrar / en uzun süre */
    return biten(h).reduce(function (a, s) { var k = tam(s.kg), v = tam(s.v); return !v ? a : !a || k > a.kg || (k === a.kg && v > a.v) ? { kg: k, v: v } : a; }, null);
  }
  function setMetni(h, s) { return h.olcum === 'sure' ? tam(s.v) + ' sn' : (tam(s.kg) ? tam(s.kg).toLocaleString('tr-TR') + ' kg × ' : '') + tam(s.v) + (tam(s.kg) ? '' : ' tekrar'); }

  /* V3 · 116 · kabuğun geçmişinde (dm_fit.gecmis) bu kaydın satırı: tarihi birebir aynıdır; kendi planının günü kapanırken birkaç milisaniye sonra yazılır */
  function gecmisYeri(k, g) {
    var i, t = Date.parse(k.bitis); for (i = 0; i < g.length; i++) if (g[i].tarihISO === k.bitis) return i;
    if ((k.kaynak || {}).tur === 'plan') { var o = ozet(k); for (i = 0; i < g.length; i++) if (g[i].metrik && g[i].metrik.set === o.set && Math.abs(Date.parse(g[i].tarihISO) - t) < 5000) return i; }
    return -1;
  }
  function bugunEkle(s, x, yon) {   /* bugünün toplamı da silinen ya da geri gelen kayıtla birlikte değişir */
    if (!x || !s.bugun || new Date(x.tarihISO).toDateString() !== new Date().toDateString()) return;
    s.bugun.dk = Math.max(0, (s.bugun.dk || 0) + yon * (+x.dk || 0)); s.bugun.kcal = Math.max(0, (s.bugun.kcal || 0) + yon * (+x.kcal || 0));
  }

  var planOlcum = null;
  var API = {
    SAAT: SAAT, EN_COK: EN_COK, oku: oku, olcum: olcum, hedefSayi: hedefSayi, ozet: ozet, enIyi: enIyi, setMetni: setMetni, kasAd: KAS_AD, sayi: tam,

    dinlenme: function (slug) {
      var d = oku(), p = kok.FIT_PLAN && kok.FIT_PLAN.aktif && kok.FIT_PLAN.aktif(), r = null;
      ((p && p.gunler) || []).some(function (g) { return (g.hareketler || []).some(function (h) { if (h.slug === slug && +h.dinlenme) { r = +h.dinlenme; return true; } }); });
      return r ? { sn: r, kaynak: 'plan' } : d.dinlenme ? { sn: d.dinlenme, kaynak: 'tercih' } : { sn: VARSAYILAN_DINLENME, kaynak: 'varsayilan' };
    },
    dinlenmeSec: function (sn) { var d = oku(); d.dinlenme = sn; yaz(d); },

    /* --- hareket sayfasındaki set takibinin taslağı --- */
    taslak: function (slug) { var t = oku().taslak[slug]; return t && Date.now() - t.an < 12 * 36e5 ? t : null; },
    taslakYaz: function (slug, t) { var d = oku(); t.an = Date.now(); d.taslak[slug] = t; return yaz(d); },
    taslakSil: function (slug) { var d = oku(); delete d.taslak[slug]; yaz(d); },

    /* --- süren antrenman --- */
    acik: function () { return oku().acik; },
    acikYaz: function (s) { var d = oku(); d.acik = s; return yaz(d); },
    acikSil: function () { var d = oku(); d.acik = null; yaz(d); },
    yeni: function (ad, kaynak, hareketler) { return { id: kimlik(), ad: ad, kaynak: kaynak || {}, bas: new Date().toISOString(), saat: SAAT.yeni(), i: 0, mola: null, hareketler: hareketler }; },

    /* --- biten kayıtlar --- */
    kayitlar: function () { return oku().kayit; },
    getir: function (id) { return oku().kayit.filter(function (k) { return k.id === id; })[0] || null; },
    son: function () { return oku().kayit[0] || null; },
    onceki: function (slug, k) {   /* bu hareketin verilen kayıttan önceki son kaydı */
      var l = oku().kayit, r = null;
      l.some(function (x) { if (k && (x.id === k.id || x.bitis >= k.bitis)) return false; var h = x.hareketler.filter(function (y) { return y.slug === slug && biten(y).length; })[0]; if (h) { r = { kayit: x, hareket: h }; return true; } });
      return r;
    },
    /* rekor yalnız bu tarayıcıdaki DAHA ÖNCEKİ kayıtla kıyasta çıkar; ilk kayıt rekor sayılmaz */
    rekorlar: function (k) {
      var l = oku().kayit.filter(function (x) { return x.id !== k.id && x.bitis < k.bitis; }), r = [];
      k.hareketler.forEach(function (h) {
        var b = enIyi(h); if (!b) return; var e = null;
        l.forEach(function (x) { x.hareketler.forEach(function (y) { if (y.slug !== h.slug || y.olcum !== h.olcum) return; var z = enIyi(y); if (z && (!e || z.kg > e.kg || (z.kg === e.kg && z.v > e.v))) e = z; }); });
        if (e && (b.kg > e.kg || (b.kg === e.kg && b.v > e.v))) r.push({ h: h, yeni: b, eski: e });
      });
      return r;
    },
    kaslar: function (k) {   /* [{kas, set, y: 1–3}] — biten set sayısına göre */
      var E = (kok.FIT_PROGRAMLAR && kok.FIT_PROGRAMLAR.EGZ) || {}, t = {};
      k.hareketler.forEach(function (h) { var n = biten(h).length; if (!n) return; (BOLGE[h.kas] || BOLGE[(E[h.slug] || [])[1]] || []).forEach(function (a) { t[a] = (t[a] || 0) + n; }); });
      return Object.keys(t).map(function (a) { return { kas: a, ad: KAS_AD[a] || a, set: t[a], y: t[a] >= 6 ? 3 : t[a] >= 3 ? 2 : 1 }; }).sort(function (a, b) { return b.set - a.set; });
    },

    /* Set kaydı olmayan ama üyenin "yaptım" dediği program ve plan günleri (program sayfası, Programlarım'daki plan günü) */
    isaretli: function () {
      var S = kok.FIT_SHELL && kok.FIT_SHELL.state, g = S ? S.read().gecmis || [] : [], dolu = {};
      oku().kayit.forEach(function (k) { var i = gecmisYeri(k, g); if (i > -1) dolu[i] = 1; });
      return g.filter(function (x, i) { return !dolu[i] && !x.ornek && x.kaynak === 'beyan' && !x.slug && !x.metrik && x.tarihISO; });
    },
    /* Siler: {id} set kaydı, {tarihISO, ad} yalnız işaretli gün. Program günü tamamlanmış kalır. Dönen paket geriAl'a verilir. */
    sil: function (x) {
      var d = oku(), p = { kayit: null, gecmis: null, son: 0, gson: 0 }, S = kok.FIT_SHELL && kok.FIT_SHELL.state, s = S && S.read(), g = s && s.gecmis || [], y = -1;
      if (x.id) { d.kayit = d.kayit.filter(function (k, i, l) { if (k.id !== x.id) return true; p.kayit = k; p.son = l.length - 1 - i; return false; }); if (!p.kayit) return null; y = gecmisYeri(p.kayit, g); if (!yaz(d)) return null; }
      else g.some(function (z, i) { if (z.tarihISO === x.tarihISO && z.ad === x.ad) { y = i; return true; } });
      if (y > -1) { p.gson = g.length - 1 - y; p.gecmis = g.splice(y, 1)[0]; bugunEkle(s, p.gecmis, -1); S.write(s); }
      return p.kayit || p.gecmis ? p : null;
    },
    geriAl: function (p) {   /* eski yerine koyar; yer sondan sayılır, araya giren yeni kayıtlar başa eklenmiştir */
      var d = oku(), S = kok.FIT_SHELL && kok.FIT_SHELL.state, s;
      if (p.kayit && !d.kayit.some(function (k) { return k.id === p.kayit.id; })) { d.kayit.splice(Math.max(0, d.kayit.length - p.son), 0, p.kayit); if (!yaz(d)) return false; }
      if (p.gecmis && S) { s = S.read(); s.gecmis.splice(Math.max(0, s.gecmis.length - p.gson), 0, p.gecmis); bugunEkle(s, p.gecmis, 1); S.write(s); }
      return true;
    },

    /* BİTİR: tek kayıt yazar, sonra kabuğun geçmişine aynı sayıları işler. Biten set yoksa kayıt açılmaz (null). */
    bitir: function (s) {
      var k = { id: s.id || kimlik(), ad: s.ad, kaynak: s.kaynak || {}, bas: s.bas, bitis: new Date().toISOString(), sn: s.sn != null ? s.sn : SAAT.sn(s.saat), hareketler: s.hareketler, not: s.not || '' };
      var o = ozet(k); if (!o.set) return null;
      var d = oku(); if (d.kayit.some(function (x) { return x.id === k.id; })) return k;
      d.kayit.unshift(k); if (d.kayit.length > EN_COK) { d.dusen += d.kayit.length - EN_COK; d.kayit = d.kayit.slice(0, EN_COK); } if (d.acik && d.acik.id === k.id) d.acik = null;
      if (!yaz(d)) return null;
      var S = kok.FIT_SHELL && kok.FIT_SHELL.state, P = kok.FIT_PLAN, K = k.kaynak, islendi = false;
      var dk = Math.round(k.sn / 60) || null, metrik = { tekrar: o.tekrar, set: o.set, kg: o.hacim }; if (dk) metrik.dk = dk;
      if (K.tur === 'plan' && P && P.getir && P.getir(K.plan)) {
        planOlcum = { plan: K.plan, gun: K.gun, dk: dk, metrik: metrik, alindi: false };
        k.hareketler.forEach(function (h) {
          if (h.planNo == null) return; var b = biten(h), e = enIyi(h), q = { yapildi: true, seviye: !b.length ? 'atlandi' : b.length < h.setler.length ? 'yarim' : 'tam' };
          if (e) { if (e.kg) q.agirlik = e.kg; if (h.olcum !== 'sure') q.tekrarYapilan = e.v; } var z = b.filter(function (x) { return +x.z; }).pop(); if (z) q.efor = +z.z;
          P.isaretle(K.plan, K.gun, h.planNo, q);
        });
        islendi = planOlcum.alindi; planOlcum = null;
      }
      var G = kok.FIT_GUNUM, r = S && G ? G.isle(k) : null;
      if (S && !islendi) {
        /* V3 · 110: hangi program günü bitti, fit-gunum.js söyler (aynı gün iki kez sayılmaz; tek tek biten hareketler de günü tamamlar) */
        var pr = S.read().program;
        S.antrenmanTamamla({ ad: k.ad, slug: k.hareketler.length === 1 ? k.hareketler[0].slug : null, metrik: metrik, tarihISO: k.bitis, dk: dk, kcal: null, kaynak: s.beyan ? 'beyan' : 'olculdu',
          programa: G ? !!(r && r.tamam) : !!(K.tur === 'program' && pr && pr.slug === K.program && pr.durum === 'devam') });
        if (r) { k.program = G.muhurle(r); d = oku(); d.kayit.forEach(function (x) { if (x.id === k.id) x.program = k.program; }); yaz(d); }
      }
      return k;
    },
    /* Plan günü kapanınca kabuk geçmişe kayıt düşürür; süre ve hacim buradan alınır, ikinci kayıt açılmaz. */
    planOlcumu: function (id, gun) { if (!planOlcum || planOlcum.plan !== id || String(planOlcum.gun) !== String(gun)) return null; planOlcum.alindi = true; return planOlcum; }
  };
  kok.FIT_ANTRENMAN = API;
})(window);
