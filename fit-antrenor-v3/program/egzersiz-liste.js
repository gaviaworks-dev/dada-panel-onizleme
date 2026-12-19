/* Egzersiz Kütüphanesi listesi (madde 90): göz penceresi yalnız gösterir; düzenleme ⋯ > Düzenle ile egzersiz.html'de.
   icerik.js'ten önce yüklenir; onaylanan değişikliğin satıra nasıl yazılacağını bu dosya söyler. */
(function(){
  'use strict';
  var AD = JSON.parse(document.currentScript.getAttribute('data-ad')), RENK = { baslangic: 'ok', orta: 'wait', ileri: 'warm' };
  function onerilen(A){ return [AD.set[A['onerilen-set']] ? A['onerilen-set'] + ' ×' : '', (AD.hed[A['onerilen-hedef']] || '').replace(/ tekrar$/, ''), AD.tar[A['onerilen-taraf']] ? '(' + AD.tar[A['onerilen-taraf']].toLocaleLowerCase('tr') + ')' : ''].filter(Boolean).join(' '); }
  window.icerikSatir = function(r, h){
    var A = h.alan, on = onerilen(A), ek = AD.ekp[A.ekipman] || '', z = AD.zor[A.zorluk] || '', kas = AD.kas[A['kas-grubu']] || '', k = r.querySelectorAll('.kb-kisa'), n = r.querySelector('.rcp-name'), p = r.querySelector('.pstat');
    n.textContent = n.title = A.ad; r.querySelector('.rcp-by').textContent = A.aciklama; k[0].textContent = kas; k[1].textContent = ek; k[2].textContent = on; p.textContent = z; p.className = 'pstat ' + (RENK[A.zorluk] || '');
    r.querySelector('.kb-onay-kutu').setAttribute('aria-label', 'Seç: ' + A.ad);
    var D = { kas: A['kas-grubu'], ekipman: A.ekipman, zorluk: A.zorluk, baslik: A.ad, 'deger-baslik': A.ad, 'deger-hedef': [].concat(A['hedef-kaslar'] || []).join(', '), 'deger-ekipman': ek, 'deger-zorluk': z, 'deger-onerilen': on, 'deger-aciklama': A.aciklama, 'deger-ipucu': (A['form-ipuclari'] || []).map(function(x){ return x.metin; }).join(' '), ara: [A.ad, A.aciklama, kas, ek, z, on].join(' ') };
    Object.keys(D).forEach(function(a){ r.setAttribute('data-' + a, D[a] || ''); }); r._kapak = h.kapak || null;
  };
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-eg-goster]'), r = b && b.closest('tr[data-satir]'); if (!r || !window.kbAc) return;
    var t = document.getElementById('egzersizDetay'); t.setAttribute('data-baslik', r.getAttribute('data-baslik'));
    window.kbAc('egzersizDetay', 'pencere', function(k){
      Array.prototype.forEach.call(k.querySelectorAll('[data-eg]'), function(d){ var a = d.getAttribute('data-eg'); d.textContent = (a === 'kas' ? AD.kas[r.getAttribute('data-kas')] : r.getAttribute('data-deger-' + a)) || '—'; });
      k.querySelector('[data-eg-programa]').href = 'sablon.html?yeni=1&egzersiz=' + encodeURIComponent(r.getAttribute('data-satir'));
      var g = k.querySelector('[data-eg-resim]'); if (r._kapak && r._kapak.veri) { var i = new Image(); i.src = r._kapak.veri; i.alt = r._kapak.alt || ''; i.style.cssText = 'display:block;width:100%;border-radius:var(--r-dg);margin-bottom:12px'; g.appendChild(i); g.hidden = false; }
    });
  });
  /* ⋯ > Sitede gör: sayfası olan egzersiz kendi sayfasını açar */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('.kb-diger-menu a[target="_blank"]'), m = a && a.closest('.kb-diger-menu'), r = m && m._satir; if (!r) return;
    var s = r.getAttribute('data-site'); a.href = '../../fit-site/' + (s ? 'egzersiz-detay-v1.html?slug=' + s : 'egzersiz-kutuphane-v1.html');
  }, true);
})();
