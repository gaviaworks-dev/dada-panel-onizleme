/* DADAFIT · PROGRAMLARIM, GERÇEK KAYITTAN (V3 · 110 · fit-programlarim.html)
   Sayfanın hazır kartlarını üyenin kaydıyla doldurur: dm_fit (program, arşiv), fit-gunum.js (günler, bugüne eklenenler), FIT_PLAN (kendi planı).
   Örnek kayıt (program.ornek) açıkken yalnız kaydı olan yerler dolar; kaydı tutulmayan kartlar "Örnek veri" etiketiyle kalır.
   Tasarım sayfanın kendi bileşenleridir; kart silinmez, kaydı yoksa boş hâli görünür. */
(function () {
  'use strict';
  var S = window.FIT_SHELL && window.FIT_SHELL.state, G = window.FIT_GUNUM, PLAN = window.FIT_PLAN, A = window.FIT_ANTRENMAN, T = window.FIT_TAKVIM;
  var aktif = document.getElementById('programlarim-pane-prg-aktif'); if (!S || !G || !aktif) return;
  var HAFTA = null, ACIK = {}, SUZ = 'tumu', SAYFA = 1, BOY = 10, KUTU = null;
  function el(i) { return document.getElementById(i); }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a, b) { return '<i class="fa-' + (b || 'solid') + ' fa-' + a + '" aria-hidden="true"></i>'; }
  function tarih(x) { var d = x ? new Date(String(x).length === 10 ? x + 'T12:00:00' : x) : null; return d && !isNaN(d) ? d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; }
  function katalog(slug) { return window.FIT_PROGRAMLAR ? window.FIT_PROGRAMLAR.bul(slug) : null; }
  function yuzde(a, b) { return b ? Math.min(100, Math.round(a / b * 100)) : 0; }
  function ornekMi(k) { var s = S.read(); return !!(k && (k.ornek || (s.ornekBas && k.slug === s.ornekSlug && k.baslangic === s.ornekBas))); }
  var ORNEK = ' <span class="ornek-veri">' + ik('flask') + ' Örnek veri</span>';
  function recete(h) { return [h.set ? h.set + ' set' : '', h.deger ? String(h.deger) + (/[a-z]/i.test(String(h.deger)) ? '' : ' tekrar') : '', h.kas || ''].filter(Boolean); }
  function sayfasiVar(h) { return h.ek || h.bugunEk || !h.baglantisiz; }

  /* ---------- aktif program kartı ---------- */
  var kart = aktif.querySelector('.fp-card.ozet-karti'), ana = el('ppDurakla').parentElement.querySelector('a'), kartBas = kart.querySelector('.ozet-bas h3'), kartRozet = kart.querySelector('.ozet-bas .rozet');
  var kartAd = kart.querySelector('b'), kartAlt = kart.querySelector('p'), kartOlcer = kart.querySelector('.olcer'), kartKunye = kart.querySelector('.ozet-kunye');
  function programKarti(o) {
    var var_ = !!o, p = o && o.program, d = p && p.durum;
    kartOlcer.hidden = kartKunye.hidden = !var_; el('ppDurakla').hidden = d !== 'devam'; el('ppDevam').hidden = d !== 'duraklatildi'; el('ppBirak').hidden = !(d === 'devam' || d === 'duraklatildi'); if (el('ppBirak').hidden) el('ppBirakOnay').hidden = true;
    kartRozet.hidden = !var_;
    if (!var_) {
      kartAd.textContent = 'Devam eden programın yok'; kartAlt.textContent = 'Bir programa başladığında ilerlemen, sıradaki günün ve kalan antrenmanların burada görünür.';
      ana.href = 'program-liste-v1.html'; ana.innerHTML = ik('compass') + ' Program seç'; return;
    }
    var P = o.katalog, kalan = Math.max(0, p.toplam - p.biten);
    kartRozet.className = 'rozet ' + (d === 'duraklatildi' ? 'bekleme' : 'olumlu'); kartRozet.innerHTML = ik(d === 'duraklatildi' ? 'circle-pause' : d === 'tamamlandi' ? 'circle-check' : 'circle') + ' ' + S.etiket(d);
    kartAd.innerHTML = esc(p.ad) + (ornekMi(p) ? ORNEK : '');
    kartAlt.textContent = P ? [P.lead, 'Haftada ' + (P.gunHafta || (P.gunler || []).length) + ' gün', P.seans ? 'seans ' + P.seans + ' dakika' : '', P.hazirlayan && P.hazirlayan[0] ? 'hazırlayan ' + P.hazirlayan[0] : ''].filter(Boolean).join(' · ') : 'Haftada ' + ((p.gunler || []).length || 3) + ' gün';
    kartOlcer.firstElementChild.style.width = o.yuzde + '%';
    kartOlcer.setAttribute('role', 'img'); kartOlcer.setAttribute('aria-label', 'Tamamlanma yüzde ' + o.yuzde);
    kartKunye.innerHTML = '<span><b>%' + o.yuzde + '</b> tamamlandı</span>' + (o.sira ? '<span>Sırada <b>' + o.sira.hafta + '. hafta</b>, ' + esc(o.sira.gunAd) + '</span>' : '') + '<span><b>' + p.biten + '</b> antrenman bitti</span><span><b>' + kalan + '</b> antrenman kaldı</span>' + (p.kacan ? '<span>Ötelenen gün: <b>' + p.kacan + '</b></span>' : '') + (o.atlanan.length ? '<span>Atlanan gün: <b>' + o.atlanan.length + '</b></span>' : '');
    if (d === 'tamamlandi') { ana.href = 'program-liste-v1.html'; ana.innerHTML = ik('compass') + ' Yeni program seç'; }
    else { ana.href = o.sira ? G.ekranAdresi(p.slug, o.sira) : 'program-detay-v1.html?slug=' + encodeURIComponent(p.slug); ana.innerHTML = ik('play') + ' Bugünkü antrenmanı aç'; }
    ana.hidden = d === 'duraklatildi';
  }

  /* ---------- sıradaki antrenman: program günü + bugüne eklenenler ---------- */
  var gunKart = el('fpxGunKart'), gunListe = el('fpxHareketler'), gunBolum = gunKart.closest('.bolum, section') || gunKart;
  gunBolum.id = gunBolum.id || 'bugun';
  function bugunkuler(o) {
    var l = [], suren = o && o.sira && o.program.durum === 'devam', pl = !suren && PLAN && PLAN.aktif(), oz = pl && PLAN.ozet(pl.id), g = oz && !oz.bitti && (pl.gunler || []).filter(function (x) { return x.no === oz.aktifGun; })[0];
    if (suren) o.sira.hareketler.forEach(function (h) { l.push({ h: h, bitti: o.kismi.indexOf(h.slug) > -1, tur: 'program', anahtar: h.slug, etiket: h.ek ? 'Sonradan eklendi' : '' }); });
    else if (g) (g.hareketler || []).forEach(function (h, i) { var q = PLAN.isaret(pl.id, g.no, i) || {}; l.push({ h: { slug: h.slug, ad: h.ad, kas: h.grup, set: h.set, deger: h.sure || h.tekrar }, bitti: !!q.yapildi && q.seviye !== 'atlandi', tur: 'plan', anahtar: i }); });
    G.bugun().forEach(function (h, i) { if (l.some(function (x) { return x.h.slug === h.slug; })) return; h.bugunEk = true; l.push({ h: h, bitti: h.bitti, tur: 'bugun', anahtar: i, etiket: 'Bugüne eklendi' }); });
    return { liste: l, plan: g ? pl : null, gun: g || null, ad: suren ? o.sira.gunAd + ' · ' + o.sira.ad : g ? (g.ad || 'Gün ' + g.no) + (g.odak ? ' · ' + g.odak : '') : 'Bugüne eklediklerin', alan: suren ? o.program.ad + ' · ' + o.sira.hafta + '. hafta' : g ? pl.ad || 'Kendi planın' : '' };
  }
  function gunKarti(o) {
    var b = bugunkuler(o), l = b.liste, n = l.filter(function (x) { return x.bitti; }).length, bos = !l.length;
    el('fpxGunBos').hidden = !bos; gunListe.hidden = bos; el('fpxBitirBant').hidden = bos; el('fpxIsinma').hidden = bos; el('fpxGunRozet').hidden = bos; el('fpxKron').hidden = true;
    el('fpxGunAd').textContent = bos ? 'Bugün' : b.ad; el('fpxGunRozet').textContent = n + ' / ' + l.length + ' hareket';
    if (bos) { el('fpxGunBos').querySelector('p').textContent = o && o.program.durum === 'duraklatildi' ? 'Programın duraklatıldı. Devam ettiğinde sıradaki günün burada açılır.' : 'Bir programa başladığında ya da bir hareketi “Bugünkü antrenmana ekle” ile eklediğinde burada listelenir.'; return; }
    el('fpxIsinmaMetin').innerHTML = '5 dakika hafif tempo ve eklem çevirme. <a href="hareket-isinma-soguma-v1.html">Isınma ve soğuma rehberi</a>.';
    gunListe.innerHTML = l.map(function (x, i) {
      var h = x.h;
      return '<div class="fpx-ex' + (x.bitti ? ' is-done' : '') + '" data-hareket="' + esc(h.slug) + '"><span class="fpx-ex-no">' + (i + 1) + '</span><span class="fpx-ex-bas"><span><b>' + esc(h.ad) + '</b><small class="fpx-ex-olcu">' + esc(recete(h).join(' · ')) + '</small></span></span><span class="fpx-ex-meta">' +
        (x.etiket ? '<span class="fpx-ekip">' + ik('circle-plus') + ' ' + x.etiket + '</span>' : '') + (sayfasiVar(h) ? '<a class="fpx-ex-bag" href="egzersiz-detay-v1.html?slug=' + esc(h.slug) + '">' + ik('circle-play') + ' Formu gör</a>' : '') + '</span><span class="fpx-ex-acts"><button class="fpx-mark" type="button" data-gg="' + x.tur + '" data-gg-a="' + esc(x.anahtar) + '" aria-pressed="' + x.bitti + '" aria-label="' + esc(h.ad) + ': yaptım">' + ik('circle-check', x.bitti ? 'solid' : 'regular') + ' ' + (x.bitti ? 'Yapıldı' : 'Yaptım') + '</button>' +
        (x.tur === 'bugun' ? '<button class="fpx-gec" type="button" data-gg-cikar="' + x.anahtar + '" aria-label="' + esc(h.ad) + ' bugünkü listeden çıkar">' + ik('xmark') + ' Çıkar</button>' : '') + '</span></div>';
    }).join('');
    var elle = elleOlan(o, b).length;
    el('fpxBitir').disabled = !elle; el('fpxBitirBant').hidden = !!b.plan && !l.some(function (x) { return x.tur === 'bugun'; });
    el('fpxBitirNot').innerHTML = (elle ? 'İşaretlediğin ' + elle + ' hareket kaydedilir' + (o && o.sira && o.program.durum === 'devam' ? ', bu program günü tamamlanır' : '') + '. ' : 'Yaptığın hareketleri işaretle ya da antrenman ekranında set set ilerle. ') + '<a href="antrenman-ekrani-v1.html">Antrenman ekranını aç</a>';
  }
  function elleOlan(o, b) {   /* hareket sayfasında bitenler zaten kayıtlı; burada yalnız elle işaretlenenler yazılır */
    var e = (S.read().program || {}).kismi; e = e && e.elle || [];
    return b.liste.filter(function (x) { return x.bitti && (x.tur === 'program' ? e.indexOf(x.h.slug) > -1 : x.tur === 'bugun' && x.h.elle); });
  }
  function gunuBitir() {
    var o = G.durum(), b = bugunkuler(o), l = elleOlan(o, b); if (!l.length || !A) return;
    var suren = o && o.sira && o.program.durum === 'devam', pr = suren && l.some(function (x) { return x.tur === 'program'; });
    var k = A.bitir({ ad: pr ? o.sira.ad : 'Bugünkü antrenmanın', beyan: true, sn: 0, bas: new Date().toISOString(), kaynak: pr ? { tur: 'program', program: o.program.slug, hafta: o.sira.hafta, gun: o.sira.gun, etiket: o.program.ad + ' · Hafta ' + o.sira.hafta + ', Gün ' + o.sira.gun } : { tur: 'bugun', etiket: 'Bugüne eklediğin hareketler' },
      hareketler: l.map(function (x) { var v = A.hedefSayi(x.h.deger) || 10, s = []; for (var i = 0; i < (x.h.set || 3); i++) s.push({ v: v, kg: '', z: null, bitti: true }); return { slug: x.h.slug, ad: x.h.ad, kas: x.h.kas || '', olcum: A.olcum(x.h.slug, x.h.deger), setler: s }; }) });
    if (k) location.href = 'antrenman-ozeti-v1.html?kayit=' + k.id; else duyur('Tarayıcın kayda izin vermiyor, antrenman kaydedilemedi.');
  }

  /* ---------- programın bütün günleri ---------- */
  var planBolum = el('ppPlan').closest('.bolum');
  function gunler(o) {
    if (!KUTU) { KUTU = document.createElement('div'); KUTU.className = 'bolum kap'; KUTU.id = 'programGunleri'; planBolum.parentNode.insertBefore(KUTU, planBolum); }
    KUTU.hidden = !(o && o.gunler.length && o.program.durum !== 'birakildi'); if (KUTU.hidden) return;
    var son = o.gunler[o.gunler.length - 1].hafta, w = HAFTA = Math.min(son, HAFTA || (o.sira ? o.sira.hafta : son)), c = '';
    for (var i = 1; i <= son; i++) { var hg = o.gunler.filter(function (g) { return g.hafta === i; }), hb = hg.filter(function (g) { return o.yapilan.indexOf(g.anahtar) > -1; }).length; c += '<button class="cip suzgec' + (i === w ? ' aktif' : '') + '" type="button" data-pg-hafta="' + i + '" aria-pressed="' + (i === w) + '">' + (hb === hg.length ? ik('check') + ' ' : '') + i + '. hafta <small>' + hb + '/' + hg.length + '</small></button>'; }
    var gl = o.gunler.filter(function (g) { return g.hafta === w; });
    KUTU.innerHTML = '<div class="pp-kok"><div class="pp-gunler-ust"><b>Program günleri · ' + esc(o.program.ad) + '</b></div><div class="cipler pg-haftalar" role="group" aria-label="Hafta seç">' + c + '</div>' + (gl[0] && gl[0].faz ? '<p class="pp-not">' + w + '. hafta: ' + esc(gl[0].faz) + '</p>' : '') + '<div class="pp-gunler">' + gl.map(function (g) {
      var bitti = o.yapilan.indexOf(g.anahtar) > -1, sira = o.sira && o.sira.anahtar === g.anahtar, acik = ACIK[g.anahtar] == null ? sira : ACIK[g.anahtar];
      return '<details class="fp-card pp-gun' + (sira ? ' is-now' : '') + '" id="gun-' + g.anahtar + '" data-pg-gun="' + g.anahtar + '"' + (acik ? ' open' : '') + '><summary class="pp-gun-head"><span class="pp-no">' + g.gun + '</span><span class="pp-gun-ad">' + esc(g.ad) + '</span>' + (bitti ? '<span class="pp-simdi is-done">' + ik('check') + 'Tamamlandı</span>' : sira ? '<span class="pp-simdi">Sırada</span>' : o.atlanan.indexOf(g.anahtar) > -1 ? '<span class="pp-simdi is-atlandi">Atlandı</span>' : '') + '<span class="pp-gun-kalip">' + esc(g.gunAd) + '</span><span class="pp-gun-oran">' + (bitti ? g.hareketler.length : sira ? o.kismi.length : 0) + '/' + g.hareketler.length + '</span><i class="fa-solid fa-chevron-right pp-ok" aria-hidden="true"></i></summary><div class="pp-hrk">' + g.hareketler.map(function (h, j) {
        var b = bitti || (sira && o.kismi.indexOf(h.slug) > -1);
        return '<div class="pp-sat' + (b ? ' is-done' : '') + '" data-hareket="' + esc(h.slug) + '"><span class="s">' + (j + 1) + '</span><span class="t">' + (sayfasiVar(h) ? '<a href="egzersiz-detay-v1.html?slug=' + esc(h.slug) + '">' + esc(h.ad) + '</a>' : esc(h.ad)) + '</span><span class="pp-recete">' + recete(h).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + (h.ek ? '<span class="pg-ek">' + ik('circle-plus') + ' Sen ekledin</span>' : '') + '</span>' + (h.ek && !bitti ? '<button class="dugme hayalet pg-cikar" type="button" data-pg-cikar="' + g.anahtar + '" data-pg-slug="' + esc(h.slug) + '" aria-label="' + esc(h.ad) + ' bu günden çıkar">' + ik('xmark') + ' Çıkar</button>' : '') + '</div>';
      }).join('') + '<div class="pg-alt"><a class="dugme ' + (sira ? 'birincil' : 'hayalet') + '" href="' + G.ekranAdresi(o.program.slug, g) + '">' + ik(bitti ? 'rotate-right' : 'play') + (bitti ? ' Tekrar çalış' : ' Bu günü aç') + '</a></div></div></details>';
    }).join('') + '</div></div>';
  }

  /* ---------- kendi planı: üst özet ve gün gün liste ---------- */
  var ozBolum = el('fpxSum_programlarim').closest('.bolum');
  function plan() {
    var p = PLAN && PLAN.aktif(), o = p && PLAN.ozet(p.id), gl = p ? p.gunler || [] : [];
    el('fpxSum_programlarim').hidden = !o; if (!ozBolum.querySelector('.fpx-sum:not([hidden])') && ozBolum.children.length === 1) ozBolum.hidden = !o;
    if (!o) {
      el('ppPlan').innerHTML = '<div class="fp-card pp-kart"><div class="ozet-bas"><h3>' + ik('wand-magic-sparkles') + ' Kendi planın</h3></div><b class="pp-ad">Henüz kendi planını kurmadın</b><p class="pp-alt">Antrenman Oluşturucu ile gün gün kendi planını kurabilir, hareketleri buradan işaretleyebilirsin.</p><div class="pp-eylem"><a class="dugme hayalet" href="antrenman-olusturucu-v1.html">' + ik('wand-magic-sparkles') + ' Plan kur</a></div></div>';
      return;
    }
    function gd(g) { return (g.hareketler || []).filter(function (h, i) { var q = PLAN.isaret(p.id, g.no, i) || {}; return q.yapildi && q.seviye !== 'atlandi'; }).length; }
    var top = gl.reduce(function (t, g) { return t + (g.hareketler || []).length; }, 0), yap = gl.reduce(function (t, g) { return t + gd(g); }, 0), y = yuzde(yap, top), si = gl.filter(function (g) { return g.no === o.aktifGun; })[0], bg = gl.filter(function (g) { return (PLAN.gunDurumu(p.id, g.no) || {}).durum === 'tamamlandi'; }).length, orn = ornekMi(p) || p.id === 'plan_tohum_1' ? ORNEK : '';
    function y_(i, h) { var x = el('fpx' + i + '_programlarim'); if (x) x.innerHTML = h; }
    y_('Kicker', si ? 'Aktif planın' : 'Biten planın'); y_('Title', esc(p.ad || 'Planım') + orn); y_('Sub', si ? 'Sıradaki: <b>' + esc((si.ad || 'Gün ' + si.no) + (si.odak ? ' · ' + si.odak : '')) + '</b>, ' + (si.hareketler || []).length + ' hareket.' : 'Bütün günler tamamlandı.');
    var bar = el('fpxBar_programlarim'), ic = bar && (bar.querySelector('span,i') || bar); if (ic) ic.style.width = y + '%';
    y_('Meta', '<span><b>%' + y + '</b> tamamlandı</span><span><b>' + yap + ' / ' + top + '</b> hareket işaretli</span>');
    y_('Gunler', gl.map(function (g) { var n = (g.hareketler || []).length, t = (PLAN.gunDurumu(p.id, g.no) || {}).durum === 'tamamlandi'; return '<span class="fpx-gun' + (t ? ' acik' : g.no === o.aktifGun ? ' is-now' : '') + '">' + (t ? ik('check') + ' ' : '') + esc(g.ad || 'Gün ' + g.no) + '<small>' + gd(g) + '/' + n + '</small></span>'; }).join(''));
    y_('Acts', '<a class="dugme btn-fit" href="#ppPlan">' + ik('calendar-days') + ' Planın tamamı</a><a class="dugme hayalet" href="antrenman-olusturucu-v1.html">Yeni plan kur</a>');
    y_('Stats', '<div class="fpx-stat is-fit"><b>%' + y + '</b><span>plan tamam</span></div><div class="fpx-stat"><b>' + bg + ' / ' + gl.length + '</b><span>gün</span></div><div class="fpx-stat"><b>' + yap + ' / ' + top + '</b><span>hareket işaretli</span></div>');
    el('ppPlan').innerHTML = '<div class="fp-card pp-kart"><div class="ozet-bas"><h3>' + ik('wand-magic-sparkles') + ' Oluşturduğun plan</h3><span class="rozet ' + (si ? 'bekleme' : 'olumlu') + '">' + ik(si ? 'play' : 'check') + (si ? ' Devam ediyor' : ' Tamamlandı') + '</span></div><b class="pp-ad">' + esc(p.ad || 'Planım') + orn + '</b><p class="pp-alt">Antrenman Oluşturucu' + (p.olusturma || p.tarih ? ' · ' + tarih(p.olusturma || p.tarih) + ' tarihinde kuruldu' : '') + '</p><div class="pp-cips"><span>' + ik('calendar-week') + ' ' + gl.length + ' gün</span><span>' + ik('list-check') + ' ' + top + ' hareket</span></div><div class="olcer hap"><span style="width:' + y + '%"></span></div><div class="ozet-kunye" id="ppOzet"><span><b>%' + y + '</b> tamamlandı</span><span><b>' + yap + '/' + top + '</b> hareket yapıldı</span>' + (si ? '<span><b>' + si.no + '.</b> gün sırada</span>' : '') + '</div><div class="pp-eylem"><a class="dugme hayalet" href="antrenman-olusturucu-v1.html">' + ik('wand-magic-sparkles') + ' Yeni plan kur</a><button class="dugme hayalet" type="button" data-pp-sil="' + esc(p.id) + '">' + ik('trash-can') + ' Planı sil</button></div><p class="pp-not">Bu plan <b>genel bilgilendirme</b> amaçlıdır, kişiye özel reçete değildir. İşaretlerin yalnız bu tarayıcıda tutulur.</p></div>' +
      '<div class="pp-gunler-ust"><b>Günler · ' + gl.length + ' gün · ' + top + ' hareket</b><button class="dugme hayalet" type="button" id="ppHepsi" aria-expanded="false">' + ik('chevron-down') + ' Tüm günleri aç</button></div><div class="pp-gunler">' + gl.map(function (g) {
        var n = (g.hareketler || []).length, t = (PLAN.gunDurumu(p.id, g.no) || {}).durum === 'tamamlandi', sira = g.no === o.aktifGun, k = 'p' + g.no, acik = ACIK[k] == null ? sira : ACIK[k];
        return '<details class="fp-card pp-gun' + (sira ? ' is-now' : '') + '" data-pg-gun="' + k + '"' + (acik ? ' open' : '') + '><summary class="pp-gun-head"><span class="pp-no">' + g.no + '</span><span class="pp-gun-ad">' + esc(g.ad || 'Gün ' + g.no) + '</span>' + (t ? '<span class="pp-simdi is-done">' + ik('check') + 'Tamamlandı</span>' : sira ? '<span class="pp-simdi">Sırada</span>' : '') + '<span class="pp-gun-kalip">' + esc(g.odak || '') + '</span><span class="pp-gun-oran">' + gd(g) + '/' + n + '</span><i class="fa-solid fa-chevron-right pp-ok" aria-hidden="true"></i></summary><div class="pp-hrk">' + (g.hareketler || []).map(function (h, i) {
          var q = PLAN.isaret(p.id, g.no, i) || {}, s = q.yapildi ? q.seviye || 'tam' : '';
          function d(a, ad, ic) { return '<button type="button" class="' + a + '" aria-pressed="' + (s === a) + '" data-pp-g="' + g.no + '" data-pp-i="' + i + '" data-pp-s="' + a + '" title="' + ad + '">' + ik(ic) + '<span>' + (a === 'tam' ? 'Tam' : ad) + '</span></button>'; }
          return '<div class="pp-sat' + (s === 'tam' ? ' is-done' : s === 'yarim' ? ' is-half' : s === 'atlandi' ? ' is-skip' : '') + '" data-hareket="' + esc(h.slug) + '"><span class="s">' + (i + 1) + '</span><span class="t"><a href="egzersiz-detay-v1.html?slug=' + esc(h.slug) + '">' + esc(h.ad || h.slug) + '</a></span><span class="pp-recete">' + [h.set ? h.set + ' set' : '', h.sure || (h.tekrar ? h.tekrar + ' tekrar' : ''), h.dinlenme ? h.dinlenme + ' sn' : ''].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</span><span class="pp-isaret" role="group" aria-label="' + esc(h.ad || h.slug) + ' işaretle">' + d('tam', 'Tamamlandı', 'check') + d('yarim', 'Yarım', 'circle-half-stroke') + d('atlandi', 'Atlandı', 'forward') + '</span></div>';
        }).join('') + '</div></details>'; }).join('') + '</div>';
  }

  /* ---------- planlanan · tamamlanan · geçmiş ---------- */
  function planlanan(s) {
    var p = s.program, l = el('prgPlanListe'), bekler = p && p.durum === 'devam' && !p.biten && p.baslangic && p.baslangic > G.bugunAd();
    if (ornekMi(p)) { if (!l.querySelector('.ornek-veri')) [].forEach.call(l.querySelectorAll('.kart-baslik'), function (x) { x.insertAdjacentHTML('beforeend', ORNEK); }); return; }
    el('prgPlanBos').hidden = !!bekler; l.hidden = !bekler; if (!bekler) { l.innerHTML = ''; return; }
    var P = katalog(p.slug);
    l.innerHTML = '<div class="kart" data-prg-plan="' + esc(p.slug) + '"><div class="kart-bas"><div><h3 class="kart-baslik">' + ik('dumbbell') + ' ' + esc(p.ad) + '</h3><p>Haftada ' + ((p.gunler || []).length || 3) + ' gün' + (P && P.seans ? ' · ' + P.seans + ' dk' : '') + (P && P.ortam ? ' · ' + esc(P.ortam.toLocaleLowerCase('tr')) : '') + '</p></div><span class="rozet bekleme">' + ik('hourglass-start') + ' Planlandı</span></div><div class="kart-govde"><div class="alan"><label class="alan-etiket" for="prgTarih1">Başlama tarihi</label><input class="alan-girdi" id="prgTarih1" type="date" min="' + G.bugunAd() + '" value="' + esc(p.baslangic) + '"></div></div><div class="kart-alt"><span class="kart-sayac"><span>' + ik('list-check') + ' ' + p.toplam + ' antrenman</span>' + (T ? '<span>' + ik('calendar-week') + ' ' + esc(T.gunlerMetni(p.gunler || [])) + '</span>' : '') + '</span><button class="dugme hayalet" type="button" data-pk-birak>Planı bırak</button></div></div>';
  }
  function detay(slug) { return 'program-detay-v1.html?slug=' + encodeURIComponent(slug); }
  function aralik(k) { var a = tarih(k.baslangic), b = tarih(k.bitis); return a && b ? a + ' – ' + b : b || a || '—'; }
  function tamamlanan(s) {
    var l = (s.arsiv || []).filter(function (k) { return k.durum === 'tamamlandi'; }), kap = el('prgTamamListe'), rz = kap.querySelector('.rozet-karti'), rk = rz && rz.closest('.kart');
    if (rk) { if (l.length === 1 && ornekMi(l[0])) { rk.id = 'prgRozetKarti'; if (!rk.querySelector('.ornek-veri')) rk.querySelector('.kart-baslik').insertAdjacentHTML('beforeend', ORNEK); } else rk = null; }
    el('prgTamamBos').hidden = !!l.length; kap.hidden = !l.length;
    kap.innerHTML = l.map(function (k) {
      var t = k.kaynak === 'plan' ? 'gün' : 'antrenman', y = typeof k.oran === 'number' ? k.oran : yuzde(k.biten, k.toplam);
      return '<div class="kart" data-prg-arsiv="' + esc(k.slug) + '"><div class="kart-bas"><div><h3 class="kart-baslik">' + ik('flag-checkered') + ' ' + esc(k.ad) + (ornekMi(k) ? ORNEK : '') + '</h3><p>' + tarih(k.bitis) + ' tarihinde tamamlandı</p></div><span class="rozet olumlu">' + ik('circle-check') + ' Tamamlandı</span></div><div class="kart-govde"><div class="kunye"><span><b>' + k.biten + ' / ' + k.toplam + '</b> ' + t + '</span><span><b>%' + y + '</b> tamamlanma</span></div><div class="olcer hap" role="img" aria-label="Tamamlanma yüzde ' + y + '"><span style="width:' + y + '%"></span></div></div><div class="kart-alt"><span class="kart-sayac">' + ik('calendar', 'regular') + ' ' + aralik(k) + '</span><a class="dugme hayalet" href="' + (k.kaynak === 'plan' ? 'antrenman-olusturucu-v1.html' : detay(k.slug)) + '">' + (k.kaynak === 'plan' ? 'Yeni plan kur' : 'Yeniden başlat') + '</a></div></div>';
    }).join('');
    if (rk) kap.appendChild(rk);
  }
  var gecmisKart = el('prgGecmisGovde').closest('.kart'), HAP = { devam: ['cozulen', 'circle-play', 'Devam ediyor'], duraklatildi: ['acik', 'circle-pause', 'Duraklatıldı'], birakildi: ['kapali', 'circle-xmark', 'Bırakıldı'], tamamlandi: ['cozulen', 'circle-check', 'Tamamlandı'] };
  function gecmis(s) {
    var p = s.program, l = (p && !p.arsivlendi ? [p] : []).concat(s.arsiv || []), say = { tumu: l.length };
    l.forEach(function (k) { say[k.durum] = (say[k.durum] || 0) + 1; });
    el('prgGecmisBos').hidden = !!l.length; gecmisKart.hidden = !l.length; gecmisKart.querySelector('.kart-bas p').textContent = l.length + ' program · en yenisi üstte';
    [].forEach.call(el('prgGecmisSuzgec').querySelectorAll('button'), function (b) { var v = b.getAttribute('data-val'); b.querySelector('small').textContent = say[v] || 0; b.classList.toggle('aktif', v === SUZ); b.setAttribute('aria-pressed', v === SUZ); });
    var g = l.filter(function (k) { return SUZ === 'tumu' || k.durum === SUZ; }), son = Math.max(1, Math.ceil(g.length / BOY)); SAYFA = Math.min(SAYFA, son);
    el('prgGecmisGovde').innerHTML = g.slice((SAYFA - 1) * BOY, SAYFA * BOY).map(function (k) {
      var P = katalog(k.slug), d = HAP[k.durum] || HAP.birakildi, suren = k === p, dg = suren && k.durum === 'devam' ? '<a class="dugme satir birincil" href="#programGunleri" data-pk-ac>' + ik('calendar-days') + ' Programı aç</a>' : suren && k.durum === 'duraklatildi' ? '<button class="dugme satir" type="button" data-pk-devam>' + ik('play') + ' Devam et</button>' : k.kaynak === 'plan' ? '<a class="dugme satir" href="antrenman-olusturucu-v1.html">' + ik('wand-magic-sparkles') + ' Yeni plan kur</a>' : '<a class="dugme satir" href="' + detay(k.slug) + '">' + ik('rotate-left') + ' Yeniden başlat</a>';
      return '<tr data-gecmis-satir="' + esc(k.slug) + '"><td><span class="no">' + esc(k.ad) + (ornekMi(k) ? ORNEK : '') + '<small>' + (k.kaynak === 'plan' ? 'Kendi planın' : P ? esc([P.ortam, (P.gunHafta || '') + ' gün', P.seviye].join(' · ')) : 'Program') + '</small></span></td><td class="tarih">' + (suren ? (tarih(k.baslangic) || 'Takvim kurulmadı') + ' – sürüyor' : aralik(k)) + '</td><td>' + k.biten + ' / ' + k.toplam + (k.kaynak === 'plan' ? ' gün' : ' antrenman') + '</td><td><span class="durum-hapi ' + d[0] + '">' + ik(d[1]) + ' ' + d[2] + '</span></td><td>' + dg + '</td></tr>';
    }).join('') || '<tr><td colspan="5">Bu durumda program yok.</td></tr>';
    var nav = gecmisKart.querySelector('.sayfalama'), h = '<button class="sayfa-dugme ok" type="button" data-pk-sayfa="' + (SAYFA - 1) + '"' + (SAYFA < 2 ? ' disabled' : '') + ' aria-label="Önceki sayfa">' + ik('chevron-left') + '</button>';
    for (var i = 1; i <= son; i++) h += '<button class="sayfa-dugme' + (i === SAYFA ? ' aktif" aria-current="page' : '') + '" type="button" data-pk-sayfa="' + i + '">' + i + '</button>';
    nav.innerHTML = h + '<button class="sayfa-dugme ok" type="button" data-pk-sayfa="' + (SAYFA + 1) + '"' + (SAYFA >= son ? ' disabled' : '') + ' aria-label="Sonraki sayfa">' + ik('chevron-right') + '</button>';
    gecmisKart.querySelector('.sayfalama-not').textContent = g.length + ' kaydın ' + Math.min(BOY, g.length - (SAYFA - 1) * BOY) + "'i gösteriliyor.";
  }

  /* ---------- "Üç tür plan, tek liste" ---------- */
  var uc = [].filter.call(document.querySelectorAll('.brif-eki'), function (x) { return x.querySelector('[data-d="arsiv"]') && x.querySelector('[data-d="dolu"]'); })[0];
  function hub(tip, ikon, ad, alt, etiketler, sol, y, dip, git, href, orn) {
    return '<a class="hub-card" href="' + href + '"><div class="hub-media notr">' + ik(ikon) + '<span class="hub-cat fit">' + tip + '</span><div class="hub-tags">' + etiketler.map(function (e) { return '<span class="hub-tag">' + ik(e[0]) + ' ' + esc(e[1]) + '</span>'; }).join('') + '</div></div><div class="hub-body"><h4>' + esc(ad) + (orn ? ORNEK : '') + '</h4><p>' + esc(alt) + '</p><div class="kart-ilerleme"><div class="ki-ust"><span>' + esc(sol) + '</span><b>%' + y + '</b></div><div class="olcer" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + y + '" aria-label="Program ilerlemesi" style="--o:' + y + '"><i></i></div></div><div class="hub-foot"><span>' + ik('calendar-week') + ' ' + esc(dip) + '</span><span class="go">' + git + ' ' + ik('arrow-right') + '</span></div></div></a>';
  }
  var ucAntrenor = uc && (function () { var k = uc.querySelectorAll('[data-d="dolu"] .hub-card')[2]; return k ? k.outerHTML.replace('</h4>', ORNEK + '</h4>') : ''; })();
  function ucTur(s, o) {
    if (!uc) return; var p = s.program, k = [], suren = p && (p.durum === 'devam' || p.durum === 'duraklatildi'), pl = PLAN && PLAN.aktif(), oz = pl && PLAN.ozet(pl.id);
    if (suren) { var P = o.katalog; k.push(hub(P && P.antrenor ? 'Antrenör programı' : 'Hazır program', 'seedling', p.ad, S.etiket(p.durum) + '.', [['calendar', P ? P.hafta + ' hafta' : p.toplam + ' antrenman'], ['signal', P ? P.seviye : 'Program']], 'Antrenman ' + p.biten + '/' + p.toplam, o.yuzde, 'Haftada ' + ((p.gunler || []).length || (P && P.gunHafta) || 3) + ' gün', 'Devam Et', o.sira ? G.ekranAdresi(p.slug, o.sira) : detay(p.slug), ornekMi(p))); }
    if (oz) k.push(hub('Oluşturucu planı', 'wand-magic-sparkles', pl.ad || 'Planım', 'Antrenman Oluşturucu ile kurduğun plan.', [['calendar', 'Süresiz'], ['list-check', (pl.gunler || []).length + ' gün']], 'Gün ' + (oz.aktifGun || (pl.gunler || []).length) + '/' + (pl.gunler || []).length, typeof oz.oran === 'number' ? Math.round(oz.oran) : 0, (pl.gunler || []).length + ' gün', 'Devam Et', 'antrenman-ekrani-v1.html?plan=' + encodeURIComponent(pl.id) + '&gun=' + (oz.aktifGun || 1), pl.id === 'plan_tohum_1'));
    if (ornekMi(p)) k.push(ucAntrenor);
    var dolu = uc.querySelector('[data-d="dolu"]'), ar = uc.querySelector('[data-d="arsiv"]'), at = (s.arsiv || []).filter(function (x) { return x.durum === 'tamamlandi'; });
    dolu.querySelector('.hub-grid').innerHTML = k.join('') || '<div class="lib-empty show">' + uc.querySelector('[data-d="bos"] .lib-empty').innerHTML + '</div>'; dolu.querySelector('.hub-grid').classList.toggle('cols-3', !!k.length);
    var sr = dolu.querySelector('.sira'); sr.hidden = !suren; sr.innerHTML = '<button class="btn btn-ghost" type="button" data-pk-is="' + (p && p.durum === 'duraklatildi' ? 'ppDevam' : 'ppDurakla') + '">' + ik(p && p.durum === 'duraklatildi' ? 'play' : 'pause') + (p && p.durum === 'duraklatildi' ? ' Devam et' : ' Duraklat') + '</button><button class="btn btn-ghost" type="button" data-pk-is="ppBirak">' + ik('xmark') + ' Bırak</button>';
    ar.querySelector('.hub-grid').innerHTML = at.map(function (x) { var P = katalog(x.slug); return hub(x.kaynak === 'plan' ? 'Oluşturucu planı' : 'Hazır program', 'flag-checkered', x.ad, 'Tamamlandı.', [['calendar', P ? P.hafta + ' hafta' : x.toplam + (x.kaynak === 'plan' ? ' gün' : ' antrenman')]], 'Tamamlandı', yuzde(x.biten, x.toplam), aralik(x), 'Programı Gör', x.kaynak === 'plan' ? 'antrenman-olusturucu-v1.html' : detay(x.slug), ornekMi(x)); }).join('') || '<p class="kucuk">Henüz bitirdiğin program yok.</p>';
    var an = ar.querySelector(':scope > .kucuk'); if (an) an.hidden = true;
  }

  /* ---------- çiz ---------- */
  function duyur(t) { var n = el('pkDuyuru'); if (!n) { n = document.createElement('p'); n.id = 'pkDuyuru'; n.className = 'sr-only'; n.setAttribute('role', 'status'); aktif.appendChild(n); } n.textContent = t; }
  function ciz() {
    var s = S.read(); if (s.program && s.program.durum === 'birakildi') { S.programArsivle(); return; }   /* yazma olayı yeniden çizer */
    var o = G.durum(); programKarti(o); gunKarti(o); gunler(o); plan(); planlanan(s); tamamlanan(s); gecmis(s); ucTur(s, o);
  }
  function sekme(ad) { var b = document.querySelector('[data-tab="' + ad + '"]'); if (b) b.click(); }
  function adres() {
    var h = location.hash.slice(1), es = { takvim: 'prg-haftalik', gecmis: 'prg-gecmis', programlarim: 'prg-aktif', tamamlanan: 'prg-tamamlanan' }[h], g = /^gun-(\d+)-(\d+)$/.exec(h), hedef = null;
    if (es) { sekme(es); return; }
    if (g) { HAFTA = +g[1]; ACIK[g[1] + '-' + g[2]] = true; sekme('prg-aktif'); ciz(); hedef = el(h); }
    else if (h === 'bugun' || h === 'ppPlan' || h === 'programGunleri') { sekme('prg-aktif'); hedef = h === 'bugun' ? gunBolum : el(h); }
    if (hedef) { history.replaceState(null, '', '#' + h); setTimeout(function () { hedef.scrollIntoView({ block: 'start' }); }, 60); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, a'); if (!b) return; var v;
    if ((v = b.getAttribute('data-gg'))) {
      var a = b.getAttribute('data-gg-a'); if (v === 'program') G.isaretle(a); else if (v === 'bugun') G.bugunIsaretle(+a); else { var p = PLAN.aktif(), oz = PLAN.ozet(p.id), q = PLAN.isaret(p.id, oz.aktifGun, +a) || {}; PLAN.isaretle(p.id, oz.aktifGun, +a, { yapildi: !(q.yapildi && q.seviye !== 'atlandi'), seviye: 'tam' }); }
      ciz(); var y = gunListe.querySelector('[data-gg="' + v + '"][data-gg-a="' + a + '"]'); if (y) y.focus();
    } else if (b.hasAttribute('data-gg-cikar')) { G.bugunCikar(+b.getAttribute('data-gg-cikar')); duyur('Hareket bugünkü listeden çıkarıldı.'); }
    else if (b.id === 'fpxBitir') gunuBitir();
    else if ((v = b.getAttribute('data-pg-hafta'))) { HAFTA = +v; gunler(G.durum()); KUTU.querySelector('[data-pg-hafta="' + v + '"]').focus(); }
    else if ((v = b.getAttribute('data-pg-cikar'))) { ACIK[v] = true; G.programdanCikar(S.read().program.slug, v, b.getAttribute('data-pg-slug')); duyur('Hareket program gününden çıkarıldı.'); }
    else if (b.hasAttribute('data-pp-s')) { var pl = PLAN.aktif(), g = +b.getAttribute('data-pp-g'), i = +b.getAttribute('data-pp-i'), sv = b.getAttribute('data-pp-s'); ACIK['p' + g] = true; PLAN.isaretle(pl.id, g, i, b.getAttribute('aria-pressed') === 'true' ? { yapildi: false } : { yapildi: true, seviye: sv }); ciz(); var z = el('ppPlan').querySelector('[data-pp-g="' + g + '"][data-pp-i="' + i + '"][data-pp-s="' + sv + '"]'); if (z) z.focus(); }
    else if (b.id === 'ppHepsi') { var ac = b.getAttribute('aria-expanded') !== 'true'; [].forEach.call(el('ppPlan').querySelectorAll('details'), function (x) { x.open = ac; ACIK[x.getAttribute('data-pg-gun')] = ac; }); b.setAttribute('aria-expanded', ac); b.innerHTML = ik(ac ? 'chevron-up' : 'chevron-down') + (ac ? ' Tüm günleri kapat' : ' Tüm günleri aç'); }
    else if (b.hasAttribute('data-pp-sil')) { if (b.getAttribute('data-onay')) { PLAN.sil(b.getAttribute('data-pp-sil')); ciz(); duyur('Plan silindi.'); } else { b.setAttribute('data-onay', '1'); b.innerHTML = ik('trash-can') + ' Silmek için tekrar dokun'; } }
    else if (b.id === 'ppDurakla') { S.programDurakla(); duyur('Program duraklatıldı.'); }
    else if (b.id === 'ppDevam' || b.hasAttribute('data-pk-devam')) { S.programDevam(); duyur('Program devam ediyor.'); }
    else if (b.id === 'ppBirak') { var ac2 = el('ppBirakOnay').hidden, pr = S.read().program; el('ppBirakOnay').hidden = !ac2; b.setAttribute('aria-expanded', ac2); if (ac2 && pr) { el('ppBirakOnayP').textContent = pr.biten + '/' + pr.toplam + ' antrenman bitirdin. Kaydın silinmez, Program Geçmişim sekmesinde kalır; istediğinde yeniden başlatırsın.'; el('ppBirakEvet').focus(); } }
    else if (b.id === 'ppBirakHayir') { el('ppBirakOnay').hidden = true; el('ppBirak').setAttribute('aria-expanded', 'false'); el('ppBirak').focus(); }
    else if (b.id === 'ppBirakEvet' || b.hasAttribute('data-pk-birak')) { el('ppBirakOnay').hidden = true; S.programBirak(); duyur('Program bırakıldı, geçmişine eklendi.'); }
    else if ((v = b.getAttribute('data-pk-is'))) { sekme('prg-aktif'); el(v).click(); kart.scrollIntoView({ block: 'center' }); }
    else if ((v = b.getAttribute('data-pk-sayfa'))) { SAYFA = +v; gecmis(S.read()); }
    else if (b.closest('#prgGecmisSuzgec')) { SUZ = b.getAttribute('data-val'); SAYFA = 1; gecmis(S.read()); }
    else if (b.tagName === 'A' && b.hash && b.pathname === location.pathname && /^#(takvim|gecmis|programlarim|tamamlanan|bugun|ppPlan|programGunleri|gun-)/.test(b.hash)) { e.preventDefault(); history.replaceState(null, '', b.hash); adres(); }
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'prgTarih1' && e.target.type === 'date' && e.target.value) { S.programPlanla({ baslangic: e.target.value }); duyur('Başlama tarihi ' + tarih(e.target.value) + ' oldu.'); } });
  document.addEventListener('toggle', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-pg-gun'); if (k) ACIK[k] = e.target.open; }, true);
  document.addEventListener('fit:state', ciz); window.addEventListener('fit-gunum-degisti', ciz); window.addEventListener('storage', function (e) { if (!e.key || e.key.indexOf('dm_fit') === 0) ciz(); });
  window.addEventListener('hashchange', adres);
  ciz(); adres();
})();
