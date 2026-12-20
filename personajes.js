// personajes.js — Configuración de los 4 profesores NPC

// ✏️ EDITA AQUÍ LOS NOMBRES CUANDO LOS DECIDAS:
const NOMBRES_PROFESORES = {
  clinico: 'Ozuna Baby',
  comunitaria: 'Dolape Fresita',
  educacional: 'Miss Racistada',
  laboral: 'Hertruder'
};

export const PERSONAJES = {
  clinico: {
    id: 'clinico',
    nombre: NOMBRES_PROFESORES.clinico,
    area: 'CLÍNICA',
    icono: '🏥',
    color: '#9400D3',
    descripcion: 'Evaluación de riesgo suicida, C-SSRS, ventana post-alta y planes de seguridad.',
    sprites: {
      base: 'assets/sprites/Clinico.jpeg',
      hablando: 'assets/sprites/Clinico_V1.jpeg',
      acierto: 'assets/sprites/Clinico_V2.jpeg',
      error: 'assets/sprites/Clinico_V3.jpeg',
      pensando: 'assets/sprites/Clinico_V4.jpeg'
    },
    personalidad: {
      ritmoHabla: 18,
      idleAmplitud: 4,
      squashStretch: 0.014,
      saltoAcierto: { y: -18, scaleY: 1.05, duracion: 420 },
      sacudidaError: { amplitud: 9, duracion: 480, amortiguacion: 0.8 }
    }
  },

  comunitaria: {
    id: 'comunitaria',
    nombre: NOMBRES_PROFESORES.comunitaria,
    area: 'COMUNITARIA',
    icono: '🏘️',
    color: '#D96B27',
    descripcion: 'Diagnóstico territorial, ruralidad, determinantes sociales, gatekeepers y postvención.',
    sprites: {
      base: 'assets/sprites/Comunitaria.jpeg',
      hablando: 'assets/sprites/Comunitaria_V1.jpeg',
      acierto: 'assets/sprites/Comunitaria_V2.jpeg',
      error: 'assets/sprites/Comunitaria_V3.jpeg',
      pensando: 'assets/sprites/Comunitaria_V4.jpeg'
    },
    personalidad: {
      ritmoHabla: 18,
      idleAmplitud: 3.5,
      squashStretch: 0.012,
      saltoAcierto: { y: -14, scaleY: 1.04, duracion: 450 },
      sacudidaError: { amplitud: 7, duracion: 500, amortiguacion: 0.75 }
    }
  },

  educacional: {
    id: 'educacional',
    nombre: NOMBRES_PROFESORES.educacional,
    area: 'EDUCACIONAL',
    icono: '🏫',
    color: '#2F6F4E',
    descripcion: 'Protocolo 24h, Guía MINSAL 2019, ciberacoso, detección escolar y postvención.',
    sprites: {
      base: 'assets/sprites/Educacional.jpeg',
      hablando: 'assets/sprites/Educacional_V1.jpeg',
      acierto: 'assets/sprites/Educacional_V2.jpeg',
      error: 'assets/sprites/Educacional_V3.jpeg',
      pensando: 'assets/sprites/Educacional_V4.jpeg'
    },
    personalidad: {
      ritmoHabla: 16,
      idleAmplitud: 4.5,
      squashStretch: 0.016,
      saltoAcierto: { y: -20, scaleY: 1.06, duracion: 380 },
      sacudidaError: { amplitud: 10, duracion: 420, amortiguacion: 0.85 }
    }
  },

  laboral: {
    id: 'laboral',
    nombre: NOMBRES_PROFESORES.laboral,
    area: 'LABORAL',
    icono: '🏭',
    color: '#C44545',
    descripcion: 'Circular 3873 SUSESO, Ley Karin, CEAL-SM, precariedad y Plan de Seguridad Laboral.',
    sprites: {
      base: 'assets/sprites/Laboral.jpeg',
      hablando: 'assets/sprites/Laboral_V1.jpeg',
      acierto: 'assets/sprites/Laboral_V2.jpeg',
      error: 'assets/sprites/Laboral_V3.jpeg',
      pensando: 'assets/sprites/Laboral_V4.jpeg'
    },
    personalidad: {
      ritmoHabla: 16,
      idleAmplitud: 3,
      squashStretch: 0.011,
      saltoAcierto: { y: -15, scaleY: 1.05, duracion: 340 },
      sacudidaError: { amplitud: 11, duracion: 380, amortiguacion: 0.85 }
    }
  }
};

export const NPC_STATE = {
  IDLE: 'idle',
  THINKING: 'thinking',
  TALKING: 'talking',
  HAPPY: 'happy',
  WORRIED: 'worried'
};

export const STATE_TO_SPRITE = {
  [NPC_STATE.IDLE]: 'base',
  [NPC_STATE.THINKING]: 'pensando',
  [NPC_STATE.TALKING]: 'hablando',
  [NPC_STATE.HAPPY]: 'acierto',
  [NPC_STATE.WORRIED]: 'error'
};

export function getPersonaje(id) {
  return PERSONAJES[id];
}

export function getAllPersonajes() {
  return Object.values(PERSONAJES);
}
