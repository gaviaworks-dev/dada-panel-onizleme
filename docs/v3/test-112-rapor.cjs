// Madde 112 · reklam veren panelinde Performansım, Raporlarım, Rapor — tıklayarak; sayılar yönetimdeki aynı ekranla karşılaştırılır.
// Kullanım: node docs/v3/test-112-rapor.cjs <1440|390|iphone> [marka…]   (her ekran ayrı süreçte)   · görüntü: GORUNTU=<klasör>
const { chromium, webkit, devices } = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), fs = require('fs'), path = require('path'), vm = require('vm');
const KOK = path.join(__dirname, '../..') + '/', ekran = process.argv[2] || '1440', sec = process.argv.slice(3), GOR = process.env.GORUNTU;
const SAYFA = require(KOK + 'ortak-v3/reklamveren/sayfa-rapor.cjs');
const M = {
  gastro: { ben: 'a101', rapor: 'a101-kasim-2026', kampanya: 'A101 Aldın Aldın', kod: 'KAMP-DEMO-05', y: 'moduller/reklam-satis/', r: 'rapor.html', p: 'performans.html', bos: 'arzum' },
  gourmet: { ben: 'kiyi-zeytinyagi', rapor: 'kiyi-zeytinyagi-ekim-2026', kampanya: 'Sızma Hasat Lansmanı', kod: 'KAMP-GOURMET-DEMO-01', y: 'moduller/reklam/', r: 'rapor.html', p: 'performans.html' },
  fit: { ben: 'nike', rapor: 'nike-aralik-ara-2026', kampanya: 'Nike Pro Kış Antrenmanı', kod: 'KAMP-2026-018', y: 'moduller/reklam/', r: 'rapor.html', p: 'performans.html', toplam: 1 },
  diet: { ben: 'eti-lifalif', rapor: 'eti-lifalif-kasim-2026', kampanya: 'Eti Lifalif', kod: 'KAMP-DIET-DEMO-01', y: 'moduller/site/', r: 'reklam-raporlari-n.html', p: 'reklam-performans.html' } };
const pencere = f => { const w = { window: {} }; vm.runInNewContext(fs.readFileSync(KOK + f, 'utf8'), w); return w.window; };
/* iki ekran aynı metni farklı adla yazar (kreatif / reklam görseli, iç alan kodu): karşılaştırma sayı dizisiyle */
const sayilar = s => (s.replace(/[a-zçğıöşü0-9-]+(\.[a-z0-9-]+)+/g, x => /^[\d.]+$/.test(x) ? x : ' ').match(/%?\d[\d.,]*/g) || []).map(x => x.replace(/[.,]$/, ''));
/* yerel sunucu: WebKit file:// altında indirme yapmaz, PDF'i açar */
const TUR = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', svg: 'image/svg+xml', pdf: 'application/pdf', csv: 'text/csv', woff2: 'font/woff2', png: 'image/png', webp: 'image/webp' };
const SUNUCU = require('http').createServer((q, r) => { const f = path.join(KOK, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (h, d) => { if (h || !f.startsWith(KOK)) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': TUR[f.split('.').pop()] || 'application/octet-stream' }); r.end(d); } }); });
(async () => {
  await new Promise(r => SUNUCU.listen(0, '127.0.0.1', r)); const KAPI = 'http://127.0.0.1:' + SUNUCU.address().port + '/';
  const b = await (ekran === 'iphone' ? webkit : chromium).launch(), c = await b.newContext({ ...(ekran === 'iphone' ? devices['iPhone 15'] : { viewport: { width: +ekran, height: 900 } }), acceptDownloads: true }); let GT = 0, KT = 0;
  for (const m of sec.length ? sec : Object.keys(M)) {
    const x = M[m], P = KOK + m + '-reklamveren-v3/', A = KOK + m + '-admin-v3/', V = require(KOK + 'ortak-v3/rapor/veri/' + m + '.cjs').reklam, H = pencere(m + '-reklamveren-v3/veri/hesaplar.js').RV_HESAPLAR; let g = 0, k = 0;
    const ok = (ad, d, ek) => { if (d) g++; else { k++; console.log('  KALDI', m, ekran, ad, ek === undefined ? '' : JSON.stringify(ek).slice(0, 400)); } };
    const p = await c.newPage(), a = await c.newPage(), hata = [], istek = [];
    p.on('pageerror', e => hata.push(e.message)); p.on('console', l => l.type() === 'error' && hata.push(l.text())); p.on('requestfailed', r => /cancel|abort/i.test(r.failure()?.errorText || '') /* sayfa değişirken ya da istek indirmeye dönerken iptal olan istek; bulunmayan dosya 404 olarak konsola düşer */ || hata.push('yok: ' + r.failure()?.errorText + ' ' + r.url().split('/').slice(-3).join('/'))); p.on('request', r => istek.push(r.url())); p.on('dialog', d => { hata.push('tarayıcı penceresi'); d.dismiss(); });
    const git = async (q, u) => { await q.goto(KAPI + u.slice(KOK.length)); await q.waitForTimeout(350); }, ss = async ad => GOR && p.screenshot({ path: `${GOR}/${m}-${ekran}-${ad}.png`, fullPage: true });
    const genel = async ad => {
      const t = await p.evaluate(() => ({ tas: document.documentElement.scrollWidth - innerWidth, y: document.getElementById('icerik').innerText }));
      ok(ad + ' · yatay taşma yok', t.tas <= 1, t.tas); ok(ad + ' · yasak söz yok', !/kreatif|komisyon|demo marka|iç not/i.test(t.y) && !/undefined|\bNaN\b/.test(t.y), (t.y.match(/.{0,30}(kreatif|komisyon|demo marka|iç not|undefined|NaN).{0,30}/i) || [])[0]);
      const ad2 = H.filter(h => h.id !== x.ben).map(h => h.ad).filter(n => new RegExp('(^|[^\\p{L}])' + n.replace(/[.*+?()]/g, '\\$&') + '([^\\p{L}]|$)', 'u').test(t.y)); ok(ad + ' · başka marka adı yok', !ad2.length, ad2);
    };
    const dokun = async ad => { if (ekran === '1440') return; const L = await p.evaluate(() => [...document.querySelectorAll('#icerik :is(button,a.btn,a.ia-btn,input,.sa-form-tab)')].filter(e => e.offsetParent && !/hidden|checkbox/.test(e.type)).map(e => [e.innerText || e.getAttribute('aria-label') || e.className, ...['height', 'width'].map(b => Math.round(Math.max(e.getBoundingClientRect()[b], ...['::before', '::after'].map(z => parseFloat(getComputedStyle(e, z)[b]) || 0))))]).filter(e => e[1] < 43.5 || e[2] < 43.5)); ok(ad + ' · dokunma 44px', !L.length, L); };
    const indir = async (q, s) => { const [d] = await Promise.all([q.waitForEvent('download', { timeout: 6000 }).catch(() => null), q.locator(s).first().click()]); return d ? { ad: d.suggestedFilename(), b: fs.readFileSync(await d.path()) } : { ad: '', b: Buffer.alloc(0) }; };

    /* 1 · veri ayrımı: bütün hesapların dosyası */
    let sizinti = [], gizli = [];
    for (const h of H) {
      const t = fs.readFileSync(P + 'veri/rapor/' + h.id + '.js', 'utf8'), w = pencere(m + '-reklamveren-v3/veri/rapor/' + h.id + '.js').RAPOR, id = w.reklam.kampanyalar.map(q => q.id);
      V.kampanyalar.filter(q => !id.includes(q.id)).forEach(q => [q.id, q.ad, q.kod].filter(Boolean).forEach(z => t.includes('"' + z + '"') && sizinti.push([h.id, z])));
      V.raporlar.filter(r => !id.includes(r.kampanya) || !SAYFA.GORUNUR.includes(r.durum)).forEach(r => t.includes(r.id) && gizli.push([h.id, r.id]));
      H.filter(o => o.id !== h.id && !h.ad.includes(o.ad)).forEach(o => t.includes('"' + o.ad + '"') && sizinti.push([h.id, o.ad]));
      const D = fs.existsSync(P + 'veri/rapor/' + h.id) ? fs.readdirSync(P + 'veri/rapor/' + h.id).sort() : []; ok('yalnız PDF kopyası · ' + h.id, D.join() === w.reklam.raporlar.map(r => r.id + '.pdf').sort().join(), D);
    }
    ok('hiçbir hesap dosyasında başka markanın kaydı yok', !sizinti.length, sizinti); ok('gönderilmemiş ya da başkasının raporu dosyada yok', !gizli.length, gizli);
    const gor = V.raporlar.filter(r => SAYFA.GORUNUR.includes(r.durum)).length, dag = H.reduce((s, h) => s + pencere(m + '-reklamveren-v3/veri/rapor/' + h.id + '.js').RAPOR.reklam.raporlar.length, 0); ok('görünür her rapor bir hesapta', gor === dag, [gor, dag]);

    /* 2 · Raporlarım → rapor */
    await git(p, P + 'rapor/index.html?marka=' + x.ben); const S = p.locator('[data-rv-raporlar] tr[data-satir]'); ok('Raporlarım satırı', await S.count() >= 1 && (await S.first().innerText()).includes(x.kampanya), await S.count());
    await genel('Raporlarım'); await dokun('Raporlarım'); await ss('liste');
    const pdfGor = async (s, ad) => { const l = p.locator(s).first(), [y] = await Promise.all([c.waitForEvent('page', { timeout: 6000 }).catch(() => null), l.click()]); const u = new URL(await l.getAttribute('href'), p.url()), f = KOK + u.pathname.slice(1); ok(ad, !!y && await l.getAttribute('download') === null && fs.readFileSync(f).equals(fs.readFileSync(A + 'assets/ornek-raporlar/' + x.rapor + '.pdf')), u.pathname); if (y) await y.close().catch(() => {}); };
    const aktarYok = async ad => ok(ad + ' · dışa aktarma yok', !await p.locator('#icerik :is([download],[data-rp-csv],[href$=".csv"],[data-liste-aktar])').count() && !/CSV|indir|dışa aktar/i.test(await p.locator('#icerik').innerText())); await aktarYok('Raporlarım');
    await pdfGor('[data-rv-raporlar] a[href$=".pdf"]', 'listeden PDF Görüntüle');
    await p.locator('[data-liste-ara]').fill('zzzz'); await p.waitForTimeout(350); ok('aramada boş durum', await p.locator('.kb-bos-satir').isVisible()); await p.locator('[data-liste-ara]').fill(x.kampanya.slice(0, 5)); await p.waitForTimeout(350); ok('arama bulur', await S.first().isVisible());
    await S.first().locator('.rcp-name').click(); await p.waitForTimeout(500); ok('satır raporu açar', p.url().includes('rapor.html?rapor=' + x.rapor), p.url());

    /* 3 · rapor: bütün sekmeler, yönetimdeki aynı raporla */
    await git(a, A + x.y + x.r + '?rapor=' + x.rapor); ok('başlık', (await p.locator('h1').innerText()).includes(H.find(h => h.id === x.ben).ad)); ok('ÖRNEK VERİ', await p.locator('.rp-ornek').first().isVisible());
    const ust = q => q.locator('[data-rp-alt]').innerText(); ok('dönem satırı aynı', (await ust(p)).trim() === (await ust(a)).trim(), [await ust(p), await ust(a)]);
    const T = p.locator('.sa-form-tab'), n = await T.count(), AT = (await a.locator('.sa-form-tab').allInnerTexts()).map(s => s.trim()), PT = (await T.allInnerTexts()).map(s => s.trim());
    ok('sekmeler yönetimle aynı (Reklam Verenin Gördüğü hariç)', PT.join('|').replace('Reklam Görselleri', 'Kreatif') === AT.filter(s => s !== 'Reklam Verenin Gördüğü').join('|'), [PT, AT]);
    for (let i = 0; i < n; i++) {
      const ad = PT[i].replace('Reklam Görselleri', 'Kreatif'), oku = q => q.evaluate(() => [...document.querySelectorAll('.sa-form-panel')].filter(e => e.offsetParent).map(e => e.innerText).join('\n'));
      await T.nth(i).click(); await a.locator('.sa-form-tab').nth(AT.indexOf(ad)).click(); await p.waitForTimeout(250); await a.waitForTimeout(150);
      const s = await oku(p), y = await oku(a), N = sayilar(s), Y = sayilar(y); ok(PT[i] + ' · sayılar yönetimle birebir', N.join(' ') === Y.join(' ') && (N.length > 0 || /Bu dönemde kayıt yok/.test(s) && /Bu dönemde kayıt yok/.test(y) || PT[i] === 'Ölçüm Yöntemi'), [N.length, Y.length, N.filter((z, j) => z !== Y[j]).slice(0, 8), Y.filter((z, j) => z !== N[j]).slice(0, 8)]);
      await genel(PT[i]); if (i < 3) await dokun(PT[i]); await ss('rapor-' + i);
    }
    await aktarYok('Rapor'); await pdfGor('.ph-actions [data-rp-pdf]', 'PDF Görüntüle, yönetimdeki dosya');
    const gb = await p.locator('[data-rv-gb]').getAttribute('href'); ok('geri bildirim bağı raporu taşır', gb.endsWith('?rapor=' + x.rapor), gb);
    const baska = istek.filter(u => /veri\/(rapor|marka)\//.test(u) && !u.includes('/' + x.ben)); ok('yalnız kendi veri dosyası yüklenir', !baska.length, baska.slice(0, 3));

    /* 4 · başka markanın raporu adresle açılmaz */
    for (const r of V.raporlar.filter(r => r.id !== x.rapor)) { await p.goto(KAPI + P.slice(KOK.length) + 'rapor/rapor.html?rapor=' + r.id); await p.waitForTimeout(150); const t = await p.locator('#icerik').innerText(), kmp = V.kampanyalar.find(q => q.id === r.kampanya); ok('yabancı rapor kapalı · ' + r.id, t.includes('Bu kayıt hesabınıza ait değil') && !t.includes(kmp.ad) && !/ÖRNEK VERİ|PDF Görüntüle/.test(t), t); }
    await ss('yabanci'); await p.locator('#icerik a:has-text("Raporlarıma Dön")').click(); await p.waitForTimeout(350); ok('Raporlarıma Dön', /rapor\/index\.html/.test(p.url()));

    /* 5 · Performansım */
    await git(p, P + 'rapor/performans.html'); const tasan = await p.evaluate(() => [...document.querySelectorAll('[data-rp] .filter-bar button')].filter(e => e.offsetParent && getComputedStyle(e).visibility === 'visible' && e.innerText.trim()).filter(e => { const r = e.getBoundingClientRect(), f = e.closest('.filter-bar').getBoundingClientRect(); return r.left < f.left || r.right > f.right + 1; }).map(e => e.innerText)); ok('süzgeçler kartın içinde', !tasan.length, tasan); await genel('Performansım'); await dokun('Performansım'); await ss('performans');
    const suz = async (q, kap, ad) => { let s = q.locator(kap + ' button').first(); if (!await s.isVisible()) { const f = q.locator('button:visible:has-text("Filtreler")').first(); if (await f.count()) { await f.click(); await q.waitForTimeout(250); } } await s.click(); await q.waitForTimeout(200); await q.locator(`${kap} .kb-secim-liste button:visible, .kb-secim-liste.open button:visible, [role=listbox] button:visible`).filter({ hasText: ad }).first().click(); await q.waitForTimeout(300); };
    const oz = q => q.locator('[data-rp-ozet]').evaluate(e => [...e.querySelectorAll('.kpi-num')].map(z => z.textContent.trim()));
    const ilk = await oz(p); ok('özet dolu', ilk.length >= 5 && ilk.some(z => /\d{2}/.test(z)), ilk);
    const veren = H.find(h => h.id === x.ben).ad; await git(a, A + x.y + x.p); await a.locator('.sa-form-tab:visible', { hasText: 'Ölçümler' }).first().click(); await a.waitForTimeout(200); if (!x.toplam) await suz(a, '[data-rp-sec="kirilim"]', 'Kampanya');
    const sat = await a.locator('[data-rp-liste] tbody tr').evaluateAll((L, ad) => { const r = L.filter(z => z.textContent.includes(ad))[0]; return r ? [...r.children].slice(1).map(z => z.innerText.trim()) : []; }, x.kampanya), ben = await p.locator('[data-rp-liste] table').first().evaluate((e, tp) => { const r = tp ? e.querySelector('tbody tr') : [...e.querySelectorAll('tr')].pop(); return [...r.children].slice(1).map(z => z.innerText.trim()); }, x.toplam);
    ok('Ölçümler = yönetimde aynı kampanya satırı', sat.length > 3 && sat.join('|') === ben.join('|'), [sat, ben]); ok('özet gösterim = Ölçümler', ilk.includes(ben[0]) && ilk.includes(ben[1]), [ilk, ben]);
    if (!x.toplam) for (const al of ['cihaz', 'kanal', 'uyelik']) { const s = await p.locator(`[data-rp-kim="${al}"] tbody tr`).evaluateAll(L => L.map(r => +r.children[1].textContent.replace(/\D/g, ''))); ok(al + ' kırılımı toplamı', s.length > 0 && s.reduce((q, z) => q + z, 0) === +ilk[0].replace(/\D/g, ''), [s, ilk[0]]); }
    for (const kr of x.toplam ? ['Reklam görseli', 'Dönem', 'Kampanya'] : ['Sayfa', 'Reklam görseli', 'Kampanya', 'Gün']) { await suz(p, '[data-rp-sec="kirilim"]', kr); ok('kırılım ' + kr, await p.locator('[data-rp-liste] tbody tr').count() > 0); await genel('kırılım ' + kr); }
    await aktarYok('Performansım');
    if (!x.toplam) { await p.locator('.kb-arac-aralik button:visible').first().click(); await p.waitForTimeout(250); const yedi = p.locator('[data-aralik="7"]:visible').first(); await yedi.click(); await p.waitForTimeout(250); const uy = p.locator('button:visible').filter({ hasText: /^Uygula$/ }); if (await uy.count()) await uy.first().click(); await p.waitForTimeout(300); const y = await oz(p); ok('tarih aralığı sayıyı değiştirir', y[0] !== ilk[0], [ilk[0], y[0]]); }
    await git(p, P + 'rapor/performans.html?kampanya=' + x.kod); ok('adresten kampanya seçili', (await p.locator('[data-rv-kampanya] .ks-deger').innerText()).trim() === x.kampanya);

    /* 6 · ölçümü olmayan hesap */
    const bos = H.find(h => !pencere(m + '-reklamveren-v3/veri/rapor/' + h.id + '.js').RAPOR.reklam.kampanyalar.length);
    if (bos) { await git(p, P + 'rapor/performans.html?marka=' + bos.id); ok('ölçüm yokken boş durum', (await p.locator('#icerik').innerText()).includes('Henüz ölçüm yok')); await git(p, P + 'rapor/index.html'); ok('rapor yokken boş durum', (await p.locator('#icerik').innerText()).includes('Henüz rapor yok')); await ss('bos'); await git(p, P + 'rapor/index.html?marka=' + x.ben); }
    ok('konsol hatası yok', !hata.length, [...new Set(hata)]); console.log(`${m} ${ekran}: geçti ${g} kaldı ${k}`); GT += g; KT += k; await p.close(); await a.close();
  }
  await b.close(); console.log(`toplam ${ekran}: geçti ${GT} kaldı ${KT}`); process.exit(KT ? 1 : 0);
})();
