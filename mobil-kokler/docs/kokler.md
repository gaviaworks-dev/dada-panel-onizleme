# Kökler: dört uygulamada yan yana

**Ortak yapı kuralı:**
- Splash, onboarding ve side menü dört uygulamada birebir ortak. Değişen yalnız logo, renk ve markaya uygun görsel.
- Fit'te spor salonu listesi ve detayı Gourmet'in mekân listesi ve detayı yapısında.
- Fit'te antrenör listesi ve profili Diyet'in diyetisyen yapısında.
- Farklılık yalnız ana sayfa gibi markaya özel alanlarda.

## 1. Splash

| | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|
| Bugün | Yok | −6° eğik 3 sütun foto kolaj (3,6 sn kayar) · logo 8px aşağıdan fade-up · alt 4px marka çizgisi soldan dolar · 2,25 sn | Aynı bileşenin kopyası | Aynı ("Gastro'nun birebir kopyası") · üye 600 ms sonra /bugun |
| Öneri (A) | Kolaj + sol çapraz giriş | aynı | aynı | aynı |

Not: Kodda sol çaprazdan gelen bir logo yok.

## 2. Onboarding

| | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|
| Karşılama | Yok | Foto vitrin + 5 modül seçici (6 sn) · Atla / Tercihlerimi seç | Aynı kalıp, 4 modül | Foto kapak + Apple/Google/E-posta + misafir |
| Sorular | Web'de 6 soruluk "Programını bul" | 4 adım | 4 adım | 12 adımlı sihirbaz |
| İzin | — | Bildirim, kamera | Bildirim | Bildirim, sağlık |
| Öneri (A) | Karşılama → 4 adım (hedef, seviye, ekipman, gün) → izin | aynı | aynı | Aynı köke taşınır: 4 adım (hedef, beslenme, alerjen, tempo); boy, kilo ve KVKK ilk kullanımda sorulur |

## 3. Side menü

| | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|
| Bugün | Web drawer: logo + X, 6 kalem, hesap grupları, Pro, dil | Sağdan, min(%86, 360), 250 ms · hesap kartı · gri bloklar · akordeon · dil + yasal | Aynı | Aynı |
| Öneri (A) | Aynı çekmece, sağdan, **+ "Dada ailesi" geçiş bloğu** | aynı | aynı | aynı |

## 4. Ana sayfa (markaya özel)

| | Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|---|
| Bugün | Web hub: video hero, Bugün check-in, vitrin, salonlar… | A · Kısa hero + raylar | B · Uzun hero + "Nereye gidiyoruz?" arama paneli | C · Bugün paneli (metabolik halka) |
| Öneri | **C · Bugün paneli** + salon ve antrenör rayları | A (korunur) | B (korunur) | C (korunur) |

## 5. Liste

**L1 · Medya listesi** (kök: Gourmet `/mekanlar`). İskelet:
1. Kubbe 320
2. −24 bindirmeli panel
3. Yapışkan arama, filtre ve çipler
4. Eylem kartı
5. Sonuç satırı
6. İki sütunlu 4:5 kartlar

| Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|
| **Spor salonları: birebir** | Tarifler (türev) | **Kök** | Programlar (türev) |

**L2 · Uzman listesi** (kök: Diyet `/uzman/bul`). İskelet:
1. Kubbe
2. Araç çubuğu + segment
3. Eşleşme kartı
4. Uzman kartı: harf avatar, unvan·yıl, fiyat, 2 etiket, ilk uygun saat, Profil + Paket seç

| Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|
| **Antrenörler: birebir** | Şefler & Yazarlar (türev) | Lezzet rehberleri (öneri) | **Kök** |

## 6. Detay

**D1 · Medya detayı** (kök: Gourmet `/mekan/:slug`). İskelet:
1. Kapak ~400
2. Panel
3. Özet şeridi (3 değer)
4. Özellik çipleri
5. Yapışkan sekmeler
6. Sabit alt çubuk: ikon eylemler + ana eylem

| Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|
| **Salon detayı: birebir** · Puan / Üyelik / Bugün · "Deneme dersi al" | Tarif detayı · Süre / Zorluk / Porsiyon · "Pişirmeye başla" | **Kök** · Puan / Fiyat / Açık · "Rezervasyon" | Program detayı · Süre / Öğün / Kalori · "Programa başla" |

**D2 · Uzman profili** (kök: Diyet `/uzman/profil/:slug`). İskelet:
1. Kapak
2. Uzman kartı
3. Hakkında
4. Paketler
5. Görüşme türü + takvim + saat
6. Yapışkan "Saat seç"

| Fit | Gastro | Gourmet | Diyet |
|---|---|---|---|
| **Antrenör profili: birebir** | Şef profili (türev, atölye paketleri) | Rehber profili (öneri, tur paketleri) | **Kök** |
