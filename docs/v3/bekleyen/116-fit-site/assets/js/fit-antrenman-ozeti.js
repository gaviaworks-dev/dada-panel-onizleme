/* DADAFIT · ANTRENMAN ÖZETİ (antrenman-ozeti-v1.html · #ozCanli)
   ?kayit=<id> → o kayıt · boş → son kayıt · kayıt yoksa boş durum.
   Bütün sayılar fit-antrenman.js'teki kayıttan hesaplanır; kalori ve yorum uydurulmaz. */
(function () {
  'use strict';
  var kap = document.getElementById('ozCanli'), A = window.FIT_ANTRENMAN; if (!kap || !A) return;
  var id = new URLSearchParams(location.search).get('kayit'), k = id ? A.getir(id) : A.son();
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ik(a) { return '<i class="fa-solid fa-' + a + '" aria-hidden="true"></i>'; }
  function n(x) { return Math.round(x).toLocaleString('tr-TR'); }
  function karo(b, s) { return '<div class="sayi-karo"><b>' + b + '</b><span>' + s + '</span></div>'; }
  function tarih(x) { return new Date(x).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function baslik(a, b) { document.getElementById('ozBaslik').textContent = a; document.getElementById('ozAlt').textContent = b; }
  kap.hidden = false;
  if (!k) {
    baslik('Antrenman özeti', id ? 'Bu kayıt bu tarayıcıda bulunamadı.' : 'Bitirdiğin antrenmanın özeti burada açılır.');
    kap.innerHTML = '<div class="kutu"><div class="lib-empty show"><div class="ico">' + ik('flag-checkered') + '</div><h3>' + (id ? 'Kayıt bulunamadı' : 'Henüz biten antrenman kaydın yok') + '</h3><p>Antrenman ekranında ya da bir hareketin set takibinde “Antrenmanı bitir” dediğinde süren, hacmin ve çalışan kasların burada görünür. Kayıtlar yalnız bu tarayıcıda durur.</p><div class="sira ant-orta"><a class="btn btn-fit" href="antrenman-ekrani-v1.html">' + ik('play') + ' Antrenmana Başla</a><a class="btn btn-ghost" href="fit-antrenmanlarim.html">' + ik('calendar-check') + ' Antrenmanlarım</a></div></div></div>';
    return;
  }
  var o = A.ozet(k), K = k.kaynak || {}, rek = A.rekorlar(k), kas = A.kaslar(k);
  baslik('Antrenman tamam', k.ad + (K.etiket ? ' · ' + K.etiket : '') + ' · ' + tarih(k.bitis));
  var tekrarla = 'tekrar=' + encodeURIComponent(k.id);
  var kary = [karo(o.sn ? A.SAAT.metin(o.sn) : '—', o.sn ? 'Süre' : 'Süre ölçülmedi'), o.hacim ? karo(n(o.hacim) + ' kg', 'Hacim') : o.tekrar ? karo(n(o.tekrar), 'Tekrar') : karo(n(o.saniye) + ' sn', 'Tutuş süresi'), karo(o.set + '<small>/' + o.planSet + '</small>', 'Biten set'), karo(o.hareket, 'Hareket')];
  var html = '<div class="iki-kolon"><div class="yigin"><div class="sayilar">' + kary.join('') + '</div>';
  rek.forEach(function (r) { html += '<div class="rekor"><span class="rk-ikon">' + ik('medal') + '</span><div class="rk-govde"><span class="rk-ust">Yeni kişisel rekor</span><span class="rk-ad">' + esc(r.h.ad) + '</span><div class="rk-deger"><b>' + A.setMetni(r.h, r.yeni) + '</b><span>Önceki: ' + A.setMetni(r.h, r.eski) + '</span></div></div></div>'; });
  html += '<div class="kutu"><div class="kutu-bas"><h3>Hareketlerin</h3></div><ul class="satirlar">' + k.hareketler.map(function (h, i) {
    var b = h.setler.filter(function (s) { return s.bitti; }), on = A.onceki(h.slug, k), fark = '', c = A.ozet({ hareketler: [h] });
    if (on && b.length) { var p = A.ozet({ hareketler: [on.hareket] }), yeni = h.olcum === 'sure' ? c.saniye : c.hacim || c.tekrar, eski = h.olcum === 'sure' ? p.saniye : c.hacim ? p.hacim : p.tekrar, br = h.olcum === 'sure' ? 'sn' : c.hacim ? 'kg' : 'tekrar'; if (eski) fark = yeni === eski ? 'Öncekiyle aynı' : (yeni > eski ? '+' : '−') + n(Math.abs(yeni - eski)) + ' ' + br; }
    return '<li class="satir oz-hrk"><span class="no">' + (i + 1) + '</span><div><b>' + esc(h.ad) + '</b><span>' + (b.length ? b.map(function (s) { return A.setMetni(h, s); }).join(' · ') : 'Yapılmadı') + '</span></div><span class="son">' + (fark || (b.length ? 'İlk kayıt' : '')) + '</span></li>'; }).join('') + '</ul><p class="kucuk">Sağdaki değer, aynı hareketin bu tarayıcıdaki bir önceki kaydına göre farktır.' + (o.zorluk ? ' Ortalama zorluk ' + o.zorluk.toLocaleString('tr-TR') + '/10.' : '') + '</p></div>';
  var PG = k.program;   /* V3 · 110: süren programın gününe işlendiyse */
  if (PG) html += '<div class="kutu"><div class="kutu-bas"><h3>' + esc(PG.ad) + '</h3><span class="rozet ' + (PG.tamam ? 'olumlu' : 'bekleme') + '">' + (PG.tamam ? 'Gün tamamlandı' : PG.hareket + '/' + PG.hareketTop + ' hareket') + '</span></div><p>' + (PG.bitti ? 'Programı bitirdin. Tebrikler!' : PG.tamam ? 'Hafta ' + PG.hafta + ', Gün ' + PG.gun + ' · ' + esc(PG.gunAd) + ' bitti. ' + PG.biten + '/' + PG.toplam + ' antrenman.' : 'Günün kalan hareketlerini de bitirince ' + esc(PG.gunAd) + ' günü tamamlanır.') + '</p><div class="olcer" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + PG.yuzde + '" aria-label="Program ilerlemesi" style="--o:' + PG.yuzde + '"><i></i></div><p class="kucuk">Programın %' + PG.yuzde + ' tamamlandı.</p></div>';
  if (k.not) html += '<div class="kutu"><h4>Notun</h4><p>' + esc(k.not) + '</p></div>';
  html += '<p class="oz-kayit">' + ik('circle-check') + ' <span>Bu antrenman Antrenmanlarım sayfasına kaydedildi.</span></p><div class="sira"><a class="btn btn-fit" id="ozListe" href="fit-antrenmanlarim.html">' + ik('calendar-check') + ' Antrenmanlarım\'a Git</a><a class="btn btn-ghost" href="fit-programlarim.html">' + ik('list-check') + ' Programlarıma Git</a><a class="btn btn-ghost" href="fit-ilerlemem.html#kayit">' + ik('chart-line') + ' İlerlemem</a><a class="btn btn-ghost" href="antrenman-ekrani-v1.html?' + esc(tekrarla) + '">' + ik('rotate-right') + ' Tekrar Çalış</a></div></div><div class="yigin">';
  if (kas.length) html += '<div class="kutu"><div class="kutu-bas"><h3>Çalışan kaslar</h3></div><div class="kas-harita" data-kas-harita data-model="kadin" data-kaslar="' + kas.map(function (x) { return x.kas + ':' + x.y; }).join(',') + '"></div><ul class="kas-lejant"><li class="y1">1–2 set</li><li class="y2">3–5 set</li><li class="y3">6 ve üstü</li></ul><p class="kucuk">' + kas.map(function (x) { return esc(x.ad) + ' ' + x.set + ' set'; }).join(' · ') + '</p></div>';
  html += '<div class="kutu"><div class="kutu-bas"><h3>Paylaş</h3></div><p>' + esc(paylasim()) + '</p><div class="sira ust"><button class="btn btn-ghost" type="button" id="ozPaylas">' + ik('share-nodes') + ' <span>Özeti Paylaş</span></button></div></div>' +
    '<p class="kucuk">Bu kayıt yalnız bu tarayıcıda durur. Hacim, bitti işaretli setlerin tekrar × ağırlık toplamıdır. Kalori hesaplanmaz.</p></div></div>';
  kap.innerHTML = html;
  function paylasim() { return k.ad + ': ' + o.hareket + ' hareket, ' + o.set + ' set, ' + A.SAAT.metin(o.sn) + (o.hacim ? ', ' + n(o.hacim) + ' kg hacim' : '') + '.'; }
  document.getElementById('ozPaylas').addEventListener('click', function () {
    var y = this.querySelector('span'), t = 'DadaFit · ' + paylasim();
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    function bitti(m) { y.textContent = m; setTimeout(function () { y.textContent = 'Özeti Paylaş'; }, 2200); }
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(function () { bitti('Kopyalandı'); }, function () { bitti('Kopyalanamadı'); }) : bitti('Kopyalanamadı');
  });
  if (window.FIT_ORTAK && FIT_ORTAK.kasHarita) FIT_ORTAK.kasHarita();
})();
