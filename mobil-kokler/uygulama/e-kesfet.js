/* DadaFit uygulaması · Keşfet: salonlar, antrenörler, etkinlikler, rotalar, Şehir Ligi.
   Liste ve detaylar onaylı köklerden (kok.js: liste1, liste2, detay1, detay2) basılır; kök işaretlemesi değişmez,
   üstüne yalnız dokunuş bağlanır. Etkinlik ve rota aynı köklere kendi verisini verir. Ön ek: kf- */
(function(){
const {fa,bg,d,bas,satir,liste,ik,kf,av,cubuk,fk,yat,cift,etiket,btn,ikili,seg,girdi,anahtar,secenek,bilgi,M,B,R,SEANS,HR,SALON,ANT,ARKADAS,OLCU,UYE,BUGUN,al,koy}=DF;
const KOK=window.DADA_KOK.K;
const F=id=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop`;
const P={galata:F('1524231757912-21f4fe3a7200'),yaris:F('1452626038306-9aae5e071dd3'),bisiklet:F('1541625602330-2277a4c46182'),dag:F('1464822759023-fed622ff2c3b'),doga:F('1551632811-561732d1e306'),boks:F('1549719386-74dfcbf7dbed'),yolbisiklet:F('1534787238916-9ba6764efd4f'),gunbatimi:F('1513593771513-7b58b6c4af38')};
const q=(e,s)=>e.querySelector(s), qa=(e,s)=>[...e.querySelectorAll(s)];
const say=n=>String(n).replace('.',','), sayi=s=>parseFloat(String(s).replace('.','').replace(',','.'));
const kucuk=s=>s.toLocaleLowerCase('tr');
const slug=s=>kucuk(s).replace(/[ıİ]/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const bul=(l,s)=>l.find(x=>x.s===s)||l[0], bol=p=>(p||'').split('/');

/* ═════════ VERİ (örnek) ═════════ */
const GUN=[['Cum',6,'Cuma'],['Cmt',7,'Cumartesi'],['Paz',8,'Pazar'],['Pzt',9,'Pazartesi'],['Sal',10,'Salı'],['Çar',11,'Çarşamba'],['Per',12,'Perşembe']].map((x,i)=>({g:x[0],n:x[1],uz:`${x[2]} ${x[1]} Kasım`,kisa:i?`${x[2]} ${x[1]} Kasım`:'Bugün'}));
const SX=[
 {eb:'FITNESS · PİLATES',sehir:'İstanbul',adres:'Örnek Sokak No: 12, Kadıköy',yorum:318,kap:'23.00’e kadar',is:[['Hafta içi','07.00 – 23.00'],['Cumartesi','09.00 – 21.00'],['Pazar','09.00 – 18.00']],amac:['Kuvvet','Grup dersi','Havuz'],
  alet:['Dambıl, 2 – 40 kg','Bench','Kablo makinesi','Paralel bar','Kettlebell','Squat kafesi'],var:['dambil','bench','kablo','bar'],dr:R.antrenor,
  ders:[['Tanışma antrenmanı','Her gün','45 dk','Herkese uygun'],['Pilates Mat','Pzt, Çar, Cum','10.00','Başlangıç'],['Fonksiyonel Antrenman','Sal, Per','19.00','Orta'],['Yoga Akış','Cumartesi','11.00','Her seviye']],
  yor:[['Ece Arslan',5,'Akşam 8’den sonra rahatlıyor, bench için sıra beklemedim.','E'],['Onur T.',4,'Dambıllar 40 kiloya kadar var. Duşlar temiz, soyunma odası biraz dar.','O'],['Burcu K.',5,'İlk gün ekip bütün makineleri tek tek gösterdi.','B']]},
 {eb:'PİLATES',sehir:'İstanbul',adres:'Örnek Cadde No: 4, Moda',yorum:142,kap:'21.00’e kadar',is:[['Hafta içi','08.00 – 21.00'],['Cumartesi','09.00 – 17.00'],['Pazar','Kapalı']],amac:['Grup dersi'],
  alet:['Reformer','Mat','Direnç bandı','Pilates topu'],var:['mat','reformer'],dr:R.pilates,cip:[['fa-shower','Duş'],['fa-mug-hot','Kafe'],['fa-people-group','8 kişilik ders']],metin:'Küçük gruplarla mat ve aletli pilates dersleri veren stüdyo.',
  ders:[['Tanışma dersi','Her gün','50 dk','Herkese uygun'],['Reformer Temel','Pzt, Çar','18.00','Başlangıç'],['Mat Pilates','Sal, Per','19.15','Her seviye']],
  yor:[['Selin Ak',5,'Sekiz kişiyi geçmiyorlar, herkesin duruşuna bakılıyor.','S'],['Pelin D.',5,'Reformer dersleri hızlı doluyor, iki gün önceden bak.','P']]},
 {eb:'YÜZME',sehir:'İstanbul',adres:'Örnek Bulvar No: 88, Kartal',yorum:96,kap:'Yarın 07.30’da açılır',is:[['Hafta içi','06.30 – 16.30'],['Cumartesi','07.30 – 20.00'],['Pazar','07.30 – 18.00']],amac:['Havuz'],
  alet:['Yarı olimpik havuz','6 kulvar','Yüzme tahtası','Palet'],var:[],dr:R.havuz,cip:[['fa-person-swimming','25 m havuz'],['fa-shower','Duş'],['fa-square-parking','Otopark']],metin:'Yarı olimpik kapalı havuz. Yetişkin kursları ve serbest kulvar saatleri var.',
  ders:[['Serbest kulvar denemesi','Her gün','45 dk','Yüzme bilenler'],['Yetişkin Yüzme','Cmt, Paz','10.00','Başlangıç']],
  yor:[['Mert Kaya',4,'Kulvarlar geniş. Soyunma odası hafta sonu kalabalık.','M'],['Ali R.',5,'Sabah 07.30’da havuz neredeyse boş.','A']]},
 {eb:'BOKS',sehir:'İstanbul',adres:'Örnek Sokak No: 31, Şişli',yorum:207,kap:'Yarın 10.00’da açılır',is:[['Hafta içi','12.00 – 16.00'],['Cumartesi','10.00 – 20.00'],['Pazar','10.00 – 16.00']],amac:['Grup dersi'],
  alet:['Ring','Kum torbası','İp','Kettlebell'],var:['kettlebell'],dr:P.boks,cip:[['fa-shower','Duş'],['fa-hand-fist','Eldiven verilir'],['fa-lock','Dolap']],metin:'Boks ve kondisyon dersleri tek salonda. İlk derste eldiven salondan.',
  ders:[['Boks tanışma dersi','Cmt, Paz','60 dk','Herkese uygun'],['Kondisyon','Hafta içi','13.00','Orta']],
  yor:[['Kaan S.',5,'İlk ders tamamen teknik, kimse seni ringe itmiyor.','K']]},
 {eb:'YOGA',sehir:'Ankara',adres:'Örnek Cadde No: 7, Çankaya',yorum:88,kap:'21.30’a kadar',is:[['Hafta içi','07.30 – 21.30'],['Cumartesi','08.00 – 18.00'],['Pazar','09.00 – 15.00']],amac:['Grup dersi'],
  alet:['Mat','Blok','Kemer','Bolster'],var:['mat'],dr:R.mat,cip:[['fa-mug-hot','Çay köşesi'],['fa-shower','Duş']],metin:'Her seviyeye açık yoga akışları ve nefes çalışmaları.',
  ders:[['Tanışma dersi','Her gün','60 dk','Herkese uygun'],['Sabah Akışı','Hafta içi','08.00','Her seviye']],
  yor:[['Derya N.',5,'Sabah dersi sessiz ve sakin.','D']]},
 {eb:'FONKSİYONEL',sehir:'İzmir',adres:'Örnek Sokak No: 19, Bornova',yorum:73,kap:'22.00’ye kadar',is:[['Hafta içi','07.00 – 22.00'],['Cumartesi','09.00 – 19.00'],['Pazar','Kapalı']],amac:['Kuvvet','Grup dersi'],
  alet:['Halter','Kettlebell','Kürek ergometresi','Barfiks demiri'],var:['kettlebell','bar'],dr:R.kettlebell,cip:[['fa-square-parking','Otopark'],['fa-shower','Duş']],metin:'Antrenör eşliğinde grup antrenmanları yapılan fonksiyonel alan.',
  ders:[['Tanışma antrenmanı','Her gün','60 dk','Herkese uygun'],['Günün Antrenmanı','Hafta içi','20.00','Orta']],
  yor:[['Emir U.',4,'Tempo yüksek, ilk hafta hafif başla.','E']]}];
const SL=SALON.map((x,i)=>Object.assign({s:slug(x.ad)},x,SX[i])), S0=SL[0];
S0.cip=M.detay1.cip;S0.metin=M.detay1.metin;
/* Salon Uyarlayıcı: bugünkü seansın her hareketi için, salondaki ekipmana göre ilk uyan karşılık */
const UYAR={'dambil-kurek':[['dambil'],['kettlebell','Kettlebell Kürek Çekme','3 × 12 · 16 kg'],['reformer','Reformer Kürek','3 × 12 · 2 yay'],['','Bantla Kürek Çekme','3 × 15 · orta bant']],
  bench:[['bench'],['reformer','Reformer Göğüs İtiş','4 × 10 · 2 yay'],['','Tempolu Şınav','4 × 8 · vücut ağırlığı']],
  'dambil-omuz-press':[['dambil'],['kettlebell','Kettlebell Omuz Press','3 × 10 · 12 kg'],['','Pike Şınav','3 × 8 · vücut ağırlığı']],
  'bant-cekme':[['kablo','Kabloyla Göğse Çekme','3 × 12 · 35 kg'],['bar','Bant Destekli Barfiks','3 × 8 · orta bant'],['']],
  'dambil-biceps':[['dambil'],['kettlebell','Kettlebell Biceps Curl','3 × 10 · 12 kg'],['','Bantla Biceps Curl','3 × 15 · orta bant']],
  sinav:[['bar','Paralel Bar İtiş','2 × 8 · vücut ağırlığı'],['']]};
const uyarla=s=>SEANS.map(h=>{const y=(UYAR[h[0]]||[['']]).find(a=>!a[0]||s.var.includes(a[0]));return {ad:h[1],olc:`${h[2]} · ${kucuk(h[3])}`,yeni:y[1],yolc:y[2]};});

const AX=[{sehir:'İstanbul',puan:'4,9',yor:126,yer:'Kuvvet Atölyesi, Kadıköy',salon:'kuvvet-atolyesi',tip:['Salonda','Online'],hedef:['guc','kilo','mob','basla'],sev:['yeni','orta','ileri'],zaman:['aksam','sabah'],pazar:0,saat:['09.00','10.30','12.00','17.00','18.00','19.00','20.00'],prog:[['guc-temeli','12 Hafta Güç Temeli','Haftada 4 gün · orta seviye',R.plaka]],belge:['Spor bilimleri, lisans','Kişisel antrenörlük, 4. seviye','İlk yardım'],
   dy:[['Derya K.',5,'Kürek çekişimi baştan öğrendim, her derste formuma bakılıyor.','D'],['Hakan Y.',5,'Planı iş saatlerime göre kurdu.','H']]},
  {sehir:'İzmir',puan:'4,7',yor:53,yer:'Online, görüntülü',tip:['Online'],hedef:['kosu','kilo','basla'],sev:['yeni','orta'],zaman:['sabah','aksam'],pazar:1,saat:['06.30','08.00','09.30','11.00','18.30','20.00'],eb:'Koşu',alt:'Dayanıklılık',hak:'<b>Zeynep Arı</b>, ilk 5 kilometresini koşmak isteyenlerle ve yarışa hazırlananlarla çalışıyor. Dersler online; tempo planını koşu verine göre haftalık yeniliyor.',den:'6 yıl',prog:[['ilk-10k','Koşuya Hazırlık 12 Hafta','Haftada 3 koşu · başlangıç',R.yol]],belge:['Spor bilimleri, lisans','Koşu antrenörlüğü, 2. seviye'],
   dy:[['Selma G.',5,'Sekiz haftada ilk 10 kilometremi koştum.','S']]},
  {sehir:'Ankara',puan:'4,8',yor:98,yer:'Nefes Yoga Evi yanı, Çankaya',tip:['Salonda'],hedef:['guc','kosu','kilo'],sev:['orta','ileri'],zaman:['aksam'],pazar:0,saat:['08.00','10.00','13.00','17.30','19.00'],eb:'Kondisyon',alt:'Kuvvet',hak:'<b>Burak Demir</b>, kondisyon ve kuvveti aynı planda çalıştırıyor. Dersler Ankara’da, salonda birebir.',den:'8 yıl',prog:[],belge:['Spor bilimleri, lisans','Kuvvet ve kondisyon uzmanlığı'],
   dy:[['Ozan P.',5,'Tempo yüksek ama her hafta ölçerek ilerliyoruz.','O']]}];
AX[2].yer='Çankaya’da anlaşmalı salon';
const AL=ANT.map((x,i)=>Object.assign({s:slug(x.ad),tl:sayi(x.fiyat)},x,AX[i])), A0=AL[0];
const tl=n=>n?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' TL':'Ücretsiz';
const PAKET=a=>[['tanisma','Tanışma görüşmesi','15 dk · görüntülü',0],['tek','Tek ders','60 dk',a.tl],['4','4 derslik paket',`Ders başına ${tl(a.tl-50)}`,(a.tl-50)*4],['12','12 derslik paket',`Ders başına ${tl(a.tl-100)}`,(a.tl-100)*12]];
const TOPLAM=12, dersler=()=>al('kf-dersler',[{gun:4,saat:'18.00',ad:'Kuvvet dersi',yer:'Kuvvet Atölyesi',onay:1,ilk:1}]);
const kalan=()=>8-dersler().filter(x=>x.paket&&(!x.a||x.a===A0.s)).length;

const EL=[
 {s:'moda-sahil-kosusu',ad:'Moda Sahil Koşusu',et:'KOŞU',r:R.kosucular,t:'7 Kasım',uz:'Cumartesi 7 Kasım',n:7,saat:'08.30',sure:'1 saat',sehir:'İstanbul',semt:'Kadıköy',yer:'Moda İskelesi önü',tl:0,kisi:28,kon:40,amac:['Bu hafta sonu','Ücretsiz'],rota:'sahil',kim:['mert'],
  cip:[['fa-route','5,5 km'],['fa-people-group','Her seviye'],['fa-camera','Fotoğraf çekilir']],metin:'Üç tempo grubuyla sahilde sohbet koşusu. Kendi hızına uyan gruba katıl.',prog:[['08.15','Toplanma ve ısınma'],['08.30','Üç grup hâlinde çıkış'],['09.15','Dönüş ve esneme'],['09.30','İskelede kahve']],getir:'Koşu ayakkabısı, su ve ince bir yağmurluk.'},
 {s:'sahilde-sabah-yogasi',ad:'Sahilde Sabah Yogası',et:'YOGA',r:R.sahilSabah,t:'8 Kasım',uz:'Pazar 8 Kasım',n:8,saat:'09.00',sure:'1 saat',sehir:'İstanbul',semt:'Caddebostan',yer:'Caddebostan plajı, çim alan',tl:0,kisi:17,kon:30,amac:['Bu hafta sonu','Ücretsiz'],kim:['selin'],
  cip:[['fa-seedling','Başlangıç'],['fa-umbrella-beach','Açık hava'],['fa-children','Aileye uygun']],metin:'Deniz kenarında yavaş tempolu açılış dersi. Yağmurda ertelenir.',prog:[['08.50','Yerleşme'],['09.00','Nefes ve açılış'],['09.15','Yoga akışı'],['09.50','Dinlenme']],getir:'Mat, havlu ve su.'},
 {s:'squat-form-atolyesi',ad:'Squat Form Atölyesi',et:'ATÖLYE',r:R.halter,t:'12 Kasım',uz:'Perşembe 12 Kasım',n:12,saat:'19.00',sure:'1,5 saat',sehir:'İstanbul',semt:'Kadıköy',yer:'Kuvvet Atölyesi',tl:250,kisi:9,kon:12,amac:['Gelecek hafta'],kim:['ece'],
  cip:[['fa-user-group','12 kişilik'],['fa-video','Form videosu'],['fa-dumbbell','Ekipman dahil']],metin:'Emre Yalçın eşliğinde squat tekniği. Her katılımcının formu tek tek izlenir.',prog:[['19.00','Isınma ve kalça açma'],['19.20','Teknik ve omurga duruşu'],['19.50','İkişerli çalışma'],['20.20','Video üzerinden düzeltme']],getir:'Düz tabanlı ayakkabı.'},
 {s:'belgrad-patika-kosusu',ad:'Belgrad Patika Koşusu',et:'KOŞU',r:R.patika,t:'15 Kasım',uz:'Pazar 15 Kasım',n:15,saat:'09.00',sure:'1,5 saat',sehir:'İstanbul',semt:'Sarıyer',yer:'Neşet Suyu girişi',tl:0,kisi:46,kon:60,amac:['Gelecek hafta','Ücretsiz'],rota:'neset-suyu',kim:[],
  cip:[['fa-route','6,5 km'],['fa-tree','Orman yolu'],['fa-gauge-high','Orta']],metin:'Göl çevresinde toprak zeminde tek tur. Yağmur sonrası zemin kaygan olabilir.',prog:[['08.40','Toplanma'],['09.00','Çıkış'],['10.15','Bitiş ve çay']],getir:'Dişli tabanlı ayakkabı ve yedek tişört.'},
 {s:'eymir-bisiklet-turu',ad:'Eymir Bisiklet Turu',et:'BİSİKLET',r:P.bisiklet,t:'21 Kasım',uz:'Cumartesi 21 Kasım',n:21,saat:'10.00',sure:'2 saat',sehir:'Ankara',semt:'Gölbaşı',yer:'Eymir Gölü ana kapı',tl:0,kisi:22,kon:35,amac:['Ücretsiz'],rota:'eymir',kim:[],
  cip:[['fa-route','2 tur · 21 km'],['fa-helmet-safety','Kask zorunlu'],['fa-bicycle','Kendi bisikletin']],metin:'Göl çevresinde iki tur. Grup en yavaş bisikletçinin temposunda ilerler.',prog:[['09.45','Toplanma ve lastik kontrolü'],['10.00','Birinci tur'],['11.00','Mola'],['11.15','İkinci tur']],getir:'Kask, su ve yedek iç lastik.'},
 {s:'boks-tanisma-dersi',ad:'Boks Tanışma Dersi',et:'BOKS',r:P.boks,t:'26 Kasım',uz:'Perşembe 26 Kasım',n:26,saat:'19.00',sure:'1 saat',sehir:'İstanbul',semt:'Şişli',yer:'Köşe Boks',tl:150,kisi:16,kon:16,amac:[],kim:[],
  cip:[['fa-seedling','Başlangıç'],['fa-hand-fist','Eldiven verilir']],metin:'Duruş, gard ve ilk üç yumruk. Temas yok, torba çalışması var.',prog:[['19.00','Isınma ve ip'],['19.20','Duruş ve gard'],['19.40','Torba çalışması']],getir:'Havlu ve su.'}];
const RL=[
 {s:'sahil',ad:'Moda Sahil turu',et:'KOŞU',r:R.yol,sehir:'İstanbul',semt:'Kadıköy',km:5.5,zor:'Kolay',zemin:'Tartan ve asfalt',ze:'Sahil',tip:'Gidiş dönüş',bas:'Moda İskelesi',bit:'Kalamış, sonra geri',metin:'Deniz hep sağında. Koşu ve bisiklet yolu ayrı, yokuş yok.',uyar:'Hafta sonu öğleden sonra kalabalık olur.',zaman:'Sabah 09.00’dan önce en sakin hâli.',cip:[['fa-arrows-left-right','Gidiş dönüş'],['fa-train-subway','Metroya yakın'],['fa-children','Aileye uygun']],yor:41,puan:'4,8'},
 {s:'neset-suyu',ad:'Neşet Suyu turu',et:'KOŞU',r:R.patika,sehir:'İstanbul',semt:'Sarıyer',km:6.5,zor:'Kolay',zemin:'Orman yolu',ze:'Orman',tip:'Döngü',bas:'Neşet Suyu çeşmesi',bit:'Aynı yer',metin:'Göl çevresinde dönen toprak parkur. Her yarım kilometrede mesafe işareti var.',uyar:'Yağış sonrası zemin çamurlu ve kaygan olabilir.',zaman:'Hafta içi sabahları sakin.',cip:[['fa-rotate','Döngü'],['fa-faucet-drip','Çeşme var'],['fa-children','Aileye uygun']],yor:64,puan:'4,9'},
 {s:'eymir',ad:'Eymir Gölü turu',et:'BİSİKLET',r:P.bisiklet,sehir:'Ankara',semt:'Gölbaşı',km:10.5,zor:'Orta',irtifa:70,zemin:'Asfalt',ze:'Göl',tip:'Döngü',bas:'Ana kapı',bit:'Aynı yer',metin:'Göl çevresinde görece düz bir tur. Bisiklete yeni başlayanlar da kullanıyor.',uyar:'Belirli saatlerde araç trafiğine açık.',zaman:'Araçlara kapalı saatler daha rahat.',cip:[['fa-rotate','Döngü'],['fa-mountain','70 m tırmanış'],['fa-children','Aileye uygun']],yor:38,puan:'4,7'},
 {s:'bebek-ortakoy',ad:'Bebek – Ortaköy',et:'YÜRÜYÜŞ',r:R.yuruyus,sehir:'İstanbul',semt:'Beşiktaş',km:5,zor:'Kolay',zemin:'Asfalt',ze:'Sahil',tip:'Tek yön',bas:'Bebek Parkı',bit:'Ortaköy Meydanı',metin:'Boğaz kıyısını baştan sona izleyen düz yürüyüş yolu.',uyar:'Yer yer dar kaldırım var, trafiğe dikkat et.',zaman:'Gün batımında manzara güzel.',cip:[['fa-arrow-right','Tek yön'],['fa-bus','Otobüse yakın']],yor:29,puan:'4,6'},
 {s:'caddebostan',ad:'Caddebostan sahili',et:'KOŞU',r:P.gunbatimi,sehir:'İstanbul',semt:'Kadıköy',km:5.5,zor:'Kolay',zemin:'Tartan',ze:'Sahil',tip:'Gidiş dönüş',bas:'Dalyan',bit:'Bostancı İskelesi',metin:'Anadolu Yakası’nın tartan pistli sahil hattı.',uyar:'Akşam saatlerinde yoğun olur.',zaman:'Erken saatler daha sakin.',cip:[['fa-arrows-left-right','Gidiş dönüş'],['fa-train-subway','Trene yakın']],yor:52,puan:'4,8'},
 {s:'kulturpark',ad:'Kültürpark turu',et:'KOŞU',r:R.kosucu,sehir:'Bursa',semt:'Osmangazi',km:2,zor:'Kolay',zemin:'Park yolu',ze:'Park',tip:'Döngü',bas:'Ana giriş',bit:'Aynı yer',metin:'Kent merkezindeki parkta 2 kilometrelik kısa tur.',uyar:'Bisiklet yoluyla kesişen iki nokta var.',zaman:'Sabah erken saatler.',cip:[['fa-rotate','Döngü'],['fa-children','Aileye uygun']],yor:17,puan:'4,5'}];
const rotaSure=x=>Math.round(x.km*(x.et==='YÜRÜYÜŞ'?12:x.et==='BİSİKLET'?4:6));
const LIG=[[['İzmir',41,1],['Eskişehir',37,3],['Ankara',33,2],['İstanbul',31,5],['Antalya',27,4]],[['İzmir',39,1],['Ankara',36,2],['Eskişehir',35,4],['Antalya',30,3],['İstanbul',28,5]]];

/* ═════════ ORTAK PARÇALAR ═════════ */
const kokEl=(k,v)=>{const g=document.createElement('div');g.innerHTML=KOK[k](Object.assign({},M,v));const x=g.querySelector('.ekran');x.querySelectorAll('.durum,.ev').forEach(y=>y.remove());return x;};
/* Kökün kendi öğesine dokunuş bağlar; görünüm değişmez. */
const dok=(y,ey,et,rol)=>{if(!y)return;y.dataset.e=ey;y.setAttribute('role',rol||'button');y.tabIndex=0;if(et)y.setAttribute('aria-label',et);};
document.addEventListener('keydown',o=>{if((o.key==='Enter'||o.key===' ')&&o.target.matches&&o.target.matches('.kf [data-e][tabindex]:not(button)')){o.preventDefault();o.target.click();}});
const kayitli=(tip,x)=>{const k=al('kf-kayit',{})[tip+'/'+x.s];return k===undefined?!!x.kayitli:k;};
const kayitYaz=(tip,x,v)=>{const k=al('kf-kayit',{});k[tip+'/'+x.s]=v;koy('kf-kayit',k);};
const kayitDegis=(e,tip,x,bas)=>{const v=!kayitli(tip,x),f=()=>bas(kayitli(tip,x));kayitYaz(tip,x,v);f();DF.bildir(e,v?`${x.ad} kaydedildi.`:`${x.ad} kayıtlarından çıktı.`,()=>{kayitYaz(tip,x,!v);f();},v?'tamam':'');};
const yildiz=n=>`<span class="kf-yil" role="img" aria-label="5 üzerinden ${n}">${fa('fa-star').repeat(n)}</span>`;
const yorumlar=l=>l.map(y=>`<div class="kf-yorum">${av(y[3])}<div><b>${y[0]}</b>${yildiz(y[1])}<p>${y[2]}</p></div></div>`).join('');
const gunler=(on,kapali)=>`<div class="kf-gunler" role="group" aria-label="Gün">${GUN.map((g,i)=>d('gun:'+i,i===on?'on':'',`<small>${i?g.g:'Bugün'}</small><b>${g.n}</b>`,`aria-pressed="${i===on}" aria-label="${g.uz}"${kapali.includes(i)?' disabled':''}`)).join('')}</div>`;
const saatler=(l,on)=>`<div class="kf-saat" role="group" aria-label="Saat">${l.map(x=>d('saat:'+x[0],x[0]===on?'on':'',x[0],`aria-pressed="${x[0]===on}"${x[1]?` disabled aria-label="${x[0]}, dolu"`:''}`)).join('')}</div>`;
const satirlar=l=>`<dl class="kf-dl">${l.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`;
const bosK=(i,b,m,dg)=>`<div class="kf-bos">${ik(i)}<h3>${b}</h3><p>${m}</p>${dg||''}</div>`;
/* Aynı ekranı yerinde yeniden çizer (adım ve seçim değişince) */
const cizY=(e,ust)=>{const c=e.tanim.ciz(e.p,e),k=q(e,'.aa-kay'),a=q(e,'.df-altcubuk');k.innerHTML=c.ic;if(a&&c.alt)a.innerHTML=c.alt;if(ust)k.scrollTop=0;};
/* Sade harita çizimi; gerçek harita servisi yok. tur: '' | dongu | tek | donus */
const YOLLAR={dongu:'M150 60C210 34 300 52 306 104S250 176 186 170 92 134 104 98 122 72 150 60Z',tek:'M52 150C96 128 110 92 160 96S232 130 268 104 316 62 346 58',donus:'M46 152C96 160 128 132 176 140S262 156 338 126'};
const sema=(t,ze,uzun)=>`<svg class="kf-sema" viewBox="${uzun?'0 -150 390 500':'0 0 390 220'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-400" width="800" height="1000" fill="${ze==='Orman'||ze==='Park'?'#DCE9D5':'#F0EEE9'}"/>
  ${ze==='Göl'||ze==='Orman'?'<path d="M160 88C200 66 266 78 268 108S220 148 184 142 128 108 160 88Z" fill="#BFDDEC"/>':'<path d="M0 172C70 156 120 178 186 164S318 146 390 152L640 140V640H-200V190Z" fill="#BFDDEC"/>'}<path d="M236 0h96v44l-70 8z" fill="#D3E5CB"/>
  <g stroke="#fff" fill="none" stroke-linecap="round"><path stroke-width="9" d="M-10 52C90 40 210 66 400 30M84-10C96 60 70 110 92 172"/>${uzun?'<path stroke-width="9" d="M84-10L60-200M400 30L600 0M-10 52L-200 70M330-200V-10L400 60"/><path stroke-width="5" d="M190-10V-200M300-10L280-200M-10-70C120-90 260-50 400-80M-10-130C120-120 260-150 400-128"/>':''}<path stroke-width="5" d="M-10 112C80 98 210 118 400 92M190-10V160M300-10C292 50 306 100 296 150M20-10L44 170M-10 20L400 74"/></g>
  ${t?`<path data-yol d="${YOLLAR[t]}" fill="none" stroke="#00628A" stroke-width="6" stroke-linecap="round"/><path data-git d="${YOLLAR[t]}" fill="none" stroke="#26B4EE" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" opacity="0"/>${t==='dongu'?'':'<circle cx="'+(t==='tek'?346:338)+'" cy="'+(t==='tek'?58:126)+'" r="8" fill="#fff" stroke="#00628A" stroke-width="5"/>'}<circle data-ben cx="${t==='dongu'?150:t==='tek'?52:46}" cy="${t==='dongu'?60:t==='tek'?150:152}" r="9" fill="#0093D0" stroke="#fff" stroke-width="4"/>`:''}</svg>`;
const TIP={'Döngü':'dongu','Tek yön':'tek','Gidiş dönüş':'donus'};
const PIN=[[42,50],[58,66],[80,34],[24,26],[68,22],[14,62]];
const pinli=(l,on)=>`<div class="kf-harita">${sema()}${l.map((x,i)=>d('pin:'+x.s,x.s===on?'on':'',`<span>${fa('fa-location-dot')}</span>`,`style="left:${PIN[i%6][0]}%;top:${PIN[i%6][1]}%" aria-label="${x.ad}"`)).join('')}</div>`;
/* Onay ekranı: deneme dersi, randevu ve etkinlik aynı kalıbı kullanır */
const onay=o=>`<div class="aa-ic kf-onay"><div class="kf-ob ${o.renk||''}">${fa(o.ik)}</div><h2>${o.bas}</h2><p class="df-p">${o.metin}</p>${o.kod?`<div class="kf-kod"><small>Giriş kodun</small><b>${o.kod}</b></div>`:''}
  <div class="kf-ok"><span class="kf-okf" style="${bg(o.r)}"></span><div>${satirlar(o.l)}</div></div>${o.adim?`<ol class="kf-adim">${o.adim.map(x=>`<li class="${x[2]||''}"><i>${x[2]==='ok'?fa('fa-check'):''}</i><span><b>${x[0]}</b><small>${x[1]}</small></span></li>`).join('')}</ol>`:''}${o.ek||''}</div>`;

/* Detay ve listelerde ortak dokunuşlar */
const ORT={
  kayit:(e,b)=>kayitDegis(e,e.tip,e.x,v=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);}),
  paylas:e=>{const g=ARKADAS.filter(a=>!a.gizli);DF.pen(e,{bas:'Paylaş',alt:e.x.ad,ic:liste(g.map(a=>satir('',av(a.harf,a.r),a.ad,a.program,d('gonder:'+a.ad.split(' ')[0],'btn sm','Gönder','style="flex:0 0 96px"')))),dug:btn('kopyala','Bağlantıyı kopyala','','fa-link')});},
  gonder:(e,b,a)=>{b.disabled=true;b.textContent='Gönderildi';},
  kopyala:e=>{try{navigator.clipboard.writeText('dadafit.com/'+e.tip+'/'+e.x.s).catch(()=>{});}catch(h){}DF.kapat(e);DF.bildir(e,'Bağlantı kopyalandı.',null,'tamam');},
  bolum:(e,b,i)=>{const s=qa(e,'.dt-sekme span'),y=s[i];s.forEach(x=>{x.classList.toggle('on',x===y);x.setAttribute('aria-selected',x===y);});e.s.bolum=+i;q(e,'[data-govde]').innerHTML=e.bol[i](e.x,e);y.scrollIntoView({block:'nearest',inline:'center'});
    if(b!==y){const k=q(e,'.aa-kay');k.scrollTop+=y.getBoundingClientRect().top-k.getBoundingClientRect().top-120;}},
  yol:(e,b,t)=>{const x=e.x,km=/^[\d,]+ km$/.test(x.km||'')?sayi(x.km):0,m=t||'yuru',S={yuru:['Yürüyerek',Math.round(km*12.5)],toplu:['Toplu taşıma',Math.round(km*4+6)],arac:['Araçla',Math.round(km*3+4)]};
    DF.pen(e,{bas:'Yol tarifi',alt:x.adres||x.yer||x.bas,ic:`${km?seg('yol',Object.keys(S).map(k=>[k,S[k][0]]),m):''}<div class="kf-harita duz">${sema('tek')}</div>${km?`<div class="kf-iki"><div><small>Süre</small><b>${S[m][1]} dk</b></div><div><small>Mesafe</small><b>${x.km}</b></div></div>`:'<p class="df-p" style="margin-top:14px">Yolculuk süresi, haritada konumuna göre hesaplanır.</p>'}`,dug:btn('kaydet:Telefonunun harita uygulaması açılır','Haritada aç','ana','fa-diamond-turn-right')});},
  haritaAc:e=>DF.pen(e,{bas:'Harita',alt:e.x.adres||e.x.yer||e.x.semt,ic:e.tip==='rota'?`<div class="kf-harita duz">${sema(TIP[e.x.tip],e.x.ze)}</div>${satirlar([['Başlangıç',e.x.bas],['Bitiş',e.x.bit]])}`:pinli([e.x],e.x.s),dug:btn('yol','Yol tarifi','ana','fa-diamond-turn-right')}),
  pin:()=>{},
  dahasi:e=>DF.pen(e,{bas:e.x.ad,ic:liste([satir('kayit2',ik('fa-heart'),kayitli(e.tip,e.x)?'Kayıtlardan çıkar':'Kaydet','',''),satir('haritaAc',ik('fa-map'),'Haritada gör'),satir('hataliBilgi',ik('fa-flag'),'Yanlış bilgi bildir'),...(e.tip==='salon'?[satir('isletme',ik('fa-store'),'Bu işletme benim','Bilgileri kendi hesabından yönet')]:[])])}),
  kayit2:e=>{DF.kapat(e);q(e,'.ust-dugmeler [data-e=kayit]').click();},
  hataliBilgi:e=>DF.pen(e,{bas:'Yanlış bilgi bildir',ic:`<div class="kf-sec">${['Çalışma saati','Adres','Fiyat','Artık açık değil'].map((x,i)=>secenek('sec1',x,'',!i)).join('')}</div>${girdi({ad:'not',etiket:'Doğrusu ne?',tip:'metin',ipucu:'Kısaca yaz'})}`,dug:btn('kaydet:Bildirimin alındı','Gönder','ana')}),
  isletme:e=>{DF.kapat(e);DF.git(e,'isletme-ekle/sahiplen/'+e.x.s);},
  sec1:(e,b)=>DF.tek(b), takvim:e=>DF.bildir(e,'Takvimine eklendi.',null,'tamam')
};
/* D1 kökü: ilk ekran kökün aynısıdır, kâğıt aşağı doğru kayar. eylem: [data-e, …] */
function detay1(e,v,o){const x=kokEl('detay1',{detay1:v}),g=s=>x.querySelector(s),u=g('.ust-dugmeler'),k=[...u.querySelectorAll('.kare')],on=kayitli(e.tip,e.x);
  dok(k[0],'geri','Geri');dok(k[1],'kayit','Kaydet');k[1].setAttribute('aria-pressed',on);k[1].classList.toggle('on',on);dok(k[2],'paylas','Paylaş');dok(k[3],'dahasi','Diğer işlemler');
  u.querySelector('.bosluk').insertAdjacentHTML('beforebegin',`<b class="ls-ad">${v.ad}</b>`);
  e.s=e.s||{bolum:0};e.bol=o.bol;const kg=g('.dt-kagit');
  kg.querySelectorAll('.dt-sekme span').forEach((s,i)=>{dok(s,'bolum:'+i,'','tab');s.setAttribute('aria-selected',!i);});
  kg.insertAdjacentHTML('beforeend',`<div data-govde>${o.bol[0](e.x,e)}</div>`);
  x.querySelectorAll('.dt-alt-ik span').forEach((s,i)=>{dok(s,o.alt[i][0],o.alt[i][1]);if(o.alt[i][2])s.classList.add('on');});
  const b=g('.alt-cubuk .btn');dok(b,o.ey);if(o.secili){b.classList.remove('ana');b.classList.add('secili');}
  return {ham:`<div class="aa-kay kay kf-dt">${g('.dt-hero').outerHTML}${g('.dt-yazi').outerHTML}${kg.outerHTML}</div>${u.outerHTML}${g('.alt-cubuk').outerHTML}`,ust:'',koyu:1,ad:v.ad};}

/* ═════════ LİSTE MOTORU (L1 ve L2 kökü) ═════════ */
function listeKur(e,o){e.o=o;e.tip=o.tip;e.s={ara:'',cip:0,amac:'',sira:0,gor:o.gor||'izgara',konum:'',gec:{},gun:0};q(e,'.kay').classList.add('aa-kay');
  const k=qa(e,'.ls-ust .kare');dok(k[0],'geri','Geri');dok(k[1],'git:menu','Menü');
  const a=q(e,'.ara'),ip=a.textContent.trim();a.innerHTML=`${fa('fa-magnifying-glass')}<input type="search" placeholder="${ip}" aria-label="${ip}" enterkeyhint="search">${d('araSil','kf-sil',fa('fa-circle-xmark'),'aria-label="Aramayı sil" hidden')}${d('suzgec','kf-suz',fa('fa-sliders'),'aria-label="Filtreler"')}`;
  q(a,'input').addEventListener('input',y=>{e.s.ara=y.target.value;q(a,'.kf-sil').hidden=!y.target.value;listeCiz(e);});
  qa(e,'.ls-kagit .serit')[0].classList.add('kf-c');cipBag(e);
  const am=qa(e,'.ls-kagit .serit')[1];if(am&&!o.iki){am.classList.add('kf-a');qa(am,'.cip').forEach((c,i)=>dok(c,'amac:'+o.amac[i]));}
  if(o.iki)qa(e,'.ls-kagit>.seg span').forEach((s,i)=>{dok(s,'segm:'+i,'','tab');s.setAttribute('aria-selected',!i);});
  dok(q(e,'.bulucu'),o.bulucu);
  const h=q(e,'.konum-hap');if(h)h.insertAdjacentHTML('beforeend',d('konum','kf-ust','','aria-label="Konum seç"'));
  dok(q(e,'.arac .kare'),'sirala','Sırala');const v=qa(e,'.arac .seg2 span');dok(v[0],'gor:izgara','Izgara görünümü');dok(v[1],'gor:liste','Liste görünümü');
  let l=q(e,'.ls-kart');if(!l){qa(e,'.ls-kagit>.uz-kart').forEach(y=>y.remove());l=document.createElement('div');q(e,'.ls-kagit').appendChild(l);}l.dataset.liste='';if(o.son)l.insertAdjacentHTML('afterend',`<div class="kf-son">${o.son}</div>`);listeCiz(e);}
const cipBag=e=>qa(e,'.kf-c .cip').forEach((c,i)=>dok(c,'cip:'+i));
const suzL=e=>{const o=e.o,s=e.s,a=slug(s.ara);let l=o.veri.filter(x=>(!a||slug([x.ad,x.b,x.et,x.unvan,x.yer,x.semt,x.sehir,x.konum,...(x.etiket||[])].join(' ')).includes(a))&&(!s.cip||o.cipUy(x,s.cip,s))&&(!s.amac||x.amac.includes(s.amac)||x.ze===s.amac)&&(!s.konum||x.sehir===s.konum)&&(!s.gun||x.n===s.gun)&&o.suz.every(g=>!(s.gec[g.k]||[]).length||s.gec[g.k].some(v=>g.uy(x,v))));
  const f=o.sira[s.sira][1];return f?l.slice().sort(f):l;};
const kalpD=(e,x)=>{const v=kayitli(e.tip,x);return d('kalp:'+x.s,'kf-kalp',e.s.gor==='liste'?fa('fa-heart'):'',`aria-label="${x.ad}, kaydet" aria-pressed="${v}"`);};
function listeCiz(e){const o=e.o,s=e.s,l=suzL(e),k=q(e,'[data-liste]'),suzulu=s.ara||s.amac||s.konum||s.gun||Object.values(s.gec).some(x=>x.length);
  const b=o.bilgi&&!suzulu?o.bilgi[s.cip]:'';const hs=q(e,'.konum-hap'),n=suzulu||!b?l.length:b;
  if(hs){q(hs,'b').textContent=s.konum||'Türkiye';hs.childNodes.forEach(y=>{if(y.nodeType===3&&y.textContent.trim())y.textContent=` ${s.amac&&!s.ara&&!s.konum&&!s.cip&&o.amacSay?o.amacSay[s.amac]:n} `;});}
  const sy=q(e,'.arac .say b');if(sy)sy.textContent=`${n} ${o.birim}`;
  q(e,'.kf-suz').classList.toggle('var',Object.values(s.gec).some(x=>x.length));
  qa(e,'.kf-c .cip').forEach((c,i)=>{c.classList.toggle('etkin',i===s.cip);c.setAttribute('aria-pressed',i===s.cip);});qa(e,'.kf-a .cip').forEach(c=>{const on=c.dataset.e==='amac:'+s.amac;c.classList.toggle('etkin',on);c.setAttribute('aria-pressed',on);});
  qa(e,'.arac .seg2 span').forEach((y,i)=>{const on=(s.gor==='izgara')===!i;y.classList.toggle('on',on);y.setAttribute('aria-pressed',on);});
  k.className=!l.length?'':o.iki?(s.gor==='izgara'?'kf-kisi2':'kf-kisi'):s.gor==='izgara'?'ls-kart':'kf-satirlar';
  if(!l.length){k.innerHTML=bosK('fa-magnifying-glass',o.bos,s.ara?`“${s.ara.replace(/[<>&]/g,'')}” için sonuç yok. Yazımı kontrol et ya da filtreleri kaldır.`:'Bu seçimlerin hepsine uyan yok. Birini kaldırmayı dene.',btn('temizle','Seçimleri temizle','','fa-rotate-left'));return;}
  if(o.iki){if(s.gor==='izgara'){k.innerHTML=l.map(a=>`<div class="ant-kart">${d('ac:'+a.s,'ac','',`aria-label="${a.ad} profili"`)}<span class="avatar">${a.harf}</span><b>${a.ad} ${fa('fa-circle-check')}</b><small>${a.unvan.split(' · ')[0]}</small><span class="musait">${fa('fa-calendar')} ${a.musait}</span>${a.secili?d('git:antrenorum','btn sm secili',`${fa('fa-check')} ${a.secili}`):d('paket:'+a.s,'btn sm ana',`${fa(a.ana[0])} ${a.ana[1]}`)}</div>`).join('');return;}
    const x=kokEl('liste2',{liste2:Object.assign({},M.liste2,{kisi:l[0],diger:l.slice(1)})});k.innerHTML='';x.querySelectorAll('.uz-kart').forEach((c,i)=>{const [p,g]=c.querySelectorAll('.uz-dugme .btn');dok(p,'ac:'+l[i].s,l[i].ad+' profili');dok(g,l[i].secili?'git:antrenorum':'paket:'+l[i].s);dok(c.querySelector('.uz-ust'),'ac:'+l[i].s,l[i].ad);k.appendChild(c);});return;}
  if(s.gor==='izgara'){const x=kokEl('liste1',{liste1:Object.assign({},M.liste1,{kart:l.map(y=>{const t=o.kart(y);t[2].kayitli=kayitli(e.tip,y);return t;})})});k.innerHTML=x.querySelector('.ls-kart').innerHTML;qa(k,'.mk-kart').forEach((c,i)=>c.insertAdjacentHTML('beforeend',d('ac:'+l[i].s,'kf-ac','',`aria-label="${l[i].ad}"`)+kalpD(e,l[i])));
    /* Alt satıra inen bilginin önündeki nokta satır sonunda asılı kalmasın */
    requestAnimationFrame(()=>qa(k,'.mk-alt .nk').forEach(n=>{const y=n.nextElementSibling;if(y&&y.offsetTop>n.offsetTop+6)n.style.visibility='hidden';}));}
  else k.innerHTML=l.map(y=>{const t=o.kart(y)[2];return `<div class="kf-sr">${d('ac:'+y.s,'',`<span class="kf-srf" style="${bg(y.r)}"></span><span class="yazi"><small class="et">${y.b||y.et[0]+kucuk(y.et.slice(1))}</small><b>${y.ad}</b><small>${[t.puan&&fa('fa-star')+' '+t.puan,t.yer,t.ek,t.son].filter(Boolean).join(' · ')}</small>${t.acik===undefined?'':`<small class="${t.acik?'acik':'kapali'}">${t.acik?'Açık':'Kapalı'}</small>`}</span>`)}${kalpD(e,y)}</div>`;}).join('');}
const LEY={...ORT,
  ac:(e,b,s)=>DF.git(e,e.tip+'/'+s),
  kalp:(e,b,s)=>kayitDegis(e,e.tip,bul(e.o.veri,s),()=>listeCiz(e)),
  cip:(e,b,i)=>{e.s.cip=+i;listeCiz(e);b.scrollIntoView({block:'nearest',inline:'center'});}, amac:(e,b,a)=>{e.s.amac=e.s.amac===a?'':a;listeCiz(e);},
  gor:(e,b,g)=>{e.s.gor=g;listeCiz(e);}, araSil:e=>{const i=q(e,'.ara input');i.value='';e.s.ara='';q(e,'.kf-sil').hidden=true;listeCiz(e);i.focus();},
  temizle:e=>{Object.assign(e.s,{ara:'',cip:0,amac:'',konum:'',gec:{},gun:0});q(e,'.ara input').value='';q(e,'.kf-sil').hidden=true;DF.kapat(e);listeCiz(e);},
  sirala:e=>DF.pen(e,{bas:'Sırala',ic:`<div class="kf-sec">${e.o.sira.map((x,i)=>secenek('siraSec:'+i,x[0],'',i===e.s.sira)).join('')}</div>`}),
  siraSec:(e,b,i)=>{e.s.sira=+i;DF.kapat(e);listeCiz(e);},
  suzgec:e=>DF.pen(e,{bas:'Filtreler',ic:e.o.suz.map(g=>`<h4 class="kf-gb">${g.ad}</h4><div class="kf-sar">${g.s.map(x=>{const on=(e.s.gec[g.k]||[]).includes(x);return d(`gec:${g.k}|${x}`,'cip'+(on?' on':''),x,`aria-pressed="${on}"`);}).join('')}</div>`).join(''),dug:btn('gecSil','Temizle')+d('kapat','btn ana',`<span data-gs>${suzL(e).length} ${e.o.birim} göster</span>`)}),
  gec:(e,b,a)=>{const [k,v]=a.split('|'),l=e.s.gec[k]=e.s.gec[k]||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0);q(e,'[data-gs]').textContent=`${suzL(e).length} ${e.o.birim} göster`;listeCiz(e);},
  gecSil:e=>{e.s.gec={};listeCiz(e);LEY.suzgec(e);},
  konum:e=>DF.pen(e,{bas:'Nerede?',ic:`${liste([satir('konumum',ik('fa-location-crosshairs'),'Konumumu kullan','En yakındaki üstte çıkar'),satir('haritaL',ik('fa-map'),'Haritada gör')])}<div class="kf-sec">${['',...new Set(e.o.veri.map(x=>x.sehir))].map(x=>secenek('konumSec:'+x,x||'Türkiye',x?'':'Bütün şehirler',x===e.s.konum)).join('')}</div>`}),
  konumSec:(e,b,v)=>{e.s.konum=v;DF.kapat(e);listeCiz(e);},
  konumum:e=>{if(al('kf-konum')==='kapali'){LEY.konumKapali(e);return;}DF.sor(e,{ik:'fa-location-crosshairs',bas:'Konumunu kullanalım mı?',metin:'Yakınındaki yerleri üstte göstermek için uygulama açıkken konumuna bakarız.',evet:'İzin ver',hayir:'Şimdi değil',tamam:()=>{const i=e.o.sira.findIndex(x=>x[0]==='En yakın');if(i>0)e.s.sira=i;e.s.konum='İstanbul';listeCiz(e);DF.bildir(e,'Kadıköy’e göre sıralandı.',null,'tamam');}});},
  konumKapali:e=>DF.pen(e,{bas:'Konum izni kapalı',ic:`<div class="kf-bos pen">${ik('fa-location-crosshairs')}<p>Yakınındakileri gösterebilmek için telefonunun ayarlarından konuma izin ver. İstersen şehrini kendin seç.</p></div>`,dug:btn('konum','Şehir seç')+btn('kaydet:Telefonunun ayarları açılır','Ayarları aç','ana')}),
  haritaL:(e,b,a)=>{const l=suzL(e),x=bul(l.length?l:e.o.veri,a);DF.pen(e,{bas:'Haritada',alt:`${l.length} ${e.o.birim}`,ic:pinli(l,x.s)+`<div class="kf-pk">${satir('ac:'+x.s,kf(x.r),x.ad,`${x.semt||x.yer} · ${typeof x.km==='number'?say(x.km)+' km':x.km||x.t}`)}</div>`});},
  pin:(e,b,s)=>LEY.haritaL(e,b,s)
};
DF.olay('don',e=>{if(e.o&&q(e,'[data-liste]'))listeCiz(e);});
const YER_UZ=x=>/km/.test(x.km)?sayi(x.km):900;
const H=(ad,f,ek)=>Object.assign({ad,sonra:f},ek);

/* ═════════ SALONLAR ═════════ */
DF.ekran('salonlar',{ad:'Spor Salonları',grup:'Keşfet',sira:1,tur:'tam',s:'kf',kok:'liste1',iskelet:'liste',
  bos:{ik:'fa-location-dot',bas:'Buralarda salon yok',metin:'Henüz bu bölgede kayıtlı salon yok. Başka bir şehir seç.',dugme:['Bütün salonlar','salonlar']},
  kur(e){listeKur(e,{son:satir('git:isletme-ekle',ik('fa-store'),'Salonun burada yok mu?','Salonunu ekle ya da sahiplen'),tip:'salon',veri:SL,birim:'salon',bos:'Salon bulunamadı',bulucu:'git:salon-bul/sorular',amac:['Kuvvet','Grup dersi','Havuz'],amacSay:{Kuvvet:142,'Grup dersi':121,Havuz:38},bilgi:[312,184,96,38],
    cipUy:(x,i)=>x.b===['','Fitness','Pilates','Yüzme'][i]||(i===2&&x.eb.includes('PİLATES')),kart:x=>[x.r,x.b.toLocaleUpperCase('tr'),{ad:x.ad,puan:x.puan,yer:x.yer,ek:x.ek,acik:x.acik}],
    sira:[['Önerilen'],['En yakın',(a,b)=>YER_UZ(a)-YER_UZ(b)],['En yüksek puan',(a,b)=>sayi(b.puan)-sayi(a.puan)],['Uygun fiyat',(a,b)=>a.ek.length-b.ek.length]],
    suz:[{k:'b',ad:'Branş',s:SL.map(x=>x.b),uy:(x,v)=>x.b===v},{k:'f',ad:'Aylık üyelik',s:['₺','₺₺','₺₺₺'],uy:(x,v)=>x.ek===v},{k:'a',ad:'Şu an',s:['Açık'],uy:x=>!!x.acik},{k:'o',ad:'Olanaklar',s:['Duş','Otopark','Kafe','Havuz'],uy:(x,v)=>x.cip.some(c=>c[1].includes(v))}]});},
  haller:[H('Salonlar, aşağı kayınca',e=>{q(e,'.kay').scrollTop=430;}),H('Salonlar, liste görünümü',e=>{LEY.gor(e,null,'liste');q(e,'.kay').scrollTop=430;}),H('Salonlar, filtre açık',e=>{e.s.gec={f:['₺₺'],o:['Duş']};listeCiz(e);LEY.suzgec(e);}),
    H('Salonlar, sonuç yok',e=>{const i=q(e,'.ara input');i.value='tenis';i.dispatchEvent(new Event('input'));q(e,'.kay').scrollTop=430;}),H('Salonlar, haritada',e=>LEY.haritaL(e)),H('Salonlar, konum izni kapalı',e=>LEY.konumKapali(e))],ey:LEY});

/* Salon detayı bölümleri */
const burada=s=>{if(!s.acik)return `<div class="df-bilgi kf-kap">${ik('fa-clock')}<span class="yazi"><b>Şu an kapalı</b><small>${s.kap}</small></span>${d('acilinca','btn sm','Haber ver','style="flex:0 0 104px"')}</div>`;
  const on=al('kf-burada')===s.s;return d(on?'uyarlama':'burada','kf-burada'+(on?' on':''),`${ik(on?'fa-check':'fa-location-crosshairs')}<span class="yazi"><b>${on?'Bu salondasın':'Bu salondayım'}</b><small>${on?'Bugünkü antrenmanın buradaki ekipmana göre':'Bugünkü antrenmanın salonun ekipmanına göre değişsin'}</small></span>${fa('fa-chevron-right')}`);};
const SB=[
  s=>{const ar=ARKADAS.filter(a=>a.salon===s.ad&&!a.gizli),an=AL.filter(a=>a.salon===s.s);return `${burada(s)}
    ${fk('deneme',s.dr,'Ücretsiz deneme dersi',`${s.ders[0][0]} · ${s.ders[0][2]}`,'width:100%;height:168px;margin-top:12px')}
    ${bas('Ekipman')}<ul class="kf-alet">${s.alet.map(x=>`<li>${fa('fa-check')}${x}</li>`).join('')}</ul>
    ${ar.length?bas('Burada çalışan arkadaşların')+liste(ar.map(a=>satir('git:arkadas/'+a.id,av(a.harf,a.r),a.ad,`Bugün ${a.saat} · ${kucuk(a.bugun)}`))):''}
    ${an.length?bas('Burada ders veren antrenör')+liste(an.map(a=>satir('git:antrenor/'+a.s,av(a.harf),a.ad,`${a.unvan.split(' · ')[0]} · ${kucuk(a.musait)}`))):''}
    ${bas('Benzer salonlar','git:salonlar')}<div class="kf-yat">${SL.filter(x=>x!==s).slice(0,4).map(x=>fk('git:salon/'+x.s,x.r,x.ad,`${x.b} · ${x.yer}`,'width:168px;height:210px')).join('')}</div>`;},
  s=>`${bas('Dersler')}${liste(s.ders.map((x,i)=>satir('ders:'+i,ik(i?'fa-people-group':'fa-seedling'),x[0],`${x[1]} · ${x[2]} · ${kucuk(x[3])}`)))}`,
  s=>`<div class="kf-puan"><b>${s.puan}</b><span>${yildiz(5)}<small>${s.yorum} yorum</small></span>${d('yorumYaz','btn sm','Yorum yaz','style="flex:0 0 118px"')}</div>${yorumlar(s.yor)}`,
  s=>`<div class="kf-harita duz" style="margin-top:4px">${sema()}<span class="kf-tekpin">${fa('fa-location-dot')}</span>${d('haritaAc','kf-ac','','aria-label="Haritayı aç"')}</div><p class="kf-adres">${fa('fa-location-dot')} ${s.adres}, ${s.sehir}</p>${bas('Çalışma saatleri')}${satirlar(s.is)}${ikili(btn('ara','Salonu ara','','fa-phone'),btn('yol','Yol tarifi','','fa-diamond-turn-right'))}`];
DF.ekran('salon',{ad:'Salon',grup:'Keşfet',sira:2,tur:'tam',s:'kf',ornek:'kuvvet-atolyesi',iskelet:'detay',
  bos:{ik:'fa-store-slash',bas:'Bu salon artık listede değil',metin:'Kapanmış ya da taşınmış olabilir.',dugme:['Salonlara dön','salonlar']},
  ciz(p,e){const s=e.x=bul(SL,bol(p)[0]);e.tip='salon';return detay1(e,s===S0?M.detay1:{...M.detay1,img:s.r,eyebrow:s.eb,ad:s.ad,meta:[['fa-location-dot',`${s.yer}, ${s.sehir}`],...(/km/.test(s.km)?[['fa-person-walking',s.km]]:[])],
      ozet:[['fa-star','Puan',s.puan,s.yorum+' yorum'],['fa-ticket','Üyelik','Aylık',s.ek],['fa-clock','Şu an',s.acik?'Açık':'Kapalı',s.kap.replace(/’d[ae] açılır/,'')]],cip:s.cip,metin:s.metin,altIk:[['fa-circle-check',''],['fa-comment-dots',s.yorum],['fa-map','']]},
    {bol:SB,alt:[['gittim','Buraya gittim',al('kf-gittim',{})[s.s]],['bolum:2',s.yorum+' yorum'],['haritaAc','Haritada gör']],ey:'yol'});},
  haller:[H('Salon, aşağı kayınca',e=>{q(e,'.kay').scrollTop=380;}),H('Bu salondayım: antrenman uyarlanır',e=>SEY.burada(e)),H('Salon, dersler',e=>{ORT.bolum(e,null,1);}),H('Salon, yorumlar',e=>{ORT.bolum(e,null,2);}),H('Salon, adres ve saatler',e=>{ORT.bolum(e,null,3);}),H('Salon, yol tarifi',e=>ORT.yol(e)),H('Kapalı salon',e=>{q(e,'.kay').scrollTop=300;},{p:'kulvar-yuzme'}),H('Başka bir salon',null,{p:'moda-pilates'})].map(x=>(x.sonra||delete x.sonra,x)),
  ey:{...ORT,
    burada:e=>{const s=e.x,l=uyarla(s),n=l.filter(x=>x.yeni).length;DF.pen(e,{bas:'Antrenmanın bu salona göre',alt:`${s.ad} · ${B.siradaki} · ${n} hareket değişti`,ic:`<div class="aa-liste kf-uy">${l.map(x=>`<div class="aa-satir${x.yeni?' yeni':''}">${ik(x.yeni?'fa-right-left':'fa-check')}<span class="yazi"><b>${x.yeni||x.ad}</b><small>${x.yeni?`${x.yolc} · ${x.ad} yerine`:x.olc}</small></span></div>`).join('')}</div>`,
      dug:al('kf-burada')===s.s?btn('ayrildim','Salondan çıktım')+btn('git:antrenman','Antrenmana geç','ana'):btn('kapat','Vazgeç')+btn('uygula','Bu hâliyle başla','ana')});},
    uyarlama:e=>SEY.burada(e),
    uygula:e=>{koy('kf-burada',e.x.s);DF.yay('salondayim',e.x.s);SEY.tazele(e);DF.git(e,'antrenman');},
    ayrildim:e=>{koy('kf-burada','');DF.yay('salondayim','');DF.kapat(e);SEY.tazele(e);DF.bildir(e,'Antrenmanın eski hâline döndü.');},
    tazele:e=>{if(!e.s.bolum)q(e,'[data-govde]').innerHTML=SB[0](e.x);},
    acilinca:(e,b)=>{const on=b.classList.toggle('on');b.textContent=on?'Haber verilecek':'Haber ver';b.style.flexBasis=on?'146px':'104px';},
    deneme:e=>denemeAc(e,e.x.s,{}), ders:(e,b,i)=>{const x=e.x.ders[i];DF.pen(e,{bas:x[0],alt:e.x.ad,ic:satirlar([['Gün',x[1]],[/dk/.test(x[2])?'Süre':'Saat',x[2]],['Seviye',x[3]],['İlk ders','Ücretsiz']]),dug:btn('dersAl:'+i,'Deneme dersi al','ana')});},
    dersAl:(e,b,i)=>{DF.kapat(e);denemeAc(e,e.x.s,{ders:+i});},
    gittim:(e,b)=>{const g=al('kf-gittim',{}),v=!g[e.x.s];g[e.x.s]=v;koy('kf-gittim',g);b.classList.toggle('on',v);DF.bildir(e,v?'Gittiğin salonlara eklendi.':'Gittiğin salonlardan çıktı.',null,v?'tamam':'');},
    ara:e=>DF.sor(e,{ik:'fa-phone',bas:e.x.ad,metin:'0216 000 00 00 aranacak.',evet:'Ara',tamam:()=>DF.bildir(e,'Telefon uygulaması açılır.')}),
    yorumYaz:e=>DF.pen(e,{bas:'Yorum yaz',alt:e.x.ad,ic:`<div class="kf-yver" role="group" aria-label="Puan">${[1,2,3,4,5].map(n=>d('yv:'+n,'',fa('fa-star'),`aria-label="${n} yıldız"`)).join('')}</div>${girdi({ad:'yorum',etiket:'Nasıldı?',tip:'metin',ipucu:'Kalabalık, ekipman, temizlik…'})}`,dug:d('yorumGon','btn ana','Gönder','disabled')}),
    yv:(e,b,n)=>{qa(e,'.kf-yver button').forEach((x,i)=>x.classList.toggle('on',i<n));q(e,'[data-e=yorumGon]').disabled=false;},
    yorumGon:e=>{DF.kapat(e);DF.bildir(e,'Teşekkürler. Yorumun kontrolden sonra yayınlanır.',null,'tamam');}}
});
const SEY=DF.ekranlar.salon.ey;
DF.olay('don',e=>{if(e.tanim.id==='salon')SEY.tazele(e);});

/* ═════════ SALON BUL · 10. tasarım "Yakınında" ═════════ */
const YK={Salon:['kuvvet-atolyesi','moda-pilates','kulvar-yuzme'],Pilates:['moda-pilates'],Yüzme:['kulvar-yuzme'],Boks:['kose-boks']};
const SORU={
 salon:{ad:'Salon Bul',s:[{k:'yer',b:'Nerede?',alt:'Semt ya da şehir seç.',l:[['','fa-location-crosshairs','Yakınımda','Kadıköy çevresi'],['İstanbul','fa-city','İstanbul','Bütün semtler'],['Ankara','fa-city','Ankara',''],['İzmir','fa-city','İzmir','']]},
  {k:'brans',b:'Ne yapmak istiyorsun?',alt:'Birden çok seçebilirsin.',coklu:1,l:[['Fitness','fa-dumbbell','Fitness',''],['Pilates','fa-child-reaching','Pilates',''],['Yüzme','fa-person-swimming','Yüzme',''],['Boks','fa-hand-fist','Boks',''],['Yoga','fa-spa','Yoga',''],['Fonksiyonel','fa-bolt','Fonksiyonel','']]},
  {k:'butce',b:'Aylık bütçen ne?',alt:'',l:[['₺','fa-coins','Uygun','₺'],['₺₺','fa-coins','Orta','₺₺'],['₺₺₺','fa-coins','Üst','₺₺₺'],['','fa-infinity','Fark etmez','']]},
  {k:'onem',b:'Senin için ne önemli?',alt:'Uyan salonlar üstte çıkar.',coklu:1,l:[['Açık','fa-clock','Şimdi açık olsun',''],['Duş','fa-shower','Duş',''],['Otopark','fa-square-parking','Otopark',''],['Kafe','fa-mug-hot','Kafe','']]}],son:'Salonları göster'},
 antrenor:{ad:'Antrenör eşleşmesi',s:[{k:'hedef',b:'Hangi konuda destek arıyorsun?',alt:'Uzmanlık alanını buna göre eşleştiririz.',l:[['guc','fa-dumbbell','Güç ve kas','Kuvvet kazan, kas geliştir'],['kilo','fa-weight-scale','Kilo yönetimi','Sağlıklı kiloya ulaş, koru'],['kosu','fa-person-running','Koşu ve dayanıklılık','Kondisyon ve yarış hazırlığı'],['mob','fa-child-reaching','Mobilite','Hareket açıklığını artır'],['basla','fa-seedling','Yeni başlıyorum','Temelden, adım adım']]},
  {k:'sev',b:'Ne kadardır çalışıyorsun?',alt:'',l:[['yeni','fa-seedling','Yeni başlıyorum','İlk 6 ay'],['orta','fa-signal','Düzenli çalışıyorum','6 ay ile 2 yıl arası'],['ileri','fa-bolt','Uzun süredir','2 yıldan fazla']]},
  {k:'tip',b:'Nasıl çalışmak istersin?',alt:'',l:[['Salonda','fa-location-dot','Salonda','Yüz yüze'],['Online','fa-video','Online','Görüntülü, her yerden'],['','fa-infinity','Fark etmez','İkisi de olur']]},
  {k:'sehir',b:'Hangi şehirdesin?',alt:'Yüz yüze dersler için bakarız.',l:[['İstanbul','fa-city','İstanbul',''],['İzmir','fa-city','İzmir',''],['Ankara','fa-city','Ankara',''],['','fa-globe','Başka bir şehir','Online antrenörler gelir']]},
  {k:'zaman',b:'Hangi saatler sana uyar?',alt:'',l:[['sabah','fa-sun','Sabah','07.00 – 12.00'],['aksam','fa-moon','Akşam','17.00 – 21.00'],['','fa-infinity','Fark etmez','']]},
  {k:'butce',b:'Ders başına bütçen ne?',alt:'',l:[['850','fa-coins','850 TL’ye kadar',''],['900','fa-coins','900 TL’ye kadar',''],['','fa-infinity','Fark etmez','']]}],son:'Antrenörleri göster'}};
/* Adım adım sorular (Diyet uzman eşleşmesi kalıbı) */
const soruCiz=(e,S)=>{const st=e.s=e.s&&e.s.c?e.s:{adim:0,c:{}},a=S.s[st.adim],c=st.c[a.k],sec=v=>a.coklu?(c||[]).includes(v):c===v,var_=c!==undefined&&(!a.coklu||c.length),son=st.adim===S.s.length-1;
  return {ad:S.ad,ic:`<div class="aa-ic kf-soru"><div class="kf-ilerle" role="img" aria-label="${st.adim+1} / ${S.s.length}. soru">${S.s.map((_,i)=>`<i class="${i<=st.adim?'on':''}"></i>`).join('')}</div><h2>${a.b}</h2>${a.alt?`<p class="df-p">${a.alt}</p>`:'<p class="df-p"></p>'}<div class="kf-sec">${a.l.map(x=>secenek('cevap:'+x[0],x[2],x[3],sec(x[0]),ik(x[1]),a.coklu)).join('')}</div></div>`,
    alt:(a.coklu&&!var_?btn('ileri','Atla'):'')+d('ileri','btn ana',son?S.son:'Devam',var_?'':'disabled')};};
const SOREY={cevap:(e,b,v)=>{const S=e.S,a=S.s[e.s.adim];if(a.coklu){const l=e.s.c[a.k]=e.s.c[a.k]||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);}else e.s.c[a.k]=v;const k=q(e,'.aa-kay').scrollTop;cizY(e);q(e,'.aa-kay').scrollTop=k;const y=qa(e,'[data-e]').find(x=>x.dataset.e==='cevap:'+v);if(y)y.focus({preventScroll:true});},
  ileri:e=>{if(e.s.adim<e.S.s.length-1){e.s.adim++;cizY(e,1);}else{koy(e.S.kay,e.s.c);DF.git(e,e.S.git,{yerine:1});}}, geri:e=>{if(e.s&&e.s.c&&e.s.adim){e.s.adim--;cizY(e,1);}else DF.geri(e);}};
Object.assign(SORU.salon,{kay:'kf-salonbul',git:'salon-bul'});Object.assign(SORU.antrenor,{kay:'kf-antbul',git:'antrenor-bul/sonuc'});
const dolduBar=ad=>`<div class="aa-ust ms-ust df-dolu">${d('geri','',fa('fa-arrow-left'),'aria-label="Geri"')}<b>${ad}</b><span class="bosluk"></span>${d('git:menu','',fa('fa-bars'),'aria-label="Menü"')}</div>`;
const uyanS=c=>{let l=SL.filter(x=>(!c.yer||x.sehir===c.yer)&&(c.yer!==''||x.sehir==='İstanbul')&&(!(c.brans||[]).length||c.brans.includes(x.b))&&(!c.butce||x.ek===c.butce));const p=x=>(c.onem||[]).filter(v=>v==='Açık'?x.acik:x.cip.some(k=>k[1].includes(v))).length;return l.sort((a,b)=>p(b)-p(a)).map(x=>x.s);};
const ykK=(sl,n,t)=>{const s=bul(SL,sl);return `<article class="yk-tam" style="${bg(s.r)}"><span class="golge"></span>${d('git:salon/'+s.s,'ac','',`aria-label="${s.ad} salonunu aç"`)}${d('ykKalp:'+s.s,'kalp'+(kayitli('salon',s)?' on':''),fa('fa-heart'),`aria-label="${s.ad}, kaydet" aria-pressed="${kayitli('salon',s)}"`)}
  <div class="bil"><small>${s.b}${t>1?` · ${n+1} / ${t}`:''}</small><h2>${s.ad}</h2><p>${fa('fa-star')} ${s.puan} · ${s.yer} · ${s.km} · ${s.ek} · ${s.acik?'açık':'kapalı'}</p><span class="bs">Boş saatler</span><div class="saat">${s.saat.map(x=>d(`yer:${s.s}|${x}`,'',x)).join('')}</div></div></article>`;};
const ykL=l=>l.length?l.map((x,n)=>ykK(x,n,l.length)).join(''):`<article class="yk-tam" style="${bg(R.salonSb)}"><span class="golge"></span><div class="bil"><small>Sonuç yok</small><h2>Uyan salon çıkmadı</h2><p>Şehri ya da bütçeyi gevşetince daha çok salon gelir.</p><div class="saat">${d('ykSifir','','Hepsini gör')}${d('git:salon-bul/sorular','','Seçimleri değiştir')}</div></div></article>`;
const ykOzet=c=>c?[c.yer===''?'Yakınımda':c.yer,...(c.brans||[]),c.butce].filter(Boolean).join(' · '):'';
const ol0=OLCU[DF.model()][0], donY=Math.round((ol0[2]-ol0[1])/(ol0[3]-ol0[1])*100);
DF.ekran('salon-bul',{ad:'Salon Bul',grup:'Keşfet',sira:3,tur:'foto',koyu:1,s:'kf',nav:true,iskelet:'ana',
  bos:{ik:'fa-location-dot',bas:'Yakınında salon yok',metin:'Başka bir semt seç ya da bütün salonlara bak.',dugme:['Bütün salonlar','salonlar']},
  ciz(p,e){if(p==='sorular'){e.S=SORU.salon;const c=soruCiz(e,e.S);c.ust=dolduBar(c.ad);return c;}
    const c=al('kf-salonbul'),l=c?uyanS(c):YK.Salon,oz=ykOzet(c);return {ic:`<div class="aa-hero yk-hero"><div class="yk-gal" data-yl>${ykL(l)}</div>${d('git:salon-bul/sorular','yk-ara',`${fa('fa-magnifying-glass')}<span>${oz||'Nerede çalışmak istersin?'}</span>${oz?fa('fa-pen'):''}`)}
    <div class="yk-tur" role="group" aria-label="Branş">${[['Salon','fa-dumbbell'],['Pilates','fa-child-reaching'],['Yüzme','fa-person-swimming'],['Boks','fa-hand-fist']].map((x,i)=>d('yktur:'+x[0],i||c?'':'on',fa(x[1])+x[0],`aria-pressed="${!i&&!c}"`)).join('')}</div><div data-kk></div></div>
   <div class="aa-ic">${d('git:salonlar','btn tam','Tüm Spor Salonları')}
    ${bas('Bugünkü planın')}${fk('git:antrenman',R.dambil,B.siradaki,DF.antSaat()+' · dambıl ve bench gerekir','width:100%;height:190px')}
    ${bas('Neden gidiyorsun?')}${fk('git:donusum',R.salonSb,`Yolun %${donY} tamam`,`${say(ol0[1])} kg ile başladın, hedefin ${say(ol0[3])} kg`,'width:100%;height:220px')}
    ${bas('Bu hafta sevilenler')}${yat([[0,'Bu hafta 64 kişi'],[1,'Bu hafta 41 kişi'],[2,'Bu hafta 38 kişi']].map(x=>fk('git:salon/'+SL[x[0]].s,SL[x[0]].r,SL[x[0]].ad,x[1],'width:212px;height:270px')).join(''))}
    ${bas('Arkadaşların ne dedi?')}${yat([[SL[0],0],[SL[2],0]].map(([s,i])=>d('git:salon/'+s.s,'aa-fk yk-yor',`<span class="yz"><span class="yk-yil">${fa('fa-star').repeat(s.yor[i][1])}</span><b>${s.yor[i][2]}</b><small>${s.yor[i][0]} · ${s.ad}</small></span>`,`style="${bg(s.r)}"`)).join(''))}
    ${bas('Antrenörler','git:antrenorler')}${yat(AL.map(a=>`<div class="ant-kart">${d('git:antrenor/'+a.s,'ac','',`aria-label="${a.ad} profili"`)}<span class="avatar">${a.harf}</span><b>${a.ad} ${fa('fa-circle-check')}</b><small>${a.unvan.split(' · ')[0]}</small><span class="musait">${fa('fa-calendar')} ${a.musait}</span>${a.secili?d('git:antrenorum','btn sm secili',`${fa('fa-check')} ${a.secili}`):d('git:antrenor/'+a.s+'/paket','btn sm ana',`${fa(a.ana[0])} ${a.ana[1]}`)}</div>`).join(''))}
    ${bas('Salona gitmeden')}${cift(fk('git:programlarim',R.plaka,'Evde devam et','Programın 2. haftası','height:190px')+fk('git:rota/sahil',R.yol,'Moda Sahil turu','Rota · 5,5 km','height:190px'))}</div>`};},
  kur(e,p){if(p==='sorular'){e.classList.remove('tur-foto');e.classList.add('tur-alt');const n=q(e,'.altnav');if(n)n.remove();return;}const ky=q(e,'.aa-kay'),bk=()=>e.classList.toggle('kf-inik',ky.scrollTop>24);ky.addEventListener('scroll',bk,{passive:true});if(al('kf-konum')==='kapali')e.tanim.ey.konumKapaliY(e);},
  haller:[H('Salon Bul, konum kapalı',e=>e.tanim.ey.konumKapaliY(e)),H('Salon Bul, sorular',e=>{SOREY.cevap(e,null,'');},{p:'sorular'}),H('Salon Bul, ikinci soru',e=>{e.s.c.yer='';e.s.adim=1;cizY(e);SOREY.cevap(e,null,'Fitness');},{p:'sorular'}),H('Salon Bul, sonuç yok',e=>{q(e,'[data-yl]').innerHTML=ykL([]);q(e,'.yk-ara span').textContent='İzmir · Boks · ₺₺₺';qa(e,'.yk-tur button').forEach(b=>b.classList.remove('on'));}),H('Salon Bul, aşağı kayınca',e=>{q(e,'.aa-kay').scrollTop=820;})],
  ey:{...SOREY,geri:(e,b)=>e.p==='sorular'?SOREY.geri(e):DF.geri(e),
    yktur:(e,b,a)=>{DF.tek(b);koy('kf-salonbul',null);q(e,'.yk-ara').innerHTML=`${fa('fa-magnifying-glass')}<span>Nerede çalışmak istersin?</span>`;const l=q(e,'[data-yl]');l.innerHTML=ykL(YK[a]);l.scrollLeft=0;},
    ykSifir:e=>DF.ekranlar['salon-bul'].ey.yktur(e,q(e,'.yk-tur button'),'Salon'),
    ykKalp:(e,b,s)=>kayitDegis(e,'salon',bul(SL,s),v=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);}),
    yer:(e,b,a)=>{const [s,t]=a.split('|');denemeAc(e,s,{saat:t});},
    konumKapaliY:e=>{q(e,'[data-kk]').innerHTML=d('konumAc','yk-kk',`${fa('fa-location-crosshairs')}<span>Konum kapalı. Kadıköy’e göre gösteriliyor.</span><b>Aç</b>`);},
    konumAc:e=>DF.pen(e,{bas:'Konum izni kapalı',ic:`<div class="kf-bos pen">${ik('fa-location-crosshairs')}<p>Yakınındaki salonları gösterebilmek için telefonunun ayarlarından konuma izin ver. İstersen semtini kendin seç.</p></div>`,dug:btn('git:salon-bul/sorular','Semt seç')+btn('kaydet:Telefonunun ayarları açılır','Ayarları aç','ana')})}
});

/* ═════════ DENEME DERSİ ═════════ */
function denemeAc(e,s,o){koy('kf-deneme-secim',{s,...o});DF.git(e,'salon-deneme/'+s);}
const denemeSaat=(s,g)=>{const y=s.saat[0].startsWith('Yarın'),ilk=y?1:0;if(g<ilk)return [];if(g===ilk)return s.saat.map(x=>[x.replace('Yarın ','')]);return ['08.00','10.00','12.30','18.00','19.30','20.30'].map((x,i)=>[x,(g*3+i*5)%4===0]);};
const denemeKap=s=>{const l=[];if(s.saat[0].startsWith('Yarın'))l.push(0);if(s.is[2][1]==='Kapalı')l.push(2);return l;};
const DN0={ders:'Tanışma antrenmanı',gun:1,saat:'10.00',ad:UYE.ad,tel:UYE.tel};
DF.ekran('salon-deneme',{ad:'Deneme dersi',grup:'Keşfet',sira:4,tur:'alt',s:'kf',ornek:'kuvvet-atolyesi',iskelet:'form',
  bos:{ik:'fa-calendar-xmark',bas:'Bu hafta boş saat yok',metin:'Salon yeni saat açınca haber verelim.',dugme:['Başka salon bul','salon-bul']},
  ciz(p,e){const [sl,as]=bol(p),s=e.x=bul(SL,sl);e.tip='salon';
    if(as){const k=al('kf-deneme-'+s.s,DN0),l=[['Ders',k.ders],['Gün',GUN[k.gun].uz],['Saat',k.saat],['Yer',s.ad]];
      if(as==='onaylandi')return {ad:'Deneme dersi',ic:onay({ik:'fa-check',bas:'Salon onayladı',metin:'Girişte bu kodu göster. 10 dakika erken gelmen yeterli.',kod:'4 8 2 7',r:s.r,l}),alt:btn('takvim','Takvime ekle','','fa-calendar-plus')+btn('yol','Yol tarifi','ana','fa-diamond-turn-right')};
      if(as==='olmadi')return {ad:'Deneme dersi',ic:onay({ik:'fa-calendar-xmark',renk:'gri',bas:'Bu saat onaylanamadı',metin:'Salon o saatte yer olmadığını bildirdi. Başka bir saat seçebilirsin.',r:s.r,l}),alt:btn('yerine:salon-deneme/'+s.s,'Başka saat seç','ana')};
      return {ad:'Deneme dersi',ic:onay({ik:'fa-paper-plane',bas:'Talebin salona gitti',metin:'Salon onaylayınca bildirim alırsın. Ücret alınmaz.',r:s.r,l,adim:[['Talep gönderildi','Bugün 17.10','ok'],['Salon onayı','Bekleniyor','bek'],['Giriş kodun','Onaydan sonra gelir']]}),alt:btn('iptal','Talebi iptal et')+btn('git:salon/'+s.s,'Salona dön','ana')};}
    if(!e.s){const o=al('kf-deneme-secim')||{},kap=denemeKap(s),c=o.s===s.s?o:{};let g=[0,1,2,3].find(i=>!kap.includes(i)),t=(c.saat||'').replace('Yarın ','');if(/^Yarın/.test(c.saat||''))g=1;e.s={adim:0,ders:c.ders||0,gun:g,saat:t,ad:UYE.ad,tel:UYE.tel};}
    const st=e.s,g=GUN[st.gun],l=denemeSaat(s,st.gun);
    const ust=`<div class="kf-ust-satir">${kf(s.r)}<span class="yazi"><b>${s.ad}</b><small>${s.yer} · ${s.acik?s.kap:'şu an kapalı'}</small></span></div>`;
    if(!st.adim)return {ic:`<div class="aa-ic">${ust}<h3 class="kf-h">Hangi ders?</h3><div class="kf-sec">${s.ders.map((x,i)=>secenek('dersSec:'+i,x[0],`${x[1]} · ${x[2]} · ${kucuk(x[3])}`,i===st.ders)).join('')}</div>
      <h3 class="kf-h">Hangi gün?</h3>${gunler(st.gun,denemeKap(s))}<h3 class="kf-h">Saat kaçta?</h3>${saatler(l,st.saat)}</div>`,alt:`<span class="kf-oz"><small>${g.kisa}</small><b>${st.saat||'Saat seç'}</b></span>${d('ileri','btn ana','Devam',st.saat?'':'disabled')}`};
    return {ic:`<div class="aa-ic">${ust}${satirlar([['Ders',s.ders[st.ders][0]],['Gün',g.uz],['Saat',st.saat],['Ücret','Ücretsiz']])}<h3 class="kf-h">Senin bilgilerin</h3><form data-f>${girdi({ad:'ad',etiket:'Ad soyad',deger:st.ad,ek:'autocomplete="name"',hata:st.hAd})}${girdi({ad:'tel',etiket:'Telefon',tip:'tel',deger:st.tel,ek:'autocomplete="tel" inputmode="tel"',hata:st.hTel,not:'Salon yalnız bu ders için arar.'})}${girdi({ad:'not',etiket:'Salonun bilmesi gereken bir şey var mı?',tip:'metin',deger:st.not,ipucu:'Eski bir sakatlık, merak ettiğin ekipman…'})}</form></div>`,alt:`<span class="kf-oz"><small>${g.kisa}</small><b>${st.saat}</b></span>${btn('ileri','Talebi gönder','ana')}`};},
  haller:[H('Deneme dersi, bilgilerin',e=>{e.s.saat='18.30';e.s.adim=1;cizY(e);}),H('Deneme dersi, eksik bilgi',e=>{e.s.saat='18.30';e.s.adim=1;e.s.tel='0532';cizY(e);DF.ekranlar['salon-deneme'].ey.ileri(e);}),{ad:'Deneme dersi, talep gitti',p:'kuvvet-atolyesi/onay'},{ad:'Deneme dersi, salon onayladı',p:'kuvvet-atolyesi/onaylandi'},{ad:'Deneme dersi, saat dolu çıktı',p:'kuvvet-atolyesi/olmadi'}],
  ey:{...ORT,dersSec:(e,b,i)=>{e.s.ders=+i;DF.tek(b);},gun:(e,b,i)=>{e.s.gun=+i;if(!denemeSaat(e.x,+i).some(x=>x[0]===e.s.saat&&!x[1]))e.s.saat='';cizK(e);},saat:(e,b,t)=>{e.s.saat=t;cizK(e);},
    ileri:e=>{const s=e.s;if(!s.adim){s.adim=1;cizY(e,1);return;}const f=q(e,'[data-f]');s.ad=f.ad.value.trim();s.tel=f.tel.value.trim();s.not=f.not.value;s.hAd=s.ad.length<3?'Adını ve soyadını yaz.':'';s.hTel=DF.telHata(s.tel);
      if(s.hAd||s.hTel){cizY(e);const h=q(e,'.hatali input');if(h){h.focus({preventScroll:true});h.closest('.df-girdi').scrollIntoView({block:'center'});}return;}
      koy('kf-deneme-'+e.x.s,{ders:e.x.ders[s.ders][0],gun:s.gun,saat:s.saat,ad:s.ad,tel:s.tel});koy('kf-deneme-secim',null);DF.git(e,`salon-deneme/${e.x.s}/onay`,{yerine:1});},
    geri:e=>{if(e.s&&e.s.adim){e.s.adim=0;cizY(e,1);}else DF.geri(e);},
    iptal:e=>DF.sor(e,{ik:'fa-calendar-xmark',bas:'Talebini iptal edelim mi?',metin:'Salon bu saati başkasına verebilir.',evet:'İptal et',hayir:'Vazgeç',yikici:1,tamam:()=>{koy('kf-deneme-'+e.x.s,null);const t=e.tel;DF.geri(e);setTimeout(()=>DF.bildir(DF.ust1(t),'Talebin iptal edildi.'),260);}})}
});
const cizK=e=>{const k=q(e,'.aa-kay'),y=k.scrollTop,g=q(e,'.kf-gunler'),x=g?g.scrollLeft:0;cizY(e);k.scrollTop=y;const n=q(e,'.kf-gunler');if(n)n.scrollLeft=x;};

/* ═════════ ANTRENÖRLER ═════════ */
const paketPen=(e,a,on)=>{e.pk=a;DF.pen(e,{bas:'Paket seç',alt:a.ad,ic:`<div class="kf-sec">${PAKET(a).map(x=>secenek('pk:'+x[0],x[1],x[2],x[0]===(on||'4'),'').replace('<span class="aa-kutu',`<b class="kf-tl">${tl(x[3])}</b><span class="aa-kutu`)).join('')}</div>`,dug:btn('pkDevam','Saat seç','ana','fa-calendar-days')});e.pkS=on||'4';};
const PEY={paket:(e,b,s)=>paketPen(e,s?bul(AL,s):e.x),pk:(e,b,v)=>{DF.tek(b);e.pkS=v;},pkDevam:e=>{DF.kapat(e);DF.git(e,`randevu/${e.pk.s}/${e.pkS}`);}};
const ACIP=[[['fa-user','Tümü','184'],['fa-dumbbell','Kuvvet','64'],['fa-person-running','Koşu','38'],['fa-child-reaching','Mobilite','27']],[['fa-user','Tümü'],['fa-location-dot','Salonda'],['fa-video','Online']],[['fa-user','Tümü'],['fa-city','İstanbul'],['fa-city','İzmir'],['fa-city','Ankara']]];
DF.antrenorListe=AL;
DF.ekran('antrenorler',{ad:'Antrenörler',grup:'Keşfet',sira:5,tur:'tam',s:'kf',kok:'liste2',iskelet:'liste',
  bos:{ik:'fa-user-tie',bas:'Antrenör bulunamadı',metin:'Filtreleri kaldır ya da online antrenörlere bak.',dugme:['Bütün antrenörler','antrenorler']},
  kur(e){listeKur(e,{son:satir('git:antrenor-ol',ik('fa-id-badge'),'Antrenör müsün?','Başvur, danışanların seni bulsun'),tip:'antrenor',iki:1,gor:'liste',veri:AL,birim:'antrenör',bos:'Antrenör bulunamadı',bulucu:'git:antrenor-bul',bilgi:[184],
    cipUy:(x,i,s)=>{const v=ACIP[s.seg||0][i][1];return s.seg===1?x.tip.includes(v):s.seg===2?x.sehir===v:x.etiket.join(' ').includes(v);},
    sira:[['Önerilen'],['En yakın saat'],['En yüksek puan',(a,b)=>sayi(b.puan)-sayi(a.puan)],['Uygun fiyat',(a,b)=>a.tl-b.tl]],
    suz:[{k:'u',ad:'Uzmanlık',s:['Kuvvet','Koşu','Mobilite','Kondisyon','Dayanıklılık'],uy:(x,v)=>x.etiket.join(' ').includes(v)},{k:'t',ad:'Ders',s:['Salonda','Online'],uy:(x,v)=>x.tip.includes(v)},{k:'f',ad:'Ders ücreti',s:['850 TL’ye kadar','900 TL’ye kadar'],uy:(x,v)=>x.tl<=parseInt(v)},{k:'z',ad:'Saat',s:['Sabah','Akşam'],uy:(x,v)=>x.zaman.includes(v==='Sabah'?'sabah':'aksam')}]});},
  haller:[H('Antrenörler, aşağı kayınca',e=>{q(e,'.kay').scrollTop=430;}),H('Antrenörler, ızgara',e=>{LEY.gor(e,null,'izgara');q(e,'.kay').scrollTop=430;}),H('Antrenörler, filtre açık',e=>{e.s.gec={t:['Online']};listeCiz(e);LEY.suzgec(e);}),H('Antrenörler, sonuç yok',e=>{const i=q(e,'.ara input');i.value='yelken';i.dispatchEvent(new Event('input'));q(e,'.kay').scrollTop=430;}),H('Antrenörler, paket seç',e=>paketPen(e,AL[1]))],
  ey:{...LEY,...PEY,segm:(e,b,i)=>{e.s.seg=+i;e.s.cip=0;qa(e,'.ls-kagit>.seg span').forEach((s,n)=>{s.classList.toggle('on',n===+i);s.setAttribute('aria-selected',n===+i);});
    q(e,'.kf-c').innerHTML=kokEl('liste2',{liste2:Object.assign({},M.liste2,{cip:ACIP[i]})}).querySelector('.serit').innerHTML;q(e,'.kf-c').scrollLeft=0;cipBag(e);listeCiz(e);}}});

const randevuSaat=(a,g)=>{const i=AL.indexOf(a);return a.saat.map((t,n)=>{let dolu=(g*7+n*5+i)%4===0;if(g===0)dolu=i?true:t!=='18.00'&&t!=='20.00';if(g===1&&i)dolu=i===1?n<2||n===4:n<4;if(g===4&&!i&&t==='18.00')dolu=true;return [t,dolu];}).filter(x=>g||parseFloat(x[0])>17.1);};
const ilkBos=a=>{const l=[];for(let g=0;g<7&&l.length<3;g++){if(g===2&&!a.pazar)continue;randevuSaat(a,g).filter(x=>!x[1]).slice(0,2).forEach(x=>l.length<3&&l.push([g,x[0]]));}return l;};
DF.ekran('antrenor',{ad:'Antrenör',grup:'Keşfet',sira:6,tur:'tam',s:'kf',ornek:'emre-yalcin',iskelet:'profil',
  bos:{ik:'fa-user-tie',bas:'Bu antrenör şu an listede değil',metin:'Benzer antrenörlere bakabilirsin.',dugme:['Antrenörler','antrenorler']},
  ciz(p,e){const a=e.x=bul(AL,bol(p)[0]),ben=a===A0;e.tip='antrenor';const x=kokEl('detay2',{liste2:Object.assign({},M.liste2,{kisi:a}),detay2:ben?Object.assign({},M.detay2,{kalan:kalan()}):Object.assign({},M.detay2,{img:a===AL[1]?R.kosucu:R.halat,eyebrow:'ANTRENÖR',baslik:a.eb,alt:a.alt,hakkinda:a.hak,deneyim:a.den,kalanEt:'Tek ders',kalan:tl(a.tl),eylem:['fa-clipboard-list','Paket seç']})}),g=s=>x.querySelector(s);
    const u=g('.ust-dugmeler'),k=u.querySelectorAll('.kare');dok(k[0],'geri','Geri');dok(k[1],'git:menu','Menü');u.querySelector('.bosluk').insertAdjacentHTML('beforebegin',`<b class="ls-ad">${a.ad}</b>`);
    const dg=x.querySelectorAll('.uzp-kart .btn');dok(dg[0],'paylas');dok(dg[1],ben?'dersTuru':'paket');dok(g('.alt-cubuk .btn'),ben?'git:randevu/'+a.s:'paket');
    const pk=PAKET(a);
    g('.uzp-govde').insertAdjacentHTML('beforeend',`<div class="kf-pad">${bas('En yakın boş saatler','git:randevu/'+a.s,'Bütün saatler')}<div class="kf-hs">${ilkBos(a).map(([gn,t])=>d(`hizli:${gn}|${t}`,'',`<small>${gn?gn===1?'Yarın':GUN[gn].g+' '+GUN[gn].n:'Bugün'}</small><b>${t}</b>`)).join('')}</div>
      ${ben?`${bas('Paketin','git:antrenorum','Derslerim')}<div class="aa-kart gri"><b class="kf-pb">${TOPLAM} dersten ${TOPLAM-kalan()} tanesi kullanıldı</b>${cubuk(Math.round((TOPLAM-kalan())/TOPLAM*100))}</div>`:''}
      ${bas(ben?'Paketini yenile':'Paketler')}<div class="aa-liste">${pk.map(y=>satir('pkAc:'+y[0],'',y[1],y[2],`<b class="kf-tl">${tl(y[3])}</b>${fa('fa-chevron-right')}`)).join('')}</div>
      ${a.prog.length?bas('Programı')+a.prog.map(y=>fk('git:program/'+y[0],y[3],y[1],y[2],'width:100%;height:168px')).join(''):''}
      ${bas('Nerede çalışıyor?')}${a.salon?liste([satir('git:salon/'+a.salon,kf(S0.r),a.yer,a.gorusme)]):`<div class="df-bilgi">${ik(a.tip[0]==='Online'?'fa-video':'fa-location-dot')}<span class="yazi"><b>${a.yer}</b><small>${a.konum} · ${kucuk(a.gorusme)}</small></span></div>`}
      ${bas('Belgeleri')}<ul class="kf-alet tek">${a.belge.map(y=>`<li>${fa('fa-circle-check')}${y}</li>`).join('')}</ul>
      ${bas('Yorumlar')}<div class="kf-puan"><b>${a.puan}</b><span>${yildiz(5)}<small>${a.yor} yorum</small></span></div>${yorumlar(a.dy)}</div>`);
    return {ham:`<div class="aa-kay kay kf-dt">${g('.uzp-hero').outerHTML}${g('.uzp-yazi').outerHTML}${g('.uzp-govde').outerHTML}</div>${u.outerHTML}${g('.alt-cubuk').outerHTML}`,ust:'',koyu:1,ad:a.ad};},
  kur(e,p){if(bol(p)[1]==='paket')paketPen(e,e.x);},
  haller:[H('Antrenör, aşağı kayınca',e=>{q(e,'.kay').scrollTop=520;}),{ad:'Antrenör, henüz çalışmadığın',p:'zeynep-ari'},H('Antrenör, paket seç',null,{p:'zeynep-ari/paket'}),H('Antrenör, ders türü',e=>e.tanim.ey.dersTuru(e))].map(x=>(x.sonra||delete x.sonra,x)),
  ey:{...ORT,...PEY,pkAc:(e,b,v)=>paketPen(e,e.x,v),hizli:(e,b,a)=>{const [g,t]=a.split('|');koy('kf-randevu-secim',{s:e.x.s,gun:+g,saat:t});DF.git(e,'randevu/'+e.x.s);},
    dersTuru:e=>DF.pen(e,{bas:'Nasıl bir ders?',alt:`${e.x.ad} · ${kalan()} ders hakkın var`,ic:liste([satir('turSec:0',ik('fa-dumbbell'),'Salonda ders','Kuvvet Atölyesi · 60 dk'),satir('turSec:1',ik('fa-video'),'Online ders','Görüntülü · 60 dk')])}),
    turSec:(e,b,i)=>{DF.kapat(e);koy('kf-randevu-secim',{s:e.x.s,yer:+i});DF.git(e,'randevu/'+e.x.s);}}
});

DF.ekran('antrenor-bul',{ad:'Antrenör eşleşmesi',grup:'Keşfet',sira:7,tur:'alt',s:'kf',iskelet:'form',
  bos:{ik:'fa-user-tie',bas:'Uygun antrenör çıkmadı',metin:'Çalışma şeklini ya da saatleri gevşetmeyi dene.',dugme:['Yeniden dene','antrenor-bul']},
  ciz(p,e){if(p!=='sonuc'){e.S=SORU.antrenor;return soruCiz(e,e.S);}
    const c=al('kf-antbul',{hedef:'kosu',sev:'orta',tip:'Online',sehir:'İstanbul',zaman:'sabah',butce:''}),ET={hedef:{guc:'güç ve kas',kilo:'kilo yönetimi',kosu:'koşu',mob:'mobilite',basla:'yeni başlayanlar'},sev:'seviyen',zaman:{sabah:'sabah saatleri',aksam:'akşam saatleri'}};
    const l=AL.filter(a=>(!c.tip||a.tip.includes(c.tip))&&(c.tip!=='Salonda'||!c.sehir||a.sehir===c.sehir)&&(!c.butce||a.tl<=+c.butce)).map(a=>{const n=[];if(a.hedef.includes(c.hedef))n.push(ET.hedef[c.hedef]);if(a.sev.includes(c.sev))n.push('seviyen');if(c.zaman&&a.zaman.includes(c.zaman))n.push(ET.zaman[c.zaman]);if(c.tip)n.push(c.tip==='Online'?'online ders':'salonda ders');return {a,n};}).sort((x,y)=>(y.a.hedef.includes(c.hedef)-x.a.hedef.includes(c.hedef))||y.n.length-x.n.length);
    if(!l.length)return {ad:'Eşleşmen',ic:`<div class="aa-ic">${bosK('fa-user-tie','Uygun antrenör çıkmadı','Bu şehirde ve bütçede ders veren yok. Online çalışmayı ya da daha yüksek bütçeyi dene.',btn('yerine:antrenor-bul','Yanıtları değiştir','','fa-rotate-left'))}</div>`,alt:btn('git:antrenorler','Bütün antrenörler','ana')};
    const x=kokEl('liste2',{liste2:Object.assign({},M.liste2,{kisi:l[0].a,diger:l.slice(1).map(y=>y.a)})}),k=[...x.querySelectorAll('.uz-kart')].map((y,i)=>{const a=l[i].a,[pr,g]=y.querySelectorAll('.uz-dugme .btn');dok(pr,'git:antrenor/'+a.s,a.ad+' profili');dok(g,a.secili?'git:antrenorum':'paket:'+a.s);
      return `${i===1?bas('Bunlar da uyabilir'):''}<div class="kf-es">${y.outerHTML}<p>${fa('fa-circle-check')} ${l[i].n.length?`Uyuyor: ${l[i].n.join(', ')}`:'Yakın bir uzmanlık'}</p></div>`;}).join('');
    return {ad:'Eşleşmen',ic:`<div class="aa-ic"><h2 class="kf-b">Sana en yakın antrenör</h2>${k}</div>`,alt:btn('yerine:antrenor-bul','Yanıtları değiştir')+btn('git:antrenorler','Tümünü gör')};},
  haller:[H('Antrenör bul, soru yanıtlandı',e=>SOREY.cevap(e,null,'kosu')),H('Antrenör bul, 3. soru',e=>{e.s.adim=2;cizY(e);SOREY.cevap(e,null,'Online');}),{ad:'Antrenör bul, sonuç',p:'sonuc'},H('Antrenör bul, sonuç yok',e=>{const v=al('kf-antbul');koy('kf-antbul',{hedef:'guc',tip:'Salonda',sehir:'İzmir',butce:'850'});cizY(e);koy('kf-antbul',v||undefined);if(!v)localStorage.removeItem('dadaFitApp-kf-antbul');},{p:'sonuc'})],
  ey:{...SOREY,...PEY}});

DF.ekran('randevu',{ad:'Randevu al',grup:'Keşfet',sira:8,tur:'alt',s:'kf',ornek:'emre-yalcin',iskelet:'form',
  bos:{ik:'fa-calendar-xmark',bas:'Bu hafta boş saat yok',metin:'Yeni saat açılınca haber verelim.',dugme:['Başka antrenör bul','antrenor-bul']},
  ciz(p,e){const [sl,ek]=bol(p),a=e.x=bul(AL,sl),ben=a===A0;e.tip='antrenor';
    if(ek==='onay'){const k=al('kf-randevu-'+a.s,{ad:ben?'Paketinden 1 ders':'4 derslik paket',gun:1,saat:ben?'10.30':'09.30',yer:ben?'Kuvvet Atölyesi':'Online, görüntülü',tl:ben?0:3200,paket:ben});
      return {ad:'Randevu',ic:onay({ik:'fa-calendar-check',bas:'Randevu isteğin gitti',metin:`${a.ad} onaylayınca bildirim alırsın.`,r:a===AL[1]?R.kosucu:ben?R.antrenor:R.halat,l:[['Antrenör',a.ad],['Ders',k.ad],['Gün',GUN[k.gun].uz],['Saat',k.saat],['Yer',k.yer],['Ücret',k.paket?'Paketinden düşer':k.tl?tl(k.tl):'Ücretsiz']],adim:[['İstek gönderildi','Bugün 17.10','ok'],['Antrenör onayı','Bekleniyor','bek'],k.paket||!k.tl?['Ders günü','Bir saat önce hatırlatırız']:['Ödeme','Onaydan sonra, uygulamadan']]}),alt:btn('takvim','Takvime ekle','','fa-calendar-plus')+btn('git:antrenorum','Derslerimi gör','ana')};}
    if(!e.s){const c=al('kf-randevu-secim')||{},o=c.s===a.s?c:{},f=ilkBos(a)[0];koy('kf-randevu-secim',null);e.s={tur:ek||(ben?'paket':'tanisma'),yer:o.yer||0,gun:o.gun===undefined?f[0]:o.gun,saat:o.saat||''};}
    const s=e.s,g=GUN[s.gun],l=randevuSaat(a,s.gun),bosVar=l.some(x=>!x[1]),P0=(ben?[['paket','Paketimden kullan',`${kalan()} ders hakkın var`,-1]]:[]).concat(PAKET(a)),t=P0.find(x=>x[0]===s.tur)||P0[0],f=ilkBos(a).find(x=>x[0]>s.gun)||ilkBos(a)[0];
    return {ic:`<div class="aa-ic"><div class="kf-ust-satir">${av(a.harf)}<span class="yazi"><b>${a.ad}</b><small>${a.unvan}</small></span></div>
      <h3 class="kf-h">Ne alıyorsun?</h3><div class="kf-sec">${P0.map(x=>secenek('tur:'+x[0],x[1],x[2],x[0]===t[0]).replace('<span class="aa-kutu',`${x[3]<0?'':`<b class="kf-tl">${tl(x[3])}</b>`}<span class="aa-kutu`)).join('')}</div>
      ${a.tip.length>1&&t[0]!=='tanisma'?`<h3 class="kf-h">Nerede?</h3>${seg('yer',[['0','Kuvvet Atölyesi'],['1','Online']],String(s.yer))}`:''}
      <h3 class="kf-h">${/^(4|12)$/.test(t[0])?'İlk ders ne zaman?':'Ne zaman?'}</h3>${gunler(s.gun,a.pazar?[]:[2])}<div style="height:12px"></div>${bosVar?saatler(l,s.saat):`<div class="df-bilgi">${ik('fa-calendar-xmark')}<span class="yazi"><b>${g.kisa} dolu</b><small>En yakın boş saat ${GUN[f[0]].kisa} ${f[1]}</small></span>${d(`atla:${f[0]}|${f[1]}`,'btn sm','Seç','style="flex:0 0 72px"')}</div>`}
      ${s.gun===4&&ben?`<p class="kf-not">${fa('fa-circle-info')} Salı 18.00’de zaten bir dersin var.</p>`:''}</div>`,
      alt:`<span class="kf-oz"><small>${s.saat?`${g.kisa} ${s.saat}`:g.kisa}</small><b>${t[3]<0?'1 ders':tl(t[3])}</b></span>${d('onayla','btn ana','Randevu iste',s.saat?'':'disabled')}`};},
  haller:[H('Randevu, saat seçildi',e=>{e.s.saat='18.00';cizY(e);q(e,'.aa-kay').scrollTop=600;}),H('Randevu, paketle ilk ders',e=>{e.s.saat='09.30';cizY(e);},{p:'zeynep-ari/4'}),H('Randevu, gün dolu',e=>{e.s.gun=0;cizY(e);q(e,'.aa-kay').scrollTop=600;},{p:'zeynep-ari'}),{ad:'Randevu, istek gitti',p:'emre-yalcin/onay'}],
  ey:{...ORT,tur:(e,b,v)=>{e.s.tur=v;cizK(e);},yer:(e,b,v)=>{e.s.yer=+v;cizK(e);},gun:(e,b,i)=>{e.s.gun=+i;if(!randevuSaat(e.x,+i).some(x=>x[0]===e.s.saat&&!x[1]))e.s.saat='';cizK(e);},saat:(e,b,t)=>{e.s.saat=t;cizK(e);},atla:(e,b,a)=>{const [g,t]=a.split('|');e.s.gun=+g;e.s.saat=t;cizK(e);},
    onayla:e=>{const s=e.s,a=e.x,pk=s.tur==='paket',t=PAKET(a).find(x=>x[0]===s.tur),yer=a.tip.length>1&&s.tur!=='tanisma'?(s.yer?'Online, görüntülü':'Kuvvet Atölyesi'):s.tur==='tanisma'?'Online, görüntülü':a.yer;
      koy('kf-randevu-'+a.s,{ad:pk?'Paketinden 1 ders':t[1],gun:s.gun,saat:s.saat,yer,tl:pk?0:t[3],paket:pk});if(a===A0)koy('kf-ant-yok',false);koy('kf-dersler',dersler().concat({a:a.s,gun:s.gun,saat:s.saat,ad:s.tur==='tanisma'?'Tanışma görüşmesi':a===A0?'Kuvvet dersi':a===AL[1]?'Koşu dersi':'Kondisyon dersi',yer,onay:0,paket:pk}).sort((x,y)=>x.gun-y.gun||parseFloat(x.saat)-parseFloat(y.saat)));
      DF.git(e,`randevu/${a.s}/onay`,{yerine:1});}}
});

/* Antrenörüm · Diyet "Diyetisyenim" ekranının yerleşimi */
const GECMIS=[[3,'Kas','Kuvvet dersi','Salı 3 Kasım 18.00','Kürekte omuzlarını aşağıda tut, 16 kg yeterli.'],[27,'Eki','Kuvvet dersi','Salı 27 Ekim 18.00','Squat derinliği iyi, dizler dışarı.'],[20,'Eki','Form kontrolü','Salı 20 Ekim 18.00','Video üzerinden üç düzeltme yapıldı.'],[13,'Eki','Tanışma dersi','Salı 13 Ekim 18.00','Hedef ve hareket geçmişi konuşuldu.']];
const farkSn=x=>{const t=x.saat.split('.');return (x.gun*24+ +t[0])*60+ +t[1]-(17*60+10);};
/* Fotoğraflı ekranlarda üst çubuk, başlık altına girmeden dolar */
const erkenDol=e=>{const k=q(e,'.aa-kay'),u=q(e,'.aa-ust.df-saydam');if(k&&u)k.addEventListener('scroll',()=>requestAnimationFrame(()=>{const b=q(e,'.aa-hero h1,.aa-hero h2');if(b)u.classList.toggle('kaydi',b.parentElement.getBoundingClientRect().top<u.getBoundingClientRect().bottom);}),{passive:true});};
/* Antrenörün yazdığı hafta: [gün, tarih, ad, süre, durum, fotoğraf, hareketler [slug, ad, set, ağırlık, not]] */
const PLAN=[['Pzt','2 Kasım','Alt Vücut Kuvvet','34 dk',1,R.squat,[['goblet-squat','Goblet Squat','4 × 10','16 kg','Dizler dışarı, topuk yerde.'],['hamle','Hamle','3 × 10','10 kg',''],['kopru','Köprü','3 × 15','Vücut ağırlığı','Üstte bir saniye bekle.'],['plank','Plank','3 × 40 sn','','']]],
 ['Sal','3 Kasım','Core ve Denge','24 dk',1,R.core,[['dead-bug','Dead Bug','3 × 12','Vücut ağırlığı','Belin yerden kalkmasın.'],['plank','Plank','3 × 45 sn','',''],['kopru','Köprü','3 × 12','Vücut ağırlığı','']]],
 ['Per','5 Kasım','Kalça ve Arka Bacak','30 dk',1,R.halter,[['kettlebell-swing','Kettlebell Swing','4 × 12','16 kg','Güç kalçadan gelsin.'],['kopru','Köprü','4 × 12','10 kg',''],['hamle','Hamle','3 × 10','8 kg','']]],
 ['Cum','6 Kasım',B.siradaki,'32 dk',0,R.dambil,SEANS.map((x,i)=>[...x,['Kürekte omuzlarını aşağıda tut.','Son sette ağırlığı düşürebilirsin.','','','','Yorulursan dizlerin üstünde bitir.'][i]||''])]];
const planCiz=e=>{const g=PLAN[e.s.pg===undefined?3:e.s.pg];return `<div class="kf-ptop"><div><h3>${g[2]}</h3><small>${g[4]?g[0]+' '+g[1]:'Bugün '+DF.antSaat()} · ${g[3]} · ${g[6].length} hareket</small></div>${g[4]?etiket('Bitti','yesil'):etiket('Bugün')}</div>${liste(g[6].map(x=>satir('git:egzersiz/'+(x[0]==='bench'?'dambil-gogus-press':x[0]),kf(HR[x[0]]||R.gym),x[1],`${x[2]}${x[3]?' · '+x[3]:''}${x[4]?`<em>${fa('fa-comment')} ${x[4]}</em>`:''}`))).replace('aa-liste','aa-liste kf-pl')}${g[4]?d('git:antrenman-ozeti','btn tam','Bu antrenmanın özeti'):''}`;};
DF.ekran('antrenorum',{ad:'Antrenörüm',grup:'Keşfet',sira:9,tur:'foto',s:'kf',iskelet:'profil',
  bos:{ik:'fa-user-tie',bas:'Henüz antrenörün yok',metin:'Altı soruda sana uygun antrenörü bulalım.',dugme:['Antrenör bul','antrenor-bul']},
  ciz(p,e){const s=e.s=e.s||{sek:'yak'},a=A0,yok=p==='yok'||!p&&al('kf-ant-yok'),l=p==='seans'?[{gun:0,saat:'18.00',ad:'Kuvvet dersi',yer:'Kuvvet Atölyesi',onay:1}]:dersler().filter(x=>!yok||x.a&&x.a!==a.s),x=l[0],k=kalan(),dk=x?farkSn(x):0,bugun=x&&x.gun===0,sy=[[Math.floor(dk/1440),'gün'],[Math.floor(dk%1440/60),'saat'],[dk%60,'dakika']].slice(bugun?1:0);e.dl=l;
    const kart=(x,i)=>`<div class="aa-kart kf-dk"><span class="kf-gt"><b>${GUN[x.gun].n}</b><small>Kas</small></span><span class="yazi"><b>${x.ad}</b><small>${GUN[x.gun].kisa} ${x.saat}</small><small>${x.a&&x.a!==a.s?bul(AL,x.a).ad:x.yer}</small></span>${x.onay?'':etiket('Onay bekliyor','sari')}${d('dersMenu:'+i,'kf-uc',fa('fa-ellipsis'),`aria-label="${x.ad}, seçenekler"`)}</div>`;
    const sayac=()=>`<div class="kf-uclu sy${sy.length<3?' iki':''}" role="img" aria-label="Derse ${sy.filter(y=>y[0]).map(y=>y.join(' ')).join(' ')} kaldı">${sy.map(y=>`<div><b>${String(y[0]).padStart(2,'0')}</b><small>${y[1]}</small></div>`).join('')}</div>`;
    const cevrim=x&&x.yer.startsWith('Online'), ana=()=>cevrim?btn('katil','Derse katıl','ana','fa-video'):bugun?btn('geldim','Salona geldim','ana','fa-location-crosshairs'):btn('yolSalon','Yol tarifi','ana','fa-diamond-turn-right');
    if(p==='plan')return {ad:'Antrenörünün planı',ic:`${DF.hero(R.dambil,300,DF.heroYz(a.ad+' yazdı','Bu haftaki planın'))}<div class="aa-ic"><div class="kf-notu"><p>Kürekte omuzlarını aşağıda tut, 16 kg yeterli. Bu hafta tempoyu değil formu düşün.</p><small>${a.ad} · Salı 3 Kasım</small></div>
      <div class="kf-pg" role="group" aria-label="Gün">${PLAN.map((g,i)=>d('planGun:'+i,(s.pg===undefined?3:s.pg)===i?'on':'',`<small>${g[0]}</small><b>${g[1].split(' ')[0]}</b>${g[4]?fa('fa-check'):'<i class="bg"></i>'}`,`aria-pressed="${(s.pg===undefined?3:s.pg)===i}" aria-label="${g[0]} ${g[1]}, ${g[2]}${g[4]?', bitti':''}"`)).join('')}</div><div data-plan>${planCiz(e)}</div></div>`,alt:btn('planDegis','Değişiklik iste')+btn('git:antrenman','Antrenmana geç','ana')};
    if(yok)return `${DF.hero(R.antrenor,380,DF.heroYz('Antrenörüm','Henüz antrenörün yok','Altı soruda sana uygun olanı bulalım.'))}<div class="aa-ic">${btn('git:antrenor-bul','Antrenör bul','ana kf-tm0','fa-wand-magic-sparkles')}
      ${l.length?`${bas('Derslerin')}${l.map(kart).join('')}`:''}
      ${bas('Antrenörle ne değişir?')}<div class="aa-liste">${satir('',ik('fa-clipboard-list'),'Planını o yazar','Setler, ağırlıklar ve notlar sana göre')}${satir('',ik('fa-person-rays'),'Formuna bakar','Salonda yanında, online derste ekranda')}${satir('',ik('fa-user-shield'),'Neyi göreceğini sen seçersin','Ölçü ve fotoğraf paylaşımı sana bağlı')}</div>
      ${bas('Yakın saati olanlar','git:antrenorler')}${yat(AL.map(a=>`<div class="ant-kart">${d('git:antrenor/'+a.s,'ac','',`aria-label="${a.ad} profili"`)}<span class="avatar">${a.harf}</span><b>${a.ad} ${fa('fa-circle-check')}</b><small>${a.unvan.split(' · ')[0]}</small><span class="musait">${fa('fa-calendar')} ${a.musait}</span>${d('git:antrenor/'+a.s+'/paket','btn sm ana',`${fa('fa-clipboard')} Paket seç`)}</div>`).join(''))}</div>`;
    const ders=bugun?`<div class="kf-gri"><h3>Bugün dersin var</h3>${kart(x,0)}${sayac()}${ana()}${cevrim?'':d('yolSalon','btn tam',`${fa('fa-diamond-turn-right')} Yol tarifi`)}</div><div class="aa-ic kf-ders">${bas('Derste ne var?','git:antrenorum/plan','Plan')}${liste(SEANS.slice(0,4).map(y=>satir('git:egzersiz/'+(y[0]==='bench'?'dambil-gogus-press':y[0]),kf(HR[y[0]]),y[1],`${y[2]} · ${y[3]}`)))}
      ${bas('Yanına al')}<ul class="kf-alet"><li>${fa('fa-check')} Havlu</li><li>${fa('fa-check')} Su</li><li>${fa('fa-check')} Salon ayakkabısı</li><li>${fa('fa-check')} Asma kilit</li></ul>${l.length>1?bas('Sonraki derslerin')+l.slice(1).map((y,i)=>kart(y,i+1)).join(''):''}</div>`:'';
    return `<div class="aa-hero kf-au" style="height:236px"><div class="foto" style="${bg(R.antrenor)}"></div><div class="kaplama"></div></div><div class="kf-ab"><span class="avatar">${a.harf}</span><h2>${a.ad}</h2><p>Kuvvet Antrenörü · ${a.konum}</p>${d('git:antrenor/'+a.s,'btn tonlu','Profili gör')}
      ${bugun?'':`<div class="kf-uclu"><div><b>${k}</b><small>Kalan ders</small></div><div><b>${GECMIS.length}</b><small>Tamamlanan</small></div><div><b>${TOPLAM}</b><small>Paketin</small></div></div>`}</div>
    ${ders||`<div class="kf-gri"><h3>Derslerin</h3>${seg('sek',[['yak','Yaklaşan'],['gec','Geçmiş']],s.sek)}
     ${s.sek==='gec'?`<div class="kf-gc">${GECMIS.map(g=>`<div class="aa-kart"><div class="kf-dk"><span class="kf-gt"><b>${g[0]}</b><small>${g[1]}</small></span><span class="yazi"><b>${g[2]}</b><small>${g[3]}</small></span>${fa('fa-circle-check','style="color:#00602B"')}</div><p>${g[4]}</p></div>`).join('')}</div>`
      :l.length?`${kart(x,0)}${sayac()}${ana()}${l.slice(1).map((y,i)=>kart(y,i+1)).join('')}`
      :bosK('fa-calendar-days','Planlı dersin yok',`${k} ders hakkın duruyor.`)}
     ${d('git:randevu/'+a.s,'btn tam',`${fa('fa-plus')} Yeni ders planla`)}</div>`}
    <div class="aa-ic">${bas('Sana yazdığı plan')}${fk('git:antrenorum/plan',R.dambil,'Bu haftaki planın','4 antrenman, 3 tanesi bitti','width:100%;height:168px')}${liste([satir('git:programlarim',kf(R.halter),DF.PROGRAM,'2. hafta · 7 / 48 antrenman bitti')])}
     ${bas('Son notu')}<div class="kf-notu"><p>${GECMIS[0][4]}</p><small>Salı 3 Kasım dersinden sonra</small></div>
     ${bas('Antrenörünün gördükleri')}<div class="aa-liste">${anahtar('anahtar:kf-izin-ant','Antrenman geçmişin','Setler, ağırlıklar ve süre',al('kf-izin-ant',true))}${anahtar('anahtar:kf-izin-olc','Ölçülerin','Kilo, yağ oranı ve kas kütlesi',al('kf-izin-olc',true))}${anahtar('anahtar:kf-izin-foto','Dönüşüm fotoğrafların','',al('kf-izin-foto',false))}</div>
     ${bas('Paketin')}${liste([satir('git:antrenor/'+a.s+'/paket',ik('fa-rotate'),'Paketini yenile',`${k} ders hakkın kaldı`),satir('git:antrenor-bul',ik('fa-user-plus'),'Başka bir antrenör bul'),satir('ayril',ik('fa-user-xmark'),`${a.ad} ile çalışmayı bırak`)])}</div>`;},
  haller:[{ad:'Antrenörüm, antrenör yok',p:'yok'},H('Antrenörüm, geçmiş dersler',e=>{e.s.sek='gec';AEY.ciz(e);q(e,'.aa-kay').scrollTop=300;}),{ad:'Antrenörüm, seans günü',p:'seans'},H('Antrenörüm, salona geldin',e=>AEY.geldim(e),{p:'seans'}),{ad:'Antrenörüm, yazdığı plan',p:'plan'},H('Antrenörüm, plan günü',e=>{q(e,'.aa-kay').scrollTop=250;AEY.planGun(e,null,0);},{p:'plan'}),H('Antrenörüm, planda değişiklik',e=>AEY.planDegis(e),{p:'plan'}),H('Antrenörüm, dersi ertele',e=>AEY.ertele(e,null,0)),H('Antrenörüm, planlı ders yok',e=>{const v=al('kf-dersler');koy('kf-dersler',[]);AEY.ciz(e);v?koy('kf-dersler',v):localStorage.removeItem('dadaFitApp-kf-dersler');q(e,'.aa-kay').scrollTop=300;})],
  kur:e=>erkenDol(e),
  ey:{ciz:e=>{const k=q(e,'.aa-kay'),y=k.scrollTop;c=e.tanim.ciz(e.p,e);k.innerHTML=c.ic||c;k.scrollTop=y;},
    sek:(e,b,v)=>{e.s.sek=v;AEY.ciz(e);}, yolSalon:e=>{e.x=S0;ORT.yol(e);}, yol:(e,b,t)=>ORT.yol(e,b,t),
    geldim:e=>DF.pen(e,{bas:'Salona hoş geldin',alt:'Kuvvet Atölyesi · Kuvvet dersi',ic:`<div class="kf-kod"><small>Girişte bu kodu göster</small><b>4 8 2 7</b></div>${bilgi('fa-user-tie',A0.ad,'Geldiğin antrenörüne bildirildi')}`,dug:btn('git:antrenman','Antrenmanı aç','ana','fa-dumbbell')}),
    katil:e=>{const x=(e.dl||[])[0],dk=x?farkSn(x):0;DF.pen(e,{bas:'Görüntülü ders',alt:x?`${GUN[x.gun].kisa} ${x.saat}`:'',ic:`${dk>10?bilgi('fa-clock','Oda dersten 10 dakika önce açılır','Şimdi kameranı ve sesini hazırla.'):''}<div class="aa-liste">${anahtar('anahtar:kf-kam','Kamera','',al('kf-kam',true))}${anahtar('anahtar:kf-mik','Mikrofon','',al('kf-mik',true))}</div>`,dug:dk>10?btn('hatirDers','Açılınca haber ver','ana','fa-bell'):btn('kaydet:Antrenörün gelince görüntü açılır','Katıl','ana','fa-video')});},
    hatirDers:e=>{DF.kapat(e);DF.bildir(e,'Oda açılınca haber veririz.',null,'tamam');},
    planGun:(e,b,i)=>{e.s.pg=+i;const k=qa(e,'.kf-pg button');DF.tek(k[+i]);q(e,'[data-plan]').innerHTML=planCiz(e);},
    planDegis:e=>DF.pen(e,{bas:'Neyi değiştirelim?',alt:'Antrenörün planı düzenlerken görür',ic:`<div class="kf-sec">${[['Ağırlık fazla geldi','fa-weight-hanging'],['Süre bana uzun','fa-stopwatch'],['Bir hareket canımı acıttı','fa-triangle-exclamation'],['Ekipmanım yok','fa-dumbbell']].map((x,i)=>secenek('sec1',x[0],'',!i,ik(x[1]))).join('')}</div><div style="height:16px"></div>${girdi({ad:'not',etiket:'Eklemek istediğin',tip:'metin',ipucu:'Hangi hareket, hangi gün?'})}`,dug:btn('kaydet:İsteğin antrenörüne iletildi','Gönder','ana')}),
    sec1:(e,b)=>DF.tek(b),
    ayril:e=>DF.sor(e,{ik:'fa-user-xmark',bas:'Çalışmayı bırakalım mı?',metin:`${kalan()} ders hakkın ve planın saklanır. ${A0.ad} verilerini artık görmez.`,evet:'Bırak',hayir:'Vazgeç',yikici:1,tamam:()=>{koy('kf-ant-yok',true);AEY.ciz(e);q(e,'.aa-kay').scrollTop=0;DF.bildir(e,'Antrenörünle bağın kaldırıldı.',()=>{koy('kf-ant-yok',false);AEY.ciz(e);});}}),
    dersMenu:(e,b,i)=>{const x=e.dl[i];DF.pen(e,{bas:x.ad,alt:`${GUN[x.gun].uz} ${x.saat}`,ic:liste([satir('ertele:'+i,ik('fa-clock-rotate-left'),'Başka saate al'),satir('takvim',ik('fa-calendar-plus'),'Takvime ekle'),satir('iptal:'+i,ik('fa-xmark'),'Dersi iptal et','24 saat kalana kadar hakkın yanmaz')])});},
    takvim:e=>{DF.kapat(e);ORT.takvim(e);},
    ertele:(e,b,i)=>{const x=e.dl[i];e.er=e.er&&e.er.i==i?e.er:{i,gun:x.gun,saat:''};const r=e.er;DF.pen(e,{bas:'Başka saate al',alt:`${x.ad} · şu an ${GUN[x.gun].uz} ${x.saat}`,ic:`${gunler(r.gun,[2])}<div style="height:12px"></div>${saatler(randevuSaat(x.a?bul(AL,x.a):A0,r.gun),r.saat)}`,dug:d('erteleTamam','btn ana','Yeni saati iste',r.saat?'':'disabled')});},
    gun:(e,b,g)=>{e.er.gun=+g;e.er.saat='';AEY.ertele(e,null,e.er.i);}, saat:(e,b,t)=>{e.er.saat=t;AEY.ertele(e,null,e.er.i);},
    erteleTamam:e=>{const l=dersler(),r=e.er;if(e.p==='seans'){e.er=null;DF.kapat(e);DF.bildir(e,'Yeni saat isteğin gitti.',null,'tamam');return;}Object.assign(l[dersNo(l,e.dl[r.i])],{gun:r.gun,saat:r.saat,onay:0});l.sort((x,y)=>x.gun-y.gun||parseFloat(x.saat)-parseFloat(y.saat));koy('kf-dersler',l);e.er=null;DF.kapat(e);AEY.ciz(e);DF.bildir(e,'Yeni saat isteğin gitti.',null,'tamam');},
    iptal:(e,b,i)=>{const l=dersler(),x=e.dl[i];DF.sor(e,{ik:'fa-calendar-xmark',bas:'Dersi iptal edelim mi?',metin:`${GUN[x.gun].uz} ${x.saat}. Ders hakkın sende kalır.`,evet:'İptal et',hayir:'Vazgeç',yikici:1,tamam:()=>{koy('kf-dersler',l.filter((y,n)=>n!==dersNo(l,x)));AEY.ciz(e);DF.bildir(e,'Ders iptal edildi.',()=>{koy('kf-dersler',l);AEY.ciz(e);});}});}}
});
const AEY=DF.ekranlar.antrenorum.ey, dersNo=(l,x)=>l.findIndex(y=>y.gun===x.gun&&y.saat===x.saat&&y.ad===x.ad);
DF.olay('don',e=>{if(e.tanim.id==='antrenorum'){AEY.ciz(e);}});

/* ═════════ ETKİNLİKLER (L1 kökü) ═════════ */
const L1=v=>{const x=kokEl('liste1',{liste1:v});return {ham:x.innerHTML,ust:'',koyu:1};};
const katil=x=>al('kf-katil',{})[x.s];
const kalanY=x=>x.kon-x.kisi;
DF.ekran('etkinlikler',{ad:'Etkinlikler',grup:'Keşfet',sira:10,tur:'tam',s:'kf',iskelet:'liste',
  bos:{ik:'fa-calendar-days',bas:'Takvim şimdilik boş',metin:'Yeni etkinlik eklenince burada görürsün.',dugme:['Rotalara bak','rotalar']},
  ciz:()=>L1({img:P.yaris,eyebrow:'DADA FIT',baslik:'Etkinlikler',sayac:[['31','etkinlik'],['20','şehir'],['10','tür']],araYer:'Etkinlik, tür ya da semt ara',tumuIk:'fa-calendar-days',cip:[[null,'Tümü',''],[R.kosucular,'Koşu',''],[R.sahilSabah,'Yoga',''],[P.bisiklet,'Bisiklet',''],[R.halter,'Atölye','']],bulucu:['fa-calendar-days','Takvime bak','Kasım ayı, gün gün'],
    amacBaslik:'Ne zaman?',amac:[['fa-mug-hot','Bu hafta sonu',2],['fa-calendar-week','Gelecek hafta',2],['fa-gift','Ücretsiz',4]],konum:'Türkiye',konumSay:'31',kart:[]}),
  kur(e){listeKur(e,{son:satir('git:etkinlik-oner',ik('fa-calendar-plus'),'Bir etkinlik mi düzenliyorsun?','Takvime öner'),tip:'etkinlik',veri:EL,birim:'etkinlik',bos:'Etkinlik bulunamadı',bulucu:'ay',amac:['Bu hafta sonu','Gelecek hafta','Ücretsiz'],bilgi:[31],cipUy:(x,i)=>x.et===['','KOŞU','YOGA','BİSİKLET','ATÖLYE'][i],
    kart:x=>[x.r,x.t.toLocaleUpperCase('tr').replace('KASIM','KAS')+' · '+x.saat,{ad:x.ad,yer:x.semt,son:x.tl?tl(x.tl):'Ücretsiz'}],sira:[['Tarihe göre'],['En yakın',(a,b)=>(a.semt==='Kadıköy'?0:a.sehir==='İstanbul'?1:2)-(b.semt==='Kadıköy'?0:b.sehir==='İstanbul'?1:2)],['Uygun fiyat',(a,b)=>a.tl-b.tl]],
    suz:[{k:'t',ad:'Tür',s:['Koşu','Yoga','Bisiklet','Boks','Atölye'],uy:(x,v)=>x.et===v.toLocaleUpperCase('tr')},{k:'u',ad:'Ücret',s:['Ücretsiz','Ücretli'],uy:(x,v)=>(v==='Ücretsiz')===!x.tl},{k:'y',ad:'Kontenjan',s:['Yer var'],uy:x=>kalanY(x)>0},{k:'a',ad:'Arkadaşların',s:['Arkadaşım gidiyor'],uy:x=>x.kim.length>0}]});},
  haller:[H('Etkinlikler, aşağı kayınca',e=>{q(e,'.kay').scrollTop=430;}),H('Etkinlik takvimi',e=>e.tanim.ey.ay(e)),H('Etkinlikler, sonuç yok',e=>{e.s.gec={t:['Bisiklet'],u:['Ücretli']};listeCiz(e);q(e,'.kay').scrollTop=430;})],
  ey:{...LEY,ay:e=>DF.pen(e,{bas:'Kasım 2026',ic:`<div class="kf-ay">${['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(x=>`<small>${x}</small>`).join('')}${'<span></span>'.repeat(6)}${Array.from({length:30},(_,i)=>{const n=i+1,v=EL.some(x=>x.n===n);return v?d('ayGun:'+n,'var'+(e.s.gun===n?' on':''),String(n),`aria-label="${n} Kasım, etkinlik var"`):`<span class="${n===6?'bugun':''}">${n}</span>`;}).join('')}</div>${liste(EL.slice(0,3).map(x=>satir('ac:'+x.s,kf(x.r),x.ad,`${x.uz} ${x.saat} · ${x.semt}`)))}`,dug:e.s.gun?btn('ayGun:0','Bütün günler'):''}),
    ayGun:(e,b,n)=>{e.s.gun=+n;DF.kapat(e);listeCiz(e);if(+n){q(e,'.kay').scrollTop=430;DF.bildir(e,`${n} Kasım gösteriliyor.`,['Tümü',()=>{e.s.gun=0;listeCiz(e);}]);}}}
});
const EB=[
  x=>`<div class="aa-liste">${satir('',ik('fa-calendar-days'),`${x.uz} ${x.saat}`,`Yaklaşık ${x.sure}`)}${satir('bolum:3',ik('fa-location-dot'),x.yer,`${x.semt}, ${x.sehir}`)}${satir('bolum:2',ik('fa-user-group'),`${x.kisi+(katil(x)?katil(x).kisi:0)} kişi geliyor`,kalanY(x)>0?`${kalanY(x)-(katil(x)?katil(x).kisi:0)} yer kaldı`:'Kontenjan doldu')}</div>
    ${bas('Yanına al')}<p class="dt-metin">${x.getir}</p>${x.rota?bas('Koşulacak yol').replace('Koşulacak',x.et==='BİSİKLET'?'Gidilecek':'Koşulacak')+fk('git:rota/'+x.rota,bul(RL,x.rota).r,bul(RL,x.rota).ad,`${say(bul(RL,x.rota).km)} km · ${kucuk(bul(RL,x.rota).zor)}`,'width:100%;height:168px'):''}
    ${x.yer==='Kuvvet Atölyesi'||x.yer==='Köşe Boks'?bas('Salon')+liste([satir('git:salon/'+slug(x.yer),kf(bul(SL,slug(x.yer)).r),x.yer,x.semt)]):''}
    ${bas('Sıradaki etkinlikler','git:etkinlikler')}<div class="kf-yat">${EL.filter(y=>y!==x).slice(0,4).map(y=>fk('git:etkinlik/'+y.s,y.r,y.ad,`${y.t} · ${y.semt}`,'width:184px;height:210px')).join('')}</div>`,
  x=>`<ol class="kf-adim sade">${x.prog.map(p=>`<li><i></i><span><small>${p[0]}</small><b>${p[1]}</b></span></li>`).join('')}</ol>`,
  x=>{const l=ARKADAS.filter(a=>x.kim.includes(a.id)&&!a.gizli);return `${l.length?bas('Arkadaşların')+liste(l.map(a=>satir('git:arkadas/'+a.id,av(a.harf,a.r),a.ad,'Katılıyor'))):''}<div class="kf-dolu"><b>${x.kisi} / ${x.kon} kişi</b>${cubuk(Math.round(x.kisi/x.kon*100))}</div>${d('davet','btn tam',`${fa('fa-user-plus')} Arkadaşını çağır`)}`;},
  x=>`<div class="kf-harita duz" style="margin-top:4px">${sema(x.rota?TIP[bul(RL,x.rota).tip]:'')}${d('haritaAc','kf-ac','','aria-label="Haritayı aç"')}</div><p class="kf-adres">${fa('fa-location-dot')} ${x.yer}, ${x.semt}, ${x.sehir}</p>${btn('yol','Yol tarifi','tam','fa-diamond-turn-right')}`];
DF.ekran('etkinlik',{ad:'Etkinlik',grup:'Keşfet',sira:11,tur:'tam',s:'kf',ornek:'moda-sahil-kosusu',iskelet:'detay',
  bos:{ik:'fa-calendar-xmark',bas:'Bu etkinlik kaldırılmış',metin:'Düzenleyen iptal etmiş olabilir.',dugme:['Etkinliklere dön','etkinlikler']},
  ciz(p,e){const [sl,as]=bol(p),x=e.x=bul(EL,sl);e.tip='etkinlik';const k=katil(x),dolu=kalanY(x)<=0;
    if(as==='onay'){const y=k||{kisi:1,bek:dolu};return {ust:dolduBar('Etkinlik'),ad:x.ad,ic:onay({ik:y.bek?'fa-hourglass-half':'fa-check',bas:y.bek?'Bekleme listesindesin':'Yerin ayrıldı',metin:y.bek?'Yer açılırsa sıraya göre haber veririz.':'Bir gün önce ve sabahında hatırlatırız.',r:x.r,l:[['Etkinlik',x.ad],['Gün',x.uz],['Saat',x.saat],['Yer',x.yer],['Kişi',y.kisi],['Ücret',x.tl?`${tl(x.tl*y.kisi)}, girişte`:'Ücretsiz']],ek:y.bek?'':d('davet','btn tam',`${fa('fa-user-plus')} Arkadaşını çağır`)}),alt:btn('takvim','Takvime ekle','','fa-calendar-plus')+btn('geri','Tamam','ana')};}
    return detay1(e,{img:x.r,eyebrow:x.et,ad:x.ad,meta:[['fa-location-dot',`${x.semt}, ${x.sehir}`]],ozet:[['fa-calendar-days','Gün',x.t,x.uz.split(' ')[0]],['fa-clock','Saat',x.saat,x.sure],['fa-ticket','Ücret',x.tl?tl(x.tl):'Ücretsiz',dolu?'Yer kalmadı':`${kalanY(x)} yer var`]],cip:x.cip,metin:x.metin,sekme:['Genel Bakış','Program','Kimler var','Yer'],altIk:[['fa-bell',''],['fa-user-group',x.kisi+(k&&!k.bek?k.kisi:0)],['fa-map','']],eylem:k?['fa-check',k.bek?'Listedesin':'Katılıyorsun']:dolu?['fa-hourglass-half','Sıraya gir']:['fa-calendar-check','Katıl']},
      {bol:EB,alt:[['hatirlat','Hatırlatma kur',al('kf-hat',{})[x.s]],['bolum:2',x.kisi+' kişi geliyor'],['haritaAc','Haritada gör']],ey:k?'katildim':'katil',secili:!!k});},
  kur(e,p){if(bol(p)[1]==='onay'){e.classList.remove('tur-tam');e.classList.add('tur-alt','alt-var');}},
  haller:[H('Etkinlik, aşağı kayınca',e=>{q(e,'.kay').scrollTop=380;}),H('Etkinlik, katıl',e=>EEY.katil(e)),{ad:'Etkinlik, yerin ayrıldı',p:'moda-sahil-kosusu/onay'},{ad:'Etkinlik, kontenjan dolu',p:'boks-tanisma-dersi'},H('Etkinlik, kimler var',e=>ORT.bolum(e,null,2),{p:'squat-form-atolyesi'}),H('Etkinlik, program',e=>ORT.bolum(e,null,1),{p:'squat-form-atolyesi'})],
  ey:{...ORT,
    katil:e=>{const x=e.x,dolu=kalanY(x)<=0;e.n=1;DF.pen(e,{bas:dolu?'Bekleme listesi':'Katıl',alt:`${x.ad} · ${x.uz} ${x.saat}`,ic:`<div class="kf-kac"><span class="yazi"><b>Kaç kişilik yer ayıralım?</b><small>${x.tl?tl(x.tl)+' kişi başı, girişte ödenir':'Ücretsiz'}</small></span>${d('kac:-1','',fa('fa-minus'),'aria-label="Azalt" disabled')}<b data-n>1</b>${d('kac:1','',fa('fa-plus'),'aria-label="Artır"')}</div>${anahtar('anahtar:kf-hatirla','Bana hatırlat','Bir gün önce ve sabahında',al('kf-hatirla',true))}${anahtar('anahtar:kf-goster','Arkadaşlarım görsün','Katıldığın etkinlik profilinde çıkar',al('kf-goster',true))}`,dug:btn('katilTamam',dolu?'Sıraya gir':'Yerimi ayırt','ana')});},
    kac:(e,b,v)=>{const m=kalanY(e.x)>0?Math.min(4,kalanY(e.x)):4;e.n=Math.max(1,Math.min(m,e.n+ +v));q(e,'[data-n]').textContent=e.n;q(e,'[data-e="kac:-1"]').disabled=e.n<2;q(e,'[data-e="kac:1"]').disabled=e.n>=m;},
    katilTamam:e=>{const k=al('kf-katil',{});k[e.x.s]={kisi:e.n,bek:kalanY(e.x)<=0};koy('kf-katil',k);DF.kapat(e);DF.git(e,`etkinlik/${e.x.s}/onay`);},
    katildim:e=>DF.pen(e,{bas:katil(e.x).bek?'Bekleme listesindesin':'Katılıyorsun',alt:`${e.x.uz} ${e.x.saat} · ${katil(e.x).kisi} kişi`,ic:liste([satir('takvim2',ik('fa-calendar-plus'),'Takvime ekle'),satir('davet',ik('fa-user-plus'),'Arkadaşını çağır'),satir('vazgec',ik('fa-xmark'),'Katılmaktan vazgeç','Yerin başkasına açılır')])}),
    takvim2:e=>{DF.kapat(e);ORT.takvim(e);}, davet:e=>ORT.paylas(e),
    vazgec:e=>DF.sor(e,{ik:'fa-calendar-xmark',bas:'Yerini bırakalım mı?',metin:'Kontenjan dolarsa yeniden katılamayabilirsin.',evet:'Vazgeç',hayir:'Kalsın',yikici:1,tamam:()=>{const k=al('kf-katil',{});delete k[e.x.s];koy('kf-katil',k);EEY.tazele(e);DF.bildir(e,'Yerin bırakıldı.');}}),
    hatirlat:(e,b)=>{const h=al('kf-hat',{}),v=!h[e.x.s];h[e.x.s]=v;koy('kf-hat',h);b.classList.toggle('on',v);DF.bildir(e,v?'Bir gün önce hatırlatırız.':'Hatırlatma kaldırıldı.',null,v?'tamam':'');},
    tazele:e=>yenileD(e)}
});
const EEY=DF.ekranlar.etkinlik.ey;
/* kf-dt detayını yerinde yeniden basar (katılım, tamamlama değişince) */
const yenileD=e=>{const k=q(e,'.aa-kay'),y=k.scrollTop,c=e.tanim.ciz(e.p,e),g=document.createElement('div');g.innerHTML=c.ham;k.innerHTML=g.querySelector('.aa-kay').innerHTML;q(e,'.alt-cubuk').replaceWith(g.querySelector('.alt-cubuk'));e.s.bolum=0;k.scrollTop=y;};
DF.olay('don',e=>{if((e.tanim.id==='etkinlik'||e.tanim.id==='rota')&&!bol(e.p)[1])yenileD(e);});

/* ═════════ ROTALAR (L1 kökü) ═════════ */
DF.ekran('rotalar',{ad:'Rotalar',grup:'Keşfet',sira:12,tur:'tam',s:'kf',iskelet:'liste',
  bos:{ik:'fa-route',bas:'Bu bölgede rota yok',metin:'Yakındaki başka bir şehre bak.',dugme:['Bütün rotalar','rotalar']},
  ciz:()=>L1({img:P.dag,eyebrow:'DADA FIT',baslik:'Rotalar',sayac:[['30','rota'],['21','şehir'],['6','aktivite']],araYer:'Rota, semt ya da şehir ara',tumuIk:'fa-route',cip:[[null,'Tümü',''],[R.yol,'Koşu',''],[R.yuruyus,'Yürüyüş',''],[P.bisiklet,'Bisiklet','']],bulucu:['fa-stopwatch','Ne kadar vaktin var?','Süreni seç, uyan rotayı bul'],
    amacBaslik:'Nasıl bir yol?',amac:[['fa-water','Sahil',3],['fa-tree','Orman',1],['fa-sailboat','Göl',1]],konum:'Türkiye',konumSay:'30',kart:[]}),
  kur(e){listeKur(e,{son:satir('git:rota/indirilenler',ik('fa-download'),'İnternetsiz rotalar','İndirdiğin haritalar'),tip:'rota',veri:RL.map(x=>(x.amac=[x.ze],x)),birim:'rota',bos:'Rota bulunamadı',bulucu:'vakit',amac:['Sahil','Orman','Göl'],bilgi:[30],cipUy:(x,i)=>x.et===['','KOŞU','YÜRÜYÜŞ','BİSİKLET'][i],
    kart:x=>[x.r,x.et,{ad:x.ad,puan:x.puan,yer:x.semt,ek:say(x.km)+' km'}],sira:[['Önerilen'],['En yakın',(a,b)=>(a.semt==='Kadıköy'?0:a.sehir==='İstanbul'?1:2)-(b.semt==='Kadıköy'?0:b.sehir==='İstanbul'?1:2)],['Kısadan uzuna',(a,b)=>a.km-b.km],['Uzundan kısaya',(a,b)=>b.km-a.km]],
    suz:[{k:'z',ad:'Zorluk',s:['Kolay','Orta','Zor'],uy:(x,v)=>x.zor===v},{k:'m',ad:'Mesafe',s:['5 km’ye kadar','5 – 10 km','10 km üstü'],uy:(x,v)=>v[0]==='1'?x.km>10:/kadar/.test(v)?x.km<=5:x.km>5&&x.km<=10},{k:'t',ad:'Yol',s:['Döngü','Gidiş dönüş','Tek yön'],uy:(x,v)=>x.tip===v},{k:'v',ad:'Vaktin',s:['20 dk','40 dk','60 dk'],uy:(x,v)=>rotaSure(x)<=parseInt(v)}]});},
  haller:[H('Rotalar, aşağı kayınca',e=>{q(e,'.kay').scrollTop=430;}),H('Rotalar, vaktine göre',e=>e.tanim.ey.vakit(e)),H('Rotalar, haritada',e=>LEY.haritaL(e))],
  ey:{...LEY,vakit:(e,b,v)=>{const s=v||'40',l=RL.filter(x=>rotaSure(x)<=+s).sort((a,b)=>rotaSure(b)-rotaSure(a));DF.pen(e,{bas:'Ne kadar vaktin var?',ic:`${seg('vakit',[['20','20 dk'],['40','40 dk'],['60','60 dk']],s)}<div style="height:8px"></div>${l.length?liste(l.slice(0,3).map(x=>satir('ac:'+x.s,kf(x.r),x.ad,`${say(x.km)} km · yaklaşık ${rotaSure(x)} dk`))):''}`,dug:btn('vakitTum:'+s,'Uyan rotaları göster','ana')});},
    vakitTum:(e,b,v)=>{e.s.gec={v:[v+' dk']};DF.kapat(e);listeCiz(e);q(e,'.kay').scrollTop=430;DF.bildir(e,`${v} dakikaya sığan rotalar.`,['Tümü',()=>{e.s.gec={};listeCiz(e);}]);}}
});
/* Yolun noktaları: [oran, ad, açıklama, simge] */
/* Örnek ara süreler: ortalaması gerçek tempoya eşittir */
const kmBol=k=>{const n=Math.min(12,Math.floor(k.km)),t=k.sn/k.km,o=[9,-4,-7,3,6,-7,2,5,-6,4,-8,3].slice(0,n),m=o.reduce((a,b)=>a+b,0)/n;return o.map(z=>Math.round(t+z-m));};
const nok=x=>[[0,x.bas,'Başlangıç','fa-location-dot'],[.3,'Su molası','Kısa bir yudum yeter','fa-bottle-water'],[.5,x.tip==='Gidiş dönüş'?'Dönüş noktası':'Yolun yarısı',x.tip==='Gidiş dönüş'?'Aynı yoldan geri':'Gücün yerindeyse tempoyu koru','fa-arrow-rotate-left'],[.8,'Son bölüm','Tempoyu artırabilirsin','fa-gauge-high'],[1,x.tip==='Tek yön'?x.bit:x.bas,'Bitiş','fa-flag-checkered']];
const kmYaz=k=>k<1?Math.round(k*100)*10+' m':say(k.toFixed(1))+' km';
/* İnternetsiz harita: kayıt kf-indir {slug:1}; süren indirme IND {slug:yüzde}. e._ind: galeri hâli */
const IND={}, mb=x=>Math.round(6+x.km*1.6), indir_=(e,x)=>e._ind&&e._ind[x.s]!==undefined?e._ind[x.s]:IND[x.s]!==undefined?IND[x.s]:al('kf-indir',{})[x.s]?100:-1;
const indSatir=(e,x)=>{const y=indir_(e,x);return y<0?satir('indir:'+x.s,ik('fa-download'),'İnternetsiz kullan',`Harita ve noktalar, ${mb(x)} MB`):y<100?`<div class="aa-satir" data-iy="${x.s}">${ik('fa-download')}<span class="yazi"><b data-yz>İndiriliyor, %${y}</b><span class="kf-indc">${cubuk(y)}</span></span>${d('indDur:'+x.s,'kf-uc',fa('fa-xmark'),'aria-label="İndirmeyi durdur"')}</div>`:satir('git:rota/indirilenler',`<span class="aa-ik ok">${fa('fa-circle-check')}</span>`,'İnternetsiz hazır',`${mb(x)} MB, cihazında`);};
const indCiz=e=>{if(!e||!e.isConnected)return;if(bol(e.p)[0]==='indirilenler'){cizY(e);return;}const k=q(e,'[data-ind]');if(k)k.innerHTML=indSatir(e,e.x);};
/* Açık pencerenin üstünü örtmesin: kapanınca söylenir */
const indHaber=(t,x)=>{const u=DF.ust1(t);if(!u)return;if(q(u,'.aa-pen,.df-sor')){setTimeout(()=>indHaber(t,x),700);return;}DF.bildir(u,`${x.ad} internetsiz hazır.`,null,'tamam');};
const indBasla=(e,s)=>{const x=bul(RL,s),t=e.tel;e._ind=null;IND[s]=0;indCiz(e);const z=setInterval(()=>{if(IND[s]===undefined){clearInterval(z);return;}IND[s]=Math.min(100,IND[s]+8);const u=DF.ust1(t);if(IND[s]>=100){clearInterval(z);delete IND[s];koy('kf-indir',{...al('kf-indir',{}),[s]:1});indHaber(t,x);}if(u&&u.tanim.id==='rota'){const y=IND[s],k=y===undefined?null:q(u,`[data-iy="${s}"]`);if(!k){indCiz(u);return;}/* yalnız sayı değişir, düğme yerinde kalır */const c=k.querySelector('.aa-cubuk i');c.style.width=y+'%';k.querySelector('[data-yz]').textContent=k.dataset.mb?`%${y} · ${Math.round(mb(x)*y/100)} / ${mb(x)} MB`:`İndiriliyor, %${y}`;}},160);};
const RB=[
  (x,e)=>`<div class="kf-harita duz" style="margin-top:4px">${sema(TIP[x.tip],x.ze)}${d('haritaAc','kf-ac','','aria-label="Haritayı aç"')}</div><div class="aa-liste" data-ind>${indSatir(e,x)}</div>${satirlar([['Başlangıç',x.bas],['Bitiş',x.bit],['Zemin',x.zemin],...(x.irtifa?[['Tırmanış',x.irtifa+' m']]:[])])}
    ${bas('Nokta nokta')}<ol class="kf-adim kf-nk">${nok(x).map(n=>`<li><i>${fa(n[3])}</i><span><b>${n[1]}</b><small>${n[0]?say((x.km*n[0]).toFixed(1))+'. km · ':''}${n[2]}</small></span></li>`).join('')}</ol>
    ${(()=>{const l=ARKADAS.filter(a=>!a.gizli&&a.id==='mert'&&x.s==='sahil');return l.length?bas('Bu yolu koşan arkadaşın')+liste(l.map(a=>satir('git:arkadas/'+a.id,av(a.harf,a.r),a.ad,a.son))):'';})()}
    ${EL.some(y=>y.rota===x.s)?bas('Bu rotada etkinlik')+liste(EL.filter(y=>y.rota===x.s).map(y=>satir('git:etkinlik/'+y.s,kf(y.r),y.ad,`${y.uz} ${y.saat}`))):''}
    ${bas('Yakın rotalar','git:rotalar')}<div class="kf-yat">${RL.filter(y=>y!==x).sort((a,b)=>(b.sehir===x.sehir)-(a.sehir===x.sehir)).slice(0,4).map(y=>fk('git:rota/'+y.s,y.r,y.ad,`${say(y.km)} km · ${y.semt}`,'width:184px;height:210px')).join('')}</div>`,
  x=>`<div style="height:4px"></div>${bilgi('fa-sun','En iyi zaman',x.zaman)}${bilgi('fa-triangle-exclamation','Dikkat et',x.uyar)}${bilgi('fa-shoe-prints','Zemin',x.zemin)}`,
  x=>`<div class="kf-puan"><b>${x.puan}</b><span>${yildiz(5)}<small>${x.yor} yorum</small></span></div>${yorumlar([['Mert Kaya',5,x.metin.split('. ')[0].replace(/\.$/,'')+'. Haftada iki kez geliyorum.','M']])}`];
const tamamR=x=>al('kf-rota',{})[x.s];
const sureYaz=s=>`${String(Math.floor(s/60)).padStart(2,'0')}.${String(Math.floor(s%60)).padStart(2,'0')}`;
DF.ekran('rota',{ad:'Rota',grup:'Keşfet',sira:13,tur:'tam',s:'kf',ornek:'sahil',iskelet:'detay',
  bos:{ik:'fa-route',bas:'Bu rota kaldırılmış',metin:'Yol kapanmış ya da değişmiş olabilir.',dugme:['Rotalara dön','rotalar']},
  ciz(p,e){const [sl,as]=bol(p);e.tip='rota';
    if(sl==='indirilenler'){const L=RL.map(x=>[x,indir_(e,x)]).filter(x=>x[1]>=0),b=L.filter(x=>x[1]===100),su=L.filter(x=>x[1]<100),t=b.reduce((n,x)=>n+mb(x[0]),0);
      const k=(x,sag,alt,iy)=>`<div class="kf-in"${iy?` data-iy="${x.s}" data-mb="1"`:''}>${d('git:rota/'+x.s,'kf-inh',sema(TIP[x.tip],x.ze),`aria-label="${x.ad}"`)}<span class="yazi"><b>${x.ad}</b>${alt}</span>${sag}</div>`;
      return {ust:dolduBar('İnternetsiz rotalar'),ad:'İnternetsiz rotalar',koyu:1,ic:!L.length?bosK('fa-download','İndirdiğin rota yok','Haritayı önceden indir, sinyal olmayan yolda da yönünü bul.',btn('git:rotalar','Rotalara bak','ana')):`<div class="kf-gri kf-dep"><div><b>${t} MB</b><small>Dada Fit haritaları</small></div>${cubuk(Math.min(100,Math.max(4,t)))}</div><div class="aa-ic">
        ${su.length?`<h3 class="kf-h" style="margin-top:0">İndiriliyor</h3>${su.map(([x,y])=>k(x,d('indDur:'+x.s,'kf-uc',fa('fa-xmark'),`aria-label="${x.ad}, indirmeyi durdur"`),`${cubuk(y)}<small data-yz>%${y} · ${Math.round(mb(x)*y/100)} / ${mb(x)} MB</small>`,1)).join('')}`:''}
        ${b.length?`<h3 class="kf-h"${su.length?'':' style="margin-top:0"'}>Cihazında</h3>${b.map(([x])=>k(x,d('indSil:'+x.s,'kf-uc',fa('fa-trash-can'),`aria-label="${x.ad}, sil"`),`<small>${say(x.km)} km · ${mb(x)} MB</small>${etiket('Hazır','yesil')}`)).join('')}`:''}
        ${(()=>{const l=RL.filter(x=>indir_(e,x)<0).slice(0,3);return l.length?bas('Bunları da indir','git:rotalar')+liste(l.map(x=>satir('indir:'+x.s,kf(x.r),x.ad,`${say(x.km)} km · ${mb(x)} MB`,`<span class="kf-sd bos">İndir</span>`))):'';})()}</div>`};}
    const x=e.x=bul(RL,sl);
    if(as==='basla'){e.sn=e.sn||0;return {ham:`<div class="kf-canli"><div class="kf-ch">${sema(TIP[x.tip],x.ze,1)}</div><div class="kf-cu">${d('cik','kare koyu',fa('fa-xmark'),'aria-label="Rotadan çık"')}<span class="kf-ct"><b>${x.ad}</b><small data-dur>Kayıt sürüyor</small></span>${d('ses','kare koyu',fa(al('kf-ses',true)?'fa-volume-high':'fa-volume-xmark'),`aria-label="Sesli bilgi" aria-pressed="${!!al('kf-ses',true)}"`)}</div>
      <div class="kf-sn" data-sira aria-live="polite"></div>
      <div class="kf-ck"><div class="kf-cb"><b data-km>0,00</b><small>/ ${say(x.km)} km</small></div>${cubuk(0)}<div class="kf-uclu"><div><b data-sn>00.00</b><small>Süre</small></div><div><b data-tp>${sureYaz(rotaSure(x)/x.km*60)}</b><small>Tempo, dk/km</small></div><div><b data-kl>${rotaSure(x)} dk</b><small>Kalan</small></div></div>${ikili(btn('duraklat','Duraklat','','fa-pause'),btn('bitir','Bitir','ana','fa-flag-checkered'))}</div></div>`,ust:'',koyu:0};}
    if(as==='bitti'){const k=tamamR(x)||{km:x.km,sn:rotaSure(x)*60};return {ust:'',koyu:1,ad:x.ad,ic:`${`<div class="aa-hero kf-bh" style="height:380px"><div class="foto" style="${bg(x.r)}"></div><div class="kaplama"></div><div class="ms-yz"><small>${x.ad}</small><h2>${k.km>=x.km?'Rotayı tamamladın':'Kaydedildi'}</h2></div></div>`}<div class="aa-ic"><div class="kf-uclu buyuk"><div><b>${say(k.km)}</b><small>km</small></div><div><b>${sureYaz(k.sn)}</b><small>süre</small></div><div><b>${sureYaz(k.sn/k.km)}</b><small>dk/km</small></div></div>
      <div class="kf-harita duz kf-ozh">${sema(TIP[x.tip],x.ze)}</div>${k.km>=2?`${bas('Kilometre kilometre')}<ol class="kf-kmk">${kmBol(k).map((n,i,l)=>`<li><b>${i+1}</b>${cubuk(Math.round(Math.min(...l)/n*100))}<span>${sureYaz(n)}</span></li>`).join('')}</ol>`:''}
      ${bas('Nasıldı?')}${seg('his',[['0','Kolay'],['1','Tam kararında'],['2','Zor']],k.his||'1')}<div style="height:12px"></div>${anahtar('anahtar:kf-goster','Arkadaşlarım görsün','Mesafe ve süre görünür, konum görünmez',al('kf-goster',true))}${liste([satir('git:enerji-defterim',ik('fa-fire-flame-simple'),'Enerji Defterim','Bu hareketi günlüğünde gör')])}</div>`,alt:btn('paylas','Paylaş','','fa-share-nodes')+btn('geri','Kaydet ve kapat','ana')};}
    const t=tamamR(x);return detay1(e,{img:x.r,eyebrow:x.et,ad:x.ad,meta:[['fa-location-dot',`${x.semt}, ${x.sehir}`]],ozet:[['fa-route','Mesafe',say(x.km)+' km',x.tip],['fa-gauge-high','Zorluk',x.zor,x.irtifa?x.irtifa+' m tırmanış':'Yokuş az'],['fa-stopwatch','Süre',rotaSure(x)+' dk',x.et==='YÜRÜYÜŞ'?'yürüyerek':x.et==='BİSİKLET'?'bisikletle':'koşarak']],cip:x.cip,metin:x.metin,sekme:['Genel Bakış','İpuçları','Yorumlar'],altIk:[['fa-circle-check',''],['fa-comment-dots',x.yor],['fa-map','']],eylem:['fa-play','Başlat']},
      {bol:RB,alt:[['tamamlandi',t?'Tamamlandı':'Bu rotayı tamamladım',!!t],['bolum:2',x.yor+' yorum'],['haritaAc','Haritada gör']],ey:'baslat'});},
  kur(e,p){if(bol(p)[0]==='indirilenler'){e.classList.remove('tur-tam');e.classList.add('tur-alt');return;}const as=bol(p)[1];if(as==='bitti'){e.classList.add('alt-var');return;}if(as!=='basla')return;REY.isle(e);e._t=setInterval(()=>{if(!e.isConnected){clearInterval(e._t);return;}if(!e.dur){e.sn++;REY.isle(e);}},1000);},
  haller:[H('Rota, aşağı kayınca',e=>{q(e,'.kay').scrollTop=380;}),H('Rota, başlat',e=>REY.baslat(e)),H('Rota, yoldayken',e=>{e.sn=1140;REY.isle(e);},{p:'sahil/basla'}),H('Rota, noktaya yaklaşırken',e=>{e.sn=930;REY.isle(e);},{p:'sahil/basla'}),H('Rota, duraklatıldı',e=>{e.sn=1140;REY.isle(e);REY.duraklat(e,q(e,'[data-e=duraklat]'));},{p:'sahil/basla'}),H('Rota, erken bitirme',e=>{e.sn=1140;REY.isle(e);REY.bitir(e);},{p:'sahil/basla'}),{ad:'Rota özeti',p:'sahil/bitti'},H('Rota, konum izni kapalı',e=>REY.konumYok(e)),H('Rota, haritası indiriliyor',e=>{e._ind={sahil:62};indCiz(e);q(e,'.kay').scrollTop=380;}),H('Rota, internetsiz indirildi',e=>{e._ind={sahil:100};indCiz(e);q(e,'.kay').scrollTop=380;}),H('İnternetsiz rotalar',e=>{e._ind={sahil:100,'neset-suyu':100,eymir:62};RL.slice(3).forEach(x=>e._ind[x.s]=-1);cizY(e);},{p:'indirilenler'}),H('İnternetsiz rotalar, boş',e=>{e._ind={};RL.forEach(x=>e._ind[x.s]=-1);cizY(e);},{p:'indirilenler'}),{ad:'Başka bir rota',p:'eymir'}],
  ey:{...ORT,
    indir:(e,b,s)=>indBasla(e,s), indDur:(e,b,s)=>{if(e._ind)e._ind={...e._ind,[s]:-1};delete IND[s];indCiz(e);DF.bildir(e,'İndirme durduruldu.',()=>indBasla(e,s));},
    indSil:(e,b,s)=>{const x=bul(RL,s);DF.sor(e,{ik:'fa-trash-can',bas:'Haritayı silelim mi?',metin:`${x.ad} için ${mb(x)} MB yer açılır. Yeniden indirebilirsin.`,evet:'Sil',hayir:'Vazgeç',yikici:1,tamam:()=>{if(e._ind)e._ind={...e._ind,[s]:-1};const k=al('kf-indir',{});delete k[s];koy('kf-indir',k);indCiz(e);DF.bildir(e,'Harita silindi.',()=>{if(e._ind)e._ind={...e._ind,[s]:100};koy('kf-indir',{...al('kf-indir',{}),[s]:1});indCiz(e);});}});},
    ses:(e,b)=>{const v=!al('kf-ses',true);koy('kf-ses',v);b.innerHTML=fa(v?'fa-volume-high':'fa-volume-xmark');b.setAttribute('aria-pressed',v);DF.bildir(e,v?'Sesli bilgi açık.':'Sesli bilgi kapalı.');},
    konumYok:e=>DF.pen(e,{bas:'Konum izni kapalı',ic:`<div class="kf-bos pen">${ik('fa-location-crosshairs')}<p>Mesafeni ve yolunu ölçmek için konum gerekir. İzin yalnız kayıt sürerken kullanılır.</p></div>`,dug:btn('kapat','Şimdi değil')+btn('konumVer','İzin ver','ana')}),
    konumVer:e=>{koy('kf-konum','acik');REY.baslat(e);},
    baslat:e=>al('kf-konum')==='kapali'?REY.konumYok(e):DF.pen(e,{bas:'Başlamadan önce',alt:`${e.x.ad} · ${say(e.x.km)} km`,ic:`<div class="kf-harita duz">${sema(TIP[e.x.tip],e.x.ze)}</div><div class="aa-liste">${anahtar('anahtar:kf-ses','Sesli bilgi','Her kilometrede mesafe ve tempo',al('kf-ses',true))}${anahtar('anahtar:kf-oto','Durunca kendiliğinden duraklat','Kırmızı ışıkta süre işlemez',al('kf-oto',true))}</div>`,dug:btn('yol','Başlangıca git')+btn('cikis','Başla','ana','fa-play')}),
    cikis:e=>{DF.kapat(e);DF.git(e,`rota/${e.x.s}/basla`);},
    isle:e=>{const x=e.x,top=rotaSure(x)*60,o=Math.min(1,e.sn/top);q(e,'[data-km]').textContent=(x.km*o).toFixed(2).replace('.',',');q(e,'[data-sn]').textContent=sureYaz(e.sn);q(e,'[data-kl]').textContent=Math.ceil((top-e.sn)/60)+' dk';q(e,'.kf-ck .aa-cubuk i').style.width=o*100+'%';
      const y=q(e,'[data-yol]'),g=q(e,'[data-git]'),n=y.getPointAtLength(y.getTotalLength()*o),b=q(e,'[data-ben]');b.setAttribute('cx',n.x);b.setAttribute('cy',n.y);
      const N=nok(x).find(z=>z[0]>o)||nok(x)[4],f=x.km*(N[0]-o),yk=f<.25&&N[0]<1&&o>0,K=q(e,'[data-sira]'),yz=`${N[1]}|${yk}`;if(K.dataset.y!==yz){K.dataset.y=yz;K.classList.toggle('yakin',yk);K.innerHTML=`${ik(N[3])}<span class="yazi"><small>${yk?'Yaklaşıyorsun':'Sıradaki nokta'}</small><b>${N[1]}</b></span><strong data-uz></strong>`;}q(e,'[data-uz]').textContent=kmYaz(Math.max(0,f));
      g.setAttribute('opacity',o>0?1:0);g.setAttribute('stroke-dasharray',`${o*100} 100`);if(o>=1)REY.sonla(e,x.km);},
    duraklat:(e,b)=>{e.dur=!e.dur;b.innerHTML=e.dur?`${fa('fa-play')} Sürdür`:`${fa('fa-pause')} Duraklat`;q(e,'[data-dur]').textContent=e.dur?'Duraklatıldı':'Kayıt sürüyor';q(e,'.kf-canli').classList.toggle('durdu',e.dur);},
    bitir:e=>{const x=e.x,k=x.km*Math.min(1,e.sn/(rotaSure(x)*60));DF.pen(e,{bas:'Rotayı bitirelim mi?',ic:`<p class="df-p">Yolun ${say((x.km-k).toFixed(1))} kilometresi duruyor. Telefonun mesafeyi eksik ölçtüyse tamamladım diyebilirsin.</p>`,dug:btn('sonla:az','Böyle kaydet')+btn('sonla:tam','Tamamladım','ana')});},
    sonla:(e,b,a)=>{const x=e.x,km=a==='az'?Math.max(.1,Math.round(x.km*e.sn/(rotaSure(x)*60)*10)/10):x.km,k=al('kf-rota',{});clearInterval(e._t);k[x.s]={km,sn:a==='az'?Math.max(e.sn,36):rotaSure(x)*60};koy('kf-rota',k);DF.git(e,`rota/${x.s}/bitti`,{yerine:1});},
    cik:e=>e.sn<5?DF.geri(e):DF.sor(e,{ik:'fa-route',bas:'Rotadan çıkalım mı?',metin:'Bu kayıt silinir. Saklamak istersen Bitir’e dokun.',evet:'Sil ve çık',hayir:'Devam et',yikici:1,tamam:()=>{clearInterval(e._t);DF.geri(e);}}),
    geri:e=>bol(e.p)[1]==='basla'?REY.cik(e):DF.geri(e),
    his:(e,b,v)=>{DF.tek(b);const k=al('kf-rota',{});if(k[e.x.s]){k[e.x.s].his=v;koy('kf-rota',k);}},
    tamamlandi:(e,b)=>{const k=al('kf-rota',{}),v=!k[e.x.s];if(v)k[e.x.s]={km:e.x.km,sn:rotaSure(e.x)*60};else delete k[e.x.s];koy('kf-rota',k);b.classList.toggle('on',v);DF.bildir(e,v?'Tamamladığın rotalara eklendi.':'Tamamladığın rotalardan çıktı.',null,v?'tamam':'');}}
});
const REY=DF.ekranlar.rota.ey;

/* ═════════ ŞEHİR LİGİ (L2 kökünün üst bölümü ve kâğıdı) ═════════ */
const ligCiz=e=>{const s=e.s=e.s||{h:0,sehir:al('kf-sehir',UYE.sehir)},l=LIG[s.h],i=l.findIndex(x=>x[0]===s.sehir),b=l[i],u=l[i-1],en=l[0][1];
  return `<div class="seg" role="tablist">${['Bu hafta','Geçen hafta'].map((t,n)=>d('hafta:'+n,n===s.h?'on':'',t,`role="tab" aria-selected="${n===s.h}"`)).join('')}</div>
   <div class="kf-ben"><span class="kf-no">${i+1}</span><span class="yazi"><b>${b[0]}</b><small>Kişi başı ${b[1]} dk${u?`, bir üst sıraya ${u[1]-b[1]} dk`:', ligin zirvesinde'}</small></span>${d('sehirSec','btn sm','Değiştir','style="flex:0 0 92px"')}</div>
   <div class="kf-kursu">${[1,0,2].map(n=>`<div class="aa-fk s${n+1}" style="${bg([R.kosucular,P.yolbisiklet,R.yuruyus][n])}"><span class="kf-md">${n+1}</span><span class="yz"><b>${l[n][0]}</b><small>${l[n][1]} dk</small></span></div>`).join('')}</div>
   <ol class="kf-lig">${l.map((x,n)=>{const f=x[2]-(n+1);return `<li class="${n===i?'ben':''}"><span class="kf-no">${n+1}</span><span class="yazi"><span><b>${x[0]}</b><em>${x[1]} dk</em></span>${cubuk(Math.round(x[1]/en*100))}</span><span class="tr ${f>0?'yuk':f<0?'as':''}" aria-label="${f>0?f+' sıra yükseldi':f<0?-f+' sıra düştü':'sırası aynı'}">${f?fa(f>0?'fa-caret-up':'fa-caret-down')+Math.abs(f):'–'}</span></li>`;}).join('')}</ol>
   <div class="df-bilgi">${ik('fa-person-running')}<span class="yazi"><b>Bu hafta ${BUGUN.dakika[0]} dakika kattın</b><small>${UYE.sehir} için 3 antrenman</small></span></div>
   ${d('git:antrenman','btn ana kf-tm',`${fa('fa-play')} Bugün de katkı yap`)}
   ${bas(`${UYE.sehir}’da bu hafta sonu`,'git:etkinlikler')}<div class="kf-yat">${EL.slice(0,2).map(y=>fk('git:etkinlik/'+y.s,y.r,y.ad,`${y.t} · ${y.semt}`,'width:216px;height:220px')).join('')}${fk('git:rota/sahil',R.yol,'Moda Sahil turu','Rota · 5,5 km','width:216px;height:220px')}</div>`;};
DF.ekran('sehir-ligi',{ad:'Şehir Ligi',grup:'Keşfet',sira:14,tur:'tam',s:'kf',iskelet:'liste',
  bos:{ik:'fa-city',bas:'Lig ilk katılımcılarını bekliyor',metin:'Yeterli katılımcısı olan şehirler listelenir. İlk adımı sen at.',dugme:['Bugünkü antrenman','antrenman']},
  ciz(p,e){const x=kokEl('liste2',{liste2:Object.assign({},M.liste2,{img:P.galata,baslik:'Şehir Ligi',sayac:[['41 dk','İzmir önde'],['4.','sıradasın'],['2 gün','kaldı']],kisi:A0,diger:[]})}),k=x.querySelectorAll('.ls-ust .kare');dok(k[0],'geri','Geri');dok(k[1],'git:menu','Menü');
    const g=x.querySelector('.ls-kagit');g.innerHTML=`<div class="kf-lb"><h3>Şehrin için hareket et</h3>${d('nasil','kf-uc',fa('fa-circle-question'),'aria-label="Sıralama nasıl hesaplanır?"')}</div><div data-lig>${ligCiz(e)}</div>`;x.querySelector('.kay').classList.add('aa-kay');return {ham:x.innerHTML,ust:'',koyu:1};},
  haller:[H('Şehir Ligi, aşağı kayınca',e=>{q(e,'.kay').scrollTop=400;}),H('Şehir Ligi, geçen hafta',e=>LIEY.hafta(e,null,1)),H('Şehir Ligi, şehrini seç',e=>LIEY.sehirSec(e)),H('Şehir Ligi, nasıl hesaplanır',e=>LIEY.nasil(e))],
  ey:{tazele:e=>{q(e,'[data-lig]').innerHTML=ligCiz(e);}, hafta:(e,b,h)=>{e.s.h=+h;LIEY.tazele(e);const l=LIG[e.s.h];q(e,'.ls-sayac').innerHTML=[[l[0][1]+' dk',l[0][0]+(e.s.h?' birinci':' önde')],[l.findIndex(x=>x[0]===UYE.sehir)+1+'.',e.s.h?'bitirdin':'sıradasın'],e.s.h?['26 Eki','– 1 Kas']:['2 gün','kaldı']].map(x=>`<span><b>${x[0]}</b> ${x[1]}</span>`).join('');},
    sehirSec:e=>DF.pen(e,{bas:'Hangi şehri görmek istersin?',ic:`<div class="kf-sec">${LIG[0].map(x=>secenek('sehirOk:'+x[0],x[0],x[0]===UYE.sehir?'Katkın bu şehre yazılır':'',x[0]===e.s.sehir)).join('')}</div>`}),
    sehirOk:(e,b,s)=>{e.s.sehir=s;koy('kf-sehir',s);DF.kapat(e);LIEY.tazele(e);},
    nasil:e=>DF.pen(e,{bas:'Sıralama nasıl hesaplanır?',ic:`${bilgi('fa-scale-balanced','Kişi başı ortalama','Kalabalık şehir değil, hareket eden şehir öne geçer.')}${bilgi('fa-calendar-week','Her pazartesi yeniden','Hafta pazar gecesi kapanır, sıralama sıfırlanır.')}${bilgi('fa-user-shield','Adın görünmez','Yalnız toplam dakikan şehrine eklenir.')}`,dug:btn('kapat','Anladım','ana')})}
});
const LIEY=DF.ekranlar['sehir-ligi'].ey;

/* ═════════ BAŞVURU VE ÖNERİ FORMLARI ═════════
   Alan türleri: yazi, metin, cip, sec, liste, say, saatler, gun, saat, dosya, acik, onay. Her alan: k (ad), etiket, zor (boşsa hata), bak(v,hepsi) (hata yazısı). */
const kacis=s=>String(s===undefined||s===null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const hTel=v=>v?DF.telHata(v):'', hEp=v=>v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'E-posta adresini kontrol et.':'', hUz=n=>v=>v&&v.trim().length<n?`En az ${n} karakter yaz.`:'';
const AYAD=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], GAD=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const tarihYaz=v=>{const [y,a,g]=v.split('-').map(Number);return `${GAD[new Date(y,a-1,g).getDay()]} ${g} ${AYAD[a-1]}${y===2026?'':' '+y}`;};
const SEHIR=['İstanbul','Ankara','İzmir','Bursa','Antalya','Eskişehir','Adana','Konya','Gaziantep','Kocaeli','Mersin','Muğla','Samsun','Trabzon'];
const UCRET=[['₺','Uygun'],['₺₺','Orta'],['₺₺₺','Üst']];
const KISI=[{t:'yazi',k:'ad',etiket:'Ad soyad',zor:'Adını ve soyadını yaz.',bak:hUz(4),ek:'autocomplete="name"'},{t:'yazi',k:'tel',etiket:'Telefon',tip:'tel',zor:'Telefon numaranı yaz.',bak:hTel,ek:'autocomplete="tel" inputmode="tel"'},{t:'yazi',k:'eposta',etiket:'E-posta',tip:'email',zor:'E-posta adresini yaz.',bak:hEp,ek:'autocomplete="email"',not:'Sonucu buraya yazarız.'}];
const uyeBilgi=()=>al('misafir',0)?{}:{ad:UYE.ad,tel:UYE.tel,eposta:UYE.eposta};
const FRM={
 antrenor:{ad:'Antrenör başvurusu',rota:'antrenor-ol/basvuru',git:'antrenor-ol/gonderildi',dug:'Başvuruyu gönder',ilk:()=>({...uyeBilgi(),sehir:al('misafir',0)?'':UYE.sehir,yil:1}),adim:[
  {b:'Seni tanıyalım',a:[{t:'dosya',k:'foto',etiket:'Profil fotoğrafı',ik:'fa-camera',dug:'Fotoğraf seç',not:'Yüzünün net göründüğü bir kare.',kabul:'image/*',zor:'Profil fotoğrafını ekle.'},...KISI,{t:'liste',k:'sehir',etiket:'Şehir',l:SEHIR,zor:'Şehrini seç.'}]},
  {b:'Nasıl çalışıyorsun?',a:[{t:'cip',k:'uz',etiket:'Uzmanlık alanların',coklu:5,not:'En çok 5 alan seç.',l:['Güç ve kondisyon','Mobilite ve pilates','Evde antrenman','Kilo yönetimi','Başlangıç','Duruş ve esneklik','Koşu ve dayanıklılık','Doğum sonrası','İleri yaş'],zor:'En az bir alan seç.'},{t:'sec',k:'tip',etiket:'Çalışma şeklin',l:[['Yüz yüze','fa-location-dot','Salonda ya da açık alanda'],['Online','fa-video','Görüntülü ders, uzaktan plan'],['İkisi de','fa-shuffle','Danışana göre değişir']],zor:'Çalışma şeklini seç.'}]},
  {b:'Belgen ve deneyimin',p:'Diploma istemiyoruz. Geçerli bir antrenörlük belgesi yeterli.',a:[{t:'dosya',k:'belge',etiket:'Antrenörlük belgen',ik:'fa-file-arrow-up',dug:'Belge seç',not:'PDF ya da fotoğraf, en çok 10 MB.',kabul:'application/pdf,image/*',coklu:1,zor:'Antrenörlük belgeni ekle.'},{t:'say',k:'yil',etiket:'Deneyimin',birim:'yıl',en:0,cok:40},{t:'yazi',k:'kurum',etiket:'Belgeyi veren kurum',ist:1},{t:'yazi',k:'salon',etiket:'Çalıştığın salon',ist:1}]},
  {b:'Kendini anlat',a:[{t:'metin',k:'bio',etiket:'Kısa tanıtım',ipucu:'Nasıl çalışırsın, kimlere uygunsun?',cok:600,zor:'Birkaç cümleyle kendini anlat.',bak:hUz(40)},{t:'yazi',k:'web',etiket:'Sosyal medya ya da site',ist:1,ipucu:'ornek.com'},{t:'onay',k:'dogru',yazi:'Belgem bana ait, geçerliliği kontrol edilebilir.',zor:'Devam etmek için onayla.'},{t:'onay',k:'soz',yazi:'[Antrenör Sözleşmesi](sozlesme)’ni ve [KVKK Aydınlatma Metni](aydinlatma)’ni okudum.',zor:'Metinleri okuyup onayla.'}]}]},
 isletme:{ad:'Salon ekle',rota:'isletme-ekle',git:'isletme-ekle/gonderildi',dug:'Başvuruyu gönder',ilk:()=>({il:'',brans:[],saatler:{},...((u)=>({yetkili:u.ad,tel:u.tel,eposta:u.eposta}))(uyeBilgi())}),adim:[
  {b:'Salonun',a:[{t:'yazi',k:'salon',etiket:'Salon adı',zor:'Salonun adını yaz.',bak:hUz(2)},{t:'cip',k:'brans',etiket:'Branşlar',coklu:9,l:['Fitness','Pilates','Yoga','Yüzme','Boks','Fonksiyonel','Dans','Tenis'],zor:'En az bir branş seç.'},{t:'liste',k:'il',etiket:'Şehir',l:SEHIR,zor:'Şehri seç.'},{t:'yazi',k:'ilce',etiket:'İlçe',zor:'İlçeyi yaz.'},{t:'yazi',k:'adres',etiket:'Açık adres',ipucu:'Mahalle, cadde, no',zor:'Adresi yaz.',bak:hUz(8)}]},
  {b:'Yetkili kişi',p:'Başvuruyla ilgili bu kişiyi ararız. Salon sayfasında görünmez.',a:[{...KISI[0],k:'yetkili',zor:'Yetkilinin adını yaz.'},KISI[1],KISI[2],{t:'yazi',k:'web',etiket:'Web sitesi',ist:1,ipucu:'ornek.com'}]},
  {b:'Saatler ve olanaklar',p:'Şimdi boş bırakabilir, onaydan sonra ekleyebilirsin.',a:[{t:'saatler',k:'saatler',etiket:'Çalışma saatleri'},{t:'cip',k:'fiyat',etiket:'Aylık üyelik',l:UCRET.map(x=>x[1])},{t:'cip',k:'olanak',etiket:'Olanaklar',coklu:9,l:['Duş','Otopark','Kafe','Havuz','Dolap','Engelli erişimi']},{t:'acik',k:'deneme',etiket:'Ücretsiz deneme dersi',alt:'Talepler panelinden onaylanır'},{t:'acik',k:'kadin',etiket:'Kadınlara özel saat',alt:'Salon sayfasında gösterilir'}]},
  {b:'Fotoğraf ve onay',a:[{t:'dosya',k:'foto',etiket:'Salon fotoğrafları',ist:1,ik:'fa-camera',dug:'Fotoğraf seç',not:'Salonun boş hâli, yatay çekilmiş kareler.',kabul:'image/*',coklu:1},{t:'dosya',k:'belge',etiket:'Yetki belgesi',ik:'fa-file-arrow-up',dug:'Belge seç',not:'Vergi levhası ya da imza sirküleri.',kabul:'application/pdf,image/*',zor:'Yetki belgesini ekle.'},{t:'onay',k:'dogru',yazi:'Bu salonun sahibi ya da yetkilisiyim, bilgiler doğru.',zor:'Göndermek için onayla.'}]}]},
 sahip:{ad:'Bu salon benim',rota:'isletme-ekle/sahiplen',git:'isletme-ekle/sahiplenildi',dug:'Talebi gönder',ilk:()=>({...uyeBilgi()}),adim:[
  {b:'Salonunu seç',p:'Yetkili olduğunu belgeyle göster, salonun bilgilerini sen yönet.',a:[{t:'liste',k:'salon',etiket:'Salon',l:SL.map(x=>x.ad),alt:SL.map(x=>`${x.yer}, ${x.sehir}`),zor:'Salonunu seç.'},{t:'cip',k:'gorev',etiket:'Görevin',l:['Sahibiyim','Müdürüyüm','Yetkiliyim'],zor:'Görevini seç.'},...KISI,{t:'dosya',k:'belge',etiket:'Yetki belgesi',ik:'fa-file-arrow-up',dug:'Belge seç',not:'Vergi levhası ya da imza sirküleri.',kabul:'application/pdf,image/*',zor:'Yetki belgesini ekle.'},{t:'onay',k:'dogru',yazi:'Bu salonun sahibi ya da yetkilisiyim.',zor:'Göndermek için onayla.'}]}]},
 etkinlik:{ad:'Etkinlik öner',rota:'etkinlik-oner',git:'etkinlik-oner/gonderildi',dug:'Öneriyi gönder',ilk:()=>({sehir:UYE.sehir,ucret:'Ücretsiz',...((u)=>({eposta:u.eposta}))(uyeBilgi())}),adim:[
  {b:'Ne, nerede, ne zaman?',a:[{t:'yazi',k:'ad',etiket:'Etkinliğin adı',ipucu:'Pazar sabahı sahil koşusu',zor:'Etkinliğe bir ad ver.',bak:hUz(5)},{t:'cip',k:'tur',etiket:'Türü',l:['Koşu','Yürüyüş','Bisiklet','Yoga','Atölye','Turnuva','Yüzme','Diğer'],zor:'Türünü seç.'},{t:'gun',k:'gun',etiket:'Gün',zor:'Günü seç.'},{t:'saat',k:'saat',etiket:'Başlangıç saati',zor:'Saati seç.'},{t:'liste',k:'sehir',etiket:'Şehir',l:SEHIR,zor:'Şehri seç.'},{t:'yazi',k:'yer',etiket:'Buluşma yeri',ipucu:'Park, salon ya da adres',zor:'Buluşma yerini yaz.'}]},
  {b:'Biraz daha bilgi',a:[{t:'cip',k:'ucret',etiket:'Katılım',l:['Ücretsiz','Ücretli']},{t:'yazi',k:'tl',etiket:'Ücret, TL',tip:'text',ek:'inputmode="numeric"',var_:v=>v.ucret==='Ücretli',zor:'Ücreti yaz.',bak:v=>v&&!/^\d[\d.]*$/.test(v)?'Yalnız sayı yaz.':''},{t:'metin',k:'metin',etiket:'Etkinliği anlat',ipucu:'Kimlere uygun, ne kadar sürer, yanına ne alınır?',cok:500,zor:'Birkaç cümleyle anlat.',bak:hUz(20)},{t:'yazi',k:'web',etiket:'Duyuru bağlantısı',ist:1,ipucu:'ornek.com'},{t:'dosya',k:'foto',etiket:'Fotoğraf',ist:1,ik:'fa-camera',dug:'Fotoğraf seç',not:'Üstünde yazı olmayan bir kare.',kabul:'image/*'},{t:'acik',k:'ben',etiket:'Düzenleyen benim',alt:'Katılanların sayısını sana bildiririz'},{...KISI[2],not:'Eksik bir şey olursa yazarız.'}]}]}};
const bos_=v=>v===undefined||v===null||v===''||v===false||Array.isArray(v)&&!v.length;
const alanGor=(a,v)=>!a.var_||a.var_(v);
const hataEm=h=>h?`<em role="alert">${fa('fa-circle-exclamation')} ${h}</em>`:'';
const grup=(a,ic,h,not)=>`<div class="kf-al${h?' hatali':''}" data-al="${a.k}" role="group" aria-label="${a.etiket}"><span class="kf-et">${a.etiket}${a.ist?' <i>isteğe bağlı</i>':''}</span>${ic}${hataEm(h)||(not||a.not?`<small>${not||a.not}</small>`:'')}</div>`;
const alici=(e,yaz,ip,i)=>d(e,'kf-alici'+(yaz?'':' bos'),`<span>${yaz||ip}</span>${fa(i||'fa-chevron-down')}`);
const SAATG=[['hi','Hafta içi','07.00','22.00'],['cmt','Cumartesi','09.00','20.00'],['paz','Pazar','09.00','18.00']];
function alanCiz(a,v,h){const x=v[a.k];
  if(a.t==='yazi')return `<div data-al="${a.k}">${girdi({ad:a.k,etiket:a.etiket+(a.ist?' <i>isteğe bağlı</i>':''),tip:a.tip,deger:kacis(x),ipucu:a.ipucu,not:a.not,hata:h,ek:a.ek})}</div>`;
  if(a.t==='metin')return `<div data-al="${a.k}">${girdi({ad:a.k,etiket:a.etiket,tip:'metin',deger:kacis(x),ipucu:a.ipucu,hata:h,ek:`maxlength="${a.cok}"`})}<small class="kf-say" data-say="${a.k}">${(x||'').length} / ${a.cok}</small></div>`;
  if(a.t==='cip')return grup(a,`<div class="kf-sar">${a.l.map(y=>{const on=a.coklu?(x||[]).includes(y):x===y;return d(`fcip:${a.k}|${y}`,'cip'+(on?' on':''),y,`aria-pressed="${on}"`);}).join('')}</div>`,h);
  if(a.t==='sec')return grup(a,`<div class="kf-sec">${a.l.map(y=>secenek(`fcip:${a.k}|${y[0]}`,y[0],y[2],x===y[0],ik(y[1]))).join('')}</div>`,h);
  if(a.t==='liste')return grup(a,alici('flist:'+a.k,kacis(x),'Seç'),h);
  if(a.t==='gun')return grup(a,alici('fgun:'+a.k,x&&tarihYaz(x),'Takvimden seç','fa-calendar-days'),h);
  if(a.t==='saat')return grup(a,alici('fsaat:'+a.k,x,'Saat seç','fa-clock'),h);
  if(a.t==='say')return `<div class="kf-al" data-al="${a.k}"><div class="kf-kac"><span class="yazi"><b>${a.etiket}</b><small>${x} ${a.birim}</small></span>${d(`fsay:${a.k}|-1`,'',fa('fa-minus'),`aria-label="Azalt"${x<=a.en?' disabled':''}`)}<b>${x}</b>${d(`fsay:${a.k}|1`,'',fa('fa-plus'),`aria-label="Artır"${x>=a.cok?' disabled':''}`)}</div></div>`;
  if(a.t==='saatler')return grup(a,liste(SAATG.map(g=>{const y=(x||{})[g[0]];return satir(`facik:${a.k}|${g[0]}`,'',g[1],'',`<span class="kf-sd${y?'':' bos'}">${y||'Ekle'}</span>${fa('fa-chevron-right')}`);})),h);
  if(a.t==='dosya')return grup(a,`${(x||[]).length?`<div class="aa-liste">${x.map((y,i)=>`<div class="aa-satir">${y.u?`<span class="aa-kf" style="${bg(y.u)}"></span>`:ik(/pdf$/i.test(y.ad)?'fa-file-pdf':'fa-image')}<span class="yazi"><b>${kacis(y.ad)}</b><small>${y.mb}</small></span>${d(`fsil:${a.k}|${i}`,'kf-uc',fa('fa-xmark'),`aria-label="${kacis(y.ad)}, kaldır"`)}</div>`).join('')}</div>`:''}${!(x||[]).length||a.coklu?d('fdosya:'+a.k,'kf-yuk',`${fa((x||[]).length?'fa-plus':a.ik)}<b>${(x||[]).length?'Bir tane daha ekle':a.dug}</b>`):''}<input type="file" data-fd="${a.k}" accept="${a.kabul}" ${a.coklu?'multiple':''} hidden>`,h);
  if(a.t==='acik')return `<div class="kf-al bit" data-al="${a.k}">${anahtar('facma:'+a.k,a.etiket,a.alt,x)}</div>`;
  return `<div class="kf-al${h?' hatali':''}" data-al="${a.k}"><div class="kf-sec">${/\]\(/.test(a.yazi)?`<div class="hs-onay">${d('facma:'+a.k,'sec'+(x?' on':''),`<span class="aa-kutu">${fa('fa-check')}</span>`,`role="checkbox" aria-checked="${!!x}" aria-label="${DF.onayDuz(a.yazi)}"`)}<p data-e="facma:${a.k}">${DF.onayYazi(a.yazi)}</p></div>`:secenek('facma:'+a.k,a.yazi,'',x,'',1)}</div>${hataEm(h)}</div>`;}
const formCiz=(e,id,ust)=>{const S=e.F=FRM[id];e.fid=id;if(!e.s||e.s.fid!==id){const t=e.temiz?null:al('kf-form-'+id);e.s={fid:id,adim:0,v:Object.assign(S.ilk(),t||{}),h:{},eski:!!t};}
  const s=e.s,a=S.adim[s.adim],son=s.adim===S.adim.length-1;
  return {ad:S.ad,ic:`<div class="aa-ic kf-form">${ust&&!s.adim?ust:''}${S.adim.length>1?`<div class="kf-ilerle" role="img" aria-label="${s.adim+1} / ${S.adim.length}. bölüm">${S.adim.map((_,i)=>`<i class="${i<=s.adim?'on':''}"></i>`).join('')}</div>`:''}<h2>${a.b}</h2>${a.p?`<p class="df-p">${a.p}</p>`:''}${Object.keys(s.h).length>1?`<div class="df-bilgi kf-hb" role="alert">${ik('fa-circle-exclamation')}<span class="yazi"><b>${Object.keys(s.h).length} alan eksik</b><small>İşaretli yerleri tamamla.</small></span></div>`:''}${a.a.filter(x=>alanGor(x,s.v)).map(x=>alanCiz(x,s.v,s.h[x.k])).join('')}</div>`,
    alt:btn('fileri',son?S.dug:'Devam','ana')};};
const formYaz=e=>{const v={...e.s.v};['foto','belge'].forEach(k=>delete v[k]);if(!e.temiz)koy('kf-form-'+e.fid,v);};
const formKur=e=>{if(e._fk)return;e._fk=1;
  e.addEventListener('input',o=>{const y=o.target;if(!y.name||!e.F||y.closest('.aa-pen'))return;e.s.v[y.name]=y.value;formYaz(e);const c=q(e,`[data-say="${y.name}"]`);if(c)c.textContent=`${y.value.length} / ${y.maxLength}`;
    if(e.s.h[y.name]){delete e.s.h[y.name];const g=y.closest('.df-girdi');g.classList.remove('hatali');const m=g.querySelector('em');if(m)m.remove();}});
  e.addEventListener('change',o=>{const y=o.target;if(!y.dataset.fd)return;const k=y.dataset.fd,a=e.F.adim[e.s.adim].a.find(z=>z.k===k),L=[...y.files];const bk=L.find(f=>f.size>1e7);if(bk){DF.bildir(e,'Dosya 10 MB’tan büyük.',null,'hata');y.value='';return;}
    if(!L.length)return;const yeni=L.map(f=>({ad:f.name,mb:f.size>1e6?say((f.size/1e6).toFixed(1))+' MB':Math.max(1,Math.round(f.size/1e3))+' KB',u:/^image/.test(f.type)?URL.createObjectURL(f):''}));e.s.v[k]=a.coklu?(e.s.v[k]||[]).concat(yeni):yeni;delete e.s.h[k];formTaz(e);});
  if(e.s&&e.s.eski)setTimeout(()=>e.isConnected&&DF.bildir(e,'Yarım kalan formun açıldı.',['Baştan başla',()=>{koy('kf-form-'+e.fid,null);e.s=null;cizY(e,1);}]),350);};
const formTaz=(e,k)=>{const c=q(e,'.aa-kay'),y=c.scrollTop,o=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.e:'';formYaz(e);cizY(e);c.scrollTop=y;const n=qa(e,'[data-e]').find(z=>z.dataset.e===(k||o));if(n)n.focus({preventScroll:true});};
const alanBul=(e,k)=>e.F.adim[e.s.adim].a.find(x=>x.k===k), ikiye=a=>{const i=a.indexOf('|');return [a.slice(0,i),a.slice(i+1)];};
const formSec=(e,k,v)=>{e.s.v[k]=v;delete e.s.h[k];DF.kapat(e);formTaz(e);};
const saatL=(a,b)=>{const l=[];for(let t=a;t<=b;t+=.5)l.push(String(Math.floor(t)).padStart(2,'0')+(t%1?'.30':'.00'));return l;};
const FEY={
  fcip:(e,b,a)=>{const [k,v]=ikiye(a),x=alanBul(e,k);if(x.coklu){const l=(e.s.v[k]||[]).slice(),i=l.indexOf(v);if(i>=0)l.splice(i,1);else if(l.length>=x.coklu){DF.bildir(e,`En çok ${x.coklu} seçim yapabilirsin.`);return;}else l.push(v);e.s.v[k]=l;}else e.s.v[k]=v;delete e.s.h[k];formTaz(e,'fcip:'+a);},
  facma:(e,b,k)=>{e.s.v[k]=!e.s.v[k];delete e.s.h[k];formTaz(e,'facma:'+k);},
  fsay:(e,b,a)=>{const [k,n]=ikiye(a),x=alanBul(e,k);e.s.v[k]=Math.min(x.cok,Math.max(x.en,e.s.v[k]+ +n));formTaz(e,'fsay:'+a);},
  flist:(e,b,k)=>{const x=alanBul(e,k);DF.pen(e,{bas:x.etiket,ic:`<div class="kf-sec">${x.l.map((y,i)=>secenek(`fls:${k}|${y}`,y,x.alt?x.alt[i]:'',e.s.v[k]===y)).join('')}</div>`});}, fls:(e,b,a)=>formSec(e,...ikiye(a)),
  fgun:(e,b,k)=>{const v=e.s.v[k];e.ay=e.ay||(v?v.split('-').slice(0,2).map(Number):[2026,11]);const [y,m]=e.ay,ilk=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate();
    DF.pen(e,{bas:'Gün seç',ic:`<div class="kf-ayb">${d('fay:-1','kf-uc',fa('fa-chevron-left'),`aria-label="Önceki ay"${y===2026&&m===11?' disabled':''}`)}<b>${AYAD[m-1]} ${y}</b>${d('fay:1','kf-uc',fa('fa-chevron-right'),`aria-label="Sonraki ay"${y===2027&&m===10?' disabled':''}`)}</div><div class="kf-ay sec">${['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(z=>`<small>${z}</small>`).join('')}${'<span></span>'.repeat(ilk)}${Array.from({length:n},(_,i)=>{const g=i+1,t=`${y}-${m}-${g}`;return y===2026&&m===11&&g<=6?`<span class="gec">${g}</span>`:d(`fgs:${k}|${t}`,t===v?'on':'',String(g),`aria-label="${tarihYaz(t)}"`);}).join('')}</div>`});e.gk=k;},
  fay:(e,b,n)=>{let [y,m]=e.ay;m+=+n;if(m>12){m=1;y++;}if(m<1){m=12;y--;}e.ay=[y,m];FEY.fgun(e,null,e.gk);}, fgs:(e,b,a)=>formSec(e,...ikiye(a)),
  fsaat:(e,b,k)=>DF.pen(e,{bas:'Başlangıç saati',ic:`<div class="kf-saat">${saatL(6,21.5).map(t=>d(`fss:${k}|${t}`,e.s.v[k]===t?'on':'',t,`aria-pressed="${e.s.v[k]===t}"`)).join('')}</div>`}), fss:(e,b,a)=>formSec(e,...ikiye(a)),
  facik:(e,b,a)=>{const [k,g]=ikiye(a),G=SAATG.find(x=>x[0]===g);if(b){const v=((e.s.v[k]||{})[g]||'').split(' – ');e.sa={k,g,ac:v[1]?v[0]:G[2],kap:v[1]?v[1]:G[3],uc:'ac'};}const s=e.sa;
    DF.pen(e,{bas:G[1],ic:`${seg('fuc',[['ac','Açılış '+s.ac],['kap','Kapanış '+s.kap]],s.uc)}<div style="height:12px"></div><div class="kf-saat">${(s.uc==='ac'?saatL(5,14):saatL(14.5,24)).map(t=>d('fus:'+t,s[s.uc]===t?'on':'',t,`aria-pressed="${s[s.uc]===t}"`)).join('')}</div>`,dug:btn('fkapali','Kapalı')+btn('fsaatTamam','Kaydet','ana')});},
  fuc:(e,b,v)=>{e.sa.uc=v;FEY.facik(e,null,e.sa.k+'|'+e.sa.g);}, fus:(e,b,t)=>{e.sa[e.sa.uc]=t;if(e.sa.uc==='ac')e.sa.uc='kap';FEY.facik(e,null,e.sa.k+'|'+e.sa.g);},
  fsaatTamam:e=>{const s=e.sa;formSec(e,s.k,{...e.s.v[s.k],[s.g]:`${s.ac} – ${s.kap}`});}, fkapali:e=>{const s=e.sa;formSec(e,s.k,{...e.s.v[s.k],[s.g]:'Kapalı'});},
  fdosya:(e,b,k)=>q(e,`[data-fd="${k}"]`).click(), fsil:(e,b,a)=>{const [k,i]=ikiye(a),l=e.s.v[k].slice();l.splice(+i,1);e.s.v[k]=l;formTaz(e,'fdosya:'+k);},
  fileri:e=>{const s=e.s,S=e.F,a=S.adim[s.adim];s.h={};a.a.filter(x=>alanGor(x,s.v)).forEach(x=>{const v=s.v[x.k],m=bos_(typeof v==='string'?v.trim():v)?x.zor:x.bak?x.bak(v):'';if(m)s.h[x.k]=m;});
    if(Object.keys(s.h).length){cizY(e);const y=q(e,'.hatali');if(y){const n=y.closest('[data-al]')||y,k=q(e,'.aa-kay');k.scrollTop+=n.getBoundingClientRect().top-k.getBoundingClientRect().top-(Object.keys(s.h).length>1?110:40);const g=y.querySelector('input:not([type=file]),textarea,button');if(g)g.focus({preventScroll:true});}return;}
    if(s.adim<S.adim.length-1){s.adim++;cizY(e,1);return;}
    if(navigator.onLine===false){DF.bildir(e,'Bağlantı yok. Yazdıkların duruyor, sonra gönder.',null,'hata');return;}
    const v={...s.v};['foto','belge'].forEach(k=>{if(v[k])v[k]=v[k].map(x=>x.ad);});koy('kf-gitti-'+e.fid,v);koy('kf-form-'+e.fid,null);DF.git(e,S.git,{yerine:1});},
  geri:e=>{if(e.F&&e.s&&e.s.adim){e.s.adim--;e.s.h={};cizY(e,1);}else DF.geri(e);},
  geriCek:(e,b,id)=>DF.sor(e,{ik:'fa-rotate-left',bas:id==='etkinlik'?'Öneriyi geri çekelim mi?':'Başvuruyu geri çekelim mi?',metin:'İstediğin zaman yeniden gönderebilirsin.',evet:'Geri çek',hayir:'Vazgeç',yikici:1,tamam:()=>{koy('kf-gitti-'+id,null);const t=e.tel;DF.geri(e);setTimeout(()=>DF.bildir(DF.ust1(t),'Geri çekildi.',null,'tamam'),260);}})
};
/* Form kendi üst çubuğunu kullanır; tanıtım ekranı fotoğraflı açılır */
const altaCevir=e=>{e.classList.remove('tur-foto','tur-tam');e.classList.add('tur-alt','alt-var');};
const bosluk0=n=>e=>{e.temiz=1;e.s=null;cizY(e,1);if(n)n(e);};
const formDolu=(e,n,v)=>{e.temiz=1;e.s=null;cizY(e);e.s.adim=n;Object.assign(e.s.v,v||{});cizY(e,1);};
const GIDEN=(id,o)=>Object.assign({},o,al('kf-gitti-'+id)||{});

/* Antrenör ol */
DF.ekran('antrenor-ol',{ad:'Antrenör ol',grup:'Keşfet',sira:15,tur:'foto',s:'kf',iskelet:'form',
  bos:{ik:'fa-id-badge',bas:'Başvurular şu an kapalı',metin:'Açılınca haber verelim.',dugme:['Antrenörler','antrenorler']},
  ciz(p,e){if(p==='basvuru'){const c=formCiz(e,'antrenor');c.ust=dolduBar(c.ad);return c;}
    if(p==='gonderildi'){const v=GIDEN('antrenor',al('kf-gitti-antrenor')?{}:{ad:UYE.ad,uz:['Güç ve kondisyon','Kilo yönetimi'],tip:'İkisi de',sehir:'İstanbul',belge:['antrenorluk-belgesi.pdf']});
      return {ad:'Başvurun',ust:dolduBar('Başvurun'),ic:onay({ik:'fa-paper-plane',bas:'Başvurun bize ulaştı',metin:'Genellikle 2 ya da 3 iş gününde sonuçlanır.',r:R.antrenor,l:[['Ad',kacis(v.ad)],['Uzmanlık',kacis((v.uz||[]).join(', '))],['Çalışma şekli',kacis(v.tip)],['Şehir',kacis(v.sehir)],['Belge',kacis((v.belge||[]).join(', '))]],adim:[['Başvuru alındı','Bugün 17.10','ok'],['Belge kontrolü','Ekibimiz bakıyor','bek'],['Onaylı rozet','Profiline eklenir'],['Yayında','Antrenörler listesinde görünürsün']]}),alt:btn('geriCek:antrenor','Geri çek')+btn('yerine:antrenorler','Antrenörlere dön','ana')};}
    const var_=al('kf-gitti-antrenor');
    return {ic:`${DF.hero(R.antrenor,400,DF.heroYz('Antrenör ol','Danışanların seni burada bulsun','Belgeni yükle, onaylanınca listede yerini al.'))}<div class="aa-ic"><div class="aa-liste kf-ust0">${satir('',ik('fa-circle-check'),'Onaylı rozet','Profilinde güven işareti')}${satir('',ik('fa-magnifying-glass'),'Antrenörler listesinde yerin','Şehrine ve uzmanlığına göre bulunursun')}${satir('',ik('fa-user-group'),'Sana uygun danışanlar','Saatini ve ücretini sen belirlersin')}</div>
      ${bas('Nasıl ilerler?')}<ol class="kf-adim" style="margin-top:4px">${[['Formu doldur','Yaklaşık 5 dakika'],['Belgene bakarız','2 ya da 3 iş günü'],['Rozetini al','Profilin yayına girer']].map(x=>`<li><i></i><span><b>${x[0]}</b><small>${x[1]}</small></span></li>`).join('')}</ol>
      ${bas('Merak edilenler')}${liste([['Diploma gerekiyor mu?','Hayır. Geçerli bir antrenörlük ya da eğitmenlik belgesi yeterli.'],['Online çalışmak zorunda mıyım?','Hayır. Yalnız yüz yüze, yalnız online ya da ikisi birden çalışabilirsin.'],['Sonucu nasıl öğrenirim?','E-posta ve uygulama bildirimiyle haber veririz.'],['Başvurum reddedilirse ne olur?',''],['Başvuru ücretli mi?','']].map((x,i)=>satir('sss:'+i,'',x[0],'',fa('fa-plus'))))}</div>`,
      alt:var_?btn('git:antrenor-ol/gonderildi','Başvurumun durumu','ana'):btn('git:antrenor-ol/basvuru','Başvuruya başla','ana')};},
  kur(e,p){if(!p){erkenDol(e);return;}altaCevir(e);if(p==='basvuru')formKur(e);},
  haller:[H('Antrenör başvurusu, boş form',bosluk0(),{p:'basvuru'}),H('Antrenör başvurusu, eksik alanlar',e=>{formDolu(e,0,{ad:'',tel:'0532',eposta:'deniz@'});FEY.fileri(e);},{p:'basvuru'}),H('Antrenör başvurusu, uzmanlık',e=>formDolu(e,1,{uz:['Güç ve kondisyon','Kilo yönetimi'],tip:'İkisi de'}),{p:'basvuru'}),H('Antrenör başvurusu, belge eklendi',e=>formDolu(e,2,{belge:[{ad:'antrenorluk-belgesi.pdf',mb:'1,2 MB'}],yil:6}),{p:'basvuru'}),H('Antrenör başvurusu, onay verilmedi',e=>{formDolu(e,3,{bio:'Kuvvet ve form çalışması yapıyorum. Yeni başlayanlarla sabırlı ilerlerim.'});FEY.fileri(e);},{p:'basvuru'}),{ad:'Antrenör başvurusu, gönderildi',p:'gonderildi'}],
  ey:{...FEY,sss:(e,b)=>{const S=['Hayır. Geçerli bir antrenörlük ya da eğitmenlik belgesi yeterli.','Hayır. Yalnız yüz yüze, yalnız online ya da ikisi birden çalışabilirsin.','E-posta ve uygulama bildirimiyle haber veririz.','Nedenini yazarız. Eksik belgeni tamamlayıp yeniden başvurabilirsin.','Hayır. Başvuru ve onaylı profil ücretsiz.'],i=+b.dataset.e.slice(4),n=b.nextElementSibling,ac=n&&n.matches('.kf-yanit');if(ac)n.remove();else b.insertAdjacentHTML('afterend',`<p class="kf-yanit">${S[i]}</p>`);b.setAttribute('aria-expanded',!ac);b.querySelector(':scope>i').className='fa-solid '+(ac?'fa-plus':'fa-minus');}}
});
DF.olay('don',e=>{if(e.tanim.id==='antrenor-ol'&&!e.p)cizY(e);});

/* İşletme ekle ve sahiplen */
DF.ekran('isletme-ekle',{ad:'Salonunu ekle',grup:'Keşfet',sira:16,tur:'alt',s:'kf',iskelet:'form',
  bos:{ik:'fa-store',bas:'Başvurular şu an kapalı',metin:'Açılınca haber verelim.',dugme:['Salonlar','salonlar']},
  ciz(p,e){const [a,sl]=bol(p);
    if(a==='gonderildi'){const v=GIDEN('isletme',al('kf-gitti-isletme')?{}:{salon:'Kıyı Hareket Evi',brans:['Fitness','Yoga'],ilce:'Kadıköy',il:'İstanbul',yetkili:UYE.ad});
      return {ad:'Başvurun',ic:onay({ik:'fa-paper-plane',bas:'Başvurun inceleniyor',metin:'Sonucu e-postayla ve bildirimle haber veririz.',r:R.salonSb,l:[['Salon',kacis(v.salon)],['Branş',kacis((v.brans||[]).join(', '))],['Yer',kacis([v.ilce,v.il].filter(Boolean).join(', '))],['Yetkili',kacis(v.yetkili)]],adim:[['Başvuru alındı','Bugün 17.10','ok'],['Bilgiler kontrol ediliyor','Seni arayabiliriz','bek'],['Salonun yayında','Deneme dersi taleplerini panelinden yönetirsin']]}),alt:btn('geriCek:isletme','Geri çek')+btn('yerine:salonlar','Salonlara dön','ana')};}
    if(a==='sahiplenildi'){const v=GIDEN('sahip',al('kf-gitti-sahip')?{}:{salon:S0.ad,gorev:'Sahibiyim',ad:UYE.ad,belge:['vergi-levhasi.pdf']}),x=SL.find(y=>y.ad===v.salon)||S0;
      return {ad:'Talebin',ic:onay({ik:'fa-paper-plane',bas:'Talebin inceleniyor',metin:'Belgene bakıp sonucu e-postayla haber veririz.',r:x.r,l:[['Salon',kacis(v.salon)],['Görevin',kacis(v.gorev)],['Ad',kacis(v.ad)],['Belge',kacis((v.belge||[]).join(', '))]],adim:[['Talep alındı','Bugün 17.10','ok'],['Belge kontrolü','Ekibimiz bakıyor','bek'],['Panelin açılır','Saatleri, fotoğrafları ve talepleri yönetirsin']]}),alt:btn('geriCek:sahip','Geri çek')+btn('git:salon/'+x.s,'Salonu gör','ana')};}
    const s=a==='sahiplen',c=formCiz(e,s?'sahip':'isletme',seg('mod',[['','Salon ekle'],['sahiplen','Bu salon benim']],s?'sahiplen':'')+'<div style="height:22px"></div>');
    if(s&&sl&&!e.on){e.on=1;const x=SL.find(y=>y.s===sl);if(x){e.s.v.salon=x.ad;return this.ciz(p,e);}}
    c.ad='Salonunu ekle';return c;},
  kur(e,p){const a=bol(p)[0];if(a!=='gonderildi'&&a!=='sahiplenildi')formKur(e);},
  haller:[H('Salon ekle, eksik alanlar',e=>{formDolu(e,0,{salon:''});FEY.fileri(e);}),H('Salon ekle, saatler ve olanaklar',e=>formDolu(e,2,{saatler:{hi:'07.00 – 22.00',cmt:'09.00 – 20.00',paz:'Kapalı'},fiyat:'Orta',olanak:['Duş','Kafe'],deneme:true})),H('Salon ekle, fotoğraf ve onay',e=>formDolu(e,3,{belge:[{ad:'vergi-levhasi.pdf',mb:'640 KB'}],dogru:true})),{ad:'Salon ekle, gönderildi',p:'gonderildi'},H('Bu salon benim',bosluk0(),{p:'sahiplen'}),H('Bu salon benim, eksik alanlar',e=>{formDolu(e,0,{salon:S0.ad});FEY.fileri(e);},{p:'sahiplen'}),{ad:'Bu salon benim, gönderildi',p:'sahiplenildi'}],
  ey:{...FEY,mod:(e,b,v)=>{e.p=v||undefined;e.s=null;e.on=0;cizY(e,1);}}
});

/* Etkinlik öner */
DF.ekran('etkinlik-oner',{ad:'Etkinlik öner',grup:'Keşfet',sira:17,tur:'alt',s:'kf',iskelet:'form',
  bos:{ik:'fa-calendar-plus',bas:'Öneriler şu an kapalı',metin:'Takvimdeki etkinliklere bakabilirsin.',dugme:['Etkinlikler','etkinlikler']},
  ciz(p,e){if(p==='gonderildi'){const v=GIDEN('etkinlik',al('kf-gitti-etkinlik')?{}:{ad:'Pazar sabahı sahil koşusu',tur:'Koşu',gun:'2026-11-22',saat:'09.00',yer:'Moda İskelesi önü',sehir:'İstanbul',ucret:'Ücretsiz'});
      return {ad:'Önerin',ic:onay({ik:'fa-paper-plane',bas:'Önerin bize ulaştı',metin:'Takvime eklenince haber veririz.',r:({'Yoga':R.sahilSabah,'Bisiklet':P.bisiklet,'Yürüyüş':R.yuruyus,'Atölye':R.halter,'Yüzme':R.havuz})[v.tur]||R.kosucular,l:[['Etkinlik',kacis(v.ad)],['Türü',kacis(v.tur)],['Gün',v.gun?tarihYaz(v.gun):''],['Saat',kacis(v.saat)],['Yer',kacis(`${v.yer}, ${v.sehir}`)],['Katılım',v.ucret==='Ücretli'?kacis(v.tl)+' TL':'Ücretsiz']],adim:[['Öneri alındı','Bugün 17.10','ok'],['Kontrol ediliyor','Gün ve yer doğrulanır','bek'],['Takvimde','Arkadaşların katılabilir']]}),alt:btn('geriCek:etkinlik','Geri çek')+btn('yerine:etkinlikler','Etkinliklere dön','ana')};}
    return formCiz(e,'etkinlik');},
  kur(e,p){if(p!=='gonderildi')formKur(e);},
  haller:[H('Etkinlik öner, eksik alanlar',e=>{formDolu(e,0,{ad:'Koşu'});FEY.fileri(e);}),H('Etkinlik öner, gün seçimi',e=>{formDolu(e,0,{ad:'Pazar sabahı sahil koşusu',tur:'Koşu'});FEY.fgun(e,null,'gun');}),H('Etkinlik öner, ücretli',e=>formDolu(e,1,{ucret:'Ücretli',tl:'150',metin:'Yeni başlayanlara uygun, 5 kilometrelik koşu. Yanına su al.',ben:true})),{ad:'Etkinlik öner, gönderildi',p:'gonderildi'}],
  ey:FEY});
})();
