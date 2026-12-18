/* `/marka-is-birlikleri` — donör: https://dadagastro.com/marka-is-birlikleri (satis-vitrini.js).
   Önizleme sahnesi, sekmeler, teklif listesi, paket seçimi, form denetimi. Seçimler yalnız sayfanın belleğinde
   durur; form doğrudan sunucuya gider. Öznitelikler `data-vt-*`. */
(function () {
    'use strict';
    function yaz(tr, p) {
        Object.keys(p || {}).sort(function (a, b) { return b.length - a.length; }).forEach(function (n) { tr = tr.split(':' + n).join(String(p[n])); });
        return tr;
    }
        function vtH(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var sayi = function (e, a) { return parseFloat(e.getAttribute(a)) || 0; };
    var kok = $('[data-vt]');

    var seciciNo = 0;
    function seciciEsitle(sel) {
        var k = sel && sel._vtSecici; if (!k) return;
        var o = sel.selectedOptions[0];
        k.metin.textContent = o ? o.textContent.trim() : '';
        $$('[role="option"]', k.liste).forEach(function (x) { x.setAttribute('aria-selected', x._vtDeger === sel.value ? 'true' : 'false'); });
    }
    function seciciKur(sel) {
        if (sel._vtSecici) return;
        var no = ++seciciNo, kap = document.createElement('div'), btn = document.createElement('button'), liste = document.createElement('div'), metin = document.createElement('span');
        kap.className = 'vt-dd'; btn.type = 'button'; btn.className = 'fk-select vt-dd-btn'; btn.id = 'vtDd' + no;
        btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'vtDdL' + no);
        metin.className = 'vt-dd-metin'; btn.appendChild(metin);
        liste.className = 'vt-dd-menu'; liste.id = 'vtDdL' + no; liste.setAttribute('role', 'listbox'); liste.tabIndex = -1; liste.hidden = true;
        var etiket = sel.id && document.querySelector('label[for="' + sel.id + '"]');
        if (etiket) { etiket.id = etiket.id || ('vtDdE' + no); etiket.htmlFor = btn.id; btn.setAttribute('aria-labelledby', etiket.id + ' ' + btn.id); liste.setAttribute('aria-labelledby', etiket.id); }
        else { btn.setAttribute('aria-label', (sel.getAttribute('aria-label') || '') + ': '); liste.setAttribute('aria-label', sel.getAttribute('aria-label') || ''); }
        var ekle = function (o, hedef) {
            var x = document.createElement('div'), v = o.value;
            x._vtDeger = v; x.id = 'vtDdO' + no + '-' + o.index; x.setAttribute('role', 'option'); x.className = 'vt-dd-opt';
            x.textContent = o.textContent.trim(); hedef.appendChild(x);
        };
        Array.prototype.forEach.call(sel.children, function (c) {
            if (c.tagName === 'OPTGROUP') {
                var g = document.createElement('div'), b = document.createElement('div');
                g.setAttribute('role', 'group');
                b.className = 'vt-dd-grup'; b.id = 'vtDdG' + no + '-' + liste.childElementCount; b.textContent = c.label; g.setAttribute('aria-labelledby', b.id);
                g.appendChild(b); Array.prototype.forEach.call(c.children, function (o) { ekle(o, g); }); liste.appendChild(g);
            } else ekle(c, liste);
        });
        var devam = document.createElement('div'), ok = document.createElement('span');
        devam.className = 'vt-dd-devam'; devam.setAttribute('aria-hidden', 'true'); ok.className = 'vt-dd-ok'; ok.title = yaz('Aşağıda devamı var');
        ok.innerHTML = '<i class="fa-solid fa-chevron-down"></i>'; devam.appendChild(ok); liste.appendChild(devam);
        var devamGuncelle = function () { kap.classList.toggle('devam', !liste.hidden && liste.scrollHeight - liste.scrollTop - liste.clientHeight > 4); };
        liste.addEventListener('scroll', devamGuncelle, { passive: true });
        ok.addEventListener('click', function (e) { e.stopPropagation(); liste.scrollBy({ top: Math.max(80, liste.clientHeight - 60), behavior: 'smooth' }); });
        sel.parentNode.insertBefore(kap, sel); kap.appendChild(btn); kap.appendChild(liste); kap.appendChild(sel); sel.hidden = true; sel.tabIndex = -1;
        sel._vtSecici = { kap: kap, btn: btn, liste: liste, metin: metin };
        var secenekler = function () { return $$('[role="option"]', liste); };
        var etkin = -1;
        var etkinle = function (i) {
            var s = secenekler(); if (!s.length) return; etkin = Math.max(0, Math.min(s.length - 1, i));
            s.forEach(function (x, j) { x.classList.toggle('etkin', j === etkin); });
            liste.setAttribute('aria-activedescendant', s[etkin].id); s[etkin].scrollIntoView({ block: 'nearest' });
        };
        var kapat = function (odak) { if (liste.hidden) return; liste.hidden = true; kap.classList.remove('acik', 'yukari', 'devam'); btn.setAttribute('aria-expanded', 'false'); if (odak) btn.focus(); };
        var ac = function () {
            seciciEsitle(sel); $$('.vt-dd.acik').forEach(function (d) { if (d !== kap) d.querySelector('select')._vtSecici && kapatDis(d); });
            liste.hidden = false; kap.classList.add('acik'); btn.setAttribute('aria-expanded', 'true');
            var taban = innerHeight, ustSinir = 0;
            for (var e0 = document.elementFromPoint(Math.min(innerWidth - 2, btn.getBoundingClientRect().left + 8), innerHeight - 2); e0 && e0 !== document.body; e0 = e0.parentElement) {
                if (getComputedStyle(e0).position === 'fixed') { taban = Math.min(taban, e0.getBoundingClientRect().top); break; }
            }
            var r = btn.getBoundingClientRect(), alt = taban - r.bottom - 12, ust = r.top - ustSinir - 12, hedef = Math.min(liste.scrollHeight, 320);
            var yukari = alt < hedef && ust > alt; kap.classList.toggle('yukari', yukari);
            liste.style.setProperty('--vt-dd-azami', Math.max(140, Math.min(320, yukari ? ust : alt)) + 'px');
            etkinle(Math.max(0, secenekler().findIndex(function (x) { return x._vtDeger === sel.value; })));
            devamGuncelle(); liste.focus({ preventScroll: true });
        };
        var sec = function (x) { if (!x) return; if (sel.value !== x._vtDeger) { sel.value = x._vtDeger; sel.dispatchEvent(new Event('change', { bubbles: true })); } seciciEsitle(sel); kapat(true); };
        sel._vtKapat = kapat;
        btn.addEventListener('click', function () { liste.hidden ? ac() : kapat(true); });
        btn.addEventListener('keydown', function (e) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].indexOf(e.key) >= 0) { e.preventDefault(); ac(); } });
        liste.addEventListener('keydown', function (e) {
            var s = secenekler();
            if (e.key === 'ArrowDown') { e.preventDefault(); etkinle(etkin + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); etkinle(etkin - 1); }
            else if (e.key === 'Home') { e.preventDefault(); etkinle(0); }
            else if (e.key === 'End') { e.preventDefault(); etkinle(s.length - 1); }
            else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sec(s[etkin]); }
            else if (e.key === 'Escape') { e.preventDefault(); kapat(true); }
            else if (e.key === 'Tab') kapat(false);
        });
        liste.addEventListener('click', function (e) { var x = e.target.closest('[role="option"]'); if (x) sec(x); });
        liste.addEventListener('mousemove', function (e) { var x = e.target.closest('[role="option"]'); if (x) etkinle(secenekler().indexOf(x)); });
        seciciEsitle(sel);
    }
    function kapatDis(d) { var s = d.querySelector('select'); if (s && s._vtKapat) s._vtKapat(false); }
    document.addEventListener('pointerdown', function (e) { $$('.vt-dd.acik').forEach(function (d) { if (!d.contains(e.target)) kapatDis(d); }); });
    $$('[data-vt] select.fk-select, [data-vt-teklif] select.fk-select').forEach(seciciKur);
    var st = { liste: [], tur: 'ozel', paket: null, ekler: [], sure: '6', dev: innerWidth <= 640 ? 'm' : 'd' };

    function sahne(el) {
        var vp = $('.vt-vp', el); if (!vp) return;
        var W = sayi(el, 'data-vt-w'), H = sayi(el, 'data-vt-h'), tek = el.hasAttribute('data-vt-tek');
        var mob = el.classList.contains('is-mobil');
        var zoom = !!el.closest('.vt-panel.is-zoom');
        var vpH = zoom ? Math.max(480, innerHeight - 260) : (el.clientWidth < 500 ? 470 : 560);
        var s, innerH;
        if (mob) {
            var TEL_EN = 300, tel = Math.min(TEL_EN, el.clientWidth - 64), gw0 = sayi(el, 'data-vt-gw');
            if (gw0 > W) tel = Math.min(tel, gw0 / Math.max(1, window.devicePixelRatio || 1));
            var ph = $('.vt-iphone', el); if (ph) ph.style.setProperty('--vt-tel', tel + 'px');
            s = tel / W;
            vp.style.width = tel + 'px'; vp.style.height = ((844 - 47) / 390 * tel) + 'px';
        } else {
            innerH = vpH - 34;
            s = el.clientWidth / W;
            if (tek) { s = Math.min(s, innerH / H); vp.style.width = (W * s) + 'px'; vp.style.height = (H * s) + 'px'; }
            else {
                vp.style.width = ''; vp.style.height = innerH + 'px';
                var rh0 = sayi(el, 'data-vt-rh'), PAY = 16;
                if (rh0 * s > innerH - 2 * PAY) s = (innerH - 2 * PAY) / rh0;
            }
        }
        var gw = sayi(el, 'data-vt-gw');
        if (gw > W) {
            var tavan = gw / Math.max(1, window.devicePixelRatio || 1) / W;
            if (!mob && s > tavan) {
                s = tavan;
                if (mob || tek) { vp.style.width = (W * s) + 'px'; if (tek) vp.style.height = (H * s) + 'px'; }
            }
        }
        vp.classList.toggle('tek', tek && !mob);
        var sz = $('.vt-sizer', vp);
        if (!sz) {
            sz = document.createElement('div'); sz.className = 'vt-sizer';
            var img = document.createElement('img'); img.src = el.getAttribute('data-vt-gorsel'); img.alt = ''; img.draggable = false; img.decoding = 'async';
            var cer = document.createElement('div'); cer.className = 'vt-cerceve';
            var etk = document.createElement('div'); etk.className = 'vt-etk';
            etk.innerHTML = '<span></span><span></span>';
            etk.children[0].textContent = el.getAttribute('data-vt-etiket'); etk.children[1].textContent = el.getAttribute('data-vt-olcu');
            sz.appendChild(img); sz.appendChild(cer); sz.appendChild(etk); vp.appendChild(sz);
        }
        var x = sayi(el, 'data-vt-x'), y = sayi(el, 'data-vt-y'), rw = sayi(el, 'data-vt-rw'), rh = sayi(el, 'data-vt-rh');
        sz.style.width = (W * s) + 'px'; sz.style.height = (H * s) + 'px';
        var cer2 = $('.vt-cerceve', sz);
        var c2 = cerceveYeri(el, s);
        var e = $('.vt-etk', sz);
        e.style.top = c2.y + 'px'; e.classList.remove('alt');
        if (c2.y < 40) { e.classList.add('alt'); e.style.top = (c2.y + c2.h) + 'px'; }
        e.style.left = Math.max(4, c2.x) + 'px';
        requestAnimationFrame(function () { e.style.left = Math.max(4, Math.min(c2.x + c2.w - e.offsetWidth, W * s - e.offsetWidth - 4)) + 'px'; });
        if (!tek || mob) { var ust = y * s - (vp.clientHeight - rh * s) / 2; vp.scrollTop = rh * s > vp.clientHeight ? y * s - 8 : Math.max(0, ust); }
    }

    function cerceveYeri(el, s) {
        return kutuYeri($('.vt-cerceve', el), el, s, { x: sayi(el, 'data-vt-x'), y: sayi(el, 'data-vt-y'), w: sayi(el, 'data-vt-rw'), h: sayi(el, 'data-vt-rh') }, sayi(el, 'data-vt-kose'));
    }
    function kutuYeri(c, el, s, r, kose) {
        var ARALIK = 3, EN_AZ_KOSE = 4, g = ARALIK;
        var k = { x: r.x * s - g, y: r.y * s - g, w: r.w * s + 2 * g, h: r.h * s + 2 * g };
        var gW = sayi(el, 'data-vt-w') * s, gH = sayi(el, 'data-vt-h') * s, ic = 1.5;
        var x1 = Math.min(k.x + k.w, gW - ic), y1 = Math.min(k.y + k.h, gH - ic);
        k.x = Math.max(ic, k.x); k.y = Math.max(ic, k.y); k.w = x1 - k.x; k.h = y1 - k.y;
        c.style.left = k.x + 'px'; c.style.top = k.y + 'px'; c.style.width = k.w + 'px'; c.style.height = k.h + 'px';
        k.r = Math.max(kose * s, EN_AZ_KOSE) + g;
        c.style.borderRadius = k.r + 'px';
        return k;
    }

    function mac() {
        var el = $('[data-vt-mac]'); if (!el || !el.offsetParent) return;
        var W = sayi(el, 'data-vt-w'), H = sayi(el, 'data-vt-h'), x = sayi(el, 'data-vt-x'), y = sayi(el, 'data-vt-y'), rw = sayi(el, 'data-vt-rw'), rh = sayi(el, 'data-vt-rh');
        var cw = el.clientWidth, s = cw / W, ch = cw * 10 / 16;
        var y0 = Math.max(0, Math.min(H - ch / s, y + rh / 2 - (ch / s) * 0.56));
        var sz = $('.vt-sizer', el);
        if (!sz) {
            sz = document.createElement('div'); sz.className = 'vt-sizer';
            var img = document.createElement('img'); img.alt = yaz('Gerçek egzersiz sayfası, üst şerit alanı örnek kreatifle'); img.decoding = 'async';
            var ss = el.getAttribute('data-vt-srcset'); if (ss) { img.sizes = Math.ceil(cw) + 'px'; img.srcset = ss; }
            img.src = el.getAttribute('data-vt-gorsel');
            var cer = document.createElement('div'); cer.className = 'vt-cerceve';
            sz.appendChild(img); sz.appendChild(cer); el.appendChild(sz);
        }
        sz.style.width = cw + 'px'; sz.style.height = (H * s) + 'px'; sz.style.marginTop = (-y0 * s) + 'px';
        var im = $('img', sz); if (im && im.srcset) im.sizes = Math.ceil(cw) + 'px';
        cerceveYeri(el, s);
    }

    if (!kok) { mac(); addEventListener('resize', mac); return; }

    function acikPanel() { return $('[data-vt-pane]:not([hidden])', kok); }
    function cihazSec(panel, cihaz) {
        var var_ = $$('[data-vt-cerceve]', panel).map(function (c) { return c.getAttribute('data-vt-cerceve'); });
        if (var_.indexOf(cihaz) < 0) cihaz = var_[0];
        $$('[data-vt-cerceve]', panel).forEach(function (c) { c.hidden = c.getAttribute('data-vt-cerceve') !== cihaz; });
        $$('[data-vt-cihaz]', panel).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vt-cihaz') === cihaz ? 'true' : 'false'); });
        var sh = $('[data-vt-cerceve="' + cihaz + '"] [data-vt-sahne]', panel); if (sh) sahne(sh);
    }
    function alanSec(k) {
        $$('[data-vt-alan]', kok).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-vt-alan') === k ? 'true' : 'false'); });
        var p = null;
        $$('[data-vt-pane]', kok).forEach(function (x) { var on = x.getAttribute('data-vt-pane') === k; x.hidden = !on; if (on) p = x; });
        if (!p) return;
        cihazSec(p, st.dev);
        var cr = $('[data-vt-cipler]:not([hidden])', kok), ac = cr && $('[aria-selected=true]', cr);
        if (ac && cr.offsetParent) cr.scrollLeft = ac.offsetLeft - 16;
    }
    function grupGoster(grup) {
        $$('[data-vt-ust]', kok).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-vt-ust') === grup ? 'true' : 'false'); });
        $$('[data-vt-sekme]', kok).forEach(function (b) { b.hidden = b.getAttribute('data-vt-grup') !== grup; });
        var pano = $('[data-vt-grup-pano="' + grup + '"]', kok);
        $$('[data-vt-grup-pano]', kok).forEach(function (p) { p.hidden = p !== pano; });
        $$('[data-vt-sekmeli]', kok).forEach(function (x) { x.hidden = !!pano; });
        if (pano) $$('[data-vt-cipler]', kok).forEach(function (c) { c.hidden = true; });
    }
    function sekmeSec(kod, ilkAlan) {
        var sb = $('[data-vt-sekme="' + kod + '"]', kok);
        if (sb && sb.getAttribute('data-vt-grup')) grupGoster(sb.getAttribute('data-vt-grup'));
        $$('[data-vt-sekme]', kok).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-vt-sekme') === kod ? 'true' : 'false'); });
        $$('[data-vt-ray]', kok).forEach(function (r) { r.hidden = r.getAttribute('data-vt-ray') !== kod; });
        $$('[data-vt-cipler]', kok).forEach(function (r) { r.hidden = r.getAttribute('data-vt-cipler') !== kod; });
        var ilk = ilkAlan || ($('[data-vt-ray="' + kod + '"] [data-vt-alan]', kok) || {}).getAttribute && $('[data-vt-ray="' + kod + '"] [data-vt-alan]', kok).getAttribute('data-vt-alan');
        if (ilk) alanSec(ilk);
        var ray = $('.vt-rail', kok); if (ray) ray.scrollTop = 0;
        var pt = $('.vt-ptabs [aria-selected=true]', kok); if (pt && pt.parentElement.scrollWidth > pt.parentElement.clientWidth) pt.parentElement.scrollLeft = pt.offsetLeft - 16;
    }
    function alanaGit(k) {
        var b = $('[data-vt-ray] [data-vt-alan="' + k + '"]', kok); if (!b) return;
        sekmeSec(b.closest('[data-vt-ray]').getAttribute('data-vt-ray'), k);
        document.documentElement.style.scrollBehavior = 'auto';
        $('.vt-ptabs', kok).scrollIntoView({ block: 'start' }); scrollBy(0, -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fit-header-h')) || 113) - 12);
        document.documentElement.style.scrollBehavior = '';
    }

    var teklif = $('[data-vt-teklif]');
    var alanAdi = function (k) { var p = $('[data-vt-pane="' + k + '"]', kok); return p ? p.getAttribute('data-vt-ad') : k; };
    var paketIsit = function () {
        var sel = $('[data-vt-paket-sec]', teklif); if (!sel) return;
        var d = (sel._vtSecici && sel._vtSecici.btn) || sel, bitti = false;
        var bas = function () {
            if (bitti) return; bitti = true; window.removeEventListener('scrollend', bas);
            d.classList.remove('vt-isima'); void d.offsetWidth; d.classList.add('vt-isima');
        };
        d.addEventListener('animationend', function son(e) { if (e.animationName !== 'vt-isima') return; d.classList.remove('vt-isima'); d.removeEventListener('animationend', son); });
        window.addEventListener('scrollend', bas); setTimeout(bas, 700);
    };
    var paketAdi = function (kod) { var o = $('[data-vt-paket-sec] option[value="' + kod + '"]'); return o ? o.textContent.trim() : kod; };
    var LP = $('[data-vt-liste-panel]');
    if (LP && LP.parentElement !== document.body) document.body.appendChild(LP);
    var el = function (ad, sinif, metin) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; };
    function gruplar() {
        var g = [], yer = {};
        st.liste.forEach(function (k) {
            var p = String(alanAdi(k)).split(' · '), sayfa = p[0], ad = p.slice(1).join(' · ') || p[0];
            if (!(sayfa in yer)) { yer[sayfa] = g.length; g.push({ sayfa: sayfa, alanlar: [] }); }
            g[yer[sayfa]].alanlar.push({ kod: k, ad: ad });
        });
        return g;
    }
    function cikarDugmesi(k, ad) {
        var x = el('button'); x.type = 'button'; x.setAttribute('data-vt-cikar', k); x.setAttribute('aria-label', yaz(':ad (:kod) alanını listeden çıkar', { ad: ad, kod: k }));
        x.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'; return x;
    }
    function satir(a, sayfa) {
        var li = el('li', 'vt-oz-satir');
        var m = el('span', 'vt-oz-ad'); m.appendChild(el('b', null, a.ad)); m.appendChild(el('small', null, a.kod + (sayfa ? ' · ' + sayfa : ''))); li.appendChild(m);
        li.appendChild(cikarDugmesi(a.kod, a.ad)); return li;
    }
    function sayim() { var g = gruplar(); return yaz(':n sayfa', { n: g.length }) + ' · ' + yaz(':n alan', { n: st.liste.length }); }
    function ozetCiz(kutu) {
        kutu.textContent = ''; kutu.classList.toggle('vt-oz', !!st.liste.length);
        if (!st.liste.length) { kutu.textContent = yaz('Henüz alan eklemedin; yukarıdaki önizlemeden ekleyebilirsin.'); return; }
        var g = gruplar(), bas = el('div', 'vt-oz-bas');
        bas.appendChild(el('b', null, yaz(':n alan', { n: st.liste.length })));
        var ayrac = el('span', 'vt-oz-ayrac', '·'); ayrac.setAttribute('aria-hidden', 'true'); bas.appendChild(ayrac);
        bas.appendChild(el('span', 'vt-oz-sayfa-sayisi', yaz(':n sayfada', { n: g.length })));
        var ac = el('button', 'vt-oz-ac'); ac.type = 'button'; ac.setAttribute('data-vt-oz-ac', ''); ac.setAttribute('aria-expanded', st.ozAcik ? 'true' : 'false');
        ac.innerHTML = '<span>' + (st.ozAcik ? vtH(yaz('Listeyi gizle')) : vtH(yaz('Listeyi gör'))) + '</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
        bas.appendChild(ac); kutu.appendChild(bas);
        if (st.ozAcik) { var ul = el('ul', 'vt-oz-liste'); g.forEach(function (o) { o.alanlar.forEach(function (a) { ul.appendChild(satir(a, o.sayfa)); }); }); kutu.appendChild(ul); }
    }
    function lpCiz() {
        if (!LP) return;
        var gov = $('[data-vt-lp-govde]', LP); gov.textContent = '';
        if (st.tur === 'paket') {
            $('[data-vt-lp-sayi]', LP).textContent = yaz('Hazır paket');
            var ul = el('ul', 'vt-oz-liste'), li = el('li', 'vt-oz-satir vt-oz-paket');
            var m = el('span', 'vt-oz-ad'); m.appendChild(el('b', null, paketAdi(st.paket))); m.appendChild(el('small', null, yaz('Paket · :sure', { sure: yaz(':n ay', { n: st.sure }) }))); li.appendChild(m); ul.appendChild(li);
            st.ekler.forEach(function (kod) { var c = $('[data-vt-ek="' + kod + '"]'); var e = el('li', 'vt-oz-satir'); var em = el('span', 'vt-oz-ad'); em.appendChild(el('b', null, c ? c.getAttribute('data-vt-ek-ad') : kod)); em.appendChild(el('small', null, yaz('Ek'))); e.appendChild(em); ul.appendChild(e); });
            gov.appendChild(ul); $('[data-vt-lp-temizle]', LP).hidden = true; return;
        }
        $('[data-vt-lp-temizle]', LP).hidden = !st.liste.length;
        $('[data-vt-lp-sayi]', LP).textContent = st.liste.length ? sayim() : '';
        if (!st.liste.length) { gov.appendChild(el('p', 'vt-lp-bos', yaz('Listen boş. Önizlemelerdeki "Teklif listeme ekle" ile alan ekle.'))); return; }
        gruplar().forEach(function (o) {
            var bl = el('section', 'vt-lp-grup'); bl.appendChild(el('h4', null, o.sayfa + ' · ' + o.alanlar.length));
            var ul = el('ul', 'vt-oz-liste'); o.alanlar.forEach(function (a) { ul.appendChild(satir(a, null)); }); bl.appendChild(ul); gov.appendChild(bl);
        });
    }
    function lpAc(ac) {
        if (!LP) return;
        var fab = $('[data-vt-fab]'); LP.hidden = !ac; if (fab) fab.setAttribute('aria-expanded', ac ? 'true' : 'false');
        if (ac) { lpCiz(); var k = $('[data-vt-lp-kapat]', LP); if (k) k.focus({ preventScroll: true }); } else if (fab && !fab.hidden) fab.focus({ preventScroll: true });
    }

    function ciz() {
        $$('[data-vt-ray] [data-vt-alan]', kok).forEach(function (b) { b.classList.toggle('has', st.liste.indexOf(b.getAttribute('data-vt-alan').replace(/^uygulama-(?:[^~]*~)?/, '')) >= 0); });
        $$('[data-vt-pane]', kok).forEach(function (p) {
            var var_ = st.liste.indexOf(p.getAttribute('data-vt-pane').replace(/^uygulama-(?:[^~]*~)?/, '')) >= 0;
            var c = $('[data-vt-chip-listede]', p); if (c) c.hidden = !var_;
            var d = $('[data-vt-listeye]', p);
            d.className = 'btn ' + (var_ ? 'vt-btn-o' : 'vt-btn-p');
            d.innerHTML = var_ ? '<i class="fa-solid fa-check" aria-hidden="true"></i><span>' + vtH(yaz('Teklif listende')) + '</span>' : '<i class="fa-solid fa-plus" aria-hidden="true"></i><span>' + vtH(yaz('Teklif listeme ekle')) + '</span>';
        });
        if (teklif) {
            $$('[data-vt-tur]', teklif).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vt-tur') === st.tur ? 'true' : 'false'); });
            $$('[data-vt-tur-alani]', teklif).forEach(function (a) { a.hidden = a.getAttribute('data-vt-tur-alani') !== st.tur; });
            ozetCiz($('[data-vt-secim]', teklif));
            var sel = $('[data-vt-paket-sec]', teklif);
            if (sel) {
                if (st.paket) sel.value = st.paket; else st.paket = sel.value;
                var set = sel.selectedOptions[0] ? sel.selectedOptions[0].getAttribute('data-vt-set-kodu') : '', ekVar = false;
                $$('[data-vt-ek-set]', teklif).forEach(function (g) { var on = g.getAttribute('data-vt-ek-set') === set; g.hidden = !on; ekVar = ekVar || on; });
                $('[data-vt-ek-yok]', teklif).hidden = ekVar;
            } else st.tur = 'ozel';
            $('[data-vt-sure-sec]', teklif).value = st.sure;
            $$('select', teklif).forEach(seciciEsitle);
            $('[data-vt-tur-girdi]', teklif).value = st.tur;
            var gk = $('[data-vt-alan-girdileri]', teklif); gk.textContent = '';
            if (st.tur === 'ozel') st.liste.forEach(function (k) { var g = document.createElement('input'); g.type = 'hidden'; g.name = 'alanlar[]'; g.value = k; gk.appendChild(g); });
        }
        lpCiz();
        var fab = $('[data-vt-fab]');
        if (fab) { fab.hidden = !(st.liste.length || st.tur === 'paket'); $('[data-vt-fab-metin]', fab).textContent = yaz('Teklif listen · :ozet', { ozet: st.tur === 'paket' ? paketAdi(st.paket).split(' · ').pop() : yaz(':n alan', { n: st.liste.length }) }); }
        $$('[data-vt-sure-metin]').forEach(function (s) { s.textContent = yaz(':n ay', { n: st.sure }); });
        $$('[data-vt-sure]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vt-sure') === st.sure ? 'true' : 'false'); });
    }
    var epostaGirdi = teklif ? $('[data-vt-eposta]', teklif) : null;
    var ALAN_ADLARI = epostaGirdi ? JSON.parse(epostaGirdi.getAttribute('data-vt-eposta-alanlari') || '[]') : [];
    function epostaDuzelt(v) { return String(v || '').trim().toLowerCase(); }
    var epGorunen = teklif ? $('[data-vt-eposta-gorunen]', teklif) : null;
    function epostaTam() { return epGorunen.value.trim(); }
    function epostaParcala(v) { epGorunen.value = String(v || ''); }
    function epostaEsitle() { epostaGirdi.value = epostaDuzelt(epostaTam()); }
    function epostaGecerli(v) { return v.length <= 190 && /^[\x21-\x7e]+$/.test(v) && /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v) && !/\.\.|^\.|\.@|@\./.test(v); }
    function uzaklik(a, b) {
        var o = [], i, j;
        for (j = 0; j <= b.length; j++) o[j] = j;
        for (i = 1; i <= a.length; i++) { var on = o[0]; o[0] = i; for (j = 1; j <= b.length; j++) { var t = o[j]; o[j] = Math.min(o[j] + 1, o[j - 1] + 1, on + (a[i - 1] === b[j - 1] ? 0 : 1)); on = t; } }
        return o[b.length];
    }
    function epostaOneri(v) {
        var p = v.split('@'); if (p.length !== 2 || !p[0] || !p[1] || ALAN_ADLARI.indexOf(p[1]) >= 0) return null;
        var iyi = null, az = Infinity;
        ALAN_ADLARI.forEach(function (a) { var u = uzaklik(p[1], a); if (u <= (a.length <= 8 ? 1 : 2) && u < az) { iyi = a; az = u; } });
        return iyi ? p[0] + '@' + iyi : null;
    }
    var ZORUNLU = { ad: '#vtAd', soyad: '#vtSoyad', marka: '#vtMarka', telefon: '#vtTelefon', kvkk: '#vtKvkk' };
    function hataYaz(ad, var_, metin) {
        var g = ad === 'eposta' ? epGorunen : $(ZORUNLU[ad], teklif), h = $('[data-vt-hata="' + ad + '"]', teklif);
        if (g) { if (var_) g.setAttribute('aria-invalid', 'true'); else g.removeAttribute('aria-invalid'); }
        if (h) { h.hidden = !var_; if (metin) h.textContent = metin; }
    }
    function oneriYaz(oneri) {
        var k = $('[data-vt-eposta-oneri]', teklif); if (!k) return;
        k.hidden = !oneri; k.setAttribute('data-vt-oneri', oneri || '');
        if (oneri) $('[data-vt-eposta-oneri-metin]', k).textContent = yaz(':alan mu demek istediniz?', { alan: oneri.split('@')[1] });
    }
    function epostaDenetle(gonderim) {
        var v = epostaDuzelt(epostaTam()); epostaGirdi.value = v; if (v) epostaParcala(v);
        var hata = !v ? (gonderim ? epostaGirdi.getAttribute('data-vt-hata-bos') : null) : (epostaGecerli(v) ? null : epostaGirdi.getAttribute('data-vt-hata-bicim'));
        hataYaz('eposta', !!hata, hata);
        oneriYaz(hata || !v ? null : epostaOneri(v));
        return hata;
    }
    /* Telefon isteğe bağlı; yazıldıysa Türkiye'de 5 ile başlayan 10 hane, öbür ülkelerde 6–14 hane */
    function telefonHatasi(g) {
        var r = g.value.replace(/\D/g, ''), u = $('[data-vt-telefon-ulke]', teklif); if (!r) return null;
        if (!u || u.value === 'TR') return /^5\d{9}$/.test(r) ? null : 'Telefonu 5 ile başlayan 10 hane olarak yaz ya da boş bırak.';
        return r.length >= 6 && r.length <= 14 ? null : 'Telefonu 6–14 hane olarak yaz ya da boş bırak.';
    }
    function denetle() {
        var ilk = null;
        ['ad', 'soyad', 'marka'].forEach(function (ad) {
            var g = $(ZORUNLU[ad], teklif), bos = !g.value.trim();
            hataYaz(ad, bos); if (bos && !ilk) ilk = g;
        });
        if (epostaDenetle(true) && !ilk) ilk = epGorunen;
        var tel = $(ZORUNLU.telefon, teklif), telHata = telefonHatasi(tel);
        hataYaz('telefon', !!telHata, telHata); if (telHata && !ilk) ilk = tel;
        var onay = $(ZORUNLU.kvkk, teklif), onaysiz = !onay.checked;
        hataYaz('kvkk', onaysiz); if (onaysiz && !ilk) ilk = onay;
        if (ilk) ilk.focus();
        return !ilk;
    }
    if (epGorunen) epGorunen.addEventListener('blur', function () { epostaDenetle(false); });
    function setSec(kod) {
        $$('[data-vt-set]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-vt-set') === kod ? 'true' : 'false'); });
        $$('[data-vt-set-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-vt-set-pane') !== kod; });
        $$('[data-vt-set-aciklama]').forEach(function (p) { p.hidden = p.getAttribute('data-vt-set-aciklama') !== kod; });
    }
    function zoom(panel, ac) { panel.classList.toggle('is-zoom', ac); var sh = $('[data-vt-cerceve]:not([hidden]) [data-vt-sahne]', panel); if (sh) sahne(sh); }

    document.addEventListener('click', function (e) {
        var t = e.target.closest('button, a'); if (!t) return;
        if (t.hasAttribute('data-vt-ust')) {
            var ilkSekme = $('[data-vt-sekme][data-vt-grup="' + t.getAttribute('data-vt-ust') + '"]', kok);
            if (ilkSekme) sekmeSec(ilkSekme.getAttribute('data-vt-sekme')); else grupGoster(t.getAttribute('data-vt-ust'));
            return;
        }
        if (t.hasAttribute('data-vt-sekme')) { sekmeSec(t.getAttribute('data-vt-sekme')); return; }
        if (t.hasAttribute('data-vt-alan')) { alanSec(t.getAttribute('data-vt-alan')); return; }
        if (t.hasAttribute('data-vt-cihaz')) { st.dev = t.getAttribute('data-vt-cihaz'); cihazSec(t.closest('[data-vt-pane]'), st.dev); return; }
        if (t.hasAttribute('data-vt-buyut')) { zoom(t.closest('[data-vt-pane]'), true); return; }
        if (t.hasAttribute('data-vt-kapat')) { zoom(t.closest('[data-vt-pane]'), false); return; }
        if (t.hasAttribute('data-vt-listeye')) { var k = t.getAttribute('data-vt-listeye'), i = st.liste.indexOf(k); if (i < 0) st.liste.push(k); else st.liste.splice(i, 1); st.tur = 'ozel'; ciz(); return; }
        if (t.hasAttribute('data-vt-fab')) { e.preventDefault(); lpAc(LP ? LP.hidden : false); return; }
        if (t.hasAttribute('data-vt-lp-kapat')) { lpAc(false); return; }
        if (t.hasAttribute('data-vt-lp-temizle')) { st.liste = []; ciz(); return; }
        if (t.hasAttribute('data-vt-lp-forma')) { e.preventDefault(); LP.hidden = true; var fb = $('[data-vt-fab]'); if (fb) fb.setAttribute('aria-expanded', 'false'); var tk = document.getElementById('teklif'); if (tk) tk.scrollIntoView({ block: 'start' }); return; }
        if (t.hasAttribute('data-vt-oz-ac')) { st.ozAcik = !st.ozAcik; ciz(); var y = $('[data-vt-oz-ac]', teklif); if (y) y.focus({ preventScroll: true }); return; }
        if (t.hasAttribute('data-vt-cikar')) { st.liste.splice(st.liste.indexOf(t.getAttribute('data-vt-cikar')), 1); ciz(); return; }
        if (t.hasAttribute('data-vt-paket-git')) { setSec(t.getAttribute('data-vt-paket-git')); var pk = $('#paketler'); if (pk) pk.scrollIntoView({ block: 'start' }); return; }
        if (t.hasAttribute('data-vt-set')) { setSec(t.getAttribute('data-vt-set')); return; }
        if (t.hasAttribute('data-vt-onizle')) { alanaGit(t.getAttribute('data-vt-onizle')); return; }
        if (t.hasAttribute('data-vt-sure')) { st.sure = t.getAttribute('data-vt-sure'); ciz(); return; }
        if (t.hasAttribute('data-vt-tur')) { st.tur = t.getAttribute('data-vt-tur'); ciz(); return; }
        if (t.hasAttribute('data-vt-paket-iste')) {
            var pk = t.getAttribute('data-vt-paket-iste');
            if (!teklif || !$('[data-vt-paket-sec] option[value="' + pk + '"]', teklif)) return;
            e.preventDefault();
            st.tur = 'paket'; st.paket = pk; st.ekler = []; $$('[data-vt-ek]').forEach(function (c) { c.checked = false; });
            ciz();
            try { history.replaceState(null, '', '?paket=' + encodeURIComponent(pk) + '#teklif'); } catch (x) { }
            (document.getElementById('teklif') || teklif).scrollIntoView({ block: 'start' });
            paketIsit();
            return;
        }
        if (t.hasAttribute('data-vt-eposta-duzelt')) { var on = t.closest('[data-vt-eposta-oneri]').getAttribute('data-vt-oneri'); if (on) { epostaParcala(on); epostaEsitle(); oneriYaz(null); hataYaz('eposta', false); epGorunen.focus(); } return; }
    });
    if (teklif) teklif.addEventListener('submit', function (e) {
        if (!denetle()) { e.preventDefault(); return; }
        epostaEsitle(); epGorunen.value = epostaGirdi.value;
        ciz();
        var d = $('[data-vt-teklif-git]', teklif); d.disabled = true; d.setAttribute('aria-busy', 'true');
    });
    document.addEventListener('change', function (e) {
        var t = e.target;
        if (t.matches('[data-vt-paket-sec]')) { st.paket = t.value; st.ekler = []; $$('[data-vt-ek]').forEach(function (c) { c.checked = false; }); ciz(); }
        if (t.matches('[data-vt-ek]')) { var kod = t.getAttribute('data-vt-ek'); st.ekler = st.ekler.filter(function (x) { return x !== kod; }); if (t.checked) st.ekler.push(kod); }
        if (t.matches('[data-vt-sure-sec]')) { st.sure = t.value; ciz(); }
        if (t.matches('[data-vt-kvkk]') && t.checked) hataYaz('kvkk', false);
    });
    document.addEventListener('input', function (e) {
        var t = e.target;
        ['ad', 'soyad', 'marka'].forEach(function (ad) { if (teklif && t === $(ZORUNLU[ad], teklif) && t.value.trim()) hataYaz(ad, false); });
        if (t === epGorunen) { epostaEsitle(); oneriYaz(null); if (t.hasAttribute('aria-invalid') && epostaGecerli(epostaGirdi.value)) hataYaz('eposta', false); }
        if (t.matches('[data-vt-not]')) { var c = $('[data-vt-not-sayac]', teklif); if (c) c.textContent = t.value.length + '/' + t.maxLength; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $$('.vt-panel.is-zoom').forEach(function (p) { zoom(p, false); }); if (LP && !LP.hidden) lpAc(false); } });
    document.addEventListener('click', function (e) { if (LP && !LP.hidden && document.contains(e.target) && !LP.contains(e.target) && !e.target.closest('[data-vt-fab]')) lpAc(false); });
    var yeniden; addEventListener('resize', function () { clearTimeout(yeniden); yeniden = setTimeout(function () { mac(); var p = acikPanel(); if (p) { var sh = $('[data-vt-cerceve]:not([hidden]) [data-vt-sahne]', p); if (sh) sahne(sh); } }, 120); });

    var q = new URLSearchParams(location.search);
    if (q.get('dev') === 'd' || q.get('dev') === 'm') st.dev = q.get('dev');
    if (q.has('yeni')) {
        try { history.replaceState(null, '', location.pathname + '#teklif'); } catch (x) { }
        var formaIn = function () { var tk = document.getElementById('teklif'); if (tk) tk.scrollIntoView({ block: 'start' }); };
        setTimeout(formaIn, 0);
        if (document.readyState !== 'complete') addEventListener('load', function () { setTimeout(formaIn, 0); });
    }
    if (teklif && teklif.hasAttribute('data-vt-eski')) {
        st.tur = $('[data-vt-tur-girdi]', teklif).value === 'paket' && $('[data-vt-paket-sec]', teklif) ? 'paket' : 'ozel';
        var ps = $('[data-vt-paket-sec]', teklif); if (ps) st.paket = ps.value;
        st.ekler = $$('[data-vt-ek]:checked', teklif).map(function (c) { return c.getAttribute('data-vt-ek'); });
        $$('[data-vt-alan-girdileri] input', teklif).forEach(function (g) { if ($('[data-vt-pane="' + g.value + '"]', kok)) st.liste.push(g.value); });
        st.sure = $('[data-vt-sure-sec]', teklif).value;
        setTimeout(function () { (document.getElementById('teklif') || teklif).scrollIntoView({ block: 'start' }); }, 0);
    } else {
        (q.get('sec') || '').split(',').forEach(function (k) { if (k && $('[data-vt-pane="' + k + '"]', kok)) st.liste.push(k); });
        if (q.get('paket') && $('[data-vt-paket-sec] option[value="' + q.get('paket') + '"]')) { st.tur = 'paket'; st.paket = q.get('paket'); var o = $('[data-vt-paket-sec] option[value="' + st.paket + '"]'); setSec(o.getAttribute('data-vt-set-kodu')); }
    }
    var tesekkur = $('[data-vt-tesekkur]');
    if (tesekkur) setTimeout(function () { document.getElementById('teklif').scrollIntoView({ block: 'start' }); }, 0);
    if (tesekkur) { var odakla = function () { setTimeout(function () { tesekkur.focus({ preventScroll: true }); }, 0); }; if (document.readyState === 'complete') odakla(); else addEventListener('load', odakla); }
    /* Form ekrandayken "Teklif listen" düğmesi alanların üstüne binmesin. */
    var bolum = document.getElementById('teklif'), fabD = $('[data-vt-fab]');
    if (bolum && fabD && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { fabD.classList.toggle('vt-fab--gizli', e[0].isIntersecting); }, { rootMargin: '-30% 0px -30% 0px' }).observe(bolum);
    mac();
    var slot = q.get('slot') && $('[data-vt-ray] [data-vt-alan="' + q.get('slot') + '"]', kok);
    if (slot) sekmeSec(slot.closest('[data-vt-ray]').getAttribute('data-vt-ray'), q.get('slot'));
    else { var ilk = acikPanel(); if (ilk) cihazSec(ilk, st.dev); }
    ciz();
})();
