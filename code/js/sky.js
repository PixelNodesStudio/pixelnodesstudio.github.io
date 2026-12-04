/*
 * PixelNodes "sky": the starfield and the section colour gradient behind the whole site.
 *   1. .sky-bg     one tall gradient behind the page. Each element with data-bg="#hex" (sections, footer)
 *                  sets the colour around it; between them the colours blend with an eased curve.
 *   2. .sky-stars  a fixed full-screen canvas with three depth layers of stars:
 *                  - parallax: far stars move slower than near ones when the page scrolls
 *                  - twinkle
 *                  - pointer: stars near the cursor drift away like a soft wave and spring back,
 *                    and nearby stars are linked with faint lines (a living constellation)
 *                  - an occasional shooting star
 * prefers-reduced-motion: static stars, no animation, no pointer effect.
 * Docs: md-files/md-front/sky-background.md
 */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var coarseMQ = window.matchMedia('(pointer: coarse)');

  /* ---------------- 1. background gradient ---------------- */
  var bg = document.createElement('div');
  bg.className = 'sky-bg';
  bg.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(bg, document.body.firstChild);

  function hexToRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) {
    return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); });
  }
  function ease(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); } // easeInOutSine
  function rgb(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }

  function buildGradient() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-bg]'));
    var total = Math.max(doc.scrollHeight, document.body.scrollHeight);
    bg.style.height = total + 'px';
    if (!nodes.length) { bg.style.background = '#000'; return; }
    var y0 = window.pageYOffset;
    var zones = nodes.map(function (n) {
      var r = n.getBoundingClientRect();
      var top = r.top + y0, h = r.height;
      // the colour holds in the middle of each block; the outer 22% blends into the neighbour
      var pad = Math.min(h * 0.22, 320);
      return { c: hexToRgb(n.getAttribute('data-bg')), from: top + pad, to: top + h - pad };
    });
    var stops = [rgb(zones[0].c) + ' 0px'];
    zones.forEach(function (z, i) {
      stops.push(rgb(z.c) + ' ' + Math.round(z.from) + 'px', rgb(z.c) + ' ' + Math.round(z.to) + 'px');
      var next = zones[i + 1];
      if (!next) return;
      var a = z.to, b = Math.max(next.from, a + 1);
      for (var k = 1; k < 12; k++) {
        var t = k / 12;
        stops.push(rgb(mix(z.c, next.c, ease(t))) + ' ' + Math.round(a + (b - a) * t) + 'px');
      }
    });
    stops.push(rgb(zones[zones.length - 1].c) + ' ' + total + 'px');
    bg.style.background = 'linear-gradient(to bottom, ' + stops.join(', ') + ')';
  }

  var gradTimer = 0;
  function scheduleGradient() {
    clearTimeout(gradTimer);
    gradTimer = setTimeout(buildGradient, 60);
  }
  buildGradient();
  window.addEventListener('load', scheduleGradient);
  window.addEventListener('resize', scheduleGradient);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleGradient);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleGradient).observe(document.body);

  /* ---------------- 2. starfield ---------------- */
  var canvas = document.createElement('canvas');
  canvas.className = 'sky-stars';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, bg.nextSibling);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var LAYERS = [
    { depth: 0.12, size: [0.35, 0.9], alpha: [0.25, 0.6], share: 0.55 },  // far
    { depth: 0.3, size: [0.6, 1.25], alpha: [0.4, 0.8], share: 0.32 },    // middle
    { depth: 0.6, size: [0.9, 1.8], alpha: [0.55, 1], share: 0.13 }       // near
  ];
  var R = 170;            // pointer influence radius (CSS px)
  var LINK = 78;          // max distance between two stars to draw a link
  var stars = [];
  var W = 0, H = 0, dpr = 1;
  var pointer = { x: -9999, y: -9999, active: false, last: 0 };
  var hero = document.querySelector('.ck-hero');
  var running = false;
  var rafId = 0;
  var shooting = null;
  var nextShoot = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function seed() {
    var area = W * H;
    var count = Math.min(coarseMQ.matches ? 260 : 620, Math.round(area / (coarseMQ.matches ? 3600 : 2300)));
    stars = [];
    LAYERS.forEach(function (L) {
      var n = Math.round(count * L.share);
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: rand(L.size[0], L.size[1]),
          a: rand(L.alpha[0], L.alpha[1]),
          d: L.depth,
          tw: rand(0.6, 2.2),          // twinkle speed
          ph: Math.random() * Math.PI * 2,
          ox: 0, oy: 0,                // pointer offset (spring)
          warm: Math.random() < 0.08   // a few stars are slightly golden
        });
      }
    });
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (!running) drawFrame(performance.now(), true);
  }

  function heroCoversScreen() {
    if (!hero) return false;
    var r = hero.getBoundingClientRect();
    return r.top <= 0 && r.bottom >= H;
  }

  function drawFrame(now, still) {
    ctx.clearRect(0, 0, W, H);
    var t = now / 1000;
    var scroll = window.pageYOffset;
    var usePointer = !still && pointer.active && now - pointer.last < 4000;
    var near = [];

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var y = still ? s.y : ((s.y - scroll * s.d) % H + H) % H;
      var x = s.x;

      if (!still) {
        // spring towards the pointer-push target
        var tx = 0, ty = 0;
        if (usePointer) {
          var dx = x - pointer.x, dy = y - pointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < R && dist > 0.01) {
            var f = Math.pow(1 - dist / R, 2) * (14 + 30 * s.d);
            tx = dx / dist * f;
            ty = dy / dist * f;
          }
        }
        s.ox += (tx - s.ox) * 0.08;
        s.oy += (ty - s.oy) * 0.08;
        x += s.ox;
        y += s.oy;
      }

      var alpha = s.a * (still ? 1 : 0.72 + 0.28 * Math.sin(t * s.tw + s.ph));
      if (usePointer) {
        var ddx = x - pointer.x, ddy = y - pointer.y;
        var d2 = ddx * ddx + ddy * ddy;
        if (d2 < R * R) {
          alpha = Math.min(1, alpha + 0.35 * (1 - Math.sqrt(d2) / R));
          if (near.length < 46) near.push({ x: x, y: y, k: 1 - Math.sqrt(d2) / R });
        }
      }

      ctx.fillStyle = s.warm ? 'rgba(255,214,140,' + alpha.toFixed(3) + ')' : 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
      if (s.r < 1.05) {
        ctx.fillRect(x - s.r, y - s.r, s.r * 2, s.r * 2);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // living constellation: link stars that are close to each other near the pointer
    if (near.length > 1) {
      ctx.lineWidth = 0.7;
      for (var a = 0; a < near.length; a++) {
        for (var b = a + 1; b < near.length; b++) {
          var lx = near[a].x - near[b].x, ly = near[a].y - near[b].y;
          var ld = Math.sqrt(lx * lx + ly * ly);
          if (ld < LINK) {
            var la = (1 - ld / LINK) * Math.min(near[a].k, near[b].k) * 0.7;
            ctx.strokeStyle = 'rgba(255,200,90,' + la.toFixed(3) + ')';
            ctx.beginPath();
            ctx.moveTo(near[a].x, near[a].y);
            ctx.lineTo(near[b].x, near[b].y);
            ctx.stroke();
          }
        }
      }
    }

    // occasional shooting star
    if (!still) {
      if (!shooting && now > nextShoot) {
        shooting = { x: rand(W * 0.1, W * 0.9), y: rand(0, H * 0.45), vx: rand(-9, -6), vy: rand(2.5, 4), life: 0 };
        nextShoot = now + rand(9000, 17000);
      }
      if (shooting) {
        var sh = shooting;
        sh.life += 1;
        sh.x += sh.vx;
        sh.y += sh.vy;
        var tail = 16;
        var grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * tail, sh.y - sh.vy * tail);
        var fade = sh.life < 10 ? sh.life / 10 : Math.max(0, 1 - (sh.life - 10) / 40);
        grad.addColorStop(0, 'rgba(255,255,255,' + (0.9 * fade).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * tail, sh.y - sh.vy * tail);
        ctx.stroke();
        if (sh.life > 50 || sh.x < -50 || sh.y > H + 50) shooting = null;
      }
    }
  }

  function loop(now) {
    if (!running) return;
    if (!heroCoversScreen()) drawFrame(now, false);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMQ.matches || document.hidden) return;
    running = true;
    nextShoot = performance.now() + 5000;
    rafId = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  window.addEventListener('pointermove', function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.last = performance.now();
  }, { passive: true });
  document.addEventListener('pointerleave', function () { pointer.active = false; });
  window.addEventListener('blur', function () { pointer.active = false; });

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  if (reduceMQ.addEventListener) {
    reduceMQ.addEventListener('change', function (e) {
      if (e.matches) { stop(); drawFrame(performance.now(), true); } else start();
    });
  }
  resize();
  start();
})();
