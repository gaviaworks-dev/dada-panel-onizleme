/* Reklam ekranlarının ortak mantığı (Fit, Gastro, Gourmet, Diet) · veri: veri/reklam-markalar.js (window.KB_REKLAM)
   1) Marka seçimi:  <input class="finput" data-alan-id="marka" data-rk-marka …>  aramalı liste olur; seçili reklam verenin markaları önce gelir,
      bulunamayan ad "'X' ekle" ile eklenir. Değer inputta durur.
   2) Marka kimliği: <div class="form-sec" data-rk-kimlik>  logo · amblem · marka rengi · banner zemini seçilen markadan dolar, elle değişen alan korunur;
      fark varsa "Yalnız bu kreatif" / "Markayı da güncelle" sorulur.
   3) Önizleme:      listelerdeki göz ([data-satir-detay] ya da göz ikonlu bağlantı) her markada aynı pencereyi açar.
   5) Kreatif formu: tür kartları tek satırda kayar; tür değişince uymayan alan boşalır; "Alanı aç" bağlantısı seçimi izler.
   4) Sayfa alanları: window.rkSayfaAlanlari(kap, satirlar)  Reklam Alanları › Sayfaya göre görünümünün listesi. */
(function(){
  'use strict'; if (window.rkMarkaKuruldu || !window.kbKurucu) return; window.rkMarkaKuruldu = true;
  var V = window.KB_REKLAM || { markalar: [], kreatifler: [], kampanyalar: {} }, YENI = /[?&]yeni=1/.test(location.search), KID = new URLSearchParams(location.search).get('id'), SAY = 0;
  var kur = window.kbKurucu, VALD = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kucuk(s){ return tz(s).toLocaleLowerCase('tr'); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ik(i){ return '<i class="fa-solid ' + i + '" aria-hidden="true"></i>'; }
  function bildir(m, tur){ if (window.kbBildir) window.kbBildir(m, null, tur); }
  function ve(L){ return L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' ve ' + L[L.length - 1]; }
  function hex(v){ var m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(tz(v)); if (!m) return tz(v).toUpperCase(); m = m[1]; if (m.length === 3) m = m.replace(/./g, '$&$&'); return '#' + m.toUpperCase(); }
  function ayar(F, ids){ for (var i = 0; i < ids.length; i++) { var e = F.querySelector('[data-alan-id="' + ids[i] + '"]'); if (e) return e; } return null; }
  function markaBul(ad){ ad = kucuk(ad); return V.markalar.filter(function(m){ return kucuk(m.ad) === ad; })[0] || null; }
  function kreatifSay(ad){ ad = kucuk(ad); return V.kreatifler.filter(function(k){ return kucuk(k[2]) === ad; }).length; }

  /* ---------- örnek kayıtların görselleri: dosyası olmayan logo marka adıyla yazılır, amblem baş harftir, zemin marka rengidir ---------- */
  function acik(h){ var n = parseInt(h.slice(1), 16), k = [n >> 16, n >> 8 & 255, n & 255].map(function(v){ v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * k[0] + .7152 * k[1] + .0722 * k[2] > .4; }
  function svg(g, y, ic){ return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + g + '" height="' + y + '" viewBox="0 0 ' + g + ' ' + y + '">' + ic + '</svg>').replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29'); }
  function gorsel(m, tur){
    var ad = m && m[tur]; if (!ad) return null; var r = /^#[0-9A-F]{6}$/i.test(m.renk) ? m.renk : '#16181B', y = acik(r) ? '#16181B' : '#FFFFFF', yz = esc(m.ad), u = (m.url || {})[tur];
    if (!u && tur === 'logo') { var p = Math.min(104, Math.round(820 / Math.max(m.ad.length, 5))); u = svg(512, 512, '<text x="256" y="' + (256 + p * .35) + '" text-anchor="middle" font-family="Gilroy,Arial,sans-serif" font-weight="800" font-size="' + p + '" fill="' + (acik(r) ? '#16181B' : r) + '">' + yz + '</text>'); }
    if (!u && tur === 'amblem') u = svg(256, 256, '<rect width="256" height="256" rx="48" fill="' + r + '"/><text x="128" y="178" text-anchor="middle" font-family="Gilroy,Arial,sans-serif" font-weight="800" font-size="140" fill="' + y + '">' + esc(m.ad.charAt(0).toLocaleUpperCase('tr')) + '</text>');
    if (!u && tur === 'zemin') u = svg(1600, 600, '<rect width="1600" height="600" fill="' + r + '"/><circle cx="1360" cy="90" r="420" fill="' + y + '" opacity=".08"/><circle cx="220" cy="620" r="340" fill="' + y + '" opacity=".06"/>');
    return { ad: ad, bilgi: m.ad + ' marka kaydından', url: u };
  }

  /* ---------- 1) marka seçimi ---------- */
  function verenAdi(F){
    var s = F.querySelector('[data-alan-id="reklam-veren"]'), d = s && s.getAttribute('data-deger'), yz = s && s.querySelector('.ks-deger'), ad = d && yz ? tz(yz.textContent).split(' · ')[0] : '';
    if (!ad || /^kampanya/i.test(d)) { var k = F.querySelector('[data-alan-id="kampanya"]'), kd = k && k.getAttribute('data-deger') && k.querySelector('.ks-deger'), ka = kd ? tz(kd.textContent).replace(/^KAMP-[\w-]+ · /, '') : ''; ad = V.kampanyalar[ka] || (ad && !/^kampanya/i.test(d) ? ad : ''); }
    return ad;
  }
  kur('input[data-rk-marka]', function(i){
    var F = i.closest('[data-form]') || document, sc = null, yaziyor = false, not = document.createElement('span'); not.className = 'fhint rkm-not'; not.hidden = true;
    i.classList.add('kb-il-deger'); i.tabIndex = -1; i.setAttribute('aria-hidden', 'true');
    var sar = i.closest('.frow'), ip = sar.querySelector('.fhint'); if (ip) ip.parentNode.insertBefore(not, ip.nextSibling); else sar.appendChild(not);
    function notYaz(){
      var m = markaBul(i.value), v = verenAdi(F), t = '';
      if (i.value && !m) t = 'Yeni marka: kaydedince ' + (v ? v + ' reklam verenine' : 'marka listesine') + ' eklenir.';
      else if (m && v && m.veren !== v) t = m.ad + (m.veren ? ', ' + m.veren + ' reklam vereninin markası.' : ' bir reklam verene bağlı değil.');
      not.textContent = t; not.hidden = !t;
    }
    function ciz(){
      if (yaziyor) return; var v = tz(i.value), vr = verenAdi(F), once = V.markalar.filter(function(m){ return vr && m.veren === vr; }), son = V.markalar.filter(function(m){ return once.indexOf(m) < 0; }).sort(function(a, b){ return a.ad.localeCompare(b.ad, 'tr'); }), yeni = v && !markaBul(v), id = 'rkMarka' + (++SAY);
      function o(m){ return '<button type="button" data-deger="' + esc(m.ad) + '" data-ad="' + esc(m.ad) + '"' + (kucuk(m.ad) === kucuk(v) ? ' class="is-sec"' : '') + '><span class="rkm-renk" style="background:' + (m.renk || 'transparent') + '" aria-hidden="true"></span>' + esc(m.ad) + (m.veren && m.veren !== m.ad ? '<span class="ks-alt">' + esc(m.veren) + '</span>' : '') + '</button>'; }
      var y = document.createElement('div'); y.className = 'kb-secim rkm-marka' + (v ? ' is-dolu' : ''); y.setAttribute('data-deger', v); y.setAttribute('data-bos', 'Marka seçin'); y.setAttribute('data-yardimci', '');
      y.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox" aria-label="Marka"><span class="ks-deger">' + esc(v || 'Marka seçin') + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-ara">' + ik('fa-magnifying-glass') + '<input type="search" placeholder="Marka ara ya da yeni ad yaz" aria-label="Marka ara ya da yeni ad yaz" autocomplete="off" maxlength="120"></div><div class="kb-secim-liste" role="listbox">'
        + (yeni ? '<div class="ks-grup">Yeni marka</div>' + o({ ad: v }) : '') + (once.length ? '<div class="ks-grup">' + esc(vr) + ' markaları</div>' + once.map(o).join('') : '') + (son.length ? '<div class="ks-grup">' + (once.length ? 'Diğer markalar' : 'Markalar') + '</div>' + son.map(o).join('') : '')
        + '</div><button type="button" class="rkm-ekle" hidden>' + ik('fa-plus') + '<span></span></button></div>';
      if (sc) sc.replaceWith(y); else i.parentNode.insertBefore(y, i.nextSibling); sc = y; window.kbSecimKur(y.parentNode);
      var ara = y.querySelector('.kb-secim-ara input'), ek = y.querySelector('.rkm-ekle');
      ara.addEventListener('input', function(){ setTimeout(function(){ var t = tz(ara.value), tam = t && markaBul(t); ek.hidden = t.length < 2 || !!tam; ek.lastChild.textContent = '“' + t + '” ekle'; ek.setAttribute('data-ad', t); }, 0); });
      ara.addEventListener('keydown', function(e){ if (e.key !== 'Enter') return; e.preventDefault(); var g = $$('.kb-secim-liste button[data-deger]', y.contains(ara) ? y : document.getElementById(id)).filter(function(b){ return !b.hidden; }); if (!ek.hidden && !g.length) ek.click(); else if (ara.value && g.length === 1) g[0].click(); });
      ek.addEventListener('click', function(){ y.querySelector('.kb-secim-btn').click(); sec(ek.getAttribute('data-ad')); });
      y.addEventListener('kb-secim', function(e){ e.stopPropagation(); sec(e.detail.deger); });
      notYaz();
    }
    function sec(d){ var once = i.value; if (kucuk(d) === kucuk(once)) return ciz(); yaziyor = true; VALD.set.call(i, d); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); yaziyor = false; var r = i.closest('.frow'); if (r) r.classList.remove('has-error'); ciz(); i.dispatchEvent(new CustomEvent('rk-marka', { bubbles: true, detail: { once: once } })); i.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); }
    if (window.kbDegerIzle) window.kbDegerIzle(i, ciz); ciz(); setTimeout(ciz, 0);
    i.addEventListener('focus', function(){ if (sc) sc.querySelector('.kb-secim-btn').focus(); });
    F.addEventListener('kb-secim', function(e){ var a = e.target.getAttribute && e.target.getAttribute('data-alan-id'); if (a !== 'reklam-veren' && a !== 'kampanya') return; setTimeout(function(){
      var v = verenAdi(F), L = V.markalar.filter(function(m){ return v && m.veren === v; }); if (!i.value && L.length === 1) sec(L[0].ad); else ciz(); }, 0); });
  });

  /* ---------- 2) marka kimliği ---------- */
  var ALAN = [['logo', 'Logo', ['logo']], ['amblem', 'Amblem', ['amblem']], ['renk', 'Marka rengi', ['birincil-renk', 'marka-rengi']], ['zemin', 'Banner zemini', ['banner-zemini']]];
  kur('[data-rk-kimlik]', function(S){
    var F = S.closest('[data-form]') || document, M = F.querySelector('input[data-rk-marka]'); if (!M) return;
    var A = ALAN.map(function(a){ var el = ayar(S, a[2]); return el && { k: a[0], ad: a[1], el: el, sar: el.closest('.frow') }; }).filter(Boolean), m = null, sessiz = false;
    var B = document.createElement('div'), gr = 'rkmKapsam' + (++SAY); B.className = 'rkm-kapsam'; B.hidden = true;
    B.innerHTML = '<div class="rkm-kapsam-bas"><span data-rkm-fark></span><button type="button" class="btn btn-ghost btn-sm" data-rkm-don>' + ik('fa-rotate-left') + 'Markadakine Dön</button></div><div class="rkm-secim" role="radiogroup" aria-label="Değişiklik nerede geçerli olsun?">'
      + '<label><input type="radio" name="' + gr + '" value="kreatif" checked><span><b>Yalnız bu kreatif</b><small>Marka kaydı değişmez.</small></span></label><label><input type="radio" name="' + gr + '" value="marka"><span><b>Markayı da güncelle</b><small data-rkm-say></small></span></label></div>';
    S.appendChild(B);
    function deger(a){ if (a.k === 'renk') return hex(a.el.value); return a.el.kbGorsel ? a.el.kbGorsel.ad : ''; }
    function markada(a, x){ x = x === undefined ? m : x; return x ? (a.k === 'renk' ? (x.renk ? hex(x.renk) : '') : x[a.k] || '') : ''; }
    function yaz(a, x){
      if (a.k === 'renk') { var v = markada(a, x); if (hex(a.el.value) === v && a.el.value) return; a.el.value = v; a.el.dispatchEvent(new Event('input', { bubbles: true })); a.el.dispatchEvent(new Event('change', { bubbles: true })); }
      else if (a.el._kbKoy) a.el._kbKoy(x ? gorsel(x, a.k) : null);
      if (a.sar) a.sar.classList.remove('has-error');
    }
    function farklar(){ return A.filter(function(a){ return deger(a) !== markada(a); }); }
    function kapsam(){ return B.querySelector('input:checked').value; }
    function sifirla(){ B.querySelector('input[value="kreatif"]').checked = true; }
    function ciz(){
      var L = m ? farklar() : [], z = ayar(S, ['arka-plan-kullan', 'marka-zemini']), zk = A.filter(function(a){ return a.k === 'zemin'; })[0];
      if (z && zk && !zk.sar.hasAttribute('data-goster-eger')) zk.sar.hidden = !z.checked; bosYaz();
      A.forEach(function(a){ if (a.sar) a.sar.setAttribute('data-rkm', !m ? '' : L.indexOf(a) >= 0 ? 'ozel' : deger(a) ? 'marka' : ''); });
      var G = L.filter(function(a){ return !a.sar || !a.sar.hidden; }); B.hidden = !G.length; if (!G.length) return sifirla();
      B.querySelector('[data-rkm-fark]').textContent = ve(G.map(function(a, n){ return n ? a.ad.toLocaleLowerCase('tr') : a.ad; })) + ', ' + m.ad + ' marka kaydından farklı.';
      var n = kreatifSay(m.ad); B.querySelector('[data-rkm-say]').textContent = n ? n + ' kreatif etkilenir.' : 'Bu markada başka kreatif yok.'; B.setAttribute('data-sayi', n);
    }
    /* logo, amblem ve zemin markadan gelir: kutuda yalnız "Değiştir" durur; markada yoksa boş yükleme kutusu yerine markanın adı yazar */
    A.forEach(function(a){ if (a.k === 'renk') return; a.el.classList.add('rkm-markadan'); var d = a.el.querySelector('.fm-bos [data-fm-yukle]'); if (d) d.lastChild.textContent = 'Değiştir'; });
    function bosYaz(){
      var ad = m ? m.ad : tz(M.value); A.forEach(function(a){ var b = a.k !== 'renk' && a.el.querySelector('.fm-bos'); if (!b) return;
        b.querySelector('.fm-bos-kutu').textContent = ad || 'Marka'; b.querySelector('b').textContent = a.ad + ' yok';
        b.querySelector('b + span').textContent = ad ? ad + ' marka kaydında yok' + (a.k === 'logo' ? '; reklamda adı yazılır.' : '.') : 'Marka seçilince kendiliğinden gelir.'; });
    }
    function hepsi(x){ A.forEach(function(a){ yaz(a, x); }); }
    M.addEventListener('rk-marka', function(){
      var eski = m, yeni = markaBul(M.value), L = eski ? A.filter(function(a){ return deger(a) !== markada(a, eski); }) : A.filter(function(a){ return deger(a); });
      A.forEach(function(a){ if (L.indexOf(a) < 0) yaz(a, yeni); }); m = yeni; sifirla(); ciz();
      var S2 = m ? L.filter(function(a){ return markada(a) && markada(a) !== deger(a); }) : []; if (!S2.length) return;
      window.kbOnay({ ikon: 'fa-copyright', baslik: 'Elle değiştirdiğiniz alanlar korunsun mu?', metin: ve(S2.map(function(a, n){ return n ? a.ad.toLocaleLowerCase('tr') : a.ad; })) + ' bu kreatif için değiştirilmiş. İsterseniz ' + m.ad + ' markasının bilgileri yazılır.', evet: 'Markanınkini Yaz', vazgec: 'Benimkini Koru', evetIs: function(){ S2.forEach(function(a){ yaz(a, m); }); ciz(); } });
    });
    B.addEventListener('click', function(e){ if (!e.target.closest('[data-rkm-don]')) return; farklar().forEach(function(a){ yaz(a, m); }); ciz(); bildir(m.ad + ' marka bilgileri geri yazıldı'); });
    ['input', 'change', 'kb-degisti', 'kb-gorsel'].forEach(function(o){ S.addEventListener(o, function(e){ if (!B.contains(e.target)) setTimeout(ciz, 0); }); });
    /* açılış formu kirletmez: kendi yazdığımız değerlerin olayı bölümden çıkmaz, sonunda önizleme bir kez tazelenir */
    ['input', 'kb-secim', 'kb-degisti', 'kb-gorsel'].forEach(function(o){ S.addEventListener(o, function(e){ if (sessiz) e.stopPropagation(); }); });
    /* ?id= ile gelen kreatifin markası ve reklam vereni listedeki kayıttan */
    function kayitMarkasi(){
      var k = KID && V.kreatifler.filter(function(x){ return x[0] === KID; })[0]; if (!k || kucuk(k[2]) === kucuk(M.value)) return false; var x = markaBul(k[2]), sc = ayar(F, ['reklam-veren']);
      M.value = k[2];
      if (sc) { var o = x && x.veren && $$('.kb-secim-liste [data-deger]', sc).filter(function(b){ return kucuk((b.getAttribute('data-ad') || '').split(' · ')[0]) === kucuk(x.veren); })[0]; sc.setAttribute('data-deger', o ? o.getAttribute('data-deger') : ''); sc.classList.toggle('is-dolu', !!o); $$('.is-sec', sc).forEach(function(b){ b.classList.remove('is-sec'); }); if (o) o.classList.add('is-sec'); var y = sc.querySelector('.ks-deger'); if (y) y.textContent = o ? o.getAttribute('data-ad') : sc.getAttribute('data-bos') || 'Seçin'; M.value = k[2]; }
      return true;
    }
    /* boş alan markadan gelir; kayıtlı farklı değere dokunulmaz (başka kayıt açıldıysa hepsi o markadan) */
    function basla(){
      sessiz = true; var baska = kayitMarkasi(); m = markaBul(M.value);
      if (m) A.forEach(function(a){ var d = deger(a); if (baska || !d || (a.k !== 'renk' && d === markada(a) && !(a.el.kbGorsel || {}).url)) yaz(a, m); });
      ciz(); sessiz = false; setTimeout(function(){ F.dispatchEvent(new Event('change', { bubbles: true })); }, 0);
    }
    if (YENI) { m = null; ciz(); } else basla();
    /* kaydedince: yeni marka listeye, seçildiyse kimlik marka kaydına yazılır */
    var cubuk = document.querySelector('.kb-kaydet[data-form-icin="' + F.id + '"]');
    if (cubuk) cubuk.addEventListener('click', function(e){
      if (!e.target.closest('[data-kaydet]') || cubuk.classList.contains('is-kirli')) return; var ad = tz(M.value); if (!ad) return;
      function al(x){ x.url = x.url || {}; A.forEach(function(a){ if (a.k === 'renk') x.renk = deger(a); else { x[a.k] = deger(a); x.url[a.k] = a.el.kbGorsel ? a.el.kbGorsel.url : ''; } }); }
      if (!m) { m = { id: ad, ad: ad, veren: verenAdi(F) }; al(m); V.markalar.push(m); bildir(ad + ' marka listesine eklendi'); VALD.set.call(M, ''); M.value = ad; }
      else if (!B.hidden && kapsam() === 'marka') { al(m); bildir(m.ad + ' marka kaydı da güncellendi · ' + B.getAttribute('data-sayi') + ' kreatif'); }
      ciz();
    });
  });

  /* ---------- 3) önizleme penceresi ---------- */
  function hucre(c){
    var p = c.querySelector('.pstat'), L = [], ek = [];
    if (p) return { html: $$('.pstat', c).map(function(x){ return '<span class="' + esc(x.className) + '">' + esc(tz(x.textContent)) + '</span>'; }).join(' ') };
    $$('.rcp-by, .kb-alt-not', c).forEach(function(x){ var t = tz(x.textContent); if (t) ek.push(t); });
    var y = c.cloneNode(true); $$('.rcp-by, .kb-alt-not, .sr-only', y).forEach(function(x){ x.remove(); }); L = tz(y.textContent);
    return !L || L === '—' ? { html: '' } : { html: esc(L) + ek.map(function(t){ return '<div class="fhint">' + esc(t) + '</div>'; }).join('') };
  }
  function onizle(tr){
    var ana = tr.querySelector('td.kb-ana') || tr.cells[0], ad = tz((ana.querySelector('.rcp-name') || ana.querySelector('b, a') || ana).textContent) || tr.getAttribute('data-baslik') || 'Kayıt', alt = tz((ana.querySelector('.rcp-by') || {}).textContent), bas = tr.closest('table').tHead.rows[0].cells, dl = '', im = ana.querySelector('img');
    Array.prototype.forEach.call(tr.cells, function(c, i){ if (c === ana || c.querySelector('.row-acts, .kb-tutamac') || c.classList.contains('kb-sec-hucre') || !bas[i]) return; var et = tz(bas[i].textContent), h = hucre(c).html; if (et && h) dl += '<dt>' + esc(et) + '</dt><dd>' + h + '</dd>'; });
    var k = tr.querySelector('.row-acts'), d = k.querySelector('a[href] .fa-pen'), b = !d && k.querySelector('button[data-satir-duzenle]'), r = k.querySelector('a[href] .fa-eye'), h = d ? d.closest('a').getAttribute('href') : r ? r.closest('a').getAttribute('href') : b ? '' : tr.getAttribute('data-href') || '';
    var t = document.getElementById('rkOnizleme') || document.body.appendChild(Object.assign(document.createElement('template'), { id: 'rkOnizleme' }));
    t.setAttribute('data-baslik', ad); t.setAttribute('data-alt', alt); var mi = document.querySelector('.sa-mlink.is-active i'); t.setAttribute('data-pencere-ikon', mi ? mi.className : 'fa-solid fa-rectangle-ad');
    t.innerHTML = (im ? '<div class="kb-son-resim"><img src="' + esc(im.currentSrc || im.src) + '" alt=""></div>' : '') + '<dl class="kb-ozet-dl">' + (dl || '<dt>Bilgi</dt><dd>Ek bilgi yok</dd>') + '</dl>'
      + '<div class="kb-kap-alt-cubuk">' + (h ? '<a class="btn btn-acc btn-sm" href="' + esc(h) + '">' + (d ? ik('fa-pen') + 'Düzenle' : ik('fa-chart-line') + 'Raporu Aç') + '</a>' : b ? '<button type="button" class="btn btn-acc btn-sm" data-rkm-duzenle>' + ik('fa-pen') + 'Düzenle</button>' : '') + '</div>';
    window.kbAc('rkOnizleme', 'pencere', function(P){ var x = P.querySelector('[data-rkm-duzenle]'); if (x) x.addEventListener('click', function(){ window.kbKapat(); setTimeout(function(){ b.click(); }, 60); }); });
  }
  /* Reklam verenler (#rkVerenler) ve kampanyalar (#rkKampListe): pencereye istatistik ve kreatif önizlemesi eklenir; sayılar Kreatifler listesindeki satırların toplamıdır */
  function rkmEk(tr, tur){
    var ad = tz(((tr.querySelector('td.kb-ana') || tr).querySelector('.rcp-name') || {}).textContent) || tr.getAttribute('data-baslik') || '', d = window.KB_REKLAM_ONIZLEME, L, kod = tz((tr.querySelector('.rcp-by') || {}).textContent).split(' · ')[0], k = kucuk(ad);
    if (tur === 'veren') L = V.kreatifler.filter(function(x){ var m = markaBul(x[2]); return kucuk(x[2]) === k || (m && kucuk(m.veren) === k); });
    else { var c = d && (d.kampanyalar.filter(function(x){ return kod && x.kod === kod; })[0] || d.kampanyalar.filter(function(x){ return kucuk(x.ad) === k; })[0]); L = (c ? c.kreatif : []).map(function(x){ return V.kreatifler.filter(function(y){ return y[0] === x.id; })[0] || [x.id, x.ad, c.firma]; }); }
    var O = L.filter(function(x){ return x.length > 4; }), g = O.reduce(function(a, x){ return a + x[3]; }, 0), t = O.reduce(function(a, x){ return a + x[4]; }, 0), say = function(n){ return n.toLocaleString('tr-TR'); };
    var I = tur === 'kampanya' ? [] : [['Kreatif', L.length ? L.length + ' kreatif' : 'Yok']]; if (L.length && I.length) { I.push(['Gösterim', O.length ? say(g) : 'Ölçüm yok']); if (O.length) I.push(['Tıklama', say(t)]); if (g) I.push(['Tıklama oranı', '%' + (t / g * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })]); }
    rkmEk.n = L.length; var KL = L.map(function(x){ return [x, kreatifKaydi(x[0]).k]; }).sort(function(a, b){ return (b[1].gorsel || b[1].baslik ? 1 : 0) - (a[1].gorsel || a[1].baslik ? 1 : 0); }).slice(0, 3);
    return (I.length ? '<h3 class="rkm-alt-bas">İstatistik</h3><dl class="kb-ozet-dl">' + I.map(function(s){ return '<dt>' + s[0] + '</dt><dd>' + s[1] + '</dd>'; }).join('') + '</dl>' : '') + (L.length ? '<h3 class="rkm-alt-bas">Önizleme</h3><div class="rkm-kartlar">' + KL.map(function(x){ return '<div><p class="fhint">' + esc(x[0][1]) + '</p>' + kreatifKart(x[1], x[0][2]) + '</div>'; }).join('') + '</div>' + (L.length > 3 ? '<p class="fhint">ve ' + (L.length - 3) + ' kreatif daha</p>' : '') : '');
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('#rkVerenler .row-acts button, #rkKampListe .row-acts button, #rkSektorler .row-acts button'); if (!b || !b.querySelector('.fa-eye')) return; var tr = b.closest('tr[data-satir]'), tur = b.closest('#rkVerenler') ? 'veren' : b.closest('#rkSektorler') ? 'sektor' : 'kampanya', n = 0;
    (function ekle(){ var P = $$('.kb-pencere').filter(function(x){ return x.getClientRects().length; })[0], d = P && P.querySelector('.kb-ozet-dl, dl'); if (!d) { if (n++ < 20) setTimeout(ekle, 30); return; } if (P.querySelector('.rkm-ek')) return;
      if (tur === 'sektor') { /* kısa sektör penceresi (Fit): markaların adı ve üst sektör eklenir */
        var Q = window.KB_SEKTOR, sn = Q && Q.sektorler.filter(function(x){ return kucuk(x.ad) === kucuk((tr.querySelector('.rcp-name') || {}).textContent); })[0], dm = $$('dt', d).filter(function(x){ return tz(x.textContent) === 'Marka'; })[0]; if (!sn || !dm || d.hasAttribute('data-rkm')) return; d.setAttribute('data-rkm', '');
        var us = Q.sektorler.filter(function(x){ return x.id === sn.ust; })[0], mr = Q.verenler.filter(function(x){ return x.sektor === sn.id; }).map(function(x){ return x.ad; });
        dm.insertAdjacentHTML('beforebegin', '<dt>Üst sektör</dt><dd>' + (us ? esc(us.ad) : '—') + '</dd>'); if (mr.length) dm.nextElementSibling.insertAdjacentHTML('beforeend', '<div class="fhint">' + esc(ve(mr)) + '</div>'); return;
      }
      var y = document.createElement('div'); y.className = 'rkm-ek'; y.innerHTML = rkmEk(tr, tur); y.setAttribute('data-n', rkmEk.n); var alt = d.parentNode.querySelector(':scope > .kb-kap-alt-cubuk'); if (tur === 'kampanya') { var kn = y.getAttribute('data-n'), dk = $$('dt', d).filter(function(x){ return tz(x.textContent) === 'Kreatif'; })[0]; if (dk && +kn && /yok/i.test(dk.nextElementSibling.textContent)) dk.nextElementSibling.textContent = kn + ' kreatif'; else if (!dk && +kn) d.insertAdjacentHTML('beforeend', '<dt>Kreatif</dt><dd>' + kn + ' kreatif</dd>'); } d.parentNode.insertBefore(y, alt); })();
  }, true);
  /* Kreatifler listesi ([data-rk-kreatifler]): dört markada aynı pencere · özet, gösterim, önizleme · veri: veri/reklam-onizleme.js ve satırın kendi kaydı */
  function kreatifKaydi(id){ var d = window.KB_REKLAM_ONIZLEME, r = null; if (d) d.kampanyalar.forEach(function(c){ c.kreatif.forEach(function(k){ if (k.id === id) r = { k: k, c: c }; }); }); return r || { k: {}, c: {} }; }
  function kreatifKart(k, marka){
    var m = markaBul(marka) || {}, r = /^#[0-9a-f]{6}$/i.test(k.renk || m.renk || '') ? k.renk || m.renk : '';
    if (!k.gorsel && !k.baslik && !k.metin) return '<p class="fhint">Bu kreatifte görsel ve metin girilmemiş.</p>';
    return '<div class="rkm-kart"' + (k.gorsel || !r ? '' : ' style="background:' + r + ';color:' + (acik(r) ? '#16181B' : '#FFFFFF') + '"') + '>' + (k.gorsel ? '<img src="' + esc(k.gorsel) + '" alt="" loading="lazy" onerror="this.hidden=true">' : '')
      + '<div class="rkm-kart-ic">' + (k.baslik ? '<b>' + esc(k.baslik) + '</b>' : '') + (k.metin ? '<span>' + esc(k.metin) + '</span>' : '') + (k.dugme ? '<i>' + esc(k.dugme) + '</i>' : '') + '</div><em>Sponsorlu</em></div>';
  }
  /* Filtreler penceresinde her reklam türünün altında tek cümlelik açıklama */
  function turAciklama(){
    $$('[data-rk-kreatifler]').forEach(function(L){ var S = L.querySelector('.kb-secim[data-suz="tur"]'), G = L.querySelector('fieldset[data-suz="tur"]') || document.querySelector('fieldset.kb-arac-grup[data-suz="tur"]'); if (!S || !G || G.classList.contains('rkm-turler')) return;
      G.classList.add('rkm-turler'); $$('label', G).forEach(function(l){ var o = S.querySelector('[data-deger="' + l.querySelector('input').value + '"] .ks-alt'); if (o) l.insertAdjacentHTML('beforeend', '<small>' + esc(tz(o.textContent)) + '</small>'); }); });
  }
  if (document.querySelector('[data-rk-kreatifler]')) { setTimeout(turAciklama, 0); setTimeout(turAciklama, 300); }
  function kreatifOnizle(tr, b){
    var id = (/[?&]id=([^&]+)/.exec(tr.getAttribute('data-href') || '') || [])[1] || '', x = kreatifKaydi(decodeURIComponent(id)), k = x.k, L = [], on = '', ad = tz((tr.querySelector('.rcp-name') || {}).textContent), by = tz((tr.querySelector('.rcp-by') || {}).textContent), marka = by.split(' · ')[0];
    function koy(a, h){ var v = L.filter(function(s){ return s[0] === a; })[0]; if (v) v[1] = h; else L.push([a, h]); }
    function kucukYaz(t){ return t ? '<div class="fhint">' + esc(t) + '</div>' : ''; }
    var o = (window.kbRkOnizle || {})[b.getAttribute('data-rk-onz')], t = document.getElementById(b.getAttribute('data-pencere') || ''), bas = tr.closest('table').tHead.rows[0].cells;
    if (o) o.s.forEach(function(s){ L.push([s[0], (s[2] ? '<span class="pstat ' + s[2] + '">' + esc(s[1]) + '</span>' : esc(s[1])) + (s[3] || []).map(kucukYaz).join('')]); });
    else if (t) { $$('dl > dt', t.content).forEach(function(d){ L.push([tz(d.textContent), d.nextElementSibling.innerHTML]); }); var f = t.content.querySelector('[data-rk-alan-onizleme]'); on = f ? f.outerHTML : ''; }
    else {
      koy('Kampanya', x.c.ad ? esc(x.c.ad) + kucukYaz(x.c.kod) : ''); koy('Alan', ''); koy('Durum', ''); koy('Yayın tarihi', esc(k.tarih || tr.getAttribute('data-yayin-tarihi') || ''));
      koy('Metin', k.baslik || k.metin ? esc(k.baslik || '') + kucukYaz(k.metin) + kucukYaz(k.dugme ? 'Düğme: ' + k.dugme : '') : ''); koy('Hedef adres', esc(k.hedef || '')); koy('Gösterim', '');
    }
    /* listedeki değer esastır: alan, durum ve gösterim satırla aynı */
    Array.prototype.forEach.call(tr.cells, function(c, i){ var et = bas[i] && tz(bas[i].textContent), h = /^(Reklam alanı|Durum|Gösterim)$/.test(et) ? hucre(c).html : ''; if (et === 'Reklam alanı') koy('Alan', h); else if (et === 'Durum') koy('Durum', h); else if (et === 'Gösterim') koy('Gösterim', h || 'Ölçüm yok'); });
    var tur = document.querySelector('[data-rk-kreatifler] [data-deger="' + tr.getAttribute('data-tur') + '"]'); L = L.filter(function(s){ return s[0] !== 'Biçim'; });
    if (tur) { var n = L.map(function(s){ return s[0]; }).indexOf('Alan'); L.splice(n + 1, 0, ['Reklam türü', esc(tur.getAttribute('data-ad')) + kucukYaz(tz((tur.querySelector('.ks-alt') || {}).textContent))]); }
    var kal = tr.querySelector('.row-acts a .fa-pen').closest('a').getAttribute('href'), pe = tr.querySelector('.row-acts a .fa-chart-line'), site = document.querySelector('[data-rk-kreatifler][data-site-notu]');
    var S = document.getElementById('rkOnizleme') || document.body.appendChild(Object.assign(document.createElement('template'), { id: 'rkOnizleme' }));
    S.setAttribute('data-baslik', ad); S.setAttribute('data-alt', by); S.setAttribute('data-pencere-ikon', 'fa-solid fa-image');
    S.innerHTML = '<dl class="kb-ozet-dl">' + L.map(function(s){ return '<dt>' + esc(s[0]) + '</dt><dd>' + (s[1] || '—') + '</dd>'; }).join('') + '</dl><h3 class="rkm-alt-bas">Önizleme</h3>' + (on || kreatifKart(k, marka))
      + '<div class="kb-kap-alt-cubuk">' + (site ? '<button type="button" class="btn btn-ghost btn-sm" data-bildir="' + esc(site.getAttribute('data-site-notu')) + '">' + ik('fa-arrow-up-right-from-square') + 'Sitede Önizle</button>' : '') + (pe ? '<a class="btn btn-ghost btn-sm" href="' + esc(pe.closest('a').getAttribute('href')) + '">' + ik('fa-chart-line') + 'Performans</a>' : '') + '<a class="btn btn-acc btn-sm" href="' + esc(kal) + '">' + ik('fa-pen') + 'Düzenle</a></div>';
    window.kbAc('rkOnizleme', 'pencere');
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-rk-kreatifler] .row-acts button'); if (!b || !b.querySelector('.fa-eye') || !window.kbAc) return;
    e.preventDefault(); e.stopImmediatePropagation(); kreatifOnizle(b.closest('tr[data-satir]'), b);
  }, true);
  document.addEventListener('click', function(e){
    if (!e.target.closest || e.metaKey || e.ctrlKey) return; var b = e.target.closest('.pnl-main .row-acts [data-satir-detay], .pnl-main [data-liste] .row-acts a.ia-btn:not([data-site-onizle])'); if (!b || (b.tagName === 'A' && !b.querySelector('.fa-eye')) || b.hasAttribute('data-pencere')) return;
    var tr = b.closest('tr[data-satir]'); if (!tr || !window.kbAc) return; e.preventDefault(); e.stopPropagation(); onizle(tr);
  }, true);

  /* ---------- 5) kreatif formu ---------- */
  /* kayıtlı kreatif (?id=): reklam alanı listedeki satırın koduyla ("TD-PHOTO · 600×400"), tür ve kalıp kartı o alanla seçili gelir.
     Olay göndermeden yazılır: form "kaydedilmedi" olmaz. Alanın kalıbına uyan kart yoksa (ör. market panosu) "Alana göre" seçili kalır. */
  kur('[data-rk-kreatif]', function(F){
    var D = window.KB_KAYITLAR, R = D && KID && D.r && Object.prototype.hasOwnProperty.call(D.r, KID) ? D.r[KID] : null, A = ayar(F, ['alan']), B = ayar(F, ['bicim']), G = ayar(F, ['grup']);
    if (!R || !A || !B || !B.kbYaz || !F.kbReklam || !A.querySelector('[data-bicim]')) return;
    var L = $$('.kb-secim-liste button[data-deger]', A), o = L.filter(function(b){ var v = b.getAttribute('data-deger'); return v && (R.t || []).some(function(x){ return tz(String(x).split(' · ')[0]) === v; }); })[0];
    if (o) {
      L.forEach(function(x){ x.classList.toggle('is-sec', x === o); x.setAttribute('aria-selected', x === o ? 'true' : 'false'); });
      A.setAttribute('data-deger', o.getAttribute('data-deger')); A.classList.add('is-dolu'); var d = A.querySelector('.ks-deger'); if (d) d.textContent = o.getAttribute('data-ad') || tz(o.textContent);
    } else o = L.filter(function(b){ return b.getAttribute('data-deger') && b.getAttribute('data-deger') === A.getAttribute('data-deger'); })[0];
    if (!o) return;
    var ab = o.getAttribute('data-bicim') || '', og = (o.getAttribute('data-grup') || '').split(' ')[0], v = B.getAttribute('data-deger') || '';
    var U = $$('button[data-deger]', B).filter(function(b){ return b.getAttribute('data-deger') && (b.getAttribute('data-deger') === ab || b.getAttribute('data-alan-bicim') === ab); }), k = U.filter(function(b){ return b.getAttribute('data-deger') === v; })[0] || U[0];
    var kg = k ? (k.getAttribute('data-grup') || '').split(' ') : [], g = k && kg.indexOf(og) < 0 ? kg[0] : og;
    if (G && G.kbYaz && g) G.kbYaz(g, true); B.setAttribute('data-deger', k ? k.getAttribute('data-deger') : ''); if (B.kbSuz) B.kbSuz(); else B.kbYaz(B.getAttribute('data-deger'), true);
    var kirli = F.hasAttribute('data-kirli'); F.kbReklam.hesapla(null); if (!kirli) F.removeAttribute('data-kirli');
  });
  /* tür kartları tek satırda kayar: ok düğmeleri, dokunmatik kaydırma; seçili kart görünür alana gelir */
  kur('.rk-kalip[data-rk-kalip]', function(R){
    var K = R.querySelector('.rk-kaliplar'), E = R.querySelector('.flabel'); if (!K || !E) return;
    R.classList.add('rkm-serit'); var U = document.createElement('div'); U.className = 'rkm-serit-ust'; R.insertBefore(U, E); U.appendChild(E);
    U.insertAdjacentHTML('beforeend', '<span class="rkm-oklar"><button type="button" data-yon="-1" aria-label="Önceki kartlar">' + ik('fa-chevron-left') + '</button><button type="button" data-yon="1" aria-label="Sonraki kartlar">' + ik('fa-chevron-right') + '</button></span>');
    var O = U.querySelector('.rkm-oklar'), B = $$('button', O), son = null;
    function ucYaz(){ var f = K.scrollWidth - K.clientWidth; O.hidden = f < 2; B[0].disabled = K.scrollLeft < 2; B[1].disabled = K.scrollLeft > f - 2; }
    function goster(yumusak){
      var s = K.querySelector('button.is-on:not([hidden])'); if (!s || !K.clientWidth) return ucYaz(); var r = s.getBoundingClientRect(), k = K.getBoundingClientRect();
      if (r.left < k.left + 4 || r.right > k.right - 4) K.scrollTo({ left: K.scrollLeft + r.left - k.left - (k.width - r.width) / 2, behavior: yumusak ? 'smooth' : 'auto' }); ucYaz();
    }
    O.addEventListener('click', function(e){ var b = e.target.closest('[data-yon]'); if (b) K.scrollBy({ left: +b.getAttribute('data-yon') * Math.max(160, K.clientWidth * .8), behavior: 'smooth' }); });
    K.addEventListener('scroll', ucYaz, { passive: true });
    new MutationObserver(function(){ var v = K.getAttribute('data-deger') + '|' + $$('button:not([hidden])', K).length; if (v !== son) { son = v; goster(true); } }).observe(K, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-deger'] });
    if (window.ResizeObserver) new ResizeObserver(function(){ goster(false); }).observe(K); setTimeout(goster, 120);
  });
  /* tür değişince uymayan alan boşalır, tek satır açıklama çıkar; "Alanı aç" seçili alanı izler */
  kur('[data-rk-kreatif]', function(F){
    var A = ayar(F, ['alan']), N = F.querySelector('[data-rkm-alan-not]'), L = F.querySelector('[data-rkm-alan-ac]'), once = null, bekle = 0; if (!A || !N) return;
    function ad(v){ var b = v && $$('.kb-secim-liste button[data-deger]', A).filter(function(x){ return x.getAttribute('data-deger') === v; })[0]; return b ? tz(b.getAttribute('data-ad') || b.textContent) : ''; }
    function not(t){ N.textContent = t; N.hidden = !t; }
    function baglanti(){ if (!L) return; var v = A.getAttribute('data-deger') || ''; L.hidden = !v; if (v) L.setAttribute('href', L.getAttribute('data-rkm-alan-ac') + '?id=' + encodeURIComponent(L.hasAttribute('data-kucuk') ? v.toLowerCase() : v)); }
    function denetle(){
      var v = A.getAttribute('data-deger') || '';
      if (A._rkUymaz) {
        var r = A.closest('.frow'), h = r && (r.querySelector('.ferr span') || r.querySelector('.ferr')); not('“' + ad(v) + '” bu türe uymuyor, seçim kaldırıldı. Bu türe uyan bir alan seçin.');
        A.setAttribute('data-deger', ''); A.classList.remove('is-dolu'); $$('.is-sec', A).forEach(function(b){ b.classList.remove('is-sec'); b.setAttribute('aria-selected', 'false'); }); A.querySelector('.ks-deger').textContent = A.getAttribute('data-bos') || 'Seçin'; A._rkUymaz = '';
        if (r) r.classList.remove('has-error'); if (h) h.textContent = 'Reklam alanı zorunlu.';
        if (F.kbReklam) F.kbReklam.hesapla(null); if (window.kbPasifGuncelle) window.kbPasifGuncelle();
      } else if (v && once && v !== once) not('Alan bu türe göre değişti: ' + ad(v) + '.');
      once = null; baglanti();
    }
    function denetleSonra(){ clearTimeout(bekle); bekle = setTimeout(function(){ bekle = 0; denetle(); }, 0); }
    F.addEventListener('kb-secim', function(e){
      var a = e.target.getAttribute && e.target.getAttribute('data-alan-id');
      if (a === 'grup' || a === 'bicim') { if (!bekle) not(''); denetleSonra(); }
      else if (e.target === A && !bekle) { if (A.getAttribute('data-deger')) not(''); baglanti(); }
    });
    /* tür tıklanmadan önceki alan: reklam.js aynı anda başka alan seçebilir */
    function hatirla(e){ if (e.target.closest && e.target.closest('.rk-turler, .rk-kaliplar')) once = A.getAttribute('data-deger') || null; }
    F.addEventListener('click', hatirla, true); F.addEventListener('keydown', hatirla, true);
    new MutationObserver(baglanti).observe(A, { attributes: true, attributeFilter: ['data-deger'] }); baglanti(); setTimeout(denetle, 60);
  });
  /* noktalar kendi sayfasında düzenlenir (Fit nokta.html, Gourmet kreatif-nokta.html); önizleme aynı kayıttan okur. [data-rkm-nokta-ozet] özetini burası çizer */
  kur('[data-rk-noktalar]', function(S){
    var K = S.querySelector('[data-nokta-ozet], [data-rkm-nokta-ozet]'), t = ayar(S, ['toplam-satiri']), V2 = window.KB_NOKTALAR || {}; if (!K) return;
    var oz = K.getAttribute('data-rkm-nokta-ozet'), kid = V2[KID] ? KID : YENI || KID ? '' : K.getAttribute('data-nokta-ozet') || oz, k = V2[kid];
    if (oz) K.innerHTML = k ? '<div class="nko"><span class="nko-sahne">' + (k.gorsel ? '<img src="' + esc(k.gorsel) + '" alt="' + esc(k.ad) + '" loading="lazy">' : '<span class="nko-bos">' + ik('fa-image') + 'Görsel yok</span>') + k.n.map(function(n, i){ return '<span class="nko-nokta" style="left:' + n.x / 10 + '%;top:' + n.y / 10 + '%" aria-hidden="true">' + (i + 1) + '</span>'; }).join('') + '</span><div class="nko-yan"><b class="nko-ad">' + k.n.length + ' nokta</b><ol class="nko-liste">' + k.n.map(function(n){ return '<li>' + esc(n.e) + '<span>' + esc(n.dugme || '') + '</span></li>'; }).join('') + '</ol><a class="btn btn-ghost btn-sm" href="' + esc(K.getAttribute('data-duzenle')) + '?id=' + encodeURIComponent(kid) + '">' + ik('fa-location-dot') + 'Noktaları Düzenle</a></div></div>'
      : YENI || !KID ? '<p class="fhint">Noktalar kreatif kaydedildikten sonra eklenir.</p>' : '<p class="fhint">Bu kreatifte nokta yok.</p><a class="btn btn-ghost btn-sm" href="' + esc(K.getAttribute('data-duzenle')) + '?id=' + encodeURIComponent(KID) + '">' + ik('fa-location-dot') + 'Nokta Ekle</a>';
    if (!k) return;
    S.insertAdjacentHTML('beforeend', '<table hidden data-rkm-nokta><tbody>' + k.n.map(function(n){ return '<tr data-satir="' + esc(n.e) + '" data-deger-x="' + n.x + '" data-deger-y="' + n.y + '" data-deger-mx="' + n.mx + '" data-deger-my="' + n.my + '" data-deger-baslik="' + esc(n.e) + '" data-deger-metin="' + esc(n.marka) + '"></tr>'; }).join('') + '</tbody></table>');
    function toplam(){ var b = K.querySelector('.nko-toplam b'); if (t) t.value = b && /\d/.test(b.textContent) ? 'Toplam ' + tz(b.textContent) : ''; }
    toplam(); setTimeout(toplam, 0);
  });

  /* ---------- 4) sayfadaki alanlar listesi ----------
     satir = { no, ad, kod, tur, durum: ['ok', 'Dolu'], marka, onizle: 'data-rk-alan-ac="94"', duzenle: 'adres' } */
  window.rkSayfaAlanlari = function(K, L){
    if (!K.querySelector('table')) K.innerHTML = '<section class="pnl-card rkm-alanlar" data-v3-liste="sade"><div class="pc-head"><h2 class="pc-title">' + ik('fa-rectangle-ad') + '<span>Bu Sayfadaki Alanlar</span></h2><span class="fhint" data-rkm-say></span></div><div class="ptable-wrap"><table class="ptable"><thead><tr><th class="kb-ana">Alan</th><th>Satış türü</th><th>Marka</th><th>Durum</th><th><span class="sr-only">İşlemler</span></th></tr></thead><tbody></tbody></table></div></section>';
    K.querySelector('[data-rkm-say]').textContent = L.length + ' alan';
    K.querySelector('tbody').innerHTML = L.length ? L.map(function(a){ return '<tr data-satir="' + esc(a.kod) + '" data-baslik="' + esc(a.ad) + '"><td class="kb-ana"><div class="rcp-cell"><div class="rcp-id"><div class="rcp-name">' + (a.no ? a.no + ' · ' : '') + esc(a.ad) + '</div><div class="rcp-by">' + esc(a.kod) + '</div></div></div></td><td class="m-alt"><span class="kb-kisa">' + esc(a.tur || '—') + '</span></td><td class="' + (a.marka ? 'm-alt' : 'm-yok') + '"><span class="kb-kisa">' + esc(a.marka || '—') + '</span></td><td class="m-durum"><span class="pstat ' + a.durum[0] + '">' + esc(a.durum[1]) + '</span></td><td class="m-eylem"><div class="row-acts"><button type="button" class="ia-btn" ' + a.onizle + ' aria-haspopup="dialog" aria-label="Önizle" title="Önizle">' + ik('fa-eye') + '</button><a class="ia-btn" href="' + esc(a.duzenle) + '" aria-label="Düzenle" title="Düzenle">' + ik('fa-pen') + '</a></div></td></tr>'; }).join('')
      : '<tr><td colspan="5"><div class="pnl-empty"><div class="pe-ico">' + ik('fa-rectangle-ad') + '</div><h2>Bu görünümde alan yok</h2><p>Başka bir sayfa ya da cihaz seçin.</p></div></td></tr>';
  };
})();
