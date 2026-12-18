// Okunmamış mesaj sayısı (menü rozeti, Genel Bakış kartı, sohbetteki Okunmamış) ve dosya turu (.mp4, .mov, kapak, bozuk fotoğraf)
// node docs/v3/test-mesaj-rozet.cjs [1440|390|iphone]
const {chromium,webkit,devices}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync:kos}=require('child_process');
const K=path.resolve(__dirname,'../..'),S=fs.mkdtempSync(path.join(os.tmpdir(),'mr-'))+'/';
for(const u of ['mp4','mov'])kos('ffmpeg',['-v','error','-f','lavfi','-i','testsrc=s=640x360:r=12:d=3','-c:v','libx264','-pix_fmt','yuv420p',S+'form.'+u]);
fs.writeFileSync(S+'bozuk.jpg','bu bir fotoğraf değil');
const uye=m=>{const f=m==='fit',v={kisiler:[{id:f?'zeynep-arslan':'ceren-duman',ad:'Selin Aksoy'}]};return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/ortak-v3/css/mesaj.css"></head><body><div class="mj" data-mesaj data-taraf="danisan" data-marka="${m}" data-danisan="${v.kisiler[0].id}" data-danisan-ad="Üye"><script type="application/json" data-mj-veri>${JSON.stringify(v)}</script></div><script src="/ortak-v3/js/mesaj.js"></script></body></html>`};
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u.startsWith('/uye-')){r.writeHead(200,{'content-type':T['.html']});return r.end(uye(u.slice(5)))}fs.readFile(path.join(K,u),(e,b)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(u)]||'application/octet-stream'});r.end(e?'':b)})});
const M={fit:{p:'fit-antrenor-v3',par:'danisan',mesaj:'mert-kaya',ek:['elif-sahin','goblet-squat'],uye:'zeynep-arslan'},diet:{p:'diet-diyetisyen-v3',par:'kisi',mesaj:'tuna-erdogan',ek:['melis-karaca','ogle-yemegi'],uye:'ceren-duman'}},top=[0,0];
srv.listen(0,async()=>{const U='http://localhost:'+srv.address().port+'/';
for(const ort of process.argv[2]?[process.argv[2]]:['1440','390','iphone']){const wk=ort==='iphone',tr=await(wk?webkit:chromium).launch(),dar=ort!=='1440';
 const opt=wk?{...devices['iPhone 15']}:dar?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:1440,height:900}};
 for(const mk of ['fit','diet']){const X=M[mk],c=await tr.newContext(opt),H=[],yeni=async()=>{const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>H.push(e.message));return p},p=await yeni(),w=n=>p.waitForTimeout(n);
  const ac=async u=>{await p.goto(U+X.p+'/'+u);await w(500)},soh=k=>ac('danisan/sohbet.html'+(k||''));
  const t=async(ad,f)=>{let s;try{s=await f()}catch(e){s=String(e.message).split('\n')[0]}const ok=s===true;top[ok?0:1]++;if(!ok)console.log('KALDI',ort,mk,ad,'→',s)},es=(a,b)=>JSON.stringify(a)===JSON.stringify(b)||JSON.stringify(a)+' ≠ '+JSON.stringify(b);
  const roz=()=>p.$eval('.sa-mlink[data-sayfa="danisan.sohbet"] .pl-cnt',x=>[x.textContent,x.hidden]),kart=()=>p.$eval('main .kpi-card[href*="danisan/sohbet.html"] .kpi-num',x=>x.textContent),cip=()=>p.$eval('[data-kutu=okunmamis] .mj-say',x=>x.hidden?'0':x.textContent);
  const gb=async()=>{await ac('genel-bakis/index.html');return[(await roz())[0],await kart(),await p.locator('[data-mj-bekler]:visible').count()]};
  await t('başlangıç: rozet, kart 4; iki satır bekliyor',async()=>es(await gb(),['4','4',2]));
  await t('sohbeti olmayan sayfada da rozet 4',async()=>{await ac('danisan/index.html');return es(await roz(),['4',false])});
  await t('sohbet açılınca rozet ve Okunmamış aynı',async()=>{await soh(`?${X.par}=${X.mesaj}`);return es([(await roz())[0],await cip()],['3','3'])});
  await t('yanıtlanan mesaj Genel Bakış’tan düşer',async()=>{await p.fill('.mj-yaz textarea','Olur, görüşürüz.');await p.click('.mj-yaz [data-is=gonder]');await w(200);return es(await gb(),['3','3',1])});
  await t('yeni oturumda da yanıtlanan okunmuş sayılır',async()=>{const q=await yeni();await q.goto(U+X.p+'/genel-bakis/index.html');await q.waitForTimeout(400);const n=await q.$eval('main .kpi-card[href*="danisan/sohbet.html"] .kpi-num',x=>x.textContent);await q.goto(U+X.p+'/danisan/sohbet.html?kutu=okunmamis');await q.waitForTimeout(500);const r=await q.$eval('.sa-mlink[data-sayfa="danisan.sohbet"] .pl-cnt',x=>x.textContent),s=await q.$eval('[data-kutu=okunmamis] .mj-say',x=>x.textContent);await q.close();return es([n,r===s],['3',true])});
  await t('yanıtlanan ek Genel Bakış’tan düşer',async()=>{await soh(`?${X.par}=${X.ek[0]}&ek=${X.ek[1]}`);await p.locator(`[data-mid="ornek-${X.ek[1]}"] .mj-ortam`).click();await w(500);await p.locator('.kb-pencere.open .btn-acc:visible').last().click();await w(500);return es(await gb(),['2','2',0])});
  await t('arşivlenen sayılmaz, okunmadı sayılır, sıfırda rozet gizli',async()=>{const im=async a=>{await p.click('.mj-bas [data-is=menu]');await p.click(`.mj-menu [role=menuitem]:has-text("${a}")`);await w(300)};await soh(`?${X.par}=${X.uye}`);await soh(`?${X.par}=${mk==='fit'?'ayse-demir':'gizem-yalcin'}`);const a=await roz();await im('Okunmadı');const b=await roz();await soh(`?${X.par}=can-ozturk`);await im('Okunmadı');const d=await roz();return es([a,b,d],[['0',true],['1',false],['2',false]])});
  // dosya turu: üye gönderir, panel açar; panel gönderir, üye açar
  const u=await yeni();await u.goto(U+'uye-'+mk+'?ac');await u.waitForTimeout(500);await soh(`?${X.par}=${mk==='fit'?'ayse-demir':'gizem-yalcin'}`);
  const sec=async(q,ad)=>{await q.locator('[data-dosya=galeri]').setInputFiles(S+ad);await q.waitForTimeout(900)};
  await t('bozuk fotoğraf eklenmez, uyarı çıkar',async()=>{await sec(u,'bozuk.jpg');return es([await u.locator('.mj-onizle').isVisible(),/açılamadı/.test(await u.locator('.mj-bildirim').innerText())],[false,true])});
  const oynar=async q=>{await q.locator('.mj-msj.is-ortam .mj-ortam').last().click();await q.waitForTimeout(800);return q.evaluate(async()=>{const v=[...document.querySelectorAll('video')].filter(x=>x.offsetWidth&&!x.closest('.mj-onizle')).pop();if(!v)return'video yok';v.muted=true;await v.play().catch(e=>0);await new Promise(r=>setTimeout(r,900));return v.currentTime>0||'oynamadı '+(v.error&&v.error.message)})};
  for(const ad of ['form.mp4','form.mov']){
   await t('üye → panel '+ad+(wk?' oynar, kapağı dolu':' gider'),async()=>{await sec(u,ad);await u.click('[data-is=oniz-gonder]');await u.waitForTimeout(700);
    const m=await u.evaluate(k=>JSON.parse(localStorage.getItem('dadaMesaj:'+k)).pop(),mk);if(!m.ek||m.ek.tur!=='video'||!m.ek.dosya)return 'ek yok '+JSON.stringify(m).slice(0,150);if(!wk)return true;
    const isik=await u.evaluate(src=>new Promise(r=>{if(!src)return r(0);const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=20;const x=c.getContext('2d');x.drawImage(i,0,0,20,20);const d=x.getImageData(0,0,20,20).data;let n=0;for(let j=0;j<d.length;j+=4)n+=d[j]+d[j+1]+d[j+2];r(n/1200)};i.src=src}),m.ek.kapak);
    await soh(`?${X.par}=${X.uye}`);const o=await oynar(p);return isik>40&&o===true||`parlaklık ${isik}, ${o}`});
   if(wk)await t('panel → üye '+ad+' oynar',async()=>{await soh(`?${X.par}=${X.uye}`);await sec(p,ad);await p.click('[data-is=oniz-gonder]');await w(700);await u.goto(U+'uye-'+mk+'?ac');await u.waitForTimeout(600);const r=await oynar(u);await u.goto(U+'uye-'+mk+'?ac');await u.waitForTimeout(400);return r});
  }
  await t('betik hatası yok',async()=>es(H,[]));await c.close()}
 {const c=await tr.newContext(opt),p=await c.newPage();p.setDefaultTimeout(8000);const H=[];p.on('pageerror',e=>H.push(e.message));
  const t=async(ad,f)=>{let s;try{s=await f()}catch(e){s=String(e.message).split('\n')[0]}const ok=s===true;top[ok?0:1]++;if(!ok)console.log('KALDI',ort,'işletme',ad,'→',s)},es=(a,b)=>JSON.stringify(a)===JSON.stringify(b)||JSON.stringify(a)+' ≠ '+JSON.stringify(b);
  const ac=async u=>{await p.goto(U+'fit-isletme-v3/'+u);await p.waitForTimeout(500)},roz=()=>p.$eval('.sa-mlink[data-sayfa="talep.mesajlar"] .pl-cnt',x=>[x.textContent,x.hidden]),cip=()=>p.$eval('[data-kutu=okunmamis] .mj-say',x=>x.hidden?'0':x.textContent);
  await t('başlangıç 2',async()=>{await ac('genel-bakis/index.html');return es(await roz(),['2',false])});
  await t('sohbet açılınca rozet = Okunmamış, öteki sayfada da',async()=>{await ac('talep/mesajlar.html?kisi=ayse-demir');const a=[(await roz())[0],await cip()];await ac('genel-bakis/index.html');return es([a,await roz()],[['1','1'],['1',false]])});
  await t('yanıt sonrası yeni oturumda da okunmuş',async()=>{await ac('talep/mesajlar.html?kisi=ayse-demir');await p.fill('.mj-yaz textarea','Merhaba, bekleriz.');await p.click('.mj-yaz [data-is=gonder]');await p.waitForTimeout(200);const q=await c.newPage();await q.goto(U+'fit-isletme-v3/genel-bakis/index.html');await q.waitForTimeout(400);const n=await q.$eval('.sa-mlink[data-sayfa="talep.mesajlar"] .pl-cnt',x=>x.textContent);await q.close();return es(n,'1')});
  await t('hepsi okununca rozet gizli, antrenör kutusu etkilenmez',async()=>{await ac('talep/mesajlar.html?kisi=zeynep-arslan');const a=[await roz(),await cip()];await p.goto(U+'fit-antrenor-v3/genel-bakis/index.html');await p.waitForTimeout(400);return es([a,await p.$eval('.sa-mlink[data-sayfa="danisan.sohbet"] .pl-cnt',x=>x.textContent)],[[['0',true],'0'],'4'])});
  await t('betik hatası yok',async()=>es(H,[]));await c.close()}
 await tr.close();console.log(ort,'geçti',top[0],'kaldı',top[1]);top[0]=top[1]=0}
srv.close()});
