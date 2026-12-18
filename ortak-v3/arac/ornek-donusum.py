import re,html,json,hashlib,os
P='/Users/gaviaworks/Developer/Projects/dada-panel-onizleme/'; V2=P+'gastro-admin/'; V3=P+'gastro-admin-v3/'
def oku(p): return open(p,encoding='utf-8').read()
e=lambda s:html.escape(str(s),quote=True)
ik=lambda a,c='fa-solid':f'<i class="{c} {a}" aria-hidden="true"></i>'
def surum(s):
    """çekirdek dosyalarının ?v= özetleri içerikten"""
    def f(m):
        p=os.path.normpath(os.path.join(V3,'moduller/tarif',m.group(1))); return m.group(1)+'?v='+hashlib.md5(open(p,'rb').read()).hexdigest()[:8]
    return re.sub(r'(\.\./\.\./(?:cekirdek|tema|assets)/[\w./-]+\.(?:css|js))\?v=\w+',f,s)
eski=oku(V2+'moduller/tarif/tarif.html')
bas,kuyruk=eski[:eski.index('<main')],eski[eski.index('</main>'):]
def havuz(a):
    m=re.search(r'data-havuz="([^"]+)"[^>]*data-alan-id="'+a+'"',eski); return json.loads(html.unescape(m.group(1)))
def cipler(a):
    i=eski.index('data-alan-id="'+a+'"'); j=eski.index('<input',i); return [html.unescape(x) for x in re.findall(r'class="kb-cip" data-deger="([^"]*)"',eski[i:j])]
def yildiz(z): return '<span class="zorunlu">*</span>' if z else ''
def ferr(m): return f'<div class="ferr">{ik("fa-circle-exclamation")}<span>{m}</span></div>'
def bagla(alan,etk,ad,ek='',ipucu='',zor='',cls=''):
    z=f' data-zorunlu data-zorunlu-metin="{zor}"' if zor else ''
    return f'<div class="frow{cls}"><span class="flabel">{etk}{" "+yildiz(1) if zor else ""}</span><div data-bagla data-ad="{e(ad)}" data-alan-id="{alan}" data-deger="{e("|".join(cipler(alan)))}"{ek}{z} data-havuz="{e(json.dumps(havuz(alan),ensure_ascii=False))}"></div>{f"""<span class="fhint">{ipucu}</span>""" if ipucu else ""}{ferr(zor) if zor else ""}</div>'
def secim(kim,etk,alan):
    """V2'deki seçim kutusu ve seçenekleri aynen taşınır"""
    i=eski.index(f'<span class="flabel">{etk}</span>'); a=eski.index('<div class="kb-secim',i); assert a-i<120+len(etk); d=0
    for m in re.finditer(r'<(/?)div\b',eski[a:]):
        d+=-1 if m.group(1) else 1
        if d==0: b=a+m.end()+1; break
    return f'<div class="frow"><span class="flabel">{etk}</span>{eski[a:b]}</div>'
def deger(kim): return html.unescape(re.search(rf'id="{kim}"[^>]*value="([^"]*)"',eski).group(1))
print({k:v for k,v in re.findall(r'<(?:input|div)[^>]*id="(f\d+)"[^>]*data-alan-id="([^"]+)"',eski)}); print(re.findall(r'class="kb-secim[^>]*data-alan-id="([^"]+)"',eski))

# ---- malzeme ve adım satırları V2 örneğinden
def satirlar(sab):
    i=eski.index(f'data-satir-form="{sab}"'); j=eski.index('</table>',i)
    return [{k:html.unescape(v) for k,v in re.findall(r'data-deger-([\w-]+)="([^"]*)"',t)} for t in re.findall(r'<tr data-satir="[^>]*>',eski[i:j])]
mal,adim=satirlar('sfMalzeme'),satirlar('sfAdim')
i=eski.index('id="sfMalzeme3M"'); birimler=[html.unescape(x) for x in re.findall(r'data-deger="([^"]*)"',eski[i:eski.index('</div></div>',i)])]
def birim(kim,v=''):
    o=''.join(f'<button type="button" data-deger="{e(b)}" data-ad="{e(b) or "—"}"{" class=is-sec" if b==v and v else ""}>{e(b) or "—"}</button>' for b in birimler)
    return f'<div class="kb-secim s-br{" is-dolu" if v else ""}" data-ek-birim data-deger="{e(v)}" data-bos="Birim"><button type="button" class="kb-secim-btn" data-acilir="{kim}" aria-expanded="false" aria-haspopup="listbox" aria-label="Birim"><span class="ks-deger">{e(v) or "Birim"}</span>{ik("fa-chevron-down")}</button><div class="pnl-menu kb-secim-menu" id="{kim}"><div class="kb-secim-ara">{ik("fa-magnifying-glass")}<input type="search" placeholder="Birim ara" aria-label="Birim ara"></div><div class="kb-secim-liste" role="listbox">{o}</div></div></div>'
TUT=f'<button type="button" class="kb-tutamac" aria-label="Sırayı değiştir: sürükleyin ya da ↑/↓" title="Sürükleyerek sırala">{ik("fa-grip-vertical")}</button>'
def eylem(ad,sil='Sil'): return f'<div class="kbl-eylem"><button type="button" class="ia-btn" data-blok-katla aria-expanded="false" aria-label="Aç: {ad}" title="Aç">{ik("fa-chevron-down")}</button><button type="button" class="ia-btn danger" data-blok-sil aria-label="{sil}: {ad}" title="Sil">{ik("fa-trash")}</button></div>'
def malzeme(k,m={}):
    g=lambda a:e(m.get(a,''))
    return f'''<div class="kb-blok kb-sat is-kapali" data-sira><div class="kb-sat-ust">{TUT}<input class="finput s-mk" type="number" min="0" step="any" inputmode="decimal" value="{g('miktar')}" placeholder="Miktar" aria-label="Miktar">{birim('mb'+k,m.get('birim',''))}<div class="frow s-ad"><input class="finput" type="text" maxlength="200" value="{g('ad')}" placeholder="Malzeme adı" aria-label="Malzeme adı" data-dil-bagli data-ozet-baslik data-zorunlu data-zorunlu-metin="Malzeme adı zorunlu."></div>{eylem('Malzeme')}</div><div class="kbl-ek"></div>
<div class="kbl-govde"><div class="form-grid kb-iki-sutun"><div class="frow"><label for="ma{k}">Açıklama</label><input class="finput" id="ma{k}" type="text" maxlength="500" value="{g('aciklama')}" placeholder="Örn. ince doğranmış" data-dil-bagli data-ozet-ek></div><div class="frow"><label for="ml{k}">Alternatif</label><input class="finput" id="ml{k}" type="text" maxlength="500" value="{g('alternatif')}" placeholder="Yerine ne kullanılır?" data-dil-bagli data-ozet-ek="Alternatif: {{}}"></div></div><div class="toggle-row"><span>Ölçü karşılığını ml olarak göster</span><label class="toggle"><input type="checkbox"{' checked' if m.get('olcu') else ''} aria-label="Ölçü karşılığını ml olarak göster" data-ozet-ek="ml gösterilir"><span class="toggle-track"></span><span class="toggle-thumb"></span></label></div></div></div>'''
def grup(k,ad,ms):
    return f'''<div class="kb-blok" data-sira><div class="kbl-bas">{TUT}<span class="kbl-no"></span><div class="kbl-yazi"><span class="kbl-ozet"></span><span class="kbl-ek"></span></div>{eylem('Malzeme grubu')}</div>
<div class="kbl-govde"><div class="frow"><label for="mg{k}">Grup başlığı</label><input class="finput" id="mg{k}" type="text" maxlength="200" value="{e(ad)}" placeholder="Örn. Sosu için" data-dil-bagli data-ozet-baslik></div>
<div data-bloklar data-blok-ad="Malzeme" data-en-az="1"><div class="kb-sat-etk" aria-hidden="true"><span></span><span>Miktar</span><span>Birim</span><span>Malzeme adı</span><span></span></div><div class="kbl-liste" data-siralanir>{''.join(ms)}</div><template data-blok-sablon>{malzeme('Y')}</template><div class="kb-sat-alt"><button type="button" class="btn btn-ghost btn-sm" data-blok-ekle>{ik('fa-plus')}Malzeme Ekle</button></div></div></div></div>'''
gruplar=[]
for m in mal:
    m['aciklama']=m.get('aciklama','').replace('Orta boy, kemiksiz','Orta boy')
    g=next((x for x in gruplar if x[0]==m.get('grup','')),None)
    if not g: g=(m.get('grup',''),[]); gruplar.append(g)
    g[1].append(m)
def editor(ad,ic='',ek='',nit='data-editor-kisa'): return f'<div class="kb-editor" data-editor-ad="{ad}" {nit}{ek}><div class="kz-alan ke-alan" data-dil-bagli>{ic}</div></div>'
KAPAK='../../assets/tarif/t-abugannus-hatay-usulu-tahinsiz-koz-patlican-mezesi-kapak.webp'
def adimblok(k,a={},acik=False):
    g=lambda x:e(a.get(x,'')); ek=f' data-ornek="abugannus-kapak.webp" data-ornek-url="{KAPAK}"' if a.get('kapak') else ''
    return f'''<div class="kb-blok{'' if acik else ' is-kapali'}" data-sira><div class="kbl-bas">{TUT}<span class="kbl-no"></span><span class="kbl-gorsel" aria-hidden="true"></span><div class="kbl-yazi"><span class="kbl-ozet"></span><span class="kbl-ek"></span></div>{eylem('Adım')}</div>
<div class="kbl-govde"><div class="ft-medya" data-ft-gorsel data-ad="Adım görseli" data-olcu="1200×800" data-sinir="5" data-havuz{ek}></div>
<div class="kbl-adim"><div class="frow"><label for="ab{k}">Adım başlığı</label><input class="finput" id="ab{k}" type="text" maxlength="300" value="{g('baslik')}" placeholder="Örn. Patlıcanları közleyin" data-dil-bagli data-ozet-baslik></div><div class="frow"><label for="as{k}">Süre (dk)</label><input class="finput" id="as{k}" type="number" min="0" step="1" inputmode="numeric" value="{g('sure')}" data-ozet-ek="{{}} dk"></div>
<div class="frow kb-tam"><span class="flabel">Anlatım {yildiz(1)}</span>{editor('Anlatım','<p>'+g('anlatim')+'</p>' if a.get('anlatim') else '',' data-ozet-yedek data-zorunlu data-zorunlu-metin="Adımın anlatımını yazın."')}{ferr('Adımın anlatımını yazın.')}</div></div></div></div>'''
adim[-1]['kapak']=1
gun=lambda kim,v,ad,ip: f'<div class="sc-field"><span class="flabel">{ad}</span><div class="kb-tarih-sec" id="{kim}" data-deger="{v}" data-yeni-bos data-bos="{ip[0]}" data-temizlenir="1"><button type="button" class="kb-tarih-btn" data-acilir="{kim}Menu" aria-expanded="false" aria-haspopup="dialog">{ik("fa-calendar-days")}<span class="kt-deger"></span></button><div class="pnl-menu kb-tarih-menu" id="{kim}Menu" role="dialog" aria-label="Tarih ve saat seç"></div></div><span class="fhint">{ip[1]}</span></div>'
i=eski.index('<div class="kb-secim is-dolu" data-deger="yayinda"'); durum=eski[i:eski.index('<span class="fhint">',i)]
b=lambda n:re.search(rf'id="tfBesin{n}"[^>]*value="([^"]*)"',eski).group(1)
besin=''.join(f'<div><dt>{a}</dt><dd>{b(n)} {o}</dd></div>' for n,a,o in [(1,'Kalori','kcal'),(2,'Protein','g'),(3,'Karbonhidrat','g'),(4,'Yağ','g'),(5,'Lif','g'),(6,'Şeker','g'),(7,'Sodyum','mg'),(8,'Doymuş yağ','g')])
tt=lambda i,a,sag='',kim='': f'<div class="form-sec-tt">{ik(i)}{a}{sag}</div>'
ekle=lambda h,a:f'<button type="button" class="btn btn-ghost btn-sm kb-sag" data-blok-ekle="{h}">{ik("fa-plus")}{a}</button>'
AD=deger('f1'); OZET=html.unescape(re.search(r'id="f2"[^>]*>([^<]*)<',eski).group(1)); SEOB,SEOA,SLUG=deger('sBaslik'),html.unescape(re.search(r'id="sAciklama"[^>]*>([^<]*)<',eski).group(1)),deger('sSlug')
num=lambda alan,etk,yer,ek='': f'<div class="frow{ek}"><label for="{KIM[alan]}">{etk}</label><input class="finput" id="{KIM[alan]}" type="{"text" if alan=="pisirme-yontemi" else "number"}"{"" if alan=="pisirme-yontemi" else " min=0 step=1 inputmode=numeric"} data-alan-id="{alan}" value="{e(deger(KIM[alan]))}" placeholder="{yer}"></div>'
KIM={v:k for k,v in re.findall(r'<input[^>]*id="(f\d+)"[^>]*data-alan-id="([^"]+)"',eski)}
print(KIM)
main=f'''<main class="pnl-main" id="icerik">
<div class="pnl-page-head"><div><h1 data-yeni-metin="Yeni Tarif">Tarif Düzenle</h1><div class="ph-sub kb-tek" data-yeni-metin="Henüz kaydedilmedi">{e(AD)}</div></div><div class="ph-actions"><a class="btn btn-ghost btn-sm" data-hedef="tarif.tarifler" href="index.html">{ik("fa-arrow-left")}Tariflere Dön</a><a class="btn btn-ghost btn-sm" data-yeni-gizle href="https://dadagastro.com/tarif/{SLUG}" target="_blank" rel="noopener">{ik("fa-arrow-up-right-from-square")}Sitede Görüntüle</a><button type="button" class="btn btn-ghost btn-sm danger" data-yeni-gizle data-onay-baslik="Tarif çöpe taşınsın mı?" data-onay-metin="Tarif siteden kalkar; onu kullanan menü ve koleksiyonlardan da düşer. Çöp sekmesinden geri alınabilir." data-onay-evet="Çöpe Taşı" data-onay-tehlike data-onay-ikon="fa-trash" data-bildir-sonra="Tarif çöpe taşındı" data-sonra-git="index.html">{ik("fa-trash")}Çöpe Taşı</button></div></div>
<div class="form-layout">
<section class="pnl-card" id="tarifForm" data-form data-sekmeli aria-label="Tarif formu">
<div class="kb-form-bas"><div class="kb-dil" role="group" aria-label="İçerik dili" data-dil-secici><button type="button" class="is-on" aria-pressed="true" data-dil="tr" data-ad="Türkçe">TR · Türkçe</button><button type="button" aria-pressed="false" data-dil="en" data-ad="İngilizce">EN</button><button type="button" aria-pressed="false" data-dil="de" data-ad="Almanca">DE</button><button type="button" aria-pressed="false" data-dil="ru" data-ad="Rusça">RU</button><button type="button" aria-pressed="false" data-dil="es" data-ad="İspanyolca">ES</button></div><span class="kfb-not">{ik("fa-language")}Dil seçici bütün sekmelerdeki metinleri birlikte değiştirir; görsel, seçim, sayı ve yayın durumu bütün dillerde ortaktır.</span></div>
<div class="sa-form-tabs" role="tablist" aria-label="Düzenleme sekmeleri">
<button type="button" class="sa-form-tab is-on" role="tab" aria-selected="true" data-panel="pDetay">{ik("fa-file-lines")}Detay</button>
<button type="button" class="sa-form-tab" role="tab" aria-selected="false" data-panel="pMalzeme">{ik("fa-basket-shopping")}Malzemeler</button>
<button type="button" class="sa-form-tab" role="tab" aria-selected="false" data-panel="pHazirlanis">{ik("fa-list-ol")}Hazırlanış</button>
<button type="button" class="sa-form-tab" role="tab" aria-selected="false" data-panel="pSeo">{ik("fa-magnifying-glass-chart")}SEO</button>
</div>
<div class="kb-bant bilgi kb-dil-bant" style="border-radius:0;margin:0" data-dil-bant hidden>{ik("fa-language")}<span><b></b> çevirisini düzenliyorsunuz. Boş bıraktığınız alan sitede Türkçe gösterilir.</span></div>

<div class="sa-form-panel" id="pDetay" role="tabpanel">
<div class="form-sec">{tt("fa-image","Kapak Görseli")}<div class="ft-medya" data-ft-gorsel data-buyuk data-ad="Kapak görseli" data-alan-id="kapak" data-seo="kapak" data-olcu="1200×800" data-sinir="5" data-havuz data-ornek="abugannus-kapak.webp" data-ornek-url="{KAPAK}"></div></div>
<div class="form-sec"><div class="form-grid">
<div class="frow"><label for="f1">Tarif adı {yildiz(1)}</label><input class="finput kb-buyuk" id="f1" type="text" maxlength="200" data-kayit-adi data-seo="ad" data-alan-id="tarif-adi" data-dil-bagli data-sayac="70|200" data-zorunlu data-zorunlu-metin="Tarif adı zorunlu." value="{e(AD)}"><div class="char-meter"><span></span><b>0 / 70</b></div>{ferr("Tarif adı zorunlu.")}</div>
<div class="frow"><label for="f2">Spot</label><textarea class="ftext kb-spot" id="f2" rows="3" maxlength="1500" data-seo="spot" data-alan-id="kisa-ozet" data-dil-bagli data-sayac="220|1500">{e(OZET)}</textarea><div class="char-meter"><span>Başlığın altında ve tarif kartlarında görünür.</span><b>0 / 220</b></div></div>
<div class="frow"><span class="flabel">Giriş metni</span><div class="kb-editor" data-editor-ad="Giriş metni" data-alan-id="giris-metni" data-seo="metin"><div class="kz-alan ke-alan" data-dil-bagli></div></div></div>
{bagla("sef","Şef","Şef"," data-tek",zor="Tarifin şefini seçin.")}
</div></div>
<div class="form-sec" id="bol-siniflandirma">{tt("fa-sitemap","Sınıflandırma")}<div class="form-grid kb-iki-sutun">
{bagla("kategori","Kategori","Kategori",' data-en-cok="3" data-birincil',"En çok 3; ilki ana kategoridir.")}
{bagla("mutfak","Mutfak","Mutfak"," data-birincil","İlki tarifin mutfağı olarak görünür.")}
{bagla("ogun","Öğün","Öğün")}
{bagla("yemek-modu","Yemek modu","Yemek modu")}
{bagla("beslenme","Beslenme","Beslenme etiketi","","Boş bırakılırsa malzemelerden belirlenir.")}
{bagla("health-tarifi","Health tarifi","Health modu","","Seçilen modlarda kuraldan bağımsız görünür.")}
{bagla("konu-etiketleri","Konu etiketleri","Konu etiketi"," data-serbest","Tarif sayfasının altında # ile görünür.")}
{secim("","Bütçe","butce")}
</div></div>
<div class="form-sec" id="bol-sure">{tt("fa-stopwatch","Süre ve Porsiyon")}<div class="kb-dortlu">
{num("porsiyon","Porsiyon","Örn. 4")}{secim("","Porsiyon birimi","porsiyon-birimi")}{num("hazirlik-suresi","Hazırlık (dk)","Örn. 20")}{num("pisirme-suresi","Pişirme (dk)","Örn. 45")}
{secim("","Süre grubu","sure-grubu")}{secim("","Zorluk","zorluk")}{num("pisirme-yontemi","Pişirme yöntemi","Örn. 180°C fırın"," kb-span2")}
</div></div>
<div class="form-sec" id="bol-video">{tt("fa-film","Tarif Videosu")}<div data-video data-ad="Tarif videosu" data-alan-id="video"></div></div>
<div class="form-sec" id="bol-galeri">{tt("fa-images","Galeri")}<div class="ft-medya" data-ft-kareler data-kapaksiz data-ad="Galeri" data-olcu="1200×800" data-kirp-oranlar="galeri=Galeri=3:2=1200×800" data-en-cok="20" data-sinir="5" data-havuz></div></div>
</div>

<div class="sa-form-panel" id="pMalzeme" role="tabpanel" hidden>
<div class="form-sec" id="bol-malzemeler">{tt("fa-basket-shopping","Malzemeler",ekle("#blMalzeme","Grup Ekle"))}<div id="blMalzeme" data-bloklar data-blok-ad="Malzeme grubu" data-en-az="1" data-ozet-say="malzeme"><div class="kbl-liste" data-siralanir>{''.join(grup(str(n+1),g if g!="Ana" or len(gruplar)>1 else "",[malzeme(f"{n+1}{k+1}",m) for k,m in enumerate(ms)]) for n,(g,ms) in enumerate(gruplar))}</div><template data-blok-sablon>{grup("Y","",[malzeme("YY")])}</template></div></div>
<div class="form-sec" id="bol-eslik">{tt("fa-plate-wheat","Yanında Ne İyi Gider?")}{bagla("eslik-onerileri","Öneriler","Öneri",' data-en-cok="2" data-serbest',"En çok 2 öneri; malzeme listesinin üstünde görünür.")}</div>
<div class="form-sec" id="bol-besin" data-yeni-gizle>{tt("fa-calculator","Besin Değeri",'<span class="fs-ek">1 porsiyon · malzemelerden hesaplanır</span>')}<dl class="kb-degerler">{besin}</dl></div>
</div>

<div class="sa-form-panel" id="pHazirlanis" role="tabpanel" hidden>
<div class="form-sec" id="bol-adimlar">{tt("fa-list-ol","Adımlar",ekle("#blAdim","Adım Ekle"))}<div id="blAdim" data-bloklar data-blok-ad="Adım"><div class="kbl-liste" data-siralanir>{''.join(adimblok(str(n+1),a) for n,a in enumerate(adim))}</div><p class="kbl-bos" hidden>Henüz adım yok.</p><template data-blok-sablon>{adimblok("Y",acik=True)}</template></div></div>
<div class="form-sec" id="bol-notlar">{tt("fa-note-sticky","Notlar")}<div class="form-grid kb-iki-sutun"><div class="frow"><span class="flabel">Alerjen notu</span>{editor("Alerjen notu",nit="data-editor-kisa data-editor-mini",ek=' data-alan-id="alerjen-notu"')}<span class="fhint">Adımların altında uyarı kutusu olarak görünür.</span></div><div class="frow"><span class="flabel">Hatırlatma</span>{editor("Hatırlatma",nit="data-editor-kisa data-editor-mini",ek=' data-alan-id="hatirlatma"')}<span class="fhint">Adımların altında kendi kutusunda görünür.</span></div></div></div>
</div>

<div class="sa-form-panel" id="pSeo" role="tabpanel" hidden>
<div class="form-sec"><div class="form-grid">
<div class="frow"><label for="sBaslik">SEO başlığı</label><input class="finput" id="sBaslik" type="text" maxlength="200" data-alan="seo-baslik" data-seo="baslik" data-dil-bagli data-sayac="60|70" value="{e(SEOB)}"><div class="char-meter"><span>Boşsa tarif adı kullanılır.</span><b>0 / 60</b></div></div>
<div class="frow"><label for="sAciklama">SEO açıklaması</label><textarea class="ftext" id="sAciklama" rows="3" maxlength="400" data-alan="seo-aciklama" data-seo="aciklama" data-dil-bagli data-sayac="160|170">{e(SEOA)}</textarea><div class="char-meter"><span>Boşsa spot kullanılır.</span><b>0 / 160</b></div></div>
<div class="frow"><label for="sSlug">Adres</label><div class="slug-wrap"><span class="slug-pre">dadagastro.com/tarif/</span><input class="finput" id="sSlug" type="text" maxlength="160" data-alan="slug" data-seo="adres" value="{e(SLUG)}"></div><span class="fhint">Boşsa tarif adından oluşur; değişirse eski adres yenisine yönlenir.</span></div>
<div class="frow"><span class="flabel">Arama sonucu önizlemesi</span><div class="serp"><div class="serp-url"><span class="serp-fav kb-logo-isaret"></span><span>dadagastro.com › tarif › <span data-alan="slug">{e(SLUG)}</span></span></div><div class="serp-title" data-alan="seo-baslik">{e(SEOB)}</div><div class="serp-desc" data-alan="seo-aciklama">{e(SEOA)}</div></div></div>
</div></div>
</div>
</section>
<aside class="side-card" aria-label="Yayın, çeviri ve SEO">
<section class="pnl-card"><div class="pc-head"><h2 class="pc-title">{ik("fa-paper-plane")}Yayın</h2><span class="status-dot" data-state="yayinda" data-yeni-durum="taslak" title="Yayında"></span></div><div class="pc-body sc-stack"><div class="sc-field"><span class="flabel">Durum</span>{durum}</div>
{gun("ycTarih","","Yayın zamanı",("Zamanlanmadı","Planlanan tarif bu zamanda yayına girer."))}
{gun("ycTarih2","2026-11-23 14.05","Yayın tarihi",("Kaydedildiği an yazılır","Tarif sayfasında görünür."))}
<div class="toggle-row"><span>Pro üyeliğe özel<small>Tarifi yalnız Pro üyeler okur</small></span><label class="toggle"><input type="checkbox" aria-label="Pro üyeliğe özel"><span class="toggle-track"></span><span class="toggle-thumb"></span></label></div></div></section>
<section class="pnl-card kb-ceviri-kart" data-ceviri-kart><div class="pc-head"><h2 class="pc-title">{ik("fa-language")}Çeviri Durumu</h2><span class="kb-sayi" data-cv-say></span></div><div class="pc-body"><ul class="kb-ceviri-liste" data-cv-liste></ul><button type="button" class="btn btn-ghost btn-sm kb-tam" data-cv-iste>{ik("fa-paper-plane")}Eksik Dillere Çeviri İste</button></div></section>
<section class="pnl-card"><div class="pc-head"><h2 class="pc-title">{ik("fa-gauge")}SEO Skoru</h2></div><div class="pc-body" data-seo-skor></div></section>
</aside>
</div>
<div class="kb-kaydet" data-form-icin="tarifForm"><div class="kk-durum">{ik("fa-circle-check")}<span data-yeni-metin="Henüz kaydedilmedi">Kaydedildi · 23.11.2026 15.20 · Selin Aydemir</span></div><div class="kk-sag"><button type="button" class="btn btn-acc btn-sm" data-kaydet data-kaydet-metin="Güncellendi" data-bildir="Tarif güncellendi" data-yeni-bildir="Tarif oluşturuldu; durumu Taslak">{ik("fa-check")}<span data-yeni-metin="Tarifi Kaydet">Güncelle</span></button></div></div>
'''
hv=[[f.replace('t-','',1).replace('p-','',1),f.split('-kapak')[0][2:].replace('-',' ').capitalize()[:60],'1600×1074','assets/tarif/'+f] for f in sorted(os.listdir(V3+'assets/tarif'))]
V3CSS='<link rel="stylesheet" href="../../cekirdek/css/v3.css?v=0">\n'; V3JS='<script src="../../cekirdek/js/v3.js?v=0"></script>\n'
bas=bas.replace('<!--P:bas-->',V3CSS+'<!--P:bas-->',1)
kuyruk=kuyruk.replace('<script src="../../cekirdek/js/satir.js','<script src="../../assets/vendor/tiptap-2.27.3/tiptap.min.js?v=0"></script>\n<script src="../../cekirdek/js/editor.js?v=0"></script>\n<script src="../../cekirdek/js/satir.js',1)
kuyruk=re.sub(r'(<script src="\.\./\.\./cekirdek/js/medya\.js[^\n]*\n)',lambda m:m.group(1)+V3JS,kuyruk,count=1)
kuyruk=kuyruk.replace('<script src="../../cekirdek/js/kabuk.js','<script type="application/json" id="kbHavuz">'+json.dumps(hv,ensure_ascii=False)+'</script>\n<script src="../../cekirdek/js/kabuk.js',1)
open(V3+'moduller/tarif/tarif.html','w',encoding='utf-8').write(surum(bas+main+kuyruk))
