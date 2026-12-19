/* Reklam veren paneli · sayfa içerikleri (madde 112). Çekirdekten önce çalışır: satırları yazar, çekirdek onları kurar.
   Yalnız RV.ben kaydını okur; adresteki ?id= bu hesapta yoksa RV.yok() boş durumu çıkar. */
(function(){
  'use strict';
  var RV = window.RV, v = RV && RV.ben, G = window.DadaGB; if (!v) return;
  var e = RV.e, ik = RV.ik, S = document.body.getAttribute('data-sayfa');
  function $(a){ return document.querySelector('#icerik [data-rv="' + a + '"]'); }
  function yaz(a, h){ var x = $(a); if (x) x.innerHTML = h; return x; }
  function satir(h, ikon, b, alt, sag){ return '<a class="act-row" ' + RV.tiklar(h) + '><span class="act-ico">' + ik(ikon) + '</span><span class="act-info"><b>' + e(b) + '</b><span>' + e(alt) + '</span></span>' + (sag || '') + '</a>'; }
  function bosSatir(m){ return '<p class="rv-bos">' + e(m) + '</p>'; }
  function kId(k){ return 'reklam/kampanya.html?id=' + encodeURIComponent(k.id); }
  function gId(g){ return 'reklam/gorsel.html?id=' + encodeURIComponent(g.id); }
  function gbAdres(k, g){ var p = []; if (k) p.push('kampanya=' + encodeURIComponent(k)); if (g) p.push('gorsel=' + encodeURIComponent(g)); return RV.yol('geri-bildirim/yeni.html' + (p.length ? '?' + p.join('&') : '')); }
  function gbSatir(k){ return satir('geri-bildirim/detay.html?id=' + encodeURIComponent(k.id), k.okundu.veren ? 'fa-comment-dots' : 'fa-envelope', k.konu, (G.TUR[k.tur] ? G.TUR[k.tur] + ' · ' : '') + G.tarih(G.son(k)), G.rozet(k.durum)); }
  function gbler(suz){ return G ? G.liste(RV.marka, v.id).filter(suz || function(){ return true; }) : []; }
  function gbYaz(suz, n, bos){ function c(){ var L = gbler(suz); yaz('gb', L.length ? L.slice(0, n).map(gbSatir).join('') : bosSatir(bos)); } c(); document.addEventListener('rv-tazele', c); }
  function raporSatir(r){ return satir('rapor/rapor.html?rapor=' + encodeURIComponent(r.id), 'fa-file-lines', r.ad, r.bas + ' – ' + r.bit); }
  function dl(L, sinif){ return '<dl class="' + (sinif || 'kb-ozet-dl') + '">' + L.filter(Boolean).map(function(x){ return (sinif ? '<div' + (x[2] ? ' class="dp-genis"' : '') + '>' : '') + '<dt>' + e(x[0]) + '</dt><dd>' + x[1] + '</dd>' + (sinif ? '</div>' : ''); }).join('') + '</dl>'; }
  /* örnek alan adları (.ornek, .test) açılmaz; düz yazı kalır */
  function dis(u){ if (!u) return 'Belirtilmedi'; var k = u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), h = k.split('/')[0]; return /\.(ornek|test|example)$/.test(h) ? e(k) : '<a class="kb-bag rv-dis" href="' + e(u) + '" target="_blank" rel="noopener">' + e(k) + '</a>'; }
  function sure(k){ /* yayın süresinin geçen payı */ var a = RV.gun(k.bas), z = RV.gun(k.bit); return isNaN(a) || isNaN(z) ? null : Math.max(0, Math.min(100, Math.round((RV.bugunGun - a) / Math.max(1, z - a) * 100))); }
  function cubuk(ad, y, sag){ return '<div class="rv-cubuk"><div><span>' + e(ad) + '</span><b>' + e(sag) + '</b></div><div class="kb-ilerleme" role="progressbar" aria-label="' + e(ad) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + y + '"><span style="--yuzde:' + y + '%"></span></div></div>'; }
  function adYaz(){ Array.prototype.forEach.call(document.querySelectorAll('#icerik [data-rv="ad"]'), function(x){ x.textContent = v.ad; }); } adYaz();

  /* rapor ölçümü örnek veridir: o sayıları gösteren sayfa bunu söyler */
  function ornek(){ document.querySelector('#icerik h1').insertAdjacentHTML('beforeend', ' <span class="rv-ornek">Örnek veri</span>'); }
  var SAYFA = {
    'genel-bakis.ana': function(){
      var yay = v.kampanyalar.filter(function(k){ return k.ds === 'yayinda'; }), sira = v.kampanyalar.filter(function(k){ return k.ds === 'planlandi' || k.ds === 'onay'; }).length, g = 0, t = null, tv = 0;
      v.kampanyalar.forEach(function(k){ g += k.g || 0; if (k.t != null) { t = (t || 0) + k.t; tv += k.g || 0; } });
      if (v.kampanyalar.some(function(k){ return k.olcum; })) ornek();
      yaz('tarih', new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(RV.bugunGun * 864e5));
      function kutu(s, ikon, h, n, ad, alt){ return '<a class="kpi-card ' + s + '" ' + RV.tiklar(h) + '><div class="kpi-ico">' + ik(ikon) + '</div><div><div class="kpi-num">' + n + '</div><div class="kpi-lbl">' + ad + '</div><div class="kpi-delta flat">' + alt + '</div></div></a>'; }
      var var_ = v.kampanyalar.length;
      yaz('kutular', kutu('ok', 'fa-bullhorn', 'reklam/index.html' + (yay.length ? '?durum=yayinda' : ''), yay.length, 'Yayındaki reklam', sira ? sira + ' reklam sırada' : 'Sırada reklam yok')
        + kutu('info', 'fa-eye', 'rapor/performans.html', var_ ? RV.sayi(g) : '—', 'Gösterim', 'Bütün reklamlar')
        + kutu('', 'fa-arrow-pointer', 'rapor/performans.html', t != null ? RV.sayi(t) : '—', 'Tıklama', 'Bütün reklamlar')
        + kutu('warm', 'fa-percent', 'rapor/performans.html', RV.oran(t, tv), 'Tıklanma oranı', '100 gösterimde tıklama'));
      yaz('yayinda', yay.length ? yay.slice(0, 5).map(function(k){ return satir(kId(k), 'fa-bullhorn', k.ad, RV.aralik(k), '<span class="rv-sag"><b>' + RV.sayi(k.g) + '</b><span>gösterim</span></span>'); }).join('') : bosSatir('Yayında reklamınız yok.'));
      var bit = yay.filter(function(k){ var n = RV.gunKaldi(k.bit); return n != null && n <= 45; }).sort(function(a, b){ return RV.gunKaldi(a.bit) - RV.gunKaldi(b.bit); });
      yaz('biten', bit.length ? bit.slice(0, 5).map(function(k){ return satir(kId(k), 'fa-hourglass-half', k.ad, 'Son gün ' + k.bit, RV.rozet(RV.kalan(k), RV.gunKaldi(k.bit) <= 14 ? 'warm' : 'info')); }).join('') : bosSatir('45 gün içinde biten reklamınız yok.'));
      gbYaz(null, 4, 'Geri bildiriminiz yok.');
      yaz('rapor', v.raporOzet.length ? v.raporOzet.slice(0, 4).map(raporSatir).join('') : bosSatir('Raporunuz hazır olunca burada görünür.'));
    },
    'reklam.kampanyalar': function(){
      var L = document.getElementById('rvKampanya');
      if (!v.kampanyalar.length) { L.outerHTML = '<section class="pnl-card">' + RV.bos('fa-bullhorn', 'Henüz reklamınız yok', 'Reklamınız planlanınca tarihi ve yayınlandığı yerler burada görünür.', ['geri-bildirim/yeni.html', 'Geri Bildirim Ver', 'fa-comment-dots']) + '</section>'; return; }
      if (v.kampanyalar.some(function(k){ return k.olcum; })) ornek();
      var gr = { yayinda: 'yayinda', planlandi: 'sirada', onay: 'sirada', taslak: 'sirada' };
      L.querySelector('[data-satirlar]').innerHTML = v.kampanyalar.map(function(k){
        return '<tr data-satir="' + e(k.id) + '" data-durum="' + (gr[k.ds] || 'bitti') + '" data-baslik="' + e(k.ad) + '" data-href="' + e(RV.yol(kId(k))) + '" data-ara="' + e([k.ad, k.yer, k.kod, k.durum].join(' ')) + '"><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name">' + e(k.ad) + '</div>' + (k.yer ? '<div class="rcp-by">' + e(k.yer) + '</div>' : '') + '</div></div></td><td class="kb-gizle-m"><span class="rv-tarih">' + e(RV.aralik(k)) + '</span>' + (RV.kalan(k) ? '<span class="rv-alt">' + RV.kalan(k) + '</span>' : '') + '</td><td class="rv-say">' + RV.sayi(k.g) + '</td><td class="rv-say kb-gizle-m">' + RV.sayi(k.t) + '</td><td class="rv-say kb-gizle-m">' + RV.oran(k.t, k.g) + '</td><td class="kb-gizle-t">' + RV.rozet(k.durum, k.dc) + '</td></tr>'; }).join('');
    },
    'reklam.kampanya': function(){
      var k = RV.kampanya(RV.param('id')); if (!k) return RV.yok('reklam/index.html', 'Reklamlarım');
      basligi(k.ad, RV.rozet(k.durum, k.dc) + '<span>' + e(RV.aralik(k)) + '</span>'); if (k.olcum) ornek(); $('gbver').href = gbAdres(k.id); if (k.olcum) document.querySelector('#icerik .pc-link').href = RV.yol('rapor/performans.html?kampanya=' + encodeURIComponent(k.olcumId || k.id));
      var n = RV.gunKaldi(k.ds === 'planlandi' ? k.bas : k.bit), s = sure(k), hd = k.limit || k.hedef, h = hd && k.g != null ? Math.min(100, Math.round(k.g / hd * 100)) : null;
      yaz('gidis', dl([['Gösterim', RV.sayi(k.g)], ['Tıklama', RV.sayi(k.t)], ['Tıklanma oranı', RV.oran(k.t, k.g)], k.ds === 'planlandi' ? ['Başlamasına', n > 0 ? n + ' gün' : 'Bugün'] : k.ds === 'yayinda' ? ['Bitmesine', n == null ? 'Belirlenmedi' : n > 0 ? n + ' gün' : 'Bugün'] : ['Durum', e(k.durum)]], 'kb-degerler')
        + '<div class="rv-cubuklar">' + (h != null ? cubuk(k.limit ? 'Gösterim hedefi' : 'Bugüne kadarki gösterim hedefi', h, RV.sayi(k.g) + ' / ' + RV.sayi(hd)) : '') + (s != null ? cubuk('Yayın süresi', s, '%' + s + ' geçti') : '') + '</div>' + (h == null && (k.ds === 'yayinda' || k.ds === 'planlandi') ? '<p class="fhint">Bu reklama gösterim hedefi konmadı.</p>' : ''));
      var gl = k.gorseller.map(RV.gorsel).filter(Boolean); yaz('gorsel', gl.length ? '<div class="rv-izgara">' + gl.map(RV.gorselKart).join('') + '</div>' : bosSatir('Bu reklama bağlı görsel yok.'));
      yaz('yer', k.alanlar.length ? '<div class="act-list">' + k.alanlar.map(function(a){ return '<div class="act-row"><span class="act-ico">' + ik('fa-location-dot') + '</span><span class="act-info"><b>' + e(a.ad) + '</b><span>' + e([a.konum, a.donem].filter(Boolean).join(' · ')) + '</span>' + (a.olcu ? '<span>' + e(a.olcu) + '</span>' : '') + '</span>' + (a.durum ? RV.rozet(a.durum, a.sinif) : '') + '</div>'; }).join('') + '</div>' + (k.yerSayi > k.alanlar.length ? '<p class="rv-bos">Bunların dışında ' + (k.yerSayi - k.alanlar.length) + ' yerde daha yayınlanıyor.</p>' : '') : bosSatir(k.yer || 'Yayınlanacağı yer henüz belirlenmedi.'));
      yaz('bilgi', dl([['Durum', RV.rozet(k.durum, k.dc)], k.ilk ? null : ['Başlangıç', e(k.bas || 'Belirlenmedi')], k.ilk ? null : ['Bitiş', e(k.bit || 'Belirlenmedi')], k.cihaz ? ['Cihaz', e(k.cihaz)] : null, ['Gösterim hedefi', k.limit ? RV.sayi(k.limit) : k.hedef ? 'Bugüne kadar ' + RV.sayi(k.hedef) : 'Konmadı'], k.ilk ? ['İlk ölçüm', e(k.ilk)] : null, k.kod ? ['Kod', e(k.kod)] : null]));
      var r = v.raporOzet.filter(function(x){ return x.kampanya === k.id; }); yaz('rapor', r.length ? r.map(raporSatir).join('') : bosSatir('Bu reklamın raporu henüz yok.'));
      gbYaz(function(x){ return x.kampanya && String(x.kampanya.id) === String(k.id); }, 5, 'Bu reklam için geri bildiriminiz yok.');
    },
    'reklam.gorseller': function(){
      if (!v.gorseller.length) { yaz('govde', '<section class="pnl-card">' + RV.bos('fa-images', 'Henüz reklam görseliniz yok', 'Görselleriniz reklama bağlanınca burada sitedeki haliyle görünür.', ['reklam/index.html', 'Reklamlarım', 'fa-bullhorn']) + '</section>'); return; }
      var D = [], ds = '', km = ''; v.gorseller.forEach(function(g){ if (D.indexOf(g.durum) < 0) D.push(g.durum); });
      function cip(d, ad){ return '<button type="button" class="chip' + (d === ds ? ' is-on' : '') + '" role="tab" aria-selected="' + (d === ds) + '" data-d="' + e(d) + '">' + e(ad) + '<span class="ch-cnt">' + v.gorseller.filter(function(g){ return (!d || g.durum === d) && (!km || g.kampanya === km); }).length + '</span></button>'; }
      yaz('izgara', v.gorseller.map(RV.gorselKart).join(''));
      var ks = v.kampanyalar.filter(function(k){ return k.gorseller.length; }), S2 = $('kampanyaSuz'), kart = document.querySelectorAll('.rv-gk');
      if (ks.length < 2) S2.hidden = true; else S2.querySelector('.kb-secim-liste').innerHTML += ks.map(function(k){ return '<button type="button" data-deger="' + e(k.id) + '" data-ad="' + e(k.ad) + '">' + e(k.ad) + '</button>'; }).join('');
      function suz(){ var n = 0; yaz('sekme', [['', 'Tümü']].concat(D.map(function(d){ return [d, d]; })).map(function(x){ return cip(x[0], x[1]); }).join('')); Array.prototype.forEach.call(kart, function(c){ c.hidden = !((!ds || c.getAttribute('data-durum') === ds) && (!km || c.getAttribute('data-kampanya') === km)); if (!c.hidden) n++; }); var b = $('bos'); b.hidden = !!n; if (!n) b.innerHTML = RV.bos('fa-magnifying-glass', 'Bu seçimle görsel bulunamadı', 'Başka bir durum ya da reklam seçin.'); }
      $('sekme').addEventListener('click', function(x){ var b = x.target.closest('[data-d]'); if (b) { ds = b.getAttribute('data-d'); suz(); $('sekme').querySelector('.is-on').focus(); } });
      S2.addEventListener('kb-secim', function(x){ km = x.detail.deger; suz(); }); suz();
    },
    'reklam.gorsel': function(){
      var g = RV.gorsel(RV.param('id')); if (!g) return RV.yok('reklam/gorseller.html', 'Reklam Görsellerim');
      var k = RV.kampanya(g.kampanya); basligi(g.ad, RV.rozet(g.durum, g.dc) + (g.yer === g.ad ? '' : '<span>' + e(g.yer + (g.ekYer ? ' +' + g.ekYer + ' yer' : '')) + '</span>')); $('gbver').href = gbAdres(g.kampanya, g.id);
      yaz('onizleme', RV.onizlemeFormu(g, 'rvOnizle') + '<div data-rk-onizleme="#rvOnizle"></div>');
      yaz('bilgi', dl([['Durum', RV.rozet(g.durum, g.dc)], ['Yer', e(g.yer)], g.olcu ? ['Ölçü', e(g.olcu)] : null, ['Reklam', k ? '<a class="kb-bag" ' + RV.tiklar(kId(k)) + '>' + e(k.ad) + '</a>' : 'Bağlı değil'], ['Hedef adres', dis(g.hedef)], g.g != null ? ['Gösterim', RV.sayi(g.g)] : null, g.t != null ? ['Tıklama', RV.sayi(g.t)] : null]));
      gbYaz(function(x){ return x.gorsel && String(x.gorsel.id) === String(g.id); }, 5, 'Bu görsel için geri bildiriminiz yok.');
    },
    'hesap.kunye': function(){
      yaz('kunye', '<div class="rv-kimlik"><span class="rv-logo"' + (v.logo && v.logo.url ? '><img src="' + e(v.logo.url) + '" alt=""' : /^#[0-9a-f]{6}$/i.test(v.renk) ? ' style="background:' + v.renk + ';color:' + (acikMi(v.renk) ? 'var(--ink)' : '#fff') + '"' : '') + '>' + (v.logo && v.logo.url ? '' : e(RV.basHarf(v.ad))) + '</span><div><h2>' + e(v.ad) + '</h2><p>' + e([v.tur, v.sektor].filter(Boolean).join(' · ')) + '</p></div>' + RV.rozet(v.durum, v.durum === 'Etkin' ? 'ok' : 'off') + '</div><div class="pc-body">'
        + dl(ciftle([v.tur ? ['Tür', e(v.tur)] : null, ['Sektör', e(v.sektor || 'Belirtilmedi')], v.kisa ? ['Kısa ad', e(v.kisa)] : null, v.kategori ? ['Kategori', e(v.kategori)] : null, ['Web sitesi', dis(v.web)], v.adres ? ['Adres', e(RV.alan + '/markalar/' + v.adres)] : null, ['Marka rengi', v.renk ? '<span class="rv-renk"><i style="background:' + e(v.renk) + '"></i>' + e(v.renk.toUpperCase()) + '</span>' : 'Belirtilmedi'], ['Reklam', String(v.kampanyalar.length)], ['Reklam görseli', String(v.gorseller.length)], v.koyu && v.koyu.url ? ['Koyu zemin logosu', '<img class="rv-kg is-koyu" src="' + e(v.koyu.url) + '" alt="">', 1] : null, v.zemin && v.zemin.url ? ['Banner zemini', '<img class="rv-kg" src="' + e(v.zemin.url) + '" alt="">', 1] : null, v.tanitim ? ['Tanıtım yazısı', e(v.tanitim), 1] : null]), 'kb-degerler rv-kunye') + '</div>');
    },
    'hesap.temsilciler': function(){
      yaz('kisiler', v.temsilciler.map(function(t){ return '<section class="pnl-card rv-kisi"><div class="rv-kisi-bas"><span class="rv-ava" aria-hidden="true">' + e(RV.basHarf(t.ad.replace(/\d+/, ''))) + '</span><div><h2>' + e(t.ad) + '</h2><p>' + e(t.gorev) + '</p></div>' + (t.birincil ? RV.rozet('Birinci temsilci', 'info') : '') + '</div><div class="pc-body">' + dl([['E-posta', e(t.eposta)], ['Telefon', e(t.tel)]]) + '</div></section>'; }).join(''));
    },
    'hesap.profil': function(){
      var p = RV.profil(), t = v.temsilciler[0], F = document.getElementById('rvProfil'), A = { ad: p.ad || t.ad, eposta: p.eposta || t.eposta, tel: p.tel || t.tel };
      function al(a){ return F.querySelector('[data-alan-id="' + a + '"]'); }
      Object.keys(A).forEach(function(a){ al(a).value = A[a]; al(a).setAttribute('value', A[a]); }); ['b-yanit', 'b-rapor', 'b-kampanya'].forEach(function(a){ if (p[a] === false) al(a).checked = false; });
      var d = document.querySelector('.kb-kaydet [data-kaydet]'), MR = markaFormu();
      d.addEventListener('click', function(x){ /* çekirdekten önce: şifre ve e-posta denetimi */
        var m = al('mevcut').value, y = al('yeni').value, z = al('tekrar').value, h = null;
        if (m || y || z) h = !m ? ['mevcut', 'Mevcut şifrenizi yazın.'] : !(y.length >= 8 && /[a-zçğıöşü]/.test(y) && /[A-ZÇĞİÖŞÜ]/.test(y) && /\d/.test(y)) ? ['yeni', 'En az 8 karakter; büyük harf, küçük harf ve rakam yazın.'] : y !== z ? ['tekrar', 'Yeni şifreyle aynı değil.'] : null;
        if (!h && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(al('eposta').value.trim())) h = ['eposta', 'Geçerli bir e-posta adresi yazın.'];
        if (h) { x.stopImmediatePropagation(); var r = al(h[0]).closest('.frow'); r.classList.add('has-error'); r.querySelector('.ferr span').textContent = h[1]; al(h[0]).focus(); return; }
        if (!al('ad').value.trim()) return; /* zorunlu alan uyarısı çekirdekte */
        var n = { ad: al('ad').value.trim(), eposta: al('eposta').value.trim(), tel: al('tel').value.trim() }; ['b-yanit', 'b-rapor', 'b-kampanya'].forEach(function(a){ n[a] = al(a).checked; });
        if (MR.farkli()) { var mh = MR.kaydet(); if (mh) { x.stopImmediatePropagation(); window.kbBildir(mh, null, 'uyari'); return; } adYaz(); [['pmRole', v.ad], ['pmAva', RV.basHarf(v.ad)]].forEach(function(q){ var el = document.getElementById(q[0]); if (el) el.textContent = q[1]; }); }
        if (!RV.sakla('Profil', n)) { x.stopImmediatePropagation(); window.kbBildir('Kaydedilemedi: tarayıcının kayıt alanı dolu ya da kapalı', null, 'uyari'); return; }
        ['mevcut', 'yeni', 'tekrar'].forEach(function(a){ al(a).value = ''; }); [['pmName', n.ad], ['pmMenuAd', n.ad], ['pmMenuEposta', n.eposta]].forEach(function(q){ var el = document.getElementById(q[0]); if (el) el.textContent = q[1]; });
      });
    },
    'hesap.bildirimler': function(){
      function c(){ var L = RV.bildirimler(); $('okudum').disabled = !L.some(function(x){ return x.yeni; });
        yaz('bildirimler', L.length ? L.map(function(x){ return '<a class="act-row' + (x.yeni ? ' rv-yeni' : '') + '" data-rv-bld="' + e(x.id) + '" ' + RV.tiklar(x.git) + '><span class="act-ico">' + ik(x.ikon) + '</span><span class="act-info"><b>' + e(x.baslik) + '</b><span>' + e(x.metin) + '</span></span><span class="rv-zaman">' + e(x.zaman.replace(':', '.')) + '</span>' + (x.yeni ? RV.rozet('Yeni', 'info') : '') + '</a>'; }).join('') : RV.bos('fa-bell', 'Bildiriminiz yok', 'Geri bildiriminize yanıt gelince, rapor hazır olunca ve reklamınız başlarken burada haber verilir.')); }
      c(); document.addEventListener('rv-tazele', c); $('okudum').addEventListener('click', function(){ RV.bildirimOku(RV.bildirimler().map(function(x){ return x.id; })); window.kbBildir('Bütün bildirimler okundu sayıldı'); });
    },
    'hesap.giris': function(){
      var H = window.RV_HESAPLAR || [], K = $('hesap'), P = document.getElementById('rvGEposta'), g = document.querySelector('[data-dogrula="#rvGiris"]');
      function sec(id){ var h = H.filter(function(x){ return x.id === id; })[0]; if (!h) return; P.value = h.eposta; try { localStorage.setItem('dadaReklamVeren:' + RV.marka, h.id); } catch (x) {} g.href = '../genel-bakis/index.html?marka=' + h.id; }
      Array.prototype.forEach.call(K.querySelectorAll('.kb-secim-liste [data-deger]'), function(b){ if (b.getAttribute('data-deger') === v.id) { b.textContent = v.ad; b.setAttribute('data-ad', v.ad); } });
      K.setAttribute('data-deger', v.id); K.querySelector('.ks-deger').textContent = v.ad; Array.prototype.forEach.call(K.querySelectorAll('[data-deger]'), function(b){ b.classList.toggle('is-sec', b.getAttribute('data-deger') === v.id); }); sec(v.id);
      K.addEventListener('kb-secim', function(x){ sec(x.detail.deger); });
      document.getElementById('rvGiris').addEventListener('submit', function(x){ x.preventDefault(); g.click(); });
    },
    'hesap.sifremi-unuttum': function(){ $('eposta').value = RV.profil().eposta || v.temsilciler[0].eposta; document.getElementById('rvSifre').addEventListener('submit', function(x){ x.preventDefault(); document.querySelector('[data-dogrula="#rvSifre"]').click(); }); }
  };
  /* Hesap Ayarları › Marka Bilgileri: değerleri çekirdekten önce yazar. Zorunlu alanlar yalnız marka bilgisi değişince aranır; kaydında web adresi ya da rengi olmayan hesap şifresini yine değiştirebilir. */
  function markaFormu(){
    var K = document.getElementById('marka'), ZR = Array.prototype.slice.call(K.querySelectorAll('[data-zorunlu]')), DUZ = ['ad', 'kisa', 'kategori', 'web', 'renk', 'adres', 'tanitim'], SEC = ['tur', 'sektor'], GOR = { logo: 'image/webp', koyu: 'image/webp', zemin: 'image/jpeg' }, R = {}, ilk;
    function al(a){ return K.querySelector('[data-alan-id="m-' + a + '"]'); }
    function slug(s){ return G ? G.slug(s) : s; }
    DUZ.forEach(function(a){ var x = al(a); if (!x) return; var d = a === 'kisa' ? v.kisa || v.ad : a === 'renk' ? v.renk.toUpperCase() : v[a] || ''; x.value = d; if (x.tagName === 'INPUT') x.setAttribute('value', d); else x.defaultValue = d; });
    SEC.forEach(function(a){ var x = al(a), b = x && Array.prototype.filter.call(x.querySelectorAll('.kb-secim-liste [data-deger]'), function(y){ return y.getAttribute('data-ad').toLocaleLowerCase('tr') === String(v[a] || '').toLocaleLowerCase('tr'); })[0]; if (b) { b.classList.add('is-sec'); x.classList.add('is-dolu'); x.setAttribute('data-deger', b.getAttribute('data-deger')); x.querySelector('.ks-deger').textContent = b.getAttribute('data-ad'); } });
    Object.keys(GOR).forEach(function(a){ var g = v[a]; if (!g) return; al(a).setAttribute('data-ornek', g.ad || 'gorsel'); if (g.url) al(a).setAttribute('data-ornek-url', g.url); });
    function iz(a){ var x = al(a), g = x.kbGorsel, k = x.querySelector('[data-kirp-oran]'); return g ? g.url ? g.url.length + g.url.slice(-60) + '|' + k.style.backgroundSize + k.style.backgroundPosition : g.ad : ''; }
    function oku(){ var o = {}; DUZ.forEach(function(a){ var x = al(a); if (x) o[a] = x.value.trim(); }); SEC.forEach(function(a){ var x = al(a); if (x) o[a] = x.getAttribute('data-deger') || ''; }); Object.keys(GOR).forEach(function(a){ o[a] = iz(a); }); return o; }
    function farkli(){ return !!ilk && JSON.stringify(oku()) !== JSON.stringify(ilk); }
    /* yönetim kaydında baştan boş olan alan kaydetmeyi engellemez */
    function zorunlu(){ var f = farkli(); ZR.forEach(function(x){ if (f && RV.ham[(x.getAttribute('data-alan-id') || '').slice(2)]) x.setAttribute('data-zorunlu', ''); else x.removeAttribute('data-zorunlu'); }); if (window.kbPasifGuncelle) window.kbPasifGuncelle(); }
    function sektorNotu(){ var x = al('sektor'), h = x.closest('.frow').querySelector('.fhint'), b = x.querySelector('.kb-secim-liste .is-sec'), t = b ? b.textContent : ''; if (!h) return; if (!h._ilk) h._ilk = h.textContent; h.textContent = / · Yasak$/.test(t) ? 'Yasak: bu sektörde reklam yayınlanmaz.' : / · Kısıtlı$/.test(t) ? 'Kısıtlı: reklamlarınız yayından önce incelenir.' : !b && v.sektor ? 'Kayıttaki “' + v.sektor + '” sektör listesinde yok; listeden seçin.' : h._ilk; }
    /* kırpılan görsel küçültülüp kaydın içine yazılır */
    function hazirla(a){ var g = al(a).kbGorsel; if (!g || !g.url || (R[a] && R[a].u === g.url)) return; var i = new Image(); R[a] = { u: g.url, i: i }; i.src = g.url; }
    function ciz(a){
      var x = al(a), g = x.kbGorsel, k = x.querySelector('[data-kirp-oran]'), r = R[a], i = r && r.u === g.url && r.i; if (!i || !i.complete || !i.naturalWidth) { hazirla(a); return null; }
      var W = i.naturalWidth, H = i.naturalHeight, m = x.getAttribute('data-olcu').split('×'), oran = m[0] / m[1], p = parseFloat(k.style.backgroundSize) / 100, kon = k.style.backgroundPosition.split(' '), sigdir = k.classList.contains('is-kirpmasiz');
      var cw = p >= 1 ? W / p : Math.min(W, H * oran), ch = cw / oran; if (ch > H) { ch = H; cw = H * oran; }
      var cx = (W - cw) * (p >= 1 ? parseFloat(kon[0]) / 100 : .5), cy = (H - ch) * (p >= 1 ? parseFloat(kon[1]) / 100 : .5), en = Math.round(Math.min(+m[0], sigdir ? Math.max(W, H * oran) : cw)), c = document.createElement('canvas'), t = c.getContext('2d');
      c.width = Math.max(1, en); c.height = Math.max(1, Math.round(en / oran));
      if (a === 'zemin') { t.fillStyle = '#fff'; t.fillRect(0, 0, c.width, c.height); }
      if (!sigdir || a === 'zemin') t.drawImage(i, cx, cy, cw, ch, 0, 0, c.width, c.height);
      if (sigdir) { var o = Math.min(c.width / W, c.height / H); t.drawImage(i, (c.width - W * o) / 2, (c.height - H * o) / 2, W * o, H * o); }
      try { return { ad: g.ad, bilgi: c.width + '×' + c.height, url: c.toDataURL(GOR[a], .88) }; } catch (z) { return null; }
    }
    K.addEventListener('input', zorunlu); K.addEventListener('change', zorunlu); K.addEventListener('kb-secim', function(){ sektorNotu(); zorunlu(); });
    K.addEventListener('kb-degisti', function(){ Object.keys(GOR).forEach(hazirla); zorunlu(); });
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(function(){ ilk = oku(); sektorNotu(); zorunlu(); Object.keys(GOR).forEach(hazirla); }, 0); });
    return { farkli: farkli, kaydet: function(){ /* '' ya da hata metni */
      var s = oku(), d = {}, h = '';
      DUZ.forEach(function(a){ if (a in s) d[a] = s[a]; }); SEC.forEach(function(a){ var b = al(a) && al(a).querySelector('.kb-secim-liste .is-sec'); if (al(a)) d[a] = b ? b.getAttribute('data-ad') : v[a]; });
      d.web = d.web.replace(/\/$/, ''); if (d.renk) { d.renk = d.renk.replace(/^#?/, '#').toUpperCase(); if (d.renk.length === 4) d.renk = d.renk.replace(/[0-9A-F]/g, '$&$&'); if (d.renk === RV.ham.renk.toUpperCase()) d.renk = RV.ham.renk; }
      if ('kisa' in d && !v.kisa && s.kisa === ilk.kisa) d.kisa = ''; /* kayıtta kısa ad yoktu, marka adı gösterildi */
      if ('adres' in d) d.adres = slug(d.adres || d.ad);
      Object.keys(GOR).forEach(function(a){ if (s[a] === ilk[a]) { d[a] = v[a]; return; } var g = al(a).kbGorsel; if (!g) { d[a] = ''; return; } if (!g.url) { d[a] = { ad: g.ad }; return; } d[a] = ciz(a); if (!d[a]) h = 'Görsel hazırlanıyor; birazdan yeniden deneyin'; });
      if (h) return h; if (!RV.markaYaz(d)) return 'Kaydedilemedi: tarayıcının kayıt alanı dolu ya da kapalı';
      if (al('adres')) al('adres').value = v.adres; al('renk').value = v.renk.toUpperCase(); ilk = oku(); zorunlu(); return '';
    } };
  }
  function ciftle(L){ /* iki sütunda boş hücre kalmasın */ L = L.filter(Boolean); var k = L.filter(function(x){ return !x[2]; }); if (k.length % 2) k[k.length - 1][2] = 1; return L; }
  function acikMi(r){ var n = parseInt(r.slice(1), 16); return (n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114 > 160; }
  function basligi(ad, alt){ document.querySelector('#icerik h1').textContent = ad; var s = document.querySelector('#icerik .ph-sub'); s.className = 'ph-sub rv-altbas'; s.innerHTML = alt; document.title = ad + ' · ' + document.title.split(' · ').slice(1).join(' · '); }
  if (SAYFA[S]) SAYFA[S]();
  /* telefonda yayınlanmayan dikey reklam masaüstü görünümüyle açılır */
  document.addEventListener('DOMContentLoaded', function(){ Array.prototype.forEach.call(document.querySelectorAll('[data-rk-onizleme]'), function(K){ if (/telefonda gösterilmez/.test(K.textContent)) { var b = K.querySelector('[data-cihaz="masaustu"]'); if (b) b.click(); } }); });
})();
