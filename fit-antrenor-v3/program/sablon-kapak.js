/* Şablon kapağı (madde 84). Yükleme ve kırpma ortak bileşenin (medya.js, kirp.js); burada yalnız kayıt ve küçük görsel var.
   Kayıt: localStorage dadaKapak:<fit|diet> = { "<şablon kimliği>": { url, ad, alt, zaman } } · yalnız bu tarayıcıda durur.
   Liste: <span class="rcp-thumb sk-kapak" data-kapak="<şablon kimliği>" data-tur="guc"></span>
   Form: [data-ft-gorsel][data-alan-id="kapak"] ve [data-alan-id="kapak-aciklamasi"]. medya.js'ten ÖNCE yüklenir. */
(function(){
  'use strict';
  var MARKA = /\/diet-/.test(location.pathname) ? 'diet' : 'fit', ANAHTAR = 'dadaKapak:' + MARKA, G = 1200, Y = 675, SINIR = 200 * 1024;
  var IKON = { guc: 'fa-dumbbell', hipertrofi: 'fa-dumbbell', kondisyon: 'fa-heart-pulse', 'kilo-verme': 'fa-fire', dayaniklilik: 'fa-person-running', 'genel-form': 'fa-child-reaching' }, IKON_YOK = MARKA === 'diet' ? 'fa-utensils' : 'fa-clipboard-list';
  var GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, Q = new URLSearchParams(location.search);
  function hepsi(){ try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function oku(id){ var d = hepsi(), k = Object.prototype.hasOwnProperty.call(d, id) ? d[id] : null; return k && GECERLI.test(k.url || '') ? k : null; }
  function yaz(id, k){ try { var d = hepsi(); if (k) d[id] = k; else delete d[id]; localStorage.setItem(ANAHTAR, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t); }

  /* küçük kapak: kayıt yoksa markanın açık zemini ve türün ikonu */
  function boya(el){
    var k = oku(el.getAttribute('data-kapak')); el.classList.toggle('is-bos', !k); el.style.backgroundImage = k ? 'url("' + k.url + '")' : '';
    if (k && k.alt) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', k.alt); el.removeAttribute('aria-hidden'); } else { el.removeAttribute('role'); el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true'); }
    el.innerHTML = k ? '' : '<i class="fa-solid ' + (IKON[el.getAttribute('data-tur')] || IKON_YOK) + '" aria-hidden="true"></i>';
  }
  function boyaHepsi(){ Array.prototype.forEach.call(document.querySelectorAll('[data-kapak]'), boya); }
  window.sablonKapak = { oku: oku, yaz: yaz, boya: boyaHepsi, marka: MARKA };
  boyaHepsi();
  window.addEventListener('storage', function(e){ if (e.key === ANAHTAR || e.key === null) boyaHepsi(); });

  /* form */
  var K = document.querySelector('[data-ft-gorsel][data-alan-id="kapak"]'); if (!K) return;
  var F = K.closest('[data-form]'), ALT = document.querySelector('[data-alan-id="kapak-aciklamasi"]'), ALTS = ALT && ALT.closest('.frow'), AD = F.querySelector('[data-kayit-adi]');
  var ID = Q.get('yeni') === '1' ? '' : Q.get('id') || F.getAttribute('data-kayit-id') || '', ilk = ID ? oku(ID) : null, sira = 0, hazir = ilk ? { url: ilk.url, ad: ilk.ad } : null, bekleyen = null;
  if (ilk) { K.setAttribute('data-ornek', ilk.ad || 'Kapak görseli'); K.setAttribute('data-ornek-url', ilk.url); if (ALT) { ALT.value = ilk.alt || ''; ALT.setAttribute('value', ilk.alt || ''); } }
  function slug(s){ var h = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i' }; return s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, function(c){ return h[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* kırpılan alan 1200×675'e çizilir, boyu sınırın altına inene kadar kalite düşer */
  function ciz(u, k, tamam){
    var i = new Image(); i.onerror = function(){ tamam(null); };
    i.onload = function(){
      var c = document.createElement('canvas'), x = c.getContext('2d'), w = i.naturalWidth, h = i.naturalHeight, s = Math.max(G / w, Y / h), q = .82, v; c.width = G; c.height = Y; x.fillStyle = '#fff'; x.fillRect(0, 0, G, Y);
      if (k && k.kirpmasiz) { x.filter = 'blur(24px)'; x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s); x.filter = 'none'; s = Math.min(G / w, Y / h); x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s); }
      else if (k) x.drawImage(i, k.x * w, k.y * h, k.g * w, k.y2 * h, 0, 0, G, Y);
      else x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s);
      do { v = c.toDataURL('image/jpeg', q); q -= .1; } while (v.length * .75 > SINIR && q > .25);
      tamam(v, k && !k.kirpmasiz ? k.g * w : w);
    };
    i.src = u;
  }
  function guncelle(){
    var g = K.kbGorsel, no = ++sira, kutu = K.querySelector('[data-kirp-oran]'); if (ALTS) ALTS.hidden = !g;
    if (!g) { hazir = null; bekleyen = null; return; }
    if (ilk && g.url === ilk.url && !(kutu._kirp && kutu._kirp.u === g.url)) { hazir = { url: ilk.url, ad: ilk.ad }; bekleyen = null; return; }
    var kirp = kutu._kirp && kutu._kirp.u === g.url ? kutu._kirp.k : null;
    bekleyen = function(){}; ciz(g.url, kirp, function(v, en){ if (no !== sira) return; hazir = v ? { url: v, ad: g.ad } : null; if (kirp && en < 600) bildir('Görsel küçük; kapakta bulanık görünebilir', 'uyari'); var b = bekleyen; bekleyen = null; if (b) b(); });
  }
  function kaydet(){
    if (bekleyen) { bekleyen = kaydet; return; }
    var id = ID || slug(AD.value), g = K.kbGorsel; if (!id) return;
    if (!g && !oku(id)) return;
    if (yaz(id, g && hazir ? { url: hazir.url, ad: hazir.ad, alt: ALT ? ALT.value.trim() : '', zaman: new Date().toISOString() } : null)) { ID = id; return; }
    bildir('Kapak kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Görsel formda duruyor.', 'hata'); K.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true }));
  }
  document.addEventListener('DOMContentLoaded', function(){
    var once = window.kbKirpBoya; window.kbKirpBoya = function(el, u, k){ if (k && K.contains(el)) el._kirp = { u: u, k: k }; return once.apply(this, arguments); };
    K.addEventListener('kb-degisti', guncelle); if (ALTS) ALTS.hidden = !K.kbGorsel;
    /* form.js kaydı bitirince çubuk temizlenir; eksik alan varsa temizlenmez ve kapak da yazılmaz */
    document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (b && !b.closest('.kb-kaydet').classList.contains('is-kirli') && !F.querySelector('.has-error')) kaydet(); });
  });
})();
