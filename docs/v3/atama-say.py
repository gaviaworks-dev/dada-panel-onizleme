#!/usr/bin/env python3
"""Şablonların danışan sayısı tek kaynaktan: <panel>/program/atamalar.html satırları.
index.html (sayı, adlar, arama metni, üst kartlar), sablon.html (Yayın kartı) ve veri/kayitlar/program-sablon.js buradan yazılır.
atamalar.html hiç değişmez. Kullanım: atama-say.py [--denetle]   (--denetle yazmaz, fark varsa 1 ile çıkar)"""
import re,json,os,sys,html
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); DENET='--denetle' in sys.argv; FARK=[]
PANEL={'fit-antrenor-v3':('data-program',r'<script type="application/json" id="dpKayitlar">','dl'),'diet-diyetisyen-v3':('data-plan',r'<script type="application/json" data-kayitlar>','o')}
oku=lambda p:open(os.path.join(KOK,p),encoding='utf-8').read()
def yaz(p,s):
    if s==oku(p): return
    FARK.append(p)
    if not DENET: open(os.path.join(KOK,p),'w',encoding='utf-8').write(s)
oz=lambda r,a:html.unescape((re.search(r'\s%s="([^"]*)"'%a,r) or ['',''])[1])
satirlar=lambda s:re.findall(r'<tr data-satir=.*?</tr>',re.sub(r'<template.*?</template>','',s,flags=re.S),re.S)
def tek(p,s,n,ne):
    if n!=1: sys.exit(f'{p}: "{ne}" beklenen yerde yok ({n}); sayfa yapısı değişmiş')
    return s
for pn,(anah,kap,ozet) in PANEL.items():
    A={}; DUR={}; hepsi=0
    for r in satirlar(oku(pn+'/program/atamalar.html')):
        if oz(r,'data-durum')=='cop': continue
        hepsi+=1; DUR[oz(r,'data-durum')]=DUR.get(oz(r,'data-durum'),0)+1
        kisa=oz(r,'data-baslik'); u=re.search(r'>%(\d+)<',r)
        A.setdefault(oz(r,anah),[]).append((oz(r,'data-danisan'),kisa,oz(r,'data-danisan-ad') or kisa,int(u[1]) if u else None))
    def say(k):
        L=A.get(k,[]); d={x[0]:x for x in L}; u=[x[3] for x in L if x[3] is not None]   # danışan bir kez sayılır
        return f'{len(d)} danışan',[x[1] for x in d.values()],[x[2] for x in d.values()],f'%{round(sum(u)/len(u))}' if u else '—'
    # liste
    p=pn+'/program/index.html'; s=oku(p); TAR={}; VAR=[]
    for r in satirlar(s):
        k=oz(r,'data-satir'); n,kisa,tam,_=say(k); VAR.append(k); TAR[k]=re.search(r'class="kb-tarih">([^<]*)',r)[1]; y=r
        y,c=re.subn(r'(<span class="kb-kisa">)\d+ danışan(</span>(?: <span class="kb-alt-not">)?)([^<]*)',lambda m:m[1]+n+m[2]+(html.escape(', '.join(kisa)) if 'kb-alt-not' in m[2] else m[3]),y); tek(p,y,c,k+' sayısı')
        adli='kb-alt-not">'+html.escape(', '.join(kisa)) in y
        y,c=re.subn(r'(data-ara="[^"]*?)\d+ danışan (.*?)(Aktif|Yayında|Taslak|Arşiv)( [^"]*")',lambda m:m[1]+n+' '+(html.escape(', '.join(tam))+' ' if adli and tam else '')+m[3]+m[4],y,count=1); tek(p,y,c,k+' arama metni')
        s=s.replace(r,y)
    if set(A)-set(VAR): sys.exit(f'{p}: atamada geçen şablon listede yok: {set(A)-set(VAR)}')
    s,c=re.subn(r'(<div class="kpi-num">)\d+(</div><div class="kpi-lbl">Süren )',lambda m:m[1]+str(DUR.get('suruyor',0))+m[2],s); tek(p,s,c,'Süren kartı')
    s=re.sub(r'Toplam \d+ atama',f'Toplam {hepsi} atama',s); s=re.sub(r'(<div class="kpi-delta sade">)\d+ planlandı',lambda m:m[1]+f"{DUR.get('planlandi',0)} planlandı",s); yaz(p,s)
    # düzenleme sayfası: kendi örneği + öbür kayıtlar
    p=pn+'/program/sablon.html'; s=oku(p); ilk=next(k for k in VAR if k not in json.loads(re.search(kap+r'(.*?)</script>',s,re.S)[1]))
    for ad,v in (('Atama',say(ilk)[0]),('Ortalama uyum',say(ilk)[3]),('Son güncelleme',TAR[ilk])): s,c=re.subn(r'(<dt>%s</dt><dd>)[^<]*'%ad,lambda m:m[1]+v,s); tek(p,s,c,ad)
    def kayit(m):
        d=json.loads(m[2])
        for k,v in d.items(): v.setdefault(ozet,{}).update({'Atama':say(k)[0],'Ortalama uyum':say(k)[3],'Son güncelleme':TAR[k]})
        return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+m[3]
    s,c=re.subn('('+kap+r')(.*?)(</script>)',kayit,s,flags=re.S); yaz(p,tek(p,s,c,'kayıt verisi'))
    # kayıt özeti (kayit-uret.py çıktısı)
    p=pn+'/veri/kayitlar/program-sablon.js'; s=oku(p); bas,son='window.KB_KAYITLAR=',s[len(s.rstrip().rstrip(';')):]; d=json.loads(s[len(bas):len(s)-len(son)])
    for k,v in d['r'].items():
        if k in VAR:
            n=say(k)[0]; v['t']=[n if re.fullmatch(r'\d+ danışan',x) else x for x in v['t']]; v['k']['Atama']=n; v['s']=re.sub(r'\d+ danışan',n,v['s'])
    yaz(p,bas+json.dumps(d,ensure_ascii=False,separators=(',',':'))+son)
    print(pn,hepsi,'atama ·',' · '.join(f'{k}: {say(k)[0]} {say(k)[3]}' for k in VAR))
print('fark' if DENET else 'yazıldı',FARK or 'yok'); sys.exit(1 if DENET and FARK else 0)
