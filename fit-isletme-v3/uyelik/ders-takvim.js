/* Ders Programı (madde 97 ve 103) · ders-kayit.js'ten sonra, çekirdek betiklerinden ÖNCE bağlanır: kayıtlı dersler liste kurulmadan satırlara yazılır.
   Tek kaynak listenin satırlarıdır (sunucu basar); saklanan değişiklik (ders-kayit.js) satıra işlenir, takvim satırlardan çizilir. Böylece Takvim ve Liste aynı veriyi gösterir.
   Görünüm antrenör takvimiyle aynı (fit-antrenor-v3/takvim): her saat bir satır, kutu içinde kaydırma yok, yalnız sayfa kayar. Telefonda tek gün.
   Boş saat → Ders Ekle penceresi · ders → düzenleme · sürükle → taşı · telefonda derse dokun → Düzenle / Taşı · klavyede dersin yanındaki ⋯ düğmesi aynı menüyü açar. */
(function(){
  'use strict';
  var T = document.querySelector('[data-dt]'), K = window.fitDers, L = document.getElementById('dersListe'); if (!T || !K || !L) return;
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dk(s){ var p = String(s).split(/[.:]/); return +p[0] * 60 + +(p[1] || 0); }
  function saat(m){ return ('0' + Math.floor(m / 60) % 24).slice(-2) + '.' + ('0' + m % 60).slice(-2); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g || null, t); }
  var GUN = [['pazartesi', 'Pazartesi', 'Pzt'], ['sali', 'Salı', 'Sal'], ['carsamba', 'Çarşamba', 'Çar'], ['persembe', 'Perşembe', 'Per'], ['cuma', 'Cuma', 'Cum'], ['cumartesi', 'Cumartesi', 'Cmt'], ['pazar', 'Pazar', 'Paz']];
  var TB = $('tbody[data-satirlar]', L), IZ = $('[data-dt-izgara]', T), KPI = $('.kpi-card[data-kpi-suz^="#dersListe|gun|"]'), dar = window.matchMedia('(max-width:640px)');
  function gunNo(g){ for (var i = 0; i < 7; i++) if (GUN[i][0] === g) return i; return -1; }
  var BUGUN = KPI ? gunNo(KPI.getAttribute('data-kpi-suz').split('|')[2]) : 0, gun = Math.max(0, BUGUN);
  /* seçenek adları Ders Ekle penceresinden okunur (ders.html ile aynı liste) */
  var AD = {}; $$('.kb-secim[data-alan-id]', $('#dersEkle').content).forEach(function(s){ var m = AD[s.getAttribute('data-alan-id')] = {}; $$('button[data-deger]', s).forEach(function(b){ m[b.getAttribute('data-deger')] = b.getAttribute('data-ad'); }); });
  function ad(a, v){ return AD[a] && AD[a][v] || ''; }

  /* ---------- satır ↔ ders ---------- */
  var SABLON = $('tr[data-satir]', TB).cloneNode(true), ASIL = {};
  function satir(id){ return $$('tr[data-satir]', TB).filter(function(r){ return r.getAttribute('data-satir') === id; })[0]; }
  function satirOku(r){ /* sunucunun bastığı satır: ders.html alan adlarıyla */
    var by = $('.rcp-by', r).textContent.split('·'), gs = r.cells[2].textContent.trim().split(/\s+/);
    return { 'ders-adi': r.getAttribute('data-baslik'), gun: r.getAttribute('data-gun'), 'baslangic-saati': gs[gs.length - 1], sure: by[0].trim().replace(' ', '-'), yer: r.getAttribute('data-yer'), egitmen: r.getAttribute('data-egitmen'), kontenjan: (r.cells[4].textContent.match(/\d+/) || [''])[0], yayinda: r.getAttribute('data-durum') !== 'gizli' };
  }
  $$('tr[data-satir]', TB).forEach(function(r){ ASIL[r.getAttribute('data-satir')] = satirOku(r); });
  function ders(id, D){ var k = (D || K.oku())[id] || {}; return Object.assign({ id: id }, ASIL[id] || K.YENI, k.alan); }
  function sureDk(d){ return parseInt(d.sure, 10) || 60; }
  function aralik(d){ var b = dk(d['baslangic-saati']); return saat(b) + '–' + saat(b + sureDk(d)); }
  function satirYaz(r, d){
    var g = GUN[gunNo(d.gun)] || GUN[0], yer = ad('yer', d.yer), eg = ad('egitmen', d.egitmen), sr = sureDk(d) + ' dk', dur = r.getAttribute('data-durum'), h = 'ders.html?id=' + encodeURIComponent(d.id), hap = $('.pstat', r), y = d.yayinda !== false;
    r.setAttribute('data-satir', d.id); r.setAttribute('data-gun', g[0]); r.setAttribute('data-egitmen', d.egitmen || ''); r.setAttribute('data-yer', d.yer || ''); r.setAttribute('data-baslik', d['ders-adi']); r.setAttribute('data-href', h);
    if (dur !== 'cop') r.setAttribute('data-durum', y ? 'yayinda' : 'gizli'); hap.className = 'pstat ' + (y ? 'ok' : 'off'); hap.textContent = y ? 'Yayında' : 'Yayında değil';
    r.setAttribute('data-ara', [d['ders-adi'], sr, g[1], d['baslangic-saati'], eg, yer, d.kontenjan + ' kişi', hap.textContent].join(' '));
    $('.rcp-name', r).textContent = d['ders-adi']; $('.rcp-by', r).textContent = sr + (yer ? ' · ' + yer : ''); $('.kb-onay-kutu', r).setAttribute('aria-label', 'Seç: ' + d['ders-adi']); $('.row-acts a', r).setAttribute('href', h);
    [g[1] + ' ' + d['baslangic-saati'], eg, d.kontenjan + ' kişi'].forEach(function(v, i){ ($('.kb-kisa', r.cells[i + 2]) || r.cells[i + 2]).textContent = v; });
  }
  /* sonradan eklenen satıra çekirdeğin ilk kurulumdaki tıklamaları bağlanır */
  function satirBagla(r){
    r.addEventListener('click', function(e){ if (!e.target.closest('a,button,input,label,.row-acts')) location.href = r.getAttribute('data-href'); });
    $('[data-sil]', r).addEventListener('click', function(){
      if (r.getAttribute('data-durum') === 'cop') return; var onceki = r.getAttribute('data-durum');
      window.kbOnay({ tehlike: true, baslik: 'Ders çöpe taşınsın mı?', metin: '“' + r.getAttribute('data-baslik') + '” yayından kalkar ve Çöp sekmesine taşınır; oradan geri alınabilir.', evet: 'Çöpe Taşı',
        evetIs: function(){ r.dataset.onceki = onceki; r.dataset.durum = 'cop'; listeYenile(); bildir('Ders çöpe taşındı', function(){ r.dataset.durum = onceki; listeYenile(); }); } });
    });
  }
  function listeYenile(){ L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
  var yaziyor = false, SON = {};
  /* saklanan kayıtları satırlara işler; satırlar gün ve saat sırasında durur */
  function esle(canli){
    var D = K.oku(); yaziyor = true;
    Object.keys(D).forEach(function(id){
      var k = D[id], r = satir(id); if (!ASIL[id] && !k.yeni) return;
      if (k.sil) { if (r) r.remove(); return; }
      if (!r) { r = SABLON.cloneNode(true); r.hidden = false; r.setAttribute('data-durum', 'yayinda'); TB.appendChild(r); satirYaz(r, ders(id, D)); if (canli) satirBagla(r); } else satirYaz(r, ders(id, D));
      if (k.cop && r.dataset.durum !== 'cop') { r.dataset.onceki = r.dataset.durum; r.dataset.durum = 'cop'; } else if (!k.cop && r.dataset.durum === 'cop') r.dataset.durum = ders(id, D).yayinda === false ? 'gizli' : 'yayinda';
    });
    $$('tr[data-satir]', TB).forEach(function(r){ var id = r.getAttribute('data-satir'); if (D[id]) { SON[id] = 1; return; } if (!ASIL[id]) r.remove(); else if (SON[id]) { delete SON[id]; satirYaz(r, ders(id, D)); if (r.dataset.durum === 'cop') r.dataset.durum = 'yayinda'; } });
    $$('tr[data-satir]', TB).map(function(r){ var d = ders(r.getAttribute('data-satir'), D); return [gunNo(d.gun) * 1440 + dk(d['baslangic-saati']), r]; }).sort(function(a, b){ return a[0] - b[0]; }).forEach(function(x){ TB.appendChild(x[1]); });
    if (GOZ) GOZ.takeRecords(); yaziyor = false; if (canli) listeYenile();
  }
  function dersler(){ var D = K.oku(); return $$('tr[data-satir]', TB).filter(function(r){ return r.getAttribute('data-durum') !== 'cop'; }).map(function(r){ return ders(r.getAttribute('data-satir'), D); }); }

  /* ---------- çakışma: aynı gün ve saatte aynı alan ya da aynı eğitmen ---------- */
  function cakisma(d, haric){
    var b = dk(d['baslangic-saati']), t = b + sureDk(d), S = []; if (!d.gun || !d['baslangic-saati']) return S;
    dersler().forEach(function(x){
      var a = dk(x['baslangic-saati']); if (x.id === haric || x.gun !== d.gun || a >= t || a + sureDk(x) <= b) return; var ne = x['ders-adi'] + ', ' + GUN[gunNo(x.gun)][1] + ' ' + aralik(x);
      if (d.yer && x.yer === d.yer) S.push(ad('yer', d.yer) + ' dolu (' + ne + ').'); if (d.egitmen && x.egitmen === d.egitmen) S.push(ad('egitmen', d.egitmen) + ' başka derste (' + ne + ').');
    }); return S;
  }

  /* ---------- takvim ---------- */
  function kumeler(G){ /* aynı saate değen dersler tek kutuda alt alta; uzun ders kapladığı saatler kadar uzar */
    var R = []; G.sort(function(a, b){ return dk(a['baslangic-saati']) - dk(b['baslangic-saati']); }).forEach(function(d){ var b = dk(d['baslangic-saati']), a = Math.floor(b / 60), t = Math.min(24, Math.ceil((b + sureDk(d)) / 60)), k = R[R.length - 1]; if (k && a < k.b) { k.b = Math.max(k.b, t); k.L.push(d); } else R.push({ a: a, b: t, L: [d] }); }); return R;
  }
  var H0 = 7, GUNLER = [];
  function oge(d, g){
    var z = aralik(d), tam = dk(d['baslangic-saati']) % 60 === 0 && sureDk(d) === 60, eg = ad('egitmen', d.egitmen), yer = ad('yer', d.yer), bilgi = [z, eg, yer, d.kontenjan + ' kişi', d.yayinda === false ? 'Yayında değil' : ''].filter(Boolean).join(' · ');
    return '<div class="dt-oge' + (d.yayinda === false ? ' is-gizli' : '') + '" data-dt-ders="' + esc(d.id) + '"><a class="dt-ders" draggable="false" href="ders.html?id=' + encodeURIComponent(d.id) + '" title="' + esc(bilgi) + '" aria-label="' + esc(g[1] + ' ' + z + ' · ' + d['ders-adi'] + (eg ? ' · ' + eg : '')) + ', düzenle"><b>' + esc(d['ders-adi']) + '</b>' + (tam && !eg ? '' : '<span>' + (tam ? esc(eg) : z) + '</span>') + '</a><button type="button" class="dt-diger" data-dt-menu aria-haspopup="menu" aria-label="' + esc(d['ders-adi'] + ', ' + g[1] + ' ' + z) + ': taşı ya da düzenle" title="Taşı ya da düzenle"><i class="fa-solid fa-ellipsis" aria-hidden="true"></i></button></div>';
  }
  function ciz(){
    var D = dersler(), bas = 7, bit = 23, h = '<div class="dt-kose"></div>', i, G = dar.matches ? [gun] : [0, 1, 2, 3, 4, 5, 6]; GUNLER = G;
    D.forEach(function(d){ var b = dk(d['baslangic-saati']); bas = Math.min(bas, Math.floor(b / 60)); bit = Math.min(24, Math.max(bit, Math.ceil((b + sureDk(d)) / 60))); }); H0 = bas;
    function alan(a, b, n){ return 'grid-area:' + (a - bas + 2) + '/' + (n + 2) + '/' + (b - bas + 2) + '/' + (n + 3); }
    for (i = bas; i < bit; i++) h += '<div class="dt-saat" style="grid-area:' + (i - bas + 2) + '/1">' + saat(i * 60) + '</div>';
    G.forEach(function(g, n){
      var x = GUN[g], bg = g === BUGUN, dolu = {}, s; kumeler(D.filter(function(d){ return d.gun === x[0]; })).forEach(function(k){ for (var y = k.a; y < k.b; y++) dolu[y] = k; });
      h += '<div class="dt-gun" role="group" aria-label="' + x[1] + '"><div class="dt-bas' + (bg ? ' is-bugun' : '') + '" style="grid-area:1/' + (n + 2) + '"><span class="sr-only">' + x[1] + '</span><span aria-hidden="true">' + (dar.matches ? x[1] : x[2]) + '</span>' + (bg ? '<small>Bugün</small>' : '') + '</div>';
      for (s = bas; s < bit; s++) {
        if (dolu[s]) { if (dolu[s].a === s) h += '<div class="dt-kutu" style="' + alan(s, dolu[s].b, n) + '">' + dolu[s].L.map(function(d){ return oge(d, x); }).join('') + '</div>'; continue; }
        h += '<button type="button" class="dt-bos" data-dt-ekle="' + x[0] + '|' + saat(s * 60) + '" style="' + alan(s, s + 1, n) + '" aria-label="' + x[1] + ' ' + saat(s * 60) + ', ders ekle" title="' + x[1] + ' ' + saat(s * 60) + ', ders ekle"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>';
      }
      h += '</div>';
    });
    IZ.className = 'dt-izgara' + (dar.matches ? ' is-gun' : ''); IZ.innerHTML = h; var gk = $('[data-dt-gunler]', T);
    gk.innerHTML = GUN.map(function(x, g){ var n = D.filter(function(d){ return d.gun === x[0]; }).length; return '<button type="button" class="' + (g === gun ? 'is-on' : '') + '" data-dt-gunsec="' + g + '" aria-pressed="' + (g === gun) + '" aria-label="' + x[1] + ', ' + n + ' ders">' + x[2] + '<i' + (n ? '' : ' class="is-yok"') + '></i></button>'; }).join('');
    sayac(D);
  }
  function sayac(D){
    var n = $('[data-dt-say]'), b = D.filter(function(d){ return gunNo(d.gun) === BUGUN; }).sort(function(x, y){ return dk(x['baslangic-saati']) - dk(y['baslangic-saati']); }); if (n) n.textContent = D.length; if (!KPI) return;
    $('.kpi-num', KPI).textContent = b.length; var d = $('.kpi-delta', KPI), i = $('i', d); d.textContent = b.length ? GUN[BUGUN][1] + ' ' + b.map(function(x){ return x['baslangic-saati']; }).slice(0, 3).join(', ') : 'Bugün ders yok'; d.insertBefore(i, d.firstChild);
  }
  function odak(id){ var e = $$('[data-dt-ders]', IZ).filter(function(x){ return x.getAttribute('data-dt-ders') === id; })[0]; if (e) { $('.dt-ders', e).focus({ preventScroll: true }); e.classList.add('is-yeni'); } return e; }

  /* ---------- taşıma ---------- */
  function tasi(id, g, s, soruldu){
    var d = ders(id), y = Object.assign({}, d, { gun: g, 'baslangic-saati': s }), C, eski; if (d.gun === g && d['baslangic-saati'] === s) return;
    function yap(){
      eski = K.al(id); if (!K.yaz(id, { gun: g, 'baslangic-saati': s })) { bildir('Bu tarayıcıda kayıt yeri dolu; ders taşınamadı', null, 'hata'); return; }
      if (dar.matches) gun = gunNo(g); esle(true); ciz(); odak(id); bildir(d['ders-adi'] + ' ' + GUN[gunNo(g)][1] + ' ' + s + ' saatine taşındı', function(){ K.geri(id, eski); if (dar.matches) gun = gunNo(d.gun); esle(true); ciz(); odak(id); });
    }
    C = soruldu ? [] : cakisma(y, id); if (!C.length) { yap(); return; }
    window.kbOnay({ ikon: 'fa-triangle-exclamation', baslik: 'Bu saatte çakışma var', metin: C.join(' '), evet: 'Yine de Taşı', evetIs: yap });
  }
  /* kutuların üstünden bağımsız: fare hangi gün sütunu ve saat satırının üstündeyse orası */
  function hedef(x, y){
    var Sa = $$('.dt-saat', IZ), Ba = $$('.dt-bas', IZ), r = IZ.getBoundingClientRect(), s = -1, g = -1; if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    Sa.forEach(function(e, i){ if (y >= e.getBoundingClientRect().top - 3) s = i; }); Ba.forEach(function(e, i){ if (x >= e.getBoundingClientRect().left - 3) g = i; }); return s < 0 || g < 0 ? null : { s: H0 + s, g: GUNLER[g], n: g };
  }
  var S = null, yut = 0, son = '';
  function surBit(uygula){
    if (!S) return; var x = S; S = null; cancelAnimationFrame(x.raf); if (!x.golge) return; x.golge.remove(); x.iz.remove(); x.el.classList.remove('is-tasinan'); document.documentElement.classList.remove('dt-surukle'); yut = Date.now();
    if (!uygula || !x.h) return; var b = dk(x.d['baslangic-saati']); tasi(x.d.id, GUN[x.h.g][0], Math.floor(b / 60) === x.h.s ? x.d['baslangic-saati'] : saat(x.h.s * 60));
  }
  function surYaz(){
    var h = hedef(S.x, S.y), b = dk(S.d['baslangic-saati']), sa; S.golge.style.transform = 'translate(' + (S.x - S.dx) + 'px,' + (S.y - S.dy) + 'px)'; S.h = h; S.iz.hidden = !h; if (!h) { $('span', S.golge).textContent = 'Buraya bırakılmaz'; return; }
    sa = Math.floor(b / 60) === h.s ? S.d['baslangic-saati'] : saat(h.s * 60); S.iz.style.gridArea = (h.s - H0 + 2) + '/' + (h.n + 2) + '/span ' + Math.max(1, Math.ceil((dk(sa) % 60 + sureDk(S.d)) / 60)) + '/span 1';
    var C = cakisma(Object.assign({}, S.d, { gun: GUN[h.g][0], 'baslangic-saati': sa }), S.d.id).length; S.iz.classList.toggle('is-cakisma', !!C); S.golge.classList.toggle('is-cakisma', !!C); $('span', S.golge).textContent = GUN[h.g][1] + ' ' + sa + (C ? ' · çakışma var' : '');
  }
  function kaydir(){ /* ekranın kenarına gelince sayfa kayar */
    if (!S || !S.golge) return; var ust = 110 - S.y, alt = S.y - (innerHeight - 70), v = ust > 0 ? -Math.min(14, ust / 5) : alt > 0 ? Math.min(14, alt / 5) : 0; if (v) { window.scrollBy({ top: v, behavior: 'instant' }); surYaz(); } S.raf = requestAnimationFrame(kaydir);
  }
  IZ.addEventListener('pointerdown', function(e){
    son = e.pointerType; yut = 0; var o = e.target.closest('.dt-oge'); if (!o || e.button || e.pointerType === 'touch' || e.target.closest('[data-dt-menu]')) return;
    var r = o.getBoundingClientRect(); S = { el: o, d: ders(o.getAttribute('data-dt-ders')), x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, id: e.pointerId };
  });
  document.addEventListener('pointermove', function(e){
    if (!S || e.pointerId !== S.id) return; S.x = e.clientX; S.y = e.clientY;
    if (!S.golge) {
      if (Math.abs(S.x - S.x0) + Math.abs(S.y - S.y0) < 7) return; menuKapat(); S.golge = document.createElement('div'); S.golge.className = 'dt-golge'; S.golge.style.width = S.w + 'px'; S.golge.innerHTML = '<b>' + esc(S.d['ders-adi']) + '</b><span></span>'; document.body.appendChild(S.golge);
      S.iz = document.createElement('div'); S.iz.className = 'dt-hedef'; IZ.appendChild(S.iz); S.el.classList.add('is-tasinan'); document.documentElement.classList.add('dt-surukle'); S.raf = requestAnimationFrame(kaydir);
    } surYaz();
  });
  document.addEventListener('pointerup', function(e){ if (S && e.pointerId === S.id) surBit(true); }); document.addEventListener('pointercancel', function(){ surBit(false); });
  IZ.addEventListener('dragstart', function(e){ e.preventDefault(); });

  /* ---------- dersin küçük menüsü ---------- */
  var M = null;
  function menuKapat(odakla){ if (!M) return; var b = M.b; M.el.remove(); M = null; if (b && b.isConnected) { b.removeAttribute('aria-expanded'); if (odakla) b.focus({ preventScroll: true }); } }
  function menuAc(o, b){
    var ayni = M && M.b === b; menuKapat(); if (ayni) return; var d = ders(o.getAttribute('data-dt-ders')), E = document.createElement('div'), r = o.getBoundingClientRect(), y; E.className = 'dt-menu'; E.setAttribute('role', 'menu'); E.setAttribute('aria-label', d['ders-adi']);
    E.innerHTML = '<p><b>' + esc(d['ders-adi']) + '</b>' + esc([GUN[gunNo(d.gun)][1] + ' ' + aralik(d), ad('egitmen', d.egitmen), ad('yer', d.yer), d.kontenjan + ' kişi'].filter(Boolean).join(' · ')) + '</p><a role="menuitem" href="ders.html?id=' + encodeURIComponent(d.id) + '"><i class="fa-solid fa-pen" aria-hidden="true"></i>Düzenle</a><button type="button" role="menuitem" data-dt-tasi><i class="fa-solid fa-arrows-up-down-left-right" aria-hidden="true"></i>Taşı</button><button type="button" role="menuitem" data-dt-yanina><i class="fa-solid fa-plus" aria-hidden="true"></i>Bu saate başka ders ekle</button>';
    document.body.appendChild(E); M = { el: E, b: b, d: d }; b.setAttribute('aria-expanded', 'true'); y = r.bottom + 6; if (y + E.offsetHeight > innerHeight - 8) y = Math.max(72, r.top - 6 - E.offsetHeight);
    E.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - E.offsetWidth - 8, r.left)) + scrollX + 'px'; E.style.top = y + scrollY + 'px'; $('a', E).focus({ preventScroll: true });
    E.addEventListener('click', function(e){ var t = e.target.closest('[data-dt-tasi]'), n = e.target.closest('[data-dt-yanina]'); if (!t && !n) return; menuKapat(true); if (t) tasiPencere(d); else eklePencere(d.gun, saat(Math.floor(dk(d['baslangic-saati']) / 60) * 60)); });
    E.addEventListener('keydown', function(e){ var A = $$('a, button', E), i = A.indexOf(document.activeElement), v = { ArrowDown: 1, ArrowUp: -1 }[e.key] || (e.key === 'Tab' ? (e.shiftKey ? -1 : 1) : 0); if (v) { e.preventDefault(); A[(i + v + A.length) % A.length].focus(); } });
  }
  document.addEventListener('keydown', function(e){ son = 'tus'; if (e.key !== 'Escape') return; if (S && S.golge) { e.stopPropagation(); surBit(false); } else if (M) { e.stopPropagation(); menuKapat(true); } }, true);
  document.addEventListener('pointerdown', function(e){ if (M && !M.el.contains(e.target) && !(M.b && M.b.contains(e.target))) menuKapat(); }, true);

  /* ---------- pencereler ---------- */
  function sec(S_, v){ if (!S_) return; var o = $$('button[data-deger]', S_).filter(function(b){ return b.getAttribute('data-deger') === v; })[0], l = $('.ks-deger', S_); S_.setAttribute('data-deger', o ? v : ''); S_.classList.toggle('is-dolu', !!o); $$('button[data-deger]', S_).forEach(function(b){ b.classList.toggle('is-sec', b === o); }); if (l) l.textContent = o ? o.getAttribute('data-ad') : S_.getAttribute('data-bos'); }
  function al(P, a){ var e = $('[data-alan-id="' + a + '"]', P); return !e ? '' : 'value' in e && e.matches('input') ? e.value.trim() : e.getAttribute('data-deger') || ''; }
  function uyari(P, C){ var u = $('[data-dt-cakisma]', P), b = $('.kb-kap-alt-cubuk .btn-acc', P), m = C.join(' '); if ($('span', u).textContent !== m) $('span', u).textContent = m; u.hidden = !C.length; var soz = b.getAttribute('data-dt-soz'); $('span', b).textContent = C.length ? 'Yine de ' + soz.replace('Ders ', '') : soz; }
  function izle(P, f){ P._dtBak = f; f(); }
  ['kb-secim', 'change', 'input'].forEach(function(o){ document.addEventListener(o, function(e){ var P = e.target.closest && e.target.closest('[data-dt-pencere]'); if (P && P._dtBak && $('[data-dt-cakisma]', P)) P._dtBak(); }); });
  function eklePencere(g, s){
    menuKapat(); window.kbAc('dersEkle', 'pencere', function(P){
      $$('input[data-dt-gun]', P).forEach(function(x){ x.checked = x.value === g; }); var z = $('[data-alan-id="baslangic-saati"]', P); z.value = s.replace('.', ':'); P.setAttribute('data-dt-pencere', 'ekle');
      izle(P, function(){ var C = []; gunleri(P).forEach(function(x){ C = C.concat(cakisma({ gun: x, 'baslangic-saati': al(P, 'baslangic-saati'), sure: al(P, 'sure'), yer: al(P, 'yer'), egitmen: al(P, 'egitmen') })); }); uyari(P, C); });
      if (son !== 'touch') setTimeout(function(){ var i = $('[data-alan-id="ders-adi"]', P); if (i) i.focus(); }, 80);
    });
  }
  function gunleri(P){ return $$('input[data-dt-gun]:checked', P).map(function(x){ return x.value; }); }
  function tasiPencere(d){
    window.kbAc('dersTasi', 'pencere', function(P){
      $('.kb-kap-alt', P).textContent = d['ders-adi']; $('.kb-kap-alt', P).hidden = false; P.setAttribute('data-dt-pencere', 'tasi'); P._dtDers = d.id; sec($('[data-alan-id="gun"]', P), d.gun); $('[data-alan-id="baslangic-saati"]', P).value = d['baslangic-saati'].replace('.', ':');
      izle(P, function(){ uyari(P, cakisma(Object.assign({}, d, { gun: al(P, 'gun'), 'baslangic-saati': al(P, 'baslangic-saati') }), d.id)); });
    });
  }
  /* dersi ekler: seçilen her gün ayrı derstir (hazır derslerde olduğu gibi), hepsi birlikte geri alınır */
  function ekleKaydet(P){
    var G = gunleri(P), A = {}, I = []; ['ders-adi', 'baslangic-saati', 'sure', 'yer', 'egitmen', 'kontenjan'].forEach(function(a){ A[a] = al(P, a); });
    G.forEach(function(g){ var id = K.kimlik(A['ders-adi'], function(t){ return !!satir(t) || !!ASIL[t]; }); if (K.yaz(id, Object.assign({}, K.YENI, A, { gun: g }), { yeni: true })) I.push(id); });
    if (I.length < G.length) { I.forEach(function(x){ K.geri(x, null); }); bildir('Bu tarayıcıda kayıt yeri dolu; ders eklenemedi', null, 'hata'); return; }
    window.kbKapat(); if (dar.matches) gun = gunNo(G[0]); esle(true); ciz(); odak(I[0]);
    bildir(A['ders-adi'] + ' eklendi: ' + G.map(function(g){ return GUN[gunNo(g)][1]; }).join(', ') + ' ' + A['baslangic-saati'], function(){ I.forEach(function(x){ K.geri(x, null); }); esle(true); ciz(); });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dt-kaydet]'), P = b && b.closest('.kb-pencere'); if (!P) return;
    if (b.getAttribute('data-dt-kaydet') === 'ekle') { ekleKaydet(P); return; }
    var id = P._dtDers, g = al(P, 'gun'), s = al(P, 'baslangic-saati'), d = ders(id); window.kbKapat(); if (d.gun === g && d['baslangic-saati'] === s) return;
    tasi(id, g, s, true); /* çakışmayı pencerede gördü; ikinci kez sorulmaz */
  });
  document.addEventListener('keydown', function(e){ var P = e.key === 'Enter' && e.target.matches && e.target.matches('.kb-pencere input.finput') && e.target.closest('[data-dt-pencere]'), b = P && $('[data-dt-kaydet]', P); if (b) { e.preventDefault(); b.click(); } });

  /* ---------- tıklamalar ---------- */
  IZ.addEventListener('click', function(e){
    if (e.detail && Date.now() - yut < 400) { /* sürüklemenin ardından gelen fare tıklaması; klavyeninki (detail 0) geçer */ yut = 0; e.preventDefault(); e.stopPropagation(); return; }
    var b = e.target.closest('[data-dt-ekle]'), m = e.target.closest('[data-dt-menu]'), a = e.target.closest('.dt-ders'), p; if (b) { p = b.getAttribute('data-dt-ekle').split('|'); eklePencere(p[0], p[1]); return; }
    if (m) { menuAc(m.closest('.dt-oge'), m); return; } if (a && son === 'touch') { e.preventDefault(); menuAc(a.closest('.dt-oge'), a); }
  });
  IZ.addEventListener('contextmenu', function(e){ var o = e.target.closest('.dt-oge'); if (o && son !== 'touch') { e.preventDefault(); menuAc(o, $('.dt-ders', o)); } });
  T.addEventListener('click', function(e){ var b = e.target.closest('[data-dt-gunsec]'); if (b) { gun = +b.getAttribute('data-dt-gunsec'); ciz(); $('[data-dt-gunsec="' + gun + '"]', T).focus({ preventScroll: true }); } });
  function sekme(p){ var t = $('.sa-form-tab[data-panel="' + p + '"]', T); if (t && !t.classList.contains('is-on')) t.click(); }
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.kpi-card[data-kpi-suz^="#dersListe"]')) sekme('liste'); }, true); /* sayaç listeyi süzer: Liste açılır */

  /* ---------- liste değişince (çöp, geri al, kalıcı silme) kayıt ve takvim de değişir ---------- */
  var GOZ = new MutationObserver(function(R){
    if (yaziyor) return; var O = {}; R.forEach(function(m){ if (m.type === 'attributes') O[m.target.getAttribute('data-satir')] = 1; [m.addedNodes, m.removedNodes].forEach(function(N){ [].forEach.call(N, function(n){ if (n.nodeType === 1 && n.hasAttribute('data-satir')) O[n.getAttribute('data-satir')] = 1; }); }); });
    Object.keys(O).forEach(function(id){ var r = satir(id), k = K.al(id); if (!r) { if (k && k.yeni) K.geri(id, null); else K.yaz(id, {}, { sil: true }); return; } var c = r.getAttribute('data-durum') === 'cop'; if (!!(k && k.cop) !== c || k && k.sil) K.yaz(id, {}, { cop: c, sil: false }); });
    ciz();
  });

  esle(false); ciz(); GOZ.observe(TB, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-durum'] });
  dar.addEventListener('change', function(){ menuKapat(); ciz(); });
  function tazele(){ menuKapat(); esle(true); ciz(); }
  window.addEventListener('storage', function(e){ if (e.key === K.anahtar || e.key === null) tazele(); }); window.addEventListener('pageshow', function(e){ if (e.persisted) tazele(); });
  /* ?durum= ve ?suz- bağlantıları listeyi gösterir */
  document.addEventListener('DOMContentLoaded', function(){ if (/[?&](durum=|suz-|sekme=liste)/.test(location.search)) sekme('liste'); });
})();
