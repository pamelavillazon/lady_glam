/* =====================================================================
   main.js  ->  ANIMACIONES y movimiento de la página de Lady Glam
   - index.html:   florecitas, tira de película y clic en los zapatos.
   - detalle.html: mariposas de colores volando con destellos, y los datos
                   del zapato elegido.
   Se conecta con las dos páginas con <script src="main.js">.
   ===================================================================== */

// Colores de los pétalos (los del logo)
var COLORES = ['#e89bc4', '#d2b5d4', '#b8dfde', '#f8d4e2'];

// Devuelve un número al azar entre "min" y "max"
function azar(min, max) { return Math.random() * (max - min) + min; }

// Dibuja una flor: 5 pétalos (óvalos girados cada 72°) y un centro amarillo
function dibujarFlor(color) {
  var petalos = '';
  for (var grados = 0; grados < 360; grados += 72) {
    petalos += '<ellipse cx="50" cy="26" rx="14" ry="24" transform="rotate(' + grados + ' 50 50)"/>';
  }
  return '<svg viewBox="0 0 100 100"><g fill="' + color + '">' + petalos +
         '</g><circle cx="50" cy="50" r="10" fill="#fff3b8"/></svg>';
}

// Crea las flores: menos en celular para que no se sature la pantalla
var capa = document.getElementById('flores');
var esDetalle = document.body.classList.contains('pagina-detalle');   // ¿estamos en detalle.html?
var cantidad = window.innerWidth < 700 ? 10 : 18;

for (var i = 0; capa && !esDetalle && i < cantidad; i++) {          // flores solo en index.html
  var flor = document.createElement('div');
  flor.className = 'flor';
  flor.innerHTML = dibujarFlor(COLORES[i % COLORES.length]);

  // Valores al azar que usa el CSS (var(--x), var(--size), etc.)
  flor.style.setProperty('--x',      azar(0, 95) + '%');          // posición horizontal
  flor.style.setProperty('--size',   azar(18, 44) + 'px');        // tamaño
  flor.style.setProperty('--dur',    azar(12, 22) + 's');         // cuánto tarda en subir
  flor.style.setProperty('--delay',  azar(-20, 0) + 's');         // desfase (negativo = ya van subiendo al abrir)
  flor.style.setProperty('--giro',   azar(8, 16) + 's');          // velocidad de giro
  flor.style.setProperty('--vaiven', azar(-60, 60) + 'px');       // cuánto se balancea de lado

  capa.appendChild(flor);
}

// ---------------------------------------------------------------------
// TIRA DE PELÍCULA: repite el grupo de fotos las veces necesarias para
// llenar toda la pantalla, y calcula el ancho y la velocidad del giro
// (el CSS mueve la tira justo un grupo y vuelve a empezar sin saltos).
// ---------------------------------------------------------------------
var tira = document.getElementById('tira');
if (tira) {
  var foto = tira.children[0];
  var medida = foto.offsetWidth + parseFloat(getComputedStyle(foto).marginRight);  // foto + espacio
  var ancho = tira.children.length * medida;               // ancho de un grupo de fotos
  var grupo = tira.innerHTML;
  var copias = Math.ceil(window.innerWidth / ancho) + 1;   // cuántas repeticiones hacen falta
  for (var k = 0; k < copias; k++) { tira.innerHTML += grupo; }
  tira.style.setProperty('--ancho', ancho + 'px');
  tira.style.setProperty('--dur', (ancho / 120) + 's');    // 120 píxeles por segundo (más número = más rápido)
}

// ---------------------------------------------------------------------
// CLIC EN UN ZAPATO (index.html): abre detalle.html con los datos del
// zapato en la dirección (foto, nombre, descripción y categoría).
// ---------------------------------------------------------------------
document.querySelectorAll('.fotos img').forEach(function (img) {
  function irAlDetalle() {
    var datos = new URLSearchParams({
      foto: img.getAttribute('src'),
      nombre: img.alt,
      desc: img.dataset.desc || '',
      cat: img.closest('.categoria').querySelector('h3').textContent
    });
    location.href = 'detalle.html?' + datos.toString();
  }
  img.tabIndex = 0;                                              // también con el teclado
  img.addEventListener('click', irAlDetalle);
  img.addEventListener('keydown', function (e) { if (e.key === 'Enter') irAlDetalle(); });
});

// ---------------------------------------------------------------------
// DETALLE (detalle.html): mariposas de colores volando y destellos
// ---------------------------------------------------------------------
// Colores de las mariposas: [alas de arriba, alas de abajo]
var ALAS = [['#e89bc4', '#f8d4e2'], ['#b39ddb', '#e1d5f5'], ['#7fc8c4', '#c9ecea'],
            ['#ffc46b', '#ffe6b3'], ['#f06aa8', '#ffc2dd'], ['#81b8f0', '#cfe4fb']];
var BRILLOS = ['#ffe27a', '#ffd6ec', '#ffffff', '#f8b4d9'];

// Dibuja una mariposa: 4 alas, cuerpo y antenas
function dibujarMariposa(c) {
  return '<svg viewBox="0 0 100 80">' +
    '<g fill="' + c[0] + '"><path d="M50 40 C35 5 5 0 8 22 C10 38 30 42 50 40 Z"/>' +
    '<path d="M50 40 C65 5 95 0 92 22 C90 38 70 42 50 40 Z"/></g>' +
    '<g fill="' + c[1] + '"><path d="M50 42 C35 48 18 70 30 74 C40 77 48 60 50 42 Z"/>' +
    '<path d="M50 42 C65 48 82 70 70 74 C60 77 52 60 50 42 Z"/></g>' +
    '<ellipse cx="50" cy="44" rx="3" ry="15" fill="#5a3a6b"/>' +
    '<path d="M49 31 C46 22 42 17 39 15 M51 31 C54 22 58 17 61 15" stroke="#5a3a6b" stroke-width="1.6" fill="none"/></svg>';
}
// Dibuja un destello: estrella de 4 puntas
function dibujarDestello(color) {
  return '<svg viewBox="0 0 100 100"><path fill="' + color + '" d="M50 0 C55 35 65 45 100 50 ' +
    'C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0 Z"/></svg>';
}

if (capa && esDetalle) {
  var nMariposas = window.innerWidth < 700 ? 8 : 14;
  for (var z = 0; z < nMariposas; z++) {
    var zap = document.createElement('div');
    zap.className = 'mariposa';
    zap.innerHTML = dibujarMariposa(ALAS[z % ALAS.length]);
    zap.style.setProperty('--y',     azar(5, 85) + '%');        // altura por donde vuela
    zap.style.setProperty('--size',  azar(48, 80) + 'px');      // tamaño
    zap.style.setProperty('--dur',   azar(9, 16) + 's');        // cuánto tarda en cruzar
    zap.style.setProperty('--delay', azar(-16, 0) + 's');       // desfase al abrir
    zap.style.setProperty('--alto',  azar(-80, 80) + 'px');     // sube o baja a mitad del vuelo
    capa.appendChild(zap);
  }
  var nDestellos = window.innerWidth < 700 ? 12 : 22;
  for (var d = 0; d < nDestellos; d++) {
    var des = document.createElement('div');
    des.className = 'destello';
    des.innerHTML = dibujarDestello(BRILLOS[d % BRILLOS.length]);
    des.style.setProperty('--x',     azar(0, 97) + '%');
    des.style.setProperty('--y',     azar(0, 95) + '%');
    des.style.setProperty('--size',  azar(10, 26) + 'px');
    des.style.setProperty('--dur',   azar(1.6, 3.2) + 's');     // velocidad del parpadeo
    des.style.setProperty('--delay', azar(-3, 0) + 's');
    capa.appendChild(des);
  }

  // Datos del zapato elegido (vienen en la dirección de la página)
  var datos = new URLSearchParams(location.search);
  var foto = datos.get('foto') || '';
  if (/^[\w-]+\.(jpg|jpeg|png)$/i.test(foto)) {                // solo nombres de foto válidos
    document.getElementById('detalle-foto').src = foto;
    document.getElementById('detalle-foto').alt = datos.get('nombre') || '';
    document.getElementById('detalle-categoria').textContent = datos.get('cat') || '';
    document.getElementById('detalle-nombre').textContent = datos.get('nombre') || '';
    document.getElementById('detalle-texto').textContent = datos.get('desc') || '';
    document.title = (datos.get('nombre') || 'Detalle') + ' | Lady Glam';
  } else {
    document.getElementById('detalle-nombre').textContent = 'Zapato no encontrado';
    document.getElementById('detalle-texto').textContent = 'Vuelve a las categorías y elige un zapato.';
    document.getElementById('detalle-foto').hidden = true;
  }
}
