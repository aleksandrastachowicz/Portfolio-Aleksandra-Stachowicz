// Tiles: pointer pill, parallax, and a świrek that peeks out and watches the pointer.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cache = {};
  function loadSwirl(el) {
    var id = el.dataset.swirl;
    if (!id || el.firstChild) return;
    cache[id] = cache[id] || fetch('/assets/swirki/' + id + '.svg').then(function (r) { return r.text(); });
    cache[id].then(function (svg) { el.innerHTML = svg; });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { loadSwirl(e.target); io.unobserve(e.target); } });
  }, { rootMargin: '300px' }) : null;
  document.querySelectorAll('.peek').forEach(function (p) { io ? io.observe(p) : loadSwirl(p); });
  if (matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('[data-tile]').forEach(function (tile) {
    var media = tile.querySelector('.tile-media');
    var cta = tile.querySelector('.tile-cta');
    var peek = tile.querySelector('.peek');
    media.addEventListener('pointermove', function (e) {
      var r = media.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      cta.style.transform = 'translate(' + (x - cta.offsetWidth / 2) + 'px,' + (y - cta.offsetHeight / 2) + 'px)';
      if (reduce) return;
      media.style.setProperty('--px', ((x / r.width) - 0.5).toFixed(3));
      media.style.setProperty('--py', ((y / r.height) - 0.5).toFixed(3));
      var pr = peek.getBoundingClientRect();
      var dx = e.clientX - (pr.left + pr.width / 2), dy = e.clientY - (pr.top + pr.height * 0.35);
      var d = Math.hypot(dx, dy) || 1;
      peek.style.setProperty('--ex', (dx / d * 5).toFixed(1) + 'px');
      peek.style.setProperty('--ey', (dy / d * 5).toFixed(1) + 'px');
    });
    media.addEventListener('pointerleave', function () {
      media.style.setProperty('--px', 0); media.style.setProperty('--py', 0);
    });
  });
})();
// Long words shrink to fit their tile instead of being cut off.
(function () {
  function fit() {
    document.querySelectorAll('.tile-word[data-fit]').forEach(function (w) {
      w.style.fontSize = '';
      var room = w.parentElement.clientWidth * 0.97, need = w.scrollWidth;
      if (need > room) w.style.fontSize = (parseFloat(getComputedStyle(w).fontSize) * room / need) + 'px';
    });
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
  addEventListener('resize', fit);
})();
