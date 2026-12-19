# Durum: fit-antrenor-v3 (69 HTML)

Son güncelleme: 18.12.2026. Commit atılmadı. HTML dosyaları kaynaktır; üretici betikler silindi.

| Modül | Sayfa | Ne değişti | Durum |
|---|---|---|---|
| Genel Bakış | 2 | Görüşme ve talepler satırdan onaylanır; istatistik dört sekme (Seans, Danışan, Kazanç, Memnuniyet), dönem seçici çalışır, açık sekme dosya olarak iner | bitti |
| Danışanlar | 11 | Listede sıradaki adım, ilerleme, tablo ve kart görünümü; adlar canlıdaki gibi kısa (Elif Ş.), arama tam adla çalışır; durumlar Aktif, Onay bekliyor, Seans gecikti, Pasif; sohbet menüsünde dosyalar, hızlı not, program ata, paket öner; davet "Onay bekliyor" satırı olur; kayıtta Notlar sekmesi; süzen sayaçlar, ⋯ menüsü kişiyi taşır, check-in yanıtı satırı Yanıtlandı yapar | bitti |
| Takvim | 7 | Onay ve Talepler kartı, "Onay bekliyor" durumu, müsaitlikte üç sekme, Günü Kopyala, Hızlı Kural, Kaydedilmiş Düzene Dön; hafta ve gün görünümü (telefonda gün); boş saate basınca seans tarih, saat ve yerle açılır; erteleme penceresi | bitti |
| Programlar | 7 | Gün ve egzersiz blokları, haftalık özet (gün, set, süre, üst / alt vücut, kardiyo, plan durumu); egzersiz kütüphanesi canlıdaki 18 kayıtla dolu; "Challenge'larım" (2 yeni sayfa) kalan günle | bitti |
| Satış ve Kazanç | 10 | Para maskesi, belge yükleme penceresi, ödeme bilgisinde e-posta kodu | bitti |
| Vitrin | 9 | Profile canlıdaki randevu kabulü, çalışma biçimi, seviyeler ve seans ücreti eklendi; bölgelerin genel ayarları pencerede; ortak galeri ve kırpma, hizmet şekline göre açılan bölge alanları | bitti |
| Destek | 3 | Yazışmaya yanıt, talebi kapat / yeniden aç (işletme paneliyle aynı); kapalı talepte yanıt alanı gizli | bitti |
| Hesap | 18 | Olay ve kanal tablosu, saat seçiciler, oturum kapatma, canlı kurala göre şifre denetimi (yeni şifre ekranında da), girişte SMS kodu; metinler "sen" dilinde | bitti |

Kalan iki dosya: kökteki yönlendirme (`index.html`) ve kabuğun `yakinda.html` sayfası; dokunulmadı.

## Denetim (sayfa/adet)
Önce (139 bulgu): G31-uzun 25/25 · G82 19/21 · G31-çok satır 17/17 · G25 14/16 · G20 10/20 · Ortak2 7/7 · G17 6/9 · G32 5/5 · G57 5/6 · G31-sayı 2/2 · G9-G72 2/4 · G33 2/2 · yuvarlak düğme 1/9.
Sonra (5 bulgu): yalnız G82, 4 sayfa. İstatistik (2 tablo), challenge, egzersizler ve bölgelerde V2'de kayıt tarihi yok; uydurulmadı.
- 18.12 son koşu: denetim yine yalnız G82 (5), `pencere.cjs` 0 sorun, `mobil.cjs` 0 bulgu.
- `mobil.cjs` (Safari + Chrome): 0 bulgu. `pencere.cjs`: 2 pencere, 0 sorun.

## Son tur (18.12.2026): akışlar
Test: `node docs/v3/test-fit-antrenor-v3.cjs [akis|ekran|dugme|kayit|kisi]`; `MOTOR=webkit` iPhone 15, `GEN=390` düğme taraması telefonda.
Bulunup düzeltilenler:
- Kayıt sayfaları hangi satırdan açılırsa açılsın ilk kaydı gösteriyordu; 17 sayfa `?id=` ile kendi kaydını gösterir (`cekirdek/js/ornek-kayit.js`).
- Kod ekranından girişe dönüş yoktu.
- Talepteki "Mesaj Yaz", sohbetteki "Danışan Kaydı" ve "Seans Planla" başka kişiyi açıyordu.
- Yazışması olmayan danışana (Burak, Selin) her listeden "Mesaj yaz" Mert'in yazışmasını açıyordu; artık kendi boş yazışması açılır.
- Danışan kaydı olmayan alıcıda (Seda) "Danışan kaydı" Elif'i açıyordu; satır menüsünde gizli.
- Listeden "İade talebi aç" boş form açıyordu; sipariş numarası ve kategori taşınır, iade edilmiş satışta çıkmaz.
- Form videosu ve değerlendirme yanıtlanınca durum değişmiyordu; check-in yanıtında çift bildirim vardı.
- Yayın Durumu'ndaki paket ve belge satırları kendi kaydını açmıyordu.
- Sohbete başka kişiyle gelince açılmayan yazışma okunmuş sayılıyordu.
- Sayfalar arası tarih, satış ve sayaç uyuşmazlıkları giderildi; panelin "bugünü" 14.12.2026. Destekte "Açık talep 1" sayacı "Yanıtlanan talep" oldu (sekmede Açık 0). İki satışta süren seansla çelişen geçerlilik tarihi "—" yapıldı.
- Yinelenen silme düğmesi stili ve çekirdeğe giren etiket çarpısı stili panelden kaldırıldı. "Önizleme ekranları" ve "ekip" metinleri tamam.

## Dönem verisi (İstatistikler, 18.12.2026)
Veri sayfadaki `data-donem-veri` içinde, uygulayan `genel-bakis/istatistik-donem.js` (diyetisyen paneliyle aynı düzen). Son 30 gün / Son 90 gün / Son 12 ay:
- Satırlardan türeyen: seans 34 / 98 / 172 ve aylık grafikler (Kazanç ve Hakediş satırları); net 21.300 / 59.500 / 176.900 ₺ (son değer 2026 toplamı, Ocak – Haziran için aylık döküm yok); paket satışı 4 / 5 / 6, brüt 24.900 / 33.900 / 40.300 ₺ (Paket Satışları, iade hariç); uyum %88 / %81 / %81; 30 günün 5 yorumu (4,2).
- Örnek konan: 90 gün ve 12 ayın katılımı ile online payı, 90 günün doluluğu ve puan dağılımı, 90 gün ve 12 ayın talep sayısı, danışan başına 30 günlük katılım ve check-in, Burak'ın 90 günlük katılım ve check-in'i.
- "Veri yok": yalnız 12 ayın doluluğu (sayaç ve gün grafiği).
- Dönemle değişmeyen ve bunu yazan: paket yenileme, ortalama yanıt süresi, yanıt bekleyen yorum; tabloda yenileme, puan, ilerleme, durum.
- Düzeltilen: 90 günün satışı iade edilen Tek Seans ile 91 gün önceki Deniz satışını sayıyordu (7 → 5); danışan hedefleri toplamı 7 idi, danışan sayısı 6; Seanslar'da "Bu ay tamamlanan" 34 → 31 (34 seansın 31'i).
- Rapor dosyası dönemin adını taşır (`istatistik-kazanc-son-90-gun.csv`).

## Sınama
Uçtan uca: Chromium 1440 ve 390 px 325/325, Safari motoru (iPhone 15 profili) 162/162. Akışlar 88/88 ve 44/44. Düğme taraması 1440 px 1079, 390 px 1091 düğme, bulgu 0. Kayıt bağlantısı 131, satırdaki kişi bağlantısı 225, kalan 0. İki motor aynı anda koşarken bölgelerdeki Genel Ayarlar adımı bir kez zaman aşımına uğradı (Safari motoru); tek başına iki tam koşuda ve on tekrarda çıkmadı, nedeni bulunamadı.
Kapsam: galeride sürükleyerek sıralama, sohbette ve belge alanında dosya ekleme (iki motorda), satırdan onay / ret ve geri alma, istatistik sekmeleri, dönem ve indirme, süzen sayaç, arama, çöp + geri al, davet ve geri çekme, yeni kayıt ve zorunlu alan, kaydetme, kırpma, galeri, video, blok ekle / sırala / sil, plan durumu, takvim, para maskesi, onay ve kod pencereleri, 69 sayfada taşma, JS hatası ve kırık bağlantı. Tabloların 1440, 1280 ve 1100 px genişliği ayrıca ölçüldü: taşma yok.
Safari motorunda sürükleme masaüstü genişliğinde de ayrıca denendi. Testte "ResizeObserver loop" uyarısı hata sayılmadı (istek 12).
Denenmedi: sohbette ses kaydı, yazdırma çıktısı, gerçek cihaz, parmakla sürükleme.

## Sınamada bulunup düzeltilen hatalar
- Müsaitlikte saat açıp kapamak ve ikon seçmek formu "kaydedilmemiş" yapmıyordu.
- Check-in yanıtı gönderilince satır "Yanıt bekliyor" kalıyordu.
- Çekirdeğe sonradan eklenen para alanı panelinkiyle çakışıyor, tutarın para birimi simgesini siliyordu.
- Dar masaüstünde taşan tabloları artık çekirdek düzeltiyor; paneldeki geçici stiller kaldırıldı.
- Bildirim tercihleri tablosu 5 px taşıyordu: anahtarın dokunma alanı dar sütuna sığmıyordu; sütun genişledi.

## Aynı tür sayfalar (diyetisyen paneliyle)
| Tür | Sayfalar | Örnek alınan | Ortak hale gelen | Farklı kalan ve nedeni |
|---|---|---|---|---|
| Genel bakış | genel-bakis/index | diyetisyen genel-bakis/index | Sayaçlar, dört kart, satırdan onay ve ret | "Sonuç Gir" yok: antrenör canlısında sonuç formu yok |
| İstatistik | genel-bakis/istatistik | diyetisyen genel-bakis/istatistik | Dört sekme, dönem seçici, sayaç, grafik, tablo, indirme | Danışan ve paket tabloları antrenörde sekmenin içinde (V2'de var) |
| Kişi listesi ve kaydı | danisan/index, danisan, talepler | diyetisyen danisan/ | Sıradaki adım, paket, check-in, durum; özet şeridi, sekmeler | İlerleme sütunu ve "Danışanı Çıkar" (canlıda var); Sağlık sekmesi ve alerji yok; talepte Mesaj Yaz var |
| Danışan işleri | check-in, form-videolari, form-video, notlar, not, hazir-yanitlar, hazir-yanit, sohbet | diyetisyen check-in, ogun-fotograflari, notlar | Sütun ve sayaç sırası, form sırası, düğme yeri | Form videosunda zaman damgalı yorum; notta "Sabitle" yok; mesajda düzenleme ve bildirme yok (canlıda yok), kendi mesajını silme V2'den duruyor |
| Takvim | takvim/index, seanslar, seans, musaitlik, kapali-gunler | diyetisyen takvim/ | Onay ve Talepler, hafta gezinme, müsaitlikte üç sekme, alan sırası | Saat Kapat, Açık Seans Ekle, Görüşme Sonucu ve neden seçtiren iptal penceresi yok: canlıda ve V2'de yok, yeni sunucu kaydı ister |
| Satış | satis/ (10 sayfa) | diyetisyen satis/ | Alt satırda paket, durum ve tarih sırası, tam tutarlı grafik | "Ödeme Talep Et" yok: antrenörde ödeme kendiliğinden |
| Profil ve vitrin | vitrin/ (9 sayfa) | diyetisyen vitrin/ | Sekme adları ve sırası, sağda Yayın kartı, bölge ayar penceresi | Federasyon, salon, gösterilen program ve challenge antrenöre özgü sekmede |
| Destek ve hesap | destek/, hesap/ | diyetisyen destek/, hesap/ | Tek sayfalı hesap ayarı, aynı başlık düğmeleri | Bildirim tercihinde e-posta / telefon tablosu (canlıda kanal seçimi var) |
| Program | program/ (7 sayfa) | yok | Liste, form ve pencere kalıbı öbür modüllerle aynı | Antrenöre özgü |
Düğme metni: onaylı örnekteki gibi "Güncelle"; diyetisyen "Kaydet" yazıyor.

## Canlı ↔ V3 karşılaştırması (güncel kod)
Kaynak: `DadaFit-gorsel-canli`. Canlı ile V2 çeliştiğinde canlı alındı.
| Konu | Canlı | Dosya:satır | V3 |
|---|---|---|---|
| Ek güvenlik | Girişte SMS kodu | `turetilmis/antrenor/profil-ayarlar.blade.php:384` | SMS oldu: hesap ayarı ve doğrulama ekranı |
| Şifre | En az 8; büyük, küçük harf, rakam, simge | `app/Http/Requests/Uye/SifreIstegi.php:36`, `SifreYenilemeIstegi.php:32` | Aynı kural iki ekranda denetleniyor |
| Sessiz saatler | 21.00–08.00, başta kapalı | `profil-ayarlar.blade.php:349` | Aynı |
| Danışan adı | Listede "Deniz Y."; tam ad seans ayrıntısı ve açık yazışmada | `PanelVeriController.php:612–636` | Aynı; arama tam adla |
| Danışan durumu | Aktif, Onay Bekliyor, Seans Gecikti, Pasif | `PanelVeriController.php:593–601` | Aynı; "Paket bitiyor" sayaçta kaldı |
| Kullanıcı adı | Düzenlenebilir | `PanelVeriController.php:339` | Düzenlenebilir; adresin değişeceği yazıyor |
| Bildirimler | Haftalık özet iki kanallı; mesajda e-posta, değerlendirmede push kapalı | `profil-ayarlar.blade.php` | Aynı satırlar ve başlangıç değerleri |
| Erteleme | 24 saat öncesine kadar ücretsiz | `antrenor-panelim-v1.blade.php` | 12 saat yerine 24 saat |
| Seans onayı | İlk seçenek "Onayımla kesinleşsin" | `profil-ayarlar.blade.php` (`sOnay`) | Başta açık |
| Uzmanlık | 9 etiket, en çok 6 | `profil-ayarlar.blade.php` | 9 etiket havuzda; V2'den kalan 5 etiket de duruyor |
| Egzersizler | 18 kayıt, önerilen set | `public/kanon/gomulu/antrenor/j-cccc6c799e80.js` (`EX`) | 18 kayıt; "Henüz yazılmadı" kalmadı |
| Program durumu | Aktif, Taslak, Arşiv | `turetilmis/antrenor/programlar.blade.php` | "Yayında" yerine "Aktif" |
| Hakediş durumu | Bekleyen, Ödenen, Alt sınır altında birikti | `antrenor-panelim-v1.blade.php` | Aynı |
| Destek | Üye kapatır, yeniden açar; kapalıya yazılmaz | `DurumIstegi.php`, `TalepDefteri.php:149` | Aynı; "Çözüldü" işaretleme yerine Talebi Kapat |
| Silme | Danışanı çıkar, sohbeti sil, program ve challenge sil | antrenör ekranları | Hepsi var; canlıda olmayan silmeler geri konmadı |
| Challenge ilerlemesi | Kişi bazında yüzde çizili ama kaydı boş | `PanelVeriController.php:222` | Gösterilmiyor; sunucu işine yazıldı |

## Kararlar
- Profildeki seans ücreti ayrı alan kaldı: canlıda antrenör kaydının kendi sütunu var (`2026_02_01_004700_add_antrenor_ve_danisan_alanlari.php:27–48`, `antrenorler.seans_ucreti_kurus`). Canlı panelde bu alanı dolduran bir kutu yok; yönetim listesi ise en düşük paket fiyatını gösteriyor (`ListeEkleri.php:213`).
- Pasif sayılan danışanlar V2'de "Tamamlandı" ve "Duraklatıldı" yazanlar; program atamasının kendi "Duraklatıldı" durumu ayrı, kaldı.
- Ortak düzende yeni sunucu kaydı istemeyen her şey eklendi (gün görünümü, müsaitlik araçları, sohbet menüsü); isteyenler fark olarak yazıldı.
- "Taslak Kaydet" kalktı; durum sağ karttaki alandan seçilir.
- Fiyatlar formda `₺1.250,00`, `$1,250.00` biçiminde; para birimi değişince simge değişir, tutar çevrilmez.
- İstatistikten kaldırılanlar: profil görüntüleme, talep kaynağı, profilden danışana dönüşüm, paket bakışı. Canlıda bunları ölçen kayıt bulunamadı.
- Canlıdan eklenenler: 24 saat önce hatırlatma, sabah ajandası, kanal seçimi, unvan, profil başlığı, kullanıcı adı, kapak görseli, federasyon üyeliği, program tipi, antrenör notu, seans ücreti, seviyeler, çalışma biçimi, randevu kabulü. Siteden: salonlar, birlikte çalışma, profilde gösterilen program ve challenge'lar.
- Temmuz ve Ağustos seans sayısı V2'de istatistik ile hakedişte ters yazılmıştı; hakediş kaydı esas alındı.

## Kaldırma adayları
| Modül | Alan ya da işlev | Neden | Canlıda nerede |
|---|---|---|---|
| Takvim, satış, check-in, video, hesap, destek | Satırdan silme (V2'de vardı, V3'te yok) | İşlem kaydı; yerine İptal Et, Oturumu Kapat, Çözüldü var | Antrenör ekranlarında bulunamadı |
| Takvim / seans | Görüşme bağlantısı | V2'deki değeri sabit metin; salt okunur gösterildi | Bulunamadı |
| Hesap / giriş | "Önizleme ekranları" satırı | Yayından önce kalkmalı | Yok |

## Akış notları
- "Görüşmeyi Başlat" yalnız bildirim verir; görüşme ekranı yok.

## Soru
Ödeme bilgisi ve banka hesabı kaydederken e-posta kodu isteniyor (V2'den). Canlıda karşılığı bulunamadı; girişteki gibi SMS mi olsun?

## Sunucu işi
Dönemli istatistiklerin gerçek veriden hesabı ve önceki dönem karşılaştırması; profil görüntüleme, talep kaynağı ve paket bakışı ölçümü; katılımcı bazında challenge ilerlemesi (canlıda ekranı var, kaydı boş); bildirim kanalı ve hatırlatma gönderimi, oturum kapatma, SMS kodu gönderimi (canlıda yalnız açık/kapalı kaydı var), görüşme odası, destek yazışması, dosya ve görsel yükleme; salonlar, birlikte çalışma ve gösterilen programların saklanması.

## Revizyon 36 (18.12.2026)
- 15: Profil Bilgilerim'de "Fotoğraf ve Kapak" sekmesi kalktı, alanlar Genel sekmesinin en üstünde. Fotoğraf ve Video'da video kapağı video başlığından önce.
- 36: Ödeme Bilgileri'nde "Banka Hesabı Ekle" yalnız Banka Hesapları sekmesinde görünür.
- 33: geliştirici notu görünümlü bölüm yok.
- Test: `docs/v3/test-revizyon36-diet.cjs`, üç ortamda geçti.

### Madde 76 · Görüşme Notları danışanın sekmesinde (18.12.2026)
- Menüdeki "Görüşme Notları" satırı bütün sayfalarda gizli (`hidden data-canlida-durur data-modul-kapali`; üçüncü öznitelik olmadan kabuk.js satırı geri açar). `notlar.html` duruyor; danışan adı ve "Danışan Kartı" danışanın sekmesine gider.
- `danisan/danisan.html` "Görüşme Notları" sekmesi: en yeni üstte, ay ve yıl başlıklı akış, arama, ekle, düzenle, sil. Doğrudan adres: `?id=<danışan>&sekme=notlar` ya da `#notlar`; `&not=yeni` ekleme penceresini açar, `&not=<not>` o nota iner.
- Kayıtlar `danisan/gorusme-notlari-veri.js`, davranış `danisan/gorusme-notlari.js`, biçem `cekirdek/css/gorusme-notlari.css`. `danisan/not.html` aynı alanları ve kayıtları kullanır. Önizlemede değişiklik tarayıcı oturumunda kalır.
- Yeni iki alan: "Alınan kararlar" ve "Sonraki adım" (isteğe bağlı). Gerçek sistemde nota iki alan ve bir seans bağı eklenmesi gerekir.
- Seansın kendi sayfasında yazılan not da akışta görünür.
- Seansı belli olmayan notlar (o gün seans kaydı yok): Zeynep Arslan 09.12.2026 "Bel gerginliği", Mert Kaya 08.12.2026 "Bench tekniği", Can Öztürk 02.12.2026 "İlk görüşme". "Seans seçilmemiş" yazar.
- Silme iki panelde aynı: not çöpe gider, sekmenin altındaki Çöp'ten geri alınır; kalıcı silme yok (eski listede de gizli).
- Başka sayfadan akışa yazma: seans/randevu sayfasının notu ve "Görüşme sonucu" özeti kendiliğinden, Mesajlar'daki hızlı not `window.gnEkle` ile. Sayfanın `gorusme-notlari-veri.js` ve `gorusme-notlari.js` dosyalarını kabuk.js'ten önce yüklemesi gerekir.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, tıklayarak 40/40.

## Revizyon 36 · madde 66 (18.12.2026)
- Boş zeminde duran parçalar karta alındı: İstatistikler (sekme + dönem tek kartta, admin Sistem Raporu düzeni), Yeni Talepler (sekme, talepler ve geçmiş listesi tek kartta), danışan kaydı (özet, Hedef sekmesinin başında; admin Üye Kartı düzeni).
- Ortak bileşene geçenler: destek yazışması ve değerlendirme yorumu (`kb-mesaj`), Yayın Durumu iki sütunu (`dash-2`), mesajlardaki arama kutusu (`fb-search`), bildirim tercihleri tablo başlığı.
- Bilerek duran panele özel parçalar: sohbet, haftalık takvim ızgarası, çubuk grafik, talep satırı, SSS açılır satırı (ortak karşılığı yok).
- Test: `docs/v3/test-fit-antrenor-66.cjs 1440|iphone`. Açık: istek 14.

## Revizyon 67, 68, 69 (18.12.2026)
- 67: sayfa açıklamaları noktayla biter (kayıt sayfalarındaki alt satır hariç). Danışanlarım'da görünüm ve Kolonlar düğmeleri araç çubuğunda, "Süzgeçleri temizle"den önce. İstatistikte Danışan ve Paket listelerine Kolonlar ile Dışa Aktar eklendi.
- 68: Yeni Talepler'de ada ya da ikona basınca profil açılır. Danışan olmuş üye danışan kaydına gider; olmamış üyede yalnız talepte verdiği bilgiler pencerede görünür.
- 69: kart görünümü listedeki bütün sütunları etiketiyle gösterir (`data-kart-etiketli` + `td[data-etk]`, kural ortak v3.css'te).

## Revizyon 36 · madde 73 (18.12.2026)
- `danisan/check-in-detay.html?id=<danışan>-<hafta>` eklendi: gönderilen form, geçen haftayla fotoğraf ve ölçü karşılaştırması, kilo ve uyum için iki ayrı grafik, önceki/sonraki, hazır yanıtlı yanıt kutusu. Hafta yazılmazsa son check-in açılır; `&yanitla=1` yanıt kutusuna iner.
- `danisan/check-in.html`: satır ayrıntıya gider. İşlemler: Check-in detayı, Yanıtla, Danışan Kartı, üç nokta. Eski yanıt penceresinin alanları ayrıntı sayfasında.
- `check-in.js` ve `check-in.css` iki panelde birebir aynı; fark yalnız `check-in-veri.js` (örnek veri). Yanıt tarayıcı oturumunda durur; gerçek sistemde sunucuya gider.
- Profile giden eylemin tek adı "Danışan Kartı" (`fa-address-card`). Henüz danışan olmayan talep sahibinde "Profili Gör" kalır.
- Hazır Yanıtlar listesine check-in için dört örnek yanıt eklendi.
- Test: iki panel birlikte Chromium 1440, Chromium 390 ve WebKit iPhone 15, tıklayarak 238/238.

## Revizyon 70 (18.12.2026)
- Yeni Talepler tek kart ve tek liste: Bekleyen, Geçmiş, arama ve Filtreler aynı satırda. Satırda Kabul Et, göz (talep detayı), üç nokta; ada basınca üye profili.
- Yeni işlemler: paket ve ilk görüşme saatiyle kabul, başka saat önerme, ek bilgi isteme, gerekçeli ret, başka antrenöre yönlendirme, kendine not.
- Karar oturum boyunca saklanır; sayaç, kontenjan, menü rozeti, Genel Bakış, Danışanlarım ve danışan kaydı aynı kararı gösterir.
- Test: `docs/v3/test-fit-antrenor-70.cjs`.

## Revizyon 36 · madde 74 panel ucu (18.12.2026)
- Siteden gönderilen check-in (`dadaCheckin:fit`, yalnız tarayıcıda) listede en üstte "Yanıt bekliyor" olarak görünür (Zeynep 3. hafta: örneğin yerine geçer, ikinci satır açılmaz). Sayaçlar, menü rozeti, Genel Bakış ve Danışanlarım'daki iş satırı aynı kaydı izler; açık sekme yenilenmeden güncellenir.
- Yanıt yazılınca kayıtta yalnız `durum` ve `yanit` değişir. Kayıtta tek yanıt var; "Yanıtı Düzenle" ve "Geri al" çalışır. Depolama kapalı ya da doluysa düz cümleyle söylenir, yazı silinmez.
- Enerji artık 5 üzerinden. Ölçüler iki panelde aynı: bel, kalça, göğüs, kol, üst bacak. Diyetisyende ayrıca isteğe bağlı yağ oranı var; "Plana uyan öğün" check-in'den çıktı. Gelmeyen ölçü "—". Ağrı bildirimi ayrı alan (`agri`), "Haftası nasıl geçti" ayrıntıda.
- Ortalama enerji (madde 82): aktif danışanların son check-in'inden hesaplanır (3,8 / 5); duran danışan katılmaz. Alt yazı "Son check-in’ler".
- Ortak okuma ve rozet `cekirdek/js/dis.js` sonundaki "madde 74" bloğunda; örnek kayıtlar `danisan/check-in-veri.js` içinde. Örnek kayda yazılan yanıt da tarayıcıda kalıcı durur ve siteye düşer.
- Test (iki panel birlikte, tıklayarak; Chromium 1440 ve 390, WebKit iPhone 15): site-panel zinciri 79/79, check-in ekranları 242/242.

## Revizyon 36 · madde 82, sayı tutarlılığı (18.12.2026)
- Değerlendirme (puan, adet, tavsiye, dağılım), yanıtlanan video ve toplam net artık aynı sayfadaki satırlardan hesaplanıyor: `veri/liste-sayac.js`.
- Listeye çekilenler: Genel Bakış ve İstatistik puanı, paket puanları, talep kabul oranı, yayın sayfasındaki talep sayısı, izin günlerinde etkilenen seans, yüz yüze bölge, bekleyen kazanç, Elif'in antrenman sayısı, YENIYIL15 başlangıcı.
- Açık: "Mesajlar" rozeti sabit (diet-admin). Seans zinciri aşağıdaki "kazanç zinciri" bölümünde kapandı.
- Test (iki panel birlikte; Chromium 1440, WebKit iPhone 15): 72/72.

## Revizyon 36 · madde 78 ve 79.4, Takvim (salon-form) (18.12.2026)
- `takvim/index`: tek kartta Takvim, Liste, Onay ve Talepler sekmeleri; Hafta, Gün, Ay görünümü. Adres: `?sekme=liste|onay`, `?gorunum=hafta|gun|ay`, `?tarih=2026-12-16`. Geri tuşu önceki sayfaya gider.
- Dosyalar: `takvim/takvim.js`, `takvim/takvim.css` (iki panelde birebir aynı, kaynak Fit). Veri `veri/takvim.js` ve `takvim/takvim-ortak.js` üzerinden; Müsaitlik ve seans formunda kaydedilen değişiklik takvime yansır. İptal edilen ve ertelenen seans takvimde yer tutmaz, Liste'de durur.
- `program/sablon`: Program Bilgileri, Günler ve Egzersizler, Haftalık Özet sekmeleri (2.892 pikselden en uzun sekmede 1.849 piksele).
- Test (son dosyalar; Chromium 1440 ve 390, WebKit iPhone 15): takvim, ay ve veri bağlantısı eksiksiz geçti. Gerçek iPhone'da denenmedi.
- Açık: Takvim'deki Liste sekmesi yeni eklenen ya da saati değişen seans kaydını henüz göstermiyor (`takvim-ortak.js` liste eşlemesi yalnız Seanslar sayfasında).

## Revizyon 36 · madde 82, seans ve kazanç zinciri (18.12.2026)
- Bu ay seans listesinden hesaplanır (`veri/takvim.js` ve tarayıcıda kaydedilen değişiklikler), kapanmış aylar kendi toplamıyla kalır (`veri/donem.js`). Hesap tek yerde: `veri/seans-ozet.js`, iki panelde birebir aynı.
- Okuyanlar: İstatistikler (kartlar, grafikler, danışan tablosu), Kazanç (kart, grafik, Aralık satırı, toplam), Genel Bakış kazancı, Danışanlarım katılımı. Bir sonuç yazılınca hepsi birlikte değişir.
- Aralık 6 seans, 3.708,12 ₺ net.
- İstatistik dönemleri Bu ay, Son 3 ay, Son 12 ay oldu; kapanmış aylar gün gün tutulmadığı için 30 ve 90 gün hesaplanamıyor. Aynı nedenle uzun dönemde doluluk "Veri yok", danışan tablosunda katılım yalnız bu ay.
- Elif: kalan seans 6 / 8 (paket 03.12.2026; 07.12 ve 09.12 seansları). Danışan kaydı ve seans ekranı sahiplerine yazıldı.
- Varsayım: online pakette seans başı kazanç yok; Diyetisyen Hareketler listesi böyle gösteriyor, teyit bekliyor.
- Test (iki panel birlikte; Chromium 1440, WebKit iPhone 15): zincir 160/160. Gerçek iPhone'da denenmedi.

## Revizyon 36 · madde 80 danışan seçicisi (18.12.2026)
- `program/atama.html` danışan listesinde tam ad, yanında örnek üye no ve arama var; ad ve numaralar `veri/danisanlar.js` dosyasından gelir.
- `program/atamalar.html` ve `danisan/check-in.html` "Danışan" süzgeçlerinde tam ad yazar. Tablo hücreleri ve sayfa başlıkları değişmedi.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, iki panel birlikte, tıklayarak 30/30.

## Revizyon 36 · madde 84 atama sayfaları (18.12.2026)
- `program/atamalar.html` satırlarında ve `program/atama.html` "Program şablonu" alanında şablonun küçük kapağı görünür; görsel yoksa tür ikonu. Formda şablon değişince kapak da değişir, yeni atamada şablon seçilene kadar gizlidir.
- Kapak `program/kapak.js` ve `.css` dosyalarından gelir. Atamalar'a yeni satır eklenirse satıra `sk-kapak` alanı da konur.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, tıklayarak 7/7.

### Genel testin yeni ekranlara uyarlanması (18.12.2026)
- `test-fit-antrenor-v3.cjs`: Mesajlar, check-in ayrıntısı, form videosu, takvim, müsaitlik, şablon sekmeleri, görüşme notu ve istatistik dönemleri yeni ekranlara göre güncellendi. Sabit tutar yerine ekranlar birbiriyle karşılaştırılır.
- Eklenen iki adım: yanıtlanan video ve yanıtlanan mesaj Genel Bakış'ta bekleyenlerden düşer.
- Yeni Talepler "Kabul oranın" sabit %82 idi; artık listeden hesaplanır (4 talebin 2'si, %50) ve karar verilince değişir.

## Revizyon 36 · madde 75 ve 77 (18.12.2026)
- Form Videoları menüden gizlendi, sayfaları duruyor; bağlantılar ilgili sohbete gidiyor. Beş örnek kayıt sohbette, video orada değerlendiriliyor.
- Geri bildirim artık düz metin (eski sayfada biçimli yazı vardı); sohbet mesajı düz metin olduğu için.
- Sohbet ekranı ortak bileşen: `ortak-v3/js/mesaj.js`, `ortak-v3/css/mesaj.css`; panelde `cekirdek/` altında birebir kopya. Kaynak değişince panel ve site kopyaları da yenilenir.
- Test: `docs/v3/test-mesaj-75-77.cjs [1440|390|iphone]`.

## Panelin bugünü: 14.12.2026 Pazartesi, 09.30 (18.12.2026)
- İki panel de aynı günü gösterir; `veri/panel.json` buna göre düzeltildi.
- Seanslar ve Takvim listesine dört tamamlanan seans eklendi: 02.12 Can, 07.12 Elif, 08.12 Mert, 09.12 Zeynep. "Bu ay tamamlanan" satırlardan sayılır.
- Test (iki panel; Chromium 1440, WebKit iPhone 15): aynı gün ölçümü 85/85, seans ve kazanç zinciri 160/160, sayı denetimi 72/72. Gerçek iPhone'da denenmedi.
- Menüdeki Mesajlar rozeti ve Genel Bakış'taki "Yanıt bekleyen mesaj" kartı sohbetteki Okunmamış sayısıyla aynı kaynaktan gelir (`cekirdek/js/dis.js`, sondaki blok). Örnek yazışma değişirse bloktaki `AYAR.ilk` de değişir. Test: `docs/v3/test-mesaj-rozet.cjs`.

## Revizyon 36 · madde 87 ve 88 (18.12.2026)
- 87: Egzersiz Kütüphanesi satırındaki "+" kalktı; işlev ⋯ menüsünde "Programa ekle". Menü bağlantısı satırın kaydını `data-tasi-kayit` ile taşır (`cekirdek/js/dis.js`). Diyetisyende satır "+" düğmesi yoktu.
- 88: Takvim 78'den önceki yumuşak hücreli tasarıma döndü (iki panelde aynı `takvim.js` ve `takvim.css`): 07.00–21.00 bütün saatler, katlama yok, kutu içinde kaydırma yok. Sekmeler, Hafta/Gün/Ay, bugün işareti ve onay rengi duruyor.
- Seansın değdiği saat tek hücredir; 12.00–12.30 seansından kalan yarım saat artık ayrıca gösterilmez (sayaçla aynı kural).
- Test: iki panel, Chromium 1440×900, 1280×680, 1180×700, 390 ve WebKit iPhone 15, tıklayarak 210/210.

## Revizyon 36 · madde 84 ve 85, ortak kapak ve onayı (18.12.2026)
- `program/kapak.js` ve `program/kapak.css` iki panelde birebir aynı dosya; biri değişince öbürüne kopyalanır. Marka yalnız yükleyen satırdaki `data-marka` ile verilir.
- Yayındaki programın kapağı onaydan sonra sitede değişir. Onay beklerken eski kapak program kaydında `onayliKapak` olarak durur (kural: program-sozlesme.md, "Kapak ve onay"). Önce program, sonra kapak yazılır.
- Kopyalanan şablon kapağın kendi kopyasını alır; iki kapak birbirini etkilemez.
- Test (Chromium 1440 ve 390, WebKit iPhone 15): `test-kapak-84.cjs` (iki panel), `test-kapak-onay-85.cjs`, `test-kapak-kopya-84.cjs`, `test-kapak-uctan-uca-85.cjs` (panel, admin onayı, site; iki marka). Gerçek iPhone'da denenmedi.

## Revizyon 36 · atama formunda yeni şablonlar (18.12.2026)
- `program/atama-sablon.js` (iki panelde birebir aynı): bu tarayıcıda kaydedilen ve kopyalanan şablonlar `program/atama.html` listesine eklenir, adı değişen hazır şablonun yeni adı görünür.
- Şablon listesindeki Danışana ata artık ad yerine şablon kimliğini taşır; kopya ve adı değişen şablon da seçili gelir.
- Test: `docs/v3/test-atama-sablon-85.cjs` (iki panel; Chromium 1440 ve 390, WebKit iPhone 15). Gerçek iPhone'da denenmedi.

## Satılmış paket çöpe taşınmaz (18.12.2026)
- Diyetisyendeki kural Fit'e alındı: `satis/paket-satilmis.js`. Listede satılmış satır `data-satilmis` taşır ve çöp düğmesi yoktur; toplu seçimden çıkar. Paket formunda kimlikler çöp düğmesindeki `data-satilmis-paketler` içindedir. İade edilmiş satış da satılmış sayılır.
- Paket Satışları'na yeni örnek satış eklenirse paketin kimliği iki yere de yazılır.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, tıklayarak 45/45.

### Müsaitlik tek yerden (madde 89, 18.12.2026)
Tasarım aynı kaldı, kullanım sadeleşti. Çalışma saatleri ızgaradan hesaplanan tek satır özet; "Saatleri Düzenle" gün listesini açar. Taralı saate dokununca o saat açılır. Süre, boşluk ve "Hazır Düzen" menüsü (dört düzen, Hızlı Kural, Günü Kopyala) tek sırada. Çoklu Seç düğmesi kalktı (masaüstünde sürükleme, telefonda uzun basma). Geri Al yalnız değişiklik varken görünür. Aralık daraltılınca görünmeyen saatler kayıtta `gizli` olarak durur; öbür sayfaların okuduğu `aralik` ve `acik` biçimi aynı. Dosyalar: takvim/musaitlik.html, .js, .css. Yayına alınmadı; kullanıcı onayı bekleniyor.

## Madde 90-92 ve alan denetimi (19.12.2026)
- Egzersiz Kütüphanesi: göz yalnız gösterir, düzenleme ⋯ > Düzenle ile `program/egzersiz.html`. Zorluk, ekipman, set ve tekrar ayrı açılır liste.
- Challenge formu: 5:4 kırpmalı kapak, kategori, süre, günlük görev, kanıt tipi, telafi, rozet, puan, kilometre taşları.
- Eklenen alanlar: program fiyatı ve dönemi, cinsiyet, video altyazısı; profil kapağı sitedeki oranda (21:5).
- Hesap hareketleri, değerlendirmeler ve destek listeleri salt okunur.
- Uzmanın değişikliği admin onayından sonra siteye çıkar; onaya kadar eski hâl durur. Sözleşme: `docs/v3/icerik-onay-sozlesme.md`.
- Test: `test-icerik-onay-90-92.cjs` 246/246, `test-alan-denetimi-92.cjs` 369/369 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi.
- Yayında değil; push ve Pages kullanıcı onayı bekliyor.

## Madde 96 · Müsaitlikte gün kopyalama (19.12.2026)

- Günü Kopyala penceresi kalktı. Gün listesinde her satırın sonunda Kopyala simgesi var; hedef seçilince hemen uygulanır, Geri al var. Hazır Düzen menüsündeki Günü Kopyala bu listeyi açar. Dolu saatler değişmez; ızgara ve düzen aynı kaldı. `takvim/gun-kopya.js`.
- Test: `docs/v3/test-saatler-dersler-96-103.cjs` 248/248 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 102 · Program haftaları süreden gelir (19.12.2026)

- Hafta sayısı programın süresinden gelir, en çok 52 hafta (formda ve kaydederken). Süre kısalınca dolu hafta silinecekse onay sorulur; vazgeçince eski süre kalır, onaylanınca Geri al var.
- Haftayı Kopyala seçilen haftalara o haftanın günlerini ve evresini yazar. Sonraki Haftalara Uygula yalnız o haftaya özel günleri ve evreyi taşır; her hafta tekrarlanan gün zaten bütün haftalarda vardır. Kayıt biçimi değişmedi.
- Sayfa: `program/sablon.html`. `program/atama.html` içinde plan yok, değişmedi. `cekirdek/js/program-form.js`, `cekirdek/js/program-ek.js` ve `cekirdek/css/program-ek.css` yönetici panelindekilerle aynı kalmalı.
- Test: `docs/v3/test-hafta-102.cjs` 309/309 (dört panel birlikte; Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.
