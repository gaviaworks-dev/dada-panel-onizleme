/* Şubenin verisi (madde 98) · Salon Sayfası ekranları, ekip/sube.html ve ekip/subeler.html aynı kaydı okur ve yazar.
   sube-sec.js'ten hemen SONRA, öbür betiklerden ÖNCE bağlanır: değerler bileşenler kurulmadan sayfaya yazılır (gerçek sistemde bunu sunucu basar).
   Değer sırası: sayfadaki ana salon değeri → ana salonun kaydı → şubenin hazır bilgisi (HAZIR) → şubenin kaydı. Son ikisi yoksa alan ana salondan gelir.
   Kayıt (localStorage dadaSube:fit):
     { "<kod>": {
         alan:   { "<data-alan-id>": değer, "saat:salon|havuz|ek": ["1|07.00|23.00", … 7 gün] },     ana salondakiyle aynı değer yazılmaz
         kayit:  { ozelgun|salonalan: { "<kayıt>": { alan, yazi, cop: true, sil: true } } },        yalnız değişen ve eklenen kayıt
         galeri: [ { d: {veri nitelikleri}, h: {hücre: yazı}, ad, url, hal: [sınıf, yazı] } … ],     bütün sıra
         onay:   { "<sayfa>": "ISO" } },                                                             gönderilen ve onay bekleyen bölümler
       yeni: { "<kod>": { ad } } }
   Kapak ve logo burada durmaz: isletme-gorsel.js, kimliği "ornek-spor-merkezi-<kod>". */
(function(){
  'use strict';
  var DS = window.dadaSube, M = document.getElementById('icerik'); if (!DS || !M) return;
  var KOD = DS.kod, ANA = DS.ana, SAYFA = DS.sayfa, Q = new URLSearchParams(location.search), YENI = Q.get('yeni') === '1', SUBE = SAYFA === 'ekip.sube', has = function(o, k){ return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(x){ return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function bildir(m, t){ if (window.kbBildir) window.kbBildir(m, null, t); }
  function es(a, b){ return JSON.stringify(a) === JSON.stringify(b); }

  /* ---------- şubelerin hazır bilgisi ---------- */
  function sb(ad, yil, m2, ilce, semt, adres, ulasim, en, boy, tel, yetkili){ var k = DS.liste.filter(function(x){ return x.ad === ad; })[0]; return { 'sube-adi': ad, 'kayit-turu': 'merkeze-bagli-sube', 'acilis-yili': yil, 'toplam-alan-m': m2, 'ilce': ilce, 'mahalle-semt': semt, 'acik-adres': adres, 'ulasim-notu': ulasim, 'enlem': en, 'boylam': boy, 'telefon': tel, 'sube-yetkilisi': yetkili }; }
  var HAZIR = {
    atasehir: sb('Ataşehir', '2022', '1800', 'Ataşehir', 'Barbaros', 'Örnek Bulvarı No: 40, Barbaros Mahallesi, Ataşehir / İstanbul', 'Metro Ataşehir durağına 6 dk · AVM otoparkı', '40,9923', '29,1244', '0 (216) 000 00 01', 'sibel-ay'),
    maltepe: sb('Maltepe', '', '', 'Maltepe', 'Cevizli', 'Örnek Caddesi No: 7, Cevizli Mahallesi, Maltepe / İstanbul', 'Marmaray Cevizli durağına 5 dk', '40,9357', '29,1307', '0 (216) 000 00 02', 'okan-er'),
    bahcelievler: sb('Bahçelievler', '', '', 'Bahçelievler', 'Yenibosna', 'Örnek Sokak No: 21, Yenibosna, Bahçelievler / İstanbul', 'Metrobüs Yenibosna durağına 8 dk', '40,9982', '28,8507', '0 (212) 000 00 03', 'kerem-aydin'),
    bakirkoy: sb('Bakırköy', '', '', 'Bakırköy', 'Kartaltepe', 'Örnek Caddesi No: 3, Kartaltepe Mahallesi, Bakırköy / İstanbul', 'Marmaray Bakırköy durağına 3 dk', '40,9819', '28,8772', '0 (212) 000 00 04', '')
  };
  Object.keys(HAZIR).forEach(function(k){ HAZIR[k]['e-posta'] = k + '@ornek-spor.ornek'; }); HAZIR.bakirkoy['sitede-yayinda'] = false;
  var BEKLEYEN = { bakirkoy: 1 }, DERS = { kadikoy: 11, atasehir: 9 }, YETKILI = { 'kerem-aydin': 'Kerem Aydın', 'sibel-ay': 'Sibel Ay', 'okan-er': 'Okan Er', 'melis-ar': 'Melis Ar' };
  /* yalnız şubenin kendi bilgisi: ana salondan gelmez, işaret taşımaz */
  var KENDI = /^(sube-adi|kayit-turu|bagli-oldugu-merkez|acilis-yili|sube-yetkilisi|fatura-bilgisi|isyeri-acma-ruhsati|sitede-yayinda|salonlar-listesinde-.*|merkezin-.*)$/, GORSEL = /^(kapak|logo)(-aciklamasi)?$/;
  var OLANAK = ['antrenman-alanlari', 'su-ve-dinlenme', 'konfor', 'erisim', 'hizmetler', 'ekipman-markalari', 'kardiyo-makinesi-sayisi', 'squat-rack-guc-kafesi', 'dambil-araligi', 'havuz-olcusu', 'listede-olmayan-olanak'];
  var ADI = { 'salon.bilgiler': 'Salon bilgileri', 'salon.konum': 'Adres ve iletişim', 'salon.gorseller': 'Görseller', 'salon.saatler': 'Çalışma saatleri', 'salon.olanaklar': 'Ekipman ve olanaklar', 'salon.alan': 'Salon alanları', 'salon.ozel-gun': 'Tatil ve özel günler', 'ekip.sube': 'Şube bilgileri' };
  var YER = { 'salon.bilgiler': 'index.html', 'salon.konum': 'konum.html', 'salon.gorseller': 'gorseller.html', 'salon.saatler': 'saatler.html', 'salon.olanaklar': 'olanaklar.html', 'salon.alan': 'alanlar.html', 'salon.ozel-gun': 'ozel-gunler.html' };

  /* ---------- alan okuma ve yazma: ilk hâl (bileşen kurulmadan) ve canlı hâl ---------- */
  function saatMi(e){ return e.classList.contains('dp-saat-blok'); }
  function ruhsat(e, canli){ return $$('.kb-dosya-oge' + (canli ? ':not(.is-yukleniyor)' : ''), e).map(function(o){ return [o.getAttribute('data-ad') || '', o.getAttribute('data-boyut') || '']; }); }
  function okuIlk(e){
    if (saatMi(e)) return $$('.dp-saat', e).map(function(r){ return [$('.toggle input', r).hasAttribute('checked') ? '1' : '0'].concat($$('[data-ds]', r).map(function(x){ return x.getAttribute('data-deger') || ''; })).join('|'); });
    if (e.matches('input[type=checkbox]')) return e.hasAttribute('checked');
    if (e.classList.contains('kb-dosya')) return ruhsat(e);
    if (e.hasAttribute('data-video')) return e.getAttribute('data-ilk') ? { ad: e.getAttribute('data-ilk'), alt: e.getAttribute('data-ilk-alt') || '' } : null;
    if (e.hasAttribute('data-ft-gorsel')) return e.getAttribute('data-ornek') ? { ad: e.getAttribute('data-ornek'), url: e.getAttribute('data-ornek-url') || '' } : null;
    if (e.matches('.kb-secim, [data-bagla], .kb-tarih-sec')) return e.getAttribute('data-deger') || '';
    if (e.matches('textarea')) return e.textContent;
    if (e.matches('input')) return e.getAttribute('value') || '';
    return e.innerHTML.trim();
  }
  function okuCanli(e){
    function nokta(v){ return /^\d\d:\d\d$/.test(v) ? v.replace(':', '.') : v; }
    if (saatMi(e)) return $$('.dp-saat', e).map(function(r){ return [$('.toggle input', r).checked ? '1' : '0'].concat($$('[data-ds]', r).map(function(x){ return nokta(x.value || ''); })).join('|'); });
    if (e.matches('input[type=checkbox]')) return e.checked;
    if (e.classList.contains('kb-dosya')) return ruhsat(e, true);
    if (e.hasAttribute('data-video')) return e.kbVideo ? { ad: e.kbVideo.ad, alt: e.kbVideo.alt || '' } : null;
    if (e.hasAttribute('data-ft-gorsel')) return e.kbGorsel ? { ad: e.kbGorsel.ad || 'gorsel', url: KUCUK[e.kbGorsel.url] || e.kbGorsel.url || '' } : null;
    if (e.classList.contains('kb-tarih-sec')) return nokta(typeof e.value === 'string' ? e.value : e.getAttribute('data-deger') || '');
    if (e.hasAttribute('data-bagla')) return e.kbDeger ? e.kbDeger().join('|') : e.getAttribute('data-deger') || '';
    if (e.classList.contains('kb-secim')) return e.getAttribute('data-deger') || '';
    if (e.matches('input[type=tel]')) { var T = e.closest('.kb-tel'), k = T && $('.kb-secim', T); return e.value.trim() ? '+' + (k ? k.getAttribute('data-deger') : '90') + ' ' + e.value.trim() : ''; }
    if (e.matches('input, textarea')) return e.value;
    return e._kbEditor ? (e._kbEditor.isEmpty ? '' : e._kbEditor.getHTML()) : e.innerHTML.trim();
  }
  function yazIlk(e, v){
    if (saatMi(e)) { $$('.dp-saat', e).forEach(function(r, i){ var p = String(v[i] || '0').split('|'), k = $('.toggle input', r); if (p[0] === '1') k.setAttribute('checked', ''); else k.removeAttribute('checked'); k.checked = p[0] === '1'; $$('[data-ds]', r).forEach(function(x, n){ x.setAttribute('data-deger', p[n + 1] || ''); }); }); return; }
    if (e.matches('input[type=checkbox]')) { if (v) e.setAttribute('checked', ''); else e.removeAttribute('checked'); e.checked = !!v; return; }
    if (e.classList.contains('kb-dosya')) { $$('.kb-dosya-oge', e).forEach(function(o){ o.remove(); }); (v || []).forEach(function(x){ var o = document.createElement('div'); o.className = 'kb-dosya-oge'; o.setAttribute('data-ad', x[0]); if (x[1]) o.setAttribute('data-boyut', x[1]); e.appendChild(o); }); return; }
    if (e.hasAttribute('data-video')) { if (v) { e.setAttribute('data-ilk', v.ad); e.setAttribute('data-ilk-alt', v.alt || ''); } else { e.removeAttribute('data-ilk'); e.removeAttribute('data-ilk-alt'); } return; }
    if (e.hasAttribute('data-ft-gorsel')) { if (v) { e.setAttribute('data-ornek', v.ad); if (v.url) e.setAttribute('data-ornek-url', v.url); } else { e.removeAttribute('data-ornek'); e.removeAttribute('data-ornek-url'); } return; }
    if (e.classList.contains('kb-secim')) { var o = null; $$('.kb-secim-liste button[data-deger]', e).forEach(function(b){ var on = b.getAttribute('data-deger') === v; if (on) o = b; b.classList.toggle('is-sec', on); }); e.setAttribute('data-deger', v); e.classList.toggle('is-dolu', !!v); $('.ks-deger', e).textContent = o ? o.getAttribute('data-ad') || tz(o.textContent) : e.getAttribute('data-bos') || 'Seçin'; return; }
    if (e.matches('[data-bagla], .kb-tarih-sec')) { e.setAttribute('data-deger', v); return; }
    if (e.matches('textarea')) { e.textContent = v; e.value = v; return; }
    if (e.matches('input')) { e.setAttribute('value', v); e.value = v; return; }
    e.innerHTML = v || '<p></p>';
  }
  /* biçim farkı (07.00 / 07:00 · 0 (216) / +90 216 · metnin sarmalı) değişiklik sayılmaz */
  function sade(v, e){
    if (v && typeof v === 'object') return JSON.stringify(v); v = String(v == null ? '' : v);
    if (e && e.matches('input[type=tel]')) return v.replace(/[^\d•]/g, '').replace(/^0+/, '').replace(/^(?=\d{0,3}[\d•]{7,10}$)(?!90[\d•]{10})/, '90');
    if (e && e.matches('.ke-alan')) return tz(v.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&'));
    return tz(v);
  }
  function alanlar(){
    var A = {}; $$('[data-form] [data-alan-id], [data-form] .dp-saat-blok', M).forEach(function(e){
      if (e.closest('[data-liste], .kb-blok')) return; var id = saatMi(e) ? 'saat:' + (KAYIT ? 'alan' : e.hasAttribute('data-dp-havuz') ? 'havuz' : e.closest('#bol-ek-saat, [data-saat-ek]') ? 'ek' : 'salon') : e.getAttribute('data-alan-id');
      if (!has(A, id) && !GORSEL.test(id)) A[id] = e;
    }); return A;
  }

  /* ---------- görsel küçültme: yüklenen dosyanın geçici adresi kalıcı küçük kopyaya çevrilir ---------- */
  var KUCUK = {};
  function kucult(L, bitti){
    var n = L.length; if (!n) { bitti(); return; }
    L.forEach(function(u){ var i = new Image(); function son(v){ KUCUK[u] = v; if (!--n) bitti(); } i.onerror = function(){ son(''); };
      i.onload = function(){ try { var o = Math.min(1, 800 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.round(i.naturalWidth * o) || 1; c.height = Math.round(i.naturalHeight * o) || 1; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); son(c.toDataURL('image/jpeg', .74)); } catch (e) { son(''); } }; i.src = u; });
  }
  function geciciler(){
    var L = []; function bak(u){ if (u && (/^blob:/.test(u) || (/^data:/.test(u) && u.length > 280000)) && !has(KUCUK, u) && L.indexOf(u) < 0) L.push(u); }
    $$('[data-form] [data-ft-gorsel][data-alan-id]', M).forEach(function(e){ if (!GORSEL.test(e.getAttribute('data-alan-id')) && e.kbGorsel) bak(e.kbGorsel.url); });
    if (GAL) galSatir().forEach(function(r){ bak(resim(r)); }); return L;
  }

  /* ---------- galeri ---------- */
  var GAL = $('[data-form] [data-ig-galeri]', M), GORN = GAL && $('tr[data-satir]', GAL).cloneNode(true), NIT = ['satir', 'durum', 'baslik', 'alan', 'deger-aciklama', 'deger-alan', 'deger-kapak', 'deger-gorsel'];
  function galSatir(){ return $$('tbody[data-satirlar] tr[data-satir]', GAL).filter(function(r){ return r.getAttribute('data-durum') !== 'cop'; }); }
  function resim(r){ var t = $('.rcp-thumb', r), m = t && /url\(["']?(.*?)["']?\)\s*$/.exec(t.style.backgroundImage || ''); return m ? m[1] : r.getAttribute('data-deger-gorsel-url') || ''; }
  function galOku(){ return galSatir().map(function(r){ var d = {}, h = {}, u = resim(r), p = $('.pstat', r); NIT.forEach(function(n){ if (r.hasAttribute('data-' + n)) d[n] = r.getAttribute('data-' + n); }); $$('[data-hucre]', r).forEach(function(x){ h[x.getAttribute('data-hucre')] = tz(x.textContent); }); return { d: d, h: h, ad: tz(($('.rcp-by', r) || {}).textContent), url: KUCUK[u] || u, hal: p ? [p.className, tz(p.textContent)] : null }; }); }
  function galYaz(L){ var tb = $$('tbody[data-satirlar]', GAL)[0]; $$('tr[data-satir]', GAL).forEach(function(r){ if (!r.closest('template')) r.remove(); }); L.forEach(function(k){
    var r = GORN.cloneNode(true); NIT.forEach(function(n){ if (has(k.d, n)) r.setAttribute('data-' + n, k.d[n]); else r.removeAttribute('data-' + n); }); r.setAttribute('data-ara', [k.h.aciklama, k.h.alan].join(' '));
    $$('[data-hucre]', r).forEach(function(x){ x.textContent = k.h[x.getAttribute('data-hucre')] || ''; }); $('.rcp-by', r).textContent = k.ad; $('.rcp-thumb', r).style.backgroundImage = k.url ? 'url("' + k.url + '")' : ''; if (/^data:/.test(k.url)) r.setAttribute('data-deger-gorsel-url', k.url);
    if (k.hal) { $('.pstat', r).className = k.hal[0]; $('.pstat', r).textContent = k.hal[1]; } tb.appendChild(r); }); }
  function galIz(L){ return JSON.stringify(L.map(function(k){ return [k.d, k.ad, k.url]; })); }

  /* ---------- liste kayıtları: özel günler ve salon alanları ---------- */
  var TUR = {
    ozelgun: { ad: 'ad', sayfa: 'ozel-gun.html', liste: 'ozel-gunler.html', ilk: 'yilbasi-gecesi', hucre: function(k){ var a = k.alan, t = gun(a['baslangic-tarihi']), b = gun(a['bitis-tarihi']), g = (a['bitis-tarihi'] || a['baslangic-tarihi'] || '') < bugun(), s = a['gun-durumu'] === 'kapali' ? 'Kapalı' : a.acilis && a.kapanis ? a.acilis + '–' + a.kapanis : '—';
      return { yazi: [t + (b && b !== t ? ' – ' + b : ''), s, k.yazi.kapsam || 'Bütün salon'], hal: g ? ['gecti', 'info', 'Geçti'] : ['planlandi', 'info', 'Planlandı'], nit: { kapsam: a.kapsam || 'butun-salon', tur: a['gun-durumu'] || 'ozel' } }; } },
    salonalan: { ad: 'alan-adi', sayfa: 'alan.html', liste: 'alanlar.html', ilk: 'pilates-studyosu', hucre: function(k){ var a = k.alan, d = a.durum || 'yayinda';
      return { yazi: [k.yazi.tur || '—', a.olcu || '—', a['kapasite-kisi'] ? a['kapasite-kisi'] + ' kişi' : '—'], hal: [d, d === 'yayinda' ? 'ok' : d === 'bakimda' ? 'wait' : 'off', d === 'yayinda' ? 'Yayında' : d === 'bakimda' ? 'Bakımda' : 'Kapalı'], nit: { suz: a.tur || '' } }; } }
  };
  function gun(v){ var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(v || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] : ''; }
  function bugun(){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /* ana salonun kayıtları üstüne şubeninkiler */
  function kayitlar(t, kod){ var S = {}; (kod === ANA ? [ANA] : [ANA, kod]).forEach(function(s){ var K = D[s] && D[s].kayit && D[s].kayit[t] || {}; Object.keys(K).forEach(function(id){ var e = S[id] || {}; S[id] = { alan: Object.assign({}, e.alan, K[id].alan), yazi: Object.assign({}, e.yazi, K[id].yazi), dolu: e.dolu || !!K[id].alan, cop: has(K[id], 'cop') ? K[id].cop : e.cop, sil: has(K[id], 'sil') ? K[id].sil : e.sil }; }); }); return S; }
  function satirYaz(r, t, id, k){
    var T = TUR[t], h = T.hucre(k), ad = k.alan[T.ad] || 'Adsız', g = T.sayfa + '?id=' + id, p = $('.pstat', r); r.setAttribute('data-satir', id); r.setAttribute('data-baslik', ad); r.setAttribute('data-href', g); r.setAttribute('data-durum', h.hal[0]); Object.keys(h.nit).forEach(function(n){ r.setAttribute('data-' + n, h.nit[n]); });
    r.setAttribute('data-ara', [ad].concat(h.yazi, h.hal[2]).join(' ')); $('.rcp-name', r).textContent = ad; $$('.kb-tarih, .kb-kisa', r).forEach(function(x, i){ x.textContent = h.yazi[i]; }); p.className = 'pstat ' + h.hal[1]; p.textContent = h.hal[2]; $('.row-acts a[href]', r).setAttribute('href', g); var c = $('.kb-onay-kutu', r); if (c) c.setAttribute('aria-label', 'Seç: ' + ad);
  }
  function listeYaz(L, t){
    var S = kayitlar(t, KOD), orn = $('tr[data-satir]', L).cloneNode(true), tb = $$('tbody[data-satirlar]', L).pop();
    Object.keys(S).forEach(function(id){ var k = S[id], r = $('tr[data-satir="' + id + '"]', L); if (k.sil) { if (r) r.remove(); return; } if (!r && !k.dolu) return; if (!r) { r = orn.cloneNode(true); tb.appendChild(r); } if (k.dolu) satirYaz(r, t, id, k); if (k.cop) r.setAttribute('data-durum', 'cop'); });
    /* çöpe taşıma, geri alma ve kalıcı silme listede anında olur; burada saklanır */
    window.addEventListener('load', function(){ setTimeout(function(){
      function hal(){ var H = {}; $$('tbody[data-satirlar] tr[data-satir]', L).forEach(function(r){ H[r.getAttribute('data-satir')] = r.getAttribute('data-durum') === 'cop' ? 'cop' : 'var'; }); return H; }
      var H = hal(); new MutationObserver(function(){ var y = hal(), f = {}; Object.keys(H).concat(Object.keys(y)).forEach(function(id){ if (H[id] !== y[id]) f[id] = y[id] || 'sil'; }); if (!Object.keys(f).length) return; H = y;
        var d = DS.oku(); Object.keys(f).forEach(function(id){ var k = dal(d, KOD, 'kayit', t, id); k.cop = f[id] === 'cop'; k.sil = f[id] === 'sil'; }); DS.yaz(d); D = DS.oku(); }).observe(L, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-durum'] });
    }, 0); });
  }
  function dal(d){ for (var i = 1, n = d; i < arguments.length; i++) n = n[arguments[i]] = n[arguments[i]] && typeof n[arguments[i]] === 'object' ? n[arguments[i]] : {}; return n; }

  /* ---------- sayfa kurulumu ---------- */
  var D = DS.oku(), KAYIT = SAYFA === 'salon.ozel-gun' ? 'ozelgun' : SAYFA === 'salon.alan' ? 'salonalan' : '', KID = KAYIT && !YENI ? Q.get('id') || TUR[KAYIT].ilk : '', TEMEL = {}, ILK = null;
  var KAY = $('script[data-dp-kayitlar]'), KAYD = {}; if (KAY) try { KAYD = JSON.parse(KAY.textContent); } catch (e) {}

  if (SAYFA === 'ekip.subeler') { subeListesi(); return; }
  if (KOD === 'tumu') { tumu(); return; }
  if (SUBE && YENI) { yeniSube(); }

  var F = $('[data-form]', M);
  if (KAYIT) {
    var S0 = YENI ? null : kayitlar(KAYIT, KOD)[KID], duragan = KID === TUR[KAYIT].ilk || has(KAYD, KID);
    if (!YENI && (!duragan && !(S0 && S0.dolu) || S0 && S0.sil)) { location.replace(TUR[KAYIT].liste); return; } /* bu şubede olmayan kayıt */
    if (S0 && S0.dolu) {
      var kAd = S0.alan[TUR[KAYIT].ad], A0 = alanlar(), kj = has(KAYD, KID) ? KAYD[KID] : duragan ? {} : { bilgi: KAYIT === 'ozelgun' ? { 'Etkilenen ders': null, 'Duyuru': null } : { 'Haftalık ders': '0' } };
      kj.alt = kAd; kj.alan = Object.assign({}, kj.alan); Object.keys(S0.alan).forEach(function(a){ if (!A0[a]) return; yazIlk(A0[a], S0.alan[a]); if (a.indexOf('saat:') && !A0[a].hasAttribute('data-ft-gorsel')) kj.alan[a] = S0.alan[a]; });
      if (KAYIT === 'salonalan') kj.yerine = ['.dp-saat-blok', 'Pilates Stüdyosu', kAd]; $$('.ph-sub', M)[0].textContent = kAd;
      KAYD[KID] = kj; if (KAY) { KAY.textContent = JSON.stringify(KAYD); KAY.id = 'dpKayitlar'; } /* v3.js'in listeden doldurması kaydı ezmesin */
    }
    DS.hedef = function(){ return duragan || YENI ? null : TUR[KAYIT].liste; };
  } else if (F && !(SUBE && YENI)) {
    var A = alanlar(), AD = D[ANA] && D[ANA].alan || {}, HZ = HAZIR[KOD] || (KOD === ANA ? {} : { 'sube-adi': DS.ad(KOD), 'kayit-turu': 'merkeze-bagli-sube' }), BD = KOD === ANA ? AD : D[KOD] && D[KOD].alan || {};
    Object.keys(A).forEach(function(id){
      var ilk = okuIlk(A[id]), ana = has(AD, id) ? AD[id] : ilk, taban = KOD === ANA ? ilk : has(HZ, id) ? HZ[id] : ana, v = has(BD, id) ? BD[id] : taban;
      TEMEL[id] = { ana: ana, taban: taban, simdi: v }; if (!es(v, ilk)) yazIlk(A[id], v);
    });
    if (GAL) { var g0 = galOku(), ga = D[ANA] && D[ANA].galeri || g0; TEMEL.galeri = KOD === ANA ? g0 : ga; var gv = D[KOD] && D[KOD].galeri || ga; if (gv !== g0) galYaz(gv); }
  }
  $$('[data-liste]', M).forEach(function(L){ var t = SAYFA === 'salon.ozel-gunler' ? 'ozelgun' : SAYFA === 'salon.alanlar' ? 'salonalan' : ''; if (t) listeYaz(L, t); });
  $$('[data-sube-kayitlar]', M).forEach(kisaListe);
  if (SUBE) subeSayfasi();
  havuz(); if (SAYFA === 'salon.yayin' || SUBE) yayin(); not(); document.addEventListener('DOMContentLoaded', isaretle);

  /* havuz saatleri seçili şubenin olanaklarına bağlıdır (dis.js: dp_havuz) */
  function havuz(){ var id = 'su-ve-dinlenme', a = KOD !== ANA && D[KOD] && D[KOD].alan && has(D[KOD].alan, id) ? D[KOD].alan : D[ANA] && D[ANA].alan || {}; try { localStorage.setItem('dp_havuz', has(a, id) && a[id].split('|').indexOf('Kapalı yüzme havuzu') < 0 ? '0' : '1'); } catch (e) {} }

  /* ---------- kaydetme: sayfanın kendi Güncelle düğmesi ---------- */
  function canli(){ var A = alanlar(), o = {}; Object.keys(A).forEach(function(id){ o[id] = okuCanli(A[id]); }); if (GAL) o.galeri = galOku(); return o; }
  if (F) {
    ['pointerdown', 'keydown', 'focusin'].forEach(function(o){ document.addEventListener(o, function(){ if (!ILK) ILK = canli(); }, true); });
    var bekler = false;
    document.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
      var G = geciciler(); if (G.length) { e.preventDefault(); e.stopImmediatePropagation(); if (!bekler) { bekler = true; kucult(G, function(){ bekler = false; b.click(); }); } return; }
      var kirli = b.closest('.kb-kaydet').classList.contains('is-kirli'), ham = DS.ham(), y = canli(), sonuc = isle(y, kirli); if (!DS.yaz(sonuc.d)) { e.preventDefault(); e.stopImmediatePropagation(); DS.hamYaz(ham); bildir('Kaydedilemedi: tarayıcının kayıt alanı kapalı ya da dolu. Yazdıkların sayfada duruyor.', 'hata'); return; }
      setTimeout(function(){
        if (b.closest('.kb-kaydet').classList.contains('is-kirli') || $('.frow.has-error', F) && YENI) { DS.hamYaz(ham); return; } /* zorunlu alan boş: kaydedilmedi */
        D = DS.oku(); ILK = y; if (sonuc.git) { window.kbGecisOnayli = true; setTimeout(function(){ location.href = sonuc.git; }, 900); return; } if (sonuc.kid) KID = sonuc.kid; isaretle();
      }, 0);
    }, true);
  }
  function slug(x){ return tz(x).toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'kayit'; }
  function bosId(s, dolu){ var n = 2, k = s; while (dolu(k)) k = s + '-' + n++; return k; }
  function isle(y, kirli){
    var d = DS.oku(), s = { d: d }, A = alanlar(), b = $('.kb-kaydet [data-kaydet]');
    if (SUBE && YENI) { var ad = tz(y['sube-adi']), kod = bosId(slug(ad), function(k){ return DS.liste.some(function(x){ return x.kod === k; }); }), al = {}; Object.keys(y).forEach(function(id){ if (!/^merkezin-/.test(id)) al[id] = y[id]; }); al['sitede-yayinda'] = false;
      /* kopyalanmayan bölüm ana salondan gelmez: boş (saatlerde her gün kapalı) açılır */
      if (y['merkezin-olanaklarini-kopyala'] === false) OLANAK.forEach(function(id){ al[id] = ''; }); if (y['merkezin-calisma-saatlerini-kopyala'] === false) ['saat:salon', 'saat:havuz'].forEach(function(id){ al[id] = [0, 0, 0, 0, 0, 0, 0].map(function(){ return '0||'; }); });
      dal(d, 'yeni')[kod] = { ad: ad }; dal(d, kod).alan = al; dal(d, kod, 'onay')['ekip.sube'] = new Date().toISOString(); s.git = 'sube.html?id=' + DS.onek + '-' + kod; return s; }
    if (KAYIT) {
      var t = TUR[KAYIT], id = KID || bosId(slug(y[t.ad]), function(k){ return has(KAYD, k) || k === t.ilk || has(kayitlar(KAYIT, KOD), k); }), yz = {}; Object.keys(A).forEach(function(a){ if (A[a].classList.contains('kb-secim')) yz[a] = tz($('.ks-deger', A[a]).textContent); });
      var k = dal(d, KOD, 'kayit', KAYIT, id); k.alan = y; k.yazi = yz; delete k.cop; delete k.sil; s.kid = id;
    } else {
      var al2 = dal(d, KOD, 'alan'); Object.keys(y).forEach(function(id){ if (id === 'galeri' || !TEMEL[id] || (ILK && es(ILK[id], y[id]))) return; if (sade(y[id], A[id]) === sade(TEMEL[id].taban, A[id])) delete al2[id]; else al2[id] = y[id]; TEMEL[id].simdi = y[id]; });
      if (y.galeri && ILK && galIz(ILK.galeri) !== galIz(y.galeri)) { if (galIz(y.galeri) === galIz(TEMEL.galeri)) delete d[KOD].galeri; else d[KOD].galeri = y.galeri; }
    }
    if (kirli && ADI[SAYFA] && b && /onay/i.test(b.getAttribute('data-bildir') || '')) dal(d, KOD, 'onay')[SAYFA] = new Date().toISOString();
    return s;
  }

  /* ---------- görünüm ---------- */
  function not(){
    if (KOD === ANA || YENI && SUBE || /^salon\.yayin$/.test(SAYFA)) return; var b = $('.pnl-page-head', M), p = document.createElement('p'); p.className = 'dp-sube-not';
    p.innerHTML = ik('fa-code-branch') + '<span><b></b> şubesini düzenliyorsun. ' + (F && !KAYIT ? '“Şubeye özel” yazmayan bilgiler ana salondan gelir; değiştirirsen yalnız bu şubede değişir.' : 'Kayıtlar ana salondan gelir; burada yaptığın değişiklik yalnız bu şubede geçerli olur.') + '</span>'; $('b', p).textContent = DS.ad(KOD); b.parentNode.insertBefore(p, b.nextSibling);
  }
  function isaretle(){
    $$('.dp-ozel', M).forEach(function(x){ x.remove(); }); if (KOD === ANA || KAYIT || !F || YENI) return; var A = alanlar();
    Object.keys(A).forEach(function(id){ var t = TEMEL[id]; if (!t || KENDI.test(id) || id === 'boylam' || sade(t.simdi, A[id]) === sade(t.ana, A[id])) return;
      var r = saatMi(A[id]) ? $('summary', A[id]) : A[id].closest('.toggle-row') ? $('.toggle-row>span', A[id].closest('.frow') || A[id].closest('.toggle-row').parentNode) : A[id].closest('.frow') && $('label:not(.toggle), .flabel', A[id].closest('.frow')); if (!r || $('.dp-ozel', r)) return;
      var s = document.createElement('span'); s.className = 'dp-ozel'; s.textContent = 'Şubeye özel'; if (saatMi(A[id])) r.insertBefore(s, $('[data-dp-saat-ozet]', r)); else { var sm = $('small', r); r.insertBefore(s, sm && sm.parentNode === r ? sm : null); } });
    var g = GAL && D[KOD] && D[KOD].galeri && $('.dp-ipucu', M); if (g) { var x = document.createElement('span'); x.className = 'dp-ozel'; x.textContent = 'Galeri şubeye özel'; g.appendChild(x); }
  }
  function tarih(z){ try { return new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(z)); } catch (e) { return ''; } }
  function satir(o){ return '<' + (o.href ? 'a href="' + esc(o.href) + '"' : 'div') + ' class="act-row"' + (o.ek || '') + '><span class="act-ico">' + ik(o.ikon) + '</span><span class="act-info"><b>' + esc(o.ad) + '</b><span>' + esc(o.alt) + '</span></span>' + (o.hal ? '<span class="pstat ' + o.hal[0] + '">' + esc(o.hal[1]) + '</span>' : '') + (o.son || '') + '</' + (o.href ? 'a' : 'div') + '>'; }
  /* yayın durumu: sayfadaki örnek satırlar ana salonundur; şubede yalnız o şubenin gönderdikleri görünür */
  function yayin(){
    var L = $('[data-ig-bekleyen]', M), O = D[KOD] && D[KOD].onay || {}, kok = SUBE ? '../salon/' : ''; if (!L) return;
    if (KOD !== ANA) L.innerHTML = '';
    var h = Object.keys(O).sort(function(a, b){ return O[b] < O[a] ? -1 : 1; }).filter(function(s){ return ADI[s]; }).map(function(s){ return satir({ href: s === 'ekip.sube' ? (SUBE ? '' : '../ekip/sube.html?id=' + DS.onek + '-' + KOD) : kok + YER[s], ikon: 'fa-pen', ad: ADI[s], alt: 'Değişiklik · ' + tarih(O[s]), hal: ['wait', 'İnceleniyor'] }); }).join('');
    if (BEKLEYEN[KOD] || has(D.yeni, KOD)) h += satir({ ikon: 'fa-code-branch', ad: 'Yeni şube', alt: 'Onaylanınca sitede yayına girer', hal: ['wait', 'Onay bekliyor'] });
    L.insertAdjacentHTML('afterbegin', h);
    if (KOD !== ANA) { var b = document.createElement('p'); b.className = 'fhint dp-bos-onay'; b.textContent = 'Onay bekleyen değişiklik yok.'; L.parentNode.insertBefore(b, L.nextSibling); window.addEventListener('load', function(){ b.hidden = !!$('.act-row', L); }); }
    if (SUBE) return;
    if (KOD !== ANA) { var d = $('[data-hedef="uyelik.dersler"] .act-info span', M), p = $('.side-card dl .pstat', M), n = $('.side-card .status-dot', M); if (d) d.textContent = DERS[KOD] ? DERS[KOD] + ' ders' : 'Şubenin ders programı'; $$('.side-card dt', M).forEach(function(x){ if (tz(x.textContent) === 'Doğrulama') x.textContent = 'Ana salonun doğrulaması'; });
      if (BEKLEYEN[KOD] || has(D.yeni, KOD)) { p.className = 'pstat wait'; p.textContent = 'Onay bekliyor'; if (n) { n.setAttribute('data-state', 'bekliyor'); n.title = 'Onay bekliyor'; } $$('.side-card a[target="_blank"]', M).forEach(function(x){ x.remove(); }); } }
  }
  /* şube sayfasındaki kısa kayıt listesi: satırlar sayfada hazır durur, değişen ve eklenen burada yazılır */
  function kisaListe(L){
    var t = L.getAttribute('data-sube-kayitlar'), T = TUR[t], S = kayitlar(t, KOD);
    Object.keys(S).forEach(function(id){ var k = S[id], r = $('[data-kayit="' + id + '"]', L); if (k.sil || k.cop) { if (r) r.remove(); return; } if (!k.dolu) return; var h = T.hucre(k), y = satir({ href: '../salon/' + T.sayfa + '?id=' + id, ikon: L.getAttribute('data-ikon'), ad: k.alan[T.ad] || 'Adsız', alt: h.yazi.join(' · '), hal: [h.hal[1], h.hal[2]], ek: ' data-kayit="' + esc(id) + '"' }); if (r) r.outerHTML = y; else L.insertAdjacentHTML('beforeend', y); });
  }
  function adresi(k){ var a = D[k] && D[k].alan || {}, h = HAZIR[k] || {}, v = a['acik-adres'] || h['acik-adres'] || (k === ANA ? 'Örnek Sokak No: 12, Caferağa Mahallesi, Kadıköy / İstanbul' : ''), i = a.ilce || h.ilce || (k === ANA ? 'Kadıköy' : ''); return { tam: v, kisa: v ? v.split(',')[0] + (i ? ', ' + i : '') : '—' }; }
  /* "Tüm şubeler": tek formda birden çok şube düzenlenmez; hangi şubenin açılacağı sorulur, yanında o şubenin özeti durur */
  function tumu(){
    var kimlikler = $$('[data-form] [data-alan-id]', M).map(function(e){ return e.getAttribute('data-alan-id'); }), t = KAYIT || (SAYFA === 'salon.ozel-gunler' ? 'ozelgun' : SAYFA === 'salon.alanlar' ? 'salonalan' : ''), ad = ADI[SAYFA] || ADI[SAYFA === 'salon.ozel-gunler' ? 'salon.ozel-gun' : 'salon.alan'];
    Array.prototype.slice.call(M.children).forEach(function(x){ if (!x.matches('.pnl-page-head, .dp-yetki-not, script, template')) x.remove(); }); var a = $('.pnl-page-head .ph-actions', M); if (a) a.remove();
    function ozet(k){
      if (SAYFA === 'salon.konum') return adresi(k).kisa; if (SAYFA === 'salon.yayin') { var n = Object.keys(D[k] && D[k].onay || {}).length; return BEKLEYEN[k] || has(D.yeni, k) ? 'Yeni şube, onay bekliyor' : n ? n + ' bölüm onay bekliyor' : 'Yayında'; }
      if (k === ANA) return 'Ana salon; öbür şubeler buradan bilgi alır'; var b = D[k] || {}, n2 = t ? Object.keys(b.kayit && b.kayit[t] || {}).length : kimlikler.concat('saat:salon', 'saat:havuz', 'saat:ek').filter(function(id, i, l){ return l.indexOf(id) === i && !KENDI.test(id) && id !== 'boylam' && (has(b.alan, id) || has(HAZIR[k], id)) && (id.indexOf('saat:') || SAYFA === 'salon.saatler'); }).length + (SAYFA === 'salon.gorseller' && b.galeri ? 1 : 0);
      return n2 ? n2 + (t ? ' kayıt' : ' bilgi') + ' şubeye özel, kalanı ana salondan' : 'Ana salonla aynı';
    }
    var K = document.createElement('section'); K.className = 'pnl-card'; K.id = 'subeSec'; K.innerHTML = '<div class="pc-head"><h2 class="pc-title">' + ik('fa-layer-group') + (SAYFA === 'salon.yayin' ? 'Hangi şubeye bakacaksın?' : 'Hangi şubeyi düzenleyeceksin?') + '</h2></div><p class="fhint dp-sec-not">' + esc(ad || 'Yayın durumu') + ' her şubenin kendi kaydıdır. Bir şube seç.</p><div class="act-list">' + DS.liste.map(function(x){ return '<button type="button" class="act-row dp-sube-satir" data-sube-ac="' + x.kod + '"><span class="act-ico">' + ik('fa-code-branch') + '</span><span class="act-info"><b>' + esc(x.ad) + (x.ana ? ' (Merkez)' : '') + '</b><span>' + esc(ozet(x.kod)) + '</span></span>' + ik('fa-chevron-right') + '</button>'; }).join('') + '</div>'; M.appendChild(K);
    K.addEventListener('click', function(e){ var b = e.target.closest('[data-sube-ac]'); if (b) DS.gec(b.getAttribute('data-sube-ac')); });
  }
  /* şube sayfası: eklenen şubenin üst bilgisi ve "yetkilinin gördüğünü göster" bağlantısı (bütün şubeleri gören yetkilide yoktur) */
  function subeSayfasi(){
    var id = DS.onek + '-' + KOD; if (!YENI && !has(KAYD, id) && KAY) { KAYD[id] = { alt: 'Örnek Spor Merkezi · ' + DS.ad(KOD), bilgi: { 'Durum': '<span class="pstat wait">Onay bekliyor</span>', 'Puan': null, 'Panel kullanıcısı': null, 'Haftalık ders': null, 'Son güncelleme': null }, gizle: '.ph-actions a[href^="https"]' }; KAY.textContent = JSON.stringify(KAYD); }
    var g = $('[data-yetkili-gor]', M), y = $('[data-alan-id="sube-yetkilisi"]', M); if (!g || !y) return;
    function bak(){ var v = y.getAttribute('data-deger'); g.hidden = YENI || KOD === ANA || !v || v === 'kerem-aydin' || !!DS.yetki; g.setAttribute('data-yetkili-gor', YETKILI[v] || ''); } bak(); y.addEventListener('kb-secim', bak);
    if (DS.yetki) $$('.ph-actions [data-onay-baslik], .ph-actions a[href="subeler.html"]', M).forEach(function(x){ x.hidden = true; });
  }
  /* yeni şube: yalnız şubenin kendi bilgisi ve adresi sorulur; öbür bölümler kaydedince ana salonun bilgileriyle açılır */
  function yeniSube(){ $$('.sa-form-tab[data-yeni-yok]', M).forEach(function(b){ var p = document.getElementById(b.getAttribute('data-panel')); b.remove(); if (p) p.remove(); }); GAL = null; $$('[data-form] input[type=hidden][data-alan-id]', M).forEach(function(e){ e.setAttribute('value', ''); }); }
  /* şubeler listesi: değişen ad, adres ve yetkili; eklenen şubeler; yetkili görünümünde yalnız kendi şubesi */
  function subeListesi(){
    var L = $('#subeListe', M), tb = $$('tbody[data-satirlar]', L).pop(), orn = $('tr[data-sube-kod="bakirkoy"]', L);
    DS.liste.forEach(function(x){
      var r = $('tr[data-sube-kod="' + x.kod + '"]', L), a = D[x.kod] && D[x.kod].alan || {}, id = DS.onek + '-' + x.kod; if (!r) { r = orn.cloneNode(true); r.setAttribute('data-sube-kod', x.kod); r.setAttribute('data-satir', id); r.setAttribute('data-href', 'sube.html?id=' + id); $$('a[href^="sube.html"]', r).forEach(function(l){ l.setAttribute('href', 'sube.html?id=' + id); }); $('.dp-yonet', r).setAttribute('aria-label', 'Bu şubeyi yönet: ' + x.ad); tb.appendChild(r); a = Object.assign({ 'acik-adres': '' }, a); }
      if (!Object.keys(a).length) return; var y = $$('.kb-kisa', r), b = 'Örnek Spor Merkezi · ' + x.ad; $('.rcp-name', r).textContent = x.ad; r.setAttribute('data-baslik', b); y[0].textContent = adresi(x.kod).kisa; y[1].textContent = a.telefon || (HAZIR[x.kod] || {}).telefon || (x.kod === ANA ? y[1].textContent : '—'); if (has(a, 'sube-yetkilisi')) { r.setAttribute('data-yetkili', a['sube-yetkilisi'] || 'yok'); y[2].textContent = YETKILI[a['sube-yetkilisi']] || '—'; } r.setAttribute('data-ara', [b, $('.rcp-by', r).textContent, y[0].textContent, y[1].textContent, y[2].textContent, y[3].textContent, $('.pstat', r).textContent].join(' '));
    });
    var R = $$('tbody[data-satirlar] tr[data-satir]', L), K = $$('.kpi-grid .kpi-num', M), bk = R.filter(function(r){ return r.getAttribute('data-durum') === 'onay-bekliyor'; }); K[0].textContent = R.length; K[2].textContent = bk.length; var dl = $$('.kpi-grid .kpi-delta', M); dl[0].lastChild.textContent = '1 merkez, ' + (R.length - 1) + ' bağlı şube'; dl[2].lastChild.textContent = bk.map(function(r){ return $('.rcp-name', r).textContent; }).join(', ');
    if (DS.yetki) { R.forEach(function(r){ if (r.getAttribute('data-sube-kod') !== KOD) r.remove(); }); $$('.kpi-grid, .pnl-page-head .ph-actions, .filter-bar .kb-secim, [data-sil]', M).forEach(function(x){ x.remove(); }); }
  }
})();
