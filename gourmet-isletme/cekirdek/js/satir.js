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
   - Silme       ayrı ve onaylı: satırdaki [data-sil] ya da formdaki "Çöpe taşı" → onay penceresi → Çöp (geri alınabilir). */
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
  function oku(el){
    if (el.matches('input[type=checkbox]')) return el.checked ? '1' : '';
    if (el.matches('input, textarea, select')) return el.value;
    if (el.classList.contains('kb-secim')) return el.dataset.deger || '';
    if (el.hasAttribute('data-ft-gorsel')) { if (!el.classList.contains('is-dolu')) return ''; var b = el.querySelector('.fm-dolu b'); return temiz(b && b.textContent) || 'gorsel'; }
    if (el.classList.contains('kb-cip-girdi')) return $$('.kb-cip', el).map(function(c){ return c.dataset.deger; }).join('|');
    if (el.classList.contains('ke-alan')) return el.textContent.trim() ? el.innerHTML : '';
    return temiz(el.textContent);
  }
  function yaz(el, v){
    v = v == null ? '' : v;
    if (el.matches('input[type=checkbox]')) { el.checked = !!v; return; }
    if (el.matches('input, textarea, select')) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (el.classList.contains('ke-alan')) { if (window.kbEditorYaz) window.kbEditorYaz(el, v || '<p></p>'); else el.innerHTML = v; }
  }
  /* açılmadan önce şablon kopyasına yazılır: bileşenler (görsel, çip) kurulurken değeri görür */
  function onYaz(el, v){
    if (v == null) return;
    if (el.matches('input[type=checkbox]')) { if (v) el.setAttribute('checked', ''); else el.removeAttribute('checked'); }
    else if (el.matches('input')) el.setAttribute('value', v);
    else if (el.matches('textarea')) el.textContent = v;
    else if (el.matches('select')) $$('option', el).forEach(function(o){ if (o.value === v) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
    else if (el.hasAttribute('data-ft-gorsel')) { if (v) el.setAttribute('data-ornek', v); else el.removeAttribute('data-ornek'); }
    else if (el.classList.contains('kb-cip-girdi')) el.setAttribute('data-ilk-deger', v);
    else if (el.classList.contains('kb-secim')) el.setAttribute('data-deger', v);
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
  }
  function goster(el, v){
    if (el.matches('input[type=checkbox]')) return v ? (el.getAttribute('data-evet') || 'Evet') : (el.getAttribute('data-hayir') || 'Hayır');
    if (v === '' || v == null) return '—';
    if (el.classList.contains('kb-secim')) { var o = el.querySelector('button[data-deger="' + String(v).replace(/"/g, '\\"') + '"]'); return o ? (o.getAttribute('data-ad') || temiz(o.textContent)) : v; }
    if (el.matches('select')) { var s = el.querySelector('option[value="' + String(v).replace(/"/g, '\\"') + '"]'); return s ? temiz(s.textContent) : v; }
    if (el.hasAttribute('data-ft-gorsel')) return el.getAttribute('data-var') || 'Var';
    if (el.classList.contains('kb-cip-girdi')) return v.split('|').join(', ');
    if (el.classList.contains('ke-alan')) return temiz(String(v).replace(/<[^>]+>/g, ' '));
    return v;
  }
  function alanlar(k){ var g = {}, l = []; $$('[data-alan]', k).forEach(function(el){ var a = el.getAttribute('data-alan'); if (g[a] || el.closest('.kb-kap-alt-cubuk')) return; if (el.matches('input[type=radio]')) return; g[a] = 1; l.push(el); }); return l; }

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
        return '<button type="button"' + (i ? '' : ' class="is-on"') + ' aria-pressed="' + (i ? 'false' : 'true') + '" data-dil="' + d + '" data-ad="' + (DIL_AD[d] || d.toUpperCase()) + '">' + d.toUpperCase() + (i ? '' : ' · ' + (DIL_AD[d] || '')) + '<span class="fd-nokta"></span></button>';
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
    if (!tr) $$('[data-satir-sil-form]', c).forEach(function(x){ x.remove(); });
    /* değerler (TR) */
    $$('[data-alan]', c).forEach(function(el){ if (tr) onYaz(el, tr.getAttribute(ozAnahtar(el.getAttribute('data-alan')))); });
    t.setAttribute('data-baslik', tr ? (tr.getAttribute('data-baslik') || buyuk(ad)) : (s.getAttribute('data-yeni-baslik') || 'Yeni ' + ad));
    t.setAttribute('data-alt', tr ? (s.getAttribute('data-alt') || buyuk(ad) + ' düzenleniyor') : (s.getAttribute('data-yeni-alt') || buyuk(ad) + ' ekleniyor'));
    /* çeviri belleği */
    var D = {}; diller.forEach(function(d){ D[d] = {}; $$('[data-alan][data-cevrilir]', c).forEach(function(el){ var a = el.getAttribute('data-alan'); D[d][a] = tr ? (tr.getAttribute(ozAnahtar(a, d)) || '') : ''; }); });
    document.body.appendChild(t);
    window.kbAc(t.id, s.getAttribute('data-tur') || 'cekmece', function(k){
      if (tr) $$('[data-alan]', k).forEach(function(el){ sonYaz(el, tr.getAttribute(ozAnahtar(el.getAttribute('data-alan')))); });
      k._sf = { L: L, tr: tr, D: D, akt: diller[0], diller: diller };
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
      var p = b.querySelector('.fd-nokta'); if (p) p.className = 'fd-nokta' + (n && n >= top ? ' ok' : n ? ' taslak' : '');
      b.title = (b.getAttribute('data-ad') || d) + ' · ' + (n ? n + ' / ' + top + ' alan dolu' : 'çeviri eklenmedi');
    });
  }
  function dilGec(k, d){
    var st = k._sf; if (!st || d === st.akt) return; sakla(k); st.akt = d;
    $$('[data-alan][data-cevrilir]', k).forEach(function(el){
      var a = el.getAttribute('data-alan'); yaz(el, st.D[d][a] || '');
      if (el.matches('input, textarea')) el.placeholder = d === 'tr' ? (el.getAttribute('data-ilk-ipucu') || '') : ('TR: ' + temiz(String(st.D.tr[a] || '').replace(/<[^>]+>/g, ' ')).slice(0, 80));
    });
    dilCiz(k);
  }

  /* ---------- kaydet ---------- */
  function kaydet(k){
    var st = k._sf; if (!st) return; var L = st.L; sakla(k);
    var el_ = alanlar(k), eksik = null;
    $$('.frow.has-error', k).forEach(function(r){ r.classList.remove('has-error'); });
    el_.forEach(function(el){
      if (!el.hasAttribute('data-zorunlu') && !(el.closest('.frow') && el.closest('.frow').querySelector('.req'))) return;
      var a = el.getAttribute('data-alan'), v = el.hasAttribute('data-cevrilir') ? (st.D.tr || {})[a] : oku(el);
      if (!temiz(String(v || '').replace(/<[^>]+>/g, ''))) { var r = el.closest('.frow'); if (r) r.classList.add('has-error'); if (!eksik) eksik = el; }
    });
    if (eksik) { if (st.akt !== 'tr' && eksik.hasAttribute('data-cevrilir')) dilGec(k, 'tr'); bildir(etiket(eksik) + ' boş bırakılamaz', null, 'uyari'); if (eksik.focus) eksik.focus(); return; }
    var tr = st.tr, yeni = !tr;
    if (yeni) {
      var tb = govde(L), on = L.querySelector('template[data-satir-ornek]'), kaynak = on ? on.content.querySelector('tr') : tb && tb.querySelector('tr[data-satir]');
      if (!tb || !kaynak) { bildir('Satır eklenemedi: listede örnek satır yok'); return; }
      tr = kaynak.cloneNode(true);
      Array.prototype.slice.call(tr.attributes).forEach(function(a){ if (/^data-deger-/.test(a.name)) tr.removeAttribute(a.name); });
      tr.setAttribute('data-satir', 'yeni-' + Date.now()); tr.setAttribute('data-durum', 'aktif'); tr.setAttribute('data-sf-yeni', ''); tr.hidden = false;
      tr.classList.remove('is-sec'); $$('.kb-onay-kutu', tr).forEach(function(x){ x.checked = false; });
      if (L.hasAttribute('data-sirali')) { tr.setAttribute('data-sira', ''); tutamac(tr); }
      tb.appendChild(tr);
      $$('tbody[data-durum-goster="bos"], tr.kb-bos-satir', L).forEach(function(x){ x.hidden = true; });
    }
    var ara = [];
    el_.forEach(function(el){
      var a = el.getAttribute('data-alan'), cev = el.hasAttribute('data-cevrilir'), v = cev ? (st.D.tr || {})[a] || '' : oku(el);
      tr.setAttribute(ozAnahtar(a), v); if (v) ara.push(temiz(String(v).replace(/<[^>]+>/g, ' ')));
      if (cev) st.diller.forEach(function(d){ if (d !== 'tr') tr.setAttribute(ozAnahtar(a, d), st.D[d][a] || ''); });
      $$('[data-hucre="' + a + '"]', tr).forEach(function(h){ var g = goster(el, v); h.textContent = g + (g !== '—' && h.getAttribute('data-hucre-ek') ? h.getAttribute('data-hucre-ek') : ''); h.title = g; });
    });
    var bA = L.getAttribute('data-satir-baslik'), bEl = bA ? k.querySelector('[data-alan="' + bA + '"]') : (k.querySelector('[data-alan][data-cevrilir]') || el_[0]);
    var baslik = bEl ? temiz(goster(bEl, tr.getAttribute(ozAnahtar(bEl.getAttribute('data-alan'))))) : '';
    if (baslik && baslik !== '—') { tr.setAttribute('data-baslik', baslik); $$('.kb-onay-kutu', tr).forEach(function(x){ x.setAttribute('aria-label', 'Seç: ' + baslik); }); }
    tr.setAttribute('data-ara', ara.join(' '));
    numarala(L); say(L); kirlet(L);
    if (window.kbSutunSinifla) { var tb_ = tr.closest('table'); if (tb_) window.kbSutunSinifla(tb_); }
    window.kbKapat();
    var BAD = buyuk(listeAd(L));
    /* form içindeki liste sayfa kaydıyla yayına geçer; bağımsız listede kayıt kendisi kaydedilir */
    var ek = L.closest('[data-form]') ? '; sayfayı kaydedince yayına geçer' : '';
    bildir(BAD + (yeni ? ' eklendi' : ' güncellendi') + ek);
  }

  /* ---------- sil (ayrı ve onaylı) ---------- */
  function yeniSil(tr){
    var L = tr.closest('[data-satir-form]'), BAD = buyuk(listeAd(L || tr));
    window.kbOnay({ tehlike: true, baslik: BAD + ' silinsin mi?', metin: '“' + (tr.getAttribute('data-baslik') || BAD) + '” bu listeden kaldırılır. Sayfayı kaydetmeden önce geri alınabilir.', evet: 'Sil',
      evetIs: function(){ var ust = tr.parentNode, son = tr.nextSibling; tr.remove(); if (L) { numarala(L); say(L); kirlet(L); } bildir(BAD + ' silindi', function(){ ust.insertBefore(tr, son); if (L) { numarala(L); say(L); } }); } });
  }

  /* ---------- olaylar ---------- */
  document.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return;
    var ek = t.closest('[data-satir-ekle]');
    if (ek) { var L0 = document.querySelector('[data-satir-form="' + ek.getAttribute('data-satir-ekle') + '"]') || ek.closest('[data-satir-form]'); if (L0) { e.preventDefault(); e.stopPropagation(); ac(L0, null); } return; }
    var kap = t.closest('.kb-cekmece, .kb-pencere');
    if (kap && kap._sf) {
      var db = t.closest('[data-sf-dil] button[data-dil]'); if (db) { e.preventDefault(); dilGec(kap, db.getAttribute('data-dil')); return; }
      if (t.closest('[data-satir-kaydet]')) { e.preventDefault(); kaydet(kap); return; }
      if (t.closest('[data-satir-sil-form]')) {
        e.preventDefault(); var r = kap._sf.tr; window.kbKapat(); if (!r) return;
        if (r.hasAttribute('data-sf-yeni')) { yeniSil(r); return; }
        var s = r.querySelector('[data-sil]'); if (s) s.click(); else yeniSil(r); return;
      }
    }
    var sl = t.closest('tr[data-sf-yeni] [data-sil]'); if (sl) { e.preventDefault(); e.stopPropagation(); yeniSil(sl.closest('tr')); return; }
    var tr = t.closest('tr[data-satir]'); if (!tr) return;
    var L = tr.closest('[data-satir-form]'); if (!L) return;
    var du = t.closest('[data-satir-duzenle]');
    if (!du && t.closest('button, a, input, label, select, textarea, .kb-tutamac, .row-acts, .kb-sec-hucre')) return;
    if (tr.dataset.durum === 'cop') return;
    e.preventDefault(); ac(L, tr);
  });
  /* klavye: satır odaktayken Enter düzenleme çekmecesini açar */
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' || !e.target.closest) return;
    var tr = e.target.closest('tr[data-satir]'); if (!tr || e.target !== tr) return; var L = tr.closest('[data-satir-form]'); if (L) { e.preventDefault(); ac(L, tr); }
  });
  function kur(){ $$('[data-satir-form]').forEach(function(L){ siraKur(L); numarala(L); }); }
  window.kbSatirForm = { ac: ac, kur: kur };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
