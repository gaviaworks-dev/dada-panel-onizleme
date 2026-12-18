/* DadaFit Antrenör ve İşletme panelleri: sohbet, müsaitlik ızgarası, çalışma saatleri, görsel ızgarası, talep kabul/ret.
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
    S.addEventListener('dp-kisi-sec', function(e){ sec(e.target.closest('.dp-kisi')); });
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
    S._dp = { yaz: function(m){ girdi.value = m; gonder(); }, dosya: function(ad, n, tur){ var b = balon('dp-ek'); if (!b) return; var uz = (ad.split('.').pop() || '').toLowerCase(), ik = el('span', 'dp-ek-ikon'), i = el('i', 'fa-solid ' + (uz === 'pdf' ? 'fa-file-pdf' : /^(jpe?g|png)$/.test(uz) ? 'fa-image' : 'fa-file')), y = el('span', 'dp-ek-yazi'); i.setAttribute('aria-hidden', 'true'); ik.appendChild(i); y.appendChild(el('b', '', ad)); y.appendChild(el('span', '', uz.toUpperCase() + (n ? ' · ' + boyut(n) : ''))); b.appendChild(ik); b.appendChild(y); b.appendChild(el('span')); bitir(b, 'Belge: ' + ad); } };
    /* sesli mesaj: kaydet → iptal ya da gönder (gerçek kayıt için mikrofon izni ve sunucu gerekir; burada süre sayılır) */
    var yz = S.querySelector('.dp-yaz'), kayit = S.querySelector('.dp-kayit'), sure = S.querySelector('[data-dp-sure]'), sn = 0, zaman = null;
    function sureYaz(n){ return Math.floor(n / 60) + '.' + ('0' + (n % 60)).slice(-2); }
    function kayitBitir(){ clearInterval(zaman); zaman = null; yz.classList.remove('is-kayit'); kayit.hidden = true; }
    if (yz && kayit) {
      S.querySelector('[data-dp-ses]').addEventListener('click', function(){ sn = 0; sure.textContent = '0.00'; yz.classList.add('is-kayit'); kayit.hidden = false; zaman = setInterval(function(){ sn++; sure.textContent = sureYaz(sn); if (sn >= 120) S.querySelector('[data-dp-ses-gonder]').click(); }, 1000); });
      S.querySelector('[data-dp-ses-iptal]').addEventListener('click', function(){ kayitBitir(); bildir('Sesli mesaj silindi'); });
      S.querySelector('[data-dp-ses-gonder]').addEventListener('click', function(){
        if (sn < 1) { bildir('Kayıt çok kısa; en az bir saniye konuş'); return; }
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
        if (is === 'sil' && !b.classList.contains('is-onay')) { b.classList.add('is-onay'); b.querySelector('span').textContent = 'Silmek için yeniden dokun'; return; }
        if (is === 'arsiv') { var a = k.classList.toggle('is-arsiv'); bildir(kad + (a ? ' ile sohbet arşive taşındı' : ' ile sohbet arşivden çıkarıldı')); }
        else if (is === 'okunmadi') { var sy = k.querySelector('.dk-say'); if (sy) { sy.hidden = false; sy.textContent = '1'; } bildir('Sohbet okunmadı olarak işaretlendi'); }
        else if (is === 'sessiz') { var z = k.classList.toggle('is-sessiz'); bildir(kad + (z ? ' için bildirimler kapatıldı' : ' için bildirimler açıldı')); }
        else if (is === 'disa') bildir(kad + ' ile yazışma dışa aktarım kuyruğuna alındı');
        else if (is === 'bildir') bildir('Şikâyet DadaFit ekibine iletildi; sonuç bildirimle gelir');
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
    var ilk = S.querySelector('.dp-kisi.is-sec') || kisiler[0]; if (ilk) { var is_ = ilk.querySelector('.dk-say'), ok_ = is_ && is_.hidden, baska = new URLSearchParams(location.search).get('danisan'); sec(ilk); if (is_ && baska && baska !== ilk.getAttribute('data-dp-kisi')) is_.hidden = ok_; /* başka kişiyle gelindi: açılmayan yazışma okunmuş sayılmaz */ }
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
      d.addEventListener('click', function(){ ayarla(d, d.getAttribute('data-tur') === secili ? null : secili); guncelle(); });   /* aynı şekil: kapat · farklı şekil ya da kapalı: seçili şekille aç */
    }, H);
    her('[data-dp-gun-tumu]', function(b){ b.addEventListener('click', function(){
      var g = b.getAttribute('data-dp-gun-tumu'), dl = H.querySelectorAll('.dp-dilim[data-gun="' + g + '"]:not(.is-dolu)'), hepsi = Array.prototype.every.call(dl, function(x){ return x.getAttribute('data-tur') === secili; });
      Array.prototype.forEach.call(dl, function(x){ ayarla(x, hepsi ? null : secili); }); guncelle();
    }); });
    guncelle();
  });

  /* ---- dönem çipleri (istatistik) ---- */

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
    var k = R.querySelector('.toggle input'), y = R.querySelector('.dp-acik-yazi'), g = R.querySelectorAll('.ds-aralik [data-ds]'), h = R.querySelector('.ds-hata');
    R.classList.toggle('is-kapali', !k.checked); if (y) y.textContent = k.checked ? 'Açık' : 'Kapalı';
    var kotu = k.checked && g.length === 2 && g[0].value && g[1].value && g[1].value <= g[0].value;
    R.classList.toggle('is-hata', !!kotu); if (h) h.hidden = !kotu;
  }
  function saatOzet(B){
    var R = B.querySelectorAll('.dp-saat'), o = B.querySelector('[data-dp-saat-ozet]'); if (!o || R.length < 7) return;
    function yaz(r){ var g = r.querySelectorAll('.ds-aralik [data-ds]'); return r.querySelector('.toggle input').checked ? g[0].value.replace(':', '.') + '–' + g[1].value.replace(':', '.') : 'kapalı'; }
    var hi = [0, 1, 2, 3, 4].map(function(n){ return yaz(R[n]); }), ayni = hi.every(function(x){ return x === hi[0]; });
    o.textContent = 'Hafta içi ' + (ayni ? hi[0] : 'güne göre değişir') + ' · Cmt ' + yaz(R[5]) + ' · Paz ' + yaz(R[6]);
  }
  her('.dp-saat-blok', function(B){
    her('.dp-saat', function(R){
      saatSatir(R);
      R.addEventListener('change', function(){ saatSatir(R); saatOzet(B); });
    }, B);
    function ayarla(R, acik, ac, kapa){ var t = R.querySelector('.toggle input'), g = R.querySelectorAll('.ds-aralik [data-ds]'); t.checked = acik; if (ac != null) { g[0].value = ac; g[1].value = kapa; } saatSatir(R); }
    her('[data-dp-kopyala]', function(b){ b.addEventListener('click', function(){
      var ilk = B.querySelector('.dp-saat'), v = ilk.querySelectorAll('.ds-aralik [data-ds]'), acik = ilk.querySelector('.toggle input').checked;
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
    /* gerçek yükleme: dosya denetimi → kart → kırpma penceresi; birden çok dosya sırayla kırpılır */
    if (ekle) {
      var en = parseInt(G.getAttribute('data-en-cok') || '20', 10), inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/jpeg,image/png'; inp.multiple = true; inp.hidden = true; inp.setAttribute('aria-label', 'Görsel yükle'); G.parentNode.insertBefore(inp, G);
      var kart = function(url, ad){
        var y = G.querySelector('.dp-gorsel').cloneNode(true), r = y.querySelector('.dg-resim'), o = y.querySelector('[data-dp-onay]'); y.classList.remove('is-kapak');
        r.className = 'dg-resim'; r.removeAttribute('style'); r.style.backgroundImage = 'url("' + url + '")'; r.setAttribute('aria-label', ad); y.setAttribute('data-gorsel-ad', ad);
        y.querySelector('figcaption b').textContent = ad; y.querySelector('figcaption b + span').textContent = 'Galeri'; o.textContent = 'Onay bekliyor'; o.className = 'pstat wait'; G.appendChild(y); return y;
      };
      var yukle = function(fs){
        var F = Array.prototype.slice.call(fs), i = 0, n = 0;
        (function sonraki(){
          var f = F[i++]; if (!f) { if (n) bildir(n + ' görsel eklendi; DadaFit ekibi onaylayınca sitede görünür'); return; }
          if (G.querySelectorAll('.dp-gorsel').length >= en) { bildir('En çok ' + en + ' görsel yüklenebilir'); return; }
          if (!/^image\/(jpeg|png)$/.test(f.type)) { bildir(f.name + ' yüklenmedi: yalnızca JPG ya da PNG'); return sonraki(); }
          if (f.size > 5 * 1048576) { bildir(f.name + ' yüklenmedi: en çok 5 MB'); return sonraki(); }
          var u = URL.createObjectURL(f), im = new Image();
          im.onerror = function(){ bildir(f.name + ' açılamadı; dosya bozuk olabilir'); sonraki(); };
          im.onload = function(){
            if (im.naturalWidth < 1200) { bildir(f.name + ' yüklenmedi: en az 1200 px genişlik gerekli (' + im.naturalWidth + ' px)'); return sonraki(); }
            var y = kart(u, f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')); n++; sayac();
            document.addEventListener('kb-kirp-kapandi', function bir(){ document.removeEventListener('kb-kirp-kapandi', bir); setTimeout(sonraki, 60); });
            setTimeout(function(){ y.querySelector('[data-kirp-ac]').click(); }, 250);
          };
          im.src = u;
        })();
      };
      ekle.addEventListener('click', function(){ if (G.querySelectorAll('.dp-gorsel').length >= en) { bildir('En çok ' + en + ' görsel yüklenebilir'); return; } inp.click(); });
      inp.addEventListener('change', function(){ var fs = Array.prototype.slice.call(inp.files); inp.value = ''; yukle(fs); });
      ['dragenter', 'dragover'].forEach(function(t){ G.addEventListener(t, function(e){ e.preventDefault(); G.classList.add('is-surukle'); }); });
      G.addEventListener('dragleave', function(e){ if (!G.contains(e.relatedTarget)) G.classList.remove('is-surukle'); });
      G.addEventListener('drop', function(e){ e.preventDefault(); G.classList.remove('is-surukle'); if (e.dataTransfer) yukle(e.dataTransfer.files); });
    }
    sayac();
  });
})();

/* ==== DadaFit Antrenör V3 ekleri (panele özgü) ====
   para alanı · haftalık takvim gezinmesi, gün görünümü · müsaitlik araçları · sohbet dosya, not ve paket önerisi · adresten ön doldurma · pencereden gönderme · check-in yanıtı · ⋯ menüsünde kişi */
(function(){
  'use strict';
  function bildir(m, geri){ if (window.kbBildir) window.kbBildir(m, geri); }
  function her(sec, fn, kok){ Array.prototype.forEach.call((kok || document).querySelectorAll(sec), fn); }
  var iki = function(n){ return (n < 10 ? '0' : '') + n; };
  function slug(s){ return String(s || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* ---- para alanı: [data-dp-para="₺"] yazarken binlik noktası, çıkınca iki basamak kuruş ---- */
  function paraYaz(el, son){ /* ₺1.250,00 · €1.250,00 · $1,250.00 · £1,250.00 */
    var b = el.getAttribute('data-dp-para') || '', en = b === '$' || b === '£', on = en ? '.' : ',', bin = en ? ',' : '.', v = el.value.replace(/[^\d.,]/g, ''); if (!v) { if (son) el.value = ''; return; }
    var vi = v.lastIndexOf(on), tam = (vi < 0 ? v : v.slice(0, vi)).replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 9), kr = vi < 0 ? null : v.slice(vi + 1).replace(/\D/g, '').slice(0, 2);
    el.value = b + (tam || '0').replace(/\B(?=(\d{3})+(?!\d))/g, bin) + (son ? on + ((kr || '') + '00').slice(0, 2) : (kr !== null ? on + kr : ''));
  }
  /* para birimi değişince aynı formdaki tutarların simgesi ve biçimi değişir (tutar aynı kalır) */
  document.addEventListener('kb-secim', function(e){
    var s = e.target; if (!s.getAttribute || s.getAttribute('data-alan-id') !== 'para-birimi') return; var d = s.getAttribute('data-deger') || '', b = /eur$/.test(d) ? '€' : /usd$/.test(d) ? '$' : /gbp$/.test(d) ? '£' : '₺', F = s.closest('[data-form]') || document;
    her('input[data-dp-para]', function(el){ var es = el.getAttribute('data-dp-para'), en = es === '$' || es === '£', n = el.value.replace(/[^\d.,]/g, '').split(en ? ',' : '.').join('').replace(',', '.'); el.setAttribute('data-dp-para', b); el.placeholder = b + (b === '$' || b === '£' ? '0.00' : '0,00'); if (n) { el.value = b === '$' || b === '£' ? n : n.replace('.', ','); paraYaz(el, true); } }, F);
  });
  her('input[data-dp-para]', function(el){ if (el.value) paraYaz(el, true); });
  document.addEventListener('input', function(e){ var el = e.target; if (!el.matches || !el.matches('input[data-dp-para]')) return; var sag = el.value.length - el.selectionEnd; paraYaz(el, false); var p = Math.max(0, el.value.length - sag); try { el.setSelectionRange(p, p); } catch (x) {} });
  document.addEventListener('focusout', function(e){ if (e.target.matches && e.target.matches('input[data-dp-para]')) paraYaz(e.target, true); });

  /* ---- haftalık takvim: önceki/sonraki hafta; dolu saat seansa, boş açık saat yeni seansa gider ---- */
  her('[data-dp-takvim]', function(T){
    var H = T.querySelector('.dp-hafta'), V = []; try { V = JSON.parse(T.querySelector('[data-dp-seanslar]').textContent); } catch (e) {}
    var AY = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], GN = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
    var BAS = new Date(2026, 11, 14), kay = 0, gor = window.matchMedia('(max-width:640px)').matches ? 'gun' : 'hafta', sec = 0, AD = { online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de' };
    var hucre = Array.prototype.map.call(H.querySelectorAll('.dp-dilim'), function(d){
      var st = d, g = +d.getAttribute('data-gun'); while (st && !st.classList.contains('dh-saat')) st = st.previousElementSibling;
      var sa = st.textContent.trim(), t = d.getAttribute('data-tur') || (d.classList.contains('is-dolu') ? (g === 5 ? 'yuz' : +sa.slice(0, 2) < 14 ? 'online' : g % 2 ? 'yuz' : 'ikisi') : ''); return { d: d, g: g, s: sa, t: t }; });
    var ust = Array.prototype.slice.call(H.querySelectorAll('.dh-bas')).slice(1);
    function gun(i){ return new Date(BAS.getFullYear(), BAS.getMonth(), BAS.getDate() + kay * 7 + i); }
    function iso(d){ return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); }
    function yaz(id, n){ var e = document.querySelector(id); if (e) e.textContent = n; }
    function ciz(){
      var tek = gor === 'gun', a = tek ? gun(sec) : gun(0), b = tek ? gun(sec) : gun(6), dolu = 0, bos = 0, on = 0, yz = 0;
      H.classList.toggle('pe-gun', tek);
      T.querySelector('[data-dp-hafta-ad]').textContent = tek ? a.getDate() + ' ' + AY[a.getMonth()] + ' ' + a.getFullYear() + ', ' + GN[sec] : (a.getMonth() === b.getMonth() ? a.getDate() : a.getDate() + ' ' + AY[a.getMonth()] + (a.getFullYear() !== b.getFullYear() ? ' ' + a.getFullYear() : '')) + ' – ' + b.getDate() + ' ' + AY[b.getMonth()] + ' ' + b.getFullYear();
      ust.forEach(function(u, i){ var d = gun(i); u.hidden = tek && i !== sec; u.querySelector('small').textContent = d.getDate() + ' ' + AY[d.getMonth()].slice(0, 3); });
      hucre.forEach(function(x){
        var d = gun(x.g), t = iki(d.getDate()) + '.' + iki(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + x.s, v = V.filter(function(k){ return k.t === t; })[0], el = x.d;
        el.removeAttribute('data-bildir'); el.removeAttribute('aria-pressed'); el.classList.toggle('is-dolu', !!v); el.classList.toggle('is-acik', !v && !!x.t);
        if (!v && x.t) el.setAttribute('data-tur', x.t); else el.removeAttribute('data-tur');
        el.textContent = v ? v.ad : x.t ? AD[x.t] : '—'; el.disabled = !v && !x.t; el._git = v ? 'seans.html?id=' + v.id : x.t ? 'seans.html?yeni=1&tarih=' + iso(d) + '&saat=' + x.s + (x.t === 'yuz' ? '&yer=yuz-yuze' : '') : '';
        el.setAttribute('aria-label', GN[x.g] + ' ' + x.s + (v ? ' · ' + v.ad + ', seansı aç' : x.t ? ' · ' + AD[x.t] + ', seans planla' : ' · kapalı'));
        el.hidden = tek && x.g !== sec; if (el.hidden) return;
        if (v) dolu++; else if (x.t) { bos++; if (x.t !== 'yuz') on++; if (x.t !== 'online') yz++; }
      });
      yaz('[data-dp-say-dolu]', dolu); yaz('[data-dp-say-bos]', bos); yaz('[data-dp-say-online]', on); yaz('[data-dp-say-yuz]', yz);
      var ilk = document.querySelector('[data-dp-say-dolu]'), alt = ilk && ilk.parentNode.querySelector('.kpi-delta'); if (alt) { var hz = V.filter(function(k){ var p = k.t.slice(0, 10).split('.'), d = new Date(+p[2], +p[1] - 1, +p[0]); return d >= a && d <= b; }), o = hz.filter(function(k){ return k.yer !== 'yuz-yuze'; }).length; alt.textContent = o + ' online · ' + (hz.length - o) + ' yüz yüze'; }
      var L = document.getElementById('lHafta'); if (L && L._kbGez) { L._kbGez('hafta', iso(gun(0))); L._kbGez('gunu', tek ? iso(a) : ''); }
      her('[data-dp-gorunum]', function(x){ var on_ = x.getAttribute('data-dp-gorunum') === gor; x.classList.toggle('is-on', on_); x.setAttribute('aria-pressed', on_ ? 'true' : 'false'); }, T);
    }
    H.addEventListener('click', function(e){ var d = e.target.closest('.dp-dilim'); if (d && d._git) location.href = d._git; });
    her('[data-dp-hafta-git]', function(b){ b.addEventListener('click', function(){ var n = +b.getAttribute('data-dp-hafta-git'); if (!n) { kay = 0; sec = 0; } else if (gor === 'gun') { sec += n; if (sec < 0) { sec = 6; kay--; } else if (sec > 6) { sec = 0; kay++; } } else kay += n; ciz(); }); }, T);
    her('[data-dp-gorunum]', function(b){ b.addEventListener('click', function(){ gor = b.getAttribute('data-dp-gorunum'); ciz(); }); }, T);
    setTimeout(ciz, 0);
    document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('#lHafta [data-suz-temizle]')) setTimeout(ciz, 0); });
  });
  /* müsaitlik ızgarası formun parçasıdır: saat değişince form kaydedilmedi sayılır; dolu saat seanslara götürür */
  her('[data-form] .dp-hafta', function(H){ H.addEventListener('click', function(e){ if (e.target.closest('.is-dolu')) { location.href = 'seanslar.html'; return; } if (e.target.closest('.dp-dilim, [data-dp-gun-tumu]')) H.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }); });

  /* ---- müsaitlik araçları: Günü Kopyala, Hızlı Kural, Kaydedilmiş Düzene Dön; dolu saatlere dokunmaz ---- */
  function saatGetir(el, tur){
    if ((el.getAttribute('data-tur') || '') === tur) return 0;
    var t = document.querySelector('[data-dp-tur="' + (tur || el.getAttribute('data-tur')) + '"]'), eski = document.querySelector('[data-dp-tur].is-sec'); if (t && t !== eski) t.click();
    el.click(); if (eski && eski !== t) eski.click(); return 1;
  }
  document.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('[data-hk-sec], [data-hk-geri], [data-hk-yapistir], [data-hk-uygula]'); if (!k) return;
    if (k.hasAttribute('data-hk-geri')) { window.kbOnay({ baslik: 'Kaydedilmiş düzene dönülsün mü?', metin: 'Kaydetmediğin değişiklikler silinir.', evet: 'Geri Dön', ikon: 'fa-rotate-left', evetIs: function(){ window.kbGecisOnayli = true; location.reload(); } }); return; }
    var P = k.closest('.kb-cekmece, .kb-pencere'), H = document.querySelector('.dp-hafta'); if (!P || !H) return;
    if (k.hasAttribute('data-hk-sec')) { var l = k.getAttribute('data-hk-sec').split(','); her('[data-hk-gunler] input', function(x){ x.checked = l.indexOf(x.value) >= 0; }, P); return; }
    var gun = Array.prototype.map.call(P.querySelectorAll('[data-hk-gunler] input:checked'), function(x){ return x.value; }), n = 0, d = function(a){ return P.querySelector('[data-hk="' + a + '"]').getAttribute('data-deger') || ''; }, hucre = function(g){ return Array.prototype.filter.call(H.querySelectorAll('.dp-dilim'), function(x){ return x.getAttribute('data-gun') === g; }); };
    if (k.hasAttribute('data-hk-yapistir')) {
      var kay = d('kaynak'), sira = hucre(kay); gun = gun.filter(function(x){ return x !== kay; }); if (!gun.length) { bildir('En az bir başka gün seç'); return; }
      gun.forEach(function(g){ hucre(g).forEach(function(x, i){ if (!x.classList.contains('is-dolu') && !sira[i].classList.contains('is-dolu')) n += saatGetir(x, sira[i].getAttribute('data-tur') || ''); }); });
      window.kbKapat(); bildir(n ? n + ' saat değişti' : 'Günler zaten aynı'); return;
    }
    var bas = d('bas'), bit = d('bit'), ara = d('ara'), kalan = P.querySelector('[data-hk-kalan]').checked, tur = document.querySelector('[data-dp-tur].is-sec').getAttribute('data-dp-tur'), saat = '';
    if (!gun.length || !bas || bas >= bit) { bildir(gun.length ? 'Bitiş, başlangıçtan sonra olmalı' : 'En az bir gün seç'); return; }
    Array.prototype.forEach.call(H.children, function(el){
      if (el.classList.contains('dh-saat')) { saat = el.textContent.trim(); return; }
      if (!el.classList.contains('dp-dilim') || el.classList.contains('is-dolu') || gun.indexOf(el.getAttribute('data-gun')) < 0) return;
      if (saat < bas || saat >= bit || saat === ara) { if (kalan) n += saatGetir(el, ''); return; } n += saatGetir(el, tur);
    });
    window.kbKapat(); bildir(n ? n + ' saat değişti' : 'Bu saatler zaten açık');
  });

  /* ---- sohbet ⋯ menüsü: dosyalar, hızlı not, paket önerisi; bağlantılar açık yazışmadaki kişiyi taşır ---- */
  document.addEventListener('click', function(e){
    var m = e.target.closest && e.target.closest('.dp-sohbet .dp-ek-menu [data-tanim], .dp-sohbet [data-dp-kisiyle]'), S = document.querySelector('.dp-sohbet'), k = S && S.querySelector('.dp-kisi.is-sec');
    if (m && k) {
      if (m.hasAttribute('data-dp-kisiyle')) { var h = m.getAttribute('href').split('?'), q = new URLSearchParams(h[1] || ''); q.set(/notlar/.test(h[0]) ? 'suz-danisan' : /danisan\.html$/.test(h[0]) ? 'id' : 'danisan', k.getAttribute('data-dp-kisi')); m.setAttribute('href', h[0] + '?' + q); return; }
      m.closest('.dp-ek-menu').hidden = true; if (m.getAttribute('data-tanim') === 'sbDosyalar') setTimeout(dosyalar, 60); return;
    }
    var g = e.target.closest && e.target.closest('[data-dp-sohbet-gonder]'); if (!g || !S || !S._dp || e.defaultPrevented) return;
    var K = g.closest('.kb-cekmece, .kb-pencere'), v = K.querySelector('.kb-kap-govde'), is = g.getAttribute('data-dp-sohbet-gonder'); if (v && window.kbEksikler && window.kbEksikler(v).length) return;
    if (is === 'dosya') { var D = K.querySelectorAll('.kb-dosya-oge'); if (!D.length) { bildir('Önce dosyayı seç'); return; } Array.prototype.forEach.call(D, function(x){ S._dp.dosya(x.getAttribute('data-ad') || x.textContent.trim(), +x.getAttribute('data-boyut') || 0, ''); }); bildir(D.length > 1 ? D.length + ' dosya gönderildi' : 'Dosya gönderildi'); }
    else if (is === 'not') bildir('Not, Görüşme Notları’na eklendi');
    else { var p = K.querySelector('.kb-secim .ks-deger').textContent, nt = K.querySelector('textarea').value.trim(); S._dp.yaz('Sana ' + p + ' paketini öneriyorum.' + (nt ? ' ' + nt : '')); bildir('Paket önerisi gönderildi'); }
    window.kbKapat();
  });
  function dosyalar(){
    var L = Array.prototype.filter.call(document.querySelectorAll('[data-dp-dosya-liste]'), function(x){ return x.offsetParent !== null || x.closest('.open'); })[0], A = document.querySelector('.dp-akis:not([hidden])'); if (!L || !A) return; L.textContent = '';
    her('.dp-ek', function(b){
      var ad = b.querySelector('.dp-ek-yazi b'), al = b.querySelector('.dp-ek-yazi span'), t = b.querySelector('time'), r = document.createElement('div'); if (!ad) return;
      r.className = 'act-row'; r.innerHTML = '<span class="act-ico"><i class="' + b.querySelector('.dp-ek-ikon i').className + '" aria-hidden="true"></i></span><span class="act-info"><b></b><span></span></span><span class="row-acts"><button type="button" class="ia-btn" aria-label="İndir" title="İndir" data-bildir="Belge indirildi"><i class="fa-solid fa-download" aria-hidden="true"></i></button></span>';
      r.querySelector('b').textContent = ad.textContent; r.querySelector('.act-info span').textContent = [al && al.textContent, t && t.textContent.trim()].filter(Boolean).join(' · '); L.appendChild(r);
    }, A);
    L.hidden = !L.children.length; var y = L.parentNode.querySelector('[data-dp-dosya-yok]'); if (y) y.hidden = !!L.children.length;
  }

  /* ---- talep gönderen üyeyle ilk yazışma: listede yoksa boş yazışma açılır (danışan kaydı yok) ---- */
  function yeniKisi(k, ad, alt, kayitli){
    var L = document.querySelector('.dp-kisi-liste'), o = L && L.querySelector('.dp-kisi'), A = document.querySelector('.dp-akis'); if (!o || !A) return;
    var x = o.cloneNode(true), y = A.cloneNode(false), p = ad.split(' ');
    x.setAttribute('data-dp-kisi', k); x.setAttribute('data-ad', ad); x.setAttribute('data-alt', alt || 'Yeni talep'); if (kayitli) x.removeAttribute('data-dp-uye'); else x.setAttribute('data-dp-uye', ''); x.classList.remove('is-sec');
    x.querySelector('.kb-ava').textContent = p.map(function(w){ return w.charAt(0); }).join('').slice(0, 2); x.querySelector('.dk-yazi b').textContent = p[0] + (p[1] ? ' ' + p[1].charAt(0) + '.' : ''); x.querySelector('.dk-son').textContent = 'Henüz yazışma yok'; var c = x.querySelector('.dk-say'); if (c) c.hidden = true;
    y.setAttribute('data-dp-akis', k); y.setAttribute('aria-label', ad + ' ile yazışma'); y.hidden = true; y.innerHTML = '<span class="dp-gun">Henüz yazışma yok</span>';
    L.insertBefore(x, L.firstChild); A.parentNode.insertBefore(y, A); x.addEventListener('click', function(){ x.dispatchEvent(new CustomEvent('dp-kisi-sec', { bubbles: true })); });
  }
  document.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('.dp-kisi'); if (!k) return; var uye = k.hasAttribute('data-dp-uye');
    her('.dp-sohbet [data-hedef="danisan.danisan"], .dp-sohbet .dp-ek-menu [data-tanim="sbNot"], .dp-sohbet .dp-ek-menu [href*="notlar"], .dp-sohbet .dp-ek-menu [href*="atama"]', function(b){ b.hidden = uye; });
  }, true);

  /* ---- yanıtlanan kayıt: form videosu ve değerlendirme gönderilince durum değişir ---- */
  her('.kb-kaydet[data-form-icin="videoForm"] [data-kaydet], .kb-kaydet[data-form-icin="yanitForm"] [data-kaydet]', function(b){
    b.addEventListener('click', function(){ setTimeout(function(){
      var F = document.getElementById(b.closest('.kb-kaydet').getAttribute('data-form-icin')); if (!F || F.querySelector('.frow.has-error') || b.closest('.kb-kaydet').classList.contains('is-kirli')) return;
      var P = document.querySelector('.side-card .pstat'), D = document.querySelector('.side-card .status-dot');
      if (P) { P.className = 'pstat ok'; P.textContent = 'Yanıtlandı'; } if (D) { D.setAttribute('data-state', 'yayinda'); D.title = 'Yanıtlandı'; }
      her('[data-yeni-gizle][data-bildir-sonra="Yanıtın silindi"]', function(x){ x.hidden = false; });
    }, 30); });
  });

  /* ---- adresten ön doldurma: ?danisan= ?tarih= ?saat= ?yer= ?egzersiz= ?program= (yeni kayıt ekranları) ---- */
  function onDoldur(){
    var q = new URLSearchParams(location.search), k = q.get('danisan');
    if (k && document.querySelector('.dp-sohbet') && !document.querySelector('.dp-kisi[data-dp-kisi="' + slug(k) + '"]')) {
      /* yazışması olmayan danışan ya da alıcı: [data-dp-rehber='{"kişi":["Ad Soyad","alt bilgi",danışan kaydı yoksa 1]}'] */
      var rh = {}; try { rh = JSON.parse(document.querySelector('.dp-sohbet').getAttribute('data-dp-rehber')) || {}; } catch (e) {} var rk = rh[slug(k)];
      if (rk) yeniKisi(slug(k), rk[0], rk[1], !rk[2]); else if (q.get('ad')) yeniKisi(slug(k), q.get('ad'));
    }
    if (k) her('.dp-kisi[data-dp-kisi="' + slug(k) + '"]', function(x){ x.click(); });
    if (q.has('paket-oner') && document.getElementById('sbPaket')) window.kbAc('sbPaket', 'cekmece');
    if (!q.has('yeni')) return;
    q.forEach(function(v, a){
      if (a === 'yeni' || a === 'id') return; var el = document.querySelector('[data-form] [data-alan-id="' + slug(a) + '"], .side-card [data-alan-id="' + slug(a) + '"]'); if (!el) return;
      if (el.classList.contains('kb-tarih-sec')) { el.value = v.replace('.', ':'); return; }
      if (el.classList.contains('kb-secim')) { var o = el.querySelector('button[data-deger="' + slug(v) + '"]') || (el.querySelector('.kb-secim-btn') && document.querySelector('#' + el.querySelector('.kb-secim-btn').getAttribute('data-acilir') + ' button[data-deger="' + slug(v) + '"]')); if (o) { el.setAttribute('data-deger', slug(v)); el.classList.add('is-dolu'); el.querySelector('.ks-deger').textContent = o.getAttribute('data-ad'); } return; }
      if ('value' in el) el.value = v;
    });
  }
  window.addEventListener('load', function(){ setTimeout(onDoldur, 30); });

  /* ---- ⋯ menüsündeki bağlantı satırdaki kişiyi ve kaydı taşır ---- */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('.kb-diger-menu a[href]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (!r) return;
    var ad = r.getAttribute('data-danisan-ad') || (r.closest('#lDanisanlar') ? r.getAttribute('data-baslik') : ''), h = a.getAttribute('href').split('?'), q = new URLSearchParams(h[1] || '');
    if (/danisan\.html$/.test(h[0]) && ad) q.set('id', slug(ad)); else if (ad) q.set('danisan', slug(ad));
    if (a.hasAttribute('data-dp-iade')) { q.delete('danisan'); q.set('konu', 'İade talebi · ' + (((r.querySelector('.rcp-by') || r).textContent.match(/DFT-S-\d+/) || [''])[0])); }
    if (a.hasAttribute('data-tasi')) q.set(a.getAttribute('data-tasi'), r.getAttribute('data-baslik'));
    a.href = h[0] + (q.toString() ? '?' + q : '');
  }, true);

  /* ---- ⋯ menüsünden tek dokunuşla durum: data-dp-durum="durum|renk|yazı|bildirim" ---- */
  function satirDurum(r, d, renk, yazi){ var p = r.querySelector('.pstat'), eski = [r.getAttribute('data-durum'), p && p.className, p && p.textContent]; function kur(a, c, t){ r.setAttribute('data-durum', a); if (p) { p.className = c; p.textContent = t; } r.closest('[data-liste]').dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); } kur(d, 'pstat ' + renk, yazi); return function(){ kur(eski[0], eski[1], eski[2]); }; }
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('[data-dp-durum]'), m = t && t.closest('.kb-diger-menu'), r = m && m._satir; if (!r) return;
    var x = t.getAttribute('data-dp-durum').split('|'); document.body.click(); bildir(x[3], satirDurum(r, x[0], x[1], x[2]));
  });

  /* ---- indirim kodu: büyük harf ve rakam ---- */
  document.addEventListener('input', function(e){ var i = e.target; if (!i.matches || !i.matches('input[data-dp-kod]')) return; var p = i.selectionStart; i.value = slug(i.value).replace(/-/g, '').toUpperCase(); try { i.setSelectionRange(p, p); } catch (x) {} });

  /* ---- pencereden gönderme: zorunlu alanlar çekirdekte denetlenir, geçince bildirip kapanır ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-gonder-form]');
    if (b && !e.defaultPrevented) { var k = b.closest('.kb-cekmece,.kb-pencere'), g = k && k.querySelector('.kb-kap-govde'); if (g && window.kbEksikler && window.kbEksikler(g).length) return; if (b.hasAttribute('data-dp-dosya-zorunlu') && g && !g.querySelector('.kb-dosya-oge')) { bildir('Önce belgeyi seç'); return; } if (b.hasAttribute('data-dp-satir-durum')) { var x = b.getAttribute('data-dp-satir-durum').split('|'), sr = document.querySelector(x[0]); if (sr) satirDurum(sr, x[1], x[2], x[3]); } bildir(b.getAttribute('data-bildir-tamam')); if (window.kbKapat) window.kbKapat(); return; }
    if (e.target.closest && e.target.closest('[data-dp-yeni-mesaj]')) { var i = document.querySelector('.dp-kisi-ara input'); if (i) { i.focus(); i.scrollIntoView({ block: 'center' }); bildir('Yazacağın danışanı seç'); } }
  });

  /* ---- check-in yanıtlanınca satır "Yanıtlandı" olur ---- */
  document.addEventListener('kb-satir-duzenlendi', function(e){
    var r = e.detail && e.detail.satir; if (!r || !r.closest('#lCheckin')) return;
    var once = r.getAttribute('data-durum'); /* bildirimi çekirdek verir ("Check-in güncellendi"); burada yalnız durum ve sayaç */
    setTimeout(function(){ satirDurum(r, 'yanitlandi', 'ok', 'Yanıtlandı'); if (once === 'yanit-bekliyor') her('.kpi-card', function(c){ var n = c.querySelector('.kpi-num'); if (/Yanıt bekleyen/.test(c.textContent) && n && +n.textContent > 0) n.textContent = +n.textContent - 1; }); }, 0);
  });

  /* ---- program şablonu: haftalık özet kendiliğinden hesaplanır; yazdır; kütüphaneden gelen egzersiz ilk güne eklenir ---- */
  her('[data-dp-program-ozet]', function(O){
    var G = document.getElementById('blGun'), EG = {}; if (!G) return; try { EG = JSON.parse(O.getAttribute('data-dp-egz') || '{}'); } catch (e) {}
    function yaz(k, v){ var d = O.querySelector('[data-o="' + k + '"]'); if (d && d.textContent !== v) d.textContent = v; }
    function say(){
      var gun = 0, egz = 0, set = 0, dk = 0, B = { ust: 0, alt: 0, kardiyo: 0 };
      her('#blGun > .kbl-liste > .kb-blok', function(b){
        var e = b.querySelectorAll('.dp-egz'), gs = 0, gd = 0, n = 0;
        Array.prototype.forEach.call(e, function(x){
          var id = x.querySelector('.s-ad .kb-secim').getAttribute('data-deger'), v = x.querySelector('[data-dp-set]').value, m = /^\s*(\d+)\s*[×xX]/.exec(v), t = /^\s*(\d+)\s*dk/.exec(v), st = m ? +m[1] : 0, k = (EG[id] || '|').split('|'); if (!id && !v) return;
          n++; gs += st; gd += t ? +t[1] : k[1] ? +k[1] : st * 2; if (k[0] && B[k[0]] != null) B[k[0]] += st;
        });
        if (n) { gun++; egz += n; set += gs; dk += gd; }
        var y = b.querySelector('[data-dp-gun-toplam]'), m = n ? (gs ? gs + ' set · ' : '') + '~' + gd + ' dk · ' + n + ' hareket' : 'Dinlenme günü'; if (y && y.textContent !== m) y.textContent = m;
      });
      yaz('gun', gun + ' / 7'); yaz('egz', String(egz)); yaz('set', set + ' set'); yaz('sure', gun ? '~' + Math.round(dk / gun) + ' dk' : '—'); yaz('ust', B.ust + ' set'); yaz('alt', B.alt + ' set'); yaz('kardiyo', B.kardiyo + ' set');
      var h = document.querySelector('[data-form] [data-alan-id="haftalik-gun"]'), hd = parseInt(h && h.value, 10) || 4, p = O.querySelector('[data-o="durum"]'), z = gun >= hd ? ['ok', 'Hazır'] : gun >= hd - 1 ? ['wait', 'Dengelenmeli'] : ['warm', 'Eksik plan']; p.className = 'pstat ' + z[0]; if (p.textContent !== z[1]) p.textContent = z[1];
    }
    G.addEventListener('input', say); G.addEventListener('kb-secim', say); document.addEventListener('input', function(e){ if (e.target.getAttribute && e.target.getAttribute('data-alan-id') === 'haftalik-gun') say(); });
    new MutationObserver(say).observe(G, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-deger'] }); say(); window.addEventListener('load', function(){ setTimeout(say, 80); });
    window.addEventListener('load', function(){ setTimeout(function(){
      var e = new URLSearchParams(location.search).get('egzersiz'); if (!e) return;
      if (!G.querySelector(':scope > .kbl-liste > .kb-blok')) { var y = document.querySelector('[data-blok-ekle="#blGun"]'); if (y) y.click(); }
      setTimeout(function(){
        var b = G.querySelector(':scope > .kbl-liste > .kb-blok'); if (!b) return; var dg = b.querySelector('.kbl-govde [data-blok-ekle]'); if (!b.querySelector('.dp-egz') && dg) dg.click();
        setTimeout(function(){ var r = b.querySelector('.dp-egz'), sc = r && r.querySelector('.s-ad .kb-secim'); if (!sc) return; var bt = sc.querySelector('.kb-secim-btn'), mn = document.getElementById(bt.getAttribute('data-acilir')) || sc, o = mn.querySelector('button[data-deger="' + slug(e) + '"]'); if (o) { sc.setAttribute('data-deger', slug(e)); sc.classList.add('is-dolu'); sc.querySelector('.ks-deger').textContent = o.getAttribute('data-ad'); say(); bildir(o.getAttribute('data-ad') + ' ilk güne eklendi'); } }, 60);
      }, 60);
    }, 60); });
  });
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('[data-dp-yazdir], [data-dp-kopyala], [data-dp-bitir]'); if (!t) return;
    if (t.hasAttribute('data-dp-yazdir')) { window.print(); return; }
    var m = t.closest('.kb-diger-menu'), r = m && m._satir; if (!r) return; var L = r.closest('[data-liste]'), ad = r.getAttribute('data-baslik'); document.body.click();
    function yenile(){ L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
    function durum(x, d, sinif, yazi){ x.setAttribute('data-durum', d); var p = x.querySelector('.pstat'); p.className = 'pstat ' + sinif; p.textContent = yazi; }
    if (t.hasAttribute('data-dp-kopyala')) {
      var k = r.cloneNode(true), yad = ad + ' (kopya)'; k.setAttribute('data-satir', r.getAttribute('data-satir') + '-kopya-' + Date.now()); k.setAttribute('data-baslik', yad); k.setAttribute('data-ara', yad);
      var n = k.querySelector('.rcp-name'); n.textContent = yad; n.title = yad; durum(k, 'taslak', 'off', 'Taslak'); var at = k.querySelector('td:nth-child(4)'); if (at) at.innerHTML = '<span class="kb-kisa">0 danışan</span>';
      var o = k.querySelector('.kb-onay-kutu'); if (o) o.checked = false; r.parentNode.insertBefore(k, r); yenile(); bildir('Kopya taslak olarak oluşturuldu', function(){ k.remove(); yenile(); }); return;
    }
    window.kbOnay({ baslik: 'Challenge bitirilsin mi?', metin: 'Katılımcılara sonuç bildirilir; kayıt Bitti sekmesinde kalır.', evet: 'Bitir', ikon: 'fa-flag-checkered', evetIs: function(){ durum(r, 'bitti', 'off', 'Bitti'); yenile(); bildir('Challenge bitirildi', function(){ durum(r, 'suruyor', 'info', 'Sürüyor'); yenile(); }); } });
  });

  /* ---- destek yazışması, toplu okundu, oturum kapatma ---- */
  document.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('[data-dp-destek],[data-dp-tumu],[data-dp-oturum-kapat]'); if (!t) return; var x;
    if (t.hasAttribute('data-dp-destek')) {
      var is = t.getAttribute('data-dp-destek'), Y = document.getElementById('dsYazisma'), a = document.getElementById('dsYanit'), kisi = Y.getAttribute('data-kisi'), P = document.querySelector('[data-dp-destek-durum] .pstat');
      var ekle = function(ad, metin){ var n = window.kbSimdi ? window.kbSimdi() : null, d = document.createElement('article'), h = document.createElement('header'), p = document.createElement('p'), z = document.createElement('time'); d.className = 'kb-mesaj'; if (ad) { var c = document.createElement('b'); c.textContent = ad; h.appendChild(c); } p.textContent = metin; z.textContent = n ? iki(n.g) + '.' + iki(n.a + 1) + '.' + n.y + ' ' + iki(n.h) + '.' + iki(n.m) : 'Şimdi'; h.appendChild(z); d.appendChild(h); d.appendChild(p); Y.appendChild(d); };
      var hal = function(sinif, yazi, kapali){ P.className = 'pstat ' + sinif; P.textContent = yazi; document.querySelector('.dp-yanit').hidden = kapali; her('[data-dp-destek="kapat"]', function(b){ b.hidden = kapali; }); her('[data-dp-destek="ac"]', function(b){ b.hidden = !kapali; }); };
      if (is === 'yanit') { var v = a.value.trim(); if (!v) { bildir('Önce yanıtını yaz'); a.focus(); return; } ekle(kisi, v); a.value = ''; a.dispatchEvent(new Event('input', { bubbles: true })); hal('info', 'Açık', false); bildir('Yanıtın DadaFit ekibine gönderildi'); return; }
      if (is === 'ac') { ekle('', kisi + ' talebi yeniden açtı'); hal('info', 'Açık', false); bildir('Talep yeniden açıldı'); return; }
      window.kbOnay({ baslik: 'Talep kapatılsın mı?', metin: 'Sorun sürerse talebi yeniden açabilirsin.', evet: 'Talebi Kapat', ikon: 'fa-lock', evetIs: function(){ ekle('', kisi + ' talebi kapattı'); hal('off', 'Kapatıldı', true); bildir('Talep kapatıldı'); } }); return;
    }
    if (t.hasAttribute('data-dp-tumu')) {
      x = t.getAttribute('data-dp-tumu').split('|'); var geri = []; her(x[0] + ' tr[data-satir][data-durum="' + x[1] + '"]', function(r){ geri.push(satirDurum(r, x[2], x[3], x[4])); });
      bildir(geri.length ? x[5] : 'Okunmamış bildirim yok', geri.length ? function(){ geri.forEach(function(f){ f(); }); } : undefined); return;
    }
    var hepsi = t.getAttribute('data-dp-oturum-kapat') === 'hepsi', L = [];
    if (hepsi) her('#lOturum tr[data-satir][data-durum="aktif"]:not([data-dp-bu])', function(r){ L.push(r); }); else L.push(t.closest('tr[data-satir]'));
    if (!L.length) { bildir('Açık başka oturum yok'); return; }
    window.kbOnay({ baslik: hepsi ? 'Diğer oturumlar kapatılsın mı?' : 'Oturum kapatılsın mı?', metin: hepsi ? 'Bu cihaz dışındaki ' + L.length + ' oturum kapanır.' : L[0].getAttribute('data-baslik') + ' cihazında yeniden giriş istenir.', evet: 'Oturumu Kapat', tehlike: true, ikon: 'fa-right-from-bracket', evetIs: function(){
      L.forEach(function(r){ satirDurum(r, 'suresi-doldu', 'off', 'Kapatıldı'); var d = r.querySelector('[data-dp-oturum-kapat]'); if (d) d.remove(); }); bildir(hepsi ? 'Diğer oturumlar kapatıldı' : 'Oturum kapatıldı'); } });
  });

  /* ---- şifre kuralı (canlıdaki sunucu kuralıyla aynı): en az 8 karakter, büyük ve küçük harf, rakam, simge ---- */
  var SIFRE_METIN = 'En az 8 karakter; büyük harf, küçük harf, rakam ve simge.';
  function sifreUygun(v){ return v.length >= 8 && /[a-zçğıöşü]/.test(v) && /[A-ZÇĞİÖŞÜ]/.test(v) && /\d/.test(v) && /[^\sA-Za-zÇĞİÖŞÜçğıöşü\d]/.test(v); }
  function alanHata(i, h){ var f = i.closest('.frow'), m = f.querySelector('.ferr'); if (!m) { m = document.createElement('div'); m.className = 'ferr'; f.appendChild(m); } f.classList.toggle('has-error', !!h); m.textContent = h || ''; i.setAttribute('aria-invalid', h ? 'true' : 'false'); }
  document.addEventListener('click', function(e){ /* yeni şifre ekranı */
    var b = e.target.closest && e.target.closest('[data-dogrula="#ysForm"]'), x = document.getElementById('ysBir'), y = document.getElementById('ysIki'); if (!b || !x || !y) return;
    var h1 = sifreUygun(x.value) ? '' : SIFRE_METIN, h2 = y.value && y.value === x.value ? '' : 'Şifreler aynı değil.'; alanHata(x, h1); alanHata(y, h2); if (!h1 && !h2) return;
    e.preventDefault(); e.stopImmediatePropagation(); (h1 ? x : y).focus();
  }, true);
  /* ---- şifre değiştirme: üç alandan biri doluysa üçü de denetlenir ---- */
  document.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('[data-kaydet]'), S = document.querySelector('[data-form] [data-dp-sifre]'); if (!k || !S) return;
    var i = S.querySelectorAll('input'), ilk = null; if (!i[0].value && !i[1].value && !i[2].value) { her('.frow', function(f){ f.classList.remove('has-error'); }, S); return; }
    [!i[0].value && 'Mevcut şifreni yaz.', !sifreUygun(i[1].value) && SIFRE_METIN, i[2].value !== i[1].value && 'Şifreler aynı değil.'].forEach(function(h, n){
      alanHata(i[n], h); if (h && !ilk) ilk = i[n];
    });
    if (!ilk) return; e.preventDefault(); e.stopImmediatePropagation(); var p = S.closest('.sa-form-panel'); if (p && p.hidden) { var b = document.querySelector('.sa-form-tab[data-panel="' + p.id + '"]'); if (b) b.click(); } ilk.focus();
  }, true);

  /* ---- satırda tek dokunuşla karar (genel bakış, takvim): onayla, kabul et, reddet; geri alınabilir ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-is]'); if (!b) return; var o = {}; try { o = JSON.parse(b.getAttribute('data-dp-is')); } catch (x) {}
    var R = b.closest('.act-row'), A = b.closest('.row-acts'), p = R && R.querySelector('.pstat');
    function yap(){
      var yeni = !p, eski = p && [p.className, p.textContent], g2 = null; if (yeni) { p = document.createElement('span'); R.insertBefore(p, A); } p.className = 'pstat ' + o.renk; p.textContent = o.yazi; A.hidden = true;
      if (o.satir) { var x = o.satir.split('|'), r = document.querySelector(x[0]); if (r) g2 = satirDurum(r, x[1], x[2], x[3]); }
      bildir(o.bildir, function(){ if (yeni) { p.remove(); p = null; } else { p.className = eski[0]; p.textContent = eski[1]; } A.hidden = false; if (g2) g2(); });
    }
    if (o.baslik) window.kbOnay({ baslik: o.baslik, metin: o.metin, evet: o.evet, tehlike: !!o.tehlike, ikon: o.tehlike ? 'fa-user-xmark' : 'fa-check', evetIs: yap }); else yap();
  });

  /* açık rapor sekmesini tablo dosyası olarak indirir */
  document.addEventListener('click', function(e){
    if (!(e.target.closest && e.target.closest('[data-dp-rapor-indir]'))) return;
    var P = document.querySelector('.sa-form-panel:not([hidden])'), S = [], t = function(x){ return (x ? x.textContent : '').replace(/\s+/g, ' ').trim(); }, dn = document.querySelector('[data-donem-sec].is-on'), ad = t(document.querySelector('.sa-form-tab.is-on'));
    S.push(['Rapor', ad], ['Dönem', t(dn)], []); her('.kpi-card', function(k){ S.push([t(k.querySelector('.kpi-lbl')), t(k.querySelector('.kpi-num')), t(k.querySelector('.kpi-delta'))]); }, P);
    her('.dp-cubuklar', function(c){ S.push([], [t(c.closest('.pnl-card').querySelector('.pc-title'))]); her('.dp-cubuk', function(x){ S.push([t(x.querySelector('span')), t(x.querySelector('b'))]); }, c); if (c.querySelector('.pe-veri-yok')) S.push(['Veri yok']); }, P);
    her('[data-liste]', function(L){ S.push([]); S.push(Array.prototype.slice.call(L.querySelectorAll('thead th'), 0, -1).map(t)); her('tr[data-satir]', function(r){ S.push(Array.prototype.slice.call(r.children, 0, -1).map(function(h){ var n = h.querySelector('.rcp-name'), y = h.querySelector('.rcp-by'); return n ? [t(n), t(y)].filter(Boolean).join(' · ') : t(h); })); }, L); }, P);
    var m = S.map(function(r){ return r.map(function(v){ return '"' + String(v).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n'), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + m], { type: 'text/csv;charset=utf-8' })); a.download = 'istatistik-' + slug(ad) + (dn ? '-' + slug(t(dn)) : '') + '.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000); bildir(ad + ' raporu indirildi');
  });

  /* ---- davet gönderilince üye listeye "Onay bekliyor" olarak düşer ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-davet]'), g = b && b.closest('.kb-cekmece,.kb-pencere'), i = g && g.querySelector('input[type="email"]'); if (!i || !i.value.trim() || !i.checkValidity()) return;
    var L = document.querySelector(b.getAttribute('data-dp-davet')), k = L && L.querySelector('tr[data-satir]'), ad = i.value.trim(); if (!k) return; k = k.cloneNode(true);
    ['data-hedef', 'data-paket', 'data-href', 'data-danisan-ad'].forEach(function(x){ k.removeAttribute(x); }); k.setAttribute('data-satir', 'davet-' + slug(ad)); k.setAttribute('data-baslik', ad); k.setAttribute('data-ara', ad); k.setAttribute('data-durum', 'onay-bekliyor'); k.setAttribute('data-adim', 'yok'); k.setAttribute('data-calisan', 'hayir');
    var kt = k.querySelector('.kb-onay-kutu'); if (kt) { kt.checked = false; kt.setAttribute('aria-label', 'Seç: ' + ad); }
    var h = k.querySelector('.dk-harf'); if (h) h.textContent = ad.charAt(0).toUpperCase(); var n = k.querySelector('.rcp-name'); n.textContent = ad; n.title = ad; k.querySelector('.rcp-by').textContent = 'Davet gönderildi';
    Array.prototype.forEach.call(k.children, function(td){ if (td.classList.contains('kb-sec-hucre') || td.classList.contains('kb-ana') || td.querySelector('.pstat, .row-acts')) return; td.innerHTML = '<span class="kb-kisa">—</span>'; });
    if (kt) kt.remove();
    var ra = k.querySelector('.row-acts'); ra.innerHTML = '<button type="button" class="ia-btn danger" aria-label="Daveti geri çek" title="Daveti geri çek"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>';
    ra.firstChild.addEventListener('click', function(){ window.kbOnay({ baslik: 'Davet geri çekilsin mi?', metin: ad + ' davet bağlantısını artık kullanamaz.', evet: 'Daveti Geri Çek', tehlike: true, ikon: 'fa-xmark', evetIs: function(){ k.remove(); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); bildir('Davet geri çekildi'); } }); }); var p = k.querySelector('.pstat'); p.className = 'pstat wait'; p.textContent = 'Onay bekliyor';
    var T = L.querySelector('tbody[data-satirlar]'); T.insertBefore(k, T.firstChild); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
  }, true);
  window.addEventListener('load', function(){ if (new URLSearchParams(location.search).get('davet')) { var b = document.querySelector('[data-tanim="davetFormu"]'); if (b) setTimeout(function(){ b.click(); }, 60); } });

  /* ---- egzersiz penceresinden programa ekle ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-programa-ekle]'); if (!b) return; var k = b; while (k && !k._sf) k = k.parentElement;
    if (k && k._sf && k._sf.tr) location.href = 'sablon.html?yeni=1&egzersiz=' + slug(k._sf.tr.getAttribute('data-baslik'));
  });

})();

/* ---- madde 70 ortak · talepler: detay, profil, kabul, saat önerisi, soru, ret, yönlendirme, not ----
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

  /* Danışanlarım: kabul edilen üye listede, reddedilen onay bekleyen satır listeden çıkar */
  function danisanlar(){
    var T = document.getElementById('lDanisanlar'); if (!T) return; var g = T.querySelector('tbody[data-satirlar]'), ornek = g && g.querySelector('tr[data-satir]'), oynadi = 0;
    Object.keys(D).forEach(function(i){
      var d = D[i], r = g.querySelector('tr[data-satir="' + i + '"]'); if (!d.gecmis) return; oynadi = 1;
      if (d.sonuc !== 'kabul') { if (r) r.remove(); return; }
      if (!r) { r = ornek.cloneNode(true); g.insertBefore(r, g.firstChild); }
      var o = { 'data-satir': i, 'data-durum': 'aktif', 'data-hedef': d.hedefK, 'data-paket': d.paketK, 'data-adim': 'yok', 'data-calisan': 'evet', 'data-baslik': d.ad, 'data-href': 'danisan.html?id=' + i, 'data-ara': [d.tam, d.hedef, d.sehir, d.paket, 'Aktif'].join(' '), 'data-danisan-ad': d.tam, 'data-baslangic': d.karar };
      Object.keys(o).forEach(function(k){ r.setAttribute(k, o[k]); });
      var kt = r.querySelector('.kb-onay-kutu'); if (kt) { kt.checked = false; kt.setAttribute('aria-label', 'Seç: ' + d.ad); }
      r.querySelector('.dk-harf').textContent = d.tam.split(' ').map(function(x){ return x.charAt(0); }).join('');
      var n = r.querySelector('.rcp-name'); n.textContent = d.ad; n.title = d.ad; r.querySelector('.rcp-by').textContent = d.hedef + ' · ' + d.sehir;
      var h = T.querySelectorAll('thead th'), m = { 'Sıradaki adım': [d.gorusme, d.ilk], 'Paket': [d.paket], 'İlerleme': ['%0'], 'Son check-in': ['—'] };
      Array.prototype.forEach.call(r.cells, function(td, k){ var y = m[h[k] ? h[k].textContent.trim() : '']; if (!y) return; td.textContent = ''; td.appendChild(el('span', 'kb-kisa', y[0])); if (y[1]) { td.appendChild(document.createTextNode(' ')); td.appendChild(el('span', 'kb-alt-not', y[1])); } });
      var p = r.querySelector('.pstat'); p.className = 'pstat ok'; p.textContent = 'Aktif';
      her('a[href]', function(a){ var u = a.getAttribute('href'); if (/sohbet\.html/.test(u)) a.setAttribute('href', 'sohbet.html?danisan=' + i + '&ad=' + encodeURIComponent(d.tam)); else if (/danisan\.html/.test(u)) a.setAttribute('href', 'danisan.html?id=' + i); }, r);
    });
    if (oynadi) yenile(T);
  }
  /* danışan kaydı: kabul edilen üyenin durumu Aktif */
  function kayit(){
    var i = new URLSearchParams(location.search).get('id'); if (!/danisan\/danisan\.html$/.test(yol) || !bitti(i) || D[i].sonuc !== 'kabul') return;
    her('[data-alan-id="durum"].kb-secim', function(x){ var o = x.querySelector('button[data-deger="aktif"]'); if (!o) return; x.setAttribute('data-deger', 'aktif'); x.classList.add('is-dolu'); x.querySelector('.ks-deger').textContent = o.getAttribute('data-ad'); });
  }

  /* danışan kartı olan: kabul edilen ya da Danışanlarım'da onay bekleyen üye */
  function kartli(i){ var v = V[i], d = D[i] || {}; return v.sonuc === 'kabul' || d.sonuc === 'kabul' || !!(v.listede && !d.gecmis); }
  function satir(i){ return L.querySelector('tr[data-satir="' + i + '"]'); }
  function ciz(i){
    var d = D[i] || {}, v = V[i], r = satir(i); if (!r || v.sonuc) return; var p = r.querySelector('.pstat'), n = p.parentNode.querySelector('.kb-alt-not'), b = r.querySelector('[data-tl="kabul"]'), a = r.querySelector('a.kb-bag'), t = r.querySelector('.kb-tarih');
    r.setAttribute('data-durum', d.gecmis ? 'gecmis' : 'bekliyor'); r.setAttribute('data-sonuc', d.sonuc || 'yanit');
    p.className = 'pstat ' + (d.renk || 'wait'); p.textContent = d.yazi || 'Onay bekliyor'; n.textContent = d.alt || 'Son yanıt ' + v.son; b.hidden = !!d.gecmis; t.textContent = d.gecmis ? d.karar : v.tarih;
    var kart = kartli(i); r.setAttribute('data-kart', kart ? 'evet' : 'hayir'); a.setAttribute('href', kart ? 'danisan.html?id=' + i : '?profil=' + i); a.title = kart ? 'Danışan Kartı' : 'Profili Gör';
  }
  function sayaclar(){
    var n = L.querySelectorAll('tr[data-durum="bekliyor"]').length; her('[data-dp-bekleyen]', function(x){ x.textContent = n; });
    var sn = L.querySelectorAll('tr[data-durum="gecmis"]').length, kb = L.querySelectorAll('tr[data-durum="gecmis"][data-sonuc="kabul"]').length;
    her('[data-tl-oran]', function(x){ x.textContent = sn ? '%' + Math.round(100 * kb / sn) : 'Veri yok'; }); her('[data-tl-oran-alt]', function(x){ x.textContent = 'Son 90 gün · ' + kb + ' / ' + sn + ' talep'; });
    her('[data-tl-kontenjan]', function(x){ var k = x.getAttribute('data-tl-kontenjan').split('|'), s = +k[0]; Object.keys(D).forEach(function(i){ if (!bitti(i)) return; if (D[i].sonuc === 'kabul') { if (!V[i].listede) s++; } else if (V[i].listede) s--; }); x.textContent = s + ' / ' + k[1]; var a = x.parentNode.querySelector('.kpi-delta'); if (a) a.textContent = 'Kontenjan: ' + (k[1] - s) + ' yer açık'; });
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
        dl(k, [['İstediği paket', v.paket], ['Ödeme', v.odeme], ['Hedefi', v.hedef], ['Seviyesi', v.seviye], ['Yazdığı sağlık notu', v.kisit], ['Uygun gün ve saat', v.gun, son ? null : bag('saat', 'Başka saat öner')], ['Görüşme şekli', v.yer && v.yer + ' · ' + v.sehir], ['Mesajı', v.mesaj, son ? null : bag('bilgi', 'Ek bilgi iste')], ['Talep tarihi', v.tarih], ['Önceki talepleri', v.once], ['Durum', ek.textContent], [son ? 'Açıklama' : 'Süre', ek.parentNode.querySelector('.kb-alt-not').textContent], ['Karar tarihi', v.karar || (son && d.karar)], ['Notun', d.not]]);
        her('[data-tl="kabul"],[data-tl="ret"]', function(b){ b.hidden = son; }, k); var ky = k.querySelector('[data-tl="kayit"]'); ky.hidden = !(v.sonuc === 'kabul' || d.sonuc === 'kabul');
      }
      if (is === 'profil') dl(k, [['Hedefi', v.hedef], ['Seviyesi', v.seviye], ['Şehir', v.sehir], ['Görüşme şekli', v.yer], ['Önceki talepleri', v.once], ['İstediği paket', v.paket], ['Notun', d.not]]);
      if (is === 'kabul') { sec(k, 'paket', v.paket); sec(k, 'gorusme', v.paket === 'Tanışma Görüşmesi' ? 'Tanışma görüşmesi' : 'İlk seans'); sec(k, 'yer', v.yer); var t = k.querySelector('.kb-tarih-sec'); t.setAttribute('data-deger', v.saat); t.value = v.saat; }
      if (is === 'not' && d.not) k.querySelector('textarea').value = d.not;
    });
  }
  var slug = function(t){ return t.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, function(c){ return { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }[c]; }).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  function tamam(is, k){
    var g = k.querySelector('.kb-kap-govde'), i = acik, v = V[i], o; if (window.kbEksikler && window.kbEksikler(g).length) return;
    if (is === 'kabul') { o = { gecmis: 1, sonuc: 'kabul', renk: 'ok', yazi: 'Kabul edildi', alt: deger(g, 'gorusme') + ' ' + deger(g, 'saat'), karar: 'Bugün', ad: v.ad, tam: v.tam, hedef: v.hedef, hedefK: slug(v.hedef), sehir: v.sehir, paket: deger(g, 'paket'), paketK: slug(deger(g, 'paket')), gorusme: deger(g, 'gorusme'), ilk: deger(g, 'saat') }; karar(i, o, v.ad + ' danışan listene eklendi'); }
    if (is === 'saat') karar(i, { sonuc: 'saat', renk: 'info', yazi: 'Saat önerildi', alt: [deger(g, 'saat'), deger(g, 'saat2')].filter(Boolean).join(' ya da ') }, v.ad + ' için saat önerin gönderildi');
    if (is === 'bilgi') karar(i, { sonuc: 'bilgi', renk: 'info', yazi: 'Bilgi istendi', alt: 'Üyenin yanıtı bekleniyor' }, 'Sorun ' + v.ad + ' üyesine gönderildi');
    if (is === 'ret') karar(i, { gecmis: 1, sonuc: 'ret', renk: 'off', yazi: 'Reddedildi', alt: deger(g, 'neden'), karar: 'Bugün' }, v.ad + ' için talep reddedildi; üyeye bilgi verildi');
    if (is === 'yonlendir') karar(i, { gecmis: 1, sonuc: 'yonlendir', renk: 'off', yazi: 'Yönlendirildi', alt: deger(g, 'antrenor').split(' · ')[0], karar: 'Bugün' }, v.ad + ' üyesine antrenör önerin gönderildi');
    if (is === 'not') karar(i, { not: deger(g, 'not') }, 'Notun kaydedildi');
    if (window.kbKapat) window.kbKapat();
  }
  function kur(){
    ortak(); danisanlar(); kayit(); if (!L) return;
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
  var AYAR = {"depo": "dadaCheckin:fit", "oturum": "check-in-fit-antrenor", "ilk": {"zeynep-arslan": "2026-11-30", "elif-sahin": "2026-11-09", "mert-kaya": "2026-10-26", "can-ozturk": "2026-11-30", "deniz-yildiz": "2026-09-21", "selin-koc": "2026-10-12"}, "bekleyen": [["zeynep-arslan", 3], ["elif-sahin", 5]]};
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
