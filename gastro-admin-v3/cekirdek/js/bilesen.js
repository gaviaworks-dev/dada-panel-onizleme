/* =====================================================================
   ÇEKİRDEK · ORTAK BİLEŞEN DAVRANIŞI
   Sayfa yalnızca data- nitelikleriyle bildirir; modül kendi JS'ini yazmaz.
   - kb-secim: aranabilir açılır liste (süzgeçte ve formda aynı)
   - [data-liste]: veri tablosu (sekme, arama, süzgeç, seçim, toplu işlem, sayfalama bilgisi, durumlar)
   - satır tıklama ve küçük tanımlar: etkileşim sözleşmesi (PANEL.etkilesim; önizlemede ?etkilesim=)
   - çekmece / pencere / onay diyaloğu / kısa bildirim
   ===================================================================== */
(function(){
  var P = window.PANEL || {}, q = new URLSearchParams(location.search), doc = document.documentElement;
  var tr = function(s){ return (s || '').toLocaleLowerCase('tr'); };
  var sayiYaz = function(n){ return n.toLocaleString('tr-TR'); };

  /* ---------------- bileşen kurucuları ----------------
     window.kbKurucu(seçici, kur): bileşeni sayfada kurar ve kaydeder. window.kbKur(kök): çekmece, pencere ya da sonradan
     eklenen içerikteki henüz kurulmamış bileşenleri kurar ve rol görünürlüğünü yeniden uygular (kbAc bunu kendiliğinden çağırır). */
  var KURUCULAR = [];
  function kurucuCalistir(kok, sec, fn, i){
    var l = [];
    if(kok.matches && kok.matches(sec)) l.push(kok);
    if(kok.querySelectorAll) Array.prototype.push.apply(l, kok.querySelectorAll(sec));
    l.forEach(function(el){ var k = '_kbKur' + i; if(el[k]) return; el[k] = true; fn(el); });
  }
  window.kbKurucu = function(sec, fn){ KURUCULAR.push([sec, fn]); kurucuCalistir(document, sec, fn, KURUCULAR.length - 1); };
  /* ortak liste havuzu: .kb-secim-liste[data-liste-kaynak="tplId"] boşsa sayfadaki tek <template id="tplId"> içeriğiyle dolar
     (aynı uzun listeyi — ör. "Ana › Alt" kategori listesi — her form şablonunda tekrarlamamak için); seçili değer is-sec alır */
  window.kbKurucu('.kb-secim-liste[data-liste-kaynak]', function(L){
    if(L.children.length) return; var tp = document.getElementById(L.getAttribute('data-liste-kaynak')); if(!tp) return;
    L.appendChild(tp.content.cloneNode(true));
    var sc = L.closest('.kb-secim'), v = sc && sc.dataset.deger;
    if(v) Array.prototype.forEach.call(L.querySelectorAll('button[data-deger]'), function(o){ if(o.getAttribute('data-deger') === v) o.classList.add('is-sec'); });
  });
  /* kayıtta kapalı sayfaya bağlı parça: [data-sayfa-gerek="modul.sayfa"] o sayfa kapalıysa gizlenir (sekme, düğme, kart, rapor bölümü) */
  window.kbKurucu('[data-sayfa-gerek]', function(el){
    var s = ((window.PANEL || {}).sayfalar || {})[el.getAttribute('data-sayfa-gerek')];
    if(s && !s.acik){ el.hidden = true; el.setAttribute('data-kapali-sayfa', ''); }
  });
  window.kbKur = function(kok){ if(window.kbZorunluUygula) window.kbZorunluUygula(kok && kok.parentNode || document); KURUCULAR.forEach(function(x, i){ kurucuCalistir(kok || document, x[0], x[1], i); }); if(window.kbRolUygula) window.kbRolUygula(); };

  /* ---------------- zorunlu alan kuralı (sözleşme) ----------------
     Zorunlu alan ([data-zorunlu]) eksikken ana düğme pasif GÖRÜNÜR (.is-pasif) ama tıklanabilir kalır; tıklanınca eksik alanlar
     kırmızı çerçeve ve altında nedenle işaretlenir, ekran ilk eksik alana kayar (kapalı sekmedeyse sekme açılır).
     Ana düğmeler: kaydet çubuğundaki .btn-acc[data-kaydet], çekmece/pencere alt çubuğundaki .btn-acc, [data-dogrula="seçici"] taşıyan düğme. */
  /* zorunlu alanlar modül kaydından (ilke 7): form kabı [data-zorunlu-kayit="modul.form"], alanlar [data-alan-id="…"].
     yayin listesi → data-zorunlu (yayımlarken aranır), taslak listesi → data-zorunlu-taslak (taslak kaydında aranır).
     Etiketteki yıldız (*) da buradan çizilir; sayfada elle yıldız ya da data-zorunlu yazılmaz. */
  window.kbZorunluUygula = function(kok){
    (kok || document).querySelectorAll('[data-zorunlu-kayit]').forEach(function(F){
      var spec = (P.zorunlu || {})[F.getAttribute('data-zorunlu-kayit')]; if(!spec) return;
      F.querySelectorAll('[data-alan-id]').forEach(function(el){
        var id = el.getAttribute('data-alan-id'), y = (spec.yayin || []).indexOf(id) > -1, tz = (spec.taslak || []).indexOf(id) > -1;
        if(y) el.setAttribute('data-zorunlu', ''); else el.removeAttribute('data-zorunlu');
        if(tz) el.setAttribute('data-zorunlu-taslak', ''); else el.removeAttribute('data-zorunlu-taslak');
        var row = el.closest('.frow') || el.closest('.form-sec'), lab = row && row.querySelector(':scope > label, :scope > .flabel, :scope > .form-sec-tt');
        if(!lab) return;
        var s = lab.querySelector('.zorunlu');
        if(y && !s){ s = document.createElement('span'); s.className = 'zorunlu'; s.textContent = '*'; var ek = lab.querySelector('.fs-ek,.fdil,button'); lab.insertBefore(document.createTextNode(' '), ek || null); lab.insertBefore(s, ek || null); }
        if(s) s.hidden = !y;
      });
    });
  };
  window.kbZorunluUygula();

  window.kbAlanBos = function(el){
    if(el.matches('input[type=checkbox],input[type=radio]')) return !el.checked;
    if(el.matches('input,textarea,select')) return !el.value.trim();
    if(el.classList.contains('kb-secim')) return !el.dataset.deger;
    if(el.classList.contains('kb-cip-girdi')) return !el.querySelector('.kb-cip');
    if(el.hasAttribute('data-satir-liste')) return !el.querySelector('.km-satir'); /* satır listesi: en az bir satır (ör. infografik veri kaynağı) */
    if(el.hasAttribute('data-zorunlu-cip')) return !el.querySelector('.kb-cip');
    if(el.hasAttribute('data-slaytlar')) return !el.querySelector('.kb-slayt');
    if(el.hasAttribute('data-sirali-havuz')) return !el.querySelector('[data-siralanir] > .km-satir');
    if(el.classList.contains('kb-dosya')) return !el.querySelector('.kb-dosya-oge:not(.is-yukleniyor)');
    if(el.hasAttribute('data-ft-gorsel')) return !el.classList.contains('is-dolu'); /* medya.js görsel alanı: içinde [data-gorsel-hedef] yok, dolu olsa da boş sayılıyordu */
    if(el.hasAttribute('data-gorsel-alan')){ var gb = el.querySelector('[data-gorsel-bos]'); if(gb && !gb.hidden) return true; return Array.prototype.every.call(el.querySelectorAll('[data-gorsel-hedef]'), function(h){ return !h.style.backgroundImage || h.style.backgroundImage === 'none'; }); }
    if(el.classList.contains('kb-tarih-sec')) return !(el.querySelector('.kt-deger') || {}).textContent || !!el.querySelector('.kt-bos');
    if(el.querySelector('input[type=radio],input[type=checkbox]')) return !el.querySelector('input:checked');
    var ed = el.querySelector('.ProseMirror'); if(ed) return !ed.textContent.trim();
    return !el.textContent.trim();
  };
  window.kbEksikler = function(kok, tur){
    return Array.prototype.filter.call((kok || document).querySelectorAll(tur === 'taslak' ? '[data-zorunlu-taslak]' : '[data-zorunlu], [required]:not([data-zorunlu]):not(:disabled)'), function(el){ /* yalnız required yazan alan da sayılır */
      var g = el.closest('[hidden]'); if(g && !g.classList.contains('sa-form-panel')) return false;
      return window.kbAlanBos(el);
    });
  };
  window.kbEksikGoster = function(liste, sessiz){
    liste = [].concat(liste); if(!liste.length) return;
    liste.forEach(function(el){
      var row = el.closest('.frow') || (el.classList.contains('form-sec') ? el : el.parentNode); row.classList.add('has-error');
      if(!row.querySelector('.ferr')){ var f = document.createElement('div'); f.className = 'ferr'; f.innerHTML = '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span>'; f.querySelector('span').textContent = el.getAttribute('data-zorunlu-metin') || 'Bu alan zorunlu.'; row.appendChild(f); }
      var p = el.closest('.sa-form-panel'); if(p){ var s = document.querySelector('.sa-form-tab[data-panel="' + p.id + '"]'); if(s) s.classList.add('has-error'); }
    });
    var ilk = liste[0], p0 = ilk.closest('.sa-form-panel');
    if(p0 && p0.hidden){ var s0 = document.querySelector('.sa-form-tab[data-panel="' + p0.id + '"]'); if(s0) s0.click(); }
    setTimeout(function(){
      (ilk.closest('.frow') || ilk).scrollIntoView({ block:'center', behavior:'smooth' });
      var od = ilk.matches('input,textarea') ? ilk : ilk.querySelector('input:not([type=hidden]),button,textarea,.ProseMirror');
      if(od && od.focus) od.focus({ preventScroll:true });
    }, 30);
    if(!sessiz) window.kbBildir(liste.length === 1 ? 'Zorunlu alan eksik: işaretli alanı doldurun' : liste.length + ' zorunlu alan eksik; işaretli alanları doldurun', null, 'uyari');
  };
  function dogrulamaKoku(b){
    if(b.dataset.dogrula) return document.querySelector(b.dataset.dogrula);
    var kk = b.closest('.kb-kaydet'); if(kk && b.matches('[data-kaydet]')) return document.getElementById(kk.getAttribute('data-form-icin'));
    var kp = b.closest('.kb-cekmece,.kb-pencere'); if(kp && b.closest('.kb-kap-alt-cubuk')) return kp.querySelector('.kb-kap-govde');
    return null;
  }
  var ANA = '.kb-kaydet .btn-acc[data-kaydet], .kb-kaydet [data-kaydet][data-kaydet-tur="taslak"], .kb-kap-alt-cubuk .btn-acc, .btn-acc[data-dogrula], .btn-danger[data-dogrula]';
  window.kbPasifGuncelle = function(){
    document.querySelectorAll(ANA).forEach(function(b){
      var k = dogrulamaKoku(b); if(!k) return;
      var n = window.kbEksikler(k, b.dataset.kaydetTur).length;
      b.classList.toggle('is-pasif', n > 0); b.setAttribute('aria-disabled', n > 0 ? 'true' : 'false');
      if(n) b.title = n === 1 ? 'Zorunlu alan eksik' : n + ' zorunlu alan eksik'; else b.removeAttribute('title');
    });
  };
  document.addEventListener('click', function(e){
    var b = e.target.closest(ANA); if(!b) return;
    var k = dogrulamaKoku(b); if(!k) return;
    var eks = window.kbEksikler(k, b.dataset.kaydetTur); if(!eks.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.kbEksikGoster(eks);
  }, true);
  var pzZ = null;
  function pasifSonra(e){
    var r = e.target.closest && e.target.closest('.frow.has-error,.form-sec.has-error');
    if(r){ var z = r.querySelector('[data-zorunlu],[required]'); if(!z || !window.kbAlanBos(z)) r.classList.remove('has-error'); }
    clearTimeout(pzZ); pzZ = setTimeout(window.kbPasifGuncelle, 60);
  }
  ['input', 'change', 'kb-secim', 'kb-tarih', 'click'].forEach(function(o){ document.addEventListener(o, pasifSonra); });
  window.addEventListener('load', window.kbPasifGuncelle);

  /* dil çubuğu açıklaması (.kfb-not) satıra sığmadığı için ipucuna dönüşür: bilgi ikonu, metin üstüne gelince/odakta görünür */
  window.kbKurucu('.kfb-not', function(n){
    var m = n.textContent.trim(); n.classList.add('is-ipucu'); n.setAttribute('tabindex', '0'); n.setAttribute('role', 'note'); n.setAttribute('aria-label', m);
    n.innerHTML = '<i class="fa-solid fa-circle-info" aria-hidden="true"></i><span class="kfb-balon"></span>'; n.querySelector('.kfb-balon').textContent = m;
  });

  /* ---------------- etkileşim sözleşmesi ---------------- */
  var ETK = Object.assign({ satir:'sayfa', kucuk_tanim:'cekmece', onay:'pencere' }, P.etkilesim || {});
  var on = q.get('etkilesim');
  if(on === 'sayfa') ETK = { satir:'sayfa', kucuk_tanim:'cekmece', onay:'pencere' };
  if(on === 'cekmece') ETK = { satir:'cekmece', kucuk_tanim:'cekmece', onay:'pencere' };
  if(on === 'pencere') ETK = { satir:'sayfa', kucuk_tanim:'pencere', onay:'pencere' };
  doc.dataset.etkSatir = ETK.satir; doc.dataset.etkKucuk = ETK.kucuk_tanim;

  /* ---------------- kısa bildirim ---------------- */
  var tw = document.createElement('div'); tw.className = 'sa-toast-wrap'; tw.setAttribute('aria-live', 'polite');
  document.body.appendChild(tw);
  /* kbBildir(metin, geriAl, tür): tür 'basari' (varsayılan) | 'bilgi' | 'uyari' | 'hata'. Kısa bildirim hiçbir ekranda düğmelerin
     üstüne binmez: alttaki kaydet çubuğu ya da açık çekmece/pencere alt çubuğu sağ altta yer kaplıyorsa onun üstünde açılır. */
  var TUR = { basari:'fa-circle-check', bilgi:'fa-circle-info', uyari:'fa-triangle-exclamation', hata:'fa-circle-xmark' };
  function bildirimYeri(){
    var W = window.innerWidth, H = window.innerHeight, sol = W < 641 ? 0 : W - 24 - 400, alt = 24;
    document.querySelectorAll('.kb-kaydet, .kb-kap-alt-cubuk, .sa-modal-acts').forEach(function(el){
      var r = el.getBoundingClientRect(); if(!r.width || !r.height || r.top >= H || r.bottom <= 0) return;
      if(r.right < sol) return;                      /* bildirim sütunuyla yatayda kesişmiyor */
      if(r.bottom < H - 160) return;                 /* ekranın altında değil */
      alt = Math.max(alt, H - r.top + 12);
    });
    tw.style.bottom = alt + 'px';
  }
  window.kbBildir = function(metin, geriAl, tur){
    window.kbBildir.say = (window.kbBildir.say || 0) + 1;
    tur = TUR[tur] ? tur : 'basari';
    var t = document.createElement('div'); t.className = 'sa-toast ' + tur; t.setAttribute('role', tur === 'hata' || tur === 'uyari' ? 'alert' : 'status');
    t.innerHTML = '<i class="fa-solid ' + TUR[tur] + '" aria-hidden="true"></i><span></span>';
    t.querySelector('span').textContent = metin;
    if(geriAl){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Geri al';
      b.addEventListener('click', function(){ geriAl(); t.remove(); }); t.appendChild(b);
    }
    bildirimYeri();
    tw.appendChild(t); requestAnimationFrame(function(){ t.classList.add('show'); });
    setTimeout(function(){ t.classList.remove('show'); setTimeout(function(){ t.remove(); }, 300); }, tur === 'hata' || tur === 'uyari' ? 6500 : 5000);
  };
  window.addEventListener('scroll', function(){ if(tw.children.length) bildirimYeri(); }, { passive:true });
  window.addEventListener('resize', function(){ if(tw.children.length) bildirimYeri(); });

  /* ---------------- onay diyaloğu ---------------- */
  var ov = document.createElement('div'); ov.className = 'sa-modal-ov';
  ov.innerHTML = '<div class="sa-modal" role="alertdialog" aria-modal="true" aria-labelledby="kbOnayBas"><button type="button" class="kb-kapat sa-modal-kapat" data-onay-hayir aria-label="Kapat" title="Kapat"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button><div class="sa-modal-ico"><i class="fa-solid fa-trash" aria-hidden="true"></i></div>'
    + '<h2 id="kbOnayBas"></h2><p></p><div class="sa-modal-acts"><button type="button" class="btn btn-ghost" data-onay-hayir>Vazgeç</button><button type="button" class="btn btn-ghost" data-onay-ikinci hidden></button><button type="button" class="btn btn-danger" data-onay-evet></button></div></div>';
  document.body.appendChild(ov);
  var onayIs = null, onayIkinci = null, onayOnce = null;
  window.kbOnay = function(o){
    ov.querySelector('.sa-modal').classList.toggle('danger', !!o.tehlike);
    ov.querySelector('.sa-modal-ico i').className = 'fa-solid ' + (o.ikon || 'fa-trash');
    ov.querySelector('h2').textContent = o.baslik; ov.querySelector('p').textContent = o.metin;
    ov.querySelector('[data-onay-evet]').textContent = o.evet || 'Onayla';
    ov.querySelector('[data-onay-evet]').className = 'btn ' + (o.tehlike ? 'btn-danger' : 'btn-acc');
    /* üç seçenekli onay: o.ikinci = { ad, is, tehlike } (ör. "Kaydetmeden Çık"); o.vazgec = vazgeç düğmesinin adı (ör. "Sayfada Kal") */
    var ik = ov.querySelector('[data-onay-ikinci]'); ik.hidden = !o.ikinci; ik.textContent = o.ikinci ? o.ikinci.ad : ''; ik.className = 'btn ' + (o.ikinci && o.ikinci.tehlike ? 'btn-ghost danger' : 'btn-ghost');
    ov.querySelector('.sa-modal-acts [data-onay-hayir]').textContent = o.vazgec || 'Vazgeç';
    ov.querySelector('.sa-modal').classList.toggle('is-uclu', !!o.ikinci);
    onayIs = o.evetIs; onayIkinci = o.ikinci ? o.ikinci.is : null; onayOnce = document.activeElement;
    ov.classList.add('open'); ov.querySelector('.sa-modal-acts [data-onay-hayir]').focus();
  };
  function onayKapat(){ ov.classList.remove('open'); if(onayOnce && onayOnce.focus) onayOnce.focus(); }
  /* KURAL · her pencerede sağ üstte kapat (×): Vazgeç ile aynı iş, hiçbir işlem yapılmaz; Esc de aynı */
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && ov.classList.contains('open')){ e.stopPropagation(); onayKapat(); } }, true);
  ov.addEventListener('click', function(e){
    if(e.target === ov || e.target.closest('[data-onay-hayir]')) onayKapat();
    if(e.target.closest('[data-onay-evet]')){ onayKapat(); if(onayIs) onayIs(); }
    if(e.target.closest('[data-onay-ikinci]')){ onayKapat(); if(onayIkinci) onayIkinci(); }
  });

  /* ---------------- çekmece ve pencere ---------------- */
  var perde = document.createElement('div'); perde.className = 'kb-perde'; document.body.appendChild(perde);
  var kaplar = {};
  ['cekmece','pencere'].forEach(function(tur){
    var k = document.createElement(tur === 'cekmece' ? 'aside' : 'div');
    k.className = 'kb-' + tur; k.setAttribute('role', 'dialog'); k.setAttribute('aria-modal', 'true'); k.hidden = true;
    k.innerHTML = '<div class="kb-kap-bas"><div><h2></h2><div class="kb-kap-alt"></div></div><button type="button" class="kb-kapat" aria-label="Kapat"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><div class="kb-kap-govde"></div><div class="kb-kap-alt-cubuk" hidden></div>';
    document.body.appendChild(k); kaplar[tur] = k;
  });
  var acikKap = null, kapOnce = null;
  /* çekmece/pencere bir satırdan (satır tıklama, görüntüle, ⋯) açıldıysa o satır hatırlanır: içindeki onay zinciri satırın durumunu değiştirebilir */
  var sonSatir = null;
  document.addEventListener('click', function(e){ var r = e.target.closest && e.target.closest('tr[data-satir]'); var m = e.target.closest && e.target.closest('.kb-diger-menu'); sonSatir = r || (m && m._satir) || (e.target.closest && e.target.closest('.kb-cekmece,.kb-pencere') ? sonSatir : null); }, true);
  /* KURAL · kap başlığı: alt satır yalnız kısa bilgi. Kısa = en dar çekmecede (390 px telefon: 390 − 2×22 kenar − 36 kapat − 12 aralık
     = 298 px) başlık genişliğine sığan. Uzun açıklama başlıkta durmaz; gövdenin başına bilgi bandı olarak iner. Dönen: gövdeye inecek metin. */
  var KAP_EN = 298, olcCanvas;
  function kisaMi(metin){
    olcCanvas = olcCanvas || document.createElement('canvas'); var c = olcCanvas.getContext('2d');
    c.font = '500 12.5px ' + (getComputedStyle(document.body).fontFamily || 'sans-serif');
    return c.measureText(metin).width <= KAP_EN;
  }
  window.kbKapBaslik = function(k, baslik, alt){
    var h = k.querySelector('.kb-kap-bas h2'), a = k.querySelector('.kb-kap-bas .kb-kap-alt');
    if(h){ h.textContent = baslik; h.title = baslik; }
    var kisa = !alt || kisaMi(alt);
    if(a){ a.textContent = kisa ? alt : ''; a.title = kisa ? alt : ''; }
    return kisa ? '' : alt;
  };
  /* JS'le kurulan pencereler (etiketleme, medya, kırpma): başlıktaki alt satırı kurala göre yerleştir; gövde = başlığın sonraki kardeşi */
  window.kbKapDuzenle = function(kok){
    Array.prototype.forEach.call((kok || document).querySelectorAll('.kb-kap-bas'), function(b){
      var h = b.querySelector('h2'), a = b.querySelector('.kb-kap-alt'); if(!h) return;
      var m = kbKapBaslik(b, h.textContent, a ? a.textContent : '');
      var es = b.nextElementSibling; if(es && es.classList.contains('kb-kap-not')) es.remove();
      if(m){ var n = document.createElement('div'); n.className = 'kb-bant bilgi kb-kap-not'; n.innerHTML = '<i class="fa-solid fa-circle-info" aria-hidden="true"></i><span></span>'; n.querySelector('span').textContent = m; b.parentNode.insertBefore(n, b.nextSibling); }
    });
  };
  window.kbKapNot = function(govde, metin){
    var eski = govde.querySelector(':scope > .kb-kap-not'); if(eski) eski.remove();
    if(!metin) return;
    var n = document.createElement('div'); n.className = 'kb-bant bilgi kb-kap-not';
    n.innerHTML = '<i class="fa-solid fa-circle-info" aria-hidden="true"></i><span></span>'; n.querySelector('span').textContent = metin;
    var ilk = govde.firstElementChild, dil = ilk && ilk.classList.contains('kb-kap-dil') ? ilk : null; /* dil çubuğu gövdenin en üstünde kalır */
    govde.insertBefore(n, dil ? dil.nextSibling : govde.firstChild);
  };
  /* ---------------- KURAL · seçenek grubu (Ekip 25.11.2026) ----------------
     Tek seçimli (radio): 2–4 kısa seçenek → bölmeli seçici (eşit bölmeler, alanı doldurur, kayan vurgu, satıra kırılmaz);
       açıklamalı (<small> alt satırı olan) → eşit kutular: 2 yan yana, 3 yan yana, 4 → 2×2; 5 ve üzeri → aranabilir açılır liste.
     Çok seçimli (checkbox): eşit kutular; sütun sayısı son satırda tek kutu kalmayacak biçimde seçilir; en çok iki satır,
       aşarsa aranabilir açılır liste (çoklu seçim).
     Dar alanda sığmıyorsa hepsi alt alta tam genişlik (yarım dağılma yok). Girdiler yerinde kalır: form, zorunlu alan ve kayıt
     onları okur; açılır liste seçimi girdilere yazar. Kapsam dışı: araç satırı süzgeç paneli, [data-secenek-serbest]. */
  var SG = '.kb-secenek-grup, .ket-kategori, [data-secenek-grup], .kb-kart-sec', sgNo = 0; /* kart seçimi (açıklamalı radyo kartları) de aynı kurala uyar */
  function sgOgeler(g){ return Array.prototype.filter.call(g.children, function(c){ return c.tagName === 'LABEL' && c.querySelector('input[type=radio],input[type=checkbox]'); }); }
  function sgAd(o){ var b = o.querySelector('b'); return ((b || o).textContent || '').replace(/\s+/g, ' ').trim(); }
  function sgSutun(n){ if(n <= 3) return n; if(n === 4) return 2; for(var c = 4; c >= 2; c--){ if(n % c !== 1 && Math.ceil(n / c) <= 2) return c; } return 0; }
  function sgGuncelle(g){
    var og = sgOgeler(g), i = -1, sec = [];
    og.forEach(function(o, k){ if(o.querySelector('input').checked){ if(i < 0) i = k; sec.push(sgAd(o)); } });
    g.style.setProperty('--sg-i', Math.max(i, 0)); g.classList.toggle('is-bos', i < 0);
    var d = g._sgDd; if(!d) return;
    var l = d.querySelector('.ks-deger'); l.textContent = sec.length ? (sec.length > 2 ? sec.length + ' seçildi' : sec.join(', ')) : (g.getAttribute('data-bos') || 'Seçin');
    d.classList.toggle('is-dolu', sec.length > 0);
    d.querySelectorAll('.kb-secim-liste button').forEach(function(b, k){ var c = og[k] && og[k].querySelector('input').checked; b.classList.toggle('is-sec', !!c); b.setAttribute('aria-selected', c ? 'true' : 'false'); });
  }
  function sgDd(g, og, coklu){
    var id = 'kbSg' + (++sgNo), d = document.createElement('div');
    d.className = 'kb-secim kb-sg-acilir'; d.setAttribute('data-kuruldu', '1');
    d.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox"><span class="ks-deger"></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>'
      + '<div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-ara"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="Seçeneklerde ara"></div>'
      + '<div class="kb-secim-liste" role="listbox"' + (coklu ? ' aria-multiselectable="true"' : '') + '></div><div class="kb-secim-bos" hidden>Sonuç yok</div></div>';
    var L = d.querySelector('.kb-secim-liste'), ara = d.querySelector('.kb-secim-ara input'), btn = d.querySelector('.kb-secim-btn');
    og.forEach(function(o){ var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'option'); b.textContent = sgAd(o); var s = o.querySelector('small'); if(s){ var k = document.createElement('small'); k.textContent = s.textContent; b.appendChild(k); } L.appendChild(b); });
    L.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return; var k = Array.prototype.indexOf.call(L.children, b), inp = og[k] && og[k].querySelector('input'); if(!inp) return;
      if(coklu){ inp.checked = !inp.checked; } else { inp.checked = true; btn.click(); }
      inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
    });
    ara.addEventListener('input', function(){ var v = tr(ara.value.trim()), n = 0; Array.prototype.forEach.call(L.children, function(b){ var g2 = !v || tr(b.textContent).indexOf(v) > -1; b.hidden = !g2; if(g2) n++; }); d.querySelector('.kb-secim-bos').hidden = n > 0; });
    btn.addEventListener('click', function(){ setTimeout(function(){ if(btn.getAttribute('aria-expanded') === 'true'){ ara.value = ''; ara.dispatchEvent(new Event('input')); ara.focus(); } }, 0); });
    g.insertBefore(d, og[0]);
    return d;
  }
  /* isteğe bağlı tek seçim: [data-bosaltilir] taşıyan seçenek grubunda seçili seçeneğe yeniden tıklamak seçimi kaldırır (ör. video Tür Etiketi) */
  (function(){
    var once = null;
    document.addEventListener('pointerdown', function(e){ var l = e.target.closest && e.target.closest('[data-bosaltilir] label, [data-bosaltilir] .kb-secenek'); var i = l && l.querySelector('input[type=radio]'); once = i && i.checked ? i : null; }, true);
    document.addEventListener('click', function(e){
      var l = e.target.closest && e.target.closest('[data-bosaltilir] label, [data-bosaltilir] .kb-secenek'); var i = l && l.querySelector('input[type=radio]');
      if(!i || i !== once) return; once = null; e.preventDefault();
      setTimeout(function(){ i.checked = false; i.dispatchEvent(new Event('change', {bubbles:true})); var g = i.closest('[data-bosaltilir]'); if(g && g.classList) g.classList.add('is-bos'); }, 0);
    }, true);
  })();
  window.kbSecenekDuzenle = function(kok){
    (kok || document).querySelectorAll(SG).forEach(function(g){
      if(g.closest('.kb-arac, .kb-arac-filtre-pen, [data-secenek-serbest]')) return;
      var og = sgOgeler(g); if(og.length < 2) return;
      if(g.classList.contains('kb-kart-sec') && og.length > 4){ /* çok seçenekli kart seçimi ızgarada kalır; sütun sayısı yalnız kart bırakmayacak şekilde (genişliğe göre) */
        g.classList.remove('is-bolmeli', 'is-acilir', 'is-alt-alta'); if(!g.clientWidth){ g.classList.remove('is-kutu'); return; } /* gizli sekmede ölçülmez; görününce yeniden */ g.classList.add('is-kutu'); var n_ = og.length, en_ = Math.max(2, Math.floor((g.clientWidth + 10) / 190)), c_ = Math.min(n_, en_); /* en az 2 sütun (telefonda da) */
        while(c_ > 2 && n_ % c_ === 1) c_--; if(n_ % c_ === 1 && c_ === 2 && en_ >= 3) c_ = 3;
        if(n_ % c_ === 1){ g.classList.remove('is-kutu'); g.classList.add('is-alt-alta'); return; } /* yalnız kart kalacaksa alt alta */ g.style.setProperty('--sg-c', c_); return; }
      var radyo = og[0].querySelector('input').type === 'radio', acikla = og.some(function(o){ return o.querySelector('small'); }), n = og.length, acilir = false;
      g.classList.remove('is-bolmeli', 'is-kutu', 'is-alt-alta', 'is-acilir', 'is-olcu'); og.forEach(function(o){ o.hidden = false; }); if(g._sgDd) g._sgDd.hidden = true;
      g.style.setProperty('--sg-n', n);
      if(radyo && n >= 5) acilir = true;
      else {
        var c = radyo ? (n <= 3 ? n : 2) : sgSutun(n);
        if(!c) acilir = true;
        else {
          g.style.setProperty('--sg-c', c); g.classList.add(radyo && !acikla ? 'is-bolmeli' : 'is-kutu');
          if(g.getClientRects().length){
            var bol = g.classList.contains('is-bolmeli'); g.classList.add('is-olcu'); /* tek satır kuralı yalnız ölçülen (görünür) grupta */
            function sigmaz(){ return og.some(function(o){ return o.scrollWidth > o.clientWidth + 1 || (!bol && o.getBoundingClientRect().width < 104); }); }
            /* çoklu seçim (onay kutusu): yazı tek satır; sığmıyorsa önce sütun azalır (yalnız kalan kutu olmadan), en son alt alta */
            var yalniz = false;
            if(!radyo && !acikla) while(c > 2 && sigmaz()){ c--; if(n % c === 1){ if(c > 2) c--; else { yalniz = true; break; } } g.style.setProperty('--sg-c', c); }
            var dar = yalniz || sigmaz(); /* bölmeli: yalnız yazı sığmazsa */
            if(dar){ g.classList.remove('is-bolmeli'); g.classList.add('is-kutu', 'is-alt-alta'); }
          }
        }
      }
      if(acilir){ if(!g._sgDd) g._sgDd = sgDd(g, og, !radyo); og.forEach(function(o){ o.hidden = true; }); g._sgDd.hidden = false; g.classList.add('is-acilir'); }
      sgGuncelle(g);
    });
  };
  (function(){
    var bekle; function yap(){ clearTimeout(bekle); bekle = setTimeout(function(){ window.kbSecenekDuzenle(); }, 40); }
    document.addEventListener('change', function(e){ var g = e.target.closest && e.target.closest(SG); if(g) sgGuncelle(g); });
    window.addEventListener('resize', yap); window.addEventListener('load', yap);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab, [data-sekme], [data-tanim], [data-pencere], [data-ac]')) yap(); });
    if(document.readyState !== 'loading') window.kbSecenekDuzenle(); else document.addEventListener('DOMContentLoaded', function(){ window.kbSecenekDuzenle(); });
  })();

  /* KURAL · yapışkan alan: sağ sütun (.side-card) üst bar ile kaydet çubuğu arasına sığmıyorsa yapışkan olmaz (.is-akar).
     Sekme değişince, pencere boyu ya da sütunun içeriği değişince yeniden ölçülür. */
  window.kbYapiskanSigdir = function(){
    var ust = document.querySelector('.pnl-top'), uh = ust ? ust.getBoundingClientRect().height : 64, vh = window.innerHeight;
    var kk = Array.prototype.filter.call(document.querySelectorAll('.kb-kaydet'), function(k){ return k.getClientRects().length && getComputedStyle(k).position === 'sticky'; })[0];
    /* kaydet çubuğunun yapışık haldeki üst kenarı ölçülür (ekranın altına tam oturmayabilir); görünür değilse ekranın altı − çubuk boyu */
    var kr = kk && kk.getBoundingClientRect(), sinir = kk ? Math.min(kr.top < vh && kr.top > 0 ? kr.top : vh - kr.height, vh - kr.height) : vh;
    /* sayfa sonunda kaydet çubuğu yapışıklıktan çıkıp yukarı gelir: sınır onun en yüksek (son) konumu */
    if(kk && kk.previousElementSibling){ /* çubuğun akıştaki (yapışmamış) yeri: önceki kardeşin altı + üst boşluk */
      var de = document.documentElement, dogal = kk.previousElementSibling.getBoundingClientRect().bottom + window.scrollY + parseFloat(getComputedStyle(kk).marginTop);
      var sonUst = vh - (de.scrollHeight - dogal); if(de.scrollHeight > vh + 4) sinir = Math.min(sinir, Math.max(sonUst, uh + 160)); }
    /* KURAL · sağ sütun her düzenleme sayfasında yapışkandır, istisna yok (Ekip, 25.11.2026): üst barın altına yapışır;
       üst bar ile kaydet çubuğu arasına sığmayan sütun yine yapışkan kalır ve kendi içinde kayar (ince kaydırma çubuğu). */
    document.querySelectorAll('.side-card').forEach(function(s){
      s.classList.remove('is-akar'); s.style.top = '';
      if(getComputedStyle(s).position !== 'sticky'){ s.style.maxHeight = ''; s.classList.remove('is-uzun'); return; }
      /* içerik yüksekliği scrollHeight'ten okunur (sınır kaldırılmadan; kaydırmada yinelenince sütunun iç kaydırması sıfırlanmaz) */
      var bos = parseFloat(getComputedStyle(s).top) || (uh + 24), h = s.scrollHeight, mx = Math.floor(sinir - 8 - bos);
      if(bos + h + 8 > sinir){ if(s.style.maxHeight !== mx + 'px') s.style.maxHeight = mx + 'px'; s.classList.add('is-uzun'); } /* uzun sütun yapışkan kalır, kendi içinde kayar */
      else if(s.classList.contains('is-uzun')){ s.style.maxHeight = ''; s.classList.remove('is-uzun'); }
    });
  };
  (function(){
    var bekle; function yap(){ clearTimeout(bekle); bekle = setTimeout(window.kbYapiskanSigdir, 30); }
    document.addEventListener('kb-sekme', yap);
    window.addEventListener('scroll', function(){ if(document.querySelector('.side-card')) yap(); }, { passive:true }); /* sonradan büyüyen içerik (görsel, sekme) kaçmasın */
    window.addEventListener('resize', yap); window.addEventListener('load', yap);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab, [data-sekme], .kb-onizle-sec button')) yap(); });
    if(window.ResizeObserver) document.addEventListener('DOMContentLoaded', function(){ var ro = new ResizeObserver(yap); document.querySelectorAll('.side-card').forEach(function(s){ ro.observe(s); }); });
    if(document.readyState !== 'loading') yap(); else document.addEventListener('DOMContentLoaded', yap);
  })();
  window.kbAc = function(sablonId, tur, doldur){
    var s = document.getElementById(sablonId); if(!s) return;
    tur = 'pencere'; /* KURAL (G24) · yandan açılan panel yok; hepsi ortada pencere */
    var k = kaplar[tur];
    var altMetin = kbKapBaslik(k, s.dataset.baslik || '', s.dataset.alt || '');
    if(window.kbKapIkon) window.kbKapIkon(k, s); /* EK12 #16 */
    var govde = k.querySelector('.kb-kap-govde'), alt = k.querySelector('.kb-kap-alt-cubuk');
    var parca = s.content.cloneNode(true);
    var ac = parca.querySelector('.kb-kap-alt-cubuk');
    alt.innerHTML = ''; alt.hidden = !ac;
    if(ac){ while(ac.firstChild) alt.appendChild(ac.firstChild); ac.remove(); }
    /* KURAL (40) · tek kapatma: pencereyi sağ üstteki X kapatır; altta yalnız işlem düğmesi kalır */
    Array.prototype.forEach.call(alt.querySelectorAll('[data-kapat]'), function(x){ if(/^(Kapat|Tamam)$/.test(x.textContent.trim()) && !x.hasAttribute('data-bildir')) x.remove(); });
    if(!alt.querySelector('a,button,input')) alt.hidden = true;
    govde.innerHTML = ''; govde.appendChild(parca);
    kbKapNot(govde, altMetin);
    if(s.dataset.zorunluKayit) govde.setAttribute('data-zorunlu-kayit', s.dataset.zorunluKayit); else govde.removeAttribute('data-zorunlu-kayit');
    window.kbSecimKur(govde); window.kbSecimKur(alt);
    if(window.kbKur){ window.kbKur(govde); window.kbKur(alt); }
    window.kbSecenekDuzenle(govde); setTimeout(function(){ window.kbSecenekDuzenle(govde); }, 0); /* görünür olunca ölçü */
    setTimeout(function(){ govde.querySelectorAll('.sa-form-tabs').forEach(sekmeSigdir); }, 0);
    if(window.kbHizala){ var hz = function(){ window.kbTarihHizala && window.kbTarihHizala(); window.kbHizala(govde); }; k.hidden = false; hz(); setTimeout(hz, 0); }
    setTimeout(window.kbPasifGuncelle, 0); setTimeout(window.kbPasifGuncelle, 320); /* Safari: pencere açılma geçişi bitince de */
    if(doldur) doldur(k);
    var h2 = k.querySelector('.kb-kap-bas h2'); if(h2) h2.title = h2.textContent; /* doldur başlığı değiştirmiş olabilir */
    window.kbSayaclar(k);
    if(window.kbAcKapat) window.kbAcKapat();
    if(acikKap && acikKap !== k){ acikKap.classList.remove('open'); acikKap.hidden = true; }
    if(!acikKap) kapOnce = document.activeElement;
    acikKap = k; k._satir = sonSatir;
    clearTimeout(k._kbGizle); k.hidden = false; perde.classList.add('open');
    requestAnimationFrame(function(){ k.classList.add('open'); k.querySelector('.kb-kapat').focus(); });
    document.body.style.overflow = 'hidden';
  };
  window.kbKapat = function(){
    if(!acikKap) return;
    var k = acikKap; acikKap = null;
    k.classList.remove('open'); perde.classList.remove('open'); document.body.style.overflow = '';
    clearTimeout(k._kbGizle); k._kbGizle = setTimeout(function(){ if(acikKap !== k) k.hidden = true; }, 260);
    if(kapOnce && kapOnce.focus) kapOnce.focus();
  };
  perde.addEventListener('click', window.kbKapat);
  var acikTur = 'cekmece';
  function degerleriYaz(kaynak, k){
    Object.keys(kaynak.dataset).forEach(function(a){
      if(a.indexOf('deger') !== 0 || a === 'deger') return;
      var alan = (a.charAt(5).toLowerCase() + a.slice(6)).replace(/[A-Z]/g, function(m){ return '-' + m.toLowerCase(); }), v = kaynak.dataset[a];
      k.querySelectorAll('[data-alan="' + alan + '"]').forEach(function(el){
        if(el.matches('input[type=radio]')){ el.checked = el.value === v; }
        else if(el.matches('input,textarea')){ el.value = v; el.dispatchEvent(new Event('input', {bubbles:true})); }
        else if(el.classList.contains('kb-secim')){ var o = el.querySelector('button[data-deger="' + v + '"]'); if(o){ el.dataset.deger = v; el.classList.toggle('is-dolu', v !== ''); var l = el.querySelector('.ks-deger'); if(l) l.textContent = o.getAttribute('data-ad') || o.textContent; } }
        else if(el.classList.contains('kb-cip-girdi')){ if(el.kbDegerYaz) el.kbDegerYaz(v); else el.dataset.ilkDeger = v; }
        else el.textContent = v;
        if(el.classList.contains('kb-secim')) el.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger: v } })); /* bağlı havuzlar (data-ana-kaynak) yenilensin */
      });
    });
    if(window.kbDegerBag) window.kbDegerBag(kaynak, k); /* EK13 #19: bağlantı ve görsel alanları */
  }
  Object.keys(kaplar).forEach(function(t){
    kaplar[t].addEventListener('click', function(e){
      var kpt = e.target.closest('.kb-kapat,[data-kapat]'); if(kpt){ window.kbKapat(); if(kpt.dataset.bildir) window.kbBildir(kpt.dataset.bildir); return; }
      var sa = e.target.closest('[data-sablon-ac]');
      if(sa){
        e.preventDefault(); e.stopPropagation();
        var bildir = sa.dataset.bildirSonra;
        window.kbAc(sa.getAttribute('data-sablon-ac'), t, function(k){ degerleriYaz(sa, k); if(sa.dataset.baslikYaz) k.querySelector('h2').textContent = sa.dataset.baslikYaz; k.querySelectorAll('[data-yeni-kayitta-gizle]').forEach(function(x){ x.hidden = !sa.dataset.degerAd; }); });
        if(bildir) window.kbBildir(bildir);
      }
    });
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ if(ov.classList.contains('open')) onayKapat(); else window.kbKapat(); } });

  /* kategori ağacı (kb-agac): sil düğmesi. Kayıt varsa taşıyarak silme, yoksa ikinci onay; ikisinde de çöp ve geri al (B1). */
  function agacSil(b, agac){
    var ad = b.dataset.ad, ust = b.dataset.ust, haber = +b.dataset.haber || 0, alt = +b.dataset.alt || 0;
    var dugum = ust ? b.closest('li') : b.closest('details');
    function sil(hedef){
      if(dugum) dugum.hidden = true;
      window.kbBildir('“' + (ust ? ust + ' › ' : '') + ad + '” çöpe taşındı' + (hedef ? '; ' + haber.toLocaleString('tr') + ' haber “' + hedef + '” konusuna taşındı' : ''), function(){ if(dugum) dugum.hidden = false; });
    }
    if(!haber){ window.kbOnay({ tehlike:true, baslik:'“' + ad + '” silinsin mi?', metin:'Bu konuda haber yok. Çöpe gider, oradan geri alınabilir; işlem denetim izine yazılır.', evet:'Çöpe Taşı', evetIs: function(){ sil(null); } }); return; }
    var hedefler = [];
    (agac || document).querySelectorAll('details').forEach(function(d){
      var ana = (d.querySelector('summary [data-kat-sil]') || {}).dataset; if(!ana || (!ust && ana.ad === ad)) return;
      d.querySelectorAll('li [data-kat-sil]').forEach(function(x){ if(!(ust && x.dataset.ad === ad && x.dataset.ust === ust)) hedefler.push(ana.ad + ' › ' + x.dataset.ad); });
    });
    window.kbTasiSil({ ad: (ust ? ust + ' › ' : '') + ad, haber: haber, alt: alt, hedefler: hedefler, evetIs: sil });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-kat-sil]'); if(b){ e.preventDefault(); e.stopPropagation(); agacSil(b, b.closest('.kb-agac')); return; }
    var f = e.target.closest('[data-kat-sil-form]');
    if(f){ e.preventDefault(); var k = f.closest('.kb-cekmece,.kb-pencere'), adEl = k && k.querySelector('[data-alan="ad"]'), ad = adEl ? adEl.value.trim() : '';
      var sab = document.querySelector('template#hbKategoriler'), kok = sab ? sab.content : document, x = kok.querySelector('[data-kat-sil][data-ad="' + ad.replace(/"/g, '\\"') + '"]');
      if(!x){ window.kbBildir('Kaydedilmemiş kategori; silinecek bir şey yok'); return; }
      window.kbKapat(); agacSil(x, kok); }
  }, true);

  /* küçük tanımlar: [data-tanim="sablonId"] düğmesi sözleşmeye göre çekmece ya da pencere açar;
     sözleşme "sayfa" ise düğmenin href'ine gidilir */
  /* [data-pencere="sablonId"]: şablonu ortada PENCEREDE açar (onaydan büyük, gerekçe isteyen işler: reddet nedeni gibi). Olay yetkilendirmeli. */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pencere]'); if(!b) return;
    e.preventDefault(); e.stopPropagation();
    document.querySelectorAll('.kb-diger-menu.open').forEach(function(m){ m.classList.remove('open'); });
    var menu = b.closest('.kb-diger-menu'); var satir = b.closest('tr[data-satir],[data-kart]') || (menu && menu._satir) || null;
    window.kbAc(b.getAttribute('data-pencere'), 'pencere', function(k){ degerleriYaz(b, k); });
    /* tıklama burada durur; düğmeye kendi işini bağlayan panel bu olayı dinler (detail.satir) */
    b.dispatchEvent(new CustomEvent('kb-pencere-ac', { bubbles:true, detail:{ satir:satir } }));
  }, true);
  document.querySelectorAll('[data-tanim]').forEach(function(b){
    b.addEventListener('click', function(e){
      if(ETK.kucuk_tanim === 'sayfa' && b.getAttribute('href')) return;
      e.preventDefault(); window.kbAc(b.getAttribute('data-tanim'), ETK.kucuk_tanim);
    });
  });

  /* ---------------- sekmeli düzenleme: [data-sekmeli] içinde .sa-form-tab[data-panel] ---------------- */
  document.addEventListener('click', function(e){
    var s = e.target.closest('.sa-form-tab[data-panel]'); if(!s) return;
    var kap = s.closest('[data-sekmeli]') || document;
    (window.kbSekmeKendi ? window.kbSekmeKendi(kap, '.sa-form-tab[data-panel]', s) : kap.querySelectorAll('.sa-form-tab[data-panel]')).forEach(function(x){ var on = x === s; /* EK10: iç içe sekme */ x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
    (window.kbSekmeKendi ? window.kbSekmeKendi(kap, '.sa-form-panel', s) : kap.querySelectorAll('.sa-form-panel')).forEach(function(p){ p.hidden = p.id !== s.getAttribute('data-panel'); }); /* EK10 */
    yanDuzen((window.kbSekmeDis ? window.kbSekmeDis(s) : s).getAttribute('data-panel')); /* EK10: iç sekme dış sekmenin eylemlerini gizlemez */
    if(window.kbAracYerlestir) window.kbAracYerlestir(); /* gizli sekmede dar kipte kurulan araç satırı genişler */
    if(window.kbTarihHizala) window.kbTarihHizala(); if(window.kbHizala) window.kbHizala(); /* yeni görünen sekme hemen hizalanır */
  });
  /* KURAL · zaman çizgisi hizası: ilk öğesi tarih (.kb-tarih) olan satırlar (.km-satir) aynı kapta ise tarih sütunu ortak genişlik alır */
  window.kbTarihHizala = function(){
    var kaplar = [];
    document.querySelectorAll('.km-satir > .kb-tarih:first-child').forEach(function(t){ var k = t.parentNode.parentNode; if(kaplar.indexOf(k) < 0) kaplar.push(k); t.parentNode.classList.add('is-zaman'); });
    kaplar.forEach(function(k){
      var en = 0; k.querySelectorAll(':scope > .km-satir > .kb-tarih:first-child').forEach(function(t){ t.style.minWidth = '0'; var g = t.getBoundingClientRect().width; if(g > en) en = g; t.style.minWidth = ''; });
      if(en) k.style.setProperty('--zc-genislik', Math.ceil(en) + 'px');
    });
  };
  (function(){ var b_; function yap(){ clearTimeout(b_); b_ = setTimeout(window.kbTarihHizala, 30); }
    window.addEventListener('load', yap); window.addEventListener('resize', yap); if(document.fonts && document.fonts.ready) document.fonts.ready.then(yap);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab, [data-satir-ekle], [data-satir-sil]')) yap(); });
    document.addEventListener('input', function(e){ if(e.target.closest && e.target.closest('.km-satir')) yap(); });
    window.kbTarihHizala(); })();

  /* KURAL · hiza (Ekip): tekrarlayan satırlarda aynı görevdeki öğe bütün satırlarda aynı kenardan başlar.
     Çekirdek, aynı sınıftan en az üç yatay satırı olan listeleri kendisi hizalar:
       - ızgara satırları (her satır kendi ızgarası): sütun genişlikleri satırlar arasında eşitlenir (esnek sütun esnek kalır);
       - esnek (flex) satırlar: büyüyen öğeden önceki öğeler en genişine göre eşit genişlik alır; bir satırda eksik olan öğenin
         yerine görünmez yer tutucu konur (ör. kapat düğmesi olmayan "bu cihaz" satırı).
     Tablolar, çip ve seçenek grupları, önizlemeler kapsam dışı. Pencere boyu, sekme ve içerik değişince yeniden hesaplanır. */
  var HZ_ATLA = 'table, .chips, .kb-secenek-grup, .ket-kategori, .pager, .kb-arac, .row-acts, .ph-actions, .kb-takvim, [class*="oniz"], .kb-kirp, .pnl-menu, .sa-form-tabs, .kb-cip-girdi, .kit-satir, svg, .kb-kanallar, .kb-log';
  function hzAd(e){ return (typeof e.className === 'string' ? e.className.split(' ').filter(function(s){ return s && !/^is-|^has-|^kb-hiza-/.test(s); })[0] : '') || e.tagName.toLowerCase(); }
  function hzGor(e){ return e.getClientRects().length && !e.hidden; }
  window.kbHizala = function(kok){
    (kok || document).querySelectorAll('.kb-hiza-bos').forEach(function(x){ x.remove(); });
    (kok || document).querySelectorAll('[data-kb-hiza]').forEach(function(x){ x.style.gridTemplateColumns = ''; x.style.minWidth = ''; x.removeAttribute('data-kb-hiza'); });
    Array.prototype.forEach.call((kok || document).querySelectorAll('.pnl-main *, .kb-kap-govde *'), function(P){
      if(P.children.length < 3 || !hzGor(P) || P.closest(HZ_ATLA)) return;
      var R = Array.prototype.filter.call(P.children, hzGor); if(R.length < 3) return;
      var rk = hzAd(R[0]); R = R.filter(function(x){ return hzAd(x) === rk; }); if(R.length < 3) return;
      var L0 = R[0].getBoundingClientRect().left; if(R.some(function(x){ return Math.abs(x.getBoundingClientRect().left - L0) > 1; })) return;
      var cs0 = getComputedStyle(R[0]);
      if(/grid/.test(cs0.display)){
        var cols = R.map(function(x){ return getComputedStyle(x).gridTemplateColumns.split(' ').map(parseFloat); });
        var n = cols[0].length; if(n < 2 || cols.some(function(c){ return c.length !== n; })) return;
        var fark = false; for(var j = 0; j < n; j++){ var v = cols.map(function(c){ return c[j]; }); if(Math.max.apply(null, v) - Math.min.apply(null, v) > 1) fark = true; }
        if(!fark) return;
        var en = []; for(var j2 = 0; j2 < n; j2++) en.push(Math.max.apply(null, cols.map(function(c){ return c[j2]; })));
        var esnek = en.indexOf(Math.max.apply(null, en)); /* en geniş sütun esnek (1fr) kabul edilir */
        var tanim = en.map(function(w, j3){ return j3 === esnek ? 'minmax(0,1fr)' : Math.ceil(Math.min(w, (cols.map(function(c){ return c[j3]; }).sort(function(a, b){ return b - a; })[0]))) + 'px'; }).join(' ');
        R.forEach(function(x){ x.style.gridTemplateColumns = tanim; x.setAttribute('data-kb-hiza', ''); });
        return;
      }
      if(!/flex/.test(cs0.display) || cs0.flexDirection.indexOf('column') > -1 || cs0.flexWrap === 'wrap') return;
      var satirlar = R.map(function(x){ return Array.prototype.filter.call(x.children, function(c){ return hzGor(c) && !/absolute|fixed/.test(getComputedStyle(c).position); }); });
      var gi = satirlar.map(function(c){ for(var i = 0; i < c.length; i++){ if(parseFloat(getComputedStyle(c[i]).flexGrow) > 0) return i; } return -1; });
      if(gi.some(function(i){ return i < 0; })) return;
      /* büyüyen öğeden önceki öğeler: en genişine eşitle */
      var onceAd = {}; satirlar.forEach(function(c, r){ for(var i = 0; i < gi[r]; i++){ var k = hzAd(c[i]); (onceAd[k] = onceAd[k] || []).push(c[i]); } });
      Object.keys(onceAd).forEach(function(k){ var el = onceAd[k]; if(el.length < 2) return; var w = Math.max.apply(null, el.map(function(e){ return e.getBoundingClientRect().width; }));
        if(Math.max.apply(null, el.map(function(e){ return e.getBoundingClientRect().width; })) - Math.min.apply(null, el.map(function(e){ return e.getBoundingClientRect().width; })) > 1) el.forEach(function(e){ e.style.minWidth = Math.ceil(w) + 'px'; e.setAttribute('data-kb-hiza', ''); }); });
      /* büyüyen öğeden sonraki öğeler: aynı türden olanlar en genişine eşitlenir (sağ kenarlar hizalı kalır) */
      var sonraAd = {}; satirlar.forEach(function(c, r){ for(var i = gi[r] + 1; i < c.length; i++){ var k = hzAd(c[i]); (sonraAd[k] = sonraAd[k] || []).push(c[i]); } });
      Object.keys(sonraAd).forEach(function(k){ var el = sonraAd[k]; if(el.length < 2) return; var ws = el.map(function(e){ return e.getBoundingClientRect().width; }), w = Math.max.apply(null, ws);
        if(w - Math.min.apply(null, ws) > 1) el.forEach(function(e){ e.style.minWidth = Math.ceil(w) + 'px'; e.setAttribute('data-kb-hiza', ''); }); });
      /* büyüyen öğeden sonraki öğeler: eksik olana yer tutucu (sırası en kalabalık satırdan) */
      var ornek = satirlar.reduce(function(a, c, r){ var s = c.slice(gi[r] + 1); return s.length > a.length ? s : a; }, []);
      var sira = ornek.map(hzAd);
      if(sira.length) satirlar.forEach(function(c, r){
        var son = c.slice(gi[r] + 1), varAd = son.map(hzAd);
        sira.forEach(function(k, j){ if(varAd.indexOf(k) > -1) return;
          var b = document.createElement('span'); b.className = 'kb-hiza-bos'; b.setAttribute('aria-hidden', 'true'); b.style.width = Math.ceil(ornek[j].getBoundingClientRect().width) + 'px';
          var sonraki = null; for(var q = j + 1; q < sira.length && !sonraki; q++){ var ix = varAd.indexOf(sira[q]); if(ix > -1) sonraki = son[ix]; }
          R[r].insertBefore(b, sonraki || null); });
      });
    });
  };
  (function(){ var b_; function yap(){ clearTimeout(b_); b_ = setTimeout(function(){ window.kbHizala(); }, 60); }
    window.addEventListener('load', yap); window.addEventListener('resize', yap); if(document.fonts && document.fonts.ready) document.fonts.ready.then(yap);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab, [data-tanim], [data-pencere], [data-satir-ekle], [data-satir-sil], .chip[data-sekme], [data-pg]')) yap(); });
    document.addEventListener('kb-liste-suzuldu', yap, true);
    yap(); })();

  /* KURAL (2026-12-16) · sekmeler iki satıra kırılmaz ve "Diğer" menüsüne saklanmaz: tek satır, yatay kaydırmalı.
     Seçili sekme görünür alana kaydırılır (telefonda da her sekme parmakla kaydırılarak bulunur). */
  function sekmeSigdir(T){
    var dig = T.querySelector(':scope > .sa-form-diger'); if(dig) dig.remove();
    Array.prototype.forEach.call(T.querySelectorAll('.is-tasan'), function(x){ x.classList.remove('is-tasan'); });
    var on = T.querySelector(':scope > .sa-form-tab.is-on'); if(!on || T.scrollWidth <= T.clientWidth) return;
    var r = T.getBoundingClientRect(), o = on.getBoundingClientRect();
    if(o.left < r.left + 16) T.scrollLeft += o.left - r.left - 16; else if(o.right > r.right - 16) T.scrollLeft += o.right - r.right + 16;
  }
  window.kbSekmeSigdir = function(){ document.querySelectorAll('.sa-form-tabs').forEach(sekmeSigdir); };
  (function(){ var b_; function yap(){ clearTimeout(b_); b_ = setTimeout(window.kbSekmeSigdir, 40); }
    window.addEventListener('resize', yap); window.addEventListener('load', yap); if(document.fonts && document.fonts.ready) document.fonts.ready.then(yap);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab[data-panel], [data-tanim], [data-pencere]')) yap(); });
    if(window.ResizeObserver) new ResizeObserver(yap).observe(document.documentElement);
    window.kbSekmeSigdir(); })();

  /* sağ sütun sekmeye göre: önizlemesi olan sekmede önizleme en üstte ve yapışkan; data-one-cik kartı kendi sekmesinde üste çıkar */
  function yanDuzen(pid){
    /* sayfa başı eylemleri sekmeye göre: .ph-actions [data-panel-icin="p1 p2"] yalnız o sekmede görünür */
    document.querySelectorAll('.ph-actions [data-panel-icin]').forEach(function(x){ x.hidden = x.getAttribute('data-panel-icin').split(' ').indexOf(pid) === -1; });
    var yan = document.querySelector('.side-card'); if(!yan) return;
    var var_ = false;
    yan.querySelectorAll('[data-panel-icin]').forEach(function(x){ var on = x.getAttribute('data-panel-icin') === pid; x.hidden = !on; if(on) var_ = true; });
    /* kart sırası her sekmede aynı: önce sekmenin önizlemesi (varsa), sonra Yayın, sonra SEO Skoru (Ekip, 25.11.2026); data-one-cik artık sıra değiştirmez */
    yan.classList.toggle('kb-onizlemeli', var_);
  }
  /* sayfa içinden sekme açma: [data-sekme-git="panelId"] (ör. "Etiketleri Yönet") — sayfa yenilenmez, sekme açılır, kartın başına kayar */
  document.addEventListener('click', function(e){
    var g = e.target.closest && e.target.closest('[data-sekme-git]'); if(!g) return;
    var s = document.querySelector('.sa-form-tab[data-panel="' + g.getAttribute('data-sekme-git') + '"]'); if(!s) return;
    e.preventDefault(); s.click(); var k = s.closest('.pnl-card') || s; var ust = document.querySelector('.pnl-top');
    window.scrollTo({ top: Math.max(0, k.getBoundingClientRect().top + window.scrollY - (ust ? ust.offsetHeight : 64) - 12), behavior: 'smooth' });
  });
  /* açılışta seçili sekmeye göre sayfa başı eylemleri */
  (function(){ var on = document.querySelector('.sa-form-tab.is-on[data-panel]'); if(on) yanDuzen(on.getAttribute('data-panel')); else document.querySelectorAll('.ph-actions [data-panel-icin]').forEach(function(x){ var ilk = document.querySelector('.sa-form-tab[data-panel]'); if(ilk) x.hidden = x.getAttribute('data-panel-icin').split(' ').indexOf(ilk.getAttribute('data-panel')) === -1; }); })();
  /* sekmeye derin bağlantı: ?sekme=<panel id> (ör. site-ayarlari/index.html?sekme=sIletisim) */
  (function(){ var s = q.get('sekme'); if(!s) return; var b = document.querySelector('.sa-form-tab[data-panel="' + s + '"]'); if(b) setTimeout(function(){ b.click(); }, 0); })();
  var ilkSekme = document.querySelector('[data-sekmeli] > .sa-form-tabs .sa-form-tab.is-on, [data-sekmeli] .sa-form-tab.is-on'); if(ilkSekme) yanDuzen(ilkSekme.getAttribute('data-panel'));

  /* ---------------- karakter sayacı: [data-sayac="önerilen|sınır"] ---------------- */
  function sayacGuncelle(el){
    var m = el.getAttribute('data-sayac').split('|'), oner = +m[0], sinir = +(m[1] || m[0]);
    var n = (el.value !== undefined ? el.value : el.textContent).length;
    var kap = el.closest('.frow,.sc-field'); var cm = kap && kap.querySelector('.char-meter'); if(!cm) return;
    var b = cm.querySelector('b'); if(b) b.textContent = n + ' / ' + oner;
    cm.classList.toggle('warn', n > oner && n <= sinir); cm.classList.toggle('over', n > sinir);
    var cb = kap.querySelector('.kb-cubuk'); if(cb){ cb.querySelector('span').style.width = Math.min(100, n / sinir * 100) + '%'; cb.classList.toggle('warn', n > oner && n <= sinir); cb.classList.toggle('over', n > sinir); }
  }
  document.addEventListener('input', function(e){ if(e.target.matches && e.target.matches('[data-sayac]')) sayacGuncelle(e.target); });
  window.kbSayaclar = function(kok){ (kok || document).querySelectorAll('[data-sayac]').forEach(sayacGuncelle); };

  /* ---------------- adres (slug) üretimi: [data-slug-kaynak="#id"] ---------------- */
  window.kbSlug = function(s){
    var m = {'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
    return s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, function(c){ return m[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  };

  /* adres addan kendiliğinden üretilir (elle değiştirilmediyse); aynı data-alan'lı önizleme metinleri canlı güncellenir */
  document.addEventListener('input', function(e){
    var el = e.target; if(!el.matches) return;
    var kok = el.closest('.kb-kap-govde') || document;
    if(el.matches('[data-slug-hedef]')){
      var h = kok.querySelector('#' + el.getAttribute('data-slug-hedef'));
      if(h && !h.dataset.elle){ h.value = window.kbSlug(el.value); h.dispatchEvent(new Event('input', {bubbles:true})); }
    }
    if(el.matches('[id]') && kok.querySelector('[data-slug-hedef="' + el.id + '"]') && e.isTrusted) el.dataset.elle = '1';
    if(el.matches('input[data-alan],textarea[data-alan]')){
      kok.querySelectorAll('[data-alan="' + el.getAttribute('data-alan') + '"]').forEach(function(x){ if(x !== el && !x.matches('input,textarea,.kb-secim')) x.textContent = el.value; });
    }
  });

  /* ---------------- bildirim önizlemesi (telefon + web) ----------------
     KURAL: önizleme yazılan bildirim başlığını ve metnini gösterir; alan boşsa haberin başlığına ve spotuna düşer.
     Görsel: seçili kapak (kapak alanındaki ilk görsel); "Bildirim Görseli" kapalıysa görsel gizlenir. */
  window.kbPushOnizle = function(){
    var on = document.querySelectorAll('.kb-push, .kb-web-push'); if(!on.length) return;
    function deger(s){ var e = document.querySelector(s); return e && e.value ? e.value.trim() : ''; }
    var is_ = document.querySelector('[data-icerik-sec]'), sc = is_ && is_._kbSecili; /* push: bağlı haber (içerik seçici) */
    var bas = deger('[data-alan="push-baslik"]') || deger('input[data-alan="baslik"],textarea[data-alan="baslik"]') || (sc ? sc.baslik : '');
    var met = deger('[data-alan="push-metin"]') || deger('textarea[data-alan="spot"],input[data-alan="spot"]');
    var pg = document.querySelector('[data-push-gorsel] .kg-resim'), kap = document.querySelector('[data-alan-id="kapak"] .kg-resim, [data-gorsel-alan$=".kapak"] .kg-resim');
    var gorsel = (pg && pg.style.backgroundImage) || (kap ? kap.style.backgroundImage : '') || (sc && sc.gorsel ? 'url(' + sc.gorsel + ')' : '');
    var ac = document.querySelector('[data-push-gorsel], input[aria-label="Bildirim Görseli"]'), goster = !ac || ac.checked;
    on.forEach(function(o){
      var b = o.querySelector('b'), p = o.querySelector('p');
      if(b && bas) { b.textContent = bas; b.title = bas; }
      if(p && met) p.textContent = met;
      var r = o.querySelector('.kp-resim');
      if(!r && o.classList.contains('kb-web-push')){ r = document.createElement('span'); r.className = 'kp-resim'; o.appendChild(r); }
      if(r){ if(gorsel) r.style.backgroundImage = gorsel; r.hidden = !goster || !(gorsel || r.style.backgroundImage); }
    });
  };
  (function(){
    function yap(e){ if(!e || !e.target || !e.target.matches || e.target.matches('[data-alan="push-baslik"],[data-alan="push-metin"],[data-alan="baslik"],[data-alan="spot"],[data-push-gorsel],input[aria-label="Bildirim Görseli"]')) window.kbPushOnizle(); }
    document.addEventListener('input', yap); document.addEventListener('change', yap); document.addEventListener('kb-icerik', function(){ window.kbPushOnizle(); });
    function kur(){ window.kbPushOnizle(); var k = document.querySelector('[data-alan-id="kapak"], [data-gorsel-alan$=".kapak"]');
      if(k && window.MutationObserver) new MutationObserver(function(){ window.kbPushOnizle(); }).observe(k, { attributes: true, subtree: true, attributeFilter: ['style', 'hidden', 'class'] }); }
    if(document.readyState !== 'loading') setTimeout(kur, 0); else document.addEventListener('DOMContentLoaded', kur);
  })();

  /* ---------------- aranabilir açılır liste ---------------- */
  window.kbSecimKur = function(kok){ (kok || document).querySelectorAll('.kb-secim:not([data-kuruldu])').forEach(function(sc){ sc.setAttribute('data-kuruldu', '1');
    /* pencerede açılan formda da ortak liste önce dolar, sonra seçenekler bağlanır */
    var hl = sc.querySelector('.kb-secim-liste[data-liste-kaynak]'), hk = hl && !hl.children.length && document.getElementById(hl.getAttribute('data-liste-kaynak')); if(hk && hk.content) hl.appendChild(hk.content.cloneNode(true));
    /* KURAL (17.12.2026) · 10'dan çok seçeneği olan her açılır listede arama kutusu olur */
    var ml = sc.querySelector('.kb-secim-liste'); if(ml && !sc.querySelector('.kb-secim-ara') && ml.querySelectorAll('button[data-deger]:not([data-deger=""])').length > 10){
      var ar = document.createElement('div'); ar.className = 'kb-secim-ara'; ar.innerHTML = '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Ara" aria-label="Seçeneklerde ara" autocomplete="off">'; ml.parentNode.insertBefore(ar, ml);
      if(!sc.querySelector('.kb-secim-bos')){ var by = document.createElement('p'); by.className = 'kb-secim-bos'; by.hidden = true; by.textContent = 'Eşleşen seçenek yok'; ml.parentNode.insertBefore(by, ml.nextSibling); } }
    var btn = sc.querySelector('.kb-secim-btn'), ara = sc.querySelector('.kb-secim-ara input');
    var ops = sc.querySelectorAll('.kb-secim-liste button[data-deger]');
    var bos = sc.querySelector('.kb-secim-bos');
    if(ara){
      ara.addEventListener('input', function(){
        var v = tr(ara.value.trim()), n = 0;
        ops.forEach(function(o){ var g = !v || tr(o.textContent).indexOf(v) > -1; o.hidden = !g; if(g) n++; });
        sc.querySelectorAll('.ks-grup').forEach(function(g){ g.hidden = !!v; });
        if(bos) bos.hidden = n > 0;
      });
      btn.addEventListener('click', function(){ setTimeout(function(){ if(btn.getAttribute('aria-expanded') === 'true'){ ara.value = ''; ara.dispatchEvent(new Event('input')); ara.focus(); } }, 0); });
    }
    ops.forEach(function(o){
      o.addEventListener('click', function(){
        var d = o.getAttribute('data-deger');
        sc.dataset.deger = d;
        ops.forEach(function(x){ x.classList.toggle('is-sec', x === o && d !== ''); });
        var lbl = sc.querySelector('.ks-deger'); if(lbl) lbl.textContent = d === '' ? (sc.dataset.bos || 'Tümü') : o.getAttribute('data-ad') || o.firstChild.textContent;
        sc.classList.toggle('is-dolu', d !== '');
        var ki = sc.querySelector('.ks-ikon'), oi = o.querySelector('i'); if(ki && oi) ki.className = oi.className + ' ks-ikon';
        btn.click();
        sc.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:d } }));
      });
    });
  }); };
  window.kbSecimKur();

  /* ---------------- LİSTE ARAÇ SATIRI (Ekip kuralı: tek satır, sabit yükseklik, asla ikiye bölünmez) ----------------
     Sayfadaki mevcut işaretleme (.kb-liste-ust > .chips [+ .chip.kb-cop] ve .filter-bar > .fb-search, .kb-secim[data-suz], …)
     çalışma anında tek satıra toplanır: .filter-bar.kb-arac > .kb-arac-sol (durum sekmeleri) + .kb-arac-sag (arama, süzgeçler,
     görünüm değiştirici, diğer düğmeler, Çöp). Kurallar:
       - en çok 5 sekme görünür; fazlası "Diğer" menüsünde;
       - 2'den fazla süzgeç → tek "Filtreler" düğmesi (pencerede seçilir, çoklu seçim; düğmede açık süzgeç sayısı);
       - daralma sırası: (a) süzgeçler Filtreler'e, (b) arama büyüteç ikonuna (tıklanınca satır içinde açılır), (c) sekmeler Diğer'e;
       - açık süzgeçler yalnız varken altta ince etiket şeridinde + "Temizle"; yoksa yer tutmaz.
     Sayfa bir şey yazmaz; kalıba oturmayan (sekmesi chips olmayan, süzgeci kb-secim olmayan) parçalar sağda olduğu gibi kalır. */
  var aracSay = 0;
  function aracKur(ust, fb){
    var kap = (ust || fb).parentNode, n = ++aracSay;
    var satir = fb || document.createElement('div');
    if(!fb){ satir.className = 'filter-bar'; kap.insertBefore(satir, ust.nextSibling); }
    satir.classList.add('kb-arac');
    var eski = Array.prototype.slice.call(satir.childNodes);
    var sol = document.createElement('div'); sol.className = 'kb-arac-sol';
    var sag = document.createElement('div'); sag.className = 'kb-arac-sag';
    var cop = null, chips = null;
    if(ust){
      chips = ust.querySelector('.chips');
      cop = ust.querySelector('.chip.kb-cop') || (chips && chips.querySelector('.chip.kb-cop'));
      Array.prototype.slice.call(ust.childNodes).forEach(function(x){ if(x !== chips && x !== cop && x.nodeType === 1) sag.appendChild(x); });
      ust.remove();
    }
    eski.forEach(function(x){ if(x.nodeType === 1) sag.appendChild(x); });
    if(!chips){ chips = sag.querySelector(':scope > .chips'); }
    if(chips){ sol.appendChild(chips); if(!cop) cop = chips.querySelector('.chip.kb-cop'); }
    if(cop){ sag.appendChild(cop); }
    satir.innerHTML = ''; satir.appendChild(sol); satir.appendChild(sag);
    satir.dataset.arac = n;
    /* tarih aralığı (kb-aralik) satırda tek açılır düğme olur: "Tarih: Son 7 gün" */
    Array.prototype.forEach.call(sag.querySelectorAll(':scope > .kb-aralik'), function(A, k){
      var w = document.createElement('div'); w.className = 'kb-arac-aralik';
      w.innerHTML = '<button type="button" class="chip" data-acilir="kbAracTarih' + n + '_' + k + '" aria-expanded="false" aria-haspopup="dialog"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i><span class="kb-arac-yazi">Tarih: <b></b></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="pnl-menu kb-arac-aralik-pen" id="kbAracTarih' + n + '_' + k + '" role="dialog" aria-label="Tarih aralığı"></div>';
      A.parentNode.insertBefore(w, A); w.querySelector('.pnl-menu').appendChild(A);
      function etk(){ var on = A.querySelector('.ka-hazir .is-on'), d = Array.prototype.map.call(A.querySelectorAll('.kt-deger'), function(x){ return x.textContent.trim(); }).filter(Boolean);
        w.querySelector('b').textContent = on && on.dataset.aralik !== 'ozel' ? on.textContent.trim() : (d.length ? d.join(' – ') : 'Özel'); }
      ['click', 'kb-tarih', 'kb-aralik'].forEach(function(o){ A.addEventListener(o, function(){ setTimeout(etk, 0); }); });
      etk();
    });
    /* sağdaki chip ve düğmelerin yazısı ayrı sarılır: en dar kipte yalnız ikon ve sayaç kalır */
    function yaziSar(){ Array.prototype.forEach.call(sag.querySelectorAll(':scope > .chip, :scope > .kb-gorunum-sec .chip, :scope > .btn'), function(c){ /* EK11: yerlestir her seferinde çağırır */
      Array.prototype.slice.call(c.childNodes).forEach(function(x){ if(x.nodeType === 3 && x.nodeValue.trim()){ var s = document.createElement('span'); s.className = 'kb-arac-yazi'; s.textContent = x.nodeValue.trim(); c.replaceChild(s, x); } });
      if(c.querySelector(':scope > i')) Array.prototype.forEach.call(c.querySelectorAll(':scope > span:not([class])'), function(s){ s.className = 'kb-arac-yazi'; }); /* EK11: yazısı sınıfsız span'da olan ikonlu düğme */
    }); }
    yaziSar();

    /* sekmeler: en çok 5 görünür, fazlası Diğer */
    var diger = document.createElement('div'); diger.className = 'kb-arac-diger'; diger.hidden = true;
    diger.innerHTML = '<button type="button" class="chip" data-acilir="kbAracDiger' + n + '" aria-expanded="false" aria-haspopup="true"><span>Diğer</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="pnl-menu kb-arac-diger-menu" id="kbAracDiger' + n + '" role="menu"></div>';
    sol.appendChild(diger);
    var digerMenu = diger.querySelector('.pnl-menu'), digerBtn = diger.querySelector('button');
    var sekmeler = chips ? Array.prototype.filter.call(chips.querySelectorAll('.chip[data-sekme]'), function(c){ return !c.classList.contains('kb-cop'); }) : [];

    /* arama: büyüteç kipinde ikona küçülür */
    var ara = sag.querySelector(':scope > .fb-search');
    if(ara){
      var ab = document.createElement('button'); ab.type = 'button'; ab.className = 'ia-btn kb-arac-ara-btn'; ab.setAttribute('aria-label', 'Ara'); ab.innerHTML = '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>';
      ara.parentNode.insertBefore(ab, ara);
      ab.addEventListener('click', function(){ satir.classList.add('is-ara-acik'); var i = ara.querySelector('input'); if(i) i.focus(); });
      var ai = ara.querySelector('input');
      if(ai) ai.addEventListener('blur', function(){ setTimeout(function(){ if(!ai.value.trim() && !ara.contains(document.activeElement)) satir.classList.remove('is-ara-acik'); }, 120); });
      if(ai) ai.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ ai.value = ''; ai.dispatchEvent(new Event('input', { bubbles:true })); ai.blur(); satir.classList.remove('is-ara-acik'); } });
    }

    /* süzgeçler ve Filtreler penceresi */
    var suzler = Array.prototype.slice.call(sag.querySelectorAll(':scope > .kb-secim[data-suz]'));
    var filtre = null, etiket = null;
    if(suzler.length){
      filtre = document.createElement('div'); filtre.className = 'kb-arac-filtre'; filtre.hidden = true;
      filtre.innerHTML = '<button type="button" class="chip" data-acilir="kbAracFiltre' + n + '" aria-expanded="false" aria-haspopup="dialog" aria-label="Filtreler"><i class="fa-solid fa-sliders" aria-hidden="true"></i><span class="kb-arac-yazi">Filtreler</span><b class="ch-cnt" hidden></b></button><div class="pnl-menu kb-arac-filtre-pen" id="kbAracFiltre' + n + '" role="dialog" aria-label="Filtreler"></div>';
      sag.insertBefore(filtre, suzler[0]);
      var pen = filtre.querySelector('.pnl-menu');
      suzler.forEach(function(s){
        var ad = ((s.querySelector('.ks-etk') || {}).textContent || s.dataset.suz).replace(/:\s*$/, '');
        var g = document.createElement('fieldset'); g.className = 'kb-arac-grup'; g.dataset.suz = s.dataset.suz;
        g.innerHTML = '<legend>' + ad + '</legend>';
        Array.prototype.forEach.call(s.querySelectorAll('.kb-secim-liste button[data-deger]'), function(o){
          if(o.dataset.deger === '') return;
          var l = document.createElement('label'); l.className = 'kb-secenek';
          l.innerHTML = '<input type="checkbox" value="' + o.dataset.deger.replace(/"/g, '&quot;') + '"><span></span>';
          l.querySelector('span').textContent = o.getAttribute('data-ad') || o.firstChild.textContent;
          g.appendChild(l);
        });
        pen.appendChild(g);
      });
      var alt = document.createElement('div'); alt.className = 'kb-arac-filtre-alt'; alt.innerHTML = '<button type="button" class="kb-bag" data-arac-temizle>Temizle</button><button type="button" class="btn btn-acc btn-sm" data-arac-kapat>Uygula</button>';
      pen.appendChild(alt);
      pen.addEventListener('change', function(e){
        var g = e.target.closest('.kb-arac-grup'); if(!g) return;
        var s = suzler.filter(function(x){ return x.dataset.suz === g.dataset.suz; })[0]; if(!s) return;
        var vals = Array.prototype.map.call(g.querySelectorAll('input:checked'), function(i){ return i.value; });
        suzAyarla(s, vals);
      });
      pen.addEventListener('click', function(e){
        if(e.target.closest('[data-arac-temizle]')){ suzler.forEach(function(s){ suzAyarla(s, []); }); }
        if(e.target.closest('[data-arac-kapat]')){ filtre.querySelector('button').click(); }
      });
      /* etiket şeridi */
      etiket = document.createElement('div'); etiket.className = 'kb-arac-etiket'; etiket.hidden = true;
      satir.parentNode.insertBefore(etiket, satir.nextSibling);
      etiket.addEventListener('click', function(e){
        var x = e.target.closest('[data-etiket-kaldir]');
        if(x){ var s = suzler.filter(function(y){ return y.dataset.suz === x.dataset.suz; })[0]; var vals = (s.dataset.deger || '').split('|').filter(function(v){ return v && v !== x.dataset.deger; }); suzAyarla(s, vals); }
        if(e.target.closest('[data-arac-temizle]')) suzler.forEach(function(s){ suzAyarla(s, []); });
      });
      suzler.forEach(function(s){ s.addEventListener('kb-secim', function(){ setTimeout(senkron, 0); }); });
    }
    function suzAyarla(s, vals){
      var v = vals.join('|'); s.dataset.deger = v; s.classList.toggle('is-dolu', v !== '');
      var lbl = s.querySelector('.ks-deger');
      if(lbl){ if(!vals.length) lbl.textContent = s.dataset.bos || 'Tümü'; else if(vals.length === 1){ var o = s.querySelector('button[data-deger="' + vals[0].replace(/"/g, '\\"') + '"]'); lbl.textContent = o ? (o.getAttribute('data-ad') || o.firstChild.textContent) : vals[0]; } else lbl.textContent = vals.length + ' seçili'; }
      s.querySelectorAll('button[data-deger]').forEach(function(o){ o.classList.toggle('is-sec', vals.indexOf(o.dataset.deger) > -1); });
      s.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:v } }));
    }
    function senkron(){
      if(!filtre) return;
      var acik = 0, h = '';
      suzler.forEach(function(s){
        var vals = (s.dataset.deger || '').split('|').filter(Boolean), ad = ((s.querySelector('.ks-etk') || {}).textContent || '').replace(/:\s*$/, '');
        var g = filtre.querySelector('.kb-arac-grup[data-suz="' + s.dataset.suz + '"]');
        if(g) g.querySelectorAll('input').forEach(function(i){ i.checked = vals.indexOf(i.value) > -1; });
        vals.forEach(function(v){ acik++; var o = s.querySelector('button[data-deger="' + v.replace(/"/g, '\\"') + '"]'); var t = o ? (o.getAttribute('data-ad') || o.firstChild.textContent) : v;
          h += '<span class="kb-arac-etk"><span>' + ad + ': <b></b></span><button type="button" data-etiket-kaldir data-suz="' + s.dataset.suz + '" data-deger="' + v.replace(/"/g, '&quot;') + '" aria-label="Kaldır"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>';
          h = h.replace('<b></b>', '<b>' + String(t).replace(/</g, '&lt;') + '</b>'); });
      });
      var sb = filtre.querySelector('.ch-cnt'); sb.textContent = acik; sb.hidden = !acik;
      etiket.innerHTML = h + (acik ? '<button type="button" class="kb-bag" data-arac-temizle>Temizle</button>' : '');
      etiket.hidden = !acik;
    }

    /* yerleşim: sığmayana göre kip (0 normal · 1 Filtreler · 2 + arama ikonu · 3 + sekmeler Diğer'e) */
    function yerlestir(){
      yaziSar(); var kip = 0;
      function uygula(k, gorunurZorla){
        satir.dataset.kip = k;
        var filtreKip = !!filtre && suzler.length > 0; /* G51: tek süzgeç de Filtreler'de */
        if(filtre){ filtre.hidden = !filtreKip; suzler.forEach(function(s){ s.hidden = filtreKip; }); }
        /* yazı ya da odak varken kutu küçülmez; yer sekmelerden açılır. Telefonda (kip 4) ya da büyüteçten açıldıysa kutu satırı kaplar */
        var ag = ara && ara.querySelector('input'), kullanimda = !!ag && (ag === document.activeElement || !!ag.value.trim());
        if(kullanimda && (k > 3 || (k >= 2 && satir.clientWidth < 600))) satir.classList.add('is-ara-acik');
        satir.classList.toggle('is-ara-ikon', k >= 2 && !!ara && (!kullanimda || satir.classList.contains('is-ara-acik')));
        var gorunur = Math.min(5, sekmeler.length);
        if(k >= 3 && gorunurZorla != null) gorunur = gorunurZorla;
        sekmeler.forEach(function(c, i){ var icerde = i >= gorunur; if(icerde && c.parentNode !== digerMenu) digerMenu.appendChild(c); if(!icerde && c.parentNode !== chips) chips.appendChild(c); });
        if(chips) sekmeler.forEach(function(c, i){ if(i < gorunur) chips.appendChild(c); });
        diger.hidden = !digerMenu.children.length;
        digerGuncelle();
      }
      function sigan(){ var w = sol.clientWidth - (diger.offsetWidth || 90) - 8, t = 0, n2 = 0; for(var i = 0; i < sekmeler.length && i < 5; i++){ t += (sekmeler[i]._kbG || 110) + 8; if(t > w) break; n2++; } return n2; }
      sekmeler.forEach(function(c){ if(c.offsetWidth) c._kbG = c.offsetWidth; });
      /* gerçek ihtiyaç: görünen öğelerin genişliği (kapalı açılır menüler ölçüme girmez) */
      function genislik(kap){ var w = 0, n3 = 0; Array.prototype.forEach.call(kap.children, function(c){ if(c.hidden || c.classList.contains('pnl-menu') || !c.offsetWidth) return; w += (c === chips ? c.scrollWidth : c.offsetWidth); n3++; }); return w + Math.max(0, n3 - 1) * 8; }
      function tasiyor(){ var cs = getComputedStyle(satir), ic = satir.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); return genislik(sol) + genislik(sag) + 12 > ic + 1 || (chips && chips.offsetWidth > 0 && chips.scrollWidth > chips.clientWidth + 1); }
      satir.classList.remove('is-ikon');
      for(kip = 0; kip <= 2; kip++){ uygula(kip); if(!tasiyor()) break; }
      if(kip > 2){ /* (c) sekmeler Diğer'e: sığana kadar birer birer */
        for(var g = Math.min(5, sekmeler.length); g >= 1; g--){ uygula(3, g); if(!tasiyor()) break; }
        kip = tasiyor() ? 4 : 3;
      }
      if(kip > 3){ /* en dar kip: yalnız ikonlar; sekmelerin hepsi tek açılır düğmede, seçili sekmenin adıyla */
        uygula(4, 1); satir.classList.add('is-ikon');
        sekmeler.forEach(function(c){ if(c.parentNode !== digerMenu) digerMenu.appendChild(c); });
        diger.hidden = !sekmeler.length; digerGuncelle();
      }
    }
    function digerGuncelle(){
      var sec = Array.prototype.filter.call(digerMenu.children, function(c){ return c.classList.contains('is-on'); })[0];
      var ad = sec ? ((sec.querySelector('.kb-arac-yazi') || sec.childNodes[0] || {}).textContent || 'Diğer').trim() : 'Diğer';
      var hepsiMenude = chips && !chips.querySelector('.chip[data-sekme]');
      if(hepsiMenude && !sec){ var on = Array.prototype.filter.call(digerMenu.querySelectorAll('.chip'), function(c){ return c.classList.contains('is-on'); })[0]; if(on) ad = (on.childNodes[0].textContent || '').trim(); }
      digerBtn.querySelector('span').textContent = ad;
      digerBtn.classList.toggle('is-on', !!sec || hepsiMenude);
    }
    digerMenu.addEventListener('click', function(e){ if(e.target.closest('.chip')) setTimeout(function(){ digerGuncelle(); if(digerMenu.classList.contains('open')) digerBtn.click(); }, 0); });
    if(chips) chips.addEventListener('click', function(){ setTimeout(digerGuncelle, 0); });
    var zam; function yeniden(){ clearTimeout(zam); zam = setTimeout(yerlestir, 60); }
    var sonG = -1; /* EK11: kip değişince satırın yüksekliği değişir; yalnız genişlik değişimi yeniden yerleştirir (yoksa dar ekranda kip 2↔4 sonsuz döngü, liste titrer) */
    if(window.ResizeObserver) new ResizeObserver(function(){ var g = satir.clientWidth; if(g === sonG) return; sonG = g; requestAnimationFrame(yeniden); }).observe(satir); else window.addEventListener('resize', yeniden);
    yerlestir(); senkron();
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(yeniden);
    window.addEventListener('load', yeniden);
    satir._kbArac = { yerlestir: yerlestir, senkron: senkron };
  }
  /* sayfadaki bütün liste araç satırları: liste ve kart betikleri bağlanmadan önce toplanır */
  function ardisikBirlestir(fb){ /* aynı listenin art arda süzgeç satırları (tarih aralığı + arama gibi) tek satıra toplanır */
    while(fb && fb.nextElementSibling && fb.nextElementSibling.classList.contains('filter-bar') && !fb.nextElementSibling.classList.contains('kb-arac')){
      var sonraki = fb.nextElementSibling; while(sonraki.firstChild) fb.appendChild(sonraki.firstChild); sonraki.remove();
    }
    return fb;
  }
  function sonrakiSuzgec(u){ /* aynı kapta, tabloya ya da listeye gelmeden önceki ilk süzgeç satırı (arada not bloğu olabilir) */
    for(var e = u.nextElementSibling; e; e = e.nextElementSibling){
      if(e.classList.contains('filter-bar')) return e;
      if(e.matches('.ptable-wrap, table, [data-satirlar], .kb-liste-ust, .pnl-card, .kb-takvim, [data-kart-liste], .kb-entegre-izgara')) return null;
    }
    return null;
  }
  document.querySelectorAll('.kb-liste-ust').forEach(function(u){ var fb = sonrakiSuzgec(u); if(fb && fb !== u.nextElementSibling){ var ara0 = []; for(var e = u.nextElementSibling; e && e !== fb; e = e.nextElementSibling) ara0.push(e); ara0.forEach(function(x){ fb.parentNode.insertBefore(x, fb.nextSibling); }); } if(!fb && !u.querySelector('.chips')) return; /* sınıfı yalnız boşluk için taşıyan öğe (ör. açıklama paragrafı) araç satırı değildir */ aracKur(u, ardisikBirlestir(fb)); });
  document.querySelectorAll('.filter-bar:not(.kb-arac)').forEach(function(fb){ if(fb.isConnected && !fb.classList.contains('kb-arac')) aracKur(null, ardisikBirlestir(fb)); });
  window.kbAracYerlestir = function(){ document.querySelectorAll('.kb-arac').forEach(function(s){ if(s._kbArac) s._kbArac.yerlestir(); }); };

  /* ---------------- sayfalama (ortak: veri tablosu, ızgara, kart listesi) ----------------
     KURAL · sayfalama: alt satır tek, sabit yükseklik; sol "128 sonuçtan 26–50 · 6 sayfa" · orta ilk/önceki/numaralar
     (en çok 5 kutu, seçili sayfanın çevresinde kayan pencere, "…" yok)/sonraki/son (uçta pasif, gizlenmez) · sağ boş. Sayfa boyu sabit 25.
     Tek sayfada düğmeler görünmez, yükseklik aynı. Dar ekranda "26–50 / 128" ve "3 / 12". Sayfa değişince liste başına kayar,
     odak sayfalamada kalır. Kaptaki .pager işaretlemesi ne olursa olsun çekirdek kurar; yoksa ekler.
     kbSayfalaKur(kap, degisti) → { pager, bilgi, bilgiK, boy, sayfa, son, sinirla(toplam), ciz(toplam) } */
  window.kbSayfalaKur = function(L, degisti){
    var S = { boy: +(L.dataset.sayfaBoy || 25), sayfa: 1, son: 1 }; /* sayfa boyu sabit 25 (Ekip); sayfa başına seçimi yok */
    var pager = L.querySelector('.pager');
    if(!pager){ pager = document.createElement('div'); var tw = L.querySelector('.ptable-wrap, [data-kart-izgara]'); if(tw && tw.parentNode) tw.parentNode.insertBefore(pager, tw.nextSibling); else L.appendChild(pager); }
    pager.className = 'pager kb-sayfala';
    pager.innerHTML = '<div class="pager-info" aria-live="polite"><span class="pi-uzun"></span><span class="pi-kisa"></span></div>'
      + '<nav class="pager-btns" aria-label="Sayfalar"><button type="button" class="pg-btn pg-uc" data-pg="ilk" aria-label="İlk sayfa"><i class="fa-solid fa-angles-left" aria-hidden="true"></i></button>'
      + '<button type="button" class="pg-btn pg-uc" data-pg="onceki" aria-label="Önceki sayfa"><i class="fa-solid fa-angle-left" aria-hidden="true"></i></button>'
      + '<span class="pg-sayilar"></span><span class="pg-kisa"></span>'
      + '<button type="button" class="pg-btn pg-uc" data-pg="sonraki" aria-label="Sonraki sayfa"><i class="fa-solid fa-angle-right" aria-hidden="true"></i></button>'
      + '<button type="button" class="pg-btn pg-uc" data-pg="son" aria-label="Son sayfa"><i class="fa-solid fa-angles-right" aria-hidden="true"></i></button></nav>'
      + '<div class="pager-sag" aria-hidden="true"></div>'; /* sağ taraf boş; orta sütun tam ortada kalır */
    S.pager = pager; S.bilgi = pager.querySelector('.pi-uzun'); S.bilgiK = pager.querySelector('.pi-kisa');
    S.sinirla = function(toplam){ S.son = Math.max(1, Math.ceil(toplam / S.boy)); if(S.sayfa > S.son) S.sayfa = S.son; if(S.sayfa < 1) S.sayfa = 1; };
    /* en çok 5 kutu, seçili sayfanın çevresinde kayan pencere; uçta ilk/son numara ve "…" yok (o işi ilk/son düğmeleri görür).
       Kutu sayısı sayfadan sayfaya değişmez (toplam 5'ten azsa toplam kadar). */
    function sayilar(){ var n = S.son, s = S.sayfa, k = Math.min(5, n), bas = Math.max(1, Math.min(s - 2, n - k + 1)), d = [];
      for(var i = 0; i < k; i++) d.push(bas + i); return d; }
    S.ciz = function(toplam){
      var bas = toplam ? (S.sayfa - 1) * S.boy + 1 : 0, son = Math.min(toplam, S.sayfa * S.boy);
      S.bilgi.textContent = toplam ? sayiYaz(toplam) + ' sonuçtan ' + sayiYaz(bas) + '–' + sayiYaz(son) + ' · ' + sayiYaz(S.son) + ' sayfa' : 'Sonuç yok';
      S.bilgiK.textContent = toplam ? sayiYaz(bas) + '–' + sayiYaz(son) + ' / ' + sayiYaz(toplam) : 'Sonuç yok';
      pager.classList.toggle('is-tek', S.son <= 1);
      pager.querySelector('.pg-sayilar').innerHTML = sayilar().map(function(x){ return x === '…' ? '<span class="pg-ara" aria-hidden="true">…</span>' : '<button type="button" class="pg-btn pg-sayi' + (x === S.sayfa ? ' is-on' : '') + '" data-pg="' + x + '"' + (x === S.sayfa ? ' aria-current="page"' : '') + ' aria-label="Sayfa ' + x + '">' + x + '</button>'; }).join('');
      pager.querySelector('.pg-kisa').textContent = S.sayfa + ' / ' + S.son;
      [['ilk', S.sayfa <= 1], ['onceki', S.sayfa <= 1], ['sonraki', S.sayfa >= S.son], ['son', S.sayfa >= S.son]].forEach(function(x){ var b = pager.querySelector('[data-pg="' + x[0] + '"]'); b.disabled = x[1]; b.setAttribute('aria-disabled', x[1] ? 'true' : 'false'); });
    };
    pager.addEventListener('click', function(e){
      var b = e.target.closest('[data-pg]');
      if(!b || b.disabled) return;
      var p = b.dataset.pg, eski = S.sayfa;
      S.sayfa = p === 'ilk' ? 1 : p === 'son' ? S.son : p === 'onceki' ? S.sayfa - 1 : p === 'sonraki' ? S.sayfa + 1 : +p;
      if(S.sayfa === eski) return;
      degisti();
      var ust = document.querySelector('.pnl-top'), uh = ust ? ust.offsetHeight : 64;
      if(L.getBoundingClientRect().top < uh) window.scrollTo({ top: L.getBoundingClientRect().top + window.scrollY - uh - 12, behavior: 'smooth' });
      var oda = /^[0-9]+$/.test(p) ? pager.querySelector('.pg-sayi.is-on') : pager.querySelector('[data-pg="' + p + '"]');
      if(!oda || oda.disabled) oda = pager.querySelector('.pg-sayi.is-on'); if(oda) oda.focus();
    });
    return S;
  };

  /* ---------------- veri tablosu ---------------- */
  var YER_AD = { manset:'manşet', gunun5:'Günün 5\'i', bulten:'Akşam Bülteni' };
  function yerAdlari(r){ return (r.dataset.yerler || '').split(/\s+/).filter(Boolean).map(function(y){ return YER_AD[y] || y; }); }
  document.querySelectorAll('[data-liste]').forEach(function(L){
    /* liste kaydının adı: data-liste-ad="sayfa" (küçük harf, tekil); metinler buna göre yazılır. Varsayılan: haber. */
    var AD = L.dataset.listeAd || 'haber', BAD = AD.charAt(0).toLocaleUpperCase('tr') + AD.slice(1);
    /* gruplu liste: [data-liste][data-grupla] içinde birden çok tbody[data-satirlar][data-grup]; her grubun ilk satırı tr.kb-grup-bas
       (başlık, data-satir yok). Satırlar bütün gruplardan toplanır; görünür satırı kalmayan grup gizlenir. Gruplu listede sayfalama tek sayfa. */
    var govdeler = Array.prototype.slice.call(L.querySelectorAll('tbody[data-satirlar]')), govde = govdeler[0], grupla = L.hasAttribute('data-grupla');
    function satirTopla(){ return Array.prototype.slice.call(L.querySelectorAll('tbody[data-satirlar] tr[data-satir]')); }
    /* kart alanları: thead th[data-kart="ad|durum|neden|zaman|isaret|eylem|sec|…"] ızgara görünümünde hücrenin kart içindeki yerini verir;
       çekirdek değeri aynı sütundaki hücrelere aktarır (sayfa her hücreye yazmaz) */
    var kartTh = Array.prototype.slice.call(L.querySelectorAll('thead th'));
    if(kartTh.some(function(th){ return th.dataset.kart; })){
      L.setAttribute('data-kartli', '');
      L.querySelectorAll('tbody[data-satirlar] tr[data-satir]').forEach(function(r){ Array.prototype.forEach.call(r.children, function(td, i){ if(kartTh[i] && kartTh[i].dataset.kart && !td.dataset.kart) td.dataset.kart = kartTh[i].dataset.kart; }); });
    }
    var satirlar = satirTopla();
    var bosSatir = L.querySelector('tr.kb-bos-satir');
    var sekmeler = L.querySelectorAll('.chip[data-sekme]');
    var ara = L.querySelector('[data-liste-ara]');
    var suzler = L.querySelectorAll('.kb-secim[data-suz]');
    var toplu = L.querySelector('.kb-toplu'), cubuk = L.querySelector('.filter-bar');
    var hepsi = L.querySelector('[data-hepsini-sec]');
    var sayfaBoy, sayfa = 1, sonSayfa = 1, gecenler = [];
    var SY = window.kbSayfalaKur(L, function(){ uygula(); }), pager = SY.pager, bilgi = SY.bilgi, bilgiK = SY.bilgiK;
    sayfaBoy = SY.boy;
    var sekme = L.dataset.sekmeIlk || 'hepsi';
    /* data-suz-coklu: satır değeri "A|B|C" olabilir, süzgeç içerir eşleşmesi yapar (görselin birden çok kişisi gibi) */
    var coklu = {}, suzEk = {}; suzler.forEach(function(s){ if(s.hasAttribute('data-suz-coklu') || L.querySelector('tbody[data-satirlar] tr[data-' + s.dataset.suz + '*="|"]')) coklu[s.dataset.suz] = true; }); /* değerde | varsa kendiliğinden */
    /* görünüm: [data-gorunum-sec] düğmeleri (data-gorunum="izgara|liste") listeyi kart ızgarasına çevirir; seçim hatırlanır */
    var gorKey = 'kbGorunum:' + location.pathname + ':' + (L.id || '');
    /* kart görünümünde grup başına sütun: kart sayısına ve genişliğe göre; son satırda yalnız kart kalmaz (1 → tam genişlik, 2 → 2, 3 → 3, 4 → 2×2 …) */
    function kartSutun(){
      if(!L.hasAttribute('data-kartli') || L.dataset.gorunum !== 'izgara') return;
      L.querySelectorAll('tbody[data-grup]').forEach(function(g){
        var n = Array.prototype.filter.call(g.querySelectorAll(':scope > tr[data-satir]'), function(r){ return !r.hidden; }).length; if(!n) return;
        var en = Math.max(1, Math.floor((g.clientWidth + 12) / (340 + 12))), c = Math.min(n, en);
        while(c > 1 && n % c === 1) c--;
        g.style.setProperty('--kart-sutun', c); g.classList.toggle('is-tek-sutun', c === 1); g.classList.toggle('is-genis', c === 1 && g.clientWidth >= 760);
      });
    }
    if(window.ResizeObserver) new ResizeObserver(function(){ requestAnimationFrame(kartSutun); }).observe(L);
    function gorunum(g){ L.dataset.gorunum = g; setTimeout(kartSutun, 0); L.querySelectorAll('[data-gorunum-sec] [data-gorunum]').forEach(function(b){ var on = b.dataset.gorunum === g; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); try{ localStorage.setItem(gorKey, g); }catch(x){} }
    if(L.querySelector('[data-gorunum-sec]')){
      var gk = null; try{ gk = localStorage.getItem(gorKey); }catch(x){}
      gorunum(gk || L.dataset.gorunum || 'liste');
      L.querySelector('[data-gorunum-sec]').addEventListener('click', function(e){ var b = e.target.closest('[data-gorunum]'); if(b) gorunum(b.dataset.gorunum); });
    }
    /* gez: [data-gez-suz="kategori" data-v="Savunma"] düğmesi aynı listedeki kb-secim[data-suz] süzgecini ayarlar; tekrar tıklayınca kaldırır */
    /* dışarıdan gez (sayfa düzeyi, ?suz-): L._kbGez(anahtar, değer) — süzgeç seçimi varsa onu ayarlar, yoksa satırın data-<anahtar> eşitliği */
    L._kbGez = function(k, v){
      (L._kbGezSon = L._kbGezSon || {})[k] = v; setTimeout(function(){ L.dispatchEvent(new CustomEvent('kb-gez', { bubbles:true })); }, 0);
      var s = L.querySelector('.kb-secim[data-suz="' + k + '"]');
      if(s){ var o = s.querySelector('button[data-deger="' + v + '"]'); s.dataset.deger = v; s.classList.toggle('is-dolu', v !== ''); s.querySelectorAll('button[data-deger]').forEach(function(x){ x.classList.toggle('is-sec', x === o && v !== ''); });
        var lbl = s.querySelector('.ks-deger'); if(lbl) lbl.textContent = v === '' ? (s.dataset.bos || 'Tümü') : (o ? (o.getAttribute('data-ad') || o.firstChild.textContent) : v);
        s.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:v } })); }
      else { suzEk[k] = v; SY.sayfa = 1; uygula(); }
      L.querySelectorAll('[data-gez-suz="' + k + '"]').forEach(function(x){ var on = x.dataset.v === v && v !== ''; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
    };
    function suzDeger(r, k){ return (k.indexOf('-') > -1 ? r.getAttribute('data-' + k) : r.dataset[k]) || ''; } /* tireli süzgeç adı dataset'ten okunmaz */
    L._kbSay = function(k, v){ return satirlar.filter(function(r){ return gorunur(r) && r.dataset.durum !== 'cop' && (!v || ('|' + suzDeger(r, k) + '|').indexOf('|' + v + '|') > -1); }).length; };
    L.addEventListener('click', function(e){
      var b = e.target.closest('[data-gez-suz]'); if(!b || b.closest('[data-gez-kapsam]')) return;
      var k = b.dataset.gezSuz, v = b.classList.contains('is-on') ? '' : b.dataset.v, s = L.querySelector('.kb-secim[data-suz="' + k + '"]');
      L.querySelectorAll('[data-gez-suz="' + k + '"]').forEach(function(x){ x.classList.toggle('is-on', x === b && v !== ''); x.setAttribute('aria-pressed', x === b && v !== ''); });
      var o = s && s.querySelector('button[data-deger="' + v + '"]');
      if(s){
        s.dataset.deger = v; s.classList.toggle('is-dolu', v !== '');
        s.querySelectorAll('button[data-deger]').forEach(function(x){ x.classList.toggle('is-sec', x === o && v !== ''); });
        var lbl = s.querySelector('.ks-deger'); if(lbl) lbl.textContent = v === '' ? (s.dataset.bos || 'Tümü') : (o ? (o.getAttribute('data-ad') || o.firstChild.textContent) : v);
        s.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:v } }));
      } else { suzEk[k] = v; SY.sayfa = 1; uygula(); }
    }); /* data-sekme-ilk: "Tümü" sekmesi olmayan listelerde başlangıç (ör. AI havuzu, K6) */

    /* satırın kendi görünürlüğü: kapalı modül (data-modul-kapali) ve rol (data-roller) liste süzgecinden önce gelir */
    function gorunur(r){ if(r.hasAttribute('data-modul-kapali') || r.hasAttribute('data-kapali-sayfa')) return false; var rl = r.getAttribute('data-roller'); return !rl || rl.split(' ').indexOf(doc.dataset.rol) > -1; }
    /* tarih aralığı: satırın tarihi data-tarih, yoksa Zaman/Tarih sütunu, yoksa ilk .kb-tarih hücresi */
    var aralik = { bas:'', bit:'' };
    function gunu(r){
      var t = r.closest('table'), h = t && t.tHead && t.tHead.rows[0], i = h ? Array.prototype.findIndex.call(h.cells, function(c){ return /^(zaman|tarih)/.test(tr(c.textContent.trim())); }) : -1;
      var m = r.dataset.tarih || ((i > -1 && r.cells[i]) || r.querySelector('.kb-tarih') || r).textContent, x = /(\d{4})-(\d{2})-(\d{2})/.exec(m); if(x) return x[0];
      x = /(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(m); return x ? x[3] + '-' + ('0' + x[2]).slice(-2) + '-' + ('0' + x[1]).slice(-2) : '';
    }
    L.addEventListener('kb-aralik', function(e){ if(e.target.closest('[data-liste]') !== L) return; var d = e.detail || {}; if((d.bas || '') === aralik.bas && (d.bit || '') === aralik.bit) return; aralik = { bas: d.bas || '', bit: d.bit || '' }; SY.sayfa = 1; uygula(); });
    function uygula(){
      var v = ara ? tr(ara.value.trim()) : '', n = 0, suzVar = !!v;
      var sz = {}; suzler.forEach(function(s){ if(s.dataset.deger){ sz[s.dataset.suz] = s.dataset.deger; suzVar = true; } });
      Object.keys(suzEk).forEach(function(k){ if(suzEk[k]){ sz[k] = suzEk[k]; coklu[k] = true; suzVar = true; } });
      var ark = aralik.bas || aralik.bit; if(ark) suzVar = true;
      function gec(r){ /* arama ve süzgeçlerden geçiyor mu (sekmeden bağımsız) */
        if(ark){ var gn = gunu(r); if(!gn || (aralik.bas && gn < aralik.bas) || (aralik.bit && gn > aralik.bit)) return false; }
        if(v && tr(r.dataset.ara).indexOf(v) < 0) return false;
        return Object.keys(sz).every(function(k){ var rv = suzDeger(r, k), istek = sz[k].split('|'); return istek.some(function(x){ return coklu[k] || rv.indexOf('|') > -1 ? ('|' + rv + '|').indexOf('|' + x + '|') > -1 : rv === x; }); });
      }
      satirlar.forEach(function(r){
        var d = r.dataset.durum, g = gorunur(r) && (sekme === 'hepsi' ? d !== 'cop' : d === sekme) && gec(r);
        r._kbGecti = g; /* sayfalamadan önce süzgeçten geçti mi (bağlı takvim görünümü bunu okur) */
      });
      /* sekme sayaçları süzgeci izler: süzgeç ya da arama varken her sekme, süzgeçten geçen kayıtları sayar */
      if(suzVar) sekmeler.forEach(function(c){ if(c.dataset.sabit) return; var s = c.dataset.sekme, e = c.querySelector('.ch-cnt'); if(!e) return;
        e.textContent = sayiYaz(satirlar.filter(function(r){ return gorunur(r) && (s === 'hepsi' ? r.dataset.durum !== 'cop' : r.dataset.durum === s) && gec(r); }).length); });
      else if(L._kbSuzSayac) sayaclar();
      L._kbSuzSayac = suzVar;
      gecenler = satirlar.filter(function(r){ return r._kbGecti; });
      if(grupla) SY.boy = Math.max(SY.boy, gecenler.length || 1);
      sayfaBoy = SY.boy; SY.sinirla(gecenler.length); sayfa = SY.sayfa; sonSayfa = SY.son;
      var ilk_ = (sayfa - 1) * sayfaBoy;
      satirlar.forEach(function(r){ r.hidden = true; });
      gecenler.forEach(function(r, i){ var g = i >= ilk_ && i < ilk_ + sayfaBoy; r.hidden = !g; if(g) n++; });
      L.dispatchEvent(new CustomEvent('kb-liste-suzuldu', { detail:{ sekme: sekme } }));
      var ar = L.querySelector('.kb-arac'); if(ar && ar._kbArac && !ar._kbYerZam){ ar._kbYerZam = setTimeout(function(){ ar._kbYerZam = null; ar._kbArac.yerlestir(); }, 30); }
      if(bosSatir) bosSatir.hidden = n > 0;
      SY.ciz(gecenler.length);
      if(grupla) govdeler.forEach(function(g){ if(!g.hasAttribute('data-grup')) return; g.hidden = !g.querySelector('tr[data-satir]:not([hidden])'); var bas = g.querySelector('tr.kb-grup-bas .kgb-say'); if(bas) bas.textContent = g.querySelectorAll('tr[data-satir]:not([hidden])').length; });
      kartSutun();
      var tem = L.querySelector('[data-suz-temizle]'); if(tem) tem.hidden = !suzVar;
      secimGuncelle();
    }
    function secili(){ return satirlar.filter(function(r){ var k = r.querySelector('.kb-onay-kutu'); return k && k.checked && r._kbGecti; }); } /* sayfa değişince seçim korunur */
    function secimGuncelle(){
      var s = secili();
      satirlar.forEach(function(r){ var k = r.querySelector('.kb-onay-kutu'); r.classList.toggle('is-secili', !!(k && k.checked)); });
      if(toplu){ toplu.hidden = !s.length; var say = toplu.querySelector('[data-secili-say]');
        var sy = {}; s.forEach(function(r){ sy[Math.floor(gecenler.indexOf(r) / sayfaBoy)] = 1; }); var ks = Object.keys(sy).length;
        if(say) say.textContent = ks > 1 ? ks + ' sayfada ' + s.length + ' ' + AD + ' seçildi' : s.length + ' ' + AD + ' seçildi'; }
      if(cubuk) cubuk.hidden = !!s.length;
      if(hepsi){ var gor = satirlar.filter(function(r){ return !r.hidden; }), gs = gor.filter(function(r){ var k = r.querySelector('.kb-onay-kutu'); return k && k.checked; }).length; hepsi.checked = gor.length > 0 && gs === gor.length; hepsi.indeterminate = gs > 0 && gs < gor.length; }
    }
    function secimTemizle(){ satirlar.forEach(function(r){ var k = r.querySelector('.kb-onay-kutu'); if(k) k.checked = false; }); secimGuncelle(); }
    function sayaclar(){
      sekmeler.forEach(function(c){
        var s = c.dataset.sekme; if(c.dataset.sabit) return;
        var n = satirlar.filter(function(r){ return gorunur(r) && (s === 'hepsi' ? r.dataset.durum !== 'cop' : r.dataset.durum === s); }).length;
        var t = +(c.dataset.taban || 0) + n; c.dataset.toplam = t; var e = c.querySelector('.ch-cnt'); if(e) e.textContent = sayiYaz(t);
      });
    }

    sekmeler.forEach(function(c){
      c.addEventListener('click', function(){
        sekme = c.dataset.sekme; SY.sayfa = 1;
        sekmeler.forEach(function(x){ x.classList.toggle('is-on', x === c); x.setAttribute('aria-selected', x === c ? 'true' : 'false'); });
        secimTemizle(); uygula();
      });
    });
    if(ara) ara.addEventListener('input', function(){ SY.sayfa = 1; uygula(); });
    L.addEventListener('kb-secim', function(){ SY.sayfa = 1; uygula(); });
    L.querySelectorAll('[data-suz-temizle]').forEach(function(b){
      b.addEventListener('click', function(){
        if(ara) ara.value = '';
        var ah = L.querySelector('.kb-aralik [data-aralik="hepsi"]'); if(ah && (aralik.bas || aralik.bit)) ah.click();
        SY.sayfa = 1; suzler.forEach(function(s){ var t = s.querySelector('button[data-deger=""]'); delete s.dataset.deger; s.classList.remove('is-dolu'); var l = s.querySelector('.ks-deger'); if(l) l.textContent = s.dataset.bos || 'Tümü'; s.querySelectorAll('.is-sec').forEach(function(x){ x.classList.remove('is-sec'); }); });
        uygula();
      });
    });
    L.addEventListener('change', function(e){ var k = e.target; if(k.classList && k.classList.contains('kb-onay-kutu') && !k._kbSecBagli && k.closest('[data-liste]') === L && k.closest('tr[data-satir]')) secimGuncelle(); }); /* EK11 Y1: sonradan eklenen satırın seçim kutusu */
    if(hepsi) hepsi.addEventListener('change', function(){ satirlar.forEach(function(r){ if(!r.hidden){ var k = r.querySelector('.kb-onay-kutu'); if(k) k.checked = hepsi.checked; } }); secimGuncelle(); });
    L.querySelectorAll('[data-secim-temizle]').forEach(function(b){ b.addEventListener('click', secimTemizle); });

    /* toplu işlemler */
    L.querySelectorAll('[data-toplu]').forEach(function(b){
      b.addEventListener('click', function(){
        var s = secili(), is = b.dataset.toplu; if(!s.length) return;
        if(is === 'cop'){
          window.kbOnay({ tehlike:true, baslik: s.length + ' ' + AD + ' çöpe taşınsın mı?', metin:(L.dataset.listeCopNot || 'Seçilenler yayından kalkar ve Çöp sekmesine taşınır') + '; oradan geri alınabilir. İşlem denetim izine önceki ve sonraki haliyle yazılır.', evet:'Çöpe Taşı',
            evetIs: function(){ var eski = s.map(function(r){ return [r, r.dataset.durum]; }); s.forEach(function(r){ r.dataset.onceki = r.dataset.durum; r.dataset.durum = 'cop'; }); sayaclar(); secimTemizle(); uygula();
              window.kbBildir(s.length + ' ' + AD + ' çöpe taşındı', function(){ eski.forEach(function(x){ x[0].dataset.durum = x[1]; }); sayaclar(); uygula(); }); } });
        } else if(b.dataset.topluDurum){
          /* data-toplu-durum="okundu" [data-toplu-durum-ad] [data-toplu-durum-sinif]: seçili satırların durumu değişir; Geri al */
          var durHap = function(r){ /* Durum başlıklı sütundaki hap; başka hap (Çeviri, Grup) önce gelse de karışmaz */
            var t = r.closest('table'), h = t && t.tHead && t.tHead.rows[0], i = h ? Array.prototype.findIndex.call(h.cells, function(c){ return c.textContent.trim().toLocaleLowerCase('tr') === 'durum'; }) : -1;
            return (i > -1 && r.cells && r.cells[i] && r.cells[i].querySelector('.pstat')) || r.querySelector('.pstat'); };
          var eski2 = s.map(function(r){ var rz = durHap(r); return [r, r.dataset.durum, rz && rz.textContent, rz && rz.className]; });
          s.forEach(function(r){ r.dataset.durum = b.dataset.topluDurum; var rz = durHap(r); if(rz){ if(b.dataset.topluDurumAd) rz.textContent = b.dataset.topluDurumAd; if(b.dataset.topluDurumSinif) rz.className = 'pstat ' + b.dataset.topluDurumSinif; } });
          sayaclar(); secimTemizle(); uygula();
          window.kbBildir(b.dataset.bildir || (s.length + ' ' + AD + ' güncellendi'), function(){ eski2.forEach(function(x){ x[0].dataset.durum = x[1]; var rz = durHap(x[0]); if(rz){ rz.textContent = x[2]; rz.className = x[3]; } }); sayaclar(); uygula(); });
        } else {
          window.kbBildir(b.dataset.bildir || 'İşlem uygulandı'); secimTemizle();
        }
      });
    });

    /* dışarıdan durum değişince (onay zinciri vb.) sayaçlar ve görünüm yenilenir */
    document.addEventListener('kb-rol', function(){ sayaclar(); uygula(); });
    L.addEventListener('kb-liste-yenile', function(){ satirlar = satirTopla(); sayaclar(); uygula(); });

    /* satır: tıklama sözleşmeye göre; içindeki düğme ve bağlantılar kendi işini yapar */
    satirlar.forEach(function(r){
      r.addEventListener('click', function(e){
        if(e.target.closest('a,button,input,label,.row-acts')) return;
        /* kendi düzenleme sayfası olmayan küçük kayıt (API anahtarı, cron görevi): satır tıklama "görüntüle" eylemini yapar */
        if(!r.dataset.href){ var g = r.querySelector('.row-acts > :first-child'); if(g && !g.disabled) g.click(); return; }
        if(ETK.satir === 'sayfa'){ location.href = r.dataset.href; return; }
        var sab = L.dataset.ozetSablon; if(!sab) return;
        window.kbAc(sab, ETK.satir, function(k){
          k.querySelector('h2').textContent = r.dataset.turAd ? r.dataset.turAd + ' özeti' : 'Özet';
          k.querySelectorAll('[data-oz]').forEach(function(el){
            var a = el.getAttribute('data-oz'), v = r.dataset[a] || '';
            if(a === 'gorsel'){ el.classList.toggle('kb-yok', !v); el.style.backgroundImage = v ? 'url(' + v + ')' : ''; el.textContent = v ? '' : 'Görsel eksik'; }
            else if(a === 'href'){ el.setAttribute('href', r.dataset.href); }
            else el.textContent = v;
          });
        });
      });
      var k = r.querySelector('.kb-onay-kutu'); if(k){ k._kbSecBagli = true; k.addEventListener('change', secimGuncelle); } /* EK11 Y1 */
      var sil = r.querySelector('[data-sil]');
      if(sil) sil.addEventListener('click', function(){
        if(r.dataset.durum === 'cop'){ var k2 = dm && dm.querySelector('[data-kalici-sil]'); if(k2){ dm._satir = r; k2.click(); } return; }
        var b = r.dataset.baslik, yer = r.dataset.kullanim ? [r.dataset.kullanim] : yerAdlari(r);
        window.kbOnay({ tehlike:true, baslik:BAD + ' çöpe taşınsın mı?', metin:'“' + b + '” ' + (L.dataset.listeCopNot ? L.dataset.listeCopNot.charAt(0).toLocaleLowerCase('tr') + L.dataset.listeCopNot.slice(1) : 'yayından kalkar ve Çöp sekmesine taşınır') + '; oradan geri alınabilir.' + (yer.length ? (r.dataset.kullanim ? ' Kullanım: ' + r.dataset.kullanim + '.' : ' Bu kayıt ' + yer.length + ' yerde kullanılıyor (' + yer.join(', ') + '); oradan da çıkar, geri alınca döner.') : ''), evet:'Çöpe Taşı',
          evetIs: function(){ var eski = r.dataset.durum; r.dataset.onceki = eski; r.dataset.durum = 'cop'; sayaclar(); uygula(); window.kbBildir(BAD + ' çöpe taşındı', function(){ r.dataset.durum = eski; sayaclar(); uygula(); }); } });
      });
    });

    /* diğer menüsü: tek ortak menü, düğmenin altında açılır */
    var dm = L.querySelector('.kb-diger-menu');
    if(dm){
      document.body.appendChild(dm); dm.style.position = 'fixed';
      var dmBtn = null;
      L.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-diger]'); if(!b || b.closest('[data-liste]') !== L) return; /* EK11 Y1: sonradan eklenen satırda da (olay yetkilendirmesi) */
        (function(){
          e.stopPropagation();
          if(dmBtn === b && dm.classList.contains('open')){ dm.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); dmBtn = null; return; }
          if(dmBtn) dmBtn.setAttribute('aria-expanded', 'false');
          dmBtn = b; b.setAttribute('aria-expanded', 'true');
          var r = b.getBoundingClientRect();
          var row = b.closest('tr'), dr = row ? row.dataset.durum : '', rol = doc.dataset.rol;
          dm._satir = row;
          dm.querySelectorAll('[data-kosul-icin]:not([data-durum-icin])').forEach(function(x){ x.hidden = false; }); /* önceki satırdan kalan gizleme kalkar */
          dm.querySelectorAll('[data-durum-icin]').forEach(function(x){ x.hidden = x.getAttribute('data-durum-icin').split(' ').indexOf(dr) === -1; });
          dm.querySelectorAll('[data-roller]').forEach(function(x){ if(!x.hidden) x.hidden = x.getAttribute('data-roller').split(' ').indexOf(rol) === -1; });
          /* data-kosul-icin="nitelik:değer1 değer2": satırın data-<nitelik> değeri listede değilse kalem gizlenir (ör. gorsel:temiz kirpildi) */
          dm.querySelectorAll('[data-kosul-icin]').forEach(function(x){ if(x.hidden) return; var k = x.getAttribute('data-kosul-icin').split(':'), v = row ? (row.getAttribute('data-' + k[0]) || '') : ''; x.hidden = (k[1] || '').split(' ').indexOf(v) === -1; });
          dm.querySelectorAll('[data-modul-kapali]').forEach(function(x){ x.hidden = true; });
          var yl = row ? (row.dataset.yerler || '').split(/\s+/) : [];
          dm.querySelectorAll('[data-yer]').forEach(function(x){ var var_ = yl.indexOf(x.dataset.yer) > -1, ad = x.dataset.yerAd; x.classList.toggle('is-cikar', var_);
            x.querySelector('span').textContent = var_ ? ad + (ad === 'Manşet' ? 'ten' : ad === 'Akşam Bülteni' ? 'nden' : 'nden') + ' çıkar' : ad + (ad === 'Manşet' ? 'e' : ad === 'Akşam Bülteni' ? 'ne' : 'ne') + ' ekle'; });
          /* konum açılmadan önce, kalemler süzüldükten sonra hesaplanır: altta yer yoksa doğrudan üstte açılır (zıplama yok) */
          var h = dm.offsetHeight, alt = r.bottom + 6;
          dm.style.left = 'auto'; dm.style.right = (window.innerWidth - r.right) + 'px';
          dm.style.top = (alt + h > window.innerHeight - 8 ? Math.max(8, r.top - h - 6) : alt) + 'px';
          dm.classList.toggle('kb-yukari', alt + h > window.innerHeight - 8);
          dm._kbTetik = b; dm.classList.add('open');
        })();
      });
      document.addEventListener('click', function(e){ if(!e.target.closest('.kb-diger-menu') && dmBtn){ dm.classList.remove('open'); dmBtn.setAttribute('aria-expanded', 'false'); dmBtn = null; } });
      dm.querySelectorAll('[data-bildir]').forEach(function(x){ x.addEventListener('click', function(){ dm.classList.remove('open'); window.kbBildir(x.dataset.bildir); }); });
      var dmKapat = function(){ dm.classList.remove('open'); if(dmBtn){ dmBtn.setAttribute('aria-expanded', 'false'); dmBtn = null; } };
      dm.querySelectorAll('[data-yer]').forEach(function(x){ x.addEventListener('click', function(){
        var r = dm._satir; dmKapat(); if(!r) return;
        var yl = (r.dataset.yerler || '').split(/\s+/).filter(Boolean), y = x.dataset.yer, var_ = yl.indexOf(y) > -1, eski = r.dataset.yerler || '';
        r.dataset.yerler = (var_ ? yl.filter(function(z){ return z !== y; }) : yl.concat(y)).join(' ');
        window.kbBildir(var_ ? BAD + ' ' + YER_AD[y] + ' listesinden çıkarıldı' : BAD + ' ' + YER_AD[y] + ' listesine eklendi', function(){ r.dataset.yerler = eski; });
      }); });
      var kopyala = dm.querySelector('[data-kopyala]');
      if(kopyala) kopyala.addEventListener('click', function(){
        var a = dm._satir && dm._satir.querySelector('a.ia-btn[target]'); var u = a ? a.href : location.href;
        if(navigator.clipboard) navigator.clipboard.writeText(u).catch(function(){});
        dmKapat(); window.kbBildir('Bağlantı kopyalandı');
      });
      var geri = dm.querySelector('[data-geri-al]');
      if(geri) geri.addEventListener('click', function(){
        var r = dm._satir; dmKapat(); if(!r) return;
        r.dataset.durum = r.dataset.onceki || 'taslak'; sayaclar(); uygula();
        var dc = L.querySelector('.chip[data-sekme="' + r.dataset.durum + '"]'), dAd = dc ? dc.childNodes[0].textContent.trim().toLocaleLowerCase('tr') : r.dataset.durum;
        window.kbBildir(BAD + ' çöpten geri alındı (' + dAd + ')');
      });
      var kalici = dm.querySelector('[data-kalici-sil]');
      if(kalici) kalici.addEventListener('click', function(){
        var r = dm._satir; dmKapat(); if(!r) return;
        window.kbOnay({ tehlike:true, ikon:'fa-trash-can', baslik:BAD + ' kalıcı olarak silinsin mi?', metin:'“' + r.dataset.baslik + '” geri alınamayacak biçimde silinir. Bu işlem e-posta koduyla doğrulanır ve denetim izine yazılır.', evet:'Kalıcı Olarak Sil',
          evetIs: function(){
            var sil = function(){ satirlar = satirlar.filter(function(x){ return x !== r; }); r.remove(); sayaclar(); uygula(); window.kbBildir(BAD + ' kalıcı olarak silindi; denetim izine yazıldı'); };
            if(window.kbKod) window.kbKod({ baslik:'Kalıcı silmeyi doğrulayın', metin:'“' + r.dataset.baslik + '” geri alınamayacak biçimde silinecek.', evet:'Doğrula ve sil', evetIs: sil }); else sil();
          } });
      });
      window.addEventListener('scroll', function(e){ if(dmBtn && (!window.kbAcilirKaydir || window.kbAcilirKaydir(e, dm, dmBtn))){ dm.classList.remove('open'); dmBtn.setAttribute('aria-expanded', 'false'); dmBtn = null; } }, true);
    }


    /* önizleme durumları: ?durum=yukleniyor | hata | bos */
    var dur = q.get('durum');
    if(dur === 'yukleniyor' || dur === 'hata' || dur === 'bos'){
      govdeler.forEach(function(g){ g.hidden = true; });
      L.querySelectorAll('[data-durum-goster]').forEach(function(el){ el.hidden = el.getAttribute('data-durum-goster') !== dur; });
      satirlar = [];
    }

    sayaclar(); uygula();
    if(dur === 'yukleniyor' || dur === 'hata' || dur === 'bos'){ pager.classList.add('is-tek'); bilgi.textContent = bilgiK.textContent = dur === 'yukleniyor' ? 'Yükleniyor…' : '—'; if(bosSatir) bosSatir.hidden = true; }
    /* ?durum=<sekme>: sayaçtan ya da başka sayfadan gelen bağlantı listeyi o sekmede açar */
    else if(dur){ var dsk = Array.prototype.filter.call(L.querySelectorAll('.chip[data-sekme]'), function(c){ return c.getAttribute('data-sekme') === dur; })[0]; if(dsk && !dsk.classList.contains('is-on')) setTimeout(function(){ if(!dsk.classList.contains('is-on')) dsk.click(); }, 0); }
  });
  /* ---------------- sayfa düzeyi gez ve adresten süzgeç ----------------
     <nav class="kb-medya-gez kb-gez-sayfa" data-gez-kapsam="#kap"> [data-gez-suz="brans" data-v="Futbol"] …: kapsamdaki BÜTÜN listelere uygulanır
     (sekmelere bölünmüş Kulüpler / Ligler / Maçlar gibi). data-v="" temizler. Düğmedeki <span> sayısı açık sekmedeki listeye göre canlı.
     Adres: ?suz-<anahtar>=<değer> → sayfadaki listeler (ve gez düğmeleri) o süzgeçle açılır; süzgeç etiket şeridinde görünür, Temizle kaldırır. */
  function gezSay(N){
    var kap = document.querySelector(N.getAttribute('data-gez-kapsam')) || document, L = Array.prototype.filter.call(kap.querySelectorAll('[data-liste]'), function(x){ return x.getClientRects().length && x._kbSay; })[0];
    if(!L) return; N.querySelectorAll('[data-gez-suz]').forEach(function(b){ var s = b.querySelector('span'); if(s) s.textContent = sayiYaz(L._kbSay(b.dataset.gezSuz, b.dataset.v || '')); });
  }
  window.kbGezSayfa = function(N, k, v){
    var kap = document.querySelector(N.getAttribute('data-gez-kapsam')) || document;
    kap.querySelectorAll('[data-liste]').forEach(function(L){ if(L._kbGez) L._kbGez(k, v); });
    N.querySelectorAll('[data-gez-suz="' + k + '"]').forEach(function(x){ var on = (x.dataset.v || '') === v; x.classList.toggle('is-on', on && v !== ''); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  };
  document.querySelectorAll('[data-gez-kapsam]').forEach(function(N){
    N.addEventListener('click', function(e){ var b = e.target.closest('[data-gez-suz]'); if(!b) return; e.preventDefault();
      var v = b.classList.contains('is-on') ? '' : (b.dataset.v || ''); window.kbGezSayfa(N, b.dataset.gezSuz, v); });
    gezSay(N);
    document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('.sa-form-tab, .chip[data-sekme]')) setTimeout(function(){ gezSay(N); }, 0); });
  });
  (function(){ /* ?suz-<anahtar>=<değer> */
    var ver = []; q.forEach(function(v, k){ if(k.indexOf('suz-') === 0) ver.push([k.slice(4), v]); }); if(!ver.length) return;
    setTimeout(function(){ ver.forEach(function(x){
      var N = Array.prototype.filter.call(document.querySelectorAll('[data-gez-kapsam]'), function(n){ return n.querySelector('[data-gez-suz="' + x[0] + '"]'); })[0];
      if(N) window.kbGezSayfa(N, x[0], x[1]); else document.querySelectorAll('[data-liste]').forEach(function(L){ if(L._kbGez) L._kbGez(x[0], x[1]); });
    }); }, 0);
  })();


})();
/* EK BİLEŞENLER (2026-12-16) · ortak çekirdek: koşullu alan · nokta sahnesi
   Bu blok araclar/yama_ek7.py ile beş panelin bilesen.js'ine yazılır; elle değiştirme.

   1) KOŞULLU ALAN — canlıda bir alanın değerine göre görünen/gizlenen alanlar.
      <div class="frow" data-goster-eger="kapsam=belirli">…</div>          değer eşitse görünür
      data-goster-eger="durum=opsiyon|rezerve"                               birinden biri
      data-goster-eger="pay!=100"                                            eşit değilse
      data-goster-eger="hedef=*"                                             dolu ise
      Başvurulan alan aynı kapsamda (çekmece, form, sayfa) aranır: [data-alan], [data-alan-id], #id, [name].
      Değer: input/select/textarea değeri · radyo grubunda seçili olan · onay kutusunda işaretliyse value (yoksa "1"), değilse ""
      · .kb-secim'de data-deger · .kb-seg/[role=radiogroup]'da is-on/aria-pressed/aria-checked olanın data-deger'i.
      Gizlenen alan zorunluluk denetimine girmez (gizli üst öğe sayılmaz kuralı) ve kaydı bozmaz.

   2) NOKTA SAHNESİ — görsel üstünde sürükle-bırak nokta (canlı: yonetim-reklam-nokta.js).
      <div class="kb-nokta-sahne" data-ft-nokta-sahne="#listeKok" data-nokta-x="x" data-nokta-y="y" data-nokta-etiket="baslik"
           [data-nokta-olcek="1000"]>
        [<div class="kns-cerceveler"><button data-nokta-cerceve="masaustu" class="is-on">Masaüstü</button>
             <button data-nokta-cerceve="mobil" data-nokta-x="mx" data-nokta-y="my" data-nokta-oran="9/16">Mobil</button></div>]
        <div class="kns-alan" [data-gorsel-kaynak="#alanId" | data-gorsel="adres"] [data-nokta-oran="16/9"]></div>
      </div>
      Noktalar listedeki her tr[data-satir]'ın data-deger-x / data-deger-y değerlerinden çizilir; sürükleyince ya da ok
      tuşuyla (adım ölçeğin %1'i, Shift: %5) taşıyınca satıra ve [data-hucre="x|y"] hücrelerine yazılır, sayfa "kaydedilmedi" olur.
      Noktaya tıklayınca satırın düzenleme çekmecesi açılır; çekmecede X/Y kaydedilince (kb-liste-yenile) sahne yeniden çizilir.
      EK11 (2026-12-16):
      - Ölçek    data-nokta-olcek (sahnede ya da alanda): 100 = yüzde (varsayılan), 1000 = binde. Hücreye yüzde "12.5%", binde "125" yazılır.
      - Çoklu    birden çok .kns-alan aynı anda çizilir; her alan kendi data-nokta-x / data-nokta-y / data-nokta-oran /
                 data-nokta-ad'ını kullanır (yoksa sahneninkini). Örn. masaüstü x/y ile mobil mx/my: geniş ekranda yan yana (eşit
                 yükseklik), telefonda alt alta. Çerçeve düğmeleri isteğe bağlıdır (tek alanı çerçeveler arasında değiştirir).
      - Görsel   data-gorsel-kaynak="#alanId": görsel ve oran o medya alanından ([data-ft-gorsel] / [data-gorsel-alan]) alınır,
                 alan değişince güncellenir. data-gorsel="adres": sabit görsel. Sayfa satır içi stil yazmaz.
      E16 (2026-12-16):
      - Yedek    <div class="kns-alan" data-nokta-x="mx" data-nokta-y="my" data-nokta-yedek="x,y">: satırda alanın KENDİ x/y
                 değerlerinden biri boşsa nokta yedek özniteliklerden (data-deger-x / data-deger-y) çizilir; yedek de boşsa
                 is-yersiz kalır. Yedekten çizilen nokta .is-yedek (soluk, kesik kenar) ve aria-label'da "masaüstü konumundan"
                 yazar. Sürükleme ve ok tuşu yalnız alanın kendi özniteliklerine (mx/my) yazar; ok tuşu yedek konumdan başlar.
      EK13 (2026-12-16 · Gastro #44):
      - Görsel yedeği  <div class="kns-alan" data-gorsel-kaynak="[data-alan-id=mobil-gorsel]" data-gorsel-yedek="#ndGorsel">:
                 birincil kaynak boşsa yedeğin görseli (ve oranı) kullanılır; alan .is-gorsel-yedek alır. İki kaynak da izlenir:
                 birincile görsel yüklenince ya da kaldırılınca çerçeve hemen yenilenir. Kaynak seçicisi herhangi bir CSS seçicisidir.
      - Dizilim  sayfa sarmalı kendisi yazarsa <div class="kns-alanlar" data-dizilim="alt"> → her genişlikte alt alta.
                 Varsayılan (sarmalı çekirdek kurar ya da data-dizilim yok): genişte yan yana, telefonda alt alta (değişmedi).
      - Azami genişlik  .kns-alan[data-en-cok-genislik="358"] → alan en çok 358 px, ortalanır (oran korunur).

   3) ÜLKE KODLU TELEFON — yeni bileşen yok: çekirdekteki .kb-tel kullanılır (alan.js, ülke .kb-secim + ülkeye göre maske). */
(function(){
  'use strict';
  if (window.kbEkBilesen) return; window.kbEkBilesen = true;
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var kur = function(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); };
  function kirlet(el){ el.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: '' } })); }

  /* ---------- 1) koşullu alan ---------- */
  function kapsam(el){ return el.closest('.kb-cekmece, .kb-pencere, [data-form], form, main') || document; }
  function kaynak(K, ad){
    var e = null; try { e = K.querySelector('[data-alan="' + ad + '"], [data-alan-id="' + ad + '"], [name="' + ad + '"]'); } catch (x) {}
    if (!e) { var i = document.getElementById(ad); if (i && (K === document || K.contains(i))) e = i; }
    return e;
  }
  function deger(e){
    if (!e) return '';
    if (e.matches('input[type=radio]')) { var s = (e.form || kapsam(e)).querySelector('input[type=radio][name="' + e.name + '"]:checked'); return s ? s.value : ''; }
    if (e.matches('input[type=checkbox]')) return e.checked ? (e.getAttribute('value') || '1') : '';
    if (e.matches('input, select, textarea')) return String(e.value || '').trim();
    if (e.hasAttribute('data-deger')) return e.getAttribute('data-deger') || '';
    var on = e.querySelector('.is-on[data-deger], [aria-pressed=true][data-deger], [aria-checked=true][data-deger], input:checked');
    if (on) return on.getAttribute('data-deger') || on.value || '';
    return '';
  }
  function tutar(kural, K, B){ /* B: en yakın blok; aynı adlı alan birden çok blokta olabilir */
    return kural.split('&').every(function(p){
      var m = /^\s*([^!=]+?)\s*(!?=)\s*(.*)$/.exec(p); if (!m) return true;
      var v = deger((B && kaynak(B, m[1])) || kaynak(K, m[1])), ler = m[3].split('|').map(function(x){ return x.trim(); });
      var esit = ler.some(function(x){ return x === '*' ? !!v : x === v; });
      return m[2] === '=' ? esit : !esit;
    });
  }
  function degerlendir(K){
    $$('[data-goster-eger]', K).forEach(function(el){
      var g = !tutar(el.getAttribute('data-goster-eger'), kapsam(el), el.closest('.kb-blok'));
      if (g === el.hidden) return;
      el.hidden = g; el.classList.toggle('is-kosul-gizli', g);
      if (g) { var r = el.matches('.frow') ? el : el.closest('.frow'); if (r) r.classList.remove('has-error'); }
    });
    if (window.kbPasifGuncelle) window.kbPasifGuncelle();
  }
  var SIRA = null;
  function planla(){ if (SIRA) return; SIRA = setTimeout(function(){ SIRA = null; degerlendir(document); }, 0); }
  ['input', 'change', 'click', 'kb-secim'].forEach(function(t){ document.addEventListener(t, function(e){ if (document.querySelector('[data-goster-eger]')) planla(); }, true); });
  kur('[data-goster-eger]', function(){ planla(); setTimeout(planla, 80); });
  window.kbKosulDegerlendir = function(K){ degerlendir(K || document); };

  /* ---------- 2) nokta sahnesi ---------- */
  function sayi(v, ol){ var n = parseFloat(String(v || '').replace(',', '.')); return isNaN(n) ? null : Math.max(0, Math.min(ol, n)); }
  function yuvarla(n, ol){ return ol >= 1000 ? Math.round(n) : Math.round(n * 10) / 10; }
  function birim(ol){ return ol === 100 ? '%' : ol === 1000 ? '‰' : '/' + ol; }
  function hucreYaz(v, ol){ return ol === 100 ? v + '%' : String(v); }
  function oranSayi(o){ var m = /^\s*([\d.]+)\s*\/\s*([\d.]+)\s*$/.exec(o || ''); return m && +m[2] ? (+m[1]) / (+m[2]) : null; }
  /* medya alanındaki görsel (arka plan ya da img) */
  function gorselBul(el){
    var c = [el].concat($$('[data-gorsel-hedef="web"], .fm-dolu .fm-resim, .fm-resim, .kg-resim, [data-gorsel-hedef], img', el));
    for (var i = 0; i < c.length; i++) {
      var x = c[i], gz = x.closest('[hidden]'); if (gz && gz !== el && el.contains(gz)) continue; /* EK13 #44: gizli önizleme (kaldırılmış görsel) sayılmaz */
      if (x.tagName === 'IMG') { if (x.currentSrc || x.src) return x.currentSrc || x.src; continue; }
      if (x === el && !x.style.backgroundImage) continue;
      var bg = x.style.backgroundImage || getComputedStyle(x).backgroundImage, m = /url\("?([^")]+)"?\)/.exec(bg || '');
      if (m) return m[1];
    }
    return '';
  }
  kur('[data-ft-nokta-sahne]', function(S){
    var sec = S.getAttribute('data-ft-nokta-sahne');
    var L = (sec && document.querySelector(sec)) || (S.closest('section, .kb-kart') || document).querySelector('[data-liste]');
    var AL = $$('.kns-alan', S); if (!AL.length) { var a0 = document.createElement('div'); a0.className = 'kns-alan'; S.appendChild(a0); AL = [a0]; }
    var ae = S.getAttribute('data-nokta-etiket') || 'baslik';
    /* birden çok alan: tek sarmalda yan yana (telefonda alt alta) */
    if (AL.length > 1 && !AL[0].parentNode.classList.contains('kns-alanlar')) { var w = document.createElement('div'); w.className = 'kns-alanlar'; AL[0].parentNode.insertBefore(w, AL[0]); AL.forEach(function(a){ w.appendChild(a); }); }
    S.classList.toggle('kns-coklu', AL.length > 1);
    function satirlar(){ return L ? $$('tr[data-satir]', L).filter(function(t){ return !t.closest('template'); }) : []; }
    function etiket(tr, i){ return tr.getAttribute('data-deger-' + ae) || tr.getAttribute('data-baslik') || ((i + 1) + '. nokta'); }
    function oranUygula(A, o){ if (!o) return; A.style.aspectRatio = String(o).replace(/\s/g, ''); var r = oranSayi(o) || 16 / 9; A.style.setProperty('--kns-r', r.toFixed(4)); A.toggleAttribute('data-dikey', r < 1); }
    var Z = AL.map(function(A){
      A.setAttribute('role', 'group'); A.setAttribute('aria-label', A.getAttribute('data-nokta-ad') || S.getAttribute('aria-label') || 'Nokta yerleşimi');
      var z = { A: A, ax: A.getAttribute('data-nokta-x') || S.getAttribute('data-nokta-x') || 'x', ay: A.getAttribute('data-nokta-y') || S.getAttribute('data-nokta-y') || 'y',
        ol: +(A.getAttribute('data-nokta-olcek') || S.getAttribute('data-nokta-olcek')) || 100, oran0: A.style.aspectRatio || '',
        yedek: (A.getAttribute('data-nokta-yedek') || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean) }; /* E16 */
      oranUygula(A, A.getAttribute('data-nokta-oran') || z.oran0 || '16/9');
      if (A.hasAttribute('data-gorsel')) A.style.backgroundImage = 'url("' + A.getAttribute('data-gorsel') + '")';
      var ecg = parseFloat(A.getAttribute('data-en-cok-genislik')); if (ecg > 0) A.style.maxWidth = ecg + 'px'; /* EK13 #44 */
      var gk = A.getAttribute('data-gorsel-kaynak'), G = gk && document.querySelector(gk), yk = A.getAttribute('data-gorsel-yedek'), Y = yk && document.querySelector(yk);
      if (G || Y) {
        var son = null, zz = null;
        var tazele = function(){ var K = G, u = G ? gorselBul(G) : ''; if (!u && Y) { K = Y; u = gorselBul(Y); } /* EK13 #44: birincil boşsa yedek */
          A.classList.toggle('is-gorsel-yedek', !!u && K === Y && K !== G);
          if (u === son) return; son = u; A.style.backgroundImage = u ? 'url("' + u + '")' : '';
          if (!u) return; var o = K.getAttribute('data-oran'); if (o) { oranUygula(A, o); return; }
          var im = new Image(); im.onload = function(){ if (son === u && im.naturalWidth && im.naturalHeight) oranUygula(A, im.naturalWidth + '/' + im.naturalHeight); }; im.src = u; };
        var izle = new MutationObserver(function(){ clearTimeout(zz); zz = setTimeout(tazele, 30); });
        [G, Y].forEach(function(x){ if (x) izle.observe(x, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class', 'src'] }); });
        tazele();
      }
      return z;
    });
    function ciz(){
      var rs = satirlar();
      Z.forEach(function(z){
        var A = z.A; $$('.kns-nokta', A).forEach(function(n){ n.remove(); });
        var yersiz = 0;
        rs.forEach(function(tr, i){
          var k = konum(z, tr), x = k.x, y = k.y;
          var n = document.createElement('button'); n.type = 'button'; n.className = 'kns-nokta' + (x == null || y == null ? ' is-yersiz' : '') + (k.yedek ? ' is-yedek' : '');
          n.textContent = i + 1; n._tr = tr; n._z = z;
          if (x == null || y == null) { n.style.left = 'calc(22px + ' + (yersiz++ * 42) + 'px)'; n.style.top = '22px'; }
          else { n.style.left = (x / z.ol * 100) + '%'; n.style.top = (y / z.ol * 100) + '%'; }
          n.setAttribute('aria-label', etiket(tr, i) + (A.getAttribute('data-nokta-ad') ? ' (' + A.getAttribute('data-nokta-ad') + ')' : '') + (x == null || y == null ? ' · konum verilmedi' : (k.yedek ? ' · masaüstü konumundan' : '') + ' · X ' + x + birim(z.ol) + ', Y ' + y + birim(z.ol)) + ' · ok tuşlarıyla taşı, Enter ile düzenle');
          n.title = etiket(tr, i);
          if (tr.hasAttribute('data-kilitli')) n.disabled = true;
          A.appendChild(n);
        });
      });
      var b = S.querySelector('.kns-bos'); if (b) b.hidden = rs.length > 0;
    }
    /* E16: alanın kendi x/y'si; biri boşsa data-nokta-yedek="x,y" özniteliklerinden */
    function konum(z, tr){
      var x = sayi(tr.getAttribute('data-deger-' + z.ax), z.ol), y = sayi(tr.getAttribute('data-deger-' + z.ay), z.ol);
      if ((x == null || y == null) && z.yedek.length === 2) {
        var bx = sayi(tr.getAttribute('data-deger-' + z.yedek[0]), z.ol), by = sayi(tr.getAttribute('data-deger-' + z.yedek[1]), z.ol);
        if (bx != null && by != null) return { x: bx, y: by, yedek: true };
      }
      return { x: x, y: y, yedek: false };
    }
    function yaz(z, tr, x, y){
      x = yuvarla(x, z.ol); y = yuvarla(y, z.ol);
      tr.setAttribute('data-deger-' + z.ax, String(x)); tr.setAttribute('data-deger-' + z.ay, String(y));
      var hx = tr.querySelector('[data-hucre="' + z.ax + '"]'), hy = tr.querySelector('[data-hucre="' + z.ay + '"]');
      if (hx) hx.textContent = hucreYaz(x, z.ol); if (hy) hy.textContent = hucreYaz(y, z.ol);
      kirlet(L || S);
    }
    function odakla(z, tr){ var i = satirlar().indexOf(tr), m = $$('.kns-nokta', z.A)[i]; if (m) m.focus(); }
    function ac(tr){ if (window.kbSatirForm && L && L.hasAttribute('data-satir-form')) window.kbSatirForm.ac(L, tr); }
    Z.forEach(function(z){
      var A = z.A, tut = null;
      A.addEventListener('pointerdown', function(e){
        var n = e.target.closest('.kns-nokta'); if (!n || n.disabled) return;
        tut = { n: n, x0: e.clientX, y0: e.clientY, oynadi: false }; n._suruklendi = false; n.setPointerCapture(e.pointerId); n.classList.add('is-tut'); e.preventDefault();
      });
      A.addEventListener('pointermove', function(e){
        if (!tut) return; var r = A.getBoundingClientRect();
        if (Math.abs(e.clientX - tut.x0) + Math.abs(e.clientY - tut.y0) > 3) tut.oynadi = true;
        if (!tut.oynadi) return;
        var x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
        tut.n.style.left = x + '%'; tut.n.style.top = y + '%'; tut.n.classList.remove('is-yersiz'); tut.x = x; tut.y = y;
      });
      function birak(e){
        if (!tut) return; var t = tut; tut = null; t.n.classList.remove('is-tut');
        if (t.oynadi && t.x != null) { t.n._suruklendi = true; yaz(z, t.n._tr, t.x / 100 * z.ol, t.y / 100 * z.ol); ciz(); odakla(z, t.n._tr); if (window.kbBildir) window.kbBildir('Nokta taşındı; sayfayı kaydedince yayına geçer'); }
      }
      A.addEventListener('pointerup', birak); A.addEventListener('pointercancel', birak);
      /* çekmece click'te açılır (pointerup'ta değil): dokunmada pointerup'tan sonra gelen click açılan perdeye düşüp çekmeceyi kapatıyordu */
      A.addEventListener('click', function(e){ var n = e.target.closest('.kns-nokta'); if (!n || n.disabled) return; if (n._suruklendi) { n._suruklendi = false; return; } ac(n._tr); });
      A.addEventListener('keydown', function(e){
        var n = e.target.closest('.kns-nokta'); if (!n) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ac(n._tr); return; }
        var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
        e.preventDefault(); var k = (e.shiftKey ? 5 : 1) * z.ol / 100, tr = n._tr;
        var kk = konum(z, tr), x = kk.x, y = kk.y;
        yaz(z, tr, Math.max(0, Math.min(z.ol, (x == null ? z.ol / 2 : x) + d[0] * k)), Math.max(0, Math.min(z.ol, (y == null ? z.ol / 2 : y) + d[1] * k))); ciz();
        odakla(z, tr);
      });
    });
    /* çerçeve düğmeleri (isteğe bağlı): tek alanın x/y'sini ve oranını değiştirir */
    $$('[data-nokta-cerceve]', S).forEach(function(b){
      b.setAttribute('aria-pressed', b.classList.contains('is-on') ? 'true' : 'false');
      b.addEventListener('click', function(){
        var z = Z[0];
        $$('[data-nokta-cerceve]', S).forEach(function(o){ o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        z.ax = b.getAttribute('data-nokta-x') || S.getAttribute('data-nokta-x') || 'x'; z.ay = b.getAttribute('data-nokta-y') || S.getAttribute('data-nokta-y') || 'y';
        var o = b.getAttribute('data-nokta-oran'); if (o) oranUygula(z.A, o); else { z.A.style.aspectRatio = z.oran0; oranUygula(z.A, z.A.getAttribute('data-nokta-oran') || z.oran0 || '16/9'); }
        S.setAttribute('data-cerceve', b.getAttribute('data-nokta-cerceve'));
        ciz();
      });
    });
    /* EK11: liste yenilenince (çekmecede kaydet, ekle, sil) yeniden çiz — kabarcıklanmayan olay da yakalanır */
    document.addEventListener('kb-liste-yenile', function(e){ if (!L || e.target === L || L.contains(e.target) || (e.target.contains && e.target.contains(L))) ciz(); }, true);
    if (L) L.addEventListener('kb-sira', ciz);
    ciz();
  });

})();
/* EK BİLEŞENLER SON */
/* EK10 (2026-12-16) · ortak çekirdek: toplu pencere değeri satıra · ışık kutusu · seçim hücresi dokunma vekili — yama_ek10.py yazar */
(function(){
  'use strict';
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function bildir(m, g, t){ if(window.kbBildir) window.kbBildir(m, g, t); }
  function esc(v){ return window.CSS && CSS.escape ? CSS.escape(v) : String(v).replace(/"/g, '\\"'); }

  /* ---- seçim kutusu: çevresindeki hücreye dokunmak kutuyu işaretler (satırı açmaz) — telefonda 44 px dokunma alanı ---- */
  window.kbSecHucreVekil = true;
  document.addEventListener('click', function(e){
    var td = e.target.closest && e.target.closest('.kb-sec-hucre'); if(!td || e.target.closest('input, label, button, a, select, textarea')) return;
    var k = td.querySelector('input.kb-onay-kutu'); if(!k || k.disabled) return;
    e.preventDefault(); e.stopPropagation(); k.click();
  }, true);

  /* ---- toplu pencere değeri satıra: .kb-toplu [data-pencere][data-toplu-alan="grup"] ---- */
  var bek = null;
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-toplu [data-pencere][data-toplu-alan]'); if(!b) return;
    var L = b.closest('[data-liste]'), alan = b.getAttribute('data-toplu-alan'), k = document.querySelector('.kb-pencere');
    var el = k && k.querySelector('.kb-kap-govde [data-alan="' + esc(alan) + '"]');
    if(!L || !el){ bek = null; return; }
    var s = $$('tr[data-satir]', L).filter(function(r){ var x = r.querySelector('.kb-onay-kutu'); return x && x.checked && r._kbGecti !== false && r.dataset.durum !== 'cop'; });
    bek = { L: L, s: s, alan: alan, el: el };
  }, true);
  function hataGoster(el){
    var r = el.closest('.frow'); if(r) r.classList.add('has-error');
    var l = r && r.querySelector('label, .flabel'), ad = l ? l.textContent.replace(/\*/g, '').trim() : 'Değer';
    bildir(ad + ' seçilmedi', null, 'uyari');
  }
  document.addEventListener('click', function(e){
    if(!bek) return;
    var p = e.target.closest && e.target.closest('.kb-pencere .kb-kap-alt-cubuk .btn-acc, .kb-pencere [data-toplu-uygula]'); if(!p) return;
    var k = p.closest('.kb-pencere'), el = bek.el;
    if(!el.isConnected || !k.contains(el)){ bek = null; return; }
    e.preventDefault(); e.stopPropagation();
    var v, ad;
    if(el.classList.contains('kb-secim')){
      if(!el.hasAttribute('data-deger')){ hataGoster(el); return; }
      v = el.getAttribute('data-deger'); var o = el.querySelector('button[data-deger="' + esc(v) + '"]'); ad = o ? (o.getAttribute('data-ad') || o.textContent.trim()) : v;
    } else if(el.matches('select')){ v = el.value; var so = el.options[el.selectedIndex]; ad = so ? so.textContent.trim() : v; }
    else if(el.matches('input, textarea')){ v = el.value.trim(); ad = v; }
    else { v = el.getAttribute('data-deger') || el.textContent.trim(); ad = v; }
    if(v === '' && !el.classList.contains('kb-secim') && el.hasAttribute('data-zorunlu')){ hataGoster(el); return; }
    var a = bek.alan, L = bek.L, s = bek.s; bek = null;
    if(!s.length){ window.kbKapat(); bildir('Seçili kayıt yok', null, 'uyari'); return; }
    var eski = s.map(function(r){ return [r, r.getAttribute('data-deger-' + a), $$('[data-hucre="' + a + '"]', r).map(function(h){ return [h, h.textContent, h.title]; })]; });
    s.forEach(function(r){ r.setAttribute('data-deger-' + a, v); $$('[data-hucre="' + a + '"]', r).forEach(function(h){ h.textContent = ad || '—'; h.title = ad || ''; }); });
    var ks = $$('tr[data-satir] .kb-onay-kutu', L).filter(function(x){ return x.checked; }); ks.forEach(function(x){ x.checked = false; });
    if(ks[0]) ks[0].dispatchEvent(new Event('change', { bubbles: true })); /* liste seçimi ve toplu çubuk yenilenir */
    window.kbKapat();
    bildir(p.getAttribute('data-bildir') || (s.length + ' kayıt güncellendi'), function(){
      eski.forEach(function(x){ if(x[1] == null) x[0].removeAttribute('data-deger-' + a); else x[0].setAttribute('data-deger-' + a, x[1]); x[2].forEach(function(h){ h[0].textContent = h[1]; h[0].title = h[2]; }); });
    });
  }, true);

  /* ---- ışık kutusu: window.kbIsik(adres, ad) ---- */
  var isik = null, isikOnce = null;
  function isikKapat(){ if(!isik || isik.hidden) return; isik.classList.remove('open'); isik.hidden = true; document.documentElement.style.overflow = ''; if(isikOnce && isikOnce.focus) isikOnce.focus(); }
  window.kbIsik = function(url, ad){
    if(!isik){
      isik = document.createElement('div'); isik.className = 'kb-isik'; isik.hidden = true;
      isik.setAttribute('role', 'dialog'); isik.setAttribute('aria-modal', 'true'); isik.setAttribute('aria-label', 'Görsel');
      isik.innerHTML = '<button type="button" class="kb-isik-kapat" aria-label="Kapat" title="Kapat"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(isik);
      isik.addEventListener('click', function(e){ if(!e.target.closest('img, figcaption')) isikKapat(); });
      document.addEventListener('keydown', function(e){
        if(!isik || isik.hidden) return;
        if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); isikKapat(); }
        else if(e.key === 'Tab'){ e.preventDefault(); isik.querySelector('.kb-isik-kapat').focus(); }
      }, true);
    }
    isikOnce = document.activeElement;
    var img = isik.querySelector('img'), fc = isik.querySelector('figcaption');
    img.src = url; img.alt = ad || ''; fc.textContent = ad || ''; fc.hidden = !ad; isik.setAttribute('aria-label', ad ? 'Görsel: ' + ad : 'Görsel');
    isik.hidden = false; document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function(){ isik.classList.add('open'); });
    isik.querySelector('.kb-isik-kapat').focus();
  };
  window.kbIsikKapat = isikKapat;

  /* ---- D1 · bileşen kurulumu sırasında gelen sentetik olay sayfayı kirletmez (form.js kirlet kuralı window.kbKuruluyor'a bakar) ---- */
  var KK = window.kbKurucu;
  if(KK && !KK._ek10){
    window.kbKurucu = function(sec, fn){ return KK(sec, function(){ window.kbKuruluyor = (window.kbKuruluyor || 0) + 1; try { return fn.apply(this, arguments); } finally { window.kbKuruluyor--; } }); };
    window.kbKurucu._ek10 = true;
  }

  /* ---- D2 · ortak medya havuzu: [ad, etiket, ölçü, adres] · adres panel köküne göre çözülür (sayfa derinliğinden bağımsız) ---- */
  var HAVUZ = [["p-aci-biber-dograrken-el-neden-yanar-kapak.webp", "Acı Biber Doğrarken El Neden Yanar? · püf noktası kapağı", "1600×1074", "assets/tarif/p-aci-biber-dograrken-el-neden-yanar-kapak.webp"], ["p-aci-biberli-yemegin-aciligi-pisirirken-nasil-ayarlanir-kapak.webp", "Acı Biberli Yemeğin Acılığı Pişirirken Nasıl Ayarlanır? · püf noktası kapağı", "1600×1074", "assets/tarif/p-aci-biberli-yemegin-aciligi-pisirirken-nasil-ayarlanir-kapak.webp"], ["p-bir-orta-boy-sogan-tarifte-neden-belirsiz-bir-olcudur-kapak.webp", "\"1 Orta Boy Soğan\" Tarifte Neden Belirsiz Bir Ölçüdür? · püf noktası kapağı", "1600×1074", "assets/tarif/p-bir-orta-boy-sogan-tarifte-neden-belirsiz-bir-olcudur-kapak.webp"], ["p-son-kullanma-tarihi-ile-tavsiye-edilen-tuketim-tarihi-arasindaki-fark-nedir-kapak.webp", "\"Son Kullanma Tarihi\" ile \"Tavsiye Edilen Tüketim Tarihi\" Arasındaki Fark Nedir? · püf noktası kapağı", "1600×1074", "assets/tarif/p-son-kullanma-tarihi-ile-tavsiye-edilen-tuketim-tarihi-arasindaki-fark-nedir-kapak.webp"], ["p-yikanmis-yazan-paket-salata-yeniden-yikanir-mi-kapak.webp", "\"Yıkanmış\" Yazan Paket Salata Yeniden Yıkanır mı? · püf noktası kapağı", "1600×1074", "assets/tarif/p-yikanmis-yazan-paket-salata-yeniden-yikanir-mi-kapak.webp"], ["t-aamras-puri-ile-yenen-kakuleli-safranli-mango-tatlisi-kapak.webp", "Aamras · tarif kapağı", "1600×1074", "assets/tarif/t-aamras-puri-ile-yenen-kakuleli-safranli-mango-tatlisi-kapak.webp"], ["t-abdigor-koftesi-agri-usulu-dovulmus-kuzu-koftesi-kapak.webp", "Abdigör Köftesi · tarif kapağı", "1600×1074", "assets/tarif/t-abdigor-koftesi-agri-usulu-dovulmus-kuzu-koftesi-kapak.webp"], ["t-aborrajado-valle-usulu-peynirli-kizarmis-olgun-muz-kapak.webp", "Aborrajado · tarif kapağı", "1600×1074", "assets/tarif/t-aborrajado-valle-usulu-peynirli-kizarmis-olgun-muz-kapak.webp"], ["t-abugannus-hatay-usulu-tahinsiz-koz-patlican-mezesi-kapak.webp", "Abugannuş · tarif kapağı", "1600×1074", "assets/tarif/t-abugannus-hatay-usulu-tahinsiz-koz-patlican-mezesi-kapak.webp"], ["t-enfrijoladas-meksika-usulu-fasulye-sosuna-batirilmis-tortilla-kapak.webp", "Enfrijoladas · tarif kapağı", "1600×1074", "assets/tarif/t-enfrijoladas-meksika-usulu-fasulye-sosuna-batirilmis-tortilla-kapak.webp"], ["t-misir-kocani-jolesi-tanesi-alinmis-kocan-suyundan-bal-renkli-jole-kapak.webp", "Mısır Koçanı Jölesi · tarif kapağı", "1600×1074", "assets/tarif/t-misir-kocani-jolesi-tanesi-alinmis-kocan-suyundan-bal-renkli-jole-kapak.webp"], ["t-moin-moin-nijerya-usulu-buharda-borulce-pudingi-kapak.webp", "Moin Moin · tarif kapağı", "1600×1074", "assets/tarif/t-moin-moin-nijerya-usulu-buharda-borulce-pudingi-kapak.webp"], ["t-shami-kebap-pakistan-usulu-nohutlu-yumurtaya-bulanmis-tavada-kofte-kapak.webp", "Shami Kebap · tarif kapağı", "1600×1074", "assets/tarif/t-shami-kebap-pakistan-usulu-nohutlu-yumurtaya-bulanmis-tavada-kofte-kapak.webp"], ["t-waakye-gana-usulu-sorgum-yaprakli-pirincli-fasulye-kapak.webp", "Waakye · tarif kapağı", "1600×1074", "assets/tarif/t-waakye-gana-usulu-sorgum-yaprakli-pirincli-fasulye-kapak.webp"]];
  var KOK = (function(){ var s = document.currentScript && document.currentScript.src; if(!s){ var k = document.querySelector('script[src*="cekirdek/js/bilesen.js"]'); s = k && k.src; } try { return s ? new URL('../../', s).href : ''; } catch(x){ return ''; } })();
  function adres(u){ return !u || /^(https?:|data:|blob:|file:|\/)/.test(u) ? (u || '') : KOK + u; }
  window.kbHavuzAl = function(liste){
    var j = document.getElementById('kbHavuz'), L = null;
    try { if(j) L = JSON.parse(j.textContent); } catch(x){}
    if(!L && window.KB_HAVUZ) L = window.KB_HAVUZ;
    if(!L) L = HAVUZ.length ? HAVUZ : (liste || []);
    return L.map(function(h){ return [h[0], h[1], h[2], adres(h[3])]; });
  };
  window.kbHavuzYerTutucu = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#ECE9E2"/><path d="M50 68l22-26 14 16 10-11 20 21z" fill="#CFC9BE"/><circle cx="106" cy="31" r="7" fill="#CFC9BE"/></svg>');

  /* ---- D4 · görsel yükleme denetimi (form.js gizli dosya girişi): tür JPG/PNG/WEBP, boyut data-sinir (MB) ya da alandaki "en çok N MB" yazısı, yoksa 10 ---- */
  window.kbGorselDenetle = function(f, el){
    var a = el && el.closest && el.closest('[data-sinir]'), al = el && el.closest && el.closest('[data-gorsel-alan]');
    var m = al && /en (?:çok|fazla) (\d+(?:[.,]\d+)?)\s*(MB|KB)/i.exec(al.textContent || '');
    var sinir = a ? +a.getAttribute('data-sinir') : m ? parseFloat(m[1].replace(',', '.')) / (/kb/i.test(m[2]) ? 1000 : 1) : 10;
    if(!/^image\/(jpeg|png|webp)$/.test(f.type)){ bildir(f.name + ' yüklenmedi: yalnızca JPG, PNG ya da WEBP', null, 'hata'); return false; }
    if(f.size > sinir * 1048576){ bildir(f.name + ' yüklenmedi: en fazla ' + (function(m){ return m < 1 ? Math.round(m * 1000) + ' KB' : String(m).replace('.', ',') + ' MB'; })(+sinir), null, 'hata'); return false; }
    return true;
  };

  /* ---- D5 · kb-dosya kabul listesi (alan.js): ".csv,.txt" uzantı, "video/*" ya da tam MIME ---- */
  window.kbKabulUyar = function(f, kabul){
    var ad = String(f.name || '').toLowerCase(), tip = String(f.type || '').toLowerCase();
    return String(kabul || '').split(',').map(function(k){ return k.trim().toLowerCase(); }).filter(Boolean).some(function(k){
      if(k.charAt(0) === '.') return ad.slice(-k.length) === k;
      if(/\/\*$/.test(k)) return tip.indexOf(k.slice(0, -1)) === 0;
      return tip === k;
    });
  };
  window.kbKabulYazi = function(kabul){
    var u = [];
    String(kabul || '').split(',').forEach(function(k){ k = k.trim(); var a = (k.charAt(0) === '.' ? k.slice(1) : (k.split('/')[1] || k).replace('*', '')).toUpperCase(); if(a === 'JPEG') a = 'JPG'; if(a && u.indexOf(a) < 0) u.push(a); });
    return u.length > 1 ? u.slice(0, -1).join(', ') + ' ya da ' + u[u.length - 1] : (u[0] || 'uygun dosya');
  };

  /* ---- T1 · toplu kalıcı silme: .kb-toplu <button data-toplu="kalici-sil" [data-toplu-evet="Reddet"] [data-toplu-baslik="{n} başvuru reddedilsin mi?"] [data-toplu-not] [data-bildir="{n} başvuru reddedildi"]> ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-liste] [data-toplu="kalici-sil"]'); if(!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var L = b.closest('[data-liste]');
    var s = $$('tr[data-satir]', L).filter(function(r){ var x = r.querySelector('.kb-onay-kutu'); return x && x.checked && r._kbGecti !== false; });
    if(!s.length){ bildir('Seçili kayıt yok', null, 'uyari'); return; }
    var AD = L.dataset.listeAd || 'kayıt', n = s.length, evet = b.getAttribute('data-toplu-evet');
    var adlar = s.slice(0, 3).map(function(r){ return '“' + (r.dataset.baslik || r.getAttribute('data-satir')) + '”'; }).join(', ') + (n > 3 ? ' ve ' + (n - 3) + ' ' + AD + ' daha' : '');
    var sil = function(){
      s.forEach(function(r){ r.remove(); });
      L.dispatchEvent(new CustomEvent('kb-liste-yenile'));
      bildir((b.getAttribute('data-bildir') || '{n} ' + AD + ' kalıcı olarak silindi').replace('{n}', n) + '; geri alınamaz');
    };
    window.kbOnay({ tehlike: true, ikon: 'fa-trash-can',
      baslik: (b.getAttribute('data-toplu-baslik') || '{n} ' + AD + ' kalıcı olarak silinsin mi?').replace('{n}', n),
      metin: adlar + ' ' + (b.getAttribute('data-toplu-not') || 'çöpe taşınmadan kalıcı olarak silinir') + '. Bu işlem geri alınamaz; denetim izine yazılır.',
      evet: (evet || 'Kalıcı Olarak Sil') + ' (' + n + ')',
      evetIs: function(){
        /* kalıcı silme tekli kalıcı silmeyle aynı: e-posta koduyla doğrulanır (data-toplu-evet verilen eylemde, ör. Reddet, kod sorulmaz) */
        if(!evet && window.kbKod) window.kbKod({ baslik: 'Kalıcı silmeyi doğrulayın', metin: n + ' ' + AD + ' geri alınamayacak biçimde silinecek.', evet: 'Doğrula ve sil', evetIs: sil }); else sil();
      } });
  }, true);

  /* ---- T2 · iç içe sekme: bir sekme panelinin (.sa-form-panel) içinde ikinci .sa-form-tabs + paneller ----
     Tıklanan sekme yalnız kendi takımını (aynı en yakın üst panele bağlı sekme ve paneller) değiştirir; dış sekme iç seçimi bozmaz.
     Gizli dış panelin içindeki sekme açılırsa (doğrulama, ?sekme=) önce dış sekme açılır; iç sekmedeki hata işareti dış sekmeye de konur. */
  function ustPanel(x){ return x.parentElement ? x.parentElement.closest('.sa-form-panel') : null; }
  window.kbSekmeKendi = function(kap, sec, s){ var u = s ? ustPanel(s) : null; return $$(sec, kap).filter(function(x){ return ustPanel(x) === u; }); };
  window.kbSekmeDis = function(s){ var d = s, p = s.closest('.sa-form-panel'); while(p){ var t = document.querySelector('.sa-form-tab[data-panel="' + esc(p.id) + '"]'); if(t) d = t; p = ustPanel(p); } return d; };
  document.addEventListener('click', function(e){
    var s = e.target.closest && e.target.closest('.sa-form-tab[data-panel]'); if(!s) return;
    var p = s.closest('.sa-form-panel'); if(!p || !p.hidden) return;
    var t = document.querySelector('.sa-form-tab[data-panel="' + esc(p.id) + '"]'); if(t) t.click();
  });
  if(window.MutationObserver) new MutationObserver(function(kayit){
    kayit.forEach(function(k){ var s = k.target; if(!s.classList || !s.classList.contains('has-error') || !s.matches('.sa-form-tab[data-panel]')) return;
      var d = window.kbSekmeDis(s); if(d !== s && !d.classList.contains('has-error')) d.classList.add('has-error'); });
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
})();
/* EK10 SON */
/* EK11 (2026-12-16) · ortak çekirdek: kirletme kuralı · CSV · toplu onay · kolonlar · biçim denetimi · renk · form yanı alanlar · kayan tablo — yama_ek11.py yazar
   Sözleşme: araclar/yama_ek11.py başında. */
(function(){
  'use strict';
  if (window.kbEk11) return; window.kbEk11 = true;
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var kur = function(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); };
  var tz = function(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  var bildir = function(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); };

  /* ---- K1 · gezinme mi (süzme, arama, seçme, sayfalama) — form.js kirletmeden önce sorar ---- */
  var GEZ_KAP = '.kb-secim[data-suz], .kb-arac, .filter-bar, .kb-toplu, .kb-sayfala, .pager, .kb-arac-filtre-pen, .kb-gorunum-sec, .kb-kolon-menu, .sa-form-tabs, .chips[role=tablist]';
  window.kbGezinme = function(t){
    if (!t || !t.closest) return false;
    if (t.matches('.kb-onay-kutu, [data-hepsini-sec], [data-liste-ara], input[type=search]')) return true;
    return !!t.closest(GEZ_KAP);
  };

  /* ---- liste yardımcıları ---- */
  function satirlar(L){ return $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.closest('[data-liste]') === L; }); }
  function secili(L){ return satirlar(L).filter(function(r){ var k = r.querySelector('.kb-onay-kutu'); return k && k.checked && r._kbGecti !== false; }); }
  function ad(L){ return L.getAttribute('data-liste-ad') || 'kayıt'; }
  function islemSutunu(L, i){ return satirlar(L).some(function(r){ var c = r.children[i]; return c && c.querySelector(':scope > .row-acts'); }); }
  function thMetin(th){ var c = th.cloneNode(true); $$('.sr-only, button.kb-sirala-ok, i', c).forEach(function(x){ x.parentNode.removeChild(x); }); return tz(c.textContent); }
  function slug(s){ var h = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'İ': 'i' }; return tz(s).toLocaleLowerCase('tr').replace(/[çğıöşüİ]/g, function(x){ return h[x] || x; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'liste'; }

  /* ---- K2 · CSV ---- */
  window.kbListeCsv = function(L, o){
    o = o || {}; var b = o.dugme;
    var ths = $$('thead th', L).filter(function(th){ return th.closest('[data-liste]') === L; });
    var al = []; ths.forEach(function(th, i){ if (th.classList.contains('kb-sec-hucre') || th.classList.contains('kb-kolon-gizli') || th.hidden) return; if (!thMetin(th) || islemSutunu(L, i)) return; al.push(i); });
    var sec = secili(L), rs = sec.length ? sec : (o.secili ? [] : satirlar(L).filter(function(r){ return r._kbGecti !== false && r.dataset.durum !== 'cop' && !(r._kbGecti === undefined && r.hidden); }));
    if (!rs.length) { bildir('Dışa aktarılacak ' + ad(L) + ' yok', null, 'uyari'); return 0; }
    var q = function(s){ s = tz(s); return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    var sat = [al.map(function(i){ return q(thMetin(ths[i])); }).join(';')];
    rs.forEach(function(r){
      sat.push(al.map(function(i){
        var k = ths[i].getAttribute('data-aktar');
        if (k && (r.hasAttribute('data-aktar-' + k) || r.hasAttribute('data-deger-' + k))) return q(r.getAttribute('data-aktar-' + k) != null ? r.getAttribute('data-aktar-' + k) : r.getAttribute('data-deger-' + k));
        var c = r.children[i]; if (!c) return '';
        var p = $$('.rcp-name, .rcp-by, .kb-kisa, .kb-alt-not, .kb-tarih, .pstat', c).filter(function(x){ return !x.closest('.sr-only'); }).map(function(x){ return tz(x.textContent); }).filter(Boolean);
        if (p.length) return q(p.join(' · '));
        var cc = c.cloneNode(true); $$('.sr-only', cc).forEach(function(x){ x.parentNode.removeChild(x); }); return q(cc.textContent);
      }).join(';'));
    });
    var d = new Date(), gun = d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
    var dosya = ((b && b.getAttribute('data-aktar-dosya')) || L.getAttribute('data-aktar-dosya') || slug(L.getAttribute('data-liste-ad') || L.id || 'liste')) + '-' + gun + '.csv';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + sat.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' })); a.download = dosya; a.hidden = true;
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1000);
    bildir(rs.length + ' ' + ad(L) + ' CSV olarak indirildi (' + dosya + ')');
    return rs.length;
  };
  /* toplu çubuktaki "Dışa aktar" ve toplu durum onayı: çekirdeğin düğme dinleyicisinden önce (yakalama evresi) */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-liste] [data-toplu]'); if (!b || b.disabled) return;
    var L = b.closest('[data-liste]');
    if (b.getAttribute('data-toplu') === 'aktar') { e.preventDefault(); e.stopPropagation(); window.kbListeCsv(L, { secili: true, dugme: b }); return; }
    /* K3 · data-toplu-onay: durum değiştiren toplu işlemden önce onay */
    if (b.hasAttribute('data-toplu-durum') && b.hasAttribute('data-toplu-onay') && !b._ek11Onayli) {
      var s = secili(L); if (!s.length) return;
      e.preventDefault(); e.stopPropagation();
      var et = tz(b.textContent) || 'İşlem', n = s.length;
      window.kbOnay({ tehlike: b.classList.contains('danger') || b.classList.contains('btn-danger') || b.hasAttribute('data-toplu-tehlike'), ikon: b.querySelector('i') ? b.querySelector('i').className.replace(/^.*?(fa-[\w-]+)$/, '$1') : undefined,
        baslik: (b.getAttribute('data-toplu-onay-baslik') || '{n} ' + ad(L) + ' için “' + et + '” uygulansın mı?').replace('{n}', n),
        metin: b.getAttribute('data-toplu-onay'), evet: et + ' (' + n + ')',
        evetIs: function(){ b._ek11Onayli = true; try { b.click(); } finally { b._ek11Onayli = false; } } });
    }
  }, true);
  /* liste dışından dışa aktar */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-liste-aktar]'); if (!b) return;
    var v = b.getAttribute('data-liste-aktar'), L = (v && v.length > 1 && document.querySelector(v)) || b.closest('[data-liste]'); if (!L) return;
    e.preventDefault(); window.kbListeCsv(L, { dugme: b });
  });

  /* ---- a · Kolonlar ---- */
  var KS = 0;
  kur('[data-liste-kolon]', function(b){
    if (b._ek11Kolon) return; b._ek11Kolon = true;
    var v = b.getAttribute('data-liste-kolon'), L = (v && v.length > 1 && document.querySelector(v)) || b.closest('[data-liste]'); if (!L) return;
    var ths = $$('thead th', L).filter(function(th){ return th.closest('[data-liste]') === L; });
    var KEY = 'kbKolon:' + location.pathname + '#' + (L.id || v || '');
    var K = []; ths.forEach(function(th, i){
      if (th.classList.contains('kb-sec-hucre') || islemSutunu(L, i) || !thMetin(th)) return;
      K.push({ i: i, k: th.getAttribute('data-kolon') || ('k' + i), ad: thMetin(th), kilit: th.classList.contains('kb-ana') || th.hasAttribute('data-kolon-kilit'), gizli0: th.hasAttribute('data-kolon-gizli') });
    });
    var tek = L.hasAttribute('data-liste-kolon-tek'), TG = []; /* tek seçimli kip: grup = aynı anahtar */
    if (tek) K.forEach(function(k){ if (k.kilit) return; var g = TG.filter(function(x){ return x.k === k.k; })[0]; if (g) g.ad += ' · ' + k.ad; else TG.push({ k: k.k, ad: k.ad, gizli0: k.gizli0 }); });
    var M = document.createElement('div'); M.className = 'pnl-menu kb-kolon-menu'; M.id = 'kbKolon' + (++KS); M.setAttribute('role', 'dialog'); M.setAttribute('aria-label', 'Kolonlar');
    M.innerHTML = '<div class="kb-secenek-grup"></div><button type="button" class="kb-bag" data-kolon-sifirla>Sıfırla</button>';
    var G = M.firstChild;
    (tek ? K.filter(function(k){ return k.kilit; }).concat(TG) : K).forEach(function(k){ var l = document.createElement('label'); l.className = 'kb-secenek' + (k.kilit ? ' is-kilitli' : ''); l.innerHTML = '<input type="checkbox">'; l.firstChild.setAttribute('data-kolon-k', k.k); /* 6b: tek kipte de işaret kutusu (0 ya da 1 açık) */ if (k.kilit) { l.firstChild.checked = true; l.firstChild.disabled = true; } l.appendChild(document.createTextNode(k.ad + (k.kilit ? ' (kilitli)' : ''))); G.appendChild(l); });
    if (tek) M.setAttribute('data-tek', '');
    b.parentNode.insertBefore(M, b.nextSibling);
    b.setAttribute('data-acilir', M.id); b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
    function kutu(k){ return M.querySelector('input[data-kolon-k="' + k + '"]'); }
    function uygula(){
      var gizli = {}; K.forEach(function(k){ if (!k.kilit && !kutu(k.k).checked) gizli[k.i] = 1; });
      $$('thead tr, tbody[data-satirlar] tr[data-satir]', L).forEach(function(tr){ if (tr.closest('[data-liste]') !== L) return; Array.prototype.forEach.call(tr.children, function(c, i){ c.classList.toggle('kb-kolon-gizli', !!gizli[i]); }); });
    }
    function sakla(){ try { localStorage.setItem(KEY, JSON.stringify(K.filter(function(k){ return !k.kilit && !kutu(k.k).checked; }).map(function(k){ return k.k; }))); } catch (x) {} }
    function varsayilan(){
      if (tek) { TG.forEach(function(g){ kutu(g.k).checked = false; }); var g0 = TG.filter(function(g){ return !g.gizli0; })[0]; if (g0) kutu(g0.k).checked = true; return; }
      K.forEach(function(k){ if (!k.kilit) kutu(k.k).checked = !k.gizli0; }); }
    var kay = null; try { kay = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (x) {}
    if (kay && tek) { TG.forEach(function(g){ kutu(g.k).checked = false; }); var sk = TG.filter(function(g){ return kay.indexOf(g.k) < 0; })[0]; if (sk) kutu(sk.k).checked = true; } /* hepsi gizli saklandıysa hiçbiri açık değil */
    else if (kay) K.forEach(function(k){ if (!k.kilit) kutu(k.k).checked = kay.indexOf(k.k) < 0; }); else varsayilan();
    M.addEventListener('change', function(e){ if (!e.target.matches('input[data-kolon-k]')) return;
      if (tek && e.target.checked) TG.forEach(function(g){ var x = kutu(g.k); if (x !== e.target) x.checked = false; }); /* 6b: tek kipte birini açmak öbürünü kapatır */
      uygula(); sakla(); });
    M.querySelector('[data-kolon-sifirla]').addEventListener('click', function(e){ e.preventDefault(); varsayilan(); uygula(); try { localStorage.removeItem(KEY); } catch (x) {} bildir('Kolonlar varsayılana döndü'); });
    L.addEventListener('kb-liste-yenile', function(){ setTimeout(uygula, 0); });
    uygula();
  });

  /* ---- G4 · e · biçim denetimi (bağlantı, https, HEX renk) ---- */
  var BICIM = 'input[type=url], input[data-bicim="https"], input[data-bicim="https|yol"], input[data-renk]';
  function renkNorm(v){ v = tz(v); if (!v) return ''; if (v.charAt(0) !== '#') v = '#' + v; if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]; return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : null; }
  function bicimHata(el){
    if (el.disabled || el.readOnly || el.closest('[hidden]:not(.sa-form-panel)')) return '';
    var v = tz(el.value); if (!v) return '';
    if (el.hasAttribute('data-renk')) return renkNorm(v) ? '' : 'Geçerli bir HEX renk girin (#RRGGBB)';
    var bc = el.getAttribute('data-bicim'), yol = bc === 'https|yol', https = bc === 'https' || yol;
    if (yol && v.charAt(0) === '/' && v.charAt(1) !== '/') return /^\/\S*$/.test(v) ? '' : 'Site içi yol boşluk içeremez (/…)';
    if (https && !/^https:\/\//i.test(v)) return yol ? 'https:// ile başlayan bir adres ya da / ile başlayan site içi yol girin' : 'Bağlantı https:// ile başlamalı';
    try { var u = new URL(v); if (!/^https?:$/.test(u.protocol) || !/\.[a-z]{2,}$/i.test(u.hostname)) throw 0; } catch (x) { return 'Geçerli bir bağlantı girin (https://…)'; }
    return '';
  }
  window.kbBicimHata = bicimHata;
  /* C6: sabit .ferr'e (span'lı ya da span'sız) HİÇ dokunulmaz; biçim hatası her zaman ayrı .ferr[data-bicim].
     Gösterildiği sürece sabit kutu CSS ile (:has) gizlenir; temizleyince yalnız kendi kutusu kalkar. */
  function bicimYaz(el, m){
    var row = el.closest('.frow') || el.parentNode, f = row.querySelector('.ferr[data-bicim]');
    if (!f) {
      row._kbBicimOnceki = row.classList.contains('has-error');
      f = document.createElement('div'); f.className = 'ferr'; f.setAttribute('data-bicim', '');
      f.innerHTML = '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span>';
      var sabit = row.querySelector('.ferr:not([data-bicim])');
      if (sabit) sabit.parentNode.insertBefore(f, sabit.nextSibling); else row.appendChild(f);
    }
    row.classList.add('has-error'); f.querySelector('span').textContent = m;
    el.setAttribute('aria-invalid', 'true');
    var p = el.closest('.sa-form-panel'); if (p) { var s = document.querySelector('.sa-form-tab[data-panel="' + p.id + '"]'); if (s) s.classList.add('has-error'); }
  }
  function bicimTemizle(el){
    var row = el.closest('.frow') || el.parentNode, f = row.querySelector('.ferr[data-bicim]');
    el.removeAttribute('aria-invalid'); if (!f) return;
    f.parentNode.removeChild(f);
    if (!row._kbBicimOnceki) row.classList.remove('has-error');
    row._kbBicimOnceki = false;
  }
  /* E17 · liste kökünde data-en-az="1": canlı satır (çöpte olmayan) sayısı alt sınırın altındaysa liste zorunlu alan sayılır */
  function enAz(L){ return parseInt(L.getAttribute('data-en-az'), 10) || 0; }
  function enAzSay(L){ return $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.closest('[data-liste]') === L && r.dataset.durum !== 'cop'; }).length; }
  function enAzEksik(L){ var g = L.closest('[hidden]'); if (g && !g.classList.contains('sa-form-panel')) return false; return enAzSay(L) < enAz(L); }
  function enAzMetin(L){ return 'En az ' + enAz(L) + ' ' + (L.getAttribute('data-liste-ad') || 'satır') + ' gerekli'; }
  function enAzYaz(L){
    var f = L.querySelector('.ferr.kb-en-az-hata');
    if (!f) { f = document.createElement('div'); f.className = 'ferr kb-en-az-hata'; f.innerHTML = '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span>';
      var w = L.querySelector('.ptable-wrap'); if (w && w.closest('[data-liste]') === L) w.parentNode.insertBefore(f, w); else L.appendChild(f); }
    f.querySelector('span').textContent = enAzMetin(L);
    var p = L.closest('.sa-form-panel'); if (p) { var s = document.querySelector('.sa-form-tab[data-panel="' + p.id + '"]'); if (s) s.classList.add('has-error'); }
  }
  function enAzTemizle(L){ var f = L.querySelector('.ferr.kb-en-az-hata'); if (f) f.parentNode.removeChild(f); }
  kur('[data-liste][data-en-az]', function(L){
    var tb = L.querySelector('tbody[data-satirlar]'); if (!tb) return; var once = enAzSay(L);
    new MutationObserver(function(){
      var n = enAzSay(L);
      if (n >= enAz(L)) enAzTemizle(L);
      else if (n < once) { enAzYaz(L); bildir(enAzMetin(L) + '; kaydetmeden önce yenisini ekleyin', null, 'uyari'); } /* son satır silinebilir, ama uyarılır */
      once = n; if (window.kbPasifGuncelle) window.kbPasifGuncelle();
    }).observe(tb, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-durum'] });
  });
  if (window.kbEksikler && !window.kbEksikler._ek11) {
    var eks0 = window.kbEksikler;
    window.kbEksikler = function(k, tur){ var l = eks0(k, tur); $$(BICIM, k || document).forEach(function(el){ if (l.indexOf(el) < 0 && bicimHata(el)) l.push(el); });
      if (tur !== 'taslak') $$('[data-liste][data-en-az]', k || document).forEach(function(L){ if (l.indexOf(L) < 0 && enAzEksik(L)) l.push(L); });
      return l; };
    window.kbEksikler._ek11 = true;
  }
  if (window.kbEksikGoster && !window.kbEksikGoster._ek11) {
    var gos0 = window.kbEksikGoster;
    window.kbEksikGoster = function(liste, sessiz){
      liste = [].concat(liste);
      var ll = liste.filter(function(el){ return el.matches && el.matches('[data-liste][data-en-az]'); }), dig = liste.filter(function(el){ return ll.indexOf(el) < 0; });
      var bl = dig.filter(function(el){ return el.matches && el.matches(BICIM) && bicimHata(el); });
      bl.forEach(function(el){ bicimYaz(el, bicimHata(el)); }); ll.forEach(enAzYaz);
      if (dig.length) gos0(dig, sessiz || bl.length > 0 || ll.length > 0);
      else if (ll.length) { var p0 = ll[0].closest('.sa-form-panel'); if (p0 && p0.hidden) { var s0 = document.querySelector('.sa-form-tab[data-panel="' + p0.id + '"]'); if (s0) s0.click(); }
        setTimeout(function(){ var f0 = ll[0].querySelector('.ferr.kb-en-az-hata') || ll[0]; f0.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 30); }
      if (!sessiz && (bl.length || ll.length)) bildir(liste.length === 1 ? (ll.length ? enAzMetin(ll[0]) : bicimHata(bl[0])) : bl.length === liste.length ? bl.length + ' alanın biçimi hatalı; işaretli alanları düzeltin' : liste.length + ' alan eksik ya da hatalı; işaretli alanları düzeltin', null, 'uyari');
    };
    window.kbEksikGoster._ek11 = true;
  }
  document.addEventListener('focusout', function(e){ var el = e.target; if (!el.matches || !el.matches(BICIM)) return; var m = bicimHata(el); if (m) bicimYaz(el, m); else bicimTemizle(el); if (window.kbPasifGuncelle) window.kbPasifGuncelle(); }, true);
  document.addEventListener('input', function(e){ var el = e.target; if (el.matches && el.matches(BICIM) && !bicimHata(el)) bicimTemizle(el); }, true);
  /* e · renk alanı: seçici + HEX kutusu */
  kur('input[data-renk], input[type="color"]', function(el){
    if (el._ek11Renk) return; el.setAttribute('data-renk', el.getAttribute('data-renk') || ''); el._ek11Renk = true;
    var w = document.createElement('div'); w.className = 'kb-renk-alan'; el.parentNode.insertBefore(w, el);
    if (el.type === 'color') el.type = 'text';
    var c = document.createElement('button'); c.type = 'button'; c.className = 'kb-renk-kutu'; c.setAttribute('data-renk-ac', ''); c.innerHTML = '<span></span>'; c.disabled = el.disabled || el.readOnly;
    var r = el.closest('.frow, .sc-field'), lb = r && r.querySelector('label, .flabel'); c.title = 'Renk seç'; c.setAttribute('aria-haspopup', 'dialog'); c.setAttribute('aria-label', (lb ? tz(lb.textContent).replace(/\s*\*$/, '') : 'Renk') + ': renk seç');
    w.appendChild(c); w.appendChild(el);
    el.setAttribute('maxlength', '7'); el.setAttribute('spellcheck', 'false'); el.setAttribute('autocomplete', 'off'); if (!el.placeholder) el.placeholder = '#RRGGBB';
    function boya(){ var n = renkNorm(el.value); c.firstChild.style.background = n || ''; c.classList.toggle('is-bos', !n); }
    el.addEventListener('input', function(){ boya(); if (renkNorm(el.value)) bicimTemizle(el); }); el.addEventListener('change', boya); boya(); if (renkNorm(el.value)) el.value = renkNorm(el.value); setTimeout(function(){ if (window.kbDegerIzle) window.kbDegerIzle(el, boya); }, 0);
    el.addEventListener('blur', function(){ var n3 = renkNorm(el.value); if (n3 && el.value !== n3) el.value = n3; });
  });

  /* ---- G6 · formun yanındaki alanlar (aynı .form-layout, [data-form] dışı) formu kirletir; karar etiketinde data-bildir ---- */
  function yanForm(t){
    if (!t.closest || t.closest('[data-form], .kb-cekmece, .kb-pencere, .pnl-menu, [data-liste]') || window.kbGezinme(t)) return null;
    var lay = t.closest('.form-layout'); return lay ? lay.querySelector('[data-form]') : null;
  }
  ['input', 'change'].forEach(function(o){ document.addEventListener(o, function(e){
    if (!e.isTrusted) return; var t = e.target; if (!t.matches || !t.matches('input, select, textarea')) return;
    var F = yanForm(t); if (F) F.dispatchEvent(new CustomEvent('kb-secim', { detail: { deger: '', yan: true } }));
  }, true); });
  document.addEventListener('kb-secim', function(e){
    var t = e.target; if (!t.classList || !t.classList.contains('kb-secim') || window.kbKuruluyor || document.readyState === 'loading') return;
    var F = yanForm(t); if (F) F.dispatchEvent(new CustomEvent('kb-secim', { detail: { deger: '', yan: true } }));
  });
  var sonEtiket = null;
  document.addEventListener('click', function(e){ var l = e.target.closest && e.target.closest('label[for][data-bildir]'); if (!l) return; sonEtiket = l; setTimeout(function(){ sonEtiket = null; }, 0); }, true);
  document.addEventListener('change', function(e){ var l = sonEtiket; if (!l || e.target.id !== l.getAttribute('for') || e.target.checked === false) return; sonEtiket = null; bildir(l.getAttribute('data-bildir')); }, true);

  /* ---- g · yatay kayan tablo ölçümü (.ptable-wrap.kb-kayan) ---- */
  function kayanBak(w){ w.classList.remove('kb-kayan'); w.classList.toggle('kb-kayan', w.scrollWidth > w.clientWidth + 1); }
  var KW = [];
  function hepsi(){ KW.forEach(function(w){ if (w.isConnected) kayanBak(w); }); }
  kur('.ptable-wrap', function(w){
    if (w._ek11Kayan) return; w._ek11Kayan = true; KW.push(w); var z = null;
    var f = function(){ clearTimeout(z); z = setTimeout(function(){ kayanBak(w); }, 40); };
    if (window.ResizeObserver) new ResizeObserver(f).observe(w);
    w.addEventListener('kb-liste-yenile', f); w.addEventListener('kb-liste-suzuldu', f); f();
  });
  document.addEventListener('kb-liste-yenile', function(){ setTimeout(hepsi, 60); }, true);
  document.addEventListener('change', function(e){ if (e.target.closest && e.target.closest('.kb-kolon-menu')) setTimeout(hepsi, 0); });
  window.addEventListener('load', hepsi);
})();
/* EK11 SON */
/* EK12 (2026-12-16) · yazdırmada işlem sütunu · tablo verisi · XLSX · iki adımlı Dışa aktar — yama_ek12.py yazar (sözleşme betiğin başında) */
(function(){
  'use strict';
  if (window.kbEk12) return; window.kbEk12 = true;
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var tz = function(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  var bildir = function(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); };
  function slug(s){ var h = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'İ': 'i' }; return tz(s).toLocaleLowerCase('tr').replace(/[çğıöşüİ]/g, function(x){ return h[x] || x; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'rapor'; }
  function gun(){ var d = new Date(); return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  function indir(blob, dosya){ var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = dosya; a.hidden = true; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1000); }

  /* ---- liste yardımcıları (kbListeCsv ile aynı kural) ---- */
  function lsat(L){ return $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.closest('[data-liste]') === L; }); }
  function islem(rs, i){ return rs.some(function(r){ var c = r.children[i]; return c && c.querySelector(':scope > .row-acts'); }); }
  function thMetin(th){ var c = th.cloneNode(true); $$('.sr-only, button.kb-sirala-ok, i', c).forEach(function(x){ x.parentNode.removeChild(x); }); return tz(c.textContent); }
  function hucre(c){ if (!c) return ''; var p = $$('.rcp-name, .rcp-by, .kb-kisa, .kb-alt-not, .kb-tarih, .pstat', c).filter(function(x){ return !x.closest('.sr-only'); }).map(function(x){ return tz(x.textContent); }).filter(Boolean);
    if (p.length) return p.join(' · '); var cc = c.cloneNode(true); $$('.sr-only, .row-acts', cc).forEach(function(x){ x.parentNode.removeChild(x); }); return tz(cc.textContent); }

  /* #36 · yazdırmada satır işlem sütunu basılmaz */
  window.addEventListener('beforeprint', function(){
    $$('table.ptable').forEach(function(t){ var rs = $$('tbody tr', t); var ths = $$('thead th', t);
      ths.forEach(function(th, i){ if (islem(rs, i)) { th.classList.add('kb-yazdir-gizli'); rs.forEach(function(r){ if (r.children[i]) r.children[i].classList.add('kb-yazdir-gizli'); }); } }); });
  });
  window.addEventListener('afterprint', function(){ $$('.kb-yazdir-gizli').forEach(function(x){ x.classList.remove('kb-yazdir-gizli'); }); });

  /* #40 · tablo verisi: [data-liste] → görünen kolonlar + süzgece uyan / seçili satırlar; düz tablo; grafik */
  window.kbTabloVeri = function(el){
    var L = el.matches('[data-liste]') ? el : el.querySelector('[data-liste]');
    if (L) {
      var ths = $$('thead th', L).filter(function(th){ return th.closest('[data-liste]') === L; }), tum = lsat(L), al = [];
      ths.forEach(function(th, i){ if (th.classList.contains('kb-sec-hucre') || th.classList.contains('kb-kolon-gizli') || th.hidden || !thMetin(th) || islem(tum, i)) return; al.push(i); });
      var sec = tum.filter(function(r){ var k = r.querySelector('.kb-onay-kutu'); return k && k.checked && r._kbGecti !== false; });
      var rs = sec.length ? sec : tum.filter(function(r){ return r._kbGecti !== false && r.dataset.durum !== 'cop' && !(r._kbGecti === undefined && r.hidden); });
      return { baslik: al.map(function(i){ return thMetin(ths[i]); }), satirlar: rs.map(function(r){ return al.map(function(i){
        var k = ths[i].getAttribute('data-aktar'); if (k && (r.hasAttribute('data-aktar-' + k) || r.hasAttribute('data-deger-' + k))) return tz(r.getAttribute('data-aktar-' + k) != null ? r.getAttribute('data-aktar-' + k) : r.getAttribute('data-deger-' + k));
        return hucre(r.children[i]); }); }) };
    }
    var t = el.matches('table') ? el : el.querySelector('table');
    if (t) {
      var bs = $$('thead tr', t)[0] || t.rows[0], gov = $$('tbody tr', t).filter(function(r){ return r !== bs && !r.hidden; });
      var hb = bs ? Array.prototype.slice.call(bs.cells) : [], sk = [];
      hb.forEach(function(c, i){ if (!c.classList.contains('kb-sec-hucre') && !islem(gov, i)) sk.push(i); });
      return { baslik: sk.map(function(i){ return thMetin(hb[i]); }), satirlar: gov.map(function(r){ return sk.map(function(i){ return hucre(r.cells[i]); }); }) };
    }
    var g = el.matches('[data-degerler]') ? el : el.querySelector('.kb-cizgi[data-degerler], .kb-yatay-cubuk[data-degerler], .kb-halka[data-degerler]');
    if (g) { var v = g.dataset.degerler.split(','), e = (g.dataset.etiketler || '').split(','); return { baslik: ['Etiket', g.dataset.birim ? 'Değer (' + g.dataset.birim + ')' : 'Değer'], satirlar: v.map(function(d, i){ return [tz(e[i] || String(i + 1)), tz(d)]; }) }; }
    return { baslik: [], satirlar: [] };
  };

  /* ---- #40 · XLSX: ZIP (store) + SpreadsheetML ---- */
  var CRC = (function(){ var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b){ var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(dosyalar){
    var enc = new TextEncoder(), parca = [], merkez = [], ofs = 0;
    function u16(v){ return [v & 255, (v >>> 8) & 255]; } function u32(v){ return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
    dosyalar.forEach(function(f){
      var ad = enc.encode(f[0]), veri = enc.encode(f[1]), c = crc32(veri);
      var bas = [].concat([0x50, 0x4b, 0x03, 0x04], u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(veri.length), u32(veri.length), u16(ad.length), u16(0));
      parca.push(new Uint8Array(bas), ad, veri);
      merkez.push(new Uint8Array([].concat([0x50, 0x4b, 0x01, 0x02], u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(veri.length), u32(veri.length), u16(ad.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(ofs))), ad);
      ofs += bas.length + ad.length + veri.length;
    });
    var mb = merkez.reduce(function(s, x){ return s + x.length; }, 0);
    var son = new Uint8Array([].concat([0x50, 0x4b, 0x05, 0x06], u16(0), u16(0), u16(dosyalar.length), u16(dosyalar.length), u32(mb), u32(ofs), u16(0)));
    return new Blob(parca.concat(merkez, [son]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function x(s){ return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function sutunAd(i){ var s = ''; i++; while (i) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function sayiMi(v){ v = tz(v); if (!/^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/.test(v) || /^-?0\d/.test(v)) return null; var n = parseFloat(v.replace(/\./g, '').replace(',', '.')); return isFinite(n) && Math.abs(n) < 1e15 ? n : null; }
  window.kbXlsxBlob = function(baslik, satirlar, sayfaAd){
    var tum = [baslik].concat(satirlar), gen = [];
    tum.forEach(function(r){ r.forEach(function(v, i){ gen[i] = Math.max(gen[i] || 8, Math.min(60, String(v).length + 2)); }); });
    var sd = tum.map(function(r, ri){ return '<row r="' + (ri + 1) + '">' + r.map(function(v, ci){ var ref = sutunAd(ci) + (ri + 1), n = ri ? sayiMi(v) : null;
      return n != null ? '<c r="' + ref + '"><v>' + n + '</v></c>' : '<c r="' + ref + '" t="inlineStr"' + (ri ? '' : ' s="1"') + '><is><t xml:space="preserve">' + x(v) + '</t></is></c>'; }).join('') + '</row>'; }).join('');
    var ad = (String(sayfaAd || 'Rapor').replace(/[\\\/?*\[\]:]/g, ' ').trim() || 'Rapor').slice(0, 31);
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    return zip([
      ['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + x(ad) + '" sheetId="1" r:id="rId1"/></sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', X + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>'],
      ['xl/worksheets/sheet1.xml', X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' + (tum.length > 1 ? '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' : '') + '<cols>' + gen.map(function(w, i){ return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' + sd + '</sheetData></worksheet>']
    ]);
  };
  window.kbXlsx = function(dosya, baslik, satirlar, sayfaAd){ indir(window.kbXlsxBlob(baslik, satirlar, sayfaAd), dosya); };
  function csvBlob(baslik, satirlar){ var q = function(s){ s = tz(s); return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    return new Blob(['﻿' + [baslik].concat(satirlar).map(function(r){ return r.map(q).join(';'); }).join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' }); }

  /* ---- #40 · iki adımlı Dışa aktar penceresi ---- */
  var BICIM = { pdf: ['PDF', 'Yazdırma penceresi açılır; “PDF olarak kaydet”i seçin'], xlsx: ['XLSX', 'Excel tablosu · sayılar sayı hücresi'], csv: ['CSV', 'Noktalı virgüllü, UTF-8 · her tabloda açılır'] };
  function turler(b){ var v = b.getAttribute('data-disa-aktar'), K = (v && v.length > 1 && document.querySelector(v)) || b.closest('main') || document.querySelector('main') || document.body;
    var R = $$('[data-rapor-tur]', K).filter(function(r){ return !r.closest('[hidden]:not(.sa-form-panel)'); });
    if (!R.length) R = [K];
    return R.map(function(r){ var h = r.querySelector('h2, h1'); return { el: r, ad: r.getAttribute('data-rapor-tur') || r.getAttribute('data-liste-ad') || (h && tz(h.textContent)) || tz((document.querySelector('h1') || {}).textContent) || 'Rapor' }; }); }
  function yazdir(el, tek){
    if (!tek) { document.body.classList.add('kb-yazdir-sec'); el.setAttribute('data-yazdir-hedef', ''); }
    var bitti = false, temizle = function(){ if (bitti) return; bitti = true; document.body.classList.remove('kb-yazdir-sec'); el.removeAttribute('data-yazdir-hedef'); window.removeEventListener('afterprint', temizle); };
    window.addEventListener('afterprint', temizle);
    setTimeout(function(){ window.print(); setTimeout(temizle, 1500); }, 60);
  }
  window.kbDisaAktar = function(b){
    var T = turler(b), bc = (b.getAttribute('data-disa-bicim') || 'pdf,xlsx,csv').split(',').map(tz).filter(function(k){ return BICIM[k]; });
    var s = document.getElementById('kbDisaSablon'); if (!s) { s = document.createElement('template'); s.id = 'kbDisaSablon'; document.body.appendChild(s); }
    s.setAttribute('data-baslik', 'Dışa aktar'); s.setAttribute('data-alt', T.length > 1 ? 'Önce rapor türünü, sonra biçimi seçin' : T[0].ad);
    var kart = function(ad, deger, b_, k, ch){ return '<label class="kb-secenek kb-secenek-kart"><input type="radio" name="' + ad + '" value="' + deger + '"' + (ch ? ' checked' : '') + '><span><b>' + x(b_) + '</b>' + (k ? '<small>' + x(k) + '</small>' : '') + '</span></label>'; };
    s.innerHTML = (T.length > 1 ? '<p class="kb-disa-adimlar" aria-live="polite">Adım <b data-disa-no>1</b> / 2</p>' : '')
      + '<div class="kb-disa-adim" data-adim="1"' + (T.length > 1 ? '' : ' hidden') + '><div class="frow"><span class="flabel">Rapor türü</span><div class="kb-kart-sec" role="radiogroup" aria-label="Rapor türü">'
      + T.map(function(t, i){ var n = window.kbTabloVeri(t.el).satirlar.length; return kart('kbDisaTur', i, t.ad, n + ' satır', i === 0); }).join('') + '</div></div></div>'
      + '<div class="kb-disa-adim" data-adim="2"' + (T.length > 1 ? ' hidden' : '') + '><div class="frow"><span class="flabel">Biçim</span><div class="kb-kart-sec" role="radiogroup" aria-label="Biçim">'
      + bc.map(function(k, i){ return kart('kbDisaBicim', k, BICIM[k][0], BICIM[k][1], i === 0); }).join('') + '</div></div></div>'
      + '<div class="kb-kap-alt-cubuk"><button type="button" class="btn btn-ghost" data-disa-geri hidden>Geri</button><button type="button" class="btn btn-acc" data-disa-ileri' + (T.length > 1 ? '' : ' hidden') + '>İleri</button><button type="button" class="btn btn-acc" data-disa-indir' + (T.length > 1 ? ' hidden' : '') + '><i class="fa-solid fa-file-export" aria-hidden="true"></i>Dışa aktar</button></div>';
    window.kbAc('kbDisaSablon', 'pencere', function(k){
      var g = k.querySelector('.kb-kap-govde'), a = k.querySelector('.kb-kap-alt-cubuk');
      function adim(n){ $$('.kb-disa-adim', g).forEach(function(d){ d.hidden = d.getAttribute('data-adim') !== String(n); }); var no = g.querySelector('[data-disa-no]'); if (no) no.textContent = n;
        a.querySelector('[data-disa-geri]').hidden = n === 1 || T.length < 2; a.querySelector('[data-disa-ileri]').hidden = n === 2; a.querySelector('[data-disa-indir]').hidden = n === 1;
        var ilk = g.querySelector('.kb-disa-adim[data-adim="' + n + '"] input:checked'); if (ilk) ilk.focus(); }
      a.querySelector('[data-disa-ileri]').onclick = function(){ adim(2); };
      a.querySelector('[data-disa-geri]').onclick = function(){ adim(1); };
      a.querySelector('[data-disa-indir]').onclick = function(){
        var t = T[+(g.querySelector('input[name=kbDisaTur]:checked') || { value: 0 }).value] || T[0], bi = (g.querySelector('input[name=kbDisaBicim]:checked') || {}).value || bc[0];
        if (window.kbKapat) window.kbKapat();
        if (bi === 'pdf') { yazdir(t.el, T.length < 2); bildir('Yazdırma açıldı: “PDF olarak kaydet”i seçin'); return; }
        var v = window.kbTabloVeri(t.el); if (!v.satirlar.length) { bildir('Dışa aktarılacak satır yok', null, 'uyari'); return; }
        var dosya = (b.getAttribute('data-disa-ad') || slug(t.ad)) + (T.length > 1 && b.getAttribute('data-disa-ad') ? '-' + slug(t.ad) : '') + '-' + gun() + '.' + bi;
        if (bi === 'xlsx') window.kbXlsx(dosya, v.baslik, v.satirlar, t.ad); else indir(csvBlob(v.baslik, v.satirlar), dosya);
        bildir(v.satirlar.length + ' satır ' + BICIM[bi][0] + ' olarak indirildi (' + dosya + ')');
      };
    });
  };
  document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-disa-aktar]'); if (!b) return; e.preventDefault(); window.kbDisaAktar(b); });

  /* K3/15 · taşınan açılır menü sahibine bağlı: id yerine nesne referansı; sahip DOM'dan çıkınca menü body'den alınır */
  var TASINAN = [], supurSirada = false;
  function supur(){
    supurSirada = false;
    for (var i = TASINAN.length - 1; i >= 0; i--) {
      var m = TASINAN[i], s = m._kbSahip;
      if (!m.isConnected) { TASINAN.splice(i, 1); continue; }                 /* sayfa kendisi sildi */
      if (s && !s.isConnected) {
        m.classList.remove('open'); if (m._kbDugme) m._kbDugme.setAttribute('aria-expanded', 'false');
        s.appendChild(m); TASINAN.splice(i, 1);                                /* sahibiyle birlikte gider; body'de aynı id kalmaz */
      }
    }
  }
  function supurPlanla(){ if (supurSirada || !TASINAN.length) return; supurSirada = true; (window.queueMicrotask || setTimeout)(supur); }
  if (window.MutationObserver) new MutationObserver(supurPlanla).observe(document.documentElement, { childList: true, subtree: true });
  function tasi(m){ if (m.parentNode !== document.body) document.body.appendChild(m); if (TASINAN.indexOf(m) < 0) TASINAN.push(m); }
  window.kbMenuTasi = function(menu, sahip, dugme){
    menu._kbSahip = sahip; sahip._kbMenu = menu;
    if (dugme) {
      menu._kbDugme = dugme; dugme._kbMenu = menu;
      dugme.addEventListener('click', function(){ if (sahip.isConnected) tasi(menu); }, true);  /* sahip geri takıldıysa menü yeniden köke */
    }
    supur(); tasi(menu);
  };

  /* #16 · pencere/çekmece başlık ikonu */
  window.kbKapIkon = function(k, s){
    var bas = k && k.querySelector('.kb-kap-bas'); if (!bas) return;
    var ev = window.event, t = ev && ev.target && ev.target.closest ? ev.target : null;
    var acan = t && t.closest('[data-pencere-ikon]'), sinif = (acan && acan.getAttribute('data-pencere-ikon')) || (s && s.getAttribute('data-pencere-ikon')) || '';
    var var_ = bas.querySelector(':scope > .kb-kap-ikon');
    if (!sinif.trim()) { if (var_) var_.remove(); return; }
    if (!var_) { var_ = document.createElement('span'); var_.className = 'kb-kap-ikon'; var_.setAttribute('aria-hidden', 'true'); bas.insertBefore(var_, bas.firstChild); }
    var_.innerHTML = ''; var i = document.createElement('i'); i.className = sinif.trim(); var_.appendChild(i);
  };
})();
/* EK12 SON */
/* EK13 (2026-12-16) · dil durum yazısı · pencere değerlerinde href/src — yama_ek13.py yazar (sözleşme betiğin başında) */
(function(){
  'use strict';
  if (window.kbEk13) return; window.kbEk13 = true;
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var kur = function(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); };

  /* K6 · dil şeridinde "· Taslak" / "· Yayında" */
  function durumYaz(K){
    var kay = K.querySelector('button[data-dil][data-dil-kaynak]') || K.querySelector('button[data-dil]'); /* K6b: kaynak dilde durum yazısı yok */
    $$('button[data-dil]', K).forEach(function(b){
      var n = b.querySelector('.fd-nokta'), s = !n || b === kay ? '' : n.classList.contains('taslak') ? 'taslak' : n.classList.contains('ok') ? 'yayinda' : '';
      var y = b.querySelector(':scope > .fd-durum');
      if (!s) { if (y) y.remove(); return; }
      if (!y) { y = document.createElement('span'); y.className = 'fd-durum'; b.appendChild(y); }
      var m = '· ' + (s === 'taslak' ? 'Taslak' : 'Yayında'); if (y.textContent !== m) y.textContent = m;
      if (y.className !== 'fd-durum is-' + s) y.className = 'fd-durum is-' + s; /* yalnız değişince: gözlemci döngüye girmez */
    });
  }
  kur('.kb-dil[data-dil-durum]', function(K){
    durumYaz(K);
    if (window.MutationObserver) new MutationObserver(function(){ durumYaz(K); }).observe(K, { subtree: true, attributes: true, attributeFilter: ['class'] });
  });

  /* #19 · pencere/çekmece değerlerinde href ve src */
  function kebab(s){ return s.replace(/[A-Z]/g, function(m){ return '-' + m.toLowerCase(); }); }
  function guvenli(v, src){ v = String(v || '').trim(); if (!v) return ''; if (/^\s*javascript:/i.test(v)) return ''; if (!src && /^\s*data:/i.test(v)) return ''; return v; }
  window.kbDegerBag = function(kaynak, k){
    if (!kaynak || !k) return;
    var menu = kaynak.closest && kaynak.closest('.kb-diger-menu');
    var satir = (kaynak.closest && kaynak.closest('tr[data-satir],[data-kart]')) || (menu && menu._satir) || null;
    var Q = [satir, kaynak].filter(Boolean), acik = []; /* sonra yazan kazanır: açan öğe satırın önüne geçer */
    /* açık değerler: data-deger-ALAN-href / data-deger-ALAN-src */
    Q.forEach(function(q){
      Object.keys(q.dataset).forEach(function(a){
        var m = /^deger(.+?)(Href|Src)$/.exec(a); if (!m) return;
        var alan = kebab(m[1].charAt(0).toLowerCase() + m[1].slice(1)), at = m[2].toLowerCase(), v = guvenli(q.dataset[a], at === 'src'); if (!v) return;
        $$('[data-alan="' + alan + '"]', k).forEach(function(el){ el.setAttribute(at, v); acik.push(el); });
      });
    });
    /* data-href / data-src (açan öğede ya da satırda): yalnız data-deger-href / data-deger-src taşıyan, açık değer almamış öğelere */
    ['href', 'src'].forEach(function(at){
      var v = ''; for (var i = Q.length - 1; i >= 0 && !v; i--) v = guvenli(Q[i].getAttribute('data-' + at), at === 'src');
      if (v) $$('[data-alan][data-deger-' + at + ']', k).forEach(function(el){ if (acik.indexOf(el) < 0) el.setAttribute(at, v); });
    });
  };
})();
/* EK13 SON */

/* ---- Ortak son dokunuşlar (18.12.2026) ----
   1) Yalnız data-bildir taşıyan düğme sessiz kalmaz: tıklamada başka bildirim, pencere ya da onay çıkmadıysa metni gösterilir.
   2) Satırdaki düğmede data-durum-icin="durum durum": düğme yalnız o durumdaki satırda görünür (⋯ menüsündeki kuralın aynısı).
   3) [data-dogrula] düğmesinde dolu ama hatalı e-posta ve eksik haneli tek kutulu kod ilerletmez. */
(function(){
  var once = 0, acik = 0;
  function acikSay(){ return document.querySelectorAll('.sa-modal-ov.open,.kb-pencere.open,.kb-cekmece.open').length; }
  window.addEventListener('click', function(){ once = (window.kbBildir && window.kbBildir.say) || 0; acik = acikSay(); }, true);
  window.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('button[data-bildir],a[data-bildir]'); if (!b || b.disabled || b.classList.contains('is-pasif')) return;
    if (b.matches('[data-kaydet],[data-toplu],[data-onay-baslik],[data-onaysiz],[data-satir-kaydet],[data-sablon-ac],[data-pencere],[data-bildir-sonra]') || b.closest('.kb-toplu,.kb-diger-menu')) return;
    var o = once, a = acik, m = b.getAttribute('data-bildir'); if (!m || m.indexOf('{n}') > -1) return;
    setTimeout(function(){ if (window.kbBildir && (window.kbBildir.say || 0) === o && acikSay() <= a) window.kbBildir(m); }, 30);
  });
  function satirKosul(k){
    Array.prototype.forEach.call((k || document).querySelectorAll('tr[data-satir] [data-durum-icin]'), function(x){
      var r = x.closest('tr[data-satir]'); x.hidden = x.getAttribute('data-durum-icin').split(/[ |]+/).indexOf(r.dataset.durum || '') < 0; });
  }
  ['kb-liste-yenile', 'kb-onaylandi', 'kb-satir-duzenlendi'].forEach(function(o){ document.addEventListener(o, function(){ setTimeout(satirKosul, 0); }); });
  satirKosul(); window.addEventListener('load', function(){ satirKosul(); });
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.btn[data-dogrula]'), k = null; if (!b) return; try { k = document.querySelector(b.getAttribute('data-dogrula')); } catch (x) {} if (!k) return;
    var g = Array.prototype.filter.call(k.querySelectorAll('input[type="email"], input[autocomplete="one-time-code"]:not([maxlength="1"])'), function(i){
      var v = i.value.trim(); return v && !i.disabled && !i.closest('[hidden]') && !(i.type === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/ : /^\d{6}$/).test(v); })[0]; if (!g) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var r = g.closest('.frow') || g.parentNode, m = g.type === 'email' ? 'Geçerli bir e-posta adresi yazın.' : 'Kod 6 rakamdan oluşur.', f = r.querySelector('.ferr');
    if (!f) { f = document.createElement('div'); f.className = 'ferr'; f.innerHTML = '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span></span>'; r.appendChild(f); }
    var y = f.querySelector('span'); r.classList.add('has-error'); g.setAttribute('aria-invalid', 'true');
    if (y) { var ilk = y.textContent; y.textContent = m; g.addEventListener('input', function(){ y.textContent = ilk; r.classList.remove('has-error'); g.removeAttribute('aria-invalid'); }, { once: true }); }
    g.focus(); window.kbBildir(m, null, 'uyari');
  }, true);
})();
