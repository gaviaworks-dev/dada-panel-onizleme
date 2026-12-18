/* Madde 86 · işletme kapağı ve logosunun onayı. Fit ve Gourmet admin aynı dosyayı kullanır; birinde değişen öbürüne de kopyalanır.
   Liste ve ayrıntı sayfasında talep-detay.js'ten hemen ÖNCE yüklenir: satır ve kayıt, ortak betikler kurulmadan yazılır.
   Kayıt    localStorage dadaIsletme:<marka> (biçim: isletme-gorsel-sozlesme.md). Burada yalnız durum, karar ve onayli yazılır.
   Kendi    dadaIsletmeOnay:<marka> = { "<kayıt>": { gecmis, sonuc, alanlar } }: geçmiş ve yalnız ekibin gördüğü karar notu; işletmeye gitmez.
   Kimlik   <tür>-<işletme>-<gönderim zamanı>: aynı görsel yeniden gönderilirse yeni kayıttır, eski karar ona yapışmaz. */
(function(){
  'use strict';
  var tema = document.querySelector('link[data-tema]'), MR = /dadagourmet/.test(tema ? tema.getAttribute('href') : '') ? 'gourmet' : 'fit', G = MR === 'gourmet';
  var DEPO = 'dadaIsletme:' + MR, BIZ = 'dadaIsletmeOnay:' + MR, GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;
  var AD = { kapak: G ? 'Kapak fotoğrafı' : 'Kapak görseli', logo: 'Logo' }, OLCU = { kapak: '1200×675', logo: '512×512' };
  var DURUM = { 'onay-bekliyor': ['onay-bekliyor', 'Onay bekliyor', 'wait'], 'onaylandi': ['onaylandi', 'Onaylandı', 'ok'], 'reddedildi': ['reddedildi', 'Reddedildi', 'warm'] };
  var KISI = { kisi: 'Kerem Aydın', telefon: '0500 000 00 01', eposta: G ? 'kerem.aydin@dadagourmet.ornek' : 'kerem.aydin@ornek-spor.ornek' };
  var YER = G ? { 'kiyi-balik-lokantasi': ['Kıyı Balık Lokantası', 'Örnek Caddesi No: 5, Bornova / İzmir'], 'ada-meyhanesi': ['Ada Meyhanesi', ''] } : { 'ornek-spor-merkezi': ['Örnek Spor Merkezi', 'Örnek Caddesi No: 8, Kadıköy / İstanbul'] };

  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function nesne(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function oku(a){ try { var v = JSON.parse(localStorage.getItem(a) || '{}'); return nesne(v) ? v : {}; } catch (e) { return {}; } }
  function yaz(a, v){ try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function tarih(z){ var d = new Date(z), g = {}; if (!z || isNaN(d)) return ''; new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + ' ' + g.hour + '.' + g.minute; }
  function gecerli(k){ return nesne(k) && typeof k.veri === 'string' && GECERLI.test(k.veri); }
  function kimlik(is, t, k){ return t + '-' + is + '-' + (Date.parse(k.zaman) || 0); }
  function durumu(k){ return DURUM[k.durum] || DURUM['onay-bekliyor']; }
  function hepsi(){
    var D = oku(DEPO), L = [];
    Object.keys(D).forEach(function(is){ if (nesne(D[is])) ['kapak', 'logo'].forEach(function(t){ var k = D[is][t]; if (gecerli(k)) L.push({ id: kimlik(is, t, k), is: is, tur: t, k: k, yer: YER[is] ? YER[is][0] : is.split('-').map(function(x){ return x.charAt(0).toLocaleUpperCase('tr') + x.slice(1); }).join(' '), adres: YER[is] ? YER[is][1] : '' }); }); });
    return L.sort(function(a, b){ return String(b.k.zaman || '').localeCompare(String(a.k.zaman || '')); });
  }
  function bul(id){ return hepsi().filter(function(x){ return x.id === id; })[0] || null; }
  function boyut(v){ var b = Math.round((v.length - v.indexOf(',') - 1) * .75 / 1024); return v.slice(11, v.indexOf(';')).toUpperCase().replace('JPEG', 'JPG') + ' · ' + b + ' KB'; }
  function dosya(x, k){ return tz(k.ad) && /\.(jpe?g|png|webp)$/i.test(tz(k.ad)) ? tz(k.ad) : x.tur + '.' + k.veri.slice(11, k.veri.indexOf(';')).replace('jpeg', 'jpg'); }
  function hucre(x, k, ad){ return gecerli(k) ? { ad: ad, dosya: dosya(x, k), bilgi: OLCU[x.tur] + ' · ' + boyut(k.veri), ikon: 'fa-image', url: k.veri, tur: x.tur } : ''; }

  /* ---------- liste: her görsel bir satır; karar görselin göründüğü ayrıntı sayfasında verilir ---------- */
  var SAYFA = G ? 'degisiklik.html' : 'salon-degisikligi.html';
  (function(){
    var L = $('[data-td-liste="' + (G ? 'gourmet-degisiklik' : 'fit-salon-onay') + '"]'), tb = L && $('tbody[data-satirlar]', L), ornek = tb && $('tr[data-satir]', tb); if (!ornek) return;
    var say = 0, ilk = tb.firstChild;
    hepsi().forEach(function(x){
      var r = ornek.cloneNode(true), d = durumu(x.k), t = tarih(x.k.zaman), ne = AD[x.tur] + (gecerli(x.k.onayli) ? ' · değişiklik' : ' · yeni'), b = G ? x.yer : AD[x.tur], alt = G ? ne : gecerli(x.k.onayli) ? 'Yeni görsel, yayındakinin yerine' : 'İlk görsel';
      $$('.kb-karar, [data-pencere], .kb-sec-hucre input', r).forEach(function(e){ e.remove(); });
      r.setAttribute('data-satir', x.id); r.setAttribute('data-baslik', b); r.setAttribute('data-isletme-gorsel', x.tur);
      if (G) { r.setAttribute('data-durum', 'fotograf'); r.setAttribute('data-suz', d[0] === 'onay-bekliyor' ? 'gonderildi' : d[0]); r.setAttribute('data-href', SAYFA + '?id=' + x.id); }
      else { r.setAttribute('data-durum', d[0]); r.setAttribute('data-suz', x.is); r.setAttribute('data-salon', x.is); r.setAttribute('data-tur', 'gorsel'); }
      r.setAttribute('data-ara', [b, alt, x.yer, KISI.kisi, 'Görsel', t, d[1]].join(' '));
      var n = $('.rcp-name', r), y = $('.rcp-by', r), h = $$('.kb-kisa', r), z = $('.kb-tarih', r), p = $('.pstat', r), a = $('.row-acts a[href]', r);
      n.textContent = b; n.title = b; y.textContent = G ? AD[x.tur] : alt; y.title = y.textContent;
      (G ? [ne, KISI.kisi] : [x.yer, 'Görsel']).forEach(function(v, i){ if (h[i]) h[i].textContent = v; });
      z.textContent = t; p.className = 'pstat ' + d[2]; p.textContent = d[1]; a.href = SAYFA + '?id=' + encodeURIComponent(x.id);
      tb.insertBefore(r, ilk); if (d[0] === 'onay-bekliyor') say++;
    });
    if (G && say) $$('.kpi-card').forEach(function(c){ if (/^(Onay bekleyen|Fotoğraf bekleyen)$/.test(tz($('.kpi-lbl', c).textContent))) { var s = $('.kpi-num', c); s.textContent = +s.textContent + say; } });
  })();

  /* ---------- ayrıntı: kayıt, sayfanın örnek kayıtlarının yanına eklenir ---------- */
  var kaynak = $('#tdKayit'), ID = new URLSearchParams(location.search).get('id') || '', X = kaynak && bul(ID);
  if (kaynak && X) {
    var V = JSON.parse(kaynak.textContent), d = durumu(X.k), b = oku(BIZ)[ID] || {}, on = X.k.onayli, kr = X.k.karar, t = tarih(X.k.zaman);
    var K = { kisi: KISI.kisi, telefon: KISI.telefon, eposta: KISI.eposta, adres: X.adres, konum: X.adres, baslik: AD[X.tur] + ' · ' + X.yer, alt: AD[X.tur] + ' · ' + X.yer, tur: 'Görsel', alanlar: AD[X.tur], tarih: t, durum: d, aciklama: '', belgeler: [], salon: X.yer, mekan: X.yer, no: 'Görsel',
      farklar: [[AD[X.tur], hucre(X, on, 'Yayındaki görsel'), hucre(X, X.k, 'Yeni görsel')], ['Açıklama', gecerli(on) ? tz(on.aciklama) : '', tz(X.k.aciklama)]],
      gecmis: (Array.isArray(b.gecmis) ? b.gecmis : []).concat([['Değişiklik gönderildi', t + ' · ' + KISI.kisi, '']]) };
    K[G ? 'mekanHref' : 'salonHref'] = G ? '../kesif/mekan.html?id=' + X.is : 'salon.html?id=' + X.is;
    if (d[0] !== 'onay-bekliyor') K.sonuc = nesne(b.sonuc) ? b.sonuc : { tarih: tarih(nesne(kr) && kr.zaman), kisi: nesne(kr) && kr.kim || '', gerekce: nesne(kr) && kr.gerekce || '', gerekceAd: 'Ret gerekçesi' };
    if (nesne(b.alanlar)) Object.assign(K, b.alanlar);
    V.kayitlar[ID] = K; kaynak.textContent = JSON.stringify(V);
  } else if (kaynak && /^(kapak|logo)-.+-\d+$/.test(ID)) { /* işletme bu arada değiştirmiş ya da kaldırmış: sayfa başka bir örnek kaydı göstermesin */
    document.addEventListener('DOMContentLoaded', function(){ listeye('Bu görsel işletme tarafından değiştirilmiş ya da kaldırılmış'); });
  }
  function listeye(m){ if (window.kbBildir) window.kbBildir(m + '; listeye dönülüyor', null, 'uyari'); window.kbGecisOnayli = true; setTimeout(function(){ location.href = G ? 'degisiklik-onaylari.html' : 'salon-onaylari.html'; }, 1800); }

  if (X) {
    /* karar yazılmadan hemen önce kayıt yeniden okunur: işletme o sırada yeni görsel göndermiş olabilir */
    window.addEventListener('click', function(e){
      var c = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!c || bul(ID)) return;
      e.preventDefault(); e.stopImmediatePropagation(); listeye('Bu görsel işletme tarafından değiştirilmiş ya da kaldırılmış');
    }, true);
    document.addEventListener('td-karar', function(e){
      var k = e.detail; if (k.id !== ID) return; e.preventDefault();
      var D = oku(DEPO), r = nesne(D[X.is]) && D[X.is][X.tur], z = new Date().toISOString(); if (!gecerli(r) || kimlik(X.is, X.tur, r) !== ID) return;
      if (k.deger === 'onayla') { r.durum = 'onaylandi'; r.karar = { sonuc: 'onay', gerekce: '', kim: k.kisi, zaman: z }; delete r.onayli; }
      else if (k.deger === 'reddet') { r.durum = 'reddedildi'; r.karar = { sonuc: 'ret', gerekce: k.gerekce, kim: k.kisi, zaman: z }; }
      else if (k.deger === 'duzeltme' || k.deger === 'ek-belge') r.karar = { sonuc: 'duzeltme', gerekce: [k.istek, k.gerekce].filter(Boolean).join(' · '), kim: k.kisi, zaman: z };
      else if (k.deger === 'incele') r.karar = { sonuc: 'inceleme', gerekce: '', kim: k.kisi, zaman: z };
      var B = oku(BIZ), v = nesne(B[ID]) ? B[ID] : {}, var_ = {}; hepsi().forEach(function(x){ var_[x.id] = 1; }); Object.keys(B).forEach(function(i){ if (!var_[i]) delete B[i]; });
      v.gecmis = [k.satir].concat(Array.isArray(v.gecmis) ? v.gecmis : []).slice(0, 50); v.sonuc = k.sonuc; v.alanlar = Object.assign({}, v.alanlar, k.alanlar); B[ID] = v;
      if (!yaz(DEPO, D) || !yaz(BIZ, B)) { if (window.kbBildir) window.kbBildir('Karar kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu', null, 'hata'); }
    });
  }
  /* öbür sekmede yeni görsel gelirse: liste yenilenir, açık ayrıntıdaki kayıt değiştiyse söylenir */
  var imza = hepsi().map(function(x){ return x.id + x.k.durum; }).join();
  window.addEventListener('storage', function(e){
    if (e.key !== DEPO && e.key !== null) return; var y = hepsi().map(function(x){ return x.id + x.k.durum; }).join(); if (y === imza) return; imza = y;
    if (X) { if (!bul(ID)) listeye('Bu görsel işletme tarafından değiştirilmiş ya da kaldırılmış'); }
    else if (!kaynak && !$$('.kb-pencere, .kb-cekmece, .sa-modal').some(function(x){ return x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; })) location.reload();
  });
})();
