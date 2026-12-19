/* Madde 107 · sitedeki sahiplenme talepleri ve salon başvuruları (biçim: docs/v3/sahiplenme-sozlesme.md).
   sahiplenme.html, sahiplenme-talebi.html, salon-basvurulari.html ve salon-basvuru.html içinde talep-detay.js'ten hemen ÖNCE yüklenir:
   satır ve kayıt, ortak betikler kurulmadan yazılır.
   Kayıt    localStorage dadaSahiplen:fit. Site yazar; burada yalnız durum ve karar eklenir.
   Kendi    dadaSahiplenOnay:fit = { "<kayıt>": { gecmis: [{z, s}], sonuc } }: geçmiş ve yalnız ekibin gördüğü karar notu; başvurana gitmez. */
(function(){
  'use strict';
  var DEPO = 'dadaSahiplen:fit', BIZ = 'dadaSahiplenOnay:fit', TALEP = 'fit-sahiplenme', BASVURU = 'fit-salon-basvuru';
  var GORSEL = /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/]+=*$/, PDF = /^data:application\/pdf;base64,[A-Za-z0-9+/]+=*$/;
  var SALON = ['ornek-spor-merkezi', 'ornek-pilates-studyosu', 'ornek-yuzme-havuzu', 'ornek-dovus-sporlari-salonu', 'ornek-yoga-evi', 'ornek-crossfit-kutusu'];
  var DURUM = { 'yeni': ['yeni', 'Yeni', 'wait'], 'belge-inceleniyor': ['belge-inceleniyor', 'Belge inceleniyor', 'wait'], 'cakisan-talep': ['cakisan-talep', 'Çakışan talep', 'info'], 'eksik-belge': ['eksik-belge', 'Eksik belge', 'warm'],
    'devredildi': ['devredildi', 'Devredildi', 'ok'], 'onaylandi': ['onaylandi', 'Onaylandı', 'ok'], 'reddedildi': ['reddedildi', 'Reddedildi', 'off'] };

  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function nesne(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function yz(x){ return typeof x === 'string' || typeof x === 'number' ? String(x).trim() : ''; }
  function dizi(x){ return Array.isArray(x) ? x : []; }
  function oku(a){ try { var v = JSON.parse(localStorage.getItem(a) || '{}'); return nesne(v) ? v : {}; } catch (e) { return {}; } }
  function yaz(a, v){ try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function oturum(a){ try { return JSON.parse(sessionStorage.getItem('tdKarar:' + a) || '{}') || {}; } catch (e) { return {}; } }
  function tarih(z){ var d = new Date(z), g = {}; if (!z || isNaN(d)) return ''; new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + ' ' + g.hour + '.' + g.minute; }
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t || 'uyari'); }

  function hepsi(tur){ var D = oku(DEPO); return Object.keys(D).map(function(i){ return D[i]; }).filter(function(k){ return nesne(k) && yz(k.id) && D[k.id] === k && nesne(k.salon) && (!tur || k.tur === tur); }).sort(function(a, b){ return yz(b.zaman).localeCompare(yz(a.zaman)); }); }
  function kapaliMi(k){ return k.durum === 'reddedildi' || k.durum === 'devredildi' || k.durum === 'onaylandi'; }
  /* bu kayıtların kararı kalıcı depoda durur; ortak betiğin oturum kopyası silinir ki geçmiş iki kez yazılmasın */
  function oturumTemizle(){ [TALEP, BASVURU].forEach(function(a){ var o = oturum(a), n = 0; hepsi().forEach(function(k){ if (k.id in o) { delete o[k.id]; n++; } }); if (n) try { sessionStorage.setItem('tdKarar:' + a, JSON.stringify(o)); } catch (e) {} }); }
  oturumTemizle();

  var kaynak = $('#tdKayit'), V = kaynak ? JSON.parse(kaynak.textContent) : null, ANAHTAR = kaynak ? kaynak.getAttribute('data-anahtar') : '';
  /* aynı salon için gelen, reddedilmemiş öbür talepler: sitedekiler ve sayfanın örnek kayıtları */
  var ORNEK = { 'ornek-yuzme-havuzu': ['ornek-yuzme-havuzu'], 'ornek-yoga-evi': ['ornek-yoga-evi'], 'ornek-dovus-sporlari-salonu': ['ornek-dovus-sporlari-salonu', 'ornek-dovus-sporlari-salonu-2'], 'ornek-spor-merkezi': ['ornek-spor-merkezi'] };
  function cakisanlar(k){
    var o = oturum(TALEP);
    return hepsi('sahiplenme').filter(function(x){ return x.id !== k.id && x.salon.kimlik === k.salon.kimlik && x.durum !== 'reddedildi'; }).map(function(x){ return x.id; })
      .concat((ORNEK[k.salon.kimlik] || []).filter(function(i){ return !(o[i] && o[i].durum && o[i].durum[0] === 'reddedildi'); }));
  }
  function durumu(k){ return k.tur === 'sahiplenme' && k.durum === 'yeni' && cakisanlar(k).length ? DURUM['cakisan-talep'] : DURUM[k.durum] || DURUM.yeni; }

  /* ---------- liste: her kayıt bir satır; karar belgelerin göründüğü ayrıntı sayfasında verilir ---------- */
  var BELGE = { 'vergi-levhasi': 'Vergi levhası', 'imza-sirkuleri': 'İmza sirküleri', 'yetki-yazisi': 'Yetki yazısı', 'isyeri-ruhsati': 'İşyeri ruhsatı', 'kira-sozlesmesi': 'Kira sözleşmesi', 'diger': 'Diğer' };
  var BRANS = { 'Fitness': 'fitness', 'Pilates': 'pilates', 'Yoga': 'yoga', 'Yüzme': 'yuzme', 'CrossFit': 'crossfit', 'Dövüş sporları': 'dovus-sporlari', 'Tenis': 'tenis' };
  function belgeler(k){ return dizi(k.belgeler).filter(nesne); }
  (function(){
    var S = $('[data-td-liste="' + TALEP + '"]'), L = S || $('[data-td-liste="' + BASVURU + '"]'), tb = L && $('tbody[data-satirlar]', L), ornek = tb && $('tr[data-satir]', tb); if (!ornek) return;
    var ilk = tb.firstChild, sayac = {};
    hepsi(S ? 'sahiplenme' : 'basvuru').forEach(function(k){
      var r = ornek.cloneNode(true), d = durumu(k), t = tarih(k.zaman), ad = yz(k.salon.ad), yer = yz(k.salon.yer), b = belgeler(k)[0], bt = b && BELGE[b.tur] ? b.tur : '', br = dizi(k.branslar).map(yz);
      $$('.kb-karar, [data-pencere], .kb-sec-hucre input', r).forEach(function(e){ e.remove(); });
      r.setAttribute('data-satir', k.id); r.setAttribute('data-baslik', ad); r.setAttribute('data-durum', d[0]); r.setAttribute('data-site-kaydi', k.tur);
      if (S) { r.setAttribute('data-suz', k.id); r.setAttribute('data-belge', bt); } else { r.setAttribute('data-brans', br.map(function(x){ return BRANS[x] || x; }).join('|')); r.setAttribute('data-href', 'salon-basvuru.html?id=' + encodeURIComponent(k.id)); }
      var n = $('.rcp-name', r), y = $('.rcp-by', r), h = $$('.kb-kisa', r), ek = S ? [yz(k.kisi), b ? BELGE[b.tur] || yz(b.ad) : 'Belge yok'] : [br.join(', '), yz(k.kisi)], p = $('.pstat', r);
      n.textContent = n.title = ad; y.textContent = y.title = yer; ek.forEach(function(v, i){ if (h[i]) h[i].textContent = v; });
      $('.kb-tarih', r).textContent = t.slice(0, 10); p.className = 'pstat ' + d[2]; p.textContent = d[1];
      r.setAttribute('data-ara', [ad, yer].concat(ek, [t, d[1], yz(k.no)]).join(' '));
      $$('.row-acts a[href]', r).forEach(function(a){ a.href = (S ? 'sahiplenme-talebi.html?id=' : 'salon-basvuru.html?id=') + encodeURIComponent(k.id); });
      tb.insertBefore(r, ilk); sayac[d[0]] = (sayac[d[0]] || 0) + 1;
      var sz = S && bt && $('[data-suz="belge"] .kb-secim-liste'); if (sz && !$('[data-deger="' + bt + '"]', sz)) { var o = document.createElement('button'); o.type = 'button'; o.setAttribute('data-deger', bt); o.setAttribute('data-ad', BELGE[bt]); o.textContent = BELGE[bt]; sz.appendChild(o); }
    });
    $$('[data-kpi-suz]').forEach(function(c){ var s = sayac[c.getAttribute('data-kpi-suz').split('|')[2]], n = $('.kpi-num', c); if (s) n.textContent = +n.textContent + s; });
  })();

  /* ---------- ayrıntı: kayıt, sayfanın örnek kayıtlarının yanına eklenir ---------- */
  var ID = new URLSearchParams(location.search).get('id') || '', X = null;
  function kayit(k){
    var s = k.tur === 'sahiplenme', b = oku(BIZ)[k.id] || {}, t = tarih(k.zaman), kr = k.karar, ad = yz(k.salon.ad), yer = yz(k.salon.yer), kisi = yz(k.kisi), oz = b.sonuc, olay = [];
    dizi(b.gecmis).forEach(function(g){ if (nesne(g) && Array.isArray(g.s)) olay.push(g); });
    belgeler(k).forEach(function(x){ if (x.tur === 'ek') olay.push({ z: yz(x.zaman), s: ['Ek belge geldi', tarih(x.zaman) + ' · ' + kisi, yz(x.dosya)] }); });
    olay.push({ z: yz(k.zaman), s: [s ? 'Talep alındı' : 'Başvuru alındı', t + ' · ' + kisi, ''] }); olay.sort(function(x, y){ return yz(y.z).localeCompare(yz(x.z)); });
    var K = { baslik: ad, alt: ad + (s ? ' · ' + yer : ' · ' + yz(k.no)), kisi: kisi, telefon: yz(k.telefon).replace(/^\+90\s*/, ''), eposta: yz(k.eposta), durum: durumu(k), tarih: t, gecmis: olay.map(function(x){ return x.s; }),
      belgeler: belgeler(k).map(function(x){ return { ad: yz(x.ad), dosya: yz(x.dosya), bilgi: yz(x.boyut), tarih: tarih(x.zaman).slice(0, 10), durum: kapaliMi(k) && k.durum !== 'reddedildi' ? 'dogrulandi' : 'incelenecek' }; }) };
    if (s) {
      Object.assign(K, { salon: ad, yer: yer, gorev: yz(k.gorev), gorevAd: yz(k.gorevAd), aciklama: yz(k.aciklama), adres: '', salonHref: SALON.indexOf(k.salon.kimlik) > -1 ? 'salon.html?id=' + k.salon.kimlik : '' });
      if (kapaliMi(k)) K.sonuc = nesne(oz) ? oz : { tarih: tarih(nesne(kr) && kr.zaman), kisi: nesne(kr) && yz(kr.kim) || '', gerekce: nesne(kr) && yz(kr.gerekce) || '', gerekceAd: 'Ret gerekçesi' };
      K.cakisan = kapaliMi(k) ? [] : cakisanlar(k);
    } else Object.assign(K, { ad: ad, il: yz(k.il), ilce: yz(k.ilce), adres: yz(k.adres), brans: dizi(k.branslar).map(yz).join('|'), web: yz(k.web), epD: 'bekleniyor', adD: 'bekleniyor', epB: 'Henüz doğrulanmadı', adB: 'Henüz bakılmadı', nott: '' });
    return K;
  }
  if (kaynak) {
    hepsi(ANAHTAR === TALEP ? 'sahiplenme' : 'basvuru').forEach(function(k){ V.kayitlar[k.id] = kayit(k); if (k.id === ID) X = k; });
    if (ANAHTAR === TALEP) Object.keys(ORNEK).forEach(function(s){ ORNEK[s].forEach(function(i){ var o = V.kayitlar[i], y = hepsi('sahiplenme').filter(function(x){ return x.salon.kimlik === s && !kapaliMi(x); }).map(function(x){ return x.id; }); if (o && !o.sonuc && y.length) o.cakisan = (o.cakisan || []).concat(y); }); });
    kaynak.textContent = JSON.stringify(V);
    if (!X && /^(sahip|basvuru)-.*\d+$/.test(ID)) document.addEventListener('DOMContentLoaded', function(){ listeye('Bu kayıt artık yok'); });
  }
  function listeye(m){ bildir(m + '; listeye dönülüyor'); window.kbGecisOnayli = true; setTimeout(function(){ location.href = ANAHTAR === TALEP ? 'sahiplenme.html' : 'salon-basvurulari.html'; }, 1800); }

  /* ---------- başvuru: beyan edilen saat, fiyat, özellik ve olanaklar; girilmeyen alan boş kalır ---------- */
  if (X && X.tur === 'basvuru') {
    function isaret(i, v){ i.checked = !!v; i.defaultChecked = !!v; }
    var S7 = dizi(X.saatler); isaret($('.se-724 input'), X.yediYirmiDort);
    $$('.dp-saat').forEach(function(R, n){ var g = nesne(S7[n]) ? S7[n] : {}; isaret($('.toggle input', R), !g.kapali); $$('.ds-aralik [data-ds]', R).forEach(function(e){ var v = yz(g[e.getAttribute('data-ds')]); e.setAttribute('data-deger', /^\d\d:\d\d$/.test(v) ? v.replace(':', '.') : ''); }); });
    [['az', 'az'], ['cok', 'cok']].forEach(function(x){ var i = $('[data-fiyat-ucu="' + x[0] + '"]'), v = nesne(X.fiyat) ? X.fiyat[x[1]] : null; if (typeof v === 'number' && isFinite(v)) { i.value = v.toLocaleString('tr-TR'); i.setAttribute('value', i.value); } });
    $$('[data-alan-id="fiyat-araligi-beyan"] input').forEach(function(i){ isaret(i, false); });
    $$('[data-se-ozellik]').forEach(function(i){ isaret(i, dizi(X.ozellikler).indexOf($('span', i.closest('label')).textContent.trim()) > -1 || dizi(X.ozellikler).indexOf(i.value) > -1); });
    $('[data-alan-id="olanaklar"]').setAttribute('data-deger', dizi(X.olanaklar).map(yz).join('|'));
    $$('[data-se-eski] input').forEach(function(i){ i.value = ''; i.setAttribute('value', ''); });
  }

  /* ---------- karar ---------- */
  function kararYaz(sonuc, gerekce, kim, satir, ozet){
    var D = oku(DEPO), r = D[ID], z = new Date().toISOString(); if (!nesne(r)) { listeye('Bu kayıt artık yok'); return; }
    var s = r.tur === 'sahiplenme', yeni = { onayla: s ? 'devredildi' : 'onaylandi', 'ek-belge': s ? 'belge-inceleniyor' : 'eksik-belge', reddet: 'reddedildi' }[sonuc];
    if (yeni) { r.durum = yeni; r.karar = { sonuc: sonuc, gerekce: gerekce, kim: kim, zaman: z }; }
    var B = oku(BIZ), v = nesne(B[ID]) ? B[ID] : {}; Object.keys(B).forEach(function(i){ if (!D[i]) delete B[i]; });
    v.gecmis = [{ z: z, s: satir }].concat(dizi(v.gecmis)).slice(0, 50); if (ozet) v.sonuc = ozet; B[ID] = v;
    if (s && sonuc === 'onayla') oburKapat(D, B, r.salon.kimlik, r.kisi, z);
    if (!yaz(DEPO, D) || !yaz(BIZ, B)) bildir('Karar kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu', 'hata');
  }
  /* bir talep onaylanınca aynı salonun açık öbür talepleri kapanır */
  function oburKapat(D, B, salon, kisi, z){
    var m = 'Salon başka bir yetkiliye devredildi.';
    Object.keys(D).forEach(function(i){ var k = D[i]; if (i === ID || !nesne(k) || k.tur !== 'sahiplenme' || !nesne(k.salon) || k.salon.kimlik !== salon || kapaliMi(k)) return;
      k.durum = 'reddedildi'; k.karar = { sonuc: 'reddet', gerekce: m, kim: 'Sistem', zaman: z }; var b = nesne(B[i]) ? B[i] : {}; b.sonuc = { tarih: tarih(z), kisi: 'Sistem', gerekce: yz(kisi) + ' adlı kişinin talebi onaylandı.', gerekceAd: 'Ret gerekçesi' }; b.gecmis = [{ z: z, s: ['Reddedildi', tarih(z) + ' · Sistem', b.sonuc.gerekce] }].concat(dizi(b.gecmis)); B[i] = b; });
  }
  if (kaynak && ANAHTAR === TALEP) document.addEventListener('td-karar', function(e){
    var k = e.detail; setTimeout(oturumTemizle, 0);
    if (X && k.id === ID) { e.preventDefault(); kararYaz(k.deger, k.gerekce, k.kisi, k.satir, k.sonuc); return; }
    if (k.deger !== 'onayla') return;
    var s = Object.keys(ORNEK).filter(function(x){ return ORNEK[x].indexOf(k.id) > -1; })[0], D = oku(DEPO), B = oku(BIZ); if (!s) return;
    oburKapat(D, B, s, V.kayitlar[k.id].kisi, new Date().toISOString()); yaz(DEPO, D); yaz(BIZ, B);
  });
  /* başvuru sayfasında ortak betik olay atmaz, kararı oturuma yazar: tıklamadan sonra oradan alınıp kalıcı depoya taşınır */
  if (X && ANAHTAR === BASVURU) window.addEventListener('load', function(){
    document.addEventListener('click', function(e){
      if (!e.target.closest || !e.target.closest('[data-td-islem="karar"]')) return;
      var sc = $('.kb-secim[data-td-gerekli]').getAttribute('data-deger');
      setTimeout(function(){ var o = oturum(BASVURU)[ID], g = o && dizi(o.gecmis)[0]; if (!g) return; oturumTemizle(); kararYaz(sc, yz(g[2]), yz(g[1]).split(' · ').pop(), g, null); }, 0);
    });
  });

  /* ---------- gerçek belge: sitede yüklenen dosya açılır ya da iner; yalnız adı saklandıysa söylenir ---------- */
  function blob(v){ var h = atob(v.slice(v.indexOf(',') + 1)), u = new Uint8Array(h.length); for (var i = 0; i < h.length; i++) u[i] = h.charCodeAt(i); return new Blob([u], { type: v.slice(5, v.indexOf(';')) }); }
  function sinirli(u){ setTimeout(function(){ URL.revokeObjectURL(u); }, 60000); return u; }
  if (X) window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-td-onizle],[data-td-indir]'); if (!b) return;
    var f = b.getAttribute('data-dosya'), a = b.getAttribute('data-ad'), k = belgeler(oku(DEPO)[ID] || X).filter(function(x){ return yz(x.dosya) === f && yz(x.ad) === a; })[0]; if (!k) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var v = yz(k.veri), g = GORSEL.test(v), p = PDF.test(v); if (!g && !p) { bildir('Bu önizlemede dosyanın yalnız adı saklandı; kendisi açılamıyor'); return; }
    if (b.hasAttribute('data-td-indir')) { var l = document.createElement('a'); l.href = sinirli(URL.createObjectURL(blob(v))); l.download = g ? f.replace(/\.[^.]+$/, '') + (v.indexOf('image/png') > 0 ? '.png' : '.jpg') : f; document.body.appendChild(l); l.click(); l.remove(); bildir(l.download + ' indirildi', 'ok'); return; }
    if (p) { window.open(sinirli(URL.createObjectURL(blob(v))), '_blank', 'noopener'); return; }
    var t = $('#shBelge') || document.body.appendChild(Object.assign(document.createElement('template'), { id: 'shBelge' })); t.setAttribute('data-baslik', a); t.setAttribute('data-alt', f + ' · ' + yz(k.boyut));
    t.innerHTML = '<div class="kb-kap-govde"><div class="kb-belge-onizleme td-onizleme is-resim"><img class="td-buyuk" alt=""></div></div><div class="kb-kap-alt-cubuk"><button type="button" class="btn btn-acc btn-sm" data-td-indir><i class="fa-solid fa-download" aria-hidden="true"></i>İndir</button></div>';
    var im = $('img', t.content), dg = $('button', t.content); im.setAttribute('src', v); im.alt = a; dg.setAttribute('data-dosya', f); dg.setAttribute('data-ad', a); window.kbAc('shBelge');
  }, true);

  /* öbür sekmede yeni talep ya da ek belge gelirse: liste yenilenir, açık ayrıntıda söylenir */
  function imzaAl(){ return hepsi().map(function(k){ return k.id + k.durum + belgeler(k).length; }).join(); }
  var imza = imzaAl();
  window.addEventListener('storage', function(e){
    if (e.key !== DEPO && e.key !== null) return; var y = imzaAl(); if (y === imza) return; imza = y;
    if (X) { var n = oku(DEPO)[ID]; if (!n) listeye('Bu kayıt artık yok'); else if (belgeler(n).length !== belgeler(X).length) bildir('Yeni belge geldi; görmek için sayfayı yenileyin'); }
    else if (!kaynak && !$$('.kb-pencere, .kb-cekmece, .sa-modal').some(function(x){ return x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; })) location.reload();
  });
})();
