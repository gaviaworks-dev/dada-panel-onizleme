/* DIET PANELİ EK BİLEŞENLERİ (yalnız bu panel; ortak çekirdekte karşılığı gelince bu dosya kalkar → docs/v3/istek-diet-admin-v3.md)
   [data-ikon-sec data-deger="fa-solid fa-…"]  ikon listesi; ortak .kb-ikon-sec olur (G11, G42)
   input[data-etiketler data-dil-bagli]        dile bağlı etiket çipleri (G53, G72); değer virgülle ayrılır
   button[data-dd-i="metin"]                   (i) açıklama balonu (G57) */
(function(){
  'use strict';
  if (window.ddEk) return; window.ddEk = true;
  function $$(s, k){ return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function kur(s, f){ if (window.kbKurucu) window.kbKurucu(s, f); else $$(s).forEach(f); }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function tz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kucuk(s){ return String(s).toLocaleLowerCase('tr'); }
  function ik(a){ return '<i class="' + (/fa-(solid|brands|regular)/.test(a) ? a : 'fa-solid ' + a) + '" aria-hidden="true"></i>'; }
  function degisti(el){ el.dispatchEvent(new CustomEvent('kb-degisti', { bubbles: true })); el.dispatchEvent(new Event('input', { bubbles: true })); }

  /* ---------- ikon seçici ---------- */
  var IKON = 'apple-whole:Elma;carrot:Havuç;lemon:Limon;pepper-hot:Biber;seedling:Filiz;leaf:Yaprak;wheat-awn:Buğday;bread-slice:Ekmek;bowl-rice:Pilav;bowl-food:Kase;egg:Yumurta;fish:Balık;drumstick-bite:Tavuk;bacon:Et;cheese:Peynir;cow:Süt ürünleri;shrimp:Deniz ürünü;jar:Kavanoz;jar-wheat:Tahıl kavanozu;cookie-bite:Kurabiye;cookie:Çerez;candy-cane:Şeker;ice-cream:Dondurma;cake-candles:Pasta;burger:Hamburger;pizza-slice:Pizza;hotdog:Sosisli;mug-hot:Sıcak içecek;mug-saucer:Kahve;glass-water:Su;bottle-water:Su şişesi;droplet:Damla;wine-glass:Kadeh;blender:Karıştırıcı;utensils:Çatal bıçak;kitchen-set:Mutfak;plate-wheat:Tabak;spoon:Kaşık;fire-burner:Ocak;fire:Ateş;basket-shopping:Sepet;cart-shopping:Alışveriş;store:Mağaza;truck:Teslimat;scale-balanced:Denge;weight-scale:Tartı;ruler:Cetvel;ruler-vertical:Boy;calculator:Hesap;percent:Yüzde;chart-pie:Pasta grafik;chart-line:Çizgi grafik;chart-simple:Sütun grafik;gauge-simple:Gösterge;gauge-high:Hız göstergesi;bullseye:Hedef;flag-checkered:Bitiş;trophy:Kupa;medal:Madalya;award:Ödül;star:Yıldız;crown:Taç;gem:Elmas;certificate:Sertifika;heart:Kalp;heart-pulse:Nabız;stethoscope:Stetoskop;user-doctor:Doktor;vial:Tüp;vials:Tüpler;flask:Şişe;microscope:Mikroskop;pills:Haplar;capsules:Kapsül;syringe:Şırınga;bacteria:Bakteri;virus:Virüs;dna:Gen;bone:Kemik;tooth:Diş;brain:Beyin;lungs:Akciğer;eye:Göz;ear-listen:Kulak;hand-holding-heart:Destek;person-running:Koşu;person-walking:Yürüyüş;dumbbell:Ağırlık;person-swimming:Yüzme;bicycle:Bisiklet;person-pregnant:Gebelik;baby:Bebek;child:Çocuk;children:Çocuklar;person:Kişi;person-cane:Yaşlı;user:Üye;users:Üyeler;people-group:Topluluk;house:Ev;building:Bina;briefcase:İş;graduation-cap:Eğitim;book:Kitap;book-open:Açık kitap;bookmark:Yer imi;newspaper:Haber;file-lines:Belge;clipboard-list:Liste;clipboard-check:Onaylı liste;list-check:Kontrol listesi;tags:Etiketler;tag:Etiket;lightbulb:Fikir;circle-question:Soru;circle-info:Bilgi;circle-check:Onay;triangle-exclamation:Uyarı;ban:Yasak;shield-halved:Koruma;lock:Kilit;bell:Zil;envelope:E-posta;comment:Yorum;comments:Sohbet;calendar-days:Takvim;clock:Saat;hourglass-half:Süre;stopwatch:Kronometre;sun:Gündüz;moon:Gece;cloud-sun:Öğle;snowflake:Kış;umbrella:Şemsiye;mountain:Dağ;tree:Ağaç;earth-europe:Dünya;location-dot:Konum;face-smile:Mutlu;face-meh:Kararsız;face-frown:Üzgün;face-tired:Yorgun;face-angry:Öfkeli;face-grin-stars:Hevesli;bed:Uyku;couch:Dinlenme;bolt:Enerji;battery-half:Pil;rocket:Roket;wand-magic-sparkles:Sihir;robot:Yapay zekâ;gift:Hediye;mars:Erkek;venus:Kadın;layer-group:Katman;shuffle:Karışık;arrows-rotate:Yenile;puzzle-piece:Parça;camera:Kamera;barcode:Barkod;magnifying-glass:Arama;repeat:Tekrar;infinity:Süresiz;hand:El;hands-bubbles:Temizlik;smoking:Sigara;mosque:Ramazan;peace:Huzur;spa:Bakım;paw:Hayvan'.split(';').map(function(x){ var p = x.split(':'); return ['fa-solid fa-' + p[0], p[1]]; });
  /* yer tutucu → ortak ikon seçici (.kb-secim.kb-ikon-sec); seçenekler tek yerden gelsin diye burada kurulur */
  var ISAY = 0;
  kur('[data-ikon-sec]', function(K){
    if (K._dd) return; K._dd = 1; var v = K.getAttribute('data-deger') || '', ad = K.getAttribute('data-ad') || 'İkon', id = 'ddIk' + (++ISAY), H = IKON.slice(), y = H.filter(function(x){ return x[0] === v; })[0];
    if (v && !y) { y = [v, 'Seçili ikon']; H.unshift(y); }
    K.classList.remove('dd-ikon'); K.classList.add('kb-secim', 'kb-ikon-sec'); K.setAttribute('data-bos', 'İkon seçin');
    K.innerHTML = '<button type="button" class="kb-secim-btn" data-acilir="' + id + '" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(ad) + '"><i class="' + (v || 'fa-solid fa-icons') + ' ks-ikon" aria-hidden="true"></i><span class="ks-deger">' + esc(y ? y[1] : 'İkon seçin') + '</span>' + ik('fa-chevron-down') + '</button><div class="pnl-menu kb-secim-menu" id="' + id + '"><div class="kb-secim-ara">' + ik('fa-magnifying-glass') + '<input type="search" placeholder="İkon ara" aria-label="İkon ara"></div><div class="kb-secim-liste" role="listbox" aria-label="' + esc(ad) + '"><button type="button" role="option" data-deger="" data-ad="İkon yok" aria-selected="' + !v + '" title="İkon yok">' + ik('fa-ban') + '<span>İkon yok</span></button>' + H.map(function(x){ return '<button type="button" role="option" data-deger="' + x[0] + '" data-ad="' + esc(x[1]) + '" aria-selected="' + (x[0] === v) + '"' + (x[0] === v ? ' class="is-sec"' : '') + ' title="' + esc(x[1]) + '">' + ik(x[0]) + '<span>' + esc(x[1]) + '</span></button>'; }).join('') + '</div></div>';
    if (window.kbSecimKur) window.kbSecimKur(K.parentNode);
  });

  /* ---------- etiketler (dile bağlı) ---------- */
  kur('input[data-etiketler]', function(I){
    if (I._dd) return; I._dd = 1; var K = document.createElement('div'), et = (I.closest('.frow') || document).querySelector('label,.flabel'), ad = tz(et && et.textContent) || 'Etiketler', yer = I.placeholder, kendi = false, cizim = false; K.className = 'kb-bagla dd-etiketler'; I.classList.add('sr-only'); I.tabIndex = -1; I.setAttribute('aria-hidden', 'true'); I.parentNode.insertBefore(K, I.nextSibling);
    if (et && et.htmlFor === I.id) et.htmlFor = I.id + 'G';
    function liste(){ return I.value.split(',').map(tz).filter(Boolean); }
    function ciz(odak){ cizim = true; K.innerHTML = liste().map(function(v){ return '<span class="kb-cip" data-deger="' + esc(v) + '"><span>' + esc(v) + '</span><button type="button" data-kaldir aria-label="Kaldır: ' + esc(v) + '">' + ik('fa-xmark') + '</button></span>'; }).join('') + '<input type="text" id="' + I.id + 'G" maxlength="60" autocomplete="off" placeholder="' + esc(yer) + '" aria-label="' + esc(ad) + ' ekle">'; cizim = false; if (odak) K.querySelector('input').focus(); }
    function yaz(a){ kendi = true; I.value = a.join(', '); I.dispatchEvent(new Event('input', { bubbles: true })); kendi = false; ciz(true); }
    function ekle(g){ var y = g.value.split(',').map(tz).filter(Boolean), a = liste(); y.forEach(function(v){ if (!a.some(function(x){ return kucuk(x) === kucuk(v); })) a.push(v); }); if (y.length) yaz(a); }
    K.addEventListener('keydown', function(e){ var g = e.target; if (g.tagName !== 'INPUT') return; if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); ekle(g); } else if (e.key === 'Backspace' && !g.value) { var a = liste(); if (a.length) { a.pop(); yaz(a); } } });
    K.addEventListener('input', function(e){ e.stopPropagation(); }); K.addEventListener('focusout', function(e){ if (!cizim && e.target.tagName === 'INPUT' && tz(e.target.value)) ekle(e.target); });
    K.addEventListener('click', function(e){ var b = e.target.closest('[data-kaldir]'); if (b) { var v = b.closest('.kb-cip').getAttribute('data-deger'); yaz(liste().filter(function(x){ return x !== v; })); } else if (e.target === K) K.querySelector('input').focus(); });
    I.addEventListener('input', function(){ if (!kendi) ciz(); }); ciz();
  });

  /* ---------- koşullu alan, kendi bloğunun içinde: [data-dd-eger="alanAdı=değer|değer"] ---------- */
  function egerUygula(el){
    var p = el.getAttribute('data-dd-eger').split('='), B = el.closest('.kb-blok') || el.closest('[data-form]') || document, ters = /!$/.test(p[0]), ad = p[0].replace('!', '');
    var k = $$('[data-alan-id]', B).filter(function(x){ var i = x.getAttribute('data-alan-id').replace(/\]$/, '').split(/[\[.]/).pop(); return i === ad && x.closest('.kb-blok') === el.closest('.kb-blok'); })[0];
    var v = !k ? '' : (k.matches('input,textarea,select') ? k.value : k.getAttribute('data-deger')) || '', t = p[1].split('|').indexOf(v) > -1;
    el.hidden = ters ? t : !t;
  }
  kur('[data-dd-eger]', egerUygula);
  ['kb-secim', 'input', 'change'].forEach(function(o){ document.addEventListener(o, function(e){ var K = e.target.closest && (e.target.closest('.kb-blok') || e.target.closest('[data-form]')); if (K) $$('[data-dd-eger]', K).forEach(egerUygula); }); });

  /* ---------- (i) balonu ---------- */
  var bl = null, kimin = null; function sakla(){ if (bl) bl.hidden = true; if (kimin) kimin.removeAttribute('aria-describedby'); kimin = null; }
  function goster(b){ if (!bl) { bl = document.createElement('div'); bl.className = 'dd-balon'; bl.id = 'ddBalon'; bl.setAttribute('role', 'tooltip'); document.body.appendChild(bl); }
    kimin = b; b.setAttribute('aria-describedby', 'ddBalon'); bl.textContent = b.getAttribute('data-dd-i'); bl.hidden = false; var r = b.getBoundingClientRect(), w = bl.offsetWidth, h = bl.offsetHeight; bl.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; bl.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px'; }
  document.addEventListener('mouseover', function(e){ var b = e.target.closest && e.target.closest('[data-dd-i]'); if (b) { if (b !== kimin) goster(b); } else if (kimin && document.activeElement !== kimin) sakla(); });
  document.addEventListener('focusin', function(e){ if (e.target.matches && e.target.matches('[data-dd-i]')) goster(e.target); else sakla(); });
  document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-dd-i]'); if (b) { e.preventDefault(); e.stopPropagation(); goster(b); } }, true);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && kimin) sakla(); }); window.addEventListener('scroll', sakla, true);
})();
/* sıralanabilir liste: bırakınca sıra kaydedilir */
document.addEventListener('kb-sira',function(e){if(e.target.closest&&e.target.closest('[data-sirali-liste]')&&window.kbBildir)window.kbBildir('Sıra kaydedildi');});
/* liste bağlantısı: ?liste=kod ilgili çipi açar */
(function(){var k=new URLSearchParams(location.search).get('liste');if(!k)return;window.addEventListener('load',function(){setTimeout(function(){var b=document.querySelector('[data-liste] .chip[data-sekme="'+(window.CSS&&CSS.escape?CSS.escape(k):k)+'"]');if(b){b.click();document.body.click();}},0);});})();
/* haftalık kurgu: hafta adları, günü kopyala, sıfırla */
(function(){
  function W(){return document.getElementById('blHafta');}
  function haftalar(){var w=W();return w?Array.prototype.slice.call(w.querySelector('.kbl-liste').children):[];}
  function ic(h){return h.querySelector('[data-bloklar]');}
  function gunler(h){return ic(h).querySelector('.kbl-liste').children;}
  function yenile(){var h=haftalar();h.forEach(function(x,i){x.querySelector('.dd-hafta-ad').textContent='Hafta '+(i+1);var n=gunler(x).length;x.querySelector('.dd-hafta-ek').textContent=n?n+' gün':'Gün yok';});
    var s=h.map(function(x,i){return '<button type="button" data-deger="'+(i+1)+'" data-ad="Hafta '+(i+1)+'">Hafta '+(i+1)+'</button>';}).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-dd-hafta-sec]'),function(k){if(k._s===s)return;var y=k.cloneNode(true),l=y.querySelector('.kb-secim-liste');l.innerHTML=s;var d=parseInt(String(y.getAttribute('data-deger')).replace(/\D/g,''),10)||1;if(d>h.length)d=1;y.setAttribute('data-deger',d);y.classList.add('is-dolu');y.removeAttribute('data-kuruldu');y.querySelector('.ks-deger').textContent='Hafta '+d;y._s=s;k.replaceWith(y);if(window.kbSecimKur)window.kbSecimKur(y.parentNode);});}
  function kopyala(b){var g=b.closest('[data-dd-gun]'),k=b.parentNode.querySelector('[data-dd-hafta-sec]'),n=parseInt(String(k.getAttribute('data-deger')).replace(/\D/g,''),10)||1,h=haftalar()[n-1];if(!h)return;var K=ic(h);
    if(gunler(h).length>=7){window.kbBildir('Hafta '+n+' dolu: bir hafta en çok 7 gün taşır');return;}
    var c=g.cloneNode(true),a=g.querySelectorAll('input,textarea'),y=c.querySelectorAll('input,textarea');Array.prototype.forEach.call(a,function(x,i){if(x.tagName==='TEXTAREA')y[i].textContent=x.value;else if(/checkbox|radio/.test(x.type))y[i].toggleAttribute('checked',x.checked);else y[i].setAttribute('value',x.value);});
    Array.prototype.forEach.call(c.querySelectorAll('.is-acik,.open'),function(x){x.classList.remove('is-acik','open');});c.classList.add('is-kapali');Array.prototype.forEach.call(c.querySelectorAll('[data-kuruldu]'),function(x){x.removeAttribute('data-kuruldu');});
    var s=K.querySelector(':scope > template[data-blok-sablon]'),eski=s.innerHTML;s.innerHTML='';s.content.appendChild(c);K.kbEkle();s.innerHTML=eski;window.kbBildir('Gün, Hafta '+n+' sonuna kopyalandı');}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-gun-kopyala]');if(b)kopyala(b);});
  document.addEventListener('kb-onaylandi',function(e){if(e.target.closest&&e.target.closest('[data-dd-kurgu-sifirla]')){haftalar().forEach(function(h){h.remove();});W().dispatchEvent(new CustomEvent('kb-blok',{bubbles:true}));}});
  if(W()){document.addEventListener('kb-blok',function(){setTimeout(yenile,0);});setTimeout(yenile,60);}
})();
/* gerekçe isteyen ikinci düğmeler ve eksiksiz işaretlenmesi gereken liste */
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-dogrula],[data-dd-onay-liste]');if(!b||b.disabled)return;
  var k=b.hasAttribute('data-dd-dogrula')&&document.querySelector(b.getAttribute('data-dd-dogrula')),x=k?window.kbEksikler(k):[];if(x.length){e.preventDefault();e.stopImmediatePropagation();window.kbEksikGoster(x);return;}
  var l=b.hasAttribute('data-dd-onay-liste')&&document.querySelector(b.getAttribute('data-dd-onay-liste'));if(!l)return;var n=l.querySelectorAll('input:not(:checked)').length;if(n){e.preventDefault();e.stopImmediatePropagation();l.classList.add('is-eksik');window.kbBildir('Doğrulama listesinde '+n+' madde işaretsiz',null,'uyari');l.querySelector('input:not(:checked)').focus();}else l.classList.remove('is-eksik');
},true);
document.addEventListener('change',function(e){var l=e.target.closest&&e.target.closest('.dd-kutular.is-eksik');if(l&&!l.querySelector('input:not(:checked)'))l.classList.remove('is-eksik');});
/* pencereden yapılan toplu işlem: seçili satırlara asıl toplu düğme uygulanır */
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-toplu]');if(!b)return;var k=document.querySelector(b.getAttribute('data-dogrula'));if(k&&window.kbEksikler(k).length)return;var t=document.querySelector(b.getAttribute('data-dd-toplu'));if(t)setTimeout(function(){t.click();},0);},true);

/* yetki grubu: izin satırları, bölüm seçimi, canlı özet, modül arama */
(function(){
  var K=document.querySelector('[data-dd-izinler]');if(!K)return;var $=function(s,k){return Array.prototype.slice.call((k||K).querySelectorAll(s));};
  function izin(k){return $('.dd-izin-ops input,.dd-izin-ozel input',k);}
  function durum(t,l){var a=l.filter(function(x){return !x.disabled;}),n=a.filter(function(x){return x.checked;}).length;if(!a.length)a=l,n=l.filter(function(x){return x.checked;}).length;t.checked=a.length>0&&n===a.length;t.indeterminate=n>0&&n<a.length;}
  function yaz(k,v){var e=document.querySelector('[data-dd-ozet="'+k+'"]');if(e)e.textContent=v;}
  function tazele(){var m=0,z=0;$('.dd-izin-satir').forEach(function(s){var l=izin(s);durum(s.querySelector('[data-dd-izin-hepsi]'),l);var n=l.filter(function(x){return x.checked&&x.hasAttribute('data-alan-id');}).length;z+=n;if(n)m++;s.classList.toggle('is-acik',l.some(function(x){return x.checked;}));});
    $('.dd-izin-grup').forEach(function(g){var t=g.querySelector('[data-dd-izin-grup]');if(t)durum(t,izin(g));});yaz('modul',m);yaz('izin',z);yaz('hassas-alan',document.querySelectorAll('[data-dd-hassas] input:checked').length);}
  function ata(l,v){l.forEach(function(x){if(!x.disabled)x.checked=v;});}
  K.addEventListener('change',function(e){var i=e.target,s=i.closest('.dd-izin-satir');if(i.matches('[data-dd-izin-grup]'))ata(izin(i.closest('.dd-izin-grup')),i.checked);else if(i.matches('[data-dd-izin-hepsi]'))ata(izin(s),i.checked);
    else if(s){var g=s.querySelector('.is-gor input');if(i===g){if(!g.checked)ata(izin(s),false);}else if(i.checked&&g&&!g.disabled)g.checked=true;}tazele();});
  document.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('[data-dd-hassas]'))tazele();});
  var a=K.querySelector('[data-dd-izin-ara]');a.addEventListener('input',function(e){e.stopPropagation();var q=a.value.trim().toLocaleLowerCase('tr'),n=0;$('.dd-izin-grup').forEach(function(g){var v=0;$('.dd-izin-satir',g).forEach(function(s){var t=!q||s.getAttribute('data-ad').toLocaleLowerCase('tr').indexOf(q)>-1;s.hidden=!t;if(t)v++;});g.hidden=!v;n+=v;});K.querySelector('.dd-izin-bos').hidden=n>0;});
  a.addEventListener('keydown',function(e){if(e.key==='Enter')e.preventDefault();});tazele();
})();
/* moderasyon kararı: birlikte seçilemeyen çift, özet, karar satıra işlenir */
(function(){
  var AD={uyari:'kullanıcı uyarılır',icerik_gizlendi:'içerik gizlenir',icerik_kaldirildi:'içerik kaldırılır',hesap_sinirlandi:'hesap sınırlanır',hesap_askiya_alindi:'hesap askıya alınır',hesap_engellendi:'hesap engellenir'},CIFT=[['icerik_gizlendi','icerik_kaldirildi'],['hesap_askiya_alindi','hesap_engellendi']];
  function sec(k){return Array.prototype.filter.call(k.querySelectorAll('input'),function(x){return x.checked;});}
  document.addEventListener('change',function(e){var k=e.target.closest&&e.target.closest('[data-dd-karar]');if(!k)return;var i=e.target;if(i.checked)CIFT.forEach(function(c){var d=c[0]===i.value?c[1]:c[1]===i.value?c[0]:null,o=d&&k.querySelector('input[value="'+d+'"]');if(o)o.checked=false;});
    var s=sec(k);k.querySelector('[data-dd-karar-ozet]').textContent=s.length?'Karar: '+s.map(function(x){return AD[x.value];}).join(', ')+'.':'Seçili işlem yok: karar “İşlem yok” olarak kaydedilir.';});
  window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-satir-karar]');if(!b)return;var k=b.closest('.kb-pencere'),p=k&&k.querySelector('[data-dd-karar]'),n=p?sec(p).length:0,t=document.querySelector('tr[data-satir="'+b.getAttribute('data-dd-satir-karar')+'"]');if(!t)return;var h=n?t.querySelector('[data-dd-karar-uygula]'):t.querySelector('[data-sonra-durum="gerekmedi"]');setTimeout(function(){h.click();},0);},true);
})();
/* bütün satırları tek durumda topla: hepsini seç + toplu düğme */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-hepsi-durum]');if(!b)return;var L=document.querySelector(b.getAttribute('data-dd-hepsi-durum')),c=L.querySelector('.chip[data-sekme="hepsi"]'),h=L.querySelector('[data-hepsini-sec]'),t=L.querySelector('[data-toplu-durum="'+b.getAttribute('data-durum')+'"]');if(c)c.click();setTimeout(function(){if(!h.checked)h.click();t.click();},0);});
/* destek yazışması: gönderilen mesaj akışa eklenir; kapalı talebe yalnız iç not */
(function(){
  var A=document.getElementById('dtAkis');if(!A)return;var M=document.getElementById('dtMetin'),Y=document.querySelector('input[name=dtTur][value=yanit]'),N=document.getElementById('dtTurNot');
  window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-yanit]');if(!b||!M.value.trim())return;var v=M.value.trim(),n=!Y.checked;setTimeout(function(){var l=document.createElement('li');l.className=n?'is-not':'is-ekip';var d=new Date(),i=function(x){return('0'+x).slice(-2);};l.innerHTML='<span class="dd-yz-ad">Yonetici Dada <small>'+(n?'İç not':'Yanıt')+' · '+i(d.getDate())+'.'+i(d.getMonth()+1)+'.'+d.getFullYear()+' '+i(d.getHours())+':'+i(d.getMinutes())+'</small></span><p></p>';l.querySelector('p').textContent=v;A.appendChild(l);M.value='';M.dispatchEvent(new Event('input',{bubbles:true}));},0);},true);
  window.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('[data-dd-dt-durum]')))return;var k=document.querySelector('#dtDurum [data-alan-id="durum"]'),d=/Kapatılan/.test(k.querySelector('.ks-deger').textContent);Y.disabled=d;if(d)document.querySelector('input[name=dtTur][value=not]').checked=true;N.textContent=d?'Kapatılan talebe yanıt yazılmaz; önce durumunu değiştirin.':'Yanıt üyeye gider; iç notu yalnız ekip görür.';},true);
})();
/* bildirim şablonu: örnek değerlerle önizleme ve kontroller */
(function(){
  var K=document.querySelector('[data-dd-onizleme]');if(!K)return;function al(a){return document.querySelector('[data-alan-id="'+a+'"]');}
  var DEG=Array.prototype.map.call(document.querySelectorAll('[data-degisken]'),function(b){return b.getAttribute('data-degisken');});
  function deger(x){return x?(x.value!=null?x.value:x.innerText||''):'';}
  function ciz(){var O={alici_adi:'Yonetici Dada',site_adi:'Dada Diet',baglanti:'https://dadadiet.com/hesabim/'},tum='';Array.prototype.forEach.call(K.querySelectorAll('[data-oz]'),function(e){var a=e.getAttribute('data-oz'),v=deger(al(a));tum+=' '+v;if(a==='eposta_dugme'&&!v)v='Diyetisyen Paneline Git';e.textContent=v.replace(/\{\{\s*(\w+)\s*\}\}/g,function(m,k){return O[k]||m;});});
    tum+=' '+deger(al('konu'))+' '+deger(al('icerik'));var g=(tum.match(/\{\{\s*\w+\s*\}\}/g)||[]).map(function(x){return x.replace(/[{}\s]/g,'');}),y=g.filter(function(x){return DEG.indexOf(x)<0;}),n=deger(al('eposta_konu')).length;
    Array.prototype.forEach.call(document.querySelectorAll('[data-degisken]'),function(b){b.classList.toggle('is-on',g.indexOf(b.getAttribute('data-degisken'))>-1);});
    K.querySelector('[data-dd-kontrol]').innerHTML=[[!y.length,y.length?'Tanımsız değişken var: '+y.join(', '):'Bütün değişkenler bu şablonda tanımlı'],[n<=90,n<=90?'E-posta konusu 90 karakterin altında ('+n+')':'E-posta konusu '+n+' karakter; 90 karakterde kesilir']].map(function(x){return '<li class="'+(x[0]?'is-tamam':'is-uyari')+'"><i class="fa-solid '+(x[0]?'fa-circle-check':'fa-triangle-exclamation')+'" aria-hidden="true"></i><span></span></li>';}).join('');
    var s=K.querySelectorAll('[data-dd-kontrol] span');s[0].textContent=y.length?'Tanımsız değişken var: '+y.join(', '):'Bütün değişkenler bu şablonda tanımlı';s[1].textContent=n<=90?'E-posta konusu 90 karakterin altında ('+n+')':'E-posta konusu '+n+' karakter; 90 karakterde kesilir';}
  document.addEventListener('input',function(){setTimeout(ciz,0);});document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-dil]'))setTimeout(ciz,0);});setTimeout(ciz,0);
})();
/* genel bakış: seçilen aralık; örnek veri yalnız son 30 gün için var */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.dd-pano-bar [data-aralik]');if(!b)return;Array.prototype.forEach.call(b.parentNode.children,function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});Array.prototype.forEach.call(document.querySelectorAll('[data-dd-aralik]'),function(x){x.textContent=(b.getAttribute('data-aralik')==='30'?x.getAttribute('data-dd-aralik'):'—')+' · '+b.textContent.trim().toLocaleLowerCase('tr');});});
/* özellik anahtarı: açma kapama hemen geçerli; panelde tutulan değer sisteme döndürülebilir */
(function(){
  function uygula(t,acik,panel){t.setAttribute('data-durum',acik?'acik':'kapali');t.setAttribute('data-kaynak',panel?'panel':'sunucu');t.querySelector('[data-dd-kaynak]').textContent=panel?'Panel':'Sistem ayarı';t.querySelector('[data-dd-sisteme]').hidden=!panel;t.dispatchEvent(new CustomEvent('kb-liste-yenile',{bubbles:true}));}
  document.addEventListener('change',function(e){if(!e.target.matches||!e.target.matches('[data-dd-ozellik]'))return;var i=e.target,t=i.closest('tr');uygula(t,i.checked,true);window.kbBildir(t.getAttribute('data-baslik')+(i.checked?' açıldı':' kapatıldı'),function(){i.checked=!i.checked;uygula(t,i.checked,(i.checked?'acik':'kapali')!==t.getAttribute('data-dd-sistem'));});});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dd-sisteme]');if(!b)return;var t=b.closest('tr'),a=t.getAttribute('data-dd-sistem')==='acik';t.querySelector('[data-dd-ozellik]').checked=a;uygula(t,a,false);window.kbBildir('Sistem değerine döndürüldü');});
})();
/* site metinleri: bütün bölümlerde arama; ?metin=<no> ile tek alana gidiş */
(function(){
  var F=document.querySelector('[data-dd-metinler]');if(!F)return;var A=F.querySelector('[data-dd-metin-ara]'),N=F.querySelector('[data-dd-metin-sonuc]');var D=function(s,k){return Array.prototype.slice.call(k.querySelectorAll(s));};
  var S=D(':scope > .sa-form-tabs > .sa-form-tab',F).map(function(t){var p=document.getElementById(t.getAttribute('data-panel'));return{t:t,p:p,r:D('.frow',p),b:D('.form-sec',p)};});
  function deger(r){var i=r.querySelector('input,textarea'),k=r.querySelector('label,.flabel');return((k?k.textContent:'')+' '+(i?i.value:r.textContent)).toLocaleLowerCase('tr');}
  function ara(){var q=A.value.trim().toLocaleLowerCase('tr'),top=0,ilk=null;S.forEach(function(s){var n=0;s.r.forEach(function(r){var v=!q||deger(r).indexOf(q)>-1;r.classList.toggle('dd-gizli',!v);if(v)n++;});s.b.forEach(function(b){b.classList.toggle('dd-gizli',!!q&&!b.querySelector('.frow:not(.dd-gizli)'));});var e=s.t.querySelector('.dd-n');if(e)e.remove();if(q&&n){e=document.createElement('span');e.className='dd-n';e.textContent=n;s.t.appendChild(e);}s.t.classList.toggle('dd-gizli',!!q&&!n);top+=q?n:0;if(n&&!ilk)ilk=s;});
    N.textContent=q?(top?top+' metin':'Bu aramayla metin yok'):'';if(q&&ilk){var on=S.filter(function(s){return s.t.classList.contains('is-on');})[0];if(!on||on.t.classList.contains('dd-gizli'))ilk.t.click();}}
  A.addEventListener('input',function(e){e.stopPropagation();ara();});A.addEventListener('change',function(e){e.stopPropagation();});A.addEventListener('keydown',function(e){if(e.key==='Enter')e.preventDefault();});
  var m=/[?&]metin=(\d+)/.exec(location.search);if(m)setTimeout(function(){var el=F.querySelector('[data-alan-id^="metinler['+m[1]+']"]');if(!el)return;S.forEach(function(s){if(s.p.contains(el))s.t.click();});var r=el.closest('.frow');r.classList.add('is-hedef');setTimeout(function(){r.scrollIntoView({block:'center'});(el.matches('input,textarea')?el:el.querySelector('input,textarea,[contenteditable]')||el).focus();},60);},120);
})();
/* arama yönetimi: karşılık penceresi satıra yazar; geri alınca karşılık boşalır */
(function(){
  function tarih(r,ad){var t=r.querySelector('[data-dd-es-tarih]'),d=new Date(),i=function(x){return('0'+x).slice(-2);};if(t)t.textContent=ad?ad+' '+i(d.getDate())+'.'+i(d.getMonth()+1)+'.'+d.getFullYear():'';}
  document.addEventListener('kb-onaylandi',function(e){var r=e.target.closest&&e.target.closest('tr');if(r&&e.target.matches('.dd-ar-engel'))tarih(r,'Engellenme');});
  var T=null;document.addEventListener('kb-pencere-ac',function(e){var r=e.detail&&e.detail.satir||e.target.closest&&e.target.closest('tr');if(!r||!r.querySelector('[data-dd-karsilik]'))return;T=r;setTimeout(function(){var i=document.querySelector('.kb-pencere.open [data-alan-id="karsilik"]'),k=r.querySelector('[data-dd-karsilik]').textContent;if(i)i.value=k==='—'?'':k;},0);});
  window.addEventListener('click',function(e){var c=e.target.closest;if(!c)return;var b=e.target.closest('[data-dd-es-kaydet]');if(b&&T){var p=b.closest('.kb-pencere');if(window.kbEksikler(p).length)return;var v=p.querySelector('[data-alan-id="karsilik"]').value.trim();setTimeout(function(){T.querySelector('[data-dd-karsilik]').textContent=v;tarih(T,'Eklenme');T.querySelector('[data-dd-es-uygula]').click();},0);return;}
    b=e.target.closest('[data-dd-es-geri]');if(b){b.closest('tr').querySelector('[data-dd-karsilik]').textContent='—';tarih(b.closest('tr'),'');return;}
    b=e.target.closest('[data-dd-satir-kaldir]');if(b&&S){var q=b.closest('.kb-pencere');if(window.kbEksikler(q).length)return;var s=S;setTimeout(function(){var l=s.closest('[data-liste]');s.remove();l.dispatchEvent(new CustomEvent('kb-liste-yenile',{bubbles:true}));},0);}},true);
  var S=null;document.addEventListener('kb-pencere-ac',function(e){var r=e.detail&&e.detail.satir||e.target.closest&&e.target.closest('tr');if(r)S=r;});
})();
/* kayıt ekranı: sonuçlanan talepte işlem tekrarlanmaz (Durum kartını ortak çekirdek yazar) */
document.addEventListener('kb-onaylandi',function(e){var b=e.detail&&e.detail.dugme;if(!b||!b.dataset.sonraDurumAd||e.detail.satir||b.closest('[data-kart]')||!document.querySelector('main .pnl-card .pstat[data-durum]'))return;
  document.querySelectorAll('main [data-sonra-durum],main .pnl-card [data-pencere]').forEach(function(x){x.disabled=true;x.title='Talep kapatıldı';});});

/* içerik onayları: sayaç kartı ([data-satir-say="durum"]) ve kuyruk sekmesi rozeti ([data-kuyruk-say="#liste"]) liste satırlarından sayılır; karar verilince birlikte azalır */
(function(){if(!document.querySelector('[data-satir-say],[data-kuyruk-say]'))return;
  function say(){
    document.querySelectorAll('[data-satir-say]').forEach(function(e){var n=String(document.querySelectorAll((e.getAttribute('data-satir-kapsam')||'main')+' tr[data-satir][data-durum="'+e.getAttribute('data-satir-say')+'"]').length);if(e.textContent!==n)e.textContent=n;});
    document.querySelectorAll('[data-kuyruk-say]').forEach(function(e){var n=document.querySelectorAll(e.getAttribute('data-kuyruk-say')+' tr[data-satir][data-durum="bekleyen"]').length;if(e.textContent!==String(n)){e.textContent=n;e.title=n+' bekleyen';}e.hidden=!n;});}
  say();new MutationObserver(say).observe(document.querySelector('main')||document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-durum']});
})();

/* ---------- "Ana sayfada göster": kapanınca gizli sıra değeri boşalır, açılınca eski sıra döner (yoksa sona eklenir) ---------- */
document.addEventListener('change', function(e){
  var a = e.target.closest && e.target.closest('[data-ana-sayfa-ac]'); if (!a) return;
  var k = (a.closest('[data-form]') || document).querySelector('[data-alan-id="anasayfa_sira"],[data-alan-id="ana_sayfa_sirasi"]') || document.querySelector('[data-alan-id="anasayfa_sira"],[data-alan-id="ana_sayfa_sirasi"]'); if (!k) return;
  if (!a.checked) { if (k.dataset.deger !== 'gosterilmez') k.dataset.onceki = k.dataset.deger; k.dataset.deger = 'gosterilmez'; }
  else k.dataset.deger = k.dataset.onceki || 'son';
});
