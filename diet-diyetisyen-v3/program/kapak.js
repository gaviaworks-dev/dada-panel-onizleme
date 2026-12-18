/* Şablon kapağı (madde 84) · iki panelde birebir aynı dosya; birinde değişen öbürüne de kopyalanır.
   Marka yalnız yükleyen satırdan gelir: <script src="kapak.js" data-marka="fit|diet"></script> · medya.js'ten ÖNCE yüklenir.
   Yükleme ve kırpma ortak bileşenin (medya.js, kirp.js); burada yalnız kayıt ve küçük görsel var.
   Kayıt: localStorage dadaKapak:<marka> = { "<şablon kimliği>": { url, ad, alt, zaman } } · yalnız bu tarayıcıda durur.
   Küçük kapak: <span class="rcp-thumb sk-kapak" data-kapak="<şablon kimliği>" data-tur="guc"></span>
   Şablon listesi: [data-kapak-liste]; satırda küçük kapak yoksa eklenir, kopyalanan satır kapağın kendi kopyasını alır.
   Form: [data-ft-gorsel][data-alan-id="kapak"] ve varsa [data-alan-id="kapak-aciklamasi"]. Kapak kendiliğinden yazılmaz; program kaydını yazan betik sırayla:
     1) dadaKapak.onayaKoy(kayıt, kimlik, önceki durum, sitede mi)  2) program kaydını yazar  3) yazılabildiyse dadaKapak.kaydet(kimlik)
   Onay kuralı: program-sozlesme.md, "Kapak ve onay". */
(function(){
  'use strict';
  var MARKA = (document.currentScript || document.querySelector('script[data-marka]')).getAttribute('data-marka'), ANAHTAR = 'dadaKapak:' + MARKA, G = 1200, Y = 675, SINIR = 200 * 1024;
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
  function her(s, f){ Array.prototype.forEach.call(document.querySelectorAll(s), f); }
  function boyaHepsi(){
    her('[data-kapak-liste] tr[data-satir] td.kb-ana .rcp-cell', function(h){
      if (h.querySelector('[data-kapak]')) return; var r = h.closest('tr'), s = document.createElement('span');
      s.className = 'rcp-thumb sk-kapak'; s.setAttribute('data-kapak', r.getAttribute('data-satir')); s.setAttribute('data-tur', r.getAttribute('data-tip') || ''); h.insertBefore(s, h.firstChild);
    });
    her('[data-kapak]', boya);
  }

  /* kopyalanan şablon (<kimlik>-kopya-<an>): kapağın kopyası kendi kimliğine yazılır, sonra iki kapak birbirini etkilemez */
  var KOPYA = [];
  function satirVar(id){ return Array.prototype.some.call(document.querySelectorAll('[data-kapak-liste] tr[data-satir]'), function(r){ return r.getAttribute('data-satir') === id; }); }
  function kopyalar(){
    her('[data-kapak-liste] tr[data-satir] [data-kapak]', function(e){
      var id = e.closest('tr').getAttribute('data-satir'), asil = e.getAttribute('data-kapak'), k; if (id.indexOf(asil + '-kopya-') !== 0) return;
      k = oku(asil); e.setAttribute('data-kapak', id); if (!k) return;
      if (yaz(id, { url: k.url, ad: k.ad, alt: k.alt, zaman: new Date().toISOString() })) KOPYA.push(id); else bildir('Kapak kopyaya alınamadı: tarayıcının kayıt alanı kapalı ya da dolu.', 'hata');
    });
    KOPYA = KOPYA.filter(function(id){ if (satirVar(id)) return true; yaz(id, null); return false; }); /* geri alınan kopya */
  }
  /* listede artık olmayan, bir günden eski kopyaların kapağı yer tutmasın */
  function temizle(){ if (!document.querySelector('[data-kapak-liste]')) return; Object.keys(hepsi()).forEach(function(id){ var m = /-kopya-(\d+)$/.exec(id); if (m && Date.now() - m[1] > 864e5 && !satirVar(id)) yaz(id, null); }); }
  /* yeni kayda kimlik: addan türer, var olan kayıtla çakışmaz; kapak ve şablon kaydı aynı kimliği alır */
  var VERILEN = '';
  function kimlikVer(ad){
    if (VERILEN) return VERILEN; var k = slug(ad || ''), n = 2, t = {}, f = document.querySelector('[data-form][data-kayit-id]'), y = k; if (!k) return '';
    try { Object.assign(t, JSON.parse((document.querySelector('#dpKayitlar, [data-kayitlar]') || {}).textContent || '{}'), JSON.parse(localStorage.getItem('dadaProgram:' + MARKA) || '{}')); } catch (e) {}
    Object.assign(t, hepsi()); if (f) t[f.getAttribute('data-kayit-id')] = 1;
    while (Object.prototype.hasOwnProperty.call(t, y)) y = k + '-' + n++;
    return (VERILEN = y);
  }
  window.dadaKapak = { oku: oku, yaz: yaz, boya: boyaHepsi, marka: MARKA, kimlikVer: kimlikVer };
  document.addEventListener('DOMContentLoaded', temizle); /* listeye kayıttan eklenen satırlar geldikten sonra */
  document.addEventListener('kb-liste-yenile', function(){ kopyalar(); boyaHepsi(); });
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
  function kirpilan(g){ var k = K.querySelector('[data-kirp-oran]'); return g && k && k._kirp && k._kirp.u === g.url ? k._kirp.k : null; }
  function altMetin(){ return ALT ? ALT.value.trim() : ''; }
  /* formdaki hâl son kaydedilenle aynı mı */
  var son = { url: ilk ? ilk.url : '', kirp: null, alt: ilk ? ilk.alt || '' : '' };
  function degisti(){ var g = K.kbGorsel; return (g ? g.url : '') !== son.url || (!!g && (kirpilan(g) !== son.kirp || (!!ALT && altMetin() !== son.alt))); }
  function guncelle(){
    var g = K.kbGorsel, no = ++sira, kirp = kirpilan(g); if (ALTS) ALTS.hidden = !g;
    if (!g) { hazir = null; bekleyen = null; return; }
    if (ilk && g.url === ilk.url && !kirp) { hazir = { url: ilk.url, ad: ilk.ad }; bekleyen = null; return; }
    bekleyen = function(){}; ciz(g.url, kirp, function(v, en){ if (no !== sira) return; hazir = v ? { url: v, ad: g.ad } : null; if (kirp && en < 600) bildir('Görsel küçük; kapakta bulanık görünebilir', 'uyari'); var b = bekleyen; bekleyen = null; if (b) b(); });
  }
  /* program kaydı yazıldıktan sonra çağrılır; tamam(true|false) */
  function kaydet(id, tamam){
    tamam = tamam || function(){}; ID = id; if (!degisti()) { tamam(true); return; }
    if (bekleyen) { bekleyen = function(){ kaydet(id, tamam); }; return; }
    var g = K.kbGorsel, oldu = (!g || !!hazir) && yaz(id, g ? { url: hazir.url, ad: hazir.ad, alt: ALT ? altMetin() : AD ? AD.value.trim() : '', zaman: new Date().toISOString() } : null);
    if (oldu) { son = { url: g ? g.url : '', kirp: kirpilan(g), alt: altMetin() }; tamam(true); return; }
    bildir('Kapak kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Görsel formda duruyor.', 'hata'); K.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); tamam(false);
  }
  /* sitede duran programın kapağı değişiyorsa onaylı eski kapak program kaydında bekler */
  function onayaKoy(r, id, onceki, sitede){
    var d = degisti();
    if (!sitede || r.ozel) delete r.onayliKapak;
    else if (onceki === 'yayinda') { if (d) r.onayliKapak = oku(id); else delete r.onayliKapak; }
    else if (d && !('onayliKapak' in r)) r.onayliKapak = oku(id);
    return r;
  }
  /* başka kayıt açılınca ya da kapak başka sekmede değişince formu kirletmeden doldurur */
  function doldur(id, yeniden){
    if (id === ID && !yeniden) return; ID = id; ilk = id ? oku(id) : null; hazir = ilk ? { url: ilk.url, ad: ilk.ad } : null; bekleyen = null; sira++;
    son = { url: ilk ? ilk.url : '', kirp: null, alt: ilk ? ilk.alt || '' : '' }; if (ALT) ALT.value = son.alt; if (!K._kbKoy) return;
    var e = window.kbDolduruluyor; window.kbDolduruluyor = true; window.kbKuruluyor = (window.kbKuruluyor || 0) + 1;
    K._kbKoy(ilk ? { ad: ilk.ad || 'Kapak görseli', bilgi: 'kayıtlı görsel', url: ilk.url } : null); window.kbKuruluyor--; window.kbDolduruluyor = e; if (ALTS) ALTS.hidden = !ilk;
  }
  window.dadaKapak.degisti = degisti; window.dadaKapak.onayaKoy = onayaKoy; window.dadaKapak.kaydet = kaydet; window.dadaKapak.doldur = doldur;
  window.addEventListener('storage', function(e){ if ((e.key === ANAHTAR || e.key === null) && ID && !degisti()) doldur(ID, true); });
  document.addEventListener('DOMContentLoaded', function(){
    var once = window.kbKirpBoya; window.kbKirpBoya = function(el, u, k){ if (k && K.contains(el)) el._kirp = { u: u, k: k }; return once.apply(this, arguments); };
    K.addEventListener('kb-degisti', guncelle); if (ALTS) ALTS.hidden = !K.kbGorsel;
  });
})();
