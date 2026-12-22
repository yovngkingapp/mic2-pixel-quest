// js/native_back.js
// Navegación nativa con el botón/gesto Atrás de Android (SPA History + Guard de salida)

let ultimoIntentoSalida = 0;
let ignorarSiguientePop = false;

function mostrarToastSalida(mensaje) {
  let toast = document.getElementById('native-back-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'native-back-toast';
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(15, 23, 42, 0.95)',
      color: '#f8fafc',
      border: '2px solid #38bdf8',
      borderRadius: '999px',
      padding: '10px 18px',
      fontSize: '13px',
      fontFamily: 'inherit',
      zIndex: '10000',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      transition: 'opacity 0.2s ease',
      pointerEvents: 'none'
    });
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 2000);
}

function getVistaActualId() {
  // 1. Overlays / Modales de nivel superior
  const glosario = document.getElementById('view-que-es');
  if (glosario && !glosario.classList.contains('hidden')) {
    return 'overlay:glosario';
  }

  // Cualquier modal visible (bitácora de errores, estudio guiado, etc.)
  const modales = document.querySelectorAll('.modal:not(.hidden), [role="dialog"]:not(.hidden)');
  for (const m of modales) {
    if (m.offsetParent !== null) {
      return `modal:${m.id || 'dialog'}`;
    }
  }

  // 2. Pantallas principales (.screen.active)
  const screenActiva = document.querySelector('.screen.active');
  if (screenActiva && screenActiva.id) {
    return `screen:${screenActiva.id}`;
  }

  return 'screen:start';
}

function retrocederUnNivelEnApp() {
  // Nivel 1: Si está abierto el glosario "¿Qué es?", cerrarlo usando su propio botón
  const glosario = document.getElementById('view-que-es');
  if (glosario && !glosario.classList.contains('hidden')) {
    const btnVolverGlosario = document.getElementById('btn-volver-inicio-glosario');
    if (btnVolverGlosario) {
      btnVolverGlosario.click();
    } else {
      glosario.classList.add('hidden');
    }
    return true;
  }

  // Nivel 2: Si hay algún modal abierto (ej. bitácora de errores o resumen), cerrarlo
  const modales = document.querySelectorAll('.modal:not(.hidden), [role="dialog"]:not(.hidden)');
  for (const m of modales) {
    if (m.offsetParent !== null) {
      const btnCerrar = m.querySelector('[data-close], .close-btn, .btn-cerrar, button[id*="cerrar"], button[id*="volver"]');
      if (btnCerrar) {
        btnCerrar.click();
      } else {
        m.classList.add('hidden');
      }
      return true;
    }
  }

  // Nivel 3: Si estamos en pantalla de juego/batalla o estudio, volver a selección de área o inicio
  const screenActiva = document.querySelector('.screen.active');
  if (screenActiva) {
    const id = screenActiva.id || '';
    // Si NO es la pantalla de inicio (primera .screen)
    const primeraScreen = document.querySelector('.screen');
    if (primeraScreen && screenActiva !== primeraScreen) {
      // Buscar botón de volver dentro de la barra superior de la pantalla activa
      const btnVolver = screenActiva.querySelector(
        '.top-bar button, button[id*="back"], button[id*="volver"], button[id*="menu"], button[id*="inicio"]'
      );
      if (btnVolver) {
        btnVolver.click();
        return true;
      }
      // Fallback directo: volver a la pantalla inicial
      screenActiva.classList.remove('active');
      primeraScreen.classList.add('active');
      return true;
    }
  }

  return false; // Ya estamos en el inicio
}

export function initNativeBackNavigation() {
  // Sembrar estado base en el historial para atrapar el botón Atrás
  if (!window.history.state || !window.history.state.micNav) {
    window.history.replaceState({ micNav: 'root' }, '');
    window.history.pushState({ micNav: 'guard' }, '');
  }

  let vistaAnterior = getVistaActualId();

  // Observar cambios de pantalla o apertura de overlays para registrar historial
  const observer = new MutationObserver(() => {
    const vistaNueva = getVistaActualId();
    if (vistaNueva !== vistaAnterior) {
      vistaAnterior = vistaNueva;
      if (!ignorarSiguientePop && vistaNueva !== 'screen:start-screen' && vistaNueva !== 'screen:screen-start') {
        window.history.pushState({ micNav: vistaNueva }, '');
      }
    }
  });

  observer.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'style']
  });

  // Escuchar el evento nativo de retroceso del WebView / Android
  window.addEventListener('popstate', () => {
    ignorarSiguientePop = true;
    const retrocedio = retrocederUnNivelEnApp();
    vistaAnterior = getVistaActualId();

    if (retrocedio) {
      // Reponer el estado guard para seguir atrapando futuros "Atrás"
      window.history.pushState({ micNav: vistaAnterior }, '');
      setTimeout(() => { ignorarSiguientePop = false; }, 50);
      return;
    }

    // Ya estamos en el menú principal: pedir doble toque para salir
    const ahora = Date.now();
    if (ahora - ultimoIntentoSalida < 2000) {
      // Permitir minimizar/salir
      setTimeout(() => { ignorarSiguientePop = false; }, 50);
      return;
    }

    ultimoIntentoSalida = ahora;
    window.history.pushState({ micNav: 'guard' }, '');
    mostrarToastSalida('Pulsa Atrás de nuevo para salir de MIC-II');
    setTimeout(() => { ignorarSiguientePop = false; }, 50);
  });
}
