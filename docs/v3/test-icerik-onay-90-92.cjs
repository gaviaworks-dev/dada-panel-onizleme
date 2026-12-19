/* 90-92 zinciri (egzersiz, besin, challenge): node test-icerik-onay-90-92.cjs <jpg> [klasör]
   Panel sayfaları bu depodan, Fit sitesi docs/v3/bekleyen/92-fit-site + SITE klasöründen okunur. Chromium 1440, Chromium 390 ve WebKit iPhone 15 aynı anda. */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '../..'), SITE = process.env.SITE || path.resolve(D, '../dada-panel-onizleme-v3-yayin'), EK = path.join(__dirname, 'bekleyen/92-fit-site'), FOTO = process.argv[2], G = process.argv[3] || require('os').tmpdir();
const M = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', json: 'application/json' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]).replace(/^\//, ''), s = u.startsWith('fit-site/');
  const aday = s ? [path.join(EK, u.slice(9)), path.join(SITE, u)] : [path.join(D, u)], f = aday.find(x => fs.existsSync(x));
  if (!f) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (M[f.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise(o => srv.listen(0, o)); const K = 'http://localhost:' + srv.address().port + '/';
  const kos = async (ad, tur, opt) => {
    const b = await pw[tur].launch(), L = [], h = [], ok = (x, m) => L.push((x ? 'geçti ' : 'KALDI ') + ad + ' · ' + m);
    const zincir = async (isim, f) => {
      if (process.env.ZINCIR && process.env.ZINCIR !== isim) return;
      const c = await b.newContext(opt); await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
      c.on('page', p => { p.on('pageerror', e => h.push(isim + ' ' + e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(K) && !/favicon/.test(r.url())) h.push(isim + ' 404 ' + r.url().slice(K.length)); }); });
      const git = async u => { const p = await c.newPage(); p.setDefaultTimeout(8000); await p.goto(K + u, { waitUntil: 'load' }); await p.waitForTimeout(500); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), isim + ': taşma yok ' + u.split('/').pop()); return p; };
      const dep = async (p, m) => JSON.parse(await p.evaluate(a => localStorage.getItem('dadaIcerik:' + a), m) || '{}');
      const kaydet = async p => { await p.locator('.kb-kaydet [data-kaydet]:visible').first().click(); await p.waitForTimeout(900); };
      const sec = async (p, alan, v) => { const x = p.locator(`[data-alan-id="${alan}"]:visible`).first(); await x.locator('.kb-secim-btn').click(); await p.waitForTimeout(200); await p.locator(`.kb-secim-menu:visible button[data-deger="${v}"]`).first().click(); await p.waitForTimeout(200); };
      const yukle = async p => {
        const k = p.locator('[data-alan-id="kapak"]').first(); await k.scrollIntoViewIfNeeded();
        const [w] = await Promise.all([p.waitForEvent('filechooser'), k.getByRole('button', { name: /Yükle|Değiştir/ }).first().click()]); await w.setFiles(FOTO); await p.waitForTimeout(900);
        const pen = await p.locator('[role=dialog]:visible').count(); ok(pen > 0, isim + ': kırpma penceresi açıldı');
        const bt = p.locator('[role=dialog]:visible button:visible', { hasText: /^\s*(Kırp|Uygula|Kullan|Kırp ve Kullan|Görseli Kullan|Kaydet|Tamam)\s*$/ }).last(); if (await bt.count()) await bt.click(); await p.waitForTimeout(1200);
      };
      const karar = async (u, v, ger) => {
        const p = await git(u); await p.locator('[data-td-karar] .kb-secim-btn').click(); await p.waitForTimeout(250); await p.locator(`[data-td-karar] [data-deger="${v}"]`).click(); await p.waitForTimeout(250);
        if (ger) await p.locator('[data-td-gerekce] textarea').fill(ger); await kaydet(p); const o = p.locator('[data-onay-evet]:visible, .sa-modal button:visible').filter({ hasText: /^\s*(Onayla|Reddet)\s*$/ }).last(); if (await o.count()) { await o.click(); await p.waitForTimeout(800); } return p;
      };
      try { await f({ c, git, dep, kaydet, sec, yukle, karar, ok: (x, m) => ok(x, isim + ': ' + m) }); } catch (e) { ok(false, isim + ' yarıda kaldı: ' + e.message.split('\n')[0]); }
      await c.close();
    };
    const kucuk = opt.viewport && opt.viewport.width < 600 || /iPhone/.test(ad);
    await Promise.all([
      /* ------- 90, 91: egzersiz ------- */
      zincir('egzersiz', async ({ git, dep, kaydet, sec, yukle, karar, ok }) => {
        const l = await git('fit-antrenor-v3/program/egzersizler.html'), s = l.locator('tr[data-satir="plank"]'), ara = async () => { const q = l.locator('[data-liste-ara]'); if (!await q.isVisible()) { await l.locator('.filter-bar button:visible, .kb-liste-ust button[aria-label*="ra"]:visible').first().click(); await l.waitForTimeout(250); } await q.fill('Plank'); await l.waitForTimeout(500); }; await ara();
        await s.locator('[data-eg-goster]').click(); await l.waitForTimeout(500); const w = l.locator('[role=dialog]:visible').last();
        ok(await w.count() === 1 && await w.locator('input:visible, textarea:visible, .kb-secim:visible, [data-kaydet]:visible').count() === 0, 'göz penceresi yalnız gösteriyor'); await l.screenshot({ path: `${G}/${ad}-goz.png` });
        await l.keyboard.press('Escape'); await l.waitForTimeout(400); await s.locator('[data-diger]').click(); await l.waitForTimeout(300);
        await l.locator('.kb-diger-menu a:visible', { hasText: 'Düzenle' }).click(); await l.waitForLoadState('load'); await l.waitForTimeout(700); ok(/egzersiz\.html\?.*id=plank/.test(l.url()), '⋯ > Düzenle ayrı sayfayı açıyor');
        for (const a of ['zorluk', 'ekipman', 'onerilen-set', 'onerilen-hedef']) ok(await l.locator(`.kb-secim[data-alan-id="${a}"]`).count() === 1, a + ' açılır liste');
        await sec(l, 'zorluk', 'orta'); await sec(l, 'onerilen-set', '4'); await yukle(l); await kaydet(l);
        let k = (await dep(l, 'fit'))['egzersiz:plank']; ok(k && k.durum === 'onay-bekliyor', 'kayıt onaya gitti'); ok(k && k.degisen.join() === 'zorluk,onerilen-set', 'değişen alanlar: ' + (k && k.degisen)); ok(k && k.kapak && k.kapak.veri.startsWith('data:image/jpeg'), 'kapak kayıtta');
        const ol = k && await l.evaluate(v => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth + 'x' + i.naturalHeight); i.src = v; }), k.kapak.veri); ok(ol === '1200x750', 'kapak ölçüsü ' + ol); ok(/Onay bekliyor/.test(await l.locator('[data-ic-durum]').innerText()), 'formda "Onay bekliyor"');
        let t = await git('fit-site/egzersiz-detay-v1.html?slug=plank'); ok(!(await t.locator('#edDemo').getAttribute('style')).includes('data:image'), 'onaydan önce sitede eski görsel');
        const al = await git('fit-admin-v3/moduller/hareket/index.html'); ok((await al.locator('[data-ic-onay-say]').innerText()).trim() === '2', 'yönetim düğmesinde bekleyen sayısı 2');
        await al.locator('a[href="egzersiz-onaylari.html"]').click(); await al.waitForLoadState('load'); await al.waitForTimeout(700); const r = al.locator('tr[data-icerik-kayit="plank"]'); ok(await r.count() === 1, 'onay listesinde satır'); const u = 'fit-admin-v3/moduller/hareket/' + await r.locator('.row-acts a[href]').first().getAttribute('href');
        let d = await git(u); ok(/Zorluk/.test(await d.locator('.td-farklar').innerText()) && /Orta/.test(await d.locator('.td-farklar').innerText()), 'ayrıntıda eski ve yeni'); await d.screenshot({ path: `${G}/${ad}-egzersiz-onay.png`, fullPage: true });
        await karar(u, 'duzeltme', 'Görsel bulanık'); await l.reload(); await l.waitForTimeout(700); ok(/Düzeltme istendi/.test(await l.locator('[data-ic-durum]').innerText()) && /Görsel bulanık/.test(await l.locator('[data-ic-not]').innerText()), 'antrenör düzeltme notunu görüyor');
        await sec(l, 'onerilen-set', '5'); await kaydet(l); await al.goto(K + 'fit-admin-v3/moduller/hareket/egzersiz-onaylari.html'); await al.waitForTimeout(600); const u2 = 'fit-admin-v3/moduller/hareket/' + await r.locator('.row-acts a[href]').first().getAttribute('href'); ok(u2 !== u, 'yeniden gönderim yeni kayıt');
        await karar(u2, 'onayla'); k = (await dep(l, 'fit'))['egzersiz:plank']; ok(k.durum === 'onaylandi', 'onay kaydedildi');
        t = await git('fit-site/egzersiz-detay-v1.html?slug=plank'); ok((await t.locator('#edDemo').getAttribute('style')).includes('data:image') && await t.locator('[data-ex="seviye"]').first().innerText() === 'Orta', 'onaydan sonra sitede yeni görsel ve zorluk'); ok(/Plank \(Şınav/.test(await t.locator('h1').first().innerText()), 'değişmeyen ad sitede aynı'); await t.screenshot({ path: `${G}/${ad}-site-egzersiz.png` });
        const ku = await git('fit-site/egzersiz-kutuphane-v1.html'); ok(await ku.evaluate(() => { const c = document.querySelector('.kyt-btn[data-slug="plank"]').closest('.ex-card'); return c.querySelector('.ex-media').style.backgroundImage.includes('data:image') && c.getAttribute('data-seviye') === '2'; }), 'site kütüphane kartı yeni');
        const f = await git('fit-admin-v3/moduller/hareket/egzersiz.html?id=plank'); await f.waitForTimeout(500); ok(await f.locator('[data-alan-id="onerilen-set"]').inputValue() === '5' && await f.locator('[data-alan-id="seviye"] input:checked').getAttribute('value') === '2', 'yönetim formunda yeni değerler');
        await l.goto(K + 'fit-antrenor-v3/program/egzersizler.html'); await l.waitForTimeout(600); await ara(); ok(/5 ×/.test(await s.innerText()) && /Orta/.test(await s.innerText()), 'antrenör listesinde yeni değerler');
      }),
      /* ------- 90 ortak kural: Diet besin ------- */
      zincir('besin', async ({ git, dep, kaydet, sec, karar, ok }) => {
        const l = await git('diet-diyetisyen-v3/program/besinler.html'), s = l.locator('tr[data-satir="avokado"]'); await s.locator('[data-satir-detay]').click(); await l.waitForTimeout(500);
        const w = l.locator('[role=dialog]:visible').last(); ok(await w.count() === 1 && await w.locator('input:visible, textarea:visible, [data-kaydet]:visible').count() === 0, 'göz penceresi yalnız gösteriyor'); await l.keyboard.press('Escape'); await l.waitForTimeout(400);
        await s.locator('[data-diger]').click(); await l.waitForTimeout(300); await l.locator('.kb-diger-menu a:visible', { hasText: 'Düzenle' }).click(); await l.waitForLoadState('load'); await l.waitForTimeout(700); ok(/besin\.html\?id=avokado/.test(l.url()), '⋯ > Düzenle ayrı sayfayı açıyor');
        await l.locator('[data-alan-id="lif"]').fill('9.1'); await l.locator('[data-alan-id="aciklama"]').fill('Doymamış yağ ve lif kaynağı.'); await kaydet(l); let k = (await dep(l, 'diet'))['besin:avokado']; ok(k && k.durum === 'onay-bekliyor' && k.degisen.join() === 'aciklama,lif', 'kayıt onaya gitti (' + (k && k.degisen) + ')');
        const a = await git('diet-admin-v3/moduller/beslenme/besin-onaylari.html'), r = a.locator('tr[data-icerik-kayit="avokado"]'); ok(await r.count() === 1, 'onay listesinde satır'); const u = 'diet-admin-v3/moduller/beslenme/' + await r.locator('.row-acts a[href]').first().getAttribute('href');
        const d = await karar(u, 'onayla'); await d.screenshot({ path: `${G}/${ad}-besin-onay.png`, fullPage: true }); ok((await dep(l, 'diet'))['besin:avokado'].durum === 'onaylandi', 'onay kaydedildi');
        await l.goto(K + 'diet-diyetisyen-v3/program/besinler.html'); await l.waitForTimeout(600); ok(/9,1/.test(await s.innerText()), 'diyetisyen listesinde yeni değer');
        await l.goto(K + 'diet-diyetisyen-v3/program/besin.html?id=avokado'); await l.waitForTimeout(700); await l.locator('[data-alan-id="lif"]').fill('8'); await kaydet(l); k = (await dep(l, 'diet'))['besin:avokado']; ok(k.durum === 'onay-bekliyor' && k.onayli && k.onayli.alan.lif === '9.1', 'yeni değişiklikte onaylı hâl duruyor');
        await l.locator('[data-alan-id="lif"]').fill('9.1'); await kaydet(l); k = (await dep(l, 'diet'))['besin:avokado']; ok(k.durum === 'onaylandi', 'geri alınca bekleyen değişiklik kalkıyor');
      }),
      /* ------- 92: challenge ------- */
      zincir('challenge', async ({ git, dep, kaydet, sec, yukle, karar, ok }) => {
        const p = await git('fit-antrenor-v3/program/challenge.html?yeni=1'); await p.locator('[data-alan-id="challenge-adi"]').fill('10 Gün <b>Esneme</b>'); await p.locator('[data-alan-id="kisa-hedef"]').fill('Her sabah on dakika.'); await sec(p, 'kategori', 'kondisyon'); await p.locator('[data-alan-id="sure-gun"]').fill('10'); await p.locator('[data-alan-id="gunluk-sure"]').fill('10 dk');
        await sec(p, 'hedef-tipi', 'genel-form'); const kt = p.locator('[data-alan-id="katilimcilar"]'); await kt.locator('[data-ac]').click(); await p.waitForTimeout(400); const pn = p.locator('[role=dialog]:visible').last(); await pn.getByText('Elif Ş.').first().click(); await p.waitForTimeout(200); const tm = pn.locator('button:visible', { hasText: /^\s*(Ekle|Seç|Tamam|Uygula|Kaydet).*$/ }).last(); if (await tm.count()) await tm.click(); await p.waitForTimeout(400);
        await yukle(p); await p.locator('#fKapakAlt').fill('Esneyen kişi');
        await p.locator('.sa-form-tab[data-panel="pKural"]').click(); await p.locator('[data-alan-id="gunluk-gorev"]').fill('10 dk esneme'); await sec(p, 'kanit-tipi', 'medya'); await p.locator('[data-alan-id="telafi-hakki"]').fill('3'); await p.locator('[data-alan-id="puan"]').fill('120');
        await p.locator('.sa-form-tab[data-panel="pTas"]').click(); await p.locator('[data-blok-ekle="#blTas"]').click(); await p.waitForTimeout(500); await p.locator('#blTas [data-alan-id="rozet-adi"]').first().fill('Yarıladın'); await p.locator('#blTas [data-alan-id="esik"]').first().fill('5'); await p.screenshot({ path: `${G}/${ad}-challenge-tas.png` });
        await kaydet(p); const id = '10-gun-b-esneme-b'; let k = (await dep(p, 'fit'))['challenge:' + id]; ok(k && k.ozel && k.durum === 'taslak', 'yeni challenge danışanlara özel başlıyor'); ok(!(await p.locator('[data-ic-gonder]').isVisible()), 'özelken yayına gönderilemiyor');
        await p.locator('[data-alan-id="yalniz-danisanlarima-ozel"]').evaluate(x => x.closest('.toggle').click()); await p.waitForTimeout(300); await p.locator('[data-ic-gonder]').click(); await p.waitForTimeout(1000); k = (await dep(p, 'fit'))['challenge:' + id]; ok(k.durum === 'onay-bekliyor' && !k.ozel, 'yayına gönderildi'); ok(!!k.kapak, 'kapak kayıtta'); ok(!('Kaçırılabilecek' in k.yazi) && !k.yazi.katilimcilar, 'danışan listesi onaya gitmiyor');
        const l = await git('fit-antrenor-v3/program/challengelar.html'), s = l.locator(`tr[data-satir="${id}"]`); ok(await s.count() === 1 && /onay bekliyor/.test(await s.innerText()), 'listede yeni satır'); ok((await l.locator('[data-sekme="hepsi"] .ch-cnt').first().textContent()).trim() === '7', 'sekme sayısı yeni satırı sayıyor'); await l.screenshot({ path: `${G}/${ad}-challenge-liste.png` });
        let m = await git('fit-site/challenge-merkezi-v1.html'); const var0 = await m.locator(`.cc-card a[href*="${id}"], .cc-card [data-katil="${id}"]`).count(); ok(var0 === 0, 'onaydan önce sitede yok');
        const a = await git('fit-admin-v3/moduller/program/challenge-onaylari.html'), r = a.locator(`tr[data-icerik-kayit="${id}"]`); ok(await r.count() === 1, 'yönetim onay listesinde'); const u = 'fit-admin-v3/moduller/program/' + await r.locator('.row-acts a[href]').first().getAttribute('href');
        const d = await karar(u, 'onayla'); const ek = await d.locator('.td-farklar').innerText(); ok(/Challenge tipi/.test(ek) && /Kilometre taşları/.test(ek) && !/kilometre-taslari/.test(ek), 'onay ekranında alan adları düzgün'); await d.screenshot({ path: `${G}/${ad}-challenge-onay.png`, fullPage: true }); ok((await dep(p, 'fit'))['challenge:' + id].durum === 'onaylandi', 'onay kaydedildi');
        m = await git('fit-site/challenge-merkezi-v1.html'); ok(await m.locator(`.cc-card [data-katil="${id}"]`).count() === 1, 'onaydan sonra challenge merkezinde');
        const c1 = await git('fit-site/challenge-v1.html?slug=' + id), y = async q => (await c1.locator(`[data-ch="${q}"]`).first().innerText()).trim(); ok(await y('baslik') === '10 Gün <b>Esneme</b>', 'ad düz yazı olarak basılıyor'); ok(await y('kuralGorev') === '10 dk esneme' && await y('kuralKanit') === 'Fotoğraf ya da video' && /Ayda 3/.test(await y('kuralTelafi')) && /120/.test(await y('kuralPuan')) && await y('kuralRozet') === 'Yarıladın', 'Kural kartı formdan geliyor'); ok(await c1.locator('.earn-card').count() === 1, 'kilometre taşı formdan geliyor'); await c1.screenshot({ path: `${G}/${ad}-site-challenge.png`, fullPage: true });
        const an = await git('fit-site/antrenor-detay-v1.html?slug=selin-aksoy'); await an.locator('[data-tab="challenge"]').first().click(); await an.waitForTimeout(400); ok(await an.locator('[data-pane="challenge"] .prog-card').count() === 2, 'antrenör profilinde iki challenge'); await an.screenshot({ path: `${G}/${ad}-site-profil.png` });
        const ad2 = await git('fit-admin-v3/moduller/program/challenge.html'); ok(await ad2.locator(`tr[data-satir="${id}"]`).count() === 1, 'yönetim challenge listesinde'); const f = await git('fit-admin-v3/moduller/program/challenge-duzenle.html?id=' + id); await f.waitForTimeout(500); ok(await f.locator('[data-alan-id="gunluk-gorev"]').inputValue() === '10 dk esneme' && await f.locator('#blTas .kb-blok').count() === 1, 'yönetim formunda aynı değerler'); await f.screenshot({ path: `${G}/${ad}-yonetim-challenge.png`, fullPage: true });
        /* yayında olanı düzenleme */
        const e = await git('fit-antrenor-v3/program/challenge.html?id=30-gunde-hareket-aliskanligi'); await e.locator('[data-alan-id="kisa-hedef"]').fill('Her gün küçük bir adım.'); await kaydet(e); const z = (await dep(e, 'fit'))['challenge:30-gunde-hareket-aliskanligi']; ok(z.durum === 'onay-bekliyor' && z.site === 'hareket-aliskanligi', 'yayındaki challenge değişikliği onaya gitti');
        const c2 = await git('fit-site/challenge-v1.html'); ok(!/küçük bir adım/.test(await c2.locator('body').innerText()), 'onaya kadar sitede eski metin');
        const b1 = await git('fit-antrenor-v3/program/challenge.html?id=21-gun-sinav-challenge'); ok(await b1.locator('[data-alan-id="sure-gun"]').inputValue() === '21' && (await b1.locator('[data-alan-id="katilimcilar"]').innerText()).includes('Mert K.'), 'öbür challenge kendi bilgileriyle açılıyor');
      })
    ]);
    ok(!h.length, 'sayfa hatası yok ' + [...new Set(h)].slice(0, 5).join(' | ')); await b.close(); return L;
  };
  const R = (await Promise.all([kos('Chromium 1440', 'chromium', { viewport: { width: 1440, height: 1000 } }), kos('Chromium 390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), kos('WebKit iPhone 15', 'webkit', { ...pw.devices['iPhone 15'] })])).flat();
  console.log(R.filter(x => x.startsWith('KALDI')).join('\n')); console.log('geçti', R.filter(x => x.startsWith('geçti')).length, 'kaldı', R.filter(x => x.startsWith('KALDI')).length); fs.writeFileSync(G + '/sonuc-90-92' + (process.env.ZINCIR ? '-' + process.env.ZINCIR : '') + '.txt', R.join('\n')); srv.close();
})();
