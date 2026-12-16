/* Dada mobil kökler — ekran çizicileri (statik; veri kok-veri.js'te).
   Her çizici (m) => HTML döndürür; m bir marka nesnesidir. Sayfadaki her
   [data-kok] satırına dört marka (Fit, Gastro, Gourmet, Diyet) yan yana basılır. */
(function(){
const M=window.DADA_MARKA, SIRA=window.DADA_SIRA;

/* ── İkonlar (24×24, çizgi) ── */
const P={
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
share:'<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13"/>',
back:'<path d="m15 18-6-6 6-6"/>',chevR:'<path d="m9 18 6-6-6-6"/>',chevD:'<path d="m6 9 6 6 6-6"/>',
star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
filter:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
sort:'<path d="M3 6h18M6 12h12M10 18h4"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/>',
play:'<path d="M7 4v16l13-8z"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
dumbbell:'<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
utensils:'<path d="M4 2v7a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V2M7 2v20M20 15V2a4 4 0 0 0-4 4v7c0 1.1.9 2 2 2h2Zm0 0v7"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
route:'<circle cx="6" cy="19" r="2.5"/><path d="M8.5 19H17a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h8.5"/><circle cx="18" cy="5" r="2.5"/>',
sparkle:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 3v4M21 5h-4"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.6-3 4.5M12 17.5h.01"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',plus:'<path d="M12 5v14M5 12h14"/>',
tv:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="m17 2-5 5-5-5"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
ticket:'<path d="M2 9a3 3 0 0 1 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',clap:'<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 9V4.5a1.5 1.5 0 0 1 3 0V10M13 9.5V6a1.5 1.5 0 0 1 3 0v6c0 4-2.5 8-7 8-3 0-4.5-1.8-6-4.5L1.6 12.8a1.5 1.5 0 0 1 2.6-1.5L7 14"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
verified:'<path d="M12 2l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/>',
apple:'<path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
};
const ik=(n,s,cls)=>`<svg class="ik ${cls||''}" viewBox="0 0 24 24" style="${s?`width:${s}px;height:${s}px`:''}" aria-hidden="true">${P[n]||P.sparkle}</svg>`;
const ikDolu=(n,s)=>`<svg class="ik dolu" viewBox="0 0 24 24" style="width:${s}px;height:${s}px" aria-hidden="true">${(P[n]||'').replace(/<path /g,'<path ')}</svg>`;
const logo=(m,h,ek)=>`<span class="logo ${ek||''}" style="height:${h}px;width:${Math.round(h*m.oran)}px"></span>`;
const amblem=(m,s,ek)=>`<span class="logo orta ${ek||''}" style="--logo:url('${m.amblem}');width:${s}px;height:${s}px"></span>`;
const bg=u=>`background-image:url('${u}')`;
const vars=m=>`--m:${m.renk};--m-koyu:${m.koyu};--m-derin:${m.derin};--m-tint:${m.tint};--m-cizgi:${m.cizgi};--logo:url('${m.logo}')`;

function tel(m,ic,o){o=o||{};
  return `<div class="tel"><div class="ekran" style="${vars(m)};${o.zemin?`background:${o.zemin}`:''}"><div class="cekirdek"></div>
  <div class="durum ${o.acik?'acik':''}">9:41<span class="sag"><i></i><i></i><i></i></span></div>${ic}<div class="ev-cubugu ${o.evAcik?'acik':''}"></div></div></div>`;
}
/* Alt menü */
function altmenu(m,aktif){aktif=aktif==null?0:aktif;
  return `<nav class="altmenu">${m.nav.map((n,i)=>n[0]==='FAB'
    ?`<div><div class="fab">${ik(n[1],24)}</div><div class="fab-ad">${n[2]}</div></div>`
    :`<div class="og ${i===aktif?'aktif':''}">${ik(n[0],22)}<span>${n[1]}</span></div>`).join('')}</nav>`;
}
function ucubuk(m,tip,o){o=o||{};
  const sol=o.geri?`<div class="ikb">${ik('back',24)}</div>`:logo(m,20);
  const sag=o.sag||`<div class="ikb">${ik('search',22)}</div><div class="ikb">${ik('bell',22)}<span class="say">3</span></div><div class="ikb">${ik('menu',22)}</div>`;
  return `<header class="ucubuk ${tip}">${sol}${o.baslik?`<b style="font-size:16px;margin-left:6px">${o.baslik}</b>`:''}<span class="bosluk"></span>${sag}</header>`;
}

/* ═════════════════════ SPLASH ═════════════════════ */
function kolaj(m,cls){
  const s=[0,1,2].map(c=>`<div class="sp-sutun">${[0,1,2,3,4].map(r=>{const u=m.kolaj[(c*5+r)%m.kolaj.length];return `<div class="sp-karo" style="${bg(u)};animation-delay:${(r*50+c*30)}ms"></div>`}).join('')}</div>`).join('');
  return `<div class="sp-kolaj ${cls||''}">${s}</div>`;
}
const K={};
K['splash-mevcut']=m=>tel(m,`<div class="sp">${kolaj(m)}<div class="sp-perde"></div><div class="sp-isik"></div>
  <div class="sp-logo" style="color:#fff">${logo(m,34,'orta')}</div><div class="sp-cizgi"></div></div>`,{acik:1,evAcik:1});
K['splash-capraz']=m=>tel(m,`<div class="sp">${kolaj(m,'capraz')}<div class="sp-perde"></div><div class="sp-isik"></div>
  <div class="sp-bant"></div><div class="sp-logo capraz" style="color:#fff">${logo(m,34,'orta')}<small>${m.slogan}</small></div><div class="sp-cizgi"></div></div>`,{acik:1,evAcik:1});
K['splash-silme']=m=>tel(m,`<div class="sp" style="background:#211E16"><div class="sw-panel"></div><div class="sw-panel iki"></div>
  <div class="sw-logo" style="color:#fff">${logo(m,38,'orta')}<small>${m.slogan}</small></div></div>`,{acik:1,evAcik:1});
K['splash-sistem']=m=>tel(m,`<div class="sy-alt">${iskeletAna(m)}</div><div class="sy-ust" style="background:${m.renk}"><div class="sy-ikon" style="color:#fff">${amblem(m,112)}</div></div>`,{acik:1});
function iskeletAna(m){
  const b=(w,h,r,ek)=>`<div style="width:${w};height:${h}px;border-radius:${r||8}px;background:#ECEAE6;${ek||''}"></div>`;
  return `<div style="padding:60px 20px 0;display:flex;flex-direction:column;gap:14px">${b('40%',22)}${b('100%',220,14)}${b('60%',18)}
  <div style="display:flex;gap:10px">${b('48%',150,14)}${b('48%',150,14)}</div>${b('70%',18)}${b('100%',90,14)}</div>`;
}

/* ═════════════════════ ONBOARDING ═════════════════════ */
K['onb-karsilama']=m=>{const k=m.karsilama;
  return tel(m,`<div class="ob-kapak foto" style="${bg(k.img)}">
    <div class="ob-kapak-ust">${logo(m,22)}<span class="bosluk"></span><span class="btn cam sm" style="height:36px">${ik('globe',16)} TR</span></div>
    <div class="ob-kapak-alt"><div class="ob-modik">${ik(m.modul[0][0],22)}</div>
      <h2>${k.baslik}</h2><p>${k.metin}</p><div class="ob-kanit">${ik('check',14)} ${k.kanit}</div></div>
    <div class="ob-hilal"></div></div>
  <div class="ob-secici">${m.modul.map((x,i)=>`<div class="${i===0?'aktif':''}">${ik(x[0],22)}<span>${x[1]}</span></div>`).join('')}</div>
  <p class="ob-giris">Hesabın var mı? <b style="color:${m.derin}">Giriş yap</b></p>
  <div class="ob-alt"><span class="btn ikincil">Atla</span><span class="btn birincil" style="flex:1">Tercihlerimi seç</span></div>`,{acik:1});};
K['onb-tercih']=m=>{const t=m.tercih;
  return tel(m,`<div class="ob-tbas foto" style="${bg(t.img)}">
    <div class="ob-tust"><span class="ikb cam">${ik('back',22)}</span><div class="ob-ilerleme"><i class="dolu"></i><i></i><i></i><i></i></div><span class="btn cam sm" style="height:36px">Atla</span></div>
    <div class="ob-tsoru"><small>1 / 4 · ${t.ad}</small><h2>${t.soru}</h2></div></div>
  <div class="panel" style="padding:18px 16px 0">
    <div class="ob-secim">${t.secenek.map((s,i)=>`<div class="ob-kart ${i===1?'secili':''}"><div class="foto" style="${bg(s[1])}"></div><b>${s[0]}</b>${i===1?`<span class="ob-tik">${ik('check',14)}</span>`:''}</div>`).join('')}</div>
    <p style="font-size:13px;font-weight:800;margin:18px 0 8px">Kaçınmak istediklerin</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${t.cip.map((c,i)=>`<span class="cip ${i===0?'secili':''}">${c}</span>`).join('')}</div></div>
  <div class="ob-alt"><span class="btn ikincil">Bu adımı atla</span><span class="btn birincil" style="flex:1">Devam</span></div>`,{acik:1});};
K['onb-izin']=m=>{const z=m.izin;
  return tel(m,`<div class="ob-izin-kapak foto" style="${bg(z.img)}"><div class="ob-hilal"></div><div class="ob-izin-rozet">${ik(z.ik,28)}</div></div>
  <div style="padding:44px 22px 0"><h2 style="font-size:26px;line-height:1.15;margin:0 0 10px;font-weight:800">${z.baslik}</h2>
  <p style="color:var(--murekkep-2);font-size:15px;line-height:1.5;margin:0 0 18px">${z.metin}</p>
  ${z.madde.map(x=>`<div style="display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--cizgi);font-size:14.5px"><span class="avatar" style="width:32px;height:32px">${ik('check',16)}</span>${x}</div>`).join('')}</div>
  <div class="ob-alt"><span class="btn ikincil">Şimdi değil</span><span class="btn birincil" style="flex:1">Bildirimleri aç</span></div>`,{acik:1});};
K['onb-kartlar']=m=>{const t=m.tanitim[0];
  return tel(m,`<div style="padding:58px 20px 0;display:flex;align-items:center">${logo(m,20)}<span style="flex:1"></span><b style="font-size:14px;color:var(--soluk)">Atla</b></div>
  <div class="foto" style="${bg(t[0])};margin:22px 20px 0;height:390px;border-radius:var(--r-kart)"></div>
  <div style="padding:26px 24px 0"><h2 style="font-size:28px;margin:0 0 10px;font-weight:800;line-height:1.1">${t[1]}</h2><p style="margin:0;color:var(--murekkep-2);font-size:15.5px;line-height:1.5">${t[2]}</p></div>
  <div style="position:absolute;left:24px;bottom:120px;display:flex;gap:6px"><i style="width:24px;height:4px;border-radius:2px;background:var(--m)"></i><i style="width:8px;height:4px;border-radius:2px;background:#D9D6D0"></i><i style="width:8px;height:4px;border-radius:2px;background:#D9D6D0"></i></div>
  <div class="ob-alt"><span class="btn birincil genis">İleri</span></div>`);};
K['onb-dene']=m=>tel(m,`<div style="position:absolute;inset:0;filter:saturate(.9)">${anaIc(m,'A')}</div><div class="perde" style="background:rgba(17,14,10,.45)"></div>
  <div class="sheet"><div class="tutamak"></div><span class="avatar" style="width:48px;height:48px;margin-bottom:12px">${ik('bookmark',24)}</span>
  <h3 style="margin:0 0 6px;font-size:21px;font-weight:800">Kaydetmek için hesabını aç</h3>
  <p style="margin:0 0 16px;color:var(--murekkep-2);font-size:14.5px;line-height:1.5">Keşfetmeye üye olmadan devam edebilirsin. Kaydetmek, rezervasyon ve randevu için 10 saniyede hesap aç.</p>
  <span class="btn genis" style="background:#000;color:#fff;margin-bottom:8px">${ikDolu('apple',18)} Apple ile devam et</span>
  <span class="btn ikincil genis" style="margin-bottom:8px">${ik('mail',18)} E-posta ile devam et</span>
  <p style="text-align:center;margin:6px 0 0;font-weight:800;font-size:14px;color:var(--soluk)">Şimdilik keşfetmeye devam et</p></div>`,{acik:1,evAcik:0});

/* ═════════════════════ ANA SAYFA ═════════════════════ */
function anaIc(m,tip){const a=m.ana,o=m.liste1.oge;
  const ray=`<section style="padding:22px 0 0 20px"><div class="baslik-bolum" style="padding-right:20px"><h3>${a.ray}</h3><a>Tümü</a></div>
    <div style="display:flex;gap:12px;overflow:hidden">${o.map(x=>`<div style="width:170px;flex:0 0 auto"><div class="foto" style="${bg(x.img)};height:212px;border-radius:var(--r-kart);position:relative"><span class="etiket beyaz" style="position:absolute;left:8px;top:8px">${x.kat}</span></div>
    <b style="display:block;font-size:15px;margin:8px 0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ad}</b><div class="meta"><span class="yildiz">★</span>${x.puan} · ${x.yer}</div></div>`).join('')}</div></section>`;
  if(tip==='A'){ // kısa hero + raylar (Gastro)
    return `${ucubuk(m,'dolu')}<div style="position:absolute;top:115px;left:0;right:0;bottom:0;overflow:hidden">
    <div class="foto" style="${bg(a.heroImg)};height:330px;position:relative;border-radius:0 0 var(--r-kart) var(--r-kart);overflow:hidden">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,14,10,0) 35%,rgba(17,14,10,.82))"></div>
      <div style="position:absolute;left:20px;right:20px;bottom:24px;color:#fff"><span class="etiket koyu">${ik('clock',13)} ${a.heroEtiket}</span><h2 style="font-size:24px;margin:10px 0 6px;font-weight:800">${a.heroBaslik}</h2><div style="font-size:13px;opacity:.9">${a.heroAlt}</div></div>
      <div style="position:absolute;right:20px;bottom:30px;display:flex;gap:5px"><i style="width:18px;height:4px;border-radius:2px;background:#fff"></i><i style="width:6px;height:4px;border-radius:2px;background:rgba(255,255,255,.5)"></i><i style="width:6px;height:4px;border-radius:2px;background:rgba(255,255,255,.5)"></i></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--m)"></div></div>
    <div style="padding:18px 20px 0;display:flex;gap:8px"><div class="arama">${ik('search',18)} ${a.aramaYer}</div></div>${ray}</div>${altmenu(m,0)}`;
  }
  if(tip==='B'){ // uzun hero + arama paneli (Gourmet)
    return `${ucubuk(m,'saydam')}<div class="foto" style="${bg(a.heroImg)};height:600px;position:relative">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,14,10,.25),rgba(17,14,10,.15) 40%,rgba(17,14,10,.85))"></div>
      <div style="position:absolute;left:20px;right:20px;top:310px;color:#fff"><div style="font-size:12px;font-weight:800;letter-spacing:.08em">${a.heroEtiket}</div><h2 style="font-size:31px;line-height:1.08;margin:8px 0 8px;font-weight:800">${a.heroBaslik}</h2><div style="font-size:13.5px;opacity:.9">${a.heroAlt}</div>
      <div style="display:flex;gap:5px;margin-top:14px"><i style="width:24px;height:4px;border-radius:2px;background:var(--m)"></i><i style="width:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.6)"></i><i style="width:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.6)"></i></div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--m)"></div></div>
    <div class="kart" style="position:absolute;left:16px;right:16px;top:528px;padding:14px;box-shadow:0 10px 28px rgba(33,30,22,.16),inset 0 0 0 1px var(--cizgi)">
      <div style="display:flex;gap:4px;margin-bottom:10px">${a.sekmeler.map((s,i)=>`<span class="etiket ${i===0?'marka':'notr'}" style="height:28px;padding:0 10px">${s}</span>`).join('')}</div>
      <div class="arama">${ik('search',18)} ${a.aramaYer}</div><span class="btn birincil genis" style="margin-top:10px;height:46px">Ara</span></div>${altmenu(m,0)}`;
  }
  // C — Bugün paneli (Diyet)
  const halka=(x,i)=>{const r=30,c=2*Math.PI*r;return `<div style="text-align:center;flex:1"><svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="${r}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="7"/><circle cx="38" cy="38" r="${r}" fill="none" stroke="${i===0?'#fff':i===1?m.cizgi:'#FAC045'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c*x[3]} ${c}" transform="rotate(-90 38 38)"/></svg>
    <div style="font-size:16px;font-weight:800;margin-top:4px">${x[0]}<small style="font-size:11px;font-weight:500"> ${x[1]}</small></div><div style="font-size:11px;opacity:.85">${x[2]}</div></div>`};
  const gun=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
  return `${ucubuk(m,'saydam',{sag:`<div class="ikb">${ik('search',22)}</div><div class="ikb">${ik('bell',22)}<span class="say">2</span></div><div class="ikb">${ik('message',22)}</div><div class="ikb">${ik('menu',22)}</div>`})}
  <div class="foto" style="${bg(a.heroImg)};height:470px;position:relative">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,14,10,.35),rgba(17,14,10,.55) 45%,rgba(17,14,10,.88))"></div>
    <div style="position:absolute;left:20px;right:20px;top:128px;color:#fff"><div style="font-size:12px;font-weight:800;letter-spacing:.08em">${a.heroEtiket}</div><h2 style="font-size:28px;line-height:1.1;margin:8px 0 6px;font-weight:800">${a.heroBaslik}</h2><div style="font-size:13.5px;opacity:.9">${a.heroAlt}</div>
    <div style="display:flex;margin-top:22px">${a.halka.map(halka).join('')}</div></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--m)"></div></div>
  <div style="padding:16px 20px 0"><div style="display:flex;justify-content:space-between">${gun.map((g,i)=>`<div style="text-align:center;width:40px;padding:8px 0;border-radius:var(--r-buton);${i===2?`background:var(--m-tint);color:var(--m-derin)`:''}"><div style="font-size:11px;color:${i===2?'inherit':'var(--soluk)'}">${g}</div><b style="font-size:15px">${14+i}</b></div>`).join('')}</div>
  <div class="kart" style="margin-top:12px;padding:14px;display:flex;gap:12px;align-items:center"><span class="avatar" style="width:44px;height:44px">${ik(m.nav[2][1],22)}</span><div style="flex:1"><b style="font-size:15px">${m.nav[2][2]}</b><div class="meta">${a.ray}</div></div><span class="btn birincil sm">Başla</span></div></div>
  <div class="ipucu" style="bottom:88px"></div>${altmenu(m,0)}`;
}
K['ana-A']=m=>tel(m,anaIc(m,'A'),{acik:1});
K['ana-B']=m=>tel(m,anaIc(m,'B'),{acik:1});
K['ana-C']=m=>tel(m,anaIc(m,'C'),{acik:1});
K['ana-mevcut']=m=>tel(m,anaIc(m,m.ana.tip),{acik:1});

/* ═════════════════════ LİSTE ═════════════════════ */
function kubbe(l){return `<div class="kubbe"><div class="foto" style="${bg(l.img)}"></div><div class="ust-etiket">${l.etiket}</div><h2>${l.baslik}</h2>
  <div class="sayaclar">${l.sayac.map(s=>`<div><b>${s[0]}</b>${s[1]}</div>`).join('')}</div></div>`;}
function aracCubugu(l,seg){return `<div style="display:flex;gap:8px"><div class="arama" style="height:46px">${ik('search',18)} ${l.aramaYer}</div><div class="ikb acik" style="box-shadow:inset 0 0 0 1px var(--cizgi);height:46px;width:46px">${ik('filter',20)}<span class="say" style="background:var(--m);color:#fff">2</span></div></div>
  ${seg?`<div style="display:flex;gap:4px;margin-top:10px;background:#EFEDEA;padding:3px;border-radius:var(--r-buton)">${seg.map((s,i)=>`<span style="flex:1;text-align:center;font-size:13px;font-weight:800;padding:8px 0;border-radius:8px;${i===0?'background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)':'color:var(--soluk)'}">${s}</span>`).join('')}</div>`:''}
  <div class="cip-sira" style="margin-top:10px">${l.cip.map((c,i)=>`<span class="cip ${i===0?'secili':''}">${c[0]} <small>${c[1]}</small></span>`).join('')}</div>`;}
function sonucSatiri(l,gorunum){return `<div style="display:flex;align-items:center;gap:8px;margin:14px 0 12px"><b style="font-size:14px;flex:1">${l.bulunan}</b>
  <span class="cip" style="height:34px">${ik('sort',16)} Önerilen</span>${gorunum?`<span class="ikb acik" style="width:34px;height:34px;box-shadow:inset 0 0 0 1px var(--cizgi)">${ik(gorunum,16)}</span>`:''}</div>`;}
function eylemKarti(e){return `<div class="kart" style="padding:12px 14px;display:flex;gap:12px;align-items:center;margin-top:12px"><span class="avatar" style="width:40px;height:40px">${ik(e[0],20)}</span><div style="flex:1"><b style="font-size:14.5px">${e[1]}</b><div class="meta">${e[2]}</div></div>${ik('chevR',18)}</div>`;}
function medyaKart(x){return `<div><div class="foto" style="${bg(x.img)};aspect-ratio:4/5;border-radius:var(--r-kart);position:relative">
  <span class="etiket beyaz" style="position:absolute;left:8px;top:8px">${x.kat}</span><span class="ikb" style="position:absolute;right:6px;top:6px;width:34px;height:34px;background:rgba(255,255,255,.92);color:var(--murekkep)">${ik('heart',17)}</span></div>
  <b style="display:block;font-size:15px;margin:8px 0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ad}</b>
  <div class="meta"><span class="yildiz">★</span><b style="color:var(--murekkep)">${x.puan}</b>· ${x.yer} · ${x.fiyat}</div>
  <div class="meta" style="margin-top:3px"><span style="color:${x.durum==='Kapalı'?'#B4261A':'#11703C'};font-weight:800">${x.durum}</span>${x.mesafe?` · ${x.mesafe}`:''}</div></div>`;}

K['liste1-A']=m=>{const l=m.liste1;return tel(m,`${ucubuk(m,'saydam')}${kubbe(l)}<div class="panel">${aracCubugu(l)}${eylemKarti(l.eylem)}${sonucSatiri(l,'grid')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 12px">${l.oge.map(medyaKart).join('')}</div></div><div class="ipucu" style="bottom:88px"></div>${altmenu(m,1)}`,{acik:1});};
K['liste1-B']=m=>{const l=m.liste1;return tel(m,`${ucubuk(m,'beyaz',{baslik:l.baslik,geri:1,sag:`<div class="ikb">${ik('search',22)}</div><div class="ikb">${ik('menu',22)}</div>`})}
  <div style="position:absolute;top:115px;left:0;right:0;padding:10px 16px 0;background:#fff;box-shadow:0 1px 0 var(--cizgi);z-index:3"><div class="cip-sira" style="padding-bottom:12px"><span class="cip">${ik('filter',16)} Filtre <small>2</small></span>${l.cip.map((c,i)=>`<span class="cip ${i===1?'secili':''}">${c[0]}</span>`).join('')}</div></div>
  <div style="position:absolute;top:180px;left:0;right:0;padding:14px 16px 0">${l.oge.slice(0,2).map(x=>`<div style="margin-bottom:18px"><div class="foto" style="${bg(x.img)};aspect-ratio:16/10;border-radius:var(--r-kart);position:relative">
    <span class="ikb" style="position:absolute;right:8px;top:8px;width:36px;height:36px;background:rgba(255,255,255,.92);color:var(--murekkep)">${ik('heart',18)}</span>
    <div style="position:absolute;left:10px;bottom:10px;display:flex;gap:4px"><i style="width:16px;height:4px;border-radius:2px;background:#fff"></i><i style="width:5px;height:4px;border-radius:2px;background:rgba(255,255,255,.6)"></i><i style="width:5px;height:4px;border-radius:2px;background:rgba(255,255,255,.6)"></i></div></div>
    <div style="display:flex;justify-content:space-between;margin-top:10px"><b style="font-size:16px">${x.ad}</b><span style="font-size:14px"><span class="yildiz">★</span> <b>${x.puan}</b></span></div>
    <div class="meta" style="margin-top:3px">${x.kat} · ${x.yer} · ${x.fiyat}${x.mesafe?` · ${x.mesafe}`:''}</div></div>`).join('')}</div>
  <span class="btn" style="position:absolute;left:50%;transform:translateX(-50%);bottom:112px;background:var(--murekkep);color:#fff;height:44px;z-index:6">${ik('map',18)} Harita</span>${altmenu(m,1)}`,{});};
K['liste1-C']=m=>{const l=m.liste1;const pin=(x,y,t,a)=>`<span style="position:absolute;left:${x}px;top:${y}px;background:${a?'var(--m-koyu)':'#fff'};color:${a?'#fff':'var(--murekkep)'};font-size:12px;font-weight:800;padding:6px 8px;border-radius:var(--r-etiket);box-shadow:0 2px 8px rgba(0,0,0,.2)">${t}</span>`;
  return tel(m,`<div class="harita"></div>${pin(60,190,l.oge[0].puan+' ★',1)}${pin(210,240,l.oge[1].puan+' ★')}${pin(120,330,l.oge[2].puan+' ★')}${pin(250,380,l.oge[3].puan+' ★')}
  <div style="position:absolute;top:56px;left:16px;right:16px;display:flex;gap:8px;z-index:3"><span class="ikb acik" style="box-shadow:0 2px 10px rgba(0,0,0,.12)">${ik('back',22)}</span><div class="arama" style="box-shadow:0 2px 10px rgba(0,0,0,.12)">${ik('search',18)} ${l.aramaYer}</div></div>
  <div style="position:absolute;top:112px;left:16px;right:0;z-index:3" class="cip-sira">${l.cip.map((c,i)=>`<span class="cip ${i===0?'secili':''}" style="box-shadow:0 2px 8px rgba(0,0,0,.1)">${c[0]}</span>`).join('')}</div>
  <div class="sheet" style="top:440px;padding-top:10px"><div class="tutamak"></div><b style="font-size:15px">${l.bulunan}</b>
  ${l.oge.slice(0,3).map(x=>`<div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--cizgi)"><div class="foto" style="${bg(x.img)};width:84px;height:84px;border-radius:var(--r-kart);flex:0 0 auto"></div><div style="flex:1"><span class="etiket marka">${x.kat}</span><b style="display:block;font-size:15px;margin:5px 0 3px">${x.ad}</b><div class="meta"><span class="yildiz">★</span>${x.puan} · ${x.yer} · ${x.fiyat}</div></div></div>`).join('')}</div>`,{});};

/* Uzman kartı (Diyet kökü) */
function uzmanKart(m,x,i){return `<div class="kart" style="padding:14px;margin-bottom:12px">
  <div style="display:flex;gap:12px"><span class="avatar" style="width:56px;height:56px;font-size:22px">${x.harf}</span>
  <div style="flex:1"><div style="display:flex;align-items:center;gap:5px"><b style="font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ad}</b><span style="color:${m.renk}">${ik('verified',16)}</span></div><div class="meta" style="margin-top:2px">${x.unvan}</div></div>
  <div style="text-align:right"><b style="font-size:16px">${x.fiyat}</b><div class="meta" style="justify-content:flex-end">${x.birim}</div></div></div>
  <div style="display:flex;gap:6px;margin:12px 0 8px;flex-wrap:wrap">${x.cip.map(c=>`<span class="etiket ${c[0]==='+'?'notr':'marka'}">${c}</span>`).join('')}</div>
  <div class="meta">${ik('pin',14)} ${x.meta} <span class="etiket acik-durum" style="height:22px;margin-left:auto">${ik('clock',12)} ${x.saat}</span></div>
  <div style="display:flex;gap:8px;margin-top:12px"><span class="btn ikincil sm" style="flex:1">Profil</span><span class="btn birincil sm" style="flex:1.4">${i===0?'Paket seç':'Randevu'}</span></div></div>`;}
K['liste2-A']=m=>{const l=m.liste2;return tel(m,`${ucubuk(m,'saydam')}${kubbe(l)}<div class="panel">${aracCubugu(l,l.segment)}${eylemKarti(l.eylem)}${sonucSatiri(l,'list')}${l.oge.slice(0,2).map((x,i)=>uzmanKart(m,x,i)).join('')}</div><div class="ipucu" style="bottom:88px"></div>${altmenu(m,4)}`,{acik:1});};
K['liste2-B']=m=>{const l=m.liste2;const slot=['09:00','10:30','14:00','+4'];
  return tel(m,`${ucubuk(m,'beyaz',{baslik:l.baslik,geri:1,sag:`<div class="ikb">${ik('map',22)}</div><div class="ikb">${ik('menu',22)}</div>`})}
  <div style="position:absolute;top:115px;left:0;right:0;bottom:0;padding:12px 16px 0;overflow:hidden">
  <div style="display:flex;gap:8px"><span class="cip">${ik('calendar',16)} Yarın</span><span class="cip">${ik('pin',16)} Online</span><span class="cip">${ik('filter',16)} Filtre</span></div>
  <div style="display:flex;gap:8px;overflow:hidden;margin:12px 0 4px">${['Bugün','Yarın','Çar 18','Per 19','Cum 20'].map((g,i)=>`<span class="etiket ${i===1?'marka':'notr'}" style="height:30px;padding:0 10px">${g}</span>`).join('')}</div>
  ${l.oge.map(x=>`<div style="padding:14px 0;border-bottom:1px solid var(--cizgi)"><div style="display:flex;gap:12px;align-items:center"><span class="avatar" style="width:48px;height:48px;font-size:19px">${x.harf}</span>
    <div style="flex:1"><b style="font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ad}</b><div class="meta">${x.unvan}</div><div class="meta">${x.meta}</div></div><b style="font-size:15px">${x.fiyat}</b></div>
    <div style="display:flex;gap:6px;margin-top:10px">${slot.map(s=>`<span class="btn sm" style="flex:1;height:36px;padding:0;background:${s[0]==='+'?'#fff':'var(--m-tint)'};color:var(--m-derin);box-shadow:inset 0 0 0 1px var(--m-cizgi)">${s}</span>`).join('')}</div></div>`).join('')}</div>${altmenu(m,4)}`,{});};
K['liste2-C']=m=>{const l=m.liste2;return tel(m,`${ucubuk(m,'beyaz',{baslik:l.baslik,geri:1})}<div style="position:absolute;top:115px;left:0;right:0;padding:12px 16px 0">${aracCubugu(l)}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">${l.oge.concat(l.oge[0]).slice(0,4).map(x=>`<div class="kart" style="text-align:center;padding-bottom:12px"><div style="height:56px;background:var(--m-tint)"></div>
  <span class="avatar" style="width:60px;height:60px;margin:-30px auto 8px;font-size:22px;box-shadow:0 0 0 3px #fff;background:#fff">${x.harf}</span><b style="display:block;font-size:14px;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ad.replace(/^(Uzm\. )?Dyt\. |^Şef /,'')}</b>
  <div class="meta" style="justify-content:center;margin:2px 0 8px;padding:0 6px">${x.unvan.split(' · ')[0]}</div><span class="etiket marka">${x.cip[0]}</span><div class="meta" style="justify-content:center;margin-top:8px"><b style="color:var(--murekkep)">${x.fiyat}</b>/${x.birim}</div></div>`).join('')}</div></div>${altmenu(m,4)}`,{});};

/* ═════════════════════ DETAY ═════════════════════ */
function detayKapak(m,d,h){return `<div class="foto" style="${bg(d.img)};height:${h||400}px;position:relative;color:#fff">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,14,10,.45),rgba(17,14,10,.1) 35%,rgba(17,14,10,.85))"></div>
  <div style="position:absolute;left:20px;right:20px;bottom:42px"><div style="font-size:12.5px;font-weight:800;letter-spacing:.04em;opacity:.95">${d.etiket}</div><h2 style="font-size:29px;line-height:1.08;margin:6px 0 10px;font-weight:800">${d.ad}</h2>
  <div style="display:flex;gap:6px;flex-wrap:wrap">${d.kapsul.map(k=>`<span class="etiket koyu" style="background:rgba(255,255,255,.18);backdrop-filter:blur(6px)">${k}</span>`).join('')}</div></div></div>`;}
const detayUst=m=>ucubuk(m,'saydam',{geri:1,sag:`<div class="ikb">${ik('heart',22)}</div><div class="ikb">${ik('share',22)}</div><div class="ikb">${ik('menu',22)}</div>`});
function eylemCubuk(d){return `<div class="eylem-cubuk">${d.ikon.map(x=>`<span class="ikb" title="${x[1]}">${ik(x[0],20)}</span>`).join('')}<span class="btn birincil" style="flex-direction:column;gap:0;line-height:1.1">${d.cta}<small style="font-weight:500;font-size:11.5px;opacity:.85">${d.ctaAlt}</small></span></div>`;}
K['detay1-A']=m=>{const d=m.detay1;return tel(m,`${detayUst(m)}${detayKapak(m,d)}<div class="panel" style="padding-top:16px">
  <div class="kart" style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding:12px 0">${d.ozet.map((o,i)=>`<div style="${i?'border-left:1px solid var(--cizgi)':''}"><div class="meta" style="justify-content:center">${o[0]}</div><b style="font-size:15px">${o[1]}</b></div>`).join('')}</div>
  <div class="cip-sira" style="margin-top:12px">${d.ozellik.map(o=>`<span class="cip">${o}</span>`).join('')}</div>
  <div class="sekmeler" style="margin-top:12px">${d.sekme.map((s,i)=>`<span class="${i===0?'aktif':''}">${s}</span>`).join('')}</div>
  <p style="font-size:14.5px;line-height:1.55;color:var(--murekkep-2);margin:14px 0 0">${d.aciklama}</p></div>${eylemCubuk(d)}`,{acik:1});};
K['detay1-B']=m=>{const d=m.detay1;return tel(m,`${ucubuk(m,'saydam',{geri:1,sag:`<div class="ikb">${ik('share',22)}</div><div class="ikb">${ik('heart',22)}</div>`})}
  <div class="foto" style="${bg(d.galeri[0])};height:330px;position:relative"><span class="etiket koyu" style="position:absolute;right:16px;bottom:14px">1 / 24</span></div>
  <div style="display:flex;gap:4px;padding:4px 0 0">${d.galeri.slice(1).concat(d.galeri[0]).map(g=>`<div class="foto" style="${bg(g)};flex:1;height:64px"></div>`).join('')}</div>
  <div style="padding:16px 20px 0"><div class="meta">${d.etiket}</div><h2 style="font-size:25px;margin:4px 0 6px;font-weight:800">${d.ad}</h2><div class="meta"><span class="yildiz">★</span><b style="color:var(--murekkep)">${d.ozet[0][1]}</b> · ${d.kapsul.slice(1).join(' · ')}</div>
  <div class="cip-sira" style="margin:14px 0 0">${['Hakkında','Olanaklar','Yorumlar','Konum','Benzerler'].map((s,i)=>`<span class="cip ${i===0?'secili':''}" style="height:34px">${s}</span>`).join('')}</div>
  <p style="font-size:14.5px;line-height:1.55;color:var(--murekkep-2);margin:14px 0 0">${d.aciklama}</p></div>
  <div class="eylem-cubuk"><div style="flex:1"><b style="font-size:16px">${d.ozet[1][1]}</b><div class="meta">${d.ozet[2][0]}: ${d.ozet[2][1]}</div></div><span class="btn birincil" style="flex:0 0 auto">${d.cta}</span></div>`,{acik:1});};
K['detay1-C']=m=>{const d=m.detay1;return tel(m,`${ucubuk(m,'beyaz',{geri:1,baslik:'',sag:`<div class="ikb">${ik('heart',22)}</div><div class="ikb">${ik('share',22)}</div>`})}
  <div style="position:absolute;top:115px;left:0;right:0;padding:12px 16px 0">
  <div style="display:flex;gap:12px"><div class="foto" style="${bg(d.img)};width:96px;height:96px;border-radius:var(--r-kart);flex:0 0 auto"></div><div><span class="etiket marka">${d.etiket.split(' · ')[0]}</span><h2 style="font-size:21px;margin:6px 0 4px;font-weight:800;line-height:1.15">${d.ad}</h2><div class="meta"><span class="yildiz">★</span>${d.ozet[0][1]} · ${d.kapsul[1]}</div></div></div>
  <div class="kart" style="margin-top:16px;padding:14px"><b style="font-size:15px">${d.cta}</b><div class="meta" style="margin:2px 0 12px">${d.ctaAlt}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${d.saat.map((s,i)=>`<span class="btn sm" style="height:44px;background:${i===0?'var(--m-koyu)':'var(--m-tint)'};color:${i===0?'#fff':'var(--m-derin)'}">${s}</span>`).join('')}</div></div>
  ${m.konum?`<div class="kart" style="margin-top:12px;overflow:hidden"><div class="harita" style="position:relative;height:120px"></div><div style="padding:12px 14px;display:flex;align-items:center;gap:10px">${ik('pin',18)}<div style="flex:1"><b style="font-size:14px">${d.kapsul[1]}</b><div class="meta">${d.ozet[2][0]}: ${d.ozet[2][1]}</div></div><span class="btn ikincil sm">Yol tarifi</span></div></div>`
   :`<div class="kart" style="margin-top:12px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding:12px 0">${d.ozet.map((o,i)=>`<div style="${i?'border-left:1px solid var(--cizgi)':''}"><div class="meta" style="justify-content:center">${o[0]}</div><b style="font-size:15px">${o[1]}</b></div>`).join('')}</div><p style="font-size:14px;line-height:1.55;color:var(--murekkep-2);margin:12px 2px 0">${d.aciklama}</p>`}
  <div class="cip-sira" style="margin-top:12px">${d.ozellik.map(o=>`<span class="cip">${o}</span>`).join('')}</div></div>`,{});};

/* Uzman profili */
K['detay2-A']=m=>{const d=m.detay2,x=m.liste2.oge[0];return tel(m,`${detayUst(m)}<div class="foto" style="${bg(d.kapakImg)};height:300px;position:relative;color:#fff">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,14,10,.45),rgba(17,14,10,.2) 40%,rgba(17,14,10,.85))"></div>
  <div style="position:absolute;left:20px;right:20px;bottom:40px"><div style="font-size:12.5px;font-weight:800;letter-spacing:.04em">${d.etiket.toUpperCase()}</div><h2 style="font-size:26px;margin:6px 0 4px;font-weight:800">${d.baslik}</h2><div style="font-size:13.5px;opacity:.9">${d.alt}</div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--m)"></div></div>
  <div class="panel" style="padding-top:16px">${uzmanKart(m,x,0).replace(/<div style="display:flex;gap:8px;margin-top:12px">[\s\S]*?<\/div><\/div>$/,'</div>')}
  <h3 style="font-size:17px;margin:16px 0 10px;font-weight:800">Paket seç</h3>
  ${d.paket.slice(0,2).map((p,i)=>`<div class="kart" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;gap:10px;${i===1?'box-shadow:inset 0 0 0 2px var(--m)':''}"><div style="flex:1"><b style="font-size:14.5px">${p[0]}</b> ${p[3]?`<span class="etiket marka" style="height:20px;font-size:11px">${p[3]}</span>`:''}<div class="meta">${p[1]}</div></div><b style="font-size:15px">${p[2]}</b></div>`).join('')}</div>
  <div class="eylem-cubuk"><div style="flex:1"><div class="meta">${d.paket[1][0]}</div><b style="font-size:16px">${d.paket[1][2]}</b></div><span class="btn birincil" style="flex:0 0 auto">Saat seç</span></div>`,{acik:1});};
K['detay2-B']=m=>{const d=m.detay2,x=m.liste2.oge[0];return tel(m,`${ucubuk(m,'beyaz',{geri:1,baslik:'',sag:`<div class="ikb">${ik('share',22)}</div><div class="ikb">${ik('heart',22)}</div>`})}
  <div style="position:absolute;top:115px;left:0;right:0;padding:14px 16px 0">
  <div style="display:flex;gap:14px;align-items:center"><span class="avatar" style="width:72px;height:72px;font-size:28px">${x.harf}</span><div style="flex:1"><div style="display:flex;gap:5px;align-items:center"><b style="font-size:18px">${x.ad}</b><span style="color:${m.renk}">${ik('verified',17)}</span></div><div class="meta">${x.unvan}</div><div class="meta">${ik('pin',14)} ${x.meta}</div></div></div>
  <div class="kart" style="margin-top:16px;padding:14px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:15px">Müsait saatler</b><span class="meta">${x.fiyat} / ${x.birim}</span></div>
  <div style="display:flex;gap:6px;margin:12px 0">${d.gun.map((g,i)=>`<span style="flex:1;text-align:center;padding:8px 0;border-radius:var(--r-buton);font-size:12.5px;font-weight:800;${i===1?'background:var(--m-koyu);color:#fff':'background:#F4F2EF;color:var(--murekkep-2)'}">${g.replace(' ','<br>')}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${d.saat.map((s,i)=>`<span class="btn sm" style="height:40px;padding:0;background:${i===2?'var(--m-tint)':'#fff'};color:var(--m-derin);box-shadow:inset 0 0 0 ${i===2?2:1}px ${i===2?'var(--m)':'var(--m-cizgi)'}">${s}</span>`).join('')}</div></div>
  <h3 style="font-size:16px;margin:16px 0 6px;font-weight:800">Hakkında</h3><p style="margin:0;font-size:14px;line-height:1.55;color:var(--murekkep-2)">${d.hakkinda}</p></div>
  <div class="eylem-cubuk"><div style="flex:1"><div class="meta">Sal 17 · ${d.saat[2]}</div><b style="font-size:15px">${d.paket[0][0]} · ${d.paket[0][2]}</b></div><span class="btn birincil" style="flex:0 0 auto">Randevu al</span></div>`,{});};
K['detay2-C']=m=>{const d=m.detay2,x=m.liste2.oge[0];return tel(m,`${ucubuk(m,'saydam',{geri:1,sag:`<div class="ikb">${ik('share',22)}</div><div class="ikb">${ik('menu',22)}</div>`})}
  <div class="foto" style="${bg(d.kapakImg)};height:210px;filter:saturate(.9)"><div style="height:100%;background:linear-gradient(180deg,rgba(17,14,10,.4),rgba(17,14,10,.6))"></div></div>
  <div style="padding:0 20px;margin-top:-44px;position:relative"><span class="avatar" style="width:88px;height:88px;font-size:34px;background:#fff;box-shadow:0 0 0 4px #fff,0 6px 16px rgba(0,0,0,.12)">${x.harf}</span>
  <div style="display:flex;gap:5px;align-items:center;margin-top:12px"><b style="font-size:21px">${x.ad}</b><span style="color:${m.renk}">${ik('verified',18)}</span></div><div class="meta">${x.unvan} · ${x.meta}</div>
  <div style="display:flex;gap:8px;margin-top:14px"><span class="btn birincil sm" style="flex:1">Randevu al</span><span class="btn ikincil sm">${ik('message',18)}</span><span class="btn ikincil sm">${ik('heart',18)}</span></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);margin-top:14px;text-align:center" class="kart">${[['Deneyim',x.unvan.split(' · ')[1]],['Danışan','140+'],['Yanıt','2 sa']].map((o,i)=>`<div style="padding:10px 0;${i?'border-left:1px solid var(--cizgi)':''}"><b style="font-size:15px">${o[1]}</b><div class="meta" style="justify-content:center">${o[0]}</div></div>`).join('')}</div></div>
  <div class="sekmeler" style="margin:12px 10px 0">${d.sekme.map((s,i)=>`<span class="${i===0?'aktif':''}">${s}</span>`).join('')}</div>
  <p style="padding:0 20px;font-size:14.5px;line-height:1.55;color:var(--murekkep-2)">${d.hakkinda}</p>
  <div style="padding:0 20px">${d.paket.map((p,i)=>`<div class="kart" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;gap:10px"><div style="flex:1"><b style="font-size:14.5px">${p[0]}</b><div class="meta">${p[1]}</div></div><b style="font-size:15px">${p[2]}</b></div>`).join('')}</div>`,{acik:1});};

/* ═════════════════════ SIDE MENÜ ═════════════════════ */
function menuIcerik(m,uye,ekosistem){
  const kart=uye?`<div class="sm-kart"><div style="display:flex;gap:10px;align-items:center"><span class="avatar" style="width:40px;height:40px">${m.uye.harf}</span><div style="flex:1"><b style="font-size:15px">${m.uye.ad}</b><div class="meta">${m.uye.alt}</div></div><b style="font-size:13px;color:var(--m-derin)">Profilim ›</b></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px">${m.kisayol.map(k=>`<span style="display:flex;gap:7px;align-items:center;background:#fff;border-radius:var(--r-buton);padding:9px 10px;font-size:12.5px;font-weight:800;box-shadow:inset 0 0 0 1px var(--cizgi)">${ik(k[0],16)}${k[1]}</span>`).join('')}</div></div>`
   :`<div class="sm-kart"><b style="font-size:17px">Merhaba</b><p style="margin:4px 0 12px;font-size:13.5px;color:var(--murekkep-2);line-height:1.45">Kaydetmek, takip etmek ve kişisel öneriler için giriş yap.</p><div style="display:flex;gap:8px"><span class="btn birincil sm" style="flex:1;height:44px">Giriş Yap</span><span class="btn ikincil sm" style="flex:1;height:44px">Üye Ol</span></div></div>`;
  const satir=(x,i)=>{const alt=x[2];return `<div class="sm-satir ${i===0?'aktif':''}">${ik(x[0],18)}<span>${x[1]}</span>${alt?ik(i===1?'chevD':'chevR',16):''}</div>${alt&&i===1?`<div class="sm-alt">${alt.map(a=>`<div>${a}</div>`).join('')}</div>`:''}`;};
  const eko=ekosistem?`<div class="sm-blok"><div style="font-size:11.5px;font-weight:800;letter-spacing:.06em;color:var(--soluk);padding:6px 6px 8px">DADA AİLESİ</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${SIRA.map(k=>{const b=M[k];return `<div style="text-align:center;font-size:11px;font-weight:800;opacity:${b===m?.45:1}"><span style="display:grid;place-items:center;width:48px;height:48px;margin:0 auto 5px;border-radius:var(--r-buton);background:${b.renk};color:#fff"><span class="logo orta" style="--logo:url('${b.amblem}');width:28px;height:28px"></span></span>${b.ad.replace('Dada','')}</div>`}).join('')}</div></div>`:'';
  return `<div style="display:flex;align-items:center;padding:58px 16px 12px 20px">${logo(m,24)}<span style="flex:1"></span><span class="ikb" style="box-shadow:inset 0 0 0 1px var(--cizgi)">${ik('x',20)}</span></div>
  <div style="padding:0 14px;display:flex;flex-direction:column;gap:10px">${kart}
  <div class="sm-blok">${m.menu.map(satir).join('')}</div>${eko}
  <div class="sm-blok">${m.vurgu.map(v=>`<div class="sm-satir" style="color:var(--m-derin)">${ik(v[0],18)}<span>${v[1]}</span></div>`).join('')}<div class="sm-satir">${ik('help',18)}<span>Görüş bildir</span></div></div>
  <div style="display:flex;gap:8px;align-items:center;font-size:12.5px;color:var(--soluk);padding:4px 6px 0">${ik('globe',16)} Türkçe · English <span style="flex:1"></span>Yasal · Künye</div></div>`;
}
K['menu-mevcut']=m=>tel(m,`<div style="position:absolute;inset:0">${anaIc(m,m.ana.tip)}</div><div class="perde"></div><aside class="cekmece sag">${menuIcerik(m,false,false)}</aside>`,{acik:1});
K['menu-A']=m=>tel(m,`<div style="position:absolute;inset:0">${anaIc(m,m.ana.tip)}</div><div class="perde"></div><aside class="cekmece sag">${menuIcerik(m,true,true)}</aside>`,{acik:1});
K['menu-B']=m=>tel(m,`<div style="position:absolute;inset:0">${anaIc(m,m.ana.tip)}</div><div class="perde"></div><aside class="cekmece sol">${menuIcerik(m,true,true)}</aside>`,{acik:1});
K['menu-C']=m=>{const grup=(b,ss)=>`<div style="font-size:12px;font-weight:800;letter-spacing:.06em;color:var(--soluk);margin:18px 4px 8px">${b}</div><div class="kart">${ss.map((s,i)=>`<div style="display:flex;align-items:center;gap:12px;padding:0 14px;height:50px;${i?'border-top:1px solid var(--cizgi)':''};font-size:14.5px">${ik(s[0],18)}<span style="flex:1">${s[1]}</span>${ik('chevR',16)}</div>`).join('')}</div>`;
  return tel(m,`<div style="padding:58px 16px 0"><div style="display:flex;align-items:center;gap:12px"><span class="avatar" style="width:56px;height:56px;font-size:22px">${m.uye.harf}</span><div style="flex:1"><b style="font-size:19px">${m.uye.ad}</b><div class="meta">${m.uye.alt}</div></div><span class="ikb" style="box-shadow:inset 0 0 0 1px var(--cizgi)">${ik('settings',20)}</span></div>
  ${grup('KISAYOLLAR',m.kisayol.slice(0,3))}${grup('KEŞFET',m.menu.slice(1,4).map(x=>[x[0],x[1]]))}${grup('DADA AİLESİ',SIRA.filter(k=>M[k]!==m).map(k=>['globe',M[k].ad]))}</div>${altmenu(m,4)}`);};

/* ── Sayfaya bas ── */
function bas(el){
  const f=K[el.dataset.kok]; if(!f){el.textContent='Çizici yok: '+el.dataset.kok;return;}
  const alt=el.dataset.alt||'';
  el.innerHTML=SIRA.map(k=>{const m=M[k];let a=alt;
    if(alt.indexOf('.')>0){a=alt.split('.').reduce((o,p)=>o&&o[p],m)||'';}
    return `<div class="tel-kutu"><div class="tel-ad"><i style="background:${m.renk}"></i>${m.ad}${a?` <span>· ${a}</span>`:''}</div>${f(m)}</div>`;}).join('');
}
window.DadaKok={bas,K,M};
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-kok]').forEach(bas);
  document.querySelectorAll('[data-tekrar]').forEach(b=>b.addEventListener('click',()=>{const t=document.getElementById(b.dataset.tekrar);if(t)bas(t);}));
  const kayit=localStorage.getItem('dadaKokOlcek'); if(kayit) document.documentElement.style.setProperty('--olcek',kayit);
  document.querySelectorAll('.olcek button').forEach(b=>{b.setAttribute('aria-pressed',String((kayit||'.74')===b.dataset.o));
    b.addEventListener('click',()=>{document.documentElement.style.setProperty('--olcek',b.dataset.o);localStorage.setItem('dadaKokOlcek',b.dataset.o);
      document.querySelectorAll('.olcek button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});});
});
})();
