/* Diyetisyen paneli · canlı karşılık ekranlarının işlemleri (sayfaya özel; çekirdek değil) · 2026-12-16 tur 2
   Canlı uçlar (DadaDiet-bl-deploy23b routes/diyetisyen): randevular.seans-ekle, randevular.sonuc, iliski.kabul/ret,
   danisanlar.izin-iste, danisanlar.davetler.store, danisanlar.export (CSV), raporlar.export (CSV), bildirimler.okundu/tumu,
   mesajlar, hesap oturum kapatma. Bu pakette sunucu yok: işlem ekranda sonuçlanır, CSV gerçekten iner.
   Bildirimsel öznitelikler:
     data-ce-onay='{"baslik","metin","evet","tehlike","bildir","sonra":"kaldir|durum|pasif","durum","sinif","ad","don","onaysiz"}'
                                     metin/bildir içindeki {ad}: satırın adı (satır yoksa h1); onaysiz: canlıda onay sorulmayan eylem
     data-ce-ac="şablonId"           çekmece açar; şablondaki [data-ce-gonder] zorunluları denetler, bildirir, data-ce-sonra uygular
     data-ce-csv="dosya-adi"         en yakın görünür tabloyu CSV indirir
     data-ce-okundu-hepsi / data-ce-okundu   bildirimleri okundu işaretler */
(function(){
  'use strict';
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  function oge(b){ var m = b.closest('.kb-diger-menu'); if (m && m._satir) return m._satir; return b.closest('[data-ce-oge], .act-row, tr, .toggle-row'); } /* Diğer menüsündeki işlem: menünün açıldığı satır */
  function menuKapat(){ $$('.kb-diger-menu.open').forEach(function(m){ m.classList.remove('open'); if (m._kbTetik) m._kbTetik.setAttribute('aria-expanded', 'false'); }); }
  function durumYaz(o, metin, sinif){ var p = o && o.querySelector('.pstat'); if (!p) return; p.textContent = metin; p.className = 'pstat ' + (sinif || 'info'); }
  function sonraUygula(b, ayar, secilen, satir){
    var o = satir || oge(b), s = ayar.sonra, menude = !!b.closest('.kb-diger-menu');
    if (s === 'kaldir' && o) {
      var ust = o.parentNode, yer = o.nextSibling; o.remove();
      return function(){ ust.insertBefore(o, yer); };
    }
    if (s === 'durum' && o) { var eski = o.querySelector('.pstat'), em = eski && eski.textContent, es = eski && eski.className, ed = o.getAttribute('data-durum'); durumYaz(o, (secilen && secilen.ad) || ayar.durum, (secilen && secilen.sinif) || ayar.sinif); if (ayar.kod && ed != null) o.setAttribute('data-durum', ayar.kod); if (!menude) b.hidden = true; return function(){ if (eski) { eski.textContent = em; eski.className = es; } if (ed != null) o.setAttribute('data-durum', ed); if (!menude) b.hidden = false; }; }
    /* hedef: işlemin sonucunu gösteren başka öğeler (CSS seçici); .pstat varsa durumu, yoksa metni değişir */
    if (s === 'pasif') { var m = b.innerHTML, H = ayar.hedef ? $$(ayar.hedef).map(function(x){ return [x, x.innerHTML]; }) : []; H.forEach(function(x){ if (x[0].querySelector('.pstat')) durumYaz(x[0], ayar.hedefDurum, 'off'); else x[0].textContent = ayar.hedefDurum; }); b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>' + (ayar.durum || 'Gönderildi'); if (o && ayar.sinif) durumYaz(o, ayar.durum, ayar.sinif); if (!ayar.geri) return null; return function(){ b.disabled = false; b.removeAttribute('aria-disabled'); b.innerHTML = m; H.forEach(function(x){ x[0].innerHTML = x[1]; }); }; }
    /* alan: işlemin sonucu ayrıntı sayfasındaki açılır listeye yazılır (ör. randevu ertelenince "Randevu durumu") */
    if (s === 'alan') {
      var A = $$('main .kb-secim').filter(function(x){ var y = x.querySelector('.kb-secim-btn'); return y && y.getAttribute('aria-label') === ayar.alan; })[0]; if (!A) return null;
      var once = A.getAttribute('data-deger'), yeni = (secilen && secilen.ad) || ayar.durum;
      secimYaz(A, function(x){ return x.getAttribute('data-ad') === yeni; }); if (ayar.onaysiz) b.hidden = true;
      return function(){ b.hidden = false; secimYaz(A, function(x){ return x.getAttribute('data-deger') === once; }); };
    }
    return null;
  }
  function secimYaz(A, f){
    var x = $$('.kb-secim-liste button', A).filter(f)[0]; if (!x) return;
    A.setAttribute('data-deger', x.getAttribute('data-deger')); A.classList.add('is-dolu'); A.querySelector('.ks-deger').textContent = x.getAttribute('data-ad');
    $$('.is-sec', A).forEach(function(y){ y.classList.remove('is-sec'); }); x.classList.add('is-sec'); A.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function ayarOku(b, ad){ try { return JSON.parse(b.getAttribute(ad) || '{}'); } catch (e) { return {}; } }

  /* CSV: görünür tablonun görünür satırları (Excel Türkçe için BOM + noktalı virgül) */
  function tabloBul(b){
    var kap = b.closest('main') || document;
    var l = $$('table.ptable', kap).filter(function(t){ return t.getClientRects().length && $$('tbody tr', t).some(function(r){ return !r.hidden && r.getClientRects().length && !r.querySelector('.pnl-empty'); }); });
    return l[0] || null;
  }
  function hucre(t){ return '"' + String(t || '').replace(/\s+/g, ' ').trim().replace(/"/g, '""') + '"'; }
  /* hücre metni: gizli sütun (telefonda) da okunur; iç içe öğeler boşlukla ayrılır */
  function metin(td){ var w = document.createTreeWalker(td, NodeFilter.SHOW_TEXT), p = [], n; while ((n = w.nextNode())) { if (!n.parentElement.closest('.sr-only, .row-acts')) p.push(n.nodeValue); } return p.join(' '); }
  function gorunur(x){ return !x.hidden && x.getClientRects().length > 0; }
  function csvIndir(b){
    var t = tabloBul(b), satirlar = [];
    if (t) {
      var th = $$('thead th', t), kullan = th.map(function(h){ var sr = h.querySelector('.sr-only'); return !h.classList.contains('kb-sec-hucre') && !!h.textContent.trim() && !(sr && sr.textContent.trim() === h.textContent.trim()); });
      satirlar.push(th.filter(function(h, i){ return kullan[i]; }).map(function(h){ return h.textContent.trim(); }));
      $$('tbody tr', t).filter(function(r){ return gorunur(r) && !r.querySelector('.pnl-empty'); }).forEach(function(r){ satirlar.push($$(':scope > td', r).filter(function(x, i){ return kullan[i]; }).map(metin)); });
    } else { /* tablosuz rapor: görünür kartların satırları (bölüm · kalem · değer) */
      satirlar.push(['Bölüm', 'Kalem', 'Değer']);
      $$('.kpi-card', b.closest('main') || document).filter(gorunur).forEach(function(k){ var l = k.querySelector('.kpi-lbl'), s = k.querySelector('.kpi-num'), d = k.querySelector('.kpi-delta'); if (l && s) satirlar.push(['Özet', l.textContent, s.textContent + (d ? ' · ' + d.textContent : '')]); });
      $$('.pnl-card', b.closest('main') || document).filter(gorunur).forEach(function(k){
        var bas = k.querySelector('.pc-title'), ad = bas ? bas.innerText.trim() : '';
        $$('.act-row', k).filter(gorunur).forEach(function(r){ var p = r.innerText.split('\n').map(function(x){ return x.trim(); }).filter(Boolean); satirlar.push([ad, p[0] || '', p.slice(1).join(' · ')]); });
        $$('.kb-ozet-dl dt', k).filter(gorunur).forEach(function(dt){ satirlar.push([ad, dt.innerText, dt.nextElementSibling ? dt.nextElementSibling.innerText : '']); });
        $$('.dp-cubuk', k).filter(gorunur).forEach(function(c){ satirlar.push([ad, c.querySelector('span').textContent, c.querySelector('b').textContent]); });
        $$('.pe-veri-yok', k).filter(gorunur).forEach(function(){ satirlar.push([ad, '', 'Veri yok']); });
      });
    }
    var n = satirlar.length - 1;
    if (n < 1) { bildir('İndirilecek kayıt yok', null, 'uyari'); return; }
    var csv = satirlar.map(function(r){ return r.map(hucre).join(';'); }).join('\r\n');
    var etk = (document.querySelector('.sa-form-tab.is-on') || {}).innerText;
    var dnm = document.querySelector('.dp-donem[data-donem] .chip.is-on');
    var ad = (b.getAttribute('data-ce-csv') || 'disa-aktarim') + (dnm ? '-' + dnm.textContent.trim().toLowerCase().replace(/ü/g, 'u').replace(/\s+/g, '-') : '') + (etk && !t ? '-' + etk.trim().toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]+/g, '-') : '') + '-' + new Date().toISOString().slice(0, 10) + '.csv';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })); a.download = ad;
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.parentNode && a.parentNode.removeChild(a); }, 500);
    window.kbSonCsv = { ad: ad, satir: n, metin: csv };
    bildir(n + ' satır indirildi: ' + ad);
  }

  /* bildirimler: okundu */
  function okunduYap(row){ var p = row.querySelector('.pstat'); if (p && /Yeni/.test(p.textContent)) { p.textContent = 'Okundu'; p.className = 'pstat off'; return 1; } return 0; }
  function bildirimSay(){
    var tum = $$('[role="tabpanel"]')[0]; if (!tum) return;
    var satir = $$('.act-row', tum), yeni = satir.filter(function(r){ var p = r.querySelector('.pstat'); return p && /Yeni/.test(p.textContent); });
    var pan = $$('[role="tabpanel"]'), sek = $$('.sa-form-tab');
    if (pan[1]) { var l1 = pan[1].querySelector('.act-list'); if (l1) { l1.innerHTML = ''; yeni.forEach(function(r){ l1.appendChild(r.cloneNode(true)); }); } bosYaz(pan[1], !yeni.length, 'Okunmamış bildirim yok'); }
    if (pan[2]) { var l2 = pan[2].querySelector('.act-list'); if (l2) { l2.innerHTML = ''; satir.filter(function(r){ return yeni.indexOf(r) < 0; }).forEach(function(r){ l2.appendChild(r.cloneNode(true)); }); } bosYaz(pan[2], yeni.length === satir.length, 'Okunan bildirim yok'); }
    [satir.length, yeni.length, satir.length - yeni.length].forEach(function(n, i){ var s = sek[i] && sek[i].querySelector('.dd-sayi'); if (s) s.textContent = n; });
    $$('[data-ce-okundu-hepsi]').forEach(function(b){ b.disabled = !yeni.length; b.setAttribute('aria-disabled', yeni.length ? 'false' : 'true'); });
    $$('.act-row [data-ce-okundu]').forEach(function(b){ var p = b.closest('.act-row').querySelector('.pstat'); b.hidden = !(p && /Yeni/.test(p.textContent)); });
  }
  function bosYaz(pan, bos, metin){
    var e = pan.querySelector('[data-ce-bos]');
    if (bos && !e) { e = document.createElement('p'); e.className = 'fhint'; e.setAttribute('data-ce-bos', ''); e.textContent = metin; (pan.querySelector('.act-list') || pan).appendChild(e); }
    else if (!bos && e) e.remove();
  }

  /* çekmece formu */
  var acan = null, acanSatir = null;
  function zorunluDenetle(k){
    var eksik = [];
    $$('.frow.has-error', k).forEach(function(r){ r.classList.remove('has-error'); });
    $$('[data-zorunlu]', k).forEach(function(el){
      var bos;
      if (el.matches('.kb-secim, .kb-tarih-sec')) bos = !el.dataset.deger;
      else if (el.matches('.kb-secenek-grup')) bos = !el.querySelector('input:checked');
      else bos = !String(el.value || '').trim();
      if (!bos && el.type === 'email') bos = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim());
      if (bos) { eksik.push(el); var r = el.closest('.frow'); if (r) r.classList.add('has-error'); }
    });
    return eksik;
  }
  function secilen(k){
    var r = k.querySelector('[data-ce-durum-alan] input:checked'); if (r) return { ad: r.getAttribute('data-ad') || r.value, sinif: r.getAttribute('data-sinif') };
    var s = k.querySelector('.kb-secim[data-ce-durum-alan]'); if (s && s.dataset.deger) { var o = s.querySelector('button[data-deger="' + s.dataset.deger + '"]'); return { ad: o && o.getAttribute('data-ad'), sinif: o && o.getAttribute('data-sinif') }; }
    return null;
  }
  function metinDoldur(k, m){ return String(m || '').replace(/\{([\w-]+)\}/g, function(_, a){ var el = k.querySelector('[data-ce-ad="' + a + '"]'); if (!el) return ''; if (el.matches('.kb-secim')) { var l = el.querySelector('.ks-deger'); return el.dataset.deger && l ? l.textContent.trim() : ''; } if (el.matches('.kb-tarih-sec')) { var d = el.dataset.deger; return d ? d.split('-').reverse().join('.').replace(/(\d\d):(\d\d)/, '$1.$2') : ''; } var v = String(el.value || '').trim(); return el.type === 'date' && v ? v.split('-').reverse().join('.') : v; }); }

  document.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return;
    var b = t.closest('[data-ce-onay]');
    if (b && !b.disabled) {
      e.preventDefault(); var a = ayarOku(b, 'data-ce-onay'), satir = oge(b); menuKapat();
      if (a.ad) { var adEl = satir ? satir.querySelector('.rcp-name, b') : document.querySelector('h1'), adT = adEl ? adEl.textContent.trim() : ''; a.metin = /\{ad\}/.test(a.metin || '') ? a.metin.replace('{ad}', adT) : (adT ? '“' + adT + '” · ' : '') + (a.metin || ''); if (a.bildir) a.bildir = a.bildir.replace('{ad}', adT); } /* {ad}: canlı onay metnindeki ad; satır yoksa sayfa başlığı */
      if (a.onaysiz) { var g0 = sonraUygula(b, a, null, satir); bildir(a.bildir || 'İşlem tamamlandı', a.don ? null : g0); if (a.don) setTimeout(function(){ location.href = a.don; }, 900); return; } /* canlıda onaysız eylem */
      window.kbOnay({ tehlike: !!a.tehlike, ikon: a.ikon, baslik: a.baslik, metin: a.metin, evet: a.evet || 'Onayla', evetIs: function(){ var g = sonraUygula(b, a, null, satir); bildir(a.bildir || 'İşlem tamamlandı', a.don ? null : g); if (a.don) setTimeout(function(){ location.href = a.don; }, 900); } });
      return;
    }
    b = t.closest('[data-ce-ac]');
    if (b) { e.preventDefault(); acan = b; acanSatir = oge(b); menuKapat(); window.kbAc(b.getAttribute('data-ce-ac'), 'cekmece');
      /* satırdan açılan pencerenin başlığında kayıt adı yazar: "Check-in yanıtı · Ceren Duman" */
      var sad = acanSatir && acanSatir.getAttribute('data-baslik'), h2 = sad && document.querySelector('.kb-pencere:not([hidden]) .kb-kap-bas h2');
      if (h2 && h2.textContent.indexOf(sad) < 0) { h2.textContent += ' · ' + sad; h2.title = h2.textContent; }
      /* satırdan açılan pencerede danışan seçili gelir */
      var kisi = acanSatir && acanSatir.getAttribute('data-satir'), ds = kisi && document.querySelector('.kb-pencere:not([hidden]) .kb-secim[data-ce-ad="danisan"]');
      if (ds && !ds.getAttribute('data-deger')) secimYaz(ds, function(x){ return x.getAttribute('data-deger') === kisi; });
      return; }
    b = t.closest('a[data-ce-danisan]');
    if (b) { var dr = oge(b), dk = dr && dr.getAttribute('data-satir'); if (dk) b.href = b.getAttribute('href').replace(/&danisan=[^&]*/, '') + '&danisan=' + dk; return; }
    b = t.closest('[data-ce-gonder]');
    if (b) {
      e.preventDefault(); var k = b.closest('.kb-cekmece, .kb-pencere'); if (!k) return;
      var eks = zorunluDenetle(k);
      if (eks.length) { bildir(eks.length + ' zorunlu alan eksik', null, 'uyari'); var f = eks[0].matches('input, textarea') ? eks[0] : eks[0].querySelector('button, input'); if (f) f.focus(); return; }
      var sec = secilen(k), msg = metinDoldur(k, b.getAttribute('data-bildir')), ay = acan ? ayarOku(acan, 'data-ce-sonra') : {};
      window.kbKapat();
      var g = acan && ay.sonra ? sonraUygula(acan, ay, sec, acanSatir) : null;
      bildir(msg, g); acan = null;
      return;
    }
    b = t.closest('[data-ce-csv]'); if (b) { e.preventDefault(); csvIndir(b); return; }
    b = t.closest('[data-ce-okundu-hepsi]');
    if (b) { e.preventDefault(); var tum = $$('[role="tabpanel"]')[0], n = 0; $$('.act-row', tum).forEach(function(r){ n += okunduYap(r); }); bildirimSay(); bildir(n ? n + ' bildirim okundu işaretlendi' : 'Okunmamış bildirim yok'); return; }
    b = t.closest('[data-ce-okundu]');
    if (b) { e.preventDefault(); var row = b.closest('.act-row'), ad = row.querySelector('b') && row.querySelector('b').textContent, tum2 = $$('[role="tabpanel"]')[0]; $$('.act-row', tum2).forEach(function(r){ if (r.querySelector('b') && r.querySelector('b').textContent === ad) okunduYap(r); }); bildirimSay(); bildir('Bildirim okundu işaretlendi'); }
  });
  if (document.querySelector('[data-ce-okundu-hepsi]')) bildirimSay();
  /* ?yanitla=kayıt: iş listesinden gelince o satırın yanıt penceresi açılır */
  var yk = new URLSearchParams(location.search).get('yanitla');
  if (yk) window.addEventListener('load', function(){ var y = $$('tr[data-satir] [data-ce-ac][aria-label="Yanıtla"]').filter(function(b){ return b.closest('tr').getAttribute('data-satir') === yk; })[0]; if (y) y.click(); });
  /* yeni kayıt formunda silme yok (data-ce-yeni-gizle) */
  if (/[?&]yeni=1/.test(location.search)) $$('[data-ce-yeni-gizle]').forEach(function(b){ b.hidden = true; });
})();
