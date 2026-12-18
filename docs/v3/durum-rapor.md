# Rapor ve istatistik · durum (ajan: rapor)

Son güncelleme: 17.12.2026 · Durum: iki iş de dört markada bitti. Ekrandaki ve PDF’lerdeki ölçümler örnek veridir; İçerik Envanteri sayıları panelin liste sayfalarından alındı.

## Karşılaştırılan canlı kaynaklar

Hepsi yalnız okundu.

| Marka | Klasör | Dal | Commit |
|---|---|---|---|
| Gastro | `DadaMentor/DadaGastro` | `origin/main` (rapor kodu) | `883ac1d30c`, 22.11.2026 |
| Diet | `Backend Projects/dadadiet-v2` | `main` | `3606c8e9f`, 09.12.2026 |
| Gourmet | `DadaGourmet/.claude/worktrees/dil-ru-tr-duzelt` | `d2-alim-1217` | `f85c824e`, 17.12.2026 |
| Gourmet, eski | `DadaGourmet-panel` (yalnız iş birliği raporu ekranı) | `entegrasyon-20261112` | `d0e4df27` |
| Fit | `DadaMentor/DadaFit-gorsel-canli` | `gorsel-icerik-20261217` | `cfe2bba0`, 17.12.2026 |

Gastro'da klasörün açık dalı `docs/reklam-envanter` (`18ec74a5df`); rapor kodu `origin/main` nesnelerinden okundu.

## Metrik → kaynak tablosu (canlı koddan doğrulandı)

### Dört markada ortak
| Metrik | Kaynak | Gastro | Diet | Gourmet | Fit |
|---|---|---|---|---|---|
| Ziyaret, kullanıcı, sayfa görüntüleme, etkileşim süresi ve oranı, kanal, ülke, cihaz, giriş sayfası, hedef | GA4 Data API (`config/raporlar.php`, `RaporServisi`) | var (canlıda bağlantı hata veriyor) | var | site etiketi var, panel bağlantısı yok → sunucu işi | olay gönderimi var, panel bağlantısı yok → sunucu işi |
| Site içi arama, sonuçsuz arama | `arama_gunlugu`, `sonucsuz_arama_gunlugu` | var | var | var (Raporlar ekranı, Arama sekmesi) | yok → sunucu işi |
| Yeni üye | `hesaplar.created_at` | var | var | var | var |
| Ödeme, iade | `odemeler`, `iade_talepleri` / `ticaret_*` | var | `ticaret_siparisleri`, `ticaret_iade_talepleri` (satış canlıda kapalı) | `ticaret_alimlari`, `ticaret_iade_talepleri` | `odemeler`, `iade_talepleri` |
| Destek: açık, ilk yanıt süresi | `destek_talepleri` | `ilk_yanit_at` var | `kapandi_at` var, ilk yanıt yok | yok | `ilk_yanit_at` var |
| Moderasyon | `yorumlar`, `icerik_onaylari`, `moderasyon_*` | var | var | var | var |
| Reklam: sunulan, görünür, tıklama, CTR, döngü, yerleşim, kitle, konum | `reklam_gunluk_*`, `reklam_raporlari` | var | var | var + `reklam_gunluk_oge_metrikleri` | yalnız kampanya toplamı (`reklam_kampanyalari.gosterim/tiklama`) → sunucu işi |
| Sosyal medya gönderi performansı | – | yok | yok | yok | yok |
| Bildirim okunma | `bildirimler.okundu_at` | var | yalnız gönderim durumu | yalnız gönderim (`bildirim_outbox`) | var |

### Gastro
| Metrik | Kaynak |
|---|---|
| Tarif okunma, kaydetme, yorum, ortalama puan (günlük) | `icerik_sayaclari` (`hedef_tur`, `gun`) |
| Pişirme başlatma / bitirme | `pisirme_oturumlari` |
| Dolap: tüketilen, atılan, en çok atılan | `dolabim_urunleri` (gizlilik eşiği 5 üye) |
| Alışveriş listesine eklenen malzeme | `alisveris_kalemleri` |
| Barkod önerisi | `barkod_onerileri` |
| Video izlenme, tamamlama; ders tamamlama | `videolar.izlenme`, `uye_video_ilerlemeleri`, `uye_ders_ilerlemeleri` |
| Kurs testi geçme | `uye_kurs_testi_denemeleri` |
| Yapay zekâ işi (adet, hata) | `ai_isleri` |
| Paket alımı, şef aboneliği | `paket_alimlari`, `sef_abonelikleri` |

### Diet
| Metrik | Kaynak |
|---|---|
| Hesaplayıcı ve test kullanımı | `hesaplama_sonuclari`, `beslenme_testi_sonuclari` |
| Tabak kaydı ve puanı | `uye_tabak_kayitlari.skor` |
| Tahlil okuma, hata | `tahlil_okumalari.durum/hata_kodu` |
| Günlük takip, oruç, meydan okuma | `gunluk_takipler`, `oruc_oturumlari`, `meydan_okuma_katilimlari` |
| Randevu, iptal nedeni, tamamlanma | `randevular.durum/iptal_nedeni` |
| Başvuru, davet, hak ediş | `diyetisyen_basvurulari`, `danisan_davetleri`, `diyetisyen_hakedisleri` |
| Diyetisyen puanı | `diyetisyen_degerlendirmeleri` |

### Gourmet
| Metrik | Kaynak |
|---|---|
| Mekân görüntülenme, kaydetme, kaldırma | `RaporEkrani` Mekânlar sekmesi (günlük ölçüm tabloları) |
| Rota kurma, kaydetme, durak, haritada açma | `RaporEkrani` Dada Route sekmesi. Kaydetme bütün üyeleri, öbürleri yalnız analitik onayı vereni sayar; birbirine oranlanmaz, eski "Kaydetme oranı" kartı kaldırıldı |
| Net kaydetme | Kaydetme eksi kaldırma, `RaporEkrani` "En çok kaydedilen" |
| Mekân sayfasına nereden gelindi | `mekan_gunluk_kaynaklari`, `MekanGelisKaynagi` |
| Başarısız ödeme | `ticaret_odeme_denemeleri` |
| İade talebi, nedeni, iade edilen tutar | `ticaret_iade_talepleri`, `ticaret_iade_olaylari` |
| Güzergâha Ekle, eklenen durak, etkileşim, ölçülen kampanya, bekleyen sayım | `reklam_gunluk_konum_metrikleri` ve performans ekranı |
| İş birliği raporu: gösterim, tekil erişim, izinli dönüşüm | `sponsorluk_olcumleri`, `sponsorluk_raporlari` (ekranı yalnız eski dalda, tablolar yeni dalda da var) |
| Rezervasyon: talep, onay, iptal, gelmedi, kişi | `rezervasyonlar.durum/kisi_sayisi/baslangic_at` |
| Puan ve yorum | `degerlendirmeler` |
| Başvuru, değişiklik talebi, mekân / etkinlik önerisi, bilgi hatası | `isletme_basvurulari`, `degisiklik_talepleri`, `mekan_onerileri`, `etkinlik_onerileri`, `katalog_mekan_bilgi_hatalari` |

### Fit (güncel kod: `DadaFit-gorsel-canli`, 17.12.2026)
| Metrik | Kaynak |
|---|---|
| Egzersiz yapan üye | `antrenman_kayitlari.hareket_id`, ayrı hesap; hazır sayaç `icerik_kullanim_sayaclari` (28 gün, 3 üyenin altı 0) |
| Programa başlayan, tamamlanan program | `takip_kayitlari.created_at`, `durum`, `bitis_at` |
| Kaydetme ve türü | `kayitli_ogeler.tur` |
| Antrenman, dakika, kcal, kayıt kaynağı | `antrenman_kayitlari.dk/kcal/kaynak` |
| Challenge katılım, tamamlama | `challenge_katilimlari` |
| Randevu: onaylandı, bekliyor, ertelendi, iptal | `antrenor_randevulari.durum/bicim` |
| Danışan, hak ediş, başvuru | `antrenor_danisanlari`, `antrenor_hakedisleri`, `antrenor_basvurulari` |
| Paket alımı ve kesme gerekçesi | `paket_alimlari.kesme_gerekcesi` |
| Destek ilk yanıt süresi | `destek_talepleri.ilk_yanit_at` |
| Reklam: kampanya toplam gösterimi, tıklaması, limiti | `reklam_kampanyalari.gosterim/tiklama/gosterim_limit` (sütun var, artıran kod yok) |

Güncel kodda karşılığı bulunamadığı için Fit ekranlarından çıkarılanlar: egzersiz açılması, araç kullanımı, test çözümü, randevunun tamamlanması ve gelmeyen danışan.

## İŞ 1 · Ekrandaki raporlar

Her markada 8 ekran: Sistem Raporu, Site İstatistikleri, içerik envanteri, Hazır Raporlar, Dışa Aktar, Reklam Performansı, Sponsor Raporları listesi, rapor sayfası.

| Marka | Durum | Uçtan uca (1440 + 390) | Safari motoru (390) | denetle / mobil |
|---|---|---|---|---|
| Gastro | bitti | 96/96 | 48/48 | 0 / 0 bulgu |
| Diet | bitti | 98/98 | 49/49 | 0 / 0 bulgu |
| Gourmet | bitti | 96/96 | 48/48 | 0 / 0 bulgu |
| Fit | bitti, `moduller/reklam/rapor.html` yeni | 96/96 | 48/48 | 1 / 0 bulgu (yanlış uyarı) |

Fit'teki tek denetle bulgusu, canlıdaki "Özet kart" gösterim adının "Özet" alan adı sanılması (`G33`).

`pencere.cjs` dört panelin tamamında koşuldu: 118 pencereden 117'si açıldı. Açılmayan: `fit-admin-v3/moduller/reklam/kreatif.html`, "Nokta Ekle". "Reklam" ajanının sayfası, dokunulmadı.

Fit reklam performansı ve raporu öbür üç markadan daha kısa: dönem, gün, yerleşim, kreatif, cihaz ve konum kırılımı yok. Sunucu yalnız kampanya toplamını tutabiliyor.

Diet reklam şeridinde "Reklam alanları" ve "Kurallar" bağları "reklam" ajanının bildirdiği yeni adreslere çevrildi.

Kapanış turunda eklenenler:
- **Hazır Raporlar, dört marka:** ortak liste bileşeniyle arama, durum sekmeleri, Bölüm ve Kaynak süzgeci, kolon seçimi, toplu dışa aktarma; sayaç kartları; veri kaynakları ayrı sekmede.
- **Fit Düzenli raporlar:** Grup, Sıklık, Sahibi, Gösterim, Para birimi süzgeçleri, son çalışma tarihi, toplu planlı gönderime al / dışa aktar / pasif yap (geri al ile).
- **Dönem, dört marka:** "Bugün" ve "Bu çeyrek". Tek günde eğilim grafiği yerine kısa not çıkar (ekran ve PDF).
- **Dışa Aktar, dört marka:** son indirmeler kaydı ve "aynı seçimle hazırla". Dosya saklanmaz.
- **Bağlar:** envanter ve "Neye bakılmalı" bağları listeyi süzülü açar. Diet'te dört eksik ve iki bekleyen iş düz açılır; süzülünce örnek satır kalmıyor.
- **Gourmet:** yukarıdaki tabloda yeni eklenen ölçüler ve "İş birliği raporları" kartı.
- **Gourmet'te "Fit" yazısı:** rapor ekranlarında, veride ve PDF'lerde yok; yalnız dosya adlarında duruyor.

Planlı gönderim ve toplu işlemler için ayrı test: 90/90 (1440, 390, Safari motoru). Kayıtlar sunucuya gitmez; görünüm tarayıcıda saklanır, öbür değişiklikler sayfa yenilenince sıfırlanır.

## İŞ 2 · İndirilebilir Sponsor Performans Raporu (PDF)

26 PDF ve 26 CSV, `<marka>-admin-v3/assets/ornek-raporlar/` altında. Bütün sayfalara gözle bakıldı. Panel, PDF ve CSV aynı hesaptan çıkıyor.

| Marka | Durum | Dosyalar (sayfa) |
|---|---|---|
| Gastro | bitti | pin-drinks-ekim-2026 (8), bosch-kasim-2026, soke-kasim-2026, torku-ekim-2026, migros-ekim-2026, pinar-kasim-2026 (7) |
| Diet | bitti | eti-lifalif-kasim-2026 (8), corny-kasim-2026, alpro-ekim-2026, dr-schar-kasim-2026, liv-hospital-aralik-2026, memorial-aralik-2026 (7) |
| Gourmet | bitti | volta-elektrikli-kasim-2026 (8), kiyi-zeytinyagi-kasim-2026, anadolu-kahve-evi-kasim-2026, lezzet-kapinda-kasim-2026, citir-firin-ekim-2026, citir-firin-eylul-2026 (7) |
| Fit | bitti, yalnız kampanya toplamı | nike-aralik-2026, erikli-aralik-2026, garmin-kasim-2026, bauerfeind-kasim-2026, asics-ekim-2026 (2), proteinocean-aralik-2026, asics-kasim-2026 (3) |
| Fit, ayrıntılı örnek | bitti, ölçüm değil | garmin-ayrintili-ornek (7) |

Fit'in geçerli raporu kısa olandır. `garmin-ayrintili-ornek.pdf` ve `.csv`, öbür markalardaki ayrıntılı şablonun Fit örneğidir: kapağında, her sayfanın altında ve CSV başında "Günlük sayım kurulunca çıkacak rapor örneği" yazar. Rapor listesine satır olarak girmez; Sponsor Raporları sayfasının altında tek bağlantısı var. Verisi `veri/fit.cjs` içinde `AYRINTI`; panelin `veri.js` dosyasına yazılmaz.

Yeniden üretim: `node ortak-v3/rapor/uret.cjs gastro diet gourmet fit`. Test: `node ortak-v3/rapor/e2e.cjs <marka>`, Safari motoru için başına `MOTOR=webkit`. Veri: `ortak-v3/rapor/veri/<marka>.cjs`.

## Son tur (18.12.2026)

- **Kişi adları:** raporlardaki üç ad "Örnek Yönetici 1", "Örnek Yönetici 2" ve "Örnek Analist 1" oldu. Dört markada 32 rapor sayfasının üst çubuğu da örnek ada çevrildi. 26 PDF ve 26 CSV'de kişi adı yoktu.
- **Eksik kalan:** Gastro, Diet ve Gourmet'te sağ üstteki hesap adını `cekirdek/js/kayit.js` (kaynağı `veri/panel.json`) sayfa açılırken yeniden yazıyor; ekranda hâlâ eski ad görünür. Marka ajanlarının dosyası, dokunulmadı.
- **Sayılar:** Diet onay bekleyen 11, ortalama onay 3 saat, açık destek 9 (4'ünün süresi aşıldı). Gastro onay bekleyen 4, tarife bağlı olmayan video 7. Gourmet "3 mekânın kapak görseli yok" (üçünden yalnız biri yayında). Fit destek 4, onay 8, fatura 1, moderasyon 7 zaten doğruydu.

## Son kontrol (18.12.2026)

- **Envanter sayıları panellerle eşitlendi:** Gastro püf noktası 2 taslak, 1 incelemede. Diet soru-cevap 45 yayında, 184 taslak; hizmet paketi 27 yayında; besin 1.211 (1.221 yazıyordu). Gourmet taksonomi 18 aktif; "Onay bekleyen içerik 4" satırı eklendi. Fit rozet 50 (67 yazıyordu; kademe ve aile satırları da sayılmış), salon 0 yayında, 6 örnek kayıt.
- **Rapor listesi araması, dört marka:** satır başlığı ("Nike · 01.12.2026 – 16.12.2026") aranınca satır bulunuyor. Eksik yalnız Fit'te değildi.
- **PDF:** 26 dosyanın bütün sayfalarına bakıldı, hepsi yeniden üretildi. Gastro'daki "Rapor yalnız web sitesini kapsar" notu aynı raporun uygulama satırlarıyla çelişiyordu; canlı metne çevrildi. "Uygulama · Android" tek satıra sığdı. Kampanya adı reklam verenle aynıysa kapakta bir kez yazılıyor.
- **Test:** `ortak-v3/rapor/e2e.cjs` Gastro 96 + 48, Diet 98 + 49, Gourmet 96 + 48, Fit 96 + 48, kalan 0 (Chromium 1440 ve 390 + iPhone 15 WebKit). Yeni `docs/v3/test-rapor.cjs` (arama, envanter = panel sayacı, karşılaştırma, planlı gönderim): Chromium 30, 38, 35, 34; WebKit marka başına 4; kalan 0.
- Planlı gönderim ekranı yalnız Fit'te var.

## Kaldırma adayları

V3'e taşınmadı, onay bekliyor (canlı kodda karşılığı yok):
- Eski önizlemelerdeki rapor çöp kutusu ve bağlantı kopyalama menüsü.
- Dışa aktarımda 7 günlük dosya saklama ve dosya çöpü. Canlı dosyayı saklamıyor; indirme kaydı eklendi.
- Haberden kalan metrikler (yazar, kaynak, yapay zekâ maliyeti, kategori ve sosyal medya sekmeleri) ve reklam veren raporu sihirbazı.

Duruyor, kaldırılabilir:
- Diet'teki 12 kopya reklam sayfası ("reklam" ajanının alanı, dokunulmadı).
- Fit "Düzenli raporlar" listesi: çoğu satır Sistem Raporu sekmelerini yineliyor.

## Sorular

Açık soru yok. Yanıtlananlar: içerik sayılarında liste sayfaları geçerli; Fit raporu kampanya toplamını gösterir; rapor sahibi kişi adıyla (örnek ad) yazılır.

## Sunucu işi

- **Fit reklam sayımı:** yalnız `ReklamAlani` ve `ReklamKampanyasi` var. `gosterim` ve `tiklama` sütunlarını artıran kod bulunamadı; bugün gerçek sayı 0 kalır. Gerekenler:
  - reklam gösterme ve sayma uçları, bot elemesi, aynı ziyaretçiyi tekrar saymama;
  - günlük yerleşim, kreatif, cihaz, kitle ve konum tabloları; sunulan ve görünür gösterim ayrımı;
  - bir kampanyanın birden çok yerleşimi (bugün kampanya tek `reklam_alani_id` tutuyor, V3 paneli çok yerleşim gösteriyor);
  - `reklam_raporlari` tablosu, rapor günündeki toplamın saklanması, PDF üretimi ve e-postayla gönderim.
  Bunlar gelince Fit raporu öbür markaların ayrıntılı şablonuna döner: `veri/fit.cjs` içinde `toplam` kipi kapatılır. Tablo ve alan listesi bu dosyanın sonunda.
- **PDF üretimi (dört marka):** şablon gerçek sayım verisine bağlanacak ve PDF sunucuda üretilecek.
- **Fit planlı gönderim:** kayıt tarafı var (zamanlanmış görevlerde `rapor-gonderim` türü, `ZamanlanmisGorev`), raporu üretip e-postayla gönderen iş bulunamadı.
- **Fit dışa aktarım kaydı:** `aktarim_isleri` tablosu var, rapor indirmelerini yazan kod bulunamadı (yalnız örnek kayıt). Kayıt Gastro'da günlük dosyasında, Diet ve Gourmet'te denetim izinde; "Son indirmeler" listesi bunlara bağlanacak.
- **Google Analytics:** Gourmet ve Fit'te panele veri akışı yok; Gastro'da bağlantı hata veriyor.
- **Search Console:** bağlı değil.
- **Fit:** site içi arama kaydı, salon ve deneme dersi, test sonucu, araç kullanımı ve randevunun gerçekleşme bilgisi (tamamlandı, gelmedi) yok. `rapor_olcumleri` tablosu var, yazan kod yok.
- **Destek ilk yanıt süresi:** Diet ve Gourmet'te tutulmuyor.
- **Bildirim okunma:** Diet ve Gourmet'te tutulmuyor.
- **Diet mobil uygulama reklam sayımı** yok.
- **Sosyal medya gönderi performansı** dört markada da yok.

## Fit ayrıntılı rapor için tablo ve alanlar

Adlar Gourmet'in çalışan kodundan alındı (`d2-alim-1217`, f85c824e; `database/migrations/2026_11_11_400100`, `400200`, `401500`). Fit'te bunların yerine bugün yalnız `reklam_alanlari` ve `reklam_kampanyalari` var.

### Günlük sayım tabloları

| Tablo | Satırın anahtarı | Sayılar | Raporda nerede |
|---|---|---|---|
| `reklam_gunluk_sayfa_metrikleri` | `gun`, `alan_id`, `kampanya_id`, `kreatif_id`, `kaynak`, `sayfa_turu`, `icerik_id` (0: içerik yok) | `sunulan_gosterim`, `gorunur_gosterim`, `tiklama`, `dongu_gosterimi` | özet, günlük trend, günlük veriler, yerleşim, sayfa türü, kreatif, en iyi içerikler, hedefe göre teslimat |
| `reklam_gunluk_kitle_metrikleri` | `gun`, `alan_id`, `kampanya_id`, `kreatif_id`, `kaynak`, `cihaz`, `platform`, `dil` | yukarıdaki dört sayı, `elenen_bot`, `gosterimsiz_tiklama` | cihaz, web ve uygulama, dil; ölçüm kurallarındaki elenen sayılar |
| `reklam_gunluk_konum_metrikleri` | `gun`, `alan_id`, `kampanya_id`, `kreatif_id`, `rezervasyon_id`, `ulke_kodu`, `sehir_anahtari`, `uyelik`, `kaynak` | `gorunur_gosterim`, `tiklama`, `dongu_gosterimi` | konum, üyelik |
| `reklam_gunluk_tekiller` | `gun`, `kampanya_id` | `tekil` | günlük ortalama tekil, günlük sıklık |
| `reklam_gunluk_metrikleri` | `gun`, `alan_id`, `kampanya_id`, `kreatif_id` | `gosterim`, `tiklama`, `sunulan_gosterim`, `dongu_gosterimi`, `etkilesim` | panel toplamları, etkileşimli reklamlar |
| `reklam_gunluk_oge_metrikleri` | `gun`, `alan_id`, `kampanya_id`, `kreatif_id`, `kaynak`, `olay`, `oge_turu`, `oge_id` | `sayi` | Kombin noktası, bulucu, vitrin ve planlayıcıdaki seçimler |

`kaynak` gerçek sayımı demo sayımdan ayırır; rapor yalnız gerçek olanı toplar.

### Yardımcı tablolar

| Tablo | Alanlar | İş |
|---|---|---|
| `reklam_sayim_izleri` | `tur`, `nonce` (ikisi birlikte tekil), `kreatif_id`, `alan_id`, `ziyaretci_ozeti`, `created_at` | aynı olayı ikinci kez saymamak |
| `reklam_gunluk_tekil_izleri` | `gun`, `kampanya_id`, `ziyaretci_ozeti` (üçü birlikte tekil) | tekil ziyaretçi; günlük tuzlu özet, IP saklanmaz |
| `reklam_kreatifleri` | `kampanya_id`, `alan_id`, `ad`, `marka`, `baslik`, `metin`, `cta`, `hedef_url`, `alt_metin`, görsel yolları ve ölçüleri, `bicim`, `durum` | bir kampanyanın birden çok yerleşimi ve kreatifi |
| `reklam_verenler` | `ad`, logo yolları, `durum` | kapaktaki reklam veren |
| `reklam_raporlari` | `reklam_veren_id`, `kampanya_id`, `baslangic`, `bitis`, `durum`, `demo`, `veri` (o günkü sayılar), `veri_ozeti`, `pdf_yolu`, `csv_yolu`, `olusturan_id`, `onaylayan_id`, `onay_at`, `alici_eposta`, `gonderim_at` | rapor listesi, gönderim |

### Var olan Fit tablolarına eklenecekler

- `reklam_kampanyalari`: `kod`, `reklam_veren_id`, `gosterim_hedefi`, `demo`. Bugünkü `gosterim_limit` üst sınırdır, hedef değildir; "Hedefe göre teslimat" ayrı alan ister. `gosterim` ve `tiklama` toplam olarak kalabilir.
- `reklam_alanlari`: sayfa türü (`sayfa`) ve `kod` var, yeterli. Yalnız `reklam_alani_id` ile kurulan tek yerleşim bağı kreatif tablosuna taşınır.

### Sayım kuralları (Gourmet'te çalışan)

- Olaylar: `sunulan`, `gosterim` (görünür), `tiklama`, `bot`, `etkilesim`. Döngü ayrı olay değildir: `gosterim` olayı `dongu` işaretiyle gelirse `dongu_gosterimi` sütununa yazılır.
- Görünür gösterim tanımı (rapordaki metin): alanın en az yarısı 1 saniye ekranda. Döngü gösterimi görünür gösterime eklenmez.
- Olay imzalı jetonla gelir; jeton 2 saat geçerli. Aynı ziyaretçi aynı kreatifi aynı alanda 30 saniye içinde yeniden görürse, 10 saniye içinde yeniden tıklarsa sayılmaz.
- İz satırları 2 gün sonra silinir; sayılar günlük tablolarda kalır.
- Tekil ziyaretçi günlüktür, günler toplanmaz. Rapor dönem toplamı değil günlük ortalama verir.
- Boş `cihaz`, `dil`, `sayfa_turu` ya da şehir "bilinmiyor" demektir; raporda ayrı satır olur.
- Sayım geriye dönük doldurulamaz. Kurulduğu günden önceki dönem için kısa rapor geçerli kalır.

## Revizyon 36 · madde 60.1, 54e, 62 (18.12.2026)

- Komisyon Defteri ve Rezervasyon Takvimi Fit, Gourmet ve Diet'te Gastro düzeninde. Satış ortakları Sponsorlar sayfasında sekme.
- Diet'te yeni sayfa: `moduller/site/reklam-komisyon.html`. Menü ve `kayit.js` kaydı bekliyor.
- Test: `node docs/v3/test-rapor-60-62.cjs [chromium|webkit] [marka]`. Chromium 1440 ve WebKit iPhone 15'te kalan 0.
- Dönem sayısı defter satırlarından: Fit Decathlon ve Gourmet Lezzet Kapında 2 dönem. Gastro takviminde de göz ve kalem var.
- Açık: Gourmet kampanya formunun alan kodları takvimden farklı.

## Madde 82 · program ve plan şablonları (18.12.2026)

- Danışan sayısı `program/atamalar.html` satırlarından hesaplanır: `python3 docs/v3/atama-say.py` (listeyi, düzenleme sayfasını ve kayıt verisini yazar; `--denetle` yalnız bakar). Atama listesi değişince yeniden koşulur.
- `program/sablon.html` sekmeleri: Fit için madde 85'e bak; Diet Bilgiler (`plBilgi`), Günler ve Öğünler (`plPlan`), Öğüne Ekle (`plEkle`), Özet (`plDeger`). Adres: `?sekme=<kimlik>`.
- Test: `node docs/v3/test-sablon-82.cjs [fit|diet]`.
- Açık: Diet `danisan/danisan.html`'de Melis Karaca'nın tamamlanmış "Dengeli Başlangıç Planı" ataması var, atama listesinde yok.

## Fit program şablonu · madde 83, 84, 85 (18.12.2026)

- Antrenör `program/sablon.html` ile yönetim `moduller/program/program.html` aynı form. Sekmeler: `pDetay`, `pPlan`, `pSeo`, `pBildirim`, `ozet` (yalnız antrenör).
- Ortak dosyalar iki panelde birebir aynıdır, birinde değişen öbürüne kopyalanır: `cekirdek/js/program-form.js`, `cekirdek/js/program-ek.js`, `cekirdek/css/program-ek.css`.
- `programForm.doldur(form, kayit)` ve `gunleriYaz(gunler)` formu yazar, bilesen.js ve v3.js'ten önce çağrılır; `oku(form)` `{alan, gunler}` verir. Bir tekrarın saniyesi yalnız burada: `TEKRAR_SN`.
- Yalnız antrenörde: `program/sablon-yayin.js` (kayıt, Yayına Gönder, Özet), `program/sablon-form.css`, ortak kapak dosyası `program/kapak.js`.
- Hazır şablonların günleri `sablon.html` içindeki `dpKayitlar` verisinde (`form.gunler`); Evde İlk Adım'ınki formun kendisinde. Doğum Sonrası Güvenli Dönüş bilerek boş, günleri antrenör doldurur.
- Listede Kopyala kendi kaydını yazar (`<kimlik>-kopya-<an>`). Hiç kaydedilmemiş hazır şablonun içeriği `program/sablon-hazir.js`'ten gelir; `sablon.html`'deki örnek değerler değişirse bu dosya da yenilenir, `test-form-85.cjs` farkı yakalar.
- Kayıt: localStorage `dadaProgram:fit` ve `dadaKapak:fit`. Önce program, sonra kapak yazılır. Yayındaki programın kapağı değişince eskisi `onayliKapak`ta onayı bekler.
- Canlıya alırken: tekrar en az ve en çok iki sayı olur (tek metin kolona yazılacaksa "8-12"), süre hedefi ayrı sayı ve birim, dinlenme sayı ve birim (canlıdaki saniye kolonu için dk × 60), taraf ve not ayrı kolon ister.
- Test: `test-form-85.cjs` (antrenör formu ve onay), `test-egzersiz-83.cjs` (yönetim satırları), `test-kapak-84.cjs`, `test-sablon-82.cjs fit`.
