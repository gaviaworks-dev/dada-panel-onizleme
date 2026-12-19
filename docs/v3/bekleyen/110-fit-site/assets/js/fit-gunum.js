/* DADAFIT · PROGRAM GÜNÜM (V3 · 110)
   Süren programın hangi gününün bittiğini, sıradaki günü, o güne ve bugüne sonradan eklenen hareketleri tek yerden verir.
   Okuyanlar: hareket sayfası (Bugünkü antrenmana ekle / Programa ekle / Antrenmanı bitir), antrenman ekranı, özet, Programlarım, İlerlemem.
   Kayıt yalnız bu tarayıcıda; yazılım aşamasında sunucudaki program günü kaydından gelir.
     dm_fit.program.yapilan  → ["1-1","1-3"…]  biten günler (hafta-gün)
     dm_fit.program.kismi    → {gun:"1-5", hareketler:[slug…]}  gün bitmeden tek tek biten hareketler
     dm_fit.program.atlanan  → [{g:"1-5", no:3}…]  "Atla" denen günler ve takvimdeki seans numarası; sıra sonraki güne geçer, yüzde artmaz, hepsi bitince sona kalan bunlardır
     dm_fit_ek_v1            → {gunler:{"YYYY-AA-GG":[hareket]}, program:{"<slug>":{"1-5":[hareket]}}}
     hareket = {slug, ad, kas, set, deger, dinlenme, bitti}
   Yükleme sırası: fit-shell → fit-program-veri → fit-antrenor-program → bu dosya → fit-antrenman. */
(function (kok) {
  'use strict';
  var ANAHTAR = 'dm_fit_ek_v1', SAKLA_GUN = 30;
  function S() { return kok.FIT_SHELL && kok.FIT_SHELL.state; }
  function oku() { var d; try { d = JSON.parse(kok.localStorage.getItem(ANAHTAR) || '{}') || {}; } catch (e) { d = {}; } return { gunler: d.gunler || {}, program: d.program || {} }; }
  function yaz(d) {
    var l = Object.keys(d.gunler).sort(); while (l.length > SAKLA_GUN) delete d.gunler[l.shift()];
    try { kok.localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) { return false; }
    kok.dispatchEvent(new CustomEvent('fit-gunum-degisti')); return true;
  }
  function bugunAd() { var d = new Date(); function iki(n) { return (n < 10 ? '0' : '') + n; } return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); }
  function anahtar(h, g) { return h + '-' + g; }
  function biten(h) { return (h.setler || []).some(function (s) { return s.bitti; }); }

  /* programın bütün antrenman günleri, sırayla; sonradan eklenen hareketler sonda (ek:true) */
  function gunler(slug) {
    var P = kok.FIT_PROGRAMLAR && kok.FIT_PROGRAMLAR.bul(slug), ek = oku().program[slug] || {}, l = []; if (!P) return l;
    P.plan().forEach(function (h) { h.gunler.forEach(function (g) {
      if (g.dinlenme) return; var k = anahtar(h.no, g.no);
      l.push({ anahtar: k, hafta: h.no, gun: g.no, faz: h.faz || '', gunAd: g.gunAd, ad: g.ad, alan: g.alan || '', sure: g.sure || 0, hareketler: g.hareketler.concat((ek[k] || []).map(function (x) { var y = {}; for (var a in x) y[a] = x[a]; y.ek = true; return y; })) });
    }); });
    return l;
  }
  function yapilanlar(p, l) {   /* eski kayıtta liste yoksa ilk "biten" gün bitmiş sayılır */
    return Array.isArray(p.yapilan) && p.yapilan.length === (p.biten || 0) ? p.yapilan.slice() : l.slice(0, p.biten || 0).map(function (g) { return g.anahtar; });
  }
  function atlananlar(p) { return Array.isArray(p.atlanan) ? p.atlanan : []; }
  function durum() {   /* süren (ya da duraklatılmış) programın bugünkü hâli; program yoksa null */
    var p = S() && S().read().program; if (!p) return null;
    var l = gunler(p.slug), y = yapilanlar(p, l), at = atlananlar(p).map(function (x) { return x.g; }).filter(function (g) { return y.indexOf(g) < 0; });
    var sira = p.durum === 'tamamlandi' ? null : l.filter(function (g) { return y.indexOf(g.anahtar) < 0 && at.indexOf(g.anahtar) < 0; })[0] || l.filter(function (g) { return g.anahtar === at[0]; })[0] || null;
    var k = p.kismi && sira && p.kismi.gun === sira.anahtar && p.kismi.biten === (p.biten || 0) ? p.kismi.hareketler : [];
    return { program: p, katalog: kok.FIT_PROGRAMLAR ? kok.FIT_PROGRAMLAR.bul(p.slug) : null, gunler: l, yapilan: y, atlanan: at, sira: sira, kismi: k, yuzde: p.toplam ? Math.min(100, Math.round((p.biten || 0) / p.toplam * 100)) : 0 };
  }
  /* elle: Programlarım'da işaretlenen, henüz antrenman kaydı olmayan hareketler */
  function kismiYaz(gun, hareketler, elle) { var s = S().read(); if (!s.program) return; s.program.kismi = { gun: gun, biten: s.program.biten || 0, hareketler: hareketler, elle: elle || [] }; S().write(s); }
  function elleler(o) { var k = o.program.kismi; return k && o.kismi.length && k.elle || []; }

  function bugun() { return oku().gunler[bugunAd()] || []; }
  function temiz(h) { return { slug: h.slug, ad: h.ad || h.slug, kas: h.kas || '', set: +h.set || 3, deger: h.deger == null ? '' : String(h.deger), dinlenme: +h.dinlenme || null, bitti: false }; }
  /* dönen: 'eklendi' | 'var' | 'olmadi' */
  function bugunEkle(h) {
    var d = oku(), k = bugunAd(), l = d.gunler[k] = d.gunler[k] || [];
    if (l.some(function (x) { return x.slug === h.slug && !x.bitti; })) return 'var';
    l.push(temiz(h)); return yaz(d) ? 'eklendi' : 'olmadi';
  }
  function programaEkle(slug, gun, h) {
    if ((gunler(slug).filter(function (g) { return g.anahtar === gun; })[0] || { hareketler: [] }).hareketler.some(function (x) { return x.slug === h.slug; })) return 'var';
    var d = oku(), p = d.program[slug] = d.program[slug] || {}; (p[gun] = p[gun] || []).push(temiz(h)); return yaz(d) ? 'eklendi' : 'olmadi';
  }
  function bugunCikar(i) { var d = oku(), l = d.gunler[bugunAd()] || []; l.splice(i, 1); return yaz(d); }
  function programdanCikar(slug, gun, hareket) { var d = oku(), p = d.program[slug] || {}; p[gun] = (p[gun] || []).filter(function (x) { return x.slug !== hareket; }); if (!p[gun].length) delete p[gun]; return yaz(d); }

  /* Antrenman bitti (fit-antrenman.js çağırır). Biten hareketler bugünün ve program gününün üstüne işlenir.
     Programın günü: o gün açılıp bitirildiyse ya da günün bütün hareketleri tek tek bitirildiyse tamamlanır. Aynı gün ikinci kez sayılmaz. */
  function isle(k) {
    var bitti = k.hareketler.filter(biten).map(function (h) { return h.slug; }), K = k.kaynak || {}, d = oku(), l = d.gunler[bugunAd()] || [], degis = false;
    l.forEach(function (x) { if (!x.bitti && bitti.indexOf(x.slug) > -1) { x.bitti = true; degis = true; } }); if (degis) yaz(d);
    var o = durum(); if (!o || o.program.durum !== 'devam') return null;
    var G = null, tamam = false, yap = [];
    if (K.tur === 'program') {
      if (K.program !== o.program.slug) return null;
      G = o.gunler.filter(function (g) { return g.anahtar === anahtar(K.hafta, K.gun); })[0]; if (!G || o.yapilan.indexOf(G.anahtar) > -1) return null;
      tamam = true; yap = bitti;
    } else if (K.tur !== 'plan' && o.sira && o.sira.hareketler.some(function (h) { return bitti.indexOf(h.slug) > -1; })) {
      G = o.sira; yap = G.hareketler.map(function (h) { return h.slug; }).filter(function (x) { return bitti.indexOf(x) > -1 || o.kismi.indexOf(x) > -1; });
      tamam = yap.length === G.hareketler.length; if (!tamam) kismiYaz(G.anahtar, yap, elleler(o).filter(function (x) { return bitti.indexOf(x) < 0; }));
    } else return null;
    return { tamam: tamam, yapilan: o.yapilan, slug: o.program.slug, ad: o.program.ad, anahtar: G.anahtar, hafta: G.hafta, gun: G.gun, gunAd: G.ad, hareket: yap.length, hareketTop: G.hareketler.length };
  }
  /* antrenmanTamamla'dan sonra: hangi gün bitti, yüzde kaç oldu */
  function muhurle(r) {
    var s = S().read(), p = s.program; if (!p) return null;
    if (r.tamam) { p.yapilan = r.yapilan.concat(r.anahtar); p.atlanan = atlananlar(p).filter(function (x) { return x.g !== r.anahtar; }); delete p.kismi; S().write(s); }
    return { slug: r.slug, ad: r.ad, hafta: r.hafta, gun: r.gun, gunAd: r.gunAd, tamam: r.tamam, hareket: r.hareket, hareketTop: r.hareketTop, biten: p.biten, toplam: p.toplam, yuzde: p.toplam ? Math.min(100, Math.round(p.biten / p.toplam * 100)) : 0, bitti: p.durum === 'tamamlandi' };
  }
  function isaretle(slug) {   /* Programlarım'daki "Yaptım": gün bitmeden tek hareketi işaretler, geri alır */
    var o = durum(); if (!o || !o.sira) return; var l = o.kismi.slice(), e = elleler(o).slice(), i = l.indexOf(slug); if (i < 0) { l.push(slug); e.push(slug); } else { l.splice(i, 1); e = e.filter(function (x) { return x !== slug; }); } kismiYaz(o.sira.anahtar, l, e);
  }
  function bugunIsaretle(i) { var d = oku(), l = d.gunler[bugunAd()] || []; if (l[i]) { l[i].bitti = !l[i].bitti; l[i].elle = l[i].bitti; yaz(d); } }

  /* Kaçan gün: "Haftanın sonuna al" o antrenmana yeni tarih verir, "Atla" sırayı sonraki güne geçirir.
     Kabuktaki iki işlev yalnız sayaç artırıyordu; kabuk birçok sayfaya gömülü olduğu için burada sarılır. */
  var T = kok.FIT_TAKVIM, st = S();
  function seansNo(p, g) { var a = atlananlar(p).filter(function (x) { return x.g === g; })[0]; return a ? a.no : (p.biten || 0) + atlananlar(p).length + 1; }
  function bosGun(p, no) {   /* bu haftanın sonundan bugüne doğru ilk boş gün; yoksa sonraki günlerden ilk boş olan */
    var dolu = (p.dinlenmeler || []).slice(), simdi = null; T.seanslar(p).forEach(function (x) { if (x.no === no) simdi = x.ymd; else if (x.durum !== 'yapildi' && x.durum !== 'atlandi') dolu.push(x.ymd); });
    var b = T.bugun(), kalan = 7 - T.gunNo(b), i, y; function gun(n) { return T.ymd(new Date(b.getFullYear(), b.getMonth(), b.getDate() + n)); }
    for (i = kalan; i >= 0; i--) { y = gun(i); if (dolu.indexOf(y) < 0 && (!simdi || y > simdi)) return y; }
    for (i = kalan + 1; i < kalan + 60; i++) { y = gun(i); if (dolu.indexOf(y) < 0 && (!simdi || y > simdi)) return y; }
    return null;
  }
  if (st && st.gunKaydir && !st.gunKaydir.gunum) {
    st.gunKaydir = function () {
      var o = durum(), s, t; if (!o || !o.sira) return st.read(); s = st.read(); s.program.kacan = (s.program.kacan || 0) + 1;
      if (T && s.program.baslangic && (s.program.gunler || []).length) { var no = seansNo(s.program, o.sira.anahtar); t = bosGun(s.program, no); if (t) { s.program.tasimalar = s.program.tasimalar || {}; s.program.tasimalar[String(no)] = t; } }
      kok.FIT_GUNUM.mesaj = t ? o.sira.ad + ' antrenmanı ' + T.gunTarih(T.ayrist(t)) + ' gününe alındı.' : 'Antrenman ötelendi. Takvimin kurulu olmadığı için tarih verilmedi.'; return st.write(s);
    };
    st.gunKaydir.gunum = true;
    st.gunAtla = function () {
      var o = durum(), s = st.read(), p = s.program, a; if (!o || !o.sira) return s; a = atlananlar(p).slice();
      var no = seansNo(p, o.sira.anahtar); a = a.filter(function (x) { return x.g !== o.sira.anahtar; }); a.push({ g: o.sira.anahtar, no: no }); p.atlanan = a; delete p.kismi; if (p.tasimalar) delete p.tasimalar[String(no)];
      p.gun++; if (p.gun > 7) { p.gun = 1; p.hafta++; } st.write(s); var y = durum().sira;
      kok.FIT_GUNUM.mesaj = o.sira.ad + ' atlandı.' + (y ? ' Sırada ' + y.ad + ' var.' : ''); return s;
    };
    var bas = st.programYenidenBasla, son = st.bitisTahmini;
    if (bas) st.programYenidenBasla = function () { var s = st.read(); if (s.program) { delete s.program.atlanan; delete s.program.yapilan; delete s.program.kismi; s.program.tasimalar = {}; st.write(s); } return bas.apply(st, arguments); };
    /* tahmini bitiş, takvimdeki son antrenmanın günüdür; taşınan gün onu da değiştirir */
    if (son && T) st.bitisTahmini = function () { var p = st.read().program, l = p ? T.seanslar(p).filter(function (x) { return x.durum === 'bugun' || x.durum === 'gelecek'; }).map(function (x) { return x.ymd; }).sort() : [], d = l.length && T.ayrist(l[l.length - 1]); if (!d) return son.apply(st, arguments); d = new Date(d); d.setHours(12, 0, 0, 0); return d.toISOString(); };
  }
  if (T && T.seanslar && !T.seanslar.gunum) {   /* takvim biten seansları sayarak buluyor: atlananlar da geçmiş sayılır, kendi adıyla görünür */
    var hepsi = T.seanslar;
    T.seanslar = function (p, sinir) {
      var a = p ? atlananlar(p) : [], q = {}, k, b; if (!a.length) return hepsi(p, sinir);
      for (k in p) q[k] = p[k]; q.biten = (p.biten || 0) + a.length; b = T.ymd(T.bugun());
      return hepsi(q, sinir).map(function (x) { if (a.some(function (y) { return y.no === x.no; })) x.durum = x.tasindi && x.ymd >= b ? (x.ymd === b ? 'bugun' : 'gelecek') : 'atlandi'; return x; });
    };
    T.seanslar.gunum = true;
    T.sonraki = function (p) { var s = T.seanslar(p), r = null; ['bugun', 'gelecek', 'otelendi'].some(function (d) { r = s.filter(function (x) { return x.durum === d; }).sort(function (x, y) { return x.ymd < y.ymd ? -1 : x.ymd > y.ymd ? 1 : x.no - y.no; })[0] || null; return r; }); return r; };
  }

  kok.FIT_GUNUM = { gunler: gunler, durum: durum, bugun: bugun, bugunEkle: bugunEkle, bugunCikar: bugunCikar, bugunIsaretle: bugunIsaretle, programaEkle: programaEkle, programdanCikar: programdanCikar, isle: isle, muhurle: muhurle, isaretle: isaretle, bugunAd: bugunAd,
    ekranAdresi: function (slug, g) { return 'antrenman-ekrani-v1.html?program=' + encodeURIComponent(slug) + '&hafta=' + g.hafta + '&gun=' + g.gun; } };
})(window);
