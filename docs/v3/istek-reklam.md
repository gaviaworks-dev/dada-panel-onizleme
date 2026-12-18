# İstekler · reklam

18 Aralık 2026. Bu dosyadakiler ortak çekirdek işidir; reklam ajanı dokunmadı.

## Ortak çekirdek

1. **Nokta sahnesi görseli göstermiyor (hata).** `cekirdek/js/bilesen.js` içindeki `gorselBul`, yeni görsel kartının `.kg-resim` öğesini aramıyor; sahne boş zeminde kalıyor. Seçiciye `.kg-resim` eklenmeli. Reklam sayfalarında `reklam.js` ile çözüldü; başka modüldeki nokta sahneleri etkileniyor olabilir.
2. Görsel yükleyici, sınır verilmediğinde "en fazla 10 MB" yazıyor; sınırı KB olan alanlarda "0.5 MB" gibi yazım çıkıyor. 1 MB altı KB olarak yazılmalı.
3. **Yapıldı (lider, 18 Aralık).** Üst sınırı olan listede silme sonrası Ekle düğmesi pasif görünüyordu. `cekirdek/js/satir.js` içindeki `sinir(L)` yalnız aynı dosyanın `yenile()` işlevinden çağrılıyor; çöpe taşıma `kb-liste-yenile` olayı gönderiyor ama `sinir` çalışmıyor. Düğme tıklanınca açılıyor, yalnız soluk ve "En çok 5 nokta" yazılı kalıyor. Öneri: `kb-liste-yenile` dinlenip `sinir(L)` çağrılsın. Örnek: Fit kreatif formu, Nokta Ekle.

4. **Yapıldı (lider, 18 Aralık); yeni bulgu var.** Yan taşma giderildi. Yeni bulgu: 390 pikselde bir kutu işaretlenince menü ekranın üstüne kaçıyor (top 211 → -352). Telefonda menü translate ile yerleşiyor; kolon gizlenince sayfa kısalıyor ama translate yeniden hesaplanmıyor. Öneri: kolon menüsünün change dinleyicisinde `kbAcilirSigdir(M, b)` çağrılsın. Lidere iletildi. Eski bulgu: **Kolonlar menüsü telefonda taşıyor.** 390 pikselde `is-kutu` ızgarası 4 sütun kuruyor, yazılar kutudan taşıyor; `bilesen.css:2167`deki alt alta düzeni eziyor. Öneri: 900 pikselin altında menüye `max-width:calc(100vw - 16px)` ve 2 sütun.
5. **Ortak (i) balonu.** Uzun açıklama kuralı (REHBER: uzunu (i)ye) için çekirdekte bileşen yok; Diet'te yalnız `panel-ek.js` içinde `data-dd-i` var. Reklam sayfalarında çekirdeğin `data-acilir` açılırı ve sayfaya gömülü kısa bir `<style>` ile çözüldü (`.rk-i`, `.rk-b`). Çekirdeğe alınınca bu stil silinebilir.
6. **Kısmen yapıldı (01.14'te başka el).** Gourmet `kayit.js` yenilendi; `uye.reklam-teklifleri` ve `uye.reklam-teklifi` girdi, ama `site.partner-basvurulari` hâlâ duruyor (`moduller.json`'da yok). Diet, Fit ve Gastro'da `kayit.js` ile `moduller.json` birebir aynı. Eski not: **`kayit.js` güncellenmeli.** Diet, Gourmet ve Fit'te `moduller.json` değişti (yeni grup `reklam-satis`, Gourmet ve Fit'te `reklam` modülünün adı ve grubu, sayfa başlıkları, yeni sayfa `site.reklam-alanlar`). `cekirdek/js/kayit.js` bu turda ortak dosya yasağı yüzünden yenilenmedi; `site.reklam-alanlar` için rol kapısı ve aramadaki ad eksik.
7. **Liste sırası bildirimi.** `data-sirali-liste` tablosunda sürüklemeden sonra "Sıra kaydedildi" bildirimini yalnız Gastro ve Diet'in `panel-ek.js`'i veriyor; reklam sayfalarında `panel-ek.js` yüklü değil. Sayfaya bir satırlık betik kondu. Çekirdeğe alınabilir.

## Bilgi

8. Gourmet ajanına: Reklam verenler listesindeki "Kolonlar" düğmesi geri geldi.
9. Gourmet ajanına: Reklam Teklifleri canlıda (`d2-alim-1217`) Destek grubunda liste ve ayrıntı ekranı olan ayrı bir bölüm. Panelde en yakın karşılığı `moduller/site/partner-basvurulari.html`; reklam ajanının dosyası değil, karşılaştırılmadı. Menüde gourmet-admin'in kaydındaki yerinde duruyor (Üyeler ve Etkileşim).
10. Denetim aracına: `yuvarlak-dugme` kuralı nokta pimlerini (`.kns-nokta`, `.rkp-nokta`), `G82` kuralı takvimleri saymamalı.
11. **Yapıldı (rapor ajanı).** Altı sayfanın h1'i "Performans" ve "Reklam Raporları" oldu; `<title>` "Performans ve Metrikler" olarak kaldı. Eski not: Rapor ajanına: Diet, Gourmet ve Fit performans ve rapor sayfalarının başlığı hâlâ "Reklam ve Sponsorluk"; şerit kalktığı için menü satırı adı ("Performans", "Reklam Raporları") önerildi, mesajla iletildi.
12. Gourmet ajanına: `moduller/site/reklam-teklifi.html` (onun sayfası) içinde gerçek kişiye benzeyen 7 ad, e-posta ve `+90 555 000 10 21–26` telefonları ile üst çubukta "Selin Aydemir" duruyor. Mesajla iletildi.
13. Lidere: üst çubuktaki yönetici adı reklam sayfalarında "Örnek Yönetici 1" (ÖY) oldu. Aynı panelin öbür sayfalarında hâlâ "Selin Aydemir" yazıyor. Paneller arasında ortak bir karar gerekiyor.
14. Lidere, çekirdek: iPhone WebKit'te bazı sayfalarda "ResizeObserver loop completed with undelivered notifications" bildirimi çıkıyor (Gastro `site/reklam.html`; Fit `kreatif`, `kreatifler`, `sponsorluk-form`). İşlev bozulmuyor. Öneri: gözlemci geri çağrısındaki ölçü değişikliği `requestAnimationFrame` içine alınsın; adaylar `kabuk.js` satır 283 ve `bilesen.js` satır 368, 581, 994 (kesin kaynak ayrıştırılmadı).
15. Lidere, çekirdek: üst çubuktaki ad HTML'de "Örnek Yönetici 1" ama Gastro, Diet ve Gourmet'te açılışta "Selin Aydemir" yazılıyor; `kabuk.js` adı panel verisinden alıyor. Madde 13'ün çözümü orada.
16. Diet'e: `cekirdek/css/fit-ek.css` satır 156, 640 pikselin altında yan yana iki ve daha çok seçimi (`.kb-arac-sag > .kb-secim`) gizliyor. Liste araç çubuğu bunları "Filtreler"e taşıdığı için orada sorun yok; liste dışındaki süzgeç çubukları telefonda tamamen kayboluyor. Reklam Alanları sayfasında sayfa içi stille aşıldı.
