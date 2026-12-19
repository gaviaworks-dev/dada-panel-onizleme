// Diet yönetim paneli · uçtan uca test (tek dosya, dış bağımlılık yalnız Playwright)
// node docs/v3/test-diet-admin-v3.cjs [yol parçası] [--ortam=1440,390,iphone] [--isci=4] [--json=dosya]
// Her sayfa: betik hatası, yatay taşma (bütün sekmeler), kırık görsel, ölü bağlantı, çift bildirim.
// Her liste: arama, sekme sayısı, bütün süzgeç seçenekleri, sayaç kartı, çöpe taşı + geri al, toplu çöp + geri al.
// Her form: açılışta temiz, her zorunlu yazı alanı kaydı durdurur, kaydedilir, çöpe taşı onay ister ve listeye döner.
// Reklam (moduller/site/reklam*.html) ve cekirdek/raporlar başka testlerde.
const { chromium, webkit, devices } = require('/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL, fileURLToPath } = require('url');
const K = path.resolve(__dirname, '../../diet-admin-v3') + '/';
const A = process.argv.slice(2), opt = (k, d) => (A.find(x => x.startsWith('--' + k + '=')) || '').split('=')[1] || d;
const suz = A.find(x => x[0] !== '-') || '', ORT = opt('ortam', '1440,390,iphone').split(','), ISCI = +opt('isci', 4), JS = opt('json', '');
const ATLA = /^(moduller\/site\/reklam[^/]*\.html|cekirdek\/raporlar\/)/;
const gez = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(x => x.isDirectory() ? gez(d + x.name + '/') : x.name.endsWith('.html') ? [path.relative(K, d + x.name)] : []);
const F = gez(K).filter(f => !ATLA.test(f) && f.includes(suz));
// "?yeni=1" gibi sorgulu hedefler ayrı sayfa gibi denenir
const YENI = new Set(); F.forEach(f => { for (const m of fs.readFileSync(K + f, 'utf8').matchAll(/href="([^"#?:]+\.html)\?yeni=1"/g)) { const h = path.relative(K, path.resolve(path.dirname(K + f), m[1])); if (!ATLA.test(h) && h.includes(suz) && fs.existsSync(K + h)) YENI.add(h + '?yeni=1'); } });
const SAYFA = [...F, ...YENI], KIMLIK = {}; // dosyadaki id'ler (çapa hedefi)
const idler = f => KIMLIK[f] = KIMLIK[f] || new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const R = {}, NOT = {};

const bas = () => { window.__t = []; const iz = () => new MutationObserver(M => M.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('sa-toast')) setTimeout(() => window.__t.push((n.textContent || '').trim()), 0); }))).observe(document.documentElement, { subtree: true, childList: true }); document.documentElement ? iz() : document.addEventListener('readystatechange', iz, { once: true }); };

async function calistir(ort) {
  const T = R[ort] = {}, B = (NOT[ort] = {});
  const b = await (ort === 'iphone' ? webkit : chromium).launch(), GEN = ort === '1440' ? 1440 : 390, sira = [...SAYFA];
  const ctxOpt = ort === 'iphone' ? { ...devices['iPhone 15'] } : { viewport: { width: GEN, height: 900 }, hasTouch: GEN < 800, isMobile: GEN < 800 };
  const isci = async () => {
    while (sira.length) {
      const y = sira.shift(), [f, q] = y.split('?'), ctx = await b.newContext(ctxOpt), p = await ctx.newPage(); p.setDefaultTimeout(5000); await p.addInitScript(bas);
      const er = [], eksik = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load|Not allowed to load/.test(m.text())) er.push('konsol: ' + m.text()); });
      p.on('requestfailed', r => { if (r.url().startsWith('file:') && r.resourceType() !== 'document') eksik.push(path.basename(r.url())); }); p.on('dialog', d => d.accept());
      const say = (ad, v, ek) => { const t = T[ad] = T[ad] || { g: 0, k: 0, y: [] }; if (v) t.g++; else { t.k++; t.y.push(y + (ek !== undefined && ek !== '' ? ' [' + String(ek).slice(0, 220) + ']' : '')); } };
      const dene = async (ad, fn) => { try { const r = await fn(); if (r === null) return; Array.isArray(r) ? say(ad, r[0], r[1]) : say(ad, !!r); } catch (e) { say(ad, false, e.message.split('\n')[0]); } };
      const not = (ad, m) => (B[ad] = B[ad] || []).push(y + ' · ' + m);
      const ac = async () => { await p.goto(pathToFileURL(K + f).href + (q ? '?' + q : '')); await p.waitForTimeout(350); };
      try { await ac(); await sayfa(p, f, dene, say, er, eksik); await listeler(p, dene, not, ac); await formlar(p, f, q, dene, not, ac); await bildirimler(p, dene, ac); await onaylar(p, dene, ac); await hesaplayicilar(p, f, dene, ac); }
      catch (e) { say('test yarıda kalmadı', false, e.message.split('\n')[0]); }
      say('sayfa: betik hatası yok', !er.length, [...new Set(er)].join(' ; ')); await ctx.close();
    }
  };
  await Promise.all(Array.from({ length: ISCI }, isci)); await b.close();
}

/* ---------- her sayfa ---------- */
async function sayfa(p, f, dene, say, er, eksik) {
  const tasma = () => p.evaluate(() => { const W = document.documentElement.clientWidth, k = n => { for (let e = n.parentElement; e && e !== document.body; e = e.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(e).overflowX)) return true; return false; }; const g = document.documentElement.scrollWidth - W; const m = document.querySelector('main') || document.body; const d = [...m.querySelectorAll('*')].filter(n => n.getClientRects().length && !n.closest('.pnl-menu,.sr-only') && n.getBoundingClientRect().right > W + 1 && !k(n)).map(n => n.tagName + '.' + n.className); const t = [...m.querySelectorAll('.ptable-wrap')].filter(n => n.getClientRects().length && n.scrollWidth > n.clientWidth + 1).map(n => 'tablo ' + (n.scrollWidth - n.clientWidth)); return [g > 0 ? 'gövde ' + g : '', ...d.slice(0, 2), ...t].filter(Boolean).join(' / '); });
  const sek = p.locator('.sa-form-tab[data-panel]'), n = await sek.count(); let sorun = await tasma();
  for (let i = 0; i < n; i++) if (await sek.nth(i).isVisible()) { await sek.nth(i).click(); await p.waitForTimeout(60); let s = await tasma(); if (s) { await p.waitForTimeout(600); s = await tasma(); } if (s) sorun += ' | sekme ' + i + ': ' + s; }
  say('sayfa: yatay taşma yok', !sorun, sorun);
  await dene('sayfa: kırık görsel yok', async () => {
    const u = await p.evaluate(() => { const o = new Set(), al = x => { if (x && !/^(data|blob|https?):/.test(x)) o.add(new URL(x, document.baseURI).href); }; document.querySelectorAll('img[src],source[src],video[poster]').forEach(i => { al(i.getAttribute('src')); al(i.getAttribute('poster')); }); document.querySelectorAll('[style*="url("]').forEach(e => { for (const m of e.getAttribute('style').matchAll(/url\(["']?([^"')]+)/g)) al(m[1]); }); document.querySelectorAll('[data-gorsel],[data-ornek-url],[data-kapak]').forEach(e => ['data-gorsel', 'data-ornek-url', 'data-kapak'].forEach(a => { const v = e.getAttribute(a); if (v && /\.(jpe?g|png|webp|svg|avif)$/i.test(v)) al(v); })); const bos = [...document.images].filter(i => i.getClientRects().length && i.complete && i.getAttribute('src') && !i.naturalWidth).map(i => i.src); return { o: [...o], bos, srcsiz: [...document.images].filter(i => i.getClientRects().length && !i.getAttribute('src')).length }; });
    const k = u.o.filter(x => x.startsWith('file:') && !fs.existsSync(fileURLToPath(x.split(/[?#]/)[0]))).concat(u.bos, eksik); return [!k.length && !u.srcsiz, [...new Set(k)].map(x => x.split('/').slice(-2).join('/')).slice(0, 4).join(', ') + (u.srcsiz ? ' kaynaksız ' + u.srcsiz : '')]; });
  await dene('sayfa: ölü bağlantı yok', async () => {
    const L = await p.evaluate(() => { const o = []; document.querySelectorAll('a[href],[data-href],[data-sonra-git],[data-git]').forEach(e => e.closest('[contenteditable],.kz-alan,template') || ['href', 'data-href', 'data-sonra-git', 'data-git'].forEach(a => { const v = e.getAttribute(a); if (v !== null && !(a === 'href' && e.tagName !== 'A')) o.push([v, (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30), a]); })); document.querySelectorAll('a:not([href])').forEach(e => { if (e.getClientRects().length && !e.hasAttribute('aria-disabled') && !e.hasAttribute('aria-current') && !/is-on|pasif/.test(e.className)) o.push(['(href yok)', e.textContent.trim().slice(0, 30), 'a']); }); return o; });
    const k = new Set(); for (const [v, ad] of L) { if (/^(mailto|tel|https?|blob|data):/.test(v)) continue; if (v === '' || v === '#' || /^javascript:/.test(v) || v === '(href yok)') { k.add(ad + '→' + (v || 'boş')); continue; } const u = new URL(v, p.url()), h = fileURLToPath(u.href.split(/[?#]/)[0]); if (!fs.existsSync(h)) { k.add(ad + '→' + v); continue; } const c = decodeURIComponent(u.hash.slice(1)); if (c && h.endsWith('.html') && !idler(h).has(c) && !(p.url().split(/[?#]/)[0] === pathToFileURL(h).href && await p.evaluate(c => !!document.getElementById(c) || !!document.querySelector('[data-panel="' + c + '"]'), c))) k.add(ad + '→' + v + ' (çapa yok)'); }
    return [!k.size, [...k].slice(0, 4).join(' ; ')]; });
}

/* ---------- listeler ---------- */
const bildirimSayisi = p => p.evaluate(() => window.__t.length), bildirimler_ = (p, n) => p.evaluate(n => window.__t.slice(n), n);
async function listeler(p, dene, not, ac) {
  const n = await p.locator('[data-liste]').count(); if (!n) return; await ac();
  for (let i = 0; i < n; i++) {
    const L = p.locator('[data-liste]').nth(i);
    // listenin bulunduğu sekmeleri dıştan içe aç
    await L.evaluate(l => { const P = []; for (let e = l.parentElement; e; e = e.parentElement) if (e.matches('.sa-form-panel')) P.unshift(e); P.forEach(x => { if (x.hidden) { const s = document.querySelector('.sa-form-tab[data-panel="' + x.id + '"]'); if (s) s.click(); } }); }); await p.waitForTimeout(80);
    if (!await L.isVisible()) continue;
    const ad = (await L.getAttribute('id')) || '#' + i, top = () => L.evaluate(l => [...l.querySelectorAll('tbody[data-satirlar] tr[data-satir]')].filter(r => r._kbGecti).length);
    const ilk = await top(); if (!ilk) { not('satırı olmayan liste', ad); continue; }
    const ara = L.locator('[data-liste-ara]').first();
    if (await ara.count()) await dene('liste: arama', async () => {
      if (!await ara.isVisible()) { const d = L.locator('.kb-arac-ara-btn').first(); if (await d.isVisible()) await d.click(); await p.waitForTimeout(250); }
      const H = await L.evaluate(l => { const r = [...l.querySelectorAll('tbody[data-satirlar] tr[data-satir]')].filter(x => x._kbGecti); const s = r[r.length - 1], a = ((s.querySelector('.rcp-name') || {}).textContent || s.dataset.baslik || (s.querySelector('.kb-kisa,td') || s).textContent).trim(); return { a: a.replace(/\s+/g, ' ').slice(0, 24).trim(), id: s.dataset.satir }; });
      const gorur = () => L.evaluate((l, id) => { const x = [...l.querySelectorAll('tr[data-satir]')].find(r => r.dataset.satir === id); return !!x && x._kbGecti; }, H.id);
      await ara.fill(H.a); await p.waitForTimeout(120); const a = await top(), v = await gorur(); await ara.fill(H.a.toLocaleUpperCase('tr')); await p.waitForTimeout(120); const bu = await gorur(); await ara.fill('zzqqxx'); await p.waitForTimeout(120); const s = await top(), bos = await L.evaluate(l => { const b = l.querySelector('.kb-bos-satir'), t = b && b.closest('table'); return !!b && !b.hidden && (b.getClientRects().length > 0 || !t.getClientRects().length); }); await ara.fill(''); await p.waitForTimeout(120); const son = await top();
      return [a >= 1 && a <= ilk && v && bu && s === 0 && bos && son === ilk, ad + ' "' + H.a + '" ' + [ilk, a, v, bu, s, bos, son]]; });
    if (await L.locator('.chip[data-sekme]').count()) await dene('liste: sekme sayısı = satır', async () => {
      const r = await L.evaluate(async l => { const bek = t => new Promise(r => setTimeout(r, t)), K = []; let T = 0; const S = [...l.querySelectorAll('.chip[data-sekme]')], bas = S.find(c => c.classList.contains('is-on')) || S[0]; for (const c of S) { c.click(); await bek(15); const g = [...l.querySelectorAll('tbody[data-satirlar] tr[data-satir]')].filter(x => x._kbGecti).length, e = c.querySelector('.ch-cnt'), tb = +(c.dataset.taban || 0), m = e ? +e.textContent.replace(/\./g, '') - tb : g; if (tb) T += tb; if (!c.classList.contains('is-on') || m !== g) K.push(c.dataset.sekme + ' yazan ' + m + ' satır ' + g); } bas.click(); await bek(15); return { K, T }; }).then(x => { if (x.T) not('sekme, örnek satırlarda olmayan kayıtları da sayıyor (data-taban)', ad); return x.K; });
      return [!r.length && await top() === ilk, ad + ' ' + r.join(', ')]; });
    const sz = await L.locator('.kb-secim[data-suz]').count();
    if (sz) {
      await dene('liste: bütün süzgeç seçenekleri', async () => { const r = await L.evaluate(async l => { const bek = t => new Promise(r => setTimeout(r, t)), K = []; let bos = 0, say = 0; const R = () => [...l.querySelectorAll('tbody[data-satirlar] tr[data-satir]')], o = R().filter(x => x._kbGecti); for (const s of l.querySelectorAll('.kb-secim[data-suz]')) { const k = s.dataset.suz; for (const d of [...s.querySelectorAll('button[data-deger]')].map(x => x.dataset.deger).filter(Boolean)) { l._kbGez(k, d); await bek(2); const g = R().filter(x => x._kbGecti), b = o.filter(x => ('|' + (x.dataset[k.replace(/-(\w)/g, (_, c) => c.toUpperCase())] || '') + '|').includes('|' + d + '|')); say++; if (!b.length) bos++; if (g.length !== b.length || g.some((x, i) => x !== b[i])) K.push(k + '=' + d + ' ' + g.length + '≠' + b.length); } l._kbGez(k, ''); await bek(2); } return { K, bos, say, son: R().filter(x => x._kbGecti).length === o.length }; }); if (r.bos) not('örnek satırda sonucu olmayan süzgeç seçeneği', ad + ' ' + r.bos + '/' + r.say); return [!r.K.length && r.son, ad + ' ' + r.K.slice(0, 3).join(', ') + (r.son ? '' : ' geri dönmedi')]; });
      await dene('liste: süzgeç elle seçilir, temizlenir', async () => {
        await p.keyboard.press('Escape'); const dg = L.locator('.kb-arac-filtre > button').first(); let sec;
        if (await dg.isVisible().catch(() => false)) { await dg.click(); await p.waitForTimeout(200); sec = L.locator('.kb-arac-filtre .kb-arac-grup label:visible, .kb-arac-filtre .kb-secenek:visible').filter({ has: p.locator('input:not([value=""])') }).first(); } else { await L.locator('.kb-secim[data-suz]:visible .kb-secim-btn').first().click(); await p.waitForTimeout(200); sec = p.locator('.kb-secim[data-suz] .pnl-menu.open button[data-deger]:not([data-deger=""]):visible').first(); }
        await sec.click(); await p.waitForTimeout(150); const u = p.locator('.kb-arac-filtre button:visible').filter({ hasText: /^Uygula/ }); if (await u.count()) await u.first().click(); await p.waitForTimeout(150);
        const e = await L.locator('.kb-arac-etk').count(), sec2 = await L.evaluate(l => [...l.querySelectorAll('.kb-secim[data-suz]')].some(s => s.dataset.deger)); await p.keyboard.press('Escape'); await p.mouse.move(2, 2); await p.waitForTimeout(80);
        const t = L.locator('.kb-arac-etiket [data-arac-temizle]:visible').first(); if (await t.count()) await t.click(); else await L.evaluate(l => l.querySelectorAll('.kb-secim[data-suz]').forEach(s => l._kbGez(s.dataset.suz, ''))); await p.waitForTimeout(150); return [sec2 && await top() === ilk, ad + ' etiket ' + e + ' seçili ' + sec2 + ' son ' + await top() + '/' + ilk]; });
    }
    if (await L.getAttribute('id')) { const kp = p.locator('[data-kpi-suz^="#' + ad + '|"]'), kn = await kp.count(); for (let j = 0; j < kn; j++) if (await kp.nth(j).isVisible()) await dene('liste: sayaç kartı süzer, geri alır', async () => { const k = kp.nth(j), h = await k.getAttribute('data-kpi-suz'), sy = (await k.locator('.kpi-num').innerText()).trim(), once = await top(); await k.click(); await p.waitForTimeout(150); const a = await k.getAttribute('aria-pressed'), g = await top(); await k.click(); await p.waitForTimeout(150); const s = await top(); if (/^[\d.]+$/.test(sy) && +sy.replace(/\./g, '') !== g) not('sayaç kartındaki sayı ≠ örnek satır', h + ' yazan ' + sy + ' satır ' + g); return [a === 'true' && s === once && await k.getAttribute('aria-pressed') === 'false', h + ' ' + [a, g, once, s]]; }); }
    const copVar = await L.locator('.chip[data-sekme="cop"]').count();
    const onayla = async () => { const o = p.locator('.sa-modal-ov.open [data-onay-evet]'); await o.waitFor({ state: 'visible' }); await o.click(); await p.waitForTimeout(120); };
    const sil = L.locator('tbody[data-satirlar] tr[data-satir]:not([hidden]) [data-sil]:not([disabled])').locator('visible=true').first();
    if (await sil.count()) await dene('liste: çöpe taşı + geri al, tek bildirim', async () => {
      const id = await sil.evaluate(x => x.closest('tr').dataset.satir), D = () => L.evaluate((l, id) => [...l.querySelectorAll('tr[data-satir]')].find(r => r.dataset.satir === id)?.dataset.durum, id), o = await D(), c0 = copVar ? await L.locator('.chip[data-sekme="cop"] .ch-cnt').first().textContent() : '';
      const b0 = await bildirimSayisi(p); await sil.click(); await onayla(); await p.waitForTimeout(150); const d = await D(), g = await top(), bl = await bildirimler_(p, b0), c1 = copVar ? await L.locator('.chip[data-sekme="cop"] .ch-cnt').first().textContent() : '';
      await p.locator('.sa-toast button').last().click(); await p.waitForTimeout(150); const s = await D(), bl2 = await bildirimler_(p, b0); return [d === 'cop' && g === ilk - 1 && s === o && await top() === ilk && bl.length === 1 && bl2.length <= 2 && copVar > 0 && +c1 === +c0 + 1, ad + ' ' + [o, d, g + '/' + ilk, s, 'çöp ' + c0 + '→' + c1, 'sekme ' + copVar, 'bildirim ' + bl.length + ' ' + bl.join(' + ')]]; });
    const tc = L.locator('[data-toplu="cop"]'), ku = L.locator('tbody[data-satirlar] tr[data-satir]:not([hidden]) .kb-onay-kutu:not([disabled])');
    if (await tc.count() && await ku.count() > 1) await dene('liste: toplu çöpe taşı + geri al, tek bildirim', async () => { await ku.nth(0).evaluate(x => x.click()); await ku.nth(1).evaluate(x => x.click()); await p.waitForTimeout(100); const b0 = await bildirimSayisi(p); await tc.first().click(); await onayla(); const a = await top(), bl = await bildirimler_(p, b0); await p.locator('.sa-toast button').last().click(); await p.waitForTimeout(120); return [a === ilk - 2 && await top() === ilk && bl.length === 1, ad + ' ' + [ilk, a, await top(), bl.join(' + ')]]; });
  }
}

/* ---------- formlar ---------- */
async function kodGir(p) { const k = p.locator('.kb-kod-ov.open .kb-kod-kutular input'); for (let i = 0, n = await k.count(); i < n; i++) await k.nth(i).fill(String(i + 1)); if (await k.count()) { await p.waitForTimeout(80); await p.locator('.kb-kod-ov.open [data-kod-evet]').click(); await p.waitForTimeout(250); } }
const kaydetiAc = p => p.evaluate(() => { const P = []; for (let e = document.querySelector('.kb-kaydet .btn-acc[data-kaydet]'); e; e = e.parentElement) if (e.matches('.sa-form-panel')) P.unshift(e); P.forEach(x => { if (x.hidden) document.querySelector('.sa-form-tab[data-panel="' + x.id + '"]')?.click(); }); });
async function formlar(p, f, q, dene, not, ac) {
  if (!await p.locator('.kb-kaydet [data-kaydet]').count()) return; await ac(); const yeni = !!q || /-yeni\.html$/.test(f) || await p.evaluate(() => /^Yeni /.test((document.querySelector('h1')?.innerText || '').trim()) && !!document.querySelector('.kb-kaydet .btn-acc[data-kaydet].is-pasif')), kd = () => p.locator('.kb-kaydet .btn-acc[data-kaydet]').first();
  const C = await p.locator('.kb-kaydet').count(), kirli = () => p.locator('.kb-kaydet.is-kirli').count();
  if (!await kd().count()) { not('ana kaydet düğmesi yok', ''); return; }
  await dene('form: açılışta temiz', async () => !(await kirli()));
  await dene('form: ana düğme adı', async () => { const t = (await kd().innerText()).replace(/\s+/g, ' ').trim(); if (!/^(Güncelle|Kaydet)$/.test(t)) not('ana düğme adı', t); return null; });
  // zorunlu alanların tamamı; yazı alanları tek tek boşaltılır
  const Z = await p.evaluate(() => { const c = document.querySelector('.kb-kaydet .btn-acc[data-kaydet]').closest('.kb-kaydet'), F = document.getElementById(c.getAttribute('data-form-icin')) || document.querySelector('[data-form]'); let i = 0; return [...F.querySelectorAll('[data-zorunlu]')].filter(e => { const g = e.closest('[hidden]'); return !(g && !g.classList.contains('sa-form-panel')) && !e.closest('template'); }).map(e => { e.setAttribute('data-tz', i); return { i: i++, yazi: e.matches('input:not([type=checkbox]):not([type=hidden]):not([type=file]),textarea') && !e.readOnly && !e.disabled, ad: e.getAttribute('data-alan-id') || e.id || e.className }; }); });
  if (!Z.length) not('zorunlu alanı olmayan form', '');
  if (yeni && Z.length) await dene('form: yeni kayıt boşken kaydedilmez', async () => { const b0 = await bildirimSayisi(p); await kd().click({ force: true }); await p.waitForTimeout(300); const bl = await bildirimler_(p, b0), h = await p.locator('.has-error').count(); return [h > 0 && bl.length === 1 && !/kaydedildi/i.test(bl[0]), [h, bl.join(' + ')]]; });
  if (Z.some(z => z.yazi)) await dene('form: her zorunlu yazı alanı kaydı durdurur', async () => {
    const K = []; for (const z of Z.filter(z => z.yazi)) { const s = p.locator('[data-tz="' + z.i + '"]'), o = await s.inputValue(); await s.evaluate(e => { const P = []; for (let x = e.parentElement; x; x = x.parentElement) if (x.matches('.sa-form-panel')) P.unshift(x); P.forEach(x => { if (x.hidden) document.querySelector('.sa-form-tab[data-panel="' + x.id + '"]')?.click(); }); const b = e.closest('.kb-blok.is-kapali'); if (b) b.querySelector('[data-blok-katla]')?.click(); });
      const yz = (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }; await s.evaluate(yz, ''); await p.waitForTimeout(80); const b0 = await bildirimSayisi(p); await kd().evaluate(e => e.click()); await p.waitForTimeout(120); const bl = await bildirimler_(p, b0), h = await s.evaluate(e => !!e.closest('.has-error')); if (!h || bl.length !== 1 || /kaydedildi/i.test(bl[0])) K.push(z.ad + ' işaret ' + h + ' bildirim ' + bl.join(' + ')); await s.evaluate(yz, o); await p.waitForTimeout(80); if (o && await s.evaluate(e => !!e.closest('.has-error'))) K.push(z.ad + ' dolunca uyarı kalıyor'); }
    return [!K.length, K.slice(0, 3).join(' ; ')]; });
  if (yeni) return;
  await ac(); await kaydetiAc(p);
  await dene('form: değişiklik görülür, kaydedilir, tek bildirim', async () => {
    const y = await p.evaluate(() => { const c = document.querySelector('.kb-kaydet .btn-acc[data-kaydet]').closest('.kb-kaydet'), F = document.getElementById(c.getAttribute('data-form-icin')) || document.querySelector('[data-form]'); const e = [...F.querySelectorAll('input[type=text],input:not([type]),textarea')].find(x => x.getClientRects().length && !x.readOnly && !x.disabled && !x.closest('[data-liste],.kb-arac,.filter-bar,.pnl-menu') && !x.matches('[data-para],[data-liste-ara],[type=search],.kb-tarih-girdi')); if (e) e.setAttribute('data-tk', 1); return !!e; });
    let k0 = true; if (y) { const i = p.locator('[data-tk]'); await i.click(); await p.keyboard.press('End'); await p.keyboard.type('1'); await p.waitForTimeout(80); k0 = await kirli() > 0; } else not('yazı alanı olmayan form (değişiklik denenmedi)', '');
    const b0 = await bildirimSayisi(p); await kd().click({ force: true }); await p.waitForTimeout(350); if (await p.locator('.sa-modal-ov.open [data-onay-evet]').count()) { await p.locator('.sa-modal-ov.open [data-onay-evet]').click(); await p.waitForTimeout(250); } if (await kirli()) await kodGir(p); await p.waitForTimeout(250);
    const bl = await bildirimler_(p, b0), h = await p.locator('.has-error').count(); return [k0 && !(await kirli()) && bl.length === 1 && !h, ['değişti ' + k0, 'kirli ' + await kirli(), 'hata ' + h, bl.length + ' bildirim: ' + bl.join(' + '), 'çubuk ' + C]]; });
  const cp = p.locator('.ph-actions [data-onay-baslik].danger:visible:not([disabled])').first();
  if (await cp.count()) await dene('form: çöpe taşı onay ister, listeye döner', async () => { await p.evaluate(() => scrollTo(0, 0)); const git = await cp.getAttribute('data-sonra-git'); const b0 = await bildirimSayisi(p); await cp.click(); const o = p.locator('.sa-modal-ov.open [data-onay-evet]'); await o.waitFor({ state: 'visible' }); await o.click(); await p.waitForTimeout(150); await kodGir(p); const bl = await bildirimler_(p, b0).catch(() => ['gitti']); await p.waitForTimeout(1500); const u = p.url().split('/').pop(); return [(!git || u.split(/[?#]/)[0] === git.split('/').pop().split(/[?#]/)[0]) && bl.length <= 1, (git || 'hedef yok') + ' → ' + u + ' · ' + bl.join(' + ')]; });
}

/* ---------- bildirim veren bütün düğmeler: tek basış, tek bildirim ---------- */
async function bildirimler(p, dene, ac) {
  await ac(); const S = 'main button[data-bildir]:not([data-kaydet]), main button[data-bildir-hemen], main button[data-bildir-sonra], main button[data-onay-baslik]';
  const PS = 'main [data-satir-ekle]:not([data-satir-liste] *):not(.kb-ekle-btn), main [data-pencere], main tr[data-satir]:not([hidden]) [data-satir-duzenle]';
  const pn = await p.evaluate(S => [...document.querySelectorAll(S)].filter(e => !e.closest('template') && !(e.closest('tr[data-satir]') && e.closest('tr') !== e.closest('tbody').querySelector('tr[data-satir]:not([hidden])'))).map((e, i) => e.setAttribute('data-tp', i)).length, PS);
  if (pn) { await dene('pencere: açılır, ana düğme tek bildirim verir', async () => { const r = await p.evaluate(async () => { const bek = t => new Promise(r => setTimeout(r, t)), K = [], ad = e => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 40), acik = () => [...document.querySelectorAll('.kb-pencere,.kb-cekmece')].filter(x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden').pop(); document.querySelectorAll('.sa-form-panel[hidden]').forEach(x => x.hidden = false); for (const e of document.querySelectorAll('[data-tp]')) { if (e.disabled || !e.isConnected || !e.getClientRects().length) continue; e.click(); await bek(150); const w = acik(); if (!w) { K.push('açılmadı: ' + ad(e)); continue; } const b = [...w.querySelectorAll('.kb-kap-alt-cubuk .btn-acc, .kb-kap-alt-cubuk .btn-danger')].filter(x => x.getClientRects().length && !x.disabled).pop(); if (b) { const n = window.__t.length; b.click(); await bek(120); const o = document.querySelector('.sa-modal-ov.open [data-onay-evet]'); if (o) { o.click(); await bek(80); } const y = window.__t.slice(n); if (y.length > 1) K.push(ad(e) + ': ' + y.join(' + ')); } if (window.kbKapat) window.kbKapat(true); document.querySelectorAll('.sa-modal-ov.open [data-kod-hayir], .sa-modal-ov.open [data-onay-hayir]').forEach(x => x.click()); await bek(80); } return K; }); return [!r.length, r.slice(0, 4).join(' ; ')]; }); await ac(); }
  const n = await p.evaluate(S => [...document.querySelectorAll(S)].filter(e => !e.closest('template,.kb-pencere,.kb-cekmece,.kb-toplu,.kb-diger-menu') && !(e.closest('tr[data-satir]') && e.closest('tr') !== e.closest('tbody').querySelector('tr[data-satir]:not([hidden])')) && !e.dataset.sonraGit && !e.disabled).map((e, i) => e.setAttribute('data-tb', i)).length, S); if (!n) return;
  await dene('düğme: tek basış tek bildirim', async () => { const r = await p.evaluate(async () => { const bek = t => new Promise(r => setTimeout(r, t)), K = []; for (const e of document.querySelectorAll('[data-tb]')) { if (e.disabled || !e.isConnected) continue; const b = window.__t.length; e.click(); await bek(60); const o = document.querySelector('.sa-modal-ov.open [data-onay-evet]'); if (o) { o.click(); await bek(60); } if (window.kbKapat) { try { window.kbKapat(true); } catch (x) {} } await bek(20); const y = window.__t.slice(b); if (y.length > 1) K.push((e.textContent.trim() || e.getAttribute('aria-label')) + ': ' + y.join(' + ')); } return K; }); return [!r.length, r.slice(0, 3).join(' ; ')]; });
}

/* ---------- içerik onayları: kart = kuyruk rozetleri = bekleyen sekmeleri = satır; karar verilince birlikte azalır ---------- */
async function onaylar(p, dene, ac) {
  if (!await p.locator('[data-kuyruk-say]').count()) return; await ac();
  const oku = () => p.evaluate(() => { const n = x => x ? +x.textContent.trim() : -1; return { kart: n(document.querySelector('[data-satir-say=bekleyen]')), q: [...document.querySelectorAll('[data-kuyruk-say]')].map(r => { const L = document.querySelector(r.dataset.kuyrukSay), c = x => n(L.querySelector('.chip[data-sekme="' + x + '"] .ch-cnt')); return [n(r), c('bekleyen'), L.querySelectorAll('tr[data-satir][data-durum=bekleyen]').length, c('hepsi'), L.querySelectorAll('tr[data-satir]:not([data-durum=cop])').length]; }) }; });
  const tutar = r => r.kart === r.q.reduce((a, x) => a + x[2], 0) && r.q.every(x => x[0] === x[1] && x[1] === x[2] && x[3] === x[4]);
  await dene('onay sayacı: kart = rozet = sekme = satır', async () => { const r = await oku(); return [r.kart === 11 && tutar(r), JSON.stringify(r)]; });
  await dene('onay sayacı: karar verilince birlikte azalır', async () => { await p.evaluate(() => { const t = document.querySelector('[data-liste] tr[data-durum=bekleyen]'); t.dataset.durum = 'onaylanan'; t.closest('[data-liste]').dispatchEvent(new CustomEvent('kb-liste-yenile')); }); await p.waitForTimeout(150); const r = await oku(); return [r.kart === 10 && tutar(r), JSON.stringify(r)]; });
}

/* ---------- hesaplayıcılar: "Hesaplayıcı" ve "Yayında" kartı = sekme = satır ---------- */
async function hesaplayicilar(p, f, dene, ac) {
  if (f !== 'moduller/saglik/index.html') return; await ac();
  await dene('hesaplayıcı sayacı: kart = sekme = satır', async () => { const r = await p.evaluate(() => { const L = document.querySelector('#kbListe-index'), k = a => +[...document.querySelectorAll('.kpi-card')].find(c => c.querySelector('.kpi-lbl').textContent.trim() === a).querySelector('.kpi-num').textContent, s = a => +L.querySelector('.chip[data-sekme="' + a + '"] .ch-cnt').textContent; return [k('Hesaplayıcı'), s('hepsi'), L.querySelectorAll('tr[data-satir]:not([data-durum=cop])').length, k('Yayında'), s('yayinda'), L.querySelectorAll('tr[data-satir][data-durum=yayinda]').length]; }); return [r.every(x => x === 10), r.join()]; });
}

(async () => {
  console.log('sayfa ' + F.length + ' + yeni kayıt hali ' + YENI.size); let kalan = 0;
  for (const o of ORT) { const t0 = Date.now(); await calistir(o); let g = 0, k = 0; console.log('\n== ' + o + ' · ' + Math.round((Date.now() - t0) / 1000) + ' sn'); for (const a of Object.keys(R[o]).sort()) { const t = R[o][a]; g += t.g; k += t.k; console.log((t.k ? 'KALDI ' : 'GEÇTİ ') + a + ' · ' + t.g + '/' + (t.g + t.k) + (t.k ? '\n     ' + t.y.slice(0, +(process.env.N || 8)).join('\n     ') : '')); } for (const a in NOT[o]) console.log('NOT   ' + a + ' · ' + NOT[o][a].length); console.log('TOPLAM ' + o + ' ' + g + ' / ' + (g + k)); kalan += k; }
  if (JS) fs.writeFileSync(JS, JSON.stringify({ R, NOT }, null, 1)); process.exit(kalan ? 1 : 0);
})();
