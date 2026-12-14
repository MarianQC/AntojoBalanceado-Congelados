/* =====================================================
   animations.js  ->  efectos de movimiento de la página
   - Aparición progresiva al hacer scroll (escalonada)
   - Entrada del banner principal
   - Barra de progreso de lectura
   - Copos de nieve cayendo en el hero
   - Contadores animados
   - Efecto ripple en botones
   - Inclinación 3D en tarjetas (solo escritorio con mouse)
   - Parallax suave en fotografías
   Todo se desactiva con prefers-reduced-motion.
   ===================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  var heroIn = document.querySelectorAll('.hero-in, .hero-in-visual');
  var counters = document.querySelectorAll('[data-count]');

  /* ---------- Sin movimiento: todo visible y estático ---------- */
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    heroIn.forEach(function (el) { el.classList.add('is-in'); });
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
    return;
  }

  /* ---------- Entrada del hero (escalonada) ---------- */
  heroIn.forEach(function (el, i) {
    el.style.setProperty('--delay', (0.1 + i * 0.12) + 's');
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
  });

  /* ---------- Aparición al hacer scroll ---------- */
  var groups = new Map();
  items.forEach(function (el) {
    var parent = el.parentElement;
    var n = groups.get(parent) || 0;
    el.style.setProperty('--delay', Math.min(n, 6) * 0.09 + 's');
    groups.set(parent, n + 1);
  });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { observer.observe(el); });

  /* ---------- Contadores animados ---------- */
  function runCount(el) {
    var end = Number(el.getAttribute('data-count')) || 0;
    var t0 = performance.now(), dur = 1300;
    function tick(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); countObs.unobserve(en.target); } });
  }, { threshold: 0.6 });
  counters.forEach(function (c) { countObs.observe(c); });

  /* ---------- Barra de progreso de lectura ---------- */
  var bar = document.querySelector('.scroll-progress');
  var ticking = false;
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  updateProgress();

  /* ---------- Copos de nieve en el hero (ligeros, con CSS) ---------- */
  var snow = document.querySelector('.snow');
  if (snow) {
    var count = window.innerWidth < 700 ? 8 : 16;
    for (var i = 0; i < count; i++) {
      var f = document.createElement('i');
      f.style.left = (Math.random() * 100).toFixed(1) + '%';
      f.style.setProperty('--size', (6 + Math.random() * 10).toFixed(0) + 'px');
      f.style.animationDuration = (9 + Math.random() * 9).toFixed(1) + 's';
      f.style.animationDelay = (-Math.random() * 14).toFixed(1) + 's';
      snow.appendChild(f);
    }
  }

  /* ---------- Ripple en botones ---------- */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.btn');
    if (!b) return;
    var r = b.getBoundingClientRect();
    var size = Math.max(r.width, r.height) * 2;
    var s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - r.left - size / 2) + 'px;top:' + (e.clientY - r.top - size / 2) + 'px';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 600);
  });

  /* ---------- Inclinación 3D en tarjetas (solo mouse) ---------- */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(800px) rotateX(' + (-py * 6).toFixed(2) + 'deg) rotateY(' + (px * 7).toFixed(2) + 'deg) translateY(-8px)';
        card.style.transition = 'transform .1s linear, box-shadow .4s';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
        card.style.transition = '';
      });
    });
  }

  /* ---------- Parallax suave (solo escritorio) ---------- */
  var parallax = document.querySelectorAll('[data-parallax]');
  if (parallax.length && window.matchMedia('(min-width: 921px)').matches) {
    var pt = false;
    function update() {
      parallax.forEach(function (img) {
        var r = img.getBoundingClientRect();
        var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.04;
        img.style.transform = 'translateY(' + offset.toFixed(1) + 'px) scale(1.08)';
      });
      pt = false;
    }
    window.addEventListener('scroll', function () { if (!pt) { requestAnimationFrame(update); pt = true; } }, { passive: true });
    update();
  }
})();
