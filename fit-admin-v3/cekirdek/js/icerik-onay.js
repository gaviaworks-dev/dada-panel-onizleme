/* Madde 90, 92 · antrenör ve diyetisyenin kütüphane ve challenge düzenlemesinin onayı. Fit ve Diet admin aynı dosyayı kullanır; birinde değişen öbürüne de kopyalanır.
   Yükleyen satır: <script src="…/cekirdek/js/icerik-onay.js" data-tur="egzersiz|besin|challenge"></script> · ortak betiklerden ÖNCE.
   Sayfalar  onay listesi ([data-td-liste]) · ayrıntı (#tdKayit, talep-detay.js'ten hemen önce) · içerik listesi ve düzenleme sayfası (onaylanan hâl görünür).
   Kayıt     localStorage dadaIcerik:<marka> (biçim: docs/v3/icerik-onay-sozlesme.md). Burada yalnız durum, karar ve onayli yazılır.
   Kendi     dadaIcerikOnay:<marka> = { "<kayıt>": { gecmis, sonuc, alanlar } }: geçmiş ve yalnız ekibin gördüğü karar notu; uzmana gitmez.
   Kimlik    <tür>-<içerik>-<gönderim zamanı>: yeniden gönderilen değişiklik yeni kayıttır, eski karar ona yapışmaz. */
(function(){
  'use strict';
  var D = document, TUR = (D.currentScript || D.querySelector('script[data-tur]')).getAttribute('data-tur'), tema = D.querySelector('link[data-tema]'), DIET = /dadadiet/.test(tema ? tema.getAttribute('href') : ''), MR = DIET ? 'diet' : 'fit';
  var DEPO = 'dadaIcerik:' + MR, BIZ = 'dadaIcerikOnay:' + MR, GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/, ID = new URLSearchParams(location.search).get('id') || '';
  var C = { egzersiz: { ad: 'Egzersiz', liste: 'egzersiz-onaylari.html', sayfa: 'egzersiz-degisikligi.html', form: 'egzersiz.html', olcu: '1200×750' }, challenge: { ad: 'Challenge', liste: 'challenge-onaylari.html', sayfa: 'challenge-degisikligi.html', form: 'challenge-duzenle.html', olcu: '1200×960' }, besin: { ad: 'Besin', liste: 'besin-onaylari.html', sayfa: 'besin-degisikligi.html', form: 'besinler-n-duzenle.html', olcu: '1200×1200' } }[TUR];
  var DURUM = { 'onay-bekliyor': ['onay-bekliyor', 'Onay bekliyor', 'wait'], 'duzeltme-istendi': ['duzeltme-istendi', 'Düzeltme istendi', 'warm'], onaylandi: ['onaylandi', 'Onaylandı', 'ok'], reddedildi: ['reddedildi', 'Reddedildi', 'warm'] };
  function $(s, k){ return (k || D).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function nesne(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function oku(a){ try { var v = JSON.parse(localStorage.getItem(a) || '{}'); return nesne(v) ? v : {}; } catch (e) { return {}; } }
  function yaz(a, v){ try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function tarih(z){ var d = new Date(z), g = {}; if (!z || isNaN(d)) return ''; new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + ' ' + g.hour + '.' + g.minute; }
  function gecerli(k){ return nesne(k) && typeof k.veri === 'string' && GECERLI.test(k.veri); }
  function canli(k){ return k.durum === 'onaylandi' ? k : nesne(k.onayli) ? k.onayli : null; }
  function kimlik(k){ return TUR + '-' + k.id + '-' + (Date.parse(k.gonderim) || 0); }
  function kayitlar(){ var d = oku(DEPO); return Object.keys(d).filter(function(a){ return a.indexOf(TUR + ':') === 0 && nesne(d[a]) && nesne(d[a].alan); }).map(function(a){ return d[a]; }); }
  /* uzmanın yalnız kendine ayırdığı ya da hiç göndermediği kayıt buraya düşmez */
  function gonderilen(){ return kayitlar().filter(function(k){ return !k.ozel && k.gonderim && DURUM[k.durum]; }).sort(function(a, b){ return String(b.gonderim).localeCompare(String(a.gonderim)); }); }
  function bul(id){ return gonderilen().filter(function(k){ return kimlik(k) === id; })[0] || null; }
  function farklar(k){
    var e = k.onayli || k.eski, E = e && nesne(e.yazi) ? e.yazi : null, Y = nesne(k.yazi) ? k.yazi : {}, L = [], ek = k.onayli && gecerli(k.onayli.kapak) ? k.onayli.kapak : null;
    var ayni = gecerli(k.kapak) && ek && k.kapak.veri === ek.veri;
    if (gecerli(k.kapak) && !ayni) L.push(['Kapak görseli', ek ? hucre(ek, 'Yayındaki görsel') : E ? 'Mevcut görsel' : '', hucre(k.kapak, 'Yeni görsel')]); else if (!gecerli(k.kapak) && ek) L.push(['Kapak görseli', hucre(ek, 'Yayındaki görsel'), '']);
    if (gecerli(k.kapak) && tz(k.kapak.alt) !== tz(ek && ek.alt)) L.push(['Görsel açıklaması', tz(ek && ek.alt), tz(k.kapak.alt)]);
    Object.keys(Y).forEach(function(a){ var y = tz(Y[a][1]), s = E && E[a] ? tz(E[a][1]) : ''; if (E ? y !== s : y) L.push([tz(Y[a][0]), s, y]); });
    return L;
  }
  function hucre(g, ad){ var t = g.veri.slice(11, g.veri.indexOf(';')).replace('jpeg', 'jpg'), b = Math.round((g.veri.length - g.veri.indexOf(',') - 1) * .75 / 1024); return { ad: ad, dosya: tz(g.ad) && /\.(jpe?g|png|webp)$/i.test(tz(g.ad)) ? tz(g.ad) : 'kapak.' + t, bilgi: C.olcu + ' · ' + t.toUpperCase() + ' · ' + b + ' KB', ikon: 'fa-image', url: g.veri, tur: 'kapak' }; }
  function adresi(id){ return C.sayfa + '?id=' + encodeURIComponent(id); }

  /* ---------- menüsüz giriş: içerik listesinin başındaki düğmede bekleyen sayısı ---------- */
  $$('[data-ic-onay-say]').forEach(function(x){ var n = gonderilen().filter(function(k){ return k.durum === 'onay-bekliyor'; }).length + (+x.getAttribute('data-ic-onay-say') || 0); x.textContent = n; x.hidden = !n; });

  /* ---------- onay listesi ---------- */
  var L = $('[data-td-liste]'), tb = L && $('tbody[data-satirlar]', L), ornek = tb && $('tr[data-satir]', tb), BG = $('[data-ic-onay-say]');
  if (ornek && !BG) (function(){
    var ilk = tb.firstChild;
    gonderilen().forEach(function(k){
      var r = ornek.cloneNode(true), d = DURUM[k.durum], t = tarih(k.gonderim), f = farklar(k).map(function(x){ return x[0]; }), by = k.onayli || k.eski ? f.join(', ') : 'Yeni', u = tz(k.uzman && k.uzman.ad), id = kimlik(k), n = $('.rcp-name', r), y = $('.rcp-by', r), h = $$('.kb-kisa', r), p = $('.pstat', r);
      $$('.kb-karar, [data-pencere]', r).forEach(function(e){ e.remove(); }); /* karar, farkların göründüğü ayrıntıda verilir */
      r.setAttribute('data-satir', id); r.setAttribute('data-icerik-kayit', k.id); r.setAttribute('data-baslik', k.ad); r.setAttribute('data-durum', d[0]); r.setAttribute('data-ara', [k.ad, by, u, t, d[1]].join(' ')); if (r.hasAttribute('data-href')) r.setAttribute('data-href', adresi(id));
      n.textContent = n.title = k.ad; y.textContent = y.title = by; h[0].textContent = u; h[1].textContent = f.length + ' alan'; $('.kb-tarih', r).textContent = t; p.className = 'pstat ' + d[2]; p.textContent = d[1]; $('.row-acts a[href]', r).href = adresi(id); $('.kb-onay-kutu', r).setAttribute('aria-label', 'Seç: ' + k.ad); $('.kb-onay-kutu', r).disabled = true;
      tb.insertBefore(r, ilk);
    });
  })();

  /* ---------- ayrıntı: kayıt, sayfanın örnek kayıtlarının yanına eklenir ---------- */
  var kaynak = $('#tdKayit'), X = kaynak && bul(ID);
  if (X) (function(){
    var V = JSON.parse(kaynak.textContent), d = DURUM[X.durum], b = oku(BIZ)[ID] || {}, kr = nesne(X.karar) ? X.karar : {}, t = tarih(X.gonderim), u = tz(X.uzman && X.uzman.ad), us = tz(X.uzman && X.uzman.slug);
    var K = { kisi: u, telefon: '0500 000 00 01', eposta: us.replace(/-/g, '.') + '@ornek.com', adres: '', baslik: X.ad + ' · ' + u, alt: X.ad + ' · ' + u, icerik: X.ad, tur: X.onayli || X.eski ? 'Değişiklik' : 'Yeni', tarih: t, durum: d, aciklama: '', farklar: farklar(X),
      gecmis: (Array.isArray(b.gecmis) ? b.gecmis : []).concat([[X.onayli || X.eski ? 'Değişiklik gönderildi' : C.ad + ' gönderildi', t + ' · ' + u, '']]) };
    if (d[0] !== 'onay-bekliyor') K.sonuc = nesne(b.sonuc) ? b.sonuc : { tarih: tarih(kr.zaman), kisi: kr.kim || '', gerekce: kr.gerekce || '', gerekceAd: d[0] === 'reddedildi' ? 'Ret gerekçesi' : 'İstenen düzeltme' };
    K.icerikHref = X.kutuphane || canli(X) ? icerikAdresi(X) : ''; if (nesne(b.alanlar)) Object.assign(K, b.alanlar);
    V.kayitlar[ID] = K; kaynak.textContent = JSON.stringify(V);
    window.addEventListener('click', function(e){ /* karar yazılmadan hemen önce yeniden okunur: uzman o sırada yeniden göndermiş olabilir */
      var c = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!c || bul(ID)) return; e.preventDefault(); e.stopImmediatePropagation(); listeye();
    }, true);
    D.addEventListener('td-karar', function(e){
      var k = e.detail; if (k.id !== ID) return; e.preventDefault();
      var S = oku(DEPO), r = S[TUR + ':' + X.id], z = new Date().toISOString(); if (!nesne(r) || kimlik(r) !== ID) return;
      if (k.deger === 'onayla') { r.durum = 'onaylandi'; r.karar = { sonuc: 'onay', gerekce: '', kim: k.kisi, zaman: z }; r.onayli = null; r.eski = null; }
      else if (k.deger === 'reddet') { r.durum = 'reddedildi'; r.karar = { sonuc: 'ret', gerekce: k.gerekce, kim: k.kisi, zaman: z }; }
      else if (k.deger === 'duzeltme') { r.durum = 'duzeltme-istendi'; r.karar = { sonuc: 'duzeltme', gerekce: k.gerekce, kim: k.kisi, zaman: z }; }
      var B = oku(BIZ), v = nesne(B[ID]) ? B[ID] : {}, sag = {}; gonderilen().forEach(function(x){ sag[kimlik(x)] = 1; }); Object.keys(B).forEach(function(i){ if (i.indexOf(TUR + '-') === 0 && !sag[i]) delete B[i]; });
      v.gecmis = [k.satir].concat(Array.isArray(v.gecmis) ? v.gecmis : []).slice(0, 50); v.sonuc = k.sonuc; v.alanlar = Object.assign({}, v.alanlar, k.alanlar); B[ID] = v;
      if (!yaz(DEPO, S) || !yaz(BIZ, B)) { if (window.kbBildir) window.kbBildir('Karar kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu', null, 'hata'); }
    });
  })();
  else if (kaynak && new RegExp('^' + TUR + '-.+-\\d{9,}$').test(ID)) D.addEventListener('DOMContentLoaded', listeye);
  function listeye(){ if (window.kbBildir) window.kbBildir('Bu değişiklik yeniden gönderilmiş ya da geri çekilmiş; listeye dönülüyor', null, 'uyari'); window.kbGecisOnayli = true; setTimeout(function(){ location.href = C.liste; }, 1800); }
  function icerikAdresi(k){ return C.form + '?id=' + encodeURIComponent(k.site || k.id); }

  /* ---------- içerik listesi: onaylanan ad ve kapak satırda görünür; uzmanın yeni challenge'ı satır olarak eklenir ---------- */
  function satirBul(k){ var T = $$('tr[data-satir]'); return T.filter(function(r){ var s = r.getAttribute('data-satir'); return s === k.id || (k.site && s === k.site); })[0] || T.filter(function(r){ return k.asil && r.getAttribute('data-baslik') === k.asil; })[0]; }
  if (BG && !kaynak) kayitlar().forEach(function(k){
    var h = canli(k), r; if (!h || k.ozel) return; r = satirBul(k);
    if (!r && TUR === 'challenge') { var o = $('tr[data-satir]'); if (!o) return; r = o.cloneNode(true); r.setAttribute('data-satir', k.id); r.setAttribute('data-href', C.form + '?id=' + encodeURIComponent(k.id)); $$('a[href]', r).forEach(function(a){ if (/challenge-duzenle/.test(a.href)) a.href = C.form + '?id=' + encodeURIComponent(k.id); else a.href = a.getAttribute('href').split('?')[0] + '?slug=' + encodeURIComponent(k.id); }); o.parentNode.insertBefore(r, o.parentNode.firstChild); }
    if (!r) return; var A = h.alan, y = h.yazi || {}, n = $('.rcp-name', r), g = $('.rcp-thumb', r), c = $$('.kb-kisa', r), eski = r.getAttribute('data-baslik');
    n.textContent = n.title = h.ad; r.setAttribute('data-baslik', h.ad); $$('[aria-label^="Seç: "]', r).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + h.ad); }); if (g && gecerli(h.kapak)) g.style.backgroundImage = 'url("' + h.kapak.veri + '")';
    if (TUR === 'challenge') { var yz = function(a){ return y[a] ? y[a][1] : ''; }, hd = A.tip === 'seri' ? (A['seri-adimlari'] || []).length + ' adım' : A.tip === 'sureli' ? [A['hedef-degeri'], A['gorunen-ad']].join(' ') : A['sure-gun'] + ' gün işaretle'; [yz('tip'), A['sure-gun'] + ' gün', hd].forEach(function(v, i){ if (c[i]) c[i].textContent = v; }); r.setAttribute('data-tip', A.tip); }
    $('.kb-tarih', r) && ($('.kb-tarih', r).textContent = tarih(k.karar && k.karar.zaman || k.zaman)); r.setAttribute('data-ara', (r.getAttribute('data-ara') || '').replace(eski, h.ad) + ' ' + tz(k.uzman && k.uzman.ad));
  });

  /* ---------- düzenleme sayfası: onaylanan değerler forma yazılır (sayfa kendi kaydını doldurduktan sonra) ---------- */
  var F = $('[data-form]'), SERBEST = { egzersiz: 'calisan-kaslar-birincil=hedef-kaslar', challenge: 'rozet=rozet' }[TUR];
  /* bileşenler kurulmadan: bağlı kayıt çipleri ve bloklar */
  if (F && !kaynak && !L && !BG) (function(){
    var k = kayitlar().filter(function(x){ return !x.ozel && canli(x) && (x.id === ID || (x.site && x.site === ID)); })[0]; if (!k) return; var h = canli(k), A = h.alan;
    if (SERBEST) { var c = SERBEST.split('='), b = $('[data-bagla][data-alan-id="' + c[0] + '"]'); if (b && Array.isArray(A[c[1]]) && degisti(h, c[1])) b.setAttribute('data-deger', A[c[1]].map(tz).join('|')); }
    if (TUR === 'challenge') { blokla($('#blSeri'), A['seri-adimlari']); blokla($('#blTas'), A['kilometre-taslari']); }
    else if (TUR === 'egzersiz' && degisti(h, 'form-ipuclari')) blokla($('#blIpucu'), [].concat(A['form-ipuclari'] || []).map(function(x, i){ return { 'ipucu-baslik': 'İpucu ' + (i + 1), 'ipucu-metin': x.metin, 'ipucu-ikon': 'lightbulb' }; }));
  })();
  function degisti(h, a){ return !Array.isArray(h.degisen) || h.degisen.indexOf(a) >= 0; }
  function blokla(x, v){
    if (!x || !Array.isArray(v)) return; var li = $(':scope > .kbl-liste', x), s = $(':scope > template[data-blok-sablon]', x); if (!li || !s) return; li.textContent = '';
    v.forEach(function(o, n){ var B = s.content.firstElementChild.cloneNode(true), y = {}; $$('[id]', B).forEach(function(e){ y[e.id] = e.id + '-o' + n; e.id = y[e.id]; }); $$('[for],[data-acilir]', B).forEach(function(e){ ['for', 'data-acilir'].forEach(function(a){ var q = e.getAttribute(a); if (q && y[q]) e.setAttribute(a, y[q]); }); }); li.appendChild(B); if ($('[data-blok-katla]', B)) B.classList.add('is-kapali'); $$('[data-alan-id]', B).forEach(function(e){ koy(e, o[e.getAttribute('data-alan-id')]); if (e.matches('input')) e.setAttribute('value', e.value); else if (e.matches('textarea')) e.textContent = e.value; }); });
  }
  if (F && !kaynak && !L && !BG) window.addEventListener('load', function(){ setTimeout(function(){
    var ad = window.KB_KAYITLAR && KB_KAYITLAR.r && KB_KAYITLAR.r[ID] && KB_KAYITLAR.r[ID].a, k = kayitlar().filter(function(x){ return !x.ozel && canli(x) && (x.id === ID || (x.site && x.site === ID) || (x.asil && x.asil === ad)); })[0]; if (!k) return;
    var h = canli(k), A = h.alan, once = window.kbDolduruluyor; window.kbDolduruluyor = true; window.kbKuruluyor = (window.kbKuruluyor || 0) + 1;
    var P = TUR === 'challenge' ? Object.assign({}, A, { 'kisa-ozet-kartta-gorunur': A['kisa-hedef'], durum: 'yayinda', 'challenge-durumu': A.durum === 'bitti' ? 'bitti' : A.baslangic && new Date(A.baslangic.slice(0, 10)) > new Date() ? 'yaklasan' : 'aktif' })
      : TUR === 'egzersiz' ? { 'egzersiz-adi': A.ad, 'kisa-ozet': A.aciklama, seviye: { baslangic: '1', orta: '2', ileri: '3' }[A.zorluk], ekipman: { 'vucut-agirligi': 'ekipmansiz', dumbbell: 'dambil', barbell: 'halter', makine: 'sabitmakine', kettlebell: 'kettlebell', 'direnc-bandi': 'direncbandi', kablo: 'kablo', bench: 'bench', 'barfiks-bari': 'barfiksbari' }[A.ekipman], 'onerilen-set': A['onerilen-set'] }
      : Object.assign({ baslik: A.ad }, A.aciklama ? { aciklama: A.aciklama } : {}, A.porsiyon === '100-g' ? { 'degerler[enerji]': A.enerji, 'degerler[protein]': A.protein, 'degerler[yag]': A.yag, 'degerler[karbonhidrat]': A.karbonhidrat, 'degerler[lif]': A.lif, 'degerler[seker]': A.seker, 'degerler[sodyum]': A.sodyum } : {});
    if (TUR === 'egzersiz') { var hd = String(A['onerilen-hedef'] || ''), s = /^(\d+)(?:-(\d+))?(sn|dk)$/.exec(hd); if (s) { P['calisma-turu'] = 'sureli'; P['onerilen-sure'] = (+(s[2] || s[1])) * (s[3] === 'dk' ? 60 : 1); } else { P['calisma-turu'] = 'agirlikli'; P['onerilen-tekrar'] = hd.split('-').pop(); } }
    /* kütüphanede yalnız uzmanın değiştirdiği alanlar yazılır; öbürleri yönetimin kendi değeriyle kalır */
    var NEREDEN = { 'egzersiz-adi': 'ad', 'kisa-ozet': 'aciklama', seviye: 'zorluk', 'calisma-turu': 'onerilen-hedef', 'onerilen-sure': 'onerilen-hedef', 'onerilen-tekrar': 'onerilen-hedef', baslik: 'ad' };
    Object.keys(P).forEach(function(a){ if (TUR !== 'challenge' && !degisti(h, NEREDEN[a] || a.replace(/^degerler\[(.+)\]$/, '$1'))) delete P[a]; });
    $$('[data-alan-id]', $('main')).forEach(function(x){ var a = x.getAttribute('data-alan-id'); if (x.closest('template,.kb-blok') || x.matches('[data-bagla],[data-bloklar]') || !(a in P) || (P[a] === '' && TUR !== 'challenge')) return; koy(x, P[a]); });
    var g = $('[data-ft-gorsel][data-alan-id="kapak"]'); if (g && g._kbKoy && gecerli(h.kapak)) { g._kbKoy({ ad: h.kapak.ad || 'Kapak görseli', bilgi: tz(k.uzman && k.uzman.ad), url: h.kapak.veri }); var al = $('[data-fm-altyazi]', g); if (al) al.value = h.kapak.alt || ''; }
    var sb = $('.ph-sub'); if (sb) sb.textContent = h.ad; window.kbKuruluyor--; window.kbDolduruluyor = once;
  }, 60); });
  function koy(x, v){
    if (v == null) return;
    if (x.matches('input[type=checkbox]')) x.checked = !!v;
    else if (x.matches('input,textarea')) x.value = v;
    else if (x.matches('[role=radiogroup]')) $$('input[type=radio]', x).forEach(function(r){ r.checked = r.value === String(v); if (r.checked) r.dispatchEvent(new Event('change', { bubbles: true })); });
    else if (x.matches('.kb-secim')) { var b = $$('button[data-deger]', x).filter(function(y){ return y.getAttribute('data-deger') === String(v); })[0]; if (!b) return; $$('button[data-deger]', x).forEach(function(y){ y.classList.toggle('is-sec', y === b); }); x.setAttribute('data-deger', v); x.classList.add('is-dolu'); $('.ks-deger', x).textContent = b.getAttribute('data-ad'); var im = x.matches('.kb-ikon-sec') && $('.ks-ikon', x); if (im) im.className = 'fa-solid fa-' + v + ' ks-ikon'; }
    else if (x.matches('.kb-editor')) { var e = $('.ke-alan', x), p = D.createElement('div'); tz(new DOMParser().parseFromString(String(v).replace(/<\/(p|li)>/g, '\n</$1>'), 'text/html').body.textContent.replace(/\n/g, '¶')).split('¶').map(tz).filter(Boolean).forEach(function(s){ var q = D.createElement('p'); q.textContent = s; p.appendChild(q); }); if (e._kbEditor) e._kbEditor.commands.setContent(p.innerHTML); else e.innerHTML = p.innerHTML; }
    else if (x.matches('.kb-tarih-sec')) x.value = v;
  }

  /* öbür sekmede yeni değişiklik gelirse: liste yenilenir, açık ayrıntıdaki kayıt değiştiyse söylenir */
  var imza = gonderilen().map(function(x){ return kimlik(x) + x.durum; }).join();
  window.addEventListener('storage', function(e){
    if (e.key !== DEPO && e.key !== null) return; var y = gonderilen().map(function(x){ return kimlik(x) + x.durum; }).join(); if (y === imza) return; imza = y;
    if (X) { if (!bul(ID)) listeye(); } else if (L && !$$('.kb-pencere, .kb-cekmece, .sa-modal').some(function(x){ return x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; })) location.reload();
  });
})();
