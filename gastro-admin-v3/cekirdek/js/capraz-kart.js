/* ÇAPRAZ MARKA KARTI · moduller/site/capraz-kart.html. Dört yönetim panelinde aynı dosya.
   Veri: veri/capraz-kartlar.js → window.CAPRAZ = { panel, varlik, markalar, turler, kartlar }.
   kabuk.js'ten ÖNCE bağlanır: önce ?id= kaydı forma yazılır, sonra ortak bileşenler kurulur; kalanı sayfa hazır olunca çalışır.
   Marka seçilince logo ve renk buradan gelir; formda renk alanı yoktur. */
(function(){
  'use strict';
  var V = window.CAPRAZ, F = document.querySelector('[data-capraz-form]'); if (!V || !F) return;
  var Q = new URLSearchParams(location.search), YENI = Q.get('yeni') === '1';
  function $(s, k){ return (k || document).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function alan(a){ return F.querySelector('[data-alan-id="' + a + '"]'); }
  function degisti(el){ el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
  var METIN = { baslik: 'kart-basligi', aciklama: 'kart-aciklamasi', etiket: 'kart-etiketi', dugme: 'dugme-yazisi', bag: 'baglanti', ust: 'ust-etiket', bolum: 'bolum-basligi', bolumAciklama: 'bolum-aciklamasi', tumu: 'tumu-yazisi', tumuBag: 'tumu-baglantisi' };
  var K = YENI ? null : V.kartlar.filter(function(k){ return k.id === Q.get('id'); })[0] || V.kartlar[0] || null;
  var KURAL = { turler: [], kip: 'tumu', esles: 'biri', kategori: [], etiket: [], sayfa: [] };

  /* ---------- 1) kaydı forma yaz ---------- */
  function secimYaz(a, v){
    var s = alan(a), o = s && s.querySelector('button[data-deger="' + v + '"]'); if (!o) return;
    s.setAttribute('data-deger', v); s.classList.add('is-dolu'); $$('button[data-deger]', s).forEach(function(b){ b.classList.toggle('is-sec', b === o); }); s.querySelector('.ks-deger').textContent = o.getAttribute('data-ad');
  }
  if (K) {
    Object.keys(METIN).forEach(function(k){ var e = alan(METIN[k]); e.value = K[k] || ''; if (e.tagName === 'TEXTAREA') e.textContent = K[k] || ''; if (K.cv && K.cv[k]) e.setAttribute('data-ceviri', JSON.stringify(K.cv[k])); });
    secimYaz('marka', K.marka); secimYaz('durum', K.durum); alan('sira').value = K.sira;
    var g = alan('kart-gorseli'); if (K.gorsel) { g.setAttribute('data-ornek', K.gorsel); g.setAttribute('data-ornek-url', V.varlik + K.gorsel); } else { g.removeAttribute('data-ornek'); g.removeAttribute('data-ornek-url'); }
    Object.keys(KURAL).forEach(function(k){ if (K.kural[k]) KURAL[k] = K.kural[k].slice(); });
    $('[data-ck-ad]').textContent = K.baslik; document.title = document.title.replace(/^[^·]*/, K.baslik + ' ');
    var nk = $('.status-dot'); if (nk) nk.setAttribute('data-state', K.durum);
    var st = $('[data-ck-site]'), t0 = V.turler[KURAL.turler[0]] || {}, s0 = (t0.sayfalar || []).filter(function(x){ return x[0] === KURAL.sayfa[0]; })[0], ad0 = s0 && s0[1] || t0.site;
    if (st) { if (ad0) st.setAttribute('href', ad0); else st.hidden = true; }
  }

  /* ---------- 2) nerede görünür ---------- */
  var T = $('[data-ck-turler]'), KP = $('[data-ck-kip]'), ES = $('[data-ck-esles]');
  function tur(id){ return V.turler[id] || {}; }
  function secili(){ return KURAL.turler.filter(function(t){ return V.turler[t]; }); }
  function tekil(){ var s = secili(); return s.length > 0 && s.every(function(t){ return tur(t).tekil; }); }
  function havuz(a){ var h = []; secili().forEach(function(t){ (tur(t)[a === 'sayfa' ? 'sayfalar' : a] || []).forEach(function(x){ var ad = Array.isArray(x) ? x[0] : x; h.push(ad + ' · ' + tur(t).ad + (Array.isArray(x) && a !== 'sayfa' ? ', ' + x[1] : '')); }); }); return h; }
  /* bir içerik türü kapatılınca seçimi silinmez, yalnız görünmez; tür yeniden açılınca geri gelir */
  function gecerli(a){ var h = havuz(a); return KURAL[a].map(function(v){ return h.indexOf(v) > -1 ? v : h.filter(function(x){ return x.split(' · ')[0] === v; })[0]; }).filter(Boolean); }
  function cipCiz(B){
    var a = B.getAttribute('data-ck-sec'), L = gecerli(a), ad = B.getAttribute('data-ad');
    B.innerHTML = L.map(function(v){ var p = v.split(' · ')[0]; return '<span class="kb-cip" data-deger="' + esc(v) + '" title="' + esc(v) + '"><span>' + esc(p) + '</span><button type="button" data-kaldir aria-label="Kaldır: ' + esc(p) + '">' + ik('fa-xmark') + '</button></span>'; }).join('') + '<button type="button" class="kbg-ekle" data-ac aria-haspopup="dialog" aria-label="' + esc(ad) + ' ekle">' + ik('fa-plus') + 'Ekle</button>';
  }
  function ozet(){
    var s = secili(); if (!s.length) return 'İçerik türü seçin.';
    var ek = '', bag = KURAL.esles === 'hepsi' ? ' ve ' : ' ya da ', cok = s.filter(function(t){ return !tur(t).tekil; });
    if (cok.length) {
      if (KURAL.kip === 'sayfa') { var p = gecerli('sayfa').map(function(v){ return '“' + v.split(' · ')[0] + '”'; }); ek = p.length ? p.join(', ') : 'sayfa seçilmedi'; }
      else if (KURAL.kip === 'kural') { var c = gecerli('kategori').concat(gecerli('etiket')).map(function(v){ return '“' + v.split(' · ')[0] + '”'; }); ek = c.length ? c.join(bag) : 'kategori ya da etiket seçilmedi'; }
      else ek = 'bütün sayfalar';
    }
    return s.filter(function(t){ return tur(t).tekil; }).map(function(t){ return tur(t).ad; }).concat(cok.length ? [cok.map(function(t){ return tur(t).ad; }).join(', ') + ': ' + ek] : []).join(' · ');
  }
  function kuralCiz(){
    $$('button', T).forEach(function(b){ var on = KURAL.turler.indexOf(b.getAttribute('data-deger')) > -1; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    [[KP, KURAL.kip], [ES, KURAL.esles]].forEach(function(x){ $$('button', x[0]).forEach(function(b){ var on = b.getAttribute('data-deger') === x[1]; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); });
    var s = secili(), tek = tekil(), kat = havuz('kategori').length, etk = havuz('etiket').length;
    $('[data-ck-kip-satir]').hidden = !s.length || tek;
    $$('[data-ck-kipte]').forEach(function(e){ e.hidden = !s.length || tek || e.getAttribute('data-ck-kipte') !== KURAL.kip; });
    $('[data-ck-satir="kategori"]').hidden = !kat; $('[data-ck-satir="etiket"]').hidden = !etk; $('[data-ck-satir="esles"]').hidden = !(kat || etk);
    var yok = s.filter(function(t){ var x = tur(t); return !x.tekil && !(x.kategori || []).length && !(x.etiket || []).length; }).map(function(t){ return tur(t).ad; }), y = $('[data-ck-katsiz]');
    y.hidden = !yok.length; y.textContent = yok.length ? yok.join(', ') + ' içeriklerinde kategori yok; sayfaları “Tek tek seç” ile bağlayın.' : '';
    $$('[data-ck-sec]').forEach(cipCiz); $('[data-ck-ozet]').textContent = ozet();
    if (s.length) { var r = T.closest('.frow'); if (r) r.classList.remove('has-error'); }
  }
  function kuralDegisti(el){ kuralCiz(); degisti(el); }
  T.innerHTML = Object.keys(V.turler).map(function(t){ return '<button type="button" class="chip" aria-pressed="false" data-deger="' + t + '">' + esc(V.turler[t].ad) + '</button>'; }).join('');
  T.addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return; var t = b.getAttribute('data-deger'), i = KURAL.turler.indexOf(t); if (i > -1) KURAL.turler.splice(i, 1); else KURAL.turler.push(t); kuralDegisti(T); });
  [[KP, 'kip'], [ES, 'esles']].forEach(function(x){
    x[0].addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b || KURAL[x[1]] === b.getAttribute('data-deger')) return; KURAL[x[1]] = b.getAttribute('data-deger'); kuralDegisti(x[0]); });
    x[0].addEventListener('keydown', function(e){ var d = /^Arrow(Right|Down)$/.test(e.key) ? 1 : /^Arrow(Left|Up)$/.test(e.key) ? -1 : 0; if (!d) return; e.preventDefault(); var B = $$('button', x[0]), i = B.indexOf(document.activeElement), n = B[(i + d + B.length) % B.length]; n.click(); n.focus(); });
  });
  F.addEventListener('click', function(e){
    var B = e.target.closest('[data-ck-sec]'); if (!B) return; var a = B.getAttribute('data-ck-sec');
    if (e.target.closest('[data-kaldir]')) { var v = e.target.closest('.kb-cip').getAttribute('data-deger'); KURAL[a] = KURAL[a].filter(function(x){ return x !== v && x !== v.split(' · ')[0]; }); kuralDegisti(B); $('[data-ac]', B).focus(); }
    else if (e.target.closest('[data-ac]') && window.kbSecPencere) window.kbSecPencere({ baslik: B.getAttribute('data-ad') + ' seç', havuz: havuz(a), secili: gecerli(a), tek: false, enCok: 0, serbest: false }, function(s){
      var g = gecerli(a), gizli = KURAL[a].filter(function(x){ return !g.some(function(y){ return y === x || y.split(' · ')[0] === x; }); }); KURAL[a] = s.concat(gizli); kuralDegisti(B); $('[data-ac]', B).focus(); });
  });
  kuralCiz();

  /* ---------- 3) marka kimliği ve canlı önizleme (ortak bileşenler kurulduktan sonra) ---------- */
  function logo(m){ return m.logo ? '<img src="' + esc(V.varlik + m.logo) + '" alt="' + esc(m.ad) + '">' : '<span class="ck-yazi-logo">' + ik(m.ikon) + esc(m.ad) + '</span>'; }
  function hazir(){
    var bos0 = window.kbAlanBos; window.kbAlanBos = function(el){ return el === T ? !secili().length : bos0 ? bos0(el) : false; };
    var dil = $('[data-dil-secici]'), O = $('[data-ck-oniz]'), M = $('[data-ck-marka]'), KOM = $('[data-ck-komsu]');
    function oku(k){ var e = alan(METIN[k]), d = dil && dil.kbDil, v = tz(e.value); return v || !d || d.aktif() === d.ana ? v : tz(d.deger(e, d.ana)); } /* boş çeviri sitede Türkçe görünür */
    function ciz(){
      var m = V.markalar[alan('marka').getAttribute('data-deger')], G = alan('kart-gorseli'), kr = G.kbGorsel && G.querySelector('[data-kirp-oran]');
      M.classList.toggle('is-bos', !m); M.style.setProperty('--ck', m ? m.renk : 'transparent');
      M.innerHTML = m ? '<span class="ck-logo">' + logo(m) + '</span><span class="ck-renk" aria-hidden="true"></span><span class="ck-not">Logo ve renk markadan gelir.</span>' : '<span class="ck-not">Marka seçince logosu ve rengi gelir.</span>';
      var ust = oku('ust'), bl = oku('bolum'), ba = oku('bolumAciklama'), tm = oku('tumu'), et = oku('etiket'), b = oku('baslik'), a = oku('aciklama'), d = oku('dugme');
      O.style.setProperty('--ck', m ? m.renk : 'var(--muted)');
      O.innerHTML = '<div class="ck-bolum">' + (ust ? '<span class="ck-ust">' + esc(ust) + '</span>' : m ? '<span class="ck-ust-logo">' + logo(m) + '</span>' : '') + (bl ? '<b>' + esc(bl) + '</b>' : '') + (ba ? '<p>' + esc(ba) + '</p>' : '') + (tm ? '<span class="ck-tumu">' + esc(tm) + ' ' + ik('fa-arrow-right') + '</span>' : '') + '</div>'
        + '<article class="ck-kart">' + (kr ? '<div class="ck-resim">' + (et ? '<span class="ck-cip">' + esc(et) + '</span>' : '') + '</div>' : '') + '<div class="ck-govde">' + (ust || !bl ? (m ? '<span class="ck-marka-ad">' + ik(m.ikon) + esc(m.ad) + '</span>' : '') : '') + (!kr && et ? '<span class="ck-cip is-duz">' + esc(et) + '</span>' : '')
        + '<h3' + (b ? '' : ' class="is-bos"') + '>' + esc(b || 'Kart başlığı') + '</h3>' + (a ? '<p>' + esc(a) + '</p>' : '') + (d ? '<span class="ck-dugme">' + esc(d) + ' ' + ik('fa-arrow-right') + '</span>' : '') + '</div></article>';
      if (kr) { var r = $('.ck-resim', O); ['backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat'].forEach(function(x){ if (kr.style[x]) r.style[x] = kr.style[x]; }); }
      /* aynı başlıktaki kartlar sitede tek bölümde durur */
      var es = dil && dil.kbDil ? tz(dil.kbDil.deger(alan(METIN.bolum), dil.kbDil.ana)) : bl, yer = KURAL.sayfa.join('|');
      var ks = !es ? [] : V.kartlar.filter(function(k){ return (!K || k.id !== K.id) && k.bolum === es && k.kural.turler.join() === KURAL.turler.join() && k.kural.sayfa.join('|') === yer.split('|').map(function(x){ return x.split(' · ')[0]; }).join('|'); });
      KOM.hidden = !ks.length; $('[data-ck-komsu-liste]').innerHTML = ks.map(function(k){ return '<a href="capraz-kart.html?id=' + encodeURIComponent(k.id) + '">' + esc(k.baslik) + '</a>'; }).join(', ');
    }
    var t; function sonra(){ clearTimeout(t); t = setTimeout(ciz, 60); }
    ['input', 'change', 'kb-degisti', 'kb-secim', 'kb-dil-degisti'].forEach(function(o){ document.addEventListener(o, sonra); });
    ciz(); setTimeout(ciz, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hazir); else hazir();
})();
