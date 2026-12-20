/* Dada mobil kökler — marka verisi (2. tur).
   Gastro / Gourmet / Diyet metinleri: Flutter kaynak kodu (app_drawer.dart, app_menu.dart, app_tr.arb) ve
   simülatör görüntüleri (mock veri, config/dev.json). Fit: web prototipi fit-shell.js (NAV + hesap bloğu).
   Renkler: design/tokens.json (Fit: fit-ortak/kanon/markalar/fit.css). Kişi adları mock veridir. */
(function(){
const U=(id,w)=>`https://images.unsplash.com/photo-${id}?w=${w||720}&q=70&auto=format&fit=crop`;
const G=f=>`../gastro-admin/assets/tarif/${f}-kapak.webp`;
const GM=f=>`img/gourmet/${f}.webp`;
const D=f=>`img/diyet/${f}.webp`;
const V='../fit-ortak/kanon/varlik/';
const fi={
  s1:U('1534438327276-14e5300c3a48'),s2:U('1518611012118-696072aa579a'),s3:U('1530549387789-4c1017266635'),
  s4:U('1549719386-74dfcbf7dbed'),s5:U('1506126613408-eca07ce68773'),s6:U('1517836357463-d25dfeac3438'),
  p1:U('1544367567-0f2fcb009e0b'),p2:U('1518310383802-640c2de311b2'),p3:U('1538805060514-97d9cc17730c'),
  p4:U('1541534741688-6078c6bfb5c5'),p5:U('1571019613454-1cb2f99b2d8b'),p6:U('1476480862126-209bfaa8edc8'),
  p7:U('1487956382158-bb926046304a'),p8:U('1552196563-55cd4e45efb3'),p9:U('1574680096145-d05b474e2155'),
  p10:U('1581009146145-b5ef050c2e1e'),p11:U('1599058917212-d750089bc07e'),p12:U('1571019614242-c5c5dee9f50b'),p13:U('1502224562085-639556652f33')
};
const gt=['t-abdigor-koftesi-agri-usulu-dovulmus-kuzu-koftesi','t-abugannus-hatay-usulu-tahinsiz-koz-patlican-mezesi','t-shami-kebap-pakistan-usulu-nohutlu-yumurtaya-bulanmis-tavada-kofte','t-waakye-gana-usulu-sorgum-yaprakli-pirincli-fasulye','t-moin-moin-nijerya-usulu-buharda-borulce-pudingi','t-enfrijoladas-meksika-usulu-fasulye-sosuna-batirilmis-tortilla','t-aborrajado-valle-usulu-peynirli-kizarmis-olgun-muz','t-aamras-puri-ile-yenen-kakuleli-safranli-mango-tatlisi','t-misir-kocani-jolesi-tanesi-alinmis-kocan-suyundan-bal-renkli-jole'].map(G);
const gk=[1044,1047,1050,1053,1056,1059,1062,1065,1068,1071,1074,1077,1080,1083,1086].map(n=>GM('kolaj-'+n));
const dI=n=>D(n);
const dKolaj=['karsilama','karsilama-sofra','denge-yesil','kamera-tabak','program-dengeli','program-detoks','program-kas','program-kilo','program-oruc','program-protein','program-seker','program-vegan','tabak-duzeni','kayit-kahvalti','hazirlik-kutulari'].map(D);

/* Ortak yasal/dil */
const DIL='Türkçe';

window.DADA_MARKA={
/* ───────────────────────── FIT (Flutter yok: web prototipi fit-shell.js'ten türetildi) ───────────────────────── */
fit:{
  ad:'Dada Fit',renk:'#0093D0',koyu:'#00719F',derin:'#00628A',tint:'#E5F4FA',cizgi:'#C9E6F4',
  logo:V+'dadafit-kelime.svg',oran:1129.594/288.296,
  kolaj:[fi.s1,fi.p1,fi.s2,fi.p2,fi.s3,fi.p3,fi.s4,fi.p4,fi.p5,fi.s5,fi.p6,fi.s6,fi.p7,fi.p8,fi.p9],
  vitrin:{img:fi.p5,ik:'fa-person-running',baslik:'Hareketler',metin:'Kas grubuna, ekipmana ve seviyene göre bul.',meta:'1.240 hareket · 18 kas grubu',
    moduller:['fa-person-running','fa-clipboard-list','fa-trophy','fa-location-dot'],ikinci:'Hesap oluştur'},
  tercih:{img:fi.p8,adim:'1 / 4 · HEDEFİN',soru:'Neye odaklanmak istiyorsun?',alt:'İstediğin kadarını seç; sonra değiştirebilirsin.',
    secenek:[['fa-weight-scale','Kilo vermek','Yağ yakımı odaklı'],['fa-dumbbell','Kas kazanmak','Kuvvet ve hacim'],['fa-heart-pulse','Kondisyon','Dayanıklılık ve nefes'],['fa-child-reaching','Esneklik','Mobilite ve duruş'],['fa-person-walking','Formda kalmak','Haftada 3 gün düzen'],['fa-bolt','Performans','Branşına destek']],on:[1]},
  izin:{img:fi.p4,baslik:'Antrenman gününü kaçırma',metin:'Program günlerin ve challenge ilerlemen için <b>bildirim izni</b> istiyoruz.',
    madde:[['fa-calendar-check','Antrenman günü hatırlatması','Programındaki günün sabahı, bir kez.'],['fa-trophy','Challenge ilerlemen','Serin kırılmadan önce haber veririz.'],['fa-bell-slash','İstediğin an kapatırsın','Cihaz ayarlarından bildirimleri kapatabilirsin.']]},
  adimlar:['Hedefin','Seviyen','Ekipman ve ortam','Kısıtların'],
  menu:{
    misafir:'Programını, serini ve ilerlemeni korumak için giriş yap.',
    profil:{ad:'Deniz Aydın',harf:'D',alt:'12 günlük seri · 840 puan',altIk:'fa-fire-flame-curved'},
    kisayol:[['fa-dumbbell','Programlarım'],['fa-trophy','Challengelarım'],['fa-chart-line','İlerlemem'],['fa-fire-flame-simple','Enerji Defterim']],
    bloklar:[[['fa-house','Ana Sayfa',{on:1}],['fa-person-running','Hareket',{grup:1}],['fa-clipboard-list','Programlar',{grup:1}],['fa-trophy','Challenge'],['fa-calendar-days','Etkinlikler'],['fa-user-tie','Antrenörler'],['fa-location-dot','Spor Salonları']],
             [['fa-user','Hesabım',{grup:1}],['fa-bolt','Dada Fit Pro'],['fa-comment-dots','Görüş Bildir']]],
    vurgu:[],sosyal:false,yasal:['Hakkımızda','Künye','İletişim','SSS','Yasal Metinler']},
  liste1:{img:fi.s1,eyebrow:'DADA FIT',baslik:'Spor Salonları',sayac:[['312','salon'],['18','şehir'],['46','branş']],araYer:'Salon, branş ya da semt ara',
    tumuIk:'fa-dumbbell',cip:[[null,'Tümü',''],[fi.s2,'Fitness','184'],[fi.p1,'Pilates','96'],[fi.s3,'Yüzme','38']],bulucu:['fa-wand-magic-sparkles','Salon Bul','4 soruda sana uygun salon'],
    amacBaslik:'Ne için arıyorsun?',amac:[['fa-dumbbell','Kuvvet','142'],['fa-people-group','Grup dersi','121'],['fa-person-swimming','Havuz','38']],konum:'Türkiye',konumSay:'312',kart:[
      [fi.s1,'FITNESS',{ad:'Kuvvet Atölyesi',puan:'4,7',yer:'Kadıköy',ek:'₺₺',acik:1,kayitli:1}],[fi.p1,'PİLATES',{ad:'Moda Pilates',puan:'4,9',yer:'Moda',ek:'₺₺₺',acik:1}],
      [fi.s3,'YÜZME',{ad:'Kulvar Yüzme',puan:'4,5',yer:'Kartal',ek:'₺₺',acik:0}],[fi.s4,'BOKS',{ad:'Köşe Boks',puan:'4,8',yer:'Şişli',ek:'₺',acik:0}],
      [fi.s5,'YOGA',{ad:'Nefes Yoga Evi',puan:'4,6',yer:'Çankaya',ek:'₺₺',acik:1}],[fi.s6,'FONKSİYONEL',{ad:'Bornova Kutusu',puan:'4,4',yer:'Bornova',ek:'₺₺',acik:1}]]},
  detay1:{img:fi.s1,eyebrow:'FITNESS · PİLATES',ad:'Kuvvet Atölyesi',meta:[['fa-location-dot','Kadıköy, İstanbul'],['fa-person-walking','1,2 km']],
    ozet:[['fa-star','Puan','4,7','318 yorum'],['fa-ticket','Üyelik','Aylık','₺₺'],['fa-clock','Şu an','Açık','23.00’e kadar']],
    cip:[['fa-square-parking','Otopark'],['fa-shower','Duş'],['fa-person-swimming','Havuz'],['fa-mug-hot','Kafe']],
    metin:'Moda sahiline yakın salonda serbest ağırlık alanı, havuz ve grup dersleri bir arada.',
    sekme:['Genel Bakış','Dersler','Yorumlar','Adres'],altIk:[['fa-circle-check',''],['fa-comment-dots','318'],['fa-map','']],eylem:['fa-diamond-turn-right','Yol tarifi']},
  liste2:{img:fi.p3,baslik:'Antrenörler',sayac:[['184','Antrenör'],['22','Uzmanlık'],['14','Şehir']],araYer:'Antrenör ara',seg:['Uzmanlık','Ders','Şehir'],
    cip:[['fa-user','Tümü','184'],['fa-dumbbell','Kuvvet','64'],['fa-person-running','Koşu','38'],['fa-child-reaching','Mobilite','27']],bulucu:['fa-wand-magic-sparkles','Sana uygun antrenörü bul','Altı soruda en yakın eşleşme'],sayi:'184 antrenör',
    kisi:{harf:'E',ad:'Emre Yalçın',unvan:'Kuvvet Antrenörü · 9 yıl',fiyat:'900 TL',fiyatAlt:'seans',etiket:['Kuvvet & Kilo','Mobilite'],konum:'İstanbul',gorusme:'Salon, online',musait:'Bugün 18.00',secili:'Antrenörün'},
    diger:[{harf:'Z',ad:'Zeynep Arı',unvan:'Koşu Antrenörü · 6 yıl',fiyat:'850 TL',fiyatAlt:'seans',etiket:['Koşu','Dayanıklılık'],konum:'İzmir',gorusme:'Online',musait:'Yarın 09.30',ana:['fa-clipboard-list','Paket seç']},
      {harf:'B',ad:'Burak Demir',unvan:'Kondisyon Antrenörü · 8 yıl',fiyat:'950 TL',fiyatAlt:'seans',etiket:['Kondisyon','Kuvvet'],konum:'Ankara',gorusme:'Salon',musait:'Yarın 19.00',ana:['fa-clipboard-list','Paket seç']}]},
  detay2:{img:fi.p3,eyebrow:'ANTRENÖRÜN',baslik:'Kuvvet & Kilo',alt:'Mobilite',hakkinda:'<b>Emre Yalçın</b>, kuvvet, kilo yönetimi ve mobilite alanlarında çalışıyor. İstanbul’da salonda ve online ders veriyor.',deneyim:'9 yıl',kalanEt:'Kalan ders',kalan:'8',eylem:['fa-calendar-days','Saat seç'],dugme:['Paylaş','Ders planla']},
  bugun:{img:fi.p5,selam:'İyi akşamlar, Deniz',tarih:'Cuma 6 Kasım · Programın 12. günü',halkaUst:'Hazırlık',deger:'78',halkaAlt:'/ 100',oran:.78,
    sol:['3/4','Bu hafta'],sag:['12','Gün seri'],siradakiUst:'Sıradaki antrenman · 19.30',siradaki:'Üst Vücut Kuvvet',siradakiAlt:'Planlı · 32 dk · 6 hareket',ara:'Hareket ara: kas grubu ya da ekipman',
    ipucu:'Halka bugünkü hazırlığını gösterir; antrenmana başlamak için ortadaki Başla’ya dokun.',
    nav:[['fa-house','Bugün',1],['fa-person-running','Hareketler'],['FAB','fa-play','Başla'],['fa-clipboard-list','Programlarım'],['fa-user','Profil']]}
},

/* ───────────────────────── GASTRO (dg-r3-yerlesim: app_drawer.dart + dg_drawer.dart) ───────────────────────── */
gastro:{
  ad:'Dada Gastro',renk:'#DC3D17',koyu:'#BA3413',derin:'#9C2B10',tint:'#FBE6E1',cizgi:'#F3CBBF',
  logo:V+'dadagastro-kelime.svg',oran:1721.825/348.042,
  kolaj:[gt[0],gt[1],gt[2],gt[3],gt[4],gt[5],gt[6],gt[7],gt[8],gt[0],gt[2],gt[4],gt[6],gt[1],gt[3]],
  vitrin:{img:gt[2],ik:'fa-bowl-food',baslik:'Tarifler',metin:'Kategoriye, mutfağa, süreye ve beslenme tercihine göre bul.',meta:'6.112 denenmiş tarif · 50 dünya mutfağı',
    moduller:['fa-bowl-food','fa-wand-magic-sparkles','fa-basket-shopping','fa-lightbulb','fa-camera'],ikinci:'Tercihlerimi seç'},
  tercih:{img:gt[5],adim:'1 / 4 · DAMAK ZEVKİN',soru:'Hangi mutfakları seviyorsun?',alt:'49 dünya mutfağından istediğin kadarını seç.',
    secenek:[['fa-flag','Türk','2.803 tarif'],['fa-pizza-slice','İtalyan','123 tarif'],['fa-burger','Amerikan','116 tarif'],['fa-pepper-hot','Hint','106 tarif'],['fa-cheese','Fransız','105 tarif'],['fa-fish','Japon','102 tarif']],on:[0]},
  izin:{img:gt[3],baslik:'Süre dolunca haber verelim',metin:'Zamanlayıcı bitince haber vermek için <b>bildirim izni</b> istiyoruz.',
    madde:[['fa-clock','Zamanlayıcı bitince haber','Ocağın başında beklemene gerek kalmaz.'],['fa-lock','Ekran kilitliyken de','Telefon cebindeyken de süre dolunca uyarır.'],['fa-bell-slash','İstediğin an kapatırsın','Cihaz ayarlarından bildirimleri kapatabilirsin.']]},
  adimlar:['Damak zevkin','Beslenme','Beceri seviyen','İlgi alanların'],
  menu:{
    misafir:'Tariflerini kaydetmek ve paylaşmak için giriş yap.',
    profil:{ad:'Elif Demir',harf:'E',alt:'Mutfak Meraklısı',altIk:'fa-fire-burner'},uyeOl:'Kayıt Ol',
    kisayol:[['fa-book-open','Tariflerim',1],['fa-cart-shopping','Alışveriş Listem',1],['fa-boxes-stacked','Kilerim',1],['fa-bookmark','Kaydettiklerim',1]],
    bloklar:[[['fa-house','Ana Sayfa',{on:1}],['fa-book-open','Tarifler'],['fa-play','Gastro TV',{grup:1}],['fa-wand-magic-sparkles','Mutfak Asistanı',{grup:1}],['fa-lightbulb','Püf Noktaları'],['fa-mortar-pestle','Mutfak Sırları',{grup:1}]],
             [['fa-user','Hesabım',{grup:1}],['fa-comment-dots','Görüş Bildir']]],
    vurgu:[],sosyal:true,yasal:['Hakkımızda','Yasal Sayfalar','İletişim']},
  liste1:{img:gt[2],eyebrow:'DADA GASTRO',baslik:'Tarifler',sayac:[['6.112','tarif'],['34','kategori'],['50','mutfak']],araYer:'Tarif ara (ör. mercimek çorbası)',
    cip:[[null,'Tümü',''],[gt[1],'Atıştırmalık','412'],[gt[0],'Bakliyat','388']],bulucu:['fa-wand-magic-sparkles','Ne Pişirsem?','Elindekilere göre sana uygun tarif'],
    amacBaslik:'Tema & pişirme tipi',amac:[['fa-wheat-awn-circle-exclamation','Glutensiz','11'],['fa-fire-burner','Fırında','32']],konum:'Mutfak',konumSay:'50',kart:[[gt[4],'BAKLİYAT',{ad:'Moin Moin',ek:'75 dk',son:'Orta'}],[gt[6],'ATIŞTIRMALIK',{ad:'Aborrajado',ek:'45 dk',son:'Orta'}],[gt[0],'ANA YEMEK',{ad:'Abdigor Köftesi',puan:'5,0',ek:'85 dk',son:'Zor',kayitli:1}],[gt[3],'BAKLİYAT',{ad:'Waakye',ek:'70 dk',son:'Kolay'}]]},
  detay1:{img:gt[0],eyebrow:'ANA YEMEK · ANADOLU',ad:'Abdigor Köftesi',meta:[['fa-star','5,0 (1)'],['fa-eye','1']],
    ozet:[['fa-clock','Toplam süre','85','dk'],['fa-gauge','Zorluk','Zor',''],['fa-utensils','Porsiyon','6','kişilik']],
    cip:[['fa-flag','Türk'],['fa-seedling','Vegan'],['fa-carrot','Vejetaryen']],
    metin:'Ağrı usulü dövülmüş kuzu köftesi; et, tahta üzerinde satırla dövülerek hamur kıvamına getirilir.',
    sekme:['Malzemeler','Hazırlanış','Yorumlar'],altIk:[['fa-utensils','1'],['fa-hand-sparkles','0'],['fa-comment-dots','0']],eylem:['fa-fire-burner','Pişirmeye Başla']},
  liste2:{img:gt[4],baslik:'Şefler',sayac:[['1.055','Üye'],['39','Şef'],['6.112','Tarif']],araYer:'İsme göre ara',seg:['Uzmanlık','Mutfak','Şehir'],
    cip:[['fa-user','Tümü','39'],['fa-award','Hat Aşçısı','12'],['fa-fire-burner','Ocakbaşı','']],bulucu:['fa-wand-magic-sparkles','Sana uygun şefi bul','Damak zevkine göre eşleşme'],sayi:'39 şef',
    kisi:{harf:'A',ad:'Aşkın Akay',unvan:'Hat Aşçısı · 2026’dan beri',fiyat:'60',fiyatAlt:'tarif',etiket:['Anadolu Mutfağı','Bakliyat'],konum:'İstanbul',gorusme:'74 takipçi',musait:'7 püf noktası',ana:['fa-user-plus','Takip et']}},
  detay2:{img:gt[1],eyebrow:'ŞEFİN',baslik:'Anadolu mutfağı & bakliyat',alt:'Hat Aşçısı',hakkinda:'<b>Aşkın Akay</b>, 2026’dan beri toplulukta; 60 tarif ve 7 püf noktası paylaştı.',deneyim:'60 tarif',kalanEt:'Takipçi',kalan:'74',eylem:['fa-user-plus','Takip et'],dugme:['Mutfak defteri','Abone ol']}
},

/* ───────────────────────── GOURMET (gm_drawer.dart + app_menu.dart) ───────────────────────── */
gourmet:{
  ad:'Dada Gourmet',renk:'#742982',koyu:'#742982',derin:'#5F226B',tint:'#ECE2EE',cizgi:'#DCC8E0',
  logo:V+'dadagourmet-kelime.svg',oran:1982.461/348.812,
  kolaj:gk,
  vitrin:{img:GM('karsilama-mekanlar'),ik:'fa-utensils',baslik:'Mekânlar',metin:'Mutfağa, şehre ve fiyata göre bul.',meta:'203 mekân · 15 şehir',
    moduller:['fa-utensils','fa-route','fa-calendar-days','fa-heart'],ikinci:'Tercihlerimi seç'},
  tercih:{img:GM('tercih-mutfak'),adim:'1 / 4 · DAMAK ZEVKİN',soru:'Hangi mutfakları seviyorsun?',alt:'18 mutfaktan istediğin kadarını seç.',
    secenek:[['fa-utensils','Türk Mutfağı','111 mekân'],['fa-leaf','Ege Mutfağı','24 mekân'],['fa-lemon','Akdeniz Mutfağı','66 mekân'],['fa-fish','Karadeniz Mutfağı',''],['fa-mug-hot','Güneydoğu Mutfağı','1 mekân'],['fa-bowl-rice','Doğu Anadolu Mutfağı','']],on:[]},
  izin:{img:GM('izin-bildirim'),baslik:'Doğru saatte haber verelim',metin:'Rezervasyon hatırlatması ve yakınındaki öneriler için <b>bildirim izni</b> istiyoruz.',
    madde:[['fa-calendar-check','Masan yaklaşınca haber','Rezervasyondan 24 saat ve 2 saat önce.'],['fa-clock','Öğle ve akşam önerisi','12.30 ve 19.00 civarında yakınındaki sofralar.'],['fa-bell-slash','İstediğin an kapatırsın','Cihaz ayarlarından bildirimleri kapatabilirsin.']]},
  adimlar:['Damak zevkin','Beslenme','Fiyat aralığın','Mekân tarzın'],
  menu:{
    misafir:'Favorilerini, rotalarını ve Dada Puan’ını korumak için giriş yap.',
    profil:{ad:'Mert Kaya',harf:'M',alt:'Dada Puan ve rozetler',altIk:'fa-medal'},
    kisayol:[['fa-route','Rotalarım'],['fa-calendar-check','Rezervasyonlarım'],['fa-heart','Favorilerim'],['fa-medal','Dada Puan']],
    bloklar:[[['fa-house','Ana Sayfa',{on:1}],['fa-utensils','Mekânlar',{grup:1}],['fa-route','Dada Route',{grup:1}],['fa-bowl-food','Lezzet ve Etkinlik',{grup:1}]],
             [['fa-user','Hesabım',{grup:1}],['fa-bolt','Dada Gourmet Pro'],['fa-comment-dots','Görüş Bildir']]],
    vurgu:[['fa-circle-plus','Mekân Öner','+50 Dada Puan kazan'],['fa-calendar-plus','Etkinlik Öner','+25 Dada Puan kazan'],['fa-store','İşletmeni Ekle','Ücretsiz başvuru']],
    sosyal:false,yasal:['Hakkımızda','Künye','İletişim','SSS','Yasal Metinler']},
  liste1:{img:GM('sokak-dikey'),eyebrow:'DADA GOURMET',baslik:'Mekânlar',sponsor:1,sayac:[['203','mekân'],['15','şehir'],['203','rotada']],araYer:'Mekân, mutfak ya da semt ara',
    cip:[[null,'Tümü',''],[GM('kolaj-1050'),'Restoran','92'],[GM('kolaj-1062'),'Fine Dining','61']],bulucu:['fa-wand-magic-sparkles','Mekân Bul','4 soruda sana uygun mekân'],
    amacBaslik:'Ne için arıyorsun?',amac:[['fa-champagne-glasses','Özel Günler','109'],['fa-heart','Romantik Buluşma','35']],konum:'Türkiye',konumSay:'203',kart:[[GM('kolaj-1056'),'TÜRK',{ad:'Levan',yer:'Urla',ek:'₺₺₺',acik:1,kayitli:1}],[GM('kolaj-1074'),'FINE DINING',{ad:'Narımor Urla',yer:'Urla',ek:'₺₺₺₺',acik:0}],[GM('kolaj-1068'),'RESTORAN',{ad:'The Townhouse',yer:'Kadıköy',ek:'₺₺₺',acik:1}],[GM('kolaj-1062'),'OTEL',{ad:'Monteverdi Ristorante',yer:'Beşiktaş',ek:'₺₺₺',acik:0}]]},
  detay1:{img:GM('kolaj-1056'),eyebrow:'RESTORAN · TÜRK MUTFAĞI',ad:'Levan',meta:[['fa-location-dot','Urla, İzmir'],['fa-route','Rota durağı']],
    ozet:[['fa-star','Puan','–','Henüz yok'],['fa-turkish-lira-sign','Fiyat','Üst Orta','₺₺₺'],['fa-clock','Şu an','Açık','']],
    cip:[['fa-square-parking','Otopark'],['fa-wheat-awn-circle-exclamation','Glütensiz seçenek'],['fa-children','Çocuk alanı']],
    metin:'Urla bağlarının yanındaki Levan, mevsimlik Ege ürünlerini şef yorumuyla sofraya taşıyor.',
    sekme:['Genel Bakış','Menü','Yorumlar','Adres'],altIk:[['fa-circle-check',''],['fa-comment-dots','0'],['fa-map','']],eylem:['fa-diamond-turn-right','Yol tarifi']},
  liste2:{yok:1},detay2:{yok:1}
},

/* ───────────────────────── DİYET (dd_drawer.dart + app_menu.dart) ───────────────────────── */
diyet:{
  ad:'Dada Diet',renk:'#009A44',koyu:'#007E38',derin:'#00602B',tint:'#E3F4EA',cizgi:'#BAE4CC',
  logo:V+'dadadiet-kelime.svg',oran:1374.988/290.422,
  kolaj:dKolaj,
  vitrin:{img:dI('karsilama'),ik:'fa-house',baslik:'Bugün',metin:'Halka günlük hedefine göre kalan kaloriyi, altındaki kartlar makroları, suyu ve öğünlerini gösterir.',meta:'',
    moduller:['fa-house','fa-camera','fa-clock','fa-utensils','fa-user-doctor'],ikinci:'Hesap oluştur'},
  tercih:{img:dI('denge-yesil'),adim:'1 / 4 · HEDEFİN',soru:'Hedefin ne?',alt:'Önerilerini buna göre kuralım; istediğin zaman değiştirebilirsin.',
    secenek:[['fa-arrow-trend-down','Kilo vermek','Sağlıklı ve sürdürülebilir'],['fa-scale-balanced','Kilomu korumak','Bugünkü dengem'],['fa-arrow-trend-up','Kilo almak','Besleyici öğünlerle'],['fa-dumbbell','Kas kazanmak','Protein odaklı'],['fa-apple-whole','Sağlıklı beslenmek','Kilo hedefi olmadan'],['fa-hourglass-half','Aralıklı oruç','Öğün penceresi']],on:[0]},
  izin:{img:dI('ritim-su'),baslik:'Öğün saatinde hatırlatalım',metin:'Öğün, su ve oruç penceresi için <b>bildirim izni</b> istiyoruz.',
    madde:[['fa-utensils','Öğün saatin geldiğinde','Kendi öğün saatlerine göre, bir kez.'],['fa-glass-water','Su hatırlatması','Gün içinde hedefine göre.'],['fa-bell-slash','İstediğin an kapatırsın','Cihaz ayarlarından bildirimleri kapatabilirsin.']]},
  adimlar:['Hedefin','Beslenme tarzın','Alerji ve uzak durdukların','Öğün ritmin'],
  menu:{
    misafir:'Verilerini korumak ve takip etmek için giriş yap.',
    profil:{ad:'Zeynep Kaya',harf:'Z',alt:'Kilo Vermek',altIk:'fa-bullseye'},
    kisayol:[['fa-clipboard-list','Beslenme Planım'],['fa-file-medical','Sağlık Dosyam'],['fa-cart-shopping','Alışveriş Listem'],['fa-bookmark','Kaydettiklerim']],
    bloklar:[[['fa-house','Ana Sayfa',{on:1}],['fa-toolbox','Sağlık Araçları',{grup:1}],['fa-book-open','Beslenme',{grup:1}],['fa-list-check','Programlar',{grup:1}],['fa-user-doctor','Diyetisyenler',{grup:1}]],
             [['fa-user','Hesabım',{grup:1}],['fa-comment-dots','Görüş Bildir']]],
    vurgu:[['fa-id-badge','Diyetisyen Ol','Ücretsiz başvuru']],
    sosyal:false,yasal:['Hakkımızda','Editoryal Kurul','Künye','İletişim','SSS','Yasal Metinler']},
  liste1:{img:dI('program-dengeli'),eyebrow:'DADA DIET',baslik:'Programlar',sayac:[['82','program'],['8','hedef'],['4.450','öğün']],araYer:'Program ara',
    cip:[[null,'Tümü','82'],[dI('program-dengeli'),'Dengeli Beslenme','46'],[dI('program-protein'),'Protein','12']],bulucu:['fa-wand-magic-sparkles','Program Bul','Beş soruda sana uygun üç program'],
    amacBaslik:'Hedefine göre',amac:[['fa-arrow-trend-down','Kilo vermek','31'],['fa-dumbbell','Kas kazanmak','14']],konum:'Süre',konumSay:'Tümü',kart:[[dI('program-dengeli'),'DENGELİ',{ad:'Akdeniz Tipi Beslenme',ek:'1.600 kcal',son:'Orta',kayitli:1}],[dI('program-oruc'),'ORUÇ',{ad:'16:8 Aralıklı Oruç',ek:'1.700 kcal',son:'Orta'}],[dI('program-detoks'),'DETOKS',{ad:'Hafif Detoks',ek:'1.200 kcal',son:'Orta'}],[dI('program-kilo'),'KİLO',{ad:'Dengeli Kilo Verme',ek:'1.500 kcal',son:'Kolay'}]]},
  detay1:{img:dI('program-dengeli'),eyebrow:'DENGELİ BESLENME',ad:'Akdeniz Tipi Beslenme',meta:[['fa-utensils','35 öğün'],['fa-bullseye','Hedefine uygun']],
    ozet:[['fa-calendar','Süre','7','gün'],['fa-fire-flame-curved','Kalori','1.600','kcal'],['fa-star','Zorluk','Orta','']],
    cip:[['fa-scale-balanced','Dengeli Beslenme'],['fa-fish','Akdeniz Tipi'],['fa-leaf','Lifli']],
    metin:'7 günlük bu menü günde 5 öğün ve 1.500–1.700 kcal aralığında kuruldu. Zeytinyağı, sebze, balık ve baklagil ağırlıklı.',
    sekme:['1. gün','2. gün','3. gün','4. gün','5. gün'],altIk:[['fa-bookmark',''],['fa-share-nodes','']],eylem:['fa-clipboard-list','Programa başla']},
  liste2:{img:dI('hazirlik-kutulari'),baslik:'Diyetisyenler',sayac:[['7','Uzman'],['6','Uzmanlık'],['3','Şehir']],araYer:'Uzman ara',seg:['Uzmanlık','Görüşme','Şehir'],
    cip:[['fa-user-doctor','Tümü','7'],['fa-weight-scale','Kilo Yönetimi','5'],['fa-person-running','Sporcu Beslenmesi','']],bulucu:['fa-wand-magic-sparkles','Sana uygun uzmanı bul','Üç soruda en yakın eşleşme'],sayi:'7 uzman',
    kisi:{harf:'N',ad:'Uzm. Dyt. Nehir Tunalı',unvan:'Uzman Diyetisyen · 7 yıl',fiyat:'1.450 TL',fiyatAlt:'seans',etiket:['Hormonal Denge & PCOS','Kilo Yönetimi'],konum:'Ankara',gorusme:'Online, yüz yüze',musait:'Bugün 10.00',secili:'Diyetisyenin'},
    diger:[{harf:'L',ad:'Uzm. Dyt. Lale Er',unvan:'Uzman Diyetisyen · 12 yıl',fiyat:'1.550 TL',fiyatAlt:'seans',etiket:['Hormonal Denge & PCOS','Kilo Yönetimi'],konum:'İstanbul',gorusme:'Online',musait:'Yarın 10.15',ana:['fa-clipboard-list','Paket seç']}]},
  detay2:{img:dI('hazirlik-kutulari'),eyebrow:'DİYETİSYENİN',baslik:'Hormonal Denge & PCOS',alt:'Kilo Yönetimi',hakkinda:'<b>Uzm. Dyt. Nehir Tunalı</b>, Hormonal Denge & PCOS ve Kilo Yönetimi alanlarında çalışıyor. Ankara’da online ve yüz yüze görüşme yapıyor.',deneyim:'7 yıl',kalanEt:'Kalan görüşme',kalan:'7',eylem:['fa-calendar-days','Saat seç'],dugme:['Mesaj','Görüşme planla']}
}
};
window.DADA_SIRA=['fit','gastro','gourmet','diyet'];
})();
