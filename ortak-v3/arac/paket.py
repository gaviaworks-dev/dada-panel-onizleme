# yayın kopyasındaki paneli masaüstüne kendi başına açılan klasör + zip olarak koyar. kullanım: paket.py <panel> …
import os,re,sys,glob,shutil,subprocess,tempfile,html
Y=os.path.abspath('../dada-panel-onizleme-v3-yayin');H=os.path.expanduser("~/Desktop/DadaMentor")
W='https://gaviaworks-dev.github.io/dada-panel-onizleme/'
AD={'fit-site':('DadaFit','DadaFit-Public-Site'),
'gastro-admin-v3':('DadaGastro','DadaGastro-Yonetim-Paneli'),
'gastro-reklamveren-v3':('DadaGastro','DadaGastro-Reklam-Is-Birligi'),
'gourmet-admin-v3':('DadaGourmet','DadaGourmet-Yonetim-Paneli'),
'gourmet-reklamveren-v3':('DadaGourmet','DadaGourmet-Reklam-Is-Birligi'),
'fit-admin-v3':('DadaFit','DadaFit-Yonetim-Paneli'),
'fit-reklamveren-v3':('DadaFit','DadaFit-Reklam-Is-Birligi'),
'diet-admin-v3':('DadaDiet','DadaDiet-Yonetim-Paneli'),
'diet-reklamveren-v3':('DadaDiet','DadaDiet-Reklam-Is-Birligi'),
'gourmet-isletme-v3':('DadaGourmet','DadaGourmet-Isletme-Paneli'),
'fit-isletme-v3':('DadaFit','DadaFit-Spor-Salonu-Paneli'),
'fit-antrenor-v3':('DadaFit','DadaFit-Antrenor-Paneli'),
'diet-diyetisyen-v3':('DadaDiet','DadaDiet-Diyetisyen-Paneli')}
K=sorted([d for d in os.listdir(Y) if os.path.isdir(Y+'/'+d) and not d.startswith('.')],key=len,reverse=True)
DIS=re.compile(r'((?:\.\./)+)('+'|'.join(map(re.escape,K))+r')/([^"\'?#<>()\s\\,|]*)')
BURA=os.path.dirname(os.path.abspath(__file__))
YER=re.compile(r'(?<![\w$.])(?:(?:window|self|document)\.)?location(?=\.(?:href|assign|replace|reload|search|hash|pathname|origin|protocol|host|hostname|toString)\b)')
def duzle(k,ad,R):
    # Safari diskten açılan sayfada yalnız sayfanın kendi klasörünü okur: bütün sayfalar Sayfalar/ içinde yan yana, dosyaları Sayfalar/<panel>/ altında
    import json
    P=sorted(os.path.relpath(f,R) for f in glob.glob(R+'/**/*.html',recursive=True) if not re.match(r'(dis|assets|veri|tema)/',os.path.relpath(f,R)))
    D={};var=set()
    for p in sorted(P,key=lambda p:p.endswith('/index.html')):
        a=re.sub(r'/index\.html$','.html',p).replace('/','__')
        if a in var: a=p.replace('/','__')
        var.add(a);D[p]=a
    oku=lambda f:open(f,encoding='utf-8',errors='surrogateescape',newline='').read()
    def yaz(f,s): open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(s)
    for f in glob.glob(R+'/**/*.js',recursive=True):
        s=oku(f);e=YER.sub('__L',s)
        if e!=s: yaz(f,e)
    S=R+'/Sayfalar';K=S+'/'+k;ic=os.listdir(R);os.makedirs(K)
    for x in ic: shutil.move(R+'/'+x,K+'/'+x)
    # dış görseller: $X/gorsel/harita.json (adres → dosya) varsa pakete girer, internet yoksa duz.js onları koyar
    G={};hj=os.environ['X']+'/gorsel/harita.json'
    if os.path.isfile(hj):
        tum='\n'.join(oku(f) for f in glob.glob(K+'/**/*',recursive=True) if f.endswith(('.html','.js','.json'))).replace('&amp;','&').replace('\\/','/')
        for u,g in json.load(open(hj)).items():
            if u in tum: G[u]=g;os.makedirs(K+'/dis/gorsel',exist_ok=True);shutil.copy2(os.environ['X']+'/gorsel/'+g,K+'/dis/gorsel/'+g)
    yaz(K+'/duz.js','window.__DZ='+json.dumps({'panel':k,'ben':'','sayfa':D,'gorsel':G},ensure_ascii=False,separators=(',',':'))+';__DZ.ben=document.currentScript.getAttribute("data-ben");\n'+oku(BURA+'/duz.js'))
    for p,a in D.items():
        s=YER.sub('__L',oku(K+'/'+p));b=k+'/'+(os.path.dirname(p)+'/' if '/' in p else '')
        kok='../'*p.count('/')
        s=re.sub(r'(<meta http-equiv="refresh" content="\d+;\s*url=)([^"]+)',lambda m:m[1]+kok+'../'+D.get(os.path.normpath(os.path.join(os.path.dirname(p),m[2])),m[2]),s)
        s,n=re.subn(r'(<head>)','\\1<base href="'+b+'"><script src="'+kok+'duz.js" data-ben="'+p+'"></script>',s,count=1);assert n,p
        os.remove(K+'/'+p);yaz(S+'/'+a,s)
    for r,d,f in os.walk(K,topdown=False):
        if not os.listdir(r): os.rmdir(r)
    g=D.get('hesap/giris.html') or D.get('giris.html') or D['index.html']
    m=re.search(r'url=([^"]+)',oku(S+'/'+D['index.html']))
    if m: g=os.path.basename(m[1])
    bas=ad.replace('-',' ')
    yaz(R+'/index.html','<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=Sayfalar/'+g+'"><title>'+bas+'</title></head><body><a href="Sayfalar/'+g+'">'+bas+'</a></body></html>\n')
    yaz(R+'/BENIOKU.txt',bas+' · internetsiz kopya\n\nindex.html paneli açar. Sayfalar klasöründeki her .html dosyası tek başına çift tıklanıp da açılır (Safari ve Chrome).\nSayfalar/'+k+' klasöründe yazı tipleri, görseller ve kodlar durur; taşımayın, adını değiştirmeyin.\n')
for k in sys.argv[1:]:
    gr,ad=AD[k];T=tempfile.mkdtemp(prefix=k+'-',dir=os.environ['X']);R=T+'/'+ad;shutil.copytree(Y+'/'+k,R,ignore=shutil.ignore_patterns('.DS_Store','__pycache__','BENIOKU.md','araclar'))
    al=set();web=0;eksik=set()
    for f in glob.glob(R+'/**/*',recursive=True):
        if not f.endswith(('.html','.js','.css','.json')): continue
        s=open(f,encoding='utf-8',errors='surrogateescape',newline='').read();rel=os.path.relpath(f,R);der=rel.count('/')
        def d(m):
            global web
            if m[2]==k: return m[0]
            q=Y+'/'+m[2]+'/'+m[3]
            if m[3] and os.path.isfile(q) and not m[3].endswith('.html'):
                al.add(m[2]+'/'+m[3]);n=m[1].count('../')
                return '../'*(n-1)+'dis/'+m[2]+'/'+m[3]
            if m[3] and os.path.exists(q): web+=1;return W+m[2]+'/'+m[3]
            if m[3] and not os.path.exists(q): eksik.add(m[0][:90])
            # klasör öneki (js içinde dosya adı sonradan eklenir): klasörün tamamı alınır
            if os.path.isdir(q) and not m[3]: al.add(m[2]+'/');return m[0]
            return m[0]
        e=DIS.sub(d,s)
        if k=='fit-site' and f.endswith('.html'):      # ikonlar internetsiz gelir, sunucu kökü bağlantısı diskte açılmaz
            e=re.sub(r'<link[^>]*cdnjs\.cloudflare\.com/ajax/libs/font-awesome/6\.5\.2/css/all\.min\.css[^>]*>','<link rel="stylesheet" href="'+'../'*der+'dis/fontawesome/css/all.min.css">',e)
            e=e.replace('href="/en"','href="#"')
            # eski panel pakete girmez: panele giden bağlantı yayındaki güncel V3 paneli açar
            e=e.replace('href="antrenor-panelim-v1.html"','href="'+W+'fit-antrenor-v3/genel-bakis/index.html"').replace('href="isletme-paneli/index.html"','href="'+W+'fit-isletme-v3/genel-bakis/index.html"')
            def v3(m):
                a=m[1]+'-v3/'+m[2]; return W+(a if os.path.isfile(Y+'/'+a) and m[2]!='index.html' else {'fit-admin':'fit-admin-v3/moduller/kontrol-paneli/index.html'}.get(m[1],m[1]+'-v3/genel-bakis/index.html'))
            e=re.sub(re.escape(W)+r'(fit-admin|fit-antrenor|fit-isletme)/([^"\'?#\s<>]*)',v3,e)
        if e!=s: open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(e)
    if k=='fit-site' and os.path.isfile(R+'/antrenor-panelim-v1.html'): os.remove(R+'/antrenor-panelim-v1.html')
    for a in al:
        if a.endswith('/'): eksik.add('ÖNEK '+a);continue
        os.makedirs(os.path.dirname(R+'/dis/'+a),exist_ok=True);shutil.copy2(Y+'/'+a,R+'/dis/'+a)
    if k=='fit-site':
        for q in ('css/all.min.css','webfonts'):
            z=Y+'/fit-isletme-v3/assets/vendor/fontawesome-6.5.2/'+q;h=R+'/dis/fontawesome/'+q;os.makedirs(os.path.dirname(h),exist_ok=True);(shutil.copytree if os.path.isdir(z) else shutil.copy2)(z,h)
    # yazı tipleri stil dosyasının içine konur: bazı tarayıcılar diskteki yazı tipi dosyasını okumaz
    import base64
    for f in glob.glob(R+'/**/*.css',recursive=True)+glob.glob(R+'/**/*.html',recursive=True):
        s=open(f,encoding='utf-8',errors='surrogateescape',newline='').read()
        def yt(m):
            q=os.path.normpath(os.path.join(os.path.dirname(f),m[2].split('?')[0].split('#')[0]))
            if not os.path.isfile(q): return m[0]
            return 'url("data:font/'+m[3]+';base64,'+base64.b64encode(open(q,'rb').read()).decode()+'")'
        e=re.sub(r'url\((["\']?)((?!data:|https?:)[^)"\']+\.(woff2|woff|ttf|otf)(?:[?#][^)"\']*)?)\1\)',yt,s)
        if e!=s: open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(e)
    if k!='fit-site': duzle(k,ad,R)
    os.makedirs(H+'/'+gr,exist_ok=True);son=H+'/'+gr+'/'+ad
    subprocess.run(['ditto','-c','-k','--norsrc','--noextattr','--keepParent',R,T+'/'+ad+'.zip'],check=True)
    if os.path.isdir(son): shutil.rmtree(son)      # yalnız bu aracın kendi eski çıktısı
    shutil.move(R,son);shutil.move(T+'/'+ad+'.zip',son+'.zip');os.rmdir(T)
    print(ad,len(glob.glob(son+'/**/*.html',recursive=True)),'sayfa, zip',os.path.getsize(son+'.zip')//1048576,'MB, dışarıdan alınan',len(al),'önizleme linki',web,'eksik',list(eksik)[:6],flush=True)
