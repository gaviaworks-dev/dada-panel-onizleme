/* Madde 114 · Mekân Bilgileri / Salon Bilgileri sekmeleri; her panelin kendi menü düzeni.
   node docs/v3/test-114-mekan-sekme.cjs [ekran görüntüsü klasörü]   YALNIZ=1440|390|iphone tek ekran */
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), path = require('path'), G = process.argv[2], KOK = 'file://' + path.resolve(__dirname, '../..') + '/';
const PANEL = {
  gourmet: { kok: 'gourmet-isletme-v3/', ad: 'Mekân Bilgileri', ana: 'mekan.bilgiler', son: 'DadaGourmet İşletme Paneli',
    sekme: [['Bilgiler', 'mekan/index.html'], ['Adres ve İletişim', 'mekan/konum.html'], ['Fotoğraflar', 'mekan/fotograflar.html'], ['Çalışma Saatleri', 'mekan/saatler.html'], ['Özel Günler', 'mekan/ozel-gunler.html'], ['Özellikler', 'mekan/ozellikler.html'], ['Menü', 'menu/index.html'], ['Rezervasyon Ayarları', 'menu/rezervasyon-ayarlari.html'], ['Yayın Durumu', 'mekan/yayin.html']],
    alt: [['Özel Günler', /Dön$/], ['Menü', /Dön$/]], kirli: 'rezervasyon-notu', degis: { 'Bilgiler': ['yaz', ['rezervasyon-notu', 'Yeni not']], 'Adres ve İletişim': ['yaz', ['mahalle-semt', 'Yeni Mahalle']], 'Fotoğraflar': ['satir', 'tr[data-satir]:nth-child(2) .row-acts :is(a,button)'], 'Çalışma Saatleri': ['ac', '[data-form] .dp-saat .toggle'], 'Özellikler': ['ac', '[data-form] label:has(input[type=checkbox]:not(:checked))'], 'Rezervasyon Ayarları': ['ac', '[data-form] .toggle'], 'Yayın Durumu': ['sec', '[data-form] .kb-secim-btn'] }, dis: 'talep/index.html' },
  fit: { kok: 'fit-isletme-v3/', ad: 'Salon Bilgileri', ana: 'salon.bilgiler', son: 'DadaFit Spor Merkezi',
    sekme: [['Bilgiler', 'salon/index.html'], ['Adres ve İletişim', 'salon/konum.html'], ['Görseller', 'salon/gorseller.html'], ['Çalışma Saatleri', 'salon/saatler.html'], ['Özel Günler', 'salon/ozel-gunler.html'], ['Ekipman ve Olanaklar', 'salon/olanaklar.html'], ['Salon Alanları', 'salon/alanlar.html'], ['Yayın Durumu', 'salon/yayin.html']],
    alt: [['Özel Günler', /Dön$/], ['Salon Alanları', /Dön$/]], kirli: 'kisa-tanitim', degis: { 'Bilgiler': ['yaz', ['kisa-tanitim', 'Yeni tanıtım']], 'Adres ve İletişim': ['yaz', ['mahalle-semt', 'Yeni Mahalle']], 'Görseller': ['yaz', ['sanal-tur-baglantisi', 'https://tur.ornek']], 'Çalışma Saatleri': ['ac', '[data-form] .dp-saat .toggle'], 'Ekipman ve Olanaklar': ['yaz', ['kardiyo-makinesi-sayisi', '40']] }, dis: 'talep/index.html' }
};
const HESAP = ['Hesap ve Destek', 'Destek Talepleri', 'Sıkça Sorulan Sorular', 'Hesap Ayarları', 'Bildirim Tercihleri', 'Hesap Hareketleri'], SON4 = ['İşletme Belgeleri', 'Şirket ve Fatura Bilgileri', 'Listeleme Paketi', 'Faturalar'];
const MENU = {
  gourmet: [['Genel Bakış'], ['Mekân Sayfası', 'Mekân Bilgileri', 'Şubeler', 'Etkinlikler', 'Değişiklik Talepleri'], ['Rezervasyon ve Yorumlar', 'Rezervasyonlar', 'Değerlendirmeler'], ['İşletme', 'Başvurular', 'İstatistikler', ...SON4], HESAP],
  fit: [['Genel Bakış'], ['Salon Sayfası', 'Salon Bilgileri'], ['Üyelik ve Dersler', 'Üyelik ve Fiyatlar', 'Ders Programı', 'Deneme Dersi Ayarları', 'Kampanyalar', 'Salon Etkinlikleri'], ['Talepler ve Yorumlar', 'Deneme Dersi Talepleri', 'Üyelik Başvuruları', 'Mesajlar', 'Yorumlar'], ['Ekip ve Şubeler', 'Salon Antrenörleri', 'Panel Kullanıcıları', 'Şubeler'], ['İşletme', 'İstatistikler', ...SON4], HESAP]
};
const EKRAN = { 1440: ['Chromium 1440', 'chromium', { viewport: { width: 1440, height: 900 } }], 390: ['Chromium 390', 'chromium', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], iphone: ['WebKit iPhone 15', 'webkit', { ...pw.devices['iPhone 15'] }] };
const kos = async k => {
  const [ad, tur, opt] = EKRAN[k], b = await pw[tur].launch(), L = [], h = [], TEL = k !== '1440', ok = (x, m) => L.push((x ? 'geçti ' : 'KALDI ') + ad + ' · ' + m);
  const akis = async (m, konu, f) => {
    const P = PANEL[m], c = await b.newContext(opt), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => h.push(m + ' ' + konu + ': ' + e.message)); p.on('console', e => { if (e.type() === 'error' && !/ERR_FILE|Failed to load resource|Not allowed to load/.test(e.text())) h.push(m + ' ' + konu + ': ' + e.text()); });
    const a = {
      P, p, m, t: x => m + ' · ' + x, git: async u => { await p.goto(KOK + P.kok + u); await p.waitForTimeout(250); }, yol: () => p.url().split('-isletme-v3/')[1],
      bas: async l => { if (TEL) await l.tap(); else await l.click(); },
      sekme: async s => { const l = p.locator('.sk-serit a', { hasText: new RegExp('^' + s + '$') }), u = P.sekme.find(x => x[0] === s)[1]; await l.evaluate(e => { const n = e.parentNode, r = e.getBoundingClientRect(), k = n.getBoundingClientRect(); if (r.left < k.left || r.right > k.right) n.scrollLeft = e.offsetLeft - 60; }); await a.bas(l); await p.waitForURL('**/' + P.kok + u + '*'); await p.waitForLoadState('load'); await p.waitForTimeout(150); },
      hal: () => p.evaluate(() => { const n = document.querySelector('.sk-serit'), o = n && n.querySelector('.is-on'), r = o && o.getBoundingClientRect(), k = n && n.getBoundingClientRect(), s = [...document.querySelectorAll('.sa-mlink.is-active')]; return { h1: document.querySelector('h1').textContent.trim(), baslik: document.title, on: o && o.textContent.trim(), cur: n && n.querySelectorAll('[aria-current="page"]').length, gorunur: !!o && r.left >= k.left - 1 && r.right <= k.right + 1 && r.width > 0, boy: r && r.height, ust: k && Math.round(k.top + scrollY), satir: s.map(x => x.dataset.sayfa).join(), satirGorunur: s.length === 1 && !s[0].closest('[hidden]'), tasma: document.documentElement.scrollWidth - innerWidth, y: Math.round(scrollY), serit: n && document.querySelectorAll('.sk-serit').length }; })
    };
    try { await f(a); } catch (e) { ok(false, a.t(konu + ' yarıda kaldı: ' + e.message.split('\n').slice(0, 3).join(' '))); } await c.close();
  };
  const isler = m => [
    () => akis(m, 'sekmeler', async ({ p, P, t, git, sekme, hal, yol }) => {
      await git(P.sekme[0][1]); ok((await p.locator('.sk-serit a').allInnerTexts()).join() === P.sekme.map(x => x[0]).join(), t('sekmeler doğru sırada')); let ust = null;
      for (const [s, u] of [...P.sekme.slice(1), P.sekme[0]]) {
        await sekme(s); const d = await hal(); ust = ust == null ? d.ust : ust;
        ok(yol() === u && d.on === s && d.cur === 1 && d.gorunur, t(s + ' açıldı, seçili ve görünür ' + JSON.stringify([yol(), d.on, d.gorunur]))); ok(d.h1 === P.ad && d.baslik === (s === 'Bilgiler' ? '' : s + ' · ') + P.ad + ' · ' + P.son, t(s + ' aynı başlık: ' + d.baslik));
        ok(d.satir === P.ana && d.satirGorunur, t(s + ' menüde ' + P.ad + ' seçili ' + d.satir)); ok(Math.abs(d.ust - ust) <= 1, t(s + ' şerit aynı yükseklikte ' + d.ust + '/' + ust)); ok(d.tasma <= 1, t(s + ' taşma yok')); ok(d.boy >= (TEL ? 44 : 36), t(s + ' dokunma boyu'));
        ok(await p.locator('#icerik .pnl-card:visible').count() > 0, t(s + ' içeriği görünüyor')); if (G) await p.screenshot({ path: path.join(G, `114-${k}-${m}-${u.replace(/\W/g, '-')}.png`) });
      }
    }),
    () => akis(m, 'kaydetme', async ({ p, P, t, git, bas }) => {
      for (const [s, u] of P.sekme) {
        await git(u); const d = p.locator('.kb-kaydet [data-kaydet]:visible').first(); if (!await d.count()) { ok(/Özel Günler|Menü|Salon Alanları|Üyelik|Yayın/.test(s), t(s + ' kaydet düğmesi yalnız listede yok')); continue; }
        const cubuk = p.locator('.kb-kaydet').first(), [tip, v] = P.degis[s] || [], id = tip === 'yaz' && v[0], e = id ? p.locator(`[data-form] [data-alan-id="${id}"]`).first() : p.locator(v).first(), yeni = id && v[1];
        if (id) await e.fill(yeni); else { await e.scrollIntoViewIfNeeded(); await bas(e); await p.waitForTimeout(250); if (tip === 'satir') { const w = p.locator('[role=dialog]:visible'); await w.locator('input[type=text]:visible, textarea:visible').first().fill('Yeni alt metin'); await bas(w.locator('button', { hasText: /^\s*Kaydet/ }).last()); } if (tip === 'sec') await bas(p.locator('.kb-secim-menu.open [data-deger]:not(.is-sec):not(.is-on)').first()); await p.waitForTimeout(250); }
        ok(/Kaydedilmemiş/.test(await cubuk.innerText()), t(s + ' değişince kaydedilmemiş yazıyor')); await bas(d); await p.waitForTimeout(500); ok(!/Kaydedilmemiş/.test(await cubuk.innerText()), t(s + ' kaydedildi'));
        if (m === 'fit' && /^salon/.test(u) && id) { await p.reload(); await p.waitForTimeout(300); ok(await p.locator(`[data-form] [data-alan-id="${id}"]`).first().inputValue() === yeni, t(s + ' yenilenince duruyor')); }
      }
    }),
    () => akis(m, 'uyarı', async ({ p, P, t, git, sekme, bas, hal, yol }) => {
      await git(P.sekme[0][1]); const alan = () => p.locator(`[data-form] [data-alan-id="${P.kirli}"]`).first(), ilk = await alan().inputValue(); await alan().fill('Denenen metin'); const l = p.locator('.sk-serit a', { hasText: new RegExp('^' + P.sekme[2][0] + '$') });
      await p.evaluate(() => scrollTo(0, 0)); await bas(l); await p.waitForTimeout(350); ok(yol() === P.sekme[0][1] && await p.getByText('Sayfada Kal').first().isVisible(), t('kaydedilmemiş değişiklikte sekme önce soruyor')); await bas(p.getByText('Sayfada Kal').first()); await p.waitForTimeout(300); ok(await alan().inputValue() === 'Denenen metin' && (await hal()).on === 'Bilgiler', t('Sayfada Kal: yazılan duruyor'));
      await bas(l); await p.waitForTimeout(350); await bas(p.getByText('Kaydetmeden Çık').first()); await p.waitForURL('**/' + P.sekme[2][1]); await p.waitForTimeout(250); ok((await hal()).on === P.sekme[2][0], t('Kaydetmeden Çık: sekme açıldı')); await sekme('Bilgiler'); ok(await alan().inputValue() === ilk, t('kaydedilmeyen değişiklik yazılmadı'));
      await alan().fill('Kaydedilen metin'); await p.evaluate(() => scrollTo(0, 0)); await bas(l); await p.waitForTimeout(350); await bas(p.getByText(/Kaydet ve Çık$/).first()); await p.waitForURL('**/' + P.sekme[2][1]); await p.waitForTimeout(250); ok((await hal()).on === P.sekme[2][0], t('Kaydet ve Çık: kaydedip sekmeyi açtı'));
    }),
    () => akis(m, 'alt sayfa', async ({ p, P, t, git, sekme, bas, hal }) => {
      await git(P.sekme[0][1]);
      for (const [s, don] of P.alt) {
        await sekme(s); await bas(p.locator('tr[data-satir]:visible .row-acts a[href*="html"]').first()); await p.waitForTimeout(500); const d = await hal(); ok(d.satir === P.ana && !d.serit, t(s + ' alt sayfasında menü satırı seçili ' + d.satir));
        await bas(p.locator('.pnl-page-head a', { hasText: don }).first()); await p.waitForTimeout(500); ok((await hal()).on === s, t(s + ' alt sayfasından aynı sekmeye dönüyor'));
        await p.goBack(); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(400); ok((await hal()).on === s, t(s + ' tarayıcının geri düğmesi'));
      }
      await git(P.dis); ok((await hal()).satir.startsWith('talep.') && !(await hal()).serit, t('sekme olmayan sayfada şerit yok'));
    }),
    () => akis(m, 'yer', async ({ p, P, t, git, hal, sekme }) => {
      await git(P.sekme[0][1]); await p.evaluate(() => scrollTo(0, 70)); await p.waitForTimeout(100); await sekme('Adres ve İletişim'); ok(Math.abs((await hal()).y - 70) <= 2, t('sekme değişince sayfa yerinde kalıyor ' + (await hal()).y)); ok(await p.evaluate(() => !document.documentElement.style.minHeight && !sessionStorage.getItem('dadaIsletmeSekme')), t('ayrılan yükseklik bırakıldı'));
      await git(P.sekme[P.sekme.length - 1][1] + '?x=1#bolum'); let d = await hal(); ok(d.on === 'Yayın Durumu' && d.gorunur, t('eski bağlantı sorgu ve çapayla doğru sekmede'));
      if (TEL) { const x = await p.evaluate(() => { const n = document.querySelector('.sk-serit'); return [n.scrollLeft, n.scrollWidth > n.clientWidth, n.parentNode.className]; }); ok(x[0] > 0 && x[1] && /is-sol/.test(x[2]), t('telefonda şerit yatay kayıyor')); }
      else { ok(await p.evaluate(() => { const n = document.querySelector('.sk-serit'); return n.scrollWidth <= n.clientWidth; }), t('geniş ekranda bütün sekmeler görünür')); await p.setViewportSize({ width: 1100, height: 800 }); await git(P.sekme[0][1]); const o = p.locator('.sk-ok[data-yon="1"]'); await p.waitForTimeout(150); if (await p.evaluate(() => { const n = document.querySelector('.sk-serit'); return n.scrollWidth > n.clientWidth + 4; })) { ok(await o.isVisible(), t('sığmayan ekranda ok çıkıyor')); await o.click(); await p.waitForTimeout(700); ok(await p.evaluate(() => document.querySelector('.sk-serit').scrollLeft > 20), t('ok şeridi kaydırıyor')); } }
    }),
    () => akis(m, 'menü', async ({ p, P, t, git, bas, hal }) => {
      await git('genel-bakis/index.html'); const M = await p.evaluate(() => { const r = [[...document.querySelectorAll('.sa-mnav > .sa-mlink .ml-ad')].map(x => x.textContent)]; document.querySelectorAll('.sa-mgrp').forEach(g => r.push([g.querySelector('.sa-msec').textContent.trim(), ...[...g.querySelectorAll('.ml-ad')].map(x => x.textContent)])); return r; });
      const B = MENU[m], es = JSON.stringify(M) === JSON.stringify(B); ok(es, t('menü kendi düzeninde ' + (es ? '' : JSON.stringify(M))));
      const H = await p.$$eval('.sa-mgrp .sa-mlink', l => l.map(a => [a.getAttribute('href'), a.dataset.sayfa, a.querySelector('.ml-ad').textContent])), bas0 = await p.evaluate(() => location.href);
      for (const [u, s, ad2] of H.filter(x => !/^(destek|kimlik|isletme)/.test(x[1]))) { await p.goto(new URL(u, bas0).href); await p.waitForTimeout(80); const d = await hal(); ok(d.satir === s && d.h1 === ad2 && d.tasma <= 1, t(ad2 + ' satırı kendi sayfasında seçili, başlık aynı ' + d.h1)); }
      await git('genel-bakis/index.html'); if (TEL) { await bas(p.locator('.pnl-search')); await p.waitForTimeout(200); } const ara = p.locator('#pnlAra'); await ara.fill(P.sekme[2][0].slice(0, 6).toLocaleLowerCase('tr')); await p.waitForTimeout(200); const r = p.locator('#araSonuc a', { hasText: P.sekme[2][0] }).first(); ok(new RegExp(P.ad).test(await r.innerText()), t('arama kutusu sekmeyi buluyor')); await bas(r); await p.waitForTimeout(500); ok((await hal()).on === P.sekme[2][0], t('aramadan sekme açılıyor'));
      ok(await p.locator('[data-arama-sekme] .sa-mlink:visible').count() === 0, t('sekmeler menüde ayrıca görünmüyor'));
    })
  ];
  if (true) { const S = [...isler('gourmet'), ...isler('fit')]; await Promise.all([0, 1, 2, 3].map(async () => { while (S.length) await S.shift()(); })); }
  await akis('fit', 'şube', async ({ p, P, t, git, hal, bas, sekme }) => { await p.goto(KOK + P.kok + 'salon/konum.html'); await p.evaluate(() => localStorage.setItem('dp_sube', 'tumu')); for (const [s, u] of P.sekme) { await git(u); const d = await hal(); ok(d.on === s && d.gorunur && d.tasma <= 1, t('Tüm şubeler seçiliyken ' + s + ' sekmesi duruyor')); } await git('salon/konum.html'); await bas(p.locator('[data-sube-ac="atasehir"]')); await p.waitForTimeout(600); await sekme('Çalışma Saatleri'); ok(/Ataşehir/.test(await p.locator('.ph-sub').innerText()), t('seçilen şube öbür sekmede de geçerli')); });
  ok(!h.length, 'sayfa ve konsol hatası yok ' + [...new Set(h)].slice(0, 3).join(' | ')); await b.close(); return L;
};
(async () => { const K = process.env.YALNIZ ? [process.env.YALNIZ] : ['1440', '390', 'iphone'], R = []; /* en çok iki tarayıcı */ await Promise.all([0, 1].map(async () => { while (K.length) R.push(...await kos(K.shift())); })); const k = R.filter(x => x.startsWith('KALDI')); if (k.length) console.log(k.join('\n')); console.log('geçti', R.length - k.length, 'kaldı', k.length); process.exit(k.length ? 1 : 0); })();
