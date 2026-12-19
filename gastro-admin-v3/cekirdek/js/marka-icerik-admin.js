/* Marka içerikleri · dört yönetim panelinde aynı dosya (madde 126). Kayıt, kurallar ve ortak çizim: marka-icerik.js (window.DadaMI).
   kabuk.js menüsünde satırı olan her sayfada yükler. Sayfalar ortak-v3/arac/marka-icerik-uret.cjs ile yazılır.
   - her sayfa: menü satırında okunmamış karar sayısı, zilde markanın kararı
   - liste: <section id="miListe" data-liste data-mi-liste> (veri/marka-hesaplari.js ister)   - oluştur: <main data-mi-yeni> (veri/marka-hesaplari.js ister)   - ayrıntı: <main data-mi-detay> */
(function(){
  'use strict'; var A = window.DadaMI, G = window.DadaGB, SATIR = document.querySelector('.sa-mlink[data-sayfa$=".marka-icerikleri"]'); if (!A || !SATIR || window.kbMiAdmin) return; window.kbMiAdmin = true;
  var tema = document.querySelector('link[data-tema]'), M = (/dada(gastro|gourmet|fit|diet)\.css/.exec(tema ? tema.getAttribute('href') : '') || [])[1]; if (!M) return;
  var KLASOR = SATIR.getAttribute('href').replace(/[^\/]*$/, ''), LISTE = 'marka-icerikleri.html', DETAY = 'marka-icerik.html', Q = new URLSearchParams(location.search), esc = G.esc, VEREN = M === 'diet' ? 'reklam-veren-form.html?id=' : 'veren.html?id=';
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function ben(){ return tz(($('#pmName') || {}).textContent) || 'Reklam ekibi'; }
  function detay(k){ return DETAY + '?id=' + encodeURIComponent(k.id); }
  function surumNo(k){ return k.surumler.length; }

  /* ---------- menü sayacı ve zil ---------- */
  var ZIL = 'dadaMIZil:' + M;
  function saat(z){ var t = G.tarih(z), g = t.slice(0, 10); return g === G.tarih(new Date().toISOString(), true) ? t.slice(11) : g === G.tarih(new Date(Date.now() - 864e5).toISOString(), true) ? 'Dün' : t.slice(0, 5); }
  function sayac(){
    var L = A.liste(M).filter(function(k){ return !k.okundu.yonetim; }), n = L.length, s = $('.pl-cnt[data-mi-say]', SATIR);
    if (!n) { if (s) s.remove(); } else { if (!s) { s = document.createElement('span'); s.className = 'pl-cnt'; s.setAttribute('data-mi-say', ''); SATIR.appendChild(s); } s.textContent = n; s.title = n + ' yeni marka kararı'; s.setAttribute('aria-label', s.title); }
    var Z = $('#bildirimMenu .kb-bld-liste'); if (!Z) return; $$('[data-mi-zil]', Z).forEach(function(x){ x.remove(); }); var sinir = 0; try { sinir = +sessionStorage.getItem(ZIL) || 0; } catch (e) {}
    Z.insertAdjacentHTML('afterbegin', L.slice(0, 3).map(function(k){ return '<a class="kb-bld' + (Date.parse(k.son) > sinir ? ' is-yeni' : '') + '" data-mi-zil href="' + KLASOR + detay(k) + '" data-roller="' + esc(SATIR.getAttribute('data-roller')) + '"><span class="kb-bld-ico ' + (k.durum === 'onaylandi' ? 'ok' : 'warm') + '">' + ik('fa-file-circle-check') + '</span><span class="kb-bld-yazi"><b>Marka içeriği: ' + esc(A.DURUM[k.durum][0].toLocaleLowerCase('tr')) + '</b><span>' + esc(k.veren.ad + ' · ' + A.sonIc(k).baslik) + '</span></span><span class="kb-bld-saat">' + saat(k.son) + '</span></a>'; }).join(''));
    if (window.kbRolUygula) window.kbRolUygula();
  }
  sayac(); var oku = $('[data-bld-oku]'); if (oku) oku.addEventListener('click', function(){ try { sessionStorage.setItem(ZIL, Date.now()); } catch (e) {} });

  /* ---------- liste ---------- */
  var LS = $('[data-mi-liste]');
  function satir(k){
    var ic = A.sonIc(k), h = detay(k), T = A.TUR[k.tur], n = surumNo(k), yeni = !k.okundu.yonetim;
    return '<tr data-satir="' + esc(k.id) + '" data-durum="' + k.durum + '" data-baslik="' + esc(ic.baslik) + '" data-href="' + h + '" data-marka="' + esc(k.veren.id) + '" data-tur="' + k.tur + '" data-ara="' + esc([k.no, ic.baslik, k.veren.ad, k.urun, T.ad, A.DURUM[k.durum][0]].join(' ')) + '"><td class="kb-ana"><div class="rcp-cell">' + (ic.gorsel ? '<img class="mi-kucuk" src="' + esc(A.gorselAdres(ic.gorsel)) + '" alt="">' : '') + '<div class="rcp-id"><div class="rcp-name gb-konu">' + (yeni ? '<span class="gb-okunmadi" role="img" aria-label="Okunmadı" title="Okunmadı"></span>' : '') + '<span>' + esc(ic.baslik) + '</span></div><div class="rcp-by">' + esc(k.urun + (n > 1 ? ' · Sürüm ' + n : '')) + '</div></div></div></td>'
      + '<td class="m-alt"><span class="kb-kisa">' + esc(k.veren.ad) + '</span></td><td class="kb-gizle-m m-yok"><span class="kb-kisa">' + esc(T.ad) + '</span></td><td class="m-durum">' + A.rozet(k.durum) + '</td><td class="kb-gizle-t m-yok"><span class="kb-tarih">' + G.tarih(k.son) + '</span></td><td class="m-eylem"><div class="row-acts"><a class="ia-btn" href="' + h + '" aria-label="Aç: ' + esc(ic.baslik) + '" title="Aç">' + ik('fa-arrow-right') + '</a></div></td></tr>';
  }
  function secenek(v, ad){ return '<button type="button" data-deger="' + esc(v) + '" data-ad="' + esc(ad) + '">' + esc(ad) + '</button>'; }
  function listele(ilk){
    var L = A.liste(M), V = {}, S = $('[data-suz="marka"] .kb-secim-liste', LS); $('tbody[data-satirlar]', LS).innerHTML = L.map(satir).join(''); (window.KB_MARKA_HESAP || []).forEach(function(h){ V[h.id] = h.ad; }); L.forEach(function(k){ V[k.veren.id] = k.veren.ad; });
    Object.keys(V).sort(function(a, b){ return V[a].localeCompare(V[b], 'tr'); }).forEach(function(v){ if (!$$('[data-deger]', S).some(function(b){ return b.getAttribute('data-deger') === v; })) S.insertAdjacentHTML('beforeend', secenek(v, V[v])); });
    $('[data-durum-goster="bos"]', LS).hidden = !!L.length; LS.classList.toggle('gb-bos', !L.length); if (!ilk) LS.dispatchEvent(new CustomEvent('kb-liste-yenile'));
  }
  if (LS) { $('[data-suz="tur"] .kb-secim-liste', LS).insertAdjacentHTML('beforeend', A.turler.map(function(t){ return secenek(t, A.TUR[t].ad); }).join('')); listele(true); }

  function hata(el, b){ var r = el.closest('.frow'); r.classList.toggle('has-error', b); return b; }
  /* ---------- oluştur ---------- */
  var YN = $('main[data-mi-yeni]');
  if (YN) (function(){
    var H = window.KB_MARKA_HESAP || [], S = $('[data-mi="marka"]', YN), U = $('#miUrun', YN), OK = $('[data-mi="oneri"]', YN), TK = $('[data-mi="turler"]', YN);
    $('.kb-secim-liste', S).innerHTML = H.map(function(h){ return secenek(h.id, h.ad); }).join('');
    TK.innerHTML = A.turler.map(function(t){ return '<label class="kb-secenek"><input type="checkbox" value="' + t + '"><span>' + esc(A.TUR[t].ad) + '</span></label>'; }).join('');
    function marka(){ return H.filter(function(h){ return h.id === S.getAttribute('data-deger'); })[0]; }
    S.addEventListener('kb-secim', function(){ var h = marka(); hata(S, false); OK.innerHTML = !h ? '' : A.oneriler(h.id).filter(function(x, i, L){ return L.map(function(y){ return y.toLocaleLowerCase('tr'); }).indexOf(x.toLocaleLowerCase('tr')) === i; }).slice(0, 6).map(function(x){ return '<button type="button" class="chip" data-mi-urun="' + esc(x) + '">' + esc(x) + '</button>'; }).join(''); U.value = ''; });
    OK.addEventListener('click', function(e){ var b = e.target.closest('[data-mi-urun]'); if (!b) return; U.value = b.getAttribute('data-mi-urun'); hata(U, false); });
    U.addEventListener('input', function(){ if (tz(U.value)) hata(U, false); }); TK.addEventListener('change', function(){ hata(TK, false); });
    $('[data-mi-is="olustur"]', YN).addEventListener('click', function(){
      var h = marka(), T = $$('input:checked', TK).map(function(x){ return x.value; }), X = [[S, !h, '.kb-secim-btn'], [U, !tz(U.value)], [TK, !T.length, 'input']].filter(function(x){ return hata(x[0], x[1]); }), y = $('[data-mi="hata"]', YN); y.hidden = true; if (X.length) return (X[0][2] ? $(X[0][2], X[0][0]) : X[0][0]).focus();
      var r = A.olustur(M, { veren:{ id:h.id, adminId:h.adminId, ad:h.ad }, urun:tz(U.value), turler:T, kim:ben() }); if (!r.ok) { y.textContent = r.mesaj; y.hidden = false; return; }
      if (r.kayit.length === 1) { location.href = detay(r.kayit[0]); return; }
      $('[data-mi="form"]', YN).hidden = true; var D = $('[data-mi="hazir"]', YN); D.hidden = false;
      D.innerHTML = '<div class="pc-head"><h2 class="pc-title" tabindex="-1">' + ik('fa-circle-check') + r.kayit.length + ' taslak hazır</h2><a class="pc-link" href="' + LISTE + '">Tümü' + ik('fa-arrow-right') + '</a></div><div class="act-list">' + r.kayit.map(function(k){ var ic = A.sonIc(k); return '<a class="act-row" href="' + detay(k) + '"><span class="act-ico">' + ik(A.TUR[k.tur].ikon) + '</span><span class="act-info"><b>' + esc(ic.baslik) + '</b><span>' + esc(A.TUR[k.tur].ad + ' · ' + k.veren.ad + ' · ' + k.urun) + '</span></span>' + A.rozet('taslak') + '</a>'; }).join('') + '</div>'; $('h2', D).focus();
    });
  })();

  /* ---------- ayrıntı ---------- */
  var DT = $('main[data-mi-detay]'), ID = Q.get('id') || '', GV = DT && $('[data-mi-govde]', DT), gorsel = '', kirli = false, cizilen = '';
  function sec(i, ad, ic, ek){ return '<div class="form-sec"' + (ek || '') + '><div class="form-sec-tt">' + ik(i) + ad + '</div>' + ic + '</div>'; }
  function kart(i, ad, ic){ return '<section class="pnl-card"><div class="pc-head"><h2 class="pc-title">' + ik(i) + ad + '</h2></div><div class="pc-body sc-stack">' + ic + '</div></section>'; }
  function alan(k, a, ic){
    var x = A.ALAN[a], id = 'mi-' + a, et = esc(A.etiket(k.tur, a)), z = x[2] ? ' <span class="zorunlu">*</span>' : '', er = x[2] ? '<div class="ferr">' + ik('fa-circle-exclamation') + '<span>' + et + ' zorunlu.</span></div>' : '';
    if (x[1] === 'gorsel') return '<div class="frow"><span class="flabel">' + et + z + '</span><div class="mi-gorsel-sec" data-mi-alan="gorsel"><img src="' + esc(A.gorselAdres(ic[a])) + '" alt=""><label class="btn btn-ghost btn-sm gb-ek-sec">' + ik('fa-image') + 'Görseli Değiştir<input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Görseli değiştir"></label></div><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Görsel zorunlu.</span></div></div>';
    if (x[1] === 'satir') return '<div class="frow"><label for="' + id + '">' + et + z + '</label><input class="finput" id="' + id + '" type="text" maxlength="240" data-mi-alan="' + a + '" value="' + esc(ic[a]) + '" autocomplete="off">' + er + '</div>';
    return '<div class="frow"><label for="' + id + '">' + et + z + '</label><textarea class="ftext" id="' + id + '" rows="' + (x[1] === 'liste' ? Math.max(4, ic[a].length + 1) : 8) + '" data-duz data-mi-alan="' + a + '">' + esc(x[1] === 'liste' ? ic[a].join('\n') : ic[a]) + '</textarea>' + (x[1] === 'liste' ? '<span class="fhint">Her satıra bir madde.</span>' : '') + er + '</div>';
  }
  function form(k, ic){ /* kısa künye alanları yan yana */
    var H = '', K = []; function bosalt(){ if (K.length) H += '<div class="mi-dortlu" data-n="' + K.length + '">' + K.join('') + '</div>'; K = []; }
    A.TUR[k.tur].alan.forEach(function(a){ if (A.ALAN[a][1] === 'satir' && a !== 'baslik' && a !== 'ozet') return K.push(alan(k, a, ic)); bosalt(); H += alan(k, a, ic); }); bosalt(); return '<div class="mi-form">' + H + '</div>';
  }
  function topla(k){ var y = {}; $$('[data-mi-alan]', GV).forEach(function(e){ var a = e.getAttribute('data-mi-alan'), b = A.ALAN[a][1]; y[a] = b === 'gorsel' ? gorsel : b === 'liste' ? e.value.split('\n') : e.value; }); return A.temiz(k.tur, y); }
  function durumKart(k){
    var d = '<div class="mi-durum">' + A.rozet(k.durum), n = surumNo(k), B = function(is, i, ad, s){ return '<button type="button" class="btn ' + s + ' btn-sm" data-mi-is="' + is + '">' + ik(i) + ad + '</button>'; };
    if (A.acik(k)) d += '<div class="frow" style="width:100%"><label for="miMNot">Markaya not</label><textarea class="ftext" id="miMNot" rows="3" maxlength="2000" data-duz placeholder="' + (n ? 'Neyi değiştirdiniz?' : 'İsteğe bağlı') + '"></textarea></div><p class="gb-hata" data-mi="hata" role="alert" hidden></p><div class="mi-dugmeler">' + B('gonder', 'fa-paper-plane', n ? 'Yeniden Gönder' : 'Markaya Gönder', 'btn-acc') + B('kaydet', 'fa-floppy-disk', 'Taslağı Kaydet', 'btn-ghost') + (n ? '' : B('sil', 'fa-trash', 'Taslağı Sil', 'btn-ghost danger')) + '</div>';
    else if (k.durum === 'onay-bekliyor') d += '<p>Sürüm ' + n + ' markanın onayında. Onaylanınca yayınlanabilir.</p>';
    else if (k.durum === 'onaylandi') d += '<p>Marka onayladı. Yayına hazır.</p><p class="gb-hata" data-mi="hata" role="alert" hidden></p><div class="mi-dugmeler">' + B('yayinla', 'fa-earth-europe', 'Yayınla', 'btn-acc') + '</div>';
    else if (k.yayin) d += '<p>' + G.tarih(k.yayin.zaman) + ' tarihinde yayına girdi.</p><a class="mi-bag" href="../../../' + M + '-reklamveren-v3/icerik/yayin.html?id=' + encodeURIComponent(k.id) + '" target="_blank" rel="noopener">' + ik('fa-arrow-up-right-from-square') + esc(k.yayin.adres.replace(/^https?:\/\//, '')) + '</a>';
    return d + '</div>';
  }
  function parcalar(k){ /* formu bozmadan yenilenen yerler */
    $('[data-mi="gecmis"]', GV).innerHTML = A.gecmis(k); $('[data-mi="notlar"]', GV).innerHTML = k.icNot.map(function(n){ return '<div class="gb-not"><small>' + esc(n.ad) + ' · ' + G.tarih(n.zaman) + '</small><p>' + esc(n.metin) + '</p></div>'; }).join('');
    if (!k.okundu.yonetim && document.visibilityState === 'visible') A.okundu(M, ID, 'yonetim');
  }
  function ciz(){
    var k = A.bul(M, ID); if (!k) return; var ic = A.sonIc(k), q = A.sonKarar(k), n = surumNo(k), ac = A.acik(k); gorsel = ic.gorsel; kirli = false; cizilen = k.durum + '|' + n;
    document.title = ic.baslik + ' · ' + document.title.split(' · ').pop(); $('h1', DT).textContent = ic.baslik; $('.ph-sub', DT).textContent = [k.no, k.veren.ad, A.TUR[k.tur].ad].join(' · ');
    GV.innerHTML = '<div class="form-layout"><div class="ft-sol"><section class="pnl-card" aria-label="İçerik">'
      + (ac && q && q.not ? sec('fa-comment-dots', k.durum === 'reddedildi' ? 'Markanın ret nedeni' : 'Markanın istediği düzeltme', '<p class="mi-not mi-istek"><small>' + esc(q.kim) + ' · ' + G.tarih(q.zaman) + '</small>' + esc(q.not) + '</p>') : '')
      + (!ac && n > 1 ? sec('fa-code-compare', 'Sürüm ' + n + ' ile değişenler', A.farkCiz(k, n)) : '') + (ac ? sec('fa-pen', 'İçerik', form(k, ic)) : '') + sec('fa-eye', 'Sitedeki görünümü', '<div data-mi="gorunum">' + A.gorunum(k, ic) + '</div>') + '</section></div>'
      + '<aside class="side-card" aria-label="Kayıt bilgisi">' + kart('fa-flag', 'Durum', durumKart(k)) + kart('fa-circle-info', 'Kayıt Bilgisi', '<dl class="kb-degerler kb-d1 gb-bilgi"><div><dt>Marka</dt><dd><a href="' + VEREN + encodeURIComponent(k.veren.adminId) + '">' + esc(k.veren.ad) + '</a></dd></div><div><dt>Ürün ya da konu</dt><dd>' + esc(k.urun) + '</dd></div><div><dt>Tür</dt><dd>' + esc(A.TUR[k.tur].ad) + '</dd></div><div><dt>Sürüm</dt><dd>' + (n || 'Gönderilmedi') + '</dd></div></dl>')
      + kart('fa-note-sticky', 'İç Not', '<div class="gb-notlar" data-mi="notlar"></div><div class="frow"><label class="sr-only" for="miNot">İç not</label><textarea class="ftext" id="miNot" rows="3" maxlength="2000" data-duz placeholder="Yalnız ekip görür"></textarea><div class="ferr">' + ik('fa-circle-exclamation') + '<span>Not zorunlu.</span></div></div><div class="gb-dugme"><button type="button" class="btn btn-ghost btn-sm" data-mi-is="not">' + ik('fa-plus') + 'Not Ekle</button></div>') + kart('fa-clock-rotate-left', 'Geçmiş', '<div data-mi="gecmis"></div>') + '</aside></div>'; parcalar(k);
  }
  if (DT) (function(){
    if (!A.bul(M, ID)) { GV.innerHTML = '<section class="pnl-card"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-file-circle-check') + '</div><h2>İçerik bulunamadı</h2><p>Kayıt silinmiş ya da adres yanlış olabilir.</p><a class="pe-tag" href="' + LISTE + '">' + ik('fa-arrow-left') + 'Marka İçeriklerine Dön</a></div></section>'; return; }
    ciz(); var bekle = 0;
    function uyar(m){ var h = $('[data-mi="hata"]', GV); if (h) { h.textContent = m || ''; h.hidden = !m; } else if (m) bildir(m); }
    function degisti(){ kirli = true; uyar(''); clearTimeout(bekle); bekle = setTimeout(function(){ var k = A.bul(M, ID); if (k && A.acik(k)) $('[data-mi="gorunum"]', GV).innerHTML = A.gorunum(k, topla(k)); }, 200); }
    GV.addEventListener('input', function(e){ if (e.target.id === 'miNot' && tz(e.target.value)) hata(e.target, false); if (e.target.matches('[data-mi-alan]')) { if (tz(e.target.value)) hata(e.target, false); degisti(); } });
    GV.addEventListener('change', function(e){ if (!e.target.matches('.mi-gorsel-sec input')) return; var f = e.target.files[0]; e.target.value = ''; if (f) G.kucult(f, function(m, y){ if (m) return uyar(m); gorsel = y.veri; $('.mi-gorsel-sec img', GV).src = y.veri; hata($('.mi-gorsel-sec', GV), false); degisti(); }); });
    GV.addEventListener('click', function(e){
      var b = e.target.closest('[data-mi-is]'); if (!b) return; var a = b.getAttribute('data-mi-is'), k = A.bul(M, ID), r; if (!k) return; uyar('');
      if (a === 'not') { var t = $('#miNot', GV); if (hata(t, !tz(t.value))) return t.focus(); r = A.not(M, ID, { ad:ben(), metin:t.value }); if (!r.ok) return uyar(r.mesaj); t.value = ''; parcalar(A.bul(M, ID)); return bildir('İç not eklendi'); }
      if (a === 'kaydet') { r = A.kaydet(M, ID, topla(k)); if (!r.ok) return uyar(r.mesaj); kirli = false; $('h1', DT).textContent = A.sonIc(A.bul(M, ID)).baslik; return bildir('Taslak kaydedildi'); }
      if (a === 'sil') return window.kbOnay({ baslik:'Taslak silinsin mi?', metin:'Bu taslak markaya gönderilmedi. Silinince geri alınamaz.', evet:'Sil', tehlike:true, evetIs:function(){ var r = A.sil(M, ID); if (!r.ok) return uyar(r.mesaj); kirli = false; location.href = LISTE; } });
      if (a === 'gonder') {
        var ic = topla(k), E = A.eksikler(k.tur, ic); $$('[data-mi-alan]', GV).forEach(function(x){ hata(x, E.indexOf(x.getAttribute('data-mi-alan')) > -1); }); if (E.length) { var ilk = $('[data-mi-alan="' + E[0] + '"]', GV); ilk = ilk.matches('input,textarea') ? ilk : $('input', ilk); ilk.focus(); ilk.scrollIntoView({ block:'center' }); return; }
        r = A.gonder(M, ID, { ic:ic, not:$('#miMNot', GV).value, kim:ben() }); if (!r.ok) return uyar(r.mesaj); ciz(); window.scrollTo(0, 0); return bildir(k.veren.ad + ' onayına gönderildi');
      }
      if (a === 'yayinla') return window.kbOnay({ baslik:'İçerik yayınlansın mı?', metin:'İçerik sitede iş birliği etiketiyle görünür.', evet:'Yayınla', ikon:'fa-earth-europe', evetIs:function(){ var r = A.yayinla(M, ID, ben()); if (!r.ok) return uyar(r.mesaj); ciz(); window.scrollTo(0, 0); bildir('İçerik yayınlandı'); } });
    });
    window.addEventListener('beforeunload', function(e){ if (kirli) { e.preventDefault(); e.returnValue = ''; } });
    document.addEventListener('visibilitychange', function(){ var k = A.bul(M, ID); if (k) parcalar(k); });
  })();

  A.dinle(function(m){ if (m !== M) return; sayac(); if (LS) listele(); var k = DT && A.bul(M, ID); if (k && cizilen && cizilen !== k.durum + '|' + surumNo(k)) ciz(); });
  if (DT) sayac();
})();
