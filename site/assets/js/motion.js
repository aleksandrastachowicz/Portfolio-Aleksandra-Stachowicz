// Motion, once and gently: text reveal, image reveal, hero background follows the project in focus.
// Everything is visible without this script; under reduced motion nothing animates.
(function () {
  var root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Text reveal: headings rise word by word from behind a mask.
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span class="wi" style="--i:' + i + '">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>';
    }).join(' ');
  });

  // Reveal when in view (text and images), once.
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  document.querySelectorAll('[data-split],[data-img]').forEach(function (el) { io.observe(el); });

  // Background change: the hero takes a breath of the project's colour.
  var hero = document.querySelector('.h-hero');
  if (hero) document.querySelectorAll('.idx-row').forEach(function (r) {
    var pv = document.querySelector('[data-pv="' + r.dataset.for + '"]');
    var field = pv && pv.style.getPropertyValue('--field');
    var set = function () { if (field) hero.style.setProperty('--tint', field); };
    r.addEventListener('pointerenter', set); r.addEventListener('focus', set);
  });
})();
