# Ortak bileşen istekleri: fit-isletme-v3

Hiçbiri engel değil; panelde geçici çözüm var. `istek-gourmet-isletme-v3.md` içindeki maddelerin hepsi bu panel için de geçerli. Yeni olanlar:

1. (Çekirdekte düzeldi, 17.12.2026; paneldeki çözüm kaldırıldı) **Yeni kayıtta örnek dosya kalıyor** (isletme/belge, isletme/banka-hesabi, ekip/sube; `?yeni=1`). `form.js` görsel ve satırları boşaltıyor, `kb-dosya` öğesini boşaltmıyor. Panelde `dis.js` boşaltıyor. Öneri: yeni kayıtta `[data-form] .kb-dosya-oge` kalksın.
2. (Çekirdekte düzeldi, 17.12.2026; paneldeki çözüm kaldırıldı) **`?durum=<sekme>` listeyi süzmüyor** (genel-bakis → talepler, yorumlar). Ortak liste `durum`u yalnız yükleniyor, hata ve boş önizlemesi için okuyor. Panelde `dis.js` ilgili sekmeye basıyor. Öneri: değer bir `data-sekme` ise o sekme açılsın.
3. (Çekirdekte düzeldi, 17.12.2026; paneldeki çözüm kaldırıldı) **`data-pencere` tıklamayı durduruyor** (`bilesen.js`, yakalama aşamasında `stopPropagation`). Aynı düğmedeki panel davranışı, dinleyici yakalamada değilse sessizce çalışmıyor; iki panelde de "Reddet" kararı bu yüzden satıra işlenmiyordu. Öneri: açılınca bir olay gönderilsin ya da kural REHBER'e yazılsın.
4. (Çekirdekte düzeldi, 17.12.2026; paneldeki çözüm kaldırıldı) **Pencere içinde `data-kapat` ile `data-bildir` birlikte çalışmıyor** (ekip/subeler, Merkezi Devret): pencere kapanıyor, bildirim çıkmıyor.
5. **Yuvarlak sohbet düğmeleri.** Bu iki panelde `dis.css` ile 10 px köşeye alındı, öyle kalıyor. `diet-diyetisyen-v3` ve `fit-antrenor-v3` içinde aynı stil hâlâ yuvarlak: `.dp-hazir button`, `.dp-yaz-btn`, `.dp-ek-indir`, `.dp-ses-oynat` (`dis.css` 32, 166 ve 179; antrenörde 32, 167 ve 180). Yalnız bakıldı, dokunulmadı. Öneri: aynı üç satır oraya da eklensin.

18.12.2026: `istek-gourmet-isletme-v3.md` 1, 4–8 ve 10 çekirdekte düzeldi; bu paneldeki geçici çözümleri de kaldırıldı.
