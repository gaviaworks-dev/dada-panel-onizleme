/* DadaGastro panelleri · ortak medya ve dil bileşenleri (yönetim, şef, mutfak)
   [data-ft-gorsel]  tek görsel: sürükle-bırak · Bilgisayardan Yükle · Havuzdan Seç · Değiştir · Kaldır · altyazı ve kaynak
   [data-ft-kareler] galeri: Havuzdan Ekle · Yükle · Kırp · sürükle-sırala · kapak · kaldır · sayaç
   Yüklenen, bırakılan ve havuzdan seçilen her görsel kırpma penceresine (kirp.js) düşer; çoklu seçimde sırayla.
   [data-ft-video]   video: Dosya Yükle | YouTube ya da gömme bağlantısı · altyazı dosyası (dosya alanları çekirdeğin kb-dosya bileşenidir)
   [data-ft-dil]     içerik dili: metin alanları dile göre değişir; Çeviriler sekmesindeki tablo canlı güncellenir
   Yükleme tarayıcıda önizlenir; sunucuya gönderim yazılım aşamasında bağlanır (YAZILIMA-BAGLAMA.md). */
(function(){
  'use strict';
  var YENI = /[?&]yeni=1/.test(location.search), SAY = 0;
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  /* çekmece/pencere içinde de kurulsun: kbKurucu varsa ona kaydedilir (kbAc → kbKur) */
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else her(s, f); }
  function bildir(m, tur){ if (window.kbBildir) window.kbBildir(m, null, tur); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function boyut(b){ return b >= 1048576 ? (b / 1048576).toLocaleString('tr', { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  var GORSEL = /^image\/(jpeg|png|webp)$/, SINIR = 10;
  var HAVUZ = [['tarif-kapak.jpg', 'Tarif fotoğrafı · kapak', '1920×1080'], ['malzeme-masasi.jpg', 'Malzeme masası', '1920×1080'], ['sofra-kurulumu.jpg', 'Sofra kurulumu', '1920×1280'], ['firin-tepsisi.jpg', 'Fırın tepsisi', '2400×1350'],
               ['sef-portre.jpg', 'Şef portresi', '1600×2000'], ['hamur-acma.jpg', 'Hamur açma', '1920×1080'], ['tencere-adimi.jpg', 'Tencere adımı', '1920×1080'], ['gastro-tv-kare.jpg', 'Gastro TV · kare', '2400×1350']];

  /* havuz sayfadan verilebilir: <script type="application/json" id="kbHavuz">[["ad.jpg","Etiket","1920×1080"],…]</script> ya da window.KB_HAVUZ */
  (function(){ try { var j = document.getElementById('kbHavuz'); if (j) HAVUZ = JSON.parse(j.textContent); else if (window.KB_HAVUZ) HAVUZ = window.KB_HAVUZ; } catch (x) {} })();
  /* EK10: ortak havuz (bilesen.js kbHavuzAl) — öğe [ad, etiket, ölçü, adres]; adres panel köküne göre çözülür, form.js de aynı havuzu kullanır */
  if (window.kbHavuzAl) HAVUZ = window.kbHavuzAl(HAVUZ); window.kbHavuz = HAVUZ;

  function dosyaDenetle(f, sinir){ sinir = typeof sinir === 'number' ? sinir : SINIR;
    if (!GORSEL.test(f.type)) { bildir(f.name + ' yüklenmedi: yalnızca JPG, PNG ya da WEBP', 'uyari'); return false; }
    if (f.size > sinir * 1048576) { bildir(f.name + ' yüklenmedi: en fazla ' + (function(m){ return m < 1 ? Math.round(m * 1000) + ' KB' : String(m).replace('.', ',') + ' MB'; })(+sinir), 'uyari'); return false; }
    return true;
  }
  /* görsel kaydı: {ad, bilgi, url} · url yoksa örnek/havuz karosu (ikonlu) gösterilir */
  function resimKur(el, g){ el.classList.toggle('is-ornek', !g.url); el.style.backgroundImage = g.url ? 'url("' + g.url + '")' : ''; el.innerHTML = g.url ? '' : ik('fa-image'); }
  /* ölçü görselden okunur; bozuk dosya alana hiç girmez */
  function dosyadan(f, tamam){ var u = URL.createObjectURL(f), i = new Image();
    i.onload = function(){ tamam({ ad: f.name, bilgi: i.naturalWidth + '×' + i.naturalHeight + ' · ' + boyut(f.size), url: u }); };
    i.onerror = function(){ URL.revokeObjectURL(u); bildir(f.name + ' açılamadı; dosya bozuk olabilir', 'uyari'); tamam(null); };
    i.src = u; }
  /* "16:9" → 16/9 · "1200×630" → en sade oran yazısı */
  function oranYaz(olcu){ var m = String(olcu || '').match(/(\d+)×(\d+)/); if (!m) return null; var a = +m[1], b = +m[2], r = a / b, hazir = [[1, '1:1'], [16 / 9, '16:9'], [16 / 10, '16:10'], [4 / 3, '4:3'], [3 / 2, '3:2'], [2 / 3, '2:3'], [3 / 4, '3:4'], [4 / 5, '4:5'], [1.91, '1.91:1'], [2.4, '2.4:1'], [8 / 3, '8:3']];
    var h = hazir.filter(function(x){ return Math.abs(x[0] - r) < .012; })[0]; return { oran: h ? h[1] : (+r.toFixed(2)) + ':1', px: [a, b] }; }
  function cssOran(o){ return String(o).replace(':', '/'); }
  /* sayfa kurulurken sessiz; kullanıcı değiştirince form "Kaydedilmemiş değişiklikler var" durumuna geçer */
  var HAZIR = false; setTimeout(function(){ HAZIR = true; }, 0);
  function degisti(K){ K.dispatchEvent(new Event('input', { bubbles: true })); if (HAZIR) K.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  function kirpAc(K, kapsam){ K.dispatchEvent(new CustomEvent('kb-gorsel', { bubbles: true, detail: { kapsam: kapsam } })); }
  function havuzdan(d){ return HAVUZ.filter(function(h){ return h[0] === d; })[0]; }

  /* ---------- havuz penceresi ---------- */
  function havuzAc(coklu, sec){
    var ov = document.createElement('div'); ov.className = 'ft-pencere-ov fm-havuz-ov';
    /* Revize 2 · ortak pencere kalıbı: kb-kap-bas (başlık solda, × sağ üstte) / kb-kap-govde (arama + ızgara) / kb-kap-alt-cubuk */
    ov.innerHTML = '<div class="ft-pencere" role="dialog" aria-modal="true" aria-labelledby="fmHavuzBas"><div class="kb-kap-bas"><div><h2 id="fmHavuzBas">Medya Havuzu</h2><div class="kb-kap-alt">Görsel adı ya da etiketiyle arayın</div></div><button type="button" class="kb-kapat" data-fm-kapat aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="kb-kap-govde">'
      + '<div class="fm-havuz-ara"><input class="finput" type="search" placeholder="Görsel adı ya da etiket ara" aria-label="Havuzda ara"></div><div class="fm-havuz">'
      + HAVUZ.map(function(h, i){ return '<button type="button" class="fm-havuz-oge" data-i="' + i + '" aria-pressed="false">' + (h[3] ? '<span class="fm-resim" style="background-image:url(&quot;' + esc(h[3]) + '&quot;)"></span>' : '<span class="fm-resim is-ornek">' + ik('fa-image') + '</span>') + '<b>' + esc(h[1]) + '</b><span>' + esc(h[0]) + ' · ' + h[2] + '</span></button>'; }).join('')
      + '</div><p class="fhint fm-havuz-bos" hidden>Aramayla eşleşen görsel yok.</p></div><div class="kb-kap-alt-cubuk"><span class="fhint kb-sol" data-fm-secili>' + (coklu ? 'Birden fazla seçebilirsiniz' : 'Bir görsel seçin') + '</span><button type="button" class="btn btn-ghost btn-sm" data-fm-kapat>Vazgeç</button><button type="button" class="btn btn-acc btn-sm" data-fm-tamam disabled>' + ik('fa-check') + (coklu ? 'Seçilenleri Ekle' : 'Seç') + '</button></div></div>';
    document.body.appendChild(ov);
    var tamam = ov.querySelector('[data-fm-tamam]'), onceki = document.activeElement;
    function kapat(){ ov.remove(); document.removeEventListener('keydown', tus); if (onceki && onceki.focus) onceki.focus(); }
    function tus(e){ if (e.key === 'Escape') kapat(); }
    function secili(){ return Array.prototype.slice.call(ov.querySelectorAll('.fm-havuz-oge[aria-pressed="true"]')); }
    document.addEventListener('keydown', tus);
    ov.addEventListener('click', function(e){
      if (e.target === ov || e.target.closest('[data-fm-kapat]')) return kapat();
      var o = e.target.closest('.fm-havuz-oge');
      if (o) { var ac = o.getAttribute('aria-pressed') !== 'true'; if (!coklu) her('.fm-havuz-oge', function(x){ x.setAttribute('aria-pressed', 'false'); }, ov); o.setAttribute('aria-pressed', ac ? 'true' : 'false'); var n = secili().length; tamam.disabled = !n; ov.querySelector('[data-fm-secili]').textContent = n ? n + ' görsel seçildi' : (coklu ? 'Birden fazla seçebilirsiniz' : 'Bir görsel seçin'); return; }
      if (e.target.closest('[data-fm-tamam]')) { var L = secili().map(function(x){ var h = HAVUZ[+x.getAttribute('data-i')]; return { ad: h[0], bilgi: 'Havuzdan · ' + h[2], url: h[3] || '' }; }); /* EK10 */ kapat(); sec(L); }
    });
    ov.querySelector('input').addEventListener('input', function(){ var q = this.value.toLocaleLowerCase('tr'), n = 0; her('.fm-havuz-oge', function(x){ var g = x.textContent.toLocaleLowerCase('tr').indexOf(q) >= 0; x.hidden = !g; if (g) n++; }, ov); ov.querySelector('.fm-havuz-bos').hidden = n > 0; });
    ov.querySelector('input').focus();
  }
  function surukle(el, al){
    ['dragenter', 'dragover'].forEach(function(t){ el.addEventListener(t, function(e){ e.preventDefault(); el.classList.add('is-surukle'); }); });
    ['dragleave', 'drop'].forEach(function(t){ el.addEventListener(t, function(e){ e.preventDefault(); el.classList.remove('is-surukle'); }); });
    el.addEventListener('drop', function(e){ if (e.dataTransfer && e.dataTransfer.files.length) al(e.dataTransfer.files); });
  }

  /* ---------- tek görsel ---------- */
  kur('[data-ft-gorsel]', function(K){
    var ad = K.getAttribute('data-ad') || 'Görsel', hv = K.hasAttribute('data-havuz'), olcu = K.getAttribute('data-olcu'), ol = oranYaz(olcu), kim = 'fmG' + (++SAY), sinir = +K.getAttribute('data-sinir') || SINIR;
    var anahtar = K.getAttribute('data-gorsel-kayit'), yol = (anahtar || '').split('.'), kayit = anahtar && ((P.gorsel_alanlari || {})[yol[0]] || {})[yol[1]];
    function dg(i, yazi, nit, cins){ return '<button type="button" class="btn ' + (cins || 'btn-ghost') + ' btn-sm" ' + nit + '>' + ik(i) + yazi + '</button>'; }
    function kutu(id, oran, etk, hedef, odak){ return '<div class="kg-resim" data-fm-hedef="' + hedef + '" data-kirp-oran="' + id + '" style="aspect-ratio:' + cssOran(oran) + '">' + (odak ? '<span class="kg-odak" style="left:50%;top:50%"></span>' : '') + (etk ? '<span class="kg-etk">' + esc(etk) + '</span>' : '') + '</div>'; }
    K.setAttribute('data-gorsel-alan', anahtar || 'tek.gorsel'); K.setAttribute('data-gorsel-ad', ad); K.setAttribute('data-kirp-sonra', '');
    var dolu = '';
    if (kayit) {
      var wd = kayit.web.detay, wk = kayit.web.kart, mk = kayit.mobil.kart;
      dolu = '<div class="kb-gorsel fm-dolu2" hidden><div class="kg-bolum"><div class="kg-bas">' + ik('fa-desktop') + 'Web</div><div class="kg-ikili">' + kutu('web.detay', wd.oran, 'Detay · ' + wd.oran, 'web', true) + kutu('web.kart', wk.oran, 'Kart · ' + wk.oran, 'web') + '</div>'
        + '<div class="kg-olcu">Önerilen: detay <b>' + wd.px.join('×') + '</b>, kart <b>' + wk.px.join('×') + '</b>. <span data-fm-bilgi></span></div>'
        + '<div class="kg-acts">' + dg('fa-crop-simple', 'Kırp ve Odak', 'data-kirp-ac') + (hv ? dg('fa-photo-film', 'Havuzdan Seç', 'data-fm-havuz') : '') + dg('fa-upload', 'Değiştir', 'data-fm-yukle') + dg('fa-trash', 'Kaldır', 'data-fm-kaldir', 'btn-ghost danger') + '</div></div>'
        + '<div class="kg-bolum"><div class="kg-bas">' + ik('fa-mobile-screen') + 'Mobil<span class="kg-oto"></span></div>' + kutu('mobil.kart', mk.oran, 'Mobil Kart · ' + mk.oran, 'mobil', true)
        + '<div class="kg-olcu" data-fm-mobil-bilgi></div><div class="kg-acts">' + dg('fa-crop-simple', 'Kırp', 'data-kirp-ac="mobil.kart"') + dg('fa-upload', 'Ayrı Görsel Yükle', 'data-fm-yukle="mobil"') + dg('fa-rotate-left', 'Webden Kırpılana Dön', 'data-fm-webe hidden') + '</div></div></div>';
    } else {
      if (!K.hasAttribute('data-kirp-oranlar')) K.setAttribute('data-kirp-oranlar', 'tek=' + ad.replace(/[=;]/g, ' ') + '=' + (ol ? ol.oran + '=' + ol.px.join('×') : '16:9'));
      var ilk = K.getAttribute('data-kirp-oranlar').split(';')[0].split('=');
      dolu = '<div class="kb-gorsel-kucuk fm-dolu2" hidden>' + kutu(ilk[0], ilk[2], '', 'web', false) + '<div><b>' + esc(ilk[2]) + (ilk[3] ? ' · önerilen ' + esc(ilk[3]) : '') + '</b><span data-fm-bilgi></span>'
        + '<div class="kg-acts">' + dg('fa-crop-simple', 'Kırp', 'data-kirp-ac') + (hv ? dg('fa-photo-film', 'Havuzdan Seç', 'data-fm-havuz') : '') + dg('fa-upload', 'Değiştir', 'data-fm-yukle') + dg('fa-trash', 'Kaldır', 'data-fm-kaldir', 'btn-ghost danger') + '</div></div></div>';
    }
    K.innerHTML = '<div class="kb-gorsel-kucuk fm-bos"><div class="fm-bos-kutu" aria-hidden="true">' + ik('fa-image') + '</div><div><b>Görsel yok</b><span>Sürükleyip bırakın ya da seçin · JPG, PNG ya da WEBP · en fazla ' + (function(m){ return m < 1 ? Math.round(m * 1000) + ' KB' : String(m).replace('.', ',') + ' MB'; })(+sinir) + (olcu ? ' · önerilen en az ' + esc(olcu) : '') + '</span><div class="kg-acts">' + (hv ? dg('fa-photo-film', 'Havuzdan Seç', 'data-fm-havuz') : '') + dg('fa-upload', 'Yükle', 'data-fm-yukle') + '</div></div></div>' + dolu
      + '<input type="file" accept="image/jpeg,image/png,image/webp" hidden aria-label="' + esc(ad) + ' yükle">'
      + (K.hasAttribute('data-altyazi') ? '<div class="frow fm-alt" hidden><label for="' + kim + 'a">' + esc(ad) + '</label><input class="finput" id="' + kim + 'a" type="text" data-fm-altyazi></div>' : '');
    var bosEl = K.querySelector('.fm-bos'), doluEl = K.querySelector('.fm-dolu2'), inp = K.querySelector('input[type=file]'), kapsam = '';
    var D = { web: null, mobil: null }; /* mobil yalnız ayrı görsel yüklenince dolar */
    function kutular(h){ return K.querySelectorAll('[data-fm-hedef="' + h + '"]'); }
    function bas(el, g){ el.classList.remove('is-kirpmasiz'); el.classList.toggle('is-ornek', !g.url); el.style.backgroundImage = g.url ? 'url("' + g.url + '")' : ''; el.style.backgroundSize = el.style.backgroundPosition = el.style.backgroundRepeat = ''; }
    function durum(){
      bosEl.hidden = !!D.web; doluEl.hidden = !D.web; K.classList.toggle('is-dolu', !!D.web);
      if (D.web) K.querySelector('[data-fm-bilgi]').textContent = D.web.ad + ' · ' + D.web.bilgi;
      if (kayit) { K.querySelector('.kg-oto').innerHTML = D.mobil ? ik('fa-image') + ' Ayrı görsel' : ik('fa-wand-magic-sparkles') + ' Webden kırpıldı'; K.querySelector('[data-fm-webe]').hidden = !D.mobil;
        K.querySelector('[data-fm-mobil-bilgi]').textContent = D.mobil ? D.mobil.ad + ' · ' + D.mobil.bilgi : 'Aynı odak noktası kullanılır.'; }
      K.kbGorsel = D.web;
      degisti(K);
    }
    function koy(g, kap){
      if (kap === 'mobil') { D.mobil = g; Array.prototype.forEach.call(kutular('mobil'), function(x){ bas(x, g); }); }
      else { D = { web: g, mobil: null }; ['web', 'mobil'].forEach(function(h){ Array.prototype.forEach.call(kutular(h), function(x){ bas(x, g); }); }); }
      durum();
    }
    function al(fs, kap){ var f = fs[0]; if (!f || !dosyaDenetle(f, sinir)) return; dosyadan(f, function(g){ if (!g) return; koy(g, kap); bildir(ad + ' yüklendi'); kirpAc(K, kap || undefined); }); }
    K.addEventListener('click', function(e){
      var y = e.target.closest('[data-fm-yukle]');
      if (y) { kapsam = y.getAttribute('data-fm-yukle'); inp.click(); }
      else if (e.target.closest('[data-fm-havuz]')) havuzAc(false, function(L){ koy(L[0]); bildir(ad + ' havuzdan seçildi'); kirpAc(K); });
      else if (e.target.closest('[data-fm-webe]')) { D.mobil = null; var w = K.querySelector('[data-kirp-oran="web.kart"]'); Array.prototype.forEach.call(kutular('mobil'), function(x){ bas(x, D.web); x.style.backgroundSize = w.style.backgroundSize; x.style.backgroundPosition = w.style.backgroundPosition; x.style.backgroundRepeat = w.style.backgroundRepeat; }); durum(); bildir('Mobil görsel yeniden webden kırpılıyor'); }
      else if (e.target.closest('[data-fm-kaldir]')) {
        var eski = D, stil = Array.prototype.map.call(K.querySelectorAll('[data-kirp-oran]'), function(x){ return [x, x.getAttribute('style'), x.className]; });
        D = { web: null, mobil: null }; durum();
        if (window.kbBildir) window.kbBildir(ad + ' kaldırıldı', function(){ D = eski; stil.forEach(function(x){ x[0].setAttribute('style', x[1]); x[0].className = x[2]; }); durum(); });
      }
    });
    inp.addEventListener('change', function(){ var fs = Array.prototype.slice.call(inp.files); inp.value = ''; al(fs, kapsam); });
    surukle(K, al);
    K._kbKoy = function(g){ if (g) koy(g); else { D = { web: null, mobil: null }; durum(); } }; /* kayit-doldur.js ve marka bilgisinden dolan alanlar */
    K.kbGorselKoy = K._kbKoy; /* g = { ad, bilgi, url }; boş: kaldırır */
    K.kbGorselYaz = function(url){ if (D.web) { D.web.url = url; ['web', 'mobil'].forEach(function(h){ Array.prototype.forEach.call(kutular(h), function(x){ bas(x, D.web); }); }); } };
    var o = K.getAttribute('data-ornek'); if (o && !YENI) { var h = havuzdan(o), ou = K.getAttribute('data-ornek-url') || (h && h[3]) || ''; koy({ ad: o, bilgi: (h ? 'Havuzdan · ' + h[2] : olcu || '') || 'kayıtlı görsel', url: ou }); }
  });

  /* ---------- galeri (kareler) ---------- */
  kur('[data-ft-kareler]', function(K){
    var ad = K.getAttribute('data-ad') || 'Görseller', havuz = K.hasAttribute('data-havuz'), kapakli = !K.hasAttribute('data-kapaksiz'), enCok = +K.getAttribute('data-en-cok') || 0, sinir = +K.getAttribute('data-sinir') || SINIR;
    K.innerHTML = '<div class="fm-kare-liste" data-siralanir></div><p class="fm-kare-bos">' + ik('fa-images') + 'Henüz görsel yok. Sürükleyip bırakın ya da aşağıdan ekleyin.</p>'
      + '<div class="fm-kare-alt">' + (havuz ? '<button type="button" class="btn btn-ghost btn-sm" data-fm-havuz>' + ik('fa-photo-film') + 'Havuzdan Ekle</button>' : '') + '<button type="button" class="btn btn-ghost btn-sm" data-fm-yukle>' + ik('fa-upload') + 'Yükle</button><span class="fm-say" aria-live="polite"></span></div>'
      + '<input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden aria-label="' + esc(ad) + ' yükle">';
    var liste = K.querySelector('.fm-kare-liste'), bos = K.querySelector('.fm-kare-bos'), say = K.querySelector('.fm-say'), inp = K.querySelector('input[type=file]');
    function guncelle(){
      var ss = liste.children, n = ss.length, kp = liste.querySelector('.fm-kare.is-kapak') || ss[0];
      bos.hidden = n > 0; say.textContent = n + (enCok ? ' / ' + enCok : '') + ' görsel'; her('.fm-kare-alt button', function(x){ x.disabled = !!enCok && n >= enCok; }, K);
      Array.prototype.forEach.call(ss, function(s, i){
        s.querySelector('.fm-no').textContent = i + 1;
        var b = s.querySelector('[data-fm-kapak]'); if (b) { var on = s === kp; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('span').textContent = on ? 'Kapak' : 'Kapak yap'; }
      });
      degisti(K);
    }
    function ekle(g){
      var s = document.createElement('div'); s.className = 'fm-kare'; s.setAttribute('data-sira', '');
      s.setAttribute('data-gorsel-alan', 'galeri.kare'); s.setAttribute('data-gorsel-ad', g.ad); s.setAttribute('data-kirp-oranlar', K.getAttribute('data-kirp-oranlar') || 'kart=Galeri karesi=16:10=1280×800;mobil=Telefon karesi=4:3=800×600');
      s.innerHTML = '<button type="button" class="kb-tutamac" aria-label="Sırayı değiştir: sürükleyin ya da ↑/↓" title="Sürükleyerek sırala">' + ik('fa-grip-vertical') + '</button><span class="fm-no"></span><span class="fm-resim" data-kirp-oran="' + s.getAttribute('data-kirp-oranlar').split('=')[0] + '"></span><div class="fm-kare-alan"><b>' + esc(g.ad) + '</b></div>'
        + '<div class="fm-kare-is">' + (kapakli ? '<button type="button" class="fm-kapak" data-fm-kapak aria-pressed="false">' + ik('fa-star') + '<span>Kapak yap</span></button>' : '')
        + '<button type="button" class="ia-btn" data-kirp-ac aria-label="Kırp" title="Kırp">' + ik('fa-crop-simple') + '</button><button type="button" class="ia-btn danger" data-fm-sil aria-label="Kaldır" title="Kaldır">' + ik('fa-xmark') + '</button></div>';
      resimKur(s.querySelector('.fm-resim'), g); liste.appendChild(s); return s;
    }
    /* eklenen kareler sırayla kırpma penceresine düşer: biri kapanınca sıradaki açılır */
    function kirpSira(L){ var i = 0; function sonraki(){ while (i < L.length && !L[i].isConnected) i++; if (i >= L.length) { document.removeEventListener('kb-kirp-kapandi', bekle); return; }
        var s = L[i++], ad2 = s.getAttribute('data-gorsel-ad'); if (L.length > 1) s.setAttribute('data-gorsel-ad', i + ' / ' + L.length + ' · ' + ad2); s.querySelector('[data-kirp-ac]').click(); s.setAttribute('data-gorsel-ad', ad2); }
      function bekle(){ setTimeout(sonraki, 60); } document.addEventListener('kb-kirp-kapandi', bekle); setTimeout(sonraki, 320); }
    function al(fs){ var F = Array.prototype.filter.call(fs, function(x){ return dosyaDenetle(x, sinir); }).slice(0, enCok ? Math.max(0, enCok - liste.children.length) : undefined), G = [], kalan = F.length; if (!kalan) return;
      F.forEach(function(f, i){ dosyadan(f, function(g){ G[i] = g; if (--kalan) return; var L = G.filter(Boolean).map(ekle); if (L.length) { guncelle(); bildir(L.length + ' görsel eklendi'); kirpSira(L); } }); }); }
    K.addEventListener('click', function(e){
      var s = e.target.closest('.fm-kare');
      if (e.target.closest('[data-fm-yukle]')) inp.click();
      else if (e.target.closest('[data-fm-havuz]')) havuzAc(true, function(L){ var S = L.slice(0, enCok ? Math.max(0, enCok - liste.children.length) : undefined).map(ekle); guncelle(); bildir(S.length + ' görsel havuzdan eklendi'); kirpSira(S); });
      else if (!s || e.target.closest('[data-kirp-ac]')) return;
      else if (e.target.closest('[data-fm-sil]')) { s.remove(); guncelle(); bildir('Görsel kaldırıldı'); }
      else if (e.target.closest('[data-fm-kapak]')) { her('.fm-kare', function(x){ x.classList.toggle('is-kapak', x === s); }, liste); guncelle(); bildir('Kapak görseli değişti'); }
    });
    inp.addEventListener('change', function(){ var fs = Array.prototype.slice.call(inp.files); inp.value = ''; al(fs); });
    surukle(K, al); liste.addEventListener('kb-sira', guncelle);
    if (window.kbKur) window.kbKur(K);
    var o = K.getAttribute('data-ornek'); if (o && !YENI) o.split('|').forEach(function(x){ var h = havuzdan(x); ekle({ ad: x, bilgi: '', url: (h && h[3]) || '' }); });
    guncelle();
  });

  /* ---------- görsel alt metinleri: kayıt adından kendiliğinden dolar, SEO sekmesinde elle değiştirilir ----------
     Tek görsel: "Ad" · galeri: "Ad - kare 2". Elle yazılan metin korunur; boşaltılırsa yeniden kendiliğinden dolar. */
  setTimeout(function(){
    var F = document.querySelector('[data-form]') || document, TEK = Array.prototype.slice.call(F.querySelectorAll('[data-ft-gorsel][data-altyazi]')), GAL = Array.prototype.slice.call(F.querySelectorAll('[data-ft-kareler]'));
    if (!TEK.length && !GAL.length) return;
    var baslik = F.querySelector('[data-seo="baslik"], input[data-alan="seo-baslik"], #sBaslik'), panel = baslik && (baslik.closest('.sa-form-panel') || baslik.closest('.form-sec')), AD = F.querySelector('[data-kayit-adi], input.kb-buyuk');
    var B = document.createElement('div'); B.className = 'form-sec fm-altlar'; B.innerHTML = '<div class="form-sec-tt">' + ik('fa-image') + 'Görsel alt metinleri</div><div class="form-grid kb-iki-sutun"></div>'; var G = B.querySelector('.form-grid');
    B.hidden = true; if (panel) { if (panel.classList.contains('sa-form-panel')) panel.appendChild(B); else panel.parentNode.insertBefore(B, panel.nextSibling); } else F.appendChild(B);
    function ad(){ return AD ? AD.value.trim() : ''; }
    function bagla(i){ i.setAttribute('data-alt-metin', ''); i.maxLength = 160; i.addEventListener('input', function(){ i._elle = !!i.value.trim(); }); i.addEventListener('blur', function(){ if (!i.value.trim()) { i._elle = false; tazele(); } }); }
    TEK.forEach(function(K){ var w = K.querySelector('.fm-alt'); w._K = K; G.appendChild(w); bagla(w.querySelector('input')); });
    function tazele(){
      var n = ad(), var_ = 0;
      TEK.forEach(function(K){ var w = Array.prototype.filter.call(G.children, function(x){ return x._K === K; })[0], i = w.querySelector('input'), on = K.classList.contains('is-dolu') && !K.closest('[data-canlida-durur]'); w.hidden = !on; if (on) var_++; if (!i._elle) i.value = on ? n : ''; });
      GAL.forEach(function(K){ if (K.closest('[data-canlida-durur]')) return; Array.prototype.forEach.call(K.querySelectorAll('.fm-kare'), function(s, no){
        if (!s._alt) { var w = document.createElement('div'); w.className = 'frow'; var id = 'fmAlt' + (++SAY); w.innerHTML = '<label for="' + id + '"></label><input class="finput" type="text" id="' + id + '">'; bagla(w.querySelector('input')); s._alt = w; w._kare = s; }
        s._alt.querySelector('label').textContent = (K.getAttribute('data-ad') || 'Görsel') + ' · ' + (no + 1); G.appendChild(s._alt); var i = s._alt.querySelector('input'); if (!i._elle) i.value = n ? n + ' - kare ' + (no + 1) : ''; var_++; }); });
      Array.prototype.slice.call(G.children).forEach(function(w){ if (w._kare && !w._kare.isConnected) w.remove(); });
      B.hidden = !panel || !var_;
    }
    if (AD) AD.addEventListener('input', tazele); F.addEventListener('kb-degisti', tazele); F.addEventListener('kb-sira', tazele); tazele();
  }, 0);

  /* ---------- video: kaynak seçimi ve bağlantı denetimi ---------- */
  kur('[data-ft-video]', function(K){
    her('[data-fm-seg]', function(b){ b.addEventListener('click', function(){
      var h = b.getAttribute('data-fm-seg');
      her('[data-fm-seg]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }, K);
      her('[data-fm-panel]', function(p){ p.hidden = p.getAttribute('data-fm-panel') !== h; }, K);
    }); }, K);
    var u = K.querySelector('[data-fm-url]'), d = K.querySelector('.fm-url-durum');
    if (u) u.addEventListener('input', function(){
      var v = u.value.trim(), m = v.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/), vm = v.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      d.hidden = !v; d.className = 'fm-url-durum ' + (m || vm ? 'ok' : 'hata');
      d.innerHTML = !v ? '' : m ? ik('fa-circle-check') + 'YouTube videosu tanındı · kimlik ' + esc(m[1]) : vm ? ik('fa-circle-check') + 'Vimeo videosu tanındı · kimlik ' + esc(vm[1]) : ik('fa-circle-exclamation') + 'Bağlantı tanınmadı. YouTube ya da Vimeo adresi girin.';
    });
    if (YENI) her('.kb-dosya-oge', function(x){ x.remove(); }, K);
    /* altyazı alanının biçim yazısı (çekirdek belge türünün genel yazısını gösterir) */
    setTimeout(function(){ her('.kb-dosya[data-fm-yazi]', function(D){ var s = D.querySelector('.kb-dosya-bos span'); if (s) s.textContent = D.getAttribute('data-fm-yazi'); }, K); }, 0);
  });
  setTimeout(function(){ her('.kb-dosya[data-fm-yazi]', function(D){ var s = D.querySelector('.kb-dosya-bos span'); if (s) s.textContent = D.getAttribute('data-fm-yazi'); }); }, 0);

  /* ---------- içerik dili ---------- */
  her('[data-ft-dil]', function(B){
    var form = B.closest('[data-form]') || document;
    var CEV = /başlı[kğ]|^ad$|adı$|^ad |açıklama|özet|metin|içerik|uyarı|ipucu|talimat|^not|soru|yanıt|slogan|tanıtım|hakkında|nasıl|alt yazı|altyazı|anahtar kelime/i;
    function etiket(el){ var r = el.closest('.frow'); var l = r && r.querySelector('label, .flabel'); return l ? l.textContent.replace(/\s+/g, ' ').trim() : ''; }
    var A = [];
    her('#pDetay input.finput[type=text], #pDetay textarea.ftext, #pDetay .ke-alan, #pSeo input.finput[type=text], #pSeo textarea.ftext', function(el){
      if (el.id === 'sSlug' || el.closest('.kb-cip-girdi, .slug-row, section[data-liste]') || el.hasAttribute('data-fm-url') || el.readOnly || el.hasAttribute('data-cevrilmez')) return;
      if (!el.classList.contains('ke-alan') && !CEV.test(etiket(el))) return;
      A.push(el); el.setAttribute('data-cevrilir', '');
    }, form);
    /* açık işaret: sekmesi ya da etiketi süzgece uymayan ama canlıda çevrilen alan */
    her('[data-sayfa-cevrilir]', function(el){ if (A.indexOf(el) < 0 && !el.closest('section[data-liste]')) { A.push(el); el.setAttribute('data-cevrilir', ''); } }, form);
    /* Dada Diet: sayfanın kendi işaretlediği çevrilen alanlar da katılır */
    her('[data-cevrilir]', function(el){ if (A.indexOf(el) < 0 && !el.closest('template, section[data-liste], .kb-cekmece, .kb-pencere')) A.push(el); }, form);
    /* dil motoru v3.js'te: alanlar ona devredilir */
    A.forEach(function(el){ el.setAttribute('data-dil-bagli', ''); });
    B.setAttribute('data-dil-secici', ''); her('.fd-nokta', function(n){ n.remove(); }, B); her('button[data-dil]', function(b){ b.removeAttribute('data-dil-durum'); }, B);
    her('[data-ft-dil-bant]', function(n){ n.remove(); }, form);
  });
})();
