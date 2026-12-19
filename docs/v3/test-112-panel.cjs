// Madde 112 · reklam veren paneli iskeleti, dört marka · node docs/v3/test-112-panel.cjs [1440|390|iphone] · GORUNTU=klasör ekran görüntüsü yazar
const pw = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright'), fs = require('fs'), path = require('path');
const B = path.resolve(__dirname, '../..') + '/', K = require(B + 'ortak-v3/reklamveren/kabuk.cjs'), o = process.argv[2] || '1440', GR = process.env.GORUNTU;
const MENU = K.MENU.flatMap(g => g.tek ? [g.tek] : g.satir), EK = ['hesap/bildirimler.html', 'geri-bildirim/yeni.html', 'hesap/giris.html', 'hesap/sifremi-unuttum.html', 'hesap/cikis.html'];
const oku = f => { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); return w; };
let gec = 0; const kal = [], T = (a, x, n) => { x ? gec++ : kal.push(a + (n !== undefined ? ' → ' + JSON.stringify(n).slice(0, 400) : '')); };

/* ---------- veri: her hesap yalnız kendini bilir; sayılar yönetim listesiyle aynı ---------- */
const VERI = {};
for (const m of Object.values(K.MARKA)) {
  const D = B + m.panel + '/veri/marka/', V = VERI[m.id] = fs.readdirSync(D).map(f => oku(D + f).RV_VERI), adlar = V.map(v => v.ad);
  T(m.id + ' varsayılan hesap var', V.some(v => v.id === m.varsayilan && v.kampanyalar.length));
  T(m.id + ' kampanyasız hesap', m.id === 'fit' || m.id === 'gourmet' || V.some(v => !v.kampanyalar.length));
  const siz = [], soz = [];
  for (const v of V) {
    const s = JSON.stringify(Object.assign({}, v, { raporlar: 0 })).replace(/https?:[^"]*/g, ""), t = ' ' + s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ';
    for (const a of adlar) { const k = ' ' + a.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' '; if (a !== v.ad && !(' ' + v.ad.toLocaleLowerCase('tr') + ' ').includes(k) && t.includes(k)) siz.push(v.id + ' içinde ' + a); }
    const g = [...v.kampanyalar.flatMap(x => [x.ad, x.yer, x.kod, x.cihaz, ...x.alanlar.flatMap(a => [a.ad, a.olcu, a.konum])]), ...v.gorseller.flatMap(x => [x.ad, x.yer, x.olcu, x.durum])].join(' | '), b = g.match(/\(demo\)|\bDEMO\b|demo marka|komisyon|iç not|kreatif|native|creative|popover|pop-up|leaderboard/i); if (b) soz.push(v.id + ': ' + b[0]);
    for (const g2 of v.gorseller) if (g2.kampanya && !v.kampanyalar.some(x => x.id === g2.kampanya)) siz.push(v.id + ' görseli yabancı kampanyada');
  }
  T(m.id + ' başka markanın adı verilerde yok', !siz.length, siz); T(m.id + ' iç sözcük yok', !soz.length, soz);
  const idler = V.flatMap(v => v.kampanyalar.map(x => x.id)), gi = V.flatMap(v => v.gorseller.map(x => x.id)); T(m.id + ' her kayıt tek hesapta', new Set(idler).size === idler.length && new Set(gi).size === gi.length);
  /* rapor ölçümü olmayan kampanyada sayı yönetim kampanya listesindekidir */
  const s = fs.readFileSync(B + m.admin + '/moduller/site/reklam.html', 'utf8'), fark = []; let n = 0;
  for (const v of V) for (const x of v.kampanyalar) { const r = s.split('<tr ').find(q => q.includes('?id=' + x.id + '"')); if (!r || x.g == null || x.olcum) continue; n++; if (!r.split('</tr>')[0].includes(String(x.g).replace(/\B(?=(\d{3})+$)/g, '.'))) fark.push(x.id + ' ' + x.g); }
  T(m.id + ' gösterim yönetimle aynı (' + n + ')', !fark.length, fark); T(m.id + ' ölçülen kampanya var', V.some(v => v.kampanyalar.some(x => x.olcum && x.g > 0)));
}

(async () => {
  const wk = o === 'iphone', b = await (wk ? pw.webkit : pw.chromium).launch();
  await Promise.all(Object.values(K.MARKA).map(async M => {
    const m = M.id, V = VERI[m], ben = V.find(v => v.id === M.varsayilan), bos = V.find(v => !v.kampanyalar.length) || V.find(v => !v.gorseller.length), baska = V.find(v => v.id !== ben.id && v.kampanyalar.length && v.gorseller.length);
    const c = await b.newContext(wk ? pw.devices['iPhone 15'] : { viewport: { width: +o, height: 900 } }), p = await c.newPage(), er = []; p.setDefaultTimeout(6000);
    p.on('pageerror', e => er.push(p.url().slice(-60) + ' ' + e.message)); p.on('requestfailed', r => { if (/^file:/.test(r.url())) er.push('dosya yok ' + r.url().slice(-80)); });
    p.on('console', e => { if (e.type() === 'error' && !/fontawesome-6|ERR_(NAME|INTERNET|CONNECTION|TIMED|ABORTED)|unsplash|https?:/.test(e.text() + (e.location().url || ''))) er.push(e.text().slice(0, 300)); });
    const bek = n => p.waitForTimeout(n || 200), govde = () => p.evaluate(() => document.querySelector('#icerik').innerText), U = y => 'file://' + B + M.panel + '/' + y; let adim = ''; const bag = new Set();
    const denetle = async ad => {
      const r = await p.evaluate(tel => {
        const boy = x => { const a = getComputedStyle(x, '::after'); return Math.max(x.getBoundingClientRect().height, a.content !== 'none' && a.position === 'absolute' ? parseFloat(a.height) || 0 : 0); }, g = x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden', L = [...document.querySelectorAll('a[href]')];
        return { tas: document.documentElement.scrollWidth - innerWidth, bag: L.map(a => a.href).filter(h => /^file:/.test(h)), bosH: L.filter(a => /^(#|)$/.test(a.getAttribute('href'))).length, img: [...document.images].filter(i => i.complete && !i.naturalWidth && /^file:/.test(i.currentSrc || i.src)).map(i => i.src.slice(-60)),
          kucuk: tel ? [...document.querySelectorAll('#icerik .btn, #icerik .chip, #icerik .kb-secim-btn, #icerik .finput, #icerik .act-row, #icerik .kb-bag, .pnl-top button')].filter(g).filter(x => !x.closest('[inert],.rk-sahne') && boy(x) < 43.5 && !(x.matches('.kb-bag') && x.closest('p'))).map(x => x.className + ' ' + Math.round(boy(x)) + ' ' + x.textContent.trim().slice(0, 20)) : [],
          h1: document.querySelectorAll('h1').length, yer: /undefined|null|NaN|\[object/.test(document.querySelector('#icerik').innerText) };
      }, o !== '1440');
      T(`${m} ${ad} taşma`, r.tas <= 1, r.tas); T(`${m} ${ad} başlık`, r.h1 >= 1); T(`${m} ${ad} boş bağlantı ve ham değer yok`, !r.bosH && !r.yer, [r.bosH, r.yer]); T(`${m} ${ad} görseller`, !r.img.length, r.img); T(`${m} ${ad} dokunma`, !r.kucuk.length, r.kucuk); r.bag.forEach(x => bag.add(x));
      if (GR) await p.screenshot({ path: path.join(GR, `p-${m}-${ad.replace(/[^\w]+/g, '-')}-${o}.png`), fullPage: true });
    };
    const git = async (y, ad) => { adim = y; await p.goto(U(y)); await bek(260); await denetle(ad || y.split('?')[0].replace('.html', '')); };
    const menuAc = async () => { if (o !== '1440') { await p.locator('#pnlBurger').click(); await bek(350); } };
    try {
      /* giriş: önizleme hesabı seçilir */
      adim = 'giriş'; await p.goto(U('index.html')); await p.waitForURL(/hesap\/giris\.html/); await bek(250); await denetle('giris');
      T(m + ' girişte varsayılan hesap', (await p.locator('[data-rv="hesap"] .ks-deger').innerText()) === ben.ad);
      await p.locator('#rvGSifre').fill(''); await bek(); const dg = p.locator('[data-dogrula="#rvGiris"]'); await dg.click({ force: true }); await bek(); T(m + ' şifresiz girilmez', /giris\.html/.test(p.url()) && (await dg.getAttribute('aria-disabled') === 'true' || await p.locator('.frow.has-error').count() === 1));
      await p.locator('#rvGSifre').fill('Onizleme2026'); await p.locator('[data-rv="hesap"] .kb-secim-btn').click(); await p.locator(`[data-rv="hesap"] .kb-secim-menu [data-deger="${baska.id}"], .kb-secim-menu.open [data-deger="${baska.id}"]`).first().click(); await bek(); T(m + ' seçim e-postayı değiştirir', (await p.locator('#rvGEposta').inputValue()) === baska.temsilciler[0].eposta);
      await p.locator('[data-dogrula="#rvGiris"]').click(); await p.waitForURL(/genel-bakis/); await bek(); T(m + ' seçilen hesap açılır', await p.evaluate(() => RV.ben.id) === baska.id && (await govde()).includes(baska.ad));
      await git('genel-bakis/index.html?marka=' + ben.id, 'genel'); T(m + ' adresten hesap seçilir', await p.evaluate(() => RV.ben.id) === ben.id);
      /* menüdeki her sayfa tıklanarak */
      for (const s of MENU) { adim = 'menü ' + s[1]; await menuAc(); await p.locator(`.sa-mlink[data-sayfa="${s[0]}"]`).click(); await p.waitForURL(x => x.href.split('?')[0].endsWith('/' + s[3])); await bek(300); await denetle(s[0]); T(`${m} ${s[1]} menüde işaretli`, await p.locator(`.sa-mlink[data-sayfa="${s[0]}"].active, .sa-mlink[data-sayfa="${s[0]}"].is-on, .sa-mlink[data-sayfa="${s[0]}"][aria-current]`).count() === 1); }
      /* genel bakış sayıları */
      await git('genel-bakis/index.html', 'genel2'); const top = ben.kampanyalar.reduce((t, k) => t + (k.g || 0), 0), yay = ben.kampanyalar.filter(k => k.ds === 'yayinda').length, sayi = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
      T(m + ' genel bakış sayıları', JSON.stringify(await p.locator('.kpi-num').allInnerTexts().then(x => x.slice(0, 2))) === JSON.stringify([String(yay), sayi(top)]), await p.locator('.kpi-num').allInnerTexts()); T(m + ' son geri bildirim görünür', await p.locator('[data-rv="gb"] .act-row').count() >= 1);
      /* tek sayı: Genel Bakış = Kampanyalarım = kampanya ayrıntısı = Performansım toplamı */
      for (const v of V.filter(v => v.id === ben.id || (o === '1440' && v.kampanyalar.filter(k => k.olcum).length > 1)).slice(0, 3)) {
        const oku2 = x => +String(x).replace(/[^\d]/g, ''), N = ['', ...(v.id === ben.id ? v.kampanyalar.filter(k => k.olcum) : [])];
        await p.goto(U('genel-bakis/index.html?marka=' + v.id)); await bek(); const gb = (await p.locator('.kpi-num').allInnerTexts()).slice(1, 3).map(oku2); T(`${m} ${v.id} örnek veri işareti`, await p.locator('h1 .rv-ornek').isVisible());
        await p.goto(U('reklam/index.html')); await bek(300); const ka = await p.evaluate(() => [...document.querySelectorAll('#rvKampanya tr[data-satir]')].reduce((t, r) => [...r.querySelectorAll('td.rv-say')].slice(0, 2).map((x, i) => t[i] + (+x.textContent.replace(/[^\d]/g, ''))), [0, 0]));
        T(`${m} ${v.id} Genel Bakış = Kampanyalarım`, gb[0] > 0 && JSON.stringify(gb) === JSON.stringify(ka), [gb, ka]);
        for (const k of N) {
          await p.goto(U('rapor/performans.html' + (k ? '?kampanya=' + k.olcumId : ''))); await bek(400); const tum = p.locator('[data-rp-aralik="tum"]'); if (await tum.count()) T(`${m} ${v.id} Performansım Tüm süre ile açılır`, await tum.evaluate(x => x.classList.contains('is-on')));
          const pf = await p.evaluate(() => { const q = a => { const c = [...document.querySelectorAll('[data-rp-ozet] .kpi-card')].find(c => a.test(c.querySelector('.kpi-lbl').textContent.trim())); return c ? +c.querySelector('.kpi-num').textContent.replace(/[^\d]/g, '') : null; }; return [q(/^(Görünür g|G)österim$/), q(/^Tıklama$/)]; });
          if (!k) T(`${m} ${v.id} Genel Bakış = Performansım`, JSON.stringify(gb) === JSON.stringify(pf), [gb, pf]);
          else { await p.goto(U('reklam/kampanya.html?id=' + k.id)); await bek(300); const kd = (await p.locator('[data-rv="gidis"] dd').allInnerTexts()).slice(0, 2).map(oku2); T(`${m} ${k.id} kampanya ayrıntısı = Performansım`, JSON.stringify(kd) === JSON.stringify(pf), [kd, pf]); }
        }
      }
      /* kampanya → görsel → geri bildirim */
      await git('reklam/index.html'); T(m + ' kampanya satırları', await p.locator('#rvKampanya tr[data-satir]').count() === ben.kampanyalar.length); const kg = ben.kampanyalar.find(k => k.gorseller.length);
      await p.locator(`tr[data-satir="${kg.id}"] .rcp-name`).click(); await p.waitForURL(/kampanya\.html\?id=/); await bek(400); adim = 'kampanya'; await denetle('kampanya'); T(m + ' kampanya adı', (await p.evaluate(() => document.querySelector('h1').firstChild.textContent)).trim() === kg.ad); T(m + ' kampanya görseli çizildi', await p.locator('.rv-gk .rk-olcek > *').count() >= 1); T(m + ' kampanya geri bildirim adresi', (await p.locator('[data-rv="gbver"]').getAttribute('href')).includes('kampanya=' + encodeURIComponent(kg.id)));
      await p.locator('.rv-gk-ad a').first().click(); await p.waitForURL(/gorsel\.html\?id=/); await bek(400); adim = 'görsel'; await denetle('gorsel'); T(m + ' önizleme boyu', await p.evaluate(() => document.querySelector('.rk-olcek').offsetHeight > 60)); await p.locator('[data-cihaz="masaustu"]').click(); await bek(); T(m + ' masaüstü önizleme', await p.locator('.rk-olcek.is-masaustu').count() === 1);
      await p.locator('[data-rk-buyut]').click(); await bek(); T(m + ' gerçek ölçü penceresi', await p.locator('.rk-buyuk').isVisible()); await p.keyboard.press('Escape'); await p.locator('[data-rv="gbver"]').click(); await p.waitForURL(/yeni\.html\?kampanya=.*gorsel=/); await bek(); T(m + ' geri bildirim formu bağlı', (await govde()).includes(kg.ad));
      /* görsel süzgeci */
      await git('reklam/gorseller.html?marka=' + baska.id, 'gorseller-baska'); T(m + ' görsel sayısı', await p.locator('.rv-gk').count() === baska.gorseller.length); await p.locator('[data-rv="sekme"] .chip').nth(1).click(); const d1 = await p.locator('[data-rv="sekme"] .chip.is-on').getAttribute('data-d'); T(m + ' durum süzgeci', await p.locator('.rv-gk:visible').count() === baska.gorseller.filter(g => g.durum === d1).length);
      /* başka markanın kaydı */
      for (const y of [`reklam/kampanya.html?id=${baska.kampanyalar[0].id}`, `reklam/gorsel.html?id=${baska.gorseller[0].id}`, 'reklam/kampanya.html', 'rapor/rapor.html?rapor=' + ((V.find(v => v.id !== ben.id && v.raporlar.length) || { raporlar: ['yok-boyle'] }).raporlar[0])]) { await git(y + (y.includes('?') ? '&' : '?') + 'marka=' + ben.id, 'yabanci-' + y.split('?')[0]); const t = await govde(); T(`${m} kapalı ${y}`, t.includes('Bu kayıt hesabınıza ait değil') && !t.includes(baska.kampanyalar[0].ad)); }
      await p.goto(U('reklam/index.html?marka=olmayan-marka')); await bek(400); T(m + ' bilinmeyen hesap varsayılana döner', await p.evaluate(() => RV.ben && RV.ben.id) === ben.id); er.splice(0, er.length, ...er.filter(x => !/olmayan-marka|ERR_FILE_NOT_FOUND/i.test(x)));
      /* boş hesap */
      if (bos) { for (const y of ['genel-bakis/index.html', 'reklam/index.html', 'reklam/gorseller.html', 'rapor/performans.html', 'rapor/index.html', 'geri-bildirim/index.html', 'hesap/kunye.html', 'hesap/bildirimler.html']) await git(y + '?marka=' + bos.id, 'bos-' + y.replace('.html', '')); await git('reklam/gorseller.html?marka=' + bos.id, 'bos-g'); T(m + ' boş görsel durumu', (await govde()).includes(bos.gorseller.length ? bos.gorseller[0].ad : 'Henüz reklam görseliniz yok')); await git('reklam/index.html', 'bos-k'); T(m + ' boş kampanya durumu', (await govde()).includes(bos.kampanyalar.length ? bos.kampanyalar[0].ad : 'Henüz kampanyanız yok')); }
      /* bildirimler */
      await git('hesap/bildirimler.html?marka=' + ben.id, 'bildirimler'); T(m + ' okunmamış bildirim', await p.locator('.rv-yeni').count() > 0 && await p.locator('.pb-dot').isVisible()); await p.locator('[data-rv="okudum"]').click(); await bek(); T(m + ' hepsi okundu', await p.locator('.rv-yeni').count() === 0 && !await p.locator('.pb-dot').isVisible() && await p.locator('[data-rv="okudum"]').isDisabled() && await p.locator('[data-rv-say="gb"]').evaluate(x => x.hidden)); await p.reload(); await bek(); T(m + ' okundu kalıcı', await p.locator('.rv-yeni').count() === 0);
      await p.locator('[data-acilir="bildirimMenu"]').click(); await bek(); T(m + ' zil listesi', await p.locator('#bildirimMenu .kb-bld').first().isVisible()); await p.locator('#bildirimMenu .kb-bld').first().click(); await bek(300); T(m + ' zilden sayfaya', !/bildirimler\.html/.test(p.url()));
      /* arama */
      if (o === '1440') { await p.locator('#pnlAra').fill(kg.ad.slice(0, 6)); await bek(); await p.locator('#araSonuc a', { hasText: kg.ad }).first().click(); await bek(300); T(m + ' arama sonucu', /(kampanya|gorsel|rapor)\.html/.test(p.url()), p.url()); }
      /* hesap ayarları */
      await git('hesap/profil.html', 'profil'); await p.locator('#rvS2').fill('kisa'); await p.locator('[data-kaydet]').click(); await bek(); T(m + ' şifre denetimi', await p.locator('.frow.has-error').count() === 1); await p.locator('#rvS1').fill('Eski1234'); await p.locator('#rvS2').fill('Yeni12345'); await p.locator('#rvS3').fill('Yeni12345'); await p.locator('#rvAd').fill('Deneme Temsilci'); await p.locator('.toggle').first().click(); await p.locator('[data-kaydet]').click(); await bek(); T(m + ' üst barda yeni ad', (await p.locator('#pmName').evaluate(x => x.textContent)) === 'Deneme Temsilci'); await p.reload(); await bek(300); T(m + ' ayarlar kalıcı', (await p.locator('#rvAd').inputValue()) === 'Deneme Temsilci' && !await p.locator('[data-alan-id="b-yanit"]').isChecked() && !(await p.evaluate(() => JSON.stringify(localStorage))).includes('Yeni12345'));
      /* künye, temsilci → geri bildirim formu */
      for (const x of ['kunye', 'temsilciler']) { await git(`hesap/${x}.html`); await p.locator('.ph-actions .btn-acc').click(); await p.waitForURL(/yeni\.html\?konu=/); await bek(300); T(`${m} ${x} değişiklik isteği`, !!(await p.locator('#gbKonu').inputValue()), await p.locator('#gbKonu').inputValue()); }
      /* çıkış, şifremi unuttum */
      await git('genel-bakis/index.html', 'genel3'); await menuAc(); await p.locator('.sa-menu-foot [data-cikis]').click(); await bek(300); const on = p.locator('.sa-modal-ov.open .btn:visible, .kb-pencere.open .btn:visible').last(); if (!/cikis\.html/.test(p.url())) await on.click(); await p.waitForURL(/cikis\.html/); await bek(); await denetle('cikis'); await p.locator('.btn-acc').click(); await p.waitForURL(/giris\.html/); await p.locator('a', { hasText: 'Şifremi unuttum' }).click(); await p.waitForURL(/sifremi/); await bek(); await denetle('sifre'); await p.locator('[data-dogrula]').click(); await p.waitForURL(/gonderildi/); await bek(); T(m + ' bağlantı gönderildi', (await govde()).includes('Bağlantı gönderildi') && !(await govde()).includes('mi unuttunuz')); await denetle('sifre-gonderildi');
      const kirik = [...bag].map(x => decodeURIComponent(x.split(/[?#]/)[0].replace('file://', ''))).filter((x, i, a) => a.indexOf(x) === i && !fs.existsSync(x)); T(m + ' kırık bağlantı yok (' + bag.size + ')', bag.size > 20 && !kirik.length, kirik);
    } catch (e) { kal.push(`${m} [${adim}] ! ` + e.message.split('\n').slice(0, 4).join(' ')); if (GR) await p.screenshot({ path: path.join(GR, `hata-${m}-${o}.png`) }).catch(() => {}); }
    T(m + ' konsol hatası yok', !er.length, [...new Set(er)].slice(0, 5)); await c.close();
  }));
  console.log(o, 'geçti', gec, 'kaldı', kal.length); kal.forEach(x => console.log('  KALDI', x)); await b.close(); process.exit(kal.length ? 1 : 0);
})();
