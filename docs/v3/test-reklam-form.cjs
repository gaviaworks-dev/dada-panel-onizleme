// Kreatif formu (madde 57, 58 a-c, 58d bağlantısı, 59 nokta özeti), dört yönetim paneli
// node docs/v3/test-reklam-form.cjs [1440|390|webkit|hepsi]
// Form sekmelidir (madde 78): görünürlük bütün sekmelerde birlikte ölçülür (tumSekme), tıklamadan önce hedefin sekmesi açılır.
// reklam-marka.js ve .css panele dağıtılmış olanla değil ortak-v3'teki son hâliyle denenir.
const http = require('http'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '../..');
const { chromium, webkit, devices } = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
const K = {
  gastro: { u: 'gastro-admin-v3/moduller/reklam-satis/kreatif.html', gorsel: 'gorsel', serit: 'native', sag: 'cook_strip', alan: 'reklam-alani.html' },
  gourmet: { u: 'gourmet-admin-v3/moduller/reklam/kreatif.html', gorsel: 'gorsel', serit: 'creative', sag: 'noktali_gorsel', alan: 'reklam-alani.html' },
  diet: { u: 'diet-admin-v3/moduller/site/reklam-kreatif-form.html', gorsel: 'gorsel', serit: 'native', sag: 'klinik_koridor', alan: 'reklam-alan-form.html' },
  fit: { u: 'fit-admin-v3/moduller/reklam/kreatif.html', gorsel: 'gorsel', serit: 'creative', sag: 'salon', alan: 'reklam-alani.html' }
};
const sunucu = () => new Promise(r => { const s = http.createServer((q, y) => { const p = decodeURIComponent(q.url.split('?')[0]), m = p.match(/cekirdek\/(js|css)\/(reklam-marka\.(?:js|css))$/), f = m ? O + '/ortak-v3/' + m[1] + '/' + m[2] : path.join(O, p); fs.readFile(f, (e, d) => { if (e) { y.writeHead(404); return y.end(); } y.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); y.end(d); }); }).listen(0, '127.0.0.1', () => r(s)); });
(async () => {
  const s = await sunucu(), U = 'http://127.0.0.1:' + s.address().port + '/', mod = process.argv[2] || 'hepsi'; let top = 0;
  for (const g of mod === 'hepsi' ? ['1440', '390', 'webkit'] : [mod]) {
    const b = await (g === 'webkit' ? webkit : chromium).launch(); let gec = 0, kal = 0;
    await Promise.all(Object.entries(K).map(async ([m, k]) => {
      const c = await b.newContext(g === 'webkit' ? devices['iPhone 15'] : g === '390' ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } });
      const p = await c.newPage(), er = [], dok = g !== '1440'; await p.addInitScript(() => { window.tumSekme = f => { const P = [...document.querySelectorAll('.sa-form-panel[hidden]')]; P.forEach(x => { x.hidden = false; }); try { return f(); } finally { P.forEach(x => { x.hidden = true; }); } }; }); p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400) er.push(r.status() + ' ' + r.url()); });
      const ok = (ad, v, ek) => { if (v) gec++; else { kal++; console.log('KALDI', g, m, ad, ek === undefined ? '' : JSON.stringify(ek)); } };
      const bas = async (q, ms) => { const l = p.locator(q).first(); await l.evaluate(e => { const s = e.closest('.sa-form-panel[hidden]'); if (s) document.querySelector('.sa-form-tab[data-panel="' + s.id + '"]').click(); e.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(80); dok ? await l.tap() : await l.click(); await p.waitForTimeout(ms || 450); };
      const al = () => p.evaluate(() => tumSekme(() => {
        const q = x => document.querySelector('[data-rk-kreatif] [data-alan-id="' + x + '"]'), gor = e => !!(e && e.getClientRects().length), A = q('alan'), n = document.querySelector('[data-rkm-alan-not]'), ac = document.querySelector('[data-rkm-alan-ac]');
        return { grup: q('grup').dataset.deger, bicim: q('bicim').dataset.deger, alan: A.dataset.deger, yazi: A.querySelector('.ks-deger').textContent.trim(), bos: A.getAttribute('data-bos'), hata: A.closest('.frow').classList.contains('has-error'), hy: (A.closest('.frow').querySelector('.ferr') || {}).textContent, not: gor(n) ? n.textContent : '', ac: gor(ac) ? ac.getAttribute('href') : '',
          uyan: [...document.querySelectorAll('[data-rk-alan] .kb-secim-liste button[data-deger], .kb-secim-liste button[data-bicim]')].filter((x, i, L) => L.indexOf(x) === i && !x.classList.contains('rk-uymaz')).map(x => [x.dataset.deger, x.dataset.grup]),
          gorunen: [...document.querySelectorAll('[data-rk-kreatif] [data-alan-id]')].filter(e => !e.closest('template') && gor(e)).map(e => e.dataset.alanId) };
      }));
      const kutu = a => p.evaluate(a => tumSekme(() => { const K = document.querySelector('[data-rk-kreatif] [data-alan-id="' + a + '"]'), gor = e => !!e.getClientRects().length, f = K.closest('.frow'), ic = [...K.children].find(e => gor(e) && e.classList.contains('kb-gorsel-kucuk')); return { ft: K.hasAttribute('data-ft-gorsel'), dug: [...K.querySelectorAll('.kg-acts .btn')].filter(gor).map(x => x.textContent.trim()), yazi: ic ? ic.textContent.trim() : '', bosK: gor(K.querySelector('.fm-bos')), kes: getComputedStyle(K.querySelector('.fm-bos')).borderTopStyle, ip: [...f.querySelectorAll(':scope > .fhint')].filter(gor).map(x => x.innerText.trim()) }; }), a);

      await p.goto(U + k.u); await p.waitForTimeout(1100); let d = await al(); const ilk = d;
      ok('açılışta kirlenmez, uyarı yok', !d.not && !d.hata && !(await p.evaluate(() => document.querySelector('[data-rk-kreatif]').hasAttribute('data-kirli'))), d);
      // 57
      let L = await kutu('logo'), G = m === 'diet' ? null : await kutu(k.gorsel);
      ok('logo markadan dolu, yalnız Değiştir', L.ft && !L.bosK && L.dug.join() === 'Değiştir', L); ok('logo açıklaması', /^Reklamın köşesindeki marka logosu; markadan gelir\.$/.test(L.ip.join()), L.ip);
      if (G) { ok('ana görsel aynı bileşen', G.ft && /Değiştir/.test(G.dug.join()), G); ok('ana görsel açıklaması', /^Reklamda görünen ana görsel\./.test(G.ip[0]) && G.ip.length === 1, G.ip); }
      const bos = await p.evaluate(() => { const K = document.querySelector('[data-rk-kreatif] [data-alan-id="logo"]'); K.kbGorselKoy(null); return document.querySelector('[data-rk-marka]').value; }); await p.waitForTimeout(200); L = await kutu('logo');
      ok('logosu olmayan marka: adı yazar, yükleme kutusu yok', L.bosK && L.yazi.startsWith(bos) && L.dug.join() === 'Değiştir' && L.kes === 'solid' && !/Sürükle/.test(L.yazi), L);
      await p.reload(); await p.waitForTimeout(1100);
      // 58c: her tür
      const gr = await p.evaluate(() => [...document.querySelectorAll('[data-alan-id="grup"] [data-deger]')].map(x => x.dataset.deger));
      for (const t of gr.filter(x => x !== ilk.grup).concat(ilk.grup)) {
        const once = await al(); await bas('[data-alan-id="grup"] [data-deger="' + t + '"]'); d = await al();
        ok('tür seçildi ' + t, d.grup === t); ok(t + ': listede yalnız bu türün alanları', d.uyan.length > 0 && d.uyan.filter(x => x[0]).every(x => !x[1] || x[1].split(' ').includes(t) || d.bicim === 'video'), d.uyan.slice(0, 6));
        ok(t + ': uymuyor hatası yok', !d.hata && !/kalıba uymuyor/.test(d.hy), d.hy); ok(t + ': seçili alan listede', !d.alan || d.uyan.some(x => x[0] === d.alan), d.alan);
        if (once.alan && !d.alan) ok(t + ': boşalınca tek satır açıklama', /uymuyor, seçim kaldırıldı/.test(d.not) && d.yazi === d.bos && !d.ac, d); else if (once.alan !== d.alan && once.alan) ok(t + ': değişince açıklama', /değişti/.test(d.not), d);
        else if (once.alan === d.alan) ok(t + ': aynı alanda açıklama yok', !d.not, d.not);
        ok(t + ': türe özel alan', t === 'standart' ? !d.gorunen.some(x => /^(toplam-satiri|koridor-km|malzeme)$/.test(x)) : true, d.gorunen);
        if (m === 'gourmet') ok(t + ': rota alanları', d.gorunen.includes('koridor-km') === (t === 'rota'));
        if (m === 'fit' || m === 'gourmet') ok(t + ': amblem ve zemin', d.gorunen.includes('amblem') === (t !== 'standart') && (d.gorunen.includes('arka-plan-kullan') || await p.evaluate(() => tumSekme(() => document.querySelector('[data-alan-id="marka-zemini"],[data-alan-id="arka-plan-kullan"]').closest('.frow').getClientRects().length > 0))) === (t === 'standart'));
        ok(t + ': taşma yok', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 1);
      }
      ok('ilk türe dönünce ilk alan geri gelir', d.alan === ilk.alan, [d.alan, ilk.alan]);
      if (m === 'gastro' || m === 'diet') { await bas('[data-alan-id="bicim"] [data-deger="native_signature"]'); d = await al(); ok('logolu kalıpta görsel alanı yok', !d.gorunen.includes('gorsel') && !d.gorunen.includes('mobil-gorsel') && !d.gorunen.includes('amblem') && await p.locator('text=Bu türde görsel kullanılmaz').first().isVisible(), d.gorunen); ok('logolu kalıp alanları', d.uyan.filter(x => x[0]).length > 0 && d.uyan.filter(x => x[0]).length < 8, d.uyan.length); await bas('[data-alan-id="bicim"] [data-deger="photo_tag"]'); d = await al(); ok('foto etiketinde amblem ve malzeme', d.gorunen.includes('amblem') && d.gorunen.includes('malzeme'), d.gorunen); }
      // elle alan seçimi: açıklama kalkar, bağlantı izler
      await bas('[data-alan-id="alan"] .kb-secim-btn', 500); const sec = p.locator('.kb-secim-liste button[data-bicim]:not(.rk-uymaz):visible').first(), hedef = await sec.getAttribute('data-deger'); ok('listede uymayan alan görünmez', await p.locator('.kb-secim-liste button.rk-uymaz:visible').count() === 0);
      dok ? await sec.tap() : await sec.click(); await p.waitForTimeout(500); d = await al(); ok('alan seçildi, açıklama yok', d.alan === hedef && !d.not && !d.hata, [d.alan, hedef, d.not]); ok('Alanı aç bağlantısı', d.ac.endsWith(k.alan + '?id=' + (m === 'fit' ? hedef.toLowerCase() : hedef)), d.ac);
      // 58b: şerit
      await bas('[data-alan-id="grup"] [data-deger="' + k.serit + '"]', 700);
      const sr = () => p.evaluate(() => { const K = document.querySelector('.rk-kaliplar'), G = [...K.children].filter(x => !x.hidden), o = K.querySelector('.is-on'), r = o && o.getBoundingClientRect(), q = K.getBoundingClientRect(); return { tek: new Set(G.map(x => Math.round(x.getBoundingClientRect().top))).size === 1, sol: Math.round(K.scrollLeft), f: K.scrollWidth - K.clientWidth, oklar: !document.querySelector('.rkm-oklar').hidden, gor: !o || (r.left >= q.left - 1 && r.right <= q.right + 1) }; });
      let R = await sr(); ok('kartlar tek satırda', R.tek, R); ok('ok düğmeleri kaydırma varsa görünür', R.oklar === R.f >= 2, R); ok('seçili kart görünür', R.gor, R);
      if (R.oklar) { const s0 = R.sol; await p.evaluate(() => { document.querySelector('.rk-kaliplar').scrollTo({ left: 0 }); }); await p.waitForTimeout(300); await bas('.rkm-oklar [data-yon="1"]', 900); R = await sr(); ok('sağ ok kaydırır', R.sol > 60 || R.sol >= R.f - 1, [s0, R]); await bas('.rkm-oklar [data-yon="-1"]', 900); R = await sr(); ok('sol ok geri getirir', R.sol < 4, R); }
      await p.evaluate(v => document.querySelector('.rk-kaliplar [data-deger="' + v + '"]').click(), k.sag); await p.waitForTimeout(900); R = await sr(); ok('sondaki kart seçilince görünür alana gelir', R.gor, R);
      // 58a, 59
      const ad = await p.evaluate(() => document.querySelector('[data-rk-kreatif]').innerHTML); ok('eski adlar yok', !/Sahne görseli|Dikey 4:5|Toplam satırı|Düz marka zemini/.test(ad));
      ok('anahtarlar tek sütunda', await p.evaluate(() => [...document.querySelectorAll('[data-rk-kreatif] .form-grid.kb-iki-sutun .toggle-row')].every(x => x.closest('.frow').classList.contains('kb-tam'))));
      if (m === 'fit') {
        await p.goto(U + k.u); await p.waitForTimeout(1100);
        const n = await p.evaluate(() => tumSekme(() => { const S = document.querySelector('[data-rk-noktalar]'); return { gor: S.getClientRects().length > 0, n: S.querySelectorAll('.nko-nokta').length, t: (S.querySelector('.nko-toplam b') || {}).textContent, f: [...S.querySelectorAll('.nko-liste span')].map(x => x.textContent), h: (S.querySelector('a.btn') || {}).getAttribute('href'), duz: S.querySelectorAll('[data-satir-ekle],.kb-nokta-sahne,[data-satir-duzenle]').length, on: document.querySelectorAll('.rk-onizleme .rkp-nokta').length, ont: document.querySelector('.rk-onizleme').textContent.includes('Toplam ') }; }));
        ok('nokta özeti', n.gor && n.n === 5 && /6\.899/.test(n.t) && n.f.includes('Fiyat girilmedi') && n.h === 'nokta.html?id=nike-pro-octa-kombin' && !n.duz, n); ok('önizlemede noktalar ve toplam', n.on === 5 && n.ont, n);
        await bas('[data-rk-noktalar] a.btn', 1200); ok('Noktaları Düzenle açılır', /nokta\.html\?id=nike-pro-octa-kombin/.test(p.url()), p.url());
        await p.goto(U + k.u); await p.waitForTimeout(900); await bas('[data-alan-id="bicim"] [data-deger="vitrin"]'); d = await al(); ok('vitrinde ana görsel ve nokta yok', !d.gorunen.includes('gorsel') && !d.gorunen.includes('gorsel-turu') && await p.evaluate(() => tumSekme(() => !document.querySelector('[data-rk-noktalar]').getClientRects().length)), d.gorunen);
      }
      await p.goto(U + k.u); await p.waitForTimeout(900); const he = await p.evaluate(() => new URL(document.querySelector('[data-rkm-alan-ac]').getAttribute('href'), location.href).href), kod = (await al()).alan;
      await p.goto(he); await p.waitForTimeout(900); ok('alan sayfası o alanla açılır', (await p.locator('main').innerText()).toUpperCase().includes(kod), [he, kod]);
      ok('sayfa hatası yok', !er.length, er.slice(0, 4)); await c.close();
    }));
    await b.close(); console.log(g, gec + ' geçti', kal + ' kaldı'); top += kal;
  }
  s.close(); process.exit(top ? 1 : 0);
})();
