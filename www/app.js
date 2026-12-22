import { initNativeBackNavigation } from './js/native_back.js';
// app.js — MIC-II Chibi Pixel Quest (motor completo + Modo Estudio Guiado + Bitácora Persistente + Modo ¿Qué es?)
// Módulo ES limpio. Servidor local: http://localhost:3000/

import {
  PERSONAJES,
  NPC_STATE,
  STATE_TO_SPRITE,
  getPersonaje,
  getAllPersonajes
} from './personajes.js';

import {
  CASOS,
  cargarCasos,
  getCasosByProfesor,
  shuffleArray
} from './casos.js';

import {
  registrarError,
  obtenerErrores,
  exportarBitacoraPDF,
  borrarTodosLosErrores
} from './bitacora.js';

// ← NUEVO: modo "¿Qué es?" (glosario conceptual MIC-II)
import { initModoQueEs } from './js/modo_que_es.js';

// ===== ESTADO =====
const State = {
  menuMode: 'game', // 'game' | 'study'
  mode: 'area',     // 'area' | 'challenge'
  currentArea: null,
  currentCase: null,
  currentPersonaje: null,
  casosQueue: [],
  currentIndex: 0,
  answered: false,
  score: 0,
  streak: 0,
  isTypewriting: false,
  challengeTimerId: null,
  challengeDeadline: 0,
  challengeTimeLimit: 60,

  // Estudio guiado
  studyArea: null,
  studyData: null,
  studyCards: [],
  studyCardIndex: 0,
  studyIndexOpen: false,
  studyQuizActive: false,
  studyQuizApartado: null,
  studyQuizQuestions: [],
  studyQuizIndex: 0,
  studyQuizScore: 0,
  studyQuizStreak: 0,
  studyQuizAnsweredCount: 0
};

// ===== UTILIDADES =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const escapeHtml = (t) =>
  String(t == null ? '' : t)
    .replace(/&/g, '\x26amp;')
    .replace(/</g, '\x26lt;')
    .replace(/>/g, '\x26gt;')
    .replace(/\x22/g, '\x26quot;')
    .replace(/\x27/g, '\x26#39;');

const normalizeAreaKey = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const STUDY_KEY = 'mic_study_mastered_v1';
const getMasteredSet = () => { try { return new Set(JSON.parse(localStorage.getItem(STUDY_KEY) || '[]')); } catch { return new Set(); } };
const getCardUid = (pid, c, i) => (pid || 'a') + '::' + (c.id || c.apartado + '_' + i);
const toggleMastered = (uid) => { const s = getMasteredSet(); s.has(uid) ? s.delete(uid) : s.add(uid); localStorage.setItem(STUDY_KEY, JSON.stringify([...s])); return s.has(uid); };
const getStudyScale = () => { const v = Number(localStorage.getItem('mic_study_scale')); return v >= 0.85 && v <= 1.35 ? v : 1; };
const setStudyScale = (d) => { const n = Math.min(1.35, Math.max(0.85, +(getStudyScale() + d).toFixed(2))); localStorage.setItem('mic_study_scale', String(n)); const el = document.querySelector('#studyRightStage .study-card-content'); if (el) el.style.fontSize = n + 'rem'; };
function formatStudyContent(raw) {
  const lines = escapeHtml(raw || '').replace(/\r\n/g, '\n').split('\n');
  let out = '', ul = false;
  const lead = (l) => l.replace(/^([A-ZÁÉÍÓÚÑ0-9][^:]{2,45}:)(\s+)/, '<strong class="study-lead">$1</strong>$2');
  for (const r of lines) {
    const l = r.trim();
    if (!l) { if (ul) { out += '</ul>'; ul = false; } continue; }
    if (/^[•\-*]\s+/.test(l)) { if (!ul) { out += '<ul class="study-bullets">'; ul = true; } out += '<li>' + lead(l.replace(/^[•\-*]\s+/, '')) + '</li>'; }
    else { if (ul) { out += '</ul>'; ul = false; } out += (l.length <= 78 && /:$/.test(l)) ? '<h4 class="study-subhead">' + l + '</h4>' : '<p class="study-para">' + lead(l) + '</p>'; }
  }
  if (ul) out += '</ul>'; return out;
}

let audioCtx = null;
const playBeep = (freq = 440, dur = 80) => {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g);
    g.connect(audioCtx.destination);
    o.frequency.value = freq;
    o.type = 'square';
    g.gain.setValueAtTime(0.06, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur / 1000);
    o.start();
    o.stop(audioCtx.currentTime + dur / 1000);
  } catch (e) {}
};

const ALL_SCREENS = ['screenStart', 'screenProf', 'screenQuestion', 'screenStudy'];

const showScreen = (id) => {
  ALL_SCREENS.forEach((sid) => {
    const el = document.getElementById(sid);
    if (el) el.classList.remove('active');
  });
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
};

// ===== BITÁCORA PERSISTENTE DE ERRORES (localStorage + Modal + PDF) =====
const ErrorLog = {
  _mapArea(raw) {
    const k = String(raw || '').toLowerCase();
    if (k.includes('clin')) return 'Clínica';
    if (k.includes('comun')) return 'Comunitaria';
    if (k.includes('educ')) return 'Educacional';
    if (k.includes('lab')) return 'Laboral';
    return raw || 'General';
  },

  load() {
    return obtenerErrores();
  },

  count() {
    return obtenerErrores().length;
  },

  add(e) {
    const areaNombre = this._mapArea(e.area);
    const contenidoCompleto = [e.escenario, e.pregunta].filter(Boolean).join('\n\n');
    const esTiempo = e.reason === 'timeout' || e.selected === 'TIMEOUT';

    registrarError({
      id: e.casoId || e.id || 'SIN-ID',
      area: areaNombre,
      titulo: e.titulo || e.subtema || 'Pregunta sin título',
      contenido: contenidoCompleto,
      opcionMarcadaLetra: esTiempo ? null : (e.selected || '?'),
      opcionMarcadaTexto: esTiempo ? null : (e.selectedTexto || ''),
      porTiempo: esTiempo,
      opcionCorrectaLetra: e.correcta || '?',
      opcionCorrectaTexto: e.correctaTexto || '',
      justificacion: e.explicacion || 'Sin justificación registrada.'
    });

    this.updateUI();
  },

  clear() {
    borrarTodosLosErrores();
    this.updateUI();
  },

  updateUI() {
    const btn = document.getElementById('errorLogBtn');
    if (!btn) return;
    const n = this.count();
    btn.textContent = `⚠ ERRORES: ${n}`;
    btn.classList.toggle('has-errors', n > 0);
  }
};

function createErrorLogButton() {
  if (document.getElementById('errorLogBtn')) return;

  const btn = document.createElement('button');
  btn.id = 'errorLogBtn';
  btn.type = 'button';
  btn.className = 'error-log-btn';
  btn.title = 'Abrir bitácora persistente de errores';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openBitacoraModal();
  });

  document.body.appendChild(btn);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBitacoraModal();
  });

  ErrorLog.updateUI();
}

function openBitacoraModal(filtroArea = 'Todas') {
  closeBitacoraModal();

  const todos = obtenerErrores();
  const filtrados = filtroArea === 'Todas'
    ? todos
    : todos.filter((item) => item.area.toLowerCase() === filtroArea.toLowerCase());

  const modal = document.createElement('div');
  modal.id = 'bitacoraModal';
  modal.className = 'bitacora-modal';

  const areas = ['Todas', 'Clínica', 'Comunitaria', 'Educacional', 'Laboral'];
  const opcionesFiltro = areas
    .map((a) => `<option value="${a}" ${a === filtroArea ? 'selected' : ''}>${a}</option>`)
    .join('');

  const tarjetasHtml = filtrados.length
    ? filtrados.map((item, idx) => `
        <article class="error-card-pixel ${item.porTiempo ? 'por-tiempo' : ''}">
          <div class="error-card-titulo">
            #${idx + 1} · [${escapeHtml(item.area.toUpperCase())} · ${escapeHtml(item.id)}] ${escapeHtml(item.titulo)}
            <span style="float:right; font-size:0.78rem; color:#94a3b8;">${escapeHtml(item.fecha)}</span>
          </div>
          <div class="error-card-contenido">${escapeHtml(item.contenido).replace(/\n/g, '<br>')}</div>
          <div class="error-card-marcada">
            ${item.porTiempo ? '⏰' : '✗'} Marcada: ${escapeHtml(item.marcada)}
          </div>
          <div class="error-card-correcta">
            ✓ Correcta: ${escapeHtml(item.correcta)}
          </div>
          <div class="error-card-justificacion">
            <strong>Justificación:</strong> ${escapeHtml(item.justificacion)}
          </div>
        </article>
      `).join('')
    : `<div style="text-align:center; color:#94a3b8; padding:40px 16px;">
         No hay errores registrados en <strong>${escapeHtml(filtroArea)}</strong>.<br>
         Tus fallos y tiempos agotados se guardarán aquí automáticamente.
       </div>`;

  modal.innerHTML = `
    <div class="bitacora-panel">
      <div class="bitacora-header">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="color:#f8fafc; font-size:1rem;">📖 BITÁCORA DE ERRORES (${filtrados.length})</strong>
          <select id="bitacoraFiltroSelect" style="background:#0f172a; color:#e2e8f0; border:2px solid #475569; padding:4px 8px; border-radius:4px;">
            ${opcionesFiltro}
          </select>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" id="btnExportarPdf" style="background:#0284c7; color:#fff; border:none; padding:6px 10px; border-radius:4px; font-weight:700; cursor:pointer;">
            📄 Exportar PDF
          </button>
          <button type="button" id="btnLimpiarBitacora" style="background:#b91c1c; color:#fff; border:none; padding:6px 10px; border-radius:4px; font-weight:700; cursor:pointer;">
            🗑 Borrar todo
          </button>
          <button type="button" id="btnCerrarBitacora" style="background:#334155; color:#fff; border:none; padding:6px 10px; border-radius:4px; font-weight:700; cursor:pointer;">
            ✕ Cerrar
          </button>
        </div>
      </div>
      <div class="bitacora-lista">
        ${tarjetasHtml}
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('bitacoraFiltroSelect').addEventListener('change', (e) => {
    openBitacoraModal(e.target.value);
  });

  document.getElementById('btnExportarPdf').addEventListener('click', () => {
    exportarBitacoraPDF(filtroArea);
  });

  document.getElementById('btnLimpiarBitacora').addEventListener('click', () => {
    if (ErrorLog.count() === 0) return;
    if (confirm('¿Seguro que deseas borrar TODOS los errores guardados? No se borrarán nunca a menos que confirmes aquí.')) {
      ErrorLog.clear();
      playBeep(300, 100);
      openBitacoraModal(filtroArea);
    }
  });

  document.getElementById('btnCerrarBitacora').addEventListener('click', closeBitacoraModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBitacoraModal();
  });
}

function closeBitacoraModal() {
  const modal = document.getElementById('bitacoraModal');
  if (modal) modal.remove();
}

// ===== FULLSCREEN =====
function setupFullscreen() {
  if (window.Capacitor && window.Capacitor.isNativePlatform()) return;
  if (document.getElementById('fsBtn')) return;
  const btn = document.createElement('button');
  btn.id = 'fsBtn';
  btn.type = 'button';
  btn.className = 'fullscreen-btn';
  btn.title = 'Pantalla completa';
  btn.innerHTML = '⛶';
  btn.addEventListener('click', toggleFullscreen);
  document.body.appendChild(btn);
  document.addEventListener('fullscreenchange', syncFsButton);
  document.addEventListener('webkitfullscreenchange', syncFsButton);
  syncFsButton();
}

async function toggleFullscreen() {
  try {
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (isFs) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } else {
      const el = document.documentElement;
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else alert('Tu navegador no soporta pantalla completa. Prueba con F11.');
    }
  } catch (err) {
    console.warn('Fullscreen error:', err);
  }
}

function syncFsButton() {
  const btn = document.getElementById('fsBtn');
  if (!btn) return;
  const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  btn.classList.toggle('is-fullscreen', isFs);
  btn.title = isFs ? 'Salir de pantalla completa' : 'Pantalla completa';
}

// ===== BOTONES DE INICIO (MISMO ESTILO .pixel-btn) =====
function setupStartButtons() {
  const btnStart = $('#btnStart');
  if (!btnStart) return;

  btnStart.classList.add('pixel-btn', 'accent', 'btn-lg');

  let group = document.querySelector('.start-actions');
  if (!group) {
    group = document.createElement('div');
    group.className = 'start-actions';
    btnStart.parentNode.insertBefore(group, btnStart);
    group.appendChild(btnStart);
  }

  let btnChallenge = document.getElementById('btnChallenge');
  if (!btnChallenge) {
    btnChallenge = document.createElement('button');
    btnChallenge.id = 'btnChallenge';
    btnChallenge.type = 'button';
    btnChallenge.innerHTML = '⏱ MODO DESAFÍO';
    btnChallenge.title = 'Casos aleatorios de todas las áreas · 60 segundos por caso';
    btnChallenge.className = 'pixel-btn mint btn-lg';
    btnChallenge.addEventListener('click', () => {
      playBeep(600, 100);
      State.menuMode = 'game';
      startChallengeMode();
    });
    group.appendChild(btnChallenge);
  } else {
    btnChallenge.className = 'pixel-btn mint btn-lg';
    if (btnChallenge.parentNode !== group) group.appendChild(btnChallenge);
  }

  let btnStudy = document.getElementById('btnStudy');
  if (!btnStudy) {
    btnStudy = document.createElement('button');
    btnStudy.id = 'btnStudy';
    btnStudy.type = 'button';
    btnStudy.innerHTML = '📖 ESTUDIO GUIADO';
    btnStudy.title = 'Tarjetas de estudio por apartado y evaluación al final de cada sección';
    btnStudy.className = 'pixel-btn accent btn-lg';
    btnStudy.addEventListener('click', () => {
      playBeep(580, 100);
      State.menuMode = 'study';
      showScreen('screenProf');
      updateProfScreenTexts();
      renderProfessors();
    });
    group.appendChild(btnStudy);
  } else {
    btnStudy.className = 'pixel-btn accent btn-lg';
    if (btnStudy.parentNode !== group) group.appendChild(btnStudy);
  }
}

function updateProfScreenTexts() {
  const h2 = document.querySelector('#screenProf h2');
  const sub = document.querySelector('#screenProf .bar-sub');
  if (State.menuMode === 'study') {
    if (h2) h2.textContent = 'SELECCIONA PROFESOR PARA ESTUDIO GUIADO';
    if (sub) sub.textContent = 'CADA ÁREA ABRE SUS TARJETAS DE ESTUDIO Y EVALUACIÓN POR APARTADO';
  } else {
    if (h2) h2.textContent = 'SELECCIONA TU PROFESOR GUÍA';
    if (sub) sub.textContent = 'AL ELEGIR UN ÁREA COMENZARÁN SUS 50 CASOS EN ORDEN ALEATORIO';
  }
}

// ===== PILL DE TIEMPO =====
function injectTimerPill() {
  if (document.getElementById('hudTimerPill')) return;
  const hud = document.querySelector('#screenQuestion .hud-inline');
  if (!hud) return;
  const pill = document.createElement('div');
  pill.id = 'hudTimerPill';
  pill.className = 'hud-pill timer-pill';
  pill.style.display = 'none';
  pill.innerHTML = '⏱ <span id="hudTimer">60</span>s';
  hud.insertBefore(pill, hud.firstChild);
}

// ===== FIX SCROLL: forwarder de rueda/trackpad =====
function installWheelForwarder() {
  const isScrollableY = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    const oy = cs.overflowY;
    return (
      (oy === 'auto' || oy === 'scroll' || oy === 'overlay') &&
      el.scrollHeight > el.clientHeight + 1
    );
  };

  const canScrollInDir = (el, dy) => {
    if (!el) return false;
    if (dy > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    if (dy < 0) return el.scrollTop > 1;
    return false;
  };

  document.addEventListener(
    'wheel',
    (e) => {
      if (e.defaultPrevented) return;
      if (Math.abs(e.deltaY) < 0.1) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const screen = e.target && e.target.closest ? e.target.closest('.screen') : null;
      if (!screen) return;

      const dy = e.deltaY;

      let inner = null;
      let node = e.target;
      while (node && node !== document.body && node !== document.documentElement) {
        if (isScrollableY(node)) {
          inner = node;
          break;
        }
        node = node.parentElement;
      }
      if (inner && canScrollInDir(inner, dy)) return;

      const screenCs = getComputedStyle(screen);
      const screenIsScrollable =
        (screenCs.overflowY === 'auto' ||
          screenCs.overflowY === 'scroll' ||
          screenCs.overflowY === 'overlay') &&
        screen.scrollHeight > screen.clientHeight + 1;

      const main = screenIsScrollable
        ? screen
        : document.scrollingElement || document.documentElement || document.body;

      if (canScrollInDir(main, dy)) {
        e.preventDefault();
        main.scrollTop += dy;
      }
    },
    { passive: false }
  );
}

// ===== SPRITE PROCESSOR =====
class SpriteProcessor {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    this.spriteCache = new Map();
  }
  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Error cargando ${src}`));
      img.src = src;
    });
  }
  removeWhiteBackground(imageData, tolerance = 234) {
    const { data, width, height } = imageData;
    const visited = new Uint8Array(width * height);
    const isBackground = new Uint8Array(width * height);
    const queue = [];
    const isWhite = (x, y) => {
      const idx = (y * width + x) * 4;
      return data[idx] > tolerance && data[idx + 1] > tolerance && data[idx + 2] > tolerance;
    };
    for (const [x, y] of [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]]) {
      if (isWhite(x, y)) queue.push([x, y]);
    }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (queue.length) {
      const [x, y] = queue.pop();
      const pos = y * width + x;
      if (visited[pos]) continue;
      visited[pos] = 1;
      if (!isWhite(x, y)) continue;
      isBackground[pos] = 1;
      for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited[ny * width + nx]) {
          queue.push([nx, ny]);
        }
      }
    }
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pos = y * width + x;
        if (!isBackground[pos]) continue;
        const idx = pos * 4;
        let bR = 0, bG = 0, bB = 0, bN = 0;
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const nPos = ny * width + nx;
            if (!isBackground[nPos]) {
              const nIdx = nPos * 4;
              bR += data[nIdx]; bG += data[nIdx + 1]; bB += data[nIdx + 2]; bN++;
            }
          }
        }
        if (bN > 0) {
          data[idx] = Math.round(bR / bN);
          data[idx + 1] = Math.round(bG / bN);
          data[idx + 2] = Math.round(bB / bN);
          data[idx + 3] = 180;
        } else {
          data[idx + 3] = 0;
        }
      }
    }
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pos = y * width + x;
        if (isBackground[pos]) continue;
        let adjBg = false;
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && isBackground[ny * width + nx]) {
            adjBg = true; break;
          }
        }
        if (!adjBg) continue;
        const idx = pos * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum > 155) {
          const lightFactor = Math.min(1, (lum - 155) / 100);
          const newAlpha = Math.round(255 * (1 - lightFactor * 0.92));
          data[idx + 3] = Math.min(data[idx + 3], newAlpha);
        }
      }
    }
    return imageData;
  }
  async processSprite(src) {
    const img = await this.loadImage(src);
    const maxDim = 512;
    let { width, height } = img;
    if (width > maxDim || height > maxDim) {
      const scale = Math.min(maxDim / width, maxDim / height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx.clearRect(0, 0, width, height);
    this.ctx.drawImage(img, 0, 0, width, height);
    let imageData = this.ctx.getImageData(0, 0, width, height);
    imageData = this.removeWhiteBackground(imageData);
    this.ctx.putImageData(imageData, 0, 0);
    return this.canvas.toDataURL('image/png');
  }
  async preloadAll() {
    const tasks = [];
    getAllPersonajes().forEach((p) => {
      Object.entries(p.sprites).forEach(([key, src]) => {
        tasks.push(
          this.processSprite(src)
            .then((dataUrl) => this.spriteCache.set(`${p.id}_${key}`, dataUrl))
            .catch(() => {})
        );
      });
    });
    await Promise.all(tasks);
  }
  getSprite(key) {
    return this.spriteCache.get(key);
  }
}
const spriteProcessor = new SpriteProcessor();

// ===== BACKDROPS =====
const BACKDROP_IMAGES = {
  clinico: 'assets/sprites/Fondo_Clinico.jpeg',
  comunitaria: 'assets/sprites/Fondo_Comunitaria.jpeg',
  educacional: 'assets/sprites/Fondo_Educacional.jpeg',
  laboral: 'assets/sprites/Fondo_Laboral.jpeg'
};
const BACKDROP_FALLBACK = {
  clinico: 'linear-gradient(180deg, #3d2817 0%, #1a1a2e 100%)',
  comunitaria: 'linear-gradient(180deg, #3a2010 0%, #0a0505 100%)',
  educacional: 'linear-gradient(180deg, #5a8a3a 0%, #1a2e1a 100%)',
  laboral: 'linear-gradient(180deg, #0a1428 0%, #1a1a2e 100%)'
};
const _backdropAvailable = {};

async function preloadBackdrops() {
  const entries = Object.entries(BACKDROP_IMAGES);
  await Promise.all(
    entries.map(
      ([area, src]) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            _backdropAvailable[area] = src;
            resolve();
          };
          img.onerror = () => {
            const png = src.replace(/\.jpeg$/, '.png');
            const img2 = new Image();
            img2.onload = () => {
              _backdropAvailable[area] = png;
              resolve();
            };
            img2.onerror = () => resolve();
            img2.src = png;
          };
          img.src = src;
        })
    )
  );
}

function setStageBackdrop(areaId, scope = document) {
  const root = typeof scope === 'string' ? document.querySelector(scope) : scope;
  const backdrop = root ? root.querySelector('.stage-backdrop') : document.querySelector('.stage-backdrop');
  if (!backdrop) return;
  backdrop.setAttribute('data-area', areaId);
  backdrop.innerHTML = '';
  const src = _backdropAvailable[areaId];
  const fallback = BACKDROP_FALLBACK[areaId] || 'linear-gradient(180deg, #1a1a2e, #0a0a14)';
  if (src) {
    backdrop.style.background = `url('${src}') center/cover no-repeat, ${fallback}`;
  } else {
    backdrop.style.background = fallback;
  }
}

// ===== PARTÍCULAS =====
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.w = 0;
    this.h = 0;
    this.dirty = false;
    this.resize();
  }
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  emit(cfg) {
    const {
      x, y, count = 1, type = 'sparkle',
      speed = [30, 110], size = [3, 7], life = [0.5, 1.2],
      spread = Math.PI * 2, angle = -Math.PI / 2, gravity = 60,
      colors = ['#f9c74f', '#ffe066', '#ffffff']
    } = cfg;
    for (let i = 0; i < count; i++) {
      const a = angle + (Math.random() - 0.5) * spread;
      const sp = speed[0] + Math.random() * (speed[1] - speed[0]);
      this.particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        g: gravity,
        life: 0,
        maxLife: life[0] + Math.random() * (life[1] - life[0]),
        size: size[0] + Math.random() * (size[1] - size[0]),
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 8
      });
      if (this.particles.length > 250) this.particles.shift();
    }
    this.dirty = true;
  }
  update(dt) {
    if (this.particles.length === 0 && !this.dirty) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.rotSpeed * dt;
      const t = p.life / p.maxLife;
      const alpha = 1 - Math.pow(t, 1.6);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.type === 'sparkle') this.drawStar(ctx, 0, 0, p.size, p.size * 0.38, 4);
      else if (p.type === 'confetti') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      else if (p.type === 'smoke') {
        const r = p.size * (0.6 + t * 1.6);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'drop') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (this.particles.length === 0) this.dirty = false;
  }
  drawStar(ctx, cx, cy, outer, inner, points) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (Math.PI * i) / points - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
}

// ===== NPC VIVO =====
const MOOD = {
  CALM: 'calm',
  FOCUSED: 'focused',
  HAPPY: 'happy',
  WORRIED: 'worried',
  WAITING: 'waiting',
  CELEBRATING: 'celebrating'
};
const SMOKE_CHARACTERS = new Set(['clinico']);

class LivingNPC {
  constructor(personaje, spriteEl) {
    this.personaje = personaje;
    this.spriteEl = spriteEl;
    this.stage = spriteEl.closest('.sprite-stage') || spriteEl.parentElement;
    this.leftStage = this.stage.closest('.left-stage') || this.stage.parentElement;

    this.shadow = document.createElement('div');
    this.shadow.className = 'sprite-shadow';
    this.stage.insertBefore(this.shadow, spriteEl);

    this.stack = document.createElement('div');
    this.stack.className = 'sprite-stack';
    this.stage.insertBefore(this.stack, spriteEl);
    this.stack.appendChild(spriteEl);

    spriteEl.style.transform = 'none';
    spriteEl.style.animation = 'none';
    spriteEl.classList.add('npc-layer-a');
    this.layerA = spriteEl;

    this.layerB = document.createElement('img');
    this.layerB.className = 'npc-sprite-hero npc-layer-b';
    this.layerB.alt = '';
    this.stack.appendChild(this.layerB);

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'particle-canvas';
    this.stage.appendChild(this.canvas);
    this.particles = new ParticleSystem(this.canvas);

    this.currentState = NPC_STATE.IDLE;
    this.currentSrc = '';
    this.mood = MOOD.CALM;
    this.moodUntil = 0;
    this.energy = 0.7;
    this.streak = 0;
    this.isTalking = false;
    this.optionHover = false;
    this.lastUserActionAt = performance.now();
    this.phase = Math.random() * Math.PI * 2;
    this.lastFrame = performance.now();
    this.rafId = null;
    this.ticTimer = null;
    this.isAnimating = false;
    this.oneShot = null;
    this.intro = null;
    this._fadeTimer = null;

    const now = performance.now();
    this.nextMicro = {
      blink: now + 2800 + Math.random() * 4000,
      glance: now + 5000 + Math.random() * 6000,
      shift: now + 4000 + Math.random() * 5000,
      hop: now + 9000 + Math.random() * 8000,
      smoke: now + 1500 + Math.random() * 2500
    };
    this.activeMicro = { blink: 0, glance: 0, shift: 0, hop: 0 };
    this.glanceDir = Math.random() < 0.5 ? -1 : 1;

    this._onResize = () => this.particles.resize();
    window.addEventListener('resize', this._onResize);
  }

  getPlateStatusEl() {
    return this.leftStage ? this.leftStage.querySelector('.npc-plate-status') : $('#npcPlateStatus');
  }

  getPlateNameEl() {
    return this.leftStage ? this.leftStage.querySelector('.npc-plate-name') : $('#npcPlateName');
  }

  setState(state, statusLabel = null) {
    this.currentState = state;
    const spriteKey = STATE_TO_SPRITE[state] || 'base';
    const cached = spriteProcessor.getSprite(`${this.personaje.id}_${spriteKey}`);
    const targetSrc = cached || this.personaje.sprites[spriteKey];
    if (targetSrc && this.currentSrc !== targetSrc) this.crossFadeTo(targetSrc);
    if (statusLabel) {
      const el = this.getPlateStatusEl();
      if (el) el.textContent = statusLabel;
    }
  }

  setPersonaje(newPersonaje) {
    if (!newPersonaje || newPersonaje.id === this.personaje.id) return;
    if (this._fadeTimer) {
      clearTimeout(this._fadeTimer);
      this._fadeTimer = null;
      this.layerB.classList.remove('visible');
    }
    this.personaje = newPersonaje;
    this.currentSrc = '';
    const plateName = this.getPlateNameEl();
    if (plateName) plateName.textContent = newPersonaje.nombre;
    document.documentElement.style.setProperty('--area-color', newPersonaje.color);
    this.setState(this.currentState);
    setTimeout(() => this.particles.resize(), 60);
  }

  crossFadeTo(src) {
    if (!src || src === this.currentSrc) return;
    if (this._fadeTimer) {
      clearTimeout(this._fadeTimer);
      this._fadeTimer = null;
      this.layerB.classList.remove('visible');
    }
    if (!this.currentSrc) {
      this.layerA.src = src;
      this.currentSrc = src;
      return;
    }
    this.layerB.src = src;
    void this.layerB.offsetWidth;
    this.layerB.classList.add('visible');
    this._fadeTimer = setTimeout(() => {
      this.layerA.src = src;
      this.currentSrc = src;
      this.layerB.classList.remove('visible');
      this._fadeTimer = null;
    }, 150);
  }

  start() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this._lastFrame = performance.now();
    this.setState(NPC_STATE.IDLE, 'Analizando caso...');
    this.intro = { start: performance.now(), duration: 550 };
    this.loop();
    this.scheduleTics();
  }

  stop() {
    this.isAnimating = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.ticTimer) clearTimeout(this.ticTimer);
    if (this._fadeTimer) clearTimeout(this._fadeTimer);
    this.rafId = null;
    this.ticTimer = null;
    this.oneShot = null;
    this.intro = null;
    this._fadeTimer = null;
    window.removeEventListener('resize', this._onResize);

    if (this.shadow && this.shadow.parentNode) this.shadow.parentNode.removeChild(this.shadow);
    if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    if (this.stack && this.stack.parentNode) {
      const stackParent = this.stack.parentNode;
      if (this.layerA && this.layerA.parentNode === this.stack) {
        stackParent.insertBefore(this.layerA, this.stack);
      }
      stackParent.removeChild(this.stack);
    }
    if (this.layerA) {
      this.layerA.classList.remove('npc-layer-a');
      this.layerA.style.transform = '';
      this.layerA.style.animation = '';
      this.layerA.style.opacity = '';
    }
  }

  reactCorrect() {
    this.mood = MOOD.HAPPY;
    this.moodUntil = performance.now() + 1200;
    this.energy = Math.min(1, this.energy + 0.25);
    this.lastUserActionAt = performance.now();
    this.setState(NPC_STATE.HAPPY, '¡Excelente criterio técnico!');
    this.playJump();
    this.flash('green');
    this.spawnSparkles();
  }

  reactIncorrect() {
    this.mood = MOOD.WORRIED;
    this.moodUntil = performance.now() + 1400;
    this.energy = Math.max(0.2, this.energy - 0.2);
    this.lastUserActionAt = performance.now();
    this.setState(NPC_STATE.WORRIED, 'Revisemos este punto clave...');
    this.playShake();
    this.flash('red');
    this.spawnDrops();
  }

  reactStreak(count) {
    this.streak = count;
    if (count >= 3) {
      this.mood = MOOD.CELEBRATING;
      this.moodUntil = performance.now() + 1500;
      this.playJump(true);
      this.spawnConfetti();
      this.stack.classList.add('streak-glow');
    }
    if (count >= 5) this.spawnFire();
  }

  reactNextCase() {
    this.lastUserActionAt = performance.now();
    this.energy = Math.min(1, this.energy + 0.08);
    this.stack.classList.remove('streak-glow');
    this.oneShot = null;
    this.activeMicro.blink = 0.01;
  }

  reactHoverOption(isHover) {
    this.optionHover = isHover;
    if (isHover) {
      this.lastUserActionAt = performance.now();
      this.energy = Math.min(1, this.energy + 0.04);
    }
  }

  setTalking(isTalking) {
    this.isTalking = isTalking;
    if (isTalking) this.setState(NPC_STATE.TALKING);
  }

  flash(color) {
    const cls = color === 'red' ? 'flash-red' : 'flash-green';
    this.stack.classList.remove('flash-red', 'flash-green');
    void this.stack.offsetWidth;
    this.stack.classList.add(cls);
    setTimeout(() => this.stack.classList.remove(cls), 500);
  }

  playJump(celebrate = false) {
    const cfg = this.personaje.personalidad.saltoAcierto || {
      y: -16, scaleY: 1.05, duracion: 420
    };
    this.oneShot = {
      type: 'jump',
      start: performance.now(),
      duracion: cfg.duracion * (celebrate ? 1.5 : 1),
      y: cfg.y * (celebrate ? 1.4 : 1),
      scaleY: cfg.scaleY + (celebrate ? 0.03 : 0)
    };
  }

  playShake() {
    const cfg = this.personaje.personalidad.sacudidaError || {
      amplitud: 9, duracion: 480, amortiguacion: 0.8
    };
    this.oneShot = {
      type: 'shake',
      start: performance.now(),
      duracion: cfg.duracion,
      amplitud: cfg.amplitud,
      amortiguacion: cfg.amortiguacion
    };
  }

  getSpriteCenter() {
    const sr = this.stack.getBoundingClientRect();
    const cr = this.canvas.getBoundingClientRect();
    return {
      x: sr.left + sr.width / 2 - cr.left,
      y: sr.top + sr.height / 2 - cr.top
    };
  }

  spawnSparkles() {
    const c = this.getSpriteCenter();
    this.particles.emit({
      x: c.x, y: c.y, count: 18, type: 'sparkle',
      speed: [50, 130], size: [3, 7], life: [0.6, 1.1],
      colors: ['#f9c74f', '#ffe066', '#ffffff', '#00bfa5']
    });
  }
  spawnConfetti() {
    const c = this.getSpriteCenter();
    this.particles.emit({
      x: c.x, y: c.y - 20, count: 30, type: 'confetti',
      speed: [80, 180], size: [5, 10], life: [1.0, 1.8],
      spread: Math.PI * 1.2, angle: -Math.PI / 2, gravity: 100,
      colors: ['#f9c74f', '#e94560', '#00bfa5', '#9400D3', '#ffffff']
    });
  }
  spawnDrops() {
    const c = this.getSpriteCenter();
    this.particles.emit({
      x: c.x, y: c.y - 10, count: 10, type: 'drop',
      speed: [40, 100], size: [3, 5], life: [0.7, 1.2],
      spread: Math.PI * 0.8, angle: -Math.PI / 2, gravity: 260,
      colors: ['#e94560', '#ff6b6b', '#ffaaaa']
    });
  }
  spawnFire() {
    const c = this.getSpriteCenter();
    this.particles.emit({
      x: c.x, y: c.y + 20, count: 24, type: 'ember',
      speed: [50, 120], size: [3, 6], life: [0.8, 1.4],
      spread: Math.PI * 0.4, angle: -Math.PI / 2, gravity: -30,
      colors: ['#ff6b1a', '#ffb800', '#ffe066']
    });
  }
  spawnSmoke() {
    const sr = this.stack.getBoundingClientRect();
    const cr = this.canvas.getBoundingClientRect();
    const x = sr.left + sr.width * 0.78 - cr.left;
    const y = sr.top + sr.height * 0.32 - cr.top;
    this.particles.emit({
      x, y, count: 3, type: 'smoke',
      speed: [8, 22], size: [6, 12], life: [1.6, 2.6],
      spread: Math.PI * 0.15, angle: -Math.PI / 2, gravity: -12,
      colors: ['rgba(200,200,220,0.55)', 'rgba(180,180,200,0.4)']
    });
  }

  updateMicroBehaviors(now) {
    const next = this.nextMicro;
    const active = this.activeMicro;
    if (now > next.blink && active.blink === 0) {
      active.blink = 0.01;
      next.blink = now + 3000 + Math.random() * 4500;
    }
    if (now > next.glance && active.glance === 0) {
      active.glance = 0.01;
      this.glanceDir = Math.random() < 0.5 ? -1 : 1;
      next.glance = now + 5000 + Math.random() * 6000;
    }
    if (now > next.shift && active.shift === 0) {
      active.shift = 0.01;
      next.shift = now + 5000 + Math.random() * 5000;
    }
    if (now > next.hop && active.hop === 0 && this.mood === MOOD.CALM) {
      active.hop = 0.01;
      next.hop = now + 10000 + Math.random() * 9000;
    }
    if (now > next.smoke && SMOKE_CHARACTERS.has(this.personaje.id) && this.mood !== MOOD.WORRIED) {
      this.spawnSmoke();
      next.smoke = now + 2200 + Math.random() * 1800;
    }
  }

  scheduleTics() {
    if (!this.isAnimating) return;
    this.ticTimer = setTimeout(() => {
      if (this.currentState === NPC_STATE.IDLE && !State.answered) {
        const isStudy = this.leftStage && this.leftStage.closest('#screenStudy');
        this.setState(
          NPC_STATE.THINKING,
          isStudy ? 'Repasando contigo...' : 'Evaluando criterios...'
        );
        setTimeout(() => {
          if (this.currentState === NPC_STATE.THINKING && !State.answered) {
            this.setState(
              NPC_STATE.IDLE,
              isStudy ? 'Sigue leyendo con calma...' : 'Esperando tu decisión...'
            );
          }
        }, 1100);
      }
      this.scheduleTics();
    }, 3200 + Math.random() * 2600);
  }

  loop = () => {
    if (!this.isAnimating) return;
    const now = performance.now();
    let dt = (now - this.lastFrame) / 1000;
    if (dt > 0.1) dt = 0.1;
    this.lastFrame = now;

    const sinceAction = now - this.lastUserActionAt;
    if (sinceAction > 6000) this.energy = Math.max(0.25, this.energy - dt * 0.05);
    if (sinceAction > 12000 && this.mood === MOOD.CALM) this.mood = MOOD.WAITING;
    else if (this.mood === MOOD.WAITING && sinceAction < 5000) this.mood = MOOD.CALM;

    if (
      (this.mood === MOOD.HAPPY ||
        this.mood === MOOD.WORRIED ||
        this.mood === MOOD.CELEBRATING) &&
      now > this.moodUntil
    ) {
      this.mood = MOOD.CALM;
    }

    this.phase += dt * (1.1 + this.energy * 0.9 + (this.mood === MOOD.CELEBRATING ? 1.5 : 0));

    const rawBreathe =
      Math.sin(this.phase) * 0.55 +
      Math.sin(this.phase * 0.73 + 1.2) * 0.3 +
      Math.sin(this.phase * 1.31) * 0.15;
    const breathe = rawBreathe > 0 ? Math.pow(rawBreathe, 0.85) : -Math.pow(-rawBreathe, 1.15);

    const { idleAmplitud, squashStretch } = this.personaje.personalidad;
    let extraX = 0, extraY = 0;
    let floatY = breathe * idleAmplitud * 0.28;
    let scaleY = 1 + breathe * squashStretch * 3.0;
    let scaleX = 1 / scaleY;
    let rotDeg = Math.sin(this.phase * 0.35) * 1.3;

    if (this.mood === MOOD.HAPPY) {
      floatY -= 2;
      scaleY += 0.02;
    } else if (this.mood === MOOD.WORRIED) {
      floatY += 3;
      rotDeg += Math.sin(this.phase * 2) * 0.6;
    } else if (this.mood === MOOD.CELEBRATING) {
      floatY -= Math.abs(Math.sin(this.phase * 3)) * 4;
    } else if (this.mood === MOOD.WAITING) {
      extraX += Math.sin(now / 300) * 2;
      rotDeg += Math.sin(now / 400) * 1;
    }

    if (this.optionHover) {
      rotDeg += 1.6;
      extraX += 1.5;
    }

    this.updateMicroBehaviors(now);

    if (this.activeMicro.blink > 0) {
      const p = this.activeMicro.blink;
      const curve = Math.sin(p * Math.PI);
      scaleY *= 1 - curve * 0.06;
      scaleX /= 1 - curve * 0.06;
      this.activeMicro.blink = Math.min(1, p + dt * 8);
      if (this.activeMicro.blink >= 1) this.activeMicro.blink = 0;
    }
    if (this.activeMicro.glance > 0) {
      const p = this.activeMicro.glance;
      const curve = Math.sin(p * Math.PI);
      rotDeg += this.glanceDir * curve * 3.5;
      extraX += this.glanceDir * curve * 2;
      this.activeMicro.glance = Math.min(1, p + dt * 2.5);
      if (this.activeMicro.glance >= 1) this.activeMicro.glance = 0;
    }
    if (this.activeMicro.shift > 0) {
      const p = this.activeMicro.shift;
      const curve = Math.sin(p * Math.PI);
      extraX += Math.sin(p * Math.PI * 2) * 5 * curve;
      rotDeg += Math.sin(p * Math.PI * 2) * 1.2 * curve;
      this.activeMicro.shift = Math.min(1, p + dt * 1.2);
      if (this.activeMicro.shift >= 1) this.activeMicro.shift = 0;
    }
    if (this.activeMicro.hop > 0) {
      const p = this.activeMicro.hop;
      const curve = Math.sin(p * Math.PI);
      extraY -= curve * 9;
      scaleY *= 1 + curve * 0.03;
      this.activeMicro.hop = Math.min(1, p + dt * 3);
      if (this.activeMicro.hop >= 1) this.activeMicro.hop = 0;
    }

    if (this.isTalking) {
      const talkPhase = (now / 1000) * 12;
      const bob = Math.abs(Math.sin(talkPhase));
      floatY += bob * 1.5;
      scaleY += bob * 0.008;
    }

    if (this.intro) {
      const t = (now - this.intro.start) / this.intro.duration;
      if (t >= 1) this.intro = null;
      else {
        const c1 = 1.70158, c3 = c1 + 1;
        const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        const factor = 0.3 + 0.7 * eased;
        scaleX *= factor;
        scaleY *= factor;
        extraY += (1 - eased) * 40;
      }
    }

    if (this.oneShot) {
      const elapsed = now - this.oneShot.start;
      const t = elapsed / this.oneShot.duracion;
      if (t >= 1) this.oneShot = null;
      else if (this.oneShot.type === 'jump') {
        const T = this.oneShot;
        if (t < 0.12) {
          const a = t / 0.12;
          scaleY *= 1 - 0.09 * a;
          extraY += 2 * a;
        } else if (t < 0.88) {
          const air = (t - 0.12) / 0.76;
          const curve = Math.sin(air * Math.PI);
          extraY += T.y * curve;
          scaleY *= 1 + (T.scaleY - 1) * curve;
        } else {
          const land = (t - 0.88) / 0.12;
          const lc = Math.sin(land * Math.PI);
          scaleY *= 1 - 0.08 * lc;
          extraY += 2 * lc;
        }
      } else if (this.oneShot.type === 'shake') {
        const T = this.oneShot;
        const decay = Math.pow(1 - t, T.amortiguacion);
        const freq = 14;
        extraX += Math.sin(t * Math.PI * freq) * T.amplitud * decay;
        rotDeg += Math.sin(t * Math.PI * freq) * (T.amplitud * 0.14) * decay;
      }
    }

    this.stack.style.transform =
      `translate3d(${extraX.toFixed(2)}px, ${(floatY + extraY).toFixed(2)}px, 0) ` +
      `rotate(${rotDeg.toFixed(3)}deg) ` +
      `scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

    const jumpHeight = Math.max(0, -(floatY + extraY));
    const jumpFactor = Math.min(1, jumpHeight / 80);
    const shadowScale = 1 - jumpFactor * 0.55;
    this.shadow.style.transform = `translateX(-50%) scale(${shadowScale.toFixed(3)})`;
    this.shadow.style.opacity = String(0.55 * (1 - jumpFactor * 0.7));

    this.particles.update(dt);
    this.rafId = requestAnimationFrame(this.loop);
  };
}

let npcAnimator = null;

function cleanupNpcStage(scope = document) {
  const root = typeof scope === 'string' ? document.querySelector(scope) : scope;
  if (!root) return;
  const stage = root.querySelector('.sprite-stage');
  if (!stage) return;
  const spriteImg = stage.querySelector('img');
  if (!spriteImg) return;
  if (spriteImg.parentElement !== stage) stage.appendChild(spriteImg);
  stage.querySelectorAll('.sprite-stack, .sprite-shadow, .particle-canvas').forEach((el) => el.remove());
  spriteImg.classList.remove('npc-layer-a', 'npc-layer-b');
  spriteImg.style.transform = '';
  spriteImg.style.animation = '';
  spriteImg.style.opacity = '';
}

// ===== PROFESORES =====
function renderProfessors() {
  const profGrid = $('#profGrid');
  if (!profGrid) return;
  profGrid.innerHTML = '';
  getAllPersonajes().forEach((p) => {
    const count = getCasosByProfesor(p.id).length;
    const card = document.createElement('div');
    card.className = 'prof-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'listitem');
    const spriteSrc = spriteProcessor.getSprite(`${p.id}_base`) || p.sprites.base;
    const badgeText = State.menuMode === 'study' ? 'ESTUDIO GUIADO' : `${count} CASOS`;
    card.innerHTML = `
      <div class="prof-sprite-wrapper" style="border-color: ${p.color}">
        <img class="prof-sprite" src="${spriteSrc}" alt="${escapeHtml(p.nombre)}">
      </div>
      <div class="prof-name">${escapeHtml(p.nombre)}</div>
      <div class="prof-area" style="color: ${p.color}">${p.icono} ${p.area} • ${badgeText}</div>
      <div class="prof-desc">${escapeHtml(p.descripcion)}</div>
    `;
    const activate = () => {
      if (State.menuMode === 'study') startStudySession(p.id);
      else startAreaSession(p.id);
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
    profGrid.appendChild(card);
  });
}

// ===== MODO ÁREA =====
function startAreaSession(areaId) {
  const lista = getCasosByProfesor(areaId);
  if (!lista.length) {
    alert(`No hay casos cargados para "${areaId}".`);
    return;
  }
  playBeep(660, 100);

  State.mode = 'area';
  stopChallengeTimer();
  hideTimerPill();

  State.currentArea = areaId;
  State.currentPersonaje = PERSONAJES[areaId] || getPersonaje(areaId);
  State.casosQueue = shuffleArray(lista);
  State.currentIndex = 0;
  State.score = 0;
  State.streak = 0;
  State.answered = false;

  console.info(
    `[casos] Ronda ${areaId.toUpperCase()} — ${State.casosQueue.length} casos aleatorios. ` +
      `Primeros 5: ${State.casosQueue.slice(0, 5).map((c) => c.id).join(', ')}`
  );

  document.documentElement.style.setProperty('--area-color', State.currentPersonaje.color);
  const plateName = $('#screenQuestion #npcPlateName');
  if (plateName) plateName.textContent = State.currentPersonaje.nombre;

  setStageBackdrop(areaId, '#screenQuestion');
  showScreen('screenQuestion');

  if (npcAnimator) npcAnimator.stop();
  cleanupNpcStage('#screenQuestion');
  npcAnimator = new LivingNPC(State.currentPersonaje, $('#npcSpriteLarge'));
  npcAnimator.start();

  loadCurrentCase();
}

// ===== MODO CHALLENGE =====
function startChallengeMode() {
  const all = [];
  getAllPersonajes().forEach((p) => {
    all.push(...getCasosByProfesor(p.id));
  });
  if (!all.length) {
    alert('No hay casos cargados.');
    return;
  }

  State.mode = 'challenge';
  State.casosQueue = shuffleArray(all);
  State.currentIndex = 0;
  State.score = 0;
  State.streak = 0;
  State.answered = false;

  const firstCase = State.casosQueue[0];
  State.currentArea = firstCase.profesorId;
  State.currentPersonaje = PERSONAJES[firstCase.profesorId];

  console.info(
    `[challenge] Modo DESAFÍO iniciado — ${State.casosQueue.length} casos aleatorios de todas las áreas. ` +
      `Tiempo límite: ${State.challengeTimeLimit}s por caso.`
  );

  document.documentElement.style.setProperty('--area-color', State.currentPersonaje.color);
  const plateName = $('#screenQuestion #npcPlateName');
  if (plateName) plateName.textContent = State.currentPersonaje.nombre;

  setStageBackdrop(State.currentArea, '#screenQuestion');
  showScreen('screenQuestion');

  if (npcAnimator) npcAnimator.stop();
  cleanupNpcStage('#screenQuestion');
  npcAnimator = new LivingNPC(State.currentPersonaje, $('#npcSpriteLarge'));
  npcAnimator.start();

  loadCurrentCase();
}

// ===== TIMER CHALLENGE =====
function showTimerPill() {
  const pill = document.getElementById('hudTimerPill');
  if (pill) pill.style.display = '';
}
function hideTimerPill() {
  const pill = document.getElementById('hudTimerPill');
  if (pill) {
    pill.style.display = 'none';
    pill.classList.remove('warn', 'danger');
  }
}

function startChallengeTimer() {
  stopChallengeTimer();
  if (State.mode !== 'challenge') return;
  showTimerPill();

  State.challengeDeadline = performance.now() + State.challengeTimeLimit * 1000;

  const tick = () => {
    const remaining = Math.max(0, (State.challengeDeadline - performance.now()) / 1000);
    const el = document.getElementById('hudTimer');
    if (el) el.textContent = Math.ceil(remaining);
    const pill = document.getElementById('hudTimerPill');
    if (pill) {
      pill.classList.toggle('warn', remaining <= 15 && remaining > 5);
      pill.classList.toggle('danger', remaining <= 5);
    }
    if (remaining <= 0) {
      stopChallengeTimer();
      handleTimeout();
    }
  };

  tick();
  State.challengeTimerId = setInterval(tick, 100);
}

function stopChallengeTimer() {
  if (State.challengeTimerId) {
    clearInterval(State.challengeTimerId);
    State.challengeTimerId = null;
  }
  const pill = document.getElementById('hudTimerPill');
  if (pill) pill.classList.remove('warn', 'danger');
}

// ===== CARGAR CASO =====
function loadCurrentCase() {
  stopChallengeTimer();

  State.currentCase = State.casosQueue[State.currentIndex];
  State.answered = false;
  State.isTypewriting = false;

  const c = State.currentCase;

  if (State.mode === 'challenge') {
    const caseArea = c.profesorId;
    if (!State.currentPersonaje || State.currentPersonaje.id !== caseArea) {
      State.currentArea = caseArea;
      State.currentPersonaje = PERSONAJES[caseArea];
      setStageBackdrop(caseArea, '#screenQuestion');
      document.documentElement.style.setProperty('--area-color', State.currentPersonaje.color);
      const plateName = $('#screenQuestion #npcPlateName');
      if (plateName) plateName.textContent = State.currentPersonaje.nombre;
      if (npcAnimator) npcAnimator.setPersonaje(State.currentPersonaje);
    }
  }

  const p = State.currentPersonaje;

  $('#hudCase').textContent = c.id;
  $('#qCaseTitle').textContent = c.titulo;
  $('#qCaseLevel').textContent = String(c.nivel || 'intermedio').toUpperCase();
  $('#qCaseLevel').className = `case-level ${c.nivel}`;
  $('#qCaseArea').textContent = `${p.icono} ${p.area}`;
  $('#qEnunciado').textContent = c.escenario;
  $('#qPregunta').textContent = c.pregunta;

  const exp = $('#explicacion');
  exp.className = 'explicacion';
  exp.innerHTML = '';
  $('#actionButtons').innerHTML = '';

  const grid = $('#altGrid');
  grid.innerHTML = '';
  ['A', 'B', 'C', 'D'].forEach((key) => {
    const btn = document.createElement('button');
    btn.className = 'alt-btn';
    btn.dataset.key = key;
    btn.innerHTML =
      `<span class="alt-letter">${key}</span>` +
      `<span>${escapeHtml(c.opciones ? c.opciones[key] : '')}</span>`;
    btn.addEventListener('click', () => handleAnswer(key));
    btn.addEventListener('mouseenter', () => {
      if (npcAnimator) npcAnimator.reactHoverOption(true);
    });
    btn.addEventListener('mouseleave', () => {
      if (npcAnimator) npcAnimator.reactHoverOption(false);
    });
    grid.appendChild(btn);
  });

  if (npcAnimator) {
    npcAnimator.setState(NPC_STATE.IDLE, 'Analizando caso...');
    npcAnimator.reactNextCase();
    npcAnimator.streak = State.streak;
  }
  updateHUD();

  if (State.mode === 'challenge') {
    startChallengeTimer();
  }
}

// ===== RESPUESTA (JUEGO NORMAL / DESAFÍO) =====
function handleAnswer(selectedKey) {
  if (State.answered) return;
  State.answered = true;
  stopChallengeTimer();

  const c = State.currentCase;
  const isCorrect = selectedKey === c.correcta;

  $$('#screenQuestion .alt-btn').forEach((btn) => {
    btn.disabled = true;
    const key = btn.dataset.key;
    if (key === selectedKey) btn.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (key === c.correcta) btn.classList.add('correct');
  });

  if (isCorrect) {
    State.score++;
    State.streak++;
    playBeep(880, 120);
    if (npcAnimator) {
      npcAnimator.reactCorrect();
      if (State.streak >= 3) npcAnimator.reactStreak(State.streak);
    }
  } else {
    State.streak = 0;
    playBeep(220, 260);
    if (npcAnimator) npcAnimator.reactIncorrect();
    ErrorLog.add({
      area: State.currentCase.profesorId || State.currentArea,
      casoId: c.id,
      titulo: c.titulo,
      nivel: c.nivel,
      escenario: c.escenario || '',
      pregunta: c.pregunta || '',
      opciones: c.opciones || { A: '', B: '', C: '', D: '' },
      selected: selectedKey,
      selectedTexto: c.opciones ? c.opciones[selectedKey] : '',
      correcta: c.correcta,
      correctaTexto: c.opciones ? c.opciones[c.correcta] : '',
      reason: 'incorrecta',
      explicacion: c.explicacion || ''
    });
  }
  updateHUD();

  const exp = $('#explicacion');
  exp.className = `explicacion show${isCorrect ? '' : ' is-wrong'}`;
  const headerText = isCorrect
    ? `✓ CORRECTO — ALTERNATIVA ${c.correcta}`
    : `✗ INCORRECTO — LA CORRECTA ES ${c.correcta}`;
  exp.innerHTML = `<div class="explicacion-title">${headerText}</div>`;
  typewriterFeedback(exp, c.explicacion || '', isCorrect);

  showNextButton();
}

// ===== TIMEOUT (CHALLENGE) =====
function handleTimeout() {
  if (State.answered) return;
  State.answered = true;

  const c = State.currentCase;

  $$('#screenQuestion .alt-btn').forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.key === c.correcta) btn.classList.add('correct');
  });

  State.streak = 0;
  playBeep(180, 400);
  if (npcAnimator) npcAnimator.reactIncorrect();

  ErrorLog.add({
    area: State.currentCase.profesorId || State.currentArea,
    casoId: c.id,
    titulo: c.titulo,
    nivel: c.nivel,
    escenario: c.escenario || '',
    pregunta: c.pregunta || '',
    opciones: c.opciones || { A: '', B: '', C: '', D: '' },
    selected: 'TIMEOUT',
    selectedTexto: '(sin responder — tiempo agotado)',
    correcta: c.correcta,
    correctaTexto: c.opciones ? c.opciones[c.correcta] : '',
    reason: 'timeout',
    explicacion: c.explicacion || ''
  });

  updateHUD();

  const exp = $('#explicacion');
  exp.className = 'explicacion show is-wrong';
  const correctText = c.opciones ? c.opciones[c.correcta] : '';
  exp.innerHTML =
    `<div class="explicacion-title">⏰ TIEMPO AGOTADO — La correcta era ${c.correcta}</div>` +
    (correctText
      ? `<div style="margin:6px 0; padding:6px 10px; background:rgba(0,191,165,0.12); border-left:3px solid #00bfa5; font-size:0.95em;"><b>${c.correcta}:</b> ${escapeHtml(correctText)}</div>`
      : '');
  typewriterFeedback(exp, c.explicacion || '', false);

  showNextButton();
}

function showNextButton() {
  const isLast = State.currentIndex >= State.casosQueue.length - 1;
  const totalQueue = State.casosQueue.length;
  const actions = $('#actionButtons');

  let label;
  if (isLast) {
    if (State.mode === 'challenge') {
      label = 'REINICIAR DESAFÍO';
    } else {
      label = `REINICIAR RONDA ALEATORIA (${totalQueue} CASOS)`;
    }
  } else {
    label = 'SIGUIENTE CASO ALEATORIO ➔';
  }

  actions.innerHTML = `<button class="pixel-btn mint" id="btnNext">${label} <span class="kbd-hint">ESPACIO</span></button>`;

  const nextBtn = $('#btnNext');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      playBeep(560, 80);
      if (isLast) {
        if (State.mode === 'challenge') startChallengeMode();
        else startAreaSession(State.currentArea);
      } else {
        State.currentIndex++;
        loadCurrentCase();
      }
    });
  }
}

function typewriterFeedback(container, text, isCorrect) {
  State.isTypewriting = true;
  if (npcAnimator) npcAnimator.setTalking(true);

  const node = document.createTextNode('');
  container.appendChild(node);
  const fullText = String(text || '');
  let i = 0;
  const moodPose = isCorrect ? NPC_STATE.HAPPY : NPC_STATE.WORRIED;
  const speed = (State.currentPersonaje && State.currentPersonaje.personalidad.ritmoHabla) || 18;

  const step = () => {
    if (!State.isTypewriting || i >= fullText.length) {
      State.isTypewriting = false;
      if (npcAnimator) {
        npcAnimator.setTalking(false);
        npcAnimator.setState(moodPose, isCorrect ? '¡Bien resuelto!' : 'Toma nota de la fundamentación');
      }
      return;
    }
    node.textContent += fullText[i];
    i++;
    setTimeout(step, speed);
  };
  step();
}

function updateHUD() {
  const progress = $('#hudProgress');
  const score = $('#hudScore');
  const streak = $('#hudStreak');
  if (progress) progress.textContent = `${State.currentIndex + 1}/${State.casosQueue.length}`;
  if (score) score.textContent = State.score;
  if (streak) streak.textContent = State.streak;
}

// ============================================================
// ===== MODO ESTUDIO GUIADO =====
// ============================================================

const STUDY_FILES = {
  clinico: { path: './data/estudio_clinica.js', exportName: 'estudioClinica' },
  comunitaria: { path: './data/estudio_comunitaria.js', exportName: 'estudioComunitaria' },
  educacional: { path: './data/estudio_educacional.js', exportName: 'estudioEducacional' },
  laboral: { path: './data/estudio_laboral.js', exportName: 'estudioLaboral' }
};

const _studyCache = {};

function ensureStudyScreen() {
  if (document.getElementById('screenStudy')) return;

  const section = document.createElement('section');
  section.className = 'screen';
  section.id = 'screenStudy';
  section.innerHTML = `
    <header class="top-bar">
      <div class="bar-title-group">
        <span class="case-id" id="studyAreaBadge">ÁREA</span>
        <h3 id="studyHeaderTitle">Estudio Guiado</h3>
      </div>
      <div class="hud-inline">
        <div class="hud-pill" id="studyCardCounter">Tarjeta 1 de 1</div>
        <div class="hud-pill" id="studySectionPill">Apartado 1.1</div>
        <button type="button" class="pixel-btn btn-sm" id="btnStudyIndex">ÍNDICE</button>
        <button type="button" class="pixel-btn btn-sm" id="btnBackStudy">CAMBIAR ÁREA</button>
      </div>
    </header>

    <div class="battle-layout">
      <aside class="left-stage">
        <div class="stage-backdrop"></div>
        <div class="sprite-stage">
          <img class="npc-sprite-hero" id="studyNpcSprite" src="" alt="Profesor guía">
        </div>
        <div class="npc-nameplate">
          <div class="npc-plate-name" id="studyNpcPlateName">Profesor</div>
          <div class="npc-plate-status" id="studyNpcPlateStatus">Acompañando tu estudio...</div>
        </div>
      </aside>

      <main class="right-stage" id="studyRightStage"></main>
    </div>
  `;

  const game = document.getElementById('game') || document.body;
  game.appendChild(section);

  const btnBack = section.querySelector('#btnBackStudy');
  if (btnBack) {
    btnBack.addEventListener('click', () => {
      playBeep(330);
      stopChallengeTimer();
      State.isTypewriting = false;
      State.menuMode = 'study';
      if (npcAnimator) npcAnimator.stop();
      cleanupNpcStage('#screenStudy');
      showScreen('screenProf');
      updateProfScreenTexts();
      renderProfessors();
    });
  }

  const btnIndex = section.querySelector('#btnStudyIndex');
  if (btnIndex) {
    btnIndex.addEventListener('click', () => {
      if (!State.studyData || !State.studyCards.length) return;
      State.studyIndexOpen = !State.studyIndexOpen;
      if (State.studyIndexOpen) renderStudyIndexView();
      else if (State.studyQuizActive) renderStudyQuizQuestion();
      else renderStudyCard();
    });
  }

  let touchStartX = 0;
  let touchStartY = 0;
  section.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  section.addEventListener(
    'touchend',
    (e) => {
      if (!section.classList.contains('active')) return;
      if (State.studyQuizActive || State.studyIndexOpen) return;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) handleStudyNext();
        else handleStudyPrev();
      }
    },
    { passive: true }
  );
}

async function loadStudyArea(areaId) {
  if (_studyCache[areaId]) return _studyCache[areaId];
  const cfg = STUDY_FILES[areaId];
  if (!cfg) throw new Error(`No hay archivo de estudio configurado para ${areaId}`);

  const mod = await import(cfg.path);
  const raw = mod && (mod[cfg.exportName] || mod.default || Object.values(mod)[0]);
  if (!raw) throw new Error(`No se encontró export ${cfg.exportName} en ${cfg.path}`);

  const rawCards = Array.isArray(raw.tarjetas)
    ? raw.tarjetas
    : Array.isArray(raw.cards)
      ? raw.cards
      : [];
  const rawQuestions = Array.isArray(raw.preguntas)
    ? raw.preguntas
    : Array.isArray(raw.questions)
      ? raw.questions
      : [];

  const cards = rawCards
    .filter((c) => c && typeof c === 'object')
    .map((c, idx) => ({
      id: c.id || `${areaId}-T${idx + 1}`,
      area: areaId,
      apartado: String(c.apartado || '1'),
      apartadoTitulo: c.apartadoTitulo || c.seccion || '',
      titulo: c.titulo || `Tarjeta ${idx + 1}`,
      contenido: c.contenido || c.texto || '',
      pagina: c.pagina != null ? c.pagina : (c.page != null ? c.page : '')
    }));

  const preguntas = rawQuestions
    .filter((q) => q && typeof q === 'object')
    .map((q, idx) => normalizeStudyQuestion(q, areaId, idx));

  const result = { area: areaId, titulo: raw.titulo || '', tarjetas: cards, preguntas };
  _studyCache[areaId] = result;
  return result;
}

function normalizeStudyQuestion(raw, areaId, idx) {
  const letters = ['A', 'B', 'C', 'D'];

  let opcionesObj;
  if (Array.isArray(raw.opciones)) {
    opcionesObj = {
      A: raw.opciones[0] != null ? String(raw.opciones[0]) : '',
      B: raw.opciones[1] != null ? String(raw.opciones[1]) : '',
      C: raw.opciones[2] != null ? String(raw.opciones[2]) : '',
      D: raw.opciones[3] != null ? String(raw.opciones[3]) : ''
    };
  } else if (raw.opciones && typeof raw.opciones === 'object') {
    opcionesObj = {
      A: raw.opciones.A != null ? String(raw.opciones.A) : '',
      B: raw.opciones.B != null ? String(raw.opciones.B) : '',
      C: raw.opciones.C != null ? String(raw.opciones.C) : '',
      D: raw.opciones.D != null ? String(raw.opciones.D) : ''
    };
  } else {
    opcionesObj = { A: '', B: '', C: '', D: '' };
  }

  let correctaLetra = 'A';
  if (typeof raw.correcta === 'number' && letters[raw.correcta]) {
    correctaLetra = letters[raw.correcta];
  } else if (typeof raw.correcta === 'string') {
    const up = raw.correcta.trim().toUpperCase();
    if (letters.includes(up)) correctaLetra = up;
    else {
      const n = parseInt(up, 10);
      if (!Number.isNaN(n) && letters[n]) correctaLetra = letters[n];
    }
  }

  let escenario = raw.escenario || '';
  let pregunta = raw.pregunta || '';

  if (!escenario && raw.caso) {
    const texto = String(raw.caso);
    const oraciones = texto.match(/[^.!?]+[.!?]+/g);
    if (oraciones && oraciones.length > 1) {
      escenario = oraciones.slice(0, -1).join(' ').trim();
      if (!pregunta) pregunta = oraciones[oraciones.length - 1].trim();
    } else {
      escenario = texto;
    }
  }
  if (!pregunta) {
    pregunta = '¿Cuál es la alternativa correcta según el material estudiado?';
  }

  const nivelRaw = String(raw.dificultad || raw.nivel || 'media').toLowerCase();
  const nivelMap = {
    baja: 'basico', basico: 'basico',
    media: 'intermedio', intermedio: 'intermedio',
    alta: 'avanzado', avanzado: 'avanzado'
  };
  const nivel = nivelMap[nivelRaw] || 'intermedio';

  return {
    id: raw.id || `${areaId}-Q${idx + 1}`,
    profesorId: areaId,
    area: areaId,
    apartado: String(raw.apartado || '1'),
    apartadoTitulo: raw.apartadoTitulo || '',
    pagina: raw.pagina != null ? raw.pagina : (raw.page != null ? raw.page : ''),
    titulo: raw.subtema || raw.titulo || `Pregunta ${idx + 1}`,
    nivel,
    escenario,
    pregunta,
    opciones: opcionesObj,
    correcta: correctaLetra,
    explicacion: raw.explicacion || ''
  };
}

async function startStudySession(areaId) {
  playBeep(660, 100);
  stopChallengeTimer();
  hideTimerPill();

  State.menuMode = 'study';
  State.studyArea = areaId;
  State.currentArea = areaId;
  State.currentPersonaje = PERSONAJES[areaId] || getPersonaje(areaId);
  State.studyIndexOpen = false;
  State.studyQuizActive = false;
  State.answered = false;

  let data;
  try {
    data = await loadStudyArea(areaId);
  } catch (err) {
    console.error('[estudio] Error cargando área', areaId, err);
    alert(
      `No se pudo cargar el material de estudio para "${areaId}".\n` +
        `Asegúrate de que exista el archivo de datos correspondiente.`
    );
    return;
  }

  if (!data.tarjetas.length) {
    alert(`El material de estudio de "${areaId}" no contiene tarjetas todavía.`);
    return;
  }

  State.studyData = data;
  State.studyCards = data.tarjetas.slice();
  State.studyCardIndex = 0;

  document.documentElement.style.setProperty('--area-color', State.currentPersonaje.color);

  ensureStudyScreen();
  const section = document.getElementById('screenStudy');
  if (!section) return;

  const areaBadge = section.querySelector('#studyAreaBadge');
  const headerTitle = section.querySelector('#studyHeaderTitle');
  const plateName = section.querySelector('#studyNpcPlateName');

  if (areaBadge) areaBadge.textContent = State.currentPersonaje.area || areaId.toUpperCase();
  if (headerTitle) {
    headerTitle.textContent = data.titulo || `Estudio Guiado — ${State.currentPersonaje.area}`;
  }
  if (plateName) plateName.textContent = State.currentPersonaje.nombre;

  setStageBackdrop(areaId, '#screenStudy');
  showScreen('screenStudy');

  if (npcAnimator) npcAnimator.stop();
  cleanupNpcStage('#screenStudy');

  const studySprite = section.querySelector('#studyNpcSprite');
  if (studySprite) {
    npcAnimator = new LivingNPC(State.currentPersonaje, studySprite);
    npcAnimator.start();
    npcAnimator.setState(NPC_STATE.IDLE, 'Acompañando tu estudio...');
  }

  renderStudyCard();
}

function getStudyApartadoQuestions(apartado) {
  if (!State.studyData || !Array.isArray(State.studyData.preguntas)) return [];
  return State.studyData.preguntas.filter((q) => q.apartado === apartado);
}

function isLastCardOfApartado(idx) {
  const cur = State.studyCards[idx];
  if (!cur) return true;
  const next = State.studyCards[idx + 1];
  return !next || next.apartado !== cur.apartado;
}

function getStudySections() {
  const map = new Map();
  State.studyCards.forEach((card, idx) => {
    if (!map.has(card.apartado)) {
      map.set(card.apartado, {
        apartado: card.apartado,
        apartadoTitulo: card.apartadoTitulo || '',
        firstIndex: idx,
        cardCount: 0,
        questionCount: getStudyApartadoQuestions(card.apartado).length
      });
    }
    map.get(card.apartado).cardCount++;
  });
  return Array.from(map.values());
}

function updateStudyHeader(card) {
  const section = document.getElementById('screenStudy');
  if (!section) return;
  const counter = section.querySelector('#studyCardCounter');
  const pill = section.querySelector('#studySectionPill');
  const btnIndex = section.querySelector('#btnStudyIndex');

  if (State.studyQuizActive) {
    if (counter) {
      counter.textContent = `Pregunta ${State.studyQuizIndex + 1} de ${State.studyQuizQuestions.length}`;
    }
    if (pill) {
      pill.textContent = `Evaluación ${State.studyQuizApartado}`;
    }
    if (btnIndex) btnIndex.textContent = 'ÍNDICE';
    return;
  }

  if (State.studyIndexOpen) {
    if (counter) counter.textContent = `Índice (${getStudySections().length} apartados)`;
    if (pill) pill.textContent = 'ÍNDICE DE APARTADOS';
    if (btnIndex) btnIndex.textContent = 'CERRAR ÍNDICE';
    return;
  }

  if (counter) {
    counter.textContent = `Tarjeta ${State.studyCardIndex + 1} de ${State.studyCards.length}`;
  }
  if (pill) {
    pill.textContent = card ? `Apartado ${card.apartado}` : 'Estudio';
  }
  if (btnIndex) btnIndex.textContent = State.studyIndexOpen ? 'CERRAR ÍNDICE' : 'ÍNDICE';
}

function renderStudyCard() {
  State.studyQuizActive = false;
  State.studyIndexOpen = false;
  const section = document.getElementById('screenStudy');
  const right = document.getElementById('studyRightStage');
  if (!section || !right) return;
  const card = State.studyCards[State.studyCardIndex];
  if (!card) return;
  updateStudyHeader(card);
  const p = State.currentPersonaje;
  const isLastOfApartado = isLastCardOfApartado(State.studyCardIndex);
  const apartadoQuestions = getStudyApartadoQuestions(card.apartado);
  const isLastOfAll = State.studyCardIndex >= State.studyCards.length - 1;
  const masteredSet = getMasteredSet();
  const areaDoneCount = State.studyCards.reduce((acc, c, idx) => acc + (masteredSet.has(getCardUid(p && p.id, c, idx)) ? 1 : 0), 0);
  const areaPct = State.studyCards.length ? Math.round((areaDoneCount / State.studyCards.length) * 100) : 0;
  const cardUid = getCardUid(p && p.id, card, State.studyCardIndex);
  const isMastered = masteredSet.has(cardUid);
  const fontScale = getStudyScale();
  const apartadoCards = State.studyCards.map((c, idx) => ({ c, idx })).filter(({ c }) => c.apartado === card.apartado);
  const jumpOptionsHtml = apartadoCards.map(({ c, idx }) => {
    const done = masteredSet.has(getCardUid(p && p.id, c, idx)) ? '\u2713 ' : '';
    const sel = idx === State.studyCardIndex ? 'selected' : '';
    return '<option value="' + idx + '" ' + sel + '>' + done + escapeHtml(c.titulo) + '</option>';
  }).join('');
  let nextLabel = 'SIGUIENTE TARJETA \u2794';
  if (isLastOfApartado) {
    if (apartadoQuestions.length > 0) nextLabel = 'EVALUAR APARTADO (' + apartadoQuestions.length + ' PREGUNTAS) \u2794';
    else if (isLastOfAll) nextLabel = 'FINALIZAR ESTUDIO';
    else nextLabel = 'SIGUIENTE APARTADO \u2794';
  } else if (isLastOfAll) {
    nextLabel = 'FINALIZAR ESTUDIO';
  }
  const quickQuizBtn = apartadoQuestions.length > 0
    ? '<button type="button" class="study-tool-btn accent" id="btnStudyQuickQuiz" title="Evaluar este apartado">TEST (' + apartadoQuestions.length + ')</button>'
    : '';
  const jumpRowHtml = apartadoCards.length > 1
    ? '<div class="study-jump-row"><label for="studyCardJump" class="study-jump-label">TEMA:</label><select id="studyCardJump" class="study-jump-select">' + jumpOptionsHtml + '</select></div>'
    : '';
  right.innerHTML =
    '<section class="case-box study-card-box ' + (isMastered ? 'is-mastered' : '') + '">' +
      '<div class="study-progress-wrap" title="Progreso del área: ' + areaDoneCount + '/' + State.studyCards.length + '"><div class="study-progress-bar" style="width:' + areaPct + '%;background:' + p.color + '"></div></div>' +
      '<div class="case-meta">' +
        '<span class="case-level" style="border-color:' + p.color + ';color:' + p.color + '">APARTADO ' + escapeHtml(card.apartado) + '</span>' +
        '<div class="study-reader-tools">' +
          '<button type="button" class="study-tool-btn" id="btnStudyFontDec" title="Reducir texto">A-</button>' +
          '<button type="button" class="study-tool-btn" id="btnStudyFontInc" title="Aumentar texto">A+</button>' +
          quickQuizBtn +
          '<span class="case-area-tag">P\u00c1G. ' + escapeHtml(String(card.pagina || '\u2014')) + '</span>' +
        '</div>' +
      '</div>' +
      jumpRowHtml +
      '<h3 class="study-card-title">' + escapeHtml(card.titulo) + '</h3>' +
      '<div class="q-enunciado study-card-content" style="font-size:' + fontScale + 'rem">' + formatStudyContent(card.contenido) + '</div>' +
      '<div class="study-card-bottom-bar">' +
        '<button type="button" class="study-master-btn ' + (isMastered ? 'done' : '') + '" id="btnStudyToggleMaster">' +
          (isMastered ? '\u2713 TEMA DOMINADO' : '\u25cb MARCAR COMO DOMINADO') +
        '</button>' +
      '</div>' +
    '</section>' +
    '<section class="options-box">' +
      '<div class="study-nav-bar">' +
        '<button type="button" class="pixel-btn" id="btnStudyPrev" ' + (State.studyCardIndex === 0 ? 'disabled' : '') + '>\u2190 ANTERIOR</button>' +
        '<div class="hud-pill">Tarjeta ' + (State.studyCardIndex + 1) + ' de ' + State.studyCards.length + '</div>' +
        '<button type="button" class="pixel-btn mint" id="btnStudyNext">' + escapeHtml(nextLabel) + '</button>' +
      '</div>' +
      '<div class="study-footer-hint">Navega con \u2190 \u2192 del teclado, botones o deslizando el dedo \u00b7 Progreso guardado autom\u00e1ticamente</div>' +
    '</section>';
  const btnPrev = right.querySelector('#btnStudyPrev');
  const btnNext = right.querySelector('#btnStudyNext');
  const btnFontDec = right.querySelector('#btnStudyFontDec');
  const btnFontInc = right.querySelector('#btnStudyFontInc');
  const btnQuickQuiz = right.querySelector('#btnStudyQuickQuiz');
  const jumpSelect = right.querySelector('#studyCardJump');
  const btnMaster = right.querySelector('#btnStudyToggleMaster');
  if (btnPrev) btnPrev.addEventListener('click', handleStudyPrev);
  if (btnNext) btnNext.addEventListener('click', handleStudyNext);
  if (btnFontDec) btnFontDec.addEventListener('click', () => setStudyScale(-0.08));
  if (btnFontInc) btnFontInc.addEventListener('click', () => setStudyScale(0.08));
  if (btnQuickQuiz) btnQuickQuiz.addEventListener('click', () => { playBeep(640, 90); startStudyQuiz(card.apartado, apartadoQuestions); });
  if (jumpSelect) jumpSelect.addEventListener('change', () => { State.studyCardIndex = Number(jumpSelect.value) || 0; renderStudyCard(); });
  if (btnMaster) btnMaster.addEventListener('click', () => { const nowDone = toggleMastered(cardUid); playBeep(nowDone ? 620 : 380, 70); renderStudyCard(); });
  if (npcAnimator) { npcAnimator.reactNextCase(); npcAnimator.setState(NPC_STATE.IDLE, 'Acompa\u00f1ando tu estudio...'); }
}

function renderStudyIndexView() {
  State.studyIndexOpen = true;
  State.studyQuizActive = false;
  const right = document.getElementById('studyRightStage');
  if (!right) return;
  updateStudyHeader(null);
  const sections = getStudySections();
  const p = State.currentPersonaje;
  const masteredSet = getMasteredSet();
  const totalMastered = State.studyCards.reduce((acc, c, idx) => acc + (masteredSet.has(getCardUid(p && p.id, c, idx)) ? 1 : 0), 0);
  const listHtml = sections.map((sec) => {
    const secCards = State.studyCards.map((c, idx) => ({ c, idx })).filter(({ c }) => c.apartado === sec.apartado);
    const secDone = secCards.filter(({ c, idx }) => masteredSet.has(getCardUid(p && p.id, c, idx))).length;
    const isComplete = secDone === sec.cardCount && sec.cardCount > 0;
    const badge = isComplete ? '\u2713 ' : '';
    return '<button type="button" class="study-index-item ' + (isComplete ? 'is-complete' : '') + '" data-apartado="' + escapeHtml(sec.apartado) + '">' +
      '<span class="study-index-num">' + badge + escapeHtml(sec.apartado) + '</span>' +
      '<span class="study-index-name">' + escapeHtml(sec.apartadoTitulo || ('Apartado ' + sec.apartado)) + '</span>' +
      '<span class="study-index-meta">' + secDone + '/' + sec.cardCount + ' dominadas \u00b7 ' + sec.questionCount + ' preg.</span>' +
    '</button>';
  }).join('');
  right.innerHTML =
    '<section class="case-box study-index-box">' +
      '<div class="case-meta">' +
        '<span class="case-level" style="border-color:' + p.color + ';color:' + p.color + '">\u00cdNDICE POR APARTADOS</span>' +
        '<span class="case-area-tag">' + totalMastered + '/' + State.studyCards.length + ' DOMINADAS</span>' +
      '</div>' +
      '<h3 class="study-card-title">Selecciona un apartado para estudiar o evaluar</h3>' +
      '<div class="study-index-list">' + listHtml + '</div>' +
    '</section>' +
    '<section class="options-box">' +
      '<div class="study-nav-bar">' +
        '<button type="button" class="pixel-btn mint" id="btnCloseIndex">\u2190 VOLVER A LA TARJETA ACTUAL</button>' +
      '</div>' +
    '</section>';
  right.querySelectorAll('.study-index-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ap = btn.dataset.apartado;
      const idx = State.studyCards.findIndex((c) => c.apartado === ap);
      if (idx >= 0) { State.studyCardIndex = idx; State.studyIndexOpen = false; renderStudyCard(); }
    });
  });
  const btnClose = right.querySelector('#btnCloseIndex');
  if (btnClose) btnClose.addEventListener('click', () => { State.studyIndexOpen = false; renderStudyCard(); });
}

function handleStudyPrev() {
  if (State.studyQuizActive) return;
  if (State.studyIndexOpen) {
    State.studyIndexOpen = false;
    renderStudyCard();
    return;
  }
  if (State.studyCardIndex > 0) {
    State.studyCardIndex--;
    playBeep(400, 60);
    renderStudyCard();
  }
}

function handleStudyNext() {
  if (State.studyQuizActive) return;
  if (State.studyIndexOpen) {
    State.studyIndexOpen = false;
    renderStudyCard();
    return;
  }

  const card = State.studyCards[State.studyCardIndex];
  if (!card) return;

  const isLastOfApartado = isLastCardOfApartado(State.studyCardIndex);
  if (!isLastOfApartado) {
    State.studyCardIndex++;
    playBeep(480, 60);
    renderStudyCard();
    return;
  }

  const questions = getStudyApartadoQuestions(card.apartado);
  if (questions.length > 0) {
    playBeep(640, 90);
    startStudyQuiz(card.apartado, questions);
    return;
  }

  if (State.studyCardIndex < State.studyCards.length - 1) {
    State.studyCardIndex++;
    playBeep(480, 60);
    renderStudyCard();
  } else {
    finishStudyArea();
  }
}

function startStudyQuiz(apartado, questions) {
  State.studyQuizActive = true;
  State.studyIndexOpen = false;
  State.studyQuizApartado = apartado;
  State.studyQuizQuestions = shuffleArray(questions);
  State.studyQuizIndex = 0;
  State.studyQuizScore = 0;
  State.studyQuizStreak = 0;
  State.studyQuizAnsweredCount = 0;

  renderStudyQuizQuestion();
}

function renderStudyQuizQuestion() {
  State.studyQuizActive = true;
  State.studyIndexOpen = false;
  State.answered = false;
  State.isTypewriting = false;

  const right = document.getElementById('studyRightStage');
  if (!right) return;

  const q = State.studyQuizQuestions[State.studyQuizIndex];
  if (!q) return;

  updateStudyHeader(null);

  right.innerHTML = `
    <section class="case-box">
      <div class="case-meta">
        <span class="case-level ${escapeHtml(q.nivel)}">${String(q.nivel || 'intermedio').toUpperCase()}</span>
        <span class="case-area-tag">
          EVALUACIÓN ${escapeHtml(q.apartado)} · PÁG. ${escapeHtml(String(q.pagina || '—'))}
        </span>
      </div>
      <div class="q-enunciado">${formatStudyContent(q.escenario)}</div>
      <div class="q-pregunta">${escapeHtml(q.pregunta)}</div>
    </section>

    <section class="options-box">
      <div class="alt-grid" id="studyAltGrid"></div>
      <div class="explicacion" id="studyExplicacion"></div>
      <div class="action-bar" id="studyActionButtons"></div>
    </section>
  `;

  const grid = right.querySelector('#studyAltGrid');
  ['A', 'B', 'C', 'D'].forEach((key) => {
    const btn = document.createElement('button');
    btn.className = 'alt-btn';
    btn.dataset.key = key;
    btn.innerHTML =
      `<span class="alt-letter">${key}</span>` +
      `<span>${escapeHtml(q.opciones ? q.opciones[key] : '')}</span>`;
    btn.addEventListener('click', () => handleStudyAnswer(key));
    btn.addEventListener('mouseenter', () => {
      if (npcAnimator) npcAnimator.reactHoverOption(true);
    });
    btn.addEventListener('mouseleave', () => {
      if (npcAnimator) npcAnimator.reactHoverOption(false);
    });
    grid.appendChild(btn);
  });

  if (npcAnimator) {
    npcAnimator.setState(NPC_STATE.IDLE, 'Pregunta de repaso...');
    npcAnimator.reactNextCase();
  }
}

function handleStudyAnswer(selectedKey) {
  if (State.answered) return;
  State.answered = true;

  const right = document.getElementById('studyRightStage');
  if (!right) return;

  const q = State.studyQuizQuestions[State.studyQuizIndex];
  const isCorrect = selectedKey === q.correcta;

  right.querySelectorAll('#studyAltGrid .alt-btn').forEach((btn) => {
    btn.disabled = true;
    const key = btn.dataset.key;
    if (key === selectedKey) btn.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (key === q.correcta) btn.classList.add('correct');
  });

  State.studyQuizAnsweredCount++;

  if (isCorrect) {
    State.studyQuizScore++;
    State.studyQuizStreak++;
    playBeep(880, 120);
    if (npcAnimator) {
      npcAnimator.reactCorrect();
      if (State.studyQuizStreak >= 3) npcAnimator.reactStreak(State.studyQuizStreak);
    }
  } else {
    State.studyQuizStreak = 0;
    playBeep(220, 260);
    if (npcAnimator) npcAnimator.reactIncorrect();
    ErrorLog.add({
      area: State.studyArea,
      casoId: q.id,
      titulo: q.titulo,
      nivel: q.nivel,
      escenario: q.escenario,
      pregunta: q.pregunta,
      opciones: q.opciones,
      selected: selectedKey,
      selectedTexto: q.opciones ? q.opciones[selectedKey] : '',
      correcta: q.correcta,
      correctaTexto: q.opciones ? q.opciones[q.correcta] : '',
      reason: 'incorrecta',
      explicacion: q.explicacion
    });
  }

  const exp = right.querySelector('#studyExplicacion');
  if (exp) {
    exp.className = `explicacion show${isCorrect ? '' : ' is-wrong'}`;
    const headerText = isCorrect
      ? `✓ CORRECTO — ALTERNATIVA ${q.correcta}`
      : `✗ INCORRECTO — LA CORRECTA ES ${q.correcta}`;
    exp.innerHTML =
      `<div class="explicacion-title">${headerText}</div>` +
      (q.pagina
        ? `<div class="study-page-ref">Fuente: Pág. ${escapeHtml(String(q.pagina))}</div>`
        : '');
    typewriterFeedback(exp, q.explicacion || '', isCorrect);
  }

  const actions = right.querySelector('#studyActionButtons');
  if (actions) {
    const isLastQ = State.studyQuizIndex >= State.studyQuizQuestions.length - 1;
    const label = isLastQ
      ? 'FINALIZAR EVALUACIÓN DEL APARTADO ➔'
      : 'SIGUIENTE PREGUNTA ➔';

    actions.innerHTML = `<button class="pixel-btn mint" id="btnStudyQuizNext">${label} <span class="kbd-hint">ESPACIO</span></button>`;

    const nextBtn = actions.querySelector('#btnStudyQuizNext');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        playBeep(560, 80);
        if (isLastQ) {
          finishStudyQuiz();
        } else {
          State.studyQuizIndex++;
          renderStudyQuizQuestion();
        }
      });
    }
  }
}

function finishStudyQuiz() {
  const right = document.getElementById('studyRightStage');
  if (!right) return;

  const score = State.studyQuizScore;
  const total = State.studyQuizQuestions.length;
  const p = State.currentPersonaje;
  const nextCardIndex = State.studyCardIndex + 1;
  const hasNextCard = nextCardIndex < State.studyCards.length;

  if (npcAnimator) {
    npcAnimator.reactCorrect();
    npcAnimator.setState(NPC_STATE.HAPPY, '¡Apartado evaluado!');
  }

  right.innerHTML = `
    <section class="case-box study-summary-box">
      <div class="case-meta">
        <span class="case-level" style="border-color:${p.color};color:${p.color}">
          APARTADO ${escapeHtml(State.studyQuizApartado)} COMPLETADO
        </span>
        <span class="case-area-tag">RESULTADO ${score}/${total}</span>
      </div>
      <h3 class="study-card-title">Evaluación del apartado finalizada</h3>
      <div class="q-enunciado">
        Obtuviste <strong>${score}</strong> de <strong>${total}</strong> respuestas correctas en este apartado.<br>
        ${score === total ? '¡Excelente dominio del contenido!' : 'Revisa las explicaciones y vuelve a las tarjetas si lo necesitas.'}
      </div>
    </section>

    <section class="options-box">
      <div class="study-nav-bar">
        <button type="button" class="pixel-btn" id="btnStudyReviewCard">
          ← REVISAR TARJETAS DEL APARTADO
        </button>
        <button type="button" class="pixel-btn mint" id="btnStudyContinue">
          ${hasNextCard ? 'CONTINUAR AL SIGUIENTE APARTADO ➔' : 'FINALIZAR ESTUDIO ➔'}
        </button>
      </div>
    </section>
  `;

  const btnReview = right.querySelector('#btnStudyReviewCard');
  if (btnReview) {
    btnReview.addEventListener('click', () => {
      const idx = State.studyCards.findIndex(
        (c) => c.apartado === State.studyQuizApartado
      );
      if (idx >= 0) State.studyCardIndex = idx;
      State.studyQuizActive = false;
      renderStudyCard();
    });
  }

  const btnContinue = right.querySelector('#btnStudyContinue');
  if (btnContinue) {
    btnContinue.addEventListener('click', () => {
      playBeep(560, 80);
      State.studyQuizActive = false;
      if (hasNextCard) {
        State.studyCardIndex = nextCardIndex;
        renderStudyCard();
      } else {
        finishStudyArea();
      }
    });
  }
}

function finishStudyArea() {
  State.studyQuizActive = false;
  State.studyIndexOpen = false;
  if (npcAnimator) {
    npcAnimator.reactCorrect();
    npcAnimator.setState(NPC_STATE.HAPPY, '¡Estudio completado!');
  }
  showScreen('screenProf');
  State.menuMode = 'study';
  updateProfScreenTexts();
  renderProfessors();
}

// ===== MODO "¿QUÉ ES?" (GLOSARIO) ← NUEVO =====
function initGlossary() {
  const btnAbrir = document.getElementById('btn-modo-que-es');
  const vistaGlosario = document.getElementById('view-que-es');

  if (!btnAbrir || !vistaGlosario) {
    console.warn(
      '[glosario] No se encontró #btn-modo-que-es o #view-que-es en el DOM. ' +
        'El modo "¿Qué es?" no se activará hasta que agregues esos elementos en index.html.'
    );
    return;
  }

  // Al abrir el glosario, desactivamos las pantallas del juego usando el
  // sistema propio de la app (.active). Así no dependemos solo de .hidden.
  btnAbrir.addEventListener('click', () => {
    document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  });

  // initModoQueEs engancha su propio click listener y el botón "volver".
  // El callback de vuelta se ejecuta cuando el usuario pulsa
  // #btn-volver-inicio-glosario.
  initModoQueEs(() => {
    State.menuMode = 'game';
    // Limpiamos .hidden que abrirModoQueEs pudo haber dejado en las pantallas.
    document.querySelectorAll('.screen').forEach((el) => el.classList.remove('hidden'));
    showScreen('screenStart');
  });
}

// ===== EVENTOS =====
function bindEvents() {
  const btnStart = $('#btnStart');
  if (btnStart) {
    btnStart.onclick = () => {
      playBeep(520);
      State.menuMode = 'game';
      showScreen('screenProf');
      updateProfScreenTexts();
      renderProfessors();
    };
  }
  const btnBackProf = $('#btnBackProf');
  if (btnBackProf) {
    btnBackProf.onclick = () => {
      playBeep(330);
      State.menuMode = 'game';
      showScreen('screenStart');
    };
  }
  const btnBackQuestion = $('#btnBackQuestion');
  if (btnBackQuestion) {
    btnBackQuestion.onclick = () => {
      playBeep(330);
      State.isTypewriting = false;
      stopChallengeTimer();
      hideTimerPill();
      if (npcAnimator) npcAnimator.stop();
      cleanupNpcStage('#screenQuestion');
      State.mode = 'area';
      State.menuMode = 'game';
      showScreen('screenProf');
      updateProfScreenTexts();
      renderProfessors();
    };
  }

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    const studyScreen = document.getElementById('screenStudy');
    if (studyScreen && studyScreen.classList.contains('active')) {
      const isSpace = e.key === ' ' || e.code === 'Space';
      if (State.studyQuizActive) {
        if (!State.answered) {
          const idx = ['1', '2', '3', '4'].indexOf(e.key);
          if (idx >= 0) {
            const btns = studyScreen.querySelectorAll('#studyAltGrid .alt-btn');
            if (btns[idx]) btns[idx].click();
          }
        } else if (e.key === 'Enter' || isSpace) {
          e.preventDefault();
          const nextBtn = studyScreen.querySelector('#btnStudyQuizNext');
          if (nextBtn) nextBtn.click();
        }
        return;
      }

      if (e.key === 'ArrowRight' || isSpace || e.key === 'Enter') {
        e.preventDefault();
        handleStudyNext();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStudyPrev();
        return;
      }
      return;
    }

    const qScreen = document.getElementById('screenQuestion');
    const startScreen = document.getElementById('screenStart');

    const isSpace = e.key === ' ' || e.code === 'Space';
    if (isSpace) {
      if (qScreen && qScreen.classList.contains('active')) {
        e.preventDefault();
        if (State.answered) {
          const nextBtn = $('#btnNext');
          if (nextBtn) nextBtn.click();
        }
        return;
      }
      if (startScreen && startScreen.classList.contains('active')) {
        e.preventDefault();
        const btn = $('#btnStart');
        if (btn) btn.click();
        return;
      }
      return;
    }

    if (!qScreen || !qScreen.classList.contains('active')) return;

    if (!State.answered) {
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx >= 0) {
        const btns = $$('#screenQuestion .alt-btn');
        if (btns[idx]) btns[idx].click();
      }
    } else if (e.key === 'Enter') {
      const nextBtn = $('#btnNext');
      if (nextBtn) nextBtn.click();
    }
  });
}

// ===== API DIAGNÓSTICO =====
function installDebugApi() {
  window.mic2 = {
    verificarAleatoriedad(N = 20000) {
      const k = 4;
      const counts = new Array(k).fill(0);
      for (let i = 0; i < N; i++) {
        const s = shuffleArray([0, 1, 2, 3]);
        counts[s[0]]++;
      }
      const expected = N / k;
      const chi2 = counts.reduce((acc, c) => acc + Math.pow(c - expected, 2) / expected, 0);
      const critical = 7.815;
      const passed = chi2 < critical;
      console.log('%c═══ ALEATORIEDAD ═══', 'color:#00bfa5;font-weight:bold');
      counts.forEach((c, i) =>
        console.log(`  ${i}: ${String(c).padStart(5)} (${((c / N) * 100).toFixed(2)}%)`)
      );
      console.log(`Chi² = ${chi2.toFixed(3)} (crítico ${critical})`);
      console.log(
        passed ? '%c✓ PASÓ — uniforme y aleatorio.' : '%c✗ FALLÓ — posible sesgo.',
        passed ? 'color:#4caf50;font-weight:bold' : 'color:#e94560;font-weight:bold'
      );
      return { counts, chi2, passed };
    },
    casos: () => CASOS,
    rondaActual: () => ({
      mode: State.mode,
      area: State.currentArea,
      total: State.casosQueue.length,
      indice: State.currentIndex,
      orden: State.casosQueue.map((c) => c.id)
    }),
    backdrops: () => Object.assign({}, _backdropAvailable),
    npc: () => npcAnimator,
    estudio: () => ({
      area: State.studyArea,
      tarjetas: State.studyCards.length,
      indiceTarjeta: State.studyCardIndex,
      quizActivo: State.studyQuizActive,
      quizApartado: State.studyQuizApartado,
      quizPreguntas: State.studyQuizQuestions.length,
      quizIndice: State.studyQuizIndex
    }),
    // ← NUEVO: diagnóstico rápido del modo "¿Qué es?"
    glosario: () => {
      const vista = document.getElementById('view-que-es');
      const visible = vista ? !vista.classList.contains('hidden') : false;
      const cards = document.querySelectorAll('#glossary-list .glossary-card').length;
      const catActiva = document.querySelector('#glossary-category-menu .glossary-tab.active');
      const subActiva = document.querySelector('#glossary-subarea-menu .glossary-subtab.active');
      return {
        visible,
        conceptosRenderizados: cards,
        categoriaActiva: catActiva ? catActiva.textContent : 'ninguna',
        subareaActiva: subActiva ? subActiva.textContent : 'ninguna'
      };
    },
    cargarEstudio: (areaId) => loadStudyArea(areaId),
    log: () => ErrorLog.load(),
    limpiarLog: () => {
      ErrorLog.clear();
      return 'Log limpiado.';
    },
    descargarPdf: (area = 'Todas') => exportarBitacoraPDF(area),
    abrirBitacora: () => openBitacoraModal()
  };
  console.info(
    '%c[mic2] API lista. Prueba: mic2.verificarAleatoriedad() · mic2.backdrops() · mic2.cargarEstudio("clinico") · mic2.glosario()',
    'color:#9400D3;font-weight:bold'
  );
}

// ===== INIT =====
async function init() {
  bindEvents();
  setupStartButtons();
  createErrorLogButton();
  setupFullscreen();
  if (window.Capacitor && window.Capacitor.isNativePlatform()) {
    document.body.classList.add('is-native-android');
    const CapApp = window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (CapApp && CapApp.addListener) {
      CapApp.addListener('backButton', () => {
        if (document.getElementById('bitacoraModal')) {
          closeBitacoraModal();
          return;
        }
        // ← NUEVO: si el glosario está visible, el botón atrás vuelve al menú
        const vistaGlosario = document.getElementById('view-que-es');
        if (vistaGlosario && !vistaGlosario.classList.contains('hidden')) {
          const btnVolver = document.getElementById('btn-volver-inicio-glosario');
          if (btnVolver) btnVolver.click();
          return;
        }
        const qScreen = document.getElementById('screenQuestion');
        const studyScreen = document.getElementById('screenStudy');
        const profScreen = document.getElementById('screenProf');
        if (qScreen && qScreen.classList.contains('active')) {
          const btn = document.getElementById('btnBackQuestion');
          if (btn) btn.click();
        } else if (studyScreen && studyScreen.classList.contains('active')) {
          const btn = document.getElementById('btnBackStudy');
          if (btn) btn.click();
        } else if (profScreen && profScreen.classList.contains('active')) {
          const btn = document.getElementById('btnBackProf');
          if (btn) btn.click();
        } else {
          CapApp.exitApp();
        }
      });
    }
  }
  injectTimerPill();
  ensureStudyScreen();
  installWheelForwarder();
  initGlossary();  // ← NUEVO
  installDebugApi();

  const statusMsg = $('#statusMsg');
  if (window.location.protocol === 'file:') {
    if (statusMsg) {
      statusMsg.style.color = '#f9c74f';
      statusMsg.innerHTML = '⚠️ Abre con <b>Live Server</b> o <code>npx serve</code>.';
    }
    return;
  }

  const { casos, errores } = await cargarCasos();

  if (statusMsg) {
    if (errores.length > 0) {
      statusMsg.style.color = '#e94560';
      statusMsg.innerHTML =
        `⚠️ ${casos.length} casos cargados. Errores:<br>` +
        errores.map((e) => escapeHtml(e)).join('<br>');
    } else {
      const detalle = getAllPersonajes()
        .map((p) => `${p.icono} ${getCasosByProfesor(p.id).length}`)
        .join(' · ');
      statusMsg.style.color = '#00bfa5';
      statusMsg.innerHTML =
        `✓ ${casos.length} casos cargados y listos<br>` +
        `<span style="font-size:11px;opacity:0.85;">${detalle} · Fisher-Yates ✓</span>`;
    }
  }

  await Promise.all([spriteProcessor.preloadAll(), preloadBackdrops()]);

  const found = Object.keys(_backdropAvailable).length;
  console.info(`[backdrops] ${found}/4 encontrados. Usa mic2.backdrops() para ver detalle.`);

  const profScreen = document.getElementById('screenProf');
  if (profScreen && profScreen.classList.contains('active')) renderProfessors();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
initNativeBackNavigation();

