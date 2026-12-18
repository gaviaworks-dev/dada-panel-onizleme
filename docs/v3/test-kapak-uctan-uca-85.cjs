/* Madde 84/85 · kapak uçtan uca: uzman paneli → admin onayı → site. Üç gerçek sayfa aynı tarayıcıda, üç ölçü.
   Kullanım: node docs/v3/test-kapak-uctan-uca-85.cjs [ekran görüntüsü klasörü] · PANEL=fit|diet · FIT_SITE=<fit-site klasörü> */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path');
const KOK = path.join(__dirname, '../..'), FS = process.env.FIT_SITE || '/Users/gaviaworks/Developer/Projects/dada-panel-onizleme-v3-yayin/fit-site', O = process.argv[2];
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', json: 'application/json', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const sun = http.createServer((q, r) => { const y = path.normalize(decodeURIComponent(q.url.split('?')[0])); fs.readFile(y.startsWith('/fit-site/') ? path.join(FS, y.slice(10)) : path.join(KOK, y), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[y.split('.').pop()] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
const MARKA = {
  diet: { panel: 'diet-diyetisyen-v3/program/', admin: 'diet-admin-v3/moduller/program/programlar-n-duzenle.html', site: 'diet-site/programlar.html', kutu: i => `[data-plan="${i}"] .pk-kapak`, id: 'dengeli-baslangic-plani', ozel: 'label.toggle:has([data-pf-ozel])', hazir: true, gonder: '[data-pf-gonder]' },
  fit: { panel: 'fit-antrenor-v3/program/', admin: 'fit-admin-v3/moduller/program/program.html', site: 'fit-site/program-liste-v1.html', kutu: i => `[data-kapak="${i}"]`, id: 'evde-ilk-adim-ekipmansiz-guc', ozel: 'label.toggle:has([data-alan-id="yalniz-danisanlarima-ozel"])', hazir: false, gonder: '[data-sy-gonder]' }
};
sun.listen(0, async () => {
  const U = 'http://127.0.0.1:' + sun.address().port + '/'; let top = 0;
  for (const M of process.env.PANEL ? [process.env.PANEL] : ['diet', 'fit']) for (const [g, tur, sec] of [['1440', 'chromium', { viewport: { width: 1440, height: 900 } }], ['390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['iPhone 15', 'webkit', pw.devices['iPhone 15']]]) {
    const B = MARKA[M], ID = B.id, b = await pw[tur].launch(), c = await b.newContext(sec), hata = []; let o = 0, kal = 0, son = '';
    const ok = (a, d, e) => { son = a; d ? o++ : (kal++, console.log('  KALDI', M, g, a, e === undefined ? '' : JSON.stringify(e).slice(0, 260))); };
    const yeni = async () => { const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => hata.push(e.message)); return p; };
    const p = await yeni(), a = await yeni(), s = await yeni(), w = (x, t) => x.waitForTimeout(t || 400);
    const depo = k => p.evaluate(([k, i]) => JSON.parse(localStorage.getItem(k) || '{}')[i], [k + ':' + M, ID]);
    const png = r => p.evaluate(r => { const c = document.createElement('canvas'); c.width = 1600; c.height = 900; const x = c.getContext('2d'); x.fillStyle = r; x.fillRect(0, 0, 1600, 900); return c.toDataURL('image/png').split(',')[1]; }, r);
    const panel = async () => { await p.bringToFront(); await p.goto(U + B.panel + 'sablon.html?id=' + ID); await w(p, 900); };
    const yukle = async (r, alt) => { const A = '[data-alan-id=kapak]', m = p.locator(A + ' [data-fm-kaldir]:visible'); if (await m.count()) { await m.click(); await w(p, 250); } await p.locator(A + ' input[type=file]').setInputFiles({ name: r + '.png', mimeType: 'image/png', buffer: Buffer.from(await png(r), 'base64') }); await w(p, 700); await p.locator('.kb-kirp-ov.open [data-kp-tamam]').click(); await w(p, 500); await p.locator('#fKapakAlt').fill(alt); await w(p, 150); };
    const kaydet = async () => { await p.locator('.kb-kaydet [data-kaydet]').last().click(); await w(p, 700); return (await depo('dadaKapak') || {}).url; };
    const gonder = async () => { await p.locator(B.gonder).click(); await w(p, 400); const e = p.locator('.sa-modal-acts [data-onay-evet]:visible'); if (await e.count()) await e.first().click(); await w(p, 800); };
    /* admin: ekranda görünen eski ve yeni kapak */
    const admin = async () => { await a.bringToFront(); await a.goto(U + B.admin + '?onay=' + ID); await w(a, 1200); return a.evaluate(() => { const L = [...document.querySelectorAll('.po-kapaklar figure')].map(f => { const i = f.querySelector('img'); return { url: i ? i.src : '', yazi: f.querySelector('figcaption').textContent }; }); return { L, gorunur: !!document.querySelector('.po-kapaklar') && document.querySelector('.po-kapaklar').getBoundingClientRect().width > 100, tasma: document.documentElement.scrollWidth > innerWidth + 1 }; }); };
    const karar = async (ad, not_) => { await a.locator('.kb-kaydet button:has-text("' + ad + '")').click(); await w(a, 400); if (not_) await a.locator('.sa-modal textarea:visible, textarea:visible').last().fill(not_); await a.locator('.sa-modal-acts [data-onay-evet]:visible').click(); await w(a, 600); };
    const site = async () => { await s.bringToFront(); await w(s, 400); return s.evaluate(q => { const e = document.querySelector(q); if (!e) return 'program yok'; const i = e.querySelector('img'), z = e.style.backgroundImage; return i ? i.src : z ? z.replace(/^url\("|"\)$/g, '') : ''; }, B.kutu(ID)); };
    const gor = async (x, n) => { if (O) await x.screenshot({ path: path.join(O, 'uc-' + M + '-' + g.replace(' ', '') + '-' + n + '.png') }); };
    try {
      await s.goto(U + B.site); await w(s, 600);
      /* 1 · ilk kapak */
      await panel(); if (await p.locator(B.ozel + ' input').isChecked()) { await p.locator(B.ozel).click(); await w(p, 200); }
      await yukle('blue', 'Mavi kapak'); let mavi;
      if (B.hazir) { mavi = await kaydet(); ok('hazır plan: yeni kapak onaya gider', (await depo('dadaProgram')).durum === 'onay-bekliyor'); ok('hazır plan: onaydan önce sitede eski hâli', await site() === '', await site()); let r = await admin(); ok('admin: Kapak yok → mavi', r.gorunur && r.L.length === 2 && r.L[0].url === '' && /Kapak yok/.test(r.L[0].yazi) && r.L[1].url === mavi && r.L[1].yazi === 'Mavi kapak', r.L.map(x => x.yazi)); }
      else { await gonder(); mavi = (await depo('dadaKapak')).url; ok('ilk gönderim onay bekler', (await depo('dadaProgram')).durum === 'onay-bekliyor', (await depo('dadaProgram')).durum); ok('onaydan önce sitede yok', await site() === 'program yok', (await site()).slice(0, 40)); await admin(); }
      await karar('Onayla'); let r = await depo('dadaProgram'); ok('onaylandı, bekleyen kapak kalmadı', r.durum === 'yayinda' && !('onayliKapak' in r), r.durum); ok('onaydan sonra sitede mavi', await site() === mavi, (await site()).slice(0, 40));
      /* 2 · yalnız kapak değişir */
      await panel(); await yukle('red', 'Kırmızı kapak'); const kirmizi = await kaydet(); r = await depo('dadaProgram'); ok('yalnız kapak değişince onay bekler', r.durum === 'onay-bekliyor' && kirmizi !== mavi && r.onayliKapak && r.onayliKapak.url === mavi, r.durum);
      ok('onay beklerken sitede mavi', await site() === mavi); let f = await admin(); ok('admin: mavi → kırmızı', f.gorunur && f.L.length === 2 && f.L[0].url === mavi && f.L[1].url === kirmizi && f.L[0].yazi === 'Mavi kapak' && f.L[1].yazi === 'Kırmızı kapak', f.L.map(x => x.yazi)); ok('admin taşma yok', !f.tasma); await a.locator('.po-kapaklar').scrollIntoViewIfNeeded(); await gor(a, 'admin');
      await karar('Onayla'); ok('onaydan sonra sitede kırmızı', await site() === kirmizi); await gor(s, 'site'); ok('bekleyen kapak silindi', !('onayliKapak' in await depo('dadaProgram')));
      /* 3 · düzeltme istenir: sitede eski kalır, uzman yeni kapağı görmeye devam eder */
      await panel(); await yukle('green', 'Yeşil kapak'); const yesil = await kaydet(); await admin(); await karar('Düzeltme İste', 'Daha aydınlık bir görsel seç'); ok('düzeltmede sitede kırmızı kalır', (await depo('dadaProgram')).durum === 'duzeltme-istendi' && await site() === kirmizi, (await depo('dadaProgram')).durum);
      await panel(); ok('uzman kendi son kapağını görür', await p.locator('#fKapakAlt').inputValue() === 'Yeşil kapak' && (await depo('dadaKapak')).url === yesil); ok('form temiz açılır', /Kaydedildi/.test(await p.locator('.kk-durum').innerText()));
      /* 4 · kapak kaldırılır, yeniden gönderilir, onaylanır */
      await p.locator('[data-alan-id=kapak] [data-fm-kaldir]:visible').click(); await w(p, 250); await gonder(); f = await admin(); ok('admin: kırmızı → Kapak kaldırıldı', f.L.length === 2 && f.L[0].url === kirmizi && f.L[1].url === '' && /Kapak kaldırıldı/.test(f.L[1].yazi), f.L.map(x => x.yazi)); await karar('Onayla'); ok('onaydan sonra sitede varsayılan', await site() === '', (await site()).slice(0, 40));
      ok('betik hatası yok', !hata.length, hata);
    } catch (e) { kal++; console.log('  DURDU', M, g, 'son geçen: ' + son, e.message.split('\n').slice(0, 4).join(' ')); }
    console.log(`${M} ${g}: ${o} geçti, ${kal} kaldı`); top += kal; await b.close();
  }
  sun.close(); process.exit(top ? 1 : 0);
});
