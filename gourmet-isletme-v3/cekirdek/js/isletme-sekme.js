/* Mekân Bilgileri / Salon Bilgileri sekme şeridi (madde 114) · iki işletme panelinde aynı dosya. Kaynak: ortak-v3/isletme/sekme.js, dağıtan: ortak-v3/arac/menu-isletme.py
   Her sekme kendi sayfasıdır. Bu dosya şeridin hemen ardından yüklenir: şeridin ve sayfanın kaydırma yeri ilk çizimden önce kurulur, sekme değişince sayfa zıplamaz.
   Kaydedilmemiş değişiklik uyarısı form.js'tedir; burada geçiş durdurulmaz. */
(function(){
  'use strict';
  var N = document.querySelector('.sk-serit'), K = N && N.parentNode, on = N && N.querySelector('[aria-current="page"]'), ANAHTAR = 'dadaIsletmeSekme', git = null, D = null;
  if (!on) return;
  try { D = JSON.parse(sessionStorage.getItem(ANAHTAR)); sessionStorage.removeItem(ANAHTAR); } catch (e) {}
  if (!D || D.yol !== location.pathname) D = null;

  function goster(pay){ /* etkin sekme, yanındakinin ucu da görünecek kadar içeride */
    var sol = on.offsetLeft, sag = sol + on.offsetWidth;
    if (sol - pay < N.scrollLeft) N.scrollLeft = sol - pay; else if (sag + pay > N.scrollLeft + N.clientWidth) N.scrollLeft = sag + pay - N.clientWidth;
  }
  function kenar(){ var x = N.scrollLeft, son = N.scrollWidth - N.clientWidth; K.classList.toggle('is-sol', x > 4); K.classList.toggle('is-sag', x < son - 4); }
  if (D) N.scrollLeft = D.x;
  goster(60); kenar();
  N.addEventListener('scroll', kenar, { passive: true });
  window.addEventListener('resize', function(){ goster(60); kenar(); });
  window.addEventListener('load', function(){ goster(60); kenar(); }); /* yazı tipi gelince genişlik değişebilir */

  [-1, 1].forEach(function(y){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sk-ok'; b.tabIndex = -1; b.setAttribute('data-yon', y); b.setAttribute('aria-hidden', 'true');
    b.innerHTML = '<i class="fa-solid fa-chevron-' + (y < 0 ? 'left' : 'right') + '"></i>';
    b.addEventListener('click', function(){ N.scrollBy({ left: y * N.clientWidth * .6, behavior: 'smooth' }); }); K.appendChild(b);
  });

  /* sayfanın yeri: içerik henüz okunmadan yükseklik ayrılır, sayfa tam yüklenince bırakılır */
  if (D && D.y > 0) {
    var H = document.documentElement, eski = H.style.minHeight; H.style.minHeight = (D.y + window.innerHeight) + 'px'; window.scrollTo(0, D.y);
    window.addEventListener('load', function(){ H.style.minHeight = eski; });
  }
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href]'); if (a) git = N.contains(a) ? a.pathname : null; }, true);
  window.addEventListener('pagehide', function(){ if (git) try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ yol: git, x: N.scrollLeft, y: window.scrollY })); } catch (e) {} });
})();
