// Kural denetimi: node ortak-v3/arac/denetle.cjs <panel> [yol-parçası]  → özet + docs/v3/denetim-<panel>.json
const {chromium}=require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const B=path.resolve(__dirname,'../..'),panel=process.argv[2],suz=process.argv[3]||'';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(['assets','veri','tema','araclar'].includes(e.name)?[]:walk(d+'/'+e.name)):e.name.endsWith('.html')?[d+'/'+e.name]:[]);
function olc(vw){const R={},ek=(k,v)=>{(R[k]=R[k]||[]).push(String(v).replace(/\s+/g,' ').trim().slice(0,90))};const $=(s,k)=>[...(k||document).querySelectorAll(s)],gor=e=>!!e.getClientRects().length,T=e=>(e.textContent||'').replace(/\s+/g,' ').trim();
 const M=document.querySelector('.pnl-main');if(!M)return R;
 if(document.documentElement.scrollWidth>innerWidth+1)ek('govde-tasma',document.documentElement.scrollWidth-innerWidth);
 $('table',M).filter(gor).forEach(t=>{let e=t.parentElement;while(e&&e!==M){const o=getComputedStyle(e).overflowX;if(o==='auto'||o==='scroll'){if(e.scrollWidth>e.clientWidth+1)ek('G86-tablo-kayar',e.scrollWidth-e.clientWidth+'px');break}e=e.parentElement}});
 if(vw<800)return R;
 const form=!!document.querySelector('.kb-kaydet'),yeni=0;
 $('.sa-form-tabs',M).forEach(t=>{const n=$(':scope > .sa-form-tab',t).filter(x=>!x.hidden);if(n.length===1)ek('G1-tek-sekme',T(n[0]));n.forEach(x=>{if(/^Çeviriler/.test(T(x)))ek('G2-ceviriler-sekmesi',T(x));if(/^Görsel(ler)?$/.test(T(x)))ek('Ortak1-gorseller-sekmesi',T(x))})});
 $('button',M).forEach(b=>{const a=(b.getAttribute('aria-label')||b.title||'');if(/(yukarı|aşağı)/i.test(a)&&!/sürükle/i.test(a))ek('G8-ok-dugmesi',a)});
 $('.kb-cip-girdi',M).forEach(x=>ek('G9-G72-satir-ici-arama',T(x.closest('.frow')||x)));
 $('[data-liste]',M).filter(l=>!l.closest('[data-form]')).forEach(l=>{const h=l.querySelector(':scope > .pc-head');if(h&&gor(h))ek('G17-liste-baslik-satiri',T(h));const th=$('thead th',l).map(T);if(th.some(x=>/^Sıra$/i.test(x)))ek('G49-sira-sutunu','Sıra');if(th.length&&!th.some(x=>/güncelleme|tarih|zaman|son /i.test(x)))ek('G82-son-guncelleme-yok',th.join(' | '))});
 $('[data-form] [data-liste], [data-form] .kb-diger-menu',M).forEach(l=>{if(/Denetim izinde gör|Bağlantıyı kopyala/.test(l.textContent))ek('G40-alt-liste-menusu','…')});
 $('.fs-ek,.form-sec-tt',M).forEach(x=>{if(/\d+ alan/.test(T(x)))ek('G20-alan-sayaci',T(x))});
 $('textarea',M).forEach(t=>{if(t.closest('template')||t.matches('.kb-spot,[data-duz],[data-seo],[data-alan="seo-aciklama"],[data-alan="seo-aciklama"]'))return;const l=t.closest('.frow');ek('G25-duz-uzun-metin',l?T(l.querySelector('label,.flabel')||l):t.id)});
 const ps=document.querySelector('.ph-sub');if(ps&&ps.getClientRects().length){const lh=parseFloat(getComputedStyle(ps).lineHeight)||20;if(ps.getBoundingClientRect().height>lh*1.6)ek('G31-aciklama-cok-satir',T(ps));else if(T(ps).length>80)ek('G31-aciklama-uzun',T(ps));if((T(ps).match(/\d[\d.]*\s\S+/g)||[]).length>1&&!form)ek('G31-sayi-bilgisi',T(ps))}
 if(!form)$('.ph-actions a[target=_blank]',M).forEach(a=>ek('G32-siteye-giden-dugme',T(a)));
 $('input,textarea',M).forEach(x=>{if(/\bfa-[a-z]/.test((x.placeholder||'')+' '+(x.value||'')))ek('G42-ikon-yaziyla',x.value||x.placeholder)});
 $('.fhint',M).filter(gor).forEach(x=>{if(T(x).length>95)ek('G57-uzun-ipucu',T(x))});
 $('select',M).filter(gor).forEach(x=>ek('G58-tarayici-select',T(x.closest('.frow')||x)));
 $('input[type=date],input[type=datetime-local],input[type=time]',M).forEach(x=>ek('G63-tarayici-tarihi',x.id));
 $('label,.flabel',M).forEach(x=>{if(/isteğe bağlı/i.test(T(x)))ek('etiket-istege-bagli',T(x));if(/^(Kısa özet|Kısa açıklama|Özet)\b/.test(T(x)))ek('G33-spot-adi',T(x));if(/^(Sıra|Öncelik)( no)?$/.test(T(x))&&!(/^Öncelik/.test(T(x))&&(x.closest('.frow')||x.parentElement).querySelector('.kb-secim,select')))ek('G61-sira-girdisi',T(x))});
 if(form){const ab=M.querySelector('[data-kayit-adi]')||$('label',M).filter(l=>/^(Başlık|Ad|.* adı|Başlığı?)\s*\*?$/.test(T(l))).map(l=>document.getElementById(l.htmlFor)).filter(Boolean)[0];if(ab&&ab.matches('input[type=text]')&&!ab.classList.contains('kb-buyuk'))ek('Ortak2-baslik-kucuk',T(ab.closest('.frow')||ab));
  const izin=/^(Yayın|Durum|Çeviri Durumu|SEO Skoru)/;$('.side-card .pc-title',M).forEach(x=>{if(/sil|Tehlikeli/i.test(T(x)))ek('Ortak5-silme-karti',T(x));else if(!izin.test(T(x)))ek('Ortak3-ek-kart',T(x))});
  if($('.kb-kaydet .danger,[data-form] > .danger',M).length)ek('Ortak5-silme-alt-cubukta','');}
 $('button,a.btn',M).filter(gor).filter(x=>!/kns-nokta|rkp-nokta/.test(x.className)).forEach(x=>{const r=parseFloat(getComputedStyle(x).borderTopLeftRadius)||0;if(r>14&&x.offsetHeight<80)ek('yuvarlak-dugme',x.className)});
 return R}
(async()=>{const P=walk(B+'/'+panel).filter(f=>f.includes(suz)),b=await chromium.launch(),O={};const is=P.flatMap(f=>[1440,390].map(v=>[f,v]));
 async function w(){const c=await b.newContext();while(is.length){const [f,v]=is.shift(),p=await c.newPage(),y=path.relative(B+'/'+panel,f);await p.setViewportSize({width:v,height:900});p.on('pageerror',e=>{(O[y]=O[y]||{})['JS-hatasi']=[e.message.slice(0,140)]});
  try{await p.goto(pathToFileURL(f).href);await p.waitForTimeout(250);const r=await p.evaluate(olc,v);for(const k in r){const a=v<800?k+'@390':k;(O[y]=O[y]||{})[a]=r[k]}}catch(e){(O[y]=O[y]||{})['acilmadi']=[String(e).slice(0,100)]}await p.close()}}
 await Promise.all(Array.from({length:3},w));await b.close();
 fs.writeFileSync(B+'/docs/v3/denetim-'+panel+(suz?'-kismi':'')+'.json',JSON.stringify(O,null,1));const S={};for(const y in O)for(const k in O[y]){S[k]=S[k]||[0,0,[]];S[k][0]++;S[k][1]+=O[y][k].length;S[k][2].push(y)}
 console.log(panel,'sayfa',P.length);Object.entries(S).sort((a,b)=>b[1][0]-a[1][0]).forEach(([k,v])=>console.log(k.padEnd(30),'sayfa',v[0],'· adet',v[1],'·',v[2].slice(0,suz?12:3).join(', ')))})();
