/* 110 · kaçan gün ("Haftanın sonuna al", "Atla") ve bitirme penceresi: node docs/v3/test-kacan-gun-110.cjs <birleşik fit-site klasörü> [ekran görüntüsü klasörü]
   Chromium 1440, Chromium 390 ve WebKit iPhone 15 aynı anda. Saat Çarşamba 16.12.2026 gününe sabitlenir. */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), path = require('path');
const K = 'file://' + path.resolve(process.argv[2]) + '/', G = process.argv[3], SL = 'evde-4-hafta';
(async () => {
  const kos = async (ad, tur, opt) => {
    const b = await pw[tur].launch(), c = await b.newContext(opt), p = await c.newPage(), L = [], hata = []; p.setDefaultTimeout(6000); p.on('pageerror', e => /access control checks/.test(e.message) || hata.push(e.message));
    const ok = (d, m, e) => L.push((d ? 'geçti ' : 'KALDI ') + ad + ' · ' + m + (d || e === undefined ? '' : ' → ' + JSON.stringify(e)));
    const dep = () => p.evaluate(() => JSON.parse(localStorage.getItem('dm_fit')).program), git = async a => { await p.goto('about:blank'); await p.goto(K + a); await p.waitForTimeout(500); }, cek = async (n, s) => G && (s && await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), s), await p.waitForTimeout(200), await p.screenshot({ path: `${G}/kg-${ad.replace(/\W/g, '')}-${n}.png` }));
    const kart = () => p.locator('.fp-card.ozet-karti').first().innerText(), bas = id => p.evaluate(i => document.getElementById(i).click(), id), son = () => p.evaluate(() => FIT_SHELL.state.bitisTahmini().slice(0, 10));
    const sekme = a => p.evaluate(a => document.querySelector('[data-tab="' + a + '"]').click(), a), gun = t => p.evaluate(t => { const e = document.querySelector('[data-ptk-gun="' + t + '"]'); return e ? e.className + '|' + e.getAttribute('aria-label') : 'yok'; }, t);
    try {
      await p.clock.setFixedTime(new Date('2026-12-16T10:00:00'));
      await git('fit-programlarim.html'); const slug = await p.evaluate(() => { const l = FIT_PROGRAMLAR.liste || FIT_PROGRAMLAR.hepsi && FIT_PROGRAMLAR.hepsi() || []; return (Array.isArray(l) ? l : Object.values(l)).map(x => x.slug).filter(Boolean)[0]; });
      const sl = slug || SL; await p.evaluate(sl => { localStorage.setItem('dm_fit_uye', '1'); const n = FIT_GUNUM.gunler(sl).length; FIT_SHELL.state.programBasla({ slug: sl, ad: FIT_PROGRAMLAR.bul(sl).ad, toplam: n, baslangic: '2026-12-14', gunler: [1, 3, 5], saat: '19:00' }); }, sl);
      let d = await dep(); ok(d.toplam > 3, 'program başladı (' + sl + ', ' + d.toplam + ' gün)'); await git('fit-programlarim.html'); await sekme('prg-haftalik');
      ok(/is-otelendi/.test(await gun('2026-12-14')), 'pazartesi kaçtı görünür', await gun('2026-12-14')); const b0 = await son();
      await bas('ptkOtele'); await p.waitForTimeout(250); d = await dep(); ok(d.tasimalar['1'] === '2026-12-20' && d.kacan === 1, 'Haftanın sonuna al: 1. gün pazara (20.12) taşındı', [d.tasimalar, d.kacan]);
      ok(/is-tasindi/.test(await gun('2026-12-20')), 'takvimde pazar günü taşınmış antrenman var', await gun('2026-12-20')); ok(/20 Ara/.test(await p.evaluate(() => FIT_GUNUM.mesaj)), 'yeni tarih söyleniyor'); await cek('1-otele', '[data-ptk-gun="2026-12-20"]');
      await git('fit-programlarim.html'); await sekme('prg-aktif'); const t0 = (await kart()).replace(/\s+/g, ' '); ok(/Ötelenen gün: 1/.test(t0), 'kartta "Ötelenen gün: 1"', t0); await sekme('prg-haftalik'); ok(/is-tasindi/.test(await gun('2026-12-20')), 'yenileyince de duruyor');
      const s1 = await p.evaluate(() => FIT_GUNUM.durum().sira.anahtar); await bas('ptkAtla'); await p.waitForTimeout(250); let o = await p.evaluate(() => { const x = FIT_GUNUM.durum(); return { sira: x.sira.anahtar, at: x.atlanan, y: x.yuzde, b: x.program.biten, ikinci: x.gunler[1].anahtar, sd: FIT_TAKVIM.sonraki(x.program) }; });
      ok(o.at.join() === s1 && o.sira === o.ikinci, 'Atla: sıra 2. güne geçti', o); await sekme('prg-haftalik'); const ga = await gun('2026-12-14'); ok(/is-atlandi.*atlandı/.test(ga) && !/Gün/.test(await gun('2026-12-20')), 'takvimde 14 Aralık "atlandı", pazar boşaldı', ga); ok(o.y === 0 && o.b === 0, 'atlanan gün yüzdeyi artırmaz'); ok(o.sd && o.sd.ymd === '2026-12-16' && o.sd.no === 2, 'takvimde sıradaki: bugün, 2. gün', o.sd);
      await git('fit-programlarim.html'); await sekme('prg-aktif'); const t = (await kart()).replace(/\s+/g, ' '); ok(/Atlanan gün: 1/.test(t), 'kartta "Atlanan gün: 1"', t); ok(/Atlandı/i.test(await p.locator('#gun-' + s1).textContent()) && /Sırada/i.test(await p.locator('#gun-' + o.ikinci).textContent()), 'gün listesinde 1. gün Atlandı, 2. gün Sırada'); await cek('2-atla', '#gun-' + s1);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'yatay taşma yok');
      /* 2. günü bitir, sonra atlanan günü de yap */
      const yap = k => p.evaluate(k => { const x = FIT_GUNUM.gunler(FIT_SHELL.state.read().program.slug).find(g => g.anahtar === k), pr = FIT_SHELL.state.read().program; return !!FIT_ANTRENMAN.bitir({ ad: x.ad, sn: 600, bas: new Date().toISOString(), kaynak: { tur: 'program', program: pr.slug, hafta: x.hafta, gun: x.gun }, hareketler: x.hareketler.map(h => ({ slug: h.slug, ad: h.ad, kas: '', olcum: 'tekrar', setler: [{ v: 10, kg: '', z: null, bitti: true }] })) }); }, k);
      ok(await yap(o.ikinci), '2. gün bitirildi'); d = await dep(); ok(d.biten === 1 && d.atlanan.length === 1 && (await p.evaluate(() => FIT_GUNUM.durum().sira.anahtar)) === (await p.evaluate(() => FIT_GUNUM.durum().gunler[2].anahtar)), 'biten 1, sıra 3. günde', [d.biten, d.atlanan]);
      ok(await yap(s1), 'atlanan gün sonradan yapılabiliyor'); d = await dep(); ok(d.biten === 2 && !d.atlanan.length && d.yapilan.length === 2, 'atlandı işareti kalktı, biten 2', [d.biten, d.atlanan]);
      /* son iki gün kalana dek bitir, birini atla: program yanlışlıkla tamamlanmaz */
      const l = await p.evaluate(() => FIT_GUNUM.durum().gunler.map(g => g.anahtar)); for (const k of l.slice(2, -1)) await yap(k); await p.evaluate(() => FIT_SHELL.state.gunAtla()); o = await p.evaluate(() => { const x = FIT_GUNUM.durum(); return [x.program.durum, x.sira && x.sira.anahtar, x.yuzde]; });
      ok(o[0] === 'devam' && o[1] === l[l.length - 1] && o[2] < 100, 'yalnız atlanan gün kalınca sıra ona döner, program bitmiş sayılmaz', o); await yap(l[l.length - 1]); d = await dep(); ok(d.durum === 'tamamlandi' && d.biten === d.toplam, 'o da yapılınca program tamamlanır', [d.durum, d.biten, d.toplam]);
      /* program sayfası */
      await p.evaluate(sl => FIT_SHELL.state.programBasla({ slug: sl, ad: FIT_PROGRAMLAR.bul(sl).ad, toplam: FIT_GUNUM.gunler(sl).length, baslangic: '2026-12-14', gunler: [1, 3, 5], saat: null }), sl); await git('program-detay-v1.html?slug=' + sl); await bas('pgShift'); d = await dep(); ok(d.tasimalar['1'] === '2026-12-20', 'program sayfası: Haftanın sonuna al', d.tasimalar); await bas('pgSkip'); d = await dep(); ok(d.atlanan.length === 1, 'program sayfası: Atla'); await bas('pgRestart'); d = await dep(); ok(!d.atlanan && !Object.keys(d.tasimalar).length && d.biten === 0, 'Baştan başla: atlanan ve taşınan günler temizlenir', d);
      const b1 = await son(); ok(b1 > b0 || b1 === b0, 'tahmini bitiş takvimden geliyor: ' + b1);
      /* bitirme penceresi: üstünde çerez bildirimi ya da reklam kalmaz */
      await git('egzersiz-detay-v1.html'); await p.mouse.wheel(0, 600).catch(() => p.evaluate(() => scrollTo(0, 600))); await p.waitForTimeout(1500); await p.locator('.ed-in-reps').first().fill('12'); await p.evaluate(() => document.querySelector('.ed-set-check').click()); await bas('edFinish'); await p.waitForTimeout(500);
      const u = await p.evaluate(() => ['edSumoOzet', 'edSumoAgain', 'edSumoClose'].map(i => { const e = document.getElementById(i), r = e.getBoundingClientRect(), x = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e === x || e.contains(x); })); ok(u.every(Boolean), 'bitirme penceresinde üç düğme de en üstte', u); await cek('3-pencere');
      await p.locator('#edSumoOzet').click(); await p.waitForURL(/antrenman-ozeti/); ok(true, '"Özeti gör" basılıyor, özet açılıyor');
      ok(!hata.length, 'betik hatası yok', hata);
    } catch (e) { ok(false, 'yarıda kaldı: ' + e.message.split('\n').slice(0, 2).join(' ')); }
    await b.close(); return L;
  };
  const R = (await Promise.all([kos('1440', 'chromium', { viewport: { width: 1440, height: 900 } }), kos('390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), kos('iPhone', 'webkit', pw.devices['iPhone 15'])])).flat();
  const k = R.filter(x => x.startsWith('KALDI')); console.log((process.env.AYRINTI ? R : k).join('\n')); console.log('geçti ' + (R.length - k.length) + ' kaldı ' + k.length); process.exit(k.length ? 1 : 0);
})();
