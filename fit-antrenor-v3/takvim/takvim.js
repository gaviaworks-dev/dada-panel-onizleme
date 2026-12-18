/* Takvim sayfası (Fit antrenör ve Diet diyetisyen panelinde birebir aynı; kaynak: fit-antrenor-v3).
   Veri window.kbTakvim.tk()'den gelir (veri/takvim.js + takvim-ortak.js); yoksa sayfadaki [data-tk-veri] bloğu okunur:
     seans  : {id, tarih:"2026-12-14", bas:"08.00", bit:"09.00", ad, yer:"online|yuz-yuze", durum}
     musait : {gun:0 (Pazartesi), bas, bit, tur:"online|yuz|ikisi"}     kapali : {bas, bit, ad}
   Takvim ve Liste aynı dönemi gösterir. Sekme, görünüm ve tarih adreste durur: ?sekme=liste&gorunum=ay&tarih=2026-12-16
   Ay görünümü: hücrede saat ve ad, sığmayınca "+2 daha"; güne dokununca Gün görünümü. Telefonda nokta ve altta seçili günün listesi. */
(function(){
  'use strict';
  var T = document.querySelector('[data-tk]'); if (!T) return;
  var $ = function(s, k){ return (k || document).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var ORTAK = window.kbTakvim && window.kbTakvim.tk, VERI = ORTAK ? ORTAK() : JSON.parse($('[data-tk-veri]', T).textContent), KAP = $('.tk-kap', T), IZ = $('[data-tk-izgara]', T);
  var AY = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], GN = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'], GK = ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
  var TUR = { online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de' }, BOSALAN = { 'iptal-edildi': 1, ertelendi: 1 };
  var SOZ = T.getAttribute('data-tk-soz') || 'seans', DETAY = T.getAttribute('data-tk-detay'), q = new URLSearchParams(location.search);
  var dar = window.matchMedia('(max-width:640px)'), dokun = window.matchMedia('(max-width:1024px), (pointer:coarse)');
  function iki(n){ return ('0' + n).slice(-2); }
  function iso(d){ return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); }
  function tarih(s){ var p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''), d = p && new Date(+p[1], +p[2] - 1, +p[3]); return d && iso(d) === s ? d : null; }
  function ekle(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function gunNo(d){ return (d.getDay() + 6) % 7; }
  function dk(s){ var p = s.split(/[.:]/); return +p[0] * 60 + +(p[1] || 0); }
  function saat(m){ return iki(Math.floor(m / 60)) + '.' + iki(m % 60); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sayi(n){ return String(Math.round(n * 10) / 10).replace('.', ','); }
  var BUGUN = tarih(T.getAttribute('data-tk-bugun')), ACILIS = tarih(T.getAttribute('data-tk-acilis')) || BUGUN, VARSAYILAN = dar.matches ? 'gun' : 'hafta';
  var GORUNUM = $$('[data-tk-gorunum]', T).map(function(b){ return b.getAttribute('data-tk-gorunum'); });
  var gun = tarih(q.get('tarih')) || ACILIS, gor = GORUNUM.indexOf(q.get('gorunum')) >= 0 ? q.get('gorunum') : VARSAYILAN, acik = {};

  function pzt(){ return ekle(gun, -gunNo(gun)); }
  function ayBas(){ return new Date(gun.getFullYear(), gun.getMonth(), 1); }
  function donem(){ return gor === 'ay' ? [ayBas(), new Date(gun.getFullYear(), gun.getMonth() + 1, 0)] : gor === 'gun' ? [gun, gun] : [pzt(), ekle(pzt(), 6)]; }
  function seanslar(d){ var t = iso(d); return VERI.seans.filter(function(x){ return x.tarih === t && !BOSALAN[x.durum]; }).sort(function(a, b){ return dk(a.bas) - dk(b.bas); }); }
  function kapali(d){ var t = iso(d); return (VERI.kapali || []).filter(function(k){ return t >= k.bas && t <= k.bit; })[0]; }
  function duzen(g){ return VERI.musait.filter(function(m){ return m.gun === g; }); }
  /* açık aralıklardan seanslar çıkınca kalan boş parçalar */
  function bos(d){
    if (kapali(d)) return []; var P = duzen(gunNo(d)).map(function(m){ return [dk(m.bas), dk(m.bit), m.tur]; });
    seanslar(d).forEach(function(s){ var a = dk(s.bas), b = dk(s.bit), Y = []; P.forEach(function(p){ if (b <= p[0] || a >= p[1]) { Y.push(p); return; } if (a > p[0]) Y.push([p[0], a, p[2]]); if (b < p[1]) Y.push([b, p[1], p[2]]); }); P = Y; });
    return P;
  }

  /* ---- saat ekseni: haftanın hiçbir gününde açık ya da dolu olmayan saatler tek ince satıra iner; dokununca açılır ---- */
  function eksen(){
    var H = [], i, ilk = pzt(), bas = 7 * 60, bit = 22 * 60, dolu = {};
    function isle(a, b){ bas = Math.min(bas, Math.floor(a / 60) * 60); bit = Math.max(bit, Math.ceil(b / 60) * 60); for (var h = Math.floor(a / 60); h * 60 < b; h++) dolu[h] = 1; }
    VERI.musait.forEach(function(m){ isle(dk(m.bas), dk(m.bit)); });
    for (i = 0; i < 7; i++) seanslar(ekle(ilk, i)).forEach(function(s){ isle(dk(s.bas), dk(s.bit)); });
    for (i = bas / 60; i < bit / 60; i++) { var son = H[H.length - 1]; if (dolu[i] || acik[i]) H.push({ a: i * 60, b: i * 60 + 60, tam: !dolu[i] }); else if (son && son.serit) son.b = i * 60 + 60; else H.push({ a: i * 60, b: i * 60 + 60, serit: true }); }
    return H;
  }
  function yer(E, m){ for (var i = 0; i < E.length; i++) if (m <= E[i].b) return E[i].y + (Math.max(m, E[i].a) - E[i].a) / (E[i].b - E[i].a) * E[i].h; return E.boy; }

  function izgara(){
    var G = gor === 'gun' ? [gun] : GN.map(function(_, i){ return ekle(pzt(), i); }), E = eksen(), serit = E.filter(function(e){ return e.serit; }).length, satir = E.length - serit, S = dokun.matches ? 32 : 22;
    KAP.style.maxHeight = ''; var ust = KAP.getBoundingClientRect().top + window.scrollY, pay = window.innerHeight - ust - 42 - 12 - 12, enAz = dokun.matches ? 46 : 34, boy = Math.max(enAz, Math.min(dokun.matches ? 46 : 64, Math.floor((pay - serit * S) / satir))), y = 0;
    E.forEach(function(e){ e.y = y; e.h = e.serit ? S : boy; y += e.h; }); E.boy = y;
    if (!dokun.matches && y > pay) KAP.style.maxHeight = Math.max(360, pay + 54) + 'px';
    var h = '<div class="tk-bas tk-kose"></div>' + G.map(function(d){ var b = iso(d) === iso(BUGUN); return '<div class="tk-bas' + (b ? ' is-bugun' : '') + '"' + (b ? ' aria-current="date"' : '') + '><span class="sr-only">' + GN[gunNo(d)] + '</span><span aria-hidden="true">' + (gor === 'gun' ? GN[gunNo(d)] : GK[gunNo(d)]) + '</span><small>' + d.getDate() + ' ' + AY[d.getMonth()].slice(0, 3) + (b ? ' · Bugün' : '') + '</small></div>'; }).join('');
    h += '<div class="tk-saatler" style="height:' + y + 'px">' + E.map(function(e){ return e.serit ? '' : '<span style="top:' + e.y + 'px">' + saat(e.a) + (e.tam ? '<button type="button" data-tk-daralt="' + e.a / 60 + '" aria-label="Boş saatleri daralt" title="Daralt"><i class="fa-solid fa-chevron-up" aria-hidden="true"></i></button>' : '') + '</span>'; }).join('') + '</div>';
    G.forEach(function(d){
      var g = gunNo(d), k = kapali(d), ad = GN[g] + ' ' + d.getDate() + ' ' + AY[d.getMonth()];
      h += '<div class="tk-gun' + (k ? ' is-izin' : '') + (iso(d) === iso(BUGUN) ? ' is-bugun' : '') + '" role="group" aria-label="' + ad + (k ? ' · ' + esc(k.ad) : '') + '" style="height:' + y + 'px">';
      E.forEach(function(e){ if (!e.serit) h += '<i class="tk-cizgi" style="top:' + e.y + 'px"></i>'; });
      if (k) h += '<span class="tk-izin">İzin<small>' + esc(k.ad) + '</small></span>';
      bos(d).forEach(function(p){ /* açık aralık saat başlarından bölünür: her parça dokunulabilir */
        for (var a = p[0]; a < p[1];) { var b = Math.min(p[1], (Math.floor(a / 60) + 1) * 60), ya = yer(E, a), yb = yer(E, b); if (b - a >= 15) h += '<button type="button" class="tk-bos" data-tur="' + p[2] + '" data-tarih="' + iso(d) + '" data-bas="' + saat(a) + '" data-bit="' + saat(b) + '" style="top:' + (ya + 1.5) + 'px;height:' + (yb - ya - 3) + 'px" aria-label="' + ad + ' ' + saat(a) + '–' + saat(b) + ' · ' + TUR[p[2]] + ', ' + SOZ + ' planla">' + (yb - ya >= 18 ? TUR[p[2]] : '') + '</button>'; a = b; } });
      var L = seanslar(d), serbest = []; L.forEach(function(s){ var i = 0; while (serbest[i] > dk(s.bas)) i++; serbest[i] = dk(s.bit); s._k = i; });
      L.forEach(function(s){ var ya = yer(E, dk(s.bas)), yb = yer(E, dk(s.bit)), n = L.filter(function(x){ return dk(x.bas) < dk(s.bit) && dk(x.bit) > dk(s.bas); }).reduce(function(m, x){ return Math.max(m, x._k + 1); }, 1);
        h += '<a class="tk-seans' + (s.durum === 'onay-bekliyor' ? ' is-onay' : '') + (yb - ya < 34 ? ' is-kisa' : '') + '" href="' + DETAY + '?id=' + s.id + '" style="top:' + (ya + 1.5) + 'px;height:' + (yb - ya - 3) + 'px;left:calc(3px + ' + s._k * 100 / n + '%);width:calc(' + 100 / n + '% - 6px)" title="' + s.bas + '–' + s.bit + ' · ' + esc(s.ad) + '" aria-label="' + ad + ' ' + s.bas + '–' + s.bit + ' · ' + esc(s.ad) + (s.durum === 'onay-bekliyor' ? ' · Onay bekliyor' : '') + ', aç"><b>' + esc(s.ad) + '</b><span>' + s.bas + '–' + s.bit + '</span></a>'; });
      h += '</div>';
    });
    E.forEach(function(e){ if (e.serit) h += '<button type="button" class="tk-serit" data-tk-ac="' + e.a / 60 + '-' + e.b / 60 + '" style="top:' + e.y + 'px;height:' + e.h + 'px"><span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>' + saat(e.a) + '–' + saat(e.b) + ' kapalı</span></button>'; });
    IZ.className = 'tk-izgara is-' + gor; IZ.style.setProperty('--tk-gun', G.length); IZ.innerHTML = h;
  }

  /* ---- ay: pazartesiden başlayan tam haftalar; komşu ayın günleri soluk ---- */
  function boslukVar(d){ return bos(d).some(function(p){ return p[1] - p[0] >= 15; }); }
  function ayCiz(){
    var a = ayBas(), ilk = ekle(a, -gunNo(a)), son = donem()[1], hafta = Math.ceil((gunNo(a) + son.getDate()) / 7), mini = dar.matches, h = '', i;
    KAP.style.maxHeight = ''; var ust = KAP.getBoundingClientRect().top + window.scrollY, pay = window.innerHeight - ust - 30 - 24, boy = mini ? 52 : Math.max(76, Math.min(130, Math.floor(pay / hafta))), sig = Math.max(1, Math.floor((boy - 30) / 21));
    h += GK.map(function(k, n){ return '<div class="tk-bas" role="columnheader"><span class="sr-only">' + GN[n] + '</span><span aria-hidden="true">' + k + '</span></div>'; }).join('');
    for (i = 0; i < hafta * 7; i++) {
      var d = ekle(ilk, i), t = iso(d), L = seanslar(d), k = kapali(d), dis = d.getMonth() !== a.getMonth(), bg = t === iso(BUGUN), secili = mini && t === iso(gun), ad = d.getDate() + ' ' + AY[d.getMonth()] + ' ' + GN[gunNo(d)];
      var oz = (L.length ? L.length + ' ' + SOZ : k ? 'İzin, ' + k.ad : SOZ + ' yok') + (bg ? ', bugün' : ''), goster = L.length > sig ? L.slice(0, Math.max(0, sig - 1)) : L;
      h += '<div class="tk-hucre' + (dis ? ' is-dis' : '') + (bg ? ' is-bugun' : '') + (secili ? ' is-sec' : '') + (k ? ' is-izin' : '') + '" data-tk-gun="' + t + '" style="height:' + boy + 'px">';
      h += '<button type="button" class="tk-no" data-tk-gunac="' + t + '"' + (bg ? ' aria-current="date"' : '') + (mini ? ' aria-pressed="' + secili + '"' : '') + ' aria-label="' + esc(ad + ' · ' + oz) + (mini ? '' : ' · günü aç') + '">' + d.getDate() + (mini && L.length ? '<span class="tk-noktalar" aria-hidden="true">' + L.slice(0, 3).map(function(s){ return '<i' + (s.durum === 'onay-bekliyor' ? ' class="is-onay"' : '') + '></i>'; }).join('') + '</span>' : '') + '</button>';
      if (!mini) {
        if (k) h += '<span class="tk-ay-izin" title="' + esc(k.ad) + '">İzin · ' + esc(k.ad) + '</span>';
        h += goster.map(function(s){ return '<a class="tk-ay-seans' + (s.durum === 'onay-bekliyor' ? ' is-onay' : '') + '" href="' + DETAY + '?id=' + s.id + '" title="' + s.bas + '–' + s.bit + ' · ' + esc(s.ad) + '" aria-label="' + ad + ' ' + s.bas + '–' + s.bit + ' · ' + esc(s.ad) + (s.durum === 'onay-bekliyor' ? ' · Onay bekliyor' : '') + ', aç"><b>' + s.bas + '</b><span>' + esc(s.ad) + '</span></a>'; }).join('');
        if (goster.length < L.length) h += '<button type="button" class="tk-daha" data-tk-gunac="' + t + '" aria-label="' + ad + ': ' + (L.length - goster.length) + ' ' + SOZ + ' daha, günü aç">+' + (L.length - goster.length) + ' daha</button>';
        if (!L.length && boslukVar(d)) h += '<button type="button" class="tk-ekle" data-tk-planla="' + t + '" aria-label="' + ad + ' · ' + SOZ + ' planla"><i class="fa-solid fa-plus" aria-hidden="true"></i>Planla</button>';
      }
      h += '</div>';
    }
    if (mini) {
      var G = seanslar(gun), kg = kapali(gun);
      h += '<section class="tk-gunluk" aria-live="polite"><div class="tk-gunluk-bas"><h3>' + gun.getDate() + ' ' + AY[gun.getMonth()] + ', ' + GN[gunNo(gun)] + '</h3><button type="button" class="btn btn-ghost btn-sm" data-tk-gungor>Günü Aç</button></div>';
      h += G.map(function(s){ return '<a class="tk-gunluk-oge" href="' + DETAY + '?id=' + s.id + '"><b>' + s.bas + '–' + s.bit + '</b><span>' + esc(s.ad) + '<small>' + (s.yer === 'yuz-yuze' ? 'Yüz yüze' : 'Online') + '</small></span>' + (s.durum === 'onay-bekliyor' ? '<em class="pstat wait">Onay bekliyor</em>' : '') + '</a>'; }).join('') || '<p>' + (kg ? 'İzin · ' + esc(kg.ad) : 'Bu gün ' + SOZ + ' yok.') + '</p>';
      if (boslukVar(gun)) h += '<button type="button" class="btn btn-acc btn-sm" data-tk-planla="' + iso(gun) + '"><i class="fa-solid fa-calendar-plus" aria-hidden="true"></i>' + (SOZ === 'seans' ? 'Seans Planla' : 'Randevu Oluştur') + '</button>';
      h += '</section>';
    }
    IZ.className = 'tk-izgara is-ay'; IZ.innerHTML = h;
  }
  function izgaraCiz(){ if (gor === 'ay') ayCiz(); else izgara(); }

  function baslik(){
    if (gor === 'ay') return AY[gun.getMonth()] + ' ' + gun.getFullYear();
    var a = donem()[0], b = donem()[1];
    if (gor === 'gun') return a.getDate() + ' ' + AY[a.getMonth()] + ' ' + a.getFullYear() + ', ' + GN[gunNo(a)];
    return a.getDate() + (a.getMonth() === b.getMonth() ? '' : ' ' + AY[a.getMonth()] + (a.getFullYear() === b.getFullYear() ? '' : ' ' + a.getFullYear())) + ' – ' + b.getDate() + ' ' + AY[b.getMonth()] + ' ' + b.getFullYear();
  }
  function yaz(s, v){ var e = $('[data-tk-say="' + s + '"]'); if (e) e.textContent = v; }
  /* boş saat: Müsaitlik ile aynı kural (kbTakvim.bosKutular); seansın değdiği kutu ve artan dakika sayılmaz */
  function bosKutu(d){ var T = window.kbTakvim; return T && T.bosKutular ? T.bosKutular(iso(d)).map(function(x){ return [dk(x.bas), dk(x.bit), x.tur]; }) : bos(d); }
  function sayaclar(){
    var D = donem(), n = 0, yz = 0, t = 0, on = 0, yy = 0;
    for (var d = D[0]; iso(d) <= iso(D[1]); d = ekle(d, 1)) { seanslar(d).forEach(function(s){ n++; if (s.yer === 'yuz-yuze') yz++; }); bosKutu(d).forEach(function(p){ var s = (p[1] - p[0]) / 60; t += s; if (p[2] !== 'yuz') on += s; if (p[2] !== 'online') yy += s; }); }
    yaz('seans', n); yaz('bos', sayi(t)); yaz('online', sayi(on)); yaz('yuz', sayi(yy)); yaz('alt', n ? (n - yz) + ' online · ' + yz + ' yüz yüze' : 'Bu dönemde ' + SOZ + ' yok');
  }
  function liste(){
    var L = $('#liste [data-liste]'), D = donem(), a = iso(D[0]), b = iso(D[1]);
    if (L && L._kbGez) { $$('tr[data-gunu]', L).forEach(function(r){ r.dataset.ay = r.dataset.gunu.slice(0, 7); }); L._kbGez('ay', gor === 'ay' ? a.slice(0, 7) : ''); L._kbGez('hafta', gor === 'ay' ? '' : iso(pzt())); L._kbGez('gunu', gor === 'gun' ? a : ''); return; }
    var n = 0; $$('#liste [data-hf-tarih]').forEach(function(r){ var ic = r.dataset.hfTarih >= a && r.dataset.hfTarih <= b; r.hidden = !ic; if (ic) n++; });
    var bo = $('#liste [data-hf-bos]'); if (bo) { bo.hidden = !!n; bo.previousElementSibling.hidden = !n; }
  }
  function sekme(){ var s = $('.sa-form-tabs .sa-form-tab.is-on', T); return s ? s.getAttribute('data-panel') : 'takvim'; }
  function adres(){ /* geçmişe kayıt eklemez: geri tuşu önceki sayfaya gider, sayfaya dönünce aynı dönem açılır */
    var u = new URL(location.href), s = sekme(); function koy(k, v, v0){ if (v === v0) u.searchParams.delete(k); else u.searchParams.set(k, v); }
    koy('sekme', s, 'takvim'); koy('gorunum', gor, VARSAYILAN); koy('tarih', iso(gun), iso(ACILIS)); if (u.href !== location.href) try { history.replaceState(history.state, '', u); } catch (e) {}
  }
  function ciz(){
    $('[data-tk-ad]', T).textContent = baslik(); $$('[data-tk-gorunum]', T).forEach(function(x){ var on = x.getAttribute('data-tk-gorunum') === gor; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (!KAP.closest('.sa-form-panel').hidden) izgaraCiz(); sayaclar(); liste();
  }
  function git(n){ gun = !n ? BUGUN : gor === 'ay' ? new Date(gun.getFullYear(), gun.getMonth() + n, Math.min(gun.getDate(), new Date(gun.getFullYear(), gun.getMonth() + n + 1, 0).getDate())) : ekle(gun, gor === 'gun' ? n : 7 * n); ciz(); adres(); }

  /* ayda boş güne dokununca: o günün ilk açık saati; form tarih ve saat dolu gelir */
  function gunPlanla(t){ var p = bos(tarih(t)).filter(function(x){ return x[1] - x[0] >= 15; })[0]; if (p) planla({ dataset: { tarih: t, bas: saat(p[0]), bit: saat(Math.min(p[1], p[0] + 60)), tur: p[2] } }); }
  function gunAc(t){ gun = tarih(t); if (!dar.matches || gor !== 'ay') gor = 'gun'; ciz(); adres(); }
  /* boş saate dokununca: seans formu sayfası ya da sayfadaki randevu penceresi, tarih ve saat dolu gelir */
  function planla(b){
    var t = b.dataset.tarih, s = b.dataset.bas, e = b.dataset.bit, tur = b.dataset.tur;
    if (!document.getElementById('ceSeans')) { location.href = DETAY + '?yeni=1&tarih=' + t + '&saat=' + s + '&bit=' + e + (tur === 'yuz' ? '&yer=yuz-yuze' : ''); return; }
    $('.ph-actions [data-ce-ac="ceSeans"]').click();
    setTimeout(function(){
      var K = $('.kb-cekmece.open, .kb-pencere.open'); if (!K) return;
      function koy(ad, deger, yazi){ var el = $('[data-ce-ad="' + ad + '"]', K); if (!el) return; if ('value' in el) { try { el.value = deger; } catch (x) {} } el.dataset.deger = deger; var y = $('.kt-deger', el); if (y) y.textContent = yazi; el.classList.add('is-dolu'); }
      koy('tarih', t, t.split('-').reverse().join('.')); koy('saat', s.replace('.', ':'), s); koy('bit', e.replace('.', ':'), e);
      var r = $('input[value="' + (tur === 'yuz' ? 'yuz_yuze' : 'online') + '"]', K); if (r) r.checked = true;
    }, 60);
  }
  T.addEventListener('click', function(e){
    var b;
    if ((b = e.target.closest('[data-tk-git]'))) git(+b.getAttribute('data-tk-git'));
    else if ((b = e.target.closest('[data-tk-gorunum]'))) { gor = b.getAttribute('data-tk-gorunum'); ciz(); adres(); }
    else if ((b = e.target.closest('[data-tk-ac]'))) { var p = b.getAttribute('data-tk-ac').split('-'); for (var i = +p[0]; i < +p[1]; i++) acik[i] = 1; izgara(); }
    else if ((b = e.target.closest('[data-tk-daralt]'))) { acik = {}; izgara(); }
    else if ((b = e.target.closest('.tk-bos'))) planla(b);
    else if ((b = e.target.closest('[data-tk-planla]'))) gunPlanla(b.getAttribute('data-tk-planla'));
    else if ((b = e.target.closest('[data-tk-gunac]'))) gunAc(b.getAttribute('data-tk-gunac'));
    else if (e.target.closest('[data-tk-gungor]')) { gor = 'gun'; ciz(); adres(); }
    else if (!e.target.closest('a') && (b = e.target.closest('[data-tk-gun]'))) { var t = b.getAttribute('data-tk-gun'); if (!dar.matches && $('[data-tk-planla]', b)) gunPlanla(t); else gunAc(t); }
  });
  document.addEventListener('click', function(e){
    if (!e.target.closest) return;
    if (e.target.closest('[data-tk] .sa-form-tabs .sa-form-tab')) { if (sekme() === 'takvim') izgaraCiz(); adres(); }
    else if (e.target.closest('#liste [data-suz-temizle]')) setTimeout(liste, 0);
  });

  /* ---- Onay ve Talepler: sekmedeki sayı bekleyen satır kadardır; karar verilince takvim de değişir ---- */
  var ONAY = $('#onay .act-list', T), KAYIT = {}; function kayitAl(){ KAYIT = {}; VERI.seans.forEach(function(s){ KAYIT[s.id] = { durum: s.durum, bas: s.bas, bit: s.bit }; }); } kayitAl();
  function idsi(r){ var a = $('a[href*="id="]', r), m = a && /[?&]id=([^&]+)/.exec(a.getAttribute('href')); return m && m[1]; }
  function onaySay(){
    var n = $$('.act-row', ONAY).filter(function(r){ return !r.hidden && $('.row-acts:not([hidden])', r); }).length, s = $('[data-tk-onay-say]', T), bo = $('[data-tk-onay-bos]', T);
    s.textContent = n; s.hidden = !n; if (bo) bo.hidden = !!$$('.act-row:not([hidden])', ONAY).length;
  }
  var sonKarar = {}, satirlar = ONAY ? $$('.act-row', ONAY).map(function(r){ return { r: r, id: idsi(r), talep: r.getAttribute('data-tk-talep') }; }) : [];
  if (ONAY) {
    ONAY.addEventListener('click', function(e){ var b = e.target.closest('.row-acts .btn'); if (b) sonKarar[idsi(b.closest('.act-row'))] = b.classList.contains('danger') ? 'ret' : 'kabul'; }, true);
    var esle = function(){
      satirlar.forEach(function(x){
        var s = VERI.seans.filter(function(v){ return v.id === x.id; })[0], k = KAYIT[x.id], acts = $('.row-acts', x.r), bitti = !x.r.isConnected || x.r.hidden || (acts && acts.hidden), kr = bitti && sonKarar[x.id]; if (!s) return;
        s.durum = k.durum; s.bas = k.bas; s.bit = k.bit;
        if (kr && x.talep) { if (kr === 'kabul') { s.bas = x.talep.split('-')[0]; s.bit = x.talep.split('-')[1]; } } else if (kr) s.durum = kr === 'kabul' ? 'planlandi' : 'iptal-edildi';
      });
      onaySay(); ciz();
    };
    new MutationObserver(esle).observe(ONAY, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    onaySay();
  }
  /* müsaitlik ya da seans başka sekmede değişince takvim de yenilenir */
  if (ORTAK) document.addEventListener('kb-takvim', function(){ VERI = ORTAK(); kayitAl(); if (esle) esle(); else ciz(); });
  var bekle; window.addEventListener('resize', function(){ clearTimeout(bekle); bekle = setTimeout(function(){ if (sekme() === 'takvim') izgaraCiz(); }, 120); });
  setTimeout(function(){ ciz(); adres(); }, 0);
  window.addEventListener('load', function(){ if (sekme() === 'takvim') izgaraCiz(); }); /* yazı tipi gelince üst yükseklik değişebilir */
})();
