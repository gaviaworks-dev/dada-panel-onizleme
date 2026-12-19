/* Marka paneli · İçerik Onayları (madde 126). Kaynak: ortak-v3/reklamveren/icerik-veren.js; sayfalar: sayfa-icerik.cjs.
   Çekirdekten önce çalışır (liste satırları hazır olsun). Yalnız oturumdaki markaya gönderilmiş içerik okunur; taslak ve iç not bu tarafa gelmez. */
(function(){
  'use strict'; var RV = window.RV, A = window.DadaMI, G = window.DadaGB; if (!RV || !RV.ben || !A) return; var M = RV.marka, B = RV.ben, esc = G.esc, ik = RV.ik;
  function $(s, k){ return (k || document).querySelector(s); }
  function son(k){ return k.surumler[k.surumler.length - 1]; }

  /* ---------- liste ---------- */
  var LS = document.getElementById('miListe');
  function satir(k){
    var h = 'detay.html?id=' + encodeURIComponent(k.id), s = son(k), yeni = !k.okundu.veren;
    return '<tr data-satir="' + esc(k.id) + '" data-durum="' + k.durum + '" data-baslik="' + esc(s.ic.baslik) + '" data-href="' + h + '" data-tur="' + k.tur + '" data-ara="' + esc([k.no, s.ic.baslik, k.urun, A.TUR[k.tur].ad, A.DURUM[k.durum][0]].join(' ')) + '"><td class="kb-ana"><div class="rcp-cell">' + (s.ic.gorsel ? '<img class="mi-kucuk" src="' + esc(A.gorselAdres(s.ic.gorsel)) + '" alt="">' : '') + '<div class="rcp-id"><div class="rcp-name gb-konu">' + (yeni ? '<span class="gb-okunmadi" role="img" aria-label="Yeni" title="Yeni"></span>' : '') + '<span>' + esc(s.ic.baslik) + '</span></div><div class="rcp-by">' + esc(k.urun + (s.no > 1 ? ' · Sürüm ' + s.no : '')) + '</div></div></div></td>'
      + '<td class="kb-gizle-m m-alt"><span class="kb-kisa">' + esc(A.TUR[k.tur].ad) + '</span></td><td class="m-durum">' + A.rozet(k.durum) + '</td><td class="kb-gizle-t m-yok"><span class="kb-tarih">' + G.tarih(k.son) + '</span></td><td class="m-eylem"><div class="row-acts"><a class="ia-btn" href="' + h + '" aria-label="Aç: ' + esc(s.ic.baslik) + '" title="Aç">' + ik('fa-arrow-right') + '</a></div></td></tr>';
  }
  function listele(ilk){ var L = A.liste(M, B.id); $('tbody[data-satirlar]', LS).innerHTML = L.map(satir).join(''); $('[data-durum-goster="bos"]', LS).hidden = !!L.length; LS.classList.toggle('gb-bos', !L.length); if (!ilk) LS.dispatchEvent(new CustomEvent('kb-liste-yenile')); }
  if (LS) { $('[data-suz="tur"] .kb-secim-liste', LS).insertAdjacentHTML('beforeend', A.turler.map(function(t){ return '<button type="button" data-deger="' + t + '" data-ad="' + esc(A.TUR[t].ad) + '">' + esc(A.TUR[t].ad) + '</button>'; }).join('')); listele(true); A.dinle(function(m){ if (m === M) listele(); }); }

  /* ---------- ayrıntı ---------- */
  var DT = $('[data-mi-detay]'), ID = RV.param('id'); if (!DT) return; if (!A.bul(M, ID, B.id)) return RV.yok('icerik/index.html', 'İçerik Onayları');
  var IS = { 'duzeltme-istendi':{ etiket:'Ne değişsin?', dugme:'Düzeltme İste', ikon:'fa-pen', hata:'Ne değişmesini istediğinizi yazın.', bildir:'Düzeltme isteğiniz gönderildi' }, reddedildi:{ etiket:'Neden reddediyorsunuz?', dugme:'Reddet', ikon:'fa-xmark', hata:'Ret nedenini yazın.', bildir:'İçerik reddedildi' } };
  var ANLAM = { 'duzeltme-istendi':'İçerik düzeltiliyor. Yeni sürüm gelince haber verilir.', onaylandi:'Onayladınız. Yayına girince haber verilir.', reddedildi:'Bu içeriği reddettiniz.', yayinda:'İçerik yayında.' }, acik = '', gosterilen = 0;
  function kart(i, ad, ic){ return '<section class="pnl-card"><div class="pc-head"><h2 class="pc-title">' + ik(i) + ad + '</h2></div><div class="pc-body sc-stack">' + ic + '</div></section>'; }
  function sec(i, ad, ic){ return '<div class="form-sec"><div class="form-sec-tt">' + ik(i) + ad + '</div>' + ic + '</div>'; }
  function durum(k){
    var q = A.sonKarar(k), s = son(k); if (k.durum === 'onay-bekliyor') return '<div class="mi-durum">' + A.rozet(k.durum) + '<div class="mi-dugmeler" data-mi="dugmeler"><button type="button" class="btn btn-acc btn-sm" data-mi-is="onayla">' + ik('fa-check') + 'Onayla</button><button type="button" class="btn btn-ghost btn-sm" data-mi-is="duzeltme-istendi">' + ik('fa-pen') + 'Düzeltme İste</button><button type="button" class="btn btn-ghost btn-sm danger" data-mi-is="reddedildi">' + ik('fa-xmark') + 'Reddet</button></div>'
      + '<div class="mi-karar-form" data-mi="form" hidden><div class="frow"><label for="miNot"><span data-mi="etiket"></span> <span class="zorunlu">*</span></label><textarea class="ftext" id="miNot" rows="5" maxlength="2000" data-duz></textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span></span></div></div><div class="gb-dugme"><button type="button" class="btn btn-acc btn-sm" data-mi-is="yolla"></button><button type="button" class="btn btn-ghost btn-sm" data-mi-is="vazgec">Vazgeç</button></div></div><p class="gb-hata" data-mi="hata" role="alert" hidden></p></div>';
    return '<div class="mi-durum">' + A.rozet(k.durum) + '<p>' + ANLAM[k.durum] + '</p>' + (q && q.not && q.surum === s.no ? '<p class="mi-not mi-istek"><small>' + (k.durum === 'reddedildi' ? 'Ret nedeniniz' : 'İstediğiniz düzeltme') + '</small>' + esc(q.not) + '</p>' : '') + (k.yayin ? '<a class="mi-bag" href="yayin.html?id=' + encodeURIComponent(k.id) + '" target="_blank" rel="noopener">' + ik('fa-arrow-up-right-from-square') + esc(k.yayin.adres.replace(/^https?:\/\//, '')) + '</a>' : '') + '</div>';
  }
  function ciz(){
    var k = A.bul(M, ID, B.id); if (!k) return; var s = son(k), D = $('[data-mi-govde]', DT); acik = ''; gosterilen = s.no;
    document.title = s.ic.baslik + ' · ' + document.title.split(' · ').slice(-1)[0]; $('h1', DT).textContent = s.ic.baslik; $('.ph-sub', DT).textContent = [A.TUR[k.tur].ad, k.urun, 'Sürüm ' + s.no, G.tarih(s.zaman)].join(' · ');
    D.innerHTML = '<div class="form-layout"><div class="ft-sol mi-iki-kart"><section class="pnl-card" aria-label="İçerik">' + (s.no > 1 ? sec('fa-code-compare', 'Sürüm ' + s.no + ' ile değişenler', A.farkCiz(k, s.no)) : '') + sec('fa-eye', 'Sitedeki görünümü', A.gorunum(k, s.ic)) + '</section><section class="pnl-card mi-gecmis-kart" aria-label="Geçmiş">' + sec('fa-clock-rotate-left', 'Geçmiş', A.gecmis(k)) + '</section></div><aside class="side-card" aria-label="Kararınız">' + kart('fa-clipboard-check', k.durum === 'onay-bekliyor' ? 'Kararınız' : 'Durum', durum(k)) + '</aside></div>';
    if (!k.okundu.veren && document.visibilityState === 'visible') A.okundu(M, ID, 'veren', B.id);
  }
  ciz(); document.addEventListener('visibilitychange', function(){ if (!acik) ciz(); });
  A.dinle(function(m){ var k = m === M && A.bul(M, ID, B.id); if (k && (k.durum !== 'onay-bekliyor' || son(k).no !== gosterilen)) ciz(); });
  function hata(m){ var h = $('[data-mi="hata"]', DT); h.textContent = m || ''; h.hidden = !m; }
  function yolla(sonuc, not){
    var pr = window.PANEL.personalar.super, r = A.karar(M, ID, { veren:B.id, sonuc:sonuc, not:not, ad:pr.ad || B.ad, surum:gosterilen }); if (!r.ok) return hata(r.mesaj);
    ciz(); window.scrollTo(0, 0); window.kbBildir(sonuc === 'onaylandi' ? 'İçerik onaylandı' : IS[sonuc].bildir);
  }
  DT.addEventListener('click', function(e){
    var b = e.target.closest('[data-mi-is]'); if (!b) return; var a = b.getAttribute('data-mi-is'), F = $('[data-mi="form"]', DT), T = $('#miNot', DT); hata('');
    if (a === 'onayla') return window.kbOnay({ baslik:'İçerik onaylansın mı?', metin:'Onayladığınız içerik bu hâliyle yayına hazırlanır.', evet:'Onayla', ikon:'fa-check', evetIs:function(){ yolla('onaylandi', ''); } });
    if (IS[a]) { acik = a; $('[data-mi="dugmeler"]', DT).hidden = true; F.hidden = false; $('[data-mi="etiket"]', F).textContent = IS[a].etiket; $('.ferr span', F).textContent = IS[a].hata; var y = $('[data-mi-is="yolla"]', F); y.innerHTML = ik(IS[a].ikon) + IS[a].dugme; y.className = 'btn btn-sm ' + (a === 'reddedildi' ? 'btn-danger' : 'btn-acc'); T.focus(); return; }
    if (a === 'vazgec') { acik = ''; T.value = ''; F.hidden = true; T.closest('.frow').classList.remove('has-error'); $('[data-mi="dugmeler"]', DT).hidden = false; $('[data-mi-is="duzeltme-istendi"]', DT).focus(); return; }
    if (a === 'yolla') { var bos = !T.value.trim(); T.closest('.frow').classList.toggle('has-error', bos); T.setAttribute('aria-invalid', bos); if (bos) return T.focus(); yolla(acik, T.value); }
  });
  DT.addEventListener('input', function(e){ if (e.target.id === 'miNot' && e.target.value.trim()) { e.target.closest('.frow').classList.remove('has-error'); e.target.removeAttribute('aria-invalid'); } });
})();
