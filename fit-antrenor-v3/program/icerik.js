/* İçerik düzenleme ve onay (madde 90, 91, 92) · antrenör ve diyetisyen panelinde birebir aynı dosya; birinde değişen öbürüne de kopyalanır.
   Marka yükleyen satırdan gelir: <script src="icerik.js" data-marka="fit|diet"></script> · ornek-kayit.js'ten sonra, kabuk.js'ten ÖNCE yüklenir.
   Kayıt: localStorage dadaIcerik:<marka> = { "<tür>:<kimlik>": { … } } · biçim ve durumlar docs/v3/icerik-onay-sozlesme.md · yalnız bu tarayıcıda durur.
   Form:  <section data-form data-icerik="egzersiz|besin|challenge" data-kayit-id data-sahip="kimlik|Ad Soyad"> · data-kutuphane varsa her kayıt onaya gider.
   Liste: <section data-liste data-icerik-liste="egzersiz"> · satırdaki yerler sayfanın kendi betiğinde: window.icerikSatir(satır, hâl, kayıt). */
(function(){
  'use strict';
  var MARKA = (document.currentScript || document.querySelector('script[data-marka]')).getAttribute('data-marka'), ANAHTAR = 'dadaIcerik:' + MARKA, EKIP = MARKA === 'diet' ? 'Dada Diet' : 'DadaFit';
  var D = document, Q = new URLSearchParams(location.search), GECERLI = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/, SINIR = 200 * 1024;
  var DURUM = { 'onay-bekliyor': ['wait', 'Onay bekliyor'], 'duzeltme-istendi': ['warm', 'Düzeltme istendi'], reddedildi: ['warm', 'Reddedildi'], onaylandi: ['ok', 'Onaylandı'], taslak: ['off', 'Gönderilmedi'], kaldirildi: ['off', 'Siteden kaldırıldı'] };
  function $$(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function nesne(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function hepsi(){ try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return nesne(d) ? d : {}; } catch (e) { return {}; } }
  function oku(tur, id){ var d = hepsi(), a = tur + ':' + id, k = id && Object.prototype.hasOwnProperty.call(d, a) ? d[a] : null; return nesne(k) && nesne(k.alan) ? k : null; }
  function yaz(tur, id, k){ try { var d = hepsi(); if (k) d[tur + ':' + id] = k; else delete d[tur + ':' + id]; localStorage.setItem(ANAHTAR, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function canli(k){ return !k ? null : k.durum === 'onaylandi' ? k : nesne(k.onayli) ? k.onayli : null; }
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t); }
  function tarih(z){ var t = new Date(z); return isNaN(t) ? '' : t.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function slug(s){ var h = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i' }; return tz(s).toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, function(c){ return h[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  window.dadaIcerik = { oku: oku, canli: canli, hepsi: hepsi, marka: MARKA };

  /* ---------- liste: onaylanan hâl satıra yazılır, bekleyen değişiklik satırda söylenir ---------- */
  var L = D.querySelector('[data-icerik-liste]');
  if (L) {
    var TUR = L.getAttribute('data-icerik-liste'), T = L.querySelector('[data-satirlar]');
    var liste = function(){
      var K = hepsi();
      Object.keys(K).reverse().forEach(function(a){ if (a.indexOf(TUR + ':')) return; var id = a.slice(TUR.length + 1), k = oku(TUR, id); if (!k) return;
        var r = $$('tr[data-satir]', T).filter(function(x){ return x.getAttribute('data-satir') === id; })[0]; if (!r && window.icerikYeniSatir) r = window.icerikYeniSatir(T, id, k); if (!r) return;
        /* kütüphanede yalnız onaylanan görünür; uzmanın kendi kaydında son kaydettiği */
        var h = k.kutuphane ? canli(k) : k; if (h) window.icerikSatir(r, h, k);
        $$('.ic-site', r).forEach(function(x){ x.remove(); });
        if (!k.ozel && k.durum !== 'taslak' && DURUM[k.durum] && !(k.kutuphane && k.durum === 'onaylandi')) { var s = D.createElement('span'); s.className = 'kb-alt-not ic-site'; s.textContent = (k.kutuphane ? 'Değişiklik: ' : 'Site: ') + (k.durum === 'onaylandi' ? 'yayında' : DURUM[k.durum][1].toLocaleLowerCase('tr')); (r.querySelector('[data-icerik-durum-yeri]') || r.querySelector('.rcp-id')).appendChild(s); }
      });
    };
    liste(); /* satır betiğinden önce: sekme sayıları ve süzgeç yeni satırı da görür */
    window.addEventListener('storage', function(e){ if (e.key === ANAHTAR || e.key === null) location.reload(); });
    return;
  }

  /* ---------- form ---------- */
  var F = D.querySelector('[data-form][data-icerik]'); if (!F) return;
  var M = D.getElementById('icerik'), TR = F.getAttribute('data-icerik'), KUT = F.hasAttribute('data-kutuphane'), YENI = Q.get('yeni') === '1', ID = YENI ? '' : Q.get('id') || F.getAttribute('data-kayit-id'), KIM = (F.getAttribute('data-sahip') || '|').split('|');
  var BAS = {}; try { BAS = JSON.parse(D.getElementById('dpKayitlar').textContent) || {}; } catch (e) {}
  var SITEDE = (F.getAttribute('data-sitede') || '').split(' '), ozel = M.querySelector('[data-alan-id="yalniz-danisanlarima-ozel"]'), KG = M.querySelector('[data-ft-gorsel][data-alan-id="kapak"]'), ALT = M.querySelector('[data-alan-id="kapak-aciklamasi"]'), SAY = 0;
  function el(s){ return M.querySelector(s); }

  /* alanlar: şablon ve satır içindekiler bloklarıyla okunur; kapak ayrı tutulur */
  function alanlar(){ return $$('[data-alan-id]', M).filter(function(x){ return !x.closest('template,.kb-blok') && !x.matches('[data-ft-gorsel],[data-salt],[data-alan-id="kapak-aciklamasi"],[data-alan-id="yalniz-danisanlarima-ozel"]'); }); }
  function deger(x){
    if (x.matches('input[type=checkbox]')) return x.checked;
    if (x.matches('input,textarea')) return x.value.trim();
    if (x.matches('[role=radiogroup]')) { var r = x.querySelector('input:checked'); return r ? r.value : ''; }
    if (x.matches('.kb-editor')) { var e = x.querySelector('.ke-alan'); return e._kbEditor ? e._kbEditor.isEmpty ? '' : e._kbEditor.getHTML() : tz(e.textContent) ? e.innerHTML : ''; }
    if (x.matches('[data-bagla]')) return x.kbDeger ? x.kbDeger() : (x.getAttribute('data-deger') || '').split('|').filter(Boolean);
    if (x.matches('[data-bloklar]')) return $$(':scope > .kbl-liste > .kb-blok', x).map(function(b){ var o = {}; $$('[data-alan-id]', b).forEach(function(y){ o[y.getAttribute('data-alan-id')] = deger(y); }); return o; }).filter(function(o){ return Object.keys(o).some(function(k){ return k !== 'ikon' && k !== 'olcu' && o[k]; }); });
    return x.getAttribute('data-deger') || '';
  }
  function secimAd(x, v){ var b = $$('button[data-deger]', D.getElementById(x.querySelector('.kb-secim-btn').getAttribute('data-acilir')) || x).filter(function(y){ return y.getAttribute('data-deger') === v; })[0]; return b ? b.getAttribute('data-ad') : ''; }
  /* onaylayanın okuyacağı düz yazı */
  function yazi(x){
    var v = deger(x);
    if (x.matches('input[type=checkbox]')) return v ? 'Açık' : 'Kapalı';
    if (x.matches('.kb-secim')) return v ? secimAd(x, v) || v : '';
    if (x.matches('[role=radiogroup]')) { var r = x.querySelector('input:checked'); return r ? tz((r.parentNode.querySelector('b') || r.parentNode).textContent) : ''; }
    if (x.matches('.kb-editor')) return tz(new DOMParser().parseFromString(String(v).replace(/<\/(p|li|h\d)>/g, ' </$1>'), 'text/html').body.textContent);
    if (x.matches('[data-bagla]')) return v.join(', ');
    if (x.matches('.kb-tarih-sec')) return v ? v.slice(0, 10).split('-').reverse().join('.') + v.slice(10) : '';
    if (x.matches('[data-bloklar]')) return $$(':scope > .kbl-liste > .kb-blok', x).map(function(b, i){ var m = $$('[data-alan-id]', b).filter(function(y){ return !y.matches('.kb-ikon-sec'); }).map(yazi).filter(Boolean).join(' · '); return m ? (i + 1) + '. ' + m : ''; }).filter(Boolean).join(' ');
    var b = x.parentNode.classList.contains('kb-birimli') && v !== '' ? x.parentNode.querySelector('span') : null; return String(v) + (b ? ' ' + tz(b.textContent) : '');
  }
  function etiket(x){ var a = x.getAttribute('data-etiket'), r = x.closest('.frow,.sc-field,.toggle-row'), l = r && r.querySelector('label,.flabel,span'); if (a) return a; l = l ? l.cloneNode(true) : null; if (l) $$('.zorunlu,small', l).forEach(function(s){ s.remove(); }); return tz(l ? l.textContent : x.getAttribute('data-ad')) || x.getAttribute('data-alan-id'); }
  function icerikMi(x){ return KUT || SITEDE.indexOf(x.getAttribute('data-alan-id')) >= 0; } /* danışan listesi gibi sitede görünmeyen alan onaya gitmez */
  function form(){ var r = { alan: {}, yazi: {} }; alanlar().forEach(function(x){ var k = x.getAttribute('data-alan-id'); r.alan[k] = deger(x); if (icerikMi(x) && !x.closest('[id^="tip-"][hidden]')) r.yazi[k] = [etiket(x), yazi(x)]; }); return r; }

  function temizHtml(v){ /* yalnız bilinen biçim etiketleri kalır */
    v = String(v || ''); if (!v) return ''; if (v.indexOf('<') < 0) { var p = D.createElement('p'); p.textContent = v; return p.outerHTML; }
    var d = new DOMParser().parseFromString(v, 'text/html').body;
    (function gez(k){ Array.prototype.slice.call(k.childNodes).forEach(function(n){ if (n.nodeType === 3) return; if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(n.nodeName)) { n.remove(); return; } gez(n); Array.prototype.slice.call(n.attributes).forEach(function(a){ n.removeAttribute(a.name); }); if (!/^(P|BR|STRONG|B|EM|I|U|S|UL|OL|LI)$/.test(n.nodeName)) { while (n.firstChild) k.insertBefore(n.firstChild, n); n.remove(); } }); })(d);
    return d.innerHTML;
  }
  function koy(x, v){
    if (x.matches('input[type=checkbox]')) { x.checked = !!v; x.toggleAttribute('checked', !!v); }
    else if (x.matches('textarea')) { x.value = v == null ? '' : v; x.textContent = x.value; }
    else if (x.matches('input')) { x.value = v == null ? '' : v; x.setAttribute('value', x.value); }
    else if (x.matches('[role=radiogroup]')) $$('input[type=radio]', x).forEach(function(r){ r.checked = r.value === String(v); r.toggleAttribute('checked', r.checked); var a = r.getAttribute('data-ac'); if (a && D.getElementById(a)) D.getElementById(a).hidden = !r.checked; });
    else if (x.matches('.kb-secim')) { var ad = v ? secimAd(x, String(v)) : ''; $$('button[data-deger]', x).forEach(function(b){ b.classList.toggle('is-sec', !!ad && b.getAttribute('data-deger') === String(v)); }); x.setAttribute('data-deger', ad ? v : ''); x.classList.toggle('is-dolu', !!ad); x.querySelector('.ks-deger').textContent = ad || x.getAttribute('data-bos') || 'Seçin'; var im = x.matches('.kb-ikon-sec') && x.querySelector('.ks-ikon'); if (im) im.className = 'fa-solid fa-' + (ad ? v : 'icons') + ' ks-ikon'; }
    else if (x.matches('.kb-editor')) x.querySelector('.ke-alan').innerHTML = temizHtml(v);
    else if (x.matches('[data-bagla]')) x.setAttribute('data-deger', [].concat(v || []).join('|'));
    else if (x.matches('[data-bloklar]')) {
      var li = x.querySelector(':scope > .kbl-liste'), s = x.querySelector(':scope > template[data-blok-sablon]'), bos = x.querySelector(':scope > .kbl-bos'); li.textContent = '';
      [].concat(v || []).forEach(function(o){ var B = s.content.firstElementChild.cloneNode(true), n = ++SAY, y = {}; $$('[id]', B).forEach(function(e){ y[e.id] = e.id + '-i' + n; e.id = y[e.id]; }); $$('[for],[data-acilir]', B).forEach(function(e){ ['for', 'data-acilir'].forEach(function(a){ var q = e.getAttribute(a); if (q && y[q]) e.setAttribute(a, y[q]); }); }); li.appendChild(B); if (B.querySelector('[data-blok-katla]')) B.classList.add('is-kapali'); $$('[data-alan-id]', B).forEach(function(e){ koy(e, o[e.getAttribute('data-alan-id')]); }); });
      if (bos) bos.hidden = !!li.children.length;
    }
    else x.setAttribute('data-deger', v == null ? '' : v);
  }
  function doldur(A){ alanlar().forEach(function(x){ var k = x.getAttribute('data-alan-id'); if (Object.prototype.hasOwnProperty.call(A, k)) koy(x, A[k]); }); }

  /* kayıt: önce sayfanın kendi örneği, üstüne bu tarayıcıda kaydedilen hâl */
  var SABIT = '', ham = '', KAYITLI = YENI ? null : oku(TR, ID), BASLA = !YENI && nesne(BAS[ID]) ? BAS[ID] : null, ilk = null, ilkKapak = null, gonder = false;
  if (!KUT) { var sg = el('[data-alan-id="sure-gun"]'), sh = el('[data-alan-id="sure-hafta"]'); if (sg && sh) sg.addEventListener('input', function(){ sh.value = Math.ceil((+sg.value || 0) / 7); }); } /* eski alan adı korunur */
  if (BASLA && BASLA.icerik) { doldur(BASLA.icerik); if (BASLA.ad && el('.ph-sub')) el('.ph-sub').textContent = BASLA.ad; }
  if (ozel && !YENI && BASLA && 'ozel' in BASLA) { ozel.checked = !!BASLA.ozel; ozel.toggleAttribute('checked', !!BASLA.ozel); }
  var OZGUN = KUT && !YENI ? form() : null; /* kütüphanedeki hâl: reddedilen ya da bekleyen değişiklikte karşılaştırılan */
  if (KAYITLI) { ham = JSON.stringify(KAYITLI); doldur(KAYITLI.alan); if (ozel) { ozel.checked = !!KAYITLI.ozel; ozel.toggleAttribute('checked', !!KAYITLI.ozel); } if (KAYITLI.ad && el('.ph-sub')) el('.ph-sub').textContent = KAYITLI.ad; }
  if (KG && !YENI) { var kp = KAYITLI && KAYITLI.kapak; if (kp && GECERLI.test(kp.veri || '')) { KG.setAttribute('data-ornek', kp.ad || 'Kapak görseli'); KG.setAttribute('data-ornek-url', kp.veri); ilkKapak = kp; } else if (!KAYITLI && BASLA && BASLA.kapak || KAYITLI && !KAYITLI.kapak && BASLA && BASLA.kapak) { SABIT = BASLA.kapak.url; KG.setAttribute('data-ornek', BASLA.kapak.ad); KG.setAttribute('data-ornek-url', SABIT); } else { KG.removeAttribute('data-ornek'); KG.removeAttribute('data-ornek-url'); } if (ALT) { ALT.value = kp && kp.alt || ''; ALT.setAttribute('value', ALT.value); } }

  /* ---------- kapak: kırpılan alan istenen ölçüde çizilir ---------- */
  var OLCU = KG ? (KG.getAttribute('data-olcu') || '1200×675').split('×').map(Number) : [1200, 675], hazir = ilkKapak ? ilkKapak.veri : '', bekleyen = null, sira = 0, sonK = { url: hazir || SABIT, kirp: null };
  function kirpilan(){ var g = KG.kbGorsel, k = KG.querySelector('[data-kirp-oran]'); return g && k && k._kirp && k._kirp.u === g.url ? k._kirp.k : null; }
  function ciz(u, k, tamam){
    var i = new Image(); i.onerror = function(){ tamam(''); };
    i.onload = function(){
      var G = OLCU[0], Y = OLCU[1], c = D.createElement('canvas'), x = c.getContext('2d'), w = i.naturalWidth, h = i.naturalHeight, s = Math.max(G / w, Y / h), q = .82, v; c.width = G; c.height = Y; x.fillStyle = '#fff'; x.fillRect(0, 0, G, Y);
      if (k && k.kirpmasiz) { x.filter = 'blur(24px)'; x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s); x.filter = 'none'; s = Math.min(G / w, Y / h); x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s); }
      else if (k) x.drawImage(i, k.x * w, k.y * h, k.g * w, k.y2 * h, 0, 0, G, Y);
      else x.drawImage(i, (G - w * s) / 2, (Y - h * s) / 2, w * s, h * s);
      try { do { v = c.toDataURL('image/jpeg', q); q -= .1; } while (v.length * .75 > SINIR && q > .25); } catch (x) { tamam(''); return; }
      tamam(v, k && !k.kirpmasiz ? k.g * w : w);
    };
    i.src = u;
  }
  function kapakDegisti(){ if (!KG) return false; var g = KG.kbGorsel; return (g ? g.url : '') !== sonK.url || (!!g && kirpilan() !== sonK.kirp); }
  function kapakCiz(){
    var g = KG.kbGorsel, no = ++sira, k = kirpilan(); if (ALT) ALT.closest('.frow').hidden = !g;
    if (!g) { hazir = ''; bekleyen = null; return; } if (SABIT && g.url === SABIT && !k) { hazir = ''; bekleyen = null; return; } /* sitedeki kapak değişmedi */
    if (ilkKapak && g.url === ilkKapak.veri && !k) { hazir = g.url; bekleyen = null; return; }
    bekleyen = function(){}; ciz(g.url, k, function(v, en){ if (no !== sira) return; hazir = v; if (v && en < 600) bildir('Görsel küçük; kapakta bulanık görünebilir', 'uyari'); var b = bekleyen; bekleyen = null; if (b) b(); });
  }
  function kapakAl(){ var g = KG && KG.kbGorsel; return g && hazir ? { veri: hazir, ad: g.ad, alt: ALT ? ALT.value.trim() : '' } : null; }

  /* ---------- yan kart ---------- */
  function hal(){ return oku(TR, ID) || (BASLA && BASLA.sitede ? { durum: 'onaylandi' } : { durum: KUT ? 'onaylandi' : 'taslak', yok: true }); }
  function goster(){
    $$('[data-ic-programa]').forEach(function(a){ a.href = 'sablon.html?yeni=1&egzersiz=' + encodeURIComponent(ID); });
    var k = hal(), d = DURUM[k.durum] ? k.durum : 'taslak', x = DURUM[d], o = ozel && ozel.checked, p = el('[data-ic-durum]'), n = el('[data-ic-not]'), b = el('[data-ic-gonder]'), s = el('[data-ic-site]'), kr = k.karar || {}, gun = k.gonderim ? ' Gönderim: ' + tarih(k.gonderim) + '.' : '', m; if (!p) return;
    p.className = 'pstat ' + x[0]; p.textContent = x[1];
    if (o) { p.className = 'pstat off'; p.textContent = 'Siteye gitmez'; m = 'Yalnız kendi danışanların görür. Siteye göndermek için bu seçeneği kapat.'; }
    else if (d === 'onay-bekliyor') m = (KUT ? EKIP + ' inceliyor. Onaylanana kadar kütüphanede ve sitede eski hâli durur.' : canli(k) || BASLA && BASLA.sitede ? 'Değişikliklerin onay bekliyor. Sitede eski hâli duruyor.' : EKIP + ' inceliyor. Onaylanınca sitede çıkar.') + gun;
    else if (d === 'duzeltme-istendi' || d === 'reddedildi') m = (kr.gerekce ? EKIP + ' notu: ' + kr.gerekce : d === 'reddedildi' ? EKIP + ' değişikliği kabul etmedi.' : EKIP + ' düzeltme istedi.') + (KUT ? ' Düzeltip yeniden gönderebilirsin.' : '');
    else if (KUT) { m = 'Yaptığın değişiklik ' + EKIP + ' onayından sonra kütüphanede ve sitede görünür.'; if (k.yok) { p.className = 'pstat ok'; p.textContent = 'Kütüphanede'; } }
    else if (d === 'onaylandi') { p.textContent = 'Yayında'; m = 'Sitede yayında. Değişiklik yaparsan yeniden onaya gider; o zamana kadar sitede bu hâli kalır.'; }
    else m = 'Onaylanınca sitede ve profilindeki Challenge’lar bölümünde çıkar.';
    n.textContent = m; if (b) b.hidden = !!o || d === 'onay-bekliyor' || d === 'onaylandi';
    if (s) { var si = !o && (d === 'onaylandi' || canli(k) || BASLA && BASLA.sitede), sa = KUT ? BASLA && BASLA.site : (BASLA && BASLA.site) || ID; s.hidden = !(si && sa); if (!s.hidden) s.href = s.getAttribute('data-taban') + encodeURIComponent(sa); }
  }

  /* ---------- kayıt ---------- */
  function kimlikVer(ad){ var k = slug(ad), y = k, n = 2, d = hepsi(); if (!k) return ''; while (BAS[y] || y === F.getAttribute('data-kayit-id') || d[TR + ':' + y]) y = k + '-' + n++; return y; }
  function imza(f, kp){ var Y = {}; Object.keys(f.yazi).forEach(function(k){ Y[k] = f.yazi[k][1]; }); return JSON.stringify([Y, kp ? [kp.veri.length, kp.veri.slice(-60), kp.alt] : null]); }
  function kaydet(){
    if (bekleyen) { bekleyen = kaydet; return; }
    var f = form(), kp = kapakAl(), AD = el('[data-kayit-adi]').value.trim(), id = ID || kimlikVer(AD), e = oku(TR, id), z = new Date().toISOString(), o = !!(ozel && ozel.checked), m = '';
    if (!id) return; if (KG && KG.kbGorsel && !kp && !(SABIT && KG.kbGorsel.url === SABIT && !kirpilan())) { bildir('Kapak hazırlanamadı; başka bir görsel dene', 'hata'); geriKirlet(); return; }
    if (!KUT && !o && KG && !KG.kbGorsel && (gonder || (e ? e.durum === 'onaylandi' || e.durum === 'onay-bekliyor' : BASLA && BASLA.sitede))) { bildir('Siteye giden challenge kapaksız kalamaz; bir görsel ekle', 'uyari'); geriKirlet(); return; }
    var eskiD = e ? e.durum : BASLA && BASLA.sitede ? 'onaylandi' : 'taslak', degisti = !ilk || imza(f, kp) !== ilk;
    var k = { tur: TR, id: id, ad: AD, uzman: { slug: KIM[0], ad: KIM[1] }, asil: e && e.asil || BASLA && BASLA.ad || '', kutuphane: KUT, ozel: o, site: e && e.site || BASLA && BASLA.site || (KUT ? '' : id), alan: f.alan, yazi: f.yazi, kapak: kp, durum: eskiD, gonderim: e && e.gonderim || null, zaman: z, karar: e && e.karar || null, onayli: e && e.onayli || null, eski: e && e.eski || null };
    if (OZGUN) k.degisen = Object.keys(f.yazi).filter(function(a){ return f.yazi[a][1] !== (OZGUN.yazi[a] || [])[1]; }); /* kütüphaneden farklı alanlar: sitede ve yönetimde yalnız bunlar değişir */
    function onayaGit(){ /* sitede ya da kütüphanede duran hâl karşılaştırma için kayıtta bekler */
      if (e && e.durum === 'onaylandi') { k.onayli = { ad: e.ad, alan: e.alan, yazi: e.yazi, kapak: e.kapak, degisen: e.degisen || null, zaman: e.karar && e.karar.zaman || e.zaman }; k.eski = null; }
      else if (!k.onayli && !k.eski && (KUT ? OZGUN : BASLA && BASLA.sitede && ILKFORM)) k.eski = { yazi: (KUT ? OZGUN : ILKFORM).yazi };
      k.durum = 'onay-bekliyor'; k.gonderim = z; k.karar = null;
    }
    if (KUT) {
      var taban = k.onayli || e && e.durum === 'onaylandi' && e || OZGUN, ayni = taban && imza(f, kp) === imza(taban, taban.kapak || null);
      if (!degisti && e) { m = ''; }
      else if (ayni) { /* her şey kütüphanedeki hâline döndü: bekleyen değişiklik kalkar */
        if (k.onayli) { k = Object.assign({}, e, k.onayli, { durum: 'onaylandi', onayli: null, eski: null, karar: null }); } else if (!e || e.durum !== 'onaylandi') k = null; else k = e;
        m = e && e.durum !== 'onaylandi' ? 'Bekleyen değişiklik geri çekildi' : 'Değişiklik yok; kütüphanedeki hâliyle aynı';
      }
      else { onayaGit(); m = 'Onaya gönderildi. Onaylanınca kütüphanede ve sitede görünür.'; }
    } else if (o) {
      if (eskiD === 'onaylandi' || canli(e)) { k.durum = 'kaldirildi'; m = 'Siteden kalktı; yalnız danışanların görür'; } else if (eskiD === 'onay-bekliyor') { k.durum = 'taslak'; m = 'Onaydan geri çekildi; yalnız danışanların görür'; }
      k.onayli = k.eski = null; if (k.durum === 'onaylandi') k.durum = 'kaldirildi';
    } else if (gonder || (eskiD === 'onaylandi' && degisti)) { m = eskiD === 'onaylandi' ? 'Değişiklikler onaya gönderildi. Sitede eski hâli duruyor.' : 'Onaya gönderildi. Onaylanınca sitede çıkar.'; onayaGit(); }
    else if (eskiD === 'onay-bekliyor' && degisti) { k.gonderim = z; k.karar = null; }
    gonder = false; if (!m && !KUT) { var dg = D.querySelector('.kb-kaydet [data-kaydet]'); m = dg.getAttribute(!e && YENI ? 'data-ic-yeni-mesaj' : 'data-ic-mesaj') || ''; }
    if (!yaz(TR, id, k)) { bildir('Kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Yazdıkların formda duruyor.', 'hata'); geriKirlet(); return; }
    ID = id; ilk = imza(f, kp); ham = JSON.stringify(k); if (KG) { sonK = { url: KG.kbGorsel ? KG.kbGorsel.url : '', kirp: kirpilan() }; }
    goster(); if (m) bildir(m); D.dispatchEvent(new CustomEvent('icerik-kaydedildi', { detail: k }));
  }
  function geriKirlet(){ gonder = false; F.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  /* sitede yayında duran ilk hâl: form kirlenmeden önce okunur */
  var ILKFORM = !YENI && BASLA && BASLA.sitede && !KAYITLI ? form() : null;

  D.addEventListener('DOMContentLoaded', function(){
    goster();
    if (KG) { var once = window.kbKirpBoya; window.kbKirpBoya = function(x, u, k){ if (k && KG.contains(x)) x._kirp = { u: u, k: k }; return once.apply(this, arguments); }; KG.addEventListener('kb-degisti', kapakCiz); if (ALT) ALT.closest('.frow').hidden = !KG.kbGorsel; }
    if (ozel) ozel.addEventListener('change', goster);
    window.addEventListener('load', function(){ setTimeout(function(){ if (YENI) return; var f = form(); if (OZGUN) { /* aynı okuyucudan geçsin: düzenleyici biçimi karşılaştırmayı bozmasın */ if (!KAYITLI) OZGUN = f; } if (ILKFORM) ILKFORM = f; ilk = imza(f, ilkKapak ? { veri: ilkKapak.veri, alt: ilkKapak.alt || '' } : null); }, 120); });
    D.addEventListener('click', function(e){
      var t = e.target.closest ? e.target : null, b = t && t.closest('[data-ic-gonder]'), s = t && t.closest('.kb-kaydet [data-kaydet]');
      if (b) {
        var eksik = window.kbEksikler ? window.kbEksikler(F) : []; if (eksik.length) { window.kbEksikGoster(eksik); return; }
        if (KG && !KG.kbGorsel) { var sk = KG.closest('.sa-form-panel'), sb = sk && sk.hidden && D.querySelector('.sa-form-tab[data-panel="' + sk.id + '"]'); if (sb) sb.click(); KG.scrollIntoView({ block: 'center' }); bildir('Önce kapak görseli ekle; sitedeki kartta bu görünür', 'uyari'); return; }
        gonder = true; D.querySelector('.kb-kaydet [data-kaydet]').click(); return;
      }
      if (s && !s.closest('.kb-kaydet').classList.contains('is-kirli') && !F.querySelector('.has-error')) kaydet(); else if (s) gonder = false;
    });
    function disaridan(){ if (!ID) return; var k = oku(TR, ID); goster(); if ((k ? JSON.stringify(k) : '') !== ham && !YENI && !D.querySelector('.kb-kaydet').classList.contains('is-kirli')) location.reload(); }
    window.addEventListener('storage', function(e){ if (e.key === ANAHTAR || e.key === null) disaridan(); }); window.addEventListener('focus', disaridan);
  });
})();
