# Ortak bileşen istekleri: gourmet-isletme-v3

Hiçbiri engel değil. 18.12.2026 durumu: 1, 4–8 ve 10 çekirdekte düzeldi; 2, 3 ve 9 açık, panelde geçici çözüm sürüyor.

1. (Çekirdekte düzeldi, 18.12.2026; `data-kpi-sekme` ve `dis.js` çözümü kaldırıldı, kartlar `data-kpi-suz="#liste|durum|sekme"`) **Sayaç kartı durum sekmesini açamıyor** (isletme/belgeler, destek/index, talep/index). `data-kpi-suz` yalnız süzgeç seçer, sekmede basılı görünmez. Panelde `data-kpi-sekme` yazıldı. Öneri: `data-kpi-suz="#liste|durum|deger"` sekmeyi de tanısın.
2. **Bağımlı havuz yok** (mekan/konum, isletme/basvuru, isletme/sirket). `data-bagla` il seçilince ilçe havuzunu değiştiremiyor. Panelde `data-ana-kaynak` + `data-alt-harita` yazıldı.
3. **Koşullu zorunlu alan yok** (menu/kalem). Panelde `data-zorunlu-eger` + `data-yildiz` yazıldı.
4. (Çekirdekte düzeldi, 18.12.2026; `dis.css` içindeki zemin ve çizgi kuralları kaldırıldı) **`kb-degerler` tek sayıda değerde gri hücre bırakıyor** (talep/yorum, isletme/basvuru). Öneri: zemin beyaz, çizgi hücre kenarında.
5. (Çekirdekte düzeldi, 18.12.2026) **Satır ayrıntısı penceresinin düzenleme kipi tarayıcının kendi `select` öğesini kullanıyor** (`satir.js`).
6. (Çekirdekte düzeldi, 18.12.2026; fotoğraf listelerine `data-kayit-notu="sayfayı kaydedince onaya gider"` yazıldı) **Çoklu yükleme bildirimi yanlış vaat ediyor** (mekan/fotograflar): "sayfayı kaydedince yayına geçer" yazıyor, işletme panelinde fotoğraf önce onaya gider. `satir.js:454` ve `519`; metin listeden verilebilmeli.
7. (Çekirdekte düzeldi, 18.12.2026; destek, belge, banka hesabı ve Fit'te kullanıcı, bildirim, talep, başvuru, yorum, kayıt listelerine `data-liste-cop-not` yazıldı) **Silme onayı her kayda "yayından kaldırılır" diyor** (destek/index): destek talebi ya da belge yayında değildir. Metin listeden verilebilmeli.
8. (Çekirdekte düzeldi, 18.12.2026; `data-suz-coklu` nitelikleri kaldırıldı) **`data-suz-coklu` unutulunca süzgeç sessizce boş dönüyor.** Öneri: satır değeri `|` içeriyorsa kendiliğinden çoklu eşleşsin ya da denetçi uyarsın.
9. **Denetçi G31, `data-kayit-icin` ile gizlenen alt satırları da sayıyor** (talep/yorum).
10. (Çekirdekte düzeldi) **Çıkış uyarısı taslağı olmayan sayfada da taslaktan söz ediyor** (`form.js:311`; iki panelin bütün formları). Düğme doğru ("Kaydet ve Çık"), metin "değişikliklerinizi taslak olarak kaydedebilirsiniz" diyor. Öneri: sayfada "Taslak Kaydet" yoksa metin "değişikliklerinizi kaydedebilirsiniz" olsun.
