# Ortak bileşen istekleri · diet-admin-v3

Ortak dosyalara dokunulmadı; geçici çözümler `diet-admin-v3/cekirdek/js/panel-ek.js` ve `css/panel-ek.css` içinde.

1. **Arama kutusu yazarken kapanıyor** (`bilesen.js` 837, araç satırı): çok çipli listede (Sağlıklı Tarifler, 1440 px) sonuç daralınca satır yeniden ölçülüyor, `is-ara-ikon` geliyor ve odaktaki arama kutusu kayboluyor. Öneri: kutu odaktayken ya da doluyken `is-ara-acik` kalsın. Geçici çözüm var. · KAPANDI (18.12): çekirdekte; panel düzeltmesi kaldırıldı, 1440 ve 390 px'te denendi.
2. **İkon listesi** (G42): `.kb-ikon-sec` yalnız görünüm; 150 ikonluk Türkçe adlı liste her sayfaya yazılamaz. Öneri: ortak ikon havuzu. Geçici: `[data-ikon-sec]` yer tutucusu `.kb-ikon-sec`'e çevriliyor.
3. **Dile bağlı etiketler** (G53, G72): `[data-bagla]` dil seçicisine bağlanmıyor; etiketler dil başına ayrı. Geçici: `input[data-etiketler][data-dil-bagli]`.
4. **(i) açıklama balonu** (G57): ortak, dokunmayla açılan ve telefonda 32 px alanı olan balon yok. Geçici: `[data-dd-i]`.
5. **Sıralanabilir liste** (G73): `data-sirali` yalnız `data-satir-form` olan listede tutamaç üretiyor. Gastro'daki `data-sirali-liste` de panele özgü. Öneri: ortak hale gelsin.
6. **Koşullu alan blok içinde** (`data-goster-eger`): aynı adlı alan birden çok blokta olunca ilk bloktaki değeri okuyor. Öneri: önce en yakın `.kb-blok`. Geçici: `data-dd-eger`.
7. **Bildirim kaydet düğmesini örtüyor**: kısa sayfalarda sağ alttaki bildirim "Güncelle" düğmesinin üstüne geliyor. Öneri: bildirim, kayıt çubuğunun üstünden başlasın. · KAPANDI (18.12): çekirdekte; 258 kayıt düğmesinde 1440 ve 390 px'te denendi, örtüşme yok.
8. **Telefonda alt başlık kesiliyor** (`.ph-sub.kb-tek`): uzun tek satır ekran kenarında bitiyor. Geçici: telefonda iki satıra iniyor. · KAPANDI (18.12): çekirdekte; panel stili kaldırıldı.
9. **Serbest satır ve birimli alan** (`.kb-sat`, `.kb-birimli`): stiller yalnız Gastro'nun panel dosyasında; ortak hale gelsin.
10. **Kap kapanınca olay kayboluyor**: pencere içindeki düğmenin `kb-onaylandi` olayı, pencere kapandığı için sayfaya çıkmıyor. Öneri: olay pencereyi açan düğmeden de gönderilsin. · KAPANDI (18.12): çekirdekte.
11. **`data-dogrula` sayımı**: zorunlu alan uyarısı yalnız yeşil ve kırmızı düğmede çalışıyor; gri düğme pasif görünmüyor.
12. **`data-durum-icin` satırda çalışmıyor**: satır düğmesi kaydın durumuna göre gizlenemiyor. Geçici: Arama Yönetimi'nde CSS (`.dd-ar-*`). · KAPANDI (18.12): çekirdekte; Arama Yönetimi, Moderasyon ve Bildirimlerim `data-durum-icin`e geçti, panel stili kaldırıldı.
13. **KPI süzgeci alt çizgili değeri eşleştirmiyor** (`data-kpi-suz`): değerler tireli yazılmak zorunda.
14. **Kayıt ekranında sonuç durumu**: `data-sonra-durum` yalnız tablo satırında çalışıyor; ayrıntı sayfasında Durum kartı değişmiyor. Geçici: `panel-ek.js`. · KAPANDI (18.12): çekirdekte; panelde yalnız "işlem tekrarlanmaz" kısmı kaldı.
15. **Yalnız `required` yazan alan sessizce geçiyor**: ortak denetim `data-zorunlu` arıyor. Bir silme onayı bu yüzden açıkta kalmıştı. Öneri: `required` da sayılsın. · KAPANDI (18.12): çekirdekte; panelde yalnız `required` yazan alan yok, yanlış engelleme görülmedi.
16. **Tablodaki aç/kapat düğmesi 18 px taşma yapıyor** (`.ptable .toggle`): gizli kutuya konum verilmeli. Geçici çözüm var. · KAPANDI (18.12): çekirdekte; panel stili kaldırıldı.
17. **İzin matrisi telefonda yatay kayıyor** (`.kb-matris`). Geçici: 700 px altında kart. · KAPANDI (18.12): çekirdekte; panel stili kaldırıldı.
18. **Görünen "Prototip" yazıları**: e-posta kodu penceresi ve giriş ekranı ile üst bardaki rol değiştirici. Canlıya giderken kaldırılmalı. · KAPANDI (18.12): giriş ve kod ekranındaki yazılar kalktı ("Önizleme ekranları"); üst bardaki "Prototip rol değiştirici" başlığı dört panelde de aynı, değiştirilmedi.
19. **Yükleme alanında var olan görsel** (`data-ft-gorsel`): kayıtlı görselle açılamıyor, hep boş kutu geliyor. Öneri: `data-hazir="adres|ad|bilgi"`. Geçici: Medya kaydında "Şu anki dosya" satırı (`dd-simdiki`).
20. **`pencere.cjs` klasör adı**: ikinci değişken panel adı sayılıyor; `denetle` ve `mobil` gibi klasör süzgeci alsa iyi olur.
21. **Telefon giriş logosu** (`bilesen.css`, `.kb-giris-dar-logo`): sabit `tema/dada-koyu.svg` bekliyor; dosya olmayan panelde logo sessizce kayboluyor. Diet yönetimde dosya eklendi; `diet-diyetisyen-v3/tema` ve `fit-isletme-v3/tema` içinde de yok. Öneri: marka değişkeni.
22. **Tireli süzgeç anahtarı** (`bilesen.js`, `gec`): `r.dataset[k]` tireli `data-suz` adını okuyamıyor, süzgeç hep boş dönüyor. Öneri: `getAttribute('data-' + k)`. Geçici: anahtarlar bitişik yazılıyor.
23. **Süzgeçsiz düz tablo telefonda taşıyor** (`.ptable .kb-ana` en az 190 px): Durum sütunu kesiliyor. Geçici: `panel-ek.css`.
