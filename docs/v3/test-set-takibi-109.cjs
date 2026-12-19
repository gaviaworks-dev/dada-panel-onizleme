// 109 · set takibinde Zorluk yok; tekrar, kg, set ekle, sil, tamamla ve bitir aynı çalışır (hareket sayfası + antrenman ekranı)
// node docs/v3/test-set-takibi-109.cjs [görüntü klasörü]   SITE=<fit-site> (boş: yayın kopyası + bekleyen klasörler)
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), fs = require('fs'), path = require('path');
const Y = process.env.SITE || path.resolve(__dirname, '../../../dada-panel-onizleme-v3-yayin/fit-site'), B = process.env.SITE ? [] : ['109', '107', '105', '92'].map(x => `${__dirname}/bekleyen/${x}-fit-site`), G = process.argv[2];
let g = 0, k = 0;
(async () => { await Promise.all([['1440', 'chromium', { viewport: { width: 1440, height: 900 } }], ['390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['iPhone', 'webkit', pw.devices['iPhone 15']]].map(async ([ad, m, o]) => {
  const b = await pw[m].launch(), c = await b.newContext(o), p = await c.newPage(), h = []; p.setDefaultTimeout(8000); p.on('pageerror', e => /access control checks/.test(e.message) || h.push(e.message)) /* file:// altında WebKit'in svg okuma uyarısı; sitede yok */;
  const ok = (s, v, e) => { if (v) g++; else { k++; console.log('KALDI', ad, s, e === undefined ? '' : JSON.stringify(e)); } };
  await c.route('**/*', r => { const u = decodeURIComponent(r.request().url().split(/[?#]/)[0]).replace('file://' + Y, ''), f = B.map(x => x + u).find(x => u[0] === '/' && fs.existsSync(x)); return f ? r.fulfill({ path: f }) : r.continue(); });
  const tik = async s => { const e = p.locator(s).first(); await e.evaluate(x => x.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(150); await (o.hasTouch ? e.tap() : e.click()); await p.waitForTimeout(250); }, kayit = () => p.evaluate(() => JSON.parse(localStorage.dm_fit_seans_v1 || '{"kayit":[]}').kayit);
  try {
    for (const [slug, olcum] of [['goblet-squat', 'kg'], ['plank', 'sure']]) {
      await p.goto('file://' + Y + '/egzersiz-detay-v1.html?auth=1&slug=' + slug); await p.waitForTimeout(900); const cer = p.locator('button:visible', { hasText: 'Reddet' }).first(); if (await cer.count()) { await cer.click(); await p.waitForTimeout(500); }
      const kart = p.locator('.ed-track').first(); ok(slug + ' Zorluk yok', !/zorluk/i.test(await kart.innerText()) && !await p.locator('.ed-rpe').count());
const sut = await p.evaluate(() => { const r = document.querySelector('.ed-set-row'), R = r.getBoundingClientRect(), c = [...r.children].map(x => x.getBoundingClientRect()); return { adet: c.length, sagBos: Math.round(R.right - c[c.length - 1].right), tekrar: Math.round(c[1].width), kg: Math.round(c[2].width), tik: Math.round(c[3].width) }; }); ok(slug + ' satır dolu ve dengeli', sut.adet === 5 && sut.sagBos <= 12 && Math.abs(sut.tekrar - sut.kg) <= 2 && sut.tekrar > 60 && sut.tik >= 40, sut);
      const n = await p.locator('.ed-set-row').count(); await tik('#edSetAdd'); ok(slug + ' set eklendi', await p.locator('.ed-set-row').count() === n + 1);
      await p.locator('.ed-in-reps').nth(0).fill('12'); await p.locator('.ed-in-kg').nth(0).fill('20'); await tik('.ed-set-row[data-i="0"] .ed-set-check'); await tik(`.ed-set-row[data-i="${n}"] .ed-set-del`); ok(slug + ' set silindi', await p.locator('.ed-set-row').count() === n);
      if (G && slug === 'goblet-squat') await kart.screenshot({ path: `${G}/set-${ad}.png` });
      const once = (await kayit()).length; await tik('#edFinish'); await p.waitForTimeout(300); const K = await kayit(), s = K[0] && K[0].hareketler[0].setler[0]; ok(slug + ' kayıt düştü', K.length === once + 1 && s.v === 12 && s.kg === 20 && s.bitti, s); ok(slug + ' özette zorluk yok', !/zorluk/i.test(await p.locator('#edSumoGrid').innerText()));
    }
    await p.goto('file://' + Y + '/antrenman-ekrani-v1.html?auth=1&slug=goblet-squat&hareket=goblet-squat'); await p.waitForTimeout(900);
    if (await p.locator('[data-is="basla"]:visible').count()) await tik('[data-is="basla"]:visible');
    const var_ = await p.locator('#antV').count(); ok('antrenman ekranı açıldı', var_ === 1, (await p.locator('main').innerText()).slice(0, 200));
    if (var_) { ok('ekran Zorluk yok', !/zorluk/i.test(await p.locator('main').innerText())); if (await p.locator('#antKg').count()) await p.locator('#antKg').fill('16'); await p.locator('#antV').fill('11'); if (G) await p.locator('.ant-giris').screenshot({ path: `${G}/ekran-${ad}.png` }); await tik('[data-is="set"]'); const s = await p.evaluate(() => JSON.parse(localStorage.dm_fit_seans_v1).acik.hareketler[0].setler[0]); ok('ekran seti yazdı', s.bitti && +s.v === 11, s); ok('ekran taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); }
    ok('betik hatası yok', !h.length, h);
  } catch (e) { ok('yarıda kaldı', false, e.message.slice(0, 250)); } await b.close(); }));
console.log('geçti', g, 'kaldı', k); process.exit(k ? 1 : 0); })();
