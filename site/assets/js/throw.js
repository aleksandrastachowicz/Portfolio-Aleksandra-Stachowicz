// Grab anything marked [data-throw] inside a [data-throw-area], throw it, it glides and bounces off the edges.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  // 2. Throw: grab a screen or quote, throw it, it slides and bounces off the edges.
  document.querySelectorAll('[data-throw-area]').forEach(function (area) {
    // keep thrown things off the title: the text block is a no-landing zone
    var keep = Array.prototype.slice.call(area.querySelectorAll('[data-throw-keepout] > *'));
    var keepout = function (e) {
      for (var i = 0; i < keep.length; i++) {
        var k = keep[i].getBoundingClientRect();
        if (e.right <= k.left || e.left >= k.right || e.bottom <= k.top || e.top >= k.bottom) continue;
        var dx = k.right - e.left, dy = k.bottom - e.top; // push right or down, away from the corner the text sits in
        return dx < dy ? { x: dx + 12, y: 0 } : { x: 0, y: dy + 12 };
      }
      return null;
    };
    area.querySelectorAll('[data-throw]').forEach(function (el) {
      var s = { x: 0, y: 0, r: 0, vx: 0, vy: 0, hist: [] }, raf = 0;
      var apply = function () {
        el.style.translate = s.x.toFixed(1) + 'px ' + s.y.toFixed(1) + 'px';
        el.style.rotate = s.r.toFixed(2) + 'deg';
      };
      var bounds = function () {
        var a = area.getBoundingClientRect(), e = el.getBoundingClientRect();
        return { left: a.left - e.left, right: a.right - e.right, top: a.top - e.top, bottom: a.bottom - e.bottom };
      };
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        cancelAnimationFrame(raf);
        el.setPointerCapture(e.pointerId);
        el.classList.add('grabbing');
        var sx = e.clientX - s.x, sy = e.clientY - s.y, x0 = e.clientX, y0 = e.clientY;
        el.dataset.moved = '';
        s.hist = [{ x: e.clientX, y: e.clientY, t: e.timeStamp }];
        var move = function (ev) {
          s.x = ev.clientX - sx; s.y = ev.clientY - sy;
          if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) el.dataset.moved = '1';
          s.hist.push({ x: ev.clientX, y: ev.clientY, t: ev.timeStamp });
          if (s.hist.length > 5) s.hist.shift();
          var h = s.hist, dt = (h[h.length - 1].t - h[0].t) || 16;
          s.r = clamp((h[h.length - 1].x - h[0].x) / dt * 6, -18, 18);
          apply();
        };
        var up = function (ev) {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          el.classList.remove('grabbing');
          var h = s.hist, dt = (h[h.length - 1].t - h[0].t) || 16;
          s.vx = (h[h.length - 1].x - h[0].x) / dt * 16;
          s.vy = (h[h.length - 1].y - h[0].y) / dt * 16;
          var glide = function () {
            s.x += s.vx; s.y += s.vy; s.vx *= 0.93; s.vy *= 0.93; s.r *= 0.92;
            apply();
            var b = bounds();
            if (b.left > 0) { s.x += b.left; s.vx = Math.abs(s.vx) * 0.6; }
            if (b.right < 0) { s.x += b.right; s.vx = -Math.abs(s.vx) * 0.6; }
            if (b.top > 0) { s.y += b.top; s.vy = Math.abs(s.vy) * 0.6; }
            if (b.bottom < 0) { s.y += b.bottom; s.vy = -Math.abs(s.vy) * 0.6; }
            var k = keepout(el.getBoundingClientRect());
            if (k) { s.x += k.x * 0.35; s.y += k.y * 0.35; if (k.x) s.vx = Math.abs(s.vx) * 0.5 + 1; if (k.y) s.vy = Math.abs(s.vy) * 0.5 + 1; }
            apply();
            if (Math.abs(s.vx) + Math.abs(s.vy) > 0.3 || Math.abs(s.r) > 0.2 || keepout(el.getBoundingClientRect())) raf = requestAnimationFrame(glide);
          };
          if (reduce) { s.vx = s.vy = 0; }
          raf = requestAnimationFrame(glide);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
    });
  });

  // a throw inside a link is not a click
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-throw]');
    if (t && t.dataset.moved) { e.preventDefault(); e.stopPropagation(); t.dataset.moved = ''; }
  }, true);
})();
