/* Reklam veren paneli · Genel Bakış, Kampanyalarım, Kampanya, Reklam Görsellerim, Reklam Görseli (madde 112). İçerik rv-sayfa.js'te. */
const { ik, dg, bas, secim, liste, kart, tumu } = require('./parca.cjs'), { ICERIK } = require('./kabuk.cjs');
const JS = ['cekirdek/js/rv-sayfa.js'], OZ = { css: ['cekirdek/css/reklam.css'], js: JS, jsSon: ['cekirdek/js/reklam.js'] }; /* reklam.js önizlemeyi gövdedeki alanlardan kurar */
const gbYeni = ek => dg('../geri-bildirim/yeni.html', 'fa-comment-dots', 'Geri Bildirim Ver', 1, ek || '');

module.exports = M => [
  { dosya: 'genel-bakis/index.html', kimlik: 'genel-bakis.ana', baslik: 'Genel Bakış', js: JS, govde: bas('Genel Bakış', '<span data-rv="tarih"></span> · <span data-rv="ad"></span>', dg('../rapor/performans.html', 'fa-chart-line', 'Performansım') + gbYeni())
    + '<div class="kpi-grid" data-rv="kutular"></div>'
    + (ICERIK.includes(M.id) ? '<div data-rv="onay-kap" hidden>' + kart('fa-file-circle-check', 'Onayınızı Bekleyen İçerikler', '<div class="act-list" data-rv="onay"></div>', tumu('../icerik/index.html')) + '</div>' : '')
    + '<div class="dash-2">' + kart('fa-bullhorn', 'Yayındaki Reklamlar', '<div class="act-list" data-rv="yayinda"></div>', tumu('../reklam/index.html')) + kart('fa-hourglass-half', 'Bitişi Yaklaşanlar', '<div class="act-list" data-rv="biten"></div>') + '</div>'
    + '<div class="dash-2">' + kart('fa-comment-dots', 'Son Geri Bildirimler', '<div class="act-list" data-rv="gb"></div>', tumu('../geri-bildirim/index.html')) + kart('fa-file-lines', 'Son Raporlar', '<div class="act-list" data-rv="rapor"></div>', tumu('../rapor/index.html')) + '</div>' },
  { dosya: 'reklam/index.html', kimlik: 'reklam.kampanyalar', baslik: 'Reklamlarım', js: JS, govde: bas('Reklamlarım', '', gbYeni())
    + liste({ id: 'rvKampanya', ad: 'kampanya', baslik: 'Reklam listesi', ara: 'Reklam ara', sekme: [['yayinda', 'Yayında'], ['sirada', 'Sırada'], ['bitti', 'Bitti']], sutun: [['Reklam', 'kb-ana'], ['Tarih', 'kb-gizle-m'], ['Gösterim', 'rv-say'], ['Tıklama', 'rv-say kb-gizle-m'], ['Tıklanma oranı', 'rv-say kb-gizle-m'], ['Durum', 'kb-gizle-t']] }) },
  { dosya: 'reklam/kampanya.html', kimlik: 'reklam.kampanya', baslik: 'Reklam', ...OZ, govde: bas('Reklam', '<span data-rv="ad"></span>', dg('index.html', 'fa-arrow-left', 'Reklamlarım') + gbYeni(' data-rv="gbver"'))
    + '<div class="form-layout rv-yerlesim"><div class="rv-ana">'
    + kart('fa-chart-simple', 'Gidişat', '<div class="pc-body" data-rv="gidis"></div>', tumu('../rapor/performans.html', 'Performansım'))
    + kart('fa-images', 'Reklam Görselleri', '<div class="pc-body" data-rv="gorsel"></div>')
    + kart('fa-location-dot', 'Yayınlandığı Yerler', '<div data-rv="yer"></div>')
    + '</div><aside class="side-card">' + kart('fa-circle-info', 'Reklam Bilgileri', '<div class="pc-body" data-rv="bilgi"></div>') + kart('fa-file-lines', 'Raporlar', '<div class="act-list" data-rv="rapor"></div>') + kart('fa-comment-dots', 'Geri Bildirimler', '<div class="act-list" data-rv="gb"></div>') + '</aside></div>' },
  { dosya: 'reklam/gorseller.html', kimlik: 'reklam.gorseller', baslik: 'Reklam Görsellerim', ...OZ, govde: bas('Reklam Görsellerim', '', gbYeni())
    + `<div data-rv="govde"><div class="rv-suz"><div class="chips" role="tablist" aria-label="Duruma göre" data-rv="sekme"></div>${secim('data-rv="kampanyaSuz"', 'Reklam', [['', 'Tümü']])}</div><div class="rv-izgara" data-rv="izgara"></div><section class="pnl-card" data-rv="bos" hidden></section></div>` },
  { dosya: 'reklam/gorsel.html', kimlik: 'reklam.gorsel', baslik: 'Reklam Görseli', ...OZ, govde: bas('Reklam Görseli', '<span data-rv="ad"></span>', dg('gorseller.html', 'fa-arrow-left', 'Reklam Görsellerim'))
    + '<div class="form-layout rv-yerlesim"><div class="rv-ana"><section class="pnl-card" data-rv="onizleme" aria-label="Sitede nasıl duruyor"></section></div><aside class="side-card">'
    + kart('fa-circle-info', 'Görsel Bilgileri', '<div class="pc-body" data-rv="bilgi"></div>') + kart('fa-comment-dots', 'Geri Bildirimler', `<div class="act-list" data-rv="gb"></div><div class="pc-body rv-gbver"><a class="btn btn-acc" data-rv="gbver" href="../geri-bildirim/yeni.html">${ik('fa-comment-dots')}Bu Görsel İçin Geri Bildirim Ver</a></div>`) + '</aside></div>' }
];
module.exports.dosyalar = () => [{ hedef: 'cekirdek/js/rv-sayfa.js', kaynak: 'ortak-v3/reklamveren/rv-sayfa.js' }];
