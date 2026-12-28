// Home: the index preview follows the row in focus; the świrek peeks out of a tile and looks at you.
(function () {
  // Header gets a hairline once the page scrolls.
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', scrollY > 8); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Index: hover or focus a row, its project shows in the preview.
  var rows = document.querySelectorAll('.idx-row');
  var pvs = document.querySelectorAll('[data-pv]');
  var cap = document.querySelector('.pv-cap');
  function show(r) {
    var slug = r.dataset.for;
    pvs.forEach(function (p) { p.classList.toggle('on', p.dataset.pv === slug); });
    rows.forEach(function (x) { x.classList.toggle('on', x === r); });
    if (cap) { cap.children[0].textContent = r.dataset.name; cap.children[1].textContent = r.dataset.what; }
  }
  rows.forEach(function (r) {
    r.addEventListener('pointerenter', function () { show(r); });
    r.addEventListener('focus', function () { show(r); });
  });

  // Świrki: loaded when near the screen.
  var cache = {};
  function loadSwirl(el) {
    var id = el.dataset.swirl;
    if (!id || el.firstChild) return;
    cache[id] = cache[id] || fetch('/assets/swirki/' + id + '.svg').then(function (r) { return r.text(); });
    cache[id].then(function (svg) { el.innerHTML = svg; });
  }
  var peeks = document.querySelectorAll('.peek');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { loadSwirl(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '300px' });
    peeks.forEach(function (p) { io.observe(p); });
  } else peeks.forEach(loadSwirl);

  // Its eyes follow the pointer inside the tile (a small character moment, nothing moves on touch).
  if (matchMedia('(hover: none)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tile]').forEach(function (tile) {
    var peek = tile.querySelector('.peek');
    if (!peek) return;
    tile.addEventListener('pointermove', function (e) {
      var pr = peek.getBoundingClientRect();
      var dx = e.clientX - (pr.left + pr.width / 2), dy = e.clientY - (pr.top + pr.height * 0.35);
      var d = Math.hypot(dx, dy) || 1;
      peek.style.setProperty('--ex', (dx / d * 5).toFixed(1) + 'px');
      peek.style.setProperty('--ey', (dy / d * 5).toFixed(1) + 'px');
    });
  });
})();
