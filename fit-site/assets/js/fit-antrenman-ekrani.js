/* =====================================================================
   DADAFIT · ANTRENMAN EKRANI  (antrenman-ekrani-v1.html · #antCanli)
   Açılış:
     ?slug=<hareket>                     → tek hareketlik antrenman
     ?program=<slug>&hafta=<n>&gun=<n>   → programın o günü
     ?plan=<id>&gun=<n>                  → kullanıcının kendi planının günü
     ?tekrar=<kayıt kimliği>             → biten bir antrenmanın aynı hareket, set ve ağırlıkları (Antrenmanlarım, özet)
     (boş)                               → yarım kalan antrenman; yoksa süren programın sıradaki günü, yoksa planın günü, yoksa bugüne eklenen hareketler
   Bugüne ve program gününe sonradan eklenen hareketler (fit-gunum.js) günün sonuna gelir.
   Kayıt fit-antrenman.js'te: süren antrenman her dokunuşta saklanır, sayfa
   kapansa da kaldığı yerden sürer. Yalnız bu tarayıcıda; sunucu yok.
   ===================================================================== */
(function () {
  'use strict';
  var kap = document.getElementById('antCanli'), A = window.FIT_ANTRENMAN; if (!kap || !A) return;
  var SAAT = A.SAAT, KAT = window.FIT_PROGRAMLAR || { EGZ: {}, bul: function () { return null; } }, PLAN = window.FIT_PLAN, GUN = window.FIT_GUNUM, ST = window.FIT_SHELL && window.FIT_SHELL.state;
  var q = new URLSearchParams(location.search), s = null, aday = null, degis = false, onay = false, tik = null, canli = document.getElementById('antDuyuru');
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function el(x) { return document.getElementById(x); }
  function duyur(t) { canli.textContent = t; }

  /* ---------- antrenmanı kur ---------- */
  function hareket(o) {   /* {slug, ad, kas, set, deger, dinlenme, planNo, taraf, bolum, not} · dinlenme 0 = ara yok */
    var E = KAT.EGZ[o.slug] || [], olc = A.olcum(o.slug, o.deger), v = A.hedefSayi(o.deger) || (olc === 'sure' ? 30 : 10), on = A.onceki(o.slug), setler = [];
    for (var i = 0; i < (o.set || 3); i++) { var e = on && on.hareket.olcum === olc ? on.hareket.setler[Math.min(i, on.hareket.setler.length - 1)] : null; setler.push({ v: v, kg: e && A.sayi(e.kg) ? e.kg : '', z: null, bitti: false }); }
    return { slug: o.slug, ad: o.ad || E[0] || o.slug, kas: o.kas || E[1] || '', olcum: olc, sayfa: !!E[0] && !E[4], hedef: ((o.set || 3) > 1 ? (o.set || 3) + ' × ' + (o.deger || v + (olc === 'sure' ? ' sn' : '')) : String(o.deger || v)) + (o.taraf ? ' · ' + o.taraf : ''), bolum: o.bolum || '', not: o.not || '', dinlenme: o.dinlenme === 0 ? 0 : +o.dinlenme || null, planNo: o.planNo == null ? null : o.planNo, setler: setler };
  }
  function tekHareket(slug) { var E = KAT.EGZ[slug]; if (!E || E[4]) return null; return A.yeni(E[0], { tur: 'egzersiz', slug: slug }, [hareket({ slug: slug })]); }
  function programGunu(slug, hafta, gun) {
    var P = KAT.bul(slug); if (!P) return null; var H = P.plan().filter(function (h) { return h.no === +hafta; })[0]; if (!H) return null;
    var G = H.gunler.filter(function (g) { return g.no === +gun && !g.dinlenme; })[0]; if (!G) return null;
    var o = GUN && GUN.durum(), x = GUN && GUN.gunler(P.slug).filter(function (g) { return g.hafta === H.no && g.gun === G.no; })[0], l = x ? x.hareketler : G.hareketler;
    if (x && o && o.program.slug === P.slug && o.sira && o.sira.anahtar === x.anahtar) l = bugunle(l);
    return A.yeni(G.ad, { tur: 'program', program: P.slug, hafta: H.no, gun: G.no, etiket: P.ad + ' · Hafta ' + H.no + ', Gün ' + G.no }, l.map(hareket));
  }
  function bugunle(l) {   /* bugüne eklenen, henüz yapılmamış hareketler sona */
    var ek = GUN ? GUN.bugun().filter(function (b) { return !b.bitti && !l.some(function (x) { return x.slug === b.slug; }); }) : [];
    return l.concat(ek.map(function (b) { return { slug: b.slug, ad: b.ad, kas: b.kas, set: b.set, deger: b.deger, dinlenme: b.dinlenme }; }));
  }
  function bugunEkleri() { var l = bugunle([]); return l.length ? A.yeni('Bugünkü antrenmanın', { tur: 'bugun', etiket: 'Bugüne eklediğin hareketler' }, l.map(hareket)) : null; }
  function planGunu(id, no) {
    var p = PLAN && PLAN.getir(id); if (!p) return null; var g = (p.gunler || []).filter(function (x) { return String(x.no) === String(no); })[0]; if (!g || !(g.hareketler || []).length) return null;
    return A.yeni(g.ad || 'Gün ' + g.no, { tur: 'plan', plan: p.id, gun: g.no, etiket: (p.ad || 'Planım') + ' · Gün ' + g.no }, (aktif(p, g) ? bugunle : function (l) { return l; })(g.hareketler.map(function (h, i) { return { slug: h.slug, ad: h.ad, kas: h.grup, set: h.set, deger: h.sure || h.tekrar, dinlenme: h.dinlenme, planNo: i }; })).map(hareket));
  }
  function aktif(p, g) { var a = PLAN.aktif(), o = a && a.id === p.id ? PLAN.ozet(p.id) : null, d = GUN && GUN.durum(); return !!(o && String(o.aktifGun) === String(g.no)) && !(d && d.sira && d.program.durum === 'devam'); }
  function bugunku() {
    var d = GUN && GUN.durum(); if (d && d.sira && d.program.durum === 'devam') return programGunu(d.program.slug, d.sira.hafta, d.sira.gun);
    var p = PLAN && PLAN.aktif(); if (p) { var o = PLAN.ozet(p.id); if (o && !o.bitti) { var x = planGunu(p.id, o.aktifGun); if (x) return x; } }
    return bugunEkleri();
  }
  function tekrar(id) {   /* V3 · 116 · program günü zaten bittiyse ikinci kez sayılmaz (fit-gunum.js) */
    var k = A.getir(id), K = k && k.kaynak || {}; if (!k) return null;
    if (!K.tur || (K.tur === 'plan' && !(PLAN && PLAN.getir(K.plan)))) K = { tur: 'bugun', etiket: K.etiket || '' };
    return A.yeni(k.ad, K, k.hareketler.map(function (h) {
      var E = KAT.EGZ[h.slug] || [], n = h.setler.length, v = h.setler[0] && h.setler[0].v || 10;
      return { slug: h.slug, ad: h.ad, kas: h.kas || E[1] || '', olcum: h.olcum, sayfa: !!E[0] && !E[4], hedef: h.hedef || (n > 1 ? n + ' × ' : '') + v + (h.olcum === 'sure' ? ' sn' : ''), bolum: h.bolum || '', not: h.not || '', dinlenme: h.dinlenme === 0 ? 0 : h.dinlenme || null, planNo: h.planNo == null ? null : h.planNo, setler: h.setler.map(function (s) { return { v: s.v, kg: s.kg || '', z: null, bitti: false }; }) };
    }));
  }
  function anahtar(k) { return [k.tur, k.slug || k.program || k.plan, k.hafta || '', k.gun || ''].join('|'); }

  /* ---------- durum yardımcıları ---------- */
  function H() { return s.hareketler[s.i]; }
  function siradakiSet(h) { for (var i = 0; i < h.setler.length; i++) if (!h.setler[i].bitti) return i; return -1; }
  function bitenSet() { return s.hareketler.reduce(function (t, h) { return t + h.setler.filter(function (x) { return x.bitti; }).length; }, 0); }
  function topSet() { return s.hareketler.reduce(function (t, h) { return t + h.setler.length; }, 0); }
  function siradakiHareket() { for (var i = 1; i <= s.hareketler.length; i++) { var n = (s.i + i) % s.hareketler.length; if (siradakiSet(s.hareketler[n]) > -1) return n; } return -1; }
  function sakla() { if (s) A.acikYaz(s); }
  function dinlenmeSn(h) { return h.dinlenme === 0 ? 0 : h.dinlenme || A.dinlenme(h.slug).sn; }
  function birim(h) { return h.olcum === 'sure' ? 'Süre (sn)' : 'Tekrar'; }

  /* ---------- çizim ---------- */
  function baslik(t, alt) { el('antBaslik').textContent = t; el('antAlt').textContent = alt; document.title = t + ' — Antrenman | DadaFit'; }
  function liste(x) { return '<ul class="satirlar">' + x.hareketler.map(function (h, i) { return '<li class="satir"><span class="no">' + (i + 1) + '</span><div><b>' + esc(h.ad) + (h.bolum ? ' <em class="ap-bolum">' + esc(h.bolum) + '</em>' : '') + '</b><span>' + (h.kas ? esc(h.kas) + ' · ' : '') + esc(h.hedef) + '</span></div></li>'; }).join('') + '</ul>'; }

  function ciz() {
    kap.hidden = false;
    if (!s) return cizHazir();
    var h = H(), n = siradakiSet(h), b = bitenSet(), t = topSet(), hepsi = b === t, on = SAAT.calisiyor(s.saat);
    baslik(s.ad, s.kaynak.etiket || 'Tek hareketlik antrenman');
    var html = '<div class="kutu ant-ust"><div class="kutu-bas"><h3>Hareket ' + (s.i + 1) + '/' + s.hareketler.length + ' · ' + esc(h.ad) + '</h3><button class="btn btn-ghost ant-saat" type="button" data-is="saat" aria-label="Antrenman süresi, ' + (on ? 'duraklat' : 'sürdür') + '">' + ik(on ? 'pause' : 'play') + ' <span id="antSure">' + SAAT.metin(SAAT.sn(s.saat)) + '</span></button></div>' +
      '<div class="olcer" role="progressbar" aria-valuemin="0" aria-valuemax="' + t + '" aria-valuenow="' + b + '" aria-label="Biten set" style="--o:' + Math.round(b / t * 100) + '"><i></i></div><p class="kucuk">' + b + '/' + t + ' set bitti' + (on ? '' : ' · süre duraklatıldı') + '</p></div>';
    if (onay) html += '<div class="kutu ant-onay" role="alertdialog" aria-labelledby="antOnayB"><h3 id="antOnayB">' + (b ? 'Antrenmanı bitirelim mi?' : 'Henüz biten set yok') + '</h3><p>' + (b ? (t - b) + ' set işaretlenmedi. Yalnız bitirdiğin ' + b + ' set kaydedilir.' : 'Bitirdiğin set olmadan kayıt açılmaz. Antrenmanı silebilir ya da devam edebilirsin.') + '</p><div class="sira ust">' + (b ? '<button class="btn btn-fit" type="button" data-is="bitir">' + ik('flag-checkered') + ' Bitir ve kaydet</button>' : '<button class="btn btn-fit" type="button" data-is="sil">' + ik('trash') + ' Antrenmanı sil</button>') + '<button class="btn btn-ghost" type="button" data-is="vazgec">Devam et</button></div></div>';
    html += '<div class="iki-kolon esit ant-govde"><div class="yigin"><div class="kutu ant-hareket"><div class="kutu-bas"><h3>' + esc(h.ad) + '</h3></div><div class="sira">' + (h.bolum ? '<span class="fp-badge ap-bolum">' + esc(h.bolum) + '</span>' : '') + (h.kas ? '<span class="fp-badge off">' + esc(h.kas) + '</span>' : '') + '<span class="fp-badge off">Hedef ' + esc(h.hedef) + '</span><span class="fp-badge off">' + (dinlenmeSn(h) ? 'Dinlenme ' + dinlenmeSn(h) + ' sn' : 'Dinlenme yok') + '</span></div>' + (h.not ? '<p>' + esc(h.not) + '</p>' : '') +
      (h.sayfa ? '<p><a href="egzersiz-detay-v1.html?slug=' + h.slug + '#nasil-yapilir">Nasıl yapılır?</a></p>' : '') + '<div class="sira ust ant-gez">' + (s.hareketler.length < 2 ? '' : '<button class="btn btn-ghost" type="button" data-is="geri"' + (s.i ? '' : ' disabled') + '>' + ik('arrow-left') + ' Önceki</button><button class="btn btn-ghost" type="button" data-is="ileri"' + (s.i < s.hareketler.length - 1 ? '' : ' disabled') + '>Sonraki ' + ik('arrow-right') + '</button>') + '<button class="btn btn-ghost" type="button" data-is="degistir" aria-expanded="' + degis + '">' + ik('shuffle') + ' Hareketi Değiştir</button></div></div>' + (degis ? cizDegistir(h) : '') + '</div><div class="yigin">';
    if (s.mola) html += '<div class="kutu koyu ant-mola"><span class="adim-no">Dinlenme</span><div class="sayac" id="antMola" role="timer" aria-live="off">' + SAAT.metin(molaKalan()) + '</div><p>' + (n > -1 ? 'Sıradaki: ' + esc(h.ad) + ' · Set ' + (n + 1) + '/' + h.setler.length : siradakiHareket() > -1 ? 'Sıradaki: ' + esc(s.hareketler[siradakiHareket()].ad) : '') + '</p><div class="sira ust"><button class="btn btn-ghost" type="button" data-is="mola-eksi">−15 sn</button><button class="btn btn-ghost" type="button" data-is="mola-arti">+15 sn</button><button class="btn btn-fit" type="button" data-is="mola-gec">' + ik('forward') + ' Dinlenmeyi Geç</button></div></div>';
    if (n > -1) {
      var x = h.setler[n];
      html += '<div class="kutu ant-giris"><div class="kutu-bas"><h3>Set ' + (n + 1) + '/' + h.setler.length + '</h3></div><div class="giris-sira ant-alan' + (h.olcum === 'sure' ? ' tek' : '') + '">' +
        (h.olcum === 'sure' ? '' : '<div class="fk-field"><label class="fk-label" for="antKg">' + (h.olcum === 'kg' ? 'Ağırlık (kg)' : 'Ek ağırlık (kg)') + '</label><input class="fk-input" id="antKg" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0" value="' + esc(x.kg) + '"></div>') +
        '<div class="fk-field"><label class="fk-label" for="antV">' + birim(h) + '</label><input class="fk-input" id="antV" type="number" min="1" step="1" inputmode="numeric" value="' + esc(x.v) + '"></div>' +
        '</div>' +
        (s.tut ? '<div class="ant-tut"><b id="antTut" role="timer">' + SAAT.metin(tutKalan()) + '</b><button class="btn btn-ghost" type="button" data-is="tut-dur">' + ik('stop') + ' Durdur ve kaydet</button></div>' : '') +
        '<div class="sira ust">' + (h.olcum === 'sure' && !s.tut ? '<button class="btn btn-fit" type="button" data-is="tut">' + ik('stopwatch') + ' Süreyi Başlat</button>' : '') + (s.tut ? '' : '<button class="btn ' + (h.olcum === 'sure' ? 'btn-ghost' : 'btn-fit') + '" type="button" data-is="set">' + ik('check') + ' Seti Tamamla</button>') + '</div></div>';
    } else html += '<div class="kutu ant-tamam"><div class="kutu-bas"><h3>' + (hepsi ? 'Bütün setler bitti' : 'Bu hareket bitti') + '</h3></div><p>' + (hepsi ? 'Bitirince süren, hacmin ve çalışan kasların özetlenir.' : 'Sıradaki: ' + esc(s.hareketler[siradakiHareket()].ad)) + '</p><div class="sira ust">' + (hepsi ? '<button class="btn btn-fit" type="button" data-is="bitir">' + ik('flag-checkered') + ' Antrenmanı Bitir</button>' : '<button class="btn btn-fit" type="button" data-is="siradaki">Sıradaki Harekete Geç ' + ik('arrow-right') + '</button>') + '</div></div>';
    html += '<div class="kutu"><div class="kutu-bas"><h3>Bu hareketin setleri</h3><button class="btn btn-ghost" type="button" data-is="set-ekle">' + ik('plus') + ' Set ekle</button></div><ul class="satirlar">' + h.setler.map(function (x, i) {
      return '<li class="satir"><span class="no">' + (i + 1) + '</span><div><b>' + (x.bitti ? esc(A.setMetni(h, x)) : 'Set ' + (i + 1)) + '</b><span>' + (x.bitti ? 'Bitti' : i === n ? 'Sırada' : 'Bekliyor') + '</span></div><span class="son">' + (x.bitti ? '<button class="btn btn-ghost" type="button" data-geri-al="' + i + '" aria-label="Set ' + (i + 1) + ' geri al">' + ik('rotate-left') + ' Geri al</button>' : h.setler.length > 1 ? '<button class="btn btn-ghost" type="button" data-set-sil="' + i + '" aria-label="Set ' + (i + 1) + ' sil">' + ik('xmark') + '</button>' : '') + '</span></li>'; }).join('') + '</ul></div>' +
      (hepsi ? '' : '<div class="sira"><button class="btn btn-ghost" type="button" data-is="bitir-sor">' + ik('flag-checkered') + ' Antrenmanı Bitir</button></div>') + '</div></div>';
    kap.innerHTML = html; tikKur();
  }
  function cizDegistir(h) {
    var E = KAT.EGZ, var_ = s.hareketler.map(function (x) { return x.slug; }), l = Object.keys(E).filter(function (k) { return !E[k][4] && var_.indexOf(k) < 0 && h.kas && E[k][1].split(' · ')[0] === h.kas.split(' · ')[0]; }).slice(0, 5);
    return '<div class="kutu"><div class="kutu-bas"><h3>Hareketi değiştir</h3><button class="btn btn-ghost" type="button" data-is="degistir">' + ik('xmark') + ' Kapat</button></div>' + (h.setler.some(function (x) { return x.bitti; }) ? '<p>Bu harekette biten setin var. Değiştirirsen o setler silinir.</p>' : '') + (l.length ? '<ul class="satirlar">' + l.map(function (k) { return '<li class="satir"><i class="fa-solid fa-dumbbell" aria-hidden="true"></i><div><b>' + esc(E[k][0]) + '</b><span>' + esc(E[k][1]) + ' · ' + esc(E[k][2]) + '</span></div><span class="son"><button class="btn btn-ghost" type="button" data-sec="' + k + '">Seç</button></span></li>'; }).join('') + '</ul>' : '<p>Aynı bölgeyi çalıştıran başka bir hareket bulunamadı.</p>') + '</div>';
  }
  function cizHazir() {
    var acik = A.acik();
    if (acik && aday && anahtar(acik.kaynak) !== anahtar(aday.kaynak)) {
      baslik('Yarım kalan antrenmanın var', 'Yeni bir antrenmana geçmeden önce ne yapacağını seç.');
      kap.innerHTML = '<div class="kutu"><div class="kutu-bas"><h3>' + esc(acik.ad) + '</h3></div><p>' + SAAT.metin(SAAT.sn(acik.saat)) + ' · ' + A.ozet(acik).set + ' set bitti' + (acik.kaynak.etiket ? ' · ' + esc(acik.kaynak.etiket) : '') + '</p><div class="sira ust"><button class="btn btn-fit" type="button" data-is="eski">' + ik('play') + ' Kaldığım Yerden Devam Et</button><button class="btn btn-ghost" type="button" data-is="yeni">' + ik('rotate-left') + ' Onu Bırak, Yenisine Başla</button></div><p class="kucuk">Bırakırsan ' + (A.ozet(acik).set ? 'biten setlerin kaydedilir.' : 'kayıt açılmaz, çünkü biten set yok.') + '</p></div>';
      return;
    }
    if (aday) {
      baslik(aday.ad, aday.kaynak.etiket || 'Tek hareketlik antrenman');
      kap.innerHTML = '<div class="kutu"><div class="kutu-bas"><h3>' + aday.hareketler.length + ' hareket</h3></div>' + liste(aday) + '<div class="sira ust"><button class="btn btn-fit" type="button" data-is="basla">' + ik('play') + ' Antrenmana Başla</button></div></div>';
      return;
    }
    baslik('Antrenman', 'Bugün için planlanmış bir antrenmanın yok.');
    kap.innerHTML = '<div class="kutu"><div class="lib-empty show"><div class="ico">' + ik('dumbbell') + '</div><h3>Başlayacak bir antrenman seç</h3><p>Bir programa başlarsan sıradaki gün burada açılır. Tek bir hareketle de başlayabilirsin.</p><div class="sira ant-orta"><a class="btn btn-fit" href="program-liste-v1.html">Programlara Bak</a><a class="btn btn-ghost" href="egzersiz-kutuphane-v1.html">Egzersiz Kütüphanesi</a></div></div></div>';
  }

  /* ---------- sayaçlar (saatten okunur) ---------- */
  function molaKalan() { return s.mola ? Math.max(0, Math.ceil((s.mola.bit - Date.now()) / 1000)) : 0; }
  function tutKalan() { return s.tut ? Math.max(0, Math.ceil((s.tut.bit - Date.now()) / 1000)) : 0; }
  function tikKur() {
    clearInterval(tik); tik = null; if (!s || !(SAAT.calisiyor(s.saat) || s.mola || s.tut)) return;
    tik = setInterval(function () {
      var a = el('antSure'), m = el('antMola'), t = el('antTut');
      if (a) a.textContent = SAAT.metin(SAAT.sn(s.saat)); if (m) m.textContent = SAAT.metin(molaKalan()); if (t) t.textContent = SAAT.metin(tutKalan());
      if (s.tut && !tutKalan()) { bip(); setBitir(s.tut.sn); return; }
      if (s.mola && !molaKalan()) { alanlar(); s.mola = null; sakla(); bip(); duyur('Dinlenme bitti, sıradaki sete geç.'); ciz(); }
    }, 250);
  }
  function bip() {
    var pref = (window.FIT_SHELL && window.FIT_SHELL.pref) || function () { return false; };
    if (pref('dm_fit_vibe') && navigator.vibrate) navigator.vibrate([120, 60, 120]);
    if (!pref('dm_fit_sound')) return;
    try { var C = window.AudioContext || window.webkitAudioContext, c = new C(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.16, c.currentTime); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + .45); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .5); setTimeout(function () { c.close(); }, 800); } catch (e) {}
  }

  /* ---------- işlemler ---------- */
  function alanlar() {   /* ekrandaki alanları sıradaki sete yaz */
    var h = s && H(), n = h ? siradakiSet(h) : -1; if (n < 0) return; var x = h.setler[n], k = el('antKg'), v = el('antV');
    if (k) x.kg = k.value; if (v) x.v = v.value;
  }
  function setBitir(sure) {
    alanlar(); var h = H(), n = siradakiSet(h), x = h.setler[n]; s.tut = null;
    if (sure != null) x.v = sure;
    if (!A.sayi(x.v)) { var g = el('antV'); duyur(birim(h) + ' gir.'); if (g) { g.classList.add('is-err'); g.focus(); } return; }
    x.v = A.sayi(x.v); x.kg = A.sayi(x.kg) || ''; x.bitti = true; x.an = Date.now(); SAAT.basla(s.saat);
    h.setler.forEach(function (y) { if (!y.bitti && !A.sayi(y.kg) && x.kg) y.kg = x.kg; });   /* ağırlık sonraki sete taşınır */
    var sonMu = siradakiHareket() < 0 && siradakiSet(h) < 0, sn = dinlenmeSn(h);
    s.mola = sonMu || !sn ? null : { sn: sn, bit: Date.now() + sn * 1000 };
    if (!sonMu && siradakiSet(h) < 0) s.i = siradakiHareket();
    sakla(); duyur('Set ' + (n + 1) + ' tamam. ' + (sonMu ? 'Bütün setler bitti.' : sn ? sn + ' saniye dinlenme başladı.' : 'Sıradaki sete geç.')); ciz();
    var o = kap.querySelector(sonMu ? '[data-is="bitir"]' : sn ? '[data-is="mola-gec"]' : '#antV'); if (o) o.focus({ preventScroll: true });
    if (window.innerWidth <= 1024) { var m = kap.querySelector(sonMu ? '.ant-tamam' : sn ? '.ant-mola' : '.ant-giris'); if (m) m.scrollIntoView({ block: 'center' }); }
  }
  function basla(x) { s = x; SAAT.basla(s.saat); if (!A.acikYaz(s)) duyur('Tarayıcın kayda izin vermiyor; antrenman bu sayfa kapanınca silinir.'); ciz(); }
  function bitir() {
    alanlar(); SAAT.dur(s.saat); s.mola = null; s.tut = null; var k = A.bitir(s);
    if (!k) { onay = true; ciz(); duyur('Kayıt yapılamadı.'); return; }
    location.href = 'antrenman-ozeti-v1.html?kayit=' + k.id;
  }
  kap.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var is = b.getAttribute('data-is');
    if (s && is !== 'set') alanlar();
    if (b.hasAttribute('data-geri-al')) { var x = H().setler[+b.getAttribute('data-geri-al')]; x.bitti = false; x.an = null; s.mola = null; }
    else if (b.hasAttribute('data-set-sil')) H().setler.splice(+b.getAttribute('data-set-sil'), 1);
    else if (b.hasAttribute('data-sec')) { var h = H(), y = b.getAttribute('data-sec'), g = h.setler.length; s.hareketler[s.i] = hareket({ slug: y, bolum: h.bolum, set: g, deger: A.olcum(y) === h.olcum || (A.olcum(y) !== 'sure' && h.olcum !== 'sure') ? String(h.setler[0].v) + (h.olcum === 'sure' ? ' sn' : '') : null, dinlenme: h.dinlenme }); degis = false; }
    else if (is === 'basla') return basla(aday);
    else if (is === 'eski') return basla(A.acik());
    else if (is === 'yeni') { var es = A.acik(); SAAT.dur(es.saat); A.bitir(es); A.acikSil(); return basla(aday); }
    else if (is === 'saat') SAAT.calisiyor(s.saat) ? SAAT.dur(s.saat) : SAAT.basla(s.saat);
    else if (is === 'set') return setBitir();
    else if (is === 'tut') { var sn = A.sayi(H().setler[siradakiSet(H())].v); if (!sn) { el('antV').focus(); return; } s.tut = { sn: sn, bit: Date.now() + sn * 1000 }; s.mola = null; SAAT.basla(s.saat); }
    else if (is === 'tut-dur') { var ge = s.tut.sn - tutKalan(); if (ge < 1) s.tut = null; else return setBitir(ge); }
    else if (is === 'mola-gec') s.mola = null;
    else if (is === 'mola-arti') s.mola.bit += 15000;
    else if (is === 'mola-eksi') s.mola.bit = Math.max(Date.now(), s.mola.bit - 15000);
    else if (is === 'geri' || is === 'ileri') { s.i += is === 'geri' ? -1 : 1; s.tut = null; degis = false; }
    else if (is === 'siradaki') { s.i = siradakiHareket(); s.tut = null; }
    else if (is === 'degistir') { degis = !degis; s.tut = null; }
    else if (is === 'set-ekle') { var l = H().setler, so = l[l.length - 1]; l.push({ v: so.v, kg: so.kg, z: null, bitti: false }); }
    else if (is === 'bitir-sor') onay = true;
    else if (is === 'vazgec') onay = false;
    else if (is === 'bitir') return bitir();
    else if (is === 'sil') { clearInterval(tik); tik = null; A.acikSil(); s = null; onay = false; aday = kur(); }
    else return;
    sakla(); ciz();
    if (is === 'bitir-sor') { var o = kap.querySelector('.ant-onay'); o.scrollIntoView({ block: 'center' }); o.querySelector('button').focus({ preventScroll: true }); }
    else { var z = is && kap.querySelector('[data-is="' + is + '"]:not([disabled])'); if (z) z.focus({ preventScroll: true }); }
  });
  kap.addEventListener('change', function () { if (s) { alanlar(); sakla(); } });
  kap.addEventListener('input', function (e) { e.target.classList.remove('is-err'); });
  window.addEventListener('pagehide', function () { if (s && A.acik()) { alanlar(); sakla(); } });

  /* ---------- açılış ---------- */
  function kur() { return q.get('tekrar') ? tekrar(q.get('tekrar')) || bugunku() : q.get('slug') ? tekHareket(q.get('slug')) : q.get('program') ? programGunu(q.get('program'), q.get('hafta') || 1, q.get('gun') || 1) : q.get('plan') ? planGunu(q.get('plan'), q.get('gun') || 1) : bugunku(); }
  var acik = A.acik(), bilincli = q.get('tekrar') || q.get('slug') || q.get('program') || q.get('plan'), nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  aday = kur();
  if (acik && (!bilincli || !aday || anahtar(acik.kaynak) === anahtar(aday.kaynak))) { s = acik; ciz(); }
  else if (!acik && bilincli && aday && nav.type === 'navigate') basla(aday);   /* "Başla"ya basıp geldi: süre hemen başlar */
  else ciz();
})();
