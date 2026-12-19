/* İşletme kapağı ve logosu (madde 86) · iki işletme panelinde birebir aynı dosya; birinde değişen öbürüne de kopyalanır.
   <script src="isletme-gorsel.js" data-marka="fit|gourmet" data-isletme="<işletme kimliği>"></script> · medya.js'ten ÖNCE yüklenir.
   Yükleme ve kırpma ortak bileşenin (medya.js, kirp.js); burada yalnız kayıt ve gösterim var. Biçim: isletme-gorsel-sozlesme.md
   Onay: kaydedilen görsel admin onayına gider; site yalnız onaylanmışı gösterir. Yenisi beklerken önceki onaylı görsel kayıtta onayli olarak durur.
   Kayıt: localStorage dadaIsletme:<marka> = { "<işletme>": { kapak:{veri,aciklama,zaman,…}, logo:{…} } } · yalnız bu tarayıcıda durur.
   Form: [data-ft-gorsel][data-alan-id="kapak|logo"] ve [data-alan-id="kapak-aciklamasi|logo-aciklamasi"]; sayfanın kendi Güncelle'siyle yazılır.
   Galeri: [data-ig-galeri] listesinde "kapak" işareti değişirse sayfa kaydedilince aynı kapak kaydına yazılır.
   İşletme seçici (.kb-secim[data-mekan-sec]) olan panelde kayıt ve gösterim seçili mekânındır; [data-ig-mekan] onun adını yazar. data-isletme sayfadaki sabit bilgilerin mekânıdır.
   Şube (madde 98): sayfa window.dadaSubeKimlik verirse kayıt o kimliğe yazılır; şubenin kendi görseli yoksa işletmeninki görünür. Verilmezse davranış aynıdır.
   Gösterim: [data-ig="kapak|logo"] kutusu · [data-ig-ico] ikon yerine logo (yoksa kapak) · [data-ig-onizle] önizleme şablonundaki kapak. */
(function(){
  'use strict';
  var S = document.currentScript, MARKA = S.getAttribute('data-marka'), SAYFA = S.getAttribute('data-isletme'), ID = SAYFA, ANAHTAR = 'dadaIsletme:' + MARKA, SINIR = 200 * 1024;
  var TUR = { kapak: { g: 1200, y: 675, az: 600 }, logo: { g: 512, y: 512, az: 256 } }, GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  /* seçili mekân: kabuk.js seçimi "kbMekan:<panel klasörü>" anahtarında tutar; bu dosya ondan önce yüklenir */
  function secenek(id){ return $$('.kb-secim[data-mekan-sec] button[data-deger]').filter(function(b){ return b.getAttribute('data-deger') === id; })[0]; }
  function mekanAdi(id){ var o = secenek(id); return o ? o.getAttribute('data-ad') || o.textContent.trim() : ''; }
  var SECIM = (function(){ var m = /([^\/]+)\/[^\/]+\/isletme-gorsel\.js/.exec(S.src || ''); return 'kbMekan:' + (m ? decodeURIComponent(m[1]) : ''); })();
  (function(){ var sc = $('.kb-secim[data-mekan-sec]'), v = null; if (!sc) return; try { v = localStorage.getItem(SECIM); } catch (e) {} ID = (v && secenek(v) ? v : sc.getAttribute('data-deger')) || SAYFA; })();
  var SUBE = typeof window.dadaSubeKimlik === 'string' ? window.dadaSubeKimlik : ''; if (SUBE) ID = SUBE;
  /* üst çubuk "<mekân> · <unvan>" yazar: ad seçili mekânın olur. Yazıyı kabuk.js PANEL'den aldığı için orada da değişir */
  function unvanYaz(){
    var L = $$('.kb-secim[data-mekan-sec] button[data-deger]').map(function(b){ return mekanAdi(b.getAttribute('data-deger')); }), ad = mekanAdi(ID); if (!ad) return;
    function cevir(v){ var i = (v || '').indexOf(' · '); return i > 0 && L.indexOf(v.slice(0, i)) >= 0 ? ad + v.slice(i) : v; }
    var P = (window.PANEL || {}).personalar || {}; Object.keys(P).forEach(function(r){ if (P[r] && P[r].unvan) P[r].unvan = cevir(P[r].unvan); });
    $$('#pmRole').forEach(function(p){ var v = cevir(p.textContent); if (v !== p.textContent) p.textContent = v; });
  }
  unvanYaz();
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t); }
  function hepsi(){ try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function oku(t, id){ id = id || ID; return kendi(t, id) || (SUBE && id === SUBE ? kendi(t, SAYFA) : null); }
  function miras(t){ return !!SUBE && !kendi(t, SUBE) && !!kendi(t, SAYFA); }
  function kendi(t, id){ var d = hepsi(), k = Object.prototype.hasOwnProperty.call(d, id) && d[id] ? d[id][t] : null; return k && GECERLI.test(k.veri || '') ? k : null; }
  /* Y = { kapak: kayıt|null, logo: kayıt|null }; verilmeyen tür olduğu gibi kalır. Önceki ham metin döner, yazılamazsa false */
  function yaz(Y){
    try {
      var ham = localStorage.getItem(ANAHTAR), d = hepsi(), k = d[ID] && typeof d[ID] === 'object' ? d[ID] : {};
      Object.keys(Y).forEach(function(t){ if (!Y[t]) { delete k[t]; return; } var e = k[t] || {}, n = Object.assign({}, e, Y[t]); if (!Y[t].galeri) delete n.galeri; delete n.karar; if (e.durum === 'onaylandi' && GECERLI.test(e.veri || '')) n.onayli = { veri: e.veri, aciklama: e.aciklama || '', zaman: e.zaman, ad: e.ad || '' }; if (n.onayli && n.onayli.veri === n.veri && (n.onayli.aciklama || '') === n.aciklama) { n.durum = 'onaylandi'; n.zaman = n.onayli.zaman; delete n.onayli; } k[t] = n; });
      if (Object.keys(k).length) d[ID] = k; else delete d[ID];
      if (Object.keys(d).length) localStorage.setItem(ANAHTAR, JSON.stringify(d)); else localStorage.removeItem(ANAHTAR);
      return { ham: ham };
    } catch (e) { return false; }
  }
  function geri(e){ try { if (e.ham == null) localStorage.removeItem(ANAHTAR); else localStorage.setItem(ANAHTAR, e.ham); } catch (x) {} }
  function kayitYap(v, ad, alt, galeri){ var k = { veri: v, aciklama: alt || '', zaman: new Date().toISOString(), ad: ad || '', durum: 'onay-bekliyor' }; if (galeri) k.galeri = galeri; return k; }

  /* kırpılan alan türün ölçüsüne çizilir; boy sınırın altına inene kadar kalite düşer. Logoda saydam zemin korunur */
  function ciz(tur, u, k, tamam){
    var T = TUR[tur], i = new Image(); i.onerror = function(){ tamam(null); };
    i.onload = function(){
      var G = T.g, Y = T.y, w = i.naturalWidth || G, h = i.naturalHeight || Y, v = null;
      function tuval(zemin){
        var c = document.createElement('canvas'), x = c.getContext('2d'), b = Math.max(G / w, Y / h), s = b; c.width = G; c.height = Y; if (zemin) { x.fillStyle = '#fff'; x.fillRect(0, 0, G, Y); }
        if (k && k.kirpmasiz) { if (tur === 'kapak') { x.filter = 'blur(24px)'; x.drawImage(i, (G - w * b) / 2, (Y - h * b) / 2, w * b, h * b); x.filter = 'none'; } s = Math.min(G / w, Y / h); x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s); }
        else if (k) x.drawImage(i, k.x * w, k.y * h, k.g * w, k.y2 * h, 0, 0, G, Y);
        else x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s);
        return c;
      }
      function dene(c, bicim, q){ do { var d = c.toDataURL(bicim, q); if (d.indexOf('data:' + bicim) === 0 && d.length * .75 <= SINIR) return d; q -= .1; } while (bicim !== 'image/png' && q > .25); return null; }
      try { if (tur === 'logo') { var c = tuval(false); v = dene(c, 'image/png') || dene(c, 'image/webp', .9); } v = v || dene(tuval(true), 'image/jpeg', .84); } catch (e) { v = null; }
      tamam(v, k && !k.kirpmasiz ? k.g * w : w);
    };
    i.src = u;
  }

  /* ---------- gösterim ---------- */
  function boya(el, k, bos){ el.classList.toggle('is-bos', !k); el.style.backgroundImage = k ? 'url("' + k.veri + '")' : ''; if (k) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', k.aciklama || bos); el.removeAttribute('aria-hidden'); } else { el.removeAttribute('role'); el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true'); } }
  function tarih(z){ try { return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(z)); } catch (e) { return ''; } }
  /* işletmenin gördüğü durum: [kısa durum, sınıf, açıklama] */
  function hal(k){
    var r = k.karar && typeof k.karar === 'object' ? k.karar : {}, g = (typeof r.gerekce === 'string' ? r.gerekce.trim() : '').replace(/([^.!?…])$/, '$1.'), eski = k.onayli ? ' Sitede önceki görsel duruyor.' : '';
    if (k.durum === 'onaylandi') return ['Yayında', 'ok', 'Onaylandı, sitede görünüyor.'];
    if (k.durum === 'reddedildi') return ['Reddedildi', 'warm', (g || 'Gerekçe yazılmamış.') + eski];
    if (r.sonuc === 'duzeltme') return ['Düzeltme istendi', 'warm', (g || 'Yeni görsel yükle.') + eski];
    return [r.sonuc === 'inceleme' ? 'İncelemede' : 'Onay bekliyor', 'wait', 'Onaylanınca sitede görünür.' + eski];
  }
  var AD = { kapak: MARKA === 'gourmet' ? 'Kapak fotoğrafı' : 'Kapak görseli', logo: 'Logo' };
  function goster(){
    var K = oku('kapak'), L = oku('logo'), M = L || K, n = (K ? 1 : 0) + (L ? 1 : 0), SL = oku('logo', SUBE || SAYFA), SM = SL || oku('kapak', SUBE || SAYFA), on = ID !== SAYFA && !SUBE ? mekanAdi(ID) + ' · ' : '';
    $$('[data-ig-mekan]').forEach(function(e){ e.textContent = mekanAdi(ID); });
    $$('[data-ig]').forEach(function(e){ var t = e.getAttribute('data-ig'); boya(e, t === 'logo' ? L : K, AD[t]); });
    $$('[data-ig-durum]').forEach(function(e){ var t = e.getAttribute('data-ig-durum'), k = t === 'logo' ? L : K, g = t === 'kapak' && !k && ID === SAYFA && $('[data-ig-galeri] tr[data-deger-kapak="1"]'); var dr = k && hal(k); e.textContent = k && miras(t) ? 'Ana salondan geliyor' : k ? dr[0] + ' · ' + tarih(k.zaman) + (dr[1] === 'warm' ? ' · ' + dr[2] : '') : g ? 'Galeriden: ' + g.getAttribute('data-baslik') : 'Yüklenmedi'; });
    /* formda görselin altında: onay durumu ve varsa gerekçe */
    Object.keys(FORM).forEach(function(t){
      var f = FORM[t], k = t === 'logo' ? L : K, n = f.not; if (!k) { if (n) n.hidden = true; return; }
      if (!n) { n = f.not = document.createElement('div'); n.className = 'ig-hal'; n.setAttribute('role', 'status'); n.appendChild(document.createElement('span')); n.appendChild(document.createElement('span')); f.K.parentNode.insertBefore(n, f.K.nextSibling); }
      var dr = miras(t) ? ['Ana salondan', 'info', 'Değiştirirsen yalnız bu şubede değişir.'] : hal(k); n.hidden = false; n.firstChild.className = 'pstat ' + dr[1]; n.firstChild.textContent = dr[0]; n.lastChild.textContent = dr[2];
    });
    /* sayfa başlığında işletme adının yanında; ad sabit olduğundan logo da o mekânın */
    $$('.pnl-page-head .ph-sub').forEach(function(p){ var i = $('.ig-mini', p); if (!SM) { if (i) i.remove(); return; } if (!i) { i = document.createElement('span'); i.className = 'ig-mini'; p.insertBefore(i, p.firstChild); } i.classList.toggle('is-kapak', !SL); boya(i, SM, ''); i.removeAttribute('role'); i.removeAttribute('aria-label'); i.setAttribute('aria-hidden', 'true'); });
    /* üst çubukta kişinin altındaki işletme adı: seçili mekân */
    unvanYaz();
    $$('#pmRole').forEach(function(p){ p.classList.toggle('ig-rol', !!M); p.style.backgroundImage = M ? 'url("' + M.veri + '")' : ''; }); /* zemin olarak: çekirdek buranın yazısını yeniden yazıyor */
    $$('[data-ig-ico]').forEach(function(e){ var x = e.closest('[data-ig-satir]') ? M : SM; e.classList.toggle('ig-ico', !!x); e.style.backgroundImage = x ? 'url("' + x.veri + '")' : ''; });
    /* üst çubuktaki işletme seçici: seçili işletmenin logosu */
    $$('.kb-secim[data-mekan-sec] .kb-secim-btn').forEach(function(b){ var k = oku('logo', b.parentNode.getAttribute('data-deger')) || oku('kapak', b.parentNode.getAttribute('data-deger')), i = $('.ig-mini', b); b.classList.toggle('ig-var', !!k); if (!k) { if (i) i.remove(); return; } if (!i) { i = document.createElement('span'); i.className = 'ig-mini'; b.insertBefore(i, b.firstChild); } i.style.backgroundImage = 'url("' + k.veri + '")'; i.setAttribute('aria-hidden', 'true'); });
    /* yayın durumu: doluluk satırı ve onay bekleyenler */
    $$('[data-ig-satir]').forEach(function(r){ $('[data-ig-satir-alt]', r).textContent = on + (n === 2 ? 'İkisi de yüklendi' : K ? 'Logo yüklenmedi' : L ? AD.kapak + ' yüklenmedi' : 'Yüklenmedi'); var p = $('.pstat', r); p.className = 'pstat ' + (n === 2 ? 'ok' : 'wait'); p.textContent = n === 2 ? 'Tamam' : 'Eksik'; });
    $$('[data-ig-bekleyen]').forEach(function(l){ $$('.ig-bekleyen', l).forEach(function(x){ x.remove(); }); var ilk = l.firstChild; [['kapak', K], ['logo', L]].forEach(function(x){ if (!x[1] || x[1].durum === 'onaylandi' || miras(x[0])) return; var dr = hal(x[1]); var a = document.createElement('a'); a.className = 'act-row ig-bekleyen'; a.href = l.getAttribute('data-ig-adres') || 'index.html#bol-gorsel'; a.innerHTML = '<span class="act-ico"><i class="fa-solid fa-image" aria-hidden="true"></i></span><span class="act-info"><b></b><span></span></span><span class="pstat wait"></span>'; $('b', a).textContent = AD[x[0]]; $('.act-info span', a).textContent = on + (dr[1] === 'warm' ? dr[2] : 'Yeni görsel · ' + tarih(x[1].zaman)); $('.pstat', a).className = 'pstat ' + dr[1]; $('.pstat', a).textContent = dr[1] === 'warm' || dr[0] === 'İncelemede' ? dr[0] : l.getAttribute('data-ig-bekleyen'); l.insertBefore(a, ilk); }); });
    $$('[data-ig-say="bekleyen"]').forEach(function(e){ e.textContent = $$('[data-ig-bekleyen] .pstat.wait').length; });
    $$('[data-ig-say="doluluk"]').forEach(function(e){ var r = $$('[data-ig-doluluk] .act-row'); e.textContent = r.filter(function(x){ return $('.pstat.ok', x); }).length + ' / ' + r.length + ' bölüm'; });
    onizle();
  }
  /* önizleme penceresi şablonu: formdaki son hâl, yoksa kayıt. Şablondaki ad ve yazılar sayfanın mekânının; başka mekân seçiliyken kapak da onunki kalır */
  function onizle(){
    var f = (ID === SAYFA || SUBE) && FORM.kapak, k = f ? (f.hazir ? { veri: f.hazir } : null) : oku('kapak', SUBE || SAYFA);
    $$('template').forEach(function(t){ $$('[data-ig-onizle]', t.content).forEach(function(e){ if (e._ilk == null) e._ilk = e.style.backgroundImage || ''; e.style.backgroundImage = k ? 'url("' + k.veri + '")' : e._ilk; }); });
  }

  /* ---------- form ---------- */
  var FORM = {}, KIRP = new WeakMap(); /* görsel alanı → { u, k } son kırpma */
  function kirpilan(K, u){ var x = KIRP.get(K); return x && x.u === u ? x.k : null; }
  Object.keys(TUR).forEach(function(tur){
    var K = $('[data-form] [data-ft-gorsel][data-alan-id="' + tur + '"]'); if (!K) return;
    var ALT = $('[data-alan-id="' + tur + '-aciklamasi"]'), f = FORM[tur] = { K: K, ALT: ALT, satir: ALT && ALT.closest('.frow'), hazir: null, bekler: false, sira: 0, son: null };
    var k = oku(tur); f.son = { url: k ? k.veri : '', kirp: null, alt: k ? k.aciklama || '' : '' }; f.hazir = k ? k.veri : null;
    if (k) { K.setAttribute('data-ornek', k.ad || AD[tur]); K.setAttribute('data-ornek-url', k.veri); if (ALT) { ALT.value = f.son.alt; ALT.setAttribute('value', f.son.alt); } }
    K.addEventListener('input', function(e){ if (e.target.type === 'file') e.stopPropagation(); }); /* alınmayan dosya formu kirletmez; alınan görsel kb-degisti ile kirletir */
    f.degisti = function(){ var g = K.kbGorsel; return (g ? g.url : '') !== f.son.url || (!!g && (kirpilan(K, g.url) !== f.son.kirp || (!!ALT && ALT.value.trim() !== f.son.alt))); };
    f.guncelle = function(){
      var g = K.kbGorsel, no = ++f.sira, kr = g && kirpilan(K, g.url); if (f.satir) f.satir.hidden = !g; f.bekler = false;
      if (!g) { f.hazir = null; onizle(); return; }
      if (g.url === f.son.url && kr === f.son.kirp && f.sonVeri !== undefined) { f.hazir = f.sonVeri; onizle(); return; }
      if (GECERLI.test(g.url) && g.url === f.son.url && !kr) { f.hazir = g.url; onizle(); return; }
      f.bekler = true; ciz(tur, g.url, kr, function(v, en){ if (no !== f.sira) return; f.bekler = false; f.hazir = v; if (kr && en < TUR[tur].az) bildir(AD[tur] + ' küçük; sitede bulanık görünebilir', 'uyari'); onizle(); sonraki(); });
    };
    f.kayit = function(){ var g = K.kbGorsel; return g ? kayitYap(f.hazir, g.ad, ALT ? ALT.value.trim() : '') : null; };
    f.bitti = function(){ var g = K.kbGorsel; f.son = { url: g ? g.url : '', kirp: g ? kirpilan(K, g.url) : null, alt: ALT ? ALT.value.trim() : '' }; f.sonVeri = g ? f.hazir : null; };
    f.doldur = function(){ var k = oku(tur), e = window.kbDolduruluyor; f.sira++; f.bekler = false; f.son = { url: k ? k.veri : '', kirp: null, alt: k ? k.aciklama || '' : '' }; f.sonVeri = undefined; f.hazir = k ? k.veri : null; KIRP.delete(K); if (ALT) ALT.value = f.son.alt; if (!K._kbKoy) return;
      window.kbDolduruluyor = true; window.kbKuruluyor = (window.kbKuruluyor || 0) + 1; K._kbKoy(k ? { ad: k.ad || AD[tur], bilgi: TUR[tur].g + '×' + TUR[tur].y, url: k.veri } : null); window.kbKuruluyor--; window.kbDolduruluyor = e; if (f.satir) f.satir.hidden = !k; };
  });

  /* ---------- galeri: "kapak" işareti ---------- */
  var GAL = $('[data-ig-galeri]'), gal = { ilk: '', hazir: null, anahtar: '', bekler: false }, ISARET = [];
  function kapakSatir(){ return GAL ? $$('tbody[data-satirlar] tr[data-satir]', GAL).filter(function(r){ var v = r.getAttribute('data-deger-kapak'); return v && v !== '0' && v !== 'false' && r.getAttribute('data-durum') !== 'cop'; }) : []; }
  function satirAdres(r){ var u = r.getAttribute('data-deger-gorsel-url'), t = $('.rcp-thumb', r), m = !u && t && /url\("?([^")]+)"?\)/.exec(getComputedStyle(t).backgroundImage || ''); return u || (m ? m[1] : ''); }
  function imza(){ return kapakSatir().map(function(r){ var x = r._igKirp; return r.getAttribute('data-satir') + '|' + (r.getAttribute('data-deger-gorsel-url') || '') + (x ? '|' + [x.x, x.y, x.g, x.kirpmasiz].join() : ''); }).join('§'); }
  /* kapak başka yerden geldiyse galerideki eski işaret kalkar: tek kapak */
  function galeriEsitle(){
    if (!GAL) return; var k = oku('kapak');
    if (k) { var var_ = $$('tr[data-satir]', GAL).filter(function(r){ return k.galeri && r.getAttribute('data-satir') === k.galeri; })[0];
      kapakSatir().concat(var_ || []).forEach(function(r){ var on = r === var_; r.setAttribute('data-deger-kapak', on ? '1' : ''); $$('[data-hucre="kapak"]', r).forEach(function(h){ h.textContent = on ? 'Kapak' : '—'; }); var p = $('.pstat', r); if (!on && p && p.textContent === 'Kapak onayda') p.textContent = 'Onay bekliyor';
        if (on && p) { var dr = hal(k), ss = dr[1] === 'ok' ? 'yayinda' : k.durum === 'reddedildi' ? 'reddedildi' : 'bekliyor'; p.textContent = dr[1] === 'wait' ? 'Kapak onayda' : dr[0]; p.className = 'pstat ' + dr[1]; if (!r._igHal) r._igHal = { d: r.getAttribute('data-durum') }; r.setAttribute('data-durum', ss); } }); }
    gal.ilk = imza();
  }
  function isaretAl(){ if (GAL) ISARET = $$('tr[data-satir]', GAL).map(function(r){ var h = $('[data-hucre="kapak"]', r), p = $('.pstat', r); return { r: r, v: r.getAttribute('data-deger-kapak'), h: h, ht: h && h.textContent, p: p, pt: p && p.textContent, pc: p && p.className }; }); }
  /* onay durumu yazılan satır, mekân değişince sayfadaki ilk hâline döner */
  function halDon(){ $$('tr[data-satir]', GAL).forEach(function(r){ if (!r._igHal) return; var p = $('.pstat', r), i = ISARET.filter(function(x){ return x.r === r; })[0]; r.setAttribute('data-durum', r._igHal.d); if (p) { p.className = i && i.pc || 'pstat wait'; p.textContent = i && i.pt || 'Onay bekliyor'; } r._igHal = null; }); }
  function isaretDon(){ halDon(); kapakSatir().forEach(function(r){ if (ISARET.some(function(x){ return x.r === r; })) return; r.setAttribute('data-deger-kapak', ''); $$('[data-hucre="kapak"]', r).forEach(function(h){ h.textContent = '—'; }); }); ISARET.forEach(function(x){ if (x.v == null) x.r.removeAttribute('data-deger-kapak'); else x.r.setAttribute('data-deger-kapak', x.v); if (x.h) x.h.textContent = x.ht; if (x.p && x.pt === 'Kapak onayda') x.p.textContent = x.pt; }); }
  function galeriCiz(){
    var r = kapakSatir()[0], a = imza(); if (!r) { gal.hazir = null; gal.anahtar = a; return true; } if (gal.anahtar === a) return true;
    gal.bekler = true; ciz('kapak', satirAdres(r), r._igKirp || null, function(v){ gal.bekler = false; gal.hazir = v; gal.anahtar = a; sonraki(); }); return false;
  }

  /* ---------- kaydet: sayfanın kendi Güncelle düğmesi ---------- */
  var bekleyen = null;
  function suruyor(){ return gal.bekler || Object.keys(FORM).some(function(t){ return FORM[t].bekler; }); }
  function sonraki(){ if (!bekleyen || suruyor()) return; var b = bekleyen; bekleyen = null; b.click(); }
  function dur(e){ e.preventDefault(); e.stopImmediatePropagation(); }
  var HATA = 'Görsel kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Seçimin sayfada duruyor.';
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
    var Y = {}, degisen = Object.keys(FORM).filter(function(t){ return FORM[t].degisti(); }), g = GAL && imza() !== gal.ilk; if (!degisen.length && !g) return;
    if (g) galeriCiz();
    if (suruyor()) { bekleyen = b; dur(e); return; }
    if (degisen.some(function(t){ return FORM[t].K.kbGorsel && !FORM[t].hazir; }) || (g && kapakSatir().length && !gal.hazir)) { dur(e); gal.anahtar = ''; bildir('Görsel hazırlanamadı. Başka bir görsel dene.', 'hata'); return; }
    degisen.forEach(function(t){ Y[t] = FORM[t].kayit(); });
    if (g) { var r = kapakSatir()[0], k = oku('kapak'); if (r) Y.kapak = kayitYap(gal.hazir, r.getAttribute('data-deger-gorsel') || r.getAttribute('data-baslik'), r.getAttribute('data-deger-aciklama'), r.getAttribute('data-satir')); else if (k && k.galeri) Y.kapak = null; }
    var o = yaz(Y); if (!o) { dur(e); bildir(HATA, 'hata'); return; }
    /* form.js doğrulamadan geçirmediyse (boş zorunlu alan) yazılan geri alınır */
    setTimeout(function(){
      if (b.closest('.kb-kaydet').classList.contains('is-kirli')) { geri(o); return; }
      degisen.forEach(function(t){ FORM[t].bitti(); if (SUBE && !Y[t]) FORM[t].doldur(); /* şubenin görseli kalkınca işletmeninki */ }); if (g) gal.ilk = imza(); goster();
    }, 0);
  }, true);

  document.addEventListener('DOMContentLoaded', function(){
    var once = window.kbKirpBoya;
    if (once) window.kbKirpBoya = function(el, u, k){ var s = once.apply(this, arguments), K = k && el.closest && el.closest('[data-ft-gorsel]'); if (K) { KIRP.set(K, { u: u, k: k }); if (k.kirpmasiz && K.getAttribute('data-alan-id') === 'logo') { el.style.backgroundImage = 'url("' + u + '")'; el.style.backgroundSize = 'contain'; el.style.backgroundPosition = 'center'; } } return s; };
    Object.keys(FORM).forEach(function(t){ var f = FORM[t]; f.K.addEventListener('kb-degisti', f.guncelle); if (f.satir) f.satir.hidden = !f.K.kbGorsel; });
    document.addEventListener('kb-satir-duzenlendi', function(e){ var r = e.detail && e.detail.satir, K = $('.kb-pencere [data-ft-gorsel][data-alan="gorsel"], .kb-cekmece [data-ft-gorsel][data-alan="gorsel"]'), g = K && K.kbGorsel; if (GAL && r && GAL.contains(r)) { var k = g && kirpilan(K, g.url); if (k) r._igKirp = k; } });
    isaretAl(); galeriEsitle(); goster();
    if (location.hash === '#bol-gorsel' && $('#bol-gorsel')) setTimeout(function(){ $('#bol-gorsel').scrollIntoView({ block: 'start' }); }, 60);
  });
  /* ---------- mekân seçimi değişince ---------- */
  var gecis = false, diger = false, galIlk = '';
  /* galeride kapak işareti dışında kalan her şey: ekleme, silme, sıra, yazılar */
  function galeriDiger(){ return GAL ? $$('tbody[data-satirlar] tr[data-satir]', GAL).map(function(r){ return Array.prototype.filter.call(r.attributes, function(a){ return a.value && /^data-(satir|durum|baslik|deger-.+)$/.test(a.name) && a.name !== 'data-deger-kapak'; }).map(function(a){ return a.name + '=' + a.value; }).sort().join('|'); }).join('§') : ''; }
  function cubukKirli(){ return !!$('.kb-kaydet.is-kirli'); }
  /* görsel alanları dışında bir değişiklik var mı: varsa "Kaydedilmemiş değişiklikler var" doğrudur, kalır */
  ['input', 'kb-secim', 'kb-gorsel', 'kb-degisti'].forEach(function(o){ document.addEventListener(o, function(e){
    var t = e.target; if (!t.closest || !t.closest('[data-form]') || window.kbDolduruluyor || window.kbKuruluyor || (window.kbGezinme && window.kbGezinme(t)) || (GAL && GAL.contains(t))) return;
    if (Object.keys(FORM).some(function(k){ return FORM[k].K.contains(t) || FORM[k].ALT === t; })) return;
    setTimeout(function(){ if (cubukKirli()) diger = true; }, 0);
  }, true); });
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]')) setTimeout(function(){ if (!cubukKirli()) { diger = false; galIlk = galeriDiger(); } }, 0); });
  window.addEventListener('load', function(){ setTimeout(function(){ if (!cubukKirli()) galIlk = galeriDiger(); }, 0); }); /* satırların kendi kurulumu bittikten sonra */
  /* formun "kirli" durumu çekirdekte; dışarıdan yalnız kaydederek kalkar. Vazgeçilen tek şey görselse sayfa yeni mekânla yeniden açılır */
  function temizAc(){ var v = null; try { v = localStorage.getItem(SECIM); } catch (e) {} if (diger || galeriDiger() !== galIlk || !cubukKirli() || v !== ID) return; window.kbGecisOnayli = true; location.reload(); }
  function kirli(){ return Object.keys(FORM).some(function(t){ return FORM[t].degisti(); }) || (!!GAL && imza() !== gal.ilk); }
  function mekanaGec(id){ ID = id; bekleyen = null; Object.keys(FORM).forEach(function(t){ FORM[t].doldur(); }); if (GAL) { isaretDon(); gal.anahtar = ''; galeriEsitle(); } goster(); }
  document.addEventListener('kb-secim', function(e){
    var sc = e.target.closest && e.target.closest('[data-mekan-sec]'); if (!sc) return;
    setTimeout(function(){
      var yeni = sc.getAttribute('data-deger') || SAYFA, eski = ID, o = secenek(eski); if (yeni === eski) { goster(); return; }
      if (gecis || !kirli() || !o || !window.kbOnay) { var sorulan = gecis; gecis = false; mekanaGec(yeni); if (sorulan) temizAc(); return; }
      o.click(); /* kaydedilmemiş görsel varken seçim önce geri alınır, sonra sorulur */
      window.kbOnay({ ikon: 'fa-image', baslik: 'Görsel kaydedilmedi', metin: mekanAdi(eski) + ' için yaptığın görsel değişikliği kaydedilmedi. ' + mekanAdi(yeni) + ' seçilirse bu değişiklik silinir.', evet: 'Yine de Geç', vazgec: 'Burada Kal', tehlike: true, evetIs: function(){ var y = secenek(yeni); if (y) { gecis = true; y.click(); } } });
    }, 0);
  });
  window.addEventListener('storage', function(e){ if (e.key !== ANAHTAR && e.key !== null) return; Object.keys(FORM).forEach(function(t){ if (!FORM[t].degisti()) FORM[t].doldur(); }); if (GAL && imza() === gal.ilk) galeriEsitle(); goster(); });
  window.dadaIsletme = { oku: oku, marka: MARKA, get isletme(){ return ID; } };
})();
