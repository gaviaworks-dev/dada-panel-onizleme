/* Konum ve iletişim alanı (madde 100) · fit-isletme-v3/salon ve gourmet-isletme-v3/mekan klasörlerinde birebir aynı dosya; birinde değişen öbürüne de kopyalanır.
   Çekirdek betiklerinden (v3.js) SONRA bağlanır.
   [data-harita-konum]        içinde gizli [data-alan-id="enlem"] ve [data-alan-id="boylam"] ("40,9897"). Koordinat elle yazılmaz: "Haritada Seç" ya da yapıştırılan harita bağlantısı.
                       Önizleme kutusu çizimdir; gerçek harita yok, dışarıya istek gitmez.
   [data-iletisim]     içinde gizli [data-alan-id="iletisim"]: [{ "tur":"telefon|sabit-hat|whatsapp|faks", "kod":"90", "no":"5320000000", "whatsapp":true }, { "tur":"e-posta", "deger":"…" }]
   Ana telefon         [data-alan-id="telefon"] (zorunlu) ve [data-alan-id="telefon-whatsapp"] kutusu sayfada durur.
   window.kbKonumCoz(metin) → { lat, lng } ya da { hata: "kisa|yok|bos" } */
(function(){
  'use strict';
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function esc(x){ return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var YENI = /[?&]yeni=1/.test(location.search), SAY = 0;
  function degisti(e){ e.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); if (window.kbPasifGuncelle) window.kbPasifGuncelle(); }

  /* ---------- harita bağlantısından koordinat ---------- */
  var S = '(-?\\d{1,3}(?:\\.\\d+)?)', IKI = S + '\\s*,\\s*' + S;
  function coz(m){
    m = String(m || '').trim(); if (!m) return { hata: 'bos' }; var d = m, i; for (i = 0; i < 2; i++) try { d = decodeURIComponent(d.replace(/\+/g, ' ')); } catch (e) { break; }
    var x, yandex = /yandex\.|ya\.ru/i.test(d);
    function iki(a, b){ a = +a; b = +b; return isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 && (a || b) ? { lat: a, lng: b } : null; }
    function ara(kalip, ters){ var r = new RegExp(kalip, 'i').exec(d); return r && (ters ? iki(r[2], r[1]) : iki(r[1], r[2])); }
    if (yandex) x = ara('whatshere\\[point\\]=' + IKI, true) || ara('[?&]pt=' + IKI, true) || ara('poi\\[point\\]=' + IKI, true) || ara('[?&]text=' + IKI) || ara('rtext=[^&]*~' + IKI) || ara('[?&]ll=' + IKI, true); /* Yandex önce boylamı yazar */
    else x = ara('!3d' + S + '!4d' + S) || ara('[?&](?:q|query|daddr|destination|coordinate|address)=(?:loc:)?' + IKI) || ara('/(?:place|search|dir)/(?:[^/@]*/)?' + IKI) || ara('[?&](?:ll|sll|center|near|cbll)=' + IKI) || ara('@' + IKI) || ara('^geo:' + IKI) || ara('^' + IKI + '$');
    if (x) return x;
    return { hata: /(maps\.app\.goo\.gl|goo\.gl|g\.co|g\.page|maps\.apple\/|maps\.apple\.com\/p\/|yandex\.[a-z.]+\/maps\/-\/)/i.test(d) ? 'kisa' : 'yok' };
  }
  window.kbKonumCoz = coz;
  var HATA = { bos: 'Önce harita bağlantısını yapıştır.', kisa: 'Bu kısa bağlantının içinde konum yazmıyor. Bağlantıyı tarayıcıda aç, adres çubuğundaki uzun adresi kopyalayıp buraya yapıştır ya da Haritada Seç’i kullan.', yok: 'Bu bağlantıda konum bulunamadı. Google Maps, Apple Maps ya da Yandex Haritalar’dan yerin bağlantısını yapıştır.' };

  /* ---------- konum ---------- */
  function px(p, z){ var s = 256 * Math.pow(2, z), k = Math.sin(p.lat * Math.PI / 180); return { x: (p.lng + 180) / 360 * s, y: (.5 - Math.log((1 + k) / (1 - k)) / (4 * Math.PI)) * s }; }
  function ters(q, z){ var s = 256 * Math.pow(2, z), n = Math.PI - 2 * Math.PI * q.y / s; return { lat: 180 / Math.PI * Math.atan(.5 * (Math.exp(n) - Math.exp(-n))), lng: q.x / s * 360 - 180 }; }
  function yazi(n){ return n.toFixed(6).replace(/0{1,2}$/, '').replace('.', ','); }
  $$('[data-harita-konum]').forEach(function(K){
    var E = $('[data-alan-id="enlem"]', K), B = $('[data-alan-id="boylam"]', K), z = 16, secim = null, orta = null, kim = 'kiLink' + (++SAY), yaziyor = false;
    if (YENI) { E.value = ''; B.value = ''; }
    var D = document.createElement('div'); D.className = 'ki-konum';
    D.innerHTML = '<div class="ki-harita" role="group" aria-label="Konum önizlemesi"><div class="ki-zemin" aria-hidden="true"></div><button type="button" class="ki-igne" aria-label="Konum iğnesi">' + ik('fa-location-dot') + '</button><span class="ki-bos">' + ik('fa-map-location-dot') + 'Konum seçilmedi</span><div class="ki-yakin"><button type="button" data-ki-yakin="1" aria-label="Yakınlaştır">' + ik('fa-plus') + '</button><button type="button" data-ki-yakin="-1" aria-label="Uzaklaştır">' + ik('fa-minus') + '</button></div></div>'
      + '<div class="ki-alt"><span class="ki-satir" role="status"></span><div class="ki-dugmeler" data-ki-hal="dur"><button type="button" class="btn btn-ghost btn-sm" data-ki="sec">' + ik('fa-map-pin') + 'Haritada Seç</button><button type="button" class="btn btn-ghost btn-sm" data-ki="link" aria-expanded="false" aria-controls="' + kim + 'k">' + ik('fa-link') + 'Konum linki yapıştır</button></div><div class="ki-dugmeler" data-ki-hal="sec" hidden><button type="button" class="btn btn-ghost btn-sm" data-ki="vazgec">Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-ki="tamam">' + ik('fa-check') + 'Bu Konumu Kullan</button></div></div>'
      + '<div class="ki-link" id="' + kim + 'k" hidden><label class="flabel" for="' + kim + '">Harita bağlantısı</label><div class="ki-link-satir"><input type="url" class="finput" id="' + kim + '" data-yardimci data-bicimsiz autocomplete="off" inputmode="url" placeholder="https://maps…" aria-describedby="' + kim + 'h"><button type="button" class="btn btn-acc btn-sm" data-ki="al">Konumu Al</button></div><p class="ki-hata" id="' + kim + 'h" role="alert"></p><span class="fhint">Google Maps, Apple Maps ya da Yandex Haritalar’da yeri aç, paylaş bağlantısını kopyala.</span></div>';
    K.insertBefore(D, $('.ferr', K));
    var H = $('.ki-harita', D), Z = $('.ki-zemin', D), I = $('.ki-igne', D), L = $('.ki-link', D), G = $('#' + kim, D), HT = $('.ki-hata', D);
    function sayi(v){ v = String(v).trim().replace(',', '.'); return v && isFinite(+v) ? +v : null; }
    function kayit(){ var a = sayi(E.value), b = sayi(B.value); return a === null || b === null ? null : { lat: a, lng: b }; }
    function ciz(){
      var k = kayit(), p = secim || k, o = secim ? orta : k, h = !!secim; H.classList.toggle('is-secim', h); H.classList.toggle('is-bos', !p); I.hidden = !p; $('.ki-bos', D).hidden = !!p; I.tabIndex = h ? 0 : -1; $('.ki-yakin', D).hidden = !p;
      $$('[data-ki-hal]', D).forEach(function(x){ x.hidden = (x.getAttribute('data-ki-hal') === 'sec') !== h; });
      $('.ki-satir', D).textContent = h ? 'İğneyi sürükle ya da kutuda bir yere dokun. ' + yazi(p.lat) + ' · ' + yazi(p.lng) : p ? 'Konum: ' + yazi(p.lat) + ' · ' + yazi(p.lng) : 'Sitede yol tarifi için konum gerekir.';
      if (!p) { Z.style.backgroundPosition = ''; return; }
      var m = px(o, z), q = px(p, z), b = 512, w = H.clientWidth / 2, y = H.clientHeight / 2; Z.style.backgroundPosition = (w - m.x % b) + 'px ' + (y - m.y % b) + 'px'; I.style.left = w + q.x - m.x + 'px'; I.style.top = y + q.y - m.y + 'px';
    }
    function koy(p){ yaziyor = true; E.value = yazi(p.lat); B.value = yazi(p.lng); yaziyor = false; secim = null; var r = K.closest('.frow') || K; r.classList.remove('has-error'); ciz(); degisti(E); }
    function linkAc(a){ L.hidden = !a; $('[data-ki="link"]', D).setAttribute('aria-expanded', a ? 'true' : 'false'); HT.textContent = ''; if (a) G.focus(); else G.value = ''; }
    function al(){ var r = coz(G.value); if (r.hata) { HT.textContent = HATA[r.hata]; G.setAttribute('aria-invalid', 'true'); return; } G.removeAttribute('aria-invalid'); linkAc(false); koy(r); if (window.kbBildir) window.kbBildir('Konum bağlantıdan alındı; haritadan kontrol et'); $('[data-ki="link"]', D).focus(); }
    function nokta(e){ var r = H.getBoundingClientRect(), m = px(orta, z); return ters({ x: m.x + Math.max(0, Math.min(r.width, e.clientX - r.left)) - r.width / 2, y: m.y + Math.max(0, Math.min(r.height, e.clientY - r.top)) - r.height / 2 }, z); }
    D.addEventListener('click', function(e){
      var y = e.target.closest('[data-ki-yakin]'), b = e.target.closest('[data-ki]'); if (y) { z = Math.max(11, Math.min(18, z + +y.getAttribute('data-ki-yakin'))); if (secim) orta = secim; ciz(); return; } if (!b) return; b = b.getAttribute('data-ki');
      if (b === 'sec') { linkAc(false); orta = secim = kayit() || { lat: 41.0082, lng: 28.9784 }; ciz(); I.focus({ preventScroll: true }); } else if (b === 'vazgec') { secim = null; ciz(); $('[data-ki="sec"]', D).focus(); } else if (b === 'tamam') { koy(secim); $('[data-ki="sec"]', D).focus(); }
      else if (b === 'link') { if (secim) { secim = null; ciz(); } linkAc(L.hidden); } else if (b === 'al') al();
    });
    G.addEventListener('input', function(e){ e.stopPropagation(); HT.textContent = ''; G.removeAttribute('aria-invalid'); }); G.addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); al(); } }); G.addEventListener('paste', function(){ setTimeout(function(){ if (!coz(G.value).hata) al(); }, 0); });
    H.addEventListener('pointerdown', function(e){ if (!secim || e.button || e.target.closest('.ki-yakin')) return; e.preventDefault(); var git = function(o){ secim = nokta(o); ciz(); }; git(e);
      function bit(){ document.removeEventListener('pointermove', git); document.removeEventListener('pointerup', bit); document.removeEventListener('pointercancel', bit); orta = secim; ciz(); if (secim) I.focus({ preventScroll: true }); }
      document.addEventListener('pointermove', git); document.addEventListener('pointerup', bit); document.addEventListener('pointercancel', bit); });
    I.addEventListener('keydown', function(e){ var a = { ArrowUp: [0, -8], ArrowDown: [0, 8], ArrowLeft: [-8, 0], ArrowRight: [8, 0] }[e.key]; if (!secim || !a) return; e.preventDefault(); var q = px(secim, z); orta = secim = ters({ x: q.x + a[0], y: q.y + a[1] }, z); ciz(); });
    [E, B].forEach(function(i){ if (window.kbDegerIzle) window.kbDegerIzle(i, function(){ if (!yaziyor) { secim = null; ciz(); } }); });
    if (window.ResizeObserver) new ResizeObserver(ciz).observe(H); ciz();
  });

  /* ---------- tekrarlı iletişim satırları ---------- */
  var TUR = [['telefon', 'Telefon', 'fa-phone'], ['whatsapp', 'WhatsApp', 'fa-comment-dots'], ['sabit-hat', 'Sabit hat', 'fa-phone-flip'], ['e-posta', 'E-posta', 'fa-envelope'], ['faks', 'Faks', 'fa-fax']];
  function turu(t){ return TUR.filter(function(x){ return x[0] === t; })[0] || TUR[0]; }
  $$('[data-iletisim]').forEach(function(K){
    var G = $('[data-alan-id="iletisim"]', K), L = document.createElement('div'), B = document.createElement('button'), yaziyor = false; L.className = 'ki-liste'; B.type = 'button'; B.className = 'btn btn-ghost btn-sm ki-ekle'; B.innerHTML = ik('fa-plus') + 'İletişim bilgisi ekle'; K.appendChild(L); K.appendChild(B);
    function satir(v){
      var r = document.createElement('div'), t = turu(v.tur), id = 'kiS' + (++SAY); r.className = 'ki-kayit'; r.setAttribute('role', 'group');
      r.innerHTML = '<div class="kb-secim is-dolu ki-tur" data-deger="' + t[0] + '" data-bos="Tür"><button type="button" class="kb-secim-btn" data-acilir="' + id + 't" aria-expanded="false" aria-haspopup="listbox" aria-label="İletişim türü"><span class="ks-deger">' + t[1] + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + 't"><div class="kb-secim-liste" role="listbox">' + TUR.map(function(x){ return '<button type="button" data-deger="' + x[0] + '" data-ad="' + x[1] + '"' + (x === t ? ' class="is-sec"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div></div><div class="frow ki-deger"></div><label class="ki-wa"><span class="toggle"><input type="checkbox" aria-label="Bu numara WhatsApp"' + (v.whatsapp ? ' checked' : '') + '><span class="toggle-track"></span><span class="toggle-thumb"></span></span>Bu numara WhatsApp</label><button type="button" class="ia-btn danger ki-sil" aria-label="Bu satırı sil" title="Sil">' + ik('fa-trash') + '</button>';
      L.appendChild(r); if (window.kbSecimKur) window.kbSecimKur(r); alan(r, v); return r;
    }
    function alan(r, v){
      var t = $('.ki-tur', r).getAttribute('data-deger'), D = $('.ki-deger', r), ad = turu(t)[1], i = document.createElement('input'); i.className = 'finput'; i.setAttribute('aria-label', ad); D.classList.remove('has-error');
      D.innerHTML = ''; if (t === 'e-posta') { i.type = 'email'; i.setAttribute('data-eposta', ''); i.placeholder = 'ad@alan.com'; i.value = v.deger || ''; } else { i.type = 'tel'; i.value = v.no ? (/•/.test(v.no) ? v.no : '+' + (v.kod || '90') + v.no) : ''; }
      D.appendChild(i); if (window.kbKur) window.kbKur(D); r.classList.toggle('is-eposta', t === 'e-posta'); r.setAttribute('aria-label', ad); $('.ki-wa', r).hidden = !/^(telefon|sabit-hat)$/.test(t);
    }
    function oku(r){ var t = $('.ki-tur', r).getAttribute('data-deger'), i = $('.ki-deger input.finput', r), v = i ? i.value.trim() : ''; if (t === 'e-posta') return { tur: t, deger: v }; var k = $('.ki-deger .kb-secim', r), o = { tur: t, kod: k ? k.getAttribute('data-deger') : '90', no: /•/.test(v) ? v : v.replace(/\D/g, '') }; if (/^(telefon|sabit-hat)$/.test(t) && $('.ki-wa input', r).checked) o.whatsapp = true; return o; }
    function yaz(){ yaziyor = true; G.value = JSON.stringify($$('.ki-kayit', L).map(oku).filter(function(x){ return x.no || x.deger; })); yaziyor = false; degisti(G); }
    function ciz(){ var V = []; try { V = JSON.parse(G.value || '[]'); } catch (e) {} L.innerHTML = ''; (Array.isArray(V) ? V : []).forEach(satir); }
    B.addEventListener('click', function(){ var r = satir({ tur: 'telefon' }); $('.ki-tur .kb-secim-btn', r).focus(); });
    L.addEventListener('click', function(e){ var b = e.target.closest('.ki-sil'); if (!b) return; var r = b.closest('.ki-kayit'), n = r.nextSibling, ad = r.getAttribute('aria-label'); r.remove(); yaz(); B.focus(); if (window.kbBildir) window.kbBildir(ad + ' satırı silindi', function(){ L.insertBefore(r, n && n.parentNode === L ? n : null); yaz(); }); });
    L.addEventListener('kb-secim', function(e){ var r = e.target.closest('.ki-kayit'); if (e.target.classList.contains('ki-tur')) { var v = oku2(r); alan(r, v); } yaz(); });
    function oku2(r){ var i = $('.ki-deger input.finput', r), v = i ? i.value.trim() : '', k = $('.ki-deger .kb-secim', r); return i && i.type === 'email' ? { deger: v } : { kod: k ? k.getAttribute('data-deger') : '90', no: /•/.test(v) ? v : v.replace(/\D/g, '') }; }
    L.addEventListener('input', yaz); L.addEventListener('change', yaz);
    if (window.kbDegerIzle) window.kbDegerIzle(G, function(){ if (!yaziyor) ciz(); }); if (YENI) G.value = '[]'; ciz();
  });
})();
