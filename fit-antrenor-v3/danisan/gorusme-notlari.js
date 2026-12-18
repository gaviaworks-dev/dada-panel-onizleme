/* Görüşme notları (sayfaya özel; çekirdek değil): danışanın sekmesindeki zaman akışı (danisan.html) ve tek notun sayfası (not.html).
   Başka sayfalar da bu iki dosyayı yükleyince akışa yazar: seans/randevu sayfası (#seansForm, #randevuForm) ve "Görüşme sonucu" penceresi kendiliğinden bağlanır;
   Mesajlar'daki hızlı not window.gnEkle({ danisan, metin, paylas, sabit }) çağırır.
   Kayıtlar gorusme-notlari-veri.js içinde (window.GN). Çekirdek betiklerinden ÖNCE yüklenir: not.html alanları bileşenler kurulmadan dolar.
   Bu önizlemede sunucu yok: eklenen, düzenlenen, silinen not tarayıcı oturumunda kalır; gerçek sistemde kayıt sunucuya gider.
   Adres: danisan.html?id=<danışan>&sekme=notlar (ya da #notlar) · &not=yeni[&seans=<seans>] ekleme penceresini açar · &not=<not> o nota iner. */
(function(){
  'use strict';
  var A = window.GN; if (!A) return;
  var Q = new URLSearchParams(location.search), DEPO = 'gnNotlar:' + A.panel;
  var GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(x){ return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function duz(h){ var d = new DOMParser().parseFromString('<body>' + String(h || '').replace(/<\/(p|li|h\d|blockquote)>|<br\s*\/?>/g, '$& ') + '</body>', 'text/html'); return d.body.textContent.replace(/\s+/g, ' ').trim(); }
  function kucuk(x){ return String(x || '').toLocaleLowerCase('tr'); }
  function gunYaz(t){ return t ? t.split('-').reverse().join('.') : ''; }
  function gunOku(x){ var m = /(\d{2})\.(\d{2})\.(\d{4})/.exec(x || ''); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; }
  function haftaGunu(t){ var p = t.split('-'); return GUN[new Date(+p[0], p[1] - 1, +p[2]).getDay()]; }
  function bildir(m, geri){ if (window.kbBildir) window.kbBildir(m, geri); }

  /* ---------------- kayıtlar ---------------- */
  function oku(){ try { return JSON.parse(sessionStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  function yazDepo(d){ try { sessionStorage.setItem(DEPO, JSON.stringify(d)); } catch (e) {} }
  function hepsi(){ var d = oku(), L = A.notlar.filter(function(n){ return !d[n.id]; }); Object.keys(d).forEach(function(k){ if (!d[k].yok) L.push(d[k]); }); return L; }
  function notBul(id){ return hepsi().filter(function(n){ return n.id === id; })[0]; }
  function sakla(n){ var d = oku(); d[n.id] = n; yazDepo(d); }
  function seansDepo(){ try { return JSON.parse(sessionStorage.getItem(DEPO + ':seans')) || {}; } catch (e) { return {}; } }
  function seansSakla(s){ var d = seansDepo(); d[s.id] = s; try { sessionStorage.setItem(DEPO + ':seans', JSON.stringify(d)); } catch (e) {} }
  function seanslar(){ var d = seansDepo(); return A.seanslar.filter(function(s){ return !d[s.id]; }).concat(Object.keys(d).map(function(k){ return d[k]; })); }
  function seansHtml(s){ return s.nh || (s.n ? '<p>' + esc(s.n) + '</p>' : ''); }
  function bugun(){ var b = window.kbSimdi ? window.kbSimdi() : null, n = b ? new Date(b.y, b.a, b.g) : new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }
  function seansBul(id){ id = String(id || '').replace(/[. ]/g, '-'); return seanslar().filter(function(s){ return s.id === id; })[0]; }
  function adres(kisi, ek){ return 'danisan.html?id=' + encodeURIComponent(kisi) + '&sekme=notlar' + (ek ? '&' + ek : ''); }
  function seansYaz(s){ return gunYaz(s.t) + ' ' + s.s + ' · ' + s.tur + ' · ' + s.yer; }
  /* not eklenebilecek seanslar: yapılmış ya da günü gelmiş olanlar; istenen seans her durumda listede */
  function seansListe(kisi, istenen){
    var bg = bugun();
    return seanslar().filter(function(s){ return s.k === kisi && (s.id === istenen || (s.t <= bg && !/^(iptal-edildi|ertelendi|gelmedi|onay-bekliyor)$/.test(s.d))); }).sort(function(x, y){ return (y.t + y.s).localeCompare(x.t + x.s); });
  }

  /* ---------------- form alanları: danışan sekmesindeki pencere ve not.html aynı alanları kullanır ---------------- */
  function secim(S, v){
    var ad = ''; $$('[role=listbox] button[data-deger]', S).forEach(function(b){ var on = !!v && b.getAttribute('data-deger') === v; b.classList.toggle('is-sec', on); if (on) ad = b.getAttribute('data-ad'); });
    S.setAttribute('data-deger', ad ? v : ''); S.classList.toggle('is-dolu', !!ad); $('.ks-deger', S).textContent = ad || S.getAttribute('data-bos') || 'Seçin';
  }
  function seansDoldur(S, kisi, v){
    var L = kisi ? seansListe(kisi, v) : [];
    $('[role=listbox]', S).innerHTML = kisi ? L.map(function(s){ return '<button type="button" data-deger="' + esc(s.id) + '" data-ad="' + esc(seansYaz(s)) + '">' + esc(seansYaz(s)) + '</button>'; }).join('') + '<button type="button" data-deger="yok" data-ad="Listede olmayan görüşme">Listede olmayan görüşme</button>' : '<p class="gn-secim-bos">Önce danışanı seç</p>';
    secim(S, v);
  }
  function elden(kok, on){ $$('[data-gn-elden]', kok).forEach(function(x){ x.hidden = !on; }); }
  function doldur(kok, n, kisi){ /* bileşenler kurulmadan önce çalışır: başlangıç değeri özniteliklere yazılır */
    function al(a){ return $('[data-gn-alan="' + a + '"]', kok); }
    var v = n.id ? (n.seans || 'yok') : (n.seans || ''), x;
    if ((x = al('baslik'))) { x.value = n.baslik || ''; x.setAttribute('value', n.baslik || ''); }
    if ((x = al('danisan'))) secim(x, kisi || '');
    if ((x = al('seans'))) seansDoldur(x, kisi, v);
    if ((x = al('tarih'))) { if (n.tarih) x.setAttribute('data-deger', n.tarih); else x.removeAttribute('data-deger'); }
    if ((x = al('yer'))) secim(x, n.yer || '');
    if ((x = al('not'))) $('.ke-alan', x).innerHTML = n.not || '';
    ['karar', 'sonraki'].forEach(function(a){ if ((x = al(a))) { x.value = n[a] || ''; x.textContent = n[a] || ''; } });
    ['paylas', 'sabit'].forEach(function(a){ if ((x = al(a))) { x.checked = !!n[a]; x.toggleAttribute('checked', !!n[a]); } });
    elden(kok, v === 'yok');
  }
  function topla(kok, n){
    function al(a){ return $('[data-gn-alan="' + a + '"]', kok); }
    var s = seansBul(al('seans').getAttribute('data-deger')), E = $('.ke-alan', al('not')), kt = al('tarih'), d = al('danisan');
    return { id: n.id || 'not-' + Date.now().toString(36), danisan: d ? d.getAttribute('data-deger') : n.danisan, seans: s ? s.id : '', hizli: s ? 0 : n.hizli || 0, tarih: s ? s.t : gunOku($('.kt-deger', kt).textContent), yer: s ? '' : al('yer').getAttribute('data-deger'),
      baslik: al('baslik').value.trim(), not: E._kbEditor ? E._kbEditor.getHTML() : E.innerHTML, karar: al('karar').value.trim(), sonraki: al('sonraki').value.trim(), paylas: al('paylas').checked, sabit: !!(al('sabit') && al('sabit').checked) };
  }
  document.addEventListener('kb-secim', function(e){
    var S = e.target.closest && e.target.closest('[data-gn-alan="seans"]'); if (S) elden(S.closest('.kb-kap-govde, form, [data-form]'), S.getAttribute('data-deger') === 'yok');
  });

  /* eski liste: ⋯ menüsündeki Danışan Kartı, menünün açıldığı satırdaki danışana gider */
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('[data-gn-kart]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (r) a.href = adres(r.getAttribute('data-danisan')); }, true);

  /* ---------------- başka sayfalardan akışa yazma ---------------- */
  window.gnEkle = function(o){ /* hızlı not: seansı yok, bugünün tarihiyle */
    var m = String(o.metin || '').trim(); if (!m || !A.kisi[o.danisan]) return false;
    sakla({ id: 'not-' + Date.now().toString(36), danisan: o.danisan, seans: '', tarih: bugun(), yer: '', baslik: 'Hızlı not', hizli: 1, not: m.split(/\n+/).map(function(x){ return '<p>' + esc(x) + '</p>'; }).join(''), karar: '', sonraki: '', paylas: !!o.paylas, sabit: !!o.sabit }); return true;
  };
  function sonucId(b){ var m = b.closest('.kb-diger-menu'), r = (m && m._satir) || b.closest('tr[data-satir], .act-row, [data-ce-oge]'), a = r && (r.querySelector('a[href*="randevu.html?id="]') || (r.matches('a[href*="randevu.html?id="]') && r)); return r ? (r.getAttribute('data-satir') || (a && new URL(a.href).searchParams.get('id')) || '') : Q.get('id') || A.ilkSeans; }
  var sonucIs = '';
  document.addEventListener('click', function(e){ /* "Görüşme sonucu" penceresindeki özet seansın notuna eklenir */
    var t = e.target.closest && e.target; if (!t) return; var b = t.closest('[data-ce-ac="ceSonuc"]'); if (b) { sonucIs = sonucId(b); return; }
    b = t.closest('[data-ce-gonder]'); var k = b && b.closest('.kb-pencere, .kb-cekmece'), o = k && $('#ceSonucOzet', k), v = o && o.value.trim(); if (!v || window.kbEksikler($('.kb-kap-govde', k)).length) return;
    var s = seansBul(sonucIs); if (!s) return; s = Object.assign({}, s); var d = $('[data-ce-ad="sonuc"]', k); if (d) s.d = d.getAttribute('data-deger');
    var eski = seansHtml(s); s.nh = eski + '<p>' + esc(v).replace(/\n/g, '<br>') + '</p>'; s.n = duz(s.nh); seansSakla(s);
  }, true);
  var SF = $('#seansForm, #randevuForm');
  if (SF) {
    var SM = $('#icerik'), syeni = Q.get('yeni') === '1', sid = syeni ? '' : Q.get('id') || A.ilkSeans, st = sid && seansDepo()[sid], sE = $('.kb-editor[data-editor-ad="' + A.seansAlan + '"] .ke-alan', SF);
    var et = function(ad){ var b = $('[aria-label="' + ad + '"]', SM); return b && b.closest('.kb-secim, .kb-tarih-sec'); };
    if (st) { if (sE) sE.innerHTML = seansHtml(st); if (et(A.seansDurum)) secim(et(A.seansDurum), st.d); } /* bu oturumda yazılan not sayfaya geri gelir */
    window.addEventListener('load', function(){
      var kb = $('.kb-kaydet [data-kaydet]', SM); if (!kb || !sE) return;
      kb.addEventListener('click', function(){
        if (window.kbEksikler(SF).length) return; var html = sE._kbEditor ? sE._kbEditor.getHTML() : sE.innerHTML, n = duz(html), tarih = gunOku($('.kt-deger', et('Tarih')).textContent), saat = $('.kt-deger', et('Saat')).textContent.trim(), kim = et('Danışan').getAttribute('data-deger'), eski = seansBul(sid), p = $('input[aria-label="Özeti danışanla paylaş"]', SF);
        if (!sid) sid = gunYaz(tarih).replace(/\./g, '-') + '-' + saat.replace('.', '-') + (seansBul(gunYaz(tarih) + ' ' + saat) ? '-' + kim : '');
        var y = { id: sid, k: kim, t: tarih, s: saat, tur: $('.ks-deger', et('Tür')).textContent.trim(), yer: $('.ks-deger', et('Yer')).textContent.trim(), d: et(A.seansDurum).getAttribute('data-deger'), n: n, nh: n ? html : '' }; if (p && n) y.p = p.checked ? 1 : 0; if (!eski || eski.yeni) y.yeni = 1; seansSakla(y);
      });
    });
    return;
  }

  /* ---------------- not.html: tek not ---------------- */
  var F = $('[data-gn-form]');
  if (F) {
    var M = $('#icerik'), yeni = Q.get('yeni') === '1', kisiQ = A.kisi[Q.get('danisan')] ? Q.get('danisan') : '';
    if (yeni && kisiQ) { location.replace(adres(kisiQ, 'not=yeni' + (Q.get('seans') ? '&seans=' + encodeURIComponent(Q.get('seans')) : ''))); return; } /* yeni not danışanın sekmesinde yazılır */
    var N = yeni ? {} : notBul(Q.get('id') || A.notlar[0].id);
    if (!N) { $('.form-layout', M).hidden = true; $('.kb-kaydet', M).hidden = true; $('[data-gn-sil]', M).hidden = true; $('[data-gn-yok]', M).hidden = false; $('.ph-sub', M).textContent = 'Bu adreste kayıt yok'; $('[data-gn-geri]', M).href = 'index.html'; return; }
    M.setAttribute('data-kayit-varsayilan', N.id || ''); /* kaydı bu betik doldurdu; ortak doldurma üstüne yazmasın */
    doldur(M, N, N.danisan);
    var geri = function(k){ return k ? adres(k) : 'index.html'; };
    if (N.id) {
      $('.ph-sub', M).textContent = [A.kisi[N.danisan], gunYaz(N.tarih)].join(' · ');
      $('[data-gn-geri]', M).href = geri(N.danisan); $('[data-gn-sil]', M).setAttribute('data-sonra-git', geri(N.danisan));
    } else $('[data-gn-geri]', M).href = 'index.html';
    document.addEventListener('kb-onaylandi', function(e){ if (e.target.matches && e.target.matches('[data-gn-sil]')) { N.yok = 1; sakla(N); } });
    document.addEventListener('kb-secim', function(e){ /* danışan değişince seans listesi de değişir */
      if (!e.target.matches || !e.target.matches('[data-gn-alan="danisan"]') || window.kbDolduruluyor) return;
      var S = $('[data-gn-alan="seans"]', M), y = S.cloneNode(true); y.removeAttribute('data-kuruldu'); var btn = $('.kb-secim-btn', y); btn.setAttribute('aria-expanded', 'false');
      if (!$('.kb-secim-menu', y)) { var m = document.getElementById(btn.getAttribute('data-acilir')); if (m) y.appendChild(m); }
      $('.kb-secim-menu', y).classList.remove('open'); seansDoldur(y, e.target.getAttribute('data-deger'), ''); S.replaceWith(y); window.kbSecimKur(y.parentNode); elden(M, false);
    });
    window.addEventListener('load', function(){
      $('.kb-kaydet [data-kaydet]', M).addEventListener('click', function(){
        if (window.kbEksikler(F).length) return; var ilk = !N.id; N = topla(M, N); sakla(N);
        if (ilk) { window.kbGecisOnayli = true; setTimeout(function(){ location.href = adres(N.danisan, 'not=' + N.id); }, 700); return; }
        $('.ph-sub', M).textContent = [A.kisi[N.danisan], gunYaz(N.tarih)].join(' · '); $('[data-gn-geri]', M).href = geri(N.danisan); $('[data-gn-sil]', M).setAttribute('data-sonra-git', geri(N.danisan));
      });
    });
    return;
  }

  /* ---------------- danisan.html: sekme ---------------- */
  var K = $('[data-gn]'); if (!K) return;
  var kisi = A.kisi[Q.get('id')] ? Q.get('id') : A.varsayilan, akis = $('[data-gn-akis]', K), ara = $('[data-gn-ara]', K), copK = $('[data-gn-cop]', K), SINIR = 20, sinir = SINIR, copAcik = false;
  if (Q.get('id') === A.varsayilan) $('#icerik').setAttribute('data-kayit-varsayilan', A.varsayilan); /* sayfanın kendi örneği zaten bu danışan; ortak doldurma üstüne yazmasın */
  var P = K.closest('.sa-form-panel'), sekme = $('.sa-form-tab[data-panel="' + P.id + '"]');

  function satirlar(){
    var N = hepsi().filter(function(n){ return n.danisan === kisi; }), bagli = {}; N.forEach(function(n){ if (n.seans) bagli[n.seans] = 1; });
    /* seansın kendi sayfasında yazılmış not: görüşme notu yoksa akışta kendi satırı olur, varsa o notun altında görünür */
    seanslar().forEach(function(s){ if (s.k === kisi && s.n && !bagli[s.id]) N.push({ kaynak: 1, id: 'seans-' + s.id, seans: s.id, tarih: s.t, not: seansHtml(s), paylas: s.p }); });
    return N.map(function(n){ var s = seansBul(n.seans); return { n: n, s: s, sira: n.tarih + (s ? s.s : '') + n.id }; }).sort(function(x, y){ return y.sira.localeCompare(x.sira); });
  }
  function metin(x){ var n = x.n, s = x.s; return kucuk([n.baslik, duz(n.not), n.karar, n.sonraki, gunYaz(n.tarih), s && s.tur, s ? s.yer : A.yer[n.yer], s && s.n, n.kaynak ? '' : n.paylas ? 'Danışanla paylaşıldı' : A.ozel].join(' ')); }
  function bolum(ad, v, html){ return v ? '<div class="gn-bolum"><dt>' + ad + '</dt><dd>' + (html ? v : esc(v).replace(/\n/g, '<br>')) + '</dd></div>' : ''; }
  function kart(x){
    var n = x.n, s = x.s, yer = s ? s.yer : A.yer[n.yer], ayni = s && s.n && kucuk(s.n) === kucuk(n.baslik);
    return '<li class="gn-not" data-gn-not="' + esc(n.id) + '" tabindex="-1">' +
      '<div class="gn-zaman"><b>' + gunYaz(n.tarih) + '</b><span>' + haftaGunu(n.tarih) + (s ? ' ' + s.s : '') + '</span></div>' +
      '<div class="gn-ic"><div class="gn-ust"><div class="gn-bas">' + (n.kaynak || n.baslik ? '<h3>' + esc(n.kaynak ? A.seansNotu : n.baslik) + '</h3>' : '') +
      '<p class="gn-seans">' + (s ? (s.yeni ? '<span>' + esc(s.tur) + '</span>' : '<a class="kb-bag" href="' + esc(A.seansSayfa + s.id) + '">' + esc(s.tur) + '</a>') : '<span>' + (n.hizli ? 'Mesajlar’dan eklendi' : A.seansYok) + '</span>') + (yer ? '<span>' + esc(yer) + '</span>' : '') + (n.kaynak && n.paylas == null ? '' : '<span>' + (n.paylas ? 'Danışanla paylaşıldı' : A.ozel) + '</span>') + (n.sabit ? '<span>Sabitlendi</span>' : '') + '</p></div>' +
      (n.kaynak ? '' : '<div class="row-acts"><a class="ia-btn" href="not.html?id=' + encodeURIComponent(n.id) + '" data-gn-duzenle aria-label="Notu düzenle" title="Düzenle"><i class="fa-solid fa-pen" aria-hidden="true"></i></a><button type="button" class="ia-btn danger" data-gn-kaldir aria-label="' + A.silAd + '" title="' + A.silAd + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button></div>') + '</div>' +
      '<dl class="gn-metin">' + bolum('Ne konuşuldu', n.not, true) + bolum('Alınan kararlar', n.karar) + bolum('Sonraki adım', n.sonraki) + (s && s.n && !n.kaynak && !ayni ? bolum(A.seansNotu, seansHtml(s), true) : '') + '</dl></div></li>';
  }
  function bos(ikon, bas, alt){ return '<div class="pnl-empty"><div class="pe-ico"><i class="fa-solid ' + ikon + '" aria-hidden="true"></i></div><h2>' + bas + '</h2><p>' + alt + '</p></div>'; }
  function ciz(){
    var v = kucuk(ara.value.trim()), T = satirlar(), L = T.filter(function(x){ return !v || metin(x).indexOf(v) > -1; }), h = '', ay = '', sb = L.filter(function(x){ return x.n.sabit; }), D = L.filter(function(x){ return !x.n.sabit; });
    ara.closest('.gn-ara').hidden = !T.length;
    if (!L.length) h = T.length ? bos('fa-magnifying-glass', 'Bu aramayla not bulunamadı', 'Arama metnini kısaltmayı dene.') : bos('fa-note-sticky', 'Henüz görüşme notu yok', 'İlk notu “Not Ekle” ile yaz.');
    if (sb.length) h += '<h3 class="gn-ay">Sabitlenenler</h3><ol class="gn-liste">' + sb.map(kart).join('') + '</ol>';
    D.slice(0, sinir).forEach(function(x){ var p = x.n.tarih.split('-'), a = AY[p[1] - 1] + ' ' + p[0]; if (a !== ay) { h += (ay ? '</ol>' : '') + '<h3 class="gn-ay">' + a + '</h3><ol class="gn-liste">'; ay = a; } h += kart(x); }); if (ay) h += '</ol>';
    if (D.length > sinir) h += '<button type="button" class="btn btn-ghost btn-sm" data-gn-daha>Daha eski ' + (D.length - sinir) + ' notu göster</button>';
    akis.innerHTML = h;
    var d = oku(), C = A.cop ? Object.keys(d).filter(function(k){ return d[k].yok && d[k].danisan === kisi; }).map(function(k){ return d[k]; }) : [];
    copK.hidden = !C.length; if (!C.length) copAcik = false;
    copK.innerHTML = C.length ? '<button type="button" class="btn btn-ghost btn-sm" data-gn-cop-ac aria-expanded="' + copAcik + '"><i class="fa-solid fa-trash" aria-hidden="true"></i>Çöp (' + C.length + ')</button>' + (copAcik ? '<div class="act-list">' + C.map(function(n){ return '<div class="act-row"><span class="act-info"><b>' + esc(n.baslik || duz(n.not).slice(0, 60)) + '</b><span>' + gunYaz(n.tarih) + '</span></span><button type="button" class="btn btn-ghost btn-sm" data-gn-geri-al="' + esc(n.id) + '"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i>Geri Al</button></div>'; }).join('') + '</div>' : '') : '';
  }
  function in_(id){ var e = $$('[data-gn-not]', akis).filter(function(x){ return x.getAttribute('data-gn-not') === id; })[0]; if (!e) return; $$('.is-yeni', akis).forEach(function(x){ x.classList.remove('is-yeni'); }); e.classList.add('is-yeni'); e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); }
  function pencere(n){
    var T = document.getElementById('gnForm'); doldur(T.content, n, kisi);
    T.setAttribute('data-baslik', n.id ? 'Görüşme Notunu Düzenle' : 'Görüşme Notu Ekle'); T.setAttribute('data-alt', A.kisi[kisi]); $('[data-gn-kaydet] span', T.content).textContent = n.id ? 'Güncelle' : 'Notu Kaydet';
    window.kbAc('gnForm', 'pencere', function(k){
      $('[data-gn-kaydet]', k).addEventListener('click', function(){
        var g = $('.kb-kap-govde', k); if (window.kbEksikler(g).length) return; /* eksik alanı ortak denetim işaretler */
        var y = topla(g, Object.assign({}, n, { danisan: kisi })); sakla(y); window.kbKapat(); ara.value = ''; sinir = Math.max(sinir, SINIR); ciz(); if (!$$('[data-gn-not]', akis).some(function(x){ return x.getAttribute('data-gn-not') === y.id; })) { sinir = 1e4; ciz(); }
        in_(y.id); bildir(n.id ? 'Görüşme notu güncellendi' : 'Görüşme notu eklendi');
      });
    });
  }
  ara.addEventListener('input', function(e){ e.stopPropagation(); sinir = SINIR; ciz(); }); /* arama, danışan formunu "değişti" saymaz */
  ara.addEventListener('keydown', function(e){ if (e.key === 'Enter') e.preventDefault(); });
  P.addEventListener('click', function(e){
    var b, o = e.target.closest('[data-gn-not]'), n = o && notBul(o.getAttribute('data-gn-not'));
    if (e.target.closest('[data-gn-ekle]')) { pencere({}); return; }
    if (n && e.target.closest('[data-gn-duzenle]')) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); pencere(n); return; }
    if (n && e.target.closest('[data-gn-kaldir]')) {
      window.kbOnay({ tehlike: true, ikon: 'fa-trash', baslik: A.silBaslik, metin: A.silMetin, evet: A.silAd, evetIs: function(){ var y = Object.assign({}, n, { yok: 1 }); sakla(y); ciz(); bildir(A.silindi, function(){ sakla(n); ciz(); in_(n.id); }); } }); return;
    }
    if (e.target.closest('[data-gn-daha]')) { sinir += SINIR; ciz(); return; }
    if (e.target.closest('[data-gn-cop-ac]')) { copAcik = !copAcik; ciz(); return; }
    if ((b = e.target.closest('[data-gn-geri-al]'))) { var y = oku()[b.getAttribute('data-gn-geri-al')]; delete y.yok; sakla(y); ciz(); in_(y.id); bildir('Görüşme notu geri alındı'); }
  });
  ciz();
  window.addEventListener('pageshow', function(e){ if (e.persisted) ciz(); });
  function hashle(){ if (/^#(notlar|sekme=notlar)$/.test(location.hash)) sekme.click(); }
  window.addEventListener('hashchange', hashle);
  window.addEventListener('load', function(){
    ciz(); hashle(); if (Q.get('sekme') !== 'notlar' && !Q.get('not')) return; sekme.click();
    var h = Q.get('not'); if (h === 'yeni') { var s = seansBul(Q.get('seans')); pencere({ seans: s && s.k === kisi ? s.id : '' }); } else if (h) { if (!$$('[data-gn-not]', akis).some(function(x){ return x.getAttribute('data-gn-not') === h; })) { sinir = 1e4; ciz(); } in_(h); }
    else { var kr = sekme.closest('.pnl-card'); if (kr.getBoundingClientRect().top > innerHeight * .6) kr.scrollIntoView({ block: 'start' }); }
    /* sayfa yenilenince pencere yeniden açılmasın */
    if (h === 'yeni') { Q.delete('not'); Q.delete('seans'); history.replaceState(null, '', location.pathname + '?' + Q); }
  });
})();
