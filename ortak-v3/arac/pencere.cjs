// node ortak-v3/arac/pencere.cjs [panel...]  → her sayfada görünen "Ekle" düğmelerini ve her satır formlu listenin ilk "Düzenle"sini açar; açılmayan ya da JS hatası veren pencereyi yazar
const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');const {pathToFileURL}=require('url'),fs=require('fs'),path=require('path');
const K=path.resolve(__dirname,'../..'),P=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(K).filter(x=>/-v3$/.test(x)&&x!=='ortak-v3');
const gez=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?gez(d+'/'+x.name):/\.html$/.test(x.name)?[d+'/'+x.name]:[]);
(async()=>{const b=await chromium.launch();let kotu=0;for(const pn of P){const F=gez(K+'/'+pn).filter(f=>/data-satir-form/.test(fs.readFileSync(f,'utf8')));let n=0,say=0;const H=[];
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:1440,height:1000}});let er=[];p.on('pageerror',e=>er.push(e.message));while(n<F.length){const f=F[n++];er=[];try{await p.goto(pathToFileURL(f).href);await p.waitForTimeout(350);
const r=await p.evaluate(async()=>{const bek=t=>new Promise(r=>setTimeout(r,t)),R=[];const acikMi=()=>[...document.querySelectorAll('.kb-pencere,.kb-cekmece')].some(x=>x.offsetParent||x.getClientRects().length);
for(const s of document.querySelectorAll('.sa-form-panel[hidden]'))s.hidden=false;
const D=[...document.querySelectorAll('[data-satir-ekle]')].concat([...document.querySelectorAll('[data-satir-form]')].map(L=>L.querySelector('tr[data-satir]:not([data-durum="cop"]) [data-satir-duzenle]')).filter(Boolean));
for(const d of D){if(!d.getClientRects().length||d.disabled)continue;d.click();await bek(120);R.push([(d.getAttribute('aria-label')||d.textContent).trim().slice(0,40),acikMi()]);if(window.kbKapat)kbKapat(true);await bek(60)}return R});
say+=r.length;r.filter(x=>!x[1]).forEach(x=>H.push(path.relative(K,f)+' · açılmadı: '+x[0]));[...new Set(er)].forEach(x=>H.push(path.relative(K,f)+' · JS: '+x))}catch(e){H.push(path.relative(K,f)+' · '+e.message.split('\n')[0])}}await p.close()}));
kotu+=H.length;console.log(pn,'sayfa',F.length,'pencere',say,'sorun',H.length);H.slice(0,40).forEach(x=>console.log('  ',x))}await b.close();process.exit(kotu?1:0)})()
