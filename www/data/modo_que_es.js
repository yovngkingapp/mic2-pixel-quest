// js/modo_que_es.js
import {
  CATEGORIAS_GLOSARIO,
  SUBAREAS_GLOSARIO,
  glosarioMIC
} from '../data/glosario_mic.js';

let estadoGlosario = {
  categoriaActiva: 'todos',
  subareaActiva: 'todas',
  busqueda: ''
};

function normalizarTexto(txt) {
  return (txt || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function obtenerNombreCategoria(catId) {
  const encontrada = CATEGORIAS_GLOSARIO.find(c => c.id === catId);
  return encontrada ? encontrada.label : catId;
}

export function initModoQueEs(onVolverCallback) {
  const btnAbrir = document.getElementById('btn-modo-que-es');
  const btnVolver = document.getElementById('btn-volver-inicio-glosario');
  const inputBusqueda = document.getElementById('glossary-search');

  if (btnAbrir) {
    btnAbrir.addEventListener('click', () => abrirModoQueEs());
  }

  if (btnVolver) {
    btnVolver.addEventListener('click', () => {
      const vista = document.getElementById('view-que-es');
      if (vista) vista.classList.add('hidden');
      if (typeof onVolverCallback === 'function') onVolverCallback();
    });
  }

  if (inputBusqueda) {
    inputBusqueda.addEventListener('input', (e) => {
      estadoGlosario.busqueda = e.target.value;
      renderizarListaGlosario();
    });
  }

  renderizarMenuCategorias();
  renderizarSubmenuAreas();
  renderizarListaGlosario();
}

export function abrirModoQueEs() {
  document.querySelectorAll('.screen, .view, #main-menu, #game-screen, #study-screen').forEach(el => {
    el.classList.add('hidden');
  });

  const vistaGlosario = document.getElementById('view-que-es');
  if (vistaGlosario) vistaGlosario.classList.remove('hidden');

  renderizarMenuCategorias();
  renderizarSubmenuAreas();
  renderizarListaGlosario();
}

function renderizarMenuCategorias() {
  const nav = document.getElementById('glossary-category-menu');
  if (!nav) return;

  nav.innerHTML = '';

  CATEGORIAS_GLOSARIO.forEach(cat => {
    const conteo = cat.id === 'todos'
      ? glosarioMIC.length
      : glosarioMIC.filter(item => item.categoria === cat.id).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `glossary-tab ${estadoGlosario.categoriaActiva === cat.id ? 'active' : ''}`;
    btn.textContent = `${cat.label} (${conteo})`;

    btn.addEventListener('click', () => {
      estadoGlosario.categoriaActiva = cat.id;
      if (cat.id !== 'concepto_area') {
        estadoGlosario.subareaActiva = 'todas';
      }
      renderizarMenuCategorias();
      renderizarSubmenuAreas();
      renderizarListaGlosario();
    });

    nav.appendChild(btn);
  });
}

function renderizarSubmenuAreas() {
  const subnav = document.getElementById('glossary-subarea-menu');
  if (!subnav) return;

  if (estadoGlosario.categoriaActiva !== 'concepto_area') {
    subnav.classList.add('hidden');
    subnav.innerHTML = '';
    return;
  }

  subnav.classList.remove('hidden');
  subnav.innerHTML = '';

  const label = document.createElement('span');
  label.className = 'glossary-subtabs-label';
  label.textContent = 'Filtrar por especialidad:';
  subnav.appendChild(label);

  const itemsConceptoArea = glosarioMIC.filter(i => i.categoria === 'concepto_area');

  SUBAREAS_GLOSARIO.forEach(sub => {
    const conteo = sub.id === 'todas'
      ? itemsConceptoArea.length
      : itemsConceptoArea.filter(i => i.areas.includes(sub.id)).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `glossary-subtab ${estadoGlosario.subareaActiva === sub.id ? 'active' : ''}`;
    btn.textContent = `${sub.label} (${conteo})`;

    btn.addEventListener('click', () => {
      estadoGlosario.subareaActiva = sub.id;
      renderizarSubmenuAreas();
      renderizarListaGlosario();
    });

    subnav.appendChild(btn);
  });
}

function renderizarListaGlosario() {
  const contenedor = document.getElementById('glossary-list');
  const contador = document.getElementById('glossary-counter');
  if (!contenedor) return;

  const q = normalizarTexto(estadoGlosario.busqueda.trim());

  let filtrados = glosarioMIC.filter(item => {
    const coincideCategoria =
      estadoGlosario.categoriaActiva === 'todos' ||
      item.categoria === estadoGlosario.categoriaActiva;

    const coincideSubarea =
      estadoGlosario.categoriaActiva !== 'concepto_area' ||
      estadoGlosario.subareaActiva === 'todas' ||
      item.areas.includes(estadoGlosario.subareaActiva);

    const textoCompleto = normalizarTexto(
      `${item.termino} ${item.definicion} ${item.puntuacion || ''} ${item.claveOperativa} ${item.areas.join(' ')}`
    );
    const coincideBusqueda = !q || textoCompleto.includes(q);

    return coincideCategoria && coincideSubarea && coincideBusqueda;
  });

  // Ordenar alfabéticamente A–Z en Todos (A–Z) o por ID/alfabético en subcategorías
  if (estadoGlosario.categoriaActiva === 'todos') {
    filtrados.sort((a, b) => a.termino.localeCompare(b.termino, 'es', { sensitivity: 'base' }));
  }

  if (contador) {
    contador.textContent = `Mostrando ${filtrados.length} de ${glosarioMIC.length} conceptos`;
  }

  contenedor.innerHTML = '';

  if (filtrados.length === 0) {
    const vacio = document.createElement('div');
    vacio.className = 'glossary-empty';
    vacio.textContent = 'No se encontraron resultados. Prueba limpiando la búsqueda o cambiando de pestaña.';
    contenedor.appendChild(vacio);
    return;
  }

  let letraActual = '';

  filtrados.forEach(item => {
    if (estadoGlosario.categoriaActiva === 'todos' && !q) {
      const primeraLetra = item.termino.charAt(0).toUpperCase();
      if (primeraLetra !== letraActual) {
        letraActual = primeraLetra;
        const separador = document.createElement('div');
        separador.className = 'glossary-letter-divider';
        separador.textContent = letraActual;
        contenedor.appendChild(separador);
      }
    }

    const card = document.createElement('article');
    card.className = `glossary-card cat-${item.categoria}`;

    const header = document.createElement('div');
    header.className = 'glossary-card-header';

    const titulo = document.createElement('h3');
    titulo.className = 'glossary-card-title';
    titulo.textContent = item.termino;

    const badgeCat = document.createElement('span');
    badgeCat.className = 'glossary-badge-cat';
    badgeCat.textContent = obtenerNombreCategoria(item.categoria);

    header.appendChild(titulo);
    header.appendChild(badgeCat);

    const def = document.createElement('p');
    def.className = 'glossary-card-def';
    def.textContent = item.definicion;

    card.appendChild(header);
    card.appendChild(def);

    // Bloque especial de Puntuación y Cortes para Escalas
    if (item.puntuacion) {
      const scoreBox = document.createElement('div');
      scoreBox.className = 'glossary-card-score';
      const strongScore = document.createElement('strong');
      strongScore.textContent = 'Puntuación y cortes: ';
      scoreBox.appendChild(strongScore);
      scoreBox.appendChild(document.createTextNode(item.puntuacion));
      card.appendChild(scoreBox);
    }

    // Bloque de Análisis / Clave Operativa
    const clave = document.createElement('div');
    clave.className = 'glossary-card-key';
    const strongKey = document.createElement('strong');
    strongKey.textContent =
      item.categoria === 'escalas'
        ? 'Análisis clínico-operativo: '
        : item.categoria === 'lenguaje_diferencias'
          ? 'Regla para no confundirlos: '
          : 'Clave operativa MIC-II: ';
    clave.appendChild(strongKey);
    clave.appendChild(document.createTextNode(item.claveOperativa));
    card.appendChild(clave);

    // Etiquetas de áreas
    const tags = document.createElement('div');
    tags.className = 'glossary-card-areas';
    item.areas.forEach(area => {
      const pill = document.createElement('span');
      pill.className = `area-pill area-${normalizarTexto(area)}`;
      pill.textContent = area;
      tags.appendChild(pill);
    });
    card.appendChild(tags);

    contenedor.appendChild(card);
  });
}
