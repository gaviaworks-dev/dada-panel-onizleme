/* ============================================================================
   ORTAK BİLEŞEN · tarih-saat seçici (.kb-tarih-sec)
   DadaFit, DadaGourmet ve DadaGourmet panellerinde birebir aynı kullanılır.
   Kaynak: Dada Haber panel prototipi (cekirdek/js/form.js · "tarih-saat seçici").
   Davranış ve görünüm oradaki seçiciyle aynıdır; üstüne yalnız tarih ve yalnız saat
   kipleri, alan değeri (el.value) ve dakika adımı eklendi.

   YÜKLEME SIRASI (önemli): bilesen.js'ten SONRA, form.js'ten ÖNCE.
     <script src="…/cekirdek/js/bilesen.js"></script>
     <script src="…/cekirdek/js/tarih-sec.js"></script>
     <script src="…/cekirdek/js/form.js"></script>
   form.js'teki eski kurucu, menüyü bu dosya zaten taşıdığı için bu öğelere dokunmaz.
   Görünüm: cekirdek/css/tarih-sec.css (bilesen.css'ten sonra).

   BİÇİM
   <div class="kb-tarih-sec" [data-saatsiz | data-yalniz-saat] data-deger="…" [data-alan-id] [data-zorunlu]>
     <button type="button" class="kb-tarih-btn" id="X" data-acilir="Xm" aria-expanded="false" aria-haspopup="dialog">
       <i class="fa-solid fa-calendar-days" aria-hidden="true"></i><span class="kt-deger"></span></button>
     <div class="pnl-menu kb-tarih-menu" id="Xm" role="dialog" aria-label="…"></div>
   </div>

   KİPLER                 data-deger            el.value             düğmede
   tarih + saat (varsayılan)  2026-11-23 14.05   2026-11-23T14:05     23.11.2026 14.05
   data-saatsiz           2026-11-23            2026-11-23           23.11.2026
   data-yalniz-saat       14.05                 14:05                14.05

   SEÇENEKLER
   data-enaz="bugun"      geçmiş günler seçilemez
   data-dakika-adim="15"  −/+ dakika adımı (varsayılan 5)
   data-bos="…"           boşken düğmede yazan metin
   data-not="…"           özet satırının altındaki not (varsayılan: Türkiye saati)
   data-hizli="0"         hızlı seçim çiplerini gizler
   data-hizli-saat="08.00,12.00"  yalnız saat kipinde çipler
   data-vazgec            Temizle yerine Vazgeç (boş bırakılamayan alan)
   data-yeni-bos          "yeni kayıt" ekranında boş açılır (form.js)

   DIŞARIDAN
   el.value = "2026-11-23" | "14:05" | ""   (görünüm güncellenir, olay atılmaz)
   el.kbAyarla({ y, a, g, h, m })             (a: 0–11; tarih aralığı hazır seçimleri)
   el.dataset.secili                          "YYYY-MM-DD" (tarihli kiplerde)
   data-deger değişirse yeniden okunur.

   OLAYLAR (kabarcıklı)   Uygula → input, change, kb-tarih · Temizle → input, change
   ============================================================================ */
(function(){
  if(!window.kbKurucu) return;
  var AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUNLER = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  var iki = function(n){ return (n < 10 ? '0' : '') + n; };
  var esc = function(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  /* "bugün": gerçek İstanbul saati (EK9; erken.js kbSimdi) — form.js ve alan.js (tarih aralığı) ile aynı an; açılışta tazelenir */
  var BUGUN = (window.kbSimdi ? window.kbSimdi() : (function(){ var n = new Date(); return { y:n.getFullYear(), a:n.getMonth(), g:n.getDate(), h:n.getHours(), m:n.getMinutes() }; })());

  function coz(v, kip){
    var d; v = String(v || '').trim();
    if(!v) return null;
    if(kip === 'saat'){
      d = v.match(/(?:^|[T\s])(\d{1,2})[.:](\d{2})$/);
      return d ? { y:BUGUN.y, a:BUGUN.a, g:BUGUN.g, h:Math.min(23, +d[1]), m:Math.min(59, +d[2]) } : null;
    }
    if((d = v.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/))) return { y:+d[3], a:+d[2] - 1, g:+d[1], h:0, m:0 };
    d = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s]+(\d{1,2})[.:](\d{2}))?/);
    return d ? { y:+d[1], a:+d[2] - 1, g:+d[3], h:+(d[4] || 0), m:+(d[5] || 0) } : null;
  }

  window.kbKurucu('.kb-tarih-sec:not([data-donem])', function(kt){
    var btn = kt.querySelector('.kb-tarih-btn'), menu = kt.querySelector('.kb-tarih-menu'), yazi = kt.querySelector('.kt-deger');
    if(!btn || !menu || !yazi) return;
    (window.kbMenuTasi ? window.kbMenuTasi(menu, kt, btn) : document.body.appendChild(menu));  /* EK12 K3/15 sahibine bağlı · kökte açılır: hiçbir kapsayıcı konumunu ya da kırpmasını bozmaz */
    var kip = kt.hasAttribute('data-yalniz-saat') ? 'saat' : (kt.hasAttribute('data-saatsiz') ? 'tarih' : 'tarih-saat');
    var saatli = kip !== 'tarih', takvimli = kip !== 'saat';
    var adim = Math.max(1, Math.min(30, parseInt(kt.dataset.dakikaAdim, 10) || 5));
    var enAz = kt.dataset.enaz === 'bugun';
    var sec = coz(kt.dataset.deger, kip), tas = null, gor = null, gorunum = 'gun';
    menu.classList.add('kt-kip-' + kip);

    function saatMetni(s){ return iki(s.h) + '.' + iki(s.m); }
    function metin(s){
      if(kip === 'saat') return saatMetni(s);
      var g = iki(s.g) + '.' + iki(s.a + 1) + '.' + s.y;
      return kip === 'tarih' ? g : g + ' ' + saatMetni(s);
    }
    function ozet(s){
      if(kip === 'saat') return 'Saat ' + saatMetni(s);
      var g = GUNLER[new Date(s.y, s.a, s.g).getDay()] + ', ' + s.g + ' ' + AYLAR[s.a] + ' ' + s.y;
      return kip === 'tarih' ? g : g + ' · ' + saatMetni(s);
    }
    function deger(s, ayrac){  /* ayrac: el.value için ':' ve 'T', data-deger için '.' ve ' ' */
      if(!s) return '';
      var t = iki(s.h) + (ayrac ? ':' : '.') + iki(s.m), g = s.y + '-' + iki(s.a + 1) + '-' + iki(s.g);
      return kip === 'saat' ? t : (kip === 'tarih' ? g : g + (ayrac ? 'T' : ' ') + t);
    }
    function bosMetin(){ return kt.dataset.bos || (kip === 'saat' ? 'Saat seçin' : (kip === 'tarih' ? 'Tarih seçin' : 'Tarih ve saat seçin')); }
    function yaz(){
      if(!sec) yazi.innerHTML = '<span class="kt-bos">' + esc(bosMetin()) + '</span>';
      else yazi.textContent = metin(sec);
      kt.dataset.secili = sec && takvimli ? sec.y + '-' + iki(sec.a + 1) + '-' + iki(sec.g) : '';
      kt.classList.toggle('is-dolu', !!sec);
    }
    function sakla(){ var v = deger(sec); if((kt.dataset.deger || '') !== v) kt.dataset.deger = v; }
    function olay(uygula){
      kt.dispatchEvent(new Event('input', { bubbles:true }));
      kt.dispatchEvent(new Event('change', { bubbles:true }));
      if(uygula) kt.dispatchEvent(new CustomEvent('kb-tarih', { bubbles:true }));
    }

    /* dışarıdan değer verme */
    kt.kbAyarla = function(s){ sec = s ? { y:s.y, a:s.a, g:s.g, h:s.h || 0, m:s.m || 0 } : null; yaz(); sakla(); };
    try {
      Object.defineProperty(kt, 'value', { configurable:true,
        get: function(){ return deger(sec, true); },
        set: function(v){ sec = coz(v, kip); yaz(); sakla(); } });
    } catch(e){}
    /* data-deger dışarıdan değişirse (ör. "yeni kayıt" boşaltması) yeniden okunur */
    if(window.MutationObserver) new MutationObserver(function(){
      if((kt.dataset.deger || '') === deger(sec)) return;
      sec = coz(kt.dataset.deger, kip); yaz();
    }).observe(kt, { attributes:true, attributeFilter:['data-deger'] });

    function gecmis(y, a, g){ return enAz && (y < BUGUN.y || (y === BUGUN.y && (a < BUGUN.a || (a === BUGUN.a && g < BUGUN.g)))); }
    function yuvarla(m){ return Math.min(60 - adim, Math.round(m / adim) * adim); }

    function hizliHtml(){
      if(kt.dataset.hizli === '0' || kt.closest('.kb-aralik')) return '';  /* tarih aralığının kendi hazır seçimleri var */
      var l;
      if(kip === 'tarih-saat') l = [['g', '0,s,s', 'Şimdi'], ['g', '0,19,0', 'Bu Akşam 19.00'], ['g', '1,8,0', 'Yarın 08.00'], ['g', '1,12,0', 'Yarın 12.00']];
      else if(kip === 'tarih') l = [['t', '0', 'Bugün'], ['t', '1', 'Yarın'], ['t', '7', '1 Hafta Sonra'], ['a', '1', '1 Ay Sonra']];
      else l = (kt.dataset.hizliSaat || '08.00,12.00,17.00,21.00').split(',').map(function(x){ x = x.trim(); return ['s', x, x]; });
      return '<div class="kt-hizli-ust" role="group" aria-label="Hızlı seçim">' + l.map(function(x){
        return '<button type="button" data-hizli="' + x[0] + ':' + esc(x[1]) + '">' + esc(x[2]) + '</button>';
      }).join('') + '</div>';
    }
    /* başlıktaki ay ve yıla basınca: önce yıl, sonra ay seçilir; uzak tarihe ay ay gidilmez */
    function yilAyHtml(){
      var yil = gorunum === 'yil', bas = gor.y - 5, h = '<div class="kt-govde"><div class="kt-ay"><button type="button" data-kt="geri" aria-label="' + (yil ? 'Önceki yıllar' : 'Önceki yıl') + '"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button><b>' + (yil ? bas + '–' + (bas + 11) : gor.y) + '</b><button type="button" data-kt="ileri" aria-label="' + (yil ? 'Sonraki yıllar' : 'Sonraki yıl') + '"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button></div>';
      if(yil){ h += '<div class="kt-gunler kt-donem-yil">'; for(var y = bas; y < bas + 12; y++) h += '<button type="button" data-yil="' + y + '"' + (tas.y === y ? ' class="is-sec"' : y === BUGUN.y ? ' class="is-bugun"' : '') + '>' + y + '</button>'; }
      else { h += '<div class="kt-gunler kt-donem-ay">'; AYLAR.forEach(function(ad, i){ h += '<button type="button" data-ay="' + i + '"' + (tas.y === gor.y && tas.a === i ? ' class="is-sec"' : '') + '>' + ad + '</button>'; }); }
      return h + '</div></div>';
    }
    function takvimHtml(){
      if(gorunum !== 'gun') return yilAyHtml();
      var ilk = new Date(gor.y, gor.a, 1), bas = (ilk.getDay() + 6) % 7, gun = new Date(gor.y, gor.a + 1, 0).getDate();
      var h = '<div class="kt-govde"><div class="kt-ay"><button type="button" data-kt="geri" aria-label="Önceki ay"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button><button type="button" class="kt-baslik" data-kt="yil" aria-label="Ay ve yıl seç"><b>' + AYLAR[gor.a] + ' ' + gor.y + '</b><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button><button type="button" data-kt="ileri" aria-label="Sonraki ay"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button></div><div class="kt-gunler">';
      ['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].forEach(function(x){ h += '<span class="kt-bas">' + x + '</span>'; });
      for(var i = 0; i < bas; i++) h += '<span></span>';
      for(var g = 1; g <= gun; g++){
        var c = (gor.y === BUGUN.y && gor.a === BUGUN.a && g === BUGUN.g ? ' is-bugun' : '') + (tas.y === gor.y && tas.a === gor.a && tas.g === g ? ' is-sec' : '');
        h += '<button type="button" class="' + c.trim() + '" data-gun="' + g + '"' + (gecmis(gor.y, gor.a, g) ? ' disabled' : '') + ' aria-label="' + g + ' ' + AYLAR[gor.a] + '"' + (c.indexOf('is-sec') > -1 ? ' aria-pressed="true"' : '') + '>' + g + '</button>';
      }
      return h + '</div></div>';
    }
    function saatHtml(){
      return '<div class="kt-saat"><span>Saat</span>'
        + '<div class="kt-adim"><button type="button" data-adim="h,-1" aria-label="Saati azalt"><i class="fa-solid fa-minus" aria-hidden="true"></i></button><input inputmode="numeric" maxlength="2" data-kt-alan="h" aria-label="Saat" value="' + iki(tas.h) + '"><button type="button" data-adim="h,1" aria-label="Saati artır"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div>'
        + '<span class="kt-iki-nokta">.</span>'
        + '<div class="kt-adim"><button type="button" data-adim="m,-' + adim + '" aria-label="Dakikayı azalt"><i class="fa-solid fa-minus" aria-hidden="true"></i></button><input inputmode="numeric" maxlength="2" data-kt-alan="m" aria-label="Dakika" value="' + iki(tas.m) + '"><button type="button" data-adim="m,' + adim + '" aria-label="Dakikayı artır"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div>';
    }
    function ciz(){
      var h = hizliHtml() + (takvimli ? takvimHtml() : '') + (saatli ? saatHtml() : '');
      h += '<div class="kt-alt"><span class="kt-ozet">' + ozet(tas) + '<small>' + esc(kt.dataset.not || 'Türkiye saati') + '</small></span>'
        + (kt.hasAttribute('data-vazgec') ? '<button type="button" class="btn btn-ghost btn-sm" data-kt="vazgec">Vazgeç</button>' : '<button type="button" class="btn btn-ghost btn-sm" data-kt="temizle">Temizle</button>')
        + '<button type="button" class="btn btn-acc btn-sm" data-kt="tamam">Uygula</button></div>';
      menu.innerHTML = h;
    }
    function ozetYaz(){ var o = menu.querySelector('.kt-ozet'); if(o) o.firstChild.nodeValue = ozet(tas); }
    function kapat(){ if(btn.getAttribute('aria-expanded') === 'true') btn.click(); }

    window.addEventListener('scroll', function(e){ if(menu.classList.contains('open') && (!window.kbAcilirKaydir || window.kbAcilirKaydir(e, menu, btn))) kapat(); }, true); /* kaydırmada kapanmaz, düğmeyi izler */
    btn.addEventListener('click', function(){ setTimeout(function(){
      if(!menu.classList.contains('open')) return;
      if(window.kbSimdi) BUGUN = window.kbSimdi(); /* açılışta tazele: sayfa uzun açık kaldıysa "bugün" ve "Şimdi" doğru kalsın */
      tas = sec ? { y:sec.y, a:sec.a, g:sec.g, h:sec.h, m:sec.m } : { y:BUGUN.y, a:BUGUN.a, g:BUGUN.g, h:BUGUN.h, m:(kip === 'saat' ? yuvarla(BUGUN.m) : BUGUN.m) };
      gor = { y:tas.y, a:tas.a }; gorunum = 'gun'; ciz();
      /* her zaman ekranın içinde: önce düğmenin altı, sığmazsa üstü, o da sığmazsa ekrana sığacak en yakın yer */
      var b0 = btn.getBoundingClientRect();
      menu.style.position = 'fixed'; menu.style.top = (b0.bottom + 8) + 'px'; menu.style.left = b0.left + 'px'; menu.style.bottom = 'auto'; menu.style.right = 'auto';
      menu._kbTetik = btn; if(window.kbAcilirSigdir) window.kbAcilirSigdir(menu, btn); /* ortak kural: görünür alanda, üst bar ve kaydet çubuğuna binmez, sağa sığmazsa sola */
    }, 0); });

    menu.addEventListener('input', function(e){
      var a = e.target.getAttribute('data-kt-alan'); if(!a) return; e.stopPropagation();
      var v = parseInt(e.target.value.replace(/\D/g, ''), 10); if(isNaN(v)) return;
      tas[a] = Math.max(0, Math.min(a === 'h' ? 23 : 59, v)); ozetYaz();
    });
    menu.addEventListener('click', function(e){
      e.stopPropagation();
      var b = e.target.closest('button'); if(!b) return;
      if(b.dataset.kt === 'yil'){ gorunum = 'yil'; ciz(); }
      else if(b.dataset.yil){ gor.y = +b.dataset.yil; gorunum = 'ay'; ciz(); }
      else if(b.dataset.ay){ gor.a = +b.dataset.ay; gorunum = 'gun'; ciz(); }
      else if(gorunum !== 'gun' && (b.dataset.kt === 'geri' || b.dataset.kt === 'ileri')){ gor.y += (b.dataset.kt === 'geri' ? -1 : 1) * (gorunum === 'yil' ? 12 : 1); ciz(); }
      else if(b.dataset.kt === 'geri'){ gor.a--; if(gor.a < 0){ gor.a = 11; gor.y--; } ciz(); }
      else if(b.dataset.kt === 'ileri'){ gor.a++; if(gor.a > 11){ gor.a = 0; gor.y++; } ciz(); }
      else if(b.dataset.gun){ tas.y = gor.y; tas.a = gor.a; tas.g = +b.dataset.gun; ciz(); }
      else if(b.dataset.adim){
        var p = b.dataset.adim.split(','), k = p[0], s = +p[1];
        if(k === 'h') tas.h = (tas.h + s + 24) % 24; else tas.m = (yuvarla(tas.m) + s + 60) % 60;
        var inp = menu.querySelector('[data-kt-alan="' + k + '"]'); if(inp) inp.value = iki(tas[k]); ozetYaz();
      }
      else if(b.dataset.hizli){
        var tur = b.dataset.hizli.slice(0, 1), q = b.dataset.hizli.slice(2), dt;
        if(tur === 'g'){ q = q.split(',').map(Number); if(isNaN(q[1])){ q[1] = BUGUN.h; q[2] = BUGUN.m; } /* "Şimdi": gerçek saat */ dt = new Date(BUGUN.y, BUGUN.a, BUGUN.g + q[0]); tas = { y:dt.getFullYear(), a:dt.getMonth(), g:dt.getDate(), h:q[1], m:q[2] }; }
        else if(tur === 't'){ dt = new Date(BUGUN.y, BUGUN.a, BUGUN.g + (+q)); tas = { y:dt.getFullYear(), a:dt.getMonth(), g:dt.getDate(), h:0, m:0 }; }
        else if(tur === 'a'){ dt = new Date(BUGUN.y, BUGUN.a + (+q), BUGUN.g); tas = { y:dt.getFullYear(), a:dt.getMonth(), g:dt.getDate(), h:0, m:0 }; }
        else { var sm = coz(q, 'saat'); if(sm){ tas.h = sm.h; tas.m = sm.m; } }
        gor = { y:tas.y, a:tas.a }; gorunum = 'gun'; ciz();
        var hb = menu.querySelector('[data-hizli="' + b.dataset.hizli + '"]'); if(hb) hb.setAttribute('aria-pressed', 'true');
      }
      else if(b.dataset.kt === 'vazgec'){ kapat(); }
      else if(b.dataset.kt === 'temizle'){ sec = null; yaz(); sakla(); kapat(); olay(false); }
      else if(b.dataset.kt === 'tamam'){ sec = tas; yaz(); sakla(); kapat(); olay(true); }
    });
    yaz();
  });
})();
