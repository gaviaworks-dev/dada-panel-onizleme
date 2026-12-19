# V3 rehberi · panelleri dönüştürenler için

Kurallar: `~/Downloads/maddeler.md` (Ortak + G1–G86 + marka bölümü), Gastro TV için `~/Downloads/gastro-tv-mimari.md`. Önce baştan sona okunur.
Onaylı örnek (kullanıcı beğendi): `gastro-admin-v3/moduller/tarif/index.html` (liste) ve `tarif.html` (düzenle). Bütün sayfalar bu çizgide olur. Nasıl üretildiği: `ortak-v3/arac/ornek-donusum.py`.
Biçim referansı (yalnız okunur): `~/Downloads/Milli Müdafaa Yazılım Paketi/03 Yönetim Paneli HTML/`.

## Sınırlar
- Yalnız kendi v3 klasöründe çalış. V2 klasörleri, öbür paneller ve `ortak-v3/` değişmez; `cekirdek/js` ve `cekirdek/css` içindeki ortak dosyalar (bilesen, form, alan, kirp, satir, medya, editor, tarih-sec, kabuk, v3 ve bilesen/tarih-sec/v3 css) elle değiştirilmez.
- Ortak bileşende hata ya da eksik görürsen düzeltme; `docs/v3/istek-<panel>.md` dosyasına yaz (sayfa, ne oluyor, önerin) ve son raporda söyle. Panele özgü küçük stil gerekiyorsa `cekirdek/css/panel-ek.css` aç.
- Commit, push, yükleme, veritabanı, sunucu, API yazımı, Chrome ve mesaj YOK. Ağa çıkma. Başka ajan başlatma.
- **Canlıdaki hiçbir alan ya da işlev düşmez, bozulmaz; `maddeler.md` "kalksın" dese bile.** (Kullanıcının ilkesi: yalnız daha iyi yönetilebilir ve daha kaliteli.) G7'deki site haritası anahtarı da kalır, SEO bloğunda adresten sonra. Emin değilsen alan kalır. Gereksiz gördüğünü silme; durum dosyasında "Kaldırma adayları" başlığına yaz (modül · alan · neden · canlıda nerede).
- Rol panellerinde (işletme, diyetisyen, antrenör) akış işi yapılmaz; göze çarpan boşluk "Akış notları" başlığına yazılır.
- Canlıda karşılığı olmayan işlem uydurulmaz (G56). Sayı, isim, tarih uydurulmaz; V2'deki örnek veriler kullanılır.
- Geçici dosyalar (betik, ekran görüntüsü) yalnız `/private/tmp/claude-501/s/819505443184/scratchpad/<panel>/` içinde. Disk dar: büyük kopya alma, eski görüntüleri sil.
- Durumunu `docs/v3/durum-<panel>.md` içinde tut (`docs/durum.md` ana oturumundur).
- Sabit kalır: Site Yönetimi, Sosyal Medya, Push, Duyurular, Üye Etkileşimi, Sistem bölümleri. Bunlar da kurallara uyar ama kaldırılmaz, taşınmaz. Gastro'da Sosyal Medya yerinde kalır. Şef paneli yok.

## Kendiliğinden gelenler (sayfada iş gerekmez)
- 10'dan çok seçenekli her `.kb-secim` ve Filtreler grubu aramalı. Telefonda listeler kart olur (ana sütun `td.kb-ana`, durum `.pstat`, işlem `.row-acts`).
- Yandan açılan panel yok: `kbAc`, `data-tanim`, satır formları ortada pencere açar; satırda `[data-sil]` varsa pencerede silme çıkmaz (G24, G44).
- Dil seçici (`[data-ft-dil]` ya da `[data-dil-secici]`) alanları `data-dil-bagli` yapar; Çeviri Durumu kartı, "Türkçeden Çevir" / "Kontrol Ettim" bandı ve EKSİK / YOK / KONTROL etiketleri kendiliğinden gelir. SEO başlığı + açıklaması olan formda SEO Skoru kartı da gelir. Elle kart yazma.
- Her görsel yüklemesi kırpmaya düşer.

## Olaylar (panelin kendi JS'i dinler)
- `kb-pencere-ac`: `[data-pencere]` düğmesi penceresini açınca düğmede doğar (`detail.satir`). Ortak kod tıklamayı durdurur; `click` dinleyicisi yakalama aşamasında değilse çalışmaz, bu olayı dinleyin.
- `kb-satir-duzenlendi`: satır formu ya da ayrıntı penceresi kaydedince (`detail.satir`, `detail.yeni`).
- Panele özgü bileşen değeri değişince `kb-degisti` yaymalı; yapay `input` olayı formu "kaydedilmedi" yapmaz.
- Liste bağlantısı: `?durum=<sekme>` listeyi o sekmede, `?suz-<anahtar>=<değer>` o süzgeçle açar. `?yeni=1` formu, örnek dosyalar dahil boş açar.
- Pencerede `data-kapat` + `data-bildir`: kapatır ve bildirim verir.
- Pencere taraması: `node ortak-v3/arac/pencere.cjs <panel>` bütün "Ekle" ve satır "Düzenle" pencerelerini açar; panel bitmeden sorun 0 olmalı.

## Sayfa kalıpları
**Başlık:** `<div class="ph-sub kb-tek">` tek kısa cümle ya da kaydın adı; sayı yok. Listede sağda yalnız iş düğmeleri. Düzenlemede sırayla "…e Dön", "Sitede Görüntüle" (site sayfası varsa), "Çöpe Taşı":
`<button type="button" class="btn btn-ghost btn-sm danger" data-yeni-gizle data-onay-baslik="… çöpe taşınsın mı?" data-onay-metin="…" data-onay-evet="Çöpe Taşı" data-onay-tehlike data-onay-ikon="fa-trash" data-bildir-sonra="… çöpe taşındı" data-sonra-git="index.html">`. Silme sağ kartta, alt çubukta ya da "Tehlikeli bölge"de durmaz. Canlıda silinmeyen kayıtta (ayar, rapor, fatura) düğme konmaz.

**Liste:** `<section class="pnl-card" data-liste …>` içinde `.pc-head` yok; gerekirse `<h2 class="sr-only">`. Sütunlar: ad (görselliyse `.rcp-thumb`), en çok 2–3 karar sütunu, Durum, Son güncelleme (`<span class="kb-tarih">`), işlemler. Satırlar en yeniden eskiye. İşlemler: görüntüle (siteye), düzenle, çöpe taşı, ⋯. Slug, sıra, sayaç, çoğu boş sütun yok. Sayaç kartı listeyi süzer: `<button class="kpi-card" data-kpi-suz="#listeId|süzgeç|değer" aria-pressed="false">`.
**Form sırası:** kapak (`<div class="ft-medya" data-ft-gorsel data-buyuk data-ad="Kapak görseli" data-olcu="1200×800" data-sinir="5" data-havuz data-ornek="dosya" data-ornek-url="yol">`), büyük başlık (`finput kb-buyuk`, `data-sayac="70|200"`, altında `.char-meter`), Spot (`ftext kb-spot`, sayaçlı), metin editörü, diğer alanlar. Bölüm başlığı `.form-sec-tt`, "· 5 alan" yazılmaz. Etikette "— isteğe bağlı" yazılmaz; zorunluda `*`.
**Izgara:** iki sütun `.form-grid.kb-iki-sutun`; kısa alanlar `.kb-uclu` / `.kb-dortlu` (çift genişlik `.kb-span2`).
**Kayıt ya da etiket bağlama:** `<div data-bagla data-ad="Şef" data-tek data-deger="A|B" data-havuz='["A","B · alt bilgi"]' data-alan-id="…">`; isteğe bağlı `data-en-cok`, `data-birincil`, `data-serbest`, `data-zorunlu data-zorunlu-metin`. `.kb-cip-girdi` yerine bu. 2–4 seçenek segment ya da çip, çoğu açılır liste.
**Tarih:** hiçbir tarih elle yazılmaz (madde 99). Gün `.kb-tarih-sec[data-saatsiz]`, ay ve yıl `[data-donem="ay"]`, ay ya da yalnız yıl `[data-donem="ay,yil"]`; süresi olmayabilen belgede altına `<label class="kb-suresiz"><input type="checkbox" data-suresiz>Süresiz</label>`.
**Sağ sütun:** kırpılmaz, kendi kaydırması yoktur; uzunsa sayfayla akar (madde 94, ortak kod yapar).
**Tekrarlanan satır ya da bölüm:** `<div id="bl…" data-bloklar data-blok-ad="Adım" [data-en-az] [data-en-cok] [data-ozet-say="malzeme"]><div class="kbl-liste" data-siralanir>…</div><p class="kbl-bos" hidden>…</p><template data-blok-sablon>…</template></div>`; blok `.kb-blok[data-sira]` > `.kbl-bas` (tutamaç, `.kbl-no`, `.kbl-gorsel`, `.kbl-yazi`, `.kbl-eylem`) + `.kbl-govde`. Özet: `data-ozet-baslik`, `data-ozet-ek="{} dk"`, `data-ozet-yedek`. Ekle düğmesi bölüm başlığında sağda: `<button class="btn btn-ghost btn-sm kb-sag" data-blok-ekle="#bl…">`. Çok alanlı satırlar tablo + pencere (`data-satir-form`) kalabilir; ok düğmesi olmaz.
**Editör:** `<div class="kb-editor" data-editor-ad="Anlatım" data-editor-kisa [data-editor-mini]><div class="kz-alan ke-alan" data-dil-bagli></div></div>`. **Video:** `<div data-video data-ad="Tanıtım videosu">`. **Para (G60):** `<input class="finput" data-para value="2400">` (yalnız rakam; binlik ayraçlı; sayı `data-sayi`). **İkon seçici (G42):** `.kb-secim.kb-ikon-sec`, seçenek `<button data-deger="fa-fire" data-ad="Ateş"><i …></i><span>Ateş</span></button>`. **Bağlama alanı** satır penceresinde de çalışır. **Salt okunur değer:** `<dl class="kb-degerler"><div><dt>…</dt><dd>…</dd></div></dl>`.
**Sağ sütun:** Yayın (Durum, Yayın zamanı, Yayın tarihi, modüle özel anahtarlar) · Çeviri Durumu · SEO Skoru. Başka kart yok; bilgi ya ipucuna iner ya da kaydın içindedir.
**SEO bloğu:** `sBaslik`, `sAciklama`, `sSlug` + arama önizlemesi; canlıdaki diğer SEO alanları aynı blokta "Gelişmiş" altında. "Çeviriler" ve "Görseller" sekmesi yok; tek sekmede şerit yok.
**İpucu (`.fhint`):** en çok tek kısa satır, sade Türkçe. Uzunu kaldır ya da `(i)` ipucuna taşı.
**Kullanım kolaylığı:** kullanıcı gibi dene; uzun liste, çok tıklama, bulunması zor düğme görürsen düzelt.
Köşe: etiket 6, düğme 10, kart 14. Yuvarlak düğme yok. Görünen metinde sunucu, alan adı ya da kod dili yok.

## Aynı tür, aynı yapı (kullanıcının kuralı)
- Alt çubuktaki ana düğme bütün panellerde aynı yazar: var olan kayıt **Güncelle**, yeni kayıt ve açılır pencere **Kaydet** (onaylı örnek: Tarif Düzenle). "Taslak Kaydet" yalnız canlıda varsa ve ana düğmenin solunda; durum sağ karttan da seçilebilir.
Aynı türden kayıt her yerde aynı sayfa yapısını kullanır: aynı sekmeler, aynı bölüm sırası, aynı alan yeri, aynı bileşen. "Orası elma, burası armut" olmaz. Örnek: Gastro Tarif ↔ Kids Tarif. Hem marka içinde (tarif, yazı/rehber, kategori/terim, kişi, SSS, yorum, sipariş, ayar) hem markalar arasında geçerlidir.
- Ortak alanlar aynı yerde durur. Yalnız o türe özgü alanlar kendi başlığı olan, hizalı tek bölümde toplanır ("Kids bilgileri" gibi).
- Alan eksiltilmez; eksik olan ortak alan canlıda yoksa eklenmez, soru yazılır.
- Durum dosyasında "Aynı tür sayfalar" tablosu: tür · sayfalar · örnek alınan · ortak hale gelenler · gerçekten farklı kalanlar ve nedeni.

## Reklam ve rapor bölümleri ayrı ajanlarda
Dört yönetim panelinde şu sayfalara marka ajanları dokunmaz: `moduller/reklam*/`, `moduller/site/reklam*.html` (ajan: reklam), `cekirdek/raporlar/` ile reklam rapor ve performans sayfaları (ajan: rapor). Rol panellerindeki istatistik ekranları kendi ajanında kalır, rapor ilkelerine uyar.

## Rapor ve istatistik ilkeleri
- Düzen örneği: yerel MM paketi `03 Yönetim Paneli HTML/cekirdek/raporlar/` (canlı MM değil): sekme → tarih + karşılaştırma → 3–5 sayaç → ana grafik → tablo.
- Yalnız karar verdiren, sunucuda gerçekten ölçülen sayı gösterilir; kaynağı kodda bulunmayan metrik konmaz, "sunucu işi" diye yazılır.
- Süs olsun diye ilerleme çubuğu, gösterge, halka, sahte yüzde yok. Çubuk yalnız hedefe göre ilerlemede ya da karşılaştırmada, değeriyle birlikte.
- Her sayının dönemi ve karşılaştırması bellidir; boş veri "0" gibi gösterilmez.

## Çalışma sırası
1. `node ortak-v3/arac/denetle.cjs <panel>` ile başlangıç ölçümü; durum dosyasına yaz.
2. Modül modül ilerle (menü sırası). Her ekranda: V2 sayfasını oku, canlı kaynağa bak, `maddeler.md` marka maddelerini uygula, G80 için sitedeki detay sayfasıyla alanları karşılaştır. Benzer sayfaları betikle dönüştürebilirsin ama sonucu ekran görüntüsünden gözle kontrol et.
3. Yeni sayfa ya da editör eklediysen `python3 -I ortak-v3/dagit.py <panel>` bağlantıları tazeler.
4. Görüntü: `[TAM=1] node ortak-v3/arac/cek.cjs <çıktı.png> <1440|390> <depo içi yol[?sorgu]> [tıklanacak seçiciler]`.
5. Her modülden sonra `node ortak-v3/arac/denetle.cjs <panel> <modül yolu>`; kalan bulgu ya düzelir ya da nedeni durum dosyasına yazılır. Denetim yardımcıdır; kural ona bakılmaksızın geçerlidir.
6. Uçtan uca test (Playwright, 1440 ve 390; örnek `ortak-v3/arac/ornek-e2e.cjs`): her modülden en az bir liste ve bir düzenleme sayfasında süzgeç, arama, çöpe taşıma, yeni kayıt, zorunlu alan, dil, görsel + kırpma, sıralama, kaydetme.
   **Gerçek mobil (zorunlu):** Chrome'u daraltmak yetmez, Safari farklı davranır. Her modülden sonra `node ortak-v3/arac/mobil.cjs <panel> <modül yolu> --goruntu=<geçici klasör>` (iPhone 15 profiliyle Safari motoru + Pixel 7 profiliyle Chromium); bulgular sıfırlanır, Safari görüntüsüne gözle bakılır. Uçtan uca test `MOTOR=webkit` ile de koşulur (örnek betik bunu destekler). iOS Simulator açılmaz.
   Safari notları: telefonda yazı alanı 16 pikselden küçük olamaz (çekirdek hallediyor, sayfada ezme); tam ekran yükseklikte `100vh` yerine `100dvh`; üzerine gelince açılan hiçbir şey tek yol olmasın; alttaki sabit çubuk içeriği örtmesin.
7. Yarım modül bırakma: bitmeyen iş açıkça "yapılmadı" yazılır; sonuç olduğu gibi raporlanır.

## Durum dosyası (`docs/v3/durum-<panel>.md`)
Modül tablosu (ekran · ne değişti · durum), denetim öncesi/sonrası, geçti/kaldı listesi, sorular (canlı alan çelişkileri), sunucu işi gerektirenler. Kısa Türkçe.

## Canlı kaynaklar (yalnız okunur)
- Gastro: `~/Downloads/dadagastro-statik-2026-12-13/` (site + `yonetim/`), kod `~/Developer/Revenge Projects/DadaMentor/DadaGastro`
- Diet: `~/Developer/Backend Projects/dadadiet-v2` · Gourmet: `~/Developer/Revenge Projects/DadaMentor/DadaGourmet-panel` · Fit: `~/Developer/Revenge Projects/DadaMentor/DadaFit` (eski)
- Önceki karşılaştırma: `docs/canli-karsilastirma.md` (başka klasörlerdeki kod: tahminle silme, karşılığını bul)
