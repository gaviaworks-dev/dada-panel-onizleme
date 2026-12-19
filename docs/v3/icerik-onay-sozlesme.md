# Madde 90-92 · uzmanın egzersiz, besin ve challenge değişiklikleri (önizleme, yalnız tarayıcıda)

Anahtar: localStorage `dadaIcerik:fit` ve `dadaIcerik:diet`. Değer `{ "<tür>:<id>": kayıt }`; tür `egzersiz`, `challenge` ya da `besin`.

Kayıt: `tur, id, ad, uzman{slug,ad}, asil, kutuphane, ozel, site, alan{}, yazi{alan:[etiket,metin]}, kapak{veri,ad,alt}|null, durum, gonderim, zaman, karar{sonuc,gerekce,kim,zaman}|null, onayli|null, eski|null, degisen[]`.

- Durumlar: `taslak`, `onay-bekliyor`, `duzeltme-istendi`, `reddedildi`, `onaylandi`, `kaldirildi`.
- `degisen`: kayıttaki özgün hâlden farklı olan alanlar. Site ve admin formu yalnız bunları yazar, öbür alanlar olduğu gibi kalır.
- Site yalnız onaylananı gösterir: durum `onaylandi` ise kayıttaki, değilse `onayli`. İkisi de yoksa sayfanın bugünkü içeriği durur.
- `ozel` (Yalnız danışanlarıma özel) açıksa kayıt siteye ve admin onayına gitmez.
- Admin kararı ve geçmişi ayrı anahtarda: `dadaIcerikOnay:<marka>`; kayıt kimliği `<tür>-<id>-<gönderim ms>`.
- Kapak oranı: challenge 5:4 (1200×960), egzersiz 1200×750, besin 1200×1200, antrenör ve diyetisyen profil kapağı 21:5 (1680×400).
- Besin porsiyonu 100 g değilse besin değerleri admin formuna yazılmaz; onay ekranında okunur. Formdaki değerler 100 g içindir.
- Program fiyatı bu anahtarda değildir: `dadaProgram:fit` kaydında `alan.fiyat` ("2.400,00") ve `alan["fiyat-donemi"]` (`paket`, `aylik`). Boşsa sitedeki fiyat olduğu gibi kalır.

Dosyalar
- Uzman: `program/icerik.js`, `program/icerik.css` (iki panelde aynı); `egzersiz.html`, `challenge.html`, `besin.html` ve liste dosyaları.
- Admin: `cekirdek/js/icerik-onay.js` (Fit ve Diet'te aynı); egzersiz, challenge ve besin için onay listesi ve değişiklik sayfası.
- Site: `docs/v3/bekleyen/92-fit-site/`. Yayın onayı gelince `fit-site/` içine kopyalanır.

Testler: `docs/v3/test-icerik-onay-90-92.cjs`, `docs/v3/test-alan-denetimi-92.cjs`.
