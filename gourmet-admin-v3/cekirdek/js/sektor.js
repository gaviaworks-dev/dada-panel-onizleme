/* Reklam sektörleri (Fit, Gastro, Gourmet, Diet) · veri: veri/reklam-sektorler.js (window.KB_SEKTOR)
   Kural canlıdaki RezervasyonKurallari ile aynıdır: üst sektör de sayılır, en katı işaret kazanır (serbest < kısıtlı < yasak).
   1) Reklam veren formu   .kb-secim[data-alan-id="sektor"]  seçenekler sektör listesinden, aramalı ve zorunlu.
   2) Kreatif ve kampanya  seçili reklam verenin sektörü: kısıtlı → uyarı, kaydedince durum kreatifte "İncelemede", kampanyada "Onay bekliyor"; yasak → kaydedilemez; serbest → hiçbir şey.
   3) Sektör listesi       marka sayısı reklam verenlerden sayılır, tıklanınca Reklam Verenler o sektörle süzülü açılır.
   v3.js ve reklam-marka.js'ten sonra bağlanır. */
(function(){
  'use strict'; var V = window.KB_SEKTOR; if (!V || window.kbSektorKuruldu) return; window.kbSektorKuruldu = true;
  var q = new URLSearchParams(location.search), YENI = q.get('yeni') === '1', KID = q.get('id'), SIRA = { serbest: 0, kisitli: 1, yasak: 2 }, AD = { kisitli: 'Kısıtlı', yasak: 'Yasak' };
  var KOK = ((document.currentScript || {}).src || '').split('?')[0].replace(/cekirdek\/js\/[^\/]*$/, '');
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kucuk(s){ return tz(s).toLocaleLowerCase('tr'); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ik(i){ return '<i class="fa-solid ' + i + '" aria-hidden="true"></i>'; }
  function sektor(id){ return V.sektorler.filter(function(s){ return s.id === id; })[0] || null; }
  function sektorKayit(id){ return V.sektorler.filter(function(s){ return s.id === id || s.kayit === id; })[0] || null; }
  function sektorAd(ad){ ad = kucuk(ad).replace(/ · (kısıtlı|yasak)$/, ''); return V.sektorler.filter(function(s){ return kucuk(s.ad) === ad; })[0] || null; }
  function verenAd(ad){ ad = kucuk(ad); return V.verenler.filter(function(v){ return kucuk(v.ad) === ad; })[0] || null; }
  /* en katı işaret: sektörün kendisi ve üstleri */
  function kural(s){ var en = s; for (var i = 0; s && i < 5; i++, s = sektor(s.ust)) if (SIRA[s.durum] > SIRA[en.durum]) en = s; return en; }
  function markalar(s){ return V.verenler.filter(function(v){ return v.sektor === s.id; }); }
  function suzAdres(s){ return KOK + V.liste + encodeURIComponent(s.suz); }
  function sayi(s){ var n = markalar(s).length; return n ? '<a class="kb-kisa" href="' + esc(suzAdres(s)) + '" title="Bu sektördeki reklam verenler">' + n + ' marka</a>' : '<span class="kb-kisa">Yok</span>'; }

  /* ---------- 3) sektör listesi, sektör formu ve önizleme pencereleri ---------- */
  $$('[data-liste]#rkSektorler').forEach(function(L){
    var bas = $$('thead th', L), i = bas.findIndex(function(t){ return tz(t.textContent) === 'Marka'; }); if (i < 0) return;
    $$('tbody tr[data-satir]', L).forEach(function(r){ var s = sektorKayit(r.getAttribute('data-satir')) || sektorAd(r.getAttribute('data-baslik')); if (s && r.cells[i]) r.cells[i].innerHTML = sayi(s); });
  });
  /* iki liste aynı sayfadaysa (Diet) reklam veren süzgeci sektör listesini boşaltmasın */
  (function(){
    var L = $('#rkSektorler'), anahtar = V.liste.split('?suz-')[1].split('=')[0];
    if (L && $('#rkVerenler') && q.get('suz-' + anahtar)) setTimeout(function(){ if (L._kbGez) L._kbGez(anahtar, ''); }, 30);
  })();
  $$('template[id*="-sektor-"]').forEach(function(t){
    var s = sektorKayit(t.id.split('-sektor-')[1]), dt = s && $$('dt', t.content).filter(function(d){ return tz(d.textContent) === 'Markalar'; })[0], dd = dt && dt.nextElementSibling; if (!dd) return;
    var M = markalar(s); dd.innerHTML = (M.length ? M.length + ' marka' : 'Yok') + M.slice(0, 3).map(function(m){ return m.ad; }).concat(M.length > 3 ? ['ve ' + (M.length - 3) + ' daha'] : []).map(function(a){ return '<small style="display:block;font-weight:400;color:var(--muted);margin-top:2px">' + esc(a) + '</small>'; }).join('');
  });
  (function(){
    var ad = $('[data-form] [data-alan-id="sektor-adi"], main[data-rk-kayit="sektor"] [data-alan-id="ad"]'); if (!ad || YENI) return;
    var s = (KID && sektorKayit(KID)) || sektorAd(ad.value); if (!s) return;
    var dt = $$('main dt').filter(function(d){ return tz(d.textContent) === 'Bu sektördeki marka'; })[0], g = $('main[data-rk-kayit="sektor"] input[data-alan-id="marka"]'), n = markalar(s).length;
    if (dt) dt.nextElementSibling.innerHTML = sayi(s).replace(' class="kb-kisa"', ''); if (g) g.value = n ? n + ' marka' : 'Yok';
  })();

  /* ---------- 1) reklam veren formu ---------- */
  function secimYaz(sc, b, sessiz){ /* seçimi kullanıcı seçmiş gibi yazar */
    sc.setAttribute('data-deger', b ? b.getAttribute('data-deger') : ''); sc.classList.toggle('is-dolu', !!b); (sc._skL || sc.querySelector('.kb-secim-liste')).querySelectorAll('button[data-deger]').forEach(function(x){ x.classList.toggle('is-sec', x === b); });
    $('.ks-deger', sc).textContent = b ? b.getAttribute('data-ad') : sc.getAttribute('data-bos') || 'Seçin'; if (!sessiz) sc.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: sc.getAttribute('data-deger') } }));
  }
  (function(){
    var sc = $('[data-form] .kb-secim[data-alan-id="sektor"]'); if (!sc) return;
    var adEl = $('[data-form] [data-alan-id="marka-adi"]'), v = YENI ? null : V.verenler.filter(function(x){ return KID && (x.id === KID || x.kayit === KID); })[0] || (!KID && adEl && verenAd(adEl.value)) || null;
    var s = YENI ? null : v ? sektor(v.sektor) : sektorAd($('.ks-deger', sc).textContent), id = 'skSektor', r = sc.closest('.frow'), l = $('.flabel, label', r), y = sc.cloneNode(false);
    y.removeAttribute('data-kuruldu'); y.setAttribute('data-deger', s ? s.id : ''); y.setAttribute('data-yeni-deger', ''); y.setAttribute('data-bos', 'Sektör seçin'); y.setAttribute('data-zorunlu', ''); y.setAttribute('data-zorunlu-metin', 'Sektör zorunlu.'); y.classList.toggle('is-dolu', !!s);
    y.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox" aria-label="Sektör"><span class="ks-deger">' + esc(s ? s.ad : 'Sektör seçin') + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-ara">' + ik('fa-magnifying-glass') + '<input type="search" placeholder="Ara" aria-label="Sektörlerde ara" autocomplete="off"></div><div class="kb-secim-liste" role="listbox">'
      + V.sektorler.map(function(x){ var k = AD[kural(x).durum]; return '<button type="button" data-deger="' + esc(x.id) + '" data-ad="' + esc(x.ad) + '"' + (x === s ? ' class="is-sec"' : '') + '>' + esc(x.ad) + (k ? ' · ' + k : '') + '</button>'; }).join('') + '</div><p class="kb-secim-bos" hidden>Eşleşen sektör yok</p></div>';
    sc.replaceWith(y); window.kbSecimKur(r);
    if (l && !$('.zorunlu', l)) l.insertAdjacentHTML('beforeend', ' <span class="zorunlu">*</span>');
    if (!$('.ferr', r)) r.insertAdjacentHTML('beforeend', '<div class="ferr">' + ik('fa-circle-exclamation') + '<span>Sektör zorunlu.</span></div>');
    var h = $('.fhint', r); if (!h) { h = document.createElement('span'); h.className = 'fhint'; y.insertAdjacentElement('afterend', h); } var ilk = h.textContent;
    function not(){ var x = sektor(y.getAttribute('data-deger')), k = x && kural(x).durum;
      h.textContent = k === 'yasak' ? 'Yasak: bu marka için reklam kaydedilemez.' : k === 'kisitli' ? 'Kısıtlı: bu markanın reklamları yayından önce incelenir.' : !x && v && v.yazi ? 'Kayıttaki “' + v.yazi + '” sektör listesinde yok; listeden seçin.' : ilk; h.hidden = !h.textContent; }
    y.addEventListener('kb-secim', not); not(); if (window.kbPasifGuncelle) window.kbPasifGuncelle();
  })();

  /* ---------- 2) kreatif ve kampanya ---------- */
  (function(){
    var sc = $('[data-form] .kb-secim[data-alan-id="reklam-veren"], [data-form] .kb-secim[data-alan-id="veren"], [data-form] .kb-secim[data-alan-id="reklam_veren_id"]'), F = sc && sc.closest('[data-form]'), A = document.querySelector('main') || document, D = F && ($('.kb-secim[data-alan-id="durum"]', F) || $('.side-card .kb-secim[data-alan-id="durum"]', A)); if (!D) return; /* durum sağ sütunda, formun dışında */
    var C = $('.kb-kaydet[data-form-icin="' + F.id + '"]'), kampanya = /kampanya/.test(document.body.getAttribute('data-sayfa') || ''), tur = kampanya ? 'kampanya' : 'kreatif', CANLI = /^(aktif|yayinda|planlandi|onay[-_]bekliyor)$/;
    var L = D._skL = $('.kb-secim-liste', D), HAZIR = kampanya && $$('button[data-deger]', L).filter(function(b){ return /^onay[-_]bekliyor$/.test(b.getAttribute('data-deger')); })[0] || null, HEDEF = HAZIR ? HAZIR.getAttribute('data-deger') : 'incelemede', HAD = HAZIR ? HAZIR.getAttribute('data-ad') || tz(HAZIR.textContent) : 'İncelemede', BIT = $$('button[data-deger]', L).filter(function(b){ return /^(aktif|yayinda)$/.test(b.getAttribute('data-deger')); })[0], ince = HAZIR, onceki = '', incelendi = false, onayla = false, hal = null, marka = null;
    var B = document.createElement('div'); B.className = 'kb-bant sk-bant'; B.setAttribute('role', 'status'); B.hidden = true; B.style.marginTop = '12px'; sc.closest('.frow').insertAdjacentElement('beforeend', B);
    function durum(){ return D.getAttribute('data-deger') || ''; }
    function verenAdi(){
      var d = sc.getAttribute('data-deger') || '', ad = d && d !== 'kayit' ? tz($('.ks-deger', sc).textContent).split(' · ')[0] : '', k = $('.kb-secim[data-alan-id="kampanya"]', F);
      if (/^kampanya/.test(d)) { var ka = k && k.getAttribute('data-deger') ? tz($('.ks-deger', k).textContent).replace(/^KAMP-[\w-]+ · /, '') : ''; ad = ((window.KB_REKLAM || {}).kampanyalar || {})[ka] || ''; }
      return ad === '—' ? '' : ad;
    }
    function inceOl(){ /* kreatifte "İncelemede" yalnız kısıtlı sektörde seçenek olur; kampanyanın kendi "Onay bekliyor" durumu vardır */
      if (ince) return; ince = document.createElement('button'); ince.type = 'button'; ince.setAttribute('data-deger', 'incelemede'); ince.setAttribute('data-ad', 'İncelemede'); ince.setAttribute('data-sinif', 'wait'); ince.textContent = 'İncelemede';
      ince.addEventListener('click', function(){ secimYaz(D, ince); $('.kb-secim-btn', D).click(); }); L.appendChild(ince);
    }
    function inceGit(){ if (HAZIR) { incelendi = false; return; } if (!ince) return; if (durum() === 'incelemede') secimYaz(D, $('button[data-deger="' + onceki + '"]', L)); ince.remove(); ince = null; incelendi = false; }
    function bak(){
      var ad = verenAdi(), v = ad && verenAd(ad), s = v && sektor(v.sektor), k = s && kural(s), yeni = !ad ? '' : !s ? 'bilinmiyor' : k.durum, m = '', cins = 'uyari', ikon = 'fa-triangle-exclamation';
      if (marka !== ad) { incelendi = false; marka = ad; } hal = yeni;
      if (hal === 'kisitli') {
        inceOl(); var bitti = durum() === HEDEF;
        m = '<b>' + esc(ad) + '</b> kısıtlı bir sektörde (' + esc(k.ad) + '). ' + (bitti ? (kampanya && $('[data-rk-karar="onayla"]', A) ? 'İnceleme bitince “Onayla” ile yayına alın.' : 'İnceleme bitince durumu “' + esc(BIT.getAttribute('data-ad')) + '” yapıp kaydedin.') : incelendi ? 'İncelendi.' : 'Kaydedince durum “' + esc(HAD) + '” olur; inceleme bitmeden yayına alınamaz.');
      } else inceGit();
      if (hal === 'yasak') { cins = 'tehlike'; ikon = 'fa-ban'; m = '<b>' + esc(k.ad) + '</b> sektörü yasak; ' + esc(ad) + ' için ' + tur + ' kaydedilemez.'; }
      if (hal === 'bilinmiyor') { cins = 'bilgi'; ikon = 'fa-circle-info'; m = v ? '<b>' + esc(ad) + '</b> için sektör seçilmemiş. <a href="' + esc(KOK + V.form + encodeURIComponent(v.kayit)) + '">Sektörü Seç</a>' : '<b>' + esc(ad) + '</b> Reklam Verenler listesinde yok; sektörü bilinmiyor.'; }
      B.className = 'kb-bant sk-bant ' + cins; var h = m ? ik(ikon) + '<span>' + m + '</span>' : ''; if (B.innerHTML !== h) B.innerHTML = h; B.hidden = !m; kilit();
    }
    function metin(){ return tz(B.textContent); }
    function dugmeler(){ return $$('[data-kaydet]', C).concat($$('[data-rk-karar="onayla"], [data-rk-karar="onaya-gonder"]')); }
    function kilit(){ dugmeler().forEach(function(b){
      if (hal === 'yasak') { b.classList.add('is-pasif'); b.setAttribute('aria-disabled', 'true'); b.title = metin(); b._skKilit = 1; }
      else if (b._skKilit) { b._skKilit = 0; b.classList.remove('is-pasif'); b.removeAttribute('aria-disabled'); b.removeAttribute('title'); if (eski) eski(); } }); }
    var eski = window.kbPasifGuncelle; window.kbPasifGuncelle = function(){ if (eski) eski(); if (hal === 'yasak') kilit(); }; window.addEventListener('load', function(){ setTimeout(bak, 0); });

    /* kaydetmeden hemen önce: yasakta durdur, kısıtlıda durumu inceleme durumuna al */
    window.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('[data-kaydet], [data-rk-karar]'); if (!b || dugmeler().indexOf(b) < 0) return;
      if (hal === 'yasak') { e.preventDefault(); e.stopImmediatePropagation(); if (window.kbBildir) window.kbBildir(metin(), null, 'uyari'); return; }
      if (hal !== 'kisitli') return; var kr = b.getAttribute('data-rk-karar'), tas = b.getAttribute('data-kaydet-tur') === 'taslak';
      if (kr === 'onayla') { onayla = true; return; }
      if (window.kbEksikler && window.kbEksikler(F, b.getAttribute('data-kaydet-tur') || undefined).length) return;
      if (kr || incelendi || durum() === HEDEF || !(CANLI.test(durum()) || (YENI && !tas))) return;
      onceki = durum(); secimYaz(D, ince); var m = b.getAttribute('data-bildir'); b.setAttribute('data-bildir', (kampanya ? 'Kampanya' : 'Kreatif') + ' kaydedildi; durumu ' + HAD); setTimeout(function(){ if (m === null) b.removeAttribute('data-bildir'); else b.setAttribute('data-bildir', m); bak(); }, 0);
    }, true);
    D.addEventListener('click', function(e){ if (e.isTrusted) onayla = false; });
    var son = durum();
    /* kart başındaki durum rozeti (Diet kampanya) seçimle aynı kalır */
    function rozet(){ $$('[data-rk-durum-rozet]').forEach(function(r){
      var ad = tz($('.ks-deger', D).textContent); if (tz(r.textContent) === ad) return;
      if (durum() === HEDEF) { if (!r._skSinif) r._skSinif = r.className; r.className = 'pstat wait'; } else if (r._skSinif) { r.className = r._skSinif; r._skSinif = ''; } else if (/^(aktif|yayinda)$/.test(durum())) r.className = 'pstat ok';
      r.textContent = ad; }); }
    D.addEventListener('kb-secim', function(){ setTimeout(rozet, 0); });
    D.addEventListener('kb-secim', function(){ var d = durum(); if (ince) ince.classList.toggle('is-sec', d === HEDEF); if (d !== HEDEF && CANLI.test(d) && (son === HEDEF || onayla)) incelendi = true; if (d !== son && d === HEDEF) incelendi = false; son = d; onayla = false; bak(); });
    F.addEventListener('kb-secim', function(e){ if (e.target !== D) setTimeout(bak, 0); }); bak(); setTimeout(bak, 80);
  })();
})();
