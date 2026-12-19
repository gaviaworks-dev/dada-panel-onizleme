/* DadaFit · işletmenin panelde kaydettiği kapak ve logo (salon kartı, salon sayfası başlığı).
   ÖNİZLEME: kayıt yalnız bu tarayıcıda durur, sunucuya hiçbir şey gitmez.
   Okuduğu kayıt (spor merkezi paneli, Salon Bilgileri yazar):
     localStorage "dadaIsletme:fit" → { "<işletme>": { kapak: { veri, aciklama, durum, onayli }, logo: { … } } }
   İşaretler:
     data-isletme-kapak="<işletme>"  arka planı kapak olan kutu (data-isletme-ad: açıklama boşsa okunacak ad; data-isletme-sus: süs, ad okunmaz)
     data-isletme-foto="<işletme>"   salon sayfasındaki ilk küçük fotoğraf (data-foto adresi de değişir)
     data-isletme-logo="<işletme>"   logonun ekleneceği kutu
   Görsel yoksa sayfanın kendi görünümü aynen kalır. Kapak ve logo bütün şubelerde aynıdır.
   Yalnız yönetimin onayladığı görsel gösterilir: durum "onaylandi" ise kayıttaki, değilse (bekliyor, reddedildi) önceki onaylı hâli (onayli).
   Yazılım aşamasında kayıt sunucudan gelir. */
(function (kok) {
  'use strict';
  var d = document, ANAHTAR = 'dadaIsletme:fit', URUN = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;
  function nesne(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : null; }
  function al(o, k) { return o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  function depo() { try { return nesne(JSON.parse(kok.localStorage.getItem(ANAHTAR) || '{}')); } catch (e) { return null; } }
  function gorsel(kayit, id, tur) {
    var g = nesne(al(nesne(al(kayit, id)), tur));
    if (g && g.durum !== 'onaylandi') g = nesne(al(g, 'onayli'));
    if (!g || typeof g.veri !== 'string' || !URUN.test(g.veri)) return null;
    return { url: g.veri, ad: typeof g.aciklama === 'string' ? g.aciklama.replace(/\s+/g, ' ').trim().slice(0, 200) : '' };
  }
  function hepsi(s, f) { Array.prototype.forEach.call(d.querySelectorAll(s), f); }
  function arka(url) { return 'url("' + url + '")'; }
  function etiket(el, ad) { if (ad) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', ad); } else { el.removeAttribute('role'); el.removeAttribute('aria-label'); } }
  /* ilk görünüm bir kez saklanır; görsel kaldırılınca ona dönülür */
  function ilk(el, ad, v) { var k = '_isl' + ad; if (el[k] === undefined) el[k] = v; return el[k]; }

  function kapakKur(el, kayit) {
    var k = gorsel(kayit, el.getAttribute('data-isletme-kapak'), 'kapak'), on = ilk(el, 'Arka', el.style.backgroundImage);
    if (!k && !el._islVar) return;
    el._islVar = !!k; el.style.backgroundImage = k ? arka(k.url) : on;
    if (!el.hasAttribute('data-isletme-sus')) etiket(el, k ? k.ad || el.getAttribute('data-isletme-ad') : '');
  }
  function fotoKur(el, kayit) {
    var k = gorsel(kayit, el.getAttribute('data-isletme-foto'), 'kapak'), on = ilk(el, 'Arka', el.style.backgroundImage), foto = ilk(el, 'Foto', el.getAttribute('data-foto'));
    if (!k && !el._islVar) return;
    el._islVar = !!k; el.style.backgroundImage = k ? arka(k.url) : on; el.setAttribute('data-foto', k ? k.url : foto);
    /* büyük alan ancak ilk fotoğraf seçiliyken değişir; ziyaretçi başka fotoğrafa bakıyorsa o kalır */
    var b = d.getElementById('sdKapak'); if (!b || !el.classList.contains('secili')) return;
    b.style.backgroundImage = arka(k ? k.url : foto);
  }
  function logoKur(el, kayit) {
    var l = gorsel(kayit, el.getAttribute('data-isletme-logo'), 'logo'), s = el.querySelector(':scope > .isl-logo');
    if (!l) { if (s) s.remove(); return; }
    if (!s) { s = d.createElement('span'); s.className = 'isl-logo'; el.appendChild(s); }
    s.style.backgroundImage = arka(l.url);
    /* kartta salonun adı hemen altta yazar; logo orada süstür */
    if (el.hasAttribute('data-isletme-ad')) etiket(s, l.ad || el.getAttribute('data-isletme-ad') + ' logosu'); else s.setAttribute('aria-hidden', 'true');
  }
  function kur() {
    var kayit = depo();
    hepsi('[data-isletme-kapak]', function (e) { kapakKur(e, kayit); });
    hepsi('[data-isletme-foto]', function (e) { fotoKur(e, kayit); });
    hepsi('[data-isletme-logo]', function (e) { logoKur(e, kayit); });
  }
  kur();
  kok.addEventListener('storage', function (e) { if (e.key === ANAHTAR || e.key === null) kur(); });
  kok.addEventListener('pageshow', function (e) { if (e.persisted) kur(); });
})(window);
