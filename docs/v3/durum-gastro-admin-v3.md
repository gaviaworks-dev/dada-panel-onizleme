# Gastro yönetim paneli · V3 durumu

Son güncelleme: 18.12.2026 · Sayfalar V2'nin dokunulmamış kopyasından betikle üretilir. Elle düzeltme yapılmaz; ayar değişir, sayfa yeniden üretilir.

## Modüller
| Modül | Sayfa | Durum |
|---|---|---|
| Tarifler, Püf Noktaları, Menüler, Gastro TV, Taksonomi (tarif) | 16 | bitti (14 üretildi, `index` ve `tarif` onaylı örnek, tasarımı değişmedi) |
| Mutfağa Giriş, Ansiklopedi, Sözlük, Ölçü, Sofra (mutfak) | 15 | bitti |
| Şefler, Rozet, Paket, Fatura, Kupon, Ödeme (sef) | 17 | bitti |
| Mobil | 11 | bitti |
| Kids | 23 | bitti |
| Health | 14 | bitti |
| Üyeler (uye) | 24 | bitti (4 yeni inceleme sayfası) |
| Üye Etkileşimi (push) | 2 | bitti |
| Sosyal Medya | 3 | bitti |
| Site Yönetimi (reklam hariç) | 20 | bitti |
| Genel Bakış | 1 | bitti |
| Sistem (`cekirdek/`, raporlar hariç) | 55 | bitti |
| Giriş, şifre ve hata ekranları (`cekirdek/kimlik-yetki/`) | 12 | kendi düzeninde bırakıldı; menüsüz ekranlar. `giris` ve `dogrulama` içinde "Prototip" yazısı "Önizleme" oldu |
| Reklam Satış, `site/reklam*`, raporlar | 34 | dokunulmadı; reklam ve rapor ajanlarında |
| `index.html` | 1 | yönlendirme, dokunulmadı |

## Denetim (`denetle.cjs`, 248 sayfa)
| Kural | Önce (sayfa) | Şimdi |
|---|---|---|
| G31 çok satır / uzun / sayı | 105 / 77 / 31 | 0 |
| Ortak 3 ek kart | 85 | 0 |
| G57 | 79 | 0 |
| G82 son güncelleme | 76 | 11 |
| G32 siteye giden düğme | 15 | 27 (⋯ menüsünde, bilerek) |
| G25 editör | 68 | 0 |
| G17 | 56 | 0 |
| Ortak 2 başlık küçük | 54 | 0 |
| G20 | 29 | 0 |
| G61 sıra girdisi | 27 | 1 |
| G9/G72 satır içi arama | 20 | 2 |
| G2 · isteğe bağlı · Ortak 5 · G33 · G49 · G86 | 20 · 19 · 19 · 10 · 9 · 9 | 0 |
| G1 tek sekme | 11 | 1 |
| Görseller sekmesi · yuvarlak düğme | 2 · 1 | 0 |

Kalanların nedeni:
- **G82:** `uye/formlar` (Sitedeki Formlar; koddan gelen sabit liste), `health/malzemeler` (Serbest Adlar; kayıt değil, tariflerdeki ad), `sef/fatura`, `sef/paketler` (özellik matrisi), `site/aktarim`, `dil-ceviri`, `gorevler`, `index`, `kapsam`, `partner-basvurulari` listelerinin kendi tarih sütunu var ya da satır bir kayıt değil. `reklam-satis/takvim` reklam ajanında.
- **G61:** `uye/destek`: "Öncelik" Acil/Yüksek/Normal/Düşük listesi; sıra değil, denetimin yanılması.
- **G9/G72:** `sosyal-medya/gonderi`, `uye/duyuru`: alanı ortak bileşen çiziyor; istek dosyasında.
- **G1:** `sosyal-medya/gonderi`: yeni gönderide tek sekme görünür, kayıtlı gönderide öbürleri açılır.

## Testler
| Test | Kapsam | Geçti | Kaldı |
|---|---|---|---|
| Uçtan uca, 1440 px | 213 sayfa | 1444 | 0 |
| Uçtan uca, 390 px | 213 sayfa | 1446 | 0 |
| Uçtan uca, 390 px Safari motoru | 213 sayfa | 1446 | 0 |
| Siteye gitme, yeni sürükleme, Görüş Bildir alanları (1440, 390, Safari) | 189 adım | 189 | 0 |
| Toplu durum işlemleri, 1440 px | 68 düğme | 68 | 0 |
| Kapanışta eklenen ekran ve pencereler (1440, 390, Safari) | 120 adım | 120 | 0 |
| `pencere.cjs` (Ekle ve Düzenle pencereleri) | 13 sayfa, 27 pencere | 27 | 0 |
| `mobil.cjs` (iPhone profili, Safari motoru) | 248 sayfa | 0 bulgu | |
| Çift bildirim: her sayfada bildirim veren düğmeler ve sıralama (1440, 390, Safari) | 3 × 104 düğme, 23 sıralama | çift 0 | 0 |
| Sitedeki Formlar ayrıntısı ve Medya süzgeçleri (1440, 390, Safari) | 54 adım | 54 | 0 |
| Telefonda art arda beş bildirim | 390 | en çok 2 görünür | 0 |
| Moderasyon: satır düğmeleri durumdan (çekirdeğin `data-durum-icin` kuralı; 1440, 390, Safari) | 9 adım | 9 | 0 |

- Son koşu 18.12.2026 01.20, kişi temizliği ve çekirdeğin 18.12 sürümünden sonra. Safari'de bir koşuda `kids/donemler-kayit` blok adımı yük altında bir kez kaldı; tek başına üç kez ve son tam koşuda geçti.
- Gereksizleşen geçici çözüm: moderasyondaki Karar ver / Geri Al düğmelerini gizleyen `panel-ek.css` kuralı kalktı; düğmeler çekirdeğin `data-durum-icin` kuralıyla çalışıyor. Arama kutusu kuralı (istek 1) ve izin kartındaki "Özel izinler" hücresi kuralı duruyor; çekirdek bunları karşılamıyor.
- Bildirimsiz kalan üç düğme (`guvenlik` Kaydet, `rol` ve `izin-grubu` Güncelle) değişiklik yokken basıldı; beklenen davranış.
- İzin grubu telefonda: ortak dosyaya bu gece eklenen kart görünümünde "Özel izinler" hücresi sıkışıyordu; `panel-ek.css` içinde tam satıra alındı.
- **Gastro TV tarif bağı:** sayılar, iki sekmede süzgeç, sekmeler arası bağlantı ve video formu 1440, 390 ve Safari'de 39/0.
- **Kuponlar:** üç örnek kupon eklendi; Aktif Yap, Durdur ve Arşivle satırda denendi, geçti.
- **Safari:** `site/gorev` 9/0 ve `site/menu` 12/0, tek başına.
- Bir önceki tam koşuda Safari'de `kids/rehber-kayit` "çöpe taşı" adımında bir kez kaldı. Tek başına üç kez ve son tam koşuda geçti; nedeni bulunamadı.
- **Denenemeyen:** Onur Listesi'nde örnek sezon yok; Sezonu Aç ve Sezonu Kapat düğmeleri satırda denenmedi.
- Gerçek telefonda denenmedi.

## V2 ↔ V3 karşılaştırması
Sayfalar yeniden üretildikten sonra `karsi.cjs` ile tarandı. Alan ya da işlev kaybı bulunmadı. Yeri değişenler:
- Salt okunur değerler (tür, kullanım, ders sayısı, son çeviren, boyut, yükleyen, en az yıllık ücret…) bilgi kartında.
- Health istisnasında "Uyarıda sorulacak alerjenler" listeden kayıt sayfasına taşındı.
- Elle sıra girdisi listede sürüklemeye, çeviri tablosu üstteki dil düğmelerine ve Çeviri Durumu kartına döndü.
- Duyurular (Taslaklar / Planlanan) ve İletişim Kayıtları (Gönderilenler / Kuyrukta) ikişer sekmeydi ve aynı kayıtları iki kez basıyordu; tek liste oldu, sekmeler durum çipine döndü.

## Canlı ↔ V3 karşılaştırması
**Kaynak:** `gastro-statik-demo` çalışma kopyası, dal `statik/demo-dolu-20261213`, commit `0947e18378` (13.12.2026). `~/Downloads/dadagastro-statik-2026-12-13` bu commit'in çıktısı. Yönetim ekranları en dolu ve en yeni dal bu (124 yönetim şablonu).

| Öteki dal | Commit | `resources/views` ve `routes` farkı |
|---|---|---|
| `icerik/sef-200-20261210` | `7e6314b53b` | yalnız `routes/api.php` |
| `icerik/kids-v3-20261210` | `7cb0219fc1` | yalnız `routes/api.php` |
| `taban/canli-20261209` | `c2fd593de2` | yalnız `routes/api.php` |
| `fix/hero-galeri-20261210` | `06e2f66966` | 2 site sayfası, yönetim yok |
| `feat/kids-v3-yukleme` | `90b2d5e2a1` | 1 site sayfası, yönetim yok |
| `feat/social-baglanti` | `3aad2744aa` | fark yok |
| `origin/main` | `883ac1d30c` (22.11) | daha eski |

Ekim'den kalan beş eski çalışma kopyasında (`gastro-api-hak`, `-sikayet`, `-silme`, `-yeni-taban`, `gastro-de-prova`) commit edilmemiş değişiklik var; ayrıntılı karşılaştırılmadı. `admin-etiket-kurallari` ekranının dosyası duruyor ama en yeni dalda adresi yok; V3'e eklenmedi.

**Düzeltme:** önceki raporda "bilinen eksik alan ya da işlev kalmadı" yazmıştım; yanlıştı. Kapanış turunda aşağıdaki eksikler çıktı ve eklendi:
- **İçerik inceleme ekranı:** `uye/icerik-inceleme` (yeni tarif), `-duzenleme`, `-puf`, `-video`. Önizleme, alanlar, değişiklik özeti, geçmiş, kontrol listesi, not ve karar. Onay için iki madde, düzeltme ve ret için not zorunlu; oynatılabilir kaynağı olmayan video onaylanamaz.
- **Moderasyon:** yorum ayrıntısı, Karar Ver penceresi (gizle, uyar, sil, askıya al, engelle), İşlem Gerekmez, Kararı Geri Al, dört durum çipi.
- **Paket alımı:** iade talebini onayla / reddet (not zorunlu). **Şef abonelikleri:** ödeme talebini Ödendi işaretle (tarih ve banka referansı).
- **Üye detayı:** Dolabım özeti, sınırsız yapay zekâ anahtarı. **Yapay zekâ işi:** alternatif tarifler ve eksik malzemeler.
- **Kolonlar (baştan kapalı, Kolonlar menüsünden açılır):** faturalar (Ara toplam, KDV, Vade, Vergi dairesi), paket alımları (Dönem, Başlangıç, Bitiş, Kupon), videolar (Süre, İzlenme, Beğeni, Ray notu, Bağlı tarif).
- **Duyurular:** Yayında, Süresi doldu, Pasif, Durduruldu, Arşivlendi; Yayınla, Durdur, Arşivle; alan ve hedef grup süzgeci.
- **Görüş Bildir:** Formlar › Sitedeki Formlar'da satırın penceresi beş konunun (Öneri, Soru, Teknik sorun, İhlal bildirimi, Puan) alanlarını, zorunluluğunu ve seçeneklerini gösterir. Beş formun satırında "Sitede Görüntüle" var.
- **Sitedeki Formlar ayrıntısı** (18.12.2026): beş formun her birinde canlıdaki ayrıntı ekranının içeriği: alanların türü, zorunluluğu, sınırı ve notu; gönderim kuralları (kim gönderebilir, gönderim sınırı, spam kalkanı, doğrulama); seçim listeleri. Değerler canlının gönderim uçlarındaki doğrulama kurallarından, rota sınırlarından ve spam kalkanı ayarından alındı. Canlıda bu ekranda Kaydet yok, alanlar sitede sabit; V3'te de salt okunur. Canlıdaki "N gelen" sayısı ve türlere dağılımı konmadı (canlı sayıdır). Teklif formunda Ekler ve Seçtiğin alanlar "Çoklu seçim · en çok 10 / 60" yazıldı (canlı ekranda "Metin · en çok 10 karakter" görünüyor, kural dizi sınırı); Konum seçenekleri canlıda tablodan geldiği için sayı yerine "Global ya da etkin ülke ve şehirler" yazıldı; captcha satırı "Sağlayıcı anahtarı tanımlıysa açık" (canlıda ortam ayarına bağlı).
- **Medya süzgeçleri** (18.12.2026): canlıdaki Kullanılmayanlar sekmesi "Kullanım: Kullanılmayanlar" süzgeci oldu; Kullanılmayan dosya sayaç kartı bu süzgeci açar. Canlıdaki Yükleyen ve Boyut (1 MB altı, 1–10 MB, 10 MB üstü) süzgeçleri de eklendi.
- **Sistem bildirimleri:** Ata, Görüldü, Sessize Al, Çözüldü, Arşivle; kaynak ve atanan süzgeci.
- **Sayfalar ve SEO:** Yayınla, Yayından Kaldır, Kopyala; şablon ve arama motoru süzgeci. Güncelleyen süzgecindeki bozuk adlar düzeldi.
- **İletişim kayıtları** altı durum · **Onur listesi** Sezonu Aç / Kapat · **Yönlendirmeler** Test Et · **Dil ve Çeviri** Onaya Gönder, Yayınla, Eksik Çeviri Raporu · **Medya** klasör süzgeci · **Formlar** dördüncü sekme Sitedeki Formlar.
- Kuponlar, ödemeler ve paket alımlarında iki süzgeç aynı anahtarı paylaşıyor, birbirini eziyordu; düzeldi.

Önceki turda eklenenler:
- **Geri Bildirimler** ekranı V2'de de yoktu: `uye/formlar` içine "Gelen Kayıtlar" sekmesi (tür ve kaynak süzgeci, Okundu / Çözüldü / Spam / Yeniye Al, ayrıntı penceresi).
- **Serbest Adlar:** `health/malzemeler` ikinci sekme.
- **Genel Bakış:** süzgeçler (tarih, proje, durum, paket, ödeme yöntemi), Panoyu Dışa Aktar, açık destek talebi, Son Hareketler, Son Kayıtlar, Hızlı İşlem.
- **Toplu durum düğmeleri:** Kids ve Health listeleri, kuponlar, paketler, rozetler, püf noktaları, hazır menüler, yasal metinler, servisler. Düğmeler satırın durumunu değiştirir; V2'de bir kısmı yalnız bildirim gösteriyordu.
- **Süzgeçler:** Kids ve Health'te görsel, çeviri, dizin, grup, hukuki onay, kapak, logo, ikon, gözden geçirme. Faturada Kesildi / Gönderildi / İade edildi; püfte Düzeltme istendi / Reddedildi / Yayından kaldırıldı.
- **Gastro TV:** "30 Saniyede Tat sırası" alanı (yalnız kısa videoda görünür).
- **Sistem:** sayfa formunda dört arama motoru ve altbilgi anahtarı, izin grubunda canlı modül listesi, sistem durumunda Yapılandırma ve Disk, ayarlarda Örnek Fatura Üret.
- **Üye detayı:** Destek geçmişi, Mutfak defteri, Alışveriş listeleri, İşlem geçmişi başlıkları.

Bu turda bulunan ve düzelen hatalar: ayarlardaki Sosyal medya hesapları listesi yanlış sekmeye düşmüştü; 32 sayfada seçim penceresi menünün arkasında açılıyordu; telefonda boş bildirim kutusu sekmeleri örtüyordu. Son ikisi çekirdekte de düzeldi; `panel-ek.css` içindeki geçici kural kaldırıldı, Çeviri / Grup / servis hapları geri geldi.

## Aynı tür sayfalar
| Tür | Sayfalar | Örnek alınan | Ortak hale gelenler | Farklı kalanlar ve nedeni |
|---|---|---|---|---|
| Tarif | `tarif/tarif`, `kids/tarifler-kayit` | `tarif/tarif` | Detay · Malzemeler · Hazırlanış sırası, Spot, editör, sağda Yayın ve Çeviri Durumu; yaş, kıvam, dönem, porsiyon ve alerjenler tek "Kids Bilgileri" bölümünde | Kids'te kapak, video, galeri ve SEO yok: kayıt Gastro tarifine bağlanıyor, bunlar oradan geliyor (canlı form da böyle) |
| Yazı | `tarif/puf`, `kids/rehber-kayit`, `health/yazilar-kayit`, `mutfak/ders`, `madde`, `sofra` | `tarif/tarif` | Detay ilk sekme, kapak en üstte, büyük başlık, Spot, editör, bölümler sayfa içi blok | Püfte SEO sekmesi var, öbürlerinin canlı formunda SEO alanı yok. Dersin Teknik / Kontrol / Görev / Test sekmeleri ve Health hukuki onayı yalnız o türe ait. Madde canlıda durum taşımadığı için Yayın kartı yok |
| Kategori / terim | `tarif/taksonomi-terim`, `puf-kategorisi`, `mutfak/sozluk-kategorisi`, `ansiklopedi-kategorisi`, `terim` | `taksonomi-terim` | Ad, adres, ikon seçici, Çeviri Durumu | Taksonomide sayfa açıldığı için görsel ve SEO var; küçük kategoriler tek form |
| Kişi | `sef/sef`, `kids/uzmanlar-kayit`, `uye/uye`, `cekirdek/kullanicilar/okur`, `uye` | `sef/sef` | Fotoğraf üstte, ad, kısa tanıtım, profil metni | Üye ve kullanıcıda herkese açık profil alanı yok; hesap, izin ve onay kayıtları var |
| SSS | `site/sss-soru`, `health/sss-kayit` | `site/sss-soru` | Soru büyük başlık, cevap editör, Yayın kartı | Health sorusu mod ve dil başına hukuki onay taşır, kısa cevap ve SEO alanı yok |
| Ayar | `mobil/index`, `ai-ayarlari`, `cekirdek/site-ayarlari`, `gastro-ayarlar`, `gastro-servisler` | – | Liste ve ayar ayrı sekme, açma kapama anahtarı, altta tek kayıt çubuğu | Alanlar modüle özgü |

## Kaldırma adayları (karar kullanıcının; hepsi yerinde duruyor)
| Modül | Alan | Neden gereksiz | Canlıda |
|---|---|---|---|
| Üye duyurusu | ikinci Adres ve Yayın Zamanı | aynı bilgi iki yerde | duyuru ekranı yok; V2'den |
| Üye duyurusu | Öne Çıkar, Ana Sayfada | duyurunun yayın yeri zaten seçiliyor | duyuru ekranı yok; V2'den |
| Destek talebi | Etiketler | konu ve öncelik yeterli; süzgeci yok | yok; V2'den |
| Video | Kuyruk sırası, 30 Saniyede Tat sırası | listede sürükleyerek verilebilir | video formu |
| Site SSS | Öne Çıkar, Ana Sayfada, Dil | sıra listede, dil üst çubukta seçiliyor | yok; V2'den |
| Arama kuralı | Sonuç önceliği | liste sırası yeterli olabilir | yok; V2'den |
| Genel Bakış | Proje süzgeci | Gastro panelinde öteki markalar | genel bakış |

## Kısayollar: hangisi canlıda var
Satırlar `gastro-statik-demo/resources/views/turetilmis/admin/` içinden.

| Kısayol | Canlıda | V3 |
|---|---|---|
| Sürüm geçmişi | Yalnız `admin-sayfa-form:199-201`, düğme gizli; sürüm tutan tablo yok | Aday listesinde, eklenmedi |
| Denetim izi bağlantısı | `admin-paket-alim-detay:158`, `admin-moderasyon:163`, `admin-icerik-onaylari:174`, `admin-ayarlar:195-196`, `admin-genel-bakis:326`, `parcalar/onay-inceleme-gecmis:14,17` | Paket alımında ve inceleme sayfalarında ⋯ menüsü; ötekilerde başlıkta ya da kartta. Tarif formunda canlıda yok |
| Kayıt özeti | `admin-sss-form:308`, `admin-sss-konu-form:270`, `admin-bildirim-form:301`, `admin-kupon-form:326`, `admin-paket-form:338`, `admin-saklama-suresi-form:245`, `yonetim/health/mod-form:142-144`, `yonetim/kids/uzmanlar/inceleme:64` | Yayın kartının altında küçük satır (Yayın kartı yoksa kayıt çubuğunda) |
| Kayıt özeti (zaten vardı) | `admin-gorev-form:235`, `admin-barkod-urunu-form:241`, `admin-uye-form:310`, `yonetim/health/istisna-form:78` | Yerinde |
| Liste başında "… gör" | `admin-tarifler:163`, `ansiklopedi:165`, `sozluk:165`, `mutfaga-giris:172`, `olcu-birimleri:157`, `sofra-duzeni:176`, `yemek-modu:166`, `hazir-menuler:160`, `video:176`, `video-kurgu:175`, `paketler:150`, `sefler:167`, `rozetler:158`, `puf-noktalari:166`, `menu:152`; Kids ve Health listeleri | **Geri kondu:** 28 listede başlığın sağındaki ⋯ menüsünde "Sitede Görüntüle". Paketler'de "Üye Yüzünü Gör", Şefler'de "Kayıt Sayfasını Gör", Rozetler'de "Üyenin Rozet Sayfasını Gör". "Canlıdaki bir şey eksilmez" kararı G32'nin önüne geçti |
| Elle sıra girdisi | `hazir-menu-form:247`, `sayfa-form:322`, `mutfaga-giris-form:341`, `olcu-tablosu-form:213`, `video-form:267,287,401`, `video-seri-form:254`, `acilis-vitrini-form:182`, `paket-form:239`; Kids `rehber/form:140`, `tarifler/form:90`, `riskli/form:80`, `uzmanlar/form:46`, `malzeme-anahtarlari/form:59`, `vitrin/form:59` | **Geri konmadı.** G61: listede sürükleme; bu formların hepsinin listesinde var |
| Listede sürükleme | Health Modlar, Yazılar, SSS, İkame, Kurumlar (`routes/yonetim/health.php:31-68`), Taksonomi (`routes/yonetim/a1.php:118`) | **Bu turda eklendi.** Koşul canlıdaki gibi: arama ve süzgeç açıkken kapalı; Yazılar, SSS ve İkame'de yalnız tek mod seçiliyken; Ansiklopedi kategorileri alfabetik, sıralanmaz |

Tarif formu (`admin-tarifler-form:206-211`) canlıda yalnız "Tarifi sitede gör" taşıyor; o zaten var. `tarif.html` ve `tarif/index.html` değişmedi.

Canlıda düğmesi gizli ya da çalışmayan, bu yüzden eklenmeyenler: Klasöre taşı, Yeni klasör, toplu Etiketle / İndir, 404 kayıtları, Dil ekle, toplu Değişken doğrula, toplu Yeniden gönder, Süre uzat, Seriden çıkar, Taslak kaydet.

## Canlı menü → V3 sayfası
| Canlı | V3 |
|---|---|
| Genel Bakış | `kontrol-paneli/index` |
| Sayfalar ve SEO | `cekirdek/sayfalar/gastro-sayfalar`, `gastro-sayfa` |
| Taksonomi | `tarif/taksonomi`, `taksonomi-terim` |
| Arama Yönetimi | `site/arama`, `arama-kurali` |
| Tarifler · Püf Noktaları | `tarif/index`, `tarif` · `tarif/puf-noktalari`, `puf` |
| Mutfağa Giriş (ders, konu) | `mutfak/index`, `ders`, `konu` |
| Ansiklopedi · Sözlük | `mutfak/ansiklopedi`, `madde` · `sozluk`, `sozluk-kategorileri`, `terim` |
| Ölçü Birimleri · Sofra Düzeni | `mutfak/olcu-birimleri`, `olcu-birimi`, `olcu-tablosu` · `sofra-duzeni`, `sofra` |
| Video, kurgu, seri | `tarif/video`, `video-duzenle`, `video-kurgu`, `video-seri` |
| Yemek Modu, Hazır Menüler | `tarif/ne-pisirsem`, `yemek-modu`, `yemek-modu-eksen`, `hazir-menuler`, `hazir-menu` |
| Üyeler, üye, izin grubu | `uye/index`, `uye-detay`, `uye`, `cekirdek/kimlik-yetki/izin-gruplari`, `izin-grubu` |
| Paket Alımları · Şef Abonelikleri | `sef/paket-alimlari`, `paket-alim` · `sef-abonelikleri`, `sef-abonelik-plani` |
| Ödemeler · Faturalar | `sef/odemeler` · `faturalar`, `fatura` |
| Destek · Geri Bildirimler | `uye/destek`, `destek-talep` · `uye/formlar`, "Gelen Kayıtlar" sekmesi |
| Reklam Teklifleri, Reklam, Raporlar | `reklam-satis/teklifler`, `site/reklam*`, `cekirdek/raporlar` (öteki ajanlarda) |
| SSS | `site/sss`, `sss-soru`, `sss-konu` |
| İçerik Onayları | `uye/icerik-onaylari` |
| İçerik Onayları › İncele (yeni tarif, düzenleme, püf, video) | **bu turda eklendi:** `uye/icerik-inceleme`, `-duzenleme`, `-puf`, `-video` |
| Moderasyon, yorum ayrıntısı | `uye/moderasyon` (pencere bu turda eklendi), `degerlendirmeler` |
| Çeviri Eksikleri | `site/kapsam` |
| Rozetler | `sef/rozetler`, `rozet` |
| Mobil Ayarlar, AI Ayarları, AI İşleri | `mobil/index`, `ai-ayarlari`, `ai-isleri`, `ai-isi` |
| Saklama Süreleri · Barkod Ürünleri | `mobil/saklama-sureleri`, `saklama-suresi` · `barkod-urunleri`, `barkod-urunu` |
| Dolabım İstatistik · Açılış Vitrini | `mobil/dolabim-istatistik` · `acilis-vitrini`, `acilis-vitrini-kalemi` |
| Kids: Tarifler, Riskli Liste, Malzeme Sözlüğü, Dönemler, Besinler, Güvenli Kesim, Mevsim, Rehber, Uzmanlar, Vitrin, Araç Verileri | `kids/index`, `riskli`, `malzeme-anahtarlari`, `donemler`, `besinler`, `kesim`, `mevsim`, `rehber`, `uzmanlar` (+ `uzmanlar-inceleme`), `vitrin`, `arac-verileri` ve kayıt sayfaları |
| Health: Modlar, Yazılar, SSS, İkame, Kurumlar, İstisnalar, Malzeme Kuyruğu | `health/index`, `yazilar`, `sss`, `ikame`, `kurumlar`, `istisnalar`, `malzemeler` ve kayıt sayfaları |
| Log Kayıtları | `cekirdek/denetim-izi/gastro-log`, `loglar`, `log` |
| Menü · Yasal Metinler | `site/menu` · `cekirdek/yasal-metinler/gastro-metinler`, `gastro-metin` |
| Paketler · Kuponlar | `sef/paketler`, `paket` · `kuponlar`, `kupon` |
| Ayarlar | `cekirdek/site-ayarlari/gastro-ayarlar` |
| Entegrasyonlar · Görevler · Sistem Durumu | `cekirdek/entegrasyonlar/gastro-servisler`, `gastro-servis` · `site/gorevler`, `gorev`, `gorev-plan` · `cekirdek/sistem-sagligi/gastro-durum` |
| Canlıda kapalı (`config/yonetim.php:38-49`): Medya, Yönlendirmeler, Şefler, Onur Listesi, Bildirim Şablonları, Dil ve Çeviri, Sistem Bildirimleri, İçe/Dışa Aktarım, Duyurular, Formlar, İletişim Kayıtları | `site/index`, `yonlendirmeler`, `dil-ceviri`, `aktarim`; `sef/index`, `onur-listesi`; `uye/bildirim-sablonlari`, `sistem-bildirimleri`, `duyurular`, `formlar`, `iletisim-kayitlari` |

Karşılığı olmayan ekran kalmadı (reklam ve rapor ekranlarını ilgili ajanlar denetliyor). Bilinen küçük eksikler kapandı (18.12.2026): Medya'da Kullanılmayanlar, Yükleyen ve Boyut süzgeçleri; Sitedeki Formlar'da alan türü, sınırı ve gönderim kuralları.

## Kullanıcıya sorulacaklar
1. Yukarıdaki kaldırma adaylarından hangileri gitsin?

Karara bağlananlar: tarif etiketleri, özellikleri ve püf kategorileri ayrı kalır; Kuponlar menüde kalır; Geri Bildirimler sekme olarak kalır; saklama süresi grup varsayılanı şimdilik salt okunur.

## Sunucu işi gerektirenler
- Video formunda altyazı dosyası, kart özeti, kazanımlar, uyarı ve videodan seriye bağlama: formda var, canlıda kaydedilmiyor.
- Saklama süresi grup varsayılanının panelden değiştirilmesi. Şimdilik salt okunur görünür.
- Medya'da "Kullanılmayanlar" süzgeci: önizlemede yalnız "Hiçbir kayıtta kullanılmıyor" yazan örnek satır kullanılmayan sayılıyor; gerçek liste için her dosyanın kullanım sayısı sunucudan gelmeli.
- "Son güncelleme" tarihi: V2'de tarihi olmayan listelerde sunucunun bu bilgiyi vermesi gerekir.

## Önizleme verisi (gerçek sanılmasın)
- Gastro TV tarif bağı: 37 videonun 7'si bağlı değil (6 Videolar, 1 30 Saniyede Tat), 30'u bağlı. Yedinin beşi canlı "Tarife bağlı değil" süzgecinin 13.12.2026 çıktısından; kalan ikisi canlıdaki iki deneme videosunun yerindeki taslaklar. 30 eşleşme canlının örnek video kataloğundan (`scripts/deploy/video-dolu-20261107/katalog.json`); tarif adları oradaki adreslerden yazıldı, canlıdaki başlıkla harfi harfine aynı olmayabilir. Bu tarifler 22 satırlık örnek tarif listesinde yok.
- Örnek kayıtlar: üç kupon (ORNEK10, ORNEK20, ORNEKTASLAK), T-2207 iade talebi, Nilay Erdoğan ödeme talebi, #4182 yorum bildirimi, içerik onaylarındaki Tereyağlı Menemen, Pirinci tane tane pişirmek ve Beş Dakikada Kabarık Peynirli Omlet.
- Duyuruların durumu kendi yayın aralığından, 05.09.2026'ya göre hesaplandı; Planlanan kartı bu yüzden 1.
- Sayfalar listesinde şablon adresten çıkarıldı; arama motoru bilgisi hepsinde "Görünüyor" örneğidir.
- "Son güncelleme" tarihleri, tarihi olmayan listelerde örnektir.
- Kids ve Health'te yeni süzgeçlerin çeviri, dizin ve hukuki onay değerleri örnektir; görsel var/yok bilgisi canlı kopyadan, besin grubu addan çıkarıldı.
- Boş açılan arama kuralı, çeviri anahtarı, medya dosyası, yönlendirme, Health istisnası ve Kids tarifi örnek kayıtları listedeki satırın bilgileriyle dolduruldu.
- Genel Bakış süzgeçleri önizlemede sayıları değiştirmez.
- İzin grubundaki modül listesi canlı listeyle değişti; V2'de kalan ve Gastro'da olmayan haber modülleri (Canlı Anlatım, Dosyalar, Takvimler, Resmî ilanlar) çıktı.

## Herkese açık önizleme temizliği (18.12.2026)
Temizlik `arac/temizle.cjs` ile her üretimde kendiliğinden yapılır; elle yapılan `tarif/index`, `tarif/tarif` ve `cekirdek/js/ui-kit.js` aynı betikle bir kez geçirildi.
- **Kişi adları:** "Yasin Yavuz" → "Selim Örnek" (`selim-ornek`, `selim@dadagastro.ornek`, baş harfler SÖ): Üyeler'deki satır kimliği, Medya, İçe/Dışa Aktarım, Sayfalar (güncelleyen süzgeci dâhil), Gastro Log, Genel Bakış son işlemler. Bir kişi adı → "Mete Örnek" (`mete-ornek`, MÖ): Medya ve Sayfalar. `cekirdek/css/yazi.css` notundaki "Yasin Bey" → "ekip". "Beyar" hiçbir dosyada yok.
- **IP:** Gastro Log'daki maskeli adresler (88.243.11, 85.34.90, 78.180.4) belgeleme aralıklarına (203.0.113, 198.51.100, 192.0.2) çevrildi. Öbür sayfalardaki IP'ler zaten bu aralıklarda.
- **Telefon:** 05279999999 sayfalarda yok. Yalnız `assets/ornek-raporlar/veri.js` içinde, ondalık sayının basamakları olarak geçiyor (0,0527999…); telefon değil, değiştirilmedi. Öbür numaralar maskeli (`+90 5•• ••• •• 41`) ya da `+90 555 000 …` örnek numarası.
- **E-posta:** hepsi `@ornek.dadagastro.test`, maskeli ya da kurumsal (`kvkk@dadagastro.com`).
- **Canlı kopyayla karşılaştırma:** canlı yönetimdeki üye, AI işi ve log satırlarındaki adlar önizlemedekilerden farklı; ortak adlar yalnız örnek veri kümesinden (Demo Üye, Elif Demir, Mert Kaya, Selin Arda) ve sitede herkese açık bir şef. Serbest metinlerde gerçek kişi yazısı bulunmadı; ortak olanlar "Örnek mesaj metni.", örnek tarif açıklaması ve deneme planı adları.
- **"Prototip":** bildirimlerdeki "(prototip)" ve "(CSV, prototip)" kalktı (16 düğme, 9 sayfa); üst bardaki "Prototip rol değiştirici" → "Önizleme rol değiştirici"; `ui-kit.js` içindeki "Prototipte yalnızca…" → "Yalnızca…". Kalanlar yalnız ortak dosyaların açıklama satırlarında (görünmez).
- **Başkalarında kalan:** reklam ve rapor sayfalarında (34 sayfa) "Prototip rol değiştirici" duruyor; `reklam-satis/teklif.html` içinde Bir kişi adı ve `<kişi>@ornek.dadagastro.test` var.
- **Üretim:** sayfanın üst bölümü (yan menü, üst bar) artık hedefteki sayfadan alınıyor; yeniden üretim başka ekiplerin menü değişikliklerini geri almaz.

## Revizyon 36 (18.12.2026)
- **15 Görsel en üstte:** Push bildirimi, reklam kreatifi, reklam veren (logolar) ve reklam noktası formlarında görsel bölümü forma ilk sıra alındı. Yerinde kalanlar: site ayarlarındaki logo ve favicon, SEO paylaşım görseli, adım görselleri, Kids kesim formundaki yaşa göre üç fotoğraf, sosyal medya gönderisi (görsel bağlı içerikten gelir).
- **16 Tek yönetim ekranı:** Mutfağa Giriş'e "Başlangıç Rotası", Gastro TV'ye "Vitrin" sekmesi eklendi (sıra, kart metni, yer, tarih, sıradaki videolar). Ders, video ve seri formunda yalnız anahtar ve bağlantı kaldı; eski alanlar `data-canlida-durur` ile gizli.
- **20 Yayın kutusu:** karşılığı olmayan alanlar gizlendi: SSS sorusu (Yayın Zamanı, Öne Çıkar, Ana Sayfada), duyuru (Öne Çıkar, Ana Sayfada), yönlendirme (Başlangıç), form tasarımı (yayın ve kapanış tarihi, saklama süreleri), sayfa (Footer'da Göster, Sayfa Dizininde Göster). Videodaki kaydedilmeyen üç alan da gizli (altyazı, uyarı metni, kazanımlar).
- **33/36:** üst sağ düğme sekmeye göre değişiyor (12 ekran). Gastro TV "Kavramlar" sekmesi ve geliştirici dili notları gizlendi ya da sadeleşti. Kademe eşiklerine puanın kaynağı yazıldı. "Yeni Aile" düğmesi artık "Yeni aile" seçili açılıyor (`panel-ek.js`).
- **Örnek veri:** Vitrin sekmesindeki iki vitrin kaydı ve iki sıradaki video örnektir. Rota adımları canlı tohum verisinden; kart metinleri orada da "..." ile kesik.
- **Sunucu işi:** rota ve vitrin için liste kaydetme uçları; detaydaki anahtar kapanınca kaydın listeden çıkması.
- **53 Sihirbazlar:** Ne Pişirsem? dört sekme oldu (Yemek Modları, Tarif Ara, Dolapta Ne Var, Tercih Sihirbazı). Yeni sayfalar: `tarif/ne-pisirsem-adim.html`, `tarif/tercih-sihirbazi.html`. Adım ve seçeneklerde ikon, başlık, alt bilgi, eşleşen değer, sıra yönetiliyor; eşleştiği bilgi değişince değer alanı ona göre değişiyor. Kaydeden uçlar sunucuda yok.
- **63h Önizleme:** `reklam-satis/onizleme.html` artık hep Söke'yi göstermiyor. Seçilen kampanyanın künyesi, kreatif önizlemesi ve alanları görünür; `?id=` ve geri tuşu çalışır. Dosyalar: `cekirdek/js/reklam-onizleme.js`, `cekirdek/css/reklam-onizleme.css`, `veri/reklam-onizleme.js`. Kalan: kreatif görselleri kayıtta yok.
- **63 ek:** kampanya düzenleme sayfası `?id=` ile o kampanyanın kendi kaydını açar; bilinmeyen alan boş, bilinmeyen kimlikte "Kampanya bulunamadı". Dosya: `cekirdek/js/reklam-kampanya-kayit.js`, veri `veri/reklam-onizleme.js`.

### Ek maddeler: 45, 46 (talep ve başvurular)
- `reklam-satis/teklif`: her teklif kendi kişisini gösteriyor (önce hepsinde Kuzey Çiftliği çıkıyordu); adres, iletişim düğmeleri ve geçmiş eklendi. Listede göz bilgi penceresi, kalem detay sayfası (madde 59).
- Yeni `uye/veri-talebi`. Şef başvurusu ekranı yok: canlıda bu tabloya kayıt yazılmadığı için ekran kaldırılmış. Partner başvuruları listesi boş.
- Ortak dosyalar: `cekirdek/js/talep-detay.js`, `cekirdek/css/talep-detay.css` (kaynak Fit; dört panelde birebir aynı). Kayıt `?id=` ile sayfadaki `#tdKayit` verisinden dolar; bu yüzden `kayit-doldur.js` bu sayfalara dokunmaz. Kararlar yalnız açık oturumda tutulur.
Test (dört panel birlikte): 187 sayfa ve kayıt taraması sorunsuz, 202 tıklama denetimi geçti; Chromium 1440 ve 390, WebKit iPhone 15. Gerçek iPhone'da denenmedi.
- Sunucu işi: iletişim formunda telefon ve adres; teklifte adres ve durum geçmişi.

## Revizyon 36 · 63b/c (salon-form) · 18.12.2026
- Performans ve Metrikler: reklam veren, kreatif, sponsor süzgeci; kart altında rakamın sahibi; Yayındaki reklam ve Dönüşüm kartları; satış ortağı satışları.
- Reklam raporu: "Reklam Verenin Gördüğü" sekmesi, PDF ile aynı belge sayfada.
- Dosyalar: cekirdek/js/reklam-rapor-ek.js, cekirdek/css/reklam-rapor-ek.css (dört panelde aynı), assets/ornek-raporlar/reklam-rapor-veri.js (panel listelerinin kopyası; liste değişirse yenilenmeli). rapor.js ve veri.js değişmedi.
- Performans sayfası `?kreatif=`, `?veren=`, `?sponsor=` değerini okuyup süzgeci seçili açar; kayıt yoksa uyarı verir. Kreatifler listesindeki 22 bağlantının hepsi denendi (Chromium 1440, WebKit iPhone 15). Günlük ölçümde karşılığı olmayan kreatif, listedeki toplam sayımıyla gösterilir.

## Madde 95 · Çıplak sekme ve süzgeçler (19.12.2026)
- Sayfa zemininde kartsız duran sekme ve süzgeç kalmadı. Düzelen sayfalar: Reklam Alanları, Konumlar, Rezervasyon Takvimi, Dolabım İstatistikleri.
- Desen: `section.pnl-card.kb-sekme-kart` (kart başlığı, sekmeler, tek süzgeç satırı ve içerik aynı kartta), yalnız dönem süzgeci olan sayfada `section.pnl-card.kb-suz-kart`. Stil `cekirdek/css/panel-ek.css` sonunda; alan, kayıt ve işlev değişmedi.
- Test: `node docs/v3/test-ciplak-sekme-95.cjs` (bütün denetimler geçti; Chromium 1440 ve 390, WebKit iPhone 15 profili). `TUM=1` ile dört yönetim panelinin bütün sayfaları taranır. Gerçek iPhone'da denenmedi.
