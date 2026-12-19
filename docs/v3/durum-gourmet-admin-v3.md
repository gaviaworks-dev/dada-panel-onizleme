# Durum · gourmet-admin-v3

Son güncelleme: 17.12.2026. Önizleme paneli; canlı, sunucu, commit ve push yok.

## Modül tablosu

| Modül | Sayfa | Dönüştü | Denetim (kalan bulgu) | Safari + Chrome mobil | Uçtan uca: Chrome 1440 + 390 | Uçtan uca: Safari | V2 ↔ V3 alan |
|---|---|---|---|---|---|---|---|
| kontrol-paneli | 1 | evet | 1 | temiz | 4 / 4 | 2 / 2 | bakıldı |
| icerik | 8 | evet | 2 | temiz | 104 / 104 | 52 / 52 | bakıldı |
| isletme | 18 + 3 yeni | evet | 4 | temiz | 222 / 224 | 111 / 112 | bakıldı |
| kesif | 18 + 3 yeni | evet | 1 | temiz | 298 / 298 | 149 / 149 | bakıldı |
| topluluk | 11 | evet | 1 | temiz | 96 / 96 | 48 / 48 | bakıldı |
| uye | 20 | evet | 4 | temiz | 254 / 254 | 127 / 127 | bakıldı |
| etkilesim | 2 | evet | 0 | temiz | 26 / 26 | 13 / 13 | bakıldı |
| sosyal-medya | 3 | evet | 2 | temiz | 34 / 34 | 17 / 17 | bakıldı |
| site (reklam hariç, reklam teklifi dahil) | 20 | evet | 3 | temiz | 254 / 254 | 127 / 127 | bakıldı |
| cekirdek (raporlar hariç) | 51 + 12 giriş ve hata ekranı | 51 evet; 12'si V2 tasarımında | 6 | temiz | 494 / 494 | 247 / 247 | bakıldı |
| reklam, site/reklam*, cekirdek/raporlar | | bu ajanda değil; dokunulmadı | | | | | |

`isletme/rezervasyon.html` ortak testte kalıyor: sayfanın tek işlemi talebi iptal etmek ve gerekçe yazılmadan kaydetmiyor. Beklenen davranış bu; gerekçeli iptal ayrıca denendi ve geçti.

12 giriş ve hata ekranı (giriş, şifre, doğrulama, davet kabul, 500, bakım, çevrimdışı, çıkış vb.) V2 tasarımıyla duruyor: panel kabuğu ve liste içermiyorlar. Taşma ve JS hatası testlerinden geçtiler.

## Son test (18.12.2026, yayın öncesi son tur)

Kapanış turundan ve örnek veriyle eklenen alanlardan sonra baştan koşuldu. Çekirdek isteklerinin hepsi kapandı; 11 için karar: etiket kutusu olduğu gibi kalıyor ("Sosyal Medya olduğu yerde kalsın").

| Test | Sonuç |
|---|---|
| Ortak test, Chrome 1440 + 390 | 1782 / 1784 |
| Ortak test, Safari motoru (iPhone) | 891 / 892 |
| Modüle özgü senaryolar, Chrome (18.12.2026) | 87 / 87 |
| Modüle özgü senaryolar, Safari motoru (18.12.2026) | 43 / 43 |
| `pencere.cjs` (Ekle ve Düzenle pencereleri) | 28 sayfa, 59 pencere, sorun 0 (18.12.2026) |
| `mobil.cjs` | bu ajanın sayfalarında 0 bulgu; tek bulgu `site/reklam-alanlari.html` (reklam ajanının sayfası) |
| `denetle.cjs` | bu ajanın sayfalarında 24 bulgu, nedenleri aşağıda |

- Bildirim: veri-bildir düğmeleri (104 sayfa, 29 ayrı düğme) ve Kaydet (64 sayfa, kayıtlı ve yeni) 1440, 390 ve Safari motorunda en çok bir bildirim veriyor; çift bildirim yok. Kaydet'te bildirim vermeyen 4 durum güvenlik, rol ve izin grubu formu: önce e-posta kodu penceresi açılıyor. Ret penceresi tek bildirim veriyor. Telefonda aynı anda en çok iki bildirim görünüyor.
- Ortak testte kalan 2 + 1 sonuç aynı sayfa: `isletme/rezervasyon.html` (yukarıdaki not).

## Uçtan uca testin kapsamı

- Ortak test, 169 sayfada: yatay taşma, JS hatası, arama, durum sekmesi, süzgeç, sayaç süzgeci, çöpe taşıma ve onayı, klavyeyle sıralama, sekmeler, dil değişimi, görsel yükleme ve kırpma, satır ekleme ve silme, değişiklik ve kayıt, zorunlu alan, yeni kayıt. Her kontrol yalnız o özelliği olan sayfada çalışır.
- Modüle özgü senaryolar: sahip atama, rezervasyon iptali, karar penceresi, SSS konuları ve toplu taşıma, bağlama alanı, menü bölümü, para alanı, sayfa SEO alanları, SEO skoru, eksik dilleri çevirme, taksonomi, menü kalemi, yasal metin, ayar metinleri, rol kaydında kod, push önizlemesi, sosyal gönderi, üyenin oturumlarını kapatma, destek talebinin durumu, destekte kanal süzgeci, Gelen Kayıtlar listesi ve iki ayrıntı penceresi, fotoğraf ve etkinlik onayı (nedensiz ret engeli), sahiplenme talebi ve eşleşme sonucu, üyenin puan ve rozet listeleri, şablonda Grup ve medyada Rol süzgeci, ⋯ menüsü, Güncelle / Kaydet kuralı ve fareyle sürükleme (yalnız 1440).
- Satır pencereleri ortak `pencere.cjs` ile tarandı. `sayfalar/duzenle` içindeki 9 "ekle" düğmesi pencere açmaz, satırı yerinde ekler (V2 ile aynı).
- Denenmeyen: liste sıralamasında dokunmayla sürükleme (klavye ve fareyle denendi); gerçek telefon (Safari motoru iPhone profiliyle çalıştı).

## Canlı ↔ V3 alan karşılaştırması

**Kaynak:** dal `d2-alim-1217`, commit `f85c824e` (17.12.2026), yalnız okundu. İlk karşılaştırma eski dalla (`entegrasyon-20261112`) yapılmıştı; iki dal çelişince d2 geçerli. V2 zaten d2'ye yakın olduğu için farkın çoğu V3'te vardı.

**Bu turda eksik çıkanlar, hepsi eklendi.** Canlı yollar `resources/views/yonetim/` altında:

| Canlı dosya | V3 sayfası | Eksikti, eklendi |
|---|---|---|
| etkinlikler/form | kesif/etkinlik | Kapak lisansı ve kapak kaynağı (tabloda var, canlı formda yok; bkz. Sunucu işi) |
| etkinlikler/index | kesif/etkinlikler | Sıra: satırı sürükleyerek |
| isletme-basvurulari/index | isletme/basvurular | "Bekliyor ve İncelemede" süzgeci; sahiplenme satırları kendi sayfasına gider |
| isletme-basvurulari/show | isletme/sahiplenme (yeni) | Mekân eşleşmesi, aynı mekâna açık talepler, doğrulama listesi, İncelemeye Al, karar |
| icerik-onaylari/fotograf | isletme/fotograf-onayi (yeni) | Fotoğraf ayrıntısı, ret nedeni (zorunlu), karar notu |
| icerik-onaylari/etkinlik | isletme/etkinlik-onayi (yeni) | Etkinlik ayrıntısı, değişen alanlar, ret nedeni (zorunlu), karar notu |
| icerik-onaylari/index | isletme/degisiklik-onaylari | Fotoğraf ve etkinlik satırlarının ayrıntı bağlantısı |
| isletme-profilleri/show | isletme/isletme | Sahip satırında "Sahiplikten çıkar" |
| iletisim/gorus-bildir | uye/formlar, "Gelen Kayıtlar" | Görüş Bildir listesi ve salt okunur ayrıntısı; iletişim formu kayıtları ve durumu |
| turetilmis/admin/izin/grup-form, config/izinler (37 dosya) | kimlik-yetki/izin-grubu | Canlıdaki 37 modül ve özel izinler; V2'deki genel örnek satırlar çıktı |
| mekan-bul/ayarlar, sayfalar/form | kesif/mekan-bul, sayfalar/fit-sayfa | Sitede Görüntüle |
| yasal/form | yasal-metinler/fit-metin | Yeni metinde "var olanın devamıysa Yeni Sürüm ile kopyala" notu |

**Zaten vardı, iş çıkmadı:** ayarlar, bildirim şablonları, Dada Route (rota, pilot ülkeler, ibadethane), ödemeler, iadeler, paket alımları, taksonomi (grup, kıta, bayrak), mekânda Geçmiş sekmesi, sistem durumu, entegrasyonlar, görevler, Genel Bakış sayaçları, yasal metin durumları.

**Yalnız listelenen (reklam ve rapor ajanlarının):** reklam/*, reklam-teklifleri, sponsorluk listesi ve formu, `sponsorluk/rapor` (yalnız eski dalda var; düşmemeli), reklamın fiyat ve komisyon izinlerinin ekranları.

**İlk turda geri konanlar:** uye/uye-detay (Hesabı Doğrula, Şifre Sıfırlama Gönder, Oturumları Kapat, E-posta Yaz, Veriyi Dışa Aktar, künye); uye/destek-talep (durum ve talep bilgileri); uye/destek (Kanal, Atanan, mesaj ve dosya sayısı); izin-grubu (Ödeme kimliği, İç not); mekan-bul-adim (cevap değeri); bilgi-hatalari (Açıklama, Kaynak); rezervasyonlar (Kişi, şube); site/index (Yükleyen, klasör); icerik ve etkinlik listeleri (okuma süresi, görüntülenme, bölüm sayısı, ücret).

**Örnek veriyle eklenenler** (canlıda var, V2'de verisi yoktu; değerler elle yazıldı, gerçek kişi ya da canlı veri değil):

| V3 sayfası | Eklenen |
|---|---|
| uye/uye-detay | Üyelik tarihi, ad soyad, dil, e-posta ve telefon doğrulaması; kademe basamağı, onay bekleyen puan, sıradaki kademe; Kazanılan Rozetler (8), Eksik Rozetler (21, ilerlemesiyle), Puan Defteri (son 9 hareket) |
| kesif/etkinlikler | Görüntülenme |
| icerik/rehberler | Mekân ve etkinlik sayısı (toplamı üstteki sayaçlarla aynı) |
| uye/bildirim-sablonlari, bildirim-sablonu | Grup, Alıcı, Tetikleyici; Grup süzgeci |
| site/index, medya-kaydi | Rol (Kapak, Galeri) ve bağlı mekân; Rol süzgeci |
| isletme/fotograf-onayi, etkinlik-onayi, sahiplenme | Açıklama, dosya, bugünkü kapak; tür, kapasite, ücret, değişen alanlar; telefon, e-posta, yetki onayı ve eşleşme sonucu |

Üyenin V2'deki "Usta kademesi" ve rozet adları panelin kendi kademe ve rozet listesinde yoktu; 1.240 puanın karşılığı olan Gurme kademesi ve listedeki rozetler yazıldı. Fotoğraf onayında görselin yerinde yer tutucu var.

**Yeri ya da adı değişen:** sıra numarası kutuları → sürükleyerek sıralama; meta başlık ve açıklama → SEO başlığı ve açıklaması; "Arama motorlarında indekslensin" → "Arama motorlarında çıksın"; askıya alma ve engelleme → Hesap durumu; bildirim şablonunda tetikleyici → formda "Ne zaman gider"; Mekân Bul'da anahtar → adım formu.

### Reklam Teklifleri (18.12.2026)

Canlıdaki `reklam-teklifleri` ile V3'teki Partner Başvuruları aynı formun (`/marka-is-birlikleri`) aynı kayıtları; tür ve durum adları da aynı. Yeni liste açılmadı, var olan sayfa canlıya uyduruldu ve ayrıntı sayfası eklendi.

| Konu | Canlı | V3 |
|---|---|---|
| Durum sekmeleri | Yeni, Okundu, Çözüldü, Spam | Aynı; açılışta Tümü (canlıda Yeni) |
| Liste alanları | Tür ve kaynak, sayfa, takip no, marka, özet ve süre, gönderen, e-posta, durum, tarih ve saat | Hepsi var; sayfa yolu yalnız ayrıntıda |
| Arama | Marka, takip no, e-posta | Aynı |
| Süzgeç | Tür, Kaynak, Tarih | Aynı; V3'teki Hazır paket / Kendi seçimim süzgeci de duruyor |
| Toplu işlem | Okundu, Çözüldü, Spam, Yeniye al, Sil | Aynı; Sil onay ve e-posta kodu ister (panelin kalıcı silme kuralı) |
| Ayrıntı | İletişim, teklif özeti, not, durum, künye | Aynı alanlar, 8 kaydın her birinde kendi içeriği |
| Reklam veren oluştur | Gourmet'te yok | Eklenmedi (Gastro'da var) |

Kişi, e-posta, telefon, paket, alan ve not içerikleri örnek veridir.

## Canlı menü ↔ V3

Kaynak: `config/yonetim-menu.php`, dal `d2-alim-1217`, commit `f85c824e`. Canlı menüdeki 46 satırın hepsinin V3'te karşılığı var; reklam ve rapor satırları kendi ajanlarında.

| Canlı menü | V3 sayfası | Not |
|---|---|---|
| Genel Bakış | kontrol-paneli/index |  |
| Sayfalar & SEO | cekirdek/sayfalar/index | Adı "Sayfalar" |
| Taksonomi | icerik/taksonomi |  |
| Konum Sözlüğü | icerik/konumlar |  |
| Arama Yönetimi | site/arama |  |
| Yönlendirmeler | site/yonlendirmeler | Canlı menüde gizli |
| Mekânlar | kesif/index |  |
| Mekân Bul | kesif/mekan-bul | Adı "Mekân Bul Sihirbazı" |
| Şubeler | kesif/subeler |  |
| İşletme Profilleri | isletme/index |  |
| İşletme Başvuruları | isletme/basvurular, sahiplenme |  |
| Rezervasyon Talepleri | isletme/rezervasyonlar |  |
| Gurme Lezzetler | icerik/index |  |
| Dada Route | kesif/rotalar ve route-* sayfaları |  |
| Etkinlikler | kesif/etkinlikler |  |
| Şehir Rehberleri | icerik/rehberler |  |
| Mekân Önerileri | topluluk/mekan-onerileri |  |
| Etkinlik Önerileri | topluluk/etkinlik-onerileri |  |
| Değerlendirmeler | uye/degerlendirmeler |  |
| Üyeler | uye/index |  |
| Paket Alımları | isletme/paket-alimlari |  |
| Ödemeler | isletme/odemeler |  |
| İade Talepleri | isletme/iadeler |  |
| Faturalar | isletme/faturalar |  |
| Destek Talepleri | uye/destek |  |
| Gelen Mesajlar | uye/formlar, "Gelen Kayıtlar" | İletişim formu ve Görüş Bildir; ayrı menü satırı yok |
| Reklam Teklifleri | site/partner-basvurulari, site/reklam-teklifi | Aynı kayıtlar; eski ad Partner Başvuruları. Menüde Destek Talepleri'nin altında |
| Sıkça Sorulan Sorular | site/sss |  |
| Moderasyon | uye/moderasyon |  |
| Rozetler & Kademeler | topluluk/index |  |
| Log Kayıtları | cekirdek/denetim-izi/index | Adı "Denetim İzi" |
| İçerik Onayları | uye/icerik-onaylari, isletme/degisiklik-onaylari | V3'te iki satır |
| Formlar & Başvurular | uye/formlar | Canlı menüde gizli |
| Duyurular | uye/duyurular | Canlı menüde gizli |
| Menü & Navigasyon | site/menu |  |
| Site Metinleri | cekirdek/site-ayarlari/fit-ayarlar | Menü satırı yok; Site Ayarları sayfasından açılıyor |
| Paketler & Özellikler | isletme/paketler |  |
| Kuponlar | isletme/kuponlar |  |
| Reklam & Sponsorluk | reklam ajanında | Bu ajan bakmadı |
| Raporlar | rapor ajanında | Bu ajan bakmadı |
| Yasal Metinler | cekirdek/yasal-metinler/index |  |
| Bildirim Şablonları | uye/bildirim-sablonlari |  |
| Ayarlar | cekirdek/site-ayarlari/index | Adı "Site Ayarları" |
| Entegrasyonlar | cekirdek/entegrasyonlar/index |  |
| Görevler & Zamanlanmış İşlemler | site/gorevler | Adı "Görevler" |
| Sistem Durumu | cekirdek/sistem-sagligi/index | Adı "Sistem Sağlığı" |

**Yalnız V3 menüsünde olanlar** (d2 menüsünde kendi satırı yok): Mekân Bilgi Hataları (canlıda Moderasyon'un içinde), İletişim Kayıtları, Mesaj Denetimi, Davet ve Referans, Veri ve İzin Talepleri, Push Bildirimleri, Sosyal Medya bölümü, Medya Kütüphanesi, Dil ve Çeviri, İçe ve Dışa Aktarım, Ana Sayfa Düzeni, Arayüz Kapsamı, Kullanıcılar, Roller ve Yetki. Hiçbiri kaldırılmadı.

## Yayın öncesi temizlik (18.12.2026)

- **Kişi adları:** Bir kişi adı bütün sayfalarda "Mete Örnek" oldu (ad, bağlantı adresi, e-posta, data-* dâhil). Paneldeki 137 kişi adı canlı kaynakta arandı (yalnız okuma, `d2-alim-1217`). Beşi canlıda da geçiyor. Dördü canlıda da test ve örnek verisi: Ayşe Yılmaz, Ayşe Demir, Mert Kaya, Elif Şahin. Biri gerçek kişi: adı burada yazılmıyor, araştırma verisinde adı geçen bir şef. Bu ad "Emre Örnek" oldu.
- **Serbest metin:** Panelde 24 karakterden uzun 2.492 metin canlı kaynakta arandı. Birebir geçenler yalnız sitenin kendi yazıları: kategori, rozet koşulu, SSS sorusu, menü adresi. Üye yorumu, not ya da yazışma canlıdan alınmamış.
- **Reklam teklifleri:** reklam ajanının eşlemesiyle gönderenler "Örnek Gönderen 1–7", telefonlar +90 500 000 10 21–26 oldu (500 ön eki hiçbir operatöre verilmemiş). Team-lead kararı: öbür uydurma adlar kalır (kural yalnız gerçek kişi); üst çubuktaki kişi kabuk.js ile veri/panel.json personasından yazılır, değiştirilmez.
- **IP:** Denetim izindeki üç gerçek operatör bloğu (88.243.11, 85.34.90, 78.180.4) belge için ayrılmış bloklarla değişti (203.0.113, 198.51.100, 192.0.2). Öbür IP'ler zaten bu bloklarda.
- **Telefon ve e-posta:** Üyedeki gerçek numara, +90 555 000 48 80 oldu. Bütün e-postalar `.ornek` uzantılı. `kvkk@`, `support@`, `noreply@dadagourmet.com` sitenin kendi adresleri; kaldı.
- **Prototip yazısı:** Bildirimlerdeki "(prototip)" ekleri kalktı: Yayın Takvimi'nde 3, Push'ta 1, Denetim İzi'nde 1. Üst bardaki "Prototip rol değiştirici" dört panelin ortak başlığı; iş bitince team-lead sekiz panelde birden "Rol değiştirici" yapacak, bu ajan dokunmadı. Görünmeyen HTML yorumundaki bir "Prototipte" sözcüğü kaldı (`entegrasyonlar/ayar`).
- **Sayaç ile liste:** Satırı süzen bütün sayaç kartları artık listedeki satırları sayıyor. 75 karttan 21'i farklı sayı gösteriyordu. Değişenler: değerlendirme (İnceleme bekleyen 5, Yayında 3), içerik onayları 4 ve 4, mesaj denetimi 2, destek 4, formlar 4, davet 1, etkinlik önerileri 1 ve 1, sistem bildirimleri, sayfalar 9, arama 8, yönlendirme 7. Ana sayfa düzeni ve yasal metinde kartın adı sayılan şeye uyduruldu: "Yayındaki blok" 11, "Yürürlükteki metin" 7.
  - Değerlendirmelerde rapordaki 5 sayısı korundu: listeye örnek veriyle 3 bekleyen yorum eklendi, sekme ve satır 5.
  - İşletme başvurularında kart "Bekliyor ve İncelemede" kuyruğunu süzüyor: 3, rapordaki sayı.
  - Gurme Lezzetler'deki 412 ve SSS'deki 24 sitenin toplamı; raporlar da bu sayıları kullanıyor. İkisi süzen kart değil artık: "Sitede yayında 412", "Sitedeki soru 24".
  - Kontrol panelindeki kartlar açtıkları listeyle aynı: Bekleyen değerlendirme 23 → 5 (artık Değerlendirmeler'i açıyor, önce Moderasyon'u açıyordu), İşletme başvurusu 6 → 3, Onay bekleyen işlem 14 → 4.
- **Çekirdek değişikliği:** Paneldeki eski geçici çözümlerin hepsi önceki turlarda kalkmıştı; yenisi yok. E-posta kopyala düğmesi kendi bildirimini vermiyor, `data-bildir` taşıyor. İzin matrisi telefonda kart oluyor; panelin "Özel izinler" hücresi kartta kendi satırına alındı (`panel-ek.css`).

## Denetim

Başlangıç (17.12.2026, bütün panel): 165 sayfada 792 bulgu. Son durum: bu ajanın sayfalarında 24 bulgu. Bu ajanın sayfalarında kalanlar ve nedenleri:

| Bulgu | Sayfa | Neden |
|---|---|---|
| G82 son güncelleme sütunu | entegrasyonlar (2), sistem-sagligi (2) | Kayıt değil, o an ölçülen durum; canlıda da tarihi yok |
| G82 | kullanicilar/okurlar, isletme/degisiklik-onaylari, topluluk/uye-rozetleri, uye/veri-talepleri | Tarih sütunu var, adı işin kendisi: Üyelik, Gönderildi, Kazanıldı, Açılış |
| G82 | icerik/konum, icerik/konumlar, isletme/paketler, kesif/mekan-bul, site/aktarim, site/kapsam, uye/index, yardim/arama | Başvuru ya da eşleştirme tablosu; güncellenen kayıt değil |
| G31 uzun açıklama | isletme/etkinlik-onayi, isletme/sahiplenme, site/reklam-teklifi | Araç, gizli duran öbür kayıtların alt satırını da sayıyor; görünen metin en çok 47 karakter |
| G31 sayı | kontrol-paneli | Sayı değil, günün tarihi |
| G9-G72 satır içi arama | uye/duyuru, sosyal-medya/gonderi | Kutuyu ortak bileşen üretiyor (istek 11) |
| G1 tek sekme | sosyal-medya/gonderi | İkinci sekme yalnız kayıtlı gönderide; yeni gönderide şerit gizleniyor |
| Ortak2 küçük başlık | uye/uye | Kişi formu; içerik başlığı yok |

## Sorular

Açık soru yok. Verilen kararlar:

1. Etkinlikte kapak lisansı, kapak kaynağı ve sıra canlı tabloda var; eklendi.
2. `kesif/mekan-bul` canlıdaki gibi: adım ve seçenek eklenip silinmiyor.
3. Mekân formundaki "Merkez Şube" bölümü kaldı.
4. `uye/metin-sablonu` ve `site/yonlendirme`: canlıda taslak durumu yok, seçenek eklenmedi.
5. Görüş Bildir, Gastro'daki gibi "Formlar ve Başvurular" içinde "Gelen Kayıtlar" sekmesi. 8 örnek kayıt elle yazıldı; gerçek kişi ya da canlıdan metin yok.

## Sunucu işi gerektirenler

- Etkinlik formundaki Yaş sınırı, Kimler katılabilir, Organizatör, Resmî site, İlçe, Enlem, Boylam, ücret etiketi, kontenjan notu, program ve etiketler: kolonları var, ama canlı form ve `EtkinlikKaydetIstegi` bunları kaydetmiyor.
- Kapak lisansı ve kaynağı da aynı durumda. Ayrıca site künyeyi yalnız `kapak_eser_sahibi` doluysa gösteriyor; bu alan formda yok, istenirse eklenmeli.
- "Çöpe Taşı" canlıda geri alınabilir silme olmayan türlerde (kupon, rozet, kademe, paket, terim, arama kuralı, izin grubu vb.) gerçek silme demek; geri alma için sunucu işi gerekir.
- "Son güncelleme": tarihi bilinmeyen 24 listede "—" yazıyor; uydurma tarih kalmadı. Gerçek değer ve sıralama sunucudan gelmeli.
- Sürükleyerek sıralama: sıra numarası kutuları kalktı; yeni sıranın toplu kaydı gerekir.

## Kaldırma adayları

Hiçbiri kaldırılmadı; karar kullanıcıda.

| Modül | Alan | Neden | Canlıda nerede |
|---|---|---|---|
| icerik, kesif/etkinlik, sayfalar | Sabit anahtar | Adres alanına çok yakın; editör için anlamı belirsiz | Lezzet, şehir rehberi, etkinlik ve sayfa formları |
| yasal-metinler | Belge anahtarı | Boşsa addan oluşuyor, yayından sonra değişmiyor | Yasal metin formu |
| sayfalar | Şablon, Üst sayfa, Sayfa türü | Teknik seçim | Sayfa formu |
| icerik/rehber | Merkez enlem ve boylam | Şehir seçiminden bulunabilir | Şehir rehberi formu |
| kesif/mekan | Mekân kodu | Sistem verebilir | Mekân formu |
| kesif/mekan-bul-adim | Anahtar, Seçenekler kaynağı | Salt okunur; editörün işine yaramıyor | Mekân Bul adım formu |
| site-ayarlari | Salt okunur satırlar | Panelden değişmiyor | Ayarlar |

## Aynı tür sayfalar

İçerik formlarında sıra aynı: kapak (varsa), büyük başlık, Spot, metin, öbür alanlar. Sağ sütunda Yayın ya da Durum, Çeviri Durumu, SEO Skoru. İlk sekme "Detay", SEO ayrı sekme.

| Tür | Sayfalar | Örnek alınan | Ortak hale gelenler | Farklı kalan ve nedeni |
|---|---|---|---|---|
| Mekân | kesif/mekan, kesif/sube | gastro tarif | Büyük başlık, bağlama pencereleri, Yayın kartı | Mekânda 8 sekme: alan sayısı çok. Şubede Spot ve SEO yok: V2 formunda da yok |
| Etkinlik | kesif/etkinlik | gastro tarif | Lezzetle aynı düzen | Yer, tarih ve kontenjan alanları |
| Lezzet | icerik/lezzet | gastro tarif | Aynı düzen | Yazar adı ve Okuyucu notu: site yazısında görünüyor |
| Rehber ve yazı | icerik/rehber | icerik/lezzet | Aynı düzen | "Bölümler" sekmesi: sayfa bölümlerden oluşuyor |
| Terim | icerik/taksonomi-terim | onaylı form | Tek ad alanı ve dil seçici | Metin ve SEO yok: V2 formunda da yok |
| Kişi | kullanicilar/uye, kullanicilar/okur, uye/uye, uye/uye-detay | kullanicilar/uye | İlk ikisinde: ad, e-posta, telefon; Kayıt Bilgisi; sağda gerekçeli Durum | Ekip üyesinde rol ve oturum; site üyesinde tercih, bülten ve onay sekmeleri. uye/uye ve uye/uye-detay ayrı düzende: alanları farklı |
| Reklam teklifi | site/partner-basvurulari, site/reklam-teklifi | gastro teklifler, teklif | Sütun, süzgeç, toplu işlem ve ayrıntı bölümleri | Başlıkta marka adı yazıyor; Reklam Veren Oluştur yok, canlıda da yok |
| SSS | site/sss-soru, site/sss-konu | icerik/lezzet | Büyük başlık, açıklama, sağ sütun | Konuda cevap ve SEO yok |
| Sayfa ve yasal metin | sayfalar/fit-sayfa, yasal-metinler/fit-metin | icerik/lezzet | Başlık, Spot, Metin, SEO | Yasal metinde sürüm, değişiklik özeti, yürürlük ve üye onayı |

## Bilinmesi gereken değişiklikler

- Altı yeni sayfa: `kesif/route-filtre`, `route-pilot`, `route-sarj-istasyonu`; `isletme/sahiplenme`, `fotograf-onayi`, `etkinlik-onayi`. Liste içindeki formlar ayrı sayfaya alındı.
- Canlıda olup V2'de olmayanlar eklendi: sayfa ve yasal metin gövdesi, yasal metnin SEO alanları, SSS konuları, arama kuralı ekleme. Lezzete Alıntılar, Yazar adı, Etiketler ve Okuyucu notu kondu (sunucu kabul ediyor).
- V2 hatası düzeldi: yasal metinde "Tür" alanı "Dil" menüsünün içine düşmüştü.
- İşletme sahibini atama ayrı pencereye alındı; boş e-posta alanı bütün işletme kaydını kilitliyordu.
- Yeni kayıt formları artık örnek tarihle ya da "Yayında" durumuyla açılmıyor.
- Canlıda silinemeyen türlerden Çöp kaldırıldı: destek, davet, mesaj denetimi, veri talebi, bildirim şablonu, aktarım, kapsam, reklam teklifi, işlem kayıtları.
- "Karar ver" penceresi eklendi: mesaj denetimi, veri talepleri, sistem bildirimleri.
- Durum alanı olan 5 formda ikinci "Taslak Kaydet" düğmesi kaldırıldı.
- V2 kısayolları: "Taslak kopya" etkinlik listesinin ⋯ menüsünde, "Üye yüzünü gör" ise "Sitede Görüntüle" adıyla duruyor. "Dada Route'u aç", "İşletme panelinde gör" ve "Log kayıtlarına git" canlıda olmadığı için konmadı.
- Kayıt sayfalarında Denetim İzinde Gör ve (varsa) Sürüm Geçmişi sağ üstteki ⋯ menüsünde; son güncelleme satırı Yayın kartının hemen altında. Tarihi bilinmeyen kayıtta satır yok.
- Alt çubukta ana düğme var olan kayıtta "Güncelle", yeni kayıtta ve pencerede "Kaydet". Ayar sayfalarında (güvenlik, profil, site ayarları, entegrasyon ayarı) "Kaydet" kaldı.
- Duyuru ve push dilleri TR, EN, DE, RU, ES oldu (V2'de EN, AR, DE).

## Revizyon 36 (18.12.2026)
- **15 Görsel en üstte:** Push bildirimi, reklam kreatifi ve reklam veren (logolar) formlarında görsel bölümü ilk sıraya alındı; medya dosyası formuna eksik olan görsel alanı eklendi. Yerinde kalanlar: site ayarlarındaki logo ve favicon, SEO paylaşım görseli, sosyal medya gönderisi.
- **16:** detayda tekrar eden ana sayfa kartı alanı bulunmadı.
- **20 Yayın kutusu:** karşılığı olmayan alanlar gizlendi: SSS sorusu (Yayın Zamanı, Ana Sayfada), duyuru (Öne Çıkar, Ana Sayfada), form tasarımı (yayın ve kapanış tarihi, saklama süreleri). SSS'de Öne Çıkar kaldı; canlı kod onu kaydediyor.
- **33/36:** üst sağ düğme sekmeye göre değişiyor (7 ekran). "Grup Ekle" ve kademe "Satır Ekle" sayfa başına taşındı ("Yeni Grup", "Yeni Kademe"). Geliştirici dili notları sadeleşti. Kademe eşiğine ve rozet puanına puanın kaynağı yazıldı.
- **53 Sihirbazlar:** `kesif/mekan-bul-adim.html` dört adımı da yönetiyor (11 soru, 126 seçenek; önce yalnız 1. adım vardı). Hızlı filtrede değer kurala, pilotta alanlar kaynağa göre değişiyor. Yeni dosya `cekirdek/js/panel-ek.js`.
- **63d Önizleme:** yeni ekran `reklam/onizleme.html`. Seçilen kampanyanın künyesi, kreatif önizlemesi ve alanları görünür; `?id=` ve geri tuşu çalışır. Dosyalar: `cekirdek/js/reklam-onizleme.js`, `cekirdek/css/reklam-onizleme.css`, `veri/reklam-onizleme.js`. Kalan: kreatif görselleri kayıtta yok.
- 63 ek: kampanya düzenleme sayfası `?id=` ile o kampanyanın kendi kaydını açar; bilinmeyen alan boş, bilinmeyen kimlikte "Kampanya bulunamadı". Dosya: `cekirdek/js/reklam-kampanya-kayit.js`, veri `veri/reklam-onizleme.js`. Listede olmayan 6 kampanya `site/reklam.html`e eklendi; durumları kayıtta yok, "—".

### Ek maddeler: 45, 46 (talep ve başvurular)
- `isletme/{sahiplenme,basvuru,degisiklik,rezervasyon,etkinlik-onayi,fotograf-onayi}`, `topluluk/{mekan-onerisi,bilgi-hatasi,etkinlik-onerisi}` ve yeni `uye/veri-talebi`: her kayıtta kendi kişisi, telefon, e-posta, adres, Ara, WhatsApp ve E-posta düğmeleri, zorunlu ret gerekçesi, geçmiş.
- Sahiplenmede çakışan talepler yan yana; mekân değişikliğinde eski ve yeni değer yan yana.
- Ortak dosyalar: `cekirdek/js/talep-detay.js`, `cekirdek/css/talep-detay.css` (kaynak Fit; dört panelde birebir aynı). Kayıt `?id=` ile sayfadaki `#tdKayit` verisinden dolar; bu yüzden `kayit-doldur.js` bu sayfalara dokunmaz. Kararlar yalnız açık oturumda tutulur.
Test (dört panel birlikte): 187 sayfa ve kayıt taraması sorunsuz, 202 tıklama denetimi geçti; Chromium 1440 ve 390, WebKit iPhone 15. Gerçek iPhone'da denenmedi.
- Sunucu işi: sahiplenme isteğinde açıklama; mekân ve etkinlik önerisi ile bilgi hatasında telefon; mekân önerisi ve bilgi hatasında karar notu; gönderenin adresi.

## Revizyon 36 · 63b/c (salon-form) · 18.12.2026
- Performans ve Metrikler: reklam veren, kreatif, sponsor süzgeci; kart altında rakamın sahibi; Yayındaki reklam ve Dönüşüm kartları; satış ortağı satışları. Dönüşüm iş birliği raporlarından gelir.
- Reklam raporu: "Reklam Verenin Gördüğü" sekmesi, PDF ile aynı belge sayfada.
- Dosyalar: cekirdek/js/reklam-rapor-ek.js, cekirdek/css/reklam-rapor-ek.css (dört panelde aynı), assets/ornek-raporlar/reklam-rapor-veri.js (panel listelerinin kopyası; liste değişirse yenilenmeli). rapor.js ve veri.js değişmedi.
- Performans sayfası `?kreatif=`, `?veren=`, `?sponsor=` değerini okuyup süzgeci seçili açar; kayıt yoksa uyarı verir. Kreatifler listesindeki 6 bağlantının hepsi denendi (Chromium 1440, WebKit iPhone 15). Günlük ölçümde karşılığı olmayan kreatif, listedeki toplam sayımıyla gösterilir.

## Madde 95 · Çıplak sekme ve süzgeçler (19.12.2026)
- Sayfa zemininde kartsız duran sekme ve süzgeç kalmadı. Düzelen sayfalar: Reklam Alanları, Konumlar, Sponsorlar, Rezervasyon Takvimi, Genel Bakış; Rozetler ve Kademeler'in dört sayfası Dada Route'taki bölüm geçişini kullanıyor ve başlığın hemen altında duruyor.
- Desen: `section.pnl-card.kb-sekme-kart` (kart başlığı, sekmeler, tek süzgeç satırı ve içerik aynı kartta), yalnız dönem süzgeci olan sayfada `section.pnl-card.kb-suz-kart`. Stil `cekirdek/css/panel-ek.css` sonunda; alan, kayıt ve işlev değişmedi.
- Test: `node docs/v3/test-ciplak-sekme-95.cjs` (bütün denetimler geçti; Chromium 1440 ve 390, WebKit iPhone 15 profili). `TUM=1` ile dört yönetim panelinin bütün sayfaları taranır. Gerçek iPhone'da denenmedi.
