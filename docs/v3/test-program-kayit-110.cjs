/* 110 · Program kaydı uçtan uca: başlat → Programlarım → antrenman bitir → yüzde ve İlerlemem → bugüne ekle → programa ekle.
   node docs/v3/test-program-kayit-110.cjs <birleşik fit-site klasörü> [1440|390|iphone] [ekran görüntüsü klasörü] */
const path = require('path'), pw = require(process.env.PW || '/Users/gaviaworks/Developer/Projects/cader/node_modules/playwright');
const KOK = path.resolve(process.argv[2]), KIP = process.argv[3] || '1440', GOR = process.argv[4], U = s => 'file://' + KOK + '/' + s;
let g = 0, k = 0; const ok = (a, t, e) => { a ? g++ : (k++, console.log('KALDI', t, e === undefined ? '' : JSON.stringify(e))); };
const CIP = '4-hafta-ev-antrenmani';
(async () => {
  const ip = KIP === 'iphone', b = await (ip ? pw.webkit : pw.chromium).launch();
  const c = await b.newContext(ip ? { ...pw.devices['iPhone 15'] } : { viewport: { width: +KIP, height: KIP === '390' ? 844 : 900 } });
  await c.route(/^https?:/, r => r.abort());
  const p = await c.newPage(); p.setDefaultTimeout(7000); const hata = []; p.on('pageerror', e => /access control checks/.test(e.message) || hata.push(p.url().split('/').pop() + ': ' + e.message));
  const cerez = async () => { const r = p.locator('button:visible', { hasText: 'Reddet' }).first(); if (await r.count()) await r.click().catch(() => {}); };
  /* file:// altında WebKit'in svg isteği engellenir, sayfa gömülü haritaya düşer; hata sayılmaz */
  const git = async s => { await p.goto('about:blank'); await p.goto(U(s)); await p.waitForTimeout(500); await cerez(); };
  const dep = () => p.evaluate(() => ({ d: JSON.parse(localStorage.dm_fit || 'null'), s: JSON.parse(localStorage.dm_fit_seans_v1 || 'null'), e: JSON.parse(localStorage.dm_fit_ek_v1 || 'null') }));
  const yazi = s => p.locator(s).first().innerText();
  const cek = async a => { if (GOR) await p.screenshot({ path: path.join(GOR, '110-' + KIP + '-' + a + '.png'), fullPage: true }); };
  const tasma = async t => { const f = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(f <= 1, t + ': yana taşma', f); };
  const tikla = async (s, o) => { const l = p.locator(s).first(); await l.scrollIntoViewIfNeeded(); await l.click(o); await p.waitForTimeout(150); };
  const sekme = async a => { await p.evaluate(a => document.querySelector('[data-tab="' + a + '"]').click(), a); await p.waitForTimeout(150); };

  /* 1 · girişsiz kapı (başka bağlamda: kayıt tertemiz) */
  { const c2 = await b.newContext(ip ? { ...pw.devices['iPhone 15'] } : {}); await c2.route(/^https?:/, r => r.abort()); const q = await c2.newPage(); await q.goto(U('egzersiz-detay-v1.html?slug=sinav&auth=0')); await q.waitForTimeout(500);
    const r = q.locator('button:visible', { hasText: 'Reddet' }).first(); if (await r.count()) await r.click().catch(() => {});
    for (const id of ['edBugune', 'edPlanaEkle']) { await q.locator('#' + id).scrollIntoViewIfNeeded(); await q.locator('#' + id).click(); await q.waitForTimeout(200); ok(await q.evaluate(() => document.getElementById('lgGate').classList.contains('show')), 'girişsiz kapı açılır: ' + id); await q.locator('#lgClose').click().catch(() => {}); await q.waitForTimeout(250); }
    ok(!(await q.evaluate(() => localStorage.dm_fit_ek_v1)), 'girişsizken hiçbir şey yazılmaz'); await c2.close(); }

  /* 2 · örnek kayıt: kaydı olmayan üye Programlarım'ı açar */
  await git('fit-programlarim.html?auth=1');
  ok((await yazi('.fp-card.ozet-karti')).includes('Örnek veri'), 'örnek kayıtta etiket görünür'); await tasma('örnek Programlarım'); await cek('1-ornek');
  await p.evaluate(() => localStorage.clear());

  /* 3 · program başlat (program sayfasından) */
  await git('program-detay-v1.html?slug=' + CIP + '&auth=1');
  await tikla('#pgStart'); await p.waitForTimeout(300);
  const ca = p.locator('#pgcDegistir'); if (await ca.isVisible()) { await ca.click(); await p.waitForTimeout(300); }
  await tikla('[data-bas]'); await tikla('#pgkOnayla'); await p.waitForTimeout(400);
  let d = (await dep()).d; ok(d.program && d.program.slug === CIP && d.program.biten === 0, 'program başladı', d.program); const top = d.program.toplam;

  /* 4 · Programlarım gerçek kaydı gösterir */
  await git('fit-programlarim.html'); let t = await yazi('.fp-card.ozet-karti');
  ok(t.includes('4 Hafta Ev Antrenmanı') && t.includes('%0') && !t.includes('Örnek veri'), 'aktif program kartı kayıttan', t.slice(0, 200)); ok(t.includes(top + ' antrenman kaldı'), 'kalan antrenman kayıttan');
  ok((await dep()).d.program.biten === 0, 'sayfa kaydı ezmez');
  const hrk = await p.locator('#fpxHareketler .fpx-ex').count(); ok(hrk > 2, 'sıradaki günün hareketleri listelenir', hrk); ok(await p.locator('#fpxBitir').isDisabled(), 'işaret yokken Antrenmanı bitir kapalı');
  ok(await p.locator('#programGunleri [data-pg-gun]').count() === 3, 'haftanın üç günü listelenir'); ok(await p.locator('#programGunleri [data-pg-hafta]').count() === 4, 'dört hafta seçilir');
  await tasma('Programlarım'); await cek('2-basladi');
  for (const [a, y] of [['prg-planlanan', 1], ['prg-tamamlanan', 'Henüz tamamladığın program yok'], ['prg-haftalik', 'Plan ve takvim'], ['prg-gecmis', '4 Hafta Ev Antrenmanı']]) { await sekme(a); const x = await yazi('[data-pane="' + a + '"]'); if (y !== 1) ok(x.includes(y), 'sekme ' + a, x.slice(0, 160)); ok(!/Koşuya Hazırlık|Düşük Tempo|8 Haftalık Güç/.test(x), 'sekme ' + a + ' uydurma program göstermez'); await tasma(a); }
  await sekme('prg-aktif');

  /* 5 · antrenmanı ekrandan bitir */
  await tikla('.fp-card.ozet-karti a.dugme.birincil'); await p.waitForURL(/antrenman-ekrani/); await p.waitForTimeout(500); ok(/program=.*hafta=1&gun=1/.test(p.url()), 'Bugünkü antrenmanı aç → günün ekranı', p.url());
  for (let i = 0; i < 80; i++) { const set = p.locator('[data-is="set"]'), gec = p.locator('[data-is="mola-gec"]'), bit = p.locator('.ant-tamam [data-is="bitir"]'); if (await bit.count()) break; if (await gec.count()) { await gec.click(); continue; } if (await set.count()) { await set.click(); continue; } const s = p.locator('[data-is="siradaki"]'); if (await s.count()) await s.click(); }
  await tikla('.ant-tamam [data-is="bitir"]'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(400);
  const y1 = Math.round(100 / top); t = await yazi('#ozCanli'); ok(/Gün tamamlandı/i.test(t) && t.includes('%' + y1), 'özet: gün tamamlandı ve yeni yüzde', t.slice(0, 400)); await tasma('özet'); await cek('3-ozet');
  d = (await dep()).d; ok(d.program.biten === 1 && d.program.yapilan[0] === '1-1', 'kayıt: 1 gün bitti', d.program);
  await git('fit-programlarim.html'); ok((await yazi('.fp-card.ozet-karti')).includes('%' + y1), 'Programlarım yüzdesi arttı'); ok(/Tamamlandı/.test(await p.locator('#gun-1-1').textContent()), '1. gün tamamlandı görünür');
  /* aynı gün ikinci kez: antrenman kaydı açılır, program günü ikinci kez sayılmaz */
  ok(await p.evaluate(() => { const k = FIT_ANTRENMAN.kayitlar()[0], y = FIT_ANTRENMAN.bitir({ ad: k.ad, kaynak: k.kaynak, sn: 60, bas: new Date().toISOString(), hareketler: k.hareketler }); return !!y && !y.program && FIT_SHELL.state.read().program.biten === 1; }), 'aynı gün iki kez sayılmaz');

  /* 6 · İlerlemem */
  await git('fit-ilerlemem.html#kayit'); t = await yazi('#kayit'); ok(!t.includes('Örnek veri'), 'İlerlemem: gerçek kayıtta örnek etiketi yok'); ok(t.includes('4 Hafta Ev Antrenmanı') && /2\s*\n\s*Antrenman/i.test(t), 'haftanın özeti ve geçmiş kayıttan', t.slice(0, 300)); ok(await p.locator('#kayit [data-d="g7"] .kas-harita').getAttribute('data-kaslar') !== '', 'kas haritası kayıttan'); ok(await p.locator('#kayit a[href*="antrenman-ozeti-v1.html?kayit="]').count() > 0, 'geçmişten özete bağlantı'); await tasma('İlerlemem'); await cek('4-ilerlemem');

  /* 7 · Bugünkü antrenmana ekle */
  await git('egzersiz-detay-v1.html?slug=sinav'); const varMi = await p.evaluate(() => FIT_GUNUM.durum().sira.hareketler.map(x => x.slug)); const SL = ['burpee', 'plank', 'sinav', 'goblet-squat'].filter(x => !varMi.includes(x))[0];
  await git('egzersiz-detay-v1.html?slug=' + SL); const AD = (await p.locator('[data-ex="ad"]').first().textContent()).trim();
  await tikla('#edBugune'); ok((await yazi('#edPlanDurum')).includes('bugünkü antrenmanına eklendi'), 'bugüne eklendi bildirimi'); await tikla('#edBugune'); ok((await yazi('#edPlanDurum')).includes('zaten var'), 'ikinci kez eklenmez');
  await tikla('#edPlanDurum a[href*="#bugun"]'); await p.waitForURL(/fit-programlarim/); await p.waitForTimeout(500); t = await yazi('#fpxHareketler'); ok(t.includes(AD) && /Bugüne eklendi/i.test(t), 'bugün listesinde görünür', t.slice(-200));
  ok(await p.evaluate(() => { const r = document.getElementById('fpxGunKart').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), '#bugun bağlantısı karta kaydırır'); await cek('5-bugun');
  await git('antrenman-ekrani-v1.html'); ok((await yazi('#antCanli')).includes(AD), 'antrenman ekranı bugüne ekleneni de açar');

  /* 8 · Programa ekle: program, hafta, gün */
  await git('egzersiz-detay-v1.html?slug=' + SL); await tikla('#edPlanaEkle'); ok(await p.locator('#edPlanSel').isVisible() && await p.locator('#edHaftaSel').isVisible(), 'program ve hafta sorulur');
  ok(await p.locator('#edPlanGunler .ed-plan-gun[disabled]').count() === 1, 'biten gün seçilemez'); await cek('6-programa-ekle'); await tasma('programa ekle');
  await p.locator('#edHaftaSel').selectOption('2'); await p.waitForTimeout(150); const gunler = p.locator('#edPlanGunler .ed-plan-gun'); ok(await gunler.count() === 3, '2. haftanın günleri'); const kod = await gunler.nth(1).getAttribute('data-gun'); await gunler.nth(1).click(); await p.waitForTimeout(200);
  t = await yazi('#edPlanDurum'); ok(t.includes('Hafta 2') && t.includes('eklendi'), 'programa eklendi bildirimi', t); await tikla('#edPlanDurum a[href*="#gun-"]'); await p.waitForURL(/fit-programlarim/); await p.waitForTimeout(500);
  t = await yazi('#gun-' + kod); ok(t.includes(AD) && /Sen ekledin/i.test(t), 'eklenen hareket o günde görünür', t); await tasma('gün açık'); await cek('7-gun');
  const [h, gn] = kod.split('-'); await git('antrenman-ekrani-v1.html?program=' + CIP + '&hafta=' + h + '&gun=' + gn); ok((await p.evaluate(s => FIT_ANTRENMAN.acik().hareketler.some(x => x.slug === s), SL)), 'o günün antrenmanına da gelir'); await p.evaluate(() => FIT_ANTRENMAN.acikSil());
  await git('fit-programlarim.html#gun-' + kod); await tikla('#gun-' + kod + ' [data-pg-cikar]'); ok(!(await yazi('#gun-' + kod)).includes(AD), 'eklenen hareket günden çıkarılır');

  /* 9 · hareket sayfasından bitir: günün hareketi işlenir, hepsi bitince gün tamamlanır */
  const gun = await p.evaluate(() => FIT_GUNUM.durum().sira), oz = await p.evaluate(() => { const g = FIT_GUNUM.durum().sira, l = g.hareketler; const bir = x => FIT_ANTRENMAN.bitir({ ad: x.ad, sn: 60, bas: new Date().toISOString(), kaynak: { tur: 'egzersiz', slug: x.slug }, hareketler: [{ slug: x.slug, ad: x.ad, kas: x.kas, olcum: 'tekrar', setler: [{ v: 10, kg: '', bitti: true }] }] }); const r = [bir(l[0]).program]; l.slice(1).forEach(x => r.push(bir(x).program)); return r; });
  ok(oz[0] && !oz[0].tamam && oz[0].hareket === 1, 'tek hareket: gün 1/' + gun.hareketler.length, oz[0]); ok(oz[oz.length - 1].tamam && oz[oz.length - 1].biten === 2, 'bütün hareketler bitince gün tamamlanır', oz[oz.length - 1]);
  await git('egzersiz-detay-v1.html?slug=' + SL); await p.locator('.ed-in-reps').first().fill('12'); await p.evaluate(() => { document.querySelector('.ed-set-check').click(); }); await p.waitForTimeout(200); const on = (await dep()).s.kayit.length; await tikla('#edFinish'); await p.waitForTimeout(400);
  ok((await dep()).s.kayit.length === on + 1 && await p.locator('#edSumo').isVisible(), 'hareket sayfası: Antrenmanı bitir → özet ve kayıt'); await cek('8-hareket-bitti'); ok((await dep()).e.gunler[await p.evaluate(() => FIT_GUNUM.bugunAd())].every(x => x.bitti), 'bugüne eklenen hareket bitti işaretlenir'); ok(/kayit=/.test(await p.locator('#edSumoOzet').getAttribute('href')), 'özet bağlantısı kayda gider');

  /* 10 · Programlarım'dan işaretle ve bitir */
  await git('fit-programlarim.html'); const n = await p.locator('#fpxHareketler [data-gg="program"]').count(); await tikla('#fpxHareketler [data-gg="program"]'); ok(await p.locator('#fpxBitir').isEnabled(), 'işaretleyince Antrenmanı bitir açılır', n); await tikla('#fpxBitir'); await p.waitForURL(/antrenman-ozeti/); await p.waitForTimeout(300);
  d = (await dep()).d; ok(d.program.biten === 3 && d.gecmis[0].kaynak === 'beyan' && d.gecmis[0].dk === null, 'Programlarım\'dan bitirilen gün sayılır, süre uydurulmaz', d.gecmis[0]); ok((await yazi('#ozCanli')).includes('ölçülmedi') || /ÖLÇÜLMEDİ/i.test(await yazi('#ozCanli')), 'özet süre ölçülmedi der');

  /* 11 · duraklat, devam, bırak, geçmiş */
  await git('fit-programlarim.html'); await tikla('#ppDurakla'); ok((await dep()).d.program.durum === 'duraklatildi' && /Duraklatıldı/i.test(await yazi('.fp-card.ozet-karti')), 'duraklat'); await tikla('#ppDevam'); ok((await dep()).d.program.durum === 'devam', 'devam et');
  await tikla('#ppBirak'); ok(await p.locator('#ppBirakOnay').isVisible(), 'bırakmadan önce sorar'); await tikla('#ppBirakHayir'); ok((await dep()).d.program !== null, 'vazgeç'); await tikla('#ppBirak'); await tikla('#ppBirakEvet'); await p.waitForTimeout(200);
  d = (await dep()).d; ok(d.program === null && d.arsiv.some(x => x.slug === CIP && x.durum === 'birakildi' && x.biten === 3), 'bırakılan program geçmişe geçer, kayıt silinmez', d.arsiv[0]); ok((await yazi('.fp-card.ozet-karti')).includes('Devam eden programın yok'), 'programsız hâl'); await tasma('programsız'); await cek('9-programsiz');
  await sekme('prg-gecmis'); ok(/Bırakıldı/i.test(await yazi('#prgGecmisGovde')), 'geçmişte Bırakıldı'); ok((await p.locator('#prgGecmisGovde a').first().getAttribute('href')).includes('program-detay-v1.html?slug=' + CIP), 'Yeniden başlat program sayfasına gider');
  await git('egzersiz-detay-v1.html?slug=' + SL); await tikla('#edPlanaEkle'); ok((await yazi('#edPlanDurum')).includes('Süren bir programın'), 'program yokken yol gösterir');

  /* 12 · programı sonuna kadar bitir */
  await p.evaluate(s => { const P = FIT_PROGRAMLAR.bul(s); FIT_SHELL.state.programBasla({ slug: s, ad: P.ad, toplam: P.antrenman, gunler: P.gunler, baslangic: FIT_GUNUM.bugunAd() }); for (;;) { const o = FIT_GUNUM.durum(); if (!o.sira || o.program.durum !== 'devam') break; FIT_ANTRENMAN.bitir({ ad: o.sira.ad, sn: 60, bas: new Date().toISOString(), kaynak: { tur: 'program', program: s, hafta: o.sira.hafta, gun: o.sira.gun }, hareketler: [{ slug: 'sinav', ad: 'Şınav', olcum: 'tekrar', setler: [{ v: 5, kg: '', bitti: true }] }] }); } }, CIP);
  await git('fit-programlarim.html'); ok((await yazi('.fp-card.ozet-karti')).includes('%100'), 'biten program %100'); await sekme('prg-tamamlanan'); ok((await yazi('#prgTamamListe')).includes('4 Hafta Ev Antrenmanı'), 'Tamamlanan Programlar\'a düşer'); await cek('a-tamamlanan');

  /* 13 · program yokken yalnız bugüne eklenen hareket; kendi planı */
  await p.evaluate(() => { localStorage.clear(); }); await git('egzersiz-detay-v1.html?slug=sinav&auth=1'); await p.evaluate(() => { const s = FIT_SHELL.state.read(); s.program = null; FIT_SHELL.state.write(s); }); await tikla('#edBugune'); await git('antrenman-ekrani-v1.html'); ok(/Şınav/.test(await yazi('#antCanli')), 'program yokken bugüne eklenen antrenman açılır');
  await git('fit-programlarim.html'); await p.evaluate(() => { const s = FIT_SHELL.state.read(); s.program = null; FIT_SHELL.state.write(s); }); ok((await yazi('#ppPlan')).length > 20, 'plan bölümü dolu'); const ps = p.locator('#ppPlan [data-pp-s="tam"][aria-pressed="false"]'); if (await ps.count()) { const on2 = await p.locator('#ppPlan [data-pp-s="tam"][aria-pressed="true"]').count(); await p.evaluate(() => document.querySelectorAll('#ppPlan details').forEach(x => { x.open = true; })); await ps.first().click(); await p.waitForTimeout(150); ok(await p.locator('#ppPlan [data-pp-s="tam"][aria-pressed="true"]').count() === on2 + 1, 'kendi planında Tam işaretlenir'); }
  ok(!hata.length, 'sayfa hatası yok', hata.slice(0, 5));
  await b.close(); console.log(KIP + ': ' + g + ' geçti, ' + k + ' kaldı'); process.exit(k ? 1 : 0);
})().catch(e => { console.log('DURDU', e.message.split('\n').slice(0, 4).join(' | '), '(' + g + ' geçti, ' + k + ' kaldı)'); process.exit(2); });
