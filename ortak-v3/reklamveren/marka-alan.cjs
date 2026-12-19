/* Reklam veren paneli · Hesap Ayarları'ndaki marka alanları (madde 123).
   Alanlar yönetim panelinin Reklam Veren Düzenle formundan okunur: ad, sıra, ipucu, zorunluluk ve sınırlar orada değişince burada da değişir.
   Alınmaz: komisyon, durum, çeviri araçları, Havuzdan Seç, marka grubu, marka kodu (kayıttan sonra değişmez), içerik politikası.
   Değerleri rv-sayfa.js yazar; kayıt RV.markaYaz ile (dis.js). */
const fs = require('fs'), { YOL, sektorler } = require('./veri.cjs'), { ik, esc } = require('./parca.cjs');
const B = require('path').resolve(__dirname, '../..') + '/';
/* yönetimdeki alan kimliği → kayıttaki ad */
const GORSEL = { 'Açık zemin logosu': 'logo', 'Koyu zemin logosu': 'koyu', 'Banner zemini': 'zemin' };
const ALAN = { 'marka-adi': 'ad', 'kisa-ad': 'kisa', kategori: 'kategori', tur: 'tur', sektor: 'sektor', 'web-adresi': 'web', renk: 'renk', 'marka-rengi': 'renk', adres: 'adres', tanitim: 'tanitim' };
function frow(s, i) { /* i konumunu içeren .frow */
  const a = s.lastIndexOf('<div class="frow', i), re = /<div\b|<\/div>/g; let d = 0, m; re.lastIndex = a;
  while ((m = re.exec(s))) { d += m[0] === '</div>' ? -1 : 1; if (!d) return s.slice(a, m.index + 6); }
  throw new Error('marka-alan: kapanmayan alan');
}
function sektorMenu(M) { /* sektor.js ile aynı liste: ad, kısıtlı ve yasak işareti, arama */
  return `<div class="kb-secim" data-alan-id="m-sektor" data-deger="" data-bos="Sektör seçin" data-zorunlu data-zorunlu-metin="Sektör zorunlu."><button type="button" class="kb-secim-btn" data-acilir="rvmSektor" aria-expanded="false" aria-haspopup="listbox" aria-label="Sektör"><span class="ks-deger">Sektör seçin</span>${ik('fa-chevron-down')}</button><div class="pnl-menu kb-secim-menu" id="rvmSektor"><div class="kb-secim-ara">${ik('fa-magnifying-glass')}<input type="search" placeholder="Ara" aria-label="Sektörlerde ara" autocomplete="off"></div><div class="kb-secim-liste" role="listbox">${sektorler(M).map(x => `<button type="button" data-deger="${esc(x.id)}" data-ad="${esc(x.ad)}">${esc(x.ad)}${x.kural ? ' · ' + x.kural : ''}</button>`).join('')}</div><p class="kb-secim-bos" hidden>Eşleşen sektör yok</p></div></div>`;
}
function temizle(h, ad, M) {
  h = h.replace(/<span class="rk-i">[\s\S]*?<\/button><\/span>/g, '').replace(/<div class="pnl-menu rk-b"[\s\S]*?<\/div>/g, '').replace(/<span hidden[^>]*><\/span>/g, '').replace(/<span class="fhint">Paket setleri[^<]*<\/span>/, '')
    .replace(/ (data-havuz|data-cevrilir|data-dil-bagli|data-kayit-adi)(?=[\s>])/g, '').replace(/ (data-ornek|data-canli-ad|name)="[^"]*"/g, '').replace(/ data-alan-id="[^"]*"/g, '')
    .replace(/ is-dolu/g, '').replace(/ class="is-sec"/g, '').replace(/ (id|for|data-acilir)="([^"]*)"/g, (_, a, d) => ` ${a}="rvm-${d}"`)
    .replace(/(<input\b[^>]*?) value="[^"]*"/g, '$1 value=""').replace(/(<textarea\b[^>]*>)[^<]*/, '$1').replace(/<b>\d+ \/ (\d+)<\/b>/, '<b>0 / $1</b>')
    .replace(/<div class="kb-secim"([^>]*?) data-deger="[^"]*"/, '<div class="kb-secim"$1 data-deger=""').replace(/(<span class="ks-deger">)[^<]*/, '$1Seçin').replace(/ data-sayac="(\d+)\|\1"/, ' data-sayac="$1|$1"');
  h = h.replace('Saydam SVG ya da PNG', 'Saydam PNG ya da WebP').replace('sektörde kreatif yayından', 'sektörde reklam yayından'); /* yükleme alanı SVG almaz */
  const mb = /, en çok (\d+) MB/.exec(h); if (mb) h = h.replace(mb[0], '').replace('<div class="ft-medya"', `$& data-sinir="${mb[1]}"`); /* sınırı alanın kendisi yazar ve denetler */
  const zorunlu = /class="zorunlu"/.test(h);
  if (GORSEL[ad]) return h.replace(/<div class="ft-medya"/, m => `${m} data-alan-id="m-${GORSEL[ad]}"${zorunlu && !/ data-zorunlu[ >]/.test(h) ? ` data-zorunlu data-zorunlu-metin="${ad} zorunlu."` : ''}`);
  if (ad === 'sektor') { /* yönetimde sektor.js alanı zorunlu yapar */
    const i = h.indexOf('<div class="kb-secim"'), j = frow(h.slice(i).replace('<div class="kb-secim"', '<div class="frow"'), 0).length + '<div class="kb-secim"'.length - '<div class="frow"'.length;
    h = h.slice(0, i) + sektorMenu(M) + h.slice(i + j); if (!zorunlu) h = h.replace(/(<span class="flabel">Sektör)(<\/span>)/, '$1 <span class="zorunlu">*</span>$2');
    return /class="ferr"/.test(h) ? h : h.replace(/<\/div>$/, `<div class="ferr">${ik('fa-circle-exclamation')}<span>Sektör zorunlu.</span></div></div>`);
  }
  return h.replace(ad === 'tur' ? /<div class="kb-secim"/ : /<(input|textarea)\b/, m => `${m} data-alan-id="m-${ALAN[ad]}"`);
}
module.exports = M => {
  const s = fs.readFileSync(B + M.admin + '/' + YOL[M.id].verenForm, 'utf8'), L = [];
  for (const ad of Object.keys(GORSEL)) L.push([s.indexOf(`data-ft-gorsel data-ad="${ad}"`), ad, 'gorsel']);
  for (const ad of Object.keys(ALAN)) { const i = s.indexOf(`data-alan-id="${ad}"`); if (i > -1) L.push([i, ad, 'kunye']); }
  if (L.some(x => x[0] < 0)) throw new Error('marka-alan: görsel alanı bulunamadı');
  for (const z of ['marka-adi', 'sektor', 'web-adresi', 'tanitim']) if (!L.some(x => x[1] === z)) throw new Error('marka-alan: alan yok: ' + z);
  const al = t => L.filter(x => x[2] === t).sort((a, b) => a[0] - b[0]).map(x => temizle(frow(s, x[0]), x[1], M)).join('\n');
  return { gorsel: al('gorsel'), kunye: al('kunye') };
};
