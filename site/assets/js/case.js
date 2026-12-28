// Case study interactions: collage hero, throwable cards, flow map drawn on scroll, before/after, counters, tilt.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };

  // 1. Hero: screens fly in and assemble, then scatter again as you scroll away.
  var hero = document.querySelector('[data-scatter]');
  if (hero && !reduce) {
    var t0 = performance.now(), loadK = 1;
    var update = function () {
      var r = hero.getBoundingClientRect();
      var scrollK = clamp(-r.top / (r.height * 0.9), 0, 1) * 0.9;
      hero.style.setProperty('--k', Math.max(loadK, scrollK).toFixed(3));
    };
    (function intro(now) {
      loadK = 1 - ease(clamp((now - t0) / 1300, 0, 1));
      update();
      if (loadK > 0) requestAnimationFrame(intro);
    })(t0);
    addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
  } else if (hero) hero.style.setProperty('--k', 0);

  // 3. Flow map: a line connects the screens and draws itself as you scroll.
  document.querySelectorAll('[data-flowmap]').forEach(function (map) {
    var svg = map.querySelector('svg'), rows = map.querySelectorAll('.cs-flow-row');
    var paths = [];
    var build = function () {
      svg.innerHTML = ''; paths = [];
      var m = map.getBoundingClientRect();
      rows.forEach(function (row) {
        var nodes = row.querySelectorAll('.cs-node-phone');
        var pts = [].map.call(nodes, function (n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2 - m.left, r.top - m.top - 10]; });
        var d = 'M' + pts[0][0] + ' ' + pts[0][1];
        for (var i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2;
          d += ' C' + a[0] + ' ' + (a[1] - 70) + ' ' + b[0] + ' ' + (b[1] - 70) + ' ' + b[0] + ' ' + b[1];
        }
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', d); svg.appendChild(p);
        var len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = reduce ? 0 : len;
        paths.push({ p: p, len: len, row: row, nodes: row.querySelectorAll('.cs-node') });
      });
      draw();
    };
    var draw = function () {
      var vh = innerHeight;
      paths.forEach(function (o) {
        var r = o.row.getBoundingClientRect();
        var t = reduce ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25), 0, 1);
        o.p.style.strokeDashoffset = (o.len * (1 - t)).toFixed(1);
        o.nodes.forEach(function (n, i) { n.classList.toggle('on', t >= i / (o.nodes.length - 1) * 0.92 || reduce); });
      });
    };
    addEventListener('load', build); addEventListener('resize', build);
    addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
    build();
  });

  // Timeline fills as you scroll
  document.querySelectorAll('[data-timeline]').forEach(function (tl) {
    var items = tl.querySelectorAll('li');
    var draw = function () {
      var r = tl.getBoundingClientRect();
      var t = reduce ? 1 : clamp((innerHeight * 0.8 - r.top) / (innerHeight * 0.5), 0, 1);
      tl.style.setProperty('--tl', (t * 100).toFixed(1) + '%');
      items.forEach(function (li, i) { li.classList.toggle('on', t >= i / items.length); });
    };
    addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true }); draw();
  });

  // 4. Before / after slider
  document.querySelectorAll('[data-ba]').forEach(function (ba) {
    var input = ba.querySelector('input');
    input.addEventListener('input', function () { ba.style.setProperty('--pos', input.value + '%'); });
  });

  // 5. Reveal on scroll + counters
  var count = function (el) {
    var raw = el.dataset.count, comma = raw.indexOf(',') > -1, num = parseFloat(raw.replace(',', '.'));
    if (isNaN(num) || /\//.test(raw) || reduce) return;
    var dec = (raw.split(/[.,]/)[1] || '').length, t0 = performance.now();
    (function step(now) {
      var v = num * ease(clamp((now - t0) / 1200, 0, 1));
      var s = v.toFixed(dec); el.textContent = comma ? s.replace('.', ',') : s;
      if (v < num) requestAnimationFrame(step);
    })(t0);
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });

  // Long project names shrink to fit
  var fit = function () {
    document.querySelectorAll('[data-fit]').forEach(function (w) {
      w.style.fontSize = '';
      var room = w.parentElement.clientWidth * 0.97, need = w.scrollWidth;
      if (need > room) w.style.fontSize = (parseFloat(getComputedStyle(w).fontSize) * room / need) + 'px';
    });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit); addEventListener('resize', fit);

  // 6. Decision screens tilt toward the pointer
  if (!reduce) document.querySelectorAll('.cs-decisions li').forEach(function (li) {
    var ph = li.querySelector('[data-tilt]');
    li.addEventListener('pointermove', function (e) {
      var r = li.getBoundingClientRect();
      ph.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 24).toFixed(1) + 'deg');
      ph.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 16).toFixed(1) + 'deg');
    });
    li.addEventListener('pointerleave', function () { ph.style.removeProperty('--ry'); ph.style.removeProperty('--rx'); });
  });
})();

// Graphics gallery: colour zones, sliding chapter words, collage cut-ins, drawing/AI slider, depth parallax.
(function () {
  var gx = document.querySelector('.gx');
  if (!gx) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zones = gx.querySelectorAll('[data-zone]');
  var zio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) gx.dataset.zone = e.target.dataset.zone; });
  }, { rootMargin: '-45% 0px -45% 0px' });
  zones.forEach(function (z) { zio.observe(z); });
  addEventListener('scroll', function () {
    if (window.scrollY < 200) delete gx.dataset.zone;
  }, { passive: true });

  var words = gx.querySelectorAll('[data-slide]');
  if (!reduce) addEventListener('scroll', function () {
    requestAnimationFrame(function () {
      words.forEach(function (w) {
        var r = w.getBoundingClientRect();
        var t = (innerHeight - r.top) / (innerHeight + r.height);
        w.style.setProperty('--sl', ((0.5 - t) * 30).toFixed(1) + 'vw');
      });
    });
  }, { passive: true });

  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); cio.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  gx.querySelectorAll('[data-cut]').forEach(function (c) { cio.observe(c); });

  // Melt: the drawing dissolves top-down into the AI version with a pink dripping edge, driven by scroll
  // (or the hidden slider / arrow keys). The AI layer is displaced by its depth map, following the pointer.
  var VS = 'attribute vec2 p;varying vec2 uv;void main(){uv=p*0.5+0.5;uv.y=1.0-uv.y;gl_Position=vec4(p,0.0,1.0);}';
  var FS = 'precision highp float;varying vec2 uv;uniform sampler2D img,dep,drw;uniform vec2 m,sc,sd;uniform float pr,t,asp;uniform vec3 tox,bgc;' +
    'float h(float i,float k){return fract(sin(i*127.1+k*311.7)*43758.5453);}' +
    'float sm(float a,float b,float k){float r=clamp(0.5+0.5*(b-a)/k,0.0,1.0);return mix(b,a,r)-k*r*(1.0-r);}' +
    'const float N=8.0;' +
    'float L(float i){float s=0.45+1.1*h(i,4.9);return pr*(1.15+1.0*s)-0.2-0.06*h(i,2.2)+0.012*sin(t*0.9+i*2.0);}' +
    'float field(vec2 q){float D=q.y-(pr*1.05-0.14+0.035*sin(q.x*9.0+t*0.5)+0.02*sin(q.x*23.0-t*0.8));float i0=floor(q.x*N);' +
    'for(int k=-1;k<=1;k++){float i=i0+float(k);float cx=(i+0.5+(h(i,1.3)-0.5)*0.5)/N;float r=(0.26+0.22*h(i,7.1))/N*asp;' +
    'float l=L(i);float qy=clamp(q.y,-0.3,l);float bulb=r*(1.0+0.45*smoothstep(l-0.08,l,q.y));' +
    'float dc=length(vec2((q.x-cx)*asp,q.y-qy))-bulb;D=sm(D,dc,0.03);}return D;}' +
    'float Ls(float x){float i0=floor(x*N),acc=0.0,w=0.0;for(int k=-1;k<=1;k++){float i=i0+float(k);float cx=(i+0.5)/N;float ww=exp(-pow((x-cx)*N*1.2,2.0));acc+=L(i)*ww;w+=ww;}return acc/w;}' +
    'vec3 under(vec2 q,float rev){vec2 du=(q-0.5)*sd+0.5;float ins=step(0.0,du.x)*step(du.x,1.0)*step(0.0,du.y)*step(du.y,1.0);' +
    'vec3 dr=mix(bgc,texture2D(drw,clamp(du,0.0,1.0)).rgb,ins);return mix(dr,texture2D(img,(q-0.5)*sc+0.5).rgb,rev);}' +
    'void main(){if(pr<0.001){gl_FragColor=vec4(under(uv,0.0),1.0);return;}if(pr>0.999){gl_FragColor=vec4(under(uv,1.0),1.0);return;}' +
    'float D=field(uv);float e=0.0025;vec2 g=vec2(field(uv+vec2(e,0.0))-D,field(uv+vec2(0.0,e))-D)/e;' +
    'float inl=1.0-smoothstep(-0.0015,0.0015,D);float depth=clamp(-D*9.0,0.0,1.0);' +
    'vec3 n=normalize(vec3(-g*(0.9-0.75*depth),1.0));' +
    'vec2 off=n.xy*0.045*(1.0-depth*0.7);vec3 ai=under(uv+off,1.0);' +
    'vec3 Lg=normalize(vec3(-0.45,-0.7,0.75));float spec=pow(max(dot(reflect(-Lg,n),vec3(0.0,0.0,1.0)),0.0),28.0);' +
    'float edge=1.0-depth;vec3 liq=mix(ai,ai*tox*1.25+tox*0.18,0.55*edge*edge)*(0.82+0.18*n.z)+vec3(1.0)*(spec*0.85+pow(edge,6.0)*0.12);' +
    'vec3 dr=under(uv,0.0);float sh=smoothstep(0.03,0.0,D)*(1.0-inl)*0.18;' +
    'gl_FragColor=vec4(mix(dr*(1.0-sh),liq,inl),1.0);}';
  var load = function (src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); };
  var setup = function (cv) {
    var gl = cv.getContext('webgl');
    if (!gl) return;
    var box = cv.parentElement, input = box.querySelector('input'), meter = box.querySelector('.gx-meter i');
    Promise.all([load(cv.dataset.depth), load(cv.dataset.map), load(cv.dataset.draw)]).then(function (ims) {
      var sh = function (ty, s) { var o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['img', 'dep', 'drw'].forEach(function (name, i) {
        var tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ims[i]);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(P, name), i);
      });
      var U = function (n) { return gl.getUniformLocation(P, n); };
      var um = U('m'), us = U('sc'), ud = U('sd'), up = U('pr'), ut = U('t');
      var green = [].indexOf.call(document.querySelectorAll('[data-depth]'), cv) % 2;
      gl.uniform3f(U('tox'), green ? 0.62 : 0.97, green ? 1.0 : 0.05, green ? 0.08 : 0.47);
      // paper colour of the drawing, so a tinted sheet fills the card instead of sitting on white
      var pc = document.createElement('canvas'); pc.width = pc.height = 4; var px = pc.getContext('2d'); px.drawImage(ims[2], 0, 0, 4, 4);
      var pd = px.getImageData(0, 0, 4, 4).data; var bgc = [0, 0, 0]; [0, 12, 48, 60].forEach(function (o) { bgc[0] += pd[o] / 1020; bgc[1] += pd[o + 1] / 1020; bgc[2] += pd[o + 2] / 1020; });
      gl.uniform3f(U('bgc'), bgc[0], bgc[1], bgc[2]); box.style.background = 'rgb(' + bgc.map(function (v) { return Math.round(v * 255); }).join(',') + ')';
      box.classList.add('gl');
      var tx = 0, ty = 0, cx = 0, cy = 0, over = false, vis = false, raf = 0, manual = false, prog = 0, shown = 0;
      var size = function () {
        var r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
        cv.width = r.width * dpr; cv.height = r.height * dpr; gl.viewport(0, 0, cv.width, cv.height);
        var ca = r.width / r.height, ia = ims[0].width / ims[0].height, da = ims[2].width / ims[2].height;
        gl.uniform2f(us, ca > ia ? 1 : ca / ia, ca > ia ? ia / ca : 1);
        gl.uniform1f(U('asp'), ca); gl.uniform2f(ud, (ca > da ? ca / da : 1) * 0.96, (ca > da ? 1 : da / ca) * 0.96);
      };
      size(); addEventListener('resize', size);
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect(); over = true;
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });
      box.addEventListener('pointerleave', function () { over = false; });
      cv.dataset.mapless = '1';
      input.addEventListener('input', function () { manual = true; prog = input.value / 100; });
      // melt only while the pointer is on the card (tap toggles on touch), slowly
      box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { manual = false; prog = 1; } });
      box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !manual) prog = 0; });
      box.addEventListener('click', function () { prog = prog > 0.5 ? 0 : 1; input.value = prog * 100; });
      var frame = function (now) {
        if (!over) { tx = reduce ? 0 : Math.sin(now / 1700) * 0.7; ty = reduce ? 0 : Math.cos(now / 2300) * 0.5; }
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06; var dt = Math.min(0.05, (now - (frame.last || now)) / 1000); frame.last = now; shown = reduce ? prog : (prog > shown ? Math.min(prog, shown + dt / 4.8) : Math.max(prog, shown - dt / 3.0));
        if (meter) meter.style.transform = 'scaleX(' + shown.toFixed(3) + ')';
        gl.uniform2f(um, 0, 0); gl.uniform1f(up, shown); gl.uniform1f(ut, now / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (vis) raf = requestAnimationFrame(frame);
      };
      new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(frame);
      }).observe(cv);
    }).catch(function () {});
  };
  // browsers cap live WebGL contexts (~16): only cards near the viewport get one
  var watch = function (cv) {
    var live = false;
    new IntersectionObserver(function (es) {
      var near = es[0].isIntersecting;
      if (near && !live) { live = true; setup(cv); }
      else if (!near && live) {
        live = false;
        var gl = cv.getContext('webgl'), ext = gl && gl.getExtension('WEBGL_lose_context');
        var fresh = cv.cloneNode(false); cv.parentElement.classList.remove('gl'); cv.replaceWith(fresh);
        if (ext) ext.loseContext();
        watch(fresh);
      }
    }, { rootMargin: '150px 0px' }).observe(cv);
  };
  gx.querySelectorAll('[data-depth]').forEach(watch);
})();

// Get Sh*t Done: a working prototype of the idea
(function () {
  var el = document.querySelector('[data-gid]');
  if (!el) return;
  var D = JSON.parse(el.dataset.gid), lvl = 2, pts = 0;
  var steps = el.querySelector('.gd-steps'), go = el.querySelector('.gd-go'), badge = el.querySelector('.gd-badge');
  var feet = el.querySelectorAll('.gd-foot'), ptsEl = el.querySelector('.gd-pts b');
  var cards = el.querySelectorAll('.gd-card');
  cards.forEach(function (c) { c.addEventListener('click', function () { cards.forEach(function (x) { x.classList.toggle('on', x === c); }); c.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); }); });
  el.querySelectorAll('[data-lvl]').forEach(function (b) {
    b.addEventListener('click', function () {
      lvl = +b.dataset.lvl;
      el.querySelectorAll('[data-lvl]').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
    });
  });
  var update = function () {
    var all = steps.querySelectorAll('.gd-check'), on = steps.querySelectorAll('.gd-check[aria-pressed="true"]');
    var k = all.length ? Math.round(on.length / all.length * feet.length) : 0;
    feet.forEach(function (f, i) { f.classList.toggle('on', i < k); });
    ptsEl.textContent = pts;
    if (all.length && on.length === all.length) { badge.hidden = false; }
  };
  var build = function () {
    steps.innerHTML = ''; pts = 0; badge.hidden = true;
    var list = lvl === 1 ? D.steps.slice(0, 3) : D.steps, i = 0;
    list.forEach(function (s) {
      var add = function (txt, sub) {
        var li = document.createElement('li'); li.style.setProperty('--i', i++);
        if (sub) li.className = 'sub';
        var sp = document.createElement('span'); sp.textContent = txt;
        var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'gd-check'; cb.textContent = '✓';
        cb.setAttribute('aria-pressed', 'false'); cb.setAttribute('aria-label', txt);
        cb.addEventListener('click', function () {
          var on = cb.getAttribute('aria-pressed') !== 'true';
          cb.setAttribute('aria-pressed', on); li.classList.toggle('done', on); pts += on ? 10 : -10; update();
        });
        li.appendChild(sp); li.appendChild(cb); steps.appendChild(li);
      };
      if (lvl === 3) { s[1].forEach(function (x) { add(x, true); }); } else add(s[0]);
    });
    go.hidden = true; update();
  };
  go.addEventListener('click', build);
  el.querySelector('.gd-again').addEventListener('click', function () { steps.innerHTML = ''; badge.hidden = true; go.hidden = false; pts = 0; update(); });
})();

// Collage strip: vertical scroll moves the prints sideways
(function () {
  var tr = document.querySelector('[data-track]');
  if (!tr || matchMedia('(prefers-reduced-motion: reduce), (max-width: 820px)').matches) return;
  var row = tr.querySelector('.gx-collages');
  var size = function () { tr.style.setProperty('--th', ((row.scrollWidth - innerWidth) * 2.4 + innerHeight) + 'px'); };
  var move = function () {
    var r = tr.getBoundingClientRect(), max = row.scrollWidth - innerWidth;
    var p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
    row.style.setProperty('--tx', (-p * max).toFixed(0) + 'px');
  };
  addEventListener('load', function () { size(); move(); }); addEventListener('resize', size);
  addEventListener('scroll', function () { requestAnimationFrame(move); }, { passive: true }); size();
})();

// ---------- Zachmurzenie ----------
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // loader: sketches from the symbol process flip by in changing neon colours, then the three logo clouds
  var zl = document.getElementById('zl');
  if (zl) {
    document.documentElement.classList.add('zl-on');
    var sk = JSON.parse(zl.dataset.sketches), img = zl.querySelector('.zl-sketch'), cols = ['#FF1E3C', '#C2187A', '#9B3BFF', '#5B4BFF', '#2F6BFF'];
    var order = sk.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 16);
    order.forEach(function (s) { var p = new Image(); p.src = s; });
    var close = function () { zl.classList.add('up'); document.documentElement.classList.remove('zl-on'); setTimeout(function () { zl.remove(); }, 1100); };
    var done = false, lift = function () { if (done) return; done = true; close(); };
    zl.querySelector('.zl-skip').addEventListener('click', lift);
    // scroll, swipe, click or a key lifts the screen; it also lifts by itself a moment after landing
    addEventListener('wheel', function (e) { if (e.deltaY > 0) lift(); }, { passive: true });
    var ty = 0; addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
    addEventListener('touchmove', function (e) { if (ty - e.touches[0].clientY > 20) lift(); }, { passive: true });
    zl.addEventListener('click', lift);
    addEventListener('keydown', function (e) { if (['ArrowDown', 'PageDown', ' ', 'Enter', 'Escape'].indexOf(e.key) > -1) lift(); });
    var land = function () { zl.classList.add('final'); setTimeout(function () { zl.classList.add('ready'); }, 900); setTimeout(lift, 4200); };
    if (reduce) land();
    else {
      var i = 0, step = function () {
        if (i >= order.length) { img.style.opacity = 0; return land(); }
        img.src = order[i]; img.style.setProperty('--c', cols[Math.floor(i / order.length * cols.length)]);
        i++; setTimeout(step, i < 4 ? 110 : 70);
      };
      setTimeout(step, 250);
    }
  }
  // hero: click a cloud to see the words people tied to that mood
  var hero = document.querySelector('.zh');
  if (hero) {
    hero.querySelectorAll('.zh-cloud').forEach(function (b) {
      b.addEventListener('click', function () {
        hero.querySelectorAll('.zh-cloud').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        hero.querySelectorAll('.zh-set').forEach(function (s) {
          var on = s.dataset.set === b.dataset.cloud; s.hidden = !on;
          if (on) s.querySelectorAll('.zh-w').forEach(function (w) { w.style.translate = ''; w.style.rotate = ''; w.classList.remove('in'); void w.offsetWidth; w.classList.add('in'); });
        });
        b.classList.remove('flick'); void b.offsetWidth; b.classList.add('flick');
      });
    });
  }
  // radar: polygons grow in when seen; toggles show one or both
  var rad = document.querySelector('[data-radar]');
  if (rad) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { rad.classList.add('on'); o.disconnect(); } }, { threshold: 0.4 }).observe(rad);
    rad.querySelectorAll('.zr-b').forEach(function (b) {
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); rad.querySelector('.zr-p.' + (b.classList.contains('asis') ? 'asis' : 'tobe')).classList.toggle('off', !on); });
    });
  }
})();

// symbol result: clouds draw themselves, names rise line by line
(function () {
  var f = document.querySelector('[data-fin]');
  if (!f) return;
  f.querySelectorAll('.tube').forEach(function (p) { try { var L = p.getTotalLength(); p.style.setProperty('--len', L); } catch (e) {} });
  new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { f.classList.add('on'); o.disconnect(); } }, { threshold: 0.45 }).observe(f);
})();

// Siepomaga: verification messages explorer
(() => {
  const root = document.querySelector('[data-vm]');
  if (!root) return;
  const D = JSON.parse(root.dataset.vm), S = D.screen;
  const e = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const glue = (t) => e(t).replace(/(^|\s)([aiouwzAIOUWZ]) /g, '$1$2 ');
  let cur = 0, ver = 'now', open = false;
  const icon = (k) => k === 'ok'
    ? '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M6.5 10.2l2.4 2.4 4.6-4.8"/></svg>'
    : '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M7 7l6 6M13 7l-6 6"/></svg>';
  const method = (k) => `<div class="vm-m"><b class="m-${k}">${e(S.methods[k][0])}</b><span>${glue(S.methods[k][1])}</span><i>›</i></div>`;
  const render = () => {
    const s = D.states[cur];
    const old = ver === 'old';
    const banner = old ? (s.old_banner === null && s.banner ? s.banner : s.old_banner) : s.banner;
    const notif = old ? (s.old_notif === null && s.notif ? s.notif : s.old_notif) : s.notif;
    const same = old && (s.old_banner === null && s.old_notif === null);
    root.classList.toggle('is-old', old);
    root.querySelector('.vm-dash').innerHTML = `<div class="vm-item"><b>${e(s.chip === 'wait' ? S.itemDone : S.item)}</b><span class="vm-chip ${s.chip}">${e(S.chips[s.chip])}</span><i>›</i></div>`;
    const n = root.querySelector('.vm-notif');
    n.innerHTML = notif ? `<div class="vm-n ${notif[0]}">${icon(notif[0])}<div><b>${glue(notif[1])}</b><small>${e(S.when)}</small><p>${glue(notif[2])}</p></div></div>` : '<p class="vm-none">—</p>';
    root.querySelector('.vm-tap').textContent = s.tap + (same ? ' ' : '');
    const list = s.staff
      ? method('staff') + `<button type="button" class="vm-more" aria-expanded="${open}">${e(S.more)} <i>⌄</i></button>` + (open ? ['mob', 'doc', 'bank'].map(method).join('') : '')
      : ['mob', 'doc', 'bank'].map(method).join('');
    root.querySelector('.vm-screen').innerHTML = `
      <p class="vm-back">‹ ${e(S.back)}</p>
      <h5>${e(S.title)}</h5>
      ${banner ? `<div class="vm-b"><b>${glue(banner[0])}</b><p>${glue(banner[1])}</p></div>` : ''}
      <p class="vm-ch">${e(S.choose)}</p>${list}
      ${s.chip === 'ok' ? '' : `<p class="vm-help">${e(S.help)}</p><span class="vm-write">${e(S.write)}</span>`}`;
    const more = root.querySelector('.vm-more');
    if (more) more.onclick = () => { open = !open; render(); };
  };
  root.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
    cur = +b.dataset.i; open = false;
    root.querySelectorAll('[data-i]').forEach((x) => x.setAttribute('aria-selected', x === b));
    render();
  }));
  root.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
    ver = b.dataset.v;
    root.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-checked', x === b));
    render();
  }));
  root.querySelector('.vm-list').addEventListener('keydown', (ev) => {
    if (!['ArrowDown', 'ArrowUp'].includes(ev.key)) return;
    ev.preventDefault();
    const n = (cur + (ev.key === 'ArrowDown' ? 1 : -1) + D.states.length) % D.states.length;
    const b = root.querySelector(`[data-i="${n}"]`); b.click(); b.focus();
  });
  render();
})();

// Siepomaga: Everyday Expenses box states + one-file rule
(() => {
  document.querySelectorAll('[data-pb]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-pb]').forEach((x) => { const on = x === b; x.setAttribute('aria-checked', on); x.setAttribute('aria-selected', on); });
    document.querySelectorAll('[data-ps]').forEach((s) => { s.hidden = s.dataset.ps !== b.dataset.pb; });
  }));
  const pf = document.querySelector('[data-pf]');
  if (!pf) return;
  const rm = pf.querySelector('.pc-rm'), reset = pf.querySelector('.pc-reset'), f2 = pf.querySelector('[data-f="1"]');
  rm.addEventListener('click', () => { f2.classList.add('gone'); pf.classList.add('unlocked'); reset.hidden = false; reset.focus(); });
  reset.addEventListener('click', () => { f2.classList.remove('gone'); pf.classList.remove('unlocked'); reset.hidden = true; rm.focus(); });
})();

// Zachmurzenie: survey tabs, bars grow when shown
(() => {
  const r = document.querySelector('[data-zsv]');
  if (!r) return;
  const ps = r.querySelectorAll('[data-p]'), tabs = r.querySelectorAll('[data-q]');
  ps.forEach((p) => p.classList.remove('on'));
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { r.querySelector('[data-p]:not([hidden])').classList.add('on'); o.disconnect(); } }, { threshold: .3 }).observe(r);
  const show = (i) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.q === String(i)));
    ps.forEach((p) => { const on = p.dataset.p === String(i); p.hidden = !on; p.classList.remove('on'); if (on) requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('on'))); });
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(+t.dataset.q)));
  r.querySelector('.zsv-tabs').addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const n = ([...tabs].findIndex((t) => t.getAttribute('aria-selected') === 'true') + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    show(n); tabs[n].focus();
  });
})();

// Marka AS
(() => {
  const mark = document.querySelector('[data-mark]');
  if (!mark) return;
  const cols = ['#F60D78', '#FFCADE', '#E8FFAA', '#A0CCFF', '#BFA9FB', '#FBFBFB', '#CA005C'];
  let k = 0;
  mark.addEventListener('click', () => { k = (k + 1) % cols.length; mark.style.color = cols[k]; });
  const radio = (wrap, attr, fn) => wrap && wrap.querySelectorAll(`[${attr}]`).forEach((b) => b.addEventListener('click', () => {
    wrap.querySelectorAll(`[${attr}]`).forEach((x) => x.setAttribute(x.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-checked', x === b));
    fn(b);
  }));
  const vals = document.querySelector('[data-values]');
  radio(vals, 'data-v', (b) => vals.querySelectorAll('[data-vp]').forEach((p) => { p.hidden = p.dataset.vp !== b.dataset.v; }));
  const lg = document.querySelector('[data-logo]');
  radio(lg, 'data-bg', (b) => { lg.style.setProperty('--bg', b.dataset.bg); lg.style.setProperty('--fg', b.dataset.fg); });
  const toast = document.querySelector('.bc-toast'); let tt;
  document.querySelectorAll('.bc-sw').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.hex); } catch (e) { /* clipboard may be blocked */ }
    toast.textContent = `${toast.dataset.copied}: ${b.dataset.hex}`; toast.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 1600);
  }));
  const ty = document.querySelector('[data-type]');
  if (ty) {
    const out = ty.querySelector('[data-out]'), inp = ty.querySelector('.bt-in');
    inp.addEventListener('input', () => { out.textContent = inp.value || inp.placeholder; });
    radio(ty.querySelector('.bt-c'), 'data-c', (b) => out.style.setProperty('--tc', b.dataset.c));
    radio(ty.querySelector('.bt-w'), 'data-w', (b) => { out.style.fontWeight = b.dataset.w; });
  }
})();

// SAIP tour: tabs + hotspots
(() => {
  const r = document.querySelector('[data-sp]');
  if (!r) return;
  r.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => {
    r.querySelectorAll('[data-s]').forEach((x) => x.setAttribute('aria-selected', x === b));
    r.querySelectorAll('[data-p]').forEach((p) => { p.hidden = p.dataset.p !== b.dataset.s; });
  }));
  r.querySelectorAll('.sp-panel').forEach((p) => {
    const pick = (n) => {
      p.querySelectorAll('.sp-dot').forEach((d) => d.setAttribute('aria-expanded', d.dataset.n === n));
      p.querySelectorAll('.sp-notes li').forEach((l) => l.classList.toggle('on', l.dataset.n === n));
    };
    p.querySelectorAll('.sp-dot').forEach((d) => { d.addEventListener('click', () => pick(d.dataset.n)); d.addEventListener('mouseenter', () => pick(d.dataset.n)); });
    p.querySelectorAll('.sp-notes li').forEach((l) => l.addEventListener('mouseenter', () => pick(l.dataset.n)));
  });
})();

// SAIP roles
(() => {
  const r = document.querySelector('[data-sr]');
  if (!r) return;
  const flow = document.querySelector('.sf');
  const set = (i) => { if (flow) flow.className = flow.className.replace(/\bhl-\d\b/g, '').trim() + ' hl-' + i; };
  r.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => {
    r.querySelectorAll('[data-r]').forEach((x) => x.setAttribute('aria-selected', x === b));
    r.querySelectorAll('[data-rp]').forEach((p) => { p.hidden = p.dataset.rp !== b.dataset.r; });
    set(b.dataset.r);
  }));
  set(0);
})();

// ilmi: wireframe/UI sliders + flow tabs
(() => {
  document.querySelectorAll('.il-cmp input').forEach((r) => r.addEventListener('input', () => r.parentElement.style.setProperty('--x', r.value + '%')));
  document.querySelectorAll('[data-il]').forEach((f) => f.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
    f.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-selected', x === b));
    f.querySelectorAll('[data-fp]').forEach((p) => { p.hidden = p.dataset.fp !== b.dataset.f; if (!p.hidden) p.scrollLeft = 0; });
  })));
})();

// SAIP status stages
(() => {
  const r = document.querySelector('[data-st]');
  if (!r) return;
  const bs = [...r.querySelectorAll('[data-g]')];
  bs.forEach((b, i) => b.addEventListener('click', () => {
    bs.forEach((x, j) => { x.setAttribute('aria-selected', x === b); x.classList.toggle('done', j < i); });
    r.style.setProperty('--p', i);
    r.querySelectorAll('[data-gp]').forEach((p) => { p.hidden = p.dataset.gp !== b.dataset.g; });
  }));
})();

// SAIP scope tabs
(() => {
  const r = document.querySelector('[data-sc]');
  if (!r) return;
  r.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => {
    r.querySelectorAll('[data-k]').forEach((x) => x.setAttribute('aria-selected', x === b));
    r.querySelectorAll('[data-kp]').forEach((p) => { p.hidden = p.dataset.kp !== b.dataset.k; });
  }));
})();

// Get Sh*t Done v2
(() => {
  const f = document.querySelector('[data-gf]');
  if (!f) return;
  f.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
    f.querySelectorAll('[data-t]').forEach((x) => x.setAttribute('aria-selected', x === b));
    f.querySelectorAll('[data-tp]').forEach((p) => { const on = p.dataset.tp === b.dataset.t; p.hidden = !on; p.classList.toggle('on', on); });
  }));
  const d = document.querySelector('[data-dash]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (d) new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect(); d.classList.add('on');
    d.querySelectorAll('[data-count]').forEach((el) => {
      const to = +el.dataset.count;
      if (reduce) { el.textContent = to; return; }
      const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.35 }).observe(d);
  document.querySelectorAll('[data-imp]').forEach((a) => a.querySelectorAll('[data-bv]').forEach((b) => b.addEventListener('click', () => {
    a.querySelectorAll('[data-bv]').forEach((x) => x.setAttribute('aria-checked', x === b));
    a.querySelector('.gd-imp-v').dataset.v = b.dataset.bv;
  })));
})();

// GSD hero: click a task card to tick it off (a throw is not a click)
document.querySelectorAll('[data-tick]').forEach(function (c) {
  c.addEventListener('click', function () { if (!c.dataset.moved) c.classList.toggle('on'); });
});

// SAIP hero: click the stepper to move to the next step (a throw is not a click)
document.querySelectorAll('[data-advance]').forEach(function (c) {
  c.addEventListener('click', function () {
    var li = c.querySelectorAll('li'), i = [].findIndex.call(li, function (l) { return l.classList.contains('cur'); });
    if (i < 0 || i === li.length - 1) { li.forEach(function (l, j) { l.className = j === 0 ? 'cur' : ''; }); return; }
    li[i].className = 'done'; li[i + 1].className = 'cur';
  });
});

// ilmi hero: the accessibility switches work (a throw is not a click)
document.querySelectorAll('[data-toggles]').forEach(function (c) {
  c.addEventListener('click', function (e) {
    var r = e.target.closest('[data-t]'); if (!r) return;
    r.classList.toggle('on');
    c.classList.toggle('big', !!c.querySelector('[data-t].on:nth-of-type(2)') && false);
  });
});
