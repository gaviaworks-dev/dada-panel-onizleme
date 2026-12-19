/* Challenge’larım listesi (madde 92): düzenle sayfasında kaydedilen ad, kapak, süre ve durum satıra yazılır; yeni challenge satır olarak eklenir.
   icerik.js'ten önce yüklenir; satırın nasıl yazılacağını bu dosya söyler. */
(function(){
  'use strict';
  var TIP = { guc: 'Güç', kondisyon: 'Kondisyon', 'kilo-verme': 'Kilo verme', dayaniklilik: 'Dayanıklılık', 'genel-form': 'Genel form' };
  function ikon(a){ var i = document.createElement('i'); i.className = 'fa-solid ' + a; i.setAttribute('aria-hidden', 'true'); return i; }
  window.icerikSatir = function(r, h, k){
    var A = h.alan, n = r.querySelector('.rcp-name'), g = r.querySelector('.rcp-thumb'), c = r.querySelectorAll('.kb-kisa'), p = r.querySelector('.pstat'), gun = +A['sure-gun'] || 0, kisi = [].concat(A.katilimcilar || []), bitti = A.durum === 'bitti';
    var sure = gun ? (gun % 7 ? gun + ' gün' : gun / 7 + ' hafta') : '';
    n.textContent = n.title = h.ad; r.querySelector('.rcp-by').textContent = A['kisa-hedef'] || ''; c[0].textContent = TIP[A['hedef-tipi']] || ''; if (r.hasAttribute('data-ic-yeni') || +r.getAttribute('data-gun') !== gun) c[1].textContent = sure; c[3].textContent = kisi.length + ' danışan';
    p.className = 'pstat ' + (bitti ? '' : 'info'); p.textContent = bitti ? 'Bitti' : 'Sürüyor';
    if (g && h.kapak && /^data:image\/(jpeg|png|webp);base64,/.test(h.kapak.veri)) { g.textContent = ''; g.classList.remove('is-bos'); g.style.backgroundImage = 'url("' + h.kapak.veri + '")'; }
    else if (g && !k.kapak && r.hasAttribute('data-ic-yeni')) { g.style.backgroundImage = ''; g.classList.add('is-bos'); g.textContent = ''; g.appendChild(ikon('fa-flag-checkered')); }
    r.setAttribute('data-durum', bitti ? 'bitti' : 'suruyor'); r.setAttribute('data-tip', A['hedef-tipi'] || ''); r.setAttribute('data-baslik', h.ad); r.querySelector('.kb-onay-kutu').setAttribute('aria-label', 'Seç: ' + h.ad);
    r.setAttribute('data-ara', [h.ad, A['kisa-hedef'], TIP[A['hedef-tipi']], sure, kisi.join(' '), p.textContent].join(' '));
  };
  window.icerikYeniSatir = function(T, id, k){
    var o = T.querySelector('tr[data-satir][data-durum="suruyor"]'); if (!o) return null;
    var r = o.cloneNode(true), u = 'challenge.html?id=' + encodeURIComponent(id), gun = +k.alan['sure-gun'] || 0, il = r.querySelectorAll('.kb-kisa')[2], not = il.parentNode.querySelector('.kb-alt-not');
    r.setAttribute('data-ic-yeni', ''); r.setAttribute('data-satir', id); r.setAttribute('data-href', u); Array.prototype.forEach.call(r.querySelectorAll('a[href^="challenge.html"]'), function(a){ a.setAttribute('href', u); });
    Array.prototype.forEach.call(r.querySelectorAll('.ic-site'), function(x){ x.remove(); }); il.textContent = '%0'; if (not) not.textContent = gun + ' gün · yeni başladı';
    T.insertBefore(r, T.firstChild); return r;
  };
})();
