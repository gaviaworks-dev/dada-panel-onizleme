/* Madde 98 · üst çubuktaki şube seçici, şubeye göre okunan ve kaydedilen Salon Sayfası, sekmeli şube sayfası, yeni şube, yetkili görünümü.
   Kullanım: node docs/v3/test-sube-98.cjs [ekran görüntüsü klasörü] */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), path = require('path'), G = process.argv[2], U = 'file://' + path.resolve(__dirname, '../../fit-isletme-v3') + '/';
const FOTO = { name: 'sube.png', mimeType: 'image/png', buffer: null }, ALAN = id => `[data-form] [data-alan-id="${id}"]`;
const kos = async (ad, tur, opt) => {
  const b = await pw[tur].launch(), L = [], h = [], ok = (x, m) => L.push((x ? 'geçti ' : 'KALDI ') + ad + ' · ' + m);
  const akis = async (konu, f) => {
    const c = await b.newContext(opt), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => h.push(konu + ': ' + e.message));
    const a = {
      p, git: async u => { await p.goto(U + u); await p.waitForTimeout(500); }, tas: async m => ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), m + ': taşma yok'),
      sec: async k => { await p.locator('.dp-sube-ust .kb-secim-btn').click(); await p.waitForTimeout(200); await p.locator(`.dp-sube-ust [data-sube="${k}"]`).click(); await p.waitForTimeout(800); },
      ust: () => p.locator('.dp-sube-ust .ks-deger').innerText(), deg: id => p.locator(ALAN(id)).first().inputValue(), kaydet: async () => { await p.locator('.kb-kaydet [data-kaydet]:visible').first().click(); await p.waitForTimeout(700); },
      sekme: async s => { await p.locator(`[data-panel="${s}"]`).click(); await p.waitForTimeout(200); }, depo: () => p.evaluate(() => JSON.parse(localStorage.getItem('dadaSube:fit') || '{}')), cek: async n => { if (G) await p.screenshot({ path: path.join(G, 'sube98-t-' + n + '-' + ad.replace(/\W+/g, '') + '.png'), fullPage: true }); }
    };
    try { await f(a); } catch (e) { ok(false, konu + ' yarıda kaldı: ' + e.message.split('\n').slice(0, 3).join(' ')); } await c.close();
  };
  await Promise.all([
    akis('seçici', async ({ p, git, sec, ust, deg, kaydet, tas, depo }) => {
      await git('salon/konum.html'); ok(await p.locator('[data-dp-sube]').count() === 1 && await p.locator('#icerik [data-dp-sube]').count() === 0, 'tek seçici, üst çubukta'); ok(await ust() === 'Kadıköy', 'ilk açılışta Merkez');
      ok(await p.evaluate(() => { const s = document.querySelector('.dp-sube-ust').getBoundingClientRect(), k = document.querySelector('.pnl-top-tools .kb-hesap').getBoundingClientRect(); return s.right <= k.left + 1 && s.width > 0; }), 'seçici profilin solunda');
      const ana = await deg('mahalle-semt'); await sec('atasehir'); ok(await ust() === 'Ataşehir' && await deg('mahalle-semt') === 'Barbaros', 'Ataşehir seçilince adresi geliyor'); ok(await p.locator('.dp-sube-not').isVisible(), 'hangi şubenin düzenlendiği yazıyor');
      ok(await deg('web-sitesi') === 'https://ornek-spor.ornek', 'şubeye özel olmayan alan ana salondan geliyor');
      await p.locator(ALAN('mahalle-semt')).fill('Yeni Mahalle'); await kaydet(); await p.reload(); await p.waitForTimeout(500); ok(await deg('mahalle-semt') === 'Yeni Mahalle', 'şubenin kaydı yenileyince duruyor');
      const d = await depo(); ok(Object.keys(d).join() === 'atasehir' && Object.keys(d.atasehir.alan).join() === 'mahalle-semt', 'yalnız değişen alan, yalnız o şubeye yazıldı');
      await sec('kadikoy'); ok(await deg('mahalle-semt') === ana, 'ana salon değişmedi'); await p.locator(ALAN('web-sitesi')).fill('https://yeni.ornek'); await kaydet(); await sec('maltepe'); ok(await deg('web-sitesi') === 'https://yeni.ornek', 'ana salondaki değişiklik şubeye miras geçiyor');
      await p.locator(ALAN('ulasim-notu')).fill('Kaydedilmemiş not'); await p.locator('.dp-sube-ust .kb-secim-btn').click(); await p.waitForTimeout(200); await p.locator('.dp-sube-ust [data-sube="bakirkoy"]').click(); await p.waitForTimeout(500);
      ok(await ust() === 'Maltepe' && await p.getByText('Sayfada Kal').first().isVisible(), 'kaydedilmemiş değişiklikte önce soruyor'); await p.getByText('Kaydetmeden Çık').first().click(); await p.waitForTimeout(900); ok(await ust() === 'Bakırköy', 'onaylayınca geçiyor');
      await sec('tumu'); ok(await p.locator('#subeSec [data-sube-ac]').count() === 5 && await p.locator('[data-form]').count() === 0, 'Tüm şubeler düzenleme sayfasında şube soruyor'); await tas('şube seçme ekranı');
      await p.locator('[data-sube-ac="atasehir"]').click(); await p.waitForTimeout(800); ok(await deg('mahalle-semt') === 'Yeni Mahalle', 'seçilen şube açılıyor');
      await git('isletme/index.html'); ok(await ust() === 'Ataşehir', 'seçim istatistik sayfasında da geçerli');
      await git('uyelik/dersler.html'); ok(await p.locator('[data-dp-sube]').count() === 1 && await ust() === 'Ataşehir', 'ders programında da tek seçici');
    }),
    akis('salon ekranları', async ({ p, git, sec, tas, deg, depo, kaydet }) => {
      await git('salon/index.html'); await sec('atasehir');
      for (const s of ['index', 'konum', 'gorseller', 'saatler', 'ozel-gunler', 'olanaklar', 'alanlar', 'yayin', 'alan', 'ozel-gun']) { await git('salon/' + s + '.html'); ok(/Ataşehir/.test(await p.locator('.dp-sube-ust .ks-deger').innerText()), s + ' seçili şubeyle açılıyor'); await tas(s); }
      await git('salon/saatler.html'); const t = p.locator('.dp-saat-blok .dp-saat .toggle').nth(6); await t.click(); await kaydet(); await p.reload(); await p.waitForTimeout(500); ok(!await p.locator('.dp-saat-blok .dp-saat .toggle input').nth(6).isChecked(), 'saatler şubeye kaydediliyor');
      ok(((await depo()).atasehir.alan['saat:salon'] || [])[6].startsWith('0'), 'saat kaydı biçimi'); await git('ekip/sube.html?id=ornek-spor-merkezi-atasehir'); ok(!await p.locator('#pSaat .dp-saat .toggle input').nth(6).isChecked(), 'şube sayfası aynı saatleri gösteriyor');
      await git('salon/saatler.html'); await sec('kadikoy'); ok(await p.locator('.dp-saat-blok .dp-saat .toggle input').nth(6).isChecked(), 'ana salonun saatleri değişmedi');
      await sec('atasehir');
      await git('salon/alan.html?id=pilates-studyosu'); await p.locator(ALAN('kapasite-kisi')).fill('9'); await kaydet(); await git('salon/yayin.html'); ok(/Salon alanları/.test(await p.locator('[data-ig-bekleyen]').innerText()), 'gönderilen bölüm yayın durumunda'); await git('salon/alanlar.html'); ok(/9 kişi/.test(await p.locator('tr[data-satir="pilates-studyosu"]').textContent()), 'alan kaydı şubenin listesinde'); await sec('kadikoy'); ok(/6 kişi/.test(await p.locator('tr[data-satir="pilates-studyosu"]').textContent()), 'ana salonun alanı değişmedi');
    }),
    akis('şube sayfası', async ({ p, git, tas, sekme, deg, kaydet, cek, ust }) => {
      FOTO.buffer = FOTO.buffer || await p.screenshot(); await git('ekip/subeler.html'); ok(await p.locator('#subeListe .dp-yonet').count() === 5, 'her satırda Bu şubeyi yönet'); await tas('şubeler'); await cek('liste');
      ok(await p.evaluate(() => [...document.querySelectorAll('#subeListe tr[data-satir]')].every(r => { const a = r.querySelector('.pstat').getBoundingClientRect(), y = r.querySelector('.dp-yonet').getBoundingClientRect(); return a.right <= y.left || a.bottom <= y.top || y.bottom <= a.top; })), 'düğme durum yazısının üstüne binmiyor');
      await p.locator('tr[data-sube-kod="maltepe"] .dp-yonet').click(); await p.waitForTimeout(800); ok(/salon\/index/.test(p.url()) && await ust() === 'Maltepe', 'Bu şubeyi yönet o şubeye geçiriyor');
      await git('ekip/sube.html?id=ornek-spor-merkezi-atasehir'); ok(await deg('sube-adi') === 'Ataşehir' && await deg('acilis-yili') === '2022', 'şube bilgisi doğru'); const sek = ['pSube', 'pBilgi', 'pGorsel', 'pKonum', 'pSaat', 'pOlanak', 'pAlan', 'pYayin'];
      for (const s of sek) { await sekme(s); ok(await p.locator('#' + s).isVisible() && await p.locator('.sa-form-panel:visible').count() === 1, s + ' sekmesi açılıyor'); await tas(s); await cek(s); }
      await sekme('pBilgi'); await p.locator(ALAN('kisa-tanitim')).fill('Ataşehir tanıtımı'); await sekme('pGorsel'); ok(await p.locator('#pGorsel tr[data-satir]:visible').count() === 10, 'galeri satırları');
      await p.locator('#pGorsel [data-alan-id="kapak"] input[type=file]').first().setInputFiles(FOTO); await p.waitForTimeout(900); ok(await p.locator('[role=dialog]:visible').count() > 0, 'kapakta kırpma penceresi'); await p.locator('button:visible', { hasText: /^\s*(Kırp|Uygula|Kullan|Görseli Kullan|Kaydet)/ }).last().click(); await p.waitForTimeout(900); await kaydet();
      const ig = await p.evaluate(() => JSON.parse(localStorage.getItem('dadaIsletme:fit') || '{}')); ok(ig['ornek-spor-merkezi-atasehir'] && ig['ornek-spor-merkezi-atasehir'].kapak && !ig['ornek-spor-merkezi'], 'kapak şubenin kendi kaydına yazıldı'); await sekme('pYayin'); await p.reload(); await p.waitForTimeout(600); await sekme('pYayin'); ok(/kapak/i.test(await p.locator('[data-ig-bekleyen]').innerText()), 'kapak onay bekleyenlerde');
      await git('salon/index.html'); ok(await deg('kisa-tanitim') === 'Ataşehir tanıtımı', 'Salon Bilgileri aynı kaydı gösteriyor');
    }),
    akis('kapak mirası', async ({ p, git, sec }) => {
      await git('salon/index.html'); await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d'); x.fillStyle = '#0a7'; x.fillRect(0, 0, 320, 180); const v = c.toDataURL('image/jpeg'); localStorage.setItem('dadaIsletme:fit', JSON.stringify({ 'ornek-spor-merkezi': { kapak: { veri: v, aciklama: 'Ana kapak', durum: 'onaylandi', tarih: '2026-12-10T10:00:00Z' } } })); });
      await sec('atasehir'); ok(/Ana salondan/.test(await p.locator('.ig-hal').first().innerText()), 'kapağı olmayan şube ana salonunkini gösteriyor'); await sec('kadikoy'); ok(!/Ana salondan/.test(await p.locator('.ig-hal').first().innerText()), 'ana salonda eski davranış');
    }),
    akis('yeni şube', async ({ p, git, sekme, kaydet, deg, ust, tas, depo }) => {
      await git('ekip/sube.html?yeni=1'); ok(await p.locator('.sa-form-tab').count() === 3 && await deg('sube-adi') === '', 'yeni şube boş açılıyor'); await tas('yeni şube');
      await p.locator(ALAN('sube-adi')).fill('Beşiktaş'); await sekme('pKonum'); await p.locator(ALAN('acik-adres')).fill('Örnek Yokuşu No: 5, Beşiktaş / İstanbul'); await p.locator(ALAN('e-posta')).fill('besiktas@ornek-spor.ornek'); await p.locator(ALAN('telefon')).fill('216 000 00 05');
      for (const [g, v] of [['il-sehir', 'İstanbul'], ['ilce', 'Beşiktaş']]) { await p.locator(ALAN(g)).first().evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, v); await p.waitForTimeout(300); }
      ok(await p.locator('.kb-kaydet [data-kaydet]:visible').first().getAttribute('aria-disabled') === 'true' && !(await depo()).yeni, 'konum seçilmeden kaydedilemiyor');
      await p.locator('[data-ki="link"]').click(); await p.locator('.ki-link input').fill('https://www.google.com/maps/@41.0430,29.0050,17z'); await p.locator('[data-ki="al"]').click(); await kaydet(); await p.waitForTimeout(1500);
      ok(/id=ornek-spor-merkezi-besiktas/.test(p.url()) && await ust() === 'Beşiktaş', 'kaydedince yeni şube açılıyor ' + p.url().split('/').pop()); ok(await p.locator('.sa-form-tab').count() === 8, 'bütün sekmeler açıldı'); ok(await p.locator('#pSaat .dp-saat-blok').evaluateAll(l => l.filter(x => !x.closest('[data-saat-ek]')).every(x => !x.querySelector('.toggle input:checked'))), 'kopyalanmayan saatler kapalı geliyor');
      await git('ekip/subeler.html'); ok(/Beşiktaş/.test(await p.locator('#subeListe').innerText()) && await p.locator('#subeListe tr[data-satir]:visible').count() === 6, 'yeni şube listede'); ok(await p.locator('.dp-sube-ust [data-sube]').count() === 7, 'yeni şube seçicide');
    }),
    akis('yetkili', async ({ p, git, ust, tas }) => {
      await git('ekip/sube.html?id=ornek-spor-merkezi-atasehir'); await p.locator('[data-yetkili-gor]').click(); await p.waitForTimeout(900); ok(/Sibel Ay/.test(await p.locator('.dp-yetki-not').innerText()) && await ust() === 'Ataşehir', 'yetkilinin gözünden'); ok(await p.locator('.dp-sube-ust button:visible').count() === 0, 'yetkili şube değiştiremiyor'); await tas('yetkili');
      await git('ekip/subeler.html'); ok(await p.locator('#subeListe tr[data-satir]').count() === 1, 'listede yalnız kendi şubesi'); await git('ekip/sube.html?id=ornek-spor-merkezi-maltepe'); await p.waitForTimeout(400); ok(/atasehir/.test(p.url()), 'başka şube açılmıyor');
      await p.locator('[data-yetkili-cik]').click(); await p.waitForTimeout(800); ok(await p.locator('.dp-yetki-not').count() === 0 && await p.locator('.dp-sube-ust button.kb-secim-btn').isVisible(), 'kendi görünümüne dönüyor');
    })
  ]);
  ok(!h.length, 'sayfa hatası yok ' + [...new Set(h)].slice(0, 3).join(' | ')); await b.close(); return L;
};
(async () => { const R = (await Promise.all([kos('Chromium 1440', 'chromium', { viewport: { width: 1440, height: 1000 } }), kos('Chromium 390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), kos('WebKit iPhone 15', 'webkit', { ...pw.devices['iPhone 15'] })])).flat(), k = R.filter(x => x.startsWith('KALDI')); if (k.length) console.log(k.join('\n')); console.log('geçti', R.length - k.length, 'kaldı', k.length); process.exit(k.length ? 1 : 0); })();
