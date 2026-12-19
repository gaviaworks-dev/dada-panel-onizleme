/* Marka içerikleri: ekibin marka için hazırladığı içerik, markanın onayı ve yayın (madde 126). Yönetim panelleri ve marka panelleri aynı dosyayı kullanır.
   Önce reklam-gb.js (tarih, görsel küçültme) ve marka-icerik-ornek.js (markaya göre örnekler) yüklenir. Kayıt yeri: localStorage dadaMarkaIcerik2:<marka>.
   window.DadaMI
     liste(marka, veren?) · bul(marka, id, veren?)   veren verilirse yalnız o markaya gönderilmiş içerikler; taslak, iç not ve iç geçmiş çıkarılır
     olustur(marka, {veren, urun, turler, kim}) · kaydet(marka, id, ic, kim) · gonder(marka, id, {ic, not, kim}) · sil(marka, id)
     karar(marka, id, {veren, sonuc, not, ad, surum}) · yayinla(marka, id, kim) · not(marka, id, {ad, metin}) · okundu(marka, id, taraf, veren?)
     sayi(marka, taraf, veren?) okunmamış · bekleyen(marka, veren) · dinle(fn)
     gorunum(k, ic, {vurgu}) sitedeki hâli · farklar(tur, eski, yeni) · surumler(k) · gecmis(k) · rozet(d) · TUR · DURUM · ALAN
   Kural: onaylanmamış içerik yayınlanamaz; gönderilen sürüm değişmez, onaylanan içerik düzenlenemez. */
(function(){
  'use strict'; if (window.DadaMI) return; var G = window.DadaGB, O = window.DADA_MI_ORNEK, S = document.currentScript; if (!G || !O) return;
  var KOK = S.src.replace(/cekirdek\/js\/[^\/]*$/, ''), ON = 'dadaMarkaIcerik2:', ESKI = 'dadaMarkaIcerik:', esc = G.esc, RESIM = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/, DOSYA = /^[a-z0-9-]{1,60}$/;
  var DURUM = { taslak:['Taslak', 'off'], 'onay-bekliyor':['Onay bekliyor', 'wait'], 'duzeltme-istendi':['Düzeltme istendi', 'info'], onaylandi:['Onaylandı', 'ok'], reddedildi:['Reddedildi', 'warm'], yayinda:['Yayında', 'ok'] };
  /* alan: [etiket, biçim, zorunlu]; biçim: satir | metin | liste (her satır bir madde) */
  var ALAN = { baslik:['Başlık', 'satir', 1], gorsel:['Görsel', 'gorsel', 1], ozet:['Kısa açıklama', 'satir', 1], hazirlik:['Hazırlık süresi', 'satir'], pisirme:['Pişirme süresi', 'satir'], kisi:['Kişi sayısı', 'satir'], zorluk:['Zorluk', 'satir'], malzeme:['Malzemeler', 'liste', 1], adim:['Hazırlanışı', 'liste', 1],
    metin:['Yazı', 'metin', 1], yore:['Yöre', 'satir'], sehir:['Şehir', 'satir', 1], durak:['Duraklar', 'liste', 1], bolge:['Çalışan bölge', 'satir', 1], ekipman:['Ekipman', 'satir'], tekrar:['Set ve tekrar', 'satir'], dikkat:['Dikkat edilecekler', 'metin'] };
  var TARIF = ['baslik', 'gorsel', 'ozet', 'hazirlik', 'pisirme', 'kisi', 'zorluk', 'malzeme', 'adim'];
  var TUR = { tarif:{ ad:'Tarif', ikon:'fa-utensils', alan:TARIF, yol:'dadagastro.com/tarif/' }, puf:{ ad:'Püf noktası', ikon:'fa-lightbulb', alan:['baslik', 'gorsel', 'ozet', 'metin'], yol:'dadagastro.com/puf-noktalari/' },
    lezzet:{ ad:'Gurme lezzet', ikon:'fa-bowl-food', alan:['baslik', 'gorsel', 'ozet', 'yore', 'metin'], yol:'dadagourmet.com/gurme-lezzetler/' }, rehber:{ ad:'Şehir rehberi', ikon:'fa-map-location-dot', alan:['baslik', 'gorsel', 'ozet', 'sehir', 'metin', 'durak'], yol:'dadagourmet.com/sehir-rehberleri/' },
    egzersiz:{ ad:'Egzersiz', ikon:'fa-dumbbell', alan:['baslik', 'gorsel', 'ozet', 'bolge', 'ekipman', 'tekrar', 'adim', 'dikkat'], ek:{ adim:'Nasıl yapılır?' }, yol:'dadafit.com.tr/egzersizler/' }, hareket:{ ad:'Hareket rehberi', ikon:'fa-person-walking', alan:['baslik', 'gorsel', 'ozet', 'metin'], yol:'dadafit.com.tr/hareket-rehberi/' },
    'saglikli-tarif':{ ad:'Sağlıklı tarif', ikon:'fa-utensils', alan:TARIF, yol:'dadadiet.com/tarif/' }, ipucu:{ ad:'Beslenme ipucu', ikon:'fa-lightbulb', alan:['baslik', 'gorsel', 'ozet', 'metin'], yol:'dadadiet.com/ipuclari/' } };
  var KUNYE = ['hazirlik', 'pisirme', 'kisi', 'zorluk', 'yore', 'sehir', 'bolge', 'ekipman', 'tekrar'];
  var HATA = { yok:'Kayıt bulunamadı. Sayfayı yenileyin.', kota:'Kaydedilemedi: tarayıcının kayıt alanı dolu ya da kapalı.' };

  function yz(x, n){ return typeof x === 'string' ? x.slice(0, n || 200) : typeof x === 'number' ? String(x) : ''; }
  function dizi(x){ return Array.isArray(x) ? x : []; }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function simdi(){ return new Date().toISOString(); }
  function hata(a, m){ return { ok:false, hata:a, mesaj:m || HATA[a] }; }
  function etiket(tur, a){ return (TUR[tur].ek || {})[a] || ALAN[a][0]; }
  /* içerik: yalnız o türün alanları; her değer düz metin */
  function temiz(tur, ic){ var y = {}; ic = ic && typeof ic === 'object' ? ic : {}; TUR[tur].alan.forEach(function(a){ var b = ALAN[a][1], d = ic[a];
    y[a] = b === 'liste' ? dizi(d).map(function(x){ return yz(x, 600).trim(); }).filter(Boolean).slice(0, 60) : b === 'gorsel' ? (typeof d === 'string' && (DOSYA.test(d) || RESIM.test(d)) ? d : '') : yz(d, b === 'metin' ? 8000 : 240).trim(); }); return y; }
  function ayni(a, b){ return JSON.stringify(a) === JSON.stringify(b); }
  function zaman(x){ return isNaN(Date.parse(x)) ? '' : x; }
  function duzelt(k){
    if (!k || typeof k !== 'object' || !yz(k.id) || !TUR[k.tur] || !DURUM[k.durum] || !k.veren || !yz(k.veren.id)) return null; var ok = k.okundu || {};
    return { id:yz(k.id), no:yz(k.no), veren:{ id:yz(k.veren.id), adminId:yz(k.veren.adminId) || yz(k.veren.id), ad:yz(k.veren.ad) }, urun:yz(k.urun), tur:k.tur, durum:k.durum, zaman:zaman(k.zaman), son:zaman(k.son) || zaman(k.zaman), okundu:{ veren:!!ok.veren, yonetim:!!ok.yonetim },
      taslak:k.taslak ? temiz(k.tur, k.taslak) : null, surumler:dizi(k.surumler).map(function(s, i){ return { no:i + 1, ic:temiz(k.tur, s.ic), zaman:zaman(s.zaman), not:yz(s.not, 2000) }; }),
      kararlar:dizi(k.kararlar).filter(function(x){ return x && DURUM[x.sonuc]; }).map(function(x){ return { sonuc:x.sonuc, not:yz(x.not, 2000), kim:yz(x.kim), zaman:zaman(x.zaman), surum:+x.surum || 1 }; }),
      yayin:k.yayin && zaman(k.yayin.zaman) ? { zaman:k.yayin.zaman, adres:yz(k.yayin.adres, 300) } : null, icNot:dizi(k.icNot).map(function(n){ return { ad:yz(n.ad), metin:yz(n.metin, 2000), zaman:zaman(n.zaman) }; }),
      gecmis:dizi(k.gecmis).map(function(g){ var r = { ne:yz(g.ne), kim:yz(g.kim), zaman:zaman(g.zaman), not:yz(g.not, 2000) }; if (g.ic) r.ic = true; return r; }) };
  }
  var SONUC = { onaylandi:'Onaylandı', 'duzeltme-istendi':'Düzeltme istendi', reddedildi:'Reddedildi' };
  function adres(tur, baslik){ return 'https://' + TUR[tur].yol + G.slug(baslik); }
  function ornekler(m){
    return O.marka !== m ? [] : O.kayit.map(function(x, i){
      var v = { id:x.v[0], adminId:x.v[1], ad:x.v[2] }, s = dizi(x.s), kr = dizi(x.k), kisi = 'Örnek Temsilci 1', ekip = 'Reklam ekibi', ilk = x.z || s[0][1], g = [{ ne:'İçerik oluşturuldu', kim:ekip, zaman:ilk, ic:true }], son = ilk;
      s.forEach(function(y, n){ g.push({ ne:n ? 'Sürüm ' + (n + 1) + ' gönderildi' : 'Onaya gönderildi', kim:ekip, zaman:y[1], not:y[2] || '' }); son = y[1]; var q = kr[n]; if (q) { g.push({ ne:SONUC[q[0]], kim:kisi, zaman:q[2], not:q[1] }); son = q[2]; } });
      if (x.y) { g.push({ ne:'Yayına girdi', kim:ekip, zaman:x.y }); son = x.y; }
      var sonIc = s.length ? s[s.length - 1][0] : null;
      return { id:x.id, no:x.no || 'Mİ-2026-' + ('000' + (i + 1)).slice(-4), veren:v, urun:x.u, tur:x.t, durum:x.d, zaman:ilk, son:son, okundu:{ veren:x.d !== 'onay-bekliyor', yonetim:!!x.okundu || (x.d !== 'duzeltme-istendi' && x.d !== 'onaylandi') }, taslak:x.ic || null,
        surumler:s.map(function(y){ return { ic:y[0], zaman:y[1], not:y[2] || '' }; }), kararlar:kr.map(function(q, n){ return { sonuc:q[0], not:q[1], kim:kisi, zaman:q[2], surum:n + 1 }; }), yayin:x.y ? { zaman:x.y, adres:adres(x.t, sonIc.baslik) } : null, icNot:[], gecmis:g };
    });
  }
  /* Örnekler depoya yazılmaz; depoda yalnız bu tarayıcıda değişen ya da oluşturulan kayıtlar durur: { kayit:[…], silinen:[kimlik] }.
     Böylece örnek liste yenilenince herkes yenisini görür, yapılan onay ve düzeltmeler yerinde kalır. */
  var ORNEK = {};
  function ornekListe(m){ if (!ORNEK[m]) ORNEK[m] = JSON.stringify(ornekler(m).map(duzelt).filter(Boolean)); return JSON.parse(ORNEK[m]); }
  function oz(k){ return JSON.stringify([k.durum, k.taslak, k.surumler, k.kararlar, k.yayin, k.icNot, k.okundu]); }
  function depo(m){
    var s = null, e = null, d; try { s = localStorage.getItem(ON + m); if (s === null) e = localStorage.getItem(ESKI + m); } catch (x) {}
    try { d = JSON.parse(s !== null ? s : e); } catch (x) { d = null; }
    if (s === null && Array.isArray(d)) { /* eski biçim bütün örnekleri de saklıyordu: dokunulmamış olanlar bırakılır */
      var T = {}, L = d.map(duzelt).filter(Boolean); ornekListe(m).forEach(function(k){ T[k.id] = k; });
      return { kayit:L.filter(function(k){ return !T[k.id] || oz(T[k.id]) !== oz(k); }), silinen:L.length ? Object.keys(T).filter(function(i){ return /^mi-ornek-/.test(i) && T[i].durum === 'taslak' && !L.some(function(k){ return k.id === i; }); }) : [] };
    }
    d = d && typeof d === 'object' ? d : {}; return { kayit:dizi(d.kayit).map(duzelt).filter(Boolean), silinen:dizi(d.silinen).map(String) };
  }
  function oku(m){ var d = depo(m), V = {}; d.kayit.forEach(function(k){ V[k.id] = 1; }); d.silinen.forEach(function(i){ V[i] = 1; }); return d.kayit.concat(ornekListe(m).filter(function(k){ return !V[k.id]; })); }
  /* degisen: yazılacak kayıtlar; silinen: kaldırılacak kimlik */
  function yazDepo(m, degisen, kayit, silinen){
    var d = depo(m), V = {}; degisen.forEach(function(k){ V[k.id] = 1; }); if (silinen) { V[silinen] = 1; if (/^mi-o/.test(silinen)) d.silinen.push(silinen); }
    try { localStorage.setItem(ON + m, JSON.stringify({ kayit:degisen.concat(d.kayit.filter(function(k){ return !V[k.id]; })), silinen:d.silinen })); } catch (e) { return hata('kota'); }
    document.dispatchEvent(new CustomEvent('dada-mi', { detail:{ marka:m } })); return { ok:true, kayit:kayit };
  }
  function sadele(k){ k.taslak = null; delete k.icNot; k.gecmis = k.gecmis.filter(function(g){ return !g.ic; }); return k; }
  function liste(m, v){ var L = oku(m).sort(function(a, b){ return (Date.parse(b.son) || 0) - (Date.parse(a.son) || 0); }); return v == null ? L : L.filter(function(k){ return k.veren.id === String(v) && k.surumler.length; }).map(sadele); }
  function bul(m, id, v){ return liste(m, v).filter(function(k){ return k.id === String(id); })[0] || null; }
  function degistir(m, id, fn, v){ var L = oku(m), k = L.filter(function(x){ return x.id === String(id) && (v == null || (x.veren.id === String(v) && x.surumler.length)); })[0]; if (!k) return hata('yok'); return fn(k) || yazDepo(m, [k], k); }
  function iz(k, ne, kim, ek){ var z = simdi(), g = { ne:ne, kim:yz(kim).trim() || 'Reklam ekibi', zaman:z }; Object.keys(ek || {}).forEach(function(a){ g[a] = ek[a]; }); k.gecmis.push(g); if (!g.ic) k.son = z; return z; }

  /* ---------- ekip ---------- */
  function hazirIc(vid, urun, tur, L){ /* markanın hazır içeriği; önce henüz kullanılmamış olan */
    var S = O.setten ? O.setten(vid, urun, tur) : [], B = L.filter(function(k){ return k.veren.id === vid && k.tur === tur; }).map(function(k){ return calisma(k).baslik; }), bosta = S.filter(function(x){ return B.indexOf(x.baslik) < 0; })[0] || S[B.length % (S.length || 1)];
    var u = O.hazir[vid] || {}, a = Object.keys(u).filter(function(x){ return x.toLocaleLowerCase('tr') === urun.toLocaleLowerCase('tr'); })[0], ic = (a && u[a][tur] && (B.indexOf(u[a][tur].baslik) < 0 || !bosta) ? u[a][tur] : bosta) || O.genel[tur], koy = function(x){ return typeof x === 'string' ? x.split('{urun}').join(urun) : Array.isArray(x) ? x.map(koy) : x; }, y = {};
    Object.keys(ic).forEach(function(k){ y[k] = koy(ic[k]); }); return temiz(tur, y);
  }
  function olustur(m, g){
    var v = g && g.veren, u = yz(g && g.urun).trim(), T = dizi(g && g.turler).filter(function(t){ return O.turler.indexOf(t) > -1; }); if (!v || !v.id || !u || !T.length) return hata('eksik', 'Marka, ürün ve en az bir içerik türü seçin.');
    var L = oku(m), yil = simdi().slice(0, 4), n = L.reduce(function(t, k){ var x = /^Mİ-(\d{4})-(\d+)$/.exec(k.no); return x && x[1] === yil ? Math.max(t, +x[2]) : t; }, 0), Y = T.map(function(t, i){
      var k = duzelt({ id:'mi-' + Date.now().toString(36) + i + Math.random().toString(36).slice(2, 6), no:'Mİ-' + yil + '-' + ('000' + (n + i + 1)).slice(-4), veren:v, urun:u, tur:t, durum:'taslak', zaman:simdi(), okundu:{ veren:true, yonetim:true }, taslak:hazirIc(String(v.id), u, t, L) }); iz(k, 'İçerik oluşturuldu', g.kim, { ic:true }); return k; });
    return yazDepo(m, Y, Y);
  }
  function acik(k){ return k.durum === 'taslak' || k.durum === 'duzeltme-istendi' || k.durum === 'reddedildi'; }
  function calisma(k){ return k.taslak || (k.surumler.length ? k.surumler[k.surumler.length - 1].ic : temiz(k.tur, {})); }
  function kaydet(m, id, ic){ return degistir(m, id, function(k){ if (!acik(k)) return hata('kapali', 'Onaydaki ya da onaylanmış içerik düzenlenemez.'); k.taslak = temiz(k.tur, ic); k.son = simdi(); }); }
  function eksikler(tur, ic){ ic = temiz(tur, ic); return TUR[tur].alan.filter(function(a){ return ALAN[a][2] && !ic[a].length; }); }
  function gonder(m, id, g){
    return degistir(m, id, function(k){
      if (!acik(k)) return hata('kapali', 'Bu içerik zaten markaya gönderilmiş.'); var ic = temiz(k.tur, g.ic || calisma(k)), e = eksikler(k.tur, ic), s = k.surumler[k.surumler.length - 1]; if (e.length) return hata('eksik', 'Eksik alan: ' + e.map(function(a){ return etiket(k.tur, a); }).join(', ') + '.');
      if (s && ayni(s.ic, ic)) return hata('ayni', 'İçerikte değişiklik yok. Düzeltmeyi yapıp yeniden gönderin.');
      var nt = yz(g.not, 2000).trim(), z = iz(k, s ? 'Sürüm ' + (k.surumler.length + 1) + ' gönderildi' : 'Onaya gönderildi', g.kim, { not:nt }); k.surumler.push({ no:k.surumler.length + 1, ic:ic, zaman:z, not:nt }); k.taslak = null; k.durum = 'onay-bekliyor'; k.okundu = { veren:false, yonetim:true };
    });
  }
  function yayinla(m, id, kim){
    return degistir(m, id, function(k){ var s = k.surumler[k.surumler.length - 1], q = k.kararlar[k.kararlar.length - 1]; if (k.durum !== 'onaylandi' || !s || !q || q.sonuc !== 'onaylandi' || q.surum !== s.no) return hata('onaysiz', 'Marka onaylamadan yayınlanamaz.');
      var z = iz(k, 'Yayına girdi', kim); k.durum = 'yayinda'; k.yayin = { zaman:z, adres:adres(k.tur, s.ic.baslik) }; k.okundu = { veren:false, yonetim:true }; });
  }
  function sil(m, id){ var L = oku(m), k = L.filter(function(x){ return x.id === String(id); })[0]; if (!k) return hata('yok'); if (k.durum !== 'taslak' || k.surumler.length) return hata('kapali', 'Markaya gönderilmiş içerik silinemez.'); return yazDepo(m, [], k, k.id); }
  function not(m, id, g){ var mt = yz(g && g.metin, 2000).trim(); if (!mt) return hata('eksik', 'Not boş bırakılamaz.'); return degistir(m, id, function(k){ k.icNot.push({ ad:yz(g.ad) || 'Reklam ekibi', metin:mt, zaman:simdi() }); }); }

  /* ---------- marka ---------- */
  function karar(m, id, g){
    var nt = yz(g && g.not, 2000).trim(); if (!g || !SONUC[g.sonuc] || !g.veren) return hata('yok'); if (g.sonuc !== 'onaylandi' && !nt) return hata('eksik', 'Not zorunlu.');
    return degistir(m, id, function(k){ var s = k.surumler.length; if (k.durum !== 'onay-bekliyor' || +g.surum !== s) return hata('eski', 'İçerik bu arada değişti. Sayfayı yenileyip yeniden bakın.');
      var z = iz(k, SONUC[g.sonuc], yz(g.ad) || k.veren.ad, { not:nt }); k.kararlar.push({ sonuc:g.sonuc, not:nt, kim:yz(g.ad) || k.veren.ad, zaman:z, surum:s }); k.durum = g.sonuc; k.okundu = { veren:true, yonetim:false }; }, g.veren);
  }
  function okundu(m, id, taraf, v){ return degistir(m, id, function(k){ if (k.okundu[taraf]) return { ok:true, kayit:k }; k.okundu[taraf] = true; }, v); }
  function sayi(m, taraf, v){ return liste(m, v).filter(function(k){ return !k.okundu[taraf]; }).length; }
  function bekleyen(m, v){ return liste(m, v).filter(function(k){ return k.durum === 'onay-bekliyor'; }); }
  function dinle(fn){ window.addEventListener('storage', function(e){ if (e.key && e.key.indexOf(ON) === 0) fn(e.key.slice(ON.length)); }); document.addEventListener('dada-mi', function(e){ fn(e.detail.marka); }); }

  /* ---------- ekranda ---------- */
  function rozet(d){ var x = DURUM[d] || DURUM.taslak; return '<span class="pstat ' + x[1] + '">' + x[0] + '</span>'; }
  function gorselAdres(g){ return !g ? '' : RESIM.test(g) ? g : KOK + 'assets/marka-icerik/' + g + '.webp'; }
  function sonIc(k){ return k.surumler.length && !(k.taslak && acik(k)) ? k.surumler[k.surumler.length - 1].ic : calisma(k); }
  function gorunum(k, ic, o){
    var T = TUR[k.tur], u = k.urun, re = o && o.vurgu === false || !u ? null : new RegExp('(' + esc(u).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")((?:’|'|&#39;)?[\\p{L}]*)", 'giu');
    function y(s){ s = esc(s); return re ? s.replace(re, '<mark class="mi-urun">$1</mark>$2') : s; }
    function par(s){ return s.split(/\n\s*\n/).map(function(p){ return '<p>' + y(p).replace(/\n/g, '<br>') + '</p>'; }).join(''); }
    function bol(a, ic2){ return '<section class="mi-bolum mi-b-' + a + '"><h3>' + esc(etiket(k.tur, a)) + '</h3>' + ic2 + '</section>'; }
    var kn = KUNYE.filter(function(a){ return T.alan.indexOf(a) > -1 && ic[a]; }), g = gorselAdres(ic.gorsel);
    return '<article class="mi-icerik"><div class="mi-ust">' + (g ? '<img class="mi-gorsel" src="' + esc(g) + '" alt="' + esc(ic.baslik) + '">' : '') + '<div class="mi-bas"><div class="mi-etiketler"><span class="mi-tur">' + ik(T.ikon) + esc(T.ad) + '</span><span class="mi-isb">İş birliği · ' + esc(k.veren.ad) + '</span></div><h2>' + esc(ic.baslik || 'Başlık yok') + '</h2><p class="mi-ozet">' + y(ic.ozet || '') + '</p>'
      + (kn.length ? '<dl class="mi-kunye">' + kn.map(function(a){ return '<div><dt>' + esc(etiket(k.tur, a)) + '</dt><dd>' + esc(ic[a]) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div></div><div class="mi-govde' + (ic.malzeme ? ' mi-iki' : '') + '">'
      + (ic.malzeme ? bol('malzeme', '<ul>' + ic.malzeme.map(function(x){ return '<li>' + y(x) + '</li>'; }).join('') + '</ul>') : '') + (ic.metin ? '<div class="mi-yazi">' + par(ic.metin) + '</div>' : '')
      + (ic.adim ? bol('adim', '<ol>' + ic.adim.map(function(x){ return '<li>' + y(x) + '</li>'; }).join('') + '</ol>') : '') + (ic.durak ? bol('durak', '<ol>' + ic.durak.map(function(x){ return '<li>' + y(x) + '</li>'; }).join('') + '</ol>') : '') + (ic.dikkat ? bol('dikkat', par(ic.dikkat)) : '') + '</div></article>';
  }
  /* iki sürüm arasında değişen alanlar: [etiket, eski, yeni] (listede yalnız değişen maddeler) */
  function farklar(tur, a, b){
    return TUR[tur].alan.filter(function(x){ return !ayni(a[x], b[x]); }).map(function(x){ var f = ALAN[x][1]; if (f === 'gorsel') return [etiket(tur, x), [a[x]], [b[x]], 1]; if (f === 'satir') return [etiket(tur, x), [a[x]], [b[x]]];
      var p = f === 'liste' ? a[x] : a[x].split(/\n\s*\n/), q = f === 'liste' ? b[x] : b[x].split(/\n\s*\n/), e = p.filter(function(y){ return q.indexOf(y) < 0; }), y = q.filter(function(z){ return p.indexOf(z) < 0; }); return e.length || y.length ? [etiket(tur, x), e, y] : [etiket(tur, x), ['Sıra değişti'], q]; });
  }
  function farkCiz(k, no){
    var s = k.surumler[no - 1], e = k.surumler[no - 2]; if (!s || !e) return ''; function h(L, g, ad, s2){ return '<div class="' + s2 + '"><small>' + ad + '</small>' + (L.filter(Boolean).length ? L.map(function(x){ return g ? '<img src="' + esc(gorselAdres(x)) + '" alt="">' : '<p>' + esc(x) + '</p>'; }).join('') : '<p>Yok</p>') + '</div>'; }
    return (s.not ? '<p class="mi-not">' + esc(s.not) + '</p>' : '') + '<div class="mi-farklar">' + farklar(k.tur, e.ic, s.ic).map(function(f){ return '<div class="mi-fark"><b>' + esc(f[0]) + '</b>' + h(f[1], f[3], 'Sürüm ' + (no - 1), 'mi-eski') + h(f[2], f[3], 'Sürüm ' + no, 'mi-yeni') + '</div>'; }).join('') + '</div>';
  }
  function gecmis(k){ return '<ol class="mi-gecmis">' + k.gecmis.slice().reverse().map(function(g){ return '<li><b>' + esc(g.ne) + '</b><span>' + G.tarih(g.zaman) + ' · ' + esc(g.kim) + '</span>' + (g.not ? '<p>' + esc(g.not) + '</p>' : '') + '</li>'; }).join('') + '</ol>'; }
  function sonKarar(k){ return k.kararlar[k.kararlar.length - 1] || null; }

  window.DadaMI = { liste:liste, bul:bul, olustur:olustur, kaydet:kaydet, gonder:gonder, sil:sil, karar:karar, yayinla:yayinla, not:not, okundu:okundu, sayi:sayi, bekleyen:bekleyen, dinle:dinle, rozet:rozet, gorselAdres:gorselAdres, gorunum:gorunum, farkCiz:farkCiz, gecmis:gecmis, sonIc:sonIc, sonKarar:sonKarar, calisma:calisma, acik:acik, eksikler:eksikler, etiket:etiket, temiz:temiz,
    oneriler:function(vid){ return Object.keys(O.hazir[vid] || {}).concat(O.urunler ? O.urunler(vid) : []); }, turler:O.turler, TUR:TUR, DURUM:DURUM, ALAN:ALAN };
})();
