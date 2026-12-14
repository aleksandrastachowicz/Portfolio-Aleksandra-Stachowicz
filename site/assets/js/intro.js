// Intro: "A [slot] S". While her drawings load, a rose line draws itself in the slot;
// then the slot flips through the drawings and reveals the page.
// Frames are preloaded from <head>. Once per browser session; click or any key skips;
// skipped for reduced motion. Never holds the page longer than 5 s.
(function () {
  var intro = document.getElementById('intro');
  if (!intro) return;
  var seen = false;
  try { seen = sessionStorage.getItem('as-intro') === '1'; } catch (e) {}
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { intro.remove(); return; }
  document.documentElement.classList.add('intro-on');
  var srcs = JSON.parse(intro.dataset.frames);
  var slot = intro.querySelector('.intro-slot');
  var finished = false, started = false, t0 = performance.now();
  function done() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem('as-intro', '1'); } catch (e) {}
    intro.classList.add('done');
    document.documentElement.classList.remove('intro-on');
    setTimeout(function () { intro.remove(); }, 700);
  }
  intro.addEventListener('click', done);
  addEventListener('keydown', done, { once: true });
  setTimeout(done, 5000);
  var ready = [];
  srcs.forEach(function (s) {
    var im = new Image();
    im.onload = function () { ready.push(im); maybeStart(); };
    im.src = s;
  });
  // start flipping when most frames are in (or after 1.6 s with whatever arrived)
  function maybeStart() {
    if (started || finished) return;
    if (ready.length >= Math.min(6, srcs.length) || (ready.length && performance.now() - t0 > 1600)) start();
  }
  setTimeout(maybeStart, 1650);
  setTimeout(function () { if (!started) done(); }, 3200); // nothing arrived: just open the page
  function start() {
    started = true;
    // let the line finish drawing first (min 0.9 s on screen)
    var wait = Math.max(0, 900 - (performance.now() - t0));
    setTimeout(function () {
      intro.classList.add('flip');
      var n = 0, total = Math.max(8, ready.length);
      (function step() {
        if (finished) return;
        var im = ready[n % ready.length].cloneNode(); im.alt = '';
        slot.replaceChildren(im);
        n++;
        if (n < total) setTimeout(step, n < 3 ? 260 : 190); else setTimeout(done, 420);
      })();
    }, wait);
  }
})();
