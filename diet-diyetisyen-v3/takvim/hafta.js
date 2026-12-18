/* Haftalık Takvim (sayfaya özel): hafta ya da gün geçişi ızgarayı, sayaçları, başlığı ve alttaki randevu listesini yeniler; açık saate dokununca
   randevu penceresi tarih, saat ve görüşme şekliyle dolu açılır. Veri sayfadaki [data-hf-veri] bloğundadır. */
(function(){
  'use strict';
  var H = document.querySelector('[data-hf]'), V = document.querySelector('[data-hf-veri]'); if (!H || !V) return;
  var v = JSON.parse(V.textContent), BUGUN = new Date(2026, 11, 12), bas = new Date(2026, 11, 14), gor = 'hafta', sec = 0, AY = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], GUN = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'], TUR = { online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de' };
  function iso(d){ return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function gun(g){ return new Date(bas.getFullYear(), bas.getMonth(), bas.getDate() + g); }
  function yaz(a, n){ var e = document.querySelector('[data-hf-say="' + a + '"]'); if (e) e.textContent = n; }
  function ciz(){
    var saat = '', tek = gor === 'gun', say = { r: 0, on: 0, yz: 0, bos: 0, o: 0, y: 0 };
    Array.prototype.slice.call(H.children).forEach(function(el){
      if (el.classList.contains('dh-saat')) { saat = el.textContent; return; }
      if (el.hasAttribute('data-hf-gun')) { el.hidden = tek && +el.dataset.hfGun !== sec; var d0 = gun(+el.dataset.hfGun); el.querySelector('small').textContent = d0.getDate() + ' ' + AY[d0.getMonth()].slice(0, 3); return; }
      if (!el.classList.contains('dp-dilim')) return;
      var g = +el.dataset.gun, t = iso(gun(g)), r = v.randevu.filter(function(x){ return x[0] === t && x[1] === saat; })[0], k = v.kapali.filter(function(x){ return t >= x[0] && t <= x[1]; })[0], tur = el.dataset.temel, n = document.createElement(r ? 'a' : 'button');
      n.className = 'dp-dilim' + (r ? ' is-dolu' : k ? ' is-izin' : tur ? ' is-acik' : ''); n.dataset.gun = g; n.dataset.temel = tur;
      var gizli = tek && g !== sec; n.hidden = gizli; var sy = gizli ? {} : say;
      if (r) { n.href = 'randevu.html?id=' + r[4]; n.textContent = r[2]; n.setAttribute('aria-label', GUN[g] + ' ' + saat + ': ' + r[2]); sy.r++; sy[r[3] === 'yuz' ? 'y' : 'o']++; }
      else { n.type = 'button'; var ac = tur && !k; n.disabled = !ac; n.textContent = k ? 'İzin' : tur ? TUR[tur] : '—'; n.setAttribute('aria-label', GUN[g] + ' ' + saat + (ac ? ' · ' + TUR[tur] + ' · randevu oluştur' : k ? ' · ' + k[2] : ' kapalı')); if (ac) { n.dataset.tur = tur; n.dataset.tarih = t; n.dataset.saat = saat; sy.bos++; if (tur !== 'yuz') sy.on++; if (tur !== 'online') sy.yz++; } }
      el.replaceWith(n);
    });
    var s = gun(6), ay = bas.getMonth() === s.getMonth() ? '' : ' ' + AY[bas.getMonth()] + (bas.getFullYear() === s.getFullYear() ? '' : ' ' + bas.getFullYear());
    H.classList.toggle('pe-gun', tek);
    document.querySelector('[data-hf-aralik]').textContent = tek ? gun(sec).getDate() + ' ' + AY[gun(sec).getMonth()] + ' ' + gun(sec).getFullYear() + ', ' + GUN[sec] : bas.getDate() + ay + ' – ' + s.getDate() + ' ' + AY[s.getMonth()] + ' ' + s.getFullYear();
    yaz('randevu', say.r); yaz('bos', say.bos); yaz('online', say.on); yaz('yuz', say.yz);
    var a = document.querySelector('[data-hf-alt]'); if (a) a.textContent = say.r ? say.o + ' online · ' + say.y + ' yüz yüze' : 'Bu dönemde randevu yok';
    var b1 = iso(tek ? gun(sec) : bas), b2 = iso(tek ? gun(sec) : s), n2 = 0;
    document.querySelectorAll('[data-hf-tarih]').forEach(function(x){ var ic = x.dataset.hfTarih >= b1 && x.dataset.hfTarih <= b2; x.hidden = !ic; if (ic) n2++; });
    var bo = document.querySelector('[data-hf-bos]'); if (bo) { bo.hidden = !!n2; bo.previousElementSibling.hidden = !n2; }
    document.querySelectorAll('[data-hf-gorunum]').forEach(function(x){ var on = x.dataset.hfGorunum === gor; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-hf-git]'); if (b) { var y = +b.dataset.hfGit; if (gor === 'gun') { sec += y; if (sec < 0) { sec = 6; bas = gun(-7); } else if (sec > 6) { sec = 0; bas = gun(7); } } else bas = gun(7 * y); ciz(); return; }
    b = e.target.closest && e.target.closest('[data-hf-bugun]'); if (b) { sec = (BUGUN.getDay() + 6) % 7; bas = new Date(BUGUN.getFullYear(), BUGUN.getMonth(), BUGUN.getDate() - sec); ciz(); return; }
    b = e.target.closest && e.target.closest('[data-hf-gorunum]'); if (b) { gor = b.dataset.hfGorunum; ciz(); return; }
    b = e.target.closest && e.target.closest('[data-hf] button.dp-dilim.is-acik'); if (!b) return;
    document.querySelector('.ph-actions [data-ce-ac="ceSeans"]').click();
    var t = b.dataset.tarih, s = b.dataset.saat, y = b.dataset.tur;
    setTimeout(function(){
      var K = document.querySelector('.kb-cekmece.open, .kb-pencere.open'); if (!K) return;
      function koy(ad, deger, yazi){ var el = K.querySelector('[data-ce-ad="' + ad + '"]'); if (!el) return; if ('value' in el) { try { el.value = deger; } catch (x) {} } el.dataset.deger = deger; var y2 = el.querySelector('.kt-deger'); if (y2) y2.textContent = yazi; el.classList.add('is-dolu'); }
      koy('tarih', t, t.split('-').reverse().join('.')); koy('saat', s.replace('.', ':'), s);
      var r = K.querySelector('input[value="' + (y === 'yuz' ? 'yuz_yuze' : 'online') + '"]'); if (r) r.checked = true;
    }, 60);
  });
  if (window.matchMedia('(max-width:640px)').matches) gor = 'gun'; /* telefonda tek gün sığar */
  ciz();
})();
