/* Diet danışan tarafı (madde 74): node docs/v3/test-diet-site.cjs [1440|390|iphone] [--panel]. --panel: gerçek panel sayfasıyla zincir. */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const KOK = path.resolve(__dirname, '../..'), G = process.env.GORSEL || os.tmpdir(), A = 'dadaCheckin:diet';
const TUR = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', json: 'application/json' };
const resim = async (p, en, boy) => ({ name: en + '.png', mimeType: 'image/png', buffer: Buffer.from((await p.evaluate(([a, b]) => { const c = document.createElement('canvas'); c.width = a; c.height = b; const x = c.getContext('2d'); x.fillStyle = '#7fae8f'; x.fillRect(0, 0, a, b); return c.toDataURL(); }, [en, boy])).split(',')[1], 'base64') });
const ortam = process.argv.slice(2).filter(a => !a.startsWith('--')), PANEL = process.argv.includes('--panel');
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(KOK, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(KOK)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TUR[path.extname(f).slice(1)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
  await new Promise(r => s.listen(0, '127.0.0.1', r)); const U = 'http://127.0.0.1:' + s.address().port + '/'; let kotu = 0;
  for (const w of ortam.length ? ortam : ['1440', '390', 'iphone']) {
    const ip = w === 'iphone', b = await (ip ? pw.webkit : pw.chromium).launch(), ac = () => b.newContext(ip ? pw.devices['iPhone 15'] : { viewport: { width: +w, height: 900 } });
    let top = 0, ok = 0; const T = (ad, v, ek) => { top++; if (v) ok++; else { kotu++; console.log('  KIRMIZI ' + w + ' · ' + ad + (ek !== undefined ? ' · ' + ek : '')); } };
    const c = await ac(), dis = [], hata = []; c.on('request', r => { if (!/^(http:\/\/127|data:|blob:)/.test(r.url())) dis.push(r.url()); }); c.on('response', r => { if (r.status() > 399) hata.push(r.url()); });
    const yeni = async (cx, y) => { const p = await cx.newPage(); p.on('pageerror', e => hata.push(e.message)); p.on('dialog', d => d.accept()); await p.goto(U + y); await p.waitForTimeout(300); return p; };
    const bas = (p, q) => ip || w === '390' ? (ip ? p.tap(q) : p.click(q)) : p.click(q), kayit = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '[]'), A);
    const p = await yeni(c, 'diet-site/index.html');
    T('giriş: henüz gönderilmedi', /henüz göndermedin/.test(await p.textContent('#ciOzetMetin')));
    T('giriş: noindex', await p.getAttribute('meta[name=robots]', 'content') === 'noindex, nofollow');
    T('taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (w === '1440') { await p.hover('.nav-item.has-mega'); await p.waitForTimeout(400); T('üst menü açılır', await p.isVisible('.nav-item.has-mega .mega-cats a')); await p.mouse.move(5, 700); await p.click('.acct-btn'); await p.waitForTimeout(300); T('hesap menüsü açılır', await p.isVisible('.acct-menu a[href="index.html"]')); await p.mouse.click(5, 600); await p.waitForTimeout(300); T('hesap menüsü kapanır', await p.evaluate(() => { const c = getComputedStyle(document.querySelector('.acct-menu')); return c.visibility === 'hidden' || c.opacity === '0' || c.display === 'none'; })); }
    else { await bas(p, '#hamburger'); await p.waitForTimeout(500); T('çekmece açılır', await p.evaluate(() => { const d = document.querySelector('#drawer'), r = d.getBoundingClientRect(); return !d.inert && r.left < innerWidth && r.right > 0; })); await p.screenshot({ path: G + '/ds-cekmece-' + w + '.png' }); await bas(p, '#drawerClose'); await p.waitForTimeout(500); }
    T('boş ya da kırık bağlantı yok', await p.evaluate(() => [...document.querySelectorAll('a[href]')].every(a => /^https:\/\/|^(index|check-in|mesajlar|programlar|beslenme-planim)\.html/.test(a.getAttribute('href')))));
    await bas(p, '#ciOzetDugme'); await p.waitForURL(/check-in\.html/); await p.waitForTimeout(400);
    T('geçen hafta ipucu', await p.textContent('#kilo-g') === 'Geçen hafta 70,6 kg', await p.textContent('#kilo-g'));
    T('alan sırası', await p.evaluate(() => [...document.querySelectorAll('#ciForm input:not([type=file]):not([type=radio]),#ciForm textarea')].map(e => e.id).join() === 'kilo,bel,kalca,gogus,kol,bacak,yag,uyku,uyum,su,agri_yer,not'));
    T('geçmişte üç örnek kayıt', await p.locator('.ci-kayit').count() === 3);
    await bas(p, '#ciGonder'); T('boş gönderim durur', await p.locator('.alan-hata.goster').count() === 5 && !(await kayit(p)).length, await p.locator('.alan-hata.goster').count()); T('odak ilk hatalı alanda', await p.evaluate(() => document.activeElement.id === 'kilo'));
    await p.fill('#kilo', '7'); await p.locator('#kilo').blur(); T('aralık dışı kilo', /30 ile 300/.test(await p.textContent('#kilo-h')));
    await p.fill('#kilo', '70,1'); T('düzelince hata kalkar', !(await p.textContent('#kilo-h')));
    await p.fill('#bel', '85,5'); await p.fill('#uyku', '7,5'); await p.fill('#su', '2,1'); await bas(p, '#enerji .ci-en:nth-child(4)');
    await p.fill('#yag', '2'); await p.locator('#yag').blur(); T('aralık dışı yağ oranı', /%3 ile %75/.test(await p.textContent('#yag-h'))); await p.fill('#yag', '32,4'); T('geçen hafta yağ oranı', await p.textContent('#yag-g') === 'Geçen hafta %32,9');
    await bas(p, '#his .ci-en:nth-child(2)'); await bas(p, '#his .ci-en:nth-child(2)'); T('isteğe bağlı seçim geri alınır', await p.locator('#his input:checked').count() === 0); await bas(p, '#his .ci-en:nth-child(1)');
    T('neresi kapalı başlar', await p.isHidden('#agri_yer')); await bas(p, '#agri .ci-en:nth-child(2)'); await p.fill('#agri_yer', 'karın');
    const k = await p.locator('#uyum').boundingBox(); if (ip) await p.evaluate(() => { const u = document.querySelector('#uyum'); u.value = 85; u.dispatchEvent(new Event('input', { bubbles: true })); }); else { await p.locator('#uyum').scrollIntoViewIfNeeded(); await p.locator('#uyum').click({ position: { x: 13 + (k.width - 26) * .85, y: k.height / 2 } }); }
    T('uyum yazar', await p.textContent('#uyumDeger') === '%85', await p.textContent('#uyumDeger'));
    await p.fill('#not', 'Kahvaltıyı <b>erken</b> yaptım'); T('not sayacı', await p.textContent('#notSayac') === '30 / 500', await p.textContent('#notSayac'));
    await p.setInputFiles('[data-aci=on] input', { name: 'bozuk.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('x') }); await p.waitForTimeout(400); T('bozuk fotoğraf söylenir', /açılamadı/.test(await p.textContent('#foto-h')));
    await p.setInputFiles('[data-aci=on] input', await resim(p, 2400, 3200)); await p.waitForSelector('[data-aci=on] img:not([hidden])'); await p.setInputFiles('[data-aci=yan] input', await resim(p, 300, 400)); await p.waitForSelector('[data-aci=yan] img:not([hidden])');
    await bas(p, '[data-aci=yan] [data-foto-sil]'); T('fotoğraf kaldırılır', await p.isHidden('[data-aci=yan] img'));
    await p.screenshot({ path: G + '/ds-dolu-' + w + '.png', fullPage: true });
    await bas(p, '#ciGonder'); await p.waitForTimeout(400);
    let r = await kayit(p); const x = r[0] || {};
    T('iletildi yazısı', /Diyetisyenine iletildi, yanıt bekliyor/.test(await p.textContent('#ciDurum')));
    T('sözleşme alanları', r.length === 1 && x.danisan === 'ceren-duman' && x.kilo === 70.1 && x.olcu.bel === 85.5 && !('kol' in x.olcu) && x.uyku === 7.5 && x.enerji === 4 && x.uyum === 85 && x.su === 2.1 && x.olcu.yag === 32.4 && x.his === 'iyi' && x.agri.var === true && x.agri.yer === 'karın' && x.durum === 'yanit-bekliyor' && x.yanit === null && new Date(x.hafta + 'T12:00').getDay() === 1 && /^ci-\d+$/.test(x.id), JSON.stringify(x).slice(0, 200));
    T('fotoğraf 900 px, jpeg', x.foto && x.foto.length === 1 && await p.evaluate(u => new Promise(o => { const i = new Image(); i.onload = () => o(Math.max(i.width, i.height) === 900 && /^data:image\/jpeg/.test(u)); i.src = u; }), x.foto[0].url));
    T('geçmişe düştü, yazı düz metin', await p.locator('.ci-kayit').count() === 4 && await p.locator('.ci-not b').first().textContent() === 'Notun' && !(await p.locator('.ci-not p b').count()));
    await p.reload(); await p.waitForTimeout(400); T('yenilenince form dolu, düğme Güncelle', await p.inputValue('#kilo') === '70,1' && await p.inputValue('#agri_yer') === 'karın' && await p.isChecked('#his input[value=iyi]') && (await p.textContent('#ciGonder')).trim() === 'Güncelle');
    await p.fill('#kilo', '69,9'); await bas(p, '#ciGonder'); await p.waitForTimeout(300); r = await kayit(p); T('aynı hafta tek kayıt', r.length === 1 && r[0].kilo === 69.9 && r[0].id === x.id);
    await p.screenshot({ path: G + '/ds-iletildi-' + w + '.png' });
    const g = await yeni(c, 'diet-site/index.html'); T('giriş: yanıt bekliyor', /yanıt bekliyor/.test(await g.textContent('#ciOzetMetin')));
    await p.fill('#not', 'yarım kalan yazı');
    if (PANEL) {
      const q = await yeni(c, 'diet-diyetisyen-v3/danisan/check-in.html'); await q.waitForTimeout(700); const sat = q.locator('tr[data-satir="ceren-duman"]').first();
      T('panel: satır yanıt bekliyor', /Yanıt bekliyor/.test(await sat.textContent())); T('panel: gönderilen kayıt listede', /%85/.test(await sat.textContent()), (await sat.textContent()).replace(/\s+/g, ' ').slice(0, 160)); await q.screenshot({ path: G + '/ds-panel-' + w + '.png' });
      await q.goto(U + 'diet-diyetisyen-v3/danisan/' + await sat.locator('a[href*="yanitla=1"]').first().getAttribute('href')); await q.waitForTimeout(700); T('panel: ayrıntıda gönderilen kilo', /69,9/.test(await q.textContent('#ciGenel'))); T('panel: haftası, ağrı, yağ oranı', /İyi/.test(await q.textContent('#ciGenel')) && /karın/i.test(await q.textContent('#ciGenel')) && /%32,4/.test(await q.textContent('#ciOlcu'))); await q.screenshot({ path: G + '/ds-panel-detay-' + w + '.png', fullPage: true });
      await q.fill('#ciYanitM', 'Eline sağlık, böyle devam.'); await bas(q, '#ciGonder'); await q.waitForTimeout(400); r = await kayit(q); T('panel: yanıt ortak kayda yazıldı', r[0].durum === 'yanitlandi' && r[0].yanit && r[0].yanit.metin === 'Eline sağlık, böyle devam.' && r[0].his === 'iyi' && r[0].agri.yer === 'karın');
      await p.waitForTimeout(400); await q.evaluate(([k, id]) => window.ciOrtak.yanitla(id, null), [A, r[0].id]); await p.waitForTimeout(500); T('yanıt geri alınınca form yeniden açılır', await p.isVisible('#ciForm') && /yanıt bekliyor/.test(await p.textContent('#ciDurum'))); await q.evaluate(id => window.ciOrtak.yanitla(id, { metin: 'Eline sağlık, böyle devam.', gonderim: new Date().toISOString() }), r[0].id);
    } else await g.evaluate(k => { const l = JSON.parse(localStorage.getItem(k)); l[0].durum = 'yanitlandi'; l[0].yanit = { metin: 'Eline sağlık, böyle devam.', gonderim: new Date().toISOString() }; localStorage.setItem(k, JSON.stringify(l)); }, A);
    await p.waitForTimeout(600); T('yanıt yenilemeden görünür, form kapanır', /Eline sağlık/.test(await p.textContent('#ciDurum')) && await p.isHidden('#ciForm'), (await p.textContent('#ciDurum')).slice(0, 120));
    T('yanıt geçmişte', /Eline sağlık/.test(await p.locator('.ci-kayit').first().textContent())); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: G + '/ds-yanit-' + w + '.png', fullPage: true });
    await g.reload(); await g.waitForTimeout(300); T('giriş: yanıtladı', /yanıtladı/.test(await g.textContent('#ciOzetMetin')));
    T('köşeler', await g.evaluate(() => [...document.querySelectorAll('main .dugme,main .sekme,main .durum-hapi')].every(e => parseFloat(getComputedStyle(e).borderRadius) <= 10)));
    for (const [ad, kur, yazi] of [['depo kapalı', () => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('kapalı', 'SecurityError'); } }); }, /izin vermiyor/], ['depo dolu', () => { Storage.prototype.setItem = function () { throw new DOMException('dolu', 'QuotaExceededError'); }; }, /yer kalmadı/]]) {
      const d = await ac(); await d.addInitScript(kur); const z = await yeni(d, 'diet-site/check-in.html'); await z.fill('#kilo', '70'); await z.fill('#uyku', '7'); await bas(z, '#enerji .ci-en:nth-child(3)'); await z.focus('#uyum'); await z.keyboard.press('ArrowRight'); await bas(z, '#ciGonder'); await z.waitForTimeout(200);
      T(ad + ': söylenir, yazılan durur', yazi.test(await z.textContent('#form-h')) && await z.inputValue('#kilo') === '70', await z.textContent('#form-h')); await d.close(); }
    const e = await ac(); await e.addInitScript(k => localStorage.setItem(k, '{bozuk'), A); const z = await yeni(e, 'diet-site/check-in.html'); T('bozuk kayıtta sayfa açılır', await z.locator('.ci-kayit').count() === 3); await e.close();
    T('dış istek yok', !dis.length, dis[0]); T('hata yok', !hata.length, hata[0]); console.log(w + ': ' + ok + '/' + top); await b.close();
  }
  s.close(); process.exit(kotu ? 1 : 0);
})();
