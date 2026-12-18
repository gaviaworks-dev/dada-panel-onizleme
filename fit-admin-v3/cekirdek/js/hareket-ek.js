/* DADA FIT YÖNETİM · Hareket Merkezi'ne özgü davranışlar (Revizyon 36).
   [data-video-sure]        video süresi dosyadan ya da YouTube / Vimeo'dan okunur; okunamazsa elle yazılır (madde 2)
   [data-bant-ekle]         süre bandına başka dakika ekler (madde 8)
   textarea.hr-oto          içeriğe göre büyüyen tek satır (madde 19)
   [data-harita-duzenle]    anatomi haritasında görsel eşleme · [data-kas-harita] kas formundaki mini harita (madde 21)
   [data-rehber-kartlar]    Rehber Ana Sayfası kartları ve önizlemesi (madde 16)
   [data-tak-liste]         Taksonomi türleri (madde 23)
   Harita verisi: veri/harita-esleme.js (tek kaynak) ve veri/harita-govde.js (çizim). */
(function(){
  'use strict';
  if (window.kbHareketEk) return; window.kbHareketEk = true;
  var Q = new URLSearchParams(location.search), YENI = Q.get('yeni') === '1', KOK = '../../';
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function degisti(el){ el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }

  /* ---------- video süresi ---------- */
  function sureYazi(n){ var d = Math.floor(n / 60), s = n % 60; return (d ? d + ' dk' : '') + (d && s ? ' ' : '') + (s || !d ? s + ' sn' : ''); }
  function dosyaSuresi(url){ return new Promise(function(tamam, olmadi){
    var v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = function(){ if (isFinite(v.duration)) return tamam(v.duration); v.ontimeupdate = function(){ if (isFinite(v.duration)) tamam(v.duration); }; v.currentTime = 1e7; };
    v.onerror = olmadi; v.src = url;
  }); }
  function vimeoSuresi(url){ return fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(url)).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(j){ return j.duration; }); }
  function youtubeSuresi(url){ return new Promise(function(tamam, olmadi){
    var m = url.match(/(?:v=|embed\/|shorts\/|youtu\.be\/)([\w-]{6,})/); if (!m) return olmadi();
    var f = document.createElement('iframe'), z; f.className = 'hr-gizli-cerceve'; f.tabIndex = -1; f.title = 'Video süresi okunuyor'; f.setAttribute('aria-hidden', 'true');
    function bitir(){ clearInterval(z); window.removeEventListener('message', dinle); f.remove(); }
    function dinle(e){ if (e.source !== f.contentWindow) return; var j; try { j = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; } var s = j && j.info && +j.info.duration; if (s > 0) { bitir(); tamam(s); } }
    window.addEventListener('message', dinle);
    f.onload = function(){ var n = 0; z = setInterval(function(){ if (++n > 24) { bitir(); olmadi(); return; } f.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', '*'); }, 300); };
    f.src = 'https://www.youtube-nocookie.com/embed/' + m[1] + '?enablejsapi=1'; document.body.appendChild(f);
  }); }
  kur('[data-video-sure]', function(W){
    var K = document.querySelector('[data-video][data-alan-id="' + W.getAttribute('data-video-sure') + '"]'), yazi = W.querySelector('[data-sure-yazi]'), kutu = W.querySelector('.kb-birimli'), inp = kutu.querySelector('input'), son = null, tur = 0;
    if (!K) return;
    function durum(m, elle, uyari){ yazi.textContent = m; yazi.classList.toggle('is-uyari', !!uyari); kutu.hidden = !elle; }
    function oku(){
      var V = K.kbVideo || null; if (V === son) return; son = V; var bu = ++tur; inp.value = '';
      if (!V) { durum('Video eklenince kendiliğinden yazılır.'); return; }
      durum('Süre okunuyor…');
      var is = V.tur === 'dosya' ? dosyaSuresi(V.url) : V.tur === 'vimeo' ? vimeoSuresi(V.url) : V.tur === 'youtube' ? youtubeSuresi(V.url) : Promise.reject();
      Promise.race([is, new Promise(function(x, r){ setTimeout(r, 12000); })]).then(function(s){
        if (bu !== tur) return; s = Math.round(+s); if (!(s > 0)) throw 0; inp.value = s;
        durum(sureYazi(s) + ' · ' + (V.tur === 'dosya' ? 'dosyadan' : V.tur === 'vimeo' ? 'Vimeo’dan' : 'YouTube’dan') + ' okundu');
      }).catch(function(){ if (bu === tur) durum('Süre okunamadı, elle yazın.', true, true); });
    }
    K.addEventListener('kb-degisti', oku);
    if (inp.value) durum(sureYazi(+inp.value)); else if (K.kbVideo) oku();
  });

  /* ---------- süre bandı: başka dakika ---------- */
  kur('.hr-bant', function(B){
    var ek = B.querySelector('.hr-bant-ek'), i = ek.querySelector('input'), d = ek.querySelector('[data-bant-ekle]'), h = B.parentNode.querySelector('.hr-bant-hata');
    function hata(v){ h.classList.toggle('is-acik', v); i.setAttribute('aria-invalid', v ? 'true' : 'false'); }
    function ekle(){
      var n = /^\d{1,3}$/.test(i.value.trim()) ? +i.value : 0; if (n < 1 || n > 300) { hata(true); i.focus(); return; }
      var v = $$('label input', B), o = v.filter(function(x){ return +x.value === n; })[0];
      if (!o) { var l = document.createElement('label'), s = v.filter(function(x){ return +x.value > n; })[0]; l.className = 'kb-secenek'; l.innerHTML = '<input type="checkbox" value="' + n + '"><span>' + n + ' dk</span>'; B.insertBefore(l, s ? s.closest('label') : ek); o = l.querySelector('input'); }
      o.checked = true; o.dispatchEvent(new Event('change', { bubbles: true })); i.value = ''; hata(false); i.focus();
    }
    d.addEventListener('click', ekle); i.addEventListener('input', function(e){ e.stopPropagation(); hata(false); });
    i.addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); ekle(); } });
  });

  /* ---------- içeriğe göre büyüyen satır ---------- */
  kur('textarea.hr-oto', function(t){
    function boy(){ if (!t.offsetParent) return; t.style.height = 'auto'; t.style.height = t.scrollHeight + (t.offsetHeight - t.clientHeight) + 'px'; }
    t.addEventListener('input', boy); window.addEventListener('resize', boy); if (document.fonts && document.fonts.ready) document.fonts.ready.then(boy); boy();
  });

  /* ---------- anatomi haritası ---------- */
  var H = window.FIT_HARITA, G = window.FIT_HARITA_GOVDE, ILK = H && JSON.parse(JSON.stringify(H.kaslar));
  function bolgeAd(b){ return ILK[b] ? ILK[b].ad.replace(/\s*\([^)]*\)\s*$/, '') : b; }
  function bagi(a, b){ return H.esleme[a][b] || ''; }
  function calisir(s){ return !!(s && H.kaslar[s] && H.kaslar[s].durum === 'yayinda'); }
  function es(a){ return a.indexOf('erkek') === 0 ? a.replace('erkek', 'kadin') : a.replace('kadin', 'erkek'); }
  function bagsizlar(){ var o = []; Object.keys(G).forEach(function(a){ G[a].yollar.forEach(function(y){ if (!calisir(bagi(a, y[0]))) o.push([a, y[0]]); }); }); return o; }
  function haritaCiz(K, a, sinif, etiket){
    K.innerHTML = '<svg class="hr-svg" viewBox="0 0 758 1380" role="group" aria-label="' + esc(G[a].ad) + ' haritası"><image href="' + KOK + G[a].gorsel + '" width="758" height="1380"></image>'
      + G[a].yollar.map(function(y){ return '<path class="hr-bolge" data-bolge="' + y[0] + '" role="button" tabindex="-1" d="' + y[1] + '"><title></title></path>'; }).join('') + '</svg>';
    K._a = a; K._boya = function(){ $$('.hr-bolge', K).forEach(function(p){ var b = p.getAttribute('data-bolge'), e = etiket(a, b); p.setAttribute('class', 'hr-bolge ' + sinif(a, b)); p.setAttribute('aria-label', e); p.querySelector('title').textContent = e; }); };
    K._boya(); durak(K, K.querySelector('.is-secili') || K.querySelector('.is-bu') || K.querySelector('.hr-bolge'));
  }
  function durak(K, p){ $$('.hr-bolge', K).forEach(function(x){ x.setAttribute('tabindex', x === p ? '0' : '-1'); }); }
  /* tek Sekme durağı; içinde ok tuşları gezer, Enter ya da boşluk seçer */
  function haritaKlavye(K, sec){
    K.addEventListener('click', function(e){ var p = e.target.closest('.hr-bolge'); if (p) { durak(K, p); sec(K._a, p.getAttribute('data-bolge')); } });
    K.addEventListener('keydown', function(e){
      var p = e.target.closest && e.target.closest('.hr-bolge'); if (!p) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sec(K._a, p.getAttribute('data-bolge')); return; }
      var y = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!y) return; e.preventDefault();
      /* yukarıdan aşağı, soldan sağa sıra */
      var L = $$('.hr-bolge', K).map(function(x){ var r = x.getBBox(); return [x, Math.round((r.y + r.height / 2) / 60), r.x]; }).sort(function(m, n){ return m[1] - n[1] || m[2] - n[2]; }).map(function(x){ return x[0]; });
      var h = L[(L.indexOf(p) + y + L.length) % L.length]; durak(K, h); h.focus();
    });
  }

  /* görsel eşleme (Anatomi Haritası › Harita Eşlemesi) */
  kur('[data-harita-duzenle]', function(K){
    if (!H || !G) return;
    var a = 'erkek-on', b = '', uyari = document.querySelector('[data-harita-uyari]');
    var ist = (Q.get('bolge') || '').split(':'); if (G[ist[0]] && H.esleme[ist[0]].hasOwnProperty(ist[1])) { a = ist[0]; b = ist[1]; }
    function seg(ad, anahtar, x){ return '<div class="hr-seg" role="group" aria-label="' + ad + '">' + x.map(function(o){ return '<button type="button" data-' + anahtar + '="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    var kayitlar = Object.keys(H.kaslar).sort(function(x, y){ return H.kaslar[x].ad.localeCompare(H.kaslar[y].ad, 'tr'); });
    K.innerHTML = '<div class="hr-ust">' + seg('Vücut modeli', 'model', [['erkek', 'Erkek'], ['kadin', 'Kadın']]) + seg('Görünüm', 'yon', [['on', 'Ön'], ['arka', 'Arka']]) + '<div class="hr-lejant"><span><i class="is-bagli"></i>Bağlı</span><span><i class="is-bagsiz"></i>Bağsız</span><span><i class="is-secili"></i>Seçili</span></div></div>'
      + '<div class="hr-alan"><div class="hr-sahne"></div><div class="hr-yan"><div class="hr-sec" hidden><h3></h3><p class="hr-yer"></p><p class="hr-cumle">Sitede bu bölgeye tıklayan şu kas sayfasını görür:</p><div class="kb-secim hr-kas" data-bos="Kas kaydı seçin"><button type="button" class="kb-secim-btn" data-acilir="hrKasMenu" aria-expanded="false" aria-haspopup="listbox" aria-label="Açılacak kas kaydı"><span class="ks-deger">Kas kaydı seçin</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="hrKasMenu"><div class="kb-secim-liste" role="listbox">'
      + kayitlar.map(function(s){ return '<button type="button" data-deger="' + s + '" data-ad="' + esc(H.kaslar[s].ad) + '">' + esc(H.kaslar[s].ad) + '<span class="ks-alt">' + esc(H.kaslar[s].bolge) + '</span></button>'; }).join('') + '</div></div></div><p class="hr-not"></p>'
      + '<label class="hr-iki"><input type="checkbox" checked><span></span></label><div class="hr-eylem"><a class="btn btn-acc btn-sm" href="kas.html">' + ik('fa-arrow-up-right-from-square') + 'Kas Kaydını Aç</a><button type="button" class="btn btn-ghost btn-sm" data-coz>' + ik('fa-link-slash') + 'Bağı Kaldır</button></div></div>'
      + '<p class="hr-ipucu">Haritada ya da listede bir bölge seçin.</p><div class="hr-liste" role="list"></div></div></div><p class="sr-only" aria-live="polite" data-hr-duyuru></p>';
    var sahne = K.querySelector('.hr-sahne'), sec = K.querySelector('.hr-sec'), S = K.querySelector('.hr-kas'), L = K.querySelector('.hr-liste'), iki = K.querySelector('.hr-iki input');
    if (window.kbSecimKur) window.kbSecimKur(S.parentNode);
    function sinif(x, y){ return (calisir(bagi(x, y)) ? 'is-bagli' : 'is-bagsiz') + (y === b ? ' is-secili' : ''); }
    function hedefAd(x, y){ var s = bagi(x, y), k = H.kaslar[s]; return !k ? 'bağlı değil' : calisir(s) ? k.ad : k.ad + ', yayında değil'; }
    function etiket(x, y){ return bolgeAd(y) + ' bölgesi: ' + hedefAd(x, y); }
    function yanCiz(){
      var s = b ? bagi(a, b) : '', k = H.kaslar[s], yon = a.split('-')[1];
      sec.hidden = !b; K.querySelector('.hr-ipucu').hidden = !!b;
      if (b) {
        sec.querySelector('h3').textContent = bolgeAd(b); sec.querySelector('.hr-yer').textContent = G[a].ad + ' haritası';
        S.dataset.deger = s; S.classList.toggle('is-dolu', !!k); S.querySelector('.ks-deger').textContent = k ? k.ad : S.dataset.bos; $$('.kb-secim-liste button', S).forEach(function(o){ o.classList.toggle('is-sec', o.dataset.deger === s); });
        var n = sec.querySelector('.hr-not'), m = !k ? 'Bağlı kayıt yok: ziyaretçi tıklar, hiçbir şey açılmaz.' : !calisir(s) ? 'Bu kayıt yayında değil: ziyaretçi tıklar, hiçbir şey açılmaz.' : k.gorunum !== yon ? 'Site bu kası ' + (k.gorunum === 'on' ? 'ön' : 'arka') + ' görünümde açar.' : '';
        n.textContent = m; n.hidden = !m; n.classList.toggle('is-uyari', !calisir(s));
        sec.querySelector('.hr-iki span').textContent = (a.indexOf('erkek') === 0 ? 'Kadın' : 'Erkek') + ' haritasında da uygula'; sec.querySelector('.hr-iki').hidden = !H.esleme[es(a)].hasOwnProperty(b);
        var l = sec.querySelector('a'); l.hidden = !k; l.href = 'kas.html?id=' + encodeURIComponent(s); sec.querySelector('[data-coz]').hidden = !s;
      }
      L.innerHTML = G[a].yollar.map(function(y){ return [y[0], bolgeAd(y[0])]; }).sort(function(x, y){ return calisir(bagi(a, x[0])) - calisir(bagi(a, y[0])) || x[1].localeCompare(y[1], 'tr'); }).map(function(y){ return '<div role="listitem"><button type="button" data-b="' + y[0] + '" class="' + sinif(a, y[0]) + '" aria-pressed="' + (y[0] === b) + '"><i></i><span><b>' + esc(y[1]) + '</b>' + (bagi(a, y[0]) === y[0] && calisir(y[0]) ? '' : '<small>' + esc(hedefAd(a, y[0])) + '</small>') + '</span></button></div>'; }).join('');
    }
    function uyariCiz(){
      if (!uyari) return; var n = bagsizlar().length, t = Object.keys(G).reduce(function(x, k){ return x + G[k].yollar.length; }, 0);
      uyari.hidden = !n; uyari.querySelector('b').textContent = t + ' harita bölgesinden ' + n + ' tanesi bir kas sayfası açmıyor.';
      var s = document.querySelector('[data-harita-say]'); if (s) { s.hidden = !n; s.textContent = n; }
    }
    function ciz(yeniden){
      $$('[data-model]', K).forEach(function(x){ var o = a.indexOf(x.dataset.model) === 0; x.classList.toggle('is-on', o); x.setAttribute('aria-pressed', o); }); $$('[data-yon]', K).forEach(function(x){ var o = a.split('-')[1] === x.dataset.yon; x.classList.toggle('is-on', o); x.setAttribute('aria-pressed', o); });
      if (yeniden || sahne._a !== a) haritaCiz(sahne, a, sinif, etiket); else sahne._boya();
      yanCiz(); uyariCiz();
    }
    function git(x, y){ a = x; b = y && H.esleme[x].hasOwnProperty(y) ? y : ''; ciz(); }
    function bagla(s){
      var A = a, B = b, ler = [A].concat(iki.checked && H.esleme[es(A)].hasOwnProperty(B) ? [es(A)] : []), eski = ler.map(function(x){ return bagi(x, B); });
      ler.forEach(function(x){ H.esleme[x][B] = s; }); ciz();
      bildir(s ? bolgeAd(B) + ' bölgesi artık “' + H.kaslar[s].ad + '” kaydını açıyor' : bolgeAd(B) + ' bölgesinin bağı kaldırıldı', function(){ ler.forEach(function(x, i){ H.esleme[x][B] = eski[i]; }); ciz(); }, s ? 'basari' : 'uyari');
    }
    haritaKlavye(sahne, function(x, y){ b = y; ciz(); K.querySelector('[data-hr-duyuru]').textContent = etiket(x, y); if (window.innerWidth < 900) sec.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    S.addEventListener('kb-secim', function(e){ if (b && S.dataset.deger !== bagi(a, b)) bagla(S.dataset.deger); });
    K.addEventListener('click', function(e){
      var m = e.target.closest('[data-model]'), y = e.target.closest('[data-yon]'), l = e.target.closest('[data-b]'), p = a.split('-');
      if (m) git(m.dataset.model + '-' + p[1], b); else if (y) git(p[0] + '-' + y.dataset.yon, b); else if (e.target.closest('[data-coz]')) bagla('');
      else if (l) { b = l.dataset.b; ciz(); var g = K.querySelector('[data-b="' + b + '"]'); if (g) g.focus({ preventScroll: true }); if (window.innerWidth < 900) sec.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
    if (uyari) uyari.addEventListener('click', function(e){ if (!e.target.closest('button')) return; var t = document.querySelector('.sa-form-tab[data-panel="sgHarita"]'), i = bagsizlar()[0]; if (t && !t.classList.contains('is-on')) t.click(); if (i) git(i[0], i[1]); K.scrollIntoView({ block: 'nearest' }); });
    /* kas listesinde kayıt çöpe gider ya da geri gelirse haritadaki bağı da ona göre görünür */
    var liste = document.getElementById('kbListe-kas');
    function esitle(){ var v = {}, d = false; $$('tr[data-satir]', liste).forEach(function(r){ v[r.dataset.satir] = r.dataset.durum; }); Object.keys(H.kaslar).forEach(function(s){ var y = v[s] || 'silindi'; if (H.kaslar[s].durum !== y) { H.kaslar[s].durum = y; d = true; } }); if (d) ciz(); }
    if (liste) { liste.addEventListener('kb-liste-suzuldu', esitle); esitle(); }
    ciz(true);
  });

  /* kas formundaki mini harita: bu kası açan bölgeler */
  kur('[data-kas-harita]', function(K){
    if (!H || !G) return;
    var F = K.closest('[data-form]'), BU = YENI ? '__yeni' : (F.querySelector('[data-seo="adres"]') || {}).value || Q.get('id'), ad = F.querySelector('[data-kayit-adi]');
    if (!H.kaslar[BU]) H.kaslar[BU] = { ad: '', bolge: '', latin: '', gorunum: 'on', durum: 'yayinda' };
    function kasAd(){ return (ad && ad.value.trim()) || 'Bu kas'; }
    function model(){ var r = F.querySelector('[data-alan-id="cinsiyet"] input:checked'); return r ? r.value : 'erkek'; }
    K.classList.add('hr-mini-harita');
    K.innerHTML = '<div class="hr-iki-harita"><figure><div class="hr-sahne" data-y="on"></div><figcaption>Ön</figcaption></figure><figure><div class="hr-sahne" data-y="arka"></div><figcaption>Arka</figcaption></figure></div><div class="hr-mini-yan"><p class="hr-mini-durum" aria-live="polite"></p><div class="hr-mini-cip"></div><p class="fhint">Bölgeye dokununca bağlanır ya da bağ kalkar. Erkek ve kadın haritası birlikte değişir.</p><a class="btn btn-ghost btn-sm" href="anatomi.html?sekme=sgHarita">' + ik('fa-map-location-dot') + 'Harita Eşlemesini Aç</a></div>';
    var sahneler = $$('.hr-sahne', K);
    function benim(a, b){ return bagi(a, b) === BU; }
    function sinif(a, b){ return benim(a, b) ? 'is-bu' : calisir(bagi(a, b)) ? 'is-baska' : 'is-bagsiz'; }
    function etiket(a, b){ return bolgeAd(b) + ' bölgesi: ' + (benim(a, b) ? 'bu kasa bağlı' : H.kaslar[bagi(a, b)] ? H.kaslar[bagi(a, b)].ad : 'bağlı değil'); }
    function yan(){
      var v = {}; Object.keys(G).forEach(function(a){ G[a].yollar.forEach(function(y){ if (benim(a, y[0])) (v[y[0]] = v[y[0]] || []).push(G[a].ad); }); }); var l = Object.keys(v), d = K.querySelector('.hr-mini-durum');
      d.textContent = l.length ? 'Sitede bu bölgeye tıklayan bu kas sayfasını görür:' : 'Bu kas haritada hiçbir bölgeye bağlı değil; ziyaretçi ona haritadan ulaşamaz.'; d.classList.toggle('is-uyari', !l.length);
      K.querySelector('.hr-mini-cip').innerHTML = l.map(function(b){ return '<span><b>' + esc(bolgeAd(b)) + '</b>' + esc(v[b].join(', ')) + '</span>'; }).join('');
      var m = model(), y = l.length && (G[m + '-on'].yollar.some(function(x){ return x[0] === l[0]; }) ? m + '-on' : m + '-arka'); K.querySelector('a').href = 'anatomi.html?sekme=sgHarita' + (y ? '&bolge=' + y + ':' + l[0] : '');
    }
    function ciz(){ sahneler.forEach(function(s){ var a = model() + '-' + s.dataset.y; if (s._a !== a) haritaCiz(s, a, sinif, etiket); else s._boya(); }); yan(); }
    function yaz(b, s){ var eski = {}; Object.keys(G).forEach(function(a){ if (H.esleme[a].hasOwnProperty(b)) { eski[a] = H.esleme[a][b]; H.esleme[a][b] = s; } }); ciz(); degisti(K); return function(){ Object.keys(eski).forEach(function(a){ H.esleme[a][b] = eski[a]; }); ciz(); }; }
    function sec(a, b){
      var s = bagi(a, b);
      if (s === BU) { bildir(bolgeAd(b) + ' bölgesinin bağı kaldırıldı', yaz(b, ''), 'uyari'); return; }
      function bagla(){ bildir(bolgeAd(b) + ' bölgesi “' + kasAd() + '” kaydına bağlandı', yaz(b, BU)); }
      if (!H.kaslar[s]) bagla(); else window.kbOnay({ ikon: 'fa-link', baslik: bolgeAd(b) + ' bölgesi bu kasa bağlansın mı?', metin: 'Bu bölge şimdi “' + H.kaslar[s].ad + '” sayfasını açıyor. Bağlarsanız “' + kasAd() + '” sayfasını açar.', evet: 'Bağla', evetIs: bagla });
    }
    sahneler.forEach(function(s){ haritaKlavye(s, sec); });
    F.addEventListener('change', function(e){ if (e.target.closest('[data-alan-id="cinsiyet"]')) ciz(); });
    ciz();
  });

  /* ---------- Rehber Ana Sayfası: kartlar ve önizleme ---------- */
  kur('[data-rehber-kartlar]', function(K){
    var O = document.querySelector('[data-rehber-onizle]');
    function al(B, ad){ var e = B.querySelector('[data-alan-id="' + ad + '"]'); return e ? (e.value.trim() || e.getAttribute('placeholder') || '') : ''; }
    function kapak(B){ var t = B.querySelector('.rcp-thumb'), m = (t.style.backgroundImage || '').match(/url\(["']?([^"')]+)/); return m ? '<img src="' + esc(m[1]) + '" alt="">' : t.innerHTML; }
    function ciz(){
      var L = $$('.kb-blok', K), v = [];
      L.forEach(function(B){ var g = B.querySelector('[data-alan-id="merkezde"]').checked, o = B.querySelector('[data-alan-id="one-cikar"]').checked; B.classList.toggle('is-gizli-kart', !g); var r = B.querySelector('.hr-kart-rozet'); r.textContent = !g ? 'Gizli' : o ? 'Öne çıkan' : ''; r.hidden = g && !o; r.className = 'hr-kart-rozet pstat ' + (g ? 'info' : 'off'); if (g) v.push([B, o]); });
      v.sort(function(x, y){ return y[1] - x[1]; });
      O.innerHTML = v.length ? v.map(function(x){ var B = x[0]; return '<article><div class="hr-k-gorsel">' + kapak(B) + (al(B, 'kart-sayaci') ? '<span>' + esc(al(B, 'kart-sayaci')) + '</span>' : '') + '</div><h3>' + esc(al(B, 'kart-basligi')) + '</h3><p>' + esc(al(B, 'kart-ozeti')) + '</p><small>' + esc(al(B, 'kart-etiketi')) + '</small></article>'; }).join('') : '<p class="kbl-bos">Gösterilecek kart yok.</p>';
    }
    ['input', 'change', 'kb-sira', 'kb-blok'].forEach(function(t){ K.addEventListener(t, ciz); }); ciz();
  });

  /* ---------- Taksonomi ---------- */
  kur('.kb-secim[data-alan-id="tur"]', function(S){
    if (document.body.getAttribute('data-sayfa') !== 'hareket.taksonomi-terim') return;
    var t = Q.get('tur'), ad = Q.get('ad'), o = t && S.querySelector('[data-deger="' + t.replace(/[^\w-]/g, '') + '"]'), F = S.closest('[data-form]');
    if (o) { S.dataset.deger = t; S.classList.add('is-dolu'); S.querySelector('.ks-deger').textContent = o.dataset.ad; $$('.kb-secim-liste button', S).forEach(function(x){ x.classList.toggle('is-sec', x === o); }); document.dispatchEvent(new Event('change')); } /* koşullu alanlar yeni türe göre; form değişmiş sayılmaz */
    if (ad && !YENI) { F.querySelector('[data-kayit-adi]').value = ad; var b = document.querySelector('.pnl-page-head .ph-sub'); if (b) b.textContent = ad; var y = F.querySelector('[data-alan-id="adres"]'); if (y) y.value = Q.get('id') || '';
      var k = F.querySelector('.kb-degerler'), n = Q.get('kayit'); if (k) { k.hidden = !n; k.querySelector('dd').textContent = n || ''; }
      var d = Q.get('durum'), D = F.querySelector('.kb-secim[data-alan-id="durum"]'), dx = d && D && D.querySelector('[data-deger="' + d.replace(/\W/g, '') + '"]'); if (dx) { D.dataset.deger = d; D.querySelector('.ks-deger').textContent = dx.dataset.ad; $$('.kb-secim-liste button', D).forEach(function(x){ x.classList.toggle('is-sec', x === dx); }); } }
  });
  kur('[data-tak-liste]', function(L){
    var yeni = document.querySelector('[data-tak-yeni]'), not = L.querySelector('[data-tak-not]');
    function tazele(){
      var c = L.querySelector('.chip.is-on[data-sekme]'), t = c ? c.dataset.sekme : '', a = L.querySelector('[data-liste-ara]'), suz = $$('.kb-secim[data-suz]', L).some(function(s){ return s.dataset.deger; });
      L.classList.toggle('is-sirasiz', t === 'cop' || suz || !!(a && a.value.trim()));
      if (not) { not.textContent = (c && c.getAttribute('data-not')) || ''; not.hidden = !not.textContent; }
      if (yeni) yeni.href = t === 'sozluk-kategorileri' ? 'sozluk-kategori.html?yeni=1' : 'taksonomi-terim.html?yeni=1' + (t && t !== 'cop' ? '&tur=' + t : '');
    }
    L.addEventListener('kb-liste-suzuldu', tazele); tazele();
    function secili(){ return $$('tr.is-secili[data-satir]', L); }
    function temizle(){ var t = L.querySelector('[data-secim-temizle]'); if (t) t.click(); }
    function yenile(){ L.dispatchEvent(new CustomEvent('kb-liste-yenile')); }
    var D = { aktif: ['Aktif', 'ok'], pasif: ['Pasif', 'off'], arsivlendi: ['Arşivlendi', 'off'] };
    L.addEventListener('click', function(e){
      var b = e.target.closest('[data-tak-durum]'), m = e.target.closest('[data-tak-birlestir]'), s;
      if (b) {
        s = secili(); if (!s.length) return; var d = b.getAttribute('data-tak-durum'), eski = s.map(function(r){ var p = r.querySelector('.pstat'); return [r, p, r.dataset.aktiflik, p.textContent, p.className]; });
        eski.forEach(function(x){ x[0].dataset.aktiflik = d; x[1].textContent = D[d][0]; x[1].className = 'pstat ' + D[d][1]; }); temizle(); yenile();
        bildir(s.length + ' terim güncellendi: ' + D[d][0], function(){ eski.forEach(function(x){ x[0].dataset.aktiflik = x[2]; x[1].textContent = x[3]; x[1].className = x[4]; }); yenile(); });
      } else if (m) {
        s = secili(); if (s.length < 2) { bildir('Birleştirmek için en az iki terim seçin', null, 'uyari'); return; }
        var h = s[0], kalan = s.slice(1);
        window.kbOnay({ ikon: 'fa-code-merge', baslik: s.length + ' terim birleştirilsin mi?', metin: 'Kayıtlar “' + h.dataset.baslik + '” terimine geçer. Öbür ' + kalan.length + ' terim çöpe taşınır, silinmez.', evet: 'Birleştir', evetIs: function(){
          var eski2 = kalan.map(function(r){ return [r, r.dataset.durum]; }); kalan.forEach(function(r){ r.dataset.onceki = r.dataset.durum; r.dataset.durum = 'cop'; }); temizle(); yenile();
          bildir(s.length + ' terim “' + h.dataset.baslik + '” altında birleştirildi', function(){ eski2.forEach(function(x){ x[0].dataset.durum = x[1]; }); yenile(); }); } });
      }
    });
  });
})();
