# Antojo Balanceado | Landing page de la línea de congelados

Landing page de una sola página (HTML5, CSS3 y JavaScript), sin base de datos ni back-end.

## Cómo abrirla
1. Descomprime el ZIP.
2. Haz doble clic en `index.html` (se abre en cualquier navegador moderno).
3. Para ver las tipografías Poppins y Roboto necesitas conexión a internet (se cargan desde Google Fonts). Sin conexión se muestran tipografías de respaldo.

## Estructura
- `index.html`: contenido, SEO y sprite de iconos SVG.
- `css/styles.css`: diseño, paleta y animaciones. `css/responsive.css`: adaptación a tablet y móvil.
- `js/main.js`: menú móvil, encabezado, preguntas frecuentes y botones de producto.
- `js/carousel.js`: carrusel del banner (automático, flechas, indicadores, pausa, táctil).
- `js/animations.js`: entrada del hero, aparición al scroll, contadores, nieve, ripple, inclinación 3D y parallax.
- `js/products-data.js`: ingredientes, alérgenos y calorías de cada producto (ventana de detalle).
- `assets/stores/`: logotipos de supermercados.
- `js/form.js`: validación del formulario y preparación del mensaje.
- `assets/logo-original.png`: logotipo original, sin modificar.
- `assets/images/`: fotografías optimizadas.

## Qué probar
- Menú y botones (se desplazan a cada sección). En móvil, el menú hamburguesa.
- Carrusel: flechas, puntos, pausa, teclado y deslizamiento táctil.
- «Consultar producto»: lleva al formulario con el producto ya seleccionado.
- Formulario: envíalo vacío (errores), con un correo mal escrito, y luego completo.
- Preguntas frecuentes: se despliegan de una en una.

## Notas
- El formulario NO envía nada a un servidor. Al validar, ofrece enviar el mensaje ya preparado por WhatsApp o por correo.
- El número +593 99 000 0000 es de ejemplo (según el dossier); reemplázalo por el oficial en `index.html` y `js/form.js`.
- Los enlaces de supermercados apuntan a los sitios principales de cada cadena; verifica que sean los correctos.
- Calorías de soya, popcorn de coliflor y fritada: estimadas por 100 g (editables en `js/products-data.js`); validar con la etiqueta real.
