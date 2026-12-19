/* DADAFIT · ANTRENMANLARIM (V3 · 116 · fit-antrenmanlarim.html)
   Biten antrenmanların listesi: özet, yarım kalan, takvim, süzgeç, silme ve geri alma, yeniden başlatma.
   Kaynak fit-antrenman.js: set kayıtları (dm_fit_seans_v1) ve üyenin "yaptım" dediği, set kaydı olmayan program günleri.
   Örnek kayıt gösterilmez. Silinen kayıt kabuğun geçmişinden de çıkar; program günü tamamlanmış kalır. */
(function () {
  'use strict';
  var kok = document.getElementById('anlKok'), A = window.FIT_ANTRENMAN, T = window.FIT_TAKVIM, S = window.FIT_SHELL && window.FIT_SHELL.state; if (!kok || !A || !T) return;
  var E = (window.FIT_PROGRAMLAR || {}).EGZ || {}, BOY = 30, TUR = { program: 'Program', kendi: 'Kendi antrenmanım', tek: 'Tek hareket' }, IKON = { program: 'calendar-days', kendi: 'list-check', tek: 'dumbbell' };
  var tur = 'hepsi', aralik = 'hepsi', bas = '', son = '', gun = '', goster = BOY, ay = null, onay = null, silinen = null, takvimAcik = false;
  function el(i) { return document.getElementById(i); }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function n(x) { return Math.round(x).toLocaleString('tr-TR'); }
  function sure(sn) { var m = Math.round(sn / 60), h = Math.floor(m / 60); return sn < 60 ? Math.round(sn) + ' sn' : h ? h + ' sa' + (m % 60 ? ' ' + m % 60 + ' dk' : '') : m + ' dk'; }
  function duyur(t) { el('anlDuyuru').textContent = t; }
  function gunTam(d) { return d.getDate() + ' ' + T.AY[d.getMonth()] + ' ' + d.getFullYear() + ' ' + T.GUN_TAM[T.gunNo(d) - 1]; }

  function liste() {   /* en yenisi üstte */
    var l = A.kayitlar().map(function (k) {
      var K = k.kaynak || {}, o = A.ozet(k), d = new Date(k.bitis);
      return { id: k.id, ad: k.ad, t: k.bitis, d: d, ymd: T.ymd(d), tur: K.tur === 'program' ? 'program' : K.tur === 'egzersiz' ? 'tek' : 'kendi', alt: K.etiket || '', sn: o.sn, hareket: o.hareket, set: o.set, hacim: o.hacim, tekrar: o.tekrar, saniye: o.saniye, gunSayildi: K.tur === 'program' || K.tur === 'plan' || !!(k.program && k.program.tamam) };
    });
    A.isaretli().forEach(function (x) { var d = new Date(x.tarihISO), p = / — antrenman$/.test(x.ad); l.push({ id: null, anahtar: x.tarihISO, hamAd: x.ad, ad: x.ad.replace(/ — antrenman$/, ''), t: x.tarihISO, d: d, ymd: T.ymd(d), tur: p ? 'program' : 'kendi', alt: '', sn: (+x.dk || 0) * 60, hareket: 0, set: 0, hacim: 0, tekrar: 0, saniye: 0, gunSayildi: true }); });
    return l.sort(function (a, b) { return a.t < b.t ? 1 : -1; });
  }
  function haftaBasi(d) { return T.ekleGun(T.gunBasi(d), 1 - T.gunNo(d)); }
  function aralikta(x) {
    if (gun) return x.ymd === gun;
    var b = T.bugun();
    if (aralik === 'hafta') return x.ymd >= T.ymd(haftaBasi(b));
    if (aralik === 'ay') return x.ymd.slice(0, 7) === T.ymd(b).slice(0, 7);
    if (aralik === 'uc') return x.ymd > T.ymd(new Date(b.getFullYear(), b.getMonth() - 3, b.getDate()));
    if (aralik === 'sec') return (!bas || x.ymd >= bas) && (!son || x.ymd <= son);
    return true;
  }
  function haftaSerisi(l) {   /* bu haftadan, bu hafta boşsa geçen haftadan geriye kesintisiz */
    var v = {}, h = haftaBasi(T.bugun()), s = 0; l.forEach(function (x) { v[T.ymd(haftaBasi(x.d))] = 1; });
    if (!v[T.ymd(h)]) h = T.ekleGun(h, -7); while (v[T.ymd(h)]) { s++; h = T.ekleGun(h, -7); } return s;
  }

  /* kimlik kartının altındaki şerit bu sayfada antrenman özetini taşır */
  function serit(l) {
    var s = document.querySelector('.pf-stats'); if (!s) return;
    var b = T.bugun(), hb = T.ymd(haftaBasi(b)), am = T.ymd(b).slice(0, 7), sn = 0, kg = 0, w = 0, m = 0; l.forEach(function (x) { sn += x.sn; kg += x.hacim; if (x.ymd >= hb) w++; if (x.ymd.slice(0, 7) === am) m++; });
    s.setAttribute('aria-label', 'Antrenman özetin');
    s.innerHTML = [['calendar-week', 'Bu hafta', w + ' antrenman'], ['calendar-days', 'Bu ay', m + ' antrenman'], ['stopwatch', 'Toplam süre', sn ? sure(sn) : '0 dk'], ['weight-hanging', 'Toplam hacim', n(kg) + ' kg'], ['fire', 'Üst üste hafta', haftaSerisi(l) + ' hafta']].map(function (c) { return '<div class="cps"><i class="fa-solid fa-' + c[0] + '" aria-hidden="true"></i><div><span>' + c[1] + '</span><b>' + c[2] + '</b></div></div>'; }).join('');
  }

  function yarim() {
    var l = [], a = A.acik(), d = A.oku().taslak, o;
    if (a) { o = A.ozet(a); l.push({ ad: a.ad, alt: (a.kaynak.etiket ? a.kaynak.etiket + ' · ' : '') + o.set + '/' + o.planSet + ' set bitti · ' + A.SAAT.metin(A.SAAT.sn(a.saat)), y: 'antrenman-ekrani-v1.html' }); }
    Object.keys(d).forEach(function (s) { var t = A.taslak(s), b = t && (t.sets || []).filter(function (x) { return x.done; }).length; if (b) l.push({ ad: (E[s] || [])[0] || s, alt: 'Hareket sayfasında · ' + b + '/' + t.sets.length + ' set bitti', y: 'egzersiz-detay-v1.html?slug=' + encodeURIComponent(s) }); });
    return l.map(function (x) { return '<div class="hazir-serit guclu anl-yarim"><span class="hs-ikon">' + ik('hourglass-half') + '</span><div class="hs-govde"><small>Yarım kalan antrenman</small><b>' + esc(x.ad) + '</b><span>' + esc(x.alt) + '</span></div><a class="btn btn-fit" href="' + esc(x.y) + '">' + ik('play') + ' Devam Et</a></div>'; }).join('');
  }

  function satir(x) {
    var no = x.id || x.anahtar, hacim = x.hacim ? n(x.hacim) + ' kg' : x.tekrar ? n(x.tekrar) + ' tekrar' : x.saniye ? sure(x.saniye) + ' tutuş' : '';
    var m = [T.iki(x.d.getHours()) + ':' + T.iki(x.d.getMinutes()), x.sn ? sure(x.sn) : 'süre ölçülmedi']; if (x.id) m.push(x.hareket + ' hareket', x.set + ' set'); else m.push('set kaydı yok'); if (hacim) m.push(hacim);
    var h = '<li class="satir anl-satir' + (x.id ? ' is-acilir' : '') + '" data-anl="' + esc(no) + '">' + ik(IKON[x.tur]) + '<div><b>' + (x.id ? '<a class="anl-ad" href="antrenman-ozeti-v1.html?kayit=' + esc(x.id) + '">' + esc(x.ad) + '</a>' : esc(x.ad)) + '</b><span>' + m.join(' · ') + '</span><span class="anl-tur">' + esc(x.tur === 'tek' ? TUR.tek : x.alt || TUR[x.tur]) + '</span></div>' +
      '<span class="son">' + (x.id ? '<a class="btn btn-ghost" href="antrenman-ekrani-v1.html?tekrar=' + esc(x.id) + '" aria-label="' + esc(x.ad) + ', yeniden başlat">' + ik('rotate-right') + ' Yeniden Başlat</a>' : '') + '<button class="btn btn-ghost anl-sil" type="button" data-anl-sil="' + esc(no) + '" aria-label="' + esc(x.ad) + ' kaydını sil" aria-expanded="' + (onay === no) + '">' + ik('trash') + '</button></span>';
    if (onay === no) h += '<div class="anl-onay" role="alertdialog" aria-labelledby="anlOnayB" aria-describedby="anlOnayP"><b id="anlOnayB">Bu kayıt silinsin mi?</b><p id="anlOnayP">' + (x.id ? 'Süresi ve hacmi' : 'Antrenman') + ' toplamlardan, İlerlemem ve rozet hesabından düşer.' + (x.gunSayildi ? ' Programındaki gün tamamlanmış kalır.' : '') + '</p><div class="sira"><button class="btn btn-danger" type="button" data-anl-evet="' + esc(no) + '">' + ik('trash') + ' Kaydı Sil</button><button class="btn btn-ghost" type="button" data-anl-hayir>Vazgeç</button></div></div>';
    return h + '</li>';
  }

  function takvim(l) {
    var v = {}; l.forEach(function (x) { v[x.ymd] = (v[x.ymd] || 0) + 1; });
    if (!ay) ay = new Date(T.bugun().getFullYear(), T.bugun().getMonth(), 1);
    var b = T.ymd(T.bugun()), g0 = T.ekleGun(ay, 1 - T.gunNo(ay)), sonGun = new Date(ay.getFullYear(), ay.getMonth() + 1, 0), top = Math.ceil((sonGun.getDate() + T.gunNo(ay) - 1) / 7) * 7, h = '', say = 0;
    for (var i = 0; i < top; i++) {
      var d = T.ekleGun(g0, i), y = T.ymd(d), dis = d.getMonth() !== ay.getMonth(), k = dis ? 0 : v[y] || 0; if (k) say++;
      var c = 'ptk-h' + (dis ? ' is-disi' : k ? ' is-yapildi' : y === b ? ' is-bugun' : ''), ic = '<span class="d">' + d.getDate() + '</span>' + (k > 1 ? '<span class="p">' + k + '</span>' : '');
      h += k ? '<button type="button" class="' + c + '" data-anl-gun="' + y + '" aria-pressed="' + (gun === y) + '" aria-label="' + gunTam(d) + ', ' + k + ' antrenman">' + ic + '</button>' : '<div class="' + c + '" aria-hidden="true">' + ic + '</div>';
    }
    var ileri = ay.getFullYear() === T.bugun().getFullYear() && ay.getMonth() === T.bugun().getMonth();
    return '<div class="kutu anl-takvim' + (takvimAcik ? ' is-acik' : '') + '"><button class="anl-tk-ac" type="button" data-anl-takvim aria-expanded="' + takvimAcik + '" aria-controls="anlTakvim">' + ik('calendar-days') + '<span><b>Takvim</b><small>' + T.AY[ay.getMonth()] + ': ' + (say ? say + ' gün antrenman' : 'antrenman yok') + '</small></span>' + ik('chevron-down') + '</button><div id="anlTakvim"><div class="ptk-ay-ust"><span class="ptk-ay-ad" id="anlAy">' + T.AY[ay.getMonth()] + ' ' + ay.getFullYear() + '</span><span class="ptk-nav"><button type="button" data-anl-ay="-1" aria-label="Önceki ay">' + ik('chevron-left') + '</button><button type="button" data-anl-ay="1" aria-label="Sonraki ay"' + (ileri ? ' disabled' : '') + '>' + ik('chevron-right') + '</button></span></div>' +
      '<div class="ptk-grid" role="group" aria-labelledby="anlAy">' + T.GUN_KISA.map(function (g) { return '<span class="ptk-gh" aria-hidden="true">' + g + '</span>'; }).join('') + h + '</div><div class="ptk-lejant"><span><i class="l-yapildi"></i> Antrenman günü</span><span><i class="l-bugun"></i> Bugün</span></div><p class="kucuk">Bir güne dokununca yalnız o günün antrenmanları listelenir.</p></div></div>';
  }

  function ciz() {
    var l = liste(), y = yarim(), d = A.oku(); serit(l);
    if (!l.length) {
      kok.innerHTML = y + '<div class="kutu"><div class="lib-empty show"><div class="ico">' + ik('calendar-check') + '</div><h3>Henüz biten antrenmanın yok</h3><p class="anl-bos-p">Bir antrenmanı bitirdiğinde tarihi, süresi ve setleriyle buraya yazılır. Programının sıradaki gününü aç ya da tek bir hareketle başla; setlerini işaretle ve “Antrenmanı Bitir” de.</p><div class="sira ant-orta"><a class="btn btn-fit" href="antrenman-ekrani-v1.html">' + ik('play') + ' Antrenmana Başla</a><a class="btn btn-ghost" href="program-liste-v1.html">Programlara Bak</a><a class="btn btn-ghost" href="egzersiz-kutuphane-v1.html">Tek Hareket Seç</a></div></div></div>' + altNot(d, 0);
      return geriCiz();
    }
    var ar = l.filter(aralikta), f = ar.filter(function (x) { return tur === 'hepsi' || x.tur === tur; }), suzgec = tur !== 'hepsi' || aralik !== 'hepsi' || gun, sn = 0, kg = 0; f.forEach(function (x) { sn += x.sn; kg += x.hacim; });
    var cip = [['hepsi', 'Tümü']].concat(Object.keys(TUR).map(function (t) { return [t, TUR[t]]; })).map(function (c) { var s = c[0] === 'hepsi' ? ar.length : ar.filter(function (x) { return x.tur === c[0]; }).length; return '<button class="df-fchip' + (tur === c[0] ? ' on' : '') + '" type="button" data-anl-tur="' + c[0] + '" aria-pressed="' + (tur === c[0]) + '">' + c[1] + ' <small>' + s + '</small></button>'; }).join('');
    var h = y + '<div class="anl-govde"><div class="anl-ana"><div class="kutu anl-suzgec"><div class="anl-alanlar"><div class="fk-field"><label class="fk-label" for="anlAralik">Tarih aralığı</label><select class="fk-select" id="anlAralik">' + [['hepsi', 'Tüm zamanlar'], ['hafta', 'Bu hafta'], ['ay', 'Bu ay'], ['uc', 'Son 3 ay'], ['sec', 'Tarih seç']].map(function (o) { return '<option value="' + o[0] + '"' + (aralik === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      (aralik === 'sec' ? '<div class="fk-field"><label class="fk-label" for="anlBas">Başlangıç</label><input class="fk-input" type="date" data-gecmis id="anlBas" value="' + bas + '"></div><div class="fk-field"><label class="fk-label" for="anlSon">Bitiş</label><input class="fk-input" type="date" data-gecmis id="anlSon" value="' + son + '"></div>' : '') + '</div><div class="anl-cipler" role="group" aria-label="Antrenman türü">' + cip + '</div>' +
      '<div class="anl-sonuc"><span><b>' + f.length + ' antrenman</b>' + (gun ? ' · ' + gunTam(T.ayrist(gun)) : '') + (sn ? ' · ' + sure(sn) : '') + (kg ? ' · ' + n(kg) + ' kg' : '') + '</span>' + (suzgec ? '<button class="metin-dugme" type="button" data-anl-temizle>' + ik('xmark') + ' Süzgeci temizle</button>' : '') + '</div></div>';
    if (!f.length) h += '<div class="kutu"><div class="lib-empty show"><div class="ico">' + ik('filter') + '</div><h3>Bu seçimde antrenman yok</h3><p>Başka bir tarih aralığı ya da tür seç.</p><button class="btn btn-ghost" type="button" data-anl-temizle>Süzgeci Temizle</button></div></div>';
    var gy = ''; f.slice(0, goster).forEach(function (x) { if (x.ymd !== gy) { var ad = T.yakinAd(x.d), yakin = /^(Bugün|Dün)$/.test(ad); h += (gy ? '</ul></section>' : '') + '<section class="kutu anl-gun"><h3>' + (yakin ? ad + ' <small>' + gunTam(x.d) + '</small>' : x.d.getDate() + ' ' + T.AY[x.d.getMonth()] + ' ' + x.d.getFullYear() + ' <small>' + T.GUN_TAM[T.gunNo(x.d) - 1] + '</small>') + '</h3><ul class="satirlar">'; gy = x.ymd; } h += satir(x); });
    if (gy) h += '</ul></section>';
    if (f.length > goster) h += '<div class="sira anl-daha"><button class="btn btn-ghost" type="button" data-anl-daha>Daha Eski ' + Math.min(BOY, f.length - goster) + ' Antrenmanı Göster</button></div>';
    kok.innerHTML = h + '</div><aside class="anl-yan" aria-label="Antrenman takvimi">' + takvim(l) + '</aside></div>' + altNot(d, d.kayit.length); geriCiz();
  }
  function altNot(d, say) {
    var yer = d.dusen ? '<p><b>En eski ' + n(d.dusen) + ' kaydın listeden çıktı.</b> Bu tarayıcı en çok ' + A.EN_COK + ' antrenman saklar; yer dolunca en eskisi silinir.</p>' : say >= A.EN_COK * .9 ? '<p><b>Kayıt yerin dolmak üzere: ' + say + '/' + A.EN_COK + '.</b> Yer dolunca en eski antrenman silinir.</p>' : '';
    return '<div class="hr-note anl-not">' + ik('circle-info') + '<div>' + yer + '<p>Kayıtların yalnız bu tarayıcıda durur. Hacim, bitti işaretli setlerin tekrar × ağırlık toplamıdır. Kalori hesaplanmaz.</p></div></div>';
  }
  function geriCiz() {
    var g = el('anlGeri'); if (!silinen) { if (g) g.remove(); return; }
    if (!g) { g = document.createElement('div'); g.id = 'anlGeri'; g.className = 'anl-geri'; g.setAttribute('role', 'region'); g.setAttribute('aria-label', 'Silinen kayıt'); document.body.appendChild(g); g.addEventListener('click', tikla); }
    g.innerHTML = '<span>' + esc(silinen.ad) + ' kaydı silindi.</span><button type="button" data-anl-gerial>' + ik('rotate-left') + ' Geri Al</button><button type="button" data-anl-kapat aria-label="Kapat">' + ik('xmark') + '</button>';
  }
  function odak(sec) { var x = document.querySelector(sec); if (x) x.focus({ preventScroll: true }); }

  function tikla(e) {
    var b = e.target.closest('button'), v; if (!b) return;
    if ((v = b.getAttribute('data-anl-tur'))) { tur = v; goster = BOY; onay = null; ciz(); odak('[data-anl-tur="' + v + '"]'); duyur(document.querySelector('.anl-sonuc b').textContent + ' listeleniyor.'); }
    else if ((v = b.getAttribute('data-anl-gun'))) { gun = gun === v ? '' : v; tur = 'hepsi'; goster = BOY; onay = null; ciz(); odak('[data-anl-gun="' + v + '"]'); duyur(document.querySelector('.anl-sonuc b').textContent + ' listeleniyor.'); if (gun && window.innerWidth <= 1024) el('anlAralik').closest('.kutu').scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else if ((v = b.getAttribute('data-anl-ay'))) { ay = new Date(ay.getFullYear(), ay.getMonth() + +v, 1); ciz(); odak('[data-anl-ay="' + v + '"]:not([disabled])'); duyur(el('anlAy').textContent); }
    else if (b.hasAttribute('data-anl-takvim')) { takvimAcik = !takvimAcik; ciz(); odak('[data-anl-takvim]'); }
    else if (b.hasAttribute('data-anl-temizle')) { tur = aralik = 'hepsi'; gun = bas = son = ''; goster = BOY; ciz(); odak('#anlAralik'); duyur('Süzgeç temizlendi.'); }
    else if (b.hasAttribute('data-anl-daha')) { goster += BOY; ciz(); odak('[data-anl-daha]'); }
    else if ((v = b.getAttribute('data-anl-sil'))) { onay = onay === v ? null : v; ciz(); odak(onay ? '[data-anl-hayir]' : '[data-anl-sil="' + v + '"]'); if (onay) document.querySelector('.anl-onay').scrollIntoView({ block: 'center' }); }
    else if (b.hasAttribute('data-anl-hayir')) { v = onay; onay = null; ciz(); odak('[data-anl-sil="' + v + '"]'); }
    else if ((v = b.getAttribute('data-anl-evet'))) {
      var x = liste().filter(function (y) { return (y.id || y.anahtar) === v; })[0], p = x && A.sil(x.id ? { id: x.id } : { tarihISO: x.anahtar, ad: x.hamAd }); onay = null;
      if (p) { silinen = { ad: x.ad, p: p }; if (gun && !liste().some(function (y) { return y.ymd === gun; })) gun = ''; duyur(x.ad + ' kaydı silindi. Geri alabilirsin.'); } else duyur('Kayıt silinemedi.');
      ciz(); odak('[data-anl-gerial]');
    }
    else if (b.hasAttribute('data-anl-gerial')) { var s = silinen; if (A.geriAl(s.p)) { silinen = null; duyur(s.ad + ' kaydı geri geldi.'); } else duyur('Tarayıcın kayda izin vermiyor, kayıt geri alınamadı.'); ciz(); if (s.p.kayit) odak('[data-anl="' + s.p.kayit.id + '"] .anl-ad'); }
    else if (b.hasAttribute('data-anl-kapat')) { silinen = null; ciz(); }
  }
  kok.addEventListener('click', tikla);
  kok.addEventListener('change', function (e) {
    var i = e.target.id; if (i === 'anlAralik') { aralik = e.target.value; gun = ''; } else if (i === 'anlBas') { bas = e.target.value; if (son && bas > son) son = bas; } else if (i === 'anlSon') { son = e.target.value; if (bas && son && son < bas) bas = son; } else return;
    goster = BOY; onay = null; ciz(); odak('#' + i); duyur(document.querySelector('.anl-sonuc b').textContent + ' listeleniyor.');
  });
  kok.addEventListener('keydown', function (e) { if (e.key === 'Escape' && onay) { var v = onay; onay = null; ciz(); odak('[data-anl-sil="' + v + '"]'); } });
  window.addEventListener('storage', function (e) { if (!e.key || /^dm_fit(_seans_v1)?$/.test(e.key)) ciz(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) ciz(); });
  ciz();
})();
