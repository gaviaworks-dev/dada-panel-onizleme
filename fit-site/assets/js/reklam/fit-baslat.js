/* DadaFit reklam önizlemesi · başlatıcı (16 Ara 2026).
   fit-ortak.js her site sayfasında bu dosyayı yükler. Gourmet prototipinde prototip.js'in "Reklam önizlemesi" bloğu ve kabuktaki
   anahtar işaretlemesi neyse burada odur:
   1) Durum: localStorage `df-reklam` ('1' açık, '0' kapalı). Önizlemede varsayılan AÇIK (Beyar reklamları görmek istiyor);
      `?reklam=1` / `?reklam=0` seçimi yazar ve adresten düşer. Açıkken köke `rk-acik`.
   2) Kök öznitelikleri: data-kok (assets köküne göreli yol), data-yol (sayfa dosya adı, .html'siz). reklam.js bunlarla çalışır.
   3) Anahtar: başlıkta arama düğmesinin solunda, mobil çekmecede dil satırının üstünde (Gourmet'teki gibi). Canlıda yalnız reklam
      önizleme izni olan yöneticide basılır.
   4) İşaretler: reklamlı sayfalarda `<template data-rk-yer>` işaretleri ve hero işareti ([data-rk-hero]). Liste yerleşim.json'dan
      (araclar/reklam/reklam_veri.py aşağıdaki bloğu yeniden yazar). Şablon boyanmaz, yer tutmaz: kapalıyken sayfa birebir aynı.
   5) Çekirdek: assets/js/reklam/reklam.js (Gourmet çekirdeğinin Fit uyarlaması). Reklam dosyaları yalnız açıkken yüklenir. */
(function () {
  'use strict';
  if (window.dgReklam) { return; }
  var d = document, kok = d.documentElement;
  var ben = d.currentScript || d.querySelector('script[src*="reklam/fit-baslat.js"]');
  var KOK = ((ben && ben.getAttribute('src')) || '').replace(/assets\/js\/reklam\/fit-baslat\.js.*$/, '') || './';
  var yol = decodeURIComponent((location.pathname.split('/').pop() || 'index.html')).replace(/\.html?$/, '') || 'index';
  kok.dataset.kok = KOK;
  kok.dataset.yol = yol;

  /* ── 1 · Durum ── */
  var A = 'df-reklam', bellek = null;
  var oku = function () { try { var v = localStorage.getItem(A); return v === null ? bellek : v; } catch (e) { return bellek; } };
  var yaz = function (v) { bellek = v; try { localStorage.setItem(A, v); return true; } catch (e) { return false; } };
  var p = new URLSearchParams(location.search).get('reklam');
  if ((p === '1' || p === '0') && yaz(p) && window.history && history.replaceState) {
    var u = new URL(location.href); u.searchParams.delete('reklam');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  }
  window.dgReklam = {
    acik: function () { var v = oku(); return v === null ? true : v === '1'; },
    ayarla: function (on) {
      yaz(on ? '1' : '0');
      kok.classList.toggle('rk-acik', !!on);
      d.dispatchEvent(new CustomEvent('dg-reklam', { detail: !!on }));
    }
  };
  if (window.dgReklam.acik()) { kok.classList.add('rk-acik'); }

  /* Anahtar ve Fit uyarlamaları her sayfada (kanon reklam stilleri yalnız açıkken reklam.js'ten) */
  if (!d.querySelector('link[href*="assets/css/fit-reklam.css"]')) {
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = KOK + 'assets/css/fit-reklam.css'; d.head.appendChild(l);
  }

  /* ── 4 · İşaretler (ÜRETİLDİ: araclar/reklam/reklam_veri.py, kaynak yerlesim.json; elle düzenlemeyin) ── */
  /*<ISARETLER>*/
  var ISARET = {"anasayfa":{"yol":"^(dadafit-hub-v1|index)$","hero":".df-top","isaretler":[{"kod":"AS-T1","sec":"#vitrin","yer":"sonra","sar":true},{"kod":"AS-KOMBIN","sec":"#donem","yer":"sonra","sar":true},{"kod":"AS-INT","sec":"#rotalar","yer":"sonra","sar":true},{"kod":"AS-B1","sec":"#uygulama","yer":"once","sar":true}]},"egzersiz_kutuphanesi":{"yol":"^egzersiz-kutuphane-v1$","hero":".lib-top","isaretler":[{"kod":"EK-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"EK-T1","sec":"#libGrid","yer":"once"},{"kod":"EK-FILTER","sec":"#libEmpty","yer":"son"},{"kod":"EK-FEED","sec":"#libGrid","yer":"sonra","liste":"#libGrid"}]},"egzersiz_detayi":{"yol":"^egzersiz-detay-v1$","hero":".ed-top","isaretler":[{"kod":"ED-SB1","sec":".ed-alt","yer":"once","sar":true},{"kod":"ED-KOMBIN","sec":".ed-alt","yer":"sonra","sar":true},{"kod":"ED-END","sec":"#yorumlar","yer":"once","sar":true}]},"program_listesi":{"yol":"^program-liste-v1$","hero":".lib-top","isaretler":[{"kod":"PL-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"PL-T1","sec":"#libGrid","yer":"once"},{"kod":"PL-FEED","sec":"#libGrid","yer":"sonra","liste":"#libGrid"}]},"program_detayi":{"yol":"^program-detay-v1$","hero":".pd-hero","isaretler":[{"kod":"PD-SB1","sec":"#genel-bakis","yer":"sonra","sar":true},{"kod":"PD-INT","sec":"#hafta-plani","yer":"sonra","sar":true},{"kod":"PD-END","sec":"#yorumlar","yer":"once","sar":true}]},"challenge_merkezi":{"yol":"^challenge-merkezi-v1$","hero":".lib-top","isaretler":[{"kod":"CM-HERO","sec":".lib-top h1","yer":"sonra"},{"kod":"CM-T1","sec":"#cmGrid","yer":"once"},{"kod":"CM-FEED","sec":"#cmGrid","yer":"sonra","liste":"#cmGrid"}]},"salonlar":{"yol":"^salonlar-v1$","hero":".ke-top","isaretler":[{"kod":"SL-HERO","sec":".ke-top h1","yer":"sonra"},{"kod":"SL-T1","sec":"#paneSalon","yer":"ilk"}]},"rotalar":{"yol":"^rotalar-v1$","hero":".ke-top","isaretler":[{"kod":"RT-HERO","sec":".ke-top h1","yer":"sonra"},{"kod":"RT-INT","sec":"#ksPane","yer":"ilk"}]},"antrenorler":{"yol":"^antrenorler-v1$","hero":".lib-top","isaretler":[{"kod":"AN-T1","sec":".lib-body .wrap","yer":"ilk"},{"kod":"AN-KOMBIN","sec":".lib-body","yer":"sonra","sar":true}]}};
  /*</ISARETLER>*/

  function sayfaIsaret() {
    for (var k in ISARET) { if (new RegExp(ISARET[k].yol).test(yol)) { return ISARET[k]; } }
    return null;
  }
  function isaretKoy(s) {
    if (!s) { return; }
    if (s.hero) { var h = d.querySelector(s.hero); if (h) { h.setAttribute('data-rk-hero', ''); } }
    s.isaretler.forEach(function (i) {
      var hedef = d.querySelector(i.sec);
      if (!hedef || d.querySelector('template[data-rk-yer="' + i.kod + '"]')) { return; }
      var t = d.createElement('template');
      t.setAttribute('data-rk-yer', i.kod);
      if (i.sar) { t.setAttribute('data-rk-sar', ''); }
      if (i.liste) { t.setAttribute('data-rk-liste', i.liste); }
      if (i.sutun) { t.setAttribute('data-rk-sutun', i.sutun); }
      if (i.satir) { t.setAttribute('data-rk-satir', i.satir); }
      if (i.yer === 'once') { hedef.before(t); }
      else if (i.yer === 'ilk') { hedef.insertBefore(t, hedef.firstChild); }
      else if (i.yer === 'son') { hedef.appendChild(t); }
      else { hedef.after(t); }
      /* Şablon, yerleşince ÖNÜNE basılır: "ilk" konumda reklam kabın en başına düşer */
    });
  }

  /* ── 3 · Anahtar ── */
  var BAS = '<label class="anahtar rk-anahtar rk-anahtar-bas" title="Reklam önizlemesi"><input type="checkbox" role="switch" data-rk-anahtar aria-label="Reklamlar"><span class="anahtar-ray" aria-hidden="true"></span><span class="rk-anahtar-ad" aria-hidden="true">Reklamlar</span></label>';
  var CEK = '<label class="anahtar rk-anahtar rk-cekmece-anahtar"><span class="rk-cekmece-ad"><i class="fa-solid fa-rectangle-ad" aria-hidden="true"></i> Reklamlar</span><input type="checkbox" role="switch" data-rk-anahtar aria-label="Reklamlar"><span class="anahtar-ray" aria-hidden="true"></span></label>';
  function anahtarKoy() {
    var ha = d.querySelector('.header .head-actions');
    if (ha && !ha.querySelector('[data-rk-anahtar]')) { ha.insertAdjacentHTML('afterbegin', BAS); }
    var df = d.querySelector('.drawer .drawer-foot');
    if (df && !df.querySelector('[data-rk-anahtar]')) {
      var dil = df.querySelector('.drawer-lang');
      if (dil) { dil.insertAdjacentHTML('beforebegin', CEK); } else { df.insertAdjacentHTML('beforeend', CEK); }
    }
    return !!ha;
  }

  /* Örnek bağ (hedefi olmayan kreatif) bildirimi: reklam.js `#keToast`u kullanır; Fit'te yoksa bir kez kurulur */
  function bildirimKur() {
    if (d.getElementById('keToast')) { return; }
    d.body.insertAdjacentHTML('beforeend', '<div class="rk-fit-bildirim" id="keToast" role="status" aria-live="polite"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span id="keToastMsg"></span></div>');
  }

  /* ── 5 · Çekirdek ── */
  function cekirdek() {
    if (d.querySelector('script[src*="assets/js/reklam/reklam.js"]')) { return; }
    var s = d.createElement('script'); s.src = KOK + 'assets/js/reklam/reklam.js'; d.body.appendChild(s);
  }

  /* Başlık fit-shell.js ile basılır: hazır olana dek kısa aralıkla bakılır (en çok 3 sn), sonra işaret + çekirdek */
  function kur() {
    var deneme = 0;
    (function bekle() {
      if (anahtarKoy() || ++deneme > 30) {
        isaretKoy(sayfaIsaret());
        bildirimKur();
        cekirdek();
        return;
      }
      setTimeout(bekle, 100);
    })();
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', kur); } else { kur(); }
})();
