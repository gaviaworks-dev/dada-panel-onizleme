# Dada mobil uygulamaları: bulunan kaynaklar ve durum

Tarih: 16 Aralık 2026 · Kapsam: Dada Gastro, Dada Gourmet, Dada Diyet, Dada Fit
Yöntem: Yalnız okuma. Flutter projelerine, mobil API'lere ve canlı sunuculara dokunulmadı.

Taranan yerler: `~/Desktop`, `~/Developer`, `~/Desktop/Dada Mentor - 20 Aralık`. Figma dosyası (`.fig`) bulunamadı. Tasarım referansları üç biçimde duruyor:
- Flutter projelerinin içindeki `design/parity-reference` PNG/JSON dosyaları,
- golden test PNG'leri,
- HTML prototipler.

## Özet

| Uygulama | Flutter projesi | Son durum | Tasarım referansı |
|---|---|---|---|
| Gastro | `~/Developer/Projects/dadagastro-mobil-app` (main, 1 Kas 2026) | En yeni UI dalı: `~/Developer/Projects/dg-r3-yerlesim` (r3/yerlesim, 19 Kas 2026) ve aynı reponun 13 `dg-*` worktree'si | `design/parity-reference/ekranlar/*.json` (395), golden PNG'ler (`test/**/goldens`), eski prototip `~/Developer/Projects/dadagastro-mobil-prototip` (v1–v20 HTML) |
| Gourmet | `~/Developer/Projects/dadagourmet-mobil-app` (main, 1.0.0 (14), 22 Kas 2026) | Kod kendini "Gastro'nun Gourmet kopyası" diye tanımlıyor | `design/parity-reference/bilesenler/*.png`, `store/ekran-goruntuleri/taslak/tr/{ham,ios-69}/01…08` |
| Diyet | `~/Developer/Projects/dadadiet-mobil-app` (main, 1.0.0 (16), 25 Kas 2026) | 18 worktree `~/Developer/Projects/dadadiet-mobil-app-wt/*` | `design/parity-reference/ekranlar/` (563 PNG+JSON), `docs/EKRAN-ENVANTERI.md` |
| Fit | **Yok** | Yalnız duyarlı web prototip | `~/Desktop/Dada Mentor - 20 Aralık/Dada Fit/DadaFit/Fit/*.html` (86 sayfa), eski kopya `~/Developer/Projects/dadafit-prototip`, yayında `dada-panel-onizleme/fit-site/` |

Diğer kaynaklar:
- Marka kılavuzları: `~/Desktop/Dada Mentor - Brands/*-kullanim-kilavuzu.pdf`
- Şartnameler: `~/Desktop/Müşteri ve Proje Kaynakları/19 Eki - Dada Mentor/` (ör. "Dada Gourmet Mobil Aplikasyon Şartnamesi ve Kullanıcı Akışı.pdf", "Dada Diyet Mobil Kullanıcı Akışı ve Üyelik Mimarisi.pdf")
- Panel ve web dosyaları: `~/Desktop/Dada Mentor - 20 Aralık/{Dada Gastro, Dada Gourmet, DadaDiyet}`. Bunlarda mobil uygulama ekranı yok.

## Marka değerleri (dört uygulamada ortak çekirdek)

| | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|
| Ana renk | #0093D0 | #DC3D17 | #742982 | #009A44 |
| Düğme zemini | ≈#00719F | #BA3413 | #742982 | #007E38 |
| Açık ton (tint) | ≈#E5F4FA | #FBE6E1 | #ECE2EE | #E3F4EA |
| Logo | `fit-ortak/kanon/varlik/dadafit-kelime.svg` | `assets/brand/dadagastro-*.svg` | `assets/marka/dadagourmet-*.svg` | `assets/marka/dadadiet-*.svg` |

Dört uygulamada ortak olanlar:
- Font: Gilroy (Medium, ExtraBold, Light).
- Nötr renkler: mürekkep #211E16, zemin #F9F9F9, çizgi #ECECEC.
- Hareket eğrisi: `cubic(.22,.61,.36,1)`. Süreler: çekmece 250 ms, reveal 450 ms.

Bugünkü radius değerleri:
- Kontrol, düğme ve çip: 12.
- Görsel/kart: 16. Yüzey ve sheet: 24.
- Rozet: 6.

Yeni kural etiket 6, buton 10, kart 14. Bu önizlemede bu kural uygulandı; Flutter token'larına dokunulmadı.

## Ekran listeleri

### Gastro (`dg-r3-yerlesim/lib/app/router/app_routes.dart`)
- **Kabuk:**
  - `/` Ana Sayfa
  - `/tarifler` (+ `kategori/:slug`)
  - `/video-mutfagi` Gastro TV (+ video, seriler, seri, şefler)
  - `/hesabim` (+ profil, kaydettiklerim, tariflerim, alışveriş, menülerim, rozetlerim, bildirimler, ayarlar, çözüm merkezi)
- **Açılış:** `/acilis` splash, `/karsilama`, `/tercihler` (4 adım), `/izin/bildirim`, `/izin/kamera`, `/giris`, `/kayit`, `/giris/iki-adim`, `/sifre/*`, `/eposta/dogrula`
- **Tarif:** `/tarif/:slug`, `/tarif/:slug/pisir`, `/kategoriler`, `/ara`
- **Mutfak araçları:** `/bugun-ne-pisirsem`, `/dolapta-ne-var`, `/dolaptan-tarife`, `/tabaktan-tarif`, `/dolabim` (+ 6 alt ekran)
- **İçerik:** `/puf-noktalari` (+ `/:slug`), `/puf-noktasi-ekle`, `/tarif-ekle`, `/sefler` (+ `/:kullanici`), `/onur-listesi`, `/pro`, `/video-mutfagi/izle/:slug`, `/video-mutfagi/kisa`
- **Diğer:** `/gorus`, `/yasal`, `/hakkimizda`, `/iletisim`, `/kunye`
- **Sistem:** 403, oturum doldu, 500, bakım, çevrimdışı, güncelleme

### Gourmet (`lib/app/router/app_routes.dart`)
- **Açılış:** `/splash`, `/karsilama`, `/onboarding` (4 tercih adımı + bildirim izni), `/giris`, `/kayit`, `/sifremi-unuttum`, `/kilit`
- **Keşif:**
  - `/kesfet`, `/ara`
  - `/mekanlar`, `/mekan/:slug`
  - `/mekan-bul` (+ adim, sonuclar)
  - `/lezzetler`, `/lezzet/:slug`
  - `/rehberler`, `/rehber/:slug`
  - `/etkinlikler`, `/etkinlik/:slug`
  - `/etkinlik-oner`, `/mekan-oner`, `/sahiplen/:slug`
- **Dada Route:** `/rota` (merkez), `/rota/:id` (harita), `/rota/liste/:id`, `/rota/planla`, `/rota/ozet/:id`, `/rota/surus/:id`, `/rota/rotalarim`, `/rota/hazir`, `/rota/gunluk`, `/rota/cevrimdisi`
- **Profil:** `/profil` (+ düzenle, tercihler, favoriler, ziyaretler, değerlendirmeler, katkılar, puan, listeler, rezervasyonlar, etkinlikler, engellenenler)
- **İşletme ve ödeme:** `/isletme` (+ başvuru), `/paketlerim`, `/pro`, `/odemelerim`
- **Diğer:** `/ayarlar`, `/bildirimler`, `/cozum-merkezi`, `/gorus-bildir`, `/sss`, `/iletisim`, `/kurumsal/:slug`, `/yasal`
- **Sistem:** hata, güncelle, bakım, oturum doldu, yetki yok, izin reddi

### Diyet (`lib/app/router/app_routes.dart` + `screens.dart`)
- **Sekmeler:** `/bugun`, `/ritim` (oruç, + fazlar), `/denge` (Akıllı Tabak), `/profil`
- **Açılış:** `/splash`, `/karsilama`, `/onboarding/:adim` (12 adım), `/bildirim-izni`, `/kilit`
- **Öğün:** `/ogun/:id`, `/kayit/:id`, `/ogun-saatleri`, `/tabaklarim`, `/besin-ara`, `/ara`, `/bildirimler`
- **Programlar:** `/programlar`, `/program-bul`, `/program/:slug`, `/programlarim`, `/bana-uygun`
- **Uzman:** `/uzman`, `/uzman/bul` (diyetisyen listesi), `/uzman/profil/:slug`, `/uzman/sohbet`, `/haftalik-menu`, `/beslenme-plani`
- **AI:** `/ai/kamera`, `/ai/tabak`, `/ai/menu`, `/ai/ses`, `/ai/tahlil`, `/barkod/:ean`, `/etiket`
- **Denge:** tabak kurucu, muadil, kaçamak, kıyasla
- **Kütüphane:** besinler, hesaplayıcılar, ipuçları, rehberler, kaç kalori, dışarıda, testler (her birinin detay sayfasıyla)
- **Sağlık:** `/saglik`, `/cihazlar`, `/izin/:tur`
- **Hesap:** ayarlar, tercihler, veri izinleri, kaydedilenler, rozetler, destek grupları, paketlerim, ödemelerim, pro, silme talebi
- **Yasal ve sistem:** 12 yasal/kurumsal sayfa ve 5 sistem ekranı

### Fit (web prototip, `Dada Fit/docs/02-ekran-envanteri.md`, 86 sayfa)
- **Genel:** Ana Sayfa (hub), Arama
- **Hareket:** Hareket Rehberi (+7 alt sayfa), Hareket Sözlüğü, Egzersiz Kütüphanesi, Egzersiz Detayı, Anatomi, Spor Sözlüğü, Form Koçu
- **Programlar:**
  - Programlar Merkezi, Program Listesi/Detayı, Programını Bul
  - Antrenman Oluşturucu/Ekranı/Özeti
  - Dönem Programları/Detayı
  - Fit Testleri (+ detay, sonuç)
  - Challenge Merkezi/Detayı/Oluştur
- **Antrenör:** Antrenörler, Antrenör Profili, Antrenör Bul, Antrenör Ol, Antrenörüm, Mesajlarım, Koçluk Ödeme, Pro, Ödeme, 3D Secure
- **Keşif:** Etkinlikler (+ detay), Rotalar (+ detay), **Spor Salonları**, **Salon Detayı**, Salon Bul, İşletmeni Ekle
- **Üye:** Giriş, Hesabım, Ayarlar, Hareket Profilim, Programlarım, Egzersizlerim, İlerlemem, Enerji Defterim, Challenge'larım, Rozetlerim, Paketlerim, Ödemelerim, Bildirimler, Destek, Veri ve İzinlerim, Bağlı Uygulamalar, Saat ve Widget
- **Durum:** 404, 403, 500, Bakım, Çevrimdışı

Fit'te mobil kabuk yalnız ekran ≤640px olduğunda görünüyor (`fit-shell.js`):
- Alt çubuk: Ana Sayfa · Hareketler · [Programını Bul] · Programlarım · Profil.
- Hamburger çekmece.

Splash ve onboarding yok.

## Kök ekranların kaynak dosyaları

| Kök | Gastro (`dg-r3-yerlesim/lib/`) | Gourmet (`lib/`) | Diyet (`lib/`) | Fit (`DadaFit/Fit/`) |
|---|---|---|---|---|
| Splash | `features/onboarding/screens/splash_screen.dart`, `core/widgets/shell/dg_splash_collage.dart` | `features/onboarding/screens/splash_screen.dart`, `core/widgets/shell/gm_splash_collage.dart` | `features/onboarding/screens/splash_screen.dart`, `core/widgets/patterns/dd_splash.dart` | — |
| Onboarding | `welcome_screen.dart`, `preferences_screen.dart`, `permission_screen.dart` | aynı adlar | `welcome_screen.dart`, `onboarding_screen.dart`, `core/widgets/patterns/dd_onboarding_template.dart` | `programini-bul-v1.html` (sihirbaz) |
| Ana sayfa | `features/home/screens/home_screen.dart` | `features/kesfet/screens/kesfet_ekrani.dart` | `features/today/screens/today_screen.dart` | `dadafit-hub-v1.html` |
| Liste | `features/recipes/screens/recipe_list_screen.dart` | `features/mekan/screens/mekanlar_ekrani.dart`, `core/widgets/cards/gm_mekan_kart.dart` | `features/expert/screens/dietitian_list_screen.dart`, `core/widgets/cards/dd_dietitian_card.dart` | `salonlar-v1.html`, `antrenorler-v1.html` |
| Detay | `features/recipes/screens/recipe_detail_screen.dart` | `features/mekan/screens/mekan_detay_ekrani.dart` | `features/expert/screens/dietitian_profile_screen.dart`, `features/programs/screens/program_detail_screen.dart` | `salon-detay-v1.html`, `antrenor-detay-v1.html` |
| Side menü | `app/router/app_drawer.dart` | `core/widgets/shell/gm_drawer.dart` | `core/widgets/shell/dd_drawer.dart` | `assets/js/fit-shell.js` → `drawerHtml()` |

## Bu çalışmanın çıktıları
- Önizleme: `mobil-kokler/index.html` ve kök sayfaları: splash, onboarding, side-menu, ana-sayfa, liste, detay, turetme.
- Belgeler: `docs/kokler.md` (kökler yan yana), `docs/referanslar.md` (dış örnekler ve kaynaklar).

## 2. tur (16 Aralık 2026): gerçek görüntüler

Yöntem:
- Projeler `/private/tmp` altındaki geçici kopyalarda iOS Simulator'da (iPhone 14, iOS 27, 390×844) çalıştırıldı.
- Veri kaynağı: `config/dev.json` (mock veri). Kullanıcının projelerinde kod değişmedi, commit atılmadı.
- Gourmet ve Diyet: projelerin kendi `integration_test/parite_test.dart` (ekranlar) ve `dil_test.dart` (çekmece) akışlarıyla çekildi.
- Splash: `simctl` ekran kaydından kare alındı.
- Gastro (dg-r3-yerlesim):
  - Geçici kopyada SwiftPM kapatılarak (`enable-swift-package-manager: false`, yalnız kopyada) CocoaPods ile derlendi.
  - Derleme başarılı.
  - Ekranlar `BASLANGIC` açılış rotasıyla, çekmece kopyaya eklenen geçici bir test dosyasıyla çekildi.
  - İçerik ekranları yerel API'yi beklediği için hata ekranı verdi; API ve sunucular çalıştırılmadı.
  - Simülatörden alınamayan ekranlarda projedeki golden PNG'leri kullanıldı.
- HTML prototipler (Gastro V4, Gourmet, Diyet) yerel sunucuda 390×844 açılıp çekildi.

Görüntüler: `mobil-kokler/img/gercek/{gastro,gourmet,diyet}/*.webp`. Hangi ekranın nereden alındığı `index.html` sayfasındaki tabloda.
