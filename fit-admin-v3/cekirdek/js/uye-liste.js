/* Üyeler listesi (dört yönetim paneli, madde 65) · moduller/uye/index.html
   Göz      satırdaki [data-uye-goz]: bilgi penceresi. Alanlar tablonun sütunlarından okunur, kapalı sütunlar da yazılır; altta yalnız Düzenle.
   Sayaç    [data-kpi-suz="#liste|durum|x"] kartının sayısı listedeki x sekmesinin sayısıyla birlikte değişir.
   Menü     [data-uye-kart] seçilen satırın üye kartını açar · [data-uye-kopyala] o kaydın adresini kopyalar. */
(function(){
  'use strict'; if (window.uyeListeKuruldu) return; window.uyeListeKuruldu = true;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- bilgi penceresi ---------- */
  function ac(r){
    var ana = r.querySelector('td.kb-ana'), bas = r.closest('table').tHead.rows[0].cells, saat = /\d{2}\.\d{2}\.\d{4} \d{2}[.:]\d{2}/.exec(r.getAttribute('data-ara') || ''), dl = '';
    Array.prototype.forEach.call(r.cells, function(c, i){
      if (c === ana || c.classList.contains('kb-sec-hucre') || c.querySelector('.row-acts') || !bas[i]) return;
      var et = tz(bas[i].textContent), p = c.querySelector('.pstat'), v = tz(c.textContent); if (!et) return;
      if (et === 'Son giriş' && saat && saat[0].indexOf(v) === 0) v = saat[0].replace(':', '.');
      dl += '<dt>' + esc(et) + '</dt><dd>' + (p ? '<span class="' + esc(p.className) + '">' + esc(v) + '</span>' : esc(!v || v === '—' ? 'Bilgi yok' : v)) + '</dd>';
    });
    var kalem = r.querySelector('.row-acts a[href] .fa-pen'), adres = kalem ? kalem.closest('a').getAttribute('href') : r.getAttribute('data-href');
    var t = document.getElementById('uyeOzet') || document.body.appendChild(Object.assign(document.createElement('template'), { id: 'uyeOzet' }));
    t.setAttribute('data-baslik', tz((ana.querySelector('.rcp-name') || ana).textContent)); t.setAttribute('data-alt', tz((ana.querySelector('.rcp-by') || {}).textContent)); t.setAttribute('data-pencere-ikon', 'fa-solid fa-user');
    t.innerHTML = '<dl class="kb-ozet-dl">' + dl + '</dl><div class="kb-kap-alt-cubuk"><a class="btn btn-acc btn-sm" href="' + esc(adres) + '"><i class="fa-solid fa-pen" aria-hidden="true"></i>Düzenle</a></div>';
    window.kbAc('uyeOzet', 'pencere');
  }

  function kapat(m){ m.classList.remove('open'); if (m._kbTetik) m._kbTetik.setAttribute('aria-expanded', 'false'); }
  document.addEventListener('click', function(e){
    if (!e.target.closest) return; var b = e.target.closest('[data-uye-goz]'), m, r;
    if (b) { r = b.closest('tr[data-satir]'); if (r && window.kbAc) { e.preventDefault(); e.stopPropagation(); ac(r); } return; }
    b = e.target.closest('.kb-diger-menu :is([data-uye-kart], [data-uye-kopyala])'); if (!b) return;
    m = b.closest('.kb-diger-menu'); r = m._satir; if (!r) return; var u = new URL(r.getAttribute('data-href'), location.href).href;
    if (b.hasAttribute('data-uye-kart')) { b.setAttribute('href', u); return; } /* bağlantı kendi yolunu izler */
    e.preventDefault(); kapat(m);
    var oldu = function(){ window.kbBildir('Bağlantı kopyalandı'); }, olmadi = function(){ window.kbBildir('Bağlantı kopyalanamadı', null, 'uyari'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(oldu, olmadi); else olmadi();
  }, true);

  /* ---------- özet kartları: sayı her zaman sekmeden okunur ---------- */
  $$('[data-kpi-suz]').forEach(function(k){
    var p = k.getAttribute('data-kpi-suz').split('|'), c = p[1] === 'durum' && document.querySelector(p[0] + ' .chip[data-sekme="' + p[2] + '"] .ch-cnt'), n = k.querySelector('.kpi-num'); if (!c || !n) return;
    function yaz(){ var v = tz(c.textContent); if (n.textContent !== v) n.textContent = v; }
    new MutationObserver(yaz).observe(c, { childList: true, characterData: true, subtree: true }); yaz();
  });
})();
