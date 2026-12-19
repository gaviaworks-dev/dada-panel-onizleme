# Madde 112 · Reklam Veren Paneli ve Reklam Geri Bildirimleri (ajanların ortak sözleşmesi)

Kullanıcının isteği (özü): Dört markada reklam verenin kendi paneli olacak (Gastro'da A101'in paneli gibi). Reklam veren kendi reklamlarını, künyesini ve temsilcilerini, admin'deki rapor sayfasıyla aynı ayrıntıda istatistiklerini görür; reklamı (ör. banner) hakkında geri bildirim verir. Geri bildirim dört yönetim panelinde "Reklam Geri Bildirimleri" listesine düşer; admin cevaplar, durum verir, cevap reklam verene döner.

Her şey statik önizlemedir: HTML/JS, sunucu yok, kayıt localStorage'da. Canlı admin'den hiçbir şey kaldırılmaz.

## Klasörler ve sahipler
| Yer | Sahip |
|---|---|
| `ortak-v3/reklamveren/uret.cjs`, `kabuk.cjs`, `sayfa-genel.cjs`, `sayfa-hesap.cjs`, `veri.cjs`, `dis.css`, `dis.js`; `ortak-v3/dagit.py`; dört panelin iskeleti `<marka>-reklamveren-v3/` | **panel** |
| `ortak-v3/reklamveren/sayfa-rapor.cjs`, `ortak-v3/rapor/**`, admin `assets/ornek-raporlar/**` ve admin rapor sayfaları | **rapor** |
| `ortak-v3/reklamveren/sayfa-gb.cjs`, `gb-veren.js`, `ortak-v3/js/reklam-gb.js`, `ortak-v3/js/reklam-gb-admin.js`, admin geri bildirim listesi ve ayrıntısı, admin reklam veren sayfasındaki ekler | **geri bildirim** |
| `moduller.json`, `kayit.js`, menü (admin), `docs/durum.md`, commit, yayın | ana oturum |

Başkasının dosyasında değişiklik gerekiyorsa sahibine SendMessage ile yaz (adlar: `panel`, `rapor`, `geri-bildirim`). Commit, push, yayın yapma. `git add -A`, `git stash`, `git checkout` yok.

## Panel (4 klasör: `gastro-reklamveren-v3`, `gourmet-reklamveren-v3`, `fit-reklamveren-v3`, `diet-reklamveren-v3`)
Tek üretici: `node ortak-v3/reklamveren/uret.cjs [marka …]`. Her sayfa modülü `module.exports = M => [{ dosya, kimlik, baslik, govde, css?, js? }]` döner; `govde` yalnız `<main>` içidir, menü ve üst barı üretici yazar. `M` markanın bilgisi: `{ id:'gastro', ad:'DadaGastro', admin:'gastro-admin-v3', site, verenler:[…] }`. Üretici, modül dosyası henüz yoksa atlar (ajanlar aynı anda çalışır).

Menü (sırasıyla):
- Genel Bakış `genel-bakis/index.html` (`genel-bakis.ana`)
- **Reklamlarım**: Kampanyalarım `reklam/index.html`, Reklam Görsellerim `reklam/gorseller.html`; alt: `reklam/kampanya.html?id=`, `reklam/gorsel.html?id=`
- **Raporlar**: Performansım `rapor/performans.html`, Raporlarım `rapor/index.html`; alt: `rapor/rapor.html?rapor=`
- **İletişim**: Geri Bildirimlerim `geri-bildirim/index.html`; alt: `geri-bildirim/yeni.html?kampanya=&gorsel=`, `geri-bildirim/detay.html?id=`
- **Hesap**: Marka Künyesi `hesap/kunye.html`, Temsilciler `hesap/temsilciler.html`, Hesap Ayarları `hesap/profil.html`; menüde olmayan: `giris`, `sifremi-unuttum`, `cikis`, `bildirimler`
- Kök `index.html` → `hesap/giris.html`

Seçili reklam veren: `?marka=<veren kimliği>` > localStorage `dadaReklamVeren:<marka>` > varsayılan. Varsayılanlar: gastro `a101`, gourmet `kiyi-zeytinyagi`, fit `nike`, diet `eti-lifalif`. `window.RV` (veri dosyası ve dis.js) her sayfada hazırdır: `RV.marka` (gastro|…), `RV.ben` (aşağıdaki kayıt), `RV.git(yol)`. Giriş sayfasında "Önizleme hesabı" seçimi vardır; gerçek panelde bu seçim olmaz, hesap kendi markasına bağlıdır. Bir reklam veren başkasının kampanyasını, görselini, raporunu ya da geri bildirimini hiçbir sayfada (adresle `?id=` yazarak da) göremez: "Bu kayıt hesabınıza ait değil" boş durumu çıkar.

Reklam veren kaydı (her reklam veren ayrı dosya: `veri/marka/<kimlik>.js`, `window.RV_VERI`):
`{ id, adminId, ad, web, tur, sektor, renk, logo, durum, tanitim, adres, temsilciler:[{ad,gorev,eposta,tel}], kampanyalar:[{id,ad,kod,durum,bas,bit,yer,alanlar:[],limit,g,t,gorseller:[id]}], gorseller:[{id,ad,kampanya,yer,olcu,durum,gorsel,baslik,hedef}], raporlar:[rapor kimliği] }`
Kaynak: admin panelindeki listeler (`veren`, `reklam`, `kreatifler`); sayılar uydurulmaz: rapor verisi olan kampanyada panelin her ekranı rapor motorunun toplamını, öbürlerinde admin kampanya listesindeki sayıyı gösterir. Temsilci gibi admin'de boş olan yerde örnek kişi kullanılır (`…@ornek.…`, `+90 500 000 00 0x`).
Reklam verene ASLA gösterilmez: komisyon oranı, gelir/fiyat pazarlığı, iç not, öbür markaların adı ve sayısı, "Demo marka" gibi iç anahtarlar.

Kimlik: Gastro admin satırları `rv-1` biçimindedir; `adminId` `1` olur, `id` ad'dan üretilir (`a101`). Öbür markalarda `id` = `adminId`.

## Rapor
`rapor/rapor.html` admin'deki rapor sayfasıyla aynı motoru (`rapor.js`, `rapor.css`), sekmeleri ve düzeni kullanır: Özet, Günlük Grafikler, Nerede Görüldü, Kim Gördü, Hangi İçerikte, Reklam Görselleri, Günlük Veri, Ölçüm Yöntemi; PDF ve CSV indir. "Reklam Verenin Gördüğü" sekmesi, gönderim durumu, taslak/gönderilemedi gibi admin işleri yoktur. Reklam veren yalnız gönderilmiş ya da onaylanmış raporunu görür. Panelin rapor verisi reklam veren başına ayrı dosyadır; başka markanın verisi sayfaya hiç yüklenmez.
Varsayılan dört reklam verenin en az bir görünür raporu olmalı; yoksa admin örnek verisine de eklenir (iki tarafta aynı rapor, aynı sayı).

## Geri bildirim verisi (localStorage `dadaReklamGB:<marka>`, dizi)
`{ id:'rgb-…', no:'GB-2026-0001', veren:{id,adminId,ad}, kampanya:{id,ad}|null, gorsel:{id,ad}|null, rapor:{id,ad}|null, tur:'gorsel-duzeltme'|'metin-duzeltme'|'yer-zaman'|'sonuc-sorusu'|'sorun'|'diger', konu, durum:'yeni'|'inceleniyor'|'yanitlandi'|'cozuldu'|'kapatildi', zaman:ISO, mesajlar:[{kim:'veren'|'yonetim', ad, metin, zaman, ek?:[{ad,tip,veri}], konu?, dosya?:[[ad,boyut]]}], okundu:{veren:bool,yonetim:bool}, icNot?:[{ad,metin,zaman}], gecmis:[{ne,kim,zaman}] }`
- `icNot` ve `gecmis` içindeki iç işler reklam veren panelinde okunmaz, çizilmez.
- Sohbet yoktur: marka bir kez yazar, yanıt e-postayla gider. `kim:'yonetim'` gönderilen e-postadır; metni marka panelinde görünmez, yalnız gönderildiği gün görünür.
- Durumlar ekranda destek talebiyle aynı: Açık, İnceleniyor, Yanıtlandı, Çözüldü, Kapatıldı. Kapatılan kayda e-posta gönderilmez.
- Ek: en çok 3 görsel, küçültülmüş JPEG/PNG/WEBP, toplam ~400 KB; okunurken yalnız `data:image/(jpeg|png|webp);base64,` kabul edilir. Metinler her zaman düz metin basılır.
- Kota dolarsa ya da kayıt yapılamazsa kullanıcıya açık hata yazılır, başarı mesajı verilmez.

`ortak-v3/js/reklam-gb.js` → `window.DadaGB`:
`liste(marka, verenId?)`, `bul(marka, id, verenId?)`, `ekle(marka, kayit)`, `eposta(marka, id, {ad,konu,metin,dosya})`, `durum(marka, id, durum, kim)`, `okundu(marka, id, taraf)`, `sayi(marka, taraf, verenId?)` (okunmamış), `dinle(fn)` (storage + sayfa içi olay). İlk açılışta örnek kayıt: her markanın varsayılan reklam vereninden iki kayıt (biri yanıtlanmış, biri yeni); `ornek:true` taşır.

## Admin
- Liste: gastro `moduller/reklam-satis/geri-bildirimler.html`, gourmet ve fit `moduller/reklam/geri-bildirimler.html`, diet `moduller/site/reklam-geri-bildirimler.html`. Ayrıntı aynı klasörde `geri-bildirim.html?id=` (diet `reklam-geri-bildirim.html?id=`). Kimlikler: `reklam-satis.geri-bildirimler`, `reklam.geri-bildirimler`, `site.reklam-geri-bildirimler` (menü satırı bütün admin sayfalarında hazır).
- Liste panelin ortak liste bileşeniyle (arama, süzgeç, sekme, sayfalama, boş durum), ayrıntı destek talebiyle aynı düzende: solda geri bildirim, e-posta yanıtı, gönderilen e-postalar ve iç not; sağda durum, kayıt bilgisi, geçmiş; kampanya, görsel ve reklam verene bağlantı.
- Menü satırında okunmamış sayısı (Destek Talepleri'ndeki `pl-cnt` gibi), bildirim zilinde yeni geri bildirim satırı.
- Reklam veren sayfasında "Panelini Aç" düğmesi (`../../../<marka>-reklamveren-v3/genel-bakis/index.html?marka=<id>`) ve o markanın geri bildirimleri.

## Kurallar
- Tasarım dili mevcut V3 panelleriyle aynı (kabuk, kart, tablo, form, düğme, boş durum bileşenleri); yeni renk ya da bileşen uydurma. Önce `ortak-v3/REHBER.md` oku. 1440, 390 ve iPhone'da yatay taşma yok, dokunma hedefi en az 44 px.
- Türkçe, sade, kısa metin; teknik söz ve geliştirici açıklaması ekrana yazılmaz. Uzun tire ve İngilizce terim yok (kreatif → reklam görseli; CTR raporda admin'deki gibi kalır).
- Çalışmayan düğme konmaz. Gerçek kişi bilgisi yazılmaz. `alert/confirm/prompt` yok.
- Dosyalar `file://` altında da GitHub Pages'te de çalışır.
- Test: kendi parçan için `docs/v3/test-112-<parça>.cjs` (Playwright: `/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright`), ekranlar 1440, 390, iphone (WebKit, iPhone 15). Gerçek tıklamayla. Her ekran ayrı süreçte paralel, yaklaşık bir dakikada biter; aynı anda en çok üç tarayıcı. Ekran görüntüsünü kendin açıp bak.
- Geçici dosyalar yalnız `/private/tmp/claude-501/s/623164675064/scratchpad/112-<ajan>/`. Yalnız kendi başlattığın süreci durdur. Kendi oluşturmadığın dosyayı silme.
