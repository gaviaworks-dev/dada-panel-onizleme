/* ORTAK · MESAJLAR (madde 75 + 77). Panel (antrenör, diyetisyen, işletme) ve üye tarafı aynı dosyayı kullanır; kopyaları elle değiştirilmez.
   <div class="mj" data-mesaj data-taraf="uzman|danisan" data-marka="fit|diet" [data-anahtar="fit-isletme"] [data-inceleme="yok"] [data-kisi-ad="Üye"]
        [data-danisan="zeynep-arslan" data-danisan-ad="Zeynep Arslan"]  ← yalnız üye tarafında: kendi kimliği>
     <script type="application/json" data-mj-veri>{ "kisiler":[…], "rehber":[…], "hazir":[…], "baglanti":[…], "menu":[…], "oneri":{…} }</script></div>
   kisiler: { id, ad, alt, uye:1 (danışan kaydı yok), mesajlar:[{ id, yon, tarih, metin, ek, yanitId, degerlendirme, taslak, okundu }] }
   Veri: localStorage dadaMesaj:<anahtar>, dosyalar IndexedDB dadaOnizleme/dosya. Sunucu yok: gerçek sistemde oku() ve degistir() birer API çağrısıdır.
   Renk: --mj-* değişkenleri (mesaj.css); site kendi değişkenlerini bunlara eşler. */
(function(){
  'use strict';
  var MARKA = {
    fit: { tur:'video', etiket:'form-videosu', ad:'Form videosu', alan:'egzersiz', alanAd:'Hareket', suz:'Video var', ikon:'fa-video', sec:'video/*', yeniden:'Yeniden video iste', istendi:'Yeni video istendi', oneri:'Önerilen egzersiz', ekip:'DadaFit', damga:1 },
    diet: { tur:'foto', etiket:'ogun-fotografi', ad:'Öğün fotoğrafı', alan:'ogun', alanAd:'Öğün', suz:'Fotoğraf var', ikon:'fa-camera', sec:'image/*', yeniden:'Yeniden fotoğraf iste', istendi:'Yeni fotoğraf istendi', oneri:'Önerilen değişim', ekip:'Dada Diet', porsiyon:1, secenek:['Kahvaltı', 'Ara Öğün', 'Öğle Yemeği', 'Akşam Yemeği'] }
  };
  var SONUC = ['Doğru', 'Küçük düzeltme', 'Düzeltilmeli', 'Yeniden çekilsin'], NEDEN = ['Sağlık riski', 'Hakaret', 'Spam / reklam', 'Telif', 'Gizlilik ihlali'];
  var SINIR = { video:100, foto:10, dosya:25 }, SURE = 60, AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var BELGE = '.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt';

  /* ---------- küçük yardımcılar ---------- */
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
  function ik(a, sinif){ return '<i class="fa-solid ' + a + (sinif ? ' ' + sinif : '') + '" aria-hidden="true"></i>'; }
  function iki(n){ return ('0' + n).slice(-2); }
  function saat(t){ var d = new Date(t); return iki(d.getHours()) + '.' + iki(d.getMinutes()); }
  function gunNo(d){ d = new Date(d); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); }
  function gunAd(t){ var d = new Date(t), b = new Date(), f = gunNo(b) - gunNo(d); return f === 0 ? 'Bugün' : f === 1 ? 'Dün' : d.getDate() + ' ' + AY[d.getMonth()] + (d.getFullYear() === b.getFullYear() ? '' : ' ' + d.getFullYear()); }
  function kisaGun(t){ var d = new Date(t), f = gunNo(new Date()) - gunNo(d); return f === 0 ? saat(t) : f === 1 ? 'Dün' : iki(d.getDate()) + '.' + iki(d.getMonth() + 1); }
  function tamTarih(t){ var d = new Date(t); return iki(d.getDate()) + '.' + iki(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + saat(t); }
  function sureYaz(n){ n = Math.round(n || 0); return Math.floor(n / 60) + '.' + iki(n % 60); }
  function sureOku(s){ var p = String(s || '').replace(',', '.').replace(':', '.').split('.'); return p.length < 2 ? (+p[0] || 0) : (+p[0] || 0) * 60 + (+(p[1] + (p[1].length < 2 ? '0' : '')) || 0); }
  function boyut(n){ return !n ? '' : n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
  function slug(s){ return String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşü]/g, function(c){ return { 'ç':'c', 'ğ':'g', 'ı':'i', 'ö':'o', 'ş':'s', 'ü':'u' }[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function harf(ad){ return String(ad || '?').split(' ').map(function(w){ return w.charAt(0); }).join('').slice(0, 2).toLocaleUpperCase('tr'); }
  function uzanti(ad){ return (String(ad).split('.').pop() || '').toLowerCase(); }
  function belgeIkon(ad){ var u = uzanti(ad); return u === 'pdf' ? 'fa-file-pdf' : /^(xlsx?|csv)$/.test(u) ? 'fa-file-excel' : /^docx?$/.test(u) ? 'fa-file-word' : /^(jpe?g|png|webp|heic)$/.test(u) ? 'fa-image' : 'fa-file'; }
  function resimMi(u){ return /^(data:image\/|blob:)/.test(u) || /^[\w./-]+\.(svg|jpe?g|png|webp)$/i.test(u); }
  function bildir(m, geri, tur){
    if (window.kbBildir) return window.kbBildir(m, geri, tur);
    var t = document.createElement('div'); t.className = 'mj-bildirim'; t.setAttribute('role', 'status'); t.innerHTML = '<span>' + esc(m) + '</span>' + (geri ? '<button type="button">Geri al</button>' : '');
    document.querySelectorAll('.mj-bildirim').forEach(function(x){ x.remove(); }); document.body.appendChild(t); if (geri) t.querySelector('button').onclick = function(){ geri(); t.remove(); };
    setTimeout(function(){ t.remove(); }, 5000);
  }

  /* ---------- dosya deposu ---------- */
  function db(is){ return new Promise(function(tamam, olmadi){
    try { var a = indexedDB.open('dadaOnizleme', 1); a.onupgradeneeded = function(){ a.result.createObjectStore('dosya'); }; a.onerror = a.onblocked = function(){ olmadi(a.error); };
      a.onsuccess = function(){ try { var t = a.result.transaction('dosya', 'readwrite'), r = is(t.objectStore('dosya')); t.oncomplete = function(){ a.result.close(); tamam(r && r.result); }; t.onerror = t.onabort = function(){ a.result.close(); olmadi(t.error); }; } catch (e) { olmadi(e); } };
    } catch (e) { olmadi(e); } }); }
  /* gizli sekmede Safari Blob saklamaz: aynı içerik { tampon, tip } olarak yazılır, okurken Blob'a döner */
  function dosyaYaz(k, b){ return db(function(d){ return d.put(b, k); }).catch(function(){ return new Response(b).arrayBuffer().then(function(t){ return db(function(d){ return d.put({ tampon:t, tip:b.type }, k); }); }); }); }
  function dosyaOku(k){ return k ? db(function(d){ return d.get(k); }).then(function(v){ return v && v.tampon ? new Blob([v.tampon], { type: v.tip }) : v; }).catch(function(){ return null; }) : Promise.resolve(null); }
  function dosyaSil(k){ return db(function(d){ return d.delete(k); }).catch(function(){}); }

  /* ---------- pencere: panelde çekirdeğin penceresi, sitede kendi penceresi ---------- */
  function pencere(o){
    var dug = o.dugme ? '<button type="button" class="btn btn-acc btn-sm mj-btn" data-mj-tamam>' + ik(o.dugme.ikon) + esc(o.dugme.ad) + '</button>' : '', ic = '<div class="mj-pg ' + (o.sinif || '') + '">' + o.govde + '</div>', kok, kapat;
    if (window.kbAc) {
      var t = document.getElementById('mjPencere'); if (!t) { t = document.createElement('template'); t.id = 'mjPencere'; document.body.appendChild(t); }
      t.setAttribute('data-baslik', o.baslik); t.setAttribute('data-alt', o.alt || ''); t.innerHTML = ic + (dug ? '<div class="kb-kap-alt-cubuk">' + dug + '</div>' : '');
      window.kbAc('mjPencere', 'pencere', function(k){ kok = k; }); kapat = window.kbKapat;
      var g = new MutationObserver(function(){ if (kok.classList.contains('open')) return; g.disconnect(); bitti(); }); setTimeout(function(){ g.observe(kok, { attributes: true, attributeFilter: ['class'] }); }, 400);
    } else {
      var once = document.activeElement; kok = document.createElement('div'); kok.className = 'mj-perde';
      kok.innerHTML = '<div class="mj-pencere" role="dialog" aria-modal="true" aria-label="' + esc(o.baslik) + '"><div class="mj-pencere-bas"><div><b>' + esc(o.baslik) + '</b><span>' + esc(o.alt || '') + '</span></div><button type="button" class="mj-ikon" data-mj-kapat aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="mj-pencere-govde">' + ic + '</div>' + (dug ? '<div class="mj-pencere-alt">' + dug + '</div>' : '') + '</div>';
      kapat = function(){ if (!kok.parentNode) return; document.removeEventListener('keydown', tus, true); kok.remove(); document.documentElement.classList.remove('mj-kilit-p'); bitti(); if (once && once.focus && once.isConnected) once.focus(); };
      var tus = function(e){ if (e.key === 'Escape') { e.stopPropagation(); kapat(); } else if (e.key === 'Tab') { var f = Array.prototype.filter.call(kok.querySelectorAll('button,a[href],input,textarea,select,video'), function(x){ return x.offsetParent && !x.disabled; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey ? document.activeElement === a : document.activeElement === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); } } };
      document.addEventListener('keydown', tus, true); kok.addEventListener('click', function(e){ if (e.target === kok || e.target.closest('[data-mj-kapat]')) kapat(); });
      document.body.appendChild(kok); document.documentElement.classList.add('mj-kilit-p'); kok.querySelector('[data-mj-kapat]').focus();
    }
    function bitti(){ kok.querySelectorAll('video,audio').forEach(function(v){ v.pause(); if (/^blob:/.test(v.src)) URL.revokeObjectURL(v.src); }); if (o.kapaninca) o.kapaninca(); }
    var T = kok.querySelector('[data-mj-tamam]');
    if (T) T.addEventListener('click', function(e){
      if (e.defaultPrevented) return; var eks = window.kbEksikler ? window.kbEksikler(kok) : Array.prototype.filter.call(kok.querySelectorAll('[data-zorunlu]'), function(x){ return !x.value.trim(); });
      if (eks.length) { if (window.kbEksikGoster) window.kbEksikGoster(eks); else { bildir('Zorunlu alanı doldur'); eks[0].focus(); } return; }
      if (o.dugme.is(kok) !== false) kapat();
    });
    return { kok: kok, kapat: kapat };
  }
  function onay(o){
    if (window.kbOnay) return window.kbOnay({ tehlike: true, baslik: o.baslik, metin: o.metin, evet: o.evet, evetIs: o.is });
    pencere({ baslik: o.baslik, govde: '<p class="mj-not">' + esc(o.metin) + '</p>', dugme: { ad: o.evet, ikon: 'fa-trash', is: function(){ o.is(); } } });
  }

  /* ---------- bir mesaj ekranı ---------- */
  function kur(K){
    if (K._mj) return K._mj;
    var V = {}; try { V = JSON.parse(K.querySelector('[data-mj-veri]').textContent); } catch (e) {}
    var taraf = K.getAttribute('data-taraf') === 'danisan' ? 'danisan' : 'uzman', U = taraf === 'uzman', markaAd = K.getAttribute('data-marka') === 'diet' ? 'diet' : 'fit', B = MARKA[markaAd], INC = K.getAttribute('data-inceleme') !== 'yok';
    var ANAHTAR = 'dadaMesaj:' + (K.getAttribute('data-anahtar') || markaAd), DURUM = ANAHTAR + ':' + taraf, kisiAd = K.getAttribute('data-kisi-ad') || 'Danışan', ben = K.getAttribute('data-danisan') || '', benAd = K.getAttribute('data-danisan-ad') || '';
    var KISI = (V.kisiler || []).slice(), M = [], bellek = {}, acik = null, kutu = 'hepsi', TASLAK = {}, yanit = null, duzen = null, P = null, dar = false, ses = null, calan = null, uyarildi = false, sonAkis = '';
    var D = { arsiv:{}, sessiz:{}, silinen:{}, okunmadi:{}, silMsj:{}, duzen:{}, okunan:{} };
    try { var d0 = JSON.parse(sessionStorage.getItem(DURUM) || '{}'); Object.keys(D).forEach(function(a){ if (d0[a]) D[a] = d0[a]; }); } catch (e) {}
    function durumYaz(){ try { sessionStorage.setItem(DURUM, JSON.stringify(D)); } catch (e) {} }

    /* ---- depo ---- */
    function gecerli(m){ return m && typeof m === 'object' && m.id && m.danisan && m.tarih && !isNaN(new Date(m.tarih)) && (U || m.danisan === ben); }
    function hepsi(){ var a = []; try { a = JSON.parse(localStorage.getItem(ANAHTAR) || '[]'); if (!Array.isArray(a)) a = []; } catch (e) {} return a.filter(function(m){ return m && typeof m === 'object'; }); }
    function oku(){ var a = hepsi().filter(gecerli), v = {}; a.forEach(function(m){ v[m.id] = 1; }); M = a.concat(M.filter(function(m){ return bellek[m.id] && !v[m.id]; })); }
    function degistir(fn){
      var a = hepsi(), v = {}; a.forEach(function(m){ if (m) v[m.id] = 1; }); M.forEach(function(m){ if (bellek[m.id] && !v[m.id]) a.push(m); });
      a = fn(a) || a;
      try { localStorage.setItem(ANAHTAR, JSON.stringify(a)); bellek = {}; }
      catch (e) { a.forEach(function(m){ bellek[m.id] = 1; }); M = a.filter(gecerli); if (!uyarildi) { uyarildi = true; bildir('Tarayıcının depolaması kapalı ya da dolu. Mesajlar yalnız bu sayfa açıkken görünür.', null, 'uyari'); } return; }
      oku();
    }
    function bul(id){ return tum().filter(function(m){ return m.id === id; })[0]; }
    function depoda(id){ return M.some(function(m){ return m.id === id; }); }

    /* ---- kişiler ve mesajları ---- */
    function kisi(id){ return KISI.filter(function(k){ return k.id === id; })[0]; }
    function kisiEkle(id, ad, alt, uye){ var k = kisi(id); if (k) return k; k = { id:id, ad:ad || id, alt:alt || '', uye:uye ? 1 : 0, mesajlar:[] }; KISI.push(k); return k; }
    function rehber(id){ return (V.rehber || []).filter(function(k){ return k.id === id; })[0]; }
    function tohum(k){ return (k.mesajlar || []).map(function(m, i){
      var x = {}; Object.keys(m).forEach(function(a){ x[a] = m[a]; }); x.id = m.id || 'ornek-' + k.id + '-' + i; x.danisan = k.id; x.ornek = 1;
      if (D.duzen[x.id] != null) x.metin = D.duzen[x.id]; if (D.okunan[x.id]) x.okundu = D.okunan[x.id]; else if (U && x.okundu === false && M.some(function(y){ return y.danisan === k.id && y.yon === 'uzman'; })) x.okundu = true; if (x.okundu === undefined) x.okundu = true; return x; }); }
    function mesajlar(id){
      var k = kisi(id), a = (k ? tohum(k) : []).concat(M.filter(function(m){ return m.danisan === id; })), sil = D.silinen[id], yeni = {};
      a.forEach(function(m){ if (!m.ornek && m.yanitId && m.degerlendirme) yeni[m.yanitId] = 1; });
      return a.filter(function(m){ return !D.silMsj[m.id] && !(sil && new Date(m.tarih) <= new Date(sil)) && !(m.ornek && m.degerlendirme && yeni[m.yanitId]); })
        .map(function(m, i){ return [m, i]; }).sort(function(x, y){ return new Date(x[0].tarih) - new Date(y[0].tarih) || x[1] - y[1]; }).map(function(x){ return x[0]; });
    }
    function tum(){ var a = []; KISI.forEach(function(k){ a = a.concat(mesajlar(k.id)); }); return a; }
    function benim(m){ return m.yon === taraf; }
    function incelenir(m){ return INC && m.ek && m.ek.etiket === B.etiket && m.yon === 'danisan'; }
    function yaniti(ekId, L){ return L.filter(function(m){ return m.yanitId === ekId && m.degerlendirme; }).pop(); }
    function bekleyen(id){ var L = mesajlar(id); return L.filter(function(m){ return incelenir(m) && !yaniti(m.id, L); }); }
    function ekliMi(id){ return mesajlar(id).some(function(m){ return m.yon === 'danisan' && m.ek && m.ek.tur === B.tur; }); }
    function okunmamis(id){ var n = mesajlar(id).filter(function(m){ return !benim(m) && !m.okundu; }).length; return n || (D.okunmadi[id] ? 1 : 0); }
    function ekAd(m){ var e = m.ek; return e ? (e[B.alan] || e.egzersiz || e.ogun || e.ad || (e.tur === 'video' ? 'Video' : 'Fotoğraf')) : ''; }
    function turAd(e){ return e.etiket === B.etiket ? B.ad : { video:'Video', foto:'Fotoğraf', dosya:'Belge', ses:'Sesli mesaj' }[e.tur] || 'Ek'; }
    function ozet(m){ var t = m.metin || ''; if (m.ek) t = turAd(m.ek) + (m.ek.tur === 'ses' ? ' (' + sureYaz(m.ek.sure) + ')' : ': ' + (m.metin || ekAd(m))); return t.replace(/\s+/g, ' '); }
    function ozIkon(m){ return m.ek ? ik({ video:'fa-video', foto:'fa-image', dosya:'fa-file', ses:'fa-microphone' }[m.ek.tur] || 'fa-paperclip') : ''; }
    function tik(m){ if (!benim(m)) return ''; var o = m.okundu, i = o || m.iletildi; return '<span class="mj-tik' + (o ? ' is-okundu' : '') + '" role="img" aria-label="' + (o ? 'Okundu' : i ? 'İletildi' : 'Gönderildi') + '" title="' + (o ? 'Okundu' : i ? 'İletildi' : 'Gönderildi') + '">' + ik(i ? 'fa-check-double' : 'fa-check') + '</span>'; }

    /* karşı taraftan gelenler: sayfa açıkken iletildi, sohbet açıkken okundu */
    function iletildiYaz(){ if (M.some(function(m){ return !benim(m) && !m.iletildi; })) { var t = new Date().toISOString(); degistir(function(a){ a.forEach(function(m){ if (gecerli(m) && m.yon !== taraf && !m.iletildi) m.iletildi = t; }); }); } }
    function gorunur(){ return acik && document.visibilityState !== 'hidden' && (!dar || K.classList.contains('is-acik')); }
    function okunduYaz(){
      if (!gorunur()) return; var t = new Date().toISOString(), y = 0; delete D.okunmadi[acik];
      mesajlar(acik).forEach(function(m){ if (benim(m) || m.okundu) return; if (m.ornek) D.okunan[m.id] = t; else y = 1; }); durumYaz();
      if (y) degistir(function(a){ a.forEach(function(m){ if (m && m.danisan === acik && m.yon !== taraf && !m.okundu) { m.okundu = t; m.iletildi = m.iletildi || t; } }); });
    }

    /* ---------- iskelet ---------- */
    var cip = [['hepsi', 'Tümü'], ['okunmamis', 'Okunmamış']].concat(U && INC ? [['ek', B.suz]] : [], [['arsiv', 'Arşiv']]), tekli = !U && (V.kisiler || []).length < 2;
    var kab = document.createElement('div'); kab.className = 'mj-ic';
    kab.innerHTML = '<div class="mj-liste"><div class="mj-ara">' + ik('fa-magnifying-glass') + '<input type="search" autocomplete="off" aria-label="Sohbetlerde ara" placeholder="' + esc(U ? kisiAd + ' ya da mesaj ara' : 'Sohbet ara') + '"></div>'
      + '<div class="mj-sekme" role="group" aria-label="Mesaj kutusu">' + cip.map(function(c, i){ return '<button type="button" class="mj-cip" data-kutu="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + esc(c[1]) + '<span class="mj-say" hidden></span></button>'; }).join('') + '</div><div class="mj-kisiler"></div></div>'
      + '<div class="mj-sohbet"><div class="mj-bas"><button type="button" class="mj-ikon mj-geri" aria-label="Sohbet listesine dön">' + ik('fa-arrow-left') + '</button><span class="mj-ava" aria-hidden="true"></span><div class="mj-bas-ad"><b></b><span></span></div><div class="mj-bas-sag"><span class="mj-baglar"></span><button type="button" class="mj-ikon" data-is="menu" aria-haspopup="true" aria-label="Sohbet işlemleri" title="Sohbet işlemleri">' + ik('fa-ellipsis-vertical') + '</button></div></div>'
      + '<div class="mj-akis" role="log" tabindex="0"></div><button type="button" class="mj-in" aria-label="En son mesaja in" hidden>' + ik('fa-chevron-down') + '</button><div class="mj-hazir"></div><div class="mj-yanit" hidden></div>'
      + '<div class="mj-yaz"><button type="button" class="mj-ikon" data-is="ek" aria-haspopup="true" aria-label="Ek gönder" title="Ek gönder">' + ik('fa-paperclip') + '</button><textarea rows="1" maxlength="4000" data-duz aria-label="Mesaj" placeholder="Mesaj yaz"></textarea><button type="button" class="mj-ikon" data-is="ses" aria-label="Sesli mesaj kaydet" title="Sesli mesaj">' + ik('fa-microphone') + '</button><button type="button" class="mj-ikon mj-gonder" data-is="gonder" aria-label="Gönder" title="Gönder">' + ik('fa-paper-plane') + '</button></div>'
      + '<div class="mj-kayit" hidden><span class="mj-kayit-nokta"></span><b>0.00</b><span>Kaydediliyor</span><button type="button" class="mj-ikon" data-is="ses-sil" aria-label="Kaydı sil" title="Kaydı sil">' + ik('fa-trash') + '</button><button type="button" class="mj-ikon mj-gonder" data-is="ses-gonder" aria-label="Sesli mesajı gönder" title="Gönder">' + ik('fa-paper-plane') + '</button></div>'
      + '<div class="mj-onizle" role="dialog" aria-label="Gönderim öncesi önizleme" hidden></div><div class="mj-bos">' + ik('fa-comments') + '<b>Sohbet seç</b><span>Yazışmayı görmek için soldan birini seç.</span></div></div>'
      + '<input type="file" hidden multiple data-dosya="belge" accept="' + BELGE + '" aria-label="Belge seç"><input type="file" hidden multiple data-dosya="galeri" accept="image/*,video/*" aria-label="Fotoğraf ya da video seç"><input type="file" hidden data-dosya="kamera" accept="image/*" capture="environment" aria-label="Fotoğraf çek">' + (!U && INC ? '<input type="file" hidden data-dosya="etiketli" accept="' + B.sec + '" aria-label="' + esc(B.ad) + ' seç">' : '');
    K.appendChild(kab); K.classList.toggle('is-tekli', tekli);
    function q(s){ return kab.querySelector(s); }
    var Lk = q('.mj-kisiler'), A = q('.mj-akis'), G = q('.mj-yaz textarea'), ara = q('.mj-ara input'), O = q('.mj-onizle'), Yn = q('.mj-yanit');

    /* ---------- liste ---------- */
    function sonTarih(id){ var L = mesajlar(id); return L.length ? new Date(L[L.length - 1].tarih).getTime() : (kisi(id).acildi || 0); }
    function listele(){
      var a = ara.value.trim().toLocaleLowerCase('tr'), say = { okunmamis:0, ek:0, arsiv:0 };
      KISI.forEach(function(k){ if (D.arsiv[k.id]) say.arsiv++; else { if (okunmamis(k.id)) say.okunmamis++; if (U && INC) say.ek += bekleyen(k.id).length; } });
      var R = KISI.filter(function(k){
        if (D.silinen[k.id] && !mesajlar(k.id).length && k.id !== acik) return false;
        if (kutu === 'arsiv' ? !D.arsiv[k.id] : D.arsiv[k.id]) return false;
        if (kutu === 'okunmamis' && !okunmamis(k.id) && k.id !== acik) return false;
        if (kutu === 'ek' && !ekliMi(k.id)) return false;
        return !a || k.ad.toLocaleLowerCase('tr').indexOf(a) >= 0 || mesajlar(k.id).some(function(m){ return ozet(m).toLocaleLowerCase('tr').indexOf(a) >= 0; });
      }).sort(function(x, y){ return (kutu === 'ek' ? !!bekleyen(y.id).length - !!bekleyen(x.id).length : 0) || sonTarih(y.id) - sonTarih(x.id); });
      var od = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.mj-kisi') : null, odak = od && Lk.contains(od) && od.getAttribute('data-kisi');
      Lk.innerHTML = R.map(function(k){
        var L = mesajlar(k.id), s = L[L.length - 1], n = okunmamis(k.id), b = U && INC ? bekleyen(k.id).length : 0, isaret = b + ' ' + B.ad.toLocaleLowerCase('tr') + ' inceleme bekliyor';
        return '<button type="button" class="mj-kisi' + (k.id === acik ? ' is-sec' : '') + (n ? ' is-yeni' : '') + '" data-kisi="' + esc(k.id) + '"' + (k.id === acik ? ' aria-current="true"' : '') + '><span class="mj-ava" aria-hidden="true">' + esc(harf(k.ad)) + '</span><span class="mj-kisi-yazi"><span class="mj-kisi-ust"><b>' + esc(k.ad) + '</b>' + (D.sessiz[k.id] ? ik('fa-bell-slash') : '') + '<time>' + (s ? kisaGun(s.tarih) : '') + '</time></span>'
          + '<span class="mj-kisi-alt"><span class="mj-son">' + (s ? tik(s) + ozIkon(s) + esc(ozet(s)) : 'Henüz mesaj yok') + '</span>' + (b ? '<span class="mj-bekler" title="' + isaret + '" aria-label="' + isaret + '">' + ik(B.ikon) + b + '</span>' : '') + (n ? '<span class="mj-say" aria-label="' + n + ' okunmamış mesaj">' + n + '</span>' : '') + '</span></span></button>';
      }).join('') || '<p class="mj-yok">' + (a ? 'Aramana uyan sohbet yok.' : kutu === 'ek' ? (B.tur === 'video' ? 'Video gönderen yok.' : 'Fotoğraf gönderen yok.') : kutu === 'arsiv' ? 'Arşivde sohbet yok.' : kutu === 'okunmamis' ? 'Okunmamış mesaj yok.' : 'Henüz sohbet yok.') + '</p>';
      if (odak) { var f = Array.prototype.filter.call(Lk.children, function(x){ return x.getAttribute('data-kisi') === odak; })[0]; if (f) f.focus({ preventScroll: true }); }
      q('.mj-sekme').querySelectorAll('.mj-cip').forEach(function(c){ var t = c.getAttribute('data-kutu'), s = c.querySelector('.mj-say'); c.setAttribute('aria-pressed', t === kutu); s.hidden = !say[t]; s.textContent = say[t] || ''; });
      document.dispatchEvent(new CustomEvent('dada-mesaj', { detail: { anahtar:ANAHTAR, taraf:taraf, okunmamis:say.okunmamis } })); /* menü rozeti ve Genel Bakış kartı (dis.js) */
    }

    /* ---------- yazışma ---------- */
    function ekHtml(m, L){
      var e = m.ek, y, inc = incelenir(m);
      if (e.tur === 'ses') { var c = calan && calan.id === m.id; return '<div class="mj-ses"><button type="button" class="mj-ikon" data-is="cal" aria-label="' + (c ? 'Duraklat' : 'Sesli mesajı oynat') + '">' + ik(c ? 'fa-pause' : 'fa-play') + '</button><span class="mj-dalga" aria-hidden="true">' + [30, 55, 80, 45, 95, 60, 35, 70, 90, 50, 25, 65, 85, 40, 60, 30, 75, 45].map(function(h){ return '<i style="height:' + h + '%"></i>'; }).join('') + '</span><b>' + sureYaz(e.sure) + '</b></div>'; }
      if (e.tur !== 'video' && e.tur !== 'foto') return '<div class="mj-belge"><span class="mj-belge-ikon">' + ik(belgeIkon(e.ad)) + '</span><span><b>' + esc(e.ad) + '</b><small>' + [uzanti(e.ad).toLocaleUpperCase('tr'), boyut(e.boyut)].filter(Boolean).join(' · ') + '</small></span><button type="button" class="mj-ikon" data-is="indir" aria-label="İndir: ' + esc(e.ad) + '" title="İndir">' + ik('fa-download') + '</button></div>';
      y = inc && yaniti(m.id, L); var ad = e[B.alan] || '';
      return '<button type="button" class="mj-ortam" data-is="ac" aria-label="' + esc((e.tur === 'video' ? 'Videoyu aç: ' : 'Fotoğrafı büyüt: ') + (ad || e.ad || turAd(e))) + '">' + (e.kapak && resimMi(e.kapak) ? '<img src="' + esc(e.kapak) + '" alt="">' : '<span class="mj-kapaksiz">' + ik(e.tur === 'video' ? 'fa-video' : 'fa-image') + '</span>') + (e.tur === 'video' ? '<span class="mj-oynat">' + ik('fa-play') + '</span>' + (e.sure ? '<span class="mj-sure">' + sureYaz(e.sure) + '</span>' : '') : '') + '</button>'
        + (e.etiket === B.etiket ? '<div class="mj-ek-bilgi"><b>' + esc(ad || B.ad) + '</b><span>' + esc(e.bilgi || (ad ? B.ad : '')) + '</span></div>' : '')
        + (inc ? '<div class="mj-durum"><span class="mj-pil ' + (y ? 'is-tamam' : 'is-bekler') + '">' + (y ? 'Değerlendirildi' : 'İnceleme bekliyor') + '</span>' + (U ? '<button type="button" class="mj-baglanti" data-is="ac">' + (y ? 'Geri bildirimi aç' : 'Geri bildirim yaz') + '</button>' : '') + '</div>' : '');
    }
    function degerHtml(g){ if (!g) return ''; return '<div class="mj-deger">'
      + (g.sonuc ? '<span class="mj-pil ' + (g.sonuc === 'Doğru' ? 'is-tamam' : 'is-bekler') + '">' + esc(g.sonuc) + '</span>' : '')
      + (g.damga && g.damga.length ? '<ul>' + g.damga.map(function(d){ return '<li><button type="button" class="mj-damga" data-is="damga" data-sn="' + sureOku(d[0]) + '" aria-label="Videonun ' + esc(d[0]) + ' anını aç"><b>' + esc(d[0]) + '</b></button><span>' + esc(d[1]) + '</span></li>'; }).join('') + '</ul>' : '')
      + (g.porsiyon ? '<p><b>Porsiyon:</b> ' + esc(g.porsiyon) + '</p>' : '') + (g.oneri ? '<p><b>' + B.oneri + ':</b> ' + esc(g.oneri) + '</p>' : '') + (g.yeniden ? '<p class="mj-istendi">' + ik('fa-rotate-right') + B.istendi + '</p>' : '') + '</div>'; }
    function yazisma(zorla){
      if (!acik) return; var L = mesajlar(acik), gun = '', onceki = null, imza = JSON.stringify([L, calan && calan.id, gunNo(new Date())]);
      if (imza === sonAkis && !zorla) return; sonAkis = imza;
      var altta = zorla === 'alt' || A.scrollHeight - A.scrollTop - A.clientHeight < 80, yer = A.scrollTop;
      A.innerHTML = L.length ? L.map(function(m){
        var g = gunAd(m.tarih), h = ''; if (g !== gun) { h = '<div class="mj-gun"><span>' + g + '</span></div>'; gun = g; onceki = null; }
        var by = benim(m), al = m.yanitId && (bul(m.yanitId) || { id:'', yok:1, ek:{ tur:B.tur, ad:m.yanitAd } }), bas = onceki !== m.yon; onceki = m.yon;
        return h + '<div class="mj-msj' + (by ? ' ben' : '') + (bas ? ' is-bas' : '') + (m.ek ? /video|foto/.test(m.ek.tur) ? ' is-ortam' : ' is-belge' : '') + '" data-mid="' + esc(m.id) + '">'
          + (al ? '<button type="button" class="mj-alinti" data-is="git" data-git="' + esc(al.id) + '"' + (al.yok ? ' disabled' : '') + '><span>' + ozIkon(al) + esc(al.ek ? m.yanitAd || ekAd(al) : ozet(al)) + '</span></button>' : '')
          + (m.ek ? ekHtml(m, L) : '') + (m.degerlendirme ? degerHtml({ sonuc:m.degerlendirme.sonuc }) : '') + (m.metin ? '<p class="mj-metin">' + esc(m.metin) + '</p>' : '') + (m.degerlendirme ? degerHtml({ damga:m.degerlendirme.damga, porsiyon:m.degerlendirme.porsiyon, oneri:m.degerlendirme.oneri, yeniden:m.degerlendirme.yeniden }) : '')
          + '<span class="mj-meta">' + (m.duzenlendi ? '<span>düzenlendi</span>' : '') + '<time datetime="' + esc(m.tarih) + '" title="' + tamTarih(m.tarih) + '">' + saat(m.tarih) + '</time>' + tik(m) + '</span><button type="button" class="mj-msj-menu" data-is="msj" aria-haspopup="true" aria-label="Mesaj işlemleri">' + ik('fa-chevron-down') + '</button></div>';
      }).join('') : '<div class="mj-gun"><span>Henüz mesaj yok</span></div>';
      if (altta) alta(); else A.scrollTop = yer;
    }
    function alta(){ A.scrollTop = A.scrollHeight; }
    function tazele(){ oku(); M.forEach(function(m){ var r = rehber(m.danisan); if (!kisi(m.danisan) && U) kisiEkle(m.danisan, (r && r.ad) || m.ad, r && r.alt, r && r.uye); }); iletildiYaz(); okunduYaz(); listele(); yazisma(); }

    function ac(id, odakla){
      var k = kisi(id); if (!k) return; if (acik && acik !== id) { TASLAK[acik] = G.value; vazgecYanit(); if (P) onizleKapat(); if (ses) kayitBitir(false); }
      var ayni = acik === id; acik = id; delete k.acildi; K.classList.add('is-acik', 'is-dolu');
      q('.mj-bas .mj-ava').textContent = harf(k.ad); q('.mj-bas-ad b').textContent = k.ad; q('.mj-bas-ad span').textContent = k.alt || ''; A.setAttribute('aria-label', k.ad + ' ile yazışma');
      q('.mj-baglar').innerHTML = (V.baglanti || []).filter(function(b){ return !(k.uye && b.kayitli); }).map(function(b){ return '<a class="btn btn-ghost btn-sm mj-btn-cizgi" href="' + esc(b.href.replace('{id}', encodeURIComponent(id))) + '" title="' + esc(b.ad) + '">' + ik(b.ikon) + '<span>' + esc(b.ad) + '</span></a>'; }).join('');
      if (!ayni) { G.value = TASLAK[id] || ''; boy(); }
      tamEkran(dar); okunduYaz(); listele(); yazisma('alt'); requestAnimationFrame(alta); if (odakla && !dar) G.focus();
    }
    function kapa(){ if (acik) TASLAK[acik] = G.value; K.classList.remove('is-acik'); tamEkran(false); if (dar) { var e = acik; acik = null; listele(); var s = Array.prototype.filter.call(Lk.children, function(x){ return x.getAttribute('data-kisi') === e; })[0]; if (s) s.focus({ preventScroll: true }); } }
    /* telefonda sohbet ekranı kaplar; klavye açılınca yükseklik görünen alana iner */
    function tamEkran(v){ document.documentElement.classList.toggle('mj-kilit', !!v); if (!v) K.style.removeProperty('--mj-gh'); else gorunen(); }
    function gorunen(){ var g = window.visualViewport; if (!g || !dar || !K.classList.contains('is-acik')) return; K.style.setProperty('--mj-gh', Math.round(g.height) + 'px'); K.style.setProperty('--mj-gt', Math.round(g.offsetTop) + 'px'); if (document.activeElement === G) alta(); }
    if (window.visualViewport) { window.visualViewport.addEventListener('resize', gorunen); window.visualViewport.addEventListener('scroll', gorunen); }
    function olc(){ var y = K.clientWidth < 720; if (y === dar && K._olculdu) return; K._olculdu = 1; dar = y; K.classList.toggle('is-dar', dar); tamEkran(dar && K.classList.contains('is-acik')); if (!dar && !acik) ilkAc(); if (acik) yazisma('alt'); }
    function geriGit(){ if (history.state && history.state.mj) history.back(); else kapa(); }
    window.addEventListener('popstate', function(){ if (dar && K.classList.contains('is-acik')) kapa(); });

    /* ---------- gönderme ---------- */
    var son = 0; function yeniId(){ var t = Date.now(); son = t <= son ? son + 1 : t; return 'm-' + son; }
    function gonder(o){
      if (!acik) return null; var k = kisi(acik), m = { id: yeniId(), danisan: acik, ad: U ? k.ad : benAd, yon: taraf, tarih: new Date().toISOString(), metin: o.metin || '', ek: o.ek || null, yanitId: o.yanitId || null, iletildi: null, okundu: null };
      if (o.yanitId) m.yanitAd = o.yanitAd || ''; if (o.degerlendirme) m.degerlendirme = o.degerlendirme;
      degistir(function(a){ a.push(m); }); delete D.arsiv[acik]; durumYaz(); listele(); yazisma('alt'); return m;
    }
    function yanitAdi(m){ return m.ek ? ekAd(m) : ozet(m).slice(0, 80); }
    function yazGonder(){
      var v = G.value.trim(); if (!v) { G.focus(); return; }
      if (duzen) { var id = duzen; if (depoda(id)) degistir(function(a){ a.forEach(function(m){ if (m.id === id) { m.metin = v; m.duzenlendi = true; } }); }); else { D.duzen[id] = v; durumYaz(); } vazgecYanit(); listele(); yazisma(); bildir('Mesaj düzeltildi'); }
      else { gonder({ metin: v, yanitId: yanit && yanit.id, yanitAd: yanit && yanitAdi(yanit) }); vazgecYanit(); }
      G.value = ''; TASLAK[acik] = ''; boy(); G.focus();
    }
    function yanitla(m){ duzen = null; yanit = m; Yn.hidden = false; Yn.innerHTML = '<span>' + ik('fa-reply') + '<span>' + esc(benim(m) ? 'Kendi mesajına yanıt' : 'Yanıt') + ' · ' + ozIkon(m) + esc(yanitAdi(m)) + '</span></span><button type="button" class="mj-ikon" data-is="yanit-sil" aria-label="Yanıtı bırak">' + ik('fa-xmark') + '</button>'; }
    function duzenle(m){ vazgecYanit(); duzen = m.id; G.value = m.metin; boy(); G.focus(); Yn.hidden = false; Yn.innerHTML = '<span>' + ik('fa-pen') + '<span>Mesaj düzenleniyor</span></span><button type="button" class="mj-ikon" data-is="yanit-sil" aria-label="Düzenlemeyi bırak">' + ik('fa-xmark') + '</button>'; }
    function vazgecYanit(){ if (duzen) { G.value = ''; boy(); } yanit = duzen = null; Yn.hidden = true; Yn.innerHTML = ''; }
    function boy(){ G.style.height = 'auto'; G.style.height = Math.min(G.scrollHeight + 2, 132) + 'px'; K.classList.toggle('is-yaziyor', !!G.value.trim()); }

    /* ---------- dosya seçimi, küçük kapak, önizleme ---------- */
    function kapakCiz(el, g, y){ try { var o = Math.min(1, 480 / Math.max(g, y)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(g * o)); c.height = Math.max(1, Math.round(y * o)); c.getContext('2d').drawImage(el, 0, 0, c.width, c.height); var u = c.toDataURL('image/jpeg', .72); return u.length > 200 ? u : null; } catch (e) { return null; } }
    function olcum(x){ return new Promise(function(bitti){
      if (x.tur === 'dosya') return bitti(); var tamam = 0, el, son = function(){ if (tamam) return; tamam = 1; bitti(); }; setTimeout(son, 8000);
      if (x.tur === 'foto') { el = new Image(); el.onload = function(){ x.kapak = kapakCiz(el, el.naturalWidth, el.naturalHeight); son(); }; el.onerror = function(){ x.acilmaz = 1; son(); }; el.src = x.url; return; }
      el = document.createElement('video'); el.muted = true; el.playsInline = true; el.preload = 'auto';
      el.onloadedmetadata = function(){ if (isFinite(el.duration)) { x.sure = el.duration; if (x.sure > SURE + .5) return son(); } el.currentTime = Math.min(.3, (x.sure || 1) / 2); };
      el.onseeked = function(){ setTimeout(function(){ x.kapak = kapakCiz(el, el.videoWidth, el.videoHeight); if (!x.sure && isFinite(el.duration)) x.sure = el.duration; son(); }, 120); }; /* iPhone kareyi sarma bittikten biraz sonra çizer; hemen alınırsa kapak siyah kalır */ el.onerror = function(){ x.acilmaz = 1; son(); }; el.src = x.url; el.load();
    }); }
    function dosyalar(liste, etiketli){
      if (!acik) return; var gelen = [];
      Array.prototype.forEach.call(liste, function(f){
        var uz = f.type ? '' : uzanti(f.name), tur = /^image\//.test(f.type) || /^(jpe?g|png|webp|gif|heic)$/.test(uz) ? 'foto' : /^video\//.test(f.type) || /^(mp4|mov|m4v|webm)$/.test(uz) ? 'video' : 'dosya';
        if (tur === 'dosya' && BELGE.split(',').indexOf('.' + uzanti(f.name)) < 0) return bildir('“' + f.name + '” gönderilemez. Fotoğraf, video, PDF, Word, Excel ya da metin dosyası seç.', null, 'uyari');
        if (etiketli && tur !== B.tur) return bildir(B.ad + ' için ' + (B.tur === 'video' ? 'video' : 'fotoğraf') + ' seç.', null, 'uyari');
        if (f.size > SINIR[tur] * 1048576) return bildir('“' + f.name + '” ' + boyut(f.size) + '. ' + { video:'Video', foto:'Fotoğraf', dosya:'Belge' }[tur] + ' en çok ' + SINIR[tur] + ' MB olabilir.', null, 'uyari');
        gelen.push({ f:f, tur:tur, url:URL.createObjectURL(f), metin:'', etiketli:!!etiketli, alan:'' });
      });
      if (!gelen.length) return; var kim = acik;
      if (!P) P = { d:[], i:0, bekle:0 }; P.bekle++; onizle();
      Promise.all(gelen.map(olcum)).then(function(){
        if (!P || acik !== kim) return; P.bekle--;
        gelen.forEach(function(x){ if (x.tur === 'video' && x.sure > SURE + .5) { URL.revokeObjectURL(x.url); bildir('“' + x.f.name + '” ' + sureYaz(x.sure) + ' sürüyor. Video en çok 60 saniye olabilir.', null, 'uyari'); } else if (x.tur === 'foto' && x.acilmaz) { URL.revokeObjectURL(x.url); bildir('“' + x.f.name + '” açılamadı. JPG ya da PNG fotoğraf seç.', null, 'uyari'); } else { P.d.push(x); P.i = P.d.length - 1; } });
        if (!P.d.length && !P.bekle) onizleKapat(); else onizle();
      });
    }
    function onizle(){
      var x = P.d[P.i], etk = x && !U && INC && x.tur === B.tur; O.hidden = false; K.classList.add('is-onizle');
      O.innerHTML = '<div class="mj-onizle-bas"><button type="button" class="mj-ikon" data-is="oniz-kapat" aria-label="Göndermekten vazgeç" title="Vazgeç">' + ik('fa-xmark') + '</button><b>' + (P.d.length > 1 ? P.d.length + ' dosya' : x ? esc(x.f.name) : 'Hazırlanıyor') + '</b><span>' + (x ? [x.tur === 'video' && x.sure ? sureYaz(x.sure) : '', boyut(x.f.size)].filter(Boolean).join(' · ') : '') + '</span></div>'
        + '<div class="mj-onizle-orta">' + (!x ? '<p class="mj-not">Önizleme hazırlanıyor…</p>' : x.tur === 'foto' && !x.acilmaz ? '<img src="' + x.url + '" alt="' + esc(x.f.name) + '">' : x.tur === 'video' && !x.acilmaz ? '<video src="' + x.url + '" controls playsinline' + (x.kapak ? ' poster="' + x.kapak + '"' : '') + '></video>' : '<div class="mj-onizle-belge">' + ik(x.tur === 'video' ? 'fa-video' : belgeIkon(x.f.name)) + '<b>' + esc(x.f.name) + '</b><span>' + (x.acilmaz ? 'Bu tarayıcı önizleyemiyor; yine de gönderebilirsin.' : boyut(x.f.size)) + '</span></div>') + '</div>'
        + '<div class="mj-onizle-serit">' + P.d.map(function(y, i){ return '<span class="mj-kare' + (i === P.i ? ' is-sec' : '') + '"><button type="button" data-is="oniz-sec" data-i="' + i + '" aria-label="' + esc(y.f.name) + '"' + (y.kapak ? ' style="background-image:url(' + y.kapak + ')"' : '') + '>' + (y.kapak ? '' : ik(y.tur === 'video' ? 'fa-video' : belgeIkon(y.f.name))) + '</button>' + (P.d.length > 1 ? '<button type="button" class="mj-kare-sil" data-is="oniz-sil" data-i="' + i + '" aria-label="Çıkar: ' + esc(y.f.name) + '">' + ik('fa-xmark') + '</button>' : '') + '</span>'; }).join('') + '<button type="button" class="mj-kare-ekle" data-is="oniz-ekle" aria-label="Başka dosya ekle" title="Başka dosya ekle">' + ik('fa-plus') + '</button></div>'
        + (etk ? '<div class="mj-onizle-etiket"><label class="mj-onay"><input type="checkbox" data-oniz="etiketli"' + (x.etiketli ? ' checked' : '') + '><span>' + esc(B.ad + ' olarak gönder') + '<small>' + (B.tur === 'video' ? 'Antrenörün izleyip düzeltme yazar' : 'Diyetisyenin bakıp geri bildirim yazar') + '</small></span></label>' + (x.etiketli ? (B.secenek ? '<div class="mj-secenek" role="group" aria-label="' + B.alanAd + '">' + B.secenek.map(function(s){ return '<button type="button" class="mj-cip" data-is="oniz-alan" data-deger="' + esc(s) + '" aria-pressed="' + (x.alan === s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' : '<input type="text" class="mj-girdi" data-oniz="alan" maxlength="80" placeholder="Hangi hareket? Ör. Goblet Squat" aria-label="' + B.alanAd + '" value="' + esc(x.alan) + '">') : '') + '</div>' : '')
        + '<div class="mj-onizle-alt"><textarea rows="1" maxlength="1000" data-duz data-oniz="metin" aria-label="Açıklama" placeholder="Açıklama ekle">' + esc(x ? x.metin : '') + '</textarea><button type="button" class="mj-ikon mj-gonder" data-is="oniz-gonder" aria-label="' + (P.d.length > 1 ? P.d.length + ' dosyayı gönder' : 'Gönder') + '"' + (x && !P.bekle ? '' : ' disabled') + '>' + ik('fa-paper-plane') + (P.d.length > 1 ? '<span class="mj-say">' + P.d.length + '</span>' : '') + '</button></div>';
      var t = O.querySelector('textarea'); if (x && !dar) t.focus(); t.setSelectionRange(t.value.length, t.value.length);
    }
    function onizleKapat(){ if (P) P.d.forEach(function(x){ URL.revokeObjectURL(x.url); }); P = null; O.hidden = true; O.innerHTML = ''; K.classList.remove('is-onizle'); }
    function onizleGonder(){
      var d = P.d, y = yanit, saklanmadi = 0; if (!d.length || P.bekle) return; P.bekle = 1; O.querySelector('[data-is="oniz-gonder"]').disabled = true;
      Promise.all(d.map(function(x, i){ x.anahtar = 'd-' + Date.now() + '-' + i + '-' + Math.random().toString(36).slice(2, 7); return dosyaYaz(x.anahtar, x.f).catch(function(){ saklanmadi++; x.anahtar = null; }); })).then(function(){
        d.forEach(function(x, i){
          var e = { tur:x.tur, ad:x.f.name, boyut:x.f.size, sure:x.sure ? Math.round(x.sure) : null, kapak:x.kapak || null, dosya:x.anahtar, etiket:x.etiketli && x.tur === B.tur ? B.etiket : null }; if (e.etiket && x.alan.trim()) e[B.alan] = x.alan.trim();
          gonder({ metin:x.metin.trim(), ek:e, yanitId:i === 0 && y ? y.id : null, yanitAd:y && yanitAdi(y) });
        });
        onizleKapat(); vazgecYanit(); if (saklanmadi) bildir('Dosya bu tarayıcıda saklanamadı; yalnız küçük görüntüsü ve bilgisi gönderildi.', null, 'uyari');
      });
    }

    /* ---------- sesli mesaj ---------- */
    function kayitBasla(){
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return bildir('Bu tarayıcıda ses kaydı açılamıyor. Mesajını yazarak gönderebilirsin.', null, 'uyari');
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function(akis){
        var r = new MediaRecorder(akis), p = []; ses = { r:r, akis:akis, sn:0 }; r.ondataavailable = function(e){ if (e.data && e.data.size) p.push(e.data); };
        r.onstop = function(){ akis.getTracks().forEach(function(t){ t.stop(); }); if (!ses || !ses.yolla) { ses = null; return; } var s = ses.sn, b = new Blob(p, { type: r.mimeType || 'audio/webm' }), a = 's-' + Date.now(); ses = null; var yolla = function(k){ gonder({ ek: { tur:'ses', ad:'Sesli mesaj', boyut:b.size, sure:s, kapak:null, dosya:k, etiket:null } }); }; dosyaYaz(a, b).then(function(){ yolla(a); }, function(){ yolla(null); }); };
        r.start(); var y = q('.mj-kayit'); y.hidden = false; K.classList.add('is-kayit'); y.querySelector('b').textContent = '0.00'; ses.z = setInterval(function(){ ses.sn++; y.querySelector('b').textContent = sureYaz(ses.sn); if (ses.sn >= 120) kayitBitir(true); }, 1000);
      }, function(){ bildir('Mikrofon izni verilmedi; ses kaydedilemedi.', null, 'uyari'); });
    }
    function kayitBitir(yolla){ if (!ses) return; if (yolla && ses.sn < 1) return bildir('Kayıt çok kısa; en az bir saniye konuş.'); clearInterval(ses.z); ses.yolla = yolla; q('.mj-kayit').hidden = true; K.classList.remove('is-kayit'); try { ses.r.stop(); } catch (e) { ses = null; } }
    function sesKes(){ if (!calan) return; if (calan.el) { calan.el.pause(); URL.revokeObjectURL(calan.el.src); } calan = null; }
    function sesCal(m){ var ayni = calan && calan.id === m.id; sesKes(); if (ayni) return yazisma(); dosyaOku(m.ek.dosya).then(function(b){ if (!b) return bildir('Ses kaydı bu cihazda yok.', null, 'uyari'); var el = new Audio(URL.createObjectURL(b)); calan = { id:m.id, el:el }; el.onended = function(){ sesKes(); yazisma(); }; el.play().catch(function(){ sesKes(); yazisma(); bildir('Ses bu tarayıcıda çalınamadı.', null, 'uyari'); }); yazisma(); }); }

    /* ---------- izleme, büyütme, değerlendirme ---------- */
    function ortamKur(yer, m, sn){
      var e = m.ek, video = e.tur === 'video', kapak = e.kapak && resimMi(e.kapak) ? e.kapak : '', bos = '<span class="mj-kapaksiz">' + ik(video ? 'fa-video' : 'fa-image') + '</span>';
      yer.innerHTML = (kapak ? '<img src="' + esc(kapak) + '" alt="' + esc(turAd(e) + ': ' + ekAd(m)) + '">' : bos) + (video ? '<button type="button" class="mj-oynat" aria-label="Videoyu oynat">' + ik('fa-play') + '</button>' : '') + '<p class="mj-ortam-not" role="status" hidden></p>';
      function de(t){ var n = yer.querySelector('.mj-ortam-not'); if (n) { n.textContent = t; n.hidden = false; } }
      var y = yer.querySelector('.mj-oynat'); if (y) y.onclick = function(){ de('Video bu cihazda yok.'); };
      return dosyaOku(e.dosya).then(function(b){
        if (!b) { if (!video && e.dosya) de('Fotoğrafın aslı bu cihazda yok; küçük hâli gösteriliyor.'); return; }
        var u = URL.createObjectURL(b); if (!video) { yer.innerHTML = '<img src="' + u + '" alt="' + esc(turAd(e) + ': ' + ekAd(m)) + '">'; return; }
        yer.innerHTML = '<video controls playsinline preload="metadata"' + (kapak ? ' poster="' + esc(kapak) + '"' : '') + '></video><p class="mj-ortam-not" role="status" hidden></p>'; var v = yer.querySelector('video'); v.onerror = function(){ if (v.getAttribute('src')) de('Video bu tarayıcıda açılamadı. İndirip izleyebilirsin.'); }; if (sn) v.addEventListener('loadedmetadata', function(){ v.currentTime = sn; }, { once:true }); v.src = u;
      });
    }
    function buyut(m, sn){
      var e = m.ek, p = pencere({ baslik: e[B.alan] || turAd(e), alt: (benim(m) ? 'Sen' : kisi(m.danisan).ad) + ' · ' + tamTarih(m.tarih), sinif: 'mj-buyuk', govde: '<div class="mj-ortam-kap"></div>' + (m.metin ? '<p class="mj-not">' + esc(m.metin) + '</p>' : '') + (e.dosya ? '<button type="button" class="btn btn-ghost btn-sm mj-btn-cizgi" data-mj-indir>' + ik('fa-download') + 'İndir</button>' : '') });
      ortamKur(p.kok.querySelector('.mj-ortam-kap'), m, sn); var i = p.kok.querySelector('[data-mj-indir]'); if (i) i.onclick = function(){ indir(m); };
    }
    var SEC = 0;
    function secim(ad, id, liste, deger){ var kim = 'mjSec' + (++SEC); return '<div class="frow"><span class="flabel">' + esc(ad) + '</span><div class="kb-secim' + (deger ? ' is-dolu' : '') + '" data-deger="' + esc(deger ? slug(deger) : '') + '" data-bos="Seçin" data-alan-id="' + id + '"><button type="button" class="kb-secim-btn" data-acilir="' + kim + '" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(ad) + '"><span class="ks-deger">' + esc(deger || 'Seçin') + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + kim + '"><div class="kb-secim-liste" role="listbox"><button type="button" data-deger="" data-ad="Seçin">Seçin</button>' + liste.map(function(x){ return '<button type="button" data-deger="' + slug(x) + '" data-ad="' + esc(x) + '"' + (x === deger ? ' class="is-sec"' : '') + '>' + esc(x) + '</button>'; }).join('') + '</div></div></div></div>'; }
    function damgaHtml(z, t){ return '<div class="kb-blok kb-sat mj-damga-satir" data-sira><div class="kb-sat-ust"><button type="button" class="kb-tutamac" aria-label="Sırayı değiştir: sürükle ya da ↑/↓" title="Sürükleyerek sırala">' + ik('fa-grip-vertical') + '</button><input class="finput mj-damga-zaman" type="text" inputmode="decimal" maxlength="5" value="' + esc(z) + '" placeholder="0.00" aria-label="Videodaki zaman"><div class="frow s-ad"><input class="finput" type="text" maxlength="200" value="' + esc(t) + '" placeholder="Bu anda ne düzelmeli?" aria-label="Yorum" data-ozet-baslik data-zorunlu data-zorunlu-metin="Yorum zorunlu."></div><div class="kbl-eylem"><button type="button" class="ia-btn danger" data-blok-sil aria-label="Sil: Yorum" title="Sil">' + ik('fa-trash') + '</button></div></div></div>'; }
    function incele(m, sn){
      if (!incelenir(m) || !U || !window.kbAc) return buyut(m, sn);
      var e = m.ek, y = yaniti(m.id, mesajlar(m.danisan)), t = !y && m.taslak, g = (y && y.degerlendirme) || t || {}, metin = y ? y.metin : t ? t.metin : '', k = kisi(m.danisan), dl = [['Durum', '<span class="pstat ' + (y ? 'ok' : 'wait') + '">' + (y ? 'Değerlendirildi' : 'İnceleme bekliyor') + '</span>'], [kisiAd, esc(k.ad)], ['Yükleme', tamTarih(m.tarih)]]; if (e.sure) dl.splice(2, 0, ['Süre', sureYaz(e.sure) + ' dk']); if (e.bilgi) dl.push(['Çekim', esc(e.bilgi)]);
      var oner = V.oneri || [], p = pencere({ baslik: ekAd(m), alt: k.ad + ' · ' + tamTarih(m.tarih), sinif: 'mj-genis',
        govde: '<div class="mj-inceleme"><div class="mj-inceleme-sol"><div class="mj-ortam-kap"></div>' + (m.metin ? '<p class="mj-not">' + esc(m.metin) + '</p>' : '') + '<dl class="kb-degerler mj-degerler">' + dl.map(function(d){ return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>'; }).join('') + '</dl><p class="fhint">Yalnız sen ve danışan ' + (B.tur === 'video' ? 'izleyebilir' : 'görür') + '; 90 gün sonra silinir.</p></div>'
          + '<div class="form-grid mj-inceleme-sag">' + (t ? '<p class="mj-taslak">' + ik('fa-pen') + 'Taslağın duruyor; henüz gönderilmedi.</p>' : '') + '<div class="form-grid kb-iki-sutun">' + secim('Genel değerlendirme', 'mj-sonuc', SONUC, g.sonuc) + (B.damga && oner.length ? '<div class="frow"><span class="flabel">' + B.oneri + '</span><div data-bagla data-tek data-ad="Egzersiz" data-alan-id="mj-oneri" data-deger="' + esc(g.oneri || '') + '" data-havuz="' + esc(JSON.stringify(oner)) + '"></div></div>' : oner.length ? secim(B.oneri, 'mj-oneri', oner, g.oneri) : '') + '</div>'
          + '<div class="frow"><label for="mjGeri">Geri bildirim <span class="zorunlu">*</span></label><textarea class="ftext" id="mjGeri" rows="5" maxlength="4000" data-duz data-buyuyen data-zorunlu data-zorunlu-metin="Geri bildirim zorunlu.">' + esc(metin) + '</textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Geri bildirim zorunlu.</span></div></div>'
          + (B.porsiyon ? '<div class="frow"><label for="mjPorsiyon">Porsiyon notu</label><input class="finput" id="mjPorsiyon" type="text" maxlength="200" value="' + esc(g.porsiyon || '') + '"></div>' : '')
          + (B.damga ? '<div class="mj-damgalar"><div class="form-sec-tt">' + ik('fa-stopwatch') + 'Zaman Damgalı Yorumlar<button type="button" class="btn btn-ghost btn-sm kb-sag" data-blok-ekle="#mjDamga">' + ik('fa-plus') + 'Yorum Ekle</button></div><div id="mjDamga" data-bloklar data-blok-ad="Yorum"><div class="kbl-liste" data-siralanir>' + (g.damga || []).map(function(d){ return damgaHtml(d[0], d[1]); }).join('') + '</div><p class="kbl-bos"' + (g.damga && g.damga.length ? ' hidden' : '') + '>Videonun belirli bir anına yorum ekleyebilirsin.</p><template data-blok-sablon>' + damgaHtml('', '') + '</template></div></div>' : '')
          + '<div class="toggle-row"><span>' + B.yeniden + '<small>Danışana bildirim gider</small></span><label class="toggle"><input type="checkbox"' + (g.yeniden ? ' checked' : '') + ' aria-label="' + B.yeniden + '" id="mjYeniden"><span class="toggle-track"></span><span class="toggle-thumb"></span></label></div></div></div>',
        dugme: { ad: y ? 'Geri Bildirimi Güncelle' : 'Geri Bildirimi Gönder', ikon: 'fa-paper-plane', is: function(kok){
          function deg(id){ var x = kok.querySelector('[data-alan-id="' + id + '"]'); if (!x) return ''; if (x.hasAttribute('data-bagla')) return ((x.kbDeger ? x.kbDeger() : (x.getAttribute('data-deger') || '').split('|'))[0] || '').split(' · ')[0]; return x.getAttribute('data-deger') ? x.querySelector('.ks-deger').textContent.trim() : ''; }
          var yeni = { sonuc:deg('mj-sonuc'), oneri:deg('mj-oneri'), porsiyon:B.porsiyon ? kok.querySelector('#mjPorsiyon').value.trim() : '', yeniden:kok.querySelector('#mjYeniden').checked, damga:Array.prototype.map.call(kok.querySelectorAll('#mjDamga > .kbl-liste > .kb-blok'), function(s){ return [s.querySelector('.mj-damga-zaman').value.trim() || '0.00', s.querySelector('.s-ad input').value.trim()]; }).sort(function(a, b){ return sureOku(a[0]) - sureOku(b[0]); }) }, v = kok.querySelector('#mjGeri').value.trim();
          if (acik !== m.danisan) ac(m.danisan);
          if (y && !y.ornek) { degistir(function(a){ a.forEach(function(z){ if (z.id === y.id) { z.metin = v; z.degerlendirme = yeni; z.duzenlendi = true; } }); }); listele(); yazisma(); bildir('Geri bildirim güncellendi'); }
          else { gonder({ metin:v, yanitId:m.id, yanitAd:ekAd(m), degerlendirme:yeni }); bildir(y ? 'Geri bildirim güncellendi' : 'Geri bildirim danışana gönderildi'); }
        } } });
      var yer = p.kok.querySelector('.mj-ortam-kap'); ortamKur(yer, m, sn);
      /* yorum eklenince videonun durduğu an yazılır; zamana tıklanınca video o ana gider */
      p.kok.querySelector('.mj-pg').addEventListener('click', function(ev){ var v = yer.querySelector('video'); if (!v) return; if (ev.target.closest('[data-blok-ekle]')) { var sn1 = v.currentTime; v.pause(); setTimeout(function(){ var l = p.kok.querySelectorAll('#mjDamga > .kbl-liste > .kb-blok'), z = l.length && l[l.length - 1].querySelector('.mj-damga-zaman'); if (z && !z.value) z.value = sureYaz(sn1); }, 60); } else if (ev.target.matches('.mj-damga-zaman') && ev.target.value) v.currentTime = sureOku(ev.target.value); });
    }
    function indir(m){ var e = m.ek; dosyaOku(e.dosya).then(function(b){ if (!b) return bildir('Dosya bu cihazda yok.', null, 'uyari'); kaydet(b, e.ad || 'dosya'); }); }
    function kaydet(b, ad){ var a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }
    function git(id){ var e = Array.prototype.filter.call(A.querySelectorAll('[data-mid]'), function(x){ return x.getAttribute('data-mid') === id; })[0]; if (!e) return; A.scrollTop = e.offsetTop - A.offsetTop - Math.max(12, (A.clientHeight - e.offsetHeight) / 2); e.classList.add('is-isaret'); setTimeout(function(){ e.classList.remove('is-isaret'); }, 2200); }

    /* ---------- menüler ---------- */
    var menu = null;
    function menuKapat(odak){ if (!menu) return; var b = menu._b; menu.remove(); menu = null; b.setAttribute('aria-expanded', 'false'); if (odak && b.isConnected) b.focus(); }
    function menuAc(b, L){
      if (menu && menu._b === b) return menuKapat(); menuKapat(); menu = document.createElement('div'); menu.className = 'mj-menu'; menu.setAttribute('role', 'menu'); menu._b = b; b.setAttribute('aria-expanded', 'true');
      L.forEach(function(o){ var x = document.createElement(o.href ? 'a' : 'button'); if (o.href) x.href = o.href; else x.type = 'button'; x.setAttribute('role', 'menuitem'); if (o.tehlike) x.className = 'is-tehlike'; x.innerHTML = ik(o.ikon) + '<span>' + esc(o.ad) + '</span>'; x.addEventListener('click', function(){ menuKapat(); if (o.is) o.is(); }); menu.appendChild(x); });
      kab.appendChild(menu); var r = b.getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight, G1 = window.innerWidth, Y1 = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      menu.style.left = Math.max(8, Math.min(r.left + w > G1 - 8 ? r.right - w : r.left, G1 - w - 8)) + 'px'; menu.style.top = Math.max(8, r.bottom + 6 + h > Y1 - 8 ? r.top - h - 6 : r.bottom + 6) + 'px'; menu.firstChild.focus({ preventScroll: true });
    }
    document.addEventListener('click', function(e){ if (menu && !menu.contains(e.target) && !menu._b.contains(e.target)) menuKapat(); }, true);
    document.addEventListener('keydown', function(e){ if (!menu) return; if (e.key === 'Escape') { e.stopPropagation(); menuKapat(true); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); var l = Array.prototype.slice.call(menu.children), i = l.indexOf(document.activeElement); l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus(); } }, true);
    window.addEventListener('resize', function(){ menuKapat(); }); A.addEventListener('scroll', function(){ menuKapat(); q('.mj-in').hidden = A.scrollHeight - A.scrollTop - A.clientHeight < 240; }, { passive: true });

    function sikayet(baslik, alt, tamam){ pencere({ baslik: baslik, alt: alt, govde: '<div class="mj-neden" role="radiogroup" aria-label="Neden">' + NEDEN.map(function(n, i){ return '<label class="mj-onay"><input type="radio" name="mjNeden" value="' + esc(n) + '"' + (i ? '' : ' checked') + '><span>' + esc(n) + '</span></label>'; }).join('') + '</div><div class="frow"><label for="mjNedenA">Açıklama</label><textarea class="ftext mj-girdi" id="mjNedenA" rows="3" maxlength="500" data-duz></textarea></div>', dugme: { ad:'Bildir', ikon:'fa-flag', is: function(){ bildir(tamam); } } }); }
    function dosyaPenceresi(){
      var L = mesajlar(acik).filter(function(m){ return m.ek && m.ek.tur !== 'ses'; }).reverse(), p = pencere({ baslik: 'Dosyalar', alt: kisi(acik).ad + ' ile paylaşılanlar', govde: '<div class="mj-dosyalar">' + (L.map(function(m, i){ var e = m.ek, o = e.tur === 'video' || e.tur === 'foto'; return '<button type="button" data-i="' + i + '"><span class="mj-belge-ikon"' + (o && e.kapak && resimMi(e.kapak) ? ' style="background-image:url(\'' + esc(e.kapak) + '\')"></span>' : '>' + ik(o ? (e.tur === 'video' ? 'fa-video' : 'fa-image') : belgeIkon(e.ad)) + '</span>') + '<span><b>' + esc(o ? ekAd(m) : e.ad) + '</b><small>' + [turAd(e), boyut(e.boyut), tamTarih(m.tarih)].filter(Boolean).join(' · ') + '</small></span>' + ik(o ? 'fa-eye' : 'fa-download') + '</button>'; }).join('') || '<p class="mj-not">Bu yazışmada dosya yok.</p>') + '</div>', dugme: { ad:'Dosya Gönder', ikon:'fa-paperclip', is: function(){ q('[data-dosya="belge"]').click(); } } });
      p.kok.querySelector('.mj-dosyalar').addEventListener('click', function(e){ var b = e.target.closest('[data-i]'); if (!b) return; var m = L[+b.getAttribute('data-i')]; if (/video|foto/.test(m.ek.tur)) { p.kapat(); setTimeout(function(){ incele(m); }, 60); } else indir(m); });
    }
    function disaAktar(){ var k = kisi(acik), t = mesajlar(acik).map(function(m){ return '[' + tamTarih(m.tarih) + '] ' + (benim(m) ? 'Sen' : k.ad) + ': ' + (m.ek ? '(' + turAd(m.ek) + ': ' + ekAd(m) + ') ' : '') + (m.metin || ''); }).join('\r\n'); kaydet(new Blob(['\ufeff' + t], { type:'text/plain;charset=utf-8' }), 'yazisma-' + slug(k.ad) + '.txt'); bildir('Yazışma indirildi'); }
    function sohbetSil(){ var id = acik, k = kisi(id); onay({ baslik:'Sohbet silinsin mi?', metin: k.ad + ' ile yazışma senin listenden kalkar; karşı tarafta durur.', evet:'Sil', is: function(){ var L = mesajlar(id), e = D.silinen[id]; D.silinen[id] = L.length ? L[L.length - 1].tarih : new Date().toISOString(); durumYaz(); acik = null; sonAkis = ''; K.classList.remove('is-acik', 'is-dolu'); tamEkran(false); listele(); if (!dar) ilkAc(); bildir(k.ad + ' ile sohbet silindi', function(){ if (e) D.silinen[id] = e; else delete D.silinen[id]; durumYaz(); sonAkis = ''; ac(id); }); } }); }
    var ISLER = {
      dosyalar: function(){ return { ikon:'fa-folder-open', is:dosyaPenceresi }; },
      arsiv: function(){ var v = D.arsiv[acik]; return { ad: v ? 'Arşivden çıkar' : 'Arşivle', ikon:'fa-box-archive', is: function(){ var id = acik, ad = kisi(id).ad; if (v) delete D.arsiv[id]; else D.arsiv[id] = 1; durumYaz(); listele(); bildir(ad + (v ? ' ile sohbet arşivden çıkarıldı' : ' ile sohbet arşive taşındı')); } }; },
      okunmadi: function(){ return { ikon:'fa-envelope', is: function(){ var id = acik; if (dar) geriGit(); D.okunmadi[id] = 1; durumYaz(); listele(); bildir('Sohbet okunmadı olarak işaretlendi'); } }; },
      sessiz: function(){ var v = D.sessiz[acik]; return { ad: v ? 'Sesi aç' : 'Sessize al', ikon: v ? 'fa-bell' : 'fa-bell-slash', is: function(){ if (v) delete D.sessiz[acik]; else D.sessiz[acik] = 1; durumYaz(); listele(); bildir(kisi(acik).ad + (v ? ' için bildirimler açıldı' : ' için bildirimler kapatıldı')); } }; },
      disa: function(){ return { ikon:'fa-file-export', is:disaAktar }; },
      bildir: function(){ return { ikon:'fa-flag', is: function(){ sikayet('Şikâyet et', kisi(acik).ad + ' ile yazışma ' + B.ekip + ' ekibine gider; karşı taraf görmez.', 'Şikâyetin ' + B.ekip + ' ekibine iletildi; sonuç bildirimle gelir'); } }; },
      sil: function(){ return { ikon:'fa-trash', tehlike:1, is:sohbetSil }; }
    };
    var MENU = V.menu || [{ ad:'Dosyalar', is:'dosyalar' }, { ad:'Arşivle', is:'arsiv' }, { ad:'Okunmadı işaretle', is:'okunmadi' }, { ad:'Sessize al', is:'sessiz' }, { ad:'Yazışmayı dışa aktar', is:'disa' }, { ad:'Şikâyet et', is:'bildir' }, { ad:'Sohbeti sil', is:'sil' }];
    function sohbetMenusu(b){ var k = kisi(acik); menuAc(b, MENU.filter(function(o){ return !(k.uye && o.kayitli); }).map(function(o){
      if (o.href) return { ad:o.ad, ikon:o.ikon, href:o.href.replace('{id}', encodeURIComponent(acik)) }; if (o.sablon) return { ad:o.ad, ikon:o.ikon, is: function(){ window.kbAc(o.sablon, 'pencere'); } };
      var x = ISLER[o.is](); x.ad = x.ad || o.ad; return x; })); }
    function ekMenusu(b){ var s = function(t){ return function(){ q('[data-dosya="' + t + '"]').click(); }; }, L = [{ ad:'Fotoğraf ya da video', ikon:'fa-image', is:s('galeri') }, { ad:'Fotoğraf çek', ikon:'fa-camera', is:s('kamera') }, { ad:'Belge', ikon:'fa-file-lines', is:s('belge') }]; if (!U && INC) L.unshift({ ad:B.ad, ikon:B.tur === 'video' ? 'fa-dumbbell' : 'fa-utensils', is:s('etiketli') }); menuAc(b, L); }
    function mesajSil(m){ onay({ baslik:'Mesaj silinsin mi?', metin:'Mesaj iki tarafın yazışmasından da kalkar.', evet:'Sil', is: function(){
      var d = depoda(m.id); if (d) degistir(function(a){ return a.filter(function(x){ return x.id !== m.id; }); }); else { D.silMsj[m.id] = 1; durumYaz(); } listele(); yazisma();
      bildir('Mesaj silindi', function(){ if (d) degistir(function(a){ a.push(m); a.sort(function(x, y){ return new Date(x.tarih) - new Date(y.tarih); }); }); else { delete D.silMsj[m.id]; durumYaz(); } listele(); yazisma(); });
      if (d && m.ek && m.ek.dosya) setTimeout(function(){ oku(); if (!depoda(m.id)) dosyaSil(m.ek.dosya); }, 12000); } }); }
    function mesajMenusu(b, m){ var L = [{ ad:'Yanıtla', ikon:'fa-reply', is: function(){ yanitla(m); G.focus(); } }];
      if (m.metin) L.push({ ad:'Kopyala', ikon:'fa-copy', is: function(){ var p = navigator.clipboard && navigator.clipboard.writeText(m.metin); if (p) p.then(function(){ bildir('Mesaj kopyalandı'); }, function(){ bildir('Kopyalanamadı', null, 'uyari'); }); else bildir('Bu tarayıcıda kopyalanamıyor', null, 'uyari'); } });
      if (m.ek && m.ek.dosya) L.push({ ad:'İndir', ikon:'fa-download', is: function(){ indir(m); } });
      if (benim(m)) { if (m.metin) L.push({ ad:'Düzenle', ikon:'fa-pen', is: function(){ var e = m.degerlendirme && bul(m.yanitId); if (e) incele(e); else duzenle(m); } }); L.push({ ad:'Sil', ikon:'fa-trash', tehlike:1, is: function(){ mesajSil(m); } }); }
      else L.push({ ad:'Bildir', ikon:'fa-flag', is: function(){ sikayet('Mesajı bildir', 'Bildirim ' + B.ekip + ' ekibine gider; karşı taraf görmez.', 'Mesaj ' + B.ekip + ' ekibine bildirildi'); } });
      menuAc(b, L); }
    function yeniSohbet(){
      var L = KISI.concat((V.rehber || []).filter(function(r){ return !kisi(r.id); })).sort(function(a, b){ return a.ad.localeCompare(b.ad, 'tr'); }), p = pencere({ baslik:'Yeni mesaj', alt:'Yazacağın ' + kisiAd.toLocaleLowerCase('tr') + 'ı seç', govde:'<div class="mj-ara">' + ik('fa-magnifying-glass') + '<input type="search" autocomplete="off" aria-label="' + esc(kisiAd) + ' ara" placeholder="' + esc(kisiAd) + ' ara"></div><div class="mj-rehber"></div>' }), l = p.kok.querySelector('.mj-rehber'), i = p.kok.querySelector('.mj-ara input');
      function ciz(){ var a = i.value.trim().toLocaleLowerCase('tr'); l.innerHTML = L.filter(function(k){ return k.ad.toLocaleLowerCase('tr').indexOf(a) >= 0; }).map(function(k){ return '<button type="button" class="mj-kisi" data-kisi="' + esc(k.id) + '"><span class="mj-ava" aria-hidden="true">' + esc(harf(k.ad)) + '</span><span class="mj-kisi-yazi"><b>' + esc(k.ad) + '</b><small>' + esc(k.alt || '') + '</small></span></button>'; }).join('') || '<p class="mj-not">Bu ada uyan ' + kisiAd.toLocaleLowerCase('tr') + ' yok.</p>'; }
      ciz(); i.addEventListener('input', ciz); setTimeout(function(){ i.focus(); }, 80); l.addEventListener('click', function(e){ var b = e.target.closest('[data-kisi]'); if (!b) return; p.kapat(); kisiAc(b.getAttribute('data-kisi')); setTimeout(function(){ G.focus(); }, 60); });
    }
    function kisiAc(id, ad){ var r = rehber(id); if (!kisi(id)) { if (!r && !ad) return false; kisiEkle(id, r ? r.ad : ad, r ? r.alt : 'Yeni talep', r ? r.uye : 1).acildi = Date.now(); } delete D.arsiv[id]; delete D.silinen[id]; if (kutu !== 'hepsi') kutu = 'hepsi'; girisAc(id); return true; }
    function girisAc(id){ if (dar && !K.classList.contains('is-acik') && !(history.state && history.state.mj)) history.pushState({ mj:1 }, ''); ac(id); }
    function ilkAc(){ var f = Lk.querySelector('.mj-kisi') || (listele(), Lk.querySelector('.mj-kisi')); if (f) ac(f.getAttribute('data-kisi')); }

    /* ---------- olaylar ---------- */
    Lk.addEventListener('click', function(e){ var b = e.target.closest('.mj-kisi'); if (b) girisAc(b.getAttribute('data-kisi')); });
    q('.mj-sekme').addEventListener('click', function(e){ var c = e.target.closest('[data-kutu]'); if (!c) return; kutu = c.getAttribute('data-kutu'); listele(); });
    ara.addEventListener('input', listele); q('.mj-geri').addEventListener('click', geriGit); q('.mj-in').addEventListener('click', alta);
    G.addEventListener('input', boy); G.addEventListener('keydown', function(e){ if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !dar) { e.preventDefault(); yazGonder(); } else if (e.key === 'Escape' && (yanit || duzen)) { e.stopPropagation(); vazgecYanit(); } });
    q('.mj-hazir').innerHTML = (V.hazir || []).map(function(h, i){ return '<button type="button" class="mj-cip" data-hazir="' + i + '">' + esc(h.ad) + '</button>'; }).join(''); q('.mj-hazir').hidden = !(V.hazir || []).length;
    q('.mj-hazir').addEventListener('click', function(e){ var b = e.target.closest('[data-hazir]'); if (!b) return; var h = V.hazir[+b.getAttribute('data-hazir')]; vazgecYanit();
      if (h.ek) { var w = bekleyen(acik).pop() || mesajlar(acik).filter(function(m){ return m.yon === 'danisan' && m.ek && m.ek.tur === B.tur; }).pop(); if (w) yanitla(w); }
      G.value = h.metin; boy(); G.focus(); });
    kab.querySelectorAll('[data-dosya]').forEach(function(f){ f.addEventListener('change', function(){ if (f.files.length) dosyalar(f.files, f.getAttribute('data-dosya') === 'etiketli'); f.value = ''; }); });
    G.addEventListener('paste', function(e){ var f = e.clipboardData && e.clipboardData.files; if (f && f.length) { e.preventDefault(); dosyalar(f); } });
    var Sh = q('.mj-sohbet'); Sh.addEventListener('dragover', function(e){ if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') >= 0) { e.preventDefault(); Sh.classList.add('is-birak'); } }); Sh.addEventListener('dragleave', function(e){ if (!Sh.contains(e.relatedTarget)) Sh.classList.remove('is-birak'); }); Sh.addEventListener('drop', function(e){ Sh.classList.remove('is-birak'); if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); dosyalar(e.dataTransfer.files); } });
    O.addEventListener('input', function(e){ var a = e.target.getAttribute('data-oniz'), x = P && P.d[P.i]; if (!x) return; if (a === 'etiketli') { x.etiketli = e.target.checked; onizle(); } else if (a) x[a] = e.target.value; });
    O.addEventListener('keydown', function(e){ if (e.key === 'Escape') { e.stopPropagation(); onizleKapat(); } else if (e.key === 'Enter' && !e.shiftKey && !dar && e.target.matches('textarea')) { e.preventDefault(); onizleGonder(); } });
    Sh.addEventListener('click', function(e){
      var b = e.target.closest('[data-is]'); if (!b || b.closest('.mj-menu')) return; var is = b.getAttribute('data-is'), e1 = b.closest('[data-mid]'), m = e1 && bul(e1.getAttribute('data-mid')), i = +b.getAttribute('data-i');
      if (is === 'gonder') yazGonder(); else if (is === 'ek') ekMenusu(b); else if (is === 'menu') sohbetMenusu(b); else if (is === 'yanit-sil') vazgecYanit();
      else if (is === 'ses') kayitBasla(); else if (is === 'ses-sil') kayitBitir(false); else if (is === 'ses-gonder') kayitBitir(true);
      else if (is === 'oniz-kapat') onizleKapat(); else if (is === 'oniz-sec') { P.i = i; onizle(); } else if (is === 'oniz-sil') { URL.revokeObjectURL(P.d[i].url); P.d.splice(i, 1); P.i = Math.min(P.i, P.d.length - 1); onizle(); } else if (is === 'oniz-ekle') q('[data-dosya="' + (P.d[0] && P.d[0].tur === 'dosya' ? 'belge' : 'galeri') + '"]').click(); else if (is === 'oniz-alan') { P.d[P.i].alan = b.getAttribute('data-deger'); onizle(); } else if (is === 'oniz-gonder') onizleGonder();
      else if (!m) return; else if (is === 'msj') mesajMenusu(b, m); else if (is === 'ac') incele(m); else if (is === 'indir') indir(m); else if (is === 'cal') sesCal(m); else if (is === 'git') git(b.getAttribute('data-git'));
      else if (is === 'damga') { var v = bul(m.yanitId); if (v) buyut(v, +b.getAttribute('data-sn')); }
    });
    window.addEventListener('storage', function(e){ if (e.key === ANAHTAR || e.key === null) tazele(); });
    document.addEventListener('visibilitychange', function(){ if (document.visibilityState !== 'hidden') tazele(); });
    document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('[data-mj-yeni]')) yeniSohbet(); });
    /* sayfanın kendi pencereleri (hızlı not, paket önerisi): düğmede data-mj-gonder="not|paket" */
    document.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('[data-mj-gonder]'); if (!b || e.defaultPrevented || !acik) return; var w = b.closest('.kb-pencere, .kb-cekmece'); if (window.kbEksikler(w).length) return;
      if (b.getAttribute('data-mj-gonder') === 'paket') { var n = w.querySelector('textarea').value.trim(); gonder({ metin:'Sana ' + w.querySelector('.kb-secim .ks-deger').textContent.trim() + ' paketini öneriyorum.' + (n ? ' ' + n : '') }); bildir('Paket önerisi gönderildi'); } else { var isr = function(a){ var x = w.querySelector('input[aria-label="' + a + '"]'); return !!x && x.checked; }; if (window.gnEkle) window.gnEkle({ danisan:acik, metin:w.querySelector('textarea').value.trim(), paylas:isr('Danışanla paylaş'), sabit:isr('Sabitle') }); bildir('Not, ' + kisi(acik).ad + ' için görüşme notlarına eklendi'); } window.kbKapat();
    });

    /* ---------- açılış ---------- */
    oku(); M.forEach(function(m){ var r = rehber(m.danisan); if (U && !kisi(m.danisan)) kisiEkle(m.danisan, (r && r.ad) || m.ad, r && r.alt, r && r.uye); }); iletildiYaz(); listele();
    var prm = new URLSearchParams(location.search), hedef = slug(prm.get('danisan') || prm.get('kisi')), ekId = prm.get('ek');
    dar = K.clientWidth < 720; K.classList.toggle('is-dar', dar); K._olculdu = 1;
    if (prm.get('kutu') && cip.some(function(c){ return c[0] === prm.get('kutu'); })) { kutu = prm.get('kutu'); listele(); }
    if (hedef && U) { if (!kisiAc(hedef, prm.get('ad')) && !dar) ilkAc(); } else if (tekli && KISI[0]) { if (!dar || prm.has('ac')) ac(KISI[0].id); } else if (!dar) ilkAc();
    if (ekId && acik) setTimeout(function(){ git(bul('ornek-' + ekId) ? 'ornek-' + ekId : ekId); }, 250);
    if (prm.has('paket-oner') && window.kbAc && document.getElementById('sbPaket')) setTimeout(function(){ window.kbAc('sbPaket', 'pencere'); }, 80);
    if (window.ResizeObserver) new ResizeObserver(olc).observe(K); else window.addEventListener('resize', olc);
    return (K._mj = { ac: kisiAc, yenile: tazele, okunmamis: function(){ return KISI.filter(function(k){ return !D.arsiv[k.id] && okunmamis(k.id); }).length; } });
  }

  /* başka sayfadaki rozet için: DadaMesaj.say('fit', 'danisan', 'zeynep-arslan') → okunmamış mesaj sayısı */
  window.DadaMesaj = { kur: kur, say: function(anahtar, taraf, danisan){ try { return JSON.parse(localStorage.getItem('dadaMesaj:' + anahtar) || '[]').filter(function(m){ return m && m.yon !== taraf && !m.okundu && (!danisan || m.danisan === danisan); }).length; } catch (e) { return 0; } } };
  /* Genel Bakış: data-mj-bekler="fit|elif-sahin|goblet-squat" satırı uzman yanıtlayınca kalkar (üçüncü parça ek; yoksa sohbetin son mesajı) */
  function bekleyenler(){ document.querySelectorAll('[data-mj-bekler]').forEach(function(e){ var p = e.getAttribute('data-mj-bekler').split('|'), L = []; try { L = JSON.parse(localStorage.getItem('dadaMesaj:' + p[0]) || '[]'); } catch (x) {} if (!Array.isArray(L)) L = [];
    e.hidden = L.some(function(m){ return m && m.danisan === p[1] && m.yon === 'uzman' && (p[2] ? m.yanitId === 'ornek-' + p[2] && m.degerlendirme : !m.degerlendirme && !m.yanitId); }); }); }
  function hazir(){ document.querySelectorAll('[data-mesaj]').forEach(kur); if (document.querySelector('[data-mj-bekler]')) { bekleyenler(); window.addEventListener('storage', bekleyenler); window.addEventListener('pageshow', bekleyenler); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hazir); else hazir();
})();
