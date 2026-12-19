/* Reklam veren paneli · kayıtlar (madde 112). Yönetim panelindeki listelerden okur, uydurmaz.
   Kaynak: reklam veren listesi, kampanya listesi, kreatif listesi (satırlar), veri/reklam-onizleme.js, veri/reklam-markalar.js, marka formundaki örnek kayıt, rapor verisi.
   Sayılar: rapor verisi olan kampanyada rapor motorunun (RP.hesap) ilk ölçümden düne toplamı, Performansım ile aynı; olmayanda yönetim kampanya listesindeki sayı.
   oku(M) → [{ id, adminId, ad, … }]. Komisyon, fiyat, pay, iç not ve "demo" işareti okunmaz. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const B = path.resolve(__dirname, '../..') + '/';
const coz = s => String(s || '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const duz = s => coz(String(s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const nit = (s, a) => { const m = new RegExp('\\b' + a + '="([^"]*)"').exec(s); return m ? coz(m[1]) : ''; };
const kucuk = s => String(s || '').toLocaleLowerCase('tr').trim();
const slug = s => kucuk(s).replace(/[çğıöşü]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }[c])).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tire = s => (!s || /^[—–-]$/.test(s) ? '' : s);
const sayi = s => { const m = /^[\d.]+/.exec(String(s || '').trim()); return m ? +m[0].replace(/\./g, '') : null; };

const YOL = {
  gastro: { veren: 'moduller/reklam-satis/index.html', verenForm: 'moduller/reklam-satis/veren.html', kampanya: 'moduller/site/reklam.html', kampanyaForm: 'moduller/site/reklam-kampanya.html', kreatif: 'moduller/reklam-satis/kreatifler.html' },
  gourmet: { veren: 'moduller/reklam/verenler.html', verenForm: 'moduller/reklam/veren.html', kampanya: 'moduller/site/reklam.html', kampanyaForm: 'moduller/site/reklam-kampanya.html', kreatif: 'moduller/reklam/kreatifler.html' },
  fit: { veren: 'moduller/reklam/verenler.html', verenForm: 'moduller/reklam/veren.html', kampanya: 'moduller/site/reklam.html', kampanyaForm: 'moduller/site/reklam-kampanya.html', kreatif: 'moduller/reklam/kreatifler.html' },
  diet: { veren: 'moduller/site/reklam-verenler.html', verenForm: 'moduller/site/reklam-veren-form.html', kampanya: 'moduller/site/reklam.html', kampanyaForm: 'moduller/site/reklam-kampanya-form.html', kreatif: 'moduller/site/reklam-kreatifler.html' }
};
/* kampanya kaydında adı olmayan taslaklar: adı yönetim panelinin marka sayfasında yazıyor */
const ADSIZ = { 'hasat-on-gosterim': 'Hasat Ön Gösterim', 'firin-sabahlari': 'Fırın Sabahları' };

function pencere(dosya) { const w = {}; new Function('window', fs.readFileSync(dosya, 'utf8'))(w); return w; }
/* tablo satırları: { tr: açılış etiketi, h: [hücre html], id } */
function satirlar(dosya) {
  const s = fs.readFileSync(dosya, 'utf8');
  return (s.match(/<tr\b[^>]*\bdata-satir="[^"]*"[^>]*>[\s\S]*?<\/tr>/g) || []).map(r => ({ tr: /^<tr[^>]*>/.exec(r)[0], id: nit(/^<tr[^>]*>/.exec(r)[0], 'data-satir'), href: nit(/^<tr[^>]*>/.exec(r)[0], 'data-href'), h: (r.match(/<td\b[^>]*>[\s\S]*?<\/td>/g) || []), ham: r }));
}
function basliklar(dosya) { const s = fs.readFileSync(dosya, 'utf8'), t = /<thead>[\s\S]*?<\/thead>/.exec(s); return (t ? t[0].match(/<th\b[^>]*>[\s\S]*?<\/th>/g) : []).map(duz); }
function hucre(r, bas, ad) { const i = bas.indexOf(ad); return i < 0 ? '' : r.h[i] || ''; }
function alanlar(dosya) { /* formda hazır duran örnek kayıt */
  const s = fs.readFileSync(dosya, 'utf8'), o = {}, re = /<(input|textarea|div)\b([^>]*\bdata-alan-id="([^"]*)"[^>]*)>([^<]*)/g; let m;
  while ((m = re.exec(s))) if (!(m[3] in o)) o[m[3]] = m[1] === 'textarea' ? coz(m[4]).trim() : nit(m[2], 'value') || nit(m[2], 'data-deger');
  return o;
}
function adDuzelt(s) { return String(s || '').replace(/\s*\(demo\)\s*$/i, '').replace(/pop-up'ı/i, 'Penceresi').replace(/ · side demosu$/i, ' · Yan kart').replace(/ · standart biçim demosu$/i, ' · Standart reklam').trim(); }
function olcuDuz(s) { /* ölçü yazısı: iç ekip dili → sade */
  s = tire(s); if (!s || /^görselsiz$/i.test(s)) return '';
  return s.replace(/Masaüstü ([^·]+) · Mobil (.+)/, (_, a, b) => `Masaüstü ${olcuDuz(a.trim())} · Telefon ${olcuDuz(b.trim())}`)
    .replace(/Komşu kart[^·]*|Organik kart[^·]*|Komşu [a-zçğıöşü]+ kartı/g, 'Yanındaki kartlarla aynı').replace(/Kapsayıcı oranı|Kapsayıcı genişliği/g, 'Tam genişlik').replace(/Kapsayıcı ×/g, 'Tam genişlik ×').replace(/Kolon; çeşide göre/g, 'Sütun genişliği').replace(/Kolon ×/g, 'Sütun genişliği ×').replace(/Kolon \/ ([\d:]+) medya/g, 'Sütun genişliği, $1 görsel').replace(/Kolon( genişliği)?/g, 'Sütun genişliği').replace(/(\d+)\s*×\s*(\d+)\b(?!\s*px)/g, '$1×$2 px').replace(/(\d+)\s*×\s*(\d+) px/g, '$1×$2 px').replace(/popover /g, '').replace(/ \(dikey kırpım\)/, '').trim();
}
/* yer adı: iç ekip dili → sade (rapor sayfaları da kullanabilir) */
const yerDuz = s => String(s || '').replace(/native kart/gi, 'Liste arası kart').replace(/Leaderboard/g, 'Geniş bant').replace(/Dönüşümlü creative/gi, 'Dönüşümlü reklam').replace(/Pop-up/g, 'Açılır pencere').replace(/^Standart katman · /, 'Bütün sayfalar · ').replace(/^Genel yerleşim · /, 'Bütün sayfalar · ').replace(/ modülü$/, '').replace(/Alt yapışkan ba(nt|r)/g, 'Altta sabit bant').replace(/Yapışkan yan kart/g, 'Yanda sabit kart').replace(/(Sağ|Sol) yapışkan/g, (_, y) => (y === 'Sağ' ? 'Sağda' : 'Solda') + ' sabit kart');
const DURUM = { yayinda: ['Yayında', 'ok'], planlandi: ['Planlandı', 'info'], onay: ['Onay bekliyor', 'wait'], durduruldu: ['Durduruldu', 'off'], tamamlandi: ['Tamamlandı', 'off'], reddedildi: ['Onaylanmadı', 'warm'], taslak: ['Hazırlanıyor', 'wait'] };
const durumAnahtar = s => ({ 'yayında': 'yayinda', 'planlandı': 'planlandi', 'onay bekliyor': 'onay', 'durduruldu': 'durduruldu', 'tamamlandı': 'tamamlandi', 'reddedildi': 'reddedildi', 'taslak': 'taslak' }[kucuk(s)] || '');

function oku(M, bugun) {
  const A = B + M.admin + '/', Y = YOL[M.id], oz = pencere(A + 'veri/reklam-onizleme.js').KB_REKLAM_ONIZLEME, mk = pencere(A + 'veri/reklam-markalar.js').KB_REKLAM;
  const formVeren = alanlar(A + Y.verenForm), formKamp = alanlar(A + Y.kampanyaForm);
  const bV = basliklar(A + Y.veren), bK = basliklar(A + Y.kampanya), bG = basliklar(A + Y.kreatif);
  const rapor = (() => { try { const p = B + 'ortak-v3/rapor/veri/' + M.id + '.cjs'; delete require.cache[require.resolve(p)]; return require(p).reklam; } catch (e) { return { kampanyalar: [], raporlar: [] }; } })();

  /* alt marka adı → reklam veren (A101 Kapıda → A101) */
  const ust = {}; mk.markalar.forEach(x => { ust[kucuk(x.ad)] = x.veren; });
  const V = satirlar(A + Y.veren).filter(r => !/data-durum="arsiv"/.test(r.tr)).map(r => {
    const ad = nit(r.tr, 'data-baslik'), adminId = M.id === 'gastro' ? r.id.replace(/^rv-/, '') : r.id, x = mk.markalar.filter(m => kucuk(m.ad) === kucuk(ad))[0] || {}, alt = (/class="rcp-by">([\s\S]*?)<\/div>/.exec(r.h[0] || '') || [])[1];
    const ds = duz(hucre(r, bV, 'Durum')), arsiv = /arşiv/i.test(ds);
    return { id: M.id === 'gastro' ? slug(ad) : r.id, adminId, ad, web: /^[\w.-]+\.[a-z]{2,}$/i.test(duz(alt)) ? 'https://www.' + duz(alt).replace(/^www\./, '') : '', tur: duz(hucre(r, bV, 'Tür')) || '', sektor: duz(hucre(r, bV, 'Sektör')), kategori: M.id === 'fit' ? duz(alt) : '', renk: x.renk || '', logo: x.logo ? { ad: x.logo } : '', koyu: '', zemin: x.zemin ? { ad: x.zemin } : '', durum: arsiv ? 'Arşivde' : /pasif/i.test(ds) ? 'Pasif' : 'Etkin', tanitim: '', adres: M.id === 'fit' ? '' : slug(ad), temsilciler: [], kampanyalar: [], gorseller: [], raporlar: [], raporOzet: [] };
  }).filter(v => v.durum !== 'Arşivde');
  const sahip = ad => { const k = kucuk(ad), u = ust[k]; return V.filter(v => kucuk(v.ad) === k || (u && kucuk(v.ad) === kucuk(u)))[0] || null; };

  /* kampanyalar: önizleme kaydı + listedeki satır (gösterim, tıklama, yer) */
  const satirK = {}; satirlar(A + Y.kampanya).forEach(r => { satirK[nit(r.tr, 'data-href').replace(/^.*[?&]id=/, '').replace(/&.*/, '') || r.id] = r; });
  const kampVeren = {}, kampKod = {};
  oz.kampanyalar.concat(oz.adsiz || []).forEach(k => {
    const v = sahip(k.firma); if (!v) return;
    const r = satirK[k.id], kun = a => { const x = k.kunye.filter(y => y[0] === a)[0]; return x ? tire(x[1]) : ''; };
    let bas = '', bit = ''; const t = String(k.tarih || '').split(' – '); bas = tire(t[0]); bit = tire(t[1] || '');
    const gs = r ? duz(hucre(r, bK, 'Gösterim')) : '', olcum = kun('Ölçülen gösterim'), g = sayi(gs) != null ? sayi(gs) : sayi(olcum);
    const ti = /([\d.]+) tıklama/.exec(gs) || /([\d.]+) tıklama/.exec(olcum), rk = rapor.kampanyalar.filter(x => k.kod && x.kod === k.kod)[0];
    const tik = ti ? sayi(ti[1]) : rk && rk.t != null && rk.g === g ? rk.t : k.olcum ? sayi(k.olcum[1]) : null;
    let ds = k.durum ? durumAnahtar(k.durum[0]) : k.ad ? '' : 'taslak';
    if (!ds) { const iso = d => d.split('.').reverse().join('-'); ds = !bas || iso(bas) > bugun ? 'planlandi' : bit && iso(bit) < bugun ? 'tamamlandi' : 'yayinda'; }
    const yerler = (k.alan || []).map(a => ({ ad: yerDuz(a.ad), olcu: olcuDuz(a.olcu), konum: /^global$/i.test(a.konum || '') ? 'Bütün ülkeler' : tire(a.konum), donem: tire(a.donem), durum: a.durum && !/^dolu$/i.test(a.durum[0]) ? a.durum[0] : '', sinif: a.durum ? a.durum[1] : '' }));
    const yer = yerDuz(tire(r ? duz(hucre(r, bK, 'Yerleşim') || hucre(r, bK, 'Reklam alanı')) : '') || kun('Yerleşim'));
    const L = (rk && rk.limit) || (formKamp['kampanya-adi'] === k.ad || formKamp.ad === k.ad ? +(formKamp['gosterim-limiti'] || formKamp.gosterim_hedefi || 0) : 0) || null;
    const c = { id: k.id, ad: adDuzelt(k.ad || ADSIZ[k.id] || k.firma), kod: /DEMO|GTV/.test(k.kod || '') ? '' : k.kod || '', durum: DURUM[ds][0], ds, dc: DURUM[ds][1], bas, bit, yer: /^\d+ alan$/.test(yer) ? (yerler.length ? yerler[0].ad + (yerler.length > 1 ? ' +' + (yerler.length - 1) + ' yer' : '') : '') : kucuk(yer) === kucuk(k.ad) ? '' : yer, alanlar: yerler, yerSayi: k.alanSayi || yerler.length, cihaz: (kun('Cihaz') || '').replace('mobil', 'telefon'), limit: L, g, t: tik, gorseller: [] };
    kampKod[k.id] = k.kod; v.kampanyalar.push(c); kampVeren[k.id] = { v, c, k };
  });

  /* görseller: kreatif listesi; ayrıntısı önizleme kaydından */
  const ayr = {}; oz.kampanyalar.forEach(k => k.kreatif.forEach(g => { ayr[g.id] = { g, k }; }));
  const markaK = {}; mk.kreatifler.forEach(x => { markaK[x[0]] = x; });
  satirlar(A + Y.kreatif).forEach(r => {
    const id = (nit(r.tr, 'data-href').match(/[?&]id=([^&]+)/) || [])[1] || r.id, x = markaK[id], a = ayr[id], g = a ? a.g : {}, ad = nit(r.tr, 'data-baslik');
    const v = sahip(x ? x[2] : a ? a.k.firma : ''); if (!v) return; /* sahibi bilinmeyen görsel hiçbir reklam verene yazılmaz */
    let kam = a && kampVeren[a.k.id] && kampVeren[a.k.id].v === v ? kampVeren[a.k.id].c : null;
    const t = oz.tanim[g.kod] || {}, hY = duz((/^<td[^>]*>([\s\S]*?)(?:<div class="rcp-by"|$)/.exec(hucre(r, bG, 'Reklam alanı')) || [])[1]).replace(/ \+\d+ alan$/, ''), kod = g.kod || (duz(hucre(r, bG, 'Reklam alanı')).match(/\b[A-ZÇĞİÖŞÜ]{2,}(?:-[A-Z0-9]+)+\b/) || [])[0] || '';
    const yer = yerDuz(g.alan && g.alan !== g.kod ? g.alan : hY), ekYer = +((/\+(\d+) alan/.exec(duz(hucre(r, bG, 'Reklam alanı'))) || [])[1] || 0);
    const kodlu = kod && ad.indexOf(kod) > -1, adS = kodlu || /^GTV /.test(ad) ? g.baslik || ad.split(' · ').filter(p => p !== kod && !/^(GTV örnek|[A-Z0-9]+(-[A-Z0-9]+)+)$/.test(p) && kucuk(p) !== kucuk(v.ad)).join(' · ') || yer : adDuzelt(ad).replace(/^Kanal · /, '').replace(/native kart/i, 'liste kartı');
    const dt = duz(hucre(r, bG, 'Durum')).replace(/ ?Demo$/, ''), ol = olcuDuz(g.olcu) || olcuDuz(t.ob ? (t.ob === t.om ? t.ob : `Masaüstü ${t.ob} · Mobil ${t.om}`) : '') || olcuDuz((/·\s*(\d+×\d+)/.exec(duz(hucre(r, bG, 'Reklam alanı'))) || [])[1]);
    const o = { id, ad: adS, kampanya: kam ? kam.id : '', yer, ekYer, olcu: ol, durum: /^aktif/i.test(dt) ? 'Yayında' : /taslak/i.test(dt) ? 'Hazırlanıyor' : 'Yayında değil', dc: /^aktif/i.test(dt) ? 'ok' : /taslak/i.test(dt) ? 'wait' : 'off', gorsel: g.gorsel ? g.gorsel.replace(/^(\.\.\/)+/, '../../') : '', baslik: g.baslik || '', hedef: g.hedef || '', g: x && x.length > 3 ? x[3] : null, t: x && x.length > 4 ? x[4] : null,
      oz: { bicim: t.bicim || 'native_strip', cizim: t.cizim || '', ob: olcuDuz(t.ob), om: olcuDuz(t.om), kod, gt: g.gorsel ? g.gt || 'sahne' : 'duz', renk: g.renk || v.renk || '', ust: g.ust || '', metin: g.metin || '', dugme: g.dugme || '', teklif: g.teklif || '', toplam: g.toplam || '', oran: g.oran || '', uc: g.uc || null, nokta: g.nokta || null, urun: g.urun ? g.urun.map(u => Object.assign({}, u, { gorsel: u.gorsel ? u.gorsel.replace(/^(\.\.\/)+/, '../../') : '' })) : null, soru: g.soru || null } };
    v.gorseller.push(o); if (kam) kam.gorseller.push(id);
  });
  /* kampanyası henüz yayına girmemiş görsel "Yayında" yazmaz */
  V.forEach(v => v.gorseller.forEach(g => { const c = v.kampanyalar.filter(k => k.id === g.kampanya)[0]; if (c && c.ds !== 'yayinda' && g.durum === 'Yayında') { g.durum = c.ds === 'planlandi' ? 'Sırada' : 'Yayında değil'; g.dc = c.ds === 'planlandi' ? 'info' : 'off'; } }));

  /* ölçüm: hesap rapor motorunundur, burada ikinci hesap yok */
  const dun = new Date(Date.parse(bugun) - 864e5).toISOString().slice(0, 10), motor = fs.readFileSync(B + 'ortak-v3/rapor/rapor.js', 'utf8');
  const olcum = {}; require('./sayfa-rapor.cjs').dosyalar(Object.assign({}, M, { verenler: V })).forEach(d => { const m = /^veri\/rapor\/([a-z0-9-]+)\.js$/.exec(d.hedef); if (m) olcum[m[1]] = d.icerik; });
  const raporKamp = {};
  V.forEach(v => {
    const w = {}; vm.runInNewContext(olcum[v.id] + '\n' + motor, { window: w, document: { documentElement: { hasAttribute: () => true } } });
    w.RAPOR.reklam.kampanyalar.forEach(k => {
      const o = w.RP.hesap.rapor(k.id, k.ilk || k.bas, dun).ozet;
      let c = v.kampanyalar.filter(x => kampKod[x.id] && kampKod[x.id] === k.kod)[0] || v.kampanyalar.filter(x => kucuk(x.ad) === kucuk(adDuzelt(k.ad)))[0];
      if (!c) { /* yönetim kampanya listesinde satırı olmayan, ölçümü süren kampanya */
        const al = Array.from(new Set((k.kreatif || []).map(x => w.RAPOR.reklam.alanlar[x.alan][0])));
        c = { id: k.id, ad: adDuzelt(k.ad), kod: /DEMO|GTV/.test(k.kod || '') ? '' : k.kod || '', durum: DURUM.yayinda[0], ds: 'yayinda', dc: DURUM.yayinda[1], bas: '', bit: '', ilk: k.ilk.split('-').reverse().join('.'), yer: al.length ? al[0] + (al.length > 1 ? ' +' + (al.length - 1) + ' yer' : '') : '', alanlar: al.map(a => ({ ad: a, olcu: '', konum: '', donem: '', durum: '', sinif: '' })), yerSayi: al.length, cihaz: '', limit: null, g: null, t: null, gorseller: [] };
        v.kampanyalar.push(c);
      }
      /* yayındaki kampanyanın ölçümü listedeki başlangıçtan önce başlamışsa panel ilk ölçüm gününü yazar; raporun dönemi kampanyanın dışında kalmaz */
      const iso = d => d.split('.').reverse().join('-'); if (c.ds === 'yayinda' && c.bas && k.ilk && k.ilk < iso(c.bas)) c.bas = k.ilk.split('-').reverse().join('.');
      c.g = o.g; c.t = o.t; c.olcum = 1; c.olcumId = k.id; if (o.hedef) c.hedef = o.hedef; raporKamp[v.id + '/' + k.id] = c.id;
    });
    /* görselin yönetim listesindeki sayısı kampanya toplamıyla tutmaz; ölçümü olan kampanyada gösterilmez */
    v.gorseller.forEach(g => { if (v.kampanyalar.some(c => c.id === g.kampanya && c.olcum)) g.g = g.t = null; });
  });

  V.forEach(v => {
    if (!v.web) { const h = v.gorseller.map(g => g.hedef).filter(u => /^https:/.test(u))[0]; if (h) v.web = new URL(h).origin; }
    if (kucuk(formVeren['marka-adi']) === kucuk(v.ad)) { v.web = formVeren['web-adresi'] || v.web; v.tanitim = formVeren.tanitim || ''; v.renk = v.renk || formVeren['marka-rengi'] || formVeren.renk || ''; }
    v.web = v.web.replace(/\/$/, '');
    const posta = { gastro: 'ornek.dadagastro.test', gourmet: 'dadagourmet.ornek', fit: 'ornek.dadafit.test', diet: 'ornek.dadadiet.test' }[M.id];
    v.temsilciler = [['Örnek Temsilci 1', 'Marka yöneticisi', 1], ['Örnek Temsilci 2', { gastro: 'Satış temsilcisi' }[M.id] || 'Dijital pazarlama', 2]].map(t => ({ ad: t[0], gorev: t[1], eposta: `ornek.temsilci${t[2]}@${posta}`, tel: `+90 500 000 00 0${t[2]}`, birincil: t[2] === 1 }));
    const sira = { yayinda: 0, onay: 1, planlandi: 2, taslak: 3, durduruldu: 4, reddedildi: 5, tamamlandi: 6 }; v.kampanyalar.sort((a, b) => sira[a.ds] - sira[b.ds] || (b.g || 0) - (a.g || 0));
  });

  /* görünür raporlar: gönderilmiş ya da onaylanmış */
  (rapor.raporlar || []).filter(r => /^(Gönderildi|Gönderim sırasında|Onaylandı)$/i.test(r.durum)).forEach(r => {
    const k = (rapor.kampanyalar || []).filter(x => x.id === r.kampanya)[0], v = k && sahip(k.veren); if (!v || v.raporlar.indexOf(r.id) > -1) return;
    const tr = d => d.split('-').reverse().join('.'); v.raporlar.push(r.id); v.raporOzet.push({ id: r.id, ad: adDuzelt(k.ad), kampanya: raporKamp[v.id + '/' + k.id] || '', bas: tr(r.bas), bit: tr(r.bit), tarih: r.olusturuldu });
  });
  V.forEach(v => v.raporOzet.sort((a, b) => b.bas.split('.').reverse().join('').localeCompare(a.bas.split('.').reverse().join(''))));
  return V;
}
/* sektör listesi: kural işareti üst sektörden de gelir, en katısı geçer (ortak-v3/js/sektor.js ile aynı) */
function sektorler(M) {
  const L = pencere(B + M.admin + '/veri/reklam-sektorler.js').KB_SEKTOR.sektorler, SIRA = { serbest: 0, kisitli: 1, yasak: 2 }, AD = { kisitli: 'Kısıtlı', yasak: 'Yasak' };
  return L.map(s => { let en = s, u = s; for (let i = 0; u && i < 5; i++, u = L.filter(x => x.id === u.ust)[0]) if (SIRA[u.durum] > SIRA[en.durum]) en = u; return { id: s.id, ad: s.ad, kural: AD[en.durum] || '' }; });
}
module.exports = { oku, slug, yerDuz, olcuDuz, YOL, sektorler };
if (require.main === module) { const { MARKA } = require('./kabuk.cjs'); for (const m of process.argv.slice(2)) { const V = oku(MARKA[m], '2026-12-19'); console.log(m, V.length, V.map(v => `${v.id}:${v.kampanyalar.length}k/${v.gorseller.length}g/${v.raporlar.length}r`).join(' ')); console.log(JSON.stringify(V.filter(v => v.id === MARKA[m].varsayilan)[0], null, 1)); } }
