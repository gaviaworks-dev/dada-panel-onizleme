/* Haftalık check-in · liste ve ayrıntı (antrenör ve diyetisyen panelinde birebir aynı dosya; fark yalnız check-in-veri.js)
   Gerçek sistemde kayıt ve yanıt sunucudan gelir; burada yazılan yanıt oturum boyunca saklanır, listeye de işlenir. */
(function(){
  'use strict';
  var V = window.CI_VERI; if (!V) return;
  var A = V.ayar, K = V.kisiler, Q = new URLSearchParams(location.search), DEPO = 'check-in-' + A.anahtar;
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(t){ return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function tr(n){ return String(n).replace('.', ','); }
  function oku(){ try { return JSON.parse(sessionStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  function yazDepo(d){ try { sessionStorage.setItem(DEPO, JSON.stringify(d)); } catch (e) {} }
  function depo(id){ var d = oku()[id] || {}; return { yanit: d.yanit || [], taslak: d.taslak || '' }; }
  function depola(id, f){ var d = oku(), k = depo(id); f(k); if (k.yanit.length || k.taslak) d[id] = k; else delete d[id]; yazDepo(d); }
  function kimlik(kisi, h){ return kisi + '-' + h.h; }
  function yanitlar(kisi, h){ return (h.yanit || []).concat(depo(kimlik(kisi, h)).yanit.map(function(y){ return { tarih: y.tarih, metin: y.metin, yeni: 1 }; })); }
  function durum(kisi, h){ return depo(kimlik(kisi, h)).yanit.length ? 'yanitlandi' : h.durum; }
  function pstat(d){ var x = A.durum[d]; return '<span class="pstat ' + x[0] + '">' + x[1] + '</span>'; }
  function sonu(kisi){ var H = K[kisi].haftalar; return H[H.length - 1]; }

  /* ---------------- liste ---------------- */
  var L = $('[data-ci-liste]');
  if (L) {
    var y0 = Q.get('yanitla'); if (y0 && K[y0]) { location.replace('check-in-detay.html?id=' + kimlik(y0, sonu(y0)) + '&yanitla=1'); return; }
    var isle = function(){
      var n = 0;
      $$('tr[data-satir]', L).forEach(function(r){
        var kisi = r.getAttribute('data-satir'); if (!K[kisi]) return; var h = sonu(kisi), d = durum(kisi, h), x = A.durum[d], p = $('.pstat', r);
        if (r.getAttribute('data-durum') !== d) { r.setAttribute('data-durum', d); p.className = 'pstat ' + x[0]; p.textContent = x[1]; var ara = r.getAttribute('data-ara'); if (ara) r.setAttribute('data-ara', ara.replace(A.durum[h.durum][1], x[1])); }
        if (r.hasAttribute('data-is')) r.setAttribute('data-is', r.getAttribute('data-is').split('|').filter(function(i){ return i && i !== 'bekliyor'; }).concat(d === 'yanit-bekliyor' ? ['bekliyor'] : []).join('|'));
        if (d === 'yanit-bekliyor') n++;
      });
      var s = $('[data-ci-bekleyen]'); if (s) s.textContent = n;
      L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
    };
    window.addEventListener('load', isle); window.addEventListener('pageshow', function(e){ if (e.persisted) isle(); });
    /* üç nokta: bağlantı, menünün açıldığı satırdaki danışana gider */
    var bagla = function(e){ var a = e.target.closest && e.target.closest('[data-ci-git]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (r) a.href = a.getAttribute('data-ci-git').replace('{id}', encodeURIComponent(r.getAttribute('data-satir'))); };
    document.addEventListener('pointerdown', bagla, true); document.addEventListener('focusin', bagla, true); document.addEventListener('click', bagla, true);
    return;
  }

  /* ---------------- ayrıntı ---------------- */
  var M = $('#ciDetay'); if (!M) return;
  var id = Q.get('id') || '', kisi = null, i = -1;
  Object.keys(K).forEach(function(k){ if (id === k) { kisi = k; i = K[k].haftalar.length - 1; } K[k].haftalar.forEach(function(h, n){ if (id === kimlik(k, h)) { kisi = k; i = n; } }); });
  if (!id) { kisi = Object.keys(K).filter(function(k){ return durum(k, sonu(k)) === 'yanit-bekliyor'; })[0] || Object.keys(K)[0]; i = K[kisi].haftalar.length - 1; }
  if (!kisi) { M.hidden = true; $('#ciYok').hidden = false; $$('[data-ci-kisi]').forEach(function(a){ a.hidden = true; }); $('.ph-sub').textContent = 'Bu adreste kayıt yok'; return; }
  var P = K[kisi], H = P.haftalar, h = H[i], o = H[i - 1], ID = kimlik(kisi, h);
  function adres(n){ return 'check-in-detay.html?id=' + kimlik(kisi, H[n]); }
  function fark(y, e, birim){ /* bir önceki haftaya göre; iyi ya da kötü diye renklenmez, hedefe göre değişir */
    if (e == null) return ''; var d = Math.round((y - e) * 10) / 10; if (!d) return 'Değişmedi'; return (d > 0 ? '+' : '−') + tr(Math.abs(d)) + (birim || ''); }

  document.title = P.ad + ' · ' + h.h + '. hafta check-in' + document.title.slice(document.title.indexOf(' · '));
  $('.ph-sub').textContent = P.ad + ' · ' + h.h + '. hafta · ' + h.tarih;
  $$('[data-ci-kisi]').forEach(function(a){ a.href = a.getAttribute('data-ci-kisi').replace('{id}', kisi); });

  /* geçmiş check-in'ler arasında önceki / sonraki */
  $('#ciGez').innerHTML = [[i - 1, 'Önceki', 'fa-chevron-left'], [i + 1, 'Sonraki', 'fa-chevron-right']].map(function(g, s){
    var var_ = !!H[g[0]], ic = s ? '<span>' + g[1] + '</span>' + ik(g[2]) : ik(g[2]) + '<span>' + g[1] + '</span>', ad = g[1] + ' check-in' + (var_ ? ': ' + H[g[0]].h + '. hafta' : ' yok');
    return var_ ? '<a class="btn btn-ghost btn-sm" data-ci-yon="' + (s ? 'sonraki' : 'onceki') + '" href="' + adres(g[0]) + '" title="' + ad + '" aria-label="' + ad + '">' + ic + '</a>' : '<button type="button" class="btn btn-ghost btn-sm" disabled title="' + ad + '" aria-label="' + ad + '">' + ic + '</button>';
  }).join('');
  $('#ciHafta').textContent = h.h + '. hafta';

  /* genel durum */
  var G = [['Kilo', tr(h.kilo) + ' kg', o && fark(h.kilo, o.kilo, ' kg')], ['Uyku', tr(h.uyku) + ' saat', o && fark(h.uyku, o.uyku, ' saat')], ['Enerji', h.enerji + ' / 10', o && fark(h.enerji, o.enerji)], [A.uyum, '%' + h.uyum, o && fark(h.uyum, o.uyum, ' puan')]];
  if (h.ogun) G.push(['Plana uyan öğün', h.ogun, o && fark(parseInt(h.ogun, 10), parseInt(o.ogun, 10), ' öğün')]);
  if (h.su) G.push(['Günlük su', tr(h.su) + ' litre', o && fark(h.su, o.su, ' litre')]);
  G.push([A.agri, h.agri || 'Yok', '']);
  $('#ciGenel').innerHTML = G.map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + (x[0] === A.agri && h.agri ? '<span class="pstat wait">' + esc(x[1]) + '</span>' : esc(x[1])) + (x[2] ? '<small class="ci-fark">' + x[2] + '</small>' : '') + '</dd></div>'; }).join('');
  $('#ciGenelNot').textContent = o ? 'Küçük yazı, ' + o.h + '. haftaya göre değişimi gösterir.' : 'İlk check-in; karşılaştırma gelecek hafta başlar.';
  $('#ciNot').textContent = h.not;

  /* ölçüler */
  function birim(a){ return a === 'Yağ oranı' ? ['%', ''] : ['', ' cm']; }
  $('#ciOlcu').innerHTML = A.olcu.map(function(a){ var b = birim(a), y = h.olcu[a], e = o && o.olcu[a], bas = H[0].olcu[a]; function d(v){ return v == null ? '—' : b[0] + tr(v) + b[1]; }
    var u = a === 'Yağ oranı' ? ' puan' : ' cm';
    return '<tr><th scope="row">' + a + '</th><td>' + d(e == null ? null : e) + '</td><td><b>' + d(y) + '</b></td><td>' + (o ? fark(y, e, u) : '—') + '</td><td class="ci-ilk">' + (i ? fark(y, bas, u) : '—') + '</td></tr>'; }).join('');

  /* fotoğraflar: aynı açı, geçen hafta ve bu hafta yan yana (örnek çizim; gerçek kişi yok) */
  var POZ = [['on', 'Ön'], ['yan', 'Yan'], ['arka', 'Arka']];
  function kare(hf, p, yazi){
    var var_ = hf && hf.foto.indexOf(p[0]) > -1;
    return '<figure class="ci-foto">' + (var_ ? '<img src="../veri/gorsel/check-in-' + p[0] + '.svg" alt="' + esc(p[1] + ' fotoğraf, ' + hf.h + '. hafta (örnek)') + '">' : '<span class="ci-foto-bos">' + ik(hf ? 'fa-image' : 'fa-flag') + (hf ? 'Gönderilmedi' : 'İlk check-in') + '</span>') + '<figcaption>' + yazi + '</figcaption></figure>';
  }
  function cift(p){ return kare(o, p, o ? o.h + '. hafta' : 'Geçen hafta') + kare(h, p, h.h + '. hafta'); }
  $('#ciFoto').innerHTML = POZ.map(function(p, n){
    var bos = h.foto.indexOf(p[0]) < 0 && (!o || o.foto.indexOf(p[0]) < 0), ic = '<span class="ci-poz-ad">' + p[1] + (bos ? '' : ik('fa-expand')) + '</span><span class="ci-cift">' + cift(p) + '</span>';
    return bos ? '<div class="ci-poz">' + ic + '</div>' : '<button type="button" class="ci-poz" data-ci-foto="' + n + '" title="Büyüt" aria-label="' + p[1] + ' fotoğrafları büyüt">' + ic + '</button>';
  }).join('');
  M.addEventListener('click', function(e){ var b = e.target.closest('[data-ci-foto]'); if (!b || !window.kbAc) return; var p = POZ[+b.getAttribute('data-ci-foto')];
    window.kbAc('ciFotoBuyuk', 'pencere', function(k){ $('.kb-kap-bas h2', k).textContent = p[1] + ' · ' + P.ad; $('.ci-cift', k).innerHTML = cift(p); }); });

  /* grafikler: kilo ve uyum ayrı ölçekte, iki küçük grafik (ortak .kb-cizgi) */
  function grafik(kap, ad, deger, biri, taban, pay, sonra){
    var D = H.map(deger), bu = deger(h), ilk = D[0], kutu = $(kap), tv = function(v){ return biri === '%' ? '%' + v : tr(v) + ' ' + biri; };
    $('.ci-g-deger', kutu).textContent = tv(bu); $('.ci-g-fark', kutu).textContent = i ? '1. haftadan beri ' + fark(bu, ilk, sonra).toLocaleLowerCase('tr') : 'Başlangıç';
    var c = $('.ci-g-cizim', kutu);
    if (H.length < 2) { c.innerHTML = '<p class="ci-g-bos">Grafik ikinci check-in’le başlar.</p>'; return; }
    var mx = Math.max.apply(null, D), t = taban ? Math.floor(Math.min.apply(null, D) - .5) : 0;
    c.innerHTML = '<div class="kb-cizgi" data-ad="' + ad + '" data-degerler="' + D.map(function(v){ return Math.round((v - t) * 10) / 10; }).join(',') + '" data-etiketler="' + H.map(function(x){ return x.h + '.'; }).join(',') + '" data-y-eksen data-x-seyrek data-uc-nokta="yok"' + (taban ? ' data-dolgu="yok"' : '') + (pay ? ' data-ust-pay="' + (pay / mx) + '"' : '') + '></div>';
    if (window.kbKur) window.kbKur(c);
    var g = $('.kb-cizgi', c), svg = $('svg', g), tik = $$('.kc-y>span:not(.kc-y-olcu)', g); if (!svg) return;
    /* kilo ekseni sıfırdan değil, en düşük değerin altından başlar: etiketler gerçek kiloyu gösterir */
    tik.forEach(function(s){ var v = parseFloat(s.textContent.replace(',', '.')) + t; s.textContent = biri === '%' ? '%' + v : tr(Math.round(v * 10) / 10); });
    var ol = $('.kc-y-olcu', g); if (ol) ol.textContent = tik.reduce(function(a, s){ return s.textContent.length > a.length ? s.textContent : a; }, '');
    svg.setAttribute('aria-label', ad + ', haftalara göre: ' + D.map(function(v, n){ return (n + 1) + '. hafta ' + tv(v); }).join(', '));
    /* her hafta bir nokta: üstünde değer yazar, dokununca o haftanın check-in’i açılır */
    var ust = tik.length ? Math.max.apply(null, tik.map(function(s){ return parseFloat(s.textContent.replace('%', '').replace(',', '.')); })) : mx, alan = $('.kc-cizim', g);
    D.forEach(function(v, n){ var a = document.createElement('a'); a.className = 'ci-nokta' + (n === i ? ' is-bu' : ''); a.href = adres(n); a.title = H[n].h + '. hafta · ' + tv(v); a.setAttribute('aria-label', a.title + (n === i ? ' (açık olan)' : '')); if (n === i) a.setAttribute('aria-current', 'page');
      a.style.left = ((8 + n * 584 / (D.length - 1)) / 600 * 100).toFixed(2) + '%'; a.style.top = ((152 - (v - t) / (ust - t) * 144) / 160 * 100).toFixed(2) + '%'; alan.appendChild(a); });
  }
  function grafikler(){ grafik('#ciKilo', 'Kilo', function(x){ return x.kilo; }, 'kg', true, 0, ' kg'); grafik('#ciUyum', A.uyum, function(x){ return x.uyum; }, '%', false, 100, ' puan'); }

  /* yanıt */
  var Y = $('#ciYanitM'), S = $('#ciHazir');
  function yaziAlani(v){ Y.value = v; Y.dispatchEvent(new Event('input', { bubbles: true })); }
  function ciz(){
    var d = durum(kisi, h), y = yanitlar(kisi, h), x = A.durum[d];
    $('#ciYazisma').innerHTML = y.map(function(m){ return '<article class="kb-mesaj is-ekip"><header><b>' + esc(A.ben) + '</b><time>' + esc(m.tarih) + '</time></header><p>' + esc(m.metin).replace(/\n/g, '<br>') + '</p></article>'; }).join('');
    $('#ciYazisma').hidden = !y.length;
    $('#ciDurum').innerHTML = [['Durum', pstat(d)], ['Danışan', '<a class="kb-bag" href="danisan.html?id=' + kisi + '" title="Danışan Kartı">' + esc(P.ad) + '</a>'], [A.program, esc(P.program)], ['Gönderim', h.tarih + ' ' + h.saat], ['Son yanıt', y.length ? esc(y[y.length - 1].tarih) : '—']].map(function(s){ return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('');
    var n = $('.side-card .status-dot'); n.title = x[1]; n.setAttribute('data-state', d === 'yanitlandi' ? 'yayinda' : d === 'yanit-bekliyor' ? 'zamanli' : 'taslak');
    $('#ciGecmis').innerHTML = H.map(function(g, k){ return '<a class="ci-gecmis' + (k === i ? ' is-bu' : '') + '" href="' + adres(k) + '"' + (k === i ? ' aria-current="page"' : '') + '><span><b>' + g.h + '. hafta</b><small>' + g.tarih + '</small></span>' + pstat(durum(kisi, g)) + '</a>'; }).reverse().join('');
  }
  function simdi(){ var t = new Date(), s = function(n){ return ('0' + n).slice(-2); }; return s(t.getDate()) + '.' + s(t.getMonth() + 1) + '.' + t.getFullYear() + ' ' + s(t.getHours()) + '.' + s(t.getMinutes()); }
  ciz();
  function hazirSifirla(){ S.dataset.deger = ''; S.classList.remove('is-dolu'); $('.ks-deger', S).textContent = S.dataset.bos; $$('.is-sec', S).forEach(function(b){ b.classList.remove('is-sec'); }); }
  S.addEventListener('kb-secim', function(e){ var b = e.detail && $$('button[data-deger]', S).filter(function(x){ return x.getAttribute('data-deger') === e.detail.deger; })[0], m = b && b.getAttribute('data-metin'); if (!m) return; var v = Y.value.trim(); yaziAlani(v ? v + '\n' + m : m); hazirSifirla(); Y.focus(); });
  Y.addEventListener('input', function(){ if (Y.value.trim()) Y.closest('.frow').classList.remove('has-error'); depola(ID, function(k){ k.taslak = Y.value; }); });
  $('#ciGonder').addEventListener('click', function(){
    var m = Y.value.trim(); if (!m) { Y.closest('.frow').classList.add('has-error'); Y.focus(); return; }
    depola(ID, function(k){ k.yanit.push({ tarih: simdi(), metin: m }); k.taslak = ''; }); yaziAlani(''); ciz();
    if (window.kbBildir) window.kbBildir('Yanıt danışana gönderildi', function(){ depola(ID, function(k){ k.yanit.pop(); k.taslak = m; }); yaziAlani(m); ciz(); });
  });
  function yanitaGit(){ $('#ciYanit').scrollIntoView({ block: 'center' }); Y.focus({ preventScroll: true }); }
  $('#ciYanitla').addEventListener('click', yanitaGit);
  window.addEventListener('load', function(){ grafikler(); var t = depo(ID).taslak; if (t) yaziAlani(t); if (Q.get('yanitla')) setTimeout(yanitaGit, 60); });
  window.addEventListener('pageshow', function(e){ if (e.persisted) ciz(); });
})();
