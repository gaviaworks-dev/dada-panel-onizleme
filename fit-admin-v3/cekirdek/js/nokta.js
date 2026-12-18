/* Kombin noktaları (59): nokta yalnız reklam/nokta.html'de düzenlenir; öteki ekranlar buradaki özeti gösterir.
   Veri: veri/reklam-noktalar.js → window.KB_NOKTALAR = { kreatifId: { ad, marka, alan, durum, gorsel, n: [{ e, marka, tip, ikon, x, y, mx, my, fiyat, d, acilis, tik }] } }
   - [data-nokta-ozet="kreatifId"]   salt okunur özet: görsel üstünde noktalar, sayı, toplam, "Noktaları Düzenle"
   - [data-alan-noktalar]            reklam alanı: o alandaki noktalı kreatiflerin özeti (adres çubuğundaki id)
   - [data-nokta-onz="kreatifId:sıra"] listedeki göz: bilgi penceresi (template#noktaOnz)
   - [data-nokta-toplam="#liste"]    noktaların fiyat toplamı; [data-nokta-doluluk="#liste"] sayılar */
(function(){
  'use strict';
  var V = window.KB_NOKTALAR || {}, TIP = { fiyat: 'Fiyat etiketi', ikon: 'İkon', bilgi: 'Bilgi', nabiz: 'Nabız' };
  var $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  function esc(x){ return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function para(n){ return Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + '₺'; }
  function sayi(x){ x = String(x == null ? '' : x).trim(); if (!x) return 0; if (/,\d{1,2}$/.test(x)) x = x.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(x)) x = x.replace(/\./g, ''); return parseFloat(x) || 0; }
  function toplamYaz(F, ad){ /* F: fiyatlar; boş olan toplamaya girmez ve söylenir */
    var D = F.filter(function(x){ return x > 0; }), t = D.reduce(function(a, b){ return a + b; }, 0), eksik = F.length - D.length;
    return { t: D.length ? para(t) : 'Fiyat girilmedi', not: D.length ? D.length + ' ürün toplandı' + (eksik ? ' · ' + eksik + ' noktada fiyat girilmedi' : '') : ad || '' };
  }
  function sahne(k, secili){ /* yalnız görünüm: yerler % olarak sınıf yerine stil özniteliğiyle */
    return '<span class="nko-sahne">' + (k.gorsel ? '<img src="' + esc(k.gorsel) + '" alt="' + esc(k.ad) + '" loading="lazy">' : '<span class="nko-bos"><i class="fa-solid fa-image" aria-hidden="true"></i>Görsel yok</span>')
      + k.n.map(function(n, i){ return '<span class="nko-nokta' + (secili === i ? ' is-sec' : secili == null ? '' : ' is-soluk') + '" style="left:' + n.x / 10 + '%;top:' + n.y / 10 + '%" aria-hidden="true">' + (i + 1) + '</span>'; }).join('') + '</span>';
  }
  function urunMu(n){ return n.tip !== 'bilgi' && n.tip !== 'nabiz'; } /* bilgi ve nabız noktası ürün değildir */
  function ozet(id, bas){
    var k = V[id]; if (!k) return ''; var t = toplamYaz(k.n.filter(urunMu).map(function(n){ return sayi(n.fiyat); }));
    return '<div class="nko">' + sahne(k) + '<div class="nko-yan">' + (bas ? '<b class="nko-ad">' + esc(k.ad) + '</b><span class="fhint">' + esc(k.marka) + '</span>' : '')
      + '<ol class="nko-liste">' + k.n.map(function(n){ return '<li>' + esc(n.e) + '<span>' + (sayi(n.fiyat) ? para(sayi(n.fiyat)) : urunMu(n) ? 'Fiyat girilmedi' : TIP[n.tip]) + '</span></li>'; }).join('') + '</ol>'
      + '<p class="nko-toplam"><span>Toplam fiyat</span><b>' + t.t + '</b></p><p class="fhint">' + esc(t.not) + '</p>'
      + '<a class="btn btn-ghost btn-sm" href="' + kok + 'nokta.html?id=' + encodeURIComponent(id) + '"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>Noktaları Düzenle</a></div></div>';
  }
  var kok = /\/moduller\/reklam\//.test(location.pathname) ? '' : '../reklam/', P = new URLSearchParams(location.search), id = P.get('id');
  $$('[data-nokta-ozet]').forEach(function(K){ var h = V[id] ? id : P.has('yeni') ? '' : K.getAttribute('data-nokta-ozet');
    K.innerHTML = h && V[h] ? ozet(h) : '<p class="fhint">Noktalar kreatif kaydedilince Nokta Düzenle ekranında eklenir.</p>'; });
  $$('[data-alan-noktalar]').forEach(function(K){ var A = (id || K.getAttribute('data-alan-noktalar')).toUpperCase(), L = P.has('yeni') ? [] : Object.keys(V).filter(function(x){ return V[x].alan === A; }), kart = K.closest('section');
    K.innerHTML = L.map(function(x){ return ozet(x, true); }).join(''); if (kart) kart.hidden = !L.length; });

  /* listedeki göz */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-nokta-onz]'); if (!b || !window.kbAc) return;
    var p = b.getAttribute('data-nokta-onz').split(':'), k = V[p[0]], i = +p[1], n = k && k.n[i]; if (!n) return; e.preventDefault(); e.stopPropagation();
    window.kbAc('noktaOnz', 'pencere', function(w){
      var h = w.querySelector('h2'), a = w.querySelector('.kb-kap-alt'); if (h) h.textContent = n.e; if (a) a.textContent = (i + 1) + '. nokta · ' + k.ad;
      var S = [['Kreatif', k.ad], ['Marka', n.marka || k.marka], ['Reklam alanı', k.alan], ['Nokta tipi', TIP[n.tip] || n.tip], ['Fiyat', sayi(n.fiyat) ? para(sayi(n.fiyat)) : 'Fiyat girilmedi'], ['Yatay / dikey konum', n.x + ' / ' + n.y], ['Telefonda', n.mx ? n.mx + ' / ' + n.my : 'Masaüstüyle aynı'], ['Durum', n.d], ['Açılış', n.acilis], ['Kart tıklaması', n.tik]];
      w.querySelector('[data-nokta-onz-govde]').innerHTML = sahne(k, i) + '<dl class="kb-ayrinti-dl">' + S.map(function(s){ return '<dt>' + s[0] + '</dt><dd>' + (s[0] === 'Durum' ? '<span class="pstat ' + (s[1] === 'Aktif' ? 'ok' : '') + '">' + esc(s[1]) + '</span>' : esc(s[1])) + '</dd>'; }).join('') + '</dl>';
      w.querySelector('[data-nokta-onz-duzenle]').setAttribute('href', 'nokta.html?id=' + encodeURIComponent(p[0]) + '#nokta-' + (i + 1));
    });
  }, true);

  /* düzenleme sayfası: toplam ve doluluk listeden sayılır */
  function say(){
    $$('[data-nokta-toplam]').forEach(function(K){ var T = $$(K.getAttribute('data-nokta-toplam') + ' tr[data-satir][data-deger-etiket]').filter(function(r){ return r.getAttribute('data-durum') !== 'cop'; });
      var U = T.filter(function(r){ return r.getAttribute('data-deger-bag') === 'urun' && r.getAttribute('data-deger-durum') !== 'pasif'; }), t = toplamYaz(U.map(function(r){ return sayi(r.getAttribute('data-deger-fiyat')); }), 'Ürün noktalarına fiyat girince toplam kendiliğinden hesaplanır.');
      K.querySelector('[data-t]').textContent = t.t; K.querySelector('[data-n]').textContent = t.not; });
    $$('[data-nokta-doluluk]').forEach(function(K){ var T = $$(K.getAttribute('data-nokta-doluluk') + ' tr[data-satir][data-deger-etiket]').filter(function(r){ return r.getAttribute('data-durum') !== 'cop'; }), s = T.filter(function(r){ return /^(urun|marka)$/.test(r.getAttribute('data-deger-bag')); }).length, R = T.filter(function(r){ return r.hasAttribute('data-sil-kilitli'); }).length;
      [['hepsi', T.length], ['satilmis', s], ['bos', T.length - s], ['rez', R]].forEach(function(x){ var e = K.querySelector('[data-d="' + x[0] + '"]'); if (e) e.textContent = x[1]; }); });
    $$('tr[data-satir][data-deger-etiket] [data-hucre="fiyat"]').forEach(function(h){ var f = sayi(h.closest('tr').getAttribute('data-deger-fiyat')), y = f ? para(f) : h.closest('tr').getAttribute('data-deger-bag') === 'urun' ? 'Fiyat girilmedi' : 'Ürün değil'; if (h.textContent !== y) h.textContent = y; });
  }
  if (document.querySelector('[data-nokta-toplam]')) {
    say(); ['kb-liste-yenile', 'kb-satir-duzenlendi'].forEach(function(t){ document.addEventListener(t, function(){ setTimeout(say, 0); }); });
    window.addEventListener('load', function(){ var m = /^#nokta-(\d+)$/.exec(location.hash); setTimeout(function(){ say(); if (m) { var b = $$('#nkListe tr[data-satir][data-deger-etiket] [data-satir-duzenle]')[m[1] - 1]; if (b) b.click(); } }, 250); });
  }
})();
