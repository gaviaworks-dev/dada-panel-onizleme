/* ÇEKİRDEK · erken betik — <head>'de, sayfa çizilmeden önce çalışır.
   Menünün dar/açık halini ve daraltma biçimini ilk çizimde uygular; menü açılıp kapanarak sıçramaz. */
(function(){
  var d = document.documentElement, P = window.PANEL || {}, q = new URLSearchParams(location.search);
  d.classList.add('kb-yukleniyor');
  var bicim = q.get('daraltma') || (P.menu || {}).daraltma || 'yok';
  if(['ikon','gizle','yok'].indexOf(bicim) === -1) bicim = 'yok';
  d.dataset.daraltma = bicim;
  var dar = false;
  if(bicim !== 'yok'){
    if(q.get('dar') === '1') dar = true;
    else { try{ dar = localStorage.getItem('dh_menu_dar') === '1'; }catch(e){} }
  }
  d.classList.toggle('kb-dar', dar);
})();

/* ÇEKİRDEK · şimdi (EK9, Dada Haber düzeltmesi): tarih seçicisi, aralık hazır seçimleri ve kaydet zamanı prototipin dondurulmuş
   "bugün"ü (23.11.2026 16.05) yerine gerçek saati kullanır. Değer İstanbul duvar saati: {y, a (0–11), g, h, m}. */
(function(){
  var bicim = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  window.kbSimdi = function(){
    var p = {}; bicim.formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; });
    return { y: +p.year, a: +p.month - 1, g: +p.day, h: (+p.hour) % 24, m: +p.minute };
  };
  window.kbSimdiMetin = function(){ var s = window.kbSimdi(), i = function(n){ return (n < 10 ? '0' : '') + n; }; return i(s.g) + '.' + i(s.a + 1) + '.' + s.y + ' ' + i(s.h) + '.' + i(s.m); };
})();

/* Program onayı: menüdeki bekleyen sayısı her sayfada görünsün. Listede, formda ve yetki ekranında betik zaten sayfadadır. */
(function(){
  var kok = document.currentScript.src.replace(/erken\.js.*$/, '');
  document.addEventListener('DOMContentLoaded', function(){ if (window.kbProgramOnay) return; var s = document.createElement('script'); s.src = kok + 'program-onay.js?v=fabaafbb'; document.head.appendChild(s); });
})();
