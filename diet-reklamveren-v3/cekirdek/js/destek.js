/* =====================================================================
   DESTEK TALEBİ · üye ve yönetim panellerinde aynı dosya. Destek sohbet değildir: talep açılır, yanıt e-postayla gider.
   Sayfa: <script type="application/json" id="dsKayit">{"panel","marka","varsayilan","kayitlar":{"id":{…}}}</script> ve hemen ardından bu dosya
   (ortak betiklerden ÖNCE: dosya alanı gibi bileşenler hazır işaretle kurulur).
   kayıt: no, konu, kategori, mesaj, ekler [[ad, boyut]], acilis, durum, yanit · yönetimde ayrıca uye, kanal, guncel, epostalar [{tarih, kim, konu, metin, ekler}], notlar [{tarih, kim, metin}]
   Üye:     [data-ds="talep"] · [data-ds="durum"] · liste: section[data-ds-liste]
   Yönetim: [data-ds-yonet] · liste: section[data-ds-yonet-liste]
   Reklam geri bildirimleri de aynı yönetim düzenini kullanır: window.DadaDestek (yonetim, dosyalar, ekDe).
   Açılan talep, gönderilen e-posta ve not tarayıcıda dadaDestekEposta:<panel> altında durur; gerçek sistemde sunucudan gelir.
   ===================================================================== */
(function(){
  'use strict';
  var D = document, $ = function(s, k){ return (k || D).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); };
  function es(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function gun(t){ return String(t || '').split(' ')[0]; }
  function boyut(b){ b = +b; return !b ? '' : b >= 1048576 ? (b / 1048576).toLocaleString('tr', { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function ekDe(t){ return gun(t) + "'" + { 0: 'da', 1: 'de', 2: 'de', 3: 'te', 4: 'te', 5: 'te', 6: 'da', 7: 'de', 8: 'de', 9: 'da' }[gun(t).slice(-1)]; }
  function dosyalar(L, dugme){ return !L || !L.length ? '' : '<div class="ds-ekler">' + L.map(function(x){ return '<div class="ds-ek">' + ik(/\.pdf$/i.test(x[0]) ? 'fa-file-pdf' : 'fa-file-image') + '<b>' + es(x[0]) + '</b>' + (x[1] ? '<small>' + es(x[1]) + '</small>' : '') + '</div>'; }).join('') + '</div>'; }
  function secilen(k){ return $$('.kb-dosya-oge:not(.is-yukleniyor)', k).map(function(o){ return [o.getAttribute('data-ad') || 'dosya', boyut(o.getAttribute('data-boyut'))]; }); }
  /* ---------- yönetimde ortak düzen: üstte talep, altında e-posta yanıtı, gönderilenler, iç not ----------
     o: ad, ikon, etiket · ust, alt (talebin HTML'i) · kim, eposta · ipucu, kapali (cümle) · konu() · epostalar(), notlar()
        gonder({konu, metin, ekler}) ve notEkle(metin): olmadıysa ekrana yazılacak cümleyi döndürür */
  function yonetim(Y, o){
    Y.className = 'ds-yonet';
    Y.innerHTML = '<section class="pnl-card" id="bol-talep" aria-label="' + o.ad + '"><div class="form-sec"><div class="form-sec-tt">' + ik(o.ikon) + o.ad + '</div>' + o.ust + '</div>' + (o.alt || '') + '</section>'
      + '<section class="pnl-card" id="bol-yanit" aria-label="E-posta yanıtı"><div class="form-sec"><div class="form-sec-tt">' + ik('fa-envelope') + 'E-posta Yanıtı</div><div class="form-grid">'
      + '<div class="frow"><span class="flabel">Alıcı</span><p class="ds-alici">' + es(o.kim) + '<small>' + es(o.eposta || 'Kayıtlı e-posta adresi') + '</small></p></div>'
      + '<div class="frow"><label for="dsKonu">Konu <span class="zorunlu">*</span></label><input class="finput" id="dsKonu" type="text" maxlength="200"><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Konu zorunlu.</span></div></div>'
      + '<div class="frow"><label for="dsIleti">İleti <span class="zorunlu">*</span></label><textarea class="ftext" id="dsIleti" rows="7" maxlength="4000" data-duz data-buyuyen></textarea>' + (o.ipucu ? '<span class="fhint">' + o.ipucu + '</span>' : '') + '<div class="ferr">' + ik('fa-circle-exclamation') + '<span>İletiyi yazın.</span></div></div>'
      + '<div class="frow" data-ds-ek><span class="flabel">Ek</span></div></div>'
      + '<div class="ds-son"><button type="button" class="btn btn-acc btn-sm" data-ds-gonder>' + ik('fa-paper-plane') + 'E-postayı Gönder</button><span class="fhint" data-ds-kapali hidden>' + o.kapali + '</span></div></div>'
      + '<div class="form-sec" id="bol-epostalar"><div class="form-sec-tt">' + ik('fa-clock-rotate-left') + 'Gönderilen E-postalar</div><div class="ds-liste" data-ds-epostalar></div></div></section>'
      + '<section class="pnl-card" id="bol-not" aria-label="İç not"><div class="form-sec"><div class="form-sec-tt">' + ik('fa-note-sticky') + 'İç Not</div><div class="ds-liste" data-ds-notlar></div><div class="frow"><label class="sr-only" for="dsNot">İç not</label><textarea class="ftext" id="dsNot" rows="3" maxlength="2000" data-duz data-buyuyen></textarea><span class="fhint">Yalnız ekip görür.</span><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Notu yazın.</span></div></div><div class="ds-son"><button type="button" class="btn btn-ghost btn-sm" data-ds-not>' + ik('fa-plus') + 'Notu Ekle</button></div></div></section>';
    var EK = $('[data-ds-ek]', Y), G = $('[data-ds-gonder]', Y), konu = $('#dsKonu', Y), ileti = $('#dsIleti', Y), not = $('#dsNot', Y);
    function bosalt(){ var x = $('.kb-dosya', EK), n = D.createElement('div'); n.className = 'kb-dosya'; [['data-tur', 'belge'], ['data-coklu', ''], ['data-sinir', '10'], ['data-kabul', '.pdf,.jpg,.jpeg,.png'], ['data-ad', 'Ek']].forEach(function(a){ n.setAttribute(a[0], a[1]); }); if (x) x.remove(); EK.appendChild(n); konu.value = o.konu(); ileti.value = ''; if (x && window.kbKur) window.kbKur(EK); }
    function ciz(){
      var E = o.epostalar();
      $('[data-ds-epostalar]', Y).innerHTML = E.length ? E.map(function(x){ return '<article class="ds-kayit"><header><b>' + es(x.konu || o.konu()) + '</b><time>' + es(x.tarih) + '</time></header><small>Gönderen: ' + es(x.kim) + '</small><p>' + es(x.metin) + '</p>' + dosyalar(x.ekler) + (x.gorseller || '') + '</article>'; }).join('') : '<p class="ds-yok">Henüz e-posta gönderilmedi.</p>';
      $('[data-ds-notlar]', Y).innerHTML = o.notlar().map(function(x){ return '<article class="ds-kayit ds-ic"><header><b>' + es(x.kim) + '</b><time>' + es(x.tarih) + '</time></header><p>' + es(x.metin) + '</p></article>'; }).join('');
    }
    function kapali(v){ G.disabled = v; $('[data-ds-kapali]', Y).hidden = !v; return v; }
    function hata(el){ var r = el.closest('.frow'), b = !el.value.trim(); r.classList.toggle('has-error', b); if (b) el.focus(); return b; }
    Y.addEventListener('input', function(e){ var r = e.target.closest('.frow.has-error'); if (r) r.classList.remove('has-error'); });
    Y.addEventListener('click', function(e){
      var t = e.target.closest('[data-ds-gonder],[data-ds-not]'), h; if (!t) return;
      if (t === G) {
        var b = hata(ileti), c = hata(konu); if (b || c) return;
        if ($('.kb-dosya-oge.is-yukleniyor', EK)) { window.kbBildir('Ek yükleniyor; bitince gönderin', null, 'uyari'); return; }
        h = o.gonder({ konu: konu.value.trim(), metin: ileti.value.trim(), ekler: secilen(EK) }); if (h) { window.kbBildir(h, null, 'uyari'); return; }
        bosalt(); ciz(); window.kbBildir('E-posta gönderildi; ' + o.etiket + ' yanıtlandı'); $('#bol-epostalar', Y).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return;
      }
      if (hata(not)) return; h = o.notEkle(not.value.trim()); if (h) { window.kbBildir(h, null, 'uyari'); return; } not.value = ''; ciz(); window.kbBildir('İç not eklendi');
    });
    bosalt(); ciz(); return { ciz: ciz, kapali: kapali };
  }
  window.DadaDestek = { yonetim: yonetim, dosyalar: dosyalar, ekDe: ekDe };

  /* ---------- destek sayfaları ---------- */
  var J = $('#dsKayit'), V = {}; if (!J) return; try { V = JSON.parse(J.textContent); } catch (x) { return; }
  var Q = new URLSearchParams(location.search), YENI = Q.get('yeni') === '1', ANAHTAR = 'dadaDestekEposta:' + V.panel;
  function oku(){ var d = {}; try { d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}') || {}; } catch (x) {} if (!Array.isArray(d.yeni)) d.yeni = []; if (!d.kayit || typeof d.kayit !== 'object') d.kayit = {}; return d; }
  function yaz(d){ try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (x) {} }
  function simdi(){ var g = {}; new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + ' ' + ('0' + (+g.hour % 24)).slice(-2) + (V.ikinokta ? ':' : '.') + g.minute; }
  var HAL = { acik: ['info', 'Açık'], yanitlandi: ['ok', 'Yanıtlandı'], cozuldu: ['ok', 'Çözüldü'], kapatildi: ['off', 'Kapatıldı'] };
  var d0 = oku(), KL = V.kayitlar || {};

  /* ---------- üye paneli: talep ayrıntısı ---------- */
  function uyeKayit(id){ var d = oku(), k = d.yeni.filter(function(x){ return x.id === id; })[0] || KL[id]; if (!k) return null; k = Object.assign({}, k); if ((d.kayit[id] || {}).durum) k.durum = d.kayit[id].durum; return k; }
  var T = $('[data-ds="talep"]'), S = $('[data-ds="durum"]'), ID = Q.get('id'); if (T && !YENI && !uyeKayit(ID)) ID = V.varsayilan;
  function uyeCiz(){
    var k = uyeKayit(ID), h = HAL[k.durum]; if (!k) return;
    $$('.ph-sub').slice(0, 1).forEach(function(x){ x.textContent = k.konu + ' · ' + k.no; });
    T.innerHTML = '<div class="pc-head"><h2 class="pc-title">' + ik('fa-life-ring') + 'Talebiniz</h2></div>'
      + '<div class="form-sec"><dl class="kb-degerler ds-bilgi"><div><dt>Konu</dt><dd>' + es(k.konu) + '</dd></div><div><dt>Kategori</dt><dd>' + es(k.kategori) + '</dd></div><div><dt>Açılış tarihi</dt><dd>' + es(k.acilis) + '</dd></div></dl></div>'
      + '<div class="form-sec"><div class="form-sec-tt">' + ik('fa-align-left') + 'Mesajınız</div><p class="ds-metin">' + es(k.mesaj) + '</p>' + dosyalar(k.ekler) + '</div>';
    S.innerHTML = '<div class="ds-hal"><span class="pstat ' + h[0] + '">' + h[1] + '</span><small>' + es(k.no) + '</small></div>'
      + '<p class="ds-bilgi-not">' + ik(k.yanit ? 'fa-envelope-circle-check' : 'fa-envelope') + '<span>' + (k.yanit ? 'Yanıt ' + ekDe(k.yanit) + ' e-postanıza gönderildi.' : k.durum === 'kapatildi' ? 'Talep yanıt gönderilmeden kapatıldı.' : 'Yanıtımız kayıtlı e-posta adresinize gönderilir.') + '</span></p>'
      + (k.durum === 'acik' || k.durum === 'yanitlandi' ? '<button type="button" class="btn btn-ghost btn-sm" data-ds-kapat>' + ik('fa-lock') + 'Talebi Kapat</button>' : '<a class="btn btn-ghost btn-sm" href="talep.html?yeni=1">' + ik('fa-plus') + 'Yeni Talep</a>');
  }
  if (T && !YENI) {
    uyeCiz();
    D.addEventListener('click', function(e){
      if (!(e.target.closest && e.target.closest('[data-ds-kapat]'))) return;
      window.kbOnay({ baslik: 'Talep kapatılsın mı?', metin: 'Kapanan talebe yanıt gönderilmez. Gerekirse yeni talep açabilirsiniz.', evet: 'Talebi Kapat', ikon: 'fa-lock', evetIs: function(){ var d = oku(); (d.kayit[ID] = d.kayit[ID] || {}).durum = 'kapatildi'; yaz(d); uyeCiz(); window.kbBildir('Talep kapatıldı'); } });
    });
  }
  /* yeni talep: gönderilince kaydı açılır */
  if (T && YENI) D.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'), F = b && D.getElementById(b.closest('.kb-kaydet').getAttribute('data-form-icin')); if (!F || b.disabled || F.querySelector('.frow.has-error') || (window.kbEksikler && window.kbEksikler(F).length)) return;
    var m = $('textarea', F), z = $('.ke-alan', F), ks = $('.kb-secim', F), d = oku(), hepsi = Object.keys(KL).map(function(x){ return KL[x].no; }).concat(d.yeni.map(function(x){ return x.no; }));
    var on = hepsi[0].split('-')[0], no = on + '-' + (Math.max.apply(null, hepsi.map(function(x){ return +x.split('-')[1]; })) + 1);
    var k = { id: no.toLowerCase(), no: no, konu: $('[data-kayit-adi]', F).value.trim(), kategori: $('.ks-deger', ks).textContent, kat: ks.getAttribute('data-deger'), mesaj: (m && !z ? m.value : z.innerText).trim(), ekler: secilen(F), acilis: simdi(), durum: 'acik', yanit: '' };
    b.disabled = true; d.yeni.unshift(k); yaz(d); setTimeout(function(){ window.kbGecisOnayli = true; location.href = 'talep.html?id=' + encodeURIComponent(k.id); }, 1800);
  });

  /* ---------- üye paneli: liste ---------- */
  var L = $('[data-ds-liste]');
  if (L) (function(){
    var B = $('[data-satirlar]', L), kalip = $('tr[data-satir]', B), kat = L.getAttribute('data-ds-liste');
    function hal(r, k){ var h = HAL[k], p = $('.pstat', r); r.setAttribute('data-durum', k); p.className = 'pstat ' + h[0]; p.textContent = h[1]; }
    d0.yeni.slice().reverse().forEach(function(k){
      var r = kalip.cloneNode(true), u = 'talep.html?id=' + encodeURIComponent(k.id), y = $('.kb-tarih', r);
      r.setAttribute('data-satir', k.id); r.setAttribute('data-baslik', k.konu); r.setAttribute('data-href', u); r.setAttribute('data-' + kat, k.kat); r.setAttribute('data-ara', [k.konu, k.no, k.kategori, HAL[k.durum][1], k.acilis].join(' '));
      var a = $('.rcp-name', r); a.textContent = k.konu; a.title = k.konu; var nx = $('.rcp-by, .kb-alt-not', r); nx.textContent = nx.textContent.replace(/[A-Z]+-\d+/, k.no); $('.kb-kisa', r).textContent = k.kategori; y.textContent = '—';
      $$('a[href]', r).forEach(function(x){ x.setAttribute('href', u); }); $$('.kb-onay-kutu', r).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + k.konu); });
      hal(r, k.durum); B.insertBefore(r, B.firstChild);
    });
    $$('tr[data-satir]', B).forEach(function(r){ var x = d0.kayit[r.getAttribute('data-satir')]; if (x && x.durum) hal(r, x.durum); });
    $$('[data-kpi-suz*="|durum|"]').forEach(function(x){ var n = $('.kpi-num', x); if (n) n.textContent = $$('tr[data-satir][data-durum="' + x.getAttribute('data-kpi-suz').split('|')[2] + '"]', B).length; });
  })();

  /* ---------- yönetim: talep, e-posta yanıtı, iç not ---------- */
  var Y = $('[data-ds-yonet]');
  if (Y) (function(){
    var id = KL[Q.get('id')] ? Q.get('id') : V.varsayilan, k = KL[id], ek = d0.kayit[id] || {};
    function epostalar(){ return (ek.epostalar || []).concat(k.epostalar || []); } function notlar(){ return (ek.notlar || []).concat(k.notlar || []); }
    function kayitci(){ var d = oku(); d.kayit[id] = ek; yaz(d); }
    function kisi(){ var x = D.getElementById('pmName'); return x && x.textContent.trim() || 'Destek ekibi'; }
    function dakika(t){ var m = /(\d{2})\.(\d{2})\.(\d{4})(?: (\d{2})[.:](\d{2}))?/.exec(t || ''); return m ? Date.UTC(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)) / 60000 : 0; }
    if (id !== V.varsayilan) $$('[data-alan-id="etiketler"]').forEach(function(x){ x.setAttribute('data-deger', ''); }); /* örnek kaydın etiketi ve gecikmesi öbür kayıtta görünmez */
    var P = yonetim(Y, { ad: 'Talep', ikon: 'fa-life-ring', etiket: 'talep', kim: k.uye, eposta: k.eposta, ipucu: 'Sağlık sorusunda uzmana yönlendirin.', kapali: 'Kapatılan talebe e-posta gönderilmez; önce durumunu değiştirin.',
      ust: '<div class="ds-ust"><b>' + es(k.uye) + '</b><time>' + es(k.acilis) + '</time></div><p class="ds-metin">' + es(k.mesaj) + '</p>' + dosyalar(k.ekler),
      konu: function(){ return 'Yanıt: ' + k.konu + ' · ' + k.no; }, epostalar: epostalar, notlar: notlar,
      gonder: function(x){ ek.epostalar = [{ tarih: simdi(), kim: kisi(), konu: x.konu, metin: x.metin, ekler: x.ekler }].concat(ek.epostalar || []); halKaydet('Yanıtlandı'); },
      notEkle: function(m){ ek.notlar = [{ tarih: simdi(), kim: kisi(), metin: m }].concat(ek.notlar || []); kayitci(); } });
    function ciz(){
      var E = epostalar(); P.ciz();
      $$('[data-ds-gecikme]').forEach(function(x){ x.hidden = id !== V.varsayilan || (ek.durum || k.durum) !== 'Açık'; });
      var ilk = E[E.length - 1], dk = ilk ? dakika(ilk.tarih) - dakika(k.acilis) : 0, son = ek.guncel || k.guncel;
      var B = { 'Talep numarası': k.no, 'Konu': k.kategori, 'Kanal': k.kanal, 'Geldiği yer': k.kanal, 'Açıldı': k.acilis, 'Son işlem': son, 'Son güncelleme': son, 'E-posta': k.eposta || 'Kayıtlı e-posta adresi', 'Ekler': k.ekler && k.ekler.length ? k.ekler.length + ' dosya' : '—', 'Son yanıtlayan': E.length ? E[0].kim : '—', 'İlk yanıt süresi': (ilk ? (dk >= 2880 ? Math.floor(dk / 1440) + ' gün' : Math.floor(dk / 60) + ' sa ' + dk % 60 + ' dk') : 'Henüz yanıtlanmadı') + (V.hedef ? ' · hedef ' + V.hedef : '') };
      $$('main dt').forEach(function(t){ var a = t.textContent.trim(), dd = t.parentNode.querySelector('dd'); if (dd && a in B) dd.textContent = B[a]; else if (dd && (a === 'Üye' || a === 'Ad Soyad')) ($('a', dd) || dd).textContent = k.uye; });
    }
    /* durum seçimi */
    function secim(){ return $('[data-alan-id="talep-durumu"], [data-alan-id="durum"]'); }
    function durumYaz(ad){ var s = secim(); $$('[role=listbox] button', s).forEach(function(b){ var v = b.getAttribute('data-ad') === ad; b.classList.toggle('is-sec', v); if (v) { s.setAttribute('data-deger', b.getAttribute('data-deger')); $('.ks-deger', s).textContent = ad; } }); kapaliMi(); }
    function kapaliMi(){ var v = $('.ks-deger', secim()).textContent.trim() === 'Kapatıldı'; return P.kapali(v); }
    function halKaydet(ad){ ek.durum = ad; ek.guncel = simdi(); kayitci(); durumYaz(ad); ciz(); }
    ciz(); durumYaz(ek.durum || k.durum);
    function bas(){ var h = $('h1'); if (h && h.textContent.trim() !== 'Destek Talebi') h.textContent = k.konu; $$('.ph-sub').slice(0, 1).forEach(function(x){ x.textContent = (h && h.textContent.trim() === 'Destek Talebi' ? k.konu + ' · ' : '') + k.no + ' · ' + k.uye; }); durumYaz(ek.durum || k.durum); ciz(); }
    D.addEventListener('DOMContentLoaded', bas);
    D.addEventListener('kb-secim', function(e){ if (e.target === secim()) setTimeout(kapaliMi, 0); });
    D.addEventListener('click', function(e){
      if (!(e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'))) return;
      halKaydet($('.ks-deger', secim()).textContent.trim());
    });
    D.addEventListener('kb-onaylandi', function(e){ var b = e.detail && e.detail.dugme; if (b && b.hasAttribute('data-ds-cozuldu')) halKaydet('Çözüldü'); else if (b && b.hasAttribute('data-ds-durum-kaydet')) halKaydet($('.ks-deger', secim()).textContent.trim()); });
  })();

  /* ---------- yönetim: liste, ayrıntıda değişen durumu gösterir ---------- */
  var YL = $('[data-ds-yonet-liste]');
  if (YL) (function(){
    var SINIF = { 'Yeni': 'info', 'Açık': 'info', 'Yanıtlandı': 'ok', 'Çözüldü': 'ok', 'Kapatıldı': 'off' };
    $$('tr[data-satir]', YL).forEach(function(r){
      var x = d0.kayit[r.getAttribute('data-satir')]; if (!x || !x.durum) return;
      var S2 = $$('.chip[data-sekme]', YL).filter(function(c){ return c.firstChild && c.firstChild.nodeValue && c.firstChild.nodeValue.trim() === x.durum; })[0], p = $$('.pstat', r).filter(function(z){ return z.hasAttribute('data-ds-hal'); })[0]; if (!p) return;
      if (S2) { var eski = r.getAttribute('data-durum'), yeni = S2.getAttribute('data-sekme'); r.setAttribute('data-durum', yeni);
        if (eski !== yeni) $$('.kpi-card[data-kpi-suz*="|durum|"], .kpi-card[data-kpi-cip]').forEach(function(c){ var v = (c.getAttribute('data-kpi-suz') || c.getAttribute('data-kpi-cip')).split('|').pop(), n = $('.kpi-num', c), f = v === yeni ? 1 : v === eski ? -1 : 0; if (f && /^\d+$/.test(n.textContent.trim())) n.textContent = +n.textContent + f; }); }
      p.textContent = x.durum; p.className = 'pstat ' + (SINIF[x.durum] || 'wait');
      var a = $$('[data-suz="ayrinti"] button', YL).filter(function(c){ return c.getAttribute('data-ad') === x.durum; })[0]; if (a) r.setAttribute('data-ayrinti', a.getAttribute('data-deger'));
      var t = $('[data-ds-guncel]', r); if (t && x.guncel) t.textContent = V.ikinokta ? x.guncel : gun(x.guncel);
    });
  })();
})();
