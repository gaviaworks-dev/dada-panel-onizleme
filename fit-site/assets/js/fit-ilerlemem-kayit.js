/* DADAFIT · İLERLEMEM, GERÇEK KAYITTAN (V3 · 110 · fit-ilerlemem.html · "Haftan, rekorların ve yılın")
   Kaynak: dm_fit.gecmis (bütün hareketler) ve dm_fit_seans_v1 (set set antrenman kayıtları, fit-antrenman.js).
   Kaydı olan kutu gerçek sayıyla dolar ve "Örnek veri" etiketi kalkar. Üyenin kendi kaydı varken kaynağı olmayan örnek kutu gösterilmez.
   Bitirilen her antrenman (hareket sayfası, antrenman ekranı, Programlarım) buraya kendiliğinden düşer. */
(function () {
  'use strict';
  var S = window.FIT_SHELL && window.FIT_SHELL.state, A = window.FIT_ANTRENMAN, r9 = document.getElementById('r9'), bolum = r9 && r9.closest('.brif-eki'); if (!S || !A || !bolum) return;
  bolum.id = 'kayit';
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function gunAd(d) { return new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }); }
  function gunNo(d) { d = new Date(d); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime() / 864e5); }
  function kutu(baslik, kap) { return [].filter.call((kap || bolum).querySelectorAll('.kutu'), function (k) { var h = k.querySelector('.kutu-bas h3'); return h && h.textContent.trim() === baslik; }); }
  function etiket(k, ornek) { var e = k.querySelector('.kutu-bas .ornek-veri'); if (e) e.hidden = !ornek; }
  function bosSatir(t, a, y) { return '<li class="satir">' + ik('circle-info') + '<div><b>' + t + '</b><span>' + a + '</span></div>' + (y ? '<span class="son"><a class="btn btn-ghost" href="' + y[0] + '">' + y[1] + '</a></span>' : '') + '</li>'; }
  var ilk = true;

  function ciz() {
    var s = S.read(), g = (s.gecmis || []).filter(function (x) { return x.tarihISO; }).sort(function (a, b) { return a.tarihISO < b.tarihISO ? 1 : -1; }), k = A.kayitlar(), bugun = gunNo(new Date());
    var kendi = g.filter(function (x) { return !x.ornek; }), ornek = g.length > 0 && !kendi.length && !k.length; if (!ornek) g = kendi;   /* üyenin kendi kaydı varsa örnekler sayılmaz */
    var hb = bugun - (new Date().getDay() + 6) % 7, hafta = g.filter(function (x) { return gunNo(x.tarihISO) >= hb; });
    if (ilk) { ilk = false; if (!g.length && !k.length) { var y = bolum.querySelector('[data-durum="yeni"]'); if (y) y.click(); } }

    /* seri: bugünden (bugün yoksa dünden) geriye kesintisiz gün */
    var gunler = {}; g.forEach(function (x) { gunler[gunNo(x.tarihISO)] = 1; }); var seri = 0, n = gunler[bugun] ? bugun : bugun - 1; while (gunler[n]) { seri++; n--; }
    var dk = hafta.reduce(function (t, x) { return t + (+x.dk || 0); }, 0), rekHafta = k.filter(function (x) { return gunNo(x.bitis) >= hb; }).reduce(function (t, x) { return t + A.rekorlar(x).length; }, 0);
    kutu('Bu haftanın özeti').forEach(function (x) { etiket(x, ornek); x.querySelector('.sayilar').innerHTML = [[hafta.length, 'Antrenman'], [dk + ' dk', 'Toplam süre'], [seri + ' gün', 'Seri'], [rekHafta, 'Rekor']].map(function (c) { return '<div class="sayi-karo"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>'; }).join(''); });

    if (!ornek) {
      var en = {}; k.slice().reverse().forEach(function (x) { x.hareketler.forEach(function (h) { var e = A.enIyi(h); if (!e) return; var o = en[h.slug]; if (!o || e.kg > o.e.kg || (e.kg === o.e.kg && e.v > o.e.v)) en[h.slug] = { h: h, e: e, t: x.bitis }; }); });
      var rl = Object.keys(en).map(function (a) { return en[a]; }).sort(function (a, b) { return a.t < b.t ? 1 : -1; }).slice(0, 5);
      kutu('Kişisel rekorlar').forEach(function (x) { etiket(x, false); x.querySelector('.satirlar').innerHTML = rl.map(function (r) { return '<li class="satir">' + ik('medal') + '<div><b>' + esc(r.h.ad) + '</b><span>' + esc(A.setMetni(r.h, r.e)) + ' · ' + gunAd(r.t) + '</span></div></li>'; }).join('') || bosSatir('Henüz set kaydın yok', 'Bir antrenmanı set set bitirdiğinde en iyi değerlerin burada listelenir.', ['antrenman-ekrani-v1.html', 'Antrenmana Başla']); });
      r9.removeAttribute('data-d'); r9.style.display = 'none';
      var t7 = [7, 30].map(function (n) { var t = {}; A.kaslar({ hareketler: k.filter(function (x) { return bugun - gunNo(x.bitis) < n; }).reduce(function (l, x) { return l.concat(x.hareketler); }, []) }).forEach(function (m) { t[m.kas] = m.set; }); return t; });
      kutu('Kas haritası').forEach(function (x) { etiket(x, false); ['g7', 'g30'].forEach(function (a, i) {
        var p = x.querySelector('[data-d="' + a + '"]'), m = p && p.querySelector('[data-kas-harita]'), d = Object.keys(t7[i]).map(function (q) { var v = t7[i][q], e = a === 'g7' ? 1 : 3; return q + ':' + (v >= 12 * e ? 3 : v >= 6 * e ? 2 : 1); }).join(','); if (!m || (m.getAttribute('data-kaslar') === d && m.getAttribute('data-kayit'))) return;
        var y = document.createElement('div'); y.className = 'kas-harita'; y.setAttribute('data-kas-harita', ''); y.setAttribute('data-model', m.getAttribute('data-model') || 'kadin'); y.setAttribute('data-kaslar', d); y.setAttribute('data-kayit', '1'); m.replaceWith(y);
        var nt = p.querySelector('.kas-bos'); if (!d && !nt) p.insertAdjacentHTML('beforeend', '<p class="kucuk kas-bos">Bu dönemde set kaydın yok. Bitirdiğin setlerin kasları burada boyanır.</p>'); else if (d && nt) nt.remove();
      }); });
      if (window.FIT_ORTAK && FIT_ORTAK.kasHarita) FIT_ORTAK.kasHarita();
      var test = []; try { test = (JSON.parse(localStorage.getItem('dm_fit_test_v1')) || {}).cozulen || []; } catch (e) {}
      kutu('Fit Test geçmişi').forEach(function (x) { etiket(x, false); var t = x.querySelector('.tablo-kap'); if (t) t.outerHTML = '<ul class="satirlar">' + bosSatir(test.length ? test.length + ' test çözdün' : 'Henüz test çözmedin', test.length ? 'Test yanıtların ve sonuçların saklanmaz; yalnız hangi testi çözdüğün sayılır.' : 'Çözdüğün Fit Testleri burada sayılır.', ['fit-testleri-v1.html', 'Fit Testleri']) + '</ul>'; });
      var ss = bolum.querySelector('.seri-sayac'); if (ss) { ss.querySelector('.ss-sayi').innerHTML = seri + '<small>gün seri</small>'; ss.querySelector('.ss-ayrim').innerHTML = '<li>Hareket · ' + seri + ' gün</li>'; var tl = ss.querySelector('.ss-telafi'); if (tl) tl.hidden = true; var sh = ss.querySelector('.seri-halka'); sh.setAttribute('aria-label', 'Hareket ' + seri + ' gün'); sh.querySelector('.sh-hareket').style.setProperty('--o', Math.min(100, Math.round(seri / 30 * 100))); var bs = sh.querySelector('.sh-beslenme'); if (bs) bs.style.setProperty('--o', 0); }
    }
    kutu('Antrenman geçmişi').forEach(function (x) {
      if (x.getAttribute('data-d') === 'sinir') return; etiket(x, ornek);
      x.querySelector('.satirlar').innerHTML = g.slice(0, 8).map(function (h) { var q = k.filter(function (z) { return z.bitis === h.tarihISO; })[0], alt = gunAd(h.tarihISO) + (h.dk ? ' · ' + h.dk + ' dk' : '') + (h.metrik && h.metrik.set ? ' · ' + h.metrik.set + ' set' : '') + (q && q.program ? ' · ' + q.program.ad : ''); return '<li class="satir">' + ik('dumbbell') + '<div><b>' + esc(h.ad) + '</b><span>' + esc(alt) + '</span></div>' + (q ? '<span class="son"><a class="btn btn-ghost" href="antrenman-ozeti-v1.html?kayit=' + q.id + '">Özet</a></span>' : '') + '</li>'; }).join('') || bosSatir('Henüz antrenman kaydın yok', 'Bitirdiğin ilk antrenman burada görünür.');
      if (!x.querySelector('.ilr-tumu')) x.insertAdjacentHTML('beforeend', '<div class="sira ust ilr-tumu"><a class="btn btn-ghost" href="fit-antrenmanlarim.html">' + ik('calendar-check') + ' Bütün antrenmanlarım</a></div>');   /* V3 · 116 */
    });
  }
  document.addEventListener('fit:state', ciz); window.addEventListener('storage', function (e) { if (!e.key || e.key.indexOf('dm_fit') === 0) ciz(); });
  ciz(); if (location.hash === '#kayit') setTimeout(function () { bolum.scrollIntoView({ block: 'start' }); }, 60);
})();
