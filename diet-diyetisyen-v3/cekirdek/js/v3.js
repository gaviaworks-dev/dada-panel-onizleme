/* =====================================================================
   ÇEKİRDEK · V3 ORTAK BİLEŞENLERİ (maddeler.md G1–G86). Dört markanın bütün panellerinde aynı dosya.
   [data-dil-secici]   form dili (G2, G53): [data-dil-bagli] alanları birlikte değişir; düğmede Eksik / Yok etiketi
   [data-ceviri-kart]  sağ sütun çeviri durumu (Ortak 3): diller canlı sayılır
   [data-seo-skor]     sağ sütun SEO skoru: ölçütler formdan canlı hesaplanır
   [data-bloklar]      sayfa içi eklenen/düzenlenen satır ve bölümler (G7, G8, G45, G85): sürükle, aç/kapat, sil + geri al
   [data-bagla]        kayıt bağlama: Ekle → arama ve seçim penceresi, seçilenler çip (G9, G72, G77)
   [data-video]        video: bağlantı ya da dosya (G6)
   [data-kpi-suz]      sayaç kartı listeyi süzer (G46)
   ===================================================================== */
(function(){
  'use strict';
  if (window.kbV3) return; window.kbV3 = true;
  var YENI = /[?&]yeni=1/.test(location.search), SAY = 0;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kucuk(s){ return String(s).toLocaleLowerCase('tr'); }
  function degisti(el){ el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }

  /* ---------- alan değeri ---------- */
  function edit(el){ return el.classList.contains('kb-editor') ? el.querySelector('.ke-alan') || el : el; }
  function oku(el){
    if (el.hasAttribute('data-ft-gorsel')) return el.classList.contains('is-dolu') ? '1' : '';
    el = edit(el);
    if (el._kbEditor) return el._kbEditor.isEmpty ? '' : el._kbEditor.getHTML();
    if (el.classList.contains('ke-alan')) return el.textContent.trim() ? el.innerHTML : '';
    return el.value != null ? el.value : '';
  }
  function yaz(el, v){
    el = edit(el);
    if (el.classList.contains('ke-alan')) { if (window.kbEditorYaz) window.kbEditorYaz(el, v || '<p></p>'); else el.innerHTML = v; return; }
    el.value = v; el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function duz(v){ return tz(String(v || '').replace(/<[^>]+>/g, ' ')); }

  /* ---------- çeviri servisi ----------
     window.kbCeviriServisi(metinler, hedefDil) → Promise<metinler>: sunucu bağlanınca bu işlev tanımlanır (HTML etiketleri korunur).
     Tanımlı değilse önizleme: Türkçe metin taslak olarak konur. */
  window.kbCevir = function(M, dil){
    if (window.kbCeviriServisi) return Promise.resolve(window.kbCeviriServisi(M, dil));
    return new Promise(function(ok){ setTimeout(function(){ ok(M.slice()); }, 350); });
  };

  /* ---------- içerik dili ----------
     Akış (Milli Müdafaa kuralı): Türkçeden Çevir → boş alanlar taslak dolar → editör okur, düzeltir → Kontrol Ettim.
     Onaylanmayan taslak yayına girmez; sitede Türkçesi görünür. Türkçe metin sonradan değişirse o dil yeniden "Kontrol" olur. */
  var kilit = false, gez0 = window.kbGezinme;
  window.kbGezinme = function(t){ return kilit || (gez0 ? gez0(t) : false); }; /* dil değiştirmek formu kirletmez */
  function cevKart(){ var K = document.createElement('section'); K.className = 'pnl-card kb-ceviri-kart'; K.setAttribute('data-ceviri-kart', ''); K.innerHTML = '<div class="pc-head"><h2 class="pc-title">' + ik('fa-language') + 'Çeviri Durumu</h2><span class="kb-sayi" data-cv-say></span></div><div class="pc-body"><ul class="kb-ceviri-liste" data-cv-liste></ul><button type="button" class="btn btn-ghost btn-sm kb-tam" data-cv-iste></button></div>'; return K; }
  kur('[data-dil-secici]', function(B){
    var F = B.closest('[data-form]') || document, dugme = $$('button[data-dil]', B), diller = dugme.map(function(b){ return b.getAttribute('data-dil'); }), ana = diller[0], akt = ana;
    if (diller.length < 2) return;
    var yan = document.querySelector('.side-card'), kart = document.querySelector('[data-ceviri-kart]');
    if (!kart && yan && !B.hasAttribute('data-kartsiz')) { kart = cevKart(); var ilk = yan.querySelector(':scope > section, :scope > .pnl-card'); yan.insertBefore(kart, ilk ? ilk.nextSibling : null); }
    var bant = F.querySelector('[data-dil-bant]');
    if (!bant) { bant = document.createElement('div'); bant.setAttribute('data-dil-bant', ''); var sekme = F.querySelector(':scope > .sa-form-tabs'), bas = B.closest('.kb-form-bas') || B; (sekme || bas).parentNode.insertBefore(bant, (sekme || bas).nextSibling); }
    bant.className = 'kb-bant bilgi kb-dil-bant'; bant.hidden = true;
    bant.innerHTML = ik('fa-language') + '<span data-bant-metin></span><span class="kb-bant-eylem"><button type="button" class="btn btn-ghost btn-sm" data-dil-cevir>' + ik('fa-wand-magic-sparkles') + 'Türkçeden Çevir</button><button type="button" class="btn btn-acc btn-sm" data-dil-onay>' + ik('fa-check') + 'Kontrol Ettim</button></span>';
    var ad = {}; dugme.forEach(function(b){ ad[b.getAttribute('data-dil')] = b.getAttribute('data-ad') || b.title || b.textContent.trim(); if (!b.querySelector('.kd-etk')) { var e = document.createElement('span'); e.className = 'kd-etk'; e.hidden = true; b.appendChild(e); } });
    function alanlar(){ return $$('[data-dil-bagli]', F).filter(function(el){ return !el.closest('template'); }); }
    function trMetin(el){ return duz(akt === ana ? oku(el) : harita(el)[ana] || ''); }
    function harita(el){
      if (!el._cv) { try { el._cv = (!YENI && JSON.parse(el.getAttribute('data-ceviri') || '{}')) || {}; } catch (x) { el._cv = {}; } el._ts = {}; el._kay = {}; if (akt !== ana && el._cv[ana] == null) el._cv[ana] = ''; var t = trMetin(el); diller.forEach(function(d){ if (d !== ana && duz(el._cv[d])) el._kay[d] = t; }); }
      return el._cv;
    }
    function deger(el, d){ return d === akt ? oku(el) : harita(el)[d] || ''; }
    function bekleyen(el, d){ harita(el); return d !== ana && !!duz(deger(el, d)) && (!!el._ts[d] || (el._kay[d] != null && el._kay[d] !== trMetin(el))); }
    function durum(d){
      var A = alanlar().filter(function(el){ return duz(deger(el, ana)); }), n = A.filter(function(el){ return duz(deger(el, d)); }).length, b = A.filter(function(el){ return bekleyen(el, d); }).length;
      return { top: A.length, n: n, bekleyen: b, kod: !n ? 'yok' : n < A.length ? 'eksik' : b ? 'kontrol' : 'tam' };
    }
    function eksikler(){ return diller.filter(function(d){ if (d === ana) return false; var s = durum(d); return s.n < s.top; }); }
    function ciz(){
      var tam = 0, li = '';
      dugme.forEach(function(b){
        var d = b.getAttribute('data-dil'), s = durum(d), e = b.querySelector('.kd-etk'), on = d === akt; if (s.kod === 'tam') tam++;
        b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-dil-durum', s.kod);
        e.hidden = d === ana || s.kod === 'tam'; e.textContent = s.kod === 'eksik' ? 'Eksik' : s.kod === 'kontrol' ? 'Kontrol' : 'Yok';
        b.title = ad[d] + (d === ana ? '' : ' · ' + s.n + ' / ' + s.top + ' alan');
        li += '<li class="kb-cv-' + s.kod + '"><span class="kb-dr kb-dr-' + s.kod + '">' + d.toUpperCase() + '</span><button type="button" class="kcv-ad" data-cv-git="' + d + '">' + ad[d] + '</button><span class="kcv-durum">' + (s.kod === 'tam' ? 'Tamam' : s.kod === 'eksik' ? (s.top - s.n) + ' alan eksik' : s.kod === 'kontrol' ? 'Kontrol bekliyor' : d === ana ? 'Henüz boş' : 'Çeviri yok') + '</span></li>';
      });
      if (kart) { kart.querySelector('[data-cv-say]').textContent = tam + ' / ' + diller.length + ' dil'; kart.querySelector('[data-cv-liste]').innerHTML = li; var i = kart.querySelector('[data-cv-iste]'), ek = eksikler().length; if (i && !i._is) { i.innerHTML = ik('fa-wand-magic-sparkles') + 'Eksik Dilleri Çevir'; i.hidden = !ek && tam === diller.length; i.disabled = !ek; } }
      bant.hidden = akt === ana;
      if (akt !== ana) { var s = durum(akt), ek2 = s.top - s.n;
        bant.querySelector('[data-bant-metin]').innerHTML = '<b>' + esc(ad[akt]) + '</b> · ' + (!s.top ? 'Önce Türkçe metni yazın.' : ek2 ? ek2 + ' alan eksik; boş alan sitede Türkçe görünür.' : s.bekleyen ? s.bekleyen + ' alan kontrol bekliyor; onaylanana kadar sitede Türkçe görünür.' : 'Çeviri tamam.');
        bant.querySelector('[data-dil-cevir]').hidden = !ek2; bant.querySelector('[data-dil-onay]').hidden = !!ek2 || !s.bekleyen; }
    }
    function goster(el, d){ var h = harita(el), x = edit(el); yaz(el, h[d] || ''); x.setAttribute('lang', d); x.setAttribute('dir', d === 'ar' ? 'rtl' : 'ltr');
      if (x.matches('input,textarea')) { if (x._yer == null) x._yer = x.placeholder || ''; x.placeholder = d === ana ? x._yer : duz(h[ana]) ? ad[ana] + ': ' + duz(h[ana]).slice(0, 90) : ''; } }
    function gec(d){
      if (d === akt || diller.indexOf(d) < 0) return;
      var A = alanlar(); A.forEach(function(el){ harita(el)[akt] = oku(el); }); akt = d; kilit = true;
      A.forEach(function(el){ goster(el, d); });
      kilit = false; F.setAttribute('data-dil-akt', d); ciz();
      document.dispatchEvent(new CustomEvent('kb-dil-degisti', { detail: { dil: d } }));
    }
    /* boş alanları taslak çeviriyle doldur */
    function cevir(L, dg){
      var A = alanlar(), is = []; A.forEach(function(el){ harita(el)[akt] = oku(el); });
      L.forEach(function(d){ var X = A.filter(function(el){ return duz(el._cv[ana]) && !duz(el._cv[d]); }); if (X.length) is.push([d, X]); });
      if (!is.length) { bildir('Çevrilecek boş alan yok', null, 'bilgi'); return; }
      var eski = dg.innerHTML; dg._is = true; dg.disabled = true; dg.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>Çevriliyor';
      function bitti(){ dg._is = false; dg.disabled = false; dg.innerHTML = eski; }
      Promise.all(is.map(function(x){ return window.kbCevir(x[1].map(function(el){ return el._cv[ana]; }), x[0]); })).then(function(Y){
        function uygula(geri){ kilit = true; is.forEach(function(x, i){ x[1].forEach(function(el, n){ var d = x[0]; el._cv[d] = geri ? '' : Y[i][n]; el._ts[d] = !geri; el._kay[d] = geri ? null : trMetin(el); if (d === akt) goster(el, d); }); }); kilit = false; ciz(); degisti(B); }
        bitti(); uygula(false); bildir(is.map(function(x){ return ad[x[0]]; }).join(', ') + ' taslak çeviriyle doldu; kontrol edip onaylayın', function(){ uygula(true); });
      }, function(){ bitti(); ciz(); bildir('Çeviri alınamadı; yeniden deneyin', null, 'hata'); });
    }
    B.addEventListener('click', function(e){ var b = e.target.closest('button[data-dil]'); if (b) gec(b.getAttribute('data-dil')); });
    bant.addEventListener('click', function(e){
      var c = e.target.closest('[data-dil-cevir]'); if (c) { cevir([akt], c); return; }
      if (e.target.closest('[data-dil-onay]')) { alanlar().forEach(function(el){ harita(el); el._ts[akt] = false; el._kay[akt] = trMetin(el); }); ciz(); degisti(B); bildir(ad[akt] + ' çevirisi onaylandı; kaydedince yayına girer'); }
    });
    if (kart) kart.addEventListener('click', function(e){
      var g = e.target.closest('[data-cv-git]'); if (g) { gec(g.getAttribute('data-cv-git')); return; }
      var c = e.target.closest('[data-cv-iste]'); if (c) cevir(eksikler(), c);
    });
    var bekle; function sonra(){ if (kilit) return; clearTimeout(bekle); bekle = setTimeout(ciz, 80); }
    F.addEventListener('input', function(e){ if (kilit) return; var el = akt !== ana && e.target.closest && e.target.closest('[data-dil-bagli]'); if (el) { harita(el); el._ts[akt] = false; el._kay[akt] = trMetin(el); } sonra(); });
    F.addEventListener('kb-blok', function(e){ sonra(); });
    B.kbDil = { ana: ana, aktif: function(){ return akt; }, gec: gec, durum: durum, deger: deger }; ciz(); setTimeout(function(){ alanlar().forEach(harita); ciz(); }, 0);
  });

  /* ---------- sayfa içi bloklar ---------- */
  function secimAd(s){ var l = s.querySelector('.ks-deger'); return s.dataset.deger ? tz(l && l.textContent) : ''; }
  function ozetDeger(el){ if (el.hasAttribute('data-bagla')) return ((el.kbDeger ? el.kbDeger() : (el.getAttribute('data-deger') || '').split('|'))[0] || '').split(' · ')[0]; if (el.matches('input[type=checkbox]')) return el.checked ? '1' : ''; if (el.classList.contains('kb-secim')) return secimAd(el); return duz(oku(el)); }
  kur('[data-bloklar]', function(K){
    var ad = K.getAttribute('data-blok-ad') || 'Satır', enAz = +K.getAttribute('data-en-az') || 0, enCok = +K.getAttribute('data-en-cok') || 0, tekAcik = K.hasAttribute('data-tek-acik');
    var L = K.querySelector(':scope > .kbl-liste'), sablon = K.querySelector(':scope > template[data-blok-sablon]'), bos = K.querySelector(':scope > .kbl-bos');
    function bloklar(){ return $$(':scope > .kb-blok', L); }
    function bu(B, s){ return $$(s, B).filter(function(x){ return x.closest('.kb-blok') === B; }); }
    function ozet(B){
      var b = bu(B, '[data-ozet-baslik]')[0], o = bu(B, '.kbl-ozet')[0], e = bu(B, '.kbl-ek')[0], g = bu(B, '.kbl-gorsel')[0];
      if (o) { var t = b ? ozetDeger(b) : '', y = t ? '' : bu(B, '[data-ozet-yedek]').map(ozetDeger).filter(Boolean)[0] || ''; o.textContent = t || y || ad + ' ' + (bloklar().indexOf(B) + 1); o.classList.toggle('is-bos', !t); }
      if (e) { var p = bu(B, '[data-ozet-ek]').map(function(x){ var v = ozetDeger(x); return v ? (x.getAttribute('data-ozet-ek') || '{}').replace('{}', v) : ''; }).filter(Boolean); if (K.hasAttribute('data-ozet-say')) { var n = $$('.kb-blok', B).length; p.push(n + ' ' + K.getAttribute('data-ozet-say')); } e.textContent = p.join(' · '); }
      if (g) { var r = bu(B, '[data-ft-gorsel]')[0], x = r && r.querySelector('[data-kirp-oran]'), var_ = r && r.kbGorsel && r.kbGorsel.url; g.classList.toggle('is-bos', !var_); ['backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat'].forEach(function(k){ g.style[k] = var_ ? x.style[k] : ''; }); g.title = var_ ? 'Görseli var' : 'Görseli yok'; }
    }
    function yenile(){
      var b = bloklar();
      b.forEach(function(B, i){ var n = bu(B, '.kbl-no')[0]; if (n) n.textContent = i + 1; ozet(B); var s = bu(B, '[data-blok-sil]')[0]; if (s) { s.disabled = b.length <= enAz; s.title = s.disabled ? 'En az ' + enAz + ' ' + kucuk(ad) + ' kalmalı' : 'Sil'; } });
      if (bos) bos.hidden = b.length > 0;
      $$('[data-blok-ekle]').forEach(function(d){ if (hedef(d) !== K) return; d.disabled = !!enCok && b.length >= enCok; d.title = d.disabled ? 'En çok ' + enCok + ' ' + kucuk(ad) : ''; });
    }
    function hedef(d){ var h = d.getAttribute('data-blok-ekle'); return h ? document.querySelector(h) : (d.closest('.kb-blok') || document).querySelector('[data-bloklar]'); }
    function katla(B, kapali){ B.classList.toggle('is-kapali', kapali); var d = bu(B, '[data-blok-katla]')[0]; if (d) { d.setAttribute('aria-expanded', kapali ? 'false' : 'true'); d.title = kapali ? 'Aç' : 'Kapat'; d.setAttribute('aria-label', d.title + ': ' + ad); } if (!kapali && tekAcik) bloklar().forEach(function(x){ if (x !== B) katla(x, true); }); }
    function kimlik(B){ var y = {}, n = ++SAY; $$('[id]', B).forEach(function(e){ y[e.id] = e.id + '-y' + n; e.id = y[e.id]; }); $$('[for],[aria-controls],[aria-labelledby],[data-acilir]', B).forEach(function(e){ ['for', 'aria-controls', 'aria-labelledby', 'data-acilir'].forEach(function(a){ var v = e.getAttribute(a); if (v && y[v]) e.setAttribute(a, y[v]); }); }); }
    function haber(){ K.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); degisti(K); }
    K.kbEkle = function(){
      if (enCok && bloklar().length >= enCok) return;
      var B = sablon.content.firstElementChild.cloneNode(true); kimlik(B); L.appendChild(B);
      if (window.kbSecimKur) window.kbSecimKur(B); if (window.kbKur) window.kbKur(B);
      katla(B, B.classList.contains('is-kapali')); yenile(); haber();
      var i = B.querySelector('[data-ozet-baslik]') || B.querySelector('input:not([type=hidden]):not([type=file]):not([type=checkbox])'); if (i) { i.focus({ preventScroll: true }); B.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    };
    K.addEventListener('click', function(e){
      var B = e.target.closest('.kb-blok'); if (!B || B.parentNode !== L) return;
      if (e.target.closest('[data-blok-sil]')) {
        if (bloklar().length <= enAz) return;
        var sonra = B.nextElementSibling, o = bu(B, '.kbl-ozet')[0], t = o ? tz(o.textContent) : ozetDeger(bu(B, '[data-ozet-baslik]')[0] || B);
        B.remove(); yenile(); haber(); bildir(ad + ' silindi' + (t ? ': ' + (t.length > 48 ? t.slice(0, 48) + '…' : t) : ''), function(){ L.insertBefore(B, sonra && sonra.parentNode === L ? sonra : null); yenile(); haber(); }); return;
      }
      if (e.target.closest('[data-blok-katla]') || (e.target.closest('.kbl-bas') && !e.target.closest('button,input,textarea,a,label,.kb-secim'))) katla(B, !B.classList.contains('is-kapali'));
    });
    ['input', 'change', 'kb-secim', 'kb-degisti'].forEach(function(o){ K.addEventListener(o, function(e){ var B = e.target.closest && e.target.closest('.kb-blok'); while (B && B.parentNode !== L) B = B.parentNode.closest('.kb-blok'); if (B) ozet(B); }); });
    K.addEventListener('kb-blok', function(e){ if (e.target !== K) yenile(); });
    L.addEventListener('kb-sira', function(e){ if (e.target !== L) return; yenile(); haber(); });
    if (YENI) { bloklar().forEach(function(B){ B.remove(); }); for (var i = 0; i < enAz; i++) { var y = sablon.content.firstElementChild.cloneNode(true); kimlik(y); L.appendChild(y); if (window.kbSecimKur) window.kbSecimKur(y); if (window.kbKur) window.kbKur(y); } }
    bloklar().forEach(function(B){ katla(B, B.classList.contains('is-kapali')); }); yenile(); setTimeout(yenile, 0);
  });
  document.addEventListener('click', function(e){
    var d = e.target.closest && e.target.closest('[data-blok-ekle]'); if (!d || d.disabled) return;
    var h = d.getAttribute('data-blok-ekle'), K = h ? document.querySelector(h) : d.closest('.kb-blok').querySelector('[data-bloklar]'); if (K && K.kbEkle) K.kbEkle();
  });

  /* ---------- kayıt bağlama: çipler + seçim penceresi ---------- */
  var bos0 = window.kbAlanBos; window.kbAlanBos = function(el){
    /* başka dil açıkken zorunlu alan Türkçesine göre denetlenir */
    var db = el.matches('[data-dil-bagli]') ? el : el.querySelector(':scope > [data-dil-bagli]'), sc = db && document.querySelector('[data-dil-secici]'), dm = sc && sc.kbDil; if (dm && dm.aktif() !== dm.ana) return !duz(dm.deger(db, dm.ana));
    return el.hasAttribute('data-bagla') ? !el.querySelector('.kb-cip') : bos0(el); };
  function parca(s){ var p = String(s).split(' · '); return { ad: p[0], alt: p.slice(1).join(' · ') }; }
  function secPencere(o, tamam){
    var ov = document.createElement('div'), kim = 'kbSec' + (++SAY), sec = o.secili.slice(), once = document.activeElement, H = sec.concat(o.havuz.filter(function(x){ return sec.indexOf(x) < 0; })); /* seçili olanlar üstte */
    ov.className = 'ft-pencere-ov kb-sec-ov';
    ov.innerHTML = '<div class="ft-pencere kb-sec" role="dialog" aria-modal="true" aria-labelledby="' + kim + '"><div class="kb-kap-bas"><div><h2 id="' + kim + '">' + esc(o.baslik) + '</h2></div><button type="button" class="kb-kapat" data-x aria-label="Kapat">' + ik('fa-xmark') + '</button></div>'
      + '<div class="kb-sec-ara">' + ik('fa-magnifying-glass') + '<input type="search" autocomplete="off" aria-label="Ara" placeholder="' + (o.serbest ? 'Ara ya da yeni yazın' : 'Ara') + '"></div><div class="kb-sec-liste" role="listbox" aria-multiselectable="' + (o.tek ? 'false' : 'true') + '"></div>'
      + '<div class="kb-kap-alt-cubuk"><span class="fhint kb-sol" data-say aria-live="polite"></span><button type="button" class="btn btn-ghost btn-sm" data-x>İptal</button><button type="button" class="btn btn-acc btn-sm" data-tamam>' + ik('fa-check') + 'Uygula</button></div></div>';
    document.body.appendChild(ov); var i = ov.querySelector('input'), L = ov.querySelector('.kb-sec-liste');
    function say(){ ov.querySelector('[data-say]').textContent = (sec.length ? sec.length + ' seçildi' : 'Seçim yok') + (o.enCok > 1 ? ' · en çok ' + o.enCok : ''); }
    function ciz(){
      var q = kucuk(tz(i.value)), dolu = !o.tek && o.enCok && sec.length >= o.enCok, g = H.filter(function(x){ return kucuk(x).indexOf(q) >= 0; });
      L.innerHTML = g.slice(0, 200).map(function(x){ var p = parca(x), on = sec.indexOf(x) >= 0; return '<button type="button" role="option" class="kb-sec-oge" data-v="' + esc(x) + '" aria-selected="' + on + '"' + (dolu && !on ? ' disabled' : '') + '><span class="kb-sec-kutu">' + ik('fa-check') + '</span><span><b>' + esc(p.ad) + '</b>' + (p.alt ? '<small>' + esc(p.alt) + '</small>' : '') + '</span></button>'; }).join('')
        + (o.serbest && q && !H.some(function(x){ return kucuk(x) === q; }) ? '<button type="button" class="kb-sec-oge kb-sec-yeni" data-yeni' + (dolu ? ' disabled' : '') + '>' + ik('fa-plus') + '<span><b>“' + esc(tz(i.value)) + '” ekle</b></span></button>' : g.length ? '' : '<p class="kb-sec-bos">Aramayla eşleşen kayıt yok.</p>');
      say();
    }
    function kapat(){ ov.remove(); document.removeEventListener('keydown', tus, true); document.body.style.overflow = ''; if (once && once.focus) once.focus(); }
    function tus(e){ if (e.key === 'Escape') { e.stopPropagation(); kapat(); } else if (e.key === 'Tab') { var f = $$('button:not(:disabled),input', ov), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    function ekleYeni(){ var v = tz(i.value); if (!v) return; H.unshift(v); sec = o.tek ? [v] : sec.concat(v); i.value = ''; ciz(); i.focus(); }
    document.addEventListener('keydown', tus, true); document.body.style.overflow = 'hidden';
    i.addEventListener('input', ciz);
    i.addEventListener('keydown', function(e){ if (e.key !== 'Enter') return; e.preventDefault(); var y = L.querySelector('[data-yeni]:not(:disabled)'), t = L.querySelectorAll('[data-v]:not(:disabled)'); if (y) ekleYeni(); else if (t.length === 1) t[0].click(); });
    ov.addEventListener('click', function(e){
      if (e.target === ov || e.target.closest('[data-x]')) return kapat();
      if (e.target.closest('[data-yeni]')) return ekleYeni();
      var b = e.target.closest('[data-v]');
      if (b) { var v = b.getAttribute('data-v'), on = sec.indexOf(v) >= 0, y = L.scrollTop; sec = on ? sec.filter(function(x){ return x !== v; }) : o.tek ? [v] : sec.concat(v); ciz(); L.scrollTop = y; var n = $$('[data-v]', L).filter(function(x){ return x.getAttribute('data-v') === v; })[0]; if (n) n.focus({ preventScroll: true }); return; }
      if (e.target.closest('[data-tamam]')) { kapat(); tamam(sec, o.havuz.concat(H.filter(function(x){ return o.havuz.indexOf(x) < 0; }))); }
    });
    ciz(); i.focus();
  }
  window.kbSecPencere = secPencere;
  kur('[data-bagla]', function(K){
    var ad = K.getAttribute('data-ad') || 'Kayıt', tek = K.hasAttribute('data-tek'), enCok = tek ? 1 : +K.getAttribute('data-en-cok') || 0, birincil = K.hasAttribute('data-birincil'), havuz = [], deg = [];
    try { havuz = JSON.parse(K.getAttribute('data-havuz') || '[]'); } catch (x) {}
    if (!YENI) deg = (K.getAttribute('data-deger') || '').split('|').filter(Boolean);
    K.classList.add('kb-bagla');
    function ciz(){
      K.setAttribute('data-deger', deg.join('|'));
      K.innerHTML = deg.map(function(v, i){ var p = parca(v); return '<span class="kb-cip' + (birincil && !i && deg.length > 1 ? ' is-ana' : '') + '" data-deger="' + esc(v) + '">' + (birincil && deg.length > 1 ? (i ? '<button type="button" class="kbg-ana" data-ana title="Ana ' + esc(kucuk(ad)) + ' yap">' + esc(p.ad) + '</button>' : '<span>' + esc(p.ad) + '</span><small>Ana</small>') : '<span>' + esc(p.ad) + '</span>') + '<button type="button" data-kaldir aria-label="Kaldır: ' + esc(p.ad) + '">' + ik('fa-xmark') + '</button></span>'; }).join('')
        + '<button type="button" class="kbg-ekle" data-ac aria-haspopup="dialog">' + (tek && deg.length ? ik('fa-arrows-rotate') + 'Değiştir' : ik('fa-plus') + 'Ekle') + '</button>';
      K.querySelector('[data-ac]').setAttribute('aria-label', ad + (tek && deg.length ? ' değiştir' : ' ekle'));
    }
    function koy(y){ deg = y; ciz(); var r = K.closest('.frow'); if (r && deg.length) r.classList.remove('has-error'); degisti(K); }
    K.kbDeger = function(){ return deg.slice(); };
    K.addEventListener('click', function(e){
      var c = e.target.closest('.kb-cip'), v = c && c.getAttribute('data-deger');
      if (e.target.closest('[data-kaldir]')) { koy(deg.filter(function(x){ return x !== v; })); K.querySelector('[data-ac]').focus(); }
      else if (e.target.closest('[data-ana]')) koy([v].concat(deg.filter(function(x){ return x !== v; })));
      else if (e.target.closest('[data-ac]')) secPencere({ baslik: ad + ' seç', havuz: havuz, secili: deg, tek: tek, enCok: enCok, serbest: K.hasAttribute('data-serbest') }, function(s, h){ havuz = h; if (s.join('|') !== deg.join('|')) koy(s); K.querySelector('[data-ac]').focus(); });
    });
    ciz();
  });

  /* ---------- video: bağlantı ya da dosya ---------- */
  kur('[data-video]:not(.kb-platform)', function(K){
    var ad = K.getAttribute('data-ad') || 'Video', kim = 'kbV' + (++SAY), nesne = '', V = null;
    var y = K.getAttribute('data-ilk'); if (y && !YENI) V = { tur: 'kayit', ad: y, alt: K.getAttribute('data-ilk-alt') || '' };
    K.classList.add('kb-video');
    K.innerHTML = '<div class="kbv-bos"><div class="kbv-satir"><div class="kbv-gir">' + ik('fa-link') + '<input type="url" id="' + kim + '" inputmode="url" autocomplete="off" placeholder="YouTube ya da Vimeo bağlantısı" aria-label="' + esc(ad) + ' bağlantısı" aria-describedby="' + kim + 'd"></div><button type="button" class="btn btn-ghost btn-sm" data-v-ekle>Ekle</button><span class="kbv-ya">ya da</span><button type="button" class="btn btn-ghost btn-sm" data-v-yukle>' + ik('fa-upload') + 'Video Yükle</button></div><div class="ferr" id="' + kim + 'd" role="status"></div></div>'
      + '<div class="kbv-dolu" hidden><div class="kbv-kare"></div><div class="kbv-bilgi"><b></b><span></span></div><div class="kg-acts"><button type="button" class="btn btn-ghost btn-sm" data-v-degistir>' + ik('fa-arrows-rotate') + 'Değiştir</button><button type="button" class="btn btn-ghost btn-sm danger" data-v-kaldir>' + ik('fa-trash') + 'Kaldır</button></div></div><input type="file" accept="video/mp4,video/webm,video/quicktime" hidden aria-label="' + esc(ad) + ' dosyası">';
    var u = K.querySelector('input[type=url]'), f = K.querySelector('input[type=file]'), h = K.querySelector('.ferr');
    function coz(v){ v = v.trim(); if (v && !/^https?:\/\//i.test(v)) v = 'https://' + v; var m = v.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/); if (m) return { tur: 'youtube', ad: 'YouTube videosu', alt: 'youtube.com/watch?v=' + m[1], url: v }; m = v.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)/); return m ? { tur: 'vimeo', ad: 'Vimeo videosu', alt: 'vimeo.com/' + m[1], url: v } : null; }
    function hata(m){ h.innerHTML = m ? ik('fa-circle-exclamation') + '<span>' + esc(m) + '</span>' : ''; h.classList.toggle('is-acik', !!m); u.setAttribute('aria-invalid', m ? 'true' : 'false'); }
    function ciz(){ K.querySelector('.kbv-bos').hidden = !!V; K.querySelector('.kbv-dolu').hidden = !V; if (!V) return; K.querySelector('.kbv-bilgi b').textContent = V.ad; K.querySelector('.kbv-bilgi span').textContent = V.alt; K.querySelector('.kbv-kare').innerHTML = V.tur === 'dosya' ? '<video controls preload="metadata" src="' + V.url + '"></video>' : '<i class="' + (V.tur === 'youtube' ? 'fa-brands fa-youtube' : V.tur === 'vimeo' ? 'fa-brands fa-vimeo-v' : 'fa-solid fa-clapperboard') + '" aria-hidden="true"></i>'; }
    function koy(v){ V = v; K.kbVideo = v; hata(''); ciz(); degisti(K); }
    function ekle(){ if (!u.value.trim()) { hata('Önce video bağlantısını yapıştırın'); u.focus(); return; } var v = coz(u.value); if (!v) { hata('Bağlantı tanınmadı; YouTube ya da Vimeo video adresi girin'); u.focus(); return; } u.value = ''; koy(v); bildir(v.ad + ' eklendi'); }
    u.addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); ekle(); } });
    u.addEventListener('paste', function(){ setTimeout(function(){ if (coz(u.value)) ekle(); }, 0); }); u.addEventListener('input', function(){ hata(''); });
    K.addEventListener('click', function(e){
      if (e.target.closest('[data-v-ekle]')) ekle(); else if (e.target.closest('[data-v-yukle]')) f.click();
      else if (e.target.closest('[data-v-degistir]')) { koy(null); u.focus(); }
      else if (e.target.closest('[data-v-kaldir]')) { var es = V; koy(null); bildir(ad + ' kaldırıldı', function(){ koy(es); }); }
    });
    f.addEventListener('change', function(){ var x = f.files[0]; f.value = ''; if (!x) return; if (!/^video\/(mp4|webm|quicktime)$/.test(x.type)) { hata(x.name + ' yüklenmedi; MP4, MOV ya da WebM seçin'); return; } if (nesne) URL.revokeObjectURL(nesne); nesne = URL.createObjectURL(x); koy({ tur: 'dosya', ad: x.name, alt: (x.size / 1048576).toLocaleString('tr', { maximumFractionDigits: 1 }) + ' MB', url: nesne }); bildir('Video eklendi: ' + x.name); });
    K.kbVideo = V; ciz();
  });

  /* ---------- SEO skoru ---------- */
  kur('[data-seo-skor]', function(K){
    function alan(a){ return document.querySelector('[data-seo="' + a + '"]'); }
    function dg(a){ var e = alan(a); return e ? duz(oku(e)) : ''; }
    function ciz(){
      var b = dg('baslik') || dg('ad'), a = dg('aciklama') || dg('spot'), s = dg('adres'), o = [];
      o.push([b.length >= 30 && b.length <= 60, 'SEO başlığı 30–60 karakter', b.length]);
      o.push([a.length >= 120 && a.length <= 160, 'SEO açıklaması 120–160 karakter', a.length]);
      o.push([!!s && s.length <= 75, 'Adres dolu ve 75 karakterden kısa', s.length]);
      if (alan('kapak')) o.push([!!dg('kapak'), 'Kapak görseli var']);
      if (alan('spot')) o.push([!!dg('spot'), 'Spot yazılı']);
      if (alan('metin')) { var n = dg('metin').split(' ').filter(Boolean).length; o.push([n >= 50, 'Giriş metni en az 50 kelime', n]); }
      var g = o.filter(function(x){ return x[0]; }).length, p = Math.round(g / o.length * 100);
      K.innerHTML = '<div class="seo-score"><div class="score-ring" style="--p:' + p + '"><span class="score-num">' + p + '</span></div><div class="score-meta"><b>' + (p >= 80 ? 'İyi' : p >= 50 ? 'Geliştirilebilir' : 'Zayıf') + '</b><span>' + g + ' / ' + o.length + ' ölçüt tamam</span></div></div><div class="seo-checks">'
        + o.map(function(x){ return '<div class="seo-chk ' + (x[0] ? 'pass' : 'fail') + '"><i class="' + (x[0] ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle') + '" aria-hidden="true"></i><span>' + x[1] + (x[2] != null && !x[0] ? ' · şimdi ' + x[2] : '') + '</span></div>'; }).join('') + '</div>';
    }
    var t; function sonra(){ clearTimeout(t); t = setTimeout(ciz, 80); } ['input', 'kb-degisti', 'kb-dil-degisti'].forEach(function(o){ document.addEventListener(o, sonra); }); ciz(); setTimeout(ciz, 0);
  });

  /* ---------- sayaç kartı → liste süzgeci ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-kpi-suz]'); if (!b) return; var p = b.getAttribute('data-kpi-suz').split('|'), L = document.querySelector(p[0]), sk = kpiSekme(L, p); if (sk) { var bas = b.getAttribute('aria-pressed') === 'true', hd = bas ? L.querySelector('.chip[data-sekme="hepsi"]') || L.querySelector('.chip[data-sekme]') : sk; hd.click(); if (!bas) L.scrollIntoView({ block: 'start', behavior: 'smooth' }); setTimeout(kpiEs, 0); return; } if (!L || !L._kbGez) return;
    var on = b.getAttribute('aria-pressed') === 'true'; L._kbGez(p[1], on ? '' : p[2]); if (!on) L.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  /* anahtar "durum" ise ve listede o sekme varsa süzgeç yerine sekme açılır */
  function kpiSekme(L, p){ return L && p[1] === 'durum' && !L.querySelector('.kb-secim[data-suz="durum"]') ? L.querySelector('.chip[data-sekme="' + p[2] + '"]') : null; }
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.chip[data-sekme]')) setTimeout(kpiEs, 0); });
  function kpiEs(){ $$('[data-kpi-suz]').forEach(function(b){ var p = b.getAttribute('data-kpi-suz').split('|'), s = document.querySelector(p[0] + ' .kb-secim[data-suz="' + p[1] + '"]'); var L = document.querySelector(p[0]), v = s ? s.dataset.deger : ((L && L._kbGezSon) || {})[p[1]]; var sk = kpiSekme(L, p); b.setAttribute('aria-pressed', (sk ? sk.classList.contains('is-on') : v === p[2]) ? 'true' : 'false'); }); }
  document.addEventListener('kb-secim', function(){ setTimeout(kpiEs, 0); }); document.addEventListener('kb-gez', kpiEs); kpiEs();

  /* ---------- para alanı (G60): <input class="finput" data-para> yalnız rakam ve virgül; binlik ayraçlı görünür, değeri data-sayi'da ---------- */
  kur('input[data-para]', function(i){
    i.type = 'text'; i.setAttribute('inputmode', 'decimal'); i.autocomplete = 'off';
    function bicim(v){ v = String(v).replace(/[^\d.,]/g, ''); var son = Math.max(v.lastIndexOf(','), v.lastIndexOf('.')), ond = ''; if (son > -1 && (v[son] === ',' || v.length - son <= 3)) { ond = v.slice(son + 1).replace(/\D/g, '').slice(0, 2); v = v.slice(0, son); } else son = -1; v = v.replace(/\D/g, '').replace(/^0+(?=\d)/, ''); i.setAttribute('data-sayi', v || ond ? (v || '0') + (ond ? '.' + ond : '') : ''); return v.replace(/\B(?=(\d{3})+$)/g, '.') + (son > -1 && v ? ',' + ond : ''); }
    function uygula(){ var sag = i.value.slice(i.selectionEnd == null ? i.value.length : i.selectionEnd).replace(/\D/g, '').length, y = bicim(i.value); if (y === i.value) return; i.value = y; if (document.activeElement !== i) return; var p = y.length; while (sag > 0 && p > 0) { p--; if (/\d/.test(y[p])) sag--; } try { i.setSelectionRange(p, p); } catch (x) {} }
    i.addEventListener('input', uygula); i.addEventListener('blur', function(){ i.value = i.value.replace(/,$/, ''); }); if (i.value) i.value = bicim(i.value);
  });

  /* ---------- Filtreler: seçeneği çok olan grupta arama (G51) ---------- */
  setTimeout(function(){ $$('.kb-arac-grup').forEach(function(g){
    var o = $$('.kb-secenek', g); if (o.length <= 10) return; var i = document.createElement('input'); i.type = 'search'; i.className = 'finput kb-grup-ara'; i.placeholder = 'Ara'; i.setAttribute('aria-label', tz(g.querySelector('legend').textContent) + ' içinde ara'); g.insertBefore(i, o[0]); g.classList.add('is-uzun');
    i.addEventListener('input', function(){ var q = kucuk(i.value); o.forEach(function(x){ x.hidden = kucuk(x.textContent).indexOf(q) < 0; }); });
  }); }, 0);

  /* ---------- SEO Skoru kartı: SEO alanları olan formda sağ sütuna kendiliğinden eklenir ---------- */
  (function(){
    var yan = document.querySelector('.side-card'), F = document.querySelector('[data-form]'); if (!yan || !F || yan.querySelector('[data-seo-skor]') || F.hasAttribute('data-seosuz')) return;
    var b = F.querySelector('[data-seo="baslik"], input[data-alan="seo-baslik"], #sBaslik'), a = F.querySelector('[data-seo="aciklama"], textarea[data-alan="seo-aciklama"], #sAciklama'); if (!b || !a) return;
    function es(k, el){ if (el && !F.querySelector('[data-seo="' + k + '"]')) el.setAttribute('data-seo', k); }
    es('baslik', b); es('aciklama', a); es('adres', F.querySelector('input[data-alan="slug"], #sSlug')); es('ad', F.querySelector('[data-kayit-adi], input.kb-buyuk'));
    es('kapak', F.querySelector('[data-ft-gorsel]')); es('metin', F.querySelector('.kb-editor:not([data-editor-kisa])'));
    $$('.kb-seo-kart, [data-eski-seo-skor]', yan).forEach(function(x){ x.remove(); });
    $$('.seo-score', yan).forEach(function(x){ var k = x.closest('.pnl-card'); if (k) k.remove(); });
    var K = document.createElement('section'); K.className = 'pnl-card'; K.innerHTML = '<div class="pc-head"><h2 class="pc-title">' + ik('fa-gauge') + 'SEO Skoru</h2></div><div class="pc-body" data-seo-skor></div>'; 
    var cv = yan.querySelector('[data-ceviri-kart]') || yan.querySelector(':scope > section, :scope > .pnl-card'); yan.insertBefore(K, cv ? cv.nextSibling : null); setTimeout(function(){ if (!K.querySelector('[data-seo-skor]').children.length && window.kbKur) window.kbKur(K); }, 0);
  })();

  /* ---------- listeler telefonda kart (G86): sayfa işaretlemeden çalışır; kapatmak için tabloda data-kartsiz ---------- */
  kur('.pnl-main table.ptable', function(T){
    if (T.hasAttribute('data-kartsiz') || T.closest('[data-v3-liste]') || !T.querySelector('td.kb-ana, th.kb-ana')) return;
    var L = T.closest('[data-liste]') || T.closest('.ptable-wrap') || T.parentNode, ths = $$('thead th', T);
    function satir(r){
      if (r._kart) return; r._kart = 1; var say = 0, durumVar = false;
      Array.prototype.forEach.call(r.cells, function(c, i){
        if (/(^| )m-/.test(c.className)) return;
        if (c.classList.contains('kb-sec-hucre')) return; if (c.classList.contains('kb-ana')) return;
        if (c.querySelector('.row-acts')) { c.classList.add('m-eylem'); return; }
        if (c.querySelector('.kb-tutamac')) { c.classList.add('m-tut'); return; }
        if (!durumVar && c.querySelector('.pstat')) { durumVar = true; c.classList.add('m-durum'); return; }
        var v = tz(c.textContent); if (!v && !c.querySelector('i,img,input,button') || v === '—' || v === '-' || v === '–' || c.classList.contains('kb-gizle-m') || say >= 4) { c.classList.add('m-yok'); return; }
        say++; c.classList.add('m-alt'); var t = ths[i] ? tz(ths[i].textContent) : ''; if (t) c.setAttribute('data-etk', t);
      });
      if (!durumVar) r.classList.add('m-durumsuz');
    }
    function hepsi(){ /* boş açılan listede düzen ilk satır gelince kurulur */
      if (!T.querySelector('tbody tr[data-satir]')) return;
      $$('tbody tr[data-satir]', T).forEach(satir); if (!L.hasAttribute('data-v3-liste')) L.setAttribute('data-v3-liste', T.querySelector('td.kb-sec-hucre') ? '' : 'sade');
    }
    hepsi();
    $$('tbody', T).forEach(function(b){ new MutationObserver(hepsi).observe(b, { childList: true }); });
  });
})();

/* küçük ortak davranışlar */
(function(){
  'use strict';
  /* onaydan sonra sayfa değiştir (Çöpe Taşı → liste) */
  document.addEventListener('kb-onaylandi', function(e){ var h = e.target.getAttribute && e.target.getAttribute('data-sonra-git'); if (h) { window.kbGecisOnayli = true; setTimeout(function(){ location.href = h; }, 900); } });
  /* kaydederken kapalı blokta eksik alan varsa blok açılır */
  document.addEventListener('click', function(e){ if (!e.target.closest || !e.target.closest('[data-kaydet]')) return; setTimeout(function(){ Array.prototype.forEach.call(document.querySelectorAll('.kb-blok.is-kapali > .kbl-govde .frow.has-error'), function(r){ var B = r.closest('.kb-blok'); while (B) { if (B.classList.contains('is-kapali')) { var d = Array.prototype.filter.call(B.querySelectorAll('[data-blok-katla]'), function(x){ return x.closest('.kb-blok') === B; })[0]; if (d) d.click(); } B = B.parentNode.closest('.kb-blok'); } }); }, 0); });
})();

/* ---------- dar masaüstü ve tablet: tablo yana kaymaz ----------
   Sığmayan tabloda önce kb-gizle-t, sonra kb-gizle-m, sonra sağdan başlayarak ikincil sütunlar geri çekilir; çekilen değer adın altında
   küçük satırda yazar (bilgi kaybolmaz). Ad, durum, işlem, seçim ve sıra sütunu hep görünür. Ölçüme göre çalışır, sabit kırılma noktası yok.
   Kapatmak için tabloda data-sutun-sabit ya da data-kartsiz. */
(function(){
  'use strict';
  var TEL = window.matchMedia('(max-width:760px)');
  function temiz(s){ return String(s || '').replace(/\s+/g, ' ').trim(); }
  function kurT(T){
    if (T._sigdir || T.hasAttribute('data-sutun-sabit') || T.hasAttribute('data-kartsiz') || !T.tHead || !T.tHead.rows[0]) return; T._sigdir = 1;
    var W = T.parentElement, bas = T.tHead.rows[0], N = bas.cells.length, gizli = [], sonG = -1, zam;
    function satirlar(){ var R = []; Array.prototype.forEach.call(T.tBodies, function(b){ Array.prototype.forEach.call(b.rows, function(r){ if (r.cells.length === N && r.hasAttribute('data-satir')) R.push(r); }); }); return R; }
    function gorunur(){ return satirlar().filter(function(r){ return r.offsetParent; }); }
    function bos(){ return TEL.matches || !T.offsetParent || T.closest('[data-gorunum="izgara"],[data-gorunum="takvim"]'); }
    function dar(){ var a = T.querySelector('tbody tr[data-satir]:not([hidden])>td.kb-ana'); return W.scrollWidth > W.clientWidth + 2 || (a && a.offsetWidth > 0 && a.offsetWidth < 170); }
    /* sıra: t, m, sonra sağdan sola kalanlar */
    function aday(){
      var R = gorunur(), A = [], i; /* boş listede yalnız başlıklara bakılır */
      function sabit(k){ var th = bas.cells[k], s = R[0] ? R[0].cells[k] : th; return k === 0 || k === N - 1 || /(^| )(kb-ana|kb-sec-hucre)( |$)/.test(th.className + ' ' + s.className) || R.some(function(r){ return r.cells[k].querySelector('.row-acts,.kg-acts,.kb-tutamac,.pstat,.toggle,input:not([type=hidden])'); }); }
      function ekle(sart){ for (i = N - 1; i > 0; i--) if (A.indexOf(i) < 0 && !sabit(i) && sart(bas.cells[i], R[0] ? R[0].cells[i] : bas.cells[i])) A.push(i); }
      ekle(function(h, c){ return h.classList.contains('kb-gizle-t') || c.classList.contains('kb-gizle-t'); });
      ekle(function(h, c){ return h.classList.contains('kb-gizle-m') || c.classList.contains('kb-gizle-m'); });
      ekle(function(){ return true; });
      return A;
    }
    /* iki satırlı hücre (.kb-alt-not) tek satıra inerken araya " · " girer */
    function hucreYazi(c){ var k = c.cloneNode(true); Array.prototype.forEach.call(k.querySelectorAll('.kb-alt-not'), function(n){ var o = n.previousSibling; while (o && !temiz(o.textContent)) o = o.previousSibling; if (temiz(n.textContent) && o && temiz(o.textContent)) n.insertAdjacentText('beforebegin', ' · '); }); return temiz(k.textContent); }
    function ciz(){
      Array.prototype.forEach.call(bas.cells, function(h, i){ h.classList.toggle('kb-dar-gizli', gizli.indexOf(i) > -1); });
      satirlar().forEach(function(r){
        var y = []; Array.prototype.forEach.call(r.cells, function(c, i){ var g = gizli.indexOf(i) > -1; c.classList.toggle('kb-dar-gizli', g); if (g) { var v = hucreYazi(c); if (v && !/^[—–-]$/.test(v)) y.push(temiz(bas.cells[i].textContent) + ': ' + (v.length > 48 ? v.slice(0, 47) + '…' : v)); } });
        var a = r.querySelector('td.kb-ana'); if (a) { if (y.length) a.setAttribute('data-dar', y.join(' · ')); else a.removeAttribute('data-dar'); }
      });
    }
    function olc(bastan){
      if (bos()) { if (gizli.length) { gizli = []; ciz(); } T.classList.remove('is-dar'); return; }
      if (bastan) { gizli = []; T.classList.remove('is-dar'); ciz(); }
      if (!dar()) { if (gizli.length) ciz(); return; }
      T.classList.add('is-dar'); if (!T.querySelector('td.kb-ana, th.kb-ana')) return;
      aday().forEach(function(i){ if (gizli.indexOf(i) < 0 && dar()) { gizli.push(i); ciz(); } });
    }
    function planla(bastan){ clearTimeout(zam); zam = setTimeout(function(){ olc(bastan); }, 40); }
    olc(true);
    if (window.ResizeObserver) new ResizeObserver(function(){ var g = W.clientWidth; if (g === sonG) return; sonG = g; requestAnimationFrame(function(){ planla(true); }); }).observe(W);
    /* satır eklenince ve sayfa/süzgeç değişince yalnız gerekiyorsa daralır; sütunlar ileri geri oynamaz */
    Array.prototype.forEach.call(T.tBodies, function(b){ new MutationObserver(function(){ planla(false); }).observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ planla(true); });
  }
  function hepsi(){ Array.prototype.forEach.call(document.querySelectorAll('.pnl-main table.ptable'), kurT); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(hepsi, 0); }); else setTimeout(hepsi, 0);
})();
