/* Fit Admin · sihirbaz adımı formu (salon-bul-adim, antrenor-bul-adim, programini-bul-adim, olusturucu-adim)
   Kayıtlar: sihirbaz-veri.js. Bu dosya ortak betiklerden önce yüklenir; satırları kurar, ortak bileşenler sonra bağlanır.
   1) [data-sihirbaz="salon|antrenor"]: önce eşleştiği bilgi seçilir; yanıt şekli ve seçenekler ona uyar.
      Her bilginin seçenekleri kendi bölümünde durur: bilgi değişince silinmez, gizlenir; geri dönünce aynen gelir.
   2) [data-sihirbaz="program|olusturucu"]: adres çubuğundaki adımın soruları ve seçenekleri dolar.
   3) Adım kartının sitedeki görünümü sağda canlı çizilir.
   4) Her seçeneğin kaç kayıt bulduğu yazılır; sayı S.kayitlar listesinden sitedeki süzme kuralıyla hesaplanır. */
(function(){
  'use strict';
  var D = document, W = D.querySelector('[data-sihirbaz]'), V = window.SIHIRBAZ; if (!W || !V) return;
  var F = W.closest('[data-form]'), TUR = W.getAttribute('data-sihirbaz'), S = V[TUR], q = new URLSearchParams(location.search), YENI = q.get('yeni') === '1', SAY = 0;
  var NO = Math.min(S.adimlar.length, Math.max(1, parseInt(q.get('id'), 10) || 1)), A = YENI ? null : S.adimlar[NO - 1];
  function $(s, k){ return (k || D).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function alan(a, k){ return $('[data-alan-id="' + a + '"]', k || F); }
  function kartlar(l, cok, cip){ /* sitedeki seçenek kartları */
    return '<div class="szo-liste' + (cip ? ' is-cip' : l.length > 4 ? ' is-iki' : '') + '">' + l.map(function(o){ return o.b ? '<div class="szo-kart"><span class="szo-ik">' + ik(esc(o.ikon || 'circle')) + '</span><span class="szo-yazi"><b>' + esc(o.b) + '</b>' + (o.t ? '<small>' + esc(o.t) + '</small>' : '') + '</span><span class="szo-sec' + (cok ? ' is-cok' : '') + '"></span></div>' : ''; }).join('') + '</div>';
  }
  function onizlemeYeri(){ var k = $('[data-sz-onizle-kart]'), c = $('[data-ceviri-kart]'); if (k && c) c.parentNode.insertBefore(k, c); }
  function ikonAd(k){ var x = V.ikonlar.filter(function(y){ return y[0] === k; })[0]; return x ? x[1] : ''; }
  function bin(v){ return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ---------- açılır liste ---------- */
  function secim(o){
    var id = 'sz' + (++SAY), ic = '', ad = '';
    o.gruplar.forEach(function(g){ if (g.ad && o.gruplar.length > 1) ic += '<div class="ks-grup">' + esc(g.ad) + '</div>'; g.ogeler.forEach(function(x){ var on = x[0] === o.deger && x[0] !== ''; if (on) ad = x[1]; ic += '<button type="button" data-deger="' + esc(x[0]) + '" data-ad="' + esc(x[1]) + '"' + (o.ikon ? ' title="' + esc(x[1]) + '"' : '') + (on ? ' class="is-sec"' : '') + '>' + (o.ikon ? ik(x[0]) : '') + esc(x[1]) + '</button>'; }); });
    return '<div class="kb-secim' + (o.ikon ? ' kb-ikon-sec' : '') + (ad ? ' is-dolu' : '') + '" data-deger="' + esc(ad ? o.deger : '') + '" data-bos="' + esc(o.bos) + '" data-alan-id="' + o.alan + '"' + (o.ek || '') + '><button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(o.etiket) + '">' + (o.ikon ? '<i class="fa-solid fa-' + (ad ? esc(o.deger) : 'icons') + ' ks-ikon" aria-hidden="true"></i>' : '') + '<span class="ks-deger">' + esc(ad || o.bos) + '</span>' + ik('chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-liste" role="listbox">' + ic + '</div></div></div>';
  }
  function ikonSec(d, a){ return secim({ ikon: 1, deger: d || '', bos: 'İkon seçin', alan: a, etiket: 'İkon', gruplar: [{ ogeler: V.ikonlar }] }); }
  function sec(sc, d){ /* değeri elle koyar (olay atmadan) */
    var o = d && $$('.kb-secim-liste button[data-deger]', sc).filter(function(b){ return b.getAttribute('data-deger') === d; })[0], i = $('.ks-ikon', sc);
    sc.dataset.deger = o ? d : ''; sc.classList.toggle('is-dolu', !!o); $$('.is-sec', sc).forEach(function(b){ b.classList.remove('is-sec'); }); if (o) o.classList.add('is-sec');
    $('.ks-deger', sc).textContent = o ? o.getAttribute('data-ad') : sc.getAttribute('data-bos'); if (i) i.className = 'fa-solid fa-' + (o ? d : 'icons') + ' ks-ikon';
  }

  /* ---------- 4) seçenek kaç kayıt buluyor ---------- */
  var KY = S.kayitlar || [];
  function has(l, v){ return l.indexOf(v) > -1; }
  function acikEk(v){ return v === 'yok' ? [] : v === 'salon' ? ['dambil', 'kettlebell', 'bant', 'barfiksbari', 'salon'] : [v]; }
  var SAYAC = {
    salon: { brans: function(x, o){ return has(x.brans, o.deger); }, olanaklar: function(x, o){ return has(x.oz, o.deger); }, 'fiyat-araligi': function(x, o){ return x.az < (o.cok == null ? Infinity : o.cok) && x.cok > (o.az == null ? -1 : o.az); } },
    antrenor: { 'uzmanlik-alani': function(x, o){ return o.deger === 'hepsi' || has(x.uz, o.deger); }, 'calisma-sekli': function(x, o){ return o.deger === 'hepsi' || has(x.se, o.deger); }, cinsiyet: function(x, o){ return o.deger === 'hepsi' || x.ci === o.deger; } },
    program: { amac: function(x, o){ return has(x.amac, o.deger); }, seviye: function(x, o){ return x.sv === ({ yeni: 1, ara: 1, orta: 2, ileri: 3 })[o.deger]; }, mekan: function(x, o){ return has(x.mekan, o.deger); }, ekipman: function(x, o){ return o.deger === 'yok' ? !x.gerek.length : has(x.gerek, o.deger); }, sure: function(x, o){ return Math.abs(x.seans - o.deger) <= 5; } },
    olusturucu: { ekipman: function(x, o){ return !x.gerek.length || x.gerek.some(function(g){ return has(acikEk(o.deger), g); }); }, odak: function(x, o){ return has(x.grup, o.deger); } }
  }[TUR] || {};
  /* listede hiç geçmeyen bilgi (ör. duş, otopark) sayılamaz: null */
  function say(k, o){ var f = SAYAC[k]; if (!f || (k !== 'fiyat-araligi' && !o.deger)) return null; if (TUR === 'salon' && k === 'olanaklar' && !KY.some(function(x){ return has(x.oz, o.deger); })) return null; return KY.filter(function(x){ return f(x, o); }); }
  function sayYaz(h, k, o){
    var l = say(k, o), ad = l && l.map(function(x){ return x.ad; }).filter(Boolean); h.classList.toggle('is-bos', !l || !l.length);
    h.textContent = l ? l.length + ' ' + S.birim : '—'; h.title = !l ? 'Bu bilgi listede tutulmuyor, sayılamaz' : ad.length ? ad.join(', ') : l.length ? '' : 'Bu seçenekle sonuç çıkmaz';
  }

  /* ---------- 2) Programını Bul ve Oluşturucu: adımın soruları ---------- */
  function adAyir(B){ var n = ++SAY; $$('input[type=radio]', B).forEach(function(r){ r.setAttribute('name', r.name + '-' + n); }); }
  function kimlik(B){ var n = ++SAY; $$('[id],[for],[data-acilir]', B).forEach(function(e){ ['id', 'for', 'data-acilir'].forEach(function(a){ var v = e.getAttribute(a); if (v) e.setAttribute(a, v + '-a' + n); }); }); }
  if (TUR === 'program' || TUR === 'olusturucu') {
    var K = $('#blSoru'), L = $('.kbl-liste', K), ON2 = $('[data-sz-onizle]');
    /* sorunun sayılabilir seçenekleri varsa satırlara "Bulduğu" sütunu gelir */
    var SUT = '66px minmax(0,1fr) minmax(0,1.5fr)';
    function sutun(B){
      var ic = $('[data-bloklar]', B), k = alan('anahtar', B), v = !!SAYAC[k && k.value]; if (!ic) return; ic.setAttribute('data-sz-soru', k ? k.value : '');
      function ayar(R){ var u = $('.kb-sat-ust', R); R.classList.add('sz-satir'); u.style.setProperty('--sat', SUT + (v ? ' 84px' : '')); alan('secenek-ikon', R).parentNode.classList.add('sz-ikon'); if (v && !$('.sz-say', u)) u.insertBefore(D.createRange().createContextualFragment('<span class="sz-say" data-sz-say></span>'), $('.kbl-eylem', u)); }
      var e = $('.kb-sat-etk', ic), T = $(':scope > template', ic); e.style.setProperty('--sat', SUT + (v ? ' 84px' : '')); if (v && !$('[data-sz-bas]', e)) e.lastElementChild.insertAdjacentHTML('beforebegin', '<span data-sz-bas>Bulduğu</span>');
      ayar(T.content.firstElementChild); $$('.kbl-liste > .kb-blok', ic).forEach(ayar);
    }
    function sayilar(){ $$('[data-sz-soru]', L).forEach(function(ic){ $$('.kbl-liste > .kb-blok', ic).forEach(function(R){ var h = $('[data-sz-say]', R); if (h) sayYaz(h, ic.getAttribute('data-sz-soru'), { deger: alan('etiket', R).getAttribute('data-deger-anahtar') || '' }); }); }); }
    function oku(a, k){ var e = alan(a, k); return e ? (e.value || (e._cv && e._cv.tr) || '').trim() : ''; }
    function ciz2(){
      sayilar(); if (!ON2) return; var ac = oku('adim-aciklamasi');
      ON2.innerHTML = '<div class="szo-adim"><span class="szo-no">' + (YENI ? S.adimlar.length + 1 : NO) + '</span><span><b>' + esc(oku('adim-basligi') || 'Adım başlığı') + '</b>' + (ac ? '<small>' + esc(ac) + '</small>' : '') + '</span></div>'
        + $$(':scope > .kb-blok', L).map(function(B){
          var cok = ($('input:checked', alan('secim-kipi', B)) || {}).value === 'cok', cip = ($('input:checked', alan('gorunum', B)) || {}).value === 'cip', h = oku('yardim-metni', B);
          return '<h3 class="szo-soru"><span>' + esc(oku('soru-metni', B) || 'Soru') + '</span></h3>' + (h ? '<p class="szo-ac">' + esc(h) + '</p>' : '') + kartlar($$('[data-bloklar] .kbl-liste > .kb-blok', B).map(function(R){ return { ikon: alan('secenek-ikon', R).getAttribute('data-deger'), b: oku('etiket', R), t: cip ? '' : oku('secenek-aciklama', R) }; }), cok, cip);
        }).join('');
    }
    if (A) {
      alan('adim-basligi').value = A.ad; alan('adim-aciklamasi').value = A.aciklama; $('.ph-sub').textContent = NO + ' · ' + A.ad; L.innerHTML = '';
      A.s.forEach(function(s){
        var B = $(':scope > template[data-blok-sablon]', K).content.firstElementChild.cloneNode(true), ic = $('[data-bloklar]', B), T = $(':scope > template', ic).content.firstElementChild, l = $('.kbl-liste', ic);
        kimlik(B); adAyir(B); B.classList.add('is-kapali');
        function yaz(a, v){ var e = alan(a, B); if (!e) return; e.value = v; e.setAttribute('value', v); }
        function isaret(a, v){ $$('input', alan(a, B)).forEach(function(r){ r.checked = r.value === v; r.toggleAttribute('checked', r.checked); }); }
        yaz('anahtar', s.k); yaz('soru-metni', s.q); yaz('yardim-metni', s.h); isaret('secim-kipi', s.cok ? 'cok' : 'tek'); isaret('gorunum', s.gorunum);
        if (s.eksen != null) { yaz('puan-ekseni', s.eksen); yaz('varsayilan-deger', s.vars); }
        if (s.kol != null) { sec(alan('kolon-sayisi', B), s.kol); sec(alan('dar-ekran', B), s.kolM || 'otomatik'); var t = alan('tek-kip', B); t.setAttribute('data-deger', s.tek.join('|')); t.setAttribute('data-havuz', JSON.stringify(s.o.map(function(o){ return o.baslik; }))); }
        var z = $('input[aria-label="Yanıt zorunlu"]', B); z.checked = s.zorunlu; z.toggleAttribute('checked', s.zorunlu);
        s.o.forEach(function(o){ var R = T.cloneNode(true); kimlik(R); sec(alan('secenek-ikon', R), o.ikon); var e = alan('etiket', R), c = alan('secenek-aciklama', R); e.value = o.baslik; e.setAttribute('value', o.baslik); e.setAttribute('data-deger-anahtar', o.deger); c.value = o.alt; c.setAttribute('value', o.alt); l.appendChild(R); });
        L.appendChild(B);
      });
    }
    $$(':scope > .kb-blok', L).forEach(sutun);
    /* sonradan eklenen sorunun yanıt düğmeleri öteki sorununkine karışmaz */
    K.addEventListener('kb-blok', function(e){ if (e.target !== K) return; var b = $$(':scope > .kb-blok', L).pop(), r = b && $('input[type=radio]', b); if (r && !/-\d+$/.test(r.name)) { var s = $$('input:checked', b); adAyir(b); s.forEach(function(x){ x.checked = true; }); } });
    ['input', 'change', 'kb-secim', 'kb-blok'].forEach(function(t){ F.addEventListener(t, function(){ setTimeout(ciz2, 0); }); });
    D.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('[data-dil]')) setTimeout(ciz2, 60); });
    D.addEventListener('DOMContentLoaded', function(){ setTimeout(function(){ onizlemeYeri(); ciz2(); }, 0); }); ciz2();
    return;
  }

  /* ---------- 1) Salon Bul ve Antrenör Bul ---------- */
  var E = alan(W.getAttribute('data-eslesme-alani')), YN = alan('soru-turu'), ACK = $('[data-sz-aciklama]'), ATLA = alan('atlanabilir'), PNL = $('[data-sz-paneller]'), KUR = {}, SON = {}, AKTIF = '', hazir = false;
  function bilgi(k){ return S.eslesme.filter(function(x){ return x.k === k; })[0]; }
  function ogeler(m){ var l = []; (m.liste || []).forEach(function(g){ l = l.concat(g.ogeler); }); return l; }
  function oge(m, k){ return ogeler(m).filter(function(x){ return x[0] === k; })[0]; }
  var TUT = '<button type="button" class="kb-tutamac" aria-label="Sırayı değiştir: sürükleyin ya da ↑/↓" title="Sürükleyerek sırala">' + ik('grip-vertical') + '</button>';
  var SAT = { liste: '66px minmax(0,1fr) minmax(0,1.2fr) 84px', deger: '66px minmax(0,1.15fr) minmax(0,1fr) minmax(0,1.15fr) 84px', aralik: '66px minmax(0,1fr) minmax(0,1.6fr) 84px', yol: '66px minmax(0,1fr) minmax(0,1.2fr)' };
  var BAS = { liste: ['İkon', '', 'Alt bilgi', 'Bulduğu'], deger: ['İkon', 'Eşleşen değer', 'Başlık', 'Alt bilgi', 'Bulduğu'], aralik: ['İkon', 'Başlık', 'Alt bilgi', 'Bulduğu'], yol: ['İkon', 'Başlık', 'Alt bilgi'] };
  function girdi(a, et, v, n, ek){ return '<input class="finput" type="text" maxlength="' + n + '" value="' + esc(v) + '" placeholder="' + esc(et) + '" aria-label="' + esc(et) + '" data-alan-id="' + a + '" data-dil-bagli' + (ek || '') + '>'; }
  function hucre(et, ic, c){ return '<div class="frow sz-h' + (c ? ' ' + c : '') + '" data-sz-et="' + esc(et) + '">' + ic + '</div>'; }
  function satir(m, o){
    var t = m.tur, b = '', oz = ' data-ozet-baslik data-zorunlu data-zorunlu-metin="', G = (m.liste || []), sb = m.tur === 'liste';
    b += hucre('İkon', ikonSec(o.ikon, 'secenek-ikon'), 'sz-ikon');
    if (sb || t === 'deger') b += hucre(sb ? m.ogeAd : 'Eşleşen değer', secim({ gruplar: G, deger: o.deger || '', bos: 'Seçin', alan: 'eslesen-deger', etiket: sb ? m.ogeAd : 'Eşleşen değer', ek: (sb ? ' data-ozet-baslik' : '') + ' data-zorunlu data-zorunlu-metin="' + esc(m.ogeAd) + ' seçin."' }));
    if (!sb) b += hucre('Başlık', girdi('secenek-baslik', 'Başlık', o.baslik, 40, t === 'deger' ? ' data-ozet-baslik' : oz + 'Başlık zorunlu."'));
    b += hucre('Alt bilgi', girdi('secenek-alt-bilgi', TUR === 'salon' && sb ? 'Boşsa salon sayısı yazılır' : 'Alt bilgi', o.alt, 60));
    if (t !== 'yol') b += '<span class="sz-say" data-sz-say></span>';
    if (t === 'aralik') b += hucre('En az – en çok', '<div class="sz-aralik"><div class="kb-birimli"><input class="finput" type="text" data-para inputmode="decimal" data-sz-uc="az" data-alan-id="fiyat-en-az" placeholder="En az" aria-label="En az fiyat" value="' + esc(o.az ? bin(o.az) : '') + '"><span>₺</span></div><span aria-hidden="true">–</span><div class="kb-birimli"><input class="finput" type="text" data-para inputmode="decimal" data-sz-uc="cok" data-alan-id="fiyat-en-cok" placeholder="En çok" aria-label="En çok fiyat" value="' + esc(o.cok ? bin(o.cok) : '') + '"><span>₺</span></div></div>', 'sz-fiyat');
    b += '<div class="kbl-eylem">' + (t === 'yol' ? '<label class="toggle" title="Sitede göster"><input type="checkbox" checked data-sz-goster data-alan-id="yol-acik" aria-label="Sitede göster: ' + esc(o.baslik) + '"><span class="toggle-track"></span><span class="toggle-thumb"></span></label>' : '<button type="button" class="ia-btn danger" data-blok-sil aria-label="Sil: ' + esc(m.ogeAd) + '" title="Sil">' + ik('trash') + '</button>') + '</div>';
    return '<div class="kb-blok kb-sat is-kapali sz-satir" data-sira' + (t === 'yol' ? ' data-sz-yol="' + esc(o.deger) + '"' : '') + '><div class="kb-sat-ust is-serbest" style="--sat:' + SAT[t] + '">' + TUT + b + '</div><p class="sz-hata" role="alert" hidden></p></div>';
  }
  function panel(m){ return $('[data-sz-panel="' + m.k + '"]', PNL); }
  function ilkSecenekler(m){ return (A && A.e === m.k && A.secenek) || m.varsayilan || ((m.liste[0] || {}).ogeler || []).map(function(x){ return { ikon: x[2], deger: x[0], baslik: m.tur === 'liste' ? '' : x[1], alt: '' }; }); }
  PNL.innerHTML = S.eslesme.map(function(m){
    var bas = BAS[m.tur].map(function(x){ return '<span>' + esc(x || m.ogeAd) + '</span>'; }).join(''), yol = m.tur === 'yol', bag = (m.liste || []).filter(function(g){ return g.url; }).map(function(g){ return '<a class="kb-bag" data-hedef="hareket.taksonomi" href="' + esc(g.url) + '">' + esc(g.baglanti) + '</a>'; }).join(' · '), id = 'szL' + m.k.replace(/-/g, ''), n = ogeler(m).length;
    var not = yol ? 'Üyenin yer seçme yolları. Kapatılan yol sitede görünmez.' : m.tur === 'liste' ? 'Ad listeden gelir; ikon ve alt bilgi burada yazılır. ' : m.tur === 'aralik' ? 'En az ya da en çok boşsa o yönde sınır yoktur. İkisi de boşsa bütün fiyatlar gelir.' : 'Başlık boşsa eşleşen değerin adı görünür. ';
    return '<div class="form-sec" data-sz-panel="' + m.k + '" hidden><div class="form-sec-tt">' + ik(yol ? 'location-dot' : 'list') + (yol ? 'Konum yolları' : 'Seçenekler') + (yol ? '' : '<button type="button" class="btn btn-ghost btn-sm kb-sag" data-blok-ekle="#' + id + '">' + ik('plus') + esc(m.ogeAd) + ' Ekle</button>') + '</div><p class="fhint sz-not">' + esc(not) + bag + '</p>'
      + '<div id="' + id + '" data-bloklar data-blok-ad="' + esc(m.ogeAd || 'Yol') + '"' + (yol ? '' : ' data-en-az="2"') + (n ? ' data-en-cok="' + n + '"' : '') + ' data-alan-id="secenekler-' + m.k + '"><div class="kb-sat-etk is-serbest sz-etk" style="--sat:' + SAT[m.tur] + '" aria-hidden="true"><span></span>' + bas + '<span></span></div><div class="kbl-liste" data-siralanir></div><p class="kbl-bos" hidden>Henüz seçenek yok.</p><template data-blok-sablon>' + satir(m, {}) + '</template></div></div>';
  }).join('');

  function satirlar(m){ return $$('.kbl-liste > .kb-blok', panel(m)); }
  function doldur(m){
    if (KUR[m.k]) return; KUR[m.k] = 1; var L = $('.kbl-liste', panel(m)); L.innerHTML = ilkSecenekler(m).map(function(o){ return satir(m, o); }).join('');
    if (hazir) { if (window.kbSecimKur) window.kbSecimKur(L); if (window.kbKur) window.kbKur(L); var b = L.firstElementChild; if (b) b.dispatchEvent(new CustomEvent('kb-blok', { bubbles: true })); }
  }
  /* aynı değer iki satırda seçilemez */
  function kilitle(m){
    if (!m.liste) return; var R = satirlar(m).map(function(r){ return alan('eslesen-deger', r); }), dolu = R.map(function(x){ return x.dataset.deger; });
    R.forEach(function(x, i){ $$('.kb-secim-liste button[data-deger]', x).forEach(function(b){ var k = b.getAttribute('data-deger'), var_ = dolu.some(function(d, j){ return j !== i && d === k; }); b.disabled = var_; b.title = var_ ? 'Başka satırda seçili' : ''; }); });
    if (m.tur === 'deger') satirlar(m).forEach(function(r){ var x = oge(m, alan('eslesen-deger', r).dataset.deger); alan('secenek-baslik', r).placeholder = x ? x[1] : 'Başlık'; });
  }

  /* ---------- fiyat aralıkları ---------- */
  function sayi(i){ var v = i.getAttribute('data-sayi'); if (v == null || !i.value) v = i.value.replace(/\./g, '').replace(',', '.'); return v === '' ? null : parseFloat(v); }
  function araliklar(m){ return satirlar(m).map(function(r){ return { r: r, ad: alan('secenek-baslik', r).value.trim() || 'Adsız aralık', a: sayi($('[data-sz-uc="az"]', r)), c: sayi($('[data-sz-uc="cok"]', r)) }; }); }
  function fiyatDenetle(m){
    var X = araliklar(m), hata = 0;
    X.forEach(function(x, i){
      var h = ''; x.acik = x.a == null && x.c == null;
      if (x.a != null && x.c != null && x.a >= x.c) h = 'En az fiyat, en çok fiyattan küçük olmalı.';
      else if (x.acik) { if (X.some(function(y, j){ return j < i && y.acik; })) h = 'Sınırsız aralık zaten var. En az ya da en çok fiyat yazın.'; }
      else X.forEach(function(y, j){ if (h || j === i || (y.a == null && y.c == null) || (y.a != null && y.c != null && y.a >= y.c)) return; if ((x.a == null ? -1 : x.a) < (y.c == null ? Infinity : y.c) && (y.a == null ? -1 : y.a) < (x.c == null ? Infinity : x.c)) h = '“' + y.ad + '” aralığıyla çakışıyor.'; });
      var p = $('.sz-hata', x.r); p.hidden = !h; p.textContent = h; x.r.classList.toggle('is-hatali', !!h); if (h) hata++;
    });
    return hata;
  }

  /* ---------- eşleştiği bilgi → yanıt şekli, seçenekler ---------- */
  var YAD = { 'tek-secim': 'Tek seçim', 'coklu-secim': 'Çok seçim', 'konum-sehir': 'Konum ya da şehir' };
  function yanit(){ return ($('input:checked', YN) || {}).value; }
  function uygula(k, haber){
    var m = bilgi(k), once = AKTIF, onceYanit = yanit(); if (once && onceYanit) SON[once] = onceYanit; AKTIF = k;
    S.eslesme.forEach(function(x){ panel(x).hidden = x !== m; });
    $$('input', YN).forEach(function(r){ var uygun = !!m && m.yanit.indexOf(r.value) >= 0, l = r.closest('.kb-secenek'); r.disabled = !uygun; l.classList.toggle('is-kapali', !uygun); l.title = uygun || !m ? '' : m.ad + ' bilgisiyle kullanılamaz'; r.checked = !!m && r.value === (SON[k] || (A && A.e === k && A.yanit) || m.yanit[0]); });
    ACK.textContent = m ? m.aciklama : 'Önce eşleştiği bilgiyi seçin; yanıt şekli ve seçenekler ona göre gelir.';
    if (!m) return; doldur(m); kilitle(m); if (m.tur === 'aralik') fiyatDenetle(m); ciz();
    if (haber && once && once !== k) bildir((onceYanit !== yanit() ? 'Yanıt şekli “' + YAD[yanit()] + '” oldu. ' : '') + bilgi(once).ad + ' seçenekleri silinmedi, gizlendi.', function(){ sec(E, once); uygula(once); });
  }
  E.addEventListener('kb-secim', function(e){ e.stopPropagation(); uygula(e.detail.deger, true); E.closest('.frow').classList.remove('has-error'); F.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); });

  /* ---------- olaylar ---------- */
  PNL.addEventListener('kb-secim', function(e){
    var m = bilgi(AKTIF), r = e.target.closest('.sz-satir'); if (!m || !r) return;
    if (e.target.getAttribute('data-alan-id') === 'eslesen-deger') { var x = oge(m, e.detail.deger), i = alan('secenek-ikon', r); if (x && (!i.dataset.deger || !i._elle)) sec(i, x[2]); kilitle(m); r.querySelectorAll('.has-error').forEach(function(y){ y.classList.remove('has-error'); }); }
    else e.target._elle = true;
    ciz();
  });
  PNL.addEventListener('kb-blok', function(){ setTimeout(function(){ var m = bilgi(AKTIF); if (!m) return; kilitle(m); if (m.tur === 'aralik') fiyatDenetle(m); ciz(); }, 0); });
  PNL.addEventListener('focusout', function(e){ if (e.target.hasAttribute && e.target.hasAttribute('data-sz-uc')) setTimeout(function(){ fiyatDenetle(bilgi(AKTIF)); }, 0); });
  PNL.addEventListener('change', function(e){ if (!e.target.matches('[data-sz-goster]')) return; var m = bilgi(AKTIF); if (!satirlar(m).some(function(r){ return $('[data-sz-goster]', r).checked; })) { e.target.checked = true; bildir('En az bir konum yolu açık kalmalı', null, 'uyari'); } e.target.closest('.sz-satir').classList.toggle('is-pasif', !e.target.checked); ciz(); });
  F.addEventListener('input', function(){ ciz(); }); F.addEventListener('change', function(){ ciz(); }); F.addEventListener('kb-secim', function(){ ciz(); });
  D.addEventListener('click', function(e){
    if (e.target.closest && e.target.closest('[data-dil]')) setTimeout(ciz, 60);
    var b = e.target.closest && e.target.closest('[data-kaydet]'), m = bilgi(AKTIF); if (!b || !m || m.tur !== 'aralik' || !fiyatDenetle(m)) return;
    e.preventDefault(); e.stopImmediatePropagation(); bildir('Fiyat aralıklarını düzeltin', null, 'uyari'); var h = $('.sz-satir.is-hatali', panel(m)); h.scrollIntoView({ block: 'center', behavior: 'smooth' }); $('[data-sz-uc]', h).focus({ preventScroll: true });
  }, true);

  /* ---------- 3) sitedeki görünüm ---------- */
  var ON = $('[data-sz-onizle]'), UY = $('[data-sz-uyari]');
  function metin(a, k){ var e = alan(a, k); if (!e) return ''; return (e.value || (e._cv && e._cv.tr) || '').trim(); }
  function sayilar1(m){ if (m && m.tur !== 'yol') satirlar(m).forEach(function(r){ var sc = alan('eslesen-deger', r); sayYaz($('[data-sz-say]', r), m.k, sc ? { deger: sc.dataset.deger } : { az: sayi($('[data-sz-uc="az"]', r)), cok: sayi($('[data-sz-uc="cok"]', r)) }); }); }
  function ciz(){
    sayilar1(bilgi(AKTIF)); if (UY) UY.hidden = ATLA.checked; if (!ON) return; var m = bilgi(AKTIF), n = metin('bilgi-notu'), ac = metin('soru-aciklamasi'), cok = yanit() === 'coklu-secim', h = '';
    h += '<div class="szo-adim"><span class="szo-no">' + (YENI ? S.adimlar.length + 1 : NO) + '</span><span><b>' + esc(metin('adim-basligi') || 'Adım başlığı') + '</b>' + (metin('kisa-aciklama') ? '<small>' + esc(metin('kisa-aciklama')) + '</small>' : '') + '</span></div>';
    h += '<h3 class="szo-soru">' + ik(alan('adim-ikonu').dataset.deger || 'circle-question') + '<span>' + esc(metin('soru') || 'Soru') + '</span></h3>' + (ac ? '<p class="szo-ac">' + esc(ac) + '</p>' : '');
    if (m) h += kartlar(satirlar(m).map(function(r){
      var g = $('[data-sz-goster]', r); if (g && !g.checked) return {}; var sc = alan('eslesen-deger', r), x = sc && oge(m, sc.dataset.deger), l = sc && m.tur === 'liste' && x && say(m.k, { deger: x[0] });
      return { ikon: alan('secenek-ikon', r).dataset.deger, b: (m.tur !== 'liste' && metin('secenek-baslik', r)) || (x && x[1]) || '', t: metin('secenek-alt-bilgi', r) || (TUR === 'salon' && l ? (l.length ? l.length + ' salon' : 'Henüz salon yok') : '') };
    }), cok);
    if (n) h += '<p class="szo-not">' + ik('circle-info') + '<span>' + esc(n) + '</span></p>';
    ON.innerHTML = h; var il = $('[data-sz-il]'); if (il) il.hidden = !(m && m.tur === 'yol' && satirlar(m).some(function(r){ return r.getAttribute('data-sz-yol') === 'bolge' && $('[data-sz-goster]', r).checked; }));
  }
  /* il ve ilçe denemesi kaydı değiştirmez */
  var IL = $('[data-sz-il]'); if (IL) ['input', 'change', 'kb-secim', 'kb-degisti'].forEach(function(t){ IL.addEventListener(t, function(e){ e.stopPropagation(); }); });

  /* ---------- ilk hal ---------- */
  alan('adim-ikonu').outerHTML = ikonSec(A ? A.ikon : '', 'adim-ikonu');
  if (A) {
    [['adim-basligi', A.ad], ['kisa-aciklama', A.alt], ['soru', A.soru], ['soru-aciklamasi', A.aciklama], ['bilgi-notu', A.nota], ['uyari-metni', A.uyari]].forEach(function(x){ var e = alan(x[0]); e.value = x[1]; if (e.matches('input')) e.setAttribute('value', x[1]); });
    $('.ph-sub').textContent = NO + ' · ' + A.ad; ATLA.checked = A.atla; ATLA.toggleAttribute('checked', A.atla); sec(E, A.e); uygula(A.e);
  } else uygula('');
  hazir = true; D.addEventListener('DOMContentLoaded', function(){ setTimeout(function(){ if (AKTIF) kilitle(bilgi(AKTIF)); onizlemeYeri(); ciz(); }, 0); });
})();
