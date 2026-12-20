/* Fit ana sayfa alternatifleri: 10 tam ekran, hepsi kaydırılır ve her düğmesi çalışır.
   Renk, yazı, alt çubuk ve kart dili kok.css'ten gelir. Var olan ekranlar (salonlar, antrenörler,
   egzersiz paneli, anatomi, müzik, menü) kok.js'in bastığı hâliyle kopyalanıp açılır; burada yeniden çizilmez. */
(function(){
const M=window.DADA_MARKA.fit, B=M.bugun;
const fa=(n,ek)=>`<i class="fa-solid ${n}" ${ek||''} aria-hidden="true"></i>`;
const F=id=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop`;
const R={gym:F('1534438327276-14e5300c3a48'),pilates:F('1518611012118-696072aa579a'),havuz:F('1530549387789-4c1017266635'),
  nefes:F('1506126613408-eca07ce68773'),halter:F('1517836357463-d25dfeac3438'),esneme:F('1544367567-0f2fcb009e0b'),grup:F('1518310383802-640c2de311b2'),
  merdiven:F('1538805060514-97d9cc17730c'),barfiks:F('1541534741688-6078c6bfb5c5'),core:F('1571019613454-1cb2f99b2d8b'),kosu:F('1476480862126-209bfaa8edc8'),
  yuruyus:F('1487956382158-bb926046304a'),mat:F('1552196563-55cd4e45efb3'),squat:F('1574680096145-d05b474e2155'),dambil:F('1581009146145-b5ef050c2e1e'),
  halat:F('1599058917212-d750089bc07e'),sinav:F('1571019614242-c5c5dee9f50b'),yol:F('1502224562085-639556652f33')};
const bg=u=>`background-image:url('${u}')`;
const vars=`--m:${M.renk};--m-koyu:${M.koyu};--m-derin:${M.derin};--m-tint:${M.tint};--m-cizgi:${M.cizgi};--logo:url('${M.logo}')`;
/* d(eylem, sınıf, içerik, ek): basılabilir her şey buradan geçer. */
const d=(e,c,ic,ek)=>`<button type="button" class="${c||''}" data-e="${e}" ${ek||''}>${ic}</button>`;
const bas=(t,e,et)=>`<div class="aa-bas"><h3 class="bas">${t}</h3>${e?d(e,'',`${et} ${fa('fa-chevron-right')}`):''}</div>`;
const satir=(e,sol,b,s,sag)=>d(e,'aa-satir',`${sol}<span class="yazi"><b>${b}</b><small>${s}</small></span>${sag===undefined?fa('fa-chevron-right'):sag}`);
const ik=n=>`<span class="aa-ik">${fa(n)}</span>`;
const kf=u=>`<span class="aa-kf" style="${bg(u)}"></span>`;
const av=h=>`<span class="avatar">${h}</span>`;
const cubuk=y=>`<div class="aa-cubuk"><i style="width:${y}%"></i></div>`;
const ac=(a,k)=>`<span class="k">${a}</span><span class="a">${k}</span>`;
const ikAc=(a,k)=>`<span class="k">${fa(a)}</span><span class="a">${fa(k)}</span>`;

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
/* Salon ve antrenörler kok-veri.js'ten okunur; ad, puan, semt, fiyat ve saat listelerle hep aynı kalır. Yalnız uzaklık ve boş saat burada. */
const SEK=[['1,2 km',['18.30','19.30','20.30']],['1,9 km',['18.00','19.15']],['14 km',['Yarın 07.30','Yarın 18.00']],['9 km',['Yarın 10.00','Yarın 19.00']],['Ankara',['Yarın 08.00','Yarın 18.30']],['İzmir',['Yarın 09.00','Yarın 20.00']]];
const SALON=M.liste1.kart.slice(0,6).map((k,i)=>({r:k[0],b:k[1][0]+k[1].slice(1).toLocaleLowerCase('tr'),...k[2],km:SEK[i][0],saat:SEK[i][1]}));
const ANT=[M.liste2.kisi,...(M.liste2.diger||[])];
const V=()=>window.ANATOMI_VERI||{kaslar:{},hareketler:{}};
const sade=s=>(s||'').replace(/\s*\([^)]*\)/g,'');
const H=()=>V().hareketler;
const HAREKET_IK={'dead-bug':'fa-person','kettlebell-swing':'fa-dumbbell','kopru':'fa-person','bant-cekme':'fa-grip-lines','bant-yana-acma':'fa-grip-lines','sinav':'fa-person','plank':'fa-person','hamle':'fa-person-walking'};
const hIk=s=>HAREKET_IK[s]||'fa-dumbbell';

function harita(yon,yog,sec){let s=(window.FIT_GOVDE||{})['erkek-'+yon]||'';
  s=s.replace(/<\?xml[^>]*\?>/,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<title[\s\S]*?<\/title>/g,'').replace(/<desc[\s\S]*?<\/desc>/g,'').replace(/\s(id|aria-labelledby|role|tabindex)="[^"]*"/g,'');
  return s.replace(/<path class="an-bolge"([^>]*?)data-kas="([^"]+)"/g,(t,a,k)=>`<path class="an-bolge ${yog&&yog[k]?'y'+yog[k]:''} ${sec===k?'secili':''}"${a}data-kas="${k}"`);}

/* ───────── Çerçeve ───────── */
const ust=(acik,ek)=>`<div class="aa-ust ${acik?'acik':''}"><span class="wm" style="height:22px;width:${Math.round(22*M.oran)}px"></span><span class="bosluk"></span>${ek||''}
  ${d('panel:bildirim','',`${fa('fa-bell')}<span class="say">3</span>`,'aria-label="Bildirimler, 3 yeni"')}${d('git:menu-uye','',fa('fa-bars'),'aria-label="Menü"')}</div>`;
const nav=()=>`<div class="altnav">${d('tepe','sec',fa('fa-house')+'Bugün')}${d('panel:hareketler','',fa('fa-person-running')+'Hareketler')}${d('panel:seans','',`<span class="fab">${fa('fa-play')}</span>Başla`)}${d('panel:programlarim','',fa('fa-clipboard-list')+'Programlarım')}${d('panel:profil','',fa('fa-user')+'Profil')}</div>`;
function ekran(a){const c=a.ciz();return `<div class="tel aa-tel"><div class="ekran aa ${a.s}" data-aa="${a.no}" style="${vars}">
  <div class="durum ${c.koyu?'acik':''}">17:10<span class="sag">${fa('fa-signal')}${fa('fa-wifi')}${fa('fa-battery-full')}</span></div>
  <div class="aa-kay">${c.ic}</div>${c.ust||ust(!c.koyu)}${c.ek||''}${nav()}<div class="ev ${c.evAcik?'acik':''}"></div></div></div>`;}

/* ───────── Alt panel, bildirim, var olan ekran ───────── */
const kapat=e=>e.querySelectorAll('.aa-perde,.aa-pen').forEach(x=>x.remove());
function pen(e,p){kapat(e);e.insertAdjacentHTML('beforeend',`<div class="aa-perde" data-e="kapat"></div><section class="aa-pen" role="dialog" aria-label="${p.bas}"><header><div><h3>${p.bas}</h3>${p.alt?`<small>${p.alt}</small>`:''}</div>${d('kapat','kapa',fa('fa-xmark'),'aria-label="Kapat"')}</header><div class="govde">${p.ic}</div></section>`);}
function bildir(e,t,geri){const x=e.querySelector('.aa-bildir');if(x)x.remove();
  e.insertAdjacentHTML('beforeend',`<div class="aa-bildir" role="status"><span>${t}</span>${geri?d('geri','','Geri al'):''}</div>`);
  const b=e.querySelector('.aa-bildir');e._geri=geri;clearTimeout(e._z);e._z=setTimeout(()=>b.remove(),3600);}
function git(e,k){const kay=document.querySelector(`#aaDepo [data-kok="${k}"] .ekran`);if(!kay)return;const t=e.closest('.aa-tel');
  kapat(e);const y=kay.cloneNode(true);y.classList.add('aa-kopya');y.dataset.kopya=k;y.querySelectorAll('.sponsor-k').forEach(x=>x.remove());y.querySelectorAll('.mz-liste .sp').forEach(x=>x.closest('.mz-liste').remove());t.appendChild(y);y.classList.remove('kaydi');const ky=y.querySelector('.kay');if(ky)ky.addEventListener('scroll',()=>y.classList.toggle('kaydi',ky.scrollTop>188),{passive:true});
  y.querySelectorAll('.fa-arrow-left,.fa-xmark,.fa-chevron-down,.ck-satir,.ck-kisa>div,.ls-kart>*,.uz-kart,.alt-cubuk .btn.ana').forEach(n=>(n.closest('.kare,.kapat')||n).classList.add('tikla'));}
const PLAN_MENU={'Programlarım':'programlarim','Programlar':'programlarim','Challengelarım':'challenge','Challenge':'challenge','İlerlemem':'ilerleme','Enerji Defterim':'enerji','Hareket':'hareketler'};
function kopyaTik(y,h){const e=y.parentNode.querySelector('.aa'),k=y.dataset.kopya;
  if(h.closest('.fa-arrow-left,.fa-xmark,.ck-perde')||(h.closest('.kare,.kapat')&&h.closest('.kare,.kapat').querySelector('.fa-arrow-left,.fa-xmark,.fa-chevron-down'))){y.remove();return;}
  const s=h.closest('.ck-satir,.ck-kisa>div');
  if(s){const t=s.textContent.trim();if(t==='Spor Salonları')git(e,'liste1');else if(t==='Antrenörler')git(e,'liste2');else if(t==='Ana Sayfa'){}else if(PLAN_MENU[t])panel(e,PLAN_MENU[t]);else return;y.remove();return;}
  if(h.closest('.ck-profil')){y.remove();panel(e,'profil');return;}
  if(k==='liste1'&&h.closest('.ls-kart>*')){const L=[...y.querySelectorAll('.ls-kart>*')],i=L.indexOf(h.closest('.ls-kart>*'));if(!i)git(e,'detay1');else if(SALON[i]){y.remove();panel(e,'salon',i);}return;}
  if(k==='liste2'&&h.closest('.uz-kart')){const i=[...y.querySelectorAll('.uz-kart')].indexOf(h.closest('.uz-kart'));if(!i)git(e,'detay2');else{y.remove();panel(e,'antrenor',i);}return;}
  if(k==='fit-egzersiz'&&h.closest('.alt-cubuk .btn.ana')){const n=[...y.querySelectorAll('.set-tablo .sr:not(.bitti)')][1];
    if(n){n.classList.add('bitti');n.querySelector('.ok').innerHTML=fa('fa-check');}else{y.remove();bildir(e,'Dumbbell bench press bitti. Sıradaki: Dambıl Omuz Press.');}}}

/* ───────── Panellerin içeriği ───────── */
const hSatir=s=>{const x=H()[s];return x?satir('panel:hareket:'+s,ik(hIk(s)),sade(x.ad),`${x.alt} · ${x.ekipman}`):'';};
const P={
  bildirim:()=>({bas:'Bildirimler',alt:'3 yeni',ic:`<div class="aa-liste">${satir('panel:seans',ik('fa-dumbbell'),'Antrenmanın 19.30’da','Üst Vücut Kuvvet · 32 dk')}${satir('panel:arkadas',av('E'),'Ece Arslan da 19.30’da çalışıyor','Bacak günü')}${satir('panel:ilerleme',ik('fa-fire-flame-curved'),'12 gün oldu, serin sürüyor','Dinlenme günlerin de sayılır')}</div>`}),
  seans:()=>({bas:B.siradaki,alt:'Bugün 19.30 · 32 dk · 6 hareket',ic:`<div class="aa-liste">${SEANS.map((h,i)=>h[0]==='bench'?satir('git:fx-egz-detay',ik('fa-dumbbell'),h[1],`${h[2]} · ${h[3]}`):satir('panel:hareket:'+h[0],ik(hIk(h[0])),h[1],`${h[2]} · ${h[3]}`)).join('')}</div>
    <div class="aa-ikili" style="margin-top:16px">${d('git:fx-muzik','btn',fa('fa-music')+' Müzik')}${d('git:fit-egzersiz','btn ana',fa('fa-play')+' Başla')}</div>`}),
  hareketler:()=>({bas:'Hareketler',alt:'1.240 hareket · 18 kas grubu',ic:`<div class="serit">${[['','Tümü'],['Üst','Üst vücut'],['Alt','Alt vücut'],['Core','Core'],['Ekipmansız','Ekipmansız']].map((x,i)=>d('hsuz:'+x[0],'cip '+(i?'':'on'),x[1])).join('')}</div><div class="aa-liste" data-hl>${hListe('')}</div>
    ${d('git:fit-anatomi','btn',fa('fa-person-rays')+' Kas haritasından seç','style="width:100%;margin-top:14px"')}`}),
  hareket:s=>{const x=H()[s];const kas=Object.entries(V().kaslar).filter(k=>(k[1].hareketler||[]).includes(s));const y={};kas.forEach((k,i)=>y[k[0]]=i<2?3:2);
    return {bas:sade(x.ad),alt:`${x.alt} · ${x.sure.replace('~','yaklaşık ')}`,ic:`<div class="vh-sahne" style="margin:0 0 12px"><figure>${harita('on',y)}Ön</figure><figure>${harita('arka',y)}Arka</figure></div>
    <div class="aa-liste"><div class="aa-satir">${ik('fa-toolbox')}<span class="yazi"><b>${x.ekipman}</b><small>Ekipman</small></span></div><div class="aa-satir">${ik('fa-person-rays')}<span class="yazi"><b>${kas.slice(0,3).map(k=>sade(k[1].ad)).join(', ')}</b><small>Çalışan kaslar</small></span></div></div>
    ${d('ekle:'+sade(x.ad),'btn ana',ac(fa('fa-plus')+' Bugünkü antrenmana ekle',fa('fa-check')+' Eklendi'),'style="width:100%;margin-top:14px"')}`};},
  programlarim:()=>({bas:'Programlarım',alt:'1 etkin program',ic:`<div class="aa-kart mavi"><b style="font-size:18px">${PROGRAM}</b><span class="aa-alt" style="margin:4px 0 12px">2. hafta · 48 antrenmanın 7’si bitti</span>${cubuk(14.6)}</div>
    <div class="aa-liste" style="margin-top:8px">${SONRA.slice(0,3).map(x=>`<div class="aa-satir">${kf(x[4])}<span class="yazi"><b>${x[2]}</b><small>${x[0]} ${x[1]} · ${x[3]}</small></span></div>`).join('')}</div>
    ${bas('Sırada ne var?')}${[['8 Hafta Mobilite Planı','Haftada 4 kısa seans · ekipmansız'],['4 Hafta Ev Antrenmanı','Haftada 3 gün · 25 dk']].map(x=>`<div class="aa-satir"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${d('ekle:'+x[0],'btn sm',ac('Sıraya al',fa('fa-check')+' Sırada'),'style="flex:0 0 112px"')}</div>`).join('')}`}),
  profil:()=>({bas:'Deniz Aydın',alt:'12 günlük seri · 840 puan',ic:`<div class="aa-liste">${satir('panel:ilerleme',ik('fa-chart-line'),'İlerlemem','Bu hafta 4 antrenmanın 3’ü bitti')}${satir('panel:challenge',ik('fa-trophy'),'Challengelarım','30 Günde Hareket Alışkanlığı')}${satir('panel:enerji',ik('fa-fire-flame-simple'),'Enerji Defterim','Bugün 1.120 kcal')}${satir('git:menu-uye',ik('fa-bars'),'Tüm menü','Salonlar, antrenörler, hesap')}</div>`}),
  ilerleme:()=>({bas:'İlerlemem',alt:'Son 2 hafta',ic:`<div class="aa-ikili">${[['7','antrenman'],['200 dk','toplam süre'],['12','gün seri']].map(x=>`<div class="aa-kart gri" style="flex:1"><b style="font-size:21px">${x[0]}</b><span class="aa-alt">${x[1]}</span></div>`).join('')}</div>
    ${[['Bu hafta','88 / 120 dk',73],['Geçen hafta','112 / 112 dk',100]].map(x=>`<div style="margin-top:20px"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${x[0]}</b><span>${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}
    <p style="margin-top:20px;line-height:1.5;color:var(--slate)">Bugünkü 32 dakikayla haftayı tamamlıyorsun.</p>`}),
  challenge:()=>({bas:'30 Günde Hareket Alışkanlığı',alt:'12. gün · her gün en az 10 dakika',ic:`<div class="hp-ay" style="grid-template-columns:repeat(10,1fr)">${Array.from({length:30},(_,i)=>`<i class="${i<11?'bitti':i===11?'bugun':''}">${i+1}</i>`).join('')}</div><p style="margin:14px 0;line-height:1.5;color:var(--slate)">Bugünkü antrenman 12. günü de tamamlar. 18 gün kaldı.</p>${d('panel:seans','btn ana','Bugünkü antrenmanı aç','style="width:100%"')}`}),
  enerji:()=>({bas:'Enerji Defterim',alt:'Bugün alınan 1.120 kcal · harcanan 210 kcal',ic:`<div class="aa-liste">${[['fa-mug-saucer','Kahvaltı','08.20 · menemen, peynir','420'],['fa-bowl-food','Öğle','13.00 · tavuklu salata','380'],['fa-apple-whole','Ara öğün','16.15 · yoğurt, meyve','320']].map(x=>`<div class="aa-satir">${ik(x[0])}<span class="yazi"><b>${x[1]}</b><small>${x[2]}</small></span><span>${x[3]} kcal</span></div>`).join('')}</div>`}),
  hazirlik:()=>({bas:'Hazırlığın 78 / 100',alt:'Bugün antrenman için iyi',ic:`${[['Uyku','7 sa 10 dk',86],['Kas toparlanması','Üst vücut hazır',92],['Son 7 günün yükü','Dengeli',74],['Dinlenme nabzı','58 · her zamanki gibi',70]].map(x=>`<div style="margin-bottom:18px"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${x[0]}</b><span style="color:var(--slate)">${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}
    <p style="line-height:1.5;color:var(--slate)">En düşük pay dünkü bacak antrenmanından. Bugünkü seans üst vücut olduğu için planın değişmedi.</p>`}),
  arkadas:()=>({bas:'Ece Arslan',alt:'Bugün 19.30 · bacak günü',ic:`<div class="aa-liste"><div class="aa-satir">${ik('fa-calendar-check')}<span class="yazi"><b>Bu hafta 2 antrenman</b><small>Hedefi 3</small></span></div><div class="aa-satir">${ik('fa-dumbbell')}<span class="yazi"><b>Son antrenman: Sırt ve Kol</b><small>Dün · 41 dk · 8 hareket</small></span></div></div>${d('ekle:Ece ile aynı saat','btn ana',ac('Aynı saatte başlayalım',fa('fa-check')+' Ece’ye haber verildi'),'style="width:100%;margin-top:14px"')}`}),
  mert:()=>({bas:'Mert',alt:'Bu sabah koştu',ic:`<div class="ak-res" style="${bg(R.yol)}"></div><div class="ak-olc"><span>Mesafe<b>5,5 km</b></span><span>Süre<b>31 dk</b></span><span>Tempo<b>5:38</b></span></div><p style="color:var(--slate);line-height:1.5">Caddebostan Sahil Parkuru, gidiş dönüş.</p>`}),
  ara:()=>({bas:'Ara',alt:'Hareket, salon ya da antrenör',ic:`<input type="search" class="aa-giris" data-ara placeholder="Örneğin: squat, pilates, Kadıköy" aria-label="Ara"><div class="aa-liste" data-al>${aListe('')}</div>`}),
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
const EK={'Ece ile aynı saat':['Ece’ye haber verildi: 19.30’da birlikte.','Davetin geri alındı.'],'Ece’ye selam':['Ece’ye haber gitti.','Haber geri alındı.']};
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
const hpSutun=(g,i,sec)=>d('hgun:'+i,sec===i?'on':'',`${g.g}<span class="sut"><i class="${!g.ad?'bos':g.ok?'':'plan'}" ${g.ad?`style="height:${Math.round(g.dk/36*100)}%"`:''}></i></span><b>${g.n}</b>`,`aria-label="${g.g} ${g.t}, ${g.ad||'dinlenme'}"`);
function hpKart(i,kisa){const g=GUN[i];if(!g.ad)return `<div class="aa-kart mavi hp-dinlen"><b style="font-size:24px;letter-spacing:-.03em">${{Çar:'Çarşamba',Cmt:'Cumartesi',Paz:'Pazar'}[g.g]} dinlenme</b><p style="font-size:16px;line-height:1.5">Kasların bu gün toparlanır. Serin dinlenirken de sürer.</p><div class="aa-ikili">${d('ekle:10 dk yürüyüş','btn',ac('10 dk yürüyüş ekle',fa('fa-check')+' Eklendi'))}</div></div>`;
  return `<div class="hp-gun"><div class="foto" style="${bg(g.r)}"></div><div class="kaplama"></div><small>${g.ok?`${g.g} ${g.t} · bitti`:`Bugün ${kisa&&kisa.saat||'19.30'}`}</small><h3>${g.ad}</h3><small>${kisa&&kisa.dk||g.dk} dk · ${kisa&&kisa.h||g.h} hareket</small>
  <div class="aa-ikili">${g.ok?d('panel:gun:'+i,'btn cam','Özeti gör'):d('panel:seans','btn cam','Hareketler')+d('git:fit-egzersiz','btn ana',fa('fa-play')+' Başla')}</div></div>${g.ok?'':`<div class="hp-tasi">${d('hkisa','btn sm '+(kisa&&kisa.dk?'on':''),ac(fa('fa-stopwatch')+' 20 dakikaya indir',fa('fa-check')+' 20 dakika'))}${d('htasi','btn sm '+(kisa&&kisa.saat?'on':''),ac(fa('fa-clock')+' 20.30’a al',fa('fa-check')+' 20.30'))}</div>`}`;}
const A1={ciz:()=>({ic:`<div class="aa-ic"><div class="hp-bas"><h2>Haftanın son antrenmanı bugün</h2><span class="aa-alt" style="font-size:15px;margin-top:6px">4 antrenmanın 3’ü bitti · hazırlığın 78</span></div>
  <div class="hp-hafta">${GUN.map((g,i)=>hpSutun(g,i,4)).join('')}</div><div data-hk>${hpKart(4)}</div>
  ${bas('Bugün nasılsın?')}<div class="hp-ucl">${d('hhis:0','','Yorgunum')}${d('hhis:1','on','İyiyim')}${d('hhis:2','','Çok iyiyim')}</div><p class="aa-alt" data-hh style="margin-top:10px;font-size:15px">Plan olduğu gibi: 18 kg ile 4 set.</p>
  ${bas('Sıradaki üç antrenman','panel:programlarim','Program')}<div class="aa-liste">${SONRA.slice(0,3).map((x,i)=>satir('panel:sonra:'+i,kf(x[4]),x[2],`${x[0]} ${x[1]} · ${x[3]}`)).join('')}</div>
  ${bas(PROGRAM,'panel:ayar','Düzenle')}<div class="aa-kart"><div style="display:flex;justify-content:space-between"><b>12. gün</b><span class="aa-alt" style="margin:0">7 / 48 antrenman</span></div>
    <div class="hp-ay">${Array.from({length:28},(_,i)=>{const n=i<6?26+i:i-5,s=[0,1,3,4].includes(i%7);return `<i class="${i===11?'bugun':s&&i<11?'bitti':s?'seans':''}">${n}</i>`;}).join('')}</div><span class="aa-alt">Dolu: bitti · çerçeveli: planlı · sarı: bugün</span></div>
  ${bas('Seninle birlikte')}<div class="aa-liste">${satir('panel:arkadas',av('E'),'Ece Arslan','Bugün 19.30 · bacak günü')}${satir('panel:challenge',ik('fa-trophy'),'30 Günde Hareket Alışkanlığı','12 / 30 gün')}${satir('git:liste1',ik('fa-location-dot'),'Spor salonları','312 salon · en yakını 1,2 km')}</div></div>`}),
  ey:{hgun:(e,b,a)=>{tek(b);q(e,'[data-hk]').innerHTML=hpKart(+a,e._k);},
    hkisa:(e)=>{e._k=e._k||{};if(e._k.dk){delete e._k.dk;delete e._k.h;}else{e._k.dk=20;e._k.h=4;}q(e,'[data-hk]').innerHTML=hpKart(4,e._k);},
    htasi:(e)=>{e._k=e._k||{};e._k.saat=e._k.saat?'':'20.30';q(e,'[data-hk]').innerHTML=hpKart(4,e._k);},
    hhis:(e,b,a)=>{tek(b);q(e,'[data-hh]').textContent=['Hafiflettik: 16 kg ile 3 set.','Plan olduğu gibi: 18 kg ile 4 set.','Son sette 20 kg deneyebilirsin.'][a];}}};

/* ═════════ 2 · VÜCUT HARİTASI ═════════ */
const KAS={'gogus':96,'gogus-ust':96,'deltoid-on':94,'deltoid-yan':95,'deltoid-arka':92,'biceps':95,'triceps':97,'latissimus':91,'romboid':92,'trapez-ust':90,'trapez-orta-alt':92,'serratus':93,'teres-major':92,'rotator-manset':94,'brachioradialis':95,'on-kol-fleksor':93,'on-kol-ekstansor':93,'boyun':92,
  'karin-duz':84,'karin-yan':82,'erector-spinae':66,'quadriceps':78,'kalca-fleksor':76,'adduktor':68,'tibialis-on':88,'tensor-fasya-lata':74,'gastrocnemius':72,'soleus':72,'gluteus-maximus':46,'gluteus-medius':49,'hamstring':44};
const yogKas=()=>Object.fromEntries(Object.entries(KAS).map(([k,v])=>[k,v<55?1:v<90?2:3]));
function vhPanel(e,k){const x=V().kaslar[k],y=KAS[k]||90,l=(x.hareketler||[]).filter(h=>H()[h]).slice(0,3),sec=e?e._s:{};
  return `<div class="ust2"><div><h3 class="bas">${sade(x.ad)}</h3><span class="aa-alt">${y>=90?'Çalışmaya hazır':y>=55?'Toparlanıyor, hafif çalış':'Dün çalıştı, bugün dinlensin'}</span></div><span class="yuz">%${y}</span></div>
  <div class="aa-liste" style="margin-top:8px">${l.map(h=>`<div class="aa-satir">${d('panel:hareket:'+h,'aa-satir yazi',`${ik(hIk(h))}<span class="yazi"><b>${sade(H()[h].ad)}</b><small>${H()[h].ekipman} · ${H()[h].sure.replace('~','')}</small></span>`,'style="padding:0"')}${d('vekle:'+h,'vh-ekle '+(sec[h]?'on':''),ikAc('fa-plus','fa-check'),`aria-label="${sade(H()[h].ad)} ekle"`)}</div>`).join('')}</div>`;}
const vhKur=s=>{const l=Object.keys(s),dk=l.reduce((t,h)=>t+parseInt(H()[h].sure.replace(/\D/g,'')),0);return l.length?`<div><b style="font-size:17px">${l.length} hareket · ${dk} dk</b><span class="aa-alt">Haritadan seçtiğin antrenman</span></div>${d('git:fit-egzersiz','btn ana sm','Başla')}`:`<div><b style="font-size:17px">${B.siradaki}</b><span class="aa-alt">Planın hazır · 32 dk · 19.30</span></div>${d('panel:seans','btn ana sm','Aç')}`;};
const A2={ciz:()=>({ic:`<div class="aa-ic"><div class="vh-bas">${d('panel:ara','vh-soru',fa('fa-magnifying-glass')+'Bugün ne çalışıyorsun?')}</div>
  <div class="vh-sahne" data-vs><figure>${harita('on',yogKas(),'gogus')}Ön</figure><figure>${harita('arka',yogKas())}Arka</figure></div>
  <div class="vh-lej"><span><i style="background:var(--m)"></i>Hazır</span><span><i style="background:#A6D4E9"></i>Toparlanıyor</span><span><i style="background:#E9A876"></i>Dinlensin</span></div>
  <div class="aa-kart vh-panel" data-vp>${vhPanel(null,'gogus')}</div><div class="vh-kur" data-vk>${vhKur({})}</div>
  ${bas('Ne zaman hazır olur?')}<div class="vh-saat">${[['Arka bacak','Yarın 20.00',88],['Kalça','Yarın 18.00',82],['Sırt altı','Yarın 10.00',54],['Baldır','Yarın 07.00',44],['Üst vücut','Şimdi',0]].map(x=>`<span>${x[0]}</span><span class="iz"><i style="width:${x[2]}%"></i><span style="left:10px">${x[1]}</span></span>`).join('')}<span class="vh-eks"><span>Şimdi</span><span>Yarın bu saat</span></span></div>
  ${bas('Bu hafta hangi kaslar çalıştı?','panel:ilerleme','İlerlemem')}<div class="aa-liste">${[['Bacak ve kalça','2 antrenman · 64 dk',100],['Core','1 antrenman · 24 dk',60],['Üst vücut','Bugün sırada · 32 dk',8]].map(x=>`<div style="padding:13px 0"><div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:15px"><b>${x[0]}</b><span style="color:var(--slate)">${x[1]}</span></div>${cubuk(x[2])}</div>`).join('')}</div>
  ${bas('Ekipmanına göre')}<div class="serit">${[['Dambıl','fa-dumbbell'],['Direnç bandı','fa-grip-lines'],['Ekipmansız','fa-person']].map((x,i)=>d('vekip:'+x[0],'cip '+(i?'':'on'),fa(x[1])+x[0])).join('')}</div><div class="aa-liste" data-ve style="margin-top:6px">${hListe('Dambıl').split('</button>').slice(0,3).join('</button>')}</button></div>
  ${bas('Daha derine in')}<div class="aa-liste">${satir('git:fit-anatomi',ik('fa-person-rays'),'Anatomi haritası','Kaslar, görevleri ve hareketleri')}${satir('git:liste2',ik('fa-user-tie'),'Bir antrenöre danış','184 antrenör · 14 şehir')}</div></div>`}),
  kur:e=>{e._s={};},
  ey:{vekle:(e,b,h)=>{if(e._s[h])delete e._s[h];else e._s[h]=1;b.classList.toggle('on');q(e,'[data-vk]').innerHTML=vhKur(e._s);},
    vekip:(e,b,a)=>{tek(b);q(e,'[data-ve]').innerHTML=Object.keys(H()).filter(s=>H()[s].ekipman.includes(a)).slice(0,3).map(hSatir).join('');}},
  tik:(e,h)=>{const p=h.closest('[data-vs] .an-bolge');if(!p)return false;const k=p.dataset.kas;if(!V().kaslar[k])return true;
    e.querySelectorAll('[data-vs] .secili').forEach(x=>x.classList.remove('secili'));e.querySelectorAll(`[data-vs] [data-kas="${k}"]`).forEach(x=>x.classList.add('secili'));q(e,'[data-vp]').innerHTML=vhPanel(e,k);return true;}};

/* ═════════ 3 · PROGRAM YOLU ═════════ */
const YX=[179,262,206,110,150,250,190];
function yol(dur){const A=100,h=dur.length*A+6;const n=dur.map((x,i)=>[YX[i%7],i*A+42]);
  const p=n.map((a,i)=>i?`C ${n[i-1][0]} ${n[i-1][1]+52} ${a[0]} ${a[1]-52} ${a[0]} ${a[1]}`:`M ${a[0]} ${a[1]}`).join(' ');
  return `<div class="yl-yol" style="height:${h}px"><svg viewBox="0 0 358 ${h}" preserveAspectRatio="none"><path d="${p}" fill="none" stroke="#DDD9D3" stroke-width="10" stroke-linecap="round"/></svg>
  ${dur.map((x,i)=>{const sol=n[i][0]>179,w=x.c.includes('bugun')?56:44;return d(x.e,'yl-dur '+x.c,fa(x.i),`style="left:${n[i][0]}px;top:${n[i][1]-32}px" aria-label="${x.ad}"`)+`<span class="yl-et ${sol?'sag':''}" style="top:${n[i][1]-20}px;${sol?`right:${358-n[i][0]+w}px`:`left:${n[i][0]+w}px`}"><b>${x.ad}</b>${x.alt}</span>`;}).join('')}</div>`;}
const A3={ciz:()=>({ek:`<div class="yl-ust">${d('panel:ilerleme','',fa('fa-fire-flame-curved')+'12 gün')}${d('panel:challenge','',fa('fa-star')+'840 puan')}${d('panel:gun:4','',fa('fa-calendar-check')+'3 / 4')}</div>`,
  ic:`<div class="aa-ic"><section><div class="yl-hafta"><div><small>${PROGRAM}</small><b>2. hafta: alışkanlık</b></div>${d('panel:programlarim','',fa('fa-list-ul'),'aria-label="Programın tamamı"')}</div>
  ${yol(GUN.map((g,i)=>({e:i===4?'panel:seans':'panel:gun:'+i,i:g.bugun?'fa-play':g.ok?'fa-check':'fa-moon',c:g.bugun?'bugun':g.ok?'bitti':'dinlen',ad:g.ad||'Dinlenme',alt:g.bugun?'Bugün 19.30 · 32 dk':`${g.g} ${g.n} · ${g.ok?g.dk+' dk':'seri sürer'}`})))}
  <div class="yl-not">${fa('fa-moon','style="font-size:20px"')}<span>Hafta sonu dinlenme var. İki gün antrenman yapmasan da serin bozulmaz.</span></div></section>
  <section><div class="yl-hafta"><div><small>${PROGRAM}</small><b>3. hafta: ağırlık artıyor</b></div>${d('panel:programlarim','',fa('fa-list-ul'),'aria-label="Programın tamamı"')}</div>
  ${yol([...SONRA.slice(0,2).map((x,i)=>({e:'panel:sonra:'+i,i:'fa-dumbbell',c:'',ad:x[2],alt:`${x[0]} ${x[1].split(' ')[0]} · ${x[3].split(' ·')[0]}`})),{e:'panel:gun:5',i:'fa-moon',c:'dinlen',ad:'Dinlenme',alt:'Çar 11 · seri sürer'},{e:'panel:sonra:2',i:'fa-dumbbell',c:'',ad:SONRA[2][2],alt:'Per 12 · 32 dk'},{e:'panel:sonra:3',i:'fa-dumbbell',c:'',ad:SONRA[3][2],alt:'Cum 13 · 34 dk'}])}</section>
  ${bas('Ece ile haftalık görev')}<div class="aa-kart"><div style="display:flex;align-items:center;gap:12px">${av('D')}${av('E')}<div style="flex:1"><b>Birlikte 6 antrenman</b><span class="aa-alt">Sen 3, Ece 2 · 1 kaldı</span></div></div><div style="margin:14px 0">${cubuk(83)}</div>${d('ekle:Ece’ye selam','btn sm',ac(fa('fa-hand')+' Ece’yi dürt',fa('fa-check')+' Ece’ye haber gitti'),'style="width:100%"')}</div>
  <div class="yl-son"><h3>Yolun sonu: 17 Ocak</h3><p style="line-height:1.5;margin-bottom:14px">12 hafta, 48 antrenman. Her dört haftada bir ağırlıkların yeniden ölçülür.</p>${cubuk(14.6)}</div>
  ${bas('Yoldan çıkmadan')}<div class="aa-liste">${satir('panel:hareketler',ik('fa-person-running'),'Tek hareket çalış','1.240 hareket arasından')}${satir('git:liste1',ik('fa-location-dot'),'Yakındaki salonlar','312 salon · 18 şehir')}</div></div>`}),ey:{}};

/* ═════════ 4 · GÜNÜN KARTLARI ═════════ */
const KART=[
  {et:'Antrenman',r:R.dambil,b:'Üst vücudun bugün hazır',p:'19.30 için 32 dakikalık seans planlı.',n:'Bacakların dün çalıştı, üst vücudun dinlendi.',e:['Antrenmanı aç','panel:seans'],al:'Üst Vücut Kuvvet · 19.30'},
  {et:'Toparlanma',r:R.esneme,b:'Arka bacağın için 8 dakika',p:'Antrenmandan sonra üç esneme yeter.',n:'Arka bacak toparlanman %44.',e:['Bugüne ekle',''],al:'8 dk arka bacak esnemesi'},
  {et:'Hazırlık',r:R.nefes,b:'7 saat 10 dakika uyudun',p:'Bu gece de 23.00’te yatarsan yarın dinlenmiş kalkarsın.',n:'Hazırlığın 78, en büyük pay uykudan.',e:['Hatırlat',''],al:'23.00 uyku hatırlatması'},
  {et:'Challenge',r:R.merdiven,b:'30 günün 12’ncisindesin',p:'Bugünkü antrenman günü tamamlar.',n:'Her gün en az 10 dakika hareket hedefin var.',e:['Günlerini gör','panel:challenge'],al:'Challenge 12. gün'},
  {et:'Yakınında',r:R.gym,b:'Kuvvet Atölyesi 23.00’e kadar açık',p:'Kadıköy, 1,2 km. Serbest ağırlık alanı var.',n:'Bugünkü seansta dambıl gerekiyor.',e:['Salonu aç','git:detay1'],al:'Kuvvet Atölyesi'}];
function gkKart(i){if(i>=KART.length)return `<div class="gk-kart" style="justify-content:center;padding:24px;text-align:center"><span class="aa-ik" style="margin:0 auto 16px">${fa('fa-check')}</span><h3>Bugünlük bu kadar</h3><p style="margin-bottom:20px">Yeni kartların yarın sabah 07.00’de gelir.</p>${d('gbas','btn','Baştan bak','style="flex:0 0 52px;width:100%"')}</div>`;
  const k=KART[i];return `<div class="gk-kart"><div class="resim" style="${bg(k.r)}"><span class="etiket">${k.et}</span></div><div class="met"><h3>${k.b}</h3><p>${k.p}</p><div class="gk-neden">${fa('fa-circle-info')}<span>${k.n}</span></div></div><div class="aa-ikili">${d('ggec','btn','Geç')}${d('gal','btn ana',k.e[0])}</div></div>`;}
const gkIl=i=>KART.map((_,n)=>`<i class="${n<i?'gec':n===i?'simdi':''}"></i>`).join('');
const gkListe=l=>l.length?l.map((x,i)=>d('gtik','aa-satir'+(x.ok?' on':''),`<span class="aa-kutu">${fa('fa-check')}</span><span class="yazi"><b>${x.t}</b></span>`)).join(''):'<p class="aa-alt" style="font-size:15px;padding:6px 0">Karttan bir şey seçtiğinde burada birikir.</p>';
function gkCiz(e){q(e,'[data-gd]').innerHTML=gkKart(e._i);q(e,'[data-gi]').innerHTML=gkIl(e._i);q(e,'[data-gl]').innerHTML=gkListe(e._l);}
const A4={ciz:()=>({koyu:1,ic:`<div class="aa-ic"><div class="gk-bas"><h2>${B.selam}</h2><div class="gk-ilerle" data-gi>${gkIl(0)}</div></div><div class="gk-deste" data-gd>${gkKart(0)}</div>
  ${bas('Bugün için seçtiklerin')}<div class="aa-liste" data-gl>${gkListe([])}</div>
  ${bas('Bu hafta','panel:ilerleme','İlerlemem')}<div class="aa-kart"><div style="display:flex;justify-content:space-between"><b>4 antrenmanın 3’ü bitti</b><span class="aa-alt" style="margin:0">88 / 120 dk</span></div><div class="mp-gun">${GUN.map(g=>`<i class="${g.ok?'d':g.bugun?'b':''}">${g.g}</i>`).join('')}</div></div>
  ${bas('Dünkü kartlarından')}<div class="aa-liste">${satir('panel:gun:3',kf(R.halter),'Kalça ve Arka Bacak','Dün bitirdin · 30 dk')}${satir('panel:hareket:kopru',ik('fa-person'),'Köprü hareketinde kalçanı sık','Kaydettiğin ipucu')}</div>
  ${bas('Yarın hangi kartlar gelsin?')}<div style="display:flex;flex-wrap:wrap;gap:8px">${[['Antrenman',1],['Toparlanma',1],['Uyku',1],['Beslenme',0],['Salonlar',1],['Etkinlikler',0]].map(x=>d('cipac','cip '+(x[1]?'on':''),x[0])).join('')}</div></div>`}),
  kur:e=>{e._i=0;e._l=[];},
  ey:{ggec:e=>{const g=e._i;e._i++;gkCiz(e);bildir(e,'Kart geçildi.',()=>{e._i=g;gkCiz(e);});},
    gal:e=>{const k=KART[e._i];if(!e._l.some(x=>x.t===k.al))e._l.push({t:k.al});e._i++;gkCiz(e);if(k.e[1]){const [t,...r]=k.e[1].split(':');EY[t](e,null,r.join(':'));}else bildir(e,`${k.al}: bugüne eklendi.`);},
    gbas:e=>{e._i=0;gkCiz(e);}, gtik:(e,b)=>b.classList.toggle('on')}};

/* ═════════ 5 · GÜN AKIŞI ═════════ */
const VAKIT=[['Sabah','Günaydın, Deniz','7 saat 10 dakika uyudun. Hazırlığın 78.',R.nefes],['Öğle','Öğle arası, Deniz','Bugün 4.200 adımdasın. 20 dakikalık yürüyüş iyi gelir.',R.yuruyus],['Akşam',B.selam,'Antrenmanına 2 saat 20 dakika var.',R.yol]];
const gaHero=i=>`<div class="foto" style="${bg(VAKIT[i][3])}"></div><div class="kaplama"></div><div class="yz"><small>${B.tarih}</small><h2>${VAKIT[i][1]}</h2><p>${VAKIT[i][2]}</p></div><div class="seg">${VAKIT.map((v,n)=>d('vakit:'+n,n===i?'on':'',v[0])).join('')}</div>`;
const gaIt=(s,i,b,a,y,ok,r)=>`<div class="ga-it" data-v="${+s.slice(0,2)<12?0:+s.slice(0,2)<17?1:2}"><time>${s}</time><span class="blok" style="height:${y}px;${r?`background:${r}`:''}">${fa(i)}</span><div class="yazi"><b>${b}</b><small>${a}</small></div>${d('gtik2','ga-tik '+(ok?'on':''),`<span class="aa-kutu">${fa('fa-check')}</span>`,`aria-label="${b} bitti"`)}</div>`;
const A5={ciz:()=>({koyu:1,ic:`<div class="ga-hero" data-gh>${gaHero(2)}</div><div class="aa-ic"><div class="ga-ak" data-ga>
  ${gaIt('07.30','fa-sun','Uyandın','7 sa 10 dk uyku',50,1,'var(--ink)')}${gaIt('08.20','fa-mug-saucer','Kahvaltı','420 kcal',50,1,'#B0641D')}${gaIt('13.20','fa-person-walking','Öğle yürüyüşü','20 dk · 2.100 adım',64,1)}
  <div class="ga-simdi" data-gs>17.10 · Şimdi</div>
  <div class="ga-bosluk" data-gb><b>19.30’a kadar boşsun</b><div class="serit">${[['Esneme 10 dk','fa-child-reaching'],['Yürüyüş 15 dk','fa-person-walking'],['Nefes 5 dk','fa-wind']].map(x=>d('gkoy:'+x[0]+':'+x[1],'cip',fa(x[1])+x[0])).join('')}</div></div>
  ${gaIt('19.30','fa-dumbbell',B.siradaki,'32 dk · 6 hareket',112,0)}${gaIt('20.05','fa-child-reaching','Soğuma','8 dk esneme',50,0)}${gaIt('23.00','fa-bed','Uyku','Yarın dinlenme günü',50,0,'var(--ink)')}</div>
  <div class="aa-ikili">${d('panel:seans','btn','Hareketleri gör')}${d('git:fit-egzersiz','btn ana',fa('fa-play')+' Şimdi başla')}</div>
  ${bas('Yarın')}<div class="aa-liste">${satir('panel:gun:5',ik('fa-moon'),'Dinlenme günü','Cmt 7 Kasım · serin sürer')}${satir('panel:sonra:0',kf(R.squat),'Alt Vücut Kuvvet','Pzt 9 Kasım · 36 dk')}</div>
  ${bas('Günün özeti','panel:enerji','Defterim')}<div class="aa-ikili">${[['20 dk','hareket'],['1.120','kcal alındı'],['78','hazırlık']].map(x=>`<div class="aa-kart gri" style="flex:1"><b style="font-size:20px">${x[0]}</b><span class="aa-alt">${x[1]}</span></div>`).join('')}</div>
  ${bas('Bu akşam yakınında')}<div class="aa-liste">${satir('git:detay1',kf(R.gym),'Kuvvet Atölyesi','1,2 km · 23.00’e kadar açık')}${satir('git:detay2',av('E'),'Emre Yalçın','Kuvvet antrenörü · bugün 18.00 boş')}</div></div>`}),
  ey:{vakit:(e,b,a)=>{q(e,'[data-gh]').innerHTML=gaHero(+a);e.querySelectorAll('.ga-it').forEach(x=>x.style.opacity=x.dataset.v===a?1:.62);},
    gtik2:(e,b)=>b.classList.toggle('on'),
    gkoy:(e,b,a)=>{const [t,i]=a.split(':');const x=q(e,'[data-gb]'),es=x.outerHTML;x.outerHTML=`<div data-gy>${gaIt('17.30',i,t.replace(/ \d+ dk/,''),t.match(/\d+ dk/)[0]+' · yeni eklendi',50,0)}</div>`;bildir(e,`${t}, 17.30’a eklendi.`,()=>{const y=q(e,'[data-gy]');if(y)y.outerHTML=es;});}}};

/* ═════════ 6 · ANTRENMAN AKIŞI ═════════ */
const HIK=[['sen','Sen',R.halter],['ece','Ece',R.barfiks],['mert','Mert',R.yol],['selin','Selin',R.mat],['can','Can',R.sinav]];
const HIKM={sen:['Deniz Aydın','Dün · Kalça ve Arka Bacak, 30 dk'],ece:['Ece Arslan','Dün · Sırt ve Kol, 41 dk'],mert:['Mert','Bu sabah · 5,5 km sahil koşusu'],selin:['Selin','Bugün · 25 dk mobilite'],can:['Can','Bugün · 4 set şınav, yeni rekor 22']};
const gon=(k,h,ad,z,b,olc,r,alkis,ekstra)=>`<article class="ak-gon">${d('panel:'+k,'kim',`${av(h)}<span><b>${ad}</b><small>${z}</small></span>`)}<h3>${b}</h3><div class="ak-olc">${olc.map(o=>`<span>${o[0]}<b>${o[1]}</b></span>`).join('')}</div>${r?`<div class="ak-res" style="${bg(r)}"></div>`:''}${ekstra||''}<div class="aa-ikili">${d('alkis:'+alkis,'btn sm',`${fa('fa-hands-clapping')}<span>${alkis} alkış</span>`)}${d('ekle:'+b,'btn sm',ac(fa('fa-plus')+' Programıma ekle',fa('fa-check')+' Eklendi'))}</div></article>`;
const A6={ciz:()=>({ic:`<div class="aa-ic"><div class="ak-hik"><div class="aa-yatay">${HIK.map(h=>d('hik:'+h[0],'',`<span class="cer"><span style="${bg(h[2])}"></span></span>${h[1]}`)).join('')}</div></div>
  <div class="aa-kart mavi" style="margin:16px 0 4px"><b style="font-size:17px">Ece de 19.30’da başlıyor</b><span class="aa-alt" style="margin-bottom:12px">Sen üst vücut, o bacak günü · aynı saatte</span><div class="aa-ikili">${d('panel:seans','btn sm','Antrenmanım')}${d('ekle:Ece ile aynı saat','btn sm ana',ac('Birlikte başla',fa('fa-check')+' Ece’ye haber gitti'))}</div></div>
  ${gon('arkadas','E','Ece Arslan','Dün 19.40','Sırt ve Kol',[['Süre','41 dk'],['Hareket','8'],['Toplam','3.240 kg']],R.barfiks,14)}
  <article class="ak-gon"><h3 style="margin-top:0">Bugünün ortak karesi</h3><div class="ak-birlik" data-ab><div style="${bg(R.yol)}">Mert 07.10</div><div style="${bg(R.mat)}">Selin 12.30</div><div style="${bg(R.sinav)}">Can 15.45</div>${d('kare','',fa('fa-camera','style="font-size:22px"')+'Kareni ekle')}</div><span class="aa-alt" style="margin-top:10px">Dört arkadaş, dört kare. Gece yarısı kapanır.</span></article>
  ${gon('mert','M','Mert','Bu sabah 07.10','Caddebostan sahil koşusu',[['Mesafe','5,5 km'],['Süre','31 dk'],['Tempo','5:38']],R.yol,9)}
  <article class="ak-gon"><h3 style="margin-top:0">Haftanın sıralaması</h3>${[['1','C','Can','4 antrenman'],['2','D','Sen','3 antrenman'],['3','M','Mert','3 antrenman'],['4','E','Ece','2 antrenman']].map(x=>`<div class="ak-sira"><span>${x[0]}</span>${av(x[1])}<b>${x[2]}</b><span style="color:var(--slate)">${x[3]}</span></div>`).join('')}<div class="seg" style="margin-top:12px">${d('siraS:0','on','Arkadaşlar')}${d('siraS:1','','Salonum')}</div><p class="aa-alt" data-as style="margin-top:10px">Bu akşamki antrenmanla Can’a yetişirsin.</p></article>
  <article class="ak-gon" style="border:0"><h3 style="margin-top:0">Toplulukta bugün</h3>${satir('git:fx-muzik',ik('fa-music'),'Demir Ritim','Kuzey Hattı · 4.812 kişi bununla çalıştı')}${satir('panel:challenge',ik('fa-trophy'),'30 Günde Hareket Alışkanlığı','12. gündesin')}${satir('git:liste1',ik('fa-location-dot'),'Arkadaşlarının salonları','Kadıköy, Moda, Kartal')}</article></div>`}),
  ey:{hik:(e,b,a)=>{b.classList.add('gorul');const x=HIK.find(h=>h[0]===a);pen(e,{bas:HIKM[a][0],alt:HIKM[a][1],ic:`<div class="ak-res" style="${bg(x[2])};height:430px"></div>${a==='sen'?d('panel:seans','btn ana','Antrenmanı aç','style="width:100%"'):d('ekle:'+x[1]+' için alkış','btn',ac(fa('fa-hands-clapping')+' Alkışla',fa('fa-check')+' Alkışladın'),'style="width:100%"')}`});},
    alkis:(e,b,a)=>{const on=b.classList.toggle('on');b.querySelector('span').textContent=+a+(on?1:0)+' alkış';},
    kare:(e,b)=>{b.outerHTML=`<div style="${bg(R.dambil)}">Sen 17.10</div>`;bildir(e,'Karen ortak kareye eklendi.');},
    siraS:(e,b,a)=>{tek(b);q(e,'[data-as]').textContent=a==='1'?'Kuvvet Atölyesi’nde bu hafta 64 kişi arasında 18. sıradasın.':'Bu akşamki antrenmanla Can’a yetişirsin.';}}};

/* ═════════ 7 · TAM EKRAN SEANS ═════════ */
const TS=[['Programın','Üst Vücut Kuvvet','Bugünkü seansın. Bacakların dinlenirken göğüs, sırt ve kol.',R.dambil,32,'p'],['Kısa','Core Uyandırma','Plank, dead bug ve köprü. Ekipman istemez.',R.core,10,'ke','80%'],['Açık hava','Sahilde Hafif Koşu','Konuşabildiğin tempoda. Caddebostan Sahil Parkuru yakın.',R.yol,25,'e'],['Toparlanma','Akşam Esnemesi','Dünkü bacak antrenmanından sonra iyi gelir.',R.esneme,10,'ke','64%'],['Kondisyon','Halatla Tempo','30 saniye çalış, 30 saniye dinlen.',R.halat,15,'k','74%']];
const teDis=dk=>`<small>Süre</small><div class="deger">${d('sure:-5','',fa('fa-minus'),'aria-label="5 dakika azalt"')}<b>${dk}</b>${d('sure:5','',fa('fa-plus'),'aria-label="5 dakika artır"')}</div><div class="cent">${Array.from({length:12},(_,i)=>`<i class="${i<Math.round(dk/5)?'on':''}"></i>`).join('')}</div>`;
const teSay=(t,i)=>`<section class="te-say" data-dk="${t[4]}"><div class="foto" style="${bg(t[3])};background-position:${t[6]||'50%'} center"></div><div class="kaplama"></div><div class="te-yan">${d('tkay','',`<span class="kare koyu">${fa('fa-bookmark')}</span>${ac('Kaydet','Kayıtlı')}`)}${d(i?'panel:hareketler':'panel:seans','',`<span class="kare koyu">${fa('fa-list-ul')}</span>Hareketler`)}${d('git:fx-muzik','',`<span class="kare koyu">${fa('fa-music')}</span>Müzik`)}</div>
  <div class="te-yz"><span class="eyebrow">${t[0]}</span><h2>${t[1]}</h2><p>${t[2]}</p></div><div class="te-kon"><div class="te-dis">${teDis(t[4])}</div>${d('git:fit-egzersiz','te-bas',fa('fa-play')+'Başla')}</div></section>`;
const teListe=f=>TS.map((t,i)=>[t,i]).filter(x=>!f||x[0][5].includes(f)).map(x=>teSay(...x)).join('')+`<section class="te-say te-son"><h2>Bugünün önerileri bitti</h2><p class="aa-alt" style="font-size:16px;margin-bottom:12px">Yenileri pazartesi sabahı gelir.</p><div class="aa-liste">${satir('panel:ilerleme',ik('fa-fire-flame-curved'),'12 gün seri','Bu hafta 3 / 4 antrenman')}${satir('panel:programlarim',ik('fa-clipboard-list'),PROGRAM,'2. hafta · 7 / 48 antrenman')}${satir('panel:challenge',ik('fa-trophy'),'30 Günde Hareket Alışkanlığı','12 / 30 gün')}${satir('git:liste1',ik('fa-location-dot'),'Spor salonları','312 salon · 18 şehir')}${satir('git:liste2',ik('fa-user-tie'),'Antrenörler','184 antrenör · 14 şehir')}</div>${d('tbas','btn',fa('fa-arrow-up')+' Baştan izle','style="width:100%;margin-top:16px"')}</section>`;
const A7={ciz:()=>({koyu:1,evAcik:0,ic:`<div data-tl>${teListe('')}</div>`,ek:`<div class="te-sek">${d('tsuz:','on','Sana göre')}${d('tsuz:k','','Kısa')}${d('tsuz:e','','Ekipmansız')}</div>`}),
  ey:{sure:(e,b,a)=>{const s=b.closest('.te-say');const o=+s.dataset.dk,n=Math.min(60,Math.max(5,+a>0?Math.floor(o/5)*5+5:Math.ceil(o/5)*5-5));if(n===+s.dataset.dk){bildir(e,n===60?'En fazla 60 dakika.':'En az 5 dakika.');return;}s.dataset.dk=n;s.querySelector('.te-dis').innerHTML=teDis(n);},
    tkay:(e,b)=>b.classList.toggle('on'), tsuz:(e,b,a)=>{tek(b);q(e,'[data-tl]').innerHTML=teListe(a);q(e,'.aa-kay').scrollTop=0;}, tbas:e=>q(e,'.aa-kay').scrollTo({top:0,behavior:'smooth'})},
  kaydi:(e,k)=>{const s=k.scrollTop>=(k.querySelectorAll('.te-say').length-1)*844-120;e.classList.toggle('te-acik',s);return s;}};

/* ═════════ 8 · MODÜLER PANO ═════════ */
const kadran=(o,r)=>{const c=2*Math.PI*37;return `<svg viewBox="0 0 84 84"><g transform="rotate(-90 42 42)" fill="none" stroke-width="8"><circle cx="42" cy="42" r="37" stroke="#ECECEC"/><circle cx="42" cy="42" r="37" stroke="${r}" stroke-dasharray="${c*o} ${c}"/></g></svg>`;};
const MOD={
  seans:{g:1,ad:'Bugünkü antrenman',i:'fa-dumbbell',e:'panel:seans',ic:`<span class="bk">${B.siradaki}</span><span class="alt2">19.30 · 32 dk · 6 hareket</span>`},
  hafta:{g:1,ad:'Bu hafta',i:'fa-calendar-days',e:'panel:ilerleme',ic:`<span class="bk">88 <small>/ 120 dk</small></span><span class="mp-gun">${GUN.map(g=>`<i class="${g.ok?'d':g.bugun?'b':''}">${g.g}</i>`).join('')}</span>`},
  seri:{ad:'Seri',i:'fa-fire-flame-curved',e:'panel:challenge',ic:`<span class="bk">12 <small>gün</small></span><span class="alt2">Challenge’da 18 gün kaldı</span>`},
  su:{ad:'Su',i:'fa-glass-water',e:'su',ic:`<span class="bk"><span data-su>5</span> <small>/ 8 bardak</small></span><span class="mp-su">${Array.from({length:8},(_,i)=>`<i class="${i<5?'d':''}"></i>`).join('')}</span><span class="alt2">Dokun, bir bardak ekle</span>`},
  enerji:{ad:'Enerji',i:'fa-fire-flame-simple',e:'panel:enerji',ic:`<span class="bk">1.120 <small>kcal</small></span><span class="alt2">210 kcal harcadın</span>`},
  arkadas:{ad:'Arkadaşlar',i:'fa-user-group',e:'panel:arkadas',ic:`<span class="bk">Ece</span><span class="alt2">19.30’da bacak günü</span>`},
  salon:{ad:'En yakın salon',i:'fa-location-dot',e:'git:detay1',ic:`<span class="bk">1,2 <small>km</small></span><span class="alt2">Kuvvet Atölyesi, 23.00’e kadar açık</span>`},
  muzik:{ad:'Müzik',i:'fa-music',e:'git:fx-muzik',ic:`<span class="bk" style="font-size:22px">Demir Ritim</span><span class="alt2">Kuzey Hattı</span>`}};
const modK=k=>{const m=MOD[k];return `<div class="mp-k ${m.g?'gen':''}" data-mod="${k}">${d(m.e,'ac',`<h4>${fa(m.i)}${m.ad}</h4>${m.ic}`)}<div class="mp-duz">${d('yukari','',fa('fa-arrow-up'),`aria-label="${m.ad} öne al"`)}${d('asagi','',fa('fa-arrow-down'),`aria-label="${m.ad} sona al"`)}${d('cikar','',fa('fa-xmark'),`aria-label="${m.ad} kaldır"`)}</div></div>`;};
const modEk=e=>{const v=[...e.querySelectorAll('[data-mod]')].map(x=>x.dataset.mod);return Object.keys(MOD).filter(k=>!v.includes(k)).map(k=>d('modekle:'+k,'cip',fa('fa-plus')+MOD[k].ad)).join('')||'<p class="aa-alt" style="font-size:15px">Bütün kartlar panonda.</p>';};
const A8={ciz:()=>({ic:`<div class="aa-ic"><div class="mp-kadran">${[['Hazırlık','78',.78,'#0093D0','panel:hazirlik'],['Uyku','86',.86,'#00628A','panel:hazirlik'],['Haftalık','3/4',.75,'#FAC045','panel:ilerleme']].map(x=>d(x[4],'',`<span class="kd">${kadran(x[2],x[3])}<span style="position:relative">${x[1]}</span></span>${x[0]}`)).join('')}</div>
  <div class="mp-kisa">${[['panel:seans','Üst Vücut Kuvvet',R.dambil],['panel:hareketler','Hareketler',R.squat],['git:liste1','Salonlar',R.gym],['git:liste2','Antrenörler',R.sinav],['git:fit-anatomi','Anatomi haritası','', 'fa-person-rays'],['panel:programlarim','Programım','','fa-clipboard-list']].map(x=>d(x[0],'',`<span class="kf" style="${x[2]?bg(x[2]):''}">${x[3]?fa(x[3]):''}</span>${x[1]}`)).join('')}</div>
  <div class="aa-bas"><h3 class="bas">Panon</h3>${d('duzenle','',ac(fa('fa-pen')+' Düzenle',fa('fa-check')+' Bitti'))}</div><div class="mp-izgara" data-mi>${['seans','hafta','seri','su','enerji','salon'].map(modK).join('')}</div>
  ${bas('Panona ekle')}<div style="display:flex;flex-wrap:wrap;gap:8px" data-me></div>${d('sifirla','btn',fa('fa-rotate-left')+' İlk düzene dön','style="width:100%;margin-top:20px"')}</div>`}),
  kur:e=>{q(e,'[data-me]').innerHTML=modEk(e);},
  ey:{duzenle:(e,b)=>{b.classList.toggle('on');q(e,'[data-mi]').classList.toggle('duzenle');},
    yukari:(e,b)=>{const m=b.closest('.mp-k');const o=m.previousElementSibling;if(o)m.parentNode.insertBefore(m,o);else bildir(e,'Bu kart zaten en üstte.');},
    asagi:(e,b)=>{const m=b.closest('.mp-k');const o=m.nextElementSibling;if(o)m.parentNode.insertBefore(o,m);else bildir(e,'Bu kart zaten en altta.');},
    cikar:(e,b)=>{const m=b.closest('.mp-k'),s=m.nextElementSibling,p=m.parentNode,k=m.dataset.mod;m.remove();q(e,'[data-me]').innerHTML=modEk(e);bildir(e,`${MOD[k].ad} kaldırıldı.`,()=>{if(!p.querySelector(`[data-mod="${k}"]`)){p.insertBefore(m,s);q(e,'[data-me]').innerHTML=modEk(e);}});},
    modekle:(e,b,k)=>{q(e,'[data-mi]').insertAdjacentHTML('beforeend',modK(k));q(e,'[data-me]').innerHTML=modEk(e);bildir(e,`${MOD[k].ad} panona eklendi.`);},
    sifirla:e=>{q(e,'[data-mi]').innerHTML=['seans','hafta','seri','su','enerji','salon'].map(modK).join('');q(e,'[data-me]').innerHTML=modEk(e);bildir(e,'Pano ilk düzenine döndü.');},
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
function eeKur(e,s){const h=q(e,'.ee-hero'),r=eRenk(s);h.style.setProperty('--g1',r[0]);h.style.setProperty('--g2',r[1]);q(e,'[data-es]').textContent=(Math.abs(s-17.1667)<.13?'Şimdi ':'')+eSa(s);q(e,'[data-ev]').textContent=Math.round(eg(s));q(e,'[data-et]').textContent=eSoz(s);const z=q(e,'.ee-iz');z.style.left=eX(s)-1+'px';z.style.setProperty('--y',(eY(eg(s))-10)+'px');}
const A9={ciz:()=>({koyu:1,ic:`<div class="ee-hero" style="--g1:#003A57;--g2:#00719F"><div class="yz"><small data-es>Şimdi 17.10</small><div class="buy"><b data-ev>78</b><span>/ 100 enerji</span></div><h2 data-et>${eSoz(17.17)}</h2></div>
  <svg viewBox="0 0 390 200" aria-hidden="true"><defs><linearGradient id="eeDolgu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${eYol}L390 200L0 200Z" fill="url(#eeDolgu)"/><path d="${eYol}" fill="none" stroke="#fff" stroke-width="3.5"/><rect x="${eX(19.5)-7}" y="${eY(88)-7}" width="14" height="14" rx="4" fill="#FAC045"/><text x="${eX(19.5)}" y="${eY(88)-13}" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">Antrenman</text></svg>
  <input type="range" min="6" max="24" step="0.25" value="17.25" aria-label="Günün saati"><span class="ee-iz"></span><div class="ee-sa"><span>06</span><span>12</span><span>18</span><span>24</span></div>
  <div class="aa-ikili">${d('esimdi','btn cam','Şimdiye dön')}${d('panel:seans','btn ana',fa('fa-dumbbell')+' 19.30 seansı')}</div></div>
  <div class="aa-ic">${bas('Antrenmanı ne zaman yapsan?')}<div class="ee-ta">${[18,18.5,19,19.5,20,20.5].map(s=>d('esaat:'+s,s===19.5?'on':'',`${eSa(s)}<b>${Math.round(eg(s))}</b>`)).join('')}</div><p class="aa-alt" data-ep style="font-size:15px;margin-top:12px">19.30 bugünün en iyi saati. Planın zaten burada.</p>
  ${bas('Enerjini ne belirledi?','panel:hazirlik','Ayrıntı')}<div class="aa-liste">${[['fa-bed','Uyku','7 sa 10 dk · iyi','+14'],['fa-dumbbell','Dünkü antrenman','Kalça ve Arka Bacak','−6'],['fa-mug-saucer','Son öğün','16.15 · 320 kcal','+4']].map(x=>`<div class="aa-satir">${ik(x[0])}<span class="yazi"><b>${x[1]}</b><small>${x[2]}</small></span><b>${x[3]}</b></div>`).join('')}</div>
  ${bas('Son 7 gün')}<div class="aa-kart"><span>Ortalama <b>76</b> · bugün <b>78</b></span><div class="ee-gr">${EH.map((x,i)=>`<div class="${i===6?'b':''}"><b>${x[1]}</b><i style="height:${(x[1]-40)*1.9}px"></i>${x[0]}</div>`).join('')}</div></div>
  ${bas('Düşük enerjiye göre')}<div class="aa-liste">${satir('panel:hareket:dead-bug',ik('fa-person'),'Dead Bug','5 dk · core · ekipmansız')}${satir('panel:hareket:kopru',ik('fa-person'),'Köprü','5 dk · kalça · ekipmansız')}</div>
  ${bas('Yarın','panel:programlarim','Program')}<div class="aa-kart gri"><b style="font-size:17px">Dinlenme günü</b><span class="aa-alt" style="font-size:15px">Beklenen enerji 81. 11.00 civarı yürüyüş için iyi.</span></div></div>`}),
  kur:e=>{eeKur(e,17.1667);q(e,'.ee-hero input').addEventListener('input',ev=>eeKur(e,+ev.target.value));},
  ey:{esimdi:e=>{q(e,'.ee-hero input').value=17.25;eeKur(e,17.1667);bildir(e,'Eğri şimdiki saate döndü.');},
    esaat:(e,b,a)=>{tek(b);a=+a;const v=Math.round(eg(a));q(e,'[data-ep]').textContent=a===19.5?'19.30 bugünün en iyi saati. Planın zaten burada.':`Antrenman ${eSa(a)} saatine alındı. Beklenen enerji ${v}, en iyi saatten ${88-v} puan az.`;}}};

/* ═════════ 10 · YAKININDA ═════════ */
const YK={Salon:[0,1],Pilates:[1],Yüzme:[2],Boks:[3]};
const ykK=i=>{const s=SALON[i];return `<article class="yk-k"><div class="res" style="${bg(s.r)}">${d(i?'panel:salon:'+i:'git:detay1','ac','',`aria-label="${s.ad} salonunu aç"`)}<span class="etiket">${s.b}</span>${d('ekle:'+s.ad,'kalp'+(s.kayitli?' on':''),fa('fa-heart'),`aria-label="${s.ad} favorilere ekle"`)}</div>
  <div class="bl"><b>${s.ad}</b><span>${fa('fa-star','style="font-size:13px;color:var(--m)"')} ${s.puan}</span></div><span class="aa-alt">${s.yer} · ${s.km} · ${s.ek} · ${s.acik?'açık':'şu an kapalı'}</span><div class="saat">${s.saat.map(x=>d('yer:'+s.ad+':'+x,'',x)).join('')}</div></article>`;};
const yil=n=>`<span class="yk-yil">${fa('fa-star').repeat(n)}</span>`;
const A10={ciz:()=>({ic:`<div class="aa-ic">${d('panel:ara','yk-ara',`${fa('fa-magnifying-glass','style="font-size:19px"')}<span><b>Nerede çalışmak istersin?</b><small>İstanbul · her branş</small></span>`)}
  <div class="yk-tur">${[['Salon','fa-dumbbell'],['Pilates','fa-child-reaching'],['Yüzme','fa-person-swimming'],['Boks','fa-hand-fist']].map((x,i)=>d('yktur:'+x[0],i?'':'on',fa(x[1])+x[0])).join('')}</div>
  <div data-yl>${YK.Salon.map(ykK).join('')}</div>${d('git:liste1','btn','312 salonun tümü','style="width:100%"')}
  ${bas('Bugünkü planın')}${d('panel:seans','aa-kart mavi aa-satir',`${ik('fa-dumbbell')}<span class="yazi"><b>${B.siradaki}</b><small>19.30 · dambıl ve bench gerekir</small></span>${fa('fa-chevron-right')}`,'style="padding:14px"')}
  ${bas('Bu hafta sevilenler')}<div class="aa-yatay">${[[0,'Bu hafta 64 kişi'],[1,'Bu hafta 41 kişi'],[2,'Bu hafta 38 kişi']].map(x=>d(x[0]?'panel:salon:'+x[0]:'git:detay1','',`<span style="display:block;width:150px;height:186px;border-radius:14px;background-size:cover;background-position:center;${bg(SALON[x[0]].r)}"></span><b style="display:block;margin-top:9px;font-size:15px;width:150px">${SALON[x[0]].ad}</b><span class="aa-alt">${x[1]}</span>`)).join('')}</div>
  ${bas('Arkadaşların ne dedi?')}<div class="aa-yatay">${[['E','Ece Arslan',5,'Kuvvet Atölyesi','Akşam 8’den sonra rahatlıyor, bench için sıra beklemedim.'],['M','Mert',4,'Kulvar Yüzme','Kulvarlar geniş. Soyunma odası hafta sonu kalabalık.']].map(x=>`<div class="aa-kart yk-yor"><div style="display:flex;align-items:center;gap:10px">${av(x[0])}<div style="flex:1"><b>${x[1]}</b><span class="aa-alt" style="margin:0">${x[3]}</span></div></div><p>${x[4]}</p><div style="margin-top:10px">${yil(x[2])}</div></div>`).join('')}</div>
  ${bas('Boş saati olan antrenörler','git:liste2','Tümü')}<div class="aa-liste">${ANT.map(antSatir).join('')}</div>
  ${bas('Salona gitmeden')}<div class="aa-liste">${satir('panel:programlarim',ik('fa-house'),'Evde devam et',PROGRAM+' · 2. hafta')}${satir('panel:mert',kf(R.yol),'Caddebostan Sahil Parkuru','5,5 km · Mert bu sabah koştu')}</div></div>`}),
  ey:{yktur:(e,b,a)=>{tek(b);q(e,'[data-yl]').innerHTML=YK[a].map(ykK).join('');},
    yer:(e,b,a)=>{const [s,t]=a.split(':');const on=!b.classList.contains('on');b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));if(on)b.classList.add('on');bildir(e,on?`${s}, ${t}: yerin ayrıldı.`:`${t} kaydı iptal edildi.`,on?()=>b.classList.remove('on'):null);}}};

/* ───────── Künye: ad, fikir, kaynak uygulama ve halkası ─────────
   Halka: F fitness · T çok tutan, her kategori · O son dönemde ödüllü. 5. alan 1 ise sayfa açılamadı, arama özetinden okundu. */
const L={runna:'https://support.runna.com/en/articles/18490602-your-quick-guide-to-navigating-the-runna-app',join:'https://join.cc/cycling-tips/join-home-screen-just-got-a-major-upgrade',airbnb:'https://news.airbnb.com/product-releases/airbnb-2025-summer-release/',structured:'https://apps.apple.com/us/app/id1499198946',ada:'https://developer.apple.com/design/awards/',asa:'https://www.apple.com/newsroom/2026/12/apple-reveals-the-winners-of-the-2026-app-store-awards/',
  fitbod:'https://help.fitbod.me/hc/en-us/articles/360006269014-Muscle-Recovery',uber:'https://www.uber.com/us/en/newsroom/were-redesigning-the-uber-app-just-for-you/',duo:'https://blog.duolingo.com/new-duolingo-home-screen-design/',gentler:'https://apps.apple.com/us/app/id1576857102',pulse:'https://openai.com/index/introducing-chatgpt-pulse/',ghealth:'https://support.google.com/fitbit/answer/17068213',
  bevel:'https://help.bevel.health/en/articles/10417089',things:'https://apps.apple.com/us/app/id904237743',ahealth:'https://www.apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available/',hevy:'https://www.hevyapp.com/features/discovery-feed/',insta:'https://petapixel.com/2026/10/09/meta-tests-opening-instagram-and-facebook-directly-to-tiktok-style-vertical-video-feeds/',setlog:'https://www.scmp.com/lifestyle/entertainment/article/3350142/what-setlog-app-trending-hong-kong-and-south-korea',
  strava:'https://support.strava.com/en-us/articles/15401583-what-are-suggested-workouts',nb:'https://apps.apple.com/app/not-boring-camera/id6737783441',whoop:'https://www.whoop.com/us/en/thelocker/the-all-new-whoop-home-screen/',spotify:'https://newsroom.spotify.com/2020-03-09/get-to-your-favorites-faster-with-spotifys-new-home-screen/',out:'https://apps.apple.com/us/app/id6751584800',classpass:'https://help.classpass.com'};
const ALT=[
 {s:'hp',ad:'Hafta panosu',fikir:'Ana sayfa haftanın kendisi: güne dokun, o günün antrenmanı açılsın.',ilk:'7 günlük sütun, bugünkü antrenman',geri:'Haftayı tamamlama isteği',eksi:'Programı olmayan üyeye boş kalır',kim:[['Runna','F','Günün antrenmanı, sıradaki üç antrenman, program özeti',L.runna],['JOIN','F','Gün sütunları ve “nasılsın” ayarı',L.join],['Airbnb','T','Gün gün ilerleyen plan',L.airbnb],['Structured','O','Dinlenmeyi de plana koyan düzen (2026 Apple Design Award finalisti)',L.structured]],...A1},
 {s:'vh',ad:'Vücut haritası',fikir:'Uygulama bedenini gösterir: hazır kasa dokun, antrenmanını oradan kur.',ilk:'Ön ve arka kas haritası, seçili kas',geri:'Renklerin her gün değişmesi',eksi:'Set kaydı olmadan harita doğru çalışmaz',kim:[['Fitbod','F','Kas toparlanma yüzdesi ve kasa göre hareket',L.fitbod,1],['Uber','T','En üstte tek soru, altında kısayol',L.uber],['Tide Guide','O','Ekranı kaplayan tek veri görseli',L.ada]],...A2},
 {s:'yl',ad:'Program yolu',fikir:'12 hafta tek bir yol: sıradaki durak bugünün antrenmanı.',ilk:'Seri, puan, bu haftanın durakları',geri:'Seri ve bir sonraki durak',eksi:'Serbest çalışan üyeye dar gelir',kim:[['Duolingo','T','Adım adım tek yol, üstte seri, arkadaşla görev',L.duo],['Runna','F','Haftalara bölünen program',L.runna],['Gentler Streak','O','Dinlenme günü seriyi bozmaz (2024 Apple Design Award)',L.gentler]],...A3},
 {s:'gk',ad:'Günün kartları',fikir:'Her gün beş kart; her kart tek karar ister, sonra biter.',ilk:'Tek büyük kart, iki düğme',geri:'Her sabah yenilenen deste',eksi:'Kart metinleri her gün üretilmeli',kim:[['ChatGPT Pulse','T','Sabah gelen, sonu olan kart destesi',L.pulse,1],['Google Health','F','Koçun hazırladığı günlük öneri',L.ghealth],['Bevel','O','Ölçümü yapılacak işe çevirme (2026 yılın Apple Watch uygulaması)',L.asa]],...A4},
 {s:'ga',ad:'Gün akışı',fikir:'Gün saat saat akar; boş aralığa antrenman yerleşir.',ilk:'Vakte göre selam, günün saatleri',geri:'Sabah, öğle ve akşam farklı içerik',eksi:'Uyku ve öğün verisi ister',kim:[['Structured','O','Saat çizelgesi ve tamamlama kutusu (2026 Apple Design Award finalisti)',L.structured],['Things 3','O','Akşamı ayrı düşünen gün listesi (2026 yılın Mac uygulaması)',L.things],['Airbnb','T','Saat saat gezi planı',L.airbnb],['Apple Health','F','Vakte göre değişen özet',L.ahealth]],...A5},
 {s:'ak',ad:'Antrenman akışı',fikir:'Arkadaşların ne yaptıysa ana sayfa o; beğendiğini programına ekle.',ilk:'Arkadaş kareleri, ortak başlama',geri:'Arkadaşın yeni antrenmanı',eksi:'Arkadaşı olmayan üyede boş kalır',kim:[['Hevy','F','Antrenman akışı, programa ekleme',L.hevy,1],['Instagram','T','Üstte hikâye şeridi',L.insta,1],['setlog','O','Yakın arkadaşlarla ortak kare (2026 App Store Kültürel Etki)',L.asa],['Strava','O','Haftalık özet (2026 Google Play en iyi çoklu cihaz)',L.strava]],...A6},
 {s:'te',ad:'Tam ekran seans',fikir:'Yukarı kaydır, seansı gör, süresini çevir, başla.',ilk:'Tek seans, süre kadranı, büyük Başla',geri:'Haftalık yeni öneriler',eksi:'İlerleme geride kalır, iyi görsel ister',kim:[['TikTok ve Instagram','T','Dikey tam ekran akış',L.insta,1],['Strava','F','Haftalık kişisel antrenman önerisi',L.strava],['(Not Boring) Camera','O','Elle çevrilen kadran, iri düğme (2026 yılın iPhone uygulaması)',L.nb,1]],...A7},
 {s:'mp',ad:'Modüler pano',fikir:'Herkes kendi ana sayfasını kurar: kart ekler, taşır, kaldırır.',ilk:'Üç kadran, altı kısayol, ilk kart',geri:'Kendi seçtiğin sayılar',eksi:'Ayarlamayan üye sıradan bir pano görür',kim:[['WHOOP','F','Üstte üç kadran',L.whoop,1],['Spotify','T','Altı kısayollu ızgara',L.spotify],['Bevel','O','Kart ekleme, sıralama, ilk düzene dönme (2026 yılın Apple Watch uygulaması)',L.bevel]],...A8},
 {s:'ee',ad:'Enerji eğrisi',fikir:'Günün enerjisi tek eğri: parmağını gezdir, en iyi saati bul.',ilk:'Büyük sayı, saatlik eğri',geri:'Eğrinin her gün değişmesi',eksi:'Saatlik tahmin için saat verisi şart',kim:[['Tide Guide','O','Tam ekran saatlik eğri, günle değişen renk (2026 Apple Design Award)',L.ada],['The Outsiders','F','Hazırlık puanı ve nedenleri',L.out],['Spotify','T','Günün saatine göre karşılama',L.spotify]],...A9},
 {s:'yk',ad:'Yakınında',fikir:'Önce yer: yakındaki salonu ve boş saatini gör, yerini ayır.',ilk:'Arama, branş sekmeleri, büyük salon kartı',geri:'Boş saatler ve arkadaş yorumları',eksi:'Evde çalışan üyeye uzak; canlı saat verisi ister',kim:[['ClassPass','F','Branşa, saate ve uzaklığa göre seçim',L.classpass,1],['Airbnb','T','Tek arama, kategori sekmeleri, büyük görselli kart',L.airbnb],['Letterboxd','O','Haftanın sevilenleri, arkadaş yorumu (2026 yılın Apple TV uygulaması)',L.asa]],...A10}
].map((a,i)=>({...a,no:i+1}));
const SIRALAMA=[[1,'Onaylı Bugün ekranına en yakın olan. Elimizdeki program verisiyle hemen çalışır; haftayı bitirme isteği geri getirir.'],[2,'Fit’i diğer uygulamalardan en çok ayıran ekran. Kas haritası zaten var; set kaydı gelince doğru çalışır.'],[3,'Geri dönüşü en güçlü olan; dinlenme gününü de ödüllendirir. Programa bağlı kalır.'],[8,'Her üyeye uyar, ama ilk açılışta karakteri zayıf.'],[5,'Günü iyi anlatır, uyku ve öğün kaydı ister.'],[4,'Çok sade; her gün yeni kart üretmek gerekir.'],[9,'En çarpıcı görüntü; saat verisi olmadan tahmin zayıf kalır.'],[10,'Salon arayan için çok iyi, günlük kullanım için zayıf.'],[7,'Keşif sekmesi olarak daha uygun.'],[6,'Yeterli arkadaş olmadan boş kalır; sonraki sürüme uygun.']];
const HA={F:'Fitness',T:'Trend',O:'Ödüllü'}, hl=h=>`<span class="hlk ${h}">${HA[h]}</span>`, kay=k=>`<a href="${k[3]}" target="_blank" rel="noopener">${k[0]}</a>${k[4]?'*':''}`;

/* ───────── Basım ───────── */
const YAN=[['liste1','Spor Salonları'],['detay1','Salon detayı'],['liste2','Antrenörler'],['detay2','Antrenör profili']];
function sayfa(){
  const t=document.getElementById('aaKiyas');
  t.innerHTML=`<thead><tr><th>Alternatif</th><th>Ana fikir</th><th>${hl('F')}</th><th>${hl('T')}</th><th>${hl('O')}</th><th>İlk ekranda</th><th>Geri getiren</th><th>Zayıf yanı</th></tr></thead><tbody>${ALT.map(a=>`<tr><td class="kok"><a href="#alt-${a.no}">${a.no}. ${a.ad}</a></td><td>${a.fikir}</td>${['F','T','O'].map(h=>`<td>${a.kim.filter(k=>k[1]===h).map(kay).join(', ')}</td>`).join('')}<td>${a.ilk}</td><td>${a.geri}</td><td>${a.eksi}</td></tr>`).join('')}</tbody>`;
  document.getElementById('aaSira').innerHTML=`<thead><tr><th>Sıra</th><th>Alternatif</th><th>Neden</th></tr></thead><tbody>${SIRALAMA.map((x,i)=>`<tr><td>${i+1}</td><td class="kok"><a href="#alt-${x[0]}">${x[0]}. ${ALT[x[0]-1].ad}</a></td><td>${x[1]}</td></tr>`).join('')}</tbody>`;
  document.getElementById('aaListe').innerHTML=ALT.map(a=>`<section class="sira" id="alt-${a.no}"><div class="sira-bas"><h2>${a.no}. ${a.ad}</h2></div><p class="aciklama">${a.fikir}</p>
   <div class="tablo-sar"><table class="tablo"><thead><tr><th>Uygulama</th><th>Halka</th><th>Alınan parça</th></tr></thead><tbody>${a.kim.map(k=>`<tr><td class="kok">${kay(k)}</td><td>${hl(k[1])}</td><td>${k[2]}</td></tr>`).join('')}</tbody></table></div>
   <div class="telefonlar aa-telefonlar"><div class="tel-kutu"><div class="tel-ad"><i class="nokta" style="background:${M.renk}"></i>Fit <span>· ${a.no}. ${a.ad}</span></div>${ekran(a)}</div>${YAN.map(y=>`<div style="display:contents" data-kok="${y[0]}" data-yalniz="fit" data-etiket="${y[1]}"></div>`).join('')}</div></section>`).join('');
  document.querySelectorAll('.ekran.aa').forEach(e=>{const a=ALT[e.dataset.aa-1];if(a.kur)a.kur(e);const k=e.querySelector('.aa-kay'),u=e.querySelector('.aa-ust'),dr=e.querySelector('.durum'),koyu=dr.classList.contains('acik');
    k.addEventListener('scroll',()=>{const s=a.kaydi?a.kaydi(e,k):k.scrollTop>(koyu?60:4);u.classList.toggle('kaydi',s);if(koyu)dr.classList.toggle('acik',!s);},{passive:true});});
}
document.addEventListener('click',ev=>{const y=ev.target.closest('.aa-kopya');if(y){kopyaTik(y,ev.target);return;}
  const e=ev.target.closest('.ekran.aa');if(!e)return;const a=ALT[e.dataset.aa-1];if(a.tik&&a.tik(e,ev.target))return;
  const b=ev.target.closest('[data-e]');if(!b)return;const [k,...r]=b.dataset.e.split(':');const f=a.ey[k]||EY[k];if(f)f(e,b,r.join(':'));});
document.addEventListener('input',ev=>{if(!ev.target.matches('[data-ara]'))return;ev.target.parentNode.querySelector('[data-al]').innerHTML=aListe(ev.target.value.trim());});
document.addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;document.querySelectorAll('.aa-kopya').forEach(x=>x.remove());document.querySelectorAll('.ekran.aa').forEach(kapat);});
/* Bu dosya sayfanın sonunda yüklenir: önce [data-kok] yuvaları oluşur, sonra kok.js DOMContentLoaded'da onları basar. */
sayfa();
})();
