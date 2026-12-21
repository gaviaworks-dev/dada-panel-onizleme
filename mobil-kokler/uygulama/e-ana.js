/* DadaFit uygulaması · Bugün (ana sayfa), menü, arama, bildirimler.
   Ana sayfa onaylı "Bugün" ekranının devamıdır; iskelet ve sıra Dada Diet'in Bugün ekranından:
   hero, arama, hafta, sayılar, günün, antrenman, ... , sana önerilen. */
(function(){
const {fa,bg,d,bas,satir,liste,ik,kf,av,cubuk,ac,fk,yat,cift,uc,btn,ikili,cipler,harita,M,B,R,HR,GUN,SEANS,PROGRAM,SALON,ANT,BUGUN,UYE,KAS,ARKADAS,OLCU,sade}=DF;
const tr=n=>n.toLocaleString('tr-TR'), oran=(a,b)=>Math.round(a/b*100);

/* 270 derecelik halka, iki dilim çentiğiyle (Diyet Bugün) */
const yay=(o,r=84)=>{const c=2*Math.PI*r,t=c*.75,n=a=>{const x=(135+270*a)*Math.PI/180;return `<line x1="${92+Math.cos(x)*(r-7)}" y1="${92+Math.sin(x)*(r-7)}" x2="${92+Math.cos(x)*(r+7)}" y2="${92+Math.sin(x)*(r+7)}" stroke="rgba(17,14,10,.8)" stroke-width="2"/>`;};
  return `<svg viewBox="0 0 184 184" aria-hidden="true"><g fill="none" stroke-width="13" stroke-linecap="round" transform="rotate(135 92 92)"><circle cx="92" cy="92" r="${r}" stroke="rgba(255,255,255,.34)" stroke-dasharray="${t} ${c}"/>${o?`<circle class="dolan" cx="92" cy="92" r="${r}" stroke="#fff" stroke-dasharray="${t*o} ${c}"/>`:''}</g>${n(.33)}${n(.6)}</svg>`;};
const SLAYT=[[()=>'Sıradaki antrenman · '+DF.antSaat(),B.siradaki,'Planlı · 32 dk · 6 hareket','git:antrenman'],
  ['Sonraki ders · Salı 10 Kasım 18.00','Kuvvet dersi',`${ANT[0].ad} · Kuvvet Atölyesi`,'git:antrenorum']];
const slayt=i=>{const x=SLAYT[i];return `${d(x[3],'',`<small>${typeof x[0]==='function'?x[0]():x[0]}</small><h3>${x[1]}</h3><small>${x[2]}</small>`)}<span class="noktalar">${SLAYT.map((_,n)=>d('slayt:'+n,n===i?'on':'','<i></i>',`aria-label="${n+1}. kart"`)).join('')}</span>`;};
const HIS=[['Yorgunum',R.yorgun,'Hafiflettik: 16 kg ile 3 set.'],['İyiyim',R.mekik,'Plan olduğu gibi: 18 kg ile 4 set.'],['Çok iyiyim',R.kettlebell,'Son sette 20 kg deneyebilirsin.']];
const SAYI=()=>[['Süre','fa-stopwatch',88,120,'dk','ilerlemem'],['Hareket','fa-dumbbell',16,22,'','ilerlemem'],['Harcanan','fa-fire-flame-simple',BUGUN.harcanan,400,'kcal','enerji-defterim'],['Adım','fa-shoe-prints',6240,8000,'','enerji-defterim']];
const gunHal=g=>g.ok?1:g.bugun?.0:0;
const hafta=()=>`<div class="an-hafta"><div class="an-hb"><b>2–8 Kasım 2026</b>${d('git:haftam','',`Haftalık plan ${fa('fa-chevron-right')}`)}</div><div class="an-gunler">${GUN.map((g,i)=>d('gun:'+i,(g.bugun?'bugun ':'')+(g.ok?'bitti ':'')+(g.ad?'':'an-bosgun'),`<small>${g.g}</small><span>${g.ok?fa('fa-check'):g.n}</span>`,`aria-label="${g.g} ${g.t}, ${g.ok?'bitti':g.ad||'dinlenme'}"`)).join('')}</div></div>`;
const suKart=()=>{const n=DF.al('su',5);return d('su','an-su',`${ik('fa-glass-water')}<span class="yazi"><b>Su</b><small><span data-su>${n}</span> / 8 bardak</small></span><span class="bardak">${Array.from({length:8},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</span><span class="arti">${fa('fa-plus')}</span>`,'aria-label="Bir bardak su ekle"');};
const yog=Object.fromEntries(Object.entries(KAS).map(([k,v])=>[k,v<55?1:v<90?2:3]));
const donusum=()=>{const o=OLCU[DF.model()],y=Math.round(o.reduce((t,x)=>t+Math.max(0,Math.min(1,(x[2]-x[1])/(x[3]-x[1]))),0)/o.length*100);return {y,k:o[0]};};
const KES=[['anatomi','Anatomi',R.sirtErkek],['programlar','Programlar',R.plaka],['fit-testleri','Fit Testleri',R.mekik],['salonlar','Spor Salonları',R.gym],['antrenorler','Antrenörler',R.antrenor],['etkinlikler','Etkinlikler',R.kosucular],['rotalar','Rotalar',R.yol],['hareket-rehberi','Hareket Rehberi',R.kurek],['sozluk','Hareket Sözlüğü',R.tutus]];

DF.ekran('bugun',{ad:'Bugün',grup:'Bugün',sira:1,tur:'sekme',koyu:1,iskelet:'ana',
  bos:{ik:'fa-dumbbell',bas:'Bugün için plan yok',metin:'Bir program seç, haftan kendiliğinden dolsun.',dugme:['Programını bul','programini-bul']},
  ciz(){const n=donusum();return `<div class="aa-hero an-hero" data-slayt="0"><div class="foto" style="${bg(B.img)}"></div><div class="kaplama"></div><div class="an-isik"></div>
    <div class="bg-yazi"><h2>${B.selam}</h2><small>${B.tarih}</small></div>
    ${d('git:hazirlik','halka',`${yay(B.oran)}<span class="orta"><span>${B.halkaUst}</span><b>${B.deger}</b><small>${B.halkaAlt}</small></span>`,`aria-label="Hazırlık ${B.deger} / 100, ayrıntıyı aç"`)}
    ${d('git:haftam','yan-deger sol',`<b>${B.sol[0]}</b><span>${B.sol[1]}</span>`)}${d('git:rozetlerim','yan-deger sag',`<b>${B.sag[0]}</b><span>${B.sag[1]}</span>`)}
    <div class="bg-siradaki" data-s>${slayt(0)}</div></div>
  <div class="an-ic">
    ${d('git:arama','an-ara',`${fa('fa-magnifying-glass')}<span>${B.ara}</span>`)}
    ${DF.donusumKart()}
    ${hafta()}
    <div class="an-sayi">${SAYI().map(x=>d('git:'+x[5],'',`<span><b>${x[0]}</b><small>${tr(x[2])} / ${tr(x[3])} ${x[4]}</small></span>${cubuk(oran(x[2],x[3]))}`)).join('')}</div>
    <section>${bas('Bugünün')}
      <div class="an-kart"><b class="an-soru">Bugün nasılsın?</b>${uc(HIS.map((x,i)=>d('his:'+i,'aa-fk sec'+(i===DF.al('his',1)?' on':''),`<span class="yz"><b>${x[0]}</b></span>`,`style="${bg(x[1])};height:104px" aria-pressed="${i===DF.al('his',1)}"`)).join(''))}<p data-his>${HIS[DF.al('his',1)][2]}</p></div>
      ${suKart()}
      ${d('git:challenge/30-gun','an-satir',`${kf(R.merdiven)}<span class="yazi"><b>30 Günde Hareket Alışkanlığı</b><small>12. gün · bugünkü görevin 10 dk yürüyüş</small>${cubuk(40)}</span>`)}</section>
    <section>${bas('Bugünün antrenmanı','git:antrenman','Tümü')}
      <div class="an-seans" style="${bg(R.dambil)}"><span class="golge"></span><div><small>${DF.antSaat()} · 32 dk · 6 hareket</small><h3>${B.siradaki}</h3><p>Bacakların dinlenirken göğüs, sırt ve kol.</p>${ikili(btn('git:sure-ayari','Süreyi değiştir','cam','fa-stopwatch'),btn('git:tam-ekran/seans','Antrenmana geç','ana','fa-play'))}</div></div>
      ${liste(SEANS.slice(0,3).map(h=>satir('git:egzersiz/'+h[0],kf(HR[h[0]]||R.gym),h[1],`${h[2]} · ${h[3]}`)))}
      ${d('git:gun-cizelgesi','an-satir',`${ik('fa-calendar-day')}<span class="yazi"><b>Günün çizelgesi</b><small>17.00 – 19.30 arası boşsun</small></span>${fa('fa-chevron-right')}`)}
      ${d('git:muzik','an-satir',`${ik('fa-music')}<span class="yazi"><b>Antrenman müziği</b><small>${DF.al('muzik',null)?'Kuvvet listesi · dakikada 128 vuruş':'Kendi müzik uygulamanı bağla'}</small></span>${fa('fa-chevron-right')}`)}</section>
    <section>${bas('Kas toparlanman','git:kas-toparlanma','Haritayı aç')}
      ${d('git:kas-toparlanma','an-kas',`<span class="g">${harita('on',yog)}${harita('arka',yog)}</span><span class="yazi"><b>Üst vücudun hazır</b><small>Göğüs %96, sırt %91</small><b>Bacakların dinlensin</b><small>Arka bacak %44, yarın akşam hazır</small></span>`)}</section>
    <section>${bas('Programın','git:programlarim','Programlarım')}
      ${fk('git:programlarim',R.plaka,PROGRAM,'2. hafta · 7 / 48 antrenman bitti','width:100%;height:168px')}</section>
    <section>${bas('Arkadaşların bugün','git:arkadaslar','Tümü')}
      ${yat(ARKADAS.slice(0,3).map(a=>fk('git:arkadas/'+a.id,a.r,a.ad.split(' ')[0],`${a.durum==='simdi'?'Şimdi':a.saat} · ${a.bugun}${a.durum==='bitti'?', bitti':''}`,'width:158px;height:196px')).join(''))}</section>
    <section>${bas('Sana önerilen','git:gunun-kartlari','Günün kartları')}
      ${yat([['git:gunun-kartlari',R.esneme,'Arka bacağın için 8 dakika','Esneme · ekipmansız'],['git:salon/kuvvet-atolyesi',R.gym,SALON[0].ad,`Salon · ${SALON[0].km}`],['git:rota/sahil',R.sahilSabah,'Moda Sahil turu','Rota · 5,5 km']].map(x=>fk(x[0],x[1],x[2],x[3],'width:232px;height:212px')).join(''))}</section>
    <section>${bas('Keşfet')}${uc(KES.map(x=>fk('git:'+x[0],x[2],x[1],'','height:104px')).join(''))}</section>
  </div>`;},
  kur(e){const s=e.querySelector('.an-hero');let x0=null;s.addEventListener('touchstart',o=>{x0=o.touches[0].clientX;},{passive:true});s.addEventListener('touchend',o=>{if(x0===null)return;const f=o.changedTouches[0].clientX-x0;x0=null;if(Math.abs(f)>48)DF.ekranlar.bugun.ey.slayt(e,null,Math.max(0,Math.min(SLAYT.length-1,+s.dataset.slayt+(f<0?1:-1))));});},
  haller:[{ad:'Bugün, aşağı kayınca',sonra:e=>{e.querySelector('.aa-kay').scrollTop=560;}},{ad:'Alt bar 2: ortada Dönüşüm',orta:'donusum'},{ad:'Alt bar 3: ortada düğme yok, Günüm',orta:'duz'}],
  ey:{slayt:(e,b,i)=>{e.querySelector('.an-hero').dataset.slayt=i;e.querySelector('[data-s]').innerHTML=slayt(+i);},
    his:(e,b,i)=>{DF.tek(b);DF.koy('his',+i);e.querySelector('[data-his]').textContent=HIS[i][2];},
    su:(e,b)=>{const n=(DF.al('su',5)+1)%9;DF.koy('su',n);b.querySelector('[data-su]').textContent=n;b.querySelectorAll('.bardak i').forEach((x,i)=>x.classList.toggle('d',i<n));if(n===8)DF.bildir(e,'Bugünkü su hedefin tamam.',null,'tamam');},
    gun:(e,b,i)=>{const g=GUN[i];DF.pen(e,{bas:g.ad||'Dinlenme günü',alt:`${g.t} · ${g.ok?'bitti':g.bugun?'bugün '+DF.antSaat():'planlı antrenman yok'}`,
      ic:g.ad?`<div class="df-bilgi">${ik('fa-stopwatch')}<span class="yazi"><b>${g.dk} dk · ${g.h} hareket</b><small>${g.ok?'Bütün setler tamam':'Üst vücudun hazır'}</small></span></div>`:'<p class="df-p">Kasların bu gün toparlanır. Dinlenme günü serini bozmaz.</p>',
      dug:g.ok?btn('git:'+DF.ozetRota(g.t),'Özeti gör','ana'):g.ad?btn('git:antrenman','Antrenmanı aç','ana'):btn('git:gunun-kartlari','Hafif bir şey öner','')});}}
});

/* Misafirin ana sayfası (Diyet 10b): aynı iskelet, kişisel sayı yok, giriş daveti var */
DF.ekran('bugun-misafir',{ad:'Bugün, misafir',grup:'Bugün',sira:2,tur:'sekme',koyu:1,sekme:'bugun',iskelet:'ana',
  ciz:()=>`<div class="aa-hero an-hero an-mis"><div class="foto" style="${bg(B.img)}"></div><div class="kaplama"></div><div class="an-isik"></div>
    <div class="bg-yazi"><h2>İyi akşamlar</h2><small>Cuma 6 Kasım</small></div>
    ${d('git:giris','halka',`${yay(0)}<span class="orta"><span>${B.halkaUst}</span><b>?</b><small>Giriş yapınca dolar</small></span>`,'aria-label="Hazırlık puanın için giriş yap"')}
    <div class="an-davet"><h3>Programın seni beklesin</h3><small>Planını, serini ve ilerlemeni korumak için giriş yap.</small>${ikili(btn('git:giris','Giriş yap','ana'),btn('git:kayit','Üye ol','cam'))}</div></div>
  <div class="an-ic">
    ${d('git:arama','an-ara',`${fa('fa-magnifying-glass')}<span>${B.ara}</span>`)}
    <section>${bas('Hesap açmadan dene')}
      ${liste([satir('git:ne-calissam',ik('fa-person-rays'),'Ne çalışsam?','Kasını ve süreni seç, antrenmanın çıksın'),satir('git:programini-bul',ik('fa-clipboard-list'),'Programını bul','Altı kısa soru'),satir('git:anatomi',ik('fa-person'),'Anatomi','Kasa dokun, hareketlerini gör')])}</section>
    <section>${bas('Sana önerilen')}
      ${yat([['git:programlar',R.plaka,PROGRAM,'Program · 12 hafta'],['git:salon/kuvvet-atolyesi',R.gym,SALON[0].ad,`Salon · ${SALON[0].km}`],['git:rota/sahil',R.sahilSabah,'Moda Sahil turu','Rota · 5,5 km']].map(x=>fk(x[0],x[1],x[2],x[3],'width:232px;height:212px')).join(''))}</section>
    <section>${bas('Keşfet')}${uc(KES.map(x=>fk('git:'+x[0],x[2],x[1],'','height:104px')).join(''))}</section>
  </div>`,
  kur(e){const m=e.querySelector('.aa-ust [data-e="git:menu"]');if(m)m.dataset.e='git:menu-misafir';const z=e.querySelector('.aa-ust [data-e="git:bildirimler"]');if(z){z.dataset.e='git:bildirimler?hal=giris';z.setAttribute('aria-label','Bildirimler');z.querySelector('.say').remove();}}
});

/* Başka ekrandan dönünce sayılar tazelenir, kaydırma yeri korunur */
DF.olay('don',e=>{if(e.tanim.id!=='bugun'||e.hal)return;const k=e.querySelector('.aa-kay'),y=k.scrollTop;k.innerHTML=e.tanim.ciz();e.tanim.kur(e);k.scrollTop=y;});
DF.olay('don',e=>{const z=e.querySelector('.aa-ust.df-logo [data-e="git:bildirimler"]');if(!z)return;const n=DF.okunmamis(),r=z.querySelector('.say');if(r)r.remove();if(n)z.insertAdjacentHTML('beforeend',`<span class="say">${n}</span>`);z.setAttribute('aria-label','Bildirimler'+(n?', '+n+' yeni':''));});

/* Menü: onaylı kök (Gastro app_drawer kalıbı). Kökün satırları burada düğmeye çevrilir, oklu satırlar altını açar. */
const ALT={
  'Dönüşüm':[['Fotoğrafınla','donusum-foto'],['3B figürünle','donusum'],['İlerlemem','ilerlemem']],
  Hareket:[['Egzersizler','egzersizler'],['Anatomi','anatomi'],['Antrenman Oluşturucu','antrenman-olusturucu'],['Form Koçu','form-kocu'],['Hareket Rehberi','hareket-rehberi'],['Hareket Sözlüğü','sozluk'],['Rotalar','rotalar'],['Şehir Ligi','sehir-ligi']],
  Programlar:[['Bütün programlar','programlar'],['Programını Bul','programini-bul'],['Dönem Programları','donem-programlari'],['Fit Testleri','fit-testleri']],
  'Hesabım':[['Profilim','profil'],['Arkadaşlarım','arkadaslar'],['Gün Çizelgem','gun-cizelgesi'],['Antrenmanlarım','antrenmanlarim'],['Enerji Defterim','enerji-defterim'],['Rozetlerim','rozetlerim'],['Antrenörüm','antrenorum'],['Kaydettiklerim','kaydettiklerim'],['Paketlerim','paketlerim'],['Ödemelerim','odemelerim'],['Ayarlar','ayarlar'],['Çözüm Merkezi','destek']],
  Dil:[['Türkçe','ayarlar/dil'],['Dil ayarları','ayarlar/dil']]};
const GIT={'Programlarım':'programlarim','Challengelarım':'challenge','İlerlemem':'ilerlemem','Enerji Defterim':'enerji-defterim','Challenge':'challenge','Etkinlikler':'etkinlikler','Antrenörler':'antrenorler','Spor Salonları':'salonlar','Rotalar':'rotalar','Dada Fit Pro':'pro','Görüş Bildir':'gorus','Giriş Yap':'giris','Üye Ol':'kayit','Hakkımızda':'hakkimizda','Künye':'kunye','İletişim':'iletisim','SSS':'sss','Yasal Metinler':'yasal'};
const menuKur=e=>{const mis=e.tanim.id==='menu-misafir',ana=[...e.querySelectorAll('.ck-satir')].find(x=>x.textContent.trim()==='Ana Sayfa');
  if(!mis&&ana)ana.insertAdjacentHTML('afterend',`<div class="ck-grup ck-satir"><span class="ic">${fa('fa-left-right')}</span>Dönüşüm<span class="ok">${fa('fa-chevron-down')}</span></div>`);
  const yap=(x,ey,ad)=>{x.dataset.e=ey;x.setAttribute('role','button');x.tabIndex=0;if(ad)x.setAttribute('aria-label',ad);};
  e.querySelectorAll('.ck-satir,.ck-kisa div,.ck-yasal span,.ck-misafir .btn').forEach(x=>{const t=x.textContent.trim(),k=/^Dil/.test(t)?'Dil':t;
    if(k==='Ana Sayfa')yap(x,'kok:'+(mis?'bugun-misafir':'bugun'));
    else if(ALT[k]&&x.querySelector('.ok')){yap(x,'ac:'+k);x.setAttribute('aria-expanded','false');x.insertAdjacentHTML('afterend',`<div class="an-alt" hidden>${(k==='Dil'?ALT[k].slice(1):ALT[k]).map(y=>d('yerine:'+y[1],'',y[0])).join('')}</div>`);}
    else if(GIT[t])yap(x,'yerine:'+GIT[t]);});
  const p=e.querySelector('.ck-profil');if(p)yap(p,'yerine:profil','Profilim, Deniz Aydın');
  yap(e.querySelector('.ck-bas .kapat'),'geri','Menüyü kapat');yap(e.querySelector('.ck-perde'),'geri','Menüyü kapat');
  e.querySelectorAll('.ck [role=button]').forEach(x=>x.addEventListener('keydown',o=>{if(o.key==='Enter'||o.key===' '){o.preventDefault();x.click();}}));};
const MEY={ac:(e,b)=>{const a=b.nextElementSibling,on=a.hidden;e.querySelectorAll('.an-alt').forEach(x=>{x.hidden=true;x.previousElementSibling.setAttribute('aria-expanded','false');});a.hidden=!on;b.setAttribute('aria-expanded',on);if(on)a.scrollIntoView({block:'nearest'});}};
const acik=k=>e=>e.querySelector(`[data-e="ac:${k}"]`).click();
DF.ekran('menu',{ad:'Menü',grup:'Bugün',sira:4,tur:'tam',kok:'menu-uye',kur:menuKur,ey:MEY,haller:[{ad:'Menü, Dönüşüm açık',sonra:acik('Dönüşüm')},{ad:'Menü, Hareket açık',sonra:acik('Hareket')},{ad:'Menü, Hesabım açık',sonra:acik('Hesabım')}]});
DF.ekran('menu-misafir',{ad:'Menü, misafir',grup:'Bugün',sira:5,tur:'tam',kok:'menu-misafir',kur:menuKur,ey:MEY});
})();
