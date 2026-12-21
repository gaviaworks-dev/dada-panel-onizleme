/* DadaFit uygulaması · durum ekranları ve ortak hâller.
   Düzen Dada Diet'in 88-94 ve H01-H06 ekranlarından: 72 px tonlu simge, başlık, metin, ana ve ikincil düğme, altta bilgi kartları. */
(function(){
const {fa,bg,d,bas,satir,liste,ik,kf,yat,uc,btn,ikili,cipler,secenek,bilgi,cubuk,M,R,HR,SEANS,PROGRAM,BUGUN,UYE}=DF;
const G='Durum ekranları', EY=DF.EY, tabani=e=>e.rota.split('?')[0];

/* ───────── Durum sahnesi ─────────
   sahne({ik,bas,metin,dug:[…],bolum:[başlık,içerik],ek,kucuk}); kucuk: ortada duran boş ve giriş hâli */
const sahne=o=>`<div class="aa-ic dr-sahne ${o.kucuk?'kucuk':''} ${o.ustsuz?'ustsuz':''}"><span class="dr-rozet">${fa(o.ik)}</span>${o.kod?DF.etiket('Hata '+o.kod,'gri dr-kod'):''}<h2>${o.bas}</h2><p>${o.metin}</p>
  ${o.dug&&o.dug.length?`<div class="dr-dug">${o.dug.join('')}</div>`:''}${o.bolum?`<section>${bas(o.bolum[0])}${o.bolum[1]}</section>`:''}${o.ek||''}</div>`;
const TEKRAR=btn('dr-tekrar','Tekrar dene','ana','fa-rotate'), EVE=btn('kok:bugun','Bugün’e dön','','fa-house');
const git=(rota,i,b,s)=>d('git:'+rota,'df-bilgi dr-git',`${ik(i)}<span class="yazi"><b>${b}</b><small>${s}</small></span>${fa('fa-chevron-right')}`);
const CIHAZDA=bilgi('fa-mobile-screen','Kayıtların bu cihazda','Bağlantı düzelince eşitlenir.');
const HATA={
  baglanti:{ik:'fa-wifi',bas:'Bağlantı yok',metin:'İnternet bağlantını kontrol edip <b>tekrar dene</b>.',dug:[TEKRAR,EVE],bolum:['Kontrol edebileceklerin',bilgi('fa-wifi','Wi-Fi ya da mobil veri','Bağlantının açık olduğundan emin ol.')+bilgi('fa-plane','Uçak modu','Açıksa kapat.')+bilgi('fa-rotate-right','Yeniden dene','Bağlantı gelince ekran kaldığı yerden açılır.')]},
  genel:{ik:'fa-triangle-exclamation',bas:'Bir şeyler ters gitti',metin:'Beklenmedik bir hata oluştu. <b>Biraz sonra</b> tekrar dene.',dug:[TEKRAR,EVE],bolum:['Sorun sürerse',git('destek-yeni','fa-headset','Bize yaz','Ne yaparken olduğunu anlat, bakalım.')]},
  sunucu:{ik:'fa-server',kod:500,bas:'Sunucuya ulaşamadık',metin:'Sorun bizde. <b>Birkaç dakika sonra</b> tekrar dene.',dug:[TEKRAR,EVE],bolum:['Bu sırada',CIHAZDA]},
  zaman:{ik:'fa-hourglass-half',bas:'Yanıt gecikti',metin:'Sunucu zamanında yanıt vermedi. <b>Tekrar dene.</b>',dug:[TEKRAR,EVE],bolum:['Bu sırada',CIHAZDA]}};

/* ───────── İskeletler ─────────
   Kemikler sabit gri; tek bir ışık bütün düzenin üstünden soldan sağa akar. Hareket azaltmada ışık durur. */
const k=(w,h,c,st)=>`<i class="dr-k ${c||''}" style="width:${w};height:${h}px;${st||''}"></i>`;
const yaz=(...w)=>`<span class="yz">${w.map((x,i)=>k(x,i?12:14)).join('')}</span>`;
const kez=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cip3=`<div class="dr-sira">${k('92px',44)}${k('112px',44)}${k('84px',44)}</div>`, basK=k('46%',18,'','margin:28px 0 14px');
const satirK=(n,b)=>`<div class="dr-satirlar">${kez(n,()=>`<div>${k((b||56)+'px',b||56)}${yaz('72%','46%')}</div>`)}</div>`;
const ISK={
  ana:()=>`<div class="dr-hero">${k('62%',28,'w')}${k('44%',14,'w','margin-top:12px')}<div class="hl">${k('56px',38,'w')}<i class="dr-halka"></i>${k('56px',38,'w')}</div><div class="alt">${k('48%',14,'w')}${k('64%',22,'w')}${k('40%',14,'w')}</div></div>
    <div class="aa-ic">${k('100%',52)}<div class="dr-kutu" style="margin-top:16px">${k('38%',16)}<div class="dr-gun">${kez(7,()=>`<span>${k('22px',10)}${k('38px',38,'o')}</span>`)}</div></div>
    <div class="dr-iz2" style="margin-top:8px">${kez(4,()=>`<div class="dr-kutu">${k('70%',14)}${k('100%',8,'','margin-top:14px')}</div>`)}</div>${basK}<div class="dr-iz3">${kez(3,()=>k('100%',104,'r'))}</div>${basK}${k('100%',250,'r')}</div>`,
  liste:()=>`<div class="aa-ic">${k('100%',52)}<div style="height:12px"></div>${cip3}<div class="dr-kartlar">${kez(6,()=>`<div>${k('96px',96,'r')}${yaz('42%','92%','60%')}</div>`)}</div></div>`,
  satir:()=>`<div class="aa-ic">${k('40%',18)}${satirK(10)}</div>`,
  izgara:()=>`<div class="aa-ic">${cip3}<div class="dr-iz2 dr-iz2-k">${kez(6,()=>`<div>${k('100%',196,'r')}${k('80%',14,'','margin-top:10px')}${k('52%',12,'','margin-top:8px')}</div>`)}</div></div>`,
  detay:()=>`<div class="dr-kapak"></div><div class="aa-ic dr-kagit">${k('78%',26)}${k('54%',14,'','margin:12px 0 18px')}<div class="dr-iz3">${kez(3,()=>k('100%',64))}</div>${k('100%',52,'','margin-top:18px')}${basK}${kez(3,i=>k(i===2?'58%':'100%',12,'','margin-top:10px'))}${basK}${satirK(4)}</div>`,
  profil:()=>`<div class="aa-ic"><div class="dr-kisi">${k('72px',72)}${yaz('56%','74%')}</div><div class="dr-iz3">${kez(3,()=>k('100%',76,'r'))}</div>${k('100%',118,'r','margin-top:12px')}${basK}${satirK(7,44)}</div>`,
  form:()=>`<div class="aa-ic">${k('66%',26)}${k('88%',14,'','margin:12px 0 26px')}${kez(4,i=>`${k(i%2?'26%':'34%',13)}${k('100%',52,'','margin:8px 0 18px')}`)}${k('100%',52,'','margin-top:8px')}</div>`};
const iskelet=t=>`<div class="dr-isk" role="status" aria-label="Yükleniyor" aria-busy="true">${(ISK[t]||ISK.liste)()}</div>`;

/* ───────── Ortak hâller: her ekranda "?hal=" ile açılır ───────── */
const koyu=t=>t.tur==='sekme'?0:1, hal=(ad,f)=>DF.hal(ad,(t,p)=>({ic:f(t,p),koyu:koyu(t)}));
const BOS={ik:'fa-inbox',bas:'Burada henüz bir şey yok',metin:'Eklediklerin burada görünür.',dugme:['Bugün’e dön','bugun']};
const bosSahne=t=>{const o={...BOS,...(t.bos||{})},x=o.dugme;return sahne({kucuk:1,ik:o.ik,bas:o.bas,metin:o.metin,dug:x?[btn((x[1]==='bugun'?'kok:':'git:')+x[1],x[0],'ana')]:[]});};
hal('yukleniyor',t=>iskelet(t.iskelet));
hal('bos',bosSahne);
hal('hata',()=>sahne(HATA.sunucu));
hal('zaman',()=>sahne(HATA.zaman));
/* Giriş hâli ekrana göre konuşur (Diyet H05): tanim.giris ya da buradaki karşılığı; yoksa genel metin. */
const GIRIS={bugun:['fa-house','Bugün seni bekliyor','Planını, haftanı ve hazırlığını görmek için <b>giriş yap</b>.'],bildirimler:['fa-bell','Bildirimlerin','Antrenman ve arkadaş bildirimlerini görmek için <b>giriş yap</b>.'],ilerlemem:['fa-chart-line','İlerlemen','Ölçülerini ve haftalarını izlemek için <b>giriş yap</b>.'],programlarim:['fa-clipboard-list','Programların','Programına kaldığın yerden devam etmek için <b>giriş yap</b>.'],kaydettiklerim:['fa-bookmark','Kaydettiklerin','Kaydettiğin hareketleri ve programları görmek için <b>giriş yap</b>.']};
hal('giris',t=>{const [i,b,m]=t.giris||GIRIS[t.id]||['fa-lock','Önce giriş yap','Bu bölüm <b>hesabına bağlı</b>. Giriş yapınca kaldığın yerden açılır.'];
  return sahne({kucuk:1,ik:i,bas:b,metin:m,dug:[ikili(btn('git:kayit','Üye ol'),btn('git:giris','Giriş yap','ana')),...(t.id==='bugun'?[btn('kok:bugun-misafir','Üye olmadan bak','metin')]:[])]});});
hal('pro',()=>sahne({ik:'fa-lock',bas:'Dada Fit Pro ile açılır',metin:'Bu bölüm <b>Pro</b> üyelikte.',dug:[btn('git:pro','Pro’ya bak','ana','fa-bolt'),btn('geri','Şimdi değil')]}));

/* ───────── Yükleme davranışı ─────────
   200 ms'den kısa işte iskelet çıkmaz; çıkarsa en az 400 ms kalır. is: Promise. */
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
async function yukle(is,goster){let bitti=0,t0=0;const s=Promise.resolve(is).then(x=>{bitti=1;return x;});await Promise.race([s,bekle(200)]);
  if(!bitti){t0=Date.now();goster();}const x=await s;if(t0)await bekle(Math.max(0,400-(Date.now()-t0)));return x;}
/* Ekran üstte değilse (menü açıldıysa) iş, ekrana dönülünce tamamlanır. */
const bitince=(e,f)=>{if(!e.isConnected||e.matches('.gidiyor'))return;if(DF.ust1(e.tel)!==e){e._don=f;return;}f();};
DF.olay('don',e=>{const f=e._don;if(f){e._don=null;setTimeout(f,0);}});
const mesgul=(b,t)=>{const w=b.innerHTML;b.innerHTML=`${fa('fa-spinner','data-don')} ${t}`;b.classList.add('dr-mesgul');b.setAttribute('aria-busy','true');return ()=>{b.innerHTML=w;b.classList.remove('dr-mesgul');b.removeAttribute('aria-busy');};};
const hatSiz=e=>{if(navigator.onLine!==false)return false;DF.bildir(e,'Bağlantı hâlâ yok.',null,'hata');return true;};
/* Tekrar dene: ortak hâlde iskelet görünür, sonra ekranın kendisi açılır. Tek başına duran durum sayfasında önceki ekrana döner. */
EY['dr-tekrar']=async(e,b)=>{if(e._mes||hatSiz(e))return;
  if(DF.haller[e.hal]){e._mes=1;mesgul(b,'Deneniyor');const kay=e.querySelector('.aa-kay');await yukle(bekle(900),()=>{kay.scrollTop=0;kay.innerHTML=iskelet(e.tanim.iskelet);});
    bitince(e,()=>{const y=DF.git(e,tabani(e),{yerine:1});y.classList.remove('gir','gir-alt');y.classList.add('dr-belir');});return;}
  e._mes=1;const ac=mesgul(b,'Deneniyor');await bekle(900);ac();e._mes=0;bitince(e,()=>DF.geri(e));};

/* ───────── Çevrimdışı şeridi: üst çubuğun altında 32 px; altındaki her şey 32 px aşağı kayar ───────── */
const SERIT=32, seritHtml=(b,s,ust)=>`<div class="dr-cev" role="status" style="top:${ust}px">${fa('fa-wifi')}<b>${b}</b>${s?`<span>${s}</span>`:''}</div>`;
function seritTak(e,kalici,b,s){if(e.querySelector(':scope>.dr-cev'))return;const ub=e.querySelector(':scope>.aa-ust'),H=e.clientHeight;
  /* Üste bağlı katmanlar iner, alta bağlı olanlar (alt çubuk, düğme) yerinde kalır: ekran bir an uzatılıp kimin oynadığına bakılır. */
  const l=[...e.children].filter(x=>!x.matches('.durum,.ev,.altnav,.aa-ust,.df-altcubuk,.aa-bildir,.aa-perde,.aa-pen,.df-sor')&&getComputedStyle(x).display!=='none').map(x=>({x,y:x.offsetTop,h:x.offsetHeight}));
  const st=e.style.height;e.style.height=H+40+'px';l.forEach(o=>{o.alta=o.x.offsetTop!==o.y;o.dolu=o.x.offsetHeight!==o.h;});e.style.height=st;
  l.forEach(({x,y,alta,dolu})=>{if(alta)return;const p=getComputedStyle(x).position;x._dr=x.getAttribute('style')||'';if(p==='static'||p==='relative'){x.style.position='relative';x.style.top=SERIT+'px';return;}x.style.top=y+SERIT+'px';if(dolu){x.style.height='auto';x.style.bottom=0;}});
  e.classList.add('dr-cevrimdisi');e.insertAdjacentHTML('beforeend',seritHtml(b||'Çevrimdışısın',s===undefined?'Son eşitleme '+BUGUN.saat:s,ub?ub.offsetTop+ub.offsetHeight:0));
  const c=e.querySelector(':scope>.dr-cev');if(!ub){c.classList.add('ustsuz');}if(!kalici)c.dataset.canli=1;}
function seritCoz(e){const c=e.querySelector(':scope>.dr-cev[data-canli]');if(!c)return;c.remove();e.classList.remove('dr-cevrimdisi');[...e.children].forEach(x=>{if(x._dr!==undefined){x.setAttribute('style',x._dr);delete x._dr;}});}
const SERITSIZ=['baglanti-yok','ilk-yukleme','acilis','karsilama','menu','menu-misafir'], cekmece=e=>/^menu/.test(e.tanim.id);
DF.olay('ciz',(e,h)=>{if(h==='giris'){const z=e.querySelector('.aa-ust .say');if(z){z.parentNode.setAttribute('aria-label','Bildirimler');z.remove();}} /* misafirin bildirimi yok */
  if(h==='cevrimdisi'){if(!cekmece(e))seritTak(e,1);}else if(navigator.onLine===false&&e.tel.hasAttribute('data-ana')&&!SERITSIZ.includes(e.tanim.id))seritTak(e);
  if(e.tel.hasAttribute('data-ana')&&e.tanim.iskelet&&(!h||h==='cevrimdisi'))cekYenile(e);});
const canli=f=>document.querySelectorAll('.tel[data-ana]').forEach(t=>f([...t.querySelectorAll('.df-ekran:not(.gidiyor)')],DF.ust1(t)));
addEventListener('offline',()=>canli(l=>l.forEach(e=>{if(!SERITSIZ.includes(e.tanim.id))seritTak(e);})));
addEventListener('online',()=>canli((l,u)=>{l.forEach(seritCoz);if(!u)return;DF.bildir(u,'Bağlantı geldi',null,'tamam');const b=u.tanim.id==='baglanti-yok'&&u.querySelector('[data-e="dr-tekrar"]');if(b)b.click();}));

/* ───────── Çekip yenileme: gösterge üst çubuğun altından iner; içerik yerinde kalır ───────── */
const gosterge=(e,ust)=>{let g=e.querySelector('.dr-cek');if(!g){e.insertAdjacentHTML('beforeend',`<div class="dr-cek" aria-hidden="true">${fa('fa-arrow-rotate-right')}</div>`);g=e.querySelector('.dr-cek');}g.style.top=ust+'px';return g;};
const cek=(g,y)=>{g.style.transform=`translate(-50%,${y-56}px)`;g.style.opacity=Math.min(1,y/40);g.firstElementChild.style.transform=`rotate(${y*4}deg)`;};
async function yenile(g,is){g.classList.add('gec');cek(g,64);g.firstElementChild.style.transform='';g.firstElementChild.className='fa-solid fa-arrow-rotate-right don';await (is||bekle(900));
  g.firstElementChild.className='fa-solid fa-check';await bekle(450);cek(g,0);await bekle(220);g.classList.remove('gec');g.firstElementChild.className='fa-solid fa-arrow-rotate-right';}
function cekYenile(e){const kay=e.querySelector('.aa-kay');if(!kay)return;let x0,y0=null,y=0,g=null,mes=0;
  const bas0=o=>{const h=o.target;y0=null;if(mes||kay.scrollTop>0||o.touches.length>1||h.closest('input,textarea,select,[data-surukle]'))return;x0=o.touches[0].clientX;y0=o.touches[0].clientY;y=0;};
  const git0=o=>{if(y0===null)return;const dx=o.touches[0].clientX-x0,dy=o.touches[0].clientY-y0;if(!g&&(Math.abs(dx)>Math.abs(dy)||dy<0)){if(Math.abs(dx)+Math.abs(dy)>8)y0=null;return;}if(kay.scrollTop>0){y0=null;if(g)cek(g,0);g=null;return;}
    if(dy<10&&!g)return;if(!g){const u=e.querySelector(':scope>.dr-cev')||e.querySelector(':scope>.aa-ust');g=gosterge(e,u?u.offsetTop+u.offsetHeight:47);}y=Math.min(84,Math.max(0,dy)*.5);cek(g,y);};
  const son=async()=>{if(!g){y0=null;return;}const z=g;g=null;y0=null;if(y<56){z.classList.add('gec');cek(z,0);setTimeout(()=>z.remove(),220);return;}
    if(navigator.onLine===false){z.remove();DF.bildir(e,'Bağlantı yok. Kayıtların bu cihazda.',null,'hata');return;}mes=1;await yenile(z);z.remove();mes=0;};
  kay.addEventListener('touchstart',bas0,{passive:true});kay.addEventListener('touchmove',git0,{passive:true});kay.addEventListener('touchend',son);kay.addEventListener('touchcancel',son);}

/* ═════════ Hata sayfaları ═════════
   Galeride ve dizinde ayırt edici ad, üst çubukta kısa ad görünür. */
const adli=(ad,o)=>({ad,ic:sahne(o)});
DF.ekran('bulunamadi',{ad:'Sayfa bulunamadı (404)',grup:G,sira:1,ciz:()=>adli('Sayfa',{ik:'fa-magnifying-glass',bas:'Bu sayfa burada değil',metin:'Bağlantı eskimiş olabilir. <b>Bugün’e dönüp</b> oradan devam edebilirsin.',dug:[btn('kok:bugun','Bugün’e dön','ana','fa-house')],
  bolum:['Ya da buradan devam et',git('arama','fa-magnifying-glass','Ara','Hareket, program, salon ya da antrenör')+git('egzersizler','fa-person-running','Egzersizler','Kasına ve ekipmanına göre')+git('programlarim','fa-clipboard-list','Programlarım',PROGRAM)]})});
DF.ekran('gecersiz-istek',{ad:'Geçersiz istek (400)',grup:G,sira:1.5,ciz:()=>adli('Hata',{ik:'fa-link-slash',kod:400,bas:'Bu istek tamamlanamadı',metin:'Bağlantı eksik ya da bozuk açılmış olabilir. <b>Geri dönüp</b> yeniden dene.',dug:[btn('geri','Geri dön','ana','fa-arrow-left'),EVE],
  bolum:['Kontrol edebileceklerin',bilgi('fa-link','Bağlantının tamamı','Kopyalamak yerine mesajdaki bağlantıya dokunarak aç.')+git('guncelle-istege-bagli','fa-circle-up','Uygulamanın sürümü','Eskiyse güncelle, sonra yeniden dene.')+git('destek-yeni','fa-headset','Bize yaz','Yine olursa ne açtığını anlat, bakalım.')]})});
DF.ekran('baglanti-yok',{ad:'Bağlantı yok',grup:G,sira:2,ciz(){const s=[['Program','fa-clipboard-list','2.','hafta'],['Su','fa-glass-water',BUGUN.su[0]+' / '+BUGUN.su[1],'bardak'],['Seri','fa-fire',UYE.seri,'gün'],['Antrenman','fa-dumbbell',BUGUN.hafta[0]+' / '+BUGUN.hafta[1],'bu hafta']];
    return adli('Bağlantı',{...HATA.baglanti,ek:`<section>${bas('Bu cihazda kayıtlı')}${yat(s.map(x=>`<div class="dr-olcu"><span>${x[0]}${ik(x[1])}</span><b>${x[2]} <small>${x[3]}</small></b></div>`).join(''))}</section>`});},
  kur:e=>seritTak(e,1,'Bağlantı yok, kayıtların bu cihazda','')});
DF.ekran('hata',{ad:'Genel hata',grup:G,sira:3,ciz:()=>adli('Hata',HATA.genel)});
DF.ekran('sunucu-hatasi',{ad:'Sunucu hatası (500)',grup:G,sira:4,ciz:()=>adli('Hata',HATA.sunucu)});
DF.ekran('zaman-asimi',{ad:'Yanıt gecikti',grup:G,sira:5,ciz:()=>adli('Bağlantı',HATA.zaman)});

/* ═════════ Hesap ve erişim (üst çubuk yok) ═════════ */
const tam=o=>sahne({...o,ustsuz:1}), YARDIM=btn('git:destek','Yardım al','','fa-circle-question');
DF.ekran('yetki-yok',{ad:'Erişim yok (403)',grup:G,sira:6,tur:'tam',ust:false,ciz:()=>tam({ik:'fa-user-lock',kod:403,bas:'Bu bölüm sana kapalı',metin:'Bu içerik <b>açık olan hesabına</b> tanımlı değil. Yanlış hesapla girmiş olabilirsin.',dug:[btn('kok:bugun','Bugün’e dön','ana','fa-house'),YARDIM],
  bolum:['Olası sebepler',bilgi('fa-user','Farklı bir hesap','Doğru hesapla giriş yaptığında bu bölüm açılır.')+bilgi('fa-link','Başkasının bağlantısı','Bağlantı sana başka bir hesaptan gönderilmiş olabilir.')]})});
const BASKA={dogrula:['E-posta doğrulama bağlantısını açtın ama şu an <b>farklı bir hesapla</b> giriş yapmış durumdasın. Doğrulama bu yüzden tamamlanmadı.','Çıkıştan sonra <b>bağlantının sayfası</b> açılır.','eposta-dogrula'],
  sifre:['Şifre sıfırlama bağlantısını açtın ama şu an <b>farklı bir hesapla</b> giriş yapmış durumdasın. Yeni şifre ekranı bu yüzden açılmadı.','Çıkıştan sonra <b>bağlantının sayfası</b> açılır.','sifre-yeni'],
  sil:['Hesap silme onay bağlantısını açtın ama şu an <b>farklı bir hesapla</b> giriş yapmış durumdasın. Açık olan hesabında hiçbir şey değişmedi.','Çıkıştan sonra bağlantıyı <b>doğru hesapla</b> yeniden açabilirsin.','giris']};
const baska=p=>BASKA[p]||BASKA.dogrula;
DF.ekran('baska-hesap',{ad:'Başka hesap',grup:G,sira:7,tur:'tam',ust:false,ciz:p=>tam({ik:'fa-right-left',bas:'Bu bağlantı başka bir hesaba ait',metin:baska(p)[0],dug:[btn('dr-cikis','Çıkış yap ve devam et','ana','fa-right-from-bracket'),btn('kok:bugun','Bu hesapta kal','','fa-house')],
    bolum:['Hesaplar',bilgi('fa-user','Şu an açık olan hesap',UYE.eposta)+bilgi('fa-envelope','Bağlantının ait olduğu hesap','E-postandaki hesap')]}),
  haller:[{ad:'Başka hesap, şifre bağlantısı',p:'sifre'},{ad:'Başka hesap, hesap silme',p:'sil'}],
  ey:{'dr-cikis':e=>DF.sor(e,{bas:'Çıkış yapılsın mı?',metin:baska(e.p)[1],evet:'Çıkış yap',yikici:1,tamam:()=>DF.git(e,baska(e.p)[2],{yerine:1})})}});
DF.ekran('oturum-doldu',{ad:'Oturum doldu',grup:G,sira:8,tur:'tam',ust:false,ciz:()=>tam({ik:'fa-hourglass-end',bas:'Oturumun sona erdi',metin:'Güvenliğin için oturumunu kapattık. <b>Tekrar giriş yap</b>, kaldığın yerden devam et.',dug:[btn('git:giris','Tekrar giriş yap','ana','fa-right-to-bracket'),YARDIM],
  bolum:['Kayıtların duruyor',bilgi('fa-mobile-screen','Kayıtların bu cihazda','Oturumun kapanması bu cihazdaki kayıtlarını silmez.')+bilgi('fa-right-to-bracket','Aynı hesapla gir','Aynı e-postayla giriş yaptığında kayıtlarına ulaşırsın.')]})});

/* ═════════ Bakım ve güncelleme (üst çubuk yok) ═════════ */
DF.ekran('bakim',{ad:'Bakım',grup:G,sira:9,tur:'tam',ust:false,ciz:p=>tam({ik:'fa-screwdriver-wrench',bas:'Kısa bir bakımdayız',metin:`Dada Fit’i iyileştiriyoruz. ${p==='sure-yok'?'<b>Dönüş saati henüz belli değil.</b>':'<b>Tahmini dönüş 18.00.</b>'}`,dug:[TEKRAR],bolum:['Bu sırada',bilgi('fa-mobile-screen','Kayıtların bu cihazda','Bakım bitince eşitlenir.')]}),
  haller:[{ad:'Bakım, dönüş saati belli değil',p:'sure-yok'}]});
const MAGAZA=btn('bildir:Mağaza sayfası açılıyor','Mağazada güncelle','ana','fa-arrow-up-right-from-square');
const GUNCEL=['Bilmen gerekenler',bilgi('fa-shield-halved','Kayıtların korunur','Güncelleme bu cihazdaki kayıtlarını silmez.')+bilgi('fa-user','Oturumun açık kalır','Güncellemeden sonra kaldığın yerden devam edersin.')];
DF.ekran('guncelle',{ad:'Güncelleme, zorunlu',grup:G,sira:10,tur:'tam',ust:false,ciz:()=>tam({ik:'fa-circle-up',bas:'Güncellemen gerekiyor',metin:'Kullandığın sürüm artık desteklenmiyor. Devam etmek için <b>Dada Fit’i güncelle</b>.',dug:[MAGAZA],bolum:GUNCEL})});
DF.ekran('guncelle-istege-bagli',{ad:'Güncelleme, isteğe bağlı',grup:G,sira:11,tur:'tam',ust:false,ciz:()=>tam({ik:'fa-circle-up',bas:'Yeni sürüm hazır',metin:'Dada Fit’in yeni sürümünü yükleyebilirsin. <b>Şimdi değil</b> dersen bu sürümle devam edersin.',dug:[MAGAZA,btn('geri','Şimdi değil')],bolum:GUNCEL})});

/* ═════════ İzin reddedildi: üstte vizör, altta adımlar (Diyet 60a, 21e) ═════════ */
const YALNIZ='“Yalnızca uygulama kullanılırken izin ver” seç.';
const IZIN={
  kamera:{ad:'Kamera',ik:'fa-camera',r:R.squat,bas:'Kamera izni kapalı',metin:'Form Koçu ve dönüşüm fotoğrafın için <b>kamera izni</b> gerekir. Fotoğrafını <b>galeriden</b> de seçebilirsin.',yol:'Kamera iznini açmak için',ios:[['Dada Fit’i bul','Listede aşağı kaydır, Dada Fit’e dokun.'],['Kamera’yı aç','Anahtarı aç, uygulamaya dön.']],and:['İzinler › Kamera',YALNIZ]},
  konum:{ad:'Konum',ik:'fa-location-dot',r:R.yol,bas:'Konum izni kapalı',metin:'Salonları ve rotaları yakınlığa göre sıralamak için <b>konum izni</b> gerekir. <b>Şehir ve semt</b> seçerek de bakabilirsin.',yol:'Konum iznini açmak için',ios:[['Dada Fit’i bul','Listede aşağı kaydır, Dada Fit’e dokun.'],['Konum › Uygulamayı Kullanırken','Seç, uygulamaya dön.']],and:['İzinler › Konum',YALNIZ],diger:['Salonlara bak','salonlar','fa-dumbbell']},
  bildirim:{ad:'Bildirim',ik:'fa-bell',r:R.esneme,bas:'Bildirim izni kapalı',metin:'Antrenman saatini hatırlatmak için <b>bildirim izni</b> gerekir. Planın <b>Bugün</b> ekranında yine durur.',yol:'Bildirimleri açmak için',ios:[['Bildirimler › Dada Fit','Bildirimler listesinde Dada Fit’i bul.'],['Bildirimlere İzin Ver’i aç','Anahtarı aç, uygulamaya dön.']],and:['Bildirimler’i aç','Dada Fit bildirimleri anahtarını aç.']},
  saglik:{ad:'Sağlık verisi',ik:'fa-heart',r:R.yuruyus,bas:'Sağlık verisi izni kapalı',metin:'Adımının ve uykunun gelmesi için <b>sağlık verisi izni</b> gerekir. Kilonu ve ölçülerini <b>elle</b> kaydedebilirsin.',yol:'Sağlık iznini açmak için',ios:[['Gizlilik ve Güvenlik › Sağlık','Sağlık verine erişen uygulamalar listelenir.'],['Dada Fit › Tümünü Aç','Ya da türleri tek tek aç, uygulamaya dön.']],and:['Tümüne izin ver','Ya da türleri tek tek aç, uygulamaya dön.'],and1:['Health Connect’i aç','Ayarlar’dan ya da uygulama listesinden.'],and2:['Uygulama izinleri › Dada Fit','İzin verilen uygulamalar arasında bul.'],diger:['Elle ekle','olcum-ekle','fa-pen']},
  hareket:{ad:'Hareket',ik:'fa-person-walking',r:R.kosu,bas:'Hareket izni kapalı',metin:'Adımını telefonun sayabilmesi için <b>hareket izni</b> gerekir. Adımın bağlı bir <b>sağlık uygulamasından</b> da gelebilir.',yol:'Hareket iznini açmak için',ios:[['Gizlilik ve Güvenlik › Hareket ve Fitness','Bölümü aç, uygulamalar listelenir.'],['Dada Fit’i aç','Anahtarı aç, uygulamaya dön.']],and:['İzinler › Fiziksel aktivite','“İzin ver” seç, uygulamaya dön.'],diger:['Bağlı uygulamalar','bagli-uygulamalar','fa-link']},
  rehber:{ad:'Rehber',ik:'fa-address-book',r:R.ikili,bas:'Rehber izni kapalı',metin:'Rehberindeki arkadaşlarını bulmak için <b>rehber izni</b> gerekir. Arkadaşını <b>adıyla</b> da arayabilirsin.',yol:'Rehber iznini açmak için',ios:[['Dada Fit’i bul','Listede aşağı kaydır, Dada Fit’e dokun.'],['Kişiler’i aç','Anahtarı aç, uygulamaya dön.']],and:['İzinler › Kişiler','“İzin ver” seç, uygulamaya dön.'],diger:['Adıyla ara','arkadas-ekle','fa-magnifying-glass']},
  foto:{ad:'Fotoğraflar',ik:'fa-images',r:R.omuz,bas:'Fotoğraf izni kapalı',metin:'Galerinden fotoğraf seçmek için <b>fotoğraf izni</b> gerekir. İstersen yalnız <b>seçtiğin fotoğraflara</b> izin ver.',yol:'Fotoğraf iznini açmak için',ios:[['Dada Fit’i bul','Listede aşağı kaydır, Dada Fit’e dokun.'],['Fotoğraflar','“Sınırlı Erişim” ya da “Tam Erişim” seç.']],and:['İzinler › Fotoğraf ve videolar','“Sınırlı erişime izin ver” ya da “Tümüne izin ver” seç.']}};
const adim=l=>l.map((x,i)=>`<div class="df-bilgi"><span class="aa-ik dr-no">${i+1}</span><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span></div>`).join('');
DF.ekran('izin-red',{ad:'İzin kapalı: kamera',grup:G,sira:12,tur:'tam',ust:false,koyu:1,ornek:'kamera',
  ciz(p){const [t,s]=(p||'').split('-'),x=IZIN[t]||IZIN.kamera,and=s?s==='android':/Android/.test(navigator.userAgent),a1=['Ayarlar’ı aç','Telefonunun Ayarlar uygulaması.'];
    return {ad:x.bas,ic:`<div class="dr-vizor"><div class="cer"><span class="f" style="${bg(x.r)}"></span><i></i><i></i><i></i><i></i><span class="ist">${fa(x.ik)}</span></div></div>
      <div class="aa-ic dr-sahne dr-kagit"><h2>${x.bas}</h2><p>${x.metin}</p><div class="dr-dug">${btn('bildir:Telefonunun ayarları açılıyor','Ayarları aç','ana','fa-gear')}${x.diger?btn('git:'+x.diger[1],x.diger[0],'',x.diger[2]):''}${btn('geri','Şimdi değil',x.diger?'metin':'')}</div>
      <section>${bas(x.yol)}${adim(and?[x.and1||a1,x.and2||['Uygulamalar › Dada Fit','Uygulama listesinde bul.'],x.and]:[a1,...x.ios])}</section></div>`};},
  haller:[...Object.keys(IZIN).slice(1).map(p=>({ad:'İzin kapalı: '+IZIN[p].ad.toLocaleLowerCase('tr'),p})),{ad:'İzin kapalı: kamera, Android',p:'kamera-android'}]});

/* ═════════ Ödeme ═════════ */
const ODE={ret:{ik:'fa-credit-card',bas:'Ödemen tamamlanmadı',metin:'Bankan bu işlemi <b>onaylamadı</b>. Kartını kontrol edip tekrar dene.',dug:[btn('dr-ode','Tekrar dene','ana','fa-rotate'),btn('geri','Vazgeç')],bolum:['Kontrol edebileceklerin',bilgi('fa-credit-card','Kart bilgileri','Numara, son kullanma tarihi ve güvenlik kodu.')+bilgi('fa-globe','İnternet alışverişi','Kartında kapalı olabilir, bankandan aç.')+bilgi('fa-wallet','Limit','Kartının kullanılabilir limitine bak.')]},
  belirsiz:{ik:'fa-hourglass-half',bas:'Ödemenin sonucu belli değil',metin:'Bağlantı ödeme sırasında koptu. <b>Yeniden ödemeden önce</b> Ödemelerim’e bak.',dug:[btn('git:odemelerim','Ödemelerimi aç','ana','fa-receipt'),btn('git:destek','Yardım al','','fa-circle-question')],bolum:['Bilmen gerekenler',bilgi('fa-clock','Sonuç geç gelebilir','Ödemen geçtiyse kaydı Ödemelerim’de görünür.')]},
  dogrulama:{ik:'fa-shield-halved',bas:'Doğrulama tamamlanmadı',metin:'Bankanın gönderdiği kod <b>zamanında girilmedi</b>. Tekrar denersen yeni kod gelir.',dug:[btn('dr-ode','Tekrar dene','ana','fa-rotate'),btn('geri','Vazgeç')],bolum:['Kontrol edebileceklerin',bilgi('fa-mobile-screen','Telefon numaran','Kod, bankanda kayıtlı numaraya gelir.')+bilgi('fa-building-columns','Banka uygulaması','Onay bildirimi orada bekliyor olabilir.')]}};
DF.ekran('odeme-hatasi',{ad:'Ödeme, kart onaylanmadı',grup:G,sira:13,ciz:p=>adli('Ödeme',ODE[p]||ODE.ret),haller:[{ad:'Ödeme, sonuç belli değil',p:'belirsiz'},{ad:'Ödeme, doğrulama süresi doldu',p:'dogrulama'}],
  ey:{'dr-ode':async(e,b)=>{if(e._mes||hatSiz(e))return;e._mes=1;const ac=mesgul(b,'Ödeme açılıyor');await bekle(700);ac();e._mes=0;bitince(e,()=>DF.git(e,'odeme',{yerine:1}));}}});

/* ═════════ Uygulama açılırken: logo ekranından sonra veriler gelene kadar ═════════ */
const ADIM=[['Programın',PROGRAM],['Bugünkü antrenmanın',DF.B.siradaki],['Ölçülerin','Kilo ve vücut ölçüleri']];
const adimIc=n=>`${cubuk([12,42,74,100][n])}<div class="aa-liste">${ADIM.map((x,i)=>`<div class="aa-satir ${i<n?'bitti':i===n?'simdi':''}"><span class="yazi"><b>${x[0]}</b><small>${x[1]}</small></span>${i<n?fa('fa-circle-check'):i===n?fa('fa-spinner','data-don'):''}</div>`).join('')}</div>`;
DF.ekran('ilk-yukleme',{ad:'Uygulama açılırken',grup:G,sira:14,tur:'tam',ust:false,
  ciz:p=>`<div class="aa-ic dr-acilis"><span class="wm" style="height:34px;width:${Math.round(34*M.oran)}px" role="img" aria-label="Dada Fit"></span>${p==='yavas'?`<h2>Beklenenden uzun sürdü</h2><p>Bağlantın yavaş olabilir. Bekleyebilir ya da <b>tekrar deneyebilirsin</b>.</p><div class="dr-dug">${btn('yerine:ilk-yukleme','Tekrar dene','ana','fa-rotate')}</div>`:`<h2>Günün hazırlanıyor</h2><div data-adim role="status">${adimIc(1)}</div>`}</div>`,
  /* Galeride ikinci adımda durur; uygulamada tamamlanıp Bugün'e geçer. */
  async kur(e,p){if(p==='yavas'||!e.tel.hasAttribute('data-ana'))return;const a=e.querySelector('[data-adim]');for(let n=1;n<4;n++){a.innerHTML=adimIc(n);await bekle(n===3?500:750);}bitince(e,()=>DF.git(e,'bugun',{kok:1}));},
  haller:[{ad:'Uygulama açılırken, uzun sürdü',p:'yavas'}]});

/* ═════════ Durum hâlleri dizini (Diyet 94) ═════════ */
const HALLER=[['','Normal','Ekranı olduğu gibi açar.'],['yukleniyor','Yükleniyor','Veri gelene kadar ekranın gri taslağı görünür.'],['bos','Boş','Ekranda henüz kayıt yokken.'],['hata','Hata','Sunucu yanıt vermediğinde.'],['zaman','Yanıt gecikti','Yanıt zamanında gelmediğinde.'],['cevrimdisi','Çevrimdışı','Ekran kalır, üstte şerit görünür.'],['giris','Giriş gerekli','Misafir açtığında.'],['pro','Pro','Pro üyelik gerektiğinde.']];
const ekranlar=()=>{const g={};Object.values(DF.ekranlar).filter(t=>t.grup!==G).forEach(t=>(g[t.grup]=g[t.grup]||[]).push(t));Object.values(g).forEach(l=>l.sort((a,b)=>(a.sira||50)-(b.sira||50)));return Object.entries(g);};
/* Durum ekranlarının kendisi ve her hâli ayrı satır: [bölüm, ekranlar] */
const BOLUM=[['Hata',['bulunamadi','gecersiz-istek','yetki-yok','sunucu-hatasi','hata','baglanti-yok','zaman-asimi','odeme-hatasi']],['Hesap',['oturum-doldu','baska-hesap']],['Bakım ve güncelleme',['bakim','guncelle','guncelle-istege-bagli']],['İzin kapalı',['izin-red']],['Yükleniyor',['ilk-yukleme','iskeletler']],['Boş hâller, uyarılar, hareketler',['bos-haller','uyarilar','hareketler-animasyon']]];
const rotasi=(t,n)=>{const h=n?t.haller[n-1]:{p:t.ornek};return t.id+(h.p!==undefined?'/'+h.p:'')+(h.hal?'?hal='+h.hal:'');};
const ORTAK=[['yukleniyor','bugun'],['yukleniyor','egzersizler'],['bos','programlarim'],['hata','bugun'],['zaman','antrenorler'],['cevrimdisi','bugun'],['giris','bugun'],['giris','bildirimler'],['giris','ilerlemem'],['giris','programlarim'],['giris','kaydettiklerim'],['pro','ilerlemem']];
const durumListe=()=>BOLUM.map(([b,l])=>`<section>${bas(b)}${liste(l.flatMap(id=>{const t=DF.ekranlar[id];return [t.ad,...(t.haller||[]).map(h=>h.ad)].map((ad,n)=>satir(`dr-durum:${id}:${n}`,'',ad,'#/'+rotasi(t,n)));}))}</section>`).join('')
  +`<section>${bas('Ortak hâller')}${liste(ORTAK.filter(x=>DF.ekranlar[x[1]]).map(([h,r])=>satir(`git:${r}?hal=${h}`,'',`${HALLER.find(x=>x[0]===h)[1]}: ${DF.ekranlar[r].ad}`,`#/${r}?hal=${h}`)))}</section>`;
const ekranListe=()=>`<h3 class="bas">Hâl seç</h3><div class="dr-ust12">${cipler('dr-hal',HALLER.map(x=>x.slice(0,2)),'')}</div><p class="df-p dr-acik" data-acik>${HALLER[0][2]}</p>
    ${DF.girdi({ad:'ara',etiket:'Ekran seç',ik:'fa-magnifying-glass',ipucu:'Ekran adı yaz',ek:'autocomplete="off" enterkeyhint="search"'})}${ekranlar().map(([g,l])=>`<section data-g>${bas(g)}${liste(l.map(t=>satir('dr-ac:'+t.id+(t.ornek?'/'+t.ornek:''),'',t.ad,'#/'+t.id)))}</section>`).join('')}<div class="dr-mini" data-yok hidden>${fa('fa-magnifying-glass')}<span>Bu adla ekran yok.</span></div>`;
DF.ekran('durumlar',{ad:'Durum hâlleri',grup:G,sira:15,
  ciz:p=>`<div class="aa-ic">${DF.seg('dr-sek',[['durum','Durum ekranları'],['ekran','Ekranda dene']],p==='ekran'?p:'durum')}<div data-sek="durum" ${p==='ekran'?'hidden':''}>${durumListe()}</div><div data-sek="ekran" ${p==='ekran'?'':'hidden'}>${ekranListe()}</div></div>`,
  kur(e){e.querySelector('input').addEventListener('input',o=>{const q=o.target.value.trim().toLocaleLowerCase('tr');let n=0;e.querySelectorAll('[data-g]').forEach(s=>{let v=0;s.querySelectorAll('.aa-satir').forEach(x=>{const y=DF.duzMetin(x.textContent).toLocaleLowerCase('tr').includes(q);x.hidden=!y;v+=y;});s.hidden=!v;n+=v;});e.querySelector('[data-yok]').hidden=!!n;});},
  haller:[{ad:'Durum hâlleri, ekranda dene',p:'ekran'}],
  ey:{'dr-sek':(e,b,a)=>{DF.tek(b);e.querySelectorAll('[data-sek]').forEach(x=>x.hidden=x.dataset.sek!==a);e.querySelector('.aa-kay').scrollTop=0;},
    'dr-durum':(e,b,a)=>{const [id,n]=a.split(':'),t=DF.ekranlar[id],y=DF.git(e,rotasi(t,+n)),h=+n&&t.haller[n-1];if(h&&h.sonra)h.sonra(y);},
    'dr-hal':(e,b,a)=>{DF.tek(b);e.dataset.hal=a;e.querySelector('[data-acik]').textContent=HALLER.find(x=>x[0]===a)[2];b.scrollIntoView({block:'nearest',inline:'center',behavior:DF.hareket()?'smooth':'auto'});},
    'dr-ac':(e,b,a)=>DF.git(e,a+(e.dataset.hal?'?hal='+e.dataset.hal:''))}});

/* ═════════ Yükleniyor düzenleri ═════════ */
const TUR=[['ana','Ana sayfa'],['liste','Fotoğraflı liste'],['satir','Satırlar'],['izgara','Izgara'],['detay','Detay'],['profil','Profil'],['form','Form']];
DF.ekran('iskeletler',{ad:'Yükleniyor düzenleri',grup:G,sira:16,ornek:'ana',ciz:p=>`<div class="dr-ustcip">${cipler('dr-tur',TUR,ISK[p]?p:'ana')}</div><div data-isk>${iskelet(ISK[p]?p:'ana')}</div>`,
  kur:e=>{const c=e.querySelector('.cip.on'),s=c.parentNode;s.scrollLeft=c.offsetLeft-16;},
  haller:TUR.slice(1).map(x=>({ad:'Yükleniyor: '+x[1].toLocaleLowerCase('tr'),p:x[0]})),
  ey:{'dr-tur':(e,b,a)=>{DF.tek(b);e.querySelector('[data-isk]').innerHTML=iskelet(a);e.querySelector('.aa-kay').scrollTop=0;}}});

/* ═════════ Boş hâller ═════════ */
const mini=(i,t,b)=>`<div class="dr-mini">${fa(i)}<span>${t}</span>${b||''}</div>`;
const orneksatir=()=>liste(SEANS.slice(0,3).map(h=>satir('git:egzersiz/'+h[0],kf(HR[h[0]]||R.gym),h[1],`${h[2]} · ${h[3]}`)));
DF.ekran('bos-haller',{ad:'Boş hâller',grup:G,sira:17,
  ciz(){const l=Object.values(DF.ekranlar).filter(t=>t.bos);return `<div class="aa-ic"><h3 class="bas">Bölüm içinde</h3><div class="dr-ust12">${mini('fa-ruler','Henüz <b>ölçüm</b> yok.',d('git:olcum-ekle','','Ekle'))}${mini('fa-user-group','Bugün <b>antrenman yapan</b> arkadaşın yok.')}
      <div data-suz>${mini('fa-filter','Bu <b>filtreye</b> uyan hareket yok.',d('dr-temizle','','Temizle'))}</div></div>
      ${bas('Ekranın tamamında')}${l.length?liste(l.map(t=>satir('git:'+t.id+(t.ornek?'/'+t.ornek:'')+'?hal=bos',ik(t.bos.ik),t.bos.bas,t.ad))):''}</div>`;},
  haller:[{ad:'Boş hâl, ekranın tamamı',sonra:e=>{e.querySelector('.aa-kay').innerHTML=bosSahne(DF.ekranlar.bugun);}}],
  ey:{'dr-temizle':e=>{e.querySelector('[data-suz]').innerHTML=orneksatir();DF.bildir(e,'Filtre kalktı.');}}});

/* ═════════ Uyarılar: bildirim, soru kutusu, alttan panel ═════════ */
const bant=(c,i,b,s)=>`<div class="dr-bant ${c}">${fa(i)}<span><b>${b}</b>${s}</span></div>`;
const tekSec=(ad,l,on)=>l.map((x,i)=>secenek('dr-sec:'+ad,x[0],x[1],i===on)).join('');
const UY={
  tamam:['Bildirim','fa-circle-check','Kaydedildi','İş tamamlandı',e=>DF.bildir(e,'Kaydedildi',null,'tamam')],
  geri:['Bildirim','fa-trash','Kayıt silindi','Geri alma düğmesiyle',e=>DF.bildir(e,'Kayıt silindi',()=>DF.bildir(e,'Kayıt geri geldi',null,'tamam'))],
  hata:['Bildirim','fa-circle-exclamation','Kaydedilemedi','Yeniden deneme düğmesiyle',e=>DF.bildir(e,'Kaydedilemedi',['Tekrar dene',()=>DF.bildir(e,'Kaydedildi',null,'tamam')],'hata')],
  hat:['Bildirim','fa-wifi','Bağlantı geldi','Çevrimdışından dönünce',e=>DF.bildir(e,'Bağlantı geldi',null,'tamam')],
  hatakutu:['Soru kutusu','fa-triangle-exclamation','Hata penceresi','Önemli bir iş yarım kaldığında',e=>DF.sor(e,{ik:'fa-triangle-exclamation',bas:'Antrenman kaydedilemedi',metin:'Setlerin bu cihazda duruyor. Bağlantını kontrol edip <b>tekrar dene</b>.',evet:'Tekrar dene',hayir:'Sonra',tamam:()=>DF.bildir(e,'Antrenman kaydedildi',null,'tamam')})],
  guncelle:['Soru kutusu','fa-circle-up','Güncelleme penceresi','Yeni sürüm çıktığında',e=>DF.sor(e,{ik:'fa-circle-up',bas:'Yeni sürüm hazır',metin:'Şimdi değil dersen bu sürümle devam edersin.',evet:'Güncelle',hayir:'Şimdi değil',tamam:()=>DF.bildir(e,'Mağaza sayfası açılıyor')})],
  sil:['Soru kutusu','fa-trash','Silme onayı','Geri alınamayan işlerde kırmızı',e=>DF.sor(e,{bas:'Kayıt silinsin mi?',metin:'Bu kayıt <b>kalıcı olarak</b> silinir.',evet:'Sil',yikici:1,tamam:()=>DF.bildir(e,'Kayıt silindi',null,'tamam')})],
  cikis:['Soru kutusu','fa-right-from-bracket','Çıkış onayı','Hesaptan çıkarken',e=>DF.sor(e,{bas:'Çıkış yapılsın mı?',metin:'Kayıtlarını yeniden görmek için <b>tekrar giriş</b> yapman gerekir.',evet:'Çıkış yap',yikici:1,tamam:()=>DF.git(e,'giris')})],
  vazgec:['Soru kutusu','fa-pen','Kaydetmeden çıkma','Form yarım kaldığında',e=>DF.sor(e,{bas:'Kaydetmeden çıkılsın mı?',metin:'Yazdıkların <b>silinir</b>.',evet:'Çık',yikici:1,hayir:'Yazmaya dön',tamam:()=>DF.geri(e)})],
  oturum:['Soru kutusu','fa-hourglass-end','Tek düğmeli uyarı','Yalnız bilgi verirken',e=>DF.sor(e,{ik:'fa-hourglass-end',bas:'Oturumun sona erdi',metin:'Devam etmek için tekrar giriş yap.',evet:'Giriş yap',hayir:'',tamam:()=>DF.git(e,'giris')})],
  sirala:['Alttan panel','fa-arrow-down-wide-short','Seçim paneli','Tek seçim ve onay',e=>DF.pen(e,{bas:'Sırala',ic:tekSec('s',[['Sana uygun','Seviyene ve hedefine göre'],['Kısa olan önce','10 dakikadan başlar'],['En yeni','Son eklenenler üstte']],0),dug:btn('dr-uygula','Uygula','ana')})],
  sure:['Alttan panel','fa-stopwatch','Değer paneli','Süre ya da ağırlık seçerken',e=>DF.pen(e,{bas:'Dinlenme süresi',alt:'Setler arasında',ic:`<div class="dr-deger">${cipler('tek',[[45,'45 sn'],[60,'60 sn'],[90,'90 sn'],[120,'2 dk']],90)}</div>`,dug:btn('kaydet:Dinlenme süresi kaydedildi','Kaydet','ana')})],
  islem:['Alttan panel','fa-ellipsis','İşlem paneli','Satırın üç noktasından',e=>DF.pen(e,{bas:'Goblet squat',alt:'3 set, 10 tekrar',ic:liste([satir('git:egzersiz/goblet-squat',ik('fa-circle-info'),'Hareketi aç'),satir('kaydet:Kaydettiklerine eklendi',ik('fa-bookmark'),'Kaydet','',''),satir('dr-kaldir',ik('fa-trash'),'Antrenmandan çıkar','','')])})]};
const uyGrup=(a,b)=>`${bas(b)}${liste(Object.entries(UY).filter(x=>x[1][0]===a).map(([i,x])=>satir('dr-uy:'+i,ik(x[1]),x[2],x[3])))}`;
const dondur=(e,i)=>{UY[i][4](e);clearTimeout(e._z);};
DF.ekran('uyarilar',{ad:'Uyarılar',grup:G,sira:18,
  ciz:()=>`<div class="aa-ic">${uyGrup('Bildirim','Bildirimler')}${uyGrup('Soru kutusu','Soru kutuları')}${uyGrup('Alttan panel','Alttan paneller')}${bas('Ekran içi bantlar')}<div class="dr-bantlar">${bant('mavi','fa-circle-info','Bu hafta hafif hafta.','Ağırlıkları biraz düşürdük.')}${bant('yesil','fa-circle-check','Haftayı tamamladın.','4 antrenmanın 4’ü bitti.')}${bant('sari','fa-triangle-exclamation','Ağrın varsa dur.','Geçmezse bir uzmana danış.')}${bant('kirmizi','fa-circle-exclamation','2 set eşitlenmedi.','Bağlantı gelince yeniden denenir.')}</div></div>`,
  haller:[['tamam','Bildirim, kaydedildi'],['geri','Bildirim, geri al'],['hata','Bildirim, kaydedilemedi'],['hatakutu','Hata penceresi'],['guncelle','Güncelleme penceresi'],['sil','Silme onayı'],['cikis','Çıkış onayı'],['oturum','Tek düğmeli uyarı'],['sirala','Seçim paneli'],['sure','Değer paneli'],['islem','İşlem paneli']].map(x=>({ad:x[1],sonra:e=>dondur(e,x[0])})),
  ey:{'dr-uy':(e,b,a)=>UY[a][4](e),'dr-sec':(e,b)=>{DF.tek(b);},'dr-uygula':e=>{const s=e.querySelector('.aa-pen .on b').textContent;DF.kapat(e);DF.bildir(e,'Sıralama: '+s);},
    'dr-kaldir':e=>{DF.kapat(e);DF.bildir(e,'Hareket çıkarıldı',()=>DF.bildir(e,'Hareket geri geldi',null,'tamam'));}}});

/* ═════════ Hareketler: dokununca oynar ═════════ */
const C=2*Math.PI*52, mini2=(c)=>`<span class="dr-tel"><span class="s1" style="${bg(R.gym)}"></span><span class="s2 ${c}" style="${bg(R.squat)}"></span></span>`;
const RENK=['var(--m)','var(--sari)','var(--m-derin)','#7FD6FF'];
const HRK={
  gecis:['Sayfa geçişi','Yandan girer, 280 ms',()=>mini2('yan')],
  alttan:['Tam ekran açılışı','Alttan yükselir, 300 ms',()=>mini2('dik')],
  halka:['Halka dolması','Değere kadar dolar, 900 ms',()=>`<svg class="dr-hal" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="d" cx="60" cy="60" r="52" stroke-dasharray="${C*.78} ${C}"/></svg><b class="say" data-say="78">78</b>`],
  basari:['Tamamlandı işareti','Çember ve tik çizilir, 450 ms',()=>'<svg class="dr-tik" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="32"/><path d="M22 37l10 10 19-21"/></svg>'],
  kutlama:['Kutlama','Hedef tamamlanınca bir kez',()=>`<span class="dr-kon">${kez(22,i=>`<i style="--x:${Math.round(Math.cos(i*2.4)*(46+i%5*16))}px;--y:${Math.round(Math.sin(i*2.4)*(34+i%4*13)-18)}px;--d:${i*47%360}deg;background:${RENK[i%4]}"></i>`)}</span><span class="kupa">${fa('fa-trophy')}</span>`],
  cek:['Çekip yenileme','Aşağı çek, bırakınca yenilenir',()=>`<span class="dr-tel gen"><span class="s1" style="${bg(R.dambil)}"></span><span class="dr-cek" style="top:0;transform:translate(-50%,-56px);opacity:0">${fa('fa-arrow-rotate-right')}</span></span>`],
  isik:['Yükleniyor','Işık akar, sonra içerik belirir',()=>`<span class="dr-gelen"><span class="aa-kf" style="${bg(HR['dambil-kurek'])}"></span><span class="yazi"><b>Dambıl Kürek Çekme</b><small>3 × 12 · 16 kg</small></span></span>`],
  salla:['Yanlış giriş','Alan iki kez sallanır, 300 ms',()=>'<span class="dr-alan">1905<em>Kod doğru değil</em></span>']};
const oynat=(b,s)=>{s.classList.remove('oyna');void s.offsetWidth;s.classList.add('oyna');};
DF.ekran('hareketler-animasyon',{ad:'Hareketler',grup:G,sira:19,
  ciz:()=>`<div class="aa-ic">${DF.hareket()?'':mini('fa-circle-info','Telefonunda <b>hareketi azalt</b> açık. Hareketler oynamaz, son hâli görünür.')}<div class="dr-hrk">${Object.entries(HRK).map(([i,x])=>d('dr-oyna:'+i,'',`<span class="sahne" data-h="${i}">${x[2]()}</span><b>${x[0]}</b><small>${x[1]}</small>`)).join('')}</div>
    ${bas('Düğme')}${btn('dr-kayit','Antrenmanı kaydet','ana','fa-check')}<p class="df-p dr-not">Basınca düğme bekler, iş bitince onaylar. Bu sırada ikinci kez basılmaz.</p>
    ${bas('Ekranda dene')}${liste([satir('git:egzersizler','','Yandan geçiş','Egzersizler açılır'),satir('git:guncelle-istege-bagli','','Alttan geçiş','Tam ekran sayfa açılır'),satir('git:egzersizler?hal=hata','','Tekrar dene','Hata, gri taslak, sonra ekran'),satir('dr-yukle:120','','Hızlı yükleme, 120 ms','Taslak hiç görünmez'),satir('dr-yukle:900','','Yavaş yükleme, 900 ms','Taslak görünür, sonra içerik')])}<div data-yuk>${orneksatir()}</div></div>`,
  ey:{'dr-oyna':async(e,b,a)=>{const s=b.querySelector('.sahne');if(s._mes)return;if(!DF.hareket()){DF.bildir(e,'Hareketi azalt açık, son hâli görünüyor.');return;}
      if(a==='cek'){s._mes=1;const g=s.querySelector('.dr-cek');for(let y=0;y<=64;y+=4){cek(g,y);await bekle(16);}await yenile(g);s._mes=0;return;}
      if(a==='isik'){s._mes=1;s.innerHTML=`<span class="dr-isk dr-gelen">${k('56px',56)}${yaz('88%','54%')}</span>`;await bekle(1500);s.innerHTML=HRK.isik[2]();s.firstElementChild.classList.add('dr-belir');s._mes=0;return;}
      oynat(b,s);const n=s.querySelector('[data-say]');if(n){const t0=performance.now(),h=+n.dataset.say,f=t=>{const o=Math.min(1,(t-t0)/900);n.textContent=Math.round(h*(1-(1-o)**3));if(o<1&&n.isConnected)requestAnimationFrame(f);};requestAnimationFrame(f);}},
    'dr-kayit':async(e,b)=>{if(b.matches('.dr-mesgul'))return;const ac=mesgul(b,'Kaydediliyor');await bekle(1100);b.innerHTML=`${fa('fa-check')} Kaydedildi`;await bekle(1100);ac();},
    'dr-yukle':async(e,b,a)=>{const y=e.querySelector('[data-yuk]');if(e._yuk)return;e._yuk=1;y.scrollIntoView({block:'end',behavior:DF.hareket()?'smooth':'auto'});await yukle(bekle(+a),()=>{y.innerHTML=`<div class="dr-isk">${satirK(3)}</div>`;});y.innerHTML=orneksatir();y.classList.remove('dr-belir');void y.offsetWidth;y.classList.add('dr-belir');e._yuk=0;}}});

Object.assign(DF,{iskelet,sahne,yukle,mesgul});
})();
