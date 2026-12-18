# Rapor · ortak çekirdek ve marka ajanlarından istekler

1. **KAPANDI · Liste sayfaları süzülü açılsın.** Çekirdekte `?durum=` ve `?suz-<anahtar>=` geldi, rapor bağları çevrildi.
2. **KAPANDI · `.pc-title` satır yüksekliği.** Ortak CSS'e alındı, rapor CSS'indeki satır kalktı.
3. **Fit `moduller.json`:** yeni `moduller/reklam/rapor.html` sayfası kayıtlı değil. Önerilen kayıt: `reklam.rapor`, `menude: false`. Gourmet'teki `rapor` kaydı örnek alınabilir.
4. **KAPANDI · Gastro `moduller/tarif/video.html`:** tarife bağlı olmayan video her yerde 7.
5. **Diet `moduller/uye/icerik-onaylari.html`:** sayaç 11, "Bekleyen" sekmesi 6 gösteriyor; raporda 11 kullanıldı. `moduller/saglik/index.html`: sayaçta yayında 10, sekmede 11.
6. **Fit `moduller/reklam/kreatif.html`:** "Nokta Ekle" penceresi `pencere.cjs` testinde açılmıyor.
7. **Gastro, Diet, Gourmet `veri/panel.json` ve `cekirdek/js/kayit.js`:** sağ üstteki hesap adı, baş harfi ve e-postası Fit'teki gibi örnek ada çevrilsin. Rapor sayfalarının HTML'i değişti, ekrandaki adı bu dosya yazıyor.
8. **KAPANDI · Gourmet `moduller/uye/degerlendirmeler.html`:** sayaç 5, "İnceleme bekliyor" sekmesi 2 gösteriyor; raporda 5 kullanıldı.
9. **Gastro `moduller/kontrol-paneli/index.html`:** "Onay bekleyen içerik" 1 yazıyor, İçerik Onayları ekranı 4. Rapor 4 kullanıyor.
10. **Fit `moduller/kontrol-paneli/index.html`:** destek kartı "Birinin yanıt süresi geçti" diyor, Destek ekranında süresi geçen 2. Rapor 2 kullanıyor.
11. **Diet `moduller/saglik/index.html`:** sayaç 10, sekme 11, listede 10 satır. Rapor 10 kullanıyor.
