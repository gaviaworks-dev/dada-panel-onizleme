/* Dada mobil kökler — ekran çizicileri (2. tur, yalnız seçilen kökler).
   Her çizici (m) => HTML; m bir marka nesnesi (kok-veri.js). Sayfadaki her [data-kok] satırına dört marka
   (Fit, Gastro, Gourmet, Diyet) yan yana basılır. Ölçüler simülatör görüntülerinden (390×844). */
(function(){
const M=window.DADA_MARKA, SIRA=window.DADA_SIRA;
const fa=(n,ek)=>`<i class="fa-solid ${n}" ${ek||''} aria-hidden="true"></i>`;
const bg=u=>`background-image:url('${u}')`;
const vars=m=>`--m:${m.renk};--m-koyu:${m.koyu};--m-derin:${m.derin};--m-tint:${m.tint};--m-cizgi:${m.cizgi};--logo:url('${m.logo}')`;
const wm=(m,h,ek)=>`<span class="wm ${ek||''}" style="height:${h}px;width:${Math.round(h*m.oran)}px"></span>`;
function tel(m,ic,o){o=o||{};
  return `<div class="tel"><div class="ekran" style="${vars(m)}">
  <div class="durum ${o.acik?'acik':''}">17:10<span class="sag">${fa('fa-signal')}${fa('fa-wifi')}${fa('fa-battery-full')}</span></div>
  ${ic}<div class="ev ${o.evAcik?'acik':''}"></div></div></div>`;
}
const ikiDugme=(a,b,ia)=>`<div class="alt-cubuk"><div class="btn">${a}</div><div class="btn ana">${ia?fa(ia):''}${b}</div></div>`;
const K={};

/* ═════════ SPLASH · onaylı: kolaj sol alttan çapraz girer ═════════ */
function kolaj(m){
  const s=[0,1,2].map(c=>`<div class="sp-sutun">${[0,1,2,3,4].map(r=>`<div class="sp-karo" style="${bg(m.kolaj[(c*5+r)%m.kolaj.length])}"></div>`).join('')}</div>`).join('');
  return `<div class="sp-kolaj">${s}</div>`;
}
K['splash']=m=>tel(m,`<div class="sp">${kolaj(m)}<div class="sp-perde"></div><div class="sp-logo">${wm(m,25,'orta')}</div><div class="sp-cizgi"></div></div>`,{acik:1,evAcik:1});

/* ═════════ ONBOARDING · vitrin → 4 tercih adımı → bildirim izni ═════════ */
K['onb-vitrin']=m=>{const v=m.vitrin;return tel(m,`
  <div class="vt-hero"><div class="foto" style="${bg(v.img)}"></div><div class="kaplama"></div>
    <div class="vt-ust">${wm(m,26)}<span class="dil-hap">${fa('fa-globe')} Türkçe</span></div>
    <div class="vt-yazi"><div class="mod">${fa(v.ik)}</div><h2>${v.baslik}</h2><p>${v.metin}</p>${v.meta?`<div class="meta">${fa('fa-location-dot')} ${v.meta}</div>`:''}</div></div>
  <div class="vt-moduller">${v.moduller.map((i,k)=>`<span class="${k===0?'on':''}">${fa(i)}</span>`).join('')}</div>
  <div class="vt-giris">Hesabın var mı? <b>Giriş yap</b></div>
  ${ikiDugme('Atla',v.ikinci)}`,{acik:1});};
K['onb-tercih']=m=>{const t=m.tercih;return tel(m,`
  <div class="tr-hero"><div class="foto" style="${bg(t.img)}"></div><div class="kaplama"></div>
    <div class="tr-ust"><span class="kare koyu">${fa('fa-arrow-left')}</span><div class="tr-ilerleme"><i style="width:25%"></i></div><span class="atla-hap">Atla</span></div>
    <div class="tr-baslik"><span class="eyebrow">${t.adim}</span><h2>${t.soru}</h2></div></div>
  <div class="sayfa-kagit tr-kagit"><p class="alt">${t.alt}</p>
    <div class="secim-izgara">${t.secenek.map((s,i)=>`<div class="secim ${t.on.includes(i)?'on':''}"><span class="kutu"></span><div class="ik">${fa(s[0])}</div><b>${s[1]}</b>${s[2]?`<small>${s[2]}</small>`:''}</div>`).join('')}</div></div>
  ${ikiDugme('Bu adımı atla','Devam')}`,{acik:1});};
K['onb-izin']=m=>{const z=m.izin;return tel(m,`
  <div class="iz-hero"><div class="foto" style="${bg(z.img)}"></div></div><div class="iz-zil">${fa('fa-bell')}</div>
  <div class="iz-yazi"><h2>${z.baslik}</h2><p>${z.metin}</p></div>
  <div class="iz-maddeler">${z.madde.map(x=>`<div class="iz-madde"><span class="ik">${fa(x[0])}</span><div><b>${x[1]}</b><small>${x[2]}</small></div></div>`).join('')}</div>
  ${ikiDugme('Şimdi değil','Bildirimleri aç')}`,{acik:1});};

/* ═════════ SIDE MENÜ · sağdan çekmece (Dg/Gm/DdDrawer birebir) ═════════ */
function cekmece(m,uye){const c=m.menu,p=c.profil;
  const kul=uye
    ?`<div class="ck-profil"><span class="avatar">${p.harf}</span><div class="ad"><b>${p.ad}</b><span>${fa(p.altIk)} ${p.alt}</span></div><span class="git">Profilim ${fa('fa-chevron-right')}</span></div>
      <div class="ck-kisa">${c.kisayol.map(k=>`<div class="${k[2]?'kalin':''}">${fa(k[0])}${k[1]}</div>`).join('')}</div>`
    :`<div class="ck-misafir"><b>Merhaba</b><p>${c.misafir}</p><div class="ikili"><div class="btn sm ana">Giriş Yap</div><div class="btn sm">${c.uyeOl||'Üye Ol'}</div></div></div>`;
  const satir=s=>{const o=s[2]||{};return `<div class="${o.grup?'ck-grup ':''}ck-satir ${o.on?'on':''}"><span class="ic">${fa(s[0])}</span>${s[1]}${o.pro?`<span class="pro">${fa('fa-crown')} Pro</span>`:''}${o.grup?`<span class="ok">${fa('fa-chevron-down')}</span>`:''}</div>`;};
  const bloklar=c.bloklar.map((b,i)=>`<div class="ck-blok">${b.filter(s=>uye||s[1]!=='Hesabım').map(satir).join('')}</div>`).join('');
  const vurgu=c.vurgu.length?`<div class="ck-vurgu">${c.vurgu.map(v=>`<div class="v"><span class="ik">${fa(v[0])}</span><div><b>${v[1]}</b><small>${v[2]}</small></div>${fa('fa-chevron-right')}</div>`).join('')}</div>`:'';
  return `<div class="ck-perde"></div><aside class="ck">
    <div class="ck-bas">${wm(m,26)}<span class="kapat">${fa('fa-xmark')}</span></div>
    <div class="ck-govde"><div class="ck-kul">${kul}</div>
      <div class="ck-nav">${bloklar}${vurgu}</div>
      <div class="ck-ayak"><div class="ck-satir"><span class="ic">${fa('fa-globe')}</span><span>Dil: <b>Türkçe</b></span><span class="ok">${fa('fa-chevron-down')}</span></div>
        ${c.sosyal?`<div class="ck-sosyal"><span>${'<i class="fa-brands fa-instagram"></i>'}</span><span><i class="fa-brands fa-facebook"></i></span><span><i class="fa-brands fa-x-twitter"></i></span></div>`:''}
        <div class="ck-yasal">${c.yasal.map(y=>`<span>${y}</span>`).join('')}</div></div>
    </div></aside>`;
}
function cekmeceZemin(m){return `<div class="foto" style="${bg(m.vitrin.img)};height:420px;bottom:auto"></div><div class="kaplama" style="height:420px"></div>
  <div class="ust-dugmeler" style="color:#fff">${wm(m,24)}</div>`;}
K['menu-uye']=m=>tel(m,cekmeceZemin(m)+cekmece(m,true),{acik:1});
K['menu-misafir']=m=>tel(m,cekmeceZemin(m)+cekmece(m,false),{acik:1});

/* ═════════ LİSTE ═════════ */
/* Liste ekranları telefonun içinde kayar; kayınca marka renkli kısa üst çubuk, arama ve çipler üstte kalır (Gourmet Mekânlar). */
const lsUst=l=>`<div class="ust-dugmeler ls-ust"><span class="kare koyu">${fa('fa-arrow-left')}</span><b class="ls-ad">${l.baslik}</b><span class="bosluk"></span><span class="kare koyu">${fa('fa-bars')}</span></div>`;
const ikK=i=>`<span class="ik-k">${fa(i)}</span>`;
/* Kart · GmMekanKart kompakt: 4:5 foto, kategori etiketi, kaydet; altında ad ve tek bilgi satırı (puan · yer · fiyat · durum) */
function lsKart(k){const x=k[2],p=[];
  if(x.puan)p.push(`<span>${fa('fa-star')}${x.puan}</span>`);
  if(x.yer)p.push(`<span class="yer">${x.yer}</span>`);
  if(x.ek)p.push(`<span>${x.ek}</span>`);
  if(x.son)p.push(`<span>${x.son}</span>`);
  if(x.acik!==undefined)p.push(`<b class="${x.acik?'acik':'kapali'}">${x.acik?'Açık':'Kapalı'}</b>`);
  return `<div class="mk-kart"><div class="mk" style="${bg(k[0])}"><span class="et">${k[1]}</span><span class="kalp ${x.kayitli?'on':''}">${fa('fa-heart')}</span></div><b class="mk-ad">${x.ad}</b><div class="mk-alt">${p.join('<i class="nk">·</i>')}</div></div>`;}
/* L1 · Gourmet "Mekânlar" kökü (Fit Spor Salonları bundan) */
K['liste1']=m=>{const l=m.liste1;return tel(m,`${lsUst(l)}
  <div class="kay">
  <div class="ls-hero"><div class="foto" style="${bg(l.img)}"></div><div class="kaplama"></div><div class="ls-yazi"><span class="eyebrow">${l.eyebrow}</span><h2>${l.baslik}</h2>
    ${l.sponsor?`<div class="sponsor-k"><span class="marka-rozet"><i>M</i>Markanız</span><div style="font-size:15px;line-height:1.25"><b style="font-size:11.5px;letter-spacing:.06em">SPONSORLU</b><br>Markanız sponsorluğunda</div></div>`:''}
    <div class="ls-sayac">${l.sayac.map(s=>`<span><b>${s[0]}</b> ${s[1]}</span>`).join('')}</div></div></div>
  <div class="sayfa-kagit ls-kagit">
    <div class="ls-sabit"><div class="ara">${fa('fa-magnifying-glass')} ${l.araYer} ${fa('fa-sliders')}</div>
    <div class="serit">${l.cip.map((c,i)=>`<span class="cip ${i===0?'etkin':''}">${c[0]?`<span class="kucuk" style="${bg(c[0])}"></span>`:ikK(l.tumuIk||'fa-utensils')}${c[1]}${c[2]?` <span class="say">${c[2]}</span>`:''}</span>`).join('')}</div></div>
    <div class="bulucu"><span class="ik">${fa(l.bulucu[0])}</span><div><b>${l.bulucu[1]}</b><small>${l.bulucu[2]}</small></div>${fa('fa-chevron-right')}</div>
    <h3>${l.amacBaslik}</h3>
    <div class="serit">${l.amac.map(c=>`<span class="cip">${ikK(c[0])}${c[1]} <span class="say">${c[2]}</span></span>`).join('')}</div>
    <div class="arac"><span class="konum-hap">${fa('fa-location-dot')} <b>${l.konum}</b> ${l.konumSay} ${fa('fa-chevron-down')}</span><span class="bosluk"></span><span class="kare">${fa('fa-arrow-down-wide-short')}</span><span class="seg2"><span class="on">${fa('fa-table-cells-large')}</span><span>${fa('fa-list')}</span></span></div>
    <div class="ls-kart">${l.kart.map(lsKart).join('')}</div>
  </div></div>`,{acik:1});};
/* L2 · Diyet "Diyetisyenler" kökü (Fit Antrenörler bundan) */
function yok(m,ne){return tel(m,`<div class="gm-yok"><span class="ik">${fa('fa-ban')}</span><b>${m.ad}’te karşılığı yok</b><p>${ne}</p></div>`);}
/* Kişi kartı · DdDietitianCard: avatar 56, fiyat sağda, müsaitlik konum satırında, iki eşit düğme */
const kisiBas=(k,f)=>`<div class="uz-ust"><span class="avatar">${k.harf}</span><div class="uz-ad"><b><span>${k.ad}</span> ${fa('fa-circle-check')}</b><small>${k.unvan}</small></div>${f?`<div class="fiyat"><b>${k.fiyat}</b><small>${k.fiyatAlt}</small></div>`:''}</div>
      <div class="uz-etiket">${k.etiket.map(e=>`<span class="etiket">${e}</span>`).join('')}</div>`;
const kisiKart=k=>`<div class="uz-kart">${kisiBas(k,1)}
      <div class="uz-meta"><span>${fa('fa-location-dot')}${k.konum}</span><span class="esner">${fa('fa-video')}${k.gorusme}</span><span class="musait">${fa('fa-calendar')} ${k.musait}</span></div>
      <div class="uz-dugme"><div class="btn sm">Profil</div>${k.secili?`<div class="btn sm secili">${fa('fa-check')} ${k.secili}</div>`:`<div class="btn sm ana">${fa(k.ana[0])} ${k.ana[1]}</div>`}</div></div>`;
K['liste2']=m=>{const l=m.liste2;if(l.yok)return yok(m,'Gourmet’te kişi/uzman listesi yok. Önceki turdaki “Lezzet Rehberleri” uygulamada olmadığı için kaldırıldı (karar: yeni özellik eklenmez).');
  return tel(m,`${lsUst(l)}
  <div class="kay">
  <div class="ls-hero tint"><div class="foto" style="${bg(l.img)}"></div><div class="kaplama"></div><div class="ls-yazi"><h2>${l.baslik}</h2><div class="ls-sayac sola">${l.sayac.map((s,i)=>`<span><b>${s[0]}</b> ${s[1]}</span>`).join('')}</div></div></div>
  <div class="sayfa-kagit ls-kagit">
    <div class="ls-sabit"><div class="ara">${fa('fa-magnifying-glass')} ${l.araYer} ${fa('fa-sliders')}</div></div>
    <div class="seg">${l.seg.map((s,i)=>`<span class="${i===0?'on':''}">${s}</span>`).join('')}</div>
    <div class="serit">${l.cip.map((c,i)=>`<span class="cip ${i===0?'etkin':''}">${ikK(c[0])}${c[1]}${c[2]?` <span class="say">${c[2]}</span>`:''}</span>`).join('')}</div>
    <div class="bulucu"><span class="ik">${fa(l.bulucu[0])}</span><div><b>${l.bulucu[1]}</b><small>${l.bulucu[2]}</small></div>${fa('fa-chevron-right')}</div>
    <div class="arac"><span class="say"><b>${l.sayi}</b> bulundu</span><span class="bosluk"></span><span class="kare">${fa('fa-arrow-down-wide-short')}</span><span class="seg2"><span>${fa('fa-table-cells-large')}</span><span class="on">${fa('fa-list')}</span></span></div>
    ${[l.kisi].concat(l.diger||[]).map(kisiKart).join('')}
  </div></div>`,{acik:1});};

/* ═════════ DETAY ═════════ */
/* D1 · Gourmet mekân detayı kökü (Fit salon detayı bundan) */
K['detay1']=m=>{const d=m.detay1;return tel(m,`
  <div class="dt-hero"><div class="foto" style="${bg(d.img)}"></div><div class="kaplama"></div></div>
  <div class="ust-dugmeler"><span class="kare koyu">${fa('fa-arrow-left')}</span><span class="bosluk"></span><span class="kare koyu">${fa('fa-heart')}</span><span class="kare koyu">${fa('fa-share-nodes')}</span><span class="kare koyu">${fa('fa-ellipsis')}</span></div>
  <div class="dt-yazi"><span class="eyebrow">${d.eyebrow}</span><h2>${d.ad}</h2><div class="meta">${d.meta.map(x=>`<span>${fa(x[0])}${x[1]}</span>`).join('')}</div></div>
  <div class="sayfa-kagit dt-kagit"><span class="tutamak"></span>
    <div class="ozet-kart">${d.ozet.map(o=>`<div><span>${fa(o[0])}${o[1]}</span><b>${o[2]}</b>${o[3]?`<small>${o[3]}</small>`:''}</div>`).join('')}</div>
    <div class="oz-cip">${d.cip.map(c=>`<span>${fa(c[0])}${c[1]}</span>`).join('')}</div>
    <p class="dt-metin">${d.metin}</p>
    <div class="dt-sekme">${d.sekme.map((s,i)=>`<span class="${i===0?'on':''}">${s}</span>`).join('')}</div>
  </div>
  <div class="alt-cubuk"><div class="dt-alt-ik">${d.altIk.map(a=>`<span>${fa(a[0])}${a[1]?`<small>${a[1]}</small>`:''}</span>`).join('')}</div><div class="btn ana">${fa(d.eylem[0])} ${d.eylem[1]}</div></div>`,{acik:1});};
/* D2 · Diyet diyetisyen profili kökü (Fit antrenör profili bundan) */
K['detay2']=m=>{const d=m.detay2;if(d.yok)return yok(m,'Kişi/uzman profili Gourmet’te yok; bu kök Gourmet’e uygulanmaz.');
  const k=m.liste2.kisi;return tel(m,`
  <div class="uzp-hero"><div class="foto" style="${bg(d.img)}"></div><div class="tint"></div></div>
  <div class="ust-dugmeler"><span class="kare koyu">${fa('fa-arrow-left')}</span><span class="bosluk"></span><span class="kare koyu">${fa('fa-bars')}</span></div>
  <div class="uzp-yazi"><span class="eyebrow">${d.eyebrow}</span><h2>${d.baslik}</h2><small>${d.alt}</small></div>
  <div class="uzp-govde"><div class="uzp-bant"><div class="uzp-kart">${kisiBas(k)}
    <div class="uz-meta"><span>${fa('fa-location-dot')}${k.konum}</span><span>${fa('fa-video')}${k.gorusme}</span></div>
    <div class="uz-dugme">${d.dugme.map(x=>`<div class="btn sm">${x}</div>`).join('')}</div></div></div>
  <div class="uzp-hak"><h3>Hakkında</h3><p>${d.hakkinda}</p><div class="dny">${fa('fa-award')} Deneyim <b>${d.deneyim}</b></div></div></div>
  <div class="alt-cubuk"><div class="kalan">${d.kalanEt}<b>${d.kalan}</b></div><div class="btn ana">${fa(d.eylem[0])} ${d.eylem[1]}</div></div>`,{acik:1});};

/* ═════════ ANA SAYFA · Fit "Bugün" (onaylı) — Diyet Bugün iskeleti + hazırlık skoru ═════════ */
function altnav(m,nav){return `<nav class="altnav">${nav.map(n=>n[0]==='FAB'
  ?`<div><span class="fab">${fa(n[1])}</span>${n[2]}</div>`:`<div class="${n[2]?'on':''}">${fa(n[0])}${n[1]}</div>`).join('')}</nav>`;}
function halka(oran){const r=84,c=2*Math.PI*r;return `<svg viewBox="0 0 184 184"><circle cx="92" cy="92" r="${r}" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="13"/>
  <circle cx="92" cy="92" r="${r}" fill="none" stroke="#fff" stroke-width="13" stroke-dasharray="${c*oran} ${c}"/></svg>`;}
K['ana-fit']=m=>{const b=m.bugun;return tel(m,`
  <div class="bg-hero"><div class="foto" style="${bg(b.img)}"></div><div class="kaplama" style="background:linear-gradient(180deg,rgba(17,14,10,.50),rgba(17,14,10,.22) 45%,rgba(17,14,10,.62))"></div>
    <div class="bg-ust">${wm(m,22)}<span class="bosluk"></span><span class="ikon">${fa('fa-bell')}<span class="say">3</span></span><span class="ikon">${fa('fa-comment')}<span class="say">1</span></span><span class="kare koyu">${fa('fa-bars')}</span></div>
    <div class="bg-yazi"><h2>${b.selam}</h2><small>${b.tarih}</small></div>
    <div class="halka">${halka(b.oran)}<div class="orta"><span>${b.halkaUst}</span><b>${b.deger}</b><small>${b.halkaAlt}</small></div></div>
    <div class="yan-deger" style="left:32px"><b>${b.sol[0]}</b><span>${b.sol[1]}</span></div>
    <div class="yan-deger" style="right:32px"><b>${b.sag[0]}</b><span>${b.sag[1]}</span></div>
    <div class="bg-siradaki"><small>${b.siradakiUst}</small><h3>${b.siradaki}</h3><small>${b.siradakiAlt}</small><span class="noktalar"><i class="on"></i><i></i></span></div></div>
  <div class="bg-ara ara">${fa('fa-magnifying-glass')} ${b.ara}</div>
  <div class="ipucu">${fa('fa-lightbulb','style="color:var(--m-derin);font-size:17px"')}<span>${b.ipucu}</span>${fa('fa-xmark')}</div>
  ${altnav(m,b.nav)}`,{acik:1});};

/* ═════════ FIT ÖZGÜN · egzersiz paneli + anatomi ═════════ */
K['fit-egzersiz']=m=>tel(m,`
  <div class="eg-ust"><div class="foto" style="${bg('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=720&q=70&auto=format&fit=crop')}"></div><div class="kaplama"></div></div>
  <div class="ust-dugmeler"><span class="kare koyu">${fa('fa-chevron-down')}</span><span class="bosluk"></span><span class="atla-hap">${fa('fa-stopwatch')}&nbsp; 18:42</span><span class="kare koyu">${fa('fa-ellipsis')}</span></div>
  <div class="eg-yazi"><span class="eyebrow">2 / 6 · ÜST VÜCUT KUVVET</span><h2>Dumbbell bench press</h2><div class="kas-cip"><span style="background:rgba(255,255,255,.18);color:#fff"><i class="y3"></i>Göğüs</span><span style="background:rgba(255,255,255,.18);color:#fff"><i class="y2"></i>Ön omuz</span><span style="background:rgba(255,255,255,.18);color:#fff"><i class="y2"></i>Triceps</span></div></div>
  <div class="sayfa-kagit eg-kagit">
    <div class="set-tablo">
      <div class="sr"><span>Set</span><span>Önceki</span><span>kg</span><span>Tekrar</span><span></span></div>
      <div class="sr bitti"><b>1</b><span class="onc">16 kg × 12</span><b>18</b><b>12</b><span class="ok">${fa('fa-check')}</span></div>
      <div class="sr bitti"><b>2</b><span class="onc">16 kg × 10</span><b>18</b><b>10</b><span class="ok">${fa('fa-check')}</span></div>
      <div class="sr"><b>3</b><span class="onc">16 kg × 10</span><b>18</b><span style="color:var(--muted)">10</span><span class="ok"></span></div>
      <div class="sr"><b>4</b><span class="onc">—</span><span style="color:var(--muted)">18</span><span style="color:var(--muted)">8</span><span class="ok"></span></div>
    </div>
    <div class="dinlen"><div><small style="font-size:12px;opacity:.75">DİNLENME</small><div class="sure">0:54</div></div><div class="cubuk"><i></i></div><span class="k">−15</span><span class="k">+15</span></div>
    <div class="bulucu" style="padding:12px 14px"><span class="ik" style="width:44px;height:44px;font-size:17px">${fa('fa-arrow-trend-up')}</span><div><b style="font-size:15.5px">Bir sonraki sette 20 kg dene</b><small>Son iki antrenmanda 12 tekrarı tamamladın.</small></div></div>
  </div>
  <div class="alt-cubuk"><div class="dt-alt-ik"><span>${fa('fa-circle-play')}</span><span>${fa('fa-person-rays')}</span></div><div class="btn ana">${fa('fa-check')} Seti bitir</div></div>`,{acik:1});

/* ANATOMİ — Fit web sitesinin kendi haritası (fit-site/anatomi-v1.html).
   Gövde görseli + kas bölgeleri fit-site/assets/js/anatomi-govde.js'ten,
   kas bilgisi anatomi-veri.js'ten gelir. Burada yeni çizim yok. */
function harita(model,yon,o){o=o||{};const G=window.FIT_GOVDE||{};let s=G[model+'-'+yon]||'';
  s=s.replace(/<\?xml[^>]*\?>/,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<title[\s\S]*?<\/title>/g,'').replace(/<desc[\s\S]*?<\/desc>/g,'')
     .replace(/\s(id|aria-labelledby|role|tabindex)="[^"]*"/g,'');
  const yog=o.yogun||{};
  s=s.replace(/<path class="an-bolge"([^>]*?)data-kas="([^"]+)"/g,(t,ara,k)=>{
    const c=['an-bolge']; if(yog[k]) c.push('y'+yog[k]); if(o.secili===k) c.push('secili');
    return `<path class="${c.join(' ')}"${ara}data-kas="${k}"`;});
  return s.replace('<svg ',`<svg data-model="${model}" data-yon="${yon}" `);}
function anPanel(k){const V=(window.ANATOMI_VERI||{}),m=(V.kaslar||{})[k];if(!m)return '';const H=V.hareketler||{};
  const kart=(m.hareketler||[]).filter(h=>H[h]).slice(0,2).map(h=>{const x=H[h];return `<div class="ah-hk"><span class="ah-hik">${fa((x.ikon||'fa-solid fa-dumbbell').replace('fa-solid ',''))}</span><b>${x.ad}</b><small>${x.alt||''}</small><small class="ah-hm">${fa('fa-toolbox')}${x.ekipman||''} &nbsp;${fa('fa-stopwatch')}${x.sure||''}</small></div>`;}).join('');
  const satir=(i,t)=>`<div class="ah-sat">${fa(i)}<span>${t}</span>${fa('fa-chevron-right')}</div>`;
  return `<div class="tutamak"></div><h3>${m.ad}</h3><div class="ah-latin">${m.latin||''}</div>
   <div class="ah-bas">${fa('fa-dumbbell')}<b>Kütüphaneden</b><span>Tüm hareketler ${fa('fa-arrow-right')}</span></div>
   <div class="ah-hareket">${kart}</div>
   ${satir('fa-bolt','Ne yapar')}${satir('fa-bone','Köken ve yapışma')}${satir('fa-share-nodes','Komşu ve birlikte çalışan kaslar')}`;}
K['fit-anatomi']=m=>tel(m,`
  <div class="ust-dugmeler" style="top:53px"><span class="kare" style="background:var(--bg)">${fa('fa-arrow-left')}</span><b style="font-size:18px;margin-left:6px">Anatomi Haritası</b><span class="bosluk"></span><span class="kare" style="background:var(--bg)">${fa('fa-bars')}</span></div>
  <div class="sayfa-kagit ah-kagit" data-anatomi>
    <div class="ah-anahtar"><div class="ah-seg"><span class="on" data-yon="on">${fa('fa-user')} Ön</span><span data-yon="arka">${fa('fa-user-large')} Arka</span></div>
      <div class="ah-seg"><span class="on" data-model="erkek">${fa('fa-mars')} Erkek</span><span data-model="kadin">${fa('fa-venus')} Kadın</span></div></div>
    <div class="ah-sahne">${harita('erkek','on',{secili:'gogus'})}</div>
    <p class="ah-ipucu">Gövdede bir bölgeye dokun.</p></div>
  <div class="ah-sheet">${anPanel('gogus')}</div>`);
/* Kas haritası küçük hâli (fit-ortak.js kasHarita bileşeninin aynısı: yoğunluk 1–3) */
function kasMini(yogun,yonler){return `<div class="ah-mini">${(yonler||['on','arka']).map(y=>`<figure>${harita('erkek',y,{yogun})}<figcaption>${y==='on'?'Ön':'Arka'}</figcaption></figure>`).join('')}</div>`;}
const BENCH_KAS={gogus:3,'gogus-ust':3,'deltoid-on':2,triceps:2};
const kasLejant=`<ul class="ah-lejant"><li><i class="y3"></i>Ana kas · Göğüs</li><li><i class="y2"></i>Yardımcı · Ön omuz, Triceps</li></ul>`;

/* ═════════ FIT ÖZELLİKLER (yalnız tasarım; arka uç/API değişmez) ═════════ */
const FU=id=>`https://images.unsplash.com/photo-${id}?w=720&q=70&auto=format&fit=crop`;
const F_BENCH=FU('1581009146145-b5ef050c2e1e'), F_SQUAT=FU('1574680096145-d05b474e2155'), F_GYM=FU('1534438327276-14e5300c3a48'), F_KOSU=FU('1476480862126-209bfaa8edc8');
/* 1 · Geçmişteki benle yarış — giriş: egzersiz detayı */
K['fx-egz-detay']=m=>tel(m,`
  <div class="dt-hero"><div class="foto" style="${bg(F_BENCH)}"></div><div class="kaplama"></div></div>
  <div class="ust-dugmeler"><span class="kare koyu">${fa('fa-arrow-left')}</span><span class="bosluk"></span><span class="kare koyu">${fa('fa-bookmark')}</span><span class="kare koyu">${fa('fa-share-nodes')}</span><span class="kare koyu">${fa('fa-bars')}</span></div>
  <div class="dt-yazi"><span class="eyebrow">GÖĞÜS · DUMBBELL</span><h2>Dumbbell bench press</h2><div class="meta"><span>${fa('fa-signal')}Orta</span><span>${fa('fa-video')}Son kaydın var</span></div></div>
  <div class="sayfa-kagit dt-kagit"><span class="tutamak"></span>
    <div class="ozet-kart"><div><span>${fa('fa-layer-group')}Set</span><b>4</b></div><div><span>${fa('fa-repeat')}Tekrar</span><b>8–12</b></div><div><span>${fa('fa-stopwatch')}Dinlenme</span><b>90</b><small>sn</small></div></div>
    <div class="ah-kas-satir">${kasMini(BENCH_KAS)}${kasLejant}</div>
    <div class="bulucu" style="padding:12px 14px"><span class="ik" style="width:44px;height:44px;font-size:17px">${fa('fa-clock-rotate-left')}</span><div><b style="font-size:15.5px">1 ay önceki kaydın: 16 kg × 10</b><small>14 Kasım · videolu kayıt · yarışa hazır</small></div>${fa('fa-chevron-right')}</div>
    <div class="dt-sekme"><span class="on">Nasıl yapılır</span><span>Geçmişim</span><span>Benzerleri</span></div>
  </div>
  <div class="alt-cubuk"><div class="btn vurgu-cerceve" style="font-size:15px">${fa('fa-ghost')} Geçmişteki benle yarış</div><div class="btn ana" style="flex:0 0 120px">${fa('fa-play')} Başla</div></div>`,{acik:1});
K['fx-yaris-kamera']=m=>tel(m,`<div class="koyu-ekran">
  <div class="kam-foto" style="${bg(F_BENCH)}"></div><div class="kam-golge" style="${bg(F_BENCH)}"></div><div class="kam-cerceve"></div>
  <div class="kam-ust"><span class="kare koyu">${fa('fa-xmark')}</span><span class="bosluk"></span>
    <span class="kam-sec">${fa('fa-ghost','style="color:#7FD3F5"')} Gölge: <b>1 ay önceki sen</b> ${fa('fa-chevron-down','style="font-size:11px"')}</span>
    <span class="kare koyu">${fa('fa-camera-rotate')}</span></div>
  <div class="skor"><div><small>Sen · bugün</small><b>9</b></div><span class="vs">VS</span><div class="golge-k"><small>14 Kasım</small><b>7</b></div></div>
  <div class="kam-alt">
    <div class="kam-bilgi">${fa('fa-person-running','style="color:#7FD3F5"')}<span style="flex:0 0 auto">Gölgenin 2 tekrar önündesin</span><div class="cubuk"><em style="width:58%"></em><i style="width:75%;opacity:.85"></i></div></div>
    <div class="kam-bilgi" style="font-size:13px">${fa('fa-user-group')}<span style="flex:1">Arkadaşının kaydını gölge yap</span><span class="avatar" style="width:28px;height:28px;font-size:12px;background:#E8913A">E</span><span class="avatar" style="width:28px;height:28px;font-size:12px;background:#6B5BD6">M</span><span class="avatar" style="width:28px;height:28px;font-size:12px;background:#3A9E6B">K</span></div>
    <div class="kam-dugmeler"><span class="kare">${fa('fa-pause')}</span><div class="btn ana">${fa('fa-stop')} Seti bitir</div><span class="kare">${fa('fa-volume-high')}</span></div>
  </div></div>`,{acik:1,evAcik:1});
K['fx-yaris-paylas']=m=>tel(m,`
  <div class="basit-ust"><span class="kare">${fa('fa-xmark')}</span><b>Yarışını paylaş</b><span class="bosluk"></span></div>
  <div class="paylas-video">
    <div style="${bg(F_BENCH)};filter:saturate(.9)"><span class="et">1 AY ÖNCE · 14 KASIM</span><span class="sk">7<small>tekrar · 16 kg</small></span></div>
    <div style="${bg(F_BENCH)};background-position:60% center"><span class="et" style="background:var(--m)">BUGÜN</span><span class="sk">9<small>tekrar · 18 kg</small></span></div>
    <span class="oynat">${fa('fa-play')}</span><span class="marka">${wm(m,14)}</span>
  </div>
  <div class="paylas-ozet"><div><b>Dumbbell bench press</b><div style="font-size:13px;color:var(--slate);margin-top:3px">Tek video · 0:24 · iki hâl yan yana</div></div><span class="fark">+2 tekrar · +2 kg</span></div>
  <div class="paylas-hedef"><div><span><i class="fa-brands fa-instagram"></i></span>Hikâye</div><div><span><i class="fa-brands fa-whatsapp"></i></span>WhatsApp</div><div><span>${fa('fa-user-group')}</span>Arkadaşlar</div><div><span>${fa('fa-download')}</span>Kaydet</div></div>
  <div class="alt-cubuk"><div class="btn">Tekrar yarış</div><div class="btn ana">${fa('fa-share-nodes')} Paylaş</div></div>`);

/* 2 · Sayım sesi — giriş: antrenman başlamadan önce; profil: Tezahürat bırak */
const dalga=n=>`<span class="dalga">${Array.from({length:n},(_,i)=>`<i style="height:${6+Math.round(12*Math.abs(Math.sin(i*1.7)))}px"></i>`).join('')}</span>`;
K['fx-sayim-sesi']=m=>tel(m,`
  <div class="basit-ust"><span class="kare">${fa('fa-arrow-left')}</span><div><b>Sayım sesi</b><div style="font-size:13px;color:var(--slate)">Üst Vücut Kuvvet · başlamadan önce</div></div><span class="bosluk"></span></div>
  <div class="ses-govde">
    <h3>Ses</h3>
    <div class="ses"><span class="ik">${fa('fa-volume-high')}</span><div class="yazi"><b>Varsayılan</b><small>Dada Fit sayım sesi</small></div><span class="dinle">${fa('fa-play')}</span><span class="sec"></span></div>
    <h3>Sporcu ve antrenör paketleri <span class="etiket">SPONSORLU</span></h3>
    <div class="ses on"><span class="logo-k">M</span><div class="yazi"><b>Sporcu ses paketi</b><small>“Son 3, bırakma!” · Markanız sunar</small></div><span class="dinle">${fa('fa-play')}</span><span class="sec">${fa('fa-check')}</span></div>
    <div class="ses"><span class="logo-k" style="background:var(--m-derin)">M</span><div class="yazi"><b>Antrenör ses paketi</b><small>“Nefes ver, kalk!” · Markanız sunar</small></div><span class="dinle">${fa('fa-play')}</span><span class="sec"></span></div>
    <h3>Arkadaş tezahüratları</h3>
    <div class="ses"><span class="avatar" style="background:#E8913A">E</span><div class="yazi"><b>Ece · 5 sn</b>${dalga(26)}</div><span class="anahtar on"></span></div>
    <div class="ses"><span class="avatar" style="background:#6B5BD6">M</span><div class="yazi"><b>Mert · 5 sn</b>${dalga(26)}</div><span class="anahtar on"></span></div>
    <div style="font-size:13px;color:var(--slate);line-height:1.4">${fa('fa-circle-info','style="color:var(--m-derin)"')} Tezahüratlar her setin son iki tekrarında çalar.</div>
  </div>
  <div class="alt-cubuk"><div class="btn" style="flex:0 0 120px">Atla</div><div class="btn ana">${fa('fa-play')} Antrenmana başla</div></div>`);
K['fx-tezahurat']=m=>tel(m,`
  <div class="basit-ust"><span class="kare">${fa('fa-arrow-left')}</span><b>Tezahürat bırak</b><span class="bosluk"></span></div>
  <div class="tz-kart"><span class="avatar" style="background:#E8913A">E</span><div style="flex:1"><b style="font-size:16px">Ece Arslan</b><div style="font-size:13.5px;color:var(--slate);margin-top:3px">Bugün 19.30 · Bacak günü</div></div><span class="etiket">ARKADAŞ</span></div>
  <div class="tz-kayit"><div class="sure">0:03 <small>/ 0:05</small></div>
    <div class="buyuk-dalga">${Array.from({length:34},(_,i)=>`<i class="${i>20?'bos':''}" style="height:${10+Math.round(50*Math.abs(Math.sin(i*1.3)))}px"></i>`).join('')}</div>
    <span class="kaydet">${fa('fa-microphone')}</span>
    <p>5 saniyelik kaydın, Ece’nin setlerindeki son tekrarlarda çalar. Gönderilmeden önce dinleyebilirsin.</p></div>
  <div class="alt-cubuk"><div class="btn">${fa('fa-rotate-left')} Yeniden</div><div class="btn ana">${fa('fa-paper-plane')} Gönder</div></div>`);

/* 3 · Sporcular şu an ne dinliyor — giriş: ana sayfa */
const SERVIS=`<span class="mz-ac"><span><i class="fa-brands fa-spotify" style="color:#1DB954"></i></span><span><i class="fa-brands fa-youtube" style="color:#FF0000"></i></span><span><i class="fa-brands fa-apple"></i></span></span>`;
const gomme=(r1,r2,t)=>`<span class="gomme" style="background:linear-gradient(135deg,${r1},${r2})"><i class="fa-solid fa-music n"></i>${t||''}</span>`;
K['fx-ana-muzik']=m=>K['ana-fit'](m).replace(/<div class="bg-ara ara">[\s\S]*?<\/div>\s*<div class="ipucu">[\s\S]*?<\/div>/,
  `<div class="mz-giris vurgu-cerceve">${gomme('#0093D0','#211E16')}<div style="flex:1"><b>Sporcular şu an ne dinliyor</b><small>Bu hafta en çok antrenman yapılan şarkılar</small></div>${fa('fa-chevron-right')}</div>`);
K['fx-muzik']=m=>{const S=[['#3A2A6B','#D64B7A','Demir Ritim','Kuzey Hattı','4.812'],['#0F5C4A','#7ED957','Son Set','Gece Koşucuları','3.977'],['#7A2E12','#F5A623','Yüksek Nabız','Mavi Bant','3.106'],['#1D3B70','#43C6F1','Rekor Günü (albüm)','Atlas','2.540']];
  return tel(m,`
  <div class="mz-hero"><div class="foto" style="${bg(F_GYM)}"></div></div>
  <div class="ust-dugmeler"><span class="kare koyu">${fa('fa-arrow-left')}</span><span class="bosluk"></span><span class="kare koyu">${fa('fa-bars')}</span></div>
  <div class="mz-yazi"><span class="eyebrow">BU HAFTA DADA FIT’TE</span><h2>Sporcular şu an ne dinliyor</h2><small>18.420 antrenmanda çalınan şarkılar</small></div>
  <div class="sayfa-kagit mz-kagit">
    <div class="seg" style="padding:3px"><span class="on" style="height:38px">Şarkılar</span><span style="height:38px">Albümler</span></div>
    ${S.map((x,i)=>`<div class="mz-satir"><span class="sira-no">${i+1}</span>${gomme(x[0],x[1])}<div class="yazi"><b>${x[2]}</b><small>${x[3]}</small><em>${fa('fa-dumbbell')} ${x[4]} kişi bununla çalıştı</em></div>${SERVIS}</div>`).join('')}
    <h3 style="margin:6px 0 0;font-size:17px;font-weight:800">Sana özel listeler</h3>
    <div class="mz-listeler">
      <div class="mz-liste" style="background:linear-gradient(160deg,#00628A,#0093D0)"><b>Bacak günü</b><small>32 şarkı</small></div>
      <div class="mz-liste" style="background:linear-gradient(160deg,#0F5C4A,#3A9E6B)"><b>Koşu</b><small>170+ bpm</small></div>
      <div class="mz-liste" style="background:linear-gradient(160deg,#7A2E12,#E8913A)"><b>Rekor</b><small>Son set için</small></div>
      <div class="mz-liste" style="background:linear-gradient(160deg,#211E16,#56514A)"><b>Senin temponda</b><small>Benzer performans</small></div>
      <div class="mz-liste" style="background:linear-gradient(160deg,#111,#3a3a3a)"><span class="sp">SPONSORLU</span><b>Markanız</b><small>Reklam alanı</small></div>
    </div>
  </div>`,{acik:1});};

/* ═════════ Basım ═════════ */
const ADLAR={fit:'Fit',gastro:'Gastro',gourmet:'Gourmet',diyet:'Diyet'};
function bas(el){
  const kok=el.dataset.kok, alt=el.dataset.alt||'', yalniz=el.dataset.yalniz;
  const sira=yalniz?yalniz.split(','):SIRA;
  el.innerHTML=sira.map(k=>{const m=M[k];let a='';
    if(alt){a=alt.split('.').reduce((o,p)=>o&&o[p],m)||'';}
    if(el.dataset.etiket){a=el.dataset.etiket;}
    /* Gerçek görüntü satırında marka adı zaten başlıkta: etiket, öbür görüntülerdeki gibi telefonun altında */
    if(el.closest('.gercek-ciftler'))return `<div class="tel-kutu">${K[kok](m)}<div class="etk"><b class="tasarim">Tasarım</b>${a}</div></div>`;
    return `<div class="tel-kutu"><div class="tel-ad"><i class="nokta" style="background:${m.renk}"></i>${ADLAR[k]}${a?` <span>· ${a}</span>`:''}</div>${K[kok](m)}</div>`;}).join('');
  if(kok==='splash'){el.querySelectorAll('.sp').forEach(s=>s.classList.add('oynat'));}
}
/* Kayan listeler: kayınca üst çubuk kısalır. data-kaydir="430" ekranı kaydırılmış hâliyle açar. */
function kaydirma(el){el.querySelectorAll('.kay').forEach(k=>{const e=k.closest('.ekran');k.addEventListener('scroll',()=>e.classList.toggle('kaydi',k.scrollTop>188),{passive:true});
  if(el.dataset.kaydir)requestAnimationFrame(()=>{k.scrollTop=+el.dataset.kaydir;});});}
function hepsi(){document.querySelectorAll('[data-kok]').forEach(el=>{bas(el);kaydirma(el);});}
document.addEventListener('click',e=>{const k=e.target.closest('[data-anatomi]');if(!k)return;const tl=k.closest('.ekran');
  const b=e.target.closest('.an-bolge');const sah=k.querySelector('.ah-sahne');
  if(b){const kas=b.dataset.kas;k.querySelectorAll('.an-bolge.secili').forEach(x=>x.classList.remove('secili'));b.classList.add('secili');const sh=tl.querySelector('.ah-sheet');if(sh&&anPanel(kas))sh.innerHTML=anPanel(kas);return;}
  const d=e.target.closest('.ah-seg span');if(!d)return;d.parentNode.querySelectorAll('span').forEach(x=>x.classList.toggle('on',x===d));
  const sv=sah.querySelector('svg');const yon=d.dataset.yon||sv.dataset.yon, model=d.dataset.model||sv.dataset.model;sah.innerHTML=harita(model,yon);});
window.DADA_KOK={K,bas,kaydirma}; /* fit-uygulama.html kök ekranları buradan alır */
document.addEventListener('DOMContentLoaded',()=>{
  hepsi();
  document.querySelectorAll('[data-tekrar]').forEach(b=>b.addEventListener('click',()=>{const el=document.getElementById(b.dataset.tekrar);
    el.querySelectorAll('.sp').forEach(s=>{s.classList.remove('oynat');void s.offsetWidth;s.classList.add('oynat');});}));
  const kayit=localStorage.getItem('kokOlcek');const set=v=>{document.documentElement.style.setProperty('--olcek',v);
    document.querySelectorAll('.olcek button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.o===v));localStorage.setItem('kokOlcek',v);};
  document.querySelectorAll('.olcek button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.o)));
  set(kayit||'.62');
});
})();
