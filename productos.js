/**
 * productos.js
 * Catálogo de Lady Glam: líneas de calzado y productos.
 * Fuente única de datos para index.html (tira y categorías) y detalle.html.
 * Una línea sin productos no se renderiza.
 */

const LINEAS = [
  { id: 'elegante',  nombre: 'Elegante',           descripcion: 'Tacones, stilettos, zapatos de vestir y plataformas.' },
  { id: 'casual',    nombre: 'Casual',             descripcion: 'Ballerinas, mocasines, flats y zapatos de uso diario.' },
  { id: 'urbana',    nombre: 'Urbana y Deportiva', descripcion: 'Zapatillas, sneakers y calzados modernos.' },
  { id: 'botas',     nombre: 'Botas y Botines',    descripcion: 'Botas largas, botines, borcegos y diseños de temporada.' },
  { id: 'sandalias', nombre: 'Sandalias',          descripcion: 'Sandalias planas, con tacón, plataformas y diseños de verano.' },
  { id: 'confort',   nombre: 'Confort',            descripcion: 'Calzados ergonómicos, cómodos y anatómicos.' }
];

const PRODUCTOS = [
  { foto: 'elegante2.jpg', linea: 'elegante', nombre: 'Zapato azul marino de taco',
    descripcion: 'Zapato de taco alto azul marino con acabado tipo gamuza, talón de charol y punta fina. Ideal para eventos y oficina.' },
  { foto: 'pelicula4.jpg', linea: 'elegante', nombre: 'Zapato beige de taco con encaje floral',
    descripcion: 'Zapato beige de taco con encaje floral y punta redonda. Delicado y femenino para ocasiones especiales.' },

  { foto: 'pelicula2.jpg', linea: 'casual', nombre: 'Zapato negro con lazo',
    descripcion: 'Zapato negro plano con correa y lazo, y plantilla a cuadros. Cómodo para el uso diario.' },
  { foto: 'pelicula7.jpg', linea: 'casual', nombre: 'Zapato negro de charol con lazo',
    descripcion: 'Zapato negro de charol con lazo y suela gruesa dentada. Moderno y con mucho estilo.' },

  { foto: 'pelicula3.jpg', linea: 'botas', nombre: 'Bota negra alta con taco',
    descripcion: 'Bota negra de caña alta con taco y detalle de cordones a un costado. Elegante para el invierno.' },
  { foto: 'botas3.jpg', linea: 'botas', nombre: 'Botín burdeos con hebilla',
    descripcion: 'Botín burdeos con cordones, hebilla dorada y suela gruesa. Resistente y de temporada.' },
  { foto: 'pelicula6.jpg', linea: 'botas', nombre: 'Botín negro con hebilla dorada',
    descripcion: 'Botín negro al tobillo con hebilla dorada, trenza decorativa y forro de leopardo.' },
  { foto: 'botas2.jpg', linea: 'botas', nombre: 'Botín burdeos brillante',
    descripcion: 'Botín burdeos de charol brillante, con cordones beige, corazón de brillos y suela gruesa.' },
  { foto: 'pelicula1.jpg', linea: 'botas', nombre: 'Botín blanco con suela rosada',
    descripcion: 'Botín blanco con brillos, cordones rosados, hebilla lateral y suela gruesa rosada.' },

  { foto: 'confort1.jpg', linea: 'confort', nombre: 'Mocasín burdeos con cadena',
    descripcion: 'Mocasín burdeos de gamuza con cadena negra decorativa y plataforma gruesa. Cómodo para todo el día.' },
  { foto: 'confort2.jpg', linea: 'confort', nombre: 'Botín celeste sin cordones',
    descripcion: 'Botín celeste con elásticos a los lados, talón con diseño geométrico y suela blanca liviana.' },
  { foto: 'confort3.jpg', linea: 'confort', nombre: 'Zapato rosado sin cordones',
    descripcion: 'Zapato rosado fácil de poner, con elástico lateral y plataforma tejida acolchada.' },
  { foto: 'confort4.jpg', linea: 'confort', nombre: 'Mocasín de jean con cadena dorada',
    descripcion: 'Mocasín de jean azul con franja blanca, cadena dorada con brillos y plataforma tejida.' }
];
