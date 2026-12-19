/* Performans ve Metrikler + Reklam Raporları · panele özel ek (dört panelde aynı dosya)
   - "Kimin rakamı" süzgeci: reklam veren / kreatif / sponsor; kartları, grafiği, tabloyu, CSV'yi birlikte daraltır
   - her kartın altında rakamın kime ait olduğu yazar; formüller kısa ipucunda
   - kampanya toplamı tutan panelde (RAPOR.reklam.toplam) sayfanın tamamını bu dosya çizer (html[data-rp-bekle])
   - rapor sayfası: reklam verenin göreceği belge sayfada görünür; toplam raporunda ek bölümler
   - reklam veren kipi (RAPOR.verenKipi): rapor sayfasının bölümleri ve kampanya toplamı tutan panelin performansı aynı hesapla çizilir;
     "Kimin rakamı", satış ortağı ve dönüşüm satırları yoktur. Kaynak: ortak-v3/rapor/reklam-rapor-ek.js
   Sayılar yalnız window.RAPOR (ölçüm) ve window.RAPOR_EK (panel kayıtları) nesnelerinden toplanır. */
(function(){
  'use strict';
  var RP = window.RP, R = window.RAPOR, EK = window.RAPOR_EK || {}; if(!RP || !R || !R.reklam) return;
  var H = RP.hesap, RKL = R.reklam, esc = RP.esc, sayi = RP.sayi, yuzde = RP.yuzde, TUM = RKL.kampanyalar.slice();
  var $ = function(s, k){ return (k || document).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var gun = RP.gun, kok = $('[data-rp]'); if(!kok) return;
  var KIP = !!R.verenKipi, GOR = RP.gorselAdi(), gor = KIP ? 'reklam görseli' : 'kreatif';
  var tr = function(s){ return (s || '').toLocaleLowerCase('tr-TR'); };

  /* ---------- "Nike'ın", "Solgar'ın", "Garmin'in" ---------- */
  var OKUNUS = { 'Nike':'ın', 'ASICS':'in', 'A101':'in', 'Macro Center':'ın', 'Macrocenter':'ın', 'Uber Eats':'in', 'Dr. Schär':'in', 'Humm Organic':'in' };
  function nin(ad){
    if(OKUNUS[ad]) return ad + '’' + OKUNUS[ad];
    var s = tr(ad).replace(/[^a-zçğıöşü]/g, ''), u = (s.match(/[aeıioöuü]/g) || ['i']).pop(), son = s.slice(-1), e = { a:'ı', 'ı':'ı', e:'i', i:'i', o:'u', u:'u', 'ö':'ü', 'ü':'ü' };
    if(son === 'y' && /[^aeıioöuü]y$/.test(s)) return ad + '’nin';
    return ad + '’' + (/[aeıioöuü]/.test(son) ? 'n' : '') + e[u] + 'n';
  }
  var EKI = { 'Görünür gösterim':'görünür gösterimi', 'Gösterim':'gösterimi', 'Tıklama':'tıklaması', 'Tıklama oranı':'tıklama oranı', 'CTR':'tıklama oranı', 'Görünürlük oranı':'görünürlük oranı', 'Döngü gösterimi':'döngü gösterimi', 'Ölçülen kampanya':'ölçülen kampanyası', 'Yayındaki reklam':'yayındaki reklamı', 'Dönüşüm':'dönüşümü', 'Etkileşim':'etkileşimi', 'Günlük ortalama':'günlük ortalama gösterimi', 'Gösterim değişimi':'gösterim değişimi', 'Günlük ortalama tekil':'günlük ortalama tekil ziyaretçisi', 'Günlük sıklık':'günlük sıklığı', 'Hedefe ulaşma':'hedefe ulaşma oranı', 'Yeni marka takipçisi':'yeni takipçisi', 'Sunulan gösterim':'sunulan gösterimi', 'Gösterim limiti':'limit kullanımı' };
  if(KIP) EKI['Yayındaki görsel'] = 'yayındaki görseli';
  var ORAN = /oran|CTR|değişim|ortalama|sıklık/i;
  var IPUCU = {
    'Yayındaki reklam': RKL.toplam ? 'Bugün yayında olan kampanyaların aktif ' + gor + ' sayısı.' : 'Dönemin ölçülen son gününde gösterilen ' + gor + ' sayısı.',
    'Tıklama oranı': 'Tıklama ÷ ' + (RKL.toplam ? 'gösterim' : 'görünür gösterim') + ' × 100.',
    'CTR': 'Tıklama ÷ ' + (RKL.toplam ? 'gösterim' : 'görünür gösterim') + ' × 100.',
    'Görünürlük oranı': 'Görünür gösterim ÷ sunulan gösterim × 100.',
    'Gösterim değişimi': '(Son dönemin günlük ortalaması − önceki dönemin günlük ortalaması) ÷ önceki dönemin günlük ortalaması × 100.',
    'Günlük ortalama': 'Gösterim ÷ yayında geçen gün.',
    'Etkileşim': 'Kombin noktası açma, vitrin kaydırma gibi tıklama dışı hareketler. Kampanyadaki tıklama ve etkileşim toplamından tıklama çıkarılır.',
    'Dönüşüm': EK.isbirligi ? 'Reklamdan sonra gelen ve üyenin izniyle sayılan sonuç. Yalnız iş birliği raporlarında tutulur.' : 'Reklamdan sonra yapılan satış ya da kayıt. Kampanyalarda sayılmıyor; ölçüm olmadığı için rakam gösterilmez.'
  };
  if(!RKL.toplam) ['Görünür gösterim', 'Tıklama', 'Döngü gösterimi'].forEach(function(a){ IPUCU[a] = 'Değişim: (bu dönem − karşılaştırılan dönem) ÷ karşılaştırılan dönem × 100.'; });
  function ipucuH(ad, metin){ return '<button type="button" class="rr-ipucu" data-rr-ipucu aria-label="' + esc(ad + ': ' + metin) + '"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span class="rr-balon" aria-hidden="true">' + esc(metin) + '</span></button>'; }
  document.addEventListener('click', function(e){ var b = e.target.closest('[data-rr-ipucu]'); $$('[data-rr-ipucu].is-acik').forEach(function(x){ if(x !== b) x.classList.remove('is-acik'); }); if(b){ b.classList.toggle('is-acik'); balonYer(b); } });
  /* balon ekranın ya da kartın dışına taşmaz */
  function balonYer(b){ var n = $('.rr-balon', b); n.style.marginLeft = ''; var r = n.getBoundingClientRect(), g = document.documentElement.clientWidth - 12, k = r.right > g ? g - r.right : r.left < 12 ? 12 - r.left : 0; if(k) n.style.marginLeft = 2 * k + 'px'; }
  ['mouseover', 'focusin'].forEach(function(o){ document.addEventListener(o, function(e){ var b = e.target.closest && e.target.closest('[data-rr-ipucu]'); if(b) balonYer(b); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') $$('[data-rr-ipucu].is-acik').forEach(function(x){ x.classList.remove('is-acik'); }); });

  /* kartlara "kimin rakamı" satırı ve ipucu */
  function kartlariYaz(kap, kimden){
    $$('.kpi-card', kap).forEach(function(k){
      var l = $('.kpi-lbl', k); if(!l) return; var ad = l.dataset.rrAd || l.textContent.trim(); l.dataset.rrAd = ad;
      var s = $('.rr-kim', k); if(!s){ s = document.createElement('div'); s.className = 'rr-kim'; l.parentNode.appendChild(s); }
      var m = kimden(ad); if(s.textContent !== m) s.textContent = m;
      if(IPUCU[ad] && !$('.rr-ipucu', l)) l.insertAdjacentHTML('beforeend', ipucuH(ad, IPUCU[ad]));
    });
  }

  if(KIP) IPUCU['Yayındaki görsel'] = 'Bugün yayında olan reklamların aktif görsel sayısı.';
  /* reklam veren panelinin Performansım sayfası: yalnız formül ipuçları (rakamın kime ait olduğu sayfadan belli) */
  RP.kartEk = function(kap){ $$('.kpi-card .kpi-lbl', kap).forEach(function(l){ var ad = l.textContent.trim(); if(IPUCU[ad] && !$('.rr-ipucu', l)) l.insertAdjacentHTML('beforeend', ipucuH(ad, IPUCU[ad])); }); };

  /* ---------- süzgeç durumu ---------- */
  var F = { veren:'', kreatif:'', sponsor:'' }, KR = [];
  if(RKL.toplam) (EK.kreatif || []).forEach(function(k){ KR.push({ id:k.id, ad:k.ad, veren:k.marka, alt:k.marka + ' · ' + k.alan + (k.durum === 'Taslak' ? ' · Taslak' : ''), kampanya:k.kampanya, kayit:k }); });
  else TUM.forEach(function(K){ K.kreatif.forEach(function(k){ KR.push({ id:K.id + '~' + k.kod, ad:k.ad, veren:K.veren, alt:K.veren + ' · ' + RKL.alanlar[k.alan][0], kampanya:K.id, kod:k.kod }); }); });
  /* Kreatifler listesindeki kayıt: günlük ölçümde karşılığı varsa ona bağlanır, yoksa kendi toplam sayımıyla seçilir */
  var ESLES = {}; (EK.liste || []).forEach(function(l){ var m = KR.filter(function(k){ return !k.liste && k.veren === l.marka && k.kod === l.alan; })[0]; if(m) ESLES[l.id] = m.id; else KR.push({ id:'l~' + l.id, ad:l.ad, veren:l.marka, alt:l.marka + ' · ' + l.yer, liste:l }); });
  var krBul = function(id){ return KR.filter(function(k){ return k.id === id; })[0]; };
  var SP = []; (EK.sponsor || []).forEach(function(s){ var x = SP.filter(function(y){ return y.ad === s.ad; })[0]; if(!x) SP.push(x = { ad:s.ad, is:[] }); x.is.push(s); });
  var olcuVar = function(m){ return TUM.some(function(k){ return k.veren === m; }) || (EK.kampanya || []).some(function(k){ return k.veren === m && k.durum === 'Yayında'; }); };
  function kimAd(){ var k = F.kreatif && krBul(F.kreatif); return k ? '“' + k.ad + '” kreatifinin' : F.sponsor ? 'Sponsor ' + nin(F.sponsor) : F.veren ? nin(F.veren) : ''; }
  function kim(ad){ var k = kimAd(); if(k && F.kreatif && ad === 'Yayındaki reklam') return k.replace(/ kreatifinin$/, ' kreatifi'); if(k) return k + ' ' + (EKI[ad] || tr(ad)); return 'Bütün reklam verenlerin ' + (ORAN.test(ad) ? (/değişim/.test(ad) ? 'değişimi' : 'ortalaması') : 'toplamı'); }
  function kimBaslik(){ var k = F.kreatif && krBul(F.kreatif); return k ? k.ad + ' · ' + k.alt : F.sponsor ? F.sponsor + ' (sponsor)' : F.veren || 'Bütün reklam verenler'; }
  var marka = function(){ var k = F.kreatif && krBul(F.kreatif); return k ? k.veren : F.sponsor || F.veren; };

  /* ---------- süzgeç satırı (aramalı .kb-secim) ---------- */
  function secimH(id, etk, bos, grup){
    return '<div class="kb-secim rr-secim" data-rr-sec="' + id + '" data-deger="" data-bos="' + esc(bos) + '"><button type="button" class="kb-secim-btn" data-acilir="rr-' + id + '" aria-expanded="false" aria-haspopup="listbox"><span class="ks-etk">' + esc(etk) + ':</span><span class="ks-deger">' + esc(bos) + '</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="pnl-menu kb-secim-menu" id="rr-' + id + '"><div class="kb-secim-ara"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="' + esc(etk) + ' ara" autocomplete="off"></div><div class="kb-secim-liste" role="listbox"><button type="button" data-deger="" data-ad="' + esc(bos) + '">' + esc(bos) + '</button>'
      + grup.map(function(g){ return (g[0] && g[1].length ? '<span class="ks-grup">' + esc(g[0]) + '</span>' : '') + g[1].map(function(o){ return '<button type="button" data-deger="' + esc(o[0]) + '" data-ad="' + esc(o[1]) + '"' + (o[3] ? ' data-veren="' + esc(o[3]) + '"' : '') + '>' + esc(o[1]) + (o[2] ? '<small>' + esc(o[2]) + '</small>' : '') + '</button>'; }).join(''); }).join('') + '</div><p class="kb-secim-bos" hidden>Eşleşen seçenek yok</p></div></div>';
  }
  function kimSatiri(){
    var yer = $('[data-rr-kim]', kok), sirala = function(a, b){ return a.localeCompare(b, 'tr'); }; if(!yer) return;
    var V = (EK.veren || []).slice(); TUM.forEach(function(k){ if(V.indexOf(k.veren) < 0) V.push(k.veren); }); KR.forEach(function(k){ if(V.indexOf(k.veren) < 0) V.push(k.veren); }); V.sort(sirala);
    var opt = function(v){ return [v, v]; }, krOpt = function(k){ return [k.id, k.ad, k.alt, k.veren]; };
    yer.innerHTML = '<div class="rr-kim-sec"><span class="rr-kim-bas">Kimin rakamı?</span>'
      + secimH('veren', 'Reklam veren', 'Bütün reklam verenler', [['Ölçümü olan', V.filter(olcuVar).map(opt)], ['Ölçümü olmayan', V.filter(function(v){ return !olcuVar(v); }).map(opt)]])
      + secimH('kreatif', 'Kreatif', 'Bütün kreatifler', [[EK.liste ? 'Günlük ölçümü olan' : '', KR.filter(function(k){ return !k.liste; }).map(krOpt)], ['Yalnız toplam sayımı olan', KR.filter(function(k){ return k.liste; }).map(krOpt)]])
      + (SP.length ? secimH('sponsor', 'Sponsor', 'Bütün sponsorlar', [['', SP.map(function(s){ return [s.ad, s.ad, s.is.map(function(i){ return i.is; }).join(', ')]; })]]) : '')
      + '<button type="button" class="btn btn-ghost btn-sm" data-rr-temizle hidden><i class="fa-solid fa-xmark" aria-hidden="true"></i>Temizle</button></div><p class="rr-kim-ozet" aria-live="polite"><i class="fa-solid fa-user-tag" aria-hidden="true"></i><span></span></p>';
    if(window.kbSecimKur) window.kbSecimKur(yer);
  }
  function secYaz(ad, v){ var s = $('[data-rr-sec="' + ad + '"]', kok); F[ad] = v; if(!s) return; s.dataset.deger = v; $$('.kb-secim-liste button', s).forEach(function(b){ var o = b.dataset.deger === v; b.classList.toggle('is-sec', o && v !== ''); if(o) $('.ks-deger', s).textContent = b.dataset.ad; }); s.classList.toggle('is-dolu', v !== ''); }
  function kreatifDaralt(){ var m = F.sponsor || F.veren; $$('[data-rr-sec="kreatif"] .kb-secim-liste button[data-veren]', kok).forEach(function(b){ b.classList.toggle('rr-disi', !!m && b.dataset.veren !== m); }); }
  function suz(){
    var k = F.kreatif && krBul(F.kreatif), m = marka();
    RKL.kampanyalar = RKL.toplam ? TUM.filter(function(K){ return (!m || K.veren === m) && (!k || K.id === k.kampanya); })
      : TUM.filter(function(K){ return (!m || K.veren === m) && (!k || K.id === k.kampanya); }).map(function(K){ return k ? Object.assign({}, K, { kreatif:K.kreatif.filter(function(x){ return x.kod === k.kod; }) }) : K; });
    var t = $('[data-rr-temizle]', kok); if(t) t.hidden = !m; kreatifDaralt();
  }
  function secildi(ad, v){
    F[ad] = v;
    if(ad === 'veren' && v && F.sponsor) secYaz('sponsor', '');
    if(ad === 'sponsor' && v && F.veren) secYaz('veren', '');
    var k = F.kreatif && krBul(F.kreatif), m = F.sponsor || F.veren; if(ad !== 'kreatif' && k && m && k.veren !== m) secYaz('kreatif', '');
    suz();
  }
  function ozetYaz(ek){ var o = $('.rr-kim-ozet span', kok); if(!o) return; var kl = F.kreatif && krBul(F.kreatif); if(kl && kl.liste) ek = ['Toplam sayım']; var m = kimBaslik() + (ek.length ? ' · ' + ek.join(' · ') : ''), s = F.sponsor && SP.filter(function(x){ return x.ad === F.sponsor; })[0], n = '';
    if(s) n = s.is.map(function(i){ return i.oran ? i.is + ', komisyon ' + i.oran : i.is + ' (' + tr(i.durum) + (i.bas ? ', ' + RP.aralik(gun(i.bas), gun(i.bit)) : '') + ')'; }).join(' · ') + (RKL.kampanyalar.length ? '. Rakamlar markanın bütün kampanyalarının toplamıdır.' : '.');
    if(kl && kl.liste) n = 'Günlük ölçümü yok; Kreatifler listesindeki toplam sayım gösteriliyor, döneme göre değişmez.';
    o.innerHTML = '<b>' + esc('Rakamlar: ' + m) + '</b>' + (n ? ' ' + esc(n) : ''); }
  /* adres: ?kreatif=<liste kimliği> · ?veren=<ad> · ?sponsor=<ad>; süzgeç seçili açılır */
  function adrestenSec(){
    var q = new URLSearchParams(location.search), yok = [], kv = q.get('kreatif'), vv = q.get('veren'), sv = q.get('sponsor');
    var bul = function(ad, v){ return $$('[data-rr-sec="' + ad + '"] .kb-secim-liste button', kok).map(function(b){ return b.dataset.deger; }).filter(function(x){ return x && (x === v || RP.slug(x) === RP.slug(v)); })[0]; };
    var sec = function(ad, v){ var x = bul(ad, v); if(x) secYaz(ad, x); else yok.push(ad); };
    if(sv) sec('sponsor', sv);
    if(vv && !F.sponsor) sec('veren', vv);
    if(kv){ var k = krBul(ESLES[kv]) || krBul(kv) || krBul('l~' + kv), m = F.sponsor || F.veren; if(!k) yok.push('kreatif'); else { if(m && m !== k.veren){ secYaz('sponsor', ''); secYaz('veren', ''); } secYaz('kreatif', k.id); } }
    if(yok.length) RP.bildir('Bağlantıdaki ' + ({ kreatif:'kreatif', veren:'reklam veren', sponsor:'sponsor' })[yok[0]] + ' bulunamadı', 'uyari');
  }
  function kur(ciz){
    kimSatiri(); adrestenSec();
    kok.addEventListener('kb-secim', function(e){ var s = e.target.closest('[data-rr-sec]'); if(s) secildi(s.dataset.rrSec, s.dataset.deger); }, true);
    kok.addEventListener('click', function(e){
      if(e.target.closest('[data-rr-temizle]')){ ['veren', 'kreatif', 'sponsor'].forEach(function(a){ secYaz(a, ''); }); suz(); ciz(); var b = $('[data-rr-sec="veren"] .kb-secim-btn', kok); if(b) b.focus(); }
      if(e.target.closest('[data-rr-kampanya]')){ var k = krBul(F.kreatif); secYaz('kreatif', ''); if(!F.sponsor && k) secYaz('veren', k.veren); suz(); ciz(); }
    });
    suz();
  }

  /* ---------- satış ortaklarının bildirdiği satış (Komisyon Defteri) ---------- */
  var tl = function(n){ return n == null ? '—' : Number(n).toLocaleString('tr-TR', { minimumFractionDigits:2, maximumFractionDigits:2 }) + ' TL'; };
  var top = function(d){ d.sinif = 'toplam'; return d; };
  var kart = function(b, g, sag){ return '<section class="pnl-card dash-row"><div class="pc-head rp-bas"><h2 class="pc-title">' + esc(b) + '</h2>' + (sag ? '<div class="rp-bas-sag">' + sag + '</div>' : '') + '</div>' + g + '</section>'; };
  function satisH(){
    var m = marka(), L = (EK.defter || []).filter(function(d){ return !m || d.marka === m; }); if(!L.length) return '';
    var n = L.reduce(function(s, d){ s[0] += d.net; s[1] += d.komisyon; s[2] += d.tik || 0; return s; }, [0, 0, 0]);
    return kart('Satış ortaklarının bildirdiği satış', RP.tabloH({ ad:'Satış ortaklarının bildirdiği satış', sutun:['Dönem', 'Net satış', 'Komisyon', 'Tıklama', 'Durum'], satir:L.map(function(d){ return [RP.anaH(d.ad, d.marka), tl(d.net), tl(d.komisyon), sayi(d.tik), esc(d.durum)]; }).concat(L.length > 1 ? [top(['Toplam', tl(n[0]), tl(n[1]), sayi(n[2]), '—'])] : []) })
      + '<p class="fhint rp-ic">' + esc((m ? nin(m) : 'Satış ortaklarının') + ' aylık bildirimi; Komisyon Defteri’nden gelir. Reklam kampanyasının dönüşümü değildir, üstteki dönem seçimine bağlı değişmez.') + '</p>', EK.defterSayfa ? '<a class="pc-link" href="' + esc(EK.defterSayfa) + '">Komisyon Defteri<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' : '');
  }

  /* ================= günlük sayımı olan panel: rapor.js çizer, bu bölüm açıklar ================= */
  function gunlukPerformans(){
    var gov = $('[data-rp-ozet]', kok), tb = $('[data-rp-liste]', kok), ekk = $('[data-rp-ek]', kok), D = RP.donem(kok, function(){ setTimeout(acikla, 0); }), satis = document.createElement('div'); satis.className = 'rp-ek'; ekk.parentNode.insertBefore(satis, ekk.nextSibling);
    var demo = function(){ var c = $('[data-rp-kaynak].is-on', kok); return !c || c.dataset.rpKaynak === 'demo'; }, liste = function(ad){ return RP.secDeger(kok, ad).split('|').filter(Boolean); };
    function yayinda(){ var sy = liste('sayfa'), tu = liste('tur'), n = 0, kk = 0; RKL.kampanyalar.forEach(function(K){ var i0 = gun(K.ilk), v = 0; K.kreatif.forEach(function(k){ if((sy.length && sy.indexOf(RKL.alanlar[k.alan][1]) < 0) || (tu.length && tu.indexOf(k.tur) < 0)) return; var i = Math.min(D.b - i0, k.g.length - 1); if(i >= 0 && k.g[i] > 0) v++; }); n += v; if(v) kk++; }); return [n, kk]; }
    var goz = new MutationObserver(function(){ acikla(); }), bak = function(){ goz.observe(gov, { childList:true, subtree:true }); goz.observe(tb, { childList:true }); };
    function acikla(){
      goz.disconnect();
      var izgara = $('.rp-kpi', gov), ek = liste('konum').concat(liste('sayfa'), liste('tur')); ozetYaz([RP.aralik(D.a, D.b)].concat(ek));
      satis.innerHTML = demo() ? satisH() : '';
      if(demo() && izgara){
        var yok = !RKL.kampanyalar.length, krL = F.kreatif && krBul(F.kreatif); if(krL && !krL.liste) krL = null;
        if(yok){
          $$('.kpi-card', izgara).forEach(function(k){ $('.kpi-num', k).textContent = '—'; var d = $('.kpi-delta', k); if(d){ d.className = 'kpi-delta sade'; d.textContent = 'Ölçüm yok'; } });
          var g = $('[data-rp-grafik]', gov); if(g) g.remove();
          if(krL){
            var l = krL.liste, or = yuzde(H.ctr(l), 2), yz = { 'Görünür gösterim':sayi(l.g), 'Tıklama':sayi(l.t), 'Tıklama oranı':or };
            $$('.kpi-card', izgara).forEach(function(k){ var a = $('.kpi-lbl', k), v = yz[a.dataset.rrAd || a.textContent.trim()]; if(v == null) return; $('.kpi-num', k).textContent = v; $('.kpi-delta', k).textContent = v === '—' ? 'Gösterim yok' : 'Kreatifler listesindeki toplam'; });
            tb.innerHTML = RP.tabloH({ ad:'Ölçümler', sutun:['Kreatif', 'Gösterim', 'Tıklama', 'Tıklama oranı', 'Durum'], satir:[[RP.anaH(l.ad, krL.alt + ' · ' + l.alan), sayi(l.g), sayi(l.t), or, esc(l.durum)]] });
          } else tb.innerHTML = RP.bos('Ölçüm yok', kimBaslik() + ' için günlük sayımı olan kampanya bulunmuyor. Kampanya yayına girince rakamlar burada toplanır.');
        }
        if(!izgara.dataset.rrTam){ izgara.dataset.rrTam = 1; izgara.className = 'kpi-grid rp-kpi n8';
          var y = yok ? ['—', 0] : yayinda(); izgara.insertAdjacentHTML('afterbegin', RP.kpi({ ad:'Yayındaki reklam', ikon:'fa-rectangle-ad', ton:'ok', deger:krL ? (krL.liste.durum === 'Aktif' ? '1' : '0') : yok ? '—' : sayi(y[0]), alt:krL ? krL.liste.durum : yok ? 'Ölçüm yok' : y[1] + ' kampanyada', yon:'sade' }));
          var ib = (EK.isbirligi || []).filter(function(i){ var m = marka(); return !F.kreatif && (!m || i.ad === m) && gun(i.bas) >= D.a && gun(i.bit) <= D.b; });
          izgara.insertAdjacentHTML('beforeend', RP.kpi({ ad:'Dönüşüm', ikon:'fa-bag-shopping', deger:ib.length ? sayi(ib.reduce(function(s, i){ return s + i.don; }, 0)) : '—', alt:ib.length ? ib.map(function(i){ return i.is; }).join(', ') : 'Ölçüm yok', yon:'sade' })); }
        kartlariYaz(izgara, kim);
        var gb = $('[data-rp-grafik] .pc-title', gov); if(gb && !$('.rr-alt', gb)) gb.insertAdjacentHTML('beforeend', '<span class="rr-alt"></span>'); if(gb) $('.rr-alt', gb).textContent = kimBaslik();
      }
      var tb1 = $('[data-rr-tablo]', kok); if(tb1) tb1.textContent = demo() ? kimBaslik() : '';
      bak();
    }
    /* rapor.js seçimden sonra yeniden çizer; temizle düğmesi aynı yolu kullanır */
    kur(function(){ kok.dispatchEvent(new CustomEvent('kb-secim', { bubbles:false })); });
    csvSuz(); acikla(); kok.dispatchEvent(new CustomEvent('kb-secim', { bubbles:false }));
  }
  /* CSV'nin başına seçili süzgeç yazılır */
  function csvSuz(){
    document.addEventListener('click', function(e){ if(!e.target.closest('[data-rp-csv]') || !marka()) return;
      var kl = F.kreatif && krBul(F.kreatif);
      if(kl && kl.liste){ e.stopImmediatePropagation(); var l = kl.liste, c = H.ctr(l); RP.indir(R.marka + '-reklam-performans-' + RP.slug(l.ad) + '.csv', RP.csv([['Sayım', 'Kreatifler listesindeki toplam'], ['Süzgeç', kimBaslik()], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], [], ['Kreatif', 'Ayrıntı', 'Gösterim', 'Tıklama', 'Tıklama oranı %', 'Durum'], [l.ad, kl.alt, l.g, l.t, c == null ? '' : String(Math.round(c * 100) / 100).replace('.', ','), l.durum]])); return; }
      var B = window.Blob; window.Blob = function(p, o){ if(typeof p[0] === 'string') p = [p[0].replace(/(\r?\n)/, '$1Süzgeç;' + kimBaslik().replace(/;/g, ',') + '$1')]; return new B(p, o); }; window.Blob.prototype = B.prototype; setTimeout(function(){ window.Blob = B; }, 0); }, true);
  }

  /* ================= kampanya toplamı tutan panel ================= */
  var T = []; if(RKL.toplam){ (RKL.donemler || RKL.raporlar).forEach(function(r){ if(!r.ara && !T.some(function(x){ return x.bit === r.bit; })) T.push({ bit:r.bit, o:r.olcum }); }); T.sort(function(a, b){ return a.bit < b.bit ? -1 : 1; }); }
  var ILK = TUM.reduce(function(s, k){ return k.bas ? Math.min(s, gun(k.bas)) : s; }, Infinity);
  /* kapanmış dönemler: iki tarihli toplamın farkı */
  var DN = T.map(function(x, i){ return { id:x.bit, a:i ? gun(T[i - 1].bit) + 1 : ILK, b:gun(x.bit), v:function(id){ var n = x.o[id] || [0, 0], p = i ? T[i - 1].o[id] || [0, 0] : [0, 0]; return { g:n[0] - p[0], t:n[1] - p[1] }; } }; });
  DN.forEach(function(d){ d.ad = RP.aralik(d.a, d.b); });
  var AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  function kisaAralik(a, b){ var x = new Date(a * 864e5), y = new Date(b * 864e5), m = x.getUTCMonth() === y.getUTCMonth(); return x.getUTCDate() + (m ? '' : ' ' + AY[x.getUTCMonth()]) + '–' + y.getUTCDate() + ' ' + AY[y.getUTCMonth()]; }
  function yayinGunu(L, a, b){ var n = 0; for(var g = a; g <= b; g++) if(L.some(function(k){ return gun(k.bas) <= g && g <= gun(k.bit); })) n++; return n; }
  function donemTop(L, i){ var d = DN[i], o = L.reduce(function(s, k){ var v = d.v(k.id); s.g += v.g; s.t += v.t; return s; }, { g:0, t:0 }); o.gun = yayinGunu(L, d.a, d.b); o.ort = o.gun && o.g ? o.g / o.gun : null; return o; }
  function donemDegisim(L, i){ if(i < 1) return H.degisim(0, null); var y = donemTop(L, i).ort, p = donemTop(L, i - 1).ort; return y == null ? { yok:1, m:'Ölçüm yok' } : H.degisim(y, p); }
  var ekK = function(id){ return (EK.kampanya || []).filter(function(k){ return k.id === id; })[0]; };
  var krSay = function(id){ return (EK.kreatif || []).filter(function(c){ return c.kampanya === id && c.durum !== 'Taslak'; }); };
  var noktalar = function(id){ return (EK.nokta || []).filter(function(n){ return n.kreatif === id && n.durum === 'Aktif'; }); };
  var etki = function(k){ var e = ekK(k.id); return e ? Math.max(0, e.hareket - k.t) : null; };
  function noktaKart(L){
    var N = [], ids = L.map(function(k){ return k.id; }); (EK.kreatif || []).forEach(function(c){ if(ids.indexOf(c.kampanya) < 0 || (F.kreatif && F.kreatif !== c.id)) return; noktalar(c.id).forEach(function(n){ N.push({ ad:n.ad, alt:c.marka + ' · ' + c.ad + ' · ' + n.tip, a:n.acilis, t:n.tik }); }); }); if(!N.length) return '';
    var a = N.reduce(function(s, n){ return s + n.a; }, 0), t = N.reduce(function(s, n){ return s + n.t; }, 0);
    return kart('Reklam noktaları', RP.tabloH({ ad:'Reklam noktaları', sutun:['Nokta', 'Açılma', 'Kart tıklaması', 'Tıklama oranı'], satir:N.map(function(n){ return [RP.anaH(n.ad, n.alt), sayi(n.a), sayi(n.t), yuzde(n.t / n.a * 100, 2)]; }).concat([top(['Toplam', sayi(a), sayi(t), yuzde(t / a * 100, 2)])]) }) + '<p class="fhint rp-ic">Nokta açılması etkileşimdir, tıklama sayısına girmez. Oran: kart tıklaması ÷ açılma.</p>');
  }
  /* ---------- reklam veren paneli: toplam sayımdan çıkan karşılaştırma, hedef ve yer tabloları (Performansım ve rapor) ---------- */
  var KIMYOK = '<section class="pnl-card">' + RP.bos('Cihaz, dil, üyelik ve konum ölçümü yok', 'Bu kırılımlar henüz sayılmıyor.') + '</section>';
  function kiyasH(y, yAd, e, eAd){
    var ort = function(x){ return x.gun && x.g ? x.g / x.gun : null; };
    return kart('Önceki dönemle karşılaştırma', e ? RP.tabloH({ ad:'Önceki dönemle karşılaştırma', sutun:['Metrik', eAd, yAd, 'Değişim'], satir:[['Gösterim', function(x){ return x.g; }], ['Tıklama', function(x){ return x.t; }], ['Günlük ortalama', ort]].map(function(m){ var v = m[1](y), w = m[1](e); return [RP.anaH(m[0]), w == null ? '—' : sayi(Math.round(w)), v == null ? '—' : sayi(Math.round(v)), v == null || w == null ? '—' : RP.degisimHtml(H.degisim(v, w))]; }) }) : RP.bos('Önceki dönem yok', 'Önceki dönemde yayında kampanya yoktu.'));
  }
  function hedefH(L, g){
    var lm = L.filter(function(k){ return k.limit; });
    return kart('Hedefe göre teslimat', lm.length ? RP.tabloH({ ad:'Hedefe göre teslimat', sutun:['Kampanya', 'Gösterim limiti', 'Verilen', 'Kalan', 'Oran'], satir:lm.map(function(k){ var v = g(k); return [RP.anaH(k.ad, RP.aralik(gun(k.bas), gun(k.bit))), sayi(k.limit), sayi(v), sayi(Math.max(0, k.limit - v)), yuzde(v / k.limit * 100, 0)]; }) }) : RP.bos('Gösterim limiti yok', 'Bu kampanyada üst sınır tanımlı değil.'));
  }
  /* sayım kampanya düzeyindedir: tek yerli kampanyada o yerindir, birden çok yerde pay bilinmez ve "—" yazar */
  function yerH(L, C, say, o){
    var YR = [], M = {}, A = [], or = function(x){ return x.g == null ? '—' : yuzde(H.ctr(x), 2); }, tp = function(){ return top(['Toplam', '', sayi(o.g), sayi(o.t), yuzde(H.ctr(o), 2)]); };
    L.forEach(function(k){ var x = ekK(k.id) || { yer:[] }, t1 = x.yer.length === 1, v = say(k); x.yer.forEach(function(yk){ var a = (EK.alan[yk] || yk).split(' · '); YR.push({ ad:a.slice(1).join(' · '), sayfa:a[0], k:k.ad, c:C.filter(function(z){ return z.kampanya === k.id && z.alan === yk; }).map(function(z){ return z.ad; }).join(', '), g:t1 ? v.g : null, t:t1 ? v.t : null }); }); });
    if(!YR.length) return '<section class="pnl-card">' + RP.bos('Yerleşim yok', 'Kampanyaya yerleşim bağlanmamış.') + '</section>';
    YR.forEach(function(x){ var m = M[x.sayfa]; if(!m) A.push(m = M[x.sayfa] = { ad:x.sayfa, n:0, g:0, t:0 }); m.n++; if(x.g == null) m.g = null; else if(m.g != null){ m.g += x.g; m.t += x.t; } });
    var eksik = YR.some(function(x){ return x.g == null; }) ? '<p class="fhint rp-ic">Birden çok yerde yayınlanan kampanyada gösterim yalnız toplam olarak sayılıyor.</p>' : '';
    return kart('Yerleşime göre', RP.tabloH({ ad:'Yerleşime göre', sutun:['Yerleşim', GOR, 'Gösterim', 'Tıklama', 'CTR'], satir:YR.map(function(x){ return [RP.anaH(x.sayfa + (x.ad ? ' · ' + x.ad : ''), L.length > 1 ? x.k : ''), esc(x.c || '—'), sayi(x.g), sayi(x.t), or(x)]; }).concat([tp()]) }) + eksik)
      + kart('Sayfa türüne göre', RP.tabloH({ ad:'Sayfa türüne göre', sutun:['Sayfa türü', 'Yerleşim', 'Gösterim', 'Tıklama', 'CTR'], satir:A.map(function(m){ return [RP.anaH(m.ad), sayi(m.n), sayi(m.g), m.g == null ? '—' : sayi(m.t), or(m)]; }).concat([tp()]) }));
  }
  function toplamPerformans(){
    var gov = $('[data-rp-ozet]', kok), tb = $('[data-rp-liste]', kok), ekk = $('[data-rp-ek]', kok), ara = $('.rp-ara input', kok) || { value:'', addEventListener:function(){} }, olc = 'g', sr = null, bg = RP.bugun();
    var YENI = (EK.kampanya || []).filter(function(k){ return !k.olcum && k.durum === 'Yayında'; }).map(function(k){ return { id:k.id, veren:k.veren, ad:k.ad, kod:k.no, yer:(EK.alan[k.yer[0]] || k.yer[0]) + (k.yer.length > 1 ? ' +' + (k.yer.length - 1) : ''), bas:k.bas, bit:k.bit, limit:null, durum:k.durum, g:0, t:0 }; });
    TUM = TUM.concat(YENI);
    var ds = $('[data-rp-sec="donem"] .kb-secim-liste', kok);
    var gD = function(d){ return d ? RP.degisimHtml(d) : '—'; }, topla = function(L, i){ return L.reduce(function(s, k){ var v = i < 0 ? k : DN[i].v(k.id); s.g += v.g; s.t += v.t; s.e += etki(k) || 0; return s; }, { g:0, t:0, e:0 }); };
    function ciz(){
      var c = $('[data-rp-kaynak].is-on', kok), ky = c ? c.dataset.rpKaynak : 'demo', ks = RP.secDeger(kok, 'kampanya').split('|').filter(Boolean), kir = RP.secDeger(kok, 'kirilim', 'kampanya'), dr = RP.secDeger(kok, 'durum').split('|').filter(Boolean), dv = RP.secDeger(kok, 'donem'), di = DN.map(function(d){ return d.id; }).indexOf(dv), q = tr((ara.value || '').trim()), son = di < 0 ? DN.length - 1 : di;
      var L = RKL.kampanyalar.filter(function(k){ return (!dr.length || dr.indexOf(k.durum) > -1) && (!ks.length || ks.indexOf(k.id) > -1); }), kr = F.kreatif && krBul(F.kreatif), tek = !kr || krSay(kr.kampanya).length === 1, dAd = di < 0 ? 'Kampanya başından beri' : DN[di].ad;
      ozetYaz([dAd].concat(dr)); if(!KIP) $('[data-rr-tablo]', kok).textContent = ky === 'demo' ? kimBaslik() + ' · ' + dAd : '';
      if(ky !== 'demo'){ gov.innerHTML = ekk.innerHTML = ''; sr = null; tb.innerHTML = RP.bos(ky === 'gercek' ? 'Gerçek ölçüm henüz yok' : 'Önizleme sayımı yok', ky === 'gercek' ? 'Sunucu sayımı başlayınca gerçek gösterim ve tıklamalar burada toplanır.' : 'Yönetici önizlemeleri sayım üretmedi.', '<button type="button" class="btn btn-ghost btn-sm" data-rp-demo>Örnek sayımı göster</button>'); return; }
      var yok = !L.length || !tek, o = topla(L, di), ya = L.filter(function(k){ return k.durum === 'Yayında'; }), dl = ya.filter(function(k){ return k.limit && k.g / k.limit >= .8; }), yk = kr ? (kr.kayit.durum === 'Aktif' && ya.length ? 1 : 0) : ya.reduce(function(s, k){ return s + krSay(k.id).filter(function(x){ return x.durum === 'Aktif'; }).length; }, 0), dg = yok ? { m:'Ölçüm yok' } : donemDegisim(L, son), nk = kr ? noktalar(kr.id) : [], e = nk.length ? nk.reduce(function(s, n){ return s + n.acilis; }, 0) : yok ? null : o.e, gs = di < 0 ? yayinGunu(L, ILK, bg) : donemTop(L, di).gun, yb = son > 0 ? L.filter(function(k){ return DN[son].v(k.id).g && !DN[son - 1].v(k.id).g; }) : [];
      var K = function(ad, ikon, ton, v, alt, x){ return Object.assign({ ad:ad, ikon:ikon, ton:ton, deger:v, alt:alt, yon:'sade' }, x); }, ol = 'Ölçüm yok';
      gov.innerHTML = RP.kpiler([
        K(KIP ? 'Yayındaki görsel' : 'Yayındaki reklam', 'fa-rectangle-ad', 'ok', L.length ? sayi(yk) : '—', !L.length ? ol : ya.length + ' kampanya' + (dl.length ? ', ' + dl.length + ' limit dolmak üzere' : '')),
        K('Gösterim', 'fa-eye', 'info', yok ? '—' : sayi(o.g), yok ? ol : dAd), K('Tıklama', 'fa-hand-pointer', 'ok', yok ? '—' : sayi(o.t), yok ? ol : dAd), K('Tıklama oranı', 'fa-percent', '', yok ? '—' : yuzde(H.ctr(o), 2), yok ? ol : 'Tıklama ÷ gösterim'),
        K('Gösterim değişimi', dg.d < 0 ? 'fa-arrow-trend-down' : 'fa-arrow-trend-up', dg.d < 0 ? 'warm' : 'ok', dg.d == null ? '—' : esc(dg.m), yok ? ol : dg.d == null ? dg.m : 'Önceki döneme göre' + (yb.length ? ', ' + yb.length + ' yeni kampanyayla' : ''), dg.d ? { yon:dg.d > 0 ? 'up' : 'down', ok:dg.d > 0 ? 'up' : 'down' } : {}),
        K('Günlük ortalama', 'fa-calendar-day', '', yok || !gs || !o.g ? '—' : sayi(Math.round(o.g / gs)), yok ? ol : gs + ' yayın günü'),
        K('Etkileşim', 'fa-hand-sparkles', 'info', di >= 0 || e == null ? '—' : sayi(e), di >= 0 ? 'Dönem sayımı yok' : e == null ? ol : nk.length ? 'Reklam noktası açılması' : 'Kampanya başından beri'),
        K('Dönüşüm', 'fa-bag-shopping', '', '—', ol)].filter(function(x){ return !KIP || x.ad !== 'Dönüşüm'; })) + (kr && !tek && L.length ? '<div class="kb-bant bilgi rr-bant"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span>Gösterim ve tıklama kampanya düzeyinde sayılıyor. Bu kampanyada ' + krSay(kr.kampanya).length + ' kreatif var, kreatifin payı bilinmiyor.</span><button type="button" class="btn btn-ghost btn-sm" data-rr-kampanya>' + esc(nin(kr.veren)) + ' toplamını göster</button></div>' : '') + '<section class="pnl-card dash-row" data-rp-grafik></section>';
      if(KIP) RP.kartEk(gov); else kartlariYaz(gov, kim);
      (function grafik(){ var gk = $('[data-rp-grafik]', gov), A = { g:['Günlük ortalama gösterim', null], t:['Günlük ortalama tıklama', null], ctr:['Tıklama oranı', 'yuzde2'] }, v = DN.map(function(d, i){ var x = donemTop(L, i); return !x.gun || !x.g ? null : olc === 'ctr' ? H.ctr(x) : Math.round(x[olc] / x.gun); });
        if(yok || !v.some(function(x){ return x != null; })){ gk.remove(); return; }
        RP.grafikKarti(gk, { tur:'sutun', baslik:'Dönemlere göre ' + A[olc][0].toLocaleLowerCase('tr-TR'), ad:A[olc][0], birim:A[olc][0], tip:A[olc][1], ilkSutun:'Dönem', degerli:1, yuk:200, etiket:DN.map(function(d){ return kisaAralik(d.a, d.b); }), uzun:DN.map(function(d){ return d.ad; }), seri:[{ ad:A[olc][0], v:v }], not:'Dönemler, raporlarda kayıtlı tarihli toplamların farkıdır. Günlük sayım tutulmuyor.' }, '<div class="rp-segment" role="group" aria-label="Ölçü">' + [['g', 'Gösterim'], ['t', 'Tıklama'], ['ctr', 'Oran']].map(function(x){ return '<button type="button" data-olc="' + x[0] + '" aria-pressed="' + (x[0] === olc) + '">' + x[1] + '</button>'; }).join('') + '</div>');
        $('.pc-title', gk).insertAdjacentHTML('beforeend', '<span class="rr-alt">' + esc(KIP ? ks.length ? L.map(function(k){ return k.ad; }).join(', ') : 'Bütün kampanyalar' : kimBaslik()) + '</span>');
        $$('[data-olc]', gk).forEach(function(b){ b.addEventListener('click', function(){ olc = b.dataset.olc; var y = document.createElement('section'); y.className = 'pnl-card dash-row'; y.dataset.rpGrafik = ''; gk.replaceWith(y); grafik(); var n = $('[data-rp-grafik] [data-olc="' + olc + '"]', gov); if(n) n.focus(); }); }); })();
      if(KIP){ verenBolum(); return; }
      tabloCiz(kir, tb); ekk.innerHTML = noktaKart(L) + satisH();
      /* tablo */
      function tabloCiz(kir, tb){
      var S, mk = kir === 'marka', ka = kir === 'kampanya', grupla = function(ad, KL, alt){ var x = topla(KL, di); return { ad:ad, alt:alt, g:x.g, t:x.t, e:x.e, ort:0, dg:donemDegisim(KL, son), KL:KL, yok:!KL.length }; };
      if(ka) S = (kr && !tek ? [] : L).map(function(k){ var x = grupla(k.ad, [k], (KIP ? '' : k.veren + ' · ') + k.yer + ' · ' + RP.aralik(gun(k.bas), gun(k.bit))); x.limit = k.limit; x.durum = k.durum; x.ham = k; return x; });
      else if(mk){ var M = []; L.forEach(function(k){ if(M.indexOf(k.veren) < 0) M.push(k.veren); }); S = (kr && !tek ? [] : M).map(function(m){ var KL = L.filter(function(k){ return k.veren === m; }); return grupla(m, KL, KL.length + ' kampanya'); }); }
      else if(kir === 'sponsor') S = (kr && !tek ? [] : SP).filter(function(s){ var m = marka(); return !m || s.ad === m; }).map(function(s){ return grupla(s.ad, L.filter(function(k){ return k.veren === s.ad; }), s.is.map(function(i){ return i.is; }).join(', ')); });
      else if(kir === 'donem') S = yok ? [] : DN.map(function(d, i){ var x = donemTop(L, i); return { ad:d.ad, alt:x.gun + ' yayın günü', g:x.g, t:x.t, e:null, ort:x.ort, dg:donemDegisim(L, i), sira:-i }; }).concat((function(){ var h = topla(L, -1), p = DN.reduce(function(s, d, i){ var x = donemTop(L, i); s.g += x.g; s.t += x.t; return s; }, { g:0, t:0 }), b = DN[DN.length - 1].b; return bg > b ? [{ ad:RP.tarih(b + 1) + ' ve sonrası', alt:'Dönem kapanmadı', g:h.g - p.g, t:h.t - p.t, e:null, ort:null, dg:null, sira:-99 }] : []; })());
      else { var kl = L.map(function(k){ return k.id; }); S = (EK.kreatif || []).filter(function(x){ return x.durum !== 'Taslak' && kl.indexOf(x.kampanya) > -1 && (!kr || kr.id === x.id); }).map(function(x){ var K1 = L.filter(function(k){ return k.id === x.kampanya; }), t1 = krSay(x.kampanya).length === 1, r = grupla(x.ad, t1 ? K1 : [], KIP ? x.yer : x.marka + ' · ' + x.alan + ' · ' + x.yer), n = noktalar(x.id); r.durum = x.durum; r.e = n.length ? n.reduce(function(s, y){ return s + y.acilis; }, 0) : t1 ? r.e : null; r.ey = n.length; return r; }); }
      S = S.filter(function(x){ return !q || tr(x.ad + ' ' + x.alt).indexOf(q) > -1; }); S.sort(function(p, r){ return kir === 'donem' ? r.sira - p.sira : (p.yok ? 1 : 0) - (r.yok ? 1 : 0) || r.g - p.g || p.ad.localeCompare(r.ad, 'tr'); });
      S.forEach(function(x){ if(kir === 'donem') return; var n = x.KL.length ? (di < 0 ? yayinGunu(x.KL, ILK, bg) : donemTop(x.KL, di).gun) : 0; x.ort = n && x.g ? x.g / n : null; });
      var kAd = { kampanya:'Kampanya', marka:'Reklam veren', kreatif:GOR, sponsor:'Sponsor', donem:'Dönem' }[kir], et = di < 0 && kir !== 'donem'; sr = { kir:kAd, L:S, donem:dAd, et:et };
      if(!S.length){ tb.innerHTML = q ? RP.bos('Sonuç yok', 'Aramayı kısaltın ya da süzgeci kaldırın.') : RP.bos('Ölçüm yok', kr && !tek && L.length ? 'Kreatifin kendi sayımı tutulmuyor.' : kimBaslik() + ' için sayımı olan kampanya bulunmuyor. Kampanya yayına girince rakamlar burada toplanır.'); }
      else {
        var V = function(x, f){ return x.yok ? '—' : f; }, tp = S.reduce(function(s, x){ if(!x.yok){ s.g += x.g; s.t += x.t; s.e += x.e || 0; } return s; }, { g:0, t:0, e:0 }), TD = kir === 'donem' ? '—' : gD(donemDegisim(L, son));
        tb.innerHTML = RP.tabloH({ ad:'Ölçümler', sutun:[kAd, 'Gösterim', 'Tıklama', 'Tıklama oranı'].concat(et ? ['Etkileşim'] : [], ['Günlük ortalama', 'Değişim'], ka ? ['Limit', 'Durum'] : mk ? ['Gösterim payı'] : kir === 'kreatif' ? ['Durum'] : []),
          satir:S.map(function(x){ return [RP.anaH(x.ad, x.alt), V(x, sayi(x.g)), V(x, sayi(x.t)), V(x, yuzde(H.ctr(x), 2))].concat(et ? [x.ey ? sayi(x.e) : V(x, sayi(x.e))] : [], [V(x, x.ort == null ? '—' : sayi(Math.round(x.ort))), V(x, gD(x.dg))], ka ? [x.limit ? RP.limitMetin(x.ham) : 'Limitsiz', esc(x.durum)] : mk ? [yuzde(o.g ? x.g / o.g * 100 : null)] : kir === 'kreatif' ? [esc(x.durum)] : []); })
            .concat(q || kir === 'kreatif' || S.length < 2 ? [] : [top(['Toplam', sayi(tp.g), sayi(tp.t), yuzde(H.ctr(tp), 2)].concat(et ? [sayi(tp.e)] : [], [gs && kir !== 'sponsor' ? sayi(Math.round(tp.g / gs)) : '—', kir === 'sponsor' ? '—' : TD], ka ? ['—', '—'] : mk ? ['%100,0'] : []))]) })
          + (kir === 'kreatif' ? '<p class="fhint rp-ic">' + (KIP ? 'Sayım kampanya düzeyinde tutuluyor. Tek görselli kampanyada kampanyanın rakamı o görselindir; ötekilerde “—” ölçüm olmadığını gösterir.' : 'Sayım kampanya düzeyinde tutuluyor. Tek kreatifli kampanyada kampanyanın rakamı kreatifindir; ötekilerde “—” ölçüm olmadığını gösterir.') + '</p>' : kir === 'sponsor' ? '<p class="fhint rp-ic">Rakamlar sponsor markanın bütün kampanyalarının toplamıdır; iş birliğinin ayrı sayımı yok.</p>' : kir === 'donem' ? '' : '<p class="fhint rp-ic">' + esc('Değişim: ' + DN[son].ad + ' günlük ortalaması, önceki dönemin günlük ortalamasına göre.') + '</p>');
      }
      }
      /* reklam veren paneli: yönetimdeki rapor bölümleri, seçili dönem ve reklamlarla. Alan, cihaz ve konum sayımı yoktur; uydurulmaz, yok yazar */
      function verenBolum(){
        var bl = function(id){ return $('#rp-' + id); }, bosK = function(b, m){ return '<section class="pnl-card">' + RP.bos(b, m) + '</section>'; }, C = (EK.kreatif || []).filter(function(x){ return x.durum !== 'Taslak' && L.some(function(k){ return k.id === x.kampanya; }); });
        var ky = $('[data-rr-kiyas]', kok);
        if(yok){ ky.innerHTML = ''; ['nerede', 'kreatif', 'donem', 'kampanya'].forEach(function(z){ bl(z).innerHTML = bosK('Ölçüm yok', 'Bu seçimde sayımı olan kampanya bulunmuyor.'); }); return; }
        var e = son > 0 ? donemTop(L, son - 1) : null; ky.innerHTML = kiyasH(donemTop(L, son), DN[son].ad, e && e.gun ? e : null, e && e.gun ? DN[son - 1].ad : '') + hedefH(L, function(k){ return k.g; });
        bl('nerede').innerHTML = yerH(L, C, function(k){ return topla([k], di); }, o)
          + kart('Hedeflenen kitle', RP.tabloH({ ad:'Hedeflenen kitle', sutun:['Kampanya', 'Cihaz', 'Hedef kitle'], satir:L.map(function(k){ return [RP.anaH(k.ad), esc(k.cihaz || '—'), esc(k.kitle || '—')]; }) })) + KIMYOK;
        bl('kreatif').innerHTML = kart(GOR + ' karşılaştırması', '<div></div>') + noktaKart(L); tabloCiz('kreatif', $('.pnl-card>div:last-child', bl('kreatif')));
        bl('donem').innerHTML = kart('Dönemlere göre', '<div></div>'); tabloCiz('donem', $('.pnl-card>div:last-child', bl('donem')));
        bl('kampanya').innerHTML = kart('Kampanyalar', '<div></div>'); tabloCiz('kampanya', $('.pnl-card>div:last-child', bl('kampanya')));
      }
    }
    if(ds) ds.innerHTML = '<button type="button" data-deger="" data-ad="Tüm süre">Tüm süre</button>' + DN.slice().reverse().map(function(d){ return '<button type="button" data-deger="' + d.id + '" data-ad="' + d.ad + '">' + d.ad + '</button>'; }).join('');
    if(ds){ var dk = ds.closest('.kb-secim'); dk.removeAttribute('data-kuruldu'); window.kbSecimKur(kok); }
    kur(ciz);
    kok.addEventListener('kb-secim', function(){ setTimeout(ciz, 0); }); ara.addEventListener('input', ciz);
    document.addEventListener('click', function(e){
      var k = e.target.closest('[data-rp-kaynak]'); if(e.target.closest('[data-rp-demo]')) k = $('[data-rp-kaynak="demo"]', kok); if(k){ $$('[data-rp-kaynak]', kok).forEach(function(x){ x.classList.toggle('is-on', x === k); x.setAttribute('aria-pressed', x === k); }); ciz(); }
      if(e.target.closest('[data-rp-csv]')){ if(!sr || !sr.L.length){ RP.bildir('Bu görünümde aktarılacak satır yok', 'uyari'); return; } var or = function(x){ var c = H.ctr(x); return c == null ? '' : String(Math.round(c * 100) / 100).replace('.', ','); };
        RP.indir(R.marka + '-reklam-performans-' + (marka() ? RP.slug(marka()) + '-' : '') + RP.iso(bg) + '.csv', RP.csv([['Sayım', sr.donem], [KIP ? 'Reklam veren' : 'Süzgeç', KIP ? R.veren : kimBaslik()], ['ÖRNEK VERİ', 'Gerçek ölçüm değildir.'], [], [sr.kir, 'Ayrıntı', 'Gösterim', 'Tıklama', 'Tıklama oranı %', 'Etkileşim', 'Günlük ortalama', 'Gösterim değişimi', 'Gösterim limiti', 'Durum']].concat(sr.L.map(function(x){ return [x.ad, x.alt, x.yok ? 'Ölçüm yok' : x.g, x.yok ? 'Ölçüm yok' : x.t, x.yok ? '' : or(x), sr.et && x.e != null ? x.e : '', x.ort ? Math.round(x.ort) : '', !x.yok && x.dg && x.dg.d != null ? x.dg.m : '', x.limit || '', x.durum || '']; })))); } });
    ciz(); setTimeout(ciz, 60); kok.classList.add('rp-hazir');
  }

  /* ================= rapor sayfaları ================= */
  /* reklam verenin göreceği belge: PDF ile aynı şablon, sayfaya sığacak ölçekte */
  function belge(kap, V, hazir){
    kap.innerHTML = '<div class="rr-belge" aria-busy="true"><iframe title="Reklam verenin göreceği rapor" tabindex="-1" scrolling="no"></iframe></div>';
    var cr = $('iframe', kap), kt = $('.rr-belge', kap), w = cr.contentWindow, d = w.document, A = RP.sponsorAyar(new URL(RKL.yol, document.baseURI).href, hazir);
    d.open(); d.write('<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=794"></head><body></body></html>'); d.close();
    var st = d.createElement('style'); st.textContent = RP.sponsorCss(A); d.head.appendChild(st);
    var olcek = function(){ if(!kt.clientWidth) return; var n = $$('.syf', d).length, b = n * 1122 + Math.max(0, n - 1) * 16, o = Math.min(1, kt.clientWidth / 794); cr.style.height = b + 'px'; cr.style.transform = 'scale(' + o + ')'; kt.style.height = Math.ceil(b * o) + 'px'; cr.style.marginLeft = o === 1 ? Math.floor((kt.clientWidth - 794) / 2) + 'px' : '0'; };
    var cizB = function(){ st.remove(); RP.sponsorKur(d, V, A); var s = d.createElement('style'); s.textContent = 'html,body{overflow:hidden;background:transparent!important}.syf{background:#fff;margin:0 0 16px!important}.syf:last-child{margin-bottom:0!important}'; d.head.appendChild(s); kt.removeAttribute('aria-busy'); kt.dataset.sayfa = $$('.syf', d).length; olcek(); if(window.ResizeObserver) new ResizeObserver(olcek).observe(kt); };
    (d.fonts ? Promise.all(['500 12px G', '700 12px G', '400 12px G'].map(function(f){ return d.fonts.load(f).catch(function(){}); })) : Promise.resolve()).then(cizB, cizB);
  }
  var hazirGun = function(r){ var m = /^(\d\d)\.(\d\d)\.(\d{4})/.exec(r.olusturuldu || ''); return m ? RP.uzunTarih(gun(m[3] + '-' + m[2] + '-' + m[1])) : ''; };
  function raporEk(){
    var r = RP.raporBul(); if(!r) return; var V = H.rapor(r.kampanya, r.bas, r.bit), K = V.kampanya || H.kampanya(r.kampanya), P = $('#rp-veren-gorunum');
    var kimR = function(ad){ return K.ad + ' kampanyasının ' + (EKI[ad] || tr(ad)); };
    if(KIP) RP.kartEk($('#rp-ozet')); else kartlariYaz($('#rp-ozet'), kimR);
    if(P){
      P.innerHTML = kart('Reklam verenin göreceği rapor', '<dl class="rp-kunye">' + [['Alıcı', V.veren + ' · birincil temsilci'], ['Dosyalar', 'PDF ve CSV'], ['Dönem', RP.aralik(V.bas, V.bit)], ['Gönderim', r.durum]].map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>') + '<div data-rr-belge></div>';
      var ac = false, go = new IntersectionObserver(function(g){ if(!ac && g.some(function(x){ return x.isIntersecting; })){ ac = true; go.disconnect(); belge($('[data-rr-belge]', P), V, hazirGun(r)); } }); go.observe(P);
    }
    if(!V.toplam) return;
    /* toplam raporu: dönemler, yerleşim ve kreatif */
    var E = ekK(K.id) || { yer:[] }, KL = [K], uygun = DN.map(function(_, i){ return i; }).filter(function(i){ return DN[i].b <= V.bit && donemTop(KL, i).gun; }), yb = V.bit, D3 = uygun.map(function(i){ var x = donemTop(KL, i), d = DN[i]; return { a:Math.max(d.a, gun(K.bas)), b:Math.min(d.b, gun(K.bit)), g:x.g, t:x.t, gun:x.gun, ort:x.ort, dg:donemDegisim(KL, i) }; }), tp = D3.reduce(function(s, x){ s.g += x.g; s.t += x.t; return s; }, { g:0, t:0 });
    if(V.ozet.g > tp.g){ var sn = D3.length ? D3[D3.length - 1].b + 1 : gun(K.bas), z = { a:sn, b:yb, g:V.ozet.g - tp.g, t:V.ozet.t - tp.t, gun:yb - sn + 1, ort:null, dg:null }; D3.push(z); tp.g += z.g; tp.t += z.t; }
    var dP = $('#rp-donem'), nP = $('#rp-nerede'), kP = $('#rp-kreatif'), C = krSay(K.id), bosK = '<section class="pnl-card">' + RP.bos('Henüz gösterim yok', 'Kampanya yayına girince sayılar burada toplanır.') + '</section>';
    if(dP) dP.innerHTML = D3.length ? kart('Dönemlere göre', RP.tabloH({ ad:'Dönemlere göre', sutun:['Dönem', 'Gösterim', 'Tıklama', 'CTR', 'Günlük ortalama', 'Değişim'], satir:D3.map(function(x){ return [RP.anaH(RP.aralik(x.a, x.b), x.gun + ' yayın günü'), sayi(x.g), sayi(x.t), yuzde(H.ctr(x), 2), x.ort == null ? '—' : sayi(Math.round(x.ort)), x.dg ? RP.degisimHtml(x.dg) : '—']; }).concat(D3.length > 1 ? [top(['Toplam', sayi(tp.g), sayi(tp.t), yuzde(H.ctr(tp), 2), sayi(V.ozet.ort), '—'])] : []) }) + '<p class="fhint rp-ic">Değişim: günlük ortalamanın önceki döneme göre farkı. Dönemler tarihli toplamların farkıdır; gün gün sayım tutulmuyor.</p>') + (D3.filter(function(x){ return x.ort != null; }).length > 1 ? '<section class="pnl-card dash-row" data-rr-dg></section>' : '') : bosK;
    if(dP && $('[data-rr-dg]', dP)){ var dz = D3.filter(function(x){ return x.ort != null; }); RP.grafikKarti($('[data-rr-dg]', dP), { tur:'sutun', baslik:'Dönemlere göre günlük ortalama gösterim', ad:'Günlük ortalama gösterim', birim:'Günlük ortalama gösterim', ilkSutun:'Dönem', degerli:1, yuk:200, etiket:dz.map(function(x){ return kisaAralik(x.a, x.b); }), uzun:dz.map(function(x){ return RP.aralik(x.a, x.b); }), seri:[{ ad:'Günlük ortalama gösterim', v:dz.map(function(x){ return Math.round(x.ort); }) }] }); }
    if(nP) nP.innerHTML = '<div class="rp-izgara"><section class="pnl-card genis"><div class="pc-head"><h2 class="pc-title">Reklam alanları</h2></div>' + RP.tabloH({ ad:'Reklam alanları', sutun:['Reklam alanı', 'Kod', GOR, 'Gösterim'], satir:E.yer.map(function(y){ var a = (EK.alan[y] || y).split(' · '), c = C.filter(function(x){ return x.alan === y; }); return [RP.anaH(a[0], a[1] || ''), esc(y), c.length ? esc(c.map(function(x){ return x.ad; }).join(', ')) : '—', E.yer.length === 1 ? sayi(V.ozet.g) : '—']; }) }) + (E.yer.length > 1 ? '<p class="fhint rp-ic">Alan bazında ölçüm yok; gösterim kampanya toplamında sayılıyor (' + sayi(V.ozet.g) + ').</p>' : '') + '</section><section class="pnl-card genis"><div class="pc-head"><h2 class="pc-title">Hedeflenen kitle</h2></div><dl class="rp-kunye">' + [['Cihaz', K.cihaz], ['Hedef kitle', K.kitle], ['Cihaza göre gösterim', 'Ölçüm yok'], ['Konuma göre gösterim', 'Ölçüm yok']].map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></section></div>';
    if(KIP && V.ozet.g){
      var s1 = D3[D3.length - 1], s0 = D3[D3.length - 2], oP = $('#rp-ozet'); if(oP && s1) oP.insertAdjacentHTML('beforeend', '<div data-rr-kiyas style="margin-top:16px">' + kiyasH(s1, RP.aralik(s1.a, s1.b), s0, s0 ? RP.aralik(s0.a, s0.b) : '') + hedefH(KL, function(){ return V.ozet.g; }) + '</div>');
      if(nP){ var hk = nP.querySelectorAll('.pnl-card')[1]; nP.innerHTML = yerH(KL, C, function(){ return V.ozet; }, V.ozet) + (hk ? '<div class="dash-row">' + hk.outerHTML + '</div>' : '') + KIMYOK; }
    }
    if(kP) kP.innerHTML = kart(KIP ? 'Reklam görselleri' : 'Kreatifler', C.length ? RP.tabloH({ ad:KIP ? 'Reklam görselleri' : 'Kreatifler', sutun:[GOR, 'Yayın günleri', 'Gösterim', 'Tıklama', 'CTR', 'Durum'], satir:C.map(function(c){ var t = C.length === 1; return [RP.anaH(c.ad, (KIP ? '' : c.alan + ' · ') + c.yer), RP.aralik(gun(c.bas), gun(c.bit)), t ? sayi(V.ozet.g) : '—', t ? sayi(V.ozet.t) : '—', t ? yuzde(V.ozet.ctr, 2) : '—', esc(c.durum)]; }).concat(C.length > 1 ? [top(['Kampanya toplamı', '', sayi(V.ozet.g), sayi(V.ozet.t), yuzde(V.ozet.ctr, 2), '—'])] : []) }) + (C.length > 1 ? '<p class="fhint rp-ic">' + GOR + ' bazında ölçüm yok; kampanya toplamı gösterilir.</p>' : '') : '<p class="fhint rp-ic">Kampanyada ' + gor + ' yok.</p>') + noktaKart(KL);
  }
  /* yeni rapor önizlemesi: reklam verenin göreceği belge isteyince açılır */
  function raporlarEk(){
    var O = $('[data-rp-onizleme]', kok); if(!O) return;
    new MutationObserver(function(){
      var a = $('a.btn-acc[href*="kampanya="]', O); if(!a || $('[data-rr-goster]', O)) return; var q = new URLSearchParams(a.getAttribute('href').split('?')[1]), K = H.kampanya(q.get('kampanya'));
      kartlariYaz(O, function(ad){ return K.ad + ' kampanyasının ' + (EKI[ad] || tr(ad)); });
      O.insertAdjacentHTML('beforeend', '<div class="pc-body rr-goster"><button type="button" class="btn btn-ghost btn-sm" data-rr-goster aria-expanded="false"><i class="fa-solid fa-eye" aria-hidden="true"></i><span>Reklam verenin göreceği raporu göster</span></button><div data-rr-belge hidden></div></div>');
      var b = $('[data-rr-goster]', O), k = $('[data-rr-belge]', O); b.addEventListener('click', function(){ k.hidden = !k.hidden; b.setAttribute('aria-expanded', !k.hidden); $('span', b).textContent = k.hidden ? 'Reklam verenin göreceği raporu göster' : 'Raporu gizle'; if(!k.hidden && !k.firstChild) belge(k, H.rapor(q.get('kampanya'), q.get('bas'), q.get('bit')), ''); });
    }).observe(O, { childList:true });
  }

  function basla(){ var t = kok.dataset.rp; if(t === 'performans'){ if(RKL.toplam) toplamPerformans(); else if(!KIP) gunlukPerformans(); } else if(t === 'rapor'){ if(!kok.hasAttribute('data-rp-canli')) raporEk(); } else if(t === 'raporlar') raporlarEk(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
