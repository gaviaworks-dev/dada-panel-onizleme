#!/usr/bin/env python3
"""116 · Üye menüsüne Antrenmanlarım.
Kullanım: python3 -I yama.py <fit-site klasörü>   (yerinde düzeltir; ikinci kez çalışınca dokunmaz)
Kabuğu sayfaya gömülü olan üye ve durum sayfalarında hesap menüsüne ve telefon çekmecesine, Programlarım'ın hemen altına "Antrenmanlarım" satırı girer.
Öbür sayfaların menüsü fit-shell.js'ten gelir."""
import sys, pathlib
KOK = pathlib.Path(sys.argv[1])
M = [('            <a href="fit-programlarim.html"><i class="fa-solid fa-dumbbell"></i> <span>Programlarım</span></a>\n',
      '            <a href="fit-antrenmanlarim.html"><i class="fa-solid fa-calendar-check"></i> <span>Antrenmanlarım</span></a>\n'),
     ('        <a href="fit-programlarim.html"><i class="fa-solid fa-dumbbell"></i> Programlarım</a>\n',
      '        <a href="fit-antrenmanlarim.html"><i class="fa-solid fa-calendar-check"></i> Antrenmanlarım</a>\n')]
n = 0
for f in sorted(KOK.glob('*.html')):
    s = t = f.read_text(encoding='utf-8')
    if M[0][0] not in s and M[1][0] not in s: continue
    for a, b in M:
        if s.count(a) != 1: sys.exit(f'{f.name}: beklenen satır {s.count(a)} kez: {a.strip()}')
        if a + b not in s: s = s.replace(a, a + b)
    if s != t: f.write_text(s, encoding='utf-8'); n += 1
print('menüsü düzeltilen sayfa:', n)
