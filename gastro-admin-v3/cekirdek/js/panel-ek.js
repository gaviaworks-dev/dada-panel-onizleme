/* Gastro yönetim V3 · panele özgü küçük davranışlar. Ortak bileşenlere dokunmaz; v3.js'ten sonra bağlanır.
   [data-kpi-cip="listeId|sekme"]  sayaç kartı listenin durum hapını açar (G46)
   [data-kpi-sekme="panelId"]      sayaç kartı sayfadaki sekmeye götürür
   [data-sirali-havuz]             sıralı bağlamada seçim, arama ve seçim penceresiyle (G9)
   [data-ikon-sec]                 ikon seçimi önizlemeli ızgaradan (G42)
 */
(function(){
  'use strict';
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function kucuk(s){ return String(s).toLocaleLowerCase('tr'); }
  function degisti(e){ e.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }

  /* ---- sayaç kartları ---- */
  function cipEs(){ $$('[data-kpi-cip]').forEach(function(b){ var p = b.getAttribute('data-kpi-cip').split('|'), c = document.querySelector(p[0] + ' .chip[data-sekme="' + p[1] + '"]'); b.setAttribute('aria-pressed', p[1] !== 'hepsi' && c && c.classList.contains('is-on') ? 'true' : 'false'); }); }
  document.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('[data-kpi-cip]');
    if (k) { var p = k.getAttribute('data-kpi-cip').split('|'), L = document.querySelector(p[0]); if (!L) return; var acik = k.getAttribute('aria-pressed') === 'true', c = L.querySelector('.chip[data-sekme="' + (acik ? 'hepsi' : p[1]) + '"]'); var pn = L.closest('.sa-form-panel'); if (pn && pn.hidden) { var s0 = document.querySelector('.sa-form-tab[data-panel="' + pn.id + '"]'); if (s0) s0.click(); } if (c) c.click(); L.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    var s = e.target.closest && e.target.closest('[data-kpi-sekme]');
    if (s) { var t = document.querySelector('.sa-form-tab[data-panel="' + s.getAttribute('data-kpi-sekme') + '"]'); if (t) { t.click(); t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
    if (k || (e.target.closest && e.target.closest('.chip[data-sekme]'))) setTimeout(cipEs, 0);
  });
  cipEs();

  /* ---- sıralı bağlama: açılır liste yerine seçim penceresi ---- */
  kur('[data-sirali-havuz]', function(K){
    var sec = K.querySelector('.kb-secim[data-sirali-kaynak], .kb-secim'), L = K.querySelector('[data-siralanir]'); if (!sec || !L || !window.kbSecPencere || K._ekPen) return; K._ekPen = 1;
    var ad = K.getAttribute('data-sirali-ad') || 'Kayıt', sinir = +K.getAttribute('data-sinir') || 0, b = document.createElement('button');
    sec.hidden = true; sec.style.display = 'none'; b.type = 'button'; b.className = 'kbg-ekle'; b.innerHTML = ik('fa-plus') + esc(ad) + ' Ekle'; b.style.alignSelf = 'flex-start'; K.appendChild(b);
    function dolu(){ var n = L.querySelectorAll(':scope > .km-satir').length; b.disabled = !!sinir && n >= sinir; b.title = b.disabled ? 'En çok ' + sinir : ''; }
    b.addEventListener('click', function(){
      var O = $$('button[data-deger]', sec).filter(function(o){ return o.getAttribute('data-deger'); }), M = {}; O.forEach(function(o){ M[(o.getAttribute('data-ad') || o.textContent.trim())] = o.getAttribute('data-deger'); });
      var once = $$(':scope > .km-satir', L).map(function(s){ return s.getAttribute('data-ad'); });
      window.kbSecPencere({ baslik: ad + ' seç', havuz: Object.keys(M).concat(once.filter(function(x){ return !M[x]; })), secili: once, tek: false, enCok: sinir }, function(yeni){
        $$(':scope > .km-satir', L).forEach(function(s){ if (yeni.indexOf(s.getAttribute('data-ad')) < 0) s.remove(); });
        yeni.forEach(function(a){ if (once.indexOf(a) < 0 && M[a]) sec.dispatchEvent(new CustomEvent('kb-secim', { detail: { deger: M[a] } })); });
        if (L._kbSiraBitti) L._kbSiraBitti(); dolu(); degisti(K); b.focus();
      });
    });
    new MutationObserver(dolu).observe(L, { childList: true }); dolu();
  });

  /* ikonların Türkçe adı; yazılan değer (API) değişmez */
  var IKON_AD = { 'utensils':'Çatal bıçak','cake-candles':'Pasta','mug-hot':'Fincan','bowl-food':'Kâse','fire-burner':'Ocak','pizza-slice':'Pizza','fish':'Balık','drumstick-bite':'But','carrot':'Havuç','lemon':'Limon','pepper-hot':'Biber','egg':'Yumurta','bread-slice':'Ekmek','cheese':'Peynir','cookie-bite':'Kurabiye','wine-glass':'Kadeh','seedling':'Filiz','lightbulb':'Ampul','blender':'Blender','kitchen-set':'Mutfak seti','crown':'Taç','user':'Kişi','shield-halved':'Kalkan','bullseye':'Hedef','eye':'Göz','hand-holding-heart':'Destek','star':'Yıldız','heart':'Kalp','circle-question':'Soru','circle-info':'Bilgi','receipt':'Fiş','envelope-open-text':'Mektup','comment-dots':'Yorum','lock':'Kilit','bell':'Zil','link':'Bağlantı','truck':'Kamyon','credit-card':'Kart','headset':'Destek hattı','book-open':'Kitap','paper-plane':'Gönder','champagne-glasses':'Kutlama','bell-concierge':'Servis zili','sun':'Güneş','snowflake':'Kar','moon':'Ay','person-running':'Koşan kişi','list-check':'Kontrol listesi','user-tie':'Uzman','shield-heart':'Sağlık kalkanı','bolt':'Şimşek','calendar-week':'Hafta','envelope':'Zarf','bebek':'Bebek','biberon':'Biberon','kase':'Kâse','kalkan':'Kalkan','kitap':'Kitap','kasik':'Kaşık','arac':'Araç','bicak-tahta':'Bıçak ve tahta','cetvel':'Cetvel','hamile':'Hamile','kalp':'Kalp','liste':'Liste','mama-sandalyesi':'Mama sandalyesi','parilti':'Parıltı','sepet':'Sepet','tabak-bolmeli':'Bölmeli tabak','takvim':'Takvim','uyari':'Uyarı','yazici':'Yazıcı','yurumeye-baslayan':'Yürümeye başlayan','medal':'Madalya','trophy':'Kupa','award':'Ödül' };
  /* Kids'in kendi ikon adları → önizleme karşılığı */
  var KIDS = { 'bebek':'fa-baby','biberon':'fa-bottle-droplet','kase':'fa-bowl-food','kalkan':'fa-shield-halved','kitap':'fa-book-open','kasik':'fa-spoon','arac':'fa-screwdriver-wrench','bicak-tahta':'fa-kitchen-set','cetvel':'fa-ruler','hamile':'fa-person-pregnant','kalp':'fa-heart','liste':'fa-list-check','mama-sandalyesi':'fa-chair','parilti':'fa-wand-magic-sparkles','sepet':'fa-basket-shopping','tabak-bolmeli':'fa-plate-wheat','takvim':'fa-calendar-days','uyari':'fa-triangle-exclamation','yazici':'fa-print','yurumeye-baslayan':'fa-children' };
  window.kbIkonSinif = function(v){ v = KIDS[v] || v || ''; return v && v.indexOf('fa-') < 0 ? 'fa-' + v : v; };

  /* ---- ikon seçici: seçenekler sayfadaki açılır listeden gelir ---- */
  kur('[data-ikon-sec]', function(K){
    var sec = K.querySelector('.kb-secim'); if (!sec || K._ek) return; K._ek = 1; sec.style.display = 'none';
    var O = $$('button[data-deger]', sec), on = document.createElement('span'), b = document.createElement('button'), AD = {};
    try { AD = JSON.parse(K.getAttribute('data-ikon-adlari') || '{}'); } catch (x) {}
    var yol = K.getAttribute('data-ikon-yol');
    function ikon(v){ if (yol && v) return '<img src="' + esc(yol + v) + '-k.webp" alt="" width="28" height="28" loading="lazy">'; v = KIDS[v] || v; return v ? '<i class="' + (/^fa-(solid|regular|brands) /.test(v) ? v : 'fa-solid ' + (v.indexOf('fa-') === 0 ? v : 'fa-' + v)) + '" aria-hidden="true"></i>' : ik('fa-ban'); }
    function adi(o){ var v = o.getAttribute('data-deger'); return AD[v] || (v ? IKON_AD[String(v).replace(/^fa-/, '')] : '') || o.getAttribute('data-ad') || o.textContent.trim(); }
    on.className = 'kis-on'; b.type = 'button'; b.className = 'btn btn-ghost btn-sm'; K.classList.add('kb-ikon-sec'); K.appendChild(on); K.appendChild(b);
    function ciz(){ var v = sec.getAttribute('data-deger') || ''; on.innerHTML = ikon(v); on.classList.toggle('is-bos', !v); b.innerHTML = ik(v ? 'fa-arrows-rotate' : 'fa-plus') + (v ? 'Değiştir' : 'İkon Seç'); }
    b.addEventListener('click', function(){
      var ov = document.createElement('div'); ov.className = 'ft-pencere-ov kb-sec-ov';
      ov.innerHTML = '<div class="ft-pencere kb-sec" role="dialog" aria-modal="true" aria-label="İkon seç"><div class="kb-kap-bas"><div><h2>İkon seç</h2></div><button type="button" class="kb-kapat" data-x aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="kb-sec-ara">' + ik('fa-magnifying-glass') + '<input type="search" placeholder="Ara" aria-label="İkon ara"></div><div class="kb-ikon-izgara" role="listbox"></div></div>';
      document.body.appendChild(ov); document.body.style.overflow = 'hidden'; var i = ov.querySelector('input'), G = ov.querySelector('.kb-ikon-izgara'), akt = sec.getAttribute('data-deger') || '';
      function doldur(){ var q = kucuk(i.value.trim()); G.innerHTML = O.filter(function(o){ return !q || kucuk(adi(o) + ' ' + o.getAttribute('data-deger')).indexOf(q) >= 0; }).map(function(o){ var v = o.getAttribute('data-deger'); return '<button type="button" role="option" data-v="' + esc(v) + '" aria-selected="' + (v === akt) + '">' + ikon(v) + '<span>' + esc(adi(o)) + '</span></button>'; }).join('') || '<p class="kb-sec-bos">Aramayla eşleşen ikon yok.</p>'; }
      function kapat(){ ov.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', tus, true); b.focus(); }
      function tus(e){ if (e.key === 'Escape') { e.stopPropagation(); kapat(); } }
      document.addEventListener('keydown', tus, true); i.addEventListener('input', doldur);
      ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('[data-x]')) return kapat(); var x = e.target.closest('[data-v]'); if (!x) return; var v = x.getAttribute('data-v'); sec.setAttribute('data-deger', v); sec.classList.toggle('is-dolu', !!v); var l = sec.querySelector('.ks-deger'), o = O.filter(function(y){ return y.getAttribute('data-deger') === v; })[0]; if (l && o) l.textContent = adi(o); O.forEach(function(y){ y.classList.toggle('is-sec', y === o && !!v); }); ciz(); kapat(); sec.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: v } })); degisti(K); });
      doldur(); i.focus();
    });
    ciz(); sec.addEventListener('kb-secim', ciz); new MutationObserver(ciz).observe(sec, { attributes: true, attributeFilter: ['data-deger'] });
  });

  /* ---- liste sırası: sürükleyince kaydedilir ---- */
  $$('[data-sirali-liste] tbody[data-siralanir]').forEach(function(b){ b.addEventListener('kb-sira', function(){ var L = b.closest('[data-liste]'); L.dispatchEvent(new CustomEvent('kb-liste-yenile')); if (window.kbBildir) window.kbBildir(b.closest('[data-form]') ? 'Sıra değişti; kaydedince geçerli olur' : 'Sıra kaydedildi'); }); });

  /* ---- bölüm içinde koşullu alan: [data-blok-goster="tip=kutu|tablo"] aynı bloktaki data-blok-alan'a bakar ---- */
  function blokDeger(B, a){ var e = B.querySelector('[data-blok-alan="' + a + '"]'); if (!e) return ''; if (e.matches('input[type=checkbox]')) return e.checked ? '1' : ''; return e.matches('input,textarea') ? e.value.trim() : e.getAttribute('data-deger') || ''; }
  function blokGoster(){ $$('[data-blok-goster]').forEach(function(x){ var B = x.closest('.kb-blok'); if (!B) return; var ok = x.getAttribute('data-blok-goster').split('&').every(function(p){ var m = /^\s*([^!=]+?)\s*(!?=)\s*(.*)$/.exec(p); if (!m) return true; var v = blokDeger(B, m[1]), es = m[3].split('|').some(function(y){ return y === '*' ? !!v : y === v; }); return m[2] === '=' ? es : !es; }); if (x.hidden === ok) x.hidden = !ok; }); }
  if (document.querySelector('[data-bloklar]')) { blokGoster(); ['change', 'click', 'kb-secim'].forEach(function(t){ document.addEventListener(t, function(){ setTimeout(blokGoster, 0); }, true); }); }

  /* ---- dile göre ayrı tutulan seçimler: yalnız açık dilinki görünür ---- */
  function dilGoster(d){ $$('[data-dil-goster]').forEach(function(x){ x.hidden = x.getAttribute('data-dil-goster') !== d; }); }
  if (document.querySelector('[data-dil-goster]')) { dilGoster('tr'); document.addEventListener('kb-dil-degisti', function(e){ dilGoster(e.detail.dil); }); }

})();
/* içerik onayı: elle işaretlenen iki madde tamamlanmadan onaylanmaz */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-io-onayla]'); if(!b) return;
  var k = b.closest('.kb-pencere, [role=dialog], [data-io-kap]'), L = k ? k.querySelectorAll('[data-io-kontrol] input') : [];
  if(Array.prototype.every.call(L, function(i){ return i.checked; })) return;
  e.preventDefault(); e.stopImmediatePropagation();
  window.kbBildir('Onaylamak için kontrol listesindeki iki maddeyi işaretleyin', null, 'uyari');
}, true);

/* içerik inceleme: düzeltme ve ret için not zorunlu */
window.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-io-notlu]'); if(!b) return;
  var t = document.querySelector('[data-io-not]'); if(!t || t.value.trim()) return;
  e.preventDefault(); e.stopImmediatePropagation(); t.focus();
  window.kbBildir('Önce içerik sahibine not yazın', null, 'uyari');
}, true);
/* moderasyon kararı: birlikte seçilemeyen işlemler, özet ve satıra yazılacak durum */
document.addEventListener('change', function(e){
  var r = e.target.closest && e.target.closest('[data-md-islem]'); if(!r) return;
  var K = r.closest('[data-md-karar]'), P = r.closest('.kb-pencere, [role=dialog]'), ters = { gizle:'sil', sil:'gizle', aski:'engel', engel:'aski' }[r.getAttribute('data-md-islem')], birakilan = '';
  if(e.target.checked && ters){ var d = K.querySelector('[data-md-islem="' + ters + '"] input'); if(d && d.checked){ d.checked = false; birakilan = d.getAttribute('aria-label'); } }
  var S = Array.prototype.slice.call(K.querySelectorAll('[data-md-islem] input:checked')).map(function(i){ return i.getAttribute('aria-label'); }), b = P && P.querySelector('[data-md-uygula]');
  K.querySelector('[data-md-ozet]').textContent = S.length ? 'Uygulanacak: ' + S.join(', ') + '.' + (birakilan ? ' “' + birakilan + '” birlikte seçilemediği için bırakıldı.' : '') : 'Seçili işlem yok: karar “İşlem yok” olarak kaydedilir.';
  if(b){ b.setAttribute('data-sonra-durum', S.length ? 'islem-uygulandi' : 'islem-gerekmedi'); b.setAttribute('data-sonra-durum-ad', S.length ? 'İşlem uygulandı' : 'İşlem yok'); b.setAttribute('data-sonra-durum-sinif', S.length ? 'ok' : 'off'); }
});

/* sistem bildirimleri: seçili bildirimleri kişiye ata */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-sb-ata]'); if(!b) return;
  var L = b.closest('[data-liste]'), ad = b.getAttribute('data-sb-ata'), n = 0, no = -1;
  L.querySelectorAll('thead th').forEach(function(h, i){ if(h.textContent.trim() === 'Atanan') no = i; });
  L.querySelectorAll('tr[data-satir]').forEach(function(r){
    var k = r.querySelector('.kb-onay-kutu'); if(!k || !k.checked || no < 0) return;
    r.children[no].innerHTML = '<span class="kb-kisa"></span>'; r.children[no].firstChild.textContent = ad;
    r.setAttribute('data-atanan', ad.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-')); n++;
  });
  var t = L.querySelector('[data-secim-temizle]'); if(t) t.click();
  window.kbBildir(n + ' bildirim ' + ad + ' adlı kişiye atandı', null, 'basari');
});

/* Gastro TV: "Tarife bağlı değil" süzgeci açıkken öbür sekmedeki videoları da söyle */
function kbTvNot(L){
  var n = L.querySelector && L.querySelector('[data-tv-not]'), s = n && L.querySelector('.kb-secim[data-suz="tarifbagi"]'); if(s) n.hidden = s.dataset.deger !== 'bagsiz';
}
document.addEventListener('kb-liste-suzuldu', function(e){ kbTvNot(e.target); }, true);
document.querySelectorAll('[data-liste]').forEach(kbTvNot); /* adresten süzülü açılış bu dosyadan önce bitmiş olabilir */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-tv-git]'); if(!b) return;
  var p = b.getAttribute('data-tv-git'), t = document.querySelector('.sa-form-tab[data-panel="' + p + '"]'), L = document.querySelector('#' + p + ' [data-liste]'); if(t) t.click(); if(L && L._kbGez) L._kbGez('tarifbagi', 'bagsiz');
});

/* sürükleme yalnız sıranın anlamlı olduğu görünümde: aramasız ve süzgeçsiz (temiz), tek mod seçiliyken (mod), açık türde (tur) */
function kbSiraKosul(L){
  var k = L.getAttribute && L.getAttribute('data-sira-kosul'); if(!k) return;
  var a = L.querySelector('[data-liste-ara]'), S = Array.prototype.filter.call(L.querySelectorAll('.kb-secim[data-suz]'), function(s){ return s.dataset.deger; }).map(function(s){ return s.dataset.suz; }), c = L.querySelector('.chip.is-on[data-sekme]'), cip = c ? c.dataset.sekme : 'hepsi';
  var ok = !(a && a.value.trim()) && S.join() === (k === 'mod' ? 'mod' : '') && (k === 'tur' || cip === 'hepsi'), n = L.querySelector('[data-sira-not]');
  if(k === 'tur' && cip === 'ansiklopedi-kategorileri') ok = false;
  L.classList.toggle('is-sirasiz', !ok);
  if(n) n.hidden = k === 'tur' ? cip !== 'ansiklopedi-kategorileri' : ok;
}
document.addEventListener('kb-liste-suzuldu', function(e){ kbSiraKosul(e.target); }, true);
document.querySelectorAll('[data-sira-kosul]').forEach(kbSiraKosul);

/* Rozetler · Aileler sekmesindeki "Yeni Aile" (rozet.html?yeni=1&aile=yeni): yeni aile, ilk rozetiyle açılır; Aile alanı "Yeni aile" seçili gelir */
(function(){
  if(!/[?&]yeni=1/.test(location.search) || !/[?&]aile=yeni/.test(location.search)) return;
  var o = document.querySelector('.kb-secim[data-alan-id="aile"] .kb-secim-liste [data-deger="yeni"]'); if(o) setTimeout(function(){ o.click(); }, 0);
})();

/* sihirbaz seçenekleri: satır düzenlenince ikon, alt bilgi ve eşleşen değer yenilenir; eşleştiği bilgi değişince eski değer temizlenir */
(function(){
  function oz(tr, a){ return tr.getAttribute('data-deger-' + a) || ''; }
  function satir(tr){
    var k = tr.querySelector('[data-ikon-hucre] i'), v = oz(tr, 'ikon');
    if (k && tr.hasAttribute('data-deger-ikon')) { k.className = !v ? 'fa-solid fa-minus' : v.indexOf('bayrak-') === 0 ? 'kb-bayrak kb-' + v : 'fa-solid ' + v; if (tr.hasAttribute('data-deger-renk')) k.style.color = oz(tr, 'renk'); }
    Array.prototype.forEach.call(tr.querySelectorAll('.rcp-by[data-hucre]'), function(b){ b.hidden = !oz(tr, b.getAttribute('data-hucre')); });
    Array.prototype.forEach.call(tr.querySelectorAll('[data-sayi-hucre]'), function(x){ x.textContent = oz(tr, x.getAttribute('data-sayi-hucre')).split('|').filter(Boolean).length + ' ' + x.getAttribute('data-sayi-ad'); });
    var h = tr.querySelector('[data-eslesme-ozet]'), e = oz(tr, 'eslesme');
    if (h) { var d = oz(tr, e).split('|').join(', '); if (e === 'zorluk') d = { cok_kolay: 'Çok kolay', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', ustalik: 'Ustalık' }[d] || d; if (e === 'sure') d = d ? 'En çok ' + d + ' dakika' : ''; h.textContent = e === 'hepsi' ? 'Süzmez' : d || '—'; h.title = h.textContent; }
  }
  document.addEventListener('kb-satir-duzenlendi', function(e){ if (e.detail && e.detail.satir) satir(e.detail.satir); });
  /* şablon içindeki ortak ikon listesi form açılmadan dolar; seçenekler kurulurken hazır olur */
  Array.prototype.forEach.call(document.querySelectorAll('template'), function(t){
    Array.prototype.forEach.call(t.content.querySelectorAll('.kb-secim-liste[data-liste-kaynak]'), function(l){ var k = document.getElementById(l.getAttribute('data-liste-kaynak')); if (k && !l.children.length) l.appendChild(document.importNode(k.content, true)); });
  });
  /* satır formunda açılan ikon seçicinin düğmesi kayıtlı ikonu gösterir */
  if (window.kbKurucu) window.kbKurucu('.kb-ikon-sec[data-alan]', function(s){
    if (s._ikonIzle) return; s._ikonIzle = 1; var i = s.querySelector('.ks-ikon'); if (!i) return;
    function ciz(){ var v = s.getAttribute('data-deger') || ''; i.className = (!v ? 'fa-solid fa-icons' : v.indexOf('bayrak-') === 0 ? 'kb-bayrak kb-' + v : 'fa-solid ' + v) + ' ks-ikon'; }
    ciz(); new MutationObserver(ciz).observe(s, { attributes: true, attributeFilter: ['data-deger'] });
  });
  if (window.kbKurucu) window.kbKurucu('.kb-secim[data-eslesme-sec]', function(s){ s._once = s.getAttribute('data-deger') || ''; });
  document.addEventListener('kb-secim', function(e){
    var s = e.target.closest && e.target.closest('.kb-secim[data-eslesme-sec]'); if (!s) return;
    var v = s.getAttribute('data-deger') || '', once = s._once || ''; s._once = v; if (!once || once === v) return;
    var k = s.closest('.form-grid'), silindi = false;
    Array.prototype.forEach.call(k.querySelectorAll('[data-eslesme-degeri]'), function(x){
      if (x.getAttribute('data-eslesme-degeri').split(' ').indexOf(v) >= 0) return;
      if (x.hasAttribute('data-bagla')) { var b; while ((b = x.querySelector('[data-kaldir]'))) { b.click(); silindi = true; } }
      else if (x.classList.contains('kb-secim')) { if (x.getAttribute('data-deger')) silindi = true; x.setAttribute('data-deger', ''); x.classList.remove('is-dolu'); var l = x.querySelector('.ks-deger'); if (l) l.textContent = x.getAttribute('data-bos') || 'Seçin'; }
      else if (x.value) { x.value = ''; silindi = true; }
    });
    var n = k.querySelector('[data-eslesme-not]'); if (n) n.hidden = !silindi;
    s.querySelector('.kb-secim-btn').focus();
  });
})();
