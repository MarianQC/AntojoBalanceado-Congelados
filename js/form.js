/* =====================================================
   form.js  ->  validación del formulario de contacto (solo Front-End)
   Solo Front-End: al validar muestra la confirmación «Solicitud enviada».
   ===================================================== */
(function () {
  'use strict';

  var form = document.getElementById('form-contacto');
  if (!form) return;

  var success = document.getElementById('form-exito');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* Reglas por campo: devuelven un mensaje de error o '' si es válido */
  var rules = {
    nombre: function (v) {
      if (!v.trim()) return 'Escribe tu nombre.';
      if (v.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
      return '';
    },
    correo: function (v) {
      if (!v.trim()) return 'Escribe tu correo electrónico.';
      if (!EMAIL_RE.test(v.trim())) return 'El correo no tiene un formato válido. Ejemplo: nombre@correo.com';
      return '';
    },
    tipo: function (v) { return v ? '' : 'Selecciona el tipo de consulta.'; },
    producto: function (v) { return v ? '' : 'Selecciona un producto de interés.'; },
    mensaje: function (v) {
      if (!v.trim()) return 'Escribe tu mensaje.';
      if (v.trim().length < 10) return 'Cuéntanos un poco más (mínimo 10 caracteres).';
      return '';
    }
  };

  function validateField(name) {
    var input = form.elements[name];
    var wrap = input.closest('.field');
    var msg = rules[name](input.value);
    wrap.classList.toggle('has-error', !!msg);
    wrap.classList.toggle('is-valid', !msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    document.getElementById('error-' + name).textContent = msg;
    return !msg;
  }

  /* Validación en vivo: al salir del campo y al corregir un error */
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { validateField(name); });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('has-error')) validateField(name);
      success.hidden = true;
    });
    input.addEventListener('change', function () { validateField(name); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
    });

    if (firstInvalid) {
      success.hidden = true;
      firstInvalid.focus();
      return;
    }

    /* Datos válidos: se muestra la confirmación y se limpia el formulario */
    success.hidden = false;
    form.reset();
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      input.closest('.field').classList.remove('is-valid', 'has-error');
      input.removeAttribute('aria-invalid');
    });
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
