// Phone menu. Delegated from document because the page body is rendered by support.js.
(function () {
  var root = document.documentElement;
  function set(open) {
    root.classList.toggle('nav-open', open);
    var b = document.querySelector('.nav-toggle');
    if (b) { b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.nav-toggle')) set(!root.classList.contains('nav-open'));
    else if (e.target.closest('nav a')) set(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('nav-open')) { set(false); document.querySelector('.nav-toggle').focus(); }
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) { if (m.matches) set(false); });
  // Back/forward cache can restore the page with the menu still open
  window.addEventListener('pageshow', function () { set(false); });
})();
