// js/modo_que_es.js
// Lógica del modo "¿Qué es?" (Enciclopedia Conceptual MIC-II)

import {
  glosarioMIC,
  CATEGORIAS_GLOSARIO,
  SUBAREAS_GLOSARIO
} from '../data/glosario_mic.js';

let categoriaActiva = 'todos';
let subareaActiva = 'todas';
let textoBusqueda = '';

const normalizar = (str) =>
  String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const escapeHtml = (str) =>
  String(str == null ? '' : str)
    .replace(/&/g, '\x26amp;')
    .replace(/</g, '\x26lt;')
    .replace(/>/g, '\x26gt;')
    .replace(/\x22/g, '\x26quot;')
    .replace(/\x27/g, '\x26#39;');

function getCategoriaLabel(catId) {
  const found = CATEGORIAS_GLOSARIO.find((c) => c.id === catId);
  return found ? found.label : catId;
}

function getAreaClass(area) {
  const norm = normalizar(area);
  if (norm.includes('clin')) return 'area-clinica';
  if (norm.includes('comun')) return 'area-comunitaria';
  if (norm.includes('educ')) return 'area-educacional';
  if (norm.includes('lab')) return 'area-laboral';
  return '';
}

function renderCategorias() {
  const nav = document.getElementById('glossary-category-menu');
  if (!nav) return;

  nav.innerHTML = CATEGORIAS_GLOSARIO.map(
    (cat) => `
      <button
        type="button"
        class="glossary-tab ${cat.id === categoriaActiva ? 'active' : ''}"
        data-cat="${escapeHtml(cat.id)}"
      >
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join('');

  nav.querySelectorAll('.glossary-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      categoriaActiva = btn.dataset.cat;
      if (categoriaActiva !== 'concepto_area') {
        subareaActiva = 'todas';
      }
      renderCategorias();
      renderSubareas();
      renderTarjetas();
    });
  });
}

function renderSubareas() {
  const subNav = document.getElementById('glossary-subarea-menu');
  if (!subNav) return;

  if (categoriaActiva !== 'concepto_area') {
    subNav.classList.add('hidden');
    subNav.innerHTML = '';
    return;
  }

  subNav.classList.remove('hidden');
  subNav.innerHTML =
    `<span class="glossary-subtabs-label">Área:</span>` +
    SUBAREAS_GLOSARIO.map(
      (sub) => `
        <button
          type="button"
          class="glossary-subtab ${sub.id === subareaActiva ? 'active' : ''}"
          data-subarea="${escapeHtml(sub.id)}"
        >
          ${escapeHtml(sub.label)}
        </button>
      `
    ).join('');

  subNav.querySelectorAll('.glossary-subtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      subareaActiva = btn.dataset.subarea;
      renderSubareas();
      renderTarjetas();
    });
  });
}

function filtrarConceptos() {
  const q = normalizar(textoBusqueda);

  return glosarioMIC.filter((item) => {
    if (categoriaActiva !== 'todos' && item.categoria !== categoriaActiva) {
      return false;
    }
    if (
      categoriaActiva === 'concepto_area' &&
      subareaActiva !== 'todas' &&
      (!Array.isArray(item.areas) || !item.areas.includes(subareaActiva))
    ) {
      return false;
    }
    if (!q) return true;

    const haystack = normalizar(
      [
        item.termino,
        item.definicion,
        item.puntuacion || '',
        item.claveOperativa || '',
        (item.areas || []).join(' ')
      ].join(' ')
    );
    return haystack.includes(q);
  });
}

function crearTarjetaHtml(item) {
  const areasHtml = (item.areas || [])
    .map(
      (a) =>
        `<span class="area-pill ${getAreaClass(a)}">${escapeHtml(a)}</span>`
    )
    .join('');

  const puntuacionHtml = item.puntuacion
    ? `<div class="glossary-card-puntuacion"><strong>Puntuación y cortes:</strong> ${escapeHtml(item.puntuacion)}</div>`
    : '';

  const labelClave =
    item.categoria === 'lenguaje_diferencias'
      ? 'Distinción clave:'
      : 'Clave operativa MIC-II:';

  const claveHtml = item.claveOperativa
    ? `<div class="glossary-card-key"><strong>${labelClave}</strong> ${escapeHtml(item.claveOperativa)}</div>`
    : '';

  return `
    <article class="glossary-card cat-${escapeHtml(item.categoria)}">
      <div class="glossary-card-header">
        <h3 class="glossary-card-title">${escapeHtml(item.termino)}</h3>
        <span class="glossary-badge-cat">${escapeHtml(getCategoriaLabel(item.categoria))}</span>
      </div>
      <p class="glossary-card-def">${escapeHtml(item.definicion)}</p>
      ${puntuacionHtml}
      ${claveHtml}
      <div class="glossary-card-areas">${areasHtml}</div>
    </article>
  `;
}

function renderTarjetas() {
  const list = document.getElementById('glossary-list');
  const counter = document.getElementById('glossary-counter');
  if (!list) return;

  let items = filtrarConceptos();

  if (counter) {
    counter.textContent = `Mostrando ${items.length} de ${glosarioMIC.length} conceptos`;
  }

  if (!items.length) {
    list.innerHTML = `
      <div class="glossary-empty">
        No se encontraron conceptos para ese filtro o búsqueda.<br>
        Prueba cambiando la categoría o limpiando el buscador.
      </div>
    `;
    return;
  }

  if (categoriaActiva === 'todos') {
    items = [...items].sort((a, b) =>
      a.termino.localeCompare(b.termino, 'es', { sensitivity: 'base' })
    );

    let letraActual = '';
    const bloques = [];

    items.forEach((item) => {
      const primera = normalizar(item.termino).charAt(0).toUpperCase() || '#';
      if (primera !== letraActual) {
        letraActual = primera;
        bloques.push(`<div class="glossary-letter-divider">${escapeHtml(letraActual)}</div>`);
      }
      bloques.push(crearTarjetaHtml(item));
    });

    list.innerHTML = bloques.join('');
    return;
  }

  list.innerHTML = items.map(crearTarjetaHtml).join('');
}

export function initModoQueEs(onVolverCallback) {
  const btnAbrir = document.getElementById('btn-modo-que-es');
  const vista = document.getElementById('view-que-es');
  const btnVolver = document.getElementById('btn-volver-inicio-glosario');
  const searchInput = document.getElementById('glossary-search');

  if (!btnAbrir || !vista) return;

  btnAbrir.addEventListener('click', () => {
    vista.classList.remove('hidden');
    vista.scrollTop = 0;
    renderCategorias();
    renderSubareas();
    renderTarjetas();
  });

  if (btnVolver) {
    btnVolver.addEventListener('click', () => {
      vista.classList.add('hidden');
      if (typeof onVolverCallback === 'function') {
        onVolverCallback();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      textoBusqueda = e.target.value || '';
      renderTarjetas();
    });
  }
}
