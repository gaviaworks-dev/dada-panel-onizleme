/* Reklam geri bildirimleri · dört yönetim panelinde aynı dosya (madde 112). Veri ve ortak parçalar: reklam-gb.js (window.DadaGB).
   kabuk.js, menüsünde "Reklam Geri Bildirimleri" satırı olan her sayfada iki dosyayı bilesen.js'ten önce yükler; sayfaya betik etiketi gerekmez.
   - her sayfa: menü satırında okunmamış sayısı, zilde yeni geri bildirim satırları
   - liste:     <section data-liste data-gb-liste>   satırlar ve süzgeç seçenekleri kayıttan
   - ayrıntı:   <main data-gb-detay> + <div data-gb-govde>
   - reklam veren sayfası: <main data-gb-veren="varsayılan kayıt kimliği">  Panelini Aç, kendi kampanyaları, geri bildirimleri (veri/reklam-onizleme.js ister) */
(function(){
  'use strict'; var G = window.DadaGB, SATIR = document.querySelector('.sa-mlink:is([data-sayfa="reklam-satis.geri-bildirimler"],[data-sayfa="reklam.geri-bildirimler"],[data-sayfa="site.reklam-geri-bildirimler"])'); if (!G || !SATIR || window.kbGbAdmin) return; window.kbGbAdmin = true;
  var tema = document.querySelector('link[data-tema]'), M = (/dada(gastro|gourmet|fit|diet)\.css/.exec(tema ? tema.getAttribute('href') : '') || [])[1]; if (!M) return;
  var DIET = M === 'diet', KLASOR = SATIR.getAttribute('href').replace(/[^\/]*$/, ''), DETAY = DIET ? 'reklam-geri-bildirim.html' : 'geri-bildirim.html', LISTE = SATIR.getAttribute('href').split('/').pop(), Q = new URLSearchParams(location.search), esc = G.esc;
  var YOL = { kampanya:DIET ? 'reklam-kampanya-form.html?id=' : '../site/reklam-kampanya.html?id=', gorsel:DIET ? 'reklam-kreatif-form.html?id=' : 'kreatif.html?id=', veren:DIET ? 'reklam-veren-form.html?id=' : 'veren.html?id=', rapor:DIET ? 'reklam-raporlari-n.html?rapor=' : 'rapor.html?rapor=', onizle:DIET ? 'reklam-onizleme.html?id=' : 'onizleme.html?id=' };
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function bildir(m, tur){ if (window.kbBildir) window.kbBildir(m, null, tur); }
  function ben(){ return tz(($('#pmName') || {}).textContent) || 'Reklam ekibi'; }
  function kime(k){ return k.gorsel ? k.gorsel.ad : k.kampanya ? k.kampanya.ad : k.rapor ? k.rapor.ad : ''; }
  function onceki(k){ return k.mesajlar[k.mesajlar.length - 1] || {}; }

  /* ---------- menü sayacı ve bildirim zili (her sayfa) ---------- */
  var ZIL = 'dadaGBZil:' + M;
  function zilSinir(){ try { return +sessionStorage.getItem(ZIL) || 0; } catch (e) { return 0; } }
  function saat(z){ var t = G.tarih(z), g = t.slice(0, 10); return g === G.tarih(new Date().toISOString(), true) ? t.slice(11) : g === G.tarih(new Date(Date.now() - 864e5).toISOString(), true) ? 'Dün' : t.slice(0, 5); }
  function sayac(){
    var L = G.liste(M).filter(function(k){ return !k.okundu.yonetim; }), n = L.length, s = $('.pl-cnt[data-gb-say]', SATIR);
    if (!n) { if (s) s.remove(); } else { if (!s) { s = document.createElement('span'); s.className = 'pl-cnt'; s.setAttribute('data-gb-say', ''); SATIR.appendChild(s); } s.textContent = n; s.title = n + ' okunmamış geri bildirim'; s.setAttribute('aria-label', s.title); }
    var Z = $('#bildirimMenu .kb-bld-liste'); if (!Z) return; $$('[data-gb-zil]', Z).forEach(function(x){ x.remove(); }); var sinir = zilSinir();
    Z.insertAdjacentHTML('afterbegin', L.slice(0, 3).map(function(k){ var z = onceki(k).zaman || k.zaman; return '<a class="kb-bld' + (Date.parse(z) > sinir ? ' is-yeni' : '') + '" data-gb-zil href="' + KLASOR + DETAY + '?id=' + encodeURIComponent(k.id) + '" data-roller="' + esc(SATIR.getAttribute('data-roller')) + '"><span class="kb-bld-ico info">' + ik('fa-comment-dots') + '</span><span class="kb-bld-yazi"><b>Reklam geri bildirimi</b><span>' + esc(k.veren.ad + ' · ' + k.konu) + '</span></span><span class="kb-bld-saat">' + saat(z) + '</span></a>'; }).join(''));
    if (window.kbRolUygula) window.kbRolUygula();
  }
  sayac(); var oku = $('[data-bld-oku]'); if (oku) oku.addEventListener('click', function(){ try { sessionStorage.setItem(ZIL, Date.now()); } catch (e) {} });

  /* ---------- liste ---------- */
  function satir(k){
    var h = DETAY + '?id=' + encodeURIComponent(k.id), d = G.DURUM[k.durum], n = k.mesajlar.length, t = G.tarih(G.son(k)), yeni = !k.okundu.yonetim;
    return '<tr data-satir="' + esc(k.id) + '" data-durum="' + k.durum + '" data-baslik="' + esc(k.konu) + '" data-href="' + h + '" data-veren="' + esc(k.veren.id) + '" data-tur="' + k.tur + '" data-okunma="' + (yeni ? 'okunmadi' : 'okundu') + '" data-ara="' + esc([k.no, k.konu, k.veren.ad, kime(k), k.kampanya ? k.kampanya.ad : '', G.TUR[k.tur], d[0]].concat(k.mesajlar.map(function(m){ return m.metin; })).join(' ')) + '">'
      + '<td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name gb-konu">' + (yeni ? '<span class="gb-okunmadi" role="img" aria-label="Okunmadı" title="Okunmadı"></span>' : '') + '<span>' + esc(k.konu) + '</span></div><div class="rcp-by">' + esc(k.no + ' · ' + G.TUR[k.tur] + ' · ' + n + ' mesaj') + '</div></div></div></td>'
      + '<td class="m-alt"><span class="kb-kisa">' + esc(k.veren.ad) + '</span></td><td class="kb-gizle-m m-yok"><span class="kb-kisa">' + (esc(kime(k)) || '—') + '</span>' + (k.gorsel && k.kampanya ? '<div class="rcp-by">' + esc(k.kampanya.ad) + '</div>' : '') + '</td>'
      + '<td class="m-durum">' + G.rozet(k.durum) + '</td><td class="kb-gizle-t m-yok"><span class="kb-tarih">' + t + '</span></td><td class="m-eylem"><div class="row-acts"><a class="ia-btn" href="' + h + '" aria-label="Aç: ' + esc(k.konu) + '" title="Aç">' + ik('fa-arrow-right') + '</a></div></td></tr>';
  }
  var LS = $('[data-gb-liste]');
  function listele(ilk){
    var L = G.liste(M); $('tbody[data-satirlar]', LS).innerHTML = L.map(satir).join('');
    var S = $('.kb-secim[data-suz="veren"] .kb-secim-liste', LS), V = {}; L.forEach(function(k){ V[k.veren.id] = k.veren.ad; });
    Object.keys(V).sort(function(a, b){ return V[a].localeCompare(V[b], 'tr'); }).forEach(function(v){ if ($$('[data-deger]', S).some(function(b){ return b.getAttribute('data-deger') === v; })) return; S.insertAdjacentHTML('beforeend', '<button type="button" data-deger="' + esc(v) + '" data-ad="' + esc(V[v]) + '">' + esc(V[v]) + '</button>'); });
    var b = $('[data-durum-goster="bos"]', LS); if (b) b.hidden = !!L.length; LS.classList.toggle('gb-bos', !L.length);
    if (!ilk) LS.dispatchEvent(new CustomEvent('kb-liste-yenile'));
  }
  if (LS) listele(true);

  /* ---------- ayrıntı ---------- */
  var DT = $('main[data-gb-detay]'), ID = Q.get('id') || '', GV = DT && $('[data-gb-govde]', DT), EK = null;
  function sec(ikon, ad, ic, ek){ return '<div class="form-sec"' + (ek || '') + '><div class="form-sec-tt">' + ik(ikon) + ad + '</div>' + ic + '</div>'; }
  function kart(ikon, ad, ic, ek){ return '<section class="pnl-card"' + (ek || '') + '><div class="pc-head"><h2 class="pc-title">' + ik(ikon) + ad + '</h2></div><div class="pc-body sc-stack">' + ic + '</div></section>'; }
  function bagli(tur, x){ return x ? '<a href="' + YOL[tur] + encodeURIComponent(tur === 'veren' ? x.adminId : x.id) + '">' + esc(x.ad) + '</a>' : '—'; }
  function ciz(){
    var k = G.bul(M, ID); if (!k) return;
    $('[data-gb="yazisma"]', DT).innerHTML = G.yazisma(k, 'yonetim'); $('[data-gb="rozet"]', DT).innerHTML = G.rozet(k.durum);
    $('[data-gb="notlar"]', DT).innerHTML = k.icNot.map(function(n){ return '<div class="gb-not"><small>' + esc(n.ad) + ' · ' + G.tarih(n.zaman) + '</small><p>' + esc(n.metin) + '</p></div>'; }).join('');
    $('[data-gb="gecmis"]', DT).innerHTML = '<ol class="kb-gecmis">' + k.gecmis.slice().reverse().map(function(g){ return '<li><b>' + esc(g.ne) + '</b><span>' + G.tarih(g.zaman) + ' · ' + esc(g.kim) + '</span></li>'; }).join('') + '</ol>';
    var sc = $('[data-gb="durum"]', DT); sc.setAttribute('data-deger', k.durum); $('.ks-deger', sc).textContent = G.DURUM[k.durum][0]; $$('[data-deger]', sc).forEach(function(b){ b.classList.toggle('is-sec', b.getAttribute('data-deger') === k.durum); });
    if (!DT.hidden && !k.okundu.yonetim && document.visibilityState === 'visible') G.okundu(M, ID, 'yonetim');
  }
  function hataYaz(a, m){ var h = $('[data-gb-hata="' + a + '"]', DT); h.textContent = m || ''; h.hidden = !m; }
  function reklam(k){ /* hangi reklam için yazıldı */
    if (!k.gorsel && !k.kampanya && !k.rapor) return ''; var x = null, V = window.KB_REKLAM_ONIZLEME;
    if (V && k.gorsel) V.kampanyalar.forEach(function(c){ c.kreatif.forEach(function(r){ if (r.id === k.gorsel.id) x = r; }); });
    var yz = k.gorsel ? ['gorsel', k.gorsel] : k.kampanya ? ['kampanya', k.kampanya] : ['rapor', k.rapor], alt = [x && x.alan, k.gorsel && k.kampanya ? k.kampanya.ad : '', k.rapor && yz[0] !== 'rapor' ? k.rapor.ad : ''].filter(Boolean).join(' · ');
    return sec('fa-rectangle-ad', 'İlgili reklam', '<div class="gb-reklam"><span class="gb-reklam-gorsel">' + (x && x.gorsel ? '<img src="' + esc(x.gorsel) + '" alt="" loading="lazy">' : ik(yz[0] === 'gorsel' ? 'fa-image' : yz[0] === 'rapor' ? 'fa-file-lines' : 'fa-bullhorn')) + '</span><div class="gb-reklam-yazi"><b>' + esc(yz[1].ad) + '</b>' + (alt ? '<span>' + esc(alt) + '</span>' : '') + '</div></div><div class="gb-dugme gb-reklam-dug"><a class="btn btn-ghost btn-sm" href="' + YOL[yz[0]] + encodeURIComponent(yz[1].id) + '">' + ik(yz[0] === 'gorsel' ? 'fa-image' : yz[0] === 'rapor' ? 'fa-file-lines' : 'fa-bullhorn') + { gorsel:'Reklam Görselini Aç', kampanya:'Kampanyayı Aç', rapor:'Raporu Aç' }[yz[0]] + '</a>'
      + (x && k.kampanya ? '<a class="btn btn-ghost btn-sm" href="' + YOL.onizle + encodeURIComponent(k.kampanya.id) + '&amp;kreatif=' + encodeURIComponent(k.gorsel.id) + '">' + ik('fa-eye') + 'Önizle</a>' : '') + '</div>');
  }
  if (DT) (function(){
    var k = G.bul(M, ID), bas = $('h1', DT), alt = $('.ph-sub', DT);
    if (!k) { bas.textContent = 'Reklam Geri Bildirimi'; alt.textContent = ''; GV.innerHTML = '<section class="pnl-card"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-comment-dots') + '</div><h2>Geri bildirim bulunamadı</h2><p>Adresteki kayıt silinmiş ya da hiç olmamış olabilir.</p><a class="pe-tag" href="' + LISTE + '">' + ik('fa-arrow-left') + 'Geri Bildirimlere Dön</a></div></section>'; return; }
    document.title = k.konu + ' · ' + document.title.split(' · ').pop(); bas.textContent = k.konu; alt.innerHTML = esc([k.no, k.veren.ad, G.tarih(k.zaman)].join(' · ')) + ' <span data-gb="rozet"></span>';
    $('.ph-actions', DT).insertAdjacentHTML('beforeend', '<a class="btn btn-ghost btn-sm" href="' + YOL.veren + encodeURIComponent(k.veren.adminId) + '">' + ik('fa-building') + 'Reklam Veren Sayfası</a>');
    GV.innerHTML = '<div class="form-layout"><div class="ft-sol"><section class="pnl-card" aria-label="Geri bildirim">' + reklam(k)
      + sec('fa-comments', 'Yazışma', '<div data-gb="yazisma" aria-live="polite"></div>')
      + sec('fa-reply', 'Yanıtla', '<div class="gb-yanit"><div class="frow"><label for="gbYanit">Reklam verene gidecek yanıt <span class="zorunlu">*</span></label><textarea class="ftext" id="gbYanit" rows="5" maxlength="4000" data-duz></textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Yanıt zorunlu.</span></div></div><div data-gb="ek"></div><div class="gb-dugme"><p class="gb-hata" data-gb-hata="yanit" role="alert" hidden></p><button type="button" class="btn btn-acc btn-sm" data-gb-is="yanit">' + ik('fa-paper-plane') + 'Yanıtı Gönder</button></div></div>') + '</section></div>'
      + '<aside class="side-card" aria-label="Kayıt bilgisi">' + kart('fa-flag', 'Durum', '<div class="sc-field"><span class="flabel">Geri bildirimin durumu</span><div class="kb-secim is-dolu" data-gb="durum" data-deger="' + k.durum + '" data-bos="Seçin"><button type="button" class="kb-secim-btn" data-acilir="gbDurum" aria-expanded="false" aria-haspopup="listbox" aria-label="Geri bildirimin durumu"><span class="ks-deger"></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="pnl-menu kb-secim-menu" id="gbDurum"><div class="kb-secim-liste" role="listbox">' + Object.keys(G.DURUM).map(function(d){ return '<button type="button" data-deger="' + d + '" data-ad="' + G.DURUM[d][0] + '">' + G.DURUM[d][0] + '</button>'; }).join('') + '</div></div></div><span class="fhint">Reklam veren bu durumu kendi panelinde görür.</span><p class="gb-hata" data-gb-hata="durum" role="alert" hidden></p></div>')
      + kart('fa-circle-info', 'Kayıt Bilgisi', '<dl class="kb-degerler kb-d1 gb-bilgi"><div><dt>Reklam veren</dt><dd>' + bagli('veren', k.veren) + '</dd></div><div><dt>Tür</dt><dd>' + G.TUR[k.tur] + '</dd></div><div><dt>Kampanya</dt><dd>' + bagli('kampanya', k.kampanya) + '</dd></div><div><dt>Reklam görseli</dt><dd>' + bagli('gorsel', k.gorsel) + '</dd></div>' + (k.rapor ? '<div><dt>Rapor</dt><dd>' + bagli('rapor', k.rapor) + '</dd></div>' : '') + '</dl>')
      + kart('fa-note-sticky', 'İç Not', '<div class="gb-notlar" data-gb="notlar"></div><div class="frow"><label class="sr-only" for="gbNot">İç not</label><textarea class="ftext" id="gbNot" rows="3" maxlength="2000" data-duz placeholder="Yalnız ekip görür"></textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Not zorunlu.</span></div></div><div class="gb-dugme"><p class="gb-hata" data-gb-hata="not" role="alert" hidden></p><button type="button" class="btn btn-ghost btn-sm" data-gb-is="not">' + ik('fa-plus') + 'Not Ekle</button></div>')
      + kart('fa-clock-rotate-left', 'Geçmiş', '<div class="gb-gecmis" data-gb="gecmis"></div>') + '</aside></div>';
    EK = G.ekAlani($('[data-gb="ek"]', DT)); ciz();
    function bos(t, b){ t.closest('.frow').classList.toggle('has-error', b); t.setAttribute('aria-invalid', b ? 'true' : 'false'); if (b) t.focus(); return b; }
    DT.addEventListener('input', function(e){ if (e.target.matches('#gbYanit, #gbNot') && tz(e.target.value)) bos(e.target, false); });
    DT.addEventListener('click', function(e){
      var b = e.target.closest('[data-gb-is]'); if (!b) return; var yanit = b.getAttribute('data-gb-is') === 'yanit', t = $(yanit ? '#gbYanit' : '#gbNot', DT), a = yanit ? 'yanit' : 'not'; hataYaz(a, ''); if (bos(t, !tz(t.value))) return;
      if (yanit && EK.bekliyor()) return hataYaz(a, 'Görsel hazırlanıyor; birkaç saniye sonra yeniden deneyin.');
      var r = yanit ? G.yaz(M, ID, { kim:'yonetim', ad:ben(), metin:t.value, ek:EK.al() }) : G.not(M, ID, { ad:ben(), metin:t.value }); if (!r.ok) return hataYaz(a, r.mesaj);
      t.value = ''; if (yanit) EK.bosalt(); bildir(yanit ? 'Yanıt gönderildi' : 'İç not eklendi');
    });
    $('[data-gb="durum"]', DT).addEventListener('kb-secim', function(){ var d = this.getAttribute('data-deger'), k = G.bul(M, ID); if (!k || !d || k.durum === d) return; hataYaz('durum', ''); var r = G.durum(M, ID, d, ben()); if (r.ok) bildir('Durum: ' + G.DURUM[d][0]); else { hataYaz('durum', r.mesaj); ciz(); } });
    document.addEventListener('visibilitychange', ciz);
  })();

  /* ---------- reklam veren sayfası ---------- */
  var VR = $('main[data-gb-veren]');
  function verenKayit(){ var D = window.KB_KAYITLAR, id = Q.get('id') || VR.getAttribute('data-gb-veren'), r = D && D.r && D.r[id], e = $('[data-kayit-adi]', VR) || $('[data-alan-id="marka-adi"], [data-alan-id="ad"]', VR), ad = r ? r.a : tz(e && (e.getAttribute('value') || e.value)); if (!r && Q.get('id') && Q.get('id') !== VR.getAttribute('data-gb-veren')) id = VR.getAttribute('data-gb-veren'); return { adminId:id, id:M === 'gastro' ? G.slug(ad) : id, ad:ad }; }
  function act(h, i, b, s, r){ return '<a class="act-row" href="' + h + '"><span class="act-ico">' + ik(i) + '</span><span class="act-info"><b>' + esc(b) + '</b>' + (s ? '<span>' + esc(s) + '</span>' : '') + '</span>' + (r ? '<span class="act-tag">' + r + '</span>' : '') + '</a>'; }
  function verenGb(){
    var v = verenKayit(), L = G.liste(M, v.id), K = $('[data-gb="veren"]', VR); if (!K) return;
    K.innerHTML = L.length ? '<div class="act-list">' + L.map(function(k){ return act(DETAY + '?id=' + encodeURIComponent(k.id), 'fa-comment-dots', k.konu, k.no + ' · ' + G.tarih(G.son(k)), G.rozet(k.durum)); }).join('') + '</div>' : '<p class="fhint">Bu markadan geri bildirim gelmedi.</p>';
  }
  if (VR && Q.get('yeni') !== '1') document.addEventListener('DOMContentLoaded', function(){
    var v = verenKayit(), V = window.KB_REKLAM_ONIZLEME, UST = {}, bas = $$('.form-sec-tt', VR).filter(function(t){ return /^(Kampanyalar|Bağlı kampanyalar)/.test(tz(t.textContent)); })[0], S = bas && bas.closest('.form-sec'); if (!v.ad) return;
    var don = $('.ph-actions a', VR); don.insertAdjacentHTML('afterend', '<a class="btn btn-ghost btn-sm" data-gb-panel href="../../../' + M + '-reklamveren-v3/genel-bakis/index.html?marka=' + encodeURIComponent(v.id) + '">' + ik('fa-arrow-up-right-from-square') + 'Panelini Aç</a>');
    if (!S) return;
    if (V) { /* yalnız bu markanın kampanyaları; alt markası da onundur (A101 Kapıda → A101) */
      ((window.KB_REKLAM || {}).markalar || []).forEach(function(m){ UST[m.ad] = m.veren; });
      var L = V.kampanyalar.concat(V.adsiz || []).filter(function(k){ return k.firma === v.ad || UST[k.firma] === v.ad; }), eski = $('.act-list, .kb-degerler', S), y = document.createElement('div'), HZ = { 'firin-sabahlari':{ ad:'Fırın Sabahları' } }; y.setAttribute('data-gb', 'kampanyalar');
      /* kampanya verisinde adı ya da durumu yazmayan kayıt: sayfada hazır duran satırdan */
      $$('.kb-degerler > div, .act-row', S).forEach(function(x){ var n = tz(($('dt, b', x) || {}).textContent), p = $('.pstat', x); if (n) HZ[G.slug(n)] = { ad:n, durum:p ? p.outerHTML : '' }; });
      y.innerHTML = L.length ? '<div class="act-list">' + L.map(function(k){ var h = HZ[k.id] || {}; return act(YOL.kampanya + encodeURIComponent(k.id), 'fa-bullhorn', k.ad || h.ad || k.kod || 'Adsız kampanya', [k.tarih, k.alanSayi ? k.alanSayi + ' alan' : ''].filter(Boolean).join(' · '), k.durum ? '<span class="pstat ' + k.durum[1] + '">' + esc(k.durum[0]) + '</span>' : h.durum); }).join('') + '</div>' : '<p class="fhint">Kampanya listesinde bu markanın kaydı yok.</p>';
      var top = $$('.kb-degerler dt', S).some(function(x){ return tz(x.textContent) === 'Reklam alanları'; }) && L.reduce(function(t, k){ return t + (k.durum && k.durum[1] === 'ok' ? k.alanSayi || 0 : 0); }, 0); /* listedeki sayı gibi yalnız yayındakiler */
      if (top) y.insertAdjacentHTML('beforeend', '<dl class="kb-degerler gb-bilgi"><div><dt>Reklam alanları</dt><dd>' + top + ' alan</dd></div></dl>');
      if (eski) eski.replaceWith(y); else bas.insertAdjacentElement('afterend', y);
    }
    S.insertAdjacentHTML('afterend', sec('fa-comment-dots', 'Reklam geri bildirimleri', '<div data-gb="veren"></div>', ' data-yeni-gizle')); verenGb();
  });

  G.dinle(function(m){ if (m && m !== M) return; sayac(); if (LS) listele(); if (DT && $('[data-gb="yazisma"]', DT)) ciz(); if (VR) verenGb(); });
  if (DT) sayac(); /* açılışta okundu olan kayıt sayaçtan düşer */
})();

/* Reklam verenin kendi panelinde değiştirdiği marka bilgileri (madde 123): Hesap Ayarları › Marka Bilgileri → aynı tarayıcıdaki yönetim ekranı.
   Kayıt: dadaReklamVerenMarka:<marka>:<hesap> = { adminId, yalnız değişen alanlar }. Kayıt yoksa hiçbir şey yapmaz.
   Değerler metin olarak basılır; web adresi yalnız http ya da https. Yönetimde kaydedilirse değişen alanlar aynı kayda yazılır: son kaydeden geçerlidir.
   Liste satırı ve önizleme penceresi çekirdekten önce, düzenleme formu kayit-doldur.js'ten sonra yenilenir. */
(function(){
  'use strict'; var tema = document.querySelector('link[data-tema]'), M = (/dada(gastro|gourmet|fit|diet)\.css/.exec(tema ? tema.getAttribute('href') : '') || [])[1], K = Object.create(null), A = Object.create(null), n = 0; if (!M || window.kbVerenMarka) return; window.kbVerenMarka = true;
  var ON = 'dadaReklamVerenMarka:' + M + ':', FORM = /veren(?:-form)?\.html\?id=([^&#]+)$/, Q = new URLSearchParams(location.search);
  try { for (var i = 0; i < localStorage.length; i++) { var a = localStorage.key(i); if (a.indexOf(ON)) continue; var d = JSON.parse(localStorage.getItem(a) || 'null'); d = temiz(d, a.slice(ON.length)); if (d) { K[d.adminId] = d; A[d.adminId] = a; n++; } } } catch (e) {}
  if (!n) return;
  function temiz(d, hesap){ /* bozuk ya da yabancı kayıt ekrana geçmez */
    if (!d || typeof d !== 'object' || typeof d.adminId !== 'string' || !d.adminId || (M !== 'gastro' && d.adminId !== hesap)) return null; var o = { adminId:d.adminId };
    ['ad', 'kisa', 'kategori', 'tur', 'sektor', 'web', 'renk', 'adres', 'tanitim'].forEach(function(a){ var v = d[a]; if (typeof v !== 'string') return; v = v.slice(0, 4000); if (a === 'ad' ? !v.trim() : a === 'web' ? v && !/^https?:\/\/[^\s]+$/i.test(v) : a === 'renk' ? v && !/^#[0-9a-f]{6}$/i.test(v) : a === 'adres' ? !/^[a-z0-9-]*$/.test(v) : false) return; o[a] = v; });
    ['logo', 'koyu', 'zemin'].forEach(function(a){ var g = d[a]; if (g === '') o[a] = ''; else if (g && typeof g === 'object' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(g.url)) o[a] = { ad:String(g.ad || '').slice(0, 200), bilgi:String(g.bilgi || '').slice(0, 60), url:g.url }; });
    return o;
  }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function al(d, a){ return a in d && typeof d[a] === 'string' ? tz(d[a]) : null; }
  function alanAdi(u){ return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  function dl(k, d){ $$('dt', k).forEach(function(t){ var a = { 'Tür':'tur', 'Sektör':'sektor', 'Web adresi':'web' }[tz(t.textContent)], v = a && al(d, a); if (v) t.nextElementSibling.textContent = a === 'web' ? alanAdi(v) : v; }); }

  /* ---------- liste ve önizleme penceresi ---------- */
  var YAD = {}; /* eski ad → yeni ad: penceredeki kreatif sayısı ada göre bulunur */
  $$('tr[data-satir][data-href]').forEach(function(r){
    var m = FORM.exec(r.getAttribute('data-href')), d = m && K[decodeURIComponent(m[1])], L = r.closest('[data-liste]'); if (!d || !L) return;
    var bas = $$('thead th', L).map(function(t){ return tz(t.textContent); }), ad = al(d, 'ad'), alt = M === 'fit' ? al(d, 'kategori') : M === 'gourmet' ? null : d.web && alanAdi(d.web), x;
    if (ad) { YAD[r.getAttribute('data-baslik')] = ad; r.setAttribute('data-baslik', ad); if ((x = r.querySelector('.rcp-name'))) x.textContent = ad; } if (alt && (x = r.querySelector('.rcp-by'))) x.textContent = alt;
    [['Tür', 'tur'], ['Sektör', 'sektor']].forEach(function(s){ var v = al(d, s[1]), h = r.cells[bas.indexOf(s[0])]; if (!v || !h) return; (h.querySelector('.kb-kisa') || h).textContent = v;
      $$('.kb-secim[data-suz]', L).forEach(function(S){ var b = $$('[data-deger]', S).filter(function(y){ return tz(y.getAttribute('data-ad')) === v; })[0], k = 'data-' + S.getAttribute('data-suz'); if (b && r.hasAttribute(k)) r.setAttribute(k, b.getAttribute('data-deger')); }); });
    r.setAttribute('data-ara', [r.getAttribute('data-ara'), ad, alt, al(d, 'tur'), al(d, 'sektor')].filter(Boolean).join(' '));
  });
  $$('template').forEach(function(t){ var b = t.content.querySelector('a[data-rk-onizle-duzenle]'), m = b && FORM.exec(b.getAttribute('href')), d = m && K[decodeURIComponent(m[1])]; if (!d) return; if (al(d, 'ad')) t.setAttribute('data-baslik', d.ad); if (al(d, 'tur')) t.setAttribute('data-alt', t.getAttribute('data-alt').replace(/^[^·]+/, d.tur + ' ')); dl(t.content, d); });
  document.addEventListener('DOMContentLoaded', function(){ ((window.KB_REKLAM || {}).markalar || []).forEach(function(m){ if (Object.prototype.hasOwnProperty.call(YAD, m.veren)) m.veren = YAD[m.veren]; }); var O = window.kbRkOnizle || {}; Object.keys(K).forEach(function(id){ var o = O['veren:' + id], d = K[id]; if (!o) return; (o.s || []).forEach(function(s){ var a = { 'Tür':'tur', 'Sektör':'sektor', 'Web adresi':'web' }[s[0]], v = a && al(d, a); if (v) s[1] = a === 'web' ? alanAdi(v) : v; }); if (al(d, 'ad') && typeof o.b === 'string') o.b = d.ad; }); });

  /* ---------- Reklam Veren Düzenle ---------- */
  var F = document.querySelector('main[data-gb-veren]'); if (!F || Q.get('yeni') === '1') return;
  var D = K[Q.get('id') || F.getAttribute('data-gb-veren')]; if (!D) return;
  var ALAN = { ad:['marka-adi'], kisa:['kisa-ad'], kategori:['kategori'], web:['web-adresi'], renk:['renk', 'marka-rengi'], adres:['adres'], tanitim:['tanitim'] }, GORSEL = { logo:'Açık zemin logosu', koyu:'Koyu zemin logosu', zemin:'Banner zemini' };
  function alan(L){ return L.map(function(a){ return F.querySelector('[data-form] [data-alan-id="' + a + '"]'); }).filter(Boolean)[0]; }
  function doldur(){
    if (window.kbKilitle) window.kbKilitle(true); var adEl = alan(['marka-adi']), eski = adEl ? adEl.value : '', alt = F.querySelector('.ph-sub'), t0 = alan(['tur']), k0 = alan(['kategori']), eTur = t0 ? tz(t0.querySelector('.ks-deger').textContent) : '', eKat = k0 ? tz(k0.value) : '';
    Object.keys(ALAN).forEach(function(a){ var x = alan(ALAN[a]); if (!x || !(a in D) || typeof D[a] !== 'string') return; x.value = D[a]; x.dispatchEvent(new Event('input', { bubbles:true })); });
    ['tur', 'sektor'].forEach(function(a){ var S = al(D, a) && alan([a]); if (!S) return; var b = $$('.kb-secim-liste [data-deger]', S).filter(function(x){ return tz(x.getAttribute('data-ad')).replace(/ · (Kısıtlı|Yasak)$/, '') === D[a]; })[0]; if (!b) return;
      $$('.is-sec', S).forEach(function(x){ x.classList.remove('is-sec'); }); b.classList.add('is-sec'); S.classList.add('is-dolu'); S.setAttribute('data-deger', b.getAttribute('data-deger')); S.querySelector('.ks-deger').textContent = b.getAttribute('data-ad'); S.dispatchEvent(new CustomEvent('kb-secim', { bubbles:true, detail:{ deger:b.getAttribute('data-deger') } })); });
    Object.keys(GORSEL).forEach(function(a){ var x = a in D && F.querySelector('[data-ft-gorsel][data-ad="' + GORSEL[a] + '"]'), g = D[a]; if (x && x._kbKoy) x._kbKoy(g || null); });
    if (alt) { var p = tz(alt.textContent).split(' · '); if (al(D, 'ad') && p[0] === tz(eski)) p[0] = D.ad; [['tur', eTur], ['web', ''], ['kategori', eKat]].forEach(function(x){ var v = al(D, x[0]); if (v && p.length > 1 && (x[1] ? p[1] === x[1] : x[0] === 'web' && /^[\w.-]+\.[a-z]{2,}$/.test(p[1]))) p[1] = x[0] === 'web' ? alanAdi(v) : v; }); alt.textContent = p.join(' · '); }
    if (al(D, 'ad') && eski) document.title = document.title.replace(eski, D.ad);
    if (window.kbSayaclar) window.kbSayaclar(); setTimeout(function(){ if (window.kbKilitle) window.kbKilitle(false); ILK = oku(); }, 60);
  }
  /* yönetimde kaydedilince: yalnız yönetimin değiştirdiği alanlar kayda geçer. Yeni yüklenen görsel kayda yazılmaz, reklam verenin eski görseli düşer. */
  var ILK = null;
  function gorsel(a){ return F.querySelector('[data-ft-gorsel][data-ad="' + GORSEL[a] + '"]'); }
  function oku(){ var o = {}; Object.keys(ALAN).forEach(function(a){ var x = alan(ALAN[a]); if (x) o[a] = x.value.trim(); }); ['tur', 'sektor'].forEach(function(a){ var S = alan([a]), b = S && S.querySelector('.kb-secim-liste .is-sec'); if (S) o[a] = b ? tz(b.getAttribute('data-ad')).replace(/ · (Kısıtlı|Yasak)$/, '') : ''; });
    Object.keys(GORSEL).forEach(function(a){ var x = gorsel(a), g = x && x.kbGorsel, k = x && x.querySelector('[data-kirp-oran]'); if (x) o[a] = g ? (g.url || g.ad) + '|' + (k ? k.style.backgroundSize + k.style.backgroundPosition : '') : ''; }); return o; }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'), c = b && b.closest('.kb-kaydet'); if (!b || !ILK || b.getAttribute('data-kaydet-tur') === 'taslak' || c.classList.contains('is-kirli')) return; /* is-kirli: kaydedilmedi; taslak kayda geçmez */
    var id = D.adminId, s = oku(), y = null, n = 0; try { y = JSON.parse(localStorage.getItem(A[id]) || 'null'); } catch (z) {} if (!y || typeof y !== 'object') return;
    Object.keys(s).forEach(function(a){ if (s[a] === ILK[a]) return; n++; if (!GORSEL[a]) y[a] = a === 'web' ? s[a].replace(/\/$/, '') : s[a]; else if (s[a]) delete y[a]; else y[a] = ''; });
    if (!n) return; y.zaman = new Date().toISOString(); try { localStorage.setItem(A[id], JSON.stringify(y)); ILK = s; } catch (z) {}
  });
  window.addEventListener('load', function(){ setTimeout(doldur, 150); });
})();
