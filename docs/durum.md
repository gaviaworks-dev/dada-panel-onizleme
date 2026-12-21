# Durum · V3 panelleri (4 brand)

Son güncelleme: 19.12.2026 · Dal: `panel-v3` (yerel; yayın ayrı worktree'den: dal `v3-yayin` → `origin/main`)

## Nerede kaldık

Beyar ilk modülün (Gastro · Tarifler) tasarımını beğendi ve yedi işin aynı anda yapılmasını istedi (öbür oturumdan iletilen sözleri, 17.12.2026). Yedi iş paralel sürüyor; her biri kendi durum dosyasını tutuyor:

| İş | Klasör | Durum dosyası |
|---|---|---|
| Gastro yönetim | gastro-admin-v3 | `docs/v3/durum-gastro-admin-v3.md` |
| Diet yönetim | diet-admin-v3 | `docs/v3/durum-diet-admin-v3.md` |
| Gourmet yönetim | gourmet-admin-v3 | `docs/v3/durum-gourmet-admin-v3.md` |
| Fit yönetim | fit-admin-v3 | `docs/v3/durum-fit-admin-v3.md` |
| İşletme | gourmet-isletme-v3, fit-isletme-v3 | `docs/v3/durum-gourmet-isletme-v3.md`, `docs/v3/durum-fit-isletme-v3.md` |
| Diyetisyen | diet-diyetisyen-v3 | `docs/v3/durum-diet-diyetisyen-v3.md` |
| Antrenör | fit-antrenor-v3 | `docs/v3/durum-fit-antrenor-v3.md` |
| Reklam modülü (4 marka) | dört yönetim paneli | `docs/v3/durum-reklam.md` |
| Rapor arayüzü ve PDF (4 marka) | dört yönetim paneli | `docs/v3/durum-rapor.md` |

### Yayın durumu (18.12.2026)

Kullanıcı V3 panellerinin GitHub Pages'e yüklenmesini onayladı; Pages dışında push, deploy ve canlı değişiklik yok. Adres kökü: https://gaviaworks-dev.github.io/dada-panel-onizleme/ · Son yayın: `45d9787` (sekiz panel, sürüm etiketleri güncel).

| Panel | Sayfa (masaüstü + iPhone taraması) | Tıklama testi (yerel) |
|---|---|---|
| gastro-admin-v3 | 248, bulgu yok | 242/242 |
| diet-admin-v3 | 285, 6 kırık adres (4'ü örnek yazı içindeki site adresi, 2'si tıklanır bağlantı değil) | 238/238 |
| gourmet-admin-v3 | 198, bulgu yok | 218/218 |
| fit-admin-v3 | 206, 1 (fit-log hemen Denetim İzi'ne yönlendirir, yazı tipi isteği yarıda kalır; dosya yerinde) | 254/254 |
| diet-diyetisyen-v3 | 83, bulgu yok | 180/180 |
| fit-antrenor-v3 | 69, bulgu yok | 222/222 |
| gourmet-isletme-v3 | 54, bulgu yok | 174/174 |
| fit-isletme-v3 | 62, bulgu yok | 210/210 |

- Reklam (son çekirdekle, 1440 · 390 · iPhone 15 WebKit): Gastro 338, Diet 321, Gourmet 275, Fit 329; üç ortamda da kalan 0 (toplam 3789/3789).
- Rapor ve PDF: Gastro 30, Diet 38, Gourmet 35, Fit 34; kalan 0.
- Çekirdek: koşullu menü 134 ölçüm, form içi 73 liste (552 sayfa), boş açılan liste; kalan 0.
- Yayında tıklama testi (45d9787): Gastro 142/142, Diet 144/144, Gourmet 130/130, Fit 138/138, Diyetisyen 96/96, Antrenör 90/90, Gourmet işletme 78/78, Fit işletme 96/96; kalan 0.
- Denenmeyen: gerçek telefon, sunucuya gerçek kayıt.
- Ders: Pages'e sekiz test aynı anda gönderilince GitHub 429 veriyor; canlı testler sırayla ve arayla koşulur.
- Çekirdek değişince `dagit.py --cekirdek` yetmez; yayından önce seçeneksiz `dagit.py` ile `?v=` etiketleri de yenilenir.
- Ortak düzeltmeler (18.12): satır menüsünde koşullu seçenek, boş açılan listenin telefon kartı, form içi liste kartında gizlenen alanlar, iPhone ölçü uyarısı, telefonda giriş logosu (`tema/dada-koyu.svg`), telefonda taşan düz tablolar (`v3.css`), adında tire olan süzgeçler (`bilesen.js`).
- Diet Paket Alımları: canlıda sayaç 2, liste 3 kayıt; V3'te 3 yapıldı. Canlı kodda aynı hata duruyor.
- Diet Yasal Metinler: 20 sürüm (eskiler dahil) ile 24 satır (14 yürürlükte + 10 bekleyen) farklı şeyleri sayar, hata değil.

- Haber panelinden kalan sözler temizlendi (18.12, 29 sayfa: Diet 12, Gastro 8, Fit 4, Gourmet 5; değişen sayfalar üç ortamda geçti). Uydurma "ihbar/öneri" adresleri yerine canlıda geçen adresler yazıldı.
- **Kaldırma adayları (V2 şablonundan gelen, Diet canlı kopyasında olmayan):** Diet'te Hava durumu API, Namaz Vakitleri ve Piyasa veri API (Entegrasyonlar, Sistem Sağlığı, bir log satırı); Fit Sistem Sağlığı'nda spor skorları, piyasa, hava ve namaz görevleri; Gastro loglarında bir piyasa satırı. Kullanıcı onayı olmadan kaldırılmadı.

### İlerleme (17.12.2026 20.00)

Hesabın haftalık sınırı 19.44'te doldu, antrenör dışındaki sekiz ajan durdu; 19.55'te bağlamları korunarak kaldıkları yerden başlatıldı. Dokuz ajan çalışıyor. Yarım kalmış bozuk dosya yok, V2 klasörleri değişmedi.

"Üretildi" sayfa içeriğinin V2'den farklılaştığını gösterir; test edilip bitti anlamına gelmez. Dosya karşılaştırmasıyla ölçüldü.

| Ajan | Üretildi | Kalan |
|---|---|---|
| Gastro yönetim | reklam ve rapor dışındaki bütün modüller bitti (195 sayfa + 12 menüsüz ekran); uçtan uca 1440: 1425/1425, 390: 1427/1427, Safari motoru 1427/1427 | canlıdaki kısayolların geri konması, en yeni Gastro koduyla karşılaştırmanın doğrulanması |
| Diet yönetim | bütün modüllerin sayfaları üretildi; son tam test koşusu sürüyor | eksik canlı ekranlar (medya, yönlendirmeler, dil ve çeviri, belge inceleme, Gelen Kayıtlar), diyet-* eşlerinin alan karşılaştırması |
| Gourmet yönetim | reklam ve rapor dışındaki bütün modüller bitti (154 sayfa + 12 menüsüz ekran); uçtan uca Chrome 1740/1742, Safari 870/871 (kalan 3: gerekçesiz iptal reddi, doğru davranış), senaryolar 37/37 ve 18/18 | canlıdaki kısayolların geri konması, yer tutucu tarihlerin "—" yapılması |
| Fit yönetim | reklam ve rapor dışındaki bütün sayfalar bitti; 84 canlı ekranın hepsinin karşılığı var; Safari motoru 3121/3132 (8 sonuç zorunlu alanı boş formlar, 3 reklam sayfası) | örnek kişi adlarının yer tutucuya çevrilmesi, Sistem Bildirimleri menü satırı |
| İşletme | bitti: Fit 62, Gourmet 54 sayfa; Gourmet `d2-alim-1217` dalıyla yeniden karşılaştırıldı | davranış testi Gourmet 112/112 + Safari motoru 56/56, Fit 100/100 + 50/50; tarama Gourmet 676/678, Fit 962/966 (kalanlar örnek verisi olmayan süzgeçler) |
| Diyetisyen | bitti (83 sayfa; uçtan uca üç koşunun her birinde 174/174, açılış 249/249, mobil ve pencere 0 sorun) | üç sayfada geçici çözümün kaldırılması |
| Antrenör | bitti (69 sayfa; Chromium 325/325, Safari motoru 162/162, mobil ve pencere 0 sorun) | yok; banka hesabı kaydındaki doğrulama kodu kullanıcı kararında |
| Reklam (4 marka) | 0 sayfa; canlı kod okuması | hepsi (Gastro → Diet → Gourmet → Fit) |
| Rapor + PDF (4 marka) | bitti; canlıdaki liste özellikleri ve tarih seçenekleri eklendi, Gourmet yeni dalla karşılaştırıldı; 25 örnek PDF + CSV; testler 384/384, Safari motoru 192/192, Fit gönderim 90/90 | Fit için ayrıntılı raporun tek örneği (Garmin) |

Reklam ve rapor sayfaları yönetim toplamlarının içindedir ama ayrı ajanlarda yapılır.

Dikkat: 19.10–19.45 arasında gönderilen kurallar (canlı alan eksilmez, aynı tür aynı yapı, Safari testi) ajanlara durduktan sonra ulaştı. O ana kadar üretilen sayfalarda alan karşılaştırması ve Safari testi yeniden istendi. Antrenör bu kuralları turu bitince görecek; işi bitmiş sayılmadan önce aynı kontrol ona da yaptırılacak.

Sosyal medya bölümündeki etiket ve konum kutusu eski tipte bırakıldı (kullanıcının "Sosyal Medya olduğu yerde kalsın" talimatı).

**Gourmet canlı kaynağı düzeltildi (17.12):** ilk karşılaştırma `entegrasyon-20261112` dalından yapılmıştı; en yeni hat `d2-alim-1217`. Gourmet yönetim, işletme, reklam ve rapor bu dalla yeniden karşılaştırılıyor. Diet (`main` 3606c8e9f) ve Fit (cfe2bba0) kaynakları günceldi; Gastro kontrol ediliyor. Gourmet'in "bitti" sonuçları bu karşılaştırma bitene kadar geçicidir.

Ortak bileşende açık kalan: satır ayrıntısı penceresinin düzenleme kipinde tarayıcının kendi seçim kutusu (`satir.js`), bağımlı havuz (il → ilçe) ve koşullu zorunlu alan panelde geçici çözümle duruyor.

### Kullanıcı kararı bekleyen (iş durmuyor, hepsi panelde kalıyor)

- **Gizlilik · eski Diet önizlemesi:** tamamlandı, ayrıntı aşağıda. Yalnız git geçmişindeki eski sürümler duruyor (kullanıcı: "Git geçmişine dokunma").
- **Gourmet reklam:** Noktalar, Paketler, Komisyon ve alan haritasının canlı kodda karşılığı bulunamadı.
- **Fit reklam:** Kreatif, nokta, paket, sponsorluk ve komisyon ekranlarının canlı kodda karşılığı yok. 17.12.2026 tarihli güncel kodda da (`DadaMentor/DadaFit-gorsel-canli`) yalnız reklam alanı ve kampanya var.
- **Gastro kaldırma adayları:** liste `docs/v3/durum-gastro-admin-v3.md`; hepsi yerinde duruyor.
- **Fit, kullanıcıya sorulacak:** sağlık taraması sorularının kaynağı (canlıda zorunlu, boş); iletişim alan adı dadafit.com mu dadafit.com.tr mi; test sonuçlarının bağlanacağı programlar; DadaFit Beslenme ve Duyuru sosyal hesap adresleri.
- **Antrenör, banka hesabı kaydı:** doğrulama kodu e-posta (V2) mı, girişteki gibi SMS mi? Öneri: SMS.
- **Gizlilik (17.12, yayınlandı 0d9a96d ve 389b6ba):** eski Diet önizlemesinde (`diet-admin`, `diet-diyetisyen`) canlıyla örtüşen kişi adları, maskeli gerçek e-postalar, özgün tanıtım yazısı ve koddaki ad kalıntıları örnek veriyle değişti (39 dosya; yerelde ve canlıda 284/284). Git geçmişine kullanıcı kararıyla dokunulmadı.
- **Antrenör, silme düğmesi:** V2'de olan silme; seans, satış, hakediş dönemi, check-in, form videosu, hesap hareketi, oturum ve destek talebinden kaldırıldı (işlem kaydı oldukları için). Canlıda silme olan kayıt varsa geri konur; kalanlar için karar kullanıcının.
- **Diyetisyen hizmet payı:** V2'de %15, canlı kodda varsayılan %10 (`dadadiet-v2/config/hakedis.php:17`, sunucuda ortam ayarıyla değişebilir). Panel %10 gösteriyor.
- **Diyetisyen:** check-in, öğün fotoğrafları, hazır yanıtlar, hizmet bölgeleri, indirim kodları, ödeme bilgileri, belgeler ve destek V2'de var, canlıda yok. Panelde kalıyor; canlıya alınması sunucu işi.
- **Fit işletme:** (1) "Partner salon" ve "Bilgiler doğrulandı" salon sahibine gösterilsin mi; (2) deneme dersi saatini salon mu belirler, ders programından mı gelir, giriş kodunu resepsiyon panelden mi okutur; (3) açılışa hazırlanan şubeye "Yakında" durumu eklensin mi. Yerel canlı kodda üçünün de karşılığı bulunamadı; yanıt gelene kadar eklenmiyor.
- **Gastro reklam:** "Fırında tarif" alanı canlıdaki koşulla gösterilip gizlenecek; silinmiyor.

### Backend için önemli

- **Fit işletme paneli:** güncel Fit kodunda (`cfe2bba0`, 17.12.2026) salon tablosu, modeli, rotası ve rolü yok. Panelin sunucu tarafı baştan yazılacak; modül listesi `docs/v3/durum-fit-isletme-v3.md`.
- **Raporlar:** Fit'te günlük reklam sayımı, rapor tablosu ve üretim servisi yok; PDF gerçek veriyle çıkamaz. Google Analytics Gourmet ve Fit'te bağlı değil, Gastro'da hata veriyor. Liste: `docs/v3/durum-rapor.md`.
- **Şifre kuralı (dört rol paneli):** en az 8 karakter, büyük harf, küçük harf, rakam ve simge; Fit ve Diet canlı kodundan doğrulandı.

### Ayrı iş: Fit site önizlemesi (17.12.2026)

Panel işinden ayrı yürür: `../dada-panel-onizleme-fit-site` çalışma kopyası, dal `fit-site-duzeltme`, ajan `fit-site`, durum `docs/v3/durum-fit-site.md`. Kapsam: kart arası banner, ızgara delikleri, sayfalama, sponsor kartı hizası, uydurma/duyurulmamış etkinliklerin çıkarılması, banner hover, avatar menüsü, Nike satırı. Öbür marka siteleri yalnız listelenir. Yayınlandı (17.12, 0682efe, kullanıcı onayıyla): yalnız `fit-site/`, 55 dosya. Yerel denetim 86 sayfa 0 hata; tıklama testi yerelde ve canlıda 35/35. `arac/` yayına girmedi.

### Ortak çekirdek (`ortak-v3/`)

- Sekiz panel tek çekirdeği kullanıyor; kaynak `ortak-v3/js` ve `css`, dağıtım `python3 -I ortak-v3/dagit.py`. Kurallar ve hazır bileşenler `ortak-v3/REHBER.md`, sayfa sayfa kural denetimi `ortak-v3/arac/denetle.cjs`.
- 10'dan çok seçenekli açılır listelerde arama kutusu kendiliğinden gelir.
- Çeviri (Milli Müdafaa kuralı): Türkçeden Çevir boş alanları taslak doldurur, Kontrol Ettim ile onaylanır; onaysız taslak yayına girmez, sitede Türkçe görünür. Türkçe sonradan değişirse dil yeniden kontrol ister. Çeviri servisi bağlı değil; önizlemede Türkçe metin taslak olarak konur (`window.kbCeviriServisi`).
- Listeler telefonda kart. Dağıtımdan sonra 1180 sayfada JS hatası yok; tablosu yatay kayan sayfa 390 px: Gastro 107 → 9, Diet 112 → 5, Gourmet 110 → 6, Fit 107 → 2.

### Kullanıcının 17.12.2026 kararları (öbür oturumdan iletilen sözleri)

- Canlıda olan hiçbir alan ve işlev eksilmez, bozulmaz; yalnız daha iyi yönetilebilir ve daha kaliteli olur. Kural dosyası "kalksın" dese bile geçerli.
- Tarif galerisi kalır. "Site haritasında yer alsın" anahtarı Tarifler'e geri kondu.
- Gereksiz görünen alanlar silinmez, durum dosyalarındaki "Kaldırma adayları" listesinde toplanır.
- Mobil test Chrome'u daraltarak değil, gerçek telefon profiliyle yapılır; iOS Simulator açılmaz.

### Aynı tür, aynı yapı (kullanıcı kuralı, 17.12.2026)

Aynı türden kayıt marka içinde ve markalar arasında aynı sayfa yapısını kullanır; ilk örnek Gastro Tarif ↔ Kids Tarif. Türe özgü alanlar kendi hizalı bölümünde durur. Her panelin durum dosyasında "Aynı tür sayfalar" tablosu tutulur.

### Reklam modülü

Dört marka tek ajanda, aynı ekran düzeniyle. 15.11.2026 tarihli hazır karşılaştırmadan bilinen farklar: Gourmet'te Noktalar, Paketler, komisyon ve Reklam Teklifleri ekranı yoktu (Teklifler aynı akşam eklendi); araç modelleri ve sponsorluk anlaşmaları yalnız Gourmet'te. Güncel karşılaştırma `docs/v3/durum-reklam.md` dosyasına yazılacak.

### Rapor ve istatistik arayüzü

Örnek: yerel MM paketi `03 Yönetim Paneli HTML/cekirdek/raporlar/` (canlı MM değil). Dört panelin rapor ekranları bu düzenden türemiş; metrikler markaya göre gözden geçiriliyor. Süs amaçlı çubuk ve gösterge yok, yalnız kaynağı olan sayılar.

### Markaya özgü indirilebilir PDF rapor

Örnek: Gastro "Sponsor Performans Raporu · Pin Drinks" (9 sayfa), `~/Developer/Revenge Projects/DadaMentor/inbox/gorseller/2026-11-15-reklam-sim/`. Kodda üretimi Gastro (ayrı dal `dikey/sponsor-rapor`), Diet ve Gourmet'te var; Fit kodunda bulunamadı (eldeki Fit kodu eski). V3'te dört marka için aynı standartta PDF hazırlanıyor.

### Gerçek mobil test

`ortak-v3/arac/mobil.cjs`: iPhone 15 profiliyle Safari motoru (WebKit) ve Pixel 7 profiliyle Chromium. Safari'ye özgü bulunan ve ortak çekirdekte düzeltilenler: küçük yazı alanına dokununca sayfanın yakınlaşması, tam ekran pencerelerin Safari çubuğunun arkasında kalabilmesi, küçük dokunma alanları. Bu profiller Safari'nin kendi alt/üst çubuğunu ve ekran klavyesini göstermez; son kontrol gerçek iPhone'da yapılmalı.

### Sonraki iş: rol panelleri akış kontrolü

Arayüzler bittikten sonra diyetisyen, işletme ve antrenör için kullanıcı akışları (başvuru, ilk giriş, günlük işler) çıkarılacak ve panellerin bunları karşılayıp karşılamadığına bakılacak. Şimdilik yalnız notlar: ilgili durum dosyalarındaki "Akış notları".

### Gastro · Tarifler'de ne değişti

- Ortak dosyalar: `cekirdek/js/v3.js`, `cekirdek/css/v3.css` (dil, satır/bölüm blokları, seçim penceresi, video, SEO skoru, tıklanan sayaç). `kirp.js`, `medya.js`, `alan.js`, `form.js`, `satir.js` de yenilendi: kırpma, dokunmayla sıralama.
- Liste: sayaçlar listeyi süzüyor (dördüncüsü Gastro TV'yi süzülü açıyor), Son güncelleme sütunu ve sırası, canlıdaki eksik durumlar ve İçerik türü süzgeci, telefonda kart görünümü.
- Düzenle: kapak en üstte, büyük başlık, Spot, Giriş metni editörü; seçimler pencereden; malzeme ve adımlar sayfa içinde sürüklenerek sıralanıyor; sağda Yayın, Çeviri Durumu, SEO Skoru.

### Testler (17.12.2026, gerçek Chromium, 1440 ve 390 px)

Geçti, her biri iki genişlikte: yatay kayma, tarih sırası, sayaç ve tür süzgeçleri, uzun süzgeçte arama, çöpe taşıma, dil geçişi ve çevirinin korunması, seçim penceresi ve sınırı, zorunlu alan, video bağlantısı, kapak yükleme ve kırpma, galeri, malzeme ve adım ekleme/silme/geri alma, fareyle ve dokunmayla sıralama, klavyeyle sıralama, SEO skoru, kaydetme, yeni kayıt, JS hatası.

Kaldı: yok. iPhone profiliyle Safari motorunda 46 / 46 geçti. Denenmeyenler: Firefox, gerçek telefon, video dosyası yükleme, galeri sıralama. Panel önizleme olduğundan kayıt sunucuya gitmez; düzenle sayfası hangi tarif açılırsa açılsın aynı örneği gösterir.

## Paneller ve sıra (kullanıcı kararı, 17.12.2026)

| Sıra | V3 klasörü | Kaynak | Sayfa |
|---|---|---|---|
| 1 | gastro-admin-v3 | gastro-admin | 244 |
| 2 | diet-admin-v3 | diet-admin | 274 |
| 3 | gourmet-admin-v3 | gourmet-admin | 191 |
| 4 | fit-admin-v3 | fit-admin-v2 | 205 |
| 5 | diet-diyetisyen-v3 | diet-diyetisyen | 83 |
| 6 | fit-antrenor-v3 | fit-antrenor-v2 | 67 |
| 7 | gourmet-isletme-v3 | gourmet-isletme | 54 |
| 8 | fit-isletme-v3 | `~/Downloads/Dada Fit/DadaFit/Fit/isletme-paneli` | 62 |

Dört yönetim panelinde sabit: Site Yönetimi, Sosyal Medya Merkezi, Etkileşim (Push), Duyurular, Üye Etkileşimi ve Sistem (Kullanıcılar, Kimlik ve Yetki, Site Ayarları, Entegrasyonlar, Yasal Metinler, Sayfalar, Raporlar, Denetim İzi, Sistem Sağlığı, Yardım).

### Modüller (menüdeki ekran sayısı)

- **Gastro yönetim** (22): Genel Bakış (1) · Tarif Merkezi (6) · Mutfak Sırları (6) · Şefler ve Satış (9) · Mobil Uygulama (6) · Dada Kids (11) · Dada Health (7) · Reklam Satışı (14) · Üyeler ve Etkileşim (12) · Sosyal Medya Merkezi (3) · Etkileşim (1) · Site Yönetimi (13) · Kullanıcılar (1) · Kimlik ve Yetki (1) · Site Ayarları (1) · Entegrasyonlar (1) · Yasal Metinler (1) · Sayfalar (1) · Raporlar (2) · Denetim İzi (1) · Sistem Sağlığı (1) · Yardım ve Kurumsal
- **Diet yönetim** (19): Genel Bakış (1) · Sağlık Araçları (7) · Beslenme (13) · Programlar (4) · Diyetisyen ve Satış (8) · Üyeler ve Etkileşim (8) · Etkileşim (1) · Sosyal Medya Merkezi (3) · Site Yönetimi (6) · Kullanıcılar (1) · Kimlik ve Yetki (1) · Site Ayarları (1) · Entegrasyonlar (1) · Yasal Metinler (1) · Sayfalar (1) · Raporlar (2) · Denetim İzi (1) · Sistem Sağlığı (1) · Yardım ve Kurumsal
- **Gourmet yönetim** (20): Genel Bakış (1) · İçerik (4) · Topluluk (4) · İşletme ve Satış (10) · Keşif (5) · Üyeler ve Etkileşim (12) · Sosyal Medya Merkezi (3) · Etkileşim (1) · Site Yönetimi (13) · Kullanıcılar (1) · Kimlik ve Yetki (1) · Site Ayarları (1) · Entegrasyonlar (1) · Yasal Metinler (1) · Sayfalar (1) · Raporlar (2) · Denetim İzi (1) · Sistem Sağlığı (1) · Yardım ve Kurumsal · Reklam (Gourmet alt ekranları)
- **Fit yönetim** (20): Genel Bakış (1) · Hareket Merkezi (7) · Programlar ve Testler (7) · Antrenör ve Satış (13) · Keşif (9) · Üyeler ve Etkileşim (12) · Sosyal Medya Merkezi (3) · Etkileşim (1) · Site Yönetimi (12) · Reklam ve Sponsorluk (alt ekranlar) · Kullanıcılar (1) · Kimlik ve Yetki (1) · Site Ayarları (1) · Entegrasyonlar (1) · Yasal Metinler (1) · Sayfalar (1) · Raporlar (2) · Denetim İzi (1) · Sistem Sağlığı (1) · Yardım ve Kurumsal
- **Diet diyetisyen** (8): Genel Bakış (2) · Danışanlar (6) · Takvim ve Randevular (5) · Beslenme Planları (3) · Hizmet ve Kazanç (6) · Profil ve Vitrin (6) · Destek (2) · Hesap (3)
- **Fit antrenör** (8): Genel Bakış (2) · Danışanlar (6) · Takvim ve Seanslar (5) · Programlar (3) · Hizmet ve Kazanç (6) · Profil ve Vitrin (6) · Destek (2) · Hesap (3)
- **Gourmet işletme** (7): Genel Bakış (1) · Mekân Sayfası (9) · Menü ve Etkinlikler (3) · Rezervasyon ve Yorumlar (2) · İşletme (6) · Destek (2) · Hesap (3)
- **Fit işletme** (8): Genel Bakış (1) · Salon Sayfası (8) · Üyelik ve Dersler (5) · Talepler ve Yorumlar (4) · Ekip ve Şubeler (3) · İşletme (5) · Destek (2) · Hesap (3)

## V2 ölçümü (G86 ve buton kuralı)

| Panel | Tablosu yatay kayan sayfa · 1440 px | · 390 px | Yuvarlak butonlu sayfa |
|---|---|---|---|
| gastro-admin | 6 | 107 | 1 |
| diet-admin | 5 | 112 | 2 |
| gourmet-admin | 3 | 110 | 0 |
| fit-admin-v2 | 17 | 107 | 0 |
| gourmet-isletme | 0 | 16 | 0 |
| diet-diyetisyen | 1 | 35 | 1 |
| fit-antrenor-v2 | 0 | 28 | 0 |

JS hatası ve gövde taşması yok. Yalnız sayfa ilk açıldığındaki hal ölçüldü; kapalı sekme ve pencereler ölçülmedi. Fit işletme paneli (62 sayfa) sonradan ölçüldü: yatay kayan 0 / 22, yuvarlak butonlu 1. Takvim tabloları da sayıldı.

## Kararlar

- Ortak 3 (sağ sütun): Milli Müdafaa haber düzenle ölçüsü: Yayın, Çeviri Durumu, SEO Skoru. Kaynak: `moduller/haberler/duzenle.html`.
- Ortak 5 (silme yeri): sağ üstte "Çöpe Taşı", onaylı. Haber düzenle sayfasında silme düğmesi yok; sağ üst örneği `moduller/sosyal-medya/gonderi.html`.
- Şef paneli yapılmayacak.

## Sorulacaklar

1. (Karar verildi 17.12.2026) Galeri kalır.
2. Giriş metni, adım anlatımı ve notlar canlıda düz metin. Editörün biçimli metni için site, API ve mobil tarafında iş gerekir.
3. Video: canlıda dosya yüklenemiyor, video katalogdan seçiliyor. Bağlantı ve dosya yükleme için sunucu işi gerekir.
4. (Karar verildi 17.12.2026) "Site haritasında yer alsın" formda kalır; canlıda var.
5. Çeviri servisi: hangi servisin (ör. Claude, DeepL) bağlanacağı ve taslak/onay bilgisinin sunucuda tutulması. Gastro kodunda hazır bir makine çevirisi bulunamadı.

---

# Önceki iş

## Durum · Görsel kırpma ve düzen güncellemesi

Son güncelleme: 17.12.2026

## Nerede kaldık

| Adım | Durum |
|---|---|
| Fit yönetim + Fit antrenör | v2 yayında (`fit-admin-v2`, `fit-antrenor-v2`; commit cfa9d2a…219c468, 17.12.2026). v1 (`fit-admin`, `fit-antrenor`) değişmedi. Beyar'ın incelemesini bekliyor. |
| Diet yönetim | Başlanmadı (Fit onayından sonra) |
| Gourmet yönetim | Başlanmadı |
| Gastro yönetim | Başlanmadı |

Kapsam dışı: Sosyal Medya sekmesi eklenmedi (Dada Mentor tarafında). Zaten var olan sosyal ekranlar yerinde duruyor.

## Fit'te yapılanlar (yalnız v2 klasörlerinde)

- Kök neden: Fit'in kendi görsel bileşeni (`cekirdek/js/medya.js`) kırpma penceresini hiç çağırmıyordu; havuz da gerçek görsel yerine ikonlu boş kutu veriyordu.
- Yüklenen, sürüklenen ve havuzdan seçilen her görsel kırpma penceresine düşer. Galeride çoklu seçim sırayla kırpılır.
- Kapak alanları referans düzeninde: Web (detay + kart) ve Mobil önizleme, mobil için ayrı görsel, webden kırpılana dönme.
- Düzenleme sayfaları: görsel bölümü ilk bölümün hemen altında; "Arama motoru" bölümü SEO sekmesinde.
- Başlık, açıklama ve sağdaki düğmeler alttan hizalı (641 px ve üstü). Telefon kuralları aynı.
- Antrenör paneli, Fotoğraf ve Video: "Görsel Ekle" ve "Kırp" artık gerçekten çalışıyor.
- Medya Kütüphanesi "Dosya yükle" gerçek dosya alıyor ve listeye satır ekliyor.
- Favicon artık görsel alanı. Reklam defterindeki "Belge eki" artık belge alanı (PDF kabul ediyor).
- Kırpma penceresindeki hatalar giderildi: kapanan pencerenin görünmez çerçevesi tıklamayı yutuyordu; yeni görsele eski görselin kırpması taşınıyordu; tek oranlı alanlarda canlı önizleme yoktu.
- Görsel seçme, kırpma ve kaldırma formu "Kaydedilmemiş değişiklikler var" durumuna geçiriyor.

## Testler (bu Mac'te gerçek Chromium; fare, klavye ve dosya seçiciyle)

Her alanda, alanda bulunan işlemler denendi: yükle, havuzdan seç, odak sürükle, bu oranı düzelt, zoom, hepsini odağa hizala, kırpmadan kullan, mobil ayrı görsel, Esc, kaldır, geri al, sürükle-bırak, hatalı dosya.

| Sayfa | Alan | Sonuç |
|---|---|---|
| antrenor/antrenor.html | Paylaşım görseli | geçti (5/5) |
| antrenor/antrenor.html | Profil Fotoğrafı | geçti (5/5) |
| antrenor/antrenor.html | Çalışma Görselleri | geçti (2/2) |
| antrenor/hizmet.html | Kapak Görseli | geçti (6/6) |
| cekirdek/kimlik-yetki/profil.html | Profil fotoğrafı | geçti (3/3) |
| cekirdek/site-ayarlari/fit-ayarlar.html | E-posta logosu | geçti (5/5) |
| cekirdek/site-ayarlari/fit-ayarlar.html | Favicon | geçti (5/5) |
| cekirdek/site-ayarlari/fit-ayarlar.html | Varsayılan paylaşım görseli | geçti (5/5) |
| cekirdek/site-ayarlari/index.html | Ana logo · koyu zemin | geçti (3/3) |
| cekirdek/site-ayarlari/index.html | Logo · açık zemin | geçti (3/3) |
| cekirdek/site-ayarlari/index.html | Uygulama ikonu ve favicon | geçti (3/3) |
| cekirdek/site-ayarlari/index.html | Varsayılan paylaşım görseli | geçti (4/4) |
| etkilesim/push-duzenle.html | Bildirim görseli | geçti (4/4) |
| hareket/egzersiz.html | Hareket Kareleri | geçti (2/2) |
| hareket/egzersiz.html | Kapak Görseli | geçti (6/6) |
| hareket/egzersiz.html | Paylaşım görseli | geçti (5/5) |
| hareket/kas.html | Kas Görseli | geçti (6/6) |
| hareket/rehber-sayfa.html | Kapak Görseli | geçti (6/6) |
| hareket/rehber-sayfa.html | Paylaşım görseli | geçti (5/5) |
| hareket/terim.html | Paylaşım görseli | geçti (5/5) |
| hareket/terim.html | Terim Görseli | geçti (6/6) |
| kesif/etkinlik.html | Etkinlik Galerisi | geçti (2/2) |
| kesif/etkinlik.html | Kapak Görseli | geçti (6/6) |
| kesif/rota.html | Kapak Görseli | geçti (6/6) |
| kesif/rota.html | Rota Kareleri | geçti (2/2) |
| kesif/salon.html | Kapak Görseli | geçti (6/6) |
| kesif/salon.html | Salon Görselleri | geçti (2/2) |
| program/challenge-duzenle.html | Kapak Görseli | geçti (6/6) |
| program/challenge-duzenle.html | Paylaşım görseli | geçti (5/5) |
| program/donem.html | Kapak görseli | geçti (6/6) |
| program/program.html | Kapak Görseli | geçti (6/6) |
| program/program.html | Paylaşım görseli | geçti (5/5) |
| program/test.html | Kapak Görseli | geçti (6/6) |
| program/test.html | Paylaşım görseli | geçti (5/5) |
| reklam/kreatif.html | Karşılaştırma görseli | geçti (5/5) |
| reklam/kreatif.html | Kombin görseli | geçti (5/5) |
| reklam/kreatif.html | Logo | geçti (5/5) |
| reklam/kreatif.html | Salon görseli | geçti (5/5) |
| reklam/veren.html | Logo · açık zemin | geçti (5/5) |
| reklam/veren.html | Logo · koyu zemin | geçti (5/5) |
| reklam/veren.html | Sahne görseli | geçti (5/5) |
| sosyal-medya/gonderi.html | Gönderi görseli | geçti (4/4) |
| uye/duyuru.html | Duyuru Görseli | geçti (6/6) |
| antrenör · vitrin/gorseller.html | Fotoğraf ve Video | geçti (4/4) |
| site/index.html | Medya Kütüphanesi · Dosya yükle | geçti |
| kesif/etkinlik.html | Var olan sosyal önizlemede "Kırpmayı düzenle" | geçti |
| reklam/defter-satiri.html | Belge eki (kırpma yok) | geçti |

272 sayfa 1440, 1024, 768 ve 390 px'te eski sürümle karşılaştırıldı: JS hatası yok, yeni yatay taşma yok, telefonda başlık aynı. Masaüstünde 223 sayfada düğmeler hizalı; 3 sayfada (antrenör başvurusu, ödeme bilgisi, salon başvurusu) çok düğme olduğu için alt satıra iniyor.

## Açık konular

- v1'den kalan 5 kırık bağlantı v2'de de var: `isletme-paneli/` bu depoda yok (6 dosyada geçiyor).
- Havuzdaki ve örnek kayıtlardaki 8 fotoğraf `fit-gorsel-pilot`tan; o sayfada hâlâ "onay bekliyor" yazıyor.
- Referanstaki etiketleme penceresi (yükle → etiketle → kırp) Fit'te atlandı; yüklenen görsel doğrudan kırpmaya gider.
- Kırpma kartı oranı 16:10 (Fit sitesinin kartları). Galeri 16:10 + telefonda 4:3.
- Reklam veren logolarının dosyası depoda yok; bu kutularda "Önizleme yok" yazar.
- Denetim izi, raporlar ve okur ekranlarında Dada Haber'den kalma örnek metinler var (dokunulmadı). SEO önizlemesindekiler düzeltildi.
- Detay sekmesindeki "Yayın" bölümü sağdaki Yayın kartıyla aynı bilgiyi iki kez soruyor (dokunulmadı).
- `moduller.json` ve `veri/panel.json` kaynaktır; `kayit.js` aynı içerikle güncellendi.

## 18.12.2026 · Revizyon 55–62 ara durum (yayın yok)
- 55/58d/59: Reklam Alanı sayfası dört markada kreatif ve noktaları yalnız özet + bağlantı gösterir; Fit'te yeni Nokta Düzenle (reklam/nokta.html), toplam fiyat noktalardan hesaplanır.
- 56/58e: anahtar grupları tek sütun; 8 panelde 178 grup, sorun 0.
- 54g: ?id= ile doğru kayıt (veri/kayitlar + kayit-doldur.js); 4 yönetim panelinde 293, öteki 4 panelde 119 deneme, sorun 0.
- 57: ortak görsel kutusunun boş hâli dolu hâlle aynı düzende.
- Sürüyor: reklam (54, 57–60), rapor (60.1, 62), capraz (61), talepler (45–47), fit-program (52, 53), diet-rol (53).
- 60.3 kullanıcıya soruldu; cevap gelmeden uygulanmaz.

## 18.12.2026 · Revizyon yayınları (Pages)
- `0886026`: 63a menü adları, 63e/63f Sunum Ayarları (dört marka). Canlıda iki tarayıcıda denendi.
- `25ee510`: Fit program, keşif, antrenör, hareket; Gastro ve Gourmet sihirbazları (52, 53); salon formu ve paketler (48, 49); çapraz kartlar; Fit site. Canlıda 12 sayfa örneklendi.
- Sürüyor: 63b-d, 63h, 64, 65, 66-69, 54, 57, 58, 59 (öteki listeler), 60.4, 61, 62, 45-47, 53 Diet.
- 68: sitede "Danışan Ol" giriş istiyor (önizleme ve canlı kodda aynı); soruya gerek kalmadı.
- `253d746`: 60.1 Rezervasyon Takvimi, 62 Komisyon ve Sponsorlar (Fit, Gourmet, Diet), 61 sektör listeleri; 312 tıklama kontrolü geçti. 61 form sayfaları (veren, kreatif, kampanya) reklam ajanıyla birlikte çıkacak.
- 54, 55, 59 (alan/nokta) ve 61 form sayfaları yayınlandı.
- `62551e1`: 63d (Fit Önizleme, Reklam Teklifleri; Gourmet ve Diet Önizleme), 63h, 64 (dört marka). Menülere eklendi.
- 53 Diet ve Diet Sektörler yayınlandı; Diet menüsüne Sektörler, Aralıklı Oruç, Hoş Geldin Sihirbazı, Ana Sayfa Sırası eklendi.
- 60.4 ve 58d liste kısmı yayınlandı (Kreatifler, dört marka).
- 45, 46, 47 yayınlandı (talep detay bileşeni talep-detay.js ortak-v3 ve dagit listesinde). 70 alındı: antrenor + diyetisyen.
- 66 (antrenör düzeni), 69, 71, 72 yayınlandı (a327c8f). 73 fit-program, 74 fit-site + diet-rol (yeni diet-site/), 75 diet-admin; 70+68 antrenor + diyetisyen.
- 65, 63b, 63c, 57, 58, kampanya ?id= yayınlandı. 76 gastro-gourmet, 77 diet-admin, 78 salon-form.
- 66/67/68 yayınlandı (danisan/ içindeki açık işler ve takvim hariç).
- 76 yayınlandı (takvim ve check-in sayfalarındaki not bağlantıları 73/78/79 ile).
- 59 yayınlandı. diet-site/ hazır, panel ucu (fit-program 73/74) bekleniyor.
- 73 yayınlandı (enerji 1–5 ve site bağlantısı 74 ile gelecek; Form Videoları/Öğün Fotoğrafları menüsü 75 bitene kadar yayında açık).
- 81 yayınlandı. 80 capraz, 82+83 rapor, 82 sayı taraması talepler.
- 70 (Fit), 78 takvim, 79.4 ay görünümü, 76 not çöpü yayınlandı. 70 Diet diyetisyen; kullanıcı onayı (64 ek) fit-hareket düzeltmeleri bitince.
- 82 sayı taraması 1. tur yayınlandı. 2. tur: seans listesi esas (talepler). Yayın kopyasında Diet dis.js eski sürümde tutuldu; 70 Diet ile birlikte alınacak.
- 74 yayınlandı (iki site + iki panel), site mesajları yayında; panel sohbeti (75/77) diet-admin teslimini bekliyor.
- 79 (1–3), 82 Fit sekmeler, 78 canli-genel, 15 Diet, takvim ortak veri yayınlandı. Kaynak klasör tam yolla yazılıyor; yayın kopyası yalnız liderde.
- 80 tamam, 82 sayı zinciri ve Diet sekmeleri yayınlandı. Yayın kopyasındaki gastro-gourmet kapak.js scratchpad/gastro-kapak.js olarak ayrıldı (kaynağı onda).
- 70 Diet hazır; Diet paneli 14 Aralık geçişi (talepler yönetiyor) bitince yayınlanacak. O yayında dis.js tam sürümüyle alınır.
- 84 Fit yayınlandı (panel+site). Diet paneli kapağı gastro-gourmet. medya.js hata bildirimi uyari turune çevrildi (kaynakta; sonraki tam dağıtımda 8 panele gider).
- 82–85 Diyetisyen plan formu yayınlandı (fccd652): kapak, açılır satırlar, admin ile aynı alanlar, Yayına Gönder. Admin onay ekranı (reklam) ve kapağın onaya bağlanması (fit-program sözleşme eki) bekliyor. Kaynağa uygula.sh ile işlendi; öncesi yedek: scratchpad/yedek-diet-program-1936.
- 85 Diet admin onay ekranı yayınlandı; canlı zincir testi: scratchpad/zd85.cjs. Fit admin onayı rapor formu bitirince.
- Antrenör takvimi (79–82) yayınlandı. Kaynağa d82.py ile işlendi, öncesi yedek scratchpad/yedek-takvim-1946. dis.js/panel-ek.css/genel-bakis/index bilerek eski (rapor 85 + diet-admin mesaj bekleniyor).
- 85 Fit site ucu yayınlandı (ff53854).
- f230a53: iki site (öğün notu, diyetisyen.html, hizmet kartı, açılır reklam) yayında.
- 16288fd: 78 Gastro genel bakış + salon etkinliği sekmeli.
- 0b2eb16: Diyetisyen paneli tamamı (70, 75, 77, 79–82, bugün 14.12) + işletme Mesajlar yayında. Antrenör paneli mesajları sırada.
- 86 (salon kapağı/logo): capraz panel, fit-site site ucu (scratchpad/m86). **KULLANICIYA SORMADAN YAYINLAMA**: fit-isletme-v3/salon/*, gourmet-isletme-v3 ve m86 dosyaları yayın kopyasına alınmaz.
- 6fb28c1: Antrenör paneli tamamı (75, 77, 83, 84, 85), Fit admin program onayı ve egzersiz satırları, iki panelde mesaj sayacı, Diet kapak onayı yayında.
- 87–89 (egzersiz +, takvim eski tasarım, müsaitlik sade): **KULLANICIYA SORMADAN YAYINLAMA**; fit-antrenor-v3/takvim, program/egzersizler ve diyetisyen karşılıkları yayın kopyasına alınmaz.
- f830d98: 64/65 üye ve panel kullanıcısı (4 admin), 76 diyetisyen çöp sekmeleri, Diet haftalık menü yayında. Sırada: şablon günleri (rapor, gastro-gourmet), üye kartı tabloları (fit-hareket), 78 formlar (salon-form), işletme rozeti (diet-admin). ONAY BEKLEYECEK: 86, 87, 88, 89.
- 86 BİTTİ, KULLANICI ONAYI BEKLİYOR: donmuş kopya scratchpad/m86/deneme; zincir86.cjs 22/22 (Chromium 1440, WebKit iPhone). Onay gelmeden fit-isletme-v3/salon, gourmet-isletme-v3/mekan, iki genel-bakis ve fit-site m86 dosyaları W kopyasına alınmaz. 87-89 sürüyor.
- 87 ve 88 BİTTİ, KULLANICI ONAYI BEKLİYOR: donmuş kopya scratchpad/m88/deneme; t.cjs 5 ekranda geçti (tek takılan testin Ay görünümünde sayı okumasıydı, haftada 9/33/25/18 doğrulandı). 89 talepler ajanında sürüyor.
- 4d81404: 78in 15 sayfası (4 admin) yayında. Sırada: salon-form ikinci parti (kesif/salon, hareket/egzersiz, 2,5-3 ekranlık sayfalar), reklam formları (reklam yanıtı).
- 74bfb32: 83/85 şablon günleri, kopya, Danışana Ata, onay ekranı kaynak satırı yayında. Bekleyen: Diet program/ + diet-site (Ceren atanmış plan), Fit satılmış paket kuralı (antrenor), bölüm etiketi (fit-site), 78 ikinci parti (salon-form). Rapora: kütüphanede koşu/mobilite hareketi yok; Gastro/Diet kreatifte kalıp kartı seçili gelmiyor.
- fit-site bölüm etiketi yayında (85).
- Fit satılmış paket kuralı yayında.
- 89: talepler kullanımı sadeleştirdi (tek ızgara + gün penceresi), ama görünümü eskiye çevirmişti; kullanıcı "tasarım kalsın" dediği için bugünkü ızgara görünümüne döndürülüyor. SONRA kullanıcıya sorulacak.
- Diet planları (kendi öğünleri), Danışana Ata, Beslenme Planım (Ceren atanmış plan) yayında.
- Kreatif formu kendi alan/kalıbıyla açılıyor (4 marka) yayında.
- 78 ikinci parti (9 form) yayında. Son parti salon-form: kesif/rota, kesif/etkinlik, antrenor/antrenor, beslenme/tarif-form.
- 78 üçüncü parti yayında (admin panelleri). gourmet-isletme-v3/isletme/basvuru.html sekmeli hâli 86 ile birlikte onay bekliyor.
- 89 BİTTİ, KULLANICI ONAYI BEKLİYOR: kabul edilen sürüm scratchpad/talepler/s89/v2; 87+88+89 donmuş kopya scratchpad/m89/deneme (m88/deneme eskidi). m89/t.cjs 5 ekranda 24/24. talepler kaynağı v2ye geri alacak. Yayında kaynaktan değil bu kopyadan al.
- 78 dördüncü parti (rota, etkinlik, antrenör, tarif) ve il/ilçe düzeltmesi yayında. 78 BİTTİ (yalnız gourmet-isletme başvuru sayfası 86 ile bekliyor).
- Kapanış taramaları (yayın kopyası, 0ba717d): kapat, tel, iltest, kartara, sira, renk, tog, nokta, alan4, pil, bag temiz; sira DİKEY 6 bulgu yanlış alarm (kapalı menünün arama alanı). 89 kaynağı talepler tarafından v3e çevrildi, v2ye dönmesi istendi; yayın scratchpad/m89/deneme kopyasından yapılacak.
- Gourmet Kreatif Noktaları sayfası kaynağın moduller.json ve kayit.js dosyalarında yoktu (yayında vardı), eklendi.
- 89 kaynağı v2ye döndü (7 dosya aynı). Son koşular: Fit ekran 325/325 + iPhone 162/162; Diet ekran 212/212 x3, akış 14/14 x3. 86, 87, 88, 89 yalnız kullanıcı onayını bekliyor.
- 86nın yayın onayı bekleyen altı Fit sitesi dosyası: docs/v3/bekleyen/86-fit-site/ (onay gelince fit-site/ içine kopyalanır). Kaynak 18.12.2026 akşamı panel-v3 dalına yerel olarak commitlendi; GitHuba gönderilmedi.
- 19.12.2026: 86, 87, 88, 89 YAYINDA (327c827). 86 admin onay adımı YAYINDA (c085022): Fit Salon Değişiklik Onayları, Gourmet Mekân Değişiklik Onayları. Fit satılmış paket çöp engeli zaten yayındaydı (750cc57), yeniden denendi. Test: docs/v3/test-isletme-gorsel-onay-86.cjs, üç ekranda 72/72. panel-v3 GitHub'a gönderildi (58393c5); bu satırdan sonraki kaynak değişiklikleri henüz commitlenmedi.
- talepler/akis.cjs 78deki sekmelerden önce yazılmış; kapalı sekmeyi açan sürümü docs/v3/test-talep-akis.cjs (202/203, kalan satır kıyas ölçüsünü kapalı sekmede okuyor; sekme açılınca doğru).
- 86 onay adımı kaynağı, testleri ve notları panel-v3 dalına yerel olarak commitlendi; GitHub'a gönderilmedi.
- 90, 91, 92 ve alan denetimi BİTTİ, KULLANICI ONAYI BEKLİYOR (push ve Pages). Fit antrenör + Diet diyetisyen + iki admin. Sözleşme docs/v3/icerik-onay-sozlesme.md; bekleyen Fit sitesi dosyaları docs/v3/bekleyen/92-fit-site/ (onay gelince fit-site/ içine kopyalanır). Testler: onay zinciri 246/246, alan denetimi 369/369.
- Açık kalan: profil ve hizmet formlarına eklenen alanlar panelde duruyor, siteye bağlanmadı (önizlemede yalnız egzersiz, challenge ve program fiyatı siteye kadar gider). Diyetisyen profilindeki örnek menü açıklamasının kaynağı doğrulanmadı.
- 104 (salon Sayfa İstatistikleri) BİTTİ, yayın onayı bekliyor. 93-103 öbür oturumdan not olarak geldi, bu oturumda başlanmadı; kullanıcıya soruldu.
- 93 (galeri düğme boşluğu), 94 (sağ sütun kırpılmaz, kendi içinde kaymaz; sekiz panel), 99 (elle yazılan tarih kalmadı; "ay ve yıl" seçimi, Süresiz kutusu, takvimde yıl seçimi), 105 (sitede İleri/Geri banner'a atmaz; docs/v3/bekleyen/105-fit-site/) BİTTİ. Test: docs/v3/test-ortak-93-94-99-105.cjs. Egzersiz ve challenge formundaki çift bildirim de düzeldi.
- 95 (sekmeler), 96, 97, 101, 103 (çalışma saati satırı, güne kopyala, ders takvimi ve kaydı), 98, 100 (şube seçici, konum ve iletişim), 102 (haftalık plan) ve 107 (salon girişi, "Bu işletme senin mi?", salon başvurusu ve sahiplenme) BİTTİ, yayında değil (19.12.2026). Testler geçti, kaldı 0: 95 615, 96-103 248, 98 261, 100 208, 102 309, 107 457, 93/94/99/105 723. Testler docs/v3/test-*. Yayın izni: kullanıcı öbür oturuma "Hepsi bittikten sonra direkt canlıya alsın" yazdı (yalnız önizleme deposu: panel-v3 push ve main, yayın kopyası dada-panel-onizleme-v3-yayin). Akış dokümanlarının (docs/v3/akis-*.md) GitHub'a gönderilmesi ayrıca onay ister; bu yüzden commit edilmedi.
- 109 (set takibinde Zorluk kalktı, tekrar ve kg ayrı alan) ve 110 (üç antrenman düğmesi, Programlarım ve İlerlemem gerçek kayıttan) BİTTİ, yayın bekliyor. Ortak mantık `docs/v3/bekleyen/110-fit-site/assets/js/fit-gunum.js`: biten günler `dm_fit.program.yapilan`, bugüne ve güne eklenenler `dm_fit_ek_v1`. Test: `docs/v3/test-program-kayit-110.cjs` (74 x 3). Aynı gün iki kez sayılmaz; hareketler tek tek bitince de gün tamamlanır.
- Fit sitesi yayın sırası: `docs/v3/bekleyen/` 92, 105, 107, 109, 110 klasörleri sırayla `fit-site/` üstüne kopyalanır (110'daki `yama.py` hariç), en son `python3 -I docs/v3/bekleyen/110-fit-site/yama.py <fit-site>` çalıştırılır. yama.py 13 üye sayfasında örnek verinin üyenin kaydını ezmesini önler; ikinci kez çalışırsa dokunmaz.
- 110 eki: "Haftanın sonuna al" antrenmana haftanın son boş gününü verir (`tasimalar`), "Atla" günü `dm_fit.program.atlanan` listesine yazar (yüzde artmaz, sonra yapılabilir, yalnız atlananlar kalınca sıra onlara döner). Bitirme penceresi gövdeye taşındı; çerez bildirimi ve reklam üstüne binmez. Test: docs/v3/test-kacan-gun-110.cjs 81/81.
- Hâlâ örnek veriyle duran üye sayfaları: Egzersizlerim, Enerji Defteri, Challenge'larım, Rozetlerim, İlerlemem'in ölçüm ve test sekmeleri. Karar kullanıcıda.
- Akış dokümanları `docs/v3/akis-*.md`; tek PDF: `node docs/v3/akis-pdf.cjs [çıktı]`.
- **19.12.2026: 90-110 YAYINDA** (main f7e193e0, panel-v3 3eb1ffd7; kullanıcı onayladı). Yukarıdaki "yayın bekliyor" ve "onay bekliyor" notları 90-110 için kapandı. Canlı duman testi 82 sayfa, 1440 + 390 + WebKit iPhone kaldı 0; canlıda kaçan gün testi 81/81. Gerçek iPhone'da denenmedi.
- Yayınla gelen son düzeltmeler: altı listede arama sonuçsuzken bilgi satırı (dört panelde Çapraz Kartlar, Gastro Kids uzmanlar); Gourmet işletme açılış sayfasının sekme adı. Bilinen: Gourmet admin kreatif-nokta örnek kaydında görsel yok (test-reklam gourmet 2 kaldı, eski).
- Kullanıcı kararı: akış dokümanları ve PDF GitHub'a gitmez, yalnız yerelde (`docs/v3/akis-*`, `docs/v3/hedef-*`, `docs/v3/*.pdf`). Kullanıcının istediği doküman olması gereken akış: `node docs/v3/hedef-pdf.cjs docs/v3/DadaFit-Nasil-Calisir.pdf`.
- 111 (dört yönetim panelinde menü yerleri aynı) YAYINDA (19.12.2026, main 3c0fbe4c, panel-v3 c4a76544); canlıda 98/98 üç ekranda, duman 82 sayfa temiz. Taksonomi: Sistem grubunda, Site Ayarları'nın hemen altında; Site Ayarları sayfasında da düğmesi var. Reklam Alanları, Reklam ve Sponsorluk, Reklam Teklifleri (Diet'te Sektörler, Komisyon, Önizleme kaydı da): Reklam Satışı. Rozetler ve Kademeler: Üyeler ve Etkileşim. Ortak grupların satır sırası dört panelde aynı. Dosya adresleri ve roller değişmedi.
- Menü sırasının tek kaynağı `moduller.json` içindeki `menu_sirasi`; değişince `python3 -I ortak-v3/arac/menu-esitle.py`, sonra `ortak-v3/dagit.py`. Test: `docs/v3/test-menu-111.cjs` (1440, 390, iphone).
- 111 eki 2 YAYINDA (kullanıcı: "header'daki menüyle eşleşecek, ayrı ayrı olsun"): sol menünün markaya özel başlıkları sitenin üst menüsüyle birebir. Gastro: Tarifler, Ne Pişirsem?, Dolapta Ne Var?, Püf Noktaları, Mutfak Sırları (Dolapta Ne Var? ayarları Ne Pişirsem? içindeki sekmeden kendi sayfasına taşındı: tarif/dolapta-ne-var.html; eski sekme adresi oraya gider). Fit: Challenge ve Etkinlikler ayrı. Gourmet: Mekânlar, Mekân Bul, Gurme Lezzetler, Dada Route, Etkinlikler.
- 112, 113, 114, 115, 116 YAYINDA (19.12.2026, main ade6190c, panel-v3 326d84d5), kullanıcı isteğiyle test beklenmeden.
- 119 (kullanıcı): tek satırlık menü gruplarının başlığı yok, satır doğrudan menüde (menu-esitle.py, menu-isletme.py, reklamveren/kabuk.cjs kuralı). test-menu-111.cjs eski başlıkları bekler, uyarlanmadı.
- 117 (DadaFit akış raporundaki eksik ekranlar ve kopuk adımlar) BAŞLAMADI: öbür oturumdan gelen "Evet. Kapatmaya başla." sözünün neye yanıt olduğu görünmüyor; kullanıcıya soruldu.
- 111 eki (9f480f79, YAYINDA, main d2414556; canlıda 118/118 üç ekranda): markaya özel menü grupları sitenin üst menüsüyle aynı grupta ve sırada (Diet, Fit, Gourmet, Gastro). Üst menüde olmayan ekran silinmedi: ödeme ve paketler "Satış", kalanlar "Diğer İçerikler". Düzen `menu-esitle.py` içindeki MARKA listesinde; değişince `--kur` ile koş.
- 112 (Reklam Veren Paneli ve admin'de Reklam Geri Bildirimleri) SÜRÜYOR: sözleşme `docs/v3/reklamveren-sozlesme.md`, üç ajan. Menüdeki "Reklam Geri Bildirimleri" satırı 112 ile birlikte yayına çıkar.
- 113 (İstatistikler ana bölümü: Site İstatistikleri, Ziyaretçiler, Etkileşimler; GA4) SÜRÜYOR: "istatistik" ajanı. Menü satırları hazır.
- Bilinen: yönetim panelinde kampanya listesindeki gösterim ile rapor sayfasındaki örnek sayı aynı kampanyada tutmuyor (Gastro, Diet); kullanıcıya bildirilecek.
- 114 (Gourmet işletme ve Fit salon panelinde Mekân/Salon Bilgileri tek ekran, sekmeli; menü ve rezervasyon ayarları da içeride, etkinlikler ve şubeler solda; iki panel aynı düzen) SÜRÜYOR: "mekan" ajanı.
- 115 (iki işletme panelinde ayrıntılı istatistik, Gastro raporu düzeyinde) SÜRÜYOR: "isletme-istatistik" ajanı.
- 112'de reklam veren paneli dört markada ayrı klasör ve ayrı giriş linki; raporda dördü ayrı ayrı verilecek.
- YAYIN İZNİ (19.12.2026, kullanıcı): "Her biri hazır oldukça ayrı ayrı çıksın. Bekletmesinler birbirlerini." 112, 113, 114, 115 testi temiz geçtikçe tek tek önizlemeye (panel-v3 ve main) çıkar. Sayfası hazır olmayan menü satırı yayın kopyasına alınmaz.
- 112 eki (kullanıcı): reklam veren panelinde dışa aktarma yok; rapor yalnız "PDF Görüntüle". Admin raporu aynen kalır. "rapor" ajanına iletildi.
- 116 (Fit sitesi üye tarafında Antrenmanlarım; "Antrenmanı Bitir" oraya kaydeder) SÜRÜYOR: "antrenmanlarim" ajanı. Çıktı docs/v3/bekleyen/116-fit-site/; yayın kopyasındaki fit-site/ üstüne uygulanır (depodaki fit-site/ eski).
- YAYIN KURALI (19.12.2026, kullanıcı): "Biter bitmez canlıya alsın. Test yapmasın. Direkt canlıya çıkart." Kapsam önizleme deposu (panel-v3 ve main). Yayın notunda test edilmediği söylenir.
- 114/115 düzeltmesi (kullanıcı): iki işletme paneli birbirinin kopyası olmayacak; kendine özgü bölümler kalır, ortak kısımlar ortak bileşenle tutarlı.
- 118 (Gastro, Gourmet, Diet statik site zipleri: hangi sayfaya tıklanırsa tıklansın tasarımıyla açılsın) SÜRÜYOR: "statik-paket" ajanı. Çıktı ~/Desktop/Dada-Statik-Siteler/; GitHub'a gitmez, eski zipler değişmez.
- 118 eki (kullanıcı): Masaüstünde "Dada Mentor En Güncel Arayüz HTML'leri" klasörüne ŞİMDİ yalnız web siteleri (1-Web-Siteleri, "statik-paket" ajanı). Panellerin HTML ve zipleri ("ben okey verdikten sonra… ama şimdi değil") kullanıcı revizeleri görüp onay verince çıkarılır; o zaman: `X=<geçici klasör> python3 -I ortak-v3/arac/paket.py <panel> …` (12 panel tanımlı, yayın kopyasından alır).
- PANEL HTML PAKETİ SIRASI (kullanıcı, 19.12.2026): grup grup link ver, kullanıcı onaylayınca YALNIZ o grubun HTML ve zipini çıkar: 1) dört yönetim paneli, 2) diyetisyen + antrenör, 3) spor salonu + işletme, 4) dört reklam veren paneli. 1. grubun linkleri verildi, onay bekliyor.
- 118 kaynağı kullanıcının gösterdiği üç zip: Masaüstündeki dadagastro, dadadiet-view ve dadagourmet statik 2026-12-13 (1).
- 120 (kullanıcı): açık menü grubunun oku da görünür ve çalışır (kabuk.css + ortak kabuk.js); sayfa açılırken etkin grup yine açık gelir. On iki panelde.
- 121 (kullanıcı: "reklamlarım olsun onun ismi"): reklam veren panelinde Kampanyalarım → Reklamlarım, üst başlık Reklamlar; panelin kendi metinlerinde kampanya → reklam. Performansım sayfasındaki ortak rapor metinlerinde "kampanya" kaldı (yönetim raporuyla ortak).
- 118: DadaFit sitesi masaüstünde (1-Web-Siteleri/DadaFit-Site, klasör + zip; paket.py fit-site). Gastro, Gourmet ve Diet statik-paket ajanında.
- KULLANICI KURALI (19.12): bütün hatlar paralel, biri öbürünü beklemez. Ajanlar: panel=123 (Hesap Ayarları'nda marka bilgisi), mekan=işletme/salon tutarlılığı, uzman-tutarlilik=antrenör/diyetisyen tutarlılığı, statik-paket=118. 122 (reklam veren raporu yönetimdeki kadar ayrıntılı) kullanıcıdan teyit bekliyor.
- 122 ONAYLANDI (kullanıcı, doğrudan): reklam veren Performansım + Raporlarım yönetimdeki rapor kadar ayrıntılı, yalnız kendi reklamları, dışa aktarma yok, yalnız "PDF Görüntüle". rapor ajanında.
- 118: kullanıcı egzersiz-kutuphane-v1'de yazı tipi değişmiş mi diye sordu. Chrome ve Safari motorunda önizlemeyle aynı çıktı; yine de paket.py yazı tiplerini stil dosyasının içine gömüyor (tarayıcı disk engeline takılmasın). Fit paketi yenilendi; statik-paket çıktılarında da aynısı yapılacak.
- İşletme/salon tutarlılığı YAYINDA (mekan ajanı). rapor.js'in 122'deki yarım hâli bu iki panele alınmadı; 122 bitince dagit.py bu iki klasör için de koşulmalı. Karar bekleyen: Beklemede/Bekliyor adı; bildirimlerde Yeni değerlendirme + Yeni yorum çift anahtarı.
- 124 YAYINDA: reklam veren panelinin rozeti ve adı "İş Birliği", giriş başlığı "İşletme girişi", yan yazılar iş birliği dilinde (kabuk.cjs ETIKET, girisYan; sayfa-hesap.cjs). Yayın kopyasına metin olarak uygulandı; panel-v3 HTML dosyaları 123 ile birlikte yeniden üretilince gelir.
- 125: masaüstü düzeni marka bazlı: ~/Desktop/DadaMentor/<DadaGastro|DadaGourmet|DadaDiet|DadaFit>/<Marka>-<Public-Site|Yonetim-Paneli|Reklam-Is-Birligi|Isletme-Paneli|Spor-Salonu-Paneli|Antrenor-Paneli|Diyetisyen-Paneli> (klasör + zip). paket.py buna göre. Paneller yine grup onayından sonra.
- 123 YAYINDA: reklam veren Hesap Ayarları > Marka Bilgileri sekmesinde künyesini düzenler (marka-alan.cjs alanları yönetim formundan okur; kayıt dadaReklamVerenMarka:<marka>:<hesap>; yönetim ekranı reklam-gb-admin.js ile gösterir, son kaydeden geçerli). Yönetim kaydında boş olan alan zorunlu sayılmaz. Bilinen: Diet yönetim formunda Eti Lifalif web adresi bozuk örnek veri; Gourmet Sofra Mutfak logosuz.
- 122 YAYINDA: reklam veren Performansım + rapor sayfası yönetimdeki raporun sekmeleriyle (rapor.js verenKipi); PDF Görüntüle dosyaları ortak-v3/rapor/veren-pdf. Fit te günlük/cihaz/dil/üyelik/konum ölçümü yok, "ölçümü yok" ekranı çıkar. Açık: Gastro Reklamlarım da A101 Kapıda 0 yazıyor, ölçüm yok ("—" olmalı). 4. grup (reklam veren) HTML onayı istendi.
- Antrenör/diyetisyen tutarlılığı YAYINDA (uzman-tutarlilik ajanı). Diyetisyen plan şablonunda Sil artık çöpe taşır. Açık: diyetisyen fiyat alanı "7500", antrenörde "₺7.500,00" (ortak para alanı euro bölgede yanlış olur). 2. grup HTML onayı istendi.
- 126 (kullanıcı isteği, geri-bildirim ajanında): marka için üretilen içerik (Gastro: tarif, püf noktası) markanın paneline onaya düşer; onay/düzeltme/ret yönetime döner; yönetimde "Marka İçerikleri". 1. ve 4. grup panelleri bununla değişecek, HTML paketleri bundan sonra çıkarılırsa tek seferde olur.
- 123 DÜZELTME (kullanıcı: "temsilcisini, logosunu, marka ismini değiştiremez, sadece görüntülesin"): Hesap Ayarları kişisel ve marka bilgileri SALT OKUNUR, düzenleme yalnız yönetimde. Bildirim ve şifre düzenlenir. marka-alan.cjs ve yönetim bölümü kaldırıldı. Yukarıdaki 123 notu geçersiz.
- 127 YAYINDA: logonun yanındaki panel adı kutusuz; marka renginde ince çizgi + sade yazı (ortak-v3/css/v3.css sonu; panellerin dis.css ve gourmet-olcu.css kuralları kalktı). Kullanıcıya öbür iki seçenek de gönderildi (alt satır, renk dolgulu).
- 128 YAYINDA (kullanıcı: "tekrar eden içerikleri kaldır"): reklam veren Hesap Ayarları sekmesiz; yalnız e-posta bildirimleri ve şifre. Marka bilgileri Marka Künyesi sayfasında, kişi bilgileri Temsilciler sayfasında. 127 rozeti yedi panelde; dört yönetim panelinde logonun yanında etiket yok.
- 127 DÜZELTME (kullanıcı: "hizalı gözüksün, o kadar kalın dikey çizgi kullanma"): yazı ve çizgi logonun taban çizgisinde (tema --logo-taban: diet .916, fit 1, gastro ve gourmet .819), çizgi 1px soluk beyaz, yazı 15px.
- 129 YAYINDA (kullanıcı: "sol taraflar dark solid olmayacak, görsel koy arkaya"): giriş, çıkış ve şifre ekranlarının sol yanında markanın kendi sitesinden fotoğraf (tema/giris.webp), üstünde koyu geçiş. On iki panel. Kaynak: Gastro, Gourmet ve Diet sitelerinin, Fit sitesinin giriş sayfası fotoğrafları.
- 127 SON HÂLİ (kullanıcı: "bir tık önceki hali iyiydi"): yazı 13px, çizgi marka renginde ama 1px; yazının ve çizginin ortası logo harflerinin ortasında (tema --logo-orta). Taban çizgisi hizası geri alındı.
- 126 YAYINDA: iş birliği panelinde Reklamlar > İçerik Onayları (icerik/index.html, detay.html: Onayla, Düzeltme İste, Reddet), yönetimde reklam grubunda Marka İçerikleri (Gastro reklam-satis, Gourmet ve Fit reklam, Diet site klasörü). Kaynak: ortak-v3/js/marka-icerik*.js, ortak-v3/marka-icerik, reklamveren/sayfa-icerik.cjs. İçerikler örnek.
- 130 YAYINDA (kullanıcı: "tutarlı olacak… Salon Bilgileri Genel Bakış altında, diğerinde Mekân Sayfası altında"): iki işletme panelinin menüsü aynı iskelette (Mekân/Salon Sayfası: bilgiler, Şubeler, Etkinlikler; Talepler ve Yorumlar; İşletme; Hesap ve Destek); markaya özel gruplar arada. Kaynak ortak-v3/arac/menu-isletme.py DUZEN. Fit te Değişiklik Talepleri ve Başvurular sayfası yok. Antrenör ve diyetisyen menüsü zaten aynı iskelette.
- 118 eki (kullanıcı: "niye eski paneli çekmiş"): site paketlerinde eski panel ekranı yok; panele giden bağlantı yayındaki V3 paneli açar (paket.py fit-site; Gastro, Gourmet, Diet statik-paket ajanında).
- 131 YAYINDA (kullanıcı: "neden listeler hizalı değil"): bütün listelerde işlem sütununun başlığı görünür ve düğmelerle aynı sağ hizada; boşluk bütün sütunlara dağılır (v3.js denge, .is-dengeli), ilk sütundaki adlar kısalacaksa eski düzen kalır. Kaynak ortak-v3/css/v3.css + js/v3.js.
- 127 son hâl (kullanıcı: "dediğim hizalama yapılıyor mu"): panel adının alt çizgisi logodaki harflerin alt çizgisinde, çizgi "d" harfi boyunda 1px; temada --logo-ust/--logo-taban. Diet yönetimde "Ana Sayfa Sırası" → "Ana Sayfa Düzeni".
- 132 (kullanıcı: "hizalı olacak tamam mı… hepsini denetlettir"): on iki panelin menüleri tarandı; ortak sayfaların simgesi ve başlığı eşitlendi (Diet 10, Gourmet 1+5, Gastro 4, Fit salon 1). Liste durum adları ve sütun sırası ayrıca eşitleniyor.
- 126 düzeltmesi YAYINDA (kullanıcı: "gastroda olacak sadece", "liste dolu olsun", "burda marka seçebilsin"): İçerik Onayları/Marka İçerikleri yalnız Gastro; 32 hesabın hepsinde dolu liste; seçili marka sekme başına tutulur (başka sekmede marka değişince liste boşalıyordu); yönetimde marka seçici.
- **133 (19 Aralık):** Dört grupta liste adları, sütunları ve sırası eşitlendi. Yönetim: Üye, İstatistik, Sosyal, Site, Sistem. Diyetisyen/antrenör: danışan sekmeleri, durum adları, fiyat yazımı, İstatistikler Program sekmesi. İşletme/salon: şube, etkinlik, belge, özel gün, görsel; salona Değişiklik Talepleri ve Başvurular eklendi. 1060 ekran 1440 genişlikte hatasız ve taşmasız açıldı. Denenmedi: gerçek Safari, telefon.
- **134 YAYINDA** (patron kararı, kullanıcı: "Chat olmaz… e posta olarak düşüyor"): Destek Talepleri sohbet değil. Dört üye panelinde talep + durum + "Yanıtımız e-posta adresinize gönderilir"; dört yönetimde "E-posta Yanıtı" formu, gönderilen e-postalar, iç not. Kaynak: ortak-v3/js/destek.js, ortak-v3/css/destek.css. Danışan mesajları ayrı, dokunulmadı.
- **133 eki:** dört yönetimin Paketler, Satış ve Reklam listelerinde durum adları ve sütunlar eşit (Arşivlendi, Onay bekliyor, Planlandı).
- **118 eki:** panel paketlerinde bütün sayfalar Sayfalar/ içinde yan yana (Safari yalnız sayfanın kendi klasörünü okur); ortak-v3/arac/paket.py + duz.js.
- **134 eki YAYINDA:** reklam geri bildirimlerinde de sohbet yok (dört iş birliği + dört yönetim); düzen destekle ortak (destek.js). Durumlar: Açık, İnceleniyor, Yanıtlandı, Çözüldü, Kapatıldı.
- **118 eki:** üç sitede uzantı .html, sitenin ana sayfası Sayfalar/ana-sayfa.html; masaüstünde DadaMentor klasörü ve DadaMentor.zip.
- **Dada Fit mobil uygulama tasarımı (21.12.2026):** mobil-kokler/fit-uygulama.html, ayrı önizleme sitesi gaviaworks-dev/dadafit-mobil-tasarim. Kullanıcı: "tutarlılık için ben böyle tek tek hata mı yakalayacağım" → ortak ekranların içi Diyet, Gastro ve Gourmet ile yan yana karşılaştırılıp eşitlendi (uygulama/aile.css). Kurallar mobil-kokler/docs/fit-uygulama-sozlesme.md. Önizlemeye her yeni gönderim kullanıcının onayıyla.
  - **21.12.2026 akşam:** Anatomi'de kart şeridinin arkasındaki geçiş hafifledi; bütün yazılar iki yana yaslı ve Türkçe heceli, uzun yazılarda önemli yerler kalın (`mobil-kokler/uygulama/e-metin.js`, genel kural). Yayında: `b177068` + `00c2e5d`. Test: 640 görünüm × 3 ortam kalan 0; 15.106 dokunuş, düğmesiz açılış ekranı dışında uyarı yok.
  - **Anatomi kararı:** Kullanıcı alternatife gerek olmadığını söyledi; yayındaki asıl Anatomi ekranı kalıyor. Beş alternatif kullanıcının isteğiyle yayından kaldırıldı (`fc88171`); dosyaları `mobil-kokler/arsiv/anatomi-alternatifleri/` içinde. Yayında 142 ekran, 629 görünüm var.
  - **Ders:** `paketle.cjs` hedefteki `liste.html` dosyasını siler; her paketten sonra `liste.cjs` yeniden çalıştırılır.
  - **Açık:** kalan ekranların Gastro, Gourmet ve Diyet mobil uygulamalarıyla karşılaştırma listesi.
