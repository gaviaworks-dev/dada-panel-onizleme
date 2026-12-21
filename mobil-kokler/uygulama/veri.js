/* DadaFit uygulaması · ortak örnek veri. Bütün ekranlar sayıları buradan okur; aynı bilgi iki yerde farklı yazılmaz.
   Görseller, hafta, seans ve salonlar ana-alternatifler.js'teki onaylı örneklerle aynıdır. */
(function(){
const M=window.DADA_MARKA.fit, B=M.bugun;
const F=(id,ek)=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop${ek?'&'+ek:''}`;
const R={gym:F('1534438327276-14e5300c3a48'),pilates:F('1518611012118-696072aa579a'),havuz:F('1530549387789-4c1017266635'),
  nefes:F('1506126613408-eca07ce68773'),halter:F('1517836357463-d25dfeac3438'),esneme:F('1544367567-0f2fcb009e0b'),grup:F('1518310383802-640c2de311b2'),
  merdiven:F('1538805060514-97d9cc17730c'),barfiks:F('1541534741688-6078c6bfb5c5'),core:F('1571019613454-1cb2f99b2d8b'),kosu:F('1476480862126-209bfaa8edc8'),
  yuruyus:F('1487956382158-bb926046304a'),mat:F('1552196563-55cd4e45efb3'),squat:F('1574680096145-d05b474e2155'),dambil:F('1581009146145-b5ef050c2e1e'),
  halat:F('1599058917212-d750089bc07e'),sinav:F('1571019614242-c5c5dee9f50b'),yol:F('1502224562085-639556652f33'),
  plank:F('1566241142559-40e1dab266c6'),kurek:F('1532384748853-8f54a8f476e2'),yerSinav:F('1594737625785-a6cbdabd333c','rect=2380,0,6700,5400'),yerBacak:F('1434608519344-49d77a699e1d'),kettlebell:F('1567013127542-490d757e51fc'),tutus:F('1517344884509-a0c97ec11bcc'),
  sirt:F('1434682881908-b43d0467b798'),sirtErkek:F('1526506118085-60ce8714f8c5'),omuz:F('1526506118085-60ce8714f8c5'),yorgun:F('1605296867304-46d5465a13f1'),mekik:F('1594381898411-846e7d193883'),plaka:F('1517838277536-f5f99be501cd'),ikili:F('1544216717-3bbf52512659'),
  salonSb:F('1571902943202-507ec2618e8f'),yerde:F('1599901860904-17e6ed7083a0'),sirtUzan:F('1591258370814-01609b341790'),antrenor:F('1571019614242-c5c5dee9f50b'),cikis:F('1461896836934-ffe607ba8211'),kosucu:F('1571008887538-b36bb32f4571'),kosucular:F('1552674605-db6ffd4facb5'),
  sahilSabah:F('1545205597-3d9d02c29597'),patika:F('1486218119243-13883505764c'),kahvalti:F('1517673400267-0251440c45dc'),tabak:F('1490645935967-10de6ba17061'),kase:F('1546069901-ba9599a7e63c'),gece:F('1605296867304-46d5465a13f1'),portre:F('1502823403499-6ccfcf4fb453'),
  ormanUzun:F('1534787238916-9ba6764efd4f','h=1500'),patikaUzun:F('1486218119243-13883505764c','h=1100')};
const HR={'goblet-squat':R.squat,plank:R.plank,'dambil-kurek':R.kurek,sinav:R.yerSinav,hamle:R.merdiven,'dead-bug':R.yerBacak,'kettlebell-swing':R.kettlebell,kopru:R.core,'bant-cekme':R.tutus,'bant-yana-acma':R.sirt,'dambil-biceps':R.dambil,'dambil-omuz-press':R.omuz,bench:R.gym};
const GUN=[
  {g:'Pzt',t:'2 Kasım',n:2,ad:'Alt Vücut Kuvvet',dk:34,h:6,ok:1,r:R.squat},
  {g:'Sal',t:'3 Kasım',n:3,ad:'Core ve Denge',dk:24,h:5,ok:1,r:R.core},
  {g:'Çar',t:'4 Kasım',n:4},
  {g:'Per',t:'5 Kasım',n:5,ad:'Kalça ve Arka Bacak',dk:30,h:5,ok:1,r:R.halter},
  {g:'Cum',t:'6 Kasım',n:6,ad:B.siradaki,dk:32,h:6,bugun:1,r:R.dambil},
  {g:'Cmt',t:'7 Kasım',n:7},
  {g:'Paz',t:'8 Kasım',n:8}];
const SONRA=[['Pzt','9 Kasım','Alt Vücut Kuvvet','36 dk · 6 hareket',R.squat],['Sal','10 Kasım','Core ve Denge','25 dk · 5 hareket',R.core],['Per','12 Kasım','Kalça ve Arka Bacak','32 dk · 5 hareket',R.halter],['Cum','13 Kasım','Üst Vücut Kuvvet','34 dk · 6 hareket',R.dambil]];
const SEANS=[['dambil-kurek','Dambıl Kürek Çekme','3 × 12','16 kg'],['bench','Dambıl Göğüs Press','4 × 10','18 kg'],['dambil-omuz-press','Dambıl Omuz Press','3 × 10','12 kg'],['bant-cekme','Bant Çekme','3 × 15','Orta bant'],['dambil-biceps','Dambıl Biceps Curl','3 × 12','10 kg'],['sinav','Şınav','2 × 10','Vücut ağırlığı']];
const PROGRAM='12 Hafta Güç Temeli';
const SEK=[['1,2 km',['18.30','19.30','20.30']],['1,9 km',['18.00','19.15']],['14 km',['Yarın 07.30','Yarın 18.00']],['9 km',['Yarın 10.00','Yarın 19.00']],['Ankara',['Yarın 08.00','Yarın 18.30']],['İzmir',['Yarın 09.00','Yarın 20.00']]];
const SALON=M.liste1.kart.slice(0,6).map((k,i)=>({r:k[0],b:k[1]==='FITNESS'?'Fitness':k[1][0]+k[1].slice(1).toLocaleLowerCase('tr'),...k[2],km:SEK[i][0],saat:SEK[i][1]}));
const ANT=[M.liste2.kisi,...(M.liste2.diger||[])];
const V=()=>window.ANATOMI_VERI||{kaslar:{},hareketler:{}};
/* Ölçüler: [ad, başlangıç, bugün, hedef, birim]. Model (kadın/erkek) üyenin seçimidir. */
const OLCU={erkek:[['Kilo',88,82.5,80,'kg'],['Yağ oranı',27,20.5,16.5,'%'],['Kas kütlesi',35.5,36.4,37,'kg'],['Günlük protein',75,112,135,'g']],
  kadin:[['Kilo',74,68.5,65,'kg'],['Yağ oranı',34,28.5,25,'%'],['Kas kütlesi',25.2,26.1,27,'kg'],['Günlük protein',60,92,110,'g']]};
const UYE={ad:'Deniz Aydın',kisa:'Deniz',harf:'D',eposta:'deniz.aydin@ornek.com',tel:'0532 000 00 00',sehir:'İstanbul',seviye:'Orta',hedef:'Güçlenmek',puan:840,seri:12,uyelik:'Ücretsiz'};
const BUGUN={tarih:'Cuma 6 Kasım',yil:2026,saat:'17.10',hazirlik:78,hafta:[3,4],dakika:[88,120],su:[5,8],kcal:[1120,2100],harcanan:210,adim:[6240,8000],uyku:'7 sa 10 dk'};
/* Kas toparlanması, yüzde. 90 ve üstü hazır, 55-89 toparlanıyor, altı dinlensin. */
const KAS={'gogus':96,'gogus-ust':96,'deltoid-on':94,'deltoid-yan':95,'deltoid-arka':92,'biceps':95,'triceps':97,'latissimus':91,'romboid':92,'trapez-ust':90,'trapez-orta-alt':92,'serratus':93,'teres-major':92,'rotator-manset':94,'brachioradialis':95,'on-kol-fleksor':93,'on-kol-ekstansor':93,'boyun':92,
  'karin-duz':84,'karin-yan':82,'erector-spinae':66,'quadriceps':78,'kalca-fleksor':76,'adduktor':68,'tibialis-on':88,'tensor-fasya-lata':74,'gastrocnemius':72,'soleus':72,'gluteus-maximus':46,'gluteus-medius':49,'hamstring':44};
/* Arkadaşlar: ne yapıyor, hangi programa ve salona kayıtlı. gizli: o bilgiyi paylaşmıyor. */
const ARKADAS=[
  {id:'ece',ad:'Ece Arslan',harf:'E',r:R.barfiks,bugun:'Bacak günü',saat:'19.30',durum:'planli',program:'12 Hafta Güç Temeli',hafta:'5. hafta',yuzde:41,salon:'Kuvvet Atölyesi',seri:18,son:'Dün · Sırt ve Kol, 41 dk'},
  {id:'mert',ad:'Mert Kaya',harf:'M',r:R.yol,bugun:'5,5 km sahil koşusu',saat:'07.40',durum:'bitti',program:'Koşuya Hazırlık 12 Hafta',hafta:'8. hafta',yuzde:72,salon:'',seri:9,son:'Bu sabah · 5,5 km, 31 dk'},
  {id:'selin',ad:'Selin Ak',harf:'S',r:R.mat,bugun:'Mobilite',saat:'16.55',durum:'simdi',program:'4 Hafta Ev Antrenmanı',hafta:'2. hafta',yuzde:33,salon:'',seri:4,son:'Çarşamba · Esneme, 25 dk'},
  {id:'can',ad:'Can Demir',harf:'C',r:R.sinav,bugun:'Üst vücut',saat:'20.30',durum:'planli',program:'',hafta:'',yuzde:0,salon:'Kuvvet Atölyesi',seri:2,son:'Salı · Üst Vücut, 38 dk',gizli:1}];
window.DFV={M,B,R,HR,GUN,SONRA,SEANS,PROGRAM,SALON,ANT,V,OLCU,UYE,BUGUN,KAS,ARKADAS};
})();
