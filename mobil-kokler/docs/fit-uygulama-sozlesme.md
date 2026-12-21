# Dada Fit uygulaması: çalışma sözleşmesi

Kaynak: Beyar'ın 21 Aralık 2026 talimatı. Hedef: DadaFit mobil uygulamasının bütün ekranları, tıklanan tek tasarım.
Açılan sayfalar: `fit-uygulama.html` (telefonda tam ekran), `fit-tum-ekranlar.html` (hepsi yan yana).

## Beyar'ın kararları

1. Ana sayfa, onaylı "Bugün" ekranının devamı. Diyet'in Bugün'üne benzer; sol üstten marka ışığı ve dilimli halka var. Ana sayfa alternatiflerinden değil.
2. "Tasarımlar" sekmesindeki on ekran iç sayfalara gider. Aynı görünüm korunur, yalnız yeri değişir.
3. Dönüşüm fotoğraflı kesinlikle var. 3B kıyas ayrı ekran; kadın ve erkek modeli var.
4. Arkadaşlar: kim, hangi programa ve salona kayıtlı, bugün ne yapıyor. Arkadaş ekleme var.
5. Kas toparlanma, Gün çizelgesi ve Antrenman müziği var.
6. Alt çubukta "Başla" yok. Yerine ne geleceği kararı Beyar'da; seçenekler `?orta=kas|donusum|duz`.
7. Splash, liste, detay ve menü kökleri aynen kalır; diğer üç uygulamayla tutarlı.
8. 404, internet yok, yükleniyor, shimmer, animasyon, hata penceresi, güncelleme: eksiksiz, Gastro, Gourmet ve Diyet'teki gibi.
9. Fotoğraflı dönüşüm ana sayfada, aramanın hemen altında büyük kart (`DF.donusumKart()`).
10. İki adımlı doğrulama şimdilik kapalı (`e-hesap.js` içinde `IKI_ADIM`).
11. Ortak ekranların İÇİ de Diyet, Gastro ve Gourmet ile aynı (21.12.2026). Ölçüler `uygulama/aile.css` dosyasında, en son yüklenir: üst çubuk 68, kenar 20, yüzen alt düğme (simgeli), sade ayar satırı, açılır liste alanı, zorunlu alanda yıldız. Yeni ortak ekran yazmadan önce üç uygulamanın aynı ekranı yan yana açılır. Bilerek ayrı: avatar ve anahtarın köşeleri (yuvarlak düğme yok kuralı).
12. Ülke kodu yalnız Profil bilgilerim ve İletişim'de; üye olurken sorulmaz (öbür uygulamalar gibi). Yasal metin adları onay cümlesinin içinde altı çizili bağlantıdır, "Oku" düğmesi yok.

## Kim hangi dosyada

Herkes yalnız kendi iki dosyasına yazar: `uygulama/e-<ad>.js` ve `uygulama/e-<ad>.css`. Ortak dosyalar (`cekirdek.*`, `veri.js`, `galeri.js`, `arac/`, iki html, `kok*`, `ana-alternatifler.*`) lidere aittir; eksik bir şey varsa rapora yazılır, dosyaya dokunulmaz. CSS'te her kural kendi ekranının sınıfıyla başlar: `.e-<ekran-id>` ya da ekibin ön eki. Git komutu çalıştırılmaz, commit atılmaz.

Rotaların tam listesi: `uygulama/arac/rotalar.json` (sıra: ana, egzersiz, program, donusum, ilerleme, kesfet, hesap, durum). Listedeki her rota sahibinin dosyasında yazılır. Başka ekibin rotasına bağlantı verilebilir.

Parametreler: `egzersiz/<slug>` ve `tam-ekran/<slug ya da seans>` (slug: ANATOMI_VERI hareketleri), `program/<slug>` (`guc-temeli`, `ilk-10k`, `evde-4-hafta`…), `challenge-detay/30-gun`, `challenge/30-gun` (merkez, o kart önde), `salon/kuvvet-atolyesi`, `antrenor/emre-yalcin`, `arkadas/ece|mert|selin|can`, `rota/sahil`, `etkinlik/<slug>`, `ayarlar/<bolum>` (`dil`, `bildirim`, `gizlilik`, `guvenlik`, `uygulama`, `veri`, `dondur`, `sil`), `tercih/1..4`. Tanınmayan parametre ilk örneği açar.

## Ekran yazma

`uygulama/e-ana.js` örnektir. `DF.ekran(id, {ad, grup, sira, tur, koyu, nav, sekme, iskelet, bos, haller, ornek, ciz(p,e), kur(e,p), ey})`

- `tur`: `sekme` (logo, alt çubuk var), `alt` (marka renginde üst çubuk, geri, ad, menü), `foto` (`aa-hero` üstünde saydam çubuk; kayınca marka rengi), `tam` (kendi üstü; çubuk istemiyorsa `ust:false`).
- `ciz` yazı ya da `{ic, alt, ek, ust, koyu, ad}` döndürür. `ic` kayan alan, `alt` altta sabit düğmeler, `ek` sabit katman. İçerik `<div class="aa-ic">` içinde.
- `kok:'liste1'` onaylı kök ekranı aynen basar; `tikla(e,hedef)` ile dokunuşlar bağlanır.
- `haller`: aynı ekranın öbür hâlleri `[{ad, p, hal, sonra(e)}]`; galeride ayrı telefon olur.
- `iskelet`: `ana | liste | satir | izgara | detay | profil | form`; `bos:{ik,bas,metin,dugme:[yazı,rota]}`. Her veri ekranında ikisi de olur. `id?hal=yukleniyor|bos|hata|cevrimdisi|zaman|giris|pro` hâlleri durum ekibinin ortak bileşeniyle kendiliğinden çizilir.
- Dokunulan her şey `DF.d('eylem:parametre', sınıf, içerik, ek)`. Hazır eylemler: `git`, `yerine`, `kok`, `geri`, `kapat`, `tamam`, `tek`, `cipac`, `anahtar`, `ekle`, `kaydet`, `bildir`, `kaydir`. Kendi eylemlerin `ey` içinde, imza `(e,b,a)`.
- Pencereler: `DF.pen(e,{bas,alt,ic,dug,kur})` alttan panel, `DF.sor(e,{bas,metin,evet,hayir,yikici,tamam})` onay, `DF.bildir(e,yazı,geriAl,'tamam'|'hata')`.
- Hazır parçalar: `bas, satir, liste, ik, kf, av, cubuk, fk, yat, cift, uc, etiket, btn, ikili, seg, cipler, girdi, anahtar, secenek, bilgi, hero, heroYz, harita`. Aynı işi gören yenisi yazılmaz.
- Veri: `DF.GUN, SEANS, SONRA, SALON, ANT, ARKADAS, OLCU, UYE, BUGUN, KAS, HR, R` (fotoğraflar). Sayı ve adlar buradan okunur. Kayıt: `DF.al/koy`. Kadın/erkek: `DF.model()`, `DF.modelSec(m)`, değişince `DF.olay('model',f)`.
- Yeni fotoğraf gerekiyorsa Unsplash'tan alınır ve gözle bakılır. Yazısı, logosu, tanınan kişisi olmaz.

## Tasarım kuralları

- Bugün Cuma 6 Kasım 2026, saat 17.10. Üye Deniz Aydın; program 12 Hafta Güç Temeli, 2. hafta, 12. gün, 7/48 antrenman.
- Köşe: etiket 6, düğme 10, kart 14, kâğıt üstü 24. Hap biçimli düğme yok. Dokunma alanı en az 44 px. Yazı en az 13 px (alt çubuk 11,5).
- Genişlik 320 ile 430 px arasında değişir: sabit 390 yazılmaz, yatay taşma olmaz.
- Fotoğraf ağırlıklı, sade; ekranda tek ana düğme. Boş süs, açıklama paragrafı, tekrarlanan bilgi yok.
- Yazı dili: Türkçe, "sen", kısa ve doğal. Tire ile bölünen cümle, İngilizce arayüz sözü, abartı yok. Gerçek marka ve kişi adı yazılmaz (Apple Health gibi bağlantı adları hariç).
- Kesin sağlık vaadi yok. Olmayan veri uydurulmaz: örnek olan örnek kalır, sunucu isteyen iş raporda yazılır.
- Antrenörle sohbet yok (bu sürüm kararı).
- Hareket azaltma ayarı (`prefers-reduced-motion`) kök CSS'te kapatılır; geçişler 200 ile 450 ms.

## Denetim

`node uygulama/arac/dene.cjs <ad> --foto <klasör>`; sonra `--boy 360x640` ve `--motor webkit`. Toplu görüntülere gözle bakılır; "KALDI" kalmaz. İşlevler elle denenir: form, seçim, ileri ve geri, pencere.

## Yayın

Beyar'ın kararı (21 Aralık): bu ekranlar mevcut sayfalarla aynı yerde yayınlanmaz, ayrı bir Pages sitesi olur. `ana-sayfa.html` ve `ana-alternatifler.html` olduğu gibi kalır.
`node uygulama/arac/paketle.cjs` siteyi deponun yanındaki `dadafit-mobil-tasarim` klasörüne kurar: `index.html`, `uygulama.html`, `ekranlar.html`. Yeni depo açmak ve göndermek Beyar'ın onayını bekler.

## 21 Aralık 2026 ekleri
- Etiket satırları her zaman tek satırdır ve yana kayar; alt satıra kırılmaz.
- Tutarlılık ölçüsü marka mobil uygulamalarıdır (giriş ve kayıtta Gastro uygulaması), site ya da eski önizleme değildir.
- Giriş ve kayıt: üstte "Giriş Yap | Kayıt Ol" sekmesi, Apple tam genişlik siyah, altında Google ve Facebook, görselde Dada Fit logosu, zorunlu alanda yıldız, düğme formun içinde.

### Metin hizası ve vurgu (genel kural)
- Birden çok satıra inen her metin iki yana yaslıdır, Türkçe hecelenir; son satır kendi hizasında kalır (Gastro `DgText` kuralı).
- Uzun metinde önemli yer kalındır: kısa metinde bir, uzun metinde en çok iki vurgu.
- İkisini de `uygulama/e-metin.js` ekran çizilince uygular. Ekran yazısını okuyan kod `DF.duzMetin()` kullanır (görünmez heceleme işaretini siler).
- Kelime arası çok açılacak kısa metinler (dar kart adı gibi) sola yaslı kalır.
