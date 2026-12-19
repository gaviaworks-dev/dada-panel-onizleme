# Durum · fit-admin-v3

Son güncelleme: 18 Aralık 2026. Bu ajanın kapsamı 173 sayfa; hepsi dönüştürüldü. `moduller/reklam/`, `moduller/site/reklam*.html` (reklam ajanı) ve `cekirdek/raporlar/` (rapor ajanı) kapsam dışı; içeriklerine dokunulmadı (ortak sürüm betiği yalnız dosya sürüm numaralarını yeniler).

## Modül tablosu
Uçtan uca test 1440 ve 390 px'te, Chromium ve WebKit (Safari motoru) ile çalıştı. Gerçek iPhone'da denenmedi.

| Modül | Sayfa | Durum | Kalan kontrol |
|---|---|---|---|
| Kontrol Paneli | 1 | bitti | yok |
| Egzersiz (hareket) | 13 | bitti | yok |
| Program, Test, Challenge, Rozet | 15 | bitti | yok |
| Antrenör ve Satış | 23 | bitti | başvuru kararı boş (aşağıda) |
| Keşif (salon, rota, etkinlik) | 14 | bitti | salon başvuru kararı boş (aşağıda) |
| Üyeler ve Üye Etkileşimi | 20 | bitti | yok |
| Push | 2 | bitti | yok |
| Sosyal Medya | 3 | bitti | gönderi formu (aşağıda) |
| Site Yönetimi (reklam hariç) | 19 | bitti | yok |
| Çekirdek (raporlar hariç) | 63 | bitti | davet formu (aşağıda) |

Son tam koşu, 18 Aralık, yeni ortak çekirdekle, 206 sayfa, 1440 ve 390 px:
- Chromium 3.506 kontrolden 3.494, WebKit (Safari motoru) 3.504 kontrolden 3.490 geçti. Bu ajanın sayfalarında kalan yok; kalanların hepsi reklam sayfalarında (`moduller/reklam/`, `site/reklam.html`).
- Kaydetme testi artık boş zorunlu alanları ekrandan doldurup kaydediyor ve tek bildirim bekliyor. Önceden kalan `basvuru`, `salon-basvuru`, `davet`, `gonderi` geçiyor. Bütün formlarda kayıt tek bildirim veriyor (iki motorda 230 deneme).
- Eski test görünür bir pencere görünce kaydı geçti sayıyordu; kapalı kırpma penceresi görünür sayıldığı için 23 görselli formda kayıt aslında denenmemişti. Düzeltildi, hepsi kaydediyor (istek 12).
- Bildirim: `data-bildir` taşıyan 85 düğme ve 165 toplu işlem iki motorda tek tek basıldı; çift bildirim ya da sessiz düğme yok.
- Zorunlu alan: yalnız `required` yazan alan bu panelde yok; var olan kayıtların hiçbiri yanlış engellenmedi.
- İzin matrisi telefonda kart oluyor (Roller ve Yetki, Yetki Grubu), yatay kayma yok, kutular işliyor.
- Tarih aralığı ve boş liste yazısı çekirdekten geliyor; `panel-ek.css` içindeki istek 9 ve 10 karşılıkları kalktı, iki motorda 390 px'te denendi.
- Telefon aracı (`mobil.cjs`): tek bulgu `reklam/kreatif.html` (reklam ajanı). Gerçek iPhone'da denenmedi.

## Denetim (bulgu çıkan sayfa sayısı)
| Kural | Önce (205 sayfa) | Sonra, bu ajanın sayfaları | Sonra, reklam ve rapor |
|---|---|---|---|
| G31 uzun ve çok satırlı açıklama | 67 ve 76 | 0 | 12 ve 8 |
| G31 sayı | 25 | 0 | 1 |
| G82 son güncelleme yok | 72 | 21 | 10 |
| Ek kart | 62 | 0 | 12 |
| G25 | 54 | 0 | 5 |
| G17 | 46 | 0 | 5 |
| Küçük başlık | 39 | 4 | 9 |
| G20 | 27 | 0 | 0 |
| G32 | 26 | 1 | 1 |
| G9/G72 | 25 | 5 | 0 |
| G57 | 24 | 0 | 5 |
| G86 | 13 | 0 | 1 |
| G33 | 11 | 1 | 0 |
| G61, G49, isteğe bağlı | 9, 7, 8 | 0 | 0, 0, 1 |
| G1, Ortak1, Ortak5, G42 | 6, 2, 3, 1 | 0 | 4, 2, 3, 1 |

Bilerek bırakılanlar:
- G82, 21 sayfa: tarih başka adla var (Yürürlük, Gönderim, Yüklenme, Başlangıç, Başvuru) ya da kayıt değişmiyor (yetki özeti, kuyruk, kural, harita bölgesi, kapsam, arama sonucu, hazır metin, egzersiz havuzu).
- Küçük başlık, 4 sayfa: ad alanı sayfanın başlığı değil (Site adı, incelenen salonun adı, bölünme adı, satır içi ad).
- G33, Site Ayarları: "Kısa açıklama" sitenin genel açıklaması, bir içeriğin spotu değil.
- G32: Partner Başvuruları'ndaki "Formu Sitede Gör" başvurunun hangi formdan geldiğini gösterir.
- G9/G72 "Etiketler", 5 sayfa: Bildirim ve Sosyal sekmesini ortak çekirdek çizer (istek 3).

## Aynı tür sayfalar
| Tür | Sayfalar | Örnek alınan | Ortak olan | Farklı kalan ve nedeni |
|---|---|---|---|---|
| Egzersiz | `hareket/egzersiz` | tarif.html | kapak, büyük ad, spot, temel bilgiler, sıralı bloklar, video, SEO | Bildirim ve Sosyal yok; V2'de de yoktu |
| Program | `program/program`, `program-kurgu` | egzersiz | aynı sıra | Haftalık Plan sekmesi; site sayfasında ayrı bölüm |
| Test | `program/test` | egzersiz | aynı sıra | Uygulama ve Sonuç sekmesi; soru ve sonuç aralığı var |
| Challenge | `program/challenge-duzenle` | program | aynı sıra | ödül ve kilometre taşı |
| Rehber ve yazı | `hareket/rehber-sayfa`, `cekirdek/sayfalar/duzenle`, `yasal-metinler/duzenle` | tarif.html | ad, spot, editör, SEO | Yasal metinde Sürüm ve Onay sekmesi |
| Terim | `hareket/terim`, `kas`, `taksonomi-terim`, `sozluk-kategori` | terim | ad, spot, editör, bağlantılar, SEO | kasta harita bölgesi |
| Kişi | `antrenor/antrenor`, `uye/uye-detay`, `kullanicilar/uye` | antrenör | ad, hesap bilgileri, sağda Durum | Üye kartı çoğunlukla okunur; üye kendi bilgisini siteden yönetir |
| Yer | `kesif/salon`, `rota`, `etkinlik` | salon | ad, spot, temel bilgiler, konum, görseller, SEO | Etkinlikte kayıt ve ücret, rotada güvenlik |
| SSS | `site/sss-soru`, `sss-konu` | sss-soru | soru, yanıt, sınıflandırma | yok |
| Başvuru | `antrenor/basvuru`, `kesif/salon-basvuru`, `site/partner-basvurulari` | antrenör başvurusu | bilgiler, belgeler, karar, gerekçe | Partner başvurusu pencerede açılır; belgesi yok |

Panelde tarif formu yok.

## Canlı menü ve rota karşılığı
Kaynak: `DadaFit-gorsel-canli` (salt okunur), `scripts/ekran-harita.json`, `routes/yonetim.php`, `routes/antrenor.php`. 84 yönetim ekranı, başvuru ayrıntısı ve 45 menü satırı tek tek eşlendi; karşılığı olmayan ekran kalmadı. Yollar `/yonetim/` altında, V3 sayfaları `moduller/` altında (çekirdek olanlar açık yazıldı).

| Canlı menü satırı | Canlı yol | V3 sayfası | Not |
|---|---|---|---|
| Genel Bakış | `/yonetim` | `kontrol-paneli/index` | var |
| Sayfalar & SEO | `sayfalar` `sayfa-form` | `cekirdek/sayfalar/index` `cekirdek/sayfalar/duzenle` | var |
| Taksonomi | `taksonomi` `taksonomi-form` | `hareket/taksonomi` `hareket/taksonomi-terim` | var |
| Medya Kütüphanesi | `medya` `medya-form` | `site/index` `site/medya-kaydi` | var |
| Arama Yönetimi | `arama-yonetimi` `arama-form` | `site/arama` `site/arama-kurali` | Popüler, sonuçsuz ve engellenen sekmeleri eklendi, içleri boş (canlıda da boş). Eş anlamlılar ve öne çıkan aramalar Kurallar sekmesinde |
| Yönlendirmeler | `yonlendirmeler` `yonlendirme-form` | `site/yonlendirmeler` `site/yonlendirme` | "404 kayıtları" sekmesinin canlıda içeriği yok; hatalı olanlar durum süzgecinde |
| Dada Fit Egzersizleri | `hareketler` `hareket-form` | `hareket/index` `hareket/egzersiz` | var |
| Hareket Rehberi | `rehber` `rehber-form` | `hareket/rehber` `hareket/rehber-sayfa` | var |
| Spor Sözlüğü | `sozluk` `sozluk-form` | `hareket/sozluk` `hareket/terim` | var |
| Sözlük Kategorileri | `sozluk-kategori` `sozluk-kategori-form` | `hareket/sozluk-kategorileri` `hareket/sozluk-kategori` | Menüde ayrı satır değil (G47); Spor Sözlüğü başlığından açılır |
| Anatomi Haritası | `anatomi` `anatomi-form` | `hareket/anatomi` `hareket/kas` | var |
| Antrenman Oluşturucu | `olusturucu` `olusturucu-form` | `program/olusturucu` `program/olusturucu-adim` | Egzersiz Havuzu sekmesi bu turda eklendi |
| Programlar | `programlar` `program-form` `program-kurgu` | `program/index` `program/program` `program/program-kurgu` | var |
| Programını Bul | `programini-bul` `programini-bul-form` | `program/programini-bul` `program/programini-bul-adim` | var |
| Fit Testleri | `testler` `test-form` | `program/testler` `program/test` | var |
| Challenge'lar | `challenge` `challenge-form` | `program/challenge` `program/challenge-duzenle` | var |
| Antrenörler | `antrenorler` `antrenor-form` `antrenor-basvuru` | `antrenor/index` `antrenor/basvurular` `antrenor/antrenor` `antrenor/basvuru` | var |
| Hizmetler ve Satışlar | `hizmetler` `hizmet-form` | `antrenor/hizmetler` `antrenor/hizmet` | var |
| Üyeler & Yetkiler | `uyeler` `uye-form` `uye-detay` | `uye/index` `uye/uye` `uye/uye-detay` | Proje erişimi ve oturumlar: `cekirdek/kullanicilar`, `cekirdek/kimlik-yetki/oturumlar` |
| Paket Alımları | `paket-alimlari` `paket-alim-detay` | `antrenor/paket-alimlari` `antrenor/paket-alim` | var |
| Ödemeler | `odemeler` | `antrenor/odemeler` | var |
| Faturalar | `faturalar` `fatura-detay` | `antrenor/faturalar` `antrenor/fatura` | var |
| Destek Talepleri | `destek` `destek-talep` | `uye/destek` `uye/destek-talep` | var |
| SSS | `sss` `sss-form` `sss-konu-form` | `site/sss` `site/sss-soru` `site/sss-konu` | var |
| Moderasyon | `moderasyon` | `uye/moderasyon` | var |
| Rozetler & Kademeler | `rozetler` `rozet-form` | `program/rozetler` `program/rozet` | var |
| Log Kayıtları | `log` | `cekirdek/denetim-izi/index` | var |
| Formlar & Başvurular | `formlar` `form-tasarim` `form-basvuru` | `uye/formlar` `uye/form-tasarim` | Gelen Kayıtlar sekmesi bu turda eklendi; kayıt ayrıntısı pencerede |
| İçerik Onayları | `icerik-onaylari` | `uye/icerik-onaylari` | var |
| Duyurular | `duyurular` `duyuru-form` | `uye/duyurular` `uye/duyuru` | var |
| E-posta & İletişim Kayıtları | `iletisim-kayitlari` | `uye/iletisim-kayitlari` | var |
| Menü & Navigasyon | `menu` | `site/menu` | var |
| Paketler & Özellikler | `paketler` `paket-form` | `antrenor/paketler` `antrenor/paket` | Özellikler paket formunda; "Fiyat dönemleri" ve "Özellik matrisi" sekmelerinin canlıda içeriği yok |
| Kuponlar | `kuponlar` `kupon-form` | `antrenor/kuponlar` `antrenor/kupon` | "Kullanım kayıtları" sekmesinin canlıda içeriği yok |
| Bildirim Şablonları | `bildirim` `bildirim-form` | `uye/bildirim-sablonlari` `uye/bildirim-sablonu` | "Şablon geçmişi" sekmesinin canlıda içeriği yok |
| Reklam & Sponsorluk | `reklam` `reklam-alan-form` `reklam-kampanya-form` | `site/reklam` `site/reklam-alani` `site/reklam-kampanya` | Reklam ajanının kapsamı |
| Raporlar | `raporlar` | `cekirdek/raporlar/index` | Rapor ajanının kapsamı |
| Yasal Metinler | `yasal` `yasal-form` | `cekirdek/yasal-metinler/index` `cekirdek/yasal-metinler/duzenle` | Onay kayıtları: `cekirdek/yasal-metinler/onaylar` |
| Ayarlar | `ayarlar` `sablon-form` | `cekirdek/site-ayarlari/index` `cekirdek/site-ayarlari/fit-ayarlar` `uye/metin-sablonu` | var |
| Dil & Çeviri Yönetimi | `dil-ceviri` `ceviri-form` | `site/dil-ceviri` `site/ceviri` | var |
| Entegrasyonlar | `entegrasyonlar` `entegrasyon-form` | `cekirdek/entegrasyonlar/index` `cekirdek/entegrasyonlar/ayar` | var |
| İçe / Dışa Aktarım | `ice-disa-aktarim` | `site/aktarim` | var |
| Sistem Bildirimleri | `sistem-bildirimleri` | `uye/sistem-bildirimleri` | Menüde canlıdaki yerinde, İçe ve Dışa Aktarım ile Görevler arasında; Sistem Sağlığı başlığındaki bağlantı da duruyor |
| Görevler & Zamanlanmış İşlemler | `gorevler` `gorev-form` | `site/gorevler` `site/gorev` | var |
| Sistem Durumu | `sistem-durumu` | `cekirdek/sistem-sagligi/index` | var |
| Siteyi gör | site ana sayfası | her sayfanın "Sitede Gör" bağlantısı | var |
| (menü dışı) giriş ve çıkış | `giris` `giris/cikis` | `cekirdek/kimlik-yetki/giris` `cekirdek/kimlik-yetki/cikis` | var |
| (menü dışı) antrenör gözetimi | `antrenorler/{antrenor}/gozetim` | `antrenor/panel-hesabi` | "Bu Hesabın Panelini Gör" düğmesi antrenör panelini açar; ekranlar antrenör panelinde |
| (menü dışı) görüş durumu ve ekran görüntüsü | `form-basvuru/durum` `form-basvuru/ekran-goruntusu` | `uye/formlar` | Gelen Kayıtlar penceresi |
| (menü dışı) veri uçları | `raporlar/json` `uyeler/json` `sayaclar.json` ve modüllerin ekleme, güncelleme, silme, yayınlama uçları | ekran değil | bağlama işinde kullanılacak |

### Güncel kodla alan karşılaştırması
`Requests/Yonetim` (34 dosya), yönetim ekranları ve veritabanı dosyaları önceki kodla aynı; yalnız 6 model değişmiş ve değişiklik görsel ölçüsü yardımcıları. Bütün formlar güncel kodla bir kez daha karşılaştırıldı. Geri konanlar:
| Sayfa | Alan | `data-alan-id` |
|---|---|---|
| Kas kaydı | Vücut modeli (canlıda zorunlu) | `cinsiyet` |
| Kas kaydı | Erişim (sunucu kabul ediyor, canlı ekranda yoktu) | `erisim` |
| Egzersiz | Video süresi | `video-suresi-sn` |
| Oluşturucu ve Programını Bul adımı | Yanıt zorunlu | `zorunlu-soru` |
| Oluşturucu adımı | Tek başına seçilen yanıtlar | `tek-kip` |
| Oluşturucu ve Programını Bul adımı | Durum, Adım listesinde göster | `durum`, `adim-rayinda-goster` |
| Antrenman Oluşturucu | Egzersiz Havuzu sekmesi, 25 egzersiz, salt okunur | yok |
| Formlar ve Başvurular | Gelen Kayıtlar sekmesi | `kayit-*` |

Antrenör, hizmet, paket, kupon, program, test ve challenge formlarında eksik alan çıkmadı. Canlıdaki `sira` alanları listede sürükleyerek sıralanır.

## Çekirdekte yapılanlar
- Aynı işi yapan çift sayfalar menüdeki sayfada birleşti; eski dosya yeni adrese yönlendirir: `fit-sayfalar`, `fit-sayfa`, `fit-metinler`, `fit-metin`, `fit-servisler`, `fit-servis`, `fit-log`, `fit-durum`, `okurlar`, `okur`.
- `site-ayarlari/fit-ayarlar.html` Metin Şablonları listesi oldu (31 kayıt); ayarları Site Ayarları'na taşındı.
- Haber sitesinden kalma örnek kayıtlar canlı panelin kayıtlarıyla değişti.
- V2'den geri konanlar: sayfadaki iletişim, başvuru ve teklif formu ayarları; sayfa dizininde görünme; veri çekme sıklığı; alınan veriler; kuyruk tablosu; otomatik yayın ayarı için kod; panel tarih ve saat bilgisi; 6 özellik anahtarı.
- Listeden çıkan bilgiler düzenleme ekranına eklendi: aktif danışan, hesap açılışı, 30 günde satış. Seans türü listede "Yer" sütununun altında.
- Telefonda gizli kalan liste sütunları (zaman, tarih, rol) bütün listelerde görünür oldu.

V2'de olup taşınmayanlar:
| Yer | Alan | Neden |
|---|---|---|
| Entegrasyon ayarı | Takip edilen ligler | Spor skoru servisine ait; canlı panelde bu servis yok |
| Entegrasyon ayarı | Aylık kota ve günlük istek grafiği | Aynı servisin verisi; canlı servislerin kota verisi yok |
| Yetki grubu | Yapay zekâ güven skoru, yayın kanalı, kaynak teyidi görünürlüğü | Haber masasına ait |
| Güvenlik kuralları | Örnek şifre deneme kutusu | Kayıt alanı değil, deneme aracı |
| Sayfa düzenle | Yardım sayfasının soruları | SSS ekranında yönetiliyor |

### Birleşen 10 sayfa, alan karşılaştırması
Kaynak sayfanın bütün alanları, sütunları, süzgeçleri, seçenekleri ve düğmeleri hedefle tek tek karşılaştırıldı.

| Eski sayfa | Hedef | Sonuç |
|---|---|---|
| `fit-sayfalar` | `cekirdek/sayfalar/index` | tam |
| `fit-sayfa` | `cekirdek/sayfalar/duzenle` | tam. Sıralama listede sürükleyerek; "Taslak Kaydet" yerine Durum alanı; denetim izi listedeki satır menüsünde |
| `fit-metinler` | `cekirdek/yasal-metinler/index` | tam. Onaylayan sayısı "Üye onayı" sütununda; sıra sürükleyerek; onayların dışa aktarımı Onay Kayıtları sayfasında. Toplam metin, sürüm ve dil sayaçları kalktı |
| `fit-metin` | `cekirdek/yasal-metinler/duzenle` | tam. Onaylayan üyeler tablosu (sürüm, tarih, kanal, IP) Onay Kayıtları sayfasında |
| `fit-servisler` | `cekirdek/entegrasyonlar/index` | tam. "Tümünü Test Et" bu turda geri kondu; ayarlar `ayar.html` içinde |
| `fit-servis` | `cekirdek/entegrasyonlar/ayar` | tam |
| `fit-log` | `cekirdek/denetim-izi/index` | tam. Silme düğmesi bilerek yok: denetim kaydı silinmez |
| `fit-durum` | `cekirdek/sistem-sagligi/index` | eksik: "Hata oranı" ve "Zaman" süzgeçleri (tek tek değer seçtiriyordu; yerine durum sekmeleri ve servis süzgeci) |
| `okurlar` | `moduller/uye/index` | eksik: "Giriş yöntemi" süzgeci ve "Etiket" sütunu (ikisi de canlıda yok). Telefon üye kartında. Toplu "Doğrulama E-postası" bu turda geri kondu |
| `okur` | `moduller/uye/uye-detay` | eksik: aşağıdaki tercih alanları. E-posta ve telefon doğrulaması, giriş yöntemi, durum gerekçesi, doğrulama e-postası, onay kayıtları bağlantısı ve yorumlar bu turda geri kondu. E-posta doğrulama tarihi canlıda da vardı |

`okur` sayfasından taşınmayanlar: ilgi alanları, Bana Etkisi profili, takip edilen konu, şehir ve kurumlar, sakin mod, yazı boyutu, 6 haber bülteni aboneliği, okuma serisi, son girişteki cihaz. Hepsi haber sitesinin üye alanı; canlı Fit üye kartında yok.

## Sorular
Yanıt bekleyen:
- **Yardım menüsü:** 4 öğe ve sayı 4 kaldı (karar verildi). Canlı panel 8 diyor, öğe adları kayıtlı değil.
- **Sağlık taraması sorularının kaynağı:** canlıda zorunlu ve boş. Alan boş ve zorunlu kaldı; yayın adı yazılmadan bölüm kaydedilemez. (Kullanıcıya soruluyor.)
- **İletişim adresleri:** canlı ayarlarda dadafit.com, öbür kanallarda dadafit.com.tr. Canlı ayardaki değer kaldı. (Kullanıcıya soruluyor.)
- **Test sonuçlarının programları:** aşağıdaki eşleşme önizleme için; canlı içerikte karar kullanıcının.

Yanıtlanan:
- Arama Yönetimi: Popüler Aramalar, Sonuçsuz Aramalar, Engellenen Kelimeler sekmeleri eklendi, boş durum metniyle.
- Önceki 13 sorunun işleri: tamam (arama sekmeleri, tarih aralığı, menü listeleri, birleşen 10 sayfanın alan karşılaştırması).
- Üye menüsü 13 öğe, sitenin bugünkü menüsündeki ad ve sırayla: Egzersizlerim, Programlarım, Challenge'larım, İlerlemem, Enerji Defterim, Hareket Profilim, Antrenörüm, Rozetlerim, Paketlerim, Ödemelerim, Hesap Ayarları, Çözüm Merkezi, Çıkış. Kaynak `public/assets/js/fit-shell.js`. Canlı panelin kaydı 9'da kalmış.
- Kişi adları: hepsi yer tutucu oldu, aşağıda "Kişi adları".
- Sistem Bildirimleri menüye eklendi, yanındaki sayı listedeki yeni kayıt sayısı (1).
- Kupon türleri ve durumları canlıdaki ekranla aynı: yüzde, sabit tutar, ücretsiz deneme, belirli dönem ücretsiz.
- SMS metni eklenmedi; canlıda yok.
- Salon, etkinlik ve rotanın ek alanları kaldı; canlının kaydetmedikleri "Sunucu işi"nde.
- Duyuru durumu: canlı kod tarihten durum hesaplamıyor; kayıtta yalnız taslak, yayın, arşiv var, "yayında" sayılması için yayın tarihinin geçmiş olması gerekiyor. Önizlemedeki tarih kuralı kaldı.
- DadaFit Beslenme ve Duyuru hesaplarının adresi boş.
- "Günü kopyala" eklenmedi, "Sonraki fikirler"de.
- En az şifre uzunluğu: üye ayarında 10, panel kuralında 8; ayrı kaldı.
- Sosyal Medya Uzmanı rolü ve 3 yetki grubu kaldı.

### Kişi adları
Adlar role göre numaralı: Örnek Antrenör, Üye, Editör, Yönetici, Yetkili, Destek, Analist, Başvuran. Aynı kişi her sayfada aynı adı taşır; e-posta, kullanıcı adı, adres (`?id=`), süzgeç değeri, arama metni ve baş harfler de değişti. Telefonlar `+90 500 000 00 01` biçiminde.

| Yer | Değişen alanlar |
|---|---|
| Üyeler, üye kartı, destek, moderasyon, içerik onayları, davetler, veri talepleri, mesaj denetimi, değerlendirmeler | ad, e-posta, telefon, kullanıcı adı, gönderen, sorumlu, atanan |
| Antrenörler, başvurular, hizmetler, satışlar, ödemeler, faturalar, seanslar, panel hesapları, ödeme bilgileri, profil onayları | antrenör, üye, müşteri, hesap sahibi, unvan |
| Salon başvuruları, sahiplenme, deneme dersleri, partner başvuruları | yetkili, başvuran, katılan |
| Kullanıcılar, roller, oturumlar, davet e-postası, Denetim İzi, onay kayıtları, sayfalar, medya | ad, e-posta, güncelleyen, yükleyen |
| İçerik formları | antrenör, editör, düzenleyen seçimi |
| Sağ üstteki hesap (`veri/panel.json`, `cekirdek/js/kayit.js`) | 9 rolün adı, baş harfi, e-postası |

- Aynı kişi V2'de iki görevde geçiyorsa (hem antrenör hem panel kullanıcısı) adı tek kaldı; bu yüzden Kullanıcılar listesinde de "Örnek Antrenör" görünür.
- "Sitede Gör" bağlantılarındaki 11 antrenör adresi de örnek oldu. Site önizlemesi tanımadığı adreste varsayılan antrenörü açar.
- Değişmeyenler: `assets/ornek-raporlar/veri.js` ve `cekirdek/raporlar/` (rapor ajanı), reklam sayfaları (reklam ajanı), kurum adı "Hukuk Ekibi".

### Menü, öbür ajanların sayfaları
Menü her sayfanın içinde yazılı. Bu ajanın sayfaları güncel; 32 sayfada eski menü duruyor: `moduller/reklam/` 24, `moduller/site/reklam*` 3, `cekirdek/raporlar/` 5. Onlarda Sistem Bildirimleri satırı yok, Sözlük Kategorileri satırı hâlâ var.

### Test sonuç aralıkları, program eşleşmesi
Canlı testlerdeki dört adres program listesinde yok. Eşleşme canlı koddan alındı (`PrograminiBulTohumu::programEslemesi`; hedef, seviye ve ekipmana göre puanlanmış). Test formunda bu programlar seçili gelir.

| Testteki adres | Bağlandığı program | Kullanan sonuç aralıkları |
|---|---|---|
| `4-hafta-ev-antrenmani` | Yeni Başlayan 4 Hafta | Başlangıç, Denge, Temel Kuvvet ve Hareket Alışkanlığı testlerinin ilk iki aralığı; Dayanıklılık ve Masa Başı testlerinin ilk aralığı |
| `8-hafta-mobilite` | Mobilite ve Esneklik | Mobilite testinin ilk iki aralığı; Masa Başı testinin ikinci aralığı |
| `12-hafta-guc-temeli` | 8 Haftalık Güç Temeli | Dayanıklılık dışındaki testlerin son aralığı; Dayanıklılık testinin ikinci aralığı |
| `8-hafta-salon-kondisyon` | Koşuya Hazırlık 12 Hafta | Dayanıklılık testinin son aralığı |

## Sonraki fikirler
- Antrenman planında "Günü kopyala".

## Sunucu işi
- Antrenman Oluşturucu ve Programını Bul adımlarını kaydetme ucu canlıda yok; ekranları salt okunur.
- Egzersizin yeni alanları, hareket kareleri, altyazı, plan bölüm metni.
- "Site haritasında yer alsın" bilgisi ve listelerde sürükleyerek sıra kaydı.
- Salonun ders programı, çalışma saatleri, kadınlara özel saat ve kimler için uygun alanları; etkinlik ve rotanın site sayfasından gelen ek alanları; semt ve şehir ayrı alan. Canlı bunları kaydetmiyor.
- Kupon: canlı ekranda 4 tür var, sunucu yalnız `yuzde` ve `tutar` kabul ediyor; durumda yalnız `aktif`, `pasif`, `suresi-doldu`.
- Aramada popüler, sonuçsuz ve engellenen kelime kaydı; menü öğelerinin kaydı (canlı ekran yalnız ana menüyü gösteriyor).
- Üye kartında durum gerekçesi, telefon doğrulaması, giriş yöntemi, doğrulama e-postası; entegrasyonlarda toplu test.
- Talep birleştirme, toplu atama, formlarda robot koruması.
- Medyada klasör ekleme ve toplu taşıma; görevlerde "Şimdi çalıştır"; aktarımda ön kontrol ve hatalı satır dosyası; SSS konusu silinirken soruların taşınması; partner başvurusunda görüşme, teklif, red bildirimi.
- Sayfalarda sayı kutusu, kilometre taşı ve form ayarları; yasal metinde onay yeri, onay süresi ve sürüm farkı.
- Site ayarlarında başvuru kanalları, sosyal bağlantılar, özellik anahtarları, bakım modu, izinli IP ve önizleme bağlantısı.
- Davet gönderme, proje erişimi, rol ve yetki tablosu, oturum kapatma, güvenlik kuralları.
- Denetim kaydını önceki hâline döndürme, log işini yeniden deneme, önbellek temizleme, bağlantı testi, API anahtarı.

## Kaldırma adayları (hiçbiri silinmedi)
| Modül | Alan | Neden gereksiz görünüyor | Canlıda nerede |
|---|---|---|---|
| SEO bölümü, bütün formlar | Anahtar kelimeler | Google kullanmıyor | meta alanı |
| SEO bölümü, bütün formlar | Google Discover'a uygun | Haber için anlamlı | kodda görülmedi |
| İçerik formları | Ana sayfada göster | Ana Sayfa Düzeni aynı işi yapıyor | kodda görülmedi |
| Egzersiz | Hareket kareleri | Videonun yanında ikinci görsel dizi | site detay sayfası |
| Program | Detay Sayfaları tablosu | Form içindeki bölümlerle aynı bilgi | yönetim ekranı |
| Rozet | Kısa ad | Adla aynı | yönetim formu |
| Rozet | Aile ve kademe tablosu | Liste ile aynı bilgi | yönetim ekranı |
| Duyuru | SEO sekmesi | Duyurunun sitede ayrı sayfası yok | kodda görülmedi |
| SSS sorusu | SEO sekmesi | Sorunun ayrı sayfası yok, Çözüm Merkezi'nde açılır | kodda görülmedi |
| Üye içerikleri | Bildirim ve Sosyal sekmeleri | Her kayıt paylaşılmıyor | kodda görülmedi |
| Site Ayarları | Dada'ya Sor, Egzersiz Dinle, Dada Özet, Bana Etkisi, Farklı Bakışlar, Sakin Akış | Haber sitesinin özellikleri | kodda görülmedi |
| Site Ayarları | Haber site haritası | Son 48 saatin haberleri için | kodda görülmedi |
| Sayfalar | Reklam alan ölçüleri | Reklam Alanları ekranında yönetiliyor | kodda görülmedi |
| Sayfalar | Açık roller ve başvuru formu | Haber sitesinin İK sayfası için | kodda görülmedi |
| Güvenlik kuralları | Otomatik yayın ayarı | Haber yayın kuralından kalma | kodda görülmedi |

## Kararlar
- Ana düğme: var olan kayıt "Güncelle" (66 sayfa), yeni kayıt "Kaydet" (41 sayfa), kayıt yapan pencere "Kaydet". Bu turda "Kararı Kaydet", "Ayarları Kaydet" ve "Oluştur" düzeltildi. Başka iş yapan düğmeler işinin adını taşır: Faturayı Kes, Gönder ve Kaydet (destek yanıtı), Daveti Gönder, Paylaş.
- Gelen Kayıtlar durumları canlıdaki gibi Yeni, Okundu, Yanıtlandı, Arşivlendi; pencereden ya da toplu değişir. Canlıda bu kayıt için silme ucu yok, o yüzden silme düğmesi de yok.
- "Gelen Başvurular" yalnız başvuru formlarını gösterir; iletişim ve hata bildirimi satırları Gelen Kayıtlar'a geçti, kişi adları yer tutucu oldu.
- Aynı kaydı iki kez gösteren üye listeleri birleştirildi. Form alanları form tasarım ekranında sürüklenebilir bloklara taşındı. "Gelen Başvurular" canlıdan geri getirildi.
- Canlıda sıra numarasıyla yapılan sıralama (SSS, konu, ana sayfa bölümü, menü) sürükle-bırak oldu; Sıra alanı bu yüzden görünmüyor.
- `dil` alanları üstteki dil çubuğuna taşındı.
- Denetim İzi ve Sistem Logları'nda V2'deki tarih aralığı seçici geri geldi, "Gün" süzgeci kalktı. Örnek kayıtlar Ağustos ve Eylül 2026 tarihli olduğu için "Bugün" boş liste gösterir; özel aralık doğru süzer (iki motorda denendi).
- Sağ üstteki hesabın örnek e-postası dadafit oldu (haber sitesinden kalmıştı).
- Etkileşim ve Sosyal Medya'daki haber sitesinden kalma örnekler V2'deki DadaFit içerik adlarıyla değişti.
- Genel Bakış sayıları listelerle eşitlendi: açık destek talebi 4 (birinin yanıt süresi geçmiş; süresi geçen ikinci talep kapalı), onay bekleyen 8, bekleyen fatura 1 (ayrıca 1 gecikmiş), moderasyon 7 yeni bildirim.
- `reklam.rapor` kaydı `moduller.json` dosyasına eklendi, `menude: false`; sayfaya dokunulmadı.
- Liste yüklenemedi uyarısındaki "Yeniden Dene" dört çekirdek ekranında olmayan sayfaya gidiyordu; kendi sayfasını açıyor.
- Açıklama notlarındaki kişi adları "ekip" oldu (`moduller.json`, `bilesenler.json`, `kabuk.css`, `revize.css`, `yazi.css`, `cekirdek/raporlar/index.html`); giriş ekranındaki "Prototip ekranları" yazısı "Önizleme ekranları" oldu. Doğrulama ekranındaki "Prototip: kod denetlenmez" satırı kalktı; API ekranındaki iki bildirimden "(prototip)" çıktı. Rol menüsü başlığını ekip sekiz panelde değiştirecek.
- Yan menü artık reklam ajanınca yenileniyor; bu ajanın üreticisi sayfaları yeniden yazarken dosyadaki güncel menüyü korur.
- Örnek sayı uyuşmazlığı: bekleyen iş toplamı (2.140) canlıdan, kuyruk satırları V2'den geldiği için toplamları tutmuyor. Gerçek veri bağlanınca düzelir.

## Revizyon 36 · program, keşif, antrenör, üye, site (18.12.2026)
Canlı kod yolları `DadaFit-marka` içindedir. "Gizli" alanlar `hidden data-canlida-durur` ile formda durur.

| Madde | Yapılan |
|---|---|
| 27 | Süre satırı dört alanlı ızgara (`.pe-sure`): süre, haftada kaç gün, varsayılan dinlenme, toplam antrenman (kendisi hesaplanır). "Plan bölümünün yazısı" gizli: canlıda kaydediliyor, site sabit metin basıyor |
| 28 | Program uyarısı, Popülerlik, Katılımcı sayısı, Ana sayfada gizli. Erişim, Öne çıkar, Programını Bul'da öner durdu |
| 29 | Haftalık evreler listesi kalktı; hafta seçici ve haftanın başlığında evre seçimi geldi (8 evre değeri taşındı). Tekrar/süre birimi (tekrar, sn, dk), boş dinlenmede program varsayılanı, satır altında "Sitede: 3 × 10" önizlemesi. `program-kurgu.html` aynı yapıda |
| 30 | "Hazırlayan antrenör" gizli; programda kaynak alanı yok |
| 33 | "Henüz ölçülmeyen rozet için not" gizli |
| 36 | Sağ üst düğme sekmeye göre Yeni Rozet, Yeni Kademe, Yeni Aile; ayrı satır kalktı. Kademe penceresinde koşul (puan VE aktif gün), puanın kaynağı ve aktif gün açıklaması |
| 20 | Öne çıkar gizli: etkinlik, rota, salon, hizmet, duyuru, SSS. Ana sayfada gizli: program, challenge, test, dönem, etkinlik, rota, salon, antrenör, hizmet, duyuru, SSS. Erişim gizli: dönem |
| 15 | Görsel alanı olan formların hepsinde en üstte; SSS'deki yalnız paylaşım görseli (SEO sekmesi) |

Bu turda bulunup düzeltilen eski hatalar: yeni eklenen günde "Egzersiz Ekle" ve yeni soruda "Seçenek Ekle" çalışmıyordu (5 sayfa); "Dışa Aktar" rozetler ve 7 sayfada hata verip indirmiyordu. `antrenor/hizmetler.html` aynı hatayı taşıyor, dokunulmadı.

Panele özel dosyalar: `cekirdek/css/program-ek.css`, `cekirdek/js/program-ek.js`.
Test: program, rozet ve Yayın kutuları Chromium 1440, 1024, 390 ve WebKit iPhone 15'te 276 kontrol, 276 geçti. Gerçek iPhone'da denenmedi.

Sunucu işi: programda varsayılan dinlenme, haftalık evre alanı; birimin `tekrar` metnine yazılması (site yalnız "sn" için saat ikonu basıyor, "dk" için basmıyor); kademe eşiklerini kaydetme ucu; "Programını Bul'da öner" kaydediliyor ama sihirbaz okumuyor.
Karar bekleyen: 25 (menü yeri), 29'un ilerleme kuralları, 33'ün canlıdaki `kaynak_*` alanları, program uyarısının canlıda hiç gösterilmemesi.

### Ek maddeler: 15, 41, 44

| Madde | Yapılan |
|---|---|
| 15 | Push'ta "Bildirim Görseli", kreatifte "Görsel ve logo", reklam verende "Logolar ve banner zemini" formun başında |
| 41 | Paket Alımları: alan üye, satan DadaFit. Canlı kayıtta antrenör yok. Açıklama ve "Alan üye" başlığı eklendi; "Örnek Antrenör" yazan 4 alıcı "Örnek Üye 28-31" oldu |
| 44 | Taksonomi'ye "Salon Branşları" türü (7 branş). Salonda kullanılan branş silinmez, pasife alınır (`cekirdek/js/brans-ek.js`). Salon, başvuru ve Salon Bul adımından bağlantı; salon ve başvuru listelerinde Branş süzgeci. Yeni menü kalemi gerekmiyor |

Test: Chromium 1440 ve 390, WebKit iPhone 15'te 105 kontrol, 105 geçti.
Kalan: `antrenor/odemeler.html` ve `kontrol-paneli/index.html` aynı abonelikleri hâlâ "Örnek Antrenör" adıyla gösteriyor. Salon başvurusunda branş tek seçim, sitedeki formda çok seçim.

### Ek madde: 38 ve Salon Özellikleri
- Dönem önerileri (`program/donem.html`, `cekirdek/js/donem-ek.js`): adında "Ramazan" geçen dönemde Ramazan etiketleri, diğerlerinde genel olanlar; yazılmış değer durur.
- Taksonomi'ye "Salon Özellikleri" türü eklendi (6 terim, madde 49 için).
- Test: 36 kontrol geçti (Chromium 1440, 390, WebKit iPhone 15).
- Kalan: `donemler.html` sitedeki dönemlerle eşleşmiyor (sitede Kış, Ramazan, Bayram Sonrası, Yaz); dönem formu hep "Yeni Yıl Başlangıcı"nı açıyor; iki dönemin programı program listesinde yok.

## Revizyon 36 · hareket merkezi (18.12.2026)
Canlı kod yolları `DadaFit-marka` içindedir. "Gizli" alanlar `hidden data-canlida-durur` ile formda durur.

| Madde | Yapılan |
|---|---|
| 2 | Video süresi dosyadan, YouTube'dan ya da Vimeo'dan okunur; okunamazsa elle yazılır |
| 4 | Popülerlik girişi gizli. Canlıda zaten her gece son 28 günün kullanımından hesaplanıyor (`PopulerlikHesabi.php`, `routes/console.php:13`) |
| 7, 8, 9 | Çalışma türüne göre Set + Tekrar ya da Set + Süre; süre bandına 45, 60 ve elle dakika; Kolaylaştır/Zorlaştır küçük editör |
| 15 | Terim görseli formun başında |
| 16 | Yeni ekran `rehber-ana-sayfa.html` (sıra, göster, öne çıkar, isteğe göre kart yazısı, önizleme). Kart bölümü ve Öne çıkar rehber formunda gizli |
| 17, 18, 19 | Kas görseli ve Kaynak gizli; Latince ad büyüyen alan; satır düzeni |
| 20 | Ana sayfada gizli: egzersiz, rehber, terim, kas. Öne çıkar gizli: rehber, terim, kas. Erişim dördünde de canlıda var, durdu |
| 21 | Görsel harita eşlemesi ve kas formunda mini harita. Tek kaynak `veri/harita-esleme.js`, çizim `veri/harita-govde.js`. Eşleme öncesi 72, sonrası 72; 31 kas kaydı; bağsız 0 |
| 23 | Taksonomi türlere ayrıldı; eski 12 terim "Genel Kategoriler"de. Birleştir ve Aktif/Pasif Yap toplu işlemde çalışır |

Panele özel dosya: `cekirdek/js/hareket-ek.js`, stiller `cekirdek/css/panel-ek.css` sonunda.
Test: Chromium 1440 ve 390'da 64'er, WebKit iPhone 15'te 63 kontrol geçti. Gerçek iPhone'da, gerçek YouTube ve Vimeo'yla denenmedi (yanıtlar taklit edildi); dosyadan süre okuma WebKit'te denenmedi.

Sunucu işi: harita eşlemesi için tablo ve sitenin onu okuması (bugün bölge, aynı adresli kas kaydını açıyor); "Önerilen uygulama" alanlarının sütunları; "Rehber ana sayfasında göster" için ayrı sütun (`merkezde` canlıda "bu kayıt ana sayfanın kendisi" demek); kart yazılarının kaydı; sitedeki süzgeçlerin taksonomiyi okuması; egzersiz süre süzgecinde 30 dk üstü.

## Revizyon 36 · listeleme paketleri ve işletme formu (18.12.2026)

| Madde | Yapılan |
|---|---|
| 48 | `kesif/isletme-paketi.html` tam düzenleme sayfası; pop-up kalktı. Yeni Paket başlıkta, yalnız Paketler sekmesinde. Serbest metin 8 özelliğe, süreye ve geçerli olduğu yerlere ayrıldı; eşleşmeyen metin "Diğer özellikler"e düşer, eski metin `hidden data-canlida-durur` ile durur. Aboneliklerde başlangıç, bitiş, ödeme ve salon bağı |
| 49 | Salon ve Salon Başvurusu: gün gün saat, kapalı, 7/24, en az ve en çok fiyat, özellikler (liste Taksonomi'den). Başvuruda çoklu branş ve olanaklar. ₺ seviyesi "Fiyat seviyesi" adıyla durdu; başvuranın yazdığı saat metni ayrı satırda |

Panele özel dosyalar: `cekirdek/css/salon-ek.css`, `cekirdek/js/salon-ek.js`, `cekirdek/js/isletme-paket-ek.js`.
Test: Chromium 1440 ve 390, WebKit iPhone 15'te 30'ar kontrol geçti. Gerçek iPhone'da denenmedi.
Sunucu işi: canlı kodda salon, paket, abonelik ve başvuru tablosu yok; modülün tamamı yeni.

## Revizyon 36 · sihirbazlar (52, 53) (18.12.2026)

| Madde | Yapılan |
|---|---|
| 52 | `kesif/salon-bul-adim.html`: önce "Salonda eşleştiği bilgi"; yanıt şekli ve seçenekler ona göre gelir. Branş ve olanaklar Taksonomi'den, fiyat en az/en çok, konum ortak il/ilçe. Eski seçenekler gizlenir, silinmez. Site `salon-bul-v1.html` aynı kayıtlardan üretildi |
| 53 | Salon Bul ve Antrenör Bul: adım ikonu, başlığı, seçenek ikonu, alt bilgisi. Programını Bul ve Oluşturucu: adım başlığı ve açıklaması düzenlenir. Dört sihirbaz ve Fit Testleri'nde "Sayfa Metinleri" sekmesi. Test formunda "Listedeki kart". `challenge.html` içinde "Challenge Oluştur" sekmesi |

Panele özel dosyalar: `cekirdek/js/sihirbaz-veri.js`, `sihirbaz-ek.js`, `test-kart-ek.js`, `cekirdek/css/sihirbaz-ek.css`.
Test: Chromium 1440 ve 390, WebKit iPhone 15'te geçti. Gerçek iPhone'da denenmedi.
Gastro eki: adım listesinde seçenek sayısı ve durum; her seçenekte "Bulduğu" sayısı (önizleme listesinden hesaplanır); dört adım formunda sitedeki görünüm; Form Koçu'nda "Sayfa Metinleri".
Kalan: "Bulduğu" sayılarını canlıda sunucu vermeli; fiyat sınırları (1.500 ve 3.000 ₺) örnek; sayfa metinleri ve testlerin ortak uyarıları canlıda kodda sabit, sunucu işi.

## Revizyon 36 · reklam önizleme ve teklifler (63d) (18.12.2026)
- Yeni ekran `reklam/onizleme.html`. Seçilen kampanyanın künyesi, kreatif önizlemesi ve alanları görünür; `?id=` ve geri tuşu çalışır. Dosyalar: `cekirdek/js/reklam-onizleme.js`, `cekirdek/css/reklam-onizleme.css`, `veri/reklam-onizleme.js`.
- Yeni ekranlar `reklam/teklifler.html` ve `reklam/teklif.html`: Marka İş Birlikleri formundan gelen istekler, formdaki bütün alanlarla. Durumlar canlıdaki gibi: Yeni, Okundu, Yanıtlandı, Arşiv. 6 kayıt örnektir.
- Kalan: durum ve ekip notu için sunucu ucu.
- 63 ek: kampanya düzenleme sayfası `?id=` ile o kampanyanın kendi kaydını açar; bilinmeyen alan boş, bilinmeyen kimlikte "Kampanya bulunamadı". Dosya: `cekirdek/js/reklam-kampanya-kayit.js`, veri `veri/reklam-onizleme.js`.

### Ek maddeler: 45, 46, 47 (talep ve başvurular)

| Madde | Yapılan |
|---|---|
| 45 | Göz artık tam detay sayfası açıyor: `kesif/sahiplenme-talebi`, `kesif/deneme-dersi`, `kesif/salon-degisikligi`, `antrenor/profil-degisikligi`, `antrenor/iade-talebi`, `site/partner-basvurusu`, `uye/veri-talebi`, `uye/form-basvurusu`, `uye/icerik-onayi`. `antrenor/basvuru` ve `kesif/salon-basvuru` her kayıtta kendi kişisini gösteriyor; önce hepsinde ilk kişi çıkıyordu. Salon başvurusundaki maskeli telefon açıldı |
| 46 | Salon ve antrenör değişikliği: metin farkı vurgulu, fiyat farkı tutar ve yüzdeyle, görsel küçük resimli; belgeler, kontrol listesi, "Ek bilgi ya da belge iste". Bütün talep sayfalarında telefon, e-posta, adres |
| 47 | Deneme dersi: açıklama, "Ders:" etiketi, telefon ve salon yanıtı sütunları, durumların anlamı. Yanıt süresi canlı kodda tanımlı değil; ekranda saat yazmıyor. Salon paneli önizlemesi "24 saat" diyor (`fit-isletme-v3/destek/sss.html`, `talep/index.html`), karar bekliyor. Detayda alternatif saat, salonun yanıtı, üyeliğe dönüş, hatırlat (yalnız süre aşılınca), başka salona yönlendir, iptal. Deneme dersi, veri talebi ve satış listelerinde antrenör ya da editör adı taşıyan üye kayıtları üye adı aldı |

Ortak dosyalar: `cekirdek/js/talep-detay.js`, `cekirdek/css/talep-detay.css` (kaynak Fit; dört panelde birebir aynı). Kayıt `?id=` ile sayfadaki `#tdKayit` verisinden dolar; bu yüzden `kayit-doldur.js` bu sayfalara dokunmaz. Kararlar yalnız açık oturumda tutulur.
Test (dört panel birlikte): 187 sayfa ve kayıt taraması sorunsuz, 202 tıklama denetimi geçti; Chromium 1440 ve 390, WebKit iPhone 15. Gerçek iPhone'da denenmedi.
Sunucu işi: salona ve üyeye giden bildirimler önizlemede gerçekten gitmez. Salon, sahiplenme, deneme dersi, salon değişikliği ve partner tabloları canlıda yok. `antrenor_basvurulari` için karar notu, `iade_talepleri` için karar notu ve ret gerekçesi alanı gerekir.

## Revizyon 36 · 63b/c (salon-form) · 18.12.2026
- Performans ve Metrikler: reklam veren, kreatif, sponsor süzgeci; kart altında rakamın sahibi; Yayındaki reklam ve Dönüşüm kartları; satış ortağı satışları. Fit ayrıca dönem süzgeci ve grafiği, etkileşim, reklam noktaları; raporda Nerede ve Kime, Kreatif, Dönemler sekmeleri.
- Reklam raporu: "Reklam Verenin Gördüğü" sekmesi, PDF ile aynı belge sayfada.
- Dosyalar: cekirdek/js/reklam-rapor-ek.js, cekirdek/css/reklam-rapor-ek.css (dört panelde aynı), assets/ornek-raporlar/reklam-rapor-veri.js (panel listelerinin kopyası; liste değişirse yenilenmeli). rapor.js ve veri.js değişmedi.
- Performans sayfası `?kreatif=`, `?veren=`, `?sponsor=` değerini okuyup süzgeci seçili açar; kayıt yoksa uyarı verir. Kreatifler listesindeki 64 bağlantının hepsi denendi (Chromium 1440, WebKit iPhone 15).

## Madde 90-92 ve alan denetimi (19.12.2026)
- Antrenör Onayları: egzersiz ve challenge için liste ile eski/yeni karşılaştırması.
- Eklenen alanlar: program fiyatı ve dönemi; antrenör kapağı, cinsiyet, birlikte çalışma, challenge seçimi; hizmette spot, çalışma şekli, seans süresi, geçerlilik; challenge'da günlük görev ve kanıt tipi.
- Uzmanın değişikliği admin onayından sonra siteye çıkar; onaya kadar eski hâl durur. Sözleşme: `docs/v3/icerik-onay-sozlesme.md`.
- Test: `test-icerik-onay-90-92.cjs` 246/246, `test-alan-denetimi-92.cjs` 369/369 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi.
- Yayında değil; push ve Pages kullanıcı onayı bekliyor.

## Madde 102 · Program haftaları süreden gelir (19.12.2026)

- Hafta sayısı programın süresinden gelir, en çok 52 hafta (formda ve kaydederken). Süre kısalınca dolu hafta silinecekse onay sorulur; vazgeçince eski süre kalır, onaylanınca Geri al var.
- Haftayı Kopyala seçilen haftalara o haftanın günlerini ve evresini yazar. Sonraki Haftalara Uygula yalnız o haftaya özel günleri ve evreyi taşır; her hafta tekrarlanan gün zaten bütün haftalarda vardır. Kayıt biçimi değişmedi.
- 104 hafta nereden geliyordu: ortak `kayit-doldur.js` listedeki "12 hafta · haftada 3 gün" metninin bütün rakamlarını birleştirip süreye 123 yazıyordu, `program-ek.js` de bunu 104'e indiriyordu. Ortak dosya değişmedi; süre ve gün `program-ek.js` içinde doğru okunuyor.
- `program-kurgu.html` sayfasında süre alanı yoktu, eklendi. Dosyalar: `cekirdek/js/program-form.js`, `cekirdek/js/program-ek.js`, `cekirdek/css/program-ek.css` (antrenör panelindeki kopyalarla aynı kalmalı).
- Test: `docs/v3/test-hafta-102.cjs` 309/309 (dört panel birlikte; Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 95 · Çıplak sekme ve süzgeçler (19.12.2026)
- `reklam/konumlar`, `reklam/sponsorluk` ve `reklam/takvim`: kart başlığı, sekmeler, süzgeçler, renk etiketleri ve liste tek kartta (`section.pnl-card.kb-sekme-kart`; stil `cekirdek/css/panel-ek.css` sonunda, dört yönetim panelinde aynı blok). Alan, kayıt ve işlev değişmedi.
- Takvimde Dönem, Konum, Marka, Durum ve renk etiketleri "Takvim" sekmesinin içinde; "Liste" sekmesini zaten etkilemiyorlardı, o sekmenin kendi süzgeçleri duruyor.
- Test: `node docs/v3/test-ciplak-sekme-95.cjs` (Chromium 1440 ve 390, WebKit iPhone 15 profili); `TUM=1` dört panelin bütün sayfalarını tarar. Gerçek iPhone'da denenmedi.

## Madde 107 · Siteden gelen sahiplenme ve salon başvuruları (19.12.2026)
- Sahiplenme Talepleri ve Salon Başvuruları siteden gelen kayıtları listeler; ayrıntıda belge açılır, onay, ek belge ve ret sonucu siteye yansır. Aynı salonun talepleri karşılaştırılır; biri onaylanınca açık öbürleri kapanır.
- Salon formunda "Son doğrulama tarihi" (sitedeki "Son güncelleme" satırı). Boşsa satır görünmez.
- Sahiplenme listesinde örnek "Devredildi" etiketi kırmızıydı, ayrıntıdaki gibi yeşil oldu.
- Yeni dosyalar: `cekirdek/js/sahiplenme-onay.js`, `cekirdek/js/salon-dogrulama.js`. Ortak dosyalar değişmedi. Sözleşme: `docs/v3/sahiplenme-sozlesme.md`. Test: `docs/v3/test-giris-sahiplenme-107.cjs` 457/457. Yayında değil.
