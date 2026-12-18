/* `marka-is-birlikleri.html` — yalnız bu önizleme sitesi için. Canlıda bu iki işi sunucu ve `kabuk/telefon.js` yapar.
   1) Telefon maskesi. 2) Sunucu olmadığından geçerli form kaydedilmez; teşekkür kartı sayfada kurulur ve bunu yazar.
   `marka-is-birlikleri.js`ten SONRA yüklenir: hatalı formu o durdurur. */
(function () {
    'use strict';
    var d = document, form = d.querySelector('[data-vt-teklif]');
    if (!form) { return; }
    var tel = form.querySelector('[data-vt-telefon]');
    var ulke = form.querySelector('[data-vt-telefon-ulke]'), son = ulke.value;
    /* Türkiye: 5xx xxx xx xx. Öbür ülkeler: yalnız rakam ve boşluk, en çok 14 hane. */
    function telYaz() {
        var r = tel.value.replace(/\D/g, '');
        if (ulke.value === 'TR') {
            r = r.replace(/^(?:0090|90(?=5)|0)/, '').slice(0, 10);
            tel.value = [r.slice(0, 3), r.slice(3, 6), r.slice(6, 8), r.slice(8, 10)].filter(Boolean).join(' ');
        } else { tel.value = r.slice(0, 14).replace(/(\d{3})(?=\d)/g, '$1 '); }
        tel.placeholder = ulke.value === 'TR' ? '5__ ___ __ __' : 'Telefon numarası';
    }
    function telHataSil() { tel.removeAttribute('aria-invalid'); d.getElementById('vtTelefonHata').hidden = true; }
    tel.addEventListener('input', function () { telYaz(); telHataSil(); });
    /* ülke seçilince ortak seçici odağı buraya verir */
    tel.addEventListener('focus', function () { if (ulke.value === son) { return; } son = ulke.value; telYaz(); telHataSil(); });
    function satir(dl, ad, deger) {
        if (!deger) { return; }
        var k = d.createElement('div'), dt = d.createElement('dt'), dd = d.createElement('dd');
        dt.textContent = ad; dd.textContent = deger; k.append(dt, dd); dl.appendChild(k);
    }
    function secili(s) { var e = form.querySelector(s); return e && e.value ? e.selectedOptions[0].textContent.trim() : ''; }
    form.addEventListener('submit', function (e) {
        if (e.defaultPrevented) { return; }
        e.preventDefault();
        var paketMi = form.elements.tur.value === 'paket';
        var alan = form.querySelectorAll('[data-vt-alan-girdileri] input').length;
        var kart = d.getElementById('vtTesekkurSablon').content.firstElementChild.cloneNode(true), dl = kart.querySelector('dl');
        kart.querySelector('[data-vt-on-eposta]').textContent = form.elements.eposta.value;
        satir(dl, 'Marka', form.elements.marka.value.trim());
        satir(dl, 'Tür', paketMi ? 'Hazır paket' : 'Kendi seçimim');
        if (paketMi) {
            satir(dl, 'Paket', secili('[data-vt-paket-sec]'));
            satir(dl, 'Ekler', [].map.call(form.querySelectorAll('[data-vt-ek]:checked'), function (c) { return c.getAttribute('data-vt-ek-ad'); }).join(', '));
        } else {
            satir(dl, 'Alanlar', alan ? alan + ' alan' : 'Henüz seçilmedi');
            satir(dl, 'Pay', secili('[data-vt-pay]'));
        }
        satir(dl, 'Süre', secili('[data-vt-sure-sec]'));
        satir(dl, 'Telefon', tel.value && form.querySelector('.fk-cc-dial').textContent + ' ' + tel.value);
        satir(dl, 'Takip no', 'Canlı sitede verilir');
        form.replaceWith(kart);
        d.getElementById('teklif').scrollIntoView({ block: 'start' });
        kart.focus({ preventScroll: true });
    });
})();
