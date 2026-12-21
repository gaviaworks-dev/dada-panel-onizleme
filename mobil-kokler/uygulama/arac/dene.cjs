/* Ekran denetimi: node uygulama/arac/dene.cjs <dosya|hepsi> [--foto klasör] [--motor webkit] [--boy 360x640] [--yalniz id,id]
   Her ekranı ve hâlini açar; JS hatası, olmayan rota/eylem, yatay taşma, 44 px'ten küçük dokunma alanı,
   13 px'ten küçük yazı ve açılmayan görsel arar; --foto verilirse kare ve toplu görüntü bırakır. */
const pw=require(require('path').resolve(__dirname,'../../../../cader/node_modules/playwright')),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const A=process.argv.slice(2),al=k=>{const i=A.indexOf('--'+k);return i<0?'':A[i+1];},hedef=A[0]||'hepsi',foto=al('foto'),[w,h]=(al('boy')||'390x844').split('x').map(Number),yal=al('yalniz')&&al('yalniz').split(',');
const http=require('http'),kok=path.resolve(__dirname,'../..'),depo=path.dirname(kok),TUR={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',webp:'image/webp',png:'image/png',jpg:'image/jpeg',mp4:'video/mp4'};
/* Logo maskeleri file:// altında çizilmez; bu yüzden küçük bir yerel sunucu açılır, iş bitince kapanır. */
const sun=http.createServer((q,r)=>{const f=path.join(depo,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(depo)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':TUR[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
let url;
(async()=>{await new Promise(r=>sun.listen(0,'127.0.0.1',r));url=`http://127.0.0.1:${sun.address().port}/${path.basename(kok)}/fit-uygulama.html`;const b=await pw[al('motor')||'chromium'].launch(),bas=Date.now();
  const ac=async()=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true,isMobile:true,reducedMotion:'reduce'});p._h=[];p.on('pageerror',e=>p._h.push('JS: '+e.message));p.on('console',m=>{if(m.type()==='warning'&&/Eylem yok|iki kez/.test(m.text()))p._h.push(m.text());});p.on('response',r=>{if(r.status()>=400&&/unsplash|\/img\//.test(r.url()))p._h.push('Görsel açılmadı: '+r.url().slice(0,90));});p.on('requestfailed',r=>{if(/unsplash|\/img\//.test(r.url())&&!/ABORTED/.test(r.failure().errorText))p._h.push('Görsel yok: '+r.url().slice(0,120));});await p.goto(url+'#/bugun');await p.waitForTimeout(400);return p;};
  const plan=JSON.parse(fs.readFileSync(path.join(__dirname,'rotalar.json'),'utf8')).flat();const p0=await ac();if(p0._h.length)console.log('AÇILIŞ',p0._h.join(' | '));
  const dosya=hedef==='hepsi'?null:fs.readFileSync(path.join(kok,'uygulama/e-'+hedef+'.js'),'utf8');
  const L=(await p0.evaluate(()=>Object.values(DF.ekranlar).flatMap(t=>[{id:t.id,rota:t.id+(t.ornek?'/'+t.ornek:''),ad:t.ad,n:0},...(t.haller||[]).map((x,i)=>({id:t.id,n:i+1,rota:t.id+(x.p!==undefined?'/'+encodeURIComponent(x.p):'')+(x.hal?'?hal='+x.hal:''),ad:x.ad,sonra:!!x.sonra}))]))).filter(x=>(!dosya||dosya.includes("'"+x.id+"'")&&new RegExp("ekran\\(\\s*['\"`]"+x.id+"['\"`]").test(dosya))&&(!yal||yal.includes(x.id)));
  await p0.close();if(foto)fs.mkdirSync(foto,{recursive:true});let kaldi=0,i=0;const kare=[];
  const isci=async()=>{const p=await ac();while(i<L.length){const n=i++,x=L[n];p._h.length=0;
    try{const r=await p.evaluate(async x=>{const tel=document.querySelector('.tel');const e=DF.git(tel,x.rota,{kok:1});if(x.n){const y=DF.ekranlar[x.id].haller[x.n-1];if(y.sonra)y.sonra(e);}await new Promise(r=>setTimeout(r,350));
      const o=[],gor=y=>{const s=getComputedStyle(y),k=y.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&k.width>0&&k.height>0;},kayan=y=>{for(let z=y.parentElement;z&&z!==e;z=z.parentElement){if(/auto|scroll|hidden|clip/.test(getComputedStyle(z).overflowX)&&!z.matches('.aa-kay'))return true;}return false;};
      const son=DF.ust1(tel),W=son.getBoundingClientRect();if(son.tanim.id==='bulunamadi'&&x.id!=='bulunamadi')o.push('Rota yok');
      /* Boşluksuz kısa yazı (saat, sayı, kelime) alt alta bölünmesin; düğmenin yazısı düğmeden taşmasın */
      {const tw=document.createTreeWalker(son,4),gr=new Set();let t;while(t=tw.nextNode()){const m=t.data.trim();if(!m)continue;const pe=t.parentElement,cs=getComputedStyle(pe);if(pe.closest('svg,script,style')||cs.visibility==='hidden')continue;const r=document.createRange();r.selectNodeContents(t);const k=[...r.getClientRects()].filter(q=>q.width>0);if(!k.length)continue;
        if(!/\s/.test(m)&&!(m.includes('\u00AD')&&!/flex/.test(getComputedStyle(pe.closest('.mt-y')||document.body).display))&&m.length<=14&&new Set(k.map(q=>Math.round(q.top))).size>1&&!gr.has(m)){gr.add(m);o.push('Bölünen yazı: '+m);}
        const bt=pe.closest('button');if(bt){const b=bt.getBoundingClientRect(),z=r.getBoundingClientRect();if(b.width&&(z.top<b.top-3||z.bottom>b.bottom+3)&&cs.position!=='absolute'&&!gr.has('d'+m)){gr.add('d'+m);o.push('Düğmeden taşan yazı: '+m.slice(0,30));}}}}
      const kay=son.querySelector('.aa-kay');if(kay&&kay.scrollWidth>kay.clientWidth+1)o.push('Yatay taşma '+(kay.scrollWidth-kay.clientWidth)+' px');
      const T=new Set();son.querySelectorAll('*').forEach(y=>{if(!gor(y)||y.closest('svg,[aria-hidden=true],[inert],.durum'))return;const k=y.getBoundingClientRect(),ad=(y.className&&y.className.baseVal===undefined?String(y.className).split(' ').slice(0,2).join('.'):'')+' "'+(y.getAttribute('aria-label')||y.textContent||'').trim().slice(0,28)+'"';
        if((k.right>W.right+1||k.left<W.left-1)&&!kayan(y))T.add('Taşan: '+ad);
        if(y.matches('button,a,label,select,[role=button]')&&(k.height<43.5||k.width<43.5)&&!y.closest('.df-girdi'))T.add('Küçük dokunma '+Math.round(k.width)+'×'+Math.round(k.height)+': '+ad);
        if([...y.childNodes].some(z=>z.nodeType===3&&z.textContent.trim())){if(parseFloat(getComputedStyle(y).fontSize)<11.4)T.add('Küçük yazı '+getComputedStyle(y).fontSize+': '+ad);
          if(y.scrollWidth>y.clientWidth+2&&getComputedStyle(y).textOverflow==='ellipsis')T.add('Kesilen yazı: '+ad);}
        if(y.matches('button')&&!y.textContent.trim()&&!y.getAttribute('aria-label'))T.add('Adsız düğme: '+y.className);
        const g=y.dataset&&y.dataset.e;if(g){const j=g.indexOf(':'),kk=j<0?g:g.slice(0,j),aa=j<0?'':g.slice(j+1);if(!((son.tanim.ey||{})[kk]||DF.EY[kk]))T.add('Eylem yok: '+g);if(/^(git|yerine|kok|sekme)$/.test(kk)&&!DF.ekranlar[aa.split('?')[0].split('/')[0]])T.add('Rota yok: '+g);}});
      return o.concat([...T]);},x);for(let j=r.length-1;j>=0;j--){const m=/^Rota yok: \w+:([\w-]+)/.exec(r[j]);if(m&&plan.includes(m[1])&&!A.includes('--siki'))r.splice(j,1);}
      const s=r.concat(p._h);if(s.length)kaldi++;console.log((s.length?'KALDI ':'geçti ')+x.rota+' · '+x.ad+(s.length?'\n   '+[...new Set(s)].slice(0,14).join('\n   '):''));
      if(foto){await p.waitForTimeout(500);const f=path.join(foto,String(n).padStart(3,'0')+'-'+x.rota.replace(/[^\w-]+/g,'_')+'.png');await p.screenshot({path:f});kare[n]=f;
        const ky=await p.evaluate(()=>{const k=DF.ust1(document.querySelector('.tel')).querySelector('.aa-kay');return k?k.scrollHeight-k.clientHeight:0;});if(ky>60){const u=f.replace('.png','-tam.png');await p.setViewportSize({width:w,height:Math.min(5200,h+ky)});await p.waitForTimeout(700);await p.screenshot({path:u});await p.setViewportSize({width:w,height:h});}}
    }catch(e){kaldi++;console.log('KALDI '+x.rota+'\n   '+e.message.split('\n')[0]);}}await p.close();};
  await Promise.all(Array.from({length:Math.min(4,L.length)},isci));
  if(foto&&kare.filter(Boolean).length){const k=kare.filter(Boolean);for(let j=0;j<k.length;j+=15)execFileSync('montage',[...k.slice(j,j+15),'-resize','300x','-tile','5x','-geometry','+8+8',path.join(foto,'toplu-'+(j/15+1)+'.png')]);}
  console.log(`\n${L.length} ekran, ${kaldi} kaldı · ${w}×${h} · ${((Date.now()-bas)/1000).toFixed(0)} sn`);await b.close();sun.close();})();
