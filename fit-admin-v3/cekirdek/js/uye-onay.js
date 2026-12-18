/* Üye: rol ve hesap durumu onayı (madde 64). Üye detayında ve Üyeler listesindeki toplu işlemlerde aynı kural.
   Detay    "Rol", "Panel erişimi" ya da "Hesap durumu" açılıştakinden farklıysa kayıt durur. [data-uye-gerekce] boşsa alan hata verir;
            doluysa onay penceresi açılır (üye adı, eski → yeni, gerekçe). Onaylanmadan kayıt sürmez; Vazgeç seçimi geri almaz.
            Kaydet düğmesi: [data-kaydet] ya da [data-uye-kaydet]. "Kaydet ve Çık" onaydan sonra kaydeder ve çıkar.
   Panel kullanıcısı (cekirdek/kullanicilar/uye.html): etiketi farklı alan data-uye-alan="Hesap durumu" ile bildirilir. Yalnız o alanı uygulayan
            düğme <button data-uye-uygula="rol|durum" data-uye-not="sonucu" data-bildir-sonra="…">; data-kod varsa onaydan sonra e-posta kodu sorulur.
   Kısayol  <button data-uye-durum="askida"> ("Askıya Al", "Engelle"): penceredeki [data-uye-gerekce] okunur; pencere yoksa gerekçe onayda yazılır.
   Liste    .kb-toplu içindeki [data-toplu-durum] ve rol / grup penceresi: gerekçe onay penceresinde yazılır. */
(function(){
  'use strict';
  if (window.kbUyeOnay) return; window.kbUyeOnay = true;
  var AD = { 'rol': 'Rol', 'panel erişimi': 'Panel erişimi', 'hesap durumu': 'Hesap durumu' }, SINIR = 5;
  var M = document.querySelector('main') || document, EK = null;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function kucuk(x){ return tz(x).toLocaleLowerCase('tr').replace(/\s*\*$/, ''); }
  function adsade(x){ return tz(tz(x).replace(/\S+@\S+/g, '')); }
  function dur(e){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  function yeniden(b){ b._uyOnayli = b._ek11Onayli = true; try { b.click(); } finally { b._uyOnayli = b._ek11Onayli = false; } }

  /* ---------- görünüm ---------- */
  var st = document.createElement('style');
  st.textContent = '.sa-modal:has(.uo-ek){max-height:calc(100dvh - 32px);overflow:auto}.sa-modal:has(.uo-ek)>p{margin-bottom:12px;color:var(--ink);font-weight:600}.sa-modal:has(.uo-ek)>p:empty{display:none}.uo-ek{margin-bottom:20px}body:has(.sa-modal-ov.open .uo-ek) .sa-toast-wrap{visibility:hidden}'
    + '.uo-liste{margin:0;border:1px solid var(--line);border-radius:10px;overflow:hidden}.uo-liste>div{padding:10px 14px}.uo-liste>div+div{border-top:1px solid var(--line)}.uo-liste dt{font-size:12.5px;color:var(--muted)}.uo-liste dd{margin:2px 0 0;font-size:14px;font-weight:600;overflow-wrap:anywhere}.uo-liste dd i{margin:0 8px;font-size:11px;color:var(--muted)}.uo-liste .uo-metin dd{font-weight:400}'
    + '.uo-ek .frow{margin:14px 0 0}.uo-ek .ftext{width:100%;min-height:84px}.sc-field.has-error .ftext[data-uye-gerekce]{border-color:var(--danger)}.sc-field:not(.has-error)>.ferr{display:none}.sc-field.has-error>.ferr{display:flex}';
  document.head.appendChild(st);

  /* ---------- onay penceresi ---------- */
  var asil = window.kbOnay;
  function temizle(){ if (EK) { EK.remove(); EK = null; } }
  var CIKIS = null;
  window.kbOnay = function(o){ temizle(); /* başka bir onay açılınca bizim satırlar kalkar */
    if (o && o.ikinci && /ve Çık$/.test(o.evet || '')) { var is = o.evetIs, y = {}; for (var k in o) y[k] = o[k]; y.evetIs = function(){ CIKIS = is; try { is(); } finally { CIKIS = null; } }; o = y; } /* kaydı biz durdurursak çıkış onaydan sonra sürer */
    return asil(o); };
  function satir(ad, eski, yeni, metin){
    var d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = ad;
    if (metin != null) { d.className = 'uo-metin'; v.textContent = metin; }
    else { if (eski) { v.appendChild(document.createTextNode(eski)); var o = document.createElement('i'); o.className = 'fa-solid fa-arrow-right'; o.setAttribute('role', 'img'); o.setAttribute('aria-label', 'yeni değer'); v.appendChild(o); } v.appendChild(document.createTextNode(yeni)); }
    d.appendChild(t); d.appendChild(v); return d;
  }
  /* o: { baslik, ad, satirlar:[{ad, eski, yeni}], gerekce (yoksa pencerede yazılır), tehlike, is } */
  function sor(o){
    window.kbOnay({ ikon: 'fa-user-shield', tehlike: !!o.tehlike, baslik: o.baslik, metin: o.ad || '', evet: 'Onayla', vazgec: 'Vazgeç', evetIs: function(){ temizle(); o.is(); } });
    var k = document.querySelector('.sa-modal'), l = document.createElement('dl'), yaz = o.gerekce == null; EK = document.createElement('div'); EK.className = 'uo-ek'; l.className = 'uo-liste';
    o.satirlar.slice(0, SINIR).forEach(function(s){ l.appendChild(satir(s.ad, s.eski, s.yeni)); });
    if (o.satirlar.length > SINIR) l.appendChild(satir('Diğerleri', '', (o.satirlar.length - SINIR) + ' üye daha'));
    if (!yaz) l.appendChild(satir('Gerekçe', '', '', o.gerekce)); if (o.not) l.appendChild(satir('Sonuç', '', '', o.not));
    EK.appendChild(l);
    if (yaz) {
      var f = document.createElement('div'); f.className = 'frow';
      f.innerHTML = '<label for="uoGerekce">Gerekçe <span class="zorunlu">*</span></label><textarea class="ftext" id="uoGerekce" rows="3" maxlength="200" data-duz aria-required="true"></textarea><div class="ferr" role="alert"><i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Gerekçe yazın.</span></div>';
      EK.appendChild(f); f.querySelector('textarea').addEventListener('input', function(){ f.classList.remove('has-error'); });
    }
    k.insertBefore(EK, k.querySelector('.sa-modal-acts')); if (yaz) EK.querySelector('textarea').focus();
  }

  /* ---------- üye detayı ---------- */
  function etiket(el){ var r = el.closest('.frow, .sc-field'), l = r && r.querySelector('label:not(.kb-secenek), .flabel'); return l ? kucuk(l.textContent) : ''; }
  function alanAdi(x){ return x.getAttribute('data-uye-alan') || AD[etiket(x)]; }
  var ALAN = /[?&]yeni=1/.test(location.search) ? [] : $$('.kb-secim, .kb-secenek-grup, [data-bagla][data-uye-alan]', M).filter(function(x){ return !x.closest('template, [data-liste], .kb-toplu') && alanAdi(x); }).map(function(x){ return { el: x, ad: alanAdi(x), ilk: null }; });
  var DURUM = ALAN.filter(function(a){ return a.ad === 'Hesap durumu'; })[0], GER = $$('[data-uye-gerekce]', M).filter(function(x){ return !x.closest('template'); })[0];
  function secenek(a, v){ return $$(a.el.matches('.kb-secim') ? '.kb-secim-liste [data-deger]' : 'input', a.el).filter(function(x){ return (x.getAttribute('data-deger') || x.value || '') === v; })[0]; }
  function deger(a){ if (a.el.hasAttribute('data-bagla')) return (a.el.kbDeger ? a.el.kbDeger() : (a.el.getAttribute('data-deger') || '').split('|')).filter(Boolean).join(', '); if (a.el.matches('.kb-secim')) return a.el.getAttribute('data-deger') || ''; var i = a.el.querySelector('input:checked'); return i ? i.value : ''; }
  function yazi(a, v){ var o = !a.el.hasAttribute('data-bagla') && secenek(a, v); return o ? tz(o.getAttribute('data-ad') || (o.matches('input') ? o.closest('label').textContent : o.textContent)) : (v ? v : a.el.getAttribute('data-uye-bos') || 'Seçilmemiş'); }
  function koy(a, v){ var o = secenek(a, v); if (!o) return; if (o.matches('input')) { o.checked = true; o.dispatchEvent(new Event('change', { bubbles: true })); return; }
    a.el.setAttribute('data-deger', v); a.el.classList.add('is-dolu'); $$('.kb-secim-liste [data-deger]', a.el).forEach(function(x){ x.classList.toggle('is-sec', x === o); }); var l = a.el.querySelector('.ks-deger'); if (l) l.textContent = yazi(a, v); }
  function taban(){ ALAN.forEach(function(a){ a.ilk = deger(a); }); }
  function farklar(){ return ALAN.filter(function(a){ return deger(a) !== a.ilk; }); }
  function asilFark(f){ return f.some(function(a){ return a.ad !== 'Kapsam'; }); } /* kapsam tek başına değişince onay istenmez */
  /* ?id= kaydında başlık örnek üyenin adında kalmasın */
  function baslik(){ var id = new URLSearchParams(location.search).get('id'), D = window.KB_KAYITLAR, R = D && D.r && D.r[id], h = document.querySelector('.pnl-page-head h1'), a = document.querySelector('.pnl-page-head .ph-sub'); if (!R || !h || /^(üye|kullanıcı) (kartı|detayı|düzenle)/i.test(tz(h.textContent))) return;
    var x = adsade(R.a) || tz(R.a), m = (tz(R.a + ' ' + (R.b || '')).match(/\S+@\S+/) || [])[0]; h.textContent = x; if (a) a.textContent = [m, R.k && R.k.Rol, R.k && R.k.Durum].filter(Boolean).join(' · ') || R.b || a.textContent; }
  function uyeAdi(){ /* ?id= ile açılan kayıt, yoksa sayfa başlığı */
    var id = new URLSearchParams(location.search).get('id'), D = window.KB_KAYITLAR, R = D && D.r && D.r[id]; if (R && adsade(R.a)) return adsade(R.a);
    var h = tz((document.querySelector('.pnl-page-head h1') || {}).textContent); return /^(üye|kullanıcı) (kartı|detayı|düzenle)/i.test(h) ? tz(tz((document.querySelector('.pnl-page-head .ph-sub') || {}).textContent).split(' · ')[0]) : adsade(h);
  }
  function tehlikeli(v){ return /^(engel|aski|yasak)/.test(v); }
  function gerekceIste(){ var r = GER.closest('.frow, .sc-field'); window.kbEksikGoster([GER], true); r.classList.add('has-error'); GER.setAttribute('aria-invalid', 'true'); window.kbBildir('Rol ya da hesap durumu değişti: gerekçe yazın', null, 'uyari'); }
  function yildiz(){ if (!GER) return; var l = GER.closest('.frow, .sc-field').querySelector('label'), s = l.querySelector('.zorunlu'), v = asilFark(farklar()); if (v && !s) { s = document.createElement('span'); s.className = 'zorunlu'; s.textContent = '*'; l.appendChild(document.createTextNode(' ')); l.appendChild(s); } if (s) s.hidden = !v; GER.setAttribute('aria-required', v); if (!v) { GER.closest('.frow, .sc-field').classList.remove('has-error'); GER.removeAttribute('aria-invalid'); } }
  if (ALAN.length) {
    taban(); var ilkEl = false;
    ['pointerdown', 'keydown'].forEach(function(t){ document.addEventListener(t, function(e){ if (!ilkEl && e.isTrusted) { ilkEl = true; taban(); } }, true); }); /* açılış bitene kadar başlangıç değeri güncel kalır */
    window.addEventListener('load', function(){ if (!ilkEl) taban(); });
    new MutationObserver(function(){ baslik(); taban(); yildiz(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-kayit-dolu'] }); /* ?id= kaydı dolduruldu */
    ['kb-secim', 'change'].forEach(function(t){ document.addEventListener(t, function(){ setTimeout(yildiz, 0); }); });
    if (GER) { GER.setAttribute('data-zorunlu-metin', GER.getAttribute('data-zorunlu-metin') || 'Gerekçe yazın.'); GER.addEventListener('input', function(){ GER.closest('.frow, .sc-field').classList.remove('has-error'); GER.removeAttribute('aria-invalid'); var p = GER.closest('.sa-form-panel'), s = p && document.querySelector('.sa-form-tab[data-panel="' + p.id + '"]'); if (s) s.classList.remove('has-error'); }); }
  }
  function kok(b){ if (b.dataset.dogrula) return document.querySelector(b.dataset.dogrula); var c = b.closest('.kb-kaydet'); return c && document.getElementById(c.getAttribute('data-form-icin')); }
  function kaydet(e, b){
    var f = farklar(); if (!f.length) return; if (!asilFark(f)) { setTimeout(function(){ var c = b.closest('.kb-kaydet'); if (!c || !c.classList.contains('is-kirli')) bitti(f); }, 0); return; }
    var K = kok(b); if (K && window.kbEksikler && window.kbEksikler(K, b.dataset.kaydetTur).length) return; /* zorunlu alan uyarısı önce */
    dur(e); var g = GER ? tz(GER.value) : null; if (GER && !g) { gerekceIste(); return; }
    var cik = CIKIS, d = f.some(function(a){ return a.ad === 'Hesap durumu'; }), r = f.some(function(a){ return a.ad !== 'Hesap durumu' && a.ad !== 'Kapsam'; });
    sor({ baslik: (r && d ? 'Rol ve hesap durumu' : d ? 'Hesap durumu' : f.length === 1 ? f[0].ad : 'Rol') + ' değişsin mi?', ad: uyeAdi(), gerekce: g, tehlike: d && tehlikeli(deger(DURUM)),
      satirlar: f.map(function(a){ return { ad: a.ad, eski: yazi(a, a.ilk), yeni: yazi(a, deger(a)) }; }),
      is: function(){ kodla(r && $$('[data-uye-uygula="rol"][data-kod]', M)[0], function(){ yeniden(b); var c = b.closest('.kb-kaydet'); if (c && c.classList.contains('is-kirli')) return; bitti(f); if (cik) cik(); }); } });
  }
  function bitti(f){ f.forEach(function(a){ a.ilk = deger(a); }); if (GER) { GER.value = ''; GER.dispatchEvent(new Event('input', { bubbles: true })); } yildiz(); }
  function kodla(b, is){ if (b && window.kbKod) window.kbKod({ baslik: b.getAttribute('data-kod-baslik') || '', evet: 'Doğrula ve Kaydet', evetIs: is }); else is(); }
  /* tek alanı hemen uygulayan düğme: Rolü Uygula, Durumu Değiştir */
  function uygula(e, b){
    dur(e); var t = b.getAttribute('data-uye-uygula') === 'durum', f = farklar().filter(function(a){ return (a.ad === 'Hesap durumu') === t; }), g = GER ? tz(GER.value) : '';
    if (!f.length) { window.kbBildir(t ? 'Hesap durumu değişmedi; önce yeni durumu seçin' : 'Rol değişmedi; önce yeni rolü seçin', null, 'bilgi'); return; }
    if (t && GER && !g) { gerekceIste(); return; }
    sor({ baslik: (t ? 'Hesap durumu' : f[0].ad) + ' değişsin mi?', ad: uyeAdi(), gerekce: g || null, not: b.getAttribute('data-uye-not'), tehlike: t && tehlikeli(deger(DURUM)), satirlar: f.map(function(a){ return { ad: a.ad, eski: yazi(a, a.ilk), yeni: yazi(a, deger(a)) }; }),
      is: function(){ kodla(b.hasAttribute('data-kod') && b, function(){ bitti(f); window.kbBildir(b.getAttribute('data-bildir-sonra') || 'Değişiklik uygulandı'); }); } });
  }
  function kisayol(e, b){
    var y = b.getAttribute('data-uye-durum'), p = b.closest('.kb-pencere, .kb-cekmece'); if (!DURUM) return;
    if (DURUM.ilk === y) { if (p) return; dur(e); window.kbBildir('Hesap zaten bu durumda: ' + yazi(DURUM, y), null, 'bilgi'); return; } /* pencerede yalnız bitiş tarihi değişir */
    var g = p && p.querySelector('[data-uye-gerekce]'); if (p && window.kbEksikler(p.querySelector('.kb-kap-govde')).length) return;
    dur(e);
    sor({ baslik: 'Hesap durumu değişsin mi?', ad: uyeAdi(), gerekce: g ? tz(g.value) : null, tehlike: tehlikeli(y), satirlar: [{ ad: 'Hesap durumu', eski: yazi(DURUM, DURUM.ilk), yeni: yazi(DURUM, y) }],
      is: function(){ if (p) yeniden(b); else window.kbBildir(b.getAttribute('data-bildir-sonra') || 'Hesap durumu değişti'); koy(DURUM, y); DURUM.ilk = y; yildiz(); } });
  }

  /* ---------- üyeler listesi ---------- */
  var ROLP = null;
  function secili(L){ return $$('tr[data-satir]', L).filter(function(r){ var x = r.querySelector('.kb-onay-kutu'); return x && x.checked && r._kbGecti !== false && r.dataset.durum !== 'cop'; }); }
  function satirAdi(r){ var n = r.querySelector('.rcp-name'); return adsade(n ? n.textContent : r.dataset.baslik) || tz(r.dataset.baslik); }
  function topluDurum(e, b){
    var L = b.closest('[data-liste]'), s = secili(L), y = b.getAttribute('data-toplu-durum'), ad = b.getAttribute('data-toplu-durum-ad') || tz(b.textContent); if (!s.length) return;
    dur(e); var f = s.filter(function(r){ return r.dataset.durum !== y; });
    if (!f.length) { window.kbBildir('Seçili hesaplar zaten bu durumda: ' + ad, null, 'bilgi'); return; }
    var h = $$('thead th', L), i = h.map(function(x){ return kucuk(x.textContent); }).indexOf('durum');
    sor({ baslik: f.length === 1 ? 'Hesap durumu değişsin mi?' : f.length + ' üyenin hesap durumu değişsin mi?', ad: b.getAttribute('data-toplu-onay') || '', tehlike: tehlikeli(y),
      satirlar: f.map(function(r){ return { ad: satirAdi(r), eski: tz((r.cells[i] || {}).textContent), yeni: ad }; }), is: function(){ yeniden(b); } });
  }
  function topluRol(e, b){
    var P = ROLP, p = b.closest('.kb-pencere'), sc = p && p.querySelector('.kb-kap-govde .kb-secim'); if (!P || !sc || !sc.hasAttribute('data-deger') || (sc.getAttribute('data-deger') === '' && !sc.querySelector('.is-sec')) && !sc.querySelector('.ks-deger')) return;
    var v = sc.getAttribute('data-deger'), o = $$('.kb-secim-liste [data-deger]', sc).filter(function(x){ return x.getAttribute('data-deger') === v; })[0]; if (!o) return;
    if (window.kbEksikler(p.querySelector('.kb-kap-govde')).length) return;
    var y = tz(o.getAttribute('data-ad') || o.textContent), s = secili(P.L); if (!s.length) return;
    var L = s.map(function(r){ var h = r.querySelector('[data-hucre="' + P.alan + '"]'); return { ad: satirAdi(r), eski: h ? tz(h.textContent) : '', yeni: y }; }).filter(function(x){ return x.eski !== y; });
    dur(e); if (!L.length) { window.kbBildir('Seçili üyelerde zaten bu değer var: ' + y, null, 'bilgi'); return; }
    var ne = P.alan === 'rol' ? 'rolü' : 'panel erişimi';
    sor({ baslik: L.length === 1 ? 'Üyenin ' + ne + ' değişsin mi?' : L.length + ' üyenin ' + ne + ' değişsin mi?', ad: '', satirlar: L, is: function(){ yeniden(b); } });
  }

  /* pencere düzeyi yakalama: çekirdeğin belge düzeyindeki dinleyicilerinden önce */
  window.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return; var b;
    if (EK && t.closest('.sa-modal [data-onay-evet]')) { var g = EK.querySelector('textarea'); if (g && !tz(g.value)) { dur(e); g.closest('.frow').classList.add('has-error'); g.focus(); } return; }
    if ((b = t.closest('.kb-toplu [data-pencere]'))) { var a = b.getAttribute('data-toplu-alan') || (/^(rol|grup) ata$/i.test(tz(b.textContent)) ? 'grup' : ''); ROLP = /^(rol|grup)$/.test(a) ? { L: b.closest('[data-liste]'), alan: a } : null; return; }
    b = t.closest('button, a'); if (!b || b.disabled || b._uyOnayli) return;
    if (b.matches('.kb-toplu [data-toplu-durum]')) topluDurum(e, b);
    else if (ROLP && b.matches('.kb-pencere .kb-kap-alt-cubuk .btn-acc')) topluRol(e, b);
    else if (b.hasAttribute('data-uye-durum')) kisayol(e, b);
    else if (ALAN.length && b.hasAttribute('data-uye-uygula')) uygula(e, b);
    else if (ALAN.length && b.matches('[data-kaydet], [data-uye-kaydet]')) kaydet(e, b);
  }, true);
})();
