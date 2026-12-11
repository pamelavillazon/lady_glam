/* =====================================================================
   main.js  ->  Crea las FLORECITAS ANIMADAS de la página de Lady Glam
   Al abrir la página, fabrica varias flores con tamaño, posición y
   velocidad al azar, y las mete en la capa <div id="flores"> del HTML.
   Se conecta con index.html mediante la etiqueta <script src="js/main.js">.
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
var cantidad = window.innerWidth < 700 ? 10 : 18;

for (var i = 0; i < cantidad; i++) {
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
// VENTANA DE DESCRIPCIÓN: al hacer clic en una foto de las categorías,
// muestra la foto grande, su nombre (alt) y su descripción (data-desc).
// Se cierra con la X, tocando fuera de la caja o con la tecla Esc.
// ---------------------------------------------------------------------
var ventana = document.getElementById('ventana');

function abrirVentana(img) {
  document.getElementById('ventana-foto').src = img.src;
  document.getElementById('ventana-titulo').textContent = img.alt;
  document.getElementById('ventana-texto').textContent = img.dataset.desc || '';
  ventana.hidden = false;
}
function cerrarVentana() { ventana.hidden = true; }

document.querySelectorAll('.fotos img').forEach(function (img) {
  img.tabIndex = 0;                                            // se puede elegir con el teclado
  img.addEventListener('click', function () { abrirVentana(img); });
  img.addEventListener('keydown', function (e) { if (e.key === 'Enter') abrirVentana(img); });
});
document.getElementById('cerrar').addEventListener('click', cerrarVentana);
ventana.addEventListener('click', function (e) { if (e.target === ventana) cerrarVentana(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarVentana(); });
