# Ana sayfa özelliklerinin karşılığı (20 Aralık 2026)

Kullanıcı sorusu: ana sayfa alternatiflerindeki özelliklerin Fit'te gerçek karşılığı var mı?

52 özellik: 14 var, 26 kısmen var, 12 yok.

- **Var:** üye tarafında çalışan ekranı ve verinin tutulduğu yer var. Kayıt önizlemede tarayıcıda durur, sunucu yok.
- **Kısmen:** bir bölümü var, eksiği yazılı.
- Yalnız mobilde çizilmiş olmak karşılık sayılmadı.
- Kanıtlar canlı sürümden (`v3-yayin` dalı); `panel-v3` dalındaki `fit-site` daha eski.
- `*` olan satırın güveni düşük, tarayıcıda denenmeli.

## Yok (12)

| Özellik | Ne ister | Ne eksik | Veri | Kanıt |
|---|---|---|---|---|
| Arkadaşın bugünkü antrenmanı | Yeni ekran ve veri | Arkadaş listesi ve arkadaşın planını gösterme izni yok |  | fit-site/profil-v1.html:3684 takip kaydedilmiyor, arkadaş listesi oluşmuyor<br>fit-site/kullanici-profili-v1.html:67 yalnız bitmiş antrenmanlar, örnek |
| Dönüşüm, bugün ve önerilen hâlin | Yeni ekran ve veri | Yağ ve kas ölçümü, yapay zekâ servisi, fotoğraf izni ve saklama yok | Kilo: dadaCheckin:fit | fit-site/fit-ilerlemem.html, İlerleme Fotoğraflarım yalnız örnek iki kare<br>fit-site/assets/js/fit-check-in.js:12 yağ ve kas alanı yok |
| Dönüşüm, 3B figürle | Yeni ekran ve veri | Yağ ve kas ölçümü, hedef kuralı ve üyenin ölçüsüne göre değişen figür yok | Kilo: dadaCheckin:fit | fit-site/fit-ilerlemem.html, İlerleme Fotoğraflarım yalnız örnek iki kare<br>fit-site/assets/js/fit-check-in.js:12 yağ ve kas alanı yok |
| Kas toparlanma yüzdesi | Yeni ekran ve veri | Kas başına toparlanma yüzdesi ve hazır olma süresi hesaplanmıyor | Hesap yok; ham kaynak olabilir: dm_fit_seans_v1 | fit-site/fit-ilerlemem.html:19616 yalnız test metni<br>fit-site/assets/js/fit-ilerlemem-kayit.js:35 yalnız çalışan set sayısını boyar |
| Günlük öneri kartları | Yeni ekran ve veri | Günlük öneri üretimi ve kart tercihi kaydı yok |  | fit-site/dadafit-hub-v1.html:909 ana sayfa kartları sabit, kişiye göre üretilmiyor |
| Saat çizelgesi, boş saate antrenman | Yeni ekran ve veri | Saat çizelgesi yok; uygun saat kutuları da kaydedilmiyor |  | fit-site/fit-hareket-profilim.html:19995 düğme kayıt yapmıyor |
| Arkadaş kareleri, ortak kare | Yeni ekran ve veri | Arkadaş fotoğraf karesi ve ortak kare yok; yalnız paylaşım görseli var |  | fit-site/antrenman-ozeti-v1.html:96 başka uygulamaya paylaşım kartı |
| Seans süresini artırıp azaltma | Yeni ekran ve veri | Süreye göre kısalıp uzayan antrenman yok; oluşturucu süre sormuyor |  | fit-site/antrenman-olusturucu-v1.html:847 sorularda süre yok<br>fit-site/hareket-sureye-gore-v1.html:270 yalnız yazı |
| Antrenman müziği | Yeni ekran ve veri | Müzik bağlantısı ve tempo listesi sitede de admin’de de yok |  | fit-site/hareket-sureye-gore-v1.html:295 sitede yalnız bu tür cümle geçiyor |
| Kartları ekleme, taşıma, kaldırma | Yeni ekran ve veri | Kart ekleme, taşıma, kaldırma ve düzen kaydı yok |  | fit-site/dadafit-hub-v1.html:909 kartlar sayfada sabit sırada |
| Saatlik enerji, en iyi saat | Yeni ekran ve veri | Saatlik enerji tahmini ve en iyi saat hesabı yok |  | fit-site/assets/js/fit-check-in.js:88 enerji yalnız haftalık tek not |
| Haftanın sevilen salonları* | Yeni ekran ve veri | Haftanın salonu ve kaç kişinin gittiği bilgisi yok |  | fit-site/challenge-merkezi-v1.html:253 yakın örnek: giriş sıralaması, sayı yok |

## Kısmen var (26)

| Özellik | Ne ister | Ne eksik | Veri | Kanıt |
|---|---|---|---|---|
| Antrenmanı 20 dakikaya indirme* | Yeni ekran ve veri | Hafifletilmiş gün yalnız örnek kart; süre seçimi ve kısaltılmış liste yok |  | fit-site/hesabim-ozet-v1.html:68 örnek hafif gün kartı, düğmesi normal antrenmanı açar<br>fit-site/assets/js/fit-antrenman-ekrani.js:47 kısaltma bilgisi okunmuyor |
| Bugünün saatini değiştirme | Yeni ekran ve veri | Saat bütün program için; yalnız bugünün saati ayrıca değişmiyor | dm_fit.program.saat | fit-site/fit-programlarim.html:23619 saat seçimi kaydediliyor<br>fit-site/fit-programlarim.html:19638 tek saat, bütün program için |
| “Bugün nasılsın” ile ağırlık ayarı | Yeni veri | Soru var; yanıt saklanmıyor, antrenmanın set ve ağırlığı değişmiyor |  | fit-site/dadafit-hub-v1.html:905 soru ve Kaydet düğmesi<br>fit-site/hesabim-ozet-v1.html:69 hafif, normal, güçlü gün örnek<br>docs/v3/akis-uye.md:321 karar: kaynağı gelene kadar gizlensin |
| 100 üzerinden hazırlık puanı | Yeni ekran ve veri | Yalnız üç örnek gün hâli var; puan, uyku ve nabız hesabı yok |  | fit-site/hesabim-ozet-v1.html:69 puansız örnek şerit<br>docs/v3/akis-uye.md:321 veri kaynağı yok<br>docs/v3/akis-uye.md:161 cihaz verisi gelmiyor |
| Arkadaşla birlikte başlama, hatırlatma | Yeni ekran ve veri | Kurma ekranı örnek; davet, haber ve hatırlatma gerçekten gitmiyor |  | fit-site/challenge-v1.html:1101 şimdi ya da saat seç, davet; örnek<br>fit-site/antrenman-ekrani-v1.html:88 birlikte antrenman yalnız tasarım durumu |
| Arkadaşla haftalık görev* | Yeni ekran ve veri | Arkadaş challenge’ı örnek; iki kişinin ortak haftalık toplamı yok |  | fit-site/challenge-merkezi-v1.html:247 arkadaş challenge’ı örnek kart<br>fit-admin-v3/moduller/program/challenge-duzenle.html:29 görev kişi başına sayılıyor |
| Gün serisi, dinlenme bozmaz | Yeni veri | Seri sayılıyor ama dinlenme günü bozuyor; üst sayaç en uzun seriyi gösteriyor | dm_fit.gecmis · assets/js/fit-rozet.js | fit-site/assets/js/fit-rozet.js:232 yalnız art arda günleri sayar<br>fit-site/assets/js/fit-ortak.js:137 üst sayaç en uzun seriyi alır<br>docs/v3/akis-uye.md:313 telafi kuralı yalnız öneri |
| Hareket detayı ve videosu | Yeni veri | Detay ve liste var; video yok, sitede yalnız 25 hareket | admin alanı hareket-videosu | fit-site/egzersiz-detay-v1.html:471 video yerinde "yakında" yazısı<br>fit-admin-v3/moduller/hareket/egzersiz.html:37 video alanı admin’de hazır<br>fit-site/egzersiz-kutuphane-v1.html:373 25 kart; mobil çizim 1.240 diyor |
| Ağırlıkların yeniden ölçülmesi | Yeni ekran ve veri | Tekrar ve süre artıyor; ağırlık ölçümü ve otomatik ağırlık artışı yok | assets/js/fit-program-veri.js artis, sureArtis | fit-site/assets/js/fit-program-veri.js:148 programda tekrar ve süre artışı<br>fit-admin-v3/moduller/program/program.html:31 admin’de yalnız tekrar, süre, set<br>fit-site/assets/js/fit-antrenman-ekrani.js:25 önceki ağırlık aynen gelir |
| Dünkü antrenmana göre esneme | Yeni ekran ve veri | Esneme içeriği var; dünkü antrenmana göre seçilmiyor | Öneri kaydı yok; dünkü kaslar dm_fit_seans_v1 içinde | fit-site/hareket-isinma-soguma-v1.html:7 genel rehber yazısı<br>fit-site/assets/js/fit-program-veri.js:60 hazır esneme programı |
| Günlük uyku ve hatırlatma | Yeni ekran ve veri | Yalnız haftalık check-in’de soruluyor; günlük kayıt ve hatırlatma yok | dadaCheckin:fit (haftalık uyku saati) | fit-site/assets/js/fit-check-in.js:88 haftalık uyku saati alanı<br>fit-site/bagli-uygulamalar-v1.html:260 izin anahtarı, cihaz verisi gelmiyor<br>docs/v3/akis-uye.md:161 cihaz eşitleme KOPUK |
| Adım ve yürüyüş | Yeni veri | Elle giriliyor; telefondan ve saatten otomatik adım gelmiyor | dm_fit.gecmis[].metrik.adim, km | docs/v3/akis-uye.md:158 elle aktivite ölçüldü: BAĞLI<br>fit-site/fit-enerji-defterim.html:23357 adım kaydı yazılıyor<br>docs/v3/akis-uye.md:161 cihazdan adım gelmiyor |
| Öğün ve kalori | Yeni veri | Harcanan kalori elle aktiviteden; öğünler örnek, Gastro bağlantısı yok | Harcanan: dm_fit.gecmis[].kcal · alınan: yok | fit-site/fit-enerji-defterim.html:19595 öğün bölümü örnek<br>fit-site/fit-enerji-defterim.html:23048 harcanan kalori kaydı<br>docs/v3/akis-uye.md:164 ana sayfa ile defter aynı değil |
| Arkadaş antrenman akışı, alkış | Yeni ekran ve veri | Alkış ve paylaşılan antrenman örnek; arkadaş akışı ve kaydı yok |  | fit-site/kullanici-profili-v1.html:67 örnek liste<br>fit-site/challenge-v1.html:1105 örnek akış |
| Arkadaş ekleme, takip | Yeni ekran ve veri | Takip düğmesi var; kaydetmiyor, takip edilenler listesi yok |  | fit-site/profil-v1.html:3684 yalnız ekranda değişir, yenileyince gider<br>fit-site/fit-hesabim.html:19643 yalnız gizlilik seçeneği |
| Arkadaş ve salon sıralaması | Yeni ekran ve veri | Liderlik tablosu örnek; arkadaş ve salon içi sıralama yok |  | fit-site/assets/js/fit-rozet.js:573 uydurma satırlar<br>docs/v3/akis-uye.md:275 KOPUK, örnek veri |
| Koşu kaydı, tempo | Yeni ekran ve veri | Mesafe ve süre elle giriliyor; canlı koşu kaydı ve tempo yok | dm_fit.gecmis[].metrik (km, dk) | fit-site/fit-enerji-defterim.html:23356 koşu mesafe ve süresi yazılıyor<br>fit-site/assets/js/fit-challenge.js:147 konumla ölçüm yok<br>fit-site/antrenman-ekrani-v1.html:94 sesli koşu yalnız tasarım durumu |
| Kişiye göre tek seans önerisi* | Yeni ekran ve veri | Program öneriyor; programdan bağımsız kısa tek antrenman önermiyor | dm_fit_planlar_v1 | fit-site/antrenman-olusturucu-v1.html:847 sorular plan kurar, tek seans değil<br>fit-site/dadafit-hub-v1.html:910 ana sayfa program bulmaya yolluyor |
| Antrenmanı kaydetme* | Yeni ekran ve veri | Hareket ve program kaydı var; tek antrenman kaydı yok, favori listesi doğrulanmadı | dm_fit_kayit_v1 (hareket, program, rehber, challenge, antrenor, test) | fit-site/assets/js/fit-kayit.js:46 türler arasında antrenman yok<br>fit-site/egzersiz-kutuphane-v1.html:809 kaydet düğmesi burada çalışır<br>docs/v3/akis-uye.md:285 denenen kayıt listeye düşmedi |
| Yakındaki salonlar, açık/kapalı | Yeni veri | Liste ve branş çalışıyor; uzaklık ve açık bilgisi sabit, altı örnek salon | admin alanları pzt-acik vb. · sitede data-km, data-brans sabit | fit-site/salonlar-v1.html:88 uzaklık elle yazılmış<br>fit-site/salonlar-v1.html:89 Açık etiketi sabit<br>fit-admin-v3/moduller/kesif/salon.html:34 çalışma saatleri admin’de var |
| Salonda boş saat, yer ayırma | Yeni ekran ve veri | Yalnız deneme dersi isteği var; salona ulaşmıyor, boş yer görünmüyor |  | docs/v3/akis-salon.md:38 günler sabit, kayıt yok<br>docs/v3/akis-salon.md:261 talep panele düşmüyor: KOPUK |
| Salon ders programı | Yeni veri | Salon panelinde giriliyor; sitedeki tablo sabit, değişiklik yansımıyor | dadaDersler:fit-isletme (gun, baslangic-saati, kontenjan) | fit-isletme-v3/uyelik/ders-kayit.js:6 ders kaydı panelde<br>docs/v3/akis-salon.md:258 siteye geçmiyor: KOPUK |
| Salonu favoriye ekleme | Yeni veri | Kaydet düğmesi var; kaydetmiyor, favori salon listesi yok |  | fit-site/assets/js/fit-salon-liste.js:122 yalnız düğmenin görünüşü değişir<br>docs/v3/akis-salon.md:240 yenileyince gidiyor: KOPUK<br>fit-site/assets/js/fit-kayit.js:46 kayıt türlerinde salon yok |
| Arkadaşın salon yorumu | Yeni ekran ve veri | Yorum sekmesi boş; yazma formu ve arkadaş yorumu yok |  | docs/v3/akis-salon.md:263 yorum yazma ekranı yok<br>fit-admin-v3/moduller/uye/degerlendirmeler.html:46 yönetim tarafı hazır |
| Antrenörün boş saati | Yeni veri | Randevu alınıyor; saatler sabit, antrenörün takvimine bağlı değil | dm_fit.randevular | fit-site/antrenor-detay-v1.html:1221 saatler sayfada sabit<br>docs/v3/akis-antrenor.md:38 müsaitlik siteye geçmiyor: KOPUK<br>docs/v3/akis-uye.md:183 randevu Randevularım’da görünmüyor |
| Bildirim ve antrenman hatırlatması* | Yeni veri | Merkez var, liste çoğunlukla örnek; antrenman hatırlatması gönderilmiyor | dm_fit.bildirimler, dm_fit.program.saat | fit-site/fit-bildirimler.html:19972 kayıt varsa listeye ekler<br>docs/v3/akis-uye.md:85 ölçümde rozet bildirimi listede yok<br>docs/v3/akis-uye.md:114 saat geldiğinde uyarı yok |

## Var (14)

| Özellik | Ne ister | Ne eksik | Veri | Kanıt |
|---|---|---|---|---|
| Haftalık antrenman planı |  |  | dm_fit.program (yapilan, atlanan, kismi) | fit-site/fit-programlarim.html:19629 Haftalık Planım<br>fit-site/assets/js/fit-gunum.js:5 gün durumu kayıttan |
| Bugünkü antrenman ve set kaydı |  |  | dm_fit_seans_v1 (set, tekrar, kg) | docs/v3/akis-uye.md:104 set bitirme ve gün kaydı ölçüldü: BAĞLI<br>fit-site/assets/js/fit-antrenman-ekrani.js:47 bugünün antrenmanını kurar<br>fit-site/assets/js/fit-antrenman.js:9 kayıt anahtarı |
| Program takvimi |  |  | dm_fit.program (baslangic, gunler) · assets/js/fit-takvim.js | fit-site/fit-programlarim.html:23291 aylık takvimde gün seçimi<br>fit-site/assets/js/fit-takvim.js:10 tarihleri başlangıç ve günlerden üretir |
| Program gün ve saatini düzenleme |  |  | dm_fit.program (gunler, saat, baslangic) | fit-site/fit-programlarim.html:23608 gün değişimi kaydediliyor<br>fit-site/fit-programlarim.html:23619 saat değişimi kaydediliyor<br>fit-site/program-detay-v1.html:1666 başlarken gün ve saat seçimi |
| 30 günlük challenge |  |  | dm_fit_challenge_v1 | docs/v3/akis-uye.md:137 gün işaretleme ölçüldü: BAĞLI<br>fit-site/assets/js/fit-challenge.js:108 30 günlük alışkanlık tanımı<br>fit-admin-v3/moduller/program/challenge-duzenle.html:29 gün sayısı admin’de giriliyor |
| Puan |  |  | dm_fit_rozet_v1 · assets/js/fit-rozet.js | fit-site/assets/js/fit-ortak.js:138 sayaç gerçek puanı okur<br>fit-admin-v3/moduller/program/rozet.html:29 puan rozet başına giriliyor |
| Kas haritası ve kasa göre hareket |  |  | assets/js/anatomi-veri.js · admin alanı harita-bolgesi | fit-site/anatomi-v1.html:684 seçilen kasın hareketleri<br>fit-admin-v3/moduller/hareket/kas.html:29 kasın haritadaki yeri |
| Bu hafta çalışan kaslar |  |  | dm_fit_seans_v1 | fit-site/assets/js/fit-ilerlemem-kayit.js:35 son 7 ve 30 gün, gerçek set kaydından |
| Kendi antrenmanını kurma |  |  | dm_fit_planlar_v1, dm_fit_ek_v1 | fit-site/egzersiz-detay-v1.html:597 hareketten bugüne ekleme; haritadan tek adımda ekleme yok<br>fit-site/assets/js/fit-antrenman-ekrani.js:41 eklenenler antrenman olarak başlar<br>fit-site/assets/js/fit-plan-kayit.js:9 kurulan plan saklanır |
| Ekipmana göre hareket |  |  | data-ekipman · admin alanı ekipman | fit-site/egzersiz-kutuphane-v1.html:373 kartlarda ekipman süzgeci<br>fit-admin-v3/moduller/hareket/egzersiz.html:30 ekipman alanı |
| Program ilerlemesi ve bitiş tarihi |  |  | dm_fit.program · assets/js/fit-program-veri.js | docs/v3/akis-uye.md:105 ölçüldü: 7/18 sonra 8/18, BAĞLI<br>fit-site/fit-programlarim.html:21314 bitiş tarihi kalan seanslardan |
| Su takibi |  |  | dm_fit_su_v1 · assets/js/fit-su.js | fit-site/challenge-v1.html:998 bardak ekleme çalışıyor<br>fit-site/assets/js/fit-su.js:15 günlük kayıt<br>docs/v3/akis-uye.md:154 Enerji Defterim’deki su düğmeleri KOPUK |
| Koşu ve yürüyüş rotaları |  |  | assets/js/fit-rota-veri.js · dm_fit_rota_tamam | fit-site/assets/js/fit-kesif.js:561 Tamamladım kaydı<br>fit-admin-v3/moduller/kesif/rota.html:30 mesafe admin’de giriliyor |
| Hareket, salon ve antrenör arama |  |  | fit-arama.html içindeki sabit dizin | fit-site/fit-arama.html:20276 hareket, program, antrenör, salon birlikte; küçük sabit liste |

## Modüle göre

Modüller canlıdaki `fit-site/dadafit-hub-v1.html` menüsünden, aynı ad ve sırayla. Hangi ana sayfada hangi modülün olduğu sayfadaki tabloda.

| Modül | Sitede yeri | Ana sayfa özellikleri |
|---|---|---|
| Egzersizler | Hareket | Hareket detayı ve videosu, Antrenmanı kaydetme, Ekipmana göre hareket |
| Antrenman Oluşturucu | Hareket | Kendi antrenmanını kurma |
| Hareket Rehberi | Hareket | Dünkü antrenmana göre esneme |
| Hareket Sözlüğü | Hareket | Yok |
| Anatomi | Hareket | Kas haritası ve kasa göre hareket |
| Tüm Programlar | Programlar | Yok |
| Programını Bul | Programlar | Kişiye göre tek seans önerisi |
| Fit Testleri | Programlar | Yok |
| Dönem Programları | Programlar | Yok |
| Challenge | Menü | Arkadaşla birlikte başlama, hatırlatma, Arkadaşla haftalık görev, Arkadaş ve salon sıralaması, 30 günlük challenge |
| Etkinlikler | Menü | Yok |
| Antrenörler | Menü | Antrenörün boş saati |
| Spor Salonları | Menü | Haftanın sevilen salonları, Yakındaki salonlar, açık/kapalı, Salonda boş saat, yer ayırma, Salon ders programı, Salonu favoriye ekleme, Arkadaşın salon yorumu |
| Rotalar | Ana sayfa bölümü | Koşu ve yürüyüş rotaları |
| Şehir Ligi | Ana sayfa bölümü | Yok |
| Enerji Köprüsü | Ana sayfa bölümü | Yok |
| Programlarım | Hesap | Antrenmanı 20 dakikaya indirme, Bugünün saatini değiştirme, Ağırlıkların yeniden ölçülmesi, Haftalık antrenman planı, Bugünkü antrenman ve set kaydı, Program takvimi, Program gün ve saatini düzenleme, Program ilerlemesi ve bitiş tarihi |
| İlerlemem | Hesap | Bu hafta çalışan kaslar |
| Enerji Defterim | Hesap | Adım ve yürüyüş, Öğün ve kalori, Koşu kaydı, tempo, Su takibi |
| Rozetlerim ve puan | Hesap | Gün serisi, dinlenme bozmaz, Puan |
| Ana sayfa | Diğer | “Bugün nasılsın” ile ağırlık ayarı |
| Haftalık Check-in | Diğer | Günlük uyku ve hatırlatma |
| Arama | Diğer | Hareket, salon ve antrenör arama |
| Bildirimler | Diğer | Bildirim ve antrenman hatırlatması |
| Fit’te modülü yok | | Arkadaşın bugünkü antrenmanı, Kas toparlanma yüzdesi, Günlük öneri kartları, Saat çizelgesi, boş saate antrenman, Arkadaş kareleri, ortak kare, Seans süresini artırıp azaltma, Antrenman müziği, Kartları ekleme, taşıma, kaldırma, Saatlik enerji, en iyi saat, 100 üzerinden hazırlık puanı, Arkadaş antrenman akışı, alkış, Arkadaş ekleme, takip |

## Sitede olmayan yeni fikirler

Silinmedi; hangisinin kalacağına kullanıcı karar verecek.

| Fikir | Ne yapar | Ne gerekir |
|---|---|---|
| Dönüşüm, fotoğraflı | Üye kendi fotoğrafını yükler, yapay zekâ seçtiği amaca ve ölçülerine göre hedef hâlini önerir; hedefine ulaştığı gün gerçek fotoğrafını ekleyip ilk hâliyle karşılaştırır | Salon ya da antrenör panelinden kilo, yağ ve kas ölçümü girişi; Enerji Defterim’den protein; üyenin fotoğrafı ve açık izni; görsel üreten yapay zekâ; silme hakkı ve sağlıklı hedef sınırı |
| Dönüşüm | Başlangıcını, bugününü ve yapay zekânın amacına ve ölçülerine göre önerdiği hedef hâlini yan yana gösterir; ne kadar yol aldığını, ne kadar kaldığını ve ne zaman ulaşacağını söyler | Salon ya da antrenör panelinden kilo, yağ ve kas ölçümü girişi; Enerji Defterim’den protein; hedef kaydı; görsel üreten yapay zekâ; açık izin ve sağlıklı hedef sınırı |
| Arkadaşlar | Arkadaşını takip edersin, bugünkü antrenmanını ve bitirdiklerini görürsün, ortak kare çekersiniz | Arkadaş listesi, izin, paylaşım kaydı |
| Hazırlık puanı | Uyku, yük ve nabızdan 100 üzerinden bugünün puanını verir | Uyku ve nabız verisi, hesap kuralı |
| Kas toparlanma | Her kasın yüzde kaç dinlendiğini ve ne zaman hazır olacağını söyler | Set kaydından hesap kuralı |
| Günün kartları | Her sabah birkaç öneri gelir; geçersin ya da alırsın | Her gün öneri üreten kural |
| Gün çizelgesi | Günü saat saat gösterir, boş saate kısa antrenman koyar | Günlük program ve boş saat kaydı |
| Süre ayarı | Antrenmanı 5 dakika kısaltır ya da uzatır | Süreye göre hareket listesi |
| Antrenman müziği | Antrenmana uygun çalma listesi açar | Müzik servisi bağlantısı |
| Kendi panosu | Üye ana sayfa kartlarını ekler, taşır, kaldırır | Kart düzeni kaydı |
| Enerji eğrisi | Günün hangi saatinde daha güçlü olduğunu gösterir | Saatlik tahmin kuralı |

## Modüller neyle besleniyor, ne eklenmeli?

Hazır: ekranı ve kaydı çalışıyor (önizlemede kayıt tarayıcıda durur, sunucu yok). Bağlanacak: ekranı var, veri örnek ya da kaydedilmiyor.

| Modül | Beslendiği modüller | Eklenmesi gerekenler | Zorluk |
|---|---|---|---|
| Dönüşüm, fotoğraflı | Haftalık Check-in (hazır): Kilo ve üç açıdan fotoğraf<br>Programlarım (hazır): Haftada kaç gün çalıştığı, bitiş tarihi<br>İlerlemem (bağlanacak): Ölçümler, hedefler, ilerleme fotoğrafları<br>Enerji Defterim (bağlanacak): Günlük protein; öğünler şimdilik örnek<br>Veri ve İzinlerim (bağlanacak): Ölçüm izni ve veri silme<br>Antrenör paneli (bağlanacak): Danışanın Ölçümler sekmesi<br>DadaDiet, diyetisyen paneli (bağlanacak): Check-in’de yağ oranı | Üyenin girebileceği yağ oranı ve kas kütlesi alanları<br>Antrenör paneline ölçüm girişi; salon panelinde ölçüm bölümü hiç yok<br>Hedef hâlini hazırlayan yapay zekâ servisi; maliyeti kontrol edilecek<br>Fotoğrafı saklama, ayrı açık izin ve silme; İlerlemem bugün fotoğrafı yüklemiyor, cihazda bırakıyor<br>Sağlıklı hedef sınırı; kuralı uzman onaylamalı<br>Karşılaştırma için paylaşım görseli | Zor: Yapay zekâ servisi ve fotoğraf izni gerekiyor |
| Dönüşüm | Haftalık Check-in (hazır): Haftalık kilo<br>Programlarım (hazır): Haftada kaç gün çalıştığı, bitiş tarihi<br>İlerlemem (bağlanacak): Ölçümler ve hedefler<br>Enerji Defterim (bağlanacak): Günlük protein; öğünler şimdilik örnek<br>Antrenör paneli (bağlanacak): Danışanın Ölçümler sekmesi | Üyenin girebileceği yağ oranı ve kas kütlesi alanları<br>Antrenör paneline ölçüm girişi<br>Amaca göre hedef değer öneren kural ya da yapay zekâ<br>Üyenin ölçüsüne göre değişen 3B figür; kadın figürü de çizilecek<br>Sağlıklı hedef sınırı; kuralı uzman onaylamalı | Orta: Fotoğraf yok; ölçüm girişi ve hedef kuralı yetiyor |
| Arkadaşlar | Programlarım (hazır): Bugünkü antrenman, saati ve bitirilenler<br>Enerji Defterim (hazır): Elle girilen koşu ve yürüyüş<br>Challenge (bağlanacak): Arkadaşla yarış ve davet ekranı<br>Üye profili (bağlanacak): Takip et düğmesi; şimdilik kaydetmiyor<br>Bildirimler (bağlanacak): Alkış ve katılma haberi | Arkadaş listesi, istek ve engelleme<br>“Antrenmanımı kim görsün” izni<br>Akış, alkış ve birlikte katılma kaydı<br>Ortak kare için fotoğraf yükleme<br>Yönetim panelinde fotoğraf şikâyeti ve denetimi | Zor: Takip sistemi ve içerik denetimi sıfırdan kurulacak |
| Hazırlık puanı | Haftalık Check-in (hazır): Uyku saati ve enerji notu, haftada bir<br>Programlarım (hazır): Son 7 günün set kaydı<br>Ana sayfa, Bugün nasılsın (bağlanacak): Günlük uyku ve his sorusu; yanıt saklanmıyor<br>Bağlı Uygulamalar (bağlanacak): Uyku ve nabız izni; cihazdan veri gelmiyor | Günlük uyku kaydı<br>Apple Health ve Health Connect bağlantısı<br>100 üzerinden puan kuralı; site bugün yalnız hafif, normal, güçlü gün diyor<br>Kas toparlanma hesabı (5. modül) | Zor: Uyku ve nabız için cihaz bağlantısı gerekiyor |
| Kas toparlanma | Programlarım (hazır): Yapılan set, tekrar ve ağırlık<br>İlerlemem (hazır): Son 7 ve 30 günde çalışan kaslar<br>Anatomi (hazır): Kas haritası ve kasa göre hareket<br>Egzersizler (hazır): Hareketin ana kas grubu | Kas başına dinlenme süresi kuralı; antrenör onaylamalı<br>Hareketlerin yardımcı kasları; 25 hareketin hepsinde var mı kontrol edilecek | Kolay: Verisi hazır, yalnız hesap kuralı eksik |
| Günün kartları | Programlarım (hazır): Bugünkü antrenman<br>Programını Bul (hazır): Üyenin hedefi ve tercihleri<br>Hareket Rehberi (hazır): Esneme ve toparlanma içeriği<br>Challenge (hazır): 30 günlük görev ve kaçıncı günde olduğu<br>Spor Salonları (bağlanacak): Yakındaki salonlar; uzaklık şimdilik sabit<br>Etkinlikler (bağlanacak): Etkinlik önerisi; salonun girdiği etkinlik siteye düşmüyor<br>Enerji Defterim (bağlanacak): Beslenme kartı; öğünler şimdilik örnek | Her sabah öneri seçen kural<br>Al, geç ve kart tercihi kaydı<br>Sabah bildirimi gönderimi<br>Uyku kartı için günlük uyku kaydı | Orta: İçerik hazır, günlük seçim kuralı yok |
| Gün çizelgesi | Programlarım (hazır): Antrenman günü ve saati<br>Hareket Rehberi (hazır): Boşluğa konacak kısa hareketler<br>Hareket Profilim (bağlanacak): Uygun saat kutuları; kaydedilmiyor<br>Enerji Defterim (bağlanacak): Kahvaltı ve öğün; şimdilik örnek | Saat saat gün kaydı<br>İş ve boş saatleri girme ya da telefon takvimine bağlanma<br>Boş süreye göre kısa hareket seçen kural<br>Uyku ve uyanma saati kaydı | Orta: Günün saatleri hiçbir yerde tutulmuyor |
| Süre ayarı | Programlarım (hazır): Bugünkü antrenmanın hareketleri ve setleri<br>Antrenman ekranı (hazır): Set sayma ve dinlenme<br>Egzersizler (hazır): Hareket bilgisi | Ana ve yardımcı hareket işareti; programı hazırlayan girer<br>Süreye göre hareket ve set seçen kural<br>Kısalan antrenmanın antrenman ekranına ve kayda geçmesi | Kolay: Antrenman hazır, yalnız kısaltma kuralı eksik |
| Antrenman müziği | Programlarım (hazır): Antrenmanın türü: kuvvet, koşu, esneme<br>Antrenman ekranı (hazır): Set ve dinlenme anı; sesi kısmak için | Spotify ya da Apple Music bağlantısı ve üye girişi<br>Lisans ve maliyet kontrol edilecek<br>Bölüme göre tempo ve çalma listesi; yönetim panelinden girilir | Zor: Dış müzik servisiyle anlaşma gerekiyor |
| Kendi panosu | Programlarım (hazır): Bugünkü antrenman ve hafta<br>Rozetlerim (hazır): Gün serisi; dinlenme günü şimdilik seriyi bozuyor<br>Challenge (hazır): Su takibi burada çalışıyor<br>Enerji Defterim (bağlanacak): Kalori; öğünler şimdilik örnek<br>Spor Salonları (bağlanacak): Yakındaki salon; uzaklık şimdilik sabit | Kart sırasını ve kapatılan kartları saklama<br>Düzenin üyenin bütün cihazlarında aynı olması<br>İlk düzene dönme | Kolay: Kartların çoğu hazır, yalnız düzen kaydı eksik |
| Enerji eğrisi | Programlarım (hazır): Son antrenman ve saati<br>Haftalık Check-in (hazır): Enerji notu, haftada bir<br>Enerji Defterim (bağlanacak): Son öğün; şimdilik örnek<br>Bağlı Uygulamalar (bağlanacak): Uyku izni; cihazdan veri gelmiyor | Günlük uyku kaydı<br>Saatlik enerji kuralı; bilimsel dayanağı kontrol edilecek<br>Üyenin gün içinde nasıl hissettiğini girmesi | Zor: Saatlik veri yok, dayanağı araştırılmalı |

### Birden çok modülün beklediği parçalar

| Parça | Modüller |
|---|---|
| Yağ oranı ve kas kütlesi ölçümü | Dönüşüm, fotoğraflı, Dönüşüm |
| Öğün kaydının gerçekten çalışması (Enerji Defterim) | Dönüşüm, fotoğraflı, Dönüşüm, Günün kartları, Gün çizelgesi, Kendi panosu, Enerji eğrisi |
| Günlük uyku kaydı | Hazırlık puanı, Günün kartları, Gün çizelgesi, Enerji eğrisi |
| Fotoğraf saklama, izin ve silme | Dönüşüm, fotoğraflı, Arkadaşlar |
| Apple Health ve Health Connect bağlantısı | Hazırlık puanı, Enerji eğrisi |
| Bildirim gönderimi | Arkadaşlar, Günün kartları |

### Kanıtlar (canlı sürüm)

- Check-in’de kilo, beş ölçü, uyku, enerji ve üç fotoğraf; yağ ve kas yok: fit-site/assets/js/fit-check-in.js:12, 225. Antrenöre ulaşıyor: docs/v3/akis-uye.md:178.
- İlerlemem ölçüm ve fotoğraf kaydı bağlı değil: docs/v3/akis-uye.md:62, 257, 264. Fotoğraf cihazda kalır, yüklenmez: fit-site/fit-ilerlemem.html, İlerleme Fotoğraflarım.
- Kas kütlesi yalnız bir örnek danışanda, giriş düğmesi yok: fit-antrenor-v3/danisan/danisan.html, Ölçümler.
- Yağ oranı diyetisyen panelinin örnek check-in verisinde: diet-diyetisyen-v3/danisan/check-in-veri.js:2.
- Salon panelinde “Vücut analizi” yalnız olanak etiketi: fit-isletme-v3/salon/olanaklar.html:32.
- Kilo ve ölçüm, üye açmadıkça antrenöre görünmez: fit-site/fit-planim-veri-izin-v1.html.
- Cihazdan veri gelmiyor: docs/v3/akis-uye.md:161. Salonun girdiği etkinlik siteye düşmüyor: docs/v3/akis-salon.md:200.
- Zorluk notları tahmini değerlendirmedir; yazılım ekibi onaylamalı.
