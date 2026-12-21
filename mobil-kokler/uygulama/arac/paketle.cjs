/* Dada Fit uygulama tasarımını kendi başına çalışan ayrı bir siteye kurar.
   node uygulama/arac/paketle.cjs [hedef klasör]
   Mevcut mobil-kokler sayfaları (ana-sayfa, ana-alternatifler …) kopyalanmaz ve değişmez. */
const fs=require('fs'),path=require('path');
const K=path.resolve(__dirname,'../..'),D=path.dirname(K),H=path.resolve(process.argv[2]||path.join(D,'../dadafit-mobil-tasarim'));
if(H===K||H===D||D.startsWith(H+path.sep)||H.startsWith(D+path.sep)){console.error('Hedef bu deponun dışında olmalı: '+H);process.exit(1);}
if(fs.existsSync(H)&&fs.readdirSync(H).filter(x=>x!=='.git').length&&!fs.existsSync(path.join(H,'.dadafit-paket'))){console.error('Klasör dolu ve bu betikle kurulmamış, dokunulmadı: '+H);process.exit(1);}
const say={dosya:0,bayt:0},eksik=new Set(),bitti=new Set();
const yaz=(r,v)=>{const f=path.join(H,r);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,v);say.dosya++;say.bayt+=Buffer.byteLength(v);};
const kopya=(k,r)=>{if(bitti.has(r))return;bitti.add(r);if(!fs.existsSync(k)){eksik.add(path.relative(D,k));return;}yaz(r,fs.readFileSync(k));};
const klasor=(k,r)=>{for(const x of fs.readdirSync(k,{withFileTypes:true}))x.isDirectory()?klasor(path.join(k,x.name),r+'/'+x.name):x.name[0]!=='.'&&!/\.(json|md|py|txt|cjs)$/.test(x.name)&&kopya(path.join(k,x.name),r+'/'+x.name);};
fs.mkdirSync(H,{recursive:true});
for(const x of fs.readdirSync(H))if(x!=='.git')fs.rmSync(path.join(H,x),{recursive:true});
/* depo içi yollar yeni sitede ortak/ altına taşınır */
const cevir=(s,alt)=>s.replace(alt?/\.\.\/\.\.\/(?=(?:fit|gastro|gourmet|diyet)-)/g:/\.\.\/(?=(?:fit|gastro|gourmet|diyet)-)/g,alt?'../ortak/':'ortak/');
const metin=[];const al=(r,h,alt,f=x=>x)=>{const s=f(cevir(fs.readFileSync(path.join(K,r),'utf8'),alt));metin.push(s);yaz(h,s);};
for(const r of ['kok.css','kok-veri.js','ana-alternatifler.css'])al(r,r);
al('kok.js','kok.js',0,s=>s.includes('window.DADA_KOK=')?s:s.replace(/document\.addEventListener\('DOMContentLoaded'/,"window.DADA_KOK={K,bas,kaydirma};\ndocument.addEventListener('DOMContentLoaded'"));
for(const x of fs.readdirSync(path.join(K,'uygulama')))if(/\.(js|css)$/.test(x))al('uygulama/'+x,'uygulama/'+x,x.endsWith('.css'),x==='anatomi-veri.js'?t=>t.replace(/\/\*[\s\S]*?\*\//g,'').replace(/^\s*kaynak:.*$/gm,''):undefined);
const ad=s=>s.replace(/fit-uygulama\.html/g,'uygulama.html').replace(/fit-tum-ekranlar\.html/g,'ekranlar.html').replace('href="index.html">Dada mobil kökler','href="index.html">Dada Fit mobil').replace(/<a href="ana-alternatifler\.html">[^<]*<\/a>/,'');
al('fit-uygulama.html','uygulama.html',0,ad);al('fit-tum-ekranlar.html','ekranlar.html',0,ad);
/* galeri.js içindeki adlar */
{const g=path.join(H,'uygulama/galeri.js');fs.writeFileSync(g,ad(fs.readFileSync(g,'utf8')));}
/* ortak veri betikleri de site içi yollarla kopyalanır */
for(const x of ['anatomi-govde.js','sozluk-veri.js']){const r='fit-site/assets/js/'+x,m=cevir(fs.readFileSync(path.join(D,r),'utf8'),0);metin.push(m);yaz('ortak/'+r,m);bitti.add('ortak/'+r);}
/* görseller: kodda adı geçenler; adı parça parça kurulanlar için klasörün tamamı */
const hepsi=metin.join('\n');
klasor(path.join(K,'img'),'img');fs.rmSync(path.join(H,'img/gercek'),{recursive:true,force:true});
for(const m of hepsi.matchAll(/ortak\/((?:fit|gastro|gourmet|diyet)-[\w-]+\/[^'"`)?\s$\\]*)(\$)?/g)){const k=path.join(D,m[1]);if(m[2]||m[1].endsWith('/')){const kl=m[1].endsWith('/')?k:path.dirname(k);if(fs.existsSync(kl))klasor(kl,'ortak/'+path.relative(D,kl));else eksik.add(m[1]);}else kopya(k,'ortak/'+m[1]);}
klasor(path.join(D,'fit-admin/assets/vendor/fontawesome-6.5.2/webfonts'),'ortak/fit-admin/assets/vendor/fontawesome-6.5.2/webfonts');
yaz('index.html',`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Dada Fit mobil tasarım</title><link rel="stylesheet" href="kok.css"><link rel="stylesheet" href="uygulama/cekirdek.css">
<style>.gir{max-width:560px;margin:0 auto;padding:48px 20px}.gir h1{font-size:32px;font-weight:800;margin:0 0 8px}.gir p{margin:0 0 24px;line-height:1.5}.gir a{display:block;padding:20px;margin:0 0 12px;border-radius:14px;border:1px solid #DDD8D0;color:inherit;text-decoration:none}.gir a b{display:block;font-size:19px;font-weight:800}.gir a.ana{background:#00719F;border-color:#00719F;color:#fff}</style></head>
<body><main class="gir"><h1>Dada Fit mobil tasarım</h1><p>Uygulamanın bütün ekranları. Örnek veriyle çalışır.</p><a class="ana" href="uygulama.html"><b>Uygulamayı aç</b>Telefonda tam ekran, tıklanır.</a><a href="ekranlar.html"><b>Bütün ekranlar</b>Hepsi yan yana, gruplara ayrılmış.</a><a href="liste.html"><b>Ekran listesi</b>Her ekranın adı, hâlleri ve deneme sonucu.</a></main></body></html>`);
yaz('robots.txt','User-agent: *\nDisallow: /\n');yaz('.nojekyll','');yaz('.dadafit-paket','paketle.cjs ile kuruldu\n');
yaz('README.md','# Dada Fit mobil tasarım\n\nTıklanan ekran tasarımı. `uygulama.html` uygulamayı, `ekranlar.html` bütün ekranları açar.\n');
const kacak=metin.join('\n').match(/\.\.\/(?:\.\.\/)?(?:fit|gastro|gourmet|diyet)-[^'"`)\s]*/g)||[];
console.log(`${H}\n${say.dosya} dosya, ${(say.bayt/1048576).toFixed(1)} MB · eksik ${eksik.size} · dışarı bakan yol ${kacak.length}`);[...eksik,...kacak].slice(0,20).forEach(x=>console.log('  '+x));
