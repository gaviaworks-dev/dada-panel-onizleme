/* Marka paneli · İçerik Onayları: liste, ayrıntı ve yayındaki hâli (madde 126, yalnız Gastro). İçerik icerik-veren.js'te; kayıt ve ortak çizim ortak-v3/js/marka-icerik.js. */
const fs = require('fs'), path = require('path'), cr = require('crypto');
const { ik, dg, bas, liste, secim } = require('./parca.cjs'), { ICERIK } = require('./kabuk.cjs');
const CSS = ['cekirdek/css/reklam-gb.css', 'cekirdek/css/marka-icerik.css'], JS = 'cekirdek/js/icerik-veren.js', D = path.resolve(__dirname, '..') + '/';
const oz = p => cr.createHash('md5').update(fs.readFileSync(p)).digest('hex').slice(0, 8);

module.exports = M => !ICERIK.includes(M.id) ? [] : [
  { dosya: 'icerik/index.html', kimlik: 'icerik.liste', baslik: 'İçerik Onayları', css: CSS, js: JS, govde: bas('İçerik Onayları', `${M.ad} ekibinin markanız için hazırladığı içerikler.`)
    + liste({ id: 'miListe', ad: 'içerik', baslik: 'İçerik listesi', ara: 'Başlık ya da ürün ara', sekme: [['onay-bekliyor', 'Onay bekliyor'], ['duzeltme-istendi', 'Düzeltme istendi'], ['onaylandi', 'Onaylandı'], ['reddedildi', 'Reddedildi'], ['yayinda', 'Yayında']], suz: secim('data-suz="tur"', 'Tür', [['', 'Tümü']]), sutun: [['İçerik', 'kb-ana'], ['Tür', 'kb-gizle-m'], ['Durum', ''], ['Tarih', 'kb-gizle-t'], ['<span class="sr-only">İşlemler</span>', '']] })
      .replace('<tbody data-satirlar></tbody>', `<tbody data-satirlar></tbody>\n<tbody data-durum-goster="bos" hidden><tr><td colspan="5"><div class="pnl-empty"><div class="pe-ico">${ik('fa-file-circle-check')}</div><h2>Onayınızı bekleyen içerik yok</h2><p>Yeni içerik hazırlanınca burada görünür.</p></div></td></tr></tbody>`) },
  { dosya: 'icerik/detay.html', kimlik: 'icerik.detay', baslik: 'İçerik Onayı', css: CSS, js: JS, govde: `<div data-mi-detay>${bas('İçerik Onayı', ' ', dg('index.html', 'fa-arrow-left', 'İçeriklere Dön'))}<div data-mi-govde></div></div>` }
];
/* yayındaki hâli: menüsüz sayfa; yönetim paneli de buraya bağlanır. Yalnız yayına girmiş içerik açılır. */
module.exports.dosyalar = M => {
  if (!ICERIK.includes(M.id)) return [];
  const js = [`marka-icerik/${M.id}.js`, 'js/reklam-gb.js', 'js/marka-icerik.js'], ad = ['marka-icerik-ornek', 'reklam-gb', 'marka-icerik'];
  return [...js.map((x, i) => ({ hedef: `cekirdek/js/${ad[i]}.js`, kaynak: 'ortak-v3/' + x })), { hedef: 'cekirdek/css/marka-icerik.css', kaynak: 'ortak-v3/css/marka-icerik.css' }, { hedef: 'assets/marka-icerik', kaynak: `ortak-v3/marka-icerik/gorsel/${M.id}` }, { hedef: 'cekirdek/js/icerik-veren.js', kaynak: 'ortak-v3/reklamveren/icerik-veren.js' }, { hedef: 'icerik/yayin.html', icerik: `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${M.ad}</title>
<link rel="stylesheet" href="../assets/vendor/fontawesome-6.5.2/css/all.min.css">
<link rel="stylesheet" href="../tema/${M.tema}.css" data-tema>
<link rel="stylesheet" href="../cekirdek/css/kabuk.css"><link rel="stylesheet" href="../cekirdek/css/bilesen.css">
<link rel="stylesheet" href="../cekirdek/css/marka-icerik.css?v=${oz(D + 'css/marka-icerik.css')}">
<style>body{background:var(--paper)}.mi-site{max-width:1060px;margin:0 auto;padding:0 20px 64px}.mi-site-ust{display:flex;align-items:center;min-height:72px;margin-bottom:28px;border-bottom:1px solid var(--line);font-size:20px;font-weight:var(--fw-kalin);color:var(--slate)}.mi-icerik h2{font-size:34px}.mi-site .mi-etiketler{margin-bottom:4px}@media(max-width:760px){.mi-icerik h2{font-size:26px}}</style>
</head>
<body>
<div class="mi-site"><header class="mi-site-ust">${M.ad}</header><main id="miYayin"></main></div>
${ad.map((a, i) => `<script src="../cekirdek/js/${a}.js?v=${oz(D + js[i])}"></script>`).join('')}
<script>(function(){var A=window.DadaMI,k=A.bul('${M.id}',new URLSearchParams(location.search).get('id')),K=document.getElementById('miYayin');if(!k||k.durum!=='yayinda'){K.innerHTML='<div class="pnl-empty"><h2>İçerik yayında değil</h2></div>';return}var ic=k.surumler[k.surumler.length-1].ic;document.title=ic.baslik+' · ${M.ad}';K.innerHTML=A.gorunum(k,ic,{vurgu:false})})()</script>
</body>
</html>
` }];
};
