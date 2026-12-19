/* Madde 92 alan denetimi: sitede görünüp panelde eksik olan alanlar formda mı, yazılıyor mu, kaydediliyor mu; program fiyatı siteye kadar gidiyor mu.
   Kullanım: node docs/v3/test-alan-denetimi-92.cjs [ekran görüntüsü klasörü]. Chromium 1440, Chromium 390 ve WebKit iPhone 15 aynı anda. */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '../..'), SITE = process.env.SITE || path.resolve(D, '../dada-panel-onizleme-v3-yayin'), EK = path.join(__dirname, 'bekleyen/92-fit-site'), G = process.argv[2];
const M = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', json: 'application/json' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]).replace(/^\//, ''), s = u.startsWith('fit-site/');
  const f = (s ? [path.join(EK, u.slice(9)), path.join(SITE, u)] : [path.join(D, u)]).find(x => fs.existsSync(x));
  if (!f) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (M[f.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(f).pipe(r);
});
/* [sayfa, [[sekme, alan, değer ya da ['sec', değer] ya da 'bant' / 'dosya' / 'var']], blok ekleme] */
const FA = 'fit-admin-v3/moduller/', DA = 'diet-admin-v3/moduller/', SAYFA = [
  ['fit-antrenor-v3/program/sablon.html?id=ust-vucut-kuvvet-blogu', [['pDetay', 'fiyat', '1.250,00'], ['pDetay', 'fiyat-donemi', ['sec', 'aylik']]]],
  [FA + 'program/program.html', [['pDetay', 'fiyat', '1.250,00'], ['pDetay', 'fiyat-donemi', ['sec', 'aylik']]]],
  ['fit-antrenor-v3/vitrin/index.html', [['pGenel', 'kapak-gorseli', 'bant'], ['pGenel', 'cinsiyet', ['sec', 'erkek']]]],
  ['fit-antrenor-v3/vitrin/gorseller.html', [['', 'video-altyazi', 'dosya'], ['', 'video-basligi', 'Tanışalım']]],
  [FA + 'antrenor/antrenor.html', [['pDetay', 'kapak-gorseli', 'bant'], ['pUzmanlik', 'cinsiyet', ['sec', 'erkek']], ['pUzmanlik', 'birlikte-calisma', 'Diyetisyenle ortak plan'], ['pHizmet', 'profil-challengelari', 'var']]],
  [FA + 'antrenor/hizmet.html', [['pDetay', 'kisa-aciklama', 'Kısa tanıtım'], ['pDetay', 'calisma-sekli', ['sec', 'yuz-yuze']], ['pDetay', 'seans-suresi', ['sec', '45-dk']], ['pDetay', 'gecerlilik', ['sec', '8-hafta']]]],
  [DA + 'diyetisyen/diyetisyen-form.html', [['p1detay', 'kapak', 'bant'], ['p1detay', 'profil_basligi', 'Sofrana uyan beslenme'], ['p1detay', 'klinik', 'Örnek Klinik'], ['p4belgeler', 'egitim-kurum', 'Örnek Üniversitesi', '#egitimler'], ['p4belgeler', 'egitim-yil', '2016'], ['p4belgeler', 'sertifika-adi', 'Örnek Belge', '#sertifikalar'], ['p4belgeler', 'sertifika-bitis', 'ay:2027-2'], ['p4belgeler', 'sertifika-dosyasi', 'dosya']]],
  [DA + 'diyetisyen/hizmet-paketleri-n.html', [['', 'paket_adi', 'Başlangıç Paketi'], ['', 'gorusme_bicimi', ['sec', 'yuz-yuze']], ['', 'randevu_sayisi', '6'], ['', 'randevu_suresi', ['sec', '60-dk']], ['', 'gecerlilik', ['sec', '3-ay']], ['', 'fiyat', '3.100,00']]],
  ['diet-diyetisyen-v3/vitrin/index.html', [['vpGenel', 'kapak-gorseli', 'bant'], ['vpUzmanlik', 'uzmanlik-alanlari', 'var']]]
];
(async () => {
  await new Promise(o => srv.listen(0, o)); const K = 'http://localhost:' + srv.address().port + '/';
  const kos = async (ad, tur, opt) => {
    const b = await pw[tur].launch(), L = [], ok = (x, m) => L.push((x ? 'geçti ' : 'KALDI ') + ad + ' · ' + m);
    const bag = async (isim, f) => {
      const c = await b.newContext(opt), h = []; await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
      c.on('page', p => { p.on('pageerror', e => h.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(K) && !/favicon/.test(r.url())) h.push('404 ' + r.url().slice(K.length)); }); });
      const git = async u => { const p = await c.newPage(); p.setDefaultTimeout(8000); await p.goto(K + u, { waitUntil: 'load' }); await p.waitForTimeout(600); return p; };
      try { await f({ git, ok: (x, m) => ok(x, isim + ': ' + m) }); } catch (e) { ok(false, isim + ' yarıda kaldı: ' + e.message.split('\n')[0]); }
      ok(!h.length, isim + ': sayfa hatası yok ' + h.slice(0, 3).join(' | ')); await c.close();
    };
    const png = p => p.evaluate(() => { const c = document.createElement('canvas'); c.width = 2000; c.height = 900; const x = c.getContext('2d'); x.fillStyle = 'teal'; x.fillRect(0, 0, 2000, 900); return c.toDataURL('image/png').split(',')[1]; });
    const sec = async (p, x, v) => { await x.locator('.kb-secim-btn').click(); await p.waitForTimeout(200); await p.locator(`.kb-secim-menu:visible button[data-deger="${v}"]`).first().click(); await p.waitForTimeout(150); };
    const sayfa = ([u, alan]) => bag(u.split('?')[0].split('/').filter(x => !/moduller/.test(x)).join('/'), async ({ git, ok }) => {
      const p = await git(u); let son = '';
      for (const [sk, a, v, blok] of alan) {
        if (sk && sk !== son) { await p.locator(`.sa-form-tab[data-panel="${sk}"]`).first().click(); await p.waitForTimeout(200); son = sk; }
        if (blok) { await p.locator(`[data-blok-ekle="${blok}"]`).click(); await p.waitForTimeout(300); }
        const x = p.locator(`main [data-alan-id="${a}"]:visible`).first(); ok(await x.count() === 1, a + ' formda görünüyor'); if (!await x.count()) continue;
        if (v === 'var') continue;
        if (v === 'bant') {
          await x.locator('input[type=file]').first().setInputFiles({ name: 'kapak.png', mimeType: 'image/png', buffer: Buffer.from(await png(p), 'base64') }); await p.waitForTimeout(700);
          ok(await p.locator('.kb-kirp-ov.open').count() === 1, a + ' kırpma penceresi açılıyor'); await p.locator('.kb-kirp-ov.open [data-kp-tamam]').click(); await p.waitForTimeout(900);
          const o = await x.evaluate(e => { const i = [...e.querySelectorAll('[data-kirp-oran]')].find(i => i.offsetWidth && /data:|blob:/.test(i.style.backgroundImage)), r = i && i.getBoundingClientRect(); return r ? r.width / r.height : 0; }); ok(Math.abs(o - 4.2) < .08, a + ' site oranında (21:5) kırpılıyor, ölçülen ' + o.toFixed(2)); ok(/21:5/.test(await x.innerText()), a + ' önerilen oran yazıyor');
        } else if (v === 'dosya') { const i = x.locator('input[type=file]').first(), vt = a === 'video-altyazi'; await i.setInputFiles({ name: vt ? 'altyazi.vtt' : 'belge.pdf', mimeType: vt ? 'text/vtt' : 'application/pdf', buffer: Buffer.from(vt ? 'WEBVTT\n' : '%PDF-1.4\n') }); await p.waitForTimeout(400); await p.waitForFunction(e => /yüklendi/.test(e.innerText), await x.elementHandle(), { timeout: 8000 }); ok(/altyazi\.vtt|belge\.pdf/.test(await x.innerText()), a + ' dosya ekleniyor');
        } else if (/^ay:/.test(v)) { const [yy, aa] = v.slice(3).split('-').map(Number), m = p.locator('.kb-tarih-btn[aria-expanded="true"]');
          await x.locator('.kb-tarih-btn').click(); await m.waitFor(); const id = await x.locator('.kb-tarih-btn').getAttribute('data-acilir'), pn = p.locator('#' + id);
          for (let i = 0; i < 40; i++) { const g = +(await pn.locator('.kt-ay b').first().innerText()).match(/\d{4}/)[0]; if (g === yy) break; await pn.locator(`[data-kt="${g < yy ? 'ileri' : 'geri'}"]`).first().click(); }
          await pn.locator(`[data-sec="${aa}"]`).click(); if (await pn.locator('[data-kt="tamam"]:visible').count()) await pn.locator('[data-kt="tamam"]').click();
          ok(/2027/.test(await x.innerText()) && /Mart|03/.test(await x.innerText()) && !!await x.getAttribute('data-deger'), a + ' ay ve yıl seçiliyor, ' + await x.getAttribute('data-deger'));
        } else if (Array.isArray(v)) { await sec(p, x, v[1]); ok(await x.getAttribute('data-deger') === v[1], a + ' açılır listeden seçiliyor');
        } else { await x.fill(v); await x.blur(); ok(await x.inputValue() === v, a + ' yazılıyor'); }
      }
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'yatay taşma yok');
      ok(/Kaydedilmemiş/.test(await p.locator('.kk-durum').first().innerText()), 'değişiklik fark ediliyor');
      await p.locator('.kb-kaydet [data-kaydet]:visible').last().click(); await p.waitForTimeout(700); const e = p.locator('.sa-modal-acts [data-onay-evet]:visible'); if (await e.count()) { await e.first().click(); await p.waitForTimeout(500); }
      ok(!/Kaydedilmemiş/.test(await p.locator('.kk-durum').first().innerText()), 'kaydediliyor: ' + (await p.locator('.kk-durum').first().innerText()).trim().slice(0, 40));
      if (G) await p.screenshot({ path: path.join(G, `alan-${ad}-${u.split('?')[0].replace(/\//g, '_')}.png`), fullPage: true });
    });
    const zincir = () => bag('program fiyatı zinciri', async ({ git, ok }) => {
      const ID = 'evde-ilk-adim-ekipmansiz-guc', p = await git('fit-antrenor-v3/program/sablon.html?id=' + ID), fiyat = async () => { const s = await git('fit-site/antrenor-detay-v1.html?slug=selin-aksoy'); const t = await s.locator(`.prog-card[href*="${ID}"] .price`).textContent(); await s.close(); return t.trim(); };
      ok(await p.locator('[data-alan-id="fiyat"]').inputValue() === '2.400,00', 'formda sitedeki fiyat yazılı'); ok(await fiyat() === 'Paket ₺2.400', 'sitede önce eski fiyat');
      await p.bringToFront(); await p.locator('[data-alan-id="fiyat"]').fill('2.750,00'); await sec(p, p.locator('[data-alan-id="fiyat-donemi"]'), 'aylik');
      const oz = p.locator('label.toggle:has([data-alan-id="yalniz-danisanlarima-ozel"])'); if (await oz.locator('input').isChecked()) { await oz.click(); await p.waitForTimeout(250); }
      await p.locator('[data-sy-gonder]').click(); await p.waitForTimeout(500); const e = p.locator('.sa-modal-acts [data-onay-evet]:visible'); if (await e.count()) await e.first().click(); await p.waitForTimeout(700);
      const r = await p.evaluate(i => JSON.parse(localStorage.getItem('dadaProgram:fit') || '{}')[i], ID); ok(r && r.durum === 'onay-bekliyor' && r.alan.fiyat === '2.750,00', 'onaya fiyatla gidiyor'); ok(await fiyat() === 'Paket ₺2.400', 'onaydan önce sitede eski fiyat');
      const a = await git('fit-admin-v3/moduller/program/program.html?onay=' + ID); await a.waitForTimeout(600); ok(await a.locator('[data-alan-id="fiyat"]').inputValue() === '2.750,00', 'yönetim istenen fiyatı görüyor');
      await a.locator('.kb-kaydet button:has-text("Onayla")').click(); await a.waitForTimeout(400); await a.locator('.sa-modal-acts [data-onay-evet]:visible').click(); await a.waitForTimeout(700); ok(await fiyat() === 'Aylık ₺2.750', 'onaydan sonra sitede yeni fiyat: ' + await fiyat());
    });
    const salt = () => bag('salt okunur listeler', async ({ git, ok }) => { for (const u of ['hesap/hareketler', 'vitrin/degerlendirmeler', 'destek/index']) { const p = await git('fit-antrenor-v3/' + u + '.html'); ok(await p.locator('[data-liste][data-salt-okunur]').count() === 1, u + ' salt okunur'); await p.close(); } });
    const kurgu = () => bag('diet-admin öğün kalemi notu', async ({ git, ok }) => { const p = await git(DA + 'program/programlar-n-kurgu.html'); const n = await p.evaluate(() => { const t = document.querySelector('[data-alan-id="not"]'); for (let k = t; k; k = k.parentElement && k.parentElement.closest('.kb-blok')) k.classList && k.classList.contains('is-kapali') && k.querySelector('[data-blok-katla]').click(); return [document.querySelectorAll('[data-alan-id="not"]').length, document.querySelectorAll('[data-alan-id="miktar_en"]').length]; }); await p.waitForTimeout(400); const x = p.locator('[data-alan-id="not"]').first(); ok(n[0] > 0 && n[0] === n[1], 'her kalemde Not alanı var: ' + n[0]); ok(await x.getAttribute('maxlength') === '600', 'sınır 600 karakter'); ok(await x.isVisible(), 'kalem açılınca Not görünüyor'); await x.fill('Haşlanır.'); ok(await x.inputValue() === 'Haşlanır.', 'Not yazılıyor'); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'yatay taşma yok'); });
    const isler = [...SAYFA.map(s => () => sayfa(s)), zincir, salt, kurgu]; await Promise.all([0, 1, 2].map(async () => { for (let i; (i = isler.shift());) await i(); }));
    await b.close(); return L;
  };
  const R = (await Promise.all([kos('Chromium 1440', 'chromium', { viewport: { width: 1440, height: 1000 } }), kos('Chromium 390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), kos('WebKit iPhone 15', 'webkit', { ...pw.devices['iPhone 15'] })])).flat();
  const k = R.filter(x => x.startsWith('KALDI')); if (k.length) console.log(k.join('\n')); console.log('geçti', R.length - k.length, 'kaldı', k.length); if (G) fs.writeFileSync(path.join(G, 'sonuc-alan-92.txt'), R.join('\n')); srv.close();
})();
