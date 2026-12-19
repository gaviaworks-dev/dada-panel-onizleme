# Durum: fit-isletme-v3 (62 sayfa)

Son güncelleme: 17.12.2026. Commit atılmadı. Düzen: biten gourmet-isletme-v3 ile aynı.

| Modül | Sayfa | Durum | Sınama (1440 + 390) |
|---|---|---|---|
| Genel Bakış | 1 | bitti | son tam testte geçti; mobil denetim temiz |
| Salon Sayfası | 10 | bitti | 166 geçti, 0 kaldı; mobil denetim temiz |
| Üyelik ve Dersler | 9 | bitti | 207 geçti, 0 kaldı; mobil denetim temiz |
| Talepler ve Yorumlar | 6 | bitti | 130 geçti, 2 kaldı (örnekte 2 yıldızlı yorum yok); mobil denetim temiz |
| Ekip ve Şubeler | 6 | bitti | 142 geçti, 2 kaldı (örnekte "Yönetici" rolünde kullanıcı yok); mobil denetim temiz |
| İşletme | 7 | bitti | 113 geçti, 0 kaldı; mobil denetim temiz |
| Destek | 3 | bitti | 51 geçti, 0 kaldı; mobil denetim temiz |
| Hesap (hata ve giriş sayfaları dahil) | 18 | bitti | 132 geçti, 0 kaldı; mobil denetim temiz |
| Giriş yönlendirmesi (`index.html`) ve `cekirdek/yakinda.html` | 2 | içerik yok | |

## Denetim (sayfa/adet)
Önce: G31-uzun 25/25 · G25 20/24 · G31-çok satır 15/15 · G82 12/14 · Ortak2 10/10 · G20 9/18 · G32 7/7 · G63 7/55 · G17 6/7 · G57 4/5 · G9-G72 2/2 · G31-sayı 1/1 · yuvarlak düğme 1/9 · G33 1/1.

Kalanlar ve nedeni:
- G31-sayı (Genel Bakış): alt satırdaki sayı bugünün tarihi.
- G82 (salon/alanlar, uyelik/index, uyelik/dersler, ekip/index, ekip/subeler, isletme/belgeler): V2'de bu kayıtların güncelleme tarihi yok; uydurulmadı. isletme/index'teki üç tablo kayıt değil, döküm.
- G17 (uyelik/etkinlik): sayfadaki ikinci liste "Kayıtlar"; başlıksız ayırt edilmez.
- G31-uzun (talep/talep, talep/yorum): denetçi gizli kayıtların alt satırlarını da sayıyor; ekranda tek kısa satır var.

## Son test (bütün panel)
- Sayfa taraması (taşma, bağlantı, sekme, arama, süzgeç, çöp ve geri al, form, boş yeni kayıt, betik hatası), 1440 ve 390: 962 geçti, 4 kaldı. Dördü de örnek veride karşılığı olmayan süzgeç (Yönetici rolü, 2 yıldız).
- Safari motoru (iPhone 15 profili): 450 geçti, 2 kaldı (aynı iki süzgeç).
- Panele özgü 50 davranış: 1440 ve 390'da 100/100, Safari motorunda 50/50.
- Sonuçlar çekirdeğin 17.12.2026 sürümüyledir. Paneldeki geçici çözümler (örnek dosya boşaltma, `?durum=` sekmesi, "Reddet" yakalaması, Merkezi Devret) kaldırıldı, hepsi ortak davranışla geçti. Genel Bakış'taki üç, Çalışma Saatleri'ndeki bir `?durum=` bağlantısı listede gerçek bir sekmeye denk geliyor. `pencere.cjs`: sorun 0.
- Mobil ölçüm (Safari motoru ve Chrome): 62 sayfada bulgu yok.
- Alan karşılaştırması (V2 ↔ V3): kayıp alan yok; "harita konumu" enlem ve boylama ayrıldı, tanıtım videosunun iki alanı tek video alanında birleşti.
- Gerçek telefon ya da iOS Simulator'da denenmedi.

## Kararlar
- Ana düğme: kayıtlı sayfada "Güncelle", yeni kayıtta "Kaydet"; gönderme işlerinde işin adı (Onaya Gönder, Davet Gönder, Yanıtı Gönder, Talebi Gönder). "Taslak Kaydet" yalnız Etkinlik'te, ana düğmenin solunda; öbür 19 sayfadan kalktı (Gourmet'te karşılık gelen sayfada yok, Fit'in hiçbir listesinde "Taslak" sekmesi yoktu). Etkinlikler listesine "Taslak" sekmesi eklendi. Yeni kayıtta sağ kart "Taslak" yerine "Kaydedilmedi" yazıyor.
- Genel Bakış: dört iş kartı (bekleyen talepler, bugünün programı, son yorumlar, salon sayfası durumu) ve dört sayı (4 bekleyen talep, 1 ders, 2 yanıt bekleyen yorum, 4,6 puan).
- Salon: il ve ilçe havuzdan; başka ülkede şehir ve bölge serbest yazılır. Harita konumu enlem ve boylam olarak iki alan. "Bütün Şubelerin Adresleri" listesi Adres ekranından kalktı, aynı liste Şubeler'de. Yerleşik saat alanlarının tamamı ortak saat seçiciyle çalışıyor.
- Üyelik: ders ızgarasında dolu hücre derse gider, boş hücre sessiz. Gün, eğitmen, yer süzgeçleri eklendi.
- Talepler: bekleyen kartlar ile "Geçmiş Talepler" tek listede; Bekliyor, Onaylandı, Takipte, Üye oldu, Kapandı sekmeleri. Onayla ve Reddet satırda; Katıldı ve Gelmedi onaylanan talebin ⋯ menüsünde.
- Ekip: antrenörün DadaFit e-postası yalnız "DadaFit onaylı antrenör" türünde sorulur. Şube: il ve ilçe havuzdan, konum iki alan. "Başlangıç İçeriği" yalnız yeni şubede, "Bu Şubenin İçerikleri" yalnız kayıtlı şubede görünür; bağlantılar o şubeyi seçili açar. "Merkezi Devret" yeni merkezi sorar.
- İstatistik: yalnız panel kaydından sayılabilenler (deneme dersi talebi: hafta, eğitmen, ders; puan; yanıt oranı; haftalık ders). Ölçülmeyen beş başlık sayısız, tek kartta duruyor.
- Oturumlar: satırdaki çöp düğmesi "Oturumu kapat" oldu, bu cihazda yok. Hesap Hareketleri'nden silme kalktı: V2'nin kendi metni "Kayıtlar silinemez" diyordu.
- Yorum: inceleme isteme ayrı pencere değil, formun bölümü; incelemedeki yoruma yanıt yazılmaz.

## 18.12.2026 · Yayın öncesi akış turu
Akışlar baştan sona yürütüldü (deneme dersi talebi ve üyelik başvurusu yanıtı; ders programı, üyelik ve fiyat; antrenör ve şube; kampanya ve etkinlik; yorum ve mesaj; belge, paket, fatura; destek). Bulunup düzeltilenler:
- **Kayıt sayfaları hep aynı örneği açıyordu** (destek talebi, antrenör, panel kullanıcısı, şube, belge, banka hesabı, alan, özel gün, ders, etkinlik, paket, kampanya). Gourmet'teki düzenle her sayfaya listenin kayıtları yazıldı (`data-dp-kayitlar`). Örnek: Zumba Cuma ve Melis Ar ile açılıyor; onay bekleyen Bakırköy şubesinde "Sitede Görüntüle" yok; davetli Okan Er "Davet gönderildi · Henüz girmedi"; onay bekleyen etkinlikte kayıt listesi yok; Havuz'da ayrı saat bloğu kapalı.
- **Üyelik başvurusu yanıtlanamıyordu.** Başvuru satırında durumu değiştiren bir yol yoktu (yalnız Görüntüle ve Çöp); sayaç kartları "Arandı" ve "Üye oldu"yu sayarken kullanıcı oraya geçiremiyordu. Satırın ⋯ menüsüne "Arandı", "Üye oldu", "İlgilenmiyor olarak işaretle" eklendi; sayaçlar yenileniyor, bildirimde "Geri al" var. (Canlı Fit kodunda işletme paneli yok; bu durumlar V2'nin kendi sekmeleri.)
- **Tutmayan sayılar:** İstatistik'teki "Derslere göre" döküm ders adı ve gün bakımından ders programıyla tutmuyordu (Sabah Yoga Pazartesi, Spinning Perşembe); bağlantılar düzeltildi, eksik üç ders eklendi, toplam 27 = haftalara göre toplam = antrenörlere göre toplam. Ders sayfasındaki "5 · son 30 gün" → "4 · son 4 hafta". Elif Şahin'in deneme dersi Reformer Pilates'in günü olan Perşembe'ye alındı. Havuz Pazar kapalı görünüyordu, oysa Aile Yüzme Saati Pazar 11.00; Havuz Pazar 10.00–19.00 açıldı. Pilates Stüdyo Paketi'nin süresi "6 hafta" seçeneklerde yoktu, eklendi. Bahçelievler şubesinin yetkilisi şubeler listesinde Melis Ar, şube sayfasında Kerem Aydın'dı; Kerem Aydın oldu.
- **Tutmayan örnek veri:** Hesap Hareketleri'ndeki tarih, kişi ve belge adları ilgili sayfalarla eşitlendi; zil menüsündeki fatura saati Bildirimler'le eşitlendi; destek konusu "Fiyat değişikliğim…" → "Üyelik paketim…"; Genel Bakış ve Yayın Durumu'ndaki belge bağlantıları ilgili belgeyi açıyor.
- **Silme metinleri:** destek, belge, şirket, kullanıcı, bildirim, talep, başvuru, yorum ve etkinlik listelerinde "yayından kaldırılır" yerine "listeden kalkar ve Çöp sekmesine taşınır". Görseller'de "yayına geçer" yerine "sayfayı kaydedince onaya gider"; görsel silme onay sorup kalıcı siliyor, "Geri al" var.
- **Faturalarda "Çöpe taşı" vardı:** fatura silinmez, Gourmet'te de yok; beş satırdaki düğme kaldırıldı (Kaldırma adayları tablosunda).
- "Prototip ekranları" → "Önizleme ekranları"; css, json ve py notlarındaki kişi adları "ekip" oldu.

Test (çekirdeğin 18.12.2026 sürümü): panele özgü davranış 50 → 80 (yeni: kayıt sayfaları, giriş biçimi, kalıcı sil + geri al, silme metinleri, başvuru durumu değiştirme, istatistik toplamları, Havuz Pazar, faturada çöp yok); 1440 ve 390: 160/160, Safari motoru 80/80. Sayfa taraması 964 geçti, Safari motoru 451; kalan dört (Safari motorunda iki) örnek veride karşılığı olmayan süzgeç: Yönetici rolü, 2 yıldız. Mobil ölçüm (Safari ve Chrome, 62 sayfa): bulgu yok. `pencere.cjs`: sorun 0. Gerçek telefonda denenmedi.

Ortak çekirdeğin 18.12.2026 sürümüyle kaldırılan geçici çözümler: `data-kpi-sekme`, `data-suz-coklu`, `kb-degerler` zemin kuralları, Onayla/Reddet gizleme betiği. Çift bildirim ya da yanlış engelleme bulunmadı (her görünür düğmeye basıldı; giriş, doğrulama ve şifre ekranlarında örnek değerler geçiyor, hatalı biçim durduruluyor).

## Örnek veride düzeltilen tutarsızlıklar
Haftalık açık süre 106 → 102 saat · yaklaşan özel gün 2 → 4 · olanak 24 → 23 · etkilenen ders Zumba → Spinning 19.00 · Havuz "Bakımda" → "Yayında" (bakım Ocak'ta) · sayfa doluluğu %94 → 9/10 bölüm · ders süresi 50 → 60 dk · kampanya başlangıcı 15.12 → 10.12.2026 · etkinlik kategorisi "Grup Antrenmanları" → "Açık gün" · mesaj eki "kan-tahlili-kasim.pdf" → "ogrenci-belgesi.pdf" · panel kullanıcısı 9 → 5 · çözülen destek 5 → 4.

## Canlı ↔ V3 karşılaştırması (güncel kod)
Kaynak: `DadaFit-gorsel-canli`, `cfe2bba0`, 17.12.2026; yalnız okundu. Kodda işletme paneli yok: salon için tablo, model, rota ve rol bulunamadı. Bu yüzden alan alan karşılaştırma yalnız üyeyle ortak ekranlarda yapılabildi.

| Ekran | Kodda olan | V3'te |
|---|---|---|
| Destek talebi | yanıt yazma (en çok 2000 karakter), talebi kapatma, yeniden açma | **eksikti, eklendi** |
| Destek listesi | açık, yanıt bekleyen, çözülen, kapatılan, yeniden açılan | **"Açık" ve "Kapatıldı" sekmeleri eklendi**; yeniden açılan talep için ayrı sekme yok |
| Şifre | en az 8 karakter, büyük ve küçük harf, rakam, simge | **"en az 12 karakter" yazıyordu, düzeltildi** |
| Giriş, şifre sıfırlama | e-posta, şifre, beni hatırla; e-postayla gelen bağlantıdan sıfırlama, öbür oturumların kapanması | var |
| Profil | ad, soyad, e-posta, telefon | var (ad ve soyad tek alan) |
| Profil (üyenin herkese açık sayfası) | kullanıcı adı, doğum tarihi, cinsiyet, hakkımda, görünürlük | panele eklenmedi; kişinin üye hesabında duruyor |
| Bildirimler | liste, okundu işareti; tercihler tek kayıtta | var; olay adları salona göre |
| Faturalar | fatura ve kalemleri (üye ödemesi için) | var |
| Yorumlar | puan, metin, yanıt, bildirme | var; kodda yalnız egzersiz, program ve antrenöre yazılıyor |

## Sunucu işi gerektirenler
Aşağıdakilerin güncel kodda karşılığı yok. Hepsi panelde duruyor.

| Modül | Karşılığı olmayan |
|---|---|
| Genel Bakış | bekleyen talep, günün dersleri, salon yorumu ve puanı, sayfa doluluğu |
| Salon Sayfası | bütün ekranlar: salon bilgileri, adres ve iletişim, görseller, saatler, özel günler, olanaklar, alanlar, yayın durumu |
| Üyelik ve Dersler | bütün ekranlar: üyelik paketi, ders programı, deneme dersi ayarları, kampanya, etkinlik (koddaki paketler DadaFit Pro üyeliğidir) |
| Talepler ve Yorumlar | deneme dersi talebi, üyelik başvurusu, salona gelen mesaj, salona yazılan yorum ile yanıtı ve inceleme isteği |
| Ekip ve Şubeler | salon antrenörü, panel kullanıcısı ile rol ve yetkileri, şube, merkez devri |
| İşletme | şirket bilgileri, banka hesabı, belgeler, listeleme paketi, istatistikler, faturanın PDF ve XML dosyası |
| Destek | salona özgü kategoriler, talebi açtıktan sonra düzenleme, çöp, "Yanıtı e-postayla da gönder" |
| Hesap | işletme girişi ve başvuru durumu, dil, iki adımlı doğrulama, "Yeni girişte haber ver", oturum listesi ve uzaktan kapatma, ek e-posta alıcısı, hesap hareketleri ekranı, bildirim silme |

Şifre sıfırlanınca öbür oturumlar kodda da kapanıyor (oturumlar veritabanında tutuluyorsa). Hesap ayarlarından şifre değiştirilince açık kalıyor; V3 o ekranda kapanacağını söylemiyor.

Kaynağı olmadığı için sayfalardan kaldırılan sayılar:
- Sayfa görüntüleme, yol tarifi, arama, "Bilgi Al" tıklaması, kampanya ve etkinlik görüntülenmesi, dönüşüm. Kodda `rapor_olcumleri` tablosu var ama uygulama kodunda ona yazan ya da ondan okuyan yer bulunamadı.
- Ziyaretçi nereden geldi, en çok bakılan bölümler.
- Ders doluluğu ve bekleme listesi (derse katılım kaydı yok), eğitmen puanı (yorumlar salona yazılıyor).
- Görüntüleme artışı ("Öne Çıkan" paketin etkisi).

Ayrıca gerekenler: antrenör, şube, ders, paket, alan ve belge için son güncelleme tarihi; aylık istatistik raporu dosyası.

## G80: sitedeki salon sayfasında olup panelde girişi olmayanlar
Kaynak: `fit-site/salon-detay-v1.html`.
- Şube kartındaki "Yakında Açılıyor" hali: panelde yalnız "Sitede yayında" var, açılış hazırlığı diye bir durum yok.
- "Partner salon" etiketi ve "Bilgiler yakın zamanda doğrulandı": panelde görünmüyor; DadaFit ekibinin kararı olabilir.
- Deneme dersinde üyenin seçtiği saatler (09.00, 12.30 …) ve girişte okutulan kod: panelde saat listesi ve kod okutma yok.

## Aynı tür sayfalar (Gourmet ↔ Fit)
| Tür | Gourmet | Fit | Örnek alınan | Ortak | Farklı kalan ve nedeni |
|---|---|---|---|---|---|
| Genel Bakış | genel-bakis | genel-bakis | Gourmet | dört sayaç, dört iş kartı | Fit'te rezervasyon yerine deneme dersi ve günün dersleri |
| Adres ve iletişim | mekan/konum | salon/konum | Gourmet | şube seçici, il ve ilçe havuzu, enlem ve boylam | Fit'te ülke ve ulaşım notu (V2'de var) |
| Çalışma saatleri | mekan/saatler | salon/saatler | Gourmet | hafta tablosu, saat seçici, "diğer günlere uygula" | Fit'te havuz ve ayrı saatli alan |
| Özel günler | mekan/ozel-gunler, ozel-gun | salon/ozel-gunler, ozel-gun | Gourmet | liste ve form | Fit'te tarih aralığı, kapsam ve üyelere duyuru |
| Görseller | mekan/fotograflar | salon/gorseller | Gourmet | liste, çoklu yükleme | Fit'te alan süzgeci, sanal tur, logo |
| Yayın durumu | mekan/yayin | salon/yayin | Gourmet | kartlar ve yan kart | bölüm adları |
| Şubeler | mekan/subeler, sube | ekip/subeler, sube | Fit (Gourmet'te şube ekleme ekibin işi) | liste, satır menüsünden o şubenin ekranı | Fit'te merkez devri, franchise, başlangıç içeriği |
| Talep listesi | talep/index, rezervasyon | talep/index, talep | Gourmet | tek liste, satırda Onayla ve Reddet, geri al | Fit'te takip ve üyelik sonucu; Gourmet'te saat doluluğu |
| Yorumlar | talep/yorumlar, yorum | talep/yorumlar, yorum | Gourmet | dört sayaç, puan süzgeci, yanıt formu | Fit'te inceleme isteme (V2'de var) |
| Etkinlikler | menu/etkinlikler, etkinlik | uyelik/etkinlikler, etkinlik | Gourmet | liste ve form | Fit'te kayıtlı kişiler |
| Belge, şirket, banka, paket, fatura | isletme | isletme | Gourmet | aynı düzen ve alan sırası | şirket türünde dernek ve vakıf, belge türleri |
| İstatistik | isletme/index | isletme/index | Gourmet | sayaçlar, sekmeli döküm, "Henüz Ölçülmeyenler" | Gourmet'te canlıda ölçülen görüntülenme ve seyir grafiği var |
| Destek ve hesap | destek, hesap | destek, hesap | Gourmet | 21 sayfa aynı | Fit'te bildirim silme (V2'de var) |

## Kaldırma adayları (karar kullanıcının)
Güncel Fit kodunda işletme paneli yok; panelin alanları V2 ile, ortak ekranlar güncel kodla karşılaştırıldı. Sadeleştirilenler, istenirse geri gelir:
| Ekran | Ne | Neden |
|---|---|---|
| salon/konum | "Bütün Şubelerin Adresleri" listesi | aynı liste Şubeler'de |
| isletme/index | ölçülmeyen sayıların tabloları ve çubukları | kaynağı yok (Sunucu işi gerektirenler) |
| isletme/faturalar | "Ödendi" sekmesi, dönem süzgeci, toplu seçim | bütün faturalar ödendi; dönem aramada |
| hesap/hareketler | silme, seçim, "Durum" sütunu | kayıtlar silinemez; her satır "Tamamlandı" |
| hesap/oturumlar | çöp sekmesi, toplu seçim | oturum çöpe atılmaz, kapatılır |
| 19 düzenleme sayfası | "Taslak Kaydet" | Gourmet'te karşılığı yok; taslağın göründüğü liste yoktu |
| isletme/faturalar | satırdaki "Çöpe taşı" | fatura silinmez; Gourmet'te yok |

Duran ama gereksiz görünen: ekip/sube "Bağlı olduğu merkez" (tek seçenek var).

## Akış notları
- Deneme dersine katılan kişi "Üye oldu" işaretlenince üyelik kaydı açılmıyor; üye listesi ekranı da yok.
- Sıkça Sorulan Sorular "24 saat içinde yanıtlanmayan talep kapanır" diyor; listede kalan süre görünmüyor.
- "Süresi doluyor" belgesinde yenisini yükleme eylemi yok; kullanıcı düzenlemeye girip dosyayı değiştiriyor.
- Antrenör daveti yanıtsız kalırsa yeniden gönderme yok.

## Sorular
Üçü de kullanıcıya iletildi. Yanıt gelene kadar bir şey eklenmedi; deneme dersi V2'deki gibi.
1. Salon sayfasında yazan "Partner salon" ve "Bilgiler doğrulandı" bilgisi salon sahibine panelde gösterilsin mi?
2. Deneme dersi saatlerini salon mu belirleyecek, yoksa ders programından mı gelecek? Giriş kodunu resepsiyon panelden mi okutacak?
3. Açılışa hazırlanan şube için "Yakında" durumu eklensin mi?

## 17.12.2026 · Gourmet d2 karşılaştırmasının etkisi
Fit'te sayfa değişmedi. İstatistikteki "Henüz Ölçülmeyenler" kartı Fit'te kalıyor: bu sayıların Fit sunucusunda karşılığı yok. Ortak çekirdeğin yeni sürümüyle yeniden sınandı: 100/100, Safari motoru 50/50, sayfa taraması 962 geçti, 4 beklenen boş süzgeç.

## Revizyon 36 (18.12.2026)
- 15: Salon Antrenörü'nde fotoğraf en üstte; Görseller'de logo videodan önce. Ruhsat ve belge yüklemeleri görsel değil, yerinde.
- 33: Sayfa İstatistikleri'ndeki "Henüz Ölçülmeyenler" kartı gizlendi (işaretleme duruyor).
- 36: Şirket ve Fatura Bilgileri'nde "Banka Hesabı Ekle" yalnız Banka Hesapları sekmesinde görünür.
- Test: `docs/v3/test-revizyon36-diet.cjs`, üç ortamda geçti.

## Revizyon 36 · madde 75 ve 77 (18.12.2026)
- Mesajlar aynı ortak bileşene geçti; kendi kutusu (`dadaMesaj:fit-isletme`), video incelemesi yok.
- Sohbet ekranı ortak bileşen: `ortak-v3/js/mesaj.js`, `ortak-v3/css/mesaj.css`; panelde `cekirdek/` altında birebir kopya. Kaynak değişince panel ve site kopyaları da yenilenir.
- Test: `docs/v3/test-mesaj-75-77.cjs [1440|390|iphone]`.
- Menüdeki Mesajlar rozeti sohbetteki Okunmamış sayısıyla aynı kaynaktan gelir (`cekirdek/js/dis.js`, sondaki blok). Örnek yazışma değişirse bloktaki `AYAR.ilk` de değişir. Test: `docs/v3/test-mesaj-rozet.cjs`.

## Madde 104 · Sayfa İstatistikleri (19.12.2026)
- `isletme/index.html` Gourmet'teki düzene geçti: görüntülenme, ziyaretçi, düğme tıklaması, deneme ve üyelik talebi, haftalık seyir grafiği, kaynak, bölümler, günler, dersler, üyelik paketleri.
- Dönem (7 / 30 gün) ve şube (Tüm şubeler dahil) seçimi bütün kartları birlikte değiştirir: `isletme/istatistik.js`. Sayılar örnektir; gerçek sayfada görüntülenme, tıklama ve kaynak ölçümü kurulmalı.
- Onay bekleyen Bakırköy şubesinde sayı yerine boş durum görünür.
- Test: `docs/v3/test-salon-istatistik-104.cjs` 144/144 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Yayında değil.

## Madde 96, 97, 101, 103 · Saatler ve Ders Programı (19.12.2026)

- 96: "Saatleri diğer günlere uygula" penceresi kalktı. Her gün satırının sonunda Kopyala simgesi var; küçük menüde Hafta içine, Hafta sonuna, Tüm günlere ve tek tek günler. Basınca hemen uygulanır, Geri al var. `salon/gun-kopya.js`; `salon/saatler.html` ve `salon/alan.html`.
- 101: gün adı, anahtar, saatler, günün toplam süresi ve Kopyala satırın genişliğine yayılır (`salon/saat-satir.js`). Havuz ve ek alan saatleri aynı satırı kullanır.
- 97: Ders Programı tek kartta iki sekme: Haftalık Düzen ve Liste. Takvim antrenör takviminin ölçülerinde, kutu içinde kaydırma yok; telefonda tek gün.
- 103: boş saat Ders Ekle penceresini gün ve saati dolu açar; ders sürüklenerek taşınır; aynı yer ya da eğitmen aynı saatte doluysa uyarır. Telefonda derse dokununca Düzenle, Taşı. Klavyede aynı menü dersin ⋯ düğmesinde.
- Kayıt: `dadaDersler:fit-isletme` (`uyelik/ders-kayit.js`); takvim, liste ve `ders.html` aynı kaydı okur ve yazar. Sunucuda karşılığı ders kaydının kendisidir.
- Ders birden çok günde tekrarlanacaksa her gün ayrı ders olarak eklenir (hazır derslerdeki düzen). Dersler şubeye göre ayrılmıyor.
- Test: `docs/v3/test-saatler-dersler-96-103.cjs` 248/248 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 98 · Şube seçici ve tam şube sayfası

- Üst çubukta, profilin solunda tek seçici: `cekirdek/js/sube-sec.js` (kayıt `dp_sube`, "Tüm şubeler" = `tumu`). Sayfa içi seçiciler kalktı. `araclar/menu_yaz.py` değişmedi; seçiciyi betik çizer.
- Salon Sayfası ekranları seçili şubenin verisini gösterir ve kaydeder: `salon/sube-veri.js`, kayıt `dadaSube:fit`. Yalnız ana salondan farklı alan saklanır; gerisi ana salondan gelir. Değişen alanın yanında "Şubeye özel" yazar.
- "Tüm şubeler" düzenleme ekranında "Hangi şubeyi düzenleyeceksin?" listesi açar.
- `ekip/sube.html` sekmeli: Şube, Salon Bilgileri, Görseller, Adres ve İletişim, Saatler ve Tatiller, Ekipman ve Olanaklar, Alanlar, Yayın. Salon ekranlarıyla aynı kaydı kullanır. Salon ekranına alan eklenirse buraya da eklenir.
- Yeni şube üç sekmeyle açılır; kopyalanmayan olanaklar boş, saatler kapalı gelir.
- Şube yetkilisi görünümü: şube sayfasında "Yetkilinin gördüğünü göster" (kayıt `dp_yetki`). Gerçek yetki sunucuda denetlenmelidir.
- Üyelik, ders ve talep listelerinin örnek kayıtları şubeye göre ayrılmaz; orada yalnız seçili şubenin adı değişir.
- Test: `test-sube-98.cjs`.

## Madde 100 · Konum ve iletişim

- `salon/konum-iletisim.js` ve `.css`, `gourmet-isletme-v3/mekan/` içinde birebir aynı durur. Kullanıldığı yer: `salon/konum.html`, `ekip/sube.html`, gourmet `mekan/konum.html`, `mekan/sube.html`.
- Konum: `enlem` ve `boylam` gizli alan, "40,9897" biçiminde. Kısa bağlantıda koordinat olmadığı için uzun adres istenir.
- Site için veri biçimi:
  - `telefon`: ana numara (zorunlu), `telefon-whatsapp`: true/false.
  - `iletisim`: `[{"tur":"telefon|sabit-hat|whatsapp|faks","kod":"90","no":"5320000001","whatsapp":true},{"tur":"e-posta","deger":"ad@alan.com"}]`
  - Ara düğmesi: ana telefon, `tel:+<kod><no>`.
  - WhatsApp düğmesi: `telefon-whatsapp` açıksa ana telefon; değilse `iletisim` içinde türü `whatsapp` olan ya da `whatsapp:true` taşıyan ilk satır, `https://wa.me/<kod><no>`. Hiçbiri yoksa düğme gösterilmez.
- Test: `test-konum-iletisim-100.cjs`.
