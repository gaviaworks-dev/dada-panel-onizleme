# Durum: gourmet-isletme-v3 (54 sayfa)

Son güncelleme: 17.12.2026. Bütün modüller dönüştürüldü. Commit atılmadı.

Canlı kaynak: `d2-alim-1217` (f85c824e, 17.12.2026; `isletme-panel-duzen` içinde). `resources/views/isletme` altındaki 14 ekran bu dala göre yeniden karşılaştırıldı; tablo "Canlı alan ↔ V3 alanı" başlığında.

| Modül | Sayfa | Durum |
|---|---|---|
| Genel Bakış | 1 | bitti |
| Mekân Sayfası | 12 | bitti (`sube.html` dönüştürüldü ama kapalı; canlıda şube ekleme/silme yok) |
| Menü ve Etkinlikler | 5 | bitti |
| Rezervasyon ve Yorumlar | 4 | bitti |
| İşletme | 9 | bitti |
| Destek | 3 | bitti |
| Hesap | 17 | bitti |
| `cekirdek/yakinda.html` | 1 | ortak "hazırlanıyor" ekranı, değiştirilmedi |

## Denetim (sayfa/adet)
Önce: G31-uzun 21/21 · G31-çok satır 16/16 · G25 13/17 · G57 10/11 · Ortak2 8/8 · G82 7/9 · G32 5/5 · G20 5/10 · G17 4/5 · G9-G72 2/4 · Ortak3 2/4 · G1 2/2 · G31-sayı 1/1 · isteğe bağlı 1/6 · G86 1/1 · G33 1/1.

Sonra kalanlar ve nedenleri:
- G82 (mekan/subeler, menu/index, isletme/belgeler, isletme/index): V2'de ve canlıda bu kayıtların güncelleme tarihi yok; uydurulmadı. Sunucudan "son güncelleme" gelmeli. İstatistikteki tablolar kayıt değil, döküm; orada tarih gerekmez.
- G31-sayı (genel-bakis): alt satır bugünün tarihi; sayı bilgisi değil.
- G31-uzun (talep/yorum): denetçi beş yorumun gizli alt satırlarını birleştirip ölçüyor; ekranda tek satır var.
- G17 ve G82 (isletme/basvurular): sayfada iki liste var; ikincinin ("Onaylanmış İşletmeler", canlıdaki gibi) başlığı ayırt etmek için gerekli, tarihi canlıda yok.
- Ortak2 (mekan/degisiklik-talebi): "Mekân adı" kayıt başlığı değil, değişikliği istenen alan.

## Test
- Her sayfa 1440 ve 390 px: taşma, bağlantı, sekme, arama, süzgeç, çöp + geri al, form, boş yeni kayıt, betik hatası. Tek kalan `puan=1` süzgeci: örnek veride 1 yıldızlı yorum yok, beklenen sonuç.
- Panele özgü 56 davranış × 2 genişlik: 112/112.
- Safari motoru (iPhone 15 profili) + Chrome (Pixel 7) mobil ölçümü: bulgu yok. Uçtan uca testler Safari motoruyla da koşuldu: 56/56; sayfa taraması 1440 ve 390'da 676, Safari motorunda 311 geçti, yalnız `puan=1` (yukarıda).
- Sonuçlar çekirdeğin 17.12.2026 sürümüyledir. Geçici çözümler (örnek dosya boşaltma, `?durum=` sekmesi, "Reddet" yakalaması) kaldırıldı, ortak davranışla geçti. Genel Bakış'taki dört, Çalışma Saatleri'ndeki bir `?durum=` bağlantısı gerçek bir sekmeye denk geliyor. `pencere.cjs`: sorun 0.
- Alan karşılaştırması (V2 ↔ V3): kayıp alan kimliği yok.
- Fit paneliyle karşılaştırırken bulunup düzeltilen: "Reddet" kararı satıra işlenmiyordu (önceki test yalnız pencerenin açıldığına bakıyordu); Genel Bakış bağlantıları listeyi süzmüyordu; yeni belge ve banka hesabı formunda örnek dosya duruyordu; "Diğer Oturumları Kapat" satırları kaldırmıyordu. (Reddet kararı için test eklendi.)
- Test sırasında bulunup düzeltilen: rezervasyonlarda "Bugün" süzgeci boş dönüyordu; Başvurular'da boş arama ekranı yoktu.

## Kararlar
- Ana düğme: kayıtlı sayfada "Güncelle", yeni kayıtta "Kaydet"; gönderme işlerinde işin adı (Onaya Gönder, İncelemeye Gönder, Talebi Gönder, Yanıtı Gönder). Rezervasyondaki "Kararı Kaydet" de "Güncelle" oldu (Fit'le aynı).
- "Taslak Kaydet" canlıda taslağı olan iki yerde: başvuru (iki dalda) ve etkinlik (`isletme-panel-duzen` dalı, `IsletmeEtkinlikIstegi` `taslak`). Banka hesabı, şirket ve şube sayfalarından kalktı; canlı kodda taslakları yok.
- Yorum sahibi: B-IS-10 geçerli. Mekân sayfasında görünen ad liste, ayrıntı, üst bildirim, Bildirimler ve Hesap Hareketleri'nde de yazar; ad yoksa sunucu "Gurme üye" basar (örnek veride adsız yorum yok).
- Çalışma saatleri: ekrandan kaydedilen saat onay beklemeden mekân sayfasına yansır. Değişiklik talebindeki saat alanı kaldırıldı: bu dalda ekranda yok (B-IS-07; talepteki metin hiçbir yere işlenmiyordu, iki çelişen yol açıyordu). Yerinde canlıdaki "talep gerekmez" cümlesi var. Alanı ben eski dala bakarak eklemiştim. İstek sınıfı `calisma_saatleri` değerini hâlâ kabul ediyor, ekran göndermiyor.
- Menü kategorisinin notu ve simgesi: bu dalda da işletme panelinden yazılmıyor; `IsletmeMenuServisi` yalnız kategori adını ve sırasını yazar, `not` ve `ikon` yönetimde. İşletme paneline eklenmedi; `gourmet-admin-v3`'te var.
- Destek talebi: canlıdaki yanıt yazma ve talebi kapatma V3'te eksikti, eklendi. Kapanan talep yeniden açılmaz (canlıdaki gibi). Listeye "Açık" ve "Kapatıldı" sekmeleri eklendi.
- Şifre kuralı canlıyla eşitlendi: en az 8 karakter, büyük ve küçük harf, rakam, simge (12 yazıyordu).
- Rezervasyonlar: 4 bekleyen kart tek listeye alındı ("Bekliyor" sekmesi, canlıdaki gibi); canlıdaki "Gün ve Saat" doluluk görünümü eklendi.
- İstatistik: yalnız canlıda ölçülen sayılar var. Geliş yolu (`mekan_gunluk_kaynaklari`), Ne Yenir favori ve Ne Alınır rotaya ekleme (`katalog_menu_etkilesimleri`) bu dalda ölçülüyor; "Henüz Ölçülmeyenler" kartı kalktı, üçü sayıyla duruyor. Örnek sayılar V2'den: geliş yüzdeleri aynen, adetler 3.412 görüntülenmeye oranla; favori 42/31/18 V2'deki üç imza tabağın sayısı, V3'ün tabaklarına sırayla yazıldı. Seyir V2'deki haftalık veriyle, canlıda günlük. V2'nin "En Çok Bakılan Bölümler" kartı canlıda yok, kaldırıldı.
- Özellikler: otopark, vale, glutensiz, evcil hayvan, çocuk dostu doğrulanmış rozetlerden gelir; listeden seçilmez.
- Listeleme Paketi: "+%46 görüntüleme artışı" sayısı kaldırıldı; canlı kodda karşılığı bulunamadı.
- Faturalar: PDF/XML indirme V2'nin üst metninde yazıyordu, düğmesi yoktu; satır menüsüne eklendi.

## 18.12.2026 · Yayın öncesi akış turu
Akışlar baştan sona elle ve testle yürütüldü (giriş → Genel Bakış; başvuru ve eksik belge; mekân bilgisi, menü, fotoğraf → değişiklik talebi → durumu; rezervasyon onay, ret, iptal; değerlendirme yanıtı; özel gün ve çalışma saati; listeleme paketi → fatura; şirket ve banka hesabı; destek). Bulunup düzeltilenler:
- **Kayıt sayfaları hep aynı örneği açıyordu.** Listeden hangi satıra basılsa düzenleme sayfası ilk kaydın bilgisini gösteriyordu (destek talebi, başvuru, belge, banka hesabı, özel gün, etkinlik, menü kalemi, rezervasyon). Her sayfaya o listenin kayıtları yazıldı (`<script type="application/json" data-dp-kayitlar>`, `dis.js` `?id=` ile doldurur). Çözülmüş destek talebinde yanıt kutusu ve "Talebi Kapat" yok; iptal edilen rezervasyonda karar bölümü yok; reddedilen etkinlikte ret nedeni görünür, "Yayından Kaldır" yok; taslak başvuruda bilgi notu yok.
- **Genel Bakış satırları yanlış yere gidiyordu.** Rezervasyon ve değerlendirme satırları listeye gidiyordu, artık o kaydı açıyor; "Özel gün ekle" ve "Bilgi düzeltme talebi" boş form açıyor (`?yeni=1`). Onaylanan başvuru #1042 artık Başvuru Durumu ekranına gidiyor.
- **Tutmayan durum adı:** rezervasyonda "Bekliyor" / "Beklemede" karışıktı; canlıdaki gibi her yerde "Beklemede".
- **Tutmayan örnek veri:** Hesap Hareketleri'ndeki tarih, saat, fiyat ve kişi adları ilgili sayfalarla eşitlendi, satırlar tarihe göre sıralandı; bildirimdeki "Telefon numarası güncellendi" değişiklik talebiyle çelişiyordu, "Evcil hayvan rozeti güncellendi" oldu; zil menüsündeki saatler Bildirimler'le eşitlendi; destek konusu "Ad değişikliğim…" → "Telefon değişikliğim…" (açık talep telefon için); başvuru türü "Balık / Deniz Ürünleri" → "Restoran" (seçenekte yok); Yayın Durumu'ndaki belge ve talep bağlantıları ilgili kaydı açıyor.
- **Silme metinleri:** destek, belge ve banka hesabında "yayından kaldırılır" yerine "listeden kalkar ve Çöp sekmesine taşınır" (`data-liste-cop-not`). Fotoğrafta "yayına geçer" yerine "sayfayı kaydedince onaya gider" (`data-kayit-notu`).
- **Çöp sekmesi olmayan listelerde silme sessizdi:** fotoğraf, özel gün, etkinlik ve menü kalemi canlıda kalıcı silinir; satır artık onay sorup siliniyor, bildirimde "Geri al" var (`data-dp-kalici-sil`).
- Rezervasyon satırında Onayla/Reddet yalnız beklemede kayıtta (çekirdeğin `data-durum-icin`'i; panel betiği kaldırıldı).

Test (çekirdeğin 18.12.2026 sürümü): panele özgü davranış 56 → 80 (yeni: her kayıt sayfası `?id=` ile kendi bilgisini açar ve kirli sayılmaz, giriş ve doğrulama biçim denetimi, kalıcı sil + geri al, silme metinleri, Genel Bakış bağlantıları, rezervasyon iptal ve onay); 1440 ve 390: 160/160, Safari motoru 80/80. Sayfa taraması 676 geçti, Safari motoru 311; kalan yalnız `puan=1` süzgeci. Mobil ölçüm (Safari ve Chrome, 54 sayfa): bulgu yok. `pencere.cjs`: sorun 0.

Ortak çekirdeğin 18.12.2026 sürümüyle kaldırılan geçici çözümler: `data-kpi-sekme` (kartlar `data-kpi-suz="#liste|durum|sekme"`), `data-suz-coklu`, `kb-degerler` zemin kuralları, Onayla/Reddet gizleme betiği. Çift bildirim ve yanlış engelleme bulunmadı: her görünür düğmeye tek tek basıldı (sessiz kalan yalnız zaten seçili sekme ve sürükleme tutamağı); giriş, doğrulama ve şifre ekranlarında örnek değerler geçiyor, hatalı e-posta ve eksik kod durduruluyor.

## Örnek veride düzeltilen tutarsızlıklar
- Sayaçlar listelerle eşitlendi: Tam Menü 38 → 3, yaklaşan özel gün 2 → 4, etkinliğe kalan 4 → 7 gün, çözülen destek 5 → 4.
- Başvuru #1042 unvanı "Kıyı Gıda ve Turizm A.Ş." oldu (iki farklı unvan vardı).
- Banka hesaplarında şube adları (Kadıköy, Ataşehir, Maltepe, Bahçelievler, Bakırköy) panelin şubeleriyle (Moda, Arnavutköy, Cunda) değiştirildi. Hangi hesabın hangi şubeye ait olduğu V2'de bu şubeler için yoktu; eşleşme örnektir.

## G80: sitedeki mekân sayfasında olup işletme panelinde girişi olmayanlar
- Yönetim panelinde girişi var: editör notu; "Mekân Deneyimi" 10 satırı; menü kalemi rozetleri (İmza Lezzet, En Çok Tercih Edilen, Mevsimsel, Yeni, Vejetaryen, Vegan, Acı, İlk Kez Gidenlere Öneri).
- Menü kategorisinin notu ve simgesi: canlı yönetimde girişi var, orada kalıyor (Kararlar).

## Canlı alan ↔ V3 alanı (d2-alim-1217)
"Vardı": önceki turlarda da vardı. "Eklendi" ve "düzeltildi": bu turda.

| Canlı ekran | Canlı alan / işlev | V3 | Sonuç |
|---|---|---|---|
| profil · Genel | ad, ana tür, fiyat, kısa tanıtım, hakkında, rezervasyon notu, mutfak, konsept, öğün, vesile, ek tür | mekan/index | vardı; ad sınırı 160 → 120, tür listesi katalogdaki 22 tür oldu (düzeltildi) |
| profil · Genel | operasyon durumu | mekan/yayin | vardı |
| profil · Nitelikler | dört doğrulanmış rozet ve durumu, hizmet, beslenme, ulaşım | mekan/ozellikler | vardı |
| profil · İletişim | il, ilçe, mahalle, açık adres, posta kodu, enlem, boylam, telefon, dış rezervasyon bağlantısı | mekan/konum | vardı; karakter sınırları eklendi |
| profil | "Onay bekliyor · Yayındaki: …" notu | mekan/konum (telefon, Talep #318) | eklendi |
| profil | Kartta Görünüm | mekan/index · Önizleme | eklendi (formdaki değerlerle dolar) |
| profil | Durum kartı (yayın, doğrulama, bekleyen) | mekan/yayin | vardı |
| menu | Ne Yenir, Ne Alınır, Tam Menü alanları; 14 alerjen; alerjen bilgisini göster | menu/kalem, menu/index | vardı; "Başlangıçlar" ve "İçecekler" kategorileri, karakter sınırları eklendi |
| menu | Favori, Rotaya ekleme (son 30 gün), "İşletme beyanı" | menu/index | eklendi |
| fotograflar | çoklu yükleme, kırpma, kapak, sıra, açıklama, silme, önizleme, ret nedeni | mekan/fotograflar | vardı; 20 fotoğraf sınırı ve reddedilene açıklama eklendi |
| etkinlikler | bütün alanlar, durumlar, taslak, yayından kaldır, sil, ret nedeni | menu/etkinlik, menu/etkinlikler | vardı |
| etkinlikler | yayındakinin değişikliği onayda | menu/etkinlikler, menu/etkinlik | eklendi |
| bildirimler | etiket (Rezervasyon, Değerlendirme, Onay…) | hesap/bildirimler · Tür | düzeltildi (V2'nin Bilgi/Tamamlandı/Önemli türleri canlıda yok). "Ödeme" yalnız V2'nin fatura satırı için |
| bildirimler | okundu, tümünü okundu | hesap/bildirimler | vardı |
| degerlendirmeler | puan, ad, tarih, metin, fotoğraflı, tek yanıt, incelemede yanıtsız | talep/yorumlar, talep/yorum | ad geri geldi |
| rezervasyonlar | liste, gün ve saat, karar, ret nedeni ve not, gerçekleşti/gelinmedi | talep/index, talep/rezervasyon | vardı |
| ayarlar | kurallar, pencereler, işletme hesabı, yetkililer | menu/rezervasyon-ayarlari | vardı |
| calisma-saatleri | haftalık, uygula, özel günler | mekan/saatler, mekan/ozel-gun | vardı |
| calisma-saatleri | Mekân Sayfasında tablosu | mekan/saatler · Önizleme | eklendi |
| degisiklik-talepleri | ad, adres, telefon, not, geri çek, karar notu | mekan/degisiklik-talebi | vardı; saat alanı çıktı (Kararlar) |
| degisiklik-talepleri | Nasıl çalışır?, Nasıl işler? | mekan/degisiklik-talepleri · Nasıl Çalışır? | eklendi |
| basvurular | bütün alanlar, belge, onaylar, karar notu, sahiplenme satırı, onaylanmış işletmeler | isletme/basvuru, isletme/basvurular | vardı; "en çok 5 hizmet" sınırı canlıda kalktı (B-972), tür ve hizmet listeleri katalogla eşitlendi (düzeltildi) |
| istatistikler | geliş yolu, Ne Yenir favori, Ne Alınır rotaya ekleme, "Önerilmiyor" | isletme/index | eklendi |
| index | sayılar, bekleyen işler, hızlı işlemler, doluluk, işletme durumu | genel-bakis/index | vardı |

Koşullu uyarılar eklendi; örnek mekânda koşul oluşmadığı için gizli gelir, `?kosul=<ad>` ile görülür (`data-dp-kosul`):
- `yayinda-degil`: genel-bakis/index, menu/etkinlikler
- `saat-yok`: genel-bakis/index, menu/rezervasyon-ayarlari
- `bekleyen-talep`: mekan/degisiklik-talebi?yeni=1 (Talebi Gönder kapanır)
- `panel-kilitli`: isletme/basvurular

Yazılıma not, taslakta çizilmeyenler:
- İstatistikteki üç yeni kartın boş hâli ("Henüz kimse eklemedi", "Veri yok"); metinler canlı blade'de.
- Geliş yolu kartı 7 gün seçilince de 30 günü gösterir (kartta "Son 30 gün" yazar); canlıda döneme göre değişir.
- Fotoğrafta "Onay bekliyor · kapak" durumu ve editörün ret notu: örnek kayıt yok.
- Bekleyen telefon değişikliği varken yeni talepte telefon yazılırsa uyarı görünür ama taslak göndermeyi durdurmaz; canlıda sunucu reddeder.
- Ayarlar'daki "Çalışan daveti bu sürümde yok" cümlesi yazılmadı.
- Başvuru türünde Meyhane, Balık / Deniz Ürünleri, Ocakbaşı / Kebapçı; hizmetlerde Masada Servis, Kahvaltı Servisi, Aile Dostu katalog dosyasında görünmedi, emin olunmadığı için duruyor.

## Sunucu işi
- Belge, menü kalemi ve şube için son güncelleme tarihi.
- Fatura PDF/XML dosyaları.

## Aynı tür sayfalar
Örnek alınan taraf Gourmet; Fit işletme paneli aynı düzenle kuruldu. Tablo: `durum-fit-isletme-v3.md`.

## Kaldırma adayları (karar kullanıcının)
- hesap/bildirim-tercihleri · "Yeni yorum": bu dalda da işletmeye giden tek yorum olayı var (`isletme-yeni-degerlendirme`, `BildirimKatalogu.php:67`); "Yeni değerlendirme" ile aynı iş. İkisi de duruyor.

Canlı dalda olup V3'te bulunmayan alan yok (çizilmeyen durumlar yukarıda). Şunlar V2'de vardı, canlıda yok ve sadeleştirildi; istenirse geri gelir:
| Ekran | Ne | Neden |
|---|---|---|
| isletme/banka-hesabi, isletme/sirket, mekan/sube | "Taslak Kaydet" | canlıda taslak yok |
| isletme/faturalar | "Ödendi" sekmesi, dönem süzgeci, toplu seçim | bütün faturalar ödendi; dönem zaten satırda ve aramada; toplu seçimin işi yoktu |
| hesap/hareketler | "Durum" sütunu ve sekmesi | her satırda "Tamamlandı" yazıyordu |
| hesap/bildirimler, oturumlar, hareketler | satır menüsündeki "Bağlantıyı kopyala", "Hesap hareketlerinde gör" | bu kayıtların kendi sayfası yok |

## Akış notları
- Başvuru onaylanınca işletme sahibini mekân sayfasını tamamlamaya götüren bir adım yok; Genel Bakış'taki "Profil Doluluğu" bunu kısmen yapıyor.
- "Bilgi istendi" durumundaki başvuru yalnız Başvurular listesinde görünüyor; Genel Bakış'ta ya da bildirimlerde uyarısı yok.
- Süresi dolan belge, belge listesinde görünüyor; "yenisini yükle" eylemi yok, kullanıcı düzenlemeye girip dosyayı değiştiriyor.
- Şubeye göre değişen ekranlarda (adres, saat, özel gün, rezervasyon ayarı) şube sağ üstten seçiliyor; Mekân Bilgileri ve Fotoğraflar şubeden bağımsız. Ayrım kullanıcıya söylenmiyor.

## Revizyon 36 (18.12.2026)
- 15: düzenleme formlarında aşağıda kalan görsel alanı yok; belge yüklemeleri yerinde.
- 33: geliştirici notu görünümlü bölüm yok.
- 36: Şirket ve Fatura Bilgileri'nde "Banka Hesabı Ekle" yalnız Banka Hesapları sekmesinde görünür.
- Test: `docs/v3/test-revizyon36-diet.cjs`, üç ortamda geçti.

## Madde 96 ve 101 · Çalışma saatleri (19.12.2026)

- 96: "Saatleri diğer günlere uygula" penceresi kalktı. Her gün satırının sonunda Kopyala simgesi var; küçük menüde Hafta içine, Hafta sonuna, Tüm günlere ve tek tek günler. Basınca hemen uygulanır, Geri al var. `mekan/gun-kopya.js`.
- 101: satır genişliğe yayılır; iki aralık geniş ekranda yan yana, telefonda alt alta (`mekan/saat-satir.js`). İki dosya da fit-isletme-v3/salon ile birebir aynıdır.
- Test: `docs/v3/test-saatler-dersler-96-103.cjs` 248/248 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 100 · Konum ve iletişim

- `mekan/konum.html` ve `mekan/sube.html`: enlem/boylam elle yazılmaz; "Haritada Seç" ya da "Konum linki yapıştır". Telefonda "Bu numara WhatsApp", altında "İletişim bilgisi ekle" satırları.
- Bileşen `mekan/konum-iletisim.js` ve `.css`, `fit-isletme-v3/salon/` ile birebir aynı dosya. Veri biçimi `durum-fit-isletme-v3.md` madde 100'de.
- `mekan/isletme-gorsel.js` fit ile aynı tutuldu (madde 98); gourmet davranışı değişmedi.
- Test: `test-konum-iletisim-100.cjs`.
