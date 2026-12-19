/* Reklam veren paneli · Performansım, Raporlarım, Rapor (madde 112).
   Sayfa parçaları, hesap ve çizim yönetim panelinin rapor motorundandır (ortak-v3/rapor); burada hesap yoktur.
   module.exports(M)          → üç sayfa
   module.exports.dosyalar(M) → veri/rapor/<veren>.js (yalnız o markanın kampanya ve görünür raporları), rapor PDF'leri (yalnız görüntülenir; dışa aktarma yok), motor kopyaları
   module.exports.raporlar(M, ad) → o markanın görebildiği raporların özeti */
const fs = require('fs'), path = require('path'), vm = require('vm');
const B = path.resolve(__dirname, '../..') + '/', RD = B + 'ortak-v3/rapor/';
const { parca: P } = require('../rapor/sayfa.cjs'), { e, ik } = P;
const GORUNUR = ['Gönderildi', 'Gönderim sırasında'];   /* gönderildi ya da onaylandı; taslak ve gönderilemeyen yönetimin işidir */
/* yer adı öbür sayfalarla aynı yazılır (veri.cjs) */
const yer = s => { const d = require('./veri.cjs').yerDuz; return d ? d(s) : s; };
const oku = p => fs.readFileSync(p, 'utf8'), V = M => require('../rapor/veri/' + M.id + '.cjs');
const kucuk = {}; const ek = M => { if (!(M.id in kucuk)) { const w = { window: {} }; vm.runInNewContext(oku(B + M.id + '-admin-v3/assets/ornek-raporlar/reklam-rapor-veri.js'), w); kucuk[M.id] = w.window.RAPOR_EK; } return kucuk[M.id]; };
/* alt marka adıyla açılmış kampanya da o reklam verenindir (Pin Drinks → PIN) */
const ust = {}; const sahip = (M, ad) => { if (!ust[M.id]) { const w = { window: {} }; vm.runInNewContext(oku(B + M.id + '-admin-v3/veri/reklam-markalar.js'), w); ust[M.id] = Object.fromEntries(w.window.KB_REKLAM.markalar.map(x => [x.ad, x.veren])); } return ust[M.id][ad] || ad; };
const rapZaman = r => r.olusturuldu.replace(/(\d\d)\.(\d\d)\.(\d{4}) (.*)/, '$3$2$1$4');
/* tanım ve kural metinleri yönetimle aynı; kampanya → reklam, kreatif → reklam görseli (RP.soz) */
const soz = m => soz.rp ? soz.rp(m) : (soz.rp = motorKur({ verenKipi: 1, reklam: { kampanyalar: [] } }).soz)(m);

/* tek markanın verisi: başka markanın adı, kampanyası ya da sayısı girmez; gizli raporun kimliği de yazılmaz */
function veri1(M, ad, id) {
  const v = V(M), RK = v.reklam, kmp = RK.kampanyalar.filter(k => k.veren === ad || sahip(M, k.veren) === ad), ids = kmp.map(k => k.id), al = {};
  const rap = RK.raporlar.filter(r => ids.includes(r.kampanya) && GORUNUR.includes(r.durum)).sort((a, b) => rapZaman(b) < rapZaman(a) ? -1 : 1);
  const kendi = o => o && Object.fromEntries(Object.entries(o).filter(([k]) => ids.includes(k)));
  kmp.forEach(k => (k.kreatif || []).forEach(x => { al[x.alan] = [yer(RK.alanlar[x.alan][0]), RK.alanlar[x.alan][1]]; }));
  const reklam = { yol: '../veri/rapor/' + id + '/', kampanyalar: RK.toplam ? kmp.map(k => ({ ...k, yer: yer(k.yer) })) : kmp, raporlar: rap.map(r => { const x = { ...r }; delete x.durum; if (r.olcum) x.olcum = kendi(r.olcum); return x; }) };
  if (RK.toplam) {
    const ilk = kmp.map(k => k.bas).sort()[0], bit = [...new Map(RK.raporlar.filter(r => !r.ara && r.bit >= ilk).map(r => [r.bit, r])).values()];
    Object.assign(reklam, { toplam: 1, donemler: bit.map(r => ({ bit: r.bit, olcum: kendi(r.olcum) })) });
  } else Object.assign(reklam, { alanlar: al, dagilim: RK.dagilim, icerik: RK.icerik });
  const cikti = { verenKipi: 1, veren: ad, ad: v.ad, marka: v.marka, uyelikNotu: v.uyelikNotu, reklam };
  let EK = null;
  if (RK.toplam) {
    const E = ek(M), kr = (E.kreatif || []).filter(k => (k.marka === ad || sahip(M, k.marka) === ad) && k.durum !== 'Taslak'), kk = (E.kampanya || []).filter(k => (k.veren === ad || sahip(M, k.veren) === ad) && k.durum !== 'Taslak'), kod = new Set([...kr.map(k => k.alan), ...kk.flatMap(k => k.yer)]);
    EK = { alan: Object.fromEntries(Object.entries(E.alan).filter(([k]) => kod.has(k)).map(([k, x]) => [k, yer(x)])), kampanya: kk, kreatif: kr.map(k => ({ ...k, yer: yer(k.yer) })), nokta: (E.nokta || []).filter(n => kr.some(k => k.id === n.kreatif)) };
  }
  return { cikti, EK, rap };
}
const motorKur = cikti => { const w = { RAPOR: cikti }; const s = { window: w, document: { documentElement: { hasAttribute: () => true } } }; vm.runInNewContext(oku(RD + 'rapor.js'), s); return w.RP; };
function raporlar(M, ad) {
  const { cikti, rap } = veri1(M, ad, 'x'); if (!rap.length) return []; const RP = motorKur(cikti);
  return rap.map(r => { const x = RP.hesap.rapor(r.kampanya, r.bas, r.bit); return { id: r.id, ad: x.ad + ' · ' + RP.aralik(RP.gun(r.bas), RP.gun(r.bit)), bas: r.bas, bit: r.bit, kampanya: r.kampanya, kampanyaKod: x.kod, g: x.ozet.g, t: x.ozet.t, hazir: r.olusturuldu }; });
}
/* PDF üretimi için: görünür her rapor, yalnız kendi hesabının verisiyle */
const pdfVerisi = M => { const RK = V(M).reklam; return RK.raporlar.filter(r => GORUNUR.includes(r.durum)).map(r => ({ r, veri: veri1(M, sahip(M, RK.kampanyalar.find(k => k.id === r.kampanya).veren), 'x').cikti })); };
const MOTOR = [['cekirdek/js/', ['rapor.js', 'reklam-rapor-ek.js', 'rapor-sekme.js', 'rapor-veren.js']], ['cekirdek/css/', ['rapor.css', 'reklam-rapor-ek.css', 'rapor-sekme.css']]];
function dosyalar(M) {
  const L = MOTOR.flatMap(([k, D]) => D.map(d => ({ hedef: k + d, kaynak: 'ortak-v3/rapor/' + d }))), A = RD + 'veren-pdf/' + M.id + '/';   /* rapor/uret.cjs <marka> --veren-pdf */
  for (const b of M.verenler) {
    const { cikti, EK, rap } = veri1(M, b.ad, b.id);
    L.push({ hedef: 'veri/rapor/' + b.id + '.js', icerik: '/* ÜRETİLMİŞ DOSYA · örnek rapor verisi; gerçek ölçüm değildir. Yalnız bu hesabın kampanya ve raporları. */\nwindow.RAPOR=' + JSON.stringify(cikti) + ';\n' + (EK ? 'window.RAPOR_EK=' + JSON.stringify(EK) + ';\n' : '') });
    for (const r of rap) L.push({ hedef: `veri/rapor/${b.id}/${r.id}.pdf`, icerik: fs.readFileSync(A + r.id + '.pdf') });
  }
  return L;
}

/* oturumdaki markanın dosyası; kimlik adresten değil RV.ben kaydından gelir */
const YUKLE = `(function(){var b=window.RV&&RV.ben;if(b&&/^[a-z0-9-]+$/.test(b.id))document.write('<script src="../veri/rapor/'+b.id+'.js"><\\/script>')})()`;
const css = ['cekirdek/css/rapor.css', 'cekirdek/css/reklam-rapor-ek.css', 'cekirdek/css/rapor-sekme.css'];
/* telefonda süzgeçler alt satıra iner, kenardan taşmaz */
const DAR = '.rp-sayfa[data-rp-canli]>.pnl-card{margin-bottom:16px}@media(max-width:760px){[data-rp-canli] .filter-bar .kb-arac-sag{flex-wrap:wrap;justify-content:flex-start;width:100%;min-width:0}}';
const kampanyaSec = () => `<span data-rv-kampanya style="display:contents">${P.secim('data-suz="kampanya"', 'Reklam', [['', 'Bütün reklamlar']], '', { bos: 'Bütün reklamlar' })}</span>`;
const bagla = (h, i, t, x = '') => `<a class="btn btn-ghost btn-sm" href="${h}"${x}>${ik(i)}${t}</a>`;

module.exports = M => {
  const v = V(M), TP = v.reklam.toplam, EK = TP ? ek(M) : null;
  const durumlar = TP ? [...new Set(v.reklam.kampanyalar.map(k => k.durum))] : [];
  const liste = P.bas('Raporlarım', 'Size gönderilen dönem raporları.', bagla('performans.html', 'fa-chart-line', 'Performansım'))
    + `<section class="pnl-card" id="rpListe" data-liste data-liste-ad="rapor" data-sayfa-boy="20" aria-labelledby="rpListeBas"><h2 class="sr-only" id="rpListeBas">Raporlarım</h2>
<div class="filter-bar"><div class="fb-search">${ik('fa-magnifying-glass')}<label class="sr-only" for="rpAra">Listede ara</label><input id="rpAra" type="search" data-liste-ara placeholder="Reklam ya da dönem ara" autocomplete="off"></div></div>
<div class="ptable-wrap"><table class="ptable"><thead><tr><th class="kb-ana">Rapor</th><th>Gösterim</th><th>Tıklama</th><th class="kb-gizle-t">Hazırlandı</th><th><span class="sr-only">İşlemler</span></th></tr></thead><tbody data-satirlar data-rv-raporlar></tbody><tbody><tr class="kb-bos-satir" hidden><td colspan="5"><div class="pnl-empty"><div class="pe-ico">${ik('fa-magnifying-glass')}</div><h2>Bu aramayla rapor yok</h2><p>Arama metnini kısaltın.</p></div></td></tr></tbody></table></div></section>`;
  const SEK = TP ? [['ozet', 'Özet', 'fa-gauge-high'], ['nerede', 'Nerede ve Kime', 'fa-vector-square'], ['kreatif', 'Reklam Görselleri', 'fa-image'], ['donem', 'Dönemler', 'fa-calendar-days'], ['kampanya', 'Reklamlar', 'fa-bullhorn'], ['olcum', 'Ölçüm Yöntemi', 'fa-ruler']]
    : [['ozet', 'Özet', 'fa-gauge-high'], ['ozet', 'Günlük Grafikler', 'fa-chart-line', 'grafikler'], ['nerede', 'Nerede Görüldü', 'fa-vector-square'], ['kim', 'Kim Gördü', 'fa-users'], ['icerik', 'Hangi İçerikte', 'fa-file-lines'], ['kreatif', 'Reklam Görselleri', 'fa-image'], ['gunluk', 'Günlük Veri', 'fa-calendar-days'], ['olcum', 'Ölçüm Yöntemi', 'fa-ruler']];
  const olcum = P.kart('Tanımlar', `<dl class="rp-tanim">${v.pdf.tanim.map(t => `<div><dt>${e(t[0])}</dt><dd>${e(t[1])}</dd></div>`).join('')}</dl>`, ' dash-row') + P.kart('Ölçüm kuralları', `<ul class="rp-kural">${v.pdf.kural.map(k => `<li>${e(soz(k)).replace('{elenen}', '<span data-rp-elenen></span>')}</li>`).join('')}</ul>`);
  const sekmeler = `<section class="pnl-card" aria-label="Rapor"><div class="sa-form-tabs" role="tablist" aria-label="Rapor bölümleri">${SEK.map((b, i) => `<button type="button" class="sa-form-tab${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-panel="rp-${b[0]}"${b[3] ? ` data-rps-sekme="${b[3]}"` : ''}>${ik(b[2])}${b[1]}</button>`).join('')}</div></section>\n`;
  const paneller = ozet => SEK.filter(b => !b[3]).map((b, i) => `<div class="sa-form-panel" id="rp-${b[0]}" role="tabpanel"${i ? ' hidden' : ''}>${b[0] === 'olcum' ? olcum : b[0] === 'ozet' ? ozet : ''}</div>`).join('\n');
  /* Performansım: raporun bölümleri, seçilen tarih ve reklamla (rapor.js performansVeren, fit'te reklam-rapor-ek.js toplamPerformans) */
  const perf = P.bas('Performansım', 'Reklamlarınız kaç kez görüldü, kaç kez tıklandı?', bagla('index.html', 'fa-file-lines', 'Raporlarım'))
    + `<div class="rp-sayfa" data-sekmeli data-rp="${TP ? 'performans' : 'rapor'}" data-rp-canli><section class="pnl-card" aria-label="Süzgeç"><div class="filter-bar">`
    + (TP ? P.secim('data-rp-sec="donem"', 'Dönem', [['', 'Tüm süre']], '', { bos: 'Tüm süre' }) + kampanyaSec() + P.secim('data-suz="durum"', 'Durum', [['', 'Bütün durumlar'], ...durumlar.map(x => [x, x])], '', { bos: 'Bütün durumlar' }) : P.aralikK(['tum', '7', String(v.orta || 28), '90', 'ay', 'gecen', 'ceyrek', 'ozel'], 'tum', 'rp') + P.karsi() + kampanyaSec())
    + `</div></section>\n` + sekmeler + paneller(TP ? '<div data-rp-ozet></div><div data-rr-kiyas></div>' : '') + '</div>';
  const rapor = P.bas('<span data-rp-veren>Rapor</span>', '<span data-rp-alt></span>', bagla('index.html', 'fa-arrow-left', 'Raporlarım') + bagla('../geri-bildirim/yeni.html', 'fa-comment-dots', 'Geri Bildirim Ver', ' data-rv-gb') + `<a class="btn btn-acc btn-sm" data-rp-pdf target="_blank" rel="noopener" href="#">${ik('fa-file-pdf')}PDF Görüntüle</a>`)
    + `<div class="rp-sayfa" data-sekmeli data-rp="rapor">` + sekmeler + paneller('') + '</div>';
  const VEREN = 'cekirdek/js/rapor-veren.js', MOT = ['cekirdek/js/rapor.js', 'cekirdek/js/reklam-rapor-ek.js'], RSON = TP ? MOT : [...MOT, 'cekirdek/js/rapor-sekme.js'];
  return [
    { dosya: 'rapor/performans.html', kimlik: 'rapor.performans', baslik: 'Performansım', govde: perf, css: [...css, DAR], js: [YUKLE, VEREN], jsSon: RSON },
    { dosya: 'rapor/index.html', kimlik: 'rapor.liste', baslik: 'Raporlarım', govde: liste, css, js: [YUKLE, MOT[0], VEREN] },
    { dosya: 'rapor/rapor.html', kimlik: 'rapor.rapor', baslik: 'Rapor', govde: rapor, css, js: [YUKLE, VEREN], jsSon: RSON }
  ];
};
Object.assign(module.exports, { dosyalar, raporlar, GORUNUR, pdfVerisi });
