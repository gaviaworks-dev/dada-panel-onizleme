/* Şube seçici (madde 98) · üst çubukta, profilin solunda. Panelin tek şube seçicisidir; sayfa içinde ikinci bir seçici olmaz.
   Bütün sayfalarda öbür betiklerden ÖNCE bağlanır: seçici burada çizilir, seçimi dis.js'teki [data-dp-sube] kodu uygular ve saklar.
   Seçim   localStorage dp_sube = "<kod>" | "tumu"
   Kayıt   localStorage dadaSube:fit = { "<kod>": { alan, kayit, galeri, onay }, yeni: { "<kod>": { ad } } } · biçimi salon/sube-veri.js'te yazılı
   Yetkili localStorage dp_yetki = { sube, ad }: şube yetkilisinin gözünden bakış; yalnız kendi şubesi vardır, seçici açılmaz.
   Salon Sayfası ekranları ve şube sayfası seçilen şubeyle yeniden açılır (kaydedilmemiş değişiklik varsa önce sorulur); öbür sayfalarda seçim yerinde uygulanır. */
(function(){
  'use strict';
  var ANA = 'kadikoy', ONEK = 'ornek-spor-merkezi', DEPO = 'dadaSube:fit', SAYFA = document.body.getAttribute('data-sayfa') || '', Q = new URLSearchParams(location.search);
  var SABIT = [['kadikoy', 'Kadıköy'], ['atasehir', 'Ataşehir'], ['maltepe', 'Maltepe'], ['bahcelievler', 'Bahçelievler'], ['bakirkoy', 'Bakırköy']];
  var VERI = /^(salon\.(?!degisiklik)|ekip\.sube$)/.test(SAYFA);
  function al(a){ try { return localStorage.getItem(a); } catch (e) { return null; } }
  function nesne(a){ try { var d = JSON.parse(al(a) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch (e) { return {}; } }
  function koy(a, v){ try { if (v == null) localStorage.removeItem(a); else localStorage.setItem(a, v); return true; } catch (e) { return false; } }
  function esc(x){ return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ik(a){ return '<i class="fa-solid ' + a + '" aria-hidden="true"></i>'; }
  function oku(){ return nesne(DEPO); }
  /* kayıtta boş kalan dallar atılır; yazılamazsa (alan dolu ya da kapalı) false */
  function yaz(d){
    Object.keys(d).forEach(function(k){ Object.keys(d[k]).forEach(function(b){ var v = d[k][b]; if (v && typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) delete d[k][b]; }); if (!Object.keys(d[k]).length) delete d[k]; });
    return koy(DEPO, Object.keys(d).length ? JSON.stringify(d) : null);
  }
  var D = oku(), LISTE = SABIT.concat(Object.keys(D.yeni || {}).map(function(k){ return [k, D.yeni[k].ad]; })).map(function(x){ var a = D[x[0]] && D[x[0]].alan; return { kod: x[0], ad: a && a['sube-adi'] || x[1], ana: x[0] === ANA }; });
  function bul(k){ return LISTE.filter(function(x){ return x.kod === k; })[0]; }
  function ad(k){ var x = bul(k); return k === 'tumu' ? 'Tüm şubeler' : x ? x.ad : ''; }

  /* ---------- geçerli şube ---------- */
  var Y = nesne('dp_yetki'), YETKI = bul(Y.sube) ? Y : null, KOD = YETKI ? YETKI.sube : al('dp_sube'), SUBE = SAYFA === 'ekip.sube', YENI = Q.get('yeni') === '1';
  if (KOD !== 'tumu' && !bul(KOD)) KOD = ANA;
  if (SUBE && !YENI) { /* şube sayfasında adresteki şube seçili olur */
    var adr = (Q.get('id') || '').indexOf(ONEK + '-') === 0 ? Q.get('id').slice(ONEK.length + 1) : '';
    if (YETKI && bul(adr) && adr !== KOD) { location.replace('sube.html?id=' + ONEK + '-' + KOD); return; }
    if (bul(adr)) KOD = adr; else { location.replace('sube.html?id=' + ONEK + '-' + (KOD === 'tumu' ? ANA : KOD) + location.hash); return; }
  }
  if (SUBE && YENI && YETKI) { location.replace('subeler.html'); return; }
  if (YETKI || (SUBE && !YENI)) koy('dp_sube', KOD);
  window.dadaSube = { kod: KOD, ad: ad, ana: ANA, onek: ONEK, liste: LISTE, yetki: YETKI, sayfa: SAYFA, oku: oku, yaz: yaz, ham: function(){ return al(DEPO); }, hamYaz: function(v){ return koy(DEPO, v); }, gec: gec, hedef: null };
  /* şubenin kapağı ve logosu kendi kimliğiyle durur; yoksa ana salonunki görünür (isletme-gorsel.js) */
  if (VERI && KOD !== ANA && KOD !== 'tumu') window.dadaSubeKimlik = ONEK + '-' + KOD;

  /* ---------- seçici ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('#icerik [data-dp-sube]'), function(x){ var k = x.parentNode; x.remove(); if (k.matches('.ph-actions') && !k.children.length) k.remove(); });
  var yer = document.querySelector('.pnl-top-tools .kb-hesap'), S = document.createElement('div');
  if (yer) {
    S.className = 'kb-secim is-dolu dp-sube-ust' + (YETKI ? ' is-tek' : ''); S.setAttribute('data-dp-sube', ''); S.setAttribute('data-deger', KOD); S.setAttribute('data-bos', 'Şube seçin'); if (!VERI || KOD === 'tumu') S.setAttribute('data-izle', '');
    var yazi = ik((YETKI ? 'fa-lock' : KOD === 'tumu' ? 'fa-layer-group' : 'fa-code-branch') + ' ks-ikon') + '<span class="ks-etk">Şube:</span><span class="ks-deger" data-dp-sube-ad>' + esc(ad(KOD)) + '</span>';
    var sec = (YETKI ? [] : [{ kod: 'tumu', ad: 'Tüm şubeler' }]).concat(YETKI ? [bul(KOD)] : LISTE).map(function(x){ var on = x.kod === KOD; return '<button type="button" data-deger="' + x.kod + '" data-sube="' + x.kod + '" data-ad="' + esc(x.ad) + '" role="option" aria-selected="' + on + '"' + (on ? ' class="is-sec is-on"' : '') + '>' + ik(x.kod === 'tumu' ? 'fa-layer-group' : 'fa-code-branch') + esc(x.ad) + (x.ana ? ' <small>Merkez</small>' : '') + '</button>'; }).join('');
    S.innerHTML = YETKI ? '<span class="kb-secim-btn" title="Yalnız bu şubeyi yönetir">' + yazi + '</span><div hidden><div class="kb-secim-liste">' + sec + '</div></div>'
      : '<button type="button" class="kb-secim-btn" data-acilir="ksSube" aria-expanded="false" aria-haspopup="listbox" aria-label="Şube seç">' + yazi + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="ksSube"><div class="kb-secim-liste" role="listbox" aria-label="Şubeler">' + sec + '</div></div>';
    yer.parentNode.insertBefore(S, yer);
  }
  Array.prototype.forEach.call(document.querySelectorAll('#icerik [data-dp-sube-ad]'), function(x){ x.textContent = ad(KOD); });

  /* ---------- geçiş ---------- */
  function adres(k){
    if (SUBE) return k === 'tumu' ? 'subeler.html' : 'sube.html?id=' + ONEK + '-' + k;
    return (window.dadaSube.hedef && window.dadaSube.hedef(k)) || location.href.split('#')[0];
  }
  function gec(k){
    if (YETKI || (k === KOD && !(SUBE && YENI)) || (k !== 'tumu' && !bul(k))) return;
    function git(){ koy('dp_sube', k); try { sessionStorage.setItem('dp_sube_gecti', k); } catch (e) {} window.kbGecisOnayli = true; var h = adres(k); if (h === location.href.split('#')[0]) location.reload(); else location.href = h; }
    if (window.kbKirliVar && window.kbKirliVar() && window.kbGecisOnayla) window.kbGecisOnayla(git); else git();
  }
  if (VERI) document.addEventListener('click', function(e){
    var o = e.target.closest && e.target.closest('.dp-sube-ust [data-sube]'), b; if (!o) return;
    e.preventDefault(); e.stopImmediatePropagation(); b = S.querySelector('.kb-secim-btn'); if (b.getAttribute('aria-expanded') === 'true') { b.click(); b.focus(); } gec(o.getAttribute('data-sube'));
  }, true);
  window.addEventListener('load', function(){ var g = null; try { g = sessionStorage.getItem('dp_sube_gecti'); sessionStorage.removeItem('dp_sube_gecti'); } catch (e) {} if (g && g === KOD && window.kbBildir) window.kbBildir(g === 'tumu' ? 'Tüm şubeler gösteriliyor' : ad(g) + ' şubesi açıldı'); });

  /* ---------- şube yetkilisinin gözünden ---------- */
  document.addEventListener('click', function(e){
    var g = e.target.closest && e.target.closest('[data-yetkili-gor]'), c = e.target.closest && e.target.closest('[data-yetkili-cik]'); if (!g && !c) return;
    function git(){ if (g) koy('dp_yetki', JSON.stringify({ sube: KOD, ad: g.getAttribute('data-yetkili-gor') })); else koy('dp_yetki', null); window.kbGecisOnayli = true; if (g) location.href = '../salon/index.html'; else location.reload(); }
    if (window.kbKirliVar && window.kbKirliVar()) window.kbGecisOnayla(git); else git();
  });
  var M = document.getElementById('icerik');
  if (YETKI && M) { var n = document.createElement('div'); n.className = 'dp-yetki-not'; n.setAttribute('role', 'status'); n.innerHTML = ik('fa-user-lock') + '<span><b></b> bu paneli böyle görür: yalnız ' + esc(ad(KOD)) + ' şubesi.</span><button type="button" class="btn btn-ghost btn-sm" data-yetkili-cik>' + ik('fa-arrow-left') + 'Kendi Görünümüme Dön</button>'; n.querySelector('b').textContent = YETKI.ad; M.insertBefore(n, M.firstChild); }
})();
