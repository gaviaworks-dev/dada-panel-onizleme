/* DadaFit · üyenin antrenörüyle mesajları. Sohbet ekranının kendisi ortak bileşendir (assets/js/mesaj.js + assets/css/mesaj.css;
   kaynak: ortak-v3, burada elle değiştirilmez). Bu dosya yalnız bileşeni sayfaya yerleştirir ve okunmamış rozetini basar.
     [data-fit-sohbet]   → sohbet ekranı          [data-mesaj-say]   → okunmamış mesaj sayısı
   mesaj.js'ten ÖNCE yüklenir. ÖNİZLEME: mesaj ve dosyalar yalnız bu tarayıcıda durur. */
(function () {
  'use strict';
  var BEN = 'zeynep-arslan', AD = 'Zeynep Arslan';
  /* örnek yazışma: antrenör panelindeki aynı danışanla birebir aynı */
  var VERI = { kisiler: [{ id: BEN, ad: 'Selin Aksoy', alt: 'Antrenörün', mesajlar: [
    { yon: 'danisan', tarih: '2026-12-10T19:05:00', id: 'ornek-kettlebell-deadlift', ek: { tur: 'video', ad: 'kettlebell-deadlift.mp4', sure: 31, kapak: 'assets/img/fit-kapak.svg', etiket: 'form-videosu', egzersiz: 'Kettlebell Deadlift', bilgi: '5 tekrar · yandan çekim' } },
    { yon: 'uzman', tarih: '2026-12-13T18:20:00', metin: '3. hafta programın hazır; yüklenmeyi biraz artırdım.' },
    { yon: 'danisan', tarih: '2026-12-14T08:30:00', metin: 'Check-in formunu doldurdum. Bel bölgesinde hafif gerginlik var.' }
  ] }] };
  /* Eski köşe sohbetinde (dm_fit_mesaj_v1) yazılmış konuşma kaybolmaz: Selin Aksoy'la olan bu yazışmanın başına eklenir,
     başka antrenörlerle olanlar sohbetin altında okunur. Eski kayıt silinmez, değiştirilmez. */
  var ONCEKI = [], ESKI_ORNEK = [   /* eski sohbetin hep görünen açılış yazışması */
    { id: 'eski-ornek-1', yon: 'uzman', tarih: '2026-08-27T06:12:00.000Z', metin: 'Merhaba! Randevunu aldım. İlk seanstan önce iki şeyi bilmem gerekiyor: son altı ayda bir sakatlık yaşadın mı ve haftada kaç gün ayırabilirsin?' },
    { id: 'eski-ornek-2', yon: 'danisan', tarih: '2026-08-27T06:41:00.000Z', metin: 'Sakatlık yok. Haftada üç gün ayırabilirim, akşamları daha uygun.' },
    { id: 'eski-ornek-3', yon: 'uzman', tarih: '2026-08-27T07:05:00.000Z', metin: 'Üç gün yeter. İlk seansta hareket taraması yapacağız, spor ayakkabı ve su yanında olsun.' }
  ];
  (function () {
    var d = null; try { d = JSON.parse(localStorage.getItem('dm_fit_mesaj_v1')); } catch (e) {}
    var S = d && typeof d.sohbetler === 'object' && d.sohbetler || {};
    Object.keys(S).forEach(function (slug) {
      var c = S[slug], l = (c && Array.isArray(c.mesajlar) ? c.mesajlar : []).filter(function (m) { return m && (m.yon === 'uye' || m.yon === 'antrenor') && !isNaN(new Date(m.tarih)) && (m.metin || m.ek); }).map(function (m, i) {
        return { id: 'eski-' + slug + '-' + (m.id || i), yon: m.yon === 'uye' ? 'danisan' : 'uzman', tarih: m.tarih, metin: String(m.metin || ''), ek: m.ek && m.ek.ad ? { tur: 'dosya', ad: String(m.ek.ad), boyut: +m.ek.boyut || 0 } : undefined };
      });
      if (!l.length) return;
      if (slug === 'selin-aksoy') VERI.kisiler[0].mesajlar = ESKI_ORNEK.concat(l, VERI.kisiler[0].mesajlar); else ONCEKI.push({ ad: String(c.antrenor || slug), l: l });
    });
  })();
  function kac(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function oncekiler() {
    return ONCEKI.map(function (k) {
      return '<details class="kutu fit-sohbet-eski"><summary>' + kac(k.ad) + ' ile eski yazışman</summary><ul class="satirlar">' + k.l.map(function (m) {
        return '<li class="satir"><div><b>' + (m.yon === 'danisan' ? 'Sen' : kac(k.ad)) + ' · ' + new Date(m.tarih).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b><span>' + kac(m.metin) + (m.ek ? (m.metin ? ' · ' : '') + kac(m.ek.ad) : '') + '</span></div></li>'; }).join('') + '</ul></details>'; }).join('');
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-fit-sohbet]'), function (k) {
    if (!document.body.classList.contains('is-auth')) {
      k.innerHTML = '<div class="lib-empty show"><div class="ico"><i class="fa-solid fa-lock" aria-hidden="true"></i></div><h3>Mesajlarını görmek için giriş yap</h3><p>Antrenörünle yazışmaların hesabında durur.</p><a class="btn btn-fit" href="fit-giris.html?return=mesajlarim-v1.html">Giriş Yap</a></div>';
      return;
    }
    var m = document.createElement('div'), v = document.createElement('script');
    m.className = 'mj'; m.setAttribute('data-mesaj', ''); m.setAttribute('data-taraf', 'danisan'); m.setAttribute('data-marka', 'fit'); m.setAttribute('data-danisan', BEN); m.setAttribute('data-danisan-ad', AD);
    v.type = 'application/json'; v.setAttribute('data-mj-veri', ''); v.textContent = JSON.stringify(VERI);
    m.appendChild(v); k.innerHTML = ''; k.appendChild(m); k.insertAdjacentHTML('afterend', oncekiler());
  });
  function rozet() {
    var n = window.DadaMesaj ? window.DadaMesaj.say('fit', 'danisan', BEN) : 0;
    Array.prototype.forEach.call(document.querySelectorAll('[data-mesaj-say]'), function (r) { r.hidden = !n; r.textContent = n > 99 ? '99+' : n; r.setAttribute('aria-label', n + ' okunmamış mesaj'); });
  }
  if (document.readyState === 'complete') rozet(); else window.addEventListener('load', rozet);
  window.addEventListener('storage', function () { setTimeout(rozet, 60); });
  document.addEventListener('click', function () { setTimeout(rozet, 60); });
})();
