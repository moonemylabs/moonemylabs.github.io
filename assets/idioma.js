// Idioma: ?lang=es|en, luego el último elegido, luego el del navegador.
(function () {
  var q = (location.search.match(/[?&]lang=(es|en)/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = q || saved || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  var root = document.documentElement;
  function set(l, store) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    var t = root.getAttribute('data-title-' + l);
    if (t) document.title = t;
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.l === l ? 'true' : 'false');
    });
    if (store) { try { localStorage.setItem('lang', l); } catch (e) {} }
  }
  set(lang, !!q);
  document.addEventListener('DOMContentLoaded', function () {
    set(lang, false);
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () { lang = b.dataset.l; set(lang, true); });
    });
    // Aparición suave de secciones (se omite si el sistema pide menos movimiento)
    var els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (e) { e.classList.add('in'); }); return;
    }
    root.classList.add('js-reveal');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  });
})();
