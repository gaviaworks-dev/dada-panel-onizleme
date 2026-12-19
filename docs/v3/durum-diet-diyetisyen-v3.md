# Durum · diet-diyetisyen-v3

Son yazım: 18.12.2026. Durum sözleri: **üretildi** = V3 kalıbında yazıldı, denetimden geçti; **bakıldı** = 1440 ve Safari motoru görüntüsüne bakıldı; **bitti** = V2 ve canlı alan karşılaştırması, mobil ölçüm ve uçtan uca test de tamam.

## Modüller
| Modül | Ekranlar | Durum |
|---|---|---|
| Genel Bakış | index, istatistik, canli-genel, canli-rapor | **bitti** |
| Danışanlar | talepler, index, danisan, sohbet, check-in, ogun-fotograflari, ogun-fotografi, notlar, not, hazir-yanitlar, hazir-yanit, canli-liste, canli-danisan, canli-mesaj | **bitti** |
| Takvim | index, musaitlik, randevular, randevu, kapali-gunler, kapali-gun, kurallar, canli-takvim, canli-musaitlik, canli-gorusme | **bitti** |
| Beslenme Planları | index, sablon, atamalar, atama, besinler, canli-planlar, canli-plan | **bitti** |
| Hizmet ve Kazanç | index, hizmet, satislar, satis, kazanc, odeme-bilgileri, banka-hesabi, belgeler, kuponlar, kupon, canli-paketler, canli-paket, canli-kazanc | **bitti** |
| Profil ve Vitrin | index, bolgeler, bolge, gorseller, sertifikalar, sertifika, degerlendirmeler, degerlendirme, yayin, canli-profil | **bitti** |
| Destek | index, talep, sss | **bitti** |
| Hesap | profil, bildirim-tercihleri, hareketler, oturumlar, bildirimler, giriş ve hata ekranları (13), canli-hesap, canli-bildirim | **bitti** |

## Denetim
Başlangıç (83 sayfa): G31-çok-satır 26 · G31-uzun 25 · G25 24 · G20 20 · G82 19 · Ortak2 13 · isteğe-bağlı 9 · G57 7 · G17 6 · G32 5 · G31-sayı 4 · G33 3 · G86@390 2 · yuvarlak düğme 1 · G86 1 · G9-G72 1 sayfa.

Şimdi: 1 sayfa, 1 bulgu. `program/besinler.html` G82 (son güncelleme yok): kütüphane diyetisyene salt okunur, V2'de ve canlı ekranda tarih verisi yok; tarih uydurulmadı.

## Uçtan uca test (17.12.2026, kapanış turu; güncel çekirdekle)
| Koşu | Geçti | Kaldı |
|---|---|---|
| Chromium 1440 | 212 | 0 |
| Chromium 390 | 212 | 0 |
| WebKit (iPhone 15) 390 | 212 | 0 |

Kapsam: 23 listede arama, 21 listede durum sekmesi, 26 listede dışa aktarma; 28 düzenleme ekranında temiz açılış, değişince uyarı ve kaydetme; yeni kayıtta zorunlu alan; süzgeç; Kolonlar ve kart görünümü; hafta ve gün geçişi; boş saatten randevu; onay kuyruğu; iptal nedeni; hızlı kural; günü kopyala; kapalı tarih; ölçüm ve tahlil ekleme; mesaj yazma, düzenleme, silme; hızlı not; kalem silme; görsel kırpma; blok sıralama; ödeme talebi. İkinci turda eklenenler: destekte yanıt, kapatma ve yanıtla yeniden açma; şifre kuralı (üç ekran); paket yayınının iki kipi; satılmış paketin silinmemesi; kazanç hareketleri; davet satırı; klinik not ve takibi bitirme; sonuç bekleyen randevu; olay başına bildirim; plan istatistiği. Kapanış turunda eklenenler: giriş, doğrulama, şifremi unuttum ve yeni şifre adımları; hata ve bilgi ekranlarının düğmeleri; menüden çıkış; diğer oturumları kapatma; satış detayında belge ve iade talebi; görsel ekleme, kırpma, kapak, kaldırma; tanıtım videosu; profili duraklatma; sık sorulanlar; canli-rapor sekmeleri ve indirme; belge ekleme.

83 sayfanın tamamı üç koşuda açıldı (249 açılış): sayfa hatası, yatay taşma ve kırık bağlantı 0. Mobil ölçüm (Safari ve Chrome): bulgu 0. `pencere.cjs`: 6 sayfa, 10 pencere, sorun 0.

Testte yakalanıp düzeltilenler: giriş ekranları biçimi bozuk e-postayı ve eksik haneli kodu kabul ediyordu; "Kodu yeniden gönder", belge İndir ve "Görüşmeyi Başlat" düğmeleri hiçbir geri bildirim vermiyordu; diğer oturumlar kapatılınca öbür cihaz "Açık" kalıyordu; profil duraklatılınca sayaç "Yayında" diyordu; satış detayından açılan iade talebinde konu boş geliyordu; telefonda üst üste üç bildirim düğmeleri örtüyordu; satılmış pakette Sil düğmesi uyarının yanında onay penceresini de açıyordu; plan listesinde "Taslağı sil" ve "Arşivden al" her satırda görünüyordu; silme onayında "silinsin mı?" yazıyordu; ölçüm ve belge ekleme penceresi açılmıyordu; müsaitlik değişince kaydet uyarısı gelmiyordu; hesap ayarlarında bildirim anahtarları görünmüyordu; sohbette iki ayrı mesaj menüsü açılıyordu.

Denenmeyen: gerçek telefon ve ekran okuyucu. Önizlemede sunucu yok; kayıtlar ekranda sonuçlanır, sayfa yenilenince eski hâline döner. İstatistikte dönem seçimi sayaç, grafik ve tabloyu değiştirir (bkz. Dönem verisi).

## Akış denetimi (18.12.2026, yayın öncesi son tur)
Bir diyetisyenin günü on akışta, sayfalar arasında gezilerek denendi (`akis.cjs`); ayrıca bütün iç bağlantılar (3.813) ve `?id=` ile açılan 111 kayıt ekranı tek tek açılıp satırdaki adla karşılaştırıldı (`bag.cjs`), 83 sayfadaki her düğme tıklanıp sessiz kalan ve iki bildirim veren arandı (`sessiz.cjs`).

| Akış | Bulunan | Düzelen |
|---|---|---|
| Giriş + kod → Genel Bakış | Kod ekranına hiçbir yerden gidilmiyordu (V2'deki "Prototip ekranları" satırı önceki turda kaldırılmıştı) | Satır "Önizleme ekranları" adıyla geri geldi; giriş Genel Bakış'a, kod ekranı oradan |
| Talep → danışan | Gizem Yalçın hem bekleyen talep hem 10.12'den beri danışan; mesajı "talebimi gönderdim" | Bekleyen talep Alp Doğru'nun (canlı örnek tohumundaki ad); Gizem geçmiş taleplerde "Kabul edildi", mesajı "paketimi aldım"; üst çubuk bildirimi 71 sayfada ve `veri/panel.json`'da |
| Danışan kartı | Listede hangi danışana basılırsa basılsın Melis Karaca'nın kartı açılıyordu; aynısı randevu, atama, satış, not, öğün fotoğrafı, değerlendirme, paket, şablon, belge, bölge, kupon, banka hesabı, destek talebi ve kapalı günde | `genel-bakis/kayit-sec.js`: sayfadaki kayıt verisi (liste satırlarından türetilir) `?id=` ile seçilir; başlık, alanlar, özet, alt tablolar o kaydın. Bilinmeyen değer boş ya da "—" |
| Ölçüm | Başka danışanın kartında "Ölçüm Ekle" çalışmıyordu (örnek satır yoktu) | Ölçüm tablosuna boş hâl ve örnek satır şablonu |
| Plan | Şablon listesindeki "Danışana ata" şablonu taşımıyordu; karttan "Plan Ata" danışanı boş açıyordu | `?sablon=` şablonu ve plan adını, `?danisan=` danışanı seçili getirir (kart, randevu, sohbet, satır menüsü) |
| Öğün fotoğrafı, check-in | Bildirim ve iş listesi fotoğraf listesine gidiyordu; bildirim saati (08.45) yükleme saatiyle (11.12 21.40) tutmuyordu | Doğrudan fotoğrafa gider; saat "Dün" |
| Randevu | Genel Bakış'ta Gizem 12.12'de "bugünkü görüşme", takvimde 17.12 "Onay bekliyor"; randevu ekranında onaylama yoktu; ertele, iptal ve sonuç ekrandaki durumu değiştirmiyordu; geçmiş randevuda "Görüşmeyi Başlat" | Bugün 2 görüşme; onay İş Listesi'nde ve randevu ekranında "Onayla"; işlemler "Randevu durumu"nu günceller; biten ve yüz yüze randevuda başlatma, ertele, iptal görünmez |
| Mesaj | Sohbetteki "Danışan Kaydı" ve "Randevu Planla" her kişide Melis'e gidiyordu; Burak Çelik ve Selin Koç'un "Mesaj yaz"ı Tuna'yı açıyordu | Bağlantılar açık sohbetin kişisine gider; iki danışana boş sohbet |
| Paket → satış → hakediş | "Bu ay satış 7" (listede 3); hizmet detayında "Bu ay satış 3" (2); bağlantılar `online-program`, `tek-seans` gibi olmayan kayıtlara gidiyordu; satılmamış Tanışma Görüşmesi silinemiyordu | 3 satış, 17.400 ₺, net 15.660 ₺; bağlantılar düzeldi; satılmamış paket onayla silinir |
| Profil, belge, yayın | İlk yardım uyarısı belge listesine gidiyordu; "Online Plan · Yeni paket" satılmış pakete "yeni" diyordu | Doğrudan belgeye; "Paket güncellemesi" |
| Destek | Çözülmüş talep açınca "Hakediş ödemem…" yazışması ve "Talebi Kapat" geliyordu | Talebin kendi konusu, tarihi; kapalı hâlde "Yanıtla ve Yeniden Aç" |

Sayılar ve tarihler: bugünkü görüşme 3 → 2; plan şablonu atamaları 9 → 8 (süren 4); ertelenen 3 → 2, tamamlanan 34 → 31 (istatistikle aynı, son 30 gün); istatistikte planlanan 8 → 9; Temmuz ve Ağustos randevusu kazançla aynı (24 ve 22); talep kabul "14 talebin 11'i" (%79) → "17 talebin 14'ü" (%82); haftalık enerji 7,4 → 7,2; 2 yıldız %2 → %3; kullanılmamış randevu tutarı 6.750 → 18.101,25 ₺ (kalan haklar × randevu başı net); YENIYIL15 başlangıcı 15.12 → 01.12 (3 kullanım vardı); paket ve hesap hareketinde bugünden sonraki saat (12.12 10.13) → 11.12; Tuna'nın ertelemesi randevudan sonra kaydedilmişti → 08.12; plan atandı hareketi Gizem'in planı; Tuna'nın hedefi "Sağlıklı kilo alma" iken −6,2 kg ve "Üç ayda 6 kilo verdim" (6 haftalık danışan) → "Kilo yönetimi", "Altı haftada"; canli-profil ve canli-hesap'ta diyetisyenin adı "Melis Karaca" (danışan adı) → Selin Aksoy. Notları olan görüşmeler randevu listesine eklendi (Melis 07.12, Tuna 07.12, Ceren 08.12, Can 02.12); "Son görüşme" ve kazanç hareketleri bunlara göre.

Kişisel veri: canlıdan gelen "Yasin", "Ekip" davetleri ve `y***`, `b***`, `s***@gmail.com` → "Örnek Danışan", `o***@ornek.com` (data-*, aria, title, arama metni ve onay JSON'u dâhil); canli-genel "S*** A***" → "Örnek Danışan"; hesap menüsünde 71 sayfada "Selin Aydemir / selin.aydemir@…" → Selin Aksoy; "Prototip rol değiştirici" → "Önizleme rol değiştirici"; yorum notlarında "Yasin Bey" → "ekip" (`yazi.css`). Ayşe, Zeynep, Mert, Elif, "Hoş geldin Can" ve "Beyar" panelde bulunmadı.

Kalan (düzeltilmedi, not): canli- ekranları canlının kendi örnek dünyası (Kaan Erdem, Dada Üye…); menü ekranlarıyla sayı eşlemesi yapılmadı (kayıt bağlantıları son turda düzeldi). Listede olmayan kayıtların içeriği (şablon kalemleri, plan kalemleri) bütün kayıtlarda aynı örnek; ad, süre, kalori ve durum kayda göre değişir. Önizlemede kabul edilen talep danışan listesine eklenmez, sayfa yenilenince her şey eski hâline döner.

## Son tur (18.12.2026, öğle)
Önceki ajanın girişten koda geçiş ve `?sablon=` işi sayfalarda yerindeydi; kaybolan testler kaydından geri kuruldu ve tek dosyada toplandı: `docs/v3/test-diet-diyetisyen-v3.cjs` (bölümler: akis, bag, sessiz, ekran; bölüm yazılmazsa hepsi).

Giriş düğmesi Genel Bakış'a gider; kod ekranına "Önizleme ekranları: Yeni cihaz (kod)" satırından geçilir (kod yalnız yeni cihazda sorulur; V2 ve öbür panellerle aynı).

Bulunup düzelenler:
- canli- ekranlarında her satır aynı kaydı açıyordu (12 görüşme, 5 danışan, 4 plan, 2 paket; bildirimler ve genel bakış bağlantıları da). Hepsi `?id=` ile kendi kaydını açar; canli-plan ve canli-mesaj danışanı seçili getirir. canli-danisan'da Kaan Erdem'in altında duran Melis Karaca ölçümleri kaldırıldı (liste "ölçüm yok" diyordu).
- Üst çubuk bildirimleri (71 sayfa) genel listeye gidiyordu: mesaj Tuna'nın sohbetine, öğün fotoğrafı o fotoğrafa, değerlendirme Deniz'in yorumuna gider.
- Check-in işi (Genel Bakış, danışan listesi, danışan kartı) `check-in.html?yanitla=ceren-duman` ile yanıt penceresini açar. "Sonucu beklenen görüşme" listeyi o durumda açar.
- Satırdan açılan pencerenin kime ait olduğu yazmıyordu: "Check-in yanıtı · Ceren Duman", "Randevuyu ertele · 12.12.2026 08.00". "Paket öner" penceresinde danışan seçili gelmiyordu; geliyor.
- Telefonda ölçümü olmayan danışana ölçüm eklenince kilo görünmüyordu; ölçüm ve plan kalemi kartlarında bel, miktar ve enerji gizliydi. Hepsi görünür.
- "Ölçüm eklendi; sayfayı kaydedince yayına geçer" → "kartı güncelleyince kaydedilir"; plan kaleminde "planı kaydedince geçerli olur".
- Genel Bakış iş listesinde uzun metin kesilmez.

| Test | Chromium 1440 | Chromium 390 | WebKit iPhone 15 |
|---|---|---|---|
| Akış (14) | 14 / 0 | 14 / 0 | 14 / 0 |
| Ekran denetimi (212) | 212 / 0 | 212 / 0 | 212 / 0 |
| Kayıt ekranı (135, satırdaki adla) | 135 / 0 | 135 / 0 | 135 / 0 |
| Sessiz ya da çift bildirimli düğme | 1.118 düğme, 0 | 1.100 düğme, 0 | koşulmadı |

Bağlantı 3.813, kırık 0. Mobil ölçüm 83 sayfa × 2 motor, bulgu 0. Pencere 10, sorun 0. Denetim: yalnız `program/besinler.html` G82 (tarih verisi yok). Sessiz taramada çıkan üç sayfalama düğmesi yanlış alarm: tarama önce son sayfaya geçtiği için gidecek yer kalmıyor.

Açık: canli-liste'de bir danışan, canli-genel'de altı kayıtlı danışan var (canlının iki ayrı örneği; menüden gidilmiyor). canli-planlar ortalama kalori gösteriyor, plan ekranında kalem yok (kaynakta kalem verisi yok).

Plan kurucu, telefon (atama, canli-plan, sablon): gün toplamları tablosunda Karb., Yağ ve Lif ekran dışında kalıyordu; her gün iki satırda, etiketleriyle görünür. Besin ve tarif tablosu kutuya sığar.

### Dönem verisi (İstatistikler)
Veri sayfadaki `data-donem-veri` içinde, uygulayan `genel-bakis/istatistik-donem.js`. Son 30 gün / Son 90 gün / Son 12 ay:
- Satırlardan türeyen: randevu 34 / 98 / 172, net 22.545 / 63.000 / 187.309 ₺ (kazanç ayları ve 2026 toplamı), satış 5 / 7 / 7 (satış tarihleri), paket tablosu, plana uyum (dönemde check-in gönderenler), hedefler, dönemde başlayan plan, son 30 günün talepleri (4'te 3) ve yorumları (5 yorum, 4,2).
- Örnek konan: 90 gün ve 12 ayın durum ve biçim dökümü (toplamı randevu sayısını tutar), 90 günün doluluğu, yenilemesi ve puan dağılımı, 12 ayın talep sayısı, danışan başına 30 günlük katılım, Burak'ın 90 günlük katılımı.
- "Veri yok": 12 ayın doluluğu, 30 günün paket yenilemesi, 12 ayın önceki dönemi, danışanda 90 günün önceki dönemi. Ocak – Haziran için aylık döküm yok.
- Takip ve plan durumu şu anki hâldir; kartta yazar, dönemle değişmez.
- Rapor ve dışa aktarım dosyası seçili dönemin adını taşır; tablosuz sekmelerde rapora sayaçlar ve grafikler de girer.
- Puan dağılımı 33/3/1/1 ortalaması 4,8 ediyordu; 4,9 ve %97 ile tutan 35/2/0/1 oldu (Değerlendirmeler'de de).

## Ortak ekran düzeni (fit-antrenor-v3 buna hizalanır)
| Ekran | Geçerli düzen | Kaynak |
|---|---|---|
| Danışan listesi | Başlık: Dışa Aktar, Yeni Talepler, Davet Et. Sayaçlar iş odaklı ve süzer (yanıt bekleyen, paketi biten, ilk randevusu yok, katılım). Sütunlar: Danışan (baş harf + hedef · şehir), Sıradaki adım, Hedef ve ilerleme, Paket (altında kalan), Durum; Son görüşme ve Son check-in Kolonlar'dan açılır. Takip süzgeci. Daveti süresi dolan kişi aynı listede, satırda yeniden gönder ve geri çek. Satır: mesaj, kartı aç, diğer (randevu, plan ata, paket öner, takibi bitir, yeniden başlat). Çöp yok: canlıda danışan silinmez, takip biter. | diyetisyen |
| Danışan kartı | Başlıkta danışanın adı, altında hedef · paket. Üstte tek sıra özet (kalan, başlangıç, son check-in, uyum, şehir). Sekmeler: Hedef, Ölçümler, Planlar, Randevular, Sağlık, Notlar, İzinler. Yanda yalnız Durum kartı (sıradaki adım, sıradaki ve son görüşme, Takibi Bitir). Notlar sekmesinde Klinik Not Ekle. Başlıkta Çöpe Taşı yok. | diyetisyen |
| Haftalık takvim | Dört sayaç, Onay ve Talepler, ızgara (koyu dolu hücre; Hafta/Gün, Önceki, Bugün, Sonraki), altında dönemin randevu listesi. Telefonda Gün görünümüyle açılır. Başlık: Müsaitlik, Saat Kapat, Açık Seans Ekle, Randevu Oluştur. | koyu hücre, hafta düğmeleri, alttaki liste antrenörden; kuyruk ve Gün görünümü canlıdan |
| Müsaitlik | Sekmeler: Haftalık Düzen, Rezervasyon, Çalışma Şekli. Araçlar: Günü Kopyala, Hızlı Kural. Altta Kaydedilmiş Düzene Dön. | diyetisyen + canlı |
| Randevular | Sütunlar: Tarih (altında gün · tür), Danışan, Yer, Paket, Durum. Sekmelerde Sonuç bekliyor var; satırda Sonuç gir. | diyetisyen; antrenörde Tür ayrı sütun, alt satıra inmeli |
| Randevu düzenle | Randevu alanları, Görüşme Sonucu, Anamnez, Son Notlar, Sırada (not, plan, kontrol randevusu); yanda Durum ve danışan özeti. İptal, neden seçtiren pencereyle. | diyetisyen + canlı |
| Mesajlar | İki panel aynı. Üç nokta: Dosyalar (yükleme dahil), Hızlı not, Tüm notlar, Plan ata, Paket öner; mesajda düzenle, sil, bildir. | ortak |
| Hazır yanıtlar | Sütunlar: Başlık, Metin, Son kullanım, Durum. Kullanım sayısı düzenleme ekranında. | diyetisyen |
| Check-in | Sütunlar: Danışan (altında hafta), Enerji, Uyum, Not, Tarih, Durum; yanıt penceresi listeden açılır. | ortak |
| Yeni talepler | Sekme: Bekleyen (kart), Geçmiş (liste). Karar ayrı sütun değil, Durum hapı. | diyetisyen |
| Kazanç | Dört sayaç (bu ay net, geçen ay net, toplam, hizmet payı), Aylık Net Kazanç, Bekleyen Ödeme, Son Ödeme Talebi; altında Dönemler ve Hareketler sekmeleri. | ortak |
| Hizmet paketleri | Sütunlar: Paket (altında içerik), Fiyat, Durum, Son güncelleme. Durumlar: Yayında, Onay bekliyor, Reddedildi, Yayında değil. Formda Profilde Görünüm. | diyetisyen |
| Profil | Sekmeler: Genel, Fotoğraf ve Kapak, Hakkımda, Uzmanlık ve Diller, Eğitim ve Üyelik. Yanda Yayın kartı. | diyetisyen |
| İstatistik | Sekme, dönem, 3–4 sayaç, ana grafik, tablo. Sekmeler canlıdaki Raporlar ile aynı adda: Randevu, Danışan, Plan, Gelir, Memnuniyet. | canlı |
| Destek | Liste, talep yazışması, sık sorulanlar. Yazışma altında Yanıtı Gönder, yanda Talebi Kapat (fit-isletme düzeni). Kapalı talepte yanıt alanı açık kalır: canlıda yanıt yazınca talep yeniden açılır, ayrı "Yeniden Aç" ucu yok. | fit-isletme + canlı |
| Bildirim tercihleri | Olay başına E-posta ve Telefon sütunlu tablo; zorunlular kilitli. | canlı |
| Genel bakış | Dört sayaç; Bugünkü Görüşmeler, Yeni Talepler, Günün İş Listesi, Profil ve Yayın, Son Mesajlar, Yaklaşan Randevular, Danışan İlerlemesi, Danışan Özeti, Pro Araçları, Hızlı İşlemler. | diyetisyen + canlı |

## Aynı tür sayfalar
Alt çubuktaki ana düğme: var olan kayıtta "Güncelle"; yeni kayıtta "Notu Kaydet", "Paketi Kaydet" gibi (antrenörle aynı); pencerede "Kaydet". Gönderim yapanlar kendi adıyla kalır: Geri Bildirimi Gönder, Yanıtı Yayımla, Danışana Gönder, Talebi Gönder, Gönder, Görüşmeyi Bitir.

| Tür | Sayfalar | Örnek alınan | Ortak hale gelen | Gerçekten farklı kalan ve nedeni |
|---|---|---|---|---|
| Kişi listesi | danisan/index, canli-liste, check-in, atamalar, istatistik Danışan | danisan/index | Baş harf, altında tek bilgi, 2–3 karar sütunu, Durum, tarih | canli-liste: Kolonlar seçici ve davet satırları (canlıda var) |
| Tarihli iş listesi | randevular, canli-takvim, kapali-gunler, ogun-fotograflari, talepler geçmişi | randevular | Tarih biçimi, durum sekmeleri, satır işlemleri, Dışa Aktar | kapali-gunler: tarih aralığı ana sütun |
| Para listesi | satislar, kazanc, canli-kazanc, belgeler | kazanc | Brüt, pay, net, durum, tarih sırası; salt okunur | belgeler: satırda yükleme ve indirme |
| Kayıt düzenleme | not, hazir-yanit, randevu, hizmet, canli-paket, kupon, bolge, sertifika, banka-hesabi, kapali-gun | hizmet | Başlık, "…e Dön", alt kaydet çubuğu, yanda Yayın ya da Durum | randevu: erteleme ve iptal düğmeleri; canlıda silinmez |
| Plan kurucu | sablon, atama, canli-plan | sablon | Plan, Öğüne Ekle, Besin Değerleri sekmeleri; aynı kalem tablosu | sablon danışansız; atama ve canli-plan "Danışana Gönder" ile biter |
| Müsaitlik | musaitlik, canli-musaitlik | musaitlik | Izgara, hızlı kural, günü kopyala | canli-musaitlik: kapalı tarihler aynı ekranda; "İkisi de" yok (canlıda yok) |
| Rapor | istatistik, canli-rapor | canlı Raporlar | Sekme adları, sayaç, grafik, tablo, indirme | canli-rapor: canlı hesabın boş hâli |
| Pencereler | randevu, saat kapat, açık seans, sonuç, ertele, iptal, paket öner, mesaj, davet, tahlil değeri | randevu | Tek kaynaktan üretiliyor; aynı alan sırası ve düğme yeri | – |

## Canlı adresler (canli- sayfaları)
canli-genel `/diyetisyen-paneli` · canli-rapor `/raporlar` · canli-liste `/danisanlar` · canli-danisan `/danisanlar/{id}` · canli-mesaj `/mesajlar` · canli-takvim `/randevular` · canli-musaitlik `/musaitlik` · canli-gorusme `/randevular/{id}/gorusme` · canli-planlar `/beslenme-planlari` · canli-plan `/beslenme-planlari/yeni` · canli-paketler `/hizmet-paketleri` · canli-paket `/hizmet-paketleri/{id}/duzenle` · canli-kazanc `/kazanclar` · canli-profil `/profilim` · canli-hesap `/hesap-ayarlari` · canli-bildirim `/bildirimler` (kök: `/diyetisyen-paneli`).

## Canlı ve V2 karşılaştırmasında geri konanlar
- Takvim: onay ve talepler kuyruğu, Hafta/Gün, Bugün, saat kapat, açık seans ekle, iptal nedeni, özel not, paket seçimi, danışana mesajla bildir, haftalık yineleme süresi, dönemin randevu listesi, ödeme ve danışan notu.
- Müsaitlik: günü kopyala, gün kısayolları, kalan saatleri kapat, kaydedilmiş düzene dön, kapalı tarihte saat aralığı.
- Danışan: hedef ve ilerleme sütunu, Kolonlar, kart görünümü, takip ve paket süzgeci, toplu kontrol hatırlatma, seçilenleri aktar, paket öner, takibi bitir, tahlil değeri ekle, PDF rapor, günlük takip, paket ve ödeme özeti, hızlı not, dosya yükle.
- Planlar: PDF indir, taslağı sil. Kazanç: son 12 ay, bekleyen ödeme, ödeme talebi aşamaları, iade sekmesi. Paket: yayından kaldır, yönetim notu, onaydaki fiyat, profilde görünüm.
- Profil: eğitim ve sertifika satırları (kurum, bölüm, belge). Hesap: ad soyad, e-posta, üyelik. Genel Bakış: hızlı işlemler, Pro isteği. Raporlar: günlere göre, sıradaki görüşme, son 12 ay.
- Dışa Aktar, V2'de olduğu bütün listelere döndü.
- İkinci tur, menüdeki ekranlara canli- eşlerinden taşınanlar: aşağıdaki "canli- ekranları" tablosunda.

## Canlıda olup örnek kaydı olmadığı için ekranda görünmeyen hâller
Plan satırında "Gönderilmemiş değişiklik" ve "n/7 gün hedefte"; randevu serisini iptal et; biten ilişkide salt okunur sohbet; profil yayında değilken Sıradaki Adımlar kartı (adımların karşılığı `vitrin/yayin.html` kontrol listesinde).

## Kaldırma adayları (silinmedi ya da karşılığı başka yerde; karar kullanıcının)
| Modül | Alan | Neden | Canlıda |
|---|---|---|---|
| Danışanlar | Öğün fotoğrafında "Süre" (0.24) | Antrenör panelindeki videodan kalmış; fotoğrafta süre olmaz. V3'te gösterilmiyor. | yok |
| Danışanlar | "Zaman damgalı yorum" | Fotoğrafta zaman damgası yok; alan "Porsiyon notu" adıyla duruyor. | yok |
| Danışanlar | Hazır yanıt kullanım süzgeci (9/14/19/24 kez) | Karar verdirmiyor; sayı düzenleme ekranında. | yok |
| Danışanlar | Talep listesinde "Karar" sütunu | Durum hapıyla aynı bilgi. | yok |
| Hesap | Hareketlerde "Durum" sütunu | Bütün satırlar "Tamamlandı". | yok |
| Hizmet | Paket listesinde fiyat süzgeci | Altı paket için gereksiz; fiyat sütunu duruyor. | yok |

### canli- ekranları (kaldırma adayı; silinmedi)
Karar: menüdeki düzen kalır. Her canli- ekranındaki alan ve işlev betikle menüdeki eşiyle karşılaştırıldı, eksikler eklendi.

| Modül | Aday | Yerini alan | Bu turda eklenen | Adı farklı olan (işlev aynı) |
|---|---|---|---|---|
| Genel Bakış | canli-genel | index | Günün İş Listesi, Son Mesajlar, Yaklaşan Randevular, Danışan İlerlemesi, Danışan Özeti, Pro Araçları, Hızlı İşlemler, Görüşmeyi Başlat | Raporlar → İstatistikler; okunmamış mesaj → yanıt bekleyen mesaj; profil puanı → Profil ve Yayın kartında |
| Genel Bakış | canli-rapor | istatistik | Durum Dağılımı, Görüşme Biçimi, gelmedi ve iptal oranı, Takip, sıradaki ve son görüşme, Plan sekmesi, pakette randevu ve net | Seans → Randevu; Bitti → Tamamlandı; Gönderildi → Sürüyor ya da Planlandı |
| Danışanlar | canli-liste | index | Hedef ve ilerleme, Son görüşme, Kolonlar, Takip süzgeci, davet satırı | Danışan Ekle → Danışan Davet Et; Bitti → Tamamlandı |
| Danışanlar | canli-danisan | danisan | Klinik Not Ekle (Sabitle), Sıradaki adım, Son görüşme, Takibi Bitir | Yeni Plan → Plan Ata |
| Danışanlar | canli-mesaj | sohbet | – | – |
| Takvim | canli-takvim | randevular, index | Sonuç bekliyor sekmesi, satırda Sonuç gir | Çalışma Saatleri → Müsaitlik |
| Takvim | canli-musaitlik | musaitlik, kapali-gun | – | Seans → Görüşme; Randevu onayı → "Yeni rezervasyonlar onayımdan geçsin"; tek günde saat aralığı → Haftalık Takvim'de Saat Kapat |
| Takvim | canli-gorusme | randevu | Anamnez, Son Notlar, Sırada, Sonuç Gir | Görüşme Bağını Aç → Görüşmeyi Başlat; Görüşmeyi Bitir → Sonuç Gir |
| Beslenme Planları | canli-planlar | atamalar, index | Taslak sekmesi, Danışan süzgeci, Taslağı sil | Yeni Plan → Plan Ata |
| Beslenme Planları | canli-plan | atama | Plan adı | – |
| Hizmet ve Kazanç | canli-paketler | index | Onay bekleyen ve en düşük fiyat sayacı, Reddedildi | Kapalı → Yayında değil |
| Hizmet ve Kazanç | canli-paket | hizmet | Profilde Görünüm, Onaydaki fiyat, Yönetimin notu, randevu başına fiyat, Sil | Seans → Randevu |
| Hizmet ve Kazanç | canli-kazanc | kazanc | Hareketler sekmesi, Geçen ay net, Hizmet payı, Bekleyen Ödeme, Son Ödeme Talebi, Gelir Raporu | – |
| Profil ve Vitrin | canli-profil | index, sertifika | Unvan doğrulaması, Müsaitliği Kontrol Et, Hizmet Paketlerim | Kullanıcı adı → Profil adresi; online ve yüz yüze anahtarı → Çalışma biçimi |
| Hesap | canli-hesap | profil, bildirim-tercihleri, oturumlar | Üyelik, Profilim, olay başına e-posta ve telefon | – |
| Hesap | canli-bildirim | bildirimler | – | Okunmamış → Yeni |

## Akış notları
- Görüşme bitince "Sırada" adımları randevu ekranında hazır; sonuç kaydedilince o bölüme kendiliğinden kaymıyor.
- Danışanın seansı bitmişse randevu penceresi canlıda paket önerir; V3'te Paket öner satır menüsünde.
- Erteleme talebi kabul edilince takvim hücresi yeni saate kendiliğinden geçmeli; önizlemede yalnız bildirim çıkıyor.
- Öğün fotoğrafı geri bildiriminden sonra sıradaki fotoğrafa geçiş yok.

## Kararlar (canlı geçerli)
| Konu | Geçerli değer | Canlı kaynağı (dadadiet-v2) |
|---|---|---|
| Hizmet payı | %10 | `config/hakedis.php:17` (`komisyon_baz_puan` 1000); hesap `app/Randevu/Servisler/HakedisDefteri.php:65,80,187`. Oran her kazanç satırına doğduğu anki değeriyle yazılır. |
| Ödeme günü | Ayın 15'i (V2'de 5'i) | `config/hakedis.php:18`; `HakedisDefteri.php:86`, `OdemeTalebiServisi.php:164` |
| Ödeme talebi | En az 100 ₺, bekleyen tutarın tamamı; ödeme gününde ve açık talep varken açılmaz | `config/hakedis.php:19-20` |
| Paket yayını | İki kip de destekleniyor. Varsayılan: kaydedince yayına girer. | Ayar `config/hizalama/v2.php:92` `paket_dogrudan_yayin` (env `HIZALAMA_V2_PAKET_DOGRUDAN_YAYIN`, varsayılan açık), yönetimde özellik anahtarı `V2BayrakKatalogu.php:69`; davranış `app/Randevu/Servisler/HizmetPaketiServisi.php:43-60,130-190` |
| Talep yanıt süresi | 24 saat; dolunca kendiliğinden reddedilir | `config/randevu.php:17`; `IliskiZamanAsimiCommand.php:17` |
| Şifre | En az 8 karakter; büyük harf, küçük harf, rakam ve simge | `app/Providers/AppServiceProvider.php:102-114`, `config/kimlik.php:29-34` |
| Destek | Yanıt 10–5000 karakter; kapatma silme değil; kapalı talebe yanıt yazılınca yeniden açılır | `app/System/Servisler/DestekServisi.php:174-218`, `routes/uye.php:242-243` |
| Satılmış paket | Silinmez, yayından kaldırılır | `app/Http/Controllers/DiyetisyenPaneli/HizmetPaketiController.php:116` |
| Menü | V3 menüsü kalır; canli- eşleri kaldırma adayı | – |

Paket kipi önizlemede: `satis/hizmet.html` ve `satis/index.html` varsayılan kipi gösterir; adresin sonuna `?kip=onay` eklenince onay kipinin metni, "Paket onaya gönderildi" bildirimi ve "Onaydaki fiyat" görünür. Yönetimin reddettiği paket iki kipte de yeniden onaya gider. Betik: `satis/paket-kip.js`.

## Sorular
Açık soru yok. Sık Sorulanlar ekranında sayfa içi arama yok (V2'de, antrenörde ve işletmede de yok); üst çubuk araması sınandı.

## Sunucu işi gerektirenler (modül modül)
Bütün modüller panelde kalıyor. Canlı diyetisyen panelinde karşılığı olmayanlar:

| Modül | Gereken veri | Gereken uç |
|---|---|---|
| Haftalık check-in | Danışan, hafta, enerji, uyum, not, ağrı bildirimi, yanıt, tarih | Danışan gönderir; diyetisyen listeler, yanıtlar; haftalık isteme anahtarı |
| Öğün fotoğrafları | Dosya, öğün, danışan, yüklenme tarihi, değerlendirme, geri bildirim, porsiyon notu, 90 gün saklama | Danışan yükler; diyetisyen listeler, geri bildirim yazar, yeniden ister; süresi dolanı silen görev |
| Hazır yanıtlar | Başlık, metin, aktiflik, son kullanım | Listele, ekle, düzenle |
| Hizmet bölgeleri | Ülke, şehir, semt, hizmet şekli, saat dilimi, dil, para birimi, bölge fiyatı, yarıçap, yol ücreti, geçerlilik, onay durumu | Listele, ekle, düzenle, sil; yönetim onayı; arama ve profil bu veriyi okur |
| İndirim kodları | Kod, tür, değer, sınır, kullanım, geçerli paket, tarih aralığı | Listele, ekle, düzenle; ödeme adımında doğrula ve netten düş |
| Ödeme bilgileri ve banka hesabı | Hesap sahibi, banka, IBAN, para birimi, varsayılan, doğrulama; kimlik, vergi, fatura adresi, belgeler | Kaydet, belge yükle, doğrula; hakediş ödemesi bu hesabı okur. Kodda IBAN alanı bulunmadı. |
| Fatura ve belgeler | Tür, dönem, tutar, dosya, durum | Yükle, indir; muhasebe onayı |
| Destek (diyetisyen paneli) | Tablo ve yanıt/kapatma servisi canlıda var, yalnız üye tarafında | Aynı servisi diyetisyen paneline bağlayan liste, yeni talep, yanıt ve kapatma uçları; ekran görüntüsü alanı (mesajda dosya yok) |
| Dernek üyeliği | Canlıda tek metin alanı var (`dernek_uyeligi`, 80 karakter) | Birden çok üyelik ve yıl için ayrı satırlar |
| Sesli mesaj | Ses dosyası, süre | Yükle, dinle. Dosya ekinin ucu canlıda var; ses türü eklenmeli. |
| Değerlendirme yanıtı | Yanıt, yayın, inceleme isteği ve gerekçe | Yanıtla, inceleme iste; diyetisyen panelinde uç bulunmadı |
| Galeri ve tanıtım videosu | Görsel sırası, kapak, onay; video ve başlık | Yükle, sırala, kaldır; yönetim onayı |
| Erteleme ve iptal koşulları | Süreler, hak sayısı, gösterilen metin | Kaydet; randevu kuralları bu değeri okur |
| Müsaitlik ek kuralları | Yüz yüze öncesi boşluk, en geç ve en erken rezervasyon, günlük sınır, kontenjan | Müsaitlik kaydına eklenmeli |
| Bildirim tercihleri | Check-in, öğün fotoğrafı, paket satışı, hakediş için olay anahtarı; sessiz saat | Hesap ayarı kaydına eklenmeli |
| Hesap hareketleri | Panele açık işlem kaydı | Listele |
| Çöp (paket, indirim kodu, hizmet bölgesi, sertifika, kapalı gün, hazır yanıt) | Çöpe taşınma tarihi, önceki durum | Canlıda paket için çöp ve geri alma yok; silme kalıcı. Gereken: çöpe taşı, geri al, 30 gün sonra kendiliğinden sil, e-posta koduyla kalıcı sil |
| İstatistik | Tavsiye oranı, ortalama yanıt süresi, paket yenileme, saat doluluğu | Veri türetilebilir; hesaplayan rapor kodu yok |
| Paket ek alanları | Spot, geçerlilik, para birimi, öne çıkan | Paket kaydına eklenmeli |
| Randevu ve danışan ek alanları | Randevu türü; danışanda hedef tarihi, duraklatma | Kayıtlara eklenmeli |

Profil görüntüleme, paketlere bakan ve talebin nereden geldiği: kodda ölçümü yok; istatistikten çıkarıldı.

## Veri notları
"Bugün" 12.12.2026. Bilinmeyen tarih ve sayı "—". Tuna Erdoğan'ın saat değişikliği talebi V2'deki mesajından (18.00 yerine 19.00) alındı. Profil fotoğrafı yerinde panelin hazır görseli duruyor. canli-profil ve canli-hesap'ta diyetisyenin adı da Selin Aksoy (V2'de danışan adı "Melis Karaca" yazıyordu).

Para: hizmet payı %15'ten %10'a çevrilince bütün net tutarlar brütten yeniden hesaplandı (Aralık 25.050 → 22.545 ₺, Kasım 21.700 → 19.530 ₺, Ekim 23.250 → 20.925 ₺). "2026 toplam net" 176.900 idi; Temmuz–Aralık satırlardan, ilk altı ay eski netin 0,85'ten 0,90'a çevrilmesiyle 187.309 ₺ oldu. Ödeme günü 15 olunca Kasım dönemi "Ödenecek" (15.12.2026), son ödeme Ekim (15.11.2026); üst çubuktaki hakediş bildirimi de buna uyduruldu. Kazanç hareketleri, paket fiyatının randevu sayısına bölünmesiyle türetildi.
İstatistik: 34 randevunun 31'i tamamlandı, 1'i gelmedi; kalan 2 iptal sayıldı. Melis Karaca'nın ilerlemesi ölçüm tablosuna (78,4 → 75,2 kg) eşitlendi.

## Revizyon 36 (18.12.2026)
- 15: Profil Bilgilerim ve Profilim'de "Fotoğraf ve Kapak" sekmesi kalktı, alanlar Genel sekmesinin en üstünde. Profil fotoğrafı önizlemesi çizgi gibi görünüyordu (geçersiz kırpma oranı), düzeldi. Belge yüklemeleri (diploma, banka) görsel değil, yerinde.
- 36: Ödeme Bilgileri'nde "Banka Hesabı Ekle" yalnız Banka Hesapları sekmesinde görünür.
- 33: geliştirici notu görünümlü bölüm yok.
- Test: `docs/v3/test-revizyon36-diet.cjs`, üç ortamda geçti.

### Madde 67: admin V3 ve antrenör paneliyle tutarlılık
- Rapor (İstatistikler, Raporlar): sekmeler ve dönem tek kartta, sayaç ve grafik kartları altında.
- Yeni Talepler, Kazanç ve Hakediş: tek kart, sekmeler kartın içinde.
- Danışan kaydı: üstteki özet şeridi formun ilk sekmesinde "Özet" bölümü oldu. Beş bilginin hepsi duruyor.
- Kart içinde kart kalmadı (danışan, canlı danışan, atanan plan, beslenme planı, plan şablonu, ödeme bilgileri).
- Araç çubuğu sırası admin gibi: arama, Filtreler, Kolonlar, Dışa Aktar, görünüm.
- Yazışma, sohbet araması ve bildirim tablosu antrenör paneliyle aynı parça, aynı css metni.
- Ortak ekranların başlık, düğme ve sekme adları antrenörle aynı.
- Menüde yanlış ya da hiç seçili satır olmayan 8 alt sayfa düzeldi (sayfada data-menu-ust; menü HTML'ine dokunulmadı).
- Ek düzeltme: ortak kayit-doldur.js, kaydını kendi dolduran 20 sayfanın üstüne yazıyordu (ör. not ekranında kişi adı yerine not adı). kayit-sec.js artık ortak betiğin kendi çıkış niteliğini koyuyor.

| Test | Chromium 1440 | WebKit iPhone 15 | Chromium 390 |
|---|---|---|---|
| 83 sayfa, 54 sekme tıklaması: kartsız sekme, iç içe kart, boş zeminde parça, taşma, JS hatası | hepsi 0 | hepsi 0 | koşulmadı |
| Baştan sona akışlar | 14/14 | 14/14 | 14/14 |
| Ekran ekran denetim | 212/212 | 212/212 | 212/212 |
| Revizyon 36 testi | 92/92 | 92/92 | 92/92 |

Bağlantı: 3.813 bağlantıda kırık yok, 135 kayıt ekranı doğru. Kural denetiminde tek eski bulgu: program/besinler.html "son güncelleme" sütunu yok.

Açık:
1. Belgeler ekranının adı: antrenörde "Sertifika ve Belgeler", diyetisyende "Diploma ve Sertifikalar". Öneri: ikisi de kalsın.
2. Çöp sekmesi ve seçim kutuları eklendi (18.12.2026, aşağıda "Çöp sekmesi").
3. Madde 69 kart görünümü: diyetisyende okunuyor, taşma ve kesik yazı yok. Antrenörün ortak biçemi henüz bitmedi (avatar içeride, Durum etiketsiz), alınmadı.
4. Sayfa açıklamaları diyetisyende noktalı, antrenörde 54 sayfada noktasız. Antrenora yazıldı.

### Madde 76 · Görüşme Notları danışanın sekmesinde (18.12.2026)
- Menüdeki "Görüşme Notları" satırı bütün sayfalarda gizli (`hidden data-canlida-durur data-modul-kapali`; üçüncü öznitelik olmadan kabuk.js satırı geri açar). `notlar.html` duruyor; danışan adı ve "Danışan Kartı" danışanın sekmesine gider.
- `danisan/danisan.html` "Görüşme Notları" sekmesi: en yeni üstte, ay ve yıl başlıklı akış, arama, ekle, düzenle, sil. Doğrudan adres: `?id=<danışan>&sekme=notlar` ya da `#notlar`; `&not=yeni` ekleme penceresini açar, `&not=<not>` o nota iner.
- Kayıtlar `danisan/gorusme-notlari-veri.js`, davranış `danisan/gorusme-notlari.js`, biçem `cekirdek/css/gorusme-notlari.css`. `danisan/not.html` aynı alanları ve kayıtları kullanır. Önizlemede değişiklik tarayıcı oturumunda kalır.
- Yeni iki alan: "Alınan kararlar" ve "Sonraki adım" (isteğe bağlı). Gerçek sistemde nota iki alan ve bir randevu bağı eklenmesi gerekir.
- Randevunun kendi sayfasında yazılan not da akışta görünür.
- Randevusu belli olmayan notlar (o gün randevu kaydı yok): Ceren Duman 09.12.2026 "Akşam şişkinliği", Tuna Erdoğan 08.12.2026 "Kahvaltı düzeni". "Randevu seçilmemiş" yazar.
- Silme iki panelde aynı: not çöpe gider, sekmenin altındaki Çöp'ten geri alınır; kalıcı silme yok (eski listede de gizli).
- Başka sayfadan akışa yazma: seans/randevu sayfasının notu ve "Görüşme sonucu" özeti kendiliğinden, Mesajlar'daki hızlı not `window.gnEkle` ile. Sayfanın `gorusme-notlari-veri.js` ve `gorusme-notlari.js` dosyalarını kabuk.js'ten önce yüklemesi gerekir.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, tıklayarak 41/41.

## Revizyon 36 · madde 73 (18.12.2026)
- `danisan/check-in-detay.html?id=<danışan>-<hafta>` eklendi: gönderilen form, geçen haftayla fotoğraf ve ölçü karşılaştırması, kilo ve uyum için iki ayrı grafik, önceki/sonraki, hazır yanıtlı yanıt kutusu. Hafta yazılmazsa son check-in açılır; `&yanitla=1` yanıt kutusuna iner.
- `danisan/check-in.html`: satır ayrıntıya gider. İşlemler: Check-in detayı, Yanıtla, Danışan Kartı, üç nokta. Eski yanıt penceresinin alanları ayrıntı sayfasında.
- `check-in.js` ve `check-in.css` iki panelde birebir aynı; fark yalnız `check-in-veri.js` (örnek veri). Yanıt tarayıcı oturumunda durur; gerçek sistemde sunucuya gider.
- Profile giden eylemin tek adı "Danışan Kartı" (`fa-address-card`). Henüz danışan olmayan talep sahibinde "Profili Gör" kalır.
- Hazır Yanıtlar listesine check-in için dört örnek yanıt eklendi.
- Test: iki panel birlikte Chromium 1440, Chromium 390 ve WebKit iPhone 15, tıklayarak 238/238.

## Revizyon 36 · madde 74 panel ucu (18.12.2026)
- Siteden gönderilen check-in (`dadaCheckin:diet`, yalnız tarayıcıda) listede en üstte "Yanıt bekliyor" olarak görünür (Ceren 4. hafta: yeni satır, 3. hafta durur). Sayaçlar, menü rozeti, Genel Bakış ve Danışanlarım'daki iş satırı aynı kaydı izler; açık sekme yenilenmeden güncellenir.
- Yanıt yazılınca kayıtta yalnız `durum` ve `yanit` değişir. Kayıtta tek yanıt var; "Yanıtı Düzenle" ve "Geri al" çalışır. Depolama kapalı ya da doluysa düz cümleyle söylenir, yazı silinmez.
- Enerji artık 5 üzerinden. Ölçüler iki panelde aynı: bel, kalça, göğüs, kol, üst bacak. Diyetisyende ayrıca isteğe bağlı yağ oranı var; "Plana uyan öğün" check-in'den çıktı. Gelmeyen ölçü "—". Ağrı bildirimi ayrı alan (`agri`), "Haftası nasıl geçti" ayrıntıda.
- Ortalama enerji (madde 82): aktif danışanların son check-in'inden hesaplanır (3,8 / 5); duran danışan katılmaz. Alt yazı "Son check-in’ler".
- Ortak okuma ve rozet `cekirdek/js/dis.js` sonundaki "madde 74" bloğunda; örnek kayıtlar `danisan/check-in-veri.js` içinde. Örnek kayda yazılan yanıt da tarayıcıda kalıcı durur ve siteye düşer.
- Test (iki panel birlikte, tıklayarak; Chromium 1440 ve 390, WebKit iPhone 15): site-panel zinciri 79/79, check-in ekranları 242/242.

## Revizyon 36 · madde 82, sayı tutarlılığı (18.12.2026)
- Değerlendirme (puan, adet, tavsiye, dağılım), yanıtlanan fotoğraf ve toplam net artık aynı sayfadaki satırlardan hesaplanıyor: `veri/liste-sayac.js`.
- Listeye çekilenler: Genel Bakış ve İstatistik puanı, paket puanları, talep kabul oranı, yayın sayfasındaki talep sayısı, izin günlerinde etkilenen randevu, yüz yüze bölge, paket satışı (iade hariç), Melis'in öğün sayısı.
- Açık: "Mesajlar" rozeti sabit (diet-admin). Randevu zinciri aşağıdaki "kazanç zinciri" bölümünde kapandı.
- Test (iki panel birlikte; Chromium 1440, WebKit iPhone 15): 72/72.

## Revizyon 36 · madde 78 ve 79.4, Takvim (salon-form) (18.12.2026)
- `takvim/index`: tek kartta Takvim, Liste, Onay ve Talepler sekmeleri; Hafta, Gün, Ay görünümü. Adres: `?sekme=liste|onay`, `?gorunum=hafta|gun|ay`, `?tarih=2026-12-16`. Geri tuşu önceki sayfaya gider.
- Dosyalar: `takvim/takvim.js`, `takvim/takvim.css` (iki panelde birebir aynı, kaynak Fit). Veri `veri/takvim.js` ve `takvim/takvim-ortak.js` üzerinden; Müsaitlik ve randevu formunda kaydedilen değişiklik takvime yansır. İptal edilen ve ertelenen randevu takvimde yer tutmaz, Liste'de durur.
- `genel-bakis/canli-genel`: Bugün, Danışanlar, Araçlar sekmeleri (2.312 pikselden en uzun sekmede 1.263 piksele). `takvim/hafta.js` artık kullanılmıyor.
- Test (son dosyalar; Chromium 1440 ve 390, WebKit iPhone 15): takvim, ay ve veri bağlantısı eksiksiz geçti. Gerçek iPhone'da denenmedi.
- Açık: Takvim'deki Liste sekmesi yeni eklenen ya da saati değişen randevu kaydını henüz göstermiyor (`takvim-ortak.js` liste eşlemesi yalnız Randevular sayfasında).

## Revizyon 36 · madde 82, randevu ve kazanç zinciri (18.12.2026)
- Bu ay randevu listesinden hesaplanır (`veri/takvim.js` ve tarayıcıda kaydedilen değişiklikler), kapanmış aylar kendi toplamıyla kalır (`veri/donem.js`). Hesap tek yerde: `veri/seans-ozet.js`, iki panelde birebir aynı.
- Okuyanlar: İstatistikler (kartlar, grafikler, danışan tablosu), Kazanç (kart, grafik, Aralık satırı, toplam), Genel Bakış kazancı, Danışanlarım katılımı. Bir sonuç yazılınca hepsi birlikte değişir.
- Aralık 6 randevu, 3.926,25 ₺ net; Kazanç’taki Hareketler listesiyle aynı.
- İstatistik dönemleri Bu ay, Son 3 ay, Son 12 ay oldu; kapanmış aylar gün gün tutulmadığı için 30 ve 90 gün hesaplanamıyor. Aynı nedenle uzun dönemde doluluk "Veri yok", danışan tablosunda katılım yalnız bu ay.
- Melis: kalan randevu 6 / 8 (paket 03.12.2026, sonrasında 2 tamamlanan). Danışan kaydı ve randevu ekranı sahiplerine yazıldı.
- Varsayım: online pakette randevu başı kazanç yok; Diyetisyen Hareketler listesi böyle gösteriyor, teyit bekliyor.
- Test (iki panel birlikte; Chromium 1440, WebKit iPhone 15): zincir 160/160. Gerçek iPhone'da denenmedi.

## Revizyon 36 · madde 80 danışan seçicisi (18.12.2026)
- `program/atama.html` danışan listesinde tam ad, yanında örnek üye no ve arama var; ad ve numaralar `veri/danisanlar.js` dosyasından gelir.
- Süzgeçlerde tam ad zaten yazıyordu. `program/atamalar.html` listesine Melis Karaca'nın tamamlanmış Dengeli Başlangıç Planı eklendi (danışan sayfasındaki kayıt); şablon sayıları `atama-say.py` ile yenilendi.
- Test: Chromium 1440 ve 390, WebKit iPhone 15, iki panel birlikte, tıklayarak 30/30.

## Revizyon 36 · madde 75 ve 77 (18.12.2026)
- Öğün Fotoğrafları menüden gizlendi, sayfaları duruyor; bağlantılar ilgili sohbete gidiyor. Beş örnek kayıt sohbette, fotoğraf orada değerlendiriliyor.
- Geri bildirim artık düz metin (eski sayfada biçimli yazı vardı); sohbet mesajı düz metin olduğu için.
- Sohbet ekranı ortak bileşen: `ortak-v3/js/mesaj.js`, `ortak-v3/css/mesaj.css`; panelde `cekirdek/` altında birebir kopya. Kaynak değişince panel ve site kopyaları da yenilenir.
- Test: `docs/v3/test-mesaj-75-77.cjs [1440|390|iphone]`.

### Revizyon 36 · Madde 82-85 (plan şablonu)
- `program/sablon.html`: sekmeler Detay, Haftalık Plan, Açıklama, SEO, Bildirim, Özet. Popülerlik ve Katılımcı sayısı salt okunur, "Sistem hesaplar". Bildirimler onaydan önce gitmez. Alanlar ve sıraları yönetimdeki diyet planı formuyla aynı; diyetisyene özel alanlar korundu.
- `program/plan-satir.js`: hafta, gün, öğün ve kalem açılır kapanır satır. Miktar ve birim ayrı, not geniş alan.
- `program/kapak.js`: 16:9 kapak, ortak kırpma penceresi, `dadaKapak:diet`.
- `program/program-form.js`: kayıt ve yayın akışı, `dadaProgram:diet` (biçim: program-sozlesme.md).
- `program/program-liste.js`: kayıtlı bilgi, küçük kapak ve yayın durumu listeye yansır.
- `program/plan-kurucu.js`: birim, not, 14 günden uzun plan. `atama.html` aynı dosyayı kullanır, davranışı değişmedi.
- Onaya giden her yolda (Yayına Gönder ve yayındaki planda Güncelle) Plan adı, Spot, Hedef, Zorluk, Adres ve en az bir kalem aranır. Taslak Kaydet ve danışana özel plan serbesttir.
- Hazır yayında planın ilk değişikliğinde önceki hâl `onayli` olarak yazılır. Danışana özel yapılan planın `onayli` kaydı silinir; yeniden siteye çıkması için Yayına Gönder gerekir.
- `program/plan-ornek.js`: her şablonun kendi 7 örnek günü (`DADA_PLAN_ORNEK`, anahtar şablon kimliği). Değerler `plan-kurucu.js` katalogundan; günlük toplam plan hedefine en çok %1,4 uzak. Süresi uzun planda ilk hafta yinelenir (8. gün = 1. gün).
- Emzirme Dönemi şablonu bilerek boş: öğünleri diyetisyen yazar; "Şablondan doldur" listesinde çıkmaz. Ceren'in atanmış planı ise doludur: danışana özel 7 gün aynı dosyada, `DADA_ATAMA_ORNEK["ceren-duman"]` (hedef 2.200 kcal, ilk hafta yinelenir).
- "Şablondan doldur" listesi Plan Şablonlarım'da kaydedilen, kopyalanan ve düzenlenen planların son hâlini de gösterir.
- Yayındaki planda hiçbir şey değişmediyse Güncelle ve Taslak Kaydet durumu değiştirmez; plan yayında kalır.
- `sablon.html` ve `atama.html` içindeki sabit satırlar varsayılan kaydın günleridir (`data-ornek-plan`); öbür kayıtlarda `plan-kurucu.js` açılışta değiştirir. Besin değeri değişirse `plan-ornek.js` ve bu satırlar da yenilenir.
- Atanan Planlar listesi ve atama formu şablonun küçük kapağını gösterir; listedeki baş harfler gizli, silinmedi.

## Panelin bugünü: 14.12.2026 Pazartesi, 09.30 (18.12.2026)
- 12 Aralık'tan 14 Aralık'a alındı: `veri/panel.json`, `veri/donem.js`, Takvim, Genel Bakış, Yeni Talepler, Mesajlar, öğün fotoğrafı, bildirimler, oturumlar.
- 12.12 Melis ve Tuna randevuları "Sonuç bekliyor"; Genel Bakış'ta Günün İş Listesi'nin başında, Sonuç Gir ile.
- Randevular: "Bu hafta 9"; "Tamamlanan" satırlardan sayılır ve bu ayı gösterir.
- `genel-bakis/canli-genel` de 14 Aralık'ta: bugün 3, bu hafta 5, sonucu beklenen 2. `takvim/canli-takvim` listesine ortak veride duran 14–16 Aralık randevuları eklendi (7 → 12 satır); başlığı "Randevular".
- Test (iki panel; Chromium 1440, WebKit iPhone 15): aynı gün ölçümü 85/85, seans ve kazanç zinciri 160/160, sayı denetimi 72/72. Gerçek iPhone'da denenmedi.
- Menüdeki Mesajlar rozeti ve Genel Bakış'taki "Yanıt bekleyen mesaj" kartı sohbetteki Okunmamış sayısıyla aynı kaynaktan gelir (`cekirdek/js/dis.js`, sondaki blok). Örnek yazışma değişirse bloktaki `AYAR.ilk` de değişir. Test: `docs/v3/test-mesaj-rozet.cjs`.

## Revizyon 36 · madde 84 ve 85, ortak kapak ve onayı (18.12.2026)
- `program/kapak.js` ve `program/kapak.css` iki panelde birebir aynı dosya; biri değişince öbürüne kopyalanır. Marka yalnız yükleyen satırdaki `data-marka` ile verilir.
- Yayındaki programın kapağı onaydan sonra sitede değişir. Onay beklerken eski kapak program kaydında `onayliKapak` olarak durur (kural: program-sozlesme.md, "Kapak ve onay"). Önce program, sonra kapak yazılır.
- Kopyalanan şablon kapağın kendi kopyasını alır; iki kapak birbirini etkilemez.
- `program/index.html`: "Kopyasını oluştur" artık listeye taslak kopya ekler. Kaydı olan plan kaydıyla kopyalanır; hiç kaydedilmemiş hazır planın kopyası açılıp kaydedilince kalıcı olur, kaydedilmezse sayfa yenilenince gider.
- `program/sablon.html`: kapağın altına Görsel açıklaması eklendi (antrenör panelindekiyle aynı).
- Test (Chromium 1440 ve 390, WebKit iPhone 15): `test-kapak-84.cjs` (iki panel), `test-kapak-kopya-84.cjs`, `test-kapak-uctan-uca-85.cjs` (panel, admin onayı, site; iki marka). Gerçek iPhone'da denenmedi.

## Çöp sekmesi ve seçim kutuları (18.12.2026)
- Çöp sekmesi, seçim, toplu taşıma: `satis/index`, `satis/kuponlar`, `vitrin/bolgeler`, `vitrin/sertifikalar`, `takvim/kapali-gunler`, `danisan/hazir-yanitlar`. Yalnız seçim ve dışa aktarma: `satis/belgeler`, `vitrin/degerlendirmeler`, `destek/index`.
- Çöpteki kayıt 30 gün durur, geri alınır. "Kalıcı Olarak Sil" yalnız Çöp'te; onay ve e-posta kodu ister. 30 gün sonra silme önizlemede yalnız yazıdır.
- Satılmış paket çöpe taşınmaz (`satis/paket-kip.js`). Ölçüm, sağlık dosyası ve rıza listelerine Çöp eklenmedi.
- `satis/canli-paketler` ve `satis/canli-paket` canlının bugünkü davranışını anlatır: silme kalıcı.
- Test: `docs/v3/test-diet-cop.cjs` (Chromium 1440 ve 390, WebKit iPhone 15), her birinde 37/37.

## Revizyon 36 · atama formunda yeni şablonlar (18.12.2026)
- `program/atama-sablon.js` (iki panelde birebir aynı): bu tarayıcıda kaydedilen ve kopyalanan şablonlar `program/atama.html` listesine eklenir, adı değişen hazır şablonun yeni adı görünür.
- Test: `docs/v3/test-atama-sablon-85.cjs` (iki panel; Chromium 1440 ve 390, WebKit iPhone 15). Gerçek iPhone'da denenmedi.

### Müsaitlik tek yerden (madde 89, 18.12.2026)
Tasarım aynı kaldı, kullanım sadeleşti. Çalışma saatleri ızgaradan hesaplanan tek satır özet; "Saatleri Düzenle" gün listesini açar. Taralı saate dokununca o saat açılır. Süre, boşluk ve "Hazır Düzen" menüsü (dört düzen, Hızlı Kural, Günü Kopyala) tek sırada. Çoklu Seç düğmesi kalktı (masaüstünde sürükleme, telefonda uzun basma). Geri Al yalnız değişiklik varken görünür. Aralık daraltılınca görünmeyen saatler kayıtta `gizli` olarak durur; öbür sayfaların okuduğu `aralik` ve `acik` biçimi aynı. Dosyalar: takvim/musaitlik.html, .js, .css, canli-musaitlik.html. Yayına alınmadı; kullanıcı onayı bekleniyor.

## Madde 90-92 ve alan denetimi (19.12.2026)
- Besin düzenleme ayrı sayfada (`program/besin.html`): kırpmalı görsel, kategori ve porsiyon açılır liste.
- Profil kapağı 21:5; uzmanlık listesi admin ve siteyle aynı 12 seçenek.
- Uzmanın değişikliği admin onayından sonra siteye çıkar; onaya kadar eski hâl durur. Sözleşme: `docs/v3/icerik-onay-sozlesme.md`.
- Test: `test-icerik-onay-90-92.cjs` 246/246, `test-alan-denetimi-92.cjs` 369/369 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi.
- Yayında değil; push ve Pages kullanıcı onayı bekliyor.

## Madde 96 · Müsaitlikte gün kopyalama (19.12.2026)

- Günü Kopyala penceresi kalktı. Gün listesinde her satırın sonunda Kopyala simgesi var; hedef seçilince hemen uygulanır, Geri al var. Hazır Düzen menüsündeki Günü Kopyala bu listeyi açar. Dolu saatler değişmez; ızgara ve düzen aynı kaldı. `takvim/gun-kopya.js`.
- Test: `docs/v3/test-saatler-dersler-96-103.cjs` 248/248 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.

## Madde 102 · Program haftaları süreden gelir (19.12.2026)

- Hafta sayısı programın süresinden gelir, en çok 52 hafta (formda ve kaydederken). Süre kısalınca dolu hafta silinecekse onay sorulur; vazgeçince eski süre kalır, onaylanınca Geri al var.
- `program/sablon.html`: her haftanın altında Haftayı Kopyala ve Sonraki Haftalara Uygula. `atama.html` ve `canli-plan.html`: plan süresi 1, 7 ya da 14 gün; 14 günde Haftayı Kopyala görünür, süre kısalırken dolu gün varsa sorulur.
- Dosyalar: `program/plan-kurucu.js`, `program/plan-satir.js`, `program/program-form.js`. Kayıt biçimi değişmedi.
- Test: `docs/v3/test-hafta-102.cjs` 309/309 (dört panel birlikte; Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi. Yayında değil.
