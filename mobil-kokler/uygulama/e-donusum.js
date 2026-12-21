/* DadaFit uygulaması · Dönüşüm (3B ve fotoğraflı) ve Arkadaşlar.
   Dönüşüm görünümü ana-alternatifler.js'teki onaylı modülden (mDon, mFot) taşındı; dn- ve do- sınıfları
   ana-alternatifler.css'ten, fotoğraflı ekranın fd- sınıfları e-donusum.css'ten gelir (çekirdeğin df- ön ekiyle çakışmasın).
   Arkadaşlar: "Antrenman akışı" tasarımı (ak-) ile "Arkadaşlar" modülünün birleşimi. */
(function(){
/* ARKADAŞLIK MODELİ, tek ayar. 'istek': istek ve onay (seçili). 'takip': takip et, karşılıklı olunca arkadaş (hazır alternatif).
   Adresten denemek için: fit-uygulama.html?ark=takip. Yazılar, düğmeler ve sayılar birlikte değişir.
   İki modelde de antrenman saati ve salon yalnız arkadaşlara görünür. */
const ARK_MODEL='istek';
const {fa,bg,d,bas,satir,liste,ik,kf,cubuk,ac,yz,fk,yat,etiket,btn,ikili,seg,cipler,girdi,anahtar,secenek,bilgi,hero,heroYz,B,R,GUN,PROGRAM,ARKADAS,OLCU,UYE,al,koy,bildir,pen,sor,tek}=DF;
const q=(e,s)=>e.querySelector(s);
const secSeg=(e,ad,v)=>e.querySelectorAll(`[data-e^="${ad}:"]`).forEach(x=>{const on=x.dataset.e===ad+':'+v;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});

/* ═════════ DÖNÜŞÜM ═════════
   Figür 3B çizimdir (img/beden-*.webp erkek, img/beden-kadin-*.webp kadın; 7×3 kare).
   0–5 başlangıçtan bugüne, sonra her amaç için 5 kare. Kimsenin fotoğrafı kullanılmaz. */
const SLN='Salon ölçümü, 6 Kasım', EDF='Enerji Defterim, 7 gün ortalaması', KAY=[SLN,SLN,SLN,EDF];
/* Amaçlar. h: hedefler [kilo, yağ, kas, protein]; Dengeli hedefi ortak veriden (OLCU) gelir. hf: haftada 2, 3, 4 antrenmanla kaç hafta. */
const AMAC={dengeli:{ad:'Dengeli',kr:5,hf:{2:14,3:9,4:7}},guc:{ad:'Güçlü',kr:10,hf:{2:32,3:24,4:18},h:{erkek:[81,15.5,38,155],kadin:[66.5,24.5,27.8,125]}},ince:{ad:'İnce',kr:15,hf:{2:18,3:12,4:9},h:{erkek:[76,13.5,36.6,130],kadin:[62.5,23,26.4,105]}}};
const SINIR={erkek:[60,110],kadin:[45,110]};
const sy=x=>(Math.round(x*10)/10).toLocaleString('tr-TR'), birim=(x,b)=>b==='%'?'%'+sy(x):`${sy(x)} ${b}`;
/* Üye evde tartıldıysa bugünkü kilo onunkidir. */
const dOl=e=>OLCU[e._md].map((o,i)=>{const h=AMAC[e._h].h,y=[o[0],o[1],o[2],h?h[e._md][i]:o[3],o[4],KAY[i]];if(!i&&e._kg){y[2]=e._kg;y[5]='Kendi tartın, bugün';}return y;});
const dOran=o=>Math.max(0,Math.min(1,(o[2]-o[1])/(o[3]-o[1]))), dYuz=e=>{const l=dOl(e);return Math.max(1,Math.min(99,Math.round(l.reduce((t,o)=>t+dOran(o),0)/l.length*100)));};
const dIki=(k,y)=>`${sy(k)} kg · %${sy(y)} yağ`;
const dKalan=e=>{const k=dOl(e)[0],g=k[1]-k[2],l=k[2]-k[3];return `<span>${g>=0?'Verdiğin':'Aldığın'} <b>${sy(Math.abs(g))} kg</b></span><span>${l>0?`Kalan <b>${sy(l)} kg</b>`:'<b>Hedef kilondasın</b>'}</span>`;};
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], dGun=n=>{const t=new Date(2026,10,6+Math.round(n));return `${t.getDate()} ${AYLAR[t.getMonth()]}`;};
const bd=(e,k,a,s)=>`<i class="bd ${s||''}" style="background-image:url('img/beden-${e._md==='kadin'?'kadin-':''}${a||'on'}.webp?v=3');background-position:${k%7/6*100}% ${Math.floor(k/7)*50}%"></i>`;
/* "%63’ündesin": son rakamın okunuşuna göre ek */
const dEk=n=>n%10?['','inde','sinde','ünde','ünde','inde','sında','sinde','inde','unda'][n%10]+(/a$/.test(['','e','e','e','e','e','a','e','e','a'][n%10])?'sın':'sin'):{10:'undasın',20:'sindesin',30:'undasın',40:'ındasın',50:'sindesin',60:'ındasın',70:'indesin',80:'indesin',90:'ındasın'}[n];
function dCiz(e){const h=AMAC[e._h],y=dYuz(e),[kl,yg]=dOl(e),v=e._v,hf=h.hf[e._g]*7,son=h.kr+5,s=q(e,'[data-ds]');
  const ileri=v>y,o=ileri?(v-y)/(100-y):v/y,kr=ileri?(Math.round(o*5)?h.kr+Math.round(o*5):5):Math.round(o*5),ara=b=>ileri?b[2]+(b[3]-b[2])*o:b[1]+(b[2]-b[1])*o,gun=ileri?o*hf:(o-1)*84;
  secSeg(e,'dmod',e._m);
  s.className='dn-sahne dn-'+(e._m==='uc'?'uc3':e._m);
  s.innerHTML=e._m==='uc'?[['Başlangıç',0,-84,1],['Bugün',5,0,2],['Hedefin',son,hf,3]].map((x,i)=>d('dgit:'+[0,y,100][i],'dn-kisi'+(i===2?' hedef':''),`${bd(e,x[1],e._a)}<b>${x[0]}</b><small>${dGun(x[2])}</small><small>${sy(kl[x[3]])} kg</small><small>%${sy(yg[x[3]])} yağ</small>`)).join('')
   :e._m==='zaman'?`<div class="dn-kisi tek${ileri?' hedef':''}">${bd(e,kr,e._a)}<b>${v===y?'Bugün':dGun(gun)}</b><small>${ileri?'Önerilen ':''}${dIki(ara(kl),ara(yg))}</small></div>`
   :`<div class="dn-kisi tek dn-kes">${bd(e,5,e._a,'alt')}${bd(e,son,e._a,'on')}<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="12" max="88" value="50" aria-label="Bugün ile hedefin arasında kaydır"><span class="dn-et"><b>Bugün</b><b>Hedefin</b></span></div>`;
  if(e._m==='ust'){const r=s.querySelector('input'),k=s.querySelector('.dn-kes'),f=()=>k.style.setProperty('--kes',r.value+'%');r.addEventListener('input',f);f();}
  q(e,'[data-dt]').innerHTML=e._m!=='zaman'||v===y?`<small>12 haftada bu kadar değiştin</small><h2>Hedefinin %${y}’${dEk(y)}</h2>`:ileri?`<small>Haftada ${e._g} antrenmanla</small><h2>${o===1?'Hedefin burası':'Buraya gidiyorsun'}</h2>`:`<small>12 hafta önceki sen ve sonrası</small><h2>${v===0?'Buradan başladın':'Böyle ilerledin'}</h2>`;
  const c=q(e,'[data-dr]');c.value=v;c.style.setProperty('--v',v+'%');c.style.setProperty('--b',y+'%');c.setAttribute('aria-valuetext',v===y?'Bugün':dGun(gun));
  q(e,'[data-dk]').innerHTML=dKalan(e);}
function dAlt(e){const h=AMAC[e._h],hf=h.hf[e._g],l=dOl(e);
  q(e,'[data-do]').innerHTML=`<div class="do-bas"><span></span><span>Başlangıç</span><b>Bugün</b><span>Hedef</span></div>`+l.map(o=>{const kal=Math.abs(o[3]-o[2]);return `<div class="do-satir"><div class="do-deg"><b>${o[0]}</b><span>${birim(o[1],o[4])}</span><b>${birim(o[2],o[4])}</b><span>${birim(o[3],o[4])}</span></div>${cubuk(Math.round(dOran(o)*100))}<div class="do-kay"><span>${o[5]}</span><span>${dOran(o)<1?(o[4]==='%'?`${sy(kal)} puan`:o[4]==='g'?`günde ${sy(kal)} g`:`${sy(kal)} kg`)+' kaldı':'Tamam'}</span></div></div>`;}).join('')+`<p class="do-not">%${dYuz(e)}, bu dört ölçünün ortalaması.</p><div class="do-tart"><span><b>Evde tartıldın mı?</b><small>Bugünkü kilonu kendin gir</small></span>${d('dkilo:-0.5','',fa('fa-minus'),'aria-label="Yarım kilo azalt"')}<b>${sy(l[0][2])}</b>${d('dkilo:0.5','',fa('fa-plus'),'aria-label="Yarım kilo artır"')}</div>`;
  q(e,'[data-dz]').innerHTML=`<small>${h.ad} hedefine</small><b>${dGun(hf*7)}</b><small>Önerilen plana göre ${hf} hafta sonra</small>`;}
/* Modele bağlı küçük figürler: amaç kartları ve 12 haftanın kareleri */
function dKart(e){q(e,'[data-dh]').innerHTML=Object.keys(AMAC).map(k=>d('dhedef:'+k,'dn-hd'+(k===e._h?' on':''),`${bd(e,AMAC[k].kr+5)}<b>${AMAC[k].ad}</b>`,`aria-pressed="${k===e._h}"`)).join('');
  q(e,'[data-dq]').innerHTML=[0,1,2,3,4,5].map(i=>d('dkare:'+i,'dn-kr',`${bd(e,i)}<small>${i===5?'Bugün':dGun((i-5)*16.8)}</small>`)).join('');}
const dHep=e=>{secSeg(e,'dcins',e._md);e._v=dYuz(e);dCiz(e);dAlt(e);dKart(e);};
const dBas=(e,p)=>{const m=/kadin|erkek/.exec(p||'');e._sabit=!!m;e._md=m?m[0]:DF.model();e._kg=m?0:al('kilo-'+e._md,0);e._h=al('amac','dengeli');if(!AMAC[e._h]||m)e._h='dengeli';e._g=m?3:al('haftada',3);};
const dYukari=e=>q(e,'.aa-kay').scrollTo({top:0,behavior:DF.hareket()?'smooth':'auto'});
const dTart=(e,a)=>{const n=Math.round((dOl(e)[0][2]+ +a)*10)/10,s=SINIR[e._md];if(n<s[0]||n>s[1]){bildir(e,'Kilonu kontrol et.');return false;}e._kg=n;if(!e._sabit)koy('kilo-'+e._md,n);return true;};
const haftaSeg=e=>`<div class="aa-foto-kart dn-tarih" style="${bg(R.yol)}"><div data-dz></div></div><div style="margin-top:10px">${seg('dgun',[2,3,4].map(x=>[x,`Haftada ${x}`]),e._g)}</div>`;
const adim=()=>`${bas('Bugün bir adım daha')}${fk('git:antrenman',R.dambil,B.siradaki,'19.30 · 32 dk · 6 hareket','width:100%;height:190px')}`;
/* Yalnız seçilen yerin fotoğrafı; bu tarayıcıda kalır */
const haftaKare=()=>{const f=al('hafta-foto','');return `<div class="aa-satir dn-hfoto">${f?kf(f):ik('fa-camera')}<span class="yazi"><b>Bu haftanın fotoğrafı</b><small>${f?'Eklendi, yalnız sen görürsün':'Yalnız sen görürsün'}</small></span>${fSec('hafta','fa-image',f?'Değiştir':'Ekle','sm')}</div>`;};

DF.ekran('donusum',{ad:'Dönüşüm',grup:'Dönüşüm ve ilerleme',sira:1,tur:'foto',koyu:1,iskelet:'detay',s:'dn',
  sag:`<span class="dn-cins" role="tablist" aria-label="Figür">${d('dcins:kadin','','Kadın','role="tab"')}${d('dcins:erkek','','Erkek','role="tab"')}</span>`,
  bos:{ik:'fa-ruler',bas:'Dönüşümün ilk ölçünle başlar',metin:'Kilonu ve yağ oranını gir, hedef hâlini gör.',dugme:['Ölçümünü ekle','olcum-ekle']},
  ciz(p,e){dBas(e,p);return `<div class="aa-hero dn-hero"><div class="foto" style="${bg(R.salonSb)}"></div><div class="dn-renk"></div><div class="dn-bas" data-dt></div>${d('daci','dn-aci',fa('fa-rotate'),'aria-label="Figürü döndür, şimdi önden"')}<div data-ds></div>
    <div class="dn-yol"><input type="range" min="0" max="100" data-dr aria-label="Başlangıçtan hedefe zamanda gez"><div data-dk></div></div><div class="dn-mod">${seg('dmod',[['uc','Yan yana'],['zaman','Zamanda gez'],['ust','Üst üste']],'uc')}</div></div><div class="aa-ic">
    ${bas('Kendi fotoğrafınla')}${DF.fotoKart()}<div class="aa-liste"><div data-hf>${haftaKare()}</div></div>
    ${bas('Ölçülerin','git:olcum-ekle','Ölçüm ekle')}<div data-do></div>
    ${bas('Nasıl görünmek istiyorsun?')}<div class="aa-uc" data-dh></div><p class="aa-alt dn-not">${fa('fa-wand-magic-sparkles')} Hedef hâlini, seçtiğin amaca ve ölçülerine göre yapay zekâ önerir.</p>
    ${bas('Ne zaman ulaşırsın?')}${haftaSeg(e)}
    ${adim()}
    ${bas('12 haftan kare kare')}<div class="aa-yatay" data-dq></div></div>`;},
  kur(e,p){e._m=/zaman|ust/.exec(p||'')?/zaman|ust/.exec(p)[0]:'uc';e._a='on';dHep(e);if(e._m==='zaman'){e._v=Math.round(dYuz(e)*.4);dCiz(e);}
    q(e,'[data-dr]').addEventListener('input',x=>{e._v=+x.target.value;if(Math.abs(e._v-dYuz(e))<3)e._v=dYuz(e);e._m='zaman';dCiz(e);});fBagla(e);},
  haller:[{ad:'Dönüşüm, kadın',p:'kadin'},{ad:'Dönüşüm, erkek',p:'erkek'},{ad:'Kadın, zamanda gez',p:'kadin-zaman'},{ad:'Kadın, üst üste',p:'kadin-ust'},{ad:'Erkek, üst üste',p:'erkek-ust'}],
  ey:{dcins:(e,b,m)=>{if(m===e._md)return;e._md=m;e._sabit=false;e._kg=al('kilo-'+m,0);DF.modelSec(m);dHep(e);},
    dmod:(e,b,a)=>{e._m=a;if(a!=='zaman')e._v=dYuz(e);dCiz(e);},dgit:(e,b,a)=>{e._m='zaman';e._v=+a;dCiz(e);},
    daci:e=>{const l=['on','capraz','yan'];e._a=l[(l.indexOf(e._a)+1)%3];q(e,'.dn-aci').setAttribute('aria-label',`Figürü döndür, şimdi ${{on:'önden',capraz:'çaprazdan',yan:'yandan'}[e._a]}`);dCiz(e);},
    dhedef:(e,b,a)=>{tek(b);e._h=a;if(!e._sabit)koy('amac',a);e._m='uc';e._v=dYuz(e);dCiz(e);dAlt(e);q(e,'.dn-kisi.hedef').classList.add('cizim');dYukari(e);bildir(e,`${AMAC[a].ad} amacına göre yeni hedef önerildi.`);},
    dkilo:(e,b,a)=>{if(!dTart(e,a))return;const k=q(e,'.aa-kay'),t=k.scrollTop;e._v=dYuz(e);dCiz(e);dAlt(e);k.scrollTop=t;},
    dgun:(e,b,a)=>{tek(b);e._g=+a;if(!e._sabit)koy('haftada',+a);dCiz(e);dAlt(e);},
    dkare:(e,b,i)=>{e._m='zaman';e._v=Math.round(dYuz(e)*i/5);dCiz(e);dYukari(e);}}
});
/* Kadın / Erkek seçimi başka bir ekrandan (profil gibi) değişirse açık Dönüşüm ekranları da yenilenir. */
DF.olay('model',m=>document.querySelectorAll('.e-donusum,.e-donusum-foto').forEach(e=>{if(e._sabit||!e._md||e._md===m)return;e._md=m;e._kg=al('kilo-'+m,0);if(e.matches('.e-donusum'))dHep(e);else fCiz(e);}));

/* ───────── Fotoğraflı Dönüşüm: üye bugünkü fotoğrafını ekler, hedef hâlini amacına ve ölçülerine göre yapay zekâ önerir.
   Fotoğraf küçültülüp yalnız bu tarayıcıda saklanır, hiçbir yere gönderilmez. Üye hedef fotoğrafı yüklemez.
   Örnek fotoğrafın önerisi hazırdır; başka fotoğrafta yeri, yapay zekâ bağlanana dek boş durur. */
const FB='img/donusum-ben-bugun.webp?v=3', FO='img/donusum-ben.webp';
const fBugunAl=()=>{const f=al('foto-bugun','');return f==='yok'?'':f||FB;};
const fOneri=f=>f===FB?FO:'', fSon=f=>{const u=al('foto-ulas','');return u==='yok'?'':u||fOneri(f);};
/* Fotoğraflı dönüşüme açılan kart: ana sayfada ve Dönüşüm'ün başında */
DF.fotoKart=()=>{const f=fBugunAl(),h=fOneri(f),y=dYuz({_md:DF.model(),_kg:al('kilo-'+DF.model(),0),_h:AMAC[al('amac','dengeli')]?al('amac','dengeli'):'dengeli',_g:al('haftada',3)});
  return d('git:donusum-foto','fd-kart',`<span class="y">${f?`<i style="${bg(f)}"></i>`:fa('fa-camera')}<b>Bugün</b></span><span class="y h">${h?`<i style="${bg(h)}"></i>`:fa('fa-wand-magic-sparkles')}<b>Önerilen hâlin</b></span><span class="alt"><span><b>Fotoğraflı dönüşüm</b><small>${f?`Hedefinin %${y}’${dEk(y)}`:'Fotoğrafını ekle, hedef hâlini gör'}</small></span>${fa('fa-arrow-right')}</span>`,'aria-label="Fotoğraflı dönüşümü aç"');};
/* Ana sayfanın büyük kartı: önce, şimdi, hedef hâli ve kilo ilerlemesi bir arada. Üye fotoğraf eklemişse "Şimdi" onun fotoğrafıdır. */
DF.donusumKart=()=>{const al2=al('foto-bugun',''),simdi=al2==='yok'?'':al2||FO,hedef=al2?'':FO,am=al('amac','dengeli'),e={_md:DF.model(),_kg:al('kilo-'+DF.model(),0),_h:AMAC[am]?am:'dengeli',_g:al('haftada',3)},k=dOl(e)[0],y=dYuz(e),t=dGun(AMAC[e._h].hf[e._g]*7);
  const kare=(u,ad,kg,w)=>`<span class="kr ${w||''}">${u?`<i style="${bg(u)}"></i>`:fa('fa-camera')}<span class="et">${ad}</span><b>${sy(kg)} kg</b></span>`;
  return `<div class="dk-kart">${d('git:donusum','dk-bas',`<span><h3>Dönüşümün</h3><small>12 haftada ${sy(Math.round((k[1]-k[2])*10)/10)} kg verdin</small></span>${fa('fa-chevron-right')}`,'aria-label="Dönüşümünü aç"')}
    ${d('git:donusum-foto','dk-iki',kare(FB,'Önce',k[1])+kare(simdi,'Şimdi',k[2]),'aria-label="Önceki ve şimdiki fotoğrafın, fotoğraflı dönüşümü aç"')}
    ${d('git:donusum-foto/oneri','dk-hedef',`<span class="kr hd">${hedef?`<i style="${bg(hedef)}"></i>`:fa('fa-wand-magic-sparkles')}</span><span class="yazi"><small>Hedef hâlin</small><b>${sy(k[3])} kg</b><small>Bu planla ${t}</small></span>${fa('fa-chevron-right')}`,'aria-label="Hedef hâlini gör"')}
    <div class="dk-yol">${cubuk(y)}<div><span>Yolun %${y} tamam</span><b>${sy(Math.round((k[2]-k[3])*10)/10)} kg kaldı</b></div></div>
    ${btn('git:donusum-foto/bos','Bugünkü fotoğrafını ekle','ana','fa-camera')}</div>`;};
const fTel=f=>document.querySelectorAll('.e-donusum-foto').forEach(e=>{if(e._s)f(e);});
const fUlasYay=u=>{koy('foto-ulas',u||'yok');fTel(e=>{e._uf=u;if(e._s==='ulastin')fCiz(e);});};
const fYay=f=>{koy('foto-bugun',f===FB?'':f||'yok');fTel(e=>{e._f=f;e._hf=fOneri(f);e._uf=fSon(f);if(e._s!=='ciziliyor')fCiz(e);});};
/* Seçilen dosyayı küçültür: cb(veri) */
function kucult(e,dosya,enb,cb){if(!dosya||!dosya.type.startsWith('image/')){bildir(e,'Bir fotoğraf seç.',null,'hata');return;}
  const u=URL.createObjectURL(dosya),g=new Image();g.onerror=()=>{URL.revokeObjectURL(u);bildir(e,'Bu dosya açılamadı. JPG ya da PNG dene.',null,'hata');};
  g.onload=()=>{const o=Math.min(1,enb/Math.max(g.naturalWidth,g.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(g.naturalWidth*o);c.height=Math.round(g.naturalHeight*o);c.getContext('2d').drawImage(g,0,0,c.width,c.height);URL.revokeObjectURL(u);cb(c.toDataURL('image/jpeg',.86));};g.src=u;}
function fAl(e,dosya,ad){kucult(e,dosya,ad==='hafta'||ad==='kare'?700:1400,v=>{
  if(ad==='hafta'){koy('hafta-foto',v);q(e,'[data-hf]').innerHTML=haftaKare();fBagla(e);bildir(e,'Bu haftanın fotoğrafı eklendi.',()=>{koy('hafta-foto','');q(e,'[data-hf]').innerHTML=haftaKare();fBagla(e);},'tamam');}
  else if(ad==='kare'){koy('ark-kare',v);kareCiz(e);bildir(e,'Karen eklendi, ortak kare tamam.',()=>{koy('ark-kare','');kareCiz(e);},'tamam');}
  else if(ad==='ulas'){fUlasYay(v);fGit(e,'ulastin');bildir(e,'Tebrikler, hedefine ulaştın.',null,'tamam');}
  else{fYay(v);bildir(e,'Fotoğrafın eklendi.',null,'tamam');}});}
const fSec=(ad,ikon,yazi,sinif,ek)=>`<label class="btn fd-sec ${sinif||''}">${fa(ikon)} ${yazi}<input type="file" accept="image/*" ${ek||''} data-fs="${ad}"></label>`;
const fBagla=e=>e.querySelectorAll('[data-fs]').forEach(i=>{if(i._b)return;i._b=1;i.addEventListener('change',()=>{if(i.files[0])fAl(e,i.files[0],i.dataset.fs);i.value='';});});
/* Üyenin fotoğrafında üst boşluk olmayabilir: net hâli başlığın altından başlar, üstü aynı fotoğrafın bulanığıyla dolar. */
const fFoto=u=>u?`<div class="fd-f fd-bos" style="${bg(u)}"></div><div class="fd-f fd-net${u===FO?' ben':u===FB?' benb':''}" style="${bg(u)}"></div>`:'';
const fBugun=e=>e._f?fFoto(e._f):`<div class="fd-bekle">${fa('fa-person')}<b>Sen burada olacaksın</b>${fSec('bugun','fa-image','Fotoğraf ekle','cam sm')}</div>`;
const fUlas=e=>e._uf?fFoto(e._uf):`<div class="fd-bekle">${fa('fa-trophy')}<b>Ulaştığın günkü fotoğrafın burada olacak</b>${fSec('ulas','fa-image','Fotoğraf ekle','cam sm')}</div>`;
/* Kutlama: [sol %, üst px, renk, açı] */
const KUT=[[4,184,0,20],[13,206,1,-30],[23,180,2,48],[33,212,0,-14],[43,186,1,32],[54,206,2,-42],[64,178,0,12],[73,210,1,56],[83,184,2,-22],[94,202,0,38],[66,118,1,24],[74,142,0,-50]];
const fHedef=e=>e._hf?`<div class="fd-oner">${fFoto(e._hf)}</div><span class="fd-etiket"><b>${fa('fa-wand-magic-sparkles')} Yapay zekâ önerisi</b><small>Amacın: ${AMAC[e._h].ad}</small></span>`:`${e._f?`<div class="fd-f fd-bos" style="${bg(e._f)}"></div>`:''}<div class="fd-bekle">${fa('fa-wand-magic-sparkles')}<b>Önerilen hâlin burada görünecek</b></div>`;
const fEt=(a,t,k,y,w)=>`<div class="fd-et ${w}"><b>${a} <i>${t}</i></b><small>${dIki(k,y)}</small></div>`;
const fKip=m=>seg('fmod',[['yan','Yan yana'],['kay','Kaydırarak']],m);
const fTut=e=>{const r=q(e,'.fd-kay>input');if(r){const f=()=>q(e,'.fd-kay').style.setProperty('--kes',r.value+'%');r.addEventListener('input',f);f();}};
function fCiz(e){const k=q(e,'.aa-kay'),h=AMAC[e._h],y=dYuz(e),l=dOl(e),[kl,yg]=l,hf=h.hf[e._g]*7;
  if(e._s==='yukle')k.innerHTML=`<div class="aa-hero fd-hero fd-yuk">${e._f?fFoto(e._f):''}<div class="kaplama"></div><div class="dn-bas"><small>1. adım</small><h2>${e._f?'Fotoğrafın hazır':'Bugünkü hâlini ekle'}</h2></div><div class="fd-kose">${e._f?'':fa('fa-person')}</div>
   <div class="fd-alt"><div class="aa-ikili">${fSec('bugun','fa-image',e._f?'Değiştir':'Galeriden seç','cam')}${fSec('bugun','fa-camera','Fotoğraf çek','cam','capture="user"')}</div></div></div><div class="aa-ic">
   ${bas('Amacını seç')}${seg('fhedef',Object.keys(AMAC).map(x=>[x,AMAC[x].ad]),e._h)}
   <p class="aa-alt dn-not">${fa('fa-wand-magic-sparkles')} Hedef fotoğrafı gerekmez. Yapay zekâ, bugünkü fotoğrafından önerir.</p>
   ${d('fizin','aa-satir fd-izin'+(e._iz?' on':''),`<span class="yazi"><b>Fotoğrafımı yapay zekâ işlesin</b><small>Yalnız sen görürsün, istediğinde silersin</small></span><span class="aa-kutu">${fa('fa-check')}</span>`,`role="checkbox" aria-checked="${!!e._iz}"`)}
   ${btn('fyap','Hedef hâlimi öner','ana','fa-wand-magic-sparkles','style="width:100%;margin-top:14px"')}
   ${bas('İyi sonuç için')}${liste([['fa-person','Baştan dize kadar görün'],['fa-sun','Işık önünden gelsin'],['fa-shirt','Üstüne oturan bir şey giy']].map(x=>satir('',ik(x[0]),x[1])))}</div>`;
  else if(e._s==='ciziliyor')k.innerHTML=`<div class="aa-hero fd-hero fd-tam fd-dolu">${fFoto(e._f)}<div class="kaplama"></div><i class="fd-tara"></i><div class="dn-bas"><small>2. adım</small><h2>Önerin hazırlanıyor</h2></div><div class="fd-alt" role="status"><b data-fy>Duruşun okunuyor</b><div class="aa-cubuk fd-ilerle"><i></i></div>${btn('fiptal','Vazgeç','cam','','style="width:100%;margin-top:16px"')}</div></div>`;
  else if(e._s==='ulastin'){const m=e._f?e._m:'yan',gun=dGun(hf),sure=12+h.hf[e._g];
   k.innerHTML=`<div class="aa-hero fd-hero fd-tam"><div class="fd-${m}${e._uf?'':' bekler'}"><div class="fd-y bugun">${fBugun(e)}</div><div class="fd-y hedef">${fUlas(e)}</div>${m==='kay'?`<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="0" max="100" value="32" aria-label="İlk fotoğrafın ile şimdiki hâlin arasında kaydır">`:''}</div><div class="kaplama"></div>
   <div class="fd-kutla${e._kut?' dus':''}" aria-hidden="true">${KUT.map((x,i)=>`<i class="r${x[2]}" style="left:${x[0]}%;top:${x[1]}px;--a:${x[3]}deg;animation-delay:${i*45}ms"></i>`).join('')}</div>
   <div class="dn-bas"><small>${gun} · ${sure} haftada</small><h2>Hedefine ulaştın</h2></div>${d('fpay','dn-aci',fa('fa-share-nodes'),'aria-label="Paylaş"')}
   <div class="fd-alt"><div class="fd-etler">${fEt('İlk fotoğrafın','6 Kasım',kl[2],yg[2],'')}${fEt('Şimdi',gun,kl[3],yg[3],'hedef')}</div><div class="fd-yol" style="--b:100%"><i></i></div><div class="fd-kalan"><span>Verdiğin <b>${sy(kl[1]-kl[3])} kg</b></span><span><b>${fa('fa-check')} ${h.ad} hedefin tamam</b></span></div>${fKip(m)}</div></div><div class="aa-ic">
   ${ikili(btn('fpay','Paylaş','ana','fa-share-nodes'),btn('fyeni','Yeni hedef seç',''))}
   ${bas('Başladığın günden bugüne')}<div class="do-bas do-fark"><span></span><span>Başlangıç</span><b>Şimdi</b><span>Fark</span></div>${l.map(o=>{const f=o[3]-o[1];return `<div class="do-satir"><div class="do-deg do-fark"><b>${o[0]}</b><span>${birim(o[1],o[4])}</span><b>${birim(o[3],o[4])}</b><span>${f<0?'−':'+'}${sy(Math.abs(f))} ${o[4]==='%'?'puan':o[4]}</span></div><div class="do-kay"><span>${o[4]==='g'?EDF:'Salon ölçümü, '+gun}</span></div></div>`;}).join('')}
   ${bas('Ulaştığın günkü fotoğrafın')}<div class="aa-ikili">${fSec('ulas','fa-camera',e._uf?'Değiştir':'Fotoğraf ekle')}${btn('fusil','Sil','','fa-trash-can')}</div></div>`;e._kut=false;fTut(e);}
  else{k.innerHTML=`<div class="aa-hero fd-hero fd-tam"><div class="fd-${e._m}${e._hf?'':' bekler'}"><div class="fd-y bugun">${fBugun(e)}</div><div class="fd-y hedef">${fHedef(e)}</div>${e._m==='kay'?`<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="0" max="100" value="50" aria-label="Bugün ile önerilen hâlin arasında kaydır">`:''}</div><div class="kaplama"></div>
   <div class="dn-bas"><small>12 haftada bu kadar değiştin</small><h2>Hedefinin %${y}’${dEk(y)}</h2></div>${d('fyukle','dn-aci',fa('fa-camera'),'aria-label="Fotoğrafı değiştir"')}
   <div class="fd-alt"><div class="fd-etler">${fEt('Bugün','6 Kasım',kl[2],yg[2],'')}${fEt('Önerilen hâlin',dGun(hf),kl[3],yg[3],'hedef')}</div><div class="fd-yol" style="--b:${y}%"><i></i></div><div class="fd-kalan">${dKalan(e)}</div>${fKip(e._m)}</div></div><div class="aa-ic">
   <p class="aa-alt dn-not" style="margin-top:2px!important">${fa('fa-wand-magic-sparkles')} Hedef hâlini, seçtiğin amaca ve ölçülerine göre yapay zekâ önerir.</p>
   ${bas('Ölçülerin')}<div data-do></div>${bas('Ne zaman ulaşırsın?')}${haftaSeg(e)}
   <div class="fd-vardin">${fa('fa-trophy')}<b>Hedefine ulaştın mı?</b><small>O günkü fotoğrafını yükle, ilk fotoğrafınla karşılaştır.</small>${fSec('ulas','fa-image','Fotoğrafını yükle','ana')}</div>
   ${adim()}
   ${bas('Fotoğrafın')}<div class="aa-ikili">${btn('fyukle','Yenisini ekle','','fa-camera')}${btn('fsil','Sil','','fa-trash-can')}</div>
   <div class="aa-liste" style="margin-top:12px">${satir('git:donusum',ik('fa-cube'),'3B modelinde gör','Başlangıcın, bugünün ve hedefin yan yana')}</div></div>`;
   dAlt(e);fTut(e);}
  fBagla(e);}
/* Öneri kaydırarak, ulaşma ekranı yan yana açılır. */
const fAcik=s=>s==='ulastin'?'yan':'kay';
const fGit=(e,s)=>{clearTimeout(e._t1);clearTimeout(e._t2);e._s=s;e._m=fAcik(s);e._kut=s==='ulastin';if(!e._sabit&&s!=='ciziliyor')koy('foto-adim',s);fCiz(e);const k=q(e,'.aa-kay');k.style.scrollBehavior='auto';k.scrollTop=0;k.style.scrollBehavior='';};
const fHazirla=e=>{fGit(e,'ciziliyor');e._t1=setTimeout(()=>{const y=q(e,'[data-fy]');if(y)y.textContent=`${AMAC[e._h].ad} amacına göre hazırlanıyor`;},1200);e._t2=setTimeout(()=>{if(e.isConnected)fGit(e,'sonuc');},2600);};
/* Paylaşım karesi tarayıcıda çizilir: iki fotoğraf yan yana, istenirse kilo ve yağ oranı. */
const fYukle=u=>new Promise((t,r)=>{const g=new Image();g.onload=()=>t(g);g.onerror=r;g.src=u;});
async function fKare(e){const c=document.createElement('canvas'),x=c.getContext('2d'),[a,b]=await Promise.all([fYukle(e._f),fYukle(e._uf)]),l=dOl(e);c.width=1080;c.height=1350;
  [[a,0],[b,540]].forEach(([g,sol])=>{const o=Math.max(540/g.naturalWidth,1350/g.naturalHeight),w=540/o,h=1350/o;x.drawImage(g,(g.naturalWidth-w)/2,(g.naturalHeight-h)/2,w,h,sol,0,540,1350);});
  const r=x.createLinearGradient(0,900,0,1350);r.addColorStop(0,'rgba(5,20,29,0)');r.addColorStop(1,'rgba(5,20,29,.94)');x.fillStyle=r;x.fillRect(0,900,1080,450);x.fillStyle='#fff';x.fillRect(538,0,4,1350);
  [['İlk fotoğrafım',2,40],['Şimdi',3,580]].forEach(([ad,i,s])=>{x.font='800 46px sans-serif';x.fillText(ad,s,1236);if(al('pay-olcu',false)){x.font='32px sans-serif';x.fillText(dIki(l[0][i],l[1][i]),s,1288);}});return c;}
DF.ekran('donusum-foto',{ad:'Dönüşüm, fotoğraflı',grup:'Dönüşüm ve ilerleme',sira:2,tur:'foto',koyu:1,iskelet:'detay',s:'dn',
  bos:{ik:'fa-camera',bas:'Henüz fotoğrafın yok',metin:'Bugünkü hâlini ekle, hedef hâlini gör.',dugme:['Fotoğraf ekle','donusum-foto/yukle']},
  ciz:()=>({ic:''}),
  kur(e,p){const D={yukle:'yukle',hazirlaniyor:'ciziliyor',oneri:'sonuc',ulastin:'ulastin',bos:'yukle'};dBas(e,'');e._sabit=!!D[p]&&p!=='yukle';e._iz=false;e._f=p==='bos'?'':fBugunAl();
    e._s=D[p]||al('foto-adim','yukle');if(!e._f&&p!=='ulastin')e._s='yukle';e._m=fAcik(e._s);e._hf=fOneri(e._f);e._uf=fSon(e._f);fCiz(e);if(p==='hazirlaniyor'&&e.tel.hasAttribute('data-ana')&&DF.hareket())fHazirla(e);},
  haller:[{ad:'Fotoğraf ekle, boş',p:'bos'},{ad:'Önerin hazırlanıyor',p:'hazirlaniyor'},{ad:'Önerilen hâlin',p:'oneri'},{ad:'Hedefine ulaştın',p:'ulastin'}],
  ey:{fmod:(e,b,a)=>{e._m=a;fCiz(e);},
    fpay:e=>{if(!e._f||!e._uf){bildir(e,'Önce iki fotoğrafı da ekle.',null,'hata');return;}pen(e,{bas:'Karşılaştırmanı paylaş',alt:'Sen paylaşmadıkça kimse görmez',ic:`<div class="fd-onizle"><i style="${bg(e._f)}"></i><i style="${bg(e._uf)}"></i></div>${anahtar('anahtar:pay-olcu','Kilom ve yağ oranım da görünsün','',al('pay-olcu',false))}`,dug:btn('fark','Arkadaşlarıma','','fa-user-group')+btn('findir','Görseli al','ana','fa-download')});},
    fark:e=>{DF.kapat(e);bildir(e,'Akışında arkadaşlarınla paylaşıldı.',()=>bildir(e,'Paylaşımın geri alındı.'),'tamam');},
    findir:async e=>{try{const c=await fKare(e),b=await new Promise(t=>c.toBlob(t,'image/jpeg',.9)),f=new File([b],'dada-fit-donusumum.jpg',{type:'image/jpeg'});DF.kapat(e);
      if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[f]});return;}
      const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);bildir(e,'Görsel indirildi.',null,'tamam');}catch(h){if(h&&h.name==='AbortError')return;DF.kapat(e);bildir(e,'Görsel hazırlanamadı, yeniden dene.',null,'hata');}},
    fyeni:e=>{fGit(e,'yukle');bildir(e,'Yeni hedefin için amacını seç.');},
    fusil:e=>{if(!e._uf){bildir(e,'Silinecek fotoğraf yok.');return;}const o=e._uf;fUlasYay('');bildir(e,'Fotoğrafın silindi.',()=>fUlasYay(o));},
    fyukle:e=>fGit(e,'yukle'),fiptal:e=>fGit(e,'yukle'),fhedef:(e,b,a)=>{tek(b);e._h=a;if(!e._sabit)koy('amac',a);},
    fizin:(e,b)=>{e._iz=b.classList.toggle('on');b.setAttribute('aria-checked',e._iz);},
    fyap:e=>{if(!e._f){bildir(e,'Önce fotoğrafını ekle.');return;}if(!e._iz){bildir(e,'Devam etmek için izin kutusunu işaretle.');return;}fHazirla(e);},
    dkilo:(e,b,a)=>{if(!dTart(e,a))return;const k=q(e,'.aa-kay'),t=k.scrollTop;fCiz(e);k.scrollTop=t;},
    dgun:(e,b,a)=>{e._g=+a;if(!e._sabit)koy('haftada',+a);const k=q(e,'.aa-kay'),t=k.scrollTop;fCiz(e);k.scrollTop=t;},
    fsil:e=>{const o=e._f;if(!o){bildir(e,'Silinecek fotoğraf yok.');return;}sor(e,{ik:'fa-trash-can',bas:'Fotoğrafın silinsin mi?',metin:'Önerilen hâlin de silinir.',evet:'Sil',yikici:1,tamam:()=>{e._iz=false;fYay('');fGit(e,'yukle');bildir(e,'Fotoğrafın silindi.',()=>{fYay(o);fGit(e,'sonuc');});}});}}
});

/* ═════════ ARKADAŞLAR ═════════
   Kişiler DFV.ARKADAS'tan okunur; HAVUZ henüz arkadaş olmayan örnek kişilerdir (istekler, arama, öneriler).
   acik: antrenmanını ve programını takipçilerine de açmış (yalnız takip modelinde anlamı var). */
const HAVUZ=[
  {id:'bora',ad:'Bora Tekin',harf:'B',r:R.halter,bugun:'İtme günü',saat:'18.30',durum:'planli',program:'12 Hafta Güç Temeli',hafta:'1. hafta',yuzde:6,salon:'Kuvvet Atölyesi',seri:3,son:'Dün · Alt Vücut, 36 dk',ortak:'Ece ve Can ortak arkadaşınız'},
  {id:'defne',ad:'Defne Uçar',harf:'D',r:R.kosucu,bugun:'10 dk yürüyüş',saat:'12.20',durum:'bitti',program:'30 Günde Hareket Alışkanlığı',hafta:'12. gün',yuzde:40,salon:'',seri:12,son:'Bugün · Yürüyüş, 10 dk',ortak:'Selin ortak arkadaşınız'},
  {id:'kerem',ad:'Kerem Aksoy',harf:'K',r:R.kettlebell,bugun:'Dinlenme',saat:'',durum:'dinlen',program:'12 Hafta Güç Temeli',hafta:'9. hafta',yuzde:73,salon:'Kuvvet Atölyesi',seri:21,acik:1,son:'Dün · Üst Vücut, 40 dk',ortak:'Ece ortak arkadaşınız'},
  {id:'zeynep',ad:'Zeynep Ergin',harf:'Z',r:R.esneme,bugun:'Pilates',saat:'19.00',durum:'planli',program:'4 Hafta Ev Antrenmanı',hafta:'3. hafta',yuzde:58,salon:'Kuvvet Atölyesi',seri:7,son:'Çarşamba · Pilates, 45 dk',ortak:'Selin ortak arkadaşınız'},
  {id:'arda',ad:'Arda Yılmaz',harf:'A',r:R.merdiven,bugun:'5 km koşu',saat:'20.00',durum:'planli',program:'Koşuya Hazırlık 12 Hafta',hafta:'3. hafta',yuzde:28,salon:'',seri:5,son:'Salı · Koşu, 4 km',ortak:'Mert ortak arkadaşınız'}];
const PSLUG={'12 Hafta Güç Temeli':'guc-temeli','Koşuya Hazırlık 12 Hafta':'ilk-10k','4 Hafta Ev Antrenmanı':'evde-4-hafta'};
const pRota=p=>PSLUG[p]?'program/'+PSLUG[p]:'challenge-detay/30-gun';
/* Haftası, pazartesiden: 1 yaptı, 2 bugün planlı, 3 şimdi çalışıyor, 0 boş */
const HFT={ece:[1,1,1,1,2,0,0],mert:[0,1,0,1,1,0,0],selin:[1,0,1,0,3,0,0],can:[0,1,0,0,2,0,0],bora:[1,0,0,1,2,0,0],defne:[1,1,1,1,1,0,0],kerem:[1,1,0,1,0,0,0],zeynep:[1,0,1,0,2,0,0],arda:[0,1,0,0,2,0,0]};
const SONS={ece:[['Sırt ve Kol','Dün','41 dk · 8 hareket',R.sirt],['Omuz ve Core','Çarşamba','35 dk · 7 hareket',R.omuz],['Alt Vücut Kuvvet','Salı','34 dk · 6 hareket',R.squat]],
  mert:[['Sahil koşusu','Bu sabah','5,5 km · 31 dk',R.yol],['Tempo koşusu','Dün','4 km · 21 dk',R.kosu],['Kolay koşu','Salı','5 km · 30 dk',R.patika]],
  selin:[['Esneme','Çarşamba','25 dk · 6 hareket',R.esneme],['Core ve Denge','Pazartesi','24 dk · 5 hareket',R.core]],
  can:[['Üst Vücut','Salı','38 dk · 6 hareket',R.sinav]]};
const kisi=id=>ARKADAS.concat(HAVUZ).find(x=>x.id===id);
/* Listeden çıkan arkadaşta da ortak arkadaş yazısı bulunur */
const ORT={ece:'Can ortak arkadaşınız',mert:'Ece ortak arkadaşınız',selin:'Ece ortak arkadaşınız',can:'Ece ortak arkadaşınız'}, ort=x=>x.ortak||ORT[x.id]||'';
/* ───── Model: adres > ARK_MODEL. Ekranın sonuna /takip ya da /istek eklenirse o telefonda öteki seçenek açılır (galerideki "Seçenek 2"). */
const MODELLER=['istek','takip'], MODEL=(m=>MODELLER.includes(m)?m:ARK_MODEL)(new URLSearchParams(location.search).get('ark')), OTEKI=MODEL==='istek'?'takip':'istek';
const SEC=MODEL==='istek'?'Seçenek 2, takip':'Seçenek 1, istek';
DF.arkModel=MODEL;
/* Parametreyi ayırır: 'ece/takip' → 'ece'. Model önceki ekrandan devralınır. */
const mCoz=(p,e)=>{const l=(p||'').split('/'),m=l[l.length-1],o=e.tel&&DF.ust1(e.tel);e._ark=MODELLER.includes(m)?l.pop():(o&&o._ark)||MODEL;return l.join('/');};
/* Listeler. istek: ark-yeni, ark-cikan, ark-gelen, ark-giden. takip: ark-takip (takip ettiklerin), ark-takipci (seni takip edenler). */
const ONCE=ARKADAS.map(x=>x.id), engel=()=>al('ark-engel',[]), engelsiz=l=>l.filter(x=>!engel().includes(x)&&kisi(x));
const kisiler_=()=>ARKADAS.concat(HAVUZ).filter(x=>!engel().includes(x.id));
const takip=()=>engelsiz(al('ark-takip',[...ONCE,'kerem'])), takipci=()=>engelsiz(al('ark-takipci',[...ONCE,'bora','defne']));
const ark=m=>m==='takip'?takip().filter(x=>takipci().includes(x)).map(kisi):engelsiz(ONCE.concat(al('ark-yeni',[]))).filter(x=>!al('ark-cikan',[]).includes(x)).map(kisi);
const arkMi=(id,m)=>ark(m).some(x=>x.id===id);
const gelen=()=>engelsiz(al('ark-gelen',['bora','defne'])).filter(x=>!arkMi(x)), giden=()=>engelsiz(al('ark-giden',['kerem'])).filter(x=>!arkMi(x));
const koyL=(k,l)=>koy(k,[...new Set(l)]), cikarL=(k,l,id)=>koy(k,l.filter(x=>x!==id));
const ekleArk=id=>{const g=gelen(),y=giden();if(!ONCE.includes(id))koyL('ark-yeni',[...al('ark-yeni',[]),id]);cikarL('ark-cikan',al('ark-cikan',[]),id);cikarL('ark-gelen',g,id);cikarL('ark-giden',y,id);};
const cikarArk=id=>{koyL('ark-cikan',[...al('ark-cikan',[]),id]);cikarL('ark-yeni',al('ark-yeni',[]),id);};
/* Bir işin geri alınabilmesi için listelerin o anki hâli */
const ANAH=['ark-yeni','ark-cikan','ark-gelen','ark-giden','ark-takip','ark-takipci','ark-engel'], anlik=()=>{const v=ANAH.map(k=>al(k,null));return ()=>ANAH.forEach((k,i)=>{if(v[i]===null)localStorage.removeItem('dadaFitApp-'+k);else koy(k,v[i]);});};
/* İki kişinin arası: arkadas | gelen | giden (istek) · arkadas | takipci | takip (takip) · yok */
const ara_=(id,m)=>arkMi(id,m)?'arkadas':m==='takip'?takipci().includes(id)?'takipci':takip().includes(id)?'takip':'yok':gelen().includes(id)?'gelen':giden().includes(id)?'giden':'yok';
const ILISKI={istek:{yok:['Arkadaş ekle','',''],giden:['İstek gönderildi',' on',''],gelen:['Kabul et',' ana',''],arkadas:['Arkadaş',' on','fa-check']},
  takip:{yok:['Takip et','',''],takip:['Takip ediliyor',' on',''],takipci:['Sen de takip et',' ana',''],arkadas:['Arkadaş',' on','fa-check']}};
/* İlişki düğmesi: her ekranda aynı, tıklanınca iliski(e,id) */
const ilDug=(id,m,s,buyuk)=>{const a=ara_(id,m),x=ILISKI[m][a];return btn('iliski:'+id,x[0],(s||'')+(buyuk&&a==='yok'?' ana':x[1]),x[2]);};
function iliski(e,id,sonra){const m=e._ark,a=ara_(id,m),x=kisi(id),ad=ilk(x),geri=anlik(),bit=(t,tur)=>{sonra();bildir(e,t,()=>{geri();sonra();},tur);};
  if(a==='arkadas'){sor(e,m==='takip'?{ik:'fa-user-minus',bas:`${x.ad} takibini bırak?`,metin:'Arkadaşlığınız biter. Birbirinizin saatini ve salonunu görmezsiniz.',evet:'Takibi bırak',yikici:1,tamam:()=>{cikarL('ark-takip',takip(),id);bit(`${ad} takibinden çıktı.`);}}
    :{ik:'fa-user-minus',bas:`${x.ad} listenden çıksın mı?`,metin:'Birbirinizin antrenmanını artık görmezsiniz. Ona haber gitmez.',evet:'Çıkar',yikici:1,tamam:()=>{cikarArk(id);bit(`${ad} listenden çıktı.`);}});return;}
  if(m==='takip'){if(a==='takip'){cikarL('ark-takip',takip(),id);bit(`${ad} takibinden çıktı.`);}else{koyL('ark-takip',[...takip(),id]);bit(a==='takipci'?`Karşılıklı oldu, ${ad} artık arkadaşın.`:`${ad} takip ediliyor. O da seni takip ederse arkadaş olursunuz.`,'tamam');}return;}
  if(a==='gelen'){ekleArk(id);bit(`${x.ad} artık arkadaşın.`,'tamam');}else if(a==='giden'){cikarL('ark-giden',giden(),id);bit('İsteğin geri alındı.');}else{koyL('ark-giden',[...giden(),id]);bit(`${eE(ad)} istek gönderildi.`,'tamam');}}
const takipciCikar=(e,id,sonra)=>{const x=kisi(id),on=arkMi(id,'takip'),geri=anlik();sor(e,{ik:'fa-user-minus',bas:`${x.ad} takipçilerinden çıksın mı?`,metin:on?'Arkadaşlığınız biter. Ona haber gitmez, isterse yeniden takip eder.':'Ona haber gitmez, isterse yeniden takip eder.',evet:'Çıkar',yikici:1,tamam:()=>{cikarL('ark-takipci',takipci(),id);sonra();bildir(e,`${ilk(x)} takipçilerinden çıktı.`,()=>{geri();sonra();});}});};
const ilk=x=>x.ad.split(' ')[0];
const kul=x=>'@'+x.ad.toLocaleLowerCase('tr').replace(/[ığüşöç ]/g,c=>({'ı':'i','ğ':'g','ü':'u','ş':'s','ö':'o','ç':'c',' ':''})[c]);
const ara=s=>s.toLocaleLowerCase('tr').replace(/[ığüşöç@ ]/g,c=>({'ı':'i','ğ':'g','ü':'u','ş':'s','ö':'o','ç':'c'})[c]||'');
/* Ad ekleri: Ece’ye, Mert’in, Can’a */
const sonU=a=>[...a.toLocaleLowerCase('tr')].filter(c=>'aeıioöuü'.includes(c)).pop(), unlu=a=>/[aeıioöuü]$/i.test(a);
const eE=a=>`${a}’${unlu(a)?'y':''}${'aıou'.includes(sonU(a))?'a':'e'}`, eIn=a=>`${a}’${unlu(a)?'n':''}${{a:'ı','ı':'ı',e:'i',i:'i',o:'u',u:'u','ö':'ü','ü':'ü'}[sonU(a)]}n`;
const eDe=a=>'aıou'.includes(sonU(a))?'da':'de';
const saatte=s=>s+'’'+(/^(18|20|21)\.00$/.test(s)?'de':'da');
const DURUM={simdi:['Şimdi çalışıyor','ar-simdi'],planli:['','ar-plan'],bitti:['Bitirdi','ar-bitti'],dinlen:['Bugün dinleniyor','ar-plan']};
const durum=x=>`<span class="ar-durum ${DURUM[x.durum][1]}">${x.durum==='bitti'?fa('fa-check'):x.durum==='simdi'?'<i class="ar-nokta"></i>':x.durum==='dinlen'?fa('fa-moon'):fa('fa-clock')} ${x.durum==='planli'?saatte(x.saat)+' başlıyor':DURUM[x.durum][0]}</span>`;
const progYz=x=>x.program?`${x.program} · ${x.hafta}`:x.gizli?'Programını paylaşmıyor':'Programa kayıtlı değil';
const salonYz=x=>x.salon||'Salona kayıtlı değil';
const alkisB=(x,c,yazili)=>{const on=!!al('ark-alkis',{})[x.id];return d('alkis:'+x.id,c+(on?' on':''),yazili?`${fa('fa-hands-clapping')} ${ac('Alkışla','Alkışladın')}`:fa('fa-hands-clapping'),`aria-pressed="${on}" ${yazili?'':`aria-label="${eE(ilk(x))} alkış gönder"`}`);};
const alkis=(e,b,id)=>{const m=al('ark-alkis',{}),on=!m[id],x=kisi(id);m[id]=on;koy('ark-alkis',m);e.querySelectorAll(`[data-e="alkis:${id}"]`).forEach(z=>{z.classList.toggle('on',on);z.setAttribute('aria-pressed',on);const s=z.querySelector('[data-say]');if(s)s.textContent=+s.dataset.say+(on?1:0)+' alkış';});bildir(e,on?`${eE(ilk(x))} alkış gönderdin.`:'Alkışını geri aldın.',null,on?'tamam':'');};

const kisiKart=x=>`<article class="ar-kart">${d('git:arkadas/'+x.id,'ar-ac',`<span class="ar-foto" style="${bg(x.r)}"></span><span class="ar-yz">${durum(x)}<b>${x.ad}</b><span class="ar-is">${x.bugun}</span><small>${fa(x.gizli&&!x.program?'fa-eye-slash':'fa-clipboard-list')}${progYz(x)}</small><small>${fa('fa-location-dot')}${salonYz(x)}</small></span>`)}${alkisB(x,'ar-alk')}</article>`;
const GRUP=[['simdi','Şimdi'],['planli','Planlı'],['bitti','Bitti']];
const kisiler=(s,m)=>{const l=ark(m).filter(x=>s==='hepsi'?1:x.durum===s),o={simdi:0,planli:1,bitti:2,dinlen:3};return l.sort((a,b)=>o[a.durum]-o[b.durum]||a.saat.localeCompare(b.saat)).map(kisiKart).join('')||'<p class="df-p">Bu saatte kimse yok.</p>';};
/* Akış gönderisi */
const gon=(x,z,b,olc,r,say,yap)=>`<article class="ak-tam ar-gon" style="${bg(r)}"><span class="golge"></span>${d('git:arkadas/'+x.id,'kim',`${kf(x.r)}<span><b>${x.ad}</b><small>${z}</small></span>`)}<div class="alt"><h3>${b}</h3><div class="ak-olc">${olc.map(o=>`<span>${o[0]}<b>${o[1]}</b></span>`).join('')}</div>${ikili(d('alkis:'+x.id,'btn cam sm'+(al('ark-alkis',{})[x.id]?' on':''),`${fa('fa-hands-clapping')} <span data-say="${say}">${say+(al('ark-alkis',{})[x.id]?1:0)} alkış</span>`),d('programa:'+b,'btn cam sm',ac(fa('fa-plus')+' Programıma ekle',fa('fa-check')+' Eklendi')))}</div></article>`;
const kareIc=()=>{const k=al('ark-kare','');return `<div style="${bg(R.yol)}">Mert 07.40</div><div style="${bg(R.mat)}">Selin 12.30</div><div style="${bg(R.sinav)}">Can 15.45</div><label class="ar-kare${k?' dolu':''}" ${k?`style="${bg(k)}"`:''}>${k?'Sen 17.10':fa('fa-camera')+'Kareni ekle'}<input type="file" accept="image/*" data-fs="kare" aria-label="Ortak kareye fotoğraf ekle"></label>`;};
const kareCiz=e=>{const k=q(e,'[data-ab]');if(k){k.innerHTML=kareIc();fBagla(e);}};
/* Haftanın sıralaması: haftasındaki yapılan günlerden sayılır */
const SEN=GUN.map(g=>g.ok?1:g.bugun?2:0);
const sirala=m=>[{ad:'Sen',id:'',r:R.dambil,n:SEN.filter(x=>x===1).length},...ark(m).map(x=>({ad:ilk(x),id:x.id,r:x.r,n:HFT[x.id].filter(y=>y===1).length}))].sort((a,b)=>b.n-a.n).slice(0,4);
const siraYz=m=>{const l=sirala(m),i=l.findIndex(x=>!x.id),o=l.slice(0,i).pop();return i<1?'Bu hafta öndesin.':l[i].n+1>o.n?`Bu akşamki antrenmanla ${{Ece:'Ece’yi',Mert:'Mert’i'}[o.ad]||o.ad+' adlı arkadaşını'} geçersin.`:`Bu akşamki antrenmanla ${eE(o.ad)} yetişirsin.`;};
/* Kim görsün. Kayıt: gor-<bilgi> (arkadaşların, Gizlilik ayarlarıyla ortak) ve gor-takipci-<bilgi> (yalnız takip modeli).
   Saat ve salon takipçiye hiç açılmaz: o seçenek orada yoktur. */
const GOR=[['antrenman','Antrenmanım','Bugün ne çalıştığın ve bitirdiklerin','fa-dumbbell',1],['program','Programım','Kayıtlı olduğun program ve haftan','fa-clipboard-list',1],['salon','Salonum','Kayıtlı olduğun salon','fa-location-dot',0],['saat','Saatim','Bugün kaçta çalışacağın','fa-clock',0]];
const gorD=g=>!al('gor-'+g[0],true)?'kimse':g[4]&&al('gor-takipci-'+g[0],false)?'takipci':'arkadas', kucuk=l=>l.map(g=>g[1].toLocaleLowerCase('tr')).join(', ');
const gorYz=m=>{const l=GOR.filter(g=>gorD(g)!=='kimse'),t=GOR.filter(g=>gorD(g)==='takipci');
  return (l.length===4?'Arkadaşların dört bilgini de görüyor':l.length?`Arkadaşların: ${kucuk(l)}`:'Arkadaşların hiçbirini görmüyor')+(m==='takip'?`. Takipçilerin: ${t.length?kucuk(t):'yalnız adın ve rozetlerin'}`:'');};
const gorPen=e=>{const m=e._ark;pen(e,m==='takip'?{bas:'Kim görsün?',alt:'Saatin ve salonun takipçiye hiç görünmez',ic:GOR.map(g=>`<div class="ar-gor"><b>${g[1]}</b><small>${g[2]}</small>${seg('gorKim',[['kimse','Kimse'],['arkadas','Arkadaşlarım'],...(g[4]?[['takipci','Takipçilerim']]:[])].map(x=>[g[0]+'|'+x[0],x[1]]),g[0]+'|'+gorD(g))}</div>`).join('')+`<div class="ar-kim-ne">${[['fa-user-group','Arkadaşın','Karşılıklı takip. Açık bıraktığın her şeyi görür'],['fa-user-check','Takipçin','Adını, rozetlerini ve takipçiye açtıklarını görür'],['fa-globe','Diğer herkes','Yalnız adını ve rozetlerini görür']].map(x=>satir('',ik(x[0]),x[1],x[2])).join('')}</div>`,dug:btn('git:ayarlar/gizlilik','Gizlilik ayarları','')+btn('kapat','Tamam','ana')}
  :{bas:'Kim görsün?',alt:'Yalnız onayladığın arkadaşların görür',ic:liste(GOR.map(g=>anahtar('gorSec:'+g[0],g[1],g[2],al('gor-'+g[0],true),ik(g[3]))))+'<p class="df-p ar-not">Kapattığın bilgi arkadaşlarında “paylaşmıyor” diye görünür. Arkadaşın olmayanlar yalnız adını ve rozetlerini görür.</p>',dug:btn('git:ayarlar/gizlilik','Gizlilik ayarları','')+btn('kapat','Tamam','ana')});};
const gorTaze=e=>e.querySelectorAll('[data-gor]').forEach(x=>x.textContent=gorYz(e._ark));
const gorEy={gor:e=>gorPen(e),gorSec:(e,b,k)=>{const on=b.classList.toggle('on');b.setAttribute('aria-checked',on);koy('gor-'+k,on);gorTaze(e);},
  gorKim:(e,b,a)=>{const [k,v]=a.split('|');tek(b);koy('gor-'+k,v!=='kimse');koy('gor-takipci-'+k,v==='takipci');gorTaze(e);}};
const bosH=(i,b,m,dug)=>`<div class="ar-bos">${ik(i)}<h2>${b}</h2><p>${m}</p>${dug||''}</div>`;
const istekD=()=>{const n=gelen().length;return btn('git:arkadas-istekleri','İstekler'+(n?` <span class="ar-say">${n}</span>`:''),'','fa-envelope');};
/* Takip modelinin sayıları; sarı sayı: seni takip eden ama senin takip etmediklerin */
const yeniT=()=>takipci().filter(x=>!takip().includes(x)).length;
const takipS=()=>`<div class="ar-uclu ar-sayilar">${[['arkadas',ark('takip').length,'arkadaş',0],['takipci',takipci().length,'takipçi',yeniT()],['takip',takip().length,'takip',0]].map(x=>d('git:arkadas-istekleri/'+x[0],'',`<b>${x[1]}</b><small>${x[2]}</small>${x[3]?`<span class="ar-say">${x[3]} yeni</span>`:''}`)).join('')}</div>`;
const EKLE=m=>m==='takip'?'Kişi bul':'Arkadaş ekle';

DF.ekran('arkadaslar',{ad:'Arkadaşlar',grup:'Arkadaşlar',sira:1,tur:'foto',koyu:1,iskelet:'liste',
  sag:d('gor','',fa('fa-eye'),'aria-label="Kim görsün?"')+d('git:arkadas-ekle','',fa('fa-user-plus'),'aria-label="Arkadaş ekle"'),
  bos:{ik:'fa-user-group',bas:'Henüz arkadaşın yok',metin:'Arkadaşını ekle, bugün ne çalıştığını gör.',dugme:['Arkadaş ekle','arkadas-ekle']},
  ciz(p,e){const y=mCoz(p,e),m=e._ark,l=y==='bos'?[]:ark(m),o=l.find(x=>x.durum==='planli'&&x.saat==='19.30'&&!x.gizli)||l.find(x=>x.durum==='planli'),b=al('birlikte',null),git_=o&&b&&b.id===o.id;
    if(!l.length)return hero(R.ikili,430,heroYz(B.tarih,'Birlikte çalışmak daha kolay'),'ar-hero2')+`<div class="aa-ic">${bosH('fa-user-group','Henüz arkadaşın yok',m==='takip'?'Tanıdıklarını takip et. O da seni takip edince bugün ne çalıştığını görürsün.':'Arkadaşını ekle; hangi programda olduğunu, bugün ne çalıştığını gör.',btn('git:arkadas-ekle',EKLE(m),'ana','fa-user-plus')+(m==='takip'?btn('git:arkadas-istekleri/takipci','Takipçilerin',''):y==='bos'?btn('git:arkadas-istekleri','İstekler',''):istekD()))}</div>`;
    const ece=kisi('ece'),mert=kisi('mert');
    return `<div class="aa-hero ak-hero ar-hero">${o?`<div class="yari" style="${bg(R.omuz)}"></div><div class="yari iki" style="${bg(o.r)}"></div>`:`<div class="foto" style="${bg(R.ikili)}"></div>`}<span class="golge"></span><div class="ak-yz">${o?`<small>Sen üst vücut · ${ilk(o)} ${o.bugun.toLocaleLowerCase('tr')}</small><h2>${ilk(o)}${o.saat==='19.30'?' '+eDe(ilk(o)):''} ${saatte(o.saat)} başlıyor</h2>`:`<small>${B.tarih}</small><h2>${l.length} arkadaşın var</h2>`}${ikili(btn('git:antrenman','Antrenmanım','cam'),o?git_?btn('git:birlikte/'+o.id,'Haber gitti','cam','fa-check'):btn('git:birlikte/'+o.id,'Birlikte başla','ana'):btn('git:arkadas-ekle',EKLE(m),'ana','fa-user-plus'))}</div></div><div class="aa-ic">
    ${m==='takip'?takipS()+btn('git:arkadas-ekle','Kişi bul','tonlu tam','fa-user-plus'):ikili(btn('git:arkadas-ekle','Arkadaş ekle','tonlu','fa-user-plus'),istekD())}
    ${bas('Bugün kim çalışıyor?')}${cipler('suz',[['hepsi','Hepsi'],...GRUP].map(g=>[g[0],g[1]+' '+(g[0]==='hepsi'?l.length:l.filter(x=>x.durum===g[0]).length)]),'hepsi')}<div class="ar-kartlar" data-ak>${kisiler('hepsi',m)}</div>
    ${bas('Akış')}${arkMi('ece',m)?gon(ece,'Dün 19.40','Sırt ve Kol',[['Süre','41 dk'],['Hareket','8'],['Toplam','3.240 kg']],R.sirt,14):''}${arkMi('mert',m)?gon(mert,'Bu sabah 07.40','Sahil koşusu',[['Mesafe','5,5 km'],['Süre','31 dk'],['Tempo','5:38']],R.kosucular,9):''}
    ${bas('Bugünün ortak karesi')}<div class="ak-birlik" data-ab>${kareIc()}</div><p class="aa-alt ar-alt">Dört arkadaş, dört kare. Gece yarısı kapanır.</p>
    ${bas('Haftanın sıralaması','git:siralama')}<div class="ak-kur">${sirala(m).map((x,i)=>d(x.id?'git:arkadas/'+x.id:'git:haftam','aa-fk',`<span class="aa-rz">${i+1}</span>${yz(x.ad,x.n+' gün')}`,`style="${bg(x.r)};height:${70+x.n*34}px"`)).join('')}</div><p class="aa-alt ar-alt">${siraYz(m)}</p>
    ${bas('Kim görsün?')}<div class="aa-liste">${d('gor','aa-satir',`${ik('fa-eye')}<span class="yazi"><b>Paylaştıkların</b><small data-gor>${gorYz(m)}</small></span>${fa('fa-chevron-right')}`)}</div></div>`;},
  kur(e){fBagla(e);},
  haller:[{ad:'Bugün kim çalışıyor',sonra:e=>{const k=q(e,'.aa-kay');k.scrollTop=q(e,'.ar-hero').offsetHeight-96;}},{ad:'Kim görsün?',sonra:e=>gorPen(e)},{ad:'Arkadaşlar, boş',p:'bos'},{ad:SEC+': Arkadaşlar',p:OTEKI},{ad:SEC+': kim görsün',p:OTEKI,sonra:e=>gorPen(e)}],
  ey:{...gorEy,alkis,suz:(e,b,s)=>{tek(b);q(e,'[data-ak]').innerHTML=kisiler(s,e._ark);},
    programa:(e,b,ad)=>{if(b.classList.contains('on')){b.classList.remove('on');bildir(e,`${ad} programından çıkarıldı.`);return;}e._pb=b;pen(e,{bas:ad,alt:'Hangi güne eklensin?',ic:liste([['7 Kasım Cumartesi','Boş gün'],['8 Kasım Pazar','Boş gün'],['11 Kasım Çarşamba','Boş gün']].map(x=>satir('gunSec:'+ad+'|'+x[0],ik('fa-calendar-day'),x[0],x[1])))});},
    gunSec:(e,b,a)=>{const [ad,g]=a.split('|'),z=e._pb;DF.kapat(e);z.classList.add('on');bildir(e,`${ad}, ${g} gününe eklendi.`,()=>z.classList.remove('on'),'tamam');}}
});
/* Geri dönünce liste, sayı ve düğmeler yenilenir */
DF.olay('don',e=>{const t=e&&e.tanim&&e.tanim.id;if(t==='arkadaslar'){const k=q(e,'.aa-kay'),s=k.scrollTop;k.innerHTML=DF.ekranlar.arkadaslar.ciz(e.p,e);fBagla(e);k.scrollTop=s;}else if(t==='arkadas-ekle')ekCiz(e);else if(t==='arkadas')arkCiz(e);else if(t==='arkadas-istekleri')isCiz(e);});

/* ───────── Arkadaş sayfası ───────── */
const GH=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
const haftaS=x=>`<div class="ar-hafta">${GH.map((g,i)=>{const v=HFT[x.id][i];return `<span class="${v===1?'ok':v?'bu':''}"><small>${g}</small><i>${v===1?fa('fa-check'):v===3?fa('fa-play'):GUN[i].n}</i></span>`;}).join('')}</div>`;
/* Arkadaş olmayana ne görünür: adı ve rozetleri. Takip modelinde takip ettiğin kişi antrenmanını takipçilere açtıysa o da görünür; saat ve salon hiçbir zaman. */
const ROZET={bora:[['İlk hafta','fa-medal'],['3 günlük seri','fa-fire']],defne:[['12 günlük seri','fa-fire'],['Sabahçı','fa-sun']],kerem:[['50 antrenman','fa-dumbbell'],['21 günlük seri','fa-fire'],['İlk program','fa-medal']],zeynep:[['7 günlük seri','fa-fire'],['İlk hafta','fa-medal']],arda:[['İlk 5 km','fa-person-running'],['İlk hafta','fa-medal']]};
const DISARI={istek:{yok:['Arkadaş değilsiniz','İsteğini onaylarsa antrenmanını, programını, saatini ve salonunu görürsün'],giden:['İsteğin yanıt bekliyor','Onaylarsa antrenmanını, programını, saatini ve salonunu görürsün'],gelen:['Sana istek gönderdi','Kabul edersen birbirinizin antrenmanını, saatini ve salonunu görürsünüz']},
  takip:{yok:['Takip etmiyorsun','Karşılıklı takip edince saatinizi ve salonunuzu görürsünüz'],takip:['Takip ediyorsun, o seni henüz takip etmiyor','Seni takip ederse arkadaş olursunuz; saatini ve salonunu o zaman görürsün'],takipci:['Seni takip ediyor','Sen de takip edersen arkadaş olursunuz; saatinizi ve salonunuzu görürsünüz']}};
function disIc(x,m){const a=ara_(x.id,m),y=DISARI[m][a],acik=m==='takip'&&a==='takip'&&x.acik,s=x.son.split(' · ');
  return hero(x.r,380,`<div class="ms-yz">${a==='takipci'||a==='gelen'?`<span class="ar-durum ar-bitti">${fa('fa-user-check')} ${a==='gelen'?'İstek gönderdi':'Seni takip ediyor'}</span>`:''}<h2>${x.ad}</h2><p>${kul(x)}</p></div>`)+`<div class="aa-ic">${bilgi(a==='yok'?'fa-lock':'fa-user-group',y[0],y[1])}
    ${bas('Ortak arkadaşlar')}${liste(ark(m).filter(k=>ort(x).includes(ilk(k))).map(k=>satir('git:arkadas/'+k.id,kf(k.r),k.ad,kul(k)))).replace('<div class="aa-liste"></div>','<p class="df-p">Ortak arkadaşınız yok.</p>')}
    ${bas('Rozetleri')}<div class="aa-uc ar-roz">${(ROZET[x.id]||[['İlk hafta','fa-medal']]).map(r=>`<div>${fa(r[1])}<b>${r[0]}</b></div>`).join('')}</div>
    ${acik?`${bas('Takipçileriyle paylaştıkları')}${liste([satir('git:'+pRota(x.program),kf(R.plaka),x.program,x.hafta),satir('',kf(x.r),s[1].split(',')[0],`${s[0]} · ${s[1].split(', ')[1]}`)])}`:''}</div>`;}
/* Arkadaşın süren challenge’ı; yalnız birlikte katıldıkların ve herkese açık olanlar */
const chArk=x=>({ece:1,mert:1})[x.id]?bas('Süren challenge’ı')+liste([satir('git:challenge-detay/30-gun',kf(R.merdiven),'30 Günde Hareket Alışkanlığı',x.id==='ece'?'12. gün · sen de katıldın':'9. gün · sen de katıldın')]):'';
function arkIc(x,m){if(!arkMi(x.id,m))return disIc(x,m);const ayni=x.program===PROGRAM,n=HFT[x.id].filter(v=>v===1).length,kat=al('ark-prog','')===x.program,sn=SONS[x.id]||[[x.son.split(' · ')[1].split(',')[0],x.son.split(' · ')[0],x.son.split(', ')[1],x.r]];
  return hero(x.r,440,`<div class="ms-yz">${durum(x)}<h2>${x.ad}</h2><p>${x.bugun}${x.salon?' · '+x.salon:''}</p></div>`)+`<div class="aa-ic">
    <div class="ar-uclu"><div><b>${x.seri}</b><small>gün seri</small></div><div><b>${n}</b><small>bu hafta antrenman</small></div><div><b>${x.program?'%'+x.yuzde:fa('fa-eye-slash')}</b><small>${x.program?'programı tamam':'programı gizli'}</small></div></div>
    ${bas('Programı')}${x.program?`<div class="aa-foto-kart ar-prog" style="${bg(PSLUG[x.program]==='ilk-10k'?R.kosu:PSLUG[x.program]==='evde-4-hafta'?R.yerde:R.plaka)}">${d('git:'+pRota(x.program),'ar-pa',`<b>${x.program}</b><small>${x.hafta} · %${x.yuzde} tamam</small>${cubuk(x.yuzde)}`)}${ayni?`<p>${fa('fa-user-group')} Sen de bu programdasın, 2. haftada</p>${btn('git:programlarim','Programını aç','cam')}`:kat?btn('git:'+pRota(x.program),'Katıldın, programı aç','cam','fa-check'):btn('katil:'+x.id,'Programına katıl','ana')}</div>`:bilgi('fa-eye-slash','Programını ve ilerlemesini paylaşmıyor',`${ilk(x)} açarsa burada görürsün`)}
    ${chArk(x)}${bas('Haftası')}${haftaS(x)}<div class="aa-liste" style="margin-top:12px">${satir('git:tezahurat/'+x.id,ik('fa-microphone'),'Tezahürat bırak',`5 saniyelik sesin ${ilk(x)} çalışırken çalar`)}</div>
    ${bas('Salonu')}${x.salon?`<div class="aa-liste">${satir('git:salon/kuvvet-atolyesi',kf(R.gym),x.salon,'Kadıköy · sana 1,2 km')}</div>`:bilgi('fa-location-dot','Salona kayıtlı değil',x.program==='Koşuya Hazırlık 12 Hafta'?'Dışarıda koşuyor':'Evde çalışıyor')}
    ${bas('Son antrenmanları')}${liste(sn.map(s=>satir('',kf(s[3]),s[0],`${s[1]} · ${s[2]}`)))}</div>`;}
const arkAlt=(x,m)=>arkMi(x.id,m)?alkisB(x,'btn',1)+btn('git:birlikte/'+x.id,'Birlikte çalış','ana','fa-user-group'):engel().includes(x.id)?btn('engelKaldir:'+x.id,'Engeli kaldır',''):(ara_(x.id,m)==='gelen'?btn('sil:'+x.id,'Sil',''):'')+ilDug(x.id,m,'',1);
const arkCiz=e=>{const x=e._x,m=e._ark,k=q(e,'.aa-kay'),s=k.scrollTop,a=q(e,'.df-altcubuk');k.innerHTML=arkIc(x,m);k.scrollTop=s;a.innerHTML=arkAlt(x,m);};
DF.ekran('arkadas',{ad:'Arkadaş',grup:'Arkadaşlar',sira:2,tur:'foto',koyu:1,iskelet:'profil',ornek:'ece',
  bos:{ik:'fa-user',bas:'Bu kişi bulunamadı',metin:'Hesabını kapatmış ya da adını değiştirmiş olabilir.',dugme:['Arkadaşlarına dön','arkadaslar']},
  sag:d('secenekler','',fa('fa-ellipsis'),'aria-label="Seçenekler"'),
  ciz(p,e){const x=e._x=kisi(mCoz(p,e))||ARKADAS[0];return {ic:arkIc(x,e._ark),alt:arkAlt(x,e._ark),ad:ilk(x)};},
  haller:[{ad:'Mert, koşu programında',p:'mert'},{ad:'Selin, şimdi çalışıyor',p:'selin'},{ad:'Can, programını paylaşmıyor',p:'can'},{ad:'Bora, henüz arkadaş değil',p:'bora'},{ad:SEC+': arkadaş',p:'ece/'+OTEKI},{ad:SEC+(OTEKI==='takip'?': seni takip ediyor':': sana istek gönderdi'),p:'bora/'+OTEKI},{ad:SEC+(OTEKI==='takip'?': takip ediliyor':': istek gönderildi'),p:'kerem/'+OTEKI}],
  ey:{alkis,
    katil:(e,b,id)=>{const x=kisi(id);sor(e,{ik:'fa-clipboard-list',bas:`${x.program} programına katıl?`,metin:`${PROGRAM} 2. haftada durur, istediğinde kaldığın yerden sürer.`,evet:'Katıl',tamam:()=>{koy('ark-prog',x.program);arkCiz(e);bildir(e,`${ilk(x)} ile aynı programdasın.`,()=>{koy('ark-prog','');arkCiz(e);},'tamam');}});},
    iliski:(e,b,id)=>iliski(e,id,()=>arkCiz(e)),takipciSil:(e,b,id)=>takipciCikar(e,id,()=>arkCiz(e)),
    sil:(e,b,id)=>{const g=anlik();cikarL('ark-gelen',gelen(),id);arkCiz(e);bildir(e,'İstek silindi. Ona haber gitmez.',()=>{g();arkCiz(e);});},
    secenekler:e=>{const x=e._x,m=e._ark,ar=arkMi(x.id,m),y=(k,i,t)=>d(k+':'+x.id,'aa-satir ar-yikici',`${ik(i)}<span class="yazi"><b>${t}</b></span>`);pen(e,{bas:x.ad,alt:kul(x),ic:`<div class="aa-liste">${ar?anahtar('sessiz:'+x.id,'Bildirimlerini sustur','Antrenmanını bitirince haber gelmez',al('ark-sessiz-'+x.id,false),ik('fa-bell-slash')):''}${ar?y('iliski','fa-user-minus',m==='takip'?'Takibi bırak':'Arkadaşlıktan çıkar'):''}${m==='takip'&&takipci().includes(x.id)?y('takipciSil','fa-user-xmark','Takipçilerimden çıkar'):''}${engel().includes(x.id)?'':y('engelle','fa-ban','Engelle')}${satir('git:destek-yeni',ik('fa-flag'),'Şikâyet et')}</div>`});},
    sessiz:(e,b,id)=>{const on=b.classList.toggle('on');b.setAttribute('aria-checked',on);koy('ark-sessiz-'+id,on);},
    engelle:(e,b,id)=>{const x=kisi(id),g=anlik();sor(e,{ik:'fa-ban',bas:`${x.ad} engellensin mi?`,metin:e._ark==='takip'?'Seni bulamaz, takip edemez. Birbirinizi takibiniz de biter.':'Seni bulamaz, istek gönderemez. Arkadaşlığınız da biter.',evet:'Engelle',yikici:1,tamam:()=>{koyL('ark-engel',[...engel(),id]);arkCiz(e);bildir(e,`${ilk(x)} engellendi.`,()=>{g();arkCiz(e);});}});},
    engelKaldir:(e,b,id)=>{cikarL('ark-engel',engel(),id);arkCiz(e);bildir(e,'Engel kaldırıldı.',null,'tamam');}}
});

/* ───────── Arkadaş ekle (takip modelinde: Kişi bul) ───────── */
const ekSatir=(e,x,alt)=>`<div class="aa-satir ar-ekle">${d('git:arkadas/'+x.id,'ar-kim',`${kf(x.r)}<span class="yazi"><b>${x.ad}</b><small>${alt||kul(x)}</small></span>`)}<span class="ar-dug" data-k="${x.id}">${ilDug(x.id,e._ark,'sm')}</span></div>`;
const ekCiz=e=>{e.querySelectorAll('[data-k]').forEach(s=>s.innerHTML=ilDug(s.dataset.k,e._ark,'sm'));const n=q(e,'[data-n]'),t=e._ark==='takip',s=t?yeniT():gelen().length;if(n)n.textContent=t?s?`${s} kişiyi sen takip etmiyorsun`:'Hepsini takip ediyorsun':s?`${s} kişi seni bekliyor`:'Bekleyen istek yok';};
const BAG='dadafit.com.tr/davet/denizaydin';
/* Üyenin gerçek QR kodu (içeriği: dadafit:@denizaydin) */
const QR='<svg class="ar-qr" viewBox="0 0 27 27" role="img" aria-label="QR kodun" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h27v27H0z"/><path d="M1 1h7v1h-7zM10 1h1v1h-1zM14 1h1v1h-1zM17 1h1v1h-1zM19 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM11 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM25 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h2v1h-2zM13 3h1v1h-1zM15 3h3v1h-3zM19 3h1v1h-1zM21 3h3v1h-3zM25 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h3v1h-3zM14 4h3v1h-3zM19 4h1v1h-1zM21 4h3v1h-3zM25 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h4v1h-4zM14 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM21 5h3v1h-3zM25 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM11 6h7v1h-7zM19 6h1v1h-1zM25 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h7v1h-7zM9 8h1v1h-1zM11 8h1v1h-1zM16 8h1v1h-1zM1 9h1v1h-1zM3 9h5v1h-5zM17 9h1v1h-1zM19 9h5v1h-5zM1 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM11 10h1v1h-1zM14 10h1v1h-1zM17 10h1v1h-1zM20 10h1v1h-1zM3 11h1v1h-1zM5 11h3v1h-3zM12 11h1v1h-1zM14 11h6v1h-6zM22 11h1v1h-1zM24 11h2v1h-2zM1 12h1v1h-1zM5 12h2v1h-2zM9 12h2v1h-2zM12 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM19 12h1v1h-1zM24 12h2v1h-2zM4 13h4v1h-4zM9 13h5v1h-5zM15 13h2v1h-2zM18 13h2v1h-2zM22 13h2v1h-2zM25 13h1v1h-1zM1 14h1v1h-1zM3 14h2v1h-2zM8 14h3v1h-3zM17 14h1v1h-1zM20 14h1v1h-1zM22 14h1v1h-1zM1 15h1v1h-1zM3 15h1v1h-1zM5 15h4v1h-4zM10 15h4v1h-4zM16 15h1v1h-1zM18 15h2v1h-2zM21 15h1v1h-1zM24 15h2v1h-2zM1 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM18 16h2v1h-2zM21 16h1v1h-1zM25 16h1v1h-1zM1 17h1v1h-1zM5 17h3v1h-3zM11 17h2v1h-2zM17 17h9v1h-9zM9 18h3v1h-3zM13 18h3v1h-3zM17 18h1v1h-1zM21 18h1v1h-1zM1 19h7v1h-7zM10 19h2v1h-2zM14 19h2v1h-2zM17 19h1v1h-1zM19 19h1v1h-1zM21 19h5v1h-5zM1 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM11 20h1v1h-1zM13 20h2v1h-2zM17 20h1v1h-1zM21 20h1v1h-1zM24 20h1v1h-1zM1 21h1v1h-1zM3 21h3v1h-3zM7 21h1v1h-1zM9 21h3v1h-3zM13 21h1v1h-1zM15 21h9v1h-9zM25 21h1v1h-1zM1 22h1v1h-1zM3 22h3v1h-3zM7 22h1v1h-1zM9 22h2v1h-2zM18 22h8v1h-8zM1 23h1v1h-1zM3 23h3v1h-3zM7 23h1v1h-1zM9 23h2v1h-2zM12 23h2v1h-2zM16 23h2v1h-2zM25 23h1v1h-1zM1 24h1v1h-1zM7 24h1v1h-1zM12 24h1v1h-1zM15 24h4v1h-4zM25 24h1v1h-1zM1 25h7v1h-7zM9 25h1v1h-1zM12 25h1v1h-1zM20 25h1v1h-1zM23 25h3v1h-3z"/></svg>';
const kopyala=async t=>{try{await navigator.clipboard.writeText(t);return true;}catch(h){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();const s=document.execCommand('copy');a.remove();return s;}};
DF.ekran('arkadas-ekle',{ad:'Arkadaş ekle',grup:'Arkadaşlar',sira:3,tur:'alt',iskelet:'satir',
  bos:{ik:'fa-user-plus',bas:'Öneri yok',metin:'Kullanıcı adıyla ara ya da davet gönder.',dugme:['Davet gönder','davet']},
  ciz(p,e){mCoz(p,e);const t=e._ark==='takip';return {ad:EKLE(e._ark),ic:`<div class="aa-ic">
    ${girdi({ad:'kisi',etiket:'Kullanıcı adı ya da ad',ik:'fa-magnifying-glass',ipucu:'@kullaniciadi',ek:'autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"'})}
    <div data-sonuc></div><div data-oneri>
    <div class="aa-uc ar-yol">${d('qr','',`${fa('fa-qrcode')}<b>QR kodum</b>`)}${d('baglanti','',`${fa('fa-link')}<b>Davet et</b>`)}${d('rehber','',`${fa('fa-address-book')}<b>Rehberim</b>`)}</div>
    ${t?bilgi('fa-arrows-left-right','Karşılıklı takip edince arkadaş olursunuz','Tek taraflı takipte yalnız adını ve rozetlerini görürsün'):bilgi('fa-user-check','İsteğin kabul edilince arkadaş olursunuz','Programını, salonunu ve saatini o zaman görürsün')}
    <div class="aa-liste ar-ist">${d('git:arkadas-istekleri'+(t?'/takipci':''),'aa-satir',`${ik(t?'fa-user-check':'fa-envelope')}<span class="yazi"><b>${t?'Seni takip edenler':'Gelen istekler'}</b><small data-n></small></span>${fa('fa-chevron-right')}`)}</div>
    ${bas('Tanıyor olabilirsin')}<div class="aa-liste">${['kerem','zeynep','bora'].map(kisi).filter(x=>!engel().includes(x.id)).map(x=>ekSatir(e,x,ort(x))).join('')}</div></div></div>`};},
  kur(e){ekCiz(e);const g=q(e,'input[name=kisi]');g.addEventListener('input',()=>{const s=ara(g.value),l=s.length<2?[]:kisiler_().filter(x=>ara(x.ad).includes(s)||kul(x).includes(s));q(e,'[data-oneri]').hidden=s.length>1;
      q(e,'[data-sonuc]').innerHTML=s.length<2?'':l.length?bas(`${l.length} kişi bulundu`)+`<div class="aa-liste">${l.map(x=>ekSatir(e,x)).join('')}</div>`:bosH('fa-magnifying-glass','Bu adla kimse yok','Kullanıcı adını arkadaşından iste ya da ona davet gönder.',btn('baglanti','Davet gönder','ana','fa-link'));});},
  haller:[{ad:'Arama sonucu',sonra:e=>{const g=q(e,'input[name=kisi]');g.value='er';g.dispatchEvent(new Event('input'));}},{ad:'QR kodum',sonra:e=>DF.ekranlar['arkadas-ekle'].ey.qr(e)},{ad:'Rehberden bul, izin',sonra:e=>DF.ekranlar['arkadas-ekle'].ey.rehber(e)},{ad:SEC+': '+(OTEKI==='takip'?'kişi bul':'arkadaş ekle'),p:OTEKI}],
  ey:{iliski:(e,b,id)=>iliski(e,id,()=>ekCiz(e)),
    qr:e=>pen(e,{bas:'QR kodum',alt:e._ark==='takip'?'Okutan kişi seni takip eder':'Arkadaşın okutsun, istek sana gelsin',ic:`<div class="ar-qk">${QR}<b>${UYE.ad}</b><small>@denizaydin</small></div>`,dug:btn('tara','Kod tara','','fa-camera')+btn('baglanti','Bağlantı paylaş','ana','fa-link')}),
    baglanti:e=>pen(e,{bas:'Davet bağlantın',alt:e._ark==='takip'?'Açan kişi seni takip eder':'Açan kişi sana istek gönderir',ic:`<div class="ar-bag">${fa('fa-link')}<span>${BAG}</span></div>`,dug:btn('kopya','Kopyala','','fa-copy')+btn('paylas','Paylaş','ana','fa-share-nodes')}),
    kopya:async e=>{const o=await kopyala('https://'+BAG);DF.kapat(e);bildir(e,o?'Bağlantın kopyalandı.':'Kopyalanamadı, bağlantıya basılı tut.',null,o?'tamam':'hata');},
    paylas:async e=>{if(!navigator.share){DF.ekranlar['arkadas-ekle'].ey.kopya(e);return;}try{await navigator.share({title:'Dada Fit',text:'Dada Fit’te birlikte çalışalım.',url:'https://'+BAG});DF.kapat(e);}catch(h){if(h.name!=='AbortError')DF.ekranlar['arkadas-ekle'].ey.kopya(e);}},
    tara:async e=>{const x=pen(e,{bas:'Kod tara',alt:'Arkadaşının QR kodunu çerçeveye getir',ic:'<div class="ar-tara"><video playsinline muted></video><i></i><p data-t>Kamera açılıyor</p></div>'}),v=q(x,'video'),t=q(x,'[data-t]');let a;
      try{a=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});}catch(h){t.innerHTML='Kameraya izin verilmedi.<br>Telefonunun ayarlarından açabilirsin.';return;}
      v.srcObject=a;v.play();t.textContent='';const o='BarcodeDetector' in window?new BarcodeDetector({formats:['qr_code']}):null,s=setInterval(async()=>{if(!v.isConnected){clearInterval(s);a.getTracks().forEach(z=>z.stop());return;}
        if(o){try{const k=(await o.detect(v))[0];if(k&&k.rawValue.startsWith('dadafit:')){const z=HAVUZ.concat(ARKADAS).find(y=>kul(y)===k.rawValue.slice(8));DF.kapat(e);bildir(e,z?`${z.ad} bulundu.`:k.rawValue==='dadafit:@denizaydin'?'Bu senin kodun.':'Bu kod tanınmadı.');}}catch(h){}}},500);},
    rehber:e=>pen(e,{bas:'Rehberinden bul',alt:'',ic:bilgi('fa-address-book','Numaralar yalnız eşleştirmek için okunur','Saklanmaz, kimseye mesaj gitmez')+bilgi('fa-user-check','Dada Fit kullananlar listelenir',e._ark==='takip'?'Kimi takip edeceğini sen seçersin':'İsteği yine sen gönderirsin'),dug:btn('kapat','Şimdi değil','')+btn('rehberAc','İzin ver','ana')}),
    rehberAc:e=>{pen(e,{bas:'Rehberindeki arkadaşların',alt:'2 kişi Dada Fit kullanıyor',ic:`<div class="aa-liste">${['zeynep','arda'].map(kisi).map(x=>ekSatir(e,x,'Rehberinde var')).join('')}</div>`,dug:btn('kapat','Tamam','ana')});}}
});

/* ───────── İstekler ───────── */
const isGelen=x=>`<article class="ar-istek">${d('git:arkadas/'+x.id,'ar-kim',`${kf(x.r)}<span class="yazi"><b>${x.ad}</b><small>${ort(x)}</small></span>`)}${ikili(btn('sil:'+x.id,'Sil','sm'),btn('iliski:'+x.id,'Kabul et','sm ana'))}</article>`;
const isSatir=(x,alt,dug)=>`<div class="aa-satir ar-ekle">${d('git:arkadas/'+x.id,'ar-kim',`${kf(x.r)}<span class="yazi"><b>${x.ad}</b><small>${alt}</small></span>`)}<span class="ar-dug">${dug}</span></div>`;
/* Seni takip edip senin takip etmediğin kişi: çıkar ya da sen de takip et */
const isTakipci=x=>`<article class="ar-istek">${d('git:arkadas/'+x.id,'ar-kim',`${kf(x.r)}<span class="yazi"><b>${x.ad}</b><small>${ort(x)}</small></span>`)}${ikili(btn('takipciSil:'+x.id,'Çıkar','sm'),ilDug(x.id,'takip','sm'))}</article>`;
const isSay=n=>n?` (${n})`:'';
const isIc={istek:(e,b)=>{const g=b?[]:gelen(),y=b?[]:giden();return seg('isSek',[['gelen','Gelen'+isSay(g.length)],['giden','Gönderilen'+isSay(y.length)]],e._t)+
  (e._t==='gelen'?g.length?`<div class="ar-istekler">${g.map(kisi).map(isGelen).join('')}</div>`:bosH('fa-envelope-open','Bekleyen istek yok','Yeni istek gelince bildirim alırsın.',btn('git:arkadas-ekle','Arkadaş ekle','ana','fa-user-plus'))
   :y.length?`<div class="aa-liste" style="margin-top:12px">${y.map(kisi).map(x=>isSatir(x,'İstek gönderildi, yanıt bekleniyor',btn('iliski:'+x.id,'Geri al','sm'))).join('')}</div>`:bosH('fa-paper-plane','Gönderdiğin istek yok','Arkadaşını kullanıcı adıyla ya da QR kodla bul.',btn('git:arkadas-ekle','Arkadaş ekle','ana','fa-user-plus')));},
 takip:(e,b)=>{const t=b?[]:takip(),c=b?[]:takipci(),a=t.filter(x=>c.includes(x)),yeni=c.filter(x=>!t.includes(x)),k=btn('git:arkadas-ekle','Kişi bul','ana','fa-user-plus');return seg('isSek',[['arkadas','Arkadaş'+isSay(a.length)],['takipci','Takipçi'+isSay(c.length)],['takip','Takip'+isSay(t.length)]],e._t)+
  (e._t==='arkadas'?a.length?`<div class="aa-liste" style="margin-top:12px">${a.map(kisi).map(x=>isSatir(x,'Karşılıklı takip',ilDug(x.id,'takip','sm'))).join('')}</div>`:bosH('fa-user-group','Henüz arkadaşın yok','Karşılıklı takip ettiğin kişiler burada görünür.',k)
  :e._t==='takipci'?c.length?`${yeni.length?bas('Sen takip etmiyorsun')+`<div class="ar-istekler">${yeni.map(kisi).map(isTakipci).join('')}</div>`:''}${a.length?bas('Karşılıklı')+`<div class="aa-liste">${a.map(kisi).map(x=>isSatir(x,'Arkadaşın',btn('takipciSil:'+x.id,'Çıkar','sm'))).join('')}</div>`:''}`:bosH('fa-user-check','Henüz takipçin yok','QR kodunu ya da bağlantını paylaş.',k)
  :t.length?`<div class="aa-liste" style="margin-top:12px">${t.map(kisi).map(x=>isSatir(x,c.includes(x.id)?'Seni takip ediyor':'Seni takip etmiyor',ilDug(x.id,'takip','sm'))).join('')}</div>`:bosH('fa-user-plus','Kimseyi takip etmiyorsun','Tanıdıklarını bul ve takip et.',k));}};
const isCiz=e=>{q(e,'[data-is]').innerHTML=isIc[e._ark](e,e._bos);};
const IST={istek:{gonderilen:'giden'},takip:{arkadas:'arkadas',takipci:'takipci',takip:'takip',gonderilen:'takip'}};
DF.ekran('arkadas-istekleri',{ad:'İstekler',grup:'Arkadaşlar',sira:4,tur:'alt',iskelet:'satir',
  bos:{ik:'fa-envelope-open',bas:'Bekleyen istek yok',metin:'Yeni istek gelince bildirim alırsın.',dugme:['Arkadaş ekle','arkadas-ekle']},
  /* /takip hem sekme hem model adı olabilir: takip modelindeyken sekmedir */
  ciz(p,e){const l=(p||'').split('/'),o=e.tel&&DF.ust1(e.tel),onc=(o&&o._ark)||MODEL,s=p==='takip'&&onc==='takip'?'takip':mCoz(p,e);e._ark=e._ark||onc;e._bos=l.includes('bos');e._t=IST[e._ark][s]||(e._ark==='takip'?'takipci':'gelen');return {ad:e._ark==='takip'?'Arkadaş ve takip':'İstekler',ic:'<div class="aa-ic" data-is></div>'};},
  kur:e=>isCiz(e),
  haller:[{ad:MODEL==='istek'?'Gönderilen istekler':'Takip ettiklerin',p:'gonderilen'},{ad:'İstekler, boş',p:'bos'},...(OTEKI==='takip'?[{ad:SEC+': seni takip edenler',p:'takipci/takip'},{ad:SEC+': takip ettiklerin',p:'takip/takip'},{ad:SEC+': boş',p:'bos/takip'}]:[{ad:SEC+': gelen istekler',p:'gelen/istek'},{ad:SEC+': gönderilen istekler',p:'gonderilen/istek'}])],
  ey:{isSek:(e,b,s)=>{e._t=s;isCiz(e);},iliski:(e,b,id)=>iliski(e,id,()=>isCiz(e)),takipciSil:(e,b,id)=>takipciCikar(e,id,()=>isCiz(e)),
    sil:(e,b,id)=>{const g=anlik();cikarL('ark-gelen',gelen(),id);isCiz(e);bildir(e,'İstek silindi. Ona haber gitmez.',()=>{g();isCiz(e);});}}
});

/* ───────── Birlikte: aynı saatte başlama ve hatırlatma ───────── */
const BSAAT=['18.30','19.00','19.30','20.00','20.30'];
const BGUN=[['6 Kasım','Bugün',6],['7 Kasım','Yarın',7],['8 Kasım','Pazar',8]], bYeni=x=>({id:x.id,gun:x.durum==='planli'?'6 Kasım':'7 Kasım',saat:x.durum==='planli'&&BSAAT.includes(x.saat)?x.saat:'19.30',yer:x.salon?'salon':'ayri'});
const bPlan=(s,x,a)=>s.gun!=='6 Kasım'?'O gün planında antrenman yok, boşsun.':x.durum!=='planli'?'Senin planın 19.30.':x.saat==='19.30'?'İkinizin de planı 19.30.':`${eIn(a)} planı ${x.saat}, seninki 19.30.`;
function bCiz(e){const s=e._s_,x=kisi(s.id)||ARKADAS[0],a=ilk(x),k=q(e,'.aa-kay'),t=k.scrollTop,ayni=!!x.salon,l=ark(e._ark).length?ark(e._ark):ARKADAS;
  k.innerHTML=`<div class="aa-hero ak-hero ar-bh"><div class="yari" style="${bg(R.omuz)}"></div><div class="yari iki" style="${bg(x.r)}"></div><span class="golge"></span><div class="ak-yz"><small>${BGUN.find(g=>g[0]===s.gun)[1]} · sen ve ${a}</small><h2>${saatte(s.saat)} birlikte</h2>${s.gitti?`<span class="ar-durum ar-plan">${fa('fa-paper-plane')} ${eIn(a)} yanıtı bekleniyor</span>`:`<small>${s.gun==='6 Kasım'?B.siradaki+' · 32 dk':s.gun+' · boş günün'}</small>`}</div></div><div class="aa-ic">
    ${s.gitti?`${liste([satir('takvim',ik('fa-calendar-plus'),'Takvimine ekle',`${s.gun} ${s.saat}, 32 dk`),satir('git:antrenman',ik('fa-dumbbell'),'Antrenmanını aç','6 hareket hazır'),satir('duzelt',ik('fa-pen'),'Saati değiştir',`${eE(a)} yeniden haber gider`)])}`
    :`${bas('Kiminle?')}<div class="aa-yatay">${l.map(y=>fk('bKim:'+y.id,y.r,ilk(y),y.durum==='planli'?y.saat:DURUM[y.durum][0],'width:112px;height:150px').replace('class="aa-fk"',`class="aa-fk sec${y.id===x.id?' on':''}" aria-pressed="${y.id===x.id}"`)).join('')}</div>
    ${bas('Ne zaman?')}${seg('bGun',BGUN,s.gun)}<div style="height:8px"></div>${cipler('bSaat',BSAAT.map(y=>[y,y]),s.saat)}<p class="aa-alt ar-alt">${bPlan(s,x,a)}</p>
    ${bas('Nerede?')}${seg('bYer',[['ayri','Herkes yerinde'],['salon','Aynı salonda']],s.yer)}${s.yer==='salon'?`<div class="aa-liste ar-yer">${satir('git:salon/kuvvet-atolyesi',kf(R.gym),'Kuvvet Atölyesi',ayni?`${a} ${eDe(a)} buraya kayıtlı`:`${a} kayıtlı değil, misafir gelebilir`)}</div>`:''}`}
    ${bas('Hatırlatma')}<div class="aa-liste">${anahtar('bHat','Başlamadan haber ver',s.hat?`${s.dk} dakika önce, ikinize de`:'Kapalı',s.hat,ik('fa-bell'))}</div>${s.hat?`<div style="margin-top:8px">${seg('bDk',[10,15,30].map(y=>[y,y+' dk']),s.dk)}</div>`:''}</div>`;
  k.scrollTop=t;q(e,'.df-altcubuk').innerHTML=s.gitti?btn('vazgec','Vazgeç','')+btn('git:tam-ekran/seans','Antrenmana geç','ana','fa-play'):btn('haber',`${eE(a)} haber ver`,'ana','fa-paper-plane');}
const bKoy=e=>{if(!e._sabit)koy('birlikte',e._s_.gitti?e._s_:null);};
DF.ekran('birlikte',{ad:'Birlikte çalış',grup:'Arkadaşlar',sira:5,tur:'foto',koyu:1,iskelet:'detay',ornek:'ece',
  bos:{ik:'fa-user-group',bas:'Birlikte çalışacak arkadaşın yok',metin:'Önce bir arkadaş ekle.',dugme:['Arkadaş ekle','arkadas-ekle']},
  ciz(p,e){e._id=mCoz(p,e);return {ic:'',alt:' '};},
  kur(e){const [id,h]=e._id.split('/'),x=ark(e._ark).find(y=>y.id===id)||ark(e._ark).find(y=>y.durum==='planli')||ARKADAS[0],k=al('birlikte',null);e._sabit=h==='gitti';
    e._s_=k&&k.id===x.id&&k.gun&&!e._sabit?k:{...bYeni(x),hat:true,dk:15,gitti:h==='gitti'};bCiz(e);},
  haller:[{ad:'Birlikte, haber gitti',p:'ece/gitti'}],
  ey:{bKim:(e,b,id)=>{const x=kisi(id);Object.assign(e._s_,bYeni(x));const y=q(e,'.aa-yatay').scrollLeft;bCiz(e);q(e,'.aa-yatay').scrollLeft=y;},
    bSaat:(e,b,s)=>{e._s_.saat=s;bCiz(e);},bGun:(e,b,s)=>{e._s_.gun=s;bCiz(e);},bYer:(e,b,s)=>{e._s_.yer=s;bCiz(e);},bDk:(e,b,s)=>{e._s_.dk=+s;bKoy(e);bCiz(e);},bHat:e=>{e._s_.hat=!e._s_.hat;bKoy(e);bCiz(e);},
    haber:e=>{e._s_.gitti=true;bKoy(e);q(e,'.aa-kay').scrollTop=0;bCiz(e);bildir(e,`${eE(ilk(kisi(e._s_.id)))} haber gitti.`,()=>{e._s_.gitti=false;bKoy(e);bCiz(e);},'tamam');},
    duzelt:e=>{e._s_.gitti=false;bKoy(e);bCiz(e);},
    vazgec:e=>{const a=ilk(kisi(e._s_.id));sor(e,{ik:'fa-user-group',bas:'Birlikte çalışmaktan vazgeç?',metin:`${eE(a)} haber gider. Kendi antrenmanın 19.30’da durur.`,evet:'Vazgeç',hayir:'Kalsın',yikici:1,tamam:()=>{e._s_.gitti=false;bKoy(e);bCiz(e);bildir(e,'Planınız kaldırıldı.');}});},
    takvim:e=>{const s=e._s_,[h,m]=s.saat.split('.').map(Number),i=n=>String(n).padStart(2,'0'),b=h*60+m+32,z=(H,M)=>`202611${i(BGUN.find(g=>g[0]===s.gun)[2])}T${i(H)}${i(M)}00`,t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dada Fit//TR','BEGIN:VEVENT','UID:birlikte-20261106@dadafit','DTSTAMP:20261106T171000','DTSTART:'+z(h,m),'DTEND:'+z(Math.floor(b/60),b%60),`SUMMARY:${B.siradaki}, ${ilk(kisi(s.id))} ile`,...(s.yer==='salon'?['LOCATION:Kuvvet Atölyesi']:[]),...(s.hat?['BEGIN:VALARM',`TRIGGER:-PT${s.dk}M`,'ACTION:DISPLAY','DESCRIPTION:Antrenman başlıyor','END:VALARM']:[]),'END:VEVENT','END:VCALENDAR'].join('\r\n'),a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='birlikte-antrenman.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);bildir(e,'Takvim dosyası hazır.',null,'tamam');}}
});
})();
