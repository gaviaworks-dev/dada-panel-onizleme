/* Gün kopyalama menüsü (madde 96) · dört panelde birebir aynı dosya; biri değişince öbürlerine kopyalanır:
   fit-isletme-v3/salon · gourmet-isletme-v3/mekan · fit-antrenor-v3/takvim · diet-diyetisyen-v3/takvim
   Kaynak gün, düğmeye basılan satırdır; menüde yalnız hedef seçilir ve seçilen anında uygulanır.
   window.kbGunKopya.ac({
     dugme   : function(){ return <menüyü açan düğme> }   (liste yeniden çizilirse yenisi bulunur)
     gun     : 0–6 (0 Pazartesi)
     al      : function(){ return <bütün günlerin şu anki hâli> }
     uygula  : function(hedefler){ … }                    kaynak günün saatleri bu günlere yazılır
     koy     : function(hal, gunler){ … }                 verilen günler eski hâline döner
   }) */
(function(){
  'use strict';
  var GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], ACIK = null;
  var HAZIR = [['Hafta içine', [0, 1, 2, 3, 4], 'hafta içine'], ['Hafta sonuna', [5, 6], 'hafta sonuna'], ['Tüm günlere', [0, 1, 2, 3, 4, 5, 6], 'tüm günlere']];
  function bildir(m, g){ if (window.kbBildir) window.kbBildir(m, g); }
  function yerlestir(){
    if (!ACIK) return; var d = ACIK.o.dugme(), M = ACIK.el; if (!d || !d.isConnected) { kapat(false); return; }
    var r = d.getBoundingClientRect(), w = M.offsetWidth, h = M.offsetHeight, gen = document.documentElement.clientWidth, ust = document.querySelector('.pnl-top'), kb = document.querySelector('.kb-kaydet'), k = kb && kb.getBoundingClientRect();
    var tepe = ust ? Math.max(0, ust.getBoundingClientRect().bottom) : 0, dip = k && k.height && k.top < innerHeight ? k.top : innerHeight, y = r.bottom + 6;
    if (y + h > dip - 8) y = r.top - 6 - h >= tepe + 8 ? r.top - 6 - h : Math.max(tepe + 8, dip - 8 - h);
    M.style.left = Math.max(8, Math.min(gen - w - 8, r.right - w)) + scrollX + 'px'; M.style.top = y + scrollY + 'px';
  }
  function adlar(L){ return L.map(function(g){ return GUN[g]; }).join(', '); }
  /* tek tek işaretlenen günler menü kapanınca tek bildirimde toplanır; Geri al hepsini eski hâline döndürür */
  function kapat(odakla, soz){
    if (!ACIK) return; var A = ACIK, L = A.secili.slice().sort(), d; ACIK = null; A.el.remove(); d = A.o.dugme(); if (d) { d.setAttribute('aria-expanded', 'false'); if (odakla) d.focus({ preventScroll: true }); }
    if (soz || L.length) bildir(GUN[A.o.gun] + ' saatleri ' + (soz || adlar(L) + (L.length > 1 ? ' günlerine' : ' gününe')) + ' kopyalandı', function(){ A.o.koy(A.hal, A.degisen); });
  }
  function isle(L){ L.forEach(function(g){ if (ACIK.degisen.indexOf(g) < 0) ACIK.degisen.push(g); }); ACIK.o.uygula(L); yerlestir(); }
  function ac(o){
    if (ACIK) { var ayni = ACIK.o.gun === o.gun && ACIK.o.dugme() === o.dugme(); kapat(ayni); if (ayni) return; }
    var M = document.createElement('div'), d = o.dugme(), i = 0; M.className = 'gk-menu'; M.setAttribute('role', 'dialog'); M.setAttribute('aria-label', GUN[o.gun] + ' saatlerini kopyala');
    M.innerHTML = '<p class="gk-bas">' + GUN[o.gun] + ' saatlerini kopyala</p><div class="gk-hazir">' + HAZIR.map(function(h, n){ return '<button type="button" data-gk-hazir="' + n + '">' + h[0] + '</button>'; }).join('') + '</div><div class="gk-gunler" role="group" aria-label="Tek tek gün seç">' +
      GUN.map(function(ad, g){ return g === o.gun ? '' : '<label><input type="checkbox" value="' + g + '" aria-label="' + ad + '"><span aria-hidden="true">' + KISA[g] + '</span></label>'; }).join('') + '</div>';
    document.body.appendChild(M); ACIK = { el: M, o: o, hal: o.al(), secili: [], degisen: [] }; d.setAttribute('aria-expanded', 'true'); yerlestir(); M.querySelector('button').focus({ preventScroll: true });
    M.addEventListener('click', function(e){
      var b = e.target.closest('[data-gk-hazir]'); if (!b) return; var h = HAZIR[+b.getAttribute('data-gk-hazir')];
      isle(h[1].filter(function(g){ return g !== o.gun; })); ACIK.secili = []; kapat(true, h[2]);
    });
    M.addEventListener('change', function(e){
      var g = +e.target.value, A = ACIK; if (!A) return;
      if (e.target.checked) { A.secili.push(g); isle([g]); } else { A.secili = A.secili.filter(function(x){ return x !== g; }); o.koy(A.hal, [g]); yerlestir(); }
    });
    M.addEventListener('keydown', function(e){
      var L = [].slice.call(M.querySelectorAll('button, input')), n = L.indexOf(document.activeElement), y = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (y) { e.preventDefault(); L[(n + y + L.length) % L.length].focus(); }
      else if (e.key === 'Enter' && e.target.type === 'checkbox') { e.preventDefault(); e.target.click(); }
      else if (e.key === 'Tab') { e.preventDefault(); i = e.shiftKey ? -1 : 1; L[(n + i + L.length) % L.length].focus(); }
    });
  }
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ACIK) { e.stopPropagation(); kapat(true); } }, true);
  document.addEventListener('pointerdown', function(e){ if (ACIK && !ACIK.el.contains(e.target)) { var d = ACIK.o.dugme(); if (!d || !d.contains(e.target)) kapat(false); } }, true);
  window.addEventListener('resize', yerlestir);
  window.kbGunKopya = { ac: ac, kapat: kapat };
})();
