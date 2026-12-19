# Durum · diet-admin-v3

Son güncelleme: 18.12.2026. "Bitti" yalnız üretim + denetim + görüntü + mobil + uçtan uca testi geçen modüle yazılır.

## Modüller
| Modül | Sayfa | Üretildi | Denetim | 1440 görüntü | Mobil (Safari) | Uçtan uca | Durum |
|---|---|---|---|---|---|---|---|
| saglik | 26 | 26 | 2 bulgu, nedeni aşağıda | bakıldı | 0 hata | 464/464 · Safari motoru 232/232 | bitti |
| beslenme | 53 | 53 | 2 bulgu, nedeni aşağıda | bakıldı | 0 hata | 1048/1048 · Safari motoru 524/524 | bitti |
| program | 13 | 13 | 2 bulgu, nedeni aşağıda | bakıldı | 0 hata | 292/292 · Safari motoru 146/146 | bitti |
| diyetisyen | 24 | 24 | 7 bulgu, nedeni aşağıda | bakıldı | 0 hata | 322/322 · Safari motoru 161/161 · karar ve pencere testi 24/24 | bitti |
| uye | 35 | 35 | 29 bulgu, nedeni aşağıda | bakıldı | 0 hata | 672/672 · Safari motoru 336/336 · davranış testi 48/48 | bitti |
| kontrol-paneli | 1 | 1 | 0 | bakıldı | 0 hata | 12/12 · Safari motoru 6/6 | bitti |
| etkilesim | 2 | 2 | 0 | bakıldı | 0 hata | 34/34 · Safari motoru 17/17 | bitti |
| sosyal-medya | 3 | 3 | 3 bulgu, nedeni aşağıda | bakıldı | 0 hata | 42/42 · Safari motoru 23/23 | bitti |
| site (reklam hariç) | 19 | 19 | 5 bulgu, nedeni aşağıda | bakıldı | 0 hata | 398/398 (reklam dahil) · Safari motoru 199/199 · davranış testi 22/22 ve 11/11 | bitti |
| cekirdek (raporlar hariç) | 76 | 76 | 4 bulgu, nedeni aşağıda | bakıldı (diyet-* ve değişen ortak sayfalar) | 0 hata | 896/896 (raporlar dahil) · Safari motoru 448/448 · birleşen sayfalar 164/164, iki motorda | bitti |
| site/reklam*, cekirdek/raporlar | | | | | | | başka ajanlarda; dokunulmadı |

## Denetim · öncesi (274 sayfa; sayfa · adet)
G20 133·1200 · G31 uzun açıklama 103·103 · G31 çok satır 100·100 · G25 89·194 · G57 85·203 · başlık küçük 77·77 · G82 53·124 · G17 36·43 · "isteğe bağlı" 35·133 · G61 29·37 · G42 24·32 · G33 22·22 · G9/G72 20·66 · G31 sayı 19·19 · ek sağ kart 11·21 · G86 1440 5·5 · G86 390 5·15 · G1 4·4 · G49 2·2 · Görseller sekmesi 2·2 · yuvarlak düğme 1·5. Betik hatası yok.

## Nedeni yazılan bulgular
- durum-onerileri düzenle/yeni, katki-sozlugu-kurallar: başlık alanı canlıda yok; kayıt, durum ya da kural metniyle anılır.
- besinler-kaynaklar-n-duzenle: alt satırdaki uzun metin kaydın kendi adıdır.
- program-bul-oneriler-duzenle: sayfa tek kaydın değil 16 kartın ve 13 kuralın formu; büyük başlık alanı yok.
- program-bul: sekmelerdeki üç liste (sorular, katalog, kartlar) sihirbazın parçasıdır, kendi tarihleri canlıda yok; "Son güncelleme" eklenmedi.
- diyetisyen: siparişler, faturalar, ödeme talepleri, hakediş, başvurular ve Pro talepleri kendi tarih sütununu taşır (Başlangıç, Kesim, Talep, Planlanan ödeme, Başvuru); ikinci tarih sütunu eklenmedi.
- diyetisyenler-basvurular-n: alt başlıktaki "24 saat hedefi aşıldı" canlının süre uyarısıdır, sayaç değildir.
- uye: geri bildirim, içerik onayları ve moderasyon listelerinde "Gönderildi" / "Bildirim" tarihi var; ikinci tarih sütunu eklenmedi (G82, 7 sayfa). destek-n'deki "Öncelik" talebin aciliyetidir, sıra girdisi değildir (G61). uyeler-yeni'de kişi adı ve soyadı yan yana iki alan; büyük başlık yapılmadı (Ortak 2).
- sosyal-medya/gonderi: ekran bir kayıt formu değil gönderi hazırlama aracıdır; tek sekme (G1), platform içi arama (G9-G72) ve uzun ipucu (G57) ortak sayfadan gelir, öbür panellerle aynı kalsın diye değiştirilmedi.
- cekirdek/diyet-ozellik (G82): özellik anahtarında tarih tutulmuyor. diyet-metinler (G82): Yürürlük tarihi sütunu var, ikincisi eklenmedi. diyet-ayarlar (Ortak 2): denetim e-postalardaki "Gönderen adı" ayarını başlık sanıyor; sayfa bir kayıt değil ayar formu.
- site/ceviri-eksikleri (G82): satır bir kayıt değil eksik çeviri işidir, canlıda tarihi yok. site/reklam-takvim (G82) reklam ajanında.
- site/index ve site-metinleri (Ortak 2): sayfanın tek bir başlık alanı yok; denetim menü öğesinin adını başlık sanıyor. uye-metinleri ("isteğe bağlı", 3 yer): sitede gerçekten yazan metnin kendisidir.
- entegrasyonlar/ayar (Ortak 3): sağdaki kart servisin canlı durumudur; bu sayfada yayın, çeviri ve SEO yok.
- site-ayarlari/index (Ortak 2): ayar formu, kayıt değil. site/medya (G82): "Yüklenme" tarihi var, ikincisi eklenmedi.

## Verilen kararlar
- "Site haritasında yer alsın" ve "Arama motorlarında görünsün" kalır; SEO bloğunda adresten sonra.
- "Son güncelleme" sütunu her içerik listesinde aynı yerde; bilinmeyen tarih "—". Zaten tarih sütunu olan günlük listelerine eklenmez. Tarihi bilinmeyen listede sıra canlı dökümdeki sıradır.
- `anasayfa_sira` → "Ana sayfadaki yeri" açılır listesi. `sira` girdisi yerine listede sürükleme.
- Son güncelleme ayrımı: `dadadiet-v2`de içerik, program, rozet, diyetisyen, paket, sipariş, üye grubu, sayfa ve SSS tablolarının hepsinde `updated_at` VAR ama liste göstermiyor; sütun "—" ile hazır, sunucu yalnız değeri basacak. Alan TABLODA YOK: denetim kayıtları, faturalar, plan sürümleri, yapay zekâ kullanım kayıtları, yasal kabuller, sipariş kalemleri; bunlar zaten kendi işlem tarihini gösterir.
- Canlıda sıralaması olmayan sabit kümelerde (soru, seçenek, öneri kartı, kural) sürükleme tutamacı yok.
- Haftalık kurguda kalemin besin listesi bu programda geçen besinlerle sınırlı örnek; sunucuda bütün kütüphaneden aranacak.
- Canlı listede "sitede gör" düğmeleri G32 gereği liste başlığında yok; satırdaki göz simgesi ve form başlığındaki "Sitede Görüntüle" aynı işi görür.
- Sipariş, fatura, hakediş, ödeme talebi, randevu, hizmet paketi ve başvuru sayfaları canlıda salt okunur kayıttır; V2'deki "Düzenle" formu yerine künye + geçmiş + sağda işlem kartı kuruldu. Canlıda silinmedikleri için Çöp yok.
- Canlının başvuru ekranındaki dört maddelik doğrulama listesi V2'de düşmüştü; geri kondu. Dört madde işaretlenmeden onay verilmez (canlı kuralı).
- Paket fiyatı canlıda kuruş olarak giriliyor; ekranda ₺ biçiminde. Sunucu kaydederken kuruşa çevirecek.
- Canlının durum sekmeleri çip oldu; seyrek durumlar "Ayrıntılı durum" süzgecinde, hiçbiri eksilmedi.
- Toplu işlem düğmeleri 17.12'de bütün listelerde bağlı değildi (kendi hatam); düzeltildi ve teste eklendi.
- Üyeler sayfasında beş şerit var: Üyeler, Veri Talepleri (canlıdaki "Silme talebi olan"), Yöneticiler, Yetki Grupları, Son Oturumlar. Canlının iki katlı sekmeleri tek kata indi; alan eksilmedi.
- Yetki grubu formunda izin tablosu yatay kaydırma gerektirmeyen satırlara çevrildi. 208 iznin tamamı ve 11 grubun seçili izinleri canlıyla tek tek karşılaştırıldı, fark yok. Canlıdaki "ekleme seçilince görüntüleme açılır, görüntüleme kapanınca hepsi kapanır" kuralı çalışıyor.
- Canlıdaki "uyeler/59" üyelik kaydında iki ayrı kaydetme var (bilgiler; yetki ve durum); ayrı düğmeler korundu.
- Bildirim şablonu canlıda silinmiyor; çöp düğmesi konmadı. Önizleme ve iki kontrol yazarken güncellenir.
- Örnek kişiler ve örnek IP adresi (203.0.113.x) V2'deki gibidir; dökümdeki gerçek IP ve tarayıcı dizgisi taşınmadı.
- "Ort. ilk yanıt" canlıda 0s 0dk yazıyor; hiç ilk yanıt yazılmadığı için "—" gösterildi.
- Genel Bakış: canlıdaki tarih aralığı, onay kırılımı (başvuru 6, paket 2) ve "Tümünü gör" bağlantıları V2'de düşmüştü; geri kondu. Örnek veri yalnız son 30 gün için var; başka aralık seçilince yüzde "—" olur.
- Canlıda tek sayfadaki 34 sekmelik menü ekranı üçe bölündü: Menü ve Navigasyon (öğeler, logo), Site Metinleri (446 metin), Üye Ekranı Metinleri (1.381 metin). V2 yalnız 14 sekmeyi taşımıştı; düşen 20 sekme geri kondu. Canlıdaki 2.338 alan tek tek arandı, eksik yok. Metin sayfalarında bütün bölümleri tarayan arama var; Çeviri Eksikleri satırı doğrudan ilgili metni açar.
- `cekirdek/sayfalar/diyet-sayfa-yeni.html` eklendi: canlıda "Yeni sayfa" formu var, V2'de yoktu.
- Ortak 59 çekirdek sayfası onaylı V3 düzeniyle V2'deki Diet farkları birleştirilerek üretildi; içlerinde kalan haber sitesi örnekleri temizlendi.
- Servis ayarlarındaki teknik anahtar adları kapalı "Gelişmiş" bölümünde korundu.
- İzin matrisi telefonda yatay kaymasın diye karta dönüyor. Giriş, şifre, kod ve hata ekranları (12) kendi düzeninde kaldı; kayıt formu değiller.
- V2'deki grup "Kimlik" ve "40 yetki satırı" sütunları canlıda olmadığı için taşınmadı.
- SSS: canlıdaki 229 sorunun tamamı listede (184 taslak, 45 yayında); 54 soru canlıda da "Konusuz". Konu silerken soruların taşınacağı konu zorunlu.
- Arama Yönetimi'nde dört tablo tek liste oldu; eklenme ve engellenme tarihi karşılık sütununun altında.
- Veri talebinde 30 günü atlayan silme, onay kutusu işaretlenmeden çalışmıyor (denetimde açık çıktı, düzeltildi). Gerekçesiz yanıt da gönderilmiyor.
- Tarif formunda "Site haritasında yer alsın" Detay sekmesindeydi, öbür formlar gibi SEO sekmesine alındı.
- Hesaplayıcıda `boy_cm`, `kilo_kg` görünür: formülün girdi adıdır, canlıda da salt okunur durur.
- Yeni ekranlar (17.12): Medya Kütüphanesi ve dosya kaydı, Yönlendirmeler ve kaydı, Dil ve Çeviri ve kaydı, diyetisyen belgesi inceleme. Düzen Gastro'dan, alanlar Diet kodundan; örnek kayıtlar uydurma, belge yer tutucu.
- Açık destek talebi iki yerde de 9: listedeki açık satır sayısı. Onay bekleyen iki yerde de 11: beş kuyruğun toplamı. (18.12) İçerik onaylarında sayaç kartı ("İnceleme bekleyen", "Düzeltme istenen") ve kuyruk sekmelerindeki rozetler elle yazılmıyor; aynı liste satırlarından (`tr[data-durum="bekleyen"]`) sayılıyor (panel-ek.js, `data-satir-say` / `data-kuyruk-say`). Kuyruk rozetleri 6 · 1 · 2 · 1 · 1, her kuyruğun "Bekleyen" sekmesi kendi rozetiyle aynı, sayaç bunların toplamı 11. Bir satırın durumu değişince sayaç ve rozet birlikte azalır. Başvuru kuyruğundaki "Tümü 12, Onaylanan 2, Reddedilen 1, Yayınlanan 3" sayılarının satırı yoktu (`data-taban`); beş sayfada kaldırıldı, artık Tümü 6 = 6 satır.
- Ana düğme: var olan kayıtta "Güncelle", yeni kayıtta ve pencerede "Kaydet".
- Servis anahtarlarının görünen son haneleri canlı servislerde tamamen kapatıldı.
- Dil ve Çeviri'de yeni kayıt ve silme yok: metin anahtarları koddan gelir. Yönlendirmede toplu içe aktarma canlıda olmadığı için eklenmedi.

## Kaldırma adayları (silinmedi)
(modül · alan · neden · canlıda nerede)
- Üye Ekranı Metinleri · ", bitiş", ". gün" gibi cümle parçaları · tek başına anlamı yok, çeviride hataya açık; cümle bütünüyle tek metin olmalı · menü ekranı, üye sekmeleri
- Site Metinleri · "Örnek notu" · Türkçesi boş, yalnız öbür dillerde "(sample)" yazıyor; canlıda zorunlu olduğu için sayfa kaydını da engelliyor, panelde isteğe bağlı yapıldı · menü ekranı, 310 numaralı metin
- Program kurgusu · "Miktar (İngilizce)" · 259 kalemin her birinde ayrı kutu; ölçü birimi çevrilince kendiliğinden üretilebilir · programlar/kurgu
- Hesaplayıcı · "Alan adı" · salt okunur teknik ad; içerik ekibine bilgi vermiyor · hesaplayıcı düzenleme, girdi alanları
- Site ayarları · "Proje adı" · salt okunur · ayarlar
- Servis ayarları · teknik anahtar adları · yalnız geliştiriciye gerekli; "Gelişmiş" içinde kapalı · entegrasyonlar
- Birleştirilen eski sayfalar (silinmedi, menüde ve bağlantılarda yok): sayfalar/diyet-sayfalar, diyet-sayfa, diyet-sayfa-yeni · yasal-metinler/diyet-metinler, diyet-metin · kimlik-yetki/diyet-gruplar, diyet-grup · site-ayarlari/diyet-ayarlar · entegrasyonlar/diyet-servisler, diyet-servis ve yedi servis sayfası · denetim-izi/diyet-log, diyet-log-kaydi · sistem-sagligi/diyet-durum.
- Entegrasyonlar · Bağlantı Kartları · Hava Durumu, Namaz Vakitleri, Piyasa Verisi, Seslendirme, Yedek AI · ortak şablondan gelir, canlı Diet servis listesinde yok.
- Sayfalar · "İnsan Kaynakları" örnek kaydı · canlı sayfa listesinde yok; listeden çıktı, formdaki örnek duruyor.
- Entegrasyon ayarı · Kapsam, Kullanım, Son Hatalar, Uyarılar sekmeleri · ortak şablondan gelir, canlıda karşılığı yok.

## Aynı tür sayfalar
| Tür | Sayfalar | Örnek alınan | Ortak hale gelenler | Farklı kalanlar ve nedeni |
|---|---|---|---|---|
| Tarif | tarif-form | gastro-admin-v3 tarif.html | dört sekme (Detay, Malzemeler, Hazırlanış, SEO), kapak, sınıflandırma, süre ve porsiyon, sağda Yayın · Çeviri · SEO Skoru | "Klasik Hali" karşılaştırması Diet'e özgü. Video ve "Yanında Ne İyi Gider?" canlıda yok. Besin Değeri Detay'da (Gastro'da Malzemeler'de) |
| Yazı ve rehber | rehberler, ipuclari, puf-noktalari, makro, kac-kalori | rehberler | Detay · içerik blokları ve kaynaklar · Etiketler ve Bağlar · SEO; sağda aynı üç kart | Blok adı canlıdaki gibi: bölüm, soru ya da gövde bloğu. Kaç Kalori'de Besin Köprüsü var |
| Terim | katki-sozlugu, katki-sozlugu-terimler, tahlil-sozlugu | katki-sozlugu | sekmesiz tek sayfa, kaynaklar en altta, sağda Yayın ve Çeviri | Tahlilde birim, referans aralığı ve menü kuralı var; üçünde de canlıda SEO alanı yok |
| Test ve hesaplayıcı | testler, hesaplayicilar | testler | Detay ile başlar SEO ile biter; sürümler Detay'da, sonuç bantları aynı blokta | Hesaplayıcıda girdi ve formül sekmeleri var |
| SSS | sss, sss-konular | sss | büyük başlık, altta Bilgi, sağda Yayın ve Çeviri | Konunun adresi var, SEO sekmesi yalnız onda |
| Program | programlar, meydan-okumalar, rozetler | programlar | görsel, ad, metin, kaynak sırası | Rozet ve meydan okumada SEO alanı canlıda yok |
| Salt okunur kayıt | siparişler, faturalar, hakediş, ödeme talebi, randevu, başvuru | siparişler | solda künye ve geçmiş, sağda işlem kartı, Çöp yok | işlemler kaydın türüne göre |
| Onay listesi | icerik-onaylari (5 sayfa), moderasyon, geri-bildirimler | icerik-onaylari | durum çipleri, gönderildi tarihi, gerekçeli ret | – |

## Birleştirilen sayfalar
Menüde tek sayfa var: ortak düzendeki sayfa. Canlı Diet karşılığındaki alan, sütun, süzgeç ve düğmeler içine alındı. Eski sayfalara panelde hiçbir bağ kalmadı.

| Ortak sayfa (menüde) | İçine alınan eski sayfalar | Eklenenler |
|---|---|---|
| sayfalar/index, duzenle | diyet-sayfalar, diyet-sayfa, diyet-sayfa-yeni | canlının sayfa listesi, SEO skoru, Tür ve Güncelleyen süzgeci, dışa aktarma, toplu yayın; formda kapak, üst bant yazıları, Hikaye, Bölümler, Uzmanlar ve Not, beş dil ve Çeviri Durumu |
| yasal-metinler/index, duzenle | diyet-metinler, diyet-metin | sürüm, dil, üye onayı, hukuk incelemesi durumu, veri talepleri; formda Belge Künyesi, yeniden onay ve arama motoru anahtarı, sürüm akışı |
| kimlik-yetki/index, rol | diyet-gruplar, diyet-grup | canlı gruplar, İzinler sütunu; formda modül izinleri, hassas veriler, kişiler |
| site-ayarlari/index | diyet-ayarlar | site bilgileri, renkler, yerelleştirme, e-posta adresleri, sosyal hesaplar, canlının beş dili, Üyelik ve Giriş, Satış ve Bildirim, Kayıt Saklama |
| entegrasyonlar/index, ayar | diyet-servisler, diyet-servis (8 sayfa) | canlının sekiz servisi, grup ve ortam süzgeci, anahtar, son kontrol; ortak bağlantı kartları ikinci şeritte |
| denetim-izi/index, kayit | diyet-log, diyet-log-kaydi | kişi ve ayrıntı sütunu, işlem türü süzgeci, dışa aktarma, alan bazında önce ve sonra |
| sistem-sagligi/index | diyet-durum | Bağlantılar, Kontrol Geçmişi, Kapasite, "Yeniden Kontrol Et" |

- Rol, yasal metin ve denetim kaydı ayrıntısında tek örnek kayıt var; listede hangi satıra basılırsa basılsın aynı örnek açılır. Canlının öbür 10 grubunun gerçek izinleri `moduller/uye/uyeler-gruplar-*-duzenle.html` sayfalarında duruyor.
- Yasal metinde dil seçici yok: canlıda her dil ayrı kayıt, dil künyedeki alandan seçilir.
- Servis kartlarının durumu canlı listeyle aynı yapıldı. Open Food Facts için "yanıt vermiyor" uyarısı canlıda devre dışı olduğu için kaldırıldı.

## Canlı menü karşılığı
Kaynak: `config/yonetim-menu.php`.

| Canlı satır | V3 sayfası | V3 menüsünde |
|---|---|---|
| Genel Bakış | moduller/kontrol-paneli/index.html | var |
| Sayfalar & SEO | cekirdek/sayfalar/index.html | var |
| Taksonomi | moduller/beslenme/taksonomi.html | var |
| Medya Kütüphanesi | moduller/site/medya.html | var |
| Arama Yönetimi | moduller/site/arama-yonetimi.html | var |
| Yönlendirmeler | moduller/site/yonlendirmeler.html | var |
| Hesaplayıcılar | moduller/saglik/index.html | var |
| Beslenme Testleri | moduller/saglik/testler.html | var |
| Beslenme Rehberi | moduller/beslenme/index.html | var |
| Besin Kütüphanesi | moduller/beslenme/besinler.html | var |
| Sağlıklı Tarifler | moduller/beslenme/tarifler.html | var |
| Beslenme İpuçları | moduller/beslenme/ipuclari.html | var |
| Kaç Kalori | moduller/beslenme/kac-kalori.html | var |
| Beslenmenin Püf Noktaları | moduller/beslenme/puf-noktalari.html | var |
| Beslenme Programları | moduller/program/index.html | var |
| Programını Bul | moduller/program/program-bul.html | var |
| Diyetisyenler | moduller/diyetisyen/index.html | var |
| Makro Rehberi | moduller/beslenme/makro.html | var |
| Hizmet Paketleri | moduller/diyetisyen/hizmet-paketleri.html | var |
| Pro Talepleri | moduller/diyetisyen/diyetisyenler-pro-talepleri.html | menüde değil |
| Durum Önerileri | moduller/saglik/durum-onerileri.html | var |
| Tahlil Sözlüğü | moduller/saglik/tahlil-sozlugu.html | var |
| Menü Planlayıcı | moduller/saglik/menu-planlayici.html | var |
| Öğün Şablonları | moduller/saglik/ogun-sablonlari.html | var |
| Akıllı Tabak | moduller/saglik/akilli-tabak.html | var |
| Dışarıda Konseptleri | moduller/beslenme/disarida-konseptleri.html | var |
| Besin Karşılaştır | moduller/beslenme/besin-karsilastir.html | var |
| Dışarıda Ne Yesem | moduller/beslenme/gurme.html | var |
| Meydan Okumalar | moduller/program/meydan-okumalar.html | var |
| Destek Grupları | moduller/uye/destek-gruplari.html | var |
| Üyeler | moduller/uye/index.html | var |
| Randevular | moduller/diyetisyen/randevular.html | var |
| Paket Alımları | moduller/diyetisyen/siparisler.html | var |
| Ödemeler | moduller/diyetisyen/odemeler.html | var |
| Faturalar | moduller/diyetisyen/faturalar.html | var |
| Hakediş Defteri | moduller/diyetisyen/hakedisler.html | var |
| Destek Talepleri | moduller/uye/destek.html | var |
| Geri Bildirimler | moduller/uye/geri-bildirimler.html | var |
| Reklam Teklifleri | moduller/site/reklam-teklifleri.html | var |
| Sıkça Sorulan Sorular | moduller/site/sss.html | var |
| Moderasyon | moduller/uye/moderasyon.html | var |
| Rozetler & Kademeler | moduller/program/rozetler.html | var |
| Barkod Kataloğu | moduller/beslenme/barkod-urunleri.html | var |
| Katkı & Etiket Sözlüğü | moduller/beslenme/katki-sozlugu.html | var |
| Log Kayıtları | cekirdek/denetim-izi/index.html | var |
| İçerik Onayları | moduller/uye/icerik-onaylari.html | var |
| E-posta & İletişim Kayıtları | moduller/uye/iletisim-kayitlari.html | var |
| Çeviri Eksikleri | moduller/site/ceviri-eksikleri.html | var |
| Menü & Navigasyon | moduller/site/index.html | var |
| Paketler & Özellikler | moduller/diyetisyen/paketler.html | var |
| Bildirim Şablonları | moduller/uye/bildirim-sablonlari.html | var |
| Reklam & Sponsorluk | moduller/site/sponsorluklar.html | menüde değil |
| Reklam & Sponsorluk | moduller/site/reklam.html | var |
| Raporlar | cekirdek/raporlar/index.html | var |
| Yasal Metinler | cekirdek/yasal-metinler/index.html | var |
| Ayarlar | cekirdek/site-ayarlari/index.html | var |
| Dil & Çeviri Yönetimi | moduller/site/dil-ceviri.html | var |
| Entegrasyonlar | cekirdek/entegrasyonlar/index.html | var |
| Sistem Durumu | cekirdek/sistem-sagligi/index.html | var |
| Özellik Anahtarları | cekirdek/entegrasyonlar/diyet-ozellik.html | var |

- Pro Talepleri, Diyetisyenler sayfasındaki şeritten açılır.
- Reklam ve Sponsorluk canlıda aynı satırın iki halidir (reklam modülü açık ya da kapalı); V3'te menüde reklam modülü var, sponsorluklar oradan açılır.
- Canlıda menü tanımı olup ekranı bulunmayanlar (menüde basılmıyor), V3'e eklenmedi: Formlar ve Başvurular, Duyurular, Kuponlar, İçe / Dışa Aktarım, Sistem Bildirimleri, Görevler ve Zamanlanmış İşlemler.
- Geri Bildirimler zaten vardı: `moduller/uye/geri-bildirimler.html` ve `geri-bildirimler-n.html`. Canlıdaki durumlar, toplu işlemler, çöp ve ayrıntı tam; reklam teklifleri `moduller/site/reklam-teklifleri.html`. İkinci bir "Gelen Kayıtlar" sekmesi eklenmedi.

## Geçti / kaldı
### Son doğrulama · 18.12.2026 (öğle)
Test: `node docs/v3/test-diet-admin-v3.cjs [yol] [--ortam=1440,390,iphone] [--json=dosya]` (253 sayfa + 7 yeni kayıt hali; reklam ve raporlar hariç).
- Tam koşu: 1440, 390 ve iPhone 15 (Safari motoru) üçünde de 2012/2013. Kalan tek madde testin sınıflandırma hatasıydı (gonderi.html dolu örnekle açılıyor); düzeltildikten sonra yalnız ilgili iki sayfa yeniden koşuldu, üç ortamda 15/15. Tam koşu bu düzeltmeden sonra tekrarlanmadı.
- mobil.cjs 285 sayfa 0 bulgu · pencere.cjs 11 pencere 0 sorun · denetle.cjs kalan bulguların nedeni yukarıda.
- Düzelenler: medyada "Kullanılmayan dosya" sayacı ve süzgeci hiç satır bulmuyordu (tireli anahtar) · telefonda giriş, şifre ve hata ekranlarında logo yoktu (`tema/dada-koyu.svg` eklendi) · Sistem Sağlığı "Kuyruklar" ve Önbellek "Rutin Temizlik" tablolarında telefonda Durum sütunu kesiliyordu · gönderi sayfasında kırık görsel · site ayarlarında Dada Gastro'nun adresi dadadiet.com yazıyordu · Dışarıda Konseptleri "Yeniden Dene" boş bağlantıydı.
- Sonradan: Hesaplayıcılar listesinde sekme 11 yazıyordu (listeye alınmayan canlı `TEST-` kaydı tabanda kalmış); taban kaldırıldı, kart = sekme = satır = 10. Teste eklendi.
- Açık: kart ile sekme tutmayan iki yer daha: Paket Alımları (kart 2, sekme ve satır 3), Yasal Metinler (kart 20 versiyon, sekme 24).
- Açık: `data-taban` kullanan 45 listede sekme sayısı örnek satırdan fazladır (canlı toplam); 20 sayaç kartında da öyle. Sunucuya bağlanınca kapanır.
- Haber panelinden kalan örnek metinler markaya uygun sözlerle değişti (dört yönetim panelinde 29 sayfa; Diet'te 12). Alan, satır ve düğme sayısı aynı. Değişen sayfalar 1440, 390 ve iPhone 15'te: Diet 105/105, Gastro 64/64, Fit 45/45, Gourmet 39/39.
- Açık: haber panelinden kalan servis ve görevler duruyor, çünkü metin değil işlev: Piyasa veri API, hava durumu, namaz vakitleri (entegrasyonlar, sistem-sagligi, denetim izi logları). Kalkıp kalkmayacağı karar ister.
- Açık: site ayarlarındaki "Dada Ailesi" listesinde Dada Diet iki kez var, "Dada Diet Mentor" dadaspiker.com'a gidiyor (V2'de de böyle).

### Önceki koşu
Son tam koşu 17-18.12.2026, birleştirmeden sonra. Kalan (başarısız) test yok.
- Mobil denetim (iPhone profili, Safari motoru): 284 sayfa, 0 bulgu.
- Pencere denetimi (`pencere.cjs`): 11 pencere, 0 sorun.
- Uçtan uca, Chromium 1440 + 390 px: çekirdek 896/896, sağlık 464/464, beslenme 1048/1048, program 292/292, diyetisyen 322/322, üye 672/672, site 398/398, etkileşim 34/34, sosyal medya 42/42, genel bakış 12/12.
- Uçtan uca, Safari motoru 390 px: çekirdek 448/448, sağlık 232/232, beslenme 524/524, program 146/146, diyetisyen 161/161, üye 336/336, site 199/199, etkileşim 17/17, sosyal medya 23/23, genel bakış 6/6.
- Birleşen sayfalar (sekmeler, servis ayarları, arama, satır bağlantıları, kırık bağ taraması): iki motorda 164/164.
- Eski ve birleşik sayfa adları tek tek karşılaştırıldı: eksik işlev yok. Aynı işi gören 27 ad ortak düzendeki karşılığıyla duruyor (ör. "Grup adı" → "Rol Adı", "Grubu Sil" → "Çöpe Taşı", "Finans" → "Satış ve Bildirim").
- Üye testinde bir hata çıktı ve düzeltildi: onay listesindeki belge, görünen adıyla aranınca bulunmuyordu.
- Testler önizlemenin davranışını ölçer; kaydetme, silme ve gönderme sunucuda denenmedi. Gerçek telefonda bakılmadı.

Denetim sonrası (284 sayfa; sayfa · adet): G82 19·41 · başlık küçük 9·9 · "isteğe bağlı" 1·3 · G31 2·2 · G1 1·1 · G9/G72 1·1 · G57 1·1 · ek sağ kart 1·1. Hepsinin nedeni yukarıda.

## Kişisel veri taraması (18.12)
- Canlı dökümle (`dadadiet-view-statik-2026-12-13`) üç yoldan karşılaştırıldı: iki-dört kelimelik ad dizileri, Türkçe harfleri sadeleştirilmiş soyad ve slug parçaları, kişi ekranlarında geçen 12 harften uzun serbest metinler.
- Değişenler: reklam teklifindeki kişi, randevulardaki üç danışan, değerlendirme yorumundaki ad, üye kullanıcı adı, maskeli e-postalar (hepsi `o***@…`, ilk harf canlıdan gelmesin diye), kullanıcı listesinde canlıdaki bir ada denk gelen örnek kişi, canlıdan birebir alınmış bir ziyaretçi mesajı, iki demo diyetisyen e-postası, ödeme kayıtlarındaki üç sandbox işlem kimliği, Analytics ölçüm kimliği ve bütün servis anahtarlarının görünen son haneleri.
- Başvuru ayrıntısında şehir, uzmanlık alanları, deneyim ve çalışma şekli canlıdaki başvuruyla aynıydı; örnek değerle değişti.
- Kalan ortak adlar canlının test hesaplarıdır (Defne Test, TEST-Persona Selin, Kesif Uye, Duz Yonetici, İkinci Üye, Dada Üye, Yonetici Dada); gerçek kişi değiller.
- Açıklama notlarındaki kişi adı "ekip" oldu (`cekirdek/css/yazi.css`).

## V2 gizlilik temizliği (değerler yazılmadı; V2'ye dokunulmadı)
| V2 dosyası (`diet-admin/` altında) | Nerede | Değişmesi gereken |
|---|---|---|
| moduller/diyetisyen/diyetisyenler-basvurular-n.html | "Başvuru" künyesi (`<dt>`/`<dd>`) | Diploma no · Mezun olduğu okul · Uzmanlık alanları · Kısa bio. Ad değiştirilmiş; e-posta ve telefon maskeli. Şehir, unvan, deneyim ve hizmet notu birlikte kişiyi tarif ediyor, örnek değerle değişmeli |
| moduller/diyetisyen/index.html | başvurular sekmesindeki satır | soyadı: `.rcp-name`, `title`, `aria-label`, `data-baslik`, `data-ara`, `data-satir`, `data-href`, satır işlemleri |
| moduller/kontrol-paneli/index.html (Genel Bakış) | son işlemler kutusu, `.act-info > b` | iki üyenin adı ve soyadı, bir başvuranın soyadı |
| moduller/uye/bildirimlerim.html | bildirim satırları | başvuranın soyadı: `.rcp-name`, `data-baslik`, `data-ara`, `data-satir`, `aria-label` |
| moduller/uye/icerik-onaylari.html, -diyetisyen, -degerlendirme, -ornek-menu, -paket (5 sayfa) | onay satırı ve "Gönderen" süzgeci | başvuranın soyadı: `.rcp-name`, `.kb-kisa`, `title`, `aria-label`, `data-*`, süzgeç seçeneği `data-ad` / `data-deger` |
| moduller/beslenme/rehberler, ipuclari, puf-noktalari, makro, kac-kalori: `-n-duzenle` ve `-yeni` (10 sayfa) | "Yazar" ve "İnceleyen" seçimi | canlı listede de geçen iki uzman adı: `data-ad`, `data-deger`, görünen metin. Aynı listedeki öbür uzman adlarını da yer tutucuya çevirmek güvenli olur |
| cekirdek/kullanicilar/okurlar.html, moduller/uye/bildirimlerim.html | maskeli e-posta ya da kullanıcı adı | ön ad parçası |
| cekirdek/entegrasyonlar/diyet-servisler, -anthropic, -posta | "Anahtar" satırı | iki canlı servis anahtarının görünen son haneleri |

V3 taraması (html, js, json, css, csv, svg ve `docs/`): canlıdaki kişi alanlarıyla örtüşen ad yok. İnceleyen ve yazar listesindeki 10 uzman adı "Örnek Diyetisyen 1-10", başvuran adı "Örnek Başvuran" oldu. Kalan adlar V2'nin uydurma örnek kişileri ve test hesaplarıdır.

## Sorular
Açık soru yok. V2 temizliği 18.12'de tamamlandı ve yayına alındı.

## Sunucu işi gerektirenler
- İçerik modüllerinde çöp kutusu yok; canlıda silme kalıcı. Paneldeki "Çöpe Taşı" ve Çöp sekmesi için gerekli.
- Düz metin tutan uzun alanlar editöre geçti; sunucunun biçimli metin kabul etmesi gerekir.
- Destek: "Ort. ilk yanıt" ölçümü yokken sunucu 0 yerine boş değer göndermeli.
- Menü ekranının üç sayfaya bölünmesi: kaydetme isteği canlıda tek formdan gidiyor; her sayfa yalnız kendi alanlarını göndermeli.
- Çeviri Eksikleri'nden tek metne gidiş (`?metin=`) sunucunun ürettiği bağlantıda da olmalı.
- Açık destek talebi: canlıda Genel Bakış 0, Destek Talepleri 9 yazıyor; iki ekran aynı sorguyu kullanmalı (açık satır sayısı).
- Onay bekleyen: canlı sayaç yalnız başvuru ve paketi sayıyor (8); beş kuyruğun toplamı (11) olmalı.
- Yönlendirmeler: canlıda silme kalıcı; çöp, geri alma, dışa aktarma ve toplu işlem uçları yok. Medya: toplu çöpe taşıma ve seçili satırları dışa aktarma ucu yok (tek kayıt çöpü var).
- Birleşen yasal metin, yetki, ayar ve sayfa formlarında ortak düzenden gelen alanların sunucuda karşılığı yoktur; bağlanırken alan alan bakılmalı.

## Örnek satırda verisi olmayan süzgeçler
Kaynak, Soru, Öğün, Zorluk, Diyet etiketi, Hedef, Besin değeri: seçenekler canlıdaki gibi durur, örnek satırda sonuç boş çıkar.
Üst sayaç bütün kayıtları, liste yalnız örnek satırları sayar; bu yüzden şunlarda sayaca basınca boş ya da az satır gelir: beslenme listelerinde "Kaynağı yok", "Kapak görseli yok", "Sorusu yok", "Besine bağlı değil"; medyada "Kullanılmayan dosya"; barkodda "Open Food Facts kaydı". İletişim kayıtlarında üst sayaç son 7 günü, sekme bütün dönemi sayar.

## Revizyon 36 (18.12.2026)
- 15: kapaktan sonra gelen görseller en üste alındı: Diyetisyen Düzenle (profil fotoğrafı), Sayfa Düzenle "Hikaye" (üç görsel), Bildirimi Düzenle (bildirim görseli). Bırakılanlar: Site Ayarları (logo, ayar sayfası), SEO sekmesindeki paylaşım görseli, tarif adımının ve açılır menü kartının görseli (satırın parçası), Gönderi Oluştur (kayıt formu değil).
- 16: yeni ekran `moduller/site/ana-sayfa.html` "Ana Sayfa Sırası": Programlar 8, Beslenme Testleri 4, Besinler 3, Diyetisyenler 3 yer. Sürükle, ekle, çıkar. Program, test, besin ve diyetisyen formunda yalnız "Ana sayfada göster" anahtarı var; eski "Ana sayfadaki yeri" alanı gizli, değeri duruyor. Yan menüye lider ekler (`site.ana-sayfa`).
- 18: Akıllı Tabak "Kaynak notu" gizlendi (iç hesap notu, sitede basılmıyor). Bilimsel kaynaklara dokunulmadı.
- 20: gizlenenler: Sayfa Düzenle "Footer'da Göster" ve "Sayfa Dizininde Göster" (canlı istekte alanı yok), Pro kademelerde "Yeni satışa açık" (canlıda da hep kapalı). Öbür Yayın alanlarının hepsi canlı istek kurallarında var.
- 4: elle girilen popülerlik ya da sayaç yok. Testlerde "Çözüm sayısı" salt okunur.
- 33: rozet ölçütü, rozet sayaçları, test uyarı notu, sayfa sayaçları, Dışarıda mekan sayacı, site ayarları ve örnek iş birliği metninden geliştirici dili kalktı.
- 33 eki: Programını Bul adım formundaki "Kaynak" notu gizlendi.
- 53: sitedeki sihirbaz ve adım ekranları alan alan karşılaştırıldı. Programını Bul, Süreye Göre, Diyetisyen Bul ve Bana Uygun Olanı Bul'un 16 adımı artık ayrı ayrı açılır (`program-bul-adimlar-n-duzenle.html?id=program-3`); 19 soru satırı kendi adımına gider. Seçenekte ikon, başlık, alt bilgi, eşleşen değer, sıra ve eşleşen program sayısı var; eşleşme yoksa puan, gerekçe ve eleme kapanır. Yeni ekranlar: Hoş Geldin Sihirbazı (liste ve adım), Aralıklı Oruç Rehberi, Akıllı Tabak Ayarları, hesaplayıcı Form Metinleri, Programını Bul Sonuç Mesajları; Site Metinleri'nde Dışarıda Ne Yesem süzgeçleri. Veri `veri/program-bul-adimlar.js` ve `veri/hos-geldin-adimlar.js`, form `veri/adim-formu.js`. Yeni ekranların sunucu alanı yok (yapılacak).
- 36: üst sağ düğme sekmeye göre değişir: Rozetler (Yeni Rozet / Yeni Aile; kademeler canlıda sabit, düğme yok), SSS (Yeni Soru / Yeni Konu), Üyeler (Yeni Üye / Yeni Yetki Grubu), Dışarıda Konseptleri (Yeni Konsept yalnız Konseptler'de).
- Sunucu işi: "Ana sayfada göster" ve sıra ekranı tek istekle bütün sırayı yazmalı (`anasayfa_sira`, `ana_sayfa_sirasi`); açılan kayıt sona eklenir ("son"), yer doluysa uyarı verilmeli.
- Test: `node docs/v3/test-revizyon36-diet.cjs` 1440, 390 ve iPhone 15 (Safari motoru) üçünde 92/92 (53 için `--suz=53`, 55 deney).
- 63d: yeni ekran `site/reklam-onizleme.html`. Seçilen kampanyanın künyesi, kreatif önizlemesi ve alanları görünür; `?id=` ve geri tuşu çalışır. Dosyalar: `cekirdek/js/reklam-onizleme.js`, `cekirdek/css/reklam-onizleme.css`, `veri/reklam-onizleme.js`. Kalan: kreatif görselleri kayıtta yok.
- 63 ek: kampanya düzenleme sayfası `?id=` ile o kampanyanın kendi kaydını açar; bilinmeyen alan boş, bilinmeyen kimlikte "Kampanya bulunamadı". Dosya: `cekirdek/js/reklam-kampanya-kayit.js`, veri `veri/reklam-onizleme.js`. Listede olmayan 4 kampanya (DEMO-13, 14, 16, 17) `site/reklam.html`e eklendi.

### Ek maddeler: 45, 46 (talep ve başvurular)
- Yeni `diyetisyen/diyetisyenler-pro-talebi` ve `site/reklam-teklifi`. `diyetisyenler-basvurular-n` ve `uye/geri-bildirimler-n` her kayıtta kendi kişisini gösteriyor. `hakedisler-odeme-talepleri-n` ve `icerik-onaylari-belge-n` sayfalarına iletişim bilgisi eklendi.
- Reklam teklifleri listesinde göz bilgi penceresi, kalem detay sayfası (madde 59).
- Ortak dosyalar: `cekirdek/js/talep-detay.js`, `cekirdek/css/talep-detay.css` (kaynak Fit; dört panelde birebir aynı). Kayıt `?id=` ile sayfadaki `#tdKayit` verisinden dolar; bu yüzden `kayit-doldur.js` bu sayfalara dokunmaz. Kararlar yalnız açık oturumda tutulur.
Test (dört panel birlikte): 187 sayfa ve kayıt taraması sorunsuz, 202 tıklama denetimi geçti; Chromium 1440 ve 390, WebKit iPhone 15. Gerçek iPhone'da denenmedi.
- Sunucu işi: Pro talebinde telefon ve not; başvuru, geri bildirim ve ödeme talebinde adres.

## Revizyon 36 · 63b/c (salon-form) · 18.12.2026
- Performans ve Metrikler: reklam veren, kreatif, sponsor süzgeci; kart altında rakamın sahibi; Yayındaki reklam ve Dönüşüm kartları; satış ortağı satışları.
- Reklam raporu: "Reklam Verenin Gördüğü" sekmesi, PDF ile aynı belge sayfada.
- Dosyalar: cekirdek/js/reklam-rapor-ek.js, cekirdek/css/reklam-rapor-ek.css (dört panelde aynı), assets/ornek-raporlar/reklam-rapor-veri.js (panel listelerinin kopyası; liste değişirse yenilenmeli). rapor.js ve veri.js değişmedi.
- Performans sayfası `?kreatif=`, `?veren=`, `?sponsor=` değerini okuyup süzgeci seçili açar; kayıt yoksa uyarı verir. Kreatifler listesindeki 20 bağlantının hepsi denendi (Chromium 1440, WebKit iPhone 15). Günlük ölçümde karşılığı olmayan kreatif, listedeki toplam sayımıyla gösterilir.

## Madde 90-92 ve alan denetimi (19.12.2026)
- Diyetisyen Onayları: besin değişiklikleri için liste ve karşılaştırma.
- Eklenen alanlar: diyetisyende profil başlığı, klinik, eğitim ve sertifika; öğün kaleminde Not; hizmet paketi sayfası düzenlenebilir.
- Uzmanın değişikliği admin onayından sonra siteye çıkar; onaya kadar eski hâl durur. Sözleşme: `docs/v3/icerik-onay-sozlesme.md`.
- Test: `test-icerik-onay-90-92.cjs` 246/246, `test-alan-denetimi-92.cjs` 369/369 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi.
- Yayında değil; push ve Pages kullanıcı onayı bekliyor.

## Madde 102 · Program haftaları süreden gelir (19.12.2026)

- Hafta sayısı programın süresinden gelir, en çok 52 hafta (formda ve kaydederken). Süre kısalınca dolu hafta silinecekse onay sorulur; vazgeçince eski süre kalır, onaylanınca Geri al var.
- Haftalık Kurgu: Süre alanı eklendi, hafta blokları ona göre artar ve azalır; haftanın altında Haftayı Kopyala ve Sonraki Haftalara Uygula. Kopyalanan haftanın satırları hafta açılınca kurulur, 52 haftada sayfa ağırlaşmaz.
- Program formu: Toplam gün süreyle birlikte değişir, Haftalık Kurgu bağlantısı süreyi taşır (`?hafta=`). Yeni dosya: `moduller/program/program-hafta.js`.
- Test: `docs/v3/test-hafta-102.cjs` 309/309 (dört panel birlikte; Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 95 · Çıplak sekme ve süzgeçler (19.12.2026)
- Sayfa zemininde kartsız duran sekme ve süzgeç kalmadı. Düzelen sayfalar: Reklam Alanları, Reklam Verenler (sayaçlar kartın üstüne alındı), Konumlar, Rezervasyon Takvimi, Genel Bakış.
- Desen: `section.pnl-card.kb-sekme-kart` (kart başlığı, sekmeler, tek süzgeç satırı ve içerik aynı kartta), yalnız dönem süzgeci olan sayfada `section.pnl-card.kb-suz-kart`. Stil `cekirdek/css/panel-ek.css` sonunda; alan, kayıt ve işlev değişmedi.
- Test: `node docs/v3/test-ciplak-sekme-95.cjs` (bütün denetimler geçti; Chromium 1440 ve 390, WebKit iPhone 15 profili). `TUM=1` ile dört yönetim panelinin bütün sayfaları taranır. Gerçek iPhone'da denenmedi.
