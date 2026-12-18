# Canlı yönetim ↔ panel karşılaştırması

17.12.2026 · Kural uygulanmadı, yalnız fark çıkarıldı. Panel tarafı: gastro-admin, diet-admin, gourmet-admin, fit-admin-v2.

| Marka | Canlı taraf | Güven |
|---|---|---|
| Gastro | 13.12.2026 canlı kopyası, 333 HTML sayfası tarayıcıda açıldı | Yüksek: gerçek ekran |
| Diet | dadadiet-v2 kaynak kodu (3606c8e9f, 09.12) | Orta: canlıda aynı sürüm mü doğrulanmadı |
| Gourmet | DadaGourmet-panel kaynak kodu (d0e4df27, 17.12) | Orta: aynı |
| Fit | DadaFit kaynak kodu (e0bc3b56, 04.10) | Düşük: kod iki aydan eski |

Yöntem: alan etiketleri ve sütun adları karşılaştırıldı. Aynı iş için başka ad kullanılmışsa "eksik" görünebilir. Gastro'da yakın adla eşleşen 928 alan tek tek gözle doğrulanmadı. Canlı sitenin ziyaretçi sayfaları henüz karşılaştırılmadı (G80).

## Dört panelde ortak

- **İzin Grubu Düzenle** Dada Haber'den kalma kaynaklar gösteriyor ("Resmî ilanlar" dördünde de var). Gastro canlısında her modülün kendi izinleri var (Görüntüle, Ekle, Sil, Yayına al ve kişisel veriyi açık görme).
- **Destek Talepleri:** toplu "Atanacak kişi" seçimi yok.
- **SSS:** "Taşınacak konu" (soruları başka konuya taşıma) yok.

## Gastro: canlıda olup panelde bulunmayanlar

| Canlı ekran | Panelde olmayan |
|---|---|
| Sayfa formu | Arama motorlarında indekslensin; Bağlantılar izlensin; Footer bağlantısında görünsün; Site haritasına girsin |
| Ayarlar | Üst menüde Gastro TV; Şifre koşulu; Silindikten sonra kalan |
| Arama Yönetimi | Aranan kelime listesi: Arama sayısı ve Son aranma sütunları |
| Çeviri Eksikleri | İçerik kayıtlarındaki eksik alan listesi (İçerik, Tür, Eksik alan). Panel yalnız arayüz metinlerini gösteriyor |
| Destek Talepleri | 9 durum sekmesi; panel önceliğe göre sekmeliyor |
| İçerik Onayları · inceleme | Kontrol maddeleri (Yazım ve dil, Sağlık iddiası); Arama motorlarında görünsün; geçmişte Yapan |
| Üyeler | Verilecek panel erişimi |
| Raporlar | Ülke süzgeci |
| Sistem Durumu | Yapılandırma ve Disk sütunları |
| Kids Vitrini | Güvenli kesim rehberi seçimi |
| Kids Araç Verileri | Araca özgü değerler (gun_min, gun_max, varsayilan) |
| Health Malzeme Kuyruğu | Alkol niteliği; Son onay; Kuralın önerisi |
| Paket Alımları | Abonelik no gösterimi |

## Diet: kodda olup panelde bulunmayan 48 aday

| Ekran | Aday |
|---|---|
| programlar | Kopyalanacak hafta; Kalem türü; Program adı |
| raporlar | Yol içerir; Ort. etkileşim süresi [sütun]; Görüntülenen içerik [sütun]; Sonuna inen [sütun] |
| medya | Alt metin; Boyut; Yükleyen; Klasör; Yüklenme |
| uyeler | Son tarih [sütun]; Verilecek panel erişimi |
| katki-sozlugu | Katı · yüksek > (g) [sütun]; Sıvı · yüksek > (g) [sütun] |
| reklam | Ayda markalı tarif; Opsiyon bitişi; Net satış [sütun]; Arşive düştü [sütun] |
| tarifler | Gastro tarif kimliği |
| yasal | Onay tarihi [sütun] |
| disarida-konseptleri | Eylemler [sütun] |
| diyetisyenler | Atanacak inceleyen |
| faturalar | Fatura no zorunlu; Kesim tarihi |
| yonlendirmeler | Kaynak URL; Eşleşme kipi; İsabet · 30 gün; Eşleşme · süre; İstek · 30 gün [sütun]; Son görülme [sütun] |
| destek | Atanacak kişi; Yeni öncelik |
| sss | Taşınacak konu |
| testler | Bant özeti |
| icerik-onaylari | Belge türü (onay için zorunlu); Listede var, eşle (isteğe bağlı) |
| dil-ceviri | Son çeviren; Tarih biçimi [sütun] |
| sayfalar | Üst sayfa; Sıralama; Canonical adres; Schema türü |
| odemeler | İşlem no zorunlu |
| ozellik-bayraklari | Paneldeki değer [sütun] |
| besin-karsilastir | Eylemler [sütun] |
| rozetler | Yeni aile |

## Gourmet: kodda olup panelde bulunmayan 21 aday

| Ekran | Aday |
|---|---|
| dada-route | Ziyaret notu |
| reklam | Verinin kaynağı; Eşleme adları; Seçenek ya da nokta [sütun]; Opsiyon bitişi; Arşive düştü [sütun] |
| sehir-rehberleri | Şehir kodu |
| sponsorluk | Sponsor kuruluş; İş birliği formatı |
| isletme-basvurulari | Ret gerekçesi |
| yasal | Yürürlük zamanı; Yayınlayan [sütun] |
| sss | Konudaki sırası [sütun] |
| menu | Yeni bağlantının adı; Menüde görünen ad |
| mekanlar | Son doğrulama tarihi; Yeni fotoğraf ekle; Şube telefonu; Bölüm / kalem [sütun]; Rozet · alerjen [sütun] |
| log | İlgili kayıt |

## Fit: kodda olup panelde bulunmayan 103 aday

| Ekran | Aday |
|---|---|
| anatomi | hamstring bölgesinin kas kaydı; latissimus bölgesinin kas kaydı; Egzersiz kataloğundaki ad [sütun]; Nerede geçiyor [sütun] |
| antrenor-basvuru | Sertifika okunaklı ve süresi geçmemiş; Belgedeki ad başvurudaki adla aynı; Sertifikayı veren kurum tanınıyor; Bio ve uzmanlık alanları tutarlı |
| antrenor | Hibrit; Grup dersi; Meta başlık |
| arama-yonetimi | Otomatik tamamlama açık; Yazım toleransı açık; Son 30 gün gösterim |
| ayarlar | Sorular 7 soru |
| challenge | admin_challenge.contribution.movement.label; Challenge adı; Seri adımları; Detay sayfası başlığı; Uzun özet; Telafi hakkı; Meta başlık |
| destek-talep | Üyeye gidecek yanıt |
| destek | Son yanıtlayan |
| duyuru | Kütüphaneden seç; Uygulama içi mesaj |
| duyurular | Duyuru türü; Gösterim alanı · hedef grup |
| fatura | Ara toplam [sütun] |
| faturalar | Fatura no zorunlu; Kullanıcı / firma; Ara toplam; Kesim tarihi; Ödeme tarihi |
| formlar | Başvuru no |
| hareket | Egzersiz adı; Popülerlik; Süre bandı; Video adresi; Meta başlık |
| icerik-onaylari | İçerik türü; İçerik başlığı · versiyon · son tarih |
| iletisim-kayitlari | Şablon · tetikleyici · sağlayıcı kodu; Durum · hata kodu |
| medya | Ölçü / süre |
| moderasyon | Bildirim no zorunlu; Hedef kullanıcı / içerik; Atanan moderatör; Kanıt / dosya |
| odemeler | İşlem no zorunlu |
| olusturucu | Tek kip seçenekleri; Bölünme adı [sütun]; Egzersiz / gün [sütun]; Süre aralığı [sütun]; Set eki [sütun]; Dinlenme katsayısı [sütun]; Kalıp ağırlığı (bacak · itiş · çekiş · core) [sütun] |
| paket-alimlari | Abonelik no üye hücresinde; Ödeme yöntemi |
| paket | Limit / değer [sütun] |
| program | Program adı; Kart özeti; Popülerlik; Antrenör dizininden seç; Meta başlık |
| program-kurgu | Tahmini süre; Kopyalanacak hafta; Bölüm açıklaması |
| programini-bul | Varsayılan değer; Gerekçe satırı [sütun] |
| rehber | Üst etiket; Blok açıklaması; Meta başlık |
| reklam-alan | Boşken alan gizlensin |
| reklam-kampanya | Tıklama limiti |
| rozet | Rozet adı; Nasıl kazanılır; Neden ölçülemiyor |
| rozetler | Yeni Başlayan aktif gün eşiği; İlk Adım aktif gün eşiği; Düzenli aktif gün eşiği; Kararlı aktif gün eşiği; Dayanıklı aktif gün eşiği; Güçlü aktif gün eşiği; Usta aktif gün eşiği; Kendi Yolunda aktif gün eşiği; Aksiyon |
| sayfa | Arama motorlarında indekslensin; Bağlantılar izlensin; Footer bağlantısında görünsün; Site haritasına girsin |
| sozluk | İlişkili terimler; Meta başlık |
| sss | Kısa cevap; İlişkili bağlantı |
| sss-konu | Konu adı |
| taksonomi | Üst kayıt |
| test | Test adı; Kısa süre; Bant özeti; Meta başlık |
| uyeler | Kapsadığı modüller [sütun]; Dada Fit [sütun] |
