/* DadaFit · antrenör program şablonları ve kapakları (üye tarafı). ÖNİZLEME: kayıtlar yalnız bu tarayıcıda durur, sunucuya hiçbir şey gitmez.
   Okuduğu kayıtlar (antrenör ve yönetim paneli yazar):
     localStorage "dadaKapak:fit"   → { "<şablon>": { url, ad, alt, zaman } }
     localStorage "dadaProgram:fit" → { "<şablon>": { durum, ozel, sahip, alan, gunler, onayli } }
   Yalnız yayındaki ve özel olmayan şablon Programlar'da çıkar. Panelden gelen her alan metin olarak basılır.
   Yazılım aşamasında ikisi de sunucudaki program kaydından gelir.
   Yükleme sırası: fit-program-veri.js → bu dosya → sayfa kodu. */
(function (kok) {
  'use strict';
  var KAPAK = 'dadaKapak:fit', PROGRAM = 'dadaProgram:fit', K = kok.FIT_PROGRAMLAR, URUN = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
  var IKON = { guc: 'dumbbell', hipertrofi: 'dumbbell', kondisyon: 'heart-pulse', 'kilo-verme': 'fire', dayaniklilik: 'person-running', 'genel-form': 'child-reaching' };
  var GUNLER = { 1: [1], 2: [1, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6], 7: [1, 2, 3, 4, 5, 6, 7] };

  function kac(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function metin(x, n) { return typeof x === 'string' || typeof x === 'number' ? String(x).replace(/\s+/g, ' ').trim().slice(0, n || 300) : ''; }
  function anahtarMi(x) { return typeof x === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x); }
  function depo(a) { try { var d = JSON.parse(kok.localStorage.getItem(a) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function al(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }

  /* ============ KAPAK ============ */
  /* Kapak değişikliği onaydayken herkese açık yerde onaylı kapak (onayliKapak; null = kapaksız) durur. Danışanın atanan
     programında (data-kapak-atanan) her zaman antrenörün son kapağı görünür. */
  function kapak(id, atanan) {
    var r = al(depo(PROGRAM), id), k = !atanan && r && typeof r === 'object' && r.durum !== 'yayinda' && Object.prototype.hasOwnProperty.call(r, 'onayliKapak') ? r.onayliKapak : al(depo(KAPAK), id);
    return k && typeof k.url === 'string' && URUN.test(k.url) ? { url: k.url, alt: metin(k.alt, 200) } : null;
  }
  /* Arka planı görsel olan kutu (kart kapağı, detay başlığı). Kapak yoksa açık zemin ve tür ikonu. */
  function kapakKur(el) {
    var id = el.getAttribute('data-kapak'), k = kapak(id, el.hasAttribute('data-kapak-atanan')), s = el.querySelector('.ap-ikon');
    el.classList.add('ap-kapak'); el.classList.toggle('is-bos', !k); el.style.backgroundImage = k ? 'url("' + k.url + '")' : '';
    if (k && k.alt) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', k.alt); } else { el.removeAttribute('role'); el.removeAttribute('aria-label'); }
    if (k && s) s.remove(); else if (!k && !s) el.insertAdjacentHTML('afterbegin', '<span class="ap-ikon" aria-hidden="true">' + ik(IKON[el.getAttribute('data-kapak-tip')] || 'clipboard-list') + '</span>');
  }
  function kapaklar() { Array.prototype.forEach.call(document.querySelectorAll('[data-kapak]'), kapakKur); }

  /* ============ DANIŞANA ATANAN PROGRAMLAR ============
     Örnek: paneldeki atamalarla (program/atamalar.html) aynı iki kayıt. Üye, yayında olmasa da kendisine atananı görür. */
  var SELIN = { id: 'selin-aksoy', ad: 'Selin Aksoy' };
  var TEMEL_GUN = [
    { ad: 'Alt ve Üst Vücut', alan: 'Bütün vücut', ex: [['kutu-squat', 3, 10, 'Kutu Squat'], ['diz-sinavi', 3, 8, 'Şınav (dizler yerde)'], ['kopru', 3, 12], ['plank', 3, '30sn']] },
    { ad: 'Sırt, Bacak ve Karın', alan: 'Bütün vücut', ex: [['bant-cekme', 3, 12, 'Bant ile Row'], ['ters-hamle', 3, 8, 'Ters Lunge'], ['dead-bug', 3, 10]] },
    { ad: 'Yürüyüş', alan: 'Kondisyon', ex: [['tempolu-yuruyus', 1, '30dk', 'Yürüyüş']] }
  ];
  var ATAMA = [
    { id: 'surdurulebilir-kilo-yonetimi', hafta: 5, baslangic: '3 Kasım 2026', durum: 'devam' },
    { id: 'evde-ilk-adim-ekipmansiz-guc', hafta: 4, baslangic: '5 Ekim 2026', durum: 'bitti' }
  ];
  var ATANAN = [
    { slug: 'evde-ilk-adim-ekipmansiz-guc', ad: 'Evde İlk Adım: Ekipmansız Güç', tip: 'guc', seviye: 'Başlangıç', hafta: 4, gun: 3, amac: 'Güç', lead: 'Evde, ekipmansız, haftada üç gün. Temel hareket kalıplarını güvenle öğretir.', sablon: TEMEL_GUN },
    { slug: 'surdurulebilir-kilo-yonetimi', ad: 'Sürdürülebilir Kilo Yönetimi', tip: 'kilo-verme', seviye: 'Başlangıç–Orta', hafta: 8, gun: 4, amac: 'Kilo yönetimi', lead: 'Tempolu kardiyo ile kuvveti dengeleyen, günlük hayata oturan bir hareket düzeni.', sablon: TEMEL_GUN }
  ];
  /* kataloğun beklediği biçim (fit-program-veri.js) */
  function kataloga(a) {
    if (!K) return null;
    var p = K.ekle({
      slug: a.slug, ad: a.ad, tip: a.tip, seviye: a.seviye, erisim: a.erisim || 'Ücretsiz', hafta: a.hafta, gunler: a.gunNo || GUNLER[a.gun] || GUNLER[3], seans: a.seans || 0,
      ortam: a.ortam || '', ekipman: a.ekipman || 'Ekipmansız', ekipmanlar: a.ekipmanlar || { kodlar: ['ekipmansiz'], etiket: 'Ekipmansız' }, amac: a.amac || '', hedefler: a.hedefler || [], foto: '', antrenor: a.antrenor || SELIN, hazirlayan: [(a.antrenor || SELIN).ad, ''],
      lead: a.lead || '', gb: a.gb || 'Programın özeti', genel: a.genel && a.genel.length ? a.genel : [a.lead || ''], kazanim: a.kazanim || [], kimler: a.kimler || [], sablon: a.sablon, artis: 0, sabit: true, faz: a.faz || [], planla: a.planla, yayinda: !!a.yayinda
    });
    if (p && a.planla) p.antrenman = p.plan().reduce(function (t, h) { return t + h.gunler.filter(function (g) { return !g.dinlenme; }).length; }, 0);
    return p;
  }
  /* kütüphanede sayfası olmayan hareketler bağlantısız gösterilir */
  if (K) {
    K.EGZ['kutu-squat'] = ['Kutu Squat', 'Bacak', 'Vücut ağırlığı', '1571019613454-1cb2f99b2d8b', 1];
    K.EGZ['diz-sinavi'] = ['Şınav (dizler yerde)', 'Göğüs', 'Vücut ağırlığı', '1598971639058-fab3c3109a00', 1];
    K.EGZ['ters-hamle'] = ['Ters Lunge', 'Bacak', 'Vücut ağırlığı', '1599058917212-d750089bc07e', 1];
  }

  /* ============ SİTEDE YAYINLANAN ŞABLONLAR ============ */
  function sade(x) { return metin(x, 60).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var SEVIYE = { 1: 'Başlangıç', 2: 'Orta', 3: 'İleri', baslangic: 'Başlangıç', orta: 'Orta', ileri: 'İleri', 'baslangic-orta': 'Başlangıç–Orta' };
  var SEVIYE_KOD = { 'Başlangıç': ['1', 'baslangic'], 'Orta': ['2', 'orta'], 'İleri': ['3', 'ileri'], 'Başlangıç–Orta': ['1 2', 'baslangic orta'] };
  var ORTAM = { ev: 'Ev', salon: 'Salon', 'ev-veya-salon': 'Ev veya salon', 'dis-mekan': 'Dış mekân', 'ev-ve-dis-mekan': 'Ev ve dış mekân' };
  var ERISIM = { ucretsiz: 'Ücretsiz', pro: 'Pro', 'pro-max': 'Pro Max' };
  /* hedef → [ad, Tüm Programlar süzgeci, Programlar Merkezi süzgeci] */
  var HEDEF = { guc: ['Güç', 'guc', 'guc'], 'kas-kazanimi': ['Kas kazanımı', 'guc', 'guc'], 'kilo-yonetimi': ['Kilo Yönetimi', 'kilo', 'kondisyon'], mobilite: ['Mobilite', 'mobilite', 'mobilite'], 'durus-ve-mobilite': ['Duruş ve mobilite', 'mobilite durus', 'mobilite'], dayaniklilik: ['Dayanıklılık', 'dayaniklilik', 'kondisyon'], kosu: ['Koşu', 'dayaniklilik', 'kondisyon'], 'genel-kondisyon': ['Genel kondisyon', 'dayaniklilik', 'kondisyon'], baslangic: ['Başlangıç', '', 'aliskanlik'] };
  function ilkDolu(o, l) { for (var i = 0; i < l.length; i++) { var v = al(o, l[i]); if (v != null && v !== '') return v; } return null; }
  function liste(v) { return (Array.isArray(v) ? v : typeof v === 'string' ? v.split(/[|\n]/) : []).map(function (x) { return metin(x && typeof x === 'object' ? ilkDolu(x, ['metin', 'ad', 'deger']) : x, 255); }).filter(Boolean).slice(0, 20); }
  /* zengin metin alanı: etiketler atılır, yalnız paragraf yazıları kalır */
  function paragraflar(v) {
    if (typeof v !== 'string' || !v) return [];
    if (!/<\w/.test(v)) return v.split(/\n+/).map(function (x) { return metin(x, 2000); }).filter(Boolean);
    var d = new DOMParser().parseFromString(v, 'text/html'); Array.prototype.forEach.call(d.querySelectorAll('script,style'), function (x) { x.remove(); });
    var p = d.querySelectorAll('p,li,h2,h3,h4'); return (p.length ? Array.prototype.map.call(p, function (x) { return metin(x.textContent, 2000); }) : [metin(d.body.textContent, 2000)]).filter(Boolean);
  }
  function tam(v, a, u) { var n = Math.round(+v); return v !== null && v !== '' && isFinite(n) && n >= a && n <= u ? n : 0; }
  function ol(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  var TARAF = { 'her-bacak': 'her bacak', 'her-kol': 'her kol', 'her-taraf': 'her taraf' };
  /* paneldeki bölüm adlarıyla aynı; ana hareketlerde etiket yok */
  var BOLUM = { isinma: 'Isınma', yardimci: 'Yardımcı', kardiyo: 'Kardiyo', soguma: 'Soğuma' };
  /* kayıt: {slug, ad, bolum, set, "hedef-turu", tekrar:{enaz,encok}, sure:{deger,birim}, taraf} */
  function hareket(h) {
    if (!h || typeof h !== 'object') return null;
    var ad = metin(h.ad, 120), slug = h.slug, t = ol(h.tekrar), sr = ol(h.sure), dn = ol(h.dinlenme), duz = typeof h.tekrar === 'string' || typeof h.tekrar === 'number' ? String(h.tekrar).match(/\d+/g) || [] : [], sureli = h['hedef-turu'] === 'sure';
    if (!ad) return null;
    if (!anahtarMi(slug) || !al(K.EGZ, slug)) { slug = ''; Object.keys(K.EGZ).some(function (k) { if (sade(K.EGZ[k][0]) === sade(ad)) { slug = k; return true; } }); }
    if (!slug) { slug = 'serbest-' + (sade(ad) || 'hareket'); K.EGZ[slug] = [ad, '', '', '1518611012118-696072aa579a', 1]; }   /* kütüphanede yoksa bağlantısız */
    return {
      slug: slug, ad: ad, set: tam(h.set, 1, 20) || 1, enaz: sureli ? 0 : tam(duz[0] || t.enaz || 0, 1, 1000), encok: sureli ? 0 : tam(duz[1] || t.encok || 0, 1, 1000),
      sure: sureli ? tam(sr.deger || 0, 1, 3600) : 0, birim: sr.birim === 'dk' ? 'dk' : 'sn', taraf: al(TARAF, h.taraf) || '', bolum: al(BOLUM, h.bolum) || '', not: metin(h.not, 300), dinlenme: sn(dn.deger, dn.birim)
    };
  }
  /* dinlenme saniyesi: boş → null (programın varsayılanı), 0 → dinlenme yok */
  function sn(v, birim) { return v === 0 ? 0 : tam(v || 0, 1, 3600) * (birim === 'dk' ? 60 : 1) || null; }
  function gunler(l) {
    var dolu = {};
    return (Array.isArray(l) ? l : []).map(function (g) {
      if (!g || typeof g !== 'object') return null;
      var ex = (Array.isArray(g.egzersizler) ? g.egzersizler : []).map(hareket).filter(Boolean), hafta = tam(g.hafta || 0, 1, 52), d = dolu[hafta] = dolu[hafta] || {}, no = tam(g.gun || 0, 1, 7), bos = g['gun-tipi'] === 'dinlenme' || !ex.length;
      if (!no || d[no]) { no = 0; for (var i = 1; i < 8 && !no; i++) if (!d[i]) no = i; if (!no) return null; }   /* günü seçilmemiş ya da çakışan gün sıradaki boş güne */
      d[no] = 1;
      return { no: no, hafta: hafta, bos: bos, aciklama: metin(g['gun-aciklamasi'], 500), ad: metin(g['gun-basligi'], 120) || no + '. gün', alan: metin(g['calisan-bolge'], 120) || 'Bütün vücut', sure: tam(g['tahmini-sure-dk'] || 0, 1, 300), ex: ex };
    }).filter(Boolean);
  }
  /* bir haftanın günleri: o haftaya özel gün varsa o, yoksa her hafta yinelenen gün */
  function haftaGunleri(l, w) {
    var o = {}; l.forEach(function (g) { if (!g.hafta) o[g.no] = g; }); l.forEach(function (g) { if (g.hafta === w) o[g.no] = g; });
    return Object.keys(o).map(Number).sort(function (a, b) { return a - b; }).map(function (n) { return o[n]; });
  }
  /* ilerleme kuralları admin formundakiyle aynı: iki haftada bir tekrar ya da süre artışı, ikinci yarıda set, son hafta yük azaltma */
  function yuk(x, w, a) {
    var son = a.azalt && w === a.hafta, ad = son ? 0 : Math.floor((w - 1) / 2), set = son ? Math.max(1, x.set - 1) : x.set + (a.setEkle && w > Math.ceil(a.hafta / 2) && !x.sure && x.set < 20 ? 1 : 0), d;
    if (x.sure) d = x.sure + (x.birim === 'sn' ? a.sureArtis * ad : 0) + ' ' + x.birim;
    else if (x.enaz || x.encok) { var e = (x.enaz || x.encok) + a.artis * ad, u = (x.encok || x.enaz) + a.artis * ad; d = e === u ? e + '' : Math.min(e, u) + '–' + Math.max(e, u); }
    else d = 'tükenene kadar';
    return { set: set, deger: d, sure: !!x.sure };
  }
  function planla(a) {
    return function (GUN_AD, F, Q) {
      var H = [];
      for (var w = 1; w <= a.hafta; w++) {
        var l = haftaGunleri(a.gunKaydi, w), son = l.reduce(function (t, x) { return x.bos ? t : x.no; }, 0), gun = [];
        for (var n = 1; n <= son; n++) {
          var g = l.filter(function (x) { return x.no === n; })[0];
          gun.push(!g || g.bos ? { no: n, dinlenme: true, gunAd: GUN_AD[n], aciklama: g ? g.aciklama : '' } : { no: n, gunAd: GUN_AD[n], aciklama: g.aciklama, ad: g.ad, alan: g.alan, sure: g.sure || a.seans, hareketler: g.ex.map(function (x) { var b = K.EGZ[x.slug], y = yuk(x, w, a); return { slug: x.slug, ad: x.ad, kas: b[1], tur: b[2], foto: F + b[3] + Q, baglantisiz: !!b[4], set: y.set, deger: y.deger, sure: y.sure, taraf: x.taraf, bolum: x.bolum, not: x.not, dinlenme: x.dinlenme == null ? a.dinlenme : x.dinlenme }; }) });
        }
        H.push({ no: w, faz: a.faz[w - 1] || '', gunler: gun });
      }
      return H;
    };
  }
  function cevir(id, r) {
    if (!K || !anahtarMi(id) || !r || typeof r !== 'object' || r.ozel) return null;
    var v = r.durum === 'yayinda' ? r : r.durum !== 'yayindan-kaldirildi' && r.onayli && typeof r.onayli === 'object' ? r.onayli : null;   /* değişiklik onaydayken son onaylı hâl */
    if (!v || !v.alan || typeof v.alan !== 'object') return null;
    var a = v.alan, ad = metin(al(a, 'program-adi'), 200), hafta = tam(al(a, 'sure-hafta'), 1, 52), g = gunler(v.gunler), ilk = [];
    for (var w = 1; w <= hafta && !ilk.length; w++) ilk = haftaGunleri(g, w).filter(function (x) { return !x.bos; });
    if (!ad || !hafta || !ilk.length) return null;
    var s = r.sahip && typeof r.sahip === 'object' ? r.sahip : {}, hd = liste(al(a, 'hedef')).map(function (x) { return al(HEDEF, sade(x)) || [x, '', '']; });
    var ek = sade(al(a, 'ekipman')).replace(/-/g, ''), ekAd = al(K.EKIPMAN, ek) || (ek === 'salonekipmani' ? 'Salon ekipmanı' : metin(al(a, 'ekipman'), 60)) || 'Ekipmansız', ortam = al(ORTAM, sade(al(a, 'ortam'))) || '';
    var o = {
      slug: id, ad: ad, tip: sade(ilkDolu(a, ['ozel_program-tipi', 'program-tipi'])) || (hd[0] && hd[0][1] === 'guc' ? 'guc' : hd[0] && hd[0][1] === 'kilo' ? 'kilo-verme' : hd[0] && hd[0][1] === 'dayaniklilik' ? 'dayaniklilik' : 'genel-form'),
      seviye: al(SEVIYE, sade(al(a, 'seviye'))) || 'Başlangıç', erisim: al(ERISIM, sade(al(a, 'erisim-kademesi'))) || 'Ücretsiz', hafta: hafta, gun: ilk.length, gunNo: ilk.map(function (x) { return x.no; }), gunKaydi: g, seans: tam(al(a, 'seans-suresi-dk'), 1, 300), ortam: ortam,
      ekipman: ekAd, ekipmanlar: { kodlar: [al(K.EKIPMAN, ek) ? ek : ek === 'salonekipmani' ? 'sabitmakine' : 'ekipmansiz'], etiket: ekAd }, salon: ortam === 'Salon' || ek === 'salonekipmani',
      amac: hd.map(function (x) { return x[0]; }).join(', '), hedefler: hd, lead: metin(al(a, 'kart-ozeti'), 500), gb: metin(al(a, 'genel-bakis-basligi'), 200), genel: paragraflar(al(a, 'detay-sayfasi-govdesi')),
      kazanim: liste(al(a, 'kazanimlar')), kimler: liste(al(a, 'kimler-icin')), sablon: [], faz: (Array.isArray(al(a, 'haftalik-evreler')) ? a['haftalik-evreler'] : []).map(function (x) { return metin(x, 40); }),
      dinlenme: sn(al(a, 'varsayilan-dinlenme-sn')), artis: tam(al(a, 'tekrar-artisi-2-haftada-bir'), 1, 20), sureArtis: tam(al(a, 'sure-artisi-2-haftada-bir-sn'), 1, 120), setEkle: al(a, 'ikinci-yarida-set-ekle') === true, azalt: al(a, 'son-hafta-yuk-azaltma') === true, antrenor: { id: anahtarMi(s.id) ? s.id : '', ad: metin(s.ad, 120) || 'Antrenör' }, yayinda: true
    };
    o.adres = metin(al(a, 'adres'), 200); o.planla = planla(o); return o;
  }
  function yayindakiler() { var d = depo(PROGRAM); return Object.keys(d).map(function (id) { return cevir(id, d[id]); }).filter(Boolean); }
  var yayin = [];
  function kur() {
    yayin.forEach(function (a) { K && K.cikar(a.slug); });
    ATANAN.forEach(kataloga); yayin = yayindakiler().filter(function (a) { return kataloga(a); });
  }

  function antrenorAdi(p) { return p.antrenor.id ? '<a href="antrenor-detay-v1.html?slug=' + p.antrenor.id + '">' + kac(p.antrenor.ad) + '</a>' : kac(p.antrenor.ad); }
  function ayri(l, i) { var o = {}; l.forEach(function (h) { (h[i] || '').split(' ').forEach(function (x) { if (x) o[x] = 1; }); }); return Object.keys(o).join(' '); }
  function sayfa(a) { return 'program-detay-v1.html?slug=' + a.slug; }
  /* Tüm Programlar kartı: hazır programların kartıyla aynı parçalar */
  function listeKarti(a) {
    var sv = SEVIYE_KOD[a.seviye], n = sv[0].slice(-1), hd = a.hedefler[0] ? a.hedefler[0][0] : 'Program', hafta = '';
    for (var i = 0; i < a.hafta; i++) hafta += '<span class="pr-week"></span>';
    return '<div class="pr-card" data-antrenor-program="' + a.slug + '" data-hedef="' + ayri(a.hedefler, 1) + '" data-sure="' + a.hafta + '" data-seviye="' + sv[0] + '" data-ekipman="' + a.ekipmanlar.kodlar.join(' ') + '" data-pop="0" data-name="' + kac(a.ad) + '">'
      + '<button class="kyt-btn" type="button" data-kaydet aria-pressed="false" data-tur="program" data-slug="' + a.slug + '" data-ad="' + kac(a.ad) + '" data-href="' + sayfa(a) + '" data-gorsel="" data-meta="' + kac(hd) + ' · ' + a.hafta + ' hafta"><i class="fa-regular fa-bookmark"></i></button>'
      + '<div class="pr-media" data-kapak="' + a.slug + '" data-kapak-tip="' + kac(a.tip) + '"><span class="pr-goal">' + kac(hd) + '</span><span class="pr-level lv' + n + '"><span class="pr-pips"><i></i><i></i><i></i></span>' + kac(a.seviye) + '</span>'
      + '<div class="pr-tags"><span class="pr-tag"><i class="fa-regular fa-calendar"></i> ' + a.hafta + ' hafta</span><span class="pr-tag">' + ik(a.ekipmanlar.kodlar[0] === 'ekipmansiz' ? 'person' : 'dumbbell') + ' ' + kac(a.ekipman) + '</span></div></div>'
      + '<div class="pr-body"><h3><a class="kyt-link" href="' + sayfa(a) + '">' + kac(a.ad) + '</a></h3><p>' + kac(a.lead) + '</p><div class="pr-spine" aria-hidden="true">' + hafta + '</div>'
      + '<div class="pr-plan"><i class="fa-solid fa-calendar-week"></i> ' + a.hafta + ' hafta · haftada ' + a.gun + ' gün · ' + a.hafta * a.gun + ' antrenman</div>'
      + '<div class="pr-foot"><span class="meta ap-kim">' + ik('user-tie') + ' Antrenör: ' + antrenorAdi(a) + '</span><span class="go">Programı Aç <i class="fa-solid fa-arrow-right"></i></span></div></div></div>';
  }
  /* Programlar Merkezi kartı */
  function merkezKarti(a) {
    return '<div class="hub-card ap-hub" data-antrenor-program="' + a.slug + '" data-tur="program" data-hedef="' + ayri(a.hedefler, 2) + '" data-seviye="' + SEVIYE_KOD[a.seviye][1] + '" data-ekipman="' + (a.salon ? 'salon' : a.ekipmanlar.kodlar[0] === 'ekipmansiz' ? 'yok' : 'dambil') + '" data-name="' + kac(a.ad) + '">'
      + '<div class="hub-media" data-kapak="' + a.slug + '" data-kapak-tip="' + kac(a.tip) + '"><span class="pm-len">' + a.hafta + ' hafta</span><span class="pm-kind">' + ik('clipboard-list') + ' Program</span></div>'
      + '<div class="hub-body"><h4><a class="kyt-link" href="' + sayfa(a) + '">' + kac(a.ad) + '</a></h4><p>' + kac(a.lead) + '</p><p class="ap-kim">' + ik('user-tie') + ' Antrenör: ' + antrenorAdi(a) + '</p>'
      + '<div class="hub-foot"><span>' + kac(a.seviye) + ' · ' + kac(a.erisim) + '</span><span class="go">İncele ' + ik('arrow-right') + '</span></div></div></div>';
  }
  /* Kartlar ızgaranın sonuna eklenir; hazır program kartlarına dokunulmaz */
  function kartlar() {
    [['libGrid', listeKarti], ['pmGrid', merkezKarti]].forEach(function (x) {
      var g = document.getElementById(x[0]); if (!g || !K) return;
      Array.prototype.forEach.call(g.querySelectorAll('[data-antrenor-program]'), function (e) { e.remove(); });
      g.insertAdjacentHTML('beforeend', yayin.map(x[1]).join(''));
    });
  }

  function atananKart(t) {
    var p = K.bul(t.id); if (!p) return '';
    var devam = t.durum === 'devam', yuzde = Math.round(t.hafta / p.hafta * 100);
    return '<div class="kart dolgulu ap-atanan" data-atanan="' + p.slug + '"><a class="ap-gorsel" href="' + p.href + '" tabindex="-1" aria-hidden="true"><span data-kapak-atanan data-kapak="' + p.slug + '" data-kapak-tip="' + p.tip + '"></span></a><div class="ap-ic">'
      + '<div class="ozet-bas"><h3>' + kac(p.ad) + '</h3><span class="rozet ' + (devam ? 'olumlu' : 'pasif') + '">' + (devam ? 'Devam ediyor' : 'Tamamlandı') + '</span></div>'
      + '<p class="ap-alt">Antrenör: <a href="antrenor-detay-v1.html?slug=' + p.antrenor.id + '">' + kac(p.antrenor.ad) + '</a> · Başlangıç ' + t.baslangic + '</p>'
      + '<div class="paket-ozellikler"><span>' + ik('signal') + ' ' + kac(p.seviye) + '</span><span>' + ik('calendar-day') + ' ' + p.hafta + ' hafta</span><span>' + ik('repeat') + ' Haftada ' + p.gunHafta + ' gün</span><span>' + ik('house') + ' ' + kac(p.ekipmanlar.etiket) + '</span></div>'
      + '<div class="ap-ilerleme"><span><b>' + t.hafta + '</b> / ' + p.hafta + ' hafta</span><div class="olcer hap" role="img" aria-label="' + p.hafta + ' haftanın ' + t.hafta + '. haftası"><span style="width:' + yuzde + '%"></span></div></div>'
      + '<p class="kart-eylem"><a class="dugme hayalet kucuk" href="' + p.href + '">Programı Gör</a></p></div></div>';
  }
  function atananlar() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-atanan-programlar]'), function (el) { if (K) el.innerHTML = ATAMA.map(atananKart).join(''); });
  }

  kur(); atananlar(); kartlar(); kapaklar();
  /* panel başka sekmede kapağı değiştirince sayfa yenilenmeden güncellenir */
  kok.addEventListener('storage', function (e) {
    if (e.key === PROGRAM || e.key === null) { kur(); atananlar(); kartlar(); document.dispatchEvent(new CustomEvent('fit-antrenor-program')); }
    if (e.key === KAPAK || e.key === PROGRAM || e.key === null) kapaklar();
  });
  kok.addEventListener('pageshow', function (e) { if (e.persisted) kapaklar(); });
  kok.FIT_ANTRENOR_PROGRAM = { kapak: kapak, kapaklar: kapaklar, bul: function (s) { return K && (K.bul(s) || yayin.filter(function (a) { return a.adres && a.adres === s; }).map(function (a) { return K.bul(a.slug); })[0]) || null; }, yayindaDegil: function (id) { return !(K && K.bul(id)) && !!al(depo(PROGRAM), id); } };
})(window);
