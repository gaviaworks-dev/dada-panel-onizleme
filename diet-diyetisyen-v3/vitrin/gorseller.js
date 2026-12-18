/* Diyetisyen paneli · Fotoğraf ve Video: gerçek görsel yükleme ve kırpma (sayfaya özel; çekirdek değil) · 2026-12-16 tur 2
   Çekirdek galeri (dis.js .dp-gorseller) "Görsel Ekle"de örnek görseli kopyalıyordu (dosya seçilmeden). Burada:
   - Görsel Ekle → dosya seçici (JPG/PNG, en çok 5 MB, çoklu) → seçilen her dosya kendi önizlemesiyle "Onay bekliyor" olarak eklenir
   - Kırp → çekirdek kırpma penceresi (window.kbKirp) o görselle açılır; Tamam → kırpım görsele işlenir
   Kapak yap / Kaldır çekirdekte kalır. */
(function(){
  'use strict';
  var G = document.querySelector('.dp-gorseller'), ekle = document.querySelector('[data-dp-gorsel-ekle]'); if (!G || !ekle) return;
  function bildir(m, g, t){ if (window.kbBildir) window.kbBildir(m, g, t); }
  var EN = parseInt(G.getAttribute('data-en-cok') || '12', 10), SINIR = 5 * 1024 * 1024;
  var girdi = document.createElement('input'); girdi.type = 'file'; girdi.accept = 'image/jpeg,image/png'; girdi.multiple = true; girdi.hidden = true; girdi.setAttribute('data-dp-dosya', '');
  document.body.appendChild(girdi);
  function sayac(){ var s = document.querySelector('[data-dp-gorsel-say]'); if (s) s.textContent = G.querySelectorAll('.dp-gorsel').length; }
  ekle.addEventListener('click', function(e){ e.stopImmediatePropagation(); e.preventDefault(); if (G.querySelectorAll('.dp-gorsel').length >= EN) { bildir('En çok ' + EN + ' görsel yüklenebilir', null, 'uyari'); return; } girdi.value = ''; girdi.click(); }, true);
  girdi.addEventListener('change', function(){
    var dosyalar = Array.prototype.slice.call(girdi.files || []), eklenen = [], red = [];
    dosyalar.forEach(function(f){
      if (!/^image\/(jpeg|png)$/.test(f.type)) { red.push(f.name + ' (JPG ya da PNG değil)'); return; }
      if (f.size > SINIR) { red.push(f.name + ' (5 MB üstü)'); return; }
      if (G.querySelectorAll('.dp-gorsel').length >= EN) { red.push(f.name + ' (en çok ' + EN + ' görsel)'); return; }
      var ornek = G.querySelector('.dp-gorsel'); if (!ornek) return;
      var y = ornek.cloneNode(true); y.classList.remove('is-kapak'); y.setAttribute('data-dp-yeni', '');
      var img = y.querySelector('img'); img.src = URL.createObjectURL(f); img.alt = f.name.replace(/\.[^.]+$/, '');
      var b = y.querySelector('figcaption b'); if (b) b.textContent = f.name.replace(/\.[^.]+$/, '');
      var t = y.querySelectorAll('figcaption > span')[0]; if (t) t.textContent = 'Galeri · ' + Math.max(1, Math.round(f.size / 1024)) + ' KB';
      var o = y.querySelector('[data-dp-onay]'); if (o) { o.textContent = 'Onay bekliyor'; o.className = 'pstat wait'; }
      G.appendChild(y); eklenen.push(y);
    });
    sayac();
    if (eklenen.length) bildir(eklenen.length + ' görsel yüklendi; Dada Diet ekibi onaylayınca sitede görünür', function(){ eklenen.forEach(function(y){ if (y.parentNode) y.parentNode.removeChild(y); }); sayac(); });
    if (red.length) bildir('Yüklenmedi: ' + red.join(', '), null, 'uyari');
  });
  G.addEventListener('click', function(e){
    var k = e.target.closest && e.target.closest('[data-dp-kirp]'); if (!k) return;
    var f = k.closest('.dp-gorsel'), img = f && f.querySelector('img'); if (!img || !window.kbKirp) return;
    window.kbKirp({ gorsel: img.src, secili: 'kart', odak: f._odak || { x: .5, y: .5 },
      oranlar: [{ id: 'kart', grup: 'Bu alan', ad: 'Liste kartı', oran: '4:3', px: [800, 600] }, { id: 'profil', grup: 'Bu alan', ad: 'Profil başlığı', oran: '1:1', px: [600, 600] }],
      tamam: function(s){ f._odak = s && s.odak; var o = f.querySelector('[data-dp-onay]'); if (o) { o.textContent = 'Onay bekliyor'; o.className = 'pstat wait'; } bildir('Kırpma kaydedildi; Dada Diet onayından sonra sitede güncellenir'); } });
  });
})();
