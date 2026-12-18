/* ÜÇ PANELDE ORTAK · satır ayrıntısı penceresi ve kayıt silme onayı.
   Kural (2026-12-12 · Ekip): listede "Görüntüle" her zaman bir şey açar — düzenleme sayfası olmayan kayıtlarda (fatura, belge, dönem, oturum…) satırın bütün bilgisi pencerede gösterilir. */
(function(){
  'use strict';
  function bildir(m){ if (window.kbBildir) window.kbBildir(m); }
  function el(t, c, m){ var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  var ov = null, onceki = null;
  function kapat(){ if (!ov) return; ov.remove(); ov = null; document.removeEventListener('keydown', tus); if (onceki && onceki.focus) onceki.focus(); }
  function tus(e){ if (e.key === 'Escape') kapat(); }
  /* Kayıt ayrıntısı penceresi (Ekip 15.12.2026): tek kapatma (sağ üstte ×), başlıkta kaydın türü, altında tarih-saat;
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
    /* alt çubuk (Gastro "Önizle" kalıbı, 16.12.2026 · Ekip: "Çöpe taşı butonu var, çok çirkin"): Kapat | Düzenle.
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
        var sd = dur.filter(function(d){ return d.a === a.ana || d.k === tr.getAttribute('data-durum'); })[0] || dur[0], mid = 'kbAyrDur' + i;
        g = el('div', 'kb-secim is-dolu'); g.setAttribute('data-deger', sd.k); g.setAttribute('data-ayr-durum', '');
        g.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="' + mid + '" aria-expanded="false" aria-haspopup="listbox"><span class="ks-deger"></span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><div class="pnl-menu kb-secim-menu" id="' + mid + '"><div class="kb-secim-liste" role="listbox"></div></div>';
        g.querySelector('.ks-deger').textContent = sd.a; dur.forEach(function(d){ var o = el('button', d === sd ? 'is-sec' : '', d.a); o.type = 'button'; o.setAttribute('data-deger', d.k); o.setAttribute('data-ad', d.a); g.querySelector('.kb-secim-liste').appendChild(o); });
      } else if ((a.ana || '').length > 70) { g = el('textarea', 'ftext'); g.rows = 3; g.value = a.ana; }
      else { g = el('input', 'finput'); g.type = 'text'; g.value = a.ana; }
      g.id = id; if (a.ana_mi) { g.required = true; g.setAttribute('aria-required', 'true'); lb.appendChild(el('span', 'kb-zorunlu', ' *')); }
      sar.appendChild(g);
      if (a.alt && !a.durum) { var ip = el('span', 'fhint', a.alt); sar.appendChild(ip); }
      form.appendChild(sar); girdiler.push({ a: a, g: g });
    });
    var hata = el('p', 'kb-ayrinti-hata'); hata.hidden = true; hata.setAttribute('role', 'alert'); form.appendChild(hata);
    gv.innerHTML = ''; gv.appendChild(form); if (window.kbSecimKur) window.kbSecimKur(gv); if (window.kbKur) window.kbKur(gv);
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
        var a = x.a, ds = x.g.hasAttribute('data-ayr-durum'), v = ds ? temiz(x.g.querySelector('.ks-deger').textContent) : temiz(x.g.value);
        if (ds) { tr.setAttribute('data-durum', x.g.dataset.deger); if (a.anaEl) a.anaEl.lastChild ? (a.anaEl.lastChild.textContent = v) : (a.anaEl.textContent = v); return; }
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

/* ÜÇ PANELDE ORTAK · satır düzenleme formu (2026-12-16).
   KURAL: canlıda düzenlenebilen bir tablo satırı salt okunur "ayrıntı" penceresinde açılmaz; canlıdaki alanların hepsiyle düzenleme çekmecesinde açılır.
   Sözleşme (sayfa yalnız işaretler, davranış burada):
   - Liste kökü  [data-liste][data-satir-form="sablonId"]   isteğe bağlı: data-sirali (sürükle-sırala), data-sira-yaz="{n}. adım",
                 data-diller="tr,en,de,ru,es" (dil sekmeleri), data-satir-baslik="alan" (satırın adı hangi alandan).
   - Şablon      <template id="sablonId" data-baslik="Yeni adım" data-alt="Hazırlanış adımı"> form-grid/frow/finput/ftext/kb-secim/
                 kb-cip-girdi/[data-ft-gorsel]/toggle alanları; her alanda data-alan="ad". Çevrilen alanlarda data-cevrilir.
                 Zorunlu alanda data-zorunlu. Alt çubuk yazılmazsa burada kurulur: Çöpe taşı (yalnız var olan satırda) · İptal · Kaydet.
   - Satır       <tr data-satir data-deger-ALAN="…" data-deger-ALAN-en="…"> ; hücrede gösterilecek değer [data-hucre="ALAN"]
                 (isteğe bağlı data-hucre-ek=" dk"); sıra numarası [data-hucre="sira"].
   - Açan        satıra dokunmak · [data-satir-duzenle] (kalem) · [data-satir-ekle="sablonId"] (Satır Ekle) boş form açar.
   - Kaydet      satırın data-deger-* değerlerini ve hücrelerini yazar, sayfa formunu "kaydedilmemiş" yapar (yayına sayfa kaydıyla geçer).
   - Kilitli     canlıda kilitli satır: <tr data-kilitli="neden"> → çekmece açılmaz, düzenle/sil düğmeleri pasif, neden bildirilir.
   - Silme       ayrı ve onaylı: satırdaki [data-sil] ya da formdaki "Çöpe taşı" → onay penceresi → Çöp (geri alınabilir).
   EK10 (2026-12-16):
   - Çöpsüz sil  satırdaki [data-satir-sil] (ya da <tr data-satir-sil>) → onay → satır listeden kalkar, bildirimde "Geri al"; çekmecedeki
                 düğme "Sil" olur ve aynı işi yapar (çöp sekmesi olmayan listeler: panelden eklenmiş menü kalemleri gibi).
   - Salt alan   <tr data-salt-alan="adres,ad" data-salt-neden="Bu kalemin adresi sabittir"> → çekmecede o [data-alan]'lar salt okunur
                 (readonly/pasif, kilit ikonlu kısa neden altında); zorunluluk denetimine girmez, kaydet değerini değiştirmez.
   - Işık kutusu liste kökünde data-satir-isik (değer isteğe bağlı: görsel alanı, yoksa şablondaki ilk [data-ft-gorsel]) → satırdaki
                 .rcp-thumb'a dokununca görsel büyük açılır (window.kbIsik; çekmece açılmaz). Adres: data-deger-ALAN-url, yoksa küçük resmin kendisi.
   - Çoklu yükle [data-satir-coklu-yukle="sablonId"] (isteğe bağlı data-kabul="image/*") → çoklu dosya seçilir, her dosya yeni satır:
                 görsel alanı dolu (ad + tarayıcı adresi, küçük resim), liste başlık alanı (data-satir-baslik) = uzantısız dosya adı; bildirimde "Geri al".
                 Yeni satır (çekmeceden eklenen de) template[data-satir-ornek]'teki satırın data-durum'unu alır (ör. "bekliyor"), yoksa "aktif".
   - Tek kapak   liste kökünde data-tek-kapak="kapak" → bir satır kapak işaretli kaydedilince ötekilerde kapak kalkar (değer + hücre).
   EK11 (2026-12-16):
   - Yenileme    kb-liste-yenile kabarcıklanır (bubbles): sayfadaki dinleyiciler (nokta sahnesi gibi) eklenen/düzenlenen satırı görür.
   - Sil kilidi  <tr data-sil-kilitli="neden"> → yalnız silme kapalı: çekmece açılır, düzenlenir; satırdaki sil düğmesi ve
                 çekmecedeki Sil/Çöpe taşı pasif, nedeni yanında (data-kilitli ise düzenleme de kapalı; ikisi ayrıdır).
   - Üst sınır   liste kökünde data-en-cok="10" → çöpte olmayan satır sayısı sınıra gelince Satır Ekle ve çoklu yükleme pasif
                 (title + aria-disabled, yanında neden); çoklu yüklemede sınırı aşan dosyalar eklenmez, bildirilir.
   EK12 (2026-12-16 · K3):
   - Tarih alanı .kb-tarih-sec[data-alan] (tarih+saat · data-saatsiz · data-yalniz-saat) okunur/yazılır. Satırda saklanan değer
                 bileşenin kendi değeridir (el.value): "2026-11-23T14:05" · "2026-11-23" · "14:05"; eski "2026-11-23 14.05" / "14.05"
                 de okunur. Hücrede düğmedeki gibi görünür: "23.11.2026 14.05" · "23.11.2026" · "14.05". Boş → "—". */
(function(){
  'use strict';
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function bildir(m, g){ if (window.kbBildir) window.kbBildir(m, g); }
  function temiz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  var DIL_AD = { tr: 'Türkçe', en: 'İngilizce', de: 'Almanca', ru: 'Rusça', es: 'İspanyolca', ar: 'Arapça', fr: 'Fransızca', it: 'İtalyanca' };
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function ozAnahtar(alan, dil){ return 'data-deger-' + alan + (dil && dil !== 'tr' ? '-' + dil : ''); }
  function etiket(el){ var r = el.closest('.frow'); var l = r && r.querySelector('label, .flabel'); return l ? temiz(l.textContent).replace(/\s*\*$/, '') : (el.getAttribute('data-alan') || 'Alan'); }

  /* ---------- alan okuma / yazma ---------- */
  /* zengin metin: data-alan .kb-editor sarmalında ya da .ke-alan üzerinde olabilir; değer editörün kendisinden okunur */
  function edAlan(el){ return el.classList.contains('kb-editor') ? (el.querySelector('.ke-alan') || el) : el; }
  /* tarih-saat seçici (EK12 K3): değer bileşenin el.value biçimi; kurulmamışsa data-deger çevrilir */
  function tsMi(el){ return el.classList && el.classList.contains('kb-tarih-sec') && !el.hasAttribute('data-donem'); }
  function tsDeger(v){ v = temiz(v); var m = v.match(/^(\d{4}-\d{2}-\d{2})(?:[T\s]+(\d{1,2})[.:](\d{2}))?$/) || v.match(/^()(\d{1,2})[.:](\d{2})$/); if (!m) return v; var s = m[2] != null && m[2] !== '' ? (m[2].length < 2 ? '0' : '') + m[2] + ':' + m[3] : ''; return m[1] ? m[1] + (s ? 'T' + s : '') : s; }
  function tsOku(el){ var v = el.value; return typeof v === 'string' ? v : tsDeger(el.dataset.deger || ''); }
  function tsGoster(v){ v = tsDeger(v); var m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/); if (m) return m[3] + '.' + m[2] + '.' + m[1] + (m[4] ? ' ' + m[4] + '.' + m[5] : ''); m = v.match(/^(\d{2}):(\d{2})$/); return m ? m[1] + '.' + m[2] : v; }
  function oku(el){
    el = edAlan(el);
    if (tsMi(el)) return tsOku(el);
    if (el.classList.contains('ke-alan') && el._kbEditor) return el._kbEditor.isEmpty ? '' : el._kbEditor.getHTML();
    if (el.matches('input[type=checkbox]')) return el.checked ? '1' : '';
    if (el.hasAttribute('data-bagla')) return el.kbDeger ? el.kbDeger().join('|') : (el.getAttribute('data-deger') || '');
    if (el.matches('input, textarea, select')) return el.value;
    if (el.classList.contains('kb-secim')) return el.dataset.deger || '';
    if (el.hasAttribute('data-ft-gorsel')) { if (!el.classList.contains('is-dolu')) return ''; return (el.kbGorsel && el.kbGorsel.ad) || 'gorsel'; }
    if (el.classList.contains('kb-dosya')) return $$('.kb-dosya-oge', el).map(function(o){ return o.dataset.ad || ''; }).filter(Boolean).join('|');
    if (el.classList.contains('kb-cip-girdi')) return $$('.kb-cip', el).map(function(c){ return c.dataset.deger; }).join('|');
    if (el.classList.contains('ke-alan')) return el.textContent.trim() ? el.innerHTML : '';
    return temiz(el.textContent);
  }
  function yaz(el, v){
    el = edAlan(el);
    v = v == null ? '' : v;
    if (el.matches('input[type=checkbox]')) { el.checked = !!v; return; }
    if (tsMi(el)) { if (typeof el.value === 'string') el.value = v; else el.dataset.deger = v; return; }
    if (el.matches('input, textarea, select')) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (el.classList.contains('ke-alan')) { if (window.kbEditorYaz) window.kbEditorYaz(el, v || '<p></p>'); else el.innerHTML = v; }
  }
  /* açılmadan önce şablon kopyasına yazılır: bileşenler (görsel, çip) kurulurken değeri görür */
  function onYaz(el, v){
    if (v == null) return;
    el = edAlan(el);
    if (el.matches('input[type=checkbox]')) { if (v) el.setAttribute('checked', ''); else el.removeAttribute('checked'); }
    else if (el.matches('input')) el.setAttribute('value', v);
    else if (el.matches('textarea')) el.textContent = v;
    else if (el.matches('select')) $$('option', el).forEach(function(o){ if (o.value === v) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
    else if (el.hasAttribute('data-ft-gorsel')) { if (v) el.setAttribute('data-ornek', v); else el.removeAttribute('data-ornek'); }
    else if (el.classList.contains('kb-dosya')) { $$('.kb-dosya-oge, .kb-dosya-liste', el).forEach(function(o){ o.remove(); }); var bo = String(el.getAttribute('data-sf-boyut') || '').split('|'); String(v).split('|').filter(Boolean).forEach(function(ad, i){ var o = document.createElement('div'); o.className = 'kb-dosya-oge'; o.setAttribute('data-ad', ad); if (bo[i]) o.setAttribute('data-boyut', bo[i]); el.appendChild(o); }); el.removeAttribute('data-sf-boyut'); }
    else if (el.classList.contains('kb-cip-girdi')) el.setAttribute('data-ilk-deger', v);
    else if (el.classList.contains('kb-secim') || el.hasAttribute('data-bagla')) el.setAttribute('data-deger', v);
    else if (tsMi(el)) el.setAttribute('data-deger', v);  /* bileşen kurulurken okur ("T"/":" biçimini de çözer) */
    else if (el.classList.contains('ke-alan')) el.innerHTML = v;
  }
  /* açıldıktan sonra: seçim kutusu etiketi ve çip değerleri */
  function sonYaz(el, v){
    if (v == null) return;
    if (el.classList.contains('kb-secim')) {
      var o = el.querySelector('button[data-deger="' + String(v).replace(/"/g, '\\"') + '"]'); el.dataset.deger = v; el.classList.toggle('is-dolu', v !== '');
      $$('button[data-deger]', el).forEach(function(x){ x.classList.toggle('is-sec', x === o); });
      var l = el.querySelector('.ks-deger'); if (l && o) l.textContent = o.getAttribute('data-ad') || temiz(o.textContent);
    } else if (el.classList.contains('kb-cip-girdi') && el.kbDegerYaz) el.kbDegerYaz(v);
    else if (tsMi(el) && tsOku(el) !== tsDeger(v)) { if (typeof el.value === 'string') el.value = v; else el.dataset.deger = v; }
  }
  function goster(el, v){
    if (el.matches('input[type=checkbox]')) return v ? (el.getAttribute('data-evet') || 'Evet') : (el.getAttribute('data-hayir') || 'Hayır');
    if (v === '' || v == null) return '—';
    if (tsMi(el)) return tsGoster(v);
    if (el.hasAttribute('data-bagla')) return v.split('|').map(function(x){ return x.split(' · ')[0]; }).join(', ');
    if (el.classList.contains('kb-secim')) { var o = el.querySelector('button[data-deger="' + String(v).replace(/"/g, '\\"') + '"]'); return o ? (o.getAttribute('data-ad') || temiz(o.textContent)) : v; }
    if (el.matches('select')) { var s = el.querySelector('option[value="' + String(v).replace(/"/g, '\\"') + '"]'); return s ? temiz(s.textContent) : v; }
    if (el.hasAttribute('data-ft-gorsel')) return el.getAttribute('data-var') || 'Var';
    if (el.classList.contains('kb-cip-girdi') || el.classList.contains('kb-dosya')) return v.split('|').join(', ');
    if (el.classList.contains('ke-alan') || el.classList.contains('kb-editor')) return temiz(String(v).replace(/<[^>]+>/g, ' '));
    return v;
  }
  /* görsel önizlemesi: yüklenen dosyanın tarayıcı adresi satırda saklanır, çekmece yeniden açılınca resim görünür */
  function gorselUrl(el){ return (el.kbGorsel && el.kbGorsel.url) || ''; }
  function gorselGoster(el, url){ if (url && el.kbGorselYaz) el.kbGorselYaz(url); }
  function alanlar(k){ var g = {}, l = []; $$('[data-alan]', k).forEach(function(el){ var a = el.getAttribute('data-alan'); if (g[a] || el.closest('.kb-kap-alt-cubuk')) return; if (el.matches('input[type=radio]')) return; g[a] = 1; l.push(el); }); return l; }

  /* ---------- EK10: satır başına salt alan ---------- */
  function saltYap(k, tr){
    var neden = temiz(tr.getAttribute('data-salt-neden')) || 'Bu kayıtta bu alan değiştirilemez';
    tr.getAttribute('data-salt-alan').split(',').map(temiz).filter(Boolean).forEach(function(a){
      $$('[data-alan="' + a + '"]', k).forEach(function(el){
        var e2 = edAlan(el);
        if (e2.matches('input, textarea')) { e2.readOnly = true; if (e2.matches('input[type=checkbox], input[type=radio]')) e2.disabled = true; }
        else if (e2.matches('select')) e2.disabled = true;
        else if (e2.classList.contains('ke-alan')) e2.setAttribute('contenteditable', 'false');
        $$('input, textarea, select, button', el).forEach(function(x){ x.disabled = true; });
        el.classList.add('is-salt'); el.setAttribute('aria-readonly', 'true');
        var r = el.closest('.frow') || el.parentNode;
        if (r && !r.querySelector('.kb-salt-neden')) { var n = document.createElement('span'); n.className = 'fhint kb-salt-neden'; n.innerHTML = ik('fa-lock'); n.appendChild(document.createTextNode(neden)); r.appendChild(n); }
      });
    });
  }
  /* EK10: çöpsüz silinen satır (çöp sekmesi olmayan liste) */
  function copsuz(tr){ return tr.hasAttribute('data-satir-sil') || !!tr.querySelector('[data-satir-sil]'); }

  /* ---------- liste yardımcıları ---------- */
  function listeAd(L){ return (L.getAttribute('data-liste-ad') || 'satır'); }
  function buyuk(s){ return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); }
  function govde(L){ return L.querySelector('tbody[data-satirlar]'); }
  function kirlet(L){ L.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: '' } })); }
  function tutamac(tr){
    if (tr.querySelector('.kb-tutamac')) return;
    var h = tr.querySelector('td.kb-ana .rcp-cell') || tr.querySelector('td.kb-ana') || tr.cells[1]; if (!h) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'kb-tutamac'; b.setAttribute('aria-label', 'Sırayı değiştir: sürükleyin ya da ↑/↓'); b.title = 'Sürükleyerek sırala';
    b.innerHTML = ik('fa-grip-vertical'); h.insertBefore(b, h.firstChild);
  }
  function numarala(L){
    var b = L.getAttribute('data-sira-yaz'); if (!b) return;
    $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.dataset.durum !== 'cop'; }).forEach(function(r, i){
      $$('[data-hucre="sira"]', r).forEach(function(h){ h.textContent = b.replace('{n}', i + 1); }); r.setAttribute('data-deger-sira', i + 1);
    });
  }
  /* liste sayacı: eklenen/silinen satırdan sonra "Tümü" çipi gerçek satır sayısını gösterir */
  function yenile(L){ L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); bosDurum(L); isikHazirla(); sinir(L); } /* EK11: kabarcıklanır */
  /* EK11: liste üst sınırı (data-en-cok) */
  function canli(L){ return $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.dataset.durum !== 'cop'; }).length; }
  function enCok(L){ return +L.getAttribute('data-en-cok') || 0; }
  function sinirMetin(L){ return 'En çok ' + enCok(L) + ' ' + listeAd(L) + ' eklenebilir; yenisi için önce birini silin'; }
  function sinir(L){
    var n = enCok(L); if (!n) return; var id = L.getAttribute('data-satir-form'), dolu = canli(L) >= n;
    $$('[data-satir-ekle="' + id + '"], [data-satir-coklu-yukle="' + id + '"]').forEach(function(b){
      b.classList.toggle('is-pasif', dolu); b.setAttribute('aria-disabled', dolu ? 'true' : 'false');
      if (dolu) { if (!b.hasAttribute('data-sf-title')) b.setAttribute('data-sf-title', b.getAttribute('title') || ''); b.title = sinirMetin(L); }
      else if (b.hasAttribute('data-sf-title')) { var e0 = b.getAttribute('data-sf-title'); if (e0) b.title = e0; else b.removeAttribute('title'); b.removeAttribute('data-sf-title'); }
      var nd = b.nextElementSibling && b.nextElementSibling.classList.contains('kb-sinir-neden') ? b.nextElementSibling : null;
      if (dolu && !nd) { nd = document.createElement('span'); nd.className = 'fhint kb-sinir-neden'; nd.innerHTML = ik('fa-circle-info'); nd.appendChild(document.createTextNode('En çok ' + n + ' ' + listeAd(L))); b.parentNode.insertBefore(nd, b.nextSibling); }
      else if (!dolu && nd) nd.parentNode.removeChild(nd);
    });
  }
  document.addEventListener('kb-liste-yenile', function(e){ var L = e.target.closest && e.target.closest('[data-liste][data-satir-form]'); if (L) setTimeout(function(){ sinir(L); }, 0); }); /* çöpe taşıma ve geri alma da sınırı tazeler */
  function say(L){
    var n = $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return r.dataset.durum !== 'cop'; }).length;
    $$('.chip[data-sekme="hepsi"] .ch-cnt', L).forEach(function(c){ c.textContent = n.toLocaleString('tr'); });
  }
  function siraKur(L){
    if (!L.hasAttribute('data-sirali')) return; var tb = govde(L); if (!tb || tb._sfSira) return; tb._sfSira = true;
    tb.setAttribute('data-siralanir', ''); $$('tr[data-satir]', tb).forEach(function(r){ r.setAttribute('data-sira', ''); tutamac(r); });
    if (window.kbKur) window.kbKur(tb);
    tb.addEventListener('kb-sira', function(){ numarala(L); kirlet(L); bildir(L.closest('[data-form]') ? 'Sıra değişti; sayfayı kaydedince geçerli olur' : 'Sıra kaydedildi'); });
  }

  /* ---------- çekmeceyi aç ---------- */
  var SAY = 0;
  function ac(L, tr){
    var id = L.getAttribute('data-satir-form'), s = document.getElementById(id); if (!s || !window.kbAc) return;
    var diller = (s.getAttribute('data-diller') || L.getAttribute('data-diller') || 'tr').split(',').map(temiz).filter(Boolean);
    var t = s.cloneNode(true); t.id = 'kbSfGecici' + (++SAY);
    var c = t.content, ad = listeAd(L);
    /* dil şeridi (çekmece başı) */
    if (diller.length > 1 && !c.querySelector('[data-sf-dil]')) {
      var db = document.createElement('div'); db.className = 'kb-form-bas kb-kap-dil'; db.setAttribute('data-sf-dil-bas', '');
      db.innerHTML = '<div class="kb-dil" role="group" aria-label="İçerik dili" data-sf-dil>' + diller.map(function(d, i){
        return '<button type="button"' + (i ? '' : ' class="is-on"') + ' aria-pressed="' + (i ? 'false' : 'true') + '" data-dil="' + d + '" data-ad="' + (DIL_AD[d] || d.toUpperCase()) + '">' + d.toUpperCase() + (i ? '' : ' · ' + (DIL_AD[d] || '')) + '<span class="kd-etk" hidden></span></button>';
      }).join('') + '</div>';
      c.insertBefore(db, c.firstChild);
    }
    /* alt çubuk */
    var ac_ = c.querySelector('.kb-kap-alt-cubuk');
    if (!ac_) {
      ac_ = document.createElement('div'); ac_.className = 'kb-kap-alt-cubuk';
      ac_.innerHTML = '<button type="button" class="btn btn-ghost btn-sm danger kb-sol" data-satir-sil-form>' + ik('fa-trash') + 'Çöpe taşı</button>'
        + '<button type="button" class="btn btn-ghost btn-sm" data-kapat>İptal</button>'
        + '<button type="button" class="btn btn-acc btn-sm" data-satir-kaydet>' + ik('fa-check') + 'Kaydet</button>';
      c.appendChild(ac_);
    }
    if (!tr || tr.querySelector('[data-sil],[data-satir-sil]')) $$('[data-satir-sil-form]', c).forEach(function(x){ x.remove(); });
    else if (copsuz(tr)) $$('[data-satir-sil-form]', c).forEach(function(x){ x.innerHTML = ik('fa-trash') + 'Sil'; }); /* EK10: çöpsüz liste */
    var bA_ = L.getAttribute('data-satir-baslik') || 'baslik', bE_ = c.querySelector('input[data-alan="' + bA_ + '"]') || c.querySelector('input[data-alan="baslik"],input[data-alan="ad"]'); if (bE_ && /^(text)?$/.test(bE_.getAttribute('type') || '')) bE_.classList.add('kb-buyuk');
    if (tr && tr.hasAttribute('data-sil-kilitli')) $$('[data-satir-sil-form]', c).forEach(function(x){ var nd = tr.getAttribute('data-sil-kilitli') || 'Bu kayıt silinemez'; x.disabled = true; x.setAttribute('aria-disabled', 'true'); x.title = nd;
      var s_ = document.createElement('span'); s_.className = 'fhint kb-sil-neden'; s_.innerHTML = ik('fa-lock'); s_.appendChild(document.createTextNode(nd)); x.parentNode.insertBefore(s_, x.nextSibling); }); /* EK11: yalnız silme kilitli */
    /* değerler (TR) */
    $$('[data-alan]', c).forEach(function(el){ if (!tr) return; var oz = ozAnahtar(el.getAttribute('data-alan')); if (el.classList.contains('kb-dosya') && tr.hasAttribute(oz + '-boyut')) el.setAttribute('data-sf-boyut', tr.getAttribute(oz + '-boyut')); onYaz(el, tr.getAttribute(oz)); });
    t.setAttribute('data-baslik', tr ? (tr.getAttribute('data-baslik') || buyuk(ad)) : (s.getAttribute('data-yeni-baslik') || 'Yeni ' + ad));
    t.setAttribute('data-alt', tr ? (s.getAttribute('data-alt') || buyuk(ad) + ' düzenleniyor') : (s.getAttribute('data-yeni-alt') || buyuk(ad) + ' ekleniyor'));
    /* çeviri belleği */
    var D = {}; diller.forEach(function(d){ D[d] = {}; $$('[data-alan][data-cevrilir]', c).forEach(function(el){ var a = el.getAttribute('data-alan'); D[d][a] = tr ? (tr.getAttribute(ozAnahtar(a, d)) || '') : ''; }); });
    document.body.appendChild(t);
    window.kbAc(t.id, 'pencere', function(k){
      if (tr) $$('[data-alan]', k).forEach(function(el){ var a = el.getAttribute('data-alan'); sonYaz(el, tr.getAttribute(ozAnahtar(a))); if (el.hasAttribute('data-ft-gorsel')) gorselGoster(el, tr.getAttribute(ozAnahtar(a) + '-url')); });
      k._sf = { L: L, tr: tr, D: D, akt: diller[0], diller: diller };
      if (tr && tr.hasAttribute('data-salt-alan')) saltYap(k, tr);
      dilCiz(k);
      var ilk = k.querySelector('.kb-kap-govde input:not([type=hidden]):not([type=checkbox]), .kb-kap-govde textarea'); if (ilk && !tr) setTimeout(function(){ ilk.focus(); }, 280);
    });
    t.remove();
  }

  /* ---------- dil ---------- */
  function sakla(k){ var st = k._sf; $$('[data-alan][data-cevrilir]', k).forEach(function(el){ st.D[st.akt][el.getAttribute('data-alan')] = oku(el); }); }
  function dolu(st, d){ var o = st.D[d] || {}; return Object.keys(o).filter(function(a){ return temiz(String(o[a]).replace(/<[^>]+>/g, '')); }).length; }
  function dilCiz(k){
    var st = k._sf; if (!st) return;
    $$('[data-sf-dil] button[data-dil]', k).forEach(function(b){
      var d = b.getAttribute('data-dil'), on = d === st.akt, n = dolu(st, d), top = Object.keys(st.D[d] || {}).length;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var tr_ = dolu(st, st.diller[0]), p = b.querySelector('.kd-etk'); if (p) { p.hidden = d === st.diller[0] || !tr_ || n >= tr_; p.textContent = n ? 'Eksik' : 'Yok'; } b.setAttribute('data-dil-durum', n >= tr_ && tr_ ? 'tam' : n ? 'eksik' : 'yok');
      b.title = (b.getAttribute('data-ad') || d) + ' · ' + (n ? n + ' / ' + top + ' alan dolu' : 'çeviri eklenmedi');
    });
  }
  function dilGec(k, d){
    var st = k._sf; if (!st || d === st.akt) return; sakla(k); st.akt = d;
    $$('[data-alan][data-cevrilir]', k).forEach(function(el){
      var a = el.getAttribute('data-alan'); yaz(el, st.D[d][a] || '');
      if (el.matches('input, textarea')) el.placeholder = d === 'tr' ? (el.getAttribute('data-ilk-ipucu') || '') : ('TR: ' + temiz(String(st.D.tr[a] || '').replace(/<[^>]+>/g, ' ')).slice(0, 80));
    });
    dilCiz(k); cevirBant(k);
  }
  /* Türkçeden çevir: boş alanlar taslak çeviriyle dolar (v3.js kbCevir) */
  function cevirBant(k){
    var st = k._sf, gv = k.querySelector('.kb-kap-govde'), b = k.querySelector('[data-sf-cevir-bant]'), ana = st.diller[0];
    if (!b) { b = document.createElement('div'); b.className = 'kb-bant bilgi kb-dil-bant'; b.setAttribute('data-sf-cevir-bant', ''); b.innerHTML = ik('fa-language') + '<span>Boş alan sitede Türkçe görünür.</span><button type="button" class="btn btn-ghost btn-sm kb-bant-eylem" data-sf-cevir>Türkçeden Çevir</button>'; var ds = gv.querySelector('[data-sf-dil-bas]'); gv.insertBefore(b, ds ? ds.nextSibling : gv.firstChild);
      b.querySelector('[data-sf-cevir]').addEventListener('click', function(){ sakla(k); var d = st.akt, A = Object.keys(st.D[ana]).filter(function(a){ return temiz(String(st.D[ana][a] || '').replace(/<[^>]+>/g, '')) && !temiz(String(st.D[d][a] || '').replace(/<[^>]+>/g, '')); }); if (!A.length) { bildir('Çevrilecek boş alan yok'); return; }
        window.kbCevir(A.map(function(a){ return st.D[ana][a]; }), d).then(function(Y){ A.forEach(function(a, i){ st.D[d][a] = Y[i]; }); if (st.akt === d) $$('[data-alan][data-cevrilir]', k).forEach(function(el){ yaz(el, st.D[d][el.getAttribute('data-alan')] || ''); }); dilCiz(k); bildir(A.length + ' alan taslak çeviriyle doldu; kontrol edip kaydedin'); }, function(){ bildir('Çeviri alınamadı; yeniden deneyin', null, 'hata'); }); }); }
    b.hidden = st.akt === ana;
  }

  /* ---------- kaydet ---------- */
  function kaydet(k){
    var st = k._sf; if (!st) return; var L = st.L; sakla(k);
    var el_ = alanlar(k), eksik = null;
    $$('.frow.has-error', k).forEach(function(r){ r.classList.remove('has-error'); });
    el_.forEach(function(el){
      if (!el.hasAttribute('data-zorunlu') && !(el.closest('.frow') && el.closest('.frow').querySelector('.req'))) return;
      if (el.closest('[hidden]:not(.sa-form-panel)')) return;  /* koşulla gizlenen alan denetime girmez */
      if (el.classList.contains('is-salt')) return;            /* EK10: satırda salt okunur alan denetime girmez */
      var a = el.getAttribute('data-alan'), v = el.hasAttribute('data-cevrilir') ? (st.D.tr || {})[a] : oku(el);
      if (!temiz(String(v || '').replace(/<[^>]+>/g, ''))) { var r = el.closest('.frow'); if (r) r.classList.add('has-error'); if (!eksik) eksik = el; }
    });
    if (eksik) { if (st.akt !== 'tr' && eksik.hasAttribute('data-cevrilir')) dilGec(k, 'tr'); bildir(etiket(eksik) + ' boş bırakılamaz', null, 'uyari'); if (eksik.focus) eksik.focus(); return; }
    var tr = st.tr, yeni = !tr;
    if (yeni && enCok(L) && canli(L) >= enCok(L)) { bildir(sinirMetin(L), null, 'uyari'); return; } /* EK11 */
    if (yeni) { tr = yeniSatir(L); if (!tr) { bildir('Satır eklenemedi: listede örnek satır yok'); return; } }
    var ara = [];
    el_.forEach(function(el){
      var a = el.getAttribute('data-alan'), cev = el.hasAttribute('data-cevrilir'), v = cev ? (st.D.tr || {})[a] || '' : oku(el);
      tr.setAttribute(ozAnahtar(a), v); if (el.classList.contains('kb-dosya')) { var bz = $$('.kb-dosya-oge', el).map(function(o){ return o.dataset.boyut || ''; }).join('|'); if (bz.replace(/\|/g, '')) tr.setAttribute(ozAnahtar(a) + '-boyut', bz); else tr.removeAttribute(ozAnahtar(a) + '-boyut'); }
      if (el.hasAttribute('data-ft-gorsel')) { var u = gorselUrl(el); if (u) { tr.setAttribute(ozAnahtar(a) + '-url', u); kucukResim(tr, u); } else tr.removeAttribute(ozAnahtar(a) + '-url'); }
      if (v) ara.push(temiz(String(v).replace(/<[^>]+>/g, ' ')));
      if (cev) st.diller.forEach(function(d){ if (d !== 'tr') tr.setAttribute(ozAnahtar(a, d), st.D[d][a] || ''); });
      $$('[data-hucre="' + a + '"]', tr).forEach(function(h){ var g = goster(el, v); h.textContent = g + (g !== '—' && h.getAttribute('data-hucre-ek') ? h.getAttribute('data-hucre-ek') : ''); h.title = g; });
    });
    var bA = L.getAttribute('data-satir-baslik'), bEl = bA ? k.querySelector('[data-alan="' + bA + '"]') : (k.querySelector('[data-alan][data-cevrilir]') || el_[0]);
    var baslik = bEl ? temiz(goster(bEl, tr.getAttribute(ozAnahtar(bEl.getAttribute('data-alan'))))) : '';
    if (baslik && baslik !== '—') { tr.setAttribute('data-baslik', baslik); $$('.kb-onay-kutu', tr).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + baslik); }); }
    /* formda olmayan ama satırda görünen metin (ad, tarih) aramadan düşmez */
    $$('td:not(.kb-onay):not(.kb-islem)', tr).forEach(function(td){ var m = temiz(td.textContent); if (m && ara.indexOf(m) < 0) ara.push(m); });
    tr.setAttribute('data-ara', ara.join(' '));
    var tekK = tekKapak(L, tr, k);
    document.dispatchEvent(new CustomEvent('kb-satir-duzenlendi', { detail: { satir: tr, yeni: yeni } }));
    numarala(L); yenile(L); say(L); kirlet(L);
    if (window.kbSutunSinifla) { var tb_ = tr.closest('table'); if (tb_) window.kbSutunSinifla(tb_); }
    window.kbKapat();
    var BAD = buyuk(listeAd(L));
    /* form içindeki liste sayfa kaydıyla yayına geçer; bağımsız listede kayıt kendisi kaydedilir */
    var ek = (L.closest('[data-form]') ? '; ' + (L.getAttribute('data-kayit-notu') || 'sayfayı kaydedince yayına geçer') : '');
    bildir(BAD + (yeni ? ' eklendi' : ' güncellendi') + (tekK ? '; önceki kapak kaldırıldı' : '') + ek);
  }

  /* ---------- EK10: yeni satır (çekmeceden ekle ve çoklu yükleme ortak) ---------- */
  function yeniSatir(L){
    var tb = govde(L), on = L.querySelector('template[data-satir-ornek]'), oS = on && on.content.querySelector('tr');
    var kaynak = oS || (tb && tb.querySelector('tr[data-satir]'));
    if (!tb || !kaynak) return null;
    var tr = kaynak.cloneNode(true);
    Array.prototype.slice.call(tr.attributes).forEach(function(a){ if (/^data-deger-/.test(a.name)) tr.removeAttribute(a.name); });
    tr.setAttribute('data-satir', 'yeni-' + Date.now() + '-' + (++SAY)); tr.setAttribute('data-durum', (oS && oS.getAttribute('data-durum')) || 'aktif'); tr.setAttribute('data-sf-yeni', ''); tr.hidden = false;
    tr.classList.remove('is-sec', 'is-secili'); $$('.kb-onay-kutu', tr).forEach(function(x){ x.checked = false; });
    ['data-sil-kilitli', 'data-kilitli', 'data-salt-alan', 'data-salt-neden'].forEach(function(a){ tr.removeAttribute(a); }); /* EK11: örnek satırın kilidi yeni satıra geçmez */
    $$('[data-sil], [data-satir-sil], [data-satir-duzenle], .kb-tutamac', tr).forEach(function(b){ if (b.getAttribute('aria-disabled') !== 'true') return; b.disabled = false; b.removeAttribute('aria-disabled'); b.removeAttribute('title'); });
    if (L.hasAttribute('data-sirali')) { tr.setAttribute('data-sira', ''); tutamac(tr); }
    tb.appendChild(tr);
    $$('tbody[data-durum-goster="bos"], tr.kb-bos-satir', L).forEach(function(x){ x.hidden = true; });
    return tr;
  }
  /* satırdaki küçük resim yüklenen görseli gösterir */
  function kucukResim(tr, url){ $$('.rcp-thumb', tr).slice(0, 1).forEach(function(r){ r.style.backgroundImage = 'url("' + url + '")'; }); }
  function dogru(v){ return !!v && v !== '0' && v !== 'false' && v !== 'hayir'; }
  /* EK10: liste kökünde data-tek-kapak="ALAN" → bu satır işaretliyse ötekilerde kalkar; kaldırılan satır sayısını döndürür */
  function tekKapak(L, tr, k){
    var a = L.getAttribute('data-tek-kapak'); if (!a || !dogru(tr.getAttribute(ozAnahtar(a)))) return 0;
    var el = k && k.querySelector('[data-alan="' + a + '"]'), n = 0;
    $$('tbody[data-satirlar] tr[data-satir]', L).forEach(function(r){
      if (r === tr || !dogru(r.getAttribute(ozAnahtar(a)))) return;
      r.setAttribute(ozAnahtar(a), ''); n++;
      $$('[data-hucre="' + a + '"]', r).forEach(function(h){ var g = el ? goster(el, '') : '—'; h.textContent = g; h.title = g; });
    });
    return n;
  }
  /* EK10: [data-satir-coklu-yukle="sablonId"] → her dosya yeni satır (görsel alanı dolu, başlık alanı = uzantısız dosya adı) */
  function cokluYukle(L, b){
    var s = document.getElementById(L.getAttribute('data-satir-form')); if (!s) return;
    var g = s.content.querySelector('[data-ft-gorsel][data-alan]'); if (!g) { bildir('Bu listede görsel alanı yok', null, 'uyari'); return; }
    var gA = g.getAttribute('data-alan'), bA = L.getAttribute('data-satir-baslik');
    var inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.accept = b.getAttribute('data-kabul') || 'image/*'; inp.hidden = true;
    document.body.appendChild(inp);
    inp.addEventListener('change', function(){
      var dosyalar = Array.prototype.slice.call(inp.files || []), eklenen = [], red = 0, fazla = 0; inp.remove();
      var kalan = enCok(L) ? Math.max(0, enCok(L) - canli(L)) : Infinity; /* EK11: üst sınır */
      dosyalar.forEach(function(f){
        if (!/^image\//.test(f.type)) { red++; return; }
        if (eklenen.length >= kalan) { fazla++; return; }
        var tr = yeniSatir(L); if (!tr) return;
        var url = URL.createObjectURL(f), ad = f.name.replace(/\.[^.]+$/, '');
        tr.setAttribute(ozAnahtar(gA), f.name); tr.setAttribute(ozAnahtar(gA) + '-url', url); kucukResim(tr, url);
        if (bA && bA !== gA) tr.setAttribute(ozAnahtar(bA), ad);
        $$('[data-alan]', s.content).forEach(function(el){
          var a = el.getAttribute('data-alan'), v = a === gA ? f.name : a === bA ? ad : '';
          if (a !== gA && a !== bA) tr.setAttribute(ozAnahtar(a), '');
          $$('[data-hucre="' + a + '"]', tr).forEach(function(h){ var x = goster(el, v); h.textContent = x + (x !== '—' && h.getAttribute('data-hucre-ek') ? h.getAttribute('data-hucre-ek') : ''); h.title = x; });
        });
        tr.setAttribute('data-baslik', ad); tr.setAttribute('data-ara', ad + ' ' + f.name);
        $$('.kb-onay-kutu', tr).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + ad); });
        eklenen.push(tr);
      });
      if (red) bildir(red + ' dosya görsel değil; eklenmedi', null, 'uyari');
      if (fazla) bildir(fazla + ' dosya eklenmedi: ' + sinirMetin(L), null, 'uyari');
      if (!eklenen.length) return;
      numarala(L); yenile(L); say(L); kirlet(L);
      if (window.kbSutunSinifla) { var tb_ = govde(L).closest('table'); if (tb_) window.kbSutunSinifla(tb_); }
      var BAD = listeAd(L), ek = (L.closest('[data-form]') ? '; ' + (L.getAttribute('data-kayit-notu') || 'sayfayı kaydedince yayına geçer') : '');
      bildir(eklenen.length + ' ' + BAD + ' eklendi' + ek, function(){ eklenen.forEach(function(r){ r.remove(); }); numarala(L); yenile(L); say(L); });
    });
    inp.click();
  }
  /* EK10: ışık kutusu adresi: satırdaki -url değeri, yoksa küçük resmin kendisi */
  function isikAdres(L, tr, th){
    var a = L.getAttribute('data-satir-isik'), s = document.getElementById(L.getAttribute('data-satir-form'));
    if (!a && s) { var g = s.content.querySelector('[data-ft-gorsel][data-alan]'); if (g) a = g.getAttribute('data-alan'); }
    var u = a && tr.getAttribute(ozAnahtar(a) + '-url'); if (u) return u;
    if (th.tagName === 'IMG') return th.currentSrc || th.src;
    var m = /url\("?([^")]+)"?\)/.exec(getComputedStyle(th).backgroundImage || ''); return m ? m[1] : '';
  }
  function isikAc(L, tr, th){
    var u = isikAdres(L, tr, th); if (!u) { bildir('Bu satırda görsel yok', null, 'uyari'); return; }
    if (window.kbIsik) window.kbIsik(u, tr.getAttribute('data-baslik') || ''); else window.open(u, '_blank');
  }

  /* ---------- sil (ayrı ve onaylı) ---------- */
  function yeniSil(tr){
    var L = tr.closest('[data-satir-form]'), BAD = buyuk(listeAd(L || tr));
    window.kbOnay({ tehlike: true, baslik: BAD + ' silinsin mi?', metin: '“' + (tr.getAttribute('data-baslik') || BAD) + '” bu listeden kaldırılır. ' + (L && L.closest('[data-form]') ? 'Sayfayı kaydetmeden önce geri alınabilir.' : 'Bildirimdeki “Geri al” ile geri alınabilir.'), evet: 'Sil',
      evetIs: function(){ var ust = tr.parentNode, son = tr.nextSibling; tr.remove(); if (L) { numarala(L); yenile(L); say(L); kirlet(L); } bildir(BAD + ' silindi', function(){ ust.insertBefore(tr, son); if (L) { numarala(L); yenile(L); say(L); } }); } });
  }

  /* ---------- olaylar ---------- */
  document.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return;
    var ek = t.closest('[data-satir-ekle]');
    if (ek) { var L0 = document.querySelector('[data-satir-form="' + ek.getAttribute('data-satir-ekle') + '"]') || ek.closest('[data-satir-form]'); if (L0) { e.preventDefault(); e.stopPropagation(); if (enCok(L0) && canli(L0) >= enCok(L0)) { bildir(sinirMetin(L0), null, 'uyari'); return; } ac(L0, null); } return; }
    var kap = t.closest('.kb-cekmece, .kb-pencere');
    if (kap && kap._sf) {
      var db = t.closest('[data-sf-dil] button[data-dil]'); if (db) { e.preventDefault(); dilGec(kap, db.getAttribute('data-dil')); return; }
      if (t.closest('[data-satir-kaydet]')) { e.preventDefault(); kaydet(kap); return; }
      if (t.closest('[data-satir-sil-form]')) {
        e.preventDefault(); var r = kap._sf.tr; window.kbKapat(); if (!r) return;
        if (r.hasAttribute('data-sf-yeni') || copsuz(r)) { yeniSil(r); return; } /* EK10: çöpsüz listede doğrudan sil (onay + geri al) */
        var s = r.querySelector('[data-sil]'); if (s) s.click(); else yeniSil(r); return;
      }
    }
    var sl = t.closest('tr[data-sf-yeni] [data-sil]'); if (sl) { e.preventDefault(); e.stopPropagation(); yeniSil(sl.closest('tr')); return; }
    /* EK10: çöpsüz sil · çoklu yükleme */
    var ss = t.closest('[data-satir-form] tr[data-satir] [data-satir-sil]');
    if (ss) { e.preventDefault(); e.stopPropagation(); var rs = ss.closest('tr'); if (rs.hasAttribute('data-sil-kilitli')) { bildir(rs.getAttribute('data-sil-kilitli') || 'Bu kayıt silinemez', null, 'uyari'); return; } if (rs.hasAttribute('data-kilitli')) { bildir(rs.getAttribute('data-kilitli') || 'Bu satır kilitli; silinemez'); return; } yeniSil(rs); return; }
    var cy = t.closest('[data-satir-coklu-yukle]');
    if (cy) { var L1 = document.querySelector('[data-satir-form="' + cy.getAttribute('data-satir-coklu-yukle') + '"]') || cy.closest('[data-satir-form]'); if (L1) { e.preventDefault(); e.stopPropagation(); if (enCok(L1) && canli(L1) >= enCok(L1)) { bildir(sinirMetin(L1), null, 'uyari'); return; } cokluYukle(L1, cy); } return; }
    var tr = t.closest('tr[data-satir]'); if (!tr) return;
    var L = tr.closest('[data-satir-form]'); if (!L) return;
    var du = t.closest('[data-satir-duzenle]');
    if (!du && t.closest('button, a, input, label, select, textarea, .kb-tutamac, .row-acts, .kb-sec-hucre')) return;
    if (tr.dataset.durum === 'cop') return;
    if (tr.hasAttribute('data-kilitli')) { e.preventDefault(); bildir(tr.getAttribute('data-kilitli') || 'Bu satır kilitli; değiştirilemez'); return; }
    e.preventDefault(); ac(L, tr);
  });
  /* EK10: ışık kutusu — data-satir-isik listesinde küçük resme dokunmak çekmeceyi değil görseli açar (satırın kendi tıklamasından önce) */
  function isikHedef(t){ var th = t.closest && t.closest('[data-satir-isik] tr[data-satir] .rcp-thumb'); if (!th) return null; var tr = th.closest('tr[data-satir]'); return tr.dataset.durum === 'cop' ? null : { th: th, tr: tr, L: tr.closest('[data-satir-isik]') }; }
  document.addEventListener('click', function(e){ var h = isikHedef(e.target); if (!h) return; e.preventDefault(); e.stopPropagation(); isikAc(h.L, h.tr, h.th); }, true);
  document.addEventListener('keydown', function(e){ if (e.key !== 'Enter' && e.key !== ' ') return; var h = isikHedef(e.target); if (!h || e.target !== h.th) return; e.preventDefault(); e.stopPropagation(); isikAc(h.L, h.tr, h.th); }, true);
  /* klavye: satır odaktayken Enter düzenleme çekmecesini açar */
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' || !e.target.closest) return;
    var tr = e.target.closest('tr[data-satir]'); if (!tr || e.target !== tr) return; var L = tr.closest('[data-satir-form]'); if (L) { e.preventDefault(); ac(L, tr); }
  });
  /* boş liste: hiç kaydı olmayan listede "süzgeçle bulunamadı" değil, listenin kendi boş durumu ("Henüz … yok") görünür */
  function bosDurum(L){
    if (/[?&]durum=(yukleniyor|hata|bos)\b/.test(location.search)) return;
    var bos = L.querySelector('tbody[data-durum-goster="bos"]'); if (!bos) return;
    var cop = L.querySelector('.chip.kb-cop.is-on, .chip[data-sekme="cop"].is-on');
    var n = $$('tbody[data-satirlar] tr[data-satir]', L).filter(function(r){ return cop ? r.dataset.durum === 'cop' : r.dataset.durum !== 'cop'; }).length;
    var ara = L.querySelector('[data-liste-ara]'), suz = ara && ara.value.trim();
    var hic = !n && !suz; bos.hidden = !hic;
    var gorunen = $$('tbody[data-satirlar] tr[data-satir]', L).some(function(r){ return !r.hidden; });
    $$('tr.kb-bos-satir', L).forEach(function(x){ if (hic || gorunen) x.hidden = true; });
  }
  function kilitle(){
    $$('tr[data-sil-kilitli]').forEach(function(tr){ $$('[data-sil], [data-satir-sil]', tr).forEach(function(b){ b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.title = tr.getAttribute('data-sil-kilitli') || 'Bu kayıt silinemez'; }); }); /* EK11 */
    $$('tr[data-kilitli]').forEach(function(tr){ $$('[data-satir-duzenle], [data-sil], [data-satir-sil], .kb-tutamac', tr).forEach(function(b){ b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.title = tr.getAttribute('data-kilitli') || 'Kilitli'; }); }); }
  /* EK10: ışık kutulu listede küçük resim düğme gibi davranır (odaklanır, okunur); yeni eklenen satırlarda da */
  function isikHazirla(){ $$('[data-satir-isik] tr[data-satir] .rcp-thumb:not([data-isik-hazir])').forEach(function(th){ th.setAttribute('data-isik-hazir', ''); th.removeAttribute('aria-hidden'); th.setAttribute('role', 'button'); th.setAttribute('tabindex', '0'); th.setAttribute('aria-label', 'Büyüt: ' + (th.closest('tr').getAttribute('data-baslik') || 'görsel')); }); }
  function kur(){
    $$('[data-satir-form]').forEach(function(L){ siraKur(L); numarala(L); sinir(L); });
    kilitle(); isikHazirla();
    $$('[data-liste]').forEach(function(L){ L.addEventListener('kb-liste-suzuldu', function(){ setTimeout(function(){ bosDurum(L); }, 0); }); bosDurum(L); });
  }
  window.kbSatirForm = { ac: ac, kur: kur };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
