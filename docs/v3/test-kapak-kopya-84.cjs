// Kopyalanan şablonun kapağı. Kullanım: node kopya.cjs <panel klasörü> <fit|diet> <kopya düğmesi> <şablon kimliği>
const pw=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');const [KOK,M,DUG,ID]=process.argv.slice(2);
// http: WebKit, file:// ile açılıp yenilenen sayfaya storage olayı göndermiyor; yayında http(s) var
const http=require('http'),fs=require('fs'),path=require('path'),T={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json'};
const sun=http.createServer((q,r)=>fs.readFile(path.join(KOK,path.normalize(decodeURIComponent(q.url.split('?')[0]))),(e,d)=>{r.writeHead(e?404:200,{'content-type':T[q.url.split('?')[0].split('.').pop()]||'application/octet-stream'});r.end(e?'':d)}));let U;
sun.listen(0,async()=>{U='http://127.0.0.1:'+sun.address().port;let top=0;for(const [g,tur,sec] of [['1440','chromium',{viewport:{width:1440,height:900}}],['390','chromium',{viewport:{width:390,height:844},isMobile:true,hasTouch:true}],['iPhone 15','webkit',pw.devices['iPhone 15']]]){
 const b=await pw[tur].launch(),c=await b.newContext(sec),p=await c.newPage(),hata=[];p.on('pageerror',e=>hata.push(e.message));p.setDefaultTimeout(6000);let o=0,kal=0;
 const ok=(a,d,e)=>{d?o++:(kal++,console.log('  KALDI',g,a,JSON.stringify(e)))},w=t=>p.waitForTimeout(t||350),A='dadaKapak:'+M;
 const depo=()=>p.evaluate(a=>JSON.parse(localStorage.getItem(a)||'{}'),A),bg=id=>p.evaluate(i=>{const e=document.querySelector('[data-kapak="'+i+'"]');return e&&e.style.backgroundImage},id);
 const renk=r=>p.evaluate(r=>{const c=document.createElement('canvas');c.width=1200;c.height=675;const x=c.getContext('2d');x.fillStyle=r;x.fillRect(0,0,1200,675);return c.toDataURL('image/jpeg',.5)},r);
 const kopyala=async id=>{await p.locator(`tr[data-satir="${id}"] .row-acts button[aria-haspopup], tr[data-satir="${id}"] [data-diger]`).first().click();await w();await p.locator('.pnl-menu.open '+DUG+', .pnl-menu.is-open '+DUG+', '+DUG+':visible').first().click();await w();const ev=p.locator('.sa-modal-acts [data-onay-evet]:visible');if(await ev.count())await ev.first().click();await w(500)};
 const kopyaId=k=>p.evaluate(k=>{const r=[...document.querySelectorAll('tr[data-satir]')].find(r=>r.dataset.satir.startsWith(k+'-kopya-'));return r&&r.dataset.satir},k);
 try{await p.goto(U+'/program/index.html');await w();
 const r1=await renk('#0072a1'),r2=await renk('#b02a37');await p.evaluate(([a,i,u,t])=>localStorage.setItem(a,JSON.stringify({[i]:{url:u,ad:'a.jpg',alt:'Asıl',zaman:t},[i+'-kopya-1000']:{url:u,ad:'eski.jpg',alt:'',zaman:t}})),[A,ID,r1,new Date().toISOString()]);await p.reload();await w();
 ok('listede olmayan eski kopya temizlenir',!(await depo())[ID+'-kopya-1000']);
 ok('yeni kayıt kimliği çakışmaz',await p.evaluate(([i,m])=>{const a=dadaKapak.kimlikVer(i.replace(/-/g,' '));return a!==i&&a.startsWith(i+'-')&&dadaKapak.marka===m},[ID,M]));
 await kopyala(ID);const k=await kopyaId(ID);ok('kopya satırı',!!k);let d=await depo();ok('kopyanın kendi kaydı',d[k]&&d[k].url===r1&&d[k].alt==='Asıl',Object.keys(d));ok('kopya satırı kendi kimliğini gösterir',(await bg(k)||'').includes('data:image'));
 if(process.env.GOR)await p.screenshot({path:process.env.GOR+'/'+M+'-'+g.replace(' ','')+'.png'});
 const p2=await c.newPage();await p2.goto(U+'/program/index.html');await p2.evaluate(([a,i,u])=>{const d=JSON.parse(localStorage.getItem(a));d[i]={...d[i],url:u};localStorage.setItem(a,JSON.stringify(d))},[A,ID,r2]);await w(500);
 ok('aslı değişince asıl satır değişir',(await bg(ID)).includes(r2));ok('kopya eski kapağında kalır',(await bg(k)).includes(r1));ok('ikinci sekme kopyayı silmez',!!(await depo())[k]);
 await p2.evaluate(([a,i])=>{const d=JSON.parse(localStorage.getItem(a));delete d[i];localStorage.setItem(a,JSON.stringify(d))},[A,ID]);await p2.close();await w(400);ok('aslının kapağı kalkar, kopyanınki durur',!(await bg(ID))&&(await bg(k)).includes(r1));
 const ga=p.locator('.sa-toast button:has-text("Geri al"), .sa-toast [data-geri]');if(await ga.count()){await ga.first().click();await w(500);ok('geri alınca kopyanın kaydı da gider',!(await kopyaId(ID))&&!(await depo())[k],Object.keys(await depo()))}else ok('geri al var',false);
 await kopyala(ID);const k2=await kopyaId(ID);ok('kapaksız şablonun kopyası varsayılan',!!k2&&await p.locator(`[data-kapak="${k2}"].is-bos i`).count()===1&&!(await depo())[k2]);
 if(M==='diet'){ /* kopya kendi kaydı olur: aç, kapak koy, kaydet, yenile */
  const prog=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('dadaProgram:diet')||'{}')),ac=async id=>{await p.goto(U+'/program/'+await p.locator(`tr[data-satir="${id}"]`).getAttribute('data-href'));await w(900)};
  await ac(k2);ok('kopya aslıyla dolu açılır',/\(kopya\)$/.test(await p.locator('[data-kayit-adi]').inputValue())&&/\(kopya\)/.test(await p.locator('.ph-sub').first().innerText())&&/Kaydedildi/.test(await p.locator('.kk-durum').innerText()));
  await p.locator('[data-alan-id=kapak] input[type=file]').setInputFiles({name:'k.jpg',mimeType:'image/jpeg',buffer:Buffer.from(r1.split(',')[1],'base64')});await w(700);await p.locator('.kb-kirp-ov.open [data-kp-tamam]').click();await w(500);await p.locator('.kb-kaydet [data-kaydet]').last().click();await w(800);
  const P=await prog();ok('kopya ayrı kaydedilir, aslına dokunulmaz',!!P[k2]&&!P[ID]&&P[k2].gunler.length>0&&P[k2].ozel===true&&!P[k2].onayli,Object.keys(P).concat(P[k2]?P[k2].durum:''));ok('kapak yalnız kopyada',!!(await depo())[k2]&&!(await depo())[ID]);
  await p.goto(U+'/program/index.html');await w(600);ok('yenileyince kopya listede',await p.locator(`tr[data-satir="${k2}"]`).count()===1&&(await bg(k2)||'').includes('data:image')&&!(await bg(ID)));
  await kopyala(k2);const k3=await kopyaId(k2),Q=await prog();ok('kaydı olan planın kaydı da kopyalanır',!!Q[k3]&&Q[k3].durum==='taslak'&&Q[k3].gunler.length===Q[k2].gunler.length&&!!(await depo())[k3]);
  await ac(k3);ok('ikinci kopya kendi kapağıyla açılır',await p.locator('[data-alan-id=kapak] .fm-dolu2').isVisible());}
 ok('betik hatası yok',!hata.length,hata)}catch(e){kal++;console.log('  DURDU',g,e.message.split('\n').slice(0,4).join(' '))}
 console.log(`${M} ${g}: ${o} geçti, ${kal} kaldı`);top+=kal;await b.close()}sun.close();process.exit(top?1:0)});
