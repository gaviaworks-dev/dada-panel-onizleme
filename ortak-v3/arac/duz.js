/* paket kopyası: bütün sayfalar yan yana durur (Safari yalnız sayfanın kendi klasörünü okur). Panel kodu sayfayı eski adresinde sanır (__L); gezinme yan yana duran dosyaya çevrilir. */
(function(){
  var D = __DZ.sayfa, K = __DZ.panel + '/', GER = window.location, KOK = GER.href.split(/[?#]/)[0].replace(/[^/]*$/, ''), SAN = KOK + K;
  function duz(a){ var u; try { u = new URL(a, document.baseURI); } catch(e){ return a; }
    var t = u.href.split(/[?#]/)[0], r = t.indexOf(SAN) === 0 ? decodeURIComponent(t.slice(SAN.length)) : null; if(r === null){ var y = t.indexOf(KOK) === 0 ? t.slice(KOK.length) : ''; return /^[\w-]+-v3\//.test(y) ? 'https://gaviaworks-dev.github.io/dada-panel-onizleme/' + y + u.search + u.hash : u.href; }
    if(r === '' || /\/$/.test(r)) r += 'index.html'; return D[r] ? KOK + D[r] + u.search + u.hash : u.href; }
  function san(){ return SAN + __DZ.ben + GER.search + GER.hash; }
  function tam(a){ a = String(a); return a.charAt(0) === '#' ? GER.href.split('#')[0] + a : a.charAt(0) === '?' ? GER.href.split(/[?#]/)[0] + a : duz(a); }
  var L = { assign:function(a){ GER.assign(tam(a)); }, replace:function(a){ GER.replace(tam(a)); }, reload:function(){ GER.reload(); }, toString:san };
  Object.defineProperties(L, {
    href:{ get:san, set:function(a){ GER.href = tam(a); } }, hash:{ get:function(){ return GER.hash; }, set:function(h){ GER.hash = h; } },
    search:{ get:function(){ return GER.search; }, set:function(s){ GER.search = s; } }, pathname:{ get:function(){ return new URL(san()).pathname; } },
    origin:{ get:function(){ return GER.origin; } }, protocol:{ get:function(){ return GER.protocol; } }, host:{ get:function(){ return GER.host; } }, hostname:{ get:function(){ return GER.hostname; } } });
  window.__L = L; window.__duz = tam;
  ['pushState', 'replaceState'].forEach(function(k){ var a = history[k]; history[k] = function(s, t, u){ return u == null ? a.call(history, s, t) : a.call(history, s, t, tam(u)); }; });
  var ac = window.open; window.open = function(u, h, o){ return ac.call(window, u ? tam(u) : u, h, o); };
  function bag(e){ var a = e.target && e.target.closest && e.target.closest('a[href]'); return a && !a.hasAttribute('download') ? a : null; }
  window.addEventListener('click', function(e){ if(e.defaultPrevented || e.button) return; var a = bag(e); if(!a) return; var h = a.getAttribute('href'), t = /^javascript:|^$/i.test(h) ? null : tam(h);
    if(t === null || (t === a.href && h.charAt(0) !== '#')) return; e.preventDefault();
    if(h.charAt(0) === '#'){ if(h === '#') scrollTo(0, 0); else GER.hash = h; }
    else if(e.metaKey || e.ctrlKey || e.shiftKey || (a.target && a.target !== '_self')) ac.call(window, t, '_blank'); else GER.href = t; });
  // internet yoksa dış görselin paketteki kopyası gelir
  window.addEventListener('error', function(e){ var i = e.target, g = i && i.tagName === 'IMG' && (__DZ.gorsel[i.getAttribute('src')] || __DZ.gorsel[i.src]); if(!g || i.__kopya) return; i.__kopya = 1; i.removeAttribute('srcset'); e.stopImmediatePropagation(); i.src = SAN + 'dis/gorsel/' + g; }, true);
  ['auxclick', 'contextmenu', 'dragstart'].forEach(function(k){ window.addEventListener(k, function(e){ var a = bag(e), h = a && a.getAttribute('href'); if(!a || /^(#|javascript:)/i.test(h)) return; var t = tam(h); if(t === a.href) return;
    a.setAttribute('href', t); setTimeout(function(){ a.setAttribute('href', h); }, 400); }, true); });
  window.addEventListener('submit', function(e){ var f = e.target; if(e.defaultPrevented || !f.getAttribute) return; f.setAttribute('action', tam(f.getAttribute('action') || '?' + GER.search.slice(1))); });
})();
