# Madde 86 · işletme kapağı ve logosu (önizleme, yalnız tarayıcıda; sunucuya hiçbir şey gitmez)
Anahtar: localStorage `dadaIsletme:fit` ve `dadaIsletme:gourmet`. Değer:

{ "<işletme kimliği>": {
    "kapak": { "veri":"data:image/jpeg;base64,…", "aciklama":"görsel açıklaması", "zaman":"ISO", "ad":"dosya adı", "durum":"onay-bekliyor", "galeri":"<galeri satırı>" },
    "logo":  { "veri":"data:image/png;base64,…",  "aciklama":"…", "zaman":"ISO", "ad":"…", "durum":"onay-bekliyor" } } }

- İşletme kimliği: Fit `ornek-spor-merkezi` (Örnek Spor Merkezi), Gourmet `kiyi-balik-lokantasi` (Kıyı Balık Lokantası) ve `ada-meyhanesi` (Ada Meyhanesi). Gourmet'te kayıt üst menüde seçili mekânın kimliğine yazılır; iki mekânın kaydı yan yana durabilir. Sitedeki adresin son parçasıyla aynı.
- Kapak 16:9, 1200×675, JPEG. Logo 1:1, 512×512; saydam zemin korunsun diye önce PNG, sığmazsa WEBP ya da JPEG. Her biri en çok ~200 KB.
- `kapak` ya da `logo` anahtarı yoksa o görsel yoktur; ikisi de yoksa işletmenin anahtarı da silinir. Okuyan taraf o zaman bugünkü görünümünü korur.
- `ad`, `durum` ve `galeri` isteğe bağlıdır; okuyan bilmediğini atlar, yazan bilmediği anahtarı silmez. `galeri` yalnız kapak galeriden seçildiyse bulunur.
- Okuyan yalnız `data:image/(jpeg|png|webp);base64,` adreslerini gösterir, `aciklama`yı metin olarak basar (boşsa işletme adı). `storage` olayı dinlenir.
- Ana salonun kaydı işletme kimliğiyle durur (`ornek-spor-merkezi`). Şube kendi kapağını ya da logosunu yüklerse aynı biçimde ayrı kayıt açılır: `ornek-spor-merkezi-<şube kodu>`. Şubenin kaydı yoksa ana salonunki gösterilir; şube kaydı ana salonun kaydını değiştirmez (madde 98, bugün yalnız DadaFit).
- Yazan tek yer paneldir: Salon Bilgileri / Mekân Bilgileri sayfası, kendi Güncelle düğmesiyle. Galerideki "Kapak fotoğrafı" işareti de o sayfanın Güncelle'siyle aynı kayda yazar.
- Onay (19.12.2026): kayıt `durum: "onay-bekliyor"` ile yazılır; admin `onaylandi` ya da `reddedildi` yapar ve `karar: { sonuc: onay|ret|duzeltme|inceleme, gerekce, kim, zaman }` ekler. Yeni gönderimde önceki onaylı görsel `onayli: { veri, aciklama, zaman, ad }` olarak durur.
- Site yalnız onaylananı gösterir: durum `onaylandi` ise kayıttaki, değilse `onayli`; ikisi de yoksa sayfanın kendi görseli.
- Kaldırma onay istemez, hemen siteden düşer.
- Admin'in iç karar notu ve geçmişi ayrı anahtarda: `dadaIsletmeOnay:<marka>`; işletme paneli okumaz.
- Admin dosyası: `cekirdek/js/isletme-gorsel-onay.js` (Fit ve Gourmet'te aynı), `talep-detay.js`'in `td-karar` olayını dinler.
