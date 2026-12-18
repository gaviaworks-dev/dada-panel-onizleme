# Reklam modülü · dört marka

**İlerleme:** Dört markada bütün ekranlar bitti. Son tur (18 Aralık): Diet, Gourmet ve Fit menüsünde "Reklam Satışı" grubu; çıkarılan canlı kartlar ve düğmeler geri geldi; soruların cevabı uygulandı. Test sonuçları 8. bölümde.

Güncelleme: 18 Aralık 2026. Performans ve rapor sayfaları "rapor" ajanındadır, bu dosyada yoktur.

## 1. Envanter

Karşılaştırmada kullanılan canlı kod (yalnız okundu):

| Marka | Dal | Commit | Tarih |
|---|---|---|---|
| Gastro | `statik/demo-dolu-20261213` | `0947e18378` | 13 Aralık 2026 |
| Diet | `main` | `3606c8e9f` | 9 Aralık 2026 |
| Gourmet | `d2-alim-1217` | `f85c824e` | 17 Aralık 2026 |
| Fit | `origin/main` | `cfe2bba0` | 17 Aralık 2026 |

Gourmet'te ilk turda yanlışlıkla eski bir dal (`entegrasyon-20261112`) kullanılmıştı. "Canlıda yok" denen Noktalar, Paketler, Komisyon, alan haritası ve Reklam Teklifleri canlıda VAR.

| | Gastro | Diet | Gourmet | Fit |
|---|---|---|---|---|
| Reklam alanı | 156 | 195 | 41 (panelde 39) | 45 yerleşim (panelde) |
| Tür yapısı | 15 biçim | Gastro'nun 15 biçimi + klinik koridoru | 4 grup: Standart, Native, İnteraktif, Rota | 3 tür: Standart, Native, Creative (6 çeşit) |
| Canlıda olan ekranlar | hepsi | hepsi | hepsi (Noktalar, Paketler, Komisyon, harita, Teklifler dâhil) | yalnız alan + kampanya |
| Kampanya akışı | taslak, onay bekliyor, planlandı, yayında, durduruldu, tamamlandı, reddedildi | aynı | aynı | taslak/yayında düzeyinde |
| Rezervasyon | kampanya formunda, liste | aynı | aynı | canlıda yok, panelde var |
| Görselde nokta | dolap görseli, tarif kapağı | + klinik koridoru | noktalı görsel kreatifi, mekân kapağı | kombin noktaları |
| Markaya özgü | malzeme, dolap grubu, pişirme videosu pini, fırın işareti | besin grubu, verende rapor e-postası ve dili | araç modelleri, sponsorluk anlaşmaları, rota alanları, alkol/domuz içerik | ayakkabı bulucu, su planlayıcı, vitrin, öncesi/sonrası, salon |

### Kreatif formunun alanları

| Alan | Gastro | Diet | Gourmet | Fit |
|---|---|---|---|---|
| Ad, marka, kampanya, alan, veren, rezervasyon, durum | var | var | var | var (rezervasyon yerine başlangıç/bitiş, ayrıca kimlik) |
| Biçim/tür | alandan gelir ya da seçilir | aynı | 4 grup | tür + çeşit |
| Görsel türü, masaüstü ve mobil görsel, alternatif metin | var | var | var | var (+ görünüm oranı) |
| Logo, amblem, birincil renk | var | var | yalnız logo | verenden gelir |
| Başlık, kısa metin | var | var | var + teklif satırı | var + üst satır, teklif, toplam |
| Düğme ve hedef | 4 düğme, kural veren ve görsel türünden | aynı | 3 düğme, 7 hedef türü | serbest metin, 5 hedef türü, UTM |
| Video, pop-up tipi, dikey görsel, pin süreleri | var | video, pop-up | yok | yok |
| Malzeme, dolap/besin grubu, ana sponsor, stok | var | var | yok | yok |
| Etkileşim | foto etiketi konumu | foto etiketi | seçenekler (2–6), noktalar (1–5) | nokta (en çok 5), soru, ürün, kaydırıcı |

### Doğrulama kuralları (canlı koddan)

- Gastro/Diet: görsel seçilen alanın tam 1×, 2× ya da 3× ölçüsü, 500 KB; ürün görseli en az 400 px, sahne en az 1600 px; video MP4 20 MB ve 60 sn; hedef https; malzeme sponsorunda malzeme, dolap rayında grup zorunlu; pin bitişi başlangıçtan sonra; foto etiketi yatay 10–90, dikey 10–85.
- Düğme kuralı: ürün görseli İncele, sahne ve düz zemin Keşfet, kanal markası Sipariş et; Tarifi gör her zaman seçilebilir.
- Gourmet: 2–6 seçenek, 1–5 nokta (0–1000), koridor 1–25 km, öncelik 1–9, menzil 10–1000 km; alkol içerikli kreatif yayınlanmaz.

## 2. Başlangıç denetimi (değişiklikten önce)

Hepsi KALDI: Gastro 25, Diet 37 (site klasörünün tamamı), Gourmet 18, Fit 23 sayfada bulgu. En sık: uzun açıklama (G31), gereksiz sekme ve sayaç (G57, G20), fazla sütun (G82).

## 3. Ortak yapı kararı

Yapılanlar bittikçe aşağıya yazılır; burada yazan karar, yapılmış iş değildir.

1. Kreatif formu tek sayfa, sekmesiz. Sıra: Reklam türü (kart seçimi) → Künye → Görsel → Metin → Düğme ve hedef → türe özgü bölüm. Sağda Yayın kartı, üstte canlı önizleme (masaüstü ve telefon).
2. Tür değişince ortak alanlar yerinde kalır, yalnız türe özgü bölüm değişir; gizlenen alanın değeri silinmez.
3. Sıralar tutamaçla, noktalar görselin üstünde taşınır.
4. Kod tek kaynaktan: `ortak-v3/reklam/`.

Gastro'nun sayfa üstündeki 12'li ekran şeridi kalktı; bu ekranlar zaten yan menüde. Diet, Gourmet ve Fit'te şerit, ekranlar menüye eklenene kadar kalır (`istek-reklam.md`).

## 4. Yapılanlar

### Gastro: bitti (26 ekran)

- Listeler: Reklam verenler, kreatifler, noktalar, paketler, sektörler, konumlar, komisyon, sponsorlar, teklifler, kampanyalar, alanlar, takvim aynı kalıpta: sayaç, çip, arama, süzgeç, kısa sütunlar, aynı satır düğmeleri, dışa aktarma.
- Formlar: kreatif, nokta, kampanya, alan, paket, veren, sektör, ülke, şehir, komisyon satırı ve ayarları, sunum ayarları, teklif tek düzende; sağda yalnız Yayın ve Çeviri.
- Kreatif formu ortak yapıda: tür kartları, ortak alanlar, türe özgü bölüm, canlı önizleme.
- Sunum ayarlarındaki alan önceliği, virgüllü yazı yerine sürüklenen liste oldu.

| Denetim | Sonuç |
|---|---|
| Panel denetimi | 24 sayfa GEÇTİ. nokta ve takvim sayfalarında iki bulgu bilerek kaldı: nokta pimleri yuvarlaktır; takvimde "son güncelleme" sütunu olmaz |
| Mobil denetim | GEÇTİ |
| Uçtan uca: 1440, 1024, 390 ve Safari motoru | dördünde de 177/177 GEÇTİ |
| Sürükle-bırak | sıralar 8/8, görsel üstündeki noktalar 4/4, foto etiketi 2/2: fare, dokunma, klavye |
| Alan kaybı | yok; 26 ekran ilk hâliyle tek tek karşılaştırıldı |

Sürüklenebilenler: temsilciler, paket kalemleri, reklam noktaları (görsel üstünde), foto etiketi işareti, alan önceliği. Takvimde rezervasyon sürüklenmez; canlıda karşılığı yok.

### Diet: bitti (23 ekran)

- 12 sekmeli tek sayfa kopyaları ayrıldı: her ekran yalnız kendi içeriğini taşıyor. Liste sayfaları 628 KB'tan 15-260 KB'a indi.
- Reklam alanları listesi canlıdaki 195 alanla kuruldu (önceden 19 satır vardı).
- Listeler, formlar, kreatif formu ve kurallar Gastro ile aynı düzende. Kreatifte 15 kalıp + klinik koridoru; alan seçimi 195 alan.
- Kurallarda alan önceliği sürüklenen liste oldu; alan bazında dönüş, Gastro'daki gibi satır satır ekleniyor.

| Denetim | Sonuç |
|---|---|
| Panel denetimi | GEÇTİ. Bilerek kalan iki bulgu Gastro ile aynı: yuvarlak nokta pimi, takvimde tarih sütunu |
| Mobil denetim | GEÇTİ |
| Uçtan uca: 1440, 1024, 390 ve Safari motoru | dördünde de 123/123 GEÇTİ |
| Sürükle-bırak | sıralar 2/2, görsel üstündeki noktalar 2/2 |
| Tür değişimi | 17 kalıpta ortak alanların hiçbiri değişmedi (Gastro'da 16 kalıp, aynı sonuç) |
| Alan kaybı | yok |

Gastro takvimi de düzeltildi: dar hücrede "%100" yazısı "%10" gibi kesiliyordu.

### Gourmet: bitti (19 ekran)

`gourmet-admin-v3/moduller/reklam/` altında 15 ekran (performans, rapor ve raporlar hariç), `moduller/site/` altında Kampanyalar, Kampanya formu, Reklam alanları ve Alan formu.

- Listeler ve formlar Gastro ile Diet'teki sırada. Kreatif formu önce türü sorar: Standart, Native, İnteraktif, Rota. İnteraktifte dört seçenek var: düz kart, seçici, öneri aracı, noktalı görsel.
- Reklam alanı listesi canlı katalogdan geliyor (43 alan, ölçüsüyle). Düğmenin hedefi canlıdaki gibi alana göre daralıyor: Standart dış bağlantı, Native mekân, lezzet, etkinlik ya da rehber.
- Canlıda zorunlu olan "hedef içerik" panelde yoktu, eklendi (mekân, lezzet, etkinlik, şehir rehberi, şarj noktası, yakıt istasyonu).
- Noktalı görselde noktalar artık kreatifin kendi görseli üstünde sürükleniyor; masaüstü ve telefon konumu ayrı.
- Sayfa sınırlarında virgülle yazılan öncelik, sürüklenen liste oldu.
- Korunan Gourmet alanları: araç modelleri, Dada Route bölümü (koridor, öncelik, şarj ağı, yakıt markası, araç modeli, menzil eşiği), alkol ve domuz içerik işaretleri, restoran markası, mekân bağı, sponsorluk anlaşmaları.

| Kontrol | Sonuç |
|---|---|
| Davranış testi, 24 sayfa: 1440, 1024 ve 390 px Chromium | GEÇTİ 143/143, üçünde de |
| Aynı test, Safari motoru (iPhone 15) | GEÇTİ 143/143 |
| Sıralama (fare ya da dokunma + klavye) | GEÇTİ 14/14 |
| Nokta sürükleme (fare ya da dokunma + klavye) | GEÇTİ 4/4 |
| Tür değişince ortak bilgi korunuyor (7 kalıp) | GEÇTİ |
| Kural denetimi | Tek bulgu: takvimde "Son güncelleme" sütunu yok; takvim bir liste değil |
| Mobil denetim | GEÇTİ, bulgu yok |

### Fit: bitti (24 ekran)

`fit-admin-v3/moduller/reklam/` altında 21 ekran, `moduller/site/` altında Kampanyalar, Kampanya formu ve Reklam alanı formu.

- Listeler ve formlar öbür üç markadaki sırada. Kreatif formu önce türü sorar: Standart, Native, Creative. Creative altı çeşide ayrılır: kombin noktaları, ayakkabı bulucu, su planlayıcı, ürün vitrini, öncesi/sonrası, öne çıkan salon.
- Çeşitlerde ayrı ayrı yazılan başlık, metin, teklif, düğme ve hedef tek ortak yerde toplandı.
- Salt okunur duran tablolar düzenlenebilir listelere döndü: paket kalemleri, temsilciler, kombin noktaları, sorular, sonuç modelleri, yanıt eşlemesi, ürün kartları, salon görselleri ve bilgileri.
- Kombin noktaları gerçek görselin üstünde sürükleniyor; masaüstü ve telefon konumu ayrı.
- 11 sayfadaki virgüllü öncelik yazısı, sürüklenen liste oldu.
- Canlıda olup panelde olmayan alanlar eklendi. Alan: genişlik, yükseklik, dosya türü, örnek görsel, Boş/Durduruldu/Arşivde durumları. Kampanya: tıklama limiti, Taslak durumu.

| Kontrol | Sonuç |
|---|---|
| Davranış testi, 34 sayfa: 1440, 1024, 390 ve Safari motoru | dördünde de 199/199 GEÇTİ |
| Sıralama (fare ya da dokunma + klavye) | GEÇTİ 26/26 |
| Nokta sürükleme | GEÇTİ 4/4 |
| Tür değişince ortak bilgi korunuyor (8 kalıp) | GEÇTİ |
| Kural denetimi | Tek bulgu: yuvarlak nokta pimleri; bilerek kaldı |
| Mobil denetim | Tek bulgu: önizlemedeki 5 nokta 25 px. Düzenleme sahnesindeki noktalar yeterli büyüklükte |
| Alan kaybı | yok; kilitli üç anahtar (Sponsorlu etiketi, temsilî görsel rozeti, kaydırma okları) artık anahtar değil |

Son tur: ortak kodun son küçük düzeltmesinden (önizleme oranı, fiyat yazımı) sonra dört markanın kreatif formu ile nokta formları yeniden sınandı, 40/40 GEÇTİ. Öbür sayfalar bu düzeltmeden hemen önce tam turdan geçti.

### İkinci tur: canlı kodla yeniden karşılaştırma

- Gastro, Gourmet, Diet kampanya formu: "Paket satırları" bölümü. Her satır ayrı durdurulup devam ettirilir, gerekçe yazılır. Diet'teki sayfa içi betik ortak koda taşındı.
- Gastro kreatif: "Etiket" bölümü. Etiket türü her alanda, "Fotoğrafı doğrulanmış tarif" fırın kutusu dışındaki her alanda görünür, yalnız foto etiketi alanında zorunludur. Canlı koşul: `resources/views/yonetim/reklam/kreatif-form.blade.php` satır 32-33 ve 296-298; kural `app/Http/Requests/Yonetim/Reklam/KreatifKaydetIstegi.php` satır 62, 68, 136-137. Aynı alanın fırın bölümündeki hiç görünmeyen ikinci kopyası kaldırıldı.
- Diet: paket satışına "Noktalar", veren formuna "Arşivdeki temsilciler"; kampanya formunun başlığı "Kampanya Düzenle".
- Gourmet: veren formuna "Arşivdeki temsilciler", arşivdeki verene "Arşivden Çıkar" (Pasif olur), komisyona "Dönemi Kilitle" (onaylı).
- Fit: yedi formda dile göre değişen alanlar tek tek işaretlendi; dil değişince yalnız onlar değişir. Alan formunda genişlik ve yükseklik canlıdaki gibi zorunlu.
- Fit "Nokta Ekle": örnek kayıt 5/5 dolu olduğu için kapalı; bir nokta silinince pencere açılır.
- Taşma: Fit'in üç sayfası ve Gourmet alan haritası 1440, 1280, 1024 ve 390'da sayfayı taşırmıyor. Haritadaki ölçüm kapalı açılır listeden ve köşedeki sıra numarasından geliyor.

| Yeni davranışların testi | Sonuç |
|---|---|
| Durdur/devam, kilitle, arşivden çıkar, fırın koşulu, yedi formda dil, Nokta Ekle | 1440 ve 390'da 22/22 GEÇTİ |
| Açılan pencereler (`pencere.cjs`) | Gastro 27, Diet 11, Gourmet 60 sorunsuz; Fit 20'de tek bulgu yukarıdaki Nokta Ekle |

### Fit alan ve kampanya · yeni kodla karşılaştırma

| Canlı | Panel |
|---|---|
| Alan: genişlik, yükseklik zorunlu | aynı |
| Alan durumu: taslak, aktif, pasif, boş, durduruldu, arşiv | aynı |
| Kampanya tek reklam alanına bağlı | birden çok alan; sunucu işi |
| Hedef adres, görsel, alternatif metin kampanyada | kreatifte; sunucu işi |
| Firma, cihaz, kitle, gösterim ve tıklama limiti, başlangıç, bitiş | aynı |

### Bütün markalarda

- Sağ sütunda Yayın ve Çeviri dışında yalnız kreatif formundaki Önizleme kartı var; bilerek konan istisna.
- Tür değişince gizlenen alanların değeri silinmez; eski türe dönünce yerindedir.
- Takvimde rezervasyon sürüklenmez; canlıda karşılığı yok. Kampanya formundaki rezervasyon ve paket satışı satırları da sürüklenmez: canlıda sıra alanları yok (Gastro'da vardı, kaldırıldı).
- Paket, ülke, şehir ve sektör listeleri dört markada elle sıralanıyor: tutamaçtan fareyle ya da dokunarak sürüklenir, tutamaç seçiliyken ↑/↓ ile taşınır, "Sıra kaydedildi" bildirimi çıkar.

## 5. Kaldırılanlar ve geri konanlar

Kural: hiçbir şey silinmez. Canlıda karşılığı olan her şey geri kondu. Yalnız V2'de olup canlıda olmayanlar geri konmadı, aşağıda listeli.

### Geri konanlar (canlıda var)

- **Kolonlar düğmesi:** Gastro Reklam verenler ve Sektörler; Diet Kampanyalar, Reklam verenler ve Sektörler; Gourmet Kampanyalar, Reklam alanları, Reklam verenler, Sektörler, Kreatifler ve Araç modelleri; Fit Kampanyalar. Canlıda olup listede olmayan kolonlar varsayılan gizli eklendi: Gourmet alanlarda Sayfa ve Nerede, kreatiflerde Kampanya, araç modellerinde Kreatif sayısı.
- **Toplu seçim:** Fit kampanya listesine kutular ve Onayla, Reddet, Durdur, Planla eklendi (öbür üç markada vardı). Canlıda toplu işlem yalnız kampanya listesinde var.
- **Bilgi bölümleri:**
  - Komisyon satırı: Değişiklik günlüğü (Gastro, Diet); Gastro'da "Eklendi" satırının adı canlıdaki gibi "Giren" oldu. Gourmet satır penceresine Sipariş tıklaması geldi.
  - Sektör: Gastro'ya Kullanım bölümü, Diet'e alt sektör satırı. Gourmet sektör penceresine marka ve alt sektör sayısı geldi.
  - Konum: Diet şehir formuna Eşleşme bölümü; Gourmet ülke penceresine "Bu ülkedeki şehirler". Diet ve Gastro Konumlar ekranına IP konum verisi ve "Bu oturumun konumu".
  - Kreatif: Gastro ve Diet formuna Performans bölümü (Gösterim, Tıklama, CTR); Gourmet'te vardı.
  - Kurallar: Diet'e "Kendi önceliği olan alanlar" ve "Kampanya sıklığı" bölümleri (Gastro'da vardı).
  - Araç modeli penceresi: Bu modele bağlı kreatif sayısı.
  - Reklam veren: Gastro ve Gourmet formuna "Arşivden Çıkar" geldi (arşivdeki kayıt `?arsiv=1` ile açılır; Diet'te vardı); Diet formuna Kampanyalar bölümü.
  - Reklam alanı: Diet ve Fit'e "Alan yayına girince ölçüsü değişmez" notu; Fit'e "Kampanyalar" bölümü ve mobil ölçü notu.
- **Uzun açıklamalar:** Canlıdaki uzun açıklamalar Gastro, Diet ve Gourmet'te 84 yerde (i) balonunda. Kısa satır ipucunda kalıyor. Balona basınca ya da Enter ile açılır, dışarı basınca kapanır.
- **Diet Konumlar:** "Bu oturumun konumu" geri geldi.

### Geri konmayanlar (yalnız V2'de vardı, canlıda yok)

- Gourmet: sağ sütundaki "Kayıt Özeti" ve "Sürüm ve İz" kartları.
- Fit: Reklam alanlarındaki "Sayfa bütçeleri" ve "Reklam olmayan sayfalar" kartları (Kurallar ekranında duruyorlar), "Sitede reklamlarla aç" düğmesi; alan ve kampanya dışındaki ekranların özet kartları.
- Kampanya dışındaki listelerde satır seçip toplu aktarma (dışa aktarma üstteki düğmeyle).
- Dosya yolları ve "klon" gibi yazılım sözleri.
- Fit'in canlıda olmayan ekranlarında (kreatif, paket, nokta, sponsorluk, komisyon, takvim) canlıyla karşılaştırma yapılamadı; özet kartlar geri konmadı.

### Duruyor

- Alan formundaki "Sitedeki yer kodu" ve Fit su planlayıcının hesap tablosu.
- Diet: `reklam-konumlar-sehir.html` ile `-sehir-n.html`, `reklam-konumlar-ulke.html` ile `-ulke-n.html` aynı formun Yeni ve Düzenle kopyaları.

### Menü ve şerit (son tur)

- Diet, Gourmet ve Fit'te "Reklam Satışı" grubu, Gastro'daki gibi "Üyeler ve Etkileşim" grubunun önünde. Diet 11, Gourmet 13, Fit 13 satır; adlar sayfa başlıklarıyla aynı. "Reklam ve Sponsorluk", "Reklam Alanları" ve "Reklam Teklifleri" satırları eski yerinde.
- `moduller.json` düzenlendi, menü panelin bütün sayfalarına yeniden yazıldı (Diet 272, Gourmet 185, Fit 193 sayfa). Fit'teki 32 eski menü de yenilendi. Eski menüyle satır satır karşılaştırıldı: satır düşmedi, sıra değişmedi. Tek fark Gourmet'te: gourmet-admin'in 00.24'teki kaydıyla "Partner Başvuruları" yerine "Reklam Teklifleri" geldi.
- Ayrıntı ekranları ilgili satırı etkin gösteriyor (`data-menu-ust`). Sayfa üstündeki "Reklam bölümleri" şeridi üç markada kalktı; Fit'te ayrıca alt bölüm çipleri ve Gourmet'te "Reklam veren kayıtları" şeridi kalktı. Fit'te Arşiv, Reklam verenler başlığında düğme oldu.
- Diet'te alanlar ve kampanyalar ayrı sayfa oldu: yeni `moduller/site/reklam-alanlar.html`. Eski `reklam.html?sekme=dds-site-reklam-0` bağları yeni sayfaya gidiyor.

## 6. Sorular (cevaplandı)

1. Nokta numarası canlıdaki gibi sabit kaldı.
2. Gourmet demo alan kodları canlı kodlara çevrildi: AS-UST → AS-T1, MD-YAN → MD-SB1, MK-NOKTA → MD-PHOTO, AR-DURAK → RT-DURAK. Kurallar ekranında aynı listede iki kez geçen seçenekler (36 adet) teke indi. Kreatif ölçüleri de canlı katalogdan geldi.
3. Paket, ülke, şehir ve sektör elle sıralanıyor (4. bölüm).
4. Çıkarılanlar geri kondu (5. bölüm).
5. Fit reklam sayfalarında üst çubuktaki kişi adları, fit-admin'in "Örnek ..." adlarıyla değişti; e-posta ve baş harf de değişti (24 sayfa).

Cevaplananlar: Gourmet'in dört ekranı, Fit'in canlıda olmayan ekranları ve Gastro'daki fırın alanı kalıyor.

## 7. Sunucu işi gerektirenler

- "Son güncelleme" sütunu: önizleme verisinde tarih yok, "—" görünüyor. Sunucu `updated_at` değerini vermeli.
- Çöp kutusu: canlıda kreatif, nokta, ülke, şehir ve sektör kalıcı siliniyor. Geri alma için yumuşak silme gerekir.
- Sunum ayarlarındaki sürüklenen öncelik listesi: canlıda virgüllü yazı olarak kaydediliyor; aynı değer üretilebilir, kayıt ucu bağlanmalı.
- Fit: ayakkabı bulucunun yanıt eşlemesi ve su planının hesabı site betiğinde sabit. Paneldeki eşleme listesinin siteye yansıması için sunucu ve site bağlantısı gerekir.
- Fit: canlıda kampanya tek reklam alanına bağlı; panelde birden çok alan seçiliyor. Çoklu bağ sunucuda kurulmalı.
- Fit: canlıda kreatif, paket, nokta, sponsorluk, komisyon ve takvim için kayıt yapısı yok; hepsi sunucu işi.
- Fit: gösterim ve tıklama sayaçlarını artıran kod yok; kreatif bazında sayı verilemez.
- Gourmet, Gastro, Diet: paket satırı durdurma ve dönem kilidi önizlemede yalnız ekranı değiştirir; canlıdaki kayıt uçlarına bağlanmalı.

## 8. Son tur testleri (18 Aralık)

| Sınama | Sonuç |
|---|---|
| Dört marka uçtan uca, 1440 / 390 / Safari 390 | Gastro 177, Diet 124, Gourmet 149, Fit 199 adım; üç ortamda da GEÇTİ |
| Yan menü, üç panelde 10'ar rastgele sayfa (6 başka modül, 4 reklam) tıklanarak: grup açık, doğru satır etkin, satır doğru sayfayı açıyor, şerit yok | 1440 150/150, 390 150/150, Safari 1440 150/150 |
| Elle sıralama (12 liste): fare, dokunma, klavye, bildirim | 1440, 390, Safari 390 ve 1440: 16/16 |
| Kolonlar (13 liste) ve Fit toplu Durdur | 1440 13/13 |
| (i) balonları: açılıyor, ekrana ve pencereye sığıyor, üstü örtülmüyor, dışarı basınca kapanıyor | 1440, 390, Safari 390: 57/57 görünen balon; Gourmet satır pencerelerinde 5/5 |
| Pencereler | Gastro 27, Diet 11, Gourmet 59 pencere sorunsuz; Fit 20 pencereden "Nokta Ekle" açılmıyor: liste 5/5 dolu, beklenen |
| Kural denetimi | Yalnız takvimlerde G82 (son güncelleme); kırık bağlantı 0, çift kimlik 0 |

- Diet paket formunda Safari'deki dokunarak sıralama sınaması, başka sınamalar aynı anda koşarken 8 denemede 3 kez kaldı; tek başına koşunca 10/10 ve tam Diet koşusu 124/124 geçti. Zamanlamaya bağlı, işlevde sorun görülmedi.
- Gourmet sayfaları başka ajanın kaydından sonra yeniden yazıldı; Gourmet menüsünde "Reklam Teklifleri" onun kaydındaki yerinde.

## 9. Ad temizliği ve sayaç (18 Aralık, gece)

- Gastro teklifleri:
  - Bir kişi adı → "Mete Örnek" (satır, `data-ara`, ayrıntı, e-posta `mete.ornek@…`).
  - Öbür gönderenler: Can Erdem → Cem Örnek, Elif Sarı → Ela Örnek, Zeynep Kaya → Zerrin Örnek.
  - Telefon `+90 500 000 00 04`. 500 ön eki hiçbir operatöre verilmemiş.
- Temsilciler:
  - Gastro veren: Örnek Temsilci 1–3.
  - Gastro kampanya ve önizleme verisi: Örnek Temsilci 4.
  - Gourmet veren: Örnek Temsilci 1–2.
  - Telefonlar `+90 500 000 00 0N`.
- Üst çubuk: Gastro, Diet ve Gourmet reklam sayfalarında "Örnek Yönetici 1", `ornek.yonetici1@…`, ÖY. Gastro bildirimlerinde "Örnek Şef 1" ve "Örnek Üye 1". Rapor sayfalarıyla aynı.
- Fit salon adresi "Örnek Cd., Örnek Mah. No:1 Kadıköy" oldu. Diet temsilci ipucu "Örn. Ad Soyad" oldu.
- 70 dosya değişti. Yedek: `/private/tmp/claude-501/s/819505443184/scratchpad/reklam/yedek5.tgz`.
- Dokunulmayan: rapor ve performans sayfaları (rapor ajanı zaten temizlemiş) ve Gourmet `site/reklam-teklifi.html` (gourmet-admin'in sayfası; bulgular ona iletildi).
- Gourmet menüsü: "Reklam Teklifleri" satırına `pl-cnt` 3 sayacı geldi (185/185 sayfa). Sayaç `veri/panel.json > rozetler`'den, satırdaki `rozet` anahtarıyla okunuyor.

## 10. Fit tam testinde kalanlar (fit-admin'in e2e.cjs aracı, reklam sayfaları)

Önce Chromium 393/405, WebKit 390/404. Sonra Chromium 404/405, WebKit 401/404. Telefon aracında bulgu yok.
- **Durum karşılığı (10), düzeltildi.** "Hepsi" sayaçları (kreatifler, takvim, verenler, yerleşimler, site/reklam) ve verenlerdeki 0 sayılı Pasif ve Arşivde sayaçları süzgeç düğmesiydi; listede o durumda satır yok. Bu sayaçlar Fit'teki gibi süzmeyen `div.kpi-card` oldu. Sekmeler yerinde duruyor.
- **Arama, takvim (1), düzeltildi.** Satır başlığı ("MACFit · SL-T1") aranabilir metinde birebir geçmiyordu. 15 satırda başlık `data-ara`nın başına eklendi.
- **Arama, raporlar.html (1), kaldı.** Bu sayfa rapor ajanının; ona dokunulmadı.
- **WebKit kaydetme, defter-satiri (2), test kaynaklı.** Test ilk metin alanına " a" yazıyor; bu alan para alanı (`data-para`, Brüt satış). WebKit'te odaklanınca alanın tamamı seçili geliyor, harf süzülüyor ve alan boşalıyor. Zorunlu alan boşalınca Kaydet pasif oluyor. Gerçek kullanımda sorun yok: alanın sonuna tıklayıp rakam yazınca değer kalıyor ve Kaydet "Satır güncellendi" diyor. Testin seçicisi `[data-para]` alanlarını atlamalı.
- **Telefon aracı, kreatif.html (5 küçük dokunma), düzeltildi.** Önizleme sahnesi 390 px'te 0,83'e küçülüyor; ürün noktaları ekranda 25 px kalıyordu. `reklam.js` ölçeği `--rk-k` olarak veriyor. `reklam.css` dokunmatik ekranda noktayı bu ölçeğe göre büyütüyor, nokta ekranda 30 px oluyor. Dört panele dağıtıldı.
- Yedek: `/private/tmp/claude-501/s/819505443184/scratchpad/reklam/yedek6.tgz`.
- Not: `durum-fit-admin-v3.md` 218. satırdaki "reklam sayfalarında eski menü" notu eski kaldı. 24 Fit reklam sayfasında Sistem Bildirimleri satırı var, Sözlük Kategorileri satırı yok.

## 11. Yeni tam test ve dört marka karşılaştırması (18 Aralık, öğlen)

Araçlar: `node docs/v3/test-reklam.cjs [gastro|diet|gourmet|fit|hepsi] [1440|390|iphone|hepsi] [sayfa parçası]` (`AYRINTI=1` geçenleri de yazar) ve `node docs/v3/test-reklam-yapi.cjs`. Performans, rapor ve Gourmet `site/reklam-teklifi.html` kapsam dışı.

| Marka | 1440 Chromium | 390 Chromium (dokunmatik) | iPhone 15 WebKit |
|---|---|---|---|
| Gastro | 338/338 | 338/338 | 337/338 |
| Diet | 321/321 | 321/321 | 321/321 |
| Gourmet | 275/275 | 275/275 | 275/275 |
| Fit | 329/329 | 329/329 | 326/329 |

WebKit'te kalan 4 satırın hepsi aynı tarayıcı bildirimi: "ResizeObserver loop completed with undelivered notifications" (Gastro `site/reklam.html`; Fit `kreatif`, `kreatifler`, `sponsorluk-form`). Bu sayfalardaki işlev adımları geçti. Sayfaların ikisi `reklam.js` yüklemiyor, kaynak çekirdekte; `istek-reklam.md` madde 14.

Yapı karşılaştırması: 18 ekran türünde başlık, sekme, kaydet düğmesi, ortak bölüm, kolon ve düğme sırası. 494 geçti, 10 bilinçli fark, 0 kaldı. Kural denetimi: yalnız üç takvimde G82 ve kapsam dışı `reklam-teklifi.html`de G31. Mobil denetim: yalnız Gourmet alan haritasındaki köşe numarası (tasarım gereği). Pencere denetimi: 117 pencereden 116'sı açıldı; Fit "Nokta Ekle" liste 5/5 dolu olduğu için açılmıyor.

### Düzeltilenler

- **Diet Reklam Alanları:** canlının varsayılan görünümü olan "Sayfaya göre" ekranı panelde yoktu. Gastro'daki yapıyla eklendi: sayaçlar, Konum, Dönem, Veri, Sayfa ve Cihaz süzgeçleri, alan paneli. Sayfa görüntüsü yok, alanlar listeleniyor. Panelde fiyatlar "—"; alan formundaki fiyatlar da boş.
- **Diet Rezervasyon Takvimi:** 195 alandan 40'ı vardı, hepsi eklendi; satışta olmayanlar "Kapalı". Sayfa süzgeci 51 sayfa. Görünen satır adı artık aranıyor.
- **Diet kampanya formu:** rezervasyon penceresindeki alan seçimine eksik 48 satıştaki alan eklendi.
- **Diet Reklam Noktası:** yüklenen görsel sahneye gelmiyordu, betik eski alan sınıfını arıyordu. Sahne öbür markalardaki gibi Masaüstü ve Mobil yan yana.
- **Zorunlu yıldızı:** 37 sayfada 171 zorunlu alanın etiketinde yıldız yoktu.
- **Gourmet Reklam Verenler:** "Reklam veren" sayacı tıklanınca liste boşalıyordu; süzmeyen karta çevrildi.
- **Gastro:** Reklam Alanları ve kampanya formunda yan menüde yanlış satır etkindi. Kampanya formunda uyarılar yeşil onay simgesiyle çıkıyordu; satılmış paket kendi kampanyasıyla çakışıyor görünüyordu.
- **Yeni kampanya (Gastro, Diet):** kaydedilmemiş kampanyada Onayla ve Reddet görünmüyor.
- **Sıra ve ad:** Gastro kampanya (Rezervasyonlar önce) ve başlıklar ("Kampanya Düzenle", "Reklam Alanı Düzenle"), Diet veren (Rapor e-postası Temsilciler sekmesinde), Fit alan (Kampanyalar, Kreatifler), Gourmet veren ("Kampanyalar").

### Bilinçli farklar

- Fit: harita, alan fiyatı ve rezervasyon canlıda yok. Kampanyada "Reklam alanları" ve "Onay" sekmeleri var.
- Diet: Sektörler ayrı sayfa; Reklam Verenler sayfasının sekme satırında ona giden bağlantı var.
- Sponsorlar: kanal markaları listesi dört markada da bu sayfada (madde 62). Gourmet ve Fit'te aynı sayfada "İş birlikleri" sekmesi de var, ikinci sekmenin adı Gourmet'te "Kanal markaları", Fit'te "Satış ortakları". Diet'te iş birlikleri ayrı sayfada (`site/sponsorluklar.html`), Gastro'da iş birliği ekranı yok.
- Fit takvimde Takvim ve Liste sekmeleri var, çünkü kampanya listesi yalnız Fit'te.
- Yapı testi, 18 Aralık akşam: 520 geçti, 8 bilinçli fark, 0 kaldı. Diet Komisyon Defteri ve Sektörler teste eklendi.
- Kayıtlı kreatif açılınca reklam alanı, tür ve kalıp kartı listedeki satırın alan koduna göre seçili gelir (`ortak-v3/js/reklam-marka.js`). Alanın kalıbına uyan kart yoksa "Alana göre" seçilidir.

### Açık

- Gastro paket formunda "Çöpe Taşı" yok, öbür üç markada var. Diet canlı kodunda paket silme var; Gastro canlı kodu bu makinede bulunamadığı için eklenmedi.
- Diet kampanya listesinde "Yerleşim" süzgecinin tek seçeneği hiçbir satırla eşleşmiyor: örnek kampanyaların yerleşimi boş. Süzgeç canlıda var, kaldırılmadı.
- Diet'te bir alanın iki adı var: listede "Menü · Haftanın sağlıklı tarifi", takvimde "Menü · Haftanın sponsoru". Aynı alan sayıldı; doğru ad canlıdan seçilmeli.
- Yedek (bu turdan önce): `/private/tmp/claude-501/s/819505443184/scratchpad/reklam/yedek-bas.tgz`.

## Revizyon 36

| Madde | Ne yapıldı | Durum |
|---|---|---|
| 54b | Reklam listelerinde göz = bilgi penceresi, kalem = düzenleme sayfası; pencerede alt "Kapat" yok. Gourmet'te altı kayıt türü kendi sayfasına taşındı | geçti |
| 54c | Kreatifte Marka: aramalı, reklam verenin markaları önce, "X ekle" | geçti |
| 54d | Logo, amblem, renk ve zemin markadan; "Yalnız bu kreatif" / "Markayı da güncelle" ve etkilenen kreatif sayısı | geçti |
| 54e | Takvim süzgeci başlık hizasından başlar | geçti |
| 54f | Reklam alanları standart liste, satır sonunda göz ve kalem | geçti |

- Ortak kod: `ortak-v3/js/reklam-marka.js`, `ortak-v3/css/reklam-marka.css`. Marka verisi: her panelde `veri/reklam-markalar.js`; Gourmet kayıtları `veri/reklam-kayitlar.js`.
- Gastro ve Diet teklif listelerinde göz, talepler penceresini açar; kalem yok (talepler ajanının değişikliği).
- Gourmet alan haritasında Boş mavi, Dolu yeşil; öbür markalarla aynı.
- Test: `node docs/v3/test-reklam-54.cjs` 1440, 390 ve WebKit iPhone 15'te 160 + 97 kontrol, kalan yok. `test-reklam.cjs` gizlenen öğelere ve yeni listelere göre güncellendi; yeni Önizleme ekranına göre henüz güncellenmedi.
- 57, 58, 59 ve 60(4) bitti (18.12.2026). Testler: test-reklam-form.cjs, test-reklam-pencere.cjs, test-reklam-kreatifler.cjs, test-reklam-54.cjs. Açık: pencere altı "Kapat" kararı, boş görsel kutusunun düğme hizası, kayit-uret.py (kreatif-nokta ve Gourmet'in beş yeni sayfası); Fit Sunum Ayarları açıklama balonu taşıyordu (son tam testte kalmadı).
- 85/3 program onayı bitti (18.12.2026, Fit ve Diet). Kod: iki panelde `cekirdek/js/program-onay.js` ve `cekirdek/css/program-onay.css` (aynı dosya); program listesi, program formu ve Roller ve Yetki sayfalarında `bilesen.js`'ten önce yüklenir. Fit haftalık planını `programForm.gunleriYaz` doldurur. Kararların geçmişi ve yetkili roller `dadaProgramOnay:<marka>` kaydında. Diet'te hazır yayındaki planların önceki hâlini diyetisyen formu yazıyor; fark görünüyor.
- 85/3 ekleri (18.12.2026): menü rozeti her admin sayfasında (iki panelde cekirdek/js/erken.js sonu program-onay.js yükler); listede Antrenör/Diyetisyen süzgeci; uzmanın programı ?id= ile açılınca da kaynak satırı; kapak eski → yeni (onayliKapak, onayda silinir); Fit bildirim alanları; Diyetisyen Profili adı birebir eşleşen kaydı açar, yoksa listeyi.
- 85/3 · Diet bildirim alanları onay ekranında: admin formunda karşılığı olmadığı için okunur Bildirim sekmesi; değişince farkta da yazar (18.12.2026).
