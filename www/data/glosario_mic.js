// data/glosario_mic.js
// Enciclopedia conceptual MIC-II — Modo "¿Qué es?"
// Separación granular por categorías, subíndices de área y diferencias técnicas

export const CATEGORIAS_GLOSARIO = [
  { id: 'todos', label: 'Todos (A–Z)' },
  { id: 'escalas', label: 'Escalas' },
  { id: 'concepto_area', label: 'Concepto Área', tieneSubareas: true },
  { id: 'conceptos_suicidio', label: 'Conceptos Suicidio' },
  { id: 'condiciones_ligadas', label: 'Condiciones Ligadas' },
  { id: 'lenguaje_diferencias', label: 'Lenguaje y Diferencias' },
  { id: 'protocolos_normativa', label: 'Protocolos y Normativa' }
];

export const SUBAREAS_GLOSARIO = [
  { id: 'todas', label: 'Todas Áreas' },
  { id: 'Clínica', label: 'Clínica' },
  { id: 'Comunitaria', label: 'Comunitaria' },
  { id: 'Educacional', label: 'Educacional' },
  { id: 'Laboral', label: 'Laboral' }
];

export const glosarioMIC = [
  // =========================================================================
  // 1. ESCALAS E INSTRUMENTOS (Explicación + Puntuación + Análisis)
  // =========================================================================
  {
    id: 'ESC-01',
    termino: 'C-SSRS (Columbia-Suicide Severity Rating Scale)',
    categoria: 'escalas',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Escala semiestructurada de referencia internacional (~5 min) que evalúa la severidad de la ideación suicida y la conducta suicida a lo largo de un continuo graduado. Tiene versiones para adultos y población infanto-juvenil.',
    puntuacion: 'Niveles de ideación (1 a 5) + conducta (6): Nivel 1 = deseo de morir/no despertar; Nivel 2 = pensamientos activos no específicos de matarse; Nivel 3 = ideación activa con método, sin intención ni plan; Nivel 4 = ideación activa con alguna intención, sin plan específico; Nivel 5 = ideación activa con plan específico e intención; Nivel 6 = conducta suicida o actos preparatorios.',
    claveOperativa: 'No es un diagnóstico clínico, sino un disparador de acción: Niveles 1–2 exigen seguimiento y Plan de Seguridad; Nivel 3 exige restricción de medios y derivación prioritaria; Niveles 4, 5 o 6 exigen derivación urgente inmediata y supervisión continua.'
  },
  {
    id: 'ESC-02',
    termino: 'PHQ-9 (Patient Health Questionnaire-9 — Ítem 9)',
    categoria: 'escalas',
    areas: ['Clínica', 'Comunitaria', 'Laboral'],
    definicion: 'Cuestionario autoadministrado de 9 ítems que tamiza síntomas depresivos en las últimas 2 semanas según criterios DSM. Se utiliza masivamente en Atención Primaria (APS), controles de salud ocupacional y pesquisa comunitaria.',
    puntuacion: 'Cada ítem puntúa de 0 (nunca) a 3 (casi todos los días); total 0–27 (5–9 leve; 10–14 moderado; 15–19 moderadamente severo; 20–27 severo). El Ítem 9 evalúa específicamente pensamientos de muerte o autolesión (0 a 3).',
    claveOperativa: 'Regla de oro: cualquier puntaje ≥ 1 en el Ítem 9 obliga inmediatamente a aplicar la escala C-SSRS. Un puntaje total alto sin Ítem 9 positivo igual requiere indagar desesperanza.'
  },
  {
    id: 'ESC-03',
    termino: 'MINI (Mini International Neuropsychiatric Interview — Módulo Suicidio)',
    categoria: 'escalas',
    areas: ['Clínica', 'Laboral'],
    definicion: 'Entrevista diagnóstica psiquiátrica estructurada breve que identifica trastornos del Eje I (depresión, bipolaridad, psicosis, consumo) e incluye un módulo específico de riesgo suicida ponderado por gravedad temporal.',
    puntuacion: 'Suma puntos ponderados según ítems afirmativos (deseo de morir = 1; autolesión = 2; ideación = 6; plan = 10; intento reciente = 10; intento a lo largo de la vida = 4). Cortes: 1–5 riesgo bajo; 6–9 riesgo moderado; ≥ 10 riesgo alto.',
    claveOperativa: 'Su valor radica en detectar comorbilidad psiquiátrica oculta junto al riesgo suicida; no obstante, si hay plan activo o acceso a medios letales, prevalece el criterio clínico de urgencia sobre el puntaje numérico.'
  },
  {
    id: 'ESC-04',
    termino: 'AUDIT (Alcohol Use Disorders Identification Test)',
    categoria: 'escalas',
    areas: ['Clínica', 'Laboral', 'Comunitaria'],
    definicion: 'Cuestionario de 10 preguntas desarrollado por la OMS para detectar consumo de riesgo, consumo perjudicial y probable dependencia de alcohol en los últimos 12 meses.',
    puntuacion: 'Rango 0–40 puntos: 0–7 = bajo riesgo; 8–15 = consumo de riesgo (intervención breve); 16–19 = consumo perjudicial; ≥ 20 = probable dependencia alcohólica (derivación a especialista).',
    claveOperativa: 'El alcohol desinhibe impulsos, estrecha el túnel cognitivo y potencia la letalidad de fármacos/medios. Todo puntaje ≥ 8 obliga a cruzar el resultado con ideación suicida y patrón de consumo en descansos o turnos.'
  },
  {
    id: 'ESC-05',
    termino: 'DAST-10 (Drug Abuse Screening Test)',
    categoria: 'escalas',
    areas: ['Clínica', 'Laboral', 'Comunitaria'],
    definicion: 'Instrumento breve de 10 ítems dicotómicos (Sí/No) que evalúa el grado de consecuencias clínicas y sociales derivadas del consumo de drogas distintas al alcohol (cannabis, cocaína, benzodiacepinas sin receta, opioides).',
    puntuacion: 'Rango 0–10: 0 = sin problemas; 1–2 = nivel bajo; 3–5 = nivel moderado; 6–8 = nivel sustancial; 9–10 = nivel severo.',
    claveOperativa: 'Puntajes ≥ 3 indican consumo problemático que actúa como catalizador proximal de crisis suicida y exige manejo dual (salud mental + adicciones).'
  },
  {
    id: 'ESC-06',
    termino: 'CEAL-SM/SUSESO (Cuestionario de Evaluación del Ambiente Laboral)',
    categoria: 'escalas',
    areas: ['Laboral', 'Educacional'],
    definicion: 'Instrumento oficial obligatorio en Chile desde el 1 de enero de 2023 (en reemplazo del SUSESO/ISTAS21) para vigilar factores de riesgo psicosocial en centros de trabajo.',
    puntuacion: 'Consta de 54 preguntas distribuidas en 12 dimensiones psicosociales más 34 preguntas de caracterización. Clasifica el centro/unidad en Riesgo Bajo (verde), Riesgo Medio (amarillo) o Riesgo Alto (rojo) según prevalencia de exposición.',
    claveOperativa: 'No mide riesgo suicida individual, sino condiciones organizacionales tóxicas (sobrecarga, baja autonomía, acoso, bajo apoyo). Si arroja Riesgo Alto, obliga legalmente al empleador a ejecutar un plan de intervención fiscalizado.'
  },
  {
    id: 'ESC-07',
    termino: 'MBI-GS y CBI (Escalas de evaluación de Burnout)',
    categoria: 'escalas',
    areas: ['Laboral', 'Educacional'],
    definicion: 'Escalas psicométricas para medir desgaste ocupacional crónico: el Maslach Burnout Inventory-General Survey (MBI-GS) evalúa agotamiento, cinismo y eficacia profesional; el Copenhagen Burnout Inventory (CBI) evalúa desgaste personal, laboral y vinculado al trato con usuarios/alumnos.',
    puntuacion: 'Puntajes altos en Agotamiento Emocional y Cinismo/Despersonalización junto a baja Eficacia Profesional indican burnout severo.',
    claveOperativa: 'El burnout es predictor independiente de ideación suicida. Un puntaje alto exige aplicar C-SSRS para descartar ideación encubierta y rediseñar carga laboral.'
  },
  {
    id: 'ESC-08',
    termino: 'JCQ y ERI (Cuestionarios de Demanda-Control y Esfuerzo-Recompensa)',
    categoria: 'escalas',
    areas: ['Laboral'],
    definicion: 'Instrumentos organizacionales: el Job Content Questionnaire (JCQ, Karasek) mide demandas psicológicas, latitud de decisión y apoyo social; el Effort-Reward Imbalance (ERI, Siegrist) mide la razón entre esfuerzo invertido y recompensas (salario, estima, estabilidad).',
    puntuacion: 'En JCQ, alta demanda + bajo control = «alta tensión» (high strain). En ERI, una razón esfuerzo/recompensa > 1,0 indica desequilibrio crónico patógeno.',
    claveOperativa: 'Permiten objetivar en informes laborales si el deterioro psicológico responde a un diseño de puesto patógeno.'
  },
  {
    id: 'ESC-09',
    termino: 'Escala de Desesperanza de Beck (BHS) e Ideación Suicida (SSI)',
    categoria: 'escalas',
    areas: ['Clínica'],
    definicion: 'La BHS (20 ítems V/F) mide expectativas negativas rígidas respecto al futuro; la Escala de Ideación Suicida de Beck (SSI, 19 ítems) cuantifica intensidad, duración, planificación y determinación del deseo de morir.',
    puntuacion: 'En BHS (0–20): 0–3 normal; 4–8 leve; 9–14 moderada; ≥ 15 desesperanza severa (alto marcador de riesgo suicida a mediano plazo).',
    claveOperativa: 'La desesperanza severa (BHS ≥ 9–15) predice conducta suicida incluso cuando el paciente intenta minimizar sus síntomas depresivos.'
  },
  {
    id: 'ESC-10',
    termino: 'Escala de Depresión Geriátrica de Yesavage (GDS-15)',
    categoria: 'escalas',
    areas: ['Clínica', 'Comunitaria'],
    definicion: 'Instrumento de tamizaje de depresión diseñado específicamente para personas mayores de 60 años, evitando ítems somáticos que se confunden con enfermedades médicas o envejecimiento.',
    puntuacion: '15 preguntas dicotómicas (Sí/No): 0–4 normal; 5–8 depresión leve; 9–11 depresión moderada; 12–15 depresión severa.',
    claveOperativa: 'Un puntaje ≥ 5 en personas mayores con dolor crónico, duelo o aislamiento obliga a indagar explícitamente deseos de no despertar e ideación pasiva.'
  },
  {
    id: 'ESC-11',
    termino: 'SDQ y PSC (Cribado socioemocional infanto-juvenil en escuela)',
    categoria: 'escalas',
    areas: ['Educacional', 'Clínica'],
    definicion: 'El Strengths and Difficulties Questionnaire (SDQ) y el Pediatric Symptom Checklist (PSC) son cuestionarios de tamizaje universal/selectivo usados en establecimientos educacionales para detectar dificultades emocionales, conductuales y de pares.',
    puntuacion: 'Identifican rangos normal, limítrofe y clínico en síntomas internalizantes (ansiedad/depresión) y externalizantes.',
    claveOperativa: 'Sirven como alerta temprana escolar; nunca diagnostican riesgo suicida por sí solos y siempre requieren ruta de derivación definida antes de aplicarse.'
  },
  {
    id: 'ESC-12',
    termino: 'SAD PERSONS (Limitaciones como escala única)',
    categoria: 'escalas',
    areas: ['Clínica'],
    definicion: 'Regla mnemotécnica clásica de 10 factores demográficos y clínicos (Sexo masculino, Edad extrema, Depresión, Intento previo, Etanol, Pérdida de pensamiento racional, Sin soporte social, Plan organizado, Sin pareja, Enfermedad somática).',
    puntuacion: '1 punto por ítem (0–10): 0–2 bajo; 3–4 seguimiento; 5–6 considerar hospitalización; 7–10 hospitalización.',
    claveOperativa: 'Advertencia MIC-II: tiene baja sensibilidad y especificidad aislada. Nunca debe usarse para dar de alta a un paciente con plan activo o medios disponibles solo porque sacó bajo puntaje demográfico.'
  },

  // =========================================================================
  // 2. CONCEPTO ÁREA (Separado por Área: Clínica, Comunitaria, Educacional, Laboral)
  // =========================================================================
  {
    id: 'AREA-CLI-01',
    termino: 'Formulación clínica del riesgo suicida',
    categoria: 'concepto_area',
    areas: ['Clínica'],
    definicion: 'Síntesis diagnóstica individualizada que integra factores predisponentes, precipitantes, estado mental actual, severidad de ideación/intención, letalidad/acceso a medios y factores protectores para fundamentar el nivel de riesgo y el plan de cuidados.',
    claveOperativa: 'Supera la simple lista de cotejo: explica por qué este paciente está en riesgo hoy, qué podría precipitar el acto en las próximas horas y qué intervenciones bloquean esa trayectoria.'
  },
  {
    id: 'AREA-CLI-02',
    termino: 'Examen mental enfocado en riesgo suicida',
    categoria: 'concepto_area',
    areas: ['Clínica'],
    definicion: 'Evaluación transversal del estado psíquico actual: apariencia, psicomotricidad (agitación o inhibición severa), afecto (hipotímico, aplanado, lábil), curso y contenido del pensamiento (ideación suicida, desesperanza, ideas delirantes/culpa), sensopercepción (alucinaciones comandatorias), juicio e insight.',
    claveOperativa: 'La combinación de ánimo hipotímico severo + agitación psicomotora + insomnio global + insight deteriorado constituye una emergencia psiquiátrica de altísimo riesgo inmediato.'
  },
  {
    id: 'AREA-CLI-03',
    termino: 'Criterios de hospitalización psiquiátrica vs. manejo ambulatorio intensivo',
    categoria: 'concepto_area',
    areas: ['Clínica'],
    definicion: 'Decisión clínica que define el nivel de contención: la hospitalización se indica ante ideación activa con plan e intención persistente, incapacidad de garantizar seguridad, intento reciente de alta letalidad, psicosis/intoxicación aguda o ausencia total de red contenedora.',
    claveOperativa: 'El manejo ambulatorio intensivo (COC/COSAM) solo es seguro si existe alianza terapéutica, insight preservado, retiro efectivo de medios en domicilio y red familiar supervisora 24/7.'
  },
  {
    id: 'AREA-CLI-04',
    termino: 'Farmacoterapia y paradoja de activación temprana',
    categoria: 'concepto_area',
    areas: ['Clínica'],
    definicion: 'Fenómeno clínico en el inicio de tratamiento antidepresivo (especialmente ISRS en adolescentes y adultos jóvenes) donde la energía psicomotora se recupera antes que el ánimo depresivo o la desesperanza.',
    claveOperativa: 'Durante las primeras 2 a 4 semanas de inicio o ajuste de dosis se requiere monitoreo estrecho semanal y psicoeducación familiar para vigilar agitación, acatisia o impulsividad.'
  },
  {
    id: 'AREA-COM-01',
    termino: 'Mapeo de activos comunitarios y zonas críticas territoriales',
    categoria: 'concepto_area',
    areas: ['Comunitaria'],
    definicion: 'Metodología participativa que georreferencia tanto los puntos de vulnerabilidad del territorio (puntos críticos de acceso a medios, microtráfico, aislamiento urbano, carencia de transporte) como los nodos protectores (juntas de vecinos, clubes de adulto mayor, centros deportivos, líderes locales).',
    claveOperativa: 'Permite diseñar prevención situada en el barrio en lugar de esperar pasivamente que las personas lleguen a consultar al CESFAM.'
  },
  {
    id: 'AREA-COM-02',
    termino: 'Gatekeepers comunitarios (Facilitadores territoriales)',
    categoria: 'concepto_area',
    areas: ['Comunitaria'],
    definicion: 'Dirigentes sociales, voluntarios, cuidadores, líderes religiosos o deportivos capacitados para detectar señales tempranas de sufrimiento psíquico en vecinos, brindar primera ayuda psicológica sin estigma y conectar con la red sanitaria.',
    claveOperativa: 'Son el puente indispensable para reducir la brecha de tratamiento en poblaciones que desconfían de los dispositivos institucionales.'
  },
  {
    id: 'AREA-COM-03',
    termino: 'Determinantes sociales e inequidad territorial en suicidio',
    categoria: 'concepto_area',
    areas: ['Comunitaria'],
    definicion: 'Impacto de variables estructurales del territorio —pobreza multidimensional, cesantía estructural, ruralidad aislada, violencia barrial, sobrecarga de cuidados no remunerados— sobre la distribución desigual de la conducta suicida.',
    claveOperativa: 'Orienta la intervención hacia intersectorialidad municipal (DIDECO, vivienda, empleo, salud) y no solo hacia psicoterapia individual.'
  },
  {
    id: 'AREA-COM-04',
    termino: 'Postvención comunitaria y prevención de clusters territoriales',
    categoria: 'concepto_area',
    areas: ['Comunitaria'],
    definicion: 'Respuesta coordinada tras un suicidio en el barrio o localidad para acompañar a familias dolientes, contener el duelo complicado, evitar memoriales públicos que glamorizan el acto y cortar cadenas de imitación entre jóvenes del sector.',
    claveOperativa: 'Requiere articular equipos de salud primaria, líderes vecinales, escuelas del sector y medios de comunicación locales.'
  },
  {
    id: 'AREA-EDU-01',
    termino: 'Sistema multinivel de prevención escolar (Universal, Selectiva e Indicada)',
    categoria: 'concepto_area',
    areas: ['Educacional'],
    definicion: 'Modelo preventivo escalonado en la escuela: 1) Universal (todo el alumnado: alfabetización emocional, clima escolar, anti-bullying); 2) Selectiva (grupos vulnerables: acoso, repitencia, duelos, diversidad sexual); 3) Indicada (estudiantes con señales de alerta, autolesiones o ideación: evaluación y derivación).',
    claveOperativa: 'Evita reducir la salud mental escolar únicamente a «apagar incendios» en urgencias, instalando promoción y detección precoz.'
  },
  {
    id: 'AREA-EDU-02',
    termino: 'Convivencia escolar y Reglamento Interno (RICE)',
    categoria: 'concepto_area',
    areas: ['Educacional'],
    definicion: 'Conjunto de relaciones cotidianas y marco normativo formativo del establecimiento que regula el trato respetuoso, la inclusión, el abordaje del acoso escolar y los protocolos de actuación frente a vulneraciones o crisis de salud mental.',
    claveOperativa: 'Un RICE meramente punitivo (suspensiones/expulsiones frente a conductas disruptivas o autolesiones) agrava el aislamiento y aumenta el riesgo suicida.'
  },
  {
    id: 'AREA-EDU-03',
    termino: 'Adecuaciones curriculares y retorno escolar protegido',
    categoria: 'concepto_area',
    areas: ['Educacional'],
    definicion: 'Ajustes transitorios de evaluaciones, asistencia, jornada y tutoría académica acordados entre dupla psicosocial, UTP, familia y equipo tratante cuando un estudiante retorna tras una crisis o hospitalización.',
    claveOperativa: 'Evita que la acumulación de pruebas atrasadas y presión académica gatille una recaída inmediata en las primeras semanas de reintegro.'
  },
  {
    id: 'AREA-EDU-04',
    termino: 'Doble foco escolar: bienestar estudiantil y salud mental docente',
    categoria: 'concepto_area',
    areas: ['Educacional', 'Laboral'],
    definicion: 'Principio diagnóstico que reconoce que en Chile más del 75 % de los establecimientos presenta alto riesgo psicosocial docente (CEAL-SM), por lo que un equipo docente quemado (burnout) pierde capacidad de contención emocional hacia los estudiantes.',
    claveOperativa: 'El diagnóstico educacional debe evaluar simultáneamente los factores de riesgo del alumnado y las condiciones laborales de profesores y asistentes de la educación.'
  },
  {
    id: 'AREA-LAB-01',
    termino: 'Organización del trabajo como entorno de riesgo y protección',
    categoria: 'concepto_area',
    areas: ['Laboral'],
    definicion: 'Objeto propio del diagnóstico laboral: analiza cómo la distribución de carga, turnos (ej. 14x14), autonomía, estilo de liderazgo, seguridad contractual y acceso a salud ocupacional aumentan o interrumpen una crisis suicida.',
    claveOperativa: 'No pregunta solo «qué le pasa al trabajador», sino «qué condiciones del puesto o empresa dificultan que pida ayuda o facilitan el acceso a medios».'
  },
  {
    id: 'AREA-LAB-02',
    termino: 'Modelos Demanda-Control (Karasek), Esfuerzo-Recompensa (Siegrist) y Demanda-Recursos',
    categoria: 'concepto_area',
    areas: ['Laboral'],
    definicion: 'Marcos teóricos centrales de la psicología ocupacional: Karasek explica el estrés por alta exigencia con baja autonomía; Siegrist por alto esfuerzo sin reconocimiento/estabilidad; Bakker y Demerouti por sobrecarga con insuficientes recursos de apoyo.',
    claveOperativa: 'Permiten traducir el malestar subjetivo en variables organizacionales modificables por la empresa.'
  },
  {
    id: 'AREA-LAB-03',
    termino: 'Precariedad contractual e inseguridad laboral',
    categoria: 'concepto_area',
    areas: ['Laboral'],
    definicion: 'Modalidades de empleo atípicas o inestables (honorarios, subcontratación, plazos fijos encadenados, amenazas de no renovación) que generan incertidumbre económica y temor a consultar o denunciar maltrato.',
    claveOperativa: 'Constituye un factor de riesgo psicosocial independiente (Guía Metodológica SUSESO 2025) y una barrera directa de acceso a salud mental.'
  },
  {
    id: 'AREA-LAB-04',
    termino: 'Faenas aisladas, turnos extendidos y cultura de hipermasculinidad',
    categoria: 'concepto_area',
    areas: ['Laboral'],
    definicion: 'Configuración ocupacional típica de minería, construcción, transporte y agricultura: desarraigo familiar por turnos (14x14), estigma frente a la vulnerabilidad emocional («cultura macho»), consumo en descansos y disponibilidad física de medios letales (altura, maquinaria, sustancias).',
    claveOperativa: 'Exige protocolos activos de vigilancia por pares/supervisores, resguardo de medios en campamento/faena y atención oportuna sin estigma.'
  },

  // =========================================================================
  // 3. CONCEPTOS SUICIDIO (Ideas nucleares, mecanismos y términos del fenómeno)
  // =========================================================================
  {
    id: 'SUI-01',
    termino: 'Teoría Interpersonal del Suicidio (Joiner, 2005)',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Modelo explicativo que postula que el deseo suicida surge cuando coexisten dos percepciones dolorosas: 1) Pertenencia frustrada («estoy solo, nadie me comprende, no pertenezco») y 2) Percepción de ser una carga («soy un estorbo, todos estarían mejor sin mí»). Para pasar al acto se requiere un tercer elemento: la Capacidad Adquirida para el Suicidio.',
    claveOperativa: 'Permite detectar el núcleo cognitivo suicida en el discurso cotidiano («mi familia estaría mejor sin mí» tras un despido o enfermedad).'
  },
  {
    id: 'SUI-02',
    termino: 'Capacidad adquirida para el suicidio',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Laboral', 'Educacional'],
    definicion: 'Tercer componente del modelo de Joiner: habituación progresiva al dolor físico y pérdida del miedo natural a la muerte, adquirida mediante autolesiones previas, intentos anteriores, exposición repetida a trauma/violencia o familiaridad profesional con medios letales (armas, fármacos, altura).',
    claveOperativa: 'Explica por qué profesionales de salud, fuerzas de orden o personas con autolesiones previas tienen mayor letalidad al intentar suicidarse.'
  },
  {
    id: 'SUI-03',
    termino: 'Anomia e integración/regulación social (Durkheim, 1897)',
    categoria: 'conceptos_suicidio',
    areas: ['Comunitaria', 'Laboral'],
    definicion: 'Teoría sociológica que clasifica el suicidio según el equilibrio de dos fuerzas sociales: integración (pertenencia a grupos) y regulación (normas y límites claros). Su déficit genera suicidio egoísta (aislamiento) y suicidio anómico (crisis económicas, desempleo, pérdida abrupta de rol).',
    claveOperativa: 'Fundamenta por qué las crisis económicas, la cesantía y el desarraigo comunitario elevan las tasas poblacionales de suicidio.'
  },
  {
    id: 'SUI-04',
    termino: 'Túnel cognitivo y rigidez de pensamiento',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Educacional', 'Laboral'],
    definicion: 'Estrechamiento agudo de la atención y de la resolución de problemas durante una crisis emocional intensa, donde la persona percibe el dolor como intolerable e interminable y visualiza la muerte como la única salida posible.',
    claveOperativa: 'Durante el túnel cognitivo no sirven las discusiones filosóficas largas; se requiere contención empática, reducción de estímulos, compañía y retraso del impulso.'
  },
  {
    id: 'SUI-05',
    termino: 'Letalidad (objetiva vs. percibida) y rescatabilidad',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Laboral', 'Educacional'],
    definicion: 'Variables de evaluación de un intento o plan: Letalidad objetiva es el peligro médico real del método; Letalidad percibida es cuán mortal creía la persona que sería; Rescatabilidad es la probabilidad de ser descubierto o auxiliado según el lugar y hora elegidos.',
    claveOperativa: 'Un intento con baja letalidad médica pero alta letalidad percibida y baja rescatabilidad (ej. aislarse sin teléfono) refleja altísima intencionalidad suicida.'
  },
  {
    id: 'SUI-06',
    termino: 'Contagio suicida: Efecto Werther vs. Efecto Papageno',
    categoria: 'conceptos_suicidio',
    areas: ['Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'El Efecto Werther es el aumento de suicidios por imitación tras la difusión sensacionalista o detallada de un caso (método, lugar, idealización). El Efecto Papageno es el efecto protector de difundir historias de superación de crisis y líneas de ayuda.',
    claveOperativa: 'Guía toda comunicación institucional tras un suicidio en escuelas, empresas y prensa: jamás describir el método ni romantizar al fallecido.'
  },
  {
    id: 'SUI-07',
    termino: 'Restricción y aseguramiento de medios letales',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Intervención ambiental que elimina o dificulta el acceso rápido a métodos letales (custodia de medicamentos por un familiar, retiro de armas, bloqueo de accesos en altura, resguardo de cuerdas/químicos en faena).',
    claveOperativa: 'Como la crisis suicida aguda suele ser transitoria, interponer tiempo y distancia física respecto al medio letal salva vidas sin que la persona simplemente «busque otro método».'
  },
  {
    id: 'SUI-08',
    termino: 'Señales de alerta proximales (inminencia)',
    categoria: 'conceptos_suicidio',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Conductas que indican riesgo agudo en horas o días: despedidas verbales o en redes sociales, regalo de objetos valiosos, cierre de asuntos/cuentas, búsqueda de métodos, agitación extrema, insomnio severo o calma repentina inexplicable tras desesperación.',
    claveOperativa: 'La calma repentina tras angustia intensa suele significar que la persona ya tomó la decisión y siente alivio al creer que su sufrimiento terminará.'
  },

  // =========================================================================
  // 4. CONDICIONES LIGADAS (Enfermedades médicas / psicológicas y por qué)
  // =========================================================================
  {
    id: 'COND-01',
    termino: 'Episodio Depresivo Mayor y Desesperanza',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica', 'Laboral', 'Educacional', 'Comunitaria'],
    definicion: 'Trastorno del ánimo con tristeza profunda/hipotimia, anhedonia, fatiga, alteraciones del sueño/apetito y cogniciones de inutilidad o culpa.',
    claveOperativa: 'Por qué se liga al suicidio: distorsiona la evaluación de la realidad (tríada cognitiva negativa de Beck), genera desesperanza rígida y agota la capacidad de afrontamiento. Presente en más del 50–60 % de los fallecimientos por suicidio.'
  },
  {
    id: 'COND-02',
    termino: 'Trastorno Bipolar (Fases depresivas y estados mixtos)',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica'],
    definicion: 'Trastorno afectivo crónico que alterna episodios depresivos con episodios de manía, hipomanía o estados mixtos (síntomas depresivos e impulsividad/energía simultáneos).',
    claveOperativa: 'Por qué se liga al suicidio: tiene una de las tasas más altas de mortalidad por suicidio (15–20 veces mayor que la población general), concentrándose el máximo peligro en episodios depresivos graves y estados mixtos con alta agitación e impulsividad.'
  },
  {
    id: 'COND-03',
    termino: 'Trastorno Límite de la Personalidad (TLP) y desregulación emocional',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica', 'Educacional'],
    definicion: 'Patrón persistente de inestabilidad afectiva, temor intenso al abandono, impulsividad, vacío crónico y dificultades vinculares.',
    claveOperativa: 'Por qué se liga al suicidio: la hipersensibilidad al rechazo interpersonal y la impulsividad ante conflictos agudos generan crisis suicidas recurrentes; nunca deben desestimarse como «manipulación».'
  },
  {
    id: 'COND-04',
    termino: 'Trastorno por Consumo de Alcohol y Sustancias (Consumo Dual)',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica', 'Laboral', 'Comunitaria'],
    definicion: 'Uso perjudicial o dependencia de alcohol, benzodiacepinas, cocaína, cannabis u otras sustancias, frecuentemente asociado a trastornos del ánimo o ansiedad.',
    claveOperativa: 'Por qué se liga al suicidio: desinhibe el control frontal de impulsos, empeora el ánimo depresivo a mediano plazo, deteriora redes familiares/laborales y potencia la toxicidad de sobredosis medicamentosas.'
  },
  {
    id: 'COND-05',
    termino: 'Esquizofrenia y Episodios Psicóticos Agudos',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica'],
    definicion: 'Trastornos caracterizados por pérdida del juicio de realidad (delirios, alucinaciones auditivas, desorganización) y deterioro funcional.',
    claveOperativa: 'Por qué se liga al suicidio: las alucinaciones auditivas comandatorias («mátate»), los delirios persecutorios/de culpa y la depresión post-psicótica (al recuperar conciencia del impacto de la enfermedad) elevan dramáticamente el riesgo.'
  },
  {
    id: 'COND-06',
    termino: 'Burnout laboral (Síndrome de desgaste profesional)',
    categoria: 'condiciones_ligadas',
    areas: ['Laboral', 'Educacional'],
    definicion: 'Agotamiento emocional, despersonalización/cinismo e ineficacia profesional derivados de estrés laboral crónico no resuelto.',
    claveOperativa: 'Por qué se liga al suicidio: deteriora el juicio, erosiona el sentido vital asociado al trabajo y actúa como predictor independiente de ideación suicida incluso antes de cumplir criterios completos de depresión mayor.'
  },
  {
    id: 'COND-07',
    termino: 'Dolor crónico, enfermedad médica grave y polifarmacia',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica', 'Comunitaria', 'Laboral'],
    definicion: 'Patologías somáticas incapacitantes (dolor neuropático/oncológico, enfermedades neurodegenerativas, pérdida sensorial/funcional) acompañadas de múltiples fármacos diarios, especialmente frecuentes en personas mayores.',
    claveOperativa: 'Por qué se liga al suicidio: el dolor físico intratable genera deseo de escape, sensación de ser una carga para cuidadores y acceso inmediato a dosis letales de medicamentos en el hogar.'
  },
  {
    id: 'COND-08',
    termino: 'Trastorno de Estrés Postraumático (TEPT) y trauma complejo',
    categoria: 'condiciones_ligadas',
    areas: ['Clínica', 'Laboral', 'Educacional'],
    definicion: 'Secuela psicológica tras exposición a violencia sexual, maltrato infantil, accidentes graves o violencia laboral, con reexperimentación, hiperactivación y evitación.',
    claveOperativa: 'Por qué se liga al suicidio: la hiperactivación autonómica persistente, el insomnio crónico y la vergüenza/culpa traumática incrementan tanto la ideación como la capacidad adquirida.'
  },

  // =========================================================================
  // 5. LENGUAJE TÉCNICO Y DIFERENCIAS (Para no confundir conceptos en examen)
  // =========================================================================
  {
    id: 'DIF-01',
    termino: 'Factor Distal (Predisponente) vs. Factor Proximal (Precipitante)',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Distal (o predisponente) es la vulnerabilidad de fondo acumulada en la historia o estructura (ej. intento previo hace años, depresión recurrente, trauma infantil, precariedad crónica). Proximal (o precipitante) es el gatillante inmediato que detona la crisis actual en días u horas (ej. carta de despido hoy, ruptura amorosa, humillación pública, consumo agudo).',
    claveOperativa: 'Regla práctica: lo DISTAL explica «por qué esta persona es vulnerable»; lo PROXIMAL explica «por qué la crisis ocurre hoy». En la urgencia se interviene primero sobre lo proximal (contención, retiro de medios), mientras el tratamiento aborda lo distal.'
  },
  {
    id: 'DIF-02',
    termino: 'Ideación Suicida Pasiva vs. Ideación Suicida Activa',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Pasiva = deseo de morir, desaparecer o no despertar sin intención ni conducta de provocárselo («ojalá me atropellaran», «no quiero despertar mañana»). Activa = pensamientos explícitos de realizar una acción para quitarse la vida (puede ser sin plan, con método o con plan e intención).',
    claveOperativa: 'Diferencia clave: la ideación pasiva no implica inmediatez de acto por sí sola, pero si se acompaña de desesperanza severa, aislamiento o consumo, puede transitar rápidamente a ideación activa.'
  },
  {
    id: 'DIF-03',
    termino: 'Autolesión No Suicida (NSSI) vs. Intento de Suicidio',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Educacional'],
    definicion: 'NSSI = daño corporal deliberado (cortes, quemaduras) SIN intención de morir, usado para regular dolor emocional intenso o salir de la disociación. Intento de suicidio = conducta autolesiva CON algún grado de intención explícita o implícita de morir.',
    claveOperativa: 'Diferencia clave: se distinguen por la intención de morir, pero ambas requieren intervención urgente porque la NSSI habitual aumenta la capacidad adquirida y predice futuros intentos.'
  },
  {
    id: 'DIF-04',
    termino: 'Plan de Seguridad (Stanley & Brown) vs. «Contrato de No Suicidio»',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Laboral', 'Educacional', 'Comunitaria'],
    definicion: 'El Plan de Seguridad es una herramienta colaborativa escrita con pasos concretos de afrontamiento, contactos y retiro de medios. El «Contrato de No Suicidio» es pedirle al paciente que firme o prometa que «no se va a matar».',
    claveOperativa: 'Diferencia clave: los contratos de no suicidio NO tienen evidencia de eficacia, generan una falsa sensación de seguridad en el profesional y están contraindicados; siempre se usa Plan de Seguridad.'
  },
  {
    id: 'DIF-05',
    termino: 'Burnout Laboral vs. Episodio Depresivo Mayor',
    categoria: 'lenguaje_diferencias',
    areas: ['Laboral', 'Educacional', 'Clínica'],
    definicion: 'El Burnout está específicamente vinculado al contexto laboral (agotamiento, cinismo hacia el trabajo, sensación de ineficacia profesional). La Depresión Mayor invade todas las esferas de la vida (anhedonia generalizada, culpa global, alteraciones neurovegetativas).',
    claveOperativa: 'Diferencia clave: el burnout mejora parcialmente al alejarse del estresor laboral y requiere rediseñar condiciones de trabajo; la depresión requiere tratamiento clínico/farmacológico integral, aunque ambos suelen coexistir.'
  },
  {
    id: 'DIF-06',
    termino: 'Insight Preservado vs. Insight Parcial vs. Insight Deteriorado',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Laboral', 'Educacional'],
    definicion: 'Preservado = reconoce su malestar, comprende el riesgo y acepta ayuda. Parcial = reconoce síntomas («duermo mal, estoy estresado») pero minimiza el peligro o rechaza derivación («no tengo tiempo para enfermarme»). Deteriorado/Nulo = niega problema tras intento grave o presenta pérdida de juicio de realidad.',
    claveOperativa: 'Diferencia clave: a menor insight, menor confiabilidad del compromiso verbal del paciente y mayor necesidad de activar red familiar/institucional supervisora.'
  },
  {
    id: 'DIF-07',
    termino: 'Prevención Universal vs. Selectiva vs. Indicada',
    categoria: 'lenguaje_diferencias',
    areas: ['Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Universal = dirigida a toda la población/escuela/empresa sin distinción (ej. campañas antiestigma, convivencia). Selectiva = dirigida a subgrupos con mayor exposición a factores de riesgo (ej. turnos 14x14, víctimas de bullying, adultos mayores solos). Indicada = dirigida a individuos que ya muestran señales tempranas, autolesiones o ideación.',
    claveOperativa: 'Diferencia clave: el nivel de intervención determina si aplicas talleres grupales (universal/selectiva) o evaluación individual con C-SSRS y derivación (indicada).'
  },
  {
    id: 'DIF-08',
    termino: 'Tamizaje (Cribado) vs. Evaluación Diagnóstica Formal',
    categoria: 'lenguaje_diferencias',
    areas: ['Clínica', 'Educacional', 'Laboral', 'Comunitaria'],
    definicion: 'Tamizaje = aplicación rápida de escalas breves (PHQ-9 ítem 9, SDQ) para identificar quién podría estar en riesgo. Evaluación diagnóstica = entrevista estructurada profunda (C-SSRS, examen mental, triangulación con terceros) para formular nivel de riesgo y plan.',
    claveOperativa: 'Diferencia clave: un tamizaje positivo nunca es un diagnóstico definitivo ni reemplaza la entrevista clínica, pero obliga a realizarla.'
  },

  // =========================================================================
  // 6. PROTOCOLOS Y NORMATIVA (Marco legal, guías y dispositivos en Chile)
  // =========================================================================
  {
    id: 'NORM-01',
    termino: 'Protocolo de Actuación 24 Horas (MINSAL / MINEDUC)',
    categoria: 'protocolos_normativa',
    areas: ['Educacional', 'Clínica'],
    definicion: 'Directriz intersectorial chilena que establece los pasos obligatorios que debe ejecutar un establecimiento educacional dentro de las primeras 24 horas tras detectar ideación suicida, intento o suicidio de un estudiante.',
    claveOperativa: 'Exige: 1) primera acogida segura sin dejar solo al estudiante; 2) comunicación y orientación a apoderados; 3) derivación formal escrita a red de salud (APS/COSAM/Urgencia); 4) seguimiento de vinculación y adecuaciones escolares.'
  },
  {
    id: 'NORM-02',
    termino: 'Circular N° 3873 de la SUSESO (2025)',
    categoria: 'protocolos_normativa',
    areas: ['Laboral'],
    definicion: 'Normativa vigente desde el 1 de diciembre de 2025 que incorpora al Compendio de Normas de la Ley N° 16.744 asistencia técnica preventiva y reactiva frente al suicidio en el ámbito laboral.',
    claveOperativa: 'Obliga a empleadores a gestionar FRPSL y protocolos contra violencia/acoso, y obliga a mutualidades e IST a entregar atención psicológica temprana a trabajadores que presencien un suicidio en el trabajo.'
  },
  {
    id: 'NORM-03',
    termino: 'Ley N° 21.643 (Ley Karin) y Ley N° 20.607',
    categoria: 'protocolos_normativa',
    areas: ['Laboral'],
    definicion: 'Marco legal chileno que previene, investiga y sanciona el acoso laboral, el acoso sexual y la violencia en el trabajo. La Ley Karin eliminó el requisito de reiteración para configurar acoso laboral e impuso protocolos preventivos obligatorios con perspectiva de género.',
    claveOperativa: 'Reconoce el entorno laboral hostil como riesgo psicosocial grave que puede derivar en daño psíquico severo o suicidio; protege al denunciante contra represalias.'
  },
  {
    id: 'NORM-04',
    termino: 'Ley N° 16.744 y Calificación de Enfermedad Profesional Mental',
    categoria: 'protocolos_normativa',
    areas: ['Laboral', 'Clínica'],
    definicion: 'Seguro social obligatorio contra riesgos de accidentes del trabajo y enfermedades profesionales en Chile, administrado por mutualidades (ACHS, Mutual, IST) e ISL.',
    claveOperativa: 'Permite calificar trastornos depresivos, ansiosos o de estrés agudo como enfermedad profesional cuando existe relación causal directa con agentes psicosociales o acoso laboral, garantizando prestaciones integrales y medidas correctivas.'
  },
  {
    id: 'NORM-05',
    termino: 'Protocolo de Vigilancia de Riesgos Psicosociales Laborales (MINSAL)',
    categoria: 'protocolos_normativa',
    areas: ['Laboral', 'Educacional'],
    definicion: 'Normativa sanitaria obligatoria (2013, actualizada 2017 y 2023) que exige a todos los centros de trabajo medir riesgos psicosociales mediante CEAL-SM/SUSESO e intervenir organizacionalmente cuando se detecta riesgo medio o alto.',
    claveOperativa: 'En el sector educacional chileno reveló que más del 75 % de los establecimientos presenta riesgo psicosocial alto.'
  },
  {
    id: 'NORM-06',
    termino: 'Línea *4141 de Prevención del Suicidio (MINSAL)',
    categoria: 'protocolos_normativa',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Fono nacional gratuito y confidencial operativo 24/7 en Chile, atendido por psicólogos especializados en intervención en crisis suicida, coordinado con SAMU (131), Carabineros (133) y Bomberos (132).',
    claveOperativa: 'Debe figurar en el Paso 5 de todo Plan de Seguridad y en la señalética visible de escuelas, faenas y centros comunitarios.'
  },
  {
    id: 'NORM-07',
    termino: 'Estrategia Nacional de Prevención del Suicidio 2025–2034 (MINSAL)',
    categoria: 'protocolos_normativa',
    areas: ['Clínica', 'Comunitaria', 'Educacional', 'Laboral'],
    definicion: 'Hoja de ruta nacional de salud pública que articula vigilancia epidemiológica, trabajo intersectorial (Salud, Educación, Trabajo, Municipios), formación de gatekeepers, restricción de medios letales, cobertura responsable y continuidad de cuidados.',
    claveOperativa: 'Establece que la prevención del suicidio es una responsabilidad multisectorial y no exclusiva de la psiquiatría hospitalaria.'
  },
  {
    id: 'NORM-08',
    termino: 'ISO 45003:2021 (Gestión de Salud y Seguridad Psicológica en el Trabajo)',
    categoria: 'protocolos_normativa',
    areas: ['Laboral'],
    definicion: 'Primer estándar internacional que proporciona directrices para gestionar riesgos psicosociales y promover el bienestar psicológico dentro de un sistema de gestión SST (ISO 45001).',
    claveOperativa: 'Aporta estándares internacionales de liderazgo, comunicación y diseño del trabajo que complementan la legislación chilena.'
  }
];
