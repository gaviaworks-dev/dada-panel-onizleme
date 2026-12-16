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

## Kök başına alternatifler

| Kök | A (önerilen) | B | C | Kaynaklar |
|---|---|---|---|---|
| Splash | Bugünkü kolaj + sol çapraz giriş | Çapraz marka silmesi | Sistem splash + çapraz çıkış | HIG Launching, Android SplashScreen. Ödüllü bir çapraz açılış örneği bulunamadı; hareket markaya özgü. |
| Onboarding | Karşılama vitrini → 4 tercih adımı → izin ön ekranı | 3 kartlık carousel (Headspace) | Önce dene, sonra kaydol (Duolingo) | Duolingo: kaydı ertelemek DAU'yu ~%20 artırdı (https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker) · Mobbin onboarding çalışması (https://mobbin.com/blog/the-long-onboarding-a-study-of-1-460-flows) · Noom (https://www.revenuecat.com/blog/growth/web-to-app-onboarding-funnel) · Fitbod (https://help.fitbod.me/hc/en-us/articles/30721771750039) |
| Side menü | Sağdan çekmece + Dada ailesi bloğu | Soldan Material çekmece | Çekmece yok, Profil'de "daha fazla" (Strava, Uber, Google Maps) | HIG Tab bars, M3 Expressive, Gmail iOS (https://9to5google.com/2025/04/25/gmail-iphone-3-material-redesign/) |
| Ana sayfa | Markaya özel: A raylar, B arama hero'su, C Bugün paneli | — | — | Airbnb (https://news.airbnb.com/product-releases/airbnb-2025-summer-release/) · Uber (https://www.uber.com/newsroom/were-redesigning-the-uber-app-just-for-you) · Gentler Streak, Any Distance (ADA) · Strava (https://www.bikeradar.com/news/strava-beta-test-layout/) |
| Liste (medya) | Kubbe + iki sütunlu 4:5 ızgara | Tek sütun 16:10 kart + Harita düğmesi | Harita + liste sayfası | Google Maps (https://9to5google.com/2024/07/31/google-maps-bottom-bar-redesign-rolling-out/) · ClassPass (https://www.touchlab.co/2016-2-designing-the-classpass-experience-for-android) · OpenTable (https://www.marketingdive.com/news/opentable-updates-app-to-make-booking-faster/522494/) |
| Liste (uzman) | Uzman kartı (Diyet) | Kompakt satır + saat düğmeleri | İki sütunlu profil kutuları | Zocdoc (https://ixd.prattsi.org/2024/01/design-critique-zocdoc-ios-app/) · Doctolib (doğrulanmadı) |
| Detay (medya) | Kapak + özet şeridi + yapışkan sekmeler + alt eylem | Galeri + çapa çipleri | Rezervasyon öncelikli kompakt | Airbnb ilan sayfası (gözlem, doğrulanmadı) · OpenTable · ClassPass |
| Detay (uzman) | Kapak + uzman kartı + paket + takvim | Saat öncelikli profil | Banner + sekmeli profil (Fit web) | Zocdoc |
