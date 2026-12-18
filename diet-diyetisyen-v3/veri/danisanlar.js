/* Danışan seçici: açılır listede tam ad ve üye no, ad ya da üye no ile arama (Türkçe harf fark etmez: "ozturk" da "Öztürk"ü bulur).
   Kullanım: sayfada çekirdek betiklerinden (kabuk.js) ÖNCE, varsa kaydı dolduran betikten de önce bağlanır; başka işaretleme gerekmez.
   Adında "danışan" geçen her .kb-secim'e uygulanır, pencere şablonlarındakiler dahil. Üye numaraları örnektir. */
window.KB_DANISAN = {
  'melis-karaca': ['Melis Karaca', 'u-2201'],
  'tuna-erdogan': ['Tuna Erdoğan', 'u-2202'],
  'ceren-duman': ['Ceren Duman', 'u-2203'],
  'can-ozturk': ['Can Öztürk', 'u-2204'],
  'deniz-yildiz': ['Deniz Yıldız', 'u-2205'],
  'gizem-yalcin': ['Gizem Yalçın', 'u-2206'],
  'burak-celik': ['Burak Çelik', 'u-2207'],
  'selin-koc': ['Selin Koç', 'u-2208'],
  'kaan-erdem': ['Kaan Erdem', 'u-2209'],
  'dada-uye': ['Dada Üye', 'u-2210'],
  'alp-dogru': ['Alp Doğru', 'u-2211']
};
(function(){
  'use strict'; var D = window.KB_DANISAN;
  function $$(s, k){ return Array.prototype.slice.call(k.querySelectorAll(s)); }
  function sade(s){ return String(s || '').toLocaleLowerCase('tr').replace(/[ıçğöşüâîû]/g, function(c){ return { 'ı': 'i', 'ç': 'c', 'ğ': 'g', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' }[c]; }).replace(/\s+/g, ' ').trim(); }
  function kur(kok){
    $$('.kb-secim', kok).forEach(function(S){
      var b = S.querySelector('.kb-secim-btn'), L = S.querySelector('.kb-secim-liste'), n = 0; if (!L || !b || !/danışan/i.test(b.getAttribute('aria-label') || '')) return;
      $$('button[data-deger]', L).forEach(function(o){ var d = D[o.getAttribute('data-deger')]; if (!d) return; n++; o.setAttribute('data-ad', d[0]); o.textContent = d[0]; var k = document.createElement('span'); k.className = 'ks-alt'; k.textContent = 'Üye no ' + d[1]; o.appendChild(k); });
      if (!n) return; S.setAttribute('data-danisan-secici', ''); var sec = D[S.getAttribute('data-deger')], y = S.querySelector('.ks-deger'); if (sec && y) y.textContent = sec[0];
      if (!S.querySelector('.kb-secim-ara')) { var a = document.createElement('div'); a.className = 'kb-secim-ara'; a.innerHTML = '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" autocomplete="off">'; L.parentNode.insertBefore(a, L); }
      var i = S.querySelector('.kb-secim-ara input'); i.placeholder = 'Ad ya da üye no'; i.setAttribute('aria-label', 'Ad ya da üye no ile ara'); i.setAttribute('data-danisan-ara', '');
      if (!S.querySelector('.kb-secim-bos')) { var p = document.createElement('p'); p.className = 'kb-secim-bos'; p.hidden = true; p.textContent = 'Eşleşen danışan yok'; L.parentNode.insertBefore(p, L.nextSibling); }
    });
    $$('template', kok).forEach(function(t){ kur(t.content); });
  }
  kur(document);
  /* ortak arama büyük-küçük harfe bakar; bu, sonucun üstüne Türkçe harfsiz eşleşmeyi yazar */
  document.addEventListener('input', function(e){
    var i = e.target; if (!i.matches || !i.matches('[data-danisan-ara]')) return; var m = i.closest('.kb-secim-menu'), v = sade(i.value), n = 0; if (!m) return;
    $$('.kb-secim-liste button[data-deger]', m).forEach(function(o){ var u = !v || sade(o.textContent).indexOf(v) >= 0; o.hidden = !u; if (u) n++; }); var b = m.querySelector('.kb-secim-bos'); if (b) b.hidden = n > 0;
  });
})();
