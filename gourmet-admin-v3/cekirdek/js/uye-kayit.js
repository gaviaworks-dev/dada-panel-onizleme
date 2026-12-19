/* Üye kartı ve üye düzenleme: ?id= ile açılan sayfa o üyenin bilgisini gösterir (kayit-doldur.js'den sonra çalışır).
   Sayfa: <main data-ornek-uye="sayfada yazılı örnek üyenin kimliği">. Veri listeden gelir; listede olmayan bilgi boş (—) kalır, örnek üyenin değeri görünmez.
   Listeden doğrudan açılmayan düzenleme sayfası veriyi karttan alır: <script src="…/uye-kayit.js" data-veri="uye-uye-detay">.
   Panel kullanıcısı (cekirdek/kullanicilar/uye.html): <main data-ornek-uye data-panel-kullanici>; rol listedeki satırdan gelir, onay penceresi doğru eski rolü yazar.
   Tablolar, geçmiş listeleri ve seçili kayıtlar örnek kişinindir; başka kişide "kayıt yok" yazar, sütunlar yerinde kalır. Listedeki durum ya da rol seçeneklerde yoksa kutuda listedeki adı yazar. */
(function(){
  'use strict';
  var M = document.querySelector('main[data-ornek-uye]'), id = new URLSearchParams(location.search).get('id'), bu = document.currentScript; if (!M || !id) return;
  function $$(s, k){ return Array.prototype.slice.call((k || M).querySelectorAll(s)); }
  function tz(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function kc(x){ return tz(x).toLocaleLowerCase('tr').replace(/\s*\*$/, ''); }
  function kilitle(b){ if (window.kbKilitle) window.kbKilitle(b); else window.kbDolduruluyor = b; }
  function yaz(el, v){ if (el.value === v) return; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
  function sec(sc, v, yoksa){ /* seçim kutusu: adı v olan seçenek; yoksa boş ya da (yoksa) listedeki ad */
    var b = v && $$('.kb-secim-liste [data-deger]', sc).filter(function(x){ return kc(x.getAttribute('data-ad') || x.textContent).indexOf(kc(v)) === 0; })[0], l = sc.querySelector('.ks-deger');
    sc.setAttribute('data-deger', b ? b.getAttribute('data-deger') : ''); sc.classList.toggle('is-dolu', !!b); $$('.kb-secim-liste .is-sec', sc).forEach(function(x){ x.classList.remove('is-sec'); }); if (b) b.classList.add('is-sec');
    if (l) l.textContent = b ? b.getAttribute('data-ad') || tz(b.textContent) : yoksa || sc.getAttribute('data-bos') || 'Seçin'; if (!b && yoksa) { sc.setAttribute('data-uye-bos', yoksa); sc.removeAttribute('data-zorunlu'); }
    sc.dispatchEvent(new CustomEvent('kb-secim', { bubbles: true, detail: { deger: sc.getAttribute('data-deger') } })); }
  /* örnek kişinin kayıtları: tablo, geçmiş listesi, seçili kayıt (çip) → boş durum */
  function bosalt(K){
    var yok = M.hasAttribute('data-panel-kullanici') ? 'Bu kişi için kayıt yok' : 'Bu üye için kayıt yok', ipucu = '<p class="fhint">' + yok + '</p>';
    $$('table').forEach(function(t){
      var n = t.querySelectorAll('thead th').length, g = t.querySelector('tbody[data-satirlar]'), b = t.querySelector('.kb-bos-satir'), L = t.closest('[data-liste]');
      if (!g || !b || !L) { $$('tbody', t).forEach(function(x){ x.innerHTML = '<tr><td colspan="' + n + '" class="kb-ana" style="text-align:left">' + yok + '</td></tr>'; }); return; }
      $$('tbody[data-satirlar] > tr', t).forEach(function(r){ r.remove(); });
      b.innerHTML = '<td colspan="' + n + '"><div class="pnl-empty"><div class="pe-ico"><i class="fa-solid fa-inbox" aria-hidden="true"></i></div><h2>' + yok + '</h2></div></td>'; b.hidden = false; $$('tbody[data-durum-goster="bos"] > tr', t).forEach(function(r){ r.innerHTML = b.innerHTML; });
      L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
    });
    $$('.act-list, ol.kb-gecmis').forEach(function(L){ L.innerHTML = L.matches('ol') ? '<li><b>' + yok + '</b></li>' : ipucu; });
    $$('[data-bagla]').forEach(function(x){ /* yeniden kurulur; kayıt eklenince yazı kalkar */
      var v = x.getAttribute('data-uye-alan') === 'Kapsam' ? K.Kapsam || '' : '', y = x.cloneNode(false); y.setAttribute('data-deger', v); x.parentNode.replaceChild(y, x); if (window.kbKur) window.kbKur(y);
      if (v) return; var p = document.createElement('span'); p.className = 'fhint'; p.setAttribute('data-uye-yok', ''); p.textContent = yok; y.parentNode.insertBefore(p, y.nextSibling); y.addEventListener('kb-degisti', function(){ p.hidden = !!(y.kbDeger && y.kbDeger().length); }); });
    $$('.kb-secim').forEach(function(s){ var d = s.querySelector('.kb-secim-btn'), l = s.querySelector('.kb-secim-liste'); if (d && l && /geri alınacak rozet/.test(kc(d.getAttribute('aria-label')))) l.innerHTML = ipucu; }); /* yalnız üyenin kazandığı rozetler geri alınır */
  }
  /* panel kullanıcısı sayfasındaki öteki bilgiler: kapsam, doğrulama, oturumlar, son işlemler, iç not, onay metinleri */
  function kullanici(K, ad, mail){
    var a = M.querySelector('[data-kayit-adi]'), m = M.querySelector('input[type="email"]'), ea = a && a.defaultValue, em = m && m.defaultValue;
    $$('[data-onay-metin]').forEach(function(b){ var t = b.getAttribute('data-onay-metin'), y = t; if (ea) y = y.split(ea).join(ad); if (em) y = y.split(em).join(mail || 'Kayıtlı e-posta'); if (y !== t) b.setAttribute('data-onay-metin', y); });
    $$('.kb-secim[data-alan-id^="proje-"]').forEach(function(s){ sec(s, ''); });
    $$('[aria-label="İçerik dilleri"] input[type="checkbox"]').forEach(function(x){ x.checked = false; });
    $$('.kb-ozk-satir').forEach(function(r){ var b = r.querySelector('.kb-ozk-yazi b'), s = r.querySelector('.kb-ozk-yazi span'), p = r.querySelector('.pstat'), k = r.querySelector('.kb-ozk-kapsam span'), iki = b && /^(2FA|İki adımlı)/.test(tz(b.textContent)); if (s) s.textContent = '—'; if (p) { b.textContent = K['Doğrulama'] || '—'; p.textContent = K['Doğrulama'] || '—'; p.className = 'pstat' + (K['Doğrulama'] === 'Onaylandı' ? ' ok' : ' off'); } if (iki && k) k.textContent = K['2FA'] || K['İki adımlı doğrulama'] || '—'; });
    $$('.sa-durum b').forEach(function(b){ b.textContent = '—'; });
    $$('a[href*="kimlik-yetki/rol.html"]').forEach(function(x){ x.textContent = (K.Rol || 'Kişinin') + ' rolünü aç'; });
    $$('.ke-alan').forEach(function(x){ if (window.kbEditorYaz) window.kbEditorYaz(x, '<p></p>'); else x.innerHTML = '<p></p>'; });
  }
  function doldur(){
    var D = window.KB_KAYITLAR, R = D && D.r && D.r[id]; if (!R) return;
    var mail = (tz(R.b + ' ' + R.a).match(/[^\s@]+@[^\s@]+/) || [''])[0], ad = tz(tz(R.a).replace(/\S+@\S+/g, '')), adsiz = !ad || /^adsız/i.test(ad), K = R.k || {}, p = adsiz ? [] : ad.split(' '), soyad = p.length > 1 ? p.pop() : '';
    /* bağlantılar */
    $$('a[href*="uye.html?id="], a[href*="uye-detay.html?id="]').forEach(function(a){ a.setAttribute('href', a.getAttribute('href').replace(/([?&]id=)[^&#]*/, '$1' + encodeURIComponent(id))); });
    $$('.ph-actions a[href^="mailto:"]').forEach(function(a){ if (mail && mail.indexOf('*') < 0) a.setAttribute('href', 'mailto:' + mail); else a.hidden = true; /* gizlenmiş adrese (o***@) yazılamaz */ });
    if (id === M.getAttribute('data-ornek-uye')) return;
    kilitle(true);
    if (bu && bu.hasAttribute('data-veri')) { var alt = M.querySelector('.ph-sub'); if (alt) alt.textContent = [ad, mail].filter(Boolean).join(' · '); }
    if (M.hasAttribute('data-panel-kullanici')) { K = {}; Object.keys(R.k || {}).forEach(function(x){ K[x] = R.k[x]; }); if (!K.Rol) K.Rol = tz(R.b).split(' · ').filter(function(x){ return x.indexOf('@') < 0; })[0] || ''; var rk = tz(K.Rol).split(' › '); K.Rol = rk[0]; K.Kapsam = rk[1] || ''; var rs = M.querySelector('.kb-secim[data-alan-id="rol"]'); if (rs) sec(rs, K.Rol, K.Rol || '—'); kullanici(K, ad, mail); }
    /* künye ve özet */
    var BIL = { 'üye no': /^\d+$/.test(id) ? 'u-' + id : '', 'ad soyad': ad, 'e-posta': mail, 'rol': K.Rol, 'hesap durumu': K.Durum, 'dil': K.Dil, 'son giriş': K['Son giriş'], 'toplam puan': K.Puan, 'kademe': K.Kademe }; if (M.hasAttribute('data-panel-kullanici')) { BIL['e-posta'] = BIL['doğrulama'] = K['Doğrulama']; BIL.kapsam = K.Kapsam; BIL['2fa'] = BIL['iki adımlı doğrulama'] = K['2FA'] || K['İki adımlı doğrulama']; }
    $$('dl > div').forEach(function(d){ var t = d.querySelector('dt'), v = d.querySelector('dd'); if (!t || !v || v.querySelector('button, input, select, textarea, .kb-secim')) return; v.textContent = BIL[kc(t.textContent)] || '—'; });
    $$('.kk-durum span').forEach(function(x){ x.textContent = x.textContent.split(' · ')[0]; }); /* örnek kişinin son kayıt saati */
    /* form */
    $$('.frow').forEach(function(r){
      if (r.closest('template, .kb-kap, .sa-modal-ov')) return; var l = r.querySelector('label:not(.toggle):not(.kb-secenek), .flabel'), e = l ? kc(l.textContent) : '', i = r.querySelector('input.finput'), s = r.querySelector('.kb-secim');
      if (i && (i.type === 'tel' || i.getAttribute('inputmode') === 'tel')) { yaz(i, ''); return; }
      if (i) {
        if (adsiz && /^ad( soyad)?$/.test(e)) { i.removeAttribute('data-zorunlu'); var yl = l.querySelector('.zorunlu'); if (yl) yl.remove(); } /* adsız üye adsız kalabilir; rol ve durum yine kaydedilir */
        if (e === 'ad soyad') yaz(i, adsiz ? '' : ad); else if (e === 'ad') yaz(i, p.join(' ')); else if (e === 'soyad') yaz(i, soyad); else if (e === 'unvan') yaz(i, ''); else if (/^e-posta( adresi)?$/.test(e)) yaz(i, mail);
        else if (e === 'kullanıcı adı') { var h = r.querySelector('.fhint'), o = i.defaultValue; if (h && o) h.textContent = h.textContent.replace(o, '…'); yaz(i, ''); }
      } else if (s && /^(cinsiyet|kayıt kaynağı|dil)$/.test(e)) sec(s, e === 'dil' ? K.Dil : '');
    });
    $$('[role="radiogroup"][aria-label="Hesap durumu"]').forEach(function(g){ var v = 0; $$('input[type="radio"]', g).forEach(function(x){ x.checked = kc(x.closest('label').textContent) === kc(K.Durum); if (x.checked) v = 1; }); if (!v) g.setAttribute('data-uye-bos', K.Durum || '—'); });
    $$('.kb-secim:not(.kb-tel *)').forEach(function(sc){ var d = sc.querySelector('.kb-secim-btn'), r = sc.closest('.frow, .sc-field'), fl = r && r.querySelector('.flabel'); if (d && /^(hesap durumu|durum)$/.test(kc((fl && fl.textContent) || d.getAttribute('aria-label')))) sec(sc, K.Durum, K.Durum || '—'); });
    bosalt(K);
    setTimeout(function(){ kilitle(false); document.documentElement.setAttribute('data-kayit-dolu', id); }, 60);
  }
  var ek = bu && bu.getAttribute('data-veri');
  if (ek && !window.KB_KAYITLAR && document.readyState === 'loading') { window.kbUyeKayit = doldur; document.write('<script src="' + bu.src.split('?')[0].replace(/cekirdek\/js\/uye-kayit\.js$/, '') + 'veri/kayitlar/' + ek + '.js?' + (bu.src.split('?')[1] || '') + '"><\/script><script>window.kbUyeKayit()<\/script>'); }
  else doldur();
})();
