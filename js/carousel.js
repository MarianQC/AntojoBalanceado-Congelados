/* =====================================================
   carousel.js  ->  carrusel del banner principal
   Automático, con flechas, indicadores, teclado, deslizamiento táctil,
   botón de pausa y respeto a prefers-reduced-motion.
   ===================================================== */
(function () {
  'use strict';

  var root = document.getElementById('carrusel-hero');
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll('.carousel-slide'));
  var dotsBox = root.querySelector('.carousel-dots');
  var prevBtn = root.querySelector('.carousel-prev');
  var nextBtn = root.querySelector('.carousel-next');
  var pauseBtn = root.querySelector('.carousel-pause');
  var track = root.querySelector('.carousel-track');
  var INTERVAL = 6000;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var current = 0;
  var timer = null;
  var userPaused = reduceMotion; // con movimiento reducido no arranca solo

  /* Crea los indicadores de posición */
  var dots = slides.map(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'carousel-dot';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Ir a la diapositiva ' + (i + 1));
    b.addEventListener('click', function () { goTo(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === current;
      slide.classList.toggle('is-active', active);
      slide.classList.toggle('is-before', i < current); // las anteriores salen hacia la izquierda
      slide.setAttribute('aria-hidden', String(!active));
      // Solo los elementos de la diapositiva visible son enfocables
      slide.querySelectorAll('a').forEach(function (a) { a.tabIndex = active ? 0 : -1; });
      // Carga la imagen siguiente por adelantado
      var img = slide.querySelector('img');
      if (active && img) img.loading = 'eager';
    });
    dots.forEach(function (d, i) { d.setAttribute('aria-selected', String(i === current)); d.tabIndex = i === current ? 0 : -1; });
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function start() {
    stop();
    if (!userPaused) timer = setInterval(next, INTERVAL);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { start(); }

  function setPaused(paused) {
    userPaused = paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Reanudar carrusel' : 'Pausar carrusel');
    track.setAttribute('aria-live', paused ? 'polite' : 'off');
    paused ? stop() : start();
  }

  prevBtn.addEventListener('click', function () { prev(); restart(); });
  nextBtn.addEventListener('click', function () { next(); restart(); });
  pauseBtn.addEventListener('click', function () { setPaused(!userPaused); });

  /* Pausa temporal al pasar el cursor o al enfocar con teclado */
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);

  /* Teclado: flechas izquierda y derecha */
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { prev(); restart(); }
    if (e.key === 'ArrowRight') { next(); restart(); }
  });

  /* Deslizamiento táctil */
  var startX = null;
  root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); restart(); }
    startX = null;
  }, { passive: true });

  /* No avanzar si la pestaña está oculta */
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

  if (userPaused) {
    pauseBtn.setAttribute('aria-pressed', 'true');
    pauseBtn.setAttribute('aria-label', 'Reanudar carrusel');
  }
  goTo(0);
  start();
})();
