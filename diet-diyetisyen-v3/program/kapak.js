/* Şablon kapak görseli (madde 84) · iki panelde birebir aynı dosya.
   Kayıt: localStorage dadaKapak:<fit|diet> → { "<şablon kimliği>": { url, ad, alt, zaman } } · sözleşme: kapak-sozlesme.md
   Form:  [data-ft-gorsel][data-kapak-alan]  ortak görsel alanı ve ortak kırpma penceresi (kbKirp); kayıt yalnız kaydet deyince yazılır.
   Liste: [data-kapak-liste] içindeki tr[data-satir] satırlarına küçük kapak eklenir. Tek yerde: [data-kapak="<kimlik>"].
   Görsel yoksa: açık marka zemini ve ortada tür ikonu (data-kapak-ikon). */
(function(){
  'use strict';
  if (window.dadaKapak) return;
  var MARKA = /diet/i.test((window.PANEL || {}).proje_adi || document.title) ? 'diet' : 'fit', ANAHTAR = 'dadaKapak:' + MARKA, EN = 1200, BOY = 675, SINIR = 200 * 1024;
  var GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function hepsi(){ try { var v = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  function al(id){ var K = hepsi(), k = Object.prototype.hasOwnProperty.call(K, id) ? K[id] : null; return k && GECERLI.test(k.url || '') ? k : null; }
  function koy(id, k){
    var H = hepsi(), Y = {}; Object.keys(H).forEach(function(x){ if (x !== id) Y[x] = H[x]; }); if (k) Y[id] = k;
    try { localStorage.setItem(ANAHTAR, JSON.stringify(Y)); return true; } catch (e) { return false; }
  }
  function ikon(el){ var k = el.closest('[data-kapak-ikon]'); return (k && k.getAttribute('data-kapak-ikon')) || (MARKA === 'diet' ? 'fa-utensils' : 'fa-dumbbell'); }

  /* ---------- gösterim ---------- */
  function boya(el){
    var k = al(el.getAttribute('data-kapak')); el.classList.add('sk-kapak'); el.classList.toggle('is-bos', !k);
    el.style.backgroundImage = k ? 'url("' + k.url + '")' : ''; el.innerHTML = k ? '' : '<i class="fa-solid ' + ikon(el) + '" aria-hidden="true"></i>';
    if (k) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', k.alt || 'Kapak görseli'); el.removeAttribute('aria-hidden'); }
    else { el.removeAttribute('role'); el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true'); }
  }
  function ciz(){
    $$('[data-kapak-liste] tr[data-satir]').forEach(function(tr){
      var h = tr.querySelector('td.kb-ana .rcp-cell'); if (!h || h.querySelector('[data-kapak]')) return;
      var s = document.createElement('span'); s.className = 'rcp-thumb'; s.setAttribute('data-kapak', tr.getAttribute('data-satir')); h.insertBefore(s, h.firstChild);
    });
    $$('[data-kapak]').forEach(boya);
  }

  /* ---------- kırpma sonucu: ortak pencere sonucu sayfaya boyar; burada alanı da tutulur ---------- */
  var KIRP = {}, asil;
  function kirpBagla(){
    if (asil || !window.kbKirp) return; asil = window.kbKirp;
    window.kbKirp = function(o){ var t = o.tamam; o.tamam = function(s){ KIRP[o.gorsel] = s.oranlar[Object.keys(s.oranlar)[0]]; if (t) t(s); }; return asil(o); };
  }
  function uret(url, tamam){
    var i = new Image();
    i.onerror = function(){ tamam(null); };
    i.onload = function(){
      var W = i.naturalWidth, H = i.naturalHeight, c = document.createElement('canvas'), x = c.getContext('2d'), k = KIRP[url], o = EN / BOY;
      c.width = EN; c.height = BOY; x.fillStyle = '#fff'; x.fillRect(0, 0, EN, BOY); x.imageSmoothingQuality = 'high';
      function ort(){ var g = W / H > o ? H * o : W, y = W / H > o ? H : W / o; x.drawImage(i, (W - g) / 2, (H - y) / 2, g, y, 0, 0, EN, BOY); }
      if (k && k.kirpmasiz) { ort(); var s = Math.min(EN / W, BOY / H); x.drawImage(i, (EN - W * s) / 2, (BOY - H * s) / 2, W * s, H * s); }
      else if (k) x.drawImage(i, k.x * W, k.y * H, k.g * W, k.y2 * H, 0, 0, EN, BOY);
      else ort();
      var q = .82, v; do { v = c.toDataURL('image/jpeg', q); q -= .08; } while (v.length * .75 > SINIR && q > .3);
      tamam(v);
    };
    i.src = url;
  }

  /* ---------- form ---------- */
  var A = null, degisti = false, kuruluyor = false;
  function altMetin(){ var e = document.querySelector('[data-kapak-alt]'), ad = document.querySelector('[data-kayit-adi]'); return ((e && e.value.trim()) || (ad && ad.value.trim()) || '').slice(0, 160); }
  function doldur(id){
    formKur(); window.dadaKapak.kimlik = id; var k = id ? al(id) : null; if (!A || !A._kbKoy) return;
    var e = window.kbDolduruluyor; kuruluyor = true; window.kbDolduruluyor = true; /* kayıt açılışı formu kirletmez */
    window.kbKuruluyor = (window.kbKuruluyor || 0) + 1; A._kbKoy(k ? { ad: k.ad || 'Kapak görseli', bilgi: 'kayıtlı görsel', url: k.url } : null); window.kbKuruluyor--;
    window.kbDolduruluyor = e; kuruluyor = false; degisti = false;
  }
  /* kaydet: geri çağrı true (yazıldı ya da değişiklik yok) / false (yazılamadı; görsel formda durur) */
  function kaydet(id, tamam){
    tamam = tamam || function(){}; if (!A || !degisti) { tamam(true); return; }
    var g = A.kbGorsel;
    function hata(){ if (window.kbBildir) window.kbBildir('Kapak görseli kaydedilemedi: tarayıcının kayıt alanı dolu ya da kapalı. Seçtiğin görsel formda duruyor.', null, 'hata'); A.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
    if (!g || !g.url) { var ok = koy(id, null); if (ok) degisti = false; else hata(); tamam(ok); ciz(); return; }
    var ad = g.ad;
    uret(g.url, function(v){
      var tam = !!v && koy(id, { url: v, ad: String(ad || '').slice(0, 120), alt: altMetin(), zaman: new Date().toISOString() });
      if (tam) degisti = false; else hata();
      tamam(tam); ciz();
    });
  }
  function formKur(){
    if (A) return; A = document.querySelector('[data-ft-gorsel][data-kapak-alan]'); if (!A) return;
    kirpBagla();
    var bk = A.querySelector('.fm-bos-kutu'); if (bk) { bk.classList.add('sk-kapak', 'is-bos'); bk.innerHTML = '<i class="fa-solid ' + ikon(A) + '" aria-hidden="true"></i>'; }
    ['input', 'kb-degisti', 'kb-gorsel'].forEach(function(o){ A.addEventListener(o, function(){ if (!kuruluyor) degisti = true; }); });
  }
  window.addEventListener('storage', function(e){ if (e.key !== ANAHTAR && e.key !== null) return; ciz(); if (A && !degisti && window.dadaKapak.kimlik) doldur(window.dadaKapak.kimlik); });
  document.addEventListener('kb-liste-yenile', ciz);
  window.dadaKapak = { al: al, ciz: ciz, doldur: doldur, kaydet: kaydet, degisti: function(){ return degisti; }, kimlik: '' };
  function basla(){ formKur(); ciz(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
