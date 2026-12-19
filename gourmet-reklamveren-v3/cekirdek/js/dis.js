window.RV_AYAR = {"marka":"gourmet","ad":"DadaGourmet","alan":"dadagourmet.com","varsayilan":"kiyi-zeytinyagi","bugun":"2026-12-19","surum":"8fcfa673"};
/* Reklam veren paneli · ortak betik (madde 112). <head> içinde, kayit.js'ten sonra yüklenir; dört panelde aynıdır.
   window.RV
     marka        'gastro' | 'gourmet' | 'fit' | 'diet'          markaAd  'DadaGastro'
     ben          oturumdaki reklam verenin kaydı (veri/marka/<kimlik>.js → RV_VERI)
     yol(p)       panel köküne göre adresi bu sayfaya göre verir: RV.yol('reklam/index.html')
     git(p)       o adrese gider
     param(a)     adresteki ?a= değeri
     kampanya(id) · gorsel(id) · rapor(id)   yalnız bu hesabın kaydı; başkasınınsa null
     yok(geri, geriAd)   sayfanın yerine "Bu kayıt hesabınıza ait değil" boş durumu
     e(s) düz metin · ik(ad) · sayi(n) · oran(t, g) · rozet(ad, sınıf) · bos(ikon, başlık, metin, [adres, ad, ikon]) · tarih(d) · gunKaldi('31.12.2026')
     markaYaz(d)  Hesap Ayarları'ndaki marka bilgileri: yalnız yönetim kaydından farklı alanlar saklanır (dadaReklamVerenMarka:<marka>:<kimlik>), RV.ben ve üst çubuk yenilenir
     hazir(fn)    sayfa ağacı kurulunca (çekirdekten önce) çalışır
   Seçili hesap: ?marka=<kimlik> > localStorage dadaReklamVeren:<marka> > varsayılan. Gerçek panelde hesap kendi markasına bağlıdır.
   Başka reklam verenin veri dosyası sayfaya hiç yüklenmez. Sunucu yok: gerçek sistemde her okuma bir API çağrısıdır. */
(function(){
  'use strict';
  var S = document.currentScript, KOK = S.getAttribute('src').replace(/cekirdek\/js\/dis\.js.*$/, ''), A = window.RV_AYAR, q = new URLSearchParams(location.search), ANAHTAR = 'dadaReklamVeren:' + A.marka, id = q.get('marka');
  var uygun = function(x){ return typeof x === 'string' && /^[a-z0-9][a-z0-9-]{0,60}$/.test(x); };
  try { sessionStorage.removeItem('dh_bld_okundu'); localStorage.setItem('dh_rol', 'super'); } catch (e) {}
  if (!uygun(id)) { try { id = localStorage.getItem(ANAHTAR); } catch (e) {} if (!uygun(id)) id = A.varsayilan; }
  document.write('<script src="' + KOK + 'veri/marka/' + id + '.js?v=' + A.surum + '"><\/script>');

  var RV = window.RV = { marka: A.marka, markaAd: A.ad, alan: A.alan, bugun: A.bugun, ben: null, kok: KOK };
  RV.kur = function(){
    var v = window.RV_VERI;
    if (!v || v.id !== id) { /* bilinmeyen hesap: varsayılana döner */
      try { localStorage.setItem(ANAHTAR, A.varsayilan); } catch (e) {}
      if (id !== A.varsayilan) { q.delete('marka'); var s = q.toString(); location.replace(location.pathname + (s ? '?' + s : '') + location.hash); }
      return;
    }
    try { localStorage.setItem(ANAHTAR, v.id); } catch (e) {}
    RV.ben = v; RV.ham = {}; MARKA_ALAN.forEach(function(a){ RV.ham[a] = v[a] || ''; }); markaBindir();
    var t = v.temsilciler[0] || { ad: v.ad, eposta: '' }, pr = RV.profil(), P = window.PANEL.personalar.super;
    P.ad = pr.ad || t.ad; P.eposta = pr.eposta || t.eposta; P.unvan = v.ad; P.bas_harf = bas(v.ad);
  };
  function bas(s){ var k = String(s).replace(/[^\p{L}\p{N} ]/gu, '').trim().split(/\s+/); return (k.length > 1 ? k[0].charAt(0) + k[1].charAt(0) : k[0].slice(0, 2)).toLocaleUpperCase('tr'); }
  RV.basHarf = bas;
  RV.saklaAd = function(ad){ return 'dadaReklamVeren' + ad + ':' + A.marka + ':' + (RV.ben ? RV.ben.id : id); };
  RV.sakla = function(ad, d){ try { localStorage.setItem(RV.saklaAd(ad), JSON.stringify(d)); return true; } catch (e) { return false; } };
  RV.oku = function(ad){ try { return JSON.parse(localStorage.getItem(RV.saklaAd(ad)) || 'null'); } catch (e) { return null; } };
  /* marka bilgileri: yönetim kaydının üstüne hesabın kendi değişiklikleri; kimlik ve adminId değişmez */
  var MARKA_ALAN = ['logo', 'koyu', 'zemin', 'ad', 'kisa', 'kategori', 'tur', 'sektor', 'web', 'renk', 'adres', 'tanitim'], GORSEL = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/;
  function metin(x){ return typeof x === 'string' ? x.slice(0, 4000) : ''; }
  function markaOku(){
    var d = RV.oku('Marka'), o = {}; if (!d || typeof d !== 'object') return o;
    MARKA_ALAN.forEach(function(a, i){ if (!(a in d)) return; var x = d[a];
      if (i < 3) o[a] = x && typeof x === 'object' ? { ad: metin(x.ad), bilgi: metin(x.bilgi), url: GORSEL.test(x.url) ? x.url : '' } : '';
      else if (a === 'renk' ? /^#[0-9a-f]{6}$/i.test(x) : a === 'web' ? /^https?:\/\//i.test(x) : a === 'ad' ? metin(x).trim() : true) o[a] = metin(x); });
    return o;
  }
  function markaBindir(){ var o = markaOku(); MARKA_ALAN.forEach(function(a){ RV.ben[a] = a in o ? o[a] : RV.ham[a]; }); }
  RV.markaYaz = function(d){
    var o = {}, n = 0; MARKA_ALAN.forEach(function(a){ if (a in d && JSON.stringify(d[a]) !== JSON.stringify(RV.ham[a])) { o[a] = d[a]; n++; } });
    if (n) { o.adminId = RV.ben.adminId; o.zaman = new Date().toISOString(); if (!RV.sakla('Marka', o)) return false; } else try { localStorage.removeItem(RV.saklaAd('Marka')); } catch (e) { return false; }
    markaBindir(); var P = window.PANEL.personalar.super; P.unvan = RV.ben.ad; P.bas_harf = bas(RV.ben.ad); return true;
  };
  RV.profil = function(){ var p = RV.oku('Profil'); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; };

  RV.yol = function(p){ return KOK + p; };
  RV.git = function(p){ location.href = RV.yol(p); };
  RV.param = function(a){ return q.get(a) || ''; };
  function bul(L, i){ return (L || []).filter(function(x){ return String(x.id) === String(i); })[0] || null; }
  RV.kampanya = function(i){ return bul(RV.ben.kampanyalar, i); };
  RV.gorsel = function(i){ return bul(RV.ben.gorseller, i); };
  RV.rapor = function(i){ return bul(RV.ben.raporOzet, i); };
  RV.e = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  RV.ik = function(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; };
  RV.sayi = function(n){ return n == null ? '—' : String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'); };
  RV.oran = function(t, g){ return t == null || !g ? '—' : '%' + (t / g * 100).toFixed(2).replace('.', ','); };
  RV.rozet = function(ad, s){ return '<span class="pstat ' + (s || 'info') + '">' + RV.e(ad) + '</span>'; };
  RV.gun = function(d){ var m = /^(\d{2})\.(\d{2})\.(\d{4})/.exec(d || ''); return m ? Date.UTC(+m[3], m[2] - 1, +m[1]) / 864e5 : NaN; };
  RV.bugunGun = RV.gun(A.bugun.split('-').reverse().join('.'));
  RV.gunKaldi = function(d){ var g = RV.gun(d); return isNaN(g) ? null : g - RV.bugunGun; };
  RV.aralik = function(k){ return k.bas ? k.bas + (k.bit ? ' – ' + k.bit : '') : k.ilk ? 'İlk ölçüm ' + k.ilk : 'Tarih belirlenmedi'; };
  RV.kalan = function(k){ var n = RV.gunKaldi(k.ds === 'planlandi' ? k.bas : k.bit); if (n == null || (k.ds !== 'yayinda' && k.ds !== 'planlandi')) return ''; return k.ds === 'planlandi' ? (n > 0 ? n + ' gün sonra başlıyor' : 'Başlamak üzere') : n > 0 ? n + ' gün kaldı' : n === 0 ? 'Bugün bitiyor' : 'Süresi doldu'; };
  RV.bos = function(ikon, b, m, l){ return '<div class="pnl-empty"><div class="pe-ico">' + RV.ik(ikon) + '</div><h2>' + RV.e(b) + '</h2>' + (m ? '<p>' + RV.e(m) + '</p>' : '') + (l ? '<a class="pe-tag" href="' + RV.e(RV.yol(l[0])) + '">' + RV.ik(l[2] || 'fa-arrow-right') + RV.e(l[1]) + '</a>' : '') + '</div>'; };
  RV.yok = function(geri, geriAd){
    var M = document.getElementById('icerik'), h = M.querySelector('h1'); M.setAttribute('data-rv-yok', ''); document.title = 'Kayıt bulunamadı · ' + document.title.split(' · ').slice(1).join(' · ');
    M.innerHTML = '<div class="pnl-page-head"><div><h1>' + RV.e(h ? h.textContent : '') + '</h1></div></div><section class="pnl-card">' + RV.bos('fa-lock', 'Bu kayıt hesabınıza ait değil', 'Adres yanlış olabilir ya da kayıt başka bir hesaba bağlıdır.', [geri || 'genel-bakis/index.html', geriAd || 'Genel Bakış', 'fa-arrow-left']) + '</section>';
  };
  RV.hazir = function(fn){ if (RV.ben) fn(RV); };
  RV.tiklar = function(h){ return 'href="' + RV.e(RV.yol(h)) + '"'; };

  /* ---------- reklam önizlemesi: reklam.js'in okuduğu gizli alanlar (yönetim panelindeki önizlemeyle aynı çizim) ---------- */
  RV.onizlemeFormu = function(g, no){
    var o = g.oz || {}, v = RV.ben, e = RV.e, goz = function(u){ return u ? (/^https?:/.test(u) ? u : KOK + u.replace(/^\.\.\/\.\.\//, '../')) : ''; };
    var d = { tur: o.bicim, marka: v.ad, gorsel: goz(g.gorsel), 'gorsel-turu': g.gorsel ? o.gt || 'sahne' : 'duz', 'birincil-renk': o.renk || v.renk, 'ust-satir': o.ust, baslik: g.baslik || v.ad, metin: o.metin, teklif: o.teklif, 'toplam-satiri': o.toplam, 'dugme-metni': o.dugme, 'gorunum-orani': o.oran, 'sol-etiket': (o.uc || [])[0], 'sag-etiket': (o.uc || [])[1] };
    function nit(x){ return Object.keys(x).map(function(a){ return ' data-deger-' + a + '="' + e(x[a]) + '"'; }).join(''); }
    return '<div id="' + no + '" hidden>' + Object.keys(d).map(function(a){ return '<input type="hidden" data-alan-id="' + a + '" value="' + e(d[a]) + '">'; }).join('')
      + '<div data-alan-id="alan" data-deger="' + e(o.kod) + '"><div class="kb-secim-liste"><button type="button" data-deger="' + e(o.kod) + '" data-bicim="' + e(o.bicim) + '" data-cizim="' + e(o.cizim) + '" data-ob="' + e(o.ob) + '" data-om="' + e(o.om) + '"></button></div></div>'
      + (o.nokta ? '<table data-rk-noktalar data-olcek="1000"><tbody>' + o.nokta.map(function(n){ return '<tr data-satir' + nit({ x: n.x, y: n.y, baslik: n.ad, metin: n.alt }) + '></tr>'; }).join('') + '</tbody></table>' : '')
      + (o.urun ? '<table data-rk-secenekler><tbody>' + o.urun.map(function(u){ return '<tr data-satir' + nit({ metin: u.ad, fiyat: u.fiyat, rozet: u.rozet, gorsel_url: goz(u.gorsel) }) + '></tr>'; }).join('') + '</tbody></table>' : '')
      + (o.soru ? '<div data-rk-soru="' + e(o.soru[0]) + '" data-rk-secler="' + e(o.soru[1].join('|')) + '"></div>' : '') + '</div>';
  };
  var NO = 0;
  RV.gorselKart = function(g){
    var no = 'rvOz' + (++NO), k = RV.kampanya(g.kampanya), e = RV.e;
    return '<article class="rv-gk" data-kampanya="' + e(g.kampanya) + '" data-durum="' + e(g.durum) + '"><div class="rv-gk-sahne" inert aria-hidden="true">' + RV.onizlemeFormu(g, no) + '<div data-rk-onizleme="#' + no + '"></div></div><div class="rv-gk-alt"><div class="rv-gk-ad"><a href="' + e(RV.yol('reklam/gorsel.html?id=' + encodeURIComponent(g.id))) + '">' + e(g.ad) + '</a>' + RV.rozet(g.durum, g.dc) + '</div>' + (g.yer === g.ad ? '' : '<span>' + e(g.yer + (g.ekYer ? ' +' + g.ekYer + ' yer' : '')) + '</span>') + (k ? '<span class="rv-gk-kam">' + e(k.ad) + '</span>' : '') + '</div></article>';
  };

  /* ---------- bildirimler: geri bildirim yanıtı, biten ve başlayan kampanya, yeni rapor ---------- */
  RV.bildirimler = function(){
    if (!RV.ben) return []; var L = [], ok = RV.oku('Bildirim'), v = RV.ben, G = window.DadaGB; if (!Array.isArray(ok)) ok = [];
    function ekle(i, ikon, s, b, m, z, h, yeni){ var g = RV.gun(z), sa = /(\d{2})[.:](\d{2})$/.exec(z); L.push({ id: i, ikon: ikon, sinif: s, baslik: b, metin: m, zaman: z, sira: g + (sa ? (+sa[1] * 60 + +sa[2]) / 1440 : 0), git: h, yeni: yeni == null ? ok.indexOf(i) < 0 : yeni }); }
    if (G) G.liste(RV.marka, v.id).forEach(function(k){ var y = k.mesajlar.filter(function(m){ return m.kim === 'yonetim'; }).pop(); if (!y && k.okundu.veren) return;
      ekle('gb:' + k.id + ':' + (y ? y.zaman : k.durum), 'fa-comment-dots', 'info', y ? 'Geri bildiriminize yanıt geldi' : 'Geri bildiriminizin durumu değişti', k.konu, G.tarih(G.son(k)), 'geri-bildirim/detay.html?id=' + encodeURIComponent(k.id), !k.okundu.veren); });
    v.raporOzet.forEach(function(r){ ekle('rapor:' + r.id, 'fa-file-lines', 'ok', 'Yeni raporunuz hazır', r.ad + ' · ' + r.bas + ' – ' + r.bit, r.tarih, 'rapor/rapor.html?rapor=' + encodeURIComponent(r.id)); });
    v.kampanyalar.forEach(function(k){ var n = RV.gunKaldi(k.bit), b = RV.gunKaldi(k.bas), h = 'reklam/kampanya.html?id=' + encodeURIComponent(k.id);
      if (k.ds === 'yayinda' && n != null && n >= 0 && n <= 14) ekle('bitis:' + k.id + ':' + k.bit, 'fa-hourglass-half', 'warm', 'Reklamınız bitiyor', k.ad + ' · son gün ' + k.bit, trGun(RV.gun(k.bit) - 14), h);
      if (k.ds === 'yayinda' && b != null && b <= 0 && b >= -21) ekle('basladi:' + k.id, 'fa-bullhorn', 'ok', 'Reklamınız yayında', k.ad, k.bas, h);
      if (k.ds === 'reddedildi') ekle('ret:' + k.id, 'fa-circle-exclamation', 'warm', 'Reklamınız onaylanmadı', k.ad, k.bas, h); });
    return L.sort(function(a, b){ return b.sira - a.sira; });
  };
  function trGun(n){ return new Date(n * 864e5).toISOString().slice(0, 10).split('-').reverse().join('.'); }
  RV.trGun = trGun;
  RV.bildirimOku = function(ids){ var ok = RV.oku('Bildirim'); if (!Array.isArray(ok)) ok = []; ids.forEach(function(i){ if (ok.indexOf(i) < 0) ok.push(i); var g = /^gb:([^:]+):/.exec(i); if (g && window.DadaGB) window.DadaGB.okundu(RV.marka, g[1], 'veren', RV.ben.id); }); RV.sakla('Bildirim', ok); tazele(); };

  function tazele(){
    if (!RV.ben) return; var G = window.DadaGB, L = RV.bildirimler(), Z = document.querySelector('[data-rv-zil]'), n = L.filter(function(x){ return x.yeni; }).length;
    if (Z) Z.innerHTML = L.length ? L.slice(0, 6).map(function(x){ return '<a class="kb-bld' + (x.yeni ? ' is-yeni' : '') + '" data-rv-bld="' + RV.e(x.id) + '" ' + RV.tiklar(x.git) + '><span class="kb-bld-ico ' + x.sinif + '">' + RV.ik(x.ikon) + '</span><span class="kb-bld-yazi"><b>' + RV.e(x.baslik) + '</b><span>' + RV.e(x.metin) + '</span></span><span class="kb-bld-saat">' + RV.e(x.zaman.slice(0, 5)) + '</span></a>'; }).join('') : '<p class="rv-zil-bos">Yeni bildirim yok.</p>';
    var s = document.querySelector('.kb-bld-say'), d = document.querySelector('.pnl-bell .pb-dot'), o = document.querySelector('[data-bld-oku]'); if (s) s.textContent = n ? n + ' okunmamış' : 'Hepsi okundu'; if (d) d.hidden = !n; if (o) o.hidden = !n;
    var b = G ? G.sayi(RV.marka, 'veren', RV.ben.id) : 0; Array.prototype.forEach.call(document.querySelectorAll('[data-rv-say="gb"]'), function(e){ e.textContent = b || ''; e.hidden = !b; });
    document.dispatchEvent(new CustomEvent('rv-tazele'));
  }
  RV.tazele = tazele;
  document.addEventListener('DOMContentLoaded', function(){
    if (!RV.ben) return; tazele(); if (window.DadaGB) window.DadaGB.dinle(function(){ tazele(); });
    window.addEventListener('storage', function(e){ if (e.key === RV.saklaAd('Bildirim')) tazele(); });
    var o = document.querySelector('[data-bld-oku]'); if (o) o.addEventListener('click', function(){ try { sessionStorage.removeItem('dh_bld_okundu'); } catch (e) {} RV.bildirimOku(RV.bildirimler().map(function(x){ return x.id; })); });
    document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('[data-rv-bld]'); if (a) RV.bildirimOku([a.getAttribute('data-rv-bld')]); }, true);
    /* arama: ekranların altına bu hesabın kampanya, görsel ve raporları */
    var ara = document.getElementById('pnlAra'), son = document.getElementById('araSonuc');
    function ekAra(){
      var v = ara.value.trim().toLocaleLowerCase('tr'); if (!v || !son) return; var H = [];
      function grup(ad, L, ikon, h){ L = L.filter(function(x){ return (x.ad + ' ' + (x.kod || '') + ' ' + (x.yer || '')).toLocaleLowerCase('tr').indexOf(v) > -1; }).slice(0, 5); if (L.length) H.push('<div class="kb-ara-grup">' + ad + '</div>' + L.map(function(x){ return '<a ' + RV.tiklar(h + encodeURIComponent(x.id)) + ' role="option">' + RV.ik(ikon) + RV.e(x.ad) + '</a>'; }).join('')); }
      grup('Reklamlar', RV.ben.kampanyalar, 'fa-bullhorn', 'reklam/kampanya.html?id='); grup('Reklam görselleri', RV.ben.gorseller, 'fa-image', 'reklam/gorsel.html?id='); grup('Raporlar', RV.ben.raporOzet, 'fa-file-lines', 'rapor/rapor.html?rapor=');
      if (!H.length) return; var bosY = son.querySelector('.kb-ara-bos'); if (bosY) son.innerHTML = ''; son.insertAdjacentHTML('beforeend', H.join(''));
    }
    if (ara) ['focus', 'input'].forEach(function(t){ ara.addEventListener(t, ekAra); });
  });
})();
