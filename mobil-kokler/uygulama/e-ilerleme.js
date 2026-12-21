/* DadaFit uygulaması · ilerleme: ölçümler, enerji defteri, haftalık kayıt, hazırlık, enerji eğrisi, rozetler, sıralama;
   ayrıca arama ve bildirimler. Ön ek: il-. Kayıtlar yalnız bu tarayıcıda durur. */
(function(){
const {fa,bg,d,bas,satir,liste,ik,kf,av,cubuk,fk,yat,cift,uc,yz,etiket,btn,ikili,seg,cipler,girdi,anahtar,secenek,bilgi,hero,heroYz,harita,
  M,B,R,HR,GUN,SEANS,PROGRAM,SALON,ANT,BUGUN,UYE,ARKADAS,OLCU,al,koy,pen,bildir,sade,q,V}=DF;
const G='Dönüşüm ve ilerleme';
const tr=(n,k)=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:k===undefined?1:k});
const bir=(v,b)=>b==='%'?'%'+tr(v):tr(v)+' '+b;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=s=>{s=String(s).trim().replace(',','.');return s===''?null:/^\d{1,5}(\.\d{1,2})?$/.test(s)?+s:NaN;};
const F=(id)=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop`;
const Y={yumurta:F('1482049016688-2d3e1b311543'),muz:F('1571771894821-ce9b6c11b08e'),yogurt:F('1488477181946-6428a0291777'),elma:F('1568702846914-96b305d2aaeb'),badem:F('1508061253366-f7da158b6d46'),
  somon:F('1467003909585-2f8a72700288'),tavuk:F('1532550907401-a500c9a57435'),salata:F('1512621776951-a57141f2eefd'),corba:F('1547592166-23ac45744acd'),bisiklet:F('1541625602330-2277a4c46182')};
/* Ekranı yerinde yeniden çizer; kayma yeri korunur. */
function taze(e){if(!e||e.matches('.df-hal'))return;const c=e.tanim.ciz(e.p,e),k=q(e,'.aa-kay'),y=k.scrollTop,a=q(e,'.df-altcubuk');k.innerHTML=c.ic||c;if(a&&c.alt)a.innerHTML=c.alt;k.scrollTop=y;if(e.tanim.cizince)e.tanim.cizince(e);}
/* Kaydeder, önceki ekrana döner ve orada haber verir. */
function bitir(e,yazi,geriAl){const tel=e.tel;DF.geri(e);let u=DF.ust1(tel);if(u.matches('.df-hal')&&TAZE[u.tanim.id])u=DF.git(tel,u.tanim.id,{yerine:1});bildir(u,yazi,geriAl&&(()=>{geriAl();if(TAZE[u.tanim.id])taze(u);}),'tamam');}
const TAZE={ilerlemem:1,'enerji-defterim':1,hazirlik:1,'enerji-egrisi':1};
DF.olay('don',e=>{if(e&&TAZE[e.tanim.id])taze(e);});
DF.olay('model',()=>olcuYaz());

/* ═════════ Ölçüm kaydı ═════════
   g: kaç gün önce. Örnek geçmiş 14 Ağustos'tan bugüne haftada bir ölçümdür; üyenin eklediği aynı güne yazılırsa onun yerine geçer. */
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const tarih=g=>{const x=new Date(2026,10,6-g);return x.getDate()+' '+AYLAR[x.getMonth()];};
const gunAd=g=>g===0?'Bugün':g===1?'Dün':['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'][new Date(2026,10,6-g).getDay()];
const EGRI=[0,.09,.16,.27,.32,.42,.45,.58,.66,.71,.84,.9,1];
const OA=['kilo','yag','kas'];
const CEVRE=[['bel','Bel',40,200],['gogus','Göğüs',50,200],['kalca','Kalça',50,200],['kol','Kol',15,70],['bacak','Bacak',30,110]];
const CEV={erkek:{bel:[99,92],gogus:[106,104],kalca:[105,101],kol:[34,35],bacak:[60,58]},kadin:{bel:[84,77],gogus:[96,92],kalca:[106,101],kol:[29,28],bacak:[60,57]}};
const ILK=JSON.parse(JSON.stringify(OLCU));
const kayitlar=()=>{const m=DF.model(),ek=(al('olcumEk',{})[m])||{},l={};
  EGRI.forEach((f,i)=>{const g=84-7*i,o={g,kaynak:i%4===0?'salon':'ev'};OA.forEach((a,j)=>{const x=ILK[m][j];o[a]=Math.round((x[1]+(x[2]-x[1])*f)*10)/10;});if(i===0||i===12){o.cevre={};for(const c in CEV[m])o.cevre[c]=CEV[m][c][i?1:0];}l[g]=o;});
  for(const g in ek){if(ek[g]===null)delete l[g];else l[g]={...l[g],...ek[g],g:+g,cevre:{...(l[g]||{}).cevre,...ek[g].cevre}};}
  return Object.values(l).sort((a,b)=>b.g-a.g);};
const son=a=>{const l=kayitlar().filter(x=>x[a]!=null);return l[l.length-1];};
const sonCevre=c=>{const l=kayitlar().filter(x=>x.cevre&&x.cevre[c]!=null);return {ilk:l[0]&&l[0].cevre[c],son:l.length?l[l.length-1].cevre[c]:null};};
/* Bugünkü değer ortak veriye de yazılır; ana sayfa ve Dönüşüm aynı sayıyı okur. */
const olcuYaz=()=>{OA.forEach((a,j)=>{const s=son(a);if(s)OLCU[DF.model()][j][2]=s[a];});};
const olcumKoy=(g,o)=>{const t=al('olcumEk',{}),m=DF.model();t[m]=t[m]||{};const esk=t[m][g];if(o===undefined)delete t[m][g];else t[m][g]=o;koy('olcumEk',t);olcuYaz();return esk;};
olcuYaz();
const KAYNAK={ev:['Ev tartısı','fa-weight-scale'],salon:['Salon ölçümü','fa-dumbbell']};
const yolda=()=>{const o=OLCU[DF.model()];return Math.round(o.reduce((t,x)=>t+Math.max(0,Math.min(1,(x[2]-x[1])/(x[3]-x[1]))),0)/o.length*100);};

/* ═════════ Grafikler ═════════
   Tek renk, ince çizgi, dokununca değer üstteki okumada. Bütün değerler ayrıca "Geçmiş" listesinde. */
const adim=a=>[.5,1,2,5,10,20].find(x=>a/x<=4)||50;
function cizgi(l,hedef,b){const v=l.map(x=>x.v).concat(hedef),mn=Math.min(...v),mx=Math.max(...v),ad=adim(mx-mn||1),y0=Math.floor(mn/ad)*ad-(mn%ad?0:ad/2),y1=Math.ceil(mx/ad)*ad+(mx%ad?0:ad/2);
  const g0=l[0].g||1,x=g=>l.length<2?100:(g0-g)/g0*100,y=n=>(y1-n)/(y1-y0)*100,yol=l.map((p,i)=>(i?'L':'M')+x(p.g).toFixed(2)+' '+y(p.v).toFixed(2)).join('');
  const t=[];for(let n=Math.ceil(y0/ad)*ad;n<=y1;n+=ad)t.push(n);const s=l[l.length-1];
  return `<div class="il-cz" data-cz='${JSON.stringify(l.map(p=>[+x(p.g).toFixed(2),+y(p.v).toFixed(2),p.v,p.g]))}' data-b="${b}"><div class="il-iz">${t.map(n=>`<span class="cz" style="top:${y(n)}%"><em>${tr(n)}</em></span>`).join('')}
    <span class="hd" style="top:${y(hedef)}%"><em>Hedef ${bir(hedef,b)}</em></span>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${yol}L${x(s.g)} 100L0 100Z" class="al"/><path d="${yol}" class="ci"/></svg>
    <i class="im" style="left:${x(s.g)}%"></i><i class="nk" style="left:${x(s.g)}%;top:${y(s.v)}%"></i>
    <input type="range" min="0" max="${l.length-1}" step="1" value="${l.length-1}" aria-label="Ölçüm tarihi" aria-valuetext="${tarih(s.g)}, ${bir(s.v,b)}"></div><div class="il-xe"><span>${tarih(l[0].g)}</span><span>Bugün</span></div></div>`;}
function czOku(e,i){const c=i.closest('.il-cz'),p=JSON.parse(c.dataset.cz)[i.value];q(c,'.im').style.left=q(c,'.nk').style.left=p[0]+'%';q(c,'.nk').style.top=p[1]+'%';i.setAttribute('aria-valuetext',`${tarih(p[3])}, ${bir(p[2],c.dataset.b)}`);
  q(e,'[data-ov]').textContent=bir(p[2],c.dataset.b);q(e,'[data-ot]').textContent=p[3]===0?'Bugün':tarih(p[3]);}
/* sütun: [etiket, uzun ad, değer]; sec: dokununca eylem adı */
const sutun=(l,sec,o)=>{const mx=Math.max(o.hedef||0,...l.map(x=>x[2]))*1.12||1;return `<div class="il-su"><div class="il-al">${o.hedef?`<span class="hd" style="bottom:${o.hedef/mx*100}%"><em>Hedef ${tr(o.hedef)}</em></span>`:''}${l.map((x,i)=>d(`${o.e}:${i}`,i===sec?'on':'',`<b>${tr(x[2])}</b><i style="height:${x[2]/mx*100}%"></i>`,`aria-label="${x[1]}, ${tr(x[2])} ${o.b}" aria-pressed="${i===sec}"`)).join('')}</div><div class="il-xe say">${l.map((x,i)=>`<span class="${i===sec?'on':''}">${x[0]}</span>`).join('')}</div></div>`;};

/* ═════════ İlerlemem ═════════ */
const HAFTA=[['28 Eyl','28 Eylül – 4 Ekim',52,34],['5 Eki','5 – 11 Ekim',96,52],['12 Eki','12 – 18 Ekim',104,58],['19 Eki','19 – 25 Ekim',90,51],['26 Eki','26 Ekim – 1 Kasım',118,66],['Bu hafta','Bu hafta',BUGUN.dakika[0],48]];
const KS={7:{'gluteus-maximus':14,quadriceps:12,hamstring:10,'karin-duz':9,'karin-yan':6,'erector-spinae':6,'gluteus-medius':5,gastrocnemius:4,adduktor:3},
  30:{latissimus:34,gogus:32,quadriceps:42,'gluteus-maximus':46,hamstring:33,'karin-duz':30,'deltoid-on':24,'deltoid-yan':14,'deltoid-arka':12,biceps:18,triceps:20,romboid:24,'trapez-orta-alt':18,'karin-yan':18,'erector-spinae':20,'gluteus-medius':16,gastrocnemius:10,adduktor:9,'gogus-ust':12}};
const kasYog=g=>{const k=KS[g],mx=Math.max(...Object.values(k));return Object.fromEntries(Object.entries(k).map(([a,n])=>[a,n>mx*.66?3:n>mx*.33?2:1]));};
const kasAd=k=>sade((V().kaslar[k]||{ad:k}).ad);
const kasSec=(k,g)=>`<b>${kasAd(k)}</b><span>${KS[g][k]?`${KS[g][k]} set, son ${g} gün`:`Son ${g} günde çalışmadı`}</span>`;
const REKOR=[['bench','Dambıl Göğüs Press','18 kg × 10','30 Ekim','2 kg fazla'],['goblet-squat','Goblet Squat','20 kg × 12','2 Kasım','2 kg fazla'],['dambil-kurek','Dambıl Kürek Çekme','16 kg × 12','30 Ekim','2 tekrar fazla'],['plank','Plank','1 dk 45 sn','3 Kasım','15 sn fazla']];
/* İlerleme fotoğrafları yalnız bellekte durur; hiçbir yere gönderilmez. */
const FOTO={on:null,yan:null,arka:null}, ACI=[['on','Önden'],['yan','Yandan'],['arka','Arkadan']];
const fotoKutu=(f,ornek)=>uc(ACI.map(([k,a])=>{const u=f[k]||(ornek&&k==='on'&&DF.model()==='erkek'?'img/donusum-ben-bugun.webp':'');
  return u?`<label class="aa-fk il-ft dolu" style="${bg(u)}">${yz(a,ornek?'6 Kasım':'Değiştir')}<input type="file" accept="image/*" data-foto="${k}" aria-label="${a} fotoğrafı değiştir"></label>`
    :`<label class="il-ft bos">${ik('fa-camera')}<b>${a}</b><small>Ekle</small><input type="file" accept="image/*" data-foto="${k}" aria-label="${a} fotoğraf ekle"></label>`;}).join(''));
const fotoAl=(i,f,sonra,e)=>{const x=i.files&&i.files[0];if(!x)return;if(!/^image\//.test(x.type)){bildir(e,'Bu dosya bir fotoğraf değil.',null,'hata');return;}if(x.size>25*1024*1024){bildir(e,'Fotoğraf 25 MB’tan büyük. Daha küçüğünü seç.',null,'hata');return;}f[i.dataset.foto]=URL.createObjectURL(x);sonra();};
const olcumSec=()=>{const j=al('ilOlcu',0);return OLCU[DF.model()][j]?j:0;};
const olcuKart=()=>{const j=olcumSec(),o=OLCU[DF.model()][j],a=OA[j],l=kayitlar().filter(x=>x[a]!=null).map(x=>({g:x.g,v:x[a]})),s=l[l.length-1],f=Math.round((s.v-o[1])*10)/10;
  return `<div class="il-oku"><div><b data-ov>${bir(s.v,o[4])}</b><small data-ot>${s.g?tarih(s.g):'Bugün'}</small></div>${etiket(`${f>0?'+':f<0?'−':''}${bir(Math.abs(f),o[4]==='%'?'puan':o[4])}`,'gri')}</div>${cizgi(l,o[3],o[4])}
    <div class="il-uc"><span><small>Başlangıç</small><b>${bir(o[1],o[4])}</b></span><span><small>Bugün</small><b>${bir(o[2],o[4])}</b></span><span><small>Hedef</small><b>${bir(o[3],o[4])}</b></span></div>`;};
const haftaKart=(t,i)=>{const n=t==='sure'?2:3,x=HAFTA[i],h=t==='sure'?BUGUN.dakika[1]:0;return `<div class="il-oku"><div><b>${tr(x[n])} ${t==='sure'?'dk':'set'}</b><small>${x[1]}</small></div>${h?etiket(x[n]>=h?'Hedef tamam':`Hedefe ${h-x[n]} dk`,'gri'):''}</div>${sutun(HAFTA.map(y=>[y[0],y[1],y[n]]),i,{e:'hafta',b:t==='sure'?'dakika':'set',hedef:h})}`;};
const kasKart=(g,k)=>{const y=kasYog(g),l=Object.entries(KS[g]).sort((a,b)=>b[1]-a[1]).slice(0,4);return `<div class="il-har"><figure>${harita('on',y,k)}</figure><figure>${harita('arka',y,k)}</figure></div><div class="il-lej"><span><i class="y1"></i>Az</span><span><i class="y2"></i>Orta</span><span><i class="y3"></i>Çok</span></div><div class="il-ks" data-ks>${kasSec(k,g)}</div>
  <div class="il-kl">${l.map(([a,n])=>d('kas:'+a,a===k?'on':'',`<span><b>${kasAd(a)}</b><small>${n} set</small></span>${cubuk(n/l[0][1]*100)}`,`aria-pressed="${a===k}"`)).join('')}</div>`;};
DF.ekran('ilerlemem',{ad:'İlerlemem',grup:G,sira:20,tur:'foto',iskelet:'profil',
  bos:{ik:'fa-chart-line',bas:'İlk ölçümünü ekle',metin:'Başlangıcın burada durur, sonraki her ölçüm ona göre okunur.',dugme:['Ölçüm ekle','olcum-ekle']},
  ciz(p,e){const o=OLCU[DF.model()],j=olcumSec();e._ht=e._ht||'sure';e._hi=e._hi===undefined?5:e._hi;e._kg=e._kg||7;e._ks=e._ks||'gluteus-maximus';
    return {ic:hero(R.halat,452,heroYz('14 Ağustos’tan bugüne',`Hedef yolunun %${yolda()}’${ek(yolda())} tamam`)+`<div class="il-tas">${o.slice(0,3).map((x,i)=>d('olcu:'+i,i===j?'on':'',`<small>${x[0].split(' ')[0]}</small><b>${bir(x[2],x[4])}</b>`,`aria-pressed="${i===j}"`)).join('')}</div>`,'il-hero')+`<div class="aa-ic">
    ${bas('Ölçümlerin','gecmis','Geçmiş')}<div data-ol>${olcuKart()}</div>
    ${liste([satir('cevre',ik('fa-ruler'),'Çevre ölçülerin',sonCevre('bel').son==null?'Henüz ölçü yok':`Bel ${tr(sonCevre('bel').son)} cm, başlangıçta ${tr(sonCevre('bel').ilk)} cm`),satir('git:check-in',ik('fa-clipboard-check'),'Haftalık kayıt',al('checkin')?'Bu haftanınki tamam':'Bu haftanınki açık')])}
    ${bas('Haftalık çalışman')}${seg('ht',[['sure','Süre'],['set','Set']],e._ht)}<div data-ha>${haftaKart(e._ht,e._hi)}</div>
    ${bas('Çalışan kasların','git:kas-toparlanma','Toparlanma')}${seg('kg',[['7','Son 7 gün'],['30','Son 30 gün']],String(e._kg))}<div data-ka>${kasKart(e._kg,e._ks)}</div>
    ${bas('Kişisel rekorların')}${liste(REKOR.map(x=>satir('git:egzersiz/'+x[0],kf(HR[x[0]]||R.gym),x[1],`${x[2]} · ${x[3]}`,etiket(x[4]))))}
    ${bas('İlerleme fotoğrafların')}${fotoKutu(FOTO,1)}<p class="aa-alt il-kilit">${fa('fa-lock')} Yalnız sen görürsün.</p>
    ${bas('Dönüşümün')}${cift(fk('git:donusum',R.salonSb,'3B kıyas','Başlangıç, bugün, hedef','height:176px')+fk('git:donusum-foto',R.plaka,'Fotoğraflı dönüşüm','Bugünkü hâlin ve hedefin','height:176px'))}
    ${bas('Kayıtların')}${liste([satir('git:rozetlerim',ik('fa-medal'),'Rozetlerim',`${tr(UYE.puan)} puan`),satir('git:enerji-defterim',ik('fa-fire-flame-simple'),'Enerji defterim','Öğün, su ve aktivite'),satir('git:fit-testleri',ik('fa-clipboard-question'),'Fit testlerim','Kuvvet, denge, esneklik')])}</div>`,
    alt:btn('git:olcum-ekle','Ölçüm ekle','ana','fa-plus')};},
  kur(e){e.addEventListener('input',o=>{if(o.target.closest('.il-cz'))czOku(e,o.target);});e.addEventListener('change',o=>{if(o.target.dataset.foto)fotoAl(o.target,FOTO,()=>{taze(e);bildir(e,'Fotoğrafın eklendi. Yalnız sen görürsün.',null,'tamam');},e);});},
  tikla(e,h){const p=h.closest('.il-har .an-bolge');if(p&&V().kaslar[p.dataset.kas])this.ey.kas(e,null,p.dataset.kas);},
  ey:{olcu:(e,b,i)=>{DF.tek(b);koy('ilOlcu',+i);q(e,'[data-ol]').innerHTML=olcuKart();},
    ht:(e,b,t)=>{DF.tek(b);e._ht=t;q(e,'[data-ha]').innerHTML=haftaKart(t,e._hi);},hafta:(e,b,i)=>{e._hi=+i;q(e,'[data-ha]').innerHTML=haftaKart(e._ht,+i);},
    kg:(e,b,g)=>{DF.tek(b);e._kg=+g;q(e,'[data-ka]').innerHTML=kasKart(+g,e._ks);},
    kas:(e,b,k)=>{e._ks=k;q(e,'[data-ks]').innerHTML=kasSec(k,e._kg);e.querySelectorAll('.il-kl button').forEach(x=>{const o=x.dataset.e==='kas:'+k;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o);});e.querySelectorAll('.il-har .an-bolge').forEach(x=>x.classList.toggle('secili',x.dataset.kas===k));},
    gecmis:e=>gecmisPen(e),
    olcumsil:(e,b,g)=>{const esk=olcumKoy(+g,null);DF.kapat(e);taze(e);bildir(e,`${tarih(+g)} ölçümü silindi.`,()=>{olcumKoy(+g,esk);taze(e);});},
    cevre:e=>pen(e,{bas:'Çevre ölçülerin',alt:'Başlangıç ve bugün',ic:`<div class="il-tab"><div class="kb"><span></span><span>Başlangıç</span><span>Bugün</span></div>${CEVRE.map(c=>{const s=sonCevre(c[0]);return `<div><b>${c[1]}</b><span>${s.ilk==null?'Yok':tr(s.ilk)+' cm'}</span><span><b>${s.son==null?'Yok':tr(s.son)+' cm'}</b></span></div>`;}).join('')}</div>`,dug:btn('git:olcum-ekle','Ölçüm ekle','ana','fa-plus')})},
  haller:[{ad:'İlerlemem, haftalık süre ve kaslar',sonra:e=>{q(e,'.aa-kay').scrollTop=980;}},{ad:'İlerlemem, ölçüm geçmişi',sonra:e=>gecmisPen(e)}]});
const ek=n=>{const u=['ı','i','si','ü','ü','i','sı','si','i','u'][n%10];return n===100?'ü':n%10?u:({10:'u',20:'si',30:'u',40:'ı',50:'si',60:'ı',70:'i',80:'i',90:'ı'}[n]||'ı');};
const gecmisPen=e=>{const l=kayitlar().slice().reverse();return pen(e,{bas:'Ölçüm geçmişin',alt:`${l.length} ölçüm`,ic:liste(l.map(x=>satir('',ik((KAYNAK[x.kaynak]||KAYNAK.ev)[1]),[x.kilo!=null&&tr(x.kilo)+' kg',x.yag!=null&&'%'+tr(x.yag)+' yağ'].filter(Boolean).join(' · ')||(x.kas!=null?tr(x.kas)+' kg kas':'Çevre ölçüsü'),`${x.g?tarih(x.g):'Bugün'} · ${(KAYNAK[x.kaynak]||KAYNAK.ev)[0]}${x.kas!=null&&x.kilo!=null?`<br>${tr(x.kas)} kg kas`:''}`,l.length>1?d('olcumsil:'+x.g,'il-kare',fa('fa-trash-can'),`aria-label="${tarih(x.g)} ölçümünü sil"`):''))),dug:btn('git:olcum-ekle','Ölçüm ekle','ana','fa-plus')});};

/* ═════════ Ölçüm ekle ═════════ */
const ALAN={kilo:{ad:'Kilo',b:'kg',mn:30,mx:250,ad2:.1,fark:5},yag:{ad:'Yağ oranı',b:'%',mn:3,mx:60,ad2:.1,fark:4},kas:{ad:'Kas kütlesi',b:'kg',mn:10,mx:120,ad2:.1,fark:3},uyku:{ad:'Uyku',b:'saat',mn:0,mx:16,ad2:.5}};
CEVRE.forEach(c=>ALAN[c[0]]={ad:c[1],b:'cm',mn:c[2],mx:c[3],ad2:.5,fark:8});
const onceki=k=>OA.includes(k)?(son(k)||{})[k]:sonCevre(k).son;
const olcer=(k,deger,alt,hata)=>{const a=ALAN[k];return `<div class="il-olc ${hata?'hatali':''}" data-alan="${k}"><span class="yazi"><b>${a.ad}</b><small>${alt||''}</small></span><span class="il-tut">${d(`az:${k}`,'',fa('fa-minus'),`aria-label="${a.ad}, azalt"`)}<span class="gir"><input name="${k}" inputmode="decimal" autocomplete="off" maxlength="6" value="${deger==null?'':tr(deger)}" aria-label="${a.ad}, ${a.b}"><i>${a.b}</i></span>${d(`cok:${k}`,'',fa('fa-plus'),`aria-label="${a.ad}, artır"`)}</span><em role="alert">${hata?fa('fa-circle-exclamation')+' '+hata:''}</em></div>`;};
const alanHata=(e,k,t,uyari)=>{const x=q(e,`[data-alan="${k}"]`);x.classList.toggle('hatali',!!t&&!uyari);x.classList.toggle('uyari',!!t&&!!uyari);q(x,'em').innerHTML=t?`${fa(uyari?'fa-circle-info':'fa-circle-exclamation')} ${t}`:'';};
const alanDenet=(k,ham)=>{const a=ALAN[k],v=say(ham);if(v===null)return {v:null};if(isNaN(v))return {h:'Yalnız sayı yaz. Örnek: 82,5'};if(v<a.mn||v>a.mx)return {h:a.b==='%'?`%${a.mn} ile %${a.mx} arasında olmalı.`:`${a.mn} ile ${a.mx} ${a.b} arasında olmalı.`};return {v:Math.round(v*10)/10};};
const degis=(e,k,yon)=>{const i=q(e,`[name="${k}"]`),a=ALAN[k];let v=say(i.value);if(v===null||isNaN(v))v=onceki(k)||a.mn;v=Math.min(a.mx,Math.max(a.mn,Math.round((v+yon*a.ad2)*10)/10));i.value=tr(v);i.dispatchEvent(new Event('input',{bubbles:true}));};
const olcumAlan=(e,k)=>{const o=onceki(k),r=alanDenet(k,q(e,`[name="${k}"]`).value);if(r.h){alanHata(e,k,r.h);return r;}const f=r.v!=null&&o!=null?Math.abs(r.v-o):0;if(f>ALAN[k].fark){r.u=`Son ölçümünden ${bir(Math.round(f*10)/10,ALAN[k].b==='%'?'puan':ALAN[k].b)} farklı.`;alanHata(e,k,r.u,1);}else alanHata(e,k,'');return r;};
const altYazi=k=>{const s=OA.includes(k)?son(k):null,v=onceki(k);return v==null?'İlk ölçüm':`Son ${bir(v,ALAN[k].b)}${s?` · ${s.g?tarih(s.g):'bugün'}`:''}`;};
function olcumKaydet(e,onay){const o={kaynak:e._k,cevre:{}},hepsi=OA.concat(CEVRE.map(c=>c[0]));let ilk,uy=[],n=0;
  hepsi.forEach(k=>{const r=olcumAlan(e,k);if(r.h)ilk=ilk||k;else if(r.v!=null){n++;if(OA.includes(k))o[k]=r.v;else o.cevre[k]=r.v;if(r.u)uy.push(`${ALAN[k].ad}: ${r.u}`);}});
  if(!ilk&&o.kilo!=null&&o.kas!=null&&o.kas>=o.kilo*.75){ilk='kas';alanHata(e,'kas','Kilona göre çok yüksek. Değeri kontrol et.');}
  if(ilk){const x=q(e,`[data-alan="${ilk}"]`);x.scrollIntoView({block:'center',behavior:DF.hareket()?'smooth':'auto'});q(x,'input').focus({preventScroll:true});return;}
  if(!n){bildir(e,'En az bir ölçü yaz.',null,'hata');return;}
  if(uy.length&&!onay){DF.sor(e,{ik:'fa-weight-scale',bas:'Bu değer doğru mu?',metin:uy.join(' '),evet:'Doğru, kaydet',hayir:'Düzelt',tamam:()=>olcumKaydet(e,1)});return;}
  const g=e._g,esk=olcumKoy(g,o);bitir(e,'Ölçümün kaydedildi.',()=>olcumKoy(g,esk));}
DF.ekran('olcum-ekle',{ad:'Ölçüm ekle',grup:G,sira:21,tur:'alt',iskelet:'form',menu:false,
  ciz(p,e){e._k=e._k||'ev';e._g=e._g||0;return {ic:`<div class="aa-ic">${seg('kaynak',Object.entries(KAYNAK).map(([k,v])=>[k,v[0]]),e._k)}
    ${satir('gun',ik('fa-calendar-day'),'<span data-g>'+(e._g?tarih(e._g):'Bugün')+'</span>','<span data-gs>'+(e._g?gunAd(e._g):'6 Kasım Cuma')+'</span>')}
    ${bas('Vücut')}<div class="il-olcer">${OA.map(k=>olcer(k,onceki(k),altYazi(k))).join('')}</div>
    <p class="aa-alt" data-kn>${KN[e._k]}</p>
    ${bas('Çevre')}<div class="il-olcer">${CEVRE.map(c=>olcer(c[0],null,altYazi(c[0]))).join('')}</div>
    <p class="aa-alt">Boş bıraktığın ölçü kaydedilmez. Ölçümler ilerlemeni göstermek içindir, tanı yerine geçmez.</p></div>`,alt:btn('kaydetOlcum','Kaydet','ana','fa-check')};},
  kur(e){e.addEventListener('input',o=>{const k=o.target.name;if(ALAN[k])olcumAlan(e,k);});},
  ey:{az:(e,b,k)=>degis(e,k,-1),cok:(e,b,k)=>degis(e,k,1),kaynak:(e,b,k)=>{DF.tek(b);e._k=k;q(e,'[data-kn]').textContent=KN[k];},kaydetOlcum:e=>olcumKaydet(e),
    gun:e=>pen(e,{bas:'Ölçüm günü',ic:liste([0,1,2,3,4,5,6].map(g=>secenek('gunsec:'+g,gunAd(g),tarih(g),g===e._g)))}),
    gunsec:(e,b,g)=>{e._g=+g;DF.kapat(e);q(e,'[data-g]').textContent=e._g?tarih(e._g):'Bugün';q(e,'[data-gs]').textContent=e._g?gunAd(e._g):'6 Kasım Cuma';}},
  haller:[{ad:'Ölçüm ekle, hatalı değer',sonra:e=>{const y=(k,v)=>{q(e,`[name="${k}"]`).value=v;olcumAlan(e,k);};y('kilo','8250');y('yag','%20');y('kas','48,2');}},
    {ad:'Ölçüm ekle, farkı büyük değer',sonra:e=>{q(e,'[name="kilo"]').value=tr(onceki('kilo')-7);olcumKaydet(e);}}]});
const KN={ev:'Sabah, aç karnına ölçmek günler arasını daha iyi karşılaştırır. Tartın yağ ve kası ölçmüyorsa o alanları boş bırak.',salon:'Salondaki cihazın verdiği değerleri yaz. Aynı cihazla ölçmek karşılaştırmayı kolaylaştırır.'};

/* ═════════ Enerji defteri ═════════ */
const OGUN={kahvalti:['Kahvaltı','08.20'],ogle:['Öğle','13.00'],ara:['Ara öğün','16.15'],aksam:['Akşam','19.45']};
const o_=(o,ad,kcal,p,k,y,r)=>({o,ad,kcal,p,k,y,r,saat:OGUN[o][1]}), a_=(ad,dk,kcal,saat,r,kay)=>({ad,dk,kcal,saat,r,kay:kay||'elle'});
const DEFTER=[
  {su:8,adim:7850,ogun:[o_('kahvalti','Yumurtalı tost, domates',430,24,41,18,Y.yumurta),o_('ogle','Izgara tavuk, sebze',560,48,34,22,Y.tavuk),o_('ara','Muz, badem',270,7,33,14,Y.muz),o_('aksam','Nohutlu salata, çorba',620,24,78,21,Y.salata)],akt:[a_('Alt Vücut Kuvvet',34,195,'19.30',R.squat,'antrenman')]},
  {su:8,adim:6420,ogun:[o_('kahvalti','Yulaf, meyve',420,17,60,12,R.kahvalti),o_('ogle','Somon, sebze',610,42,38,30,Y.somon),o_('aksam','Tavuklu kâse',590,44,56,20,R.kase)],akt:[a_('Core ve Denge',24,125,'19.40',R.core,'antrenman'),a_('Yürüyüş',20,80,'13.20',R.yuruyus)]},
  {su:8,adim:9120,ogun:[o_('kahvalti','Yumurtalı tost',430,24,41,18,Y.yumurta),o_('ogle','Mercimek çorbası, salata',520,22,72,16,Y.corba),o_('ara','Elma, badem',250,6,30,14,Y.elma),o_('aksam','Izgara tavuk, pilav',710,50,72,22,Y.tavuk)],akt:[a_('Yürüyüş',45,180,'18.10',R.yuruyus)]},
  {su:6,adim:7010,ogun:[o_('kahvalti','Yulaf, meyve',420,17,60,12,R.kahvalti),o_('ogle','Nohutlu salata',480,18,56,20,Y.salata),o_('ara','Çilekli yoğurt',150,8,22,3,Y.yogurt),o_('aksam','Somon, sebze',610,42,38,30,Y.somon)],akt:[a_('Kalça ve Arka Bacak',30,170,'19.30',R.halter,'antrenman')]},
  {adim:BUGUN.adim[0],ogun:[o_('kahvalti','Yulaf, yoğurt, meyve',420,19,58,13,R.kahvalti),o_('ogle','Tavuklu kâse',380,34,28,14,R.kase),o_('ara','Çilekli yoğurt, badem',320,14,34,14,Y.yogurt)],akt:[a_('Yürüyüş',30,120,'12.40',R.yuruyus),a_('Evde egzersiz',15,90,'07.30',R.yerde)]}];
let gunNo=4;
const gunAl=i=>{const x=al('defter',{})[i];return x||JSON.parse(JSON.stringify(DEFTER[i]));};
const gunKoy=(i,x)=>{const t=al('defter',{});t[i]=x;koy('defter',t);if(i===4)BUGUN.harcanan=top(x.akt,'kcal');};
const suAl=i=>i===4?al('su',BUGUN.su[0]):gunAl(i).su, suKoy=(i,n)=>{if(i===4){koy('su',n);BUGUN.su[0]=n;}else{const x=gunAl(i);x.su=n;gunKoy(i,x);}};
const top=(l,a)=>l.reduce((t,x)=>t+(x[a]||0),0), KCAL=BUGUN.kcal[1], HARC=400;
const suSatir=()=>{const n=suAl(gunNo),h=BUGUN.su[1];return `<div class="il-suy">${ik('fa-glass-water')}<span class="yazi"><b>${n} / ${h} bardak</b><span class="bardak" aria-hidden="true">${Array.from({length:h},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</span></span>${d('su:-1','il-kare',fa('fa-minus'),`aria-label="Bir bardak azalt" ${n?'':'disabled'}`)}${d('su:1','il-kare mavi',fa('fa-plus'),'aria-label="Bir bardak ekle"')}</div>`;};
const defterIc=()=>{const x=gunAl(gunNo),g=GUN[gunNo],k=top(x.ogun,'kcal'),h=top(x.akt,'kcal'),giz=al('kaloriGizle',false),bugun=gunNo===4,eksik=Object.keys(OGUN).filter(o=>!x.ogun.some(y=>y.o===o));
  const pay=(ad,n,m)=>`<div><small>${ad}</small>${giz?'':`<b>${tr(n,0)}</b><small>/ ${tr(m,0)} kcal</small>`}${cubuk(Math.min(100,n/m*100))}</div>`;
  return `<div class="aa-foto-kart il-den" style="${bg(bugun?R.tabak:R.kase)}"><span class="gun">${bugun?'Bugün':g.t}</span><div class="il-pay ${giz?'gizli-say':''}">${pay('Alınan',k,KCAL)}${pay('Harcanan',h,HARC)}</div>${giz?'':`<div class="il-mak"><span>Protein <b>${tr(top(x.ogun,'p'),0)} g</b></span><span>Karbonhidrat <b>${tr(top(x.ogun,'k'),0)} g</b></span><span>Yağ <b>${tr(top(x.ogun,'y'),0)} g</b></span></div>`}</div>
    ${bas('Öğünler','git:ogun-ekle','Öğün ekle')}${cift(x.ogun.map((y,i)=>d('ogun:'+i,'aa-fk',`${giz?'':`<span class="aa-rz">${tr(y.kcal,0)} kcal</span>`}${yz(OGUN[y.o][0]+' · '+y.saat,esc(y.ad))}`,`style="${bg(y.r||R.tabak)};height:168px"`)).join('')+eksik.map(o=>d('git:ogun-ekle/'+o,'il-ekle',`${ik('fa-plus')}<b>${OGUN[o][0]}</b><small>Ekle</small>`,'style="height:168px"')).join(''))}
    ${bas('Su')}${suSatir()}
    ${bas('Aktivite','git:aktivite-ekle','Aktivite ekle')}${liste([...x.akt.map((y,i)=>satir('akt:'+i,kf(y.r||R.yuruyus),y.ad,`${y.saat} · ${y.dk} dk${giz?'':` · yaklaşık ${tr(y.kcal,0)} kcal`}`)),satir('git:bagli-uygulamalar',ik('fa-shoe-prints'),`${tr(x.adim,0)} adım`,'Telefonundan geldi')])}
    <div class="il-not">${anahtar('gizle','Kalori sayılarını gizle','Çubuklar kalır, sayılar gizlenir',giz)}</div><p class="aa-alt">Kalori değerleri yaklaşıktır. Kişisel beslenme planı için diyetisyenine danış.</p>`;};
/* Pazartesiden bugüne özet; dengede gün: alınan kalori hedefin yüzde 25 yakınında */
DF.enerjiHafta=()=>{const l=[0,1,2,3,4].map(i=>{const x=gunAl(i);return [top(x.ogun,'kcal'),top(x.akt,'kcal')];}).filter(x=>x[0]),o=k=>Math.round(l.reduce((a,x)=>a+x[k],0)/(l.length||1)/10)*10;return {n:l.length,denge:l.filter(x=>Math.abs(x[0]-KCAL)<=KCAL*.25).length,yenen:o(0),yakilan:o(1)};};
const defSerit=()=>`<div class="an-gunler il-gun">${GUN.map((g,i)=>d('defgun:'+i,(i===gunNo?'bugun ':'')+(i>4?'ileri':''),`<small>${g.g}</small><span>${g.n}</span>`,`aria-label="${g.t}${i>4?', henüz gelmedi':''}" aria-pressed="${i===gunNo}"`)).join('')}</div>`;
DF.ekran('enerji-defterim',{ad:'Enerji defterim',grup:G,sira:22,tur:'alt',iskelet:'detay',
  bos:{ik:'fa-utensils',bas:'Bugün defterin boş',metin:'İlk öğününü ya da aktiviteni ekle.',dugme:['Öğün ekle','ogun-ekle']},
  ciz:(p,e)=>{gunNo=e._gun=e._gun===undefined?4:e._gun;return {ic:`<div class="aa-ic">${defSerit()}<div data-df>${defterIc()}</div></div>`,alt:btn('git:aktivite-ekle','Aktivite ekle','','fa-person-running')+btn('git:ogun-ekle','Öğün ekle','ana','fa-plus')};},
  kur(e){e.addEventListener('click',()=>{gunNo=e._gun;},true);},
  ey:{defgun:(e,b,i)=>{if(+i>4){bildir(e,`${GUN[i].t} henüz gelmedi.`);return;}e._gun=+i;taze(e);},
    su:(e,b,y)=>{const n=Math.max(0,Math.min(12,suAl(gunNo)+ +y)),o=suAl(gunNo);suKoy(gunNo,n);q(e,'.il-suy').outerHTML=suSatir();if(n===8&&o===7)bildir(e,'Su hedefin tamam.',null,'tamam');},
    gizle:(e,b)=>{koy('kaloriGizle',!b.classList.contains('on'));taze(e);},
    ogun:(e,b,i)=>{const y=gunAl(gunNo).ogun[i];pen(e,{bas:OGUN[y.o][0],alt:`${y.saat} · ${esc(y.ad)}`,ic:`<div class="il-gor" style="${bg(y.r||R.tabak)}"></div><div class="il-uc dort"><span><small>Kalori</small><b>${tr(y.kcal,0)}</b></span><span><small>Protein</small><b>${tr(y.p||0,0)} g</b></span><span><small>Karb.</small><b>${tr(y.k||0,0)} g</b></span><span><small>Yağ</small><b>${tr(y.y||0,0)} g</b></span></div>${bas('Porsiyon')}${seg('porsiyon:'+i,[['0.5','Yarım'],['1','Aynı'],['1.5','Bir buçuk'],['2','İki']],'1')}`,dug:btn('ogunsil:'+i,'Sil','','fa-trash-can')+btn('porsiyonkoy:'+i,'Kaydet','ana')});e._por=1;},
    porsiyon:(e,b,a)=>{DF.tek(b);e._por=+a.split(':')[1];const y=gunAl(gunNo).ogun[a.split(':')[0]],s=e.querySelectorAll('.aa-pen .il-uc b');['kcal','p','k','y'].forEach((k,j)=>s[j].textContent=tr((y[k]||0)*e._por,0)+(j?' g':''));},
    porsiyonkoy:(e,b,i)=>{const x=gunAl(gunNo);['kcal','p','k','y'].forEach(k=>x.ogun[i][k]=Math.round((x.ogun[i][k]||0)*e._por));gunKoy(gunNo,x);DF.kapat(e);taze(e);bildir(e,'Porsiyon güncellendi.',null,'tamam');},
    ogunsil:(e,b,i)=>sil(e,'ogun',+i,'Öğün silindi.'),
    akt:(e,b,i)=>{const y=gunAl(gunNo).akt[i];pen(e,{bas:y.ad,alt:`${y.saat} · ${y.dk} dakika`,ic:`<div class="il-gor" style="${bg(y.r||R.yuruyus)}"></div>${bilgi('fa-fire-flame-simple',`Yaklaşık ${tr(y.kcal,0)} kcal`,y.kay==='antrenman'?'Tamamladığın antrenmandan':'Senin girdiğin kayıt')}`,dug:y.kay==='antrenman'?btn('git:'+DF.ozetRota((GUN[gunNo]||{}).t),'Özeti gör','ana'):btn('aktsil:'+i,'Sil','yikici','fa-trash-can')});},
    aktsil:(e,b,i)=>sil(e,'akt',+i,'Aktivite silindi.')},
  haller:[{ad:'Enerji defterim, önceki gün',sonra:e=>{e._gun=0;taze(e);}},{ad:'Enerji defterim, öğün ayrıntısı',sonra:e=>e.tanim.ey.ogun(e,null,1)}]});
function sil(e,t,i,yazi){const x=gunAl(gunNo),g=gunNo,esk=JSON.parse(JSON.stringify(x));x[t].splice(i,1);gunKoy(g,x);DF.kapat(e);taze(e);bildir(e,yazi,()=>{gunKoy(g,esk);taze(e);});}
BUGUN.harcanan=top(gunAl(4).akt,'kcal');BUGUN.su[0]=al('su',BUGUN.su[0]);

/* ═════════ Öğün ekle ═════════ s: sık, n: son eklenen */
const BESIN=[['Yumurta, haşlanmış','1 adet',78,6,1,5,Y.yumurta,'s'],['Yulaf ve meyve','1 kâse',310,10,52,7,R.kahvalti,'sn'],['Tavuk göğsü, ızgara','150 g',248,46,0,5,Y.tavuk,'s'],['Tavuklu kâse','1 kâse',380,34,28,14,R.kase,'n'],['Çilekli yoğurt','1 kâse',150,8,22,3,Y.yogurt,'sn'],['Badem','1 avuç, 28 g',164,6,6,14,Y.badem,'sn'],['Muz','1 orta boy',105,1,27,0,Y.muz,'s'],['Elma','1 orta boy',95,0,25,0,Y.elma,'s'],['Somon, ızgara','150 g',312,33,0,19,Y.somon,'n'],['Nohutlu salata','1 tabak',340,12,42,14,Y.salata,'n'],['Domates çorbası','1 kâse',130,3,18,5,Y.corba,'s']];
const kucuk=s=>String(s).toLocaleLowerCase('tr').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a');
const besinSatir=(x,i,n)=>`<div class="aa-satir">${kf(x[6])}<span class="yazi"><b>${esc(x[0])}</b><small>${x[2]} kcal · ${x[1]}</small></span>${n?d('besin:'+i+':-1','il-kare',fa('fa-minus'),`aria-label="${x[0]}, azalt"`)+`<b class="il-n">${n}</b>`:''}${d('besin:'+i+':1','il-kare mavi',fa('fa-plus'),`aria-label="${x[0]}, ekle"`)}</div>`;
const besinListe=e=>{const a=kucuk(e._ara||''),l=BESIN.map((x,i)=>[x,i]).filter(([x])=>a?kucuk(x[0]).includes(a):e._bt==='protein'?x[3]>=10:x[7].includes(e._bt==='son'?'n':'s'));
  return l.length?`<div class="aa-liste">${l.map(([x,i])=>besinSatir(x,i,e._sep[i]||0)).join('')}</div>`:`<div class="il-yok">${ik('fa-magnifying-glass')}<b>“${esc(e._ara)}” bulunamadı</b><small>Adını ve kalorisini kendin yazabilirsin.</small>${btn('elle','Elle ekle','','fa-pen')}</div>`;};
const sepTop=e=>Object.entries(e._sep).reduce((t,[i,n])=>t+BESIN[i][2]*n,0)+e._elle.reduce((t,x)=>t+x.kcal,0);
const sepAlt=e=>{const k=sepTop(e);return btn('ogunkaydet',k?`${OGUN[e._o][0]}: ${tr(k,0)} kcal ekle`:'Bir besin seç','ana','',k?'':'disabled');};
DF.ekran('ogun-ekle',{ad:'Öğün ekle',grup:G,sira:23,tur:'alt',iskelet:'liste',menu:false,
  ciz(p,e){e._o=OGUN[e._o||p]?e._o||p:'aksam';e._sep=e._sep||{};e._elle=e._elle||[];e._bt=e._bt||'sik';e._gun=e._gun===undefined?gunBul(e):e._gun;
    return {ad:gunEk('Öğün ekle',e._gun),ic:`<div class="aa-ic">${araKutu('Besin ya da yemek ara',e._ara)}<div class="il-ara-alt">${cipler('ogunsec',Object.entries(OGUN).map(([k,v])=>[k,v[0]]),e._o)}</div>
      ${seg('besintur',[['sik','Sık'],['son','Son'],['protein','Proteinli']],e._bt)}<div data-el>${elleIc(e)}</div><div data-bl>${besinListe(e)}</div>${satir('elle',ik('fa-pen'),'Listede yok mu?','Adını ve kalorisini yaz')}</div>`,alt:sepAlt(e)};},
  kur(e){araBagla(e,()=>{q(e,'[data-bl]').innerHTML=besinListe(e);});},
  ey:{ogunsec:(e,b,o)=>{DF.tek(b);e._o=o;q(e,'.df-altcubuk').innerHTML=sepAlt(e);},besintur:(e,b,t)=>{DF.tek(b);e._bt=t;q(e,'[data-bl]').innerHTML=besinListe(e);},
    besin:(e,b,a)=>{const [i,y]=a.split(':'),n=Math.max(0,Math.min(9,(e._sep[i]||0)+ +y));if(n)e._sep[i]=n;else delete e._sep[i];const s=b.closest('.aa-satir');s.outerHTML=besinSatir(BESIN[i],+i,n);q(e,'.df-altcubuk').innerHTML=sepAlt(e);},
    arasil:e=>araSil(e),
    elle:(e)=>pen(e,{bas:'Elle ekle',ic:`<div data-ef>${girdi({ad:'bad',etiket:'Ne yedin?',ipucu:'Örnek: ev köftesi',deger:esc(e._ara||''),ek:'maxlength="60"'})}${girdi({ad:'bkcal',etiket:'Kalori',ipucu:'Örnek: 320',ek:'inputmode="numeric" maxlength="4"'})}</div>`,dug:btn('ellekaydet','Listeye ekle','ana')}),
    ellekaydet:e=>{const a=q(e,'[name=bad]').value.trim(),k=say(q(e,'[name=bkcal]').value),ha=a?'':'Yemeğin adını yaz.',hk=k===null?'Kalorisini yaz.':!(k>=1&&k<=5000)?'1 ile 5.000 arasında olmalı.':'';if(ha||hk){q(e,'[data-ef]').innerHTML=girdi({ad:'bad',etiket:'Ne yedin?',deger:esc(a),hata:ha,ipucu:'Örnek: ev köftesi',ek:'maxlength="60"'})+girdi({ad:'bkcal',etiket:'Kalori',deger:k===null||isNaN(k)?'':k,hata:hk,ipucu:'Örnek: 320',ek:'inputmode="numeric" maxlength="4"'});q(e,ha?'[name=bad]':'[name=bkcal]').focus({preventScroll:true});return;}
      e._elle.push({ad:a,kcal:Math.round(k)});DF.kapat(e);q(e,'[data-el]').innerHTML=elleIc(e);q(e,'.df-altcubuk').innerHTML=sepAlt(e);},
    ellesil:(e,b,i)=>{e._elle.splice(+i,1);q(e,'[data-el]').innerHTML=elleIc(e);q(e,'.df-altcubuk').innerHTML=sepAlt(e);},
    ogunkaydet:e=>{const l=Object.entries(e._sep).map(([i,n])=>[BESIN[i],n]),t=j=>l.reduce((s,[x,n])=>s+x[j]*n,0),g=e._gun,x=gunAl(g),esk=JSON.parse(JSON.stringify(x));
      x.ogun.push({o:e._o,ad:l.map(([y,n])=>y[0].split(',')[0]+(n>1?' × '+n:'')).concat(e._elle.map(y=>y.ad)).join(', '),kcal:sepTop(e),p:t(3),k:t(4),y:t(5),r:l[0]?l[0][0][6]:R.tabak,saat:g===4?'17.10':OGUN[e._o][1]});
      const s=Object.keys(OGUN);x.ogun.sort((a,b)=>s.indexOf(a.o)-s.indexOf(b.o));gunKoy(g,x);bitir(e,`${OGUN[e._o][0]} deftere eklendi.`,()=>gunKoy(g,esk));}},
  haller:[{ad:'Öğün ekle, seçim yapıldı',p:'aksam',sonra:e=>{e._sep={2:1,0:2};taze(e);}},{ad:'Öğün ekle, sonuç yok',p:'aksam',sonra:e=>{araYaz(e,'karnıyarık');}},{ad:'Öğün ekle, elle giriş hatası',p:'aksam',sonra:e=>{e.tanim.ey.elle(e);q(e,'[name=bkcal]').value='9000';e.tanim.ey.ellekaydet(e);}}]});
const elleIc=e=>e._elle.length?liste(e._elle.map((x,i)=>satir('',ik('fa-pen'),esc(x.ad),`${tr(x.kcal,0)} kcal · elle eklendi`,d('ellesil:'+i,'il-kare',fa('fa-xmark'),`aria-label="${esc(x.ad)}, çıkar"`)))):'';
/* Ortak arama kutusu */
function araKutu(yer,deger){return `<div class="il-ara">${fa('fa-magnifying-glass')}<input type="search" enterkeyhint="search" autocomplete="off" placeholder="${yer}" aria-label="${yer}" value="${esc(deger||'')}">${d('arasil','sil',fa('fa-xmark'),`aria-label="Aramayı temizle" ${deger?'':'hidden'}`)}</div>`;}
function araBagla(e,f){e._araF=f;e.addEventListener('input',o=>{if(!o.target.closest('.il-ara'))return;e._ara=o.target.value.trim();q(e,'.il-ara .sil').hidden=!o.target.value;e._araF();});}
function araYaz(e,t){const i=q(e,'.il-ara input');i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}));}
function araSil(e){araYaz(e,'');q(e,'.il-ara input').focus({preventScroll:true});}

/* Saat seçimi: iki açılır liste, her cihazda 24 saat düzeni */
const saatSec=(ad,etk,v,h)=>{const [a,b]=v.split(':'),l=(n,m,s,y,t)=>`<select name="${n}" aria-label="${etk}, ${t}">${Array.from({length:m},(_,i)=>String(i*y).padStart(2,'0')).map(x=>`<option${x===s?' selected':''}>${x}</option>`).join('')}</select>`,b5=String(Math.round(+b/5)*5%60).padStart(2,'0');
  return `<div class="df-girdi il-ss ${h?'hatali':''}" data-saat="${ad}"><span>${etk}</span><span class="kutu">${fa('fa-clock')}${l(ad+'S',24,a,1,'saat')}<b>.</b>${l(ad+'D',12,b5,5,'dakika')}</span>${h?`<em role="alert">${fa('fa-circle-exclamation')} ${h}</em>`:''}</div>`;};
const saatOku=(x,ad)=>q(x,`[name=${ad}S]`).value+':'+q(x,`[name=${ad}D]`).value;
const gunBul=e=>{const u=DF.ust1(e.tel);return u&&u!==e&&u.tanim.id==='enerji-defterim'&&u._gun!==undefined?u._gun:4;}, gunEk=(ad,g)=>g===4?ad:`${ad} · ${GUN[g].t}`;

/* ═════════ Aktivite ekle ═════════ Kalori: MET × kilo × saat, yaklaşık. */
const AKT=[['Yürüyüş',2.9,R.yuruyus,1],['Koşu',8.3,R.kosu,1],['Bisiklet',6.8,Y.bisiklet,1],['Yüzme',6,R.havuz],['Kuvvet',4.5,R.dambil],['Esneme',2.3,R.esneme],['Yoga',2.5,R.nefes],['Grup dersi',5.5,R.grup],['Merdiven',5.8,R.merdiven]];
const TEMPO={hafif:['Hafif',.8],orta:['Orta',1],yuksek:['Yüksek',1.25]};
const aktKcal=e=>Math.round(AKT[e._a][1]*TEMPO[e._t][1]*OLCU[DF.model()][0][2]*e._dk/60/5)*5;
const aktGun=e=>{q(e,'[data-dk]').textContent=e._dk;q(e,'[data-kc]').textContent=`Yaklaşık ${tr(aktKcal(e),0)} kcal`;e.querySelectorAll('[data-hz] button').forEach(b=>{const on=b.dataset.e==='dk:'+e._dk;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});};
const saatHata=(v,g)=>g===4&&v>'17:10'?'Bu saat henüz gelmedi.':'';
const aktSaat=(v,h)=>saatSec('saat','Başlangıç saati',v,h);
const aktMes=(v,h)=>girdi({ad:'mesafe',etiket:'Mesafe, km (isteğe bağlı)',deger:esc(v),hata:h,ipucu:'Örnek: 3,2',ek:'inputmode="decimal" maxlength="5"',ik:'fa-route'});
DF.ekran('aktivite-ekle',{ad:'Aktivite ekle',grup:G,sira:24,tur:'alt',iskelet:'form',menu:false,
  ciz(p,e){e._a=e._a===undefined?Math.max(0,AKT.findIndex(x=>kucuk(x[0])===kucuk(p||''))):e._a;e._t=e._t||'orta';e._dk=e._dk||30;e._gun=e._gun===undefined?gunBul(e):e._gun;
    return {ad:gunEk('Aktivite ekle',e._gun),ic:`<div class="aa-ic">${bas('Ne yaptın?')}${uc(AKT.map((x,i)=>d('tur:'+i,'aa-fk sec'+(i===e._a?' on':''),yz(x[0]),`style="${bg(x[2])};height:92px" aria-pressed="${i===e._a}"`)).join(''))}
      ${bas('Kaç dakika?')}<div class="il-dk">${d('dkd:-5','il-kare',fa('fa-minus'),'aria-label="5 dakika azalt"')}<span><b data-dk>${e._dk}</b> dk</span>${d('dkd:5','il-kare',fa('fa-plus'),'aria-label="5 dakika artır"')}</div><div data-hz>${seg('dk',[15,30,45,60].map(x=>[x,x+' dk']),e._dk)}</div>
      ${bas('Tempo')}${seg('tempo',Object.entries(TEMPO).map(([k,v])=>[k,v[0]]),e._t)}
      <div class="il-kcal">${ik('fa-fire-flame-simple')}<b data-kc>Yaklaşık ${tr(aktKcal(e),0)} kcal</b></div>
      <div data-as>${aktSaat('16:30')}</div><div data-am ${AKT[e._a][3]?'':'hidden'}>${aktMes('')}</div></div>`,alt:btn('aktkaydet','Deftere ekle','ana','fa-check')};},
  ey:{tur:(e,b,i)=>{DF.tek(b);e._a=+i;q(e,'[data-am]').hidden=!AKT[i][3];aktGun(e);},dk:(e,b,n)=>{e._dk=+n;aktGun(e);},dkd:(e,b,n)=>{const y=e._dk+ +n;if(y<5||y>300){bildir(e,y<5?'En az 5 dakika.':'En fazla 300 dakika.');return;}e._dk=y;aktGun(e);},tempo:(e,b,t)=>{DF.tek(b);e._t=t;aktGun(e);},
    aktkaydet:e=>{const s=saatOku(e,'saat'),mv=q(e,'[name=mesafe]').value,m=AKT[e._a][3]?say(mv):null,hs=saatHata(s,e._gun),hm=m!==null&&!(m>=.1&&m<=300)?'0,1 ile 300 km arasında olmalı.':'';
      q(e,'[data-as]').innerHTML=aktSaat(s,hs);q(e,'[data-am]').innerHTML=aktMes(mv,hm);if(hs||hm){const x=q(e,hs?'[name=saatS]':'[name=mesafe]');x.focus({preventScroll:true});x.closest('.df-girdi').scrollIntoView({block:'center'});return;}
      const g=e._gun,x=gunAl(g),esk=JSON.parse(JSON.stringify(x));x.akt.push({ad:AKT[e._a][0]+(m?`, ${tr(m)} km`:''),dk:e._dk,kcal:aktKcal(e),saat:s.replace(':','.'),r:AKT[e._a][2],kay:'elle'});gunKoy(g,x);bitir(e,`${AKT[e._a][0]} deftere eklendi.`,()=>gunKoy(g,esk));}},
  haller:[{ad:'Aktivite ekle, hatalı saat',p:'Koşu',sonra:e=>{q(e,'[name=saatS]').value='21';e.tanim.ey.aktkaydet(e);}}]});

/* ═════════ Haftalık kayıt (check-in) ═════════ */
const CI_AD=['Ölçülerin','Uykun ve enerjin','Fotoğrafların','Özet'], ENJ=['Çok düşük','Düşük','Orta','İyi','Çok iyi'], CHIS=[['iyi','İyi',R.kosucular],['orta','Orta',R.mekik],['zor','Zor',R.yorgun]];
const CI_ORNEK={kilo:82.5,bel:92,uyku:7,his:'iyi',enerji:4,uyum:80,agri:'yok'};
const CI_GEC=[['26 Ekim – 1 Kasım','83,1 kg · uyum %85','Bel ölçün düzenli iniyor. Kürek çekmede ağırlığı aynı tut.'],['19 – 25 Ekim','83,4 kg · uyum %70','Uykunu yedi saatin altına düşürme.']];
const ciEtk=(t,n)=>`<h3 class="bas">${t}</h3>${n?`<p class="aa-alt">${n}</p>`:''}`;
const ciHata=(e,k)=>e._h&&e._h[k]?`<em class="il-hata" role="alert">${fa('fa-circle-exclamation')} ${e._h[k]}</em>`:'';
const ciAdim=[
  e=>`<div class="il-olcer">${olcer('kilo',e._c.kilo,altYazi('kilo'),e._h.kilo)}</div>${bas('Çevre ölçüleri')}<div class="il-olcer">${CEVRE.map(c=>olcer(c[0],e._c[c[0]],altYazi(c[0]),e._h[c[0]])).join('')}</div><p class="aa-alt">Ölçmediğini boş bırak.</p>`,
  e=>`${ciEtk('Haftan nasıl geçti?')}<div class="il-ust">${uc(CHIS.map(x=>d('chis:'+x[0],'aa-fk sec'+(e._c.his===x[0]?' on':''),yz(x[1]),`style="${bg(x[2])};height:104px" aria-pressed="${e._c.his===x[0]}"`)).join(''))}</div>${ciHata(e,'his')}
    <div class="il-olcer il-bol">${olcer('uyku',e._c.uyku,'Bir gecede ortalama',e._h.uyku)}</div>
    ${bas('Enerjin')}<div class="il-bes" role="group" aria-label="Enerji">${ENJ.map((x,i)=>d('cenerji:'+(i+1),e._c.enerji===i+1?'on':'',i+1,`aria-label="${i+1}, ${x}" aria-pressed="${e._c.enerji===i+1}"`)).join('')}</div><div class="il-xe"><span>${ENJ[0]}</span><b>${e._c.enerji?ENJ[e._c.enerji-1]:''}</b><span>${ENJ[4]}</span></div>${ciHata(e,'enerji')}
    ${bas('Plana uyumun')}<div class="il-uyum"><b data-uy>%${e._c.uyum==null?50:e._c.uyum}</b><input type="range" name="uyum" min="0" max="100" step="5" value="${e._c.uyum==null?50:e._c.uyum}" style="--b:${e._c.uyum==null?50:e._c.uyum}%" aria-label="Plana uyum, yüzde"></div>
    ${bas('Ağrı ya da rahatsızlık')}${seg('cagri',[['yok','Yok'],['var','Var']],e._c.agri)}${e._c.agri==='var'?girdi({ad:'yer',etiket:'Neresi?',deger:esc(e._c.yer||''),ipucu:'Örnek: sağ diz, merdiven çıkarken',ek:'maxlength="80"',hata:e._h.yer})+'<p class="aa-alt">Ağrı sürerse ya da artarsa antrenmanı bırak, bir sağlık uzmanına görün.</p>':''}`,
  e=>`${ciEtk('Üç açıdan çek','Aynı ışık, aynı mesafe. İstemezsen bu adımı geç.')}<div class="il-ust il-buyuk">${fotoKutu(e._f)}</div><p class="aa-alt il-kilit">${fa('fa-lock')} Yalnız sen ve antrenörün görür.</p>`,
  e=>{const c=e._c,cv=CEVRE.filter(x=>c[x[0]]!=null).map(x=>`${x[1]} ${tr(c[x[0]])} cm`).join(', '),n=ACI.filter(a=>e._f[a[0]]).length;return `${ciEtk('2 – 8 Kasım')}${liste([satir('cadim:1',ik('fa-weight-scale'),`${tr(c.kilo)} kg`,cv||'Çevre ölçüsü yok'),satir('cadim:2',ik('fa-moon'),`${tr(c.uyku)} saat uyku`,`Haftan ${(CHIS.find(x=>x[0]===c.his)||['',''])[1].toLocaleLowerCase('tr')}, enerjin ${ENJ[c.enerji-1].toLocaleLowerCase('tr')}`),satir('cadim:2',ik('fa-list-check'),`Plana uyumun %${c.uyum==null?50:c.uyum}`,c.agri==='var'?'Ağrı: '+esc(c.yer):'Ağrı ya da rahatsızlık yok'),satir('cadim:3',ik('fa-camera'),n?`${n} fotoğraf`:'Fotoğraf yok',n?ACI.filter(a=>e._f[a[0]]).map(a=>a[1]).join(', '):'İstersen ekle')])}
    ${girdi({ad:'not',etiket:'Not (isteğe bağlı)',tip:'metin',deger:esc(c.not||''),ipucu:'Zorlandığın hareket, gelecek hafta için isteğin',ek:'maxlength="500"'})}<p class="aa-alt">Kaydı yalnız antrenörün ${ANT[0].ad} görür.</p>`;}];
const ciGecmis=()=>bas('Önceki haftalar')+liste(CI_GEC.map((x,i)=>satir('cgec:'+i,ik('fa-clipboard-check'),x[0],x[1])));
const ciTamam=()=>{const c=al('checkin',CI_ORNEK)||CI_ORNEK;return {ic:`<div class="aa-ic"><div class="il-bitti"><span class="aa-ik">${fa('fa-check')}</span><h2>Bu haftanın kaydı tamam</h2><p>${ANT[0].ad} bakınca haber vereceğiz.</p></div><div class="il-uc"><span><small>Kilo</small><b>${tr(c.kilo)} kg</b></span><span><small>Uyku</small><b>${tr(c.uyku)} saat</b></span><span><small>Enerji</small><b>${c.enerji} / 5</b></span></div>${liste([satir('',ik('fa-calendar-day'),'Sıradaki kayıt','9 Kasım Pazartesi açılır')])}${ciGecmis()}</div>`,alt:btn('cduzenle','Düzenle','','fa-pen')+btn('git:ilerlemem','İlerlememi gör','ana')};};
const ciTopla=e=>{e.querySelectorAll('.il-olc input').forEach(i=>{const r=alanDenet(i.name,i.value);if(!r.h)e._c[i.name]=r.v;});const y=q(e,'[name=yer]'),n=q(e,'[name=not]');if(y)e._c.yer=y.value.trim();if(n)e._c.not=n.value.trim();if(!e._ornek)koy('checkinTaslak',e._c);};
const ciDenet=(e,a)=>{const h={};if(a<2)e.querySelectorAll('.il-olc input').forEach(i=>{const r=alanDenet(i.name,i.value);if(r.h)h[i.name]=r.h;else if(r.v===null&&i.name==='kilo')h.kilo='Kilonu yaz.';else if(r.v===null&&i.name==='uyku')h.uyku='Ortalama kaç saat uyuduğunu yaz.';});
  if(a===1){if(!e._c.his)h.his='Birini seç.';if(!e._c.enerji)h.enerji='1 ile 5 arasında seç.';if(e._c.agri==='var'&&!q(e,'[name=yer]').value.trim())h.yer='Neresi olduğunu yaz.';}return h;};
function ciGit(e,a){e._ad=a;e._h={};taze(e);q(e,'.aa-kay').scrollTop=0;}
DF.ekran('check-in',{ad:'Haftalık kayıt',grup:G,sira:25,tur:'alt',iskelet:'form',menu:false,
  bos:{ik:'fa-clipboard-check',bas:'Yeni kayıt pazartesi açılır',metin:'Her hafta bir kez doldurursun.',dugme:['İlerlemeni gör','ilerlemem']},
  ciz(p,e){if(e._ad===undefined){const n=+p;e._ornek=n>1||p==='bitti';e._ad=p==='bitti'||(!p&&al('checkin'))?4:n>=1&&n<=4?n-1:0;e._c=e._ornek?{...CI_ORNEK}:{agri:'yok',kilo:onceki('kilo'),...al('checkinTaslak',{})};e._f={};e._h={};}
    if(e._ad===4)return ciTamam();
    return {ic:`<div class="aa-ic"><div class="il-iler" role="progressbar" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${e._ad+1}" aria-label="Adım"><span>${[0,1,2,3].map(i=>`<i class="${i<=e._ad?'d':''}"></i>`).join('')}</span><small>${e._ad+1} / 4 · ${CI_AD[e._ad]}</small></div>${ciAdim[e._ad](e)}${e._ad?'':ciGecmis()}</div>`,
      alt:(e._ad?btn('cgeri','Geri'):'')+(e._ad===3?btn('cgonder','Kaydı gönder','ana','fa-paper-plane'):btn('cileri',e._ad===2&&!ACI.some(a=>e._f[a[0]])?'Fotoğrafsız devam et':'Devam et','ana'))};},
  kur(e){e.addEventListener('input',o=>{const i=o.target;if(i.name==='uyum'){e._c.uyum=+i.value;i.style.setProperty('--b',i.value+'%');q(e,'[data-uy]').textContent='%'+i.value;}else if(ALAN[i.name])alanHata(e,i.name,alanDenet(i.name,i.value).h||'');if(i.name)ciTopla(e);});
    e.addEventListener('change',o=>{if(o.target.dataset.foto)fotoAl(o.target,e._f,()=>taze(e),e);});},
  ey:{az:(e,b,k)=>k==='uyku'?uykuDeg(e,-1):degis(e,k,-1),cok:(e,b,k)=>k==='uyku'?uykuDeg(e,1):degis(e,k,1),
    geri:e=>{if(e._ad>0&&e._ad<4){ciTopla(e);ciGit(e,e._ad-1);}else{if(e._ad===0)ciTopla(e);DF.geri(e);}},cgeri:e=>{ciTopla(e);ciGit(e,e._ad-1);},cadim:(e,b,n)=>{ciTopla(e);ciGit(e,+n-1);},
    chis:(e,b,h)=>{ciTopla(e);e._c.his=h;delete e._h.his;taze(e);},cenerji:(e,b,n)=>{ciTopla(e);e._c.enerji=+n;delete e._h.enerji;taze(e);},cagri:(e,b,a)=>{ciTopla(e);e._c.agri=a;delete e._h.yer;taze(e);},
    cileri:e=>{const h=ciDenet(e,e._ad);ciTopla(e);if(Object.keys(h).length){const yaz={};e.querySelectorAll('.il-olc input').forEach(i=>yaz[i.name]=i.value);e._h=h;taze(e);for(const k in yaz)q(e,`[name="${k}"]`).value=yaz[k];const x=q(e,'.hatali,.il-hata');if(x)x.scrollIntoView({block:'center'});return;}if(e._ad===1&&e._c.uyum==null)e._c.uyum=50;ciGit(e,e._ad+1);},
    cgonder:e=>{ciTopla(e);const c={...e._c};koy('checkin',c);koy('checkinTaslak',{});if(!e._ornek){const o={kilo:c.kilo,kaynak:'ev',cevre:{}};CEVRE.forEach(x=>{if(c[x[0]]!=null)o.cevre[x[0]]=c[x[0]];});olcumKoy(0,{...((al('olcumEk',{})[DF.model()]||{})[0]||{}),...o});}ciGit(e,4);bildir(e,'Kaydın gönderildi.',null,'tamam');},
    cduzenle:e=>{e._c={agri:'yok',...al('checkin',CI_ORNEK)};ciGit(e,0);},
    cgec:(e,b,i)=>{const x=CI_GEC[i];pen(e,{bas:x[0],alt:x[1],ic:bilgi('fa-user',ANT[0].ad,x[2]),dug:btn('kapat','Kapat')});}},
  haller:[{ad:'Haftalık kayıt, hatalı ölçü',p:'1',sonra:e=>{e._ornek=1;q(e,'[name=kilo]').value='';q(e,'[name=bel]').value='920';e.tanim.ey.cileri(e);}},{ad:'Haftalık kayıt, uyku ve enerji',p:'2'},{ad:'Haftalık kayıt, fotoğraf',p:'3',sonra:e=>{e._f.on=DF.model()==='erkek'?'img/donusum-ben-bugun.webp':R.gym;taze(e);}},{ad:'Haftalık kayıt, özet',p:'4'},{ad:'Haftalık kayıt, gönderildi',p:'bitti'}]});
const uykuDeg=(e,y)=>{const i=q(e,'[name=uyku]');let v=say(i.value);v=v===null||isNaN(v)?7:v+y*.5;i.value=tr(Math.max(0,Math.min(16,v)));i.dispatchEvent(new Event('input',{bubbles:true}));};

/* ═════════ Hazırlık puanı ═════════ Uyku ve his değişince puan yeniden hesaplanır (örnek hesap). */
const kadran=(o,r)=>{const c=2*Math.PI*37;return `<svg viewBox="0 0 84 84" aria-hidden="true"><g transform="rotate(-90 42 42)" fill="none" stroke-width="8"><circle cx="42" cy="42" r="37" stroke="#ECECEC"/><circle cx="42" cy="42" r="37" stroke="${r}" stroke-dasharray="${c*o} ${c}"/></g></svg>`;};
const HISLER=[['Yorgunum',R.yorgun,-8],['İyiyim',R.mekik,0],['Çok iyiyim',R.kettlebell,5]];
const uykuAl=()=>al('uyku',{yat:'23:40',kalk:'06:50',dk:430});
const sureYaz=m=>`${Math.floor(m/60)} sa${m%60?` ${m%60} dk`:''}`;
const uykuPay=m=>Math.round(m<360?Math.max(10,m/360*58):m<=430?58+(m-360)/70*28:Math.min(98,86+(m-430)/50*10));
const puan=()=>{const m=uykuAl().dk,u=m<360?Math.max(35,66-(360-m)/6):m<=430?66+(m-360)/70*12:Math.min(88,78+(m-430)/50*6);return Math.max(20,Math.min(96,Math.round(u+HISLER[al('his',1)][2])));};
const puanSoz=p=>p<60?'Bugün dinlenmek iyi gelir':p<74?'Bugün hafif çalış':p<83?'Bugün antrenman için iyi':'Bugün zorlayabilirsin';
const puanYaz=()=>{const p=puan();BUGUN.hazirlik=p;B.deger=String(p);B.oran=p/100;BUGUN.uyku=sureYaz(uykuAl().dk);};puanYaz();
const EH=()=>[['Cmt',70],['Paz',74],['Pzt',82],['Sal',71],['Çar',76],['Per',80],['Cum',puan()]];
const gr=l=>`<div class="ee-gr">${l.map((x,i)=>`<div class="${i===l.length-1?'b':''}"><b>${x[1]}</b><i style="height:${Math.max(6,(x[1]-40)*1.9)}px"></i>${x[0]}</div>`).join('')}</div>`;
const ort=()=>Math.round(EH().reduce((t,x)=>t+x[1],0)/7);
const hazPay=()=>{const h=al('his',1);return [['Uyku',sureYaz(uykuAl().dk),uykuPay(uykuAl().dk),'uykugir'],['Kas toparlanması','Üst vücut hazır',92,'git:kas-toparlanma'],['Son 7 günün yükü','Dengeli',74,'git:ilerlemem'],['Dinlenme nabzı','58 · her zamanki gibi',70,'git:bagli-uygulamalar'],['Nasıl hissettiğin',HISLER[h][0],[40,74,94][h],'']].map(x=>{const ic=`<span class="u"><b>${x[0]}</b><span>${x[1]}</span></span>${cubuk(x[2])}`;return x[3]?d(x[3],'il-pb',ic):`<div class="il-pb">${ic}</div>`;}).join('');};
const hazHalka=()=>`<div class="ms-halka">${kadran(puan()/100,'#26B4EE')}<b>${puan()}</b><span>100 üzerinden</span></div><h2>${puanSoz(puan())}</h2>`;
const uykuKisa=()=>{const m=uykuAl().dk;return m<390?'6':m<450?'7':'8';};
const hazGun=e=>{puanYaz();q(e,'[data-mh]').innerHTML=hazHalka();q(e,'[data-hp]').innerHTML=hazPay();q(e,'[data-hg]').innerHTML=`<span>Ortalama <b>${ort()}</b> · bugün <b>${puan()}</b></span>${gr(EH())}`;q(e,'[data-ho]').innerHTML=hazOneri();};
const hazOneri=()=>{const p=puan(),a=fk('git:antrenman',R.dambil,B.siradaki,'Planın · 32 dk','height:200px'),b=fk('git:sure-ayari',R.halter,'Kısa tut','Aynı plan · 20 dk','height:200px'),c=fk('git:egzersiz/kopru',R.yerde,'Hafif bir gün','Esneme ve köprü','height:200px');return cift(p<74?c+b:a+c);};
DF.ekran('hazirlik',{ad:'Hazırlık puanı',grup:G,sira:26,tur:'foto',iskelet:'detay',
  bos:{ik:'fa-moon',bas:'Bugünün puanı henüz yok',metin:'Uykunu gir, puanın hesaplansın.',dugme:['Uykumu gir','hazirlik']},
  ciz:()=>`${hero(R.nefes,480,`<div class="ms-orta" data-mh>${hazHalka()}</div>`)}<div class="aa-ic">${bas('Dün gece kaç saat uyudun?','uykugir','Saat gir')}<div data-us>${seg('uyku',[6,7,8].map(x=>[x,x+' saat']),+uykuKisa())}</div>
    ${bas('Bugün nasılsın?')}${uc(HISLER.map((x,i)=>d('his:'+i,'aa-fk sec'+(i===al('his',1)?' on':''),yz(x[0]),`style="${bg(x[1])};height:104px" aria-pressed="${i===al('his',1)}"`)).join(''))}
    ${bas('Puanı ne belirledi?')}<div data-hp>${hazPay()}</div>
    ${bas('Bugün ne yapmalı?')}<div data-ho>${hazOneri()}</div>
    ${bas('Son 7 gün','git:enerji-egrisi','Enerji eğrisi')}<div class="aa-foto-kart" style="${bg(R.kosucular)}" data-hg><span>Ortalama <b>${ort()}</b> · bugün <b>${puan()}</b></span>${gr(EH())}</div>
    <p class="aa-alt">Puan uyku, toparlanma ve yüküne göre bir tahmindir, sağlık değerlendirmesi değildir.</p></div>`,
  ey:{uyku:(e,b,h)=>{DF.tek(b);const m={6:360,7:430,8:480}[h],k=uykuAl().kalk.split(':'),y=(+k[0]*60+ +k[1]-m+1440)%1440;koy('uyku',{kalk:uykuAl().kalk,yat:`${String(Math.floor(y/60)).padStart(2,'0')}:${String(y%60).padStart(2,'0')}`,dk:m});hazGun(e);},
    his:(e,b,i)=>{DF.tek(b);koy('his',+i);hazGun(e);},
    uykugir:e=>{const u=uykuAl();pen(e,{bas:'Dün geceki uykun',alt:'5 Kasım gecesi',ic:`<div class="il-saat">${saatSec('yat','Yattın',u.yat)}${saatSec('kalk','Kalktın',u.kalk)}</div><p class="il-sonuc" data-ud>${sureYaz(u.dk)}</p>`,dug:btn('uykukoy','Kaydet','ana'),kur:x=>x.addEventListener('input',()=>{const m=uykuFark(x);q(x,'[data-ud]').textContent=m<60||m>960?'1 ile 16 saat arasında olmalı.':sureYaz(m);})});},
    uykukoy:e=>{const x=q(e,'.aa-pen'),m=uykuFark(x);if(m<60||m>960){const s=q(x,'[data-ud]');s.classList.add('hatali');s.textContent='1 ile 16 saat arasında olmalı.';return;}koy('uyku',{yat:saatOku(x,'yat'),kalk:saatOku(x,'kalk'),dk:m});DF.kapat(e);q(e,'[data-us]').innerHTML=seg('uyku',[6,7,8].map(y=>[y,y+' saat']),+uykuKisa());hazGun(e);bildir(e,`Uykun kaydedildi: ${sureYaz(m)}.`,null,'tamam');}},
  haller:[{ad:'Hazırlık, uyku saatini gir',sonra:e=>e.tanim.ey.uykugir(e)},{ad:'Hazırlık, puanı ne belirledi',sonra:e=>{q(e,'.aa-kay').scrollTop=520;}}]});
const uykuFark=x=>{const a=saatOku(x,'yat'),b=saatOku(x,'kalk'),f=s=>{const [h,m]=s.split(':');return +h*60+ +m;};return (f(b)-f(a)+1440)%1440;};

/* ═════════ Enerji eğrisi ═════════ Onaylı 9. tasarım; genişlik ekrana göre açılır. */
const EG=[[6,34],[8,58],[10,80],[12,72],[14,52],[16,66],[17,78],[19.5,88],[21,64],[23,34],[24,24]];
const eg=s=>{for(let i=1;i<EG.length;i++)if(s<=EG[i][0]){const a=EG[i-1],b=EG[i],t=(s-a[0])/(b[0]-a[0]),k=(1-Math.cos(Math.PI*t))/2;return a[1]+(b[1]-a[1])*k;}return 24;};
const eX=s=>(s-6)/18*100, eY=v=>190-v*1.8;
const eRenk=s=>s<9?['#00628A','#23757A']:s<16?['#0078AD','#00628A']:s<20?['#003A57','#00719F']:['#0B1722','#123B57'];
/* saat tek yerde durur (pr-saat, '19.30'); burada sayıya çevrilir */
const antSaat=()=>{const [s,m]=DF.antSaat().split('.');return +s+(+m)/60;}, antKoy=a=>koy('pr-saat',String(Math.floor(a)).padStart(2,'0')+'.'+(a%1?'30':'00'));
const eSoz=s=>{const a=antSaat();return Math.abs(s-a)<.3?(a===19.5?'Günün en güçlü saati. Antrenmanın burada.':'Antrenmanın burada.'):s<9?'Yavaş uyan. Hafif esneme yeter.':s<12?'Zihnin ve bedenin açık. Kuvvet için iyi bir aralık.':s<15?'Öğle düşüşü. Kısa bir yürüyüş iyi gelir.':s<18.5?'Enerjin yükseliyor. Antrenmanı beklemeye değer.':s<20.5?'Günün en güçlü saati.':s<22?'Enerjin iniyor. Ağır set yerine esneme.':'Dinlenme vakti.';};
const eSa=s=>`${String(Math.floor(s)).padStart(2,'0')}.${String(Math.round(s%1*60)).padStart(2,'0')}`;
const eYol=(()=>{let p='';for(let s=6;s<=24;s+=.25)p+=(p?'L':'M')+(eX(s)*3.9).toFixed(1)+' '+eY(eg(s)).toFixed(1);return p;})();
const EF=[R.sahilSabah,R.patika,R.yol,R.gece], eF=s=>s<9.5?0:s<16?1:s<20.5?2:3, SIMDI=17.1667;
function eeKur(e,s){const h=q(e,'.ee-hero'),r=eRenk(s);h.style.setProperty('--g1',r[0]);h.style.setProperty('--g2',r[1]);h.querySelectorAll('.foto').forEach((x,i)=>x.classList.toggle('gor',i===eF(s)));q(e,'[data-es]').textContent=(Math.abs(s-SIMDI)<.13?'Şimdi ':'')+eSa(s);q(e,'[data-ev]').textContent=Math.round(eg(s));q(e,'[data-et]').textContent=eSoz(s);const z=q(e,'.ee-iz');z.style.left=`calc(${eX(s)}% - 1px)`;z.style.setProperty('--y',(eY(eg(s))-10)+'px');q(h,'input').setAttribute('aria-valuetext',`${eSa(s)}, enerji ${Math.round(eg(s))}`);}
const eSec=[[18,R.kurek],[18.5,R.halat],[19,R.plank],[19.5,R.dambil],[20,R.mat],[20.5,R.yerde]];
const ePlan=()=>{const a=antSaat(),v=Math.round(eg(a));return a===19.5?'19.30 bugünün en iyi saati. Planın zaten burada.':`Antrenman ${eSa(a)} saatine alındı. Beklenen enerji ${v}, en iyi saatten ${88-v} puan az.`;};
const eIsar=()=>{const a=antSaat();return `<i class="il-ant" style="left:${eX(a)}%;top:${eY(eg(a))}px"></i><b class="il-antb" style="left:${eX(a)}%;top:${eY(eg(a))}px">Antrenman</b>`;};
DF.ekran('enerji-egrisi',{ad:'Enerji eğrisi',grup:G,sira:27,tur:'foto',iskelet:'detay',
  bos:{ik:'fa-wave-square',bas:'Eğrin henüz oluşmadı',metin:'Üç gece uyku kaydından sonra çizilir.',dugme:['Uykumu gir','hazirlik']},
  ciz:()=>{const y=[70,74,82,71,76,80,78],g=['Cmt','Paz','Pzt','Sal','Çar','Per','Cum'];return `<div class="aa-hero ee-hero" style="--g1:#003A57;--g2:#00719F">${EF.map((u,i)=>`<div class="foto${i===2?' gor':''}" style="${bg(u)}"></div>`).join('')}<div class="ee-ort"></div><div class="yz"><small data-es>Şimdi 17.10</small><div class="buy"><b data-ev>78</b><span>/ 100 enerji</span></div><h2 data-et>${eSoz(SIMDI)}</h2></div>
    <div class="il-egri"><svg viewBox="0 0 390 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ilDolgu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${eYol}L390 200L0 200Z" fill="url(#ilDolgu)"/><path d="${eYol}" fill="none" stroke="#fff" stroke-width="3.5" vector-effect="non-scaling-stroke"/></svg><span data-ei>${eIsar()}</span></div>
    <input type="range" min="6" max="24" step="0.25" value="17.25" aria-label="Günün saati"><span class="ee-iz"></span><div class="ee-sa"><span>06</span><span>12</span><span>18</span><span>24</span></div>
    <div class="aa-ikili">${btn('esimdi','Şimdiye dön','cam')}${btn('git:antrenman',`<span data-ed>${eSa(antSaat())}</span> seansı`,'ana','fa-dumbbell')}</div></div>
    <div class="aa-ic">${bas('Antrenmanı ne zaman yapsan?')}${yat(eSec.map(([s,r])=>d('esaat:'+s,'aa-fk sec'+(s===antSaat()?' on':''),yz(eSa(s),'Enerji '+Math.round(eg(s))),`style="${bg(r)};width:120px;height:156px" aria-pressed="${s===antSaat()}"`)).join(''))}<p class="aa-alt" data-ep style="font-size:15px;margin-top:12px">${ePlan()}</p>
    ${bas('Enerjini ne belirledi?','git:hazirlik','Ayrıntı')}${uc([['Uyku',sureYaz(uykuAl().dk),'+14',R.nefes,'git:hazirlik'],['Antrenman','Dün, bacak','−6',R.halter,'git:antrenman-ozeti/5-kasim'],['Son öğün',`${tr((gunAl(4).ogun.slice(-1)[0]||{kcal:0}).kcal,0)} kcal`,'+4',R.tabak,'git:enerji-defterim']].map(x=>fk(x[4],x[3],x[0],x[1],'height:176px',`<span class="aa-rz">${x[2]}</span>`)).join(''))}
    ${bas('Son 7 gün')}<div class="aa-foto-kart" style="${bg(R.kosucular)}"><span>Ortalama <b>76</b> · bugün <b>78</b></span>${gr(g.map((a,i)=>[a,y[i]]))}</div>
    ${bas('Enerjin nereye gidiyor?')}${fk('git:donusum',R.salonSb,`Yolun %${yolda()} tamam`,`${tr(OLCU[DF.model()][0][1])} kg ile başladın, bugün ${tr(OLCU[DF.model()][0][2])} kg`,'width:100%;height:210px')}
    ${bas('Düşük enerjiye göre')}${cift(fk('git:egzersiz/dead-bug',HR['dead-bug'],'Dead Bug','5 dk · core','height:190px')+fk('git:egzersiz/kopru',HR.kopru,'Köprü','5 dk · kalça','height:190px'))}
    ${bas('Yarın','git:haftam','Haftam')}<div class="aa-foto-kart" style="${bg(R.patika)};min-height:190px;justify-content:flex-end"><b class="iri">Dinlenme günü</b><small>Beklenen enerji 81. 11.00 civarı yürüyüş için iyi.</small></div>
    <p class="aa-alt">Eğri uyku ve hareket kaydından çıkan bir tahmindir.</p></div>`;},
  kur(e){eeKur(e,SIMDI);e.addEventListener('input',o=>{if(o.target.closest('.ee-hero'))eeKur(e,+o.target.value);});},cizince:e=>eeKur(e,SIMDI),
  ey:{esimdi:e=>{q(e,'.ee-hero input').value=17.25;eeKur(e,SIMDI);bildir(e,'Eğri şimdiki saate döndü.');},
    esaat:(e,b,a)=>{const esk=antSaat();antKoy(+a);const y=()=>{e.querySelectorAll('[data-e^="esaat:"]').forEach(x=>{const on=x.dataset.e==='esaat:'+antSaat();x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});q(e,'[data-ep]').textContent=ePlan();q(e,'[data-ei]').innerHTML=eIsar();q(e,'[data-ed]').textContent=eSa(antSaat());};y();if(esk!==+a)bildir(e,`Antrenman ${eSa(+a)} saatinde.`,()=>{antKoy(esk);y();},'tamam');}},
  haller:[{ad:'Enerji eğrisi, sabah',sonra:e=>{q(e,'.ee-hero input').value=8;eeKur(e,8);}},{ad:'Enerji eğrisi, en iyi saat',sonra:e=>{q(e,'.aa-kay').scrollTop=690;}}]});

/* ═════════ Rozetler ═════════ Ad, puan ve eşikler Fit web sitesinin kataloğundan (fit-rozet.js). Puan, kazanılan rozetlerin toplamıdır. */
const AILE={baslangic:['Başlangıç','fa-flag-checkered',R.merdiven,'egzersizler','Hareketlere bak'],'aktif-gun':['Aktif gün ve seri','fa-calendar-check',R.yol,'antrenman','Bugünün antrenmanına git'],kuvvet:['Kuvvet','fa-dumbbell',R.halter,'antrenman','Bugünün antrenmanına git'],sure:['Hareket süresi','fa-clock',R.kettlebell,'aktivite-ekle','Aktivite ekle'],
  program:['Program ve challenge','fa-trophy',R.cikis,'challenge','Challenge’lara bak'],cesitlilik:['Çeşitlilik ve toparlanma','fa-shuffle',R.mat,'egzersizler','Yeni hareket dene'],mesafe:['Mesafe ve adım','fa-shoe-prints',R.patika,'aktivite-ekle','Mesafe ekle'],su:['Su','fa-droplet',R.sahilSabah,'enerji-defterim','Su ekle'],bilgi:['Test','fa-clipboard-question',R.mekik,'fit-testleri','Testlere bak']};
const KAD=[['Yeni Başlayan',0,1,'fa-shoe-prints'],['İlk Adım',100,7,'fa-calendar-week'],['Düzenli',300,20,'fa-calendar-days'],['Kararlı',650,45,'fa-person-walking'],['Dayanıklı',1200,90,'fa-person-running'],['Güçlü',1900,180,'fa-mountain'],['Usta',2800,365,'fa-mountain-sun'],['Kendi Yolunda',3800,500,'fa-route']];
const OLC={kayit:64,aktif:52,cgun:12,seri:12,kuvvet:24,tekrar:4120,set:412,dk:1020,uzun:48,plan:1,program:0,chal:0,cesit:18,dinlenme:9,km:31,adim:62400,su:19,suseri:7,test:1};
/* slug, ad, aile, simge, puan, ölçü, hedef, nasıl, kazandığın gün */
const ROZ=[['ilk-hareket','İlk Hareket','baslangic','fa-shoe-prints',10,'kayit',1,'İlk hareketini kaydet.','14 Ağustos'],['ilk-antrenman','İlk Antrenman','baslangic','fa-play',10,'aktif',1,'Bir antrenmanı baştan sona bitir.','14 Ağustos'],['ilk-adim','İlk Challenge Günü','baslangic','fa-seedling',25,'cgun',1,'Bir challenge’ın ilk gününü tamamla.','26 Ekim'],
  ['aktif-7','7 Aktif Gün','aktif-gun','fa-calendar-check',25,'aktif',7,'Toplam 7 gün hareket et.','24 Ağustos'],['aktif-20','20 Aktif Gün','aktif-gun','fa-calendar-days',50,'aktif',20,'Toplam 20 gün hareket et.','14 Eylül'],['aktif-45','45 Aktif Gün','aktif-gun','fa-calendar-plus',100,'aktif',45,'Toplam 45 gün hareket et.','28 Ekim'],['aktif-90','90 Aktif Gün','aktif-gun','fa-person-running',250,'aktif',90,'Toplam 90 gün hareket et.'],['aktif-180','180 Aktif Gün','aktif-gun','fa-mountain',250,'aktif',180,'Toplam 180 gün hareket et.'],['seri-3','3 Gün Seri','aktif-gun','fa-fire',25,'seri',3,'Üç gün üst üste hareket et.','17 Ağustos'],['seri-5','5 Gün Seri','aktif-gun','fa-fire-flame-curved',50,'seri',5,'Beş gün üst üste hareket et.','30 Ekim'],['seri-14','14 Gün Seri','aktif-gun','fa-fire-flame-simple',100,'seri',14,'On dört gün üst üste hareket et. Dinlenme günü serini bozmaz.'],
  ['kuvvet-10','10 Kuvvet Günü','kuvvet','fa-hand-fist',50,'kuvvet',10,'On ayrı günde kuvvet çalış.','18 Eylül'],['kuvvet-30','30 Kuvvet Günü','kuvvet','fa-weight-hanging',100,'kuvvet',30,'Otuz ayrı günde kuvvet çalış.'],['tekrar-1000','1.000 Tekrar','kuvvet','fa-repeat',50,'tekrar',1000,'Tekrarlarının toplamı 1.000 olsun.','5 Eylül'],['set-500','500 Set','kuvvet','fa-layer-group',100,'set',500,'Setlerinin toplamı 500 olsun.'],
  ['dk-60','İlk Saat','sure','fa-clock',10,'dk',60,'Toplam 60 dakika hareket et.','19 Ağustos'],['dk-600','10 Saat','sure','fa-hourglass-half',25,'dk',600,'Toplam 600 dakika hareket et.','9 Ekim'],['dk-1800','30 Saat','sure','fa-stopwatch',50,'dk',1800,'Toplam 1.800 dakika hareket et.'],['dk-gun-45','Uzun Seans','sure','fa-gauge-high',50,'uzun',45,'Tek seferde en az 45 dakika çalış.','11 Ekim'],
  ['plan-ilk','İlk Planını Bitirdin','program','fa-clipboard-check',50,'plan',1,'Kendi kurduğun bir planı sonuna kadar götür.','25 Ekim'],['plan-3','Üç Plan','program','fa-clipboard-list',100,'plan',3,'Üç planı tamamla.'],['program-ilk','İlk Program','program','fa-diagram-project',50,'program',1,'Bir hazır programı sonuna kadar götür.'],['challenge-ilk','İlk Challenge','program','fa-trophy',100,'chal',1,'Bir challenge’ı bitir.'],['challenge-3','Üç Challenge','program','fa-medal',250,'chal',3,'Üç challenge bitir.'],
  ['cesit-5','5 Farklı Hareket','cesitlilik','fa-shuffle',25,'cesit',5,'Beş farklı hareket kaydet.','21 Ağustos'],['cesit-15','15 Farklı Hareket','cesitlilik','fa-shapes',50,'cesit',15,'On beş farklı hareket kaydet.','2 Ekim'],['cesit-40','40 Farklı Hareket','cesitlilik','fa-palette',100,'cesit',40,'Kırk farklı hareket kaydet.'],['dinlenme-ilk','Planlı Dinlenme','cesitlilik','fa-bed',25,'dinlenme',1,'Bir günü planlı dinlenmeye ayır.','22 Ağustos'],['dinlenme-5','Toparlanmayı Bilen','cesitlilik','fa-mug-hot',50,'dinlenme',5,'Beş günü planlı dinlenmeye ayır.','27 Eylül'],
  ['km-10','İlk 10 km','mesafe','fa-route',25,'km',10,'Toplam mesafen 10 kilometreye ulaşsın.','6 Eylül'],['km-100','100 km','mesafe','fa-road',100,'km',100,'Toplam mesafen 100 kilometreye ulaşsın.'],['adim-100k','100.000 Adım','mesafe','fa-shoe-prints',100,'adim',100000,'Telefonundan gelen toplam adım 100.000’e ulaşsın.'],
  ['su-ilk','İlk Dolu Gün','su','fa-droplet',10,'su',1,'Bir gün su hedefini tut.','15 Ağustos'],['su-7','7 Dolu Gün','su','fa-bottle-water',25,'su',7,'Toplam yedi gün su hedefini tut.','30 Ağustos'],['su-30','30 Dolu Gün','su','fa-glass-water',100,'su',30,'Toplam otuz gün su hedefini tut.'],['su-seri-3','3 Gün Üst Üste Su','su','fa-water',25,'suseri',3,'Üç gün üst üste su hedefini tut.','20 Ağustos'],['su-seri-7','7 Gün Üst Üste Su','su','fa-faucet-drip',50,'suseri',7,'Yedi gün üst üste su hedefini tut.','4 Kasım'],
  ['test-ilk','İlk Fit Testi','bilgi','fa-clipboard-question',25,'test',1,'Bir Fit testini tamamla.','16 Ağustos'],['test-3','Üç Test','bilgi','fa-square-poll-vertical',50,'test',3,'Üç Fit testini tamamla.']].map(x=>({s:x[0],ad:x[1],a:x[2],ik:x[3],p:x[4],v:OLC[x[5]],h:x[6],n:x[7],t:x[8]}));
const alindi=r=>r.v>=r.h, KAZ=ROZ.filter(alindi), PUAN=KAZ.reduce((t,r)=>t+r.p,0), KNO=KAD.reduce((n,k,i)=>PUAN>=k[1]&&OLC.aktif>=k[2]?i:n,0);
if(PUAN!==UYE.puan)console.warn('Rozet puanı üye puanıyla tutmuyor: '+PUAN);
const madalya=(r,c)=>`<span class="il-mad ${alindi(r)?'':r.v?'yolda':'kilit'} ${c||''}">${fa(r.ik)}${alindi(r)||r.v?'':`<i class="kl">${fa('fa-lock')}</i>`}</span>`;
const rozKutu=r=>d('git:rozet/'+r.s,'il-roz',`${madalya(r)}<b>${r.ad}</b>${alindi(r)?`<small>${r.t}</small>`:`<small>${tr(r.v,0)} / ${tr(r.h,0)}</small>${cubuk(r.v/r.h*100)}`}`);
const rozKoleksiyon=(e)=>{const l=ROZ.filter(r=>e._rs==='alindi'?alindi(r):e._rs==='yolda'?!alindi(r):1),yakin=ROZ.filter(r=>!alindi(r)&&r.v).sort((a,b)=>b.v/b.h-a.v/a.h).slice(0,1)[0];
  return `${cipler('rozsuz',[['hepsi',`Tümü ${ROZ.length}`],['alindi',`Kazandığın ${KAZ.length}`],['yolda',`Yolda ${ROZ.length-KAZ.length}`]],e._rs)}
    ${e._rs==='alindi'?'':d('git:rozet/'+yakin.s,'il-yakin',`${madalya(yakin,'kc')}<span class="yazi"><small>En yakın rozetin</small><b>${yakin.ad}</b>${cubuk(yakin.v/yakin.h*100)}</span><span class="kal">${tr(yakin.h-yakin.v,0)} kaldı</span>`)}
    ${Object.entries(AILE).map(([k,a])=>{const m=l.filter(r=>r.a===k),h=ROZ.filter(r=>r.a===k);return m.length?`<div class="aa-bas"><h3 class="bas">${a[0]}</h3><span class="aa-alt">${h.filter(alindi).length} / ${h.length}</span></div><div class="il-rozlar">${m.map(rozKutu).join('')}</div>`:'';}).join('')}`;};
const kademeIc=()=>`${bas('Kademeler')}${liste(KAD.map((k,i)=>`<div class="aa-satir ${i>KNO?'il-sonuk':''}">${ik(k[3])}<span class="yazi"><b>${k[0]}</b><small>${tr(k[1],0)} puan · ${k[2]} aktif gün</small></span>${i<KNO?etiket(fa('fa-check')+' Geçtin','gri'):i===KNO?etiket(fa('fa-location-dot')+' Buradasın'):fa('fa-lock')}</div>`))}<p class="aa-alt">Kademe satın alınmaz. Puan ve aktif gün birlikte dolunca yükselir.</p>`;
DF.ekran('rozetlerim',{ad:'Rozetlerim',grup:G,sira:28,tur:'alt',iskelet:'izgara',
  bos:{ik:'fa-medal',bas:'İlk rozetin seni bekliyor',metin:'Bir hareketi bitirmen yeterli.',dugme:['Hareketlere bak','egzersizler']},
  ciz(p,e){e._rt=e._rt||(p==='kademe'?'kademe':'rozet');e._rs=e._rs||'hepsi';const n=KAD[KNO+1],y=(ad,v,h)=>`<div class="py"><span>${ad}</span><b>${tr(v,0)} / ${tr(h,0)}</b>${cubuk(Math.min(100,v/h*100))}</div>`;
    return `<div class="aa-ic"><div class="aa-foto-kart il-kad" style="${bg(R.cikis)}"><div class="kb"><span class="il-mad kc">${fa(KAD[KNO][3])}</span><span class="yazi"><b class="iri">${KAD[KNO][0]}</b><small>Kademe ${KNO+1} / ${KAD.length} · ${KAZ.length} rozet</small></span></div><small>Sıradaki kademe: <b>${n[0]}</b></small>${y('Puan',PUAN,n[1])}${y('Aktif gün',OLC.aktif,n[2])}</div>
      ${satir('git:siralama',ik('fa-ranking-star'),'Sıralama','Arkadaşların arasında 3. sıradasın')}
      ${seg('rt',[['rozet','Rozetler'],['kademe','Kademe']],e._rt)}<div class="il-rozic" data-ri>${e._rt==='kademe'?kademeIc():rozKoleksiyon(e)}</div></div>`;},
  ey:{rt:(e,b,t)=>{DF.tek(b);e._rt=t;q(e,'[data-ri]').innerHTML=t==='kademe'?kademeIc():rozKoleksiyon(e);},rozsuz:(e,b,t)=>{e._rs=t;const x=b.parentNode.scrollLeft;q(e,'[data-ri]').innerHTML=rozKoleksiyon(e);q(e,'[data-ri] .serit').scrollLeft=x;}},
  haller:[{ad:'Rozetlerim, kademe',p:'kademe'}]});
DF.ekran('rozet',{ad:'Rozet',grup:G,sira:29,tur:'foto',iskelet:'detay',ornek:'aktif-45',
  ciz(p){const r=ROZ.find(x=>x.s===p)||ROZ.find(x=>x.s==='aktif-45'),a=AILE[r.a],ok=alindi(r),dig=ROZ.filter(x=>x.a===r.a&&x!==r).slice(0,3);
    return {ad:r.ad,ic:`${hero(a[2],430,`<div class="il-rh">${madalya(r,'by')}<h2>${r.ad}</h2><p>${ok?r.t+' günü kazandın':r.v?`${tr(r.h-r.v,0)} kaldı`:'Kilitli'}</p></div>`)}<div class="aa-ic">
      ${ok?'':`<div class="il-pb"><span class="u"><b>İlerlemen</b><span>${tr(r.v,0)} / ${tr(r.h,0)}</span></span>${cubuk(r.v/r.h*100)}</div>`}
      ${bilgi(ok?'fa-circle-check':'fa-bullseye',r.n,ok?'Kazandığın rozet geri alınmaz':'')}${bilgi('fa-star',`${r.p} puan`,`${a[0]} rozetlerinden`)}
      ${bas('Aynı gruptan','git:rozetlerim','Hepsi')}<div class="il-rozlar">${dig.map(rozKutu).join('')}</div></div>`,
      alt:ok?btn('paylas:'+r.s,'Paylaş','ana','fa-share-nodes'):btn('git:'+a[3],a[4],'ana')};},
  ey:{paylas:(e,b,s)=>{const r=ROZ.find(x=>x.s===s);pen(e,{bas:'Rozetini paylaş',ic:`<div class="il-pay-kart" style="${bg(AILE[r.a][2])}">${madalya(r,'by')}<b>${r.ad}</b><small>${UYE.kisa} · ${r.t} 2026</small></div>${anahtar('adgizle','Adımı göster','Kapalıyken yalnız rozet görünür',true)}`,dug:btn('paylasGit:'+s,'Paylaş','ana','fa-share-nodes')});},
    adgizle:(e,b)=>{const on=b.classList.toggle('on');b.setAttribute('aria-checked',on);const r=q(e,'.il-pay-kart small');r.dataset.t=r.dataset.t||r.textContent;r.textContent=on?r.dataset.t:r.dataset.t.split(' · ')[1];},
    paylasGit:(e,b,s)=>{const r=ROZ.find(x=>x.s===s);DF.kapat(e);if(navigator.share)navigator.share({title:'Dada Fit',text:`${r.ad} rozetini kazandım.`}).catch(()=>{});else bildir(e,'Paylaşım penceresi telefonunda açılır.');}},
  haller:[{ad:'Rozet, yolda',p:'seri-14'},{ad:'Rozet, kilitli',p:'challenge-3'},{ad:'Rozet, paylaş',p:'su-seri-7',sonra:e=>e.tanim.ey.paylas(e,null,'su-seri-7')}]});

/* ═════════ Sıralama ═════════ Ölçü hareket dakikasıdır; kilo hiçbir yerde sıralanmaz. */
const SIRA_DK={ece:[118,468],mert:[132,512],selin:[52,190]};
const SALON_DK=[['Barış K.',164,610],['Derya S.',141,574],['Ece A.',118,468],['Onur T.',96,352],['Melis Y.',74,330],['Kaan B.',61,248]];
const siraIc=e=>{const j=e._sd==='hafta'?0:1,ben={ad:'Sen',h:UYE.harf,v:j?400:BUGUN.dakika[0],ben:1},gor=al('siraGor',true);
  const l=(e._sk==='salon'?SALON_DK.map(x=>({ad:x[0],h:x[0][0],v:x[1+j]})):ARKADAS.filter(a=>SIRA_DK[a.id]).map(a=>({ad:a.ad,h:a.harf,v:SIRA_DK[a.id][j],r:'git:arkadas/'+a.id,alt:a.bugun}))).concat(gor?[ben]:[]).sort((a,b)=>b.v-a.v),i=l.indexOf(ben),mx=l[0].v,u=[l[1],l[0],l[2]].filter(Boolean),gizli=e._sk==='salon'?0:ARKADAS.length-Object.keys(SIRA_DK).length;
  return `<div class="aa-foto-kart il-pod" style="${bg(e._sk==='salon'?R.gym:R.kosucular)}"><span>${gor?(i?`${i+1}. sıradasın, ${l[i-1].ad==='Sen'?'':l[i-1].ad.split(' ')[0]} ile aranda <b>${l[i-1].v-ben.v} dk</b> var`:'<b>İlk sıradasın</b>'):'Sıralamada görünmüyorsun'}</span><div class="kur">${u.map(x=>{const n=l.indexOf(x)+1;return `<div class="n${n} ${x.ben?'ben':''}">${av(x.h)}<b>${x.ad.split(' ')[0]}</b><small>${tr(x.v,0)} dk</small><i>${n}</i></div>`;}).join('')}</div></div>
    ${liste(l.map((x,n)=>{const ic=`<b class="sn">${n+1}</b>${av(x.h)}<span class="yazi"><b>${x.ad}</b>${cubuk(x.v/mx*100)}</span><b class="dg">${tr(x.v,0)} dk</b>`;return x.r?d(x.r,'aa-satir il-sr',ic):`<div class="aa-satir il-sr ${x.ben?'ben':''}">${ic}</div>`;}))}
    ${gizli?`<p class="aa-alt">Can bu bilgiyi paylaşmıyor, sıralamada görünmez.</p>`:''}
    <div class="il-not">${anahtar('siragor','Beni sıralamada göster',e._sk==='salon'?'Salon üyeleri adını kısaltılmış görür':'Yalnız arkadaşların görür',gor)}</div>`;};
DF.ekran('siralama',{ad:'Sıralama',grup:G,sira:30,tur:'alt',iskelet:'liste',
  bos:{ik:'fa-user-group',bas:'Sıralama arkadaşlarla başlar',metin:'Bir arkadaş ekle, haftalık hareketinizi yan yana görün.',dugme:['Arkadaş ekle','arkadas-ekle']},
  ciz(p,e){e._sk=e._sk||(p==='salon'?'salon':'arkadas');e._sd=e._sd||'hafta';return `<div class="aa-ic">${seg('sk',[['arkadas','Arkadaşlar'],['salon',SALON[0].ad]],e._sk)}<div class="il-ara-alt">${cipler('sd',[['hafta','Bu hafta'],['ay','Son 30 gün']],e._sd)}</div><div data-si>${siraIc(e)}</div></div>`;},
  ey:{sk:(e,b,k)=>{DF.tek(b);e._sk=k;q(e,'[data-si]').innerHTML=siraIc(e);},sd:(e,b,k)=>{DF.tek(b);e._sd=k;q(e,'[data-si]').innerHTML=siraIc(e);},siragor:(e,b)=>{koy('siraGor',!b.classList.contains('on'));q(e,'[data-si]').innerHTML=siraIc(e);}},
  haller:[{ad:'Sıralama, salon',p:'salon'}]});

/* ═════════ Arama ═════════ */
const sl=s=>kucuk(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const PRG=[['guc-temeli',PROGRAM,'Orta · haftada 4 gün · dambıl',R.plaka,'güç kuvvet kas dambıl güçlenmek'],['evde-4-hafta','4 Hafta Ev Antrenmanı','Başlangıç · haftada 3 gün · ekipmansız',R.yerde,'ev ekipmansız yeni başlayan plank'],['ilk-10k','Koşuya Hazırlık 12 Hafta','İleri · 12 hafta · koşu',R.kosucular,'koşu dayanıklılık']];
const havuz=()=>{const v=V(),kas={};Object.values(v.kaslar).forEach(k=>(k.hareketler||[]).forEach(h=>{kas[h]=(kas[h]||'')+' '+k.ad;}));
  const h=Object.entries(v.hareketler).map(([k,x])=>['egzersiz/'+k,sade(x.ad),`${x.alt} · ${x.ekipman}`,HR[k]||R.gym,`${x.ad} ${x.alt} ${x.ekipman} ${kas[k]||''}`]);if(!v.hareketler.bench)h.push(['egzersiz/bench','Dambıl Göğüs Press','Üst vücut · Kuvvet · Dambıl',HR.bench,'göğüs dambıl press']);
  return {hareket:['Hareket',h],program:['Program',(DF.programAra?DF.programAra():PRG).map(x=>['program/'+x[0],...x.slice(1)])],salon:['Salon',SALON.map(x=>['salon/'+sl(x.ad),x.ad,`${x.b} · ${x.yer} · ${x.puan}`,x.r,`${x.ad} ${x.b} ${x.yer} salon`])],antrenor:['Antrenör',ANT.map(x=>['antrenor/'+sl(x.ad),x.ad,`${x.unvan} · ${x.konum}`,null,`${x.ad} ${x.unvan} ${x.etiket.join(' ')} ${x.konum} antrenör`,x.harf])]};};
const isaret=(t,a)=>{const i=kucuk(t).indexOf(a);return i<0||!a?esc(t):esc(t.slice(0,i))+`<mark>${esc(t.slice(i,i+a.length))}</mark>`+esc(t.slice(i+a.length));};
const araSonuc=e=>{const a=kucuk(e._ara||'');if(!a){const s=al('aramalar',['dambıl kürek','Kadıköy salon','mobilite']);return `${s.length?`<div class="aa-bas"><h3 class="bas">Son aramalar</h3>${d('arahepsi','','Temizle')}</div>${liste(s.map((x,i)=>`<div class="aa-satir il-sonra">${d('araYaz:'+esc(x),'ac',fa('fa-clock-rotate-left')+`<b>${esc(x)}</b>`)}${d('aracikar:'+i,'il-kare sade',fa('fa-xmark'),`aria-label="${esc(x)}, aramalardan çıkar"`)}</div>`))}`:''}
    ${bas('Sık aranan')}<div class="il-sar">${['plank','göğüs','squat','ekipmansız','koşu','Kadıköy'].map(x=>d('araYaz:'+x,'cip',x)).join('')}</div>
    ${bas('Keşfet')}${cift([['ne-calissam',R.sirtErkek,'Ne Çalışsam?'],['programini-bul',R.plaka,'Programını Bul'],['salon-bul',R.gym,'Salon Bul'],['antrenor-bul',R.antrenor,'Antrenör Bul']].map(x=>fk('git:'+x[0],x[1],x[2],'','height:112px')).join(''))}`;}
  const h=havuz(),kel=a.split(/\s+/),r=Object.entries(h).map(([k,[ad,l]])=>[k,ad,l.filter(x=>kel.every(w=>kucuk(x[4]+' '+x[1]).includes(w))).sort((x,y)=>kucuk(y[1]).includes(a)-kucuk(x[1]).includes(a))]),n=r.reduce((t,x)=>t+x[2].length,0);
  if(!n)return `<div class="il-yok">${ik('fa-magnifying-glass')}<b>“${esc(e._ara)}” için sonuç yok</b><small>Kas grubu, ekipman ya da semt adıyla dene.</small></div>${bas('Bunları dene')}<div class="il-sar">${['göğüs','dambıl','Moda','koşu'].map(x=>d('araYaz:'+x,'cip',x)).join('')}</div>`;
  if(e._at!=='hepsi'&&!(r.find(x=>x[0]===e._at)||[0,0,[]])[2].length)e._at='hepsi';
  return `<div class="il-ara-alt">${cipler('aratur',[['hepsi',`Tümü ${n}`],...r.filter(x=>x[2].length).map(x=>[x[0],`${x[1]} ${x[2].length}`])],e._at)}</div>${r.filter(x=>x[2].length&&(e._at==='hepsi'||e._at===x[0])).map(([k,ad,l])=>`<div class="aa-bas"><h3 class="bas">${ad}</h3>${e._at==='hepsi'&&l.length>3?d('aratur:'+k,'',`Tümü (${l.length})`):''}</div>${liste(l.slice(0,e._at==='hepsi'?3:50).map(x=>satir('arac:'+x[0],x[3]?kf(x[3]):av(x[5]),isaret(x[1],a),x[2])))}`).join('')}`;};
const araSakla=e=>{const t=(e._ara||'').trim();if(t.length>1)koy('aramalar',[t,...al('aramalar',['dambıl kürek','Kadıköy salon','mobilite']).filter(x=>kucuk(x)!==kucuk(t))].slice(0,6));};
const araCiz=e=>{q(e,'[data-sn]').innerHTML=araSonuc(e);};
DF.ekran('arama',{ad:'Ara',grup:'Bugün',sira:6,tur:'alt',iskelet:'liste',
  bos:{ik:'fa-magnifying-glass',bas:'Aramaya başla',metin:'Hareket, program, salon ya da antrenör yaz.',dugme:['Hareketlere bak','egzersizler']},
  ciz(p,e){e._ara=e._ara===undefined?p||'':e._ara;e._at=e._at||'hepsi';return `<div class="aa-ic">${araKutu('Hareket, program, salon, antrenör',e._ara)}<div data-sn>${araSonuc(e)}</div></div>`;},
  kur(e){araBagla(e,()=>araCiz(e));q(e,'.il-ara input').addEventListener('keydown',o=>{if(o.key==='Enter'){araSakla(e);o.target.blur();}});if(!e._ara&&e.tel.hasAttribute('data-ana'))q(e,'.il-ara input').focus({preventScroll:true});},
  ey:{araYaz:(e,b,t)=>{e._at='hepsi';araYaz(e,t);araSakla(e);},arasil:e=>{e._at='hepsi';araSil(e);},aratur:(e,b,t)=>{e._at=t;araCiz(e);q(e,'.aa-kay').scrollTop=0;},arac:(e,b,r)=>{araSakla(e);DF.git(e,r);},
    aracikar:(e,b,i)=>{const s=al('aramalar',['dambıl kürek','Kadıköy salon','mobilite']);s.splice(+i,1);koy('aramalar',s);araCiz(e);},
    arahepsi:e=>{const s=al('aramalar',['dambıl kürek','Kadıköy salon','mobilite']);koy('aramalar',[]);araCiz(e);bildir(e,'Son aramaların silindi.',()=>{koy('aramalar',s);araCiz(e);});}},
  haller:[{ad:'Ara, sonuçlar',p:'göğüs'},{ad:'Ara, sonuç yok',p:'halterofili'}]});

/* ═════════ Bildirimler ═════════ */
const BTUR={antrenman:['Antrenman','fa-dumbbell'],arkadas:['Arkadaşlar','fa-user-group'],antrenor:['Antrenör','fa-user'],saglik:['Su ve ölçüm','fa-glass-water'],rozet:['Rozet','fa-medal']};
const BIL=[['b1','antrenman','19.30’da Üst Vücut Kuvvet var','32 dk, 6 hareket. Dambıl ve bant hazır olsun.','16.30','antrenman',0],['b2','arkadas','Ece seni antrenmana çağırdı','Bu akşam 19.30, Kuvvet Atölyesi.','15.40','birlikte',0],['b3','saglik','Su hedefine 3 bardak kaldı','Bugün 5 bardak içtin.','15.00','enerji-defterim',0],['b10','saglik','Mola zamanı: 3 dakikalık boyun ve omuz','Bir süredir oturuyorsun, biraz hareket et.','14.10','rehber/masa-basi',0,1],['b4','antrenman','Challenge’ın 12. günü','Bugünkü görevin 10 dakika yürüyüş.','09.00','challenge/30-gun',0,1],
  ['b6','antrenman','Kalça ve Arka Bacak tamam','30 dk, 5 hareket. Bütün setler bitti.','Dün 20.05','antrenman-ozeti/5-kasim',1,1],['b5','antrenor','Emre Yalçın randevunu onayladı','10 Kasım Salı 18.00, Kuvvet Atölyesi.','Dün 18.05','antrenorum',1,1],
  ['b7','rozet','Yeni rozet: 7 Gün Üst Üste Su','50 puan kazandın.','4 Kasım','rozet/su-seri-7',2,1],['b8','saglik','Haftalık kaydın açıldı','Kilonu, uykunu ve enerjini yaz.','2 Kasım','check-in',2,1],['b9','antrenman','Geçen haftanın özeti hazır','118 dakika, 4 antrenman.','2 Kasım','ilerlemem',2,1]];
const bilDur=()=>al('bildirim',{ok:[],sil:[]}), bilL=()=>{const s=bilDur();return BIL.filter(x=>!s.sil.includes(x[0])).map(x=>({id:x[0],t:x[1],b:x[2],m:x[3],z:x[4],r:x[5],g:x[6],ok:!!x[7]||s.ok.includes(x[0])}));};
DF.okunmamisSay=()=>bilL().filter(x=>!x.ok).length;
const bilBos=`<div class="il-yok tam">${ik('fa-bell')}<b>Şimdilik sessiz</b><small>Yeni bir hatırlatma geldiğinde burada görünür.</small>${btn('git:ayarlar/bildirim','Bildirim ayarları','','fa-gear')}</div>`;
const bilIc=e=>{const h=e._bos?[]:bilL();if(!h.length)return bilBos;const n=h.filter(x=>!x.ok).length,l=h.filter(x=>e._bf==='hepsi'||x.t===e._bf);
  return `<div class="il-bust"><b>${n?n+' okunmamış':'Hepsini okudun'}</b>${n?d('hepsioku','',fa('fa-check')+' Tümünü okundu'):''}</div><p class="df-p il-bacik">Antrenman, program, su, arkadaş ve antrenör bildirimlerin <b>tek akışta</b>.</p>${cipler('bf',[['hepsi',`Tümü ${h.length}`],...Object.entries(BTUR).filter(([k])=>h.some(x=>x.t===k)).map(([k,v])=>[k,v[0],v[1]])],e._bf)}
    ${['Bugün','Dün','Önceki'].map((ad,g)=>{const m=l.filter(x=>x.g===g);return m.length?bas(ad)+liste(m.map(x=>`<div class="aa-satir il-bil ${x.ok?'':'yeni'}">${d('bilac:'+x.id,'ac',`${ik(BTUR[x.t][1])}<span class="yazi"><b>${x.b}</b><small>${x.m}</small><small class="z">${x.ok?'':'<i>Yeni</i>'}${x.z}</small></span>`)}${d('bilsec:'+x.id,'il-kare sade',fa('fa-ellipsis'),`aria-label="${x.b}, seçenekler"`)}</div>`)):'';}).join('')}`;};
const bilCiz=e=>{q(e,'[data-bi]').innerHTML=bilIc(e);};
const bilOku=ids=>{const s=bilDur();ids.forEach(i=>{if(!s.ok.includes(i))s.ok.push(i);});koy('bildirim',s);};
DF.ekran('bildirimler',{ad:'Bildirimler',grup:'Bugün',sira:7,tur:'alt',iskelet:'satir',sag:d('git:ayarlar/bildirim','',fa('fa-gear'),'aria-label="Bildirim ayarları"'),
  bos:{ik:'fa-bell',bas:'Şimdilik sessiz',metin:'Yeni bir hatırlatma geldiğinde burada görünür.',dugme:['Bildirim ayarları','ayarlar/bildirim']},
  ciz(p,e){e._bf=e._bf||'hepsi';return `<div class="aa-ic" data-bi>${bilIc(e)}</div>`;},
  ey:{bf:(e,b,t)=>{const x=b.parentNode.scrollLeft;e._bf=t;bilCiz(e);q(e,'.serit').scrollLeft=x;},
    hepsioku:e=>{const s=bilDur();bilOku(bilL().map(x=>x.id));bilCiz(e);bildir(e,'Hepsi okundu sayıldı.',()=>{koy('bildirim',s);bilCiz(e);},'tamam');},
    bilac:(e,b,i)=>{bilOku([i]);bilCiz(e);DF.git(e,bilL().find(x=>x.id===i).r);},
    bilsec:(e,b,i)=>{const x=bilL().find(y=>y.id===i);pen(e,{bas:x.b,alt:x.z,ic:liste([x.ok?satir('bilyeni:'+i,ik('fa-envelope'),'Okunmadı say','',''):satir('biloku:'+i,ik('fa-check'),'Okundu say','',''),...(i==='b10'?[satir('bilsonra',ik('fa-clock'),'1 saat sonra hatırlat','','')]:[]),satir('bilsil:'+i,ik('fa-trash-can'),'Sil','',''),satir('git:ayarlar/bildirim',ik('fa-gear'),'Bildirim ayarları',BTUR[x.t][0]+' bildirimlerini buradan kapatabilirsin')])});},
    bilsonra:e=>{DF.kapat(e);bildir(e,'1 saat sonra yeniden hatırlatacağız.',null,'tamam');},
    biloku:(e,b,i)=>{bilOku([i]);DF.kapat(e);bilCiz(e);},bilyeni:(e,b,i)=>{const s=bilDur(),x=BIL.find(y=>y[0]===i);s.ok=s.ok.filter(y=>y!==i);x[7]=0;koy('bildirim',s);DF.kapat(e);bilCiz(e);},
    bilsil:(e,b,i)=>{const s=bilDur(),y=JSON.parse(JSON.stringify(s));y.sil.push(i);koy('bildirim',y);DF.kapat(e);if(e._bf!=='hepsi'&&!bilL().some(x=>x.t===e._bf))e._bf='hepsi';bilCiz(e);bildir(e,'Bildirim silindi.',()=>{koy('bildirim',s);bilCiz(e);});}},
  haller:[{ad:'Bildirimler, boş',sonra:e=>{e._bos=1;bilCiz(e);}},{ad:'Bildirimler, seçenekler',sonra:e=>e.tanim.ey.bilsec(e,null,'b2')},{ad:'Bildirimler, hareket molası',sonra:e=>e.tanim.ey.bilsec(e,null,'b10')}]});
})();
