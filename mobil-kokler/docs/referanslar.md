# Referanslar: ödüllü, yaygın kullanılan ve fitness uygulamaları

Ödül bilgileri resmi Apple ve Google sayfalarından doğrulandı. Doğrulanamayanların yanında "doğrulanmadı" yazıyor.

## Doğrulanmış ödüller

| Yıl | Ödül | Uygulama | Kaynak |
|---|---|---|---|
| 2022 | Apple Design Awards (ADA) Social Impact finalisti | Headspace | https://developer.apple.com/design/awards/2022/ |
| 2023 | ADA Delight & Fun | Duolingo | https://developer.apple.com/design/awards/2023/ |
| 2023 | ADA Social Impact | Headspace | aynı |
| 2023 | ADA Visuals | Any Distance (fitness) | aynı |
| 2023 | ADA finalistleri | Gentler Streak, CREME, Rise | aynı |
| 2024 | ADA Interaction | Crouton (tarif) | https://developer.apple.com/design/awards/2024/ |
| 2024 | ADA Social Impact | Gentler Streak (fitness) | aynı |
| 2024 | ADA Innovation finalisti | SmartGym | aynı |
| 2025 | ADA Interaction finalisti | Mela (tarif) | https://developer.apple.com/design/awards/2025/ |
| 2025 | ADA Inclusivity finalisti | Train Fitness | aynı |
| 2026 | ADA Interaction | Moonlitt ("kolay onboarding") | https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/ |
| 2026 | ADA finalisti | The Outsiders: Athlete Tracker | aynı |
| 2023 | Google Play Best App | Imprint · Spotify (Best Multi-device) | https://blog.google/products/google-play/google-play-best-apps-games-2023/ |
| 2024 | Google Play Best App | Partiful · MacroFactor (kategori ödülü) | https://blog.google/products/google-play/google-play-best-apps-games-2024/ |
| 2025 | Google Play Best App | Focus Friend · Calm (Best for XR) | https://blog.google/products/google-play/best-apps-games-2025/ |
| 2026 | Google Play Best Cross-device App | Strava | https://blog.google/products-and-platforms/platforms/google-play/best-of-play-awards-2026 |

Şu uygulamaların bu dönemde ADA ya da Google Play "Best App" ödülü yok: Airbnb, Uber, Yelp, TheFork, OpenTable, ClassPass, Fitbod, Lifesum, Noom ve MyFitnessPal. Bunlar "çok kullanılan / trend" referansı olarak alındı.

## Kılavuzlar
- Apple HIG, Launching: launch screen bir marka alanı değil; splash gerekiyorsa onboarding'in başında gösterilmeli. https://developer.apple.com/design/human-interface-guidelines/launching
- Apple HIG, Onboarding: izin, özelliğe ilk erişildiği anda bağlam içinde istenmeli. https://developer.apple.com/design/human-interface-guidelines/onboarding
- Android SplashScreen API: ikon animasyonu ≤1000 ms; çıkış animasyonu özelleştirilebilir. https://developer.android.com/develop/ui/views/launch/splash-screen
- Apple HIG, Tab bars: üst düzey gezinme tab bar'da olmalı. https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Material 3 Expressive: navigation drawer kaldırıldı, yerine expanded rail geldi (ikincil kaynak). https://9to5google.com/2025/05/14/material-3-expressive-navigation/
- NN/g, hamburger menüler: https://www.nngroup.com/articles/hamburger-menus/
- NN/g, mobil tanıtım ekranları: https://www.nngroup.com/articles/mobile-tutorials/

## Seçilen kökler (2. tur)

Alternatifler kaldırıldı. Kökler artık gerçek uygulama ekranlarından geliyor (bkz. `kokler.md`). Dış referanslar yalnız Fit'in kendine özgü ekranlarında kullanıldı.

## Fit özgün ekranlar: üç katmanlı hibrit

| Katman | Uygulama | Alınan parça | Kaynak |
|---|---|---|---|
| En çok kullanılan / trend | Strava | Haftalık hedef ("3/4 Bu hafta") | https://blog.google/products-and-platforms/platforms/google-play/best-of-play-awards-2026 |
| En çok kullanılan / trend | Duolingo (ADA 2023) | Seri ("12 gün") | https://developer.apple.com/design/awards/2023/ |
| Son yılın ödüllüleri | The Outsiders: Athlete Tracker (ADA 2026 Interaction finalisti) | Tek sayılık hazırlık skoru | https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/ |
| Son yılın ödüllüleri | Gentler Streak (ADA 2024) | Hazırlığa göre günlük öneri | https://developer.apple.com/design/awards/2024/ |
| Fitness / salon trendi | Hevy | Set tablosunda "Önceki" sütunu, otomatik dinlenme sayacı | https://www.hevyapp.com/features/track-workouts/ · https://www.hevyapp.com/features/workout-rest-timer/ |
| Fitness / salon trendi | Fitbod | Kademeli yüklenme önerisi | https://help.fitbod.me/hc/en-us/articles/360006269014-Muscle-Recovery |

| Fit ekranı | İskelet (Dada kökü) | Eklenen parçalar |
|---|---|---|
| Ana sayfa (Bugün) | Diyet Bugün (simülatör) | Hazırlık skoru (The Outsiders, Gentler Streak) · haftalık hedef (Strava) · seri (Duolingo) |
| Egzersiz paneli | D1 detay | Önceki sütunu + dinlenme sayacı (Hevy) · ağırlık önerisi + kas çipleri (Fitbod) |
| Anatomi | Sayfa + alt sheet | Gövde görseli, kas bölgeleri, Ön/Arka · Erkek/Kadın anahtarları ve kas paneli Fit web sitesinden birebir (fit-site/anatomi-v1.html, assets/js/anatomi-govde.js + anatomi-veri.js); yeni çizim yok. Egzersiz detayındaki küçük kas haritası da aynı dosyadan (fit-ortak.js kas haritası yoğunlukları). |

## İki özgün özellik önerisi

1. **Toparlanma Sofrası:**
   - Antrenman bitince Fit, çalışan kasları ve harcanan kaloriyi Diyet'e ve Gastro'ya gönderir.
   - Bunlara uyan bir öğün ya da tarif önerir; öneri tek dokunuşla Diyet'teki Bugün halkasına eklenir.
   - Rakiplerde mutfak/diyet tarafı yok; dört uygulamalı Dada ailesinde tek hesapla mümkün.
2. **Salon Uyarlayıcı:**
   - Spor Salonları listesinde "Bu salondayım" denince günün programı o salonun ekipmanına göre değişir.
   - Hevy ve Fitbod ekipmanı kullanıcıya soruyor; Fit bunu salon kaydından biliyor.

## Antrenör sohbeti (çizilmedi)

- `fit-site/assets/js/fit-shell.js:542`: "Antrenörüm" maddesinin açıklaması: "Randevuların, seansların, mesajların ve programların".
- `fit-site/assets/js/fit-shell.js:543`: "Mesajlar" → `mesajlarim-v1.html`: "Antrenörünle yazışmaların".
- `fit-site/assets/js/fit-shell.js:173, 176, 527–533`: profil eşlemesi ve menüye eklenme notu.
- Sayfalar: `fit-site/mesajlarim-v1.html`, `fit-site/fit-antrenorum.html`.
