/* Ders kaydı (madde 103) · dersler.html (takvim ve liste) ile ders.html (form) aynı kaydı okur ve yazar. İki sayfada da çekirdek betiklerinden ÖNCE bağlanır.
   Kayıt: localStorage "dadaDersler:fit-isletme" = { "<ders>": { yeni: true, cop: true, sil: true, alan: { "gun": "sali", "baslangic-saati": "10.00", … } } } · yalnız bu tarayıcıda durur.
   alan anahtarları ve değerleri ders.html'deki data-alan-id ile aynıdır (sayfadaki data-dp-kayitlar biçimi). Hazır derslerde yalnız değişen alan yazılır, yeni derste hepsi. */
(function(){
  'use strict';
  var ANAHTAR = 'dadaDersler:fit-isletme';
  function oku(){ try { var d = JSON.parse(localStorage.getItem(ANAHTAR) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function koy(d){ try { if (Object.keys(d).length) localStorage.setItem(ANAHTAR, JSON.stringify(d)); else localStorage.removeItem(ANAHTAR); return true; } catch (e) { return false; } }
  var has = function(o, k){ return Object.prototype.hasOwnProperty.call(o, k); };
  /* alanlar var olanın üstüne yazılır; ek: { yeni, cop, sil } (false ise kalkar). Yazılamazsa false döner */
  function yaz(id, alan, ek){
    var d = oku(), k = has(d, id) ? d[id] : {}; k.alan = Object.assign({}, k.alan, alan); Object.keys(ek || {}).forEach(function(a){ if (ek[a]) k[a] = true; else delete k[a]; });
    if (!Object.keys(k.alan).length) delete k.alan; if (Object.keys(k).length) d[id] = k; else delete d[id]; return koy(d);
  }
  /* dersin kaydını verilen hâle döndürür (Geri al) */
  function geri(id, k){ var d = oku(); if (k) d[id] = k; else delete d[id]; return koy(d); }
  function al(id){ var d = oku(); return has(d, id) ? JSON.parse(JSON.stringify(d[id])) : null; }
  function kimlik(ad, var_){
    var s = ad.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ders', n = 2, t = s, d = oku();
    while (has(d, t) || var_ && var_(t)) t = s + '-' + n++; return t;
  }
  /* hızlı pencerenin sormadığı alanlar: formun yeni ders değerleri; ücret sorulmadığı için ders üyeliğe dahil açılır */
  var YENI = { aciklama: '', brans: '', seviye: 'her-seviye', sure: '60-dk', yer: '', egitmen: '', 'uyelige-dahil': true, 'ek-ucret': '', 'deneme-dersine-acik': true, 'kadinlara-ozel': false, yayinda: true };
  window.fitDers = { anahtar: ANAHTAR, oku: oku, al: al, yaz: yaz, geri: geri, kimlik: kimlik, YENI: YENI };

  /* ---------- ders.html: kayıt formu doldurur, Güncelle kaydı yazar ---------- */
  var F = document.getElementById('uyelikdersForm'); if (!F) return;
  var q = new URLSearchParams(location.search), id = q.get('yeni') === '1' ? null : q.get('id') || 'reformer-pilates', K = id && al(id), S = document.querySelector('script[data-dp-kayitlar]');
  if (K && K.alan && S) {
    var D = {}, r; try { D = JSON.parse(S.textContent); } catch (e) {} r = has(D, id) ? D[id] : {}; r.alan = Object.assign({}, r.alan, K.alan);
    if (K.alan['ders-adi']) r.alt = K.alan['ders-adi']; if (K.yeni) r.bilgi = Object.assign({ 'Deneme talebi': null }, r.bilgi);
    if (r.alan.yayinda === false) r.bilgi = Object.assign({}, r.bilgi, { Durum: '<span class="pstat off">Yayında değil</span>' });
    D[id] = r; S.textContent = JSON.stringify(D); S.id = 'dpKayitlar'; /* kayit-doldur.js listedeki eski gün ve saati üstüne yazmaz */
  }
  function deger(e){ return e.type === 'checkbox' ? e.checked : e.matches('.kb-secim, .kb-tarih-sec') ? e.getAttribute('data-deger') || '' : e.value; }
  /* form.js kendi düğmesinde doğrulayıp kaydeder; çubuk temizse kayıt geçerlidir */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.kb-kaydet[data-form-icin="uyelikdersForm"] [data-kaydet]'); if (!b || b.closest('.kb-kaydet').classList.contains('is-kirli') || F.querySelector('.frow.has-error')) return;
    var A = {}, yeni = !id; Array.prototype.forEach.call(F.parentNode.querySelectorAll('[data-alan-id]'), function(x){ A[x.getAttribute('data-alan-id')] = deger(x); });
    if (yeni) { var H = {}; try { H = JSON.parse(S.textContent); } catch (x) {} id = kimlik(A['ders-adi'], function(t){ return t === 'reformer-pilates' || has(H, t); }); }
    if (!yaz(id, A, yeni ? { yeni: true } : {})) { if (window.kbBildir) window.kbBildir('Bu tarayıcıda kayıt yeri dolu; ders saklanamadı', null, 'hata'); if (yeni) id = null; return; }
    if (yeni) try { history.replaceState(history.state, '', location.pathname + '?id=' + encodeURIComponent(id)); } catch (x) {}
  });
  document.addEventListener('kb-onaylandi', function(e){ if (id && e.target.closest && e.target.closest('.ph-actions [data-onay-tehlike]')) yaz(id, {}, { cop: true }); });
})();
