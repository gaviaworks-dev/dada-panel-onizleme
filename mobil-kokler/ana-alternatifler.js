/* Fit ana sayfa alternatifleri: 10 tam ekran, hepsi kaydırılır ve her düğmesi çalışır.
   Renk, yazı, alt çubuk ve kart dili kok.css'ten gelir. Var olan ekranlar (salonlar, antrenörler,
   egzersiz paneli, anatomi, müzik, menü) kok.js'in bastığı hâliyle kopyalanıp açılır; burada yeniden çizilmez. */
(function(){
const M=window.DADA_MARKA.fit, B=M.bugun;
const fa=(n,ek)=>`<i class="fa-solid ${n}" ${ek||''} aria-hidden="true"></i>`;
const F=(id,ek)=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop${ek?'&'+ek:''}`;
const R={gym:F('1534438327276-14e5300c3a48'),pilates:F('1518611012118-696072aa579a'),havuz:F('1530549387789-4c1017266635'),
  nefes:F('1506126613408-eca07ce68773'),halter:F('1517836357463-d25dfeac3438'),esneme:F('1544367567-0f2fcb009e0b'),grup:F('1518310383802-640c2de311b2'),
  merdiven:F('1538805060514-97d9cc17730c'),barfiks:F('1541534741688-6078c6bfb5c5'),core:F('1571019613454-1cb2f99b2d8b'),kosu:F('1476480862126-209bfaa8edc8'),
  yuruyus:F('1487956382158-bb926046304a'),mat:F('1552196563-55cd4e45efb3'),squat:F('1574680096145-d05b474e2155'),dambil:F('1581009146145-b5ef050c2e1e'),
  halat:F('1599058917212-d750089bc07e'),sinav:F('1571019614242-c5c5dee9f50b'),yol:F('1502224562085-639556652f33'),
  plank:F('1566241142559-40e1dab266c6'),kurek:F('1532384748853-8f54a8f476e2'),yerSinav:F('1598971639058-fab3c3109a00'),yerBacak:F('1434608519344-49d77a699e1d'),kettlebell:F('1567013127542-490d757e51fc'),tutus:F('1517344884509-a0c97ec11bcc'),
  sirt:F('1434682881908-b43d0467b798'),sirtErkek:F('1603287681836-b174ce5074c2'),omuz:F('1526506118085-60ce8714f8c5'),yorgun:F('1605296867304-46d5465a13f1'),mekik:F('1594381898411-846e7d193883'),plaka:F('1517963628607-235ccdd5476c'),ikili:F('1544216717-3bbf52512659'),
  salonSb:F('1571902943202-507ec2618e8f'),yerde:F('1599901860904-17e6ed7083a0'),sirtUzan:F('1591258370814-01609b341790'),antrenor:F('1571019614242-c5c5dee9f50b'),cikis:F('1461896836934-ffe607ba8211'),kosucu:F('1571008887538-b36bb32f4571'),kosucular:F('1552674605-db6ffd4facb5'),
  sahilSabah:F('1545205597-3d9d02c29597'),patika:F('1486218119243-13883505764c'),kahvalti:F('1517673400267-0251440c45dc'),tabak:F('1490645935967-10de6ba17061'),kase:F('1546069901-ba9599a7e63c'),gece:F('1605296867304-46d5465a13f1'),portre:F('1502823403499-6ccfcf4fb453'),
  ormanUzun:F('1534787238916-9ba6764efd4f','h=1500'),patikaUzun:F('1486218119243-13883505764c','h=1100')};
const bg=u=>`background-image:url('${u}')`;
const vars=`--m:${M.renk};--m-koyu:${M.koyu};--m-derin:${M.derin};--m-tint:${M.tint};--m-cizgi:${M.cizgi};--logo:url('${M.logo}')`;
/* d(eylem, sınıf, içerik, ek): basılabilir her şey buradan geçer. */
const d=(e,c,ic,ek)=>`<button type="button" class="${c||''}" data-e="${e}" ${ek||''}>${ic}</button>`;
const bas=(t,e,et,id)=>`<div class="aa-bas"><h3 class="bas"${id?oz(id):''}>${t}</h3>${e?d(e,'',`${et} ${fa('fa-chevron-right')}`):''}</div>`;
const satir=(e,sol,b,s,sag)=>d(e,'aa-satir',`${sol}<span class="yazi"><b>${b}</b><small>${s}</small></span>${sag===undefined?fa('fa-chevron-right'):sag}`);
const ik=n=>`<span class="aa-ik">${fa(n)}</span>`;
const kf=u=>`<span class="aa-kf" style="${bg(u)}"></span>`;
const av=h=>`<span class="avatar">${h}</span>`;
const cubuk=y=>`<div class="aa-cubuk"><i style="width:${y}%"></i></div>`;
const ac=(a,k)=>`<span class="k">${a}</span><span class="a">${k}</span>`;
const ikAc=(a,k)=>`<span class="k">${fa(a)}</span><span class="a">${fa(k)}</span>`;

/* ───────── Görsel parçalar ─────────
   fk: fotoğraf kart (yazı fotoğrafın üstünde). gk2: içinde ikinci düğme olan fotoğraf kart. oz: karşılığı eksik özelliği işaretler. */
const KR=window.AA_KARS||{}, MD=window.AA_MOD||[], ISTER={ekran:'Yeni ekran',veri:'Yeni veri','ekran+veri':'Yeni ekran ve veri'};
const oz=id=>{const k=KR[id];return !k||k.sonuc==='var'?'':` data-ozd="${k.sonuc}" data-ozt="${ISTER[k.ister]||'Eksik'}"`;};
const yz=(b,s)=>`<span class="yz"><b>${b}</b>${s?`<small>${s}</small>`:''}</span>`;
const fk=(e,u,b,s,st,id,ek)=>d(e,'aa-fk',`${ek||''}${yz(b,s)}`,`style="${bg(u)};${st||''}"${id?oz(id):''}`);
const gk2=(e,u,b,s,st,dg,id)=>`<div class="aa-fk" style="${bg(u)};${st||''}"${id?oz(id):''}>${d(e,'ac','',`aria-label="${b}"`)}${yz(b,s)}${dg}</div>`;
const yat=ic=>`<div class="aa-yatay">${ic}</div>`, cift=ic=>`<div class="aa-cift">${ic}</div>`;
const HR={'goblet-squat':R.squat,plank:R.plank,'dambil-kurek':R.kurek,sinav:R.yerSinav,hamle:R.merdiven,'dead-bug':R.yerBacak,'kettlebell-swing':R.kettlebell,kopru:R.core,'bant-cekme':R.tutus,'bant-yana-acma':R.sirt,'dambil-biceps':R.dambil,'dambil-omuz-press':R.omuz,bench:R.gym};
/* ───────── Ortak veri (kok-veri.js ile aynı kişi, seri, program) ───────── */
const GUN=[
  {g:'Pzt',t:'2 Kasım',n:2,ad:'Alt Vücut Kuvvet',dk:34,h:6,ok:1,r:R.squat},
  {g:'Sal',t:'3 Kasım',n:3,ad:'Core ve Denge',dk:24,h:5,ok:1,r:R.core},
  {g:'Çar',t:'4 Kasım',n:4},
  {g:'Per',t:'5 Kasım',n:5,ad:'Kalça ve Arka Bacak',dk:30,h:5,ok:1,r:R.halter},
  {g:'Cum',t:'6 Kasım',n:6,ad:B.siradaki,dk:32,h:6,bugun:1,r:R.dambil},
  {g:'Cmt',t:'7 Kasım',n:7},
  {g:'Paz',t:'8 Kasım',n:8}];
const SONRA=[['Pzt','9 Kasım','Alt Vücut Kuvvet','36 dk · 6 hareket',R.squat],['Sal','10 Kasım','Core ve Denge','25 dk · 5 hareket',R.core],['Per','12 Kasım','Kalça ve Arka Bacak','32 dk · 5 hareket',R.halter],['Cum','13 Kasım','Üst Vücut Kuvvet','34 dk · 6 hareket',R.dambil]];
const SEANS=[['dambil-kurek','Dambıl Kürek Çekme','3 × 12','16 kg'],['bench','Dumbbell bench press','4 × 10','18 kg'],['dambil-omuz-press','Dambıl Omuz Press','3 × 10','12 kg'],['bant-cekme','Bant Çekme','3 × 15','Orta bant'],['dambil-biceps','Dambıl Biceps Curl','3 × 12','10 kg'],['sinav','Şınav','2 × 10','Vücut ağırlığı']];
const PROGRAM='12 Hafta Güç Temeli';
const gunTas=(e,i,on)=>GUN.map((g,n)=>d(`${e}:${n}`,'aa-gun'+(on===n?' on':''),`<span>${g.g}</span>${fa(g.bugun?'fa-play':g.ok?'fa-check':'fa-moon')}<b>${g.n}</b>`,`style="${g.r?bg(g.r):''}" aria-label="${g.g} ${g.t}, ${g.ad||'dinlenme'}"`)).join('');
/* Salon ve antrenörler kok-veri.js'ten okunur; ad, puan, semt, fiyat ve saat listelerle hep aynı kalır. Yalnız uzaklık ve boş saat burada. */
const SEK=[['1,2 km',['18.30','19.30','20.30']],['1,9 km',['18.00','19.15']],['14 km',['Yarın 07.30','Yarın 18.00']],['9 km',['Yarın 10.00','Yarın 19.00']],['Ankara',['Yarın 08.00','Yarın 18.30']],['İzmir',['Yarın 09.00','Yarın 20.00']]];
const SALON=M.liste1.kart.slice(0,6).map((k,i)=>({r:k[0],b:k[1][0]+k[1].slice(1).toLocaleLowerCase('tr'),...k[2],km:SEK[i][0],saat:SEK[i][1]}));
const ANT=[M.liste2.kisi,...(M.liste2.diger||[])];
const V=()=>window.ANATOMI_VERI||{kaslar:{},hareketler:{}};
const sade=s=>(s||'').replace(/\s*\([^)]*\)/g,'');
const H=()=>V().hareketler;

function harita(yon,yog,sec){let s=(window.FIT_GOVDE||{})['erkek-'+yon]||'';
  s=s.replace(/<\?xml[^>]*\?>/,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<title[\s\S]*?<\/title>/g,'').replace(/<desc[\s\S]*?<\/desc>/g,'').replace(/\s(id|aria-labelledby|role|tabindex)="[^"]*"/g,'');
  return s.replace(/<path class="an-bolge"([^>]*?)data-kas="([^"]+)"/g,(t,a,k)=>`<path class="an-bolge ${yog&&yog[k]?'y'+yog[k]:''} ${sec===k?'secili':''}"${a}data-kas="${k}"`);}

/* ───────── Çerçeve ───────── */
const ust=(acik,ek)=>`<div class="aa-ust ${acik?'acik':''}"><span class="wm" style="height:22px;width:${Math.round(22*M.oran)}px"></span><span class="bosluk"></span>${ek||''}
  ${d('panel:bildirim','',`${fa('fa-bell')}<span class="say">3</span>`,'aria-label="Bildirimler, 3 yeni"')}${d('git:menu-uye','',fa('fa-bars'),'aria-label="Menü"')}</div>`;
const nav=()=>`<div class="altnav">${d('tepe','sec',fa('fa-house')+'Bugün')}${d('panel:hareketler','',fa('fa-person-running')+'Hareketler')}${d('panel:seans','',`<span class="fab">${fa('fa-play')}</span>Başla`)}${d('panel:programlarim','',fa('fa-clipboard-list')+'Programlarım')}${d('panel:profil','',fa('fa-user')+'Profil')}</div>`;
function ekran(a){const c=a.ciz();return `<div class="tel aa-tel"><div class="ekran aa ${a.s}" data-aa="${a.no}" style="${vars}">
  <div class="durum ${c.koyu?'acik':''}">17:10<span class="sag">${fa('fa-signal')}${fa('fa-wifi')}${fa('fa-battery-full')}</span></div>
  <div class="aa-kay">${a.no===7?c.ic:c.ic.replace(/<\/div>\s*$/,()=>kesfet(a.no)+'</div>')}</div>${c.ust||ust(!c.koyu)}${c.ek||''}${nav()}<div class="ev ${c.evAcik?'acik':''}"></div></div></div>`;}

/* ───────── Alt panel, bildirim, var olan ekran ───────── */
const kapat=e=>e.querySelectorAll('.aa-perde,.aa-pen').forEach(x=>x.remove());
function pen(e,p){kapat(e);e.insertAdjacentHTML('beforeend',`<div class="aa-perde" data-e="kapat"></div><section class="aa-pen" role="dialog" aria-label="${p.bas}"><header><div><h3>${p.bas}</h3>${p.alt?`<small>${p.alt}</small>`:''}</div>${d('kapat','kapa',fa('fa-xmark'),'aria-label="Kapat"')}</header><div class="govde">${p.ic}</div></section>`);}
function bildir(e,t,geri){const x=e.querySelector('.aa-bildir');if(x)x.remove();
  e.insertAdjacentHTML('beforeend',`<div class="aa-bildir" role="status"><span>${t}</span>${geri?d('geri','','Geri al'):''}</div>`);
  const b=e.querySelector('.aa-bildir');e._geri=geri;clearTimeout(e._z);e._z=setTimeout(()=>b.remove(),3600);}
function git(e,k){const kay=document.querySelector(`#aaDepo [data-kok="${k}"] .ekran`);if(!kay)return;const t=e.closest('.aa-tel');
  kapat(e);const y=kay.cloneNode(true);y.classList.add('aa-kopya');y.dataset.kopya=k;y.querySelectorAll('.sponsor-k').forEach(x=>x.remove());y.querySelectorAll('.mz-liste .sp').forEach(x=>x.closest('.mz-liste').remove());t.appendChild(y);y.classList.remove('kaydi');const ky=y.querySelector('.kay');if(ky)ky.addEventListener('scroll',()=>y.classList.toggle('kaydi',ky.scrollTop>188),{passive:true});
  y.querySelectorAll('.fa-arrow-left,.fa-xmark,.fa-chevron-down,.ck-satir,.ck-kisa>div,.ls-kart>*,.uz-kart,.alt-cubuk .btn.ana').forEach(n=>(n.closest('.kare,.kapat')||n).classList.add('tikla'));}
const PLAN_MENU={'Programlarım':'programlarim','Programlar':'programlar','Etkinlikler':'etkinlik','Challengelarım':'challenge','Challenge':'challenge','İlerlemem':'ilerleme','Enerji Defterim':'enerji','Hareket':'hareketler'};
function kopyaTik(y,h){const e=[...y.parentNode.querySelectorAll('.aa')].pop(),k=y.dataset.kopya;
  if(h.closest('.fa-arrow-left,.fa-xmark,.ck-perde')||(h.closest('.kare,.kapat')&&h.closest('.kare,.kapat').querySelector('.fa-arrow-left,.fa-xmark,.fa-chevron-down'))){y.remove();return;}
  const s=h.closest('.ck-satir,.ck-kisa>div');
  if(s){const t=s.textContent.trim();if(t==='Spor Salonları')git(e,'liste1');else if(t==='Antrenörler')git(e,'liste2');else if(t==='Ana Sayfa'){}else if(PLAN_MENU[t])panel(e,PLAN_MENU[t]);else return;y.remove();return;}
  if(h.closest('.ck-profil')){y.remove();panel(e,'profil');return;}
  if(k==='liste1'&&h.closest('.ls-kart>*')){const L=[...y.querySelectorAll('.ls-kart>*')],i=L.indexOf(h.closest('.ls-kart>*'));if(!i)git(e,'detay1');else if(SALON[i]){y.remove();panel(e,'salon',i);}return;}
  if(k==='liste2'&&h.closest('.uz-kart')){const i=[...y.querySelectorAll('.uz-kart')].indexOf(h.closest('.uz-kart'));if(!i)git(e,'detay2');else{y.remove();panel(e,'antrenor',i);}return;}
  if(k==='fit-egzersiz'&&h.closest('.alt-cubuk .btn.ana')){const n=[...y.querySelectorAll('.set-tablo .sr:not(.bitti)')][1];
    if(n){n.classList.add('bitti');n.querySelector('.ok').innerHTML=fa('fa-check');}else{y.remove();bildir(e,'Dumbbell bench press bitti. Sıradaki: Dambıl Omuz Press.');}}}

/* ───────── Keşfet: Fit sitesindeki bütün modüller, sitedeki ad, sıra ve ikonla ───────── */
const soru=(b,l)=>`${bas(b)}<div class="serit">${l.map((x,i)=>d('tek','cip '+(i?'':'on'),x)).join('')}</div>`;
const duz=x=>`<div class="aa-satir">${kf(x[2])}<span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span></div>`;
const siraya=x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${d('ekle:'+x[0],'btn sm',ac('Sıraya al',fa('fa-check')+' Sırada'),'style="flex:0 0 112px"')}</div>`;
const KF={'Egzersizler':R.mekik,'Antrenman Oluşturucu':R.kettlebell,'Hareket Rehberi':R.kurek,'Hareket Sözlüğü':R.tutus,'Anatomi':R.sirtErkek,'Tüm Programlar':R.plaka,'Programını Bul':R.yerSinav,'Fit Testleri':R.plank,'Dönem Programları':R.mat,'Challenge':R.merdiven,'Etkinlikler':R.cikis,'Antrenörler':R.antrenor,'Spor Salonları':R.gym,'Rotalar':R.yol,'Şehir Ligi':R.kosucular,'Enerji Köprüsü':R.kase,'Enerji Defterim':R.tabak,'Rozetlerim ve puan':R.sinav};
/* 7 ve 8'de aynı ekranda zaten düğmesi olan modüller burada tekrar edilmez. */
const KDIS={7:['Challenge','Antrenörler','Spor Salonları'],8:['Egzersizler','Anatomi','Challenge','Antrenörler','Spor Salonları','Rotalar']};
const kesfet=no=>`<div class="kesfet">${bas('Keşfet')}<div class="aa-uc">${MD.filter(m=>KF[m.ad]&&!(KDIS[no]||[]).includes(m.ad)).map(m=>d(m.git[0],'aa-fk',`<span class="kes-ik">${fa(m.ikon)}</span>${yz(m.ad)}`,`style="${bg(KF[m.ad])};height:116px"`)).join('')}</div></div>`;

/* ───────── Antrenör kartları ─────────
   antKart: yana kayan dar kart, Gastro ana sayfasındaki şef kartının düzeni. antGenis: Antrenörler, Diyetisyenler ve Şefler listesindeki kartın aynısı (kok.js kisiKart). */
const antAc=i=>i?'panel:antrenor:'+i:'git:detay2';
const antDg=(a,i,c)=>a.secili?d(antAc(i),c+' secili',`${fa('fa-check')} ${a.secili}`):d(antAc(i),c+' ana',`${fa(a.ana[0])} ${a.ana[1]}`);
const antKart=(a,i)=>`<div class="ant-kart">${d(antAc(i),'ac','',`aria-label="${a.ad} profili"`)}<span class="avatar">${a.harf}</span><b>${a.ad} ${fa('fa-circle-check')}</b><small>${a.unvan.split(' · ')[0]}</small><span class="musait">${fa('fa-calendar')} ${a.musait}</span>${antDg(a,i,'btn sm')}</div>`;
const antGenis=(a,i,id)=>`<div class="uz-kart"${id?oz(id):''}><div class="uz-ust"><span class="avatar">${a.harf}</span><div class="uz-ad"><b><span>${a.ad}</span> ${fa('fa-circle-check')}</b><small>${a.unvan}</small></div><div class="fiyat"><b>${a.fiyat}</b><small>${a.fiyatAlt}</small></div></div><div class="uz-etiket">${a.etiket.map(x=>`<span class="etiket">${x}</span>`).join('')}</div><div class="uz-meta"><span>${fa('fa-location-dot')}${a.konum}</span><span class="esner">${fa('fa-video')}${a.gorusme}</span><span class="musait">${fa('fa-calendar')} ${a.musait}</span></div><div class="uz-dugme">${d(antAc(i),'btn sm','Profil')}${antDg(a,i,'btn sm')}</div></div>`;

/* ───────── Panellerin içeriği ───────── */
const hSatir=s=>{const x=H()[s];return x?satir('panel:hareket:'+s,kf(HR[s]||R.gym),sade(x.ad),`${x.alt} · ${x.ekipman}`):'';};
const P={
  bildirim:()=>({bas:'Bildirimler',alt:'3 yeni',ic:`<div class="aa-liste">${satir('panel:seans',ik('fa-dumbbell'),'Antrenmanın 19.30’da','Üst Vücut Kuvvet · 32 dk')}${satir('panel:arkadas',av('E'),'Ece Arslan da 19.30’da çalışıyor','Bacak günü')}${satir('panel:ilerleme',ik('fa-fire-flame-curved'),'12 gün oldu, serin sürüyor','Dinlenme günlerin de sayılır')}</div>`}),
  seans:()=>({bas:B.siradaki,alt:'Bugün 19.30 · 32 dk · 6 hareket',ic:`<div class="aa-liste">${SEANS.map((h,i)=>h[0]==='bench'?satir('git:fx-egz-detay',kf(HR.bench),h[1],`${h[2]} · ${h[3]}`):satir('panel:hareket:'+h[0],kf(HR[h[0]]),h[1],`${h[2]} · ${h[3]}`)).join('')}</div>
    <div class="aa-ikili" style="margin-top:16px">${d('git:fx-muzik','btn',fa('fa-music')+' Müzik')}${d('git:fit-egzersiz','btn ana',fa('fa-play')+' Başla')}</div>`}),
  hareketler:()=>({bas:'Egzersizler',alt:'1.240 hareket · 18 kas grubu',ic:`<div class="serit">${[['','Tümü'],['Üst','Üst vücut'],['Alt','Alt vücut'],['Core','Core'],['Ekipmansız','Ekipmansız']].map((x,i)=>d('hsuz:'+x[0],'cip '+(i?'':'on'),x[1])).join('')}</div><div class="aa-liste" data-hl>${hListe('')}</div>
    ${d('git:fit-anatomi','btn',fa('fa-person-rays')+' Anatomi’den seç','style="width:100%;margin-top:14px"')}`}),
  hareket:s=>{const x=H()[s];const kas=Object.entries(V().kaslar).filter(k=>(k[1].hareketler||[]).includes(s));const y={};kas.forEach((k,i)=>y[k[0]]=i<2?3:2);
    return {bas:sade(x.ad),alt:`${x.alt} · ${x.sure.replace('~','yaklaşık ')}`,ic:`<div class="vh-sahne" style="margin:0 0 12px"><figure>${harita('on',y)}Ön</figure><figure>${harita('arka',y)}Arka</figure></div>
    <div class="aa-liste"><div class="aa-satir">${ik('fa-toolbox')}<span class="yazi"><b>${x.ekipman}</b><small>Ekipman</small></span></div><div class="aa-satir">${ik('fa-person-rays')}<span class="yazi"><b>${kas.slice(0,3).map(k=>sade(k[1].ad)).join(', ')}</b><small>Çalışan kaslar</small></span></div></div>
    ${d('ekle:'+sade(x.ad),'btn ana',ac(fa('fa-plus')+' Bugünkü antrenmana ekle',fa('fa-check')+' Eklendi'),'style="width:100%;margin-top:14px"')}`};},
  programlarim:()=>({bas:'Programlarım',alt:'1 etkin program',ic:`<div class="aa-kart mavi"><b style="font-size:18px">${PROGRAM}</b><span class="aa-alt" style="margin:4px 0 12px">2. hafta · 48 antrenmanın 7’si bitti</span>${cubuk(14.6)}</div>
    <div class="aa-liste" style="margin-top:8px">${SONRA.slice(0,3).map(x=>`<div class="aa-satir">${kf(x[4])}<span class="yazi"><b>${x[2]}</b><small>${x[0]} ${x[1]} · ${x[3]}</small></span></div>`).join('')}</div>
    ${bas('Sırada ne var?')}${[['8 Hafta Mobilite Planı','Haftada 4 kısa seans · ekipmansız'],['4 Hafta Ev Antrenmanı','Haftada 3 gün · 25 dk']].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${d('ekle:'+x[0],'btn sm',ac('Sıraya al',fa('fa-check')+' Sırada'),'style="flex:0 0 112px"')}</div>`).join('')}`}),
  profil:()=>({bas:'Deniz Aydın',alt:'12 günlük seri · 840 puan',ic:`<div class="aa-liste">${satir('panel:ilerleme',ik('fa-chart-line'),'İlerlemem','Bu hafta 4 antrenmanın 3’ü bitti')}${satir('panel:challenge',ik('fa-trophy'),'Challengelarım','30 Günde Hareket Alışkanlığı')}${satir('panel:enerji',ik('fa-fire-flame-simple'),'Enerji Defterim','Bugün 1.120 kcal')}${satir('git:menu-uye',ik('fa-bars'),'Tüm menü','Antrenörler, Spor Salonları, Hesabım')}</div>`}),
  ilerleme:()=>({bas:'İlerlemem',alt:'Son 2 hafta',ic:`<div class="aa-ikili">${[['7','antrenman'],['200 dk','toplam süre'],['12','gün seri']].map(x=>`<div class="aa-kart gri" style="flex:1"><b style="font-size:21px">${x[0]}</b><span class="aa-alt">${x[1]}</span></div>`).join('')}</div>
    ${[['Bu hafta','88 / 120 dk',73],['Geçen hafta','112 / 112 dk',100]].map(x=>`<div style="margin-top:20px"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${x[0]}</b><span>${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}
    <p style="margin-top:20px;line-height:1.5;color:var(--slate)">Bugünkü 32 dakikayla haftayı tamamlıyorsun.</p>`}),
  challenge:()=>({bas:'30 Günde Hareket Alışkanlığı',alt:'12. gün · her gün en az 10 dakika',ic:`<div class="hp-ay" style="grid-template-columns:repeat(10,1fr)">${Array.from({length:30},(_,i)=>`<i class="${i<11?'bitti':i===11?'bugun':''}">${i+1}</i>`).join('')}</div><p style="margin:14px 0;line-height:1.5;color:var(--slate)">Bugünkü antrenman 12. günü de tamamlar. 18 gün kaldı.</p>${d('panel:seans','btn ana','Bugünkü antrenmanı aç','style="width:100%"')}`}),
  enerji:()=>({bas:'Enerji Defterim',alt:'Bugün alınan 1.120 kcal · harcanan 210 kcal',ic:`<div class="aa-liste">${[['fa-mug-saucer','Kahvaltı','08.20 · menemen, peynir','420'],['fa-bowl-food','Öğle','13.00 · tavuklu salata','380'],['fa-apple-whole','Ara öğün','16.15 · yoğurt, meyve','320']].map(x=>`<div class="aa-satir">${ik(x[0])}<span class="yazi"><b>${x[1]}</b><small>${x[2]}</small></span><span>${x[3]} kcal</span></div>`).join('')}</div>`}),
  hazirlik:()=>({bas:'Hazırlığın 78 / 100',alt:'Bugün antrenman için iyi',ic:`${[['Uyku','7 sa 10 dk',86],['Kas toparlanması','Üst vücut hazır',92],['Son 7 günün yükü','Dengeli',74],['Dinlenme nabzı','58 · her zamanki gibi',70]].map(x=>`<div style="margin-bottom:18px"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${x[0]}</b><span style="color:var(--slate)">${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}
    <p style="line-height:1.5;color:var(--slate)">En düşük pay dünkü bacak antrenmanından. Bugünkü seans üst vücut olduğu için planın değişmedi.</p>`}),
  arkadas:()=>({bas:'Ece Arslan',alt:'Bugün 19.30 · bacak günü',ic:`<div class="aa-liste"><div class="aa-satir">${ik('fa-calendar-check')}<span class="yazi"><b>Bu hafta 2 antrenman</b><small>Hedefi 3</small></span></div><div class="aa-satir">${ik('fa-dumbbell')}<span class="yazi"><b>Son antrenman: Sırt ve Kol</b><small>Dün · 41 dk · 8 hareket</small></span></div></div>${d('ekle:Ece ile aynı saat','btn ana',ac('Aynı saatte başlayalım',fa('fa-check')+' Ece’ye haber verildi'),'style="width:100%;margin-top:14px"')}`}),
  mert:()=>({bas:'Mert',alt:'Bu sabah koştu',ic:`<div class="ak-res" style="${bg(R.yol)}"></div><div class="ak-olc"><span>Mesafe<b>5,5 km</b></span><span>Süre<b>31 dk</b></span><span>Tempo<b>5:38</b></span></div><p style="color:var(--slate);line-height:1.5">Caddebostan Sahil Parkuru, gidiş dönüş.</p>`}),
  /* Sitedeki modüllerin panelleri: içerik canlıdaki Fit sayfalarından (20 Aralık 2026) */
  olusturucu:()=>({bas:'Antrenman Oluşturucu',alt:'Birkaç seçimle gün gün plan',ic:`${soru('Hedefin',['Güçlenmek','Esnemek','Dayanıklılık'])}${soru('Seviyen',['Başlangıç','Orta','İleri'])}${soru('Ekipmanın',['Ekipmansız','Dambıl','Salon'])}${soru('Haftada kaç gün?',['3','4','5','6'])}${d('panel:plan','btn ana','Planı oluştur','style="width:100%;margin-top:22px"')}`}),
  plan:()=>({bas:'Planın hazır',alt:'Haftada 3 gün',ic:`<div class="aa-liste">${[['Gün 1 · Üst Vücut A','İtiş ağırlıklı · 5 hareket · 30 dk',R.dambil],['Gün 2 · Alt Vücut A','Bacak ağırlıklı · 5 hareket · 30 dk',R.squat],['Gün 3 · Tüm Vücut','Core ağırlıklı · 6 hareket · 35 dk',R.core]].map(duz).join('')}</div>${d('kaydet:Plan Programlarım’a eklendi','btn ana','Programlarıma ekle','style="width:100%;margin-top:16px"')}`}),
  rehber:()=>({bas:'Hareket Rehberi',alt:'8 kategori · 40+ konu',ic:`<div class="aa-liste">${[['Yeni Başlayanlar İçin Hareket','5 konu · ilk 7 gün, evde başlangıç',R.mat],['Doğru Form Rehberi','6 konu · sık yapılan hatalar',R.kurek],['Süreye Göre Hareketler','6 konu · 5 ile 30 dakika arası',R.yerSinav],['Hedefe Göre Hareket','6 konu · güç, esneklik, kondisyon',R.kettlebell],['Bölgeye Göre Egzersizler','6 konu · karın, bacak, sırt, kol',R.sirt],['Masa Başı Hareketleri','6 konu · boyun, omuz ve bel',R.sirtUzan],['Isınma, Soğuma ve Esneme','6 konu · sabah ve akşam esnemesi',R.esneme]].map(duz).join('')}${satir('panel:sozluk',kf(R.plaka),'Hareket Sözlüğü','254 terim')}</div>`}),
  sozluk:()=>({bas:'Hareket Sözlüğü',alt:'254 terim · 10 kategori',ic:`<div class="aa-liste">${[['Adım uzunluğu','Stride length · koşu ve dayanıklılık'],['Aerobik','Aerobic · kondisyon ve fizyoloji'],['Ağırlık kemeri','Lifting belt · ekipman'],['Ağırlık plakası','Weight plate · ekipman'],['Aktif toparlanma','Active recovery · beslenme ve toparlanma'],['Algılanan zorluk ölçeği','RPE · hareket ve teknik'],['Antrenman günlüğü','Training log · antrenman kültürü']].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span></div>`).join('')}</div>`}),
  programlar:()=>({bas:'Tüm Programlar',alt:'Hedef, süre ve seviyeye göre',ic:`${[['8 Haftalık Güç Temeli','Haftada 3 gün · dambıl'],['Yeni Başlayan 4 Hafta','Haftada 3 gün · ekipmansız'],['Evde HIIT','4 hafta · ekipmansız'],['Duruş ve bel sağlığı','4 hafta · haftada 4 gün'],['50 yaş üstü: güç ve denge','6 hafta · haftada 3 gün']].map(siraya).join('')}${d('panel:programbul','btn',fa('fa-wand-magic-sparkles')+' Programını Bul','style="width:100%;margin-top:16px"')}`}),
  programbul:()=>({bas:'Programını Bul',alt:'Birkaç soru, sana uygun üç program',ic:`${soru('Amacın ne?',['Güçlenmek','Esnemek','Dayanıklılık','Hareket alışkanlığı'])}${soru('Kendini nerede görüyorsun?',['Yeni başlayan','Ara verdim','Düzenli','İleri'])}${soru('Nerede çalışacaksın?',['Evde','Salonda'])}${d('panel:programsonuc','btn ana','Programları göster','style="width:100%;margin-top:22px"')}`}),
  programsonuc:()=>({bas:'Sana uygun üç program',alt:'Hepsi öneridir, karar senin',ic:[['8 Haftalık Güç Temeli','Haftada 3 gün · dambıl'],['Yeni Başlayan 4 Hafta','Haftada 3 gün · ekipmansız'],['Evde HIIT','4 hafta · ekipmansız']].map(siraya).join('')}),
  testler:()=>({bas:'Fit Testleri',alt:'7 kısa değerlendirme',ic:[['Başlangıç Seviyesi Testi','10 dk · mat ve sandalye'],['Mobilite Değerlendirmesi','8 dk · mat ve duvar'],['Denge Değerlendirmesi','7 dk · tutunacak bir yer'],['Temel Kuvvet Değerlendirmesi','10 dk · mat ve duvar'],['Dayanıklılık Değerlendirmesi','12 dk · yürüyüş alanı'],['Masa Başı Yaşam Değerlendirmesi','Günlük yaşam'],['Hareket Alışkanlığı Testi','Günlük yaşam']].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${d('ekle:'+x[0],'btn sm',ac('Bugüne ekle',fa('fa-check')+' Eklendi'),'style="flex:0 0 118px"')}</div>`).join('')}),
  donem:()=>({bas:'Dönem Programları',alt:'Takvime göre dört dönem',ic:`<div class="aa-liste">${[['Kış','Açık · 1 Aralık – 28 Şubat',R.mat],['Ramazan','Yaklaşıyor · antrenman iftar sonrasına göre',R.nefes],['Bayram Sonrası','Arşiv · üç haftalık nazik dönüş',R.yuruyus],['Yaz','Arşiv · 1 Haziran – 31 Ağustos',R.sahilSabah]].map(duz).join('')}</div>${d('ekle:Kış Programı','btn ana',ac('Kış Programı’nı sıraya al',fa('fa-check')+' Sırada'),'style="width:100%;margin-top:16px"')}`}),
  etkinlik:()=>({bas:'Etkinlikler',alt:'21 yaklaşan etkinlik · 17 şehir',ic:[['Antalya Ultra Maratonu 2026','27 Aralık 2026 · Antalya'],['Adana Kurtuluş Yarı Maratonu 2027','10 Ocak 2027 · Adana'],['Grand Prix Antalya 2027','13 Şubat 2027 · Antalya']].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${d('ekle:'+x[0]+' hatırlatması','btn sm',ac('Hatırlat',fa('fa-check')+' Kuruldu'),'style="flex:0 0 112px"')}</div>`).join('')}),
  rotalar:()=>({bas:'Rotalar',alt:'30 rota · 21 şehir',ic:`<div class="aa-liste">${satir('panel:rota',kf(R.yol),'Caddebostan Sahil Parkuru','Koşu · 5,5 km · kolay')}${[['Belgrad Ormanı Neşet Suyu Parkuru','Koşu · 6,5 km · kolay',R.patika],['Likya Yolu','Doğa yürüyüşü · 540 km · zor',R.yuruyus]].map(duz).join('')}</div>`}),
  sehir:()=>({bas:'Şehir Ligi',alt:'Bu hafta, kişi başı dakikaya göre',ic:`<div class="aa-liste">${['İzmir','Eskişehir','Ankara','İstanbul','Antalya'].map((x,i)=>`<div class="aa-satir">${av(i+1)}<span class="yazi"><b>${x}</b><small>${x==='İstanbul'?'Senin şehrin':'Bu haftanın '+(i+1)+'. şehri'}</small></span></div>`).join('')}</div><p style="margin:14px 0;line-height:1.5;color:var(--slate)">Kalabalık şehir değil, hareket eden şehir öne geçer.</p>${d('panel:seans','btn ana','Bugünkü antrenmanı aç','style="width:100%"')}`}),
  kopru:()=>({bas:'Enerji Köprüsü',alt:'Yediğini hareketle dengele',ic:`<div class="aa-ikili">${[['2.227','günlük ihtiyaç'],['1.120','yediğin'],['210','harcadığın']].map(x=>`<div class="aa-kart gri" style="flex:1"><b style="font-size:21px">${x[0]}</b><span class="aa-alt">${x[1]}</span></div>`).join('')}</div><p style="margin:16px 0;line-height:1.5;color:var(--slate)">Antrenman günlük bütçeni büyütür, yemek harcar. Değerler kcal.</p>${d('panel:enerji','btn ana','Enerji Defterim’i aç','style="width:100%"')}`}),
  rozet:()=>({bas:'Rozetlerim ve puan',alt:'840 puan · 12 gün seri',ic:`<div class="aa-liste">${satir('panel:challenge',ik('fa-trophy'),'30 Günde Hareket Alışkanlığı','Bitirince 250 puan')}${satir('panel:ilerleme',ik('fa-fire-flame-curved'),'12 gün seri','Bu hafta 3 / 4 antrenman')}</div>`}),
  rota:()=>({bas:'Caddebostan Sahil Parkuru',alt:'Rotalar · koşu ve yürüyüş',ic:`<div class="ak-res" style="${bg(R.yol)}"></div><div class="aa-liste"><div class="aa-satir">${ik('fa-route')}<span class="yazi"><b>Dalyan – Bostancı</b><small>5,5 km · tartan zemin · kolay</small></span></div></div>${d('ekle:Caddebostan Sahil Parkuru','btn ana',ac(fa('fa-plus')+' Bugüne ekle',fa('fa-check')+' Eklendi'),'style="width:100%;margin-top:14px"')}`}),
  ara:()=>({bas:'Ara',alt:'Egzersizler, Antrenörler, Spor Salonları',ic:`<input type="search" class="aa-giris" data-ara placeholder="Örneğin: squat, pilates, Kadıköy" aria-label="Ara"><div class="aa-liste" data-al>${aListe('')}</div>`}),
  salon:i=>{const s=SALON[i];return {bas:s.ad,alt:`${s.b} · ${s.yer} · ${s.km}`,ic:`<div class="ak-res" style="${bg(s.r)}"></div><div class="aa-liste"><div class="aa-satir">${ik('fa-star')}<span class="yazi"><b>${s.puan} puan</b><small>Üyelik ${s.ek}</small></span></div><div class="aa-satir">${ik('fa-clock')}<span class="yazi"><b>${s.acik?'Şu an açık':'Şu an kapalı'}</b><small>Boş saat: ${s.saat.join(', ')}</small></span></div></div>${d('ekle:'+s.ad,'btn ana',ac(fa('fa-heart')+' Favorilere ekle',fa('fa-check')+' Favorilerinde'),'style="width:100%;margin-top:14px"')}`};},
  antrenor:i=>{const a=ANT[i];return {bas:a.ad,alt:a.unvan,ic:`<div class="serit">${a.etiket.map(x=>`<span class="etiket">${x}</span>`).join('')}</div><div class="aa-liste"><div class="aa-satir">${ik('fa-calendar')}<span class="yazi"><b>${a.musait}</b><small>İlk boş saat</small></span><span>${a.fiyat} / ${a.fiyatAlt}</span></div><div class="aa-satir">${ik('fa-location-dot')}<span class="yazi"><b>${a.konum}</b><small>${a.gorusme}</small></span></div></div>${d('ekle:'+a.ad+', '+a.musait,'btn ana',ac('Saati ayır',fa('fa-check')+' Saat ayrıldı'),'style="width:100%;margin-top:14px"')}`};},
  gun:i=>{const g=GUN[i];return g.ad?{bas:g.ad,alt:`${g.g} ${g.t} · ${g.dk} dk · ${g.h} hareket`,ic:`<div class="ak-res" style="${bg(g.r)}"></div>${g.ok?`<p style="line-height:1.5">Bu antrenmanı bitirdin. ${g.dk} dakika haftalık toplamına eklendi.</p>`:d('panel:seans','btn ana','Hareketleri gör','style="width:100%"')}`}
    :{bas:'Dinlenme günü',alt:`${g.g} ${g.t}`,ic:`<p style="line-height:1.5;margin-bottom:14px">Dinlenme günü serini bozmaz. İstersen hafif bir şey ekle.</p>${['10 dk yürüyüş','8 dk esneme'].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x}</b><small>Düşük yoğunluk</small></span>${d('ekle:'+x,'btn sm',ac('Ekle',fa('fa-check')+' Eklendi'),'style="flex:0 0 112px"')}</div>`).join('')}`};},
  sonra:i=>{const x=SONRA[i];return {bas:x[2],alt:`${x[0]} ${x[1]} · ${x[3]}`,ic:`<div class="ak-res" style="${bg(x[4])}"></div><div class="aa-liste">${(i==3?['dambil-kurek','dambil-omuz-press','sinav']:i==1?['plank','dead-bug','kopru']:i==0?['goblet-squat','hamle','kopru']:['kettlebell-swing','kopru','hamle']).map(hSatir).join('')}</div>`};},
  ayar:()=>({bas:'Programı düzenle',alt:PROGRAM,ic:`${bas('Antrenman günlerin').replace('aa-bas"','aa-bas" style="margin-top:0"')}<div class="serit">${GUN.map(g=>d('cipac','cip '+(g.ad?'on':''),g.g)).join('')}</div>${bas('Antrenman saatin')}<div class="serit">${['07.00','12.30','18.00','19.30','21.00'].map(x=>d('tek','cip '+(x==='19.30'?'on':''),x)).join('')}</div>${d('kaydet:Program günlerin kaydedildi','btn ana','Kaydet','style="width:100%;margin-top:22px"')}`})
};
function hListe(q){return Object.keys(H()).filter(s=>!q||(H()[s].alt+' '+H()[s].ekipman).includes(q)).slice(0,8).map(hSatir).join('');}
function aListe(q){q=q.toLocaleLowerCase('tr');const v=t=>t.toLocaleLowerCase('tr').includes(q);
  const l=[...Object.keys(H()).filter(s=>v(H()[s].ad+H()[s].alt)).map(hSatir),...SALON.map((s,i)=>[s,i]).filter(x=>v(x[0].ad+x[0].b+' salon '+x[0].yer)).map(([s,i])=>satir(i?'panel:salon:'+i:'git:detay1',kf(s.r),s.ad,`${s.b} · ${s.yer} · ${s.km}`)),...ANT.map((a,i)=>[a,i]).filter(x=>v(x[0].ad+' '+x[0].unvan+' '+x[0].konum)).map(x=>antSatir(...x))];
  return l.slice(0,7).join('')||'<p style="padding:20px 0;line-height:1.5">Sonuç yok. Kas grubu, branş ya da ekipman yazmayı dene.</p>';}
const antSatir=(a,i)=>satir(i?'panel:antrenor:'+i:'git:detay2',av(a.harf),a.ad,`${a.unvan.split(' ')[0]} · ${a.konum} · ${a.musait.toLocaleLowerCase('tr')}`);
function panel(e,k,a){pen(e,P[k](a));}

/* ───────── Ortak eylemler ───────── */
const EK={'Ece ile aynı saat':['Ece’ye haber verildi: 19.30’da birlikte.','Davetin geri alındı.'],'Ece’ye hatırlat':['Ece’ye hatırlatma gönderildi.','Hatırlatma geri alındı.']};
const EY={
  panel:(e,b,a)=>{const [k,...r]=a.split(':');panel(e,k,r.join(':')||undefined);},
  git:(e,b,a)=>git(e,a), kapat:e=>kapat(e),
  geri:e=>{const g=e._geri;const x=e.querySelector('.aa-bildir');if(x)x.remove();if(g)g();},
  tepe:e=>{e.querySelector('.aa-kay').scrollTo({top:0,behavior:'smooth'});bildir(e,'Bugün ekranının başındasın.');},
  hsuz:(e,b,a)=>{tek(b);e.querySelector('[data-hl]').innerHTML=hListe(a);},
  ekle:(e,b,a)=>{const on=b.classList.toggle('on'),o=EK[a]||(a.endsWith(' için alkış')?[a.replace(' için alkış','')+' alkışını gördü.','Alkışını geri aldın.']:[`${a}: eklendi.`,`${a}: çıkarıldı.`]);bildir(e,o[on?0:1]);},
  cipac:(e,b)=>b.classList.toggle('on'), tek:(e,b)=>tek(b),
  kaydet:(e,b,a)=>{kapat(e);bildir(e,a+'.');},
  kaydir:(e,b,a)=>e.querySelector(a).scrollIntoView({behavior:'smooth',block:'start'})
};
function tek(b){b.parentNode.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});}
const q=(e,s)=>e.querySelector(s);

/* ═════════ 1 · HAFTA PANOSU ═════════ */
const hpFoto=i=>`<div class="foto" style="${bg(GUN[i].r||R.nefes)}"></div>${i===4?`<video class="hp-video" src="../fit-ortak/video/dadafit-hero.mp4" autoplay muted loop playsinline aria-hidden="true"></video>`:''}`;
function hpKart(i,kisa){const g=GUN[i];kisa=kisa||{};
  if(!g.ad)return `<small>${g.g} ${g.t}</small><h2>${{Çar:'Çarşamba',Cmt:'Cumartesi',Paz:'Pazar'}[g.g]} dinlenme</h2><p>Kasların bu gün toparlanır. Serin dinlenirken de sürer.</p><div class="aa-ikili">${d('ekle:10 dk yürüyüş','btn cam',ac('10 dk yürüyüş ekle',fa('fa-check')+' Eklendi'))}</div>`;
  return `<small>${g.ok?`${g.g} ${g.t} · bitti`:`Bugün ${kisa.saat||'19.30'} · haftanın son antrenmanı`}</small><h2>${g.ad}</h2><p>${kisa.dk||g.dk} dk · ${kisa.h||g.h} hareket${g.ok?'':' · 4 antrenmanın 3’ü bitti'}</p>
  <div class="aa-ikili">${g.ok?d('panel:gun:'+i,'btn cam','Özeti gör'):d('panel:seans','btn cam','Hareketler')+d('git:fit-egzersiz','btn ana',fa('fa-play')+' Başla')}</div>${g.ok?'':`<div class="aa-ikili alt">${d('hkisa','btn cam sm '+(kisa.dk?'on':''),ac(fa('fa-stopwatch')+' 20 dakikaya indir',fa('fa-check')+' 20 dakika'),oz('kisalt'))}${d('htasi','btn cam sm '+(kisa.saat?'on':''),ac(fa('fa-clock')+' 20.30’a al',fa('fa-check')+' 20.30'),oz('saat'))}</div>`}`;}
const hpTakvim=()=>`<div class="hp-ay">${Array.from({length:28},(_,i)=>{const n=i<6?26+i:i-5,s=[0,1,3,4].includes(i%7);return `<i class="${i===11?'bugun':s&&i<11?'bitti':s?'seans':''}">${n}</i>`;}).join('')}</div>`;
const A1={ciz:()=>({koyu:1,ic:`<div class="aa-hero hp-hero"><div data-hf>${hpFoto(4)}</div><div class="kaplama"></div><div class="hp-yz" data-hk>${hpKart(4)}</div><div class="hp-hafta">${gunTas('hgun',0,4)}</div></div><div class="aa-ic">
  ${bas('Bugün nasılsın?','','','nasil')}<div class="aa-uc">${[['Yorgunum',R.yorgun],['İyiyim',R.mekik],['Çok iyiyim',R.kettlebell]].map((x,i)=>d('hhis:'+i,'aa-fk sec'+(i===1?' on':''),yz(x[0]),`style="${bg(x[1])};height:128px"`)).join('')}</div><p class="aa-alt" data-hh style="margin-top:10px;font-size:15px">Plan olduğu gibi: 18 kg ile 4 set.</p>
  ${bas('Sıradaki üç antrenman','panel:programlarim','Programlarım')}${yat(SONRA.slice(0,3).map((x,i)=>fk('panel:sonra:'+i,x[4],x[2],`${x[0]} ${x[1]} · ${x[3]}`,'width:232px;height:292px')).join(''))}
  ${bas(PROGRAM,'panel:ayar','Düzenle','takvim')}<div class="aa-foto-kart" style="${bg(R.plaka)}"><div class="satir"><b>12. gün</b><span>7 / 48 antrenman</span></div>${hpTakvim()}<small>Mavi: bitti · çerçeveli: planlı · sarı: bugün</small></div>
  ${bas('Dönüşümün')}${dnKart(300)}
  ${bas('Seninle birlikte')}${cift(fk('panel:arkadas',R.ikili,'Ece Arslan','Bugün 19.30 · bacak günü','height:200px','arkadasplan')+fk('panel:challenge',R.merdiven,'30 Günde Hareket Alışkanlığı','Challenge · 12 / 30 gün','height:200px','challenge'))}${fk('git:liste1',R.gym,'Spor Salonları','312 salon · en yakını 1,2 km','width:100%;height:168px;margin-top:8px','salon')}</div>`}),
  ey:{hgun:(e,b,a)=>{tek(b);q(e,'[data-hf]').innerHTML=hpFoto(+a);q(e,'[data-hk]').innerHTML=hpKart(+a,e._k);},
    hkisa:(e)=>{e._k=e._k||{};if(e._k.dk){delete e._k.dk;delete e._k.h;}else{e._k.dk=20;e._k.h=4;}q(e,'[data-hk]').innerHTML=hpKart(4,e._k);},
    htasi:(e)=>{e._k=e._k||{};e._k.saat=e._k.saat?'':'20.30';q(e,'[data-hk]').innerHTML=hpKart(4,e._k);},
    hhis:(e,b,a)=>{tek(b);q(e,'[data-hh]').textContent=['Hafiflettik: 16 kg ile 3 set.','Plan olduğu gibi: 18 kg ile 4 set.','Son sette 20 kg deneyebilirsin.'][a];}}};

/* ═════════ 2 · VÜCUT HARİTASI ═════════ */
const KAS={'gogus':96,'gogus-ust':96,'deltoid-on':94,'deltoid-yan':95,'deltoid-arka':92,'biceps':95,'triceps':97,'latissimus':91,'romboid':92,'trapez-ust':90,'trapez-orta-alt':92,'serratus':93,'teres-major':92,'rotator-manset':94,'brachioradialis':95,'on-kol-fleksor':93,'on-kol-ekstansor':93,'boyun':92,
  'karin-duz':84,'karin-yan':82,'erector-spinae':66,'quadriceps':78,'kalca-fleksor':76,'adduktor':68,'tibialis-on':88,'tensor-fasya-lata':74,'gastrocnemius':72,'soleus':72,'gluteus-maximus':46,'gluteus-medius':49,'hamstring':44};
const yogKas=()=>Object.fromEntries(Object.entries(KAS).map(([k,v])=>[k,v<55?1:v<90?2:3]));
const vhBilgi=k=>{const y=KAS[k]||90;return `<small>Seçili kas</small><h2>${sade(V().kaslar[k].ad)}</h2><span class="yuz"${oz('toparlanma')}>%${y}</span><p>${y>=90?'Çalışmaya hazır':y>=55?'Toparlanıyor, hafif çalış':'Dün çalıştı, bugün dinlensin'}</p>`;};
const vhHar=(e,k)=>{const sec=e?e._s:{};return (V().kaslar[k].hareketler||[]).filter(h=>H()[h]).slice(0,4).map(h=>gk2('panel:hareket:'+h,HR[h],sade(H()[h].ad),`${H()[h].ekipman.split(' /')[0]} · ${H()[h].sure.replace('~','')}`,'width:164px;height:138px',d('vekle:'+h,'aa-arti '+(sec[h]?'on':''),ikAc('fa-plus','fa-check'),`aria-label="${sade(H()[h].ad)} ekle"`))).join('');};
const vhKur=s=>{const l=Object.keys(s),dk=l.reduce((t,h)=>t+parseInt(H()[h].sure.replace(/\D/g,'')),0);return `<div class="aa-foto-kart vh-kur" style="${bg(l.length?HR[l[l.length-1]]:R.dambil)}"${oz('kur')}><div><b>${l.length?`${l.length} hareket · ${dk} dk`:B.siradaki}</b><small>${l.length?'Haritadan seçtiğin antrenman':'Planın hazır · 32 dk · 19.30'}</small></div>${l.length?d('git:fit-egzersiz','btn ana sm','Başla'):d('panel:seans','btn ana sm','Aç')}</div>`;};
const vhEkip=a=>Object.keys(H()).filter(s=>H()[s].ekipman.includes(a)).slice(0,4).map(s=>fk('panel:hareket:'+s,HR[s],sade(H()[s].ad),H()[s].alt,'height:150px')).join('');
const A2={ciz:()=>({koyu:1,ic:`<div class="aa-hero vh-hero"><div class="foto" style="${bg(R.salonSb)}"></div><div class="vh-renk"></div>${d('panel:ara','vh-soru',fa('fa-magnifying-glass')+'Bugün ne çalışıyorsun?',oz('arama'))}
  <div class="vh-sahne2" data-vs><div data-yon="on">${harita('on',yogKas(),'gogus')}</div><div data-yon="arka" hidden>${harita('arka',yogKas(),'gogus')}</div></div>
  <div class="vh-yan"><div data-vp>${vhBilgi('gogus')}</div>${d('vcevir','btn cam sm',fa('fa-rotate')+'<span>Arkası</span>')}<div class="vh-lej"><span><i style="background:#26B4EE"></i>Hazır</span><span><i style="background:#CFEBF8"></i>Toparlanıyor</span><span><i style="background:#F0A060"></i>Dinlensin</span></div></div>
  <div class="vh-har"><div class="aa-yatay" data-vc>${vhHar(null,'gogus')}</div></div></div><div class="aa-ic"><div data-vk style="margin-top:16px">${vhKur({})}</div>
  ${bas('Ne zaman hazır olur?','','','toparlanma')}${yat([['Arka bacak','Yarın 20.00',44,R.yerde],['Kalça','Yarın 18.00',46,R.core],['Sırt altı','Yarın 10.00',66,R.sirtUzan],['Baldır','Yarın 07.00',72,R.kosu],['Üst vücut','Şimdi hazır',94,R.omuz]].map(x=>`<div class="aa-fk" style="${bg(x[3])};width:150px;height:204px"><span class="yz"><b>${x[0]}</b><small>${x[1]}</small><span class="dol"><i style="width:${x[2]}%"></i></span></span><span class="aa-rz">%${x[2]}</span></div>`).join(''))}
  ${bas('Bu hafta çalışan kaslar','panel:ilerleme','İlerlemem','kashafta')}<div class="aa-uc">${[['Bacak','64 dk',100,R.halter],['Core','24 dk',60,R.plank],['Üst vücut','Bugün',8,R.sirt]].map(x=>`<div class="aa-fk" style="${bg(x[3])};height:176px"><span class="yz"><b>${x[0]}</b><small>${x[1]}</small><span class="dol"><i style="width:${x[2]}%"></i></span></span></div>`).join('')}</div>
  ${bas('Bedenin nasıl değişti?')}${dnUc()}
  ${bas('Ekipmanına göre')}<div class="serit">${[['Dambıl','fa-dumbbell'],['Direnç bandı','fa-grip-lines'],['Ekipmansız','fa-person']].map((x,i)=>d('vekip:'+x[0],'cip '+(i?'':'on'),fa(x[1])+x[0])).join('')}</div><div class="aa-cift" data-ve style="margin-top:10px">${vhEkip('Dambıl')}</div>
  ${bas('Daha derine in')}${fk('git:fit-anatomi',R.sirtErkek,'Anatomi','Kaslar, görevleri ve hareketleri','width:100%;height:210px')}${fk('git:liste2',R.antrenor,'Antrenörler','184 antrenör · 14 şehir','width:100%;height:168px;margin-top:8px')}</div>`}),
  kur:e=>{e._s={};e._kas='gogus';},
  ey:{vekle:(e,b,h)=>{if(e._s[h])delete e._s[h];else e._s[h]=1;b.classList.toggle('on');q(e,'[data-vk]').innerHTML=vhKur(e._s);const n=Object.keys(e._s).length;bildir(e,n?`${n} hareket seçtin, antrenmanın aşağıda.`:'Seçimin boşaldı.');},
    vcevir:(e,b)=>{const a=q(e,'[data-yon="on"]'),z=q(e,'[data-yon="arka"]');a.hidden=!a.hidden;z.hidden=!z.hidden;b.querySelector('span').textContent=a.hidden?'Önü':'Arkası';},
    vekip:(e,b,a)=>{tek(b);q(e,'[data-ve]').innerHTML=vhEkip(a);}},
  tik:(e,h)=>{const p=h.closest('[data-vs] .an-bolge');if(!p)return false;const k=p.dataset.kas;if(!V().kaslar[k])return true;
    e.querySelectorAll('[data-vs] .secili').forEach(x=>x.classList.remove('secili'));e.querySelectorAll(`[data-vs] [data-kas="${k}"]`).forEach(x=>x.classList.add('secili'));e._kas=k;q(e,'[data-vp]').innerHTML=vhBilgi(k);const c=q(e,'[data-vc]');c.innerHTML=vhHar(e,k);c.scrollLeft=0;return true;}};

/* ═════════ 3 · PROGRAM YOLU ═════════ */
const YX=[92,262,196,96,268,160,110];
/* Her durak bir fotoğraf; bugünün durağı büyür. Yol, durakların ortasından geçer. */
function yol(dur){const boy=x=>x.c.includes('bugun')?140:x.c.includes('dinlen')?56:78;let y=14;const n=dur.map((x,i)=>{const b=boy(x),m=[YX[i%7],y+b/2,b];y+=b+26;return m;}),h=y;
  const p=n.map((a,i)=>i?`C ${n[i-1][0]} ${n[i-1][1]+54} ${a[0]} ${a[1]-54} ${a[0]} ${a[1]}`:`M ${a[0]} ${a[1]}`).join(' ');
  return `<div class="yl-yol" style="height:${h}px"><svg viewBox="0 0 358 ${h}" preserveAspectRatio="none"><path d="${p}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 14"/></svg>
  ${dur.map((x,i)=>{const [cx,cy,b]=n[i],sol=cx>179,w=b/2+12;return d(x.e,'yl-dur '+x.c,`${x.r?'<span class="golge"></span>':''}${fa(x.i)}`,`style="left:${cx-b/2}px;top:${cy-b/2}px;width:${b}px;height:${b}px;${x.r?bg(x.r):''}" aria-label="${x.ad}"`)+`<span class="yl-et ${sol?'sag':''}" style="top:${cy}px;${sol?`right:${358-cx+w}px`:`left:${cx+w}px`}"><b>${x.ad}</b>${x.alt}</span>`;}).join('')}</div>`;}
const ylBas=(a,b)=>`<div class="yl-hafta"><div><small>${a}</small><b>${b}</b></div>${d('panel:programlarim','',fa('fa-list-ul'),'aria-label="Programın tamamı"')}</div>`;
const A3={ciz:()=>({koyu:1,ek:`<div class="yl-ust">${d('panel:ilerleme','',fa('fa-fire-flame-curved')+'12 gün',oz('seri'))}${d('panel:challenge','',fa('fa-star')+'840 puan',oz('puan'))}${d('panel:gun:4','',fa('fa-calendar-check')+'3 / 4')}</div>`,
  ic:`<section class="yl-bol" data-koyu><div class="foto" style="${bg(R.ormanUzun)}"></div><div class="yl-ort"></div>${ylBas(PROGRAM,'2. hafta: alışkanlık')}
  ${yol(GUN.map((g,i)=>({e:i===4?'panel:seans':'panel:gun:'+i,i:g.bugun?'fa-play':g.ok?'fa-check':'fa-moon',c:g.bugun?'bugun':g.ok?'bitti':'dinlen',r:g.r,ad:g.ad||'Dinlenme',alt:g.bugun?'Bugün 19.30 · 32 dk':`${g.g} ${g.n} · ${g.ok?g.dk+' dk':'seri sürer'}`})))}
  <p class="yl-not">${fa('fa-moon')}<span>Hafta sonu dinlenme var. Serin bozulmaz.</span></p></section>
  <section class="yl-bol" data-koyu><div class="foto" style="${bg(R.patikaUzun)}"></div><div class="yl-ort"></div>${ylBas(PROGRAM,'3. hafta: ağırlık artıyor')}
  ${yol([...SONRA.slice(0,2).map((x,i)=>({e:'panel:sonra:'+i,i:'fa-dumbbell',c:'',r:x[4],ad:x[2],alt:`${x[0]} ${x[1].split(' ')[0]} · ${x[3].split(' ·')[0]}`})),{e:'panel:gun:5',i:'fa-moon',c:'dinlen',ad:'Dinlenme',alt:'Çar 11 · seri sürer'},{e:'panel:sonra:2',i:'fa-dumbbell',c:'',r:SONRA[2][4],ad:SONRA[2][2],alt:'Per 12 · 32 dk'},{e:'panel:sonra:3',i:'fa-dumbbell',c:'',r:SONRA[3][4],ad:SONRA[3][2],alt:'Cum 13 · 34 dk'}])}</section>
  <div class="aa-ic">${bas('Ece ile haftalık görev','','','gorev')}<div class="aa-foto-kart" style="${bg(R.ikili)};min-height:300px;justify-content:flex-end"><b class="iri">Birlikte 6 antrenman</b><small>Sen 3, Ece 2 · 1 kaldı</small><div style="margin:14px 0">${cubuk(83)}</div>${d('ekle:Ece’ye hatırlat','btn cam',ac(fa('fa-bell')+' Ece’ye hatırlat',fa('fa-check')+' Hatırlatma gönderildi'),'style="flex:0 0 52px;width:100%"')}</div>
  ${bas('Yolun sonu','','','olcum')}<div class="aa-foto-kart" style="${bg(R.cikis)};min-height:280px;justify-content:flex-end"><b class="iri">17 Ocak</b><small style="margin-bottom:14px">12 hafta, 48 antrenman. Her dört haftada bir ağırlıkların yeniden ölçülür.</small>${cubuk(14.6)}</div>
  ${bas('Yolun sonundaki sen')}${dnKart(340)}
  ${bas('Yoldan çıkmadan')}${cift(fk('panel:hareketler',R.kettlebell,'Egzersizler','Tek hareket çalış','height:196px')+fk('git:liste1',R.gym,'Spor Salonları','312 salon · 18 şehir','height:196px','salon'))}</div>`}),
  kaydi:(e,k)=>{const s=k.scrollTop>=[...k.querySelectorAll('[data-koyu]')].reduce((t,x)=>t+x.offsetHeight,0)-120;e.classList.toggle('yl-acik',s);return s;},ey:{}};

/* ═════════ 4 · GÜNÜN KARTLARI ═════════ */
const KART=[
  {et:'Antrenman',r:R.dambil,b:'Üst vücudun bugün hazır',p:'19.30 için 32 dakikalık seans planlı.',n:'Bacakların dün çalıştı, üst vücudun dinlendi.',e:['Antrenmanı aç','panel:seans'],al:'Üst Vücut Kuvvet · 19.30'},
  {et:'Toparlanma',r:R.esneme,b:'Arka bacağın için 8 dakika',p:'Antrenmandan sonra üç esneme yeter.',n:'Arka bacak toparlanman %44.',e:['Bugüne ekle',''],al:'8 dk arka bacak esnemesi'},
  {et:'Hazırlık',r:R.nefes,b:'7 saat 10 dakika uyudun',p:'Bu gece de 23.00’te yatarsan yarın dinlenmiş kalkarsın.',n:'Hazırlığın 78, en büyük pay uykudan.',e:['Hatırlat',''],al:'23.00 uyku hatırlatması'},
  {et:'Challenge',r:R.merdiven,b:'30 günün 12’ncisindesin',p:'Bugünkü antrenman günü tamamlar.',n:'Her gün en az 10 dakika hareket hedefin var.',e:['Günlerini gör','panel:challenge'],al:'Challenge 12. gün'},
  {et:'Spor Salonları',r:R.gym,b:'Kuvvet Atölyesi 23.00’e kadar açık',p:'Kadıköy, 1,2 km. Serbest ağırlık alanı var.',n:'Bugünkü seansta dambıl gerekiyor.',e:['Salonu aç','git:detay1'],al:'Kuvvet Atölyesi'}];
KART[0].r=R.kurek;
KART.forEach((k,i)=>k.oz=['','esneme','uyku','challenge','salon'][i]);
function gkKart(i){if(i>=KART.length)return `<div class="gk-kart bit" style="${bg(R.nefes)}"><span class="golge"></span><div class="met"><h3>Bugünlük bu kadar</h3><p>Yeni kartların yarın sabah 07.00’de gelir.</p></div><div class="aa-ikili">${d('gbas','btn cam','Baştan bak')}</div></div>`;
  const k=KART[i];return `<div class="gk-kart" style="${bg(k.r)}"${k.oz?oz(k.oz):''}><span class="golge"></span><span class="etiket">${k.et}</span><div class="met"><h3>${k.b}</h3><p>${k.p}</p><div class="gk-neden">${fa('fa-circle-info')}<span>${k.n}</span></div></div><div class="aa-ikili">${d('ggec','btn cam','Geç')}${d('gal','btn ana',k.e[0])}</div></div>`;}
const gkIl=i=>KART.map((_,n)=>`<i class="${n<i?'gec':n===i?'simdi':''}"></i>`).join('');
const gkListe=l=>l.length?yat(l.map(x=>d('gtik','aa-fk sec'+(x.ok?' on':''),yz(x.t),`style="${bg(x.r)};width:168px;height:150px"`)).join('')):'<p class="aa-alt" style="font-size:15px;padding:6px 0">Karttan bir şey seçtiğinde burada birikir.</p>';
function gkCiz(e){q(e,'[data-gd]').innerHTML=gkKart(e._i);q(e,'[data-gi]').innerHTML=gkIl(e._i);q(e,'[data-gl]').innerHTML=gkListe(e._l);q(e,'.gk-bulut').style.backgroundImage=`url('${(KART[e._i]||{r:R.nefes}).r}')`;}
const A4={ciz:()=>({koyu:1,ic:`<div class="aa-hero gk-hero"><div class="gk-bulut" style="${bg(KART[0].r)}"></div><div class="gk-ilerle" data-gi>${gkIl(0)}</div><div class="gk-deste" data-gd>${gkKart(0)}</div></div><div class="aa-ic">
  ${bas('Bugün için seçtiklerin')}<div data-gl>${gkListe([])}</div>
  ${bas('Bu hafta','panel:ilerleme','İlerlemem')}<div class="aa-hafta">${gunTas('panel:gun',0,4)}</div><p class="aa-alt" style="font-size:15px;margin-top:10px">4 antrenmanın 3’ü bitti · 88 / 120 dk</p>
  ${bas('Dönüşümün')}${dnKart(320)}
  ${bas('Dünkü kartlarından')}${cift(fk('panel:gun:3',R.halter,'Kalça ve Arka Bacak','Dün bitirdin · 30 dk','height:210px')+fk('panel:hareket:kopru',R.core,'Köprüde kalçanı sık','Kaydettiğin ipucu','height:210px'))}
  ${bas('Yarın hangi kartlar gelsin?','','','kart')}<div class="aa-uc">${[['Antrenman',1,R.mekik],['Toparlanma',1,R.yerde],['Uyku',1,R.nefes],['Beslenme',0,R.tabak],['Etkinlikler',0,R.kosucular],['Spor Salonları',1,R.gym]].map(x=>d('cipac','aa-fk sec'+(x[1]?' on':''),yz(x[0]),`style="${bg(x[2])};height:118px"`)).join('')}</div></div>`}),
  kur:e=>{e._i=0;e._l=[];},
  ey:{ggec:e=>{const g=e._i;e._i++;gkCiz(e);bildir(e,'Kart geçildi.',()=>{e._i=g;gkCiz(e);});},
    gal:e=>{const k=KART[e._i];if(!e._l.some(x=>x.t===k.al))e._l.push({t:k.al,r:k.r});e._i++;gkCiz(e);if(k.e[1]){const [t,...r]=k.e[1].split(':');EY[t](e,null,r.join(':'));}else bildir(e,`${k.al}: bugüne eklendi.`);},
    gbas:e=>{e._i=0;gkCiz(e);}, gtik:(e,b)=>b.classList.toggle('on')}};

/* ═════════ 5 · GÜN AKIŞI ═════════ */
const VAKIT=[['Sabah','Günaydın, Deniz','7 saat 10 dakika uyudun. Hazırlığın 78.',R.sahilSabah],['Öğle','Öğle arası, Deniz','Bugün 4.200 adımdasın. 20 dakikalık yürüyüş iyi gelir.',R.patika],['Akşam',B.selam,'Antrenmanına 2 saat 20 dakika var.',R.kosucular]];
const gaHero=i=>`<div class="foto" style="${bg(VAKIT[i][3])}"></div><div class="kaplama"></div><div class="yz"><small>${B.tarih}</small><h2>${VAKIT[i][1]}</h2><p>${VAKIT[i][2]}</p></div><div class="seg">${VAKIT.map((v,n)=>d('vakit:'+n,n===i?'on':'',v[0])).join('')}</div>`;
const GAF={Esneme:R.esneme,Yürüyüş:R.yuruyus,Nefes:R.nefes};
const gaIt=(s,b,a,y,ok,r,id,e)=>`<div class="ga-it" data-v="${+s.slice(0,2)<12?0:+s.slice(0,2)<17?1:2}"><time>${s}</time><div class="aa-fk" style="height:${y}px;${r?bg(r):'background:var(--ink)'}"${id?oz(id):''}>${e?d(e,'ac','',`aria-label="${b}"`):''}${yz(b,a)}${d('gtik2','ga-tik '+(ok?'on':''),`<span class="aa-kutu">${fa('fa-check')}</span>`,`aria-label="${b} bitti"`)}</div></div>`;
const A5={ciz:()=>({koyu:1,ic:`<div class="aa-hero ga-hero" data-gh>${gaHero(2)}</div><div class="aa-ic"><div class="ga-ak" data-ga>
  ${gaIt('07.30','Uyandın','7 sa 10 dk uyku',92,1,R.sahilSabah,'uyku')}${gaIt('08.20','Kahvaltı','420 kcal',92,1,R.kahvalti,'ogun')}${gaIt('13.20','Öğle yürüyüşü','20 dk · 2.100 adım',112,1,R.yuruyus,'adim')}
  <div class="ga-simdi" data-gs>17.10 · Şimdi</div>
  <div class="ga-bosluk" data-gb${oz('bosluk')}><b>19.30’a kadar boşsun</b><div class="aa-yatay">${['Esneme 10 dk','Yürüyüş 15 dk','Nefes 5 dk'].map(x=>fk('gkoy:'+x,GAF[x.split(' ')[0]],x,'','width:136px;height:112px')).join('')}</div></div>
  ${gaIt('19.30',B.siradaki,'32 dk · 6 hareket',264,0,R.dambil,'','panel:seans')}${gaIt('20.05','Soğuma','8 dk esneme',92,0,R.yerde,'esneme')}${gaIt('23.00','Uyku','Yarın dinlenme günü',92,0,'')}</div>
  <div class="aa-ikili">${d('panel:seans','btn','Hareketleri gör')}${d('git:fit-egzersiz','btn ana',fa('fa-play')+' Şimdi başla')}</div>
  ${bas('Yarın')}${cift(fk('panel:gun:5',R.mat,'Dinlenme günü','Cmt 7 Kasım · serin sürer','height:196px')+fk('panel:sonra:0',R.squat,'Alt Vücut Kuvvet','Pzt 9 Kasım · 36 dk','height:196px'))}
  ${bas('Günün özeti','panel:enerji','Enerji Defterim')}<div class="aa-foto-kart" style="${bg(R.tabak)}"><div class="aa-uclu">${[['20 dk','hareket'],['1.120','kcal alındı'],['78','hazırlık']].map(x=>`<span><b>${x[0]}</b><small>${x[1]}</small></span>`).join('')}</div></div>
  ${bas('Bugün hedefine ne kadar yakınsın?')}${dnKart(300)}
  ${bas('Bu akşam yakınında')}${fk('git:detay1',R.gym,'Kuvvet Atölyesi','1,2 km · 23.00’e kadar açık','width:100%;height:190px','salon')}${antGenis(ANT[0],0,'antrenorsaat')}</div>`}),
  ey:{vakit:(e,b,a)=>{q(e,'[data-gh]').innerHTML=gaHero(+a);e.querySelectorAll('.ga-it').forEach(x=>x.style.opacity=x.dataset.v===a?1:.62);},
    gtik2:(e,b)=>b.classList.toggle('on'),
    gkoy:(e,b,t)=>{const x=q(e,'[data-gb]'),es=x.outerHTML;x.outerHTML=`<div data-gy>${gaIt('17.30',t.replace(/ \d+ dk/,''),t.match(/\d+ dk/)[0]+' · yeni eklendi',92,0,GAF[t.split(' ')[0]])}</div>`;bildir(e,`${t}, 17.30’a eklendi.`,()=>{const y=q(e,'[data-gy]');if(y)y.outerHTML=es;});}}};

/* ═════════ 6 · ANTRENMAN AKIŞI ═════════ */
const HIK=[['sen','Sen',R.halter],['ece','Ece',R.barfiks],['mert','Mert',R.yol],['selin','Selin',R.mat],['can','Can',R.sinav]];
const HIKM={sen:['Deniz Aydın','Dün · Kalça ve Arka Bacak, 30 dk'],ece:['Ece Arslan','Dün · Sırt ve Kol, 41 dk'],mert:['Mert','Bu sabah · 5,5 km sahil koşusu'],selin:['Selin','Bugün · 25 dk mobilite'],can:['Can','Bugün · 4 set şınav, yeni rekor 22']};
const gon=(k,h,ad,z,b,olc,r,alkis,id)=>`<article class="ak-tam" style="${bg(r)}"${oz(id)}><span class="golge"></span>${d('panel:'+k,'kim',`${av(h)}<span><b>${ad}</b><small>${z}</small></span>`)}<div class="alt"><h3>${b}</h3><div class="ak-olc">${olc.map(o=>`<span>${o[0]}<b>${o[1]}</b></span>`).join('')}</div><div class="aa-ikili">${d('alkis:'+alkis,'btn cam sm',`${fa('fa-hands-clapping')}<span>${alkis} alkış</span>`)}${d('ekle:'+b,'btn cam sm',ac(fa('fa-plus')+' Programıma ekle',fa('fa-check')+' Eklendi'))}</div></div></article>`;
const A6={ciz:()=>({koyu:1,ic:`<div class="aa-hero ak-hero"${oz('birlikte')}><div class="yari" style="${bg(R.omuz)}"></div><div class="yari iki" style="${bg(R.barfiks)}"></div><span class="golge"></span><div class="ak-yz"><small>Sen üst vücut · Ece bacak günü</small><h2>Ece de 19.30’da başlıyor</h2><div class="aa-ikili">${d('panel:seans','btn cam','Antrenmanım')}${d('ekle:Ece ile aynı saat','btn ana',ac('Birlikte başla',fa('fa-check')+' Haber gitti'))}</div></div></div><div class="aa-ic">
  ${bas('Arkadaşların bugün','','','hikaye')}<div class="aa-yatay ak-hik2">${HIK.map(h=>d('hik:'+h[0],'aa-fk',`${yz(h[1])}`,`style="${bg(h[2])};width:112px;height:176px"`)).join('')}</div>
  <div style="height:20px"></div>${gon('arkadas','E','Ece Arslan','Dün 19.40','Sırt ve Kol',[['Süre','41 dk'],['Hareket','8'],['Toplam','3.240 kg']],R.sirt,14,'akis')}
  ${bas('Bugünün ortak karesi','','','hikaye')}<div class="ak-birlik" data-ab><div style="${bg(R.yol)}">Mert 07.10</div><div style="${bg(R.mat)}">Selin 12.30</div><div style="${bg(R.sinav)}">Can 15.45</div>${d('kare','',fa('fa-camera','style="font-size:22px"')+'Kareni ekle')}</div><span class="aa-alt" style="margin:10px 0 24px">Dört arkadaş, dört kare. Gece yarısı kapanır.</span>
  ${gon('mert','M','Mert','Bu sabah 07.10','Caddebostan sahil koşusu',[['Mesafe','5,5 km'],['Süre','31 dk'],['Tempo','5:38']],R.yol,9,'kosu')}
  ${bas('Senin dönüşümün')}${dnKart(320,'Yalnız sen görürsün. İstersen paylaşırsın.')}<div style="height:24px"></div>
  ${bas('Haftanın sıralaması','','','siralama')}<div class="ak-kur">${[['Can',4,R.sinav],['Sen',3,R.dambil],['Mert',3,R.kosucu],['Ece',2,R.barfiks]].map((x,i)=>`<div><div class="aa-fk" style="${bg(x[2])};height:${70+x[1]*34}px"><span class="aa-rz">${i+1}</span><span class="yz"><b>${x[0]}</b><small>${x[1]} gün</small></span></div></div>`).join('')}</div><div class="seg" style="margin-top:12px">${d('siraS:0','on','Arkadaşlar')}${d('siraS:1','','Salonum')}</div><p class="aa-alt" data-as style="margin-top:10px">Bu akşamki antrenmanla Can’a yetişirsin.</p>
  ${bas('Toplulukta bugün')}${fk('git:fx-muzik',R.portre,'Demir Ritim','Kuzey Hattı · 4.812 kişi bununla çalıştı','width:100%;height:180px','muzik')}<div style="height:8px"></div>${cift(fk('panel:challenge',R.merdiven,'30 Günde Hareket Alışkanlığı','Challenge · 12. gün','height:180px')+fk('git:liste1',R.gym,'Spor Salonları','Arkadaşların Kadıköy, Moda ve Kartal’da','height:180px','takip'))}</div>`}),
  ey:{hik:(e,b,a)=>{b.classList.add('gorul');const x=HIK.find(h=>h[0]===a);pen(e,{bas:HIKM[a][0],alt:HIKM[a][1],ic:`<div class="ak-res" style="${bg(x[2])};height:430px"></div>${a==='sen'?d('panel:seans','btn ana','Antrenmanı aç','style="width:100%"'):d('ekle:'+x[1]+' için alkış','btn',ac(fa('fa-hands-clapping')+' Alkışla',fa('fa-check')+' Alkışladın'),'style="width:100%"')}`});},
    alkis:(e,b,a)=>{const on=b.classList.toggle('on');b.querySelector('span').textContent=+a+(on?1:0)+' alkış';},
    kare:(e,b)=>{b.outerHTML=`<div style="${bg(R.dambil)}">Sen 17.10</div>`;bildir(e,'Karen ortak kareye eklendi.');},
    siraS:(e,b,a)=>{tek(b);q(e,'[data-as]').textContent=a==='1'?'Kuvvet Atölyesi’nde bu hafta 64 kişi arasında 18. sıradasın.':'Bu akşamki antrenmanla Can’a yetişirsin.';}}};

/* ═════════ 7 · TAM EKRAN SEANS ═════════ */
const TS=[['Programın','Üst Vücut Kuvvet','Bugünkü seansın. Bacakların dinlenirken göğüs, sırt ve kol.',R.dambil,32,'p'],['Kısa','Core Uyandırma','Plank, dead bug ve köprü. Ekipman istemez.',R.core,10,'ke','80%'],['Açık hava','Sahilde Hafif Koşu','Konuşabildiğin tempoda. Caddebostan Sahil Parkuru yakın.',R.yol,25,'e'],['Toparlanma','Akşam Esnemesi','Dünkü bacak antrenmanından sonra iyi gelir.',R.esneme,10,'ke','64%'],['Kondisyon','Halatla Tempo','30 saniye çalış, 30 saniye dinlen.',R.halat,15,'k','74%']];
const teDis=dk=>`<small>Süre</small><div class="deger">${d('sure:-5','',fa('fa-minus'),'aria-label="5 dakika azalt"')}<b>${dk}</b>${d('sure:5','',fa('fa-plus'),'aria-label="5 dakika artır"')}</div><div class="cent">${Array.from({length:12},(_,i)=>`<i class="${i<Math.round(dk/5)?'on':''}"></i>`).join('')}</div>`;
const teSay=(t,i)=>`<section class="te-say" data-dk="${t[4]}"><div class="foto" style="${bg(t[3])};background-position:${t[6]||'50%'} center"></div><div class="kaplama"></div><div class="te-yan">${d('tkay','',`<span class="kare koyu">${fa('fa-bookmark')}</span>${ac('Kaydet','Kayıtlı')}`,oz('kaydet'))}${d(i?'panel:hareketler':'panel:seans','',`<span class="kare koyu">${fa('fa-list-ul')}</span>Hareketler`)}${d('git:fx-muzik','',`<span class="kare koyu">${fa('fa-music')}</span>Müzik`,oz('muzik'))}</div>
  <div class="te-yz"><span class="eyebrow">${t[0]}</span><h2>${t[1]}</h2><p>${t[2]}</p></div><div class="te-kon"><div class="te-dis"${oz('sure')}>${teDis(t[4])}</div>${d('git:fit-egzersiz','te-bas',fa('fa-play')+'Başla')}</div></section>`;
const teListe=f=>TS.map((t,i)=>[t,i]).filter(x=>!f||x[0][5].includes(f)).map((x,i)=>teSay(...x)+(!f&&!i?dnSay():'')).join('')+`<section class="te-say te-son"><h2>Bugünün önerileri bitti</h2><p class="aa-alt" style="font-size:16px;margin-bottom:12px">Yenileri pazartesi sabahı gelir.</p><div class="aa-liste">${satir('panel:ilerleme',ik('fa-fire-flame-curved'),'12 gün seri','Bu hafta 3 / 4 antrenman')}${satir('panel:programlarim',ik('fa-clipboard-list'),PROGRAM,'2. hafta · 7 / 48 antrenman')}${satir('panel:challenge',ik('fa-trophy'),'30 Günde Hareket Alışkanlığı','12 / 30 gün')}${satir('git:liste2',ik('fa-user-tie'),'Antrenörler','184 antrenör · 14 şehir')}${satir('git:liste1',ik('fa-location-dot'),'Spor Salonları','312 salon · 18 şehir')}</div>${kesfet(7)}${d('tbas','btn',fa('fa-arrow-up')+' Baştan izle','style="width:100%;margin-top:16px"')}</section>`;
const A7={ciz:()=>({koyu:1,evAcik:0,ic:`<div data-tl>${teListe('')}</div>`,ek:`<div class="te-sek">${d('tsuz:','on','Sana göre')}${d('tsuz:k','','Kısa')}${d('tsuz:e','','Ekipmansız')}</div>`}),
  ey:{sure:(e,b,a)=>{const s=b.closest('.te-say');const o=+s.dataset.dk,n=Math.min(60,Math.max(5,+a>0?Math.floor(o/5)*5+5:Math.ceil(o/5)*5-5));if(n===+s.dataset.dk){bildir(e,n===60?'En fazla 60 dakika.':'En az 5 dakika.');return;}s.dataset.dk=n;s.querySelector('.te-dis').innerHTML=teDis(n);},
    tkay:(e,b)=>b.classList.toggle('on'), tsuz:(e,b,a)=>{tek(b);q(e,'[data-tl]').innerHTML=teListe(a);q(e,'.aa-kay').scrollTop=0;}, tbas:e=>q(e,'.aa-kay').scrollTo({top:0,behavior:'smooth'})},
  kaydi:(e,k)=>{const s=k.scrollTop>=(k.querySelectorAll('.te-say').length-1)*844-120;e.classList.toggle('te-acik',s);return s;}};

/* ═════════ 8 · MODÜLER PANO ═════════ */
const kadran=(o,r)=>{const c=2*Math.PI*37;return `<svg viewBox="0 0 84 84"><g transform="rotate(-90 42 42)" fill="none" stroke-width="8"><circle cx="42" cy="42" r="37" stroke="#ECECEC"/><circle cx="42" cy="42" r="37" stroke="${r}" stroke-dasharray="${c*o} ${c}"/></g></svg>`;};
const MOD={
  seans:{g:1,ad:'Bugünkü antrenman',i:'fa-dumbbell',e:'panel:seans',r:R.dambil,y:232,ic:`<span class="bk">${B.siradaki}</span><span class="alt2">19.30 · 32 dk · 6 hareket</span>`},
  hafta:{g:1,ad:'Bu hafta',i:'fa-calendar-days',e:'panel:ilerleme',r:R.plaka,y:176,ic:`<span class="bk">88 <small>/ 120 dk</small></span><span class="mp-gun">${GUN.map(g=>`<i class="${g.ok?'d':g.bugun?'b':''}">${g.g}</i>`).join('')}</span>`},
  donusum:{g:1,ad:'Dönüşüm',i:'fa-left-right',e:'don:1',r:R.gece,y:250,id:'donusum',get ic(){return `<span class="dnk-iki" data-dnk>${dnIki()}</span><span class="bk">${dnBas()}</span><span class="alt2">${dnKal()}</span>`;}},
  seri:{ad:'Seri',i:'fa-fire-flame-curved',e:'panel:challenge',r:R.merdiven,id:'seri',ic:`<span class="bk">12 <small>gün</small></span><span class="alt2">Challenge’da 18 gün kaldı</span>`},
  su:{ad:'Su',i:'fa-glass-water',e:'su',r:R.havuz,id:'su',ic:`<span class="bk"><span data-su>5</span> <small>/ 8 bardak</small></span><span class="mp-su">${Array.from({length:8},(_,i)=>`<i class="${i<5?'d':''}"></i>`).join('')}</span><span class="alt2">Dokun, bir bardak ekle</span>`},
  enerji:{ad:'Enerji Defterim',i:'fa-fire-flame-simple',e:'panel:enerji',r:R.kase,id:'ogun',ic:`<span class="bk">1.120 <small>kcal</small></span><span class="alt2">210 kcal harcadın</span>`},
  arkadas:{ad:'Arkadaşlar',i:'fa-user-group',e:'panel:arkadas',r:R.ikili,id:'arkadasplan',ic:`<span class="bk">Ece</span><span class="alt2">19.30’da bacak günü</span>`},
  salon:{ad:'Spor Salonları',i:'fa-location-dot',e:'git:detay1',r:R.gym,id:'salon',ic:`<span class="bk">1,2 <small>km</small></span><span class="alt2">Kuvvet Atölyesi, 23.00’e kadar açık</span>`},
  muzik:{ad:'Müzik',i:'fa-music',e:'git:fx-muzik',r:R.portre,id:'muzik',ic:`<span class="bk" style="font-size:22px">Demir Ritim</span><span class="alt2">Kuzey Hattı</span>`}};
const modK=k=>{const m=MOD[k];return `<div class="mp-k ${m.g?'gen':''}" data-mod="${k}" style="${bg(m.r)};min-height:${m.y||190}px"${m.id?oz(m.id):''}><span class="golge"></span>${d(m.e,'ac',`<h4>${fa(m.i)}${m.ad}</h4>${m.ic}`)}<div class="mp-duz">${d('yukari','',fa('fa-arrow-up'),`aria-label="${m.ad} öne al"`)}${d('asagi','',fa('fa-arrow-down'),`aria-label="${m.ad} sona al"`)}${d('cikar','',fa('fa-xmark'),`aria-label="${m.ad} kaldır"`)}</div></div>`;};
const modEk=e=>{const v=[...e.querySelectorAll('[data-mod]')].map(x=>x.dataset.mod);const l=Object.keys(MOD).filter(k=>!v.includes(k));return l.length?yat(l.map(k=>d('modekle:'+k,'aa-fk',`<span class="aa-rz">${fa('fa-plus')}</span>${yz(MOD[k].ad)}`,`style="${bg(MOD[k].r)};width:136px;height:132px"`)).join('')):'<p class="aa-alt" style="font-size:15px">Bütün kartlar panonda.</p>';};
const A8={ciz:()=>({koyu:1,ic:`<div class="aa-hero mp-hero"><div class="foto" style="${bg(R.kettlebell)}"></div><div class="kaplama"></div><div class="mp-yz"><small>${B.tarih}</small><h2>Üst vücudun bugün hazır</h2></div><div class="mp-kadran"${oz('hazirlik')}>${[['Hazırlık','78',.78,'#26B4EE','panel:hazirlik'],['Uyku','86',.86,'#fff','panel:hazirlik'],['Haftalık','3/4',.75,'#FAC045','panel:ilerleme']].map(x=>d(x[4],'',`<span class="kd">${kadran(x[2],x[3])}<span style="position:relative">${x[1]}</span></span>${x[0]}`)).join('')}</div></div><div class="aa-ic">
  <div class="aa-uc" style="margin-top:8px">${[['panel:hareketler','Egzersizler',R.mekik],['git:fit-anatomi','Anatomi',R.sirtErkek],['panel:challenge','Challenge',R.merdiven],['git:liste2','Antrenörler',R.antrenor],['git:liste1','Spor Salonları',R.gym],['panel:rotalar','Rotalar',R.yol]].map(x=>fk(x[0],x[2],x[1],'','height:112px')).join('')}</div>
  <div class="aa-bas"><h3 class="bas"${oz('pano')}>Panon</h3>${d('duzenle','',ac(fa('fa-pen')+' Düzenle',fa('fa-check')+' Bitti'))}</div><div class="mp-izgara" data-mi>${['seans','hafta','donusum','seri','su','enerji','salon'].map(modK).join('')}</div>
  ${bas('Panona ekle')}<div data-me></div>${d('sifirla','btn',fa('fa-rotate-left')+' İlk düzene dön','style="width:100%;margin-top:20px"')}</div>`}),
  kur:e=>{q(e,'[data-me]').innerHTML=modEk(e);},
  ey:{duzenle:(e,b)=>{b.classList.toggle('on');q(e,'[data-mi]').classList.toggle('duzenle');},
    yukari:(e,b)=>{const m=b.closest('.mp-k');const o=m.previousElementSibling;if(o)m.parentNode.insertBefore(m,o);else bildir(e,'Bu kart zaten en üstte.');},
    asagi:(e,b)=>{const m=b.closest('.mp-k');const o=m.nextElementSibling;if(o)m.parentNode.insertBefore(o,m);else bildir(e,'Bu kart zaten en altta.');},
    cikar:(e,b)=>{const m=b.closest('.mp-k'),s=m.nextElementSibling,p=m.parentNode,k=m.dataset.mod;m.remove();q(e,'[data-me]').innerHTML=modEk(e);bildir(e,`${MOD[k].ad} kaldırıldı.`,()=>{if(!p.querySelector(`[data-mod="${k}"]`)){p.insertBefore(m,s);q(e,'[data-me]').innerHTML=modEk(e);}});},
    modekle:(e,b,k)=>{q(e,'[data-mi]').insertAdjacentHTML('beforeend',modK(k));q(e,'[data-me]').innerHTML=modEk(e);bildir(e,`${MOD[k].ad} panona eklendi.`);},
    sifirla:e=>{q(e,'[data-mi]').innerHTML=['seans','hafta','donusum','seri','su','enerji','salon'].map(modK).join('');q(e,'[data-me]').innerHTML=modEk(e);bildir(e,'Pano ilk düzenine döndü.');},
    su:(e,b)=>{const s=b.querySelector('[data-su]');const n=+s.textContent>=8?0:+s.textContent+1;s.textContent=n;b.querySelectorAll('.mp-su i').forEach((x,i)=>x.classList.toggle('d',i<n));if(n===8)bildir(e,'Bugünkü su hedefin tamam.');}}};

/* ═════════ 9 · ENERJİ EĞRİSİ ═════════ */
const EG=[[6,34],[8,58],[10,80],[12,72],[14,52],[16,66],[17,78],[19.5,88],[21,64],[23,34],[24,24]];
const eg=s=>{for(let i=1;i<EG.length;i++)if(s<=EG[i][0]){const a=EG[i-1],b=EG[i],t=(s-a[0])/(b[0]-a[0]),k=(1-Math.cos(Math.PI*t))/2;return a[1]+(b[1]-a[1])*k;}return 24;};
const eX=s=>(s-6)/18*390, eY=v=>190-v*1.8;
const eRenk=s=>s<9?['#00628A','#23757A']:s<16?['#0078AD','#00628A']:s<20?['#003A57','#00719F']:['#0B1722','#123B57'];
const eSoz=s=>s<9?'Yavaş uyan. Hafif esneme yeter.':s<12?'Zihnin ve bedenin açık. Kuvvet için iyi bir aralık.':s<15?'Öğle düşüşü. Kısa bir yürüyüş iyi gelir.':s<18.5?'Enerjin yükseliyor. Antrenmanı beklemeye değer.':s<20.5?'Günün en güçlü saati. Antrenmanın burada.':s<22?'Enerjin iniyor. Ağır set yerine esneme.':'Dinlenme vakti.';
const eSa=s=>`${String(Math.floor(s)).padStart(2,'0')}.${String(Math.round(s%1*60)).padStart(2,'0')}`;
const eYol=(()=>{let p='';for(let s=6;s<=24;s+=.25)p+=(p?'L':'M')+eX(s).toFixed(1)+' '+eY(eg(s)).toFixed(1);return p;})();
const EH=[['Cmt',70],['Paz',74],['Pzt',82],['Sal',71],['Çar',76],['Per',80],['Cum',78]];
/* Gökyüzü: dört fotoğraf üst üste durur, saate göre biri görünür. */
const EF=[R.sahilSabah,R.patika,R.yol,R.gece], eF=s=>s<9.5?0:s<16?1:s<20.5?2:3;
function eeKur(e,s){const h=q(e,'.ee-hero'),r=eRenk(s);h.style.setProperty('--g1',r[0]);h.style.setProperty('--g2',r[1]);h.querySelectorAll('.foto').forEach((x,i)=>x.classList.toggle('gor',i===eF(s)));q(e,'[data-es]').textContent=(Math.abs(s-17.1667)<.13?'Şimdi ':'')+eSa(s);q(e,'[data-ev]').textContent=Math.round(eg(s));q(e,'[data-et]').textContent=eSoz(s);const z=q(e,'.ee-iz');z.style.left=eX(s)-1+'px';z.style.setProperty('--y',(eY(eg(s))-10)+'px');}
const A9={ciz:()=>({koyu:1,ic:`<div class="aa-hero ee-hero" style="--g1:#003A57;--g2:#00719F"${oz('enerjisaat')}>${EF.map((u,i)=>`<div class="foto${i===2?' gor':''}" style="${bg(u)}"></div>`).join('')}<div class="ee-ort"></div><div class="yz"><small data-es>Şimdi 17.10</small><div class="buy"><b data-ev>78</b><span>/ 100 enerji</span></div><h2 data-et>${eSoz(17.17)}</h2></div>
  <svg viewBox="0 0 390 200" aria-hidden="true"><defs><linearGradient id="eeDolgu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${eYol}L390 200L0 200Z" fill="url(#eeDolgu)"/><path d="${eYol}" fill="none" stroke="#fff" stroke-width="3.5"/><rect x="${eX(19.5)-7}" y="${eY(88)-7}" width="14" height="14" rx="4" fill="#FAC045"/><text x="${eX(19.5)}" y="${eY(88)-13}" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">Antrenman</text></svg>
  <input type="range" min="6" max="24" step="0.25" value="17.25" aria-label="Günün saati"><span class="ee-iz"></span><div class="ee-sa"><span>06</span><span>12</span><span>18</span><span>24</span></div>
  <div class="aa-ikili">${d('esimdi','btn cam','Şimdiye dön')}${d('panel:seans','btn ana',fa('fa-dumbbell')+' 19.30 seansı')}</div></div>
  <div class="aa-ic">${bas('Antrenmanı ne zaman yapsan?','','','enerjisaat')}<div class="aa-yatay">${[[18,R.kurek],[18.5,R.halat],[19,R.plank],[19.5,R.dambil],[20,R.mat],[20.5,R.yerde]].map(([s,r])=>d('esaat:'+s,'aa-fk sec'+(s===19.5?' on':''),yz(eSa(s),'Enerji '+Math.round(eg(s))),`style="${bg(r)};width:120px;height:156px"`)).join('')}</div><p class="aa-alt" data-ep style="font-size:15px;margin-top:12px">19.30 bugünün en iyi saati. Planın zaten burada.</p>
  ${bas('Enerjini ne belirledi?','panel:hazirlik','Ayrıntı','hazirlik')}<div class="aa-uc">${[['Uyku','7 sa 10 dk','+14',R.nefes],['Antrenman','Dün, bacak','−6',R.halter],['Son öğün','320 kcal','+4',R.tabak]].map(x=>`<div class="aa-fk" style="${bg(x[3])};height:176px"><span class="aa-rz">${x[2]}</span>${yz(x[0],x[1])}</div>`).join('')}</div>
  ${bas('Son 7 gün')}<div class="aa-foto-kart" style="${bg(R.kosucular)}"><span>Ortalama <b>76</b> · bugün <b>78</b></span><div class="ee-gr">${EH.map((x,i)=>`<div class="${i===6?'b':''}"><b>${x[1]}</b><i style="height:${(x[1]-40)*1.9}px"></i>${x[0]}</div>`).join('')}</div></div>
  ${bas('Enerjin nereye gidiyor?')}${dnKart(300)}
  ${bas('Düşük enerjiye göre')}${cift(fk('panel:hareket:dead-bug',HR['dead-bug'],'Dead Bug','5 dk · core','height:190px')+fk('panel:hareket:kopru',HR.kopru,'Köprü','5 dk · kalça','height:190px'))}
  ${bas('Yarın','panel:programlarim','Programlarım')}<div class="aa-foto-kart" style="${bg(R.patika)};min-height:190px;justify-content:flex-end"><b class="iri">Dinlenme günü</b><small>Beklenen enerji 81. 11.00 civarı yürüyüş için iyi.</small></div></div>`}),
  kur:e=>{eeKur(e,17.1667);q(e,'.ee-hero input').addEventListener('input',ev=>eeKur(e,+ev.target.value));},
  ey:{esimdi:e=>{q(e,'.ee-hero input').value=17.25;eeKur(e,17.1667);bildir(e,'Eğri şimdiki saate döndü.');},
    esaat:(e,b,a)=>{tek(b);a=+a;const v=Math.round(eg(a));q(e,'[data-ep]').textContent=a===19.5?'19.30 bugünün en iyi saati. Planın zaten burada.':`Antrenman ${eSa(a)} saatine alındı. Beklenen enerji ${v}, en iyi saatten ${88-v} puan az.`;}}};

/* ═════════ 10 · YAKININDA ═════════ */
const YK={Salon:[0,1,2],Pilates:[1],Yüzme:[2],Boks:[3]};
const ykK=(i,n,t)=>{const s=SALON[i];return `<article class="yk-tam" style="${bg(s.r)}"><span class="golge"></span>${d(i?'panel:salon:'+i:'git:detay1','ac','',`aria-label="${s.ad} salonunu aç"`)}${d('ekle:'+s.ad,'kalp'+(s.kayitli?' on':''),fa('fa-heart'),`aria-label="${s.ad} favorilere ekle"`)}
  <div class="bil"><small>${s.b}${t>1?` · ${n+1} / ${t}`:''}</small><h2>${s.ad}</h2><p>${fa('fa-star')} ${s.puan} · ${s.yer} · ${s.km} · ${s.ek} · ${s.acik?'açık':'kapalı'}</p><span class="bs"${oz('yer')}>Boş saatler</span><div class="saat">${s.saat.map(x=>d('yer:'+s.ad+':'+x,'',x)).join('')}</div></div></article>`;};
const ykL=a=>YK[a].map((x,n,l)=>ykK(x,n,l.length)).join('');
const yil=n=>`<span class="yk-yil">${fa('fa-star').repeat(n)}</span>`;
const A10={ciz:()=>({koyu:1,ic:`<div class="aa-hero yk-hero"><div class="yk-gal" data-yl>${ykL('Salon')}</div>${d('panel:ara','yk-ara',`${fa('fa-magnifying-glass')}<span>Nerede çalışmak istersin?</span>`,oz('arama'))}
  <div class="yk-tur">${[['Salon','fa-dumbbell'],['Pilates','fa-child-reaching'],['Yüzme','fa-person-swimming'],['Boks','fa-hand-fist']].map((x,i)=>d('yktur:'+x[0],i?'':'on',fa(x[1])+x[0])).join('')}</div></div><div class="aa-ic">${d('git:liste1','btn','Tüm Spor Salonları','style="width:100%;margin-top:16px"')}
  ${bas('Bugünkü planın')}${fk('panel:seans',R.dambil,B.siradaki,'19.30 · dambıl ve bench gerekir','width:100%;height:190px')}
  ${bas('Neden gidiyorsun?')}${dnKart(300)}
  ${bas('Bu hafta sevilenler','','','sevilen')}${yat([[0,'Bu hafta 64 kişi'],[1,'Bu hafta 41 kişi'],[2,'Bu hafta 38 kişi']].map(x=>fk(x[0]?'panel:salon:'+x[0]:'git:detay1',SALON[x[0]].r,SALON[x[0]].ad,x[1],'width:212px;height:270px')).join(''))}
  ${bas('Arkadaşların ne dedi?','','','yorum')}${yat([['Ece Arslan',5,0,'Akşam 8’den sonra rahatlıyor, bench için sıra beklemedim.'],['Mert',4,2,'Kulvarlar geniş. Soyunma odası hafta sonu kalabalık.']].map(x=>`<div class="aa-fk yk-yor" style="${bg(SALON[x[2]].r)}"><span class="yz">${yil(x[1])}<b>${x[3]}</b><small>${x[0]} · ${SALON[x[2]].ad}</small></span></div>`).join(''))}
  ${bas('Antrenörler','git:liste2','Tümü','antrenorsaat')}${yat(ANT.map(antKart).join(''))}
  ${bas('Salona gitmeden')}${cift(fk('panel:programlarim',R.mekik,'Evde devam et','Programın 2. haftası','height:190px')+fk('panel:rota',R.yol,'Caddebostan Sahil Parkuru','Rotalar · 5,5 km','height:190px','rota'))}</div>`}),
  ey:{yktur:(e,b,a)=>{tek(b);const l=q(e,'[data-yl]');l.innerHTML=ykL(a);l.scrollLeft=0;},
    yer:(e,b,a)=>{const [s,t]=a.split(':');const on=!b.classList.contains('on');b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));if(on)b.classList.add('on');bildir(e,on?`${s}, ${t}: yerin ayrıldı.`:`${t} kaydı iptal edildi.`,on?()=>b.classList.remove('on'):null);}}};

/* ───────── Künye: ad, fikir, kaynak uygulama ve halkası ─────────
   Halka: F fitness · T çok tutan, her kategori · O son dönemde ödüllü. 5. alan 1 ise sayfa açılamadı, arama özetinden okundu. */
const L={runna:'https://support.runna.com/en/articles/18490602-your-quick-guide-to-navigating-the-runna-app',join:'https://join.cc/cycling-tips/join-home-screen-just-got-a-major-upgrade',airbnb:'https://news.airbnb.com/product-releases/airbnb-2025-summer-release/',structured:'https://apps.apple.com/us/app/id1499198946',ada:'https://developer.apple.com/design/awards/',asa:'https://www.apple.com/newsroom/2026/12/apple-reveals-the-winners-of-the-2026-app-store-awards/',
  fitbod:'https://help.fitbod.me/hc/en-us/articles/360006269014-Muscle-Recovery',uber:'https://www.uber.com/us/en/newsroom/were-redesigning-the-uber-app-just-for-you/',duo:'https://blog.duolingo.com/new-duolingo-home-screen-design/',gentler:'https://apps.apple.com/us/app/id1576857102',pulse:'https://openai.com/index/introducing-chatgpt-pulse/',ghealth:'https://support.google.com/fitbit/answer/17068213',
  bevel:'https://help.bevel.health/en/articles/10417089',things:'https://apps.apple.com/us/app/id904237743',ahealth:'https://www.apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available/',hevy:'https://www.hevyapp.com/features/discovery-feed/',insta:'https://petapixel.com/2026/10/09/meta-tests-opening-instagram-and-facebook-directly-to-tiktok-style-vertical-video-feeds/',setlog:'https://www.scmp.com/lifestyle/entertainment/article/3350142/what-setlog-app-trending-hong-kong-and-south-korea',
  strava:'https://support.strava.com/en-us/articles/15401583-what-are-suggested-workouts',nb:'https://apps.apple.com/app/not-boring-camera/id6737783441',whoop:'https://www.whoop.com/us/en/thelocker/the-all-new-whoop-home-screen/',spotify:'https://newsroom.spotify.com/2020-03-09/get-to-your-favorites-faster-with-spotifys-new-home-screen/',out:'https://apps.apple.com/us/app/id6751584800',classpass:'https://help.classpass.com'};
const ALT=[
 {s:'hp',ad:'Hafta panosu',fikir:'Ana sayfa haftanın kendisi: güne dokun, o günün antrenmanı açılsın.',ilk:'Tam ekran video, bugünkü antrenman, 7 fotoğraflı gün',geri:'Haftayı tamamlama isteği',eksi:'Programı olmayan üyeye boş kalır',kim:[['Runna','F','Günün antrenmanı, sıradaki üç antrenman, program özeti',L.runna],['JOIN','F','Gün sütunları ve “nasılsın” ayarı',L.join],['Airbnb','T','Gün gün ilerleyen plan',L.airbnb],['Structured','O','Dinlenmeyi de plana koyan düzen (2026 Apple Design Award finalisti)',L.structured]],...A1},
 {s:'vh',ad:'Vücut haritası',fikir:'Uygulama bedenini gösterir: hazır kasa dokun, antrenmanını oradan kur.',ilk:'Büyük kas haritası, seçili kas, fotoğraflı hareketler',geri:'Renklerin her gün değişmesi',eksi:'Toparlanma yüzdesini hesaplayan kayıt henüz yok',kim:[['Fitbod','F','Kas toparlanma yüzdesi ve kasa göre hareket',L.fitbod,1],['Uber','T','En üstte tek soru, altında kısayol',L.uber],['Tide Guide','O','Ekranı kaplayan tek veri görseli',L.ada]],...A2},
 {s:'yl',ad:'Program yolu',fikir:'12 hafta tek bir yol: sıradaki durak bugünün antrenmanı.',ilk:'Seri, puan, fotoğraflı duraklar',geri:'Seri ve bir sonraki durak',eksi:'Serbest çalışan üyeye dar gelir',kim:[['Duolingo','T','Adım adım tek yol, üstte seri, arkadaşla görev',L.duo],['Runna','F','Haftalara bölünen program',L.runna],['Gentler Streak','O','Dinlenme günü seriyi bozmaz (2024 Apple Design Award)',L.gentler]],...A3},
 {s:'gk',ad:'Günün kartları',fikir:'Her gün beş kart; her kart tek karar ister, sonra biter.',ilk:'Ekranı kaplayan tek fotoğraf kart',geri:'Her sabah yenilenen deste',eksi:'Kart metinleri her gün üretilmeli',kim:[['ChatGPT Pulse','T','Sabah gelen, sonu olan kart destesi',L.pulse,1],['Google Health','F','Koçun hazırladığı günlük öneri',L.ghealth],['Bevel','O','Ölçümü yapılacak işe çevirme (2026 yılın Apple Watch uygulaması)',L.asa]],...A4},
 {s:'ga',ad:'Gün akışı',fikir:'Gün saat saat akar; boş aralığa antrenman yerleşir.',ilk:'Vakte göre değişen büyük fotoğraf, günün saatleri',geri:'Sabah, öğle ve akşam farklı içerik',eksi:'Uyku ve öğün verisi ister',kim:[['Structured','O','Saat çizelgesi ve tamamlama kutusu (2026 Apple Design Award finalisti)',L.structured],['Things 3','O','Akşamı ayrı düşünen gün listesi (2026 yılın Mac uygulaması)',L.things],['Airbnb','T','Saat saat gezi planı',L.airbnb],['Apple Health','F','Vakte göre değişen özet',L.ahealth]],...A5},
 {s:'ak',ad:'Antrenman akışı',fikir:'Arkadaşların ne yaptıysa ana sayfa o; beğendiğini programına ekle.',ilk:'İki arkadaş yan yana, ortak başlama',geri:'Arkadaşın yeni antrenmanı',eksi:'Arkadaşı olmayan üyede boş kalır',kim:[['Hevy','F','Antrenman akışı, programa ekleme',L.hevy,1],['Instagram','T','Üstte hikâye şeridi',L.insta,1],['setlog','O','Yakın arkadaşlarla ortak kare (2026 App Store Kültürel Etki)',L.asa],['Strava','O','Haftalık özet (2026 Google Play en iyi çoklu cihaz)',L.strava]],...A6},
 {s:'te',ad:'Tam ekran seans',fikir:'Yukarı kaydır, seansı gör, süresini çevir, başla.',ilk:'Tek seans, süre kadranı, büyük Başla',geri:'Haftalık yeni öneriler',eksi:'İlerleme geride kalır, iyi görsel ister',kim:[['TikTok ve Instagram','T','Dikey tam ekran akış',L.insta,1],['Strava','F','Haftalık kişisel antrenman önerisi',L.strava],['(Not Boring) Camera','O','Elle çevrilen kadran, iri düğme (2026 yılın iPhone uygulaması)',L.nb,1]],...A7},
 {s:'mp',ad:'Modüler pano',fikir:'Herkes kendi ana sayfasını kurar: kart ekler, taşır, kaldırır.',ilk:'Büyük fotoğraf üstünde üç kadran, altı kısayol',geri:'Kendi seçtiğin sayılar',eksi:'Ayarlamayan üye sıradan bir pano görür',kim:[['WHOOP','F','Üstte üç kadran',L.whoop,1],['Spotify','T','Altı kısayollu ızgara',L.spotify],['Bevel','O','Kart ekleme, sıralama, ilk düzene dönme (2026 yılın Apple Watch uygulaması)',L.bevel]],...A8},
 {s:'ee',ad:'Enerji eğrisi',fikir:'Günün enerjisi tek eğri: parmağını gezdir, en iyi saati bul.',ilk:'Saate göre değişen gökyüzü, büyük sayı, eğri',geri:'Eğrinin her gün değişmesi',eksi:'Saatlik tahmin için saat verisi şart',kim:[['Tide Guide','O','Tam ekran saatlik eğri, günle değişen renk (2026 Apple Design Award)',L.ada],['The Outsiders','F','Hazırlık puanı ve nedenleri',L.out],['Spotify','T','Günün saatine göre karşılama',L.spotify]],...A9},
 {s:'yk',ad:'Yakınında',fikir:'Önce yer: yakındaki salonu ve boş saatini gör, yerini ayır.',ilk:'Yana kayan tam ekran salon, boş saatler',geri:'Boş saatler ve arkadaş yorumları',eksi:'Evde çalışan üyeye uzak; canlı saat verisi ister',kim:[['ClassPass','F','Branşa, saate ve uzaklığa göre seçim',L.classpass,1],['Airbnb','T','Tek arama, kategori sekmeleri, büyük görselli kart',L.airbnb],['Letterboxd','O','Haftanın sevilenleri, arkadaş yorumu (2026 yılın Apple TV uygulaması)',L.asa]],...A10}
].map((a,i)=>({...a,no:i+1}));
const SIRALAMA=[[1,'Onaylı Bugün ekranına en yakın olan. Çekirdeği (hafta, antrenman, takvim, program) hazır; haftayı bitirme isteği geri getirir.'],[2,'Fit’i diğer uygulamalardan en çok ayıran ekran. Kas haritası ve set kaydı hazır; yalnız toparlanma yüzdesi hesabı eksik.'],[3,'Geri dönüşü en güçlü olan. Program ve puan hazır; seri bugün dinlenme gününde bozuluyor, kuralı değişmeli.'],[8,'Her üyeye uyar; kart düzenleme ve hazırlık puanı sıfırdan yapılacak.'],[5,'Günü iyi anlatır, uyku ve öğün kaydı ister.'],[4,'Görüntüsü güçlü; her gün yeni kart üretmek gerekir.'],[9,'En çarpıcı görüntü; saat verisi olmadan tahmin zayıf kalır.'],[10,'Salon arayan için çok iyi, günlük kullanım için zayıf.'],[7,'Keşif sekmesi olarak daha uygun.'],[6,'Yeterli arkadaş olmadan boş kalır; sonraki sürüme uygun.']];
const HA={F:'Fitness',T:'Trend',O:'Ödüllü'}, hl=h=>`<span class="hlk ${h}">${HA[h]}</span>`, kay=k=>`<a href="${k[3]}" target="_blank" rel="noopener">${k[0]}</a>${k[4]?'*':''}`;

/* ───────── Karşılık: her özelliğin Fit'teki yeri (ana-karsilik.js) ───────── */
const OZ={1:['hafta','seans','program','takvim','duzenle','saat','kisalt','nasil','challenge','arkadasplan','salon','bildirim'],
 2:['kasharita','hareket','ekipman','kur','arama','kashafta','toparlanma'],
 3:['program','hafta','seri','challenge','puan','olcum','gorev','birlikte','salon'],
 4:['seans','challenge','salon','kart','esneme','uyku','hazirlik','kaydet'],
 5:['seans','ogun','adim','uyku','bosluk','esneme','hazirlik','salon','antrenorsaat'],
 6:['takip','akis','hikaye','siralama','birlikte','kosu','muzik','challenge'],
 7:['seans','oneri','sure','kaydet','hareket','muzik'],
 8:['hazirlik','uyku','pano','su','ogun','seri','salon','muzik','arkadasplan'],
 9:['enerjisaat','hazirlik','uyku','ogun','saat','hareket'],
 10:['salon','arama','favori','yer','salonders','sevilen','yorum','antrenorsaat','rota']};
Object.keys(OZ).forEach(n=>OZ[n].push(n==='2'?'donusum3':'donusum'));
const SON={var:'Var',kismi:'Kısmen var',yok:'Yok'};
const ozRozet=k=>`<span class="ozr ${k.sonuc}">${SON[k.sonuc]}</span>`;
const ozIster=k=>k.sonuc==='var'?'':`<span class="ozr ister">${ISTER[k.ister]||'Eksik'}</span>`;
const altAd=id=>Object.keys(OZ).filter(n=>OZ[n].includes(id));
function ozTablo(no){const l=OZ[no].filter(x=>KR[x]),v=l.filter(x=>KR[x].sonuc==='var'),e=l.filter(x=>KR[x].sonuc!=='var').sort((a,b)=>(KR[a].sonuc==='yok'?0:1)-(KR[b].sonuc==='yok'?0:1));if(!l.length)return '';
  return `<div class="oz-kutu"><div class="oz-mod" data-om="${no}"></div><div class="oz-bas"><b>Fit’te karşılığı: ${l.length} özellikten ${v.length} tanesi hazır</b>${e.length?`<button type="button" class="oz-dg" data-oz-ac="${no}">Eksikleri telefonda göster</button>`:''}</div>
  ${e.length?`<div class="tablo-sar"><table class="tablo aa-tablo"><thead><tr><th>Eksik özellik</th><th>Durum</th><th>Ne ister</th><th>Ne eksik</th></tr></thead><tbody>${e.map(x=>`<tr><td class="kok">${KR[x].ad}</td><td>${ozRozet(KR[x])}</td><td>${ozIster(KR[x])}</td><td>${KR[x].eksik||''}</td></tr>`).join('')}</tbody></table></div>`:''}
  ${v.length?`<p class="oz-var"><b>Hazır olanlar:</b> ${v.map(x=>KR[x].ad).join(', ')}.</p>`:''}</div>`;}
const modSira=k=>{const i=MD.findIndex(m=>m.ad===k.modul);return i<0?(k.modul?90:99):i;};
function ozGenel(){const ids=Object.keys(KR).sort((a,b)=>modSira(KR[a])-modSira(KR[b])),el=document.getElementById('aaKarsilik');if(!el||!ids.length)return;
  const grup=(b,a,f)=>{const l=ids.filter(f);return l.length?`<h3 class="oz-h">${b} <span>${l.length}</span></h3><p class="aciklama">${a}</p><div class="tablo-sar"><table class="tablo aa-tablo"><thead><tr><th>Modül</th><th>Özellik</th><th>Durum</th><th>Bugün nerede</th><th>Ne eksik</th><th>Alternatif</th></tr></thead><tbody>${l.map(x=>{const k=KR[x];return `<tr><td>${k.modul||'<span class="ozr yok">Modülü yok</span>'}</td><td class="kok">${k.ad}</td><td>${ozRozet(k)}</td><td>${[k.uye&&'Üye: '+k.uye,k.admin&&'Yönetim: '+k.admin].filter(Boolean).join('<br>')||'Yok'}</td><td>${k.eksik||''}</td><td>${altAd(x).map(n=>`<a href="#alt-${n}">${n}</a>`).join(', ')}</td></tr>`;}).join('')}</tbody></table></div>`:'';};
  el.innerHTML=grup('Hem yeni ekran hem yeni veri ister','Bunlar ana sayfada çizilmeden önce karar ister.',x=>KR[x].sonuc!=='var'&&KR[x].ister==='ekran+veri')+grup('Yeni veri ister','Ekranı ya da yeri var; sayıyı üretecek kayıt yok.',x=>KR[x].sonuc!=='var'&&KR[x].ister==='veri')+grup('Yeni ekran ister','Verisi var; mobil ya da üye ekranı yok.',x=>KR[x].sonuc!=='var'&&KR[x].ister==='ekran')+grup('Karşılığı hazır olanlar','Ekranı da verisi de var.',x=>KR[x].sonuc==='var');}

/* ═════════ MODÜLLER · Fit sitesinde olmayan on bir ekran, her biri kendi ekranı ═════════
   Sıra ana-karsilik.js'teki AA_FIKIR ile aynı. Ekran çerçevesi, kartlar ve düğmeler ana sayfalarla ortak. */
const mUst=(ad,acik)=>`<div class="aa-ust ms-ust ${acik?'acik':''}">${d('mgeri','',fa('fa-arrow-left'),'aria-label="Ana sayfaya dön"')}<b>${ad}</b><span class="bosluk"></span>${d('panel:bildirim','',`${fa('fa-bell')}<span class="say">3</span>`,'aria-label="Bildirimler, 3 yeni"')}${d('git:menu-uye','',fa('fa-bars'),'aria-label="Menü"')}</div>`;
const mHero=(r,y,ic)=>`<div class="aa-hero" style="height:${y}px"><div class="foto" style="${bg(r)}"></div><div class="kaplama"></div>${ic}</div>`;
const mYz=(k,b,p)=>`<div class="ms-yz"><small>${k}</small><h2>${b}</h2>${p?`<p>${p}</p>`:''}</div>`;
const foto=(r,b,s,st,dg)=>`<div class="aa-fk" style="${bg(r)};${st}">${yz(b,s)}${dg||''}</div>`;
const gr=(l,v)=>`<div class="ee-gr">${l.map((x,i)=>`<div class="${i===v?'b':''}"><b>${x[1]}</b><i style="height:${x[2]}px"></i>${x[0]}</div>`).join('')}</div>`;

/* 1 Dönüşüm: figür 3B çizimdir (img/beden-*.webp, 7×3 kare). 0–5 başlangıçtan bugüne, sonra her hedef için 5 kare.
   Gerçek üründe bugünkü fotoğrafından üretilir; burada kimsenin fotoğrafı kullanılmaz. */
/* Ölçüler: [ad, başlangıç, bugün, hedef, birim, kaynak]. Yağ, kilo ve kas birbiriyle tutarlı örnek sayılardır. */
const SLN='Salon ölçümü (InBody), 6 Kasım', EDF='Enerji Defterim, 7 gün ortalaması';
const dSet=(k,y,m,p)=>[['Kilo',88,82.5,k,'kg',SLN],['Yağ oranı',27,20.5,y,'%',SLN],['Kas kütlesi',35.5,36.4,m,'kg',SLN],['Günlük protein',75,112,p,'g',EDF]];
const DH={dengeli:{ad:'Dengeli',kr:5,hf:{2:14,3:9,4:7},ol:dSet(80,16.5,37,135)},guc:{ad:'Güçlü',kr:10,hf:{2:32,3:24,4:18},ol:dSet(81,15.5,38,155)},ince:{ad:'İnce',kr:15,hf:{2:18,3:12,4:9},ol:dSet(76,13.5,36.6,130)}};
const sy=x=>(Math.round(x*10)/10).toLocaleString('tr-TR'), birim=(x,b)=>b==='%'?'%'+sy(x):`${sy(x)} ${b}`;
/* Üye evde tartıldıysa bugünkü kilo onunkidir. */
const dOl=e=>DH[e._h].ol.map(o=>o[0]==='Kilo'&&e._kg?[o[0],o[1],e._kg,o[3],o[4],'Kendi tartın, bugün']:o);
const dOran=o=>Math.max(0,Math.min(1,(o[2]-o[1])/(o[3]-o[1]))), dYuz=e=>{const l=dOl(e);return Math.max(1,Math.min(99,Math.round(l.reduce((t,o)=>t+dOran(o),0)/l.length*100)));};
const dIki=(k,y)=>`${sy(k)} kg · %${sy(y)} yağ`;
const dKalan=e=>{const k=dOl(e)[0],g=k[1]-k[2],l=k[2]-k[3];return `<span>${g>=0?'Verdiğin':'Aldığın'} <b>${sy(Math.abs(g))} kg</b></span><span>${l>0?`Kalan <b>${sy(l)} kg</b>`:'<b>Hedef kilondasın</b>'}</span>`;};
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'], dGun=n=>{const t=new Date(2026,10,6+Math.round(n));return `${t.getDate()} ${AYLAR[t.getMonth()]}`;};
const dKare=(k,a)=>`background-image:url('img/beden-${a||'on'}.webp?v=3');background-position:${k%7/6*100}% ${Math.floor(k/7)*50}%`;
const bd=(k,a,s)=>`<i class="bd ${s||''}" style="${dKare(k,a)}"></i>`;
function dCiz(e){const h=DH[e._h],y=dYuz(e),[kl,yg]=dOl(e),v=e._v,hf=h.hf[e._g]*7,son=h.kr+5,s=q(e,'[data-ds]');
  const ileri=v>y,o=ileri?(v-y)/(100-y):v/y,kr=ileri?(Math.round(o*5)?h.kr+Math.round(o*5):5):Math.round(o*5),ara=b=>ileri?b[2]+(b[3]-b[2])*o:b[1]+(b[2]-b[1])*o,gun=ileri?o*hf:(o-1)*84;
  e.querySelectorAll('[data-e^="dmod:"]').forEach(x=>x.classList.toggle('on',x.dataset.e==='dmod:'+e._m));
  s.className='dn-sahne dn-'+(e._m==='uc'?'uc3':e._m);
  s.innerHTML=e._m==='uc'?[['Başlangıç',0,-84,1],['Bugün',5,0,2],['Hedefin',son,hf,3]].map((x,i)=>d('dgit:'+[0,y,100][i],'dn-kisi'+(i===2?' hedef':''),`${bd(x[1],e._a)}<b>${x[0]}</b><small>${dGun(x[2])}</small><small>${dIki(kl[x[3]],yg[x[3]])}</small>`)).join('')
   :e._m==='zaman'?`<div class="dn-kisi tek${ileri?' hedef':''}">${bd(kr,e._a)}<b>${v===y?'Bugün':dGun(gun)}</b><small>${ileri?'Önerilen ':''}${dIki(ara(kl),ara(yg))}</small></div>`
   :`<div class="dn-kisi tek dn-kes">${bd(5,e._a,'alt')}${bd(son,e._a,'on')}<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="12" max="88" value="50" aria-label="Bugün ile hedefin arasında kaydır"><span class="dn-et"><b>Bugün</b><b>Hedefin</b></span></div>`;
  if(e._m==='ust'){const r=s.querySelector('input'),k=s.querySelector('.dn-kes'),f=()=>k.style.setProperty('--kes',r.value+'%');r.addEventListener('input',f);f();}
  q(e,'[data-dt]').innerHTML=e._m!=='zaman'||v===y?`<small>12 haftada bu kadar değiştin</small><h2>Hedefinin %${y}’${dEk(y)}</h2>`:ileri?`<small>Haftada ${e._g} antrenmanla</small><h2>${o===1?'Hedefin burası':'Buraya gidiyorsun'}</h2>`:`<small>12 hafta önceki sen ve sonrası</small><h2>${v===0?'Buradan başladın':'Böyle ilerledin'}</h2>`;
  const c=q(e,'[data-dr]');c.value=v;c.style.setProperty('--v',v+'%');c.style.setProperty('--b',y+'%');c.setAttribute('aria-valuetext',v===y?'Bugün':dGun(gun));
  q(e,'[data-dk]').innerHTML=dKalan(e);}
/* "%63’ündesin": son rakamın okunuşuna göre ek */
const dEk=n=>n%10?['','inde','sinde','ünde','ünde','inde','sında','sinde','inde','unda'][n%10]+(/a$/.test(['','e','e','e','e','e','a','e','e','a'][n%10])?'sın':'sin'):'ındasın';
function dAlt(e){const h=DH[e._h],hf=h.hf[e._g];
  const l=dOl(e);q(e,'[data-do]').innerHTML=`<div class="do-bas"><span></span><span>Başlangıç</span><b>Bugün</b><span>Hedef</span></div>`+l.map(o=>{const kal=Math.abs(o[3]-o[2]),var_=dOran(o)<1;return `<div class="do-satir"><div class="do-deg"><b>${o[0]}</b><span>${birim(o[1],o[4])}</span><b>${birim(o[2],o[4])}</b><span>${birim(o[3],o[4])}</span></div>${cubuk(Math.round(dOran(o)*100))}<div class="do-kay"><span>${o[5]}</span><span>${var_?(o[4]==='%'?`${sy(kal)} puan`:o[4]==='g'?`günde ${sy(kal)} g`:`${sy(kal)} kg`)+' kaldı':'Tamam'}</span></div></div>`;}).join('')+`<p class="do-not">%${dYuz(e)}, bu dört ölçünün ortalaması.</p><div class="do-tart"><span><b>Evde tartıldın mı?</b><small>Bugünkü kilonu kendin gir</small></span>${d('dkilo:-0.5','',fa('fa-minus'),'aria-label="Yarım kilo azalt"')}<b>${sy(l[0][2])}</b>${d('dkilo:0.5','',fa('fa-plus'),'aria-label="Yarım kilo artır"')}</div>`;
  q(e,'[data-dz]').innerHTML=`<small>${h.ad} hedefine</small><b>${dGun(hf*7)}</b><small>Önerilen plana göre ${hf} hafta sonra</small>`;}
const mDon={s:'dn',ciz:()=>({ic:`<div class="aa-hero dn-hero"><div class="foto" style="${bg(R.salonSb)}"></div><div class="dn-renk"></div><div class="dn-bas" data-dt></div>${d('daci','dn-aci',fa('fa-rotate'),'aria-label="Figürü döndür, şimdi önden"')}<div data-ds></div>
  <div class="dn-yol"><input type="range" min="0" max="100" data-dr aria-label="Başlangıçtan hedefe zamanda gez"><div data-dk></div></div><div class="seg dn-mod">${[['uc','Yan yana'],['zaman','Zamanda gez'],['ust','Üst üste']].map(x=>d('dmod:'+x[0],'',x[1])).join('')}</div></div><div class="aa-ic">
  ${bas('Ölçülerin')}<div data-do></div>
  ${bas('Nasıl görünmek istiyorsun?')}<div class="aa-uc">${Object.keys(DH).map((k,i)=>d('dhedef:'+k,'dn-hd'+(i?'':' on'),`${bd(DH[k].kr+5)}<b>${DH[k].ad}</b>`)).join('')}</div><p class="aa-alt dn-not">${fa('fa-wand-magic-sparkles')} Hedef hâlini, seçtiğin amaca ve ölçülerine göre yapay zekâ önerir.</p>
  ${bas('Ne zaman ulaşırsın?')}<div class="aa-foto-kart dn-tarih" style="${bg(R.yol)}"><div data-dz></div></div><div class="seg" style="margin-top:10px">${[2,3,4].map(x=>d('dgun:'+x,x===3?'on':'',`Haftada ${x}`)).join('')}</div>
  ${bas('Bugün bir adım daha')}${fk('panel:seans',R.dambil,B.siradaki,'19.30 · 32 dk · 6 hareket','width:100%;height:190px')}
  ${bas('12 haftan kare kare')}${yat([0,1,2,3,4,5].map(i=>d('dkare:'+i,'dn-kr',`${bd(i)}<small>${i===5?'Bugün':dGun((i-5)*16.8)}</small>`)).join(''))}
  <div class="aa-satir" style="margin-top:14px"><span class="aa-ik">${fa('fa-camera')}</span><span class="yazi"><b>Bu haftanın fotoğrafı</b><small>Yalnız sen görürsün</small></span>${d('dfoto','btn sm',ac('Ekle',fa('fa-check')+' Eklendi'),'style="flex:0 0 112px"')}</div></div>`}),
  kur:e=>{e._h='dengeli';e._m=e.dataset.bas||'uc';e._a='on';e._g=3;e._v=dYuz(e);q(e,'[data-dr]').addEventListener('input',x=>{e._v=+x.target.value;if(Math.abs(e._v-dYuz(e))<3)e._v=dYuz(e);e._m='zaman';dCiz(e);});dCiz(e);dAlt(e);},
  ey:{dmod:(e,b,a)=>{e._m=a;if(a!=='zaman')e._v=dYuz(e);dCiz(e);},dgit:(e,b,a)=>{e._m='zaman';e._v=+a;dCiz(e);},
    daci:e=>{const l=['on','capraz','yan'];e._a=l[(l.indexOf(e._a)+1)%3];q(e,'.dn-aci').setAttribute('aria-label',`Figürü döndür, şimdi ${{on:'önden',capraz:'çaprazdan',yan:'yandan'}[e._a]}`);dCiz(e);},
    dhedef:(e,b,a)=>{tek(b);e._h=a;e._m='uc';e._v=dYuz(e);dCiz(e);dAlt(e);q(e,'.dn-kisi.hedef').classList.add('cizim');q(e,'.aa-kay').scrollTo({top:0,behavior:'smooth'});bildir(e,`${DH[a].ad} amacına göre yeni hedef önerildi.`);},
    dkilo:(e,b,a)=>{const n=Math.round((dOl(e)[0][2]+ +a)*10)/10;if(n<60||n>110){bildir(e,'Kilonu kontrol et.');return;}e._kg=n;const k=q(e,'.aa-kay'),t=k.scrollTop;e._v=dYuz(e);dCiz(e);dAlt(e); k.scrollTop=t;},
    dgun:(e,b,a)=>{tek(b);e._g=+a;dCiz(e);dAlt(e);},
    dkare:(e,b,i)=>{e._m='zaman';e._v=Math.round(dYuz(e)*i/5);dCiz(e);q(e,'.aa-kay').scrollTo({top:0,behavior:'smooth'});},
    dfoto:(e,b)=>bildir(e,b.classList.toggle('on')?'Bu haftanın fotoğrafı eklendi.':'Fotoğraf kaldırıldı.')}};

/* Dönüşüm, fotoğraflı: üye kendi fotoğrafını yükler, hedef hâlini amacına ve ölçülerine göre yapay zekâ önerir.
   Fotoğraf seçilir, yapıştırılır ya da telefonun üstüne bırakılır; küçültülüp yalnız bu tarayıcıda saklanır, hiçbir yere gönderilmez.
   Üye hedef fotoğrafı yüklemez. Örnek fotoğrafın önerisi hazırdır; başka fotoğrafta yeri, yapay zekâ bağlanana dek boş durur. */
/* Örnek: bugün beyaz tişörtlü. Siyah tişörtlü gerçek fotoğraf 3. ekranda, hedefe ulaşılan gün; 2. ekranda aynı karenin mavi hâli önerinin yerini tutar. */
const FB='img/donusum-ben-bugun.webp?v=3', FO='img/donusum-ben.webp';
const fSak={al:k=>{try{return localStorage.getItem('dadaDonusum-'+k)||'';}catch(x){return '';}},koy:(k,u)=>{try{u.startsWith('data:')?localStorage.setItem('dadaDonusum-'+k,u):localStorage.removeItem('dadaDonusum-'+k);}catch(x){}}};
const fTel=()=>[...document.querySelectorAll('.ekran.df')];
const fOneri=f=>f===FB?FO:'';
const fSon=f=>fSak.al('ulas')||fOneri(f);
const fUlasYay=u=>{fSak.koy('ulas',u);fTel().forEach(e=>{e._uf=u;if(e._s==='ulastin')fCiz(e);});};
const fYay=f=>{fSak.koy('bugun',f);DNF=f;document.querySelectorAll('[data-dnk]').forEach(x=>x.innerHTML=dnIki());fTel().forEach(e=>{e._f=f;e._hf=fOneri(f);e._uf=fSon(f);if(e._s!=='ciziliyor')fCiz(e);});};
/* Dosyayı küçültüp iki telefona birden koyar. */
function fAl(e,dosya,ad){if(!dosya||!dosya.type.startsWith('image/')){bildir(e,'Bir fotoğraf seç.');return;}
  const u=URL.createObjectURL(dosya),g=new Image();g.onerror=()=>{URL.revokeObjectURL(u);bildir(e,'Bu dosya açılamadı. JPG ya da PNG dene.');};
  g.onload=()=>{const o=Math.min(1,1500/Math.max(g.naturalWidth,g.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(g.naturalWidth*o);c.height=Math.round(g.naturalHeight*o);c.getContext('2d').drawImage(g,0,0,c.width,c.height);URL.revokeObjectURL(u);const v=c.toDataURL('image/jpeg',.86);
    if(ad==='ulas'){fUlasYay(v);fGit(e,'ulastin');bildir(e,'Tebrikler, hedefine ulaştın.');}else{fYay(v);bildir(e,'Fotoğrafın eklendi.');}};g.src=u;}
const fSec=(ad,ik,yazi,sinif,ek)=>`<label class="btn ${sinif}">${fa(ik)} ${yazi}<input type="file" accept="image/*" ${ek||''} data-fs="${ad}"></label>`;
/* Üyenin fotoğrafında üst boşluk olmayabilir: net hâli başlığın altından başlar, üstü aynı fotoğrafın bulanığıyla dolar. */
const fFoto=u=>u?`<div class="df-f df-bos" style="${bg(u)}"></div><div class="df-f df-net${u===FO?' ben':u===FB?' benb':''}" style="${bg(u)}"></div>`:'';
const fBugun=e=>e._f?fFoto(e._f):`<div class="df-bekle">${fa('fa-person')}<b>Sen burada olacaksın</b>${fSec('bugun','fa-image','Fotoğraf ekle','cam sm')}</div>`;
const fUlas=e=>e._uf?fFoto(e._uf):`<div class="df-bekle">${fa('fa-trophy')}<b>Ulaştığın günkü fotoğrafın burada olacak</b>${fSec('ulas','fa-image','Fotoğraf ekle','cam sm')}</div>`;
/* Kutlama: [sol %, üst px, renk, açı] */
const KUT=[[4,184,0,20],[13,206,1,-30],[23,180,2,48],[33,212,0,-14],[43,186,1,32],[54,206,2,-42],[64,178,0,12],[73,210,1,56],[83,184,2,-22],[94,202,0,38],[66,118,1,24],[74,142,0,-50]];
const fHedef=e=>e._hf?`<div class="df-oner">${fFoto(e._hf)}</div><span class="df-etiket"><b>${fa('fa-wand-magic-sparkles')} Yapay zekâ önerisi</b><small>Amacın: ${DH[e._h].ad}</small></span>`:`${e._f?`<div class="df-f df-bos" style="${bg(e._f)}"></div>`:''}<div class="df-bekle">${fa('fa-wand-magic-sparkles')}<b>Önerilen hâlin burada görünecek</b></div>`;
const fEt=(a,t,k,y,w)=>`<div class="df-et ${w}"><b>${a} <i>${t}</i></b><small>${dIki(k,y)}</small></div>`;
const fKip=m=>[['yan','Yan yana'],['kay','Kaydırarak']].map(x=>d('fmod:'+x[0],x[0]===m?'on':'',x[1])).join('');
const fTut=e=>{const r=q(e,'.df-kay>input');if(r){const f=()=>q(e,'.df-kay').style.setProperty('--kes',r.value+'%');r.addEventListener('input',f);f();}};
function fCiz(e){const k=q(e,'.aa-kay'),h=DH[e._h],y=dYuz(e),[kl,yg]=dOl(e),hf=h.hf[e._g]*7;
  if(e._s==='yukle')k.innerHTML=`<div class="aa-hero df-hero df-yuk">${e._f?fFoto(e._f):''}<div class="kaplama"></div><div class="dn-bas"><small>1. adım</small><h2>${e._f?'Fotoğrafın hazır':'Bugünkü hâlini ekle'}</h2></div><div class="df-kose">${e._f?'':fa('fa-person')}</div>
   <div class="df-alt"><div class="aa-ikili">${fSec('bugun','fa-image',e._f?'Değiştir':'Galeriden seç','cam')}${fSec('bugun','fa-camera','Fotoğraf çek','cam','capture="user"')}</div></div></div><div class="aa-ic">
   ${bas('Amacını seç')}<div class="seg">${Object.keys(DH).map(x=>d('fhedef:'+x,x===e._h?'on':'',DH[x].ad)).join('')}</div>
   <p class="aa-alt dn-not">${fa('fa-wand-magic-sparkles')} Hedef fotoğrafı gerekmez. Yapay zekâ, bugünkü fotoğrafından önerir.</p>
   ${d('fizin','aa-satir df-izin'+(e._iz?' on':''),`<span class="yazi"><b>Fotoğrafımı yapay zekâ işlesin</b><small>Yalnız sen görürsün, istediğinde silersin</small></span><span class="aa-kutu">${fa('fa-check')}</span>`)}
   ${d('fyap','btn ana',fa('fa-wand-magic-sparkles')+' Hedef hâlimi öner','style="width:100%;margin-top:14px"')}
   ${bas('İyi sonuç için')}<div class="aa-liste">${[['fa-person','Baştan dize kadar görün'],['fa-sun','Işık önünden gelsin'],['fa-shirt','Üstüne oturan bir şey giy']].map(x=>`<div class="aa-satir"><span class="aa-ik">${fa(x[0])}</span><span class="yazi"><b>${x[1]}</b></span></div>`).join('')}</div></div>`;
  else if(e._s==='ciziliyor')k.innerHTML=`<div class="aa-hero df-hero df-tam">${fFoto(e._f)}<div class="kaplama"></div><i class="df-tara"></i><div class="dn-bas"><small>2. adım</small><h2>Önerin hazırlanıyor</h2></div><div class="df-alt"><b data-fy>Duruşun okunuyor</b><div class="aa-cubuk df-ilerle"><i></i></div>${d('fiptal','btn cam','Vazgeç','style="width:100%;margin-top:16px"')}</div></div>`;
  else if(e._s==='ulastin'){const m=e._f?e._m:'yan',gun=dGun(hf),sure=12+h.hf[e._g],r=h.ol;
   k.innerHTML=`<div class="aa-hero df-hero df-tam"><div class="df-${m}${e._uf?'':' bekler'}"><div class="df-y bugun">${fBugun(e)}</div><div class="df-y hedef">${fUlas(e)}</div>${m==='kay'?`<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="0" max="100" value="32" aria-label="İlk fotoğrafın ile şimdiki hâlin arasında kaydır">`:''}</div><div class="kaplama"></div>
   <div class="df-kutla${e._kut?' dus':''}" aria-hidden="true">${KUT.map((x,i)=>`<i class="r${x[2]}" style="left:${x[0]}%;top:${x[1]}px;--a:${x[3]}deg;animation-delay:${i*45}ms"></i>`).join('')}</div>
   <div class="dn-bas"><small>${gun} · ${sure} haftada</small><h2>Hedefine ulaştın</h2></div>${d('fpay','dn-aci',fa('fa-share-nodes'),'aria-label="Paylaş"')}
   <div class="df-alt"><div class="df-etler">${fEt('İlk fotoğrafın','6 Kasım',r[0][2],r[1][2],'')}${fEt('Şimdi',gun,r[0][3],r[1][3],'hedef')}</div><div class="df-yol" style="--b:100%"><i></i></div><div class="df-kalan"><span>Verdiğin <b>${sy(r[0][1]-r[0][3])} kg</b></span><span><b>${fa('fa-check')} ${h.ad} hedefin tamam</b></span></div><div class="seg">${fKip(m)}</div></div></div><div class="aa-ic">
   <div class="aa-ikili">${d('fpay','btn ana',fa('fa-share-nodes')+' Paylaş')}${d('fyeni','btn','Yeni hedef seç')}</div>
   ${bas('Başladığın günden bugüne')}<div class="do-bas do-fark"><span></span><span>Başlangıç</span><b>Şimdi</b><span>Fark</span></div>${r.map(o=>{const f=o[3]-o[1];return `<div class="do-satir"><div class="do-deg do-fark"><b>${o[0]}</b><span>${birim(o[1],o[4])}</span><b>${birim(o[3],o[4])}</b><span>${f<0?'−':'+'}${sy(Math.abs(f))} ${o[4]==='%'?'puan':o[4]}</span></div><div class="do-kay"><span>${o[4]==='g'?EDF:'Salon ölçümü (InBody), '+gun}</span></div></div>`;}).join('')}
   ${bas('Ulaştığın günkü fotoğrafın')}<div class="aa-ikili">${fSec('ulas','fa-camera',e._uf?'Değiştir':'Fotoğraf ekle','')}${d('fusil','btn',fa('fa-trash-can')+' Sil')}</div></div>`;e._kut=false;fTut(e);}
  else{const et=(a,t,c,w)=>fEt(a,t,kl[c],yg[c],w);
   k.innerHTML=`<div class="aa-hero df-hero df-tam"><div class="df-${e._m}${e._hf?'':' bekler'}"><div class="df-y bugun">${fBugun(e)}</div><div class="df-y hedef">${fHedef(e)}</div>${e._m==='kay'?`<span class="dn-tut"><i>${fa('fa-left-right')}</i></span><input type="range" min="0" max="100" value="50" aria-label="Bugün ile önerilen hâlin arasında kaydır">`:''}</div><div class="kaplama"></div>
   <div class="dn-bas"><small>12 haftada bu kadar değiştin</small><h2>Hedefinin %${y}’${dEk(y)}</h2></div>${d('fyukle','dn-aci',fa('fa-camera'),'aria-label="Fotoğrafı değiştir"')}
   <div class="df-alt"><div class="df-etler">${et('Bugün','6 Kasım',2,'')}${et('Önerilen hâlin',dGun(hf),3,'hedef')}</div><div class="df-yol" style="--b:${y}%"><i></i></div><div class="df-kalan">${dKalan(e)}</div><div class="seg">${fKip(e._m)}</div></div></div><div class="aa-ic">
   <p class="aa-alt dn-not" style="margin-top:2px!important">${fa('fa-wand-magic-sparkles')} Hedef hâlini, seçtiğin amaca ve ölçülerine göre yapay zekâ önerir.</p>
   ${bas('Ölçülerin')}<div data-do></div>${bas('Ne zaman ulaşırsın?')}<div class="aa-foto-kart dn-tarih" style="${bg(R.yol)}"><div data-dz></div></div><div class="seg" style="margin-top:10px">${[2,3,4].map(x=>d('dgun:'+x,x===e._g?'on':'',`Haftada ${x}`)).join('')}</div>
   <div class="df-vardin">${fa('fa-trophy')}<b>Hedefine ulaştın mı?</b><small>O günkü fotoğrafını yükle, ilk fotoğrafınla karşılaştır.</small>${fSec('ulas','fa-image','Fotoğrafını yükle','ana')}</div>
   ${bas('Bugün bir adım daha')}${fk('panel:seans',R.dambil,B.siradaki,'19.30 · 32 dk · 6 hareket','width:100%;height:190px')}
   ${bas('Fotoğrafın')}<div class="aa-ikili">${d('fyukle','btn',fa('fa-camera')+' Yenisini ekle')}${d('fsil','btn',fa('fa-trash-can')+' Sil')}</div></div>`;
   dAlt(e);fTut(e);}
  k.querySelectorAll('[data-fs]').forEach(i=>i.addEventListener('change',()=>{if(i.files[0])fAl(e,i.files[0],i.dataset.fs);}));}
/* 2. ekran kaydırarak, 3. ekran yan yana açılır. */
const fAcik=s=>s==='ulastin'?'yan':'kay';
const fGit=(e,s)=>{clearTimeout(e._t1);clearTimeout(e._t2);e._s=s;e._m=fAcik(s);e._kut=s==='ulastin';fCiz(e);const k=q(e,'.aa-kay');k.style.scrollBehavior='auto';k.scrollTop=0;k.style.scrollBehavior='';};
const mFot={s:'dn df',ciz:()=>({ic:''}),kur:e=>{e._h='dengeli';e._g=3;e._m=fAcik(e.dataset.bas);e._f=fSak.al('bugun')||FB;e._hf=fOneri(e._f);e._uf=fSon(e._f);e._iz=false;e._s=e.dataset.bas||'sonuc';fCiz(e);},
  ey:{fmod:(e,b,a)=>{e._m=a;fCiz(e);},fpay:e=>bildir(e,e._uf?'Karşılaştırman paylaşıma hazır.':'Önce ulaştığın günkü fotoğrafını ekle.'),fyeni:e=>{fGit(e,'yukle');bildir(e,'Yeni hedefin için amacını seç.');},
    fusil:e=>{if(!e._uf){bildir(e,'Silinecek fotoğraf yok.');return;}const o=e._uf;fUlasYay('');bildir(e,'Fotoğrafın silindi.',()=>fUlasYay(o));},fyukle:e=>fGit(e,'yukle'),fiptal:e=>fGit(e,'yukle'),fhedef:(e,b,a)=>{tek(b);e._h=a;},fizin:(e,b)=>{e._iz=b.classList.toggle('on');},
    fyap:e=>{if(!e._f){bildir(e,'Önce fotoğrafını ekle.');return;}if(!e._iz){bildir(e,'Devam etmek için izin kutusunu işaretle.');return;}fGit(e,'ciziliyor');e._t1=setTimeout(()=>{const y=q(e,'[data-fy]');if(y)y.textContent=`${DH[e._h].ad} amacına göre hazırlanıyor`;},1200);e._t2=setTimeout(()=>fGit(e,'sonuc'),2600);},
    dkilo:(e,b,a)=>{const n=Math.round((dOl(e)[0][2]+ +a)*10)/10;if(n<60||n>110){bildir(e,'Kilonu kontrol et.');return;}e._kg=n;const k=q(e,'.aa-kay'),t=k.scrollTop;fCiz(e); k.scrollTop=t;},
    dgun:(e,b,a)=>{e._g=+a;const k=q(e,'.aa-kay'),t=k.scrollTop;fCiz(e);k.scrollTop=t;},
    fsil:e=>{if(!e._f){bildir(e,'Silinecek fotoğraf yok.');return;}const o=e._f;e._iz=false;fYay('');fGit(e,'yukle');bildir(e,'Fotoğrafın silindi.',()=>{fYay(o);fGit(e,'sonuc');});}}};

/* 3 Arkadaşlar */
const MB=[['E','Ece Arslan','19.30 · Bacak günü','19.30'],['S','Selin','18.00 · Mobilite','18.00'],['C','Can','20.30 · Üst vücut','20.30']];
const mArk={ciz:()=>({ic:mHero(R.ikili,430,mYz(B.tarih,'Üç arkadaşın bugün antrenmanda'))+`<div class="aa-ic">${bas('Bugün kim çalışıyor?')}<div class="aa-liste">${MB.map((x,i)=>`<div class="aa-satir">${av(x[0])}<span class="yazi"><b>${x[1]}</b><small>${x[2]}</small></span>${d('mkatil:'+i,'btn sm',ac('Katıl',fa('fa-check')+' Katıldın'),'style="flex:0 0 112px"')}</div>`).join('')}</div>
  ${bas('Yeni bitirenler')}${yat([['Mert','Sahil koşusu · 5,5 km',R.yol],['Ece','Sırt ve Kol · 41 dk',R.barfiks],['Can','Şınavda yeni rekor: 22',R.yerSinav]].map(x=>foto(x[2],x[0],x[1],'width:212px;height:236px',d('malkis:'+x[0],'aa-arti',ikAc('fa-hands-clapping','fa-check'),`aria-label="${x[0]} için alkış"`))).join(''))}
  ${bas('Bugünün ortak karesi')}<div class="aa-cift">${foto(R.halter,'Ece','07.40','height:150px')}${foto(R.mat,'Selin','12.15','height:150px')}${foto(R.sinav,'Can','16.50','height:150px')}${d('mkare','aa-fk sec',yz(ac('Kareni ekle','Sen'),ac('Senden bir kare eksik','17.10')),`style="${bg(R.dambil)};height:150px"`)}</div>
  ${bas('Tanıyor olabilirsin')}<div class="aa-liste">${[['B','Bora','Kuvvet Atölyesi’ne gidiyor'],['D','Defne','30 Günde Hareket Alışkanlığı’nda']].map(x=>`<div class="aa-satir">${av(x[0])}<span class="yazi"><b>${x[1]}</b><small>${x[2]}</small></span>${d('mtakip:'+x[1],'btn sm',ac('Takip et',fa('fa-check')+' Takiptesin'),'style="flex:0 0 124px"')}</div>`).join('')}</div></div>`}),
  ey:{mkatil:(e,b,a)=>{const on=b.classList.toggle('on'),x=MB[a];bildir(e,on?`Saat ${x[3]} için ${x[1].split(' ')[0]} ile birliktesin.`:'Katılımın geri alındı.');},
    malkis:(e,b,a)=>bildir(e,b.classList.toggle('on')?`${a} alkışını gördü.`:'Alkışını geri aldın.'),
    mkare:(e,b)=>bildir(e,b.classList.toggle('on')?'Karen eklendi, ortak kare tamam.':'Karen kaldırıldı.'),
    mtakip:(e,b,a)=>bildir(e,b.classList.toggle('on')?`${a} artık listende.`:`${a} listenden çıktı.`)}};

/* 3 Hazırlık puanı */
const MH={6:[66,'Bugün hafif çalış'],7:[78,'Bugün antrenman için iyi'],8:[84,'Bugün zorlayabilirsin']};
const mhHalka=s=>`<div class="ms-halka">${kadran(MH[s][0]/100,'#26B4EE')}<b>${MH[s][0]}</b><span>100 üzerinden</span></div><h2>${MH[s][1]}</h2>`;
const mHaz={ciz:()=>({ic:mHero(R.nefes,480,`<div class="ms-orta" data-mh>${mhHalka(7)}</div>`)+`<div class="aa-ic">${bas('Dün gece kaç saat uyudun?')}<div class="seg">${[6,7,8].map(x=>d('muyku:'+x,x===7?'on':'',x+' saat')).join('')}</div>
  ${bas('Puanı ne belirledi?')}${[['Uyku','7 sa 10 dk',86],['Kas toparlanması','Üst vücut hazır',92],['Son 7 günün yükü','Dengeli',74],['Dinlenme nabzı','58 · her zamanki gibi',70]].map((x,i)=>`<div class="ms-pay"><div><b>${x[0]}</b><span ${i?'':'data-mu'}>${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}
  ${bas('Bugün ne yapmalı?')}${cift(fk('panel:seans',R.dambil,B.siradaki,'Planın · 32 dk','height:200px')+fk('panel:hareket:kopru',R.yerde,'Hafif bir gün','Esneme ve köprü','height:200px'))}
  ${bas('Son 7 gün')}<div class="aa-foto-kart" style="${bg(R.kosucular)}"><span>Ortalama <b>76</b></span>${gr(EH.map(x=>[x[0],x[1],(x[1]-40)*1.9]),6)}</div></div>`}),
  ey:{muyku:(e,b,a)=>{tek(b);q(e,'[data-mh]').innerHTML=mhHalka(a);const u=q(e,'[data-mu]');u.textContent=a+' saat';u.closest('.ms-pay').querySelector('.aa-cubuk i').style.width=({6:58,7:86,8:96})[a]+'%';}}};

/* 4 Kas toparlanma */
const mkBilgi=k=>{const y=KAS[k]||90;return `<span><small>Seçili kas</small><b>${sade(V().kaslar[k].ad)}</b></span><span class="ms-yuz">%${y}</span><span class="ms-sz">${y>=90?'Çalışmaya hazır':y>=55?'Hafif çalış':'Bugün dinlensin'}</span>`;};
const mkHar=k=>(V().kaslar[k].hareketler||[]).filter(h=>H()[h]).slice(0,3).map(hSatir).join('')||'<p class="aa-alt" style="font-size:15px">Bu kas için ayrı hareket yok.</p>';
const mKas={s:'vh',ciz:()=>({ic:`<div class="aa-hero" style="height:590px"><div class="foto" style="${bg(R.salonSb)}"></div><div class="vh-renk"></div><div class="vh-sahne2 ms-govde" data-mg>${harita('on',yogKas(),'gogus')}${harita('arka',yogKas(),'gogus')}</div><div class="vh-lej ms-lej"><span><i style="background:#26B4EE"></i>Hazır</span><span><i style="background:#CFEBF8"></i>Toparlanıyor</span><span><i style="background:#F0A060"></i>Dinlensin</span></div><div class="ms-sec" data-mp>${mkBilgi('gogus')}</div></div><div class="aa-ic">
  ${bas('Bu kas için hareketler')}<div class="aa-liste" data-mk>${mkHar('gogus')}</div>
  ${bas('Ne zaman hazır olur?')}<div class="aa-liste">${[['Baldır','Yarın 07.00',72,R.kosu],['Sırt altı','Yarın 10.00',66,R.sirtUzan],['Kalça','Yarın 18.00',46,R.core],['Arka bacak','Yarın 20.00',44,R.yerde]].map(x=>`<div class="aa-satir">${kf(x[3])}<span class="yazi"><b>${x[0]}</b><small style="margin-bottom:8px">${x[1]}</small>${cubuk(x[2])}</span><b>%${x[2]}</b></div>`).join('')}</div>
  ${bas('Hazır kaslarınla')}${fk('panel:seans',R.dambil,B.siradaki,'Göğüs, sırt ve kol · 32 dk','width:100%;height:190px')}</div>`}),
  ey:{},tik:(e,h)=>{const p=h.closest('[data-mg] .an-bolge');if(!p)return false;const k=p.dataset.kas;if(!V().kaslar[k])return true;e.querySelectorAll('[data-mg] .secili').forEach(x=>x.classList.remove('secili'));e.querySelectorAll(`[data-mg] [data-kas="${k}"]`).forEach(x=>x.classList.add('secili'));q(e,'[data-mp]').innerHTML=mkBilgi(k);q(e,'[data-mk]').innerHTML=mkHar(k);return true;}};

/* 5 Günün kartları */
const moSay=e=>{const n=e.querySelectorAll('[data-mo]').length,a=e.querySelectorAll('[data-mo].al').length;q(e,'[data-ms]').innerHTML=mYz('Her sabah 07.00’de yenilenir',n?`Bugün için ${n} önerin var`:'Bugünlük bu kadar',a?`${a} tanesini aldın.`:'Al ya da geç, sen seç.');};
const moKart=(k,i)=>`<div class="aa-fk ms-oneri" data-mo="${i}" style="${bg(k.r)}"><span class="etiket">${k.et}</span><span class="yz"><b>${k.b}</b><small>${k.p}</small></span><div class="aa-ikili">${d('mgec:'+i,'btn cam sm','Geç')}${d('mal:'+i,'btn ana sm',ac('Bugüne al',fa('fa-check')+' Bugünde'))}</div></div>`;
const mKrt={ciz:()=>({ic:mHero(R.sahilSabah,330,`<div data-ms></div>`)+`<div class="aa-ic"><div data-ml>${KART.map(moKart).join('')}</div>${bas('Yarın hangi kartlar gelsin?')}<div class="aa-uc">${[['Antrenman',1,R.mekik],['Toparlanma',1,R.yerde],['Uyku',1,R.nefes],['Beslenme',0,R.tabak],['Etkinlikler',0,R.kosucular],['Spor Salonları',1,R.gym]].map(x=>d('cipac','aa-fk sec'+(x[1]?' on':''),yz(x[0]),`style="${bg(x[2])};height:118px"`)).join('')}</div></div>`}),
  kur:moSay,ey:{mal:(e,b)=>{const k=b.closest('[data-mo]');b.classList.toggle('on');k.classList.toggle('al');moSay(e);},
    mgec:(e,b)=>{const k=b.closest('[data-mo]'),s=k.nextSibling,l=k.parentNode;k.remove();moSay(e);bildir(e,'Kart geçildi.',()=>{l.insertBefore(k,s);moSay(e);});}}};

/* 6 Gün çizelgesi: 1 saat 66 px; iş saatleri kısaltılmış çizilir. */
const MS=66, mBoy=x=>x[2]==='İş'?MS:x[1]*MS;
const MG=[[7,1,'Uyandın','7 sa 10 dk uyku',R.sahilSabah],[8,1,'Kahvaltı','420 kcal',R.kahvalti],[9,3.5,'İş','12.30’a kadar'],[12.5,1,'Öğle yürüyüşü','20 dk',R.yuruyus],[13.5,3.5,'İş','17.00’ye kadar'],[17,2.5,'','',0,['Esneme 10 dk','Yürüyüş 15 dk','Nefes 5 dk']],[19.5,1,B.siradaki,'32 dk · 6 hareket',R.dambil],[20.5,2,'','',0,['Soğuma 10 dk','Kitap 20 dk']],[22.5,1,'Uykuya hazırlık','Yarın dinlenme günü',R.gece]];
const mUst2=i=>MG.slice(0,i).reduce((t,x)=>t+mBoy(x),0);
const mgKut=(x,i)=>{const st=`top:${mUst2(i)}px;height:${mBoy(x)-6}px;`;
  if(x[5])return `<div class="mg-bos" data-mb="${i}" style="${st}"><b>${eSa(x[0])} – ${eSa(x[0]+x[1])} boş</b><div>${x[5].map(y=>d(`mkoy:${i}:${y}`,'btn sm',y)).join('')}</div></div>`;
  return x[4]?(x[2]===B.siradaki?d('panel:seans','aa-fk mg-kut',yz(x[2],x[3]),`style="${st}${bg(x[4])}"`):`<div class="aa-fk mg-kut" style="${st}${bg(x[4])}">${yz(x[2],x[3])}</div>`):`<div class="mg-kut mg-is" style="${st}"><b>${x[2]}</b><small>${x[3]}</small></div>`;};
const mCiz={ciz:()=>({ic:mHero(R.yol,340,mYz(B.tarih,'Bugün iki boşluğun var','Birine kısa bir hareket koy.'))+`<div class="aa-ic"><div class="mg" style="height:${mUst2(MG.length)}px">${MG.map((x,i)=>`<span class="mg-sa" style="top:${mUst2(i)}px">${eSa(x[0])}</span>`).join('')}${MG.map(mgKut).join('')}<i class="mg-simdi" style="top:${mUst2(5)+.17*MS}px"></i></div>${d('panel:ayar','btn','Antrenman saatimi değiştir','style="width:100%;margin-top:16px"')}</div>`}),
  ey:{mkoy:(e,b,a)=>{const [i,ad]=a.split(':'),k=q(e,`[data-mb="${i}"]`),es=k.outerHTML,r={Esneme:R.esneme,Yürüyüş:R.patika,Nefes:R.nefes,Soğuma:R.yerde,Kitap:R.mat}[ad.split(' ')[0]],x=MG[i];
    k.outerHTML=`<div class="aa-fk mg-kut" data-my="${i}" style="top:${mUst2(+i)+(+i===5?MS/2:0)}px;height:${MS}px;${bg(r)}">${yz(ad,'Yeni eklendi')}${d('mcik:'+i,'aa-arti',fa('fa-xmark'),`aria-label="${ad} kaldır"`)}</div>`;e['_b'+i]=es;bildir(e,`${ad} çizelgene eklendi.`);},
    mcik:(e,b,i)=>{q(e,`[data-my="${i}"]`).outerHTML=e['_b'+i];bildir(e,'Boşluk yeniden açıldı.');}}};

/* 7 Süre ayarı */
const mSure=(e,dk)=>{e._dk=dk=Math.max(15,Math.min(45,dk));const n=dk<20?3:dk<28?4:dk<32?5:6,ek=dk>=40?1:0;q(e,'[data-md]').textContent=dk;
  e.querySelectorAll('[data-e^="mdk:"]').forEach(x=>x.classList.toggle('on',x.dataset.e==='mdk:'+dk));
  q(e,'[data-mn]').textContent=n<6?`${6-n} hareket çıktı. Ana hareketler kaldı.`:ek?'Her harekete bir set eklendi.':'Planın olduğu gibi.';
  q(e,'[data-mh]').innerHTML=SEANS.map((h,i)=>[h,i]).map(([h,i])=>{const v=i<n,set=`${+h[2][0]+ek}${h[2].slice(1)}`;return `<div class="aa-satir ${v?'':'ms-cik'}">${kf(HR[h[0]])}<span class="yazi"><b>${h[1]}</b><small>${v?`${set} · ${h[3]}`:'Bu sürede yok'}</small></span></div>`;}).join('');};
const mSur={ciz:()=>({ic:mHero(R.dambil,540,`<div class="ms-yz"><small>Bugünkü antrenman</small><h2>${B.siradaki}</h2><div class="ms-say">${d('mart:-5','',fa('fa-minus'),'aria-label="5 dakika kısalt"')}<span><b data-md>32</b> dk</span>${d('mart:5','',fa('fa-plus'),'aria-label="5 dakika uzat"')}</div><div class="seg">${[15,20,32,45].map(x=>d('mdk:'+x,x===32?'on':'',x+' dk')).join('')}</div></div>`)+`<div class="aa-ic">${bas('Bu sürede ne var?')}<p class="aa-alt" data-mn style="font-size:15px;margin-bottom:6px"></p><div class="aa-liste" data-mh></div>${d('git:fit-egzersiz','btn ana',fa('fa-play')+' Başla','style="width:100%;margin-top:18px"')}</div>`}),
  kur:e=>mSure(e,32),ey:{mart:(e,b,a)=>{const y=e._dk+ +a;if(y<15||y>45)bildir(e,y<15?'En kısa antrenman 15 dakika.':'En uzun antrenman 45 dakika.');mSure(e,y);},mdk:(e,b,a)=>mSure(e,+a)}};

/* 8 Antrenman müziği */
const ML={Isınma:[110,R.mat,[['Sabah Hattı','Kuzey Hattı','3.12'],['Yavaş Aç','Mavi Oda','2.58'],['İlk Adım','Liman','3.30']]],Kuvvet:[128,R.portre,[['Demir Ritim','Kuzey Hattı','3.24'],['Son Set','Taş Plak','2.47'],['Ağır Çekim','Liman','3.51']]],Koşu:[160,R.kosucular,[['Sahil Temposu','Mavi Oda','3.05'],['Uzun Yol','Taş Plak','4.02'],['Son Kilometre','Kuzey Hattı','2.39']]],Soğuma:[90,R.nefes,[['Derin Nefes','Liman','4.10'],['Akşam Üstü','Mavi Oda','3.44'],['Dingin','Taş Plak','3.18']]]};
function mMuz(e){const l=ML[e._t],p=l[2][e._p];q(e,'.aa-hero>.foto').style.backgroundImage=`url('${l[1]}')`;q(e,'[data-mc]').innerHTML=`<small>${e._c?'Çalıyor':'Duraklatıldı'} · dakikada ${l[0]} vuruş</small><h2>${p[0]}</h2><p>${p[1]} · ${p[2]}</p>`;q(e,'[data-e="mcal"]').innerHTML=fa(e._c?'fa-pause':'fa-play');
  q(e,'[data-mz]').innerHTML=l[2].map((x,i)=>d('mparca:'+i,'aa-satir'+(i===e._p?' ms-calan':''),`<span class="aa-ik">${fa(i===e._p&&e._c?'fa-volume-high':'fa-music')}</span><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span><span>${x[2]}</span>`)).join('');}
const mMus={ciz:()=>({ic:mHero(R.portre,520,`<div class="ms-yz"><div data-mc></div><div class="ms-cal">${d('mgit:-1','',fa('fa-backward-step'),'aria-label="Önceki parça"')}${d('mcal','ana','','aria-label="Çal ya da duraklat"')}${d('mgit:1','',fa('fa-forward-step'),'aria-label="Sonraki parça"')}</div></div>`)+`<div class="aa-ic">${bas('Antrenmanının temposu')}<div class="aa-cift">${Object.keys(ML).map(k=>d('mtempo:'+k,'aa-fk sec'+(k==='Kuvvet'?' on':''),yz(k,ML[k][0]+' vuruş'),`style="${bg(k==='Kuvvet'?R.halter:ML[k][1])};height:118px"`)).join('')}</div>
  ${bas('Sıradaki parçalar')}<div class="aa-liste" data-mz></div>${bas('Antrenman sırasında')}${d('mkis','aa-satir on',`<span class="yazi"><b>Dinlenmede sesi kıs</b><small>Set başlayınca eski sesine döner</small></span><span class="aa-kutu">${fa('fa-check')}</span>`)}${d('mkis','aa-satir',`<span class="yazi"><b>Tempoyu harekete uydur</b><small>Koşuda hızlanır, esnemede yavaşlar</small></span><span class="aa-kutu">${fa('fa-check')}</span>`)}</div>`}),
  kur:e=>{e._t='Kuvvet';e._p=0;e._c=true;mMuz(e);},
  ey:{mcal:e=>{e._c=!e._c;mMuz(e);},mgit:(e,b,a)=>{e._p=(e._p+ +a+3)%3;e._c=true;mMuz(e);},mparca:(e,b,a)=>{if(e._p===+a)e._c=!e._c;else{e._p=+a;e._c=true;}mMuz(e);},mtempo:(e,b,a)=>{tek(b);e._t=a;e._p=0;e._c=true;mMuz(e);},mkis:(e,b)=>b.classList.toggle('on')}};

/* 9 Kendi panosu: 8. ana sayfanın kartları ve düzenleme düğmeleri */
const mPan={s:'mp',ciz:()=>({ic:mHero(R.kettlebell,320,mYz('Kartları öne al, sona al ya da kaldır','Ana sayfanı kendin diz'))+`<div class="aa-ic"><div class="aa-bas"><h3 class="bas">Panon</h3>${d('duzenle','',ac(fa('fa-check')+' Bitti',fa('fa-pen')+' Düzenle'))}</div><div class="mp-izgara duzenle" data-mi>${['seans','hafta','donusum','seri','su','enerji','salon'].map(modK).join('')}</div>${bas('Panona ekle')}<div data-me></div>${d('sifirla','btn',fa('fa-rotate-left')+' İlk düzene dön','style="width:100%;margin-top:20px"')}</div>`}),kur:A8.kur,ey:A8.ey};

/* 10 Enerji eğrisi: 9. ana sayfanın eğrisi, altında haftanın en güçlü saatleri */
const mEgr={s:'ee',ciz:()=>({ic:A9.ciz().ic.split('<div class="aa-ic">')[0]+`<div class="aa-ic">${bas('Bugünün en iyi üç saati')}<div class="aa-uc">${[[19.5,R.dambil],[18.5,R.halat],[10,R.kosu]].map(([s,r],i)=>d('esaat:'+s,'aa-fk sec'+(i?'':' on'),yz(eSa(s),'Enerji '+Math.round(eg(s))),`style="${bg(r)};height:156px"`)).join('')}</div><p class="aa-alt" data-ep style="font-size:15px;margin-top:12px">19.30 bugünün en iyi saati. Planın zaten burada.</p>
  ${bas('Hafta boyunca en güçlü saatin')}<div class="aa-foto-kart" style="${bg(R.patika)}"><span>Çoğunlukla <b>18.30 – 19.30</b> arası</span>${gr([['Pzt','18.30',84],['Sal','19.00',72],['Çar','18.30',78],['Per','19.30',86],['Cum','19.30',92],['Cmt','11.00',66],['Paz','10.30',70]],4)}</div>
  ${bas('Eğriyi ne değiştirir?')}<div class="aa-uc">${[['Uyku','7 sa 10 dk',R.nefes],['Son antrenman','Dün, bacak',R.halter],['Son öğün','16.15',R.tabak]].map(x=>foto(x[2],x[0],x[1],'height:150px')).join('')}</div></div>`}),kur:A9.kur,ey:A9.ey};

const MODU=[mFot,mDon,mArk,mHaz,mKas,mKrt,mCiz,mSur,mMus,mPan,mEgr];
/* Beslendiği modüller ve eklenecekler: ana-karsilik.js, AA_BES (FIKIR ile aynı sıra) */
const besD=z=>`<em class="bes-d ${z}">${z==='h'?'Hazır':'Bağlanacak'}</em>`;
const besL=b=>`<ul class="bes">${b.besle.map(([a,n,z])=>`<li><span><b>${a}</b> ${n}</span>${besD(z)}</li>`).join('')}</ul>`;
const ekL=b=>`<ul class="ekl">${b.ekle.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const zorE=b=>`<em class="zor z${b.zor[0]}">${b.zor}</em>`;
function besTablo(){const B=window.AA_BES||[],F=window.AA_FIKIR||[],el=document.getElementById('aaBesle');if(!el)return;const ba=n=>`<a href="#modul-${n}">${F[n-1].ad}</a>`;
  el.innerHTML=`<div class="tablo-sar"><table class="tablo aa-tablo bes-t"><thead><tr><th>Modül</th><th>Beslendiği modüller</th><th>Eklenmesi gerekenler</th><th>Zorluk</th></tr></thead><tbody>${B.map((b,i)=>`<tr><td class="kok">${ba(i+1)}</td><td>${besL(b)}</td><td>${ekL(b)}</td><td>${zorE(b)}<small>${b.neden}</small></td></tr>`).join('')}</tbody></table></div>`;
  document.getElementById('aaOrtak').innerHTML=`<div class="tablo-sar"><table class="tablo aa-tablo"><thead><tr><th>Parça</th><th>Bekleyen modüller</th></tr></thead><tbody>${[...(window.AA_ORT||[])].sort((a,b)=>b[1].length-a[1].length).map(([p,l])=>`<tr><td class="kok">${p}</td><td>${l.map(ba).join(', ')}</td></tr>`).join('')}</tbody></table></div>`;}
const fikirAlt=f=>Object.keys(OZ).filter(n=>f.oz.some(i=>OZ[n].includes(i)));
const bulA=e=>e.dataset.aa[0]==='m'?MODU[parseInt(e.dataset.aa.slice(1))-1]:ALT[e.dataset.aa-1];
function mEkran(a,i,ad,bas){const c=a.ciz();return `<div class="tel aa-tel"><div class="ekran aa ms ${a.s||''}" data-aa="m${i+1}${bas==='ulastin'?'c':bas?'b':''}" ${bas?`data-bas="${bas}"`:''} style="${vars}">
  <div class="durum acik">17:10<span class="sag">${fa('fa-signal')}${fa('fa-wifi')}${fa('fa-battery-full')}</span></div><div class="aa-kay">${c.ic}</div>${mUst(ad)}${nav().replace('data-e="tepe"','data-e="mgeri"').replace('class="sec"','class=""')}<div class="ev"></div></div></div>`;}
EY.mgeri=e=>{if(e.classList.contains('dn-ac')){e.remove();return;}const f=window.AA_FIKIR[parseInt(e.dataset.aa.slice(1))-1];goster('tasarimlar','alt-'+(fikirAlt(f)[0]||f.oneri));};
/* ───────── Ana sayfalardaki Dönüşüm kartı ─────────
   Dokununca modülün kendi ekranı aynı telefonda açılır; fotoğraf değişince kartlar da değişir. */
let DNF=fSak.al('bugun')||FB;
const dnE={_h:'dengeli',_g:3};
const dnBas=()=>{const y=dYuz(dnE);return `Hedefinin %${y}’${dEk(y)}`;}, dnKal=()=>{const k=dOl(dnE)[0];return `${sy(k[2]-k[3])} kg kaldı`;}, dnGun=()=>dGun(DH.dengeli.hf[3]*7);
function dnIki(){const o=DNF&&fOneri(DNF),y=(u,c,ad,ik)=>`<i class="${c}"${u?` style="${bg(u)}"`:''}>${u?'':fa(ik)}</i>`;
  return y(DNF,'sol','','fa-camera')+y(o,'sag','','fa-wand-magic-sparkles')+`<em class="sol">Bugün</em><em class="sag">Önerilen hâlin</em>`;}
const dnKart=(h,alt,ek)=>d('don:1','aa-fk dnk',`<span class="dnk-iki" data-dnk>${dnIki()}</span><span class="yz"><b>${dnBas()}</b><small>${alt||`${dnKal()}. ${dnGun()}’ta hedefindesin.`}</small><span class="dol"><i style="width:${dYuz(dnE)}%"></i></span></span>`,`style="height:${h}px;width:100%;${ek||''}"${oz('donusum')}`);
const dnUc=()=>d('don:2','aa-fk dnk dnk3',`<span class="dnk-uc">${[['Başlangıç',0],['Bugün',5],['Hedefin',DH.dengeli.kr+5]].map(x=>`<span>${bd(x[1])}<em>${x[0]}</em></span>`).join('')}</span><span class="yz"><b>${dnBas()}</b><small>12 haftada 5,5 kg verdin. ${dnKal()}.</small><span class="dol"><i style="width:${dYuz(dnE)}%"></i></span></span>`,`style="height:372px;width:100%"${oz('donusum3')}`);
const dnSay=()=>`<section class="te-say te-don"${oz('donusum')}><span class="dnk-iki" data-dnk>${dnIki()}</span><div class="te-yz"><span class="eyebrow">Dönüşümün</span><h2>${dnBas()}</h2><p>${dnKal()}. Bugünkü antrenman seni ${dnGun()} hedefine yaklaştırır.</p></div><div class="te-kon">${d('don:1','btn ana',fa('fa-left-right')+' Dönüşümümü aç')}</div></section>`;
EY.don=(e,b,a)=>{const i=a-1,t=e.closest('.aa-tel'),s=document.createElement('template');kapat(e);t.querySelectorAll('.dn-ac').forEach(x=>x.remove());s.innerHTML=mEkran(MODU[i],i,AA_FIKIR[i].ad);
  const y=s.content.querySelector('.ekran');y.classList.add('dn-ac');y.dataset.aa=`m${a}k`;t.appendChild(y);kurE(y);if(a==='1'&&y._f!==DNF){y._f=DNF;y._hf=fOneri(DNF);fCiz(y);}};
/* Yapıştırma (Cmd+V) ve sürükleyip bırakma */
document.addEventListener('paste',ev=>{const p=document.getElementById('moduller'),x=[...(ev.clipboardData?.items||[])].find(y=>y.type.startsWith('image/'));if(!x||p.hidden)return;ev.preventDefault();const e=fTel()[1];fAl(e,x.getAsFile());e.closest('.mod').scrollIntoView({block:'start',behavior:'smooth'});});
['dragover','drop'].forEach(t=>document.addEventListener(t,ev=>{const e=ev.target.closest?.('.mod')?.querySelector('.ekran.df');if(!e)return;ev.preventDefault();if(t==='drop'&&ev.dataTransfer.files[0])fAl(ev.target.closest('.ekran.df')||e,ev.dataTransfer.files[0]);}));
function modulSayfa(){const el=document.getElementById('aaModuller');if(!el)return;
  el.innerHTML=(window.AA_FIKIR||[]).map((f,i)=>`<article class="mod${f.adim?' genis':''}${f.adim&&f.adim.length>2?' uc':''}" id="modul-${i+1}">${f.adim?f.adim.map(([bas,ad])=>`<figure><figcaption>${ad}</figcaption>${mEkran(MODU[i],i,f.ad,bas)}</figure>`).join(''):mEkran(MODU[i],i,f.ad)}<div class="mod-yazi"><h2>${f.ad}</h2><p>${f.ne}.</p><dl>${f.kullanim?`<div><dt>Telefonda nasıl kullanılır</dt><dd><ol class="mod-adim">${f.kullanim.map(x=>`<li>${x}</li>`).join('')}</ol></dd></div>`:''}<div><dt>Hangi ana sayfada</dt><dd>${fikirAlt(f).map(n=>`<a href="#alt-${n}">${n}. ${ALT[n-1].ad}</a>`).join(fikirAlt(f).length>4?', ':'<br>')||`Henüz hiçbirinde. Önerim: <a href="#alt-${f.oneri}">${f.oneri}. ${ALT[f.oneri-1].ad}</a>`}</dd></div><div><dt>Beslendiği modüller</dt><dd>${besL(AA_BES[i])}</dd></div><div><dt>Eklenmesi gerekenler</dt><dd>${ekL(AA_BES[i])}</dd></div><div><dt>Zorluk</dt><dd>${zorE(AA_BES[i])} ${AA_BES[i].neden}.</dd></div></dl>${f.not?`<small class="mod-not">${f.not}</small>`:''}</div></article>`).join('');}

/* ───────── Sekmeler: Modüller, Tasarımlar, Kıyas. Bağlantılar doğru sekmeyi açar. ───────── */
const SEK_AD=['moduller','tasarimlar','kiyas'];
/* Modüller sekmesinin kendi ölçeği var; telefonlar burada daha büyük başlar. Dar ekranda karta sığar. */
let mOlc='.8';try{mOlc=localStorage.getItem('aaModOlcek')||mOlc;}catch(e){}
function modOlcek(){const s=document.getElementById('moduller'),ac=!s.hidden,k=s.querySelector('.mod');let v=+mOlc;
  if(ac&&k&&innerWidth<=640)v=Math.min(v,(k.clientWidth-32)/412);s.style.setProperty('--olcek',v);
  const g=ac?mOlc:document.documentElement.style.getPropertyValue('--olcek').trim();document.querySelectorAll('.olcek button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===g));}
document.addEventListener('click',ev=>{const b=ev.target.closest('.olcek button');if(!b||document.getElementById('moduller').hidden)return;ev.stopPropagation();mOlc=b.dataset.o;try{localStorage.setItem('aaModOlcek',mOlc);}catch(e){}modOlcek();},true);
window.addEventListener('resize',modOlcek);window.addEventListener('load',modOlcek);
function goster(ad,hedef){SEK_AD.forEach(x=>{const s=x===ad;document.getElementById(x).hidden=!s;const b=document.getElementById('sek-'+x);b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;});modOlcek();
  if(ad==='tasarimlar')document.querySelectorAll('#tasarimlar .hp-video').forEach(v=>v.paused&&v.play().catch(()=>{}));
  const h=hedef&&document.getElementById(hedef);if(h)h.scrollIntoView({block:'start'});}
function adres(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;if(SEK_AD.includes(id)){goster(id);return;}const h=document.getElementById(id),s=h&&h.closest('[role="tabpanel"]');if(s)goster(s.id,id);}
function sekmeler(){document.querySelectorAll('[role="tab"]').forEach((b,i,l)=>{b.addEventListener('click',()=>{goster(SEK_AD[i]);history.replaceState(null,'','#'+SEK_AD[i]);});
    b.addEventListener('keydown',ev=>{const y={ArrowRight:1,ArrowLeft:-1}[ev.key];if(!y)return;const n=l[(i+y+l.length)%l.length];n.focus();n.click();});});
  document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a)return;ev.preventDefault();history.pushState(null,'',a.getAttribute('href'));adres();});
  window.addEventListener('popstate',adres);window.addEventListener('load',adres);}

/* ───────── Basım ───────── */
function sayfa(){
  const t=document.getElementById('aaKiyas');
  t.innerHTML=`<thead><tr><th>Alternatif</th><th>Ana fikir</th><th>${hl('F')}</th><th>${hl('T')}</th><th>${hl('O')}</th><th>İlk ekranda</th><th>Geri getiren</th><th>Zayıf yanı</th></tr></thead><tbody>${ALT.map(a=>`<tr><td class="kok"><a href="#alt-${a.no}">${a.no}. ${a.ad}</a></td><td>${a.fikir}</td>${['F','T','O'].map(h=>`<td>${a.kim.filter(k=>k[1]===h).map(kay).join(', ')}</td>`).join('')}<td>${a.ilk}</td><td>${a.geri}</td><td>${a.eksi}</td></tr>`).join('')}</tbody>`;
  document.getElementById('aaSira').innerHTML=`<thead><tr><th>Sıra</th><th>Alternatif</th><th>Neden</th></tr></thead><tbody>${SIRALAMA.map((x,i)=>`<tr><td>${i+1}</td><td class="kok"><a href="#alt-${x[0]}">${x[0]}. ${ALT[x[0]-1].ad}</a></td><td>${x[1]}</td></tr>`).join('')}</tbody>`;
  document.getElementById('aaGaleri').innerHTML=ALT.map(a=>`<article class="gal" id="alt-${a.no}"><h2>${a.no}. ${a.ad}</h2>${ekran(a)}<button type="button" class="oz-dg" data-oz-kapat="${a.no}">İşaretleri kapat</button></article>`).join('');
  document.getElementById('aaListe').innerHTML=ALT.map(a=>`<section class="sira" id="kiyas-${a.no}"><div class="sira-bas"><h2>${a.no}. ${a.ad}</h2><a class="oz-dg" href="#alt-${a.no}">Tasarımı gör</a></div><p class="aciklama">${a.fikir}</p>
   <div class="tablo-sar"><table class="tablo"><thead><tr><th>Uygulama</th><th>Halka</th><th>Alınan parça</th></tr></thead><tbody>${a.kim.map(k=>`<tr><td class="kok">${kay(k)}</td><td>${hl(k[1])}</td><td>${k[2]}</td></tr>`).join('')}</tbody></table></div>${ozTablo(a.no)}</section>`).join('');
  modulSayfa();
  document.querySelectorAll('.ekran.aa').forEach(kurE);
}
function kurE(e){const a=bulA(e);if(a.kur)a.kur(e);const k=e.querySelector('.aa-kay'),u=e.querySelector('.aa-ust'),dr=e.querySelector('.durum'),koyu=dr.classList.contains('acik');
    k.addEventListener('scroll',()=>{const son=k.querySelector('.te-son');if(son)e.classList.toggle('te-sonda',k.scrollTop>=son.offsetTop-2);const s=a.kaydi?a.kaydi(e,k):k.scrollTop>(koyu?60:4);u.classList.toggle('kaydi',s);if(koyu)dr.classList.toggle('acik',!s);},{passive:true});}
document.addEventListener('click',ev=>{const y=ev.target.closest('.aa-kopya');if(y){kopyaTik(y,ev.target);return;}
  const e=ev.target.closest('.ekran.aa');if(!e)return;const a=bulA(e);if(a.tik&&a.tik(e,ev.target))return;
  const b=ev.target.closest('[data-e]');if(!b)return;const [k,...r]=b.dataset.e.split(':');const f=a.ey[k]||EY[k];if(f)f(e,b,r.join(':'));});
document.addEventListener('input',ev=>{if(!ev.target.matches('[data-ara]'))return;ev.target.parentNode.querySelector('[data-al]').innerHTML=aListe(ev.target.value.trim());});
document.addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;document.querySelectorAll('.aa-kopya,.dn-ac').forEach(x=>x.remove());document.querySelectorAll('.ekran.aa').forEach(kapat);});
/* Eksik özellik işaretleri: düğme Kıyas'ta, işaretler Tasarımlar'daki telefonda. */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-oz-ac],[data-oz-kapat]');if(!b)return;const n=b.dataset.ozAc||b.dataset.ozKapat,on=!!b.dataset.ozAc;document.getElementById('alt-'+n).classList.toggle('oz-acik',on);if(on){goster('tasarimlar','alt-'+n);history.pushState(null,'','#alt-'+n);}});
/* Video: baştaki ve sondaki boş kareler atlanır, sporcu kadrajın ortasında tutulur. Video oynamazsa altındaki fotoğraf görünür. */
const VKARE=[[1.6,20],[4,34],[6,43],[8,46],[10,53],[11.2,58]];
document.addEventListener('timeupdate',ev=>{const v=ev.target;if(!v.matches||!v.matches('.hp-video'))return;const t=v.currentTime;
  if((t<1.6||t>11.2)&&v.seekable.length&&v.seekable.end(0)>6&&!v.seeking){v.currentTime=1.8;return;}
  let i=1;while(i<VKARE.length-1&&t>VKARE[i][0])i++;const [a,p]=VKARE[i-1],[b,r]=VKARE[i];v.style.objectPosition=`${p+(r-p)*Math.min(1,Math.max(0,(t-a)/(b-a)))}% center`;v.classList.toggle('oyn',t>=1.6&&t<=11.4);},true);
/* Bu dosya sayfanın sonunda yüklenir: önce [data-kok] yuvaları oluşur, sonra kok.js DOMContentLoaded'da onları basar. */
/* ───────── Modüller: Fit hub'ının menüsüyle aynı ad, sıra ve ikon (AA_MOD) ─────────
   Hangi ana sayfada hangi modül var, telefondaki düğmelerin gittiği yerden okunur. Alt çubuk sayılmaz. */
const modYer=a=>{const m=MD.find(m=>(m.git||[]).some(g=>a===g||a.startsWith(g+':')));return m&&m.ad;};
function modTablo(){const el=document.getElementById('aaModul');if(!el||!MD.length)return;const V={},K={};
  for(let n=1;n<=10;n++){const l=[...document.querySelectorAll(`[data-aa="${n}"] .aa-kay [data-e],[data-aa="${n}"] .yl-ust [data-e]`)].filter(b=>!b.closest('.kesfet')).map(b=>b.dataset.e);K[n]=new Set([...document.querySelectorAll(`[data-aa="${n}"] .kesfet [data-e]`)].map(b=>modYer(b.dataset.e)).filter(Boolean));if(n===4)KART.forEach(k=>l.push(k.e[1]));V[n]=new Set(l.map(modYer).filter(Boolean));}
  const no=Object.keys(V),menu=MD.filter(m=>m.yer!=='Hesap');
  el.innerHTML=`<div class="tablo-sar"><table class="tablo aa-tablo oz-mt"><thead><tr><th>Modül</th><th>Sitede yeri</th>${no.map(n=>`<th><a href="#alt-${n}">${n}</a></th>`).join('')}</tr></thead><tbody>${MD.map(m=>{const h=no.some(n=>V[n].has(m.ad)||K[n].has(m.ad));return `<tr><td class="kok">${fa(m.ikon)} ${m.ad}${h?'':' <span class="ozr yok">Hiçbirinde yok</span>'}</td><td>${m.yer}</td>${no.map(n=>`<td>${V[n].has(m.ad)?`<span class="oz-tik">${fa('fa-check')}<span class="gizli">Kendi bölümü var</span></span>`:K[n].has(m.ad)?'<small>Keşfet</small>':''}</td>`).join('')}</tr>`;}).join('')}</tbody></table></div>`;
  document.querySelectorAll('[data-om]').forEach(x=>{const n=x.dataset.om,var_=MD.filter(m=>V[n].has(m.ad)),yok=menu.filter(m=>!V[n].has(m.ad)&&!K[n].has(m.ad)),dis=OZ[n].filter(i=>KR[i]&&!KR[i].modul);
    x.innerHTML=`<p><b>Kendi bölümü olan modüller:</b> ${var_.map(m=>m.ad).join(', ')||'yok'}.</p><p>${yok.length?`<b>Yeri olmayan modüller:</b> ${yok.map(m=>m.ad).join(', ')}.`:`Sitedeki ${menu.length} modülün kalanı en alttaki Keşfet bölümünde; eksik modül yok.`}</p>${dis.length?`<p><b>Sitede olmayan yeni fikirler:</b> ${dis.map(i=>KR[i].ad).join(', ')}.</p>`:''}`;});}

function fikirTablo(){const el=document.getElementById('aaFikir');if(!el)return;
  el.innerHTML=`<div class="tablo-sar"><table class="tablo aa-tablo"><thead><tr><th>Fikir</th><th>Ne yapar</th><th>Ne gerekir</th><th>Alternatif</th></tr></thead><tbody>${(window.AA_FIKIR||[]).map(f=>`<tr><td class="kok">${f.ad}</td><td>${f.ne}</td><td>${f.gerek}</td><td>${Object.keys(OZ).filter(n=>f.oz.some(i=>OZ[n].includes(i))).map(n=>`<a href="#alt-${n}">${n}</a>`).join(', ')||'Henüz yok'}</td></tr>`).join('')}</tbody></table></div>`;}
sayfa();ozGenel();modTablo();besTablo();sekmeler();
})();
