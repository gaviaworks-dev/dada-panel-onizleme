# Dada mobil kökleri (2. tur, 16 Aralık 2026)

Bu turda alternatifler kaldırıldı. Her kök için yalnız seçilen sürüm var; dört marka yan yana (Fit, Gastro, Gourmet, Diyet).
"Mevcut hâl" bölümleri gerçek görüntülerden oluşuyor: iOS Simulator çekimi, projedeki golden dosyası ya da HTML prototip.
Köklerin ölçüleri simülatör görüntülerinden alındı (390×844).

Kurallar:
- Köşeler: etiket 6, buton 10, kart 14, avatar 10 px. Sayfa kâğıdının üst köşesi 24 olarak kaldı.
- Yazı Gilroy 500/800, ikonlar Font Awesome 6.5.2.

## Kararlar

| Konu | Karar |
|---|---|
| Splash | Onaylı. Kolaj sol alttan çapraz giriyor. Görünüm simülatör karesine uyduruldu: koyu zemin, −4° üç sütunlu kolaj, %55 örtü, ortada küçük beyaz logo, altta 4 px marka çizgisi. |
| Side menü | Sağdan açılıyor. Gerçek çekmece birebir uygulandı. Dörtlü kısayol kartı ve "Dada ailesi" bloğu kaldırıldı. |
| Diyet onboarding | 4 adım: Hedef, Beslenme tarzı, Alerji ve uzak durdukların, Öğün ritmi; ardından bildirim. Kalan sorular silinmedi, ilk kullanımda soruluyor. Yalnız tasarım; mobil API'ye dokunulmadı. |
| Gourmet "Lezzet Rehberleri" | Çıkarıldı (uygulamada yok: `sehirRehberleriAcik=false`). L2 ve D2'de Gourmet'in karşılığı yok. |
| Avatar | 10 px köşeli kare |
| Fit ana sayfa | "Bugün" paneli onaylı. Diyet'in Bugün iskeleti kullanıldı; halkada antrenman hazırlık skoru var. |

## Liste ve detay kuralları (20 Aralık 2026)

Kullanıcı isteği: Fit, Gourmet ve Diyet ile tutarlı olacak. Ortak kök gerçek uygulama ekranlarına göre düzeltildi; dört markada aynı.
- **Mekân/salon kartı:** 4:5 fotoğraf, kategori etiketi, kaydet (kayıtlı ve kayıtsız hâli ayrı); altında ad ve tek bilgi satırı (puan · yer · fiyat · açık/kapalı).
- **Kişi kartı:** avatar 56, fiyat sağda, müsaitlik konum satırında, iki düğme (Profil ve seçili/Paket seç).
- **Detay:** alt çubuktaki yorum sayısı üstteki sayıyla aynı; ilk ikon "ziyaret ettim".
- **Ölçüler:** yan boşluk 20, bulucu ikonu 44, konum düğmesi 32. Liste telefonun içinde kayar (`data-kaydir` kaymış hâli açar).
- Fit liste ve detayında reklam alanı yok.

## Kökler

| Kök | Kaynak (gerçek ekran) | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|---|
| Splash | Ortak kolaj (dört uygulamada aynı) | ortak | ortak | ortak | ortak |
| Onboarding | Gourmet/Gastro: vitrin → 4 tercih adımı → bildirim izni | Hedefin · Seviyen · Ekipman ve ortam · Kısıtların | Damak zevkin · Beslenme · Beceri seviyen · İlgi alanların | Damak zevkin · Beslenme · Fiyat aralığın · Mekân tarzın | Hedefin · Beslenme tarzın · Alerji ve uzak durdukların · Öğün ritmin |
| Side menü | Gastro 1.0.1 `app_drawer` kalıbı (`gm_drawer`, `dd_drawer` aynı) | fit-shell.js maddeleri | birebir | birebir | birebir |
| Ana sayfa | Markaya özel | Bugün (Diyet iskeleti) | gerçek ekran | gerçek ekran | gerçek ekran |
| L1 liste | Gourmet Mekânlar | Spor Salonları | Tarifler | Mekânlar | Programlar |
| L2 liste | Diyet Diyetisyenler | Antrenörler | Şefler | — | Diyetisyenler |
| D1 detay | Gourmet mekân detayı | Salon | Tarif | Mekân | Program |
| D2 detay | Diyet uzman profili | Antrenör (Mesaj yerine Paylaş) | Şef | — | Diyetisyen |

## Side menü blok sırası (dört markada aynı)

1. Başlık: renkli logo ve kapat (44).
2. Kullanıcı kartı (gri, margin 8, padding 16/12):
   - Misafir: "Merhaba", marka metni, Giriş Yap / Üye Ol.
   - Üye: avatar 40, ad, seviye/hedef satırı, "Profilim ›".
3. Kısayol şeridi: tek satır, yatay kayıyor, son karo kesik. Her karoda ikon üstte, etiket altta.
4. Gezinme bloğu 1: başlıksız gri blok, 1 px ayraç, satır 48.
5. Gezinme bloğu 2: Hesabım▾ · Pro · Görüş Bildir.
   - Diyet'te iOS'ta satın alma kapalı olduğu için Pro satırı yok.
6. Vurgu bloğu (renk tonunda): Gourmet'te Mekân Öner / Etkinlik Öner / İşletmeni Ekle, Diyet'te Diyetisyen Ol. Gastro ve Fit'te yok.
7. Alt bilgi: Dil, (yalnız Gastro'da) sosyal satır, yatay kayan yasal bağlantılar.

Marka başına kısayollar:

| Marka | Kısayollar |
|---|---|
| Fit | Programlarım · Challengelarım · İlerlemem · Enerji Defterim |
| Gastro | Tariflerim · Alışveriş Listem · Kilerim · Kaydettiklerim |
| Gourmet | Rotalarım · Rezervasyonlarım · Favorilerim · Dada Puan |
| Diyet | Beslenme Planım · Sağlık Dosyam · Alışveriş Listem · Kaydettiklerim |

## Diyet: 13 adımdan 4 adıma

| Yeni yer | Adım | Mevcut adım |
|---|---|---|
| 1/4 | Hedefin | hedef |
| 2/4 | Beslenme tarzın | beslenme |
| 3/4 | Alerji ve uzak durdukların | alerjen (+ kvkk: açık rıza bu adımın altında kalır, hukuk kontrolü gerekir) |
| 4/4 | Öğün ritmin | ritim |
| Sonra | Bildirim izni | bildirim |
| İlk kullanım | Cinsiyet, yaş, boy, kilo | Kalori halkası ilk hesaplanırken "Profilini tamamla" kartında |
| İlk kullanım | Tempo, aktivite | İlk program seçiminde |
| İlk kullanım | Sağlık | Sağlık Dosyam ilk açıldığında |
| İlk kullanım | Sonuç | Bugün'deki ilk karşılama kartı |

## Kaynaklar arası farklar (Flutter kodu, simülatör ve HTML)

- **Diyet karşılama:**
  - HTML: "Dengeni birlikte kuralım" + Apple / Google / E-posta.
  - Flutter: "Bugün" vitrini + Atla / Hesap oluştur.
- **Diyet hedef seçenekleri:** HTML ve Flutter'da farklı.
- **Diyet çekmece, "Diyetisyen Ol":** kodda ve simülatörde var; HTML'de ve 16 Kasım golden'ında yok.
- **Diyet çekmece, "Dada Diet Pro":** HTML'de var; iOS simülatöründe yok, çünkü satın alma kapalı.
- **Diyet açılış:** iOS yerel açılış ekranı yeşil zeminli ve iki satır logolu; HTML'de bu ekran yok.
- **Gastro çekmece:**
  - Kod (1.0.1): akordeon gruplar (Gastro TV, Mutfak Asistanı, Mutfak Sırları).
  - HTML V4: düz liste (Videolar, Ne Pişirsem?, Dolapta Ne Var?, Tabaktan Tarif).
  - Golden 41: eski kısayollar (Kaydettiklerim · Tariflerim · Bildirimler).
- **Gastro simülatör:**
  - Çekmece kodla birebir: Mutfak Meraklısı; misafirde Giriş Yap / Kayıt Ol.
  - Karşılama ve bildirim izni aynı iskelette.
  - İçerik ekranları (ana, tarifler, tarif, şefler, şef, tercihler) yerel API istediği için "Bağlantı yok" ya da "Bir şeyler ters gitti" verdi. Bu ekranlarda golden kullanıldı.
- **Gourmet:** kod, simülatör ve HTML tutarlı (yalnız mock adlar farklı).
