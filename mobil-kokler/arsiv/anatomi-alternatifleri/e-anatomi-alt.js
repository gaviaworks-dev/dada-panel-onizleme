/* Anatomi ekranı için beş alternatif (21.12.2026). Veri ve hareketler asıl Anatomi ekranıyla aynıdır; seçilen, asıl ekranın yerine geçer. */
(function(){
const {fa,bg,d,seg,btn,etiket,cubuk,kf,yat,R,harita,KAS,ik}=Object.assign({KAS:DFV.KAS},DF), A=DF.anatomi, {KAD,V,yogKas,kasHareket,foto,kisa,kasHal,H,anKas,LEJ}=A;
const q=(e,s)=>e.querySelector(s), qq=(e,s)=>[...e.querySelectorAll(s)], GR='Anatomi alternatifleri', yuzde=k=>KAS[k]||90, gor=k=>(V().kaslar[k]||{}).gorunum||'on';
const NG=()=>A.ng(), GL=()=>Object.keys(NG()), gBul=k=>GL().find(g=>NG()[g][1].includes(k))||'gogus', ilk=g=>NG()[g][1][0], hazir=g=>A.ngh()[g]?'Hazır olması: '+A.ngh()[g]:kasHal(ilk(g));
const ton=y=>y>=90?'hazir':y>=55?'orta':'dinlen';
const segYon=y=>seg('ayon',[['on','Ön'],['arka','Arka']],y), segModel=()=>seg('amodel',[['erkek','Erkek'],['kadin','Kadın']],DF.model());
const har=(e,s)=>{const h=H(s),on=e._sec.includes(s);return `<div class="al-har">${d('git:egzersiz/'+s,'al-hg',`${kf(foto(s))}<span class="yazi"><b>${kisa(h)}</b><small>${h.ek.split(' /')[0]} · ${h.dk} dk</small></span>`)}${d('aekle:'+s,'al-arti'+(on?' on':''),fa(on?'fa-check':'fa-plus'),`aria-label="${kisa(h)} ekle" aria-pressed="${on}"`)}</div>`;};
const harL=(e,k,n)=>{const l=kasHareket(k).slice(0,n||4);return l.length?l.map(h=>har(e,h.s)).join(''):'<p class="al-yok">Bu kası doğrudan çalıştıran hareket henüz listede yok.</p>';};
const altIc=e=>{const l=e._sec;return l.length?btn('git:tam-ekran/'+l.join('+'),`Başla · ${l.length} hareket, ${l.reduce((t,s)=>t+H(s).dk,0)} dk`,'ana','fa-play'):btn('git:antrenman','Bugünkü antrenmanını aç','ana');};
const bilgiDug=k=>d('abilgi:'+k,'al-bilgi',`${fa('fa-circle-info')} Kas bilgisi`);
const ara=d('avara','al-ara',fa('fa-magnifying-glass')+'Bugün ne çalışıyorsun?');

/* Haritalar: data-h="on|arka", data-g ile kırpma (kas grubuna yakınlaşma) */
const hrt=(y,k,ek)=>`<div class="al-h" data-h="${y}" ${ek||''}>${harita(y,yogKas(),k)}</div>`;
function kutu(svg,kaslar,oran){const p=kaslar.flatMap(k=>[...svg.querySelectorAll(`[data-kas="${k}"]`)]);if(!p.length)return [0,0,758,1380];
  let x0=1e4,y0=1e4,x1=0,y1=0;p.forEach(n=>{const b=n.getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height);});
  let w=(x1-x0)*1.35+60,h=(y1-y0)*1.35+60;if(w/h<oran)w=h*oran;else h=w/oran;const cx=(x0+x1)/2,cy=(y0+y1)/2;return [cx-w/2,Math.max(-40,cy-h/2),w,h];}
function yaklas(svg,son,an){cancelAnimationFrame(svg._r);const v=svg.getAttribute('viewBox').split(/\s+/).map(Number);if(!an||!DF.hareket()){svg.setAttribute('viewBox',son.join(' '));return;}
  const t0=performance.now(),ad=t=>{const p=Math.min(1,(t-t0)/460),z=1-Math.pow(1-p,3);svg.setAttribute('viewBox',v.map((a,i)=>(a+(son[i]-a)*z).toFixed(1)).join(' '));if(p<1)svg._r=requestAnimationFrame(ad);};svg._r=requestAnimationFrame(ad);}

/* Ortak kas seçimi */
const isaret=(e)=>{qq(e,'[data-h] .secili').forEach(x=>x.classList.remove('secili'));(e.tanim.grupSec?NG()[e._g][1]:[e._kas]).forEach(k=>qq(e,`[data-h] [data-kas="${k}"]`).forEach(x=>x.classList.add('secili')));};
const yon=(e,y)=>{e._yon=y;qq(e,'[data-tek] [data-h]').forEach(x=>x.hidden=x.dataset.h!==y);qq(e,'[data-e^="ayon:"]').forEach(x=>{const o=x.dataset.e==='ayon:'+y;x.classList.toggle('on',o);x.setAttribute('aria-selected',o);});};
function sec(e,k,an){if(!KAD[k]||!V().kaslar[k])return;e._kas=k;e._g=gBul(k);if(!q(e,`[data-tek] [data-h="${e._yon}"] [data-kas="${k}"]`))yon(e,gor(k));isaret(e);e.tanim.yenile(e,an);}
const altYaz=e=>{q(e,'.df-altcubuk').innerHTML=altIc(e);};
const EY={
  ayon:(e,b,y)=>{yon(e,y);const uy=q(e,`[data-tek] [data-h="${y}"] [data-kas="${e._kas}"]`);sec(e,uy?e._kas:y==='arka'?'latissimus':'gogus',1);},
  amodel:(e,b,m)=>{DF.tek(b);DF.modelSec(m);},
  akas:(e,b,k)=>{DF.kapat(e);sec(e,k,1);},agrup:(e,b,g)=>sec(e,ilk(g),1),
  vsec:(e,b,k)=>{DF.kapat(e);sec(e,k,1);q(e,'.aa-kay').scrollTo({top:0,behavior:DF.hareket()?'smooth':'auto'});},
  aekle:(e,b,s)=>{const v=e._sec.includes(s);e._sec=v?e._sec.filter(x=>x!==s):e._sec.concat(s);qq(e,`[data-e="aekle:${s}"]`).forEach(x=>{x.classList.toggle('on',!v);x.setAttribute('aria-pressed',!v);x.innerHTML=fa(v?'fa-plus':'fa-check');});altYaz(e);},
  abilgi:(e,b,k)=>DF.pen(e,{bas:KAD[k],alt:'Kas bilgisi',ic:`<div class="al-kb">${anKas(k)}</div>`}),
  avara:e=>DF.ekranlar.anatomi.ey.vara(e)
};
const tikla=(e,h)=>{const p=h.closest('[data-h] .an-bolge');if(p)sec(e,p.dataset.kas,1);};
const ekran=(n,ad,o)=>DF.ekran('anatomi-'+n,Object.assign({ad:`${n}. ${ad}`,grup:GR,sira:n,tikla,s:'al al'+n,iskelet:'detay'},o,{
  ciz(p,e){e._sec=[];e._kas=KAD[p]&&V().kaslar[p]?p:'gogus';e._g=gBul(e._kas);e._yon=gor(e._kas);const c=o.ciz(e);return Object.assign({alt:altIc(e)},c,{ad:'Anatomi'});},
  kur(e){isaret(e);requestAnimationFrame(()=>{if(e.isConnected)o.yenile(e);});if(o.kur)o.kur(e);},ey:Object.assign({},EY,o.ey)}));
const ozet=k=>`<div class="al-oz"><div><h2>${KAD[k]}</h2><p>${kasHal(k)}</p></div><span class="al-yz ${ton(yuzde(k))}">%${yuzde(k)}</span></div>`;

/* Seçili kasın yanına çizgiyle bağlı etiket */
function etk(e){const s=q(e,'[data-sahne]'),c=q(e,'[data-etk]'),p=qq(e,`[data-tek] [data-h="${e._yon}"] [data-kas="${e._kas}"]`);if(!p.length||!s.offsetWidth)return;const r=s.getBoundingClientRect(),z=r.width/s.offsetWidth,uc=[];
  p.forEach(n=>{const b=n.getBBox(),m=n.getScreenCTM(),t=(x,y)=>[(m.a*x+m.c*y+m.e-r.left)/z,(m.b*x+m.d*y+m.f-r.top)/z];const [x,y]=t(b.x+b.width*.8,b.y+Math.min(b.height*.42,120));uc.push([x,y]);});
  const [x,y]=uc.sort((a,b)=>b[0]-a[0])[0],W=s.offsetWidth,L=W-116,ty=Math.max(34,Math.min(s.offsetHeight-90,y-46));
  c.innerHTML=`<svg width="${W}" height="${s.offsetHeight}" aria-hidden="true"><path d="M${x.toFixed(0)} ${y.toFixed(0)}L${Math.max(x+8,L-14).toFixed(0)} ${(ty+26).toFixed(0)}H${L}" /><rect x="${(x-5).toFixed(0)}" y="${(y-5).toFixed(0)}" width="10" height="10" rx="3"/></svg><div class="al-et" style="left:${L}px;top:${ty}px"><b>${KAD[e._kas]}</b><span>%${yuzde(e._kas)}</span></div>`;}

/* 1 · Aydınlık sahne */
ekran(1,'Aydınlık sahne',{tur:'alt',
  ciz:e=>({ic:`<div class="aa-ic">${ara}<div class="al-segler">${segYon(e._yon)}${segModel()}</div><div class="al-sahne" data-sahne data-tek>${hrt('on',e._kas,e._yon==='on'?'':'hidden')}${hrt('arka',e._kas,e._yon==='arka'?'':'hidden')}<div data-etk></div></div><div class="vh-lej al-lej">${LEJ}</div><div data-oz aria-live="polite"></div><div data-hl></div><div data-bd></div></div>`}),
  yenile(e){etk(e);q(e,'[data-oz]').innerHTML=ozet(e._kas)+cubuk(yuzde(e._kas));q(e,'[data-hl]').innerHTML=harL(e,e._kas);q(e,'[data-bd]').innerHTML=bilgiDug(e._kas);},
  haller:[{ad:'1. Aydınlık sahne, arkadan',p:'gluteus-maximus'}]});

/* 2 · Büyük model: gövde ekranı doldurur, bilgi alttaki kâğıtta */
ekran(2,'Büyük model',{tur:'foto',
  ciz:e=>({ic:`<div class="aa-hero al-koyu" data-sahne><div data-tek>${hrt('on',e._kas,e._yon==='on'?'':'hidden')}${hrt('arka',e._kas,e._yon==='arka'?'':'hidden')}</div><div data-etk></div><div class="al-arac">${segYon(e._yon)}${segModel()}</div></div><div class="aa-ic"><div data-oz aria-live="polite"></div><div data-hl></div><div data-bd></div><div class="vh-lej al-lej">${LEJ}</div></div>`}),
  yenile(e){etk(e);q(e,'[data-oz]').innerHTML=ozet(e._kas);q(e,'[data-hl]').innerHTML=harL(e,e._kas);q(e,'[data-bd]').innerHTML=bilgiDug(e._kas);},
  haller:[{ad:'2. Büyük model, dinlenen kas',p:'hamstring'}]});

/* 3 · Yakın plan: bölge seçilince harita o bölgeye yaklaşır */
ekran(3,'Yakın plan',{tur:'foto',
  ciz:e=>({ic:`<div class="aa-hero al-yakin"><div class="foto" style="${bg(R.salonSb)}"></div><div class="vh-renk"></div><div class="serit al-bolge" role="group" aria-label="Bölge">${d('atum','cip','Tüm vücut')}${GL().map(g=>d('agrup:'+g,'cip',NG()[g][0])).join('')}</div><div class="al-pl" data-sahne data-tek>${hrt('on',e._kas,e._yon==='on'?'':'hidden')}${hrt('arka',e._kas,e._yon==='arka'?'':'hidden')}</div><div class="al-konum" data-kon aria-hidden="true"></div><div class="al-kunye" data-oz aria-live="polite"></div></div><div class="aa-ic"><div class="serit" data-kaslar role="group" aria-label="Kas"></div><div data-hl></div><div data-bd></div><div class="al-segler">${segYon(e._yon)}${segModel()}</div></div>`}),
  yenile(e,an){const s=q(e,`[data-tek] [data-h="${e._yon}"] svg`),pl=q(e,'.al-pl'),o=pl.offsetWidth/pl.offsetHeight||1,gk=NG()[e._g][1],v=e._tum?[0,0,758,1380]:kutu(s,gk,o);yaklas(s,v,an);
    qq(e,'.al-bolge .cip').forEach(x=>{const o=e._tum?x.dataset.e==='atum':x.dataset.e==='agrup:'+e._g;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o);if(o){const b=x.parentNode;b.scrollTo({left:x.offsetLeft-b.offsetWidth/2+x.offsetWidth/2,behavior:an&&DF.hareket()?'smooth':'auto'});}});
    q(e,'[data-kon]').innerHTML=harita(e._yon,yogKas(),e._kas).replace(/<\/svg>\s*$/,e._tum?'</svg>':`<rect x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx="30"/></svg>`);
    q(e,'[data-oz]').innerHTML=`<div><small>${e._yon==='on'?'Önden':'Arkadan'}</small><h2>${KAD[e._kas]}</h2><p>${kasHal(e._kas)}</p></div><span class="al-yuz">%${yuzde(e._kas)}</span>`;
    q(e,'[data-kaslar]').innerHTML=gk.filter(k=>V().kaslar[k]).map(k=>d('akas:'+k,'cip'+(k===e._kas?' on':''),KAD[k],`aria-pressed="${k===e._kas}"`)).join('');q(e,'[data-hl]').innerHTML=harL(e,e._kas);q(e,'[data-bd]').innerHTML=bilgiDug(e._kas);},
  ey:{atum:e=>{e._tum=1;e.tanim.yenile(e,1);},agrup:(e,b,g)=>{e._tum=0;sec(e,ilk(g),1);},akas:(e,b,k)=>{DF.kapat(e);e._tum=0;sec(e,k,1);}},
  tikla:(e,h)=>{const p=h.closest('[data-tek] .an-bolge');if(p){e._tum=0;sec(e,p.dataset.kas,1);}},
  haller:[{ad:'3. Yakın plan, sırt',p:'latissimus'},{ad:'3. Yakın plan, tüm vücut',sonra:e=>e.tanim.ey.atum(e)}]});

/* 4 · Kas listesi: iki yüz birlikte, altında bölge bölge açılan liste */
const satir4=(e,g)=>{const k=ilk(g),y=yuzde(k),ac=e._ac===g;return `<div class="al-grup${ac?' acik':''}">${d('aac:'+g,'al-gb',`${kf(foto((kasHareket(k)[0]||{}).s))}<span class="yazi"><b>${NG()[g][0]}</b><small>${hazir(g)}</small><span class="al-cb ${ton(y)}"><i style="width:${y}%"></i></span></span><b class="al-y">%${y}</b>${fa('fa-chevron-down')}`,`aria-expanded="${ac}"`)}${ac?`<div class="al-gi"><div class="serit">${NG()[g][1].filter(x=>V().kaslar[x]).map(x=>d('abilgi:'+x,'cip',`${fa('fa-circle-info')} ${KAD[x]}`)).join('')}</div>${harL(e,k,3)}</div>`:''}</div>`;};
ekran(4,'Kas listesi',{tur:'alt',grupSec:1,
  ciz:e=>{e._ac=e._g;e._sr='vucut';return {ic:`<div class="aa-ic"><div class="al-cift" data-cift>${hrt('on',e._kas)}${hrt('arka',e._kas)}</div><div class="vh-lej al-lej">${LEJ}</div><div class="al-segler">${seg('asira',[['vucut','Sırayla'],['hazir','Önce hazır']],'vucut')}${segModel()}</div><div data-ls></div></div>`};},
  yenile(e){const l=GL();if(e._sr==='hazir')l.sort((a,b)=>yuzde(ilk(b))-yuzde(ilk(a)));q(e,'[data-ls]').innerHTML=l.map(g=>satir4(e,g)).join('');},
  ey:{aac:(e,b,g)=>{e._ac=e._ac===g?'':g;e._g=g;e._kas=ilk(g);isaret(e);e.tanim.yenile(e);const x=q(e,`[data-e="aac:${g}"]`);x.focus({preventScroll:true});},asira:(e,b,s)=>{DF.tek(b);e._sr=s;e.tanim.yenile(e);}},
  tikla:(e,h)=>{const p=h.closest('[data-h] .an-bolge');if(!p||!KAD[p.dataset.kas])return;e._kas=p.dataset.kas;e._g=e._ac=gBul(e._kas);isaret(e);e.tanim.yenile(e);q(e,'.al-grup.acik').scrollIntoView({block:'nearest',behavior:DF.hareket()?'smooth':'auto'});},
  haller:[{ad:'4. Kas listesi, önce hazır olanlar',sonra:e=>q(e,'[data-e="asira:hazir"]').click()}]});

/* 5 · Kas kartları: yana kaydırılan büyük kartlar */
const kart5=(e,g)=>{const k=ilk(g),y=yuzde(k);return `<article class="al-kart" data-g="${g}" aria-label="${NG()[g][0]}"><div class="al-kg">${hrt(gor(k),k)}</div><div class="al-ki"><div class="al-oz"><div><h2>${NG()[g][0]}</h2><p>${hazir(g)}</p></div><span class="al-yz ${ton(y)}">%${y}</span></div>${harL(e,k,3)}${bilgiDug(k)}</div></article>`;};
ekran(5,'Kas kartları',{tur:'alt',
  ciz:e=>({ic:`<div class="al-ust5"><div class="serit al-bolge" role="group" aria-label="Bölge">${GL().map(g=>d('akart:'+g,'cip',NG()[g][0])).join('')}</div></div><div class="al-raf" data-raf>${GL().map(g=>kart5(e,g)).join('')}</div><div class="aa-ic al-alt5"><div class="al-segler">${segModel()}</div></div>`}),
  yenile(e,an){qq(e,'.al-kart').forEach(c=>{const s=q(c,'svg'),b=q(c,'.al-kg');yaklas(s,kutu(s,NG()[c.dataset.g][1],b.offsetWidth/b.offsetHeight||1));NG()[c.dataset.g][1].forEach(k=>c.querySelectorAll(`[data-h] [data-kas="${k}"]`).forEach(x=>x.classList.add('secili')));});e.tanim.git5(e,e._g,an);},
  git5(e,g,an){const r=q(e,'[data-raf]'),c=q(e,`.al-kart[data-g="${g}"]`);r.scrollTo({left:c.offsetLeft-(r.offsetWidth-c.offsetWidth)/2,behavior:an&&DF.hareket()?'smooth':'auto'});e.tanim.cip5(e,g);},
  cip5(e,g){e._g=g;qq(e,'.al-bolge .cip').forEach(x=>{const o=x.dataset.e==='akart:'+g;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o);if(o)x.parentNode.scrollTo({left:x.offsetLeft-x.parentNode.offsetWidth/2+x.offsetWidth/2,behavior:'auto'});});},
  kur(e){const r=q(e,'[data-raf]');let t;r.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const o=r.scrollLeft+r.offsetWidth/2,c=qq(e,'.al-kart').sort((a,b)=>Math.abs(a.offsetLeft+a.offsetWidth/2-o)-Math.abs(b.offsetLeft+b.offsetWidth/2-o))[0];if(c&&c.dataset.g!==e._g)e.tanim.cip5(e,c.dataset.g);},90);},{passive:true});},
  ey:{akart:(e,b,g)=>e.tanim.git5(e,g,1),akas:(e,b,k)=>{DF.kapat(e);e.tanim.git5(e,gBul(k),1);},vsec:(e,b,k)=>{DF.kapat(e);e.tanim.git5(e,gBul(k),1);}},
  tikla:(e,h)=>{const p=h.closest('[data-h] .an-bolge');if(p)e.tanim.git5(e,gBul(p.dataset.kas),1);},
  haller:[{ad:'5. Kas kartları, arka bacak',p:'hamstring'}]});

/* Model değişince haritalar yeniden çizilir */
DF.olay('model',()=>document.querySelectorAll('.df-ekran.al').forEach(e=>{qq(e,'[data-h]').forEach(x=>{x.innerHTML=harita(x.dataset.h,yogKas(),e._kas);});qq(e,'[data-e^="amodel:"]').forEach(x=>{const o=x.dataset.e==='amodel:'+DF.model();x.classList.toggle('on',o);x.setAttribute('aria-selected',o);});isaret(e);e.tanim.yenile(e);}));
})();
