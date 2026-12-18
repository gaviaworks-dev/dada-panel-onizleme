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

  /* Kopyasını oluştur: kaydı olan planın kaydı da kopyalanır; hazır planda form aslıyla açılır, kaydedince kopyanın kendi kaydı olur */
  function depo(){ try { var d = JSON.parse(localStorage.getItem('dadaProgram:diet') || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function koy(id, r){ var d = depo(); if (r) d[id] = r; else delete d[id]; try { localStorage.setItem('dadaProgram:diet', JSON.stringify(d)); return true; } catch (e) { return false; } }
  function yenile(){ L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
  function kopyala(tr){
    var asil = tr.getAttribute('data-satir'), yad = tr.getAttribute('data-baslik') + ' (kopya)', id = asil + '-kopya-' + Date.now(), d = depo(), r = Object.prototype.hasOwnProperty.call(d, asil) ? d[asil] : null, k = tr.cloneNode(true), adr, n = k.querySelector('.rcp-name'), p = k.querySelector('.m-durum .pstat');
    if (r && r.alan) {
      r = JSON.parse(JSON.stringify(r)); delete r.onayliKapak; r.alan.ad = yad; r.alan.slug = ''; r.durum = 'taslak'; r.gonderim = ''; r.karar = null; r.onayli = null; r.yeni = true; r.guncelleme = new Date().toISOString();
      if (!koy(id, r)) { window.kbBildir('Kopya oluşturulamadı: tarayıcının kayıt alanı dolu ya da kapalı.', null, 'hata'); return; }
      adr = 'sablon.html?id=' + id;
    } else {
      var h = /[?&]id=([^&]*)/.exec(tr.getAttribute('data-href') || ''); adr = 'sablon.html?id=' + (h ? h[1] : asil) + '&kopya=' + id;
    }
    k.setAttribute('data-satir', id); k.setAttribute('data-href', adr); k.setAttribute('data-baslik', yad); k.setAttribute('data-durum', 'taslak'); k.setAttribute('data-ara', yad + ' Taslak');
    n.textContent = yad; n.title = yad; p.className = 'pstat wait'; p.textContent = 'Taslak'; yaz(k, '[data-etk="Atama"] .kb-kisa', '0 danışan'); yaz(k, '[data-etk="Son güncelleme"] .kb-tarih', '—');
    Array.prototype.forEach.call(k.querySelectorAll('.row-acts a'), function(x){ x.setAttribute('href', /atama\.html/.test(x.getAttribute('href')) ? 'atama.html?yeni=1&sablon=' + id : adr); });
    T.insertBefore(k, tr); yenile();
    window.kbBildir('Şablon kopyalandı; kopya Taslak sekmesinde', function(){ T.removeChild(k); koy(id, null); yenile(); });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pl-kopyala]'), m = b && b.closest('.kb-diger-menu'), tr = m && m._satir; if (!tr) return;
    document.body.click();
    window.kbOnay({ baslik: 'Şablonun kopyası oluşturulsun mu?', metin: '“' + tr.getAttribute('data-baslik') + '” · Kopya taslak olarak açılır.', evet: 'Kopyala', evetIs: function(){ kopyala(tr); } });
  });
})();
