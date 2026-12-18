/* Plan şablonları listesi · kaydedilen plan bilgisi ve yayın durumu (dadaProgram:diet) satırlara yansır.
   kabuk.js'ten ÖNCE yüklenir: sayaçlar, arama ve süzgeç güncel satırlarla kurulur. */
(function(){
  'use strict';
  var L = document.getElementById('psListe'), T = L && L.querySelector('tbody[data-satirlar]'); if (!T) return;
  var D; try { D = JSON.parse(localStorage.getItem('dadaProgram:diet') || '{}'); } catch (e) {} if (!D || typeof D !== 'object' || Array.isArray(D)) return;
  var DURUM = { taslak: ['taslak', 'Taslak', 'wait'], 'onay-bekliyor': ['onay', 'Onay bekliyor', 'wait'], 'duzeltme-istendi': ['onay', 'Düzeltme istendi', 'bad'], yayinda: ['yayinda', 'Yayında', 'ok'], 'yayindan-kaldirildi': ['taslak', 'Yayından kaldırıldı', 'bad'] };
  function yaz(tr, s, v){ var e = tr.querySelector(s); if (e) e.textContent = v; }
  function tarih(z){ var t = new Date(z); return isNaN(t) ? '—' : t.toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric' }); }
  Object.keys(D).forEach(function(id){
    var r = D[id], a = r && r.alan; if (!a || !/^[a-z0-9-]+$/.test(id)) return;
    var tr = T.querySelector('tr[data-satir="' + id + '"]'), ad = String(a.ad || 'Adsız plan'), gun = (+a.hafta || 1) * (+a.gun || 7), d = r.ozel && r.durum !== 'taslak' ? ['ozel', 'Danışana özel', 'wait'] : DURUM[r.durum] || DURUM.taslak, kc = a['ozel_hedef-kcal'] ? a['ozel_hedef-kcal'] + ' kcal' : '—';
    if (!tr) {
      tr = T.querySelector('tr[data-satir]').cloneNode(true); tr.setAttribute('data-satir', id); tr.setAttribute('data-href', 'sablon.html?id=' + id);
      tr.querySelectorAll('.row-acts a').forEach(function(x){ x.setAttribute('href', /atama\.html/.test(x.getAttribute('href')) ? 'atama.html?yeni=1&sablon=' + id : 'sablon.html?id=' + id); }); yaz(tr, '[data-etk="Atama"] .kb-kisa', '0 danışan'); T.insertBefore(tr, T.firstChild);
    }
    var alt = tr.querySelector('.kb-alt-not'), ozet = [gun + ' gün', a.gunde_ogun ? 'günde ' + a.gunde_ogun + ' öğün' : ''].filter(Boolean).join(' · ');
    tr.setAttribute('data-baslik', ad); tr.setAttribute('data-durum', d[0]); tr.setAttribute('data-sure', gun + '-gun');
    yaz(tr, '.rcp-name', ad); tr.querySelector('.rcp-name').title = ad; alt.textContent = ozet; yaz(tr, '[data-etk="Hedef kalori"] .kb-kisa', kc);
    var p = tr.querySelector('.m-durum .pstat'); p.className = 'pstat ' + d[2]; p.textContent = d[1];
    var t = tarih(r.guncelleme), h = tr.querySelector('[data-etk="Son güncelleme"]'); yaz(h, '.kb-tarih', t); h.classList.toggle('m-yok', t === '—');
    tr.setAttribute('data-ara', [ad, ozet, kc, tr.querySelector('[data-etk="Atama"]').textContent, d[1], t].join(' '));
  });
  var n = L.parentNode.querySelector('[data-pl-sayi]'); if (n) n.textContent = T.querySelectorAll('tr[data-satir]').length;
  ['onay', 'ozel'].forEach(function(x){ var c = L.querySelector('.chip[data-sekme="' + x + '"]'); if (c && !T.querySelector('tr[data-durum="' + x + '"]')) c.hidden = true; });
})();
