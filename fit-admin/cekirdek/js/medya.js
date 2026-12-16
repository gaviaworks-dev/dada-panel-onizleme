/* DadaFit panelleri · ortak medya ve dil bileşenleri (yönetim, antrenör, spor merkezi)
   [data-ft-gorsel]  tek görsel: sürükle-bırak · Bilgisayardan Yükle · Havuzdan Seç · Değiştir · Kaldır · altyazı ve kaynak
   [data-ft-kareler] galeri: Havuzdan Ekle · Yükle · sıra · kapak · kaldır · sayaç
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
  var HAVUZ = [['salon-giris.jpg', 'Salon · giriş', '1920×1080'], ['agirlik-alani.jpg', 'Ağırlık alanı', '1920×1080'], ['grup-dersi.jpg', 'Grup dersi', '1920×1280'], ['kosu-parkuru.jpg', 'Koşu parkuru', '2400×1350'],
               ['antrenor-portre.jpg', 'Antrenör portresi', '1600×2000'], ['esneme-hareketi.jpg', 'Esneme hareketi', '1920×1080'], ['dambil-press.jpg', 'Dambıl press', '1920×1080'], ['etkinlik-start.jpg', 'Etkinlik · start', '2400×1350']];

  function dosyaDenetle(f){
    if (!GORSEL.test(f.type)) { bildir(f.name + ' yüklenmedi: yalnızca JPG, PNG ya da WEBP'); return false; }
    if (f.size > SINIR * 1048576) { bildir(f.name + ' yüklenmedi: en fazla ' + SINIR + ' MB'); return false; }
    return true;
  }
  /* görsel kaydı: {ad, bilgi, url} · url yoksa örnek/havuz karosu (ikonlu) gösterilir */
  function resimKur(el, g){ el.classList.toggle('is-ornek', !g.url); el.style.backgroundImage = g.url ? 'url("' + g.url + '")' : ''; el.innerHTML = g.url ? '' : ik('fa-image'); }
  function dosyadan(f){ return { ad: f.name, bilgi: boyut(f.size), url: URL.createObjectURL(f) }; }

  /* ---------- havuz penceresi ---------- */
  function havuzAc(coklu, sec){
    var ov = document.createElement('div'); ov.className = 'ft-pencere-ov fm-havuz-ov';
    /* Revize 2 · ortak pencere kalıbı: kb-kap-bas (başlık solda, × sağ üstte) / kb-kap-govde (arama + ızgara) / kb-kap-alt-cubuk */
    ov.innerHTML = '<div class="ft-pencere" role="dialog" aria-modal="true" aria-labelledby="fmHavuzBas"><div class="kb-kap-bas"><div><h2 id="fmHavuzBas">Medya Havuzu</h2><div class="kb-kap-alt">Görsel adı ya da etiketiyle arayın</div></div><button type="button" class="kb-kapat" data-fm-kapat aria-label="Kapat">' + ik('fa-xmark') + '</button></div><div class="kb-kap-govde">'
      + '<div class="fm-havuz-ara"><input class="finput" type="search" placeholder="Görsel adı ya da etiket ara" aria-label="Havuzda ara"></div><div class="fm-havuz">'
      + HAVUZ.map(function(h, i){ return '<button type="button" class="fm-havuz-oge" data-i="' + i + '" aria-pressed="false"><span class="fm-resim is-ornek">' + ik('fa-image') + '</span><b>' + esc(h[1]) + '</b><span>' + esc(h[0]) + ' · ' + h[2] + '</span></button>'; }).join('')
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
      if (e.target.closest('[data-fm-tamam]')) { var L = secili().map(function(x){ var h = HAVUZ[+x.getAttribute('data-i')]; return { ad: h[0], bilgi: 'Havuzdan · ' + h[2], url: '' }; }); kapat(); sec(L); }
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
  her('[data-ft-gorsel]', function(K){
    var ad = K.getAttribute('data-ad') || 'Görsel', havuz = K.hasAttribute('data-havuz'), olcu = K.getAttribute('data-olcu'), kim = 'fmG' + (++SAY);
    var hv = havuz ? '<button type="button" class="btn btn-ghost btn-sm" data-fm-havuz>' + ik('fa-photo-film') + 'Havuzdan Seç</button>' : '';
    K.innerHTML = '<div class="kb-yukle fm-bos">' + ik('fa-cloud-arrow-up') + '<b>' + esc(ad) + ' görselini sürükleyin ya da seçin</b><span>JPG, PNG ya da WEBP · en fazla ' + SINIR + ' MB' + (olcu ? ' · önerilen en az ' + esc(olcu) : '') + '</span><div class="kg-acts"><button type="button" class="btn btn-acc btn-sm" data-fm-yukle>' + ik('fa-upload') + 'Bilgisayardan Yükle</button>' + hv + '</div></div>'
      + '<div class="fm-dolu" hidden><span class="fm-resim"></span><div class="fm-bilgi"><b></b><span></span></div><div class="kg-acts"><button type="button" class="btn btn-ghost btn-sm" data-fm-yukle>' + ik('fa-arrows-rotate') + 'Değiştir</button>' + hv + '<button type="button" class="btn btn-ghost btn-sm danger" data-fm-kaldir>' + ik('fa-trash') + 'Kaldır</button></div></div>'
      + '<input type="file" accept="image/jpeg,image/png,image/webp" hidden aria-label="' + esc(ad) + ' yükle">'
      + (K.hasAttribute('data-altyazi') ? '<div class="form-grid kb-iki-sutun fm-alt"><div class="frow"><label for="' + kim + 'a">Görsel altyazısı</label><input class="finput" id="' + kim + 'a" type="text" data-fm-altyazi placeholder="Görselin altında görünür"></div><div class="frow"><label for="' + kim + 'k">Kaynak</label><input class="finput" id="' + kim + 'k" type="text" data-fm-kaynak placeholder="ör. DadaFit, fotoğrafçının adı"></div></div>' : '');
    var bos = K.querySelector('.fm-bos'), dolu = K.querySelector('.fm-dolu'), inp = K.querySelector('input[type=file]');
    function koy(g){ bos.hidden = !!g; dolu.hidden = !g; K.classList.toggle('is-dolu', !!g); if (g) { resimKur(dolu.querySelector('.fm-resim'), g); dolu.querySelector('b').textContent = g.ad; dolu.querySelector('.fm-bilgi span').textContent = g.bilgi; } K.dispatchEvent(new Event('input', { bubbles: true })); }
    function al(fs){ var f = fs[0]; if (f && dosyaDenetle(f)) { koy(dosyadan(f)); bildir(ad + ' görseli yüklendi'); } }
    K.addEventListener('click', function(e){
      if (e.target.closest('[data-fm-yukle]')) inp.click();
      else if (e.target.closest('[data-fm-havuz]')) havuzAc(false, function(L){ koy(L[0]); bildir(ad + ' görseli havuzdan seçildi'); });
      else if (e.target.closest('[data-fm-kaldir]')) { koy(null); bildir(ad + ' görseli kaldırıldı'); }
    });
    inp.addEventListener('change', function(){ al(inp.files); inp.value = ''; });
    surukle(bos, al);
    var o = K.getAttribute('data-ornek'); if (o && !YENI) { bos.hidden = true; dolu.hidden = false; K.classList.add('is-dolu'); resimKur(dolu.querySelector('.fm-resim'), { url: '' }); dolu.querySelector('b').textContent = o; dolu.querySelector('.fm-bilgi span').textContent = 'Havuzdan · ' + (olcu || '1920×1080'); }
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
      K.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function ekle(g){
      var s = document.createElement('div'); s.className = 'fm-kare';
      s.innerHTML = '<span class="fm-no"></span><span class="fm-resim"></span><div class="fm-kare-alan"><b>' + esc(g.ad) + '</b><input class="finput" type="text" placeholder="Altyazı" aria-label="Altyazı: ' + esc(g.ad) + '"></div>'
        + '<div class="fm-kare-is">' + (kapakli ? '<button type="button" class="fm-kapak" data-fm-kapak aria-pressed="false">' + ik('fa-star') + '<span>Kapak yap</span></button>' : '')
        + '<button type="button" class="ia-btn" data-fm-yukari aria-label="Yukarı taşı" title="Yukarı taşı">' + ik('fa-arrow-up') + '</button><button type="button" class="ia-btn" data-fm-asagi aria-label="Aşağı taşı" title="Aşağı taşı">' + ik('fa-arrow-down') + '</button><button type="button" class="ia-btn danger" data-fm-sil aria-label="Kaldır" title="Kaldır">' + ik('fa-xmark') + '</button></div>';
      resimKur(s.querySelector('.fm-resim'), g); liste.appendChild(s);
    }
    function al(fs){ var n = 0; Array.prototype.forEach.call(fs, function(f){ if (dosyaDenetle(f)) { ekle(dosyadan(f)); n++; } }); if (n) { guncelle(); bildir(n + ' görsel eklendi'); } }
    K.addEventListener('click', function(e){
      var s = e.target.closest('.fm-kare');
      if (e.target.closest('[data-fm-yukle]')) inp.click();
      else if (e.target.closest('[data-fm-havuz]')) havuzAc(true, function(L){ L.forEach(ekle); guncelle(); bildir(L.length + ' görsel havuzdan eklendi'); });
      else if (!s) return;
      else if (e.target.closest('[data-fm-sil]')) { s.remove(); guncelle(); bildir('Görsel kaldırıldı'); }
      else if (e.target.closest('[data-fm-yukari]')) { liste.insertBefore(s, s.previousElementSibling); guncelle(); }
      else if (e.target.closest('[data-fm-asagi]')) { liste.insertBefore(s.nextElementSibling, s); guncelle(); }
      else if (e.target.closest('[data-fm-kapak]')) { her('.fm-kare', function(x){ x.classList.toggle('is-kapak', x === s); }, liste); guncelle(); bildir('Kapak görseli değişti'); }
    });
    inp.addEventListener('change', function(){ al(inp.files); inp.value = ''; });
    surukle(K, al);
    var o = K.getAttribute('data-ornek'); if (o && !YENI) o.split('|').forEach(function(x){ ekle({ ad: x, bilgi: '', url: '' }); });
    guncelle();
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
