# Ortak bileşen istekleri · gourmet-admin-v3

Panelde geçici çözüm varsa yanında yazılı. Ortak dosyalara dokunulmadı.

1. **Filtreler düğmesi eşiği** (`bilesen.js`, araç çubuğu): düğme yalnız birden çok süzgeçte çıkıyor; tek süzgeçli listede ayrı açılır liste kalıyor (G51). Öneri: `suzler.length > 0` olunca çıksın. Geçici: `panel-ek.css`.
2. **SEO Skoru kartı** (`v3.js`): kendiliğinden eklenen kart, kurulum bittikten sonra eklendiği için boş kalıyor. Öneri: karttan sonra `window.kbKur(kart)`. Geçici: kart sayfada hazır duruyor (onaylı örnekteki gibi).
3. **Sayaç kartı süzgeci** (`data-kpi-suz`): satır değerine göre (ör. durum) süzen kartta ikinci basış süzgeci geri almıyor; basılı görünüm yalnız `.kb-secim` ile eşleşiyor. Geçici: `data-gez-kapsam` + `data-gez-suz`.
4. **Blok özeti bağlama alanını okumuyor** (`v3.js`, `ozetDeger`): `[data-bagla]` olan blokta kapalı satır "Durak 1" yazıyor (Editoryal rota). Öneri: `kbDeger()` varsa ilk adı özet say. Geçici: bloklar açık duruyor.
5. **Bağlama etiketindeki çarpı** 20×20 px; telefonda küçük (`mobil.cjs` bulgusu: rota, şube). Öneri: ortak CSS'te dokunmada 32 px. Geçici: `panel-ek.css`.
6. **İkon seçici** (G42): önizlemeli ızgara ortak bileşen değil; panelde `.kb-ikon-sec` sınıfıyla yapıldı, ortak CSS'e alınması önerilir.
7. **Para girdisi** (G60): harf girilmeyen, yapıştırılanı sayıya çeviren maskeli alan yok. Panelde yalnız ₺ öneki ve sayı klavyesi var.
8. **Satır penceresi** (`satir.js`) `[data-bagla]` alanını okuyup yazmıyor; pencereli satırlarda kayıt bağlama kullanılamıyor.
9. **Video mecraları sosyal şeritte bozuluyor** (`v3.js`, `kur('[data-video]')`): `form.js` YouTube Shorts, Reels ve TikTok düğmelerine `data-video` koyuyor; v3 bunları video yükleme alanı sanıp içini değiştiriyor ("Diğer" menüsünde bozuk görünür). Sayfa: `uye/duyuru`, `sosyal-medya/gonderi`. Öneri: `[data-video]:not(.kb-platform)`. Çekirdekte düzeldi; iki sayfada 1440 px ve iPhone Safari motorunda denendi.
10. **Platform şeridi taşması** (`form.js`, `tasma`): "Diğer" düğmesinin genişliği yazısı boşken ölçülüyor, şerit 70 px taşıyor (V2'de de var). Çekirdekte düzeldi; geçici çözüm kaldırıldı. Şerit iki sayfada 1440, 390 ve iPhone Safari motorunda sığıyor.

11. **Sosyal medya bölümündeki etiket kutusu** (`uye/duyuru.html`, `sosyal-medya/gonderi.html`): çekirdeğin ürettiği etiket girişi hâlâ eski satır içi kutu (`.kb-cip-girdi`); denetim G9-G72 diyor. Öneri: çekirdek bu kutuyu `data-bagla data-serbest` olarak üretsin. Karar: olduğu gibi kalıyor (kullanıcının "Sosyal Medya olduğu yerde kalsın" talimatı).

12. **Arama kutusu yazarken kayboluyor** (`bilesen.js`, `yerlestir`; bütün paneller): her aramadan sonra araç çubuğu yeniden yerleşiyor; yer azsa `is-ara-ikon` eklenip kutu `display:none` oluyor, odak düşüyor, ikinci harf yazılamıyor. Görüldüğü yer: 1440 px'te `kesif/index.html` ve `kesif/etkinlikler.html` (uçtan uca testte yakalandı). Öneri: arama kutusunda yazı ya da odak varken `is-ara-ikon` eklenmesin. Çekirdekte düzeldi; geçici çözüm kaldırıldı.

13. **Yeni satır penceresi açılmıyor** (`satir.js`, 369-370; bütün paneller): `if (!tr || …)` ile `else if (copsuz(tr))` arasına başlık alanını büyüten `if (bE_ …)` satırı girmiş; `else` artık ona bağlanıyor. Başlık alanı düz metin girdisi değilse (e-posta, sayı, seçim ya da hiç yoksa) "Ekle" düğmesi `copsuz(null)` hatası verip pencereyi açmıyor. Görüldüğü yer: `isletme/isletme.html`, Sahip Ata. Öneri: `bE_` satırını `else if`ten sonraya alın. Çekirdekte düzeldi; geçici çözüm kaldırıldı.

14. **Kopyala düğmesi** (yeni): bir değeri panoya kopyalayan ortak nitelik yok (`data-maske-kopyala` yalnız gizli değerde, `data-kopyala` yalnız ⋯ menüsünde). `site/reklam-teklifi.html` içinde e-posta için düğmeye satır içi `onclick` yazıldı. Öneri: `data-panoya="değer"`.

15. **İzin matrisi telefon kartı** (`v3.css`, 700 px altı): uygulanmayan hücre (`td.muted`, "—") kartta etiketsiz kalıyor, hangi işlem olduğu okunmuyor. Öneri: bu hücreye de `data-ad`, ya da kartta hiç gösterilmesin.
