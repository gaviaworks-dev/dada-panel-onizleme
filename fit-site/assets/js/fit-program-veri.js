/* DadaFit · program kataloğu (Revize 32)
   Program detay sayfası, program listesi ve Programını Bul sihirbazı BU dosyadan beslenir.
   Her programın kendi haftası, gün sayısı, seviyesi, gün şablonu ve haftalık ilerlemesi vardır;
   detay sayfası artık bütün programlarda aynı 4 haftalık gövdeyi göstermez.
   Yazılım aşamasında bu yapı yönetim panelindeki Program kaydından (program.program) gelir:
   alan adları YAZILIMA-BAGLAMA.md › "Program" bölümündedir. Örnek içeriktir; antrenör onayı gerekir. */
(function () {
  'use strict';
  var F = 'https://images.unsplash.com/photo-';
  var Q = '?w=200&q=80&auto=format&fit=crop&exp=7&gam=6&sat=-12';
  /* egzersiz kataloğu: slug → [ad, kas, tür, görsel] (egzersiz-detay-v1.html?slug= ile açılır) */
  var EGZ = {
    'hava-squat': ['Hava Squat', 'Bacak', 'Vücut ağırlığı', '1571019613454-1cb2f99b2d8b'],
    'goblet-squat': ['Goblet Squat', 'Bacak', 'Dambıl / kettlebell', '1571019613454-1cb2f99b2d8b'],
    'kopru': ['Köprü (Glute Bridge)', 'Kalça', 'Vücut ağırlığı', '1434608519344-49d77a699e1d'],
    'tek-bacak-kopru': ['Tek Bacak Köprü', 'Kalça', 'Vücut ağırlığı', '1434608519344-49d77a699e1d'],
    'hamle': ['Hamle (Lunge)', 'Bacak', 'Vücut ağırlığı', '1599058917212-d750089bc07e'],
    'bulgar-split-squat': ['Bulgar Split Squat', 'Bacak', 'Vücut ağırlığı / dambıl', '1599058917212-d750089bc07e'],
    'sinav': ['Şınav (Push-up)', 'Göğüs', 'Vücut ağırlığı', '1598971639058-fab3c3109a00'],
    'ters-sinav': ['Ters Şınav', 'Arka kol', 'Vücut ağırlığı', '1598971639058-fab3c3109a00'],
    'sehpa-dips': ['Sehpa Dips', 'Arka kol', 'Sandalye / sehpa', '1598971639058-fab3c3109a00'],
    'superman': ['Superman (Yüzüstü Uzanma)', 'Sırt', 'Vücut ağırlığı', '1526506118085-60ce8714f8c5'],
    'yuzucu': ['Yüzücü (Y-T-W Kaldırış)', 'Sırt', 'Vücut ağırlığı', '1526506118085-60ce8714f8c5'],
    'plank': ['Plank', 'Karın', 'İzometrik', '1591258370814-01609b341790'],
    'yan-plank': ['Yan Plank', 'Karın yanı', 'İzometrik', '1591258370814-01609b341790'],
    'dead-bug': ['Dead Bug (Ölü Böcek)', 'Karın', 'Vücut ağırlığı', '1552196563-55cd4e45efb3'],
    'dag-tirmanisi': ['Dağ Tırmanışı', 'Karın · kondisyon', 'Vücut ağırlığı', '1552196563-55cd4e45efb3'],
    'burpee': ['Burpee', 'Tüm vücut', 'Vücut ağırlığı', '1518310383802-640c2de311b2'],
    'kettlebell-swing': ['Kettlebell Swing', 'Kalça · arka zincir', 'Kettlebell', '1518310383802-640c2de311b2'],
    'dambil-kurek': ['Dambıl Kürek', 'Sırt', 'Dambıl', '1526506118085-60ce8714f8c5'],
    'dambil-gogus-press': ['Dambıl Göğüs Press', 'Göğüs', 'Dambıl + sehpa', '1598971639058-fab3c3109a00'],
    'dambil-omuz-press': ['Dambıl Omuz Press', 'Omuz', 'Dambıl', '1598971639058-fab3c3109a00'],
    'dambil-romanya': ['Dambıl Romanya Deadlift', 'Arka bacak', 'Dambıl', '1434608519344-49d77a699e1d'],
    'dambil-biceps': ['Dambıl Biceps Curl', 'Ön kol', 'Dambıl', '1598971639058-fab3c3109a00'],
    'barfiks': ['Barfiks', 'Sırt', 'Barfiks barı', '1526506118085-60ce8714f8c5'],
    'bant-cekme': ['Bant Çekme', 'Sırt', 'Direnç bandı', '1526506118085-60ce8714f8c5'],
    'bant-yana-acma': ['Bant Yana Açma', 'Omuz', 'Direnç bandı', '1526506118085-60ce8714f8c5'],
    /* katalogda sayfası olmayan, süreyle yapılan bloklar (bağlantısız gösterilir) */
    'tempolu-yuruyus': ['Tempolu yürüyüş', 'Kondisyon', 'Dış mekân', '1552196563-55cd4e45efb3', 1],
    'kosu-yuruyus': ['Koşu–yürüyüş aralığı', 'Kondisyon', 'Dış mekân', '1552196563-55cd4e45efb3', 1],
    'surekli-kosu': ['Sürekli koşu', 'Kondisyon', 'Dış mekân', '1552196563-55cd4e45efb3', 1],
    'esneme-akisi': ['Esneme akışı', 'Mobilite', 'Mat', '1518611012118-696072aa579a', 1],
    'kalca-acici': ['Kalça açıcı akış', 'Mobilite', 'Mat', '1518611012118-696072aa579a', 1],
    'gogus-acici': ['Göğüs ve omuz açıcı', 'Mobilite', 'Mat', '1518611012118-696072aa579a', 1]
  };
  /* gün şablonu kısaltması: [slug, set, tekrar] — tekrar 'Nsn' ya da 'Ndk' ise süreli */
  var P = [
    { slug: '4-hafta-ev-antrenmani', ad: '4 Hafta Ev Antrenmanı', seviye: 'Başlangıç', erisim: 'Ücretsiz', hafta: 4, gunler: [1, 3, 5], seans: 25, ortam: 'Ev', ekipman: 'Ekipmansız', amac: 'Hareket alışkanlığı', hedef: 'aliskanlik',
      foto: '1518611012118-696072aa579a', hazirlayan: ['Derya Aksoy', 'Fonksiyonel Antrenman'],
      lead: 'Ekipmansız, baskısız bir başlangıç. Haftada 3 gün, kendi evinde, kendi temponda.',
      gb: 'Nazik bir başlangıç, sürdürülebilir bir ritim',
      genel: ['Bu program seni zorlamak için değil, hareketi günlük hayatına yerleştirmek için tasarlandı. Dört haftada temel hareketleri öğrenir, formunu oturtur ve haftadan haftaya kendini daha rahat hissedersin.', 'Her seans 20–30 dakika. Tek ihtiyacın bir mat ve birkaç metrekare alan. Hiçbir hareket zorunlu değil; kendi bedenine uyanı seçersin.'],
      kazanim: ['Squat, plank, şınav gibi temel hareketlerde güvenli ve doğru form', 'Bacak, karın ve sırt için dengeli, tüm vücudu kapsayan haftalık plan', 'Düzenli harekete dönük, baskısız bir alışkanlık', 'Toparlanma için planlı dinlenme günleri'],
      kimler: ['Spora yeni başlıyorsan veya uzun bir aradan sonra dönüyorsan', 'Salon ya da ekipman olmadan, evde çalışmak istiyorsan', 'Yoğun günlerinde kısa, net seanslara ihtiyaç duyuyorsan', 'Sonuç telaşı değil, sürdürülebilir bir ritim arıyorsan'],
      sablon: [{ ad: 'Alt Vücut Temeli', alan: 'Bacak ve kalça', ex: [['hava-squat', 3, 10], ['kopru', 3, 12], ['hamle', 3, 8], ['plank', 3, '30sn']] },
               { ad: 'Üst Vücut ve Core', alan: 'Sırt, göğüs ve karın', ex: [['sinav', 3, 8], ['superman', 3, 12], ['dead-bug', 3, 10], ['yan-plank', 2, '20sn']] },
               { ad: 'Tüm Vücut Akışı', alan: 'Bütün vücut · hafif tempo', ex: [['hava-squat', 2, 12], ['sinav', 2, 8], ['kopru', 2, 12], ['dag-tirmanisi', 2, '30sn']] }],
      artis: 2, faz: ['Tanışma', 'Temel', 'Ritim', 'Pekiştirme'] },
    { slug: '8-hafta-mobilite', ad: '8 Hafta Mobilite Planı', seviye: 'Başlangıç', erisim: 'Ücretsiz', hafta: 8, gunler: [1, 3, 5, 7], seans: 20, ortam: 'Ev', ekipman: 'Mat', amac: 'Esneklik ve mobilite', hedef: 'esneklik',
      foto: '1518611012118-696072aa579a', hazirlayan: ['Elif Doğan', 'Mobilite ve Esneklik'],
      lead: 'Hareket açıklığını adım adım açan, ekipman istemeyen bir mobilite planı. Haftada 4 kısa seans.',
      gb: 'Daha rahat hareket eden bir beden',
      genel: ['Masa başı, uzun oturma ve tek yönlü hareketler kalça, göğüs ve omuz açıklığını daraltır. Bu plan sekiz haftada bu bölgeleri sırayla açar ve günlük hareketi rahatlatır.', 'Seanslar 15–25 dakika; zorlamadan, nefesle birlikte yapılır. Ağrı değil, hafif gerilme hissi hedeflenir.'],
      kazanim: ['Kalça, göğüs ve omuzda daha geniş hareket açıklığı', 'Uzun oturma sonrası daha az tutukluk', 'Güç antrenmanlarında daha iyi pozisyon', 'Nefesle eşlik eden sakin bir rutin'],
      kimler: ['Gün boyu masa başında çalışıyorsan', 'Squat ya da hamlede derinliğe inmekte zorlanıyorsan', 'Güç programına destek bir rutin arıyorsan', 'Düşük yoğunluklu, kısa seanslar istiyorsan'],
      sablon: [{ ad: 'Kalça ve Arka Bacak', alan: 'Kalça açıklığı', ex: [['kalca-acici', 1, '6dk'], ['kopru', 2, 12], ['hamle', 2, 6], ['dead-bug', 2, 8]] },
               { ad: 'Göğüs ve Omuz', alan: 'Üst gövde açıklığı', ex: [['gogus-acici', 1, '6dk'], ['yuzucu', 2, 10], ['superman', 2, 10], ['bant-yana-acma', 2, 12]] },
               { ad: 'Omurga ve Core', alan: 'Omurga hareketliliği', ex: [['esneme-akisi', 1, '8dk'], ['dead-bug', 2, 10], ['yan-plank', 2, '20sn'], ['kopru', 2, 10]] },
               { ad: 'Tam Akış', alan: 'Bütün vücut', ex: [['esneme-akisi', 1, '10dk'], ['hava-squat', 2, 8], ['yuzucu', 2, 8]] }],
      artis: 1, faz: ['Fark etme', 'Açma', 'Açma', 'Güçlendirme', 'Güçlendirme', 'Akış', 'Akış', 'Pekiştirme'] },
    { slug: '12-hafta-guc-temeli', ad: '12 Hafta Güç Temeli', seviye: 'Orta', erisim: 'Pro', hafta: 12, gunler: [1, 3, 5], seans: 45, ortam: 'Ev veya salon', ekipman: 'Dambıl', amac: 'Güçlenmek', hedef: 'guc',
      foto: '1534438327276-14e5300c3a48', hazirlayan: ['Kerem Yıldız', 'Kuvvet ve Kondisyon'],
      lead: 'Dambılla kurulmuş, üç evreli bir kuvvet programı. Haftada 3 gün, her seans 40–50 dakika.',
      gb: 'Temel hareketlerde kalıcı güç',
      genel: ['On iki hafta üç evreye ayrılır: teknik, yükleme ve pekiştirme. Her evrede tekrar ya da set sayısı planlı olarak artar; ağırlık seçimi yoğunluk rehberine göre yapılır.', 'Squat, itiş, çekiş ve kalça menteşesi her hafta yer alır. Son hafta bir yükü azaltma (deload) haftasıdır.'],
      kazanim: ['Squat, press, kürek ve romanya deadlift\'te ölçülebilir güç artışı', 'Üç evrede planlı ilerleme', 'Doğru ağırlık seçimi için yoğunluk rehberi', 'Sakatlık riskini azaltan dengeli itiş-çekiş oranı'],
      kimler: ['Temel hareketleri bilen ve düzenli çalışan biriysen', 'Evde dambılın varsa ya da salona gidiyorsan', 'Gücünü ölçülebilir biçimde artırmak istiyorsan', 'Haftada üç gün 45 dakika ayırabiliyorsan'],
      sablon: [{ ad: 'Alt Vücut Kuvvet', alan: 'Bacak ve kalça', ex: [['goblet-squat', 4, 8], ['dambil-romanya', 3, 10], ['bulgar-split-squat', 3, 8], ['plank', 3, '45sn']] },
               { ad: 'Üst Vücut İtiş-Çekiş', alan: 'Göğüs, sırt ve omuz', ex: [['dambil-gogus-press', 4, 8], ['dambil-kurek', 4, 10], ['dambil-omuz-press', 3, 8], ['dead-bug', 3, 10]] },
               { ad: 'Tüm Vücut Kuvvet', alan: 'Bütün vücut', ex: [['goblet-squat', 3, 10], ['sinav', 3, 10], ['dambil-kurek', 3, 10], ['kettlebell-swing', 3, 15]] }],
      artis: 1, faz: ['Teknik', 'Teknik', 'Teknik', 'Teknik', 'Yükleme', 'Yükleme', 'Yükleme', 'Yükleme', 'Pekiştirme', 'Pekiştirme', 'Pekiştirme', 'Yük azaltma'] },
    { slug: '8-hafta-salon-kondisyon', ad: '8 Hafta Salon Kondisyon', seviye: 'İleri', erisim: 'Pro', hafta: 8, gunler: [1, 2, 4, 5], seans: 50, ortam: 'Salon', ekipman: 'Salon ekipmanı', amac: 'Dayanıklılık', hedef: 'dayaniklilik',
      foto: '1517836357463-d25dfeac3438', hazirlayan: ['Kerem Yıldız', 'Kuvvet ve Kondisyon'],
      lead: 'Kuvveti ve kondisyonu birlikte geliştiren, salonda haftada 4 gün yapılan ileri seviye program.',
      gb: 'Güçlü ve dayanıklı',
      genel: ['Kuvvet günleri ile kondisyon devreleri birbirini takip eder. Devrelerde dinlenme süreleri haftadan haftaya kısalır.', 'Program düzenli antrenman geçmişi olanlar içindir; ilk hafta ağırlıkları muhafazakâr seç.'],
      kazanim: ['Kısa dinlenmeyle tekrarlanan setlerde daha yüksek dayanıklılık', 'Temel kaldırışlarda güç korunurken kondisyon artışı', 'Salon ekipmanını verimli kullanan bir haftalık düzen', 'Yüksek yoğunlukta form disiplini'],
      kimler: ['En az 6 aydır düzenli antrenman yapıyorsan', 'Salona haftada 4 gün gidebiliyorsan', 'Hem kuvvet hem kondisyon hedefin varsa', 'Yüksek yoğunluğu tolere edebiliyorsan'],
      sablon: [{ ad: 'Kuvvet · Alt', alan: 'Bacak ve kalça', ex: [['goblet-squat', 4, 8], ['dambil-romanya', 4, 8], ['bulgar-split-squat', 3, 8], ['yan-plank', 3, '30sn']] },
               { ad: 'Kondisyon Devresi', alan: 'Bütün vücut · devre', ex: [['kettlebell-swing', 4, 15], ['burpee', 4, 10], ['dag-tirmanisi', 4, '40sn'], ['hamle', 4, 12]] },
               { ad: 'Kuvvet · Üst', alan: 'Göğüs, sırt ve omuz', ex: [['dambil-gogus-press', 4, 8], ['barfiks', 4, 6], ['dambil-omuz-press', 3, 8], ['dambil-kurek', 3, 10]] },
               { ad: 'Metabolik Devre', alan: 'Bütün vücut · kısa dinlenme', ex: [['burpee', 5, 8], ['kettlebell-swing', 5, 12], ['sinav', 5, 10], ['plank', 3, '45sn']] }],
      artis: 1, faz: ['Uyum', 'Uyum', 'Hacim', 'Hacim', 'Yoğunluk', 'Yoğunluk', 'Zirve', 'Yük azaltma'] },
    { slug: '8-hafta-guc-temeli', ad: '8 Haftalık Güç Temeli', seviye: 'Orta', erisim: 'Pro', hafta: 8, gunler: [1, 3, 5], seans: 40, ortam: 'Ev', ekipman: 'Dambıl', amac: 'Güçlenmek', hedef: 'guc',
      foto: '1534438327276-14e5300c3a48', hazirlayan: ['Kerem Yıldız', 'Kuvvet ve Kondisyon'],
      lead: 'Evde bir çift dambılla kurulan, sekiz haftalık iki evreli güç programı.',
      gb: 'Evde, planlı güç',
      genel: ['İlk dört hafta hareket kalitesine ve tekrar aralığına odaklanır, son dört hafta set sayısı artar.', 'Her seans 35–45 dakika; ısınma ve soğuma dahildir.'],
      kazanim: ['Dambılla temel hareketlerde güç artışı', 'İki evrede planlı yükleme', 'Evde sürdürülebilir bir kuvvet rutini', 'Dengeli itiş-çekiş-bacak dağılımı'],
      kimler: ['Başlangıç programını bitirmiş biriysen', 'Evde bir çift dambılın varsa', 'Haftada 3 gün 40 dakika ayırabiliyorsan', 'Gücünü planlı biçimde artırmak istiyorsan'],
      sablon: [{ ad: 'Alt Vücut', alan: 'Bacak ve kalça', ex: [['goblet-squat', 3, 10], ['dambil-romanya', 3, 10], ['hamle', 3, 10], ['plank', 3, '40sn']] },
               { ad: 'Üst Vücut', alan: 'Göğüs, sırt ve omuz', ex: [['dambil-gogus-press', 3, 10], ['dambil-kurek', 3, 10], ['dambil-omuz-press', 3, 8], ['dambil-biceps', 2, 12]] },
               { ad: 'Tüm Vücut', alan: 'Bütün vücut', ex: [['goblet-squat', 3, 10], ['sinav', 3, 10], ['dambil-kurek', 3, 10], ['dead-bug', 3, 10]] }],
      artis: 1, faz: ['Teknik', 'Teknik', 'Teknik', 'Teknik', 'Yükleme', 'Yükleme', 'Yükleme', 'Pekiştirme'] },
    { slug: 'evde-hiit-4-hafta', ad: 'Evde HIIT', seviye: 'Orta', erisim: 'Pro', hafta: 4, gunler: [1, 3, 5], seans: 25, ortam: 'Ev', ekipman: 'Ekipmansız', amac: 'Kilo yönetimini desteklemek', hedef: 'kilo',
      foto: '1517836357463-d25dfeac3438', hazirlayan: ['Selin Aksoy', 'Kondisyon'],
      lead: 'Kısa ve yoğun aralıklarla, ekipmansız 4 haftalık bir kondisyon programı.',
      gb: 'Kısa sürede yüksek tempo',
      genel: ['Her seans çalışma ve dinlenme aralıklarından oluşur. Çalışma süresi haftadan haftaya artar, dinlenme kısalır.', 'Yoğunluk yüksek olduğundan aynı gün başka yoğun antrenman planlama.'],
      kazanim: ['Kısa seanslarla kondisyon artışı', 'Haftalık enerji harcamasına katkı', 'Ekipmansız, her yerde yapılabilen düzen', 'Aralık antrenmanında tempo yönetimi'],
      kimler: ['Düzenli hareket eden ve tempoyu artırmak isteyenler', 'Vakti kısıtlı olanlar', 'Ekipmansız çalışmak isteyenler', 'Eklem sorunu olmayan, zıplamaya uygun olanlar'],
      sablon: [{ ad: 'Aralık A', alan: 'Bütün vücut · 30/30', ex: [['burpee', 4, '30sn'], ['hava-squat', 4, '30sn'], ['dag-tirmanisi', 4, '30sn'], ['sinav', 4, '30sn']] },
               { ad: 'Aralık B', alan: 'Alt vücut ağırlıklı', ex: [['hamle', 4, '30sn'], ['kopru', 4, '30sn'], ['hava-squat', 4, '30sn'], ['plank', 3, '30sn']] },
               { ad: 'Aralık C', alan: 'Core ve kondisyon', ex: [['dag-tirmanisi', 4, '30sn'], ['burpee', 4, '30sn'], ['dead-bug', 4, '30sn'], ['yan-plank', 2, '30sn']] }],
      artis: 0, sureArtis: 5, faz: ['Uyum', 'Tempo', 'Tempo', 'Zirve'] },
    { slug: 'yeni-baslayan-4-hafta', ad: 'Yeni Başlayan 4 Hafta', seviye: 'Başlangıç', erisim: 'Ücretsiz', hafta: 4, gunler: [1, 3, 5], seans: 20, ortam: 'Ev', ekipman: 'Ekipmansız', amac: 'Güçlenmek', hedef: 'guc',
      foto: '1518611012118-696072aa579a', hazirlayan: ['Derya Aksoy', 'Fonksiyonel Antrenman'],
      lead: 'Hiç antrenman yapmamış biri için, 20 dakikalık seanslarla kurulmuş ilk dört hafta.',
      gb: 'İlk adımdan ilk rutine',
      genel: ['Her hafta yalnız bir hareket eklenir; tekrarlar küçük adımlarla artar.', 'Amaç ilk ayın sonunda haftada üç kez hareket etmeyi alışkanlık hâline getirmek.'],
      kazanim: ['Temel hareketlerin doğru öğrenilmesi', 'Kısa ve yönetilebilir seanslar', 'Güvenli bir ilk ay', 'Bir sonraki programa hazır bir temel'],
      kimler: ['Hiç düzenli spor yapmadıysan', 'Kısa seanslarla başlamak istiyorsan', 'Evde ve ekipmansız çalışacaksan', 'Kendi hızında ilerlemek istiyorsan'],
      sablon: [{ ad: 'Bacak ve Kalça', alan: 'Alt vücut', ex: [['hava-squat', 2, 8], ['kopru', 2, 10], ['plank', 2, '20sn']] },
               { ad: 'Üst Gövde', alan: 'Göğüs ve sırt', ex: [['ters-sinav', 2, 6], ['superman', 2, 10], ['dead-bug', 2, 8]] },
               { ad: 'Tüm Vücut', alan: 'Hafif tempo', ex: [['hava-squat', 2, 10], ['kopru', 2, 10], ['superman', 2, 10]] }],
      artis: 2, faz: ['Tanışma', 'Temel', 'Temel', 'Pekiştirme'] },
    { slug: 'mobilite-esneklik-4-hafta', ad: 'Mobilite ve Esneklik', seviye: 'Başlangıç', erisim: 'Ücretsiz', hafta: 4, gunler: [1, 3, 5], seans: 15, ortam: 'Ev', ekipman: 'Mat', amac: 'Esnemek', hedef: 'esneklik',
      foto: '1518611012118-696072aa579a', hazirlayan: ['Elif Doğan', 'Mobilite ve Esneklik'],
      lead: 'Dört haftada temel esneme ve açıklık rutini; 15 dakikalık sakin seanslar.',
      gb: 'Kısa, sakin, düzenli',
      genel: ['Kalça, omurga ve omuz için üç ayrı akış haftada birer kez yapılır.', 'Gerilme hissi hafif kalmalı; ağrıda durulur.'],
      kazanim: ['Temel esneme rutini', 'Uzun oturma sonrası rahatlama', 'Nefesle eşlik eden sakin seanslar', 'Güç antrenmanına hazırlık'],
      kimler: ['Kısa bir esneme rutini arıyorsan', 'Masa başında çalışıyorsan', 'Düşük yoğunluk istiyorsan', 'Güç programına destek arıyorsan'],
      sablon: [{ ad: 'Kalça Akışı', alan: 'Kalça', ex: [['kalca-acici', 1, '8dk'], ['kopru', 2, 10]] },
               { ad: 'Omurga Akışı', alan: 'Omurga', ex: [['esneme-akisi', 1, '8dk'], ['dead-bug', 2, 8]] },
               { ad: 'Omuz Akışı', alan: 'Göğüs ve omuz', ex: [['gogus-acici', 1, '8dk'], ['yuzucu', 2, 8]] }],
      artis: 1, faz: ['Fark etme', 'Açma', 'Açma', 'Pekiştirme'] },
    { slug: 'dusuk-tempo-kondisyon-8-hafta', ad: 'Düşük Tempo Kondisyon', seviye: 'Başlangıç', erisim: 'Ücretsiz', hafta: 8, gunler: [1, 3, 5], seans: 30, ortam: 'Ev ve dış mekân', ekipman: 'Ekipmansız', amac: 'Dayanıklılık', hedef: 'dayaniklilik',
      foto: '1552196563-55cd4e45efb3', hazirlayan: ['Selin Aksoy', 'Kondisyon'],
      lead: 'Eklem dostu, zıplamasız bir kondisyon programı: tempolu yürüyüş ve hafif devreler.',
      gb: 'Nefesi yavaş yavaş uzatmak',
      genel: ['Haftada iki tempolu yürüyüş ve bir hafif devre yapılır. Yürüyüş süresi her iki haftada bir uzar.', 'Konuşabildiğin tempoda kalmak hedeftir.'],
      kazanim: ['Daha uzun süre yorulmadan hareket', 'Eklem dostu, zıplamasız düzen', 'Dış mekânla birleşen bir rutin', 'Yavaş ama kalıcı kondisyon'],
      kimler: ['Zıplamalı hareketlerden kaçınman gerekiyorsa', 'Uzun aradan sonra dönüyorsan', 'Yürüyüşü rutine çevirmek istiyorsan', 'Düşük tempoda başlamak istiyorsan'],
      sablon: [{ ad: 'Tempolu Yürüyüş', alan: 'Kondisyon', ex: [['tempolu-yuruyus', 1, '25dk']] },
               { ad: 'Hafif Devre', alan: 'Bütün vücut · zıplamasız', ex: [['hava-squat', 3, 10], ['ters-sinav', 3, 8], ['kopru', 3, 12], ['plank', 3, '30sn']] },
               { ad: 'Tempolu Yürüyüş', alan: 'Kondisyon', ex: [['tempolu-yuruyus', 1, '30dk']] }],
      artis: 1, sureArtis: 5, faz: ['Uyum', 'Uyum', 'Temel', 'Temel', 'Uzatma', 'Uzatma', 'Uzatma', 'Pekiştirme'] },
    { slug: 'dik-durus-12-hafta', ad: 'Dik Duruş Programı', seviye: 'Orta', erisim: 'Pro', hafta: 12, gunler: [1, 3, 5], seans: 25, ortam: 'Ev', ekipman: 'Direnç bandı', amac: 'Duruş', hedef: 'esneklik',
      foto: '1518611012118-696072aa579a', hazirlayan: ['Elif Doğan', 'Mobilite ve Esneklik'],
      lead: 'Sırt, omuz ve core\'u güçlendirip göğüs ve kalçayı açan 12 haftalık duruş programı.',
      gb: 'Omuzlar geride, omurga rahat',
      genel: ['Program sırt kaslarını güçlendirirken öne doğru kapanan göğüs ve kalça bölgesini açar.', 'Bir direnç bandı yeterli; seanslar 20–30 dakika.'],
      kazanim: ['Sırt ve omuz arkasında güç', 'Göğüs ve kalçada açıklık', 'Gün sonunda daha az boyun-omuz gerginliği', 'Masa başında doğru duruşu fark etme'],
      kimler: ['Uzun saatler oturarak çalışıyorsan', 'Omuzların öne düşüyorsa', 'Bir direnç bandın varsa', 'Uzun soluklu bir program istiyorsan'],
      sablon: [{ ad: 'Sırt ve Omuz', alan: 'Arka zincir', ex: [['bant-cekme', 3, 12], ['bant-yana-acma', 3, 12], ['yuzucu', 3, 10], ['gogus-acici', 1, '5dk']] },
               { ad: 'Core ve Kalça', alan: 'Gövde', ex: [['dead-bug', 3, 10], ['kopru', 3, 12], ['yan-plank', 3, '25sn'], ['kalca-acici', 1, '5dk']] },
               { ad: 'Duruş Akışı', alan: 'Bütün vücut', ex: [['superman', 3, 10], ['bant-cekme', 3, 12], ['plank', 3, '30sn'], ['esneme-akisi', 1, '6dk']] }],
      artis: 1, faz: ['Fark etme', 'Fark etme', 'Fark etme', 'Güçlendirme', 'Güçlendirme', 'Güçlendirme', 'Güçlendirme', 'Dayanıklılık', 'Dayanıklılık', 'Dayanıklılık', 'Pekiştirme', 'Pekiştirme'] },
    { slug: 'yag-yakim-devresi-8-hafta', ad: 'Yağ Yakım Devresi', seviye: 'Orta', erisim: 'Pro', hafta: 8, gunler: [1, 3, 5], seans: 35, ortam: 'Ev', ekipman: 'Kettlebell', amac: 'Kilo yönetimini desteklemek', hedef: 'kilo',
      foto: '1517836357463-d25dfeac3438', hazirlayan: ['Selin Aksoy', 'Kondisyon'],
      lead: 'Kettlebell ve vücut ağırlığıyla kurulan devre antrenmanları; haftada 3 gün, 35 dakika.',
      gb: 'Devrelerle sürdürülebilir tempo',
      genel: ['Her seans 4–5 hareketlik devrelerden oluşur; devre sayısı haftalara göre artar.', 'Beslenmeyle birlikte değerlendirildiğinde kilo yönetimini destekler; tek başına bir sonuç vaadi değildir.'],
      kazanim: ['Kondisyon ve kas dayanıklılığı artışı', 'Haftalık enerji harcamasına katkı', 'Kettlebell temellerinde güvenli form', 'Planlı, artan devre yükü'],
      kimler: ['Düzenli hareket edenler', 'Bir kettlebell\'i olanlar', 'Devre antrenmanından keyif alanlar', 'Haftada 3 gün 35 dakika ayırabilenler'],
      sablon: [{ ad: 'Devre A', alan: 'Bütün vücut', ex: [['kettlebell-swing', 3, 15], ['goblet-squat', 3, 12], ['sinav', 3, 10], ['dag-tirmanisi', 3, '30sn']] },
               { ad: 'Devre B', alan: 'Alt vücut ağırlıklı', ex: [['kettlebell-swing', 3, 15], ['hamle', 3, 10], ['kopru', 3, 15], ['plank', 3, '40sn']] },
               { ad: 'Devre C', alan: 'Üst vücut ve core', ex: [['dambil-kurek', 3, 12], ['sinav', 3, 10], ['burpee', 3, 8], ['dead-bug', 3, 10]] }],
      artis: 1, faz: ['Uyum', 'Uyum', 'Hacim', 'Hacim', 'Yoğunluk', 'Yoğunluk', 'Zirve', 'Pekiştirme'] },
    { slug: 'kosuya-hazirlik-12-hafta', ad: 'Koşuya Hazırlık 12 Hafta', seviye: 'İleri', erisim: 'Pro', hafta: 12, gunler: [1, 3, 6], seans: 40, ortam: 'Dış mekân', ekipman: 'Koşu ayakkabısı', amac: 'Dayanıklılık', hedef: 'dayaniklilik',
      foto: '1552196563-55cd4e45efb3', hazirlayan: ['Can Öztürk', 'Koşu Antrenörü'],
      lead: 'Koşu–yürüyüş aralıklarıyla başlayıp 30 dakika kesintisiz koşuya uzanan 12 haftalık plan.',
      gb: 'Yürümekten kesintisiz koşuya',
      genel: ['Haftada iki koşu günü ve bir kuvvet günü vardır. Koşu süresi her hafta küçük adımlarla uzar.', 'Ağrı ya da tekrarlayan rahatsızlıkta ilerlemeyi durdur ve bir uzmana danış.'],
      kazanim: ['30 dakika kesintisiz koşu', 'Koşuya özel bacak ve kalça kuvveti', 'Sakatlık riskini azaltan kademeli artış', 'Haftalık koşu düzeni'],
      kimler: ['Koşuya başlamak isteyip nereden başlayacağını bilmeyenler', 'Tempolu yürüyüşü rahat yapabilenler', 'Bir koşu etkinliğine hazırlananlar', 'Haftada üç gün ayırabilenler'],
      sablon: [{ ad: 'Koşu–Yürüyüş', alan: 'Aralıklı koşu', ex: [['kosu-yuruyus', 1, '25dk']] },
               { ad: 'Koşucu Kuvveti', alan: 'Bacak, kalça ve core', ex: [['bulgar-split-squat', 3, 8], ['tek-bacak-kopru', 3, 10], ['yan-plank', 3, '30sn'], ['dead-bug', 3, 10]] },
               { ad: 'Uzun Koşu', alan: 'Sürekli koşu', ex: [['surekli-kosu', 1, '20dk']] }],
      artis: 1, sureArtis: 2, faz: ['Uyum', 'Uyum', 'Uyum', 'Temel', 'Temel', 'Temel', 'Uzatma', 'Uzatma', 'Uzatma', 'Kesintisiz', 'Kesintisiz', 'Hedef'] },
    { slug: 'ileri-guc-hacim-12-hafta', ad: 'İleri Güç ve Hacim', seviye: 'İleri', erisim: 'Pro', hafta: 12, gunler: [1, 2, 4, 5], seans: 60, ortam: 'Salon', ekipman: 'Salon ekipmanı', amac: 'Güçlenmek', hedef: 'guc',
      foto: '1534438327276-14e5300c3a48', hazirlayan: ['Kerem Yıldız', 'Kuvvet ve Kondisyon'],
      lead: 'Salonda haftada 4 gün, üst-alt ayrımıyla kurulan 12 haftalık ileri güç ve hacim programı.',
      gb: 'Planlı hacim, ölçülebilir güç',
      genel: ['Üst ve alt vücut günleri haftada ikişer kez yapılır. Hacim evrelere göre artar, son hafta yük azaltılır.', 'Program ileri seviye içindir; tekniği oturmuş kaldırışlar gerektirir.'],
      kazanim: ['Temel kaldırışlarda güç artışı', 'Planlı hacimle kas gelişimi', 'Üst-alt ayrımlı dengeli hafta', 'Yük azaltma haftasıyla toparlanma'],
      kimler: ['En az 1 yıl düzenli kuvvet antrenmanı yapanlar', 'Salona haftada 4 gün gidebilenler', 'Hacim ve güç hedefi olanlar', 'Antrenman günlüğü tutmaya hazır olanlar'],
      sablon: [{ ad: 'Üst Vücut A', alan: 'Göğüs, sırt, omuz', ex: [['dambil-gogus-press', 4, 8], ['barfiks', 4, 6], ['dambil-omuz-press', 3, 10], ['dambil-biceps', 3, 12]] },
               { ad: 'Alt Vücut A', alan: 'Bacak ve kalça', ex: [['goblet-squat', 4, 8], ['dambil-romanya', 4, 8], ['bulgar-split-squat', 3, 10], ['plank', 3, '60sn']] },
               { ad: 'Üst Vücut B', alan: 'Sırt ağırlıklı', ex: [['dambil-kurek', 4, 10], ['sinav', 4, 12], ['bant-yana-acma', 3, 15], ['sehpa-dips', 3, 10]] },
               { ad: 'Alt Vücut B', alan: 'Kalça ağırlıklı', ex: [['kettlebell-swing', 4, 15], ['hamle', 3, 10], ['tek-bacak-kopru', 3, 12], ['yan-plank', 3, '40sn']] }],
      artis: 1, faz: ['Hacim', 'Hacim', 'Hacim', 'Hacim', 'Güç', 'Güç', 'Güç', 'Güç', 'Zirve', 'Zirve', 'Zirve', 'Yük azaltma'] }
  ];
  var GUN_AD = ['', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  function sureMi(t) { return typeof t === 'string'; }
  function sureMetni(t) { return t.replace(/sn$/, ' sn').replace(/dk$/, ' dk'); }
  /* hafta w için bir hareketin set × tekrar değeri: tekrar her iki haftada `artis` kadar artar, programın ikinci yarısında bir set eklenir; son hafta "yük azaltma"ysa set bir azalır */
  function yuk(p, e, w) {
    var set = e[1], t = e[2], sonFaz = p.faz[w - 1] || '';
    if (p.sabit) return { set: set, deger: sureMi(t) ? sureMetni(t) : t + '', sure: sureMi(t) };   /* antrenör şablonu: yazılan set ve tekrar her hafta aynen kalır */
    if (/yük azaltma/i.test(sonFaz)) set = Math.max(1, set - 1);
    else if (w > Math.ceil(p.hafta / 2) && set < 5 && !sureMi(t)) set++;
    if (sureMi(t)) {
      var m = t.match(/^(\d+)(sn|dk)$/), n = +m[1], ek = m[2] === 'dk' ? (p.sureArtis || 0) * Math.floor((w - 1) / 2) : (p.sureArtis || 5) * Math.floor((w - 1) / 2);
      if (/yük azaltma/i.test(sonFaz)) ek = 0;
      return { set: set, deger: sureMetni((n + ek) + m[2]), sure: true };
    }
    return { set: set, deger: (t + (p.artis || 0) * Math.floor((w - 1) / 2)) + '', sure: false };
  }
  function plan(p) {
    var H = [], i = 0;
    for (var w = 1; w <= p.hafta; w++) {
      var gun = [], son = p.gunler[p.gunler.length - 1];
      for (var d = 1; d <= son; d++) {
        if (p.gunler.indexOf(d) < 0) { gun.push({ no: d, dinlenme: true, gunAd: GUN_AD[d] }); continue; }
        var s = p.sablon[i % p.sablon.length]; i++;
        gun.push({ no: d, gunAd: GUN_AD[d], ad: s.ad, alan: s.alan, sure: p.seans, hareketler: s.ex.map(function (e) { var b = EGZ[e[0]] || [e[0], '', '', '1518611012118-696072aa579a', 1], y = yuk(p, e, w); return { slug: e[0], ad: e[3] || b[0], kas: b[1], tur: b[2], foto: F + b[3] + Q, baglantisiz: !!b[4], set: y.set, deger: y.deger, sure: y.sure }; }) });
      }
      H.push({ no: w, faz: p.faz[w - 1] || '', gunler: gun });
    }
    return H;
  }
  var KAT = {};
  function kac(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hazirla(p) {
    p.tur = 'Hazır Program · ' + p.seviye + (p.erisim === 'Pro' ? ' · Pro' : '');
    var m = p.ad.match(/^(\d+\s*(?:Haftalık|Hafta))\s+(.*)$/);
    p.baslik = m ? kac(m[1]) + ' <span class="accent">' + kac(m[2]) + '</span>' : '<span class="accent">' + kac(p.ad) + '</span>';
    p.antrenman = p.hafta * p.gunler.length;
    p.gunHafta = p.gunler.length;
    p.href = 'program-detay-v1.html?slug=' + p.slug;
    p.fotoUrl = !p.foto ? '' : F + p.foto + '?w=1680&q=80&auto=format&fit=crop&exp=7&gam=6&sat=-14';
    p.plan = function () { return p.planla ? p.planla(GUN_AD, F, Q) : plan(p); };   /* antrenör şablonunun günleri kendi kaydından kurulur */
    KAT[p.slug] = p;
  }
  P.forEach(hazirla);
  /* Ekipman: hareketlerin ekipmanı egzersiz kütüphanesi kartlarıyla aynıdır; adlar canlıdaki 17 kalemlik listedir.
     Kütüphanede kaydı olmayan hareketin (yürüyüş, esneme…) ekipmanı bilinmez, sayılmaz. */
  var EKIPMAN = { ekipmansiz: 'Ekipmansız', dambil: 'Dambıl', halter: 'Halter', kettlebell: 'Kettlebell', direncbandi: 'Direnç bandı', kablo: 'Kablo', sabitmakine: 'Sabit makine', askibandi: 'Askı bandı', sagliktopu: 'Sağlık topu', pilatestopu: 'Pilates topu', step: 'Step', bench: 'Bench', barfiksbari: 'Barfiks barı', atlamaipi: 'Atlama ipi', foamroller: 'Foam roller', evesyasi: 'Ev eşyası', mat: 'Mat' };
  var HAREKET_EKIPMAN = { 'goblet-squat': 'dambil', 'hava-squat': 'ekipmansiz', 'plank': 'ekipmansiz', 'burpee': 'ekipmansiz', 'dambil-kurek': 'dambil', 'dag-tirmanisi': 'ekipmansiz', 'barfiks': 'barfiksbari', 'sinav': 'ekipmansiz', 'hamle': 'ekipmansiz', 'dambil-gogus-press': 'dambil', 'dambil-omuz-press': 'dambil', 'yan-plank': 'ekipmansiz', 'sehpa-dips': 'ekipmansiz', 'dambil-biceps': 'dambil', 'dead-bug': 'ekipmansiz', 'bulgar-split-squat': 'ekipmansiz', 'kettlebell-swing': 'kettlebell', 'dambil-romanya': 'dambil', 'ters-sinav': 'ekipmansiz', 'bant-cekme': 'direncbandi', 'superman': 'ekipmansiz', 'kopru': 'ekipmansiz', 'tek-bacak-kopru': 'ekipmansiz', 'bant-yana-acma': 'direncbandi', 'yuzucu': 'ekipmansiz' };
  function ekipman(p) {   /* → {kodlar, etiket}; etiket kuralı canlıdakiyle aynı: temel + en çok iki ek, 20 karakter */
    var temel = ''; Object.keys(EKIPMAN).forEach(function (k) { if (EKIPMAN[k] === p.ekipman) temel = k; });
    var say = {}; p.sablon.forEach(function (s) { s.ex.forEach(function (e) { var k = HAREKET_EKIPMAN[e[0]]; if (k && k !== 'ekipmansiz' && k !== temel) say[k] = (say[k] || 0) + 1; }); });
    var ek = Object.keys(say).sort(function (a, b) { return say[b] - say[a]; }), bos = !temel || temel === 'ekipmansiz', ad = ek.map(function (k) { return EKIPMAN[k]; });
    var kodlar = (bos ? [] : [temel]).concat(ek); if (!kodlar.length) kodlar = ['ekipmansiz'];
    var t = p.ekipman; if (temel && ek.length) { var on = bos ? 'Az ekipman: ' : EKIPMAN[temel] + ' + '; t = on + ad.join(', '); if (ek.length > 2 || t.length > 20) t = bos ? 'Az ekipman' : on + ek.length + ' ekipman'; }
    return { kodlar: kodlar, etiket: t };
  }
  P.forEach(function (p) { p.ekipmanlar = ekipman(p); });
  /* eski bağlantılar: ad → slug (listede kart adı ile açılan program uyuşsun diye) */
  var AD = {}; P.forEach(function (p) { AD[p.ad.toLocaleLowerCase('tr')] = p.slug; });
  window.FIT_PROGRAMLAR = { liste: P,
    /* antrenör şablonları aynı kataloğa eklenir (fit-antrenor-program.js); hazır programın yerine geçemez */
    ekle: function (p) { if (P.some(function (x) { return x.slug === p.slug; })) return null; hazirla(p); if (!p.ekipmanlar) p.ekipmanlar = ekipman(p); return p; },
    cikar: function (s) { if (!P.some(function (x) { return x.slug === s; })) delete KAT[s]; },
    bul: function (s) { return KAT[s] || null; }, adla: function (a) { return KAT[AD[String(a || '').toLocaleLowerCase('tr').replace(/&amp;|&/g, 've').replace(/\s+/g, ' ').trim()]] || null; }, EGZ: EGZ, EKIPMAN: EKIPMAN };
})();
