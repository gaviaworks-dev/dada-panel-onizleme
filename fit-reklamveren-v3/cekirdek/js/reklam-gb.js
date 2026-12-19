/* Reklam geri bildirimleri (madde 112) · window.DadaGB · yönetim panelleri ve reklam veren panelleri aynı dosyayı kullanır.
   Sözleşme: docs/v3/reklamveren-sozlesme.md. Kayıt: localStorage dadaReklamGB:<marka>. Sunucu yok: gerçek sistemde her işlev bir API çağrısıdır.
   liste(marka, verenId?) · bul(marka, id, verenId?) · sayi(marka, taraf, verenId?) · dinle(fn) → bırakma işlevi
   Sohbet değildir: marka bir kez yazar, yanıt e-postayla gider. mesajlar içinde kim:'veren' markanın yazdığı, kim:'yonetim' gönderilen e-postadır.
   ekle(marka, kayit) · eposta(marka, id, {ad,konu,metin,dosya}) · durum(marka, id, durum, kim) · not(marka, id, {ad,metin}) · okundu(marka, id, taraf)
     → { ok:true, kayit } ya da { ok:false, hata:'kota|eksik|yok|ek|kapali', mesaj:'ekrana yazılacak cümle' }
   verenId verilen okumalarda iç not, ekibin iç işleri ve e-postanın metni kayıttan çıkarılır (yalnız gönderildiği gün kalır); başka reklam verenin kaydı dönmez. */
(function(){
  'use strict'; if (window.DadaGB) return;
  var ON = 'dadaReklamGB:', RESIM = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/, EN_COK = 3, TOPLAM = 400 * 1024;
  var TUR = { 'gorsel-duzeltme':'Görsel düzeltme', 'metin-duzeltme':'Metin düzeltme', 'yer-zaman':'Yer ve zaman', 'sonuc-sorusu':'Sonuçlarla ilgili soru', 'sorun':'Sorun bildirimi', 'diger':'Diğer' };
  var DURUM = { yeni:['Açık', 'info'], inceleniyor:['İnceleniyor', 'wait'], yanitlandi:['Yanıtlandı', 'ok'], cozuldu:['Çözüldü', 'ok'], kapatildi:['Kapatıldı', 'off'] };
  var HATA = { kota:'Kaydedilemedi: tarayıcının kayıt alanı dolu. Ekleri çıkarıp yeniden deneyin.', yok:'Bu kayıt bulunamadı.', eksik:'Mesaj boş bırakılamaz.', kapali:'Kapatılan geri bildirime e-posta gönderilmez; önce durumunu değiştirin.', ek:'En çok 3 görsel eklenebilir.' };

  /* her markanın varsayılan reklam vereninden iki örnek: biri yanıtlanmış, biri yeni */
  var ORNEK = {
    gastro: { v:['a101', '1', 'A101'], k:['KAMP-GTV-KANAL-A101-KAPIDA', 'Teslimat kanalı · A101 Kapıda'], g:['209', 'A101 Kapıda'], k2:['KAMP-DEMO-05', 'A101 Aldın Aldın'],
      tur:'metin-duzeltme', konu:'Düğmede “Hemen Al” yazsın', metin:'Reklamın düğmesinde “Sipariş et” yazıyor. Bunu “Hemen Al” yapabilir misiniz?', yanit:'Teşekkürler, inceledik. Yeni düğme yazısını hazırlıyoruz; yayına girince size haber vereceğiz.', not:'Yeni düğme yazısı onaya gönderildi.' },
    gourmet: { v:['kiyi-zeytinyagi', 'kiyi-zeytinyagi', 'Kıyı Zeytinyağı'], k:['sizma-hasat-lansmani', 'Sızma Hasat Lansmanı'], g:['hasat-ust-bant', 'Hasat üst bant'] },
    fit: { v:['nike', 'nike', 'Nike'], k:['nike-pro-kis', 'Nike Pro Kış Antrenmanı'], g:['nike-pro-octa-kombin', 'Soğuk hava antrenmana engel değil'] },
    diet: { v:['eti-lifalif', 'eti-lifalif', 'Eti Lifalif'], k:['eti-lifalif', 'Eti Lifalif'], g:['ob-d1-end-eti-lifalif', 'Hesaplayıcı sayfası · Alt şerit'] }
  };
  function ornekler(m){
    var o = ORNEK[m]; if (!o) return [];
    var v = { id:o.v[0], adminId:o.v[1], ad:o.v[2] }, k2 = o.k2 || o.k, k = { id:o.k[0], ad:o.k[1] }, g = { id:o.g[0], ad:o.g[1] }, t = function(x){ return '2026-12-' + x + ':00+03:00'; };
    return [
      { id:'rgb-ornek-2', no:'GB-2026-0002', veren:v, kampanya:{ id:k2[0], ad:k2[1] }, gorsel:null, rapor:null, tur:'sonuc-sorusu', konu:'Aralık sonuçları ne zaman hazır olur?', durum:'yeni', zaman:t('18T09:10'), ornek:true, okundu:{ veren:true, yonetim:false },
        mesajlar:[{ kim:'veren', ad:v.ad, metin:'Yıl sonu toplantımız için aralık ayının raporuna ihtiyacımız var. Ne zaman hazır olur?', zaman:t('18T09:10') }], gecmis:[{ ne:'Geri bildirim geldi', kim:v.ad, zaman:t('18T09:10') }] },
      { id:'rgb-ornek-1', no:'GB-2026-0001', veren:v, kampanya:k, gorsel:g, rapor:null, tur:o.tur || 'gorsel-duzeltme', konu:o.konu || 'Logomuz telefonda küçük kalıyor', durum:'yanitlandi', zaman:t('14T11:20'), ornek:true, okundu:{ veren:false, yonetim:true },
        mesajlar:[{ kim:'veren', ad:v.ad, metin:o.metin || 'Reklamı telefonda açınca logomuz zor okunuyor. Biraz büyütebilir misiniz?', zaman:t('14T11:20') }, { kim:'yonetim', ad:'Reklam ekibi', metin:o.yanit || 'Teşekkürler, inceledik. Logonun büyük halini hazırlıyoruz; yayına girince size haber vereceğiz.', zaman:t('15T10:05') }],
        icNot:[{ ad:'Reklam ekibi', metin:o.not || 'Tasarımdan logonun büyük sürümü istendi.', zaman:t('15T09:50') }],
        gecmis:[{ ne:'Geri bildirim geldi', kim:v.ad, zaman:t('14T11:20') }, { ne:'E-posta gönderildi', kim:'Reklam ekibi', zaman:t('15T10:05') }] }
    ];
  }

  function yz(x, n){ return (typeof x === 'string' || typeof x === 'number' ? String(x) : '').slice(0, n || 200); }
  function dizi(x){ return Array.isArray(x) ? x.filter(function(y){ return y && typeof y === 'object'; }) : []; }
  function bag(x){ return x && typeof x === 'object' && yz(x.id) ? { id:yz(x.id), ad:yz(x.ad) || yz(x.id) } : null; }
  function ekler(x){ return dizi(x).filter(function(e){ return typeof e.veri === 'string' && RESIM.test(e.veri); }).slice(0, EN_COK).map(function(e){ return { ad:yz(e.ad, 120) || 'gorsel', tip:e.veri.slice(5, e.veri.indexOf(';')), veri:e.veri }; }); }
  function duzelt(k){ /* bozuk ya da yabancı kayıt ekranı bozmasın */
    if (!k || typeof k !== 'object' || !yz(k.id) || !bag(k.veren)) return null;
    var v = bag(k.veren); v.adminId = yz(k.veren.adminId) || v.id; var ok = k.okundu || {};
    var o = { id:yz(k.id), no:yz(k.no), veren:v, kampanya:bag(k.kampanya), gorsel:bag(k.gorsel), rapor:bag(k.rapor), tur:TUR[k.tur] ? k.tur : 'diger', konu:yz(k.konu, 160), durum:DURUM[k.durum] ? k.durum : 'yeni', zaman:yz(k.zaman), okundu:{ veren:!!ok.veren, yonetim:!!ok.yonetim },
      mesajlar:dizi(k.mesajlar).map(function(m){ var r = { kim:m.kim === 'yonetim' ? 'yonetim' : 'veren', ad:yz(m.ad), metin:yz(m.metin, 4000), zaman:yz(m.zaman) }, e = ekler(m.ek); if (e.length) r.ek = e;
        if (r.kim === 'yonetim') { r.konu = yz(m.konu, 200); r.dosya = (Array.isArray(m.dosya) ? m.dosya : []).filter(Array.isArray).slice(0, 10).map(function(x){ return [yz(x[0], 160), yz(x[1], 20)]; }); if (k.ornek) r.metin = r.metin.replace('buradan yazacağız', 'size haber vereceğiz'); }
        return r; }),
      icNot:dizi(k.icNot).map(function(n){ return { ad:yz(n.ad), metin:yz(n.metin, 4000), zaman:yz(n.zaman) }; }),
      gecmis:dizi(k.gecmis).map(function(g){ var n = yz(g.ne), r = { ne:n === 'Yanıtlandı' ? 'E-posta gönderildi' : n === 'Durum: Yeni' ? 'Durum: Açık' : n, kim:yz(g.kim), zaman:yz(g.zaman) }; if (g.ic) r.ic = true; return r; }) };
    if (k.ornek) o.ornek = true; return o;
  }
  function oku(m){
    var s = null, L; try { s = localStorage.getItem(ON + m); } catch (e) {}
    if (s === null) { L = ornekler(m); try { localStorage.setItem(ON + m, JSON.stringify(L)); } catch (e) {} return L.map(duzelt); }
    try { L = JSON.parse(s); } catch (e) { L = []; } return dizi(L).map(duzelt).filter(Boolean);
  }
  function kaydet(m, L, kayit){
    try { localStorage.setItem(ON + m, JSON.stringify(L)); } catch (e) { return hata('kota'); }
    document.dispatchEvent(new CustomEvent('dada-gb', { detail:{ marka:m } })); return { ok:true, kayit:kayit };
  }
  function hata(a, mesaj){ return { ok:false, hata:a, mesaj:mesaj || HATA[a] }; }
  function son(k){ var m = k.gecmis.filter(function(g){ return !g.ic; }).pop() || k.mesajlar[k.mesajlar.length - 1]; return m && m.zaman || k.zaman; }
  function yazilan(k){ return k.mesajlar.filter(function(m){ return m.kim === 'veren'; }); }
  function epostalar(k){ return k.mesajlar.filter(function(m){ return m.kim === 'yonetim'; }); }
  function sirala(L){ return L.sort(function(a, b){ return (Date.parse(son(b)) || 0) - (Date.parse(son(a)) || 0); }); }
  function benim(k, v){ return k.veren.id === String(v); }
  function sadele(k){ delete k.icNot; k.mesajlar = k.mesajlar.map(function(m){ return m.kim === 'yonetim' ? { kim:'yonetim', zaman:m.zaman } : m; }); k.gecmis = k.gecmis.filter(function(g){ return !g.ic; }); return k; }
  function liste(m, v){ var L = sirala(oku(m)); return v == null ? L : L.filter(function(k){ return benim(k, v); }).map(sadele); }
  function bul(m, id, v){ return liste(m, v).filter(function(k){ return k.id === String(id); })[0] || null; }
  function degistir(m, id, fn, v){ var L = oku(m), k = L.filter(function(x){ return x.id === String(id) && (v == null || benim(x, v)); })[0]; if (!k) return hata('yok'); var h = fn(k); return h || kaydet(m, L, k); }
  function simdi(){ return new Date().toISOString(); }
  function ekKontrol(x){ var h = dizi(x); if (h.length > EN_COK) return hata('ek'); if (ekler(h).length !== h.length) return hata('ek', 'Yalnız JPG, PNG ya da WEBP görsel eklenebilir.'); if (h.reduce(function(t, e){ return t + e.veri.length * .75; }, 0) > TOPLAM * 1.1) return hata('ek', 'Görseller çok büyük. Birini çıkarıp yeniden deneyin.'); return null; }
  function kes(x, n){ return yz(x, n).trim(); }

  function ekle(m, g){
    g = g || {}; var v = bag(g.veren), ilk = dizi(g.mesajlar)[0] || { metin:g.metin, ad:g.ad, ek:g.ek }, mt = kes(ilk.metin, 4000), ks = kes(g.konu, 160); if (!v) return hata('yok'); if (!mt || !ks) return hata('eksik', 'Konu ve mesaj boş bırakılamaz.');
    var h = ekKontrol(ilk.ek); if (h) return h; v.adminId = yz(g.veren.adminId) || v.id;
    var L = oku(m), z = simdi(), yil = z.slice(0, 4), n = L.reduce(function(t, k){ var x = /^GB-(\d{4})-(\d+)$/.exec(k.no); return x && x[1] === yil ? Math.max(t, +x[2]) : t; }, 0) + 1, ad = kes(ilk.ad) || v.ad;
    var k = duzelt({ id:'rgb-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), no:'GB-' + yil + '-' + ('000' + n).slice(-Math.max(4, String(n).length)), veren:v, kampanya:g.kampanya, gorsel:g.gorsel, rapor:g.rapor, tur:g.tur, konu:ks, durum:'yeni', zaman:z,
      mesajlar:[{ kim:'veren', ad:ad, metin:mt, zaman:z, ek:ilk.ek }], okundu:{ veren:true, yonetim:false }, gecmis:[{ ne:'Geri bildirim geldi', kim:ad, zaman:z }] });
    L.unshift(k); return kaydet(m, L, k);
  }
  function eposta(m, id, g){
    g = g || {}; var mt = kes(g.metin, 4000), ks = kes(g.konu, 200); if (!mt || !ks) return hata('eksik', 'Konu ve ileti boş bırakılamaz.');
    return degistir(m, id, function(k){
      if (k.durum === 'kapatildi') return hata('kapali'); var z = simdi(), ad = kes(g.ad) || 'Reklam ekibi';
      k.mesajlar.push({ kim:'yonetim', ad:ad, konu:ks, metin:mt, zaman:z, dosya:g.dosya || [] }); k.durum = 'yanitlandi'; k.okundu = { veren:false, yonetim:true }; k.gecmis.push({ ne:'E-posta gönderildi', kim:ad, zaman:z });
    });
  }
  function durum(m, id, d, kim){
    if (!DURUM[d]) return hata('yok'); return degistir(m, id, function(k){ if (k.durum === d) return { ok:true, kayit:k };
      k.durum = d; k.okundu.veren = false; k.okundu.yonetim = true; k.gecmis.push({ ne:'Durum: ' + DURUM[d][0], kim:kes(kim) || 'Reklam ekibi', zaman:simdi() }); });
  }
  function not(m, id, g){ var mt = kes(g && g.metin, 4000); if (!mt) return hata('eksik', 'Not boş bırakılamaz.'); return degistir(m, id, function(k){ var z = simdi(), ad = kes(g.ad) || 'Reklam ekibi'; k.icNot.push({ ad:ad, metin:mt, zaman:z }); k.gecmis.push({ ne:'İç not eklendi', kim:ad, zaman:z, ic:true }); }); }
  function okundu(m, id, taraf, v){ return degistir(m, id, function(k){ if (k.okundu[taraf]) return { ok:true, kayit:k }; k.okundu[taraf] = true; }, v); }
  function sayi(m, taraf, v){ return liste(m, v).filter(function(k){ return !k.okundu[taraf]; }).length; }
  function dinle(fn){
    function a(e){ if (e.key && e.key.indexOf(ON) !== 0) return; fn(e.key ? e.key.slice(ON.length) : ''); } function b(e){ fn(e.detail.marka); }
    window.addEventListener('storage', a); document.addEventListener('dada-gb', b); return function(){ window.removeEventListener('storage', a); document.removeEventListener('dada-gb', b); };
  }

  /* ---------- iki tarafın ekranda kullandıkları ---------- */
  function tarih(z, saatsiz){ var d = new Date(z), g = {}; if (!z || isNaN(d)) return '—'; new Intl.DateTimeFormat('tr-TR', { timeZone:'Europe/Istanbul', day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit', hourCycle:'h23' }).formatToParts(d).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + (saatsiz ? '' : ' ' + g.hour + '.' + g.minute); }
  function slug(x){ return String(x == null ? '' : x).toLocaleLowerCase('tr').replace(/[çğıöşü]/g, function(c){ return { 'ç':'c', 'ğ':'g', 'ı':'i', 'ö':'o', 'ş':'s', 'ü':'u' }[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
  function rozet(d){ var x = DURUM[d] || DURUM.yeni; return '<span class="pstat ' + x[1] + '">' + x[0] + '</span>'; }
  /* seçilen dosyayı küçültür: en çok 1280 px ve yaklaşık 130 KB → fn(hata metni | null, { ad, tip, veri }) */
  function kucult(f, fn){
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return fn('“' + f.name + '” eklenemedi: yalnız JPG, PNG ya da WEBP.'); if (f.size > 15 * 1024 * 1024) return fn('“' + f.name + '” eklenemedi: en çok 15 MB.');
    var u = URL.createObjectURL(f), i = new Image(), bozuk = function(){ URL.revokeObjectURL(u); fn('“' + f.name + '” açılamadı.'); }; i.onerror = bozuk;
    i.onload = function(){ if (!i.naturalWidth) return bozuk(); var b = 1280, q = .85, veri = '', sinir = TOPLAM / EN_COK;
      for (var n = 0; n < 8; n++) { var o = Math.min(1, b / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.max(1, Math.round(i.naturalWidth * o)); c.height = Math.max(1, Math.round(i.naturalHeight * o)); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); veri = c.toDataURL('image/jpeg', q); if (veri.length * .75 <= sinir) break; b = Math.round(b * .8); q = Math.max(.6, q - .06); }
      URL.revokeObjectURL(u); if (!RESIM.test(veri)) return fn('“' + f.name + '” açılamadı.'); fn(null, { ad:f.name.replace(/\.[^.]+$/, '').slice(0, 80) + '.jpg', tip:'image/jpeg', veri:veri }); };
    i.src = u;
  }
  /* görsel eki alanı: kur(kap) → { al(), bosalt() }; kap'ın içini çizer */
  var EKNO = 0;
  function ekAlani(K){
    var L = [], bekleyen = 0, no = 'gbEk' + (++EKNO); K.classList.add('gb-ek');
    K.innerHTML = '<div class="gb-ek-liste" hidden></div><label class="btn btn-ghost btn-sm gb-ek-sec" for="' + no + '"><i class="fa-solid fa-image" aria-hidden="true"></i>Görsel Ekle<input id="' + no + '" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><span class="fhint">En çok 3 görsel · JPG, PNG ya da WEBP</span><div class="ferr" role="alert"><i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span></div>';
    var l = K.querySelector('.gb-ek-liste'), s = K.querySelector('input'), h = K.querySelector('.ferr');
    function yazHata(m){ h.style.display = m ? 'flex' : ''; h.querySelector('span').textContent = m || ''; }
    function ciz(){ l.hidden = !L.length; l.innerHTML = L.map(function(e, i){ return '<div class="gb-ek-kutu"><img src="' + e.veri + '" alt="' + esc(e.ad) + '"><button type="button" data-ek-sil="' + i + '" aria-label="Eki çıkar: ' + esc(e.ad) + '"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>'; }).join(''); K.querySelector('.gb-ek-sec').hidden = L.length >= EN_COK; }
    s.addEventListener('change', function(){ var F = Array.prototype.slice.call(s.files), yer = EN_COK - L.length - bekleyen; s.value = ''; yazHata(F.length > yer ? HATA.ek : ''); F.slice(0, Math.max(0, yer)).forEach(function(f){ bekleyen++; kucult(f, function(m, e){ bekleyen--; if (m) yazHata(m); else L.push(e); ciz(); }); }); });
    l.addEventListener('click', function(e){ var b = e.target.closest('[data-ek-sil]'); if (b) { L.splice(+b.getAttribute('data-ek-sil'), 1); yazHata(''); ciz(); } });
    return { al:function(){ return L.slice(); }, bekliyor:function(){ return bekleyen > 0; }, bosalt:function(){ L = []; yazHata(''); ciz(); } };
  }
  /* markanın yazdığı: ad, gün, düz yazı metin, büyüyen görseller */
  function gorseller(m){ return m.ek ? '<div class="gb-ekler">' + m.ek.map(function(e){ return '<button type="button" data-gb-buyut aria-label="Büyüt: ' + esc(e.ad) + '"><img src="' + e.veri + '" alt="' + esc(e.ad) + '"></button>'; }).join('') + '</div>' : ''; }
  function metin(k){ return yazilan(k).map(function(m){ return '<div class="gb-metin"><div class="ds-ust"><b>' + esc(m.ad || k.veren.ad) + '</b><time datetime="' + esc(m.zaman) + '">' + tarih(m.zaman) + '</time></div><p class="ds-metin">' + esc(m.metin) + '</p>' + gorseller(m) + '</div>'; }).join(''); }
  document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-gb-buyut]'); if (!b) return; var i = b.querySelector('img'); if (window.kbIsik) window.kbIsik(i.src, i.alt); });

  window.DadaGB = { liste:liste, bul:bul, ekle:ekle, eposta:eposta, yazilan:yazilan, epostalar:epostalar, durum:durum, not:not, okundu:okundu, sayi:sayi, dinle:dinle, TUR:TUR, DURUM:DURUM, tarih:tarih, son:son, slug:slug, esc:esc, rozet:rozet, kucult:kucult, ekAlani:ekAlani, gorseller:gorseller, metin:metin };
})();
