/* Diyetisyen paneli · Beslenme planı oluşturucu (sayfaya özel; çekirdek değil) · 2026-12-16 tur 2
   Canlı karşılık: DadaDiet public/assets/diet-public/js/v2/sayfa/panel-b-olustur-canli.js (beslenme-planlari/yeni, /{plan}).
   Kalem listesi çekirdeğin satır çekmecesidir ([data-satir-form="sfKalem"]); bu dosya yalnız canlıdaki plan araçlarını ekler:
   - Öğün düzeni (öğün saati, açık/kapalı) · Gün/öğün kopyala (kaynak plan/şablon, hedef günler, üzerine yaz/yanına ekle)
   - Kalem: başka güne/öğüne kopyala ya da taşı · tüm günlere uygula · günü temizle
   - Şablondan doldur (kendi şablonlarım + hazır şablonlar; bütün plan ya da tek gün) · Şablon olarak kaydet
   - Önizle (danışanın Beslenme Planım görünümü) · Alışveriş listesi (reyona göre, kopyala) · PDF / Yazdır
   - Kalem değeri katalogdan: besin (100 g ya da porsiyon başı), tarif/reçete (porsiyon başı); serbest kalemde elle
   - Gün toplamları (kcal, sapma, P/K/Y/lif), en çok katkı veren kalemler, makro ve öğün dağılımı, plan uyarıları
   - Öğüne ekle panosu (Yemekler · Besin Kütüphanesi · Serbest) · Danışana gönder denetimi (danışan, boş gün, makro %100)
   Katalog değerleri Besin Kütüphanesi (besinler.html) ve bu sayfalardaki kalem satırlarıyla aynıdır. */
(function(){
  'use strict';
  var L = document.querySelector('[data-satir-form="sfKalem"]'); if (!L) return;
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function sayi(v){ if (v == null || v === '') return 0; var s = String(v).trim(); if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.'); var n = parseFloat(s); return isNaN(n) ? 0 : n; }
  function bicim(n, b){ return (Math.round(n * Math.pow(10, b || 0)) / Math.pow(10, b || 0)).toLocaleString('tr-TR', { maximumFractionDigits: b || 0 }); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function kucuk(s){ return String(s || '').toLocaleLowerCase('tr'); }

  /* ---------- katalog (Besin Kütüphanesi + Dada Gastro tarifleri) ---------- */
  var BESIN = [
    { ad: 'Yulaf (beyaz)', grup: 'Tahıllar', kcal: 351, p: 12.5, k: 60, y: 6.75, lif: 12.2, vars: 40 },
    { ad: 'Tam Buğday Ekmeği', grup: 'Tahıllar', kcal: 258, p: 9, k: 44, y: 3.4, lif: 4.9, vars: 50 },
    { ad: 'Kinoa (pişmiş)', grup: 'Tahıllar', kcal: 120, p: 4.4, k: 21.3, y: 1.93, lif: 2.8, vars: 150 },
    { ad: 'Tavuk Göğsü (ızgara)', grup: 'Et & Tavuk', kcal: 151, p: 27.5, k: 0, y: 3.33, lif: 0, vars: 120 },
    { ad: 'Füme Somon', grup: 'Balık & Deniz', porsiyon: 'kupa (ABD, 240 ml)', kcal: 117, p: 18.3, k: 0, y: 4.3, lif: 0, vars: 1 },
    { ad: 'Badem', grup: 'Kuruyemiş', kcal: 579, p: 21, k: 21.5, y: 50, lif: 12.5, vars: 20 },
    { ad: 'Avokado', grup: 'Meyveler', kcal: 143, p: 1.9, k: 8, y: 13, lif: 9.7, vars: 50 },
    { ad: 'Elma (Gala)', grup: 'Meyveler', kcal: 58, p: 0.27, k: 15.3, y: 0.13, lif: 1.9, vars: 150 },
    { ad: 'Mercimek (haşlanmış)', grup: 'Baklagiller', kcal: 116, p: 9, k: 20, y: 0.4, lif: 7.9, vars: 150 },
    { ad: 'Acı Bakla (lupin · haşlanmış)', grup: 'Baklagiller', kcal: 119, p: 15.6, k: 9.9, y: 2.9, lif: 2.8, vars: 100 },
    { ad: 'Meyveli Yoğurt (yağsız)', grup: 'Süt Ürünleri & Yumurta', porsiyon: 'kupa (ABD, 240 ml)', kcal: 95, p: 4.4, k: 19, y: 0.2, lif: 0, vars: 1 },
    { ad: 'Acur Turşusu', grup: 'Sebzeler', kcal: 13, p: 0.6, k: 2.3, y: 0.1, lif: 2.4, vars: 50 },
    { ad: 'Yumurta (haşlanmış)', grup: 'Süt Ürünleri & Yumurta', porsiyon: 'adet', gram: 50, kcal: 155, p: 12.6, k: 1.1, y: 10.6, lif: 0, vars: 2 }
  ];
  var TARIF = [
    { ad: 'Mercimek Çorbası', kategori: 'corba', kcal: 180, p: 9, k: 28, y: 4, lif: 6, malzemeler: ['40 g Kırmızı mercimek', '20 g Soğan', '15 g Havuç', '5 g Zeytinyağı', 'Tuz, kimyon'] },
    { ad: 'Menemen', kategori: 'kahvaltilik', kcal: 210, p: 12, k: 9, y: 14, lif: 2, malzemeler: ['100 g Yumurta', '80 g Domates', '30 g Sivri biber', '5 g Zeytinyağı'] },
    { ad: 'Ton Balıklı Salata', kategori: 'salata', kcal: 260, p: 22, k: 12, y: 14, lif: 4, malzemeler: ['80 g Ton balığı', '60 g Marul', '50 g Domates', '10 g Zeytinyağı', 'Limon'] },
    { ad: 'Yulaf Lapası', kategori: 'kahvaltilik', kcal: 230, p: 9, k: 36, y: 6, lif: 5, malzemeler: ['40 g Yulaf', '150 ml Süt', '50 g Muz', 'Tarçın'] }
  ];
  var KATEGORI = { kahvaltilik: 'Kahvaltılık', corba: 'Çorba', 'ana-yemek': 'Ana yemek', salata: 'Salata', 'ara-ogun': 'Ara öğün', tatli: 'Tatlı', icecek: 'İçecek' };
  var RKEY = 'ddDytReceteler', SKEY = 'ddDytSablonlar';
  function oku(k){ try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } }
  function sakla(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function receteler(){ return oku(RKEY); }
  function katalogBul(tur, ad){
    var a = kucuk(ad).trim(); if (!a) return null;
    function bul(l){ return l.filter(function(x){ return kucuk(x.ad) === a; })[0] || null; }
    if (tur === 'besin') return bul(BESIN); if (tur === 'tarif') return bul(TARIF); if (tur === 'recete') return bul(receteler());
    if (!tur) { var b = bul(BESIN); if (b) return { tur: 'besin', c: b }; b = bul(TARIF); if (b) return { tur: 'tarif', c: b }; b = bul(receteler()); if (b) return { tur: 'recete', c: b }; }
    return null;
  }
  /* kalem değeri (canlı kalemDeger): besin temel miktar başına, tarif/reçete porsiyon başına; serbest kalemin kendisi */
  function birimler(tur, c){
    if (tur === 'tarif' || tur === 'recete') return ['porsiyon'];
    if (tur === 'besin' && c) return c.porsiyon && c.gram ? [c.porsiyon, 'g'] : [c.porsiyon || 'g'];
    return ['g', 'ml', 'adet', 'porsiyon', 'dilim', 'yemek kaşığı', 'tatlı kaşığı', 'çay kaşığı', 'su bardağı', 'kâse', 'avuç'];
  }
  /* eski kayıt: miktar ve ölçü tek yazıda olabilir ("2 dilim"), ölçüde gram açıklaması durabilir ("adet (100 g)") */
  function birimCoz(k){
    var o = String(k.olcu || '').trim(), m = String(k.miktar || '').trim(), r;
    if (!m && (r = o.match(/^(\d+(?:[.,/]\d+)?)\s*(.+)$/))) { m = r[1]; o = r[2]; }
    else if (m && (r = o.match(/^1\s+(\D.*)$/))) o = r[1];
    k.miktar = m; if (!k.birim) k.birim = o.replace(/\s*\([\d.,]+ g\)$/, '') || (k.ad ? 'porsiyon' : ''); if (!k.olcu || r) k.olcu = o;
    return k;
  }
  function hesapla(tur, c, miktar, birim){
    var m = sayi(miktar); if (!c) return null;
    if (tur === 'besin') {
      var f, olcu;
      if (birim === 'g' && c.porsiyon && c.gram) { f = m / 100; olcu = 'g'; }
      else if (c.porsiyon && c.gram) { f = m * c.gram / 100; olcu = c.porsiyon + ' (' + bicim(m * c.gram) + ' g)'; }
      else if (c.porsiyon) { f = m; olcu = c.porsiyon; }
      else { f = m / 100; olcu = 'g'; }
      return { olcu: olcu, kcal: c.kcal * f, protein: c.p * f, karb: c.k * f, yag: c.y * f, lif: c.lif * f };
    }
    return { olcu: 'porsiyon', kcal: c.kcal * m, protein: (c.p || 0) * m, karb: (c.k || 0) * m, yag: (c.y || 0) * m, lif: (c.lif || 0) * m };
  }

  /* ---------- öğün düzeni ---------- */
  var OGUN = [
    { id: 'kahvalti', ad: 'Kahvaltı', saat: '08:00', ikon: 'fa-mug-hot', acik: true },
    { id: 'ara1', ad: 'Ara öğün · 1', saat: '10:30', ikon: 'fa-apple-whole', acik: true },
    { id: 'ogle', ad: 'Öğle', saat: '13:00', ikon: 'fa-bowl-food', acik: true },
    { id: 'ara2', ad: 'Ara öğün · 2', saat: '16:00', ikon: 'fa-apple-whole', acik: true },
    { id: 'aksam', ad: 'Akşam', saat: '19:00', ikon: 'fa-utensils', acik: true }
  ];
  function ogun(id){ return OGUN.filter(function(o){ return o.id === id; })[0] || { id: id, ad: id, saat: '', acik: true }; }
  function acikOgunler(){ return OGUN.filter(function(o){ return o.acik; }); }
  var TUR_AD = { besin: 'Besin', tarif: 'Tarif', recete: 'Reçetem', serbest: 'Serbest kalem' };

  /* ---------- plan alanları ---------- */
  function alan(ids){ for (var i = 0; i < ids.length; i++) { var el = document.querySelector('[data-alan-id="' + ids[i] + '"]'); if (el) return el; } return null; }
  var hedefEl = alan(['hedef-kalori-kcal-gun', 'hedef-kcal', 'ozel_hedef-kcal']);
  var makroEl = { p: alan(['protein', 'makro-p', 'ozel_makro-p']), k: alan(['karb', 'makro-k', 'ozel_makro-k']), y: alan(['yag', 'makro-y', 'ozel_makro-y']) };
  var adEl = alan(['plan-adi', 'program-adi']) || document.querySelector('[data-form] [data-kayit-adi]');
  if (new URLSearchParams(location.search).get('yeni') === '1') [[hedefEl, 1600], [makroEl.p, 30], [makroEl.k, 40], [makroEl.y, 30]].forEach(function(x){ if (x[0] && !x[0].value) x[0].value = x[1]; }); /* yeni planda varsayılan hedef ve dağılım (canlıdaki gibi) */
  function hedef(){ return sayi(hedefEl && hedefEl.value) || 1600; }
  function makro(){ return { p: sayi(makroEl.p && makroEl.p.value) || 0, k: sayi(makroEl.k && makroEl.k.value) || 0, y: sayi(makroEl.y && makroEl.y.value) || 0 }; }
  function sureSecim(){ var b = document.querySelector('.kb-secim-btn[aria-label="Plan süresi"]'); return b ? b.closest('.kb-secim') : null; }
  function gunSayisi(){ var s = sureSecim(), n = s ? sayi(s.dataset.deger) : 0; if (!n) n = sayi(L.getAttribute('data-gun-sayisi')) || 7; return n; }
  function planAd(){ if (adEl && adEl.value.trim()) return adEl.value.trim(); var b = document.querySelector('.kb-secim-btn[aria-label="Plan şablonu"]'), l = b && b.querySelector('.ks-deger'), s = b && b.closest('.kb-secim'); return (s && s.dataset.deger && l) ? l.textContent.trim() : 'Adsız plan'; }
  function danisanAd(){ var b = document.querySelector('.kb-secim-btn[aria-label="Danışan"]'), s = b && b.closest('.kb-secim'); if (!s) return ''; var d = s.dataset.deger; if (!d || d === 'danisan-sec' || d === 'kayit') return ''; var l = s.querySelector('.ks-deger'); return l ? l.textContent.trim() : ''; }
  function gunAd(g){ return g + '. gün'; }

  /* ---------- satırlar ---------- */
  function tbody(){ return L.querySelector('tbody[data-satirlar]'); }
  function satirlar(){ return $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.dataset.durum !== 'cop'; }); }
  var ALANLAR = ['gun', 'ogun', 'saat', 'tur', 'ad', 'miktar', 'birim', 'olcu', 'kcal', 'protein', 'karb', 'yag', 'lif', 'alternatif', 'not'];
  function kalem(tr){ var k = {}; ALANLAR.forEach(function(a){ k[a] = tr.getAttribute('data-deger-' + a) || ''; }); return k; }
  function deger(k){ return { kcal: sayi(k.kcal), protein: sayi(k.protein), karb: sayi(k.karb), yag: sayi(k.yag), lif: sayi(k.lif) }; }
  function gorunen(a, v){
    if (a === 'gun') return v ? gunAd(v) : '—';
    if (a === 'ogun') return v ? ogun(v).ad : '—';
    if (a === 'tur') return TUR_AD[v] || v || '—';
    return v === '' || v == null ? '—' : v;
  }
  var ORNEK = (function(){ var on = L.querySelector('template[data-satir-ornek]'), tr = (on && on.content.querySelector('tr')) || L.querySelector('tbody[data-satirlar] tr[data-satir]'); return tr ? tr.cloneNode(true) : null; })(); /* satırlar silinse de yeni satır kalıbı kalsın */
  function kaynakSatir(){ return ORNEK; }
  var SAY = 0;
  function satirYaz(tr, k){
    ALANLAR.forEach(function(a){ tr.setAttribute('data-deger-' + a, k[a] == null ? '' : String(k[a])); $$('[data-hucre="' + a + '"]', tr).forEach(function(h){ var g = gorunen(a, k[a]); h.textContent = g; h.title = g; }); });
    tr.setAttribute('data-suz', k.gun || '');
    tr.setAttribute('data-baslik', k.ad || 'Kalem');
    tr.setAttribute('data-ara', [k.ad, TUR_AD[k.tur], gorunen('gun', k.gun), gorunen('ogun', k.ogun), k.miktar, k.olcu, k.kcal, k.alternatif].filter(Boolean).join(' '));
    $$('.kb-onay-kutu', tr).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + (k.ad || 'kalem')); });
  }
  function satirEkle(k, once){
    var tb = tbody(), kay = kaynakSatir(); if (!tb || !kay) return null;
    var tr = kay.cloneNode(true);
    Array.prototype.slice.call(tr.attributes).forEach(function(a){ if (/^data-deger-/.test(a.name)) tr.removeAttribute(a.name); });
    tr.setAttribute('data-satir', 'pk-' + Date.now() + '-' + (++SAY)); tr.setAttribute('data-durum', 'aktif'); tr.setAttribute('data-sf-yeni', ''); tr.hidden = false;
    tr.classList.remove('is-sec', 'is-secili'); $$('.kb-onay-kutu', tr).forEach(function(x){ x.checked = false; });
    if (L.hasAttribute('data-sirali')) {
      tr.setAttribute('data-sira', '');
      if (!tr.querySelector('.kb-tutamac')) { var h = tr.querySelector('td.kb-ana .rcp-cell') || tr.querySelector('td.kb-ana'); if (h) { var b = document.createElement('button'); b.type = 'button'; b.className = 'kb-tutamac'; b.setAttribute('aria-label', 'Sırayı değiştir: sürükleyin ya da ↑/↓'); b.title = 'Sürükleyerek sırala'; b.innerHTML = ik('fa-grip-vertical'); h.insertBefore(b, h.firstChild); } }
    }
    satirYaz(tr, k);
    if (once) tb.insertBefore(tr, once.nextSibling); else tb.appendChild(tr);
    return tr;
  }
  function yenile(sessiz){
    var n = satirlar().length;
    $$('.chip[data-sekme="hepsi"] .ch-cnt', L).forEach(function(c){ c.textContent = n.toLocaleString('tr'); });
    $$('tbody[data-durum-goster="bos"]', L).forEach(function(x){ x.hidden = n > 0; });
    if (n) $$('tr.kb-bos-satir', L).forEach(function(x){ x.hidden = true; });
    L.dispatchEvent(new CustomEvent('kb-liste-yenile'));
    if (window.kbSutunSinifla) { var t = L.querySelector('table.ptable'); if (t) window.kbSutunSinifla(t); }
    if (!sessiz) L.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: '' } })); /* sayfa formu: kaydedilmemiş */
    ozetCiz();
  }
  var GRUP = null; /* özet çizilirken satırlar bir kez güne bölünür; uzun planda her gün için bütün satırlar taranmaz */
  function gunKalemleri(g){ if (GRUP) return (GRUP[g] || []).slice(); var a = acikOgunler().map(function(o){ return o.id; }); return satirlar().filter(function(r){ return r.getAttribute('data-deger-gun') === String(g) && a.indexOf(r.getAttribute('data-deger-ogun')) > -1; }); }
  function topla(trs){ return trs.reduce(function(t, r){ var d = deger(kalem(r)); Object.keys(t).forEach(function(a){ t[a] += d[a]; }); return t; }, { kcal: 0, protein: 0, karb: 0, yag: 0, lif: 0 }); }
  function sapma(kcal, h){
    if (!kcal || !h) return { durum: '', etiket: '—', sinif: 'off' };
    var d = (kcal - h) / h, y = Math.round(Math.abs(d) * 100), a = Math.abs(d);
    var durum = a <= 0.05 ? 'Hedefte' : a <= 0.15 ? 'Sınırda' : 'Sapma';
    return { durum: durum, etiket: (y === 0 ? '%0' : (d > 0 ? '+%' : '−%') + y), sinif: a <= 0.05 ? 'ok' : a <= 0.15 ? 'wait' : 'warm' };
  }

  /* ---------- şablon (template) yardımcıları ---------- */
  function sablon(id, baslik, alt, govde, alt_){
    var t = document.getElementById(id);
    if (!t) { t = document.createElement('template'); t.id = id; document.body.appendChild(t); }
    t.setAttribute('data-baslik', baslik); t.setAttribute('data-alt', alt || '');
    t.innerHTML = govde + (alt_ ? '<div class="kb-kap-alt-cubuk">' + alt_ + '</div>' : '');
    return t;
  }
  function secim(alanAd, etiket, ops, v, tam){
    var id = 'pk' + alanAd + (++SAY), sec = ops.filter(function(o){ return String(o[0]) === String(v); })[0];
    return '<div class="frow' + (tam ? ' kb-tam' : '') + '"><span class="flabel">' + esc(etiket) + '</span><div class="kb-secim' + (sec ? ' is-dolu' : '') + '" data-pk-alan="' + alanAd + '" data-deger="' + esc(sec ? sec[0] : '') + '" data-bos="Seçin">'
      + '<button type="button" class="kb-secim-btn" data-acilir="' + id + 'm" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(etiket) + '"><span class="ks-deger">' + esc(sec ? sec[1] : 'Seçin') + '</span>' + ik('fa-chevron-down') + '</button>'
      + '<div class="pnl-menu kb-secim-menu" id="' + id + 'm"><div class="kb-secim-liste" role="listbox">' + ops.map(function(o){ return '<button type="button" data-deger="' + esc(o[0]) + '" data-ad="' + esc(o[1]) + '"' + (sec && sec[0] === o[0] ? ' class="is-sec"' : '') + '>' + esc(o[1]) + '</button>'; }).join('') + '</div></div></div></div>';
  }
  function secenekler(ad, tip, ops, v){ /* ops: [[değer, ad, alt?]] */
    return '<div class="kb-secenek-grup" role="group">' + ops.map(function(o){ var on = tip === 'checkbox' ? (v || []).indexOf(String(o[0])) > -1 : String(o[0]) === String(v); return '<label class="kb-secenek"><input type="' + tip + '" name="' + ad + '" value="' + esc(o[0]) + '"' + (on ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div>';
  }
  function kapDeger(k, a){ var s = k.querySelector('[data-pk-alan="' + a + '"]'); return s ? (s.dataset.deger || '') : ''; }
  function kapRadyo(k, ad){ var r = k.querySelector('input[name="' + ad + '"]:checked'); return r ? r.value : ''; }
  function kapKutular(k, ad){ return $$('input[name="' + ad + '"]:checked', k).map(function(x){ return x.value; }); }
  function acik(){ return document.querySelector('.kb-cekmece.open, .kb-pencere.open'); }
  function gunOps(etiketli){ var n = gunSayisi(), l = []; for (var g = 1; g <= n; g++) { var t = topla(gunKalemleri(g)).kcal; l.push([String(g), gunAd(g) + (etiketli ? ' (' + bicim(t) + ' kcal)' : '')]); } return l; }
  function ogunOps(){ return acikOgunler().map(function(o){ return [o.id, o.ad + ' · ' + o.saat.replace(':', '.')]; }); }

  /* ---------- öğün düzeni ---------- */
  function ogunAc(){
    var g = '<div class="kb-bant bilgi">' + ik('fa-circle-info') + '<span>Kapalı öğün bu planda gösterilmez; kalemleri silinmez, günün toplamına girmez. Saat, o gün için ayrı saat yazılmamış kalemlerde geçerlidir.</span></div><div class="form-grid kb-iki-sutun">'
      + OGUN.map(function(o, i){
        return '<div class="frow"><label for="pkOgunSaat' + i + '">' + ik(o.ikon) + ' ' + esc(o.ad) + ' saati</label><div class="kb-tarih-sec" data-yalniz-saat data-dakika-adim="5" data-vazgec data-pk-ogun-saat="' + o.id + '" data-deger="' + esc(o.saat.replace(':', '.')) + '" data-bos="Saat seçin"><button type="button" class="kb-tarih-btn" id="pkOgunSaat' + i + '" data-acilir="pkOgunSaat' + i + 'Tm" aria-expanded="false" aria-haspopup="dialog">' + ik('fa-clock') + '<span class="kt-deger"></span></button><div class="pnl-menu kb-tarih-menu" id="pkOgunSaat' + i + 'Tm" role="dialog" aria-label="' + esc(o.ad) + ' saati · saat seç"></div></div></div>'
          + '<div class="frow"><span class="flabel">' + esc(o.ad) + '</span><label class="toggle"><input type="checkbox" data-pk-ogun-acik="' + o.id + '"' + (o.acik ? ' checked' : '') + ' aria-label="' + esc(o.ad) + ' açık"><span class="toggle-track"></span><span class="toggle-thumb"></span></label><span class="fhint">Açık öğün planda görünür.</span></div>';
      }).join('') + '</div>';
    sablon('pkOgun', 'Öğün düzeni', 'Öğünlerin saati ve açık/kapalı durumu', g, '<button type="button" class="btn btn-ghost btn-sm" data-kapat>İptal</button><button type="button" class="btn btn-acc btn-sm" data-pk="ogun-uygula">' + ik('fa-check') + 'Uygula</button>');
    window.kbAc('pkOgun', 'cekmece');
  }
  function ogunUygula(k){
    var acikSay = $$('[data-pk-ogun-acik]:checked', k).length;
    if (!acikSay) { bildir('En az bir öğün açık kalmalı', null, 'uyari'); return; }
    var degisen = 0;
    OGUN.forEach(function(o){
      var s = k.querySelector('[data-pk-ogun-saat="' + o.id + '"]'), a = k.querySelector('[data-pk-ogun-acik="' + o.id + '"]');
      var yeniSaat = s && s.value ? s.value : o.saat; /* kb-tarih-sec (yalnız saat) value: "08:30" */
      if (yeniSaat !== o.saat) satirlar().forEach(function(r){ if (r.getAttribute('data-deger-ogun') === o.id && (r.getAttribute('data-deger-saat') || '') === o.saat) { r.setAttribute('data-deger-saat', yeniSaat); degisen++; } });
      o.saat = yeniSaat; o.acik = !!(a && a.checked);
    });
    sablonOgunleri();
    window.kbKapat(); yenile();
    bildir('Öğün düzeni güncellendi: ' + acikSay + ' öğün açık' + (degisen ? '; ' + degisen + ' kalemin saati değişti' : '') + '. Sayfayı kaydedince geçerli olur');
  }
  /* çekmece şablonu (sfKalem) ve gün süzgeci: yalnız açık öğünler ve planın günleri seçilir */
  function sablonOgunleri(){
    var t = document.getElementById('sfKalem'); if (!t) return;
    var n = gunSayisi();
    if (n > 14) $$('[data-suz="suz"], [data-plan-kapsam]').concat(pano ? $$('[data-plan-hedef-gun]', pano) : [], $$('[data-alan="gun"]', t.content)).forEach(function(S){
      var l = S.querySelector('.kb-secim-liste'), var_ = l ? l.querySelectorAll('button[data-deger]') : [], son = 0; $$('button[data-deger]', l).forEach(function(b){ son = Math.max(son, sayi(b.getAttribute('data-deger'))); });
      if (!var_.length || son >= n) return;
      for (var g = son + 1; g <= n; g++) { var y = document.createElement('button'); y.type = 'button'; y.setAttribute('data-deger', g); y.setAttribute('data-ad', gunAd(g)); y.textContent = gunAd(g); l.appendChild(y); }
      if (S.hasAttribute('data-kuruldu')) { var yn = S.cloneNode(true); yn.removeAttribute('data-kuruldu'); S.replaceWith(yn); if (window.kbSecimKur) window.kbSecimKur(yn.parentNode); }
    });
    $$('[data-alan="ogun"] .kb-secim-liste button[data-deger]', t.content).forEach(function(b){ var o = ogun(b.getAttribute('data-deger')); b.hidden = !o.acik; b.setAttribute('data-ad', o.ad); b.textContent = o.ad + ' · ' + o.saat.replace(':', '.'); b.setAttribute('data-ad', o.ad); });
    $$('[data-alan="gun"] .kb-secim-liste button[data-deger]', t.content).forEach(function(b){ b.hidden = sayi(b.getAttribute('data-deger')) > n; });
    $$('[data-suz="suz"] .kb-secim-liste button[data-deger], [data-plan-kapsam] .kb-secim-liste button[data-deger], [data-plan-hedef-gun] .kb-secim-liste button[data-deger]').forEach(function(b){ var v = b.getAttribute('data-deger'); if (v && v !== 'plan') b.hidden = sayi(v) > n; });
  }

  /* ---------- gün / öğün kopyala ---------- */
  function kaynakPlanlar(){
    var l = [['', 'Bu plan']];
    kendiSablonlar().forEach(function(s){ l.push(['s:' + s.id, 'Şablon: ' + s.ad]); });
    return l;
  }
  var kopyaKalem = null;
  function kopyaAc(kaynakGun, kalemTr){
    kopyaKalem = kalemTr || null;
    var n = gunSayisi(), g = '', k0 = kalemTr ? kalem(kalemTr) : null;
    if (k0) {
      g += '<div class="kb-bant bilgi">' + ik('fa-clone') + '<span>' + esc([k0.miktar, k0.olcu, k0.ad].filter(Boolean).join(' ')) + ' · ' + esc(gunAd(k0.gun)) + ', ' + esc(ogun(k0.ogun).ad) + '</span></div><div class="form-grid kb-iki-sutun">'
        + secim('ogunHedef', 'Hedef öğün', ogunOps(), k0.ogun)
        + '<div class="frow"><span class="flabel">İşlem</span>' + secenekler('pkKip', 'radio', [['kopya', 'Kopyala'], ['tasi', 'Taşı']], 'kopya') + '</div>';
    } else {
      g += '<div class="form-grid kb-iki-sutun"><div class="frow kb-tam"><span class="flabel">Neyi kopyalıyorsun</span>' + secenekler('pkTur', 'radio', [['gun', 'Bütün gün'], ['ogun', 'Tek öğün']], 'gun') + '</div>'
        + secim('plan', 'Kaynak plan', kaynakPlanlar(), '')
        + secim('kaynak', 'Kaynak gün', gunOps(true), String(kaynakGun || 1))
        + '<div class="frow" data-pk-ogunlu hidden>' + secim('ogunKaynak', 'Kaynak öğün', ogunOps(), 'kahvalti').replace(/^<div class="frow">|<\/div>$/g, '') + '</div>'
        + '<div class="frow" data-pk-ogunlu hidden>' + secim('ogunHedef', 'Hedef öğün', ogunOps(), 'kahvalti').replace(/^<div class="frow">|<\/div>$/g, '') + '</div>'
        + '<div class="frow kb-tam"><span class="flabel">Hedefteki kalemler</span>' + secenekler('pkKip', 'radio', [['yaz', 'Üzerine yaz'], ['ekle', 'Yanına ekle']], 'yaz') + '</div>';
    }
    var gunler = []; for (var i = 1; i <= n; i++) gunler.push([String(i), gunAd(i)]);
    g += '<div class="frow kb-tam"><span class="flabel">Hedef günler</span><div class="chips" role="group" aria-label="Hızlı seçim"><button type="button" class="chip" data-pk-hizli="sonraki3">Sonraki 3 gün</button><button type="button" class="chip" data-pk-hizli="hafta-ici">Hafta içi</button><button type="button" class="chip" data-pk-hizli="tumu">Tüm günler</button></div>'
      + '<div class="kb-secenek-grup is-kutu" role="group" aria-label="Hedef günler" data-pk-hedefler>' + gunler.map(function(x){ return '<label class="kb-secenek"><input type="checkbox" name="pkHedef" value="' + x[0] + '"><span>' + x[1] + '</span></label>'; }).join('') + '</div></div></div>';
    sablon('pkKopya', k0 ? 'Başka güne ya da öğüne kopyala' : 'Günü kopyala', k0 ? 'Kalem seçili günlere kopyalanır ya da taşınır' : 'Kaynak gün ya da öğün seçili günlere kopyalanır', g,
      '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-pk="kopyala">' + ik('fa-clone') + '<span data-pk-onay>Kopyala</span></button>');
    window.kbAc('pkKopya', 'cekmece', function(k){ kopyaHedefCiz(k); });
  }
  function kopyaKaynakGunleri(k){
    var p = kapDeger(k, 'plan'); if (!p) return null;
    var s = kendiSablonlar().filter(function(x){ return 's:' + x.id === p; })[0]; return s ? s.kalemler : [];
  }
  function kopyaHedefCiz(k){
    var tur = kapRadyo(k, 'pkTur') || 'kalem';
    $$('[data-pk-ogunlu]', k).forEach(function(x){ x.hidden = tur !== 'ogun'; });
    var kay = kapDeger(k, 'kaynak'), buPlan = !kapDeger(k, 'plan'), ayni = tur === 'gun' || kapDeger(k, 'ogunKaynak') === kapDeger(k, 'ogunHedef');
    $$('input[name="pkHedef"]', k).forEach(function(x){ var kapali = !kopyaKalem && buPlan && ayni && x.value === kay; x.disabled = kapali; x.closest('label').title = kapali ? 'Kaynak gün' : ''; if (kapali) x.checked = false; });
    var n = $$('input[name="pkHedef"]:checked', k).length, o = k.querySelector('[data-pk-onay]');
    if (o) o.textContent = n ? n + ' güne ' + (kopyaKalem && kapRadyo(k, 'pkKip') === 'tasi' ? 'taşı' : 'kopyala') : (kopyaKalem && kapRadyo(k, 'pkKip') === 'tasi' ? 'Taşı' : 'Kopyala');
  }
  function kopyaHizli(k, d){
    var n = gunSayisi(), kay = sayi(kapDeger(k, 'kaynak')) || (kopyaKalem ? sayi(kalem(kopyaKalem).gun) : 1), h = [];
    if (d === 'tumu') for (var i = 1; i <= n; i++) h.push(i);
    else if (d === 'hafta-ici') { for (var j = 1; j <= n; j++) if (((j - 1) % 7) < 5) h.push(j); }
    else [1, 2, 3].forEach(function(x){ if (x < n) h.push(((kay - 1 + x) % n) + 1); });
    $$('input[name="pkHedef"]', k).forEach(function(x){ x.checked = !x.disabled && h.indexOf(sayi(x.value)) > -1; x.dispatchEvent(new Event('change', { bubbles: true })); });
    kopyaHedefCiz(k);
  }
  function kopyala(k){
    var hedefler = $$('input[name="pkHedef"]:checked', k).map(function(x){ return x.value; });
    if (!hedefler.length) { bildir('En az bir hedef gün seç', null, 'uyari'); return; }
    var eklenen = [], silinen = [];
    if (kopyaKalem) {
      var kk = kalem(kopyaKalem), ho = kapDeger(k, 'ogunHedef') || kk.ogun, tasi = kapRadyo(k, 'pkKip') === 'tasi';
      hedefler.forEach(function(h){ var y = JSON.parse(JSON.stringify(kk)); y.gun = h; y.ogun = ho; if (ho !== kk.ogun) y.saat = ogun(ho).saat; eklenen.push(satirEkle(y)); });
      if (tasi) { silinen.push([kopyaKalem, kopyaKalem.nextSibling]); kopyaKalem.remove(); }
      window.kbKapat(); yenile();
      bildir(tasi ? 'Kalem taşındı' : 'Kalem ' + hedefler.length + ' güne kopyalandı', geriAl(eklenen, silinen));
      kopyaKalem = null; return;
    }
    var tur = kapRadyo(k, 'pkTur'), kip = kapRadyo(k, 'pkKip'), kay = kapDeger(k, 'kaynak'), ko = kapDeger(k, 'ogunKaynak'), ho = kapDeger(k, 'ogunHedef');
    var dis = kopyaKaynakGunleri(k);
    var kaynak = (dis ? dis.filter(function(x){ return String(x.gun) === String(kay); }) : gunKalemleri(kay).map(kalem)).filter(function(x){ return tur !== 'ogun' || x.ogun === ko; });
    if (!kaynak.length) { bildir('Kaynakta kopyalanacak kalem yok', null, 'uyari'); return; }
    hedefler.forEach(function(h){
      if (kip === 'yaz') gunKalemleri(h).forEach(function(r){ if (tur !== 'ogun' || r.getAttribute('data-deger-ogun') === ho) { silinen.push([r, r.nextSibling]); r.remove(); } }); /* kapalı öğünün kalemleri silinmez */
      kaynak.forEach(function(x){ var y = JSON.parse(JSON.stringify(x)); y.gun = h; if (tur === 'ogun') { y.ogun = ho; y.saat = ogun(ho).saat; } eklenen.push(satirEkle(y)); });
    });
    window.kbKapat(); yenile();
    bildir((tur === 'ogun' ? 'Öğün ' : 'Gün ') + hedefler.length + ' güne kopyalandı (' + eklenen.length + ' kalem)', geriAl(eklenen, silinen));
  }
  function geriAl(eklenen, silinen){
    return function(){ eklenen.forEach(function(r){ if (r) r.remove(); }); silinen.reverse().forEach(function(x){ var tb = tbody(); tb.insertBefore(x[0], x[1] && x[1].parentNode === tb ? x[1] : null); }); yenile(); bildir('Geri alındı'); };
  }
  function tumGunlere(tr){
    var k0 = kalem(tr), n = gunSayisi(), eklenen = [];
    for (var g = 1; g <= n; g++) {
      if (String(g) === k0.gun) continue;
      var var_ = satirlar().some(function(r){ return r.getAttribute('data-deger-gun') === String(g) && r.getAttribute('data-deger-ogun') === k0.ogun && kucuk(r.getAttribute('data-deger-ad')) === kucuk(k0.ad); });
      if (var_) continue;
      var y = JSON.parse(JSON.stringify(k0)); y.gun = String(g); eklenen.push(satirEkle(y));
    }
    yenile();
    bildir(eklenen.length ? 'Kalem ' + eklenen.length + ' güne eklendi' : 'Kalem zaten bütün günlerde var', eklenen.length ? geriAl(eklenen, []) : null, eklenen.length ? undefined : 'uyari');
  }
  /* ---------- hafta kopyala (madde 102): hafta = planın ardışık günleri; kapalı öğünün kalemleri yerinde kalır ---------- */
  function haftaGun(){ var a = document.querySelector('[data-plan-akordeon]'); return (a && +a.getAttribute('data-hafta-gun')) || 7; }
  function haftaSay(){ return Math.ceil(gunSayisi() / haftaGun()); }
  function gunlereBol(G){ var a = acikOgunler().map(function(o){ return o.id; }); satirlar().forEach(function(r){ var g = r.getAttribute('data-deger-gun'); if (a.indexOf(r.getAttribute('data-deger-ogun')) > -1) (G[g] = G[g] || []).push(r); }); return G; }
  function haftaKalem(h, G){ var b = haftaGun(), say = 0; G = G || gunlereBol({}); for (var i = 1; i <= b; i++) say += (G[(h - 1) * b + i] || []).length; return say; }
  function haftaDugme(){ $$('[data-plan="hafta-ac"]').forEach(function(x){ x.hidden = haftaSay() < 2; }); }
  function haftaAc(h){
    var n = haftaSay(), l = [], t = '', G = gunlereBol({}); h = Math.min(h || 1, n);
    for (var i = 1; i <= n; i++) { var k = haftaKalem(i, G); l.push([String(i), 'Hafta ' + i + ' (' + (k ? k + ' kalem' : 'boş') + ')']); t += '<label class="kb-secenek"><input type="checkbox" name="pkHafta" value="' + i + '"><span>Hafta ' + i + (k ? ' · ' + k + ' kalem' : ' · Boş') + '</span></label>'; }
    sablon('pkHaftaKopya', 'Haftayı kopyala', 'Öğünler seçtiğin haftalara kopyalanır', '<div class="form-grid kb-iki-sutun">' + secim('haftaKaynak', 'Kaynak hafta', l, String(h), true)
      + '<div class="frow kb-tam"><span class="flabel">Hedef haftalar</span><div class="chips" role="group" aria-label="Hızlı seçim"><button type="button" class="chip" data-pk-hafta-hizli="sonraki">Sonraki hafta</button><button type="button" class="chip" data-pk-hafta-hizli="bos">Boş haftalar</button><button type="button" class="chip" data-pk-hafta-hizli="tumu">Tüm haftalar</button></div><div class="kb-secenek-grup is-kutu" role="group" aria-label="Hedef haftalar">' + t + '</div><span class="fhint">Hedefteki kalemlerin yerine bunlar geçer.</span></div></div>',
      '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-pk="hafta-kopyala">' + ik('fa-clone') + '<span data-pk-hafta-onay>Kopyala</span></button>');
    window.kbAc('pkHaftaKopya', 'cekmece', haftaHedefCiz);
  }
  function haftaHedefCiz(k){
    var kay = kapDeger(k, 'haftaKaynak'), kutu = $$('input[name="pkHafta"]', k), o = k.querySelector('[data-pk-hafta-onay]'); if (!o) return;
    kutu.forEach(function(x){ x.disabled = x.value === kay; if (x.disabled) x.checked = false; }); var n = kutu.filter(function(x){ return x.checked; }).length; o.textContent = n ? n + ' haftaya kopyala' : 'Kopyala';
  }
  function haftaHizli(k, d){
    var kay = sayi(kapDeger(k, 'haftaKaynak')), G = gunlereBol({}); $$('input[name="pkHafta"]', k).forEach(function(x){ var h = sayi(x.value); x.checked = h !== kay && (d === 'tumu' || (d === 'sonraki' ? h === kay + 1 : !haftaKalem(h, G))); x.dispatchEvent(new Event('change', { bubbles: true })); });
    haftaHedefCiz(k);
  }
  function haftaYaz(h, hedefler, mesaj){
    var b = haftaGun(), n = gunSayisi(), silinen = [], eklenen = [], G = {}; gunlereBol(G);
    for (var i = 1; i <= b; i++) {
      var K = (G[(h - 1) * b + i] || []).map(kalem);
      hedefler.forEach(function(t){ var g = (t - 1) * b + i; if (g > n) return; (G[g] || []).forEach(function(r){ silinen.push([r, r.nextSibling]); r.remove(); }); K.forEach(function(x){ var y = JSON.parse(JSON.stringify(x)); y.gun = String(g); eklenen.push(satirEkle(y)); }); });
    }
    yenile(); bildir(mesaj, geriAl(eklenen, silinen));
  }
  function haftaKopyala(k){
    var h = sayi(kapDeger(k, 'haftaKaynak')), T = kapKutular(k, 'pkHafta').map(sayi); if (!T.length) { bildir('En az bir hedef hafta seç', null, 'uyari'); return; }
    if (!haftaKalem(h)) { bildir('Hafta ' + h + ' boş, kopyalanacak kalem yok', null, 'uyari'); return; }
    window.kbKapat(); haftaYaz(h, T, 'Hafta ' + h + ', ' + (T.length > 1 ? T.length + ' haftaya' : T[0] + '. haftaya') + ' kopyalandı');
  }
  function haftaUygula(h){
    var T = [], dolu = 0, G = gunlereBol({}); for (var i = h + 1; i <= haftaSay(); i++) { T.push(i); dolu += haftaKalem(i, G); } if (!T.length) return;
    if (!haftaKalem(h)) { bildir('Hafta ' + h + ' boş, uygulanacak kalem yok', null, 'uyari'); return; }
    function uygula(){ haftaYaz(h, T, 'Hafta ' + h + ' sonraki ' + T.length + ' haftaya uygulandı'); }
    if (dolu) window.kbOnay({ ikon: 'fa-arrow-right', baslik: 'Sonraki haftalar değişsin mi?', metin: 'Sonraki ' + T.length + ' haftadaki ' + dolu + ' kalem silinir, yerine Hafta ' + h + ' geçer.', evet: 'Uygula', evetIs: uygula }); else uygula();
  }
  /* süre kısalınca dışarıda kalan kalemler: geri alınabilir silme */
  function disari(n){ return satirlar().filter(function(r){ return sayi(r.getAttribute('data-deger-gun')) > n; }); }
  function disariSil(n){ var s = []; disari(n).forEach(function(r){ s.push([r, r.nextSibling]); r.remove(); }); return geriAl([], s); }
  function temizleAc(){
    var suz = L.querySelector('[data-suz="suz"]'), v = suz && suz.dataset.deger;
    sablon('pkTemizle', 'Günü temizle', 'Seçilen günün bütün kalemleri kaldırılır', '<div class="form-grid kb-iki-sutun">' + secim('gun', 'Gün', gunOps(true), v || '1', true) + '</div>',
      '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-danger btn-sm" data-pk="temizle">' + ik('fa-eraser') + 'Temizle</button>');
    window.kbAc('pkTemizle', 'cekmece');
  }
  function temizle(k){
    var g = typeof k === 'string' ? k : kapDeger(k, 'gun'); if (!g) { bildir('Gün seç', null, 'uyari'); return; }
    var l = satirlar().filter(function(r){ return r.getAttribute('data-deger-gun') === g; });
    if (typeof k !== 'string') window.kbKapat();
    if (!l.length) { bildir(gunAd(g) + ' zaten boş', null, 'uyari'); return; }
    window.kbOnay({ tehlike: true, ikon: 'fa-eraser', baslik: gunAd(g) + ' temizlensin mi?', metin: 'Bu günün ' + l.length + ' kalemi kaldırılır. Bildirimdeki “Geri al” ile geri alınabilir.', evet: 'Temizle', evetIs: function(){
      var silinen = l.map(function(r){ var x = [r, r.nextSibling]; return x; }); l.forEach(function(r){ r.remove(); });
      yenile(); bildir(gunAd(g) + ' temizlendi', geriAl([], silinen));
    } });
  }

  /* ---------- şablonlar ---------- */
  var KALIP = [ /* gün menüsü kalıpları (katalog kalemleriyle): [öğün, tür, ad, miktar] */
    [['kahvalti', 'besin', 'Yumurta (haşlanmış)', 2], ['kahvalti', 'besin', 'Tam Buğday Ekmeği', 50], ['ara1', 'besin', 'Elma (Gala)', 150], ['ogle', 'tarif', 'Mercimek Çorbası', 1], ['ogle', 'besin', 'Tam Buğday Ekmeği', 30], ['ara2', 'besin', 'Badem', 20], ['aksam', 'besin', 'Tavuk Göğsü (ızgara)', 120], ['aksam', 'besin', 'Kinoa (pişmiş)', 120]],
    [['kahvalti', 'tarif', 'Yulaf Lapası', 1], ['ara1', 'besin', 'Meyveli Yoğurt (yağsız)', 1], ['ogle', 'tarif', 'Ton Balıklı Salata', 1], ['ara2', 'besin', 'Elma (Gala)', 150], ['aksam', 'besin', 'Mercimek (haşlanmış)', 150], ['aksam', 'besin', 'Tam Buğday Ekmeği', 50]],
    [['kahvalti', 'tarif', 'Menemen', 1], ['kahvalti', 'besin', 'Tam Buğday Ekmeği', 40], ['ara1', 'besin', 'Badem', 15], ['ogle', 'besin', 'Tavuk Göğsü (ızgara)', 120], ['ogle', 'besin', 'Kinoa (pişmiş)', 150], ['ara2', 'besin', 'Meyveli Yoğurt (yağsız)', 1], ['aksam', 'besin', 'Füme Somon', 1], ['aksam', 'besin', 'Avokado', 50]]
  ];
  function kalipKalemler(gunSay, kcal, kaydir){
    var l = [];
    for (var g = 1; g <= gunSay; g++) {
      var kal = KALIP[(g - 1 + (kaydir || 0)) % KALIP.length], ham = 0;
      kal.forEach(function(x){ var c = katalogBul(x[1], x[2]); ham += hesapla(x[1], c, x[3]).kcal; });
      var f = kcal && ham ? kcal / ham : 1;
      kal.forEach(function(x){
        var c = katalogBul(x[1], x[2]), m = x[1] === 'besin' && !c.porsiyon ? Math.max(5, Math.round(x[3] * f / 5) * 5) : Math.max(0.5, Math.round(x[3] * f * 2) / 2);
        var d = hesapla(x[1], c, m);
        l.push({ gun: String(g), ogun: x[0], saat: ogun(x[0]).saat, tur: x[1], ad: c.ad, miktar: bicim(m, 1), olcu: d.olcu, kcal: bicim(d.kcal), protein: bicim(d.protein, 1), karb: bicim(d.karb, 1), yag: bicim(d.yag, 1), lif: bicim(d.lif, 1), alternatif: '' });
      });
    }
    return l;
  }
  /* Plan Şablonlarım'da kaydedilen planlar (dadaProgram:diet): son hâli gelir, kapalı öğün alınmaz */
  function kayitliSablonlar(){
    var D; try { D = JSON.parse(localStorage.getItem('dadaProgram:diet') || '{}'); } catch (e) {} if (!D || typeof D !== 'object' || Array.isArray(D)) return [];
    function yazi(v){ return typeof v === 'number' ? bicim(v, 2).replace(/\./g, '') : v == null ? '' : String(v); }
    return Object.keys(D).map(function(id){
      var r = D[id] || {}, a = r.alan || {}, l = [], ad = String(a.ad || '').replace(/\s+/g, ' ').trim(), gunler = Array.isArray(r.gunler) ? r.gunler : []; if (!ad) return null;
      gunler.forEach(function(d, i){ (d.ogunler || []).forEach(function(o){ var og = o.ogun === 'ara' ? 'ara1' : o.ogun; if (!OGUN.some(function(x){ return x.id === og; })) return; (o.kalemler || []).forEach(function(x){
        var k = { gun: String(+d.gun || i + 1), ogun: og, saat: String(o.saat || ''), tur: TUR_AD[x.tur] ? x.tur : 'serbest' }; ['ad', 'miktar', 'olcu', 'kcal', 'protein', 'karb', 'yag', 'lif', 'alternatif', 'not'].forEach(function(y){ k[y] = yazi(x[y]); }); l.push(k); }); }); });
      var n = gunler.length || 7; return { id: id, ad: ad, kcal: +a['ozel_hedef-kcal'] || 0, gun: n, alt: n + ' gün · Kendi şablonun', kalemler: l };
    }).filter(Boolean);
  }
  function kendiSablonlar(){
    var l = [];
    /* Plan Şablonlarım listesi (program/index.html); günler plan-ornek.js'ten, 14 günlük planda ilk hafta yinelenir */
    [['dengeli-baslangic-plani', 'Dengeli Başlangıç Planı', 1600, 7, 0], ['surdurulebilir-kilo-yonetimi', 'Sürdürülebilir Kilo Yönetimi', 1500, 7, 1], ['akdeniz-tipi-7-gunluk-plan', 'Akdeniz Tipi 7 Günlük Plan', 1800, 7, 2], ['sporcu-beslenmesi-plani', 'Sporcu Beslenmesi Planı', 2400, 14, 0], ['ofis-calisani-ogun-duzeni', 'Ofis Çalışanı Öğün Düzeni', 1700, 7, 1], ['emzirme-donemi-beslenme-plani', 'Emzirme Dönemi Beslenme Planı', 2200, 14, 2]]
      .forEach(function(x){
        var o = (window.DADA_PLAN_ORNEK || {})[x[0]], k = [], h;
        if (!o) k = kalipKalemler(x[3], x[2], x[4]); else for (h = 0; h < x[3]; h += 7) o.forEach(function(r){ var y = JSON.parse(JSON.stringify(r)); y.gun = String(+r.gun + h); k.push(y); });
        l.push({ id: x[0], ad: x[1], kcal: x[2], gun: x[3], alt: x[3] + ' gün · Kendi şablonun', kalemler: k });
      });
    kayitliSablonlar().forEach(function(s){ var i = l.map(function(x){ return x.id; }).indexOf(s.id); if (i > -1) l[i] = s; else l.unshift(s); });
    oku(SKEY).forEach(function(s){ l.unshift({ id: s.id, ad: s.ad, kcal: s.kcal, gun: s.gun, alt: s.gun + ' gün · bu tarayıcıda kaydettiğin şablon', kalemler: s.kalemler }); });
    return l;
  }
  function hazirSablonlar(){
    return [['p:akdeniz-balik', 'Akdeniz Balık Haftası', 1800, 7, 2], ['p:lif-odakli', 'Lif Odaklı Hafta', 1700, 7, 1], ['p:proteinli-3', 'Proteinli Üç Gün', 2000, 7, 0]]
      .map(function(x){ return { id: x[0], ad: x[1], kcal: x[2], gun: x[3], alt: x[3] + ' gün · yayındaki program, besin ve gram ile', kalemler: kalipKalemler(x[3], x[2], x[4]) }; });
  }
  function sablonAc(){
    var kendi = kendiSablonlar().filter(function(s){ return s.kalemler.length; }), hazir = hazirSablonlar(); /* günleri yazılmamış şablon listede çıkmaz */
    function grup(ad, l){ return '<div class="frow kb-tam"><span class="flabel">' + esc(ad) + '</span><div class="kb-secenek-grup is-alt-alta" role="radiogroup" aria-label="' + esc(ad) + '">' + l.map(function(s){ return '<label class="kb-secenek kb-secenek-kart"><input type="radio" name="pkSablon" value="' + esc(s.id) + '"><span><b>' + esc(s.ad) + (s.kcal ? ' · ' + bicim(s.kcal) + ' kcal' : '') + '</b><small>' + esc(s.alt) + '</small></span></label>'; }).join('') + '</div></div>'; }
    var hedefOps = [['plan', 'Bütün plan']].concat(gunOps(false).map(function(x){ return [x[0], 'Yalnız ' + x[1]]; }));
    var g = '<div class="form-grid kb-iki-sutun">' + secim('kapsam', 'Doldurulacak yer', hedefOps, 'plan', true) + grup('Kendi şablonlarım', kendi) + grup('Hazır şablonlar', hazir) + '</div>';
    sablon('pkSablon', 'Şablondan doldur', 'Hazır ya da kendi şablonun', g, '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-pk="sablon-uygula">' + ik('fa-layer-group') + 'Uygula</button>');
    window.kbAc('pkSablon', 'cekmece');
  }
  function sablonUygula(k){
    var id = kapRadyo(k, 'pkSablon'); if (!id) { bildir('Bir şablon seç', null, 'uyari'); return; }
    var s = kendiSablonlar().concat(hazirSablonlar()).filter(function(x){ return x.id === id; })[0]; if (!s) return;
    var kapsam = kapDeger(k, 'kapsam') || 'plan', n = gunSayisi();
    function uygula(){
      var silinen = [], eklenen = [];
      if (kapsam === 'plan') {
        satirlar().forEach(function(r){ silinen.push([r, r.nextSibling]); r.remove(); });
        s.kalemler.filter(function(x){ return sayi(x.gun) <= n; }).forEach(function(x){ eklenen.push(satirEkle(x)); });
        if (hedefEl && s.kcal) { hedefEl.value = String(s.kcal); hedefEl.dispatchEvent(new Event('input', { bubbles: true })); }
      } else {
        var kg = ((sayi(kapsam) - 1) % s.gun) + 1;
        satirlar().forEach(function(r){ if (r.getAttribute('data-deger-gun') === kapsam) { silinen.push([r, r.nextSibling]); r.remove(); } });
        s.kalemler.filter(function(x){ return sayi(x.gun) === kg; }).forEach(function(x){ var y = JSON.parse(JSON.stringify(x)); y.gun = kapsam; eklenen.push(satirEkle(y)); });
      }
      window.kbKapat(); yenile();
      bildir(kapsam === 'plan' ? '“' + s.ad + '” şablonu plana uygulandı (' + eklenen.length + ' kalem)' : gunAd(kapsam) + ', “' + s.ad + '” şablonundan dolduruldu', geriAl(eklenen, silinen));
    }
    var dolu = kapsam === 'plan' ? satirlar().length : satirlar().filter(function(r){ return r.getAttribute('data-deger-gun') === kapsam; }).length;
    if (dolu) window.kbOnay({ ikon: 'fa-layer-group', baslik: 'Şablon uygulansın mı?', metin: (kapsam === 'plan' ? 'Plandaki ' : gunAd(kapsam) + ' günündeki ') + dolu + ' kalem “' + s.ad + '” şablonuyla değişir.', evet: 'Uygula', evetIs: uygula });
    else uygula();
  }
  function sablonKaydet(){
    var l = satirlar(); if (!l.length) { bildir('Şablon için plana en az bir kalem ekle', null, 'uyari'); return; }
    var ad = planAd(), sab = oku(SKEY).filter(function(x){ return x.ad !== ad; });
    sab.unshift({ id: 'k' + Date.now(), ad: ad, kcal: hedef(), gun: gunSayisi(), kalemler: l.map(kalem) });
    sakla(SKEY, sab.slice(0, 20));
    bildir('“' + ad + '” şablon olarak kaydedildi; Şablondan doldur › Kendi şablonlarım’da görünür');
  }

  /* ---------- önizle ---------- */
  var onizGun = 1;
  function onizleHtml(){
    var n = gunSayisi(), dn = danisanAd(), g = gunKalemleri(onizGun), t = topla(g);
    var h = '<div class="kb-bant bilgi">' + ik('fa-eye') + '<span>' + (dn ? esc(dn) + ', planı' : 'Danışan planı') + ' Beslenme Planım ekranında böyle görür. Henüz kaydedilmemiş değişiklikler dahildir.</span></div>'
      + '<dl class="kb-ozet-dl"><dt>Plan</dt><dd>' + esc(planAd()) + '</dd><dt>Hedef</dt><dd>' + bicim(hedef()) + ' kcal/gün</dd><dt>Süre</dt><dd>' + n + ' gün</dd></dl>';
    var not = alan(['danisanin-gorecegi-not', 'kisiye-ozel-not']);
    if (not && not.value.trim()) h += '<div class="kb-bant">' + ik('fa-comment-medical') + '<span>' + esc(not.value.trim()) + '</span></div>';
    var gunler = []; for (var i = 1; i <= n; i++) gunler.push(i);
    h += '<div class="chips" role="group" aria-label="Gün">' + gunler.map(function(i){ return '<button type="button" class="chip' + (i === onizGun ? ' is-on' : '') + '" aria-pressed="' + (i === onizGun) + '" data-pk-oniz-gun="' + i + '">' + gunAd(i) + '</button>'; }).join('') + '</div>';
    h += acikOgunler().map(function(o){
      var l = g.filter(function(r){ return r.getAttribute('data-deger-ogun') === o.id; }).map(kalem), tt = l.reduce(function(a, x){ return a + sayi(x.kcal); }, 0);
      var saat = (l[0] && l[0].saat) || o.saat;
      return '<div class="form-sec"><div class="form-sec-tt">' + ik(o.ikon) + esc(saat.replace(':', '.') + ' · ' + o.ad) + '<span class="fs-ek">' + bicim(tt) + ' kcal</span></div>'
        + (l.length ? '<table class="ptable"><tbody>' + l.map(function(x){ return '<tr><td>' + esc(x.ad) + (x.alternatif ? '<div class="rcp-by">veya ' + esc(x.alternatif) + '</div>' : '') + (x.not ? '<div class="rcp-by">' + esc(x.not) + '</div>' : '') + '</td><td><span class="kb-kisa">' + esc([x.miktar, x.olcu].filter(Boolean).join(' ')) + '</span></td><td><span class="kb-kisa">' + esc(x.kcal || '—') + ' kcal</span></td></tr>'; }).join('') + '</tbody></table>' : '<p class="fhint">Bu öğün için kalem yok.</p>') + '</div>';
    }).join('');
    h += '<dl class="kb-ozet-dl"><dt>Gün toplamı</dt><dd>' + bicim(t.kcal) + ' / ' + bicim(hedef()) + ' kcal</dd><dt>Makro</dt><dd>P ' + bicim(t.protein) + ' g · K ' + bicim(t.karb) + ' g · Y ' + bicim(t.yag) + ' g</dd></dl>';
    return h;
  }
  function onizleAc(){
    var suz = L.querySelector('[data-suz="suz"]'); onizGun = sayi(suz && suz.dataset.deger) || 1;
    sablon('pkOniz', 'Önizle', 'Danışanın Beslenme Planım görünümü', '<div data-pk-oniz>' + onizleHtml() + '</div>', '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Kapat</button><button type="button" class="btn btn-ghost btn-sm" data-pk="yazdir">' + ik('fa-file-pdf') + 'PDF / Yazdır</button>');
    window.kbAc('pkOniz', 'cekmece');
  }

  /* ---------- alışveriş listesi (canlı alisverisListe) ---------- */
  var GRUPLAR = [
    ['Sebze ve meyve', ['domates', 'biber', 'salatalık', 'marul', 'roka', 'soğan', 'sarımsak', 'havuç', 'kabak', 'patlıcan', 'ıspanak', 'pırasa', 'patates', 'mantar', 'limon', 'muz', 'elma', 'portakal', 'çilek', 'armut', 'kivi', 'avokado', 'turşu', 'acur', 'brokoli', 'taze']],
    ['Et, tavuk, balık', ['tavuk', 'piliç', 'hindi', 'dana', 'kıyma', 'levrek', 'somon', 'ton balığı', 'uskumru', 'karides']],
    ['Süt ürünleri ve yumurta', ['süt', 'yoğurt', 'peynir', 'kefir', 'ayran', 'yumurta', 'tereyağ']],
    ['Tahıl ve baklagil', ['ekmek', 'bulgur', 'pirinç', 'makarna', 'yulaf', 'kinoa', 'mercimek', 'nohut', 'fasulye', 'bakla', 'buğday', 'mısır', 'un']],
    ['Kuruyemiş ve yağ', ['ceviz', 'badem', 'fındık', 'kaju', 'fıstık', 'zeytinyağı', 'zeytin', 'tahin', 'susam']]
  ];
  var BAHARAT = ['karabiber', 'pul biber', 'tuz', 'kimyon', 'kekik', 'nane', 'tarçın', 'sirke', 'baharat', 'sumak'];
  function grubu(ad){ var a = kucuk(ad) + ' '; if (BAHARAT.some(function(x){ return a.indexOf(x) > -1; })) return 'Baharat ve diğer'; var e = GRUPLAR.filter(function(x){ return x[1].some(function(y){ return a.indexOf(y) > -1; }); })[0]; return e ? e[0] : 'Baharat ve diğer'; }
  function alisveris(){
    var h = {};
    function ekle(ad, gram, metin){ var t = String(ad).replace(/\s*\(.*$/, '').trim(), a = kucuk(t); var e = h[a] || (h[a] = { ad: t, gram: 0, metin: [] }); e.gram += gram || 0; if (metin && e.metin.indexOf(metin) < 0) e.metin.push(metin); }
    function malzeme(l, oran){ (l || []).forEach(function(m){ var r = String(m).match(/^([\d.,]+)\s*(g|ml)\s+(.+)$/); if (r) ekle(r[3], sayi(r[1]) * oran); else String(m).split(',').forEach(function(x){ x = x.trim(); if (x) ekle(x.charAt(0).toLocaleUpperCase('tr') + x.slice(1), 0); }); }); }
    for (var g = 1; g <= gunSayisi(); g++) gunKalemleri(g).map(kalem).forEach(function(x){
      if (x.tur === 'besin') { var c = katalogBul('besin', x.ad), m = sayi(x.miktar); if (c && !c.porsiyon) ekle(c.ad, m); else if (c && c.gram) ekle(c.ad, m * c.gram); else ekle(x.ad, 0, [x.miktar, x.olcu].filter(Boolean).join(' ')); return; }
      if (x.tur === 'tarif' || x.tur === 'recete') { var t = katalogBul(x.tur, x.ad); if (t && (t.malzemeler || []).length) malzeme(t.malzemeler, sayi(x.miktar) || 1); else ekle(x.ad, 0, [x.miktar, x.olcu].filter(Boolean).join(' ')); return; }
      if (/^\d/.test(x.olcu || '') || !x.olcu) ekle(x.ad, 0, [x.miktar, x.olcu].filter(Boolean).join(' ')); else ekle(x.ad, 0, [x.miktar, x.olcu].filter(Boolean).join(' '));
    });
    var son = {};
    Object.keys(h).map(function(a){ return h[a]; }).sort(function(a, b){ return a.ad.localeCompare(b.ad, 'tr'); }).forEach(function(e){
      var gr = grubu(e.ad), gm = Math.round(e.gram / 5) * 5, mk = gm >= 1000 ? bicim(gm / 1000, 1) + ' kg' : gm ? bicim(gm) + ' g' : e.metin.join(', ');
      (son[gr] = son[gr] || []).push({ ad: e.ad, miktar: mk });
    });
    return GRUPLAR.map(function(x){ return x[0]; }).concat(['Baharat ve diğer']).filter(function(a){ return son[a]; }).map(function(a){ return [a, son[a]]; });
  }
  function alisverisAc(){
    var l = alisveris(), n = l.reduce(function(a, x){ return a + x[1].length; }, 0);
    var g = l.length ? '<p class="fhint">' + n + ' malzeme · ' + gunSayisi() + ' günlük plan · açık öğünler</p>' + l.map(function(x){ return '<div class="form-sec"><div class="form-sec-tt">' + ik('fa-basket-shopping') + esc(x[0]) + '<span class="fs-ek">' + x[1].length + '</span></div><dl class="kb-ozet-dl">' + x[1].map(function(m){ return '<dt>' + esc(m.ad) + '</dt><dd>' + esc(m.miktar || '—') + '</dd>'; }).join('') + '</dl></div>'; }).join('')
      : '<div class="pnl-empty"><div class="pe-ico">' + ik('fa-basket-shopping') + '</div><h2>Liste boş</h2><p>Plana kalem ekleyince malzemeler burada toplanır.</p></div>';
    sablon('pkAlis', 'Alışveriş listesi', 'Planın malzemeleri reyona göre', g, '<button type="button" class="btn btn-ghost btn-sm" data-kapat>Kapat</button>' + (l.length ? '<button type="button" class="btn btn-acc btn-sm" data-pk="alis-kopyala">' + ik('fa-copy') + 'Listeyi kopyala</button>' : ''));
    window.kbAc('pkAlis', 'cekmece');
  }
  function alisKopyala(){
    var metin = alisveris().map(function(x){ return x[0] + '\n' + x[1].map(function(m){ return '- ' + m.ad + (m.miktar ? ': ' + m.miktar : ''); }).join('\n'); }).join('\n\n');
    var p = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(metin) : Promise.reject();
    p.then(function(){ bildir('Liste kopyalandı'); }, function(){ bildir('Liste kopyalanamadı; tarayıcı panoya izin vermedi', null, 'uyari'); });
    window.kbSonAlisveris = metin;
  }

  /* ---------- özet: gün toplamları, katkı, makro, öğün, uyarılar ---------- */
  var analizOge = 'kcal';
  function ozetCiz(){ GRUP = gunlereBol({}); try { ozetYap(); } finally { GRUP = null; } }
  function ozetYap(){
    haftaDugme(); var n = gunSayisi(), h = hedef(), tb = document.querySelector('[data-plan-toplam]');
    var gunT = []; for (var g = 1; g <= n; g++) gunT.push({ g: g, t: topla(gunKalemleri(g)), say: gunKalemleri(g).length });
    var bas = document.querySelector('[data-plan-baslik]'); if (bas) bas.textContent = n === 1 ? 'Günlük Plan' : n === 7 ? 'Haftalık Plan' : n + ' Günlük Plan';
    if (tb) tb.innerHTML = gunT.map(function(x){ var s = sapma(x.t.kcal, h); return '<tr><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name">' + gunAd(x.g) + '</div><div class="rcp-by">' + x.say + ' kalem</div></div></div></td><td><span class="kb-kisa">' + (x.t.kcal ? bicim(x.t.kcal) : '—') + ' / ' + bicim(h) + '</span></td><td><span class="pstat ' + s.sinif + '">' + (s.durum ? s.durum + ' ' + s.etiket : 'Boş') + '</span></td><td><span class="kb-kisa">' + bicim(x.t.protein) + ' g</span></td><td class="kb-gizle-m"><span class="kb-kisa">' + bicim(x.t.karb) + ' g</span></td><td class="kb-gizle-m"><span class="kb-kisa">' + bicim(x.t.yag) + ' g</span></td><td class="kb-gizle-m"><span class="kb-kisa">' + bicim(x.t.lif, 1) + ' g</span></td></tr>'; }).join('');
    var dolu = gunT.filter(function(x){ return x.t.kcal; }), ort = dolu.length ? dolu.reduce(function(a, x){ return a + x.t.kcal; }, 0) / dolu.length : 0;
    var ozet = document.querySelector('[data-plan-ozet-dl]');
    if (ozet) {
      var hedefte = dolu.filter(function(x){ return sapma(x.t.kcal, h).durum === 'Hedefte'; }).length, mo = makro(), top = mo.p + mo.k + mo.y;
      var gerc = dolu.length ? dolu.reduce(function(a, x){ a.p += x.t.protein; a.k += x.t.karb; a.y += x.t.yag; return a; }, { p: 0, k: 0, y: 0 }) : null;
      var en = gerc ? gerc.p * 4 + gerc.k * 4 + gerc.y * 9 : 0;
      function pay(v, c){ return en ? '%' + Math.round(v * c / en * 100) : '—'; }
      ozet.innerHTML = '<dt>Günlük ortalama</dt><dd>' + (ort ? bicim(ort) + ' kcal' : '—') + '</dd><dt>Hedef</dt><dd>' + bicim(h) + ' kcal/gün</dd><dt>Hedefteki gün</dt><dd>' + hedefte + ' / ' + n + '</dd>'
        + '<dt>Protein</dt><dd>' + pay(gerc ? gerc.p : 0, 4) + ' · hedef %' + mo.p + '</dd><dt>Karbonhidrat</dt><dd>' + pay(gerc ? gerc.k : 0, 4) + ' · hedef %' + mo.k + '</dd><dt>Yağ</dt><dd>' + pay(gerc ? gerc.y : 0, 9) + ' · hedef %' + mo.y + '</dd>'
        + '<dt>Makro toplamı</dt><dd>%' + top + (top === 100 ? '' : ' · %100 olmalı') + '</dd>';
      var ogd = document.querySelector('[data-plan-ogun-dl]');
      if (ogd) { var tum = gunT.reduce(function(a, x){ return a + x.t.kcal; }, 0); ogd.innerHTML = acikOgunler().map(function(o){ var t = satirlar().filter(function(r){ return r.getAttribute('data-deger-ogun') === o.id && sayi(r.getAttribute('data-deger-gun')) <= n; }).reduce(function(a, r){ return a + sayi(r.getAttribute('data-deger-kcal')); }, 0); return '<dt>' + esc(o.ad) + '</dt><dd>' + (tum ? '%' + Math.round(t / tum * 100) : '—') + '</dd>'; }).join(''); }
    }
    katkiCiz(); uyariCiz(gunT);
    $$('[data-plan-makro-hazir] .chip').forEach(function(c){ var m = makro(); var on = c.getAttribute('data-deger') === [m.p, m.k, m.y].join(','); c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function katkiCiz(){
    var tb = document.querySelector('[data-plan-katki]'); if (!tb) return;
    var ks = document.querySelector('[data-plan-kapsam]'), kap = ks ? ks.dataset.deger || 'plan' : 'plan', n = gunSayisi();
    var l = []; for (var g = 1; g <= n; g++) if (kap === 'plan' || String(g) === kap) l = l.concat(gunKalemleri(g));
    var top = {}; l.forEach(function(r){ var k = kalem(r), a = kucuk(k.ad); var e = top[a] || (top[a] = { ad: k.ad, v: 0, say: 0 }); e.v += sayi(k[analizOge]); e.say++; });
    var tum = Object.keys(top).reduce(function(a, x){ return a + top[x].v; }, 0);
    var s = Object.keys(top).map(function(x){ return top[x]; }).sort(function(a, b){ return b.v - a.v; }).slice(0, 5);
    var birim = analizOge === 'kcal' ? ' kcal' : ' g';
    tb.innerHTML = s.length ? s.map(function(e, i){ return '<tr><td><span class="kb-kisa">' + (i + 1) + '</span></td><td class="kb-ana"><div class="rcp-name">' + esc(e.ad) + '</div><div class="rcp-by">' + e.say + ' kez</div></td><td><span class="kb-kisa">' + bicim(e.v, analizOge === 'kcal' ? 0 : 1) + birim + '</span></td><td><span class="kb-kisa">' + (tum ? '%' + Math.round(e.v / tum * 100) : '—') + '</span></td></tr>'; }).join('')
      : '<tr><td colspan="4"><p class="fhint">Bu kapsamda kalem yok.</p></td></tr>';
  }
  function uyariCiz(gunT){
    var u = document.querySelector('[data-plan-uyari]'); if (!u) return;
    var h = hedef(), sap = gunT.filter(function(x){ var s = sapma(x.t.kcal, h); return x.t.kcal && s.durum === 'Sapma'; }), bos = gunT.filter(function(x){ return !x.say; }), mo = makro(), m = [];
    if (sap.length) m.push('<div class="kb-bant uyari">' + ik('fa-gauge-high') + '<span><b>' + sap.length + ' gün hedeften sapıyor:</b> ' + sap.map(function(x){ return gunAd(x.g); }).join(', ') + '.</span></div>');
    if (bos.length) m.push('<div class="kb-bant uyari">' + ik('fa-calendar-xmark') + '<span><b>' + bos.length + ' gün boş:</b> ' + (bos.length > 6 ? bos.length + ' gün' : bos.map(function(x){ return gunAd(x.g); }).join(', ')) + '. Boş gün gönderilmez; her güne en az bir öğün ekle.</span></div>');
    if (mo.p + mo.k + mo.y !== 100) m.push('<div class="kb-bant uyari">' + ik('fa-scale-unbalanced') + '<span>Makro yüzdeleri %' + (mo.p + mo.k + mo.y) + '; %100 etmeli.</span></div>');
    if (!danisanAd() && !/sablon/.test(document.body.getAttribute('data-sayfa') || '')) m.push('<div class="kb-bant bilgi">' + ik('fa-user') + '<span>Danışan seçilince hassasiyet ve tahlil kuralları plana uygulanır.</span></div>');
    u.innerHTML = m.length ? m.join('') : '<div class="kb-bant bilgi">' + ik('fa-circle-check') + '<span>Uyarı yok. Plan kurallardan geçti.</span></div>';
  }

  /* ---------- kalem çekmecesi: katalogdan değer ---------- */
  function datalist(){
    var d = document.getElementById('pkKatalogListe');
    if (!d) { d = document.createElement('datalist'); d.id = 'pkKatalogListe'; document.body.appendChild(d); }
    d.innerHTML = BESIN.map(function(b){ return '<option value="' + esc(b.ad) + '">Besin · ' + esc(b.grup) + '</option>'; }).join('') + TARIF.map(function(t){ return '<option value="' + esc(t.ad) + '">Tarif · ' + esc(KATEGORI[t.kategori] || '') + '</option>'; }).join('') + receteler().map(function(t){ return '<option value="' + esc(t.ad) + '">Reçetem</option>'; }).join('');
    return d;
  }
  function kalemKap(t){ var k = t && t.closest && t.closest('.kb-cekmece, .kb-pencere'); return k && k._sf && k._sf.L === L ? k : null; }
  function kapAlan(k, a){ return k.querySelector('[data-alan="' + a + '"]'); }
  function kapYaz(k, a, v){ var el = kapAlan(k, a); if (el && el.value !== v) el.value = v; }
  function turSec(k, v){ var s = kapAlan(k, 'tur'); if (!s || s.dataset.deger === v) return; var o = s.querySelector('button[data-deger="' + v + '"]'); s.dataset.deger = v; s.classList.add('is-dolu'); $$('button[data-deger]', s).forEach(function(x){ x.classList.toggle('is-sec', x === o); }); var l = s.querySelector('.ks-deger'); if (l && o) l.textContent = o.getAttribute('data-ad'); }
  function kalemHesapla(k){
    var adI = kapAlan(k, 'ad'); if (!adI) return;
    adI.setAttribute('list', datalist().id);
    var turEl = kapAlan(k, 'tur'), tur = turEl ? turEl.dataset.deger : '', ad = adI.value, m = kapAlan(k, 'miktar');
    var deg = ['kcal', 'protein', 'karb', 'yag', 'lif'];
    if (tur === 'serbest') { deg.forEach(function(a){ var el = kapAlan(k, a); if (el) el.readOnly = false; }); return; }
    var c = null;
    if (tur) c = katalogBul(tur, ad); else { var b = katalogBul('', ad); if (b) { tur = b.tur; c = b.c; turSec(k, tur); } }
    deg.forEach(function(a){ var el = kapAlan(k, a); if (el) { el.readOnly = !!c; el.title = c ? 'Katalog değerinden hesaplanır' : ''; } });
    if (!c) return;
    if (m && !m.value.trim()) m.value = bicim(c.vars || 1, 1);
    var d = hesapla(tur, c, m ? m.value : 1);
    kapYaz(k, 'olcu', d.olcu); kapYaz(k, 'kcal', bicim(d.kcal)); kapYaz(k, 'protein', bicim(d.protein, 1)); kapYaz(k, 'karb', bicim(d.karb, 1)); kapYaz(k, 'yag', bicim(d.yag, 1)); kapYaz(k, 'lif', bicim(d.lif, 1));
    var og = kapAlan(k, 'ogun'), sa = kapAlan(k, 'saat'); if (og && sa && og.dataset.deger && !sa.value) sa.value = ogun(og.dataset.deger).saat;
  }
  document.addEventListener('input', function(e){ var k = kalemKap(e.target); if (k && e.target.matches('[data-alan="ad"], [data-alan="miktar"]')) kalemHesapla(k); });
  document.addEventListener('change', function(e){ var k = kalemKap(e.target); if (k && e.target.matches('[data-alan="ad"]')) kalemHesapla(k); });
  document.addEventListener('kb-secim', function(e){ var k = kalemKap(e.target); if (k && e.target.matches('[data-alan="tur"], [data-alan="ogun"]')) kalemHesapla(k); });
  document.addEventListener('focusin', function(e){ var k = kalemKap(e.target); if (k && e.target.matches('[data-alan="ad"]')) e.target.setAttribute('list', datalist().id); });

  /* ---------- öğüne ekle panosu (canlı plan ekranı: Yemekler · Besin Kütüphanesi · Serbest) ---------- */
  var pano = document.querySelector('[data-plan-ekle]');
  function eklenecekYer(){ var g = document.querySelector('[data-plan-hedef-gun]'), o = document.querySelector('[data-plan-hedef-ogun]'); return { gun: (g && g.dataset.deger) || '1', ogun: (o && o.dataset.deger) || 'kahvalti' }; }
  function kalemOlustur(tur, c, miktar){ var y = eklenecekYer(), d = hesapla(tur, c, miktar); return { gun: y.gun, ogun: y.ogun, saat: ogun(y.ogun).saat, tur: tur, ad: c.ad, miktar: bicim(sayi(miktar), 1), olcu: d.olcu, kcal: bicim(d.kcal), protein: bicim(d.protein, 1), karb: bicim(d.karb, 1), yag: bicim(d.yag, 1), lif: bicim(d.lif, 1), alternatif: '' }; }
  function ekleBildir(k, tr){ yenile(); bildir('“' + k.ad + '” ' + gunAd(k.gun) + ', ' + ogun(k.ogun).ad + ' öğününe eklendi', function(){ tr.remove(); yenile(); }); }
  function besinListeCiz(){
    var tb = document.querySelector('[data-plan-besinler]'); if (!tb) return;
    var ks = document.querySelector('[data-plan-besin-kategori]'), kc = document.querySelector('[data-plan-besin-kcal]'), ara = document.querySelector('[data-plan-besin-ara]');
    var kat = ks ? ks.dataset.deger : '', aralik = kc ? kc.dataset.deger : '', q = kucuk(ara && ara.value).trim();
    var l = BESIN.filter(function(b){
      if (kat && kat !== 'tumu' && kat !== b.grup) return false;
      if (q && kucuk(b.ad).indexOf(q) < 0) return false;
      if (aralik && aralik !== 'tumu') { var p = { '150-alti': [0, 150], '150-300': [150, 300], '300-500': [300, 500], '500-ustu': [500, 99999] }[aralik]; if (p && !(b.kcal >= p[0] && b.kcal < p[1])) return false; }
      return true;
    });
    tb.innerHTML = l.map(function(b){ var i = BESIN.indexOf(b); return '<tr><td class="kb-ana"><div class="rcp-name">' + esc(b.ad) + '</div><div class="rcp-by">' + esc(b.grup) + '</div></td><td><span class="kb-kisa">' + esc(b.porsiyon ? '1 ' + b.porsiyon : '100 g') + '</span></td><td><span class="kb-kisa">' + bicim(b.kcal) + ' kcal</span></td><td><div class="row-acts"><button type="button" class="btn btn-ghost btn-sm" data-pk="besin-ekle" data-i="' + i + '">' + ik('fa-plus') + 'Ekle</button></div></td></tr>'; }).join('');
    var bos = document.querySelector('[data-plan-besin-bos]'); if (bos) bos.hidden = l.length > 0;
  }
  function tarifListeCiz(){
    var tb = document.querySelector('[data-plan-tarifler]'); if (!tb) return;
    var l = receteler().map(function(t, i){ return { t: t, tur: 'recete', i: i }; }).concat(TARIF.map(function(t, i){ return { t: t, tur: 'tarif', i: i }; }));
    tb.innerHTML = l.map(function(x){ return '<tr><td class="kb-ana"><div class="rcp-name">' + esc(x.t.ad) + '</div><div class="rcp-by">' + (x.tur === 'recete' ? 'Reçetem' : 'Dada Gastro') + ' · ' + esc(KATEGORI[x.t.kategori] || '—') + '</div></td><td><span class="kb-kisa">' + bicim(x.t.kcal) + ' kcal</span></td><td><div class="row-acts">' + (x.tur === 'recete' ? '<button type="button" class="ia-btn danger" data-pk="recete-sil" data-i="' + x.i + '" aria-label="Reçeteyi sil" title="Reçeteyi sil">' + ik('fa-trash') + '</button>' : '') + '<button type="button" class="btn btn-ghost btn-sm" data-pk="tarif-ekle" data-tur="' + x.tur + '" data-i="' + x.i + '">' + ik('fa-plus') + 'Ekle</button></div></td></tr>'; }).join('');
  }
  function panoAlan(pn, id){ var k = document.querySelector('[data-plan-pano="' + pn + '"]'); return k ? k.querySelector('[data-alan-id="' + id + '"]') : null; }
  function tarifKaydet(ekle){
    var ad = panoAlan('yemek', 'tarif-adi'), kat = document.querySelector('[data-plan-tarif-kategori]'), kc = panoAlan('yemek', 'enerji-kcal');
    var eksik = []; if (!ad || !ad.value.trim()) eksik.push(ad); if (!kat || !kat.dataset.deger || kat.dataset.deger === 'kayit') eksik.push(kat); if (!kc || !sayi(kc.value)) eksik.push(kc);
    $$('.frow.has-error', pano).forEach(function(r){ r.classList.remove('has-error'); });
    if (eksik.length) { eksik.forEach(function(x){ var r = x && x.closest('.frow'); if (r) r.classList.add('has-error'); }); bildir('Tarif adı, kategori ve enerji zorunlu', null, 'uyari'); return; }
    var r = { ad: ad.value.trim(), kategori: kat.dataset.deger, kcal: sayi(kc.value), p: sayi((panoAlan('yemek', 'protein-g') || {}).value), k: sayi((panoAlan('yemek', 'karb-g') || {}).value), y: sayi((panoAlan('yemek', 'yag-g') || {}).value), lif: sayi((panoAlan('yemek', 'lif-g') || {}).value),
      malzemeler: String((panoAlan('yemek', 'malzemeler-her-satira-bir-malzeme') || {}).value || '').split('\n').map(function(x){ return x.trim(); }).filter(Boolean), hazirlanis: (panoAlan('yemek', 'hazirlanisi-istege-bagli') || {}).value || '', etiketler: $$('[data-plan-tarif-etiket] input:checked').map(function(x){ return x.value; }) };
    var l = receteler().filter(function(x){ return kucuk(x.ad) !== kucuk(r.ad); }); l.unshift(r); sakla(RKEY, l);
    [ad, kc, panoAlan('yemek', 'protein-g'), panoAlan('yemek', 'karb-g'), panoAlan('yemek', 'yag-g'), panoAlan('yemek', 'lif-g'), panoAlan('yemek', 'malzemeler-her-satira-bir-malzeme'), panoAlan('yemek', 'hazirlanisi-istege-bagli')].forEach(function(x){ if (x) x.value = ''; });
    $$('[data-plan-tarif-etiket] input').forEach(function(x){ x.checked = false; });
    tarifListeCiz(); datalist();
    if (ekle) { var k = kalemOlustur('recete', r, 1), tr = satirEkle(k); ekleBildir(k, tr); }
    else bildir('“' + r.ad + '” Reçetelerime kaydedildi');
  }
  function serbestEkle(){
    var ad = panoAlan('serbest', 'kalem-adi-zorunlu'), kc = panoAlan('serbest', 'enerji-kcal-zorunlu');
    $$('.frow.has-error', pano).forEach(function(r){ r.classList.remove('has-error'); });
    if (!ad || !ad.value.trim() || !kc || kc.value.trim() === '') { [ad, kc].forEach(function(x){ if (x && !x.value.trim()) x.closest('.frow').classList.add('has-error'); }); bildir('Kalem adı ve enerji zorunlu', null, 'uyari'); return; }
    var y = eklenecekYer(), olcu = (panoAlan('serbest', 'olcu') || {}).value || '', mk = panoAlan('serbest', 'miktar'), br = document.querySelector('[data-plan-serbest-birim]');
    var bc = birimCoz({ ad: 'x', miktar: mk ? mk.value.trim() || '1' : olcu ? '' : '1', olcu: br ? br.dataset.deger || 'porsiyon' : olcu });
    var k = { gun: y.gun, ogun: y.ogun, saat: ogun(y.ogun).saat, tur: 'serbest', ad: ad.value.trim(), miktar: bc.miktar || '1', birim: bc.birim, olcu: bc.olcu || 'porsiyon', kcal: bicim(sayi(kc.value)), protein: bicim(sayi((panoAlan('serbest', 'protein-g') || {}).value), 1), karb: bicim(sayi((panoAlan('serbest', 'karbonhidrat-g') || {}).value), 1), yag: bicim(sayi((panoAlan('serbest', 'yag-g') || {}).value), 1), lif: '0', alternatif: '' };
    var tr = satirEkle(k);
    [ad, kc, mk, panoAlan('serbest', 'olcu'), panoAlan('serbest', 'protein-g'), panoAlan('serbest', 'karbonhidrat-g'), panoAlan('serbest', 'yag-g')].forEach(function(x){ if (x) x.value = ''; });
    ekleBildir(k, tr);
  }
  if (pano) {
    besinListeCiz(); tarifListeCiz();
    pano.addEventListener('kb-secim', function(e){ if (e.target.matches('[data-plan-besin-kategori], [data-plan-besin-kcal]')) besinListeCiz(); });
    pano.addEventListener('input', function(e){ if (e.target.matches('[data-plan-besin-ara]')) besinListeCiz(); });
  }

  /* ---------- danışana gönder (canlı gondermeyeHazir + onay) ---------- */
  var gonderOnayli = false;
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-plan-gonder]'); if (!b) return;
    if (gonderOnayli) { gonderOnayli = false; return; }
    if (b.classList.contains('is-pasif')) return; /* çekirdek önce eksik zorunlu alanları gösterir */
    e.preventDefault(); e.stopImmediatePropagation();
    var n = gunSayisi(), bos = [], mo = makro();
    for (var g = 1; g <= n; g++) if (!gunKalemleri(g).length) bos.push(g);
    if (adEl && !adEl.value.trim()) { bildir('Plan adı olmadan gönderilemez', null, 'hata'); adEl.focus(); return; }
    if (!danisanAd()) { bildir('Göndermek için danışan seç', null, 'hata'); return; }
    if (!satirlar().length) { bildir('Plan boş, önce kalem ekle', null, 'hata'); return; }
    if (mo.p + mo.k + mo.y !== 100) { bildir('Makro yüzdeleri %100 etmeli', null, 'hata'); return; }
    if (bos.length) { bildir(bos.length + ' gün boş: ' + bos.map(gunAd).join(', ') + '. Boş gün gönderilmez; her güne en az bir öğün ekle', null, 'hata'); return; }
    var ort = 0; for (var i = 1; i <= n; i++) ort += topla(gunKalemleri(i)).kcal; ort = ort / n;
    window.kbOnay({ ikon: 'fa-paper-plane', baslik: 'Plan danışana gönderilsin mi?', metin: 'Danışan: ' + danisanAd() + ' · Plan: ' + planAd() + ' · Ortalama / hedef: ' + bicim(ort) + ' / ' + bicim(hedef()) + ' kcal. Danışan planı Beslenme Planım ekranında görecek.', evet: 'Gönder', evetIs: function(){ gonderOnayli = true; b.click(); } });
  }, true);

  /* Diğer (⋯) menüsü sonradan eklenen kalemde de çekirdekte açılır (bilesen.js EK11 Y1); sayfada yedek yok. */

  /* ---------- olaylar ---------- */
  document.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return;
    var p = t.closest('[data-plan]');
    if (p) {
      var a = p.getAttribute('data-plan');
      var sz = L.querySelector('[data-suz="suz"]');
      if (a === 'ogun-ac') ogunAc(); else if (a === 'kopyala-ac') kopyaAc(sayi(sz && sz.dataset.deger) || 1); else if (a === 'hafta-ac') haftaAc(Math.ceil((sayi(sz && sz.dataset.deger) || 1) / haftaGun())); else if (a === 'temizle-ac') temizleAc();
      else if (a === 'sablon-ac') sablonAc(); else if (a === 'sablon-kaydet') sablonKaydet(); else if (a === 'onizle-ac') onizleAc(); else if (a === 'alisveris-ac') alisverisAc(); else if (a === 'yazdir') window.print();
      else if (a === 'k-kopyala' || a === 'k-tumu') {
        var menu = p.closest('.kb-diger-menu'), tr = (menu && menu._satir) || p.closest('tr[data-satir]');
        $$('.kb-diger-menu.open').forEach(function(m){ m.classList.remove('open'); });
        if (!tr) return; if (a === 'k-kopyala') kopyaAc(null, tr); else tumGunlere(tr);
      }
      else return;
      e.preventDefault(); return;
    }
    var q = t.closest('[data-pk]'), k = acik();
    if (q) {
      var c = q.getAttribute('data-pk'); e.preventDefault();
      if (c === 'ogun-uygula') ogunUygula(k); else if (c === 'kopyala') kopyala(k); else if (c === 'hafta-kopyala') haftaKopyala(k); else if (c === 'temizle') temizle(k); else if (c === 'sablon-uygula') sablonUygula(k);
      else if (c === 'alis-kopyala') alisKopyala(); else if (c === 'yazdir') { window.kbKapat(); window.print(); }
      else if (c === 'besin-ekle') { var b = BESIN[+q.getAttribute('data-i')], kb = kalemOlustur('besin', b, b.vars), trb = satirEkle(kb); ekleBildir(kb, trb); }
      else if (c === 'tarif-ekle') { var tt = q.getAttribute('data-tur'), x = tt === 'recete' ? receteler()[+q.getAttribute('data-i')] : TARIF[+q.getAttribute('data-i')], kt = kalemOlustur(tt, x, 1), trt = satirEkle(kt); ekleBildir(kt, trt); }
      else if (c === 'recete-sil') { var i = +q.getAttribute('data-i'), l = receteler(), r = l[i]; window.kbOnay({ tehlike: true, baslik: 'Reçete silinsin mi?', metin: '“' + r.ad + '” Reçetelerimden kaldırılır; plandaki kalemler kalır.', evet: 'Sil', evetIs: function(){ l.splice(i, 1); sakla(RKEY, l); tarifListeCiz(); datalist(); bildir('Reçete silindi', function(){ var m = receteler(); m.splice(i, 0, r); sakla(RKEY, m); tarifListeCiz(); }); } }); }
      else if (c === 'tarif-kaydet') tarifKaydet(true); else if (c === 'tarif-yalniz') tarifKaydet(false); else if (c === 'serbest-ekle') serbestEkle();
      else if (c === 'kategori-tum') { var ks = document.querySelector('[data-plan-besin-kategori]'), kc = document.querySelector('[data-plan-besin-kcal]'); [ks, kc].forEach(function(s){ if (!s) return; var o = s.querySelector('button[data-deger="tumu"]'); if (o) o.click(); }); var ar = document.querySelector('[data-plan-besin-ara]'); if (ar) ar.value = ''; besinListeCiz(); }
      else if (c === 'serbest-gec') { var sk = (pano || document).querySelector('.sa-form-tab[data-panel$="-2"]'); if (sk) sk.click(); }
      return;
    }
    var hh = t.closest('[data-pk-hafta-hizli]'); if (hh && k) { haftaHizli(k, hh.getAttribute('data-pk-hafta-hizli')); return; }
    var hz = t.closest('[data-pk-hizli]'); if (hz && k) { kopyaHizli(k, hz.getAttribute('data-pk-hizli')); return; }
    var og = t.closest('[data-pk-oniz-gun]'); if (og) { onizGun = +og.getAttribute('data-pk-oniz-gun'); var kap = og.closest('[data-pk-oniz]'); if (kap) kap.innerHTML = onizleHtml(); return; }
    var mh = t.closest('[data-plan-makro-hazir] .chip');
    if (mh) { var v = mh.getAttribute('data-deger').split(','); ['p', 'k', 'y'].forEach(function(x, i){ if (makroEl[x]) { makroEl[x].value = v[i]; makroEl[x].dispatchEvent(new Event('input', { bubbles: true })); } }); var F = mh.closest('[data-form]'); if (F) F.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: '' } })); ozetCiz(); return; }
    var og2 = t.closest('[data-plan-oge] .chip');
    if (og2) { analizOge = og2.getAttribute('data-deger'); $$('[data-plan-oge] .chip').forEach(function(c){ c.classList.toggle('is-on', c === og2); c.setAttribute('aria-pressed', c === og2 ? 'true' : 'false'); }); katkiCiz(); }
  });
  document.addEventListener('change', function(e){ var k = acik(); if (k && e.target.matches('input[name="pkHedef"], input[name="pkTur"], input[name="pkKip"]')) kopyaHedefCiz(k); if (k && e.target.matches('input[name="pkHafta"]')) haftaHedefCiz(k); });
  document.addEventListener('kb-secim', function(e){
    if (e.target.matches('[data-pk-alan="haftaKaynak"]') && acik()) { haftaHedefCiz(acik()); return; }
    var k = acik(); if (k && k.contains(e.target) && document.getElementById('pkKopya') && e.target.matches('[data-pk-alan]')) {
      if (e.target.matches('[data-pk-alan="plan"]')) { /* kaynak plan değişince kaynak gün listesi o planın günleri */
        var dis = kopyaKaynakGunleri(k), sec = k.querySelector('[data-pk-alan="kaynak"]');
        if (sec) { var gs = {}; (dis || []).forEach(function(x){ gs[x.gun] = (gs[x.gun] || 0) + sayi(x.kcal); }); $$('.kb-secim-liste button[data-deger]', sec).forEach(function(b){ var g = b.getAttribute('data-deger'); var t = dis ? gs[g] || 0 : topla(gunKalemleri(g)).kcal; b.textContent = gunAd(g) + ' (' + bicim(t) + ' kcal)'; b.setAttribute('data-ad', b.textContent); }); }
      }
      kopyaHedefCiz(k);
    }
    if (e.target.matches('[data-plan-kapsam]')) katkiCiz();
    if (sureSecim() && sureSecim() === e.target) { if (!window.kbDolduruluyor && !window.kbKuruluyor && sureSor()) return; var yn = window.kbDolduruluyor || window.kbKuruluyor ? [] : yinele(gunSayisi()); if (yn.length) { yenile(); bildir('İlk haftanın öğünleri sonraki haftaya da yazıldı', geriAl(yn, [])); } sureYazildi(); }
  });
  /* plan süresi (1, 7, 14 gün) kısalınca dolu günler silinecekse önce sorulur; vazgeçilirse eski süre kalır */
  var eskiSure = gunSayisi();
  function sureYazildi(){ eskiSure = gunSayisi(); sablonOgunleri(); ozetCiz(); var bh = document.querySelector('[data-plan-bitis]'); if (bh) bh.textContent = 'Plan ' + eskiSure + ' gün'; }
  function sureSec(v){ var s = sureSecim(); $$('button[data-deger]', s.querySelector('.kb-secim-liste') || document.getElementById(s.querySelector('.kb-secim-btn').getAttribute('data-acilir'))).forEach(function(b){ var on = b.getAttribute('data-deger') === String(v); b.classList.toggle('is-sec', on); if (on) s.querySelector('.ks-deger').textContent = b.getAttribute('data-ad') || b.textContent; }); s.setAttribute('data-deger', v); }
  function sureSor(){
    var n = gunSayisi(), e = eskiSure, l = disari(n); if (n >= e || !l.length) return false;
    sureSec(e); window.kbOnay({ tehlike: true, ikon: 'fa-calendar-xmark', baslik: 'Plan ' + n + ' güne insin mi?', metin: n + '. günden sonrasına yazılmış ' + l.length + ' kalem silinir.', evet: 'Süreyi Kısalt', evetIs: function(){
      sureSec(n); var g = disariSil(n); yenile(); sureYazildi(); bildir('Plan ' + n + ' güne indi, ' + l.length + ' kalem silindi', function(){ sureSec(e); sureYazildi(); g(); });
    } });
    return true;
  }
  [hedefEl, makroEl.p, makroEl.k, makroEl.y].forEach(function(el){ if (el) el.addEventListener('input', ozetCiz); });
  L.addEventListener('kb-liste-yenile', function(){ setTimeout(ozetCiz, 0); });
  window.addEventListener('beforeprint', function(){ ozetCiz(); });

  /* yalnız ilk haftası yazılmış plan, süresi uzunsa haftalar boyunca aynı döner: 8. gün = 1. gün */
  function yinele(n){
    var s = satirlar(), gun = function(r){ return sayi(r.getAttribute('data-deger-gun')); }, e = [], g; if (n <= 7 || !s.length || s.some(function(r){ return gun(r) > 7; })) return e;
    for (g = 8; g <= n; g++) s.forEach(function(r){ if (gun(r) !== (g - 1) % 7 + 1) return; var k = kalem(r), y; k.gun = String(g); if ((y = satirEkle(k))) e.push(y); });
    return e;
  }
  /* her şablonun kendi örnek günleri (plan-ornek.js); sayfada yazılı satırlar başka plana aitse değişir */
  var GUNLER = window.DADA_PLAN_ORNEK || {};
  (function(){
    var Q = new URLSearchParams(location.search), b = document.querySelector('.kb-secim-btn[aria-label="Plan şablonu"]'), id = b ? b.closest('.kb-secim').dataset.deger : Q.get('id') || L.getAttribute('data-ornek-plan'), OZGU = window.DADA_ATAMA_ORNEK || {}, kisi = b && Object.prototype.hasOwnProperty.call(OZGU, Q.get('id')) ? OZGU[Q.get('id')] : null; /* atamada danışana özel yazılmış günler şablonun önüne geçer */
    if (Q.get('yeni') === '1' || !L.hasAttribute('data-ornek-plan') || !(kisi || Object.prototype.hasOwnProperty.call(GUNLER, id))) return;
    ((window.DADA_PLAN_KAPALI || {})[id] || []).forEach(function(o){ ogun(o).acik = false; });
    if (!kisi && L.getAttribute('data-ornek-plan') === id) return;
    satirlar().forEach(function(r){ r.remove(); }); (kisi || GUNLER[id]).forEach(function(k){ satirEkle(k).removeAttribute('data-sf-yeni'); }); yenile(true);
  })();
  if (sureSecim() && new URLSearchParams(location.search).get('yeni') !== '1') yinele(gunSayisi()).forEach(function(r){ r.removeAttribute('data-sf-yeni'); });
  sablonOgunleri(); ozetCiz();
  function gunYaz(n){ L.setAttribute('data-gun-sayisi', n); sablonOgunleri(); ozetCiz(); }
  window.kbPlanKurucu = { L: L, satirlar: satirlar, gunSayisi: gunSayisi, gunYaz: gunYaz, yinele: yinele, alisveris: alisveris, katalog: { besin: BESIN, tarif: TARIF, recete: receteler }, pano: pano,
    kalem: kalem, satirYaz: satirYaz, satirEkle: satirEkle, yenile: yenile, ozetCiz: ozetCiz, ogunler: OGUN, acikOgunler: acikOgunler, ogun: ogun, gunKalemleri: gunKalemleri, topla: topla, hedef: hedef, gunAd: gunAd,
    birimler: birimler, birimCoz: birimCoz, hesapla: hesapla, katalogBul: katalogBul, sayi: sayi, bicim: bicim, kopyaAc: kopyaAc, temizle: temizle, tumGunlere: tumGunlere, haftaAc: haftaAc, haftaUygula: haftaUygula, disari: disari, disariSil: disariSil };
  document.dispatchEvent(new CustomEvent('kb-plan-hazir'));
})();
