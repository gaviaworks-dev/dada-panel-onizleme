#!/usr/bin/env python3
"""110 · Üye sayfaları açılırken örnek kaydı üyenin kendi kaydının üstüne yazmasın.
Kullanım: python3 -I yama.py <fit-site klasörü>   (yerinde düzeltir; ikinci kez çalışınca dokunmaz)
Örnek kayıt yalnız kayıt yokken yazılır. Kayıt varsa program, geçmiş, arşiv, bugün, challenge ve bildirim üyenin kendisinden gelir;
örnek sohbetlerin kişileri eksikse randevulara eklenir (sohbet sayfaları boş açılmasın). Örnek kayıtlar "ornek" işareti taşır, ekranda "Örnek veri" yazar.
Aynı sayfalara gömülü kabuk kopyasında program günü yalnız açıkça istenince sayılır (Enerji Defteri'ne elle yazılan yürüyüş program gününü tamamlamasın).
Programlarım, İlerlemem, antrenman ekranı ve özete yeni betiklerin etiketleri eklenir."""
import sys, pathlib
KOK = pathlib.Path(sys.argv[1])
A1 = "  localStorage.setItem('dm_fit', JSON.stringify({\n"
A2 = "    gecmis\n  }));\n"
B1 = "  localStorage.setItem('dm_fit_planlar_v1', JSON.stringify({\n"
B2 = "    }]\n  }));\n})();\n"
Y1 = "  /* V3 · 110: üyenin kendi kaydı örnek veriyle ezilmez */\n  let eski = null, eskiPlan = null;\n  try { eski = JSON.parse(localStorage.getItem('dm_fit')); eskiPlan = JSON.parse(localStorage.getItem('dm_fit_planlar_v1')); } catch (e) {}\n  const kayitVar = !!(eski && (eski.program || (eski.gecmis || []).length || (eski.arsiv || []).length));\n  const ornek = {\n"
Y2 = "    gecmis\n  };\n  ornek.program.ornek = true; ornek.ornekSlug = ornek.program.slug; ornek.ornekBas = ornek.program.baslangic;\n  ornek.arsiv.concat(gecmis).forEach(x => { x.ornek = true; });\n  if (kayitVar) {\n    const r = eski.randevular || [];\n    eski.randevular = r.concat(ornek.randevular.filter(x => !r.some(y => y.slug === x.slug)));\n  }\n  localStorage.setItem('dm_fit', JSON.stringify(kayitVar ? eski : ornek));\n"
Z1 = "  if (!kayitVar && !(eskiPlan && (eskiPlan.planlar || []).length)) localStorage.setItem('dm_fit_planlar_v1', JSON.stringify({\n"
n = 0
for f in sorted(KOK.glob('*.html')):
    s = f.read_text(encoding='utf-8')
    if A1 not in s: continue
    for a in (A1, A2, B1, B2):
        if s.count(a) != 1: sys.exit(f'{f.name}: beklenen kalıp {s.count(a)} kez: {a!r}')
    if s.index(A1) > s.index(A2): sys.exit(f.name + ': sıra')
    f.write_text(s.replace(A1, Y1).replace(A2, Y2).replace(B1, Z1), encoding='utf-8'); n += 1
print('düzeltilen sayfa:', n)

def ekle(ad, l):
    """(eski, yeni) çiftleri; yeni hâli zaten varsa dokunmaz"""
    f = KOK / ad; s = t = f.read_text(encoding='utf-8')
    for a, b in l:
        if b in s: continue
        if s.count(a) != 1: sys.exit(f'{ad}: beklenen kalıp {s.count(a)} kez: {a[:80]!r}')
        s = s.replace(a, b)
    if s != t: f.write_text(s, encoding='utf-8'); print('düzeltildi:', ad)
C1 = "if(s.program && s.program.durum==='devam'){\n        s.program.biten++;"
C2 = "if(s.program && s.program.durum==='devam' && a && a.programa===true){   /* V3 · 110 */\n        s.program.biten++;"
# kayıt yarım kurulmuşsa (yalnız randevu yazılmış yeni üye) eksik listeler tamamlanır; yoksa ilk antrenman kaydı hata veriyordu
D1 = "if(!Array.isArray(v.bildirimler)) v.bildirimler = [];\n"
D2 = D1 + "    ['gecmis','arsiv','randevular'].forEach(function(k){ if(!Array.isArray(v[k])) v[k] = []; });   /* V3 · 110 */\n"
m = 0
for f in sorted(KOK.glob('*.html')) + [KOK / 'assets/js/fit-shell.js']:
    s = t = f.read_text(encoding='utf-8')
    if C1 in s: s = s.replace(C1, C2)
    if D1 in s and D2 not in s: s = s.replace(D1, D2)
    if s != t: f.write_text(s, encoding='utf-8'); m += 1
print('gömülü kabuk düzeltilen sayfa:', m)
def js(*l): return ''.join(f'<script src="assets/js/{x}.js"></script>\n' for x in l)
# fit-ortak.js: örnek dolgu kayıtları işaretlenir; hesap sayaçları üyenin kendi kaydı varsa yalnız onu sayar ve örnek dolgu kapalıyken de çalışır
ekle('assets/js/fit-ortak.js', [("'dm_fit_seans_v1'];", "'dm_fit_seans_v1', 'dm_fit_ek_v1'];"),
    ("    if (S.randevuAl && !s0.randevular.length) {", "    var s1 = S.read(); s1.gecmis.forEach(function (x) { x.ornek = true; }); if (s1.program) { s1.program.ornek = true; s1.ornekSlug = s1.program.slug; s1.ornekBas = s1.program.baslangic; } S.write(s1);   /* V3 · 110 */\n    if (S.randevuAl && !s0.randevular.length) {"),
    ("    var dm, ch; try { if (kok.localStorage.getItem('dm_fit_demo_v1') !== '1') return; dm =", "    var dm, ch, demo; try { demo = kok.localStorage.getItem('dm_fit_demo_v1') === '1'; dm ="),
    ("    d.body.classList.add('ornek');   /*", "    if (demo) d.body.classList.add('ornek');   /*"),
    ("    var g = dm.gecmis || []; if (!g.length) return;\n", "    var g = dm.gecmis || [], ger = g.filter(function (x) { return !x.ornek; }); if (ger.length) g = ger; if (!g.length) return;   /* V3 · 110: üyenin kendi kaydı varsa örnekler sayılmaz */\n"),
    ("    var DEMO = ' <span class=\"ornek-veri\">", "    if (!demo) return;\n    var DEMO = ' <span class=\"ornek-veri\">")])
ekle('assets/js/fit-shell.js', [("programa: olc ? false : undefined,", "programa: false,")])
for ad in ('antrenman-ekrani-v1.html', 'antrenman-ozeti-v1.html'): ekle(ad, [(js('fit-antrenman'), js('fit-gunum', 'fit-antrenman'))])
ekle('fit-programlarim.html', [(js('fit-antrenor-program') + '</body>', js('fit-antrenor-program', 'fit-gunum', 'fit-antrenman', 'fit-programlarim-kayit') + '</body>'),
    ('<link rel="stylesheet" href="assets/css/fit-antrenor-program.css" />', '<link rel="stylesheet" href="assets/css/fit-antrenor-program.css" />\n<link rel="stylesheet" href="assets/css/fit-gunum.css" />')])
ekle('fit-ilerlemem.html', [(js('fit-ortak'), js('fit-ortak', 'fit-program-veri', 'fit-antrenor-program', 'fit-antrenman', 'fit-ilerlemem-kayit'))])
# kaçan gün: takvimde "Atlandı" görünür, düğmeler ne olduğunu (yeni tarih, sıradaki gün) yazar
ekle('fit-programlarim.html', [("x.durum==='otelendi'?'otelendi':'gelecek'));", "x.durum==='otelendi'?'otelendi':x.durum==='atlandi'?'atlandi':'gelecek'));"),
    ("x.durum==='bugun'?'fa-play':'fa-dumbbell';", "x.durum==='bugun'?'fa-play':x.durum==='atlandi'?'fa-forward':'fa-dumbbell';"),
    ("x.durum==='otelendi'?'ötelendi':'planlı')+", "x.durum==='otelendi'?'ötelendi':x.durum==='atlandi'?'atlandı':'planlı')+"),
    ("duy('Antrenman ötelendi. Şimdiye kadar ötelenen: '+(prog().kacan||0)+'.');", "duy(window.FIT_GUNUM && FIT_GUNUM.mesaj || 'Antrenman ötelendi.');"),
    ("duy('Gün atlandı, program devam ediyor.');", "duy(window.FIT_GUNUM && FIT_GUNUM.mesaj || 'Gün atlandı, program devam ediyor.');")])
ekle('program-detay-v1.html', [(js('fit-takvim', 'fit-program-veri', 'fit-antrenor-program'), js('fit-takvim', 'fit-program-veri', 'fit-antrenor-program', 'fit-gunum')),
    ("live('Kaçan antrenman ötelendi. Toplam ötelenen: ' + (S.read().program.kacan||0) + '.');", "live(window.FIT_GUNUM && FIT_GUNUM.mesaj || 'Kaçan antrenman ötelendi.');"),
    ("live('Gün atlandı, program devam ediyor.');", "live(window.FIT_GUNUM && FIT_GUNUM.mesaj || 'Gün atlandı, program devam ediyor.');")])
