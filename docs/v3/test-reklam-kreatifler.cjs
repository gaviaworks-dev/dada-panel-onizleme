// Kreatifler listesi (madde 58d + 60.4), dört yönetim paneli
// node docs/v3/test-reklam-kreatifler.cjs [1440|390|webkit|hepsi]
// reklam-marka.js ve .css panele dağıtılmış olanla değil ortak-v3'teki son hâliyle denenir.
const http = require('http'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '../..');
const { chromium, webkit, devices } = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
const K = { gastro: 'gastro-admin-v3/moduller/reklam-satis/kreatifler.html', gourmet: 'gourmet-admin-v3/moduller/reklam/kreatifler.html', diet: 'diet-admin-v3/moduller/site/reklam-kreatifler.html', fit: 'fit-admin-v3/moduller/reklam/kreatifler.html' };
const sunucu = () => new Promise(r => { const s = http.createServer((q, y) => { const p = decodeURIComponent(q.url.split('?')[0]), m = p.match(/cekirdek\/(js|css)\/(reklam-marka\.(?:js|css))$/), f = m ? O + '/ortak-v3/' + m[1] + '/' + m[2] : path.join(O, p); fs.readFile(f, (e, d) => { if (e) { y.writeHead(404); return y.end(); } y.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); y.end(d); }); }).listen(0, '127.0.0.1', () => r(s)); });
(async () => {
  const s = await sunucu(), U = 'http://127.0.0.1:' + s.address().port + '/', mod = process.argv[2] || 'hepsi'; let top = 0;
  for (const g of mod === 'hepsi' ? ['1440', '390', 'webkit'] : [mod]) {
    const b = await (g === 'webkit' ? webkit : chromium).launch(); let gec = 0, kal = 0;
    await Promise.all(Object.entries(K).map(async ([m, u]) => {
      const c = await b.newContext(g === 'webkit' ? devices['iPhone 15'] : g === '390' ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } });
      const p = await c.newPage(), er = [], dok = g !== '1440'; p.on('pageerror', e => er.push(e.message));
      const ok = (ad, v, ek) => { if (v) gec++; else { kal++; console.log('KALDI', g, m, ad, ek === undefined ? '' : JSON.stringify(ek)); } };
      const bas = async l => { await l.scrollIntoViewIfNeeded(); dok ? await l.tap() : await l.click(); await p.waitForTimeout(300); };
      const gor = () => p.evaluate(() => [...document.querySelectorAll('#rkKreatifler tr[data-satir]')].filter(r => !r.hidden && r.dataset.durum !== 'cop').map(r => [r.dataset.durum, r.dataset.tur]));
      await p.goto(U + u); await p.waitForTimeout(800);
      const d = await p.evaluate(() => ({
        sek: [...document.querySelectorAll('#rkKreatifler button[data-sekme]')].map(x => x.dataset.sekme).filter((x, i, L) => L.indexOf(x) === i),
        kol: [...document.querySelectorAll('#rkKreatifler thead th')].filter(x => !x.hidden && !x.hasAttribute('data-kolon-gizli')).map(x => x.textContent.trim()),
        ik: [...new Set([...document.querySelectorAll('#rkKreatifler tr[data-satir]')].map(r => [...r.querySelectorAll('.row-acts > *:not(.rkm-copte)')].map(x => x.getAttribute('aria-label')).join()))],
        tur: [...document.querySelectorAll('#rkKreatifler [data-suz="tur"] [data-deger]:not([data-deger=""])')].map(x => [x.dataset.deger, (x.querySelector('.ks-alt') || {}).textContent]),
        tr: [...document.querySelectorAll('#rkKreatifler tr[data-satir]')].map(r => [r.dataset.durum, r.dataset.tur, r.cells.length]), th: document.querySelectorAll('#rkKreatifler thead th').length,
        tas: document.documentElement.scrollWidth - innerWidth }));
      ok('sekmeler', ['hepsi', 'aktif', 'pasif'].every(x => d.sek.includes(x)) && !d.sek.some(x => ['standart', 'native', 'creative', 'demo'].includes(x)), d.sek);
      ok('kolonlar', d.kol.join() === 'Kreatif,Reklam alanı,Gösterim,Durum,Son güncelleme,İşlemler', d.kol);
      ok('simgeler', d.ik.length === 1 && d.ik[0] === 'Performans,Önizle,Düzenle,Çöpe taşı', d.ik);
      ok('her türün açıklaması', d.tur.length > 1 && d.tur.every(x => x[1]), d.tur);
      ok('her satırın türü süzgeçte var', d.tr.every(r => d.tur.some(t => t[0] === r[1])));
      ok('hücre sayısı başlıkla aynı', d.tr.every(r => r[2] === d.th), d.th);
      ok('taşma yok', d.tas <= 1, d.tas);
      // tür süzgeci gerçek tıklamayla
      await bas(p.locator('#rkKreatifler [aria-label="Filtreler"]:visible').first());
      const G = p.locator('fieldset.kb-arac-grup[data-suz="tur"]:visible'), t = d.tur[0][0];
      ok('tür açıklaması süzgeçte görünür', await G.locator('label small:visible').count() === d.tur.length);
      await bas(G.locator('label:has(input[value="' + t + '"])')); await bas(p.locator('[data-arac-kapat]:visible').first());
      const L = await p.evaluate(() => [...document.querySelectorAll('#rkKreatifler tr[data-satir]')].filter(r => r.getClientRects().length).map(r => r.dataset.tur));
      ok('tür süzgeci', L.length > 0 && L.every(x => x === t), [t, L.length]);
      // göz penceresi
      await p.goto(U + u); await p.waitForTimeout(800);
      const n = await p.locator('#rkKreatifler tr[data-satir]:visible').count();
      for (const i of [0, Math.min(1, n - 1), n - 1]) {
        const tr = p.locator('#rkKreatifler tr[data-satir]:visible').nth(i), ad = (await tr.locator('.rcp-name').textContent()).trim(), du = (await tr.locator('.m-durum').textContent()).trim().split(/\s+/)[0];
        await bas(tr.locator('.row-acts button:has(.fa-eye)'));
        const w = await p.evaluate(() => { const k = [...document.querySelectorAll('.kb-pencere')].find(x => x.getClientRects().length); if (!k) return null; const r = k.getBoundingClientRect(); return { b: k.querySelector('h2').textContent.trim(), dt: [...k.querySelectorAll('dt')].map(x => x.textContent), dur: ([...k.querySelectorAll('dt')].find(x => x.textContent === 'Durum') || { nextElementSibling: { textContent: '' } }).nextElementSibling.textContent.trim(), on: !!k.querySelector('.rkm-kart,[data-rk-alan-onizleme],.rkm-alt-bas + .fhint'), alt: [...k.querySelectorAll('.kb-kap-alt-cubuk a')].map(x => [x.textContent.trim(), x.getAttribute('href')]), sig: r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 }; });
        ok('pencere ' + ad, w && w.b === ad && w.sig && w.on && ['Kampanya', 'Alan', 'Reklam türü', 'Durum', 'Gösterim', 'Metin', 'Hedef adres'].every(x => w.dt.includes(x)) && w.dur.startsWith(du) && new Set(w.dt).size === w.dt.length, w);
        ok('pencere düğmeleri ' + ad, w && w.alt.some(x => x[0] === 'Düzenle' && /id=/.test(x[1])) && w.alt.some(x => x[0] === 'Performans'), w && w.alt);
        await bas(p.locator('.kb-pencere:visible .kb-kapat')); ok('X kapatır', !await p.locator('.kb-pencere:visible').count());
      }
      // çöp ve geri alma
      const ilk = p.locator('#rkKreatifler tr[data-satir]:visible').first(), kim = await ilk.getAttribute('data-satir'), once = await ilk.getAttribute('data-durum'), say0 = (await gor()).length;
      ok('geri alma düğmesi listede gizli', !await ilk.locator('.rkm-copte').isVisible());
      await bas(ilk.locator('[data-sil]')); const on = p.locator('button:visible', { hasText: /^Çöpe Taşı$/ }); if (await on.count()) await bas(on.last());
      const cop = p.locator('#rkKreatifler .chip.kb-cop'); await bas(cop); const cr = p.locator('#rkKreatifler tr[data-satir="' + kim + '"]');
      ok('çöpte görünür', await cr.isVisible()); await bas(cr.locator('[data-diger]')); await bas(p.locator('[data-geri-al]:visible').first());
      ok('çöpten döner', await cr.getAttribute('data-durum') === once, [once, await cr.getAttribute('data-durum')]);
      // kalem
      await p.goto(U + u); await p.waitForTimeout(700); const kl = p.locator('#rkKreatifler tr[data-satir]:visible .row-acts a:has(.fa-pen)').first(), h = await kl.getAttribute('href'); await Promise.all([p.waitForURL(x => String(x).includes(h)), dok ? kl.tap() : kl.click()]); await p.waitForTimeout(500);
      ok('kalem düzenleme sayfası', /Kreatif Düzenle/.test(await p.locator('h1').first().textContent())); ok('kod hatası yok', !er.length, er); await c.close();
    }));
    await b.close(); console.log(g, 'geçti', gec, 'kaldı', kal); top += kal;
  }
  s.close(); process.exitCode = top ? 1 : 0;
})();
