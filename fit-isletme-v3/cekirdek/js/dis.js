/* DadaFit Antrenör ve İşletme panelleri: sohbet, müsaitlik ızgarası, çalışma saatleri, görsel ızgarası, talep kabul/ret.
   Sunucu yok: değişiklikler sayfada kalır; gerçek sistemde her eylemin karşılığı bir API çağrısıdır (BENIOKU.md → "Yazılıma bağlama"). */
/* ---- V3 ekleri (panele özgü) ----
   1) Bağlı havuz: [data-bagla][data-ana-kaynak="#ilSecimi"][data-alt-harita='{"İl":["İlçe",…]}'] → il değişince ilçe havuzu değişir, seçim boşalır.
   2) window.dpAlanYaz(alan, değer): şube seçicinin doldurduğu kb-secim ve data-bagla alanları. */
(function(){
  'use strict';
  function her(sec, fn, kok){ Array.prototype.forEach.call((kok || document).querySelectorAll(sec), fn); }
  function harita(K){ try { return JSON.parse(K.getAttribute('data-alt-harita') || '{}'); } catch (e) { return {}; } }
  function baglaYaz(K, deger, havuz){
    var y = document.createElement('div');
    Array.prototype.forEach.call(K.attributes, function(a){ if (a.name.indexOf('data-') === 0 && !/^data-(k\d|kur)/.test(a.name)) y.setAttribute(a.name, a.value); });
    if (havuz) y.setAttribute('data-havuz', JSON.stringify(havuz));
    y.setAttribute('data-deger', deger || '');
    if (K.id) y.id = K.id;
    K.replaceWith(y); if (window.kbKur) window.kbKur(y.parentNode);
    return y;
  }
  function secimYaz(S, deger){
    var o = null; her('.kb-secim-liste button[data-deger]', function(b){ var on = b.getAttribute('data-deger') === deger; if (on) o = b; b.classList.toggle('is-sec', on); }, S);
    S.setAttribute('data-deger', deger); S.classList.toggle('is-dolu', !!deger);
    var l = S.querySelector('.ks-deger'); if (l) l.textContent = o ? (o.getAttribute('data-ad') || o.textContent.trim()) : (S.getAttribute('data-bos') || 'Seçin');
  }
  window.dpAlanYaz = function(e, v){
    if (e.classList.contains('kb-secim')) { secimYaz(e, v); return; }
    if (e.hasAttribute('data-bagla')) { var a = e.getAttribute('data-ana-kaynak'), ana = a && document.querySelector(a); baglaYaz(e, v, ana ? harita(e)[ana.getAttribute('data-deger')] || [] : null); return; }
    if ('value' in e) e.value = v;
  };
  document.addEventListener('kb-secim', function(e){
    var S = e.target; if (!S || !S.id) return;
    her('[data-bagla][data-ana-kaynak="#' + S.id + '"]', function(K){ baglaYaz(K, '', harita(K)[S.getAttribute('data-deger')] || []); });
  });
  /* şube satırından ilgili ekrana: o şube seçili açılır */
  document.addEventListener('click', function(e){ var g = e.target.closest && e.target.closest('[data-dp-sube-git]'); if (!g) return;
    var r = g.closest('tr[data-satir]') || document.querySelector('tr.is-menu-acik[data-satir]') || SON; var kod = r ? r.getAttribute('data-sube-kod') || r.getAttribute('data-satir') : g.getAttribute('data-dp-sube-git') || (g.closest('[data-dp-sube-kod]') || { getAttribute: function(){ return ''; } }).getAttribute('data-dp-sube-kod'); if (kod) try { localStorage.setItem('dp_sube', kod); } catch (x) {} }, true);
  var SON = null; document.addEventListener('click', function(e){ var d = e.target.closest && e.target.closest('tr[data-satir] [data-diger]'); if (d) SON = d.closest('tr[data-satir]'); }, true);
  /* koşullu zorunlu alan: [data-zorunlu-eger="alan-id=değer|değer"]; etiketteki yıldız [data-yildiz] */
  function zorunluYaz(){ her('[data-zorunlu-eger]', function(x){ var p = x.getAttribute('data-zorunlu-eger').split('='), k = document.querySelector('[data-alan-id="' + p[0] + '"]'), z = !!k && p[1].split('|').indexOf(k.getAttribute('data-deger')) >= 0, r = x.closest('.frow'), y = r && r.querySelector('[data-yildiz]');
    if (z) x.setAttribute('data-zorunlu', ''); else { x.removeAttribute('data-zorunlu'); if (r) r.classList.remove('has-error'); } if (y) y.hidden = !z; }); }
  document.addEventListener('kb-secim', function(){ setTimeout(zorunluYaz, 0); }); zorunluYaz();
  /* deneme dersi talebi kararı (liste): Onayla · Reddet (başka saat + mesaj penceresi) · Katıldı · Gelmedi */
  var REZ = { onayla: ['onaylandi', 'ok', 'Onaylandı', ' için deneme dersi onaylandı; onay mesajı gönderildi'], reddet: ['kapandi', 'off', 'Kapandı · Reddedildi', ' için talep reddedildi; üyeye bildirildi'],
    katildi: ['takipte', 'info', 'Takipte · Katıldı', ' katıldı olarak işaretlendi'], gelmedi: ['kapandi', 'off', 'Kapandı · Gelmedi', ' gelmedi olarak işaretlendi'] }, RET = null;
  function rezYaz(r, d, sinif, yazi){
    var p = r.querySelector('.pstat'), L = r.closest('[data-liste]'), es = [r.getAttribute('data-durum'), p ? p.className : '', p ? p.textContent : '']; r.setAttribute('data-durum', d);
    if (p) { p.className = sinif; p.textContent = yazi; }
    L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
    her('[data-dp-bekleyen]', function(x){ x.textContent = L.querySelectorAll('tr[data-satir][data-durum="yeni"]').length; });
    return es;
  }
  function rezKarar(r, k){ var z = REZ[k], es = rezYaz(r, z[0], 'pstat ' + z[1], z[2]); if (window.kbBildir) window.kbBildir(r.getAttribute('data-baslik') + z[3], function(){ rezYaz(r, es[0], es[1], es[2]); }); }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-rez-karar]');
    if (b) { var r = b.closest('tr[data-satir]') || SON, k = b.getAttribute('data-rez-karar'); if (r && k !== 'reddet') rezKarar(r, k); return; }
    if (RET && e.target.closest && e.target.closest('[data-rez-ret]')) { if (window.kbKapat) window.kbKapat(true); rezKarar(RET, 'reddet'); }
  });
  document.addEventListener('kb-pencere-ac', function(e){ if (e.target.matches('[data-rez-karar="reddet"]')) RET = e.detail.satir; });
  /* ?id= ile açılan kaydın alan değerleri: [data-dp-kayit-degerleri='{"kayıt":{"alan-id":"değer"}}'] */
  her('[data-dp-kayit-degerleri]', function(F){ var D = {}, id = new URLSearchParams(location.search).get('id'); try { D = JSON.parse(F.getAttribute('data-dp-kayit-degerleri')); } catch (e) {} var v = D[id]; if (v) Object.keys(v).forEach(function(a){ var e = F.querySelector('[data-alan-id="' + a + '"]'); if (!e) return; window.dpAlanYaz(e, v[a]); var r = e.closest('.frow'), s = r && r.querySelector('.char-meter b'); if (s) s.textContent = s.textContent.replace(/^\d+/, v[a].length); }); });
  /* ---- ?id= ile açılan kayıt ---- <script type="application/json" data-dp-kayitlar>{"kayıt-id":{…}}</script>
     Sayfa varsayılan kayıtla basılır; burada öbür kayıtların yalnız farkları durur (gerçek sistemde sunucu basar). ?yeni=1'de çalışmaz.
     alt: üst satır · alan: {"alan-id" ya da "@Etiket": değer} (kutu true/false, çoklu "A|B", zengin metin html) · bilgi: {"Etiket": html; null satırı kaldırır, olmayan etiket eklenir}
     metin: {"seçici": "yazı"} · ikon: {"seçici": "sınıf"} · gizle / goster: "seçici" · yerine: ["seçici", "eski", "yeni"] */
  her('script[data-dp-kayitlar]', function(S){
    var q = new URLSearchParams(location.search), D = {}; if (q.get('yeni') === '1') return; try { D = JSON.parse(S.textContent); } catch (e) {} var k = D[q.get('id')], M = document.querySelector('main'); if (!k || !M) return;
    if (k.alt) her('.ph-sub', function(x){ x.textContent = k.alt; }, M);
    Object.keys(k.alan || {}).forEach(function(a){
      var e = a[0] === '@' ? Array.prototype.filter.call(M.querySelectorAll('.kb-secim'), function(x){ var b = x.querySelector('.kb-secim-btn'); return b && b.getAttribute('aria-label') === a.slice(1); })[0] : M.querySelector('[data-alan-id="' + a + '"]'), v = k.alan[a]; if (!e) return;
      if (e.type === 'checkbox') e.checked = !!v; else if (e.classList.contains('kb-tarih-sec')) e.setAttribute('data-deger', v); else if (e.classList.contains('kz-alan')) e.innerHTML = v; else window.dpAlanYaz(e, v);
    });
    Object.keys(k.bilgi || {}).forEach(function(a){ var v = k.bilgi[a], dt = Array.prototype.filter.call(M.querySelectorAll('dt'), function(x){ return x.textContent.trim() === a && !x.closest('[data-yeni-goster]'); })[0], dd = dt && dt.parentNode.querySelector('dt ~ dd') && dt.nextElementSibling;
      if (v === null) { if (dt) { if (dt.parentNode.matches('dl')) { dd.remove(); dt.remove(); } else dt.parentNode.remove(); } return; }
      if (dt) { dd.innerHTML = v; return; } var L = M.querySelector('dl.kb-ozet-dl, dl.kb-degerler'), kutu = L; if (!L) return; if (L.matches('.kb-degerler')) { kutu = document.createElement('div'); L.insertBefore(kutu, L.firstChild); } dt = document.createElement('dt'); dt.textContent = a; dd = document.createElement('dd'); dd.innerHTML = v; kutu.appendChild(dt); kutu.appendChild(dd); });
    Object.keys(k.metin || {}).forEach(function(s){ her(s, function(x){ x.textContent = k.metin[s]; }); }); Object.keys(k.ikon || {}).forEach(function(s){ her(s, function(x){ x.className = k.ikon[s]; }); });
    if (k.gizle) her(k.gizle, function(x){ x.hidden = true; x.setAttribute('data-dp-gizli', ''); }); if (k.goster) her(k.goster, function(x){ x.hidden = false; });
    if (k.yerine) her(k.yerine[0], function(x){ var w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.split(k.yerine[1]).join(k.yerine[2]); her('[aria-label]', function(y){ y.setAttribute('aria-label', y.getAttribute('aria-label').split(k.yerine[1]).join(k.yerine[2])); }, x); });
    if (window.kbSayaclar) window.kbSayaclar(M); if (window.kbKosulDegerlendir) window.kbKosulDegerlendir(); zorunluYaz();
  });
  /* çöp sekmesi olmayan liste (canlıda silme kalıcı): liste [data-dp-kalici-sil="Onay metni"] → satır onayla silinir, bildirimde Geri al */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-sil]'), L = b && b.closest('[data-dp-kalici-sil]'), r = L && b.closest('tr[data-satir]'); if (!r) return; e.preventDefault(); e.stopPropagation();
    var ad = L.getAttribute('data-liste-ad'), Ad = ad.charAt(0).toLocaleUpperCase('tr') + ad.slice(1); function yenile(){ L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); L.dispatchEvent(new Event('input', { bubbles: true })); }
    window.kbOnay({ tehlike: true, ikon: 'fa-trash', baslik: Ad + ' silinsin mi?', metin: '“' + (r.getAttribute('data-baslik') || (r.querySelector('.rcp-name') || r).textContent.trim()) + '”: ' + L.getAttribute('data-dp-kalici-sil'), evet: 'Sil', evetIs: function(){
      var ana = r.parentNode, son = r.nextSibling; r.remove(); yenile(); window.kbBildir(Ad + ' silindi', function(){ ana.insertBefore(r, son && son.parentNode === ana ? son : null); yenile(); }); } });
  }, true);
  /* satırın durumunu ⋯ menüsünden değiştir: [data-dp-durum-yap="durum|hap sınıfı|yazı"]; sayaç kartları ([data-kpi-suz="#liste|durum|x"]) yeniden sayılır, Geri al */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-dp-durum-yap]'), m = b && b.closest('.kb-diger-menu'), r = m && m._satir; if (!r) return;
    var p = b.getAttribute('data-dp-durum-yap').split('|'), L = r.closest('[data-liste]'), h = r.querySelector('.pstat'), es = [r.getAttribute('data-durum'), h.className, h.textContent];
    function yaz(d, s, y){ r.setAttribute('data-durum', d); h.className = s; h.textContent = y; L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true }));
      her('[data-kpi-suz^="#' + L.id + '|durum|"] .kpi-num', function(n){ n.textContent = L.querySelectorAll('tr[data-satir][data-durum="' + n.closest('[data-kpi-suz]').getAttribute('data-kpi-suz').split('|')[2] + '"]').length; }); }
    yaz(p[0], 'pstat ' + p[1], p[2]); window.kbBildir(r.getAttribute('data-baslik') + ': ' + p[2], function(){ yaz(es[0], es[1], es[2]); });
  });
  /* gün ve saat doluluğu: önümüzdeki yedi gün, slot başına onaylı ve bekleyen kişi; slota basınca liste o saate süzülür */
  her('[data-rez-gunler]', function(B){
    var L = document.querySelector(B.getAttribute('data-rez-gunler')), G = B.querySelector('[data-gunler]'), I = B.querySelector('[data-slotlar]'); if (!L) return;
    var kap = +B.getAttribute('data-kapasite'), bas = new Date(B.getAttribute('data-bugun') + 'T12:00:00'), AD = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'], AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], gun = 0, slot = '';
    function iso(n){ var d = new Date(bas); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function dk(v){ var p = v.split('.'); return +p[0] * 60 + +p[1]; }
    function ciz(){
      G.innerHTML = [0, 1, 2, 3, 4, 5, 6].map(function(n){ var d = new Date(iso(n) + 'T12:00:00'), say = L.querySelectorAll('tr[data-tarih="' + iso(n) + '"][data-durum="bekleyen"], tr[data-tarih="' + iso(n) + '"][data-durum="onaylandi"]').length;
        return '<button type="button" class="chip' + (n === gun ? ' is-on' : '') + '" aria-pressed="' + (n === gun) + '" data-gun-no="' + n + '">' + (n ? AD[d.getDay()] + ' ' + d.getDate() + ' ' + AY[d.getMonth()] : 'Bugün') + '<span class="ch-cnt">' + say + '</span></button>'; }).join('');
      var h = '', t = iso(gun), adim = +B.getAttribute('data-adim');
      for (var m = dk(B.getAttribute('data-ilk')); m <= dk(B.getAttribute('data-son')); m += adim) {
        var sa = ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + m % 60).slice(-2), o = 0, b = 0;
        her('tr[data-slot="' + t + ' ' + sa + '"]', function(r){ var k = +r.getAttribute('data-kisi'); if (r.getAttribute('data-durum') === 'onaylandi') o += k; else if (r.getAttribute('data-durum') === 'bekleyen') b += k; }, L);
        h += '<button type="button" class="dp-slot' + (o + b ? ' is-dolu' : '') + '" data-slot-ad="' + t + ' ' + sa + '" aria-pressed="' + (slot === t + ' ' + sa) + '"' + (o + b ? '' : ' disabled') + '><b>' + sa + '</b><span>' + (o + b) + ' / ' + kap + ' kişi</span>' + (b ? '<small>' + b + ' bekleyen</small>' : '') + '<i style="--oran:' + Math.min(100, Math.round((o + b) / kap * 100)) + '%"></i></button>';
      }
      I.innerHTML = h;
    }
    function suz(v){ slot = v; if (L._kbGez) L._kbGez('slot', v); ciz(); }
    B.addEventListener('click', function(e){
      var g = e.target.closest('[data-gun-no]'), s = e.target.closest('[data-slot-ad]');
      if (g) { gun = +g.getAttribute('data-gun-no'); if (slot) suz(''); else ciz(); G.querySelector('[data-gun-no="' + gun + '"]').focus(); }
      else if (s) { var v = s.getAttribute('data-slot-ad'); suz(slot === v ? '' : v); }
    });
    L.addEventListener('kb-liste-yenile', function(){ setTimeout(ciz, 0); });
    L.addEventListener('click', function(e){ if (slot && e.target.closest('[data-suz-temizle]')) suz(''); });
    ciz();
  });
  /* bildirimler: [data-dp-hepsi-okundu] bütün "Yeni" satırları okundu yapar; geri alınabilir */
  her('[data-dp-hepsi-okundu]', function(b){ b.addEventListener('click', function(){
    var L = document.querySelector('[data-liste]'), R = [].slice.call(L.querySelectorAll('tr[data-durum="yeni"]'));
    function yaz(yeni){ R.forEach(function(r){ r.setAttribute('data-durum', yeni ? 'yeni' : 'okundu'); var p = r.querySelector('.pstat'); p.className = 'pstat ' + (yeni ? 'wait' : 'info'); p.textContent = yeni ? 'Yeni' : 'Okundu'; }); L.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
    if (!R.length) { window.kbBildir('Okunmamış bildirim yok'); return; }
    yaz(false); window.kbBildir('Bütün bildirimler okundu', function(){ yaz(true); });
  }); });
  /* istatistik dönemi: [data-dp-donem] çipleri; değerler [data-donem-deger="7 günlük|30 günlük"] */
  her('[data-dp-donem]', function(D){ D.addEventListener('click', function(e){ var b = e.target.closest('[data-donem]'); if (!b) return; var yedi = b.getAttribute('data-donem') === '7';
    her('[data-donem]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }, D);
    her('[data-donem-deger]', function(x){ x.textContent = x.getAttribute('data-donem-deger').split('|')[yedi ? 0 : 1]; }); }); });
  /* haftalık seyir: listenin satırlarındaki data-seyir="a|b|c|d" değerlerinden tek serili sütun grafik */
  her('[data-dp-seyir]', function(K){
    var L = document.querySelector(K.getAttribute('data-dp-seyir')), G = K.querySelector('.dp-seyir'); if (!L) return;
    function ciz(n, ad){
      var v = [].map.call(L.querySelectorAll('tr[data-seyir]'), function(r){ return [r.getAttribute('data-baslik'), r.getAttribute('data-seyir').split('|')[n]]; }).reverse();
      var enb = Math.max.apply(null, v.map(function(x){ return +x[1].replace('.', ''); })) || 1;
      G.innerHTML = v.map(function(x){ return '<div><b>' + x[1] + '</b><i style="height:' + Math.round(+x[1].replace('.', '') / enb * 140) + 'px"></i><span>' + x[0] + '</span></div>'; }).join('');
      G.setAttribute('aria-label', ad + ': ' + v.map(function(x){ return x[0] + ' ' + x[1]; }).join(', '));
    }
    K.addEventListener('click', function(e){ var b = e.target.closest('[data-seri]'); if (!b) return; her('[data-seri]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }, K); ciz(+b.getAttribute('data-seri'), b.textContent); });
    ciz(0, 'Görüntülenme');
  });
})();

(function(){
  'use strict';
  function bildir(m, geri, tur){ if (window.kbBildir) window.kbBildir(m, geri, tur); } /* geri: Geri al işlevi, tur: uyari/hata */
  function saat(){ var d = new Date(); return ('0' + d.getHours()).slice(-2) + '.' + ('0' + d.getMinutes()).slice(-2); }
  function her(sec, fn, kok){ Array.prototype.forEach.call((kok || document).querySelectorAll(sec), fn); }

  /* ---- sohbet ---- */
  her('.dp-sohbet', function(S){
    var kisiler = S.querySelectorAll('.dp-kisi'), ad = S.querySelector('[data-dp-ad]'), alt = S.querySelector('[data-dp-alt]'), girdi = S.querySelector('.dp-yaz textarea');
    function sec(k){
      her('.dp-kisi', function(x){ x.classList.toggle('is-sec', x === k); x.setAttribute('aria-pressed', x === k ? 'true' : 'false'); }, S);
      her('.dp-akis', function(a){ a.hidden = a.getAttribute('data-dp-akis') !== k.getAttribute('data-dp-kisi'); }, S);
      if (ad) ad.textContent = k.getAttribute('data-ad'); if (alt) alt.textContent = k.getAttribute('data-alt') || '';
      var say = k.querySelector('.dk-say'); if (say) say.hidden = true;
      var a = S.querySelector('.dp-akis:not([hidden])'); if (a) a.scrollTop = a.scrollHeight;
    }
    her('.dp-kisi', function(k){ k.addEventListener('click', function(){ sec(k); }); }, S);
    function gonder(){
      var m = (girdi.value || '').trim(); if (!m) { bildir('Önce mesajınızı yazın'); girdi.focus(); return; }
      var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return;
      var b = document.createElement('div'); b.className = 'dp-msj ben'; b.appendChild(document.createTextNode(m));
      var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); a.appendChild(b); a.scrollTop = a.scrollHeight; tik(b, false); setTimeout(function(){ tik(b, true); }, 1200);
      var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Siz: ' + m;
      girdi.value = '';
    }
    var dugme = S.querySelector('[data-dp-gonder]'); if (dugme) dugme.addEventListener('click', gonder);
    /* okundu işareti: gönderilen mesaj tek tik, kısa süre sonra çift tik */
    function tik(b, okundu){ var t = b.querySelector('time'); if (!t) return; var i = t.querySelector('.dp-tik') || t.appendChild(document.createElement('i')); i.className = 'dp-tik fa-solid ' + (okundu ? 'fa-check-double okundu' : 'fa-check'); i.setAttribute('aria-label', okundu ? 'Okundu' : 'Gönderildi'); }
    her('.dp-msj.ben', function(b){ tik(b, true); }, S);
    function balon(sinif){ var a = S.querySelector('.dp-akis:not([hidden])'); if (!a) return null; var b = document.createElement('div'); b.className = 'dp-msj ben ' + sinif; a.appendChild(b); return b; }
    function bitir(b, ozet){ var t = document.createElement('time'); t.textContent = saat(); b.appendChild(t); tik(b, false); setTimeout(function(){ tik(b, true); }, 1200); var a = b.parentNode; a.scrollTop = a.scrollHeight; var k = S.querySelector('.dp-kisi.is-sec .dk-son'); if (k) k.textContent = 'Siz: ' + ozet; }
    function el(etiket, sinif, metin){ var e = document.createElement(etiket); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; }
    function boyut(n){ return n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
    /* dosya, fotoğraf, video eki */
    var ekBtn = S.querySelector('[data-dp-ek]'), ekMenu = ekBtn && ekBtn.parentNode.querySelector('.dp-ek-menu');
    function menu(ac){ if (!ekMenu) return; ekMenu.hidden = !ac; ekBtn.setAttribute('aria-expanded', ac ? 'true' : 'false'); }
    if (ekBtn && ekMenu) {
      ekBtn.addEventListener('click', function(e){ e.stopPropagation(); menu(ekMenu.hidden); });
      document.addEventListener('click', function(e){ if (!e.target.closest('.dp-ek-kap')) menu(false); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') menu(false); });
      her('[data-dp-ek-tur]', function(b){ b.addEventListener('click', function(){ menu(false); var g = S.querySelector('[data-dp-dosya="' + b.getAttribute('data-dp-ek-tur') + '"]'); if (g) g.click(); }); }, S);   /* kamera: telefonda kamera açılır, masaüstünde dosya seçici */
    }
    her('[data-dp-dosya]', function(dosya){
      dosya.addEventListener('change', function(){
        Array.prototype.forEach.call(dosya.files, function(f){
          if (f.size > 25 * 1048576) { bildir(f.name + ' gönderilemedi: en çok 25 MB'); return; }
          var b = balon('dp-ek'); if (!b) return; var resim = /^image\//.test(f.type), uz = (f.name.split('.').pop() || '').toLowerCase();
          var ik = el('span', 'dp-ek-ikon'), i = el('i', 'fa-solid ' + (resim ? 'fa-image' : /^video\//.test(f.type) ? 'fa-film' : uz === 'pdf' ? 'fa-file-pdf' : /^xlsx?$|^csv$/.test(uz) ? 'fa-file-excel' : /^docx?$/.test(uz) ? 'fa-file-word' : 'fa-file')); i.setAttribute('aria-hidden', 'true'); ik.appendChild(i);
          var y = el('span', 'dp-ek-yazi'); y.appendChild(el('b', '', f.name)); y.appendChild(el('span', '', (resim ? 'Fotoğraf' : uz.toUpperCase() || 'Dosya') + ' · ' + boyut(f.size)));
          b.appendChild(ik); b.appendChild(y); b.appendChild(el('span'));
          if (resim && window.URL) { var im = el('img'); im.alt = f.name; im.src = URL.createObjectURL(f); b.appendChild(im); }
          bitir(b, (resim ? 'Fotoğraf: ' : 'Belge: ') + f.name);
        });
        dosya.value = '';
      });
    }, S);
    /* sesli mesaj: kaydet → iptal ya da gönder (gerçek kayıt için mikrofon izni ve sunucu gerekir; burada süre sayılır) */
    var yz = S.querySelector('.dp-yaz'), kayit = S.querySelector('.dp-kayit'), sure = S.querySelector('[data-dp-sure]'), sn = 0, zaman = null;
    function sureYaz(n){ return Math.floor(n / 60) + '.' + ('0' + (n % 60)).slice(-2); }
    function kayitBitir(){ clearInterval(zaman); zaman = null; yz.classList.remove('is-kayit'); kayit.hidden = true; }
    if (yz && kayit) {
      S.querySelector('[data-dp-ses]').addEventListener('click', function(){ sn = 0; sure.textContent = '0.00'; yz.classList.add('is-kayit'); kayit.hidden = false; zaman = setInterval(function(){ sn++; sure.textContent = sureYaz(sn); if (sn >= 120) S.querySelector('[data-dp-ses-gonder]').click(); }, 1000); });
      S.querySelector('[data-dp-ses-iptal]').addEventListener('click', function(){ kayitBitir(); bildir('Sesli mesaj silindi'); });
      S.querySelector('[data-dp-ses-gonder]').addEventListener('click', function(){
        if (sn < 1) { bildir('Kayıt çok kısa; en az bir saniye konuşun'); return; }
        var s = sn; kayitBitir(); var b = balon('dp-ses'); if (!b) return;
        var o = el('button', 'dp-ses-oynat'); o.type = 'button'; o.setAttribute('aria-label', 'Sesli mesajı oynat'); var i = el('i', 'fa-solid fa-play'); i.setAttribute('aria-hidden', 'true'); o.appendChild(i);
        var d = el('span', 'dp-dalga'); d.setAttribute('aria-hidden', 'true'); d.innerHTML = yz.getAttribute('data-dalga') || '';
        b.appendChild(o); b.appendChild(d); b.appendChild(el('b', '', sureYaz(s))); bitir(b, 'Sesli mesaj (' + sureYaz(s) + ')');
      });
    }
    S.addEventListener('click', function(e){
      var o = e.target.closest('.dp-ses-oynat'); if (!o) return; var b = o.closest('.dp-ses'), cal = !b.classList.contains('is-caliyor');
      her('.dp-ses.is-caliyor', function(x){ x.classList.remove('is-caliyor'); x.querySelector('.dp-ses-oynat i').className = 'fa-solid fa-play'; }, S);
      if (cal) { b.classList.add('is-caliyor'); o.querySelector('i').className = 'fa-solid fa-pause'; o.setAttribute('aria-label', 'Duraklat'); } else o.setAttribute('aria-label', 'Sesli mesajı oynat');
    });
    if (girdi) girdi.addEventListener('keydown', function(e){ if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); gonder(); } });
    her('.dp-hazir button', function(h){ h.addEventListener('click', function(){ girdi.value = h.getAttribute('data-metin') || h.textContent; girdi.focus(); }); }, S);
    var ara = S.querySelector('.dp-kisi-ara input');

    /* kutular: Tümü · Okunmamış · Arşiv */
    var kutu = 'hepsi', bos = S.querySelector('.dp-bos-kutu');
    function suz(){
      var q = ara ? ara.value.toLocaleLowerCase('tr') : '', n = 0;
      her('.dp-kisi', function(k){
        var ars = k.classList.contains('is-arsiv'), okunmamis = !!(k.querySelector('.dk-say') && !k.querySelector('.dk-say').hidden);
        var gor = (kutu === 'arsiv' ? ars : !ars) && (kutu !== 'okunmamis' || okunmamis) && (!q || k.getAttribute('data-ad').toLocaleLowerCase('tr').indexOf(q) >= 0);
        k.hidden = !gor; if (gor) n++;
      }, S);
      if (bos) bos.hidden = n > 0; var as = S.querySelector('[data-dp-arsiv-say]'); if (as) as.textContent = S.querySelectorAll('.dp-kisi.is-arsiv').length;
    }
    function bosalt(){ her('.dp-akis', function(x){ x.hidden = true; }, S); if (ad) ad.textContent = 'Sohbet seçilmedi'; if (alt) alt.textContent = ''; }
    her('[data-dp-kutu]', function(b){ b.addEventListener('click', function(){ kutu = b.getAttribute('data-dp-kutu'); her('[data-dp-kutu]', function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); }, S); suz(); var g = S.querySelector('.dp-kisi:not([hidden])'); if (g) sec(g); else bosalt(); }); }, S);
    if (ara) ara.addEventListener('input', suz);
    /* sohbet menüsü: arşivle, okunmadı, sessize al, dışa aktar, şikâyet, sil */
    var sm = S.querySelector('[data-dp-sohbet-menu]'), smenu = sm && sm.parentNode.querySelector('.dp-ek-menu');
    function smAc(ac){ if (!smenu) return; smenu.hidden = !ac; sm.setAttribute('aria-expanded', ac ? 'true' : 'false'); var sb = smenu.querySelector('[data-dp-sohbet="sil"]'); if (sb) { sb.classList.remove('is-onay'); sb.querySelector('span').textContent = 'Sohbeti sil'; }
      if (ac) { var k = S.querySelector('.dp-kisi.is-sec'); var a1 = smenu.querySelector('[data-dp-sohbet="arsiv"] span'), a2 = smenu.querySelector('[data-dp-sohbet="sessiz"] span'); if (k && a1) a1.textContent = k.classList.contains('is-arsiv') ? 'Arşivden çıkar' : 'Arşivle'; if (k && a2) a2.textContent = k.classList.contains('is-sessiz') ? 'Sesi aç' : 'Sessize al'; } }
    if (sm) {
      sm.addEventListener('click', function(e){ e.stopPropagation(); smAc(smenu.hidden); });
      document.addEventListener('click', function(e){ if (!e.target.closest('.dp-ek-kap')) smAc(false); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') smAc(false); });
      her('[data-dp-sohbet]', function(b){ b.addEventListener('click', function(){
        var k = S.querySelector('.dp-kisi.is-sec'), is = b.getAttribute('data-dp-sohbet'); if (!k) return; var kad = k.getAttribute('data-ad');
        if (is === 'sil' && !b.classList.contains('is-onay')) { b.classList.add('is-onay'); b.querySelector('span').textContent = 'Silmek için yeniden dokunun'; return; }
        if (is === 'arsiv') { var a = k.classList.toggle('is-arsiv'); bildir(kad + (a ? ' ile sohbet arşive taşındı' : ' ile sohbet arşivden çıkarıldı')); }
        else if (is === 'okunmadi') { var sy = k.querySelector('.dk-say'); if (sy) { sy.hidden = false; sy.textContent = '1'; } bildir('Sohbet okunmadı olarak işaretlendi'); }
        else if (is === 'sessiz') { var z = k.classList.toggle('is-sessiz'); bildir(kad + (z ? ' için bildirimler kapatıldı' : ' için bildirimler açıldı')); }
        else if (is === 'disa') bildir(kad + ' ile yazışma dışa aktarım kuyruğuna alındı');
        else if (is === 'bildir') bildir('Şikâyet DadaFit ekibine iletildi; sonuç bildirimle gelir');
        else if (is === 'sil') { var ak = S.querySelector('.dp-akis[data-dp-akis="' + k.getAttribute('data-dp-kisi') + '"]'); if (ak) ak.remove(); k.remove(); bildir(kad + ' ile sohbet silindi'); }
        smAc(false); suz();
        if (is === 'arsiv' || is === 'sil') { var g = S.querySelector('.dp-kisi:not([hidden])'); if (g) sec(g); else bosalt(); }
      }); }, S);
    }
    /* mesaj işlemleri: kendi mesajına dokununca Kopyala · Mesajı sil */
    S.addEventListener('click', function(e){
      var isl = e.target.closest('.dp-msj-islem button');
      if (isl) { var m0 = isl.closest('.dp-msj'); if (isl.getAttribute('data-is') === 'sil') { m0.remove(); bildir('Mesaj silindi'); } else { try { navigator.clipboard.writeText(m0.firstChild.textContent || ''); } catch (x) {} m0.classList.remove('is-secili'); bildir('Mesaj kopyalandı'); } return; }
      var m = e.target.closest('.dp-msj.ben'); if (!m || e.target.closest('button, a')) return;
      her('.dp-msj.is-secili', function(x){ if (x !== m) x.classList.remove('is-secili'); }, S);
      if (!m.querySelector('.dp-msj-islem')) { var dv = document.createElement('div'); dv.className = 'dp-msj-islem'; dv.innerHTML = '<button type="button" data-is="kopyala">Kopyala</button><button type="button" class="danger" data-is="sil">Mesajı sil</button>'; m.appendChild(dv); }
      m.classList.toggle('is-secili');
    });
    suz();
    var ilk = S.querySelector('.dp-kisi.is-sec') || kisiler[0]; if (ilk) sec(ilk);
  });

  /* ---- haftalık müsaitlik: her açık saatin görüşme şekli vardır (online · yuz · ikisi) ---- */
  var TUR_AD = {online: 'Online', yuz: 'Yüz yüze', ikisi: 'İkisi de'};
  her('.dp-hafta', function(H){
    var kart = H.closest('.pnl-card') || document, secili = 'online';
    function yaz(sec, n){ var e = document.querySelector(sec); if (e) e.textContent = n; }
    function guncelle(){
      var a = H.querySelectorAll('.dp-dilim.is-acik'), on = 0, yz = 0;
      Array.prototype.forEach.call(a, function(d){ var t = d.getAttribute('data-tur'); if (t !== 'yuz') on++; if (t !== 'online') yz++; });
      yaz('[data-dp-acik-say]', a.length); yaz('[data-dp-say-online]', on); yaz('[data-dp-say-yuz]', yz);
    }
    function ayarla(d, tur){
      d.classList.toggle('is-acik', !!tur); d.setAttribute('aria-pressed', tur ? 'true' : 'false');
      if (tur) d.setAttribute('data-tur', tur); else d.removeAttribute('data-tur');
      d.textContent = tur ? TUR_AD[tur] : 'Kapalı';
    }
    her('[data-dp-tur]', function(b){ b.addEventListener('click', function(){
      secili = b.getAttribute('data-dp-tur');
      her('[data-dp-tur]', function(x){ x.classList.toggle('is-sec', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }, kart);
    }); }, kart);
    her('.dp-dilim', function(d){
      if (d.classList.contains('is-dolu') || H.hasAttribute('data-salt')) return;
      d.addEventListener('click', function(){ ayarla(d, d.getAttribute('data-tur') === secili ? null : secili); guncelle(); });   /* aynı şekil: kapat · farklı şekil ya da kapalı: seçili şekille aç */
    }, H);
    her('[data-dp-gun-tumu]', function(b){ b.addEventListener('click', function(){
      var g = b.getAttribute('data-dp-gun-tumu'), dl = H.querySelectorAll('.dp-dilim[data-gun="' + g + '"]:not(.is-dolu)'), hepsi = Array.prototype.every.call(dl, function(x){ return x.getAttribute('data-tur') === secili; });
      Array.prototype.forEach.call(dl, function(x){ ayarla(x, hepsi ? null : secili); }); guncelle();
    }); });
    guncelle();
  });

  /* ---- dönem çipleri (istatistik) ---- */
  her('.dp-donem', function(D){ her('.chip', function(c){ c.addEventListener('click', function(){ her('.chip', function(x){ x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); }, D); bildir(c.textContent.trim() + ' dönemi gösteriliyor'); }); }, D); });

  /* ---- şube seçici: seçim saklanır, şubeye göre değişen alanlar doldurulur ---- */
  her('[data-dp-sube]', function(B){
    var alanlar = {}; try { alanlar = JSON.parse(B.getAttribute('data-alanlar') || '{}'); } catch (e) {}
    function uygula(k, sessiz){
      var d = B.querySelector('[data-sube="' + k + '"]'); if (!d) return;
      her('[data-sube]', function(c){ c.classList.toggle('is-on', c === d); c.classList.toggle('is-sec', c === d); c.setAttribute('aria-selected', c === d ? 'true' : 'false'); }, B);
      if (B.classList.contains('kb-secim')) { B.setAttribute('data-deger', k); B.classList.add('is-dolu'); } /* kayıtlı seçim kb-secim'de de işaretli */
      Object.keys(alanlar).forEach(function(id){ var e = document.querySelector('[data-alan-id="' + id + '"]'), v = alanlar[id][k]; if (e && v != null) dpAlanYaz(e, v); });
      her('[data-dp-sube-ad]', function(x){ x.textContent = d.getAttribute('data-ad'); });
      try { localStorage.setItem('dp_sube', k); } catch (e) {}
      if (!sessiz) bildir(d.getAttribute('data-ad') + (B.hasAttribute('data-izle') ? ' gösteriliyor' : ' şubesi düzenleniyor'));
    }
    her('[data-sube]', function(c){ c.addEventListener('click', function(){ uygula(c.getAttribute('data-sube')); }); }, B);
    var kayitli = null; try { kayitli = localStorage.getItem('dp_sube'); } catch (e) {}
    if (kayitli) uygula(kayitli, true);
  });
  /* koşullu uyarı: [data-dp-kosul="ad"] gizli gelir, sunucu koşul varsa basar; önizlemede ?kosul=ad ile görülür. bekleyen-talep göndermeyi de kapatır */
  var KOSUL = (/[?&]kosul=([\w-]+)/.exec(location.search) || [])[1];
  if (KOSUL) her('[data-dp-kosul="' + KOSUL + '"]', function(x){ x.hidden = false; });
  if (KOSUL === 'bekleyen-talep') setTimeout(function(){ her('.kb-kaydet [data-kaydet]', function(b){ b.disabled = true; }); }, 0);
  /* ---- kaydet çubuğu: kayıt karar ya da yanıt beklemiyorsa çubuk "Kaydedildi" ile açılır ([data-dp-bekler]; iki işletme panelinde aynı) ---- */
  her('.kb-kaydet[data-dp-bekler]', function(C){ window.addEventListener('load', function(){
    var K = document.getElementById(C.getAttribute('data-form-icin')), d = K && K.querySelector('[data-alan-id$="-durum"] .ks-deger'), bekler; if (!K || C.classList.contains('is-kirli')) return;
    bekler = d ? d.textContent.trim() === 'Bekliyor' : Array.prototype.some.call(K.querySelectorAll('.pstat.wait'), function(x){ return !x.closest('[hidden]'); });
    if (!bekler) { C.querySelector('.kk-durum i').className = 'fa-solid fa-circle-check'; C.querySelector('.kk-durum span').textContent = 'Kaydedildi'; }
  }); });
  /* ---- havuz: olanaklarda havuz yoksa havuz saatleri gösterilmez ---- */
  her('[data-dp-havuz-kutu]', function(k){ k.addEventListener('change', function(){ try { localStorage.setItem('dp_havuz', k.checked ? '1' : '0'); } catch (e) {} bildir(k.checked ? 'Havuz eklendi; Çalışma Saatleri ekranında havuz saatleri açıldı' : 'Havuz kaldırıldı; havuz saatleri artık gösterilmeyecek'); }); try { if (localStorage.getItem('dp_havuz') === '0') k.checked = false; } catch (e) {} });
  /* olanak seçilince havuz saatleri: [data-bagla][data-dp-havuz-bagla="Kapalı yüzme havuzu"] */
  her('[data-dp-havuz-bagla]', function(K){ var ad = K.getAttribute('data-dp-havuz-bagla'), var_ = null; function bak(sessiz){ if (!K.kbDeger) return; var v = K.kbDeger().indexOf(ad) >= 0; if (v === var_) return; var_ = v; if (sessiz) return; try { localStorage.setItem('dp_havuz', v ? '1' : '0'); } catch (e) {} bildir(v ? 'Havuz saatleri Çalışma Saatleri ekranında açıldı' : 'Havuz saatleri Çalışma Saatleri ekranından kalktı'); }
    setTimeout(function(){ bak(true); }, 200); K.addEventListener('kb-degisti', function(){ bak(false); }); });
  her('[data-dp-havuz]', function(b){ try { if (localStorage.getItem('dp_havuz') === '0') b.hidden = true; } catch (e) {} });

  /* ---- çalışma saatleri: gün başına aç/kapat, iki aralık, saat denetimi, hızlı işlemler, özet satırı ----
     Satır: .dp-saat > .toggle input + .ds-aralik [data-ds=ac|kapa] × 2 (ikinci aralık boş olabilir; .kb-tarih-sec el.value "HH:MM").
     Saatleri diğer günlere uygula (canlı EK 13:13 m.1): [data-pencere] ile açılan pencerede [data-alan="kaynak"] (gün sırası 0–6),
     input[data-dp-uygula-gun] (hedef günler) ve [data-dp-uygula] düğmesi; uygulama formda yapılır, kayıt "Saatleri Kaydet" ile. */
  var GUN_AD = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  function saatG(R){ return R.querySelectorAll('.ds-aralik [data-ds]'); }
  function saatSatir(R){
    var k = R.querySelector('.toggle input'), y = R.querySelector('.dp-acik-yazi'), g = saatG(R), h = R.querySelector('.ds-hata');
    R.classList.toggle('is-kapali', !k.checked); if (y) y.textContent = k.checked ? 'Açık' : 'Kapalı';
    var kotu = false;
    for (var i = 0; i + 1 < g.length; i += 2) { var a = g[i].value, c = g[i + 1].value; if (k.checked && a && c && (c === a || (c < a && g[i + 2] && g[i + 2].value))) kotu = true; } /* gece yarısını geçen kapanış son aralıkta geçerlidir */
    R.classList.toggle('is-hata', !!kotu); if (h) h.hidden = !kotu;
  }
  function saatYaz(r){
    if (!r.querySelector('.toggle input').checked) return 'kapalı';
    var g = saatG(r), p = [];
    for (var i = 0; i + 1 < g.length; i += 2) if (g[i].value && g[i + 1].value) p.push(g[i].value.replace(':', '.') + '–' + g[i + 1].value.replace(':', '.'));
    return p.length ? p.join(' ve ') : 'saat girilmedi';
  }
  function saatOzet(B){
    var R = B.querySelectorAll('.dp-saat'), o = B.querySelector('[data-dp-saat-ozet]'); if (!o || R.length < 7) return;
    /* haftalık açık süre: gece yarısını geçen kapanış ertesi güne sayılır */
    var dk = 0, dkOku = function(v){ var p = String(v).split(/[.:]/); return +p[0] * 60 + +p[1]; };
    her('.dp-saat', function(r){ if (!r.querySelector('.toggle input').checked) return; var g = saatG(r); for (var i = 0; i + 1 < g.length; i += 2) if (g[i].value && g[i + 1].value) { var f = dkOku(g[i + 1].value) - dkOku(g[i].value); dk += f <= 0 ? f + 1440 : f; } }, B);
    if (B === document.querySelector('.dp-saat-blok')) her('[data-dp-saat-toplam]', function(x){ x.textContent = (Math.round(dk / 6) / 10).toString().replace('.', ',') + ' sa'; });
    var KIS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], p = [], i = 0;
    while (i < 7) { var y = saatYaz(R[i]), k = i; while (k < 6 && saatYaz(R[k + 1]) === y) k++; p.push((k > i ? KIS[i] + '–' + KIS[k] : KIS[i]) + ' ' + y); i = k + 1; }
    o.textContent = p.length > 4 ? 'Güne göre değişir' : p.join(' · ');
  }
  function saatAyarla(R, acik, degerler){
    var t = R.querySelector('.toggle input'), g = saatG(R); t.checked = acik;
    if (degerler) for (var i = 0; i < g.length; i++) g[i].value = degerler[i] || '';
    saatSatir(R);
  }
  her('.dp-saat-blok', function(B){
    her('.dp-saat', function(R){
      saatSatir(R);
      R.addEventListener('change', function(){ saatSatir(R); saatOzet(B); });
      R.addEventListener('input', function(){ saatSatir(R); saatOzet(B); });
    }, B);
    /* eski kısayol (Pazartesi → hafta içi) duruyorsa çalışmaya devam eder */
    her('[data-dp-kopyala]', function(b){ b.addEventListener('click', function(){
      var ilk = B.querySelector('.dp-saat'), v = [].map.call(saatG(ilk), function(x){ return x.value; }), acik = ilk.querySelector('.toggle input').checked;
      her('.dp-saat[data-hafta-ici]', function(R){ saatAyarla(R, acik, v); }, B); saatOzet(B);
      bildir('Pazartesi saatleri hafta içi günlerine uygulandı');
    }); }, B);
    her('[data-dp-saat-hizli]', function(b){ b.addEventListener('click', function(){
      var tur = b.getAttribute('data-dp-saat-hizli');
      if (tur === 'hepsi') { her('.dp-saat', function(R){ saatAyarla(R, true); }, B); bildir('Bütün günler açık olarak işaretlendi'); }
      else { her('.dp-saat[data-hafta-sonu]', function(R){ saatAyarla(R, false); }, B); bildir('Cumartesi ve pazar kapalı olarak işaretlendi'); }
      saatOzet(B);
    }); }, B);
    saatOzet(B);
  });
  /* pencere hangi bloktan açıldıysa saatler oraya uygulanır (Salon, Havuz) */
  var SAAT_BLOK = null; document.addEventListener('kb-pencere-ac', function(e){ var d = e.target.closest('.dp-saat-blok'); if (d) SAAT_BLOK = d; });
  /* pencere: kaynak gün değişince o gün hedeflerde pasif olur */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-pencere [data-dp-uygula]'); if (!b) return;
    e.preventDefault();
    var K = b.closest('.kb-pencere'), ks = K.querySelector('[data-alan="kaynak"]'), kn = ks ? +(ks.getAttribute('data-deger') || ks.value || 0) : 0;
    var hedef = [].filter.call(K.querySelectorAll('input[data-dp-uygula-gun]'), function(x){ return x.checked && +x.value !== kn; }).map(function(x){ return +x.value; });
    if (!hedef.length) { var fr = K.querySelector('[data-dp-uygula-gunler]'); if (fr) fr.classList.add('has-error'); bildir('Uygulanacak en az bir gün seçin', null, 'uyari'); return; }
    var B = SAAT_BLOK || document.querySelector('.dp-saat-blok'); if (!B) return;
    var R = B.querySelectorAll('.dp-saat'), src = R[kn]; if (!src) return;
    var v = [].map.call(saatG(src), function(x){ return x.value; }), acik = src.querySelector('.toggle input').checked;
    var eski = hedef.map(function(n){ return [R[n], R[n].querySelector('.toggle input').checked, [].map.call(saatG(R[n]), function(x){ return x.value; })]; });
    hedef.forEach(function(n){ saatAyarla(R[n], acik, v); });
    saatOzet(B);
    var ds = R[hedef[0]].querySelector('.ds-aralik [data-ds]'); if (ds) ds.dispatchEvent(new Event('input', { bubbles: true })); /* form kirlenir (kaydet çubuğu) */
    if (window.kbKapat) window.kbKapat();
    bildir(GUN_AD[kn] + ' saatleri ' + hedef.map(function(n){ return GUN_AD[n]; }).join(', ') + ' günlerine uygulandı; kaydetmeyi unutmayın', function(){
      eski.forEach(function(x){ saatAyarla(x[0], x[1], x[2]); }); saatOzet(B);
    });
  });
  document.addEventListener('change', function(e){
    var K = e.target.closest && e.target.closest('.kb-pencere'); if (!K || !e.target.matches('input[data-dp-uygula-gun]')) return;
    var fr = K.querySelector('[data-dp-uygula-gunler]'); if (fr) fr.classList.remove('has-error');
  });

  /* ---- tek açık akordeon: biri açılınca diğerleri kapanır ---- */
  her('[data-dp-tek-acik]', function(A){ her('details', function(d){ d.addEventListener('toggle', function(){ if (d.open) her('details', function(x){ if (x !== d) x.open = false; }, A); }); }, A); });
  /* ---- bağlı bölüm: bir seçenek işaretliyken görünen alan ([data-dp-bagli="seçenek adı"]) ---- */
  her('[data-dp-bagli]', function(B){
    var ad = B.getAttribute('data-dp-bagli'), kutu = null;
    her('label.kb-secenek', function(l){ if (!kutu && l.textContent.trim().indexOf(ad) === 0) kutu = l.querySelector('input[type="checkbox"]'); });
    if (!kutu) return; function uygula(){ B.hidden = !kutu.checked; } kutu.addEventListener('change', uygula); uygula();
  });

  /* ---- görseller ---- */
  her('.dp-gorseller', function(G){
    G.addEventListener('click', function(e){
      var kp = e.target.closest('[data-dp-kapak]'), sl = e.target.closest('[data-dp-kaldir]'), f = e.target.closest('.dp-gorsel'); if (!f) return;
      if (kp) { her('.dp-gorsel', function(x){ x.classList.remove('is-kapak'); }, G); f.classList.add('is-kapak'); bildir('Kapak görseli değişti; kaydedince sitede güncellenir'); }
      if (sl) { if (f.classList.contains('is-kapak')) { bildir('Kapak görseli kaldırılamaz; önce başka bir görseli kapak yapın'); return; } f.remove(); sayac(); bildir('Görsel kaldırıldı'); }
    });
    function sayac(){ var s = document.querySelector('[data-dp-gorsel-say]'); if (s) s.textContent = G.querySelectorAll('.dp-gorsel').length; }
    var ekle = document.querySelector('[data-dp-gorsel-ekle]');
    if (ekle) ekle.addEventListener('click', function(){
      var en = parseInt(G.getAttribute('data-en-cok') || '20', 10); if (G.querySelectorAll('.dp-gorsel').length >= en) { bildir('En çok ' + en + ' görsel yüklenebilir'); return; }
      var ornek = G.querySelector('.dp-gorsel'); if (!ornek) return; var y = ornek.cloneNode(true); y.classList.remove('is-kapak');
      var b = y.querySelector('figcaption b'); if (b) b.textContent = 'Yeni görsel'; var o = y.querySelector('[data-dp-onay]'); if (o) { o.textContent = 'Onay bekliyor'; o.className = 'pstat wait'; }
      G.appendChild(y); sayac(); bildir('Görsel eklendi; DadaFit ekibi onaylayınca sitede görünür');
    });
    sayac();
  });

  /* ---- talep kabul / ret ---- */
  her('.dp-talep', function(T){
    her('[data-dp-karar]', function(b){ b.addEventListener('click', function(){
      var kabul = b.getAttribute('data-dp-karar') === 'kabul', s = T.querySelector('.dt-sonuc');
      T.classList.add('is-bitti'); if (s) { s.textContent = kabul ? (b.getAttribute('data-kabul-metin') || 'Kabul edildi') : 'Reddedildi'; s.className = 'pstat dt-sonuc ' + (kabul ? 'ok' : 'warm'); }
      var say = document.querySelector('[data-dp-bekleyen]'); if (say) say.textContent = document.querySelectorAll('.dp-talep:not(.is-bitti)').length;
      bildir(b.getAttribute('data-mesaj') || (kabul ? 'Talep kabul edildi' : 'Talep reddedildi'));
    }); }, T);
  });
})();

/* oturumlar: [data-dp-diger-oturumlar] onaydan sonra bu cihaz dışındaki satırları kaldırır; geri alınabilir */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-dp-diger-oturumlar]'); if (!b) return;
  window.kbOnay({ tehlike: true, baslik: 'Diğer oturumlar kapatılsın mı?', metin: 'Bu cihaz dışındaki bütün oturumlar sonlanır.', evet: 'Oturumları kapat', evetIs: function(){
    var d = Array.prototype.map.call(document.querySelectorAll('tr[data-satir] [data-oturum-kapat]'), function(x){ return x.closest('tr'); }); if (!d.length) return;
    var ana = d[0].parentNode, hepsi = Array.prototype.slice.call(ana.children); function yenile(){ ana.dispatchEvent(new CustomEvent('kb-liste-yenile', { bubbles: true })); }
    d.forEach(function(r){ r.remove(); }); yenile();
    window.kbBildir('Bu cihaz dışındaki oturumlar kapatıldı', function(){ hepsi.forEach(function(r){ ana.appendChild(r); }); yenile(); }); } });
});

/* destek talebi: yanıt yaz, kapat, yeniden aç. [data-dp-destek="yanit|kapat|ac"]; kapalı talebe yanıt yazılmaz */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-dp-destek]'); if (!b) return;
  var is = b.getAttribute('data-dp-destek'), Y = document.getElementById('dsYazisma'), a = document.getElementById('dsYanit'), kisi = Y.getAttribute('data-kisi'), P = document.querySelector('[data-dp-destek-durum] .pstat');
  function iki(s){ return ('0' + s).slice(-2); }
  function ekle(ad, metin){ var n = window.kbSimdi ? window.kbSimdi() : null, d = document.createElement('div'), p = document.createElement('p'), z = document.createElement('time'); d.className = 'dp-balon';
    if (ad) { var c = document.createElement('b'); c.textContent = ad; d.appendChild(c); } p.textContent = metin; z.textContent = n ? iki(n.g) + '.' + iki(n.a + 1) + '.' + n.y + ' ' + iki(n.h) + '.' + iki(n.m) : 'Şimdi'; d.appendChild(p); d.appendChild(z); Y.appendChild(d); }
  function hal(sinif, yazi, kapali){ P.className = 'pstat ' + sinif; P.textContent = yazi; document.querySelector('.dp-yanit').hidden = kapali; Array.prototype.forEach.call(document.querySelectorAll('[data-dp-destek="kapat"]'), function(x){ x.hidden = kapali; }); Array.prototype.forEach.call(document.querySelectorAll('[data-dp-destek="ac"]'), function(x){ x.hidden = !kapali; }); }
  if (is === 'yanit') { var v = a.value.trim(); if (!v) { window.kbBildir('Önce yanıtını yaz'); a.focus(); return; } ekle(kisi, v); a.value = ''; a.dispatchEvent(new Event('input', { bubbles: true })); hal('info', b.getAttribute('data-sonra'), false); window.kbBildir('Yanıtın gönderildi'); return; }
  if (is === 'ac') { ekle('', kisi + ' talebi yeniden açtı'); hal('info', 'Yeniden açıldı', false); window.kbBildir('Talep yeniden açıldı'); return; }
  window.kbOnay({ baslik: 'Talep kapatılsın mı?', metin: b.getAttribute('data-metin'), evet: 'Talebi Kapat', evetIs: function(){ ekle('', kisi + ' talebi kapattı'); hal('off', 'Kapatıldı', true); window.kbBildir('Talep kapatıldı'); } });
});

/* ---- madde 82 · okunmamış mesaj sayısı (antrenör ve diyetisyen panelindekiyle aynı; fark AYAR, menü adı ve Genel Bakış kartının olmaması) ----
   Menüdeki Mesajlar rozeti sohbetteki "Okunmamış" ile aynı kaynaktan sayar: okunmamış mesajı olan, arşivde olmayan sohbetler.
   AYAR.ilk: örnek yazışmalardaki okunmamış mesajlar. Gerçek sistemde sayı sunucudan gelir. */
(function(){
  'use strict';
  var AYAR = {"depo": "dadaMesaj:fit-isletme", "ilk": {"ayse-demir": ["ornek-ayse-demir-3"], "zeynep-arslan": ["ornek-zeynep-arslan-0"]}};
  function al(d, k, bos){ try { return JSON.parse(d.getItem(k)) || bos; } catch (e) { return bos; } }
  function say(){
    var L = al(localStorage, AYAR.depo, []), D = al(sessionStorage, AYAR.depo + ':uzman', {}), K = {}, Y = {}, d = function(a, id){ return (D[a] || {})[id]; };
    if (!Array.isArray(L)) L = []; L = L.filter(function(m){ return m && m.id && m.danisan; });
    L.forEach(function(m){ if (m.yon === 'uzman') Y[m.danisan] = 1; });
    Object.keys(AYAR.ilk).forEach(function(k){ if (!Y[k] && !d('silinen', k) && AYAR.ilk[k].some(function(id){ return !d('okunan', id) && !d('silMsj', id); })) K[k] = 1; });
    L.forEach(function(m){ var s = d('silinen', m.danisan); if (m.yon !== 'uzman' && !m.okundu && !(s && new Date(m.tarih) <= new Date(s))) K[m.danisan] = 1; });
    Object.keys(D.okunmadi || {}).forEach(function(k){ K[k] = 1; });
    return Object.keys(K).filter(function(k){ return !d('arsiv', k); }).length;
  }
  function rozet(){
    var n = say();
    Array.prototype.forEach.call(document.querySelectorAll('.sa-mlink[data-sayfa="talep.mesajlar"] .pl-cnt'), function(x){ x.textContent = n; x.hidden = !n; });
  }
  document.addEventListener('dada-mesaj', rozet);
  window.addEventListener('storage', function(e){ if (!e.key || e.key === AYAR.depo) rozet(); });
  window.addEventListener('pageshow', rozet);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rozet); else rozet();
})();
/* ---- /madde 82 mesaj sayısı ---- */
