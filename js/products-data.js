/* =====================================================
   products-data.js  ->  datos del detalle de cada producto
   Fuente: catálogo del proyecto original (assets/js/menu.js).
   Las calorías son ESTIMADAS. Campo portion: texto de la porción (por defecto «por porción»).
   Para editar un dato, cambia el valor correspondiente.
   ===================================================== */
window.AB_DETAIL = {
  'Pizza Margarita': {
    img: 'assets/images/pizza-margarita-caja.jpg',
    alt: 'Caja de Pizza Margarita congelada de Antojo Balanceado',
    desc: 'Pizza Margarita congelada de estilo clásico: el sabor de siempre para disfrutar en casa.',
    kcal: 520, protein: 24,
    tags: ['Vegetariana'],
    ingredients: ['Masa de avena', 'Tomate natural', 'Mozzarella', 'Albahaca'],
    allergens: ['Gluten', 'Lácteos']
  },
  'Pizza de pollo': {
    img: 'assets/images/pizza-pollo-caja.jpg',
    alt: 'Caja de Pizza de pollo y pesto congelada de Antojo Balanceado',
    desc: 'Pizza de pollo congelada: una combinación de sabor y practicidad para compartir.',
    kcal: 590, protein: 34,
    tags: ['Alta en proteína'],
    ingredients: ['Masa de avena', 'Pollo', 'Pesto', 'Mozzarella', 'Tomate', 'Espinaca'],
    allergens: ['Gluten', 'Lácteos']
  },
  'Pop corn de coliflor': {
    img: 'assets/images/popcorn-coliflor-bolsa.jpg',
    alt: 'Empaque de popcorn de coliflor congelado de Antojo Balanceado',
    desc: 'Una alternativa diferente para disfrutar como snack o acompañamiento.',
    kcal: 150, protein: null, portion: 'por porción de 100 g',
    tags: ['Vegano', 'Sin gluten'],
    ingredients: ['Coliflor', 'Harina de garbanzo', 'Paprika', 'Especias'],
    allergens: ['Legumbres (garbanzo)']
  },
  'Hamburguesa de lentejas': {
    img: 'assets/images/hamburguesa-lentejas-bolsa.jpg',
    alt: 'Empaque de hamburguesa de lentejas congelada de Antojo Balanceado',
    desc: 'Una opción de comida vegetal elaborada a base de lentejas, para variar tus comidas.',
    kcal: 430, protein: 18,
    tags: ['Vegana'],
    ingredients: ['Lentejas', 'Zanahoria', 'Avena', 'Especias'],
    allergens: ['Gluten']
  },
  'Hamburguesa de soya': {
    img: 'assets/images/hamburguesa-soya-bolsa.jpg',
    alt: 'Empaque de hamburguesa de soya congelada de Antojo Balanceado',
    desc: 'Una alternativa vegetal práctica, elaborada a base de soya, para tus preparaciones.',
    kcal: 180, protein: null, portion: 'por porción de 100 g',
    tags: ['Opción vegetal'],
    ingredients: ['Soya', 'Avena', 'Especias'],
    allergens: ['Soya']
  },
  'Fritada': {
    img: 'assets/images/fritada-bandeja.jpg',
    alt: 'Bandeja de fritada congelada de Antojo Balanceado',
    desc: 'Una preparación inspirada en el sabor tradicional ecuatoriano, lista para disfrutar.',
    kcal: 300, protein: null, portion: 'por porción de 100 g',
    tags: ['Criollo ligero'],
    ingredients: ['Cerdo', 'Especias'],
    allergens: []
  }
};
