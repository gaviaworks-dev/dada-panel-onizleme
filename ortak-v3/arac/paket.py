# yayın kopyasındaki paneli masaüstüne kendi başına açılan klasör + zip olarak koyar. kullanım: paket.py <panel> …
import os,re,sys,glob,shutil,subprocess,tempfile,html
Y=os.path.abspath('../dada-panel-onizleme-v3-yayin');H=os.path.expanduser("~/Desktop/Dada Mentor En Güncel Arayüz HTML'leri")
W='https://gaviaworks-dev.github.io/dada-panel-onizleme/'
AD={'fit-site':('1-Web-Siteleri','DadaFit-Site'),'gastro-admin-v3':('2-Yonetim-Panelleri','DadaGastro-Yonetim-Paneli'),'gourmet-admin-v3':('2-Yonetim-Panelleri','DadaGourmet-Yonetim-Paneli'),'fit-admin-v3':('2-Yonetim-Panelleri','DadaFit-Yonetim-Paneli'),'diet-admin-v3':('2-Yonetim-Panelleri','DadaDiet-Yonetim-Paneli'),
'gourmet-isletme-v3':('4-Spor-Salonu-ve-Isletme-Panelleri','DadaGourmet-Isletme-Paneli'),'diet-diyetisyen-v3':('3-Diyetisyen-ve-Antrenor-Panelleri','DadaDiet-Diyetisyen-Paneli'),
'fit-antrenor-v3':('3-Diyetisyen-ve-Antrenor-Panelleri','DadaFit-Antrenor-Paneli'),'fit-isletme-v3':('4-Spor-Salonu-ve-Isletme-Panelleri','DadaFit-Spor-Salonu-Paneli'),
'gastro-reklamveren-v3':('5-Reklam-Veren-Panelleri','DadaGastro-Reklam-Veren-Paneli'),'gourmet-reklamveren-v3':('5-Reklam-Veren-Panelleri','DadaGourmet-Reklam-Veren-Paneli'),'fit-reklamveren-v3':('5-Reklam-Veren-Panelleri','DadaFit-Reklam-Veren-Paneli'),'diet-reklamveren-v3':('5-Reklam-Veren-Panelleri','DadaDiet-Reklam-Veren-Paneli')}
K=sorted([d for d in os.listdir(Y) if os.path.isdir(Y+'/'+d) and not d.startswith('.')],key=len,reverse=True)
DIS=re.compile(r'((?:\.\./)+)('+'|'.join(map(re.escape,K))+r')/([^"\'?#<>()\s\\,|]*)')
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
        if e!=s: open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(e)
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
    os.makedirs(H+'/'+gr,exist_ok=True);son=H+'/'+gr+'/'+ad
    subprocess.run(['ditto','-c','-k','--norsrc','--noextattr','--keepParent',R,T+'/'+ad+'.zip'],check=True)
    if os.path.isdir(son): shutil.rmtree(son)      # yalnız bu aracın kendi eski çıktısı
    shutil.move(R,son);shutil.move(T+'/'+ad+'.zip',son+'.zip');os.rmdir(T)
    print(ad,len(glob.glob(son+'/**/*.html',recursive=True)),'sayfa, zip',os.path.getsize(son+'.zip')//1048576,'MB, dışarıdan alınan',len(al),'önizleme linki',web,'eksik',list(eksik)[:6],flush=True)
