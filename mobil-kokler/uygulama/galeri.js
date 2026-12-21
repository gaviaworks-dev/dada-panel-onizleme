/* Bütün ekranlar: DF.ekran() ile eklenen her ekran ve hâli, grup grup. Telefon görünür olunca çizilir. */
(function(){
const SIRA=['Açılış','Bugün','Egzersiz','Program','Dönüşüm ve ilerleme','Arkadaşlar','Keşfet','Hesap','Durum ekranları'];
const L=Object.values(DF.ekranlar).filter(t=>t.galeri!==false),g=[...new Set([...SIRA,...L.map(t=>t.grup)])].filter(x=>L.some(t=>t.grup===x));
const kare=t=>[{rota:t.id+(t.ornek?'/'+t.ornek:''),ad:t.ad},...(t.haller||[]).map(h=>({rota:t.id+(h.p!==undefined?'/'+encodeURIComponent(h.p):'')+(h.hal?'?hal='+h.hal:''),ad:h.ad,orta:h.orta,sonra:h.sonra}))];
const el=document.getElementById('galeri'),H={};let say=0;
const sorgu=o=>{const q=new URLSearchParams(location.search);if(o)q.set('orta',o);return [...q].length?'?'+q:'';};
el.innerHTML=g.map((x,i)=>{const k=L.filter(t=>t.grup===x).sort((a,b)=>(a.sira||50)-(b.sira||50)).flatMap(kare);say+=k.length;
  return `<section data-g="${x}" id="g${i}"><h2 class="bolum">${x} <small style="font-weight:500;color:var(--muted)">${k.length}</small></h2><div class="df-galeri">${k.map(h=>{const id='k'+Object.keys(H).length;H[id]=h;h.link=`fit-uygulama.html${sorgu(h.orta)}#/${h.rota}`;return `<div class="tel-kutu"><div class="tel-ad">${h.ad}</div><div class="gl-kap"><div class="df-yer" id="${id}"></div><button type="button" class="gl-ac" data-tam="${id}" aria-label="${h.ad}, tam ekran aç"></button></div><button type="button" class="gl-yazi" data-tam="${id}"><i class="fa-solid fa-expand" aria-hidden="true"></i> Tam ekran</button></div>`;}).join('')}</div></section>`;}).join('');
const doldur=(y,h)=>{y.innerHTML=DF.telefon(h.orta?`data-orta="${h.orta}"`:'');const e=DF.git(y.firstElementChild,h.rota,{kok:1});if(h.sonra)h.sonra(e);};
const io=new IntersectionObserver(l=>l.forEach(x=>{const y=x.target;if(x.isIntersecting&&!y.dataset.c){y.dataset.c=1;const h=H[y.id];y.classList.remove('df-yer');y.inert=true;doldur(y,h);}}),{rootMargin:'600px'});
document.querySelectorAll('.df-yer').forEach(x=>io.observe(x));
const s=document.getElementById('suz');s.innerHTML=[`<button type="button" aria-pressed="true" data-s="">Tümü (${say})</button>`,...g.map(x=>`<button type="button" aria-pressed="false" data-s="${x}">${x}</button>`)].join('');
const suz=a=>{s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===a));el.querySelectorAll('section').forEach(x=>x.hidden=!!a&&x.dataset.g!==a);};
s.addEventListener('click',o=>{const b=o.target.closest('button');if(b)suz(b.dataset.s);});
/* Tam ekran: adres #tam-<sıra>, geri tuşu kapatır; ok tuşları ve düğmeler süzülmüş listede gezer */
const v=document.createElement('div');v.className='gl-tam';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Tam ekran önizleme');
const dg=(y,i,ad)=>`<button type="button" class="gl-${y}" data-y="${y}" aria-label="${ad}"><i class="fa-solid ${i}" aria-hidden="true"></i></button>`;
v.innerHTML=`<div class="gl-cubuk">${dg('once','fa-chevron-left','Önceki ekran')}<div class="gl-ad" aria-live="polite"><b></b><small></small></div><a class="gl-uyg">Uygulamada aç</a>${dg('sonra','fa-chevron-right','Sonraki ekran')}${dg('kapat','fa-xmark','Kapat')}</div><div class="gl-sahne"></div>`;
document.body.append(v);
const q=x=>v.querySelector(x),liste=()=>[...el.querySelectorAll('section:not([hidden]) .gl-ac')].map(b=>b.dataset.tam),arka=[...document.body.children].filter(x=>x!==v&&x.tagName!=='SCRIPT');
let simdi=null,buradan=false;
const boy=()=>{if(simdi)v.style.setProperty('--olcek',Math.min(1,(innerHeight-88)/866));};
const goster=id=>{const h=H[id];let l=liste();if(!l.includes(id)){suz('');l=liste();}const i=l.indexOf(id);simdi=id;v.hidden=false;document.documentElement.classList.add('gl-acik');arka.forEach(x=>x.inert=true);boy();
  q('.gl-ad b').textContent=h.ad;q('.gl-ad small').textContent=`${i+1} / ${l.length}`;q('.gl-uyg').href=h.link;q('.gl-once').disabled=i===0;q('.gl-sonra').disabled=i===l.length-1;doldur(q('.gl-sahne'),h);};
const gizle=()=>{if(!simdi)return;const b=el.querySelector(`.gl-ac[data-tam="${simdi}"]`);simdi=null;buradan=false;v.hidden=true;q('.gl-sahne').innerHTML='';document.documentElement.classList.remove('gl-acik');arka.forEach(x=>x.inert=false);b.closest('.tel-kutu').scrollIntoView({block:'center'});b.focus({preventScroll:true});};
const adres=()=>{const id='k'+(location.hash.match(/^#tam-(\d+)$/)||[])[1];if(H[id]){if(id!==simdi)goster(id);}else gizle();};
const kapa=()=>{if(buradan)history.back();else{history.replaceState(null,'',location.pathname+location.search);gizle();}};
const gez=y=>{const l=liste(),id=l[l.indexOf(simdi)+y];if(id){history.replaceState(null,'','#tam-'+id.slice(1));goster(id);}};
el.addEventListener('click',o=>{const b=o.target.closest('[data-tam]');if(!b)return;history.pushState(null,'','#tam-'+b.dataset.tam.slice(1));buradan=true;goster(b.dataset.tam);q('.gl-kapat').focus({preventScroll:true});});
v.addEventListener('click',o=>{const b=o.target.closest('[data-y]');if(b)({once:()=>gez(-1),sonra:()=>gez(1),kapat:kapa})[b.dataset.y]();else if(o.target===q('.gl-sahne'))kapa();});
addEventListener('keydown',o=>{if(!simdi||o.target.matches('input,textarea'))return;if(o.key==='Escape')kapa();else if(o.key==='ArrowRight')gez(1);else if(o.key==='ArrowLeft')gez(-1);});
addEventListener('popstate',adres);addEventListener('hashchange',adres);addEventListener('resize',boy);adres();
})();
