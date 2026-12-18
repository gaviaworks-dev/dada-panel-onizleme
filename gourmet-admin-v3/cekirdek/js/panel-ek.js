/* Gourmet yönetim · panele özgü küçük ekler (ortak bileşen değil) */
/* sihirbaz seçenekleri: satır düzenlenince ikon, alt bilgi ve eşleşen değer yenilenir; eşleştiği bilgi değişince eski değer temizlenir */
(function(){
  function oz(tr, a){ return tr.getAttribute('data-deger-' + a) || ''; }
  function satir(tr){
    var k = tr.querySelector('[data-ikon-hucre] i'), v = oz(tr, 'ikon');
    if (k && tr.hasAttribute('data-deger-ikon')) { k.className = !v ? 'fa-solid fa-minus' : v.indexOf('bayrak-') === 0 ? 'kb-bayrak kb-' + v : 'fa-solid ' + v; if (tr.hasAttribute('data-deger-renk')) k.style.color = oz(tr, 'renk'); }
    Array.prototype.forEach.call(tr.querySelectorAll('.rcp-by[data-hucre]'), function(b){ b.hidden = !oz(tr, b.getAttribute('data-hucre')); });
    Array.prototype.forEach.call(tr.querySelectorAll('[data-sayi-hucre]'), function(x){ x.textContent = oz(tr, x.getAttribute('data-sayi-hucre')).split('|').filter(Boolean).length + ' ' + x.getAttribute('data-sayi-ad'); });
    var h = tr.querySelector('[data-eslesme-ozet]'), e = oz(tr, 'eslesme');
    if (h) { var d = oz(tr, e).split('|').join(', '); if (e === 'zorluk') d = { cok_kolay: 'Çok kolay', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', ustalik: 'Ustalık' }[d] || d; if (e === 'sure') d = d ? 'En çok ' + d + ' dakika' : ''; h.textContent = e === 'hepsi' ? 'Süzmez' : d || '—'; h.title = h.textContent; }
  }
  document.addEventListener('kb-satir-duzenlendi', function(e){ if (e.detail && e.detail.satir) satir(e.detail.satir); });
  /* şablon içindeki ortak ikon listesi form açılmadan dolar; seçenekler kurulurken hazır olur */
  Array.prototype.forEach.call(document.querySelectorAll('template'), function(t){
    Array.prototype.forEach.call(t.content.querySelectorAll('.kb-secim-liste[data-liste-kaynak]'), function(l){ var k = document.getElementById(l.getAttribute('data-liste-kaynak')); if (k && !l.children.length) l.appendChild(document.importNode(k.content, true)); });
  });
  /* satır formunda açılan ikon seçicinin düğmesi kayıtlı ikonu gösterir */
  if (window.kbKurucu) window.kbKurucu('.kb-ikon-sec[data-alan]', function(s){
    if (s._ikonIzle) return; s._ikonIzle = 1; var i = s.querySelector('.ks-ikon'); if (!i) return;
    function ciz(){ var v = s.getAttribute('data-deger') || ''; i.className = (!v ? 'fa-solid fa-icons' : v.indexOf('bayrak-') === 0 ? 'kb-bayrak kb-' + v : 'fa-solid ' + v) + ' ks-ikon'; }
    ciz(); new MutationObserver(ciz).observe(s, { attributes: true, attributeFilter: ['data-deger'] });
  });
  if (window.kbKurucu) window.kbKurucu('.kb-secim[data-eslesme-sec]', function(s){ s._once = s.getAttribute('data-deger') || ''; });
  document.addEventListener('kb-secim', function(e){
    var s = e.target.closest && e.target.closest('.kb-secim[data-eslesme-sec]'); if (!s) return;
    var v = s.getAttribute('data-deger') || '', once = s._once || ''; s._once = v; if (!once || once === v) return;
    var k = s.closest('.form-grid'), silindi = false;
    Array.prototype.forEach.call(k.querySelectorAll('[data-eslesme-degeri]'), function(x){
      if (x.getAttribute('data-eslesme-degeri').split(' ').indexOf(v) >= 0) return;
      if (x.hasAttribute('data-bagla')) { var b; while ((b = x.querySelector('[data-kaldir]'))) { b.click(); silindi = true; } }
      else if (x.classList.contains('kb-secim')) { if (x.getAttribute('data-deger')) silindi = true; x.setAttribute('data-deger', ''); x.classList.remove('is-dolu'); var l = x.querySelector('.ks-deger'); if (l) l.textContent = x.getAttribute('data-bos') || 'Seçin'; }
      else if (x.value) { x.value = ''; silindi = true; }
    });
    var n = k.querySelector('[data-eslesme-not]'); if (n) n.hidden = !silindi;
    s.querySelector('.kb-secim-btn').focus();
  });
})();
