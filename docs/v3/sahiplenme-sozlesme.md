# Madde 107 · salon sahiplenme ve salon başvurusu (önizleme, yalnız tarayıcıda)

Akış: site formu → Fit yönetim paneli → karar → sitede sonuç → onaylanınca salon paneli (`fit-isletme-v3/hesap/giris.html`).

| Adım | Yer |
|---|---|
| Kart "Bu işletme senin mi?" | `salon-detay-v1.html`, sağ sütun, Salonu Ara düğmesinin altı |
| Sahiplenme formu | `isletme-ekle-v1.html?durum=sahiplen&salon=<salon>` |
| Yeni salon başvurusu | `isletme-ekle-v1.html` |
| Gönderilenlerin durumu, ek belge | `isletme-ekle-v1.html?durum=gonderildi` |
| Talep listesi ve kararı | `fit-admin-v3/moduller/kesif/sahiplenme.html`, `sahiplenme-talebi.html?id=` |
| Başvuru listesi ve kararı | `fit-admin-v3/moduller/kesif/salon-basvurulari.html`, `salon-basvuru.html?id=` |

## Kayıt
localStorage `dadaSahiplen:fit` = `{ "<kayıt>": kayıt }`. Kayıt kimliği `sahip-<salon>-<ms>` ya da `basvuru-<ms>`.

- Ortak: `id, tur (sahiplenme | basvuru), no, salon{kimlik,ad,yer}, kisi, telefon, eposta, belgeler[], durum, zaman, karar`.
- Sahiplenme: `gorev (sahibi | ortagi | muduru | yetkili-calisani), gorevAd, aciklama`.
- Başvuru: `il, ilce, adres, branslar[], web, yediYirmiDort, saatler[7]{kapali,ac,kapa}, fiyat{az,cok}, ozellikler[], olanaklar[]`.
- Belge: `ad, tur, dosya, boyut, zaman, veri`. PDF, JPG, PNG; en fazla 10 MB. Görsel küçültülür; 300 KB üstü PDF'in yalnız adı saklanır (`veri: null`). Sonradan istenen belgenin türü `ek`.
- `karar`: `{ sonuc (onayla | ek-belge | reddet), gerekce, kim, zaman }`. Gerekçe başvurana görünür.

Durumlar: `yeni`, `belge-inceleniyor`, `eksik-belge` (başvuru), `devredildi` (sahiplenme onayı), `onaylandi` (başvuru onayı), `reddedildi`.

localStorage `dadaSahiplenOnay:fit`: geçmiş ve karar notu. Yalnız yönetim paneli okur, siteye gitmez.

## Kurallar
- Otomatik onay yoktur; karar ayrıntı sayfasında verilir. Ek belge ve ret gerekçe ister.
- Aynı e-posta, aynı salon için ikinci açık talep gönderemez. Farklı kişiler gönderebilir; yönetimde "Çakışan talep" olarak yan yana görünür.
- Bir talep onaylanınca o salonun açık öbür talepleri kapanır. Onlara kişi adı verilmez.
- Daha önce devredilmiş salona gelen talepte eski devir de karşılaştırmada görünür; eski sahibin erişimi kendiliğinden kapanmaz.

## Son güncelleme satırı
localStorage `dadaSalon:fit` = `{ "<salon>": { dogrulama: "YYYY-AA-GG" } }`. Yönetimde salon formu, Temel bilgiler, "Son doğrulama tarihi". Kural Gourmet ile aynı: tarih 90 günden yeniyse "Bilgiler yakın zamanda doğrulandı" yazısı çıkar, eskiyse yalnız tarih, boşsa satır çıkmaz.

## Sunucuda yapılacaklar
Kaydın ve belgelerin saklanması (özel depo), sonuç e-postası, onayda salon hesabının açılması ve o salona bağlanması. Önizlemede panelin girişi bu kaydı okumaz.

Dosyalar: site `assets/js/fit-sahiplen.js`, `assets/js/fit-isletme-ekle.js`; yönetim `cekirdek/js/sahiplenme-onay.js`, `cekirdek/js/salon-dogrulama.js`. Test: `docs/v3/test-giris-sahiplenme-107.cjs`.
