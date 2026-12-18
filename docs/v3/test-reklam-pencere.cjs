// Reklam listelerinde göz penceresi ve kalem (madde 59) + Gourmet kreatif noktaları, dört yönetim paneli
// node docs/v3/test-reklam-pencere.cjs [1440|390|webkit|hepsi]
// reklam-marka.js ve .css panele dağıtılmış olanla değil ortak-v3'teki son hâliyle denenir.
const http = require('http'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '../..');
const { chromium, webkit, devices } = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
const R = 'moduller/reklam/', S = 'moduller/site/', G = 'moduller/reklam-satis/';
const K = { fit: { veren: R + 'verenler', kampanya: S + 'reklam', diger: ['paketler', 'konumlar', 'sektorler'].map(x => R + x) }, gastro: { veren: G + 'index', kampanya: S + 'reklam', diger: ['paketler', 'konumlar', 'sektorler'].map(x => G + x) },
  gourmet: { veren: R + 'verenler', kampanya: S + 'reklam', diger: ['paketler', 'konumlar', 'sektorler', 'arac-modelleri'].map(x => R + x) }, diet: { veren: S + 'reklam-verenler', kampanya: S + 'reklam', diger: ['reklam-paketler', 'reklam-konumlar', 'reklam-sektorler'].map(x => S + x) } };
const sunucu = () => new Promise(r => { const s = http.createServer((q, y) => { const p = decodeURIComponent(q.url.split('?')[0]), m = p.match(/cekirdek\/(js|css)\/(reklam-marka\.(?:js|css))$/), f = m ? O + '/ortak-v3/' + m[1] + '/' + m[2] : path.join(O, p); fs.readFile(f, (e, d) => { if (e) { y.writeHead(404); return y.end(); } y.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); y.end(d); }); }).listen(0, '127.0.0.1', () => r(s)); });
(async () => {
  const s = await sunucu(), U = 'http://127.0.0.1:' + s.address().port + '/', mod = process.argv[2] || 'hepsi'; let top = 0;
  for (const g of mod === 'hepsi' ? ['1440', '390', 'webkit'] : [mod]) {
    const b = await (g === 'webkit' ? webkit : chromium).launch(); let gec = 0, kal = 0;
    await Promise.all(Object.entries(K).map(async ([m, k]) => {
      const c = await b.newContext(g === 'webkit' ? devices['iPhone 15'] : g === '390' ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } });
      const p = await c.newPage(), er = [], dok = g !== '1440'; p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(U)) er.push(r.status() + ' ' + r.url()); });
      const ok = (ad, v, ek) => { if (v) gec++; else { kal++; console.log('KALDI', g, m, ad, ek === undefined ? '' : JSON.stringify(ek)); } };
      const bas = async (l, ms) => { await l.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(80); dok ? await l.tap() : await l.click(); await p.waitForTimeout(ms || 600); };
      const pen = () => p.evaluate(() => { const P = [...document.querySelectorAll('.kb-pencere')].find(x => x.getClientRects().length); if (!P) return null; const a = [...P.querySelectorAll('a.btn')].find(x => /Düzenle/.test(x.textContent)); return { t: P.innerText.replace(/\s+/g, ' '), dt: [...P.querySelectorAll('dt')].map(x => x.textContent.trim()), duz: a && a.getAttribute('href'), ek: P.querySelectorAll('.rkm-ek').length, kart: P.querySelectorAll('.rkm-ek .rkm-kart, .rkm-ek .rkm-kartlar > div').length, tas: P.scrollWidth - P.clientWidth }; });
      for (const [tur, y] of [['veren', k.veren], ['kampanya', k.kampanya], ...k.diger.map(x => ['', x])]) {
        await p.goto(U + m + '-admin-v3/' + y + '.html'); await p.waitForTimeout(900);
        const sat = await p.locator('.pnl-main tr[data-satir]:visible').count(), n = tur ? Math.min(sat, 4) : 1; ok(y + ' satır var', sat > 0, sat);
        for (let i = 0; i < n; i++) {
          const tr = p.locator('.pnl-main tr[data-satir]:visible').nth(i), goz = tr.locator('.row-acts :is(a,button):has(.fa-eye)').first(), kal2 = tr.locator('.row-acts a:has(.fa-pen)').first(), h = await kal2.getAttribute('href'), yer = p.url();
          await bas(goz); const w = await pen(); ok(y + ' ' + i + ' göz pencere açar', w && p.url() === yer && w.dt.length >= 3, w);
          if (w) { ok(y + ' ' + i + ' Düzenle kalemle aynı kayda gider', w.duz === h, [w.duz, h]); ok(y + ' ' + i + ' pencere taşmaz', w.tas <= 1, w.tas); if (tur) ok(y + ' ' + i + ' tek ek bölüm', w.ek === 1, w); if (tur === 'veren') ok(y + ' ' + i + ' istatistik', /İstatistik/i.test(w.t) && w.dt.includes('Kreatif'), w.t); if (tur === 'kampanya') ok(y + ' ' + i + ' sayılar bir kez', w.dt.filter(x => x === 'Kreatif').length <= 1 && !(/Kreatif Kreatif yok/.test(w.t) && w.kart), w.t); }
          await p.keyboard.press('Escape'); await p.waitForTimeout(250); if (await pen()) { await p.evaluate(() => window.kbKapat(true)); await p.waitForTimeout(250); }
        }
      }
      if (m === 'gourmet') {
        const A = U + 'gourmet-admin-v3/moduller/reklam/'; await p.goto(A + 'kreatif.html'); await p.waitForTimeout(1000);
        await bas(p.locator('[data-alan-id="grup"] [data-deger="creative"]')); await bas(p.locator('[data-alan-id="bicim"] [data-deger="noktali_gorsel"]'));
        const d = await p.evaluate(() => { /* madde 78: noktalar Türe Özel sekmesinde */ const t = document.querySelector('.sa-form-tab[data-panel="pTur"]'); if (t && t.getClientRects().length) t.click(); const S = document.querySelector('[data-rk-noktalar]'); return { n: S.getClientRects().length ? S.querySelectorAll('.nko-nokta').length : -1, duz: S.querySelectorAll('[data-satir-ekle],.kb-nokta-sahne').length, on: document.querySelectorAll('.rk-onizleme .rkp-nokta').length }; }); ok('kreatifte nokta özeti salt okunur', d.n === 2 && !d.duz && d.on === 2, d);
        ok('özet bağlantısı', await p.locator('[data-rkm-nokta-ozet] a.btn').getAttribute('href') === 'kreatif-nokta.html?id=hasat-ust-bant');
        await p.goto(A + 'kreatif-nokta.html?id=hasat-ust-bant'); await p.waitForTimeout(1000); ok('noktalar sayfası', await p.locator('#krNoktaListe tbody[data-satirlar] tr[data-satir]').count() === 2 && await p.locator('.kns-nokta').count() === 4 && await p.evaluate(() => !document.querySelector('[data-form]').hasAttribute('data-kirli') && document.documentElement.scrollWidth - innerWidth <= 1));
        await bas(p.locator('#krNoktaListe [data-satir-duzenle]').first()); await p.locator('[data-alan="etiket"]:visible').fill('Deneme noktası'); await bas(p.locator('.kb-cekmece button:visible, .kb-pencere button:visible').filter({ hasText: /Kaydet|Güncelle|Uygula|Tamam/ }).last()); ok('nokta düzenlenir', /Deneme noktası/.test(await p.locator('#krNoktaListe').innerText()));
        await p.goto(A + 'kreatif-nokta.html?id=kahve-molasi-native'); await p.waitForTimeout(900); ok('noktası olmayan kreatif', /Henüz nokta yok/.test(await p.locator('#krNoktaListe').innerText()) && /Kahve molası native kart · Anadolu Kahve Evi/.test(await p.locator('[data-kn-alt]').innerText()), await p.locator('[data-kn-alt]').innerText());
      }
      ok('sayfa hatası yok', !er.length, er.slice(0, 4)); await c.close();
    }));
    await b.close(); console.log(g, gec + ' geçti', kal + ' kaldı'); top += kal;
  }
  s.close(); process.exit(top ? 1 : 0);
})();
