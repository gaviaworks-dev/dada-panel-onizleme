/* Çalışma saatleri satırı (madde 96 ve 101) · fit-isletme-v3/salon ve gourmet-isletme-v3/mekan klasörlerinde birebir aynı dosya.
   gun-kopya.js ve çekirdek betiklerinden SONRA bağlanır. Her .dp-saat satırına o günün açık süresi ve en sağa Kopyala düğmesi gelir.
   Kopyalama formda kalır; sayfanın kendi Güncelle düğmesiyle kaydedilir. */
(function(){
  'use strict';
  var GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  function $$(s, k){ return Array.prototype.slice.call(k.querySelectorAll(s)); }
  function alan(R){ return $$('.ds-aralik [data-ds]', R); }
  function kutu(R){ return R.querySelector('.toggle input'); }
  function dk(v){ var p = String(v).split(/[.:]/); return +p[0] * 60 + +p[1]; }
  function sureYaz(R){
    var g = alan(R), t = 0, i, f, s = R.querySelector('.dp-saat-sure'), y;
    if (kutu(R).checked) for (i = 0; i + 1 < g.length; i += 2) if (g[i].value && g[i + 1].value) { f = dk(g[i + 1].value) - dk(g[i].value); t += f <= 0 ? f + 1440 : f; } /* gece yarısını geçen kapanış */
    y = t && !R.classList.contains('is-hata') ? (Math.floor(t / 60) ? Math.floor(t / 60) + ' sa' : '') + (t % 60 ? (t >= 60 ? ' ' : '') + t % 60 + ' dk' : '') : ''; if (s.textContent !== y) s.textContent = y;
  }
  function hal(R){ return { acik: kutu(R).checked, v: alan(R).map(function(x){ return x.value; }) }; }
  function yaz(R, h){ /* olaylar: satırın görünümü, özet ve kaydet çubuğu çekirdekte yenilenir */
    var g = alan(R); kutu(R).checked = h.acik; g.forEach(function(x, i){ x.value = h.v[i] || ''; }); g[0].dispatchEvent(new Event('input', { bubbles: true })); sureYaz(R);
  }
  $$('.dp-saat-blok', document).forEach(function(B){
    var S = $$('.dp-saat', B); if (S.length !== 7) return; B.classList.add('is-satirli'); if (alan(S[0]).length > 2) B.classList.add('is-cift');
    S.forEach(function(R, n){
      var s = document.createElement('span'), b = document.createElement('button'), tekrar = function(){ setTimeout(function(){ sureYaz(R); }, 0); };
      s.className = 'dp-saat-sure'; b.type = 'button'; b.className = 'gk-dugme'; b.title = 'Bu günün saatlerini kopyala'; b.innerHTML = '<i class="fa-solid fa-copy" aria-hidden="true"></i>';
      b.setAttribute('aria-label', 'Kopyala: ' + GUN[n] + ' saatleri'); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); R.appendChild(s); R.appendChild(b);
      R.addEventListener('input', tekrar); R.addEventListener('change', tekrar); sureYaz(R);
      b.addEventListener('click', function(){ window.kbGunKopya.ac({ dugme: function(){ return b; }, gun: n, al: function(){ return S.map(hal); },
        uygula: function(L){ var h = hal(R); L.forEach(function(g){ yaz(S[g], h); }); }, koy: function(H, L){ L.forEach(function(g){ yaz(S[g], H[g]); }); } }); });
    });
    $$('[data-dp-saat-hizli]', B).forEach(function(b){ b.addEventListener('click', function(){ setTimeout(function(){ S.forEach(sureYaz); }, 0); }); });
  });
})();
