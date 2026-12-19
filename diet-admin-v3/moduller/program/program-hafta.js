/* Beslenme programı · süre ve haftalar (madde 102). program düzenle, yeni program ve haftalık kurgu sayfalarında; panel-ek.js'ten sonra yüklenir.
   Hafta sayısı yalnız programın süresinden gelir (en çok 52). Süre kısalınca dolu hafta silinecekse önce sorulur; vazgeçilirse eski süre kalır.
   Kurguda kopyalanan hafta, açılana kadar tek bir anlık kopyayı paylaşır (_anlik): 52 haftalık programda sayfa ağırlaşmaz. */
(function () {
  'use strict';
  var EN_COK = 52, D = document, sure = D.querySelector('[data-form] [data-alan-id="hafta"]'), W = D.getElementById('blHafta'); if (!sure) return;
  function $(s, k) { return (k || D).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function bildir(m, g, t) { if (window.kbBildir) window.kbBildir(m, g, t); }
  function ik(a) { return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  var Q = new URLSearchParams(location.search), ESKI = 0, SOR = false, UYG = null;

  /* alan değişince ya da kaydetmeden hemen önce: 1 ile 52 arası tam sayı; true dönerse onay penceresi açıldı */
  function denetle() {
    if (!sure.value.trim()) return false; var v = parseInt(sure.value, 10), n = Math.max(1, Math.min(EN_COK, v || 1));
    if (v > EN_COK) bildir('Program en çok ' + EN_COK + ' hafta olabilir', null, 'uyari');
    if (sure.value !== String(n)) sure.value = n; return UYG(n);
  }
  function sor(n, metin, is) { sure.value = ESKI; window.kbOnay({ tehlike: true, ikon: 'fa-calendar-xmark', baslik: 'Süre ' + n + ' haftaya insin mi?', metin: metin, evet: 'Süreyi Kısalt', evetIs: is }); return true; }
  sure.addEventListener('change', function () { SOR = denetle(); if (SOR) setTimeout(function () { SOR = false; }, 400); });
  window.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('[data-kaydet]')) return; if (SOR || (sure.value !== String(ESKI || '') && denetle())) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  /* ---------- program formu ---------- */
  if (!W) {
    var gun = $('[data-form] [data-alan-id="gun"]'), toplam = $('[data-ph-toplam]'), bag = $('a[href^="programlar-n-kurgu.html"]');
    var R = window.KB_KAYITLAR, id = Q.get('id'), kayit = R && R.r && id && Object.prototype.hasOwnProperty.call(R.r, id) ? R.r[id] : null, m = /(\d+)\s*hafta/.exec(kayit && kayit.k && kayit.k.Kurgu || '');
    var kurgu = bag ? m ? +m[1] : +sure.getAttribute('data-kurgu-hafta') || 0 : 0; /* kurguda yazılı hafta */
    if (m && !Q.get('yeni')) { sure.value = m[1]; sure.setAttribute('value', m[1]); }
    var yaz = function () { var h = parseInt(sure.value, 10), g = parseInt(gun && gun.value, 10); if (toplam) toplam.value = h > 0 && g > 0 ? Math.min(h, EN_COK) * Math.min(g, 7) + ' gün' : ''; if (bag && ESKI) bag.setAttribute('href', 'programlar-n-kurgu.html' + (ESKI !== kurgu ? '?hafta=' + ESKI : '')); };
    UYG = function (n) {
      if (kurgu && n < Math.min(kurgu, ESKI || 0)) { var k = Math.min(kurgu, ESKI); return sor(n, (k - n > 1 ? 'Kurgudaki ' + (n + 1) + '–' + k + '. haftalar' : 'Kurgudaki ' + k + '. hafta') + ' silinir.', function () { sure.value = n; ESKI = n; yaz(); sure.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); bildir('Süre ' + n + ' haftaya indi'); }); }
      ESKI = n; yaz(); return false;
    };
    [sure, gun].forEach(function (x) { if (x) x.addEventListener('input', yaz); });
    ESKI = Q.get('yeni') ? 0 : parseInt(sure.value, 10) || 0; yaz(); return;
  }

  /* ---------- haftalık kurgu ---------- */
  var L = $(':scope > .kbl-liste', W), F = W.closest('[data-form]') || D, SAY = 0;
  function haftalar() { return $$(':scope > .kb-blok', L); }
  function K(h) { return $('[data-bloklar]', h); }
  function gunListe(h) { return $(':scope > .kbl-liste', K(h)); }
  function gunSay(h) { return h._anlik ? h._anlik.length : gunListe(h).children.length; }
  function dil() { return F.getAttribute('data-dil-akt') || 'tr'; }
  function haber() { W.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); W.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }

  /* haftanın anlık kopyası: yazılan değerler ve çeviriler öznitelikte durur, uzun besin listeleri açılınca yeniden dolar */
  function anlik(h) {
    if (h._anlik) return h._anlik; var d = dil();
    return Array.prototype.map.call(gunListe(h).children, function (g) {
      var c = g.cloneNode(true), a = $$('input,textarea', g), b = $$('input,textarea', c), x = $$('[data-dil-bagli]', g), y = $$('[data-dil-bagli]', c);
      a.forEach(function (e, i) { if (e.tagName === 'TEXTAREA') b[i].textContent = e.value; else if (/checkbox|radio/.test(e.type)) b[i].toggleAttribute('checked', e.checked); else b[i].setAttribute('value', e.value); });
      x.forEach(function (e, i) { var v = {}; try { v = JSON.parse(e.getAttribute('data-ceviri') || '{}'); } catch (z) {} v = Object.assign(v, e._cv || {}); if ('value' in e) v[d] = e.value; y[i].setAttribute('data-ceviri', JSON.stringify(v)); });
      $$('.kb-secim-ara,.kb-secim-bos', c).forEach(function (e) { e.remove(); }); $$('.kb-secim-liste[data-liste-kaynak]', c).forEach(function (e) { e.textContent = ''; });
      $$('[data-kuruldu]', c).forEach(function (e) { e.removeAttribute('data-kuruldu'); }); $$('.open,.is-acik', c).forEach(function (e) { e.classList.remove('open', 'is-acik'); });
      c.classList.add('is-kapali'); return c;
    });
  }
  function kimlik(B) { var y = {}, n = ++SAY; $$('[id]', B).forEach(function (e) { y[e.id] = e.id + '-h' + n; e.id = y[e.id]; }); $$('[for],[data-acilir],[aria-controls],[aria-labelledby]', B).forEach(function (e) { ['for', 'data-acilir', 'aria-controls', 'aria-labelledby'].forEach(function (a) { var v = e.getAttribute(a); if (v && y[v]) e.setAttribute(a, y[v]); }); }); }
  function kur(h) { /* kopyalanan hafta ilk açılışta gerçek satırlara döner */
    if (!h._anlik) return; var S = h._anlik, T = gunListe(h), d = dil(), onceki = window.kbDolduruluyor; h._anlik = null; T.textContent = '';
    S.forEach(function (g) { var c = g.cloneNode(true); kimlik(c); $$('[data-dil-bagli][data-ceviri]', c).forEach(function (e) { var v = JSON.parse(e.getAttribute('data-ceviri') || '{}')[d] || ''; if (e.tagName === 'TEXTAREA') e.value = v; else if (e.tagName === 'INPUT') e.value = v; }); T.appendChild(c); });
    window.kbDolduruluyor = true; if (window.kbSecimKur) window.kbSecimKur(T); if (window.kbKur) window.kbKur(T); T.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); window.kbDolduruluyor = onceki;
  }
  function kapat(h) { if (!h.classList.contains('is-kapali')) $(':scope > .kbl-bas [data-blok-katla]', h).click(); }
  function sakla() { var B = haftalar().map(function (h) { return [h, h._anlik, h._anlik ? [] : Array.prototype.slice.call(gunListe(h).children)]; }); return function () { haftalar().forEach(function (h) { h.remove(); }); B.forEach(function (x) { L.appendChild(x[0]); x[0]._anlik = x[1]; var T = gunListe(x[0]); T.textContent = ''; x[2].forEach(function (g) { T.appendChild(g); }); }); haber(); }; }
  function yazHafta(k, T, mesaj) { var B = haftalar(), geri = sakla(), S = anlik(B[k - 1]); T.forEach(function (t) { var h = B[t - 1]; gunListe(h).textContent = ''; h._anlik = S; kapat(h); }); haber(); bildir(mesaj, geri); }

  function yenile() { /* panel-ek.js hafta adlarını yazdıktan sonra */
    var B = haftalar(), n = B.length; ESKI = n; if (D.activeElement !== sure) sure.value = n || '';
    B.forEach(function (h, i) {
      var G = $(':scope > .kbl-govde', h), a = $(':scope > .dd-hafta-is', G), s = gunSay(h); if (h._anlik) $('.dd-hafta-ek', h).textContent = s + ' gün';
      if (!a) { a = D.createElement('div'); a.className = 'dd-hafta-is'; a.innerHTML = '<button type="button" class="btn btn-ghost btn-sm" data-ph-kopya>' + ik('fa-copy') + 'Haftayı Kopyala</button><button type="button" class="btn btn-ghost btn-sm" data-ph-yay>' + ik('fa-arrow-right') + 'Sonraki Haftalara Uygula</button>'; G.appendChild(a); }
      a.hidden = n < 2; $('[data-ph-yay]', a).hidden = i === n - 1;
    });
  }
  function ekle(say) { var s = $(':scope > template[data-blok-sablon]', W).content.firstElementChild; s.classList.add('is-kapali'); while (say-- > 0) W.kbEkle(); s.classList.remove('is-kapali'); }
  UYG = function (n) {
    var B = haftalar(), v = B.length; if (n > v) { ekle(n - v); ESKI = n; return false; }
    var dis = B.slice(n), dolu = dis.filter(gunSay), t = dolu.reduce(function (a, h) { return a + gunSay(h); }, 0);
    function kisalt() { var geri = sakla(); dis.forEach(function (h) { h.remove(); }); sure.value = n; haber(); if (t) bildir('Süre ' + n + ' haftaya indi, ' + t + ' gün silindi', geri); }
    if (!dolu.length) { if (dis.length) kisalt(); ESKI = n; return false; }
    ESKI = v; return sor(n, dolu.map(function (h) { return B.indexOf(h) + 1; }).slice(0, 4).join(', ') + '. hafta' + (dolu.length > 4 ? ' ve sonrası' : '') + ' dolu; ' + t + ' gün silinir.', kisalt);
  };

  /* ---------- haftayı kopyala penceresi ---------- */
  var kaynak = 1;
  function pencere() { return $('.kb-pencere.open,.kb-cekmece.open'); }
  function kopyaAc(k) {
    var t = D.getElementById('phKopya'), h = ''; kaynak = k; if (!t) { t = D.createElement('template'); t.id = 'phKopya'; D.body.appendChild(t); }
    haftalar().forEach(function (x, i) { if (i + 1 !== k) { var s = gunSay(x); h += '<label class="kb-secenek"><input type="checkbox" name="phHedef" value="' + (i + 1) + '"' + (s ? ' data-dolu' : '') + '><span>Hafta ' + (i + 1) + ' · ' + (s ? s + ' gün' : 'Boş') + '</span></label>'; } });
    t.setAttribute('data-baslik', 'Hafta ' + k + ' kopyalansın'); t.setAttribute('data-alt', 'Günler, öğünler ve kalemler kopyalanır');
    t.innerHTML = '<div class="frow"><span class="flabel">Hangi haftalara</span><div class="chips" role="group" aria-label="Hızlı seçim"><button type="button" class="chip" data-ph-hizli="sonraki">Sonraki hafta</button><button type="button" class="chip" data-ph-hizli="bos">Boş haftalar</button><button type="button" class="chip" data-ph-hizli="tumu">Tüm haftalar</button></div><div class="kb-secenek-grup is-kutu" role="group" aria-label="Hangi haftalara">' + h + '</div><span class="fhint">Seçilen haftadaki günlerin yerine bunlar geçer.</span></div>'
      + '<div class="kb-kap-alt-cubuk"><button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-ph-kopyala>' + ik('fa-copy') + '<span>Kopyala</span></button></div>';
    window.kbAc('phKopya');
  }
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return; var b = t.closest('[data-ph-kopya],[data-ph-yay]'), P = pencere();
    if (b) {
      var B = haftalar(), k = B.indexOf(b.closest('.dd-hafta')) + 1, T = []; if (!gunSay(B[k - 1])) { bildir('Hafta ' + k + ' boş, kopyalanacak gün yok', null, 'uyari'); return; }
      if (b.hasAttribute('data-ph-kopya')) { kopyaAc(k); return; }
      for (var i = k + 1; i <= B.length; i++) T.push(i); var dolu = T.reduce(function (a, x) { return a + gunSay(B[x - 1]); }, 0), yap = function () { yazHafta(k, T, 'Hafta ' + k + ' sonraki ' + T.length + ' haftaya uygulandı'); };
      if (dolu) window.kbOnay({ ikon: 'fa-arrow-right', baslik: 'Sonraki haftalar değişsin mi?', metin: 'Sonraki haftalardaki ' + dolu + ' gün silinir, yerine Hafta ' + k + ' geçer.', evet: 'Uygula', evetIs: yap }); else yap(); return;
    }
    if (!P) return; var z = t.closest('[data-ph-hizli]'), kutu = $$('input[name="phHedef"]', P);
    if (z) { var d = z.getAttribute('data-ph-hizli'); kutu.forEach(function (x) { x.checked = d === 'tumu' || (d === 'bos' ? !x.hasAttribute('data-dolu') : +x.value === kaynak + 1); x.dispatchEvent(new Event('change', { bubbles: true })); }); return; }
    if (t.closest('[data-ph-kopyala]')) { var H = kutu.filter(function (x) { return x.checked; }).map(function (x) { return +x.value; }); if (!H.length) { bildir('Hafta seçilmedi', null, 'uyari'); return; } window.kbKapat(); yazHafta(kaynak, H, 'Hafta ' + kaynak + ', ' + (H.length > 1 ? H.length + ' haftaya' : H[0] + '. haftaya') + ' kopyalandı'); }
  });
  D.addEventListener('change', function (e) { if (!e.target.matches || !e.target.matches('input[name="phHedef"]')) return; var P = pencere(), n = P ? $$('input[name="phHedef"]:checked', P).length : 0, o = P && $('[data-ph-kopyala] span', P); if (o) o.textContent = n ? n + ' haftaya kopyala' : 'Kopyala'; });
  /* kopya hafta açılmadan ya da içine gün eklenmeden / kopyalanmadan önce satırları kurulur */
  window.addEventListener('click', function (e) {
    if (!e.target.closest) return; var h = e.target.closest('.dd-hafta'); if (h && h._anlik && !e.target.closest('[data-blok-sil],.dd-hafta-is')) kur(h);
    var g = e.target.closest('[data-dd-gun-kopyala]'), s = g && $('[data-dd-hafta-sec]', g.parentNode), x = s && haftalar()[(parseInt(String(s.getAttribute('data-deger')).replace(/\D/g, ''), 10) || 1) - 1]; if (x) kur(x);
  }, true);
  D.addEventListener('kb-blok', function () { setTimeout(yenile, 0); });
  ESKI = haftalar().length; setTimeout(function () { yenile(); var q = parseInt(Q.get('hafta'), 10); if (q > 0 && q !== ESKI) { q = Math.min(q, EN_COK); if (q > ESKI) ekle(q - ESKI); else { haftalar().slice(q).forEach(function (h) { h.remove(); }); haber(); } } }, 80);
})();
