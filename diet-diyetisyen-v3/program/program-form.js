/* Plan şablonu formu (madde 82, 84, 85) · kayit-sec.js'ten hemen sonra, çekirdek betiklerinden ÖNCE yüklenir.
   Kayıt: localStorage dadaProgram:diet · biçim program-sozlesme.md. Kapak ayrı kayıttadır (kapak.js, dadaKapak:diet).
   Yazılım aşamasında ikisi de sunucudaki plan kaydından gelir; akış ve alan adları aynı kalır. */
(function(){
  'use strict';
  var F = document.getElementById('sablonForm'), ANAHTAR = 'dadaProgram:diet'; if (!F) return;
  var Q = new URLSearchParams(location.search), YENI = Q.get('yeni') === '1', KOPYA = YENI ? '' : Q.get('kopya') || '', KIMLIK = YENI ? '' : KOPYA || Q.get('id') || 'dengeli-baslangic-plani';
  var PER = (((window.PANEL || {}).personalar) || {}).super || {}, SAHIP = { id: adres(PER.ad), ad: PER.ad || '' }, C = document.querySelector('.kb-kaydet[data-form-icin="sablonForm"]'), KART = document.querySelector('[data-pf-yayin]');
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t); }
  function depo(){ try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function al(id){ var d = depo(); return id && Object.prototype.hasOwnProperty.call(d, id) && d[id] && typeof d[id] === 'object' ? d[id] : null; }
  function koy(id, r){ var d = depo(); d[id] = r; try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function adres(s){ return tz(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100); }
  function alanlar(){ return $$('[data-alan-id]', F).filter(function(e){ return !e.closest('[data-pf-liste],[data-ft-gorsel],[data-kapak-aciklama],[data-plan-ekle]'); }); }
  function alan(ad){ return $('[data-alan-id="' + ad + '"], [data-alan-id="' + ad + '[]"]', F); }
  function bAd(x){ return tz(x) ? 'Yeni program: ' + tz(x) : ''; }
  function anahtar(e){ return e.getAttribute('data-alan-id').replace(/\[\]$/, ''); }

  /* biçimli metin: yalnız düz yazı etiketleri kalır, öznitelik taşınmaz */
  function temiz(h){
    var d = new DOMParser().parseFromString('<body>' + String(h || '') + '</body>', 'text/html'), izin = /^(P|BR|STRONG|B|EM|I|U|UL|OL|LI|H2|H3|BLOCKQUOTE)$/;
    $$('script,style,iframe,object,svg,math,template', d).forEach(function(x){ x.remove(); });
    $$('*', d.body).reverse().forEach(function(x){ Array.prototype.slice.call(x.attributes).forEach(function(a){ x.removeAttribute(a.name); }); if (!izin.test(x.tagName)) { while (x.firstChild) x.parentNode.insertBefore(x.firstChild, x); x.remove(); } });
    return d.body.innerHTML;
  }
  function bosMu(h){ var d = new DOMParser().parseFromString('<body>' + String(h || '').replace(/<\/(p|li|h2|h3|blockquote)>|<br\s*\/?>/gi, '$&\n') + '</body>', 'text/html'); return !tz(d.body.textContent); }

  /* ---------- 1 · kaydı forma yaz (bileşenler kurulmadan) ---------- */
  function secimYaz(s, v){
    var b = $$('.kb-secim-liste button', s).filter(function(x){ return x.getAttribute('data-deger') === v; })[0]; if (!b && v) return;
    s.setAttribute('data-deger', v); s.classList.toggle('is-dolu', !!v); $('.ks-deger', s).textContent = b ? b.getAttribute('data-ad') : s.getAttribute('data-bos') || 'Seçin';
    $$('.kb-secim-liste button', s).forEach(function(x){ x.classList.toggle('is-sec', x === b); });
  }
  function doldur(a){
    alanlar().forEach(function(e){
      var ad = anahtar(e); if (!Object.prototype.hasOwnProperty.call(a, ad)) return; var v = a[ad];
      if (e.matches('input[type="checkbox"]')) { e.checked = !!v; e.toggleAttribute('checked', !!v); }
      else if (e.getAttribute('role') === 'radiogroup') $$('input', e).forEach(function(r){ r.checked = r.value === v; r.toggleAttribute('checked', r.checked); });
      else if (e.classList.contains('kb-tarih-sec')) e.setAttribute('data-deger', v || '');
      else if (e.classList.contains('kb-secim')) secimYaz(e, String(v == null ? '' : v));
      else if (e.hasAttribute('data-bagla')) e.setAttribute('data-deger', (Array.isArray(v) ? v : [v]).map(String).filter(Boolean).join('|'));
      else if (e.classList.contains('kb-editor')) $('.ke-alan', e).innerHTML = temiz(v);
      else if (e.matches('input,textarea')) { e.value = v == null ? '' : v; e.defaultValue = e.value; }
    });
    $$('[data-pf-liste]', F).forEach(function(K){
      var l = a[K.getAttribute('data-pf-liste')], t = $('template[data-blok-sablon]', K), L = $('.kbl-liste', K); if (!Array.isArray(l) || !t) return;
      l.slice(0, 30).forEach(function(x, i){
        var B = t.content.firstElementChild.cloneNode(true); $$('[id]', B).forEach(function(e){ var y = e.id + '-k' + i, lb = $('label[for="' + e.id + '"]', B); e.id = y; if (lb) lb.setAttribute('for', y); });
        $$('[data-pf-oge]', B).forEach(function(e){ var v = typeof x === 'object' && x ? x[e.getAttribute('data-pf-oge')] : x; e.value = v == null ? '' : v; e.setAttribute('value', e.value); });
        if ($('.kbl-govde', B)) B.classList.add('is-kapali'); L.appendChild(B);
      });
    });
  }
  var KAYIT = al(KIMLIK), OZEL = $('[data-pf-ozel]');
  /* ?id=<aslı>&kopya=<yeni>: hiç kaydedilmemiş hazır planın kopyası; form aslıyla dolar, kaydedince kendi kaydı olur */
  if (KOPYA && !KAYIT) {
    var kAd = alan('ad'), kSl = alan('slug');
    if (kAd) { kAd.value = kAd.value + ' (kopya)'; kAd.defaultValue = kAd.value; $('.pnl-page-head .ph-sub').textContent = kAd.value; }
    if (kSl) { kSl.value = ''; kSl.defaultValue = ''; }
    $$('[data-pf-atama] dd').forEach(function(d, i){ d.textContent = i ? '—' : 'Henüz atanmadı'; });
  }
  if (KAYIT && KAYIT.alan) {
    [['bildirim-baslik', 'push-baslik'], ['bildirim-metin', 'push-metin']].forEach(function(x){ if (x[0] in KAYIT.alan) { if (!(x[1] in KAYIT.alan)) KAYIT.alan[x[1]] = KAYIT.alan[x[0]]; delete KAYIT.alan[x[0]]; } }); /* ilk sürümün alan adları */
    doldur(KAYIT.alan); if (OZEL) { OZEL.checked = !!KAYIT.ozel; OZEL.toggleAttribute('checked', !!KAYIT.ozel); }
    document.querySelector('main').setAttribute('data-kayit-varsayilan', KIMLIK); if (KAYIT.alan.ad) $('.pnl-page-head .ph-sub').textContent = KAYIT.alan.ad;
  }
  if (!KAYIT && OZEL && hazirYayinda()) { OZEL.checked = false; OZEL.removeAttribute('checked'); }
  /* kayıt listede yoksa (yeni eklenmiş plan) atama bilgisi sıfırdan başlar */
  if (KAYIT && KAYIT.yeni) $$('[data-pf-atama] dd').forEach(function(d, i){ d.textContent = i ? '—' : 'Henüz atanmadı'; });

  if (YENI) $$('[data-bagla]', F).forEach(function(x){ x.setAttribute('data-deger', ''); }); /* örnek planın seçimleri yeni plana geçmez */

  /* ---------- 2 · süre: hafta × haftada gün ---------- */
  var L = $('[data-satir-form="sfKalem"]'), AK = $('[data-plan-akordeon]');
  function tam(ad, en, cok, y){ var v = parseInt((alan(ad) || {}).value, 10); return v >= en ? Math.min(v, cok) : y; }
  function sure(){ var h = tam('hafta', 1, 52, 1), g = tam('gun', 1, 7, 7); return { h: h, g: g, n: h * g }; }
  function sureYaz(){ var s = sure(), t = $('[data-pf-toplam-gun]'); L.setAttribute('data-gun-sayisi', s.n); AK.setAttribute('data-hafta-gun', s.g); if (t) t.value = s.n + ' gün'; return s; }
  sureYaz();

  /* ---------- 3 · kayıt ---------- */
  function topla(){
    var a = {};
    alanlar().forEach(function(e){
      var ad = anahtar(e);
      if (e.matches('input[type="checkbox"]')) a[ad] = e.checked;
      else if (e.getAttribute('role') === 'radiogroup') a[ad] = ($('input:checked', e) || {}).value || '';
      else if (e.matches('.kb-secim,.kb-tarih-sec')) a[ad] = e.dataset.deger || '';
      else if (e.hasAttribute('data-bagla')) a[ad] = e.kbDeger ? e.kbDeger() : [];
      else if (e.classList.contains('kb-editor')) { var k = $('.ke-alan', e), h = k._kbEditor ? k._kbEditor.getHTML() : k.innerHTML; a[ad] = bosMu(h) ? '' : temiz(h); }
      else if (e.type === 'number') a[ad] = e.value.trim() === '' ? null : +e.value;
      else if (e.matches('input,textarea')) a[ad] = e.value.trim();
    });
    $$('[data-pf-liste]', F).forEach(function(K){
      a[K.getAttribute('data-pf-liste')] = $$('.kbl-liste > .kb-blok', K).map(function(B){ var y = {}, dolu = false; $$('[data-pf-oge]', B).forEach(function(e){ var v = e.value.trim(); y[e.getAttribute('data-pf-oge')] = v; if (v) dolu = true; }); return dolu ? ('metin' in y ? y.metin : y) : null; }).filter(Boolean);
    });
    if (window.kbPlanKurucu) a.gunde_ogun = window.kbPlanKurucu.acikOgunler().length;
    return a;
  }
  /* listede Yayında duran hazır plan sitede de yayındadır; değişince sitede o hâli kalır, yenisi onaya gider */
  function hazirYayinda(){ return !YENI && !KOPYA && !(KAYIT && KAYIT.yeni) && $('[data-pf-nokta]').getAttribute('data-state') === 'yayinda'; }
  function sitedeVar(){ return KAYIT ? !KAYIT.ozel && KAYIT.durum !== 'yayindan-kaldirildi' && (!!KAYIT.onayli || KAYIT.durum === 'yayinda') : hazirYayinda(); }
  /* kaydı olmayan hazır planın sitedeki hâli: ilk değişiklikte onayli olarak yazılır, yönetim eski ve yeniyi yan yana görür */
  var ILK = null;
  window.addEventListener('load', function(){ setTimeout(function(){ if (!KAYIT && hazirYayinda() && window.kbPlanSatir && !C.classList.contains('is-kirli')) ILK = JSON.parse(JSON.stringify({ alan: topla(), gunler: window.kbPlanSatir.cikar(), zaman: '' })); }, 0); });
  /* yayındaki planda hiçbir şey değişmediyse Güncelle planı onaya göndermez */
  var SON = null;
  function anlik(){ return JSON.stringify([topla(), window.kbPlanSatir ? [window.kbPlanSatir.cikar(), window.kbPlanSatir.duzen()] : 0, ozelMi()]); }
  window.addEventListener('load', function(){ setTimeout(function(){ if (!C.classList.contains('is-kirli')) SON = anlik(); }, 0); });
  function degismedi(){ return SON !== null && !ozelMi() && !(KAYIT && KAYIT.ozel) && temelDurum() === 'yayinda' && SON === anlik() && !(window.dadaKapak && window.dadaKapak.degisti()); }
  function temelDurum(){ return KAYIT ? KAYIT.durum : hazirYayinda() ? 'yayinda' : 'taslak'; }
  function ozelMi(){ return !!(OZEL && OZEL.checked); }
  function yeniKimlik(ad){ var k = adres(ad) || 'plan', i = 2, y = k, d = depo(), v = {}; try { v = JSON.parse(($('[data-kayitlar]') || {}).textContent || '{}'); } catch (e) {} while (Object.prototype.hasOwnProperty.call(d, y) || Object.prototype.hasOwnProperty.call(v, y) || y === 'dengeli-baslangic-plani') y = k + '-' + i++; return y; }
  var gonder = false;
  /* kaydedince planın geçeceği durum */
  function hedefDurum(taslak){
    var eski = temelDurum();
    if (ozelMi()) return taslak ? 'taslak' : 'yayinda';
    if (gonder) return 'onay-bekliyor';
    if (degismedi()) return eski;
    if (taslak) return 'taslak';
    if (KAYIT && !KAYIT.ozel && (eski === 'onay-bekliyor' || eski === 'duzeltme-istendi' || eski === 'yayindan-kaldirildi')) return eski;
    return sitedeVar() ? 'onay-bekliyor' : 'taslak';
  }
  function yaz(taslak){
    var a = topla(), E = KAYIT || {}, id = KIMLIK || yeniKimlik(a.ad), ozel = ozelMi(), eski = temelDurum(), onayli = E.onayli || null, d;
    if (!ozel && !E.ozel && E.durum === 'yayinda' && !onayli) onayli = { alan: E.alan, gunler: E.gunler, zaman: (E.karar && E.karar.zaman) || E.gonderim || '' };
    if (ozel) onayli = null; else if (!KAYIT && ILK && hazirYayinda()) onayli = ILK;
    d = hedefDurum(taslak);
    var r = Object.assign({}, E, { durum: d, ozel: ozel, sahip: SAHIP, alan: Object.assign({}, E.alan, a), ogun_duzeni: window.kbPlanSatir ? window.kbPlanSatir.duzen() : E.ogun_duzeni, onayli: onayli, gunler: window.kbPlanSatir ? window.kbPlanSatir.cikar() : E.gunler || [], gonderim: d === 'onay-bekliyor' ? (gonder || eski !== d ? new Date().toISOString() : E.gonderim) : E.gonderim || '', karar: gonder ? null : E.karar || null, guncelleme: new Date().toISOString() }); if (YENI || KOPYA || E.yeni) r.yeni = true;
    if (window.dadaKapak) window.dadaKapak.onayaKoy(r, id, eski, sitedeVar()); /* sitedeki eski kapak onaya kadar kayıtta bekler */
    if (!koy(id, r)) { bildir('Plan kaydedilemedi: tarayıcının kayıt alanı dolu ya da kapalı. Yazdıkların formda duruyor.', 'hata'); F.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); return false; }
    KAYIT = r; if (!KIMLIK) { KIMLIK = id; history.replaceState(null, '', 'sablon.html?id=' + encodeURIComponent(id)); $('.pnl-page-head h1').textContent = 'Plan Şablonunu Düzenle'; $$('[data-yeni-gizle]').forEach(function(x){ x.hidden = false; }); $$('[data-pf-atama] dd').forEach(function(x, i){ x.textContent = i ? '—' : 'Henüz atanmadı'; }); }
    $('.pnl-page-head .ph-sub').textContent = a.ad || 'Adsız plan'; $$('[data-pf-ata]').forEach(function(x){ x.href = 'atama.html?yeni=1&sablon=' + encodeURIComponent(KIMLIK); });
    if (window.dadaKapak) window.dadaKapak.kaydet(id); /* önce plan, sonra kapak */
    SON = anlik(); kartCiz(); return true;
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-kaydet]'); if (!b || !C.contains(b)) return;
    if (C.classList.contains('is-kirli') || $('.frow.has-error', F)) { gonder = false; return; }
    if (!gonder && degismedi()) return;
    yaz(b.dataset.kaydetTur === 'taslak'); gonder = false;
  });

  /* ---------- 4 · Yayın kartı ---------- */
  var DURUM = { taslak: ['Yayında değil', 'wait'], 'onay-bekliyor': ['Onay bekliyor', 'wait'], 'duzeltme-istendi': ['Düzeltme istendi', 'bad'], yayinda: ['Yayında', 'ok'], 'yayindan-kaldirildi': ['Yayından kaldırıldı', 'bad'] };
  function siteDurum(){ if (ozelMi()) return 'ozel'; if (!KAYIT) return temelDurum(); return KAYIT.ozel ? 'taslak' : KAYIT.durum; }
  function kartCiz(){
    var d = siteDurum(), x = DURUM[d] || ['Yalnız danışanların görür', 'wait'], E = $('[data-pf-durum]'), g = $('[data-pf-gonder]'), c = $('[data-pf-cek]'), N = $('[data-pf-karar]'), A = $('[data-pf-aciklama]'), k = KAYIT && KAYIT.karar;
    if (d === 'taslak' && sitedeVar()) x = ['Yayında, taslak var', 'wait']; E.textContent = x[0]; E.className = 'pstat ' + x[1];
    var sg = $$('[data-pf-atama] dd')[2], tg = KAYIT && new Date(KAYIT.guncelleme); if (sg && tg && !isNaN(tg)) sg.textContent = tg.toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' });
    g.hidden = d === 'onay-bekliyor' || d === 'yayinda'; g.disabled = d === 'ozel'; c.hidden = d !== 'onay-bekliyor';
    A.textContent = d === 'ozel' ? 'Siteye göndermek için “Yalnız danışanlarıma özel” kapalı olmalı.' : d === 'onay-bekliyor' ? (sitedeVar() ? 'Sitede son onaylı hâli duruyor; değişikliğin Dada Diet onayında.' : 'Dada Diet onaylayınca sitedeki Programlar’da görünür.') : d === 'yayinda' ? 'Değişiklik yaparsan sitede son onaylı hâli kalır, yenisi onaya gider.' : sitedeVar() ? 'Sitede son onaylı hâli duruyor; taslağın henüz onaya gitmedi.' : 'Dada Diet onayından sonra sitedeki Programlar’da görünür.';
    N.hidden = !(k && k.not && (d === 'duzeltme-istendi' || d === 'taslak')); if (!N.hidden) { $('b', N).textContent = k.sonuc === 'ret' ? 'Yayın isteği reddedildi' : 'Düzeltme istendi'; $('span', N).textContent = k.not; }
  }
  function eksikler(){
    var l = [];
    [['ad', 'Plan adı'], ['ozet', 'Spot'], ['hedef', 'Hedef'], ['seviye', 'Zorluk'], ['slug', 'Adres']].forEach(function(x){
      var e = alan(x[0]), a = topla()[x[0]], bos = !a || !a.length, r = e.closest('.frow'); r.classList.toggle('has-error', bos); if (bos) l.push([x[1], r]);
    });
    return l;
  }
  function tamamMi(bas){
    var l = eksikler(), bosGun = window.kbPlanKurucu && !window.kbPlanKurucu.satirlar().length; if (!l.length && !bosGun) return true;
    bildir(bas + l.map(function(x){ return x[0]; }).concat(bosGun ? ['en az bir kalem'] : []).join(', '), 'uyari');
    var r = l.length ? l[0][1] : AK, p = r.closest('.sa-form-panel'), s = p && $('.sa-form-tab[data-panel="' + p.id + '"]', F); if (s) s.click(); r.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false;
  }
  /* Güncelle de planı onaya gönderiyorsa aynı alanlar aranır; Taslak Kaydet ve özel plan serbesttir. Plan adını form zaten denetler. */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-kaydet]'); if (!b || !C.contains(b) || gonder) return;
    if (b.dataset.kaydetTur !== 'taslak' && hedefDurum(false) === 'onay-bekliyor') { if (tz(alan('ad').value) && !tamamMi('Değişiklik onaya gidecek; önce tamamla: ')) { e.preventDefault(); e.stopImmediatePropagation(); } }
    else ['ozet', 'hedef', 'seviye', 'slug'].forEach(function(x){ alan(x).closest('.frow').classList.remove('has-error'); });
  }, true);
  document.addEventListener('click', function(e){
    if (!e.target.closest) return;
    if (e.target.closest('[data-pf-gonder]')) {
      if (!tamamMi('Yayına göndermeden önce tamamla: ')) return;
      window.kbOnay({ ikon: 'fa-paper-plane', baslik: 'Plan yayına gönderilsin mi?', metin: 'Dada Diet inceler; onaylanınca sitedeki Programlar’da görünür.', evet: 'Yayına Gönder', evetIs: function(){
        var b = $('[data-kaydet]:not([data-kaydet-tur])', C), eski = b.dataset.bildir; gonder = true; b.dataset.bildir = 'Plan onaya gönderildi'; b.click(); b.dataset.bildir = eski; } });
    }
    else if (e.target.closest('[data-pf-cek]')) {
      KAYIT.durum = 'taslak'; KAYIT.gonderim = ''; if (koy(KIMLIK, KAYIT)) bildir('Plan onaydan geri çekildi'); else bildir('Geri çekilemedi: tarayıcının kayıt alanı kapalı.', 'hata'); kartCiz();
    }
  });
  F.addEventListener('input', function(e){ var r = e.target.closest('.frow.has-error'); if (r && tz(e.target.value)) r.classList.remove('has-error'); });
  F.addEventListener('kb-secim', function(e){ var r = e.target.closest('.frow.has-error'); if (r) r.classList.remove('has-error'); });

  /* ---------- 5 · bileşenler kurulduktan sonra ---------- */
  function basla(){
    var P = window.kbPlanKurucu, S = window.kbPlanSatir;
    if (YENI) { var h = alan('hafta'), g = alan('gun'); if (h && !h.value) h.value = 1; if (g && !g.value) g.value = 7; }
    sureYaz(); if (KAYIT && KAYIT.gunler && S) S.yukle(KAYIT.gunler, KAYIT.ogun_duzeni); else if (P) { if (!YENI && sure().g === 7) P.yinele(sure().n).forEach(function(r){ r.removeAttribute('data-sf-yeni'); }); P.gunYaz(sure().n); S.ciz(); }
    var onceki = JSON.stringify(sure());
    function ogunYaz(){
      var s = sure(), a = P.acikOgunler().length, d = $('[data-pf-ogun]'), t = $('[data-pf-toplam-ogun]'), u = $('[data-pf-disari]'), say = {}; if (d) d.value = a + ' öğün';
      P.satirlar().forEach(function(r){ if (+r.getAttribute('data-deger-gun') <= s.n) say[r.getAttribute('data-deger-gun') + r.getAttribute('data-deger-ogun')] = 1; }); if (t) t.value = Object.keys(say).length + ' öğün dolu';
      var dis = P.satirlar().filter(function(r){ return +r.getAttribute('data-deger-gun') > s.n; }).length; if (u) { u.hidden = !dis; u.textContent = dis + ' kalem bu sürenin dışında kaldı; kaydedersen plandan çıkar.'; }
    }
    function sureDegisti(){ var s = sureYaz(), y = JSON.stringify(s); if (y !== onceki) { onceki = y; P.gunYaz(s.n); S.ciz(); } ogunYaz(); }
    ['hafta', 'gun'].forEach(function(x){ var e = alan(x); if (e) e.addEventListener('input', function(){ if (e.value) sureDegisti(); }); if (e) e.addEventListener('change', function(){ var s = sure(); if (x === 'hafta' && haftaSor()) return; e.value = x === 'hafta' ? s.h : s.g; sureDegisti(); }); });
    /* hafta sayısı en çok 52; kısalınca dolu hafta silinecekse önce sorulur, vazgeçilirse eski süre kalır (madde 102) */
    var ESKI = YENI ? 0 : sure().h, SOR = false;
    function haftaSor(){ /* true: onay penceresi açıldı */
      var e = alan('hafta'); if (!e.value.trim()) return false; if (parseInt(e.value, 10) > 52) bildir('Plan en çok 52 hafta olabilir', 'uyari');
      var s = sure(), y = s.h, l = P.disari(s.n), eski = ESKI; if (!eski || y >= eski || !l.length) { ESKI = y; return false; }
      function yazSure(h){ e.value = h; ESKI = h; sureDegisti(); }
      yazSure(eski); SOR = true; setTimeout(function(){ SOR = false; }, 400);
      window.kbOnay({ tehlike: true, ikon: 'fa-calendar-xmark', baslik: 'Süre ' + y + ' haftaya insin mi?', metin: y + '. haftadan sonrasına yazılmış ' + l.length + ' kalem silinir.', evet: 'Süreyi Kısalt', evetIs: function(){
        yazSure(y); var g = P.disariSil(sure().n); P.yenile(); window.kbBildir('Süre ' + y + ' haftaya indi, ' + l.length + ' kalem silindi', function(){ yazSure(eski); g(); });
      } });
      return true;
    }
    /* alandan çıkmadan ya da aynı tıklamayla kaydedilirse önce süre sorulur */
    window.addEventListener('click', function(e){ if (!e.target.closest || !e.target.closest('[data-kaydet],[data-pf-gonder]')) return; var h = alan('hafta'); if (SOR || (h.value !== String(ESKI || '') && haftaSor())) { e.preventDefault(); e.stopImmediatePropagation(); } else if (h.value.trim()) { h.value = sure().h; sureDegisti(); } }, true);
    P.L.addEventListener('kb-liste-yenile', function(){ setTimeout(ogunYaz, 0); }); AK.addEventListener('kb-blok', function(){ setTimeout(ogunYaz, 0); }, true); ogunYaz();
    /* adres: boşsa addan önerilir; elle yazılırsa dokunulmaz */
    var sl = alan('slug'), ad = alan('ad'), elle = !!(sl && sl.value); if (sl && ad) {
      var on = function(){ if (!elle) { sl.value = adres(ad.value); sl.dispatchEvent(new Event('input', { bubbles: true })); } }; ad.addEventListener('input', on); sl.addEventListener('input', function(e){ if (e.isTrusted) elle = !!sl.value; }); sl.addEventListener('blur', function(){ sl.value = adres(sl.value); }); on();
    }
    /* bildirim başlığı: elle yazılana kadar plan adını izler */
    var bb = alan('push-baslik'), bElle = !!(KAYIT && KAYIT.alan && KAYIT.alan['push-baslik'] && KAYIT.alan['push-baslik'] !== bAd(KAYIT.alan.ad)); if (bb && ad) {
      var by = function(){ if (!bElle) { bb.value = bAd(ad.value); bb.dispatchEvent(new Event('input', { bubbles: true })); } }; ad.addEventListener('input', by); bb.addEventListener('input', function(e){ if (e.isTrusted) bElle = !!tz(bb.value); }); by();
    }
    if (OZEL) OZEL.addEventListener('change', kartCiz);
    $$('[data-pf-ata]').forEach(function(x){ if (KIMLIK) x.href = 'atama.html?yeni=1&sablon=' + encodeURIComponent(KIMLIK); });
    if (window.dadaKapak) window.dadaKapak.doldur(KIMLIK);
    kartCiz();
    /* onay kararı başka sekmede verilince kart yenilenir; WebKit storage olayını kaçırabildiği için sekmeye dönünce de okunur */
    function kararOku(){ if (!KIMLIK || C.classList.contains('is-kirli')) return; var r = al(KIMLIK); if (r && JSON.stringify(r) !== JSON.stringify(KAYIT)) { KAYIT = r; kartCiz(); } }
    window.addEventListener('storage', function(e){ if (e.key === ANAHTAR) kararOku(); });
    window.addEventListener('focus', kararOku);
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) kararOku(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else setTimeout(basla, 0);
})();
