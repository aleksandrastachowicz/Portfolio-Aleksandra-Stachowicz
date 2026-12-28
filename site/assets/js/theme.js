// Theme toggle: light paper by default, choice remembered per browser.
(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  function sync() {
    var dark = root.dataset.theme !== 'light';
    btn.setAttribute('aria-label', dark ? btn.dataset.labelLight : btn.dataset.labelDark);
    btn.setAttribute('aria-pressed', String(!dark));
  }
  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('as-theme', root.dataset.theme); } catch (e) {}
    sync();
  });
  sync();
})();
