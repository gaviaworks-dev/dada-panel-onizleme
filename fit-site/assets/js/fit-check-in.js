/* DadaFit · haftalık check-in (üye tarafı). ÖNİZLEME: kayıt yalnız bu tarayıcıda durur, sunucuya hiçbir şey gitmez.
   Depo: localStorage "dadaCheckin:fit", JSON dizi, en yeni başta. Antrenör paneli (danisan/check-in.html) aynı kaydı okur ve yanıtı yazar.
   Kullanım:  #ciSayfa                 → tam form, durum ve geçmiş (fit-check-in.html)
              [data-checkin-kutu]      → kısa kutu: "tam" (Antrenörüm) ya da "ozet" (Hesabım) */
(function (kok) {
  'use strict';
  var ANAHTAR = 'dadaCheckin:fit', TASLAK = 'dm_fit_checkin_taslak', SAYFA = 'fit-check-in.html';
  var DANISAN = 'zeynep-arslan', AD = 'Zeynep Arslan';
  var KENAR = 900, DOSYA_SINIRI = 25 * 1024 * 1024;
  var HIS = [['iyi', 'İyi', 'face-smile'], ['orta', 'Orta', 'face-meh'], ['zor', 'Zor', 'face-frown']];
  var ENERJI = ['Çok düşük', 'Düşük', 'Orta', 'İyi', 'Çok iyi'];
  var OLCU = [['bel', 'Bel', 40, 200], ['kalca', 'Kalça', 50, 200], ['gogus', 'Göğüs', 50, 200], ['kol', 'Kol', 15, 70], ['bacak', 'Bacak', 30, 110]];
  var ACI = [['on', 'Önden'], ['yan', 'Yandan'], ['arka', 'Arkadan']];

  /* ---- yardımcılar ---- */
  function kac(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); }
  function gun(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function pazartesi(kaydir) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 7 * (kaydir || 0)); return iso(d); }
  function aralik(h) {
    var a = gun(h), b = gun(h); b.setDate(b.getDate() + 6);
    var ay = function (d) { return d.toLocaleDateString('tr-TR', { month: 'long' }); };
    return a.getDate() + (a.getMonth() === b.getMonth() ? '' : ' ' + ay(a)) + ' – ' + b.getDate() + ' ' + ay(b);
  }
  function uzunGun(d) { return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }); }
  function an(s) { var d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) + ' ' + iki(d.getHours()) + '.' + iki(d.getMinutes()); }
  function tr(n) { return String(n).replace('.', ','); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function hisAd(h) { var r = HIS.filter(function (x) { return x[0] === h; })[0]; return r ? r[1] : ''; }
  /* panelden gelen kayıt da okunduğu için yalnız resim verisi gösterilir */
  function resim(u) { return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u || '') ? u : ''; }

  /* ---- depo ---- */
  function oku() {
    try {
      var d = JSON.parse(kok.localStorage.getItem(ANAHTAR) || '[]');
      return Array.isArray(d) ? d.filter(function (k) { return k && typeof k === 'object' && /^\d{4}-\d\d-\d\d$/.test(k.hafta || ''); }) : [];
    } catch (e) { return []; }
  }
  function benim() {
    return oku().filter(function (k) { return k.danisan === DANISAN; }).sort(function (a, b) { return a.hafta < b.hafta ? 1 : a.hafta > b.hafta ? -1 : 0; });
  }
  function yanitli(k) { return !!(k && k.durum === 'yanitlandi'); }
  function buHafta() { var h = pazartesi(); return benim().filter(function (k) { return k.hafta === h; })[0] || null; }
  /* Dönüş: '' başarılı · 'yanitli' · 'dolu' · 'kapali' */
  function yaz(kayit) {
    var liste = oku(), eski = -1;
    liste.forEach(function (k, i) { if (k.danisan === kayit.danisan && k.hafta === kayit.hafta) eski = i; });
    if (eski > -1) {
      if (yanitli(liste[eski])) return 'yanitli';
      kayit.id = liste[eski].id || kayit.id; liste.splice(eski, 1);
    }
    liste.unshift(kayit);
    try { kok.localStorage.setItem(ANAHTAR, JSON.stringify(liste)); return ''; }
    catch (e) { return e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22) ? 'dolu' : 'kapali'; }
  }
  /* Örnek geçmiş: depoya yazılmaz, yalnız "Örnek veri" etiketiyle gösterilir. ?demo=0 ile kapanır. */
  function ornekler() {
    try { if (kok.localStorage.getItem('dm_fit_demo_v1') === '0') return []; } catch (e) {}
    var tarih = function (h, ek, saat, dk) { var d = gun(h); d.setDate(d.getDate() + ek); d.setHours(saat, dk); return d.toISOString(); };
    var a = pazartesi(-1), b = pazartesi(-2);   /* değerler antrenör panelindeki örnek danışanla aynı */
    return [
      { ornek: true, id: 'ornek-1', danisan: DANISAN, hafta: a, gonderim: tarih(a, 0, 22, 10), his: 'iyi', kilo: 67.1, olcu: { bel: 83, kalca: 103, gogus: 96, kol: 29, bacak: 59 }, foto: [], uyku: 6, enerji: 3, uyum: 75, not: 'Köprü hareketi rahatladı', durum: 'yanitlandi', yanit: { metin: 'Uyumun iyi. Uykunu yedi saatin altına düşürme.', gonderim: tarih(a, 1, 10, 20) } },
      { ornek: true, id: 'ornek-2', danisan: DANISAN, hafta: b, gonderim: tarih(b, 0, 8, 30), his: 'orta', kilo: 67.2, olcu: { bel: 84, kalca: 103, gogus: 96, kol: 29, bacak: 59 }, foto: [], uyku: 5.5, enerji: 3, uyum: 70, not: 'İlk hafta iyi geçti, yorgunum', durum: 'yanitlandi', yanit: { metin: 'Güzel bir başlangıç; bu hafta aynı düzenle devam edelim.', gonderim: tarih(b, 1, 10, 20) } }
    ];
  }
  function gecmis() {
    var h = pazartesi(), varOlan = {}, l = benim().filter(function (k) { return k.hafta < h; });
    l.forEach(function (k) { varOlan[k.hafta] = 1; });
    return l.concat(ornekler().filter(function (k) { return !varOlan[k.hafta]; })).sort(function (a, b) { return a.hafta < b.hafta ? 1 : -1; });
  }
  function taslakOku() { try { return JSON.parse(kok.sessionStorage.getItem(TASLAK) || 'null') || {}; } catch (e) { return {}; } }
  function taslakYaz(t) { try { if (t) kok.sessionStorage.setItem(TASLAK, JSON.stringify(t)); else kok.sessionStorage.removeItem(TASLAK); } catch (e) {} }

  /* ---- ortak parçalar ---- */
  function rozet(k) { return yanitli(k) ? '<span class="fp-badge ok">' + ik('check') + ' Yanıtlandı</span>' : '<span class="fp-badge wait">' + ik('clock') + ' Yanıt bekliyor</span>'; }
  function yanitHtml(k) {
    return k.yanit && k.yanit.metin ? '<div class="balon ci-yanit"><b>Antrenörünün yanıtı</b>' + kac(k.yanit.metin) + '<small>' + kac(an(k.yanit.gonderim)) + '</small></div>' : '';
  }
  function hisHtml(secili) {
    return HIS.map(function (h) { return '<button class="karo" type="button" data-his="' + h[0] + '" aria-pressed="' + (secili === h[0]) + '">' + ik(h[2]) + h[1] + '</button>'; }).join('');
  }
  /* Ağrı: {var, yer}; alan gelmediyse (üye seçmediyse) hiçbir yerde satır çıkmaz */
  function agri(x) { return x && typeof x === 'object' && typeof x.var === 'boolean' ? { var: x.var, yer: x.var && typeof x.yer === 'string' ? x.yer.slice(0, 80) : '' } : null; }
  function agriYazi(k) { var a = agri(k.agri); return !a ? '' : a.var ? a.yer || 'Var' : 'Yok'; }
  function ozetHtml(k) {
    var s = [['Kilo', k.kilo != null ? tr(k.kilo) + ' kg' : ''], ['Uyku', k.uyku != null ? tr(k.uyku) + ' saat' : ''], ['Enerji', k.enerji ? k.enerji + ' / 5' : ''], ['Uyum', k.uyum != null ? '%' + k.uyum : '']]
      .filter(function (x) { return x[1]; });
    var o = OLCU.filter(function (x) { return k.olcu && k.olcu[x[0]] != null; }).map(function (x) { return x[1] + ' ' + tr(k.olcu[x[0]]) + ' cm'; });
    var f = (k.foto || []).filter(function (x) { return resim(x.url); });
    return '<dl class="ci-sayilar">' + s.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + kac(x[1]) + '</dd></div>'; }).join('') + '</dl>'
      + (k.his ? '<p><b>Hafta:</b> ' + hisAd(k.his) + '</p>' : '')
      + (agriYazi(k) ? '<p class="ci-not"><b>Ağrı ya da rahatsızlık:</b> ' + kac(agriYazi(k)) + '</p>' : '')
      + (o.length ? '<p><b>Ölçüler:</b> ' + kac(o.join(' · ')) + '</p>' : '')
      + (f.length ? '<div class="ci-kucuk-foto">' + f.map(function (x) { var a = ACI.filter(function (y) { return y[0] === x.aci; })[0]; return '<figure><img src="' + resim(x.url) + '" alt="' + (a ? a[1] : 'Fotoğraf') + ' fotoğrafın"><figcaption>' + (a ? a[1] : '') + '</figcaption></figure>'; }).join('') + '</div>' : '')
      + (k.not ? '<p class="ci-not"><b>Notun:</b> ' + kac(k.not) + '</p>' : '');
  }

  /* ============ KUTU (Antrenörüm, Hesabım) ============ */
  function kutu(el) {
    var tam = el.getAttribute('data-checkin-kutu') === 'tam', k = buHafta(), t = taslakOku(), son = gecmis()[0], h = '<div class="kutu-bas"><h3>Haftalık check-in</h3>' + (k ? rozet(k) : '') + '</div>';
    if (k) {
      h += '<p>' + (yanitli(k) ? 'Antrenörün bu haftaki check-in’ini yanıtladı.' : 'Antrenörüne iletildi, yanıt bekliyor.') + '</p>' + yanitHtml(k)
        + '<div class="sira ust"><a class="btn btn-ghost" href="' + SAYFA + '">Check-in’imi Gör</a></div>';
    } else if (tam) {
      h += '<div class="fk-field"><label class="fk-label" for="atCi">Bu hafta nasıl geçti?</label><textarea class="fk-textarea" id="atCi" maxlength="500" placeholder="Enerjin, uykun, zorlandığın hareketler">' + kac(t.not) + '</textarea></div>'
        + '<div class="karolar uc" role="group" aria-label="Hafta değerlendirmesi">' + hisHtml(t.his) + '</div>'
        + '<p class="kucuk">Sıradaki ekranda kilo, ölçü, fotoğraf, uyku, enerji ve uyumunu eklersin.</p>'
        + '<div class="sira ust"><a class="btn btn-fit" href="' + SAYFA + '">' + ik('clipboard-check') + ' Check-in’i Doldur</a></div>';
    } else {
      h += '<p>Bu haftanın check-in’ini henüz göndermedin. Kilo, uyku, enerji ve uyumunu antrenörüne ilet.</p><div class="sira ust"><a class="btn btn-fit" href="' + SAYFA + '">' + ik('clipboard-check') + ' Check-in’i Doldur</a></div>';
    }
    if (tam && son) h += '<div class="sira ust"><a class="see-all" href="' + SAYFA + '#gecmis">Geçmiş check-in’lerin ' + ik('arrow-right') + '</a></div>';
    el.innerHTML = h;
  }
  function kutular() { Array.prototype.forEach.call(document.querySelectorAll('[data-checkin-kutu]'), kutu); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-checkin-kutu] [data-his]'); if (!b) return;
    var t = taslakOku(); t.his = t.his === b.getAttribute('data-his') ? null : b.getAttribute('data-his'); taslakYaz(t);
    Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-his') === t.his)); });
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'atCi' && e.target.closest('[data-checkin-kutu]')) { var t = taslakOku(); t.not = e.target.value; taslakYaz(t); } });

  /* ============ SAYFA ============ */
  var S = document.getElementById('ciSayfa'), foto = {}, duzenle = false, sonDurum = '';
  var ALAN = [
    { id: 'kilo', ad: 'Kilo', birim: 'kg', min: 30, max: 250, zorunlu: true, ekleme: 'Kilonu yaz.' }
  ].concat(OLCU.map(function (o) { return { id: o[0], ad: o[1], birim: 'cm', min: o[2], max: o[3], olcu: true }; }),
    [{ id: 'uyku', ad: 'Uyku', birim: 'saat', min: 0, max: 16, zorunlu: true, ekleme: 'Bir gecede ortalama kaç saat uyuduğunu yaz.' }]);
  function deger(k, a) { return !k ? null : a.olcu ? (k.olcu || {})[a.id] : k[a.id]; }
  function oncekiAd(o) { return o.hafta === pazartesi(-1) ? 'Geçen hafta ' : 'Önceki: '; }

  function alanHtml(a, t, onceki) {
    var v = deger(onceki, a), yok = v == null;
    return '<div class="fk-field" data-alan="' + a.id + '"><label class="fk-label" for="ci-' + a.id + '">' + a.ad + (a.zorunlu ? '' : ' <span class="opt">isteğe bağlı</span>') + '</label>'
      + '<div class="ci-giris"><input class="fk-input" id="ci-' + a.id + '" name="' + a.id + '" type="text" inputmode="decimal" maxlength="6" autocomplete="off" value="' + kac(t[a.id] == null ? '' : tr(t[a.id])) + '" aria-describedby="ci-' + a.id + '-ip ci-' + a.id + '-h"' + (a.zorunlu ? ' aria-required="true"' : '') + '><span aria-hidden="true">' + a.birim + '</span></div>'
      + '<p class="ci-ipucu" id="ci-' + a.id + '-ip">' + (yok ? '' : oncekiAd(onceki) + tr(v) + ' ' + a.birim) + '</p><div class="fk-hata" id="ci-' + a.id + '-h" role="alert"></div></div>';
  }
  function alan(id) { return ALAN.filter(function (a) { return a.id === id; })[0]; }
  function fotoHtml() {
    return ACI.map(function (a) {
      var u = resim(foto[a[0]]);
      return '<div class="ci-foto' + (u ? ' dolu' : '') + '" data-aci="' + a[0] + '"><input class="sr-only" type="file" accept="image/*" id="ciF-' + a[0] + '" aria-label="' + a[1] + ' fotoğraf ' + (u ? 'değiştir' : 'ekle') + '">'
        + (u ? '<img src="' + u + '" alt="' + a[1] + ' fotoğrafının önizlemesi"><div class="ci-foto-alt"><label class="metin-dugme" for="ciF-' + a[0] + '">Değiştir</label><button class="metin-dugme" type="button" data-foto-kaldir="' + a[0] + '" aria-label="' + a[1] + ' fotoğrafı kaldır">Kaldır</button></div>'
          : '<label class="ci-foto-ekle" for="ciF-' + a[0] + '">' + ik('camera') + '<b>' + a[1] + '</b><span>Fotoğraf ekle</span></label>') + '</div>';
    }).join('');
  }
  function uyumYazi(v) { return v == null ? 'Seçilmedi' : '%' + (+v); }
  function uyumSec(i) {
    i.setAttribute('data-secildi', ''); document.getElementById('ciUyumDeger').textContent = '%' + i.value; i.setAttribute('aria-valuetext', '%' + i.value); hata(i.closest('[data-alan]'), '');
  }
  function agriHtml(a) {
    var d = function (v, ad) { return '<button class="karo" type="button" data-agri="' + v + '" aria-pressed="' + (!!a && a.var === (v === 'var')) + '">' + ad + '</button>'; };
    return '<div class="ci-agri" id="ciAgri"><span class="fk-label" id="ciAgriAd">Ağrı ya da rahatsızlık <span class="opt">isteğe bağlı</span></span><div class="karolar ci-iki" role="group" aria-labelledby="ciAgriAd">' + d('yok', 'Yok') + d('var', 'Var') + '</div>'
      + '<div class="fk-field" id="ciAgriYer"' + (a && a.var ? '' : ' hidden') + '><label class="fk-label" for="ci-agri-yer">Neresi?</label><input class="fk-input" id="ci-agri-yer" name="agriYer" type="text" maxlength="80" autocomplete="off" placeholder="Örnek: sağ diz, merdiven çıkarken" value="' + kac(a ? a.yer : '') + '"></div></div>';
  }
  function formHtml(t, onceki) {
    var g = function (ids) { return ids.map(function (i) { return alanHtml(alan(i), t, onceki); }).join(''); };
    return '<form id="ciForm" novalidate>'
      + '<div class="kutu"><div class="kutu-bas"><h3>Kilo ve ölçüler</h3><span class="kucuk">' + aralik(pazartesi()) + '</span></div><div class="ci-olculer">' + g(['kilo'].concat(OLCU.map(function (o) { return o[0]; }))) + '</div></div>'
      + '<div class="kutu"><div class="kutu-bas"><h3>Fotoğraflar</h3><span class="kucuk">İsteğe bağlı</span></div><div class="ci-fotolar" id="ciFotolar">' + fotoHtml() + '</div><div class="fk-hata" id="ciFotoHata" role="alert"></div></div>'
      + '<div class="kutu"><div class="kutu-bas"><h3>Haftan nasıl geçti?</h3></div>'
      + '<div class="karolar uc" id="ciHis" role="group" aria-label="Hafta değerlendirmesi">' + hisHtml(t.his) + '</div>'
      + '<div class="ci-uyku">' + g(['uyku']) + '</div>'
      + '<fieldset class="ci-enerji" data-alan="enerji"><legend class="fk-label">Enerji</legend><div class="ci-bes">' + ENERJI.map(function (e, i) { return '<label><input type="radio" name="enerji" value="' + (i + 1) + '"' + (+t.enerji === i + 1 ? ' checked' : '') + '><span><b>' + (i + 1) + '</b>' + e + '</span></label>'; }).join('') + '</div>'
      + '<p class="ci-ipucu">' + (onceki && onceki.enerji ? oncekiAd(onceki) + onceki.enerji + ' / 5' : '') + '</p><div class="fk-hata" role="alert"></div></fieldset>'
      + '<div class="ci-uyum" data-alan="uyum"><label class="fk-label" for="ci-uyum">Programa uyum <output for="ci-uyum" id="ciUyumDeger">' + uyumYazi(t.uyum) + '</output></label>'
      + '<input type="range" id="ci-uyum" name="uyum" min="0" max="100" step="5" value="' + (t.uyum == null ? 50 : +t.uyum) + '"' + (t.uyum == null ? '' : ' data-secildi') + ' aria-valuetext="' + uyumYazi(t.uyum) + '">'
      + '<p class="ci-ipucu">' + (onceki && onceki.uyum != null ? oncekiAd(onceki) + '%' + onceki.uyum : '') + '</p><div class="fk-hata" role="alert"></div></div>' + agriHtml(agri(t.agri)) + '</div>'
      + '<div class="kutu"><div class="fk-field"><label class="fk-label" for="ci-not">Antrenörüne not <span class="opt">isteğe bağlı</span></label><textarea class="fk-textarea" id="ci-not" name="not" maxlength="500" placeholder="Zorlandığın hareketler, gelecek hafta için isteğin">' + kac(t.not) + '</textarea></div>'
      + '<p class="kucuk">Formdaki kilo, ölçü ve fotoğrafları yalnız antrenörün görür. Ölçüm geçmişin bununla paylaşılmaz.</p>'
      + '<div class="fk-hata" id="ciGenelHata" role="alert"></div>'
      + '<div class="sira ust"><button class="btn btn-fit" type="submit">' + ik('paper-plane') + ' ' + (duzenle ? 'Güncelle' : 'Check-in Gönder') + '</button>' + (duzenle ? '<button class="btn btn-ghost" type="button" data-vazgec>Vazgeç</button>' : '') + '</div></div></form>';
  }
  function durumHtml(k) {
    var y = yanitli(k), s = gun(pazartesi(1));
    return '<div class="kutu" id="ciDurum" tabindex="-1"><div class="kutu-bas"><h3>' + (y ? 'Antrenörün yanıtladı' : 'Antrenörüne iletildi, yanıt bekliyor') + '</h3>' + rozet(k) + '</div>'
      + '<p>' + aralik(k.hafta) + ' haftası · ' + kac(an(k.gonderim)) + ' tarihinde gönderdin.</p>' + yanitHtml(k) + ozetHtml(k)
      + (y ? '' : '<div class="sira ust"><button class="btn btn-ghost" type="button" data-duzenle>' + ik('pen') + ' Düzenle</button></div>')
      + '<p class="kucuk">' + (y ? 'Bu haftanın check-in’i yanıtlandı. ' : 'Antrenörün yanıtlayana kadar düzenleyebilirsin. ') + 'Sıradaki check-in ' + uzunGun(s) + ' açılır.</p></div>';
  }
  function gecmisHtml() {
    var l = gecmis();
    return '<div class="kutu" id="gecmis"><div class="kutu-bas"><h3>Geçmiş check-in’lerin</h3>' + (l.some(function (k) { return k.ornek; }) ? '<span class="ornek-veri">' + ik('flask') + ' Örnek veri</span>' : '') + '</div>'
      + (l.length ? l.map(function (k, i) { return '<details class="ci-gecmis"' + (i ? '' : ' open') + '><summary><span><b>' + aralik(k.hafta) + '</b>' + (k.kilo != null ? '<small>' + tr(k.kilo) + ' kg · uyum %' + kac(k.uyum) + '</small>' : '') + '</span>' + rozet(k) + ik('chevron-down') + '</summary><div class="ci-gecmis-ic">' + ozetHtml(k) + yanitHtml(k) + '</div></details>'; }).join('')
        : '<p>Henüz geçmiş check-in’in yok. Gönderdiklerin ve antrenörünün yanıtları burada durur.</p>') + '</div>';
  }
  function taslakKayittan(k) {
    var t = { his: k.his, enerji: k.enerji, uyum: k.uyum, agri: k.agri, not: k.not };
    ALAN.forEach(function (a) { var v = deger(k, a); if (v != null) t[a.id] = v; });
    foto = {}; (k.foto || []).forEach(function (f) { foto[f.aci] = f.url; });
    return t;
  }
  function imza() { return JSON.stringify(buHafta() || 0); }
  function ciz(t) {
    var k = buHafta(); if (!k || yanitli(k)) duzenle = false;
    sonDurum = imza();
    document.getElementById('ciAna').innerHTML = k && !duzenle ? durumHtml(k) : formHtml(t || taslakOku(), gecmis()[0]);
    document.getElementById('ciGecmis').innerHTML = gecmisHtml();
  }
  function cizGecmis() { document.getElementById('ciGecmis').innerHTML = gecmisHtml(); }

  function hata(yer, metin) {
    var h = yer.querySelector('.fk-hata'), g = yer.querySelector('.fk-input');
    h.innerHTML = metin ? ik('circle-exclamation') + '<span>' + kac(metin) + '</span>' : ''; h.classList.toggle('show', !!metin);
    if (g) { g.classList.toggle('is-err', !!metin); if (metin) g.setAttribute('aria-invalid', 'true'); else g.removeAttribute('aria-invalid'); }
  }
  function denetle(a, ham) {
    ham = String(ham).trim();
    if (!ham) return { v: null, h: a.zorunlu ? a.ekleme : '' };
    if (!/^\d{1,3}([.,]\d{1,2})?$/.test(ham)) return { h: 'Yalnız sayı yaz. Örnek: 64,2' };
    var v = Math.round(parseFloat(ham.replace(',', '.')) * 10) / 10;
    if (v < a.min || v > a.max) return { h: a.min + ' ile ' + a.max + ' ' + a.birim + ' arasında olmalı.' };
    return { v: v, h: '' };
  }
  function formTaslagi(f) {
    var t = { not: f.elements.not.value }, e = f.querySelector('[name=enerji]:checked'), h = f.querySelector('#ciHis [aria-pressed=true]'), g = f.querySelector('#ciAgri [aria-pressed=true]');
    ALAN.forEach(function (a) { if (f.elements[a.id].value) t[a.id] = f.elements[a.id].value; });
    if (e) t.enerji = +e.value; if (f.elements.uyum.hasAttribute('data-secildi')) t.uyum = +f.elements.uyum.value; if (h) t.his = h.getAttribute('data-his');
    if (g) t.agri = { var: g.getAttribute('data-agri') === 'var', yer: g.getAttribute('data-agri') === 'var' ? f.elements.agriYer.value.trim() : '' };
    return t;
  }
  function gonder(f) {
    var ilk = null, t = formTaslagi(f), k = { id: 'ci-' + Date.now(), danisan: DANISAN, ad: AD, hafta: pazartesi(), gonderim: new Date().toISOString(), kilo: null, olcu: {}, foto: [], uyku: null, enerji: null, uyum: null, his: t.his || null, agri: agri(t.agri), not: t.not.trim(), durum: 'yanit-bekliyor', yanit: null };
    ALAN.forEach(function (a) {
      var s = denetle(a, f.elements[a.id].value); hata(f.querySelector('[data-alan="' + a.id + '"]'), s.h);
      if (s.h) ilk = ilk || f.elements[a.id]; else if (a.olcu) { if (s.v != null) k.olcu[a.id] = s.v; } else k[a.id] = s.v;
    });
    var en = f.querySelector('[data-alan=enerji]'); hata(en, t.enerji ? '' : 'Enerjini 1 ile 5 arasında seç.');
    if (t.enerji) k.enerji = t.enerji; else ilk = ilk || en.querySelector('input');
    var uy = f.elements.uyum; hata(uy.closest('[data-alan]'), t.uyum == null ? 'Programa uyumunu kaydırarak seç.' : '');
    if (t.uyum == null) ilk = ilk || uy; else k.uyum = t.uyum;
    ACI.forEach(function (a) { if (resim(foto[a[0]])) k.foto.push({ aci: a[0], url: foto[a[0]] }); });
    var genel = document.getElementById('ciGenelHata').parentNode, uyar = function (m) { var g = document.getElementById('ciGenelHata'); g.innerHTML = m ? ik('circle-exclamation') + '<span>' + kac(m) + '</span>' : ''; g.classList.toggle('show', !!m); };
    if (ilk) { uyar('Eksik ya da hatalı alanlar var. Yukarıdaki uyarılara bak.'); ilk.focus(); return; }
    var s = yaz(k);
    if (s === 'yanitli') { duzenle = false; ciz(); return odak(); }
    if (s) {
      uyar(s === 'dolu' ? (k.foto.length ? 'Gönderilemedi: tarayıcının saklama alanı doldu. Fotoğrafları kaldırıp yeniden dene.' : 'Gönderilemedi: tarayıcının saklama alanı doldu.') : 'Gönderilemedi: tarayıcın kayıt saklamaya izin vermiyor. Gizli pencereden çıkıp yeniden dene.');
      return genel.scrollIntoView({ block: 'center' });
    }
    taslakYaz(null); foto = {}; duzenle = false; ciz(); odak();
  }
  function odak() { var d = document.getElementById('ciDurum'); if (d) { d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' }); } }

  function kucult(dosya, bitti) {
    var url = URL.createObjectURL(dosya), im = new Image();
    im.onload = function () {
      var o = Math.min(1, KENAR / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'), x, u = '';
      c.width = Math.max(1, Math.round(im.naturalWidth * o)); c.height = Math.max(1, Math.round(im.naturalHeight * o));
      try { x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); u = c.toDataURL('image/jpeg', .82); } catch (e) {}
      URL.revokeObjectURL(url); bitti(resim(u));
    };
    im.onerror = function () { URL.revokeObjectURL(url); bitti(''); };
    im.src = url;
  }
  function fotoHata(m) { var h = document.getElementById('ciFotoHata'); if (h) { h.innerHTML = m ? ik('circle-exclamation') + '<span>' + m + '</span>' : ''; h.classList.toggle('show', !!m); } }
  function fotoCiz(aci) { var f = document.getElementById('ciFotolar'); if (f) { f.innerHTML = fotoHtml(); var i = document.getElementById('ciF-' + aci); if (i) i.focus({ preventScroll: true }); } }

  /* ?durum=yok → antrenörü olmayan üyenin gördüğü hâl */
  if (S && /[?&]durum=yok(&|$)/.test(location.search)) {
    S.innerHTML = '<div class="kutu"><div class="lib-empty show"><div class="ico">' + ik('user-tie') + '</div><h3>Henüz bir antrenörün yok</h3><p>Check-in’ini göndermek için önce bir antrenörle çalışmaya başla.</p><a class="btn btn-fit" href="antrenorler-v1.html">Antrenörlere Göz At</a></div></div>';
    S = null;
  }
  if (S) {
    S.innerHTML = '<div id="ciAna"></div><div id="ciGecmis"></div>';
    ciz();
    if (location.hash === '#gecmis') document.getElementById('gecmis').scrollIntoView();
    S.addEventListener('submit', function (e) { e.preventDefault(); if (e.target.id === 'ciForm') gonder(e.target); });
    S.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-his') || b.hasAttribute('data-agri')) { var basili = b.getAttribute('aria-pressed') === 'true'; Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === b && !basili)); }); if (b.hasAttribute('data-agri')) document.getElementById('ciAgriYer').hidden = basili || b.getAttribute('data-agri') !== 'var'; if (!duzenle) taslakYaz(formTaslagi(b.form || b.closest('form'))); }
      else if (b.hasAttribute('data-foto-kaldir')) { var a = b.getAttribute('data-foto-kaldir'); delete foto[a]; fotoHata(''); fotoCiz(a); }
      else if (b.hasAttribute('data-duzenle')) { var k = buHafta(); if (k) { duzenle = true; ciz(taslakKayittan(k)); document.getElementById('ci-kilo').focus(); } }
      else if (b.hasAttribute('data-vazgec')) { duzenle = false; foto = {}; ciz(); odak(); }
    });
    S.addEventListener('input', function (e) {
      var f = e.target.closest('form'); if (!f || e.target.type === 'file') return;
      var a = e.target.closest('[data-alan]'); if (a) hata(a, '');
      if (e.target.name === 'uyum') uyumSec(e.target);
      if (!duzenle) taslakYaz(formTaslagi(f));
    });
    /* kaydırıcı ortadaki değerde bırakılmak istenirse tek dokunuş da seçim sayılır */
    ['click', 'keyup'].forEach(function (o) { S.addEventListener(o, function (e) {
      if (e.target.name !== 'uyum' || e.target.hasAttribute('data-secildi') || (o === 'keyup' && !/^(Arrow|Home|End|Page| |Enter)/.test(e.key))) return;
      uyumSec(e.target); if (!duzenle) taslakYaz(formTaslagi(e.target.form));
    }); });
    S.addEventListener('focusout', function (e) {
      var a = e.target.name && alan(e.target.name); if (!a || !e.target.value.trim()) return;
      hata(e.target.closest('[data-alan]'), denetle(a, e.target.value).h);
    });
    S.addEventListener('change', function (e) {
      if (e.target.type !== 'file') return;
      var d = e.target.files && e.target.files[0], a = e.target.id.slice(4); if (!d) return;
      fotoHata('');
      if (d.size > DOSYA_SINIRI) return fotoHata('Bu dosya çok büyük. En fazla 25 MB olabilir.');
      kucult(d, function (u) { if (!u) return fotoHata('Bu dosya açılamadı. JPG ya da PNG bir fotoğraf seç.'); foto[a] = u; fotoCiz(a); });
    });
  }
  kutular();
  /* Başka sekmede (antrenör panelinde) yanıt yazılınca ekran yenilenmeden güncellenir; yazılmakta olan form silinmez. */
  function tazele() {
    kutular(); if (!S) return;
    if (imza() === sonDurum) return cizGecmis();
    var k = buHafta(), f = document.getElementById('ciForm');
    if (f && !k) { sonDurum = imza(); return cizGecmis(); }
    if (f && duzenle && !yanitli(k)) { sonDurum = imza(); return; }
    ciz();
  }
  kok.addEventListener('storage', function (e) { if (e.key === ANAHTAR || e.key === null) tazele(); });
  kok.addEventListener('pageshow', function (e) { if (e.persisted) tazele(); });
})(window);
