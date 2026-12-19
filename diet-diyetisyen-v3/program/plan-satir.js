/* Haftalık plan · açılır kapanır hafta, gün, öğün ve kalem satırları (madde 83). plan-kurucu.js'ten sonra yüklenir.
   Veri kaynağı plan-kurucu'nun satırlarıdır (tr[data-satir]); bu dosya onları [data-plan-akordeon] içinde ortak blok bileşeniyle
   (v3.js [data-bloklar]) gösterir ve düzenler. Kopyala, şablondan doldur, temizle, önizle, alışveriş ve özet aynı satırlarla çalışır.
   Kalem kapalı satırdır: ad + "2 adet (100 g) · 155 kcal"; açılınca tür, kalem, miktar, birim, değerler, alternatif ve geniş not. */
(function(){
  'use strict';
  var P = window.kbPlanKurucu, K = document.querySelector('[data-plan-akordeon]'); if (!P || !K) return;
  var HAFTA_GUN = function(){ return +K.getAttribute('data-hafta-gun') || 7; }, SAY = 0, GUN_AD = {}, kendi = false;
  var ACIK = { h: { 1: 1 }, g: { 1: 1 }, o: {}, k: {} };
  var TUR = [['besin', 'Besin'], ['tarif', 'Tarif'], ['recete', 'Reçetem'], ['serbest', 'Serbest kalem']], TUR_AD = { besin: 'Besin', tarif: 'Tarif', recete: 'Reçetem', serbest: 'Serbest kalem' };
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function kucuk(s){ return String(s || '').toLocaleLowerCase('tr').trim(); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }

  /* ---------- özet yazıları ---------- */
  function gunAd(g){ return GUN_AD[g] || g + '. Gün'; }
  function kalemOzet(k){ var m = [k.miktar, k.olcu].filter(Boolean).join(' '); return [m, k.kcal ? k.kcal + ' kcal' : '', k.alternatif ? 'veya ' + k.alternatif : ''].filter(Boolean).join(' · '); }
  function ogunKalemleri(g, o){ return P.satirlar().filter(function(r){ return r.getAttribute('data-deger-gun') === String(g) && r.getAttribute('data-deger-ogun') === o; }); }
  function ogunSaat(g, o){ var r = ogunKalemleri(g, o)[0]; return String((r && r.getAttribute('data-deger-saat')) || P.ogun(o).saat).replace('.', ':'); }
  function ogunOzet(g, o){ var l = ogunKalemleri(g, o), t = P.topla(l).kcal; return ogunSaat(g, o) + ' · ' + (l.length ? l.length + ' kalem · ' + P.bicim(t) + ' kcal' : 'Kalem yok'); }
  function gunOzet(g){ var l = P.gunKalemleri(g), o = {}; l.forEach(function(r){ o[r.getAttribute('data-deger-ogun')] = 1; }); return l.length ? Object.keys(o).length + ' öğün · ' + l.length + ' kalem · ' + P.bicim(P.topla(l).kcal) + ' kcal' : 'Boş'; }
  function haftaOzet(h){ var n = HAFTA_GUN(), t = 0, d = 0; for (var g = (h - 1) * n + 1; g <= h * n; g++) { var k = P.topla(P.gunKalemleri(g)).kcal; if (k) { t += k; d++; } } return n + ' gün' + (d ? ' · günde ortalama ' + P.bicim(t / d) + ' kcal' : ' · Boş'); }

  /* ---------- parçalar ---------- */
  function blok(tur, kimlik, baslik, ek, secenek){
    secenek = secenek || {};
    return '<div class="kb-blok ps-' + tur + ' is-kapali" data-ps="' + tur + '" data-ps-kim="' + esc(kimlik) + '"' + (secenek.sil ? ' data-sira' : '') + '><div class="kbl-bas">'
      + (secenek.sil ? '<button type="button" class="kb-tutamac" aria-label="Sırayı değiştir: sürükle ya da ↑/↓" title="Sürükleyerek sırala">' + ik('fa-grip-vertical') + '</button>' : secenek.ikon ? '<span class="ps-ikon">' + ik(secenek.ikon) + '</span>' : '')
      + '<div class="kbl-yazi"><span class="kbl-ozet">' + esc(baslik) + '</span><span class="kbl-ek">' + esc(ek) + '</span></div><div class="kbl-eylem">'
      + (secenek.sil ? '<button type="button" class="ia-btn danger" data-blok-sil aria-label="Sil: ' + esc(baslik) + '" title="Sil">' + ik('fa-trash') + '</button>' : '')
      + '<button type="button" class="ia-btn" data-blok-katla aria-expanded="false" aria-label="Aç: ' + esc(baslik) + '" title="Aç">' + ik('fa-chevron-down') + '</button></div></div>'
      + '<div class="kbl-govde"><input type="hidden" data-ozet-baslik value="' + esc(baslik) + '"><input type="hidden" data-ozet-ek value="' + esc(ek) + '"></div></div>';
  }
  function liste(ad, ic, sirali){ return '<div data-bloklar data-blok-ad="' + ad + '"><div class="kbl-liste"' + (sirali ? ' data-siralanir' : '') + '>' + ic + '</div></div>'; }
  function secim(alan, etiket, ops, v, o){
    o = o || {}; var id = 'ps' + (++SAY), s = ops.filter(function(x){ return String(x[0]) === String(v); })[0];
    return '<div class="frow' + (o.sinif ? ' ' + o.sinif : '') + '"><span class="flabel">' + esc(etiket) + (o.zorunlu ? ' <span class="zorunlu">*</span>' : '') + '</span><div class="kb-secim' + (s ? ' is-dolu' : '') + '" data-ps-alan="' + alan + '" data-deger="' + esc(s ? s[0] : '') + '" data-bos="Seçin"' + (o.zorunlu ? ' data-zorunlu data-zorunlu-metin="' + esc(etiket) + ' zorunlu."' : '') + '>'
      + '<button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(etiket) + '"><span class="ks-deger">' + esc(s ? s[1] : 'Seçin') + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-liste" role="listbox">'
      + ops.map(function(x){ return '<button type="button" data-deger="' + esc(x[0]) + '" data-ad="' + esc(x[1]) + '"' + (s === x ? ' class="is-sec"' : '') + '>' + esc(x[1]) + '</button>'; }).join('') + '</div></div></div>' + (o.zorunlu ? '<div class="ferr">' + ik('fa-circle-exclamation') + '<span>' + esc(etiket) + ' zorunlu.</span></div>' : '') + '</div>';
  }
  function metin(alan, etiket, v, o){
    o = o || {}; var id = 'ps' + (++SAY);
    return '<div class="frow' + (o.sinif ? ' ' + o.sinif : '') + '"><label for="' + id + '">' + esc(etiket) + (o.zorunlu ? ' <span class="zorunlu">*</span>' : '') + '</label><input class="finput' + (o.salt ? ' ps-salt' : '') + '" id="' + id + '" type="text" data-ps-alan="' + alan + '"' + (o.sayi ? ' inputmode="decimal"' : '') + ' maxlength="' + (o.boy || 120) + '"' + (o.salt ? ' readonly title="Besin kütüphanesindeki değerden hesaplanır"' : '') + (o.yer ? ' placeholder="' + esc(o.yer) + '"' : '') + (o.zorunlu ? ' data-zorunlu data-zorunlu-metin="' + esc(etiket) + ' zorunlu."' : '') + ' value="' + esc(v) + '">'
      + (o.ipucu ? '<span class="fhint">' + esc(o.ipucu) + '</span>' : '') + (o.zorunlu ? '<div class="ferr">' + ik('fa-circle-exclamation') + '<span>' + esc(etiket) + ' zorunlu.</span></div>' : '') + '</div>';
  }
  function kalemAlani(k){
    if (k.tur === 'serbest') return metin('ad', 'Kalem', k.ad, { zorunlu: 1, yer: 'Örn. Ev yapımı yoğurt' });
    var l = (k.tur === 'besin' ? P.katalog.besin : k.tur === 'tarif' ? P.katalog.tarif : P.katalog.recete()).map(function(c){ return [c.ad, c.ad]; });
    if (k.ad && !l.some(function(x){ return kucuk(x[0]) === kucuk(k.ad); })) l.unshift([k.ad, k.ad]);
    var h = secim('ad', k.tur === 'besin' ? 'Besin' : 'Tarif', l, k.ad, { zorunlu: 1 });
    return l.length ? h : h.replace(/<\/div>$/, '<span class="fhint">Reçetelerinde kayıt yok; Kalem Ekle penceresinden yeni reçete yazabilirsin.</span></div>');
  }
  function kalemGovde(k){
    var c = P.katalogBul(k.tur, k.ad), hazir = !!c && k.tur !== 'serbest', b = P.birimler(k.tur, c).slice(); if (k.birim && b.indexOf(k.birim) < 0) b.unshift(k.birim);
    var d = { sayi: 1, salt: hazir }, id = 'ps' + (++SAY);
    return '<div class="kb-iki-sutun form-grid">' + secim('tur', 'Kalem türü', TUR, k.tur, { zorunlu: 1 }) + kalemAlani(k) + '</div>'
      + '<div class="kb-uclu ps-uclu">' + metin('miktar', 'Miktar', k.miktar, { zorunlu: 1, sayi: 1, boy: 10 }) + secim('birim', 'Birim', b.map(function(x){ return [x, x]; }), k.birim, { zorunlu: 1 }) + metin('kcal', 'Enerji (kcal)', k.kcal, { sayi: 1, salt: hazir, sinif: 'ps-genis' }) + '</div>'
      + '<div class="kb-dortlu ps-dortlu">' + metin('protein', 'Protein (g)', k.protein, d) + metin('karb', 'Karb. (g)', k.karb, d) + metin('yag', 'Yağ (g)', k.yag, d) + metin('lif', 'Lif (g)', k.lif, d) + '</div>'
      + metin('alternatif', 'Alternatif', k.alternatif, { yer: 'Örn. Yulaf Ekmeği · 50 g', ipucu: 'Danışan “veya” satırı olarak görür; toplamı ilk seçenek belirler.' })
      + '<div class="frow"><label for="' + id + '">Not</label><textarea class="ftext" id="' + id + '" rows="4" maxlength="600" data-duz data-ps-alan="not" placeholder="Hazırlanışı, pişirme biçimi ya da dikkat edilecekler">' + esc(k.not) + '</textarea></div>'
      + '<div class="ps-alt"><button type="button" class="btn btn-ghost btn-sm" data-ps-is="kalem-kopyala">' + ik('fa-clone') + 'Kopyala ya da Taşı</button><button type="button" class="btn btn-ghost btn-sm" data-ps-is="kalem-tumu">' + ik('fa-calendar-week') + 'Tüm Günlere Uygula</button></div>';
  }
  function kalemBlok(tr){ var k = P.birimCoz(P.kalem(tr)); return blok('kalem', tr.getAttribute('data-satir'), k.ad || 'Yeni kalem', kalemOzet(k), { sil: 1 }); }
  function ogunGovde(g, o){
    var id = 'ps' + (++SAY), l = ogunKalemleri(g, o);
    return '<div class="kb-iki-sutun form-grid ps-ust"><div class="frow"><span class="flabel">Saat</span><div class="kb-tarih-sec" data-yalniz-saat data-dakika-adim="5" data-ps-saat data-deger="' + esc(ogunSaat(g, o).replace(':', '.')) + '" data-bos="Saat seçin"><button type="button" class="kb-tarih-btn" id="' + id + '" data-acilir="' + id + 'm" aria-expanded="false" aria-haspopup="dialog" aria-label="' + esc(P.ogun(o).ad) + ' saati">' + ik('fa-clock') + '<span class="kt-deger"></span></button><div class="pnl-menu kb-tarih-menu" id="' + id + 'm" role="dialog" aria-label="Saat seç"></div></div></div>'
      + '<div class="frow"><label for="' + id + 'k">Kalori</label><input class="finput ps-salt" id="' + id + 'k" type="text" readonly tabindex="-1" data-ps-toplam value="' + P.bicim(P.topla(l).kcal) + ' kcal"></div></div>'
      + liste('Kalem', l.map(kalemBlok).join(''), true) + '<div class="ps-alt"><button type="button" class="btn btn-ghost btn-sm" data-ps-is="kalem-ekle">' + ik('fa-plus') + 'Kalem Ekle</button></div>';
  }
  function gunGovde(g){
    var id = 'ps' + (++SAY);
    return '<div class="kb-iki-sutun form-grid ps-ust"><div class="frow"><label for="' + id + '">Gün başlığı</label><input class="finput" id="' + id + '" type="text" maxlength="60" data-ps-gun-ad value="' + esc(gunAd(g)) + '"></div><div class="frow"><label for="' + id + 'k">Günlük kalori</label><input class="finput ps-salt" id="' + id + 'k" type="text" readonly tabindex="-1" data-ps-toplam value="' + P.bicim(P.topla(P.gunKalemleri(g)).kcal) + ' kcal"></div></div>'
      + liste('Öğün', P.acikOgunler().map(function(o){ return blok('ogun', g + '|' + o.id, o.ad, ogunOzet(g, o.id), { ikon: o.ikon }); }).join(''))
      + '<div class="ps-alt"><button type="button" class="btn btn-ghost btn-sm" data-ps-is="gun-kopyala">' + ik('fa-clone') + 'Günü Kopyala</button><button type="button" class="btn btn-ghost btn-sm" data-ps-is="gun-temizle">' + ik('fa-eraser') + 'Günü Temizle</button></div>';
  }
  function gunListe(b, s){ var l = ''; for (var g = b; g <= s; g++) l += blok('gun', g, gunAd(g), gunOzet(g)); return liste('Gün', l); }

  /* ---------- aç: gövde ilk açılışta kurulur ---------- */
  function trBul(id){ return P.satirlar().filter(function(r){ return r.getAttribute('data-satir') === id; })[0] || null; }
  function bagla(kok){ if (window.kbSecimKur) window.kbSecimKur(kok); if (window.kbKur) window.kbKur(kok); if (window.kbSayaclar) window.kbSayaclar(kok); }
  function kur(B){
    if (B._psKuruldu) return; B._psKuruldu = true;
    var t = B.getAttribute('data-ps'), k = B.getAttribute('data-ps-kim'), G = B.querySelector(':scope > .kbl-govde'), n = HAFTA_GUN(), h = '';
    if (t === 'hafta') h = gunListe((k - 1) * n + 1, k * n) + '<div class="ps-alt"><button type="button" class="btn btn-ghost btn-sm" data-ps-is="hafta-kopyala">' + ik('fa-clone') + 'Haftayı Kopyala</button>' + (k * n < P.gunSayisi() ? '<button type="button" class="btn btn-ghost btn-sm" data-ps-is="hafta-uygula">' + ik('fa-arrow-right') + 'Sonraki Haftalara Uygula</button>' : '') + '</div>';
    else if (t === 'gun') h = gunGovde(+k);
    else if (t === 'ogun') h = ogunGovde(k.split('|')[0], k.split('|')[1]);
    else { var tr = trBul(k); B._tr = tr; h = tr ? kalemGovde(P.birimCoz(P.kalem(tr))) : ''; }
    G.insertAdjacentHTML('beforeend', h); bagla(G); trEsle(G);
  }
  function trEsle(kok){ $$('[data-ps="kalem"]', kok).forEach(function(b){ if (!b._tr) b._tr = trBul(b.getAttribute('data-ps-kim')); }); }
  function anahtar(B){ return { hafta: 'h', gun: 'g', ogun: 'o', kalem: 'k' }[B.getAttribute('data-ps')]; }
  function ac(B, acik){
    if (acik) kur(B); B.classList.toggle('is-kapali', !acik);
    var d = B.querySelector(':scope > .kbl-bas [data-blok-katla]'), ad = B.querySelector(':scope > .kbl-bas .kbl-ozet').textContent; if (d) { d.setAttribute('aria-expanded', acik ? 'true' : 'false'); d.title = acik ? 'Kapat' : 'Aç'; d.setAttribute('aria-label', d.title + ': ' + ad); }
    var m = ACIK[anahtar(B)], kim = B.getAttribute('data-ps-kim'); m[kim] = acik ? 1 : 0;
  }
  /* açıp kapatmayı bu dosya yapar: ortak bileşen de aynı tıklamayı dinlediği için olay burada durur */
  K.addEventListener('click', function(e){
    var b = e.target.closest('.kb-blok[data-ps]'); if (!b) return;
    var bas = e.target.closest('.kbl-bas'); if (!bas || bas.parentNode !== b) return;
    if (e.target.closest('[data-blok-katla]') || !e.target.closest('button,input,textarea,a,label,.kb-secim')) { e.stopPropagation(); ac(b, b.classList.contains('is-kapali')); }
  }, true);

  /* ---------- çiz ---------- */
  function ciz(){
    var n = P.gunSayisi(), hg = HAFTA_GUN(), hs = Math.ceil(n / hg), h = '';
    if (hs > 1) { for (var i = 1; i <= hs; i++) h += blok('hafta', i, 'Hafta ' + i, haftaOzet(i)); h = liste('Hafta', h); } else h = gunListe(1, n);
    K.innerHTML = h; bagla(K); acikYenile(K);
  }
  function acikYenile(kok){ ['hafta', 'gun', 'ogun', 'kalem'].forEach(function(t){ $$('[data-ps="' + t + '"]', kok).forEach(function(b){ if (ACIK[anahtar(b)][b.getAttribute('data-ps-kim')]) ac(b, true); }); }); }

  /* ---------- özetleri tazele (yapı değişmeden) ---------- */
  function ozetYaz(B, ek, baslik){
    var G = B.querySelector(':scope > .kbl-govde'), y = B.querySelector(':scope > .kbl-bas .kbl-yazi'), e = G.querySelector(':scope > [data-ozet-ek]'), b = G.querySelector(':scope > [data-ozet-baslik]');
    if (e) e.value = ek; y.querySelector('.kbl-ek').textContent = ek; if (baslik != null) { if (b) b.value = baslik; y.querySelector('.kbl-ozet').textContent = baslik; }
  }
  function ustleriYaz(){
    $$('[data-ps="ogun"]', K).forEach(function(B){ var p = B.getAttribute('data-ps-kim').split('|'); ozetYaz(B, ogunOzet(p[0], p[1])); toplam(B, ogunKalemleri(p[0], p[1])); });
    $$('[data-ps="gun"]', K).forEach(function(B){ var g = B.getAttribute('data-ps-kim'); ozetYaz(B, gunOzet(g), gunAd(g)); toplam(B, P.gunKalemleri(g)); });
    $$('[data-ps="hafta"]', K).forEach(function(B){ ozetYaz(B, haftaOzet(+B.getAttribute('data-ps-kim'))); });
  }
  function toplam(B, l){ var i = B.querySelector(':scope > .kbl-govde > .ps-ust [data-ps-toplam]'); if (i) i.value = P.bicim(P.topla(l).kcal) + ' kcal'; }
  function degisti(){ ustleriYaz(); P.ozetCiz(); }

  /* ---------- kalem düzenleme ---------- */
  function alan(B, a){ return B.querySelector('[data-ps-alan="' + a + '"]'); }
  function kalemYaz(B, a, v){
    var tr = B._tr; if (!tr) return; var k = P.birimCoz(P.kalem(tr)), yenile = false;
    if (a === 'tur' && v !== k.tur) { k.tur = v; if (v !== 'serbest' && !P.katalogBul(v, k.ad)) k.ad = ''; yenile = true; }
    else if (a === 'ad' && k.tur !== 'serbest') { k.ad = v; var c0 = P.katalogBul(k.tur, v); if (c0) { var bl = P.birimler(k.tur, c0); if (bl.indexOf(k.birim) < 0) { k.birim = bl[0]; k.miktar = P.bicim(c0.vars || 1, 1); } } yenile = true; }
    else k[a] = v;
    if (a === 'birim') k.olcu = v;
    var c = k.tur === 'serbest' ? null : P.katalogBul(k.tur, k.ad);
    if (c && /^(tur|ad|miktar|birim)$/.test(a)) {
      var d = P.hesapla(k.tur, c, k.miktar, k.birim); k.olcu = d.olcu; k.kcal = P.bicim(d.kcal); ['protein', 'karb', 'yag', 'lif'].forEach(function(x){ k[x] = P.bicim(d[x], 1); });
      if (!yenile) ['kcal', 'protein', 'karb', 'yag', 'lif'].forEach(function(x){ var i = alan(B, x); if (i) i.value = k[x]; });
    }
    P.satirYaz(tr, k);
    if (yenile) { var G = B.querySelector(':scope > .kbl-govde'); $$(':scope > :not([type="hidden"])', G).forEach(function(x){ x.remove(); }); G.insertAdjacentHTML('beforeend', kalemGovde(k)); bagla(G); var s = alan(B, a); if (s) { var bt = s.querySelector('button') || s; bt.focus({ preventScroll: true }); } }
    ozetYaz(B, kalemOzet(k), k.ad || 'Yeni kalem'); degisti();
  }
  K.addEventListener('input', function(e){
    var i = e.target, B = i.closest('.kb-blok'); if (!B) return;
    if (i.matches('input[data-ps-alan], textarea[data-ps-alan]')) {
      if (i.hasAttribute('inputmode')) { var v = i.value.replace(/[^\d.,]/g, ''); if (v !== i.value) i.value = v; }
      kalemYaz(B, i.getAttribute('data-ps-alan'), i.value);
    }
    else if (i.matches('[data-ps-gun-ad]')) { var g = B.getAttribute('data-ps-kim'); GUN_AD[g] = i.value.trim() && i.value.trim() !== g + '. Gün' ? i.value.trim() : ''; ozetYaz(B, gunOzet(g), gunAd(g)); }
  }, true);
  K.addEventListener('kb-secim', function(e){ var s = e.target; if (s.matches('.kb-secim[data-ps-alan]')) kalemYaz(s.closest('.kb-blok'), s.getAttribute('data-ps-alan'), s.dataset.deger); }, true);
  K.addEventListener('kb-tarih', function(e){
    var s = e.target.closest('[data-ps-saat]'); if (!s || window.kbKuruluyor) return; var p = s.closest('.kb-blok').getAttribute('data-ps-kim').split('|'), v = String(s.value || (e.detail && e.detail.deger) || '').replace('.', ':'); if (!/^\d{1,2}:\d{2}$/.test(v)) return;
    var l = ogunKalemleri(p[0], p[1]); l.forEach(function(r){ var k = P.birimCoz(P.kalem(r)); k.saat = v; P.satirYaz(r, k); });
    if (l.length) degisti(); else bildir('Saat, öğüne kalem eklenince kaydolur. Bütün günlerin saati için Öğün Düzeni’ni kullan.', null, 'bilgi');
  }, true);

  /* ---------- sıralama, silme, geri alma: bloklar satırlara yazılır ---------- */
  K.addEventListener('kb-blok', function(e){
    var B = e.target.closest('[data-ps="ogun"]'); if (!B) return;
    var p = B.getAttribute('data-ps-kim').split('|'), tb = P.L.querySelector('tbody[data-satirlar]'), yeni = $$('[data-ps="kalem"]', e.target).map(function(b){ return b._tr; }).filter(Boolean), eski = ogunKalemleri(p[0], p[1]);
    var isaret = document.createComment('yer'); if (eski[0]) tb.insertBefore(isaret, eski[0]); else tb.appendChild(isaret);
    eski.forEach(function(r){ if (yeni.indexOf(r) < 0) r.remove(); }); yeni.forEach(function(r){ tb.insertBefore(r, isaret); }); isaret.remove();
    degisti();
  }, true);

  /* ---------- düğmeler ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-ps-is]'); if (!b) return; var t = b.getAttribute('data-ps-is'), B = b.closest('.kb-blok'), kim = B ? B.getAttribute('data-ps-kim') : '';
    if (t === 'hafta-kopyala') P.haftaAc(+kim); else if (t === 'hafta-uygula') P.haftaUygula(+kim);
    else if (t === 'kalem-ekle') { var p = kim.split('|'); ACIK.o[kim] = 1; panoAc(p[0] || ilkAcikGun(), p[1] || 'kahvalti'); }
    else if (t === 'gun-kopyala') P.kopyaAc(+kim); else if (t === 'gun-temizle') P.temizle(kim);
    else if (t === 'kalem-kopyala') P.kopyaAc(null, B._tr); else if (t === 'kalem-tumu') P.tumGunlere(B._tr);
    else if (t === 'hepsini-kapat') { ACIK.g = {}; ACIK.o = {}; ACIK.k = {}; $$('.kb-blok[data-ps]:not([data-ps="hafta"])', K).forEach(function(x){ ac(x, false); }); }
  });
  function ilkAcikGun(){ var b = K.querySelector('[data-ps="gun"]:not(.is-kapali)'); return b ? b.getAttribute('data-ps-kim') : '1'; }

  /* ---------- kalem ekleme penceresi: Besin Kütüphanesi · Tarif ve Reçete · Serbest Kalem ---------- */
  function sec(S, v){ if (!S) return; var o = $$('.kb-secim-liste button[data-deger]', S).filter(function(x){ return x.getAttribute('data-deger') === String(v); })[0]; if (!o) return; S.dataset.deger = v; S.classList.add('is-dolu'); $$('.kb-secim-liste button[data-deger]', S).forEach(function(x){ x.classList.toggle('is-sec', x === o); }); S.querySelector('.ks-deger').textContent = o.getAttribute('data-ad'); }
  function panoAc(g, o){
    var t = document.getElementById('psEkle'); if (!t) { t = document.createElement('template'); t.id = 'psEkle'; t.setAttribute('data-baslik', 'Kalem Ekle'); t.innerHTML = '<div data-ps-pano-yer></div>'; document.body.appendChild(t); }
    window.kbAc('psEkle', 'pencere', function(k){ k.querySelector('[data-ps-pano-yer]').appendChild(P.pano); P.pano.hidden = false; sec(P.pano.querySelector('[data-plan-hedef-gun]'), g); sec(P.pano.querySelector('[data-plan-hedef-ogun]'), o); });
  }
  /* ekleme yapılan gün ve öğün açık gelsin */
  document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-pk="besin-ekle"],[data-pk="tarif-ekle"],[data-pk="tarif-kaydet"],[data-pk="serbest-ekle"]'); if (!b || !P.pano) return; var g = P.pano.querySelector('[data-plan-hedef-gun]').dataset.deger, o = P.pano.querySelector('[data-plan-hedef-ogun]').dataset.deger; ACIK.h[Math.ceil(g / HAFTA_GUN())] = 1; ACIK.g[g] = 1; ACIK.o[g + '|' + o] = 1; }, true);

  /* ---------- dışarıdan değişiklik (kopyala, şablon, temizle, geri al, süre) ---------- */
  var bekle; function yeniden(){ clearTimeout(bekle); bekle = setTimeout(ciz, 0); }
  P.L.addEventListener('kb-liste-yenile', yeniden);

  /* ---------- kayıt biçimi (program-sozlesme.md · Diet gunler): sayı sayı olarak, bilinmeyen null; kapalı öğünün kalemleri gün içinde ayrı durur ---------- */
  function say(v){ return String(v == null ? '' : v).trim() === '' ? null : P.sayi(v); }
  function yazi(v){ return typeof v === 'number' ? P.bicim(v, 2).replace(/\./g, '') : v == null ? '' : String(v); }
  function kalemCikar(r){
    var k = P.birimCoz(P.kalem(r)), duz = /^\d+([.,]\d+)?$/.test(k.miktar);
    return { tur: k.tur, ad: k.ad, miktar: duz ? say(k.miktar) : null, olcu: duz ? k.olcu : [k.miktar, k.olcu].filter(Boolean).join(' '), kcal: say(k.kcal), protein: say(k.protein), karb: say(k.karb), yag: say(k.yag), lif: say(k.lif), alternatif: k.alternatif, not: k.not };
  }
  function cikar(){
    var n = P.gunSayisi(), l = [];
    for (var g = 1; g <= n; g++) {
      var d = { gun: g, baslik: gunAd(g), ogunler: [] }, kap = [];
      P.ogunler.forEach(function(o){ var s = ogunKalemleri(g, o.id).filter(function(r){ return P.kalem(r).ad; }); if (s.length) (o.acik ? d.ogunler : kap).push({ ogun: o.id, saat: ogunSaat(g, o.id), kalemler: s.map(kalemCikar) }); });
      if (kap.length) d.kapali_ogunler = kap; l.push(d);
    }
    return l;
  }
  function duzen(){ return P.ogunler.map(function(o){ return { ogun: o.id, saat: o.saat, acik: o.acik }; }); }
  function yukle(l, duz){
    if (!Array.isArray(l)) return; P.satirlar().forEach(function(r){ r.remove(); }); GUN_AD = {};
    (Array.isArray(duz) ? duz : []).forEach(function(x){ P.ogunler.forEach(function(o){ if (o.id === x.ogun) { if (/^\d{2}:\d{2}$/.test(x.saat)) o.saat = x.saat; o.acik = !!x.acik; } }); });
    l.forEach(function(d, i){
      var g = +d.gun || i + 1; if (d.baslik && d.baslik !== g + '. Gün') GUN_AD[g] = String(d.baslik).slice(0, 60);
      (d.ogunler || []).concat(d.kapali_ogunler || []).forEach(function(o){ var id = o.ogun === 'ara' ? 'ara1' : o.ogun; if (!P.ogunler.some(function(x){ return x.id === id; })) return;
        (o.kalemler || []).forEach(function(x){ P.satirEkle({ gun: String(g), ogun: id, saat: String(o.saat || ''), tur: TUR_AD[x.tur] ? x.tur : 'serbest', ad: yazi(x.ad), miktar: yazi(x.miktar), birim: '', olcu: yazi(x.olcu), kcal: yazi(x.kcal), protein: yazi(x.protein), karb: yazi(x.karb), yag: yazi(x.yag), lif: yazi(x.lif), alternatif: yazi(x.alternatif), not: yazi(x.not) }); }); });
    });
    P.satirlar().forEach(function(r){ P.satirYaz(r, P.birimCoz(P.kalem(r))); }); P.yenile(true); ciz();
  }
  $$('tbody[data-satirlar] tr[data-satir]', P.L).forEach(function(r){ P.satirYaz(r, P.birimCoz(P.kalem(r))); });
  if (P.pano) { P.pano.hidden = true; }
  window.kbPlanSatir = { ciz: ciz, cikar: cikar, duzen: duzen, yukle: yukle, panoAc: panoAc };
  ciz();
})();
