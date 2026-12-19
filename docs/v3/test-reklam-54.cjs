// Reklam ekranları, 54. madde (dört yönetim paneli): göz = önizleme penceresi, kalem = düzenleme sayfası; marka seçimi, marka kimliği, kapsam, takvim süzgeci.
// node docs/v3/test-reklam-54.cjs [goz|kimlik|hepsi] [1440|390|webkit|hepsi]
// reklam-marka.js ve .css panele her zaman ortak-v3'teki son hâliyle verilir.
// yerel sunucu + dağıtılmamış ortak dosyaları ortak-v3'ten verir
const http=require('http'),fs=require('fs'),path=require('path');const O=path.resolve(__dirname,'../..');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2'};
const pw=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const ac=()=>new Promise(r=>{const s=http.createServer((q,y)=>{let p=decodeURIComponent(q.url.split('?')[0]);let m=p.match(/cekirdek\/(js|css)\/(reklam-marka\.(?:js|css))$/);let f=path.join(O,p);if(m)f=O+'/ortak-v3/'+m[1]+'/'+m[2];fs.readFile(f,(e,d)=>{if(e){y.writeHead(404);return y.end()}y.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});y.end(d)})}).listen(0,'127.0.0.1',()=>r({url:'http://127.0.0.1:'+s.address().port+'/',kapat:()=>s.close()}))});
const hatalar=p=>{const L=[];p.on('pageerror',e=>L.push(String(e).slice(0,200)));p.on('response',r=>{if(r.status()>=400)L.push(r.status()+' '+r.url().replace(/^http:\/\/[^/]+/,''))});return L};

const R='moduller/reklam/',S='moduller/site/',G='moduller/reklam-satis/';
const P={fit:['verenler','kreatifler','takvim','yerlesimler','noktalar','paketler','sektorler','konumlar','komisyon','sponsorluk','raporlar'].map(x=>R+x).concat(S+'reklam'),
gastro:['index','kreatifler','noktalar','paketler','sektorler','konumlar','komisyon','sponsorlar','teklifler','raporlar'].map(x=>G+x).concat(S+'reklam',S+'reklam-alanlar'),
gourmet:['verenler','kreatifler','noktalar','paketler','sektorler','konumlar','komisyon','sponsorluk','arac-modelleri','raporlar'].map(x=>R+x).concat(S+'reklam',S+'reklam-alanlari'),
diet:['reklam-verenler','reklam-kreatifler','reklam-noktalar','reklam-paketler','reklam-konumlar','reklam-sponsorlar','reklam-teklifleri','reklam-raporlari','reklam','reklam-alanlar'].map(x=>S+x)};

// her listede: göz pencere açar (altta Kapat yok, Düzenle var), kalem sayfaya gider

const goz=mod=>(async()=>{const s=await ac(),b=mod==='webkit'?await pw.webkit.launch():await pw.chromium.launch();const opt=mod==='webkit'?pw.devices['iPhone 15']:{viewport:{width:+mod,height:900},hasTouch:mod==='390'};
const is=Object.entries(P).flatMap(([m,L])=>L.map(x=>[m,x]));let g=0,k=0;const go=async()=>{while(is.length){const [m,x]=is.shift();const c=await b.newContext(opt),p=await c.newPage(),h=hatalar(p),u=s.url+m+'-admin-v3/'+x+'.html';const ad=m+' '+x;
const kal=(t)=>{k++;console.log('KALDI',ad,t)};
try{await p.goto(u);await p.waitForTimeout(500);const sek=await p.$$eval('.pnl-main .sa-form-tab',L=>L.map(t=>t.dataset.panel));
for(const t of sek.length?sek:[null]){if(t){await p.click('.sa-form-tab[data-panel="'+t+'"]');await p.waitForTimeout(150)}
const sat=p.locator('.pnl-main tr[data-satir]:visible').filter({has:p.locator('.row-acts')});const n=await sat.count();if(!n){if(!t||t!=='ra-harita')kal('satır yok '+t);continue}
for(const i of new Set([0,n-1])){const r=sat.nth(i),goz=r.locator('.row-acts :is(a,button):has(.fa-eye)'),kalem=r.locator('.row-acts :is(a,button):has(.fa-pen,.fa-lock-open)');
if(await goz.count()!==1){kal('göz sayısı '+await goz.count()+' '+t);continue}
await goz.click();await p.waitForTimeout(350);const o=await p.evaluate(()=>{const w=[...document.querySelectorAll('.kb-pencere,.kb-kap')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').filter(e=>e.classList.contains('open')&&e.getBoundingClientRect().height>50)[0];if(!w)return null;const r=w.getBoundingClientRect();return{ad:(w.querySelector('h2')||{}).textContent,alt:[...w.querySelectorAll('.kb-kap-alt-cubuk :is(a,button)')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()),w:Math.round(r.width),tas:r.right>innerWidth+1||r.left<-1,sat:w.querySelectorAll('dt').length}});
if(!o)kal('pencere açılmadı '+t);else{if(o.alt.some(a=>/^Kapat$/.test(a)))kal('altta Kapat');if(o.ad!=='Global'&&!o.alt.some(a=>/düzenle|Raporu|^Aç$/i.test(a)))kal('düzenle yok '+JSON.stringify(o));if(o.tas)kal('taşıyor');if(!o.sat)kal('bilgi satırı yok');g++;}
await p.keyboard.press('Escape');await p.waitForTimeout(250);
if(x.includes('rapor')||(x.endsWith('satis/konumlar')&&o&&o.ad==='Global')||await p.locator('.pnl-main [data-td-liste]').count())continue; if(await kalem.count()!==1){kal('kalem sayısı '+await kalem.count()+' '+t);continue}
if(i===0){const hr=await kalem.getAttribute('href');if(!hr)kal('kalem sayfa açmıyor '+t);else{await Promise.all([p.waitForNavigation(),kalem.click()]);await p.waitForTimeout(300);const f=await p.evaluate(()=>!!document.querySelector('[data-form]')&&!!document.querySelector('h1'));if(!f)kal('form değil '+p.url());else g++;await p.goto(u);await p.waitForTimeout(400);if(t)await p.click('.sa-form-tab[data-panel="'+t+'"]');await p.waitForTimeout(120)}}}}
if(h.length)kal('hata '+h.slice(0,3).join(' ; '))}catch(e){kal(String(e).slice(0,220))}await c.close()}};await Promise.all([1,2,3,4,5,6,7,8].map(go));console.log(mod,'geçti',g,'kaldı',k);await b.close();s.kapat()})();
// marka seçimi + kimlik + takvim hizası + kayıt; gerçek tıklama

const F={gastro:{u:'gastro-admin-v3/moduller/reklam-satis/kreatif.html',ilk:'Pınar',tek:'Tefal',coklu:['A101',['A101','A101 Kapıda']],id:['210','Getir'],sayi:['Tefal']},
diet:{u:'diet-admin-v3/moduller/site/reklam-kreatif-form.html',ilk:'Decathlon',tek:'Alpro',id:null},
gourmet:{u:'gourmet-admin-v3/moduller/reklam/kreatif.html',ilk:'Kıyı Zeytinyağı',tek:'Anadolu Kahve Evi',id:['kahve-molasi-native','Anadolu Kahve Evi']},
fit:{u:'fit-admin-v3/moduller/reklam/kreatif.html',ilk:'Nike',tek:'Decathlon',id:null}};
const TK={gastro:'gastro-admin-v3/moduller/reklam-satis/takvim.html',gourmet:'gourmet-admin-v3/moduller/reklam/takvim.html',diet:'diet-admin-v3/moduller/site/reklam-takvim.html',fit:'fit-admin-v3/moduller/reklam/takvim.html',ga:'gastro-admin-v3/moduller/site/reklam-alanlar.html',da:'diet-admin-v3/moduller/site/reklam-alanlar.html'};
const kimlik=mod=>(async()=>{const s=await ac(),b=mod==='webkit'?await pw.webkit.launch():await pw.chromium.launch();const opt=mod==='webkit'?pw.devices['iPhone 15']:{viewport:{width:+mod,height:950},hasTouch:mod==='390'};let g=0,k=0;const ok=(c,t)=>{if(c)g++;else{k++;console.log('KALDI',mod,t)}};
const al=p=>p.evaluate(()=>{const q=x=>document.querySelector('[data-alan-id="'+x+'"]'),y=x=>q(x)&&q(x).kbGorsel?q(x).kbGorsel.ad:'';const B=document.querySelector('.rkm-kapsam');return{marka:q('marka').value,veren:q('reklam-veren').querySelector('.ks-deger').textContent,logo:y('logo'),amblem:y('amblem'),zemin:y('banner-zemini'),renk:q('birincil-renk').value.toUpperCase(),kap:!B.hidden,kapY:B.innerText.replace(/\s+/g,' '),sec:B.querySelector('input:checked').value,kirli:!!document.querySelector('.kb-kaydet.is-kirli'),not:document.querySelector('.rkm-not').hidden?'':document.querySelector('.rkm-not').textContent,tasma:document.documentElement.scrollWidth-innerWidth}});
// form sekmeli (madde 78): marka Bilgiler, renk ve kapsam kutusu Marka ve Metin sekmesinde
const sek=async(p,id)=>{const b=p.locator('.sa-form-tab[data-panel="'+id+'"]');if(await b.count()){await b.scrollIntoViewIfNeeded();await b.click();await p.waitForTimeout(80)}};
const menu=async p=>{await sek(p,'pBilgi');await p.locator('.rkm-marka .kb-secim-btn').scrollIntoViewIfNeeded();await p.click('.rkm-marka .kb-secim-btn');await p.waitForTimeout(250)};
const ara='.pnl-menu.open input[placeholder^="Marka ara"]',sec=async(p,ad)=>{await menu(p);await p.fill(ara,ad);await p.waitForTimeout(150);await p.locator('.pnl-menu.open .kb-secim-liste button[data-deger]').getByText(ad,{exact:true}).first().click();await p.waitForTimeout(350)};
const renkYaz=async(p,v)=>{await sek(p,'pMarka');const r=p.locator('[data-alan-id="birincil-renk"]');await r.scrollIntoViewIfNeeded();await r.fill(v);await r.blur();await p.waitForTimeout(200)};
await Promise.all([...Object.entries(F).map(async([m,f])=>{try{const c=await b.newContext(opt),p=await c.newPage(),h=hatalar(p);await p.goto(s.url+f.u);await p.waitForTimeout(700);
const V=await p.evaluate(()=>window.KB_REKLAM),say=ad=>V.kreatifler.filter(x=>x[2]===ad).length,mk=ad=>V.markalar.find(x=>x.ad===ad);let o=await al(p);
ok(o.marka===f.ilk&&!o.kirli,m+' açılış '+JSON.stringify(o));ok(o.tasma<=0,m+' taşma');
if(o.kap){await sek(p,'pMarka');await p.click('[data-rkm-don]');await p.waitForTimeout(200);o=await al(p);ok(!o.kap&&o.renk===mk(f.ilk).renk,m+' markadakine dön')}
await menu(p);let L=await p.$$eval('.pnl-menu.open .ks-grup',x=>x.map(e=>e.textContent));ok(L[0]===f.ilk+' markaları'&&L[1]==='Diğer markalar',m+' gruplar '+L);await p.keyboard.press('Escape');await p.waitForTimeout(150);
await sec(p,f.tek);o=await al(p);ok(o.marka===f.tek&&o.logo===mk(f.tek).logo&&o.amblem===mk(f.tek).amblem&&o.renk===mk(f.tek).renk&&o.zemin===mk(f.tek).zemin&&!o.kap,m+' otomatik dolma '+JSON.stringify(o));ok(o.kirli,m+' seçim kirletir');ok(/reklam verenin/.test(o.not),m+' not');
await renkYaz(p,'#123456');o=await al(p);ok(o.kap&&o.sec==='kreatif',m+' kapsam kutusu');const n=say(f.tek);ok(n?o.kapY.includes(n+' kreatif etkilenir'):o.kapY.includes('başka kreatif yok'),m+' sayı '+n+' '+o.kapY);
await p.locator('.rkm-kapsam').scrollIntoViewIfNeeded();
await sec(p,f.ilk);ok(await p.getByText('Elle değiştirdiğiniz alanlar korunsun mu?').isVisible(),m+' sorar');await p.getByRole('button',{name:'Benimkini Koru'}).click();await p.waitForTimeout(300);o=await al(p);ok(o.renk==='#123456'&&o.logo===mk(f.ilk).logo&&o.marka===f.ilk,m+' korundu '+JSON.stringify(o));
await sec(p,f.tek);await p.getByRole('button',{name:'Markanınkini Yaz'}).click();await p.waitForTimeout(300);o=await al(p);ok(o.renk===mk(f.tek).renk&&!o.kap,m+' markanınki yazıldı');
await renkYaz(p,'#654321');await p.locator('.rkm-kapsam label').nth(1).click();o=await al(p);ok(o.sec==='marka',m+' kapsam marka');
await menu(p);await p.fill(ara,'Zeynep Deneme Markası');await p.waitForTimeout(200);ok(await p.locator('.rkm-ekle:visible').innerText().then(t=>t.trim()==='“Zeynep Deneme Markası” ekle').catch(()=>false),m+' ekle düğmesi');await p.keyboard.press('Escape');await p.waitForTimeout(150);
// markayı da güncelle → kaydet
const zor=await p.evaluate(()=>{const F=document.querySelector('[data-form]');return [...F.querySelectorAll('[data-zorunlu]')].filter(e=>!e.closest('[hidden]')&&window.kbAlanBos&&kbAlanBos(e)).map(e=>e.dataset.alanId||e.id)});
await p.locator('.kb-kaydet [data-kaydet]').last().click();await p.waitForTimeout(400);o=await al(p);const yr=await p.evaluate(a=>window.KB_REKLAM.markalar.find(x=>x.ad===a).renk,f.tek);ok(!o.kirli,m+' kaydedildi '+zor);ok(yr.toUpperCase()==='#654321'&&!o.kap,m+' marka kaydı güncellendi '+yr);
await menu(p);await p.fill(ara,'Zeynep Deneme Markası');await p.waitForTimeout(200);await p.locator('.rkm-ekle:visible').click();await p.waitForTimeout(400);o=await al(p);ok(o.marka==='Zeynep Deneme Markası'&&/Yeni marka: kaydedince/.test(o.not)&&!o.kap,m+' yeni marka '+JSON.stringify(o));ok(!o.logo&&!o.renk||o.renk==='',m+' yeni marka boş');
ok(!h.length,m+' hata '+h);await c.close();
if(f.id){const p2=await(await b.newContext(opt)).newPage();await p2.goto(s.url+f.u+'?id='+f.id[0]);await p2.waitForTimeout(800);o=await al(p2);ok(o.marka===f.id[1]&&o.logo===mk(f.id[1]).logo,m+' id '+JSON.stringify(o));await p2.close()}
const p3=await(await b.newContext(opt)).newPage(),h3=hatalar(p3);await p3.goto(s.url+f.u+'?yeni=1');await p3.waitForTimeout(700);o=await al(p3);ok(!o.marka&&!o.logo&&!o.kap&&(!o.kirli||/gastro|gourmet/.test(m)),m+' yeni '+JSON.stringify(o));
await p3.locator('[data-alan-id="reklam-veren"] .kb-secim-btn').click();await p3.waitForTimeout(200);await p3.locator('.pnl-menu.open .kb-secim-liste button[data-ad^="'+f.tek+'"]').first().click();await p3.waitForTimeout(400);o=await al(p3);ok(o.marka===f.tek&&o.logo===mk(f.tek).logo,m+' veren seçince tek marka gelir '+JSON.stringify(o));ok(!h3.length,m+' yeni hata '+h3);
}catch(e){ok(false,m+' '+String(e).slice(0,300))}}),
...Object.entries(TK).map(async([m,u])=>{const p=await(await b.newContext(opt)).newPage(),h=hatalar(p);await p.goto(s.url+u);await p.waitForTimeout(600);const r=await p.evaluate(()=>{const b=document.querySelector('h1').getBoundingClientRect().left,q=[...document.querySelectorAll('.pnl-main .filter-bar')].filter(e=>e.offsetParent&&!e.closest('[data-liste]'))[0],i=q&&[...q.querySelectorAll('.kb-secim-btn,input,button')].filter(e=>e.offsetParent)[0];const K=q&&q.closest('.kb-sekme-kart');/* 95: süzgeç kartın içinde, hiza kartın iç boşluğuna göre */return{b:K?K.getBoundingClientRect().left+1+(innerWidth<=640?16:22):b,i:i?i.getBoundingClientRect().left:null,tas:document.documentElement.scrollWidth-innerWidth}});
if(m!=='fit'&&m!=='diet')ok(Math.abs(r.b-r.i)<=2,m+' süzgeç hizası '+JSON.stringify(r));ok(r.tas<=0&&!h.length,m+' '+h);await p.screenshot({path:'tak-'+m+'-'+mod+'.png'})})]);
console.log(mod,'geçti',g,'kaldı',k);await b.close();s.kapat()})();
(async()=>{const a=process.argv[2]||'hepsi',b=process.argv[3]||'hepsi';for(const m of b==='hepsi'?['1440','390','webkit']:[b]){if(a!=='kimlik')await goz(m);if(a!=='goz')await kimlik(m)}})();
