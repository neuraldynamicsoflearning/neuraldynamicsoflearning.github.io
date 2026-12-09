(function () {
  var root = document.documentElement, btn = document.getElementById('langbtn');
  function set(l) { root.lang = l; btn.textContent = l === 'es' ? 'EN' : 'ES'; try { localStorage.setItem('ndl-lang', l); } catch (e) {} }
  var saved = null; try { saved = localStorage.getItem('ndl-lang'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  set(q === 'en' || q === 'es' ? q : (saved || 'es'));
  btn.addEventListener('click', function () { set(root.lang === 'es' ? 'en' : 'es'); });
})();
// abre la bibliografía plegada al seguir un enlace [n]
(function () {
  function reveal() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (!t) return;
    var d = t.closest('details');
    if (d && !d.open) { d.open = true; t.scrollIntoView(); }
  }
  window.addEventListener('hashchange', reveal);
  reveal();
})();
