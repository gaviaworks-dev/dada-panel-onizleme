/* =====================================================================
   ÇEKİRDEK · ZENGİN METİN EDİTÖRÜ (TipTap 2, assets/vendor/tiptap-2.27.3)
   Uzun metin alanı olan her yerde aynı editör (Tutarlılık): haber gövdesi, açıklamalar,
   yasal metinler, sayfalar. Ekip seçimi: 24.11.2026.

   Kullanım:
     <div class="kb-editor" data-editor-ad="Haber Metni" [data-editor-kisa] [data-editor-medya]>
       <div class="kz-alan ke-alan" data-zorunlu> …başlangıç HTML… </div>
     </div>
   - data-editor-kisa : kısa alan (açıklama); başlık ve medya düğmeleri yok.
   - data-editor-medya: görsel, video ve gömülü içerik düğmeleri (Multimedya modülüyle bağlanır).
   - Alt çubukta kelime, karakter ve okuma süresi.
   - Bağlantı ekleme satır içi kutudan (tarayıcının açılır kutusu kullanılmaz).
   ===================================================================== */
(function(){
  'use strict';
  var T = window.TipTap; if(!T) return;
  function dugme(k, ikon, ad, ek){ return '<button type="button" data-ke="' + k + '" title="' + ad + '" aria-label="' + ad + '"' + (ek || '') + '><i class="fa-solid ' + ikon + '" aria-hidden="true"></i></button>'; }
  var AYIR = '<span class="kz-ayir"></span>';
  /* hizalama eklentisi: paragraf ve başlıkta text-align (sola · ortala · sağa · iki yana yasla) */
  var HIZA = { hizaSol: 'left', hizaOrta: 'center', hizaSag: 'right', hizaIki: 'justify' }, HIZA_TUR = ['paragraph', 'heading'];
  var kbHizala = T.Placeholder.constructor.create({
    name: 'textAlign',
    addGlobalAttributes: function(){ return [{ types: HIZA_TUR, attributes: { textAlign: { default: null,
      parseHTML: function(el){ var v = el.style.textAlign; return /^(left|center|right|justify)$/.test(v) ? v : null; },
      renderHTML: function(a){ return a.textAlign && a.textAlign !== 'left' ? { style: 'text-align:' + a.textAlign } : {}; } } } }]; },
    addCommands: function(){ return {
      setTextAlign: function(yon){ return function(o){ return HIZA_TUR.map(function(t){ return o.commands.updateAttributes(t, { textAlign: yon }); }).some(Boolean); }; } }; }
  });
/* EK10 (2026-12-16) · editör medya düğmeleri — yama_ek10.py yazar
     Görsel ekle: medya havuzu penceresi (form.js kbMedyaSec: havuzdan seç ya da Bilgisayardan Yükle; tür/boyut denetimi) → imleç yerine
     <figure class="ke-gorsel"><img src alt></figure>. Video ekle (YouTube, Vimeo) ve Gömülü içerik (X, Instagram, YouTube): bağlantı satırı
     (.ke-link kalıbı), adres denetlenir, <figure class="ke-gomulu" data-tur data-url data-kimlik> kartı eklenir (yayında oynatıcı/gömme çizilir). */
  var EK10_PLATFORM = { youtube: { ad: 'YouTube videosu', ikon: 'fa-brands fa-youtube' }, vimeo: { ad: 'Vimeo videosu', ikon: 'fa-brands fa-vimeo-v' }, x: { ad: 'X gönderisi', ikon: 'fa-brands fa-x-twitter' }, instagram: { ad: 'Instagram gönderisi', ikon: 'fa-brands fa-instagram' } };
  function ek10Platform(v){
    var m;
    if((m = v.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/))) return { tur: 'youtube', kimlik: m[1] };
    if((m = v.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)/))) return { tur: 'vimeo', kimlik: m[1] };
    if((m = v.match(/^https?:\/\/(?:www\.|mobile\.)?(?:twitter|x)\.com\/\w+\/status\/(\d+)/))) return { tur: 'x', kimlik: m[1] };
    if((m = v.match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:p|reel|tv)\/([\w-]+)/))) return { tur: 'instagram', kimlik: m[1] };
    return null;
  }
  var EK10_DUGUMLER = (function(){
    try {
      var e0 = new T.Editor({ extensions: [T.StarterKit] }), n0 = e0.extensionManager.extensions.filter(function(x){ return x.type === 'node'; })[0], N = n0 && n0.constructor; e0.destroy();
      if(!N || typeof N.create !== 'function') return [];
      var img = function(el){ return el.matches('img') ? el : el.querySelector('img'); };
      var gorsel = N.create({ name: 'kbGorsel', group: 'block', atom: true, draggable: true, selectable: true,
        addAttributes: function(){ return { src: { default: null, parseHTML: function(el){ var i = img(el); return i && i.getAttribute('src'); } }, alt: { default: '', parseHTML: function(el){ var i = img(el); return (i && i.getAttribute('alt')) || ''; } } }; },
        parseHTML: function(){ return [{ tag: 'figure.ke-gorsel' }, { tag: 'img[src]' }]; },
        renderHTML: function(o){ var a = o.node.attrs; return ['figure', { class: 'ke-gorsel' }, ['img', { src: a.src, alt: a.alt || '' }]]; } });
      var veri = function(ad){ return { default: '', parseHTML: function(el){ return el.getAttribute('data-' + ad) || ''; } }; };
      var gomulu = N.create({ name: 'kbGomulu', group: 'block', atom: true, draggable: true, selectable: true,
        addAttributes: function(){ return { url: veri('url'), tur: veri('tur'), kimlik: veri('kimlik') }; },
        parseHTML: function(){ return [{ tag: 'figure.ke-gomulu' }]; },
        renderHTML: function(o){ var a = o.node.attrs, p = EK10_PLATFORM[a.tur] || { ad: 'Gömülü içerik', ikon: 'fa-solid fa-code' };
          return ['figure', { class: 'ke-gomulu', 'data-tur': a.tur, 'data-url': a.url, 'data-kimlik': a.kimlik }, ['span', { class: 'ke-gomulu-ikon', 'aria-hidden': 'true' }, ['i', { class: p.ikon }]], ['figcaption', {}, ['b', {}, p.ad + (a.kimlik ? ' · ' + a.kimlik : '')], ['span', {}, a.url]]]; } });
      return [gorsel, gomulu];
    } catch(x){ return []; }
  })();
  function ek10Medya(k, ed, K, b){
    if(!EK10_DUGUMLER.length) return false;
    if(k === 'gorsel'){
      if(!window.kbMedyaSec){ window.kbBildir('Medya havuzu bu sayfada yüklü değil', null, 'uyari'); return true; }
      window.kbMedyaSec(b, function(g){
        var ad = String(g.bilgi || '').replace(/^(Havuzdan|Yüklendi):\s*/, '').split(' · ')[0];
        ed.chain().focus().insertContent({ type: 'kbGorsel', attrs: { src: g.url, alt: ad } }).run();
        window.kbBildir('Görsel metne eklendi' + (ad ? ': ' + ad : ''));
      });
      return true;
    }
    var bar = K.querySelector('.ke-medya-bag');
    if(!bar){
      bar = document.createElement('div'); bar.className = 'ke-link ke-medya-bag'; bar.hidden = true;
      bar.innerHTML = '<i class="fa-solid fa-video" aria-hidden="true"></i><input type="url" inputmode="url" autocomplete="off"><button type="button" class="btn btn-acc btn-sm" data-ke-mb="ekle">Ekle</button><button type="button" class="kb-bag" data-ke-mb="vazgec">Vazgeç</button><p class="fhint ke-mb-durum" role="status" aria-live="polite"></p>';
      var lk = K.querySelector('.ke-link:not(.ke-medya-bag)'); K.insertBefore(bar, lk ? lk.nextSibling : K.querySelector('.ke-alan'));
      var inp = bar.querySelector('input'), dr = bar.querySelector('.ke-mb-durum');
      var izin = function(){ return bar.dataset.mod === 'video' ? ['youtube', 'vimeo'] : ['x', 'instagram', 'youtube']; };
      var yanlis = function(){ return bar.dataset.mod === 'video' ? 'Bağlantı tanınmadı. YouTube ya da Vimeo video adresi girin.' : 'Bağlantı tanınmadı. X, Instagram ya da YouTube gönderi adresi girin.'; };
      var coz = function(){ var v = inp.value.trim(); if(v && !/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, ''); var p = v && ek10Platform(v); return p && izin().indexOf(p.tur) > -1 ? { url: v, tur: p.tur, kimlik: p.kimlik } : null; };
      var goster = function(zorla){ var v = inp.value.trim(), p = coz(); dr.className = 'fhint ke-mb-durum' + (!v ? '' : p ? ' is-ok' : zorla ? ' is-hata' : '');
        dr.innerHTML = !v ? '' : p ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>' + EK10_PLATFORM[p.tur].ad + ' tanındı · kimlik ' + p.kimlik.replace(/[<&"]/g, '') : zorla ? '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>' + yanlis() : '';
        inp.setAttribute('aria-invalid', v && !p && zorla ? 'true' : 'false'); return p; };
      var kapat = function(){ bar.hidden = true; ed.commands.focus(); };
      var ekle = function(){ var p = goster(true); if(!p){ inp.focus(); return; }
        ed.chain().focus().insertContent({ type: 'kbGomulu', attrs: p }).run(); bar.hidden = true; window.kbBildir(EK10_PLATFORM[p.tur].ad + ' metne eklendi'); };
      inp.addEventListener('input', function(){ goster(false); });
      inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); ekle(); } if(e.key === 'Escape'){ e.stopPropagation(); kapat(); } });
      bar.addEventListener('click', function(e){ var x = e.target.closest('[data-ke-mb]'); if(!x) return; if(x.dataset.keMb === 'ekle') ekle(); else kapat(); });
    }
    var video = k === 'video', i = bar.querySelector('input');
    var lk2 = K.querySelector('.ke-link:not(.ke-medya-bag)'); if(lk2) lk2.hidden = true;
    bar.dataset.mod = video ? 'video' : 'gomulu';
    bar.querySelector('i').className = 'fa-solid ' + (video ? 'fa-video' : 'fa-code');
    i.placeholder = video ? 'https://www.youtube.com/watch?v=… ya da vimeo.com/…' : 'https://x.com/…/status/… · instagram.com/p/… · youtube.com/…';
    i.setAttribute('aria-label', video ? 'Video bağlantısı' : 'Gömülü içerik bağlantısı');
    i.value = ''; bar.querySelector('.ke-mb-durum').innerHTML = ''; bar.querySelector('.ke-mb-durum').className = 'fhint ke-mb-durum';
    bar.hidden = false; i.focus();
    return true;
  }
  /* EK10 SON */
  /* çekmece/pencere içinde de kurulsun: kbKurucu varsa ona kaydedilir (kbAc → kbKur) */
  (window.kbKurucu ? function(f){ window.kbKurucu('.kb-editor', f); } : function(f){ document.querySelectorAll('.kb-editor').forEach(f); })(function(K){
    var alan = K.querySelector('.ke-alan'); if(!alan || alan._kbEditor) return;
    var kisa = K.hasAttribute('data-editor-kisa'), medya = K.hasAttribute('data-editor-medya'), ad = K.getAttribute('data-editor-ad') || 'Metin';
    var ilk = alan.innerHTML.trim(); alan.innerHTML = '';

    var arac = document.createElement('div'); arac.className = 'ke-arac'; arac.setAttribute('role', 'toolbar'); arac.setAttribute('aria-label', ad + ' biçimi');
    arac.innerHTML = (kisa ? '' : '<div class="ke-blok" role="group" aria-label="Paragraf türü"><button type="button" data-ke="p" aria-pressed="false">Paragraf</button><button type="button" data-ke="h2" aria-pressed="false">Ara başlık</button><button type="button" data-ke="h3" aria-pressed="false">Alt başlık</button></div>' + AYIR)
      + dugme('bold', 'fa-bold', 'Kalın (⌘B)') + dugme('italic', 'fa-italic', 'İtalik (⌘I)') + dugme('underline', 'fa-underline', 'Altı çizili (⌘U)') + (kisa ? '' : dugme('strike', 'fa-strikethrough', 'Üstü çizili'))
      + dugme('link', 'fa-link', 'Bağlantı (⌘K)') + AYIR
      + dugme('bulletList', 'fa-list-ul', 'Madde listesi') + dugme('orderedList', 'fa-list-ol', 'Numaralı liste') + (kisa ? '' : dugme('blockquote', 'fa-quote-right', 'Alıntı') + dugme('hr', 'fa-minus', 'Ayırıcı çizgi'))
      + (medya ? AYIR + dugme('gorsel', 'fa-image', 'Görsel ekle') + dugme('video', 'fa-video', 'Video ekle') + dugme('gomulu', 'fa-code', 'Gömülü içerik (X, Instagram, YouTube)') : '')
      + AYIR + dugme('hizaSol', 'fa-align-left', 'Sola hizala') + dugme('hizaOrta', 'fa-align-center', 'Ortala') + dugme('hizaSag', 'fa-align-right', 'Sağa hizala') + dugme('hizaIki', 'fa-align-justify', 'İki yana yasla')
      + AYIR + dugme('temizle', 'fa-text-slash', 'Biçimi temizle') + dugme('undo', 'fa-rotate-left', 'Geri al (⌘Z)') + dugme('redo', 'fa-rotate-right', 'Yinele (⇧⌘Z)');
    var link = document.createElement('div'); link.className = 'ke-link'; link.hidden = true;
    link.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i><input type="url" placeholder="https://… ya da dadagourmet.com/…" aria-label="Bağlantı adresi"><button type="button" class="btn btn-acc btn-sm" data-ke-link="uygula">Uygula</button><button type="button" class="btn btn-ghost btn-sm" data-ke-link="kaldir">Kaldır</button><button type="button" class="kb-bag" data-ke-link="vazgec">Vazgeç</button>';
    var alt = document.createElement('div'); alt.className = 'ke-alt';
    K.insertBefore(arac, alan); K.insertBefore(link, alan); K.appendChild(alt);

    var ed = new T.Editor({
      element: alan,
      extensions: [
        T.StarterKit.configure({ heading: { levels: [2, 3] }, codeBlock: false, code: false }),
        T.Underline,
        T.Link.configure({ openOnClick: false, autolink: true, HTMLAttributes: { rel: 'noopener', target: null } }),
        T.Placeholder.configure({ placeholder: K.getAttribute('data-editor-yer') || (ad + ' yazın…') }),
        T.CharacterCount,
        kbHizala
      ].concat(typeof EK10_DUGUMLER !== 'undefined' ? EK10_DUGUMLER : []), /* EK10: görsel ve gömülü içerik düğümü */
      content: ilk || '<p></p>',
      editorProps: { attributes: { 'aria-label': ad, role: 'textbox', 'aria-multiline': 'true', class: 'ke-icerik' } },
      onUpdate: function(){ durum(); K.dispatchEvent(new Event('input', { bubbles:true })); },
      onSelectionUpdate: durum, onFocus: function(){ K.classList.add('is-odak'); }, onBlur: function(){ K.classList.remove('is-odak'); }
    });
    alan._kbEditor = ed;

    function durum(){
      arac.querySelectorAll('[data-ke]').forEach(function(b){
        var k = b.dataset.ke, on = false;
        if(k === 'p') on = ed.isActive('paragraph'); else if(k === 'h2') on = ed.isActive('heading', { level:2 }); else if(k === 'h3') on = ed.isActive('heading', { level:3 });
        else if(/^(bold|italic|underline|strike|link|bulletList|orderedList|blockquote)$/.test(k)) on = ed.isActive(k);
        b.classList.toggle('is-on', on); if(b.hasAttribute('aria-pressed') || on) b.setAttribute('aria-pressed', on);
        if(HIZA[k]){ on = ed.isActive({ textAlign: HIZA[k] }) || (k === 'hizaSol' && !ed.isActive({ textAlign: 'center' }) && !ed.isActive({ textAlign: 'right' }) && !ed.isActive({ textAlign: 'justify' })); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }
        if(k === 'undo') b.disabled = !ed.can().undo(); if(k === 'redo') b.disabled = !ed.can().redo();
      });
      var kel = ed.storage.characterCount.words(), kar = ed.storage.characterCount.characters();
      alt.innerHTML = '<span><b>' + kel.toLocaleString('tr') + '</b> kelime</span><span><b>' + kar.toLocaleString('tr') + '</b> karakter</span><span>Okuma <b>' + Math.max(1, Math.round(kel / 200)) + ' dk</b></span>';
    }
    function linkAc(){
      link.hidden = false; var i = link.querySelector('input'); i.value = ed.getAttributes('link').href || ''; i.focus(); i.select();
    }
    function linkKapat(){ link.hidden = true; ed.commands.focus(); }
    arac.addEventListener('mousedown', function(e){ if(e.target.closest('button')) e.preventDefault(); });
    arac.addEventListener('click', function(e){
      var b = e.target.closest('[data-ke]'); if(!b) return;
      var k = b.dataset.ke, c = ed.chain().focus();
      if(k === 'p') c.setParagraph().run(); else if(k === 'h2') c.toggleHeading({ level:2 }).run(); else if(k === 'h3') c.toggleHeading({ level:3 }).run();
      else if(k === 'bold') c.toggleBold().run(); else if(k === 'italic') c.toggleItalic().run(); else if(k === 'underline') c.toggleUnderline().run(); else if(k === 'strike') c.toggleStrike().run();
      else if(k === 'bulletList') c.toggleBulletList().run(); else if(k === 'orderedList') c.toggleOrderedList().run(); else if(k === 'blockquote') c.toggleBlockquote().run();
      else if(k === 'hr') c.setHorizontalRule().run(); else if(k === 'temizle') c.unsetAllMarks().clearNodes().run();
      else if(HIZA[k]) c.setTextAlign(HIZA[k]).run();
      else if(k === 'undo') c.undo().run(); else if(k === 'redo') c.redo().run();
      else if(k === 'link') linkAc();
      else if((k === 'gorsel' || k === 'video' || k === 'gomulu') && typeof ek10Medya === 'function' && ek10Medya(k, ed, K, b)){ /* EK10 */ }
      else if(k === 'gorsel' || k === 'video' || k === 'gomulu') window.kbBildir({ gorsel:'Metne görsel ekleme medya havuzundan açılacak (Multimedya modülüyle)', video:'Metne video ekleme Multimedya modülüyle gelecek', gomulu:'Gömülü içerik (X, Instagram, YouTube) Multimedya modülüyle gelecek' }[k]);
      durum();
    });
    link.addEventListener('click', function(e){
      var b = e.target.closest('[data-ke-link]'); if(!b) return;
      var v = link.querySelector('input').value.trim();
      if(b.dataset.keLink === 'uygula'){ if(v){ if(!/^https?:\/\//.test(v)) v = 'https://' + v.replace(/^\/+/, ''); ed.chain().focus().extendMarkRange('link').setLink({ href: v }).run(); } else ed.chain().focus().extendMarkRange('link').unsetLink().run(); }
      if(b.dataset.keLink === 'kaldir') ed.chain().focus().extendMarkRange('link').unsetLink().run();
      linkKapat(); durum();
    });
    link.querySelector('input').addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); link.querySelector('[data-ke-link="uygula"]').click(); } if(e.key === 'Escape'){ e.stopPropagation(); linkKapat(); } });
    K.addEventListener('keydown', function(e){ if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); linkAc(); } });
    durum();
  });
  /* AI adımı ve "yeni kayıt" için: alanın içeriğini editör üzerinden yaz */
  window.kbEditorYaz = function(alan, html){ if(alan && alan._kbEditor) alan._kbEditor.commands.setContent(html || '<p></p>', true); else if(alan) alan.innerHTML = html; };
})();
