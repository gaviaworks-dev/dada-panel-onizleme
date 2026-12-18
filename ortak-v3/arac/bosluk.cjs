/* node bosluk.cjs <panel> [genişlik] · bütün sayfa ve pencerelerde: menüde seçili kalem, alanlar arası boşluk, birbirine giren alan, siteye giden göz, JS hatası */
const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'),fs=require('fs'),path=require('path');
const K=path.resolve(__dirname,'../..')+'/',P=process.argv[2],W=+process.argv[3]||1440;
(function(){const L=[];(function g(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+f.name;if(f.isDirectory())g(p);else if(/\.html$/.test(f.name))L.push(p)}})(K+P);
(async()=>{const b=await chromium.launch(),B=[];let n=0;
const olc=()=>{const O=[],g=e=>e.getClientRects().length&&e.checkVisibility({visibilityProperty:true,contentVisibilityAuto:true})&&!e.closest('details:not([open])');
 const kap=document.querySelector('.kb-kap.open')||document.querySelector('.pnl-main');if(!kap)return O;
 const E=[...kap.querySelectorAll('label,.flabel')].filter(x=>g(x)&&x.closest('.frow,.sc-field')&&!x.closest('table')),I=[...kap.querySelectorAll('.finput,.ftext,.kb-secim-btn')].filter(x=>g(x)&&!x.closest('.pnl-menu,table'));
 const R=I.map(x=>x.getBoundingClientRect());
 for(const l of E){const r=l.getBoundingClientRect();if(!r.width)continue;I.forEach((x,i)=>{const q=R[i];if(q.right<=r.left+2||q.left>=r.right-2)return;const d=r.top-q.bottom;if(d>-30&&d<7&&l.closest('.frow,.sc-field')!==x.closest('.frow,.sc-field')&&x.getBoundingClientRect().top<r.top)O.push('yapışık '+Math.round(d)+': '+l.textContent.trim().slice(0,30))})}
 for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){const a=R[i],c=R[j];if(I[i].contains(I[j])||I[j].contains(I[i]))continue;if(Math.min(a.right,c.right)-Math.max(a.left,c.left)>3&&Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top)>3)O.push('üst üste: '+(I[i].id||I[i].className)+' / '+(I[j].id||I[j].className))}
 for(const x of kap.querySelectorAll('.kb-birimli>span')){if(!g(x))continue;const r=x.getBoundingClientRect(),h=x.closest('.frow,.sc-field,td');if(h&&r.right>h.getBoundingClientRect().right+2)O.push('birim taşıyor: '+x.textContent)}
 return O};
async function is(){const c=await b.newContext({viewport:{width:W,height:900}}),p=await c.newPage();let h=[];p.on('pageerror',e=>h.push('JS '+e.message.slice(0,80)));
 while(L.length){const f=L.pop();n++;h=[];if(/http-equiv=.refresh|location\.replace\(/.test(fs.readFileSync(f,'utf8')))continue;try{await p.goto('file://'+f,{waitUntil:'load'});await p.waitForTimeout(120);
  const u=await p.evaluate(()=>({m:document.querySelector('.sa-menu,#saMenu')?!!document.querySelector('.sa-mlink.is-active'):true,e:document.querySelectorAll('.row-acts a.ia-btn[aria-label^="Sitede"]').length,t:[...document.querySelectorAll('template[id]')].filter(t=>t.content.querySelector('.frow')).map(t=>t.id)}));
  if(!u.m)h.push('MENÜ');if(u.e)h.push('göz siteye '+u.e);
  const tabs=await p.evaluate(()=>[...document.querySelectorAll('.sa-form-tab:not([href])')].length);
  h.push(...await p.evaluate(olc));for(let i=1;i<tabs;i++){await p.evaluate(i=>document.querySelectorAll('.sa-form-tab:not([href])')[i].click(),i).catch(()=>{});h.push(...await p.evaluate(olc))}
  for(const t of u.t){await p.evaluate(t=>{window.kbAc&&kbAc(t)},t).catch(()=>{});await p.waitForTimeout(60);h.push(...(await p.evaluate(olc)).map(x=>'#'+t+' '+x));await p.evaluate(()=>window.kbKapat&&kbKapat()).catch(()=>{})}
 }catch(e){h.push('AÇILMADI '+e.message.slice(0,60))}h=[...new Set(h)];if(h.length)B.push([f.slice((K+P).length+1),h])}}
await Promise.all(Array.from({length:5},is));await b.close();console.log('==',P,W,n,'sayfa,',B.length,'bulgulu');const M=B.filter(x=>x[1].includes('MENÜ')).map(x=>x[0]);if(M.length)console.log('MENÜ yok:',M.join(' '));B.sort().forEach(x=>{const y=x[1].filter(z=>z!=='MENÜ');if(y.length)console.log(x[0],'·',y.slice(0,5).join(' | '),y.length>5?'+'+(y.length-5):'')})})()})()
