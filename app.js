// app.js — lógica completa para The Boss (con imágenes locales)

// ---------- Config ----------
const BUSINESS_PHONE = '573002099307'; // <- reemplaza por el número real (sin '+')
const DELIVERY_FEE = 0; // tarifa por defecto de domicilio

// ---------- Datos de ejemplo ----------
// ---------- Datos de ejemplo ----------
const products = [
  { 
    id: 'b1',
    category: 'Sandwiches',
    title: 'Pan de Bono Pollo Champinon',
    price: 26000,
    desc: 'Sandwich de waffle-pandebono de pollo desmechado con champinon, tocineta crocante, jamon ahumado, acompanado de quesito, tomate, lechuga y salsa de la casa.',
    image: 'images/Sandwichcombinado.png',
    ingredients: ['Waffle-pandebono', 'Pollo desmechado', 'Champinon', 'Tocineta crocante', 'Jamon ahumado', 'Quesito', 'Tomate', 'Lechuga', 'Salsa de la casa'],
    extras: [
      { name:'Tocineta',price:6000 },
      { name:'Maiz',price:4000 },
      { name:'Salchicha',price:6000 },
      { name:'Pollo Desmechado',price:7000 },
      { name:'Queso Mozzarella',price:5000 },
      { name:'Carne Desmechada con Ahogao',price:12000 },
      { name:'Champinones',price:6000 }
    ]
  },

  { 
    id: 'b2',
    category: 'Sandwiches',
    title: 'Pan de Bono Criollo',
    price: 26000,
    desc: 'Sandwich de waffle-pandebono de carne desmechada con maiz tierno, tocineta crocante, jamon ahumado, acompanado de quesito, tomate fresco, lechuga y salsa de la casa.',
    image: 'images/SandwichMixto.png',
    ingredients: ['Waffle-pandebono', 'Carne desmechada', 'Maiz tierno', 'Tocineta crocante', 'Jamon ahumado', 'Quesito', 'Tomate fresco', 'Lechuga', 'Salsa de la casa'],
    extras: [
      { name:'Tocineta',price:6000 },
      { name:'Maiz',price:4000 },
      { name:'Salchicha',price:6000 },
      { name:'Pollo Desmechado',price:7000 },
      { name:'Queso Mozzarella',price:5000 },
      { name:'Carne Desmechada con Ahogao',price:12000 },
      { name:'Champinones',price:6000 }
    ]
  },

  // === CACEROLAS ===
{ 
  id: 'ca1',
  category: 'cacerolas',
  title: 'Calentao',
  price: 24000,
  desc: 'Huevo frito en el termino de tu preferencia sobre calentao de arroz con costra, frijol cabecita negra, carne desmechada, hogao criollo y maiz tierno, acompanado de arepa amarilla y suero de la casa.',
  image: 'images/calentao.png',
  ingredients: ['Huevo frito', 'Calentao de arroz con costra', 'Frijol cabecita negra', 'Carne desmechada', 'Hogao criollo', 'Maiz tierno', 'Arepa amarilla', 'Suero de la casa'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'ca2',
  category: 'cacerolas',
  title: 'Española',
  price: 24000,
  desc: 'A base de salsa napolitana, dos huevos fritos en el termino de tu preferencia sobre cubos de papa criolla confitada, rodeado de jamon serrano curado, queso mozzarella y reduccion de balsamico.',
  image: 'images/española.png',
  ingredients: ['Salsa napolitana', '2 huevos fritos', 'Papa criolla confitada', 'Jamon serrano curado', 'Queso mozzarella', 'Reduccion de balsamico'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'ca3',
  category: 'cacerolas',
  title: 'Napolitana',
  price: 19000,
  desc: 'Tres huevos cocinados sobre nuestra salsa napolitana, coronados con mixtura de queso mozzarella y parmesano al gratin.',
  image: 'images/napolitana.png',
  ingredients: ['3 huevos cocinados', 'Salsa napolitana', 'Queso mozzarella', 'Queso parmesano al gratin'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'ca4',
  category: 'cacerolas',
  title: 'De Pollo',
  price: 20000,
  desc: 'Suave pollo desmechado en salsa blanca rodeado de champinones y tocineta crocante, coronado con dos huevos fritos en el termino de tu preferencia.',
  image: 'images/cacerolaDepollo.png',
  ingredients: ['Pollo desmechado en salsa blanca', 'Champinones', 'Tocineta crocante', '2 huevos fritos'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'ca5',
  category: 'cacerolas',
  title: 'Criolla',
  price: 20000,
  desc: 'Carne desmechada con hogao, maiz dulce, coronado con dos huevos fritos en el termino de tu preferencia.',
  image: 'images/criolla.png',
  ingredients: ['Carne desmechada con hogao', 'Maiz dulce', '2 huevos fritos'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
// === Especiales ===
{ 
  id: 'es1',
  category: 'especiales',
  title: 'Benedictinos',
  price: 22000,
  desc: 'Base de waffle de pandebono con guacamole, jamón serrano curado, dos huevos pochados bañados en salsa holandesa y cebollín chino.',
  image: 'images/logo.png',
  ingredients: ['Waffle de pandebono', 'Guacamole', 'Jamon serrano curado', 'Huevos pochados', 'Salsa holandesa', 'Cebollin chino'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es2',
  category: 'especiales',
  title: 'Huevos al Gusto',
  price: 15000,
  desc: 'Tres huevos en el tipo de preparación que prefieras, acompañados de pan o arepa (fritos, revueltos, rancheros o en tortilla).',
  image: 'images/logo.png',
  ingredients: ['Huevos', 'Pan o arepa'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es3',
  category: 'especiales',
  title: 'Waffle Dulce',
  price: 22000,
  desc: 'Waffle dulce acompañado con helado, chantilly y fresas.',
  image: 'images/logo.png',
  ingredients: ['Waffle dulce', 'Helado', 'Chantilly', 'Fresas'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es4',
  category: 'especiales',
  title: 'Wafflebonos',
  price: 16000,
  desc: '4 wafflebons con topping dulce a tu elección.',
  image: 'images/logo.png',
  ingredients: ['Wafflebons', 'Topping dulce'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es5',
  category: 'especiales',
  title: 'Hotcakes',
  price: 26000,
  desc: 'Deliciosos hotcakes cubiertos con mantequilla, syrup y fresa, acompañados de huevos al gusto, tocineta y salchichas.',
  image: 'images/logo.png',
  ingredients: ['Hotcakes', 'Mantequilla', 'Syrup', 'Fresa', 'Huevos al gusto', 'Tocineta', 'Salchichas'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es6',
  category: 'especiales',
  title: 'Americano',
  price: 22000,
  desc: 'Waffles con topping dulce, huevos al gusto, tocineta y rodajas de jamón y queso, acompañados con mini porción de fruta.',
  image: 'images/logo.png',
  ingredients: ['Waffles', 'Topping dulce', 'Huevos al gusto', 'Tocineta', 'Jamon', 'Queso', 'Fruta'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'es7',
  category: 'especiales',
  title: 'Caldo de Costilla',
  price: 22000,
  desc: 'Caldo de costilla asada, hogao criollo y mix de papas con cilantro, acompañado de arepa amarilla.',
  image: 'images/logo.png',
  ingredients: ['Costilla', 'Hogao criollo', 'Mix de papas', 'Cilantro', 'Arepa amarilla'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
// === OMELLETE ===
{ 
  id: 'om1',
  category: 'omellete',
  title: 'Cheese Bacon',
  price: 20000,
  desc: 'Omelette relleno de jamón y queso, coronado con virutas de tocineta crocante.',
  image: 'images/logo.png',
  ingredients: ['Jamon', 'Queso', 'Tocineta crocante'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'om2',
  category: 'omellete',
  title: 'Criollo',
  price: 21000,
  desc: 'Carne desmechada con hogao y maíz, coronada con guacamole, cubierta por una suave tortilla de huevo y acompañada de pan fresco.',
  image: 'images/logo.png',
  ingredients: ['Carne desmechada', 'Hogao', 'Maiz', 'Guacamole', 'Tortilla de huevo', 'Pan fresco'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'om3',
  category: 'omellete',
  title: 'Pollo con Champiñones',
  price: 20000,
  desc: 'Pollo en salsa blanca con champiñones salteados, cubierto por una suave tortilla de huevo y acompañado de pan fresco.',
  image: 'images/logo.png',
  ingredients: ['Pollo en salsa blanca', 'Champinones salteados', 'Tortilla de huevo', 'Pan fresco'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
{ 
  id: 'om4',
  category: 'omellete',
  title: 'Griego',
  price: 20000,
  desc: 'Tortilla de huevo rellena de cremoso de quesos y cebollín chino, acompañada de jamón serrano y bañada sutilmente en vinagre balsámico, con pan fresco.',
  image: 'images/logo.png',
  ingredients: ['Tortilla de huevo', 'Cremoso de quesos', 'Cebollin chino', 'Jamon serrano', 'Vinagre balsamico', 'Pan fresco'],
  extras: [
    { name:'Tocineta',price:6000 },
    { name:'Maiz',price:4000 },
    { name:'Salchicha',price:6000 },
    { name:'Pollo Desmechado',price:7000 },
    { name:'Queso Mozzarella',price:5000 },
    { name:'Carne Desmechada con Ahogao',price:12000 },
    { name:'Champinones',price:6000 }
  ]
},
// === DE CAFÉ ===
{ 
  id: 'cf1',
  category: 'De cafe',
  title: 'Milo Caliente',
  price: 8000,
  desc: 'Bebida caliente de Milo.',
  image: 'images/logo.png',
  ingredients: ['Milo'],
  extras: []
},
{ 
  id: 'cf2',
  category: 'De cafe',
  title: 'Milo Frío',
  price: 8000,
  desc: 'Bebida fría de Milo.',
  image: 'images/logo.png',
  ingredients: ['Milo'],
  extras: []
},
{ 
  id: 'cf3',
  category: 'De cafe',
  title: 'Café americano',
  price: 6000,
  desc: 'Café americano tradicional.',
  image: 'images/logo.png',
  sizes: [
    { id: 'cf3-n', label: 'Normal', price: 6000, image: 'images/logo.png' },
    { id: 'cf3-g', label: 'Grande', price: 7000, image: 'images/logo.png' }
  ],
  ingredients: ['Cafe'],
  extras: []
},
{ 
  id: 'cf4',
  category: 'De cafe',
  title: 'Café latte',
  price: 8000,
  desc: 'Café con leche cremoso.',
  image: 'images/logo.png',
  ingredients: ['Cafe', 'Leche'],
  extras: []
},
{ 
  id: 'cf5',
  category: 'De cafe',
  title: 'Capuchino',
  price: 8000,
  desc: 'Café espumoso con leche.',
  image: 'images/logo.png',
  ingredients: ['Cafe', 'Leche', 'Espuma'],
  extras: []
},
{ 
  id: 'cf6',
  category: 'De cafe',
  title: 'Capuchino vainilla',
  price: 10000,
  desc: 'Capuchino con sabor a vainilla.',
  image: 'images/logo.png',
  ingredients: ['Cafe', 'Leche', 'Vainilla'],
  extras: []
},
{ 
  id: 'cf7',
  category: 'De cafe',
  title: 'Expresso Affogato',
  price: 10000,
  desc: 'Expresso servido sobre helado.',
  image: 'images/logo.png',
  ingredients: ['Cafe expresso', 'Helado'],
  extras: []
},
{ 
  id: 'cf8',
  category: 'De cafe',
  title: 'Capuchino Vienes',
  price: 11000,
  desc: 'Capuchino estilo vienés.',
  image: 'images/logo.png',
  ingredients: ['Cafe', 'Leche', 'Crema'],
  extras: []
},
{ 
  id: 'cf9',
  category: 'De cafe',
  title: 'Expresso Vienes',
  price: 8000,
  desc: 'Expresso estilo vienés.',
  image: 'images/logo.png',
  ingredients: ['Cafe expresso', 'Crema'],
  extras: []
},
{ 
  id: 'cf10',
  category: 'De cafe',
  title: 'Expresso Macchiato',
  price: 6000,
  desc: 'Expresso con un toque de leche.',
  image: 'images/logo.png',
  ingredients: ['Cafe expresso', 'Leche'],
  extras: []
},
{ 
  id: 'cf11',
  category: 'De cafe',
  title: 'Chocolate',
  price: 8000,
  desc: 'Bebida caliente de chocolate.',
  image: 'images/logo.png',
  ingredients: ['Chocolate', 'Leche'],
  extras: []
},
{ 
  id: 'cf12',
  category: 'De cafe',
  title: 'Mocacino',
  price: 10000,
  desc: 'Café con chocolate y leche.',
  image: 'images/logo.png',
  ingredients: ['Cafe', 'Chocolate', 'Leche'],
  extras: []
},
{ 
  id: 'cf13',
  category: 'De cafe',
  title: 'Té Chai',
  price: 9000,
  desc: 'Infusión especiada de té chai.',
  image: 'images/logo.png',
  ingredients: ['Te chai'],
  extras: []
},

// === TORTAS PREMIUM ===
{ 
  id: 'tp1',
  category: 'Tortas Premium',
  title: 'Chocolate',
  price: 15000,
  desc: 'Doble relleno de arequipe, cubierta de chocolate.',
  image: 'images/logo.png',
  ingredients: ['Arequipe', 'Chocolate'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp2',
  category: 'Tortas Premium',
  title: 'Naranja Amapola',
  price: 14000,
  desc: 'Con relleno y cobertura de queso crema.',
  image: 'images/logo.png',
  ingredients: ['Naranja', 'Amapola', 'Queso crema'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp3',
  category: 'Tortas Premium',
  title: 'Tres leches',
  price: 13000,
  desc: 'Torta blanca bañada en tres leches con suave lluvia de milo.',
  image: 'images/logo.png',
  ingredients: ['Tres leches', 'Milo'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp4',
  category: 'Tortas Premium',
  title: 'Tres leches Baileys',
  price: 15000,
  desc: 'Torta blanca bañada en tres leches con licor Baileys.',
  image: 'images/logo.png',
  ingredients: ['Tres leches', 'Baileys'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp5',
  category: 'Tortas Premium',
  title: 'Red Velvet',
  price: 15000,
  desc: 'Con relleno y cobertura de crema de queso.',
  image: 'images/logo.png',
  ingredients: ['Red velvet', 'Crema de queso'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp6',
  category: 'Tortas Premium',
  title: 'Selva Negra',
  price: 15000,
  desc: 'Torta de chocolate rellena de chantilly y cereza.',
  image: 'images/logo.png',
  ingredients: ['Chocolate', 'Chantilly', 'Cereza'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp7',
  category: 'Tortas Premium',
  title: 'Torta Sinfonía',
  price: 16000,
  desc: 'Torta de chocolate, red velvet y vainilla con relleno de arequipe y frosting de queso crema cubierta con chantilly.',
  image: 'images/logo.png',
  ingredients: ['Chocolate', 'Red velvet', 'Vainilla', 'Arequipe', 'Frosting de queso crema', 'Chantilly'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},

// === POSTRES PREMIUM ===
{ 
  id: 'tp8',
  category: 'Postres Premium',
  title: 'Cheesecake Maracuyá',
  price: 13000,
  desc: 'Postre a base de queso crema coronado con reducción de maracuyá.',
  image: 'images/logo.png',
  ingredients: ['Queso crema', 'Maracuyá'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp9',
  category: 'Postres Premium',
  title: 'Cheesecake Frutos Rojos',
  price: 13000,
  desc: 'Postre a base de queso crema coronado con reducción de frutos rojos.',
  image: 'images/logo.png',
  ingredients: ['Queso crema', 'Frutos rojos'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp10',
  category: 'Postres Premium',
  title: 'Cheesecake Bocadillo con Queso',
  price: 14000,
  desc: 'Postre a base de queso crema coronado con queso rallado y bocadillo.',
  image: 'images/logo.png',
  ingredients: ['Queso crema', 'Bocadillo', 'Queso rallado'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp11',
  category: 'Postres Premium',
  title: 'Cheesecake Oreo',
  price: 13000,
  desc: 'Postre a base de queso crema mezclado y decorado con galleta Oreo.',
  image: 'images/logo.png',
  ingredients: ['Queso crema', 'Oreo'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp12',
  category: 'Postres Premium',
  title: 'Cheesecake Arándanos',
  price: 14000,
  desc: 'Postre a base de queso crema coronado con reducción de arándanos.',
  image: 'images/logo.png',
  ingredients: ['Queso crema', 'Arándanos'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp13',
  category: 'Postres Premium',
  title: 'Choco Brownie con Helado',
  price: 14000,
  desc: 'Delicioso brownie de chocolate acompañado con una bola de helado.',
  image: 'images/logo.png',
  ingredients: ['Chocolate', 'Brownie', 'Helado'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp14',
  category: 'Postres Premium',
  title: 'Flan de Caramelo',
  price: 12000,
  desc: 'Postre a base de huevos, crema de leche y lecherita, coronado con salsa de caramelo.',
  image: 'images/logo.png',
  ingredients: ['Huevo', 'Crema de leche', 'Lecherita', 'Caramelo'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp15',
  category: 'Postres Premium',
  title: 'Fresas con Crema',
  price: 15000,
  desc: 'Fresas frescas acompañadas con deliciosa crema dulce.',
  image: 'images/logo.png',
  ingredients: ['Fresas', 'Crema'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'tp16',
  category: 'Postres Premium',
  title: 'Bolita de Helado',
  price: 7000,
  desc: 'Helado cremoso con chispitas de colores.',
  image: 'images/logo.png',
  ingredients: ['Helado', 'Chispitas'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},

// === WAFFLES ===
{ 
  id: 'wf1',
  category: 'waffles',
  title: 'Waffle x2',
  price: 11000,
  desc: 'Deliciosos waffles esponjosos (2 unidades) perfectos para acompañar con tus toppings favoritos.',
  image: 'images/logo.png',
  ingredients: ['Harina', 'Leche', 'Huevo'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'wf2',
  category: 'waffles',
  title: 'Waffle x4',
  price: 18000,
  desc: 'Porción de 4 waffles esponjosos, ideales para compartir o darte un gusto completo.',
  image: 'images/logo.png',
  ingredients: ['Harina', 'Leche', 'Huevo'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},

/// === GALLETAS ===
{ 
  id: 'gl1',
  category: 'galletas',
  title: 'Galletas Chips de Chocolate',
  price: 7000,
  desc: 'Deliciosas galletas con chips de chocolate, crujientes por fuera y suaves por dentro.',
  image: 'images/logo.png',
  ingredients: ['Harina', 'Chocolate', 'Mantequilla', 'Azúcar'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},
{ 
  id: 'gl2',
  category: 'galletas',
  title: 'Galletas Red Velvet',
  price: 7000,
  desc: 'Galletas suaves tipo red velvet con un toque dulce y delicioso.',
  image: 'images/logo.png',
  ingredients: ['Harina', 'Cacao', 'Red velvet', 'Mantequilla'],
  extras: [
    { name:'Chocolate',price:4000 },
    { name:'Arequipe',price:4000 },
    { name:'Leche condensada',price:4000 }
  ]
},

// === BEBIDAS ===
{ 
  id: 'be1',
  category: 'bebidas',
  title: 'Jugos Naturales',
  price: 10000,
  desc: 'Jugos naturales preparados al momento.',
  image: 'images/logo.png',
  sizes: [
    { id: 'be1-n', label: 'Agua', price: 10000, image: 'images/logo.png' },
    { id: 'be1-l', label: 'Leche', price: 11000, image: 'images/logo.png' },
    { id: 'be1-d', label: 'Leche Deslactosada', price: 12000, image: 'images/logo.png' }
  ],
  ingredients: ['Fruta natural', 'Agua o leche'],
  extras: [
    { name:'Michelada',price:3000 }
  ]
},
{ 
  id: 'be2',
  category: 'bebidas',
  title: 'Bretaña',
  price: 5000,
  desc: 'Bebida gaseosa Bretaña.',
  image: 'images/logo.png',
  ingredients: ['Soda'],
  extras: [
    { name:'Michelada',price:3000 }
  ]
},
{ 
  id: 'be3',
  category: 'bebidas',
  title: 'Hatsu',
  price: 6000,
  desc: 'Té frío Hatsu.',
  image: 'images/logo.png',
  ingredients: ['Te'],
  extras: [
    { name:'Michelada',price:3000 }
  ]
},
{ 
  id: 'be4',
  category: 'bebidas',
  title: 'Té Hatsu',
  price: 8000,
  desc: 'Té Hatsu en presentación especial.',
  image: 'images/logo.png',
  ingredients: ['Te'],
  extras: [
    { name:'Michelada',price:3000 }
  ]
},

// === FRAPPES ===
{ 
  id: 'fr1',
  category: 'frappes',
  title: 'Frappe de Café',
  price: 15000,
  desc: 'Bebida fría y cremosa a base de café, perfecta para refrescarte.',
  image: 'images/logo.png',
  ingredients: ['Café', 'Leche', 'Hielo']
},
{ 
  id: 'fr2',
  category: 'frappes',
  title: 'Frappe de Oreo',
  price: 15000,
  desc: 'Delicioso frappe mezclado con galleta Oreo.',
  image: 'images/logo.png',
  ingredients: ['Oreo', 'Leche', 'Hielo']
},
{ 
  id: 'fr3',
  category: 'frappes',
  title: 'Frappe de Arequipe',
  price: 15000,
  desc: 'Bebida cremosa con el sabor dulce del arequipe.',
  image: 'images/logo.png',
  ingredients: ['Arequipe', 'Leche', 'Hielo']
},
{ 
  id: 'fr4',
  category: 'frappes',
  title: 'Frappe de Chocolate',
  price: 15000,
  desc: 'Frappe intenso de chocolate, dulce y refrescante.',
  image: 'images/logo.png',
  ingredients: ['Chocolate', 'Leche', 'Hielo']
},
{ 
  id: 'fr5',
  category: 'frappes',
  title: 'Frappe de Baileys',
  price: 15000,
  desc: 'Frappe especial con toque de licor Baileys.',
  image: 'images/logo.png',
  ingredients: ['Baileys', 'Leche', 'Hielo']
},
// === SODAS ===
{ 
  id: 'sd1',
  category: 'sodas',
  title: 'Soda Frutos Rojos',
  price: 15000,
  desc: 'Bebida gasificada con sabor a frutos rojos, refrescante y dulce.',
  image: 'images/logo.png',
  ingredients: ['Frutos rojos', 'Soda']
},
{ 
  id: 'sd2',
  category: 'sodas',
  title: 'Soda Frutos Amarillos',
  price: 15000,
  desc: 'Bebida burbujeante con mezcla de frutos amarillos.',
  image: 'images/logo.png',
  ingredients: ['Frutos amarillos', 'Soda']
},

// === MALTEADAS ===
{ 
  id: 'ml1',
  category: 'malteadas',
  title: 'Malteada Frutos Rojos',
  price: 16000,
  desc: 'Malteada cremosa con sabor a frutos rojos.',
  image: 'images/logo.png',
  ingredients: ['Frutos rojos', 'Leche']
},
{ 
  id: 'ml2',
  category: 'malteadas',
  title: 'Malteada Maracuyá',
  price: 16000,
  desc: 'Malteada refrescante con toque ácido de maracuyá.',
  image: 'images/logo.png',
  ingredients: ['Maracuyá', 'Leche']
},
{ 
  id: 'ml3',
  category: 'malteadas',
  title: 'Malteada Oreo',
  price: 16000,
  desc: 'Malteada dulce con galleta Oreo.',
  image: 'images/logo.png',
  ingredients: ['Oreo', 'Leche']
},
{ 
  id: 'ml4',
  category: 'malteadas',
  title: 'Malteada Brownie',
  price: 16000,
  desc: 'Malteada con trozos de brownie y chocolate.',
  image: 'images/logo.png',
  ingredients: ['Brownie', 'Chocolate', 'Leche']
},
{ 
  id: 'ml5',
  category: 'malteadas',
  title: 'Malteada Red Velvet',
  price: 16000,
  desc: 'Malteada suave con sabor a red velvet.',
  image: 'images/logo.png',
  ingredients: ['Red velvet', 'Leche']
},
{ 
  id: 'ml6',
  category: 'malteadas',
  title: 'Malteada Nutella',
  price: 16000,
  desc: 'Malteada cremosa con sabor a Nutella.',
  image: 'images/logo.png',
  ingredients: ['Nutella', 'Leche']
},
{ 
  id: 'ml7',
  category: 'malteadas',
  title: 'Malteada Vainilla',
  price: 15000,
  desc: 'Clásica malteada de vainilla, suave y cremosa.',
  image: 'images/logo.png',
  ingredients: ['Vainilla', 'Leche']
},
{ 
  id: 'ml8',
  category: 'malteadas',
  title: 'Malteada de la Casa',
  price: 26000,
  desc: 'Malteada especial con combinación premium de sabores.',
  image: 'images/logo.png',
  ingredients: ['Mixto especial', 'Leche']
},

// === LIMONADAS ===
{ 
  id: 'lm1',
  category: 'limonadas',
  title: 'Limonada Tradicional',
  price: 10000,
  desc: 'Refrescante limonada clásica.',
  image: 'images/logo.png',
  ingredients: ['Limón', 'Agua', 'Azúcar']
},
{ 
  id: 'lm2',
  category: 'limonadas',
  title: 'Limonada Hierbabuena',
  price: 12000,
  desc: 'Limonada refrescante con toque de hierbabuena.',
  image: 'images/logo.png',
  ingredients: ['Limón', 'Hierbabuena']
},
{ 
  id: 'lm3',
  category: 'limonadas',
  title: 'Limonada Cherry',
  price: 12000,
  desc: 'Limonada con sabor a cereza.',
  image: 'images/logo.png',
  ingredients: ['Limón', 'Cereza']
},
{ 
  id: 'lm4',
  category: 'limonadas',
  title: 'Limonada Coco',
  price: 14000,
  desc: 'Limonada cremosa con toque de coco.',
  image: 'images/logo.png',
  ingredients: ['Limón', 'Coco']
}
];

const categories = [...new Set(products.map(p=>p.category))];

// ---------- Estado ----------
let cart = JSON.parse(localStorage.getItem('tb_cart') || '[]');
let activeCategory = 'Sandwiches';

// ---------- DOM refs ----------
const catalogEl = document.getElementById('catalog');
const categoriesEl = document.querySelector('.categories');
const navBtns = document.querySelectorAll('.nav-btn');
const cartCountEl = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsEl = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDeliveryEl = document.getElementById('cart-delivery');
const cartTotalEl = document.getElementById('cart-total');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const productModal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const addressLabel = document.getElementById('address-label');
const checkoutClose = document.getElementById('checkout-close');
const backToCartBtn = document.getElementById('back-to-cart');
const clearCartBtn = document.getElementById('clear-cart');
const searchInput = document.getElementById('search');

// ---------- Init ----------
function init(){
  resetClientForm(); // 👈 AQUI
  renderCategories();
  setActiveCategory(activeCategory);
  bindEvents();
  refreshCartUI();
}

function resetClientForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  // Reset visual
  form.reset();

  // Limpiar posibles datos guardados manualmente (por si luego implementas persistencia)
  form.querySelectorAll('input, textarea, select').forEach(el => {
    if (el.type === 'radio' || el.type === 'checkbox') {
      el.checked = false;
    } else {
      el.value = '';
    }
  });

  // Opcional: dejar valores por defecto (pro UX)
  const recoger = form.querySelector('input[value="recoger"]');
  if (recoger) recoger.checked = true;

  // Ocultar campos dinámicos
  document.getElementById('address-label')?.classList.add('hidden');
  document.getElementById('envio-row')?.classList.add('hidden');
}

init();

window.addEventListener('productAvailabilityChanged', e => {
  const { id } = e.detail;
  applyAvailabilityToRendered(id);
});

window.addEventListener('storage', (e) => {
  if (e.key === 'productStatus' || e.key === 'productStatusUpdate') {
    applyAvailabilityToRendered();
    // si hay un modal abierto (product-overlay) actualiza sus extras
    const modal = document.querySelector('.product-overlay');
    if (modal) applyExtrasAvailability(modal);
  }
});


// ---------- Render categorías ----------
function renderCategories(){
  categoriesEl.innerHTML = '';
  categories.forEach(cat=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cat === activeCategory ? 'active' : '';
    btn.dataset.cat = cat;
    btn.textContent = capitalize(cat);
    btn.addEventListener('click', ()=> switchCategory(cat));
    categoriesEl.appendChild(btn);
  });
}

// ---------- Cambiar categoría ----------
function setActiveCategory(cat){
  activeCategory = cat;
  Array.from(document.querySelectorAll('.categories button')).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  Array.from(navBtns).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  renderProducts(cat);
}

function switchCategory(cat){
  const ct = catalogEl;
  ct.classList.remove('fade-in');
  ct.classList.add('fade-out');
  setTimeout(()=>{
    setActiveCategory(cat);
    ct.classList.remove('fade-out');
    ct.classList.add('fade-in');
  }, 180);
}
// ---------- Render productos ----------
function renderProducts(cat) { 
  const q = (searchInput.value || '').trim().toLowerCase();
  const items = products.filter(p => 
    p.category === cat && 
    (p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );

  catalogEl.innerHTML = '';

  if (items.length === 0) {
    catalogEl.innerHTML = `<div class="no-results">No hay productos</div>`;
    return;
  }

  items.forEach(p => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">
      <div class="title">${escapeHtml(p.title)}</div>
      <div class="desc">${escapeHtml(p.desc)}</div>
      <div class="meta">
        <div class="price">$${numberWithCommas(p.price)}</div>
        <button class="add" data-id="${p.id}">Agregar</button>
      </div>
    `;
    el.querySelector('.add').addEventListener('click', () => openProductModal(p.id));
    catalogEl.appendChild(el);
  });
}


// ---------- MINI MODAL CLEAN ----------
// ---------- FUNCION CORREGIDA: openProductModal ----------
function openProductModal(id, cartIndex = null) {

  const p = products.find(x => x.id === id);
  if (!p) return;

  // ===== TAMAÑO SELECCIONADO =====
  let selectedSize = p.sizes
    ? p.sizes[0]
    : { id: p.id, price: p.price, image: p.image, label: "" };

  // ===== OVERLAY =====
  const overlay = document.createElement("div");
  overlay.className = "product-overlay";

  overlay.innerHTML = `
    <div class="product-sheet">
      <div class="modal-header">
        <span class="close">&times;</span>
      </div>

      <div class="modal-body">
        <div class="image-wrap">
          <img id="product-img" src="${selectedSize.image}" alt="${p.title}">
        </div>

        <div class="info">
          <h2>${p.title}</h2>
          <p>${p.desc}</p>

          ${p.sizes ? `
            <h3>Variedad</h3>
            <div class="size-selector">
              ${p.sizes.map(s => `
                <label class="size-option">
                  <input type="radio" name="size" value="${s.id}" ${s.id === selectedSize.id ? "checked" : ""}>
                  ${s.label} — $${numberWithCommas(s.price)}
                </label>
              `).join("")}
            </div>
          ` : ""}

          ${p.extras?.length ? `
            <h3>Adiciones</h3>
            <div class="extras-list">
              ${p.extras.map(e => `
                <label>
                  <input type="checkbox"
                         data-key="${e.name}"
                         data-price="${e.price}">
                  <span>${e.name}</span>
                  <span class="extra-controls">
                    <button class="minus-extra">−</button>
                    <span class="extra-qty">0</span>
                    <button class="plus-extra">+</button>
                  </span>
                  <small>+$${numberWithCommas(e.price)}</small>
                </label>
              `).join("")}
            </div>
          ` : ""}

          <div class="quantity">
            <button class="minus">−</button>
            <span class="qty">1</span>
            <button class="plus">+</button>
          </div>

          <button class="add-btn">
            ${cartIndex !== null ? "Actualizar" : "Agregar"}
            <span class="price">$${numberWithCommas(selectedSize.price)}</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // ===== CERRAR =====
  overlay.querySelector(".close").onclick = () => overlay.remove();
  overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };

  // ===== VARIABLES =====
  let qty = 1;
  const qtyEl = overlay.querySelector(".qty");
  const priceEl = overlay.querySelector(".price");
  const extrasInputs = overlay.querySelectorAll(".extras-list input");

  // 🔐 ESTADO ROBUSTO DE EXTRAS
  const extrasState = {};
  // { "Tocineta": { qty: 3, price: 3000 } }

  // ===== EDICIÓN =====
  if (cartIndex !== null) {
    const item = cart[cartIndex];

    if (p.sizes) {
      selectedSize = p.sizes.find(s => s.id === item.sizeId) || p.sizes[0];
      overlay.querySelector("#product-img").src = selectedSize.image;
      overlay.querySelector(`input[value="${selectedSize.id}"]`).checked = true;
    }

    qty = item.qty;
    qtyEl.textContent = qty;

    if (item.extras?.length) {
      item.extras.forEach(e => {
        extrasState[e.name] = { qty: e.qty, price: e.price };
      });

      extrasInputs.forEach(input => {
        const key = input.dataset.key;
        if (extrasState[key]) {
          input.checked = true;
          input.closest("label").querySelector(".extra-qty").textContent =
            extrasState[key].qty;
        }
      });
    }
  }

  // ===== PRECIO FINAL (CORREGIDO) =====
  function updatePrice() {
    let extrasTotal = 0;

    Object.values(extrasState).forEach(e => {
      extrasTotal += e.price * e.qty;
    });

    // 🔑 CLAVE: el producto se multiplica, los extras NO
    const total = (selectedSize.price * qty) + extrasTotal;

    priceEl.textContent = `$${numberWithCommas(total)}`;
  }

  updatePrice();

  // ===== CAMBIO DE TAMAÑO =====
  overlay.querySelectorAll("input[name='size']").forEach(radio => {
    radio.onchange = e => {
      selectedSize = p.sizes.find(s => s.id === e.target.value);
      overlay.querySelector("#product-img").src = selectedSize.image;
      updatePrice();
    };
  });

  // ===== CANTIDAD =====
  overlay.querySelector(".plus").onclick = () => {
    qty++;
    qtyEl.textContent = qty;
    updatePrice();
  };

  overlay.querySelector(".minus").onclick = () => {
    if (qty > 1) {
      qty--;
      qtyEl.textContent = qty;
      updatePrice();
    }
  };

  // ===== CHECKBOX EXTRAS =====
  extrasInputs.forEach(input => {
    const key = input.dataset.key;
    const price = Number(input.dataset.price);
    const qtyEl = input.closest("label").querySelector(".extra-qty");

    input.onchange = () => {
      if (input.checked) {
        extrasState[key] = { qty: 1, price };
        qtyEl.textContent = 1;
      } else {
        delete extrasState[key];
        qtyEl.textContent = 0;
      }
      updatePrice();
    };
  });

  // ===== + EXTRA =====
  overlay.querySelectorAll(".plus-extra").forEach(btn => {
    btn.onclick = () => {
      const label = btn.closest("label");
      const input = label.querySelector("input");
      const key = input.dataset.key;
      const price = Number(input.dataset.price);
      const qtyEl = label.querySelector(".extra-qty");

      if (!extrasState[key]) {
        extrasState[key] = { qty: 0, price };
        input.checked = true;
      }

      extrasState[key].qty++;
      qtyEl.textContent = extrasState[key].qty;
      updatePrice();
    };
  });

  // ===== − EXTRA =====
  overlay.querySelectorAll(".minus-extra").forEach(btn => {
    btn.onclick = () => {
      const label = btn.closest("label");
      const input = label.querySelector("input");
      const key = input.dataset.key;
      const qtyEl = label.querySelector(".extra-qty");

      if (!extrasState[key]) return;

      extrasState[key].qty--;

      if (extrasState[key].qty <= 0) {
        delete extrasState[key];
        input.checked = false;
        qtyEl.textContent = 0;
      } else {
        qtyEl.textContent = extrasState[key].qty;
      }

      updatePrice();
    };
  });

  // ===== AGREGAR / ACTUALIZAR =====
  overlay.querySelector(".add-btn").onclick = () => {

    const extras = Object.entries(extrasState).map(([name, e]) => ({
      name,
      price: e.price,
      qty: e.qty
    }));

    const item = {
      productId: p.id,
      sizeId: selectedSize.id,
      title: selectedSize.label ? `${p.title} (${selectedSize.label})` : p.title,
      price: selectedSize.price,
      qty,
      image: selectedSize.image,
      extras
    };

    if (cartIndex !== null) {
      cart[cartIndex] = item;
    } else {
      addToCart(item);
    }

    persistCart();
    refreshCartUI();
    updateCartBadge();
    overlay.remove();
    cartDrawer.classList.remove("hidden");
  };
}







// ---------- Carrito ----------

// Agregar producto al carrito
function addToCart(item) {
  // Si ya existe el mismo producto con las mismas adiciones, solo aumentar cantidad
  const existing = cart.find(c => 
    c.productId === item.productId && 
    JSON.stringify(c.extras) === JSON.stringify(item.extras)
  );

  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push(item);
  }
  persistCart();
  refreshCartUI();
  updateCartBadge();
}

// Guardar en localStorage
function persistCart() {
  localStorage.setItem('tb_cart', JSON.stringify(cart));
}

// Actualizar contador del ícono del carrito
// 1. Modifica tu función actual para que actualice AMBOS contadores
function updateCartBadge() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  
  // Contador del header (el que ya tienes)
  if(cartCountEl) cartCountEl.textContent = count;
  
  // Nuevo contador de la burbuja flotante
  const floatingCountEl = document.querySelector('.bubble-count');
  if(floatingCountEl) floatingCountEl.textContent = count;
}

// 2. Lógica para mostrar/ocultar la burbuja al hacer scroll
const floatingCart = document.getElementById('floating-cart');
const headerCart = document.getElementById('open-cart'); // Tu carrito original del header

window.addEventListener('scroll', () => {
  const headerCartPos = headerCart.getBoundingClientRect().bottom;

  if (headerCartPos < 0) {
    // Si el carrito del header ya no se ve, muestra la burbuja
    floatingCart.classList.remove('hidden');
  } else {
    // Si el header es visible, oculta la burbuja
    floatingCart.classList.add('hidden');
  }
});

// 3. Hacer que el botón flotante también abra el carrito
document.getElementById('open-cart-floating').addEventListener('click', () => {
  cartDrawer.classList.remove('hidden');
  cartDrawer.setAttribute('aria-hidden', 'false');
});

// Renderizar los ítems del carrito
// ---------- Carrito ----------
// ---------- refreshCartUI CORREGIDA PARA REFLEJAR CAMBIOS ----------
function refreshCartUI() {
  cartItemsEl.innerHTML = '';

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty">Tu carrito está vacío 🍰</div>';
    cartSubtotalEl.textContent = '$0';
    cartDeliveryEl.textContent = '$0';
    cartTotalEl.textContent = '$0';
    updateCartBadge();
    return;
  }

  let subtotal = 0;

  cart.forEach((item, idx) => {

    // ===== TOTAL DE EXTRAS (NO SE MULTIPLICA POR qty) =====
    const extrasTotal =
      item.extras?.reduce((sum, e) => sum + (e.price * e.qty), 0) || 0;

    // 🔑 CLAVE: producto * cantidad + extras
    const itemTotal = (item.price * item.qty) + extrasTotal;

    subtotal += itemTotal;

    const extrasText = item.extras?.length
      ? item.extras
          .map(e =>
            `+ ${e.name} x${e.qty} ($${numberWithCommas(e.price * e.qty)})`
          )
          .join('<br>')
      : '';

    const div = document.createElement('div');
    div.className = 'cart-item';

    div.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.title}">
      <div class="info">
        <h4>${item.title}</h4>
        ${extrasText ? `<small>${extrasText}</small>` : ''}
        <div class="qty-controls">
          <button class="minus">−</button>
          <span>${item.qty}</span>
          <button class="plus">+</button>
        </div>
      </div>
      <div class="price">
        <span>$${numberWithCommas(itemTotal)}</span>
        <button class="remove-btn" title="Eliminar producto">🗑️</button>
      </div>
    `;

    // ===== CONTROL DE CANTIDAD =====
    div.querySelector('.plus').addEventListener('click', () => {
      item.qty++;
      persistCart();
      refreshCartUI();
    });

    div.querySelector('.minus').addEventListener('click', () => {
      if (item.qty > 1) {
        item.qty--;
      } else {
        cart.splice(idx, 1);
      }
      persistCart();
      refreshCartUI();
    });

    // ===== ELIMINAR =====
    div.querySelector('.remove-btn').addEventListener('click', () => {
      if (confirm(`¿Eliminar "${item.title}" del carrito?`)) {
        cart.splice(idx, 1);
        persistCart();
        refreshCartUI();
      }
    });

    // ===== EDITAR =====
    div.addEventListener('click', (e) => {
      if (
        !e.target.classList.contains('minus') &&
        !e.target.classList.contains('plus') &&
        !e.target.classList.contains('remove-btn')
      ) {
        cartDrawer.classList.add('hidden');
        openProductModal(item.productId, idx);
      }
    });

    cartItemsEl.appendChild(div);
  });

  cartSubtotalEl.textContent = `$${numberWithCommas(subtotal)}`;
  cartDeliveryEl.textContent = `$${numberWithCommas(DELIVERY_FEE)}`;
  cartTotalEl.textContent = `$${numberWithCommas(subtotal + DELIVERY_FEE)}`;
  updateCartBadge();
}















// ---------- Interacciones UI ----------
openCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.remove('hidden'); cartDrawer.setAttribute('aria-hidden','false'); });
closeCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); cartDrawer.setAttribute('aria-hidden','true'); });
checkoutBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); openCheckout(); });
clearCartBtn.addEventListener('click', ()=>{ if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });

// ---------- Checkout ----------

// ---------- Checkout ----------
function openCheckout() {
  if (cart.length === 0) { 
    alert('El carrito está vacío.'); 
    return; 
  }

  // 🔹 Recalcular subtotal actual (incluyendo extras)
// 🔥 Recalcular subtotal REAL (incluye extras)
let subtotal = 0;

cart.forEach(item => {
  const extrasTotal =
    item.extras?.reduce((sum, e) => sum + e.price * e.qty, 0) || 0;

  const itemTotal = (item.price * item.qty) + extrasTotal;
  subtotal += itemTotal;
});



  const delivery = 0; // por defecto
  const total = subtotal + delivery;

  // 🔹 Actualizar DOM inicial
  document.getElementById('cart-subtotal').textContent = `$${numberWithCommas(subtotal)}`;
  document.getElementById('cart-delivery').textContent = `$${numberWithCommas(delivery)}`;
  document.getElementById('cart-total').textContent = `$${numberWithCommas(total)}`;
  document.getElementById('cart-total-checkout').textContent = `$${numberWithCommas(total)}`;

  // 🔹 Reset formulario
  checkoutForm.reset();
  document.getElementById('address-label').classList.add('hidden');
  document.getElementById('envio-row').classList.add('hidden');

  // 🔹 Mostrar modal
  checkoutModal.classList.remove('hidden');
  checkoutModal.setAttribute('aria-hidden', 'false');

  // 🔹 Recalcular al cambiar método (recoger/domicilio)
  const radios = checkoutForm.querySelectorAll('input[name="method"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      const method = checkoutForm.querySelector('input[name="method"]:checked')?.value || 'recoger';
      const addressLabel = document.getElementById('address-label');
      const envioRow = document.getElementById('envio-row');
      const deliveryEl = document.getElementById('cart-delivery');
      const totalCheckoutEl = document.getElementById('cart-total-checkout');

      const DELIVERY_FEE = 0;
      const delivery = (method === 'domicilio' && subtotal > 0) ? DELIVERY_FEE : 0;
      const totalUpdated = subtotal + delivery;

      // Mostrar/ocultar campos
      addressLabel.classList.toggle('hidden', method !== 'domicilio');
      envioRow.classList.toggle('hidden', method !== 'domicilio');

      // Actualizar montos
      deliveryEl.textContent = `$${numberWithCommas(delivery)}`;
      totalCheckoutEl.textContent = `$${numberWithCommas(totalUpdated)}`;
    });
  });
}


checkoutClose.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
  checkoutModal.setAttribute('aria-hidden', 'true');
});

backToCartBtn.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
  cartDrawer.classList.remove('hidden');
});

// === Calcular totales del checkout ===
function updateCheckoutTotals() {
  const method = checkoutForm.querySelector('input[name="method"]:checked')?.value || 'recoger';
  const envioRow = document.getElementById('envio-row');
  const subtotalEl = document.getElementById('cart-subtotal-checkout');
  const deliveryEl = document.getElementById('cart-delivery-checkout');
  const totalEl = document.getElementById('cart-total-checkout');

  const DELIVERY_FEE = 0;

  // Mostrar u ocultar campo de dirección
  addressLabel.classList.toggle('hidden', method !== 'domicilio');

  // 🔥 CALCULAR SUBTOTAL EXACTO (CON EXTRAS)
let subtotal = 0;

cart.forEach(item => {
  const extrasTotal =
    item.extras?.reduce((sum, e) => sum + e.price * e.qty, 0) || 0;

  const itemTotal = (item.price * item.qty) + extrasTotal;
  subtotal += itemTotal;
});

  // Envío
  const delivery = method === 'domicilio' && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  // Mostrar/ocultar fila de envío
  envioRow.classList.toggle('hidden', method !== 'domicilio');

  // Actualizar valores visibles
  subtotalEl.textContent = `$${numberWithCommas(subtotal)}`;
  deliveryEl.textContent = `$${numberWithCommas(delivery)}`;
  totalEl.textContent = `$${numberWithCommas(total)}`;
}



checkoutForm.addEventListener('change', updateCheckoutTotals);






// Envío por WhatsApp
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fd = new FormData(checkoutForm);
  const clientName = fd.get('name')?.trim() || '';
  const clientPhone = fd.get('phone')?.trim() || '';
  const method = fd.get('method') || 'recoger';
  const payment = fd.get('payment') || '';
  const address = fd.get('address')?.trim() || '';
  const notes = fd.get('notes')?.trim() || '';

  let textParts = [];

  // Cabecera
  textParts.push('🧾 *Nuevo Pedido - La Postre 🍰✅*');
  textParts.push(`👤 Cliente: ${clientName}`);
  textParts.push(`📞 Teléfono: ${clientPhone}`);
  textParts.push(`🚚 Tipo: ${method}`);
  if (method === 'domicilio') textParts.push(`🏠 Dirección: ${address}`);
  textParts.push(`💳 Pago: ${payment}`);
  textParts.push('');
  textParts.push('🍰 *Detalle del pedido:*');

  let subtotal = 0;

cart.forEach(item => {
  // Calcular precio de extras individualmente
  const extras = item.extras || [];
  const extrasLines = extras
    .map(e => `   ➕ ${e.qty}x ${e.name} ($${numberWithCommas(e.price * e.qty)})`)
    .join('\n');

  const extrasSum = extras.reduce((sum, e) => sum + e.price * e.qty, 0);

  // 🔑 FIX: NO multiplicar extras por la cantidad del producto
  const itemTotal = (item.price * item.qty) + extrasSum;
  subtotal += itemTotal;

  // Mostrar producto base
  textParts.push(
    `${item.qty}x ${item.title} — *$${numberWithCommas(item.price * item.qty)}*`
  );

  if (extrasLines) textParts.push(extrasLines);

  // Toppings removidos
  if (item.removed && item.removed.length) {
    textParts.push(`   ⚠️ Toppings removidos: ${item.removed.join(', ')}`);
  }
});

  const delivery = method === 'domicilio' ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  // Resumen de totales
  textParts.push('');
  textParts.push(`🧮 Subtotal: $${numberWithCommas(subtotal)}`);
  textParts.push(method === 'domicilio'
    ? `🚗 Envío: $${numberWithCommas(delivery)}`
    : '🏪 Envío: Sin costo (recoge en el local)');
  textParts.push(`💰 *Total: $${numberWithCommas(total)}*`);

  if (notes) textParts.push(`📝 Notas: ${notes}`);

  // Construir URL para WhatsApp
  const bp = String(BUSINESS_PHONE || '').replace(/\D/g, '');
  if (!bp || bp.length < 8) {
    alert('Configura BUSINESS_PHONE en app.js con el número del negocio.');
    return;
  }

  const msg = encodeURIComponent(textParts.join('\n'));
  const waUrl = `https://wa.me/${bp}?text=${msg}`;

  window.open(waUrl, '_blank');

// 🧹 Vaciar carrito
cart = [];
persistCart();
refreshCartUI();
localStorage.removeItem('tb_cart');

  resetClientForm();

// ⏳ RECARGA SEGURA (clave)
setTimeout(() => {
  window.location.reload();
}, 1500); // 1.5 segundos es perfecto

// Cerrar modal checkout
checkoutModal.classList.add('hidden');
});





// ---------- Utilidades ----------
function bindEvents(){
  navBtns.forEach(b=> b.addEventListener('click', ()=> setActiveCategory(b.dataset.cat)));
  cartCountEl.addEventListener('dblclick', ()=> { if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });
  checkoutModal.addEventListener('click', (e)=> { if(e.target === checkoutModal) checkoutModal.classList.add('hidden'); });
  searchInput.addEventListener('input', ()=> renderProducts(activeCategory));
}

function capitalize(s){ return String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1); }
function numberWithCommas(x){ return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function escapeHtml(s){ return String(s || '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }



// ====== MENÚ LATERAL ======
const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
const closeMenu = document.getElementById('close-menu');

menuBtn.addEventListener('click', () => {
  // Primero activamos el menú
  sideMenu.classList.add('show');
  sideMenu.style.opacity = 0;
  sideMenu.style.transform = 'translateX(-20px)'; // empieza desplazado
  sideMenu.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  // Forzamos el repaint antes de animar
  requestAnimationFrame(() => {
    sideMenu.style.opacity = 1;
    sideMenu.style.transform = 'translateX(0)';
  });
  sideMenu.classList.remove('hidden');
});


closeMenu.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  setTimeout(() => sideMenu.classList.add('hidden'), 350);
});

// Cerrar tocando fuera del panel
sideMenu.addEventListener('click', (e) => {
  if (e.target === sideMenu) {
    sideMenu.classList.remove('show');
    setTimeout(() => sideMenu.classList.add('hidden'), 350);
  }
});




// ====== FORMULARIO DE PAGO ======

document.addEventListener("DOMContentLoaded", () => {
  const paymentSelect = document.getElementById("payment-method");
  const transferInfo = document.getElementById("transfer-info");
  const methodRadios = document.querySelectorAll('input[name="method"]');
  const addressLabel = document.getElementById("address-label");
  const envioRow = document.getElementById("envio-row");
  const cartDelivery = document.getElementById("cart-delivery");
  const DELIVERY_FEE = 0; // 💰 valor del domicilio
  const accountNumber = document.getElementById("account-number");
  const copyBtn = document.getElementById("copy-account");

  // 🔸 Mostrar u ocultar dirección según método de entrega
  methodRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "domicilio" && radio.checked) {
        addressLabel.classList.remove("hidden");
        envioRow.classList.remove("hidden");
        cartDelivery.textContent = `$${DELIVERY_FEE.toLocaleString()}`;
      } else if (radio.value === "recoger" && radio.checked) {
        addressLabel.classList.add("hidden");
        envioRow.classList.add("hidden");
        cartDelivery.textContent = "$0";
      }
    });
  });

  // 🔸 Mostrar info bancaria solo si selecciona transferencia
  paymentSelect.addEventListener("change", () => {
    if (paymentSelect.value === "transferencia") {
      transferInfo.classList.remove("hidden");
    } else {
      transferInfo.classList.add("hidden");
    }
  });

  // 🔸 Copiar número de cuenta
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(accountNumber.textContent.trim())
      .then(() => {
        copyBtn.textContent = "¡Copiado!";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
          copyBtn.classList.remove("copied");
        }, 1800);
      })
      .catch(() => alert("No se pudo copiar"));
  });
});


// --- FORM MULTIPASO (compatible con checkout actual) ---
const form = document.getElementById("checkout-form");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const nextStep1 = document.getElementById("next-step1");
const backStep2 = document.getElementById("back-step2");
const clientSummary = document.getElementById("client-summary");

if (nextStep1) {
  nextStep1.addEventListener("click", () => {
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    if (!name || !phone) {
      alert("Por favor completa tu nombre y teléfono.");
      return;
    }

    // Mostrar resumen
    clientSummary.innerHTML = `<strong>${name} </strong><span>${phone}</span>`;

    // Animación de transición
    step1.classList.remove("active");
    step2.classList.add("active");
  });
}

if (backStep2) {
  backStep2.addEventListener("click", () => {
    step2.classList.remove("active");
    step1.classList.add("active");
  });
}



const checkoutOverlay = document.getElementById("checkout-modal");
const btnConfirmOrder = document.getElementById("confirm-order"); // botón en el carrito
const btnBackToCart = document.getElementById("back-to-cart");

btnConfirmOrder?.addEventListener("click", () => {
  checkoutOverlay.classList.remove("hidden");
});

btnBackToCart?.addEventListener("click", () => {
  checkoutOverlay.classList.add("hidden");
});


// También cerrar si se toca fuera del panel
checkoutOverlay.addEventListener("click", (e) => {
  if (e.target === checkoutOverlay) {
    checkoutOverlay.classList.remove("show");
  }
});


// ============Descargar QR=================
document.addEventListener("click", (e) => {
  // Usa closest para soportar clicks sobre el SVG interno de FontAwesome
  const btn = e.target.closest && e.target.closest(".qr-download");
  if (!btn) return;

  const imgPath = btn.dataset.img;
  if (!imgPath) {
    console.warn("qr-download sin data-img");
    return;
  }

  // helper para descargar
  const downloadImage = (url) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = url.split("/").pop();
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Si SweetAlert2 no está disponible, fallback a confirm nativo
  if (typeof Swal === "undefined") {
    console.warn("SweetAlert2 (Swal) no disponible. Usando confirm nativo.");
    const ok = confirm(
      "Puedes pagar escaneando nuestros códigos QR de Nequi o Bancolombia.\n\nTambién puedes descargar los QR. ¿Descargar ahora?"
    );
    if (ok) downloadImage(imgPath);
    return;
  }

  // SweetAlert2 disponible -> mostrar alerta antes de descargar
  Swal.fire({
    icon: "info",
    title: "Pago con QR",
    html: `
      Puedes pagar escaneando nuestros códigos QR de <strong>Nequi</strong> o <strong>Bancolombia</strong>.<br><br>
      También puedes <strong>descargar los QR</strong> dando clic en el icono de descarga.
    `,
    showCancelButton: true,
    confirmButtonText: "Descargar",
    cancelButtonText: "Cancelar",
    background: "#0a0a0a",             // fondo negro
    color: "#ffffff",                   // texto blanco
    confirmButtonColor: "rgb(230, 213, 12)", // botón amarillo neón
    cancelButtonColor: "#555555",       // cancel gris oscuro
    iconColor: "rgb(230, 213, 12)"      // icono amarillo neón
  }).then(result => {
    if (result.isConfirmed) downloadImage(imgPath);
  });
});



// ============Fin de codigo de Descarga QR=================












