# DadaFit Spor Merkezi Paneli

Kullanıcı: başvurusu onaylanmış spor salonu yetkilisi ve çalışanları. Giriş: `hesap/giris.html` (ya da `index.html`). Kabuk ve bileşenler Yönetim Paneli ile aynıdır; panele özgü bileşenler `cekirdek/css/dis.css` ve `cekirdek/js/dis.js` içindedir.

- Tek kaynak: `moduller.json` + `veri/panel.json`
- Menü ve üst barı yeniden yazmak, bağlantıları denetlemek: `python3 -I araclar/menu_yaz.py`

## Ekranlar

| Bölüm | Ekran | Menüde | Dosya | Sitede beslediği yer |
|---|---|---|---|---|
| Panel | Genel Bakış | evet | `genel-bakis/index.html` | — |
| Salon Sayfası | Salon Bilgileri | evet | `salon/index.html` | Salon Bul Sihirbazı, Salon Detayı, Spor Salonları |
| Salon Sayfası | Adres ve İletişim | evet | `salon/konum.html` | Spor Salonları |
| Salon Sayfası | Görseller | evet | `salon/gorseller.html` | Salon Detayı |
| Salon Sayfası | Çalışma Saatleri | evet | `salon/saatler.html` | Salon Detayı |
| Salon Sayfası | Tatil ve Özel Günler | evet | `salon/ozel-gunler.html` | — |
| Salon Sayfası | Özel Gün | — | `salon/ozel-gun.html` | — |
| Salon Sayfası | Ekipman ve Olanaklar | evet | `salon/olanaklar.html` | Salon Bul Sihirbazı, Salon Detayı |
| Salon Sayfası | Salon Alanları | evet | `salon/alanlar.html` | — |
| Salon Sayfası | Salon Alanı | — | `salon/alan.html` | — |
| Salon Sayfası | Yayın Durumu | evet | `salon/yayin.html` | Spor Salonları |
| Üyelik ve Dersler | Üyelik ve Fiyatlar | evet | `uyelik/index.html` | Salon Detayı |
| Üyelik ve Dersler | Üyelik Paketi | — | `uyelik/paket.html` | — |
| Üyelik ve Dersler | Ders Programı | evet | `uyelik/dersler.html` | Salon Detayı |
| Üyelik ve Dersler | Ders | — | `uyelik/ders.html` | — |
| Üyelik ve Dersler | Deneme Dersi Ayarları | evet | `uyelik/deneme.html` | Salon Detayı |
| Üyelik ve Dersler | Kampanyalar | evet | `uyelik/kampanyalar.html` | — |
| Üyelik ve Dersler | Kampanya | — | `uyelik/kampanya.html` | — |
| Üyelik ve Dersler | Salon Etkinlikleri | evet | `uyelik/etkinlikler.html` | Etkinlikler |
| Üyelik ve Dersler | Salon Etkinliği | — | `uyelik/etkinlik.html` | Etkinlik Detayı |
| Talepler ve Yorumlar | Deneme Dersi Talepleri | evet | `talep/index.html` | — |
| Talepler ve Yorumlar | Talep Detayı | — | `talep/talep.html` | — |
| Talepler ve Yorumlar | Üyelik Başvuruları | evet | `talep/uyelik-talepleri.html` | — |
| Talepler ve Yorumlar | Mesajlar | evet | `talep/mesajlar.html` | Mesajlarım |
| Talepler ve Yorumlar | Yorumlar | evet | `talep/yorumlar.html` | Salon Detayı |
| Talepler ve Yorumlar | Yorum | — | `talep/yorum.html` | — |
| Ekip ve Şubeler | Salon Antrenörleri | evet | `ekip/index.html` | Salon Detayı |
| Ekip ve Şubeler | Salon Antrenörü | — | `ekip/antrenor.html` | — |
| Ekip ve Şubeler | Panel Kullanıcıları | evet | `ekip/kullanicilar.html` | — |
| Ekip ve Şubeler | Panel Kullanıcısı | — | `ekip/kullanici.html` | — |
| Ekip ve Şubeler | Şubeler | evet | `ekip/subeler.html` | Salon Detayı |
| Ekip ve Şubeler | Şube | — | `ekip/sube.html` | — |
| İşletme | Sayfa İstatistikleri | evet | `isletme/index.html` | — |
| İşletme | İşletme Belgeleri | evet | `isletme/belgeler.html` | İşletmeni Ekle (başvuru ve sahiplenme) |
| İşletme | İşletme Belgesi | — | `isletme/belge.html` | — |
| İşletme | Şirket ve Fatura Bilgileri | evet | `isletme/sirket.html` | — |
| İşletme | Banka Hesabı | — | `isletme/banka-hesabi.html` | — |
| İşletme | Listeleme Paketi | evet | `isletme/abonelik.html` | — |
| İşletme | Faturalar | evet | `isletme/faturalar.html` | — |
| Hesap ve Destek | Destek Talepleri | evet | `destek/index.html` | — |
| Hesap ve Destek | Destek Talebi | — | `destek/talep.html` | — |
| Hesap ve Destek | Sıkça Sorulan Sorular | evet | `destek/sss.html` | — |
| Hesap ve Destek | Hesap Ayarları | evet | `hesap/profil.html` | — |
| Hesap ve Destek | Bildirim Tercihleri | evet | `hesap/bildirim-tercihleri.html` | — |
| Hesap ve Destek | Bildirimler | — | `hesap/bildirimler.html` | — |
| Hesap ve Destek | Aktif Oturumlar | — | `hesap/oturumlar.html` | — |
| Hesap ve Destek | Hesap Hareketleri | evet | `hesap/hareketler.html` | — |
| Hesap ve Destek | Giriş | — | `hesap/giris.html` | — |
| Hesap ve Destek | Şifremi Unuttum | — | `hesap/sifremi-unuttum.html` | — |
| Hesap ve Destek | Yeni Şifre | — | `hesap/yeni-sifre.html` | — |
| Hesap ve Destek | E-posta Doğrulama | — | `hesap/dogrulama.html` | — |
| Hesap ve Destek | Başvuru Durumu | — | `hesap/basvuru-durumu.html` | İşletmeni Ekle (başvuru ve sahiplenme) |
| Hesap ve Destek | Oturum Sonlandırıldı | — | `hesap/cikis.html` | — |
| Hesap ve Destek | Bağlantı Geçersiz | — | `hesap/baglanti-gecersiz.html` | — |
| Hesap ve Destek | Yetkisiz Erişim | — | `hesap/403.html` | — |
| Hesap ve Destek | Sayfa Bulunamadı | — | `hesap/404.html` | — |
| Hesap ve Destek | Sunucu Hatası | — | `hesap/500.html` | — |
| Hesap ve Destek | Bakım Modu | — | `hesap/bakim.html` | — |
| Hesap ve Destek | Bağlantı Yok | — | `hesap/cevrimdisi.html` | — |
| Hesap ve Destek | İşlem Tamamlandı | — | `hesap/basarili.html` | — |
