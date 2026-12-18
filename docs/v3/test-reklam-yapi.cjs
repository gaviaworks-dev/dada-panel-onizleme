// node docs/v3/test-reklam-yapi.cjs  → dört markada aynı türden reklam ekranlarının yapısı aynı mı?
// Sınar: ekran var mı, başlık, üst düğmelerin sırası, sekme adları ve sırası, ortak form bölümlerinin sırası, ortak kolonların sırası, ana kaydet düğmesi.
// BILEREK: gerekçesi docs/v3/durum-reklam.md 11. bölümde yazılı farklar.
// nokta gourmet sekme: Gourmet noktaları mekân mekân düzenlenir ve sayfa kısa (1648 px); sekmeye gerek yok.
// takvim fit sekme: kampanya listesi yalnız Fit takviminde var; sayfa madde 78 ile Takvim ve Liste sekmelerine ayrıldı.
// sponsorlar gourmet/fit sekme: madde 62 ile Komisyon'daki kanal markaları / satış ortakları Sponsorlar'a sekme olarak taşındı; iş birlikleri aynı sayfanın ilk sekmesi.
//   Gastro'da iş birliği ekranı yok, Diet'te ayrı sayfada (site/sponsorluklar).
const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const O=path.resolve(__dirname,'../..'),M=['gastro','diet','gourmet','fit'];
const G={kampanyalar:['site/reklam','site/reklam','site/reklam','site/reklam'],kampanya:['site/reklam-kampanya','site/reklam-kampanya-form','site/reklam-kampanya','site/reklam-kampanya'],
alanlar:['site/reklam-alanlar','site/reklam-alanlar','site/reklam-alanlari','reklam/yerlesimler'],alan:['site/reklam-alani','site/reklam-alan-form','site/reklam-alani','site/reklam-alani'],
verenler:['reklam-satis/index','site/reklam-verenler','reklam/verenler','reklam/verenler'],veren:['reklam-satis/veren','site/reklam-veren-form','reklam/veren','reklam/veren'],
kreatifler:['reklam-satis/kreatifler','site/reklam-kreatifler','reklam/kreatifler','reklam/kreatifler'],kreatif:['reklam-satis/kreatif','site/reklam-kreatif-form','reklam/kreatif','reklam/kreatif'],
noktalar:['reklam-satis/noktalar','site/reklam-noktalar','reklam/noktalar','reklam/noktalar'],nokta:['reklam-satis/nokta','site/reklam-nokta','reklam/nokta?id=kiyi-balik-lokantasi',null],
paketler:['reklam-satis/paketler','site/reklam-paketler','reklam/paketler','reklam/paketler'],paket:['reklam-satis/paket','site/reklam-paket-form','reklam/paket','reklam/paket'],
takvim:['reklam-satis/takvim','site/reklam-takvim','reklam/takvim','reklam/takvim'],konumlar:['reklam-satis/konumlar','site/reklam-konumlar','reklam/konumlar','reklam/konumlar'],
sektorler:['reklam-satis/sektorler','site/reklam-sektorler','reklam/sektorler','reklam/sektorler'],komisyon:['reklam-satis/komisyon','site/reklam-komisyon','reklam/komisyon','reklam/komisyon'],
sponsorlar:['reklam-satis/sponsorlar','site/reklam-sponsorlar','reklam/sponsorluk','reklam/sponsorluk'],kurallar:['reklam-satis/sunum-ayarlari','site/reklam-sunum-ayarlari','reklam/kurallar','reklam/kurallar']};
const BILEREK={'kampanya fit sekme':1,'alan fit sekme':1,'verenler diet sekme':1,'alanlar fit sekme':1,'takvim fit sekme':1,'nokta gourmet sekme':1,'sponsorlar gourmet sekme':1,'sponsorlar fit sekme':1};
const sira=(a,b)=>{const x=a.filter(k=>b.includes(k)),y=b.filter(k=>a.includes(k));return x.join('|')===y.join('|')};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1440,height:900}})).newPage();let g=0,k=0,bil=0;
const ok=(ad,v,e)=>{if(v)g++;else if(BILEREK[ad]){bil++;console.log('BİLEREK '+ad+' ['+e+']')}else{k++;console.log('KALDI '+ad+' ['+e+']')}};
for(const t in G){const R=[];for(const i in M){if(!G[t][i])continue;const[y,q]=G[t][i].split('?'),f=O+'/'+M[i]+'-admin-v3/moduller/'+y+'.html';if(!fs.existsSync(f)){ok(t+' '+M[i]+' ekran',false,y);continue}
 await p.goto(pathToFileURL(f).href+(q?'?'+q:''));await p.waitForTimeout(250);R.push([M[i],await p.evaluate(()=>{const gr=e=>e.getClientRects().length>0,tx=e=>{const c=e.cloneNode(true);c.querySelectorAll('.rk-i,.fs-ek,.ch-cnt,.sft-say,i').forEach(x=>x.remove());return c.textContent.trim().replace(/\s+/g,' ')},q=s=>[...document.querySelectorAll('.pnl-main '+s)];
 const L=q('[data-liste]').filter(l=>gr(l)&&!l.closest('[data-form]'))[0];return{h:tx(q('h1').filter(gr)[0]||q('h1')[0]),d:q('.ph-actions :is(a,button)').filter(gr).map(tx),s:q('.sa-form-tab').filter(x=>!x.closest('[data-liste]')).map(tx),b:[...new Set(q('.form-sec-tt').filter(x=>{const f=x.closest('[data-form]');return!f||f===q('[data-form]').filter(gr)[0]}).map(tx))],k:L?[...L.querySelectorAll('thead th')].filter(gr).map(tx).filter(Boolean):[],a:q('.kb-kaydet').filter(gr).map(x=>tx(x.querySelector('.btn-acc')||x)).slice(0,1)}})])}
 const enCok=f=>{const s={};R.forEach(r=>{const v=f(r[1]);s[v]=(s[v]||0)+1});return Object.entries(s).sort((a,b)=>b[1]-a[1])[0][0]};const h=enCok(r=>r.h),s=enCok(r=>r.s.join(' | ')),a=enCok(r=>r.a.join());
 for(const[m,r]of R){ok(t+' '+m+' başlık',r.h===h,r.h+' ≠ '+h);ok(t+' '+m+' sekme',r.s.join(' | ')===s,r.s.join(', ')+' ≠ '+s);ok(t+' '+m+' kaydet',r.a.join()===a,r.a+' ≠ '+a);
  for(const[n,z]of R)if(M.indexOf(n)>M.indexOf(m)){ok(t+' '+m+'/'+n+' bölüm sırası',sira(r.b,z.b),r.b.filter(x=>z.b.includes(x))+' ≠ '+z.b.filter(x=>r.b.includes(x)));ok(t+' '+m+'/'+n+' kolon sırası',sira(r.k,z.k),r.k+' ≠ '+z.k);ok(t+' '+m+'/'+n+' düğme sırası',sira(r.d,z.d),r.d+' ≠ '+z.d)}}}
console.log('\nYAPI · GEÇTİ '+g+' · BİLEREK '+bil+' · KALDI '+k);await b.close();process.exit(k?1:0)})();
