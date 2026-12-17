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
    function gonder(){
      var m = (girdi.value || '').trim(); if (!m) { bildir('Önce mesajınızı yazın'); girdi.focus(); return; }
      var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return;
      var b = document.createElement('div'); b.className = 'dp-msj ben'; b.appendChild(document.createTextNode(m));
      var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); a.appendChild(b); a.scrollTop = a.scrollHeight; tik(b, false); setTimeout(function(){ tik(b, true); }, 1200);
      var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Siz: ' + m;
      girdi.value = '';
    }
    var dugme = S.querySelector('[data-dp-gonder]'); if (dugme) dugme.addEventListener('click', gonder);
    /* okundu işareti: gönderilen mesaj tek tik, kısa süre sonra çift tik */
    function tik(b, okundu){ var t = b.querySelector('time'); if (!t) return; var i = t.querySelector('.dp-tik') || t.appendChild(document.createElement('i')); i.className = 'dp-tik fa-solid ' + (okundu ? 'fa-check-double okundu' : 'fa-check'); i.setAttribute('aria-label', okundu ? 'Okundu' : 'Gönderildi'); }
    her('.dp-msj.ben', function(b){ tik(b, true); }, S);
    function balon(sinif){ var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return null; var b = document.createElement('div'); b.className = 'dp-msj ben ' + sinif; a.appendChild(b); return b; }
    function bitir(b, ozet){ var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); tik(b, false); setTimeout(function(){ tik(b, true); }, 1200); var a = b.parentNode; a.scrollTop = a.scrollHeight; var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Siz: ' + ozet; }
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
  her('.dp-donem', function(D){ her('.chip', function(c){ c.addEventListener('click', function(){ her('.chip', function(x){ x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); }, D); bildir(c.textContent.trim() + ' dönemi gösteriliyor'); }); }, D); });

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
      if (sl) { if (f.classList.contains('is-kapak')) { bildir('Kapak görseli kaldırılamaz; önce başka bir görseli kapak yapın'); return; } f.remove(); sayac(); bildir('Görsel kaldırıldı'); }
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

  /* ---- talep kabul / ret ---- */
  her('.dp-talep', function(T){
    her('[data-dp-karar]', function(b){ b.addEventListener('click', function(){
      var kabul = b.getAttribute('data-dp-karar') === 'kabul', s = T.querySelector('.dt-sonuc');
      T.classList.add('is-bitti'); if (s) { s.textContent = kabul ? (b.getAttribute('data-kabul-metin') || 'Kabul edildi') : 'Reddedildi'; s.className = 'pstat dt-sonuc ' + (kabul ? 'ok' : 'warm'); }
      var say = document.querySelector('[data-dp-bekleyen]'); if (say) say.textContent = document.querySelectorAll('.dp-talep:not(.is-bitti)').length;
      bildir(b.getAttribute('data-mesaj') || (kabul ? 'Talep kabul edildi' : 'Talep reddedildi'));
    }); }, T);
  });
})();
