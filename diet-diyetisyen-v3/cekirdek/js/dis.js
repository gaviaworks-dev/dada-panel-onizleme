/* Dada Diet Diyetisyen ve İşletme panelleri: sohbet, müsaitlik ızgarası, çalışma saatleri, görsel ızgarası, talep kabul/ret.
   Sunucu yok: değişiklikler sayfada kalır; gerçek sistemde her eylemin karşılığı bir API çağrısıdır (BENIOKU.md → "Yazılıma bağlama"). */
(function(){
  'use strict';
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function saat(){ var d = new Date(); return ('0' + d.getHours()).slice(-2) + '.' + ('0' + d.getMinutes()).slice(-2); }
  function her(sec, fn, kok){ Array.prototype.forEach.call((kok || document).querySelectorAll(sec), fn); }

  /* ---- sohbet ---- */
  her('.dp-sohbet', function(S){
    var kisiler = S.querySelectorAll('.dp-kisi'), ad = S.querySelector('[data-dp-ad]'), alt = S.querySelector('[data-dp-alt]'), girdi = S.querySelector('.dp-yaz textarea');
    function sec(k){
      her('.dp-kisi', function(x){ x.classList.toggle('is-sec', x === k); x.setAttribute('aria-pressed', x === k ? 'true' : 'false'); }, S);
      her('.dp-akis', function(a){ a.hidden = a.getAttribute('data-dp-akis') !== k.getAttribute('data-dp-kisi'); }, S);
      if (ad) ad.textContent = k.getAttribute('data-ad'); if (alt) alt.textContent = k.getAttribute('data-alt') || '';
      var say = k.querySelector('.dk-say'); if (say) say.hidden = true;
      var a = S.querySelector('.dp-akis:not([hidden])'); if (a) a.scrollTop = a.scrollHeight;
    }
    her('.dp-kisi', function(k){ k.addEventListener('click', function(){ sec(k); }); }, S);
    function gonder(){
      var m = (girdi.value || '').trim(); if (!m) { bildir('Önce mesajını yaz'); girdi.focus(); return; }
      var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return;
      var b = document.createElement('div'); b.className = 'dp-msj ben'; b.appendChild(document.createTextNode(m));
      var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); a.appendChild(b); a.scrollTop = a.scrollHeight; tik(b, false); setTimeout(function(){ tik(b, true); }, 1200);
      var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Sen: ' + m;
      girdi.value = '';
    }
    var dugme = S.querySelector('[data-dp-gonder]'); if (dugme) dugme.addEventListener('click', gonder);
    /* okundu işareti: gönderilen mesaj tek tik, kısa süre sonra çift tik */
    function tik(b, okundu){ var t = b.querySelector('time'); if (!t) return; var i = t.querySelector('.dp-tik') || t.appendChild(document.createElement('i')); i.className = 'dp-tik fa-solid ' + (okundu ? 'fa-check-double okundu' : 'fa-check'); i.setAttribute('aria-label', okundu ? 'Okundu' : 'Gönderildi'); }
    her('.dp-msj.ben', function(b){ tik(b, true); }, S);
    function balon(sinif){ var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return null; var b = document.createElement('div'); b.className = 'dp-msj ben ' + sinif; a.appendChild(b); return b; }
    function bitir(b, ozet){ var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); tik(b, false); setTimeout(function(){ tik(b, true); }, 1200); var a = b.parentNode; a.scrollTop = a.scrollHeight; var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Sen: ' + ozet; }
    function el(etiket, sinif, metin){ var e = document.createElement(etiket); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; }
    function boyut(n){ return n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
    /* dosya, fotoğraf, video eki */
    var ekBtn = S.querySelector('[data-dp-ek]'), ekMenu = ekBtn && ekBtn.parentNode.querySelector('.dp-ek-menu');
    function menu(ac){ if (!ekMenu) return; ekMenu.hidden = !ac; ekBtn.setAttribute('aria-expanded', ac ? 'true' : 'false'); }
    if (ekBtn && ekMenu) {
      ekBtn.addEventListener('click', function(e){ e.stopPropagation(); menu(ekMenu.hidden); });
      document.addEventListener('click', function(e){ if (!e.target.closest('.dp-ek-kap')) menu(false); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') menu(false); });
      her('[data-dp-ek-tur]', function(b){ b.addEventListener('click', function(){ menu(false); var g = S.querySelector('[data-dp-dosya="' + b.getAttribute('data-dp-ek-tur') + '"]'); if (g) g.click(); }); }, S);   /* kamera: telefonda kamera açılır, masaüstünde dosya seçici */
    }
    her('[data-dp-dosya]', function(dosya){
      dosya.addEventListener('change', function(){
        Array.prototype.forEach.call(dosya.files, function(f){
          if (f.size > 25 * 1048576) { bildir(f.name + ' gönderilemedi: en çok 25 MB'); return; }
          var b = balon('dp-ek'); if (!b) return; var resim = /^image\//.test(f.type), uz = (f.name.split('.').pop() || '').toLowerCase();
          var ik = el('span', 'dp-ek-ikon'), i = el('i', 'fa-solid ' + (resim ? 'fa-image' : /^video\//.test(f.type) ? 'fa-film' : uz === 'pdf' ? 'fa-file-pdf' : /^xlsx?$|^csv$/.test(uz) ? 'fa-file-excel' : /^docx?$/.test(uz) ? 'fa-file-word' : 'fa-file')); i.setAttribute('aria-hidden', 'true'); ik.appendChild(i);
          var y = el('span', 'dp-ek-yazi'); y.appendChild(el('b', '', f.name)); y.appendChild(el('span', '', (resim ? 'Fotoğraf' : uz.toUpperCase() || 'Dosya') + ' · ' + boyut(f.size)));
          b.appendChild(ik); b.appendChild(y); b.appendChild(el('span'));
          if (resim && window.URL) { var im = el('img'); im.alt = f.name; im.src = URL.createObjectURL(f); b.appendChild(im); }
          bitir(b, (resim ? 'Fotoğraf: ' : 'Belge: ') + f.name);
        });
        dosya.value = '';
      });
    }, S);
    /* sesli mesaj: kaydet → iptal ya da gönder (gerçek kayıt için mikrofon izni ve sunucu gerekir; burada süre sayılır) */
    var yz = S.querySelector('.dp-yaz'), kayit = S.querySelector('.dp-kayit'), sure = S.querySelector('[data-dp-sure]'), sn = 0, zaman = null;
    function sureYaz(n){ return Math.floor(n / 60) + '.' + ('0' + (n % 60)).slice(-2); }
    function kayitBitir(){ clearInterval(zaman); zaman = null; yz.classList.remove('is-kayit'); kayit.hidden = true; }
    if (yz && kayit) {
      S.querySelector('[data-dp-ses]').addEventListener('click', function(){ sn = 0; sure.textContent = '0.00'; yz.classList.add('is-kayit'); kayit.hidden = false; zaman = setInterval(function(){ sn++; sure.textContent = sureYaz(sn); if (sn >= 120) S.querySelector('[data-dp-ses-gonder]').click(); }, 1000); });
      S.querySelector('[data-dp-ses-iptal]').addEventListener('click', function(){ kayitBitir(); bildir('Sesli mesaj silindi'); });
      S.querySelector('[data-dp-ses-gonder]').addEventListener('click', function(){
        if (sn < 1) { bildir('Kayıt çok kısa; en az bir saniye konuşun'); return; }
        var s = sn; kayitBitir(); var b = balon('dp-ses'); if (!b) return;
        var o = el('button', 'dp-ses-oynat'); o.type = 'button'; o.setAttribute('aria-label', 'Sesli mesajı oynat'); var i = el('i', 'fa-solid fa-play'); i.setAttribute('aria-hidden', 'true'); o.appendChild(i);
        var d = el('span', 'dp-dalga'); d.setAttribute('aria-hidden', 'true'); d.innerHTML = yz.getAttribute('data-dalga') || '';
        b.appendChild(o); b.appendChild(d); b.appendChild(el('b', '', sureYaz(s))); bitir(b, 'Sesli mesaj (' + sureYaz(s) + ')');
      });
    }
    S.addEventListener('click', function(e){
      var o = e.target.closest('.dp-ses-oynat'); if (!o) return; var b = o.closest('.dp-ses'), cal = !b.classList.contains('is-caliyor');
      her('.dp-ses.is-caliyor', function(x){ x.classList.remove('is-caliyor'); x.querySelector('.dp-ses-oynat i').className = 'fa-solid fa-play'; }, S);
      if (cal) { b.classList.add('is-caliyor'); o.querySelector('i').className = 'fa-solid fa-pause'; o.setAttribute('aria-label', 'Duraklat'); } else o.setAttribute('aria-label', 'Sesli mesajı oynat');
    });
    if (girdi) girdi.addEventListener('keydown', function(e){ if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); gonder(); } });
    her('.dp-hazir button', function(h){ h.addEventListener('click', function(){ girdi.value = h.getAttribute('data-metin') || h.textContent; girdi.focus(); }); }, S);
    var ara = S.querySelector('.dp-kisi-ara input');

    /* kutular: Tümü · Okunmamış · Arşiv */
    var kutu = 'hepsi', bos = S.querySelector('.dp-bos-kutu');
    function suz(){
      var q = ara ? ara.value.toLocaleLowerCase('tr') : '', n = 0;
      her('.dp-kisi', function(k){
        var ars = k.classList.contains('is-arsiv'), okunmamis = !!(k.querySelector('.dk-say') && !k.querySelector('.dk-say').hidden);
        var gor = (kutu === 'arsiv' ? ars : !ars) && (kutu !== 'okunmamis' || okunmamis) && (!q || k.getAttribute('data-ad').toLocaleLowerCase('tr').indexOf(q) >= 0);
        k.hidden = !gor; if (gor) n++;
      }, S);
      if (bos) bos.hidden = n > 0; var as = S.querySelector('[data-dp-arsiv-say]'); if (as) as.textContent = S.querySelectorAll('.dp-kisi.is-arsiv').length;
    }
    function bosalt(){ her('.dp-akis', function(x){ x.hidden = true; }, S); if (ad) ad.textContent = 'Sohbet seçilmedi'; if (alt) alt.textContent = ''; }
    her('[data-dp-kutu]', function(b){ b.addEventListener('click', function(){ kutu = b.getAttribute('data-dp-kutu'); her('[data-dp-kutu]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); }, S); suz(); var g = S.querySelector('.dp-kisi:not([hidden])'); if (g) sec(g); else bosalt(); }); }, S);
    if (ara) ara.addEventListener('input', suz);
    /* sohbet menüsü: arşivle, okunmadı, sessize al, dışa aktar, şikâyet, sil */
    var sm = S.querySelector('[data-dp-sohbet-menu]'), smenu = sm && sm.parentNode.querySelector('.dp-ek-menu');
    function smAc(ac){ if (!smenu) return; smenu.hidden = !ac; sm.setAttribute('aria-expanded', ac ? 'true' : 'false'); var sb = smenu.querySelector('[data-dp-sohbet="sil"]'); if (sb) { sb.classList.remove('is-onay'); sb.querySelector('span').textContent = 'Sohbeti sil'; }
      if (ac) { var k = S.querySelector('.dp-kisi.is-sec'); var a1 = smenu.querySelector('[data-dp-sohbet="arsiv"] span'), a2 = smenu.querySelector('[data-dp-sohbet="sessiz"] span'); if (k && a1) a1.textContent = k.classList.contains('is-arsiv') ? 'Arşivden çıkar' : 'Arşivle'; if (k && a2) a2.textContent = k.classList.contains('is-sessiz') ? 'Sesi aç' : 'Sessize al'; } }
    if (sm) {
      sm.addEventListener('click', function(e){ e.stopPropagation(); smAc(smenu.hidden); });
      document.addEventListener('click', function(e){ if (!e.target.closest('.dp-ek-kap')) smAc(false); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') smAc(false); });
      her('[data-dp-sohbet]', function(b){ b.addEventListener('click', function(){
        var k = S.querySelector('.dp-kisi.is-sec'), is = b.getAttribute('data-dp-sohbet'); if (!k) return; var kad = k.getAttribute('data-ad');
        if (is === 'sil' && !b.classList.contains('is-onay')) { b.classList.add('is-onay'); b.querySelector('span').textContent = 'Silmek için yeniden dokunun'; return; }
        if (is === 'arsiv') { var a = k.classList.toggle('is-arsiv'); bildir(kad + (a ? ' ile sohbet arşive taşındı' : ' ile sohbet arşivden çıkarıldı')); }
        else if (is === 'okunmadi') { var sy = k.querySelector('.dk-say'); if (sy) { sy.hidden = false; sy.textContent = '1'; } bildir('Sohbet okunmadı olarak işaretlendi'); }
        else if (is === 'sessiz') { var z = k.classList.toggle('is-sessiz'); bildir(kad + (z ? ' için bildirimler kapatıldı' : ' için bildirimler açıldı')); }
        else if (is === 'disa') bildir(kad + ' ile yazışma dışa aktarım kuyruğuna alındı');
        else if (is === 'bildir') bildir('Şikâyet Dada Diet ekibine iletildi; sonuç bildirimle gelir');
        else if (is === 'sil') { var ak = S.querySelector('.dp-akis[data-dp-akis="' + k.getAttribute('data-dp-kisi') + '"]'); if (ak) ak.remove(); k.remove(); bildir(kad + ' ile sohbet silindi'); }
        smAc(false); suz();
        if (is === 'arsiv' || is === 'sil') { var g = S.querySelector('.dp-kisi:not([hidden])'); if (g) sec(g); else bosalt(); }
      }); }, S);
    }
    /* mesaj işlemleri: kendi mesajına dokununca Kopyala · Mesajı sil */
    S.addEventListener('click', function(e){
      var isl = e.target.closest('.dp-msj-islem button');
      if (isl) { var m0 = isl.closest('.dp-msj'); if (isl.getAttribute('data-is') === 'sil') { m0.remove(); bildir('Mesaj silindi'); } else { try { navigator.clipboard.writeText(m0.firstChild.textContent || ''); } catch (x) {} m0.classList.remove('is-secili'); bildir('Mesaj kopyalandı'); } return; }
      var m = e.target.closest('.dp-msj.ben'); if (!m || e.target.closest('button, a')) return;
      her('.dp-msj.is-secili', function(x){ if (x !== m) x.classList.remove('is-secili'); }, S);
      if (!m.querySelector('.dp-msj-islem')) { var dv = document.createElement('div'); dv.className = 'dp-msj-islem'; dv.innerHTML = '<button type="button" data-is="kopyala">Kopyala</button><button type="button" class="danger" data-is="sil">Mesajı sil</button>'; m.appendChild(dv); }
      m.classList.toggle('is-secili');
    });
    suz();
    var ilk = S.querySelector('.dp-kisi.is-sec') || kisiler[0]; if (ilk) sec(ilk);
  });

  /* ---- haftalık müsaitlik: her açık saatin görüşme şekli vardır (online · yuz · ikisi) ---- */
  var TUR_AD = {online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de'};
  her('.dp-hafta', function(H){
    var kart = H.closest('.pnl-card') || document, secili = 'online';
    function yaz(sec, n){ var e = document.querySelector(sec); if (e) e.textContent = n; }
    function guncelle(){
      var a = H.querySelectorAll('.dp-dilim.is-acik'), on = 0, yz = 0;
      Array.prototype.forEach.call(a, function(d){ var t = d.getAttribute('data-tur'); if (t !== 'yuz') on++; if (t !== 'online') yz++; });
      yaz('[data-dp-acik-say]', a.length); yaz('[data-dp-say-online]', on); yaz('[data-dp-say-yuz]', yz);
    }
    function degisti(){ H.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }   /* ızgara değişince kaydet çubuğu uyarır */
    function ayarla(d, tur){
      d.classList.toggle('is-acik', !!tur); d.setAttribute('aria-pressed', tur ? 'true' : 'false');
      if (tur) d.setAttribute('data-tur', tur); else d.removeAttribute('data-tur');
      d.textContent = tur ? TUR_AD[tur] : 'Kapalı';
    }
    her('[data-dp-tur]', function(b){ b.addEventListener('click', function(){
      secili = b.getAttribute('data-dp-tur');
      her('[data-dp-tur]', function(x){ x.classList.toggle('is-sec', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }, kart);
    }); }, kart);
    her('.dp-dilim', function(d){
      if (d.classList.contains('is-dolu') || H.hasAttribute('data-salt')) return;
      d.addEventListener('click', function(){ ayarla(d, d.getAttribute('data-tur') === secili ? null : secili); guncelle(); degisti(); });   /* aynı şekil: kapat · farklı şekil ya da kapalı: seçili şekille aç */
    }, H);
    her('[data-dp-gun-tumu]', function(b){ b.addEventListener('click', function(){
      var g = b.getAttribute('data-dp-gun-tumu'), dl = H.querySelectorAll('.dp-dilim[data-gun="' + g + '"]:not(.is-dolu)'), hepsi = Array.prototype.every.call(dl, function(x){ return x.getAttribute('data-tur') === secili; });
      Array.prototype.forEach.call(dl, function(x){ ayarla(x, hepsi ? null : secili); }); guncelle(); degisti();
    }); });
    guncelle();
  });

  /* ---- şube seçici: seçim saklanır, şubeye göre değişen alanlar doldurulur ---- */
  her('[data-dp-sube]', function(B){
    var alanlar = {}; try { alanlar = JSON.parse(B.getAttribute('data-alanlar') || '{}'); } catch (e) {}
    function uygula(k, sessiz){
      var d = B.querySelector('[data-sube="' + k + '"]'); if (!d) return;
      her('[data-sube]', function(c){ c.classList.toggle('is-on', c === d); c.setAttribute('aria-selected', c === d ? 'true' : 'false'); }, B);
      Object.keys(alanlar).forEach(function(id){ var e = document.querySelector('[data-alan-id="' + id + '"]'), v = alanlar[id][k]; if (e && v != null && 'value' in e) e.value = v; });
      her('[data-dp-sube-ad]', function(x){ x.textContent = d.getAttribute('data-ad'); });
      try { localStorage.setItem('dp_sube', k); } catch (e) {}
      if (!sessiz) bildir(d.getAttribute('data-ad') + ' şubesi düzenleniyor');
    }
    her('[data-sube]', function(c){ c.addEventListener('click', function(){ uygula(c.getAttribute('data-sube')); }); }, B);
    var kayitli = null; try { kayitli = localStorage.getItem('dp_sube'); } catch (e) {}
    if (kayitli) uygula(kayitli, true);
  });
  /* ---- havuz: olanaklarda havuz yoksa havuz saatleri gösterilmez ---- */
  her('[data-dp-havuz-kutu]', function(k){ k.addEventListener('change', function(){ try { localStorage.setItem('dp_havuz', k.checked ? '1' : '0'); } catch (e) {} bildir(k.checked ? 'Havuz eklendi; Çalışma Saatleri ekranında havuz saatleri açıldı' : 'Havuz kaldırıldı; havuz saatleri artık gösterilmeyecek'); }); try { if (localStorage.getItem('dp_havuz') === '0') k.checked = false; } catch (e) {} });
  her('[data-dp-havuz]', function(b){ try { if (localStorage.getItem('dp_havuz') === '0') b.hidden = true; } catch (e) {} });

  /* ---- çalışma saatleri: gün başına aç/kapat, saat denetimi, hızlı işlemler, özet satırı ---- */
  function saatSatir(R){
    var k = R.querySelector('.toggle input'), y = R.querySelector('.dp-acik-yazi'), g = R.querySelectorAll('.ds-aralik .finput'), h = R.querySelector('.ds-hata');
    R.classList.toggle('is-kapali', !k.checked); if (y) y.textContent = k.checked ? 'Açık' : 'Kapalı';
    var kotu = k.checked && g.length === 2 && g[0].value && g[1].value && g[1].value <= g[0].value;
    R.classList.toggle('is-hata', !!kotu); if (h) h.hidden = !kotu;
  }
  function saatOzet(B){
    var R = B.querySelectorAll('.dp-saat'), o = B.querySelector('[data-dp-saat-ozet]'); if (!o || R.length < 7) return;
    function yaz(r){ var g = r.querySelectorAll('.ds-aralik .finput'); return r.querySelector('.toggle input').checked ? g[0].value.replace(':', '.') + '–' + g[1].value.replace(':', '.') : 'kapalı'; }
    var hi = [0, 1, 2, 3, 4].map(function(n){ return yaz(R[n]); }), ayni = hi.every(function(x){ return x === hi[0]; });
    o.textContent = 'Hafta içi ' + (ayni ? hi[0] : 'güne göre değişir') + ' · Cmt ' + yaz(R[5]) + ' · Paz ' + yaz(R[6]);
  }
  her('.dp-saat-blok', function(B){
    her('.dp-saat', function(R){
      saatSatir(R);
      R.addEventListener('change', function(){ saatSatir(R); saatOzet(B); });
    }, B);
    function ayarla(R, acik, ac, kapa){ var t = R.querySelector('.toggle input'), g = R.querySelectorAll('.ds-aralik .finput'); t.checked = acik; if (ac != null) { g[0].value = ac; g[1].value = kapa; } saatSatir(R); }
    her('[data-dp-kopyala]', function(b){ b.addEventListener('click', function(){
      var ilk = B.querySelector('.dp-saat'), v = ilk.querySelectorAll('.ds-aralik .finput'), acik = ilk.querySelector('.toggle input').checked;
      her('.dp-saat[data-hafta-ici]', function(R){ ayarla(R, acik, v[0].value, v[1].value); }, B); saatOzet(B);
      bildir('Pazartesi saatleri hafta içi günlerine uygulandı');
    }); }, B);
    her('[data-dp-saat-hizli]', function(b){ b.addEventListener('click', function(){
      var tur = b.getAttribute('data-dp-saat-hizli');
      if (tur === 'hepsi') { her('.dp-saat', function(R){ ayarla(R, true); }, B); bildir('Bütün günler açık olarak işaretlendi'); }
      else { her('.dp-saat[data-hafta-sonu]', function(R){ ayarla(R, false); }, B); bildir('Cumartesi ve pazar kapalı olarak işaretlendi'); }
      saatOzet(B);
    }); }, B);
    saatOzet(B);
  });

  /* ---- tek açık akordeon: biri açılınca diğerleri kapanır ---- */
  her('[data-dp-tek-acik]', function(A){ her('details', function(d){ d.addEventListener('toggle', function(){ if (d.open) her('details', function(x){ if (x !== d) x.open = false; }, A); }); }, A); });
  /* ---- bağlı bölüm: bir seçenek işaretliyken görünen alan ([data-dp-bagli="seçenek adı"]) ---- */
  her('[data-dp-bagli]', function(B){
    var ad = B.getAttribute('data-dp-bagli'), kutu = null;
    her('label.kb-secenek', function(l){ if (!kutu && l.textContent.trim().indexOf(ad) === 0) kutu = l.querySelector('input[type="checkbox"]'); });
    if (!kutu) return; function uygula(){ B.hidden = !kutu.checked; } kutu.addEventListener('change', uygula); uygula();
  });

  /* ---- görseller ---- */
  her('.dp-gorseller', function(G){
    G.addEventListener('click', function(e){
      var kp = e.target.closest('[data-dp-kapak]'), sl = e.target.closest('[data-dp-kaldir]'), f = e.target.closest('.dp-gorsel'); if (!f) return;
      if (kp) { her('.dp-gorsel', function(x){ x.classList.remove('is-kapak'); }, G); f.classList.add('is-kapak'); bildir('Kapak görseli değişti; kaydedince sitede güncellenir'); }
      if (sl) { if (f.classList.contains('is-kapak')) { bildir('Kapak görseli kaldırılamaz; önce başka bir görseli kapak yap'); return; } f.remove(); sayac(); bildir('Görsel kaldırıldı'); }
    });
    function sayac(){ var s = document.querySelector('[data-dp-gorsel-say]'); if (s) s.textContent = G.querySelectorAll('.dp-gorsel').length; }
    var ekle = document.querySelector('[data-dp-gorsel-ekle]');
    if (ekle) ekle.addEventListener('click', function(){
      var en = parseInt(G.getAttribute('data-en-cok') || '20', 10); if (G.querySelectorAll('.dp-gorsel').length >= en) { bildir('En çok ' + en + ' görsel yüklenebilir'); return; }
      var ornek = G.querySelector('.dp-gorsel'); if (!ornek) return; var y = ornek.cloneNode(true); y.classList.remove('is-kapak');
      var b = y.querySelector('figcaption b'); if (b) b.textContent = 'Yeni görsel'; var o = y.querySelector('[data-dp-onay]'); if (o) { o.textContent = 'Onay bekliyor'; o.className = 'pstat wait'; }
      G.appendChild(y); sayac(); bildir('Görsel eklendi; Dada Diet ekibi onaylayınca sitede görünür');
    });
    sayac();
  });

  /* ---- şifre kuralı (canlı: AppServiceProvider.php:102-114, config/kimlik.php:29-34): en az 8 karakter, büyük ve küçük harf, rakam, simge ---- */
  var SIFRE_METIN = 'En az 8 karakter; büyük harf, küçük harf, rakam ve simge.';
  function sifreUygun(v){ return v.length >= 8 && /[a-zçğıöşü]/.test(v) && /[A-ZÇĞİÖŞÜ]/.test(v) && /\d/.test(v) && /[^\sA-Za-zÇĞİÖŞÜçğıöşü\d]/.test(v); }
  function alanHata(i, h){ var f = i.closest('.frow'), m = f.querySelector('.ferr'); if (!m) { m = document.createElement('div'); m.className = 'ferr'; f.appendChild(m); } f.classList.toggle('has-error', !!h); m.textContent = h || ''; i.setAttribute('aria-invalid', h ? 'true' : 'false'); }
  document.addEventListener('click', function(e){ /* yeni şifre ekranı */
    var b = e.target.closest && e.target.closest('[data-dogrula="#ysForm"]'), x = document.getElementById('ysBir'), y = document.getElementById('ysIki'); if (!b || !x || !y) return;
    var h1 = sifreUygun(x.value) ? '' : SIFRE_METIN, h2 = y.value && y.value === x.value ? '' : 'Şifreler aynı değil.'; alanHata(x, h1); alanHata(y, h2); if (!h1 && !h2) return;
    e.preventDefault(); e.stopImmediatePropagation(); (h1 ? x : y).focus();
  }, true);
  document.addEventListener('click', function(e){ /* şifre değiştirme: üç alandan biri doluysa üçü de denetlenir */
    var k = e.target.closest && e.target.closest('[data-kaydet]'), S = document.querySelector('[data-form] [data-dp-sifre]'); if (!k || !S) return;
    var i = S.querySelectorAll('input'), ilk = null; if (!i[0].value && !i[1].value && !i[2].value) { her('.frow', function(f){ f.classList.remove('has-error'); }, S); return; }
    [!i[0].value && 'Mevcut şifreni yaz.', !sifreUygun(i[1].value) && SIFRE_METIN, i[2].value !== i[1].value && 'Şifreler aynı değil.'].forEach(function(h, n){ alanHata(i[n], h); if (h && !ilk) ilk = i[n]; });
    if (!ilk) return; e.preventDefault(); e.stopImmediatePropagation(); ilk.focus();
  }, true);

  /* ---- destek talebi: yanıt yaz, kapat. Canlı (DestekServisi.php:174-218): mesaj 10–5000 karakter; kapalı talebe yanıt yazılınca talep yeniden açılır ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-destek]'); if (!b) return;
    var Y = document.getElementById('dsYazisma'), a = document.getElementById('dsYanit'), kisi = Y.getAttribute('data-kisi'), P = document.querySelector('[data-dp-destek-durum] .pstat'), son = document.querySelector('[data-dp-destek-son]'), kapali = Y.hasAttribute('data-kapali');
    function iki(s){ return ('0' + s).slice(-2); }
    function ekle(ad, metin){ var n = window.kbSimdi ? window.kbSimdi() : null, d = document.createElement('article'), h = document.createElement('header'), p = document.createElement('p'), z = document.createElement('time'), t = n ? iki(n.g) + '.' + iki(n.a + 1) + '.' + n.y + ' ' + iki(n.h) + '.' + iki(n.m) : 'Şimdi'; d.className = 'kb-mesaj';
      if (ad) { var c = document.createElement('b'); c.textContent = ad; h.appendChild(c); } p.textContent = metin; z.textContent = t; h.appendChild(z); d.appendChild(h); d.appendChild(p); Y.appendChild(d); if (son) son.textContent = t; }
    function hal(sinif, yazi, k){ P.className = 'pstat ' + sinif; P.textContent = yazi; Y.toggleAttribute('data-kapali', k); her('[data-dp-destek="kapat"]', function(x){ x.hidden = k; }); her('[data-dp-destek="yanit"] span', function(x){ x.textContent = k ? 'Yanıtla ve Yeniden Aç' : 'Yanıtı Gönder'; }); }
    if (b.getAttribute('data-dp-destek') === 'yanit') {
      var v = a.value.trim(), h = !v ? 'Yanıtını yaz.' : v.length < 10 ? 'En az 10 karakter yaz.' : ''; alanHata(a, h); if (h) { a.focus(); return; }
      ekle(kisi, v); a.value = ''; a.dispatchEvent(new Event('input', { bubbles: true })); hal('wait', kapali ? 'Yeniden açıldı' : 'Yanıt bekliyor', false); bildir(kapali ? 'Yanıtın gönderildi; talep yeniden açıldı' : 'Yanıtın gönderildi'); return;
    }
    window.kbOnay({ baslik: 'Talep kapatılsın mı?', metin: 'Sorun sürerse yanıt yazman yeterli; talep yeniden açılır.', evet: 'Talebi Kapat', ikon: 'fa-lock', evetIs: function(){ ekle('', kisi + ' talebi kapattı'); hal('off', 'Kapatıldı', true); bildir('Talep kapatıldı'); } });
  });

  /* destek/talep.html?yeni=1&konu=iade: satış detayından gelen iade talebinde konu dolu açılır */
  if (/[?&]yeni=1/.test(location.search) && /[?&]konu=iade/.test(location.search)) window.addEventListener('load', function(){
    var k = document.querySelector('#destektalepForm [data-yeni-goster] input.finput'); if (k && !k.value) { k.value = 'Paket iadesi'; k.dispatchEvent(new Event('input', { bubbles: true })); }
  });
})();/* ---- madde 70 ortak · talepler (kaynak: antrenör paneli): detay, profil, kabul, saat önerisi, soru, ret, yönlendirme, not ----
   Karar oturum boyunca saklanır; Danışanlarım, Genel Bakış, menü rozeti ve danışan kaydı aynı kararı gösterir. Gerçek sistemde sunucudan gelir. */
(function(){
  'use strict';
  var A = 'dp_talepler', D = {}, L = document.getElementById('lTalep'), V = {}, acik = '', yol = location.pathname;
  try { D = JSON.parse(sessionStorage.getItem(A) || '{}'); } catch (e) {}
  function sakla(){ try { sessionStorage.setItem(A, JSON.stringify(D)); } catch (e) {} }
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  function bitti(i){ return D[i] && D[i].gecmis; }
  function el(t, c, y){ var e = document.createElement(t); if (c) e.className = c; if (y != null) e.textContent = y; return e; }
  function yenile(l){ l.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
  function ortak(){
    var n = Object.keys(D).filter(bitti).length;
    her('.sa-mlink[data-sayfa="danisan.talepler"] .pl-cnt', function(x){ if (!x._ilk) x._ilk = +x.textContent; x.textContent = x._ilk - n; x.hidden = x._ilk - n < 1; });
    her('[data-tl-ozet]', function(x){ x.hidden = !!bitti(x.getAttribute('data-tl-ozet')); });
  }

  /* Danışanlarım: kabul edilen üye listeye eklenir (danışan kaydını genel-bakis/kayit-sec.js açar) */
  function danisanlar(){
    var T = document.getElementById('dnListe'), g = T && T.querySelector('tbody[data-satirlar]'), ornek = g && g.querySelector('tr[data-satir]'), oynadi = 0; if (!ornek) return;
    Object.keys(D).forEach(function(i){
      var d = D[i]; if (!d.gecmis || d.sonuc !== 'kabul' || g.querySelector('tr[data-satir="' + i + '"]')) return; oynadi = 1;
      var r = ornek.cloneNode(true), o = { 'data-satir': i, 'data-durum': 'yeni', 'data-hedef': d.hedefK, 'data-paket': d.paketK, 'data-adim': 'ilk', 'data-takip': 'yolunda', 'data-baslik': d.tam, 'data-href': 'danisan.html?id=' + i, 'data-ara': [d.tam, d.hedef, d.sehir, d.paket, 'Onay bekliyor'].join(' ') };
      Object.keys(o).forEach(function(k){ r.setAttribute(k, o[k]); }); g.insertBefore(r, g.firstChild);
      var kt = r.querySelector('.kb-onay-kutu'); if (kt) { kt.checked = false; kt.setAttribute('aria-label', 'Seç: ' + d.tam); }
      var h = r.querySelector('.dk-harf'); if (h) h.textContent = d.tam.split(' ').map(function(x){ return x.charAt(0); }).join('');
      var n = r.querySelector('.rcp-name'), n2 = n.querySelector('a') || n; n2.textContent = d.tam; n.title = d.tam; var a = r.querySelector('.kb-ana .kb-alt-not, .kb-ana .rcp-by'); if (a) a.textContent = d.hedef + ' · ' + d.sehir;
      var m = { 'Sıradaki adım': [d.gorusme, d.ilk], 'Hedef ve ilerleme': [d.hedef, 'Plan bekliyor'], 'Paket': [d.paket], 'Son görüşme': ['—'], 'Son check-in': ['—'] };
      her('td[data-etk]', function(td){ var y = m[td.getAttribute('data-etk')]; if (!y) return; td.textContent = ''; td.appendChild(el('span', 'kb-kisa', y[0])); if (y[1]) { td.appendChild(document.createTextNode(' ')); td.appendChild(el('span', 'kb-alt-not', y[1])); } }, r);
      var p = r.querySelector('.pstat'); p.className = 'pstat wait'; p.textContent = 'Onay bekliyor';
      her('a[href]', function(x){ var u = x.getAttribute('href'); if (/sohbet\.html/.test(u)) x.setAttribute('href', 'sohbet.html?danisan=' + i + '&ad=' + encodeURIComponent(d.tam)); else if (/danisan\.html/.test(u)) x.setAttribute('href', 'danisan.html?id=' + i); }, r);
    });
    if (oynadi) yenile(T);
  }

  function satir(i){ return L.querySelector('tr[data-satir="' + i + '"]'); }
  /* danışan kartı olan: kabul edilen ya da Danışanlarım'da onay bekleyen üye */
  function kartli(i){ var v = V[i], d = D[i] || {}; return v.sonuc === 'kabul' || d.sonuc === 'kabul' || !!(v.listede && !d.gecmis); }
  function ciz(i){
    var d = D[i] || {}, v = V[i], r = satir(i); if (!r || v.sonuc) return; var p = r.querySelector('.pstat'), n = p.parentNode.querySelector('.kb-alt-not'), b = r.querySelector('[data-tl="kabul"]'), a = r.querySelector('a.kb-bag'), t = r.querySelector('.kb-tarih');
    r.setAttribute('data-durum', d.gecmis ? 'gecmis' : 'bekliyor'); r.setAttribute('data-sonuc', d.sonuc || 'yanit');
    p.className = 'pstat ' + (d.renk || 'wait'); p.textContent = d.yazi || 'Onay bekliyor'; n.textContent = d.alt || 'Son yanıt ' + v.son; b.hidden = !!d.gecmis; t.textContent = d.gecmis ? d.karar : v.tarih;
    var kart = kartli(i); r.setAttribute('data-kart', kart ? 'evet' : 'hayir'); a.setAttribute('href', kart ? 'danisan.html?id=' + i : '?profil=' + i); a.title = kart ? 'Danışan Kartı' : 'Profili Gör';
  }
  function sayaclar(){
    var n = L.querySelectorAll('tr[data-durum="bekliyor"]').length; her('[data-dp-bekleyen]', function(x){ x.textContent = n; });
    her('[data-tl-kontenjan]', function(x){ var k = x.getAttribute('data-tl-kontenjan').split('|'), s = +k[0]; Object.keys(D).forEach(function(i){ if (!bitti(i)) return; if (D[i].sonuc === 'kabul') { if (!V[i].listede) s++; } else if (V[i].listede) s--; }); x.textContent = s + ' / ' + k[1]; var a = x.parentNode.querySelector('.kpi-delta'); if (a) a.textContent = 'Kontenjan: ' + (k[1] - s) + ' yer açık'; });
    if (window.kbTalepOzet) { var tp = window.kbTalepOzet('90'); her('[data-tl-oran]', function(x){ x.textContent = tp.oran; }); her('[data-tl-oran-alt]', function(x){ x.textContent = 'Son 3 ay · ' + tp.kabul + ' / ' + tp.sonuc + ' talep'; }); } /* hesap: veri/seans-ozet.js */
    ortak(); yenile(L);
  }
  function karar(i, yeni, mesaj){
    var once = D[i], simdi = D[i] = Object.assign({}, once || {}, yeni); sakla(); ciz(i); sayaclar();
    window.kbBildir(mesaj, function(){ if (D[i] !== simdi) { window.kbBildir('Bu talepte sonradan başka işlem yaptın; önce onu geri al', null, 'uyari'); return; } if (once) D[i] = once; else delete D[i]; sakla(); ciz(i); sayaclar(); });
  }
  function bag(is, yazi){ var b = el('a', 'kb-bag', yazi); b.href = '#'; b.setAttribute('data-tl', is); return b; }
  function dl(k, S){ var l = k.querySelector('[data-tl-dl]'); S.forEach(function(x){ if (!x[1]) return; l.appendChild(el('dt', '', x[0])); var d = el('dd', '', x[1]); if (x[2]) { d.appendChild(el('br')); d.appendChild(x[2]); } l.appendChild(d); }); }
  function deger(g, k){ var e = g.querySelector('[data-alan-id="' + k + '"]'); if (!e) return ''; if (e.matches('.kb-secim')) { var s = e.getAttribute('data-deger'); return s ? e.querySelector('.ks-deger').textContent.trim() : ''; } if (e.matches('.kb-tarih-sec')) { var t = e.querySelector('.kt-deger').textContent.trim(); return e.value ? t : ''; } return e.value.trim(); }
  function sec(g, k, v){ var e = g.querySelector('[data-alan-id="' + k + '"]'), o = null; if (!e) return; her('.kb-secim-liste button', function(b){ if (b.getAttribute('data-ad') === v) o = b; }, e); if (!o) return; e.setAttribute('data-deger', o.getAttribute('data-deger')); e.classList.add('is-dolu'); o.classList.add('is-sec'); e.querySelector('.ks-deger').textContent = v; }

  function ac(is, i){
    var v = V[i], d = D[i] || {}; if (!v) return; acik = i;
    if (is === 'mesaj') { location.href = 'sohbet.html?danisan=' + i + '&ad=' + encodeURIComponent(v.tam); return; }
    if (is === 'kayit' || (is === 'profil' && kartli(i))) { location.href = 'danisan.html?id=' + i; return; }
    var son = !!(v.sonuc || d.gecmis), T = { detay: 'tlDetay', profil: 'tlProfil', kabul: 'tlKabul', saat: 'tlSaat', bilgi: 'tlBilgi', ret: 'tlRet', yonlendir: 'tlYon', not: 'tlNot' }[is]; if (!T) return;
    window.kbAc(T, 'pencere', function(k){
      var h = k.querySelector('.kb-kap-bas h2'), s = satir(i), ek = s.querySelector('.pstat');
      if (is === 'detay' || is === 'profil') h.textContent = v.ad; else h.textContent = v.ad + ' · ' + h.textContent;
      if (is === 'detay') {
        dl(k, [['İstediği paket', v.paket], ['Ödeme', v.odeme], ['Hedefi', v.hedef], ['Boy ve kilo', v.boy], ['Alerji ve intolerans', v.alerji], ['Sağlık notu', v.saglik], ['Uygun gün ve saat', v.gun && v.gun + (v.siklik ? ' · ' + v.siklik.toLocaleLowerCase('tr') : ''), son ? null : bag('saat', 'Başka saat öner')], ['Görüşme şekli', v.yer && v.yer + ' · ' + v.sehir], ['Mesajı', v.mesaj, son ? null : bag('bilgi', 'Ek bilgi iste')], ['Talep tarihi', v.tarih], ['Önceki talepleri', v.once], ['Durum', ek.textContent], [son ? 'Açıklama' : 'Süre', ek.parentNode.querySelector('.kb-alt-not').textContent], ['Karar tarihi', v.karar || (son && d.karar)], ['Notun', d.not]]);
        her('[data-tl="kabul"],[data-tl="ret"]', function(b){ b.hidden = son; }, k); var ky = k.querySelector('[data-tl="kayit"]'); ky.hidden = !(v.sonuc === 'kabul' || d.sonuc === 'kabul');
      }
      if (is === 'profil') dl(k, [['Hedefi', v.hedef], ['Şehir', v.sehir], ['Görüşme şekli', v.yer], ['Önceki talepleri', v.once], ['İstediği paket', v.paket], ['Notun', d.not]]);
      if (is === 'kabul') { sec(k, 'paket', v.paket); sec(k, 'gorusme', v.paket === 'Tanışma Görüşmesi' ? 'Tanışma görüşmesi' : 'İlk görüşme'); sec(k, 'yer', v.yer); var t = k.querySelector('.kb-tarih-sec'); t.setAttribute('data-deger', v.saat); t.value = v.saat; }
      if (is === 'not' && d.not) k.querySelector('textarea').value = d.not;
    });
  }
  var slug = function(t){ return t.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, function(c){ return { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  function tamam(is, k){
    var g = k.querySelector('.kb-kap-govde'), i = acik, v = V[i], o; if (window.kbEksikler && window.kbEksikler(g).length) return;
    if (is === 'kabul') { o = { gecmis: 1, sonuc: 'kabul', renk: 'ok', yazi: 'Kabul edildi', alt: deger(g, 'gorusme') + ' ' + deger(g, 'saat'), karar: 'Bugün', ad: v.ad, tam: v.tam, hedef: v.hedef, hedefK: slug(v.hedef), sehir: v.sehir, alerji: v.alerji, odeme: v.odeme, paket: deger(g, 'paket'), paketK: slug(deger(g, 'paket')), gorusme: deger(g, 'gorusme'), ilk: deger(g, 'saat') }; karar(i, o, v.ad + ' danışan listene eklendi'); }
    if (is === 'saat') karar(i, { sonuc: 'saat', renk: 'info', yazi: 'Saat önerildi', alt: [deger(g, 'saat'), deger(g, 'saat2')].filter(Boolean).join(' ya da ') }, v.ad + ' için saat önerin gönderildi');
    if (is === 'bilgi') karar(i, { sonuc: 'bilgi', renk: 'info', yazi: 'Bilgi istendi', alt: 'Üyenin yanıtı bekleniyor' }, 'Sorun ' + v.ad + ' üyesine gönderildi');
    if (is === 'ret') karar(i, { gecmis: 1, sonuc: 'ret', renk: 'off', yazi: 'Reddedildi', alt: deger(g, 'neden'), karar: 'Bugün' }, v.ad + ' için talep reddedildi; üyeye bilgi verildi');
    if (is === 'yonlendir') karar(i, { gecmis: 1, sonuc: 'yonlendir', renk: 'off', yazi: 'Yönlendirildi', alt: deger(g, 'uzman').split(' · ')[0], karar: 'Bugün' }, v.ad + ' üyesine diyetisyen önerin gönderildi');
    if (is === 'not') karar(i, { not: deger(g, 'not') }, 'Notun kaydedildi');
    if (window.kbKapat) window.kbKapat();
  }
  function kur(){
    ortak(); danisanlar(); if (!L) return;
    try { V = JSON.parse(document.getElementById('tlKayitlar').textContent); } catch (e) { return; }
    Object.keys(D).forEach(function(i){ if (V[i]) ciz(i); }); sayaclar();
    document.addEventListener('click', function(e){
      var t = e.target.closest && e.target.closest('[data-tl-tamam]'), b = e.target.closest && e.target.closest('[data-tl]'); if (t) { tamam(t.getAttribute('data-tl-tamam'), t.closest('.kb-pencere,.kb-cekmece')); return; } if (!b || e.metaKey || e.ctrlKey) return;
      var m = b.closest('.kb-diger-menu'), r = m ? m._satir : b.closest('#lTalep tr[data-satir]'); e.preventDefault(); if (m) document.body.click(); ac(b.getAttribute('data-tl'), r ? r.getAttribute('data-satir') : acik);
    });
    document.addEventListener('kb-secim', function(e){ var s = e.target.closest && e.target.closest('[data-tl-soru]'), a = s && s.closest('.kb-kap-govde').querySelector('textarea'); if (a) { a.value = s.querySelector('.ks-deger').textContent.trim(); a.dispatchEvent(new Event('input', { bubbles: true })); } });
    var q = new URLSearchParams(location.search); ['detay', 'profil', 'kabul', 'ret'].forEach(function(x){ var i = q.get(x); if (i && V[i]) { try { history.replaceState(null, '', yol); } catch (e) {} setTimeout(function(){ ac((x === 'kabul' || x === 'ret') && bitti(i) ? 'detay' : x, i); }, 60); } });
  }
  if (document.readyState === 'complete') kur(); else window.addEventListener('load', function(){ setTimeout(kur, 0); });
})();

/* ---- madde 74 · haftalık check-in ortak kaydı (iki panelde aynı; fark yalnız AYAR) ----
   Danışanın siteden gönderdiği kayıt localStorage'da durur (docs: checkin-sozlesme). Liste, ayrıntı, Genel Bakış ve menü rozeti buradan okur.
   Örnek kayda yanıt yazılınca o kayıt da "ornek-" kimliğiyle aynı depoya girer; oturum bitince durur, sitede de görünür. Gerçek sistemde hepsi sunucudan gelir. */
(function(){
  'use strict';
  var AYAR = {"depo": "dadaCheckin:diet", "oturum": "check-in-diet-diyetisyen", "ilk": {"ceren-duman": "2026-11-23", "melis-karaca": "2026-11-09", "tuna-erdogan": "2026-10-26", "can-ozturk": "2026-11-30", "deniz-yildiz": "2026-09-21", "selin-koc": "2026-10-12"}, "bekleyen": [["ceren-duman", 3], ["melis-karaca", 5]]};
  function yaziMi(x){ return typeof x === 'string'; }
  function sayi(x, a, u){ return typeof x === 'number' && isFinite(x) && x >= a && x <= u ? x : null; }
  function tarihMi(x){ return yaziMi(x) && !isNaN(Date.parse(x)); }
  /* depo herkesin yazabildiği yer: tanınmayan alan ve görsel alınmaz */
  function duzelt(k){
    if (!k || !yaziMi(k.id) || !yaziMi(k.danisan) || !/^[a-z0-9-]+$/.test(k.danisan) || !/^\d{4}-\d\d-\d\d$/.test(k.hafta) || !tarihMi(k.gonderim)) return null;
    var o = {}, b = k.olcu || {}; ['bel', 'kalca', 'gogus', 'kol', 'bacak'].forEach(function(a){ var v = sayi(b[a], 1, 400); if (v != null) o[a] = v; });
    var yg = sayi(b.yag, 1, 80), ag = k.agri && typeof k.agri === 'object' && typeof k.agri.var === 'boolean' ? { var: k.agri.var, yer: yaziMi(k.agri.yer) ? k.agri.yer : '' } : null; if (yg != null) o.yag = yg;
    var kilo = sayi(k.kilo, 1, 500), uyku = sayi(k.uyku, 0, 24), en = sayi(k.enerji, 1, 5), uy = sayi(k.uyum, 0, 100); if (kilo == null || uyku == null || en == null || uy == null) return null;
    var y = k.yanit && yaziMi(k.yanit.metin) && k.yanit.metin ? { metin: k.yanit.metin, gonderim: tarihMi(k.yanit.gonderim) ? k.yanit.gonderim : k.gonderim } : null;
    return { id: k.id, danisan: k.danisan, ad: yaziMi(k.ad) && k.ad ? k.ad : k.danisan, hafta: k.hafta, gonderim: k.gonderim, kilo: kilo, olcu: o, uyku: uyku, enerji: en, uyum: uy, su: sayi(k.su, 0, 30), not: yaziMi(k.not) ? k.not : '',
      foto: (Array.isArray(k.foto) ? k.foto : []).filter(function(f){ return f && /^(on|yan|arka)$/.test(f.aci) && yaziMi(f.url) && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(f.url); }),
      his: /^(iyi|orta|zor)$/.test(k.his) ? k.his : '', agri: ag, durum: y && k.durum === 'yanitlandi' ? 'yanitlandi' : 'yanit-bekliyor', yanit: y };
  }
  function ham(){ try { var l = JSON.parse(localStorage.getItem(AYAR.depo)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function kayitlar(){ return ham().map(duzelt).filter(Boolean); }
  function oturum(){ try { return JSON.parse(sessionStorage.getItem(AYAR.oturum)) || {}; } catch (e) { return {}; } }
  function haber(){ rozet(); document.dispatchEvent(new CustomEvent('ci-degisti')); }
  function gunFark(a, b){ return Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 864e5); }
  /* kaçıncı hafta: danışanın ilk check-in haftasına göre */
  function kacinci(kisi, hafta, L){ var ilk = AYAR.ilk[kisi] || L.filter(function(k){ return k.danisan === kisi; }).map(function(k){ return k.hafta; }).sort()[0]; return Math.floor(gunFark(hafta, ilk) / 7) + 1; }
  function bekleyen(){
    var L = kayitlar(), var_ = {}; L.forEach(function(k){ var_[k.danisan + '-' + kacinci(k.danisan, k.hafta, L)] = 1; });
    var p = L.filter(function(k){ return k.durum === 'yanit-bekliyor' && kacinci(k.danisan, k.hafta, L) > 0; }).map(function(k){ return { kisi: k.danisan, h: kacinci(k.danisan, k.hafta, L), not: k.not }; }).sort(function(a, b){ return b.h - a.h; });
    return p.concat(AYAR.bekleyen.filter(function(b){ var id = b[0] + '-' + b[1]; return !var_[id]; }).map(function(b){ return { kisi: b[0], h: b[1], not: null }; }));
  }
  window.ciOrtak = { kayitlar: kayitlar, kacinci: kacinci, bekleyen: bekleyen, oturum: oturum,
    /* yanıt: siteden gelen kayıtta yalnız durum ve yanit değişir, y boşsa kayıt yeniden yanıt bekler. Örnek kayıt (ornek) ilk yanıtta depoya eklenir, yanıt geri alınınca çıkar */
    yanitla: function(id, y, ornek){
      var l = ham(), k = l.filter(function(x){ return x && x.id === id; })[0];
      if (!k && ornek && y) { k = ornek; l.push(k); l.sort(function(a, b){ return String(b && b.gonderim).localeCompare(String(a && a.gonderim)); }); }
      if (!k) return /^ornek-/.test(id) && !y; if (/^ornek-/.test(id) && !y) l = l.filter(function(x){ return x !== k; }); k.yanit = y || null; k.durum = y ? 'yanitlandi' : 'yanit-bekliyor';
      try { localStorage.setItem(AYAR.depo, JSON.stringify(l)); } catch (e) { return false; } haber(); return true; } };
  function rozet(){
    var B = bekleyen();
    Array.prototype.forEach.call(document.querySelectorAll('.sa-mlink[data-sayfa="danisan.check-in"]'), function(m){ var r = m.querySelector('.pl-cnt'); if (!r) { r = document.createElement('span'); r.className = 'pl-cnt'; m.appendChild(r); } r.textContent = B.length; r.hidden = !B.length; });
    /* Genel Bakış ve Danışanlarım: iş satırı o kişinin bekleyen check-in'ini gösterir, yanıtlanınca kalkar */
    Array.prototype.forEach.call(document.querySelectorAll('main a.act-row[href*="check-in-detay.html?id="], main td a.kb-bag[href*="check-in-detay.html?id="]'), function(a){
      var m = a.getAttribute('href').match(/^(.*\?id=)([a-z0-9-]+)-\d+(.*)$/); if (!m) return; var b = B.filter(function(x){ return x.kisi === m[2]; })[0]; a.hidden = !b; if (!b) return;
      a.setAttribute('href', m[1] + b.kisi + '-' + b.h + m[3]); var s = b.not != null && a.querySelector('.act-info span'); if (s) s.textContent = b.h + '. hafta' + (b.not ? ' · ' + b.not : ''); });
  }
  window.addEventListener('storage', function(e){ if (!e.key || e.key === AYAR.depo) haber(); });
  window.addEventListener('pageshow', function(e){ if (e.persisted) haber(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rozet); else rozet();
})();
/* ---- /madde 74 ---- */

/* ---- madde 82 · okunmamış mesaj sayısı (antrenör ve diyetisyende aynı; fark yalnız AYAR) ----
   Menüdeki Mesajlar rozeti ve Genel Bakış'taki "Yanıt bekleyen mesaj" kartı sohbetteki "Okunmamış" ile aynı kaynaktan sayar: okunmamış mesajı olan, arşivde olmayan sohbetler.
   AYAR.ilk: örnek yazışmalardaki okunmamış mesajlar. Gerçek sistemde sayı sunucudan gelir. */
(function(){
  'use strict';
  var AYAR = {"depo": "dadaMesaj:diet", "ilk": {"tuna-erdogan": ["ornek-tuna-erdogan-5"], "melis-karaca": ["ornek-melis-karaca-3"], "ceren-duman": ["ornek-aksam-yemegi"], "gizem-yalcin": ["ornek-gizem-yalcin-0"]}};
  function al(d, k, bos){ try { return JSON.parse(d.getItem(k)) || bos; } catch (e) { return bos; } }
  function say(){
    var L = al(localStorage, AYAR.depo, []), D = al(sessionStorage, AYAR.depo + ':uzman', {}), K = {}, Y = {}, d = function(a, id){ return (D[a] || {})[id]; };
    if (!Array.isArray(L)) L = []; L = L.filter(function(m){ return m && m.id && m.danisan; });
    L.forEach(function(m){ if (m.yon === 'uzman') Y[m.danisan] = 1; });
    Object.keys(AYAR.ilk).forEach(function(k){ if (!Y[k] && !d('silinen', k) && AYAR.ilk[k].some(function(id){ return !d('okunan', id) && !d('silMsj', id); })) K[k] = 1; });
    L.forEach(function(m){ var s = d('silinen', m.danisan); if (m.yon !== 'uzman' && !m.okundu && !(s && new Date(m.tarih) <= new Date(s))) K[m.danisan] = 1; });
    Object.keys(D.okunmadi || {}).forEach(function(k){ K[k] = 1; });
    return Object.keys(K).filter(function(k){ return !d('arsiv', k); }).length;
  }
  function rozet(){
    var n = say();
    Array.prototype.forEach.call(document.querySelectorAll('.sa-mlink[data-sayfa="danisan.sohbet"] .pl-cnt'), function(x){ x.textContent = n; x.hidden = !n; });
    Array.prototype.forEach.call(document.querySelectorAll('main .kpi-card[href*="danisan/sohbet.html"] .kpi-num'), function(x){ if (!/Ortalama yanıt süresi/.test(x.parentNode.textContent)) x.textContent = n; });
  }
  document.addEventListener('dada-mesaj', rozet);
  window.addEventListener('storage', function(e){ if (!e.key || e.key === AYAR.depo) rozet(); });
  window.addEventListener('pageshow', rozet);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rozet); else rozet();
})();
/* ---- /madde 82 mesaj sayısı ---- */

/* ---- para alanı (antrenör paneliyle aynı) ---- */
(function(){
  'use strict';
  function her(s, f, k){ Array.prototype.forEach.call((k || document).querySelectorAll(s), f); }
  /* ---- para alanı: [data-dp-para="₺"] yazarken binlik noktası, çıkınca iki basamak kuruş ---- */
  function paraYaz(el, son){ /* ₺1.250,00 · €1.250,00 · $1,250.00 · £1,250.00 */
    var b = el.getAttribute('data-dp-para') || '', en = b === '$' || b === '£', on = en ? '.' : ',', bin = en ? ',' : '.', v = el.value.replace(/[^\d.,]/g, ''); if (!v) { if (son) el.value = ''; return; }
    var vi = v.lastIndexOf(on), tam = (vi < 0 ? v : v.slice(0, vi)).replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 9), kr = vi < 0 ? null : v.slice(vi + 1).replace(/\D/g, '').slice(0, 2);
    el.value = b + (tam || '0').replace(/\B(?=(\d{3})+(?!\d))/g, bin) + (son ? on + ((kr || '') + '00').slice(0, 2) : (kr !== null ? on + kr : ''));
  }
  /* para birimi değişince aynı formdaki tutarların simgesi ve biçimi değişir (tutar aynı kalır) */
  function paraBirimi(s){ var d = s.getAttribute('data-deger') || '', b = /eur$/.test(d) ? '€' : /usd$/.test(d) ? '$' : /gbp$/.test(d) ? '£' : '₺', F = s.closest('[data-form]') || document;
    her('input[data-dp-para]', function(el){ var es = el.getAttribute('data-dp-para'), en = es === '$' || es === '£', n = el.value.replace(/[^\d.,]/g, '').split(en ? ',' : '.').join('').replace(',', '.'); el.setAttribute('data-dp-para', b); el.placeholder = b + (b === '$' || b === '£' ? '0.00' : '0,00'); if (n) { el.value = b === '$' || b === '£' ? n : n.replace('.', ','); paraYaz(el, true); } }, F);
  }
  function birimSecimi(s){ var k = s && s.querySelector && s.querySelector('.kb-secim-btn'); return !!k && k.getAttribute('aria-label') === 'Para birimi'; }
  document.addEventListener('kb-secim', function(e){ if (birimSecimi(e.target)) paraBirimi(e.target); });
  her('input[data-dp-para]', function(el){ if (el.value) paraYaz(el, true); });
  her('.kb-secim', function(s){ if (birimSecimi(s)) paraBirimi(s); });
  document.addEventListener('input', function(e){ var el = e.target; if (!el.matches || !el.matches('input[data-dp-para]')) return; var sag = el.value.length - el.selectionEnd; paraYaz(el, false); var p = Math.max(0, el.value.length - sag); try { el.setSelectionRange(p, p); } catch (x) {} });
  document.addEventListener('focusout', function(e){ if (e.target.matches && e.target.matches('input[data-dp-para]')) paraYaz(e.target, true); });
})();
