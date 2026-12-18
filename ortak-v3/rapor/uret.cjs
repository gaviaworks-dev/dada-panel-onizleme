/* Rapor üretimi: node ortak-v3/rapor/uret.cjs <gastro|diet|gourmet|fit …> [--pdf] [--sayfa]
   veri/<marka>.cjs → panel assets/ornek-raporlar/{veri.js,sablon.js,*.pdf,*.csv}, cekirdek/{js/rapor.js,css/rapor.css} ve rapor sayfaları.
   Sayfanın menüsü ve üst kabuğu o anki dosyadan alınır; yalnız <main> içi ve rapor bağlantıları yazılır. */
const fs=require('fs'),path=require('path'),cr=require('crypto'),{pathToFileURL}=require('url');
const B=path.resolve(__dirname,'../..')+'/',ar=process.argv.slice(2),MARKA=ar.filter(x=>!x.startsWith('--')),hepsi=!ar.some(x=>x.startsWith('--')),kipP=hepsi||ar.includes('--pdf'),kipS=hepsi||ar.includes('--sayfa');
const oku=p=>fs.readFileSync(p,'utf8'),oz=s=>cr.createHash('md5').update(s).digest('hex').slice(0,8),yaz=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});if(!fs.existsSync(p)||oku(p)!==s)fs.writeFileSync(p,s)};
const S=require('./sayfa.cjs');
(async()=>{for(const m of MARKA){const K=B+m+'-admin-v3/',A=K+'assets/ornek-raporlar/',V=require('./veri/'+m+'.cjs'),js=oku(__dirname+'/rapor.js'),css=oku(__dirname+'/rapor.css'),sb=oku(__dirname+'/sablon.js');
  V.reklam.yol=S.yollar[m].yol;V.reklam.raporSayfa=S.yollar[m].raporAd;const pay=Object.assign({},V);delete pay.envanter;delete pay.secenek;delete pay.katalog;delete pay.gaBant;delete pay.kaynak;delete pay.olculmeyen;delete pay.isbirligi;delete pay.eposta;delete pay.orta;delete pay.bekleyenSayim;delete pay.disaAy;delete pay.ayrintili;
  const vj='/* Örnek rapor verisi · ortak-v3/rapor/veri/'+m+'.cjs dosyasından üretilir; gerçek ölçüm değildir. */\nwindow.RAPOR='+JSON.stringify(pay)+';\n';
  yaz(A+'veri.js',vj);yaz(A+'sablon.js',sb);yaz(K+'cekirdek/js/rapor.js',js);yaz(K+'cekirdek/css/rapor.css',css);const v={js:oz(js),css:oz(css),veri:oz(vj),sablon:oz(sb)};
  if(kipS){const n=S.sayfalar(m,K,V,v,yaz,oku);console.log(m,'· sayfa',n.join(' '))}
  if(kipP){const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'),b=await chromium.launch(),kalan=new Set(fs.readdirSync(A).filter(x=>/\.(pdf|csv)$/.test(x)));
    const AY=V.ayrintili,isler=V.reklam.raporlar.map(r=>[r,null]);if(AY)isler.push([AY.reklam.raporlar[0],{...pay,pdf:AY.pdf,ornekNot:AY.not,reklam:{...AY.reklam,yol:V.reklam.yol,raporSayfa:V.reklam.raporSayfa}}]);
    for(const [r,ozel] of isler){const p=await b.newPage(),kb=A+'_kurulum.html';p.on('pageerror',e=>{console.error(r.id,e.message);process.exitCode=1});fs.writeFileSync(kb,'<!DOCTYPE html><html data-rp-bekle><head><meta charset="utf-8"></head><body></body></html>');await p.goto(pathToFileURL(kb).href);
      for(const f of ['veri.js','../../cekirdek/js/rapor.js','sablon.js'])await p.addScriptTag({path:path.resolve(A,f)});
      if(ozel)await p.evaluate(x=>{window.RAPOR=JSON.parse(x)},JSON.stringify(ozel));
      const s=await p.evaluate(async r=>{const V=RP.hesap.rapor(r.kampanya,r.bas,r.bit),g=r.olusturuldu.slice(0,10).split('.'),A=RP.sponsorAyar(document.baseURI,RP.uzunTarih(RP.gun(g[2]+'-'+g[1]+'-'+g[0])));const st=document.createElement('style');st.textContent=RP.sponsorCss(A);document.head.appendChild(st);await Promise.all(['400 12px G','500 12px G','700 12px G'].map(f=>document.fonts.load(f,'aşğİ')));st.remove();const k=RP.sponsorKur(document,V,A);await Promise.all(['400 12px G','500 12px G','700 12px G'].map(f=>document.fonts.load(f,'aşğİ')));await Promise.all([...document.images].map(i=>i.decode()));return{k,csv:RP.raporCsv(V)}},r);
      await p.pdf({path:A+r.id+'.pdf',preferCSSPageSize:true,printBackground:true});fs.writeFileSync(A+r.id+'.csv',s.csv);fs.unlinkSync(kb);kalan.delete(r.id+'.pdf');kalan.delete(r.id+'.csv');console.log(m,r.id,'sayfa',s.k.sayfa,'doluluk %',s.k.doluluk.join(' '),Math.round(fs.statSync(A+r.id+'.pdf').size/1024)+' KB');await p.close()}
    await b.close();if(kalan.size)console.log('listede olmayan eski dosya:',[...kalan].join(' '))}
}})();
