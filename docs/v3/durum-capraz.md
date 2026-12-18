# Çapraz Marka Kartları · durum

## Revizyon 36
- Madde 13: dört yönetim panelinde `moduller/site/capraz-kartlar.html` (liste) ve `capraz-kart.html` (düzenle).
- Veri `veri/capraz-kartlar.js`, davranış `cekirdek/js/capraz-kart.js`, stil `cekirdek/css/capraz-kart.css`, logo ve görseller `assets/capraz-marka/`. JS ve CSS dört panelde aynıdır.
- Taşınan kart: Fit 24 (8 rehber × 3), Gastro 8, Gourmet 8, Diet 8. Metinler canlı koddan.
- Fit `moduller/hareket/rehber-sayfa.html`: eski bölüm ve eski anahtar gizli (`data-canlida-durur`), yerine "Bu sayfada çapraz marka kartı gösterme" + "Kartları Yönet".
- Gourmet `cekirdek/site-ayarlari/fit-ayarlar.html`: dört köprü metni satırı `<template data-canlida-durur>` içinde, yerine modül düğmesi.
- Test: Chromium 1440, Chromium 390, WebKit iPhone 15; her birinde 179 kontrol geçti, kalan 0. Menü kalemi testte taklit edildi.
- denetle.cjs: "Sıra" alanı (G61), "Önizleme" kartı (Ortak3) ve "Son güncelleme" sütunu yok (G82) işaretleri duruyor; ilk ikisi görevde istendi, üçüncüsü için gerçek tarih yok.
- Bekleyen: menü kalemi (lider), kural ve "gösterme" anahtarı için backend alanları.
- Madde 61: `ortak-v3/js/sektor.js` ve dört panelde `veri/reklam-sektorler.js`. Reklam veren, kreatif, kampanya, sektör listesi ve sektör formu bağlandı. Chromium 1440'ta 208, WebKit iPhone 15'te 203 kontrol geçti, kalan 0. Bekleyen: `dagit.py` listesi (lider), listede olmayan sektörler için karar.
- Madde 61 ek: Diet Sektörler ayrı sayfa (`diet-admin-v3/moduller/site/reklam-sektorler.html`); canlı başlangıç listesindeki eksik sektörler eklendi (Diet 9, Gourmet 29). Kısıtlı sektörde kampanya "Onay bekliyor", kreatif "İncelemede" olur. Bekleyen: Diet menü satırı ve kayit.js (lider).
