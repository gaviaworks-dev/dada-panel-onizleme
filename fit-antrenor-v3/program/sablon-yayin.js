/* Şablon kaydı ve yayın akışı (madde 85) · antrenör paneli. program-form.js ve kapak.js'ten sonra, kabuk.js'ten ÖNCE yüklenir.
   Kayıt: localStorage dadaProgram:fit = { "<şablon kimliği>": { durum, ozel, sahip, alan, gunler, gonderim, karar, onayli } } · yalnız bu tarayıcıda durur.
   Akış: Yayına Gönder → onay-bekliyor → DadaFit onaylar, düzeltme ister ya da reddeder. Yayındaki programda değişiklik yeniden onaya gider; sitede onaylı hâl kalır. */
(function () {
  'use strict';
  var ANAHTAR = 'dadaProgram:fit', Q = new URLSearchParams(location.search), D = document, PF = window.programForm;
  var DURUM = { taslak: ['off', 'Gönderilmedi'], 'onay-bekliyor': ['wait', 'Onay bekliyor'], 'duzeltme-istendi': ['warm', 'Düzeltme istendi'], yayinda: ['ok', 'Yayında'], 'yayindan-kaldirildi': ['off', 'Yayından kaldırıldı'] };
  var KUL = { taslak: ['off', 'Taslak'], aktif: ['ok', 'Aktif'], arsiv: ['off', 'Arşiv'] }, TIP = { guc: 'Güç', hipertrofi: 'Hipertrofi', kondisyon: 'Kondisyon', 'kilo-verme': 'Kilo verme', 'genel-form': 'Genel form', dayaniklilik: 'Dayanıklılık' }, SEV = { 1: 'Başlangıç', 2: 'Orta', 3: 'İleri' };
  function hepsi() { try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function kayit(id) { var d = hepsi(), k = id && Object.prototype.hasOwnProperty.call(d, id) ? d[id] : null; return k && typeof k === 'object' && k.alan ? k : null; }
  function yaz(id, k) { try { var d = hepsi(); d[id] = k; localStorage.setItem(ANAHTAR, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function sil(id) { try { var d = hepsi(); delete d[id]; localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) {} }
  function bildir(m, t) { if (window.kbBildir) window.kbBildir(m, null, t); }
  function tarih(z) { var t = new Date(z); return isNaN(t) ? '' : t.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }

  /* ---------- liste: kaydedilen ad, süre, durum ve sitedeki durumu satıra yazar ---------- */
  var L = D.getElementById('lSablon');
  if (L) {
    var T = L.querySelector('[data-satirlar]'), ornek = T.querySelector('tr[data-satir]').cloneNode(true);
    var liste = function () {
      var K = hepsi(); Object.keys(K).forEach(function (id) {
        var k = K[id], A = k && k.alan; if (!A || !A['program-adi']) return;
        var r = Array.prototype.filter.call(T.querySelectorAll('tr[data-satir]'), function (x) { return x.getAttribute('data-satir') === id; })[0], yeni = !r;
        if (yeni) { r = ornek.cloneNode(true); r.setAttribute('data-satir', id); r.setAttribute('data-href', 'sablon.html?id=' + encodeURIComponent(id)); r.querySelector('.row-acts a').href = 'sablon.html?id=' + encodeURIComponent(id); r.querySelector('[data-etk="Atama"]').innerHTML = '<span class="kb-kisa">0 danışan</span>'; r.querySelector('.sk-kapak').setAttribute('data-kapak', id); T.insertBefore(r, T.firstChild); }
        var ad = A['program-adi'], by = [TIP[A['ozel_program-tipi']], SEV[A.seviye]].filter(Boolean).join(' · '), su = A['sure-hafta'] + ' hafta · haftada ' + A['haftada-kac-gun'] + ' gün', d = KUL[A.ozel_durum] ? A.ozel_durum : 'taslak', n = r.querySelector('.rcp-name'), s = r.querySelector('[data-etk="Durum"]');
        n.textContent = ad; n.title = ad; r.querySelector('.rcp-by').textContent = by; r.querySelector('[data-etk="Süre"] .kb-kisa').textContent = su; r.querySelector('.kb-onay-kutu').setAttribute('aria-label', 'Seç: ' + ad);
        s.innerHTML = ''; var p = D.createElement('span'); p.className = 'pstat ' + KUL[d][0]; p.textContent = KUL[d][1]; s.appendChild(p);
        if (!k.ozel && k.durum !== 'taslak' && DURUM[k.durum]) { var y = D.createElement('span'); y.className = 'kb-alt-not'; y.textContent = 'Site: ' + DURUM[k.durum][1].toLocaleLowerCase('tr'); s.appendChild(y); }
        if (k.zaman) r.querySelector('[data-etk="Son güncelleme"] span').textContent = tarih(k.zaman); else if (yeni) r.querySelector('[data-etk="Son güncelleme"] span').textContent = '—';
        r.setAttribute('data-durum', d); r.setAttribute('data-baslik', ad); if (A['ozel_program-tipi']) { r.setAttribute('data-tip', A['ozel_program-tipi']); r.querySelector('.sk-kapak').setAttribute('data-tur', A['ozel_program-tipi']); } r.setAttribute('data-ara', [ad, by, su, r.querySelector('[data-etk="Atama"]').textContent, s.textContent].join(' '));
      }); window.dadaKapak.boya();
    };
    /* Kopyala (dis.js) satırı <kimlik>-kopya-<an> olarak ekler: içerik kendi kimliğine yazılır, satır kendi sayfasını açar; geri alınınca kayıt da gider */
    var HZ = window.sablonHazir, YK = [], satirlar = function () { return Array.prototype.slice.call(T.querySelectorAll('tr[data-satir]')); };
    var kopyalar = function () {
      satirlar().forEach(function (r) {
        var id = r.getAttribute('data-satir'), m = /^(.+)-kopya-\d+$/.exec(id), adres = 'sablon.html?id=' + encodeURIComponent(id); if (!m || r.getAttribute('data-href') === adres) return;
        var e = kayit(m[1]) || (HZ.alan[m[1]] ? { alan: HZ.alan[m[1]], gunler: HZ.gunler[m[1]] } : null); if (!e) return; var alan = JSON.parse(JSON.stringify(e.alan)); alan['program-adi'] = r.getAttribute('data-baslik'); alan.adres = ''; alan.ozel_durum = 'taslak';
        if (alan['push-baslik'] === 'Yeni program: ' + e.alan['program-adi']) alan['push-baslik'] = 'Yeni program: ' + alan['program-adi'];
        if (!yaz(id, { durum: 'taslak', ozel: e.ozel !== false, sahip: e.sahip || HZ.sahip, alan: alan, gunler: JSON.parse(JSON.stringify(e.gunler || [])), gonderim: null, karar: null, onayli: null, zaman: new Date().toISOString() })) { r.remove(); setTimeout(function () { bildir('Kopya kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu.', 'hata'); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }, 0); return; }
        YK.push(id); r.setAttribute('data-href', adres); Array.prototype.forEach.call(r.querySelectorAll('a[href^="sablon.html"]'), function (b) { b.href = adres; });
      });
      YK = YK.filter(function (id) { if (satirlar().some(function (r) { return r.getAttribute('data-satir') === id; })) return true; sil(id); return false; });
    };
    L.addEventListener('kb-liste-yenile', function () { var n = YK.length; kopyalar(); if (YK.length > n) liste(); });
    liste(); window.addEventListener('storage', function (e) { if (e.key === ANAHTAR) { liste(); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); } });
    return;
  }

  /* ---------- form ---------- */
  var F = D.getElementById('sablonForm'); if (!F || !PF) return;
  var ALAN = D.getElementById('icerik'), YENI = Q.get('yeni') === '1', ID = YENI ? '' : Q.get('id') || F.getAttribute('data-kayit-id'), KIM = (F.getAttribute('data-sahip') || '|').split('|'), bas = {}, ilk = '', ham = '', gonder = false;
  try { bas = JSON.parse(D.getElementById('dpKayitlar').textContent); } catch (e) {}
  function el(s) { return ALAN.querySelector(s); }
  var ozel = el('[data-alan-id="yalniz-danisanlarima-ozel"]');
  if (!YENI) {
    if (bas[ID] && bas[ID].form) PF.doldur(ALAN, bas[ID].form);
    var k0 = kayit(ID); if (k0) { ham = JSON.stringify([k0.alan, k0.gunler]); PF.doldur(ALAN, k0); ozel.checked = !!k0.ozel; ozel.toggleAttribute('checked', !!k0.ozel); if (k0.alan['program-adi']) el('.ph-sub').textContent = k0.alan['program-adi']; if (!bas[ID] && ID !== F.getAttribute('data-kayit-id')) Array.prototype.forEach.call(ALAN.querySelectorAll('.dp-tekli dd'), function (d, i) { d.textContent = i ? '—' : '0 danışan'; }); if (k0.zaman) Array.prototype.forEach.call(ALAN.querySelectorAll('.dp-tekli dt'), function (d) { if (d.textContent === 'Son güncelleme') d.nextElementSibling.textContent = tarih(k0.zaman); }); }
    Array.prototype.forEach.call(ALAN.querySelectorAll('a[href*="program-sablonu="]'), function (a) { a.href = 'atama.html?yeni=1&program-sablonu=' + encodeURIComponent(ID); });
  }
  /* onaya giden içerik: antrenöre özel alanlar dışındakiler */
  function icerik(y) { var A = {}; Object.keys(y.alan).sort().forEach(function (k) { if (k.indexOf('ozel_') && k !== 'yalniz-danisanlarima-ozel') A[k] = y.alan[k]; }); return JSON.stringify([A, y.gunler]); }

  function goster() {
    var k = kayit(ID) || { durum: 'taslak' }, o = ozel.checked, d = DURUM[k.durum] ? k.durum : 'taslak', x = DURUM[d], kr = k.karar, p = el('[data-sy-durum]'), n = el('[data-sy-not]'), b = el('[data-sy-gonder]'), g = el('[data-sy-site]'), m;
    if (o) { p.className = 'pstat off'; p.textContent = 'Siteye gitmez'; m = 'Yalnız danışanlarına atayabilirsin. Siteye göndermek için bu seçeneği kapat.'; }
    else {
      p.className = 'pstat ' + x[0]; p.textContent = kr && kr.sonuc === 'ret' && d === 'taslak' ? 'Reddedildi' : x[1];
      m = d === 'onay-bekliyor' ? (k.onayli ? 'Değişikliklerin onay bekliyor. Sitede onaylı hâli duruyor.' : 'DadaFit inceliyor. Onaylanınca sitede çıkar.') + (k.gonderim ? ' Gönderim: ' + tarih(k.gonderim) + '.' : '')
        : d === 'duzeltme-istendi' || (kr && kr.sonuc === 'ret' && d === 'taslak') ? (kr && kr.not ? 'DadaFit notu: ' + kr.not : 'DadaFit düzeltme istedi.')
        : d === 'yayinda' ? 'Sitede yayında. Değişiklik yaparsan yeniden onaya gider.' : d === 'yayindan-kaldirildi' ? 'Sitede görünmüyor. Yeniden göndermek için Yayına Gönder’e bas.' : 'Onaylanınca sitedeki Programlar’da çıkar.';
    }
    n.textContent = m; b.hidden = o || d === 'onay-bekliyor' || d === 'yayinda'; g.hidden = o || !(d === 'yayinda' || k.onayli); if (!g.hidden) g.href = '../../fit-site/program-detay-v1.html?slug=' + encodeURIComponent((k.onayli || k).alan.adres || ID);
  }
  function kaydet() {
    var y = PF.oku(ALAN), id = ID || window.dadaKapak.kimlikVer(y.alan['program-adi']), e = kayit(id) || {}, simdi = new Date().toISOString(), o = ozel.checked, d = e.durum || 'taslak', yeniIcerik = icerik(y), KP = window.dadaKapak, once = d, sitede = d === 'yayinda' || !!e.onayli, degisti = yeniIcerik !== ilk || KP.degisti(), m = '';
    if (!id) return; delete y.alan['yalniz-danisanlarima-ozel'];
    var k = Object.assign({}, e, { ozel: o, sahip: { id: KIM[0], ad: KIM[1] }, alan: Object.assign({}, e.alan, y.alan), gunler: y.gunler, gonderim: e.gonderim || null, karar: e.karar || null, onayli: e.onayli || null, zaman: simdi });
    if (o) { if (d === 'yayinda' || k.onayli) { d = 'yayindan-kaldirildi'; m = 'Program siteden kalktı; yalnız danışanlarına özel'; } else if (d === 'onay-bekliyor') { d = 'taslak'; m = 'Onaydan geri çekildi; program yalnız danışanlarına özel'; } k.onayli = null; }
    else if (gonder) { d = 'onay-bekliyor'; k.gonderim = simdi; k.karar = null; m = 'Onaya gönderildi. Onaylanınca sitede çıkar.'; }
    else if (d === 'yayinda' && degisti) { if (!k.onayli) k.onayli = { alan: e.alan, gunler: e.gunler, zaman: e.karar && e.karar.zaman || simdi }; d = 'onay-bekliyor'; k.gonderim = simdi; k.karar = null; m = 'Değişiklikler onaya gönderildi. Sitede onaylı hâli duruyor.'; }
    else if (d === 'onay-bekliyor' && degisti) k.gonderim = simdi;
    k.durum = d; gonder = false; KP.onayaKoy(k, id, once, sitede); /* sitede duran programın eski kapağı onaya kadar kayıtta bekler */
    if (!yaz(id, k)) { bildir('Şablon kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Yazdıkların formda duruyor.', 'hata'); F.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); return; }
    ID = id; ilk = yeniIcerik; ham = JSON.stringify([k.alan, k.gunler]); goster();
    KP.kaydet(id, function (oldu) { if (oldu && m) bildir(m); }); /* önce program, sonra kapak */
  }

  /* ---------- Özet sekmesi: seçili haftanın günlerinden hesaplanır ---------- */
  var O = el('[data-dp-program-ozet]'), EG = {}; try { EG = JSON.parse(O.getAttribute('data-dp-egz') || '{}'); } catch (e) {}
  function o(k, v) { var d = O.querySelector('[data-o="' + k + '"]'); if (d.textContent !== v) d.textContent = v; }
  function ozet() {
    var gun = 0, egz = 0, set = 0, dk = 0, B = { ust: 0, alt: 0, kardiyo: 0 };
    PF.gunler().forEach(function (G) { if (G.hidden) return; var h = PF.gunHesap(G); if (!h.egz.length) return; gun++; egz += h.egz.length; set += h.set; dk += h.dk; h.egz.forEach(function (e) { var b = (EG[e.slug] || '').split('|')[0]; if (b in B) B[b] += e.set || 0; }); });
    o('gun', gun + ' / 7'); o('egz', String(egz)); o('set', set + ' set'); o('sure', gun ? '~' + Math.round(dk / gun) + ' dk' : '—'); o('ust', B.ust + ' set'); o('alt', B.alt + ' set'); o('kardiyo', B.kardiyo + ' set');
    var hd = parseInt(el('[data-alan-id="haftada-kac-gun"]').value, 10) || 0, p = O.querySelector('[data-o="durum"]'), z = gun && gun >= hd ? ['ok', 'Hazır'] : gun && gun >= hd - 1 ? ['wait', 'Dengelenmeli'] : ['warm', 'Eksik plan']; p.className = 'pstat ' + z[0]; if (p.textContent !== z[1]) p.textContent = z[1];
    var h = el('[data-sy-hafta]'), a = el('[data-pe-ad]'); if (h && a && h.textContent !== a.textContent) h.textContent = a.textContent;
  }
  var bekle; function ozetSonra() { clearTimeout(bekle); bekle = setTimeout(ozet, 30); }

  D.addEventListener('DOMContentLoaded', function () {
    goster(); ozetSonra(); ['input', 'change', 'kb-secim', 'kb-blok', 'kb-sira', 'kb-degisti'].forEach(function (t) { ALAN.addEventListener(t, ozetSonra); });
    new MutationObserver(ozetSonra).observe(D.getElementById('blGun'), { childList: true, subtree: true, attributes: true, attributeFilter: ['data-deger', 'hidden'] });
    ozel.addEventListener('change', goster);
    window.addEventListener('load', function () { setTimeout(function () {
      ilk = YENI ? '' : icerik(PF.oku(ALAN));
      var eg = Q.get('egzersiz'); if (eg) { var ad = PF.egzersizEkle(eg); if (ad) { var t = D.querySelector('.sa-form-tab[data-panel="pPlan"]'); if (t) t.click(); bildir(ad + ' ilk güne eklendi'); } }
    }, 120); });
    D.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-sy-gonder]'), s = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]');
      if (b) {
        var eksik = window.kbEksikler(F); if (eksik.length) { window.kbEksikGoster(eksik); PF.hataAc(); return; }
        if (!PF.oku(ALAN).gunler.some(function (g) { return g.egzersizler.length; })) { D.querySelector('.sa-form-tab[data-panel="pPlan"]').click(); bildir('Önce en az bir güne egzersiz ekle', 'uyari'); return; }
        gonder = true; D.querySelector('.kb-kaydet [data-kaydet]').click(); return;
      }
      if (s && !s.closest('.kb-kaydet').classList.contains('is-kirli') && !F.querySelector('.has-error')) kaydet(); else if (s) gonder = false;
    });
    /* karar başka sekmede verilir: olay gelince ve bu sekmeye dönünce tazelenir */
    window.addEventListener('storage', function (e) { if (e.key === ANAHTAR) disaridan(); });
    window.addEventListener('focus', disaridan); D.addEventListener('visibilitychange', function () { if (!D.hidden) disaridan(); });
    function disaridan() {
      if (!ID) return; var k = kayit(ID); goster();
      if (k && JSON.stringify([k.alan, k.gunler]) !== ham && !YENI && !D.querySelector('.kb-kaydet').classList.contains('is-kirli')) location.reload();
    }
  });
})();
