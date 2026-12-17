/* ÜÇ PANELDE ORTAK · satır ayrıntısı penceresi ve kayıt silme onayı.
   Kural (2026-12-12 · Beyar): listede "Görüntüle" her zaman bir şey açar — düzenleme sayfası olmayan kayıtlarda (fatura, belge, dönem, oturum…) satırın bütün bilgisi pencerede gösterilir. */
(function(){
  'use strict';
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function el(t, c, m){ var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  var ov = null, onceki = null;
  function kapat(){ if (!ov) return; ov.remove(); ov = null; document.removeEventListener('keydown', tus); if (onceki && onceki.focus) onceki.focus(); }
  function tus(e){ if (e.key === 'Escape') kapat(); }
  /* Kayıt ayrıntısı penceresi (Beyar 15.12.2026): tek kapatma (sağ üstte ×), başlıkta kaydın türü, altında tarih-saat;
     gövdede etiket-değer alanları. Hücre okuma: ana metin (.rcp-name / .kb-kisa / .pstat) + alt metin (.rcp-by / .kb-alt-not)
     tek değerde birleşir: tarih + saat → "26.11.2026 18:09", ad + rol → "Ad Soyad · Rol". Alt çubuk yalnız gerçek işlem varsa. */
  var TARIH = /^(\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}|\d{1,2} (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)[a-zçğıöşü]*\.?( \d{4})?)/i;
  var SAAT = /^\d{1,2}[:.]\d{2}(\s*[–-]\s*\d{1,2}[:.]\d{2})?$/;
  function temiz(s){ return (s || '').replace(/\s+/g, ' ').trim(); }
  function hucreOku(td){
    var anaEl = td.querySelector('.rcp-name') || td.querySelector('.kb-kisa, .pstat, .kb-tarih');
    var altEl = td.querySelector('.rcp-by, .kb-alt-not');
    var ana = temiz(anaEl ? anaEl.textContent : td.textContent), alt = temiz(altEl ? altEl.textContent : '');
    if (!anaEl && alt) ana = temiz(td.textContent.replace(altEl.textContent, ''));
    if (alt === ana) alt = '';
    var durum = td.querySelector('.pstat');
    return { ana: ana, alt: alt, tarih: TARIH.test(ana), saat: SAAT.test(alt), durum: durum ? durum.className : '', anaEl: durum || anaEl, td: td };
  }
  function birlestir(h){ if (!h.alt) return h.ana; return h.ana + (h.tarih && h.saat ? ' ' : ' · ') + h.alt; }
  function ac(tr, dugme){
    kapat(); onceki = dugme;
    var tablo = tr.closest('table'), bas = Array.prototype.slice.call(tablo.querySelectorAll('thead th')), hucre = Array.prototype.slice.call(tr.children), kart = tr.closest('[data-liste]'), ad = (kart && kart.getAttribute('data-liste-ad')) || 'kayıt';
    var alanlar = [], anaAlan = null, eylem = null;
    hucre.forEach(function(td, i){
      if (td.classList.contains('kb-sec-hucre')) return;
      if (td.querySelector('.row-acts')) { eylem = td; return; }
      var h = hucreOku(td); if (!h.ana || h.ana === '—' || h.ana === '-') return;
      h.et = temiz(bas[i] && bas[i].textContent) || 'Bilgi'; h.ana_mi = td.classList.contains('kb-ana');
      if (h.ana_mi) anaAlan = h; alanlar.push(h);
    });
    var baslik, altBaslik = '', kullanilan = [];
    if (anaAlan && anaAlan.tarih) {
      /* olay kaydı (ana sütun zaman): başlık = işlem türü · konu, altında tarih-saat */
      var tur = alanlar.filter(function(a){ return a.durum && !a.ana_mi; })[0], konu = alanlar.filter(function(a){ return !a.ana_mi && !a.durum && !a.tarih; })[0];
      baslik = [tur && tur.ana, konu && konu.ana.split(' · ')[0]].filter(Boolean).join(' · ') || tr.getAttribute('data-baslik') || 'Kayıt';
      altBaslik = birlestir(anaAlan); kullanilan = [anaAlan, tur];
    } else {
      baslik = (anaAlan && anaAlan.ana) || tr.getAttribute('data-baslik') || 'Kayıt';
      var zaman = alanlar.filter(function(a){ return !a.ana_mi && a.tarih; })[0];
      if (zaman) { altBaslik = birlestir(zaman); kullanilan = [zaman]; }
      else if (anaAlan && TARIH.test(anaAlan.alt)) altBaslik = anaAlan.alt;
      if (anaAlan) kullanilan.push(anaAlan);
    }
    ov = el('div', 'ft-pencere-ov kb-ayrinti-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'ftPencereBas');
    var p = el('div', 'ft-pencere kb-ayrinti'), ust = el('div', 'kb-kap-bas'), bk = el('div'), h = el('h2', '', baslik); h.id = 'ftPencereBas'; h.title = baslik; bk.appendChild(h);
    bk.appendChild(el('div', 'kb-kap-alt', altBaslik || (ad.charAt(0).toLocaleUpperCase('tr') + ad.slice(1) + ' ayrıntısı')));
    var x = el('button', 'kb-kapat'); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'; x.addEventListener('click', kapat);
    ust.appendChild(bk); ust.appendChild(x); p.appendChild(ust);
    var gv = el('div', 'kb-kap-govde'), dl = el('dl', 'kb-ayrinti-dl');
    function satir(et, deger, durum){ var dd = el('dd'); if (durum) { var s = el('span', durum, deger); dd.appendChild(s); } else dd.textContent = deger; dl.appendChild(el('dt', '', et)); dl.appendChild(dd); }
    alanlar.forEach(function(a){
      if (a.ana_mi) { if (a.alt && kullanilan.indexOf(a) >= 0 && !a.tarih && a.alt !== altBaslik) satir('Ayrıntı', a.alt); if (!anaAlan.tarih || kullanilan.indexOf(a) >= 0) return; }
      if (kullanilan.indexOf(a) >= 0) return;
      satir(a.et, birlestir(a), a.durum && !a.alt ? a.durum : '');
    });
    if (!dl.children.length) satir('Bilgi', 'Bu kayıt için gösterilecek ek bilgi yok');
    gv.appendChild(dl); p.appendChild(gv);
    /* alt çubuk (Gastro "Önizle" kalıbı, 16.12.2026 · Beyar: "Çöpe taşı butonu var, çok çirkin"): Kapat | Düzenle.
       Silme pencerede yok: satırdaki çöp düğmesi onay penceresiyle ayrı çalışır. Düzenleme sayfası olan kayıt sayfaya gider;
       olmayan kayıtta "Düzenle" aynı pencereyi forma çevirir (alanlar, durum seçimi, İptal | Kaydet) ve satıra yazar. */
    var alt_ = el('div', 'kb-kap-alt-cubuk');
    var kp = el('button', 'btn btn-ghost btn-sm kb-sol', 'Kapat'); kp.type = 'button'; kp.addEventListener('click', kapat); alt_.appendChild(kp);
    if (/fatura|belge|dönem|satış|hakediş|rapor/i.test(ad)) { var d = el('button', 'btn btn-ghost btn-sm'); d.type = 'button'; d.innerHTML = '<i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i>'; d.appendChild(document.createTextNode('PDF İndir')); d.addEventListener('click', function(){ bildir(baslik + ' indirildi'); }); alt_.appendChild(d); }
    var duz = eylem && (eylem.querySelector('a[href][aria-label="Düzenle"]') || eylem.querySelector('a[href][title="Düzenle"]'));
    if (duz) { var e = el('a', 'btn btn-acc btn-sm'); e.href = duz.getAttribute('href'); e.innerHTML = '<i class="fa-solid fa-pen" aria-hidden="true"></i>'; e.appendChild(document.createTextNode('Düzenle')); alt_.appendChild(e); }
    else if (alanlar.length && !(kart && kart.hasAttribute('data-salt-okunur'))) {
      var db = el('button', 'btn btn-acc btn-sm'); db.type = 'button'; db.innerHTML = '<i class="fa-solid fa-pen" aria-hidden="true"></i>'; db.appendChild(document.createTextNode('Düzenle'));
      db.addEventListener('click', function(){ duzenle(p, gv, alt_, alanlar, tr, kart, baslik, h); }); alt_.appendChild(db);
    }
    p.appendChild(alt_);
    ov.appendChild(p); document.body.appendChild(ov);
    ov.addEventListener('click', function(e){ if (e.target === ov) kapat(); }); document.addEventListener('keydown', tus); x.focus();
  }
  function durumlar(kart){
    if (!kart) return [];
    var gor = {};
    return Array.prototype.slice.call(kart.querySelectorAll('[data-sekme]')).filter(function(c){ var k = c.getAttribute('data-sekme'); if (!k || k === 'hepsi' || k === 'cop' || gor[k]) return false; gor[k] = 1; return true; })
      .map(function(c){ var s = c.cloneNode(true), n = s.querySelector('.ch-cnt'); if (n) n.remove(); return { k: c.getAttribute('data-sekme'), a: temiz(s.textContent) }; });
  }
  function duzenle(p, gv, alt_, alanlar, tr, kart, baslik, h2){
    var form = el('form', 'kb-ayrinti-form'); form.noValidate = true; var girdiler = [], dur = durumlar(kart);
    alanlar.forEach(function(a, i){
      if (!a.anaEl && !a.td) return;
      var id = 'kbAyr' + i, sar = el('div', 'frow'), lb = el('label', '', a.et); lb.htmlFor = id; sar.appendChild(lb);
      var g;
      if (a.durum && dur.length) {
        g = el('select', 'finput'); dur.forEach(function(d){ var o = el('option', '', d.a); o.value = d.k; if (d.a === a.ana || d.k === tr.getAttribute('data-durum')) o.selected = true; g.appendChild(o); });
      } else if ((a.ana || '').length > 70) { g = el('textarea', 'ftext'); g.rows = 3; g.value = a.ana; }
      else { g = el('input', 'finput'); g.type = 'text'; g.value = a.ana; }
      g.id = id; if (a.ana_mi) { g.required = true; g.setAttribute('aria-required', 'true'); lb.appendChild(el('span', 'kb-zorunlu', ' *')); }
      sar.appendChild(g);
      if (a.alt && !a.durum) { var ip = el('span', 'fhint', a.alt); sar.appendChild(ip); }
      form.appendChild(sar); girdiler.push({ a: a, g: g });
    });
    var hata = el('p', 'kb-ayrinti-hata'); hata.hidden = true; hata.setAttribute('role', 'alert'); form.appendChild(hata);
    gv.innerHTML = ''; gv.appendChild(form);
    alt_.innerHTML = '';
    var ip = el('button', 'btn btn-ghost btn-sm kb-sol', 'İptal'); ip.type = 'button'; ip.addEventListener('click', kapat);
    var ky = el('button', 'btn btn-acc btn-sm'); ky.type = 'submit'; ky.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i>'; ky.appendChild(document.createTextNode('Kaydet')); ky.setAttribute('form', 'kbAyrintiForm'); form.id = 'kbAyrintiForm';
    alt_.appendChild(ip); alt_.appendChild(ky);
    h2.textContent = baslik + ' · düzenle';
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var bos = girdiler.filter(function(x){ return x.g.required && !temiz(x.g.value); })[0];
      if (bos) { hata.hidden = false; hata.textContent = bos.a.et + ' boş bırakılamaz.'; bos.g.setAttribute('aria-invalid', 'true'); bos.g.focus(); return; }
      girdiler.forEach(function(x){
        var a = x.a, v = x.g.tagName === 'SELECT' ? x.g.options[x.g.selectedIndex].text : temiz(x.g.value);
        if (x.g.tagName === 'SELECT') { tr.setAttribute('data-durum', x.g.value); if (a.anaEl) a.anaEl.lastChild ? (a.anaEl.lastChild.textContent = v) : (a.anaEl.textContent = v); return; }
        if (v === a.ana) return;
        if (a.anaEl) { a.anaEl.textContent = v; } else { a.td.textContent = v; }
        if (a.ana_mi) tr.setAttribute('data-baslik', v);
      });
      kapat(); bildir(temiz(girdiler[0] && girdiler[0].a.ana_mi ? girdiler[0].g.value : baslik) + ' kaydedildi');
      document.dispatchEvent(new CustomEvent('kb-satir-duzenlendi', { detail: { satir: tr } }));
    });
    var ilk = form.querySelector('input,select,textarea'); if (ilk) ilk.focus();
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-satir-detay]'); if (!b) return;
    var tr = b.closest('tr'); if (tr) { e.preventDefault(); ac(tr, b); }
  });
  /* kayıt silme: ilk dokunuş onay ister, ikinci dokunuş siler ve listeye döner */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-kayit-sil]'); if (!b) return;
    if (!b.classList.contains('is-onay')) { b.classList.add('is-onay'); b.setAttribute('data-ilk', b.textContent); b.lastChild.textContent = 'Silmek için yeniden dokunun'; setTimeout(function(){ if (b.isConnected && b.classList.contains('is-onay')) { b.classList.remove('is-onay'); b.lastChild.textContent = b.getAttribute('data-ad') || 'Sil'; } }, 5000); return; }
    bildir((b.getAttribute('data-kayit-sil') || 'Kayıt') + ' çöpe taşındı; 30 gün içinde geri alınabilir'); var h = b.getAttribute('data-don'); if (h) setTimeout(function(){ location.href = h; }, 900);
  });
  /* yeni kayıtta (?yeni=1) silme düğmesi görünmez */
  if (/[?&]yeni=1/.test(location.search)) Array.prototype.forEach.call(document.querySelectorAll('[data-kayit-sil]'), function(b){ b.hidden = true; });
})();

/* Revize 1 · tablo sütunları — metin sütunu esnek ve geniş, kısa sütunlar sabit dar (hece hece kırılma yok).
   Her tablonun sütunları içeriğine göre sınıflanır: uzun düz yazı → .kb-metin · boşluksuz uzun dizi (adres, yol) → .kb-url (tek satır, …)
   · kısa değer → .kb-dar. Ad sütunu (.kb-ana), seçim kutusu ve işlem sütunu kendi kuralında kalır. Diet ile aynı sınıf adları. */
(function(){
  function sinifla(t){
    var bas = t.tHead && t.tHead.rows[0]; if (!bas || t.hasAttribute('data-sutun-sabit')) return;
    var satirlar = []; Array.prototype.forEach.call(t.tBodies, function(tb){ Array.prototype.forEach.call(tb.rows, function(r){ if (r.cells.length === bas.cells.length) satirlar.push(r); }); });
    if (!satirlar.length) return;
    var metinVar = false;
    Array.prototype.forEach.call(bas.cells, function(th, i){
      if (th.classList.contains('kb-sec-hucre') || th.classList.contains('kb-ana') || i === bas.cells.length - 1 && satirlar[0].cells[i].querySelector('.row-acts,.kg-acts,button')) return;
      var top = 0, say = 0, enUzun = 0, bosluklu = 0;
      satirlar.forEach(function(r){ var c = r.cells[i]; if (!c || c.classList.contains('kb-ana')) return; var m = (c.textContent || '').replace(/\s+/g, ' ').trim(); if (!m || m === '—') return; say++; top += m.length; if (/ /.test(m)) bosluklu++; m.split(' ').forEach(function(k){ if (k.length > enUzun) enUzun = k.length; }); });
      if (!say) return;
      var ort = top / say, tur = ort >= 34 && bosluklu * 2 >= say ? 'kb-metin' : enUzun >= 22 ? 'kb-url' : 'kb-dar';
      if (tur === 'kb-metin') metinVar = true;
      th.classList.add(tur); satirlar.forEach(function(r){ var c = r.cells[i]; if (c) { c.classList.add(tur); if (tur === 'kb-url' && !c.title) c.title = (c.textContent || '').trim(); } });
    });
    t.classList.toggle('has-metin', metinVar);
  }
  function hepsi(){ Array.prototype.forEach.call(document.querySelectorAll('.pnl-main table'), sinifla); }
  window.kbSutunSinifla = sinifla;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hepsi); else hepsi();
})();
