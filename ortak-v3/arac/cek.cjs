// node cek.cjs <çıktı-önek> <genişlik> <url-yolu> [tık-seçici...]
const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');const {pathToFileURL}=require('url');
(async()=>{const [,,out,w,yol,...tik]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:+w,height:1000}});const er=[];pg.on('pageerror',e=>er.push(e.message));
const [f,q]=yol.split('?');await pg.goto(pathToFileURL('/Users/gaviaworks/Developer/Projects/dada-panel-onizleme/'+f).href+(q?'?'+q:''));await pg.waitForTimeout(500);
for(const t of tik){await pg.click(t);await pg.waitForTimeout(350)}await pg.screenshot({path:out,fullPage:process.env.TAM==='1'});console.log(out,'hata',er.length,er[0]||'');await b.close()})();
