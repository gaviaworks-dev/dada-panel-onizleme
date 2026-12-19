/* Dört yönetim paneline Marka İçerikleri sayfalarını, marka listesini, görselleri ve menü kaydını yazar (madde 126).
   Kullanım: node ortak-v3/arac/marka-icerik-uret.cjs   → ardından: python3 -I ortak-v3/arac/menu-esitle.py ve python3 -I ortak-v3/dagit.py gastro-admin-v3 gourmet-admin-v3 fit-admin-v3 diet-admin-v3
   Sayfa kabuğu aynı klasördeki Reklam Geri Bildirimleri sayfasından alınır. */
const fs = require('fs'), path = require('path'), B = path.resolve(__dirname, '../..') + '/', K = require('../reklamveren/kabuk.cjs'), V = require('../reklamveren/veri.cjs'), { ik, secim } = require('../reklamveren/parca.cjs');
const P = { gastro: ['reklam-satis', 'moduller/reklam-satis/', ''], gourmet: ['reklam', 'moduller/reklam/', ''], fit: ['reklam', 'moduller/reklam/', ''], diet: ['site', 'moduller/site/', 'reklam-'] };
const oku = f => fs.readFileSync(B + f, 'utf8'), yaz = (f, s) => { fs.mkdirSync(path.dirname(B + f), { recursive: true }); fs.writeFileSync(B + f, s); };
const chip = (k, ad, on) => `<button type="button" class="chip${on ? ' is-on' : ''}" role="tab" aria-selected="${!!on}" data-sekme="${k}">${ad}<span class="ch-cnt">0</span></button>`;
const bas = (h1, alt, sag) => `<div class="pnl-page-head"><div><h1>${h1}</h1><div class="ph-sub kb-tek">${alt}</div></div><div class="ph-actions">${sag}</div></div>\n`;
const don = `<a class="btn btn-ghost btn-sm" href="marka-icerikleri.html">${ik('fa-arrow-left')}Marka İçeriklerine Dön</a>`, hata = m => `<div class="ferr">${ik('fa-circle-exclamation')}<span>${m}</span></div>`, Z = ' <span class="zorunlu">*</span>';
const bos = (nit, ikon, b, m, d) => `<tbody${nit}><tr${nit ? '' : ' class="kb-bos-satir" hidden'}><td colspan="6"><div class="pnl-empty"><div class="pe-ico">${ik(ikon)}</div><h2>${b}</h2><p>${m}</p>${d}</div></td></tr></tbody>`;
const LISTE = `<main class="pnl-main" id="icerik">\n` + bas('Marka İçerikleri', 'Markalar için hazırlanan ve onaya gönderilen içerikler.', `<a class="btn btn-acc btn-sm" href="marka-icerik-yeni.html">${ik('fa-plus')}İçerik Oluştur</a>`)
  + `<section class="pnl-card" id="miListe" data-liste data-mi-liste data-v3-liste data-liste-ad="içerik" data-sayfa-boy="20" aria-labelledby="miListeBas"><h2 class="sr-only" id="miListeBas">İçerik listesi</h2>
<div class="kb-liste-ust"><div class="chips" role="tablist" aria-label="Duruma göre">${chip('hepsi', 'Tümü', 1)}${[['taslak', 'Taslak'], ['onay-bekliyor', 'Onay bekliyor'], ['duzeltme-istendi', 'Düzeltme istendi'], ['onaylandi', 'Onaylandı'], ['reddedildi', 'Reddedildi'], ['yayinda', 'Yayında']].map(x => chip(...x)).join('')}</div></div>
<div class="filter-bar"><div class="fb-search">${ik('fa-magnifying-glass')}<label class="sr-only" for="miAra">Listede ara</label><input id="miAra" type="search" data-liste-ara placeholder="Başlık, marka ya da ürün ara" autocomplete="off"></div>${secim('data-suz="marka"', 'Marka', [['', 'Tümü']])}${secim('data-suz="tur"', 'Tür', [['', 'Tümü']])}<button type="button" class="kb-suz-temizle" data-suz-temizle hidden>Süzgeçleri temizle</button></div>
<div class="ptable-wrap"><table class="ptable"><thead><tr><th class="kb-ana">İçerik</th><th>Marka</th><th class="kb-gizle-m">Tür</th><th>Durum</th><th class="kb-gizle-t">Son hareket</th><th><span class="sr-only">İşlemler</span></th></tr></thead>
<tbody data-satirlar></tbody>
${bos('', 'fa-magnifying-glass', 'Bu süzgeçle sonuç yok', 'Süzgeci genişletin ya da aramayı değiştirin.', `<button type="button" class="pe-tag" data-suz-temizle>${ik('fa-filter-circle-xmark')}Süzgeçleri temizle</button>`)}
${bos(' data-durum-goster="bos" hidden', 'fa-file-circle-check', 'Henüz içerik yok', 'Bir marka için ilk içeriği oluşturun.', `<a class="pe-tag" href="marka-icerik-yeni.html">${ik('fa-plus')}İçerik Oluştur</a>`)}
</table></div></section>\n`;
const markaSec = secim('data-mi="marka" data-deger=""', '', [], { bos: 'Seçin', ad: 'Marka' }).replace('<div class="kb-secim-liste"', `<div class="kb-secim-ara">${ik('fa-magnifying-glass')}<input type="search" placeholder="Ara" aria-label="Marka içinde ara"></div><div class="kb-secim-liste"`);
const YENI = `<main class="pnl-main" id="icerik" data-mi-yeni>\n` + bas('İçerik Oluştur', 'Taslak hazırlanır, siz düzenleyip markaya gönderirsiniz.', don)
  + `<section class="pnl-card gb-form" data-mi="form" aria-label="İçerik oluşturma"><div class="form-sec"><div class="form-grid"><div class="frow"><span class="flabel">Marka${Z}</span>${markaSec}${hata('Marka seçin.')}</div><div class="frow"><label for="miUrun">Ürün ya da konu${Z}</label><input class="finput" id="miUrun" type="text" maxlength="120" autocomplete="off"><div class="mi-oneri" data-mi="oneri"></div>${hata('Ürün ya da konu yazın.')}</div><div class="frow"><span class="flabel" id="miTurBas">İçerik türü${Z}</span><div class="kb-secenek-grup" role="group" aria-labelledby="miTurBas" data-mi="turler"></div>${hata('En az bir tür seçin.')}</div></div></div>
<div class="form-sec gb-dugme"><p class="gb-hata" data-mi="hata" role="alert" hidden></p><button type="button" class="btn btn-acc btn-sm" data-mi-is="olustur">${ik('fa-wand-magic-sparkles')}Taslak Oluştur</button><a class="btn btn-ghost btn-sm" href="marka-icerikleri.html">Vazgeç</a></div></section>
<section class="pnl-card gb-form" data-mi="hazir" aria-live="polite" hidden></section>\n`;
const DETAY = `<main class="pnl-main" id="icerik" data-mi-detay>\n` + bas('Marka İçeriği', '', don) + '<div data-mi-govde></div>\n';

for (const m of Object.keys(P)) {
  const [mod, kl, on] = P[m], A = m + '-admin-v3/', kay = oku(A + kl + on + 'geri-bildirimler.html'), M = Object.assign({}, K.MARKA[m], { bugun: '2026-12-19', kaynak: p => B + p });
  for (const [id, baslik, main, ek] of [['marka-icerikleri', 'Marka İçerikleri', LISTE], ['marka-icerik-yeni', 'İçerik Oluştur', YENI, 1], ['marka-icerik', 'Marka İçeriği', DETAY]]) {
    let s = kay.slice(0, kay.indexOf('<main')) + main + kay.slice(kay.indexOf('</main>'));
    s = s.replace(/<title>[^<]* · /, `<title>${baslik} · `).replace(/<body data-sayfa="[^"]*"[^>]*>/, `<body data-sayfa="${mod}.${id}"${id === 'marka-icerikleri' ? '' : ` data-menu-ust="${mod}.marka-icerikleri"`}>`).replace(/(<link rel="stylesheet" href="[^"]*)reklam-gb\.css[^>]*>\n/, (x, y) => x + y + 'marka-icerik.css?v=0">\n');
    if (ek) s = s.replace(/<script src="[^"]*cekirdek\/js\/kabuk\.js/, x => '<script src="../../veri/marka-hesaplari.js?v=0"></script>\n' + x);
    yaz(A + kl + id + '.html', s);
  }
  yaz(A + 'veri/marka-hesaplari.js', '/* ÜRETİLMİŞ DOSYA · ortak-v3/arac/marka-icerik-uret.cjs */\nwindow.KB_MARKA_HESAP = ' + JSON.stringify(V.oku(M, M.bugun).filter(v => v.durum === 'Etkin').sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(v => ({ id: v.id, adminId: v.adminId, ad: v.ad, urun: [...new Set(v.kampanyalar.map(k => k.ad).filter(x => x.startsWith(v.ad + ' ') && !x.includes('·')))] }))) + ';\n');
  const g = 'ortak-v3/marka-icerik/gorsel/' + m; for (const f of fs.readdirSync(B + g).filter(f => /\.webp$/.test(f))) { fs.mkdirSync(B + A + 'assets/marka-icerik', { recursive: true }); fs.copyFileSync(B + g + '/' + f, B + A + 'assets/marka-icerik/' + f); }
  /* kayıt: moduller.json (sayfa, menü sırası) ve kayit.js; Reklam Geri Bildirimleri kaydı örnek alınır */
  const jf = A + 'moduller.json', ham = oku(jf), J = JSON.parse(ham), L = J.moduller.find(x => x.id === mod).sayfalar, gb = mod + '.' + on + 'geri-bildirimler', orn = L.find(x => x.id === on + 'geri-bildirimler');
  const kf = A + 'cekirdek/js/kayit.js'; let kj = oku(kf); const bl = new RegExp('\\n(\\s*)"' + gb.replace('.', '\\.') + '": \\{[\\s\\S]*?\\n\\1\\},?').exec(kj); if (!bl) throw new Error(m + ' kayit.js');
  [['marka-icerikleri', 'Marka İçerikleri', true], ['marka-icerik-yeni', 'İçerik Oluştur', false], ['marka-icerik', 'Marka İçeriği', false]].reverse().forEach(([id, baslik, menude]) => {
    if (!L.some(x => x.id === id)) { const y = Object.assign({}, orn, { id, baslik, ikon: 'fa-file-circle-check', dosya: kl + id + '.html', menude }); if (!menude) delete y.grup; L.splice(L.findIndex(x => x.id === on + 'geri-bildirim') + 1, 0, y); }
    if (!kj.includes(`"${mod}.${id}": {`)) { let b = bl[0].replace(gb, mod + '.' + id).replace('Reklam Geri Bildirimleri', baslik).replace('fa-comment-dots', 'fa-file-circle-check'); if (!b.endsWith(',')) throw new Error(m + ' kayit.js sonu'); kj = kj.replace(bl[0], x => x + b); }
  });
  const S = J.menu_sirasi['reklam-satis'], mi = mod + '.marka-icerikleri'; if (!S.includes(mi)) S.splice(S.indexOf(gb) + 1, 0, mi);
  if (J.menu_ust) { J.menu_ust[mod + '.marka-icerik'] = mi; J.menu_ust[mod + '.marka-icerik-yeni'] = mi; }
  yaz(jf, JSON.stringify(J, null, (/\n( +)"/.exec(ham) || [0, '  '])[1].length) + (ham.endsWith('\n') ? '\n' : '')); yaz(kf, kj);
  console.log(m, 'tamam');
}
