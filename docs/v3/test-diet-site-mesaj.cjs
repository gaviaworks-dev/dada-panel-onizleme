/* Diet danışan mesajları (madde 75 + 77), iki yönde gerçek panel sayfasıyla: node docs/v3/test-diet-site-mesaj.cjs [1440|390|iphone|iphone-gizli]
   Küçük test videosu ffmpeg ile geçici klasörde üretilir. GORSEL=klasör verilirse ekran görüntüleri oraya yazılır. */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const KOK = path.resolve(__dirname, '../..'), G = process.env.GORSEL || fs.mkdtempSync(path.join(os.tmpdir(), 'diet-mesaj-')), A = 'dadaMesaj:diet';
const TUR = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', json: 'application/json' };
const video = (ad, ek) => { const f = path.join(G, ad); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc=size=320x240:rate=12:duration=2', ...ek, f]); return f; };
const PDF = { name: 'haftalik-liste.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n%%EOF\n') };
(async () => {
  const webm = video('tabak.webm', ['-c:v', 'libvpx', '-b:v', '200k']), mp4 = video('tabak.mp4', ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']);
  const s = http.createServer((q, r) => { const f = path.join(KOK, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(KOK)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TUR[path.extname(f).slice(1)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
  await new Promise(r => s.listen(0, '127.0.0.1', r)); const U = 'http://127.0.0.1:' + s.address().port + '/', istenen = process.argv.slice(2); let kotu = 0;
  for (const w of istenen.length ? istenen : ['1440', '390', 'iphone', 'iphone-gizli']) {
    const ip = w.startsWith('iphone'), gizli = w === 'iphone-gizli', dar = w !== '1440', vd = ip ? mp4 : webm, b = ip ? gizli ? await pw.webkit.launch() : null : await pw.chromium.launch(), /* iPhone: kalıcı profil = normal Safari penceresi; geçici profil gizli pencere gibidir, Blob saklamaz */
      c = gizli ? await b.newContext(pw.devices['iPhone 15']) : ip ? await pw.webkit.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'wk-')), pw.devices['iPhone 15']) : await b.newContext({ viewport: { width: +w, height: 900 } });
    let top = 0, ok = 0; const T = (ad, v, ek) => { top++; if (v) ok++; else { kotu++; console.log('  KIRMIZI ' + w + ' · ' + ad + (ek !== undefined ? ' · ' + String(ek).slice(0, 220) : '')); } };
    const dis = [], hata = []; c.on('request', r => { if (!/^(http:\/\/127|data:|blob:)/.test(r.url())) dis.push(r.url()); });
    const yeni = async y => { const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => hata.push(y + ' · ' + e.message)); p.on('response', r => { if (r.status() > 399) hata.push(r.url()); }); await p.goto(U + y); await p.waitForTimeout(500); return p; };
    const bas = (p, q) => ip ? p.locator(q).first().tap() : p.locator(q).first().click(), kayit = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '[]'), A), son = async p => (await kayit(p)).pop() || {};
    const foto = async p => ({ name: 'ogle.png', mimeType: 'image/png', buffer: Buffer.from((await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const x = c.getContext('2d'); x.fillStyle = '#7fae8f'; x.fillRect(0, 0, 1200, 900); x.fillStyle = '#fff'; x.beginPath(); x.arc(600, 450, 330, 0, 7); x.fill(); return c.toDataURL(); })).split(',')[1], 'base64') });
    const bekle = async (f, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await f()) return true; } catch (e) {} await new Promise(r => setTimeout(r, 120)); } return false; };
    const ekle = async (p, tur, dosya, yazi) => { await p.setInputFiles('.mj [data-dosya="' + tur + '"]', dosya); await p.waitForSelector('.mj-onizle [data-is="oniz-gonder"]:not([disabled])'); if (yazi) await p.fill('.mj-onizle textarea', yazi); };
    const gonder = async p => { await bas(p, '[data-is="oniz-gonder"]'); await p.waitForSelector('.mj-onizle', { state: 'hidden' }); await p.waitForTimeout(250); };
    const altta = p => p.evaluate(() => { const a = document.querySelector('.mj-akis'); return a.scrollHeight - a.scrollTop - a.clientHeight < 4; });
    const oynar = async (p, kok) => { const v = p.locator(kok + ' video').first(); if (!await bekle(async () => await v.count())) return false; return v.evaluate(async e => { e.muted = true; try { await e.play(); } catch (x) { return false; } for (let i = 0; i < 40; i++) { if (e.currentTime > .1) return true; await new Promise(r => setTimeout(r, 100)); } return false; }); };

    /* girişler */
    const g = await yeni('diet-site/index.html');
    if (dar) { await bas(g, '#hamburger'); await g.waitForTimeout(500); T('çekmecede Mesajlar', await g.locator('#drawer a[href="mesajlar.html"]').isVisible()); await bas(g, '#drawerClose'); await g.waitForTimeout(400); }
    else { await g.click('.acct-btn'); await g.waitForTimeout(300); T('hesap menüsünde Mesajlar', await g.locator('.acct-menu a[href="mesajlar.html"]').isVisible()); await g.keyboard.press('Escape'); }
    T('okunmamış yokken rozet yok', await g.locator('[data-mesaj-say]:visible').count() === 0);
    const p = await yeni('diet-site/index.html'); await bas(p, '.sekmeler a[href="mesajlar.html"]'); await p.waitForURL(/mesajlar\.html/); await p.waitForTimeout(500);
    T('noindex', await p.getAttribute('meta[name=robots]', 'content') === 'noindex, nofollow'); T('taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    T('seçili sekme görünür', await p.evaluate(() => { const r = document.querySelector('.sekme.aktif').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }));
    if (dar) { await bas(p, '.mj-kisi'); await p.waitForTimeout(400); T('sohbet tam ekran', await p.evaluate(() => { const r = document.querySelector('.mj-sohbet').getBoundingClientRect(), e = document.elementFromPoint(innerWidth / 2, innerHeight - 30); return r.top === 0 && Math.abs(r.height - innerHeight) < 3 && !!e.closest('.mj-sohbet'); })); }
    else T('yazı kutusu ekranda', await p.evaluate(() => document.querySelector('.mj-yaz').getBoundingClientRect().bottom <= innerHeight));
    T('başlık diyetisyen', await p.textContent('.mj-bas-ad b') === 'Selin Aksoy'); T('açılışta en altta', await altta(p));

    /* danışan → diyetisyen */
    await p.fill('.mj-yaz textarea', 'Merhaba <b>test</b>'); await bas(p, '[data-is="gonder"]'); await p.waitForTimeout(250);
    let m = await son(p); T('metin gider', m.metin === 'Merhaba <b>test</b>' && m.yon === 'danisan' && m.danisan === 'ceren-duman' && !m.ek, JSON.stringify(m)); T('metin düz yazılır', await p.locator('.mj-metin b').count() === 0); T('tek tik', await p.locator('.mj-msj.ben').last().locator('[aria-label="Gönderildi"]').count() === 1);
    await bas(p, '[data-is="ek"]'); T('ek menüsünde öğün fotoğrafı', await bekle(() => p.locator('.mj-menu').getByText('Öğün fotoğrafı').isVisible())); T('ek menüsü önde, dokunulabilir', await p.evaluate(() => [...document.querySelectorAll('.mj-menu>*')].every(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return x && e.contains(x); }))); await p.screenshot({ path: G + '/mj-ek-' + w + '.png' }); await p.keyboard.press('Escape');
    await ekle(p, 'etiketli', await foto(p), 'Porsiyon uygun mu?'); await bas(p, '.mj-onizle [data-deger="Öğle Yemeği"]'); T('önizleme görünür', await p.locator('.mj-onizle-orta img').isVisible()); await p.screenshot({ path: G + '/mj-onizle-' + w + '.png' });
    const once = (await kayit(p)).length; T('gönderilmeden kayıt olmaz', once === 1, once); await gonder(p);
    m = await son(p); const ogun = m.id; T('öğün fotoğrafı gider', m.ek && m.ek.tur === 'foto' && m.ek.etiket === 'ogun-fotografi' && m.ek.ogun === 'Öğle Yemeği' && /^data:image\/jpeg/.test(m.ek.kapak) && m.ek.dosya, JSON.stringify(m).slice(0, 200));
    await ekle(p, 'galeri', vd, 'Tabağın videosu'); T('video önizlemede oynar', await oynar(p, '.mj-onizle-orta')); await gonder(p); m = await son(p); const vDan = m.id; T('video gider', m.ek && m.ek.tur === 'video' && m.ek.sure === 2 && m.ek.kapak, JSON.stringify(m).slice(0, 200));
    await ekle(p, 'belge', PDF); await gonder(p); m = await son(p); T('belge gider', m.ek && m.ek.tur === 'dosya' && m.ek.ad === PDF.name);
    T('yeni mesajda en alta iner', await altta(p)); await p.screenshot({ path: G + '/mj-dolu-' + w + '.png' });
    await p.setInputFiles('.mj [data-dosya="galeri"]', { name: 'buyuk.png', mimeType: 'image/png', buffer: Buffer.alloc(10.5 * 1048576) }); T('10 MB üstü söylenir', await bekle(async () => /en çok 10 MB/.test(await p.textContent('.mj-bildirim')))); T('aşan dosya eklenmez', (await kayit(p)).length === 4);

    /* panel: görür, oynatır, değerlendirir, kendi eklerini gönderir */
    const q = await yeni('diet-diyetisyen-v3/danisan/sohbet.html?danisan=ceren-duman'); await q.waitForTimeout(500); const Q = id => '.mj-msj[data-mid="' + id + '"]';
    T('panel: metin, video, belge görünür', /Merhaba/.test(await q.textContent('.mj-akis')) && await q.locator(Q(vDan)).count() === 1 && /haftalik-liste\.pdf/.test(await q.textContent('.mj-akis')));
    T('panel: öğün adı ve inceleme bekliyor', /Öğle Yemeği/.test(await q.textContent(Q(ogun))) && /İnceleme bekliyor/.test(await q.textContent(Q(ogun)))); await q.screenshot({ path: G + '/mj-panel-' + w + '.png' });
    T('site: okundu tiki yenilemeden', await bekle(() => p.locator('.mj-msj.ben').last().locator('[aria-label="Okundu"]').count()));
    await bas(q, Q(vDan) + ' .mj-ortam'); await q.waitForTimeout(400); T('panel: danışanın videosu oynar', await oynar(q, '.mj-ortam-kap')); await q.keyboard.press('Escape'); await q.waitForTimeout(500);
    await p.goto(U + 'diet-site/index.html'); await p.waitForTimeout(300); /* sohbetten çık: rozet denenir */
    await bas(q, Q(ogun) + ' .mj-baglanti'); await q.waitForSelector('#mjGeri'); await q.fill('#mjGeri', 'Porsiyon uygun, sebzeyi artır.'); await q.getByRole('button', { name: 'Geri Bildirimi Gönder' }).click(); await q.waitForTimeout(500);
    m = await son(q); T('panel: geri bildirim yazıldı', m.yon === 'uzman' && m.yanitId === ogun && !!m.degerlendirme, JSON.stringify(m)); T('panel: durum Değerlendirildi', /Değerlendirildi/.test(await q.textContent(Q(ogun))));
    await ekle(q, 'galeri', await foto(q), 'Örnek tabak'); await gonder(q); const fUz = (await son(q)).id; await ekle(q, 'galeri', vd, 'Hazırlanışı'); await gonder(q); const vUz = (await son(q)).id; await ekle(q, 'belge', PDF, 'Alışveriş listen'); await gonder(q); const dUz = (await son(q)).id;

    /* diyetisyen → danışan */
    T('site: rozet 4, yenilemeden', await bekle(async () => (await p.locator('.sekmeler [data-mesaj-say]').textContent()) === '4'), await p.locator('.sekmeler [data-mesaj-say]').textContent()); T('giriş kartı: 4 yeni mesaj', /4 yeni mesaj/.test(await p.textContent('[data-mesaj-say="yeni"]'))); await p.screenshot({ path: G + '/mj-rozet-' + w + '.png', fullPage: true });
    await bas(p, '#mjAc'); await p.waitForURL(/mesajlar/); await p.waitForTimeout(700); T('karttan doğrudan sohbet açılır', await p.locator('.mj-akis').isVisible());
    T('site: geri bildirim ve durum', /sebzeyi artır/.test(await p.textContent('.mj-akis')) && /Değerlendirildi/.test(await p.textContent(Q(ogun))));
    await bas(p, Q(fUz) + ' .mj-ortam'); T('site: gelen fotoğraf büyür', await bekle(() => p.locator('.mj-perde .mj-ortam-kap img').evaluate(i => i.naturalWidth === 1200))); await p.screenshot({ path: G + '/mj-foto-' + w + '.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    await bas(p, Q(vUz) + ' .mj-ortam'); T('site: gelen video oynar', await oynar(p, '.mj-perde .mj-ortam-kap')); await p.screenshot({ path: G + '/mj-video-' + w + '.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    await p.locator(Q(dUz)).hover(); const ort = await p.evaluate(k => { const a = document.querySelector(k + ' [data-is=indir]').getBoundingClientRect(), e = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2); return { ok: !!e.closest('[data-is=indir]'), e: e.className, a: [a.left, a.top, a.width, a.height].map(Math.round).join() }; }, Q(dUz)); T('İndir düğmesinin üstü açık', ort.ok, JSON.stringify(ort));
    const [ind] = await Promise.all([p.waitForEvent('download', { timeout: 6000 }).catch(() => null), p.locator(Q(dUz) + ' [data-is="indir"]').click({ position: { x: 5, y: 30 } })]); T('site: gelen belge iner', ind && ind.suggestedFilename() === PDF.name && fs.readFileSync(await ind.path()).length === PDF.buffer.length);
    T('okununca rozet söner', await bekle(async () => await p.locator('.sekmeler [data-mesaj-say]:visible').count() === 0)); T('panel: okundu tiki', await bekle(() => q.locator(Q(dUz) + ' [aria-label="Okundu"]').count()));
    await q.fill('.mj-yaz textarea', 'Kolay gelsin.'); await bas(q, '[data-is="gonder"]'); T('açık sohbete anında düşer', await bekle(async () => /Kolay gelsin/.test(await p.textContent('.mj-akis'))) && await altta(p)); await p.screenshot({ path: G + '/mj-son-' + w + '.png' });
    if (dar) { await bas(p, '.mj-geri'); await p.waitForTimeout(300); T('geri okuyla listeye döner', await p.locator('.mj-kisi').isVisible() && !(await p.locator('.mj-sohbet').isVisible())); }
    T('kullanılan dosya ortak kopyayla aynı', ['js/mesaj.js', 'css/mesaj.css'].every(f => fs.readFileSync(path.join(KOK, 'ortak-v3', f)).equals(fs.readFileSync(path.join(KOK, 'diet-site/assets', f)))));
    T('dış istek yok', !dis.length, dis[0]); T('hata yok', !hata.length, hata.join(' | ')); console.log(w + ': ' + ok + '/' + top); await c.close(); if (b) await b.close();
  }
  s.close(); process.exit(kotu ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(2); });
