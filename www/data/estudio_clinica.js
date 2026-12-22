// data/estudio_clinica.js
// Material de estudio guiado — Área Clínica (MIC-II)
// Fuente: ME_MIC-2_Clinica-v2.docx / Clinica.md
// Estructura compatible con app.js → loadStudyArea('clinico')

export const estudioClinica = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Clínico',
  area: 'clinico',
  fuente: 'ME_MIC-2_Clinica-v2.docx',
  tarjetas: [
    // ==================== CAPÍTULO 1 ====================
    {
      id: 'CLIN-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Magnitud mundial, Américas y Chile: modelos explicativos',
      pagina: '2',
      contenido: `• Magnitud global: Más de 720.000 personas mueren por suicidio cada año; constituye la tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Multicausalidad y modelos teóricos: Convergen factores biológicos, psicológicos, sociales y culturales. Durkheim (1897) vincula el fenómeno al debilitamiento de la integración y regulación social; Joiner (2005) (Teoría Interpersonal) lo explica por la combinación de pertenencia frustrada y percepción de ser una carga para otros.
• Panorama regional: Las Américas son la única región de la OMS con incremento sostenido de mortalidad por suicidio desde el año 2000, superando las 100.000 muertes anuales (OPS, 2025).
• Situación en Chile (2024): Se registraron 1.984 suicidios, con una tasa cercana a 10,5 por 100.000 habitantes (superior a la de homicidios). Cuatro de cada cinco casos corresponden a hombres (80 %) y las personas mayores concentran las tasas más altas.`
    },
    {
      id: 'CLIN-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.1 Estrategia Nacional 2025–2034 y Guía Clínica AUGE',
      pagina: '2-3',
      contenido: `• Estrategia Nacional para la Prevención del Suicidio 2025–2034 (MINSAL):
  - Tres pilares: 1) gobernanza y coordinación intersectorial; 2) toma de decisiones informada por evidencia; 3) equidad e inclusión.
  - Seis componentes: prevención comunitaria, reducción de medios, comunicación segura, sistema de ayuda en crisis, continuidad de cuidados y postvención.
  - Condición operativa: la continuidad de cuidados exige atención oportuna, seguimiento constante y articulación entre servicios de salud y apoyos no especializados.
• Guía Clínica AUGE de Depresión ≥ 15 años (MINSAL, 2013) — Estándar mínimo de cuidado:
  - Evaluar periódicamente el riesgo suicida en todo paciente con depresión.
  - Todo paciente depresivo con intento suicida debe ser evaluado por especialista e ingresar a tratamiento por depresión en el período entre el intento y dicha evaluación psiquiátrica.
  - Criterios perentorios de hospitalización: 1) alta letalidad del intento; 2) intentos previos; 3) red de apoyo escasa o nula; 4) enfermedad psiquiátrica comórbida descompensada.`
    },
    {
      id: 'CLIN-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.2 Síntesis cuantitativa: prevalencia, riesgos relativos y brechas',
      pagina: '2-3',
      contenido: `• Prevalencia y peso de la depresión en Chile:
  - 17,4 % de los adultos chilenos ha presentado ideación suicida alguna vez en la vida (depresión como principal factor asociado; ORa ≥ 4,54).
  - Un episodio depresivo mayor único casi cuadruplica el riesgo de intento suicida (OR 3,98).
  - En pacientes depresivos de atención secundaria, un intento previo multiplica ~13 veces la probabilidad de reintento (OR 13,15; Salvo et al., 2019).
• Brechas del sistema asistencial y ventanas críticas:
  - Brecha de atención: solo el 38,5 % de las personas diagnosticadas con trastorno mental en Chile recibe atención en salud mental (Vicente et al., 2016).
  - Contacto previo en APS: cerca del 45 % de quienes mueren por suicidio consultaron en atención primaria durante el mes previo (Luoma et al., 2002).
  - Ventana post-alta (0–3 meses): tasa de 1.132 por 100.000 personas-año; asciende a 2.078 por 100.000 si el ingreso fue por ideación o conducta suicida.
  - Persona mayor hospitalizada en Chile: cerca de 1 de cada 5 (20 %) reiteró el intento tras el egreso; precipitantes principales: conflictos familiares y emociones adversas (Salvo et al., 2025).
  - Efectividad SPI+: Plan de Seguridad con seguimiento telefónico reduce un 45 % las conductas suicidas a 6 meses (OR 0,56) y más que duplica la adherencia ambulatoria (OR 2,06).`
    },
    {
      id: 'CLIN-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.3 Protocolo de lectura clínica en 10 pasos (Pasos 1 a 5)',
      pagina: '4-5',
      contenido: `El razonamiento diagnóstico se organiza en diez pasos documentables donde cada vacío se transforma en una pregunta clínica:
• Paso 1. Delimitar el problema: Identificar quién es la persona (edad, sexo, ocupación, red), qué evento motivó la consulta, en qué contexto asistencial (urgencia, APS, post-alta) y cuál es la demanda explícita.
• Paso 2. Reconstruir la trayectoria: Número, método, letalidad médica y circunstancias de intentos previos; hospitalizaciones; diagnósticos; fármacos, dosis, duración, adherencia y abandonos. Un intento previo «lejano» o «leve» sigue siendo el predictor individual más fuerte de muerte posterior.
• Paso 3. Evaluar ideación actual con C-SSRS: Explorar las 6 preguntas graduadas (1: deseo de estar muerto; 2: pensamientos activos no específicos; 3: método sin plan ni intención; 4: intención sin plan específico; 5: plan específico e intención; 6: conducta suicida en últimos 3 meses o alguna vez).
• Paso 4. Evaluar conducta y preparación: Acumulación de fármacos, adquisición de armas, entrega de pertenencias, notas de despedida o ensayos. La preparación observable transforma la ideación en riesgo inminente.
• Paso 5. Identificar factores proximales, distales y protectores: Proximales (operan hoy: egreso reciente, duelo agudo, desempleo, acceso a medios, insomnio severo, consumo); Distales (historia: intentos previos, depresión recurrente, trauma, antecedente familiar); Protectores (recursos reales: red disponible, adherencia, insight, motivos para vivir, ausencia de medios).`
    },
    {
      id: 'CLIN-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.3 Protocolo de lectura clínica en 10 pasos (Pasos 6 a 10)',
      pagina: '5',
      contenido: `• Paso 6. Formular el nivel de riesgo: Clasificar en bajo, moderado, alto o crítico mediante reglas explícitas defendibles (no por simple suma aritmética de factores).
• Paso 7. Definir la hipótesis diagnóstica: El riesgo suicida no es un diagnóstico aislado; se formula articulado al cuadro de base (ej. trastorno depresivo mayor recurrente, episodio con síntomas psicóticos, duelo complicado, consumo problemático) explicando su interacción.
• Paso 8. Proponer intervenciones inmediatas: Secuencia con responsable y plazo: seguridad física (retiro/resguardo de medios, acompañamiento), derivación prioritaria (urgencia, COSAM, hospitalización), Plan de Seguridad escrito, ajuste farmacológico, contacto telefónico estructurado y coordinación intersectorial.
• Paso 9. Identificar información faltante: Determinar qué dato falta y quién lo aporta (informante colateral, revisión de domicilio, historial de recetas/licencias, equipo tratante previo). Un dato faltante es un riesgo no estimado.
• Paso 10. Documentar y reevaluar: Registrar nivel, factores, plan y seguimiento en ficha clínica; reevaluar en cada contacto y ante cualquier cambio de tratamiento, red o estresores.`
    },
    {
      id: 'CLIN-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.4 Diccionario operacional: ideación, intento, NSSI y señales críticas',
      pagina: '5-6',
      contenido: `• Ideación pasiva («preferiría no despertar»): Aplicar C-SSRS 1–2; nunca minimizar; explorar acceso a medios e intentos previos. En persona mayor con aislamiento, duelo o dolor crónico equivale al menos a riesgo moderado-alto.
• Ideación activa no específica (C-SSRS 2): Pensamientos de suicidarse sin método, plan ni intención → derivar a salud mental según triage C-SSRS Chile.
• Ideación activa con método (C-SSRS 3): Riesgo moderado-alto; con factores agravantes (intento previo, aislamiento, medios) → visita domiciliaria o hora presencial lo antes posible.
• Ideación activa con intención sin plan (C-SSRS 4): Riesgo alto → evaluación inmediata y visita domiciliaria o hora presencial dentro de 24 horas si hay agravantes.
• Ideación activa con plan específico e intención (C-SSRS 5): Riesgo crítico → no procede alta sin observación, retiro de medios y seguimiento; derivar a urgencia si hay riesgo severo/extremo.
• Intento de suicidio vs. NSSI: El intento tiene intención de morir (multiplica ~13x el reintento; exige evaluación psiquiátrica e inicio inmediato de tratamiento depresivo). La autolesión no suicida (NSSI) carece de intención letal, pero predice intento posterior: nunca tratarla como «llamado de atención».
• Acceso a medios, ventana post-alta, letalidad, minimización y psicosis:
  - Acceso a medios: restricción ambiental es la medida con mayor evidencia; nunca confiar en promesas verbales; retirar/resguardar con adulto responsable.
  - Ventana post-alta (0–3 meses): riesgo crítico; contacto < 72 h, Plan de Seguridad y controles a 72 h, 1 y 2 semanas.
  - Alta letalidad, método violento, métodos múltiples, seguidilla de intentos o rechazo de ayuda → hospitalización perentoria.
  - Minimización («no era para tanto») → subestimación de riesgo; convocar informante colateral y revisar domicilio.
  - Síntomas psicóticos de culpa o ruina → juicio distorsionado; asociar a riesgo crítico.`
    },
    {
      id: 'CLIN-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.5 Interpretación operacional de instrumentos de evaluación',
      pagina: '7',
      contenido: `• C-SSRS versión Chile (6 preguntas + algoritmo de triage):
  - Ítem 1 (deseo de estar muerto) o Ítem 2 (pensamientos activos no específicos) = «Sí» → derivar a atención de salud mental.
  - Ítem 3 (método sin plan/intención) y Ítem 6 (conducta > 3 meses) = «Sí» → visita domiciliaria o hora presencial lo antes posible.
  - Ítem 4 (intención sin plan), Ítem 5 (plan e intención) y Ítem 6 (≤ 3 meses) = «Sí» → visita domiciliaria o hora presencial dentro de 24 horas.
  - Riesgo severo/extremo (ideación frecuente/intensa/duradera, plan definido, autocontrol deteriorado, desesperanza severa, entorno inseguro) → derivar de inmediato al servicio de urgencia más cercano.
• PHQ-9 en Atención Primaria chilena:
  - Puntaje de corte ≥ 7 maximiza sensibilidad (0,80) y especificidad (0,77) para depresión mayor, con valor predictivo negativo de 0,97 (excelente para descartar).
  - Ítem 9 (ideación suicida): alta relevancia clínica; nunca debe eliminarse. Un ítem 9 positivo no diagnostica el nivel de riesgo, sino que obliga a preguntar directamente y aplicar C-SSRS.
• Otras escalas y regla transversal:
  - BHS (desesperanza): factor de riesgo independiente y objetivo terapéutico; BDI-II y Ham-D miden severidad depresiva; AUDIT y DAST evalúan consumo comórbido.
  - SAD PERSONS: escala exclusivamente orientativa, jamás decisoria para alta, derivación u hospitalización.
  - Regla transversal: Ninguna escala decide por el clínico; la decisión surge de entrevista, informantes colaterales, examen mental y contexto.`
    },
    {
      id: 'CLIN-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta Clínica 1 (VIN-CLIN-001) — Egreso reciente en ventana crítica',
      pagina: '8-9',
      contenido: `• Caso (dato ficticio): Varón de 34 años, egresado hace 48 h de hospitalización psiquiátrica breve (5 días) tras intento suicida con acceso a medios de alta letalidad (hallado por su hermano). TDM recurrente (3 episodios), adherencia irregular (40 %) a sertralina 100 mg + quetiapina 50 mg. Intento previo hace 3 años. AUDIT 18. Vive solo, desempleado 6 meses, deuda de arriendo y riesgo de desahucio. Evasivo y minimiza intencionalidad. Examen mental: ánimo hipotímico, ideación pasiva residual, C-SSRS tipo 2, PHQ-9 = 19 (ítem 9 = 2). Cita de enlace agendada en 10 días (gap > 72 h).
• Protectores: Derivado por hermano colaborador; reconoce malestar y pide ayuda; respuesta previa parcial a ISRS; acepta derivación; domicilio revisado inicialmente por el hermano.
• Formulación diagnóstica: Riesgo ALTO en ventana post-alta (0–3 meses), impulsado por egreso reciente (48 h), intento previo, depresión recurrente, alcohol, aislamiento, estresores agudos, minimización y gap > 72 h.
• Resolución operativa: 1) Plan de Seguridad escrito junto al hermano; 2) verificar retiro/resguardo total de fármacos y medios; 3) adelantar cita de enlace a < 72 h; 4) seguimiento telefónico estructurado y coordinación con CESFAM; 5) completar vacíos: capacidad de decisión, revisión farmacológica domiciliaria y red comunitaria.`
    },
    {
      id: 'CLIN-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta Clínica 2 (VIN-CLIN-002) — Adolescente con NSSI y vínculo escolar',
      pagina: '9-11',
      contenido: `• Caso (dato ficticio): Adolescente mujer de 15 años (2° medio), vive con madre sobrecargada y abuela materna, padre ausente. Derivada por liceo tras aislamiento abrupto, caída de rendimiento y 3 episodios de autolesiones no suicidas (NSSI) superficiales en antebrazo en 2 meses. Ánimo irritable/disfórico (2 meses), insomnio de conciliación, anhedonia, ciberacoso en redes (6 semanas), exclusión de pares y autoexigencia académica. Ideación recurrente («pienso en desaparecer»), sin plan activo (C-SSRS compatible con tipo 2). Sin psicosis ni consumo. Liceo notificó en 24 h, pero falta formalizar coordinación clínico-escolar. Acceso potencial en casa a medicamentos de la abuela y objetos cortantes.
• Protectores: Vínculo significativo con profesora jefe, pertenencia a taller de música, apertura en entrevista confidencial, sin intentos previos conocidos, madre dispuesta a participar y derivación a COSAM activada.
• Formulación diagnóstica: Riesgo MODERADO-ALTO en adolescente con sintomatología depresiva reactiva a ciberacoso/exclusión y NSSI recurrentes (que predicen intento posterior), agravado por acceso domiciliario a medios y falta de coordinación clínico-escolar formalizada.
• Resolución operativa: 1) Formalizar coordinación clínico-escolar en 24 h; 2) retirar/asegurar fármacos de la abuela y objetos cortantes; 3) Plan de Seguridad adaptado con la madre; 4) derivación prioritaria a COSAM y psicoeducación familiar; 5) indagar intentos previos ocultos, riesgo de contagio en pares y plan de contención escolar.`
    },
    {
      id: 'CLIN-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta Clínica 3 (VIN-CLIN-003) — Persona mayor con duelo complicado y dolor',
      pagina: '11-12',
      contenido: `• Caso (dato ficticio): Mujer de 68 años, viuda hace 14 meses (esposo falleció súbitamente por IAM en domicilio; ella lo encontró), vive sola; hija única en otra región (contacto telefónico semanal). HTA controlada y artrosis bilateral de rodilla (dolor crónico 7/10 EVA). Consulta en CESFAM por cansancio y anhedonia. PHQ-9 = 16 (moderadamente severo), ítem 9 = 1 («preferiría estar muerta»). Ideación pasiva C-SSRS tipo 1, sin plan ni intención; verbaliza sentirse carga para su hija. Duelo complicado: llanto diario, evita dormitorio, guarda ropa intacta, aislamiento social, insomnio, pérdida de 4 kg en 3 meses y lentitud psicomotora. Sin antecedentes psiquiátricos ni intentos. Lista de espera de 6 semanas para salud mental.
• Protectores: Acude a controles, verbaliza malestar espontáneamente, insight preservado, colabora, hija involucrada (controla medicación y gestiona citas), sin acceso actual a medios letales.
• Formulación diagnóstica: Riesgo MODERADO-ALTO en persona mayor con depresión mayor reactiva a duelo complicado (factor de riesgo independiente), ideación pasiva tipo 1, aislamiento, dolor crónico y gap asistencial de 6 semanas. La ideación pasiva en persona mayor nunca debe minimizarse.
• Resolución operativa: 1) Adelantar hora de salud mental a < 2 semanas; 2) Plan de Seguridad con la hija como contacto; 3) revisar medicación domiciliaria; 4) activar red vecinal/comunitaria y evaluar duelo complicado (PG-13/ICG); 5) completar tamizaje cognitivo, riesgo nutricional y revisión farmacológica.`
    },
    {
      id: 'CLIN-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      titulo: '1.6 Viñeta Clínica 4 (VIN-CLIN-004) — Hospitalización aguda con psicosis y plan',
      pagina: '13-15',
      contenido: `• Caso (dato ficticio): Mujer de 45 años, profesora en licencia de 3 meses por burnout docente, casada, dos hijos (16 y 14 años). Hospitalizada voluntariamente hace 72 h por ideación suicida activa con plan específico e intención alta (C-SSRS tipo 5; «si me dan el alta el viernes lo hago»); esposo halló nota de despedida y medios letales en casa. Intento previo grave hace 6 meses con ingreso a UCI 48 h, sin derivación comunitaria efectiva al alta. Madre falleció por suicidio cuando la paciente tenía 18 años (testigo directo). TDM severo con síntomas psicóticos congruentes de culpa («arruiné a mi familia») y ruina («perderemos la casa»), insight deteriorado, PHQ-9 = 25 (ítem 9 = 3). Esquema ajustado en sala: venlafaxina 225 mg + quetiapina 300 mg + lorazepam PRN + inicio de litio 600 mg.
• Protectores: Ingreso voluntario, acepta observación 1:1, esposo involucrado como cuidador principal, hijos como factor disuasorio verbalizado, adherencia supervisada del 90 %, sin consumo y derivación prioritaria a centro comunitario a 48 h post-alta.
• Formulación diagnóstica: Riesgo CRÍTICO por C-SSRS tipo 5 con preparación e intención alta, síntomas psicóticos de culpa/ruina, insight deteriorado, intento grave reciente (UCI) y antecedente familiar de suicidio materno.
• Resolución operativa: 1) Mantener observación 1:1; 2) Plan de Seguridad escrito con el esposo y retiro verificado de medios; 3) seguimiento telefónico estructurado a 72 h, 1 y 2 semanas post-alta; 4) derivación efectiva a 48 h; 5) evaluar capacidad de decisión, riesgo para los hijos, plan laboral y contagio escolar.`
    },

    // ==================== CAPÍTULO 2 ====================
    {
      id: 'CLIN-T12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.1 Observación sistemática en entrevista, examen mental y preguntas clave',
      pagina: '15-16',
      contenido: `• Dimensiones de exploración obligatoria:
  - Lenguaje verbal: desesperanza («no veo salida»), carga («soy carga»), despedida («ya arreglé todo»), anhedonia, culpa o ruina.
  - Conducta observable: agitación o lentitud psicomotora, evitación visual, descuido personal, entrega de pertenencias, cierre de redes sociales y búsqueda de métodos en línea.
  - Trayectoria y psicopatología: intentos previos (método, letalidad, contexto), fármacos/adherencia, síndrome depresivo, síntomas psicóticos, impulsividad, disociación y consumo.
  - Estresores agudos, medios y planificación: duelos, rupturas, desempleo, deudas, dolor crónico, burnout; acceso real a fármacos/armas/lugares; distinción entre ideación pasiva/activa, plan, preparación, intención y plazo.
• Señales de alerta que activan evaluación formal inmediata: desesperanza/carga, ideación de muerte, NSSI, entrega de bienes/despedidas, aislamiento abrupto, caída de rendimiento, aumento de consumo, insomnio severo persistente, agitación/impulsividad e intento previo.
• Principio MINSAL: Preguntar directamente por suicidio y autolesión NO induce la conducta; reduce la ansiedad y favorece la alianza.
• Preguntas directas de entrevista: «¿Ha pensado que sería mejor no estar o no despertar?»; «¿Ha tenido pensamientos de quitarse la vida?»; «¿Ha pensado en algún método y tiene acceso a él ahora?»; «¿Qué lo ha detenido hasta ahora?»; «¿Quién lo acompañaría si empeora esta noche?»; «¿Ha dejado notas, regalado cosas o arreglado asuntos pendientes?».`
    },
    {
      id: 'CLIN-T13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.2 Lista de chequeo de 7 áreas de información faltante y regla operativa',
      pagina: '16-17',
      contenido: `Todo diagnóstico clínico de riesgo suicida debe cerrar siete áreas documentadas:
1. Plan y medios: existencia de plan concreto (método, lugar, momento), acceso real inmediato, ensayos, compra de medios o nota de despedida.
2. Intentos previos: número, método, letalidad médica, circunstancias, arrepentimiento posterior, derivación y adherencia post-alta.
3. Red de apoyo: convivencia, contacto en crisis, conocimiento de la ideación por familia/amigos, cuidador principal y red comunitaria.
4. Tratamiento actual: psicofármacos (nombre, dosis, duración), psicoterapia (tipo, frecuencia, adherencia), efectos adversos, respuesta y ajustes recientes.
5. Consumo de sustancias: alcohol (AUDIT), benzodiacepinas, opioides, cannabis o estimulantes (frecuencia, cantidad, última toma, patrón y abstinencia).
6. Capacidad de decisión: comprensión del diagnóstico, pronóstico y alternativas; competencia para consentir, rechazar tratamiento o solicitar alta voluntaria.
7. Voluntad de seguridad: aceptación de Plan de Seguridad escrito, entrega de medios, asistencia a seguimiento, contacto 24/7 identificado y factores disuasorios (hijos, mascotas, fe, proyectos).
• REGLA OPERATIVA: Si cualquiera de estas 7 áreas no está documentada en la ficha clínica, la formulación de riesgo es INCOMPLETA y no debe cerrarse la atención sin activar una fuente colateral (familiar, revisión de receta, llamado telefónico o visita domiciliaria).`
    },
    {
      id: 'CLIN-T14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.3 Formulación diferencial del riesgo y reglas «si ocurre X, entonces Y»',
      pagina: '17-18',
      contenido: `• Jerarquía diferencial por nivel de riesgo:
  - Bajo-moderado: ideación pasiva sin plan, sin medios, pide ayuda e insight preservado (sube a moderado-alto en persona mayor con aislamiento, duelo o dolor crónico).
  - Moderado: ideación activa no específica (C-SSRS tipo 2).
  - Moderado-alto: ideación activa con método sin plan ni intención (C-SSRS tipo 3).
  - Alto: ideación activa con intención sin plan específico (C-SSRS tipo 4); o persona mayor post-egreso (> 60 años) con intento previo, duelo, aislamiento/dolor y gap ambulatorio.
  - Alto-inminente: crisis aguda sobre vulnerabilidad crónica (desencadenante agudo, impulsividad, intento previo).
  - Crítico: ideación activa con plan específico e intención (C-SSRS tipo 5); o ventana post-alta psiquiátrica (0–3 meses) con ingreso por suicidalidad, gap > 72 h y estresores agudos.
• Reglas de decisión «Si ocurre X → entonces Y»:
  - C-SSRS tipo 5 + acceso a medios → riesgo crítico; prohibido el alta sin observación, retiro de medios y seguimiento estructurado.
  - Egreso psiquiátrico < 3 meses + gap > 72 h → riesgo crítico; activar contacto telefónico estructurado antes de 72 h.
  - Intento previo → riesgo de reiteración sustancialmente mayor; documentar método, letalidad y circunstancias.
  - Ideación pasiva en persona mayor con duelo/aislamiento/dolor → no minimizar; riesgo ≥ moderado-alto e intervenir duelo, red y dolor.
  - NSSI recurrentes → explorar ideación y plan (predice intento posterior).
  - Minimización/evasión o psicosis de culpa/ruina → convocar informante colateral y reevaluar con extrema cautela por juicio distorsionado.`
    },
    {
      id: 'CLIN-T15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.4 Batería de instrumentos y fuentes colaterales de triangulación',
      pagina: '18-19',
      contenido: `• Entrevista estructurada (estándar de referencia): C-SSRS (ideación, intensidad, conducta y letalidad), módulo de suicidio de MINI y módulo de suicidio de SCID-5-CV. No confundir C-SSRS tipo 3 (método sin plan ni intención) con tipo 5 (plan específico e intención).
• Instrumentos de cribado:
  - C-SSRS Screener: validada con propiedades psicométricas adecuadas en estudiantes universitarios chilenos (Martínez-Nahuel et al., 2026).
  - PHQ-9 (APS Chile): corte ≥ 7 (sensibilidad 0,80; especificidad 0,77; VPN 0,97); ítem 9 dispara entrevista directa y C-SSRS.
  - Beck Scale for Suicide Ideation (BSS) y SAD PERSONS (exclusivamente orientativo, jamás decisorio).
• Evaluación dimensional: Ham-D (depresión), YMRS (manía), PANSS (psicosis), AUDIT y DAST (consumo), BDI-II y BHS (desesperanza).
• Triangulación documental y colateral:
  - Historia clínica: ingresos, urgencias, conteo de pastillas, niveles séricos, informes comunitarios.
  - Informantes colaterales: pareja, familiares, cuidadores, equipo previo, servicios sociales, Carabineros.
  - Registros objetivos: recetas retenidas, tenencia de armas, partes policiales, licencias médicas SUSESO.`
    },
    {
      id: 'CLIN-T16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      titulo: '2.5 Los 15 sesgos y errores frecuentes en la lectura clínica',
      pagina: '19',
      contenido: `Errores críticos que comprometen la seguridad del paciente:
1. Minimizar la ideación «pasiva» sin explorar plan, medios ni intentos previos (ej. asumir «cansancio» en persona mayor).
2. Confiar en «niega plan» sin verificar acceso domiciliario a fármacos acumulados o armas.
3. Atribuir el riesgo solo al diagnóstico psiquiátrico ignorando estresores agudos (desempleo, deudas, aislamiento).
4. Subestimar el riesgo en hombres > 40 o > 65 años (consultan menos y usan métodos más letales).
5. Ignorar un intento previo «leve» o «antiguo» (es el predictor individual más fuerte).
6. No diferenciar deseo de muerte en enfermedad terminal de ideación suicida depresiva.
7. Omitir la exploración de autolesiones no suicidas (NSSI).
8. Depender únicamente de escalas (PHQ-9, SAD PERSONS) sin entrevista clínica.
9. No documentar la formulación de riesgo (nivel, factores, Plan de Seguridad, seguimiento) en ficha.
10. No activar Plan de Seguridad ni red de apoyo ante riesgo moderado-alto.
11. No ponderar la ventana post-alta (0–3 meses) como factor de riesgo crítico.
12. No retirar ni asegurar medios letales en el hogar ante riesgo identificado.
13. No derivar prioritariamente a COSAM o psiquiatría ante riesgo alto o crítico.
14. No convocar informantes colaterales cuando hay minimización o insight deteriorado.
15. No dejar un Plan de Seguridad escrito, firmado y con contactos 24/7 (línea *4141, urgencia, cuidador).`
    },

    // ==================== CAPÍTULO 3 ====================
    {
      id: 'CLIN-T17',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.1–3.3 Ideación suicida, Plan suicida e Intento de suicidio',
      pagina: '19-20',
      contenido: `• 3.1 Ideación suicida: Pensamientos o rumiaciones sobre la propia muerte o autolesión letal, desde forma pasiva hasta activa con planificación (C-SSRS tipos 1 a 5). Prevalencia de vida en adultos chilenos: 17,4 %.
  - Frase modelo: «La ideación suicida no es un síntoma menor ni un equivalente de tristeza: es un fenómeno jerárquico que exige precisar si hay deseo de muerte, pensamiento activo, método, plan e intención.»
• 3.2 Plan suicida: Formulación concreta de método, lugar, momento y medios, incluyendo condicionalidad («si no mejora en X tiempo») y preparación (ensayos, compra de medios, notas). Con intención configura C-SSRS tipo 5. La restricción de medios permite que la crisis aguda pase y posibilita la intervención.
  - Frase modelo: «El plan suicida no se presume ni se descarta por la apariencia del paciente: se explora con preguntas directas sobre método, acceso, preparación y momento previsto.»
• 3.3 Intento de suicidio: Conducta autolesiva no fatal con intención de morir (explícita o inferida), incluyendo gestos de alta letalidad sin desenlace fatal. Multiplica ~13 veces el riesgo de reintento en depresión secundaria (OR 13,15).
  - Frase modelo: «Todo intento previo debe documentarse con método, letalidad médica, circunstancias y seguimiento posterior, porque es el factor que más modifica la formulación de riesgo actual.»`
    },
    {
      id: 'CLIN-T18',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.4–3.6 Autolesión no suicida (NSSI), Factores y Formulación de riesgo',
      pagina: '20',
      contenido: `• 3.4 Autolesión no suicida (NSSI): Daño intencional al cuerpo sin intención de morir (cortes superficiales, quemaduras). Se diferencia del intento por la intención, pero predice intento posterior y exige evaluar ideación, plan y mantenimiento.
  - Frase modelo: «La autolesión no suicida no es un intento suicida, pero obliga a explorar ideación, plan y acceso a medios, porque anticipa un riesgo mayor.»
• 3.5 Factores de riesgo y protección clínicos:
  - Riesgo: intentos previos (OR 13,15), depresión (ORa ≥ 4,54), episodio depresivo único (OR 3,98), alcohol, impulsividad, aislamiento, dolor crónico, duelo, desempleo y antecedente familiar de suicidio.
  - Protección: red activa, adherencia, insight, motivación de cambio, responsabilidad familiar (hijos, mascotas), creencias disuasorias, ausencia de medios y Plan de Seguridad.
  - Frase modelo: «La formulación de riesgo no es un recuento de factores: es un juicio clínico que pondera cuáles son proximales, cuáles son distales y cuáles pueden modificarse en las próximas 72 horas.»
• 3.6 Formulación de riesgo: Juicio clínico integrado (no algorítmico) que clasifica el riesgo en bajo, moderado, alto o crítico y define hospitalización, derivación, Plan de Seguridad, retiro de medios y seguimiento a 24–72 h.
  - Frase modelo: «El nivel de riesgo no es una etiqueta estática: se formula con los datos disponibles ahora y se reevalúa en cada cambio de contexto, de red o de tratamiento.»`
    },
    {
      id: 'CLIN-T19',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.7 Plan de Seguridad de Stanley & Brown (6 pasos) vs. Contrato de no suicidio',
      pagina: '20-21',
      contenido: `• Definición: Documento operativo escrito y consensuado en palabras del propio paciente (y firmado junto al cuidador cuando corresponde) antes del egreso o cierre de consulta.
• Los 6 pasos secuenciales:
  1. Señales de advertencia personales (pensamientos, imágenes, emociones o situaciones que anuncian crisis).
  2. Estrategias internas de afrontamiento (acciones individuales sin depender de terceros).
  3. Personas y entornos sociales que sirven para distraerse y salir del aislamiento.
  4. Personas cercanas (familiares/amigos) a quienes pedir ayuda explícita durante una crisis.
  5. Profesionales y servicios de asistencia contactables en crisis, con teléfonos anotados (COSAM, urgencia, línea *4141).
  6. Hacer el entorno seguro, eliminando o restringiendo el acceso a los medios letales considerados o disponibles.
• Diferencia crítica: NO es un «contrato de no suicidio» (estos carecen de evidencia y no funcionan). El SPI+ con seguimiento telefónico reduce un 45 % las conductas suicidas a 6 meses (OR 0,56) y duplica la asistencia ambulatoria (OR 2,06).
• Frase modelo: «El Plan de Seguridad no es un contrato de no suicidio: es un documento operativo, escrito en palabras del paciente, con contactos concretos y medios asegurados.»`
    },
    {
      id: 'CLIN-T20',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.8–3.10 Ventana post-alta, Reevaluación continua y Brecha de tratamiento',
      pagina: '21',
      contenido: `• 3.8 Ventana post-alta (0–3 meses): Período de máximo riesgo tras el egreso psiquiátrico (tasa de 1.132 por 100.000 personas-año; 2.078 por 100.000 si ingresó por suicidalidad). Exige seguimiento < 72 h, Plan de Seguridad, retiro de medios y contacto 24/7.
  - Frase modelo: «El alta no cierra el riesgo: lo reubica en un período de máxima vulnerabilidad que exige contacto estructurado antes de las 72 horas.»
• 3.9 Reevaluación continua: El riesgo es dinámico; exige reevaluar en cada contacto cambios en ideación, plan, medios, estresores, adherencia, red e insight.
  - Frase modelo: «La reevaluación no es repetir la escala: es volver a preguntar qué cambió desde la última vez en ideación, medios, red y tratamiento.»
• 3.10 Brecha de tratamiento: Solo el 38,5 % de las personas con trastorno mental en Chile recibe atención. Subdiagnóstico, listas de espera y barreras de acceso operan como factor de riesgo sistémico.
  - Frase modelo: «La brecha de tratamiento no es un dato administrativo: es un factor de riesgo que obliga a asegurar derivación efectiva, no solo indicación de derivación.»`
    },
    {
      id: 'CLIN-T21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.11–3.12 Contacto en Atención Primaria y Persona mayor post-egreso',
      pagina: '21',
      contenido: `• 3.11 Contacto con Atención Primaria (APS): Cerca del 45 % de quienes mueren por suicidio consultaron en APS durante el mes previo. El médico de APS es clave en pesquisa y tratamiento depresivo, y el equipo psicosocial en monitorear ánimo y señales de alerta en cada control.
  - Frase modelo: «Cada control de salud en atención primaria es una oportunidad de pesquisa: el ítem 9 del PHQ-9 no reemplaza la entrevista, pero abre la puerta a ella.»
• 3.12 Persona mayor post-egreso: En Chile, ~1 de cada 5 personas mayores hospitalizadas reitera el intento tras el alta. Factores asociados: duelo, conflictos familiares, emociones adversas, aislamiento, dolor crónico y polifarmacia. Requiere evaluación geriátrica integral, Plan de Seguridad y seguimiento domiciliario.
  - Frase modelo: «En la persona mayor, el deseo de no despertar nunca se interpreta como ‘propio de la edad’: se evalúa como ideación suicida en un contexto de duelo, dolor y aislamiento.»`
    },
    {
      id: 'CLIN-T22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.13 Manejo farmacológico y seguimiento clínico específico',
      pagina: '21-22',
      contenido: `• Primera línea y duración:
  - En depresión moderada y grave, la primera línea es un ISRS (los antidepresivos tricíclicos NO son de primera línea).
  - En adolescentes con depresión moderada/grave: fluoxetina inicia en 10 mg/día y sube gradualmente hasta máximo 60 mg/día según respuesta.
  - Mantención: extender el fármaco por 6 a 12 meses tras la remisión completa de síntomas, con seguimiento clínico por al menos 6 meses desde la remisión total.
• Activación inicial vs. depresión no tratada:
  - Al iniciar o subir dosis de antidepresivos (especialmente en niños y adolescentes) puede aparecer inquietud, ansiedad o agitación temporal.
  - Regla crítica: El riesgo de suicidio de una depresión no tratada es mayor que el riesgo temporal del inicio farmacológico. No se debe omitir ni suspender abruptamente el tratamiento, sino mantener seguimiento estrecho en las primeras semanas.
• Depresión resistente o refractaria: Reevaluar diagnóstico (descartar trastorno bipolar, comorbilidad o trastorno de personalidad), optimizar dosis, cambiar antidepresivo o potenciar con litio, liotironina o segundo antidepresivo; en depresión grave resistente considerar terapia electroconvulsiva (TEC) modificada.
• Frase modelo: «El antidepresivo no se retira por miedo al riesgo: se indica con seguimiento estrecho, porque la depresión no tratada mata más que el fármaco.»`
    },
    {
      id: 'CLIN-T23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: '3.14–3.15 Continuidad de cuidados, línea *4141 y Postvención (Guía ESTAR)',
      pagina: '22-23',
      contenido: `• 3.14 Continuidad de cuidados y protocolo de rescate:
  - Componente central de la Estrategia Nacional 2025–2034: cierra la brecha peligrosa entre la percepción familiar de «ya está mejor» post-alta y la vulnerabilidad real de los primeros meses.
  - Regla de rescate ante inasistencia o falla de contacto: se realiza un primer llamado telefónico estructurado; si no hay respuesta, se efectúa un segundo intento telefónico; si persiste el fracaso, se ejecuta una visita domiciliaria en un plazo máximo de 24 horas.
  - Línea *4141: disponible 24/7, gratuita y confidencial; activa notificaciones y coordinación directa con la red asistencial de salud mental.
  - Frase modelo: «La continuidad de cuidados no es un llamado de cortesía: es la intervención que sostiene el efecto del Plan de Seguridad y previene la reiteración.»
• 3.15 Postvención y Guía ESTAR:
  - Acciones individuales, grupales y comunitarias tras una muerte por suicidio para contener el duelo traumático y prevenir el contagio en contactos cercanos.
  - Chile dispone de la Guía «ESTAR» para el acompañamiento culturalmente sensible de personas, familias y comunidades tras un suicidio.
  - Frase modelo: «Después de un suicidio, la comunidad tiene dos opciones: mirar para otro lado o acompañar; la primera multiplica el riesgo, la segunda lo contiene.»`
    },
    {
      id: 'CLIN-T24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      titulo: 'Cierre — Articulación diagnóstica intersectorial (Educacional, Laboral y Comunitaria)',
      pagina: '24-25',
      contenido: `El diagnóstico clínico se vuelve operativo cuando articula respuestas con los demás ámbitos:
• Área Educacional:
  - Punto de contacto: estudiante/paciente en tratamiento, riesgo en entorno escolar o universitario.
  - Aporta lo clínico: diagnóstico, nivel de riesgo, informe con consentimiento, adaptación de carga académica, coordinación con orientador/dupla psicosocial y derivación post-alta.
  - Necesita del otro: detección temprana en aula, activación de protocolo en 24 h, contención docente, postvención escolar y espacio seguro.
• Área Laboral:
  - Punto de contacto: trabajador con ideación/riesgo en vigilancia de salud, licencia médica o burnout.
  - Aporta lo clínico: diagnóstico, tratamiento, informe de aptitud con restricciones/adaptaciones, licencia médica y coordinación de retorno gradual.
  - Necesita del otro: vigilancia de salud, adaptaciones de puesto (carga, horarios, tareas), baja/alta coordinadas y prevención psicosocial organizacional.
• Área Comunitaria:
  - Punto de contacto: paciente de alto riesgo en su territorio y recursos locales (CESFAM, grupos de apoyo, programas municipales).
  - Aporta lo clínico: derivación territorial, psicoeducación familiar, Plan de Seguridad con contactos locales y vigilancia comunitaria.
  - Necesita del otro: mapeo territorial de riesgo, organizaciones de base, espacios seguros, líderes capacitados y postvención comunitaria.
• Frase síntesis: «Ningún nivel de riesgo se cierra en el box: la formulación clínica se vuelve operativa cuando se traduce en un Plan de Seguridad con contactos concretos y en una derivación que efectivamente ocurre.»`
    }
  ],

  preguntas: [
    // ==================== APARTADO 1 (10 PREGUNTAS) ====================
    {
      id: 'CLIN-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2',
      subtema: 'Epidemiología nacional y perfil demográfico',
      dificultad: 'media',
      escenario: 'En una reunión clínica del servicio de psiquiatría se revisan las cifras nacionales publicadas en 2025 sobre mortalidad por suicidio en Chile durante 2024.',
      pregunta: '¿Qué combinación de datos describe con exactitud el perfil epidemiológico nacional?',
      opciones: {
        A: 'Tasa cercana a diez coma cinco por cien mil habitantes, con ochenta por ciento en hombres y mayor tasa en personas mayores.',
        B: 'Tasa cercana a veinte coma cinco por cien mil habitantes, con ochenta por ciento en hombres y mayor tasa en adolescentes.',
        C: 'Tasa cercana a diez coma cinco por cien mil habitantes, con ochenta por ciento en mujeres y mayor tasa en adultos jóvenes.',
        D: 'Tasa cercana a cinco coma diez por cien mil habitantes, con sesenta por ciento en hombres y mayor tasa en personas mayores.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.1 y Dato 2): En 2024 Chile registró 1.984 suicidios (tasa ~10,5 por 100.000 habitantes, superior a homicidios); 4 de cada 5 casos (80 %) corresponden a hombres y las personas mayores concentran las tasas más altas.'
    },
    {
      id: 'CLIN-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2',
      subtema: 'Modelos explicativos del suicidio',
      dificultad: 'media',
      escenario: 'Un paciente de 62 años refiere sentir que su existencia solo genera gastos y preocupaciones a sus hijos, además de sentirse completamente aislado de su red social.',
      pregunta: '¿Qué autor explica la conducta suicida desde la pertenencia frustrada y la percepción de ser una carga?',
      opciones: {
        A: 'Émile Durkheim al analizar el debilitamiento de las normas sociales colectivas en contextos de crisis económica aguda.',
        B: 'Thomas Joiner al formular la interacción entre pertenencia frustrada y percepción de ser una carga para otros.',
        C: 'Stanley y Brown al estructurar los seis pasos operativos de contención inmediata durante crisis suicidas ambulatorias.',
        D: 'Salvo y colaboradores al estimar la probabilidad de reintento tras el egreso hospitalario en personas mayores chilenas.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1): Durkheim (1897) enfatiza la integración y regulación social, mientras que Joiner (2005) explica el suicidio desde la pertenencia frustrada y la percepción de ser una carga para otros.'
    },
    {
      id: 'CLIN-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2-3',
      subtema: 'Magnitud del riesgo de reintento y brecha asistencial',
      dificultad: 'alta',
      escenario: 'Un paciente atendido en nivel secundario por episodio depresivo mayor presenta antecedente de un intento suicida hace dos años, aunque minimiza su importancia clínica actual.',
      pregunta: '¿Cuánto aumenta la probabilidad de reintento y qué porcentaje recibe atención en salud mental en Chile?',
      opciones: {
        A: 'Multiplica aproximadamente cuatro veces el riesgo de reintento y solo cuarenta y cinco por ciento recibe atención especializada.',
        B: 'Multiplica aproximadamente ocho veces el riesgo de reintento y solo diecisiete coma cuatro por ciento recibe atención especializada.',
        C: 'Multiplica aproximadamente trece veces el riesgo de reintento y solo treinta y ocho coma cinco por ciento recibe atención.',
        D: 'Multiplica aproximadamente veinte veces el riesgo de reintento y solo cincuenta y dos coma cinco por ciento recibe atención.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (Datos 4 y 6): En pacientes depresivos de atención secundaria, un intento previo multiplica ~13 veces la probabilidad de reintento (OR 13,15), y solo el 38,5 % de quienes tienen trastorno mental en Chile recibe atención.'
    },
    {
      id: 'CLIN-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '3',
      subtema: 'Criterios AUGE de hospitalización y manejo post-intento',
      dificultad: 'alta',
      escenario: 'Ingresa a urgencias un joven con depresión severa tras un intento suicida de baja letalidad médica, pero tiene dos intentos previos y carece totalmente de red de apoyo.',
      pregunta: '¿Qué establece la Guía Clínica AUGE de Depresión (MINSAL, 2013) respecto a hospitalización e ingreso a tratamiento?',
      opciones: {
        A: 'Otorgar alta ambulatoria porque la letalidad médica actual fue baja e iniciar tratamiento solo tras evaluación psiquiátrica.',
        B: 'Indicar hospitalización por intentos previos y red nula, retrasando cualquier antidepresivo hasta el control especializado.',
        C: 'Derivar a control en atención primaria dentro de treinta días sin hospitalizar porque no existe comorbilidad psicótica.',
        D: 'Indicar hospitalización por intentos previos y red nula, ingresando a tratamiento depresivo antes de ver al especialista.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.1 y Dato 11): La Guía AUGE indica hospitalizar cuando hay alta letalidad, intentos previos, red escasa/nula o comorbilidad descompensada, e ingresar al paciente a tratamiento depresivo en el período entre el intento y la evaluación por especialista.'
    },
    {
      id: 'CLIN-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '2-3',
      subtema: 'Riesgo post-alta psiquiátrica y efectividad SPI+',
      dificultad: 'alta',
      escenario: 'Un servicio clínico diseña el protocolo de egreso para pacientes hospitalizados por ideación o conducta suicida y busca justificar la implementación del modelo SPI+.',
      pregunta: '¿Cuál es el impacto cuantitativo demostrado del Plan de Seguridad con seguimiento telefónico (SPI+) a seis meses?',
      opciones: {
        A: 'Reduce en cuarenta y cinco por ciento las conductas suicidas y más que duplica la asistencia ambulatoria.',
        B: 'Reduce en veinte por ciento las conductas suicidas y mantiene sin cambios significativos la asistencia ambulatoria.',
        C: 'Reduce en setenta y cinco por ciento las conductas suicidas y triplica las hospitalizaciones preventivas en urgencia.',
        D: 'Reduce en diez por ciento las conductas suicidas y sustituye por completo la necesidad de control farmacológico.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (Dato 9): El Plan de Seguridad con seguimiento telefónico (SPI+) reduce un 45 % las conductas suicidas a seis meses (OR 0,56) y más que duplica la probabilidad de asistir a tratamiento ambulatorio (OR 2,06).'
    },
    {
      id: 'CLIN-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '4-5',
      subtema: 'Protocolo de lectura clínica en diez pasos',
      dificultad: 'media',
      escenario: 'Al revisar un caso clínico, un estudiante enumera factores de riesgo y protectores, pero omite indagar si el paciente acumuló fármacos o escribió notas de despedida.',
      pregunta: '¿Qué paso del protocolo de lectura clínica evalúa específicamente la preparación observable y qué efecto produce?',
      opciones: {
        A: 'El paso dos de trayectoria histórica, que permite descartar la necesidad de hospitalización ante ideación pasiva.',
        B: 'El paso cuatro de conducta y preparación, que transforma una ideación suicida en un riesgo clínico inminente.',
        C: 'El paso siete de hipótesis diagnóstica, que reemplaza la entrevista clínica mediante escalas psicométricas breves.',
        D: 'El paso diez de documentación, que autoriza cerrar el caso clínico aun cuando existan datos sin confirmar.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.3, Paso 4): Evaluar conducta y preparación (juntar fármacos, obtener armas, regalar pertenencias, escribir notas, ensayar) es clave porque la preparación observable transforma una ideación en riesgo inminente.'
    },
    {
      id: 'CLIN-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '5-7',
      subtema: 'Algoritmo de triage de la C-SSRS versión Chile',
      dificultad: 'alta',
      escenario: 'En atención primaria, un usuario responde «sí» al ítem 4 (ideación activa con intención sin plan) y «sí» al ítem 6 por conducta suicida ocurrida hace dos meses.',
      pregunta: '¿Qué acción de triage exige el protocolo chileno de la C-SSRS ante esta combinación de respuestas?',
      opciones: {
        A: 'Derivar a control ambulatorio diferido en atención primaria dentro de un plazo máximo de treinta días corridos.',
        B: 'Agendar visita domiciliaria o consulta presencial lo antes posible sin límite horario estricto de veinticuatro horas.',
        C: 'Ejecutar visita domiciliaria o consulta presencial dentro de veinticuatro horas por conducta dentro de tres meses.',
        D: 'Entregar únicamente el número telefónico de ayuda en crisis y reevaluar en el próximo control cardiovascular.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (Dato 12 y 1.5): En C-SSRS versión Chile, «sí» a ítem 4, 5 y 6 con ≤ 3 meses indica visita domiciliaria o hora presencial dentro de 24 horas (si es > 3 meses con ítem 3 y 6, es «lo antes posible»; si hay riesgo severo/extremo, urgencia).'
    },
    {
      id: 'CLIN-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '7',
      subtema: 'Interpretación del PHQ-9 en Atención Primaria chilena',
      dificultad: 'media',
      escenario: 'Un interno de psicología en un CESFAM propone eliminar el ítem 9 del PHQ-9 porque considera que basta con sumar los ocho primeros ítems para detectar riesgo.',
      pregunta: '¿Por qué es incorrecta esa propuesta y cuál es el punto de corte validado del PHQ-9 en Chile?',
      opciones: {
        A: 'El corte es diez y el ítem nueve diagnostica por sí solo riesgo crítico sin requerir entrevista.',
        B: 'El corte es cinco y el ítem nueve debe eliminarse cuando el paciente niega antecedentes psiquiátricos previos.',
        C: 'El corte es doce y el ítem nueve reemplaza por completo la aplicación de la escala C-SSRS.',
        D: 'El corte es siete y el ítem nueve es indispensable como señal para preguntar y aplicar C-SSRS.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (Dato 13 y 1.5): En APS chilena el corte ≥ 7 maximiza sensibilidad (0,80) y especificidad (0,77) con VPN 0,97; el ítem 9 tiene alta relevancia clínica, no debe eliminarse y dispara entrevista directa + C-SSRS.'
    },
    {
      id: 'CLIN-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '9-11',
      subtema: 'Análisis de Viñeta Clínica 2 (Adolescente con NSSI)',
      dificultad: 'alta',
      escenario: 'En la viñeta de la adolescente de 15 años con ciberacoso y cortes superficiales en el antebrazo, el establecimiento notificó en 24 horas pero aún no coordina con COSAM.',
      pregunta: '¿Cómo deben interpretarse sus autolesiones no suicidas (NSSI) y qué eleva su nivel de riesgo a moderado-alto?',
      opciones: {
        A: 'Predicen intento posterior aunque no sean intentos; el acceso domiciliario a fármacos y falta de coordinación elevan riesgo.',
        B: 'Constituyen intentos suicidas consumados de baja letalidad; la presencia de la abuela neutraliza todo riesgo domiciliario.',
        C: 'Representan conductas manipulatorias benignas propias de la edad; el vínculo con la profesora permite postergar intervención.',
        D: 'Descartan ideación suicida activa al canalizar la angustia; solo requieren taller de música sin retiro de medios.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.6, VIN-CLIN-002): Las NSSI no son intentos suicidas, pero predicen intento posterior; sumadas a ideación recurrente, ciberacoso, fármacos de la abuela accesibles y falta de coordinación clínico-escolar formalizada, configuran riesgo moderado-alto.'
    },
    {
      id: 'CLIN-Q10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y clínica',
      pagina: '13-15',
      subtema: 'Análisis de Viñeta Clínica 4 (Hospitalización aguda)',
      dificultad: 'alta',
      escenario: 'Una paciente de 45 años hospitalizada voluntariamente presenta C-SSRS tipo 5, síntomas psicóticos de culpa y ruina, intento grave previo con UCI y antecedente suicida materno.',
      pregunta: '¿Qué combinación de medidas inmediatas exige su formulación de riesgo crítico antes y después del alta?',
      opciones: {
        A: 'Alta voluntaria el viernes bajo supervisión del esposo, contrato de no suicidio firmado y control en un mes.',
        B: 'Observación uno a uno, retiro de medios, Plan de Seguridad escrito, derivación a cuarenta y ocho horas y seguimiento.',
        C: 'Suspensión de litio y antipsicótico por riesgo de activación, manteniendo únicamente psicoterapia ambulatoria quincenal.',
        D: 'Egreso domiciliario inmediato porque los hijos adolescentes actúan como factor protector suficiente frente a la psicosis.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.6, VIN-CLIN-004): Ante riesgo crítico (C-SSRS 5 + psicosis de culpa/ruina + intento grave previo), se exige observación 1:1, retiro de medios con el esposo, Plan de Seguridad escrito, derivación a 48 h y seguimiento telefónico a 72 h, 1 y 2 semanas.'
    },

    // ==================== APARTADO 2 (10 PREGUNTAS) ====================
    {
      id: 'CLIN-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '15-16',
      subtema: 'Efecto clínico de preguntar directamente por suicidio',
      dificultad: 'media',
      escenario: 'Durante una entrevista en atención primaria, un profesional duda en preguntar directamente por pensamientos suicidas por temor a «instalar la idea» en el paciente.',
      pregunta: '¿Qué establece el protocolo MINSAL respecto a preguntar directamente por autolesión y suicidio?',
      opciones: {
        A: 'Induce conductas imitativas en pacientes vulnerables, por lo que debe evitarse hasta confirmar depresión severa.',
        B: 'Debe reservarse exclusivamente para médicos psiquiatras en urgencias cuando exista un intento previo documentado.',
        C: 'No induce conductas autolesivas; suele reducir la ansiedad asociada y ayuda a que la persona se sienta comprendida.',
        D: 'Resulta innecesario si el paciente obtuvo un puntaje inferior a diez en la escala de cribado SAD PERSONS.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.1): El protocolo MINSAL subraya que preguntar por autolesión y suicidio no induce conductas autolesivas; a menudo reduce la ansiedad asociada y favorece que la persona se sienta comprendida.'
    },
    {
      id: 'CLIN-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '16-17',
      subtema: 'Las 7 áreas de información faltante y regla operativa',
      dificultad: 'media',
      escenario: 'Al auditar una ficha clínica de urgencia, se constata que están registrados el plan, los intentos previos, la red y el tratamiento, pero falta evaluar consumo y capacidad de decisión.',
      pregunta: '¿Cuál es la regla operativa del manual cuando falta documentar alguna de las siete áreas mínimas?',
      opciones: {
        A: 'Se cierra el contacto clínico con riesgo bajo provisional y se solicita al paciente completar los datos en casa.',
        B: 'Se promedian las áreas documentadas y se otorga alta si al menos cinco de las siete son favorables.',
        C: 'Se posterga la indagación de capacidad de decisión y consumo hasta el tercer control ambulatorio en COSAM.',
        D: 'La formulación es incompleta y no debe cerrarse el contacto sin una fuente colateral que complete el dato.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.2): Las 7 áreas son plan/medios, intentos previos, red de apoyo, tratamiento actual, consumo, capacidad de decisión y voluntad de seguridad. Si falta alguna, la formulación es incompleta y no debe cerrarse sin una fuente que la complete.'
    },
    {
      id: 'CLIN-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '17-18',
      subtema: 'Formulación diferencial: C-SSRS tipo 3 vs. tipo 4',
      dificultad: 'alta',
      escenario: 'Un paciente refiere haber pensado en un método específico para quitarse la vida, pero niega de forma consistente cualquier intención de actuar o planificación temporal.',
      pregunta: '¿Cómo clasifica la guía metodológica este cuadro en comparación con quien reconoce intención sin plan específico?',
      opciones: {
        A: 'Ideación con método sin intención (tipo tres) es moderado-alto; ideación con intención sin plan (tipo cuatro) es alto.',
        B: 'Ideación con método sin intención (tipo tres) es bajo; ideación con intención sin plan (tipo cuatro) es moderado.',
        C: 'Ideación con método sin intención (tipo tres) es crítico; ideación con intención sin plan (tipo cuatro) es moderado-alto.',
        D: 'Ambas presentaciones se clasifican en riesgo bajo-moderado mientras no exista una nota de despedida escrita.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.3): C-SSRS tipo 2 es moderado; tipo 3 (método sin plan ni intención) es moderado-alto; tipo 4 (intención sin plan específico) es alto; y tipo 5 (plan específico e intención) es crítico.'
    },
    {
      id: 'CLIN-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '17-18',
      subtema: 'Regla «si ocurre X, entonces Y» en ventana post-alta',
      dificultad: 'alta',
      escenario: 'Un paciente egresó hace diez días tras hospitalización psiquiátrica por ideación suicida y su primer control ambulatorio quedó agendado para tres semanas después.',
      pregunta: '¿Qué nivel de riesgo y qué acción obligatoria establece la regla condicional del manual para este escenario?',
      opciones: {
        A: 'Riesgo moderado; mantener la hora agendada a tres semanas siempre que el paciente niegue plan activo actual.',
        B: 'Riesgo crítico por ventana post-alta con gap superior a setenta y dos horas; activar contacto telefónico antes.',
        C: 'Riesgo bajo-moderado; entregar folleto psicoeducativo y delegar el seguimiento exclusivo a la familia en domicilio.',
        D: 'Riesgo alto; esperar la evolución espontánea durante dos semanas antes de modificar la agenda de consulta externa.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.3): Si hay egreso psiquiátrico dentro de los 3 meses y gap de seguimiento > 72 h, entonces el riesgo es crítico y debe activarse contacto telefónico estructurado antes de ese plazo.'
    },
    {
      id: 'CLIN-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '17-18',
      subtema: 'Regla condicional ante minimización del episodio',
      dificultad: 'media',
      escenario: 'Tras una ingesta medicamentosa atendida en urgencias, el paciente sonríe, afirma que «fue una tontería sin importancia» y pide irse solo a su departamento.',
      pregunta: '¿Qué regla operativa aplica ante la minimización o evasión del episodio reciente?',
      opciones: {
        A: 'Aceptar el discurso tranquilizador del paciente porque demuestra recuperación rápida de su capacidad de juicio crítico.',
        B: 'Aplicar únicamente la escala BHS de desesperanza y otorgar el alta si el puntaje resulta inferior al corte.',
        C: 'Asumir que el riesgo real puede estar subestimado, convocar informantes colaterales y revisar el domicilio.',
        D: 'Indicar reposo domiciliario sin supervisión familiar para evitar estigmatizar al paciente tras un error aislado.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.3 y 2.5 error 14): Si el paciente minimiza o evade el episodio reciente, el riesgo real puede estar subestimado y deben convocarse informantes colaterales y revisarse el domicilio.'
    },
    {
      id: 'CLIN-Q16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '18-19',
      subtema: 'Estándar de referencia y uso de escalas psicométricas',
      dificultad: 'media',
      escenario: 'Un equipo clínico debate qué instrumentos utilizar para evaluar ideación suicida, desesperanza y consumo de alcohol en un estudiante universitario chileno.',
      pregunta: '¿Cuál es el estándar de referencia y qué respaldo tiene el C-SSRS Screener en Chile?',
      opciones: {
        A: 'SAD PERSONS es el estándar decisorio y C-SSRS Screener carece de validación en población joven chilena.',
        B: 'PHQ-9 aislado es el estándar de referencia y reemplaza la entrevista estructurada MINI o SCID-5-CV.',
        C: 'BDI-II define el alta clínica y AUDIT solo se aplica cuando existen antecedentes judiciales por conducción.',
        D: 'La entrevista estructurada es el estándar y C-SSRS Screener posee propiedades psicométricas adecuadas en universitarios chilenos.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.4): La entrevista clínica estructurada (C-SSRS, MINI, SCID-5-CV) es el estándar de referencia, y la versión de tamizaje C-SSRS ha mostrado propiedades psicométricas adecuadas en universitarios chilenos (Martínez-Nahuel et al., 2026).'
    },
    {
      id: 'CLIN-Q17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '18-19',
      subtema: 'Triangulación con registros objetivos e informantes colaterales',
      dificultad: 'media',
      escenario: 'Un paciente con trastorno depresivo recurrente asegura tomar su medicación diariamente y no tener acceso a medios, pero su discurso es incongruente con su deterioro afectivo.',
      pregunta: '¿Qué fuentes objetivas y colaterales indica el manual para triangular la información clínica?',
      opciones: {
        A: 'Conteo de pastillas, niveles séricos, recetas, partes policiales, licencias SUSESO y entrevista con familiares o cuidadores.',
        B: 'Exclusivamente el autorreporte verbal del paciente firmado bajo declaración simple en la ficha electrónica.',
        C: 'Únicamente la puntuación total de la escala de Hamilton aplicada al inicio de la consulta ambulatoria.',
        D: 'La impresión subjetiva del entrevistador sobre la vestimenta y puntualidad del usuario durante la sesión.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.4): La triangulación integra historia clínica, conteo de pastillas/niveles séricos, informantes colaterales (pareja, familia, cuidadores, equipo previo, Carabineros) y registros objetivos (recetas, armas, partes policiales, licencias SUSESO).'
    },
    {
      id: 'CLIN-Q18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '19',
      subtema: 'Sesgos frecuentes en hombres mayores y antecedentes remotos',
      dificultad: 'alta',
      escenario: 'Un varón de 67 años con un intento suicida ocurrido hace doce años consulta por insomnio y pérdida de peso, negando ideación activa estructurada.',
      pregunta: '¿Qué dos errores frecuentes de lectura clínica advierte el manual respecto a este perfil?',
      opciones: {
        A: 'Sobreestimar el riesgo en hombres mayores y dar excesivo peso a intentos ocurridos hace más de cinco años.',
        B: 'Subestimar el riesgo en hombres mayores por menor consulta e ignorar un intento previo considerado antiguo.',
        C: 'Asumir que la pérdida de peso descarta depresión y atribuir el insomnio únicamente al envejecimiento normal.',
        D: 'Aplicar SAD PERSONS como criterio único de alta y evitar preguntar por armas o fármacos en el hogar.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.5, errores 4 y 5): Subestimar el riesgo en hombres > 40 o > 65 años (que consultan menos y usan métodos más letales) e ignorar un intento previo «leve» o «antiguo» (predictor individual más fuerte de reiteración).'
    },
    {
      id: 'CLIN-Q19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '19',
      subtema: 'Sesgo de reducción biomédica exclusiva',
      dificultad: 'media',
      escenario: 'Ante un paciente con depresión y riesgo suicida moderado-alto que enfrenta desahucio y cesantía, el clínico solo aumenta la dosis de venlafaxina sin otras gestiones.',
      pregunta: '¿Qué sesgo clínico del listado de quince errores ejemplifica esta conducta terapéutica?',
      opciones: {
        A: 'No diferenciar el deseo de muerte en enfermedad terminal de la ideación suicida propia del episodio depresivo.',
        B: 'Confiar en la escala BHS de desesperanza por encima de la entrevista psiquiátrica estructurada en urgencias.',
        C: 'Atribuir el riesgo solo al diagnóstico psiquiátrico e ignorar los estresores psicosociales agudos que lo sostienen.',
        D: 'Subestimar la adherencia farmacológica cuando el paciente cuenta con apoyo familiar presencial permanente.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.5, error 3): Atribuir el riesgo solo al diagnóstico psiquiátrico e ignorar estresores psicosociales agudos (desempleo, deuda, aislamiento) deja intactos los precipitantes inmediatos de la crisis.'
    },
    {
      id: 'CLIN-Q20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico clínico',
      pagina: '18',
      subtema: 'Regla ante síntomas psicóticos de culpa o ruina',
      dificultad: 'alta',
      escenario: 'Una paciente depresiva afirma con convicción delirante que «arruinó económicamente a toda su familia y merece desaparecer», aunque aún no detalla un horario exacto.',
      pregunta: '¿Cómo afectan los síntomas psicóticos de culpa o ruina la formulación de riesgo según el manual?',
      opciones: {
        A: 'Mantienen el riesgo en nivel bajo mientras no exista un plan con hora y lugar definidos por escrito.',
        B: 'Permiten manejo ambulatorio estándar siempre que se indique un ansiolítico de acción rápida para el hogar.',
        C: 'Indican simulación o búsqueda de beneficios secundarios si la paciente conserva la orientación temporoespacial.',
        D: 'Distorsionan el juicio sobre la propia situación, asocian riesgo crítico y exigen reevaluar con especial cautela.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.3) y Cap. 1 (1.4): Si hay síntomas psicóticos de culpa o ruina, el juicio sobre la propia situación está distorsionado; se asocian a riesgo crítico y exigen reevaluación con especial cautela.'
    },

    // ==================== APARTADO 3 (10 PREGUNTAS) ====================
    {
      id: 'CLIN-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '20-21',
      subtema: 'Pasos del Plan de Seguridad de Stanley & Brown',
      dificultad: 'media',
      escenario: 'Un terapeuta elabora el Plan de Seguridad de Stanley & Brown con un paciente antes del alta y duda sobre el orden lógico entre afrontamiento interno y solicitud de ayuda.',
      pregunta: '¿Cuál es la secuencia correcta de los seis pasos del Plan de Seguridad de Stanley y Brown?',
      opciones: {
        A: 'Señales de alerta, afrontamiento interno, distracción social, pedir ayuda cercana, servicios profesionales y entorno seguro.',
        B: 'Contrato de no suicidio, llamadas a urgencias, retiro de fármacos, psicoterapia semanal, grupos de apoyo y alta.',
        C: 'Servicios profesionales, retiro de armas, señales de alerta, distracción social, afrontamiento interno y firma familiar.',
        D: 'Entorno seguro, pedir ayuda cercana, señales de alerta, contrato escrito, afrontamiento interno y control médico.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.7): Los 6 pasos son: 1) señales de advertencia; 2) estrategias internas de afrontamiento; 3) personas/lugares que distraen; 4) personas a quienes pedir ayuda; 5) profesionales/servicios con teléfonos; 6) hacer el entorno seguro.'
    },
    {
      id: 'CLIN-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '20-21',
      subtema: 'Validez de los contratos de no suicidio',
      dificultad: 'media',
      escenario: 'En una unidad de hospitalización, un profesional solicita al paciente firmar un «contrato de no suicidio» comprometiéndose a no hacerse daño durante el permiso de fin de semana.',
      pregunta: '¿Cuál es la postura del manual respecto a los contratos de no suicidio frente al Plan de Seguridad?',
      opciones: {
        A: 'Son equivalentes al Plan de Seguridad y ofrecen protección legal y clínica comprobada frente a reintentos.',
        B: 'No funcionan ni tienen respaldo empírico; deben sustituirse por un Plan de Seguridad escrito y operativo.',
        C: 'Son recomendables en adolescentes con autolesiones no suicidas cuando se firman en presencia de ambos padres.',
        D: 'Reducen en cuarenta y cinco por ciento las conductas suicidas siempre que se renueven cada quince días.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.7): El Plan de Seguridad de Stanley & Brown no es un contrato de no suicidio; dichos contratos no funcionan y no tienen respaldo empírico.'
    },
    {
      id: 'CLIN-Q23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '21',
      subtema: 'Magnitud del riesgo en la ventana post-alta (0–3 meses)',
      dificultad: 'alta',
      escenario: 'Durante una capacitación clínica se compara la tasa de suicidio en los primeros tres meses post-alta psiquiátrica general frente a egresos por ideación o conducta suicida.',
      pregunta: '¿Cuáles son las tasas exactas reportadas en el manual para la ventana post-alta de cero a tres meses?',
      opciones: {
        A: 'Quinientos treinta y dos por cien mil personas-año en general y mil setenta y ocho si ingresó por suicidalidad.',
        B: 'Doscientos ocho por cien mil personas-año en general y ochocientos treinta y dos si ingresó por suicidalidad.',
        C: 'Mil ciento treinta y dos por cien mil personas-año en general y dos mil setenta y ocho si ingresó por suicidalidad.',
        D: 'Tres mil ciento treinta y dos por cien mil personas-año en general y cuatro mil setenta y ocho por suicidalidad.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.6 y 3.8): La tasa en los primeros 3 meses post-alta es de 1.132 por 100.000 personas-año, y asciende a 2.078 por 100.000 si el ingreso fue por ideación o conducta suicida.'
    },
    {
      id: 'CLIN-Q24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '21',
      subtema: 'Rol de la Atención Primaria en la oportunidad de pesquisa',
      dificultad: 'media',
      escenario: 'Un equipo de CESFAM analiza el impacto potencial de integrar el tamizaje sistemático de depresión y riesgo suicida en controles de salud cardiovascular y morbilidad.',
      pregunta: '¿Qué porcentaje de quienes mueren por suicidio consultó en atención primaria durante el mes previo?',
      opciones: {
        A: 'Alrededor del diecisiete coma cuatro por ciento de los casos según registros epidemiológicos nacionales.',
        B: 'Alrededor del veinte por ciento de los casos concentrados exclusivamente en urgencias hospitalarias.',
        C: 'Alrededor del treinta y ocho coma cinco por ciento de los casos con diagnóstico psiquiátrico previo.',
        D: 'Alrededor del cuarenta y cinco por ciento de los casos, convirtiendo a la atención primaria en punto crítico.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.11) y Cap. 1 (Dato 7): Cerca del 45 % de quienes mueren por suicidio consultaron en atención primaria durante el mes previo (Luoma et al., 2002).'
    },
    {
      id: 'CLIN-Q25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '21-22',
      subtema: 'Manejo farmacológico: primera línea y duración de mantención',
      dificultad: 'media',
      escenario: 'Un adulto con episodio depresivo mayor grave logra remisión completa de sus síntomas tras diez semanas de tratamiento con un inhibidor selectivo de la recaptación de serotonina.',
      pregunta: '¿Cuánto tiempo debe mantenerse el fármaco y el seguimiento clínico desde la remisión total de síntomas?',
      opciones: {
        A: 'Mantener fármaco de seis a doce meses tras remisión completa y seguimiento por al menos seis meses.',
        B: 'Suspender fármaco al cumplir tres meses de remisión completa y realizar un único control anual preventivo.',
        C: 'Mantener fármaco por veinticuatro meses obligatorios y reemplazar el ISRS por un tricíclico en fase de mantención.',
        D: 'Reducir la dosis a la mitad al mes de remisión y dar alta definitiva sin seguimiento clínico posterior.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.13): Primera línea es un ISRS (los tricíclicos no son de primera línea); el fármaco debe extenderse 6 a 12 meses tras la remisión completa, con seguimiento por al menos 6 meses desde la remisión total.'
    },
    {
      id: 'CLIN-Q26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '21-22',
      subtema: 'Dosificación de fluoxetina en adolescentes',
      dificultad: 'alta',
      escenario: 'Un médico general inicia tratamiento farmacológico en un adolescente de 16 años con depresión grave que no respondió a intervenciones psicosociales iniciales.',
      pregunta: '¿Cuál es el esquema correcto de inicio y dosis máxima recomendada de fluoxetina en adolescentes?',
      opciones: {
        A: 'Iniciar con veinticinco miligramos diarios y aumentar semanalmente hasta un máximo de cien miligramos diarios.',
        B: 'Iniciar con diez miligramos diarios y aumentar gradualmente hasta un máximo de sesenta miligramos según respuesta.',
        C: 'Iniciar con cinco miligramos diarios y mantener esa dosis fija sin aumentos durante los primeros seis meses.',
        D: 'Iniciar con cuarenta miligramos diarios y disminuir a veinte miligramos una vez superada la ideación suicida.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.13): En adolescentes con depresión moderada y grave, la fluoxetina se inicia en 10 mg diarios y se aumenta gradualmente hasta un máximo de 60 mg según respuesta.'
    },
    {
      id: 'CLIN-Q27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '21-22',
      subtema: 'Estrategias ante depresión resistente o refractaria',
      dificultad: 'alta',
      escenario: 'Una paciente con depresión mayor grave no responde a dos ensayos adecuados con antidepresivos y mantiene ideación suicida persistente.',
      pregunta: '¿Qué secuencia clínica y opciones de potenciación indica el manual ante depresión resistente?',
      opciones: {
        A: 'Mantener el mismo fármaco sin cambios por un año más mientras se suspende toda intervención psicoterapéutica.',
        B: 'Indicar únicamente benzodiacepinas en monoterapia a largo plazo para controlar la angustia y el insomnio.',
        C: 'Reevaluar diagnóstico descartando bipolaridad, potenciar con litio o liotironina, y considerar terapia electroconvulsiva.',
        D: 'Rotar directamente a un antidepresivo tricíclico en dosis máximas sin revisar comorbilidades ni trastorno bipolar.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.13): En depresión resistente se reevalúa diagnóstico (sospechar trastorno bipolar, comorbilidad o trastorno de personalidad), se optimiza/cambia antidepresivo o se potencia con litio, liotironina o segundo antidepresivo; en depresión grave resistente puede usarse TEC modificada.'
    },
    {
      id: 'CLIN-Q28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '22-23',
      subtema: 'Protocolo de rescate ante falla de contacto telefónico post-intento',
      dificultad: 'alta',
      escenario: 'El equipo de continuidad de cuidados intenta realizar el llamado telefónico estructurado a un paciente egresado tras un intento suicida, pero el teléfono aparece apagado.',
      pregunta: '¿Qué secuencia de acción exige el protocolo de continuidad de cuidados ante la falta de respuesta?',
      opciones: {
        A: 'Esperar siete días hábiles y enviar una carta certificada al domicilio registrado en la ficha clínica.',
        B: 'Cerrar el seguimiento por inasistencia voluntaria del usuario y notificar el egreso administrativo al director.',
        C: 'Intentar un llamado único la semana siguiente y derivar el caso a lista de espera ordinaria.',
        D: 'Realizar un segundo intento telefónico y, si persiste el fracaso, ejecutar visita domiciliaria en veinticuatro horas.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.14): Si no se logra contacto telefónico estructurado, se realiza un segundo intento y, si persiste el fracaso, una visita domiciliaria en un plazo máximo de 24 horas (además de coordinar con línea *4141 24/7).'
    },
    {
      id: 'CLIN-Q29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '22-23',
      subtema: 'Postvención y Guía nacional ESTAR',
      dificultad: 'media',
      escenario: 'Tras el fallecimiento por suicidio de un paciente en seguimiento comunitario, el equipo de salud evalúa cómo intervenir con su familia y entorno cercano.',
      pregunta: '¿Cuál es el fundamento preventivo de la postvención y qué instrumento guía esta respuesta en Chile?',
      opciones: {
        A: 'Previene nuevos suicidios al contener duelo traumático y contagio, utilizando la Guía ESTAR para acompañamiento.',
        B: 'Constituye un trámite administrativo de cierre de ficha sin impacto epidemiológico en los contactos cercanos.',
        C: 'Recomienda evitar hablar del fallecimiento con la familia durante seis meses mediante la Guía AUGE.',
        D: 'Se limita a emitir certificados de defunción y derivar a urgencias solo si aparecen síntomas psicóticos.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.15): La postvención previene el siguiente suicidio (el duelo no atendido y el contagio elevan el riesgo en cercanos), y Chile cuenta con la Guía «ESTAR» para acompañar personas, familias y comunidades.'
    },
    {
      id: 'CLIN-Q30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo clínico',
      pagina: '24-25',
      subtema: 'Articulación diagnóstica entre Área Clínica y Área Laboral',
      dificultad: 'alta',
      escenario: 'Un trabajador con burnout severo e ideación suicida moderada inicia tratamiento clínico y requiere coordinar su licencia médica y futura reincorporación al puesto.',
      pregunta: '¿Qué aporta específicamente el ámbito clínico y qué requiere del ámbito laboral en esta articulación?',
      opciones: {
        A: 'Lo clínico ejecuta el mapeo territorial municipal y lo laboral aplica la escala C-SSRS en urgencias.',
        B: 'Lo clínico aporta diagnóstico, informe de aptitud con restricciones y retorno gradual; lo laboral adapta el puesto.',
        C: 'Lo clínico adapta los horarios de la empresa directamente y lo laboral prescribe el esquema con antidepresivos.',
        D: 'Lo clínico entrega la ficha médica íntegra al empleador sin consentimiento y lo laboral realiza postvención escolar.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (Cierre — Tabla de articulación): Lo clínico aporta diagnóstico, tratamiento, informe de aptitud con restricciones/adaptaciones, licencia y coordinación de retorno gradual; del ámbito laboral necesita vigilancia de salud, adaptaciones de puesto (carga, horarios, tareas), baja/alta coordinadas y prevención psicosocial.'
    }
  ],

  verificacion: [
    { pagina: '2', tarjetas: ['CLIN-T01', 'CLIN-T02', 'CLIN-T03'] },
    { pagina: '3', tarjetas: ['CLIN-T02', 'CLIN-T03'] },
    { pagina: '4-5', tarjetas: ['CLIN-T04', 'CLIN-T05'] },
    { pagina: '5-6', tarjetas: ['CLIN-T06'] },
    { pagina: '7', tarjetas: ['CLIN-T07'] },
    { pagina: '8-9', tarjetas: ['CLIN-T08'] },
    { pagina: '9-11', tarjetas: ['CLIN-T09'] },
    { pagina: '11-12', tarjetas: ['CLIN-T10'] },
    { pagina: '13-15', tarjetas: ['CLIN-T11'] },
    { pagina: '15-16', tarjetas: ['CLIN-T12'] },
    { pagina: '16-17', tarjetas: ['CLIN-T13'] },
    { pagina: '17-18', tarjetas: ['CLIN-T14'] },
    { pagina: '18-19', tarjetas: ['CLIN-T15'] },
    { pagina: '19', tarjetas: ['CLIN-T16'] },
    { pagina: '19-20', tarjetas: ['CLIN-T17', 'CLIN-T18'] },
    { pagina: '20-21', tarjetas: ['CLIN-T19', 'CLIN-T20'] },
    { pagina: '21', tarjetas: ['CLIN-T21'] },
    { pagina: '21-22', tarjetas: ['CLIN-T22'] },
    { pagina: '22-23', tarjetas: ['CLIN-T23'] },
    { pagina: '24-25', tarjetas: ['CLIN-T24'] }
  ]
};
