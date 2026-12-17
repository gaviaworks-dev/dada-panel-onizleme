/* DadaFit panelleri · ortak medya ve dil bileşenleri (yönetim, antrenör, spor merkezi)
   [data-ft-gorsel]  tek görsel: sürükle-bırak · Bilgisayardan Yükle · Havuzdan Seç · Kırp ve Odak · Kaldır · altyazı ve kaynak
                     data-alan="modül.alan" → Web (detay + kart) ve Mobil önizleme; ölçüler PANEL.gorsel_alanlari'ndan, detay ölçüsü data-olcu'dan
                     data-alan yoksa tek oran: data-kirp-oranlar ya da data-olcu
   [data-ft-kareler] galeri: Havuzdan Ekle · Yükle · Kırp · sıra · kapak · kaldır · sayaç
   Yüklenen, bırakılan ve havuzdan seçilen her görsel çekirdeğin kırpma penceresine (kirp.js) düşer; çoklu seçimde sırayla.
   [data-ft-video]   video: Dosya Yükle | YouTube ya da gömme bağlantısı · altyazı dosyası (dosya alanları çekirdeğin kb-dosya bileşenidir)
   [data-ft-dil]     içerik dili: metin alanları dile göre değişir; Çeviriler sekmesindeki tablo canlı güncellenir
   Yükleme tarayıcıda önizlenir; sunucuya gönderim yazılım aşamasında bağlanır (YAZILIMA-BAGLAMA.md). */
(function(){
  'use strict';
  var YENI = /[?&]yeni=1/.test(location.search), SAY = 0;
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function boyut(b){ return b >= 1048576 ? (b / 1048576).toLocaleString('tr', { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  var GORSEL = /^image\/(jpeg|png|webp)$/, SINIR = 10;
  var P = window.PANEL || {}, M = P.medya || {};
  var KOK = (function(){ var s = document.querySelector('script[src*="kayit.js"]'); return s ? new URL('../../', s.src).href : ''; })();
  function havuz(){ return (M.gorseller || []).map(function(g){ return { dosya: g.dosya || g.ad, ad: g.ad, olcu: g.olcu || '', ara: [g.ad, g.dosya].concat((g.etiket || {}).kategori || [], (g.etiket || {}).etiketler || []).join(' '), url: g.url || KOK + M.kok + g.dosya, kucuk: g.url || KOK + M.kucuk + g.dosya }; }); }
  function havuzdan(dosya){ return havuz().filter(function(h){ return h.dosya === dosya; })[0]; }

  function dosyaDenetle(f){
    if (!GORSEL.test(f.type)) { bildir(f.name + ' yüklenmedi: yalnızca JPG, PNG ya da WEBP'); return false; }
    if (f.size > SINIR * 1048576) { bildir(f.name + ' yüklenmedi: en fazla ' + SINIR + ' MB'); return false; }
    return true;
  }
  /* görsel kaydı: {ad, bilgi, url} · url yoksa örnek/havuz karosu (ikonlu) gösterilir */
  function resimKur(el, g){ el.classList.toggle('is-ornek', !g.url); el.style.backgroundImage = g.url ? 'url("' + g.url + '")' : ''; el.innerHTML = g.url ? '' : ik('fa-image'); }
  /* ölçü görselden okunur; bozuk dosya alana hiç girmez */
  function dosyadan(f, tamam){ var u = URL.createObjectURL(f), i = new Image();
    i.onload = function(){ tamam({ ad: f.name, bilgi: i.naturalWidth + '×' + i.naturalHeight + ' · ' + boyut(f.size), url: u }); };
    i.onerror = function(){ URL.revokeObjectURL(u); bildir(f.name + ' açılamadı; dosya bozuk olabilir'); tamam(null); };
    i.src = u; }
  /* "16:9" → 16/9 · "1200×630" → en sade oran yazısı */
  function oranYaz(olcu){ var m = String(olcu || '').match(/(\d+)×(\d+)/); if (!m) return null; var a = +m[1], b = +m[2], r = a / b, hazir = [[1, '1:1'], [16 / 9, '16:9'], [16 / 10, '16:10'], [4 / 3, '4:3'], [4 / 5, '4:5'], [1.91, '1.91:1'], [2.4, '2.4:1'], [8 / 3, '8:3']];
    var h = hazir.filter(function(x){ return Math.abs(x[0] - r) < .012; })[0]; return { oran: h ? h[1] : r.toFixed(2) + ':1', px: [a, b] }; }
  function cssOran(o){ return String(o).replace(':', '/'); }
  /* sayfa kurulurken sessiz; kullanıcı değiştirince form "Kaydedilmemiş değişiklikler var" durumuna geçer */
  var HAZIR = false; setTimeout(function(){ HAZIR = true; }, 0);
  function degisti(K){ K.dispatchEvent(new Event('input', { bubbles: true })); if (HAZIR) K.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  function kirpAc(K, kapsam){ K.dispatchEvent(new CustomEvent('kb-gorsel', { bubbles: true, detail: { kapsam: kapsam } })); }

  /* ---------- havuz penceresi ---------- */
  function havuzAc(coklu, sec){
    var HAVUZ = havuz();
    var ov = document.createElement('div'); ov.className = 'ft-pencere-ov fm-havuz-ov';
    /* Revize 2 · ortak pencere kalıbı: kb-kap-bas (başlık solda, × sağ üstte) / kb-kap-govde (arama + ızgara) / kb-kap-alt-cubuk */
    ov.innerHTML = '<div class="ft-pencere" role="dialog" aria-modal="true" aria-labelledby="fmHavuzBas"><div class="kb-kap-bas"><div><h2 id="fmHavuzBas">Medya Havuzu</h2><div class="kb-kap-alt">Görsel adı ya da etiketiyle arayın</div></div><button type="button" class="kb-kapat" data-fm-kapat aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="kb-kap-govde">'
      + '<div class="fm-havuz-ara"><input class="finput" type="search" placeholder="Görsel adı ya da etiket ara" aria-label="Havuzda ara"></div><div class="fm-havuz">'
      + HAVUZ.map(function(h, i){ return '<button type="button" class="fm-havuz-oge" data-i="' + i + '" data-ara="' + esc(h.ara) + '" aria-pressed="false"><span class="fm-resim" style="background-image:url(&quot;' + esc(h.kucuk) + '&quot;)"></span><b>' + esc(h.ad) + '</b><span>' + esc(h.dosya) + ' · ' + esc(h.olcu) + '</span></button>'; }).join('')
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
      if (e.target.closest('[data-fm-tamam]')) { var L = secili().map(function(x){ var h = HAVUZ[+x.getAttribute('data-i')]; return { ad: h.dosya, bilgi: 'Havuzdan · ' + h.ad + ' · ' + h.olcu, url: h.url }; }); kapat(); sec(L); }
    });
    ov.querySelector('input').addEventListener('input', function(){ var q = this.value.toLocaleLowerCase('tr'), n = 0; her('.fm-havuz-oge', function(x){ var g = (x.getAttribute('data-ara') || x.textContent).toLocaleLowerCase('tr').indexOf(q) >= 0; x.hidden = !g; if (g) n++; }, ov); ov.querySelector('.fm-havuz-bos').hidden = n > 0; });
    ov.querySelector('input').focus();
  }
  function surukle(el, al){
    ['dragenter', 'dragover'].forEach(function(t){ el.addEventListener(t, function(e){ e.preventDefault(); el.classList.add('is-surukle'); }); });
    ['dragleave', 'drop'].forEach(function(t){ el.addEventListener(t, function(e){ e.preventDefault(); if (t === 'dragleave' && el.contains(e.relatedTarget)) return; el.classList.remove('is-surukle'); }); });
    el.addEventListener('drop', function(e){ if (e.dataTransfer && e.dataTransfer.files.length) al(e.dataTransfer.files); });
  }

  /* ---------- tek görsel ---------- */
  her('[data-ft-gorsel]', function(K){
    var ad = K.getAttribute('data-ad') || 'Görsel', hv = K.hasAttribute('data-havuz'), olcu = K.getAttribute('data-olcu'), ol = oranYaz(olcu), kim = 'fmG' + (++SAY);
    var anahtar = K.getAttribute('data-alan'), yol = (anahtar || '').split('.'), kayit = anahtar && ((P.gorsel_alanlari || {})[yol[0]] || {})[yol[1]];
    function dg(i, yazi, nit, cins){ return '<button type="button" class="btn ' + (cins || 'btn-ghost') + ' btn-sm" ' + nit + '>' + ik(i) + yazi + '</button>'; }
    function kutu(id, oran, etk, hedef, odak){ return '<div class="kg-resim" data-fm-hedef="' + hedef + '" data-kirp-oran="' + id + '" style="aspect-ratio:' + cssOran(oran) + '">' + (odak ? '<span class="kg-odak" style="left:50%;top:50%"></span>' : '') + (etk ? '<span class="kg-etk">' + esc(etk) + '</span>' : '') + '</div>'; }
    K.setAttribute('data-gorsel-alan', anahtar || 'fit.tek'); K.setAttribute('data-gorsel-ad', ad); K.setAttribute('data-kirp-sonra', '');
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
    K.innerHTML = '<div class="kb-yukle fm-bos">' + ik('fa-cloud-arrow-up') + '<b>' + esc(ad) + ': sürükleyin ya da seçin</b><span>JPG, PNG ya da WEBP · en fazla ' + SINIR + ' MB' + (olcu ? ' · önerilen en az ' + esc(olcu) : '') + '</span><div class="kg-acts">' + dg('fa-upload', 'Bilgisayardan Yükle', 'data-fm-yukle', 'btn-acc') + (hv ? dg('fa-photo-film', 'Havuzdan Seç', 'data-fm-havuz') : '') + '</div></div>' + dolu
      + '<input type="file" accept="image/jpeg,image/png,image/webp" hidden aria-label="' + esc(ad) + ' yükle">'
      + (K.hasAttribute('data-altyazi') ? '<div class="form-grid kb-iki-sutun fm-alt"><div class="frow"><label for="' + kim + 'a">Görsel altyazısı</label><input class="finput" id="' + kim + 'a" type="text" data-fm-altyazi placeholder="Görselin altında görünür"></div><div class="frow"><label for="' + kim + 'k">Kaynak</label><input class="finput" id="' + kim + 'k" type="text" data-fm-kaynak placeholder="ör. DadaFit, fotoğrafçının adı"></div></div>' : '');
    var bosEl = K.querySelector('.fm-bos'), doluEl = K.querySelector('.fm-dolu2'), inp = K.querySelector('input[type=file]'), kapsam = '';
    var D = { web: null, mobil: null }; /* mobil yalnız ayrı görsel yüklenince dolar */
    function kutular(h){ return K.querySelectorAll('[data-fm-hedef="' + h + '"]'); }
    function bas(el, g){ el.classList.remove('is-kirpmasiz'); el.classList.toggle('is-ornek', !g.url); el.style.backgroundImage = g.url ? 'url("' + g.url + '")' : ''; el.style.backgroundSize = el.style.backgroundPosition = el.style.backgroundRepeat = ''; }
    function durum(){
      bosEl.hidden = !!D.web; doluEl.hidden = !D.web; K.classList.toggle('is-dolu', !!D.web);
      if (D.web) K.querySelector('[data-fm-bilgi]').textContent = D.web.ad + ' · ' + D.web.bilgi;
      if (kayit) { K.querySelector('.kg-oto').innerHTML = D.mobil ? ik('fa-image') + ' Ayrı görsel' : ik('fa-wand-magic-sparkles') + ' Webden kırpıldı'; K.querySelector('[data-fm-webe]').hidden = !D.mobil;
        K.querySelector('[data-fm-mobil-bilgi]').textContent = D.mobil ? D.mobil.ad + ' · ' + D.mobil.bilgi : 'Aynı odak noktası kullanılır.'; }
      /* sosyal paylaşım önizlemesi kapaktan beslenir: kapak değişince o da değişir, kırpma uygulanınca oranı düzelir */
      if (K.id === 'hbKapak' && D.web && D.web.url) her('.kb-kirp-alan .kk-resim, .kb-kirp-alan .kk-cerceve', function(x){ if (!x.closest('[data-gorsel-alan]') && x.style.backgroundImage.indexOf(D.web.url) < 0) { x.style.backgroundImage = 'url("' + D.web.url + '")'; if (x.matches('.kk-cerceve')) { x.style.backgroundSize = ''; x.style.backgroundPosition = ''; } } });
      degisti(K);
    }
    function koy(g, kap){
      if (kap === 'mobil') { D.mobil = g; Array.prototype.forEach.call(kutular('mobil'), function(x){ bas(x, g); }); }
      else { D = { web: g, mobil: null }; ['web', 'mobil'].forEach(function(h){ Array.prototype.forEach.call(kutular(h), function(x){ bas(x, g); }); }); }
      durum();
    }
    function al(fs, kap){ var f = fs[0]; if (!f || !dosyaDenetle(f)) return; dosyadan(f, function(g){ if (!g) return; koy(g, kap); bildir(ad + ' yüklendi'); kirpAc(K, kap || undefined); }); }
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
    var o = K.getAttribute('data-ornek'); if (o && !YENI) { var h = havuzdan(o), ou = K.getAttribute('data-ornek-url'); koy(ou ? { ad: o, bilgi: 'Havuzdan' + (olcu ? ' · ' + olcu : ''), url: ou } : h ? { ad: h.dosya, bilgi: 'Havuzdan · ' + h.ad + ' · ' + h.olcu, url: h.url } : { ad: o, bilgi: 'önizleme dosyası yok' + (olcu ? ' · ' + olcu : ''), url: '' }); }
  });

  /* ---------- galeri (kareler) ---------- */
  her('[data-ft-kareler]', function(K){
    var ad = K.getAttribute('data-ad') || 'Görseller', havuz = K.hasAttribute('data-havuz'), kapakli = !K.hasAttribute('data-kapaksiz');
    K.innerHTML = '<div class="fm-kare-liste"></div><p class="fm-kare-bos">' + ik('fa-images') + 'Henüz görsel yok. Sürükleyip bırakın ya da aşağıdan ekleyin.</p>'
      + '<div class="fm-kare-alt">' + (havuz ? '<button type="button" class="btn btn-ghost btn-sm" data-fm-havuz>' + ik('fa-photo-film') + 'Havuzdan Ekle</button>' : '') + '<button type="button" class="btn btn-ghost btn-sm" data-fm-yukle>' + ik('fa-upload') + 'Yükle</button><span class="fm-say" aria-live="polite"></span></div>'
      + '<input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden aria-label="' + esc(ad) + ' yükle">';
    var liste = K.querySelector('.fm-kare-liste'), bos = K.querySelector('.fm-kare-bos'), say = K.querySelector('.fm-say'), inp = K.querySelector('input[type=file]');
    function guncelle(){
      var ss = liste.children, n = ss.length, kp = liste.querySelector('.fm-kare.is-kapak') || ss[0];
      bos.hidden = n > 0; say.textContent = n + ' görsel';
      Array.prototype.forEach.call(ss, function(s, i){
        s.querySelector('.fm-no').textContent = i + 1; s.querySelector('[data-fm-yukari]').disabled = i === 0; s.querySelector('[data-fm-asagi]').disabled = i === n - 1;
        var b = s.querySelector('[data-fm-kapak]'); if (b) { var on = s === kp; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('span').textContent = on ? 'Kapak' : 'Kapak yap'; }
      });
      degisti(K);
    }
    function ekle(g){
      var s = document.createElement('div'); s.className = 'fm-kare';
      s.setAttribute('data-gorsel-alan', 'fit.kare'); s.setAttribute('data-gorsel-ad', g.ad); s.setAttribute('data-kirp-oranlar', K.getAttribute('data-kirp-oranlar') || 'kart=Galeri karesi=16:10=1280×800;mobil=Telefon karesi=4:3=800×600');
      s.innerHTML = '<span class="fm-no"></span><span class="fm-resim" data-kirp-oran="' + s.getAttribute('data-kirp-oranlar').split('=')[0] + '"></span><div class="fm-kare-alan"><b>' + esc(g.ad) + '</b><input class="finput" type="text" placeholder="Altyazı" aria-label="Altyazı: ' + esc(g.ad) + '"></div>'
        + '<div class="fm-kare-is">' + (kapakli ? '<button type="button" class="fm-kapak" data-fm-kapak aria-pressed="false">' + ik('fa-star') + '<span>Kapak yap</span></button>' : '')
        + '<button type="button" class="ia-btn" data-kirp-ac aria-label="Kırp" title="Kırp">' + ik('fa-crop-simple') + '</button><button type="button" class="ia-btn" data-fm-yukari aria-label="Yukarı taşı" title="Yukarı taşı">' + ik('fa-arrow-up') + '</button><button type="button" class="ia-btn" data-fm-asagi aria-label="Aşağı taşı" title="Aşağı taşı">' + ik('fa-arrow-down') + '</button><button type="button" class="ia-btn danger" data-fm-sil aria-label="Kaldır" title="Kaldır">' + ik('fa-xmark') + '</button></div>';
      resimKur(s.querySelector('.fm-resim'), g); liste.appendChild(s); return s;
    }
    /* eklenen kareler sırayla kırpma penceresine düşer: biri kapanınca sıradaki açılır */
    function kirpSira(L){ var i = 0; function sonraki(){ while (i < L.length && !L[i].isConnected) i++; if (i >= L.length) { document.removeEventListener('kb-kirp-kapandi', bekle); return; }
        var s = L[i++], ad2 = s.getAttribute('data-gorsel-ad'); if (L.length > 1) s.setAttribute('data-gorsel-ad', i + ' / ' + L.length + ' · ' + ad2); s.querySelector('[data-kirp-ac]').click(); s.setAttribute('data-gorsel-ad', ad2); }
      function bekle(){ setTimeout(sonraki, 60); } document.addEventListener('kb-kirp-kapandi', bekle); setTimeout(sonraki, 320); }
    function al(fs){ var F = Array.prototype.filter.call(fs, dosyaDenetle), G = [], kalan = F.length; if (!kalan) return;
      F.forEach(function(f, i){ dosyadan(f, function(g){ G[i] = g; if (--kalan) return; var L = G.filter(Boolean).map(ekle); if (L.length) { guncelle(); bildir(L.length + ' görsel eklendi'); kirpSira(L); } }); }); }
    K.addEventListener('click', function(e){
      var s = e.target.closest('.fm-kare');
      if (e.target.closest('[data-fm-yukle]')) inp.click();
      else if (e.target.closest('[data-fm-havuz]')) havuzAc(true, function(L){ var S = L.map(ekle); guncelle(); bildir(S.length + ' görsel havuzdan eklendi'); kirpSira(S); });
      else if (!s || e.target.closest('[data-kirp-ac]')) return;
      else if (e.target.closest('[data-fm-sil]')) { s.remove(); guncelle(); bildir('Görsel kaldırıldı'); }
      else if (e.target.closest('[data-fm-yukari]')) { liste.insertBefore(s, s.previousElementSibling); guncelle(); }
      else if (e.target.closest('[data-fm-asagi]')) { liste.insertBefore(s.nextElementSibling, s); guncelle(); }
      else if (e.target.closest('[data-fm-kapak]')) { her('.fm-kare', function(x){ x.classList.toggle('is-kapak', x === s); }, liste); guncelle(); bildir('Kapak görseli değişti'); }
    });
    inp.addEventListener('change', function(){ var fs = Array.prototype.slice.call(inp.files); inp.value = ''; al(fs); });
    surukle(K, al);
    var o = K.getAttribute('data-ornek'); if (o && !YENI) o.split('|').forEach(function(x){ var h = havuzdan(x); ekle({ ad: x, bilgi: '', url: h ? h.url : '' }); });
    guncelle();
  });

  /* ---------- medya kütüphanesi: Dosya yükle (görseller kırpma penceresinden geçer, satır listenin başına eklenir) ---------- */
  her('[data-fm-kutuphane]', function(B){
    var inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.hidden = true; inp.accept = 'image/jpeg,image/png,image/webp,video/mp4,application/pdf'; inp.setAttribute('aria-label', 'Kütüphaneye dosya yükle'); B.parentNode.insertBefore(inp, B.nextSibling);
    var L = document.querySelector(B.getAttribute('data-fm-kutuphane')), govde = L && L.querySelector('tbody[data-satirlar]');
    function satir(f, olcu){
      var r = govde.querySelector('tr[data-satir]').cloneNode(true), tur = /^image/.test(f.type) ? ['gorsel', 'GÖRSEL'] : /^video/.test(f.type) ? ['video', 'VİDEO'] : ['belge', 'BELGE'], d = new Date(), t = ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear();
      r.setAttribute('data-satir', 'yeni-' + (++SAY)); r.setAttribute('data-suz', tur[0]); r.setAttribute('data-baslik', f.name); r.setAttribute('data-ara', f.name + ' ' + tur[1]); r.setAttribute('data-href', 'medya-kaydi.html?yeni=1');
      r.querySelector('.rcp-name').textContent = f.name; r.querySelector('.rcp-by').textContent = 'Yeni yüklendi · alt metin eksik';
      var k = r.querySelectorAll('td .kb-kisa'); k[0].textContent = tur[1]; k[1].textContent = boyut(f.size); r.querySelector('.kb-alt-not').textContent = olcu || ''; k[2].textContent = 'Klasörsüz'; k[3].textContent = 'Selin Aydemir'; r.querySelector('.kb-tarih').textContent = t;
      var c = r.querySelector('.kb-onay-kutu'); c.checked = false; c.setAttribute('aria-label', 'Seç: ' + f.name); Array.prototype.forEach.call(r.querySelectorAll('a[href]'), function(a){ a.href = 'medya-kaydi.html?yeni=1'; });
      govde.insertBefore(r, govde.firstChild); L.dispatchEvent(new CustomEvent('kb-liste-yenile'));
    }
    B.addEventListener('click', function(){ inp.click(); });
    inp.addEventListener('change', function(){
      var F = Array.prototype.slice.call(inp.files), n = F.length, i = 0, ek = 0; inp.value = '';
      function bitti(){ if (ek) bildir(ek + ' dosya kütüphaneye yüklendi'); }
      function sonraki(){
        var f = F[i++]; if (!f) return bitti();
        if (!/^image/.test(f.type)) { satir(f); ek++; return sonraki(); }
        if (!dosyaDenetle(f)) return sonraki();
        dosyadan(f, function(g){ if (!g) return sonraki();
          satir(f, g.bilgi.split(' · ')[0]); ek++;
          document.addEventListener('kb-kirp-kapandi', function bir(){ document.removeEventListener('kb-kirp-kapandi', bir); setTimeout(sonraki, 60); });
          window.kbKirp({ gorsel: g.url, ad: (n > 1 ? i + ' / ' + n + ' · ' : '') + f.name, baslik: f.name, oranlar: [{ id: 'yatay', grup: 'Bu alan', ad: 'Yatay', oran: '16:9', px: [1280, 720] }, { id: 'kart', grup: 'Bu alan', ad: 'Kart', oran: '16:10', px: [1280, 800] }, { id: 'kare', grup: 'Bu alan', ad: 'Kare', oran: '1:1', px: [1080, 1080] }] }); });
      }
      sonraki();
    });
  });

  /* ---------- video: kaynak seçimi ve bağlantı denetimi ---------- */
  her('[data-ft-video]', function(K){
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
    var form = B.closest('[data-form]') || document, akt = 'tr', D = {}, YAYIN = { tr: true }, kilit = false;
    var CEV = /başlık|^ad$|adı$|^ad |açıklama|özet|metin|içerik|uyarı|ipucu|talimat|^not|soru|yanıt|slogan|tanıtım|hakkında|nasıl|alt yazı|altyazı|anahtar kelime/i;
    function etiket(el){ var r = el.closest('.frow'); var l = r && r.querySelector('label, .flabel'); return l ? l.textContent.replace(/\s+/g, ' ').trim() : ''; }
    var A = [];
    her(form.hasAttribute && form.hasAttribute('data-dil-her-panel') ? '.sa-form-panel input.finput[type=text], .sa-form-panel textarea.ftext' : '#pDetay input.finput[type=text], #pDetay textarea.ftext, #pDetay .ke-alan, #pSeo input.finput[type=text], #pSeo textarea.ftext', function(el){
      if (el.id === 'sSlug' || el.closest('.kb-cip-girdi, .slug-row, section[data-liste]') || el.hasAttribute('data-fm-url') || el.readOnly) return;
      if (!el.classList.contains('ke-alan') && !CEV.test(etiket(el))) return;
      A.push(el); el.setAttribute('data-cevrilir', '');
    }, form);
    function oku(el){ return el.classList.contains('ke-alan') ? (el.textContent.trim() ? el.innerHTML : '') : el.value; }
    function yaz(el, v){ if (el.classList.contains('ke-alan')) { if (window.kbEditorYaz) window.kbEditorYaz(el, v || '<p></p>'); else el.innerHTML = v; } else { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); } }
    function sakla(){ D[akt] = A.map(oku); }
    function dolu(d){ return (D[d] || []).filter(function(v){ return v && v.replace(/<[^>]+>/g, '').trim(); }).length; }
    function durum(d){ var n = dolu(d); return YAYIN[d] && n ? ['ok', 'Yayında'] : n ? ['taslak', 'Taslak · yayında değil'] : ['yok', 'Çeviri eklenmedi']; }
    function ciz(){
      her('button[data-dil]', function(b){ var d = b.getAttribute('data-dil'), s = durum(d); b.classList.toggle('is-on', d === akt); b.setAttribute('aria-pressed', d === akt ? 'true' : 'false'); var n = b.querySelector('.fd-nokta'); if (n) { n.className = 'fd-nokta ' + s[0]; n.title = s[1]; } }, B);
      her('[data-ft-ceviri] tr[data-dil]', function(r){
        var d = r.getAttribute('data-dil'), s = durum(d), n = dolu(d);
        r.querySelector('[data-c-durum]').innerHTML = '<span class="pstat ' + (s[0] === 'ok' ? 'ok' : s[0] === 'taslak' ? 'wait' : 'off') + '">' + s[1] + '</span>';
        r.querySelector('[data-c-oran]').textContent = n + ' / ' + A.length + ' alan';
        var y = r.querySelector('[data-c-yayin]'); if (y) { y.disabled = !n; y.querySelector('span').textContent = YAYIN[d] && n ? 'Yayından Kaldır' : 'Yayına Al'; }
        r.classList.toggle('is-akt', d === akt);
      }, form);
      var bn = form.querySelector('[data-ft-dil-bant]'); if (bn) { bn.hidden = akt === 'tr'; var ad = B.querySelector('button[data-dil="' + akt + '"]'); bn.querySelector('b').textContent = ad ? ad.getAttribute('data-ad') : akt; }
    }
    function gec(d){
      if (d === akt) return; sakla(); var tr = D.tr; akt = d; if (!D[d]) D[d] = A.map(function(){ return ''; });
      kilit = true; A.forEach(function(el, i){ yaz(el, D[d][i] || ''); el.setAttribute('dir', d === 'ar' ? 'rtl' : 'ltr'); if (!el.classList.contains('ke-alan')) el.placeholder = d === 'tr' ? '' : ('TR: ' + String(tr[i] || '').replace(/<[^>]+>/g, ' ').slice(0, 90)); }); kilit = false;
      ciz();
    }
    sakla();
    B.addEventListener('click', function(e){ var b = e.target.closest('button[data-dil]'); if (b) gec(b.getAttribute('data-dil')); });
    form.addEventListener('input', function(e){ if (!kilit && e.target.closest && e.target.closest('[data-cevrilir]')) { sakla(); ciz(); } });
    form.addEventListener('click', function(e){
      var b = e.target.closest('[data-c-is]'); if (!b) return; var r = b.closest('tr[data-dil]'), d = r.getAttribute('data-dil'), ad = r.getAttribute('data-ad'), is = b.getAttribute('data-c-is');
      if (is === 'duzenle') { gec(d); var t = form.querySelector('.sa-form-tab[data-panel="pDetay"]'); if (t) t.click(); bildir(ad + ' düzenleniyor'); }
      else if (is === 'kopyala') { sakla(); D[d] = D.tr.slice(); if (d === akt) { kilit = true; A.forEach(function(el, i){ yaz(el, D[d][i]); }); kilit = false; } ciz(); bildir('Türkçe metinler ' + ad + ' diline kopyalandı; çevirip kaydedin'); }
      else if (is === 'yayin') { YAYIN[d] = !YAYIN[d]; ciz(); bildir(ad + (YAYIN[d] ? ' yayına alındı' : ' yayından kaldırıldı')); }
      else if (is === 'temizle') { D[d] = A.map(function(){ return ''; }); YAYIN[d] = false; if (d === akt) { kilit = true; A.forEach(function(el){ yaz(el, ''); }); kilit = false; } ciz(); bildir(ad + ' çevirisi temizlendi'); }
    });
    ciz();
  });
})();

/* ---------------- Kombin noktaları: önizlemede sürükle-bırak (16.12.2026) ----------------
   Beyar: "Bu dotları şey üzerinde sürükleyip bırakamıyor muyuz? Onlar önemli."
   Nokta fare, dokunma ya da klavyeyle (ok tuşları ±10, Shift ±50) taşınır; konum binde (0–1000) yazılır.
   Önizleme ↔ liste iki yönlü: sürükleyince listedeki x / y kutuları, satır özeti ve nokta tablosu anında güncellenir;
   kutuya yazınca nokta yer değiştirir. Her değişiklik formu "Kaydedilmemiş değişiklikler var" durumuna alır.
   "Nokta ekle" ile gelen satıra ortada yeni nokta açılır; silinen satırın noktası kalkar; sıralama değişince numaralar yenilenir. */
(function(){
  var sinir = function(v){ v = Math.round(+v || 0); return v < 0 ? 0 : v > 1000 ? 1000 : v; };
  document.querySelectorAll('.frk-nokta-gorsel').forEach(function(fig){
    var duzen = fig.closest('.frk-nokta-duzen') || fig.parentNode;
    var bol = fig.closest('.frk-etk-kombin') || duzen;
    var liste = duzen.querySelector('.kb-madde[data-satir-liste]');
    var govde = bol.querySelector('.frk-alt-tablo tbody');
    var F = fig.closest('[data-form]');
    var sayac = 0;
    function kirlet(){ if(F) F.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true })); }
    function noktalar(){ return [].slice.call(fig.querySelectorAll('.frk-nokta')); }
    function satirlar(){ return liste ? [].slice.call(liste.querySelectorAll(':scope > .km-satir')) : []; }
    function oku(d){ return { x: sinir(parseFloat(d.style.getPropertyValue('--x')) * 10), y: sinir(parseFloat(d.style.getPropertyValue('--y')) * 10) }; }
    function bul(sec, nid){ return sec.querySelector('[data-nid="' + nid + '"]'); }
    function hazirla(d){
      d.setAttribute('tabindex', '0'); d.setAttribute('role', 'slider');
      d.setAttribute('aria-valuemin', '0'); d.setAttribute('aria-valuemax', '1000');
      d.addEventListener('pointerdown', basla); d.addEventListener('keydown', tus);
    }
    function kutular(s){
      if(!s || s.querySelector('.frk-xy')) return;
      var k = document.createElement('span'); k.className = 'frk-xy';
      k.innerHTML = '<label><span>x</span><input class="finput" type="number" inputmode="numeric" min="0" max="1000" step="1" data-nx aria-label="Yatay konum (binde)"></label>'
                  + '<label><span>y</span><input class="finput" type="number" inputmode="numeric" min="0" max="1000" step="1" data-ny aria-label="Dikey konum (binde)"></label>';
      var y = s.querySelector('.km-yazi'); (y ? y.after(k) : s.appendChild(k));
      k.addEventListener('input', function(){
        var d = bul(fig, s.dataset.nid); if(!d) return;
        konum(d, sinir(k.querySelector('[data-nx]').value), sinir(k.querySelector('[data-ny]').value), 'kutu');
      });
      k.addEventListener('focusin', function(){ sec(s.dataset.nid); });
    }
    /* Konumu her yere yazar: nokta, aria, satır kutuları, satır özeti, tablo hücresi */
    function konum(d, x, y, kaynak){
      d.style.setProperty('--x', (x / 10) + '%'); d.style.setProperty('--y', (y / 10) + '%');
      d.setAttribute('aria-valuenow', x); d.setAttribute('aria-valuetext', 'x ' + x + ' / y ' + y + ' (binde)');
      var s = liste && bul(liste, d.dataset.nid);
      if(s){
        if(kaynak !== 'kutu'){ var nx = s.querySelector('[data-nx]'), ny = s.querySelector('[data-ny]'); if(nx){ nx.value = x; ny.value = y; } }
        var sm = s.querySelector('.km-yazi small'); if(sm && /x \d+ \/ y \d+/.test(sm.textContent)) sm.textContent = sm.textContent.replace(/x \d+ \/ y \d+/, 'x ' + x + ' / y ' + y);
      }
      var tr = govde && bul(govde, d.dataset.nid);
      if(tr && tr.cells[4]) tr.cells[4].textContent = x + ' / ' + y;
    }
    function sec(nid){
      noktalar().forEach(function(d){ d.classList.toggle('is-sec', d.dataset.nid === nid); });
      satirlar().forEach(function(s){ s.classList.toggle('frk-xy-sec', s.dataset.nid === nid); });
    }
    var tut = null;
    function basla(e){
      if(e.button > 0) return;
      e.preventDefault();
      var d = e.currentTarget; tut = { d: d, id: e.pointerId, oynadi: false };
      d.setPointerCapture(e.pointerId); d.classList.add('is-surukle'); fig.classList.add('is-surukle'); sec(d.dataset.nid);
      d.addEventListener('pointermove', oyna); d.addEventListener('pointerup', birak); d.addEventListener('pointercancel', birak);
    }
    function oyna(e){
      if(!tut || e.pointerId !== tut.id) return;
      var r = fig.getBoundingClientRect();
      konum(tut.d, sinir((e.clientX - r.left) / r.width * 1000), sinir((e.clientY - r.top) / r.height * 1000));
      tut.oynadi = true;
    }
    function birak(e){
      if(!tut) return;
      var d = tut.d; d.classList.remove('is-surukle'); fig.classList.remove('is-surukle');
      d.removeEventListener('pointermove', oyna); d.removeEventListener('pointerup', birak); d.removeEventListener('pointercancel', birak);
      if(tut.oynadi) kirlet();
      tut = null;
    }
    function tus(e){
      var adim = e.shiftKey ? 50 : 10, dx = { ArrowLeft: -adim, ArrowRight: adim }[e.key] || 0, dy = { ArrowUp: -adim, ArrowDown: adim }[e.key] || 0;
      if(!dx && !dy) return;
      e.preventDefault();
      var d = e.currentTarget, k = oku(d); konum(d, sinir(k.x + dx), sinir(k.y + dy)); sec(d.dataset.nid); kirlet();
    }
    /* Satır ↔ nokta eşlemesi; ekle / sil / sırala sonrası numaralar */
    function esle(){
      var S = satirlar(), N = noktalar();
      S.forEach(function(s){
        if(!s.dataset.nid){
          var d = document.createElement('span'); d.className = 'frk-nokta frk-nokta-arti'; d.dataset.nid = 'n' + (++sayac);
          d.style.setProperty('--x', '50%'); d.style.setProperty('--y', '50%'); d.textContent = '0';
          fig.appendChild(d); hazirla(d); s.dataset.nid = d.dataset.nid;
          kutular(s); konum(d, 500, 500); sec(d.dataset.nid); kirlet();
        }
      });
      var canli = S.map(function(s){ return s.dataset.nid; });
      noktalar().forEach(function(d){ if(canli.indexOf(d.dataset.nid) < 0){ var tr = govde && bul(govde, d.dataset.nid); if(tr) tr.remove(); d.remove(); } });
      var yaz = function(el, v){ if(el && el.textContent !== v) el.textContent = v; };
      S.forEach(function(s, i){
        var d = bul(fig, s.dataset.nid); if(!d) return;
        var n = String(i + 1), t = d.firstChild;
        if(t && t.nodeType === 3){ if(t.nodeValue !== n) t.nodeValue = n; } else d.insertBefore(document.createTextNode(n), d.firstChild);
        /* Numara rozeti satır düzenlenirken eklenmez (alan.js'nin girdi kutularını sıkıştırıyordu); "Tamam"dan sonra eklenir */
        var y = s.querySelector('.km-yazi');
        if(y && !y.querySelector('input,textarea,select') && !y.querySelector('.frk-no')) y.insertAdjacentHTML('afterbegin', '<span class="frk-no"></span>');
        yaz(s.querySelector('.km-yazi .frk-no'), n);
        var tr = govde && bul(govde, s.dataset.nid); if(tr && tr.cells[0]) yaz(tr.cells[0].querySelector('.frk-no'), n);
        var al = 'Nokta ' + n + ' · sürükleyin ya da ok tuşlarıyla taşıyın'; if(d.getAttribute('aria-label') !== al) d.setAttribute('aria-label', al);
      });
    }
    /* İlk eşleme: sıra aynı (sunucu çıktısı) */
    var N0 = noktalar(), S0 = satirlar(), T0 = govde ? [].slice.call(govde.rows) : [];
    N0.forEach(function(d, i){ var id = 'n' + (++sayac); d.dataset.nid = id; hazirla(d); if(S0[i]) S0[i].dataset.nid = id; if(T0[i]) T0[i].dataset.nid = id; });
    S0.forEach(function(s){ kutular(s); var d = bul(fig, s.dataset.nid); if(d){ var k = oku(d); konum(d, k.x, k.y, 'ilk'); } });
    esle();
    var bekle = 0;
    if(liste && window.MutationObserver) new MutationObserver(function(){ if(bekle) return; bekle = requestAnimationFrame(function(){ bekle = 0; esle(); }); }).observe(liste, { childList: true, subtree: true });
  });
})();
