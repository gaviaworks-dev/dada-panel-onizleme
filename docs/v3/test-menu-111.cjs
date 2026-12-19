// Madde 111: dört yönetim panelinde menü yerleri aynı · node docs/v3/test-menu-111.cjs [1440|390|iphone] · KOK=… ile yayın kopyası ya da canlı adres
const pw=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'),path=require('path');
const o=process.argv[2]||'1440',K=process.env.KOK||'file://'+path.resolve(__dirname,'../..')+'/';
const TX={gastro:'tarif',gourmet:'icerik',fit:'hareket',diet:'beslenme'},RZ={gastro:'sef/rozetler',gourmet:'topluluk/index',fit:'program/rozetler',diet:'program/rozetler'},RA={gastro:'site/reklam-alanlar',gourmet:'site/reklam-alanlari',fit:'reklam/yerlesimler',diet:'site/reklam-alanlar'};
(async()=>{const wk=o==='iphone',b=await(wk?pw.webkit:pw.chromium).launch();let g=0;const kal=[],T=(a,x,n)=>{x?g++:kal.push(a+(n!==undefined?' → '+JSON.stringify(n):''))},ORT={};
await Promise.all(Object.keys(TX).map(async m=>{const c=await b.newContext(wk?pw.devices['iPhone 15']:{viewport:{width:+o,height:900}}),p=await c.newPage(),er=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>er.push(e.message));
 const git=async u=>{await p.goto(K+m+'-admin-v3/'+u,{waitUntil:'load'});await p.waitForTimeout(250)},A=o==='1440'?async()=>{}:async()=>{await p.locator('#pnlBurger').click();await p.waitForTimeout(350)};
 const M=()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#saMenu .sa-mgrp')].map(x=>[x.querySelector('.sa-msec').textContent.trim(),[...x.querySelectorAll('.sa-mlink')].map(a=>a.querySelector('.ml-ad').textContent.trim())])));
 const ak=()=>p.evaluate(()=>{const a=document.querySelector('.sa-mlink.is-active'),g=a&&a.closest('.sa-mgrp');return a?[a.querySelector('.ml-ad').textContent.trim(),g&&g.querySelector('.sa-msec').textContent.trim(),g&&!g.classList.contains('is-kapali')]:null});
 await git('moduller/kontrol-paneli/index.html');const N=ORT[m]=await M();const yer=a=>Object.keys(N).filter(k=>N[k].includes(a)).join();
 for(const[a,y]of[['Taksonomi','Sistem'],['Reklam Alanları','Reklam Satışı'],['Reklam ve Sponsorluk','Reklam Satışı'],['Reklam Teklifleri','Reklam Satışı'],['Rozetler ve Kademeler','Üyeler ve Etkileşim']])T(m+' '+a,yer(a)===y,yer(a));
 T(m+' Taksonomi, Site Ayarları altında',N.Sistem.indexOf('Taksonomi')===N.Sistem.indexOf('Site Ayarları')+1);T(m+' Site Yönetiminde reklam yok',!N['Site Yönetimi'].some(x=>/Reklam|Sponsor|Sektör|Komisyon/.test(x)),N['Site Yönetimi']);
 // menüden tıklayarak aç; sayfa açılır, doğru satır doğru grupta seçili
 for(const[a,y,u]of[['Taksonomi','Sistem',TX[m]+'/taksonomi'],['Reklam Alanları','Reklam Satışı',RA[m]],['Reklam ve Sponsorluk','Reklam Satışı','site/reklam'],['Reklam Teklifleri','Reklam Satışı',''],['Rozetler ve Kademeler','Üyeler ve Etkileşim',RZ[m]]]){try{await git('moduller/kontrol-paneli/index.html');await A();await p.locator('#saMenu .sa-mlink',{has:p.locator('.ml-ad',{hasText:new RegExp('^'+a+'$')})}).click();await p.waitForTimeout(400);T(m+' tıkla '+a,p.url().includes(u+'.html')||!u,p.url().slice(-50));const s=await ak();T(m+' seçili '+a,s&&s[0]===a&&s[1]===y&&s[2],s)}catch(e){kal.push(m+' '+a+' ! '+e.message.split('\n')[0])}}
 // Site Ayarları sayfasındaki düğme
 try{await git('cekirdek/site-ayarlari/index.html');await p.locator('.ph-actions a',{hasText:'Taksonomi'}).click();await p.waitForTimeout(400);T(m+' Site Ayarları → Taksonomi',p.url().includes(TX[m]+'/taksonomi.html'),p.url().slice(-50))}catch(e){kal.push(m+' düğme ! '+e.message.split('\n')[0])}
 T(m+' yatay taşma yok',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await git('cekirdek/site-ayarlari/index.html');T(m+' Site Ayarları taşma yok',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 // üst arama yeni grubu yazar
 try{await p.locator('#pnlAra').fill('taksonomi',{force:true});await p.waitForTimeout(200);const t=await p.locator('#araSonuc').textContent();T(m+' arama',/Taksonomi\s*Sistem/.test(t),t.slice(0,90))}catch(e){kal.push(m+' arama ! '+e.message.split('\n')[0])}
 // rol: taşıma kimsenin gördüğünü değiştirmez; editör Taksonomi'yi görür, Reklam'ı görmez
 const R=await p.evaluate(()=>{const r=n=>(document.querySelector('#saMenu .sa-mlink[data-tip="'+n+'"]')||{dataset:{}}).dataset.roller||'';return[r('Taksonomi'),r('Reklam ve Sponsorluk')]});T(m+' rol',/editor/.test(R[0])&&!/editor/.test(R[1]),R);
 T(m+' js',!er.length,er[0]);await c.close()}));
// dört markada ortak satırların sırası aynı
for(const G of['Reklam Satışı','Üyeler ve Etkileşim','Site Yönetimi','Sistem','Sosyal Medya']){const L=Object.values(ORT).map(x=>x[G]),or=L[0].filter(a=>L.every(l=>l.includes(a)));T('sıra '+G,L.every(l=>l.filter(a=>or.includes(a)).join()===or.join()),L.map(l=>l.filter(a=>or.includes(a))))}
// markaya özel gruplar sitenin üst menüsüyle aynı sırada
const UST={diet:{'Sağlık Araçları':'Hesaplayıcılar,Sağlık Testleri,Akıllı Tabak ve Değişim,Aralıklı Oruç',Beslenme:'Besin Kütüphanesi,Besin Karşılaştır,Kaç Kalori,Beslenme Rehberi,Beslenme İpuçları,Püf Noktaları,Dışarıda Ne Yesem',Programlar:'Programını Bul,Beslenme Programları,Meydan Okumalar',Diyetisyenler:'Diyetisyenler'},
fit:{Hareket:'DadaFit Egzersizleri,Hareket Rehberi,Spor Sözlüğü,Anatomi Haritası,Antrenman Oluşturucu',Programlar:'Programlar,Programını Bul,Fit Testleri','Challenge ve Etkinlikler':"Challenge'lar,Etkinlikler",'Antrenörler':'Antrenörler','Spor Salonları':'Spor Salonları'},
gourmet:{'Keşif':'Mekânlar,Mekân Bul Sihirbazı,Gurme Lezzetler,Dada Route,Etkinlikler'},gastro:{Tarifler:'Tarifler,Ne Pişirsem?,Püf Noktaları','Mutfak Sırları':'Mutfağa Giriş,Mutfak Ansiklopedisi,Mutfak Sözlüğü,Ölçü Birimleri,Sofra Düzeni'}};
for(const m in UST){const A=Object.keys(UST[m]);T(m+' grup sırası',Object.keys(ORT[m]).slice(0,A.length).join()===A.join(),Object.keys(ORT[m]));for(const g in UST[m])T(m+' '+g,(ORT[m][g]||[]).join().startsWith(UST[m][g]),ORT[m][g]);T(m+' Satış',(ORT[m]['Satış']||[]).join().startsWith('Paketler ve Özellikler,Paket Alımları,Ödemeler'),ORT[m]['Satış'])}
T('son gruplar aynı',new Set(Object.values(ORT).map(x=>Object.keys(x).slice(-5).join())).size===1);
console.log(o,'geçti',g,'kaldı',kal.length);kal.forEach(x=>console.log('  KALDI',x));await b.close();process.exit(kal.length?1:0)})();
