/* Reklam veren paneli · marka bilgisi, menü, üst bar ve sayfa kabuğu (madde 112). Kullanan: uret.cjs */
const MARKA = {
  gastro: { id: 'gastro', ad: 'DadaGastro', alan: 'dadagastro.com', site: 'https://dadagastro.com', tema: 'dadagastro', temaEk: ['tema/dadagastro-ek.css'], kaynakCss: [], varsayilan: 'a101', da: 'DadaGastro’da' },
  gourmet: { id: 'gourmet', ad: 'DadaGourmet', alan: 'dadagourmet.com', site: 'https://dadagourmet.com/', tema: 'dadagourmet', temaEk: [], kaynakCss: ['gourmet-olcu'], varsayilan: 'kiyi-zeytinyagi', da: 'DadaGourmet’de' },
  fit: { id: 'fit', ad: 'DadaFit', alan: 'dadafit.com.tr', site: 'https://dadafit.com.tr/', tema: 'dadafit', temaEk: [], kaynakCss: [], varsayilan: 'nike', da: 'DadaFit’te' },
  diet: { id: 'diet', ad: 'Dada Diet', alan: 'dadadiet.com', site: 'https://dadadiet.com/', tema: 'dadadiet', temaEk: [], kaynakCss: [], varsayilan: 'eti-lifalif', da: 'Dada Diet’te' }
};
Object.values(MARKA).forEach(m => { m.admin = m.id + '-admin-v3'; m.panel = m.id + '-reklamveren-v3'; });
const ETIKET = 'İş Birliği';

/* [kimlik, ad, ikon, dosya, sayaç?] */
const MENU = [
  { tek: ['genel-bakis.ana', 'Genel Bakış', 'fa-gauge-high', 'genel-bakis/index.html'] },
  { grup: 'reklam', ad: 'Reklamlar', satir: [['reklam.kampanyalar', 'Reklamlarım', 'fa-bullhorn', 'reklam/index.html'], ['reklam.gorseller', 'Reklam Görsellerim', 'fa-images', 'reklam/gorseller.html']] },
  { grup: 'rapor', ad: 'Raporlar', satir: [['rapor.performans', 'Performansım', 'fa-chart-line', 'rapor/performans.html'], ['rapor.liste', 'Raporlarım', 'fa-file-lines', 'rapor/index.html']] },
  { grup: 'geri-bildirim', ad: 'İletişim', satir: [['geri-bildirim.liste', 'Geri Bildirimlerim', 'fa-comment-dots', 'geri-bildirim/index.html', 'gb']] },
  { grup: 'hesap', ad: 'Hesap', satir: [['hesap.kunye', 'Marka Künyesi', 'fa-id-card', 'hesap/kunye.html'], ['hesap.temsilciler', 'Temsilciler', 'fa-address-book', 'hesap/temsilciler.html'], ['hesap.profil', 'Hesap Ayarları', 'fa-user-gear', 'hesap/profil.html']] }
];
/* İçerik Onayları yalnız bu markalarda (madde 126) */
const ICERIK = ['gastro'];
const menusu = M => MENU.map(g => g.grup === 'reklam' && ICERIK.includes(M.id) ? { ...g, satir: [...g.satir, ['icerik.liste', 'İçerik Onayları', 'fa-file-circle-check', 'icerik/index.html', 'mi']] } : g);
/* menüde kendi satırı olmayan sayfa → işaretlenecek satır */
const UST = { 'icerik.detay': 'icerik.liste', 'reklam.kampanya': 'reklam.kampanyalar', 'reklam.gorsel': 'reklam.gorseller', 'rapor.rapor': 'rapor.liste', 'hesap.bildirimler': 'hesap.profil', 'geri-bildirim.yeni': 'geri-bildirim.liste', 'geri-bildirim.detay': 'geri-bildirim.liste', 'geri-bildirim.kayit': 'geri-bildirim.liste' };

const ik = (a, ek = '') => `<i class="fa-solid ${a}${ek}" aria-hidden="true"></i>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kokten = d => '../'.repeat(d.split('/').length - 1);
/* k: sayfanın köke göre ön eki ('../'); aynı klasördeki dosyaya kısa yol gerekmez */
function satir(s, k) {
  return `<a class="sa-mlink" href="${k}${s[3]}" data-sayfa="${s[0]}" data-roller="super" data-tip="${s[1]}">${ik(s[2])}<span class="ml-ad">${s[1]}</span>${s[4] ? `<span class="pl-cnt" data-rv-say="${s[4]}" hidden></span>` : ''}</a>`;
}
function menu(M, k) {
  return `<nav class="sa-menu" id="saMenu" aria-label="Ana menü"><div class="sa-menu-head"><a class="kb-logo-bag" href="${k}genel-bakis/index.html" aria-label="${M.ad} ${ETIKET}"><span class="kb-logo"></span><span class="kb-logo-isaret"></span></a><span class="dp-marka-ek">${ETIKET}</span></div><div class="sa-mnav">`
    + menusu(M).map(g => g.tek ? satir(g.tek, k) : g.satir.length === 1 ? satir(g.satir[0], k) : `<div class="sa-mgrp" data-grup="${g.grup}"><button class="sa-msec" type="button" aria-expanded="true">${g.ad}${ik('fa-chevron-down')}</button><div class="sa-mgrp-list"><div>${g.satir.map(s => satir(s, k)).join('')}</div></div></div>`).join('')
    + `</div><div class="sa-menu-foot"><a class="sa-mlink" href="${k}hesap/cikis.html" data-cikis data-tip="Çıkış">${ik('fa-right-from-bracket')}<span class="ml-ad">Çıkış</span></a><a class="sa-sig" href="https://gaviaworks.com" target="_blank" rel="noopener" aria-label="Gaviaworks" data-tip="Gaviaworks"><img src="${k}assets/gavia-isaret.png" alt=""></a></div></nav><button class="sa-divider" id="saDivider" type="button" aria-controls="saMenu" aria-label="Menüyü daralt"><span class="sa-grip" aria-hidden="true"></span></button>`;
}
function ust(M, k) {
  return `<header class="pnl-top"><button class="pnl-burger" id="pnlBurger" type="button" aria-label="Menüyü aç">${ik('fa-bars')}</button><div class="pnl-search" role="search">${ik('fa-magnifying-glass')}<label class="sr-only" for="pnlAra">Panelde ara</label><input id="pnlAra" type="search" placeholder="Reklam, görsel ya da ekran ara…" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="araSonuc"><kbd>⌘K</kbd><div class="pnl-menu kb-ara-sonuc" id="araSonuc" role="listbox" aria-label="Arama sonuçları"></div></div>`
    + `<div class="pnl-top-tools"><a class="pnl-bell kb-site" href="${M.site}" target="_blank" rel="noopener" data-tip="Siteyi görüntüle" aria-label="Siteyi görüntüle">${ik('fa-globe')}</a>`
    + `<div class="kb-bld-kap"><button class="pnl-bell" type="button" data-acilir="bildirimMenu" aria-expanded="false" aria-haspopup="true" data-tip="Bildirimler" aria-label="Bildirimler">${ik('fa-bell')}<span class="pb-dot" hidden></span></button><div class="pnl-menu kb-bildirim" id="bildirimMenu" role="menu"><div class="kb-bld-bas"><b>Bildirimler</b><span class="kb-bld-say"></span><button type="button" class="kb-bld-oku" data-bld-oku>Tümünü okundu say</button></div><div class="kb-bld-liste" data-rv-zil></div><a class="kb-bld-alt" href="${k}hesap/bildirimler.html">Bütün bildirimler${ik('fa-arrow-right')}</a></div></div>`
    + `<div class="kb-hesap"><button class="pnl-me" type="button" data-acilir="hesapMenu" aria-expanded="false" aria-haspopup="true"><span class="pm-ava" id="pmAva"></span><span class="pm-id"><span class="pm-name" id="pmName"></span><span class="pm-role" id="pmRole"></span></span>${ik('fa-chevron-down')}</button><div class="pnl-menu" id="hesapMenu" role="menu"><div class="pmenu-head"><b id="pmMenuAd"></b><span id="pmMenuEposta"></span></div><a href="${k}hesap/profil.html">${ik('fa-user-gear')}Hesap Ayarları</a><a href="${k}hesap/kunye.html">${ik('fa-id-card')}Marka Künyesi</a><a class="kb-yalniz-tel" href="${M.site}" target="_blank" rel="noopener">${ik('fa-globe')}Siteyi görüntüle</a><div class="pmenu-div"></div><a class="danger" href="${k}hesap/cikis.html" data-cikis>${ik('fa-right-from-bracket')}Çıkış</a></div></div></div></header>`;
}
const girisYan = M => `<aside class="kb-giris-marka" aria-label="${M.ad} ${ETIKET}"><span class="dp-marka-satir"><span class="kb-logo" role="img" aria-label="${M.ad}"></span><span class="dp-marka-ek">${ETIKET}</span></span><div><h2>İş birliğin ${M.da} nasıl gidiyor, tek ekranda gör.</h2><p>Reklamlarını ve görsellerini incele, raporlarını gör, reklamın hakkında geri bildirim ver.</p></div><p>Yalnız ${M.ad} ile iş birliği yapan işletmeler içindir.</p></aside>`;

/* ?v= uret.cjs'te eklenir: yollar {{k}} ile köke bağlanır */
function cssListe(M) { return ['assets/vendor/fontawesome-6.5.2/css/all.min.css', `tema/${M.tema}.css`, 'cekirdek/css/kabuk.css', 'cekirdek/css/bilesen.css', 'cekirdek/css/fit-ek.css', ...M.temaEk, ...M.kaynakCss.map(x => `cekirdek/css/${x}.css`), 'cekirdek/css/tarih-sec.css', 'cekirdek/css/revize.css', 'cekirdek/css/v3.css', 'cekirdek/css/dis.css']; }
const JS_ON = ['cekirdek/js/kayit.js', 'cekirdek/js/erken.js', 'cekirdek/js/dis.js'];
const jsVeri = M => ['cekirdek/js/reklam-gb.js', ...(ICERIK.includes(M.id) ? ['cekirdek/js/marka-icerik-ornek.js', 'cekirdek/js/marka-icerik.js'] : [])];
const JS_SON = ['kabuk', 'bilesen', 'tarih-sec', 'form', 'alan', 'kirp', 'satir', 'medya', 'v3'].map(x => `cekirdek/js/${x}.js`);
const liste = x => x == null ? [] : Array.isArray(x) ? x : [x];
const dosyaMi = x => /^[\w./-]+\.(css|js)$/.test(x);

function sayfa(M, s, v) {
  const k = kokten(s.dosya), L = p => `<link rel="stylesheet" href="${k}${p}${v(p)}"${/^tema\/[a-z]+\.css$/.test(p) ? ' data-tema' : ''}>`, J = p => `<script src="${k}${p}${v(p)}"></script>`;
  const cssEk = liste(s.css), jsEk = liste(s.js), jsSon = liste(s.jsSon), jsParca = x => dosyaMi(x) ? J(x) : `<script>${x}</script>`;
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(s.baslik)} · ${M.ad} ${ETIKET} Paneli</title>
${cssListe(M).map(L).join('\n')}
${cssEk.map(x => dosyaMi(x) ? L(x) : `<style>${x}</style>`).join('\n')}
${JS_ON.map(J).join('')}<script>RV.kur()</script>
</head>
<body${s.giris ? ' class="kb-giris-sayfa"' : ''} data-sayfa="${s.kimlik}"${UST[s.kimlik] || s.ust ? ` data-menu-ust="${s.ust || UST[s.kimlik]}"` : ''}>
${s.giris ? girisYan(M) + '\n<main class="kb-giris" id="icerik">\n' + s.govde + '\n</main>' : `<div class="sa-app">
${menu(M, k)}
<div class="pnl-overlay" id="pnlOverlay"></div>
${ust(M, k)}
<main class="pnl-main" id="icerik">
${s.govde}
</main>
</div>`}
${[...jsVeri(M).map(J), ...jsEk.map(jsParca), ...JS_SON.map(J), ...jsSon.map(jsParca)].join('\n')}
</body>
</html>
`.replace(/\n{2,}/g, '\n');
}
function kayit(M, sayfalar) {
  const s = {}, gr = {}; menusu(M).forEach(g => (g.tek ? [g.tek] : g.satir).forEach(x => { s[x[0]] = { baslik: x[1], ikon: x[2], modul_ad: g.tek ? g.tek[1] : g.ad, hazir: true, acik: true, roller: ['super'] }; }));
  sayfalar.forEach(x => { if (!s[x.kimlik] && !x.giris) { const u = s[x.ust || UST[x.kimlik]]; s[x.kimlik] = { baslik: x.baslik, ikon: 'fa-file', modul_ad: u ? u.modul_ad : 'Hesap', hazir: true, acik: true, roller: ['super'] }; } });
  return '/* ÜRETİLMİŞ DOSYA · kaynak: ortak-v3/reklamveren/kabuk.cjs */\nwindow.PANEL = ' + JSON.stringify({ proje_adi: M.ad, menu: { katlanir: true, etkin_grup_acik: true, durumu_hatirla: true, daraltma: 'ikon' }, roller: { super: { ad: ETIKET, izin_gruplari: ['*'] } }, rol_degistirici: ['super'], etkilesim: { satir: 'sayfa', kucuk_tanim: 'cekmece', onay: 'pencere' }, personalar: { super: { ad: '', bas_harf: '', unvan: '', eposta: '' } }, medya: {}, sayfalar: s }, null, 1) + ';\n';
}
module.exports = { MARKA, MENU, ICERIK, UST, ETIKET, sayfa, kayit, ik, esc, kokten };
