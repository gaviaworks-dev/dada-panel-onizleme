/* Haftalık check-in, danışan tarafı. Kayıt yalnız bu tarayıcıda durur (localStorage `dadaCheckin:diet`). */
(function () {
  'use strict';
  var ANAHTAR = 'dadaCheckin:diet', BEN = { danisan: 'ceren-duman', ad: 'Ceren Duman' };
  var $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var ENERJI = ['', 'Çok düşük', 'Düşük', 'Orta', 'İyi', 'Çok iyi'];
  var OLCU = [['bel', 'Bel'], ['kalca', 'Kalça'], ['gogus', 'Göğüs'], ['kol', 'Kol'], ['bacak', 'Bacak'], ['yag', 'Yağ oranı']], HIS = { iyi: 'İyi', orta: 'Orta', zor: 'Zor' }, ACI = { on: 'Ön', yan: 'Yan', arka: 'Arka' };
  /* sayı alanı: [ad, birim, en az, en çok] */
  var SAYI = { kilo: ['Kilo', 'kg', 30, 300], bel: ['Bel', 'cm', 20, 250], kalca: ['Kalça', 'cm', 20, 250], gogus: ['Göğüs', 'cm', 20, 250], kol: ['Kol', 'cm', 10, 100], bacak: ['Bacak', 'cm', 20, 150], yag: ['Yağ oranı', '%', 3, 75], uyku: ['Uyku', 'saat', 0, 24], su: ['Su', 'litre', 0, 15] };
  var iki = function (n) { return (n < 10 ? '0' : '') + n; };
  var gunYaz = function (d) { return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); };
  var gunOku = function (s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  function pazartesi(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return gunYaz(x); }
  function haftaAdi(h) { var a = gunOku(h), b = new Date(a); b.setDate(b.getDate() + 6); return a.getDate() + (a.getMonth() === b.getMonth() ? '' : ' ' + AY[a.getMonth()]) + ' – ' + b.getDate() + ' ' + AY[b.getMonth()] + ' ' + b.getFullYear(); }
  function birimli(v, b) { return b === '%' ? '%' + sayiYaz(v) : sayiYaz(v) + ' ' + b; }
  function agriYaz(a) { return !a.var ? 'Yok' : a.yer || 'Var'; }
  function tarih(s) { var d = new Date(s); return isNaN(d) ? '' : iki(d.getDate()) + '.' + iki(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + iki(d.getHours()) + '.' + iki(d.getMinutes()); }
  var sayiYaz = function (n) { return String(n).replace('.', ','); };
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi != null) e.textContent = yazi; return e; }
  function ikon(a) { var i = el('i', 'fa-solid ' + a); i.setAttribute('aria-hidden', 'true'); return i; }

  /* ---- depo: kapalıysa null ---- */
  function depo() { try { var v = JSON.parse(localStorage.getItem(ANAHTAR) || '[]'); return Array.isArray(v) ? v.filter(function (k) { return k && typeof k === 'object'; }) : []; } catch (e) { return e instanceof SyntaxError ? [] : null; } }
  function kaydet(k) {
    var l = depo(); if (l === null) return 'kapali';
    var i = l.findIndex(function (x) { return x.id === k.id; });
    if (i > -1) l[i] = k; else l.unshift(k);
    try { localStorage.setItem(ANAHTAR, JSON.stringify(l)); return ''; } catch (e) { return /quota/i.test(e.name + ' ' + e.message) || e.code === 22 ? 'dolu' : 'kapali'; }
  }
  /* bu danışanın kayıtları; aynı haftada gerçek kayıt örneğin önüne geçer */
  function kayitlar() {
    var l = (depo() || []).filter(function (k) { return k.danisan === BEN.danisan && /^\d{4}-\d\d-\d\d$/.test(k.hafta); }), var_ = {};
    l.forEach(function (k) { var_[k.hafta] = 1; });
    return l.concat((window.DADA_CHECKIN_ORNEK || []).filter(function (k) { return !var_[k.hafta]; })).sort(function (a, b) { return a.hafta < b.hafta ? 1 : a.hafta > b.hafta ? -1 : 0; });
  }
  var BU = function () { return pazartesi(new Date()); };
  var yanitli = function (k) { return k.durum === 'yanitlandi' && k.yanit && k.yanit.metin; };
  function durumHapi(k) { return el('span', 'durum-hapi ' + (yanitli(k) ? 'acik' : 'bekleyen'), yanitli(k) ? 'Yanıtlandı' : 'Yanıt bekliyor'); }

  /* ---- Diyetisyenim sayfasındaki özet ---- */
  function ozet() {
    var K = $('#ciOzet'); if (!K) return;
    var h = BU(), k = kayitlar().filter(function (x) { return x.hafta === h; })[0], d = $('#ciOzetDurum');
    $('#ciOzetHafta').textContent = haftaAdi(h); d.textContent = '';
    if (k) d.appendChild(durumHapi(k));
    $('#ciOzetMetin').textContent = !k ? 'Bu haftanın check-in’ini henüz göndermedin.' : yanitli(k) ? 'Diyetisyenin yanıtladı.' : 'Diyetisyenine iletildi, yanıt bekliyor.';
    $('#ciOzetDugme').textContent = !k ? 'Check-in Yap' : yanitli(k) ? 'Yanıtı Gör' : 'Check-in’i Aç';
    $('#ciOzetDugme').setAttribute('href', 'check-in.html' + (k ? '#ciDurum' : ''));
  }

  /* ---- geçmiş ---- */
  function kayitKarti(k, acik) {
    var D = el('details', 'kart ci-kayit'), S = el('summary'), b = el('span', 'ci-kayit-ad'); D.dataset.hafta = k.hafta; D.open = !!acik;
    b.appendChild(el('b', '', haftaAdi(k.hafta))); b.appendChild(el('small', '', (k.ornek ? 'Örnek kayıt · ' : '') + sayiYaz(k.kilo) + ' kg · uyum %' + k.uyum));
    S.appendChild(b); S.appendChild(durumHapi(k)); S.appendChild(ikon('fa-chevron-down ci-ok')); D.appendChild(S);
    var G = el('div', 'ci-kayit-govde'), dl = el('dl', 'ci-degerler');
    function cift(a, v) { var x = el('div'); x.appendChild(el('dt', '', a)); x.appendChild(el('dd', '', v)); dl.appendChild(x); }
    cift('Kilo', sayiYaz(k.kilo) + ' kg');
    OLCU.forEach(function (o) { if (k.olcu && k.olcu[o[0]] != null) cift(o[1], birimli(k.olcu[o[0]], SAYI[o[0]][1])); }); if (HIS[k.his]) cift('Genel olarak', HIS[k.his]);
    if (k.uyku != null) cift('Uyku', sayiYaz(k.uyku) + ' saat'); if (k.enerji) cift('Enerji', ENERJI[k.enerji] + ' (' + k.enerji + ' / 5)'); cift('Plana uyum', '%' + k.uyum); if (k.su != null) cift('Su', sayiYaz(k.su) + ' litre'); if (k.agri && typeof k.agri === 'object') cift('Ağrı ya da rahatsızlık', agriYaz(k.agri));
    G.appendChild(dl);
    var F = (k.foto || []).filter(function (f) { return f && /^data:image\//.test(f.url); });
    if (F.length) { var fl = el('div', 'ci-kayit-foto'); F.forEach(function (f) { var x = el('figure'), r = el('img'); r.src = f.url; r.alt = (ACI[f.aci] || '') + ' fotoğraf'; x.appendChild(r); x.appendChild(el('figcaption', '', ACI[f.aci] || '')); fl.appendChild(x); }); G.appendChild(fl); }
    if (k.not) { var n = el('div', 'ci-not'); n.appendChild(el('b', '', 'Notun')); n.appendChild(el('p', '', k.not)); G.appendChild(n); }
    var y = el('div', 'ci-yanit' + (yanitli(k) ? '' : ' bos'));
    if (yanitli(k)) { y.appendChild(el('b', '', 'Diyetisyeninin yanıtı')); y.appendChild(el('p', '', k.yanit.metin)); y.appendChild(el('small', '', tarih(k.yanit.gonderim))); } else y.appendChild(el('p', '', 'Henüz yanıt yok. Yanıt gelince burada görünür.'));
    G.appendChild(y); G.appendChild(el('small', 'ci-gonderim', 'Gönderim: ' + tarih(k.gonderim))); D.appendChild(G); return D;
  }
  function gecmis() {
    var K = $('#ciGecmis'); if (!K) return; var acik = {}; $$('details', K).forEach(function (d) { if (d.open) acik[d.dataset.hafta] = 1; });
    var l = kayitlar(), ilk = !K.children.length; K.textContent = '';
    l.forEach(function (k, i) { K.appendChild(kayitKarti(k, ilk ? i === 0 : acik[k.hafta])); });
    if (!l.length) K.appendChild(el('p', 'giris-metni', 'Henüz check-in göndermedin.'));
  }

  /* ---- form ---- */
  var F, FOTO = {}, uyumSecildi = false, kirli = false, yuklenen = 0, formHafta = '';
  function buKayit() { var h = BU(); return kayitlar().filter(function (k) { return k.hafta === h && !k.ornek; })[0]; }
  function hata(ad, m) { var h = $('#' + ad + '-h'), g = $('#' + ad); if (h) { h.textContent = m || ''; h.classList.toggle('goster', !!m); } if (g && /INPUT/.test(g.tagName)) { g.classList.toggle('hatali', !!m); if (m) g.setAttribute('aria-invalid', 'true'); else g.removeAttribute('aria-invalid'); } }
  function sayiOku(ad) {
    var T = SAYI[ad], v = F.elements[ad].value.trim().replace(',', '.');
    if (!v) { var zor = ad === 'kilo' || ad === 'uyku'; hata(ad, zor ? T[0] + ' gerekli.' : ''); return zor ? NaN : null; }
    var n = /^\d+(\.\d+)?$/.test(v) ? Math.round(parseFloat(v) * 10) / 10 : NaN, iyi = n >= T[2] && n <= T[3];
    hata(ad, iyi ? '' : (T[1] === '%' ? '%' + T[2] + ' ile %' + T[3] : T[2] + ' ile ' + T[3] + ' ' + T[1]) + ' arasında bir sayı yaz.'); return iyi ? n : NaN;
  }
  function uyumYaz() { var u = $('#uyum'); $('#uyumDeger').textContent = uyumSecildi ? '%' + u.value : 'Seçilmedi'; u.setAttribute('aria-valuetext', uyumSecildi ? 'Yüzde ' + u.value : 'Seçilmedi'); u.classList.toggle('secildi', uyumSecildi); u.style.setProperty('--oran', u.value + '%'); }
  function fotoYaz() { $$('.ci-foto', F).forEach(function (K) { var u = FOTO[K.dataset.aci], r = $('img', K); r.hidden = !u; if (u) { r.src = u; r.alt = ACI[K.dataset.aci] + ' fotoğraf önizlemesi'; } else r.removeAttribute('src'); $('.ci-foto-bos', K).hidden = !!u; $('[data-foto-sil]', K).hidden = !u; }); }
  function gecenYaz() {
    var h = BU(), o = kayitlar().filter(function (k) { return k.hafta < h; })[0], p = gunOku(h); p.setDate(p.getDate() - 7);
    var on = o && o.hafta === gunYaz(p) ? 'Geçen hafta ' : 'Son kayıtta ';
    $$('[data-gecen]').forEach(function (e) { var a = e.dataset.gecen, m = '';
      if (o) { if (a === 'enerji') m = o.enerji ? ENERJI[o.enerji] : ''; else if (a === 'his') m = HIS[o.his] || ''; else if (a === 'uyum') m = o.uyum != null ? '%' + o.uyum : ''; else { var v = o.olcu && a in o.olcu ? o.olcu[a] : o[a]; m = v != null ? birimli(v, SAYI[a][1]) : ''; } }
      e.textContent = m ? on + m : ''; e.hidden = !m; });
  }
  function formDoldur(k) {
    Object.keys(SAYI).forEach(function (a) { var v = k ? (k.olcu && a in k.olcu ? k.olcu[a] : k[a]) : null; F.elements[a].value = v == null ? '' : sayiYaz(v); hata(a, ''); });
    $$('input[name=enerji]', F).forEach(function (r) { r.checked = !!k && +r.value === k.enerji; });
    var ag = k && k.agri && typeof k.agri === 'object' ? k.agri : null; sec('his', k && HIS[k.his] ? k.his : ''); sec('agri', ag ? (ag.var ? 'var' : 'yok') : ''); F.elements.agri_yer.value = ag && ag.yer || ''; agriAc();
    uyumSecildi = !!k; $('#uyum').value = k ? k.uyum : 50; uyumYaz(); F.elements.not.value = k ? k.not || '' : ''; sayac();
    FOTO = {}; (k && k.foto || []).forEach(function (f) { if (f && /^data:image\//.test(f.url)) FOTO[f.aci] = f.url; }); fotoYaz(); kirli = false;
  }
  function secili(ad) { var r = $('input[name=' + ad + ']:checked', F); return r ? r.value : ''; }
  function sec(ad, d) { $$('input[name=' + ad + ']', F).forEach(function (r) { r.checked = r.value === d; r._once = r.checked; }); }
  function agriAc() { $('#agriYer').hidden = secili('agri') !== 'var'; }
  function sayac() { $('#notSayac').textContent = F.elements.not.value.length + ' / 500'; }
  function durum() {
    var k = buKayit(), D = $('#ciDurum'); D.textContent = '';
    if (k) { var n = el('div', 'bilgi-notu ci-durum' + (yanitli(k) ? ' yanitli' : '')); n.appendChild(ikon(yanitli(k) ? 'fa-comment-dots' : 'fa-circle-check')); var m = el('div');
      m.appendChild(el('p', 'ci-durum-bas', yanitli(k) ? 'Bu haftanın check-in’i yanıtlandı' : 'Diyetisyenine iletildi, yanıt bekliyor'));
      m.appendChild(el('p', '', yanitli(k) ? k.yanit.metin : 'Gönderim: ' + tarih(k.gonderim) + '. Yanıt gelene kadar aşağıdan düzeltebilirsin.')); n.appendChild(m); D.appendChild(n); }
    F.hidden = !!(k && yanitli(k)); $('#ciGonder span').textContent = k ? 'Güncelle' : 'Gönder';
    if (depo() === null) hata('form', 'Tarayıcın kayıt tutmaya izin vermiyor; gizli pencereyi kapatıp yeniden dene.');
  }
  function tazele(zorla) { var h = BU(); $('#ciHafta').textContent = haftaAdi(h); if (zorla || !kirli || h !== formHafta) formDoldur(buKayit()); formHafta = h; durum(); gecenYaz(); gecmis(); }

  function kucult(dosya) {
    return new Promise(function (ok, red) {
      if (!/^image\//.test(dosya.type) && dosya.type) return red('Yalnız fotoğraf ekleyebilirsin.');
      var a = URL.createObjectURL(dosya), r = new Image();
      r.onload = function () { var o = Math.min(1, 900 / Math.max(r.naturalWidth, r.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(r.naturalWidth * o)); c.height = Math.max(1, Math.round(r.naturalHeight * o)); var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(r, 0, 0, c.width, c.height); URL.revokeObjectURL(a); ok(c.toDataURL('image/jpeg', 0.8)); };
      r.onerror = function () { URL.revokeObjectURL(a); red('Bu fotoğraf açılamadı. JPG ya da PNG dene.'); }; r.src = a;
    });
  }
  function form() {
    F = $('#ciForm'); if (!F) return;
    F.addEventListener('input', function (e) { kirli = true; var t = e.target; if (t.name === 'not') sayac(); if (t.id === 'uyum') { uyumSecildi = true; uyumYaz(); hata('uyum', ''); } if (t.name === 'enerji') hata('enerji', ''); if (t.classList.contains('hatali')) sayiOku(t.name); hata('form', ''); });
    /* isteğe bağlı seçim: seçili olana yeniden basınca seçim kalkar */
    $$('[data-birakilir]', F).forEach(function (r) { r.addEventListener('click', function () { var kalk = r._once; sec(r.name, kalk ? '' : r.value); if (r.name === 'agri') agriAc(); kirli = true; }); r.addEventListener('change', function () { if (r.name === 'agri') agriAc(); }); });
    ['click', 'keyup'].forEach(function (o) { $('#uyum').addEventListener(o, function (e) { if (o === 'keyup' && !/^(Arrow|Home|End|Page| |Enter)/.test(e.key)) return; if (!uyumSecildi) { uyumSecildi = true; kirli = true; uyumYaz(); hata('uyum', ''); } }); });
    F.addEventListener('focusout', function (e) { if (SAYI[e.target.name] && e.target.value.trim()) sayiOku(e.target.name); });
    $$('.ci-foto', F).forEach(function (K) { var g = $('input', K), a = K.dataset.aci;
      g.addEventListener('change', function () { var d = g.files[0]; g.value = ''; if (!d) return; yuklenen++; hata('foto', ''); kucult(d).then(function (u) { FOTO[a] = u; kirli = true; fotoYaz(); }, function (m) { hata('foto', m); }).then(function () { yuklenen--; }); });
      $('[data-foto-sil]', K).addEventListener('click', function () { delete FOTO[a]; kirli = true; fotoYaz(); g.focus(); }); });
    F.addEventListener('submit', function (e) { e.preventDefault(); if (yuklenen) { hata('form', 'Fotoğraf hazırlanıyor, birkaç saniye sonra yeniden dene.'); return; }
      var v = {}, kotu = []; Object.keys(SAYI).forEach(function (a) { v[a] = sayiOku(a); if (v[a] !== v[a]) kotu.push($('#' + a)); });
      var en = $('input[name=enerji]:checked', F); hata('enerji', en ? '' : 'Enerjini seç.'); if (!en) kotu.push($('input[name=enerji]', F));
      hata('uyum', uyumSecildi ? '' : 'Plana uyumunu kaydırarak seç.'); if (!uyumSecildi) kotu.push($('#uyum'));
      if (kotu.length) { kotu.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; }); hata('form', 'İşaretli alanları düzelt.'); kotu[0].focus({ preventScroll: true }); kotu[0].closest('.alan').scrollIntoView({ block: 'center' }); return; }
      var eski = buKayit(); if (eski && yanitli(eski)) { tazele(true); return; }
      var olcu = {}; OLCU.forEach(function (o) { if (v[o[0]] != null) olcu[o[0]] = v[o[0]]; });
      var k = { id: eski ? eski.id : 'ci-' + Date.now(), danisan: BEN.danisan, ad: BEN.ad, hafta: BU(), gonderim: new Date().toISOString(), kilo: v.kilo, olcu: olcu, foto: ['on', 'yan', 'arka'].filter(function (a) { return FOTO[a]; }).map(function (a) { return { aci: a, url: FOTO[a] }; }), uyku: v.uyku, enerji: +en.value, uyum: +$('#uyum').value, su: v.su, his: secili('his') || null, agri: secili('agri') ? { var: secili('agri') === 'var', yer: secili('agri') === 'var' ? F.elements.agri_yer.value.trim() : '' } : null, not: F.elements.not.value.trim(), durum: 'yanit-bekliyor', yanit: null };
      var s = kaydet(k); if (s) { hata('form', s === 'dolu' ? 'Tarayıcıda yer kalmadı. Bir fotoğrafı kaldırıp yeniden dene; yazdıkların duruyor.' : 'Tarayıcın kayıt tutmaya izin vermiyor; gizli pencereyi kapatıp yeniden dene.'); return; }
      tazele(true); $('#ciDurum').focus({ preventScroll: true }); $('#ciDurum').scrollIntoView({ block: 'center' }); });
    window.addEventListener('beforeunload', function (e) { if (kirli) { e.preventDefault(); e.returnValue = ''; } });
    tazele(true);
  }
  /* diyetisyenden gelen okunmamış mesaj sayısı: menü, sekme ve giriş kartı */
  function mesajSay() {
    var n = 0; try { n = JSON.parse(localStorage.getItem('dadaMesaj:diet') || '[]').filter(function (m) { return m && m.danisan === BEN.danisan && m.yon === 'uzman' && !m.okundu; }).length; } catch (e) {}
    $$('[data-mesaj-say]').forEach(function (e) { var kart = e.dataset.mesajSay === 'yeni'; e.hidden = !n; e.textContent = kart ? n + ' yeni mesaj' : n; if (!kart) e.setAttribute('aria-label', n + ' okunmamış mesaj'); });
  }
  function yenile() { ozet(); mesajSay(); if (F) tazele(false); }
  window.addEventListener('storage', function (e) { if (e.key === ANAHTAR || e.key === null) yenile(); else if (e.key === 'dadaMesaj:diet') mesajSay(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) yenile(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) yenile(); });
  /* dar ekranda seçili sekme görünür başlasın */
  function sekmeGoster() { var a = $('.sekmeler .sekme.aktif'), r = a && a.parentElement; if (r && r.scrollWidth > r.clientWidth) r.scrollLeft += a.getBoundingClientRect().right - r.getBoundingClientRect().right + 8; }
  document.addEventListener('DOMContentLoaded', function () { sekmeGoster(); if (window.ResizeObserver && $('.sekmeler')) { var go = new ResizeObserver(sekmeGoster); $$('.sekmeler, .sekme').forEach(function (e) { go.observe(e); }); } ozet(); form(); mesajSay(); if ($('[data-mesaj]')) setInterval(mesajSay, 1500); });
})();
