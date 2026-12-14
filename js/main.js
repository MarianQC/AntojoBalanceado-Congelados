/* =====================================================
   main.js  ->  navegación, encabezado, FAQ y botones de producto
   ===================================================== */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principal');

  /* ---------- Menú móvil ---------- */
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  // Cierra el menú al elegir un enlace o al pulsar Escape
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  /* ---------- Encabezado: cambia al hacer scroll ---------- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Enlace activo según la sección visible ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('li a'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) spy.observe(target);
    });
  }

  /* ---------- Preguntas frecuentes (acordeón) ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      // Solo una respuesta abierta a la vez
      document.querySelectorAll('.faq-q').forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        document.getElementById(other.getAttribute('aria-controls')).classList.remove('is-open');
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        document.getElementById(btn.getAttribute('aria-controls')).classList.add('is-open');
      }
    });
  });

  /* ---------- Detalle de producto (ventana modal) ---------- */
  var modal = document.getElementById('modal-producto');
  var modalCard = modal.querySelector('.modal-card');
  var lastFocus = null;
  var productSelect = document.getElementById('producto');
  var typeSelect = document.getElementById('tipo');
  var currentProduct = '';
  var PENDING = 'Información por confirmar';

  function fillList(id, items, emptyText) {
    var ul = document.getElementById(id);
    ul.innerHTML = '';
    var list = (items && items.length) ? items : [emptyText];
    list.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
  }

  function openModal(name, trigger) {
    var d = (window.AB_DETAIL || {})[name];
    if (!d) return;
    currentProduct = name;
    lastFocus = trigger || document.activeElement;
    var img = document.getElementById('modal-img');
    img.src = d.img; img.alt = d.alt;
    document.getElementById('modal-titulo').textContent = name;
    document.getElementById('modal-desc').textContent = d.desc;
    document.getElementById('modal-kcal').textContent = d.kcal ? d.kcal + ' kcal' : PENDING;
    var pw = document.getElementById('modal-protein-wrap');
    pw.hidden = !d.protein;
    document.getElementById('modal-portion').textContent = 'calorías estimadas ' + (d.portion || 'por porción');
    document.getElementById('modal-protein').textContent = d.protein ? d.protein + ' g' : '';
    var tags = document.getElementById('modal-tags'); tags.innerHTML = '';
    (d.tags || []).forEach(function (t) { var s = document.createElement('span'); s.textContent = t; tags.appendChild(s); });
    fillList('modal-ingredients', d.ingredients, PENDING);
    // alérgenos: null = sin datos; [] = ninguno declarado
    if (d.allergens === null) fillList('modal-allergens', null, PENDING);
    else fillList('modal-allergens', d.allergens, 'No declarados');
    modal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(function () { modal.classList.add('is-open'); modalCard.focus(); });
  }
  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(function () { modal.hidden = true; if (lastFocus) lastFocus.focus(); }, 300);
  }
  document.querySelectorAll('[data-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(btn.getAttribute('data-detail'), btn); });
  });
  modal.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { // mantiene el foco dentro de la ventana
      var f = modal.querySelectorAll('button, a[href]');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* "Consultar este producto": cierra la ventana y lleva al formulario con el producto elegido */
  document.getElementById('modal-consult').addEventListener('click', function () {
    productSelect.value = currentProduct;
    if (!typeSelect.value) typeSelect.value = 'Consulta sobre un producto';
    lastFocus = null;
    closeModal();
    setTimeout(function () {
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { document.getElementById('nombre').focus({ preventScroll: true }); }, 700);
    }, 320);
  });

  /* ---------- Botón volver arriba ---------- */
  var toTop = document.querySelector('.to-top');
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 700); }, { passive: true });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();
