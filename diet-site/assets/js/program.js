/* Diet site önizlemesi · program kapağı ve diyetisyen planları (yalnız tarayıcıda; sunucuya hiçbir şey gitmez)
   Okunan kayıtlar: dadaKapak:diet (kapak-sozlesme.md) · dadaProgram:diet (program-sozlesme.md). Bu dosya hiçbir şey yazmaz.
   Kart ve detay gövdesi canlı görünümlerle aynı (v2/public/program/_kart, detay). Kayıttaki her değer metin olarak basılır. */
(function () {
  'use strict';
  const KAPAK = 'dadaKapak:diet', PROGRAM = 'dadaProgram:diet', GORSEL = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, BOYUT = 12;
  const ORNEK = window.DADA_DIET_PLAN || {};
  const $ = (s, k) => (k || document).querySelector(s), $$ = (s, k) => [...(k || document).querySelectorAll(s)];
  const var_ = (n, a) => Object.prototype.hasOwnProperty.call(n, a);
  const nesne = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  let depoKapali = false;
  function oku(a) {
    let h;
    try { h = window.localStorage.getItem(a); } catch (e) { depoKapali = true; return {}; }
    try { return nesne(JSON.parse(h || '{}')); } catch (e) { return {}; }
  }

  /* ---------- küçük kurucular (yalnız metin) ---------- */
  function el(ad, sinif, ...ic) {
    const e = document.createElement(ad);
    if (sinif) e.className = sinif;
    ic.flat().forEach((x) => { if (x != null && x !== '') e.append(x); });
    return e;
  }
  const oz = (e, o) => { Object.keys(o).forEach((a) => e.setAttribute(a, o[a])); return e; };
  const ik = (a) => oz(el('i', 'fa-solid ' + a), { 'aria-hidden': 'true' });
  const metin = (v, en) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, en || 400) : '');
  /* Zengin metin alanı (Uzun açıklama, Uyarı): etiketler atılır, düz metin kalır */
  function duz(v) {
    const m = metin(v, 8000);
    if (!/<[a-z!/]/i.test(m)) return m;
    const d = new DOMParser().parseFromString(m.replace(/<\/(p|li|h\d|div)>|<br\s*\/?>/gi, '$& '), 'text/html');
    d.querySelectorAll('script,style,template').forEach((x) => x.remove());
    return d.body.textContent.replace(/\s+/g, ' ').trim();
  }
  const sayi = (v) => { if (typeof v === 'number') return isFinite(v) ? v : 0; const n = parseFloat(String(v == null ? '' : v).replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')); return isFinite(n) ? n : 0; };
  const kcalYaz = (n) => Math.round(n).toLocaleString('tr-TR') + ' kcal';
  function dizi(v) {
    if (Array.isArray(v)) return v.map((x) => metin(x && typeof x === 'object' ? x.metin : x)).filter(Boolean);
    return metin(v, 4000).split(/\n|,/).map((x) => x.trim()).filter(Boolean);
  }
  /* Satır satır alan: dizi ya da uygun.0.metin / kaynaklar[0][ad] anahtarları */
  function satirlar(alan, ad) {
    const v = alan[ad] || alan[ad + '[]'];
    if (v) return Array.isArray(v) ? v : dizi(v);
    const S = {};
    Object.keys(alan).forEach((a) => {
      const m = a.match(/^([a-z_]+)[.[](\d+)\]?[.[]([a-z]+)\]?$/);
      if (m && m[1] === ad) (S[m[2]] = S[m[2]] || {})[m[3]] = alan[a];
    });
    return Object.keys(S).sort((a, b) => a - b).map((n) => S[n]);
  }

  /* ---------- öğünler ---------- */
  const OGUN = {
    kahvalti: ['Kahvaltı', 'fa-mug-saucer', 0], ara: ['Ara Öğün', 'fa-apple-whole', 1], ara1: ['Ara Öğün', 'fa-apple-whole', 1], ogle: ['Öğle', 'fa-utensils', 2],
    ikindi: ['İkindi', 'fa-seedling', 3], ara2: ['İkindi', 'fa-seedling', 3], aksam: ['Akşam', 'fa-bowl-food', 4], gece: ['Gece', 'fa-moon', 5]
  };
  const ogunTanim = (k) => (var_(OGUN, k) ? OGUN[k] : [metin(k, 40) || 'Öğün', 'fa-utensils', 6]);
  /* Gün → öğün → kalem; düz kalem listesi de (her kalemde gun + ogun) aynı biçime gelir */
  function gunleriDuzenle(G) {
    if (!Array.isArray(G)) return [];
    const D = {}, AD = {};
    const koy = (g, o, saat, k) => {
      g = Math.round(sayi(g)); const ad = metin(k && k.ad, 160);
      if (g < 1 || g > 366 || !ad) return;
      const gun = D[g] || (D[g] = {}), a = metin(o, 40) || 'ogun';
      const og = var_(gun, a) ? gun[a] : (gun[a] = { tur: a, saat: metin(saat, 5), kalemler: [] });
      og.kalemler.push({ ad, olcu: [typeof k.miktar === 'number' ? k.miktar.toLocaleString('tr-TR') : metin(k.miktar, 12).replace(/^(\d+)\.(\d{1,2})$/, '$1,$2'), metin(k.olcu || k.birim, 40)].filter(Boolean).join(' '), kcal: k.kcal == null || k.kcal === '' ? null : sayi(k.kcal), alternatif: metin(k.alternatif, 160), not: metin(k.not, 1000) });
    };
    G.forEach((g, i) => {
      g = nesne(g); if (metin(g.baslik, 60)) AD[g.gun || i + 1] = metin(g.baslik, 60);
      if (g.ogunler) (Array.isArray(g.ogunler) ? g.ogunler : []).forEach((o) => { o = nesne(o); (Array.isArray(o.kalemler) ? o.kalemler : []).forEach((k) => koy(g.gun || i + 1, o.ogun || o.tur || o.ad, o.saat, nesne(k))); });
      else if (Array.isArray(g.kalemler)) g.kalemler.forEach((k) => { k = nesne(k); koy(g.gun || i + 1, k.ogun, k.saat, k); });
      else koy(g.gun, g.ogun, g.saat, g);
    });
    return Object.keys(D).map(Number).sort((a, b) => a - b).map((n) => ({ gun: n, ad: AD[n] || n + '. Gün', ogunler: Object.keys(D[n]).map((a) => D[n][a]).sort((a, b) => ogunTanim(a.tur)[2] - ogunTanim(b.tur)[2]) }));
  }
  const toplam = (K) => (K.length && K.every((k) => k.kcal != null) ? K.reduce((t, k) => t + k.kcal, 0) : null);
  function kalemListe(K) {
    const u = el('ul', 'ogun-kalemleri');
    K.forEach((k) => {
      u.append(el('li', 'ok-satir', el('span', 'ok-ad', k.ad), k.olcu ? el('span', 'ok-olcu', k.olcu) : null, k.kcal != null ? el('span', 'ok-kcal', kcalYaz(k.kcal)) : null, k.not ? el('span', 'ok-olcu pk-not', k.not) : null));
      if (k.alternatif) u.append(el('li', 'ok-satir ok-veya', el('span', 'ok-ad', el('small', '', 'veya ' + k.ad + ' yerine'), ' ' + k.alternatif)));
    });
    return u;
  }

  /* ---------- yayındaki diyetisyen planları ---------- */
  const HEDEF_IKON = { 'Dengeli Beslenme': 'fa-scale-balanced', Detoks: 'fa-leaf', 'Aralıklı Oruç': 'fa-hourglass-half', 'Yüksek Protein': 'fa-drumstick-bite', Vegan: 'fa-seedling', 'Düşük Şeker': 'fa-cubes-stacked', 'Kilo Dengesi': 'fa-weight-scale', 'Kas Yap': 'fa-dumbbell' };
  const SEVIYE = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor' };
  function sun(id, k) {
    const a = nesne(k.alan), s = nesne(k.sahip), ad = metin(a.ad, 120);
    if (!ad) return null;
    const gunler = gunleriDuzenle(k.gunler), kurgu = gunler.reduce((t, g) => t + g.ogunler.length, 0);
    const sure = Math.round(sayi(a.hafta) * sayi(a.gun)) || (gunler.length ? gunler[gunler.length - 1].gun : 0);
    const hedef = dizi(a['hedef[]'] || a.hedef), sv = metin(a.seviye, 20);
    const adlar = (x) => satirlar(a, x).map((m) => metin(m && typeof m === 'object' ? m.metin : m)).filter(Boolean);
    return {
      id, ad, ozet: metin(a.ozet), tanitim: duz(a.govde), uyari: duz(a.uyari), kategori: hedef[0] || '', hedef, sure, gunler,
      enerji: metin(a.kalori_araligi, 40), zorluk: var_(SEVIYE, sv.toLocaleLowerCase('tr')) ? SEVIYE[sv.toLocaleLowerCase('tr')] : '',
      ogun: kurgu && gunler.length >= sure ? kurgu : Math.round(sayi(a.gunde_ogun) * sure) || kurgu,
      uygun: adlar('uygun'), uygunDegil: adlar('uygun_degil'),
      kaynaklar: satirlar(a, 'kaynaklar').map((x) => (x && typeof x === 'object' ? x : { ad: x })).map((x) => ({ ad: metin(x.ad, 200), kurum: metin(x.kurum, 120), yer: metin(x.yer, 120), url: /^https?:\/\//i.test(metin(x.url, 500)) ? metin(x.url, 500) : '' })).filter((x) => x.ad),
      sahipId: metin(s.id, 80), sahip: metin(s.ad, 80), tarih: metin(k.zaman || nesne(k.karar).zaman || k.gonderim, 30)
    };
  }
  /* Sitede görünen hâl: yayında ve özel değilse kendisi; değişiklik onaydayken son onaylı kopya. Kaldırılan ve yalnız danışana özel plan çıkmaz. */
  function gorunen(id, k) {
    const o = var_(ORNEK, id) ? ORNEK[id] : null;
    if (!k) return o ? sun(id, o) : null;
    if (k.ozel || k.durum === 'yayindan-kaldirildi') return null;
    if (k.durum === 'yayinda') return sun(id, k);
    /* onaylı hâli olmayan plan sitede değildir; onayliKapak yalnız sitede duran planda yazılır */
    const s = k.onayli ? nesne(k.onayli) : var_(k, 'onayliKapak') ? o : null;
    if (!s || s.ozel) return null;
    return sun(id, s.sahip ? s : Object.assign({}, s, { sahip: k.sahip }));
  }
  function planlar() {
    const K = oku(PROGRAM), L = Object.keys(K).filter((id) => K[id] && typeof K[id] === 'object');
    return [...new Set([...Object.keys(ORNEK), ...L])].map((id) => gorunen(id, var_(K, id) && L.includes(id) ? K[id] : null)).filter(Boolean);
  }

  /* ---------- kapak ---------- */
  /* Herkese açık yerde (acik) değişiklik onay beklerken onaylı eski kapak, onun dışında uzmanın son kapağı. Danışanın kendi planında hep son kapak. */
  function kapak(id, acik) {
    const K = oku(KAPAK), P = acik ? oku(PROGRAM) : {}, r = var_(P, id) ? nesne(P[id]) : {};
    const k = r.durum && r.durum !== 'yayinda' && var_(r, 'onayliKapak') ? nesne(r.onayliKapak) : var_(K, id) ? nesne(K[id]) : {};
    return typeof k.url === 'string' && GORSEL.test(k.url) ? { url: k.url, alt: metin(k.alt, 160) } : null;
  }
  function kapakBoya(e, acik) {
    const k = kapak(e.dataset.kapakId, acik), eski = e.querySelector('.pk-gorsel');
    if (eski) eski.remove();
    const bos = () => { e.classList.add('bos'); const i = el('span', 'pk-gorsel', ik(e.dataset.kapakIkon || 'fa-utensils')); e.prepend(oz(i, { 'aria-hidden': 'true' })); };
    e.classList.remove('bos');
    if (!k) { bos(); return; }
    const i = oz(el('img', 'pk-gorsel'), { src: k.url, alt: k.alt });
    i.addEventListener('error', () => { i.remove(); bos(); });
    e.prepend(i);
  }
  /* Önizlemede profili olan diyetisyenin adı profiline bağlanır, öbürü düz yazı kalır */
  const PROFIL = { 'selin-aksoy': 'diyetisyen.html' };
  const uzman = (p) => (p.sahip ? el('p', 'pk-uzman', ik('fa-user-doctor'), el('span', '', 'Diyetisyen: ', var_(PROFIL, p.sahipId) ? oz(el('a', '', p.sahip), { href: PROFIL[p.sahipId] }) : p.sahip)) : null);

  /* ---------- Programlar listesi ---------- */
  function kart(p) {
    const g = oz(el('div', 'sonuc-gorsel pk-kapak', p.kategori ? el('span', 'sonuc-rozet', ik(HEDEF_IKON[p.kategori] || 'fa-scale-balanced'), ' ' + p.kategori) : null, p.sure ? el('span', 'sonuc-rozet alt', ik('fa-calendar'), ' ' + p.sure + ' günlük') : null), { 'data-kapak-id': p.id });
    kapakBoya(g, true);
    const et = el('div', 'sonuc-etiketler', p.enerji ? el('span', 'rozet olumlu ikonlu', ik('fa-fire'), ' ' + p.enerji) : null, p.zorluk ? el('span', 'rozet pasif ikonlu', ik('fa-signal'), ' ' + p.zorluk) : null);
    return oz(el('article', 'sonuc-kart buyuk pk-kart', g, el('div', 'sonuc-govde',
      el('h3', 'kart-baslik', oz(el('a', 'pk-bag', p.ad), { href: 'program.html?id=' + encodeURIComponent(p.id) })), p.ozet ? el('p', '', p.ozet) : null, uzman(p),
      p.uyari ? el('p', 'uyari-kutu', ik('fa-triangle-exclamation'), el('span', '', p.uyari)) : null, et.childNodes.length ? et : null,
      el('div', 'sonuc-alt', el('span', 'sonuc-not-kisa', p.ogun ? p.ogun + ' öğün planı' : ''), el('span', 'sonuc-git', 'İncele ', ik('fa-arrow-right'))))), { 'data-kart': '', 'data-plan': p.id });
  }
  const izgara = $('#programListe [data-izgara]');
  let sayfa = Math.max(1, parseInt(new URLSearchParams(location.search).get('sayfa'), 10) || 1);
  function listele() {
    $$('[data-plan]', izgara).forEach((x) => x.remove());
    const P = planlar();
    izgara.prepend(...P.map(kart));
    const K = $$('[data-kart]', izgara), son = Math.max(1, Math.ceil(K.length / BOYUT)), say = (n) => n.toLocaleString('tr-TR');
    sayfa = Math.min(sayfa, son);
    const bas = (sayfa - 1) * BOYUT;
    K.forEach((k, i) => { k.hidden = i < bas || i >= bas + BOYUT; });
    $$('[data-program-say]').forEach((x) => { x.textContent = say(K.length); });
    $('[data-ogun-say]').textContent = say($$('[data-kart]:not([data-plan])', izgara).reduce((t, k) => t + (parseInt($('.sonuc-not-kisa', k).textContent, 10) || 0), 0) + P.reduce((t, p) => t + p.ogun, 0));
    $('[data-not]').textContent = K.length + ' programdan ' + (bas + 1) + '–' + Math.min(bas + BOYUT, K.length) + ' arası gösteriliyor';
    const y = $('[data-sayfalama]'); y.replaceChildren(); y.hidden = son < 2;
    if (son > 1) {
      const d = (n, ic, sinif, ad, kapali) => { const b = oz(el('button', 'sayfa-dugme' + sinif, ic), { type: 'button', 'data-sayfa': n }); if (ad) b.setAttribute('aria-label', ad); b.disabled = !!kapali; return b; };
      y.append(d(sayfa - 1, ik('fa-chevron-left'), ' ok', 'Önceki sayfa', sayfa === 1));
      for (let n = 1; n <= son; n++) { const b = d(n, String(n), n === sayfa ? ' aktif' : ''); if (n === sayfa) b.setAttribute('aria-current', 'page'); y.append(b); }
      y.append(d(sayfa + 1, ik('fa-chevron-right'), ' ok', 'Sonraki sayfa', sayfa === son));
    }
    $('#depoNot').hidden = !depoKapali;
  }
  if (izgara) {
    listele();
    $('[data-sayfalama]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-sayfa]'); if (!b) return;
      sayfa = +b.dataset.sayfa; listele();
      const u = new URLSearchParams(location.search); if (sayfa > 1) u.set('sayfa', sayfa); else u.delete('sayfa');
      history.replaceState(null, '', location.pathname + (String(u) ? '?' + u : ''));
      $('#programListe').scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- program detayı ---------- */
  const D = $('#programDetay');
  const bolum = (id, ...ic) => { const s = el('section', 'bolum', el('div', 'kap', ...ic)); if (id) s.id = id; return s; };
  const bas = (ikon, et, b, m) => el('div', 'bolum-bas', el('div', '', el('span', 'ust-etiket', ik(ikon), ' ' + et), el('h2', '', b), m ? el('p', 'giris-metni', m) : null));
  const kisa = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const don = () => bolum('', el('div', 'bolum-eylem sayfa-sonu', oz(el('a', 'dugme hayalet', ik('fa-arrow-left'), ' Programlara dön'), { href: 'programlar.html' })));
  function detay() {
    const id = new URLSearchParams(location.search).get('id') || '', p = planlar().find((x) => x.id === id), B = $('#programBant');
    const kirinti = $('.kirinti-simdi', B), k = p && kapak(id, true);
    $$('.pk-bant', B).forEach((x) => x.remove()); D.replaceChildren();
    B.style.setProperty('--bant-gorsel', 'url("' + (k ? k.url : new URL('assets/img/hero/program-detay.jpg', document.baseURI).href) + '")');
    if (!p) {
      kirinti.textContent = 'Program bulunamadı'; document.title = 'Program bulunamadı · Dada Diet';
      $('.kap', B).append(el('h1', 'pk-bant', 'Program bulunamadı'), el('p', 'bant-alt pk-bant', depoKapali ? 'Tarayıcının kayıt alanı kapalı olduğu için program gösterilemiyor.' : 'Bu program yayında değil ya da adresi değişti.'));
      const s = don(); s.classList.add('dikis', 'bant-ustunde'); D.append(s); return;
    }
    kirinti.textContent = p.ad; document.title = p.ad + ' · Dada Diet';
    const sure = p.sure ? p.sure + ' günlük' : '', ogunler = [...new Set(p.gunler.flatMap((g) => g.ogunler.map((o) => ogunTanim(o.tur))).sort((a, b) => a[2] - b[2]).map((o) => o[0].toLocaleLowerCase('tr')))];
    const et = p.kategori ? el('span', 'ust-etiket', ik(HEDEF_IKON[p.kategori] || 'fa-scale-balanced'), ' ' + p.kategori) : null;
    const dl = el('dl', 'bant-sayilar', p.ogun ? el('div', '', el('dd', '', String(p.ogun)), el('dt', '', 'Öğün')) : null, p.zorluk ? el('div', '', el('dd', '', p.zorluk), el('dt', '', 'Zorluk')) : null);
    const roz = el('div', 'bant-eylem', p.enerji ? el('span', 'rozet olumlu ikonlu', ik('fa-fire'), ' ' + p.enerji) : null, sure ? el('span', 'rozet olumlu ikonlu', ik('fa-calendar'), ' ' + sure) : null);
    [et, el('h1', '', p.ad), p.ozet ? el('p', 'bant-alt', p.ozet) : null, uzman(p), roz.childNodes.length ? roz : null, dl.childNodes.length ? dl : null].filter(Boolean).forEach((x) => { x.classList.add('pk-bant'); $('.kap', B).append(x); });

    const sayac = (i, a, d) => (d ? el('div', 'sayac', ik(i), el('div', '', el('span', '', a), el('b', '', d))) : null);
    const basla = oz(el('button', 'dugme birincil kucuk', ik('fa-play'), ' Programa başla'), { type: 'button' });
    basla.addEventListener('click', () => { if (window.DD && DD.toast) DD.toast('Program dadadiet.com’da başlatılır; bu sayfa önizlemedir.'); });
    const ust = bolum('', p.uyari ? el('p', 'uyari-kutu', ik('fa-triangle-exclamation'), el('span', '', p.uyari)) : null,
      el('div', 'serit-satir', el('div', 'sayac-serit kucuk', sayac('fa-fire', 'Günlük enerji', p.enerji), sayac('fa-calendar', 'Süre', sure), sayac('fa-utensils', 'Öğün planı', p.ogun ? p.ogun + ' öğün' : ''), sayac('fa-signal', 'Zorluk', p.zorluk)),
        el('div', 'serit-eylem', basla, oz(el('a', 'dugme hayalet kucuk', ik('fa-user-doctor'), ' Diyetisyene danış'), { href: 'https://dadadiet.com/diyetisyen-bul' }))));
    ust.classList.add('dikis', 'bant-ustunde'); D.append(ust);

    if (p.gunler.length) {
      const ak = el('div', 'akordeon'), alt = p.gunler.some((g) => g.ogunler.some((o) => o.kalemler.some((x) => x.alternatif)));
      p.gunler.forEach((g, i) => {
        const t = g.ogunler.map((o) => toplam(o.kalemler)), gt = t.every((x) => x != null) ? t.reduce((a, b) => a + b, 0) : null;
        ak.append(el('div', 'akordeon-kalem' + (i ? '' : ' acik'), oz(el('button', 'akordeon-bas gun-bas', el('span', 'akordeon-ikon gun-cip', kisa[(g.gun - 1) % 7]), el('span', 'gun-ad', g.ad, gt ? el('span', 'rozet pasif mini gun-durum', kcalYaz(gt)) : null), oz(el('i', 'fa-solid fa-chevron-down akordeon-ok'), { 'aria-hidden': 'true' })), { type: 'button', 'aria-expanded': i ? 'false' : 'true' }),
          el('div', 'akordeon-govde', el('div', 'ogun-liste hizali', g.ogunler.map((o) => { const T = ogunTanim(o.tur); return el('div', 'ogun-satir', el('span', 'ogun-etiket', el('span', 'rozet dolu ikonlu', ik(T[1]), ' ' + T[0])), el('span', 'ogun-icerik', kalemListe(o.kalemler), o.saat ? el('span', 'rozet pasif mini', o.saat.replace(':', '.')) : null)); })))));
      });
      D.append(bolum('', bas('fa-calendar-week', 'Örnek akış', (p.gunler.length < p.sure ? '' : p.gunler.length + ' Günlük ') + 'Öğün Dökümü', 'Gün gün ' + (ogunler.length > 1 ? ogunler.slice(0, -1).join(', ') + ' ve ' + ogunler[ogunler.length - 1] : ogunler[0]) + ' için genel öneriler.' + (alt ? ' Bazı öğünlerde bir alternatif var.' : '') + ' Örnek niteliğindedir, uyarlanabilir.'), ak));
      requestAnimationFrame(() => { const g = $('.akordeon-kalem.acik .akordeon-govde', D); if (g) g.style.maxHeight = g.scrollHeight + 'px'; });
    }

    const koru = p.hedef.some((h) => h === 'Yüksek Protein' || h === 'Kas Yap');
    D.append(bolum('', bas('fa-compass', 'Dada Mentor ekosistemi', 'Programını Tamamlayan Adımlar'), el('div', 'kart-izgara c2', oz(el('a', 'kart ikon-kart', el('span', 'ikon-kutu', ik('fa-dumbbell')), el('span', 'ikon-kart-metin', el('span', 'kart-baslik', koru ? 'Dada Fit ile Antrenmanını Planla' : 'Dada Fit ile Hareketi Ekle'), el('span', 'kart-metin', koru ? 'Protein odaklı beslenmeyi antrenman planıyla birlikte yürüt.' : 'Beslenme düzenini haftalık hareketle destekle; egzersiz içerikleri Dada Fit’te.')), ik('fa-arrow-up-right-from-square ikon-kart-ok')), { href: 'https://dadafit.com.tr', target: '_blank', rel: 'external noopener' }))));

    if (p.tanitim || p.uygun.length || p.uygunDegil.length) {
      const liste = (i, b, L, mi) => (L.length ? el('div', 'kart', el('div', 'kart-bas', el('h2', 'kart-baslik', ik(i), ' ' + b), el('span', 'rozet pasif', 'Genel bilgi')), el('div', 'kart-govde', el('ul', 'isaretli-liste', L.map((m) => el('li', '', ik(mi), el('span', '', m)))))) : null);
      const iki = el('div', 'iki-kolon esit', liste('fa-circle-check', 'Kimler İçin Uygun?', p.uygun, 'fa-check'), liste('fa-triangle-exclamation', 'Başlamadan Önce Danış', p.uygunDegil, 'fa-circle-info'));
      D.append(bolum('kimlerIcin', bas('fa-user-check', 'Uygunluk', 'Bu Program Kimler İçin?', (p.tanitim ? p.tanitim + ' ' : '') + 'Genel bilgi; kişisel durumun için bir diyetisyene ve hekimine danış.'), iki.childNodes.length ? iki : null));
    }

    const kunye = (a, d) => (d ? el('div', '', el('dt', '', a), el('dd', '', d)) : null), t = /^\d{4}-\d\d-\d\d/.test(p.tarih) ? p.tarih.slice(0, 10).split('-').reverse().join('.') : '';
    const govde = el('div', 'kart-govde', el('dl', 'kunye c4', kunye('Kategori', p.kategori), kunye('Süre', sure), kunye('Öğün planı', p.ogun ? p.ogun + ' öğün planı' : ''), kunye('Son güncelleme', t)));
    $('.kunye', govde).style.setProperty('--kunye-n', $('.kunye', govde).childElementCount || 1);
    if (p.kaynaklar.length) govde.append(el('h3', 'kart-baslik', ik('fa-book'), ' Kaynaklar'), el('ul', 'isaretli-liste', p.kaynaklar.map((x) => el('li', '', ik('fa-book'), el('span', '', x.url ? oz(el('a', '', x.ad), { href: x.url, target: '_blank', rel: 'noopener nofollow' }) : el('b', '', x.ad), (x.kurum ? ' · ' + x.kurum : '') + (x.yer ? ' · ' + x.yer : ''))))));
    govde.append(el('p', 'alan-yardim', el('span', '', el('b', '', 'Genel bilgi.'), ' Bu örnek program eğitim amaçlıdır; tıbbi veya kişisel beslenme önerisi değildir.')));
    D.append(bolum('', el('div', 'kart', el('div', 'kart-bas', el('h2', 'kart-baslik', ik('fa-id-card'), ' Program Künyesi')), govde)), don());
  }
  if (D) detay();

  /* ---------- diyetisyen profili: yayındaki programları ---------- */
  const UI = $('[data-uzman-izgara]');
  function profil() { const P = planlar().filter((p) => p.sahipId === UI.dataset.uzmanIzgara); UI.replaceChildren(...P.map(kart)); $('#uzmanBos').hidden = P.length > 0; }
  if (UI) profil();

  /* ---------- Beslenme Planım ---------- */
  const hafta = $('#bpHafta');
  if (hafta) {
    const V = JSON.parse($('#bpVeri').textContent), G = gunleriDuzenle(V.gunler);
    const T = [...new Set(G.flatMap((g) => g.ogunler.map((o) => o.tur)))].sort((a, b) => ogunTanim(a)[2] - ogunTanim(b)[2]);
    hafta.style.setProperty('--ogun-sayi', T.length);
    V.hafta.forEach((t, i) => {
      const g = G.find((x) => x.gun === V.ilkGun + i), O = g ? g.ogunler : [], ac = V.hafta.includes(V.bugun) ? t === V.bugun : !!g, d = new Date(t + 'T12:00:00');
      const ad = d.toLocaleDateString('tr-TR', { weekday: 'long' });
      hafta.append(el('li', 'hafta-gun' + (t === V.bugun ? ' bugun' : '') + (ac ? ' acik' : ''), el('div', 'hafta-gun-bas', el('b', '', ad), el('small', '', t.split('-').reverse().join('.') + ' · ' + (O.length ? O.length + ' öğün' : 'öğün yok')), t === V.bugun ? el('span', 'durum-hapi acik', 'Bugün') : null,
        O.length ? oz(el('button', 'hafta-gun-ac', ik('fa-chevron-down')), { type: 'button', 'aria-expanded': String(ac), 'aria-controls': 'bpGun' + i, 'aria-label': ad + ' öğünleri' }) : null),
        oz(el('div', 'hafta-ogunler', O.length ? T.map((a) => {
          const o = O.find((x) => x.tur === a), n = ogunTanim(a), kt = o && toplam(o.kalemler);
          return el('div', 'hafta-ogun' + (o ? '' : ' bos'), el('span', 'hafta-ogun-ad', ik(n[1]), ' ' + n[0], kt ? el('span', 'ok-toplam', kcalYaz(kt)) : null), o ? kalemListe(o.kalemler) : el('small', '', 'Bu gün yok'));
        }) : el('small', 'bp-bos', 'Diyetisyenin bu güne henüz öğün eklemedi.')), { id: 'bpGun' + i })));
    });
    hafta.addEventListener('click', (e) => { const b = e.target.closest('.hafta-gun-ac'); if (b) b.setAttribute('aria-expanded', String(b.closest('.hafta-gun').classList.toggle('acik'))); });
    $('#bpYazdir').addEventListener('click', (e) => { if (window.DD && DD.yazdir) DD.yazdir(e.target.closest('.kart'), 'Haftalık Menü'); });
  }
  /* Sekme: düğmeden ya da adres çapasından (#hafta) açılır */
  const sekmeAc = (ad) => { const t = /^[a-z]+$/.test(ad) && document.getElementById('bp-tab-' + ad); if (t) { t.click(); window.scrollTo({ top: 0 }); } };
  document.addEventListener('click', (e) => { const g = e.target.closest('[data-sekme-git]'); if (g) sekmeAc(g.dataset.sekmeGit); });
  if (location.hash.length > 1) sekmeAc(location.hash.slice(1));
  if (izgara) $$('[data-bant-gorsel]').forEach((e) => e.style.setProperty('--bant-gorsel', 'url("' + new URL(e.dataset.bantGorsel, document.baseURI).href + '")'));
  const sabit = () => $$('[data-kapak-id]').filter((e) => !e.closest('[data-plan]')).forEach((e) => kapakBoya(e, false));
  sabit();

  /* Panelde yapılan değişiklik açık sekmeye yenilemeden gelir */
  const yenile = () => { if (izgara) listele(); if (D) detay(); if (UI) profil(); sabit(); };
  window.addEventListener('storage', (e) => { if (e.key === null || e.key === KAPAK || e.key === PROGRAM) yenile(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) yenile(); });
})();
