/* Dada mobil kökler — marka verisi.
   Renkler: Flutter projelerinin design/tokens.json değerleri (Fit: fit-ortak/kanon/markalar/fit.css).
   Kişi ve mekân adları örnektir; gerçek kişi/işletme değildir. */
(function(){
const U=(id,w)=>`https://images.unsplash.com/photo-${id}?w=${w||640}&q=70&auto=format&fit=crop`;
const G=f=>`../gastro-admin/assets/tarif/${f}-kapak.webp`;
const GM=f=>`img/gourmet/${f}.webp`;
const D=f=>`img/diyet/${f}.webp`;
const V='../fit-ortak/kanon/varlik/';

const fitImg={
  s1:U('1534438327276-14e5300c3a48'),s2:U('1518611012118-696072aa579a'),s3:U('1530549387789-4c1017266635'),
  s4:U('1549719386-74dfcbf7dbed'),s5:U('1506126613408-eca07ce68773'),s6:U('1517836357463-d25dfeac3438'),
  p1:U('1544367567-0f2fcb009e0b'),p2:U('1518310383802-640c2de311b2'),p3:U('1538805060514-97d9cc17730c'),
  p4:U('1541534741688-6078c6bfb5c5'),p5:U('1571019613454-1cb2f99b2d8b'),p6:U('1476480862126-209bfaa8edc8'),
  p7:U('1487956382158-bb926046304a'),p8:U('1552196563-55cd4e45efb3'),p9:U('1574680096145-d05b474e2155'),
  p10:U('1581009146145-b5ef050c2e1e'),p11:U('1599058917212-d750089bc07e'),p12:U('1571019614242-c5c5dee9f50b'),p13:U('1502224562085-639556652f33')
};
const gTarif=['t-abdigor-koftesi-agri-usulu-dovulmus-kuzu-koftesi','t-abugannus-hatay-usulu-tahinsiz-koz-patlican-mezesi','t-shami-kebap-pakistan-usulu-nohutlu-yumurtaya-bulanmis-tavada-kofte','t-waakye-gana-usulu-sorgum-yaprakli-pirincli-fasulye','t-moin-moin-nijerya-usulu-buharda-borulce-pudingi','t-enfrijoladas-meksika-usulu-fasulye-sosuna-batirilmis-tortilla','t-aborrajado-valle-usulu-peynirli-kizarmis-olgun-muz','t-aamras-puri-ile-yenen-kakuleli-safranli-mango-tatlisi','t-misir-kocani-jolesi-tanesi-alinmis-kocan-suyundan-bal-renkli-jole','p-aci-biber-dograrken-el-neden-yanar','p-aci-biberli-yemegin-aciligi-pisirirken-nasil-ayarlanir','p-bir-orta-boy-sogan-tarifte-neden-belirsiz-bir-olcudur','p-yikanmis-yazan-paket-salata-yeniden-yikanir-mi','p-son-kullanma-tarihi-ile-tavsiye-edilen-tuketim-tarihi-arasindaki-fark-nedir'].map(G);
const gmKolaj=[1044,1047,1050,1053,1056,1059,1062,1065,1068,1071,1074,1077,1080,1083,1086].map(n=>GM('kolaj-'+n));
const dImg=['karsilama','karsilama-sofra','uzman-masa','denge-yesil','kamera-tabak','program-dengeli','program-detoks','program-kas','program-kilo','program-oruc','program-protein','program-seker','program-vegan','ritim-su','tabak-duzeni','kayit-kahvalti','hazirlik-kutulari'].map(D);

window.DADA_MARKA={
/* ───────────────────────── FIT ───────────────────────── */
fit:{
  ad:'DadaFit',konum:true,renk:'#0093D0',koyu:'#00719F',derin:'#00628A',tint:'#E5F4FA',cizgi:'#C9E6F4',
  logo:V+'dadafit-kelime.svg',oran:1129.594/288.296,amblem:'img/logo/dadafit-amblem.svg',
  kolaj:[fitImg.s1,fitImg.p1,fitImg.s2,fitImg.p2,fitImg.s3,fitImg.p3,fitImg.s4,fitImg.p4,fitImg.p5,fitImg.s5,fitImg.p6,fitImg.s6,fitImg.p7,fitImg.p8,fitImg.p9],
  slogan:'Hareketini bul, ritmini koru.',
  modul:[['dumbbell','Hareketler'],['calendar','Programlar'],['pin','Salonlar'],['user','Antrenörler'],['flame','Challenge']],
  karsilama:{img:fitImg.p5,baslik:'Sana uygun programı birlikte kuralım.',metin:'Egzersiz kütüphanesi, programlar, salonlar ve onaylı antrenörler tek uygulamada.',kanit:'1.240 hareket · 86 program · 312 salon'},
  tercih:{img:fitImg.p8,ad:'Hedef',soru:'Neye odaklanmak istersin?',secenek:[['Kilo vermek',fitImg.p6],['Kas kazanmak',fitImg.p10],['Esneklik',fitImg.p1],['Kondisyon',fitImg.p13]],cip:['Dizlerim hassas','Bel ağrısı','Hamileyim','Ekipmanım yok']},
  izin:{img:fitImg.p4,ik:'bell',baslik:'Antrenman gününü kaçırma',metin:'Programındaki günleri ve antrenörünün mesajlarını hatırlatalım.',madde:['Antrenman hatırlatıcıları','Deneme dersi onayları','Challenge ilerlemen']},
  tanitim:[
    [fitImg.p5,'Programını bul','6 soruda seviyene ve ekipmanına uygun program.'],
    [fitImg.s1,'Yakınındaki salonlar','Branşa, saate ve fiyata göre karşılaştır, deneme dersi al.'],
    [fitImg.p2,'Onaylı antrenörler','Birebir koçluk paketleriyle hedefine eşlik etsin.']],
  nav:[['home','Ana Sayfa'],['dumbbell','Hareketler'],['FAB','sparkle','Programını Bul'],['calendar','Programlarım'],['user','Profil']],
  kisayol:[['calendar','Programlarım'],['trend','İlerlemem'],['user','Antrenörüm'],['flame','Challenge\'larım']],
  menu:[['home','Ana Sayfa'],['dumbbell','Hareket',['Egzersiz kütüphanesi','Hareket rehberi','Anatomi','Form koçu']],['calendar','Programlar'],['flame','Challenge'],['pin','Spor Salonları'],['user','Antrenörler'],['ticket','Etkinlikler']],
  vurgu:[['plus','Antrenör ol'],['pin','İşletmeni ekle']],
  uye:{ad:'Ece Demir',alt:'Hedef: Kondisyon · Seviye 3',harf:'E'},
  ana:{tip:'C',heroImg:fitImg.p5,heroEtiket:'BUGÜN',heroBaslik:'Üst vücut kuvvet · 32 dk',heroAlt:'Program: 6 haftada güçlen · Hafta 2, Gün 3',aramaYer:'Hareket, program, salon ara',
       halka:[['72','dk','bu hafta',.6],['3/4','gün','antrenman',.75],['1.840','kcal','yakılan',.5]],ray:'Yakınındaki salonlar',sekmeler:['Hareket','Salon','Antrenör']},
  liste1:{baslik:'Spor Salonları',etiket:'KEŞFET',img:fitImg.s4,sayac:[['312','salon'],['18','şehir'],['46','branş']],aramaYer:'Salon, branş veya semt ara',
    cip:[['Tümü','312'],['Fitness','148'],['Pilates','64'],['Yoga','52'],['Crossfit','31']],bulunan:'312 salon bulundu',eylem:['sparkle','Sana uygun salonu bul','6 soruda branş, saat ve bütçene göre'],
    oge:[
      {ad:'Kuvvet Atölyesi',kat:'Fitness',img:fitImg.s1,puan:'4,7',yer:'Kadıköy',fiyat:'₺1.450/ay',durum:'Açık',mesafe:'1,2 km'},
      {ad:'Nefes Pilates Stüdyo',kat:'Pilates',img:fitImg.s2,puan:'4,9',yer:'Moda',fiyat:'₺2.100/ay',durum:'Açık',mesafe:'2,0 km'},
      {ad:'Liman Crossfit Box',kat:'Crossfit',img:fitImg.s3,puan:'4,6',yer:'Üsküdar',fiyat:'₺1.800/ay',durum:'Kapalı',mesafe:'3,4 km'},
      {ad:'Ağaç Yoga Evi',kat:'Yoga',img:fitImg.s5,puan:'4,8',yer:'Bağdat Cd.',fiyat:'₺1.250/ay',durum:'Açık',mesafe:'4,1 km'}]},
  detay1:{etiket:'Fitness · Pilates · Yoga',ad:'Kuvvet Atölyesi Kadıköy',img:fitImg.s1,galeri:[fitImg.s1,fitImg.s6,fitImg.s4],kapsul:['★ 4,7 (318)','Kadıköy, İstanbul','1,2 km'],
    ozet:[['Puan','4,7'],['Üyelik','₺1.450/ay'],['Bugün','06:00–23:00']],sekme:['Genel','Dersler','Yorumlar','Adres & Saatler','Antrenörler'],
    ozellik:['Duş','Otopark','Kadınlara özel alan','Havlu','Sauna'],aciklama:'Serbest ağırlık alanı, 3 stüdyo ve fonksiyonel antrenman bölümü. İlk ders ücretsiz deneme olarak alınabilir.',
    saat:['Yarın 07:00','Yarın 18:30','Cmt 10:00','Cmt 12:00'],ikon:[['check','Gittim','112'],['message','Yorum','318'],['map','Harita','']],cta:'Deneme dersi al',ctaAlt:'Ücretsiz · 60 dk'},
  liste2:{baslik:'Antrenörler',etiket:'BİREBİR KOÇLUK',img:fitImg.p3,sayac:[['184','antrenör'],['22','uzmanlık'],['14','şehir']],aramaYer:'Antrenör adı veya uzmanlık ara',
    cip:[['Tümü','184'],['Kuvvet','58'],['Pilates','34'],['Koşu','21'],['Mobilite','19']],segment:['Uzmanlık','Görüşme','Şehir'],bulunan:'184 antrenör bulundu',eylem:['sparkle','Sana uygun antrenörü bul','3 soruda hedef, tempo ve bütçe'],
    oge:[
      {ad:'Kaan Yıldız',harf:'K',unvan:'Kuvvet antrenörü · 8 yıl',fiyat:'₺900',birim:'seans',cip:['Kuvvet','Kilo yönetimi','+2'],meta:'Online & Yüz yüze · Kadıköy',saat:'Yarın 08:00'},
      {ad:'Elif Aras',harf:'E',unvan:'Pilates eğitmeni · 6 yıl',fiyat:'₺750',birim:'seans',cip:['Reformer','Duruş'],meta:'Yüz yüze · Moda',saat:'Bugün 19:30'},
      {ad:'Mert Şahin',harf:'M',unvan:'Koşu koçu · 10 yıl',fiyat:'₺650',birim:'seans',cip:['Maraton','Mobilite','+1'],meta:'Online · Tüm Türkiye',saat:'Per 07:00'}]},
  detay2:{kapakImg:fitImg.p3,etiket:'Onaylı antrenör',baslik:'Kuvvet & Kilo yönetimi',alt:'Kadıköy · Online',
    hakkinda:'Başlangıç seviyesinden ileri seviyeye kuvvet antrenmanı ve beslenmeyle dengeli kilo yönetimi programları.',
    paket:[['Tek seans','1 × 60 dk','₺900',''],['Aylık koçluk','8 × 60 dk','₺6.400','En çok tercih'],['Online takip','4 hafta · mesaj','₺2.200','']],
    sekme:['Hakkında','Seanslar','Programları','Yorumlar'],gun:['Pzt 16','Sal 17','Çar 18','Per 19','Cum 20'],saat:['07:00','08:00','12:30','18:00','19:30','20:30']}
},
/* ───────────────────────── GASTRO ───────────────────────── */
gastro:{
  ad:'DadaGastro',renk:'#DC3D17',koyu:'#BA3413',derin:'#9C2B10',tint:'#FBE6E1',cizgi:'#F3CBBF',
  logo:V+'dadagastro-kelime.svg',oran:1721.825/348.042,amblem:'img/logo/dadagastro-amblem.svg',
  kolaj:gTarif.slice(0,14).concat(gTarif[0]),
  slogan:'Tabağındaki her şeyin tarifi.',
  modul:[['utensils','Tarifler'],['tv','Gastro TV'],['sparkle','Asistan'],['box','Dolabım'],['bulb','Püf Noktaları']],
  karsilama:{img:gTarif[3],baslik:'Bugün ne pişirsem derdi bitti.',metin:'Dünya mutfaklarından tarifler, şef videoları ve dolabındakiyle tarif öneren mutfak asistanı.',kanit:'12.400 tarif · 380 şef · 96 ülke mutfağı'},
  tercih:{img:gTarif[1],ad:'Mutfak',soru:'Hangi mutfakları seversin?',secenek:[['Anadolu',gTarif[0]],['Orta Doğu',gTarif[1]],['Asya',gTarif[2]],['Latin',gTarif[5]]],cip:['Gluten','Laktoz','Fıstık','Deniz ürünü']},
  izin:{img:gTarif[6],ik:'bell',baslik:'Tarif zamanı gelince haber verelim',metin:'Menülerindeki öğünleri, dolabında bitmek üzere olanları ve şeflerin yeni videolarını bildirelim.',madde:['Menü hatırlatıcıları','Bitecek ürün uyarıları','Takip ettiğin şefler']},
  tanitim:[[gTarif[0],'Ne pişirsem?','Dolabındaki malzemeleri seç, sana uygun tarifleri bulalım.'],[gTarif[3],'Gastro TV','Şeflerin adım adım video tarifleri ve kısa videolar.'],[gTarif[4],'Mutfak defterin','Kaydet, menü kur, alışveriş listeni otomatik oluştur.']],
  nav:[['home','Ana Sayfa'],['utensils','Tarifler'],['FAB','sparkle','Ne Pişirsem'],['tv','Gastro TV'],['user','Profil']],
  kisayol:[['utensils','Tariflerim'],['cart','Alışveriş'],['box','Kilerim'],['bookmark','Kaydettiklerim']],
  menu:[['home','Ana Sayfa'],['utensils','Tarifler'],['tv','Gastro TV',['Bölümler','Seriler','Şefler','Kısa videolar']],['sparkle','Mutfak Asistanı'],['bulb','Püf Noktaları'],['book','Mutfak Sırları']],
  vurgu:[['plus','Tarif ekle'],['bulb','Püf noktası ekle']],
  uye:{ad:'Ece Demir',alt:'Seviye 4 · Ev şefi',harf:'E'},
  ana:{tip:'A',heroImg:gTarif[0],heroEtiket:'45 DK',heroBaslik:'Abdigor Köftesi',heroAlt:'Ağrı usulü dövülmüş kuzu köftesi · Şef Deniz Karaca',aramaYer:'Tarif, malzeme veya şef ara',
       halka:[['3','öğün','bu hafta planlı',.6],['12','tarif','kaydedilen',.4],['2','ürün','bitmek üzere',.2]],ray:'En son eklenen tarifler',sekmeler:['Tarif','Malzeme','Şef']},
  liste1:{baslik:'Tarifler',etiket:'MUTFAK',img:gTarif[2],sayac:[['12.400','tarif'],['96','mutfak'],['380','şef']],aramaYer:'Tarif veya malzeme ara',
    cip:[['Tümü','12.4B'],['Ana yemek','4.1B'],['Meze','1.2B'],['Tatlı','2.0B'],['Hamur işi','1.6B']],bulunan:'12.400 tarif bulundu',eylem:['sparkle','Dolabındakiyle tarif bul','Malzemeleri seç, eşleşen tarifleri gösterelim'],
    oge:[
      {ad:'Abdigor Köftesi',kat:'Ana yemek',img:gTarif[0],puan:'4,8',yer:'Anadolu',fiyat:'45 dk',durum:'Orta'},
      {ad:'Abugannus',kat:'Meze',img:gTarif[1],puan:'4,7',yer:'Hatay',fiyat:'30 dk',durum:'Kolay'},
      {ad:'Shami Kebap',kat:'Ana yemek',img:gTarif[2],puan:'4,6',yer:'Pakistan',fiyat:'50 dk',durum:'Orta'},
      {ad:'Waakye',kat:'Ana yemek',img:gTarif[3],puan:'4,5',yer:'Gana',fiyat:'70 dk',durum:'Orta'}]},
  detay1:{etiket:'Ana yemek · Anadolu',ad:'Abdigor Köftesi',img:gTarif[0],galeri:[gTarif[0],gTarif[2],gTarif[1]],kapsul:['★ 4,8 (214)','45 dk','4 kişilik'],
    ozet:[['Süre','45 dk'],['Zorluk','Orta'],['Porsiyon','4']],sekme:['Malzemeler','Hazırlanış','Yorumlar'],
    ozellik:['Glutensiz','Yüksek protein','Fırınsız','Bayram sofrası'],aciklama:'Kuzu eti tokmakla dövülerek yoğrulur; Ağrı mutfağının bayram sofralarından, sade ve yoğun lezzetli bir köfte.',
    saat:['Bu akşam','Yarın öğle','Cmt akşam','Pzr kahvaltı'],ikon:[['check','Yaptım','1,2B'],['clap','Alkış','860'],['message','Yorum','214']],cta:'Pişirmeye başla',ctaAlt:'Adım adım · 8 adım'},
  liste2:{baslik:'Şefler & Yazarlar',etiket:'TOPLULUK',img:gTarif[4],sayac:[['380','şef'],['1.120','yazar'],['96','mutfak']],aramaYer:'Şef veya yazar ara',
    cip:[['Tümü','1,5B'],['Şef','380'],['Ev şefi','820'],['Pastacı','140'],['Yazar','300']],segment:['Mutfak','Uzmanlık','Şehir'],bulunan:'1.500 şef ve yazar',eylem:['sparkle','Sana uygun şefi bul','Sevdiğin mutfaklara göre öneri'],
    oge:[
      {ad:'Şef Deniz Karaca',harf:'D',unvan:'Anadolu mutfağı · 14 yıl',fiyat:'₺1.200',birim:'atölye',cip:['Et','Ocakbaşı','+3'],meta:'Canlı & Video · İstanbul',saat:'Cmt 14:00'},
      {ad:'Selin Ateş',harf:'S',unvan:'Pastacı şef · 9 yıl',fiyat:'₺950',birim:'atölye',cip:['Ekşi maya','Tatlı'],meta:'Video · İzmir',saat:'Paz 11:00'},
      {ad:'Bora Uçar',harf:'B',unvan:'Asya mutfağı · 7 yıl',fiyat:'₺1.050',birim:'atölye',cip:['Wok','Fermente','+1'],meta:'Canlı · Ankara',saat:'Cum 19:00'}]},
  detay2:{kapakImg:gTarif[2],etiket:'Şef',baslik:'Anadolu mutfağı & ocakbaşı',alt:'İstanbul · Canlı atölye',
    hakkinda:'Doğu Anadolu’nun et yemeklerini ev mutfağına uyarlayan tarifler, canlı atölyeler ve Gastro TV serileri.',
    paket:[['Canlı atölye','1 × 2 saat','₺1.200',''],['Köfte serisi','4 bölüm · video','₺480','En çok tercih'],['Özel menü danışma','1 × 45 dk','₺900','']],
    sekme:['Tarifleri','Videoları','Atölyeler','Yorumlar'],gun:['Cmt 21','Paz 22','Sal 24','Per 26','Cmt 28'],saat:['11:00','14:00','17:00','19:00','20:30','21:30']}
},
/* ───────────────────────── GOURMET ───────────────────────── */
gourmet:{
  ad:'DadaGourmet',konum:true,renk:'#742982',koyu:'#742982',derin:'#5F226B',tint:'#ECE2EE',cizgi:'#DCC8E0',
  logo:V+'dadagourmet-kelime.svg',oran:1982.461/348.812,amblem:'img/logo/dadagourmet-amblem.svg',
  kolaj:gmKolaj,
  slogan:'Şehrin lezzet haritası.',
  modul:[['pin','Mekânlar'],['route','Dada Route'],['ticket','Etkinlik'],['utensils','Lezzetler'],['user','Profilim']],
  karsilama:{img:GM('karsilama-mekanlar'),baslik:'Bu akşam nereye gidiyoruz?',metin:'Editörlerin seçtiği mekânlar, lezzet rotaları ve şehrin gurme etkinlikleri.',kanit:'8.600 mekân · 42 şehir · 1.300 rota'},
  tercih:{img:GM('tercih-mutfak'),ad:'Mutfak',soru:'Hangi mutfaklar sofrana yakın?',secenek:[['Meyhane',gmKolaj[2]],['Ocakbaşı',gmKolaj[5]],['Deniz ürünü',gmKolaj[8]],['Kahvaltı',gmKolaj[11]]],cip:['Vejetaryen','Glutensiz','Helal','Çocuk dostu']},
  izin:{img:GM('izin-bildirim'),ik:'bell',baslik:'Rezervasyonun yaklaşınca haber verelim',metin:'Rezervasyon onayları, rotandaki duraklar ve sevdiğin mekânların etkinlikleri.',madde:['Rezervasyon onayı ve hatırlatma','Rota durak uyarıları','Favori mekân etkinlikleri']},
  tanitim:[[GM('karsilama-mekanlar'),'Mekânları keşfet','Editör notları, gerçek puanlar ve filtrelerle doğru masa.'],[GM('sokak-dikey'),'Dada Route','Bir semti lezzet durakları üzerinden yürüyerek keşfet.'],[GM('karsilama-etkinlik'),'Etkinlik ve lezzet','Tadımlar, festivaller ve şef geceleri tek takvimde.']],
  nav:[['compass','Keşfet'],['pin','Mekân Bul'],['FAB','route','Dada Route'],['ticket','Etkinlikler'],['user','Profilim']],
  kisayol:[['route','Rotalarım'],['calendar','Rezervasyonlarım'],['heart','Favorilerim'],['star','Dada Puan']],
  menu:[['compass','Ana Sayfa'],['pin','Mekânlar',['Tüm mekânlar','Mekân Bul','Şehir rehberleri']],['route','Dada Route'],['ticket','Etkinlikler'],['utensils','Gurme Lezzetler'],['book','Rehberler']],
  vurgu:[['plus','Mekân öner · +50'],['pin','İşletmeni ekle']],
  uye:{ad:'Ece Demir',alt:'Gurme · 1.240 Dada Puan',harf:'E'},
  ana:{tip:'B',heroImg:GM('sokak-dikey'),heroEtiket:'EDİTÖRÜN SEÇİMİ',heroBaslik:'Karaköy’de bir akşam rotası',heroAlt:'5 durak · 2,4 km · meze, balık, tatlı',aramaYer:'Mekân, mutfak veya semt',
       halka:[['2','rezervasyon','bu hafta',.4],['5','durak','rotanda',.7],['1.240','puan','Dada Puan',.6]],ray:'Yakınındaki mekânlar',sekmeler:['Mekân Ara','Etkinlik']},
  liste1:{baslik:'Mekânlar',etiket:'KEŞFET',img:GM('tabak'),sayac:[['8.600','mekân'],['42','şehir'],['1.300','rotada']],aramaYer:'Mekân, mutfak veya semt ara',
    cip:[['Tümü','8.6B'],['Meyhane','920'],['Ocakbaşı','610'],['Balık','480'],['Kahvaltı','1.1B']],bulunan:'8.600 mekân bulundu',eylem:['sparkle','Mekân Bul','4 soruda vesile, bütçe ve ortama göre'],
    oge:[
      {ad:'Kıyı Meyhane',kat:'Meyhane',img:gmKolaj[2],puan:'4,7',yer:'Karaköy',fiyat:'₺₺₺',durum:'Açık',mesafe:'0,8 km'},
      {ad:'Asma Altı Ocakbaşı',kat:'Ocakbaşı',img:gmKolaj[5],puan:'4,6',yer:'Kadıköy',fiyat:'₺₺',durum:'Açık',mesafe:'2,1 km'},
      {ad:'Mavi Kapı Bistro',kat:'Bistro',img:gmKolaj[8],puan:'4,5',yer:'Cihangir',fiyat:'₺₺₺',durum:'Kapalı',mesafe:'1,4 km'},
      {ad:'Sabah Bahçesi',kat:'Kahvaltı',img:gmKolaj[11],puan:'4,8',yer:'Beykoz',fiyat:'₺₺',durum:'Açık',mesafe:'9,6 km'}]},
  detay1:{etiket:'Meyhane · Ege mutfağı',ad:'Kıyı Meyhane',img:gmKolaj[2],galeri:[gmKolaj[2],gmKolaj[3],gmKolaj[4]],kapsul:['★ 4,7 (526)','Karaköy, İstanbul','Rotada'],
    ozet:[['Puan','4,7'],['Fiyat','₺₺₺'],['Bugün','Açık · 01:00']],sekme:['Genel Bakış','Ne Yenir?','Menü','Yorumlar','Adres'],
    ozellik:['Deniz manzarası','Canlı fasıl','Rezervasyon','Teras','Vale'],aciklama:'Mevsim mezeleri ve günün balığıyla Karaköy rıhtımında klasik bir meyhane. Hafta sonu fasıl akşamları için erken rezervasyon önerilir.',
    saat:['Bu akşam 19:30','Bu akşam 21:00','Yarın 20:00','Cmt 19:00'],ikon:[['check','Gittim','2,1B'],['message','Yorum','526'],['map','Harita','']],cta:'Rezervasyon',ctaAlt:'2 kişi · bu akşam'},
  liste2:{baslik:'Lezzet Rehberleri',etiket:'REHBERLİ ROTA',img:GM('sokak-dikey'),sayac:[['96','rehber'],['42','şehir'],['310','rota']],aramaYer:'Rehber, semt veya rota ara',
    cip:[['Tümü','96'],['Sokak lezzeti','31'],['Meyhane','18'],['Kahve','14'],['Tatlı','12']],segment:['Tema','Dil','Şehir'],bulunan:'96 rehber bulundu',eylem:['sparkle','Sana uygun rehberi bul','Tema, dil ve bütçene göre'],
    oge:[
      {ad:'Can Özkan',harf:'C',unvan:'Sokak lezzetleri rehberi · 6 yıl',fiyat:'₺1.100',birim:'kişi',cip:['Kadıköy','Balat','+2'],meta:'TR · EN · İstanbul',saat:'Cmt 11:00'},
      {ad:'Lale Er',harf:'L',unvan:'Meyhane kültürü · 11 yıl',fiyat:'₺1.600',birim:'kişi',cip:['Beyoğlu','Rakı tadımı'],meta:'TR · İstanbul',saat:'Cum 19:30'},
      {ad:'Ozan Kılıç',harf:'O',unvan:'Kahve & fırın rotası · 4 yıl',fiyat:'₺850',birim:'kişi',cip:['Karaköy','Moda','+1'],meta:'TR · EN · İzmir',saat:'Paz 10:00'}]},
  detay2:{kapakImg:GM('sokak-dikey'),etiket:'Lezzet rehberi',baslik:'Sokak lezzetleri & semt rotaları',alt:'İstanbul · TR / EN',
    hakkinda:'Kadıköy, Balat ve Karaköy’de esnafla tanıştıran, 3 saatlik yürüyüşlü lezzet rotaları.',
    paket:[['Kadıköy çarşı rotası','3 saat · 7 durak','₺1.100',''],['Balat sabah rotası','2,5 saat · 6 durak','₺950','En çok tercih'],['Özel grup','4 saat · 8 kişiye kadar','₺7.200','']],
    sekme:['Hakkında','Rotaları','Yorumlar','Sorular'],gun:['Cum 20','Cmt 21','Paz 22','Sal 24','Cmt 28'],saat:['10:00','11:00','13:30','16:00','18:00','19:30']}
},
/* ───────────────────────── DİYET ───────────────────────── */
diyet:{
  ad:'DadaDiyet',renk:'#009A44',koyu:'#007E38',derin:'#00602B',tint:'#E3F4EA',cizgi:'#BAE4CC',
  logo:V+'dadadiet-kelime.svg',oran:1374.988/290.422,amblem:'img/logo/dadadiet-amblem.svg',
  kolaj:[dImg[0],dImg[5],dImg[3],dImg[1],dImg[6],dImg[4],dImg[7],dImg[14],dImg[8],dImg[15],dImg[9],dImg[10],dImg[16],dImg[11],dImg[12]],
  slogan:'Dengeli beslenmenin günlük rehberi.',
  modul:[['sun','Bugün'],['clock','Oruç'],['camera','Ne Yedim?'],['leaf','Programlar'],['user','Uzmanlar']],
  karsilama:{img:dImg[0],baslik:'Tabağını dengele, gününü planla.',metin:'Kalori ve makro takibi, aralıklı oruç, programlar ve diyetisyeninle birebir çalışma.',kanit:'48.000 besin · 120 program · 640 diyetisyen'},
  tercih:{img:dImg[3],ad:'Hedef',soru:'Hedefin ne?',secenek:[['Kilo vermek',dImg[8]],['Dengeli beslenmek',dImg[5]],['Kas kazanmak',dImg[7]],['Kan şekeri dengesi',dImg[11]]],cip:['Gluten','Laktoz','Fıstık','Yumurta']},
  izin:{img:dImg[13],ik:'bell',baslik:'Öğün ve su vaktini hatırlatalım',metin:'Öğün saatlerin, oruç pencerelerin ve diyetisyeninin mesajları için bildirim.',madde:['Öğün ve su hatırlatıcıları','Oruç başlangıç/bitiş','Diyetisyen mesajları']},
  tanitim:[[dImg[4],'Ne yedim?','Tabağının fotoğrafını çek, kalori ve makroyu hesaplayalım.'],[dImg[13],'Ritmini kur','Aralıklı oruç ve su takibi tek ekranda.'],[dImg[2],'Diyetisyenin yanında','Onaylı diyetisyenlerle online veya yüz yüze çalış.']],
  nav:[['sun','Bugün'],['clock','Oruç'],['FAB','camera','Ne Yedim?'],['leaf','Akıllı Tabak'],['user','Profil']],
  kisayol:[['leaf','Beslenme planı'],['heart','Sağlık dosyası'],['cart','Alışveriş listesi'],['bookmark','Kaydedilenler']],
  menu:[['home','Ana Sayfa'],['sparkle','Araçlar',['Bana uygun','Hesaplayıcılar','Testler','Oruç']],['leaf','Beslenme'],['calendar','Programlar'],['user','Uzmanlar'],['star','Pro']],
  vurgu:[['plus','Diyetisyen ol']],
  uye:{ad:'Ece Demir',alt:'Hedef: −4 kg · 2. hafta',harf:'E'},
  ana:{tip:'C',heroImg:dImg[1],heroEtiket:'BUGÜN',heroBaslik:'1.240 / 1.650 kcal',heroAlt:'Kalan 410 kcal · 3 öğün kaydedildi',aramaYer:'Besin, tarif veya program ara',
       halka:[['1.240','kcal','alınan',.75],['68','g','protein',.6],['1,6','L','su',.55]],ray:'Sana uygun programlar',sekmeler:['Besin','Program','Uzman']},
  liste1:{baslik:'Programlar',etiket:'BESLENME',img:dImg[5],sayac:[['120','program'],['14','hedef'],['5','süre']],aramaYer:'Program ara',
    cip:[['Tümü','120'],['Kilo','34'],['Akdeniz','12'],['Protein','16'],['Vegan','9']],bulunan:'120 program bulundu',eylem:['sparkle','Sana uygun programı bul','4 soruda hedef ve tempo'],
    oge:[
      {ad:'Akdeniz tipi beslenme',kat:'Dengeli',img:dImg[5],puan:'4,8',yer:'4 hafta',fiyat:'1.700 kcal',durum:'Kolay'},
      {ad:'Yüksek protein',kat:'Kas',img:dImg[10],puan:'4,6',yer:'6 hafta',fiyat:'2.100 kcal',durum:'Orta'},
      {ad:'Kan şekeri dengesi',kat:'Sağlık',img:dImg[11],puan:'4,7',yer:'8 hafta',fiyat:'1.600 kcal',durum:'Orta'},
      {ad:'Bitkisel 21 gün',kat:'Vegan',img:dImg[12],puan:'4,5',yer:'3 hafta',fiyat:'1.800 kcal',durum:'Kolay'}]},
  detay1:{etiket:'Program · Dengeli',ad:'Akdeniz tipi beslenme',img:dImg[5],galeri:[dImg[5],dImg[14],dImg[1]],kapsul:['★ 4,8 (1,1B)','4 hafta','1.700 kcal'],
    ozet:[['Süre','4 hafta'],['Öğün','5 / gün'],['Kalori','1.700']],sekme:['Özet','Gün 1','Gün 2','Gün 3','Alışveriş'],
    ozellik:['Zeytinyağlı','Balık 2×','Glutensiz seçenek','Hazırlık 20 dk'],aciklama:'Sebze, bakliyat, balık ve zeytinyağı ağırlıklı; uzun vadede sürdürülebilir, dengeli bir beslenme düzeni.',
    saat:['Pazartesi başla','Bugün başla','Takvime ekle','Diyetisyene sor'],ikon:[['bookmark','Kaydet','3,4B'],['share','Paylaş',''],['message','Yorum','1,1B']],cta:'Programa başla',ctaAlt:'Ücretsiz · 4 hafta'},
  liste2:{baslik:'Diyetisyenler',etiket:'UZMANLAR',img:dImg[2],sayac:[['640','uzman'],['18','uzmanlık'],['52','şehir']],aramaYer:'Diyetisyen adı veya uzmanlık ara',
    cip:[['Tümü','640'],['Kilo yönetimi','310'],['PCOS','88'],['Sporcu','64'],['Çocuk','52']],segment:['Uzmanlık','Görüşme','Şehir'],bulunan:'640 uzman bulundu',eylem:['sparkle','Sana uygun diyetisyeni bul','3 soruda hedef, görüşme türü ve bütçe'],
    oge:[
      {ad:'Uzm. Dyt. Nehir Tunalı',harf:'N',unvan:'Uzman Diyetisyen · 7 yıl',fiyat:'₺1.100',birim:'seans',cip:['PCOS','Kilo yönetimi'],meta:'Online & Yüz yüze · Ankara',saat:'Yarın 10:00'},
      {ad:'Dyt. Arda Gül',harf:'A',unvan:'Sporcu beslenmesi · 5 yıl',fiyat:'₺950',birim:'seans',cip:['Sporcu','Kas','+1'],meta:'Online · İstanbul',saat:'Bugün 18:00'},
      {ad:'Dyt. Zeynep Kurt',harf:'Z',unvan:'Çocuk beslenmesi · 9 yıl',fiyat:'₺1.250',birim:'seans',cip:['Çocuk','Alerji'],meta:'Yüz yüze · İzmir',saat:'Per 14:30'}]},
  detay2:{kapakImg:dImg[2],etiket:'Uzman Diyetisyen',baslik:'Hormonal denge & PCOS',alt:'Ankara · Online & Yüz yüze',
    hakkinda:'Hormonal Denge & PCOS ve Kilo Yönetimi alanlarında çalışıyor. Ankara’da online ve yüz yüze görüşme yapıyor.',
    paket:[['Tek görüşme','1 × 45 dk','₺1.100',''],['Aylık takip','4 × 45 dk + mesaj','₺3.900','En çok tercih'],['3 aylık program','12 × 45 dk','₺10.500','']],
    sekme:['Hakkında','Paketler','Takvim','Yorumlar'],gun:['Pzt 16','Sal 17','Çar 18','Per 19','Cum 20'],saat:['09:00','10:00','11:30','14:00','15:30','17:00']}
}};
window.DADA_SIRA=['fit','gastro','gourmet','diyet'];
})();
