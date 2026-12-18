# Gastro yönetim paneli · ortak bileşen istekleri

1. **Liste araç çubuğu: yazarken arama kutusu kayboluyor.** Sayfa: `moduller/sef/paketler.html`, 1440 px. Arama yazılınca "Süzgeçleri temizle" düğmesi çıkıyor, çubuk daralıp `is-ara-ikon` sınıfını alıyor ve `.fb-search` gizleniyor; odak kayboluyor, yazılan metin görünmüyor. Durum çipi çok olan her listede olur. Öneri: kutu odaktayken ya da içinde metin varken gizlenmesin. Geçici çözüm bu panelin `cekirdek/css/panel-ek.css` dosyasında; onaylı `tarif/index.html` bu dosyayı yüklemediği için orada geçerli değil.
2. **Denetim, `Öncelik` adlı açılır listeyi sıra girdisi sayıyor** (G61). Sayfa: `moduller/uye/destek-talep.html`, `destek.html`. Buradaki öncelik Acil/Yüksek/Normal/Düşük; sıra değil. Öneri: kural yalnız sayı girdisine baksın.
3. ~~Seçim penceresinin örtüsü `fit-ek.css` içinde.~~ **Çözüldü** (17.12.2026): kural `v3.css` içinde.
4. ~~Bildirim kutusunun boş alanı dokunmayı engelliyor.~~ **Çözüldü:** `v3.css` içinde; `panel-ek.css` içindeki geçici kural kaldırıldı.
5. ~~Toplu durum işlemi satırdaki ilk hapı değiştiriyor.~~ **Çözüldü:** yalnız Durum sütunu değişiyor; Çeviri, Grup ve servis hapları V2'deki gibi geri geldi.
6. **Sosyal medya konum alanı satır içi arama** (G9/G72). Sayfalar: `moduller/sosyal-medya/gonderi.html`, `moduller/uye/duyuru.html`. Alanı ortak bileşen çiziyor; panelden değiştirilmedi. Ana oturumun sırasında.
7. ~~Kapalı onay ve kod pencerelerine Tab ile ulaşılıyor.~~ **Çözüldü** (18.12.2026): kapalı pencere `v3.css` içinde `visibility:hidden`.
8. ~~Pencere açılınca ana düğme Safari'de pasif görünmüyor.~~ **Çözüldü** (18.12.2026): `bilesen.js` pencere açıldıktan sonra `kbPasifGuncelle()` çağırıyor.
