/* Haftalık check-in · liste ve ayrıntı (antrenör ve diyetisyen panelinde birebir aynı dosya; fark yalnız check-in-veri.js)
   Siteden gelen kayıtlar dis.js içindeki ciOrtak'tan okunur, örnek kayıtlarla birleşir. Aynı haftada siteden gelen kayıt örneğin yerine geçer. */
(function(){
  'use strict';
  var V = window.CI_VERI, O = window.ciOrtak; if (!V || !O) return;
  var A = V.ayar, K = {}, Q = new URLSearchParams(location.search), OLCU = [['bel', 'Bel'], ['kalca', 'Kalça'], ['gogus', 'Göğüs'], ['kol', 'Kol'], ['bacak', 'Üst bacak']].concat(A.yag ? [['yag', 'Yağ oranı']] : []), HIS = { iyi: 'İyi', orta: 'Orta', zor: 'Zor' };
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(t){ return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function tr(n){ return String(n).replace('.', ','); }
  function tarih(iso, saat){ var d = new Date(iso), o = { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' }; if (saat) { o.hour = '2-digit'; o.minute = '2-digit'; } return d.toLocaleString('tr-TR', o).replace(',', '').replace(':', '.'); }
  function kimlik(kisi, h){ return kisi + '-' + h.h; }
  function birlestir(){
    var L = O.kayitlar(); K = {};
    Object.keys(V.kisiler).forEach(function(k){ var x = V.kisiler[k]; K[k] = { ad: x.ad, tam: x.tam, program: x.program, haftalar: x.haftalar.map(function(h, n){ var y = {}; for (var a in h) y[a] = h[a]; y.son = n === x.haftalar.length - 1; return y; }) }; });
    L.slice().sort(function(a, b){ return a.gonderim < b.gonderim ? -1 : 1; }).forEach(function(k){
      var n = O.kacinci(k.danisan, k.hafta, L); if (n < 1) return; var P = K[k.danisan] || (K[k.danisan] = { ad: k.ad, tam: k.ad, program: '—', haftalar: [], yeni: 1 }), y = {}; for (var a in k) y[a] = k[a]; y.h = n; y.kayit = k.id;
      /* panelde yanıtlanan örnek kayıt: form örnekteki gibi, yalnız yanıt depodan */
      var or = /^ornek-/.test(k.id) && P.haftalar.filter(function(h){ return h.h === n; })[0]; if (or) { or.yanit = k.yanit; or.durum = k.durum; return; }
      P.haftalar = P.haftalar.filter(function(h){ return h.h !== n; }).concat(y).sort(function(a, b){ return a.h - b.h; }); });
  }
  function pstat(d){ var x = A.durum[d]; return '<span class="pstat ' + x[0] + '">' + x[1] + '</span>'; }
  function sonu(kisi){ var H = K[kisi].haftalar; return H[H.length - 1]; }
  function kisaAgri(t){ return t.split(',')[0].toLocaleLowerCase('tr'); }
  /* programı durmuş danışanın eski check-in'i ortalamaya girmez */
  function aktif(k){ var x = V.kisiler[k]; return !x || /^yanit/.test(x.haftalar[x.haftalar.length - 1].durum); }
  function agrili(h){ return !!(h.agri && h.agri.var); }
  birlestir();

  /* ---------------- liste ---------------- */
  var L = $('[data-ci-liste]');
  if (L) {
    var y0 = Q.get('yanitla'); if (y0 && K[y0]) { location.replace('check-in-detay.html?id=' + kimlik(y0, sonu(y0)) + '&yanitla=1'); return; }
    var govde = $('tbody[data-satirlar]', L), ILK = {}, EK = {}, sutun = $$('thead th', L).map(function(t){ return t.textContent.trim(); });
    $$('tr[data-satir]', govde).forEach(function(r){ ILK[r.getAttribute('data-satir')] = r; });
    var ornekSatir = Object.keys(ILK).map(function(k){ return ILK[k]; })[0];
    var yazHucre = function(r, ad, v){ var td = r.cells[sutun.indexOf(ad)], e = td && (td.querySelector('.kb-kisa, .kb-tarih') || td); if (e) { e.textContent = v; if (e.title) e.title = v; } };
    var doldur = function(r, kisi, h, anaSatir){
      var P = K[kisi], id = kimlik(kisi, h), u = 'check-in-detay.html?id=' + id, x = A.durum[h.durum], gun = tarih(h.gonderim), o = { 'data-satir': anaSatir ? kisi : id, 'data-kisi': kisi, 'data-durum': h.durum, 'data-hafta': h.h + '-hafta', 'data-baslik': P.ad, 'data-href': u,
        'data-ara': [P.tam, P.ad, h.h + '. hafta', h.enerji + ' / 5', '%' + h.uyum, h.not, gun, x[1]].join(' '), 'data-agri': agrili(h) ? 'var' : 'yok', 'data-is': [h.durum === 'yanit-bekliyor' ? 'bekliyor' : '', agrili(h) ? 'agri' : ''].filter(Boolean).join('|'), 'data-danisan': kisi };
      Object.keys(o).forEach(function(a){ r.setAttribute(a, o[a]); });
      var ad = $('.rcp-name', r); ad.textContent = P.ad; ad.title = P.ad; $('.rcp-by, td.kb-ana .kb-alt-not', r).textContent = h.h + '. hafta'; var hf = $('.dk-harf', r); if (hf) hf.textContent = P.tam.split(' ').map(function(t){ return t.charAt(0); }).join('').slice(0, 2);
      var kt = $('.kb-onay-kutu', r); if (kt) kt.setAttribute('aria-label', 'Seç: ' + P.ad + ', ' + h.h + '. hafta');
      yazHucre(r, 'Enerji', h.enerji + ' / 5'); yazHucre(r, 'Uyum', '%' + h.uyum); yazHucre(r, 'Not', h.not || '—'); yazHucre(r, 'Tarih', gun); var p = $('.pstat', r); p.className = 'pstat ' + x[0]; p.textContent = x[1];
      var b = $$('.row-acts a', r); b[0].href = u; b[1].href = u + '&yanitla=1'; b[2].href = 'danisan.html?id=' + kisi;
    };
    var liste = function(){
      birlestir(); var S = [];
      Object.keys(K).forEach(function(k){ var H = K[k].haftalar.filter(function(h){ return h.kayit || h.son; }); H.forEach(function(h, n){ S.push({ k: k, h: h, ana: n === H.length - 1 }); }); });
      /* siteden gelen ve yanıt bekleyen en üstte, sonra yeniden eskiye */
      function ust(s){ return s.h.kayit && s.h.durum === 'yanit-bekliyor' ? 1 : 0; }
      S.sort(function(a, b){ return ust(b) - ust(a) || (a.h.gonderim.slice(0, 10) < b.h.gonderim.slice(0, 10) ? 1 : a.h.gonderim.slice(0, 10) > b.h.gonderim.slice(0, 10) ? -1 : 0); });
      var R = S.map(function(s){
        var r = s.ana && ILK[s.k], id = kimlik(s.k, s.h);
        if (!r) { r = EK[id]; if (!r) { r = EK[id] = ornekSatir.cloneNode(true); var kt = $('.kb-onay-kutu', r); if (kt) kt.checked = false; r.addEventListener('click', function(e){ if (!e.target.closest('a,button,input,label,.row-acts')) location.href = this.getAttribute('data-href'); }); } }
        doldur(r, s.k, s.h, s.ana); return r; });
      $$('tr[data-satir]', govde).forEach(function(r){ if (R.indexOf(r) < 0) r.remove(); }); R.forEach(function(r, n){ if (govde.children[n] !== r) govde.insertBefore(r, govde.children[n] || null); });
      var bek = S.filter(function(s){ return s.h.durum === 'yanit-bekliyor'; }).length, ag = S.filter(function(s){ return agrili(s.h); }), son = S.filter(function(s){ return s.ana && (s.h.kayit || aktif(s.k)); }).map(function(s){ return s.h.enerji; });
      $('[data-ci-bekleyen]').textContent = bek; $('[data-ci-agri]').textContent = ag.length; $('[data-ci-agri-alt]').textContent = ag.length ? ag.length > 1 ? ag.length + ' danışan' : K[ag[0].k].ad + (ag[0].h.agri.yer ? ' · ' + kisaAgri(ag[0].h.agri.yer) : '') : 'Bildirim yok';
      $('[data-ci-enerji]').textContent = son.length ? (son.reduce(function(a, b){ return a + b; }, 0) / son.length).toFixed(1).replace('.', ',') + ' / 5' : '—';
      $$('[data-suz="hafta"] button[data-deger]', L).forEach(function(b){ var d = b.getAttribute('data-deger'); if (d) b.hidden = !S.some(function(s){ return s.h.h + '-hafta' === d; }); });
      L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
    };
    window.addEventListener('load', liste); document.addEventListener('ci-degisti', liste);
    /* üç nokta: bağlantı, menünün açıldığı satırdaki danışana gider */
    var bagla = function(e){ var a = e.target.closest && e.target.closest('[data-ci-git]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (r) a.href = a.getAttribute('data-ci-git').replace('{id}', encodeURIComponent(r.getAttribute('data-kisi'))); };
    document.addEventListener('pointerdown', bagla, true); document.addEventListener('focusin', bagla, true); document.addEventListener('click', bagla, true);
    return;
  }

  /* ---------------- ayrıntı ---------------- */
  var M = $('#ciDetay'); if (!M) return;
  var id = Q.get('id') || '', kisi = null, i = -1, P, H, h, o, ID, BASLIK = document.title.slice(document.title.indexOf(' · ')), duzenle = false;
  if (!id) { kisi = Object.keys(K).filter(function(k){ return sonu(k).durum === 'yanit-bekliyor'; })[0] || Object.keys(K)[0]; id = kimlik(kisi, sonu(kisi)); }
  if (K[id]) id = kimlik(id, sonu(id));
  function bul(){ kisi = null; Object.keys(K).forEach(function(k){ K[k].haftalar.forEach(function(x, n){ if (id === kimlik(k, x) || (x.kayit && id === x.kayit)) { kisi = k; i = n; } }); }); if (!kisi) return false; P = K[kisi]; H = P.haftalar; h = H[i]; o = H[i - 1]; ID = kimlik(kisi, h); id = ID; return true; }
  function adres(n){ return 'check-in-detay.html?id=' + kimlik(kisi, H[n]); }
  function fark(y, e, birim){ /* bir önceki haftaya göre; iyi ya da kötü diye renklenmez, hedefe göre değişir */
    if (e == null || y == null) return ''; var d = Math.round((y - e) * 10) / 10; if (!d) return 'Değişmedi'; return (d > 0 ? '+' : '−') + tr(Math.abs(d)) + (birim || ''); }

  function form(){
    document.title = P.ad + ' · ' + h.h + '. hafta check-in' + BASLIK;
    $('.ph-sub').textContent = P.ad + ' · ' + h.h + '. hafta · ' + tarih(h.gonderim);
    $$('a[data-ci-kisi]').forEach(function(a){ a.href = a.getAttribute('data-ci-kisi').replace('{id}', kisi); });
    /* geçmiş check-in'ler arasında önceki / sonraki */
    $('#ciGez').innerHTML = [[i - 1, 'Önceki', 'fa-chevron-left'], [i + 1, 'Sonraki', 'fa-chevron-right']].map(function(g, s){
      var var_ = !!H[g[0]], ic = s ? '<span>' + g[1] + '</span>' + ik(g[2]) : ik(g[2]) + '<span>' + g[1] + '</span>', ad = g[1] + ' check-in' + (var_ ? ': ' + H[g[0]].h + '. hafta' : ' yok');
      return var_ ? '<a class="btn btn-ghost btn-sm" data-ci-yon="' + (s ? 'sonraki' : 'onceki') + '" href="' + adres(g[0]) + '" title="' + ad + '" aria-label="' + ad + '">' + ic + '</a>' : '<button type="button" class="btn btn-ghost btn-sm" disabled title="' + ad + '" aria-label="' + ad + '">' + ic + '</button>';
    }).join('');
    $('#ciHafta').textContent = h.h + '. hafta';

    /* genel durum */
    var G = [['Kilo', tr(h.kilo) + ' kg', o && fark(h.kilo, o.kilo, ' kg')], ['Uyku', tr(h.uyku) + ' saat', o && fark(h.uyku, o.uyku, ' saat')], ['Enerji', h.enerji + ' / 5', o && fark(h.enerji, o.enerji)], [A.uyum, '%' + h.uyum, o && fark(h.uyum, o.uyum, ' puan')]];
    if (h.su != null) G.push(['Günlük su', tr(h.su) + ' litre', o && fark(h.su, o.su, ' litre')]);
    if (h.his) G.push(['Haftası nasıl geçti', HIS[h.his], '']);
    if (h.agri) G.push([A.agri, h.agri.var ? h.agri.yer ? h.agri.yer.charAt(0).toLocaleUpperCase('tr') + h.agri.yer.slice(1) : 'Var' : 'Yok', '']);
    $('#ciGenel').innerHTML = G.map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + (x[0] === A.agri && h.agri.var ? '<span class="pstat wait">' + esc(x[1]) + '</span>' : esc(x[1])) + (x[2] ? '<small class="ci-fark">' + x[2] + '</small>' : '') + '</dd></div>'; }).join('');
    $('#ciGenelNot').textContent = o ? 'Küçük yazı, ' + o.h + '. haftaya göre değişimi gösterir.' : 'İlk check-in; karşılaştırma gelecek hafta başlar.';
    $('#ciNot').textContent = h.not || 'Not yazılmadı.';

    /* ölçüler: gelmeyen değer "—" */
    function d(a, v){ return v == null ? '—' : a === 'yag' ? '%' + tr(v) : tr(v) + ' cm'; }
    function br(a){ return a === 'yag' ? ' puan' : ' cm'; }
    $('#ciOlcuBas').innerHTML = '<tr><th scope="col">Ölçü</th>' + (o ? '<th scope="col">' + o.h + '. hafta</th>' : '') + '<th scope="col">' + h.h + '. hafta</th>' + (o ? '<th scope="col">Değişim</th>' : '') + (i > 1 ? '<th scope="col" class="ci-ilk">' + H[0].h + '. haftadan beri</th>' : '') + '</tr>';
    $('#ciOlcu').innerHTML = OLCU.map(function(a){ var y = h.olcu[a[0]], e = o && o.olcu[a[0]]; return '<tr><th scope="row">' + a[1] + '</th>' + (o ? '<td>' + d(a[0], e) + '</td>' : '') + '<td><b>' + d(a[0], y) + '</b></td>' + (o ? '<td>' + (fark(y, e, br(a[0])) || '—') + '</td>' : '') + (i > 1 ? '<td class="ci-ilk">' + (fark(y, H[0].olcu[a[0]], br(a[0])) || '—') + '</td>' : '') + '</tr>'; }).join('');

    $('#ciFoto').innerHTML = POZ.map(function(p, n){
      var bos = !foto(h, p) && !foto(o, p), ic = '<span class="ci-poz-ad">' + p[1] + (bos ? '' : ik('fa-expand')) + '</span><span class="ci-cift">' + cift(p) + '</span>';
      return bos ? '<div class="ci-poz">' + ic + '</div>' : '<button type="button" class="ci-poz" data-ci-foto="' + n + '" title="Büyüt" aria-label="' + p[1] + ' fotoğrafları büyüt">' + ic + '</button>';
    }).join('');
  }

  /* fotoğraflar: aynı açı, önceki ve bu check-in yan yana (örnek kayıtlarda çizim; gerçek kişi yok) */
  var POZ = [['on', 'Ön'], ['yan', 'Yan'], ['arka', 'Arka']];
  function foto(hf, p){ var f = hf && hf.foto.filter(function(x){ return x.aci === p[0]; })[0]; return f ? f.url : ''; }
  function kare(hf, p, yazi){
    var u = foto(hf, p);
    return '<figure class="ci-foto">' + (u ? '<img src="' + esc(u) + '" alt="' + esc(p[1] + ' fotoğraf, ' + hf.h + '. hafta' + (hf.kayit ? '' : ' (örnek)')) + '">' : '<span class="ci-foto-bos">' + ik(hf ? 'fa-image' : 'fa-flag') + (hf ? 'Gönderilmedi' : 'İlk check-in') + '</span>') + '<figcaption>' + yazi + '</figcaption></figure>';
  }
  function cift(p){ return kare(o, p, o ? o.h + '. hafta' : 'Önceki') + kare(h, p, h.h + '. hafta'); }
  M.addEventListener('click', function(e){ var b = e.target.closest('[data-ci-foto]'); if (!b || !window.kbAc) return; var p = POZ[+b.getAttribute('data-ci-foto')];
    window.kbAc('ciFotoBuyuk', 'pencere', function(k){ $('.kb-kap-bas h2', k).textContent = p[1] + ' · ' + P.ad; $('.ci-cift', k).innerHTML = cift(p); }); });

  /* grafikler: kilo ve uyum ayrı ölçekte, iki küçük grafik (ortak .kb-cizgi) */
  function grafik(kap, ad, deger, biri, taban, pay, sonra){
    var D = H.map(deger), bu = deger(h), ilk = D[0], kutu = $(kap), tv = function(v){ return biri === '%' ? '%' + v : tr(v) + ' ' + biri; };
    $('.ci-g-deger', kutu).textContent = tv(bu); $('.ci-g-fark', kutu).textContent = i ? H[0].h + '. haftadan beri ' + fark(bu, ilk, sonra).toLocaleLowerCase('tr') : 'Başlangıç';
    var c = $('.ci-g-cizim', kutu);
    if (H.length < 2) { c.innerHTML = '<p class="ci-g-bos">Grafik ikinci check-in’le başlar.</p>'; return; }
    var mx = Math.max.apply(null, D), t = taban ? Math.floor(Math.min.apply(null, D) - .5) : 0;
    c.innerHTML = '<div class="kb-cizgi" data-ad="' + ad + '" data-degerler="' + D.map(function(v){ return Math.round((v - t) * 10) / 10; }).join(',') + '" data-etiketler="' + H.map(function(x){ return x.h + '.'; }).join(',') + '" data-y-eksen data-x-seyrek data-uc-nokta="yok"' + (taban ? ' data-dolgu="yok"' : '') + (pay ? ' data-ust-pay="' + (pay / mx) + '"' : '') + '></div>';
    if (window.kbKur) window.kbKur(c);
    var g = $('.kb-cizgi', c), svg = $('svg', g), tik = $$('.kc-y>span:not(.kc-y-olcu)', g); if (!svg) return;
    /* kilo ekseni sıfırdan değil, en düşük değerin altından başlar: etiketler gerçek kiloyu gösterir */
    tik.forEach(function(s){ var v = parseFloat(s.textContent.replace(',', '.')) + t; s.textContent = biri === '%' ? '%' + v : tr(Math.round(v * 10) / 10); });
    var ol = $('.kc-y-olcu', g); if (ol) ol.textContent = tik.reduce(function(a, s){ return s.textContent.length > a.length ? s.textContent : a; }, '');
    svg.setAttribute('aria-label', ad + ', haftalara göre: ' + D.map(function(v, n){ return H[n].h + '. hafta ' + tv(v); }).join(', '));
    /* her hafta bir nokta: üstünde değer yazar, dokununca o haftanın check-in’i açılır */
    var ust = tik.length ? Math.max.apply(null, tik.map(function(s){ return parseFloat(s.textContent.replace('%', '').replace(',', '.')); })) : mx, alan = $('.kc-cizim', g);
    D.forEach(function(v, n){ var a = document.createElement('a'); a.className = 'ci-nokta' + (n === i ? ' is-bu' : ''); a.href = adres(n); a.title = H[n].h + '. hafta · ' + tv(v); a.setAttribute('aria-label', a.title + (n === i ? ' (açık olan)' : '')); if (n === i) a.setAttribute('aria-current', 'page');
      a.style.left = ((8 + n * 584 / (D.length - 1)) / 600 * 100).toFixed(2) + '%'; a.style.top = ((152 - (v - t) / (ust - t) * 144) / 160 * 100).toFixed(2) + '%'; alan.appendChild(a); });
  }
  function grafikler(){ grafik('#ciKilo', 'Kilo', function(x){ return x.kilo; }, 'kg', true, 0, ' kg'); grafik('#ciUyum', A.uyum, function(x){ return x.uyum; }, '%', false, 100, ' puan'); }

  /* yanıt: kayıtta tek yanıt durur; gönderildikten sonra düzenlenebilir */
  var Y = $('#ciYanitM'), S = $('#ciHazir');
  function yaziAlani(v){ Y.value = v; Y.dispatchEvent(new Event('input', { bubbles: true })); }
  function taslak(v){ var d = O.oturum(), k = d[ID] || {}; if (v === undefined) return k.taslak || ''; k.taslak = v; if (!k.taslak) delete d[ID]; else d[ID] = k; try { sessionStorage.setItem('check-in-' + A.anahtar, JSON.stringify(d)); } catch (e) {} }
  function yanitYaz(y){
    if (h.kayit) return O.yanitla(h.kayit, y);
    var o = { id: 'ornek-' + ID, danisan: kisi, ad: P.tam, hafta: h.hafta, gonderim: h.gonderim, kilo: h.kilo, olcu: h.olcu, foto: [], uyku: h.uyku, enerji: h.enerji, uyum: h.uyum, not: h.not, durum: h.durum, yanit: null };
    ['su', 'his', 'agri'].forEach(function(a){ if (h[a] != null) o[a] = h[a]; }); return O.yanitla(o.id, y, o);
  }
  function ciz(){
    var x = A.durum[h.durum], y = h.yanit, yaz = !y || duzenle;
    $('#ciYazisma').innerHTML = y ? '<article class="kb-mesaj is-ekip"><header><b>' + esc(A.ben) + '</b><time>' + tarih(y.gonderim, 1) + '</time></header><p>' + esc(y.metin).replace(/\n/g, '<br>') + '</p></article>' : '';
    $('#ciYazisma').hidden = !y; $('#ciYanitForm').hidden = !yaz; $('#ciDuzenle').hidden = yaz; $('#ciVazgec').hidden = !(y && duzenle);
    $('#ciGonder span').textContent = y ? 'Yanıtı Güncelle' : 'Yanıtı Gönder'; $('#ciYanitla span').textContent = y ? 'Yanıtı Düzenle' : 'Yanıtla'; $('#ciYanitla i').className = 'fa-solid ' + (y ? 'fa-pen' : 'fa-reply');
    $('#ciDurum').innerHTML = [['Durum', pstat(h.durum)], ['Danışan', '<a class="kb-bag" href="danisan.html?id=' + kisi + '" title="Danışan Kartı">' + esc(P.ad) + '</a>'], [A.program, esc(P.program)], ['Gönderim', tarih(h.gonderim, 1)], ['Son yanıt', y ? tarih(y.gonderim, 1) : '—']].map(function(s){ return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('');
    var n = $('.side-card .status-dot'); n.title = x[1]; n.setAttribute('data-state', h.durum === 'yanitlandi' ? 'yayinda' : h.durum === 'yanit-bekliyor' ? 'zamanli' : 'taslak');
    $('#ciGecmis').innerHTML = H.map(function(g, k){ return '<a class="ci-gecmis' + (k === i ? ' is-bu' : '') + '" href="' + adres(k) + '"' + (k === i ? ' aria-current="page"' : '') + '><span><b>' + g.h + '. hafta</b><small>' + tarih(g.gonderim) + '</small></span>' + pstat(g.durum) + '</a>'; }).reverse().join('');
  }
  function hazirSifirla(){ S.dataset.deger = ''; S.classList.remove('is-dolu'); $('.ks-deger', S).textContent = S.dataset.bos; $$('.is-sec', S).forEach(function(b){ b.classList.remove('is-sec'); }); }
  function yanitaGit(){ if (h.yanit && !duzenle) { duzenle = true; ciz(); yaziAlani(h.yanit.metin); } $('#ciYanit').scrollIntoView({ block: 'center' }); Y.focus({ preventScroll: true }); }
  function hata(t){ var r = Y.closest('.frow'); $('.ferr span', r).textContent = t; r.classList.add('has-error'); Y.focus(); }
  S.addEventListener('kb-secim', function(e){ var b = e.detail && $$('button[data-deger]', S).filter(function(x){ return x.getAttribute('data-deger') === e.detail.deger; })[0], m = b && b.getAttribute('data-metin'); if (!m) return; var v = Y.value.trim(); yaziAlani(v ? v + '\n' + m : m); hazirSifirla(); Y.focus(); });
  Y.addEventListener('input', function(){ if (Y.value.trim()) Y.closest('.frow').classList.remove('has-error'); if (kisi && !duzenle) taslak(Y.value); });
  $('#ciGonder').addEventListener('click', function(){
    var m = Y.value.trim(), eski = h.yanit; if (!m) { hata('Yanıt zorunlu.'); return; }
    duzenle = false; if (!yanitYaz({ metin: m, gonderim: new Date().toISOString() })) { duzenle = !!eski; hata('Yanıt kaydedilemedi. Tarayıcının depolaması kapalı ya da dolu.'); return; }
    yaziAlani('');
    if (window.kbBildir) window.kbBildir(eski ? 'Yanıt güncellendi' : 'Yanıt danışana gönderildi', function(){ yanitYaz(eski); if (!eski) yaziAlani(m); });
  });
  $('#ciYanitla').addEventListener('click', yanitaGit); $('#ciDuzenle').addEventListener('click', yanitaGit);
  $('#ciVazgec').addEventListener('click', function(){ duzenle = false; ciz(); Y.value = ''; Y.dispatchEvent(new Event('input', { bubbles: true })); });

  function goster(){
    var var_ = bul(); M.hidden = !var_; $('#ciYok').hidden = var_; $$('[data-ci-kisi], #ciYanitla').forEach(function(a){ a.hidden = !var_; }); if (!var_) { $('.ph-sub').textContent = 'Bu adreste kayıt yok'; return false; }
    form(); ciz(); return true;
  }
  var tamam = goster();
  window.addEventListener('load', function(){ if (!tamam) return; grafikler(); var t = taslak(); if (t && !h.yanit) yaziAlani(t); if (Q.get('yanitla')) setTimeout(yanitaGit, 60); });
  /* başka sekmede gönderilen ya da güncellenen kayıt yenilemeden görünür; yazılmakta olan yanıt silinmez */
  document.addEventListener('ci-degisti', function(){ birlestir(); if (goster()) grafikler(); });
})();
