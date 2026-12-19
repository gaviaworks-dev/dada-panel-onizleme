/* Kampanya düzenleme sayfası: ?id= ile gelen kampanyanın kendi kaydı forma yazılır (Fit, Gastro, Gourmet, Diet aynı dosya).
   Veri: veri/reklam-onizleme.js (window.KB_REKLAM_ONIZLEME). Çekirdekten önce çalışır; bu yüzden form "değişiklik var" demez.
   Kayıtta olmayan alan boş kalır. Betik etiketi: data-varsayilan (sayfada hazır duran kayıt) · data-kreatif-yol (kreatif sayfasının klasörü).
   kayit-doldur.js bu sayfaya dokunmaz: main'e data-kayit-varsayilan yazılır. */
(function(){
  'use strict';
  var B = document.currentScript, V = window.KB_REKLAM_ONIZLEME, q = new URLSearchParams(location.search), id = q.get('id'), M = document.querySelector('main'); if (!V || !M || !id || q.get('yeni') === '1') return;
  var VARS = B.getAttribute('data-varsayilan'), YOL = B.getAttribute('data-kreatif-yol') || '', GASTRO = !!document.getElementById('rkKampanyalar');
  function $(s, k){ return (k || M).querySelector(s); }
  function $$(s, k){ return Array.prototype.slice.call((k || M).querySelectorAll(s)); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kucuk(s){ return tz(s).toLocaleLowerCase('tr'); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function al(){ for (var i = 0; i < arguments.length; i++) { var e = $('[data-alan-id="' + arguments[i] + '"]'); if (e) return e; } return null; }
  M.setAttribute('data-kayit-varsayilan', VARS);
  var x = V.kampanyalar.concat(V.adsiz || []).filter(function(k){ return k.id === id || (k.kod && k.kod === id); })[0];

  if (!x) { /* bilinmeyen kimlik: başka kampanya gösterilmez */
    $$('.form-layout, .kb-kaydet, .ph-actions [data-onay-baslik], .ph-actions [data-rk-onizle-bag]').forEach(function(e){ e.style.display = 'none'; }); var a0 = $('.ph-sub'); if (a0) a0.textContent = '';
    $('.pnl-page-head').insertAdjacentHTML('afterend', '<section class="pnl-card" data-rk-kayit-yok><div class="pnl-empty"><div class="pe-ico"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i></div><h2>Kampanya bulunamadı</h2><p>Adresteki kampanya kayıtlarda yok.</p><a class="pe-tag" href="reklam.html"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i>Kampanyalara Dön</a></div></section>'); return;
  }

  /* ---------- yazıcılar ---------- */
  function yaz(e, v){ if (!e) return; v = v == null ? '' : String(v); if (e.matches('textarea')) e.textContent = v; else e.setAttribute('value', v); e.value = v; }
  function sec(sc, b){ if (!sc) return; $$('.kb-secim-liste .is-sec', sc).forEach(function(o){ o.classList.remove('is-sec'); }); if (b) b.classList.add('is-sec');
    sc.setAttribute('data-deger', b ? b.getAttribute('data-deger') : ''); sc.classList.toggle('is-dolu', !!b); $('.ks-deger', sc).textContent = b ? b.getAttribute('data-ad') : sc.getAttribute('data-bos') || 'Seçin'; }
  function secenek(sc, ad){ ad = kucuk(ad); return !sc || !ad || ad === '—' ? null : $$('.kb-secim-liste button[data-deger]', sc).filter(function(b){ return kucuk(b.getAttribute('data-ad')) === ad; })[0] || null; }
  function kun(ad){ var r = x.kunye.filter(function(k){ return k[0] === ad; })[0], v = r ? tz(r[1]) : ''; return v === '—' ? '' : v; }
  function ortak(L){ L = L.filter(function(v, i){ return v != null && v !== '' && L.indexOf(v) === i; }); return L.length === 1 ? L[0] : ''; }
  function iso(t){ var m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(tz(t)); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; }

  /* ---------- kreatifler: sayfadaki satır kalıbıyla ---------- */
  function kreatifler(){
    var o = $('.act-list .act-row[href*="kreatif"], .act-list [data-rk-kreatif-satir]') || ($('td a[href*="kreatif"]') || document.createElement('i')).closest('tr');
    if (!o && GASTRO) { var bos = $('[data-rk-kreatif-ozet]'), L0 = bos && $('.act-list', bos.closest('.form-sec')); if (L0) { L0.innerHTML = '<div class="act-row" data-rk-kreatif-satir><span class="act-ico"><i class="fa-solid fa-image" aria-hidden="true"></i></span><span class="act-info"><b></b><span></span></span><a class="ia-btn" href="#" title="Kreatifi düzenle"><i class="fa-solid fa-pen" aria-hidden="true"></i></a></div>'; o = L0.firstChild; } }
    if (!o) return;
    var K = o.parentNode, tablo = o.matches('tr'), kalip = o.cloneNode(true); while (K.firstChild) K.removeChild(K.firstChild);
    x.kreatif.forEach(function(k){
      var r = kalip.cloneNode(true), a = r.matches('a') ? r : $('a', r), b = $('b', r), yer = [k.kod, k.alan === k.kod ? '' : k.alan].filter(Boolean).join(' · '); a.setAttribute('href', YOL + k.href); b.textContent = k.ad;
      if (tablo) { var h = $$('td', r); $('span', h[1]).textContent = k.alan || k.kod || '—'; $('span', h[2]).textContent = k.olcu || '—'; var p = $('span', h[3]); p.textContent = k.durum[0]; p.className = 'pstat ' + k.durum[1]; }
      else { var y = b.nextElementSibling, t = $('.act-tag .pstat', r); y.textContent = t ? yer : yer + ' · ' + k.durum[0]; if (t) { t.textContent = k.durum[0]; t.className = 'pstat ' + k.durum[1]; } if (a !== r) { a.setAttribute('aria-label', 'Kreatifi düzenle: ' + k.ad); } }
      K.appendChild(r);
    });
    var not = x.kreatif.length ? x.kreatifSayi > x.kreatif.length ? 'Kampanyada ' + x.kreatifSayi + ' kreatif var; kaydı olan ' + x.kreatif.length + ' tanesi listelendi.' : '' : x.kreatifSayi ? 'Kampanyada ' + x.kreatifSayi + ' kreatif var; ayrıntısı bu kayıtta yok.' : 'Bu kampanyada kreatif yok.';
    if (not) (tablo ? K.closest('table').parentNode : K).insertAdjacentHTML('afterend', '<p class="fhint" data-rk-kreatif-not>' + esc(not) + '</p>'); if (!x.kreatif.length) (tablo ? K.closest('table').parentNode : K).hidden = true;
    $$('a[href*="kampanya=' + VARS + '"]').forEach(function(a){ a.setAttribute('href', a.getAttribute('href').replace('kampanya=' + VARS, 'kampanya=' + encodeURIComponent(x.id))); });
  }
  if (x.id === VARS) { if (x.kreatif.length && $('.act-list a.act-row[href$="kreatif.html"]')) kreatifler(); return; } /* sayfadaki hazır kayıt */

  /* ---------- künye ---------- */
  var demo = /demo/i.test(x.id + x.kod), ad = x.ad || '', son = document.title.split(' · ').pop();
  document.title = (ad || x.firma) + ' · ' + son;
  yaz(al('hedef-url', 'hedef_url'), ortak(x.kreatif.map(function(k){ return k.hedef; }))); ['alt-metin', 'alternatif-metin', 'alt_metin', 'anlasma_notu', 'gosterim-limiti', 'gosterim_hedefi'].forEach(function(a){ yaz(al(a), ''); });
  var vs = al('reklam-veren', 'veren', 'reklam_veren_id'), vb = secenek(vs, x.firma);
  if (vs && !vb) { vb = document.createElement('button'); vb.type = 'button'; vb.setAttribute('data-deger', kucuk(x.firma).replace(/[^a-z0-9çğıöşü]+/g, '-')); vb.setAttribute('data-ad', x.firma); vb.textContent = x.firma; $('.kb-secim-liste', vs).appendChild(vb); }
  sec(vs, vb);
  kreatifler(); if (GASTRO) return; /* Gastro künyesi ve rezervasyonları sayfadaki betikten dolar */
  var alt = $('.ph-sub'); if (alt) alt.textContent = [ad, x.kod, x.firma === ad ? '' : x.firma, demo && !/demo/i.test(ad) ? 'Demo' : ''].filter(Boolean).join(' · ');
  yaz(al('kampanya-adi', 'ad'), ad); yaz(al('kampanya-no'), x.kod);
  var t = String(x.tarih || '').split(' – '); [['baslangic', 'baslangic_at', t[0]], ['bitis', 'bitis_at', t[1]]].forEach(function(g){ var e = al(g[0], g[1]); if (e) e.setAttribute('data-deger', iso(g[2])); });
  sec(al('paket'), secenek(al('paket'), kun('Paket'))); var ai = al('alan_id'), kk = ortak(x.kreatif.map(function(k){ return k.kod; })); sec(ai, secenek(ai, kun('Reklam alanı')) || (ai && kk && $('.kb-secim-liste button[data-deger="' + kk + '"]', ai)) || null);
  var ds = al('durum'); sec(ds, secenek(ds, x.durum && x.durum[0])); $$('[data-rk-durum-rozet]').forEach(function(r){ r.textContent = x.durum ? x.durum[0] : '—'; r.className = 'pstat ' + (x.durum ? x.durum[1] : 'off'); });
  sec(al('cihaz'), secenek(al('cihaz'), kun('Cihaz').replace(/ \(.*/, '').replace(/^(Masaüstü|Mobil)$/, 'Yalnız $1')) || secenek(al('cihaz'), kun('Cihaz').replace(/ \(.*/, '')));
  sec(al('kitle'), null); sec(al('konum'), secenek(al('konum'), ortak(x.alan.map(function(a){ return a.konum; }))));
  yaz(al('yerlesim-payi'), ortak(x.alan.map(function(a){ return a.pay; }))); ['tiklama-limiti', 'kisi-basi-gunluk-gosterim', 'onay-notu'].forEach(function(a){ yaz(al(a), ''); }); yaz(al('onaylayan'), kun('Onay'));

  /* ---------- Fit: alanlar tek kutuda ---------- */
  var kap = al('alanlar');
  if (kap) { var h = []; try { h = JSON.parse(kap.getAttribute('data-havuz')); } catch (e) {} var d = [];
    x.alan.forEach(function(a){ var v = h.filter(function(y){ return y.split(' · ').pop() === a.kod; })[0]; if (!v) { v = a.ad.replace(' · ', ' / ') + ' · ' + a.kod; h.push(v); } if (d.indexOf(v) < 0) d.push(v); });
    kap.setAttribute('data-havuz', JSON.stringify(h)); kap.setAttribute('data-deger', d.join('|')); }

  /* ---------- performans ---------- */
  var ol = x.olcum || kun('Ölçülen gösterim').replace(' tıklama', '').split(' · ');
  $$('.kb-degerler > div').forEach(function(r){ var n = tz($('dt', r).textContent), dd = $('dd', r), g = +String(ol[0] || '').replace(/\./g, ''), k = +String(ol[1] || '').replace(/\./g, '');
    if (n === 'Gösterim') dd.textContent = ol[0] || '—'; else if (n === 'Tıklama') dd.textContent = ol[1] || '—'; else if (n === 'Oran') dd.textContent = g && ol[1] ? '%' + (k / g * 100).toFixed(2).replace('.', ',') : '—'; else if (n === 'Sayım') r.hidden = !demo; });

  /* ---------- rezervasyon ve paket satırları (Gourmet, Diet) ---------- */
  var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  function gun(s, bitis){ s = tz(s); var m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(s), p = s.split(' '); if (m) return new Date(+m[3], +m[2] - 1, +m[1] + (bitis ? 1 : 0)); var a = AY.indexOf(p[0]); return a < 0 ? null : new Date(+p[1], a + (bitis ? 1 : 0), 1); }
  $$('[data-satir-form]').forEach(function(L){
    var T = document.getElementById(L.getAttribute('data-satir-form')), tb = $('tbody[data-satirlar]', L), rez = T && !!T.content.querySelector('[data-alan="alan"]'), ilk = $('tr[data-satir]', tb), or = $('template[data-satir-ornek]', L), kalip = ilk ? ilk.cloneNode(true) : or ? or.content.querySelector('tr').cloneNode(true) : null;
    while (tb.firstChild) tb.removeChild(tb.firstChild); if (!rez || !kalip) return;
    function bul(alan, f){ var s = T.content.querySelector('.kb-secim[data-alan="' + alan + '"]'); return s ? Array.prototype.filter.call(s.querySelectorAll('.kb-secim-liste button[data-deger]'), function(b){ return f(b.getAttribute('data-ad') || ''); })[0] || null : null; }
    x.alan.forEach(function(a, i){
      var r = kalip.cloneNode(true), p = a.donem.split(' – '), diet = !!bul('sure', function(v){ return /demo/i.test(v); }), bas = gun(diet && t[0] ? t[0] : p[0]), bit = gun(p[1], true), ay = bas && bit ? (bit.getFullYear() - bas.getFullYear()) * 12 + bit.getMonth() - bas.getMonth() : 0;
      var bt = !bas ? '' : diet ? t[0] || p[0] : AY[bas.getMonth()] + ' ' + bas.getFullYear(), st = ay === 12 ? '1 yıl' : ay ? ay + ' ay' : '';
      var H = { alan: [a.ad, bul('alan', function(v){ return kucuk(v) === kucuk(a.ad); }), ''], konum: [a.konum, bul('konum', function(v){ return v === a.konum || v.indexOf(a.konum + ' (') === 0; }), ''], durum: [a.durum[0], bul('durum', function(v){ return v === a.durum[0]; }), ''],
        sure: [st, diet ? bul('sure', function(v){ return /demo/i.test(v); }) : bul('sure', function(v){ return v === st; }), ''], baslangic: [bt, bul('baslangic', function(v){ return v === bt; }), diet ? bt.replace(/\./g, '-') : bas ? bas.getFullYear() + '-' + ('0' + (bas.getMonth() + 1)).slice(-2) : ''], pay: [a.pay ? '%' + a.pay : '', bul('pay', function(v){ return v === '%' + a.pay; }), a.pay || ''], kitle: ['', null, ''] };
      Array.prototype.slice.call(r.attributes).forEach(function(n){ if (/^data-deger-/.test(n.name)) r.setAttribute(n.name, ''); }); r.hidden = false; r.setAttribute('data-satir', 'rz' + (i + 1)); r.setAttribute('data-durum', 'aktif');
      Object.keys(H).forEach(function(k){ var v = H[k], g = v[1] ? v[1].getAttribute('data-ad') : v[0], c = $('[data-hucre="' + k + '"]', r); if (r.hasAttribute('data-deger-' + k) || v[1]) r.setAttribute('data-deger-' + k, v[1] ? v[1].getAttribute('data-deger') : v[2]); if (c) { c.textContent = g || '—'; if (c.hasAttribute('title')) c.setAttribute('title', g); } });
      var du = $('[data-hucre="durum"]', r); if (du) (du.matches('.pstat') ? du : du.closest('.pstat') || du).className = 'pstat ' + a.durum[1];
      r.setAttribute('data-baslik', a.ad); r.setAttribute('data-ara', [a.ad, a.konum, st, bt, a.pay ? '%' + a.pay : '', a.durum[0]].join(' ')); tb.appendChild(r);
    });
  });
})();
