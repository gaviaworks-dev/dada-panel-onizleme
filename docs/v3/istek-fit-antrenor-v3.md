# Ortak bileşen istekleri: fit-antrenor-v3

Ortak dosyalara dokunulmadı. Panelde geçici çözüm varsa yanında yazılı.

1. **Sayaç kartı telefonda menüyü açık bırakıyor**: çekirdekte düzeldi, istek kapandı; geçici çözüm kaldırıldı.
2. **Satır formu kaydedince olay**: `kb-satir-duzenlendi` kullanılıyor, istek kapandı; geçici yakalama kaldırıldı.
3. **Satır formu arama metnini eziyor**: çekirdekte düzeldi, istek kapandı; geçici koruma kaldırıldı.
4. **Para alanı simgesiz** (G60). Karar: panel kendi alanını (`data-dp-para`) kullanmayı sürdürüyor; iki maske aynı alanda çalışmıyor. Çekirdeğe alınacaksa gereken: simge, kuruş tamamlama, para birimine göre biçim.
5. **İkon seçici**: çekirdekteki `kb-ikon-sec` kullanılıyor, istek kapandı; panelin kendi bileşeni ve stili kaldırıldı.
6. **⋯ menüsünden tek satırın durumunu değiştirme** yok. Geçici: `data-dp-durum="durum|renk|yazı|bildirim"`.
7. **`kb-degisti` kuralı** rehbere yazıldı, istek kapandı.
8. (KAPANDI 18.12, çekirdekte 28 px) **Bağlama etiketindeki çarpı**; paneldeki geçici stil kaldırıldı.
9. (KAPANDI, "· " ayracı dahil çekirdekte çözüldü 17.12) **Dar masaüstünde tablo taşması**: çekirdekte düzeldi, istek kapandı; paneldeki geçici stiller kaldırıldı. Küçük öneri: adın altına inen iki satırlı değerlerde araya "· " girmiyor ("Aylık Koçluk 2 / 8 seans kaldı").
10. **Telefonda iki satırlı hücre bitişik**: çekirdekte düzeldi, istek kapandı; geçici stil kaldırıldı.
11. (KAPANDI, çekirdekte çözüldü 17.12) **Bildirim, telefonda alttan açılan pencerenin düğmesini örtüyor.** Bir işlemden hemen sonra pencere açılınca "Geri al" bildirimi Gönder / Uygula düğmesinin üstünde kalıyor (390 px, danisan/index davet penceresi). Öneri: pencere açıkken bildirim pencerenin üstünde ya da ekranın tepesinde dursun. Geçici çözüm yok.
12. **Telefondaki pencerede açılan seçim menüsü titriyor.** Konumu sürekli yeniden yazılıyor (576,9 ile 577 px arası); gözle görülmüyor. Safari motoru sohbet ekranında "ResizeObserver loop" uyarısı da veriyor; nedeninin bu olduğu doğrulanmadı.
13. **`data-kosul-icin` tek başına kullanılınca kalem kalıcı gizleniyor** (`bilesen.js`, ⋯ menüsü): koşulu tutmayan bir satır açıldıktan sonra tutan satırda da görünmüyor, çünkü `hidden` yalnız `data-durum-icin` taşıyan kalemde sıfırlanıyor. Öneri: döngüden önce `[data-kosul-icin]:not([data-durum-icin])` için `hidden=false`. Panelde iki nitelik birlikte yazılarak aşıldı (satış listesi, değerlendirmeler).
14. **`kayit-doldur.js` antrenör kayıtlarını eksik veriyle eziyor** (18.12). Panelin `ornek-kayit.js` dosyası kaydı tam dolduruyor; ardından ortak dosya listedeki kısaltılmış metni yazıyor. Görülen: `danisan/hazir-yanit.html?id=erteleme` metni "…sana uygun iki…" diye kesiliyor ve böyle kaydedilebiliyor; `takvim/seans.html?id=…` alt başlığında danışan adı kayboluyor; `danisan/danisan.html?id=mert-kaya` alt başlığı değişiyor. Ortak dosya engellenince üçü de doğru. Öneri: sayfadaki `#dpKayitlar` istenen `id`'yi içeriyorsa ortak dosya hiç çalışmasın.
