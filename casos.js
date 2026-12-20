// casos.js — Conector dinámico de casos desde ./data/
// Carga perezosa con import() para no romper la app si falta un archivo.

const DEFAULT_PREGUNTA =
  '¿Cuál es la decisión técnica más adecuada en este escenario?';

const AREA_FILES = {
  clinico: ['./data/casos_clinica.js'],
  comunitaria: ['./data/casos_comunitaria.js'],
  educacional: ['./data/casos_educacional.js'],
  laboral: ['./data/casos_laboral.js']
};

const AREA_EXPORTS = {
  clinico: 'casosClinica',
  comunitaria: 'casosComunitaria',
  educacional: 'casosEducacional',
  laboral: 'casosLaboral'
};

const AREA_ALIASES = {
  clinica: 'clinico',
  clinico: 'clinico',
  comunidad: 'comunitaria',
  comunitaria: 'comunitaria',
  educativa: 'educacional',
  educacional: 'educacional',
  laboral: 'laboral'
};

const NIVEL_ALIASES = {
  baja: 'basico',
  basico: 'basico',
  media: 'intermedio',
  intermedio: 'intermedio',
  alta: 'avanzado',
  avanzado: 'avanzado'
};

const LETTERS = ['A', 'B', 'C', 'D'];

function normalizeText(value) {
  return String(value == null ? '' : value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function mapArea(rawArea) {
  const key = normalizeText(rawArea);
  return AREA_ALIASES[key] || 'clinico';
}

function mapNivel(rawNivel) {
  const key = normalizeText(rawNivel == null ? 'media' : rawNivel);
  return NIVEL_ALIASES[key] || 'intermedio';
}

function mapOpciones(rawOpciones) {
  if (Array.isArray(rawOpciones)) {
    return {
      A: rawOpciones[0] == null ? '' : String(rawOpciones[0]),
      B: rawOpciones[1] == null ? '' : String(rawOpciones[1]),
      C: rawOpciones[2] == null ? '' : String(rawOpciones[2]),
      D: rawOpciones[3] == null ? '' : String(rawOpciones[3])
    };
  }
  if (rawOpciones && typeof rawOpciones === 'object') {
    return {
      A: rawOpciones.A == null ? '' : String(rawOpciones.A),
      B: rawOpciones.B == null ? '' : String(rawOpciones.B),
      C: rawOpciones.C == null ? '' : String(rawOpciones.C),
      D: rawOpciones.D == null ? '' : String(rawOpciones.D)
    };
  }
  return { A: '', B: '', C: '', D: '' };
}

function mapCorrecta(rawCorrecta) {
  if (typeof rawCorrecta === 'number' && Number.isInteger(rawCorrecta)) {
    return LETTERS[rawCorrecta] || 'A';
  }
  if (typeof rawCorrecta === 'string') {
    const upper = rawCorrecta.trim().toUpperCase();
    if (LETTERS.includes(upper)) return upper;
    const numeric = parseInt(upper, 10);
    if (!Number.isNaN(numeric) && LETTERS[numeric]) {
      return LETTERS[numeric];
    }
  }
  return 'A';
}

function splitEscenarioPregunta(text) {
  const raw = String(text == null ? '' : text).trim();
  if (!raw) {
    return { escenario: '', pregunta: DEFAULT_PREGUNTA };
  }

  const regex = /[^.!?]+[.!?]+/g;
  const sentences = [];
  let match;
  while ((match = regex.exec(raw)) !== null) {
    sentences.push({ start: match.index, end: regex.lastIndex });
  }

  if (sentences.length > 1) {
    const last = sentences[sentences.length - 1];
    return {
      escenario: raw.slice(0, last.start).trim(),
      pregunta: raw.slice(last.start).trim()
    };
  }

  return { escenario: raw, pregunta: DEFAULT_PREGUNTA };
}

function normalizarCaso(raw, index, areaFallback) {
  const safeRaw = raw && typeof raw === 'object' ? raw : {};

  const area = mapArea(safeRaw.area || areaFallback);
  const nivel = mapNivel(safeRaw.dificultad);
  const opciones = mapOpciones(safeRaw.opciones);
  const correcta = mapCorrecta(safeRaw.correcta);
  const { escenario, pregunta } = splitEscenarioPregunta(safeRaw.caso);

  const id = safeRaw.id != null ? safeRaw.id : `${area}-${index + 1}`;
  const titulo = safeRaw.subtema
    ? String(safeRaw.subtema)
    : `Caso ${index + 1}`;
  const explicacion = safeRaw.explicacion
    ? String(safeRaw.explicacion)
    : '';

  return {
    id,
    profesorId: area,
    area,
    titulo,
    nivel,
    escenario,
    pregunta,
    opciones,
    correcta,
    explicacion
  };
}

async function loadAreaFiles(area, files, errores) {
  const exportName = AREA_EXPORTS[area];
  const collected = [];

  for (const file of files) {
    try {
      const mod = await import(file);
      const data = mod && mod[exportName];

      if (Array.isArray(data)) {
        collected.push(...data);
      } else if (data && typeof data === 'object') {
        collected.push(data);
      } else {
        errores.push(
          `[${area}] ${file}: export "${exportName}" no encontrado o vacío.`
        );
      }
    } catch (error) {
      const message =
        error && error.message ? error.message : String(error);
      errores.push(`[${area}] ${file}: ${message}`);
    }
  }

  return collected;
}

// Array vivo: se repuebla en cargarCasos(). Quien importe `CASOS`
// mantiene la misma referencia y ve las actualizaciones.
export const CASOS = [];

export async function cargarCasos() {
  const errores = [];
  const entries = Object.entries(AREA_FILES);

  const resultados = await Promise.all(
    entries.map(async ([area, files]) => {
      const data = await loadAreaFiles(area, files, errores);
      return { area, data };
    })
  );

  CASOS.length = 0;
  let globalIndex = 0;

  for (const { area, data } of resultados) {
    for (const raw of data) {
      CASOS.push(normalizarCaso(raw, globalIndex, area));
      globalIndex += 1;
    }
  }

  return { casos: CASOS, errores };
}

export function getCasosByProfesor(profesorId) {
  const target = mapArea(profesorId);
  return CASOS.filter(caso => caso.profesorId === target);
}

export function shuffleArray(arr) {
  const copy = Array.isArray(arr) ? [...arr] : [];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}