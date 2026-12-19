# Durum: fit-site düzeltme

Çalışma yeri: `/Users/gaviaworks/Developer/Projects/dada-panel-onizleme-fit-site/` (dal `fit-site-duzeltme`). Commit, push, yayın yok.

| Madde | Durum |
|---|---|
| Denetim aracı (`arac/fit-site-denetle.cjs`) | yapıldı; 516 ölçüm: önce 1247 hata, sonra 0 |
| 1 Akışta banner | yapıldı (kural: `assets/js/reklam/fit-akis.js`) |
| 2 Boş kart yerleri | yapıldı |
| 3 Sayfalama | yapıldı (tek bileşen `FIT_PAGI`) |
| 4 Sponsor kart hizası | yapıldı |
| 5 Etkinlik verisi | yapıldı (49 kayıttan 31: 22 tarihli, 9 tamamlanmış) |
| 6 Banner hover + avatar menüsü | yapıldı |
| 7 Sponsor satırı ortası | yapıldı |
| Tıklama testi (Chromium 1440 + WebKit iPhone 15) | 35 geçti, 0 kaldı |
| Öbür markalar listesi | yapıldı, raporda (giriş gerektiren yerler bakılamadı) |

## Sorular
1. Rotalar sayfasında "Örnek ..." adlı 9 demo rota duruyor. Etkinliklerdeki gibi çıksın mı?
2. Örnek salon ve antrenör kayıtları duruyor. Kalsın mı?
3. `isletme-ekle-v1` içindeki 3 panel bağı kırıktı; var olan `../gourmet-isletme/` ekranlarına bağlandı, ama panel Gourmet markalı. Uygun mu?
4. `fit-baslat.js` içindeki yerleşim JSON'u "üretildi" diye işaretli, üreticisi bu worktree'de yok; elle düzenlendi. Üretici yeniden koşarsa değişiklik ezilir.
5. Hero'daki "40+ antrenör / 40+ program / 40+ konu" sayıları listelerle (8 / 15 / 8) uyuşmuyor. Düzeltilsin mi?
6. Fit kart köşeleri ortak CSS'te 14 değil 16 px ve üstü; sponsor kartları kurala uyup 14 px. Hangisi geçerli?

## Revizyon 36 · işletme ekleme formu (18.12.2026)
Çalışma yeri: `/Users/gaviaworks/Developer/Projects/dada-panel-onizleme-v3-yayin/fit-site/`.

- Madde 49, `isletme-ekle-v1.html`: ülke kodlu telefon, il seçince ilçe, 7 branş, gün gün saat (kapalı, 7/24), en az ve en çok fiyat, özellikler, olanaklar, alan uyarıları. Fotoğraf ve belge düğmeleri dosya seçtiriyor. Sahiplenme formuna telefon, görev ve açıklama eklendi.
- Yeni dosyalar (`assets/js/`): `il-ilce.js` (`ortak-v3/js/il-ilce.js` ile birebir aynı; biri değişirse öbürü de kopyalanır), `fit-il-ilce.js`, `fit-salon-veri.js` (Taksonomi'nin kopyası), `fit-isletme-ekle.js`.
- Test: Chromium 1440 ve 390, WebKit iPhone 15'te 20'şer kontrol geçti. Form hiçbir yere kayıt göndermiyor.

## Madde 107-108 · salon girişi, sahiplenme, yalnız e-posta ile giriş (19.12.2026)
Dosyalar `docs/v3/bekleyen/107-fit-site/` içinde; yayında değil. Yayın sırası 92, 105, 107 (`fit-shell.js` 105 kopyasından türetildi).

- `fit-giris.html`: hesap türü Kullanıcı, Antrenör, Salon. Antrenör ve Salon kendi v3 panelinin giriş ekranını açar (Antrenör önceden ana sayfaya gidiyordu). Kayıt Ol'da Salon başvurusu bağlantısı var. E-posta / Telefon sekmesi ve telefonla giriş alanı kalktı.
- `salon-detay-v1.html`: "Bu işletme senin mi?" kartı Gourmet düzeninde; talep varsa durumunu gösterir. Son güncelleme tarihi yönetimden gelir.
- `isletme-ekle-v1.html`: sahiplenme ve başvuru yönetime düşer, belge yüklenir, durum ve ek belge aynı sayfada izlenir. Gourmet paneline giden bağlar Fit salon paneline çevrildi (yukarıdaki 3. soru kapandı).
- Altlıkta "Antrenör Ol"un altında "Salonunu Ekle": 66 sayfada `fit-shell.js`, altlığı gömülü 22 sayfada `fit-ortak.js`.
- Sözleşme: `docs/v3/sahiplenme-sozlesme.md`. Test: `docs/v3/test-giris-sahiplenme-107.cjs` 457/457 (Chromium 1440 ve 390, WebKit iPhone 15 profili). Gerçek iPhone'da denenmedi.
