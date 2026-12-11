/**
 * main.js
 * Renderizado del catálogo y animaciones decorativas.
 * Depende de productos.js (LINEAS, PRODUCTOS), que debe cargarse antes.
 *
 * index.html   -> tira de película, categorías y partículas (flores).
 * detalle.html -> ficha del producto y partículas (mariposas y destellos).
 */

const esDetalle = document.body.classList.contains('pagina-detalle');
const capa = document.getElementById('flores');
const esMovil = window.innerWidth < 700;

/** Número aleatorio en el rango [min, max). */
function azar(min, max) {
  return Math.random() * (max - min) + min;
}

/** Crea un <img> de producto. */
function crearImagen(producto) {
  const img = document.createElement('img');
  img.src = producto.foto;
  img.alt = producto.nombre;
  img.loading = 'lazy';
  return img;
}

/** Busca la línea por id. */
function buscarLinea(id) {
  return LINEAS.find(function (linea) { return linea.id === id; });
}

/* ---------- Partículas: SVG ---------- */

const COLORES_FLOR = ['#e89bc4', '#d2b5d4', '#b8dfde', '#f8d4e2'];
const COLORES_ALAS = [['#e89bc4', '#f8d4e2'], ['#b39ddb', '#e1d5f5'], ['#7fc8c4', '#c9ecea'],
                      ['#ffc46b', '#ffe6b3'], ['#f06aa8', '#ffc2dd'], ['#81b8f0', '#cfe4fb']];
const COLORES_DESTELLO = ['#ffe27a', '#ffd6ec', '#ffffff', '#f8b4d9'];

function svgFlor(color) {
  let petalos = '';
  for (let grados = 0; grados < 360; grados += 72) {
    petalos += '<ellipse cx="50" cy="26" rx="14" ry="24" transform="rotate(' + grados + ' 50 50)"/>';
  }
  return '<svg viewBox="0 0 100 100"><g fill="' + color + '">' + petalos +
         '</g><circle cx="50" cy="50" r="10" fill="#fff3b8"/></svg>';
}

function svgMariposa(colores) {
  return '<svg viewBox="0 0 100 80">' +
    '<g fill="' + colores[0] + '"><path d="M50 40 C35 5 5 0 8 22 C10 38 30 42 50 40 Z"/>' +
    '<path d="M50 40 C65 5 95 0 92 22 C90 38 70 42 50 40 Z"/></g>' +
    '<g fill="' + colores[1] + '"><path d="M50 42 C35 48 18 70 30 74 C40 77 48 60 50 42 Z"/>' +
    '<path d="M50 42 C65 48 82 70 70 74 C60 77 52 60 50 42 Z"/></g>' +
    '<ellipse cx="50" cy="44" rx="3" ry="15" fill="#5a3a6b"/>' +
    '<path d="M49 31 C46 22 42 17 39 15 M51 31 C54 22 58 17 61 15" stroke="#5a3a6b" stroke-width="1.6" fill="none"/></svg>';
}

function svgDestello(color) {
  return '<svg viewBox="0 0 100 100"><path fill="' + color + '" d="M50 0 C55 35 65 45 100 50 ' +
    'C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0 Z"/></svg>';
}

/**
 * Agrega `cantidad` partículas a la capa.
 * `variables` devuelve las custom properties CSS de cada partícula.
 */
function crearParticulas(cantidad, clase, svg, variables) {
  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('div');
    el.className = clase;
    el.innerHTML = svg(i);
    const props = variables();
    Object.keys(props).forEach(function (nombre) { el.style.setProperty(nombre, props[nombre]); });
    capa.appendChild(el);
  }
}

/* ---------- index.html ---------- */

/** Tira de película: un grupo de fotos repetido para un scroll continuo sin cortes. */
function renderTira() {
  const tira = document.getElementById('tira');
  if (!tira) return;

  PRODUCTOS.forEach(function (producto) { tira.appendChild(crearImagen(producto)); });

  const primera = tira.children[0];
  const paso = primera.offsetWidth + parseFloat(getComputedStyle(primera).marginRight);
  const anchoGrupo = PRODUCTOS.length * paso;
  const copias = Math.ceil(window.innerWidth / anchoGrupo) + 1;
  const grupo = tira.innerHTML;
  for (let i = 0; i < copias; i++) { tira.innerHTML += grupo; }

  tira.style.setProperty('--ancho', anchoGrupo + 'px');
  tira.style.setProperty('--dur', (anchoGrupo / 120) + 's');   // 120 px/s
}

/** Categorías: una tarjeta por línea con al menos un producto. */
function renderCategorias() {
  const contenedor = document.getElementById('categorias-lista');
  if (!contenedor) return;

  LINEAS.forEach(function (linea) {
    const productos = PRODUCTOS.filter(function (p) { return p.linea === linea.id; });
    if (productos.length === 0) return;

    const tarjeta = document.createElement('div');
    tarjeta.className = 'categoria';

    const titulo = document.createElement('h3');
    titulo.textContent = linea.nombre;
    const texto = document.createElement('p');
    texto.textContent = linea.descripcion;
    const fotos = document.createElement('div');
    fotos.className = 'fotos';

    productos.forEach(function (producto) {
      const img = crearImagen(producto);
      const url = 'detalle.html?foto=' + encodeURIComponent(producto.foto);
      img.tabIndex = 0;
      img.addEventListener('click', function () { location.href = url; });
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter') location.href = url; });
      fotos.appendChild(img);
    });

    tarjeta.append(titulo, texto, fotos);
    contenedor.appendChild(tarjeta);
  });
}

/* ---------- detalle.html ---------- */

/** Ficha del producto indicado en ?foto=. */
function renderDetalle() {
  const foto = new URLSearchParams(location.search).get('foto');
  const producto = PRODUCTOS.find(function (p) { return p.foto === foto; });
  const img = document.getElementById('detalle-foto');

  if (!producto) {
    document.getElementById('detalle-nombre').textContent = 'Zapato no encontrado';
    document.getElementById('detalle-texto').textContent = 'Vuelve a las categorías y elige un zapato.';
    img.hidden = true;
    return;
  }

  img.src = producto.foto;
  img.alt = producto.nombre;
  document.getElementById('detalle-categoria').textContent = buscarLinea(producto.linea).nombre;
  document.getElementById('detalle-nombre').textContent = producto.nombre;
  document.getElementById('detalle-texto').textContent = producto.descripcion;
  document.title = producto.nombre + ' | Lady Glam';
}

/* ---------- Inicialización ---------- */

if (esDetalle) {
  renderDetalle();
  crearParticulas(esMovil ? 8 : 14, 'mariposa',
    function (i) { return svgMariposa(COLORES_ALAS[i % COLORES_ALAS.length]); },
    function () {
      return { '--y': azar(5, 85) + '%', '--size': azar(48, 80) + 'px', '--dur': azar(9, 16) + 's',
               '--delay': azar(-16, 0) + 's', '--alto': azar(-80, 80) + 'px' };
    });
  crearParticulas(esMovil ? 12 : 22, 'destello',
    function (i) { return svgDestello(COLORES_DESTELLO[i % COLORES_DESTELLO.length]); },
    function () {
      return { '--x': azar(0, 97) + '%', '--y': azar(0, 95) + '%', '--size': azar(10, 26) + 'px',
               '--dur': azar(1.6, 3.2) + 's', '--delay': azar(-3, 0) + 's' };
    });
} else {
  renderTira();
  renderCategorias();
  crearParticulas(esMovil ? 10 : 18, 'flor',
    function (i) { return svgFlor(COLORES_FLOR[i % COLORES_FLOR.length]); },
    function () {
      return { '--x': azar(0, 95) + '%', '--size': azar(18, 44) + 'px', '--dur': azar(12, 22) + 's',
               '--delay': azar(-20, 0) + 's', '--giro': azar(8, 16) + 's', '--vaiven': azar(-60, 60) + 'px' };
    });
}
