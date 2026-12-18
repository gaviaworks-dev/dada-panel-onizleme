#!/usr/bin/env python3
"""Listelerdeki satırlardan düzenleme sayfalarının kayıt verisini üretir: <panel>/veri/kayitlar/<modul>-<sayfa>.js
Sayfa ?id= ile açılınca kayit-doldur.js bu veriden doğru kaydın adını, durumunu ve bilinen alanlarını yazar. Kullanım: kayit-uret.py [panel…]"""
import re,glob,os,html,json,sys,collections
GENEL_SOZ={'başlangıç','seviyesi','seviye','kuvvet','dayanıklılık','test','testi','günlük','haftalık','aylık','genel','yeni','orta','ileri'}   # her metinde geçer, başka kaydın izi sayılmaz
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P=sys.argv[1:] or sorted(os.path.basename(x) for x in glob.glob(KOK+'/*-v3') if not x.endswith('ortak-v3'))
tz=lambda t:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t or ''))).strip()
kel=lambda t:set(x for x in re.findall(r'\w+',t.replace('İ','i').replace('I','ı').lower()) if len(x)>3)
for pn in P:
    T=collections.defaultdict(dict);KR=collections.defaultdict(list)
    for f in sorted(glob.glob(f'{KOK}/{pn}/**/*.html',recursive=True)):
        s=open(f).read()
        for tb in re.findall(r'<table\b.*?</table>',s,re.S):
            bas=[tz(x) for x in re.findall(r'<th\b[^>]*>(.*?)</th>',tb,re.S)]
            for r in re.findall(r'<tr\b[^>]*>.*?</tr>',tb,re.S):
                ac=html.unescape(r[:r.index('>')+1]) if '>' in r else ''
                h=None;H2=[]
                for m in re.finditer(r'(?:data-href|href)="([^"?#]+\.html)\?([^"#]*)"',html.unescape(r)):
                    q=re.search(r'(?:^|&)id=([^&]+)',m[2])
                    if q: h=(os.path.normpath(os.path.join(os.path.dirname(f),m[1])),q[1]);break
                if not h or not os.path.exists(h[0]) or h[0]==f: continue
                # kalem satırın ilk bağlantısından başka bir sayfayı açıyorsa (Fit üye: kart + düzenle) aynı kayıt o sayfaya da yazılır
                for a in re.findall(r'<a\b[^>]*>\s*<i\b[^>]*\bfa-pen\b',r):
                    m=re.search(r'href="([^"?#]+\.html)\?([^"#]*)"',html.unescape(a));q=m and re.search(r'(?:^|&)id=([^&]+)',m[2])
                    if not q or q[1]!=h[1]: continue
                    h2=(os.path.normpath(os.path.join(os.path.dirname(f),m[1])),q[1])
                    if h2[0] not in (h[0],f) and os.path.exists(h2[0]): H2.append(h2)
                td=re.findall(r'<td\b[^>]*>(.*?)</td>',r,re.S)
                ad=tz((re.search(r'class="rcp-name"[^>]*>(.*?)</div>',r,re.S) or [0,''])[1]) or tz((re.search(r'data-baslik="([^"]*)"',ac) or [0,''])[1])
                if not ad: continue
                kol={};jet=[]
                for i,t in enumerate(td):
                    if 'row-acts' in t: continue
                    ic=[tz(x) for x in re.findall(r'<(?:span|div|b|a)\b[^>]*class="(?:kb-kisa|rcp-by|pstat[^"]*|kb-tarih|kb-alt-not|tag[^"]*)"[^>]*>(.*?)</(?:span|div|b|a)>',t,re.S)] or ([tz(t)] if i and len(tz(t))<90 else [])
                    ic=[x for x in ic if x and x not in('—','-') and x!=ad];jet+=ic
                    if i<len(bas) and bas[i] and ic and 'rcp-name' not in t: kol[bas[i]]=ic[0]
                by=tz((re.search(r'class="rcp-by"[^>]*>(.*?)</div>',r,re.S) or [0,''])[1])
                img=(re.search(r'<img[^>]*src="([^"]+)"',r) or [0,''])[1]
                if img and not re.match(r'(https?:|data:|/)',img): img=os.path.relpath(os.path.normpath(os.path.join(os.path.dirname(f),img)),os.path.dirname(h[0]))
                k={'a':ad,'b':by,'t':list(dict.fromkeys(jet))[:14],'k':kol,'s':tz((re.search(r'data-ara="([^"]*)"',ac) or [0,''])[1])[:400]}
                if img: k['g']=img
                es=T[h[0]].get(h[1])
                # aynı kişi birden çok tabloda geçerse e-postası yazılı satır seçilir (oturum tablosunda e-posta yok)
                if not es or ('@' in k['b'],len(json.dumps(k)))>('@' in es['b'],len(json.dumps(es))): T[h[0]][h[1]]=k
                for h2 in H2:
                    es=T[h2[0]].get(h2[1])
                    if not es or len(json.dumps(k))>len(json.dumps(es)): T[h2[0]][h2[1]]=k
                if re.search(r'kreatif(-form)?\.html$',h[0]) and 'rk-' not in r[:40]: KR[os.path.dirname(h[0])].append((h[1],k))
    hed=f'{KOK}/{pn}/veri/kayitlar'
    if not T: continue
    os.makedirs(hed,exist_ok=True);n=0
    kre={}
    for L in KR.values():
        for i,k in L: kre.setdefault(i,k)
    for h,R in T.items():
        s=open(h).read();m=re.search(r'<input\b[^>]*data-kayit-adi[^>]*>',s);v=html.unescape((re.search(r'\bvalue="([^"]*)"',m[0]) or [0,''])[1]) if m else ''
        alt=tz((re.search(r'class="ph-sub[^"]*"[^>]*>(.*?)</div>',s,re.S) or [0,''])[1])
        ic=tz(re.sub(r'<(script|template|nav)\b.*?</\1>','',s[s.find('pnl-page-head'):],flags=re.S))+' '+' '.join(html.unescape(x) for x in re.findall(r'value="([^"]*)"',s[s.find('pnl-page-head'):]))
        b=[i for i,k in R.items() if v and k['a']==v] or [i for i,k in R.items() if k['a'] and (k['a'] in alt.split(' · ') or i==alt)] or [i for i,k in R.items() if re.search(r'(?<![\w-])'+re.escape(i)+r'(?![\w-])',ic) and len(i)>4]
        b=b[0] if b else ''
        dig=set().union(*[kel(k['a']+' '+k['b']+' '+k['s']) for x,k in R.items() if x!=b] or [set()]);w=sorted(x for x in kel(v+' '+(R[b]['a'] if b else '')) if x not in dig and x not in GENEL_SOZ) if len(R)>1 else []
        d={'b':b,'a':v,'w':w,'r':R}
        if 'reklam-alan' in os.path.basename(h):
            bul=lambda d:next((r for x,r in T.items() if re.search(d,x)),{})
            kr={};kp={};nk={};KP=bul(r'reklam-kampanya(-form)?\.html$');NK=bul(r'(reklam-satis|reklam)/nokta\.html$|reklam-nokta\.html$') if not pn.startswith('fit') else {}
            for i,k in R.items():
                kod=set([k['a'],i]+re.findall(r'[A-ZÇĞİÖŞÜ0-9]+(?:-[A-ZÇĞİÖŞÜ0-9]+)+',k['s']+' '+' '.join(k['t'])))
                kod={x for x in kod if len(x)>3 and (x.upper()==x or ' ' in x)}
                uy=lambda y:any(re.search(r'(?<![\w-])'+re.escape(x)+r'(?![\w-])',y['s']+' '+' '.join(y['t'])) for x in kod)
                kr[i]=[[x,y['a'],y['b'],' · '.join(y['t'][1:4])] for x,y in kre.items() if uy(y)][:12]
                kp[i]=[[x,y['a'],next((t for t in y['t'] if re.search(r'\d\d\.\d\d\.\d{4}',t)),''),y['k'].get('Durum','')] for x,y in KP.items() if uy(y)][:12]
                if re.search(r'(Görsel|Kapı|Kapak) noktası',k['a']):
                    ab=k['a']+' '+k['b'];tur='Dolap' if 'Dolap' in ab else 'Klinik' if 'Klinik' in ab else 'Tarif' if 'Tarif' in ab else 'Mekân' if 'Mekân' in ab or 'MD-' in ab else '?'
                    nk[i]=[[x,y['a'],next((t for t in y['t'] if 'satılmış' in t),y['b'])] for x,y in NK.items() if y['t'] and y['t'][0].startswith(tur)][:12]
                m=re.search(re.escape(k['b'])+r' (.+?) (?:\d+ yüzey|Bütçe dışı)',k['s']) if k['b'] else None
                if m: k['o']=m[1]
            d['kr']=kr;d['kp']=kp;d['nk']=nk
        ad='-'.join(os.path.relpath(h,f'{KOK}/{pn}').replace('moduller/','').replace('cekirdek/','')[:-5].split('/'))
        open(f'{hed}/{ad}.js','w').write('window.KB_KAYITLAR='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n');n+=1
    print(pn,n,'sayfa',sum(map(len,T.values())),'kayıt · eşi bulunamayan örnek',sum(1 for h in os.listdir(hed) if '{"b":"",' in open(f'{hed}/{h}').read()),'·',sum(os.path.getsize(f'{hed}/{h}') for h in os.listdir(hed))//1024,'KB')
