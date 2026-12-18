/* =====================================================================
   REKLAM · dört yönetim panelinin ortak reklam bileşenleri. Tek kaynak: ortak-v3/reklam/reklam.js
   (cekirdek/js/reklam.js kopyadır; dağıtım: python3 -I ortak-v3/reklam/dagit.py)

   [data-rk-secim]      tür/kalıp kartları: tek seçim, değeri data-deger. Düğmeler button[data-deger][data-ad].
                        data-rk-ust="grup" → yalnız üst seçimin data-grup'u uyan kartlar görünür.
   [data-rk-kreatif]    kreatif formu: kalıp ↔ reklam alanı eşleşmesi, düğme kuralı, türe göre alanlar.
                        Alan seçeneği: data-bicim (kalıbı), data-om / data-ob (telefon / masaüstü ölçüsü).
                        Etkin kalıp gizli [data-alan-id="tur"] girdisine yazılır; alanlar data-goster-eger="tur=…" ile açılır.
                        Gizlenen alanın değeri silinmez.
                        Kalıp kartında data-alan-bicim: kartın uyduğu alan biçimi (kalıp adından farklıysa). Alan seçeneğinde data-ek-bicim:
                        alanın ayrıca kabul ettiği biçim · data-hedef="a|b": o alanda seçilebilen düğme hedefleri · data-cizim: önizleme çizimi.
   [data-rk-konum]      görsel üstünde tek işaret: data-x / data-y alan kimlikleri. Fare, parmak, ok tuşu (Shift 5 adım).
   [data-rk-onizleme]   canlı önizleme: telefon ve masaüstü, sitedeki ölçüyle. Değerler formdan okunur.
   [data-rk-sonra="a"]  sayı, a alanındaki sayıdan büyük olmalı. [data-rk-https] yalnız https adresi.
   ===================================================================== */
(function(){
  'use strict';
  if (window.kbReklam) return;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function degisti(el){ el.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: el.getAttribute('data-deger') || '' } })); el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  function kapsam(el){ return el.closest('[data-form], .kb-pencere, main') || document; }

  /* ---------- alan okuma ---------- */
  function gizli(el){ var g = el.closest('[data-goster-eger][hidden]'); return !!g; }
  function alan(F, ad){ var L = $$('[data-alan-id="' + ad + '"]', F).filter(function(e){ return !e.closest('template'); }); return L.filter(function(e){ return !gizli(e); })[0] || L[0] || null; }
  function deger(el){
    if (!el) return '';
    if (el.matches('input[type=checkbox]')) return el.checked ? '1' : '';
    if (el.hasAttribute('data-ft-gorsel')) return (el.kbGorsel && el.kbGorsel.url) || '';
    if (el.hasAttribute('data-para')) return el.value;
    if (el.matches('input,textarea')) return el.value.trim();
    return el.getAttribute('data-deger') || '';
  }
  function yazi(el){ /* açılır listede görünen ad */
    if (!el) return ''; if (el.matches('input,textarea')) return el.value.trim();
    if (!el.getAttribute('data-deger')) return '';
    var d = el.querySelector('.ks-deger'); return d ? d.textContent.trim() : (el.getAttribute('data-deger') || '').split('|')[0];
  }
  function ilk(F, adlar, f){ for (var i = 0; i < adlar.length; i++) { var e = alan(F, adlar[i]); if (e && !gizli(e)) { var v = (f || deger)(e); if (v) return v; } } return ''; }
  function secenek(S, v){ return $$('.kb-secim-liste button[data-deger]', S).filter(function(b){ return b.getAttribute('data-deger') === v; })[0]; }
  function secimYaz(S, v){
    var b = secenek(S, v); if (S.getAttribute('data-deger') === v) return;
    $$('.kb-secim-liste button', S).forEach(function(x){ x.classList.toggle('is-sec', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    S.setAttribute('data-deger', v); S.classList.toggle('is-dolu', !!v);
    var d = S.querySelector('.ks-deger'); if (d) d.textContent = b && v ? b.getAttribute('data-ad') || b.textContent.trim() : S.getAttribute('data-bos') || 'Seçin';
    var r = S.closest('.frow'); if (r && v) r.classList.remove('has-error');
    degisti(S);
  }
  function suz(S, f){ $$('.kb-secim-liste button[data-deger]', S).forEach(function(b){ b.classList.toggle('rk-uymaz', !f(b)); }); }

  /* ---------- tür ve kalıp kartları ---------- */
  kur('[data-rk-secim]', function(K){
    var ust = K.getAttribute('data-rk-ust');
    function ogeler(){ return $$('button[data-deger]', K); }
    function gorunen(){ return ogeler().filter(function(b){ return !b.hidden; }); }
    function ciz(){
      var v = K.getAttribute('data-deger') || '', G = gorunen(), sec = G.filter(function(b){ return b.getAttribute('data-deger') === v; })[0];
      ogeler().forEach(function(b){ var on = b === sec; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', on ? 'true' : 'false'); b.classList.toggle('is-on', on); b.tabIndex = on || (!sec && b === G[0]) ? 0 : -1; });
    }
    function yaz(v, sessiz){ if ((K.getAttribute('data-deger') || '') !== v) { K.setAttribute('data-deger', v); ciz(); if (!sessiz) degisti(K); } else ciz(); }
    K.kbYaz = yaz;
    if (ust) {
      var U = alan(kapsam(K), ust), son = {};
      K.kbSuz = function(){
        var g = U ? U.getAttribute('data-deger') || '' : '', v = K.getAttribute('data-deger') || '';
        ogeler().forEach(function(b){ b.hidden = (b.getAttribute('data-grup') || '').split(' ').indexOf(g) < 0; });
        var G = gorunen(), R = K.closest('[data-rk-kalip]') || K; R.hidden = G.length < 2;
        if (G.some(function(b){ return b.getAttribute('data-deger') === v; })) { son[g] = v; ciz(); return; }
        yaz(G.length ? (son[g] != null ? son[g] : G[0].getAttribute('data-deger')) : '');
      };
      if (U) U.addEventListener('kb-secim', K.kbSuz); K.addEventListener('kb-secim', function(e){ if (e.target === K && U) son[U.getAttribute('data-deger') || ''] = K.getAttribute('data-deger') || ''; });
      K.kbSuz();
    } else ciz();
    K.addEventListener('click', function(e){ var b = e.target.closest('button[data-deger]'); if (b && K.contains(b)) yaz(b.getAttribute('data-deger')); });
    K.addEventListener('keydown', function(e){
      var d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!d) return;
      var G = gorunen(), i = G.indexOf(document.activeElement); if (i < 0) return; e.preventDefault();
      var n = G[(i + d + G.length) % G.length]; yaz(n.getAttribute('data-deger')); n.focus();
    });
  });

  /* ---------- denetim kuralları: çekirdeğin zorunlu alan denetimine eklenir ---------- */
  function hataYaz(el, m){ var r = el.closest('.frow'), h = r && r.querySelector('.ferr'), s = h && (h.querySelector('span') || h); if (!s) return; if (!h._ilk) h._ilk = s.textContent; s.textContent = m || h._ilk; }
  function kural(el){
    var F = kapsam(el), v = el.matches('input,textarea') ? el.value.trim() : '';
    if (el.hasAttribute('data-rk-sonra')) { var o = alan(F, el.getAttribute('data-rk-sonra')); if (o && o.value !== '' && +v <= +o.value) return 'Başlangıçtan büyük olmalı.'; }
    if (el.hasAttribute('data-rk-https') && !/^https:\/\/[^\s.]+\.[^\s]+$/i.test(v)) return 'Adres https:// ile başlamalı.';
    if (el._rkUymaz) return el._rkUymaz;
    return '';
  }
  /* data-rk-zorunlu-alan="A|B": yalnız bu alanlarda · data-rk-zorunlu-bicim="a|b" (* = hepsi): yalnız bu kalıplar seçiliyken zorunlu */
  function gerekli(el){
    var za = el.getAttribute('data-rk-zorunlu-alan'), zb = el.getAttribute('data-rk-zorunlu-bicim'); if (za == null && zb == null) return true; var F = kapsam(el);
    if (za != null) return za.split('|').indexOf(deger(alan(F, 'alan'))) >= 0;
    var b = deger(alan(F, 'bicim')) || (deger(alan(F, 'tur')) === 'native_rectangle' ? 'native_rectangle' : ''); return !!b && (zb === '*' || zb.split('|').indexOf(b) >= 0);
  }
  var bos0 = window.kbAlanBos;
  if (bos0) window.kbAlanBos = function(el){ if (!gerekli(el)) return false; if (el.hasAttribute('data-ft-gorsel') ? !deger(el) && !el.classList.contains('is-dolu') && !el.querySelector('.fm-dolu2:not([hidden])') : false) { hataYaz(el, ''); return true; } if (!el.hasAttribute('data-ft-gorsel') && bos0(el)) { hataYaz(el, ''); return true; } var m = kural(el); hataYaz(el, m); return !!m; };
  document.addEventListener('change', function(e){ /* sınırlı sayılar aralığa çekilir */
    var i = e.target; if (!i.matches || !i.matches('input[type=number][min], input[type=number][max]') || !i.closest('[data-rk-kreatif], [data-rk-sinirla]') || i.value === '') return;
    var v = +i.value, a = i.min === '' ? v : Math.max(+i.min, v), b = i.max === '' ? a : Math.min(+i.max, a);
    if (b !== v) { i.value = b; i.dispatchEvent(new Event('input', { bubbles: true })); if (window.kbBildir) window.kbBildir('Değer ' + (i.min || '') + '–' + (i.max || '') + ' aralığına çekildi', null, 'bilgi'); }
  });

  /* ---------- kreatif formu ---------- */
  /* nokta sahnesi: çekirdek yeni görsel kartını (.kg-resim) okumuyor; görsel ve kırpma buradan verilir. data-rk-oran-izle: sahne oranı da görselinkini izler */
  kur('[data-ft-nokta-sahne] [data-gorsel-kaynak]', function(K){
    var kay = [K.getAttribute('data-gorsel-kaynak'), K.getAttribute('data-gorsel-yedek')].map(function(q){ return q && document.querySelector(q); }).filter(Boolean), z = null, son = '';
    function tazele(){
      var r = null; kay.some(function(M){ r = $$('.kg-resim', M).filter(function(x){ return x.style.backgroundImage && !x.closest('[hidden]'); })[0]; return !!r; });
      var ilkR = kay[0] && kay[0].querySelector('.kg-resim'), o = K.hasAttribute('data-rk-oran-izle') && ilkR && /^\s*([\d.]+)\s*\/\s*([\d.]+)/.exec(ilkR.style.aspectRatio);
      var y = r ? [r.style.backgroundImage, r.style.backgroundSize, r.style.backgroundPosition] : null, k = JSON.stringify([y, o && o[0]]); if (k === son) return;
      if (y) { K.style.backgroundImage = y[0]; K.style.backgroundSize = y[1]; K.style.backgroundPosition = y[2]; } else if (son) { K.style.backgroundImage = K.style.backgroundSize = K.style.backgroundPosition = ''; }
      if (o) { K.style.aspectRatio = o[1] + ' / ' + o[2]; K.style.setProperty('--kns-r', (o[1] / o[2]).toFixed(4)); } son = k;
    }
    var iz = new MutationObserver(function(){ clearTimeout(z); z = setTimeout(tazele, 60); }); kay.forEach(function(M){ iz.observe(M, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] }); });
    setTimeout(tazele, 80);
  });

  kur('[data-rk-kreatif]', function(F){
    var A = alan(F, 'alan'), B = alan(F, 'bicim'), G = alan(F, 'grup'), T = alan(F, 'tur'), R = alan(F, 'rezervasyon'), C = alan(F, 'cta-tur'), H = alan(F, 'cta-hedef'), sonAlan = {}, is = false;
    function alanBicim(){ var b = A && secenek(A, A.getAttribute('data-deger') || ''); return b ? b.getAttribute('data-bicim') || '' : ''; }
    /* video kalıbı ince banner, rectangle ve video alanlarında kullanılabilir (canlı kural) */
    function kalipBicimi(v){ var k = B && v && B.querySelector('button[data-deger="' + v + '"]'); return k && k.getAttribute('data-alan-bicim') || v; }
    function uyar(bicim, ab, o){ bicim = kalipBicimi(bicim); return !bicim || bicim === ab || (o && (o.getAttribute('data-ek-bicim') || '').split(' ').indexOf(bicim) >= 0) || (bicim === 'video' && ['native_strip', 'native_rectangle'].indexOf(ab) >= 0); }
    function grupTut(b){ var g = G && G.getAttribute('data-deger'), d = (b.getAttribute('data-grup') || '').split(' ').filter(Boolean); return !g || !d.length || d.indexOf(g) >= 0; }
    /* kırpma oranı ve yükleme yazısı seçilen alanın ölçüsünü izler; ölçüsü sabit olmayan alanda ürün kare, rectangle ve video 4:3, sahne 16:9 */
    function kirpma(ad, nit){
      var M = alan(F, ad); if (!M || !M.hasAttribute('data-rk-oranli')) return;
      var o = A && secenek(A, A.getAttribute('data-deger') || ''), m = /(\d{2,4})×(\d{2,4}) px/.exec(o && o.getAttribute(nit) || ''), t = T ? T.value : '', g = deger(alan(F, 'gorsel-turu')), or_ = !m && /^(\d+)\/(\d+)$/.exec(deger(alan(F, 'gorunum-orani')) || ''), kb = Math.round((+M.getAttribute('data-sinir') || .5) * 1000) + ' KB';
      var w = m ? +m[1] : g === 'sahne' ? 1600 : /rectangle|video|panel/.test(t) ? 1200 : 1000, h = m ? +m[2] : g === 'sahne' ? 900 : /rectangle|video|panel/.test(t) ? 900 : 1000; if (or_) { w = +or_[1] > +or_[2] ? 1600 : +or_[1] < +or_[2] ? 960 : 1200; h = w * or_[2] / or_[1]; } var x = w, y = h; while (y) { var z = x % y; x = y; y = z; }
      var or = w / x + ':' + h / x, yz = w + '×' + h; if (M._or === yz) return; M._or = yz;
      M.setAttribute('data-kirp-oranlar', 'tek=' + (M.getAttribute('data-ad') || 'Görsel') + '=' + or + '=' + yz);
      var k = M.querySelector('.fm-dolu2 .kg-resim'), b = M.querySelector('.fm-dolu2 b'), s = M.querySelector('.fm-bos span'); if (k) k.style.aspectRatio = w + '/' + h; if (b) b.textContent = (m ? 'Gereken ' : 'Önerilen ') + yz; if (s) s.textContent = 'JPG, PNG ya da WEBP · en çok ' + kb + ' · ' + yz + (m ? ' ya da 2–3 katı' : '');
    }
    function hesapla(kim){
      if (is) return; is = true;
      var b = B && A && A.querySelector('[data-bicim]') ? B.getAttribute('data-deger') || '' : '', ab = alanBicim();
      if (A) {
        if (kim === A && A.querySelector('[data-bicim]') && ab && !uyar(b, ab, secenek(A, A.getAttribute('data-deger') || ''))) { /* alan seçildi: kalıp alana uyar */
          var k = B.querySelector('button[data-deger="' + ab + '"]') || B.querySelector('button[data-alan-bicim="' + ab + '"]'), g = k ? k.getAttribute('data-grup').split(' ')[0] : 'native';
          if (G && G.getAttribute('data-deger') !== g && G.kbYaz) G.kbYaz(g); B.kbYaz(k ? k.getAttribute('data-deger') : ''); b = B.getAttribute('data-deger') || '';
        }
        suz(A, function(o){ return !o.getAttribute('data-deger') || (uyar(b, o.getAttribute('data-bicim') || '', o) && (b === 'video' || grupTut(o))); });
        var sec = A.getAttribute('data-deger') || '', o = sec && secenek(A, sec), uyan = $$('.kb-secim-liste button[data-deger]:not(.rk-uymaz)', A).filter(function(x){ return x.getAttribute('data-deger'); }), key = (G ? G.getAttribute('data-deger') : '') + '/' + b;
        if (o && !o.classList.contains('rk-uymaz')) { A._rkUymaz = ''; sonAlan[key] = sec; }
        else if (kim !== A && (sonAlan[key] || uyan.length === 1)) { secimYaz(A, sonAlan[key] || uyan[0].getAttribute('data-deger')); A._rkUymaz = ''; }
        else A._rkUymaz = sec ? 'Bu alan seçilen kalıba uymuyor; başka alan seçin.' : '';
        var r = A.closest('.frow'); if (r) { if (A._rkUymaz) { hataYaz(A, A._rkUymaz); r.classList.add('has-error'); } else if (sec) { r.classList.remove('has-error'); hataYaz(A, ''); } }
        o = secenek(A, A.getAttribute('data-deger') || '');
        $$('[data-rk-olcu]', F).forEach(function(x){ var d = o && o.getAttribute(x.getAttribute('data-rk-olcu') === 'telefon' ? 'data-om' : 'data-ob'); x.textContent = d || x.getAttribute('data-bos') || ''; });
      }
      $$('[data-rk-zorunlu-alan],[data-rk-zorunlu-bicim]', F).forEach(function(x){ var l = x.closest('.frow'); if (l) l.classList.toggle('rk-zorunlu', gerekli(x)); });
      if (T) { var yeni = b || alanBicim(); if (T.value !== yeni) { T.value = yeni; T.dispatchEvent(new Event('change', { bubbles: true })); } }
      kirpma('gorsel', 'data-ob'); kirpma('mobil-gorsel', 'data-om');
      var VV = alan(F, 'video-var'), pp = alan(F, 'popup'); if (VV && T) { var vv = T.value === 'video' || (T.value === 'popup' && deger(pp) === 'videolu') ? '1' : ''; if (VV.value !== vv) { VV.value = vv; VV.dispatchEvent(new Event('change', { bubbles: true })); } }
      if (R && A) { /* rezervasyon: yalnız seçilen alanınkiler */
        var a1 = A.getAttribute('data-deger') || '', var_ = 0; suz(R, function(x){ var d = x.getAttribute('data-alan'), t = !x.getAttribute('data-deger') || !d || d === a1; if (t && x.getAttribute('data-deger')) var_++; return t; });
        var rs = secenek(R, R.getAttribute('data-deger') || ''); if (rs && rs.classList.contains('rk-uymaz')) { R._son = R.getAttribute('data-deger'); secimYaz(R, ''); } else if (!R.getAttribute('data-deger') && R._son) { var es = secenek(R, R._son); if (es && !es.classList.contains('rk-uymaz')) secimYaz(R, R._son); }
        var rh = R.closest('.frow').querySelector('[data-rk-rez]'); if (rh) rh.textContent = var_ ? rh.getAttribute('data-dolu') : rh.getAttribute('data-bos');
      }
      if (C && F.hasAttribute('data-rk-dugme-kurali')) {
        var kanal = /kanal/i.test(yazi(alan(F, 'reklam-veren'))), gt = deger(alan(F, 'gorsel-turu')), bek = kanal ? 'siparis' : gt === 'urun' ? 'incele' : 'kesfet', izin = [bek, 'tarif'].concat(kanal ? ['kesfet'] : []);
        if (gt || kanal) { suz(C, function(x){ return izin.indexOf(x.getAttribute('data-deger')) >= 0; }); if (C.getAttribute('data-deger') && izin.indexOf(C.getAttribute('data-deger')) < 0) secimYaz(C, bek); }
        if (H && !A.querySelector('[data-hedef]')) { var ct = C.getAttribute('data-deger'), hz = ct === 'kesfet' ? (kanal ? ['secki'] : ['secki', 'profil', 'dis']) : ct === 'tarif' ? ['tarif', 'secki'] : ['dis']; suz(H, function(x){ return hz.indexOf(x.getAttribute('data-deger')) >= 0; }); if (hz.indexOf(H.getAttribute('data-deger')) < 0) secimYaz(H, hz[0]); }
      }
      if (H && A && A.querySelector('[data-hedef]')) { /* hedefler alandan gelir (Gourmet) */
        var ho = secenek(A, A.getAttribute('data-deger') || ''), hl = ho && ho.getAttribute('data-hedef') ? ho.getAttribute('data-hedef').split('|') : null;
        suz(H, function(x){ return !hl || hl.indexOf(x.getAttribute('data-deger')) >= 0; }); if (hl && hl.indexOf(H.getAttribute('data-deger')) < 0) secimYaz(H, hl[0]);
      }
      is = false; if (window.kbKosulDegerlendir) window.kbKosulDegerlendir(document);
    }
    F.addEventListener('kb-secim', function(e){ var t = e.target; if (is) return; if ([A, B, G].indexOf(t) >= 0 || (t.getAttribute && ['reklam-veren', 'gorsel-turu', 'gorunum-orani', 'cta-tur', 'popup'].indexOf(t.getAttribute('data-alan-id')) >= 0)) hesapla(t); });
    setTimeout(function(){ $$('[data-rk-oranli]', F).forEach(function(x){ x._or = ''; }); hesapla(null); }, 0);
    var kirli0 = F.hasAttribute('data-kirli'); hesapla(null); setTimeout(function(){ if (window.kbKosulDegerlendir) window.kbKosulDegerlendir(document); }, 0); if (!kirli0) F.removeAttribute('data-kirli');
    F.kbReklam = { hesapla: hesapla };
  });

  /* ---------- görsel üstünde tek işaret ---------- */
  kur('[data-rk-konum]', function(K){
    var F = kapsam(K), X = alan(F, K.getAttribute('data-x')), Y = alan(F, K.getAttribute('data-y')), ad = K.getAttribute('data-ad') || 'İşaret'; if (!X || !Y) return;
    function sn(i, n){ return +(i.getAttribute(n) || (n === 'min' ? 0 : 100)); }
    K.classList.add('kns-alan', 'rk-konum'); if (K.getAttribute('data-gorsel')) K.style.backgroundImage = 'url("' + K.getAttribute('data-gorsel') + '")';
    K.style.aspectRatio = K.getAttribute('data-oran') || '3/2';
    var s = document.createElement('div'); s.className = 'rk-konum-sinir'; s.style.cssText = 'left:' + sn(X, 'min') + '%;right:' + (100 - sn(X, 'max')) + '%;top:' + sn(Y, 'min') + '%;bottom:' + (100 - sn(Y, 'max')) + '%'; K.appendChild(s);
    var n = document.createElement('button'); n.type = 'button'; n.className = 'kns-nokta'; n.innerHTML = ik(K.getAttribute('data-ikon') || 'fa-tag'); K.appendChild(n);
    function ciz(){ var x = X.value === '' ? 50 : +X.value, y = Y.value === '' ? 50 : +Y.value; n.style.left = x + '%'; n.style.top = y + '%'; n.setAttribute('aria-label', ad + ': yatay %' + x + ', dikey %' + y + '. Ok tuşlarıyla taşıyın.'); }
    function yaz(x, y){
      X.value = Math.round(Math.max(sn(X, 'min'), Math.min(sn(X, 'max'), x))); Y.value = Math.round(Math.max(sn(Y, 'min'), Math.min(sn(Y, 'max'), y)));
      [X, Y].forEach(function(i){ i.dispatchEvent(new Event('input', { bubbles: true })); }); X.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); ciz();
    }
    var tut = null;
    n.addEventListener('pointerdown', function(e){ tut = e.pointerId; n.setPointerCapture(tut); n.classList.add('is-tut'); n.focus(); e.preventDefault(); });
    n.addEventListener('pointermove', function(e){ if (tut === null) return; var r = K.getBoundingClientRect(); yaz((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function(o){ n.addEventListener(o, function(){ tut = null; n.classList.remove('is-tut'); }); });
    K.addEventListener('click', function(e){ if (e.target.closest('.kns-nokta')) return; var r = K.getBoundingClientRect(); yaz((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); n.focus(); });
    n.addEventListener('keydown', function(e){ var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); var k = e.shiftKey ? 5 : 1; yaz(+(X.value || 50) + d[0] * k, +(Y.value || 50) + d[1] * k); });
    [X, Y].forEach(function(i){ i.addEventListener('input', ciz); }); ciz();
  });

  /* ---------- önizleme ---------- */
  var ETK = 'Sponsorlu';
  function parlak(h){ var m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return null; var n = parseInt(m[1], 16), k = [n >> 16, n >> 8 & 255, n & 255].map(function(v){ v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * k[0] + .7152 * k[1] + .0722 * k[2]; }
  function yaziRenk(h){ var l = parlak(h); return l == null ? '' : (1.05 / (l + .05) >= 4.5 ? '#fff' : '#16181b'); }
  function noktalar(F){
    var K = $$('[data-rk-noktalar]', F).filter(function(e){ return !gizli(e); })[0]; if (!K) return [];
    var ol = +K.getAttribute('data-olcek') || 100;
    var sat = $$('tr[data-satir]', K).filter(function(t){ return !t.closest('template') && !t.hidden; });
    if (sat.length) return sat.map(function(t){ function d(a){ return t.getAttribute('data-deger-' + a) || ''; }
      var x = d('x') || d('x_binde'), y = d('y') || d('y_binde'), mx = d('mx') || d('mobil_x_binde'), my = d('my') || d('mobil_y_binde'); return { x: +x / ol * 100, y: +y / ol * 100, mx: (mx === '' ? +x : +mx) / ol * 100, my: (my === '' ? +y : +my) / ol * 100, ad: d('baslik') || d('etiket') || t.getAttribute('data-baslik') || '', alt: d('metin') || d('urun') || '' }; });
    return [];
  }
  function secenekler(F){
    var K = $$('[data-rk-secenekler]', F).filter(function(e){ return !gizli(e); })[0]; if (!K) return [];
    return $$('tr[data-satir]', K).filter(function(t){ return !t.closest('template') && !t.hidden; }).map(function(t){ return { ad: t.getAttribute('data-deger-metin') || t.getAttribute('data-baslik') || '', sonuc: t.getAttribute('data-deger-sonuc') || t.getAttribute('data-deger-sonuc_metni') || '', gorsel: t.getAttribute('data-deger-gorsel_url') || '', fiyat: t.getAttribute('data-deger-fiyat') || '', rozet: t.getAttribute('data-deger-rozet') || '', soru: t.getAttribute('data-deger-soru') || '', cevap: t.getAttribute('data-deger-secenekler') || '' }; });
  }
  var GORSEL = ['dikey-gorsel', 'gorsel'], DUGME = { kesfet: 'Keşfet', incele: 'İncele', siparis: 'Sipariş et', tarif: 'Tarifi gör' };
  function model(F){
    var tel = ilk(F, ['mobil-gorsel']), m = {
      tur: ilk(F, ['onizleme-turu', 'tur']) || 'native_strip', grup: ilk(F, ['grup']), gt: ilk(F, ['gorsel-turu']) || 'urun', masa: ilk(F, GORSEL), tel: tel,
      logo: ilk(F, ['logo']), amblem: ilk(F, ['amblem']), renk: ilk(F, ['birincil-renk', 'marka-rengi']), marka: ilk(F, ['marka']) || ilk(F, ['reklam-veren'], yazi).split(' · ')[0],
      ust: ilk(F, ['ust-satir']), baslik: ilk(F, ['baslik']), metin: ilk(F, ['kisa-metin', 'metin']), teklif: ilk(F, ['teklif-satiri', 'teklif']), toplam: ilk(F, ['toplam-satiri']), konum: ilk(F, ['konum']), foto: ($$('[data-rk-konum][data-gorsel]', F).filter(function(e){ return !gizli(e); })[0] || document.createElement('i')).getAttribute('data-gorsel') || '',
      dugme: ilk(F, ['dugme-metni', 'dugme']) || ilk(F, ['cta-tur'], yazi), popup: ilk(F, ['popup']), malzeme: ilk(F, ['malzeme'], yazi), editoryal: ilk(F, ['etiket-turu']) === 'editoryal',
      x: +(ilk(F, ['foto-x', 'firin-x']) || 50), y: +(ilk(F, ['foto-y', 'firin-y']) || 50), nokta: noktalar(F), sec: secenekler(F), sol: ilk(F, ['sol-etiket']), sag: ilk(F, ['sag-etiket']), soru: ilk(F, ['soru'])
    };
    var SR = $$('[data-rk-soru]', F).filter(function(e){ return !gizli(e); })[0]; /* soru soran kalıplar: önizleme ilk soruyu gösterir */
    if (SR) { m.soru = SR.getAttribute('data-rk-soru'); m.sec = SR.getAttribute('data-rk-secler').split('|').map(function(x){ return { ad: x, sonuc: '' }; }); } else if (m.sec.length && m.sec[0].cevap) { m.soru = m.sec[0].soru; m.sec = m.sec[0].cevap.split('|').map(function(x){ return { ad: x, sonuc: '' }; }); }
    m.kaydir = ilk(F, ['kaydirici']); m.oran = ilk(F, ['gorunum-orani']); if (m.gt === 'duz') m.masa = m.tel = '';
    var A = alan(F, 'alan'), o = A && secenek(A, A.getAttribute('data-deger') || ''); m.ob = o && o.getAttribute('data-ob') || ''; m.om = o && o.getAttribute('data-om') || ''; m.cizim = o && o.getAttribute('data-cizim') || '';
    if (m.cizim && m.tur === o.getAttribute('data-bicim') && !o.classList.contains('rk-uymaz')) m.tur = m.cizim;
    return m;
  }
  function img(u, cls, bos){ return u ? '<span class="' + cls + '" style="background-image:url(&quot;' + esc(u) + '&quot;)"></span>' : '<span class="' + cls + ' is-bos">' + ik(bos || 'fa-image') + '</span>'; }
  function etk(m){ return m.editoryal ? '' : '<span class="rkp-etk">' + ETK + '</span>'; }
  function logo(m){ return m.logo ? img(m.logo, 'rkp-logo') : '<span class="rkp-logo is-yazi">' + esc(m.marka || 'Marka') + '</span>'; }
  function dg(m){ return m.dugme ? '<span class="rkp-dg">' + esc(m.dugme) + ik('fa-arrow-right') + '</span>' : ''; }
  function yz(m, kisa){ return '<span class="rkp-yazi">' + (m.ust ? '<small>' + esc(m.ust) + '</small>' : '') + '<b>' + esc(m.baslik || 'Başlık') + '</b>' + (m.metin && !kisa ? '<span>' + esc(m.metin) + '</span>' : '') + (m.teklif && !kisa ? '<em>' + ik('fa-tag') + esc(m.teklif) + '</em>' : '') + '</span>'; }
  function zemin(m){ var r = /^#[0-9a-f]{6}$/i.test(m.renk) ? m.renk : ''; return r ? ' style="--rk-r:' + r + ';--rk-y:' + yaziRenk(r) + '"' : ''; }
  var KALIP = {
    serit: function(m, g, t, h){ return '<div class="rkp rkp-serit' + (m.gt === 'sahne' && g ? ' is-sahne' : '') + '" style="height:' + h + 'px"><div class="rkp-ic"' + zemin(m) + '>' + (m.gt === 'sahne' && g ? img(g, 'rkp-sahne') : m.gt === 'duz' ? '' : img(g, 'rkp-urun')) + (t ? '' : logo(m)) + yz(m, h < 80) + (t && h < 80 ? '<span class="rkp-ok">' + ik('fa-arrow-right') + '</span>' : dg(m)) + etk(m) + '</div></div>'; },
    rect: function(m, g, t, v){ return '<div class="rkp rkp-rect"' + zemin(m) + '><span class="rkp-medya">' + (m.gt === 'duz' ? '<span class="rkp-duz">' + logo(m) + '</span>' : img(g, 'rkp-dolu' + (m.gt === 'urun' && !v ? ' is-urun' : ''))) + (v ? '<span class="rkp-oynat">' + ik('fa-play') + '</span>' : '') + etk(m) + '</span><span class="rkp-alt"><small>' + esc(m.marka) + '</small>' + yz(m) + dg(m) + '</span></div>'; },
    pano: function(m, g, t){ return '<div class="rkp rkp-pano"' + zemin(m) + '>' + (m.gt === 'sahne' && g ? img(g, 'rkp-sahne') : m.gt === 'duz' ? '' : img(g, 'rkp-urun')) + '<span class="rkp-pano-yz">' + logo(m) + yz(m) + dg(m) + '</span>' + etk(m) + '</div>'; },
    kart: function(m, g){ return '<div class="rkp rkp-kart"><span class="rkp-medya">' + img(g, 'rkp-dolu') + etk(m) + '</span><span class="rkp-alt"><small>' + esc(m.marka) + '</small>' + yz(m) + (m.konum ? '<small>' + ik('fa-location-dot') + ' ' + esc(m.konum) + '</small>' : '') + (m.konum ? dg(m) : '') + '</span></div>'; },
    kare: function(m, g){ return '<div class="rkp rkp-kare"><span class="rkp-medya">' + img(g, 'rkp-dolu' + (m.gt === 'urun' ? ' is-urun' : '')) + etk(m) + '</span><b>' + esc(m.baslik || m.marka || 'Başlık') + '</b></div>'; },
    sef: function(m){ return '<div class="rkp rkp-sef"' + zemin(m) + '>' + (m.logo ? img(m.logo, 'rkp-yuz') : '<span class="rkp-yuz is-bos">' + esc((m.marka || 'M').charAt(0)) + '</span>') + '<b>' + esc(m.baslik || m.marka || 'Marka') + '</b><small>' + ETK + '</small>' + dg(m) + '</div>'; },
    satir: function(m, g){ return '<div class="rkp rkp-satir"><span class="rkp-madde">' + ik('fa-circle-check') + esc(m.malzeme || 'Malzeme') + '</span><span class="rkp-ortak">' + (m.amblem || m.logo ? img(m.amblem || m.logo, 'rkp-amblem') : g ? img(g, 'rkp-amblem') : '') + '<b>' + esc(m.baslik || m.marka || 'Marka') + '</b><small>' + ETK + '</small>' + (m.dugme ? '<a>' + esc(m.dugme) + '</a>' : '') + '</span></div>'; },
    etiket: function(m){ return '<div class="rkp rkp-foto">' + (m.foto ? img(m.foto, 'rkp-dolu') : '<span class="rkp-dolu rkp-sayfa-foto">' + ik('fa-image') + '</span>') + '<span class="rkp-balon" style="left:' + m.x + '%;top:' + m.y + '%">' + (m.amblem || m.logo ? img(m.amblem || m.logo, 'rkp-amblem') : ik('fa-tag')) + '<b>' + esc(m.malzeme || m.marka || 'Ürün') + '</b>' + (m.editoryal ? '' : '<small>' + ETK + '</small>') + '</span></div>'; },
    hap: function(m){ return '<div class="rkp rkp-hap">' + (m.logo || m.amblem ? img(m.logo || m.amblem, 'rkp-amblem') : '') + '<small>' + ETK + '</small><b>' + esc(m.marka || 'Marka') + '</b>' + (m.baslik ? '<span>' + esc(m.baslik) + '</span>' : '') + '</div>'; },
    dugme: function(m){ return '<div class="rkp rkp-dugme"' + zemin(m) + '>' + (m.logo || m.amblem ? img(m.logo || m.amblem, 'rkp-amblem') : '') + '<b>' + esc(m.baslik || m.marka || 'Marka') + '</b><small>' + ETK + '</small></div>'; },
    yan: function(m, g){ return '<div class="rkp rkp-yan"' + zemin(m) + '>' + etk(m) + logo(m) + (m.gt === 'duz' ? '' : img(g, 'rkp-dolu')) + yz(m) + dg(m) + '</div>'; },
    popup: function(m, g){ return '<div class="rkp rkp-popup"' + zemin(m) + '><span class="rkp-x">' + ik('fa-xmark') + '</span><span class="rkp-medya">' + (m.gt === 'duz' ? '<span class="rkp-duz">' + logo(m) + '</span>' : img(g, 'rkp-dolu')) + (m.popup === 'videolu' ? '<span class="rkp-oynat">' + ik('fa-play') + '</span>' : '') + etk(m) + '</span><span class="rkp-alt">' + logo(m) + yz(m) + dg(m) + '</span></div>'; },
    kisa: function(m, g){ return '<div class="rkp rkp-kisa"' + zemin(m) + '>' + img(g, 'rkp-dolu') + etk(m) + '<span class="rkp-alt">' + logo(m) + yz(m) + dg(m) + '</span></div>'; },
    pin: function(m, g){ return '<div class="rkp rkp-pin"><span class="rkp-medya"><span class="rkp-dolu rkp-koyu"></span><span class="rkp-oynat">' + ik('fa-play') + '</span></span><span class="rkp-pin-ic"' + zemin(m) + '>' + img(g || m.logo, 'rkp-amblem') + yz(m, true) + '<small>' + ETK + '</small>' + dg(m) + '</span></div>'; },
    noktali: function(m, g, t){ return '<div class="rkp rkp-noktali"' + zemin(m) + '><span class="rkp-medya"' + (/^\d+\/\d+$/.test(m.oran || '') ? ' style="aspect-ratio:' + m.oran + '"' : '') + '>' + img(g, 'rkp-dolu') + etk(m) + m.nokta.map(function(n, i){ return '<button type="button" class="rkp-nokta" data-rkp-nokta="' + i + '" style="left:' + (t ? n.mx : n.x) + '%;top:' + (t ? n.my : n.y) + '%" aria-label="' + esc(n.ad || (i + 1) + '. nokta') + '">' + (i + 1) + '</button>'; }).join('') + '<span class="rkp-nokta-kart" hidden></span></span><span class="rkp-alt"><small>' + esc(m.marka) + '</small>' + yz(m) + (m.toplam ? '<strong>' + esc(m.toplam) + '</strong>' : '') + dg(m) + '</span></div>'; },
    secici: function(m, g){ return '<div class="rkp rkp-secici"' + zemin(m) + '>' + (g ? img(g, 'rkp-dolu') : '') + '<span class="rkp-alt">' + etk(m) + yz(m) + (m.soru ? '<b class="rkp-soru">' + esc(m.soru) + '</b>' : '') + '<span class="rkp-secler">' + (m.sec.length ? m.sec : [{ ad: 'Seçenek 1' }, { ad: 'Seçenek 2' }]).map(function(s, i){ return '<button type="button" data-rkp-sec="' + i + '">' + esc(s.ad) + '</button>'; }).join('') + '</span><span class="rkp-sonuc" hidden></span>' + dg(m) + '</span></div>'; },
    vitrin: function(m){ var u = m.nokta.length ? m.nokta : m.sec.length ? m.sec : [{ ad: 'Ürün 1' }, { ad: 'Ürün 2' }, { ad: 'Ürün 3' }]; return '<div class="rkp rkp-vitrin">' + etk(m) + yz(m) + '<span class="rkp-ray">' + u.map(function(n){ return '<span class="rkp-urun-kart">' + img(n.gorsel, 'rkp-dolu') + (n.rozet ? '<i class="rkp-rozet">' + esc(n.rozet) + '</i>' : '') + '<b>' + esc(n.ad) + '</b>' + (n.fiyat ? '<small>' + esc(/^\d+$/.test(n.fiyat) ? n.fiyat.replace(/\B(?=(\d{3})+$)/g, '.') + ' TL' : n.fiyat) + '</small>' : '') + '</span>'; }).join('') + '</span>' + dg(m) + '</div>'; },
    oncesi: function(m, g){ return '<div class="rkp rkp-oncesi"' + zemin(m) + '><span class="rkp-medya" style="--rk-k:' + (parseInt(m.kaydir || m.x, 10) || 50) + '%">' + img(g, 'rkp-dolu') + '<span class="rkp-perde"></span><span class="rkp-uc is-sol">' + esc(m.sol || 'Önce') + '</span><span class="rkp-uc is-sag">' + esc(m.sag || 'Sonra') + '</span><input type="range" min="0" max="100" value="' + (parseInt(m.kaydir || m.x, 10) || 50) + '" aria-label="Karşılaştırma kaydırıcısı" data-rkp-kaydir>' + etk(m) + '</span><span class="rkp-alt">' + yz(m) + dg(m) + '</span></div>'; },
    durak: function(m, g){ return '<div class="rkp rkp-durak"><span class="rkp-harita"><i class="fa-solid fa-route" aria-hidden="true"></i></span><span class="rkp-durak-kart"' + zemin(m) + '>' + img(g || m.logo, 'rkp-amblem') + yz(m) + etk(m) + dg(m) + '</span></div>'; }
  };
  /* kalıp → [çizim, telefon yüksekliği, masaüstü yüksekliği, masaüstü kolonu, yer] */
  var TUR = {
    native_strip: ['serit', 96, 120], leaderboard: ['serit', 100, 90], native_week: ['serit', 96, 120], cook_strip: ['serit', 64, 72], native_module: ['serit', 96, 120], altbar: ['serit', 64, 72, 0, 'alt'],
    native_rectangle: ['rect', 0, 0, 360], native_panel: ['rect', 0, 0, 560], native_ingredient: ['satir', 0, 0, 420], native_showcase: ['pano', 224, 224], native_recipe: ['kart', 0, 0, 280], native_ingredient_card: ['kart', 0, 0, 240], native_fridge: ['kart', 0, 0, 280],
    native_category: ['kare', 0, 0, 200], native_menu: ['kare', 0, 0, 200], native_chef: ['sef', 0, 0, 220], ingredient_sponsor: ['satir', 0, 0, 460], photo_tag: ['etiket', 0, 0, 640], klinik_koridor: ['etiket', 0, 0, 760],
    native_signature: ['hap', 0, 0, 420], native_filter: ['hap', 0, 0, 420], native_theme: ['hap', 0, 0, 420], native_partner: ['dugme', 0, 0, 260], list_partner: ['dugme', 0, 0, 260], partner_button: ['dugme', 0, 0, 260],
    side: ['yan', 0, 0, 120, 'yan'], popup: ['popup', 0, 0, 480, 'orta'], video: ['rect', 0, 0, 480], native_video: ['rect', 0, 0, 480], native_short: ['kisa', 0, 0, 360], video_pin: ['pin', 0, 0, 640],
    standart: ['serit', 100, 120], native: ['kart', 0, 0, 320], creative: ['rect', 0, 0, 420], secici: ['secici', 0, 0, 560], oneri_araci: ['secici', 0, 0, 560], noktali_gorsel: ['noktali', 0, 0, 640], rota: ['durak', 0, 0, 640],
    kombin: ['noktali', 0, 0, 720], bulucu: ['secici', 0, 0, 560], plan: ['secici', 0, 0, 560], vitrin: ['vitrin', 0, 0, 900], oncesi: ['oncesi', 0, 0, 640], salon: ['kart', 0, 0, 420]
  };
  function sayfa(m, tel, kolon){
    var t = TUR[m.tur] || TUR.native_strip, g = tel ? m.tel || m.masa : m.masa || m.tel, h = t[tel ? 1 : 2], bo = m.tur === 'leaderboard' && /(\d{2,4})×(\d{2,4})/.exec(tel ? m.om : m.ob); if (bo) { h = +bo[2]; t = [t[0], h, h, +bo[1]]; } var ic = KALIP[t[0]](m, g, tel, /serit/.test(t[0]) ? h : /^(native_)?video$/.test(m.tur));
    var en = tel ? '' : t[3] ? 'width:' + Math.min(t[3], kolon) + 'px;max-width:100%' : '', yok = m.tur === 'side' && tel;
    var sat = '<span class="rk-sahte"></span><span class="rk-sahte is-kisa"></span>';
    if (yok) return '<div class="rk-sayfa">' + sat + '<p class="rk-yok">Dikey reklam telefonda gösterilmez.</p>' + sat + '</div>';
    if (t[4] === 'alt') return '<div class="rk-sayfa is-alt">' + sat + '<span class="rk-sahte is-blok"></span>' + sat + '<div class="rk-yer">' + ic + '</div></div>';
    if (t[4] === 'orta') return '<div class="rk-sayfa is-orta' + (tel ? ' is-telefon' : '') + '">' + sat + '<span class="rk-sahte is-blok"></span>' + sat + '<div class="rk-perde"><div class="rk-yer" style="' + en + '">' + ic + '</div></div></div>';
    if (t[4] === 'yan') return '<div class="rk-sayfa is-yan"><div>' + sat + '<span class="rk-sahte is-blok"></span>' + sat + '</div><div class="rk-yer" style="' + en + '">' + ic + '</div></div>';
    if (m.tur === 'native_short') return '<div class="rk-sayfa is-tam"><div class="rk-yer" style="' + en + '">' + ic + '</div></div>';
    return '<div class="rk-sayfa">' + sat + '<div class="rk-yer" style="' + en + '">' + ic + '</div>' + sat + '</div>';
  }
  function olcuYaz(m, tel, F){
    var A = alan(F, 'alan'), o = A && secenek(A, A.getAttribute('data-deger') || ''), d = o && o.getAttribute(tel ? 'data-om' : 'data-ob'); if (d) return d;
    var t = TUR[m.tur] || [], h = t[tel ? 1 : 2]; return h ? 'Kolon × ' + h + ' px' : t[3] && !tel ? t[3] + ' px genişlik' : 'Kolon genişliği';
  }
  function etkilesim(K, F){ /* önizlemede nokta, seçenek ve kaydırıcı denenebilir */
    K.addEventListener('click', function(e){
      var n = e.target.closest('[data-rkp-nokta]'), s = e.target.closest('[data-rkp-sec]'), m;
      if (n) { m = model(F); var c = n.parentNode.querySelector('.rkp-nokta-kart'), p = m.nokta[+n.getAttribute('data-rkp-nokta')], ac = c.hidden || c._n !== n; $$('.rkp-nokta', n.parentNode).forEach(function(x){ x.classList.toggle('is-on', ac && x === n); }); c.hidden = !ac; c._n = n; if (p) c.innerHTML = '<b>' + esc(p.ad || 'Nokta') + '</b>' + (p.alt ? '<span>' + esc(p.alt) + '</span>' : ''); }
      if (s) { m = model(F); var q = s.closest('.rkp').querySelector('.rkp-sonuc'), v = m.sec[+s.getAttribute('data-rkp-sec')]; $$('[data-rkp-sec]', s.parentNode).forEach(function(x){ x.classList.toggle('is-on', x === s); }); q.hidden = !(v && v.sonuc); q.textContent = v && v.sonuc || ''; }
    });
    K.addEventListener('input', function(e){ if (e.target.matches('[data-rkp-kaydir]')) { e.stopPropagation(); e.target.parentNode.style.setProperty('--rk-k', e.target.value + '%'); } });
  }
  kur('[data-rk-onizleme]', function(K){
    var F = document.querySelector(K.getAttribute('data-rk-onizleme') || '[data-rk-kreatif]'), c = 'telefon', bekle = 0; if (!F) return;
    K.classList.add('rk-onizleme');
    K.innerHTML = '<div class="rk-on-bas"><h2>' + ik('fa-eye') + 'Önizleme</h2><div class="rk-cihaz" role="group" aria-label="Önizleme cihazı"><button type="button" data-cihaz="telefon" class="is-on" aria-pressed="true">Telefon</button><button type="button" data-cihaz="masaustu" aria-pressed="false">Masaüstü</button></div></div>'
      + '<div class="rk-sahne"><div class="rk-olcek"></div></div><div class="rk-on-alt"><span class="fhint" data-olcu-yazi></span><button type="button" class="btn btn-ghost btn-sm" data-rk-buyut>' + ik('fa-up-right-and-down-left-from-center') + 'Gerçek Ölçü</button></div>';
    var S = K.querySelector('.rk-sahne'), O = K.querySelector('.rk-olcek');
    function ciz(){
      clearTimeout(bekle); bekle = 0; var m = model(F), tel = c === 'telefon', w = tel ? 390 : 1100, k = Math.min(1, S.clientWidth / w) || .7;
      O.className = 'rk-olcek is-' + c; O.style.width = w + 'px'; O.innerHTML = sayfa(m, tel, 1040); O.style.transform = k < 1 ? 'scale(' + k + ')' : ''; O.style.setProperty('--rk-k', k); S.style.height = Math.ceil(O.offsetHeight * k) + 'px'; O.style.marginLeft = k === 1 ? Math.max(0, (S.clientWidth - w) / 2) + 'px' : '';
      K.querySelector('[data-olcu-yazi]').textContent = olcuYaz(m, tel, F); K.setAttribute('data-tur', m.tur);
    }
    function planla(){ if (!bekle) bekle = setTimeout(ciz, 60); }
    K.addEventListener('click', function(e){
      var b = e.target.closest('[data-cihaz]'); if (b) { c = b.getAttribute('data-cihaz'); $$('[data-cihaz]', K).forEach(function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); ciz(); }
      if (e.target.closest('[data-rk-buyut]')) buyut(F, e.target.closest('button'));
    });
    etkilesim(S, F);
    ['input', 'change', 'kb-secim', 'kb-degisti', 'kb-sira', 'kb-blok'].forEach(function(o){ F.addEventListener(o, planla); }); document.addEventListener('kb-liste-yenile', planla, true);
    if (window.ResizeObserver) { var gw = 0; new ResizeObserver(function(){ if (S.clientWidth !== gw) { gw = S.clientWidth; planla(); } }).observe(S); }
    ciz(); setTimeout(ciz, 120); K.kbCiz = ciz;
  });
  function buyut(F, donus){
    var m = model(F), ov = document.createElement('div'), tam = /^side$/.test(m.tur); ov.className = 'ft-pencere-ov rk-buyuk-ov';
    ov.innerHTML = '<div class="ft-pencere rk-buyuk" role="dialog" aria-modal="true" aria-label="Gerçek ölçüde önizleme"><div class="kb-kap-bas"><div><h2>Gerçek Ölçüde Önizleme</h2></div><button type="button" class="kb-kapat" data-x aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="kb-kap-govde"><section><h3>Masaüstü <span>' + esc(olcuYaz(m, false, F)) + '</span></h3><div class="rk-cerceve">' + sayfa(m, false, 1200) + '</div></section><section><h3>Telefon <span>' + esc(olcuYaz(m, true, F)) + '</span></h3><div class="rk-cerceve is-telefon">' + sayfa(m, true, 358) + '</div></section></div></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden'; etkilesim(ov, F);
    function kapat(){ ov.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', tus, true); if (donus) donus.focus(); }
    function tus(e){ if (e.key === 'Escape') { e.stopPropagation(); kapat(); } else if (e.key === 'Tab') { var f = $$('button,input', ov), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    document.addEventListener('keydown', tus, true); ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('[data-x]')) kapat(); }); ov.querySelector('[data-x]').focus();
  }
  /* ---------- paket satırları: [data-rk-paket-satirlari="<paket listesinin data-satir-form'u>"] ----------
     Her paket satışının kalemi bir satırdır; noktaları yazılıysa nokta başına. Durum kampanyanın durumundan gelir; Durdur onay ister, satır gerekçesiyle kayda düşer. */
  kur('[data-rk-paket-satirlari]', function(K){
    var D = {}, L = document.querySelector('[data-satir-form="' + K.getAttribute('data-rk-paket-satirlari') + '"]'); if (!L) return;
    K.innerHTML = '<p class="fhint">Durdurulan satır yayından düşer, tutar değişmez. Yer dolmuşsa yeniden açılmaz.</p><div class="ptable-wrap rk-yigin"><table class="ptable"><thead><tr><th class="kb-ana">Satır</th><th>Durum</th><th><span class="sr-only">İşlem</span></th></tr></thead><tbody></tbody></table></div>'
      + '<div class="form-grid kb-iki-sutun" data-rk-ps-ger><div class="frow kb-tam"><label for="rkPsGerekce">Satır gerekçesi</label><input class="finput" id="rkPsGerekce" type="text" maxlength="190"><span class="fhint">Durdurma ve devam ettirme bu gerekçeyle kayda düşer.</span></div></div>';
    var tb = K.querySelector('tbody'), hc = function(r, a){ var h = r.querySelector('[data-hucre="' + a + '"]'); h = h ? h.textContent.trim() : ''; return h === '—' ? '' : h; };
    function ciz(){
      var ds = deger(document.querySelector('.kb-secim[data-alan-id="durum"]')), R = [];
      $$('tbody[data-satirlar] tr[data-satir]', L).forEach(function(r){
        if (r.hidden && r.getAttribute('data-satir') === 'ornek' || r.getAttribute('data-durum') === 'cop') return;
        var ad = hc(r, 'paket'); if (!ad) return; var alt = [hc(r, 'konum'), hc(r, 'sure')].filter(Boolean).join(' · '), n = (r.getAttribute('data-deger-noktalar') || '').split(/\s*[,|]\s*/).filter(Boolean);
        (n.length ? n : ['']).forEach(function(x){ R.push({ k: r.getAttribute('data-satir') + '/' + x, ad: x || ad, alt: (x ? [ad, alt] : [alt]).filter(Boolean).join(' · ') }); });
      });
      K.querySelector('[data-rk-ps-ger]').hidden = !R.length; K.querySelector('thead').hidden = !R.length;
      tb.innerHTML = R.map(function(x){
        var dur = D[x.k], ac = /^(planlandi|yayinda)$/.test(ds), p = dur ? ['off', 'Durduruldu'] : ds === 'yayinda' ? ['ok', 'Yayında'] : ds === 'planlandi' ? ['info', 'Planlandı'] : ['off', 'Taslak'], n = 'Satır kampanyanın onayıyla planlanır';
        return '<tr data-rk-ps="' + esc(x.k) + '"><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name">' + esc(x.ad) + '</div><div class="rcp-by">' + esc(x.alt) + '</div></div></div></td><td><span class="pstat ' + p[0] + '">' + p[1] + '</span></td><td><button type="button" class="btn btn-ghost btn-sm"' + (ac ? '' : ' disabled title="' + n + '"') + '>' + ik(dur ? 'fa-play' : 'fa-pause') + (dur ? 'Devam Ettir' : 'Durdur') + '</button></td></tr>';
      }).join('') || '<tr><td colspan="3"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-inbox') + '</div><p>Paket eklenince satırları burada görünür.</p></div></td></tr>';
    }
    tb.addEventListener('click', function(e){
      var b = e.target.closest('button'), tr = b && b.closest('[data-rk-ps]'); if (!tr || b.disabled) return; var k = tr.getAttribute('data-rk-ps'), ad = tr.querySelector('.rcp-name').textContent;
      function yap(v, m){ if (v) D[k] = 1; else delete D[k]; ciz(); if (window.kbBildir) window.kbBildir(ad + m); }
      if (D[k]) return yap(0, ' devam ettirildi');
      window.kbOnay({ tehlike: true, baslik: ad + ' durdurulsun mu?', metin: 'Satır yayından düşer ve yerini bırakır; tutar değişmez.', evet: 'Durdur', evetIs: function(){ yap(1, ' durduruldu'); } });
    });
    document.addEventListener('kb-liste-yenile', function(){ setTimeout(ciz, 0); }, true); document.addEventListener('kb-secim', function(e){ if (e.target.getAttribute && e.target.getAttribute('data-alan-id') === 'durum') setTimeout(ciz, 0); }); ciz();
  });
  /* satır menüsünden durum: <button data-durum-icin="acik" data-rk-durum-yap="kilitli" data-rozet="Kilitli" data-rozet-sinif="info" data-soru="Dönem kilitlensin mi?" data-soru-alt="…" data-bildirim="Dönem kilitlendi"> */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-rk-durum-yap]'), m = b && b.closest('.kb-diger-menu'), tr = m && m._satir; if (!tr) return; m.classList.remove('open');
    function yap(){
      var p = tr.querySelector('.pstat'), es = [tr.getAttribute('data-durum'), p.className, p.textContent]; function yaz(d, c, t){ tr.setAttribute('data-durum', d); if (tr.hasAttribute('data-dr')) tr.setAttribute('data-dr', d); p.className = c; p.textContent = t; tr.closest('[data-liste]').dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
      yaz(b.getAttribute('data-rk-durum-yap'), 'pstat ' + (b.getAttribute('data-rozet-sinif') || 'off'), b.getAttribute('data-rozet')); if (window.kbBildir) window.kbBildir((tr.getAttribute('data-baslik') || '') + ': ' + b.getAttribute('data-bildirim'), function(){ yaz(es[0], es[1], es[2]); });
    }
    if (b.hasAttribute('data-soru')) window.kbOnay({ tehlike: true, baslik: b.getAttribute('data-soru'), metin: b.getAttribute('data-soru-alt') || '', evet: b.getAttribute('data-evet') || 'Evet', evetIs: yap }); else yap();
  });

  /* ---------- listeden seçimle gelen yeni kayıt: ?yeni=1&tur=tarif → [data-rk-urlden="tur"] ---------- */
  var UP = new URLSearchParams(location.search);
  if (UP.get('yeni') === '1') $$('.kb-secim[data-rk-urlden]').forEach(function(S){ var v = UP.get(S.getAttribute('data-rk-urlden')); if (v && secenek(S, v)) setTimeout(function(){ secimYaz(S, v); degisti(S); }, 0); });
  window.kbReklam = { model: model, turler: Object.keys(TUR) };
})();
