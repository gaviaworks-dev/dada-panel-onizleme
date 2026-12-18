/* =====================================================================
   TALEP VE BAŞVURU AYRINTISI · bütün yönetim panellerinde aynı dosya
   Detay sayfası: <script type="application/json" id="tdKayit">{"varsayilan":"id","kayitlar":{"id":{…}}}</script> ve hemen ardından bu dosya
   (ortak betiklerden ÖNCE: telefon, açılır liste gibi bileşenler dolu değerle kurulur).
   - [data-td="alan"] değer · [data-td-href="alan"] bağlantı · [data-td-varsa="alan"] yalnız doluysa görünür
   - [data-td-blok="belgeler|farklar|kiyas|gecmis"] kayıttan çizilir
   - [data-td-ulas] telefon ve e-posta düğmeleri (form alanını izler: data-tel, data-eposta seçicileri)
   - [data-td-onizle] / [data-td-indir] belge önizleme ve indirme (data-dosya, data-ad, data-bilgi)
   - .kb-secim[data-td-karar]: seçenekte data-durum, data-durum-ad, data-sinif, data-gerekce="Etiket", data-kapanir, data-onay, data-td-mesaj
   - seçenekte data-ek-alan="ad": [data-td-ek="ad"] içindeki zorunlu liste açılır; seçilenin data-veri'si kayda yazılır (data-belge varsa belge satırı eklenir) · data-yalniz="durum": yalnız o durumda görünür
   - [data-td-anlam='{"durum":"açıklama"}']: durumun ne demek olduğu
   Liste sayfası: <section data-liste data-td-liste="anahtar"> → bu oturumda verilen karar satırın durumuna yansır.
   ===================================================================== */
(function(){
  var D = document, $ = function(s, k){ return (k || D).querySelector(s); }, $$ = function(s, k){ return Array.prototype.slice.call((k || D).querySelectorAll(s)); };
  function es(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function oku(a){ try { return JSON.parse(sessionStorage.getItem('tdKarar:' + a) || '{}'); } catch (x) { return {}; } }
  function yaz(a, id, v){ try { var d = oku(a); d[id] = v; sessionStorage.setItem('tdKarar:' + a, JSON.stringify(d)); } catch (x) {} }
  function simdi(){ var g = {}; new Intl.DateTimeFormat('tr-TR', { timeZone:'Europe/Istanbul', day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit', hour12:false }).formatToParts(new Date()).forEach(function(x){ g[x.type] = x.value; }); return g.day + '.' + g.month + '.' + g.year + ' ' + ('0' + (+g.hour % 24)).slice(-2) + '.' + g.minute; }
  function pstat(d){ return '<span class="pstat ' + es(d[2]) + '">' + es(d[1]) + '</span>'; }

  /* ---------- belge: önizle ve indir ---------- */
  function belgeDug(b){
    if (!b.dosya) return '<span class="td-yok">Yüklenmedi</span>';
    var n = ' data-dosya="' + es(b.dosya) + '" data-ad="' + es(b.ad) + '" data-bilgi="' + es(b.bilgi || '') + '"';
    return '<span class="td-belge-dug"><button type="button" class="btn btn-ghost btn-sm" data-td-onizle' + n + '>' + ik('fa-eye') + 'Önizle</button><button type="button" class="btn btn-ghost btn-sm" data-td-indir' + n + '>' + ik('fa-download') + 'İndir</button></span>';
  }
  function resimMi(d){ return /\.(jpe?g|png|webp)$/i.test(d); }
  function sade(x){ return String(x).replace(/[çÇğĞıİöÖşŞüÜ]/g, function(c){ return { 'ç':'c','Ç':'C','ğ':'g','Ğ':'G','ı':'i','İ':'I','ö':'o','Ö':'O','ş':'s','Ş':'S','ü':'u','Ü':'U' }[c]; }).replace(/[^\x20-\x7e]/g, '-'); }
  function pdf(satirlar){
    var m = 'BT /F1 20 Tf 72 740 Td 26 TL ' + satirlar.map(function(s){ return '(' + sade(s).replace(/([\\()])/g, '\\$1') + ') Tj T*'; }).join(' ') + ' ET';
    var o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>', '<</Length ' + m.length + '>>\nstream\n' + m + '\nendstream', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];
    var t = '%PDF-1.4\n', k = []; o.forEach(function(x, i){ k.push(t.length); t += (i + 1) + ' 0 obj\n' + x + '\nendobj\n'; }); var b = t.length;
    return t + 'xref\n0 6\n0000000000 65535 f \n' + k.map(function(x){ return ('000000000' + x).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer<</Size 6/Root 1 0 R>>\nstartxref\n' + b + '\n%%EOF';
  }
  function kaydet(blob, ad){ var u = URL.createObjectURL(blob), a = D.createElement('a'); a.href = u; a.download = ad; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); if (window.kbBildir) window.kbBildir(ad + ' indirildi'); }
  function indir(dosya, ad){
    if (!resimMi(dosya)) return kaydet(new Blob([pdf(['Ornek belge', ad, dosya])], { type:'application/pdf' }), dosya);
    var c = D.createElement('canvas'); c.width = 1200; c.height = 800; var x = c.getContext('2d'); x.fillStyle = '#e9edf0'; x.fillRect(0, 0, 1200, 800); x.fillStyle = '#4a5560'; x.textAlign = 'center'; x.font = '600 44px sans-serif'; x.fillText('Örnek görsel', 600, 390); x.font = '30px sans-serif'; x.fillText(dosya, 600, 440);
    c.toBlob(function(b){ kaydet(b, dosya); }, /png$/i.test(dosya) ? 'image/png' : 'image/jpeg', .86);
  }
  D.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-td-onizle],[data-td-indir]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var dosya = b.getAttribute('data-dosya'), ad = b.getAttribute('data-ad'), bilgi = b.getAttribute('data-bilgi') || '';
    var gr = b.hasAttribute('data-gorsel') ? GORSEL[+b.getAttribute('data-gorsel')] : null;
    if (b.hasAttribute('data-td-indir')) { if (!gr) return indir(dosya, ad); var h = atob(gr.slice(gr.indexOf(',') + 1)), u8 = new Uint8Array(h.length); for (var i = 0; i < h.length; i++) u8[i] = h.charCodeAt(i); return kaydet(new Blob([u8], { type:gr.slice(5, gr.indexOf(';')) }), dosya); }
    var t = $('#tdBelge') || D.body.appendChild(Object.assign(D.createElement('template'), { id:'tdBelge' })), r = resimMi(dosya);
    t.setAttribute('data-baslik', ad); t.setAttribute('data-alt', dosya + (bilgi ? ' · ' + bilgi : ''));
    t.innerHTML = '<div class="kb-kap-govde"><div class="kb-belge-onizleme td-onizleme' + (r ? ' is-resim' : '') + '">' + (gr ? '<img class="td-buyuk" src="' + gr + '" alt="' + es(ad) + '">' : r ? '<div class="td-resim">' + ik('fa-image') + '<b>Örnek görsel</b><span>' + es(dosya) + '</span></div>' : '<div class="kbo-sayfa"><b class="kbo-baslik">' + es(ad) + '</b><span class="kbo-tarih">' + es(dosya) + '</span><span class="td-cizgi"></span><span class="td-cizgi"></span><span class="td-cizgi kisa"></span><span class="td-cizgi"></span><span class="td-cizgi kisa"></span><span class="kbo-alt"><span>Örnek belge</span><span>' + es(dosya.split('.').pop().toUpperCase()) + '</span></span></div>') + '</div></div><div class="kb-kap-alt-cubuk"><button type="button" class="btn btn-acc btn-sm" data-td-indir data-dosya="' + es(dosya) + '" data-ad="' + es(ad) + '">' + ik('fa-download') + 'İndir</button></div>';
    window.kbAc('tdBelge');
  }, true);

  /* ---------- liste: bu oturumdaki karar satıra yansır ---------- */
  $$('[data-td-liste]').forEach(function(L){
    var v = {}; L.getAttribute('data-td-liste').split(' ').forEach(function(a){ var o = oku(a); Object.keys(o).forEach(function(i){ v[i] = o[i]; }); });
    Object.keys(v).forEach(function(id){
      var tr = $$('tr[data-satir]', L).filter(function(r){ return $$('.row-acts a[href]', r).some(function(a){ return new URL(a.href).searchParams.get('id') === id; }); })[0]; if (!tr) return;
      var d = v[id].durum, s = $('.pstat', tr); tr.setAttribute('data-ara', (tr.getAttribute('data-ara') || '').replace(s ? s.textContent : '', d[1])); tr.setAttribute('data-durum', d[0]);
      if (s) { s.className = 'pstat ' + d[2]; s.textContent = d[1]; }
      var al = v[id].alanlar || {}; Object.keys(al).forEach(function(k){ $$('[data-td-hucre="' + k + '"]', tr).forEach(function(x){ x.textContent = al[k]; }); });
      if (v[id].kapali) $$('.kb-karar', tr).forEach(function(x){ x.remove(); });
    });
  });

  /* ---------- elle yazılmış detay sayfaları: karar düğmesi gerekçe ister, geçmişe satır ve durum düşer ----------
     Düğme: data-td-islem, data-olay, data-durum-ad, data-sinif, data-gerekce-alan="#id", data-neden (pencerede seçilen neden)
     Açılır liste: .kb-secim[data-td-gerekli="#id|bilgi-iste,reddet"]; seçenekte data-durum-ad, data-sinif, data-td-mesaj. Kaydet düğmesi: data-td-islem="karar" */
  function gorunur(x){ return !x.closest('[data-kayit-icin][hidden]'); }
  function islem(b){
    var ga = b.getAttribute('data-gerekce-alan');
    if (b.getAttribute('data-td-islem') !== 'karar') return { olay:b.getAttribute('data-olay'), durum:b.getAttribute('data-durum-ad'), sinif:b.getAttribute('data-sinif'), alan:ga ? $(ga) : null, sart:!!ga };
    var sc = $('.kb-secim[data-td-gerekli]'), d = sc.getAttribute('data-deger'), g = sc.getAttribute('data-td-gerekli').split('|'), o = $$('.kb-secim-liste button', sc).filter(function(x){ return x.getAttribute('data-deger') === d; })[0];
    return { olay:o && (o.getAttribute('data-olay') || o.getAttribute('data-durum-ad')), durum:o && o.getAttribute('data-durum-ad'), sinif:o && o.getAttribute('data-sinif'), bildir:o && o.getAttribute('data-td-mesaj'), alan:$(g[0]), sart:!!d && g[1].split(',').indexOf(d) > -1 };
  }
  D.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-td-islem]'); if (!b) return;
    var i = islem(b), f = i.alan && i.alan.closest('.frow');
    if (i.bildir) b.setAttribute('data-bildir', i.bildir);
    if (!i.sart || !i.alan || i.alan.value.trim()) { if (f) f.classList.remove('has-error'); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    var p = i.alan.closest('.sa-form-panel'), t = p && p.hidden && $('.sa-form-tab[data-panel="' + p.id + '"]'); if (t) t.click();
    f.classList.add('has-error'); i.alan.focus(); i.alan.addEventListener('input', function(){ f.classList.remove('has-error'); }, { once:true });
  }, true);
  var bekleyen = null;
  window.addEventListener('load', function(){
    D.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('[data-td-islem]'); if (!b) return;
      var i = islem(b); if (!i.olay) return; if (kaynak && b.getAttribute('data-td-islem') === 'karar' && !i.sart && K.durum[1] === i.durum) return;
      var k = b.hasAttribute('data-neden') && $('.kb-kap-govde .kb-secim .ks-deger'), m = [k ? k.textContent : '', i.alan ? i.alan.value.trim() : ''].filter(Boolean).join(' · ');
      var isle = function(){
        var t = simdi(), kisi = ($('#pmName') || {}).textContent || 'Yönetici';
        $$('[data-td-gecmis] .kb-gecmis').filter(gorunur).forEach(function(l){ l.insertAdjacentHTML('afterbegin', gecmisSatir([i.olay, t + ' · ' + kisi, m])); });
        $$('tbody[data-td-gecmis]').filter(gorunur).forEach(function(l){ $$('.dd-bos', l).forEach(function(x){ x.parentNode.remove(); }); l.insertAdjacentHTML('afterbegin', '<tr><td class="kb-ana" data-etk="Tarih">' + t + '</td><td data-etk="Olay">' + es(i.olay) + (m ? '<small class="dd-alt">' + es(m) + '</small>' : '') + '</td><td data-etk="Yapan">' + es(kisi) + '</td></tr>'); });
        if (kaynak && i.durum) { K.durum = [sade(i.durum).toLowerCase().replace(/[^a-z0-9]+/g, '-'), i.durum, i.sinif]; var ev = oku(ANAHTAR)[id] || {}; yaz(ANAHTAR, id, { durum:K.durum, sonuc:null, gecmis:[[i.olay, t + ' · ' + kisi, m]].concat(ev.gecmis || []) }); durumYaz(); }
        if (i.durum) $$('[data-td-durum-yeri] .pstat').filter(function(s){ return !s.hidden && gorunur(s); }).forEach(function(s){ s.className = 'pstat ' + i.sinif; s.textContent = i.durum; });
      };
      if (b.hasAttribute('data-onay-baslik')) bekleyen = isle; else setTimeout(isle, 0);
    }, true);
    D.addEventListener('click', function(e){
      if (!bekleyen || !e.target.closest) return;
      if (e.target.closest('.sa-modal [data-onay-evet]')) { setTimeout(bekleyen, 0); bekleyen = null; } else if (e.target.closest('.sa-modal [data-onay-hayir]')) bekleyen = null;
    }, true);
  });

  /* ---------- kayıt ---------- */
  var kaynak = $('#tdKayit'); if (!kaynak) return;
  var V = JSON.parse(kaynak.textContent), id = new URLSearchParams(location.search).get('id'); if (!V.kayitlar[id]) id = V.varsayilan;
  var K = V.kayitlar[id], ANAHTAR = kaynak.getAttribute('data-anahtar') || location.pathname, eski = oku(ANAHTAR)[id], SAY = 0;
  D.documentElement.setAttribute('data-kayit', id);
  kaynak.setAttribute('data-kayit-varsayilan', id); /* bütün alanlar buradan dolar; kayit-doldur.js bu sayfaya dokunmaz */
  if (eski) { K.durum = eski.durum; K.sonuc = eski.sonuc || K.sonuc; K.gecmis = (eski.gecmis || []).concat(K.gecmis || []); Object.assign(K, eski.alanlar || {}); }
  function secimYaz(el, v){ var o = $$('.kb-secim-liste button', el).filter(function(b){ return b.getAttribute('data-deger') === v; })[0]; $$('.is-sec', el).forEach(function(b){ b.classList.remove('is-sec'); }); el.setAttribute('data-deger', o ? v : ''); el.classList.toggle('is-dolu', !!o && v !== ''); if (o) o.classList.add('is-sec'); $('.ks-deger', el).textContent = o ? o.getAttribute('data-ad') : el.getAttribute('data-bos') || 'Seçin'; }
  function deger(a){ return a.split('.').reduce(function(x, p){ return x == null ? x : x[p]; }, K); }
  function alanYaz(yalniz){ $$('[data-td]').forEach(function(el){
    if (yalniz && !(el.getAttribute('data-td') in yalniz)) return; var v = deger(el.getAttribute('data-td'));
    if (el.classList.contains('kb-secim')) return secimYaz(el, v || '');
    if (el.matches('input')) { el.value = v || ''; el.setAttribute('value', v || ''); } else if (el.matches('textarea')) { el.value = v || ''; el.textContent = v || ''; }
    else el.textContent = v || el.getAttribute('data-td-bos') || '—';
  }); }
  alanYaz();
  $$('[data-td-nitelik]').forEach(function(el){ var n = el.getAttribute('data-td-nitelik').split(':'); el.setAttribute(n[0], deger(n[1]) || ''); });
  function bagYaz(){ $$('[data-td-href]').forEach(function(el){ var v = deger(el.getAttribute('data-td-href')); if (v) el.setAttribute('href', v); el.hidden = !v; }); }
  bagYaz();
  $$('[data-td-varsa]').forEach(function(el){ var v = deger(el.getAttribute('data-td-varsa')); el.hidden = !v || (Array.isArray(v) && !v.length); });
  if (K.baslik) D.title = K.baslik + ' · ' + D.title;

  function belgeDurum(b){
    var S = [['bekleniyor', 'Bekleniyor'], ['incelenecek', 'İncelenecek'], ['dogrulandi', 'Doğrulandı'], ['reddedildi', 'Reddedildi']], s = S.filter(function(x){ return x[0] === b.durum; })[0] || S[1], m = 'tdB' + (++SAY);
    return '<div class="kb-belge-durum"><div class="kb-secim is-dolu" data-deger="' + s[0] + '" data-bos="Seçin"><button type="button" class="kb-secim-btn" data-acilir="' + m + '" aria-expanded="false" aria-haspopup="listbox" aria-label="Belge durumu: ' + es(b.ad) + '"><span class="ks-deger">' + s[1] + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + m + '"><div class="kb-secim-liste" role="listbox">' + S.map(function(x){ return '<button type="button" data-deger="' + x[0] + '" data-ad="' + x[1] + '"' + (x === s ? ' class="is-sec"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div></div></div>';
  }
  function parcala(x){ return String(x).match(/\s+|[^\s]+/g) || []; }
  function metinFarki(a, b, yeni){ /* kelime kelime: çıkan üstü çizili, eklenen vurgulu */
    var A = parcala(a), N = parcala(b), L = [], i, j, c = '', o = ''; for (i = A.length; i >= 0; i--) { L[i] = []; for (j = N.length; j >= 0; j--) L[i][j] = i === A.length || j === N.length ? 0 : A[i] === N[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]); }
    function bas(){ var k = /^(\s*)([\s\S]*?)(\s*)$/.exec(o); if (k[2]) c += k[1] + (yeni ? '<mark class="td-ekli">' + es(k[2]) + '</mark>' : '<del class="td-cikan">' + es(k[2]) + '</del>') + k[3]; else c += es(o); o = ''; }
    i = j = 0; while (i < A.length || j < N.length) { if (i < A.length && j < N.length && A[i] === N[j]) { bas(); c += es(A[i]); i++; j++; } else if (j >= N.length || (i < A.length && L[i + 1][j] >= L[i][j + 1])) { if (!yeni) o += A[i]; i++; } else { if (yeni) o += N[j]; j++; } }
    bas(); return c;
  }
  function para(x){ var m = /^\s*([\d.]+(?:,\d+)?)\s*₺\s*$/.exec(x) || /^\s*₺\s*([\d.]+(?:,\d+)?)\s*$/.exec(x); return m ? parseFloat(m[1].replace(/\./g, '').replace(',', '.')) : null; }
  function sayi(x){ return x.toLocaleString('tr-TR', { maximumFractionDigits:2 }); }
  function fark(a, b, yeni){
    if (typeof a !== 'string' || typeof b !== 'string' || !a || !b || a === b) return farkHucre(yeni ? b : a);
    var x = para(a), y = para(b); if (x != null && y != null) { var f = y - x; return es(yeni ? b : a) + (yeni && x ? '<span class="td-para">' + ik(f > 0 ? 'fa-arrow-up' : 'fa-arrow-down') + sayi(Math.abs(f)) + ' ₺ ' + (f > 0 ? 'artış' : 'indirim') + ' · %' + (Math.abs(f) / x * 100).toLocaleString('tr-TR', { maximumFractionDigits:1 }) + '</span>' : ''); }
    return metinFarki(a, b, yeni);
  }
  /* gerçek görsel: yalnız gömülü resim adresi; düğme GORSEL dizisindeki sırasını taşır */
  var GORSEL = []; function gomulu(u){ return typeof u === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(u); }
  function farkHucre(v){
    if (v == null || v === '') return '<span class="td-yok">Yok</span>';
    if (typeof v === 'object' && gomulu(v.url)) { var no = GORSEL.push(v.url) - 1, g = ' data-gorsel="' + no + '"'; return '<button type="button" class="td-mini is-gercek' + (v.tur === 'logo' ? ' is-kare' : '') + '" style="background-image:url(&quot;' + v.url + '&quot;)" data-td-onizle data-dosya="' + es(v.dosya) + '" data-ad="' + es(v.ad) + '" data-bilgi="' + es(v.bilgi || '') + '"' + g + ' aria-label="Büyüt: ' + es(v.ad) + '"></button><span class="td-fark-dosya">' + ik('fa-image') + '<span><b>' + es(v.ad) + '</b><small>' + es(v.dosya + (v.bilgi ? ' · ' + v.bilgi : '')) + '</small></span></span>' + belgeDug(v).replace(/ data-dosya=/g, g + ' data-dosya='); }
    if (typeof v === 'object') return (v.dosya && resimMi(v.dosya) ? '<button type="button" class="td-mini" data-td-onizle data-dosya="' + es(v.dosya) + '" data-ad="' + es(v.ad) + '" data-bilgi="' + es(v.bilgi || '') + '" aria-label="Önizle: ' + es(v.ad) + '">' + ik(v.ikon || 'fa-image') + '<span>Örnek görsel</span></button>' : '') + '<span class="td-fark-dosya">' + ik(v.ikon || 'fa-image') + '<span><b>' + es(v.ad) + '</b><small>' + es(v.dosya + (v.bilgi ? ' · ' + v.bilgi : '')) + '</small></span></span>' + belgeDug(v);
    return es(v);
  }
  var CIZ = {
    belgeler: function(l){ return l && l.length ? '<div class="kb-belgeler">' + l.map(function(b){ return '<div class="kb-belge"><span class="rcp-thumb">' + ik(b.dosya && resimMi(b.dosya) ? 'fa-image' : 'fa-file-lines') + '</span><div class="kb-belge-ad"><b>' + es(b.ad) + '</b><small>' + es([b.dosya, b.bilgi, b.tarih].filter(Boolean).join(' · ') || 'Henüz gelmedi') + '</small></div>' + belgeDug(b) + (b.durumsuz ? '' : belgeDurum(b)) + '</div>'; }).join('') + '</div>' : '<p class="td-bos">Belge yüklenmemiş.</p>'; },
    farklar: function(l){ return '<div class="td-farklar"><div class="td-fark td-fark-bas" aria-hidden="true"><span>Alan</span><span>Yayındaki</span><span>İstenen</span></div>' + (l || []).map(function(f){ return '<div class="td-fark"><b class="td-fark-ad">' + es(f[0]) + '</b><div class="td-eski"><small>Yayındaki</small>' + fark(f[1], f[2], false) + '</div><div class="td-yeni"><small>İstenen</small>' + fark(f[1], f[2], true) + '</div></div>'; }).join('') + '</div>'; },
    kiyas: function(){
      if (!K.cakisan || !K.cakisan.length) return '';
      var ks = oku(ANAHTAR), H = [id].concat(K.cakisan), A = V.kiyas || [];
      return '<div class="td-kiyas" style="--td-n:' + H.length + ';--td-s:' + (A.length + 1) + '">' + H.map(function(h, i){
        var k = V.kayitlar[h], d = (ks[h] || k).durum; function al(a){ return a.split('.').reduce(function(x, p){ return x == null ? x : x[p]; }, k); }
        return '<section class="td-kol' + (i ? '' : ' is-bu') + '" data-td-kol="' + es(h) + '"><header><b>' + es(k.kisi) + '</b>' + pstat(d) + (i ? '<a class="btn btn-ghost btn-sm" href="?id=' + encodeURIComponent(h) + '">' + ik('fa-arrow-right') + 'Talebi Aç</a>' : '<span class="td-bu">Bu talep</span>') + '</header>' + A.map(function(a){ var v = a[1] === 'belgeler' ? (k.belgeler || []).filter(function(b){ return b.dosya; }).map(function(b){ return b.ad; }).join(', ') : al(a[1]); return '<div><span>' + es(a[0]) + '</span><p>' + es(v || '—') + '</p></div>'; }).join('') + '</section>';
      }).join('') + '</div>';
    },
    tablo: function(){ return (K.g || []).map(function(r){ return '<tr><td class="kb-ana" data-etk="Tarih">' + es(r[0]) + '</td><td data-etk="Olay">' + es(r[1]) + '</td><td data-etk="Yapan">' + es(r[2]) + '</td></tr>'; }).join(''); },
    gecmis: function(l){ return '<ol class="kb-gecmis">' + (l || []).map(gecmisSatir).join('') + '</ol>'; }
  };
  function gecmisSatir(g){ return '<li><div><b>' + es(g[0]) + '</b>' + (g[2] ? '<p class="td-gecmis-not">' + es(g[2]) + '</p>' : '') + '</div><span>' + es(g[1]) + '</span></li>'; }
  function blokYaz(y){ $$('[data-td-blok]').forEach(function(el){ var b = el.getAttribute('data-td-blok'); if (!y || (b in y)) el.innerHTML = CIZ[b](K[b]); }); }
  blokYaz();

  /* ---------- durum, sonuç, karar ---------- */
  function durumYaz(){ $$('[data-td-anlam]').forEach(function(el){ el.textContent = JSON.parse(el.getAttribute('data-td-anlam'))[K.durum[0]] || ''; el.hidden = !el.textContent; }); $$('[data-td-karar] [data-yalniz]').forEach(function(b){ b.style.display = b.getAttribute('data-yalniz').split(' ').indexOf(K.durum[0]) > -1 ? '' : 'none'; }); $$('[data-td-durum]').forEach(function(el){ el.innerHTML = pstat(K.durum); }); $$('[data-td-kol="' + id + '"] .pstat').forEach(function(p){ p.outerHTML = pstat(K.durum); }); }
  function sonucYaz(){
    var f = $('[data-td-karar-form]'), s = $('[data-td-sonuc]'); if (!f || !s) return;
    f.hidden = !!K.sonuc; s.hidden = !K.sonuc; if (!K.sonuc) return;
    s.innerHTML = '<dl class="kb-degerler td-sonuc"><div><dt>Karar</dt><dd>' + pstat(K.durum) + '</dd></div><div><dt>Karar tarihi</dt><dd>' + es(K.sonuc.tarih) + '</dd></div><div><dt>Karar veren</dt><dd>' + es(K.sonuc.kisi) + '</dd></div></dl>' + (K.sonuc.gerekce ? '<div class="td-metin"><small>' + es(K.sonuc.gerekceAd || 'Gerekçe') + '</small><p>' + es(K.sonuc.gerekce) + '</p></div>' : '') + (K.sonuc.not ? '<div class="td-metin"><small>Karar notu · yalnız ekip görür</small><p>' + es(K.sonuc.not) + '</p></div>' : '');
  }
  durumYaz(); sonucYaz();
  var KR = $('[data-td-karar]'), GS = $('[data-td-gerekce]'), GA = GS && $('textarea', GS), NT = $('[data-td-not]');
  function secili(){ var d = KR && KR.getAttribute('data-deger'); return d ? $$('.kb-secim-liste button', KR).filter(function(b){ return b.getAttribute('data-deger') === d; })[0] : null; }
  function ekAlan(o){ var a = o && o.getAttribute('data-ek-alan'); return a ? $('[data-td-ek="' + a + '"]') : null; }
  function gerekceKur(){ var o = secili(), g = o && o.getAttribute('data-gerekce'), ek = ekAlan(o); $$('[data-td-ek]').forEach(function(x){ x.hidden = x !== ek; if (x !== ek) x.classList.remove('has-error'); }); if (!GS) return; GS.hidden = !g; if (!g) { GS.classList.remove('has-error'); return; } $('label', GS).innerHTML = es(g) + ' <span class="zorunlu">*</span>'; GA.setAttribute('data-zorunlu-metin', g + ' zorunlu.'); var f = $('.ferr span', GS); if (f) f.textContent = g + ' zorunlu.'; var h = $('.fhint', GS); if (h) h.textContent = o.getAttribute('data-ipucu') || ''; }
  if (KR) { KR.addEventListener('kb-secim', function(){ setTimeout(function(){ gerekceKur(); if (window.kbPasifGuncelle) window.kbPasifGuncelle(); }, 0); }); gerekceKur(); }

  function karariYaz(o){
    var t = simdi(), kisi = ($('#pmName') || {}).textContent || 'Yönetici', d = o && o.getAttribute('data-durum') ? [o.getAttribute('data-durum'), o.getAttribute('data-durum-ad'), o.getAttribute('data-sinif')] : K.durum;
    var g = o && o.getAttribute('data-gerekce') ? GA.value.trim() : '', n = NT ? NT.value.trim() : '', bas = o ? o.getAttribute('data-gecmis') || d[1] : n ? 'Karar notu eklendi' : 'Bilgiler güncellendi';
    var ek = ekAlan(o), es2 = ek && $('.kb-secim', ek), ss = es2 && $$('.kb-secim-liste button', es2).filter(function(b){ return b.getAttribute('data-deger') === es2.getAttribute('data-deger'); })[0], veri = {}, em = '';
    if (ss) { em = ek.getAttribute('data-ad') + ': ' + ss.getAttribute('data-ad'); veri = JSON.parse(ss.getAttribute('data-veri') || '{}'); if (ek.hasAttribute('data-belge')) veri.belgeler = (K.belgeler || []).concat({ ad:ss.getAttribute('data-ad'), durum:'bekleniyor' }); Object.assign(K, veri); alanYaz(veri); bagYaz(); blokYaz(veri); secimYaz(es2, ''); }
    var satir = [bas, t + ' · ' + kisi, [em, g, n ? 'Not: ' + n : ''].filter(Boolean).join(' · ')], e = oku(ANAHTAR)[id] || {};
    K.durum = d; if (o && o.hasAttribute('data-kapanir')) K.sonuc = { tarih:t, kisi:kisi, gerekce:g, gerekceAd:o.getAttribute('data-gerekce'), not:n };
    K.gecmis = [satir].concat(K.gecmis || []); $$('.kb-gecmis').forEach(function(l){ if (l.closest('[data-td-blok="gecmis"]')) l.insertAdjacentHTML('afterbegin', gecmisSatir(satir)); });
    /* kaydı kendi tutan sayfa td-karar olayını alıp preventDefault der; karar o zaman oturuma ayrıca yazılmaz */
    if (D.dispatchEvent(new CustomEvent('td-karar', { cancelable:true, detail:{ id:id, deger:o ? o.getAttribute('data-deger') : '', gerekce:g, istek:em, kisi:kisi, satir:satir, sonuc:K.sonuc || null, alanlar:veri } })))
    yaz(ANAHTAR, id, { durum:d, sonuc:K.sonuc || null, gecmis:[satir].concat(e.gecmis || []), kapali:!!K.sonuc, alanlar:Object.assign({}, e.alanlar, veri) });
    if (o && o.hasAttribute('data-obur-kapat')) (K.cakisan || []).forEach(function(h){ var k = V.kayitlar[h], ob = JSON.parse(o.getAttribute('data-obur-kapat')); if (k.sonuc || (oku(ANAHTAR)[h] || {}).kapali) return; var mt = K.kisi + ' adlı kişinin talebi onaylandı.'; yaz(ANAHTAR, h, { durum:ob, sonuc:{ tarih:t, kisi:'Sistem', gerekce:mt, gerekceAd:'Ret gerekçesi' }, gecmis:[[ob[1], t + ' · Sistem', mt]], kapali:true }); $$('[data-td-kol="' + h + '"] .pstat').forEach(function(p){ p.outerHTML = pstat(ob); }); });
    if (KR) secimYaz(KR, ''); if (GA) GA.value = ''; if (NT) NT.value = ''; gerekceKur(); durumYaz(); sonucYaz(); if (window.kbPasifGuncelle) window.kbPasifGuncelle();
  }
  var onayli = false;
  window.addEventListener('load', function(){
    D.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('.kb-kaydet [data-kaydet]'); if (!b || b.hasAttribute('data-td-islem') || b.closest('[hidden]')) return; var o = K.sonuc ? null : secili();
      if (o && o.getAttribute('data-onay') && !onayli) { e.preventDefault(); e.stopImmediatePropagation(); window.kbOnay({ baslik:o.getAttribute('data-ad') + ' · emin misiniz?', metin:o.getAttribute('data-onay'), evet:o.getAttribute('data-onay-evet') || 'Onayla', ikon:'fa-check', evetIs:function(){ onayli = true; b.click(); onayli = false; } }); return; }
      b.setAttribute('data-bildir', o ? o.getAttribute('data-td-mesaj') : 'Bilgiler güncellendi'); setTimeout(function(){ karariYaz(o); }, 0);
    }, true);
  });

  /* ---------- ulaşma düğmeleri: alandaki güncel değeri izler ---------- */
  $$('[data-td-ulas]').forEach(function(u){
    var tel = $(u.getAttribute('data-tel') || '#td-telefon'), ep = $(u.getAttribute('data-eposta') || '#td-eposta'), a = $('[data-td-ara]', u), w = $('[data-td-yazis]', u), m = $('[data-td-posta]', u);
    function dg(x){ return x ? (x.value === undefined ? x.textContent : x.value) : ''; }
    function kur(){
      var r = tel ? tel.closest('.frow') : null, kod = r && $('.kb-tel .ks-deger', r), n = dg(tel).replace(/\D/g, ''); n = n.replace(/^0+/, ''); var ul = (kod ? kod.textContent : '+90').replace(/\D/g, '') || '90'; if (n.length > 10 && n.indexOf(ul) === 0) n = n.slice(ul.length);
      var tam = n.length >= 7 ? '+' + ul + n : ''; if (a) { a.hidden = !tam; a.href = 'tel:' + tam; } if (w) { w.hidden = !tam; w.href = 'https://wa.me/' + tam.slice(1); }
      var v = dg(ep).trim(); if (m) { m.hidden = !/@/.test(v); m.href = 'mailto:' + v; }
    }
    [tel, ep].forEach(function(x){ if (x) ['input', 'change', 'kb-secim'].forEach(function(o){ (x.closest('.frow') || x).addEventListener(o, function(){ setTimeout(kur, 0); }); }); }); kur(); window.addEventListener('load', kur);
  });
})();
