/* Diyetisyen paneli · Danışan › Ölçümler: canlıdaki "Değişim" sütunu ve Tarih hücresindeki kalça (sayfaya özel; çekirdek değil) · 2026-12-16
   Canlı kaynak (DadaDiet-bl-deploy23b, salt okunur):
   - resources/views/v2/diyetisyen/_danisan/olcum.blade.php 42-51: satırlar yeniden eskiye; değişim aynı kaynağın bir önceki kilosuna göre (oncekiKilo)
   - aynı dosya 64 ve 69: fark = kilo − önceki kilo (1 ondalık); yoksa "—", varsa <span class="rozet pasif"> (nötr rozet, ok ve renk yok)
   - aynı dosya 69: Tarih hücresinin alt satırı "Kalça N cm · not"
   - resources/views/v2/diyetisyen/danisan.blade.php 40: $kg = işaret (+ / − / yok) + kısa sayı + " kg"
   Satır eklenince ya da düzenlenince (satır-form kb-liste-yenile, data-deger-* değişimi) yeniden hesaplanır. */
(function(){
  'use strict';
  var L = document.querySelector('[data-satir-form="sfOlcum"]'); if (!L) return;
  function sayi(v){ v = String(v == null ? '' : v).trim().replace(',', '.'); if (!v || v === '—') return null; var n = parseFloat(v); return isFinite(n) ? n : null; }
  function kisa(n){ var r = Math.round(n * 10) / 10; return (r % 1 === 0 ? String(r) : r.toFixed(1)).replace('.', ','); }
  function zaman(t){ var iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(t || '').trim()); if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3]).getTime(); var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(t || '').trim()); return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : 0; }
  function satirlar(){ return Array.prototype.slice.call(L.querySelectorAll('tbody[data-satirlar] tr[data-satir]')).filter(function(r){ return r.getAttribute('data-durum') !== 'cop'; }); }
  function hesapla(){
    var s = satirlar().sort(function(a, b){ return zaman(b.getAttribute('data-deger-tarih')) - zaman(a.getAttribute('data-deger-tarih')); });
    s.forEach(function(r, i){
      var k = sayi(r.getAttribute('data-deger-kilo')), once = null;
      for (var j = i + 1; j < s.length; j++) { var x = sayi(s[j].getAttribute('data-deger-kilo')); if (x !== null) { once = x; break; } }
      var el = r.querySelector('[data-olcum-degisim]');
      if (el) {
        if (k === null || once === null) { el.textContent = '—'; el.className = ''; }
        else { var f = Math.round((k - once) * 10) / 10; el.textContent = (f > 0 ? '+' : f < 0 ? '−' : '') + kisa(Math.abs(f)) + ' kg'; el.className = 'pstat off'; }
      }
      var ek = r.querySelector('[data-olcum-ek]'), notEl = r.querySelector('[data-hucre="not"]');
      if (ek) {
        var kc = sayi(r.getAttribute('data-deger-kalca')), not = notEl ? notEl.textContent.trim() : '', dolu = !!not && not !== '—';
        ek.textContent = kc !== null ? 'Kalça ' + kisa(kc) + ' cm' + (dolu ? ' · ' : '') : '';
        if (notEl) notEl.style.display = (!dolu && kc !== null) ? 'none' : '';
      }
    });
  }
  hesapla();
  L.addEventListener('kb-liste-yenile', function(){ setTimeout(hesapla, 0); });
  var tb = L.querySelector('tbody[data-satirlar]');
  if (tb && window.MutationObserver) {
    /* satır eklenip çıkınca (yalnız doğrudan çocuklar) ve satırın değerleri değişince; hücreye yazdığımız metin gözlenmez (döngü yok) */
    new MutationObserver(function(){ hesapla(); }).observe(tb, { childList: true });
    new MutationObserver(function(){ hesapla(); }).observe(tb, { subtree: true, attributes: true, attributeFilter: ['data-deger-kilo', 'data-deger-tarih', 'data-deger-kalca', 'data-deger-not', 'data-durum'] });
  }
})();
