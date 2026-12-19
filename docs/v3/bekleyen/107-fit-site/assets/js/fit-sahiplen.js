/* DadaFit · salon sahiplenme talebi ve salon başvurusu kayıtları, salon sayfasındaki "Bu işletme senin mi?" kartı (madde 107).
   ÖNİZLEME: kayıt yalnız bu tarayıcıda durur, sunucuya hiçbir şey gitmez. Sözleşme: docs/v3/sahiplenme-sozlesme.md
     localStorage "dadaSahiplen:fit" → { "<kayıt no>": kayıt }   site yazar, yönetim paneli karar ekler
     localStorage "dadaSalon:fit"    → { "<salon>": { dogrulama: "YYYY-AA-GG" } }   yönetim paneli › Salon formu yazar
   İşaretler:
     a[data-sahip-kart="<salon>"]        kart; bu salon için talep varsa onun durumunu gösterir
     [data-salon-dogrulama="<salon>"]    "Bilgiler yakın zamanda doğrulandı" satırı (Gourmet kuralı: 90 günden yeniyse yazı çıkar, tarih yoksa satır hiç çıkmaz)
     [data-sahip-durum]                  gönderilen talep ve başvuruların durumu
   Yazılım aşamasında kayıt sunucudan gelir, belge özel depoda durur. */
(function (kok) {
  'use strict';
  var d = document, DEPO = 'dadaSahiplen:fit', SALON = 'dadaSalon:fit', PANEL = '../fit-isletme-v3/hesap/giris.html', EN_BUYUK = 10 * 1024 * 1024;
  var AYK = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  function nesne(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function oku(a) { try { var v = JSON.parse(kok.localStorage.getItem(a) || '{}'); return nesne(v) ? v : {}; } catch (e) { return {}; } }
  function es(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function gun(z) { var t = new Date(z); return isNaN(t) ? '' : t.getDate() + ' ' + AYK[t.getMonth()] + ' ' + t.getFullYear(); }
  function gunSaat(z) { var t = new Date(z); return isNaN(t) ? '' : gun(z) + ' ' + iki(t.getHours()) + '.' + iki(t.getMinutes()); }

  /* ---- kayıt ---- */
  function liste() { var D = oku(DEPO); return Object.keys(D).map(function (k) { return D[k]; }).filter(function (k) { return nesne(k) && k.id && nesne(k.salon); }).sort(function (a, b) { return String(b.zaman).localeCompare(String(a.zaman)); }); }
  /* tarayıcının yeri dolarsa belgenin kendisi bırakılır, adı kalır; kayıt yine gider */
  function yaz(k) {
    var D = oku(DEPO); D[k.id] = k;
    try { kok.localStorage.setItem(DEPO, JSON.stringify(D)); return true; } catch (e) {}
    (k.belgeler || []).forEach(function (b) { b.veri = null; });
    try { kok.localStorage.setItem(DEPO, JSON.stringify(D)); return true; } catch (e) { return false; }
  }
  function acikMi(k) { return k.durum !== 'reddedildi' && k.durum !== 'devredildi' && k.durum !== 'onaylandi'; }
  function ekle(k) {
    var ms = Date.now(); k.zaman = new Date(ms).toISOString(); k.durum = 'yeni'; k.karar = null;
    k.no = (k.tur === 'basvuru' ? 'SB-' : 'ST-') + String(ms).slice(-6); k.id = (k.tur === 'basvuru' ? 'basvuru-' : 'sahip-' + k.salon.kimlik + '-') + ms;
    return yaz(k) ? k : null;
  }
  function belgeEkle(id, belgeler) {
    var k = oku(DEPO)[id]; if (!nesne(k) || !acikMi(k)) return false;
    k.belgeler = (k.belgeler || []).concat(belgeler); k.durum = 'belge-inceleniyor'; k.karar = null; k.ekBelge = new Date().toISOString(); return yaz(k);
  }

  /* ---- dosya: görsel küçültülür, küçük PDF olduğu gibi, büyük PDF'in yalnız adı saklanır ---- */
  function dosyaHata(f) { return !/\.(pdf|jpe?g|png)$/i.test(f.name) && !/^(application\/pdf|image\/(jpeg|png))$/.test(f.type) ? 'PDF, JPG ya da PNG seç.' : f.size > EN_BUYUK ? 'Dosya en fazla 10 MB olabilir.' : ''; }
  function boyut(n) { return n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function dosyaOku(f, ad, tur, tamam) {
    var b = { ad: ad, tur: tur, dosya: f.name.slice(0, 120), boyut: boyut(f.size), zaman: new Date().toISOString(), veri: null };
    function bitti() { tamam(b); }
    if (/^image\/(jpeg|png)$/.test(f.type)) {
      var u = URL.createObjectURL(f), g = new Image();
      g.onload = function () {
        [[1400, .78], [1000, .7], [700, .6]].some(function (x) {
          var o = Math.min(1, x[0] / Math.max(g.naturalWidth, g.naturalHeight)), c = d.createElement('canvas'); c.width = Math.max(1, Math.round(g.naturalWidth * o)); c.height = Math.max(1, Math.round(g.naturalHeight * o));
          var r = c.getContext('2d'); r.fillStyle = '#fff'; r.fillRect(0, 0, c.width, c.height); r.drawImage(g, 0, 0, c.width, c.height);
          var v = c.toDataURL('image/jpeg', x[1]); if (v.length < 360000) { b.veri = v; return true; } return false;
        });
        URL.revokeObjectURL(u); bitti();
      };
      g.onerror = function () { URL.revokeObjectURL(u); bitti(); }; g.src = u; return;
    }
    if (f.size > 300 * 1024) { bitti(); return; }
    var o = new FileReader(); o.onload = function () { var v = String(o.result); if (/^data:application\/pdf;base64,/.test(v)) b.veri = v; bitti(); }; o.onerror = bitti; o.readAsDataURL(f);
  }
  function dosyalariOku(L, tamam) { var S = [], i = 0; (function sonraki() { if (i >= L.length) { tamam(S); return; } var x = L[i++]; dosyaOku(x[0], x[1], x[2], function (b) { S.push(b); sonraki(); }); })(); }

  /* ---- salon sayfasındaki kart ---- */
  function kartKur() {
    var L = liste();
    [].forEach.call(d.querySelectorAll('[data-sahip-kart]'), function (a) {
      var s = a.getAttribute('data-sahip-kart'), T = L.filter(function (x) { return x.tur === 'sahiplenme' && x.salon.kimlik === s; }), k = T.filter(function (x) { return x.durum === 'devredildi'; })[0] || T.filter(acikMi)[0] || T[0], i = a.querySelector('.sd-ik i'), b = a.querySelector('b'), y = a.querySelector(':scope > div > span');
      if (!a._ilk) a._ilk = [i.className, b.textContent, y.textContent, a.getAttribute('href')];
      var v = a._ilk.slice(), git = 'isletme-ekle-v1.html?durum=gonderildi';
      if (k && k.durum === 'devredildi') v = ['fa-solid fa-circle-check', 'Bu salon artık senin', 'Salon paneline gir, bilgilerini güncelle', PANEL];
      else if (k && k.durum === 'reddedildi') v = ['fa-solid fa-circle-info', 'Sahiplenme talebin onaylanmadı', 'Gerekçeyi gör, istersen yeniden gönder', git];
      else if (k && k.karar && k.karar.sonuc === 'ek-belge') v = ['fa-solid fa-file-circle-exclamation', 'Senden belge bekleniyor', 'Talep no ' + k.no, git];
      else if (k) v = ['fa-solid fa-hourglass-half', 'Sahiplenme talebin inceleniyor', 'Talep no ' + k.no, git];
      i.className = v[0]; b.textContent = v[1]; y.textContent = v[2]; a.setAttribute('href', v[3]); a.setAttribute('data-sahiplik', k ? k.durum : 'sahipsiz');
    });
  }
  function dogrulamaKur() {
    var S = oku(SALON);
    [].forEach.call(d.querySelectorAll('[data-salon-dogrulama]'), function (e) {
      var s = S[e.getAttribute('data-salon-dogrulama')], t = e.querySelector('time'), z = nesne(s) && typeof s.dogrulama === 'string' ? s.dogrulama : t.getAttribute('data-ilk') || t.getAttribute('datetime');
      if (!t.hasAttribute('data-ilk')) t.setAttribute('data-ilk', t.getAttribute('datetime'));
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(z), g = m && new Date(+m[1], m[2] - 1, +m[3]); e.hidden = !g; if (!g) return;
      t.setAttribute('datetime', z); t.textContent = gun(g); e.querySelector('b').hidden = Date.now() - g > 90 * 864e5;
    });
  }

  /* ---- gönderilenlerin durumu ---- */
  function durum(k) {
    if (k.durum === 'devredildi' || k.durum === 'onaylandi') return ['ok', 'Onaylandı', 2];
    if (k.durum === 'reddedildi') return ['off', 'Onaylanmadı', 1];
    if (k.karar && k.karar.sonuc === 'ek-belge') return ['warm', 'Belge bekleniyor', 1];
    return ['wait', 'İnceleniyor', 1];
  }
  function durumKart(k) {
    var s = k.tur === 'sahiplenme', u = durum(k), on = u[0] === 'ok', red = u[0] === 'off', ek = u[0] === 'warm', g = k.karar && k.karar.gerekce;
    var adim = [['Talep gönderildi', gunSaat(k.zaman)], ['Ekip incelemesi', on || red ? gunSaat(k.karar && k.karar.zaman) : ek ? 'Belge bekleniyor' : 'Ekibimiz bilgilerini ve belgeni inceliyor'], ['Salon paneli', on ? 'Açıldı' : red ? 'Açılmadı' : 'Onaydan sonra açılır']];
    if (!s) adim[0][0] = 'Başvuru gönderildi';
    var yazi = on ? (s ? 'Talebin onaylandı. Salonunu artık kendi panelinden yönetebilirsin.' : 'Başvurun onaylandı. Salon panelin açıldı.') : red ? (s ? 'Sahiplenme talebin onaylanmadı.' : 'Başvurun onaylanmadı.') : ek ? 'Talebini sonuçlandırmamız için senden belge bekliyoruz.' : 'Dada ekibi inceliyor. Sonuç e-postayla da bildirilir.';
    return '<div class="kutu sh-kart" data-sahip-kayit="' + es(k.id) + '" data-sonuc="' + es(k.durum) + '"><div class="kutu-bas"><h3>' + ik(s ? 'store' : 'building') + ' ' + es(k.salon.ad) + '</h3><span class="pstat ' + u[0] + '">' + u[1] + '</span></div>'
      + '<p class="sh-kunye">' + [s ? 'Sahiplenme talebi' : 'Salon başvurusu', k.salon.yer, 'No ' + k.no].filter(Boolean).map(es).join(' · ') + '</p><p>' + yazi + '</p>'
      + (g ? '<div class="sh-mesaj"><b>' + (ek ? 'İstenen belge' : red ? 'Gerekçe' : 'Mesaj') + '</b><p>' + es(g) + '</p></div>' : '')
      + '<ol class="sh-adim">' + adim.map(function (a, n) { return '<li class="' + (n < u[2] || on ? 'tamam' : '') + (n === 1 && red ? ' ret' : '') + '"><b>' + a[0] + '</b><span>' + es(a[1]) + '</span></li>'; }).join('') + '</ol>'
      + (ek ? '<div class="fk-field"><div data-sahip-ek><input type="file" accept="application/pdf,image/jpeg,image/png" hidden aria-label="İstenen belge"><button class="btn btn-ghost" type="button" data-sahip-sec>' + ik('upload') + ' Belge Seç</button><span class="ie-dosya-ad" aria-live="polite"></span></div><p class="fk-hata" role="alert">' + ik('circle-exclamation') + '<span></span></p></div><div class="sira ust"><button class="btn btn-fit" type="button" data-sahip-yolla>' + ik('paper-plane') + ' Belgeyi Gönder</button></div>' : '')
      + (on ? '<div class="sira ust"><a class="btn btn-fit" href="' + PANEL + '" data-sahip-panel>' + ik('right-to-bracket') + ' Salon Paneline Gir</a></div>' : '')
      + (red ? '<div class="sira ust"><a class="btn btn-fit" href="isletme-ekle-v1.html' + (s ? '?durum=sahiplen&amp;salon=' + encodeURIComponent(k.salon.kimlik) : '') + '">' + ik('rotate-right') + ' Yeniden Gönder</a></div>' : '') + '</div>';
  }
  function durumKur() {
    var K = d.querySelector('[data-sahip-durum]'); if (!K) return;
    if (K.querySelector('input[type="file"]') && [].some.call(K.querySelectorAll('input[type="file"]'), function (i) { return i.files.length; })) return; /* belge seçilmişken liste yenilenmez */
    var L = liste(), bos = d.querySelector('[data-sahip-bos]'); K.innerHTML = L.map(durumKart).join(''); if (bos) bos.hidden = !!L.length;
  }
  d.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('[data-sahip-sec]'), y = e.target.closest && e.target.closest('[data-sahip-yolla]');
    if (s) { s.parentNode.querySelector('input').click(); return; }
    if (!y) return;
    var k = y.closest('[data-sahip-kayit]'), f = k.querySelector('input[type="file"]').files[0], h = k.querySelector('.fk-hata'), m = !f ? 'Önce belgeyi seç.' : dosyaHata(f);
    h.classList.toggle('show', !!m); h.querySelector('span').textContent = m; if (m) return;
    y.disabled = true;
    dosyaOku(f, 'Ek belge', 'ek', function (b) { var o = belgeEkle(k.getAttribute('data-sahip-kayit'), [b]); k.querySelector('input[type="file"]').value = ''; if (o) durumKur(); else { y.disabled = false; h.classList.add('show'); h.querySelector('span').textContent = 'Belge kaydedilemedi. Sayfayı yenileyip yeniden dene.'; } });
  });
  d.addEventListener('change', function (e) { var k = e.target.closest && e.target.closest('[data-sahip-ek]'); if (!k) return; var f = e.target.files[0], m = f ? dosyaHata(f) : '', h = k.parentNode.querySelector('.fk-hata'); k.querySelector('.ie-dosya-ad').textContent = f ? f.name : ''; h.classList.toggle('show', !!m); h.querySelector('span').textContent = m; });

  function kur() { kartKur(); dogrulamaKur(); durumKur(); }
  kok.FIT_SAHIPLEN = { liste: liste, acikMi: acikMi, ekle: ekle, dosyalariOku: dosyalariOku, dosyaHata: dosyaHata, kur: kur };
  kur();
  kok.addEventListener('storage', function (e) { if (e.key === null || e.key === DEPO || e.key === SALON) kur(); });
  kok.addEventListener('pageshow', function (e) { if (e.persisted) kur(); });
})(window);
