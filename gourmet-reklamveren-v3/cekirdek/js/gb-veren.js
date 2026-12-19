/* Reklam veren paneli · geri bildirim sayfaları (madde 112). Kaynak: ortak-v3/reklamveren/gb-veren.js; sayfalar: sayfa-gb.cjs.
   Çekirdekten önce çalışır (satır ve seçenekler hazır olsun). Yalnız oturumdaki markanın kayıtları okunur; iç not bu tarafa hiç gelmez (DadaGB.bul üçüncü değer). */
(function(){
  'use strict'; var RV = window.RV, G = window.DadaGB; if (!RV || !RV.ben || !G) return;
  var M = RV.marka, B = RV.ben, esc = G.esc, ik = RV.ik;
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function bos(x){ return !String(x || '').trim(); }
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function kisi(){ var p = window.PANEL.personalar.super; return p.ad || B.ad; }
  function hataYaz(h, m){ h.textContent = m || ''; h.hidden = !m; }
  function isaret(el, b){ var r = el.closest('.frow'); r.classList.toggle('has-error', b); (el.matches('.kb-secim') ? $('.kb-secim-btn', el) : el).setAttribute('aria-invalid', b ? 'true' : 'false'); return b; }
  function sahne(g){ var no = 'gbOz' + g.id; return '<div class="gb-sahne" inert aria-hidden="true">' + RV.onizlemeFormu(g, no.replace(/[^\w-]/g, '_')) + '<div data-rk-onizleme="#' + no.replace(/[^\w-]/g, '_') + '"></div></div>'; }

  /* ---------- liste ---------- */
  var LS = $('[data-gb-liste]');
  function satir(k){
    var h = 'detay.html?id=' + encodeURIComponent(k.id), yeni = !k.okundu.veren, r = k.gorsel || k.kampanya || k.rapor;
    return '<tr data-satir="' + esc(k.id) + '" data-durum="' + k.durum + '" data-baslik="' + esc(k.konu) + '" data-href="' + h + '" data-tur="' + k.tur + '" data-okunma="' + (yeni ? 'okunmadi' : 'okundu') + '" data-ara="' + esc([k.no, k.konu, r ? r.ad : '', k.kampanya ? k.kampanya.ad : '', G.TUR[k.tur], G.DURUM[k.durum][0]].concat(k.mesajlar.map(function(m){ return m.metin; })).join(' ')) + '">'
      + '<td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name gb-konu">' + (yeni ? '<span class="gb-okunmadi" role="img" aria-label="Okunmadı" title="Okunmadı"></span>' : '') + '<span>' + esc(k.konu) + '</span></div><div class="rcp-by">' + esc(k.no + ' · ' + G.TUR[k.tur] + ' · ' + k.mesajlar.length + ' mesaj') + '</div></div></div></td>'
      + '<td class="m-alt"><span class="kb-kisa">' + (r ? esc(r.ad) : 'Genel') + '</span>' + (k.gorsel && k.kampanya ? '<div class="rcp-by">' + esc(k.kampanya.ad) + '</div>' : '') + '</td><td class="m-durum">' + G.rozet(k.durum) + '</td><td class="kb-gizle-t m-yok"><span class="kb-tarih">' + G.tarih(G.son(k)) + '</span></td>'
      + '<td class="m-eylem"><div class="row-acts"><a class="ia-btn" href="' + h + '" aria-label="Aç: ' + esc(k.konu) + '" title="Aç">' + ik('fa-arrow-right') + '</a></div></td></tr>';
  }
  function listele(ilk){ var L = G.liste(M, B.id), b = $('[data-durum-goster="bos"]', LS); $('tbody[data-satirlar]', LS).innerHTML = L.map(satir).join(''); b.hidden = !!L.length; LS.classList.toggle('gb-bos', !L.length); if (!ilk) LS.dispatchEvent(new CustomEvent('kb-liste-yenile')); }
  if (LS) { listele(true); G.dinle(function(m){ if (!m || m === M) listele(); }); }

  /* ---------- yeni ---------- */
  var YN = $('[data-gb-yeni]');
  if (YN) (function(){
    var pk = RV.param('kampanya'), pg = RV.param('gorsel'), pr = RV.param('rapor'), g0 = pg && RV.gorsel(pg), r0 = pr && RV.rapor(pr); if ((pk && !RV.kampanya(pk)) || (pg && !g0) || (pr && !r0)) return RV.yok('geri-bildirim/index.html', 'Geri Bildirimlerim');
    var KS = $('[data-gb="kampanya"]', YN), TS = $('[data-gb="tur"]', YN), GA = $('[data-gb="gorsel-alan"]', YN), GL = $('[data-gb="gorseller"]', YN), H = $('[data-gb="hata"]', YN), konu = $('#gbKonu', YN), mesaj = $('#gbMesaj', YN), EK = G.ekAlani($('[data-gb="ek"]', YN));
    $('.kb-secim-liste', KS).innerHTML = B.kampanyalar.map(function(k){ return '<button type="button" data-deger="' + esc(k.id) + '" data-ad="' + esc(k.ad) + '">' + esc(k.ad) + '</button>'; }).join('') + '<button type="button" data-deger="genel" data-ad="Belirli bir kampanya değil">Belirli bir kampanya değil</button>';
    GL.innerHTML = '<label class="gb-gorsel" data-tumu><input type="radio" name="gbGorsel" value="" checked><span class="gb-gorsel-bos">' + ik('fa-layer-group') + '</span><span class="gb-gorsel-yazi"><b>Kampanyanın tamamı</b><span>Tek bir görsel değil</span></span></label>' + B.gorseller.map(function(g){ return '<label class="gb-gorsel" data-kampanya="' + esc(g.kampanya || 'genel') + '"><input type="radio" name="gbGorsel" value="' + esc(g.id) + '">' + sahne(g) + '<span class="gb-gorsel-yazi"><b>' + esc(g.ad) + '</b><span>' + esc(g.yer || '') + '</span></span></label>'; }).join('');
    function secili(){ var i = $('input[name="gbGorsel"]:checked', GL); return i ? i.value : ''; }
    function secYaz(S, v){ var b = $$('[data-deger]', S).filter(function(x){ return x.getAttribute('data-deger') === v; })[0]; if (!b) return; S.setAttribute('data-deger', v); S.classList.add('is-dolu'); b.classList.add('is-sec'); $('.ks-deger', S).textContent = b.getAttribute('data-ad'); }
    function suz(){ var v = KS.getAttribute('data-deger'), n = 0; $$('[data-kampanya]', GL).forEach(function(x){ var g = !!v && x.getAttribute('data-kampanya') === v; x.hidden = !g; if (g) n++; var i = $('input', x); if (!g && i.checked) $('[data-tumu] input', GL).checked = true; }); GA.hidden = !n; }
    var hz = { kunye:'Marka künyesinde değişiklik', temsilci:'Temsilci değişikliği' }[RV.param('konu')]; /* Künye ve Temsilciler sayfalarındaki Değişiklik İste */
    var ilk = pk || (hz && !g0 && !r0 ? 'genel' : '') || (g0 && g0.kampanya) || (r0 && r0.kampanya) || (B.kampanyalar.length === 1 ? B.kampanyalar[0].id : '') || (!B.kampanyalar.length ? 'genel' : ''); if (ilk) secYaz(KS, ilk); suz(); if (g0) $$('input', GL).forEach(function(i){ if (i.value === g0.id) i.checked = true; });
    if (hz) { secYaz(TS, 'diger'); konu.value = hz; }
    if (r0) { var rs = $('[data-gb="rapor"]', YN); rs.textContent = 'İlgili rapor: ' + r0.ad; rs.hidden = false; secYaz(TS, 'sonuc-sorusu'); }
    [KS, TS].forEach(function(s){ s.addEventListener('kb-secim', function(){ isaret(s, false); if (s === KS) suz(); }); });
    [konu, mesaj].forEach(function(e){ e.addEventListener('input', function(){ if (!bos(e.value)) isaret(e, false); }); });
    $('[data-gb-is="gonder"]', YN).addEventListener('click', function(){
      hataYaz(H, ''); var ks = KS.getAttribute('data-deger') || '', ts = TS.getAttribute('data-deger') || '', e = [[KS, !ks], [TS, !ts], [konu, bos(konu.value)], [mesaj, bos(mesaj.value)]].filter(function(x){ return isaret(x[0], x[1]); });
      if (e.length) { var i = e[0][0]; (i.matches('.kb-secim') ? $('.kb-secim-btn', i) : i).focus(); return; } if (EK.bekliyor()) return hataYaz(H, 'Görsel hazırlanıyor; birkaç saniye sonra yeniden deneyin.');
      var k = RV.kampanya(ks), g = RV.gorsel(secili()), r = G.ekle(M, { veren:{ id:B.id, adminId:B.adminId, ad:B.ad }, kampanya:k && { id:k.id, ad:k.ad }, gorsel:g && { id:g.id, ad:g.ad }, rapor:r0 && { id:r0.id, ad:r0.ad }, tur:ts, konu:konu.value, mesajlar:[{ ad:kisi(), metin:mesaj.value, ek:EK.al() }] });
      if (!r.ok) return hataYaz(H, r.mesaj);
      YN.innerHTML = '<div class="pnl-page-head"><div><h1 tabindex="-1">Geri Bildiriminiz Gönderildi</h1><div class="ph-sub kb-tek">' + esc(r.kayit.no) + '</div></div></div><section class="pnl-card"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-circle-check') + '</div><h2>' + esc(r.kayit.konu) + '</h2><p>Reklam ekibinin yanıtı Geri Bildirimlerim sayfasında ve bildirimlerde görünür.</p><div class="gb-dugme gb-orta"><a class="btn btn-acc btn-sm" href="detay.html?id=' + encodeURIComponent(r.kayit.id) + '">' + ik('fa-comment-dots') + 'Geri Bildirimi Aç</a><a class="btn btn-ghost btn-sm" href="index.html">Geri Bildirimlerim</a></div></div></section>';
      $('h1', YN).focus({ preventScroll:true }); window.scrollTo(0, 0);
    });
  })();

  /* ---------- ayrıntı ---------- */
  var DT = $('[data-gb-detay]'), ID = RV.param('id'), ANLAM = { yeni:'Reklam ekibi mesajınızı henüz yanıtlamadı.', inceleniyor:'Reklam ekibi konu üzerinde çalışıyor.', yanitlandi:'Reklam ekibi yanıtladı. Sorunuz varsa yeniden yazabilirsiniz.', cozuldu:'Konu çözüldü. Yeniden yazarsanız kayıt yeniden açılır.' };
  if (DT) (function(){
    var k = G.bul(M, ID, B.id); if (!k) return RV.yok('geri-bildirim/index.html', 'Geri Bildirimlerim');
    var g = k.gorsel && RV.gorsel(k.gorsel.id), km = k.kampanya && RV.kampanya(k.kampanya.id), rp = k.rapor && RV.rapor(k.rapor.id);
    function bag(h, x, ad){ return x ? '<a href="' + esc(RV.yol(h + encodeURIComponent(x.id))) + '">' + esc(ad) + '</a>' : esc(ad); }
    function kart(i, ad, ic){ return '<section class="pnl-card"><div class="pc-head"><h2 class="pc-title">' + ik(i) + ad + '</h2></div><div class="pc-body sc-stack">' + ic + '</div></section>'; }
    document.title = k.konu + ' · ' + document.title.split(' · ').slice(1).join(' · '); $('h1', DT).textContent = k.konu; $('.ph-sub', DT).innerHTML = esc(k.no + ' · ' + G.tarih(k.zaman)) + ' <span data-gb="rozet"></span>';
    $('[data-gb-govde]', DT).innerHTML = '<div class="form-layout"><div class="ft-sol"><section class="pnl-card" aria-label="Yazışma"><div class="form-sec"><div class="form-sec-tt">' + ik('fa-comments') + 'Yazışma</div><div data-gb="yazisma" aria-live="polite"></div></div>'
      + '<div class="form-sec"><div class="form-sec-tt">' + ik('fa-reply') + 'Yeniden Yaz</div><div class="gb-yanit"><div class="frow"><label for="gbMesaj">Mesaj <span class="zorunlu">*</span></label><textarea class="ftext" id="gbMesaj" rows="4" maxlength="4000" data-duz></textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Mesaj zorunlu.</span></div></div><div data-gb="ek"></div><div class="gb-dugme"><p class="gb-hata" data-gb="hata" role="alert" hidden></p><button type="button" class="btn btn-acc btn-sm" data-gb-is="yaz">' + ik('fa-paper-plane') + 'Gönder</button></div></div></div></section></div>'
      + '<aside class="side-card" aria-label="Kayıt bilgisi">' + kart('fa-flag', 'Durum', '<div data-gb="durum"></div>') + kart('fa-rectangle-ad', 'Reklam', (g ? sahne(g) : '') + '<dl class="kb-degerler gb-bilgi"><div><dt>Kampanya</dt><dd>' + (k.kampanya ? bag('reklam/kampanya.html?id=', km, k.kampanya.ad) : 'Belirli bir kampanya değil') + '</dd></div>' + (k.gorsel ? '<div><dt>Reklam görseli</dt><dd>' + bag('reklam/gorsel.html?id=', g, k.gorsel.ad) + '</dd></div>' : '') + (k.rapor ? '<div><dt>Rapor</dt><dd>' + bag('rapor/rapor.html?rapor=', rp, k.rapor.ad) + '</dd></div>' : '') + '<div><dt>Tür</dt><dd>' + G.TUR[k.tur] + '</dd></div></dl>') + '</aside></div>';
    var EK = G.ekAlani($('[data-gb="ek"]', DT)), H = $('[data-gb="hata"]', DT), T = $('#gbMesaj', DT);
    function ciz(){
      var k = G.bul(M, ID, B.id); if (!k) return; $('[data-gb="yazisma"]', DT).innerHTML = G.yazisma(k, 'veren'); $('[data-gb="rozet"]', DT).innerHTML = G.rozet(k.durum); $('[data-gb="durum"]', DT).innerHTML = G.rozet(k.durum) + '<p class="gb-anlam">' + ANLAM[k.durum] + '</p>';
      if (!k.okundu.veren && document.visibilityState === 'visible') G.okundu(M, ID, 'veren', B.id);
    }
    ciz(); G.dinle(function(m){ if (!m || m === M) ciz(); }); document.addEventListener('visibilitychange', ciz);
    T.addEventListener('input', function(){ if (!bos(T.value)) isaret(T, false); });
    $('[data-gb-is="yaz"]', DT).addEventListener('click', function(){
      hataYaz(H, ''); if (isaret(T, bos(T.value))) { T.focus(); return; } if (EK.bekliyor()) return hataYaz(H, 'Görsel hazırlanıyor; birkaç saniye sonra yeniden deneyin.');
      var r = G.yaz(M, ID, { kim:'veren', veren:B.id, ad:kisi(), metin:T.value, ek:EK.al() }); if (!r.ok) return hataYaz(H, r.mesaj); T.value = ''; EK.bosalt(); bildir('Mesajınız gönderildi');
    });
  })();
})();
