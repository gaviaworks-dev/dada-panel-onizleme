/* DadaFit uygulaması · ortak çekirdek. Ekranlar uygulama/e-*.js dosyalarında DF.ekran() ile eklenir.
   Kurallar ve ekran listesi: docs/fit-uygulama-sozlesme.md */
(function(){
const X=window.DFV,{M,B}=X;
/* ───────── Küçük parçalar (ana-alternatifler.js ile aynı ad ve sınıflar) ───────── */
const fa=(n,ek)=>`<i class="fa-solid ${n}" ${ek||''} aria-hidden="true"></i>`;
const bg=u=>`background-image:url('${u}')`;
const vars=`--m:${M.renk};--m-koyu:${M.koyu};--m-derin:${M.derin};--m-tint:${M.tint};--m-cizgi:${M.cizgi};--logo:url('${M.logo}')`;
/* d(eylem, sınıf, içerik, ek): basılabilir her şey buradan geçer. */
const d=(e,c,ic,ek)=>`<button type="button" class="${c||''}" data-e="${e}" ${ek||''}>${ic}</button>`;
const bas=(t,e,et)=>`<div class="aa-bas"><h3 class="bas">${t}</h3>${e?d(e,'',`${et||'Tümü'} ${fa('fa-chevron-right')}`):''}</div>`;
const satir=(e,sol,b,s,sag)=>{const ic=`${sol||''}<span class="yazi"><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${sag===undefined?(e?fa('fa-chevron-right'):''):sag}`;return e?d(e,'aa-satir',ic):`<div class="aa-satir">${ic}</div>`;};
const liste=l=>`<div class="aa-liste">${l.join('')}</div>`;
const ik=n=>`<span class="aa-ik">${fa(n)}</span>`;
const kf=u=>`<span class="aa-kf" style="${bg(u)}"></span>`;
const av=(h,r)=>r?`<span class="avatar" style="${bg(r)};background-size:cover;background-position:center" role="img" aria-label="${h}"></span>`:`<span class="avatar">${h}</span>`;
const cubuk=y=>`<div class="aa-cubuk"><i style="width:${y}%"></i></div>`;
const ac=(a,k)=>`<span class="k">${a}</span><span class="a">${k}</span>`;
const yz=(b,s)=>`<span class="yz"><b>${b}</b>${s?`<small>${s}</small>`:''}</span>`;
const fk=(e,u,b,s,st,ek)=>d(e,'aa-fk',`${ek||''}${yz(b,s)}`,`style="${bg(u)};${st||''}"`);
const yat=ic=>`<div class="aa-yatay">${ic}</div>`, cift=ic=>`<div class="aa-cift">${ic}</div>`, uc=ic=>`<div class="aa-uc">${ic}</div>`;
const etiket=(t,c)=>`<span class="df-etk ${c||''}">${t}</span>`;
const btn=(e,t,c,i,ek)=>d(e,'btn '+(c||''),`${i?fa(i)+' ':''}${t}`,ek);
const ikili=(...b)=>`<div class="aa-ikili">${b.join('')}</div>`;
/* Seçenekler: l = [[değer, yazı, simge?], …]; e: eylem adı, tıklanınca eylem(e,b,değer) */
const seg=(e,l,on)=>`<div class="seg" role="tablist">${l.map(x=>d(`${e}:${x[0]}`,x[0]===on?'on':'',x[1],`role="tab" aria-selected="${x[0]===on}"`)).join('')}</div>`;
const cipler=(e,l,on)=>`<div class="serit">${l.map(x=>d(`${e}:${x[0]}`,'cip '+(x[0]===on?'on':''),`${x[2]?fa(x[2])+' ':''}${x[1]}`,`aria-pressed="${x[0]===on}"`)).join('')}</div>`;
/* Form: girdi({ad,etiket,tip,deger,ipucu,hata,not,ik,ek}) */
/* Onay cümlesi: [Metnin adı](yasal-metin anahtarı) yazılan yer cümle içinde altı çizili bağlantı olur (Gourmet kalıbı) */
const onayYazi=y=>y.replace(/\[([^\]]+)\]\(([\w-]+)\)/g,(t,a,k)=>`<span class="df-metin" role="link" tabindex="0" data-e="git:yasal-metin/${k}">${a}</span>`), onayDuz=y=>y.replace(/\[([^\]]+)\]\([\w-]+\)/g,'$1');
/* Telefon: Türkiye numarası, baştaki 0 ve 90 düşer (Gourmet ile aynı) */
const telBic=v=>{v=(v||'').replace(/\D/g,'');if(v.length>10)v=v.replace(/^(0090|90)/,'');return v.replace(/^0+/,'').slice(0,10).replace(/^(\d{3})(\d{1,3})?(\d{1,2})?(\d{1,2})?$/,(t,a,b,c,e)=>[a,b,c,e].filter(Boolean).join(' '));};
const telHata=v=>/^0?5\d{9}$/.test((v||'').replace(/\D/g,''))?'':'5 ile başlayan 10 haneli numaranı yaz.';
const telKod=(e,v)=>{const k=e.querySelector('.df-ulke b');return !k||k.textContent==='+90'?telHata(v):/^\d{6,14}$/.test(v.replace(/\D/g,''))?'':'Numaranı ülke kodu olmadan yaz.';};
/* Ülke kodu yalnız profil ve iletişimde var (kardeş uygulamalar gibi); üye olurken sorulmaz */
const ULKE=[['🇹🇷','Türkiye','+90'],['🇩🇪','Almanya','+49'],['🇦🇿','Azerbaycan','+994'],['🇦🇹','Avusturya','+43'],['🇧🇪','Belçika','+32'],['🇫🇷','Fransa','+33'],['🇳🇱','Hollanda','+31'],['🇬🇧','İngiltere','+44'],['🇨🇾','Kıbrıs','+357'],['🇺🇸','ABD','+1']];
const girdi=o=>o.tip==='tel'&&!o._t?girdi({...o,_t:1,ik:o.kod?'':'fa-phone',on:o.kod?`<button type="button" class="df-ulke" data-e="ulkeAc" aria-label="Ülke kodu, Türkiye +90"><span>${ULKE[0][0]}</span><b>+90</b>${fa('fa-chevron-down')}</button>`:'',deger:telBic(o.deger),ipucu:'5__ ___ __ __',ek:'data-tel inputmode="tel" autocomplete="tel-national"'}):`<label class="df-girdi ${o.hata?'hatali':''}"><span>${o.etiket}</span><span class="kutu">${o.on||''}${o.ik?fa(o.ik):''}${o.tip==='metin'?`<textarea name="${o.ad}" rows="4" placeholder="${o.ipucu||''}" ${o.ek||''}>${o.deger||''}</textarea>`
  :`<input name="${o.ad}" type="${o.tip||'text'}" value="${o.deger||''}" placeholder="${o.ipucu||''}" ${o.ek||''}>`}${o.tip==='password'?d('goz','goz',fa('fa-eye'),'aria-label="Şifreyi göster"'):''}</span>${o.hata?`<em role="alert">${fa('fa-circle-exclamation')} ${o.hata}</em>`:o.not?`<small>${o.not}</small>`:''}</label>`;
const anahtar=(e,b,s,acik,sol)=>d(e,'aa-satir df-anahtar'+(acik?' on':''),`${sol||''}<span class="yazi"><b>${b}</b>${s?`<small>${s}</small>`:''}</span><i class="top"></i>`,`role="switch" aria-checked="${!!acik}"`);
const secenek=(e,b,s,sec,sol,coklu)=>d(e,'aa-satir df-secenek'+(sec?' on':''),`${sol||''}<span class="yazi"><b>${b}</b>${s?`<small>${s}</small>`:''}</span><span class="aa-kutu ${coklu?'':'tek'}">${fa('fa-check')}</span>`,`aria-pressed="${!!sec}"`);
const bilgi=(i,b,s)=>`<div class="df-bilgi">${ik(i)}<span class="yazi"><b>${b}</b>${s?`<small>${s}</small>`:''}</span></div>`;
/* Büyük fotoğraflı üst bölüm */
const hero=(r,y,ic,c)=>`<div class="aa-hero ${c||''}" style="height:${y}px"><div class="foto" style="${bg(r)}"></div><div class="kaplama"></div>${ic||''}</div>`;
const heroYz=(k,b,p)=>`<div class="ms-yz"><small>${k}</small><h2>${b}</h2>${p?`<p>${p}</p>`:''}</div>`;
/* Model seçiminde 3B figür (img/beden-*.webp, 7×3 karenin onuncusu) */
const figur=m=>`<i class="df-figur" style="background-image:url('img/beden-${m==='kadin'?'kadin-':''}on.webp?v=3')" aria-hidden="true"></i>`;
/* Vücut haritası: yog {kas:1|2|3}, sec seçili kas */
function harita(yon,yog,sec,model){let s=(window.FIT_GOVDE||{})[(model||DF.model())+'-'+yon]||'';
  s=s.replace(/<\?xml[^>]*\?>/,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<title[\s\S]*?<\/title>/g,'').replace(/<desc[\s\S]*?<\/desc>/g,'').replace(/\s(id|aria-labelledby|role|tabindex)="[^"]*"/g,'');
  return s.replace(/<path class="an-bolge"([^>]*?)data-kas="([^"]+)"/g,(t,a,k)=>`<path class="an-bolge ${yog&&yog[k]?'y'+yog[k]:''} ${sec===k?'secili':''}"${a}data-kas="${k}"`);}

/* ───────── Kayıt (yalnız bu tarayıcı) ───────── */
const al=(k,v)=>{try{const x=localStorage.getItem('dadaFitApp-'+k);return x===null?v:JSON.parse(x);}catch(h){return v;}};
const koy=(k,v)=>{if(k==='azHareket')document.documentElement.classList.toggle('az-hareket',!!v);try{localStorage.setItem('dadaFitApp-'+k,JSON.stringify(v));}catch(h){}};

/* ───────── Alt çubuk. Orta seçeneği karar bekliyor: kas | donusum | duz ───────── */
const SEKME={kas:[['bugun','fa-house','Bugün'],['egzersizler','fa-person-running','Egzersizler'],['ne-calissam','fa-person-rays','Ne Çalışsam?',1],['programlarim','fa-clipboard-list','Programlarım'],['profil','fa-user','Profil']],
  donusum:[['bugun','fa-house','Bugün'],['egzersizler','fa-person-running','Egzersizler'],['donusum','fa-left-right','Dönüşüm',1],['programlarim','fa-clipboard-list','Programlarım'],['profil','fa-user','Profil']],
  duz:[['bugun','fa-house','Bugün'],['egzersizler','fa-person-running','Egzersizler'],['gun-cizelgesi','fa-calendar-day','Günüm'],['programlarim','fa-clipboard-list','Programlarım'],['profil','fa-user','Profil']]};
const altnav=(sec,orta)=>`<nav class="altnav" aria-label="Ana gezinme">${(SEKME[orta||DF.orta]||SEKME.kas).map(x=>d('sekme:'+x[0],x[0]===sec?'sec':'',(x[3]?`<span class="fab">${fa(x[1])}</span>`:fa(x[1]))+x[2],x[0]===sec?'aria-current="page"':'')).join('')}</nav>`;

/* ───────── Ekranlar ───────── */
const E={}, HAL={}, DINLE={};
const ekran=(id,t)=>{if(E[id])console.warn('Aynı ekran iki kez: '+id);E[id]=Object.assign({id,tur:'alt',grup:'Diğer'},t);};
const olay=(ad,f)=>(DINLE[ad]=DINLE[ad]||[]).push(f), yay=(ad,...a)=>(DINLE[ad]||[]).forEach(f=>f(...a));
/* Üst çubuktaki okunmamış sayısı (bildirimler ekranı DF.okunmamisSay'ı verir) ve bugünkü antrenmanın saati */
const okunmamis=()=>window.DF&&DF.okunmamisSay?DF.okunmamisSay():3, antSaat=()=>al('pr-saat','19.30');
const ustBar=(t,ad)=>t.ust===false?'':t.tur==='sekme'
  ?`<div class="aa-ust df-logo ${t.koyu?'':'acik'}"><span class="wm" style="height:22px;width:${Math.round(22*M.oran)}px"></span><span class="bosluk"></span>${d('git:bildirimler','',`${fa('fa-bell')}${okunmamis()?`<span class="say">${okunmamis()}</span>`:''}`,`aria-label="Bildirimler${okunmamis()?', '+okunmamis()+' yeni':''}"`)}${d('git:menu','',fa('fa-bars'),'aria-label="Menü"')}</div>`
  :`<div class="aa-ust ms-ust ${t.tur==='foto'?'df-saydam':'df-dolu'}">${d('geri','',fa('fa-arrow-left'),'aria-label="Geri"')}<b>${ad}</b><span class="bosluk"></span>${t.sag||''}${t.menu===false?'':d('git:menu','',fa('fa-bars'),'aria-label="Menü"')}</div>`;
function kokIc(k){const g=document.createElement('div');g.innerHTML=window.DADA_KOK.K[k](M).replace(/Dumbbell bench press/g,'Dambıl Göğüs Press').replace(/· DUMBBELL/g,'· DAMBIL');const e=g.querySelector('.ekran');return {ic:[...e.children].filter(x=>!x.matches('.durum,.ev')).map(x=>x.outerHTML).join(''),acik:!!e.querySelector('.durum.acik'),evAcik:!!e.querySelector('.ev.acik')};}
/* Rota: "id", "id/parametre", "id?hal=yukleniyor". hal: yukleniyor, bos, hata, cevrimdisi, zaman, giris, pro */
function coz(r){const [yol,s]=r.split('?'),[id,...p]=yol.split('/');return {id,p:p.length?decodeURIComponent(p.join('/')):undefined,hal:s?new URLSearchParams(s).get('hal')||'':''};}
function kur(tel,rota,o){o=o||{};let {id,p,hal}=coz(rota),t=E[id];if(!t){p=id;t=E['bulunamadi']||{id:'bulunamadi',ad:'Sayfa',tur:'alt',ciz:()=>'<div class="aa-ic"><h2>Bu sayfa burada değil</h2></div>'};}
  const e=document.createElement('div');Object.assign(e,{tanim:t,p,hal,rota,tel});e._orta=o.orta;
  let c={},ust,sinif='ekran aa df-ekran tur-'+t.tur+' '+(t.s||'')+' e-'+t.id;
  const tamHal=hal&&hal!=='cevrimdisi'&&HAL[hal];
  if(tamHal){c=HAL[hal](t,p)||{};if(typeof c==='string')c={ic:c};sinif+=' df-hal';ust=ustBar({...t,tur:t.tur==='sekme'?'sekme':'alt',koyu:0,ust:true,sag:''},t.ad);}
  else if(t.kok){const k=kokIc(t.kok);c={ham:k.ic,koyu:k.acik,ev:k.evAcik};ust='';}
  else{c=t.ciz(p,e);if(typeof c==='string')c={ic:c};ust=c.ust===undefined?ustBar({...t,koyu:c.koyu===undefined?t.koyu:c.koyu},c.ad||t.ad):c.ust;}
  const koyuDurum=c.koyu!==undefined?c.koyu:(t.koyu||t.tur==='alt'||t.tur==='foto')&&!(tamHal&&t.tur==='sekme');
  e.className=sinif+(c.alt?' alt-var':'');e.style.cssText=vars;e.dataset.ekran=t.id;e.setAttribute('aria-label',c.ad||t.ad);
  const nav=t.nav===undefined?t.tur==='sekme':t.nav;
  e.innerHTML=`<div class="durum ${koyuDurum?'acik':''}">17:10<span class="sag">${fa('fa-signal')}${fa('fa-wifi')}${fa('fa-battery-full')}</span></div>${c.ham||`<div class="aa-kay">${c.ic||''}</div>`}${ust||''}${c.ek||''}${c.alt?`<div class="df-altcubuk">${c.alt}</div>`:''}${nav?altnav(t.sekme||t.id,o.orta):''}<div class="ev ${c.ev?'acik':''}"></div>`;
  const kay=e.querySelector('.aa-kay,.kay'),ub=e.querySelector('.aa-ust.df-saydam,.aa-ust.df-logo:not(.acik)');
  if(kay)kay.addEventListener('scroll',()=>{e.classList.toggle('kaydi',kay.scrollTop>188);if(ub){const h=e.querySelector('.aa-hero'),y=h?cubukEsik(h,ub,kay):60;ub.classList.toggle('kaydi',kay.scrollTop>y);e.querySelector('.durum').classList.toggle('acik',ub.matches('.df-logo')?kay.scrollTop<=y:true);}},{passive:true});
  e.querySelectorAll('img').forEach(x=>x.loading='lazy');
  (tel.querySelector('.df-yigin')||tel).appendChild(e);if(!tamHal&&t.kur)t.kur(e,p);yay('ciz',e,hal);return e;}
const ust1=tel=>[...tel.querySelectorAll('.df-ekran:not(.gidiyor)')].pop();
const hareket=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches&&!al('azHareket',false);
/* Üye değilken kişisel ekranlar giriş davetiyle, Bugün, Profil ve Menü misafir hâliyle açılır (yalnız uygulamada; galeri etkilenmez) */
const MIS={bugun:'bugun-misafir',profil:'profil-misafir',menu:'menu-misafir'}, UYELIK=new Set('ilerlemem programlarim haftam gun-cizelgesi kendi-panon bildirimler enerji-defterim ogun-ekle aktivite-ekle olcum-ekle check-in hazirlik enerji-egrisi rozetlerim siralama arkadaslar arkadas-ekle arkadas-istekleri birlikte donusum donusum-foto antrenmanlarim antrenorum kaydettiklerim paketlerim odemelerim'.split(' '));
const uyeMi=(tel,rota)=>{if(!tel.hasAttribute('data-ana')||!al('misafir',0)||rota.includes('?'))return rota;const id=rota.split('/')[0];return MIS[id]&&E[MIS[id]]?MIS[id]:UYELIK.has(id)&&HAL.giris?rota+'?hal=giris':rota;};
/* Saydam üst çubuk, kapaktaki yazı altına girmeden önce renklenir */
const cubukEsik=(h,ub,kay)=>{const t=h.getBoundingClientRect(),alt=ub.getBoundingClientRect(),z=(alt.width/ub.offsetWidth)||1;let y=h.offsetHeight-110;
  [...h.querySelectorAll('*')].forEach(x=>{if(x.closest('.foto,.kaplama,svg'))return;const yazi=[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!yazi)return;const r=x.getBoundingClientRect();if(r.height)y=Math.min(y,(r.top-alt.bottom)/z+kay.scrollTop);});return Math.max(6,y);};
function git(kaynak,rota,o){o=o||{};const tel=kaynak.tel||kaynak.closest('.tel')||kaynak,esk=ust1(tel);rota=uyeMi(tel,rota);kapat(esk||tel);
  if(o.kok){tel.querySelectorAll('.df-ekran').forEach(x=>x.remove());}
  const e=kur(tel,rota,{orta:tel.dataset.orta});
  if(esk&&!o.kok){if(o.yerine)esk.remove();else esk.inert=true;if(hareket())e.classList.add(E[coz(rota).id]&&E[coz(rota).id].tur==='tam'?'gir-alt':'gir');}
  adres(tel);return e;}
function geri(kaynak){const tel=kaynak.tel||kaynak.closest('.tel'),l=[...tel.querySelectorAll('.df-ekran:not(.gidiyor)')],e=l.pop();
  if(!l.length){git(tel,'bugun',{kok:1});return;}
  l[l.length-1].inert=false;if(hareket()){e.classList.remove('gir','gir-alt');e.classList.add('gidiyor');setTimeout(()=>e.remove(),220);}else e.remove();yay('don',l[l.length-1]);adres(tel);}
let sessiz=0;
function adres(tel){if(!tel.hasAttribute('data-ana'))return;const e=ust1(tel);if(!e)return;const h='#/'+e.rota;if(location.hash!==h){sessiz++;location.hash=h;}document.title=(e.getAttribute('aria-label')||'')+' · Dada Fit';yay('adres',e);}

/* ───────── Panel, soru, bildirim ───────── */
const kapat=e=>{if(e)e.querySelectorAll('.aa-perde,.aa-pen,.df-sor').forEach(x=>x.remove());};
const susBildir=e=>e.querySelectorAll('.aa-bildir').forEach(x=>x.remove());/* bildirim panelin düğmesini kapatmasın */
function pen(e,p){kapat(e);susBildir(e);e.insertAdjacentHTML('beforeend',`<div class="aa-perde" data-e="kapat"></div><section class="aa-pen" role="dialog" aria-modal="true" aria-label="${p.bas}"><header><div><h3>${p.bas}</h3>${p.alt?`<small>${p.alt}</small>`:''}</div>${d('kapat','kapa',fa('fa-xmark'),'aria-label="Kapat"')}</header><div class="govde">${p.ic}</div>${p.dug?`<footer>${p.dug}</footer>`:''}</section>`);const x=e.querySelector('.aa-pen');x.querySelector('.kapa').focus({preventScroll:true});if(p.kur)p.kur(x,e);return x;}
/* sor(e,{bas,metin,evet,hayir,yikici,tamam}): ortada soru kutusu (Diyet ve Gourmet diyalogu) */
function sor(e,o){kapat(e);susBildir(e);e._tamam=o.tamam;e.insertAdjacentHTML('beforeend',`<div class="aa-perde" data-e="kapat"></div><section class="df-sor" role="alertdialog" aria-modal="true" aria-label="${o.bas}">${o.ik?ik(o.ik):''}<h3>${o.bas}</h3><p>${o.metin}</p><div class="aa-ikili">${o.hayir===''?'':btn('kapat',o.hayir||'Vazgeç')}${btn('tamam',o.evet||'Tamam',o.yikici?'yikici':'ana')}</div></section>`);e.querySelector('.df-sor .btn').focus({preventScroll:true});}
/* bildir(e, yazı, geriAl?, tür?): tür 'tamam' | 'hata' | '' */
function bildir(e,t,geriAl,tur){e.querySelectorAll('.aa-bildir').forEach(x=>x.remove());
  e.insertAdjacentHTML('beforeend',`<div class="aa-bildir ${tur||''}" role="status">${tur?fa(tur==='hata'?'fa-circle-exclamation':'fa-circle-check'):''}<span>${t}</span>${geriAl?d('geriAl','',typeof geriAl==='function'?'Geri al':geriAl[0]):''}</div>`);
  const b=e.querySelector('.aa-bildir');e._geri=typeof geriAl==='function'?geriAl:geriAl&&geriAl[1];clearTimeout(e._z);e._z=setTimeout(()=>b.remove(),3600);}
function tek(b){b.parentNode.querySelectorAll(':scope>button').forEach(x=>{x.classList.toggle('on',x===b);if(x.hasAttribute('aria-selected'))x.setAttribute('aria-selected',x===b);else x.setAttribute('aria-pressed',x===b);});}

/* ───────── Ortak eylemler: (e: ekran, b: düğme, a: "ad:" sonrası) ───────── */
const EY={
  ulkeAc:(e,b)=>{e._ub=b;const k=b.querySelector('b').textContent;pen(e,{bas:'Ülke kodu',ic:liste(ULKE.map((u,i)=>secenek('ulkeSec:'+i,`${u[0]} ${u[1]}`,u[2],u[2]===k)))});},
  ulkeSec:(e,b,i)=>{const u=ULKE[i],k=e._ub;k.innerHTML=`<span>${u[0]}</span><b>${u[2]}</b>${fa('fa-chevron-down')}`;k.setAttribute('aria-label',`Ülke kodu, ${u[1]} ${u[2]}`);const g=k.parentNode.querySelector('input');g.placeholder=i==0?'5__ ___ __ __':'Numaran';g.value=i==0?telBic(g.value):g.value.replace(/\D/g,'');kapat(e);},
  git:(e,b,a)=>git(e,a), yerine:(e,b,a)=>git(e,a,{yerine:1}), kok:(e,b,a)=>git(e,a,{kok:1}), geri:e=>geri(e),
  sekme:(e,b,a)=>{const k=e.querySelector('.aa-kay,.kay');if(e.tanim.id===a&&k){k.scrollTo({top:0,behavior:'smooth'});return;}const orta=b.querySelector('.fab');git(e,a,orta?{}:{kok:1});},
  kapat:e=>kapat(e), tamam:e=>{const f=e._tamam;kapat(e);if(f)f();},
  geriAl:e=>{const g=e._geri,x=e.querySelector('.aa-bildir');if(x)x.remove();if(g)g();},
  tek:(e,b)=>tek(b), cipac:(e,b)=>{b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));},
  anahtar:(e,b,a)=>{const on=b.classList.toggle('on');b.setAttribute('aria-checked',on);if(a)koy(a,on);},
  ekle:(e,b,a)=>{const on=b.classList.toggle('on');bildir(e,`${a}: ${on?'eklendi':'çıkarıldı'}.`,null,on?'tamam':'');},
  kaydet:(e,b,a)=>{kapat(e);bildir(e,(a||'Kaydedildi')+'.',null,'tamam');},
  bildir:(e,b,a)=>bildir(e,a), goz:(e,b)=>{const i=b.parentNode.querySelector('input'),g=i.type==='password';i.type=g?'text':'password';b.innerHTML=fa(g?'fa-eye-slash':'fa-eye');b.setAttribute('aria-label',g?'Şifreyi gizle':'Şifreyi göster');},
  kaydir:(e,b,a)=>{const x=e.querySelector(a);if(x)x.scrollIntoView({behavior:hareket()?'smooth':'auto',block:'start'});}
};
document.addEventListener('click',o=>{const e=o.target.closest('.df-ekran');if(!e)return;const b=o.target.closest('[data-e]');
  if(!b||!e.contains(b)){if(e.tanim.tikla)e.tanim.tikla(e,o.target,o);return;}
  const i=b.dataset.e.indexOf(':'),k=i<0?b.dataset.e:b.dataset.e.slice(0,i),a=i<0?undefined:b.dataset.e.slice(i+1),f=(e.tanim.ey||{})[k]||EY[k];
  /* Etiket satırı yeniden çizilince kaydığı yerde kalsın; dokunulan etiket yarım görünüyorsa içeri gelsin */
  const SAT='.serit,.hs-sar,.il-sar,.kf-sar,.pr-sar',es=b.closest(SAT),kx=es?es.scrollLeft:0,ka=b.dataset.e;
  if(es)setTimeout(()=>{if(!e.isConnected)return;const y=b.isConnected?b:[...e.querySelectorAll('[data-e]')].find(z=>z.dataset.e===ka&&z.closest(SAT));const s=y&&y.closest(SAT);if(!s)return;if(!b.isConnected)s.scrollLeft=kx;const k=y.getBoundingClientRect(),w=s.getBoundingClientRect(),n=k.left<w.left+20?k.left-w.left-20:k.right>w.right-20?k.right-w.right+20:0;if(n)s.scrollBy({left:n,behavior:hareket()?'smooth':'auto'});});
  if(f)f(e,b,a,o);else console.warn('Eylem yok: '+k+' ('+e.tanim.id+')');});
document.addEventListener('keydown',o=>{if(o.key==='Enter'&&o.target.matches('.df-metin')){o.preventDefault();o.target.click();return;}if(o.key!=='Escape')return;const p=document.querySelector('.df-ekran .aa-perde');if(p)kapat(p.closest('.df-ekran'));});
document.addEventListener('input',o=>{const i=o.target;if(i.matches('[data-tel]')){const uk=i.parentNode.querySelector('.df-ulke b');if(uk&&uk.textContent!=='+90'){i.value=i.value.replace(/[^\d ]/g,'').slice(0,16);return;}const n=i.value.slice(0,i.selectionStart).replace(/\D/g,'').length,son=i.selectionStart===i.value.length,y=telBic(i.value);if(y===i.value)return;i.value=y;if(!son&&document.activeElement===i){let k=0,r=n;while(k<y.length&&r>0)if(/\d/.test(y[k++]))r--;i.setSelectionRange(k,k);}}},true);
document.addEventListener('submit',o=>{if(o.target.closest('.df-ekran'))o.preventDefault();});

/* ───────── Telefon ve uygulama ───────── */
const telefon=(ek)=>`<div class="tel aa-tel df-tel" ${ek||''}><div class="df-yigin"></div></div>`;
function baslat(kutu){document.documentElement.classList.toggle('az-hareket',!!al('azHareket',false));kutu.innerHTML=telefon('data-ana');const tel=kutu.firstElementChild,ilk=location.hash.replace(/^#\//,'')||(al('acildi')?'bugun':'acilis');
  if(ilk!=='bugun'&&ilk!=='acilis'&&E[coz(ilk).id]&&E[coz(ilk).id].grup!=='Açılış'){kur(tel,'bugun');git(tel,ilk);}else git(tel,ilk);
  addEventListener('hashchange',()=>{if(sessiz){sessiz--;return;}const h=location.hash.replace(/^#\//,'')||'bugun',l=[...tel.querySelectorAll('.df-ekran:not(.gidiyor)')];if(l.length&&l[l.length-1].rota===h)return;if(l.length>1&&l[l.length-2].rota===h)geri(tel.querySelector('.df-ekran:last-child'));else git(tel,h);});return tel;}

window.DF=Object.assign({},X,{fa,bg,vars,d,bas,satir,liste,ik,kf,av,cubuk,ac,yz,fk,yat,cift,uc,etiket,btn,ikili,seg,cipler,girdi,anahtar,secenek,bilgi,hero,heroYz,harita,altnav,
  /* '5 Kasım' → o günün özeti; bugünse son biten antrenman */
  ozetRota:t=>!t||t==='6 Kasım'?'antrenman-ozeti':'antrenman-ozeti/'+t.toLowerCase().replace(/ı/g,'i').replace(/\s+/g,'-'),figur,telKod,telHata,telBic,onayYazi,onayDuz,al,koy,ekran,ekranlar:E,hal:(ad,f)=>HAL[ad]=f,haller:HAL,olay,yay,kur,git,geri,kapat,pen,sor,bildir,tek,EY,antSaat,okunmamis,telefon,baslat,kokIc,ust1,hareket,SEKME,
  q:(e,s)=>e.querySelector(s),hs:id=>X.V().hareketler[id],sade:s=>(s||'').replace(/\s*\([^)]*\)/g,''),
  model:()=>al('model','erkek'),modelSec:m=>{koy('model',m);yay('model',m);},orta:new URLSearchParams(location.search).get('orta')||'kas'});
})();
