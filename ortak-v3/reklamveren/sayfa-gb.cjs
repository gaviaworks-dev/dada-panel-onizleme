/* Reklam veren paneli · Geri Bildirimlerim, Yeni Geri Bildirim, ayrıntı (madde 112). Satırları, formu ve yazışmayı gb-veren.js çizer; veri ve ortak parçalar ortak-v3/js/reklam-gb.js. */
const { ik } = require('./kabuk.cjs');
const CSS = ['cekirdek/css/reklam.css', 'cekirdek/css/reklam-gb.css'], JS = 'cekirdek/js/gb-veren.js', SON = 'cekirdek/js/reklam.js';
const TUR = [['gorsel-duzeltme', 'Görsel düzeltme'], ['metin-duzeltme', 'Metin düzeltme'], ['yer-zaman', 'Yer ve zaman'], ['sonuc-sorusu', 'Sonuçlarla ilgili soru'], ['sorun', 'Sorun bildirimi'], ['diger', 'Diğer']];
const chip = (k, ad, on) => `<button type="button" class="chip${on ? ' is-on' : ''}" role="tab" aria-selected="${!!on}" data-sekme="${k}">${ad}<span class="ch-cnt">0</span></button>`;
const sec = (id, etk, L) => `<button type="button" class="kb-secim-btn" data-acilir="${id}" aria-expanded="false" aria-haspopup="listbox"${etk.ad ? ` aria-label="${etk.ad}"` : ''}>${etk.suz ? `<span class="ks-etk">${etk.suz}:</span><span class="ks-deger">Tümü</span>` : '<span class="ks-deger">Seçin</span>'}${ik('fa-chevron-down')}</button><div class="pnl-menu kb-secim-menu" id="${id}"><div class="kb-secim-liste" role="listbox">${etk.suz ? '<button type="button" data-deger="" data-ad="Tümü">Tümü</button>' : ''}${L.map(x => `<button type="button" data-deger="${x[0]}" data-ad="${x[1]}">${x[1]}</button>`).join('')}</div></div>`;
const suz = (k, ad, id, L) => `<div class="kb-secim" data-suz="${k}" data-bos="Tümü">${sec(id, { suz: ad }, L)}</div>`;
const hata = m => `<div class="ferr">${ik('fa-circle-exclamation')}<span>${m}</span></div>`;
const Z = ' <span class="zorunlu">*</span>';
const bolum = (ikon, ad, ic) => `<div class="form-sec"><div class="form-sec-tt">${ik(ikon)}${ad}</div>${ic}</div>`;

module.exports = M => [
  { dosya: 'geri-bildirim/index.html', kimlik: 'geri-bildirim.liste', baslik: 'Geri Bildirimlerim', css: CSS, js: JS, govde: `<div class="pnl-page-head"><div><h1>Geri Bildirimlerim</h1><div class="ph-sub kb-tek">Reklamlarınız hakkında yazdıklarınız ve ${M.ad} reklam ekibinin yanıtları.</div></div><div class="ph-actions"><a class="btn btn-acc btn-sm" href="yeni.html">${ik('fa-plus')}Yeni Geri Bildirim</a></div></div>
<section class="pnl-card" id="gbListe" data-liste data-gb-liste data-v3-liste data-liste-ad="geri bildirim" data-sayfa-boy="20" aria-labelledby="gbListeBas">
<h2 class="sr-only" id="gbListeBas">Geri bildirim listesi</h2>
<div class="kb-liste-ust"><div class="chips" role="tablist" aria-label="Duruma göre">${chip('hepsi', 'Tümü', true)}${chip('yeni', 'Yeni')}${chip('inceleniyor', 'İnceleniyor')}${chip('yanitlandi', 'Yanıtlandı')}${chip('cozuldu', 'Çözüldü')}</div></div>
<div class="filter-bar"><div class="fb-search">${ik('fa-magnifying-glass')}<label class="sr-only" for="gbAra">Listede ara</label><input id="gbAra" type="search" data-liste-ara placeholder="Konu ya da kampanya ara" autocomplete="off"></div>${suz('tur', 'Tür', 'gbSuzTur', TUR)}${suz('okunma', 'Okunma', 'gbSuzOkunma', [['okunmadi', 'Okunmadı'], ['okundu', 'Okundu']])}<button type="button" class="kb-suz-temizle" data-suz-temizle hidden>Süzgeçleri temizle</button></div>
<div class="ptable-wrap"><table class="ptable"><thead><tr><th class="kb-ana">Geri bildirim</th><th>Reklam</th><th>Durum</th><th class="kb-gizle-t">Son mesaj</th><th><span class="sr-only">İşlemler</span></th></tr></thead>
<tbody data-satirlar></tbody>
<tbody><tr class="kb-bos-satir" hidden><td colspan="5"><div class="pnl-empty"><div class="pe-ico">${ik('fa-magnifying-glass')}</div><h2>Bu süzgeçle sonuç yok</h2><p>Süzgeci genişletin ya da aramayı değiştirin.</p><button type="button" class="pe-tag" data-suz-temizle>${ik('fa-filter-circle-xmark')}Süzgeçleri temizle</button></div></td></tr></tbody>
<tbody data-durum-goster="bos" hidden><tr><td colspan="5"><div class="pnl-empty"><div class="pe-ico">${ik('fa-comment-dots')}</div><h2>Henüz geri bildiriminiz yok</h2><p>Reklamınızda değişmesini istediğiniz bir şey varsa yazın; yanıt burada görünür.</p><a class="pe-tag" href="yeni.html">${ik('fa-plus')}Yeni Geri Bildirim</a></div></td></tr></tbody>
</table></div>
</section>` },

  { dosya: 'geri-bildirim/yeni.html', kimlik: 'geri-bildirim.yeni', baslik: 'Yeni Geri Bildirim', css: CSS, js: JS, jsSon: SON, govde: `<div data-gb-yeni><div class="pnl-page-head"><div><h1>Yeni Geri Bildirim</h1><div class="ph-sub kb-tek">Reklamınız hakkında ${M.ad} reklam ekibine yazın.</div></div><div class="ph-actions"><a class="btn btn-ghost btn-sm" href="index.html">${ik('fa-arrow-left')}Geri Bildirimlere Dön</a></div></div>
<section class="pnl-card gb-form" aria-label="Geri bildirim formu">
${bolum('fa-rectangle-ad', 'Hangi reklam?', `<div class="form-grid"><div class="frow"><span class="flabel">Kampanya${Z}</span><div class="kb-secim" data-gb="kampanya" data-deger="" data-bos="Seçin">${sec('gbKampanya', { ad: 'Kampanya' }, [])}</div>${hata('Kampanya seçin.')}</div><div class="frow" data-gb="gorsel-alan" hidden><span class="flabel" id="gbGorselBas">Reklam görseli</span><div class="gb-gorseller" role="radiogroup" aria-labelledby="gbGorselBas" data-gb="gorseller"></div></div><p class="fhint" data-gb="rapor" hidden></p></div>`)}
${bolum('fa-message', 'Mesajınız', `<div class="form-grid"><div class="frow"><span class="flabel">Tür${Z}</span><div class="kb-secim" data-gb="tur" data-deger="" data-bos="Seçin">${sec('gbTur', { ad: 'Tür' }, TUR)}</div>${hata('Tür seçin.')}</div><div class="frow"><label for="gbKonu">Konu${Z}</label><input class="finput" id="gbKonu" type="text" maxlength="120" placeholder="Örn. Logo telefonda küçük görünüyor" autocomplete="off">${hata('Konu zorunlu.')}</div><div class="frow"><label for="gbMesaj">Mesaj${Z}</label><textarea class="ftext" id="gbMesaj" rows="6" maxlength="4000" data-duz placeholder="Neyin değişmesini istediğinizi yazın"></textarea>${hata('Mesaj zorunlu.')}</div><div class="frow"><span class="flabel">Görsel eki</span><div data-gb="ek"></div></div></div>`)}
<div class="form-sec gb-dugme"><p class="gb-hata" data-gb="hata" role="alert" hidden></p><button type="button" class="btn btn-acc btn-sm" data-gb-is="gonder">${ik('fa-paper-plane')}Gönder</button><a class="btn btn-ghost btn-sm" href="index.html">Vazgeç</a></div>
</section></div>` },

  { dosya: 'geri-bildirim/detay.html', kimlik: 'geri-bildirim.detay', baslik: 'Geri Bildirim', css: CSS, js: JS, jsSon: SON, govde: `<div data-gb-detay><div class="pnl-page-head"><div><h1>Geri Bildirim</h1><div class="ph-sub kb-tek"></div></div><div class="ph-actions"><a class="btn btn-ghost btn-sm" href="index.html">${ik('fa-arrow-left')}Geri Bildirimlere Dön</a></div></div>
<div data-gb-govde></div></div>` }
];
