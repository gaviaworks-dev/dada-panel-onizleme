/* Madde 85 · uzmanın (antrenör, diyetisyen) gönderdiği programın onayı. Fit ve Diet admin aynı dosyayı kullanır.
   Her sayfada erken.js yükler (menü rozeti). Program listesi, program formu ve yetki sayfasında ayrıca tek satır: <script src="…/program-onay.js"></script>, bilesen.js'ten ÖNCE (satır ve alanlar çekirdek kurulmadan yazılır, form temiz açılır).
   Liste    moduller/program/index.html: "Onay bekleyen" sekmesi ve uzman satırları. Form: ?onay=<şablon kimliği>. Yetki: cekirdek/kimlik-yetki/index.html
   Kayıt    localStorage dadaProgram:<marka> (biçim: program-sozlesme.md), kapak dadaKapak:<marka>. Yalnız durum, karar ve onayli yazılır.
   Kendi    dadaProgramOnay:<marka> = { yetki:[rol], hareket:[…], geri:{id:…}, ornek:{id:…} }. Örnek kaydın kararı gerçek kayda karışmaz.
   Kayıttan gelen her değer metin olarak yazılır. */
(function(){
  'use strict';
  if (window.kbProgramOnay) return;
  var tema = document.querySelector('link[data-tema]'), DIET = /dadadiet/.test(tema ? tema.getAttribute('href') : ''), MR = DIET ? 'diet' : 'fit';
  var C = DIET
    ? { uzman: 'Diyetisyen', site: 'Dada Diet', ad: 'ad', spot: 'ozet', form: 'programlar-n-duzenle.html', rol: { super: ['super'], gyy: ['gyy'], editor: ['editor'], 'kat-ed': ['kat-ed'], sosyal: ['sosyal'], analist: ['analist'] }, profil: function(){ return '../diyetisyen/index.html'; } }
    : { uzman: 'Antrenör', site: 'DadaFit', ad: 'program-adi', spot: 'kart-ozeti', form: 'program.html', rol: { super: ['super'], icerik: ['gyy', 'editor'], destek: ['destek'], finans: ['finans'], sosyal: ['sosyal'], okur: ['analist'] }, profil: function(s){ return '../../../fit-site/antrenor-detay-v1.html?slug=' + encodeURIComponent(s); } };
  var K_KAYIT = 'dadaProgram:' + MR, K_KAPAK = 'dadaKapak:' + MR, K_BIZ = 'dadaProgramOnay:' + MR, IZIN = 'program-onay', SAYFA = 'program.programlar';
  var DURUM = { 'onay-bekliyor': ['Onay bekliyor', 'wait'], 'duzeltme-istendi': ['Düzeltme istendi', 'warm'], 'reddedildi': ['Reddedildi', 'off'], 'yayinda': ['Yayında', 'ok'], 'yayindan-kaldirildi': ['Yayından kaldırıldı', 'off'] };
  var KARAR = { onay: 'Onaylandı', duzeltme: 'Düzeltme istendi', ret: 'Reddedildi' };

  /* ---------- küçük yardımcılar ---------- */
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function kucuk(x){ return tz(x).toLocaleLowerCase('tr'); }
  function nesne(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function var_(o, k){ return nesne(o) && Object.prototype.hasOwnProperty.call(o, k); }
  function el(t, c, y){ var e = document.createElement(t); if (c) e.className = c; if (y != null) e.textContent = y; return e; }
  function ikon(c){ var i = el('i', 'fa-solid ' + c); i.setAttribute('aria-hidden', 'true'); return i; }
  function dugme(c, ik, y, is){ var b = el('button', c); b.type = 'button'; if (ik) b.appendChild(ikon(ik)); b.appendChild(el('span', '', y)); b.addEventListener('click', is); return b; }
  function bag(c, ik, y, h){ var a = el('a', c); a.href = h; if (ik) a.appendChild(ikon(ik)); if (y) a.appendChild(document.createTextNode(y)); return a; }
  function iki(n){ return ('0' + n).slice(-2); }
  function tarih(z){ var d = new Date(z); return !z || isNaN(d) ? '' : iki(d.getDate()) + '.' + iki(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + iki(d.getHours()) + '.' + iki(d.getMinutes()); }
  function metni(h){ var d = new DOMParser().parseFromString(String(h == null ? '' : h).replace(/<\/(p|li|h\d|div)>|<br\s*\/?>/gi, '$&\n'), 'text/html'); return d.body.textContent.split('\n').map(tz).filter(Boolean); }
  function sayi(n){ return typeof n === 'number' && isFinite(n) ? n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) : tz(n); }
  function esit(a, b){ return JSON.stringify(a == null ? '' : a) === JSON.stringify(b == null ? '' : b); }

  /* ---------- depo ---------- */
  function oku(k){ try { var v = JSON.parse(localStorage.getItem(k) || '{}'); return nesne(v) ? v : {}; } catch (e) { return {}; } }
  function yaz(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { window.kbBildir('Kaydedilemedi: tarayıcının depolama alanı dolu ya da kapalı', null, 'hata'); return false; } }
  function biz(){ var b = oku(K_BIZ); if (!Array.isArray(b.hareket)) b.hareket = []; ['geri', 'ornek'].forEach(function(k){ if (!nesne(b[k])) b[k] = {}; }); return b; }

  /* panelde bulunan şablonlardan örnek: hiç gönderim yokken liste boş görünmesin */
  var SA = { id: 'selin-aksoy', ad: 'Selin Aksoy' };
  function eg(ad, set, tek, din, not_){ return { slug: '', ad: ad, bolum: 'ana-hareketler', set: set, 'hedef-turu': typeof tek === 'number' ? 'tekrar' : 'sure', tekrar: typeof tek === 'number' ? { enaz: tek, encok: tek } : null, sure: typeof tek === 'number' ? null : { deger: tek[0], birim: tek[1] }, dinlenme: { deger: din, birim: 'sn' }, taraf: null, not: not_ || '' }; }
  function km(ad, m, o, kc, alt){ return { tur: 'besin', ad: ad, miktar: m, olcu: o, kcal: kc, protein: null, karb: null, yag: null, lif: null, alternatif: alt || '', not: '' }; }
  function evde(son){ return [{ 'gun-basligi': '1. gün', gun: null, 'gun-tipi': 'antrenman', hafta: null, 'calisan-bolge': '', 'tahmini-sure-dk': null, 'gun-aciklamasi': '', egzersizler: [eg('Kutu Squat', 3, 10, 60, 'Kontrollü iniş'), eg('Şınav (dizler yerde)', 3, 8, 60), eg('Glute Bridge', 3, son ? 12 : 10, 45, 'Tepede 2 sn bekle')].concat(son ? [eg('Plank', 3, [30, 'sn'], 45)] : []) }]; }
  function dengeli(son){ return [{ gun: 1, baslik: '1. gün', ogunler: [{ ogun: 'kahvalti', saat: '', kalemler: [km('Yumurta (haşlanmış)', 2, 'adet (100 g)', 155), km('Tam Buğday Ekmeği', 50, 'g', 129, son ? 'Yulaf Ekmeği · 50 g' : '')] }, { ogun: 'ogle', saat: '', kalemler: [km('Mercimek Çorbası', 1, 'porsiyon', 180)] }] }]; }
  var ORNEK = DIET ? {
    'ofis-calisani-ogun-duzeni': { durum: 'onay-bekliyor', sahip: SA, gonderim: '2026-12-18T10:05:00', alan: { ad: 'Ofis Çalışanı Öğün Düzeni', ozet: 'İş gününe uyan, günde dört öğünlük düzen.', yasam: ['Ofis Çalışanı'], ihtiyac: ['İşe Götürülebilir'], hafta: 1, gun: 7 }, gunler: [] },
    'dengeli-baslangic-plani': { durum: 'onay-bekliyor', sahip: SA, gonderim: '2026-12-17T16:20:00', alan: { ad: 'Dengeli Başlangıç Planı', ozet: 'Pratik, ekonomik, günde üç ana iki ara öğün. Dengeli tabak düzenini adım adım öğretir.', hedef: ['Dengeli Beslenme'], ihtiyac: ['Pratik Öğünler', 'Ekonomik Beslenme'], hafta: 1, gun: 7 }, gunler: dengeli(true),
      onayli: { zaman: '2026-12-05T11:00:00', alan: { ad: 'Dengeli Başlangıç Planı', ozet: 'Günde üç ana iki ara öğün. Dengeli tabak düzenini öğretir.', hedef: ['Dengeli Beslenme'], ihtiyac: ['Pratik Öğünler'], hafta: 1, gun: 7 }, gunler: dengeli(false) } }
  } : {
    'masa-basi-mobilite': { durum: 'onay-bekliyor', sahip: SA, gonderim: '2026-12-18T10:05:00', alan: { 'program-adi': 'Masa Başı Mobilite', 'kart-ozeti': 'Masa başında çalışanlar için her gün 15 dakikalık hareket.', seviye: '1', hedef: ['Mobilite'], 'seans-suresi-dk': 15, 'sure-hafta': 3, 'haftada-kac-gun': 7 }, gunler: [] },
    'evde-ilk-adim-ekipmansiz-guc': { durum: 'onay-bekliyor', sahip: SA, gonderim: '2026-12-17T16:20:00', alan: { 'program-adi': 'Evde İlk Adım: Ekipmansız Güç', 'kart-ozeti': 'Evde, ekipmansız, haftada üç gün. Temel hareket kalıplarını güvenle öğretir.', seviye: '1', ekipman: 'ekipmansiz', hedef: ['Güç', 'Başlangıç'], 'sure-hafta': 4, 'haftada-kac-gun': 3 }, gunler: evde(true),
      onayli: { zaman: '2026-12-05T11:00:00', alan: { 'program-adi': 'Evde İlk Adım: Ekipmansız Güç', 'kart-ozeti': 'Evde, ekipmansız, haftada üç gün.', seviye: '1', ekipman: 'ekipmansiz', hedef: ['Güç'], 'sure-hafta': 4, 'haftada-kac-gun': 3 }, gunler: evde(false) } }
  };
  function gercek(){ var D = oku(K_KAYIT), S = {}; Object.keys(D).forEach(function(id){ if (nesne(D[id]) && D[id].ozel !== true) S[id] = D[id]; }); return S; }
  function gonderilmis(r){ return r.durum === 'onay-bekliyor' || r.durum === 'duzeltme-istendi' || r.durum === 'yayinda' || r.durum === 'yayindan-kaldirildi' || (r.durum === 'taslak' && nesne(r.karar) && r.karar.sonuc === 'ret'); }
  function hepsi(){ /* [{id, r, ornek}] */
    var G = gercek(), L = Object.keys(G).filter(function(id){ return gonderilmis(G[id]); }).map(function(id){ return { id: id, r: G[id], ornek: false }; });
    if (!L.length) { var o = biz().ornek; L = Object.keys(ORNEK).map(function(id){ var r = JSON.parse(JSON.stringify(ORNEK[id])); if (nesne(o[id])) Object.keys(o[id]).forEach(function(k){ r[k] = o[id][k]; }); return { id: id, r: r, ornek: true }; }); }
    return L.sort(function(a, b){ return String(b.r.gonderim || '').localeCompare(String(a.r.gonderim || '')); });
  }
  function bul(id){ return hepsi().filter(function(x){ return x.id === id; })[0] || null; }
  function durumu(r){ return r.durum === 'taslak' ? 'reddedildi' : r.durum; }
  function bekleyen(){ return hepsi().filter(function(x){ return x.r.durum === 'onay-bekliyor'; }).length; }
  function alanlar(r){ return nesne(r.alan) ? r.alan : {}; }
  function adi(x){ return tz(alanlar(x.r)[C.ad]) || 'Adsız program'; }
  function sahibi(r){ return nesne(r.sahip) && tz(r.sahip.ad) || 'Adı kayıtta yok'; }
  function onayliAlan(r){ return nesne(r.onayli) ? (nesne(r.onayli.alan) ? r.onayli.alan : null) : null; }
  function gorsel(k){ return nesne(k) && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(k.url || '') ? { url: k.url, alt: tz(k.alt), ad: tz(k.ad) } : null; }
  function kapagi(x){ return gorsel(oku(K_KAPAK)[x.id]); }
  /* onayliKapak anahtarı yalnız sitedeki kapak değişmişken vardır; null = onaylı hâlde kapak yoktu */
  function kapakDegisti(r){ return var_(r, 'onayliKapak'); }
  function degisiklik(r){ return !!onayliAlan(r) || kapakDegisti(r); }

  /* ---------- yetki ---------- */
  function rol(){ return document.documentElement.dataset.rol || 'super'; }
  function yetkililer(){ var y = oku(K_BIZ).yetki; return ['super'].concat(Array.isArray(y) ? y.filter(function(x){ return x !== 'super'; }) : []); }
  function yetkili(){ return yetkililer().indexOf(rol()) > -1; }
  function kisi(){ var p = ((window.PANEL || {}).personalar || {})[rol()] || {}; return tz(p.ad) || 'Panel kullanıcısı'; }

  /* ---------- karar ---------- */
  function kaydet(x, degis){ /* kaydı yazmadan hemen önce yeniden okur */
    if (x.ornek) { var b = biz(); b.ornek[x.id] = Object.assign({}, b.ornek[x.id], degis); return yaz(K_BIZ, b); }
    var D = oku(K_KAYIT), r = D[x.id]; if (!nesne(r)) return false;
    Object.keys(degis).forEach(function(k){ if (degis[k] === undefined) delete r[k]; else r[k] = degis[k]; }); return yaz(K_KAYIT, D);
  }
  function harekete(x, islem, not_, geri){ var b = biz(); b.hareket.unshift({ id: x.id, ad: adi(x), islem: islem, not: not_ || '', kim: kisi(), zaman: new Date().toISOString() }); b.hareket = b.hareket.slice(0, 200); if (geri) b.geri[x.id] = geri; else delete b.geri[x.id]; return yaz(K_BIZ, b); }
  function kararVer(id, sonuc, not_){
    var x = bul(id); if (!x || x.r.durum !== 'onay-bekliyor') { window.kbBildir('Bu program artık onay beklemiyor; sayfayı yenileyin', null, 'uyari'); return false; }
    if (!yetkili()) { window.kbBildir('Program onayı yetkin yok', null, 'uyari'); return false; }
    var r = x.r, z = new Date().toISOString(), d = { durum: sonuc === 'onay' ? 'yayinda' : sonuc === 'duzeltme' ? 'duzeltme-istendi' : 'taslak', karar: { sonuc: sonuc, not: not_ || '', kim: kisi(), zaman: z } };
    var geri = { durum: r.durum, karar: r.karar || null, onayli: r.onayli || null, gonderim: r.gonderim || '', zaman: z };
    if (sonuc === 'onay') { d.onayli = { alan: r.alan, gunler: r.gunler, zaman: z }; if (kapakDegisti(r)) { geri.kapak = true; eskiKapak(id, { k: r.onayliKapak, zaman: z }); d.onayliKapak = undefined; } }
    return kaydet(x, d) && harekete(x, KARAR[sonuc], not_, geri);
  }
  /* eski kapak geri alma için yalnız bu oturumda durur: kalıcı alan kapaklara kalsın */
  function eskiKapak(id, v){ var k = K_BIZ + ':kapak:' + id; try { if (v) sessionStorage.setItem(k, JSON.stringify(v)); return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function geriKapak(x, g){ var k = g.kapak ? eskiKapak(x.id) : null; return k && k.zaman === g.zaman ? k : null; }
  function geriVar(x){ var g = biz().geri[x.id]; return nesne(g) && nesne(x.r.karar) && x.r.karar.zaman === g.zaman && (x.r.gonderim || '') === g.gonderim && x.r.durum !== 'onay-bekliyor' ? g : null; }
  function geriAl(id){
    var x = bul(id), g = x && geriVar(x); if (!g) { window.kbBildir('Karar geri alınamıyor; program sonradan değişmiş', null, 'uyari'); return false; }
    if (!yetkili()) { window.kbBildir('Program onayı yetkin yok', null, 'uyari'); return false; }
    var d = { durum: g.durum, karar: g.karar, onayli: g.onayli || null }, k = geriKapak(x, g); if (k) d.onayliKapak = k.k; return kaydet(x, d) && harekete(x, 'Karar geri alındı', '', null);
  }

  /* ---------- onay penceresi (64'teki düzen: ad, eski → yeni, gerekçe) ---------- */
  var EK = null;
  function temizle(){ if (EK) { EK.remove(); EK = null; } }
  function satir(dl, ad, eski, yeni){ var d = el('div'), v = el('dd'); if (eski != null) { v.appendChild(document.createTextNode(eski || 'Boş')); var i = el('i', 'fa-solid fa-arrow-right'); i.setAttribute('role', 'img'); i.setAttribute('aria-label', 'yeni değer'); v.appendChild(i); } v.appendChild(document.createTextNode(yeni || 'Boş')); d.appendChild(el('dt', '', ad)); d.appendChild(v); dl.appendChild(d); return d; }
  function sor(o){
    temizle(); window.kbOnay({ ikon: o.ikon, tehlike: !!o.tehlike, baslik: o.baslik, metin: '', evet: o.evet, vazgec: 'Vazgeç', evetIs: function(){ var t = EK && EK.querySelector('textarea'), n = t ? tz(t.value) : ''; temizle(); o.is(n); } });
    var k = $('.sa-modal'), dl = el('dl', 'po-liste'); EK = el('div', 'po-ek'); o.satirlar.forEach(function(s){ satir(dl, s[0], s[1], s[2]); }); EK.appendChild(dl);
    if (o.gerekce) {
      var f = el('div', 'frow'), l = el('label', '', 'Gerekçe '), t = el('textarea', 'ftext'), h = el('div', 'ferr'); l.htmlFor = t.id = 'poGerekce'; var y = el('span', 'zorunlu', '*'); l.appendChild(y);
      t.rows = 3; t.maxLength = 500; t.setAttribute('data-duz', ''); t.setAttribute('aria-required', 'true'); h.setAttribute('role', 'alert'); h.appendChild(ikon('fa-circle-exclamation')); h.appendChild(el('span', '', 'Gerekçe yazın.'));
      f.appendChild(l); f.appendChild(t); f.appendChild(el('span', 'fhint', o.gerekce)); f.appendChild(h); EK.appendChild(f); t.addEventListener('input', function(){ f.classList.remove('has-error'); t.removeAttribute('aria-invalid'); });
    }
    k.insertBefore(EK, k.querySelector('.sa-modal-acts')); if (o.gerekce) EK.querySelector('textarea').focus();
  }
  window.addEventListener('click', function(e){
    if (!EK || !e.target.closest) return; if (e.target.closest('.sa-modal [data-onay-hayir]') || e.target.matches('.sa-modal-ov')) { setTimeout(temizle, 0); return; }
    if (!e.target.closest('.sa-modal [data-onay-evet]')) return; var t = EK.querySelector('textarea');
    if (t && !tz(t.value)) { e.preventDefault(); e.stopImmediatePropagation(); t.closest('.frow').classList.add('has-error'); t.setAttribute('aria-invalid', 'true'); t.focus(); }
  }, true);
  function kararSor(id, sonuc, sonra){
    var x = bul(id); if (!x) return; var r = x.r, u = kucuk(C.uzman), S = [['Program', null, adi(x)], [C.uzman, null, sahibi(r)]], yeni = { onay: 'Yayında', duzeltme: 'Düzeltme istendi', ret: 'Taslak' }[sonuc]; S.push(['Durum', 'Onay bekliyor', yeni]);
    if (sonuc === 'onay') S.push(['Bildirimler', null, 'Seçilenler onaydan sonra gönderilecek']); else if (degisiklik(r)) S.push(['Sitede', null, 'Son onaylı hâl kalır']);
    sor({ ikon: { onay: 'fa-check', duzeltme: 'fa-pen', ret: 'fa-xmark' }[sonuc], tehlike: sonuc === 'ret', baslik: { onay: degisiklik(r) ? 'Değişiklikler yayına alınsın mı?' : 'Program yayına alınsın mı?', duzeltme: 'Düzeltme istensin mi?', ret: 'Program reddedilsin mi?' }[sonuc], evet: { onay: 'Onayla', duzeltme: 'Düzeltme İste', ret: 'Reddet' }[sonuc], satirlar: S,
      gerekce: sonuc === 'onay' ? '' : 'Bu yazıyı ' + u + ' görür.', is: function(n){ if (kararVer(id, sonuc, n)) { window.kbBildir({ onay: 'Program onaylandı', duzeltme: 'Düzeltme istendi', ret: 'Program reddedildi' }[sonuc], function(){ if (geriAl(id)) sonra(); }); sonra(); } } });
  }

  /* ---------- menü rozeti ---------- */
  function rozet(){ var n = bekleyen(); $$('.sa-mlink[data-sayfa="' + SAYFA + '"]').forEach(function(a){ var s = $('.pl-cnt[data-po-say]', a); if (!n) { if (s) s.remove(); return; } if (!s) { s = el('span', 'pl-cnt'); s.setAttribute('data-po-say', ''); a.appendChild(s); } s.textContent = n; s.setAttribute('aria-label', n + ' program onay bekliyor'); s.title = n + ' program onay bekliyor'; }); }

  /* ---------- liste ---------- */
  function hucre(th, x, sinif){ /* sütun adına göre; bilinmeyen sütun boş kalır */
    var a = alanlar(x.r), h = kucuk(th.textContent), td = el('td', sinif), s = function(t){ if (!t && HAZIR) td.classList.add('m-yok'); td.appendChild(el('span', 'kb-kisa', t || '—')); };
    var hf = tz(a['sure-hafta'] || a.hafta), gn = tz(a['haftada-kac-gun'] || a.gun), kr = [hf && hf + ' hafta', gn && 'haftada ' + gn + ' gün'].filter(Boolean).join(' · ');
    if (h === 'süre' || h === 'kurgu') s(kr); else if (h === 'seviye') { var sv = tz(a.seviye), M = { '1': 'Başlangıç', '2': 'Orta', '3': 'İleri' }; s(M[sv] || sv); } else if (h === 'zorluk') s(tz(a.seviye)); else if (h === 'hedef') s(tz([].concat(a.hedef || [])[0]));
    else if (h === 'durum') { var d = DURUM[durumu(x.r)] || ['—', 'off']; td.classList.remove('kb-gizle-t'); td.appendChild(el('span', 'pstat ' + d[1], d[0])); if (x.r.durum === 'onay-bekliyor' && degisiklik(x.r)) td.appendChild(el('span', 'kb-alt-not', 'Yayındaki programda değişiklik')); }
    else if (h === 'son güncelleme') td.appendChild(el('span', 'kb-tarih', tarih(nesne(x.r.karar) && x.r.karar.zaman || x.r.gonderim) || '—')); else s(''); return td;
  }
  var HAZIR = false, HUCRE = []; /* panelin ham satırındaki hücre sınıfları; telefondaki yerleri (m-alt, m-durum, m-eylem) sayfada hazırsa alınır, değilse çekirdek verir */
  function satirKur(T, x){
    var tr = el('tr', 'po-satir'), ad = adi(x), git = C.form + '?onay=' + encodeURIComponent(x.id), d = durumu(x.r), u = C.uzman + ': ' + sahibi(x.r), g = 'Gönderim: ' + (tarih(x.r.gonderim) || 'tarih yok');
    tr.setAttribute('data-satir', 'uzman-' + x.id); tr.setAttribute('data-durum', d); tr.setAttribute('data-baslik', ad); tr.setAttribute('data-href', git); tr.setAttribute('data-uzman', uzmanKod(x.r)); tr.setAttribute('data-ara', [ad, u, (DURUM[d] || [''])[0], tz(alanlar(x.r)[C.spot])].join(' '));
    var sinif = function(i, th){ return HUCRE[i] == null ? th.className : HUCRE[i]; };
    $$('th', T.tHead).forEach(function(th, i, L){
      if (th.classList.contains('kb-sec-hucre')) { tr.appendChild(el('td', 'kb-sec-hucre')); return; } /* toplu işlemler uzmanın programına uygulanmaz */
      if (i === L.length - 1) { var e = el('td', sinif(i, th)), k = el('div', 'row-acts'), a = bag('ia-btn', x.r.durum === 'onay-bekliyor' ? 'fa-clipboard-check' : 'fa-eye', '', git); a.title = x.r.durum === 'onay-bekliyor' ? 'İncele' : 'Görüntüle'; a.setAttribute('aria-label', a.title + ': ' + ad); k.appendChild(a); e.appendChild(k); tr.appendChild(e); return; }
      if (!th.classList.contains('kb-ana')) { tr.appendChild(hucre(th, x, sinif(i, th))); return; }
      var td = el('td', 'kb-ana'), c = el('div', 'rcp-cell'), t = el('span', 'rcp-thumb'), q = el('div', 'rcp-id'), n = el('div', 'rcp-name', ad), y = el('div', 'rcp-by po-kaynak'), kp = kapagi(x);
      if (kp) { t.style.backgroundImage = 'url("' + kp.url + '")'; t.style.backgroundSize = 'cover'; } else t.appendChild(ikon(DIET ? 'fa-clipboard-list' : 'fa-calendar-check')); n.title = ad; y.appendChild(el('b', '', u)); y.appendChild(el('span', '', g)); q.appendChild(n); q.appendChild(y); c.appendChild(t); c.appendChild(q); td.appendChild(c); tr.appendChild(td);
    });
    return tr;
  }
  function uzmanKod(r){ return 'u-' + kucuk(nesne(r.sahip) && r.sahip.id || sahibi(r)).replace(/\s+/g, '-'); }
  function suzgec(L){ /* süzgeç çubuğundaki ilk seçimin eşi: "Antrenör: Tümü" */
    var o = $('.filter-bar .kb-secim[data-suz]', L); if (!o) return null; var s = o.cloneNode(true), b = $('.kb-secim-btn', s), m = $('.kb-secim-menu', s); s.setAttribute('data-suz', 'uzman'); s.setAttribute('data-deger', ''); $('.ks-etk', s).textContent = C.uzman + ':'; $('.ks-deger', s).textContent = 'Tümü'; m.id = 'poUzman'; b.setAttribute('data-acilir', 'poUzman');
    var son = $$('.filter-bar .kb-secim[data-suz]', L).pop(); son.parentNode.insertBefore(s, son.nextSibling); return $('.kb-secim-liste', s); }
  function suzgecDoldur(K){ if (!K) return; var G = {}, S = [['', 'Tümü']], es = JSON.stringify; hepsi().forEach(function(x){ G[uzmanKod(x.r)] = sahibi(x.r); }); Object.keys(G).sort(function(a, b){ return G[a].localeCompare(G[b], 'tr'); }).forEach(function(k){ S.push([k, G[k]]); }); S.push(['panel', C.site + ' programları']); if (K._po === es(S)) return; K._po = es(S);
    var P = $('fieldset[data-suz="uzman"]'); /* çekirdek süzgeci Filtreler penceresine taşıdıktan sonra */
    if (P) { S.forEach(function(s){ if (!s[0] || $$('input', P).some(function(i){ return i.value === s[0]; })) return; var l = el('label', 'kb-secenek'), i = el('input'); i.type = 'checkbox'; i.value = s[0]; l.appendChild(i); l.appendChild(el('span', '', s[1])); P.insertBefore(l, P.lastElementChild); }); return; }
    K.textContent = ''; S.forEach(function(s){ var b = el('button', '', s[1]); b.type = 'button'; b.setAttribute('data-deger', s[0]); b.setAttribute('data-ad', s[1]); K.appendChild(b); }); }
  function liste(L){
    var T = $('table', L), B = $('tbody[data-satirlar]', L), U = $('.kb-liste-ust .chips', L); if (!T || !B || !U) return;
    var c = el('button', 'chip', 'Onay bekleyen'), y = $('[data-sekme="yayinda"]', U); c.type = 'button'; c.setAttribute('role', 'tab'); c.setAttribute('aria-selected', 'false'); c.setAttribute('data-sekme', 'onay-bekliyor'); c.appendChild(el('span', 'ch-cnt', '0')); U.insertBefore(c, y || null);
    $$('tr[data-satir]', B).forEach(function(r){ r.setAttribute('data-uzman', 'panel'); }); var SZ = suzgec(L), or = $('tr[data-satir]', B); HAZIR = !!T.closest('[data-v3-liste]'); HUCRE = or ? Array.prototype.map.call(or.cells, function(c){ return HAZIR ? c.className : tz(c.className.replace(/(^|\s)m-[\w-]+/g, ' ')); }) : [];
    function kur(){ suzgecDoldur(SZ); $$('tr.po-satir', B).forEach(function(r){ r.remove(); }); var f = document.createDocumentFragment(); hepsi().forEach(function(x){ f.appendChild(satirKur(T, x)); }); B.insertBefore(f, B.firstChild); }
    kur(); yenileIs.push(function(){ kur(); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); });
  }

  /* ---------- form: alan okuma ve yazma (çekirdek kurulmadan, ham sayfaya) ---------- */
  function secenekler(s){ return $$('.kb-secim-liste [data-deger]', s); }
  function secenek(s, v){ v = tz(v); var L = secenekler(s); return L.filter(function(b){ return v && b.getAttribute('data-deger') === v; })[0] || L.filter(function(b){ return v && kucuk(b.getAttribute('data-ad') || b.textContent) === kucuk(v); })[0] || null; }
  function secYaz(s, v, ad){ var b = secenek(s, v) || secenek(s, ad), l = $('.ks-deger', s); v = tz(v); s.setAttribute('data-deger', b ? b.getAttribute('data-deger') : v); v = v || tz(ad); s.classList.toggle('is-dolu', !!v); secenekler(s).forEach(function(x){ x.classList.toggle('is-sec', x === b && !!v); }); if (l) l.textContent = b && v ? b.getAttribute('data-ad') || tz(b.textContent) : tz(ad) || v || s.getAttribute('data-bos') || 'Seçin'; }
  function acik(v){ return v === true || v === 1 || v === '1' || v === 'true' || v === 'acik'; }
  var SAY = 0;
  function kimlik(B){ var y = {}, n = 'po' + (++SAY); $$('[id]', B).forEach(function(e){ y[e.id] = e.id + '-' + n; e.id = y[e.id]; }); $$('[for],[aria-controls],[aria-labelledby],[data-acilir],[data-blok-ekle]', B).forEach(function(e){ ['for', 'aria-controls', 'aria-labelledby', 'data-acilir', 'data-blok-ekle'].forEach(function(a){ var v = e.getAttribute(a) || '', d = v.charAt(0) === '#' ? '#' : ''; if (v && y[v.slice(d.length)]) e.setAttribute(a, d + y[v.slice(d.length)]); }); }); $$('input[type=radio]', B).forEach(function(r){ r.name += '-' + n; }); }
  function ic(B, s){ return $$(s, B).filter(function(x){ return x.closest('.kb-blok') === B && !x.closest('template'); }); }
  function blokYaz(K, L){
    var kap = $(':scope > .kbl-liste', K), sb = $(':scope > template[data-blok-sablon]', K); if (!kap || !sb) return; $$(':scope > .kb-blok', kap).forEach(function(b){ b.remove(); });
    (Array.isArray(L) ? L : L ? [L] : []).forEach(function(o){
      var B = sb.content.firstElementChild.cloneNode(true); kimlik(B); if ($(':scope > .kbl-bas [data-blok-katla]', B)) B.classList.add('is-kapali'); kap.appendChild(B);
      if (!nesne(o)) { var i = ic(B, '[data-ozet-baslik]')[0] || ic(B, 'textarea,input')[0]; if (i) yazAlan(i, o); ic(B, '[data-bloklar]').forEach(function(k){ blokYaz(k, []); }); return; }
      var A = ic(B, '[data-alan-id]'), kalan = [], dizi = [];
      A.forEach(function(e){ yazAlan(e, ''); }); Object.keys(o).forEach(function(k){ var e = A.filter(function(x){ return kisaAd(x.getAttribute('data-alan-id')) === kisaAd(k); })[0]; if (e && !(Array.isArray(o[k]) && nesne(o[k][0]))) yazAlan(e, o[k]); else if (Array.isArray(o[k])) dizi.push(o[k]); else kalan.push(o[k]); });
      ic(B, '[data-bloklar]').forEach(function(k, n){ blokYaz(k, dizi[n] || []); });
    });
    var b = $(':scope > .kbl-bos', K); if (b) b.hidden = !!$(':scope > .kb-blok', kap);
  }
  function kisaAd(k){ var m = /\[([^\[\]]+)\]$/.exec(k) || /\.([^.]+)$/.exec(k); return m && m[1] ? m[1] : k.replace(/\[\]$/, ''); }
  function yazAlan(e, v){
    if (e.matches('[data-bloklar]')) { blokYaz(e, v); return; }
    if (e.matches('[data-ft-gorsel]')) return; /* kapak ayrı */
    if (e.matches('.kb-secenek-grup')) { var V = [].concat(v == null ? [] : v).map(kucuk); $$('input', e).forEach(function(i){ var on = V.indexOf(kucuk(i.value)) > -1 || V.indexOf(kucuk(i.closest('label').textContent)) > -1; i.checked = on; i.toggleAttribute('checked', on); }); return; }
    if (e.matches('.kb-secim')) { if (nesne(v)) secYaz(e, v.deger, v.ad); else secYaz(e, Array.isArray(v) ? v[0] : v); return; }
    if (e.matches('[data-bagla]')) { e.setAttribute('data-deger', [].concat(v == null ? [] : Array.isArray(v) ? v : String(v).split('|')).map(tz).filter(Boolean).join('|')); return; }
    if (e.matches('.kb-tarih-sec')) { e.setAttribute('data-deger', tz(v)); return; }
    if (e.matches('.kb-editor')) { var a = $('.ke-alan', e); if (a) { a.textContent = ''; var P = metni(v); (P.length ? P : ['']).forEach(function(t){ a.appendChild(el('p', '', t)); }); } return; }
    if (e.matches('input[type=checkbox]')) { e.checked = acik(v); e.toggleAttribute('checked', e.checked); return; }
    if (e.matches('input,textarea')) { var t = v == null || nesne(v) ? '' : typeof v === 'number' ? (e.type === 'number' ? String(v) : sayi(v)) : Array.isArray(v) ? v.map(tz).join(', ') : metni(v).join('\n'); e.value = t; if (e.matches('input')) e.setAttribute('value', t); else e.textContent = t; }
  }
  function blokAdi(K){ var t = $(':scope > template[data-blok-sablon]', K), x = t && $('[data-alan-id*="__OGE__"]', t.content); return K.getAttribute('data-alan-id') || (x ? x.getAttribute('data-alan-id').split(/[.\[]/)[0] : ''); }
  function formAlanlari(M){ /* [{k, e, n}] aynı ad tekrar ederse n kaçıncı olduğu */
    var S = {}, L = []; $$('.form-layout [data-alan-id], .form-layout [data-bloklar]', M).forEach(function(e){ if (e.closest('template') || e.parentElement.closest('.kb-blok')) return; var k = e.matches('[data-bloklar]') ? blokAdi(e) : kisaAd(e.getAttribute('data-alan-id')); if (!k) return; S[k] = (S[k] || 0) + 1; L.push({ k: k, e: e, n: S[k] - 1 }); }); L.forEach(function(x){ x.cok = S[x.k] > 1; }); return L; }
  function al(A, k){ return var_(A, k) ? A[k] : var_(A, k + '[]') ? A[k + '[]'] : undefined; }
  function etiket(e){ if (e.matches('[data-ft-gorsel]')) return 'Kapak görseli'; var s = e.closest('.toggle-row') && $('span', e.closest('.toggle-row')), r = e.closest('.frow,.sc-field'), l = s || r && $('label:not(.kb-secenek):not(.toggle),.flabel', r); if (e.matches('[data-bloklar]')) { var h = e.closest('.form-sec') && $('.form-sec-tt', e.closest('.form-sec')); if (h) return tz(Array.prototype.filter.call(h.childNodes, function(n){ return n.nodeType === 3; }).map(function(n){ return n.data; }).join('')); }
    if (l) return tz(Array.prototype.filter.call(l.childNodes, function(n){ return n.nodeType === 3; }).map(function(n){ return n.data; }).join('')); return tz(e.getAttribute('aria-label') || e.getAttribute('data-ad') || ($('[aria-label]', e) || { getAttribute: function(){ return ''; } }).getAttribute('aria-label')); }
  function goster(e, v){ /* değeri ekranda okunduğu gibi */
    if (v == null || v === '') return ''; if (typeof v === 'boolean') return v ? 'Açık' : 'Kapalı'; if (typeof v === 'number' && !(e && e.matches('.kb-secim,.kb-secenek-grup'))) return sayi(v);
    if (e && e.matches('input[type=checkbox]')) return acik(v) ? 'Açık' : 'Kapalı'; if (e && e.matches('.kb-secim')) { var b = secenek(e, v); return b ? b.getAttribute('data-ad') || tz(b.textContent) : tz(v); }
    if (e && e.matches('.kb-secenek-grup')) return [].concat(v).map(function(x){ var i = $$('input', e).filter(function(i){ return i.value === String(x); })[0]; return i ? tz(i.closest('label').textContent) : tz(x); }).join(', ');
    if (Array.isArray(v)) return v.map(function(x){ return nesne(x) ? Object.keys(x).map(function(k){ return goster(null, x[k]); }).filter(Boolean).join(' · ') : tz(x); }).filter(Boolean).join(', '); if (nesne(v)) return Object.keys(v).map(function(k){ return goster(null, v[k]); }).filter(Boolean).join(' · '); return metni(v).join(' ');
  }

  /* ---------- değişenler: alan alan eski → yeni ---------- */
  /* kayıttaki gün → ekranda okunan adlarla gün (fark, Diet planı ve ek bilgi satırı aynı yerden okur) */
  var BOLUM = { isinma: 'Isınma', 'ana-hareketler': 'Ana hareketler', yardimci: 'Yardımcı', kardiyo: 'Kardiyo', soguma: 'Soğuma' }, TARAF = { 'her-bacak': 'Her bacak', 'her-kol': 'Her kol', 'her-taraf': 'Her taraf' }, OGUN = { kahvalti: 'Kahvaltı', ara: 'Ara öğün 1', ara1: 'Ara öğün 1', ogle: 'Öğle', ara2: 'Ara öğün 2', aksam: 'Akşam' }, HGUN = ['', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  function dizi(x){ return Array.isArray(x) ? x.filter(nesne) : []; }
  function birimli(o, bos){ return nesne(o) && o.deger != null ? sayi(o.deger) + ' ' + (tz(o.birim) || 'sn') : o == null || o === '' ? bos || '' : nesne(o) ? bos || '' : tz(o); }
  function aralik(o){ return nesne(o) ? (o.enaz == null && o.encok == null ? '' : o.enaz === o.encok || o.encok == null ? sayi(o.enaz) : o.enaz == null ? sayi(o.encok) : sayi(o.enaz) + '–' + sayi(o.encok)) : o == null ? '' : tz(o); }
  function egzersizOku(e){ var s = e['hedef-turu'] === 'sure'; return { 'Egzersiz': tz(e.ad || e.slug || e.egzersiz), 'Bölüm': BOLUM[e.bolum] || tz(e.bolum), 'Set': sayi(e.set == null ? '' : e.set), 'Tekrar': s ? '' : aralik(e.tekrar), 'Süre': s ? birimli(e.sure) : '', 'Dinlenme': nesne(e.dinlenme) && e.dinlenme.deger === 0 ? 'Yok' : birimli(e.dinlenme, 'Programın varsayılanı'), 'Taraf': TARAF[e.taraf] || tz(e.taraf), 'Not': tz(e.not) }; }
  function kalemOku(k){ function g(v, b){ return v == null || v === '' ? '' : sayi(v) + ' ' + b; } return { 'Kalem': tz(k.ad), 'Miktar': tz([k.miktar == null ? '' : sayi(k.miktar), tz(k.olcu)].join(' ')), 'Kalori': g(k.kcal, 'kcal'), 'Protein': g(k.protein, 'g'), 'Karbonhidrat': g(k.karb, 'g'), 'Yağ': g(k.yag, 'g'), 'Lif': g(k.lif, 'g'), 'Alternatif': tz(k.alternatif), 'Not': tz(k.not) }; }
  function gunOku(g){
    if (DIET) return { 'Gün başlığı': tz(g.baslik), ic: dizi(g.ogunler).map(function(o){ return { 'Öğün': OGUN[o.ogun] || tz(o.ogun), 'Saat': tz(o.saat), ic: dizi(o.kalemler).map(kalemOku) }; }) };
    return { 'Gün başlığı': tz(g['gun-basligi']), 'Haftanın günü': HGUN[g.gun] || '', 'Gün tipi': g['gun-tipi'] === 'dinlenme' ? 'Dinlenme' : 'Antrenman', 'Hangi haftalar': g.hafta ? sayi(g.hafta) + '. hafta' : 'Her hafta', 'Çalışan bölge': tz(g['calisan-bolge']), 'Tahmini süre': g['tahmini-sure-dk'] ? sayi(g['tahmini-sure-dk']) + ' dk' : '', 'Gün açıklaması': tz(g['gun-aciklamasi']), ic: dizi(g.egzersizler).map(egzersizOku) };
  }
  var KAT = DIET ? ['Gün', 'Öğün', 'Kalem'] : ['Gün', 'Egzersiz'];
  var BIRIM = { 'sure-hafta': 'hafta', hafta: 'hafta', 'haftada-kac-gun': 'gün', gun: 'gün', 'seans-suresi-dk': 'dk', 'varsayilan-dinlenme-sn': 'sn', fiyat: '₺', gunde_ogun: 'öğün' };
  function ozetle(o){ return Object.keys(o).filter(function(k){ return k !== 'ic' && o[k] && o[k] !== 'Programın varsayılanı'; }).map(function(k){ return k === 'Set' ? o[k] + ' set' : k === 'Tekrar' ? o[k] + ' tekrar' : k === 'Dinlenme' ? 'Dinlenme: ' + o[k] : o[k]; }).join(' · ') || 'Boş'; }
  function farkPlan(yol, kat, e, y, F){
    for (var i = 0; i < Math.max(e.length, y.length); i++) { if (esit(e[i], y[i])) continue; var s = (yol ? yol + ' · ' : '') + KAT[kat] + ' ' + (i + 1);
      if (!e[i]) { F.push([s, 'Yoktu', ozetle(y[i])]); continue; } if (!y[i]) { F.push([s, ozetle(e[i]), 'Kaldırıldı']); continue; }
      Object.keys(y[i]).forEach(function(k){ if (k !== 'ic' && e[i][k] !== y[i][k]) F.push([s + ' · ' + k, e[i][k], y[i][k]]); }); if (y[i].ic) farkPlan(s, kat + 1, e[i].ic, y[i].ic, F); }
  }
  var BILDIRIM = [['push-baslik', 'Bildirim başlığı'], ['push-metin', 'Bildirim metni'], ['bildirim-telefon', 'Telefon bildirimi'], ['bildirim-web', 'Web bildirimi'], ['bildirim-gorseli', 'Bildirim görseli'], ['bildirim-zamani', 'Bildirim zamanı'], ['bildirim-tarihi', 'Bildirim tarihi']];
  /* tarih yalnız "zamanla" seçiliyken anlamlıdır */
  function bildirimOku(A, k){ var v = al(A, k); if (k === 'bildirim-tarihi') return al(A, 'bildirim-zamani') === 'zamanla' ? tz(v).replace(/^(\d{4})-(\d\d)-(\d\d)/, '$3.$2.$1') : ''; return k === 'bildirim-zamani' ? { hemen: 'Onaylanınca', zamanla: 'Zamanlı' }[v] || tz(v) : goster(null, v); }
  function bildirimYaz(B, A){ if (!B) return; function kutu(i, v){ if (!i || typeof v !== 'boolean') return; i.checked = v; i.toggleAttribute('checked', v); }
    var K = $$('.kb-secenek-grup input[type=checkbox]', B), R = $$('input[type=radio][name="bZaman"]', B), z = $('#bZamanSec', B), s = A['bildirim-zamani'] === 'zamanla'; kutu(K[0], A['bildirim-telefon']); kutu(K[1], A['bildirim-web']); kutu($('input[aria-label="Bildirim görseli"]', B), A['bildirim-gorseli']);
    if (R.length === 2) { kutu(R[0], !s); kutu(R[1], s); if (z) z.hidden = !s; } var T = $('.kb-tarih-sec', B); if (T && s) T.setAttribute('data-deger', tz(A['bildirim-tarihi'])); }
  function farkKapak(v, k, bos){ var f = el('figure', 'po-kapak'); if (k) { var i = el('img'); i.src = k.url; i.alt = k.alt || 'Kapak'; f.appendChild(i); f.appendChild(el('figcaption', '', k.alt || 'Açıklama yok')); } else { var y = el('span', 'po-kapak-yok'); y.appendChild(ikon('fa-image')); f.appendChild(y); f.appendChild(el('figcaption', '', bos)); } v.appendChild(f); }
  function farklar(x){
    var e = onayliAlan(x.r), y = alanlar(x.r), F = [], G = {}; if (!degisiklik(x.r)) return null;
    if (kapakDegisti(x.r)) F.push(['Kapak', gorsel(x.r.onayliKapak), kapagi(x), $('.form-layout [data-ft-gorsel][data-alan-id="kapak"]') || null, true]); if (!e) return F;
    formAlanlari(document).forEach(function(f){ if (G[f.k] || f.k === 'durum' || f.k === 'kapak') return; G[f.k] = true; var p = al(e, f.k), r = al(y, f.k); if (esit(p, r)) return; var a = goster(f.e, p), b = goster(f.e, r), br = BIRIM[f.k]; if (br) { if (/^[\d.,]+$/.test(a)) a += ' ' + br; if (/^[\d.,]+$/.test(b)) b += ' ' + br; } if (a !== b) F.push([etiket(f.e) || f.k, a, b, f.e]); });
    BILDIRIM.forEach(function(b){ if (G[b[0]]) return; var p = bildirimOku(e, b[0]), r = bildirimOku(y, b[0]); if (p !== r) F.push([b[1], p, r]); });
    farkPlan('', 0, dizi(x.r.onayli.gunler).map(gunOku), dizi(x.r.gunler).map(gunOku), F); return F;
  }

  /* Diet: plan ayrı kurgu ekranında durduğu için onay sayfasında kendi sekmesinde okunur */
  function sekmeEkle(M, id, ad, ik, sonda){ /* admin formunda karşılığı olmayan bölüm için okunur sekme; içini döndürür */
    var L = $$('.sa-form-tabs .sa-form-tab', M), y = sonda ? L[L.length - 1] : L[0], p1 = y && document.getElementById(y.getAttribute('data-panel')); if (!p1) return null; var b = el('button', 'sa-form-tab'), p = el('div', 'sa-form-panel'), s = el('div', 'form-sec'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.setAttribute('data-panel', id); b.appendChild(ikon(ik)); b.appendChild(document.createTextNode(ad));
    p.id = id; p.setAttribute('role', 'tabpanel'); p.hidden = true; p.setAttribute('data-po', ''); y.parentNode.insertBefore(b, y.nextSibling); p1.parentNode.insertBefore(p, p1.nextSibling); p.appendChild(s); return s;
  }
  function bildirimSekmesi(M, A){
    var D = BILDIRIM.map(function(b){ return [b[1], bildirimOku(A, b[0])]; }).filter(function(x){ return x[1]; }), s = D.length && sekmeEkle(M, 'pBildirim', 'Bildirim', 'fa-bell', true); if (!s) return;
    var dl = el('dl', 'po-fark'); D.forEach(function(x){ var r = el('div'); r.appendChild(el('dt', '', x[0])); r.appendChild(el('dd', '', x[1])); dl.appendChild(r); }); s.appendChild(dl);
  }
  function planSekmesi(M, G){
    var s = sekmeEkle(M, 'poPlan', 'Haftalık Plan', 'fa-calendar-days'); if (!s) return; G = dizi(G); if (!G.length) { s.appendChild(el('p', 'fhint', 'Gönderimde plan günü yok.')); return; }
    G.forEach(function(g, i){
      var o = gunOku(g), top = 0, var1 = false; dizi(g.ogunler).forEach(function(x){ dizi(x.kalemler).forEach(function(k){ if (typeof k.kcal === 'number') { top += k.kcal; var1 = true; } }); });
      var D = el('details', 'po-gun'), m = el('summary'); if (!i) D.open = true; m.appendChild(el('b', '', o['Gün başlığı'] || (i + 1) + '. gün')); m.appendChild(el('span', '', [o.ic.length + ' öğün', var1 && sayi(Math.round(top)) + ' kcal'].filter(Boolean).join(' · '))); m.appendChild(ikon('fa-chevron-down')); D.appendChild(m);
      o.ic.forEach(function(x){ var q = el('div', 'po-ogun'), h = el('h3', '', [x['Öğün'], x['Saat']].filter(Boolean).join(' · ')), ul = el('ul'); q.appendChild(h); x.ic.forEach(function(k){ var li = el('li'), l = el('div'); l.appendChild(el('b', '', k['Kalem'])); l.appendChild(el('span', '', [k['Miktar'], k['Kalori']].filter(Boolean).join(' · '))); li.appendChild(l); var mk = ['Protein', 'Karbonhidrat', 'Yağ', 'Lif'].filter(function(a){ return k[a]; }).map(function(a){ return a + ' ' + k[a]; }); [mk.join(' · '), k['Alternatif'] && 'Alternatif: ' + k['Alternatif'], k['Not'] && 'Not: ' + k['Not']].filter(Boolean).forEach(function(y){ li.appendChild(el('p', '', y)); }); ul.appendChild(li); }); if (!x.ic.length) q.appendChild(el('p', 'fhint', 'Kalem yok.')); q.appendChild(ul); D.appendChild(q); });
      s.appendChild(D); });
  }

  /* ---------- form ---------- */
  var yenileIs = [];
  function kilitle(F){ /* uzmanın programı onay ekranında okunur; açılır satırlar ve sekmeler çalışır */
    $$('input,textarea', F).forEach(function(i){ if (i.closest('.kb-dil,template,.pnl-menu,[data-po]')) return; if (i.matches('[type=checkbox],[type=radio],[type=file]')) i.disabled = true; else i.readOnly = true; });
    $$('button', F).forEach(function(b){ if (b.closest('template,[data-po]') || b.matches('.sa-form-tab,[data-blok-katla],[data-dil],.dd-i,[data-acilir^="rkI"],.kb-tikla')) return; b.disabled = true; });
    $$('.ke-alan', F).forEach(function(a){ a.setAttribute('contenteditable', 'false'); if (a._kbEditor && a._kbEditor.setEditable) a._kbEditor.setEditable(false, false); });
  }
  function serit(x){
    var S = el('section', 'pnl-card po-serit'), kim = el('div', 'po-kim'), s1 = el('b', '', C.uzman + ': ' + sahibi(x.r)), s2 = el('span', '', 'Gönderim: ' + (tarih(x.r.gonderim) || 'tarih yok') + (x.ornek ? ' · Örnek gönderim' : '')), pr = bag('btn btn-ghost btn-sm', 'fa-user', C.uzman + ' Profili', C.profil(nesne(x.r.sahip) ? tz(x.r.sahip.id) : '')), ic_ = el('span', 'po-ico'); S.setAttribute('data-po', ''); S.setAttribute('aria-label', 'Gönderen');
    ic_.appendChild(ikon(DIET ? 'fa-user-doctor' : 'fa-dumbbell')); kim.appendChild(s1); kim.appendChild(s2); S.appendChild(ic_); S.appendChild(kim); S.appendChild(pr); if (DIET) profilBul(pr, sahibi(x.r)); else { pr.target = '_blank'; pr.rel = 'noopener'; }
    return S;
  }
  /* Diyetisyenler listesinde adı birebir aynı tek kayıt varsa düğme o kaydı açar; yoksa listeyi */
  function profilBul(a, ad){
    var u = a.getAttribute('href'); if (!window.fetch) return;
    fetch(u).then(function(y){ return y.ok ? y.text() : ''; }).then(function(h){ var L = $$('tr[data-satir][data-baslik][data-href]', new DOMParser().parseFromString(h, 'text/html')).filter(function(r){ return /^diyetisyen-form\.html\?id=[\w-]+$/.test(r.getAttribute('data-href')) && kucuk(r.getAttribute('data-baslik')) === kucuk(ad); }), g = L.length === 1 ? L[0].getAttribute('data-href') : ''; if (g) a.href = u.replace(/[^/]*$/, '') + g; }).catch(function(){});
  }
  /* yönetici uzmanın programını kendi adresiyle (?id=) açınca da kimin yazdığı görünür */
  function kaynakGoster(id){
    var G = gercek(), r = var_(G, id) && gonderilmis(G[id]) ? G[id] : null, L = $('main .form-layout'); if (!r || !L) return; var S = serit({ id: id, r: r, ornek: false });
    if (r.durum === 'onay-bekliyor') S.appendChild(bag('btn btn-acc btn-sm', 'fa-clipboard-check', 'Onayı Aç', C.form + '?onay=' + encodeURIComponent(id))); L.parentNode.insertBefore(S, L);
  }
  function formKur(id){
    var M = $('main'), F = $('[data-form]', M), x = bul(id), h = $('.pnl-page-head h1', M), alt = $('.pnl-page-head .ph-sub', M); if (!F) return;
    h.removeAttribute('data-yeni-metin'); alt.removeAttribute('data-yeni-metin'); h.textContent = 'Program Onayı';
    if (!x) { alt.textContent = 'Kayıt bulunamadı'; var P = $('.form-layout', M), b = el('div', 'pnl-empty'), i = el('div', 'pe-ico'); i.appendChild(ikon('fa-clipboard-check')); b.appendChild(i); b.appendChild(el('h2', '', 'Bu gönderim bulunamadı')); b.appendChild(el('p', '', 'Program geri çekilmiş ya da silinmiş olabilir.')); b.appendChild(bag('pe-tag', 'fa-arrow-left', 'Programlara Dön', 'index.html')); P.parentNode.insertBefore(b, P); P.hidden = true; $$('.kb-kaydet', M).forEach(function(k){ k.hidden = true; }); $$('.ph-actions > :not(:first-child)', M).forEach(function(k){ k.hidden = true; }); return; }
    var A = alanlar(x.r), ad = adi(x); alt.textContent = ad; document.title = ad + ' · Program Onayı · ' + document.title.split(' · ').slice(-1)[0];
    $$('[data-yeni-gizle]').forEach(function(e){ e.hidden = true; });
    /* örnek kaydın değerleri kalkar, gönderilen değerler yazılır */
    var eA = $('.form-layout [data-alan-id="' + C.ad + '"]', M), eski = eA ? tz(eA.value) : ''; if (eski) { var W = document.createTreeWalker($('.form-layout', M), 4); while (W.nextNode()) if (W.currentNode.data.indexOf(eski) > -1 && !W.currentNode.parentElement.closest('textarea,script')) W.currentNode.data = W.currentNode.data.split(eski).join(ad); } $$('.form-layout [data-metin]', M).forEach(function(e){ e.setAttribute('data-metin', ''); });
    if (Array.isArray(A['haftalik-evreler'])) { var ES = $('template[data-pe-evre]', M); if (ES) for (var ei = $$('[data-alan-id="haftalik-evreler"]', M).length; ei < A['haftalik-evreler'].length; ei++) { var EB = ES.content.firstElementChild.cloneNode(true); kimlik(EB); ES.parentNode.insertBefore(EB, ES); } }
    $$('.form-layout input:not([type=checkbox]):not([type=radio]):not([type=file]),.form-layout textarea', M).forEach(function(e){ if (!e.closest('template,.pnl-menu')) yazAlan(e, ''); });
    $$('.form-layout .ke-alan', M).forEach(function(e){ if (!e.closest('template')) e.innerHTML = '<p></p>'; }); $$('.form-layout [data-ceviri]', M).forEach(function(e){ e.setAttribute('data-ceviri', '{}'); });
    $$('.form-layout .kb-secim[data-yeni-deger]', M).forEach(function(e){ if (!e.closest('template')) secYaz(e, e.getAttribute('data-yeni-deger')); });
    $$('.form-layout input[data-yeni-isaret]', M).forEach(function(i){ i.checked = i.getAttribute('data-yeni-isaret') === '1'; i.toggleAttribute('checked', i.checked); }); $$('.form-layout .kb-tarih-sec', M).forEach(function(e){ e.setAttribute('data-deger', ''); });
    formAlanlari(M).forEach(function(f){ if (f.k === 'durum' || f.e.matches('[data-ft-gorsel]')) return; var v = al(A, f.k); if (f.cok && Array.isArray(v)) v = v[f.n]; if (v === undefined && f.e.matches('.kb-secim[data-yeni-deger]')) v = f.e.getAttribute('data-yeni-deger'); yazAlan(f.e, v); });
    var kp = kapagi(x); $$('.form-layout [data-ft-gorsel]', M).forEach(function(e){ var bu = kp && (e.getAttribute('data-alan-id') === 'kapak'); if (bu) { e.setAttribute('data-ornek', kp.ad || 'kapak'); e.setAttribute('data-ornek-url', kp.url); } else { e.removeAttribute('data-ornek'); e.removeAttribute('data-ornek-url'); } });
    var plan = $('#blGun', M) ; if (plan) { plan.removeAttribute('data-en-az'); $$('[data-en-az]', plan).forEach(function(e){ e.removeAttribute('data-en-az'); }); window.programForm.gunleriYaz(dizi(x.r.gunler)); } /* haftalık planı iki formun ortak yazıcısı doldurur */ else if (DIET) planSekmesi(M, x.r.gunler);
    $$('[data-alan^="push-baslik"]', M).forEach(function(e){ yazAlan(e, A['push-baslik'] || 'Yeni program: ' + ad); }); $$('[data-alan^="push-metin"]', M).forEach(function(e){ yazAlan(e, A['push-metin'] || ''); }); if (DIET) bildirimSekmesi(M, A); else bildirimYaz($('#pBildirim', M), A);
    var ds = $('.form-layout .kb-secim[data-alan-id="durum"]', M); if (ds) { var gr = ds.closest('.sc-field,.frow'); gr.classList.add('po-durum'); ds.hidden = true; $$('.fhint,.dd-i', gr).forEach(function(e){ e.hidden = true; }); var hp = el('span', 'pstat'); hp.setAttribute('data-po', 'durum'); gr.appendChild(hp); } $$('.form-layout .pc-head .status-dot', M).forEach(function(e){ e.hidden = true; });

    /* kaynak şeridi */
    var S = serit(x);
    var LY = $('.form-layout', M); LY.parentNode.insertBefore(S, LY); var KN = el('div', 'kb-bant po-karar'); KN.setAttribute('data-po', ''); KN.hidden = true; LY.parentNode.insertBefore(KN, LY);

    /* değişenler */
    var FK = farklar(x), D = null; if (FK) { D = el('section', 'pnl-card po-degisen'); D.setAttribute('data-po', ''); var db = el('div', 'pc-head'), dh = el('h2', 'pc-title'); dh.appendChild(ikon('fa-code-compare')); dh.appendChild(document.createTextNode('Değişenler')); db.appendChild(dh); db.appendChild(el('span', 'kb-sayi', String(FK.length))); D.appendChild(db); var dg = el('div', 'pc-body');
      if (FK.length) { var dl = el('dl', 'po-fark'); FK.forEach(function(f){ var d = el('div'), dt = el('dt', '', f[0]), v = el('dd'), o = el('i', 'fa-solid fa-arrow-right'); o.setAttribute('role', 'img'); o.setAttribute('aria-label', 'yeni değer'); if (f[4]) { v.className = 'po-kapaklar'; farkKapak(v, f[1], 'Kapak yok'); v.appendChild(o); farkKapak(v, f[2], 'Kapak kaldırıldı'); } else { v.appendChild(el('del', '', f[1] || 'Boş')); v.appendChild(o); v.appendChild(el('ins', '', f[2] || 'Boş')); } d.appendChild(dt); d.appendChild(v); dl.appendChild(d); if (f[3]) { var r = f[4] ? null : f[3].closest('.frow,.sc-field,.toggle-row,.form-sec'); if (r) r.classList.add('po-yeni'); } }); dg.appendChild(dl); } else dg.appendChild(el('p', 'fhint', 'Son onaylı hâlden farkı yok.'));
      D.appendChild(dg); LY.parentNode.insertBefore(D, LY); }

    /* bildirim sekmesi */
    var bp = $('#pBildirim', M), BN = null; if (bp) { BN = el('p', 'kb-bant bilgi po-bildirim'); BN.setAttribute('data-po', ''); BN.appendChild(ikon('fa-clock')); BN.appendChild(el('span')); bp.insertBefore(BN, bp.firstChild); }

    /* hareketler */
    var HK = el('section', 'pnl-card po-hareket'), hb = el('div', 'pc-head'), hh = el('h2', 'pc-title'), hg = el('div', 'pc-body'); HK.setAttribute('data-po', ''); hh.appendChild(ikon('fa-clock-rotate-left')); hh.appendChild(document.createTextNode('Hareketler')); hb.appendChild(hh); HK.appendChild(hb); HK.appendChild(hg); ($('.form-layout aside', M) || LY).appendChild(HK);

    /* karar çubuğu: sayfanın kaydet çubuğunun yerinde */
    var KC = $('.kb-kaydet', M), DR = KC && $('.kk-durum', KC), SG = KC && $('.kk-sag', KC); if (KC) { KC.classList.add('po-cubuk'); KC.setAttribute('data-po', ''); $$('[data-kaydet],.kk-sag > *', KC).forEach(function(b){ b.remove(); }); }
    function ciz(){
      var y = bul(id); if (!y) return; x = y; var r = x.r, d = DURUM[durumu(r)] || ['—', 'off'], bek = r.durum === 'onay-bekliyor', kr = nesne(r.karar) ? r.karar : null, g = geriVar(x), yt = yetkili();
      $$('[data-po="durum"]', M).forEach(function(e){ e.className = 'pstat ' + d[1]; e.textContent = d[0]; });
      KN.hidden = !(kr && !bek); if (!KN.hidden) { KN.textContent = ''; KN.className = 'kb-bant po-karar ' + (kr.sonuc === 'onay' ? 'bilgi' : 'uyari'); KN.appendChild(ikon(kr.sonuc === 'onay' ? 'fa-circle-check' : 'fa-circle-info')); var t = el('div'); t.appendChild(el('b', '', KARAR[kr.sonuc] || 'Karar verildi')); t.appendChild(el('span', 'po-alt', [tz(kr.kim), tarih(kr.zaman)].filter(Boolean).join(' · '))); if (tz(kr.not)) t.appendChild(el('p', '', 'Gerekçe: ' + tz(kr.not))); KN.appendChild(t); }
      if (BN) { BN.hidden = r.durum === 'yayinda'; $('span', BN).textContent = bek ? 'Onaydan sonra gönderilecek.' : 'Program onaylanmadığı için bildirim gönderilmeyecek.'; }
      if (KC) {
        DR.textContent = ''; SG.textContent = ''; DR.appendChild(ikon(bek ? 'fa-clock' : kr && kr.sonuc === 'onay' ? 'fa-circle-check' : 'fa-circle-info')); DR.appendChild(el('span', '', d[0]));
        if (!yt) { var yk = el('span', 'po-yetkiyok'); yk.appendChild(ikon('fa-lock')); yk.appendChild(document.createTextNode('Onay yetkin yok')); SG.appendChild(yk); }
        else if (bek) { SG.appendChild(dugme('btn btn-ghost btn-sm danger', 'fa-xmark', 'Reddet', function(){ kararSor(id, 'ret', yenile); })); SG.appendChild(dugme('btn btn-ghost btn-sm', 'fa-pen', 'Düzeltme İste', function(){ kararSor(id, 'duzeltme', yenile); })); SG.appendChild(dugme('btn btn-acc btn-sm', 'fa-check', 'Onayla', function(){ kararSor(id, 'onay', yenile); })); }
        else if (g) SG.appendChild(dugme('btn btn-ghost btn-sm', 'fa-rotate-left', 'Kararı Geri Al', function(){ sor({ ikon: 'fa-rotate-left', baslik: 'Karar geri alınsın mı?', evet: 'Geri Al', satirlar: [['Program', null, adi(x)], ['Durum', d[0], 'Onay bekliyor']].concat(g.kapak && !geriKapak(x, g) ? [['Kapak', null, 'Yeni kapak sitede kalır']] : []), is: function(){ if (geriAl(id)) { window.kbBildir('Karar geri alındı'); yenile(); } } }); }));
      }
      hg.textContent = ''; var L = biz().hareket.filter(function(h){ return h.id === id; }).slice(0, 8).map(function(h){ return [h.islem, [h.kim, tarih(h.zaman)].filter(Boolean).join(' · '), h.not]; }); L.push(['Onaya gönderildi', [sahibi(r), tarih(r.gonderim)].filter(Boolean).join(' · '), '']);
      var ul = el('ul', 'po-iz'); L.forEach(function(h){ var li = el('li'); li.appendChild(el('b', '', h[0])); li.appendChild(el('span', '', h[1])); if (h[2]) li.appendChild(el('p', '', h[2])); ul.appendChild(li); }); hg.appendChild(ul);
    }
    function yenile(){ ciz(); rozet(); }
    ciz(); yenileIs.push(function(e){ var n = bul(id); if (!n || !e || e.key !== K_KAYIT) { ciz(); return; } if (!esit(n.r.gonderim, x.r.gonderim)) { window.kbBildir(C.uzman + ' programı yeniledi; sayfayı yenileyin', null, 'bilgi'); } ciz(); });
    document.addEventListener('kb-rol', ciz);
    function kl(){ kilitle($('.form-layout', M)); } window.addEventListener('load', function(){ kl(); setTimeout(kl, 400); setTimeout(kl, 1500); }); document.addEventListener('kb-blok', function(){ setTimeout(kl, 0); });
  }

  /* admin'in kendi programında: iki sayı sistemden gelir */
  function aciklama(){ $$('[data-alan-id="populerlik"],[data-alan-id="katilimci-sayisi"]').forEach(function(e){ var r = e.closest('.sc-field,.frow'), h = r && $('.fhint', r); if (!r || e.closest('template')) return; if (!h) { h = el('span', 'fhint'); r.appendChild(h); } if (!/hesapla/.test(h.textContent)) h.textContent = tz(h.textContent + ' Sistem hesaplar.'); }); }

  /* ---------- yetki tablosu ---------- */
  function yetkiKur(T){
    var B = $('tbody', T), r = $('tr[data-izin-satir="' + IZIN + '"]', T), ust = $('thead tr', T), Y = yetkililer(); if (!B || !ust) return; var sut = $$('[data-matris-sutun]', ust);
    if (!r) { r = el('tr'); r.setAttribute('data-izin-satir', IZIN); var td = el('td'), b = el('button', '', 'Program onayı'); b.type = 'button'; b.setAttribute('data-matris-satir', IZIN); b.appendChild(el('small', '', C.uzman + ' programlarını onaylar')); td.appendChild(b); r.appendChild(td);
      sut.forEach(function(s){ var k = s.getAttribute('data-matris-sutun'), ad = tz(s.firstChild && s.firstChild.data || k), h = el('td'), i = el('input'); h.setAttribute('data-ad', ad); i.type = 'checkbox'; i.setAttribute('data-rol', k); i.setAttribute('aria-label', ad + ' · Program onayı'); if (k === 'super') i.disabled = true; h.appendChild(i); r.appendChild(h); });
      var o = $('tr[data-izin-satir="onayla"],tr[data-izin-satir="yorum"]', B); B.insertBefore(r, o ? o.nextSibling : null); }
    $$('input[data-rol]', r).forEach(function(i){ var on = (C.rol[i.getAttribute('data-rol')] || []).some(function(k){ return Y.indexOf(k) > -1; }); i.checked = on; i.toggleAttribute('checked', on); });
    document.addEventListener('DOMContentLoaded', function(){ var asil = window.kbBildir; if (!asil) return; window.kbBildir = function(m){ if (/^Yetki (tablosu|matrisi) güncellendi/.test(m || '')) { var y = []; $$('input[data-rol]', r).forEach(function(i){ if (i.checked) y = y.concat(C.rol[i.getAttribute('data-rol')] || []); }); var b = biz(); b.yetki = y; yaz(K_BIZ, b); } return asil.apply(this, arguments); }; window.kbBildir.say = asil.say; });
  }

  /* ---------- kurulum ---------- */
  window.kbProgramOnay = { bekleyen: bekleyen, yetkili: yetkili, hepsi: hepsi };
  var oid = new URLSearchParams(location.search).get('onay'), P = $('[data-liste][data-liste-ad="program"]') || (document.body.getAttribute('data-sayfa') === SAYFA ? $('main [data-liste]') : null), T = $('table.kb-matris'), prg = /^program\.(program|programlar-n-duzenle)$/.test(document.body.getAttribute('data-sayfa') || '');
  rozet(); yenileIs.push(rozet); if (P && document.body.getAttribute('data-sayfa') === SAYFA && !oid) liste(P); if (T) yetkiKur(T); if (oid && prg) formKur(oid); else if (prg) { aciklama(); kaynakGoster(new URLSearchParams(location.search).get('id') || ''); }
  window.addEventListener('storage', function(e){ if (e.key === null || e.key === K_KAYIT || e.key === K_KAPAK || e.key === K_BIZ) yenileIs.forEach(function(f){ f(e); }); });
})();
