/* ÜÇ PANELDE ORTAK · satır ayrıntısı penceresi ve kayıt silme onayı.
   Kural (2026-12-12 · Ekip): listede "Görüntüle" her zaman bir şey açar — düzenleme sayfası olmayan kayıtlarda (fatura, belge, dönem, oturum…) satırın bütün bilgisi pencerede gösterilir. */
(function(){
  'use strict';
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function el(t, c, m){ var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  var ov = null, onceki = null;
  function kapat(){ if (!ov) return; ov.remove(); ov = null; document.removeEventListener('keydown', tus); if (onceki && onceki.focus) onceki.focus(); }
  function tus(e){ if (e.key === 'Escape') kapat(); }
  function ac(tr, dugme){
    kapat(); onceki = dugme;
    var tablo = tr.closest('table'), bas = Array.prototype.slice.call(tablo.querySelectorAll('thead th')), hucre = Array.prototype.slice.call(tr.children), kart = tr.closest('[data-liste]'), ad = (kart && kart.getAttribute('data-liste-ad')) || 'kayıt';
    ov = el('div', 'ft-pencere-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'ftPencereBas');
    var p = el('div', 'ft-pencere'), ust = el('div', 'kb-kap-bas'), bk = el('div'), h = el('h2', '', tr.getAttribute('data-baslik') || 'Kayıt'); h.id = 'ftPencereBas'; h.title = h.textContent; bk.appendChild(h); var kartBas = kart && kart.querySelector('.pc-title'), sayfaBas = document.querySelector('.pnl-page-head h1'); var tur = /^(kayıt|satır)$/i.test(ad) ? ((kartBas && kartBas.textContent.trim()) || (sayfaBas && sayfaBas.textContent.trim()) || 'Kayıt') : ad.charAt(0).toLocaleUpperCase('tr') + ad.slice(1) + ' ayrıntısı'; bk.appendChild(el('div', 'kb-kap-alt', tur));
    var x = el('button', 'kb-kapat'); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'; x.addEventListener('click', kapat);
    ust.appendChild(bk); ust.appendChild(x); p.appendChild(ust);
    var gv = el('div', 'kb-kap-govde'), dl = el('dl', 'kb-ozet-dl ft-pencere-dl');
    /* Ekip revize (15 Ara, Diet'ten bütün markalara): tek ×; Zaman = tarih + saat, Kişi = ad · rol; "Ayrıntı" yalnız gerçek ayrıntı varsa */
    var TARIH = /^(\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}|\d{1,2} (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)[a-zçğıöşü]* \d{4})/, SAAT = /^\d{1,2}[.:]\d{2}$/, zaman = '';
    hucre.forEach(function(td, i){
      if (td.classList.contains('kb-sec-hucre') || td.querySelector('.row-acts')) return;
      var et = (bas[i] && bas[i].textContent.trim()) || 'Bilgi', ana = td.querySelector('.rcp-name'), alt = td.querySelector('.rcp-by, .kb-alt-not');
      var deger = ana ? ana.textContent.trim() : (td.querySelector('.kb-kisa, .pstat, .kb-tarih') || td).textContent.trim();
      var ek = alt ? alt.textContent.replace(/\s+/g, ' ').trim() : '';
      if (!ana && ek && deger.indexOf(ek) !== -1) ek = '';
      if (!deger || deger === '—' && !ek) return;
      if (ana && !TARIH.test(deger)) {
        /* ad sütunu: başlıkta zaten var; alt satırı gerçek ayrıntıysa "Ayrıntı" olarak kalır */
        if (deger !== h.textContent) { dl.appendChild(el('dt', '', et)); dl.appendChild(el('dd', '', deger)); }
        if (ek && ek !== deger) { var etk = /^(Ref:\s*)?(#\d+|[A-ZÇĞİÖŞÜ]{2,}(-[A-Z0-9]+)+)$/.test(ek) ? 'Kayıt no' : /^\S+@\S+$/.test(ek) ? 'E-posta' : 'Ayrıntı'; dl.appendChild(el('dt', '', etk)); dl.appendChild(el('dd', '', ek.replace(/^Ref:\s*/, ''))); }
        return;
      }
      var tarihli = TARIH.test(deger) || TARIH.test(ek);
      var birlesik = ek ? (tarihli && (SAAT.test(ek) || SAAT.test(deger)) ? deger + ' ' + ek : deger + ' · ' + ek) : deger;
      if (!zaman && tarihli) zaman = birlesik;
      dl.appendChild(el('dt', '', et)); dl.appendChild(el('dd', '', birlesik));
    });
    if (zaman) bk.querySelector('.kb-kap-alt').textContent += ' · ' + zaman;
    gv.appendChild(dl); p.appendChild(gv);
    var alt_ = el('div', 'kb-kap-alt-cubuk');
    if (/fatura|belge|dönem|satış|hakediş|rapor/i.test(ad)) { var d = el('button', 'btn btn-acc btn-sm'); d.type = 'button'; d.innerHTML = '<i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i>'; d.appendChild(document.createTextNode('PDF İndir')); d.addEventListener('click', function(){ bildir((tr.getAttribute('data-baslik') || 'Kayıt') + ' indirildi'); }); alt_.appendChild(d); }
    if (alt_.children.length) p.appendChild(alt_); ov.appendChild(p); document.body.appendChild(ov);
    ov.addEventListener('click', function(e){ if (e.target === ov) kapat(); }); document.addEventListener('keydown', tus); x.focus();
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
