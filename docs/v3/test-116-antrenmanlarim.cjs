/* 116 · Antrenmanlarım: hareket sayfası, antrenman ekranı ve program gününden biten antrenman listeye düşer; yarım kalan, süzgeç, takvim, silme, geri alma, menü.
   SITE=<birleşik fit-site klasörü> node docs/v3/test-116-antrenmanlarim.cjs [1440|390|iphone|hepsi] [ekran görüntüsü klasörü]
   Aynı anda en çok iki tarayıcı açılır. */
const path = require('path'), fs = require('fs'), pw = require(process.env.PW || '/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const KOK = path.resolve(process.env.SITE || path.resolve(__dirname, '../../../dada-panel-onizleme-v3-yayin/fit-site')), U = s => 'file://' + KOK + '/' + s, GOR = process.argv[3];
const SAYFA = 'fit-antrenmanlarim.html', PRG = '4-hafta-ev-antrenmani';
async function kos(KIP) {
  let g = 0, k = 0; const ok = (a, t, e) => { a ? g++ : (k++, console.log('KALDI', KIP, '·', t, e === undefined ? '' : JSON.stringify(e))); };
  const ip = KIP === 'iphone', tel = KIP !== '1440', b = await (ip ? pw.webkit : pw.chromium).launch();
  try {
    const c = await b.newContext(ip ? { ...pw.devices['iPhone 15'] } : { viewport: { width: +KIP, height: tel ? 844 : 900 }, isMobile: tel, hasTouch: tel });
    await c.route(/^https?:/, r => r.abort());
    const p = await c.newPage(), hata = []; p.setDefaultTimeout(7000);
    p.on('pageerror', e => /access control checks/.test(e.message) || hata.push(p.url().split('/').pop() + ': ' + e.message));
    p.on('console', m => m.type() === 'error' && !/Failed to load resource|net::|access control|Not allowed to load|due to|CORS|content blocker|Blocked by|ERR_FAILED|URL scheme "file"|only supported for HTTP/i.test(m.text()) && hata.push(p.url().split('/').pop() + ' konsol: ' + m.text().slice(0, 160)));
    const cerez = async () => { const r = p.locator('button:visible', { hasText: 'Reddet' }).first(); if (await r.count()) await r.click().catch(() => {}); };
    const git = async s => { await p.goto('about:blank'); await p.goto(U(s)); await p.waitForTimeout(250); await cerez(); };
    const tik = async s => { const l = typeof s === 'string' ? p.locator(s).first() : s; await l.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(50); await (tel ? l.tap() : l.click()); await p.waitForTimeout(120); };
    const yazi = s => p.locator(s).first().innerText(), say = s => p.locator(s).count();
    const depo = () => p.evaluate(() => ({ s: JSON.parse(localStorage.dm_fit_seans_v1 || '{}'), d: JSON.parse(localStorage.dm_fit || '{}') }));
    const cek = async (a, tam) => { if (GOR) await p.screenshot({ path: path.join(GOR, '116-' + KIP + '-' + a + '.png'), fullPage: !!tam }); };
    const tasma = async t => { const f = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(f <= 1, t + ': yana taşma', f); };

    /* 1 · boş durum: örnek veri yazılmış olsa bile liste uydurma kayıt göstermez */
    await git('fit-programlarim.html'); ok((await depo()).d.gecmis.some(x => x.ornek), 'örnek geçmiş yazılı (ön koşul)');
    await git(SAYFA); ok(/Henüz biten antrenmanın yok/.test(await yazi('#anlKok')) && !await say('.anl-satir'), 'boş durum'); ok(await say('#anlKok .lib-empty a[href]') === 3, 'boş durumda üç yol'); ok(/0 antrenman/.test(await yazi('.pf-stats')), 'boş özet'); await tasma('boş'); await cek('1-bos', true);

    /* 2 · hareket sayfasından: setsiz bitirme kayıt açmaz, setle bitirince pencere, sağ kutu, özet ve liste */
    await git('egzersiz-detay-v1.html?slug=goblet-squat'); await tik('#edFinish'); ok(/Henüz biten set yok/.test(await yazi('#edPlanDurum')) && !((await depo()).s.kayit || []).length, 'setsiz bitirme uyarır, kayıt açılmaz');
    await p.locator('.ed-in-reps').nth(0).fill('12'); await p.locator('.ed-in-kg').nth(0).fill('20'); await tik('.ed-set-row[data-i="0"] .ed-set-check');
    await git(SAYFA); ok(/Goblet Squat/.test(await yazi('.anl-yarim')) && /1\/\d+ set bitti/.test(await yazi('.anl-yarim')), 'hareket sayfasında yarım kalan görünür'); await tik('.anl-yarim a'); await p.waitForURL(/egzersiz-detay-v1\.html\?slug=goblet-squat/); await p.waitForTimeout(250); ok(await p.locator('.ed-in-kg').nth(0).inputValue() === '20', 'Devam Et hareketi kaldığı yerden açar');
    await tik('#edFinish'); ok(/Antrenmanlarım sayfasında görebilirsin/.test(await yazi('#edSumoLead')), 'pencere nereye kaydedildiğini söyler'); ok(await p.locator('#edSumoListe').isVisible(), 'pencerede Antrenmanlarım\'a Git'); await cek('2-pencere'); await tasma('hareket sayfası');
    await tik('#edSumoClose'); ok(/Antrenmanın kaydedildi/.test(await yazi('#edPlanDurum')) && await p.locator('#edPlanDurum a[href="' + SAYFA + '"]').isVisible(), 'pencere kapanınca sağ kutuda kaydın yeri yazar'); await p.locator('#edPlanDurum').scrollIntoViewIfNeeded(); await cek('3-sag-kutu');
    await tik('#edPlanDurum a[href*="kayit="]'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(250); ok(/Antrenmanlarım sayfasına kaydedildi/.test(await yazi('#ozCanli')), 'özet kaydın yerini söyler'); await cek('4-ozet', true); await tasma('özet');
    await tik('#ozListe'); await p.waitForURL(/fit-antrenmanlarim/); await p.waitForTimeout(250); let t = await yazi('.anl-satir'); ok(/Goblet Squat/.test(t) && /1 hareket · 1 set · 240 kg/.test(t) && /Tek hareket/.test(t), 'hareket listede', t); ok(/1 antrenman[\s\S]*240 kg[\s\S]*1 hafta/.test(await yazi('.pf-stats')), 'özet şeridi kayıttan', await yazi('.pf-stats')); ok(!await say('.anl-yarim'), 'bitince yarım kalan kalkar');

    /* 3 · antrenman ekranından; yarım kalan ve Devam Et */
    await git('antrenman-ekrani-v1.html?slug=sinav'); if (await p.locator('[data-is="basla"]:visible').count()) await tik('[data-is="basla"]'); await p.locator('#antV').fill('15'); await tik('[data-is="set"]');
    await git(SAYFA); ok(/Yarım kalan/i.test(await yazi('.anl-yarim')) && /1\/3 set bitti/.test(await yazi('.anl-yarim')), 'yarım kalan antrenman en üstte', await say('.anl-yarim')); await cek('5-yarim');
    await tik('.anl-yarim a'); await p.waitForURL(/antrenman-ekrani/); await p.waitForTimeout(250); ok(/1\/3 set bitti/.test(await yazi('#antCanli')), 'Devam Et kaldığı setten sürer');
    await tik('[data-is="bitir-sor"]'); await tik('.ant-onay [data-is="bitir"]'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(250); await tik('#ozListe'); await p.waitForURL(/fit-antrenmanlarim/); await p.waitForTimeout(250); ok(await say('.anl-satir') === 2 && /Şınav/.test(await yazi('.anl-satir')) && !await say('.anl-yarim'), 'ekrandan biten antrenman listede');

    /* 4 · program gününden (Programlarım'da işaretle, bitir) */
    await p.evaluate(s => { const P = FIT_PROGRAMLAR.bul(s); FIT_SHELL.state.programBasla({ slug: s, ad: P.ad, toplam: P.antrenman, gunler: P.gunler, baslangic: FIT_GUNUM.bugunAd() }); }, PRG);
    await git('fit-programlarim.html'); await tik('#fpxHareketler [data-gg="program"]'); await tik('#fpxBitir'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(250); ok(/Gün tamamlandı/i.test(await yazi('#ozCanli')), 'program günü özeti'); await tik('#ozListe'); await p.waitForURL(/fit-antrenmanlarim/); await p.waitForTimeout(250);
    t = await yazi('.anl-satir'); ok(/4 Hafta Ev Antrenmanı · Hafta 1, Gün 1/.test(t) && /süre ölçülmedi/.test(t), 'program günü listede, süre uydurulmaz', t);

    /* 5 · geçmiş kayıtlar: 40 gün önce bir kendi planı, 8 gün önce iki tek hareket; set kaydı olmayan işaretli gün */
    await p.evaluate(() => { const A = FIT_ANTRENMAN, e = (n, ad, K) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(18, 0, 0, 0); const k = A.bitir({ ad, kaynak: K, sn: 1500, bas: d.toISOString(), hareketler: [{ slug: 'goblet-squat', ad: 'Goblet Squat', olcum: 'kg', setler: [{ v: 10, kg: 10, bitti: true }, { v: 10, kg: 10, bitti: true }] }] }), s = A.oku(), f = FIT_SHELL.state.read(), y = d.toISOString(); f.gecmis.forEach(x => { if (x.tarihISO === k.bitis) x.tarihISO = y; }); FIT_SHELL.state.write(f); s.kayit.forEach(x => { if (x.id === k.id) x.bitis = y; }); s.kayit.sort((a, b) => a.bitis < b.bitis ? 1 : -1); localStorage.dm_fit_seans_v1 = JSON.stringify(s); };
      e(40, 'İtiş Günü', { tur: 'plan', plan: 'yok', gun: 1, etiket: 'Evde Güç · Gün 1' }); e(8, 'Goblet Squat', { tur: 'egzersiz', slug: 'goblet-squat' }); e(8, 'Goblet Squat', { tur: 'egzersiz', slug: 'goblet-squat' });
      FIT_SHELL.state.antrenmanTamamla({ ad: 'Sırt Günü', dk: null, metrik: null, kcal: null, programa: false, kaynak: 'beyan' }); });
    await git(SAYFA); const hepsi = await say('.anl-satir'); ok(hepsi === 7, 'yedi antrenman', hepsi); ok(await say('.anl-gun') === 3, 'tarihe göre üç gün', await say('.anl-gun')); ok(/set kaydı yok/.test(await p.locator('.anl-satir', { hasText: 'Sırt Günü' }).innerText()) && !await p.locator('.anl-satir', { hasText: 'Sırt Günü' }).locator('a').count(), 'set kaydı olmayan gün bağlantısız');
    const dk = await p.evaluate(() => [...document.querySelectorAll('#anlKok button,#anlKok a.btn,#anlKok select')].filter(e => e.offsetParent && (e.offsetHeight < 43.5 || e.offsetWidth < 43.5)).map(e => e.className + ' ' + e.offsetWidth + 'x' + e.offsetHeight)); ok(!dk.length, 'dokunma hedefi en az 44 px', dk.slice(0, 5)); await tasma('dolu liste'); await cek('6-dolu', true);

    /* 6 · süzgeç */
    for (const [tur, n] of [['program', 1], ['kendi', 2], ['tek', 4], ['hepsi', 7]]) { await tik('[data-anl-tur="' + tur + '"]'); ok(await say('.anl-satir') === n && await p.locator('[data-anl-tur="' + tur + '"]').getAttribute('aria-pressed') === 'true', 'tür süzgeci ' + tur, await say('.anl-satir')); }
    const beklenen = await p.evaluate(() => { const T = FIT_TAKVIM, b = T.bugun(), g = n => T.ekleGun(b, -n), hb = T.ekleGun(b, 1 - T.gunNo(b)), ay = d => T.ymd(d).slice(0, 7); return { hafta: 4 + (g(8) >= hb ? 2 : 0), ay: 4 + (ay(g(8)) === ay(b) ? 2 : 0) + (ay(g(40)) === ay(b) ? 1 : 0), uc: 7 }; });
    for (const a of ['hafta', 'ay', 'uc']) { await p.selectOption('#anlAralik', a); await p.waitForTimeout(120); ok(await say('.anl-satir') === beklenen[a], 'tarih aralığı ' + a, [await say('.anl-satir'), beklenen[a]]); }
    await p.selectOption('#anlAralik', 'sec'); await p.waitForTimeout(300); const g8 = await p.evaluate(() => FIT_TAKVIM.ymd(FIT_TAKVIM.ekleGun(FIT_TAKVIM.bugun(), -8)));
    for (const i of ['anlBas', 'anlSon']) await p.evaluate(([i, v]) => { const e = document.getElementById(i); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [i, g8]); await p.waitForTimeout(250); ok(await say('.anl-satir') === 2, 'seçilen tarih aralığı', await say('.anl-satir')); await tasma('tarih seç'); await cek('7-tarih');
    await tik('[data-anl-tur="program"]'); ok(/Bu seçimde antrenman yok/.test(await yazi('#anlKok .lib-empty')), 'süzgeçte sonuç yoksa söyler'); await tik('[data-anl-temizle]'); ok(await say('.anl-satir') === 7, 'süzgeci temizle');

    /* 7 · takvim */
    if (tel) { ok(!await p.locator('#anlTakvim').isVisible(), 'telefonda takvim kapalı başlar'); await tik('[data-anl-takvim]'); }
    const ayi = async v => { while (!await say('[data-anl-gun="' + v + '"]')) await tik('[data-anl-ay="-1"]'); }; await ayi(g8); ok(/2 antrenman/.test(await p.locator('[data-anl-gun="' + g8 + '"]').getAttribute('aria-label')), 'takvimde antrenman günü işaretli'); await cek('8-takvim'); await tasma('takvim');
    await tik('[data-anl-gun="' + g8 + '"]'); ok(await say('.anl-satir') === 2 && await p.locator('[data-anl-gun="' + g8 + '"]').getAttribute('aria-pressed') === 'true', 'güne basınca o gün listelenir'); await tik('[data-anl-gun="' + g8 + '"]'); ok(await say('.anl-satir') === 7, 'yeniden basınca hepsi');

    /* 8 · silme, geri alma, kalıcılık; program günü değişmez, İlerlemem ve sayaç birlikte değişir */
    const satir = p.locator('.anl-satir', { hasText: 'Hafta 1, Gün 1' }), once = await depo(); await tik(satir.locator('[data-anl-sil]')); t = await yazi('.anl-onay'); ok(/Bu kayıt silinsin mi/.test(t) && /gün tamamlanmış kalır/.test(t), 'silmeden önce sorar, program gününü söyler'); await cek('9-onay'); await tasma('onay');
    await tik('[data-anl-hayir]'); ok(await say('.anl-satir') === 7 && !await say('.anl-onay'), 'vazgeç'); await tik(satir.locator('[data-anl-sil]')); await tik('[data-anl-evet]'); ok(await say('.anl-satir') === 6 && await p.locator('#anlGeri').isVisible(), 'silindi, Geri Al görünür'); await cek('10-silindi'); await tasma('silindi');
    let d = await depo(); ok(d.s.kayit.length === once.s.kayit.length - 1 && d.d.gecmis.length === once.d.gecmis.length - 1, 'kayıt ve geçmiş birlikte silinir'); ok(d.d.program.biten === once.d.program.biten && JSON.stringify(d.d.program.yapilan) === JSON.stringify(once.d.program.yapilan), 'program günü tamamlanmış kalır');
    await tik('[data-anl-gerial]'); d = await depo(); ok(await say('.anl-satir') === 7 && !await say('#anlGeri') && JSON.stringify(d.s.kayit) === JSON.stringify(once.s.kayit) && JSON.stringify(d.d.gecmis) === JSON.stringify(once.d.gecmis) && JSON.stringify(d.d.bugun) === JSON.stringify(once.d.bugun), 'geri al kaydı birebir yerine koyar');
    await tik(p.locator('.anl-satir', { hasText: 'Sırt Günü' }).locator('[data-anl-sil]')); await tik('[data-anl-evet]'); await git(SAYFA); ok(await say('.anl-satir') === 6 && !/Sırt Günü/.test(await yazi('#anlKok')), 'silme yenilemede kalıcı, öbür kayıtlar durur', await say('.anl-satir'));

    /* 9 · satır özeti açar; yeniden başlat aynı setleri getirir, program günü ikinci kez sayılmaz */
    await tik(p.locator('.anl-satir', { hasText: 'Hafta 1, Gün 1' }).locator('.anl-ad')); await p.waitForURL(/antrenman-ozeti-v1\.html\?kayit=/); await p.waitForTimeout(400); ok(/Hareketlerin/.test(await yazi('#ozCanli')), 'satır o kaydın özetini açar');
    await git(SAYFA); await tik(p.locator('.anl-satir', { hasText: '240 kg' }).locator('a.btn')); await p.waitForURL(/tekrar=/); await p.waitForTimeout(250); ok(/Goblet Squat/.test(await yazi('#antCanli')) && await p.locator('#antKg').inputValue() === '20' && await p.locator('#antV').inputValue() === '12', 'yeniden başlat aynı set ve ağırlıkla açılır');
    await tik('[data-is="set"]'); await p.waitForTimeout(200); const bit = p.locator('.ant-tamam [data-is="bitir"]'); if (await bit.count()) await tik(bit); else { await tik('[data-is="bitir-sor"]'); await tik('.ant-onay [data-is="bitir"]'); } await p.waitForURL(/antrenman-ozeti/); await git(SAYFA); ok(await say('.anl-satir') === 7, 'tekrar ayrı kayıt olur');
    const pb = (await depo()).d.program.biten; await tik(p.locator('.anl-satir', { hasText: 'Hafta 1, Gün 1' }).locator('a.btn')); await p.waitForURL(/tekrar=/); await p.waitForTimeout(400); await tik('[data-is="set"]'); if (await p.locator('[data-is="bitir-sor"]').count()) { await tik('[data-is="bitir-sor"]'); await tik('.ant-onay [data-is="bitir"]'); } else await tik('.ant-tamam [data-is="bitir"]'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(300); d = await depo(); ok(d.d.program.biten === pb && d.s.kayit.length === 8, 'tekrar edilen program günü ikinci kez sayılmaz', [d.d.program.biten, pb, d.s.kayit.length]);

    /* 10 · sınır: 500 kayıt durur, taşan sessizce kaybolmaz */
    const s = await p.evaluate(() => { const d = FIT_ANTRENMAN.oku(), yedek = JSON.stringify(d), k = d.kayit[0]; d.kayit = []; for (let i = 0; i < 500; i++) { const t = new Date(Date.now() - (i + 1) * 36e5).toISOString(); d.kayit.push({ ...k, id: 'x' + i, bas: t, bitis: t, program: null }); } localStorage.dm_fit_seans_v1 = JSON.stringify(d); const y = FIT_ANTRENMAN.bitir({ ad: 'Sonuncu', kaynak: k.kaynak, sn: 60, bas: new Date().toISOString(), hareketler: k.hareketler }), o = FIT_ANTRENMAN.oku(); return { yedek, n: o.kayit.length, ilk: o.kayit[0].id === y.id, dusen: o.dusen }; });
    ok(s.n === 500 && s.ilk && s.dusen === 1, 'en çok 500 kayıt, çıkan sayılır', [s.n, s.dusen]); await git(SAYFA); ok(/En eski 1 kaydın listeden çıktı/.test(await yazi('.anl-not')), 'çıkan kayıt sayfada yazar'); ok(await say('.anl-satir') === 30, 'liste otuzar açılır'); await tik('[data-anl-daha]'); ok(await say('.anl-satir') === 60, 'daha eski antrenmanları göster'); await p.evaluate(y => localStorage.setItem('dm_fit_seans_v1', y), s.yedek);

    /* 11 · menü: bulunulan sayfa seçili, Antrenmanlarım Programlarım'ın hemen altında */
    const MENU = [SAYFA, 'fit-programlarim.html', 'fit-ilerlemem.html', 'fit-challengelarim.html', 'fit-enerji-defterim.html', 'fit-antrenorum.html', 'mesajlarim-v1.html', 'fit-rozetlerim.html', 'fit-egzersizlerim.html', 'fit-hareket-profilim.html', 'fit-paketlerim.html', 'fit-hesabim.html', 'fit-cozum-merkezi.html', 'hesabim-ozet-v1.html'];
    for (const m of tel ? MENU.slice(0, 3) : MENU) {
      await git(m + (/-v1/.test(m) ? '?auth=1' : '')); await tik(tel ? '#hamburger' : '.acct-btn'); await p.waitForTimeout(tel ? 350 : 150); const kap = tel ? '.d-acct-sub' : '.acct-menu';
      const r = await p.evaluate(k => ({ secili: [...document.querySelectorAll(k + ' a[aria-current="page"]')].map(a => a.getAttribute('href')), sira: [...document.querySelectorAll(k + ' a')].map(a => a.getAttribute('href')), alt: (document.querySelector('.bottom-nav .active') || { textContent: '' }).textContent.trim() }), kap), i = r.sira.indexOf('fit-programlarim.html');
      ok(r.secili.length === 1 && r.secili[0] === m, m + ': menüde yalnız kendi satırı seçili', r.secili); ok(r.sira[i + 1] === SAYFA && r.sira.filter(x => x === SAYFA).length === 1, m + ': Antrenmanlarım Programlarım\'ın altında', r.sira.slice(0, 4)); if (m === SAYFA) { ok(r.alt === 'Programlarım', 'alt çubukta Programlarım seçili', r.alt); await cek('11-menu'); }
    }
    await git('fit-programlarim.html'); await tik(tel ? '#hamburger' : '.acct-btn'); await p.waitForTimeout(350); await tik((tel ? '.d-acct-sub' : '.acct-menu') + ' a[href="' + SAYFA + '"]'); await p.waitForURL(/fit-antrenmanlarim/); ok(true, 'menüden açılır');
    await git('hesabim-ozet-v1.html?auth=1'); ok(await p.locator('main a[href="' + SAYFA + '"]').first().isVisible(), 'hesap sayfasında kısayol'); ok(fs.readFileSync(path.join(KOK, '_ekranlar.html'), 'utf8').includes('href="' + SAYFA + '"'), 'ekran listesinde'); ok(fs.statSync(path.join(KOK, SAYFA)).size < 2e4, 'sayfa hafif');
    ok(!hata.length, 'sayfa ve konsol hatası yok', hata.slice(0, 5));
  } catch (e) { k++; console.log('DURDU', KIP, e.message.split('\n').slice(0, 4).join(' | '), (e.stack.match(/cjs:\d+/) || [])[0]); }
  await b.close(); console.log(KIP + ': ' + g + ' geçti, ' + k + ' kaldı'); return k;
}
(async () => {
  const t0 = Date.now(), l = !process.argv[2] || process.argv[2] === 'hepsi' ? ['1440', '390', 'iphone'] : [process.argv[2]]; let kalan = 0;
  await Promise.all([0, 1].map(async () => { while (l.length) kalan += await kos(l.shift()); }));
  console.log('süre ' + Math.round((Date.now() - t0) / 1000) + ' sn'); process.exit(kalan ? 1 : 0);
})();
