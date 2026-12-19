/* Reklam veren panelleri üretici (madde 112).
   Kullanım: node ortak-v3/reklamveren/uret.cjs [gastro|gourmet|fit|diet …]   (boş: dördü)
   Sayfa modülleri: sayfa-*.cjs → module.exports = M => [{ dosya, kimlik, baslik, govde, css?, js?, jsSon?, giris?, ust? }]
     govde  yalnız <main> içi.  css / js / jsSon: tek değer ya da dizi; '.css' / '.js' ile biten panel köküne göre dosya yolu, öbürü sayfa içi kod.
     js     gövdeden sonra, çekirdekten ÖNCE çalışır (window.RV ve window.DadaGB hazırdır; liste satırlarını burada yazın, çekirdek onları kurar).
     jsSon  çekirdekten SONRA çalışır (kbBildir, kbOnay, kbKur hazırdır).
   Panele ek dosya: module.exports.dosyalar = M => [{ hedef:'cekirdek/js/x.js', kaynak:'ortak-v3/…/x.js' } ya da { hedef, icerik }]  (kaynak depo köküne göre; ikili dosya da olur)
   M: { id, ad, alan, site, admin, panel, varsayilan, verenler, bugun, kaynak(yol) }
   Her dosya geçici ada yazılıp yerine taşınır; değişmeyen dosyaya dokunulmaz. Aynı anda iki kez çalıştırılabilir. */
const fs = require('fs'), path = require('path'), cr = require('crypto'), { spawnSync } = require('child_process');
const B = path.resolve(__dirname, '../..') + '/', K = require('./kabuk.cjs'), V = require('./veri.cjs');
const BUGUN = '2026-12-19'; /* önizlemenin günü: "kaç gün kaldı" hesapları sabit kalsın */
const oz = b => cr.createHash('md5').update(b).digest('hex').slice(0, 8);
let NO = 0;
function yaz(p, icerik) {
  const b = Buffer.isBuffer(icerik) ? icerik : Buffer.from(icerik, 'utf8');
  try { if (fs.readFileSync(p).equals(b)) return 0; } catch (e) {}
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const g = p + '.' + process.pid + '-' + (++NO) + '.gecici'; fs.writeFileSync(g, b); fs.renameSync(g, p); return 1;
}
function kopya(kaynak, hedef) { /* dosya ya da klasör */
  if (!fs.existsSync(kaynak)) return 0; if (!fs.statSync(kaynak).isDirectory()) return yaz(hedef, fs.readFileSync(kaynak));
  return fs.readdirSync(kaynak).reduce((n, f) => f === '.DS_Store' ? n : n + kopya(kaynak + '/' + f, hedef + '/' + f), 0);
}
const istenen = process.argv.slice(2).filter(x => !x.startsWith('-')), L = istenen.length ? istenen : Object.keys(K.MARKA);
for (const id of L) if (!K.MARKA[id]) { console.error('Bilinmeyen marka: ' + id); process.exit(1); }

let hata = 0;
for (const id of L) {
  const M = Object.assign({}, K.MARKA[id], { bugun: BUGUN, kaynak: p => B + p }), P = B + M.panel + '/', AD = B + M.admin + '/'; let n = 0;
  M.verenler = V.oku(M, BUGUN);

  /* 1 · iskelet: tema, yazı tipi, simge ve markaya özel çekirdek yönetim panelinden */
  n += kopya(AD + 'assets/vendor/fontawesome-6.5.2', P + 'assets/vendor/fontawesome-6.5.2') + kopya(AD + 'assets/vendor/tiptap-2.27.3', P + 'assets/vendor/tiptap-2.27.3') + kopya(AD + 'assets/font', P + 'assets/font') + kopya(AD + 'assets/gavia-isaret.png', P + 'assets/gavia-isaret.png') + kopya(AD + 'tema', P + 'tema');
  for (const f of ['kabuk', 'fit-ek', 'revize', 'yazi', ...M.kaynakCss]) n += kopya(AD + `cekirdek/css/${f}.css`, P + `cekirdek/css/${f}.css`);
  n += kopya(B + 'gourmet-admin-v3/cekirdek/js/erken.js', P + 'cekirdek/js/erken.js'); /* fit yönetimininki program onayı betiğini de çağırır; dördü aynı sade hâli kullanır */
  /* 2 · ortak çekirdek ve reklam çizimi */
  const d = spawnSync('python3', ['-I', B + 'ortak-v3/dagit.py', M.panel, '--cekirdek'], { encoding: 'utf8' }); if (d.status) { console.error(d.stderr || d.stdout); hata = 1; continue; }
  for (const x of [['ortak-v3/reklam/reklam.js', 'cekirdek/js/reklam.js'], ['ortak-v3/reklam/reklam.css', 'cekirdek/css/reklam.css'], ['ortak-v3/js/reklam-gb.js', 'cekirdek/js/reklam-gb.js'], ['ortak-v3/css/reklam-gb.css', 'cekirdek/css/reklam-gb.css'], ['ortak-v3/reklamveren/dis.css', 'cekirdek/css/dis.css'], ['ortak-v3/reklamveren/gb-veren.js', 'cekirdek/js/gb-veren.js'], ['ortak-v3/js/destek.js', 'cekirdek/js/destek.js'], ['ortak-v3/css/destek.css', 'cekirdek/css/destek.css']]) n += kopya(B + x[0], P + x[1]);

  /* 3 · reklam veren kayıtları: her hesap ayrı dosya; liste yalnız giriş sayfasındaki önizleme seçimi için */
  const veriler = M.verenler.map(v => [`veri/marka/${v.id}.js`, 'window.RV_VERI = ' + JSON.stringify(v) + ';\n']), surum = oz(veriler.map(x => x[1]).join(''));
  for (const [f, s] of veriler) n += yaz(P + f, s);
  for (const f of fs.existsSync(P + 'veri/marka') ? fs.readdirSync(P + 'veri/marka') : []) if (/\.js$/.test(f) && !veriler.some(x => x[0] === 'veri/marka/' + f)) { fs.unlinkSync(P + 'veri/marka/' + f); n++; }
  n += yaz(P + 'veri/hesaplar.js', 'window.RV_HESAPLAR = ' + JSON.stringify(M.verenler.map(v => ({ id: v.id, ad: v.ad, eposta: v.temsilciler[0].eposta }))) + ';\n');
  n += yaz(P + 'cekirdek/js/dis.js', 'window.RV_AYAR = ' + JSON.stringify({ marka: M.id, ad: M.ad, alan: M.alan, varsayilan: M.varsayilan, bugun: BUGUN, surum }) + ';\n' + fs.readFileSync(__dirname + '/dis.js', 'utf8'));

  /* 4 · sayfalar */
  const S = [];
  for (const f of fs.readdirSync(__dirname).filter(f => /^sayfa-.*\.cjs$/.test(f)).sort()) {
    try {
      const m = require('./' + f); S.push(...m(M));
      for (const x of m.dosyalar ? m.dosyalar(M) : []) n += x.kaynak ? kopya(path.isAbsolute(x.kaynak) ? x.kaynak : B + x.kaynak, P + x.hedef) : yaz(P + x.hedef, x.icerik);
    } catch (e) { hata = 1; console.error(`${M.panel} · ${f}: ${e.stack.split('\n').slice(0, 4).join('\n')}`); }
  }
  n += yaz(P + 'cekirdek/js/kayit.js', K.kayit(M, S));
  const oh = {}, v = p => { if (!(p in oh)) { try { oh[p] = '?v=' + oz(fs.readFileSync(P + p)); } catch (e) { oh[p] = '?v=0'; console.warn(`${M.panel} · UYARI dosya yok: ${p}`); } } return oh[p]; };
  for (const s of S) n += yaz(P + s.dosya, K.sayfa(M, s, v));
  n += yaz(P + 'index.html', `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=hesap/giris.html"><title>${M.ad} ${K.ETIKET} Paneli</title></head><body><a href="hesap/giris.html">${M.ad} ${K.ETIKET} Paneli</a></body></html>\n`);
  console.log(`${M.panel} · reklam veren ${M.verenler.length} · sayfa ${S.length} · yazılan ${n}`);
}
process.exit(hata);
