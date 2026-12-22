// data/estudio_educacional.js
// Material de estudio guiado — Área Educacional (MIC-II)
// Fuente: ME_MIC-2_Educacional.docx / Educacional.md
// Estructura compatible con app.js → loadStudyArea('educacional')

export const estudioEducacional = {
  titulo: 'Material de Estudio — Diagnóstico de Riesgo Suicida en el Ámbito Educacional',
  area: 'educacional',
  fuente: 'ME_MIC-2_Educacional.docx',
  tarjetas: [
    // ==================== CAPÍTULO 1 ====================
    {
      id: 'EDU-T01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.1 Magnitud mundial, Américas y fundamentos teóricos',
      pagina: '2',
      contenido: `• Magnitud global: Más de 720.000 personas mueren por suicidio cada año; constituye la tercera causa de muerte entre jóvenes de 15 a 29 años (OMS, 2025).
• Fenómeno multicausal: Convergen dimensiones biológicas, psicológicas, sociales y culturales.
  - Durkheim (1897): debilitamiento de los lazos de integración y regulación social.
  - Joiner (2005) (Teoría Interpersonal): pertenencia frustrada y percepción de ser una carga para otros (particularmente observable en discursos escolares como «no quiero molestar» o «si falto nadie lo nota»).
• Panorama de las Américas: Única región de la OMS con incremento sostenido de mortalidad por suicidio desde el año 2000. En 2021 murieron más de 18.000 personas de 10 a 24 años; la tasa subió 38 % en poco más de dos décadas (vs. 17 % en población general), acelerándose en niñas y en el grupo de 10 a 14 años (OPS, 2026).`
    },
    {
      id: 'EDU-T02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.1 Chile: atenciones, tasas adolescentes, depresión y ansiedad',
      pagina: '2-3',
      contenido: `• Demanda en el sistema público: Entre 2018 y 2023, las atenciones de salud mental para niños, niñas y adolescentes (NNA) de hasta 19 años aumentaron de 33.378 a 62.591, pasando de representar el 14,6 % al 19,3 % del total de atenciones de salud mental pública (UNICEF-SITAN, 2025).
• Aumento de mortalidad adolescente: Entre adolescentes chilenos de 14 a 17 años, la tasa de suicidio aumentó un 44 % en los últimos dos años (Defensoría de la Niñez, 2024; UNICEF, 2024).
• Prevalencia sintomática: Un 35,2 % de los adolescentes presenta síntomas de depresión y un 25,9 % presenta síntomas de ansiedad generalizada (Defensoría de la Niñez, 2024).
• Intentos de suicidio: Entre 2019 y 2022, los intentos de suicidio en adolescentes casi se duplicaron (Cámara de Diputados, 2026).`
    },
    {
      id: 'EDU-T03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.1 Precipitantes escolares, Protocolo 24h y Escuela Total Multinivel',
      pagina: '3',
      contenido: `• Determinantes escolares: El acoso escolar (bullying), el ciberacoso, la exclusión, el hostigamiento entre pares, el bajo rendimiento y el fracaso escolar operan como precipitantes independientes que incrementan el riesgo suicida; en contraste, el vínculo con docentes y pares actúa como factor protector (MINSAL, 2019; DIPRECE).
• Protocolo intersectorial de acción 24 horas MINSAL/MINEDUC (Resolución Exenta N° 195, 2025): Establece derivación prioritaria a un servicio de salud dentro de un plazo de 24 horas para evaluación y contención ante presuntos intentos de suicidio o suicidios de estudiantes, junto con estándares de postvención y manejo comunicacional seguro (MINSAL/MINEDUC, 2025).
• Estrategia de Salud Mental con Comunidades Educativas (2022, Plan de Reactivación Educativa): Organiza la respuesta escolar mediante el enfoque de Escuela Total Multinivel (Whole School Approach) en tres niveles:
  1. Promoción universal de la salud mental y la convivencia.
  2. Apoyo focalizado para estudiantes y grupos con necesidades específicas.
  3. Derivación acompañada a la red de salud para atención especializada (MINEDUC, 2025).`
    },
    {
      id: 'EDU-T04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.1 Bienestar docente, ruralidad y enfoque interdisciplinario',
      pagina: '3-4',
      contenido: `• Bienestar docente como condición protectora:
  - TALIS 2024: 27 % del profesorado chileno declara «mucho estrés» laboral (vs. 19 % promedio OCDE); 65 % se siente fatigado y 57 % reporta ansiedad frecuente (MINEDUC, 2025).
  - Índice Nacional de Bienestar Docente (N = 1.327): > 50 % presenta malestar emocional y agotamiento psicológico (52 % reportó dificultad leve para trabajar por bajo ánimo y 23 % dificultad muy alta o extrema); 4 de cada 10 sufrió agresiones verbales o físicas y 24 % no se siente seguro en su establecimiento (CILED-UDD, 2025).
  - Una escuela con equipos docentes en burnout pierde capacidad real de contención.
• Ruralidad y territorio: Vivir en zonas rurales aumenta 1,22 veces el riesgo de muerte por suicidio (RR 1,41 en hombres; Barry et al., 2020), concentrándose históricamente las tasas juveniles más altas en regiones australes (Araneda et al., 2021).
• Enfoque integral: El suicidio expresa un sufrimiento configurado entre la persona y sus contextos; exige articular salud, educación, trabajo y comunidad.`
    },
    {
      id: 'EDU-T05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.2 Datos clave 1–8 (Epidemiología y políticas escolares)',
      pagina: '4-5',
      contenido: `• Dato 1: > 720.000 muertes anuales por suicidio en el mundo; 3.ª causa de muerte en jóvenes de 15–29 años (OMS, 2025).
• Dato 2: En las Américas, > 18.000 muertes en 10–24 años (2021); alza de 38 % en dos décadas, más rápida en niñas y en 10–14 años (OPS, 2026).
• Dato 3: En Chile (14–17 años), la tasa de suicidio subió 44 % en los últimos dos años (Defensoría de la Niñez, 2024; UNICEF, 2024).
• Dato 4: Entre 2018 y 2023, las atenciones públicas de salud mental en ≤ 19 años subieron de 33.378 a 62.591 (de 14,6 % a 19,3 % del total; UNICEF-SITAN, 2025).
• Dato 5: 35,2 % de adolescentes chilenos presenta síntomas de depresión y 25,9 % ansiedad generalizada (Defensoría de la Niñez, 2024).
• Dato 6: Entre 2019 y 2022, los intentos de suicidio en adolescentes casi se duplicaron (Cámara de Diputados, 2026).
• Dato 7: Protocolo 24 horas MINSAL-MINEDUC (Res. Exenta N° 195, 2025) exige derivación prioritaria a salud en ≤ 24 horas ante presuntos intentos o suicidios estudiantiles.
• Dato 8: Escuela Total Multinivel organiza la respuesta en tres niveles: promoción universal, apoyo focalizado y derivación acompañada (MINEDUC, 2025).`
    },
    {
      id: 'EDU-T06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.2 Datos clave 9–15 (Factores, bienestar docente, escalas y Ley Antonia)',
      pagina: '5-6',
      contenido: `• Dato 9: Bullying, ciberacoso, hostigamiento, bajo rendimiento y fracaso escolar incrementan el riesgo de conducta suicida (MINSAL, 2019; DIPRECE).
• Dato 10: 27 % de docentes chilenos reporta «mucho estrés» (vs. 19 % OCDE), 65 % fatiga y 57 % ansiedad frecuente (TALIS 2024; MINEDUC, 2025).
• Dato 11: > 50 % de docentes presenta agotamiento psicológico; 4 de cada 10 sufrió agresiones y 24 % no se siente seguro en su escuela (CILED-UDD, 2025).
• Dato 12: La escala C-SSRS clasifica con precisión el nivel de riesgo suicida en adolescentes chilenos de 13 a 18 años (N = 1.645; Núñez et al., 2018; Imhay, 2025).
• Dato 13: La Escala de Suicidalidad de Okasha es el único instrumento de este tipo validado en población adolescente chilena para pesquisa de ideación y riesgo suicida (Guajardo et al., 2015; MINSAL, 2013).
• Dato 14: La C-SSRS toma ~5 minutos y permite evaluar severidad suicida en contextos escolares, laborales, familiares y de salud.
• Dato 15: La Ley Antonia (en tramitación) busca establecer un marco legal para prevención, detección, intervención y seguimiento en salud mental educativa, incluyendo diagnóstico anual del estado emocional escolar (Cámara de Diputados, 2026; BCN).`
    },
    {
      id: 'EDU-T07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.3 Protocolo de diagnóstico psicopedagógico e institucional (Pasos 1 a 5)',
      pagina: '6-7',
      contenido: `Objeto propio: la comunidad educativa como entorno de riesgo y protección (no un diagnóstico clínico aislado).
• Paso 1. Delimitar el objeto y nivel de análisis: Establecimiento, curso, grupo específico (autolesiones, duelo) o caso individual en contexto escolar; identificar evento detonante (intento, suicidio, licencias docentes, Ley Antonia).
• Paso 2. Revisar datos institucionales disponibles: Asistencia/ausentismo, rendimiento (caídas abruptas, repitencia), partes disciplinarios y convivencia (acoso, ciberacoso), derivaciones previas (psicosocial, UTP, inspectoría), licencias médicas docentes, registros de intentos y protocolos 24h activados. Advertencia: registros disciplinarios no capturan sufrimiento silencioso; licencias no capturan burnout no diagnosticado.
• Paso 3. Leer clima escolar y relaciones pedagógicas: Calidad del vínculo docente-estudiante, seguridad psicológica en aula, dinámicas entre pares, cultura institucional (silencio/estigma vs. apertura) y respuesta ante conflictos (sanción vs. contención). Herramientas: encuestas validadas (ENCLICE, ESCE), grupos focales, entrevistas y observación de recreos/consejos de curso.
• Paso 4. Caracterizar factores y recursos en 5 dimensiones: Individuales, escolares, familiares, institucionales (ratio psicosocial, formación docente, coordinación 24h, tamizaje, postvención) y recursos protectores.
• Paso 5. Aplicar tamizaje con ruta de derivación: PHQ-9 ítem 9, C-SSRS (~5 min) y Okasha. Regla operativa: un tamizaje sin ruta de derivación definida (responsable, plazo, destino COSAM/CESFAM/urgencia) es una intervención fallida.`
    },
    {
      id: 'EDU-T08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.3 Protocolo de diagnóstico psicopedagógico e institucional (Pasos 6 a 9)',
      pagina: '7-8',
      contenido: `• Paso 6. Formular nivel de riesgo educacional e hipótesis institucional: El riesgo no depende solo del estudiante, sino de la capacidad del establecimiento para contenerlo. La misma ideación pasiva conlleva menor riesgo en una escuela con equipo psicosocial, protocolo activo y vínculo docente que en una sin equipo y con docentes en burnout. La hipótesis nombra grupo/caso afectado, determinantes escolares, recursos y brechas críticas.
• Paso 7. Traducir en acciones institucionales priorizadas: Definir teoría de cambio («qué cambia»), responsable, recursos e indicador: formalizar enlace COSAM-escuela con plazo, capacitar docentes en modelo DAS, instalar tamizaje/registro, activar postvención, asegurar medios en escuela/domicilio y adaptar carga académica (Decreto 83 / flexibilidad evaluativa).
• Paso 8. Articular con red intersectorial y Protocolo 24h: Coordinar con SLEP/DAEM (gestión y presupuesto), COSAM/CESFAM (derivación ≤ 24h y continuidad), Seremi de Salud y SECREDUC (protocolo 24h y postvención), Carabineros (delitos/ciberacoso) y organizaciones comunitarias. Verificar que la derivación ocurra efectivamente con responsable de seguimiento.
• Paso 9. Documentar, reevaluar y ajustar: Registrar en Plan de Mejoramiento Educativo (PME), Plan de Gestión de la Convivencia Escolar (Circular N° 482 Supereduc), Plan de Salud Mental y ficha del estudiante con línea base e indicadores; reevaluar anualmente o ante crisis.`
    },
    {
      id: 'EDU-T09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.4 Diccionario operacional educacional (10 conceptos clave)',
      pagina: '8-9',
      contenido: `• Riesgo educacional: Vulnerabilidad determinada por interacción entre factores individuales, escolares, familiares e institucionales. Acción: evaluar capacidad de contención del establecimiento, no solo puntaje individual.
• Clima escolar: Calidad de relaciones, seguridad psicológica y pertenencia. Acción: priorizar convivencia, manejo de aula y participación estudiantil.
• Acoso escolar y ciberacoso: Hostigamiento, exclusión o agresión reiterada presencial o digital. Acción: precipitante directo; activar protocolos de convivencia, evaluar víctima y testigos, y denunciar si hay delito.
• Presión académica: Exigencia percibida (PAES, notas, titulación) que excede recursos. Acción: explorar ideación y perfeccionismo; aplicar adecuaciones de carga académica.
• Autolesión no suicida (NSSI): Daño corporal intencional sin intención de morir (cortes, quemaduras). Acción: no es intento, pero predice intento posterior; aplicar C-SSRS y derivar a equipo psicosocial.
• Protocolo 24h MINSAL/MINEDUC: Derivación prioritaria a salud en ≤ 24h ante intento o suicidio estudiantil. Acción: verificar activación, responsable, plazo y ocurrencia real.
• Escuela Total Multinivel: Promoción universal, apoyo focalizado y derivación acompañada.
• Gatekeeper escolar: Adulto escolar capacitado en DAS (Detectar, Acompañar, Derivar).
• Postvención escolar: Apoyo tras intento/suicidio, contención de contagio, comunicación segura y tamizaje en pares (activar en ≤ 24h).
• Equipo psicosocial: Psicólogo/a, trabajador/a social, orientador/a, UTP; ratio insuficiente es factor de riesgo institucional.`
    },
    {
      id: 'EDU-T10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.5 Interpretación de instrumentos en contexto escolar',
      pagina: '9',
      contenido: `• C-SSRS (Columbia-Suicide Severity Rating Scale): ~5 minutos; clasifica con precisión a adolescentes chilenos de 13 a 18 años (Núñez et al., 2018). Escala gradual de 6 niveles: 1) deseo de estar muerto; 2) pensamientos activos no específicos; 3) ideación activa con método sin plan ni intención; 4) ideación activa con intención sin plan específico; 5) ideación activa con plan específico e intención; 6) conducta suicida. Regla operativa: no es diagnóstico, es disparador de evaluación formal y derivación.
• PHQ-9 (Ítem 9): Evalúa pensamientos de muerte o autolesión. Un ítem 9 positivo abre la conversación y obliga a preguntar directamente y aplicar C-SSRS.
• Escala de Suicidalidad de Okasha: Único instrumento validado en población adolescente chilena para pesquisa de ideación y riesgo suicida (Guajardo et al., 2015; MINSAL, 2013); aplicable por profesionales sin especialización psiquiátrica avanzada.
• Escalas de clima escolar (ENCLICE, ESCE): Miden seguridad psicológica, participación y calidad de vínculos a nivel institucional; orientan prevención universal.
• Regla transversal: Ninguna escala decide por el equipo. La escala ordena la pregunta; la decisión surge de triangular observación del entorno, informantes colaterales (profesora jefa, inspectoría, psicóloga escolar, cuidadores), datos institucionales y capacidad real de derivación.`
    },
    {
      id: 'EDU-T11',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.6 Viñeta 1 (VIN-EDU-001) — Liceo urbano: ciberacoso y brecha de derivación',
      pagina: '9-11',
      contenido: `• Contexto y relato (datos ficticios): Liceo municipal RM (1.200 estudiantes, 80 docentes, 75 % SEP), protocolo 24h activado tras intento de estudiante de 16 años con ciberacoso grupal (6 semanas), exclusión y presión PAES. Profesora jefa detectó aislamiento abrupto, baja de notas (6,2 a 4,1) y 3 episodios de NSSI superficiales en 2 meses. Estudiante: «nadie me entiende, mis papás no tienen tiempo, en el colegio nadie me ve». PHQ-9 = 16 (ítem 9 = 1); niega plan activo pero tiene ideación recurrente («pienso en desaparecer»). Madre con depresión no tratada; padre ausente. Una psicóloga escolar para 1.200 alumnos derivó a COSAM, pero primera cita es en 3 semanas. Docentes: «nos da miedo decir algo malo, no tenemos herramientas».
• Protectores: Vínculo con profesora jefa, taller de música, verbaliza sufrimiento, sin intentos previos conocidos, madre dispuesta a participar, centro de estudiantes activo y centro de padres movilizado.
• Hipótesis y resolución: Riesgo educacional MODERADO-ALTO por ideación recurrente (C-SSRS tipo 2), NSSI recurrentes, ciberacoso, acceso a fármacos maternos en hogar y gap de 3 semanas a COSAM. Acciones: formalizar enlace COSAM-escuela (< 72 h) con responsable, asegurar medicamentos/cortantes en hogar, Plan de Seguridad Escolar, contención de curso y capacitación docente en DAS; evaluar tiempo real de derivación y docentes capacitados en 3 meses.`
    },
    {
      id: 'EDU-T12',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.6 Viñeta 2 (VIN-EDU-002) — Escuela rural multigrado: duelo y brecha extrema',
      pagina: '11-12',
      contenido: `• Contexto y relato (datos ficticios): Escuela rural multigrado (1° a 6° básico) en Los Ríos (25 estudiantes, 1 docente única, 40 km al CESFAM, 85 % SEP, 60 % mapuche). Estudiante de 12 años (6° básico) con ideación suicida pasiva recurrente («a veces pienso que no valgo la pena, que nadie me extrañaría»). Madre fallecida por cáncer hace 8 meses (testigo directo), padre en faena minera 14x14; el niño cuida a hermana de 8 años y abuela paterna de 70 años con movilidad reducida. Camino de ripio con cortes invernales y conectividad intermitente; psicóloga y UTP itinerantes solo van 1 vez al mes. Ausentismo de 15 días en el mes, aislamiento y llanto nocturno reportado por abuela materna. Docente: «estoy sola, no sé cómo contenerlo». Comunidad mapuche ofrece prácticas de sanación cultural sin articulación escolar.
• Protectores: Verbaliza malestar («nadie me escucha»), abuela materna referente, comunidad mapuche y líder local dispuestos a colaborar, docente dispuesta a capacitarse y red de escuelas rurales.
• Hipótesis y resolución: Riesgo educacional MODERADO-ALTO por duelo materno no elaborado, parentalización/orfandad funcional, ruralidad extrema y capacidad institucional crítica (1 docente para 6 niveles sin dupla presencial). Acciones: derivación con plazo a CESFAM/COSAM, articulación con comunidad mapuche para sanación pertinente, capacitación docente en DAS, seguimiento telemático y gestión municipal de dupla itinerante.`
    },
    {
      id: 'EDU-T13',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.6 Viñeta 3 (VIN-EDU-003) — Liceo técnico-profesional: burnout docente y presión',
      pagina: '12-13',
      contenido: `• Contexto y relato (datos ficticios): Liceo técnico-profesional municipal RM (1.200 estudiantes, 80 docentes, 75 % SEP), con 40 % de docentes con licencia por salud mental en el último año y alta rotación técnica. Estudiante de 17 años de electricidad con ideación suicida activa recurrente y presión extrema por titulación y práctica («si no termino la especialidad no soy nada, mi familia depende de que yo trabaje»). Aislamiento, baja de rendimiento en taller y ausentismo intermitente. Docente jefe de taller: «tengo 35 alumnos en taller y licencias por estrés; no doy abasto para contener a nadie». Acceso a medios de alta letalidad en taller y domicilio (herramientas/elementos de trabajo y fármacos). Protocolo 24h existe pero coordinación con COSAM es «lenta y sin responsable claro»; sin registro de tamizaje ni intentos.
• Protectores: Verbaliza la presión y busca apoyo en docente jefe, equipo directivo reconoce falla de coordinación, centro de estudiantes activo y especialidad como fuente potencial de proyecto de vida.
• Hipótesis y resolución: Riesgo educacional ALTO por ideación activa recurrente, estresor existencial por titulación, acceso a medios en taller/hogar y contención institucional mermada por 40 % de licencias docentes. Acciones: retirar/resguardar medios en taller y domicilio, formalizar derivación a COSAM (< 72 h), Plan de Seguridad Escolar, adaptación de carga académica y articulación con SLEP y mutualidades (IST/ACHS) por burnout docente.`
    },
    {
      id: 'EDU-T14',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      titulo: '1.6 Viñeta 4 (VIN-EDU-004) — Escuela básica: duelo por suicidio y protocolo sin seguimiento',
      pagina: '13-14',
      contenido: `• Contexto y relato (datos ficticios): Escuela básica municipal RM (600 estudiantes, 30 docentes, 85 % SEP; 1 psicóloga y 1 trabajadora social). Estudiante de 11 años (5° básico) con ideación pasiva recurrente («a veces quisiera no despertar, así mi mamá descansa»). Padre fallecido por suicidio hace 18 meses; madre con duelo complicado y consumo problemático de alcohol no asiste a citaciones; vive con abuela materna enferma que pide ayuda («yo ya no puedo más»). Profesora jefa detectó llanto, aislamiento y bajo rendimiento. La escuela activó protocolo 24h en su momento, pero sin seguimiento ni coordinación con salud; acceso a medicamentos y cortantes en casa de abuela; sin protocolo de postvención.
• Protectores: Profesora jefa detectó señales y activó protocolo, abuela pide ayuda, estudiante verbaliza malestar, equipo psicosocial reconoce falla de seguimiento y marco de protocolo 24h existe.
• Hipótesis y resolución: Riesgo educacional ALTO por duelo paterno por suicidio (riesgo de contagio/identificación), percepción de carga («que mi mamá descanse»), negligencia/cuidado insuficiente, acceso a medios y ruptura de seguimiento post-activación de protocolo 24h. Acciones: retirar fármacos y cortantes del domicilio, derivación prioritaria a salud mental infanto-juvenil (COSAM/CESFAM) y red de protección de la niñez (OLN/Mejor Niñez), postvención escolar/familiar y designación de adulto garante de seguimiento.`
    },

    // ==================== CAPÍTULO 2 ====================
    {
      id: 'EDU-T15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      titulo: '2.1 Observación sistemática del entorno escolar (8 focos y señales de alerta)',
      pagina: '14-15',
      contenido: `Articula observación sistemática del entorno escolar con reconstrucción biográfica en 8 focos:
1. Lenguaje verbal y escrito: desesperanza («no veo salida»), carga («soy carga»), despedida («ya arreglé todo»), anhedonia, culpa, pasividad.
2. Conducta observable en aula y recreos: aislamiento progresivo, caída brusca de notas, ausentismo, descuido de higiene/vestimenta, regalo de objetos, cierre de redes sociales y búsqueda de métodos en línea.
3. Clima escolar y relacional: vínculo docente-estudiante, dinámicas de pares (exclusión, acoso, ciberacoso), seguridad psicológica y respuesta institucional ante conflictos.
4. Trayectoria académica y psicosocial: asistencia histórica, repitencia, sanciones disciplinarias y derivaciones previas.
5. Psicopatología actual en escuela: depresión, ansiedad/agitación ante evaluaciones (PAES, SIMCE), síntomas psicóticos (culpa/ruina), impulsividad, disociación y consumo.
6. Factores escolares agudos: ciberacoso, exclusión repentina, presión académica puntual, conflictos con docentes y crisis familiares conocidas.
7. Acceso a medios en escuela y hogar: fármacos domiciliarios, cortantes en mochila/locker, alturas/espacios de riesgo en el establecimiento y compras en línea.
8. Planificación y comunicación: ideación pasiva vs. activa, método, lugar, momento, condicionalidad, preparación y comunicación indirecta (dibujos, diarios, redes).
• Señales de alerta (ninguna justifica postergar evaluación): desesperanza/carga, ideación de muerte, NSSI, entrega de pertenencias, aislamiento abrupto, caída académica, ausentismo, consumo creciente, insomnio severo, agitación/impulsividad e intento previo.`
    },
    {
      id: 'EDU-T16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      titulo: '2.1 Preguntas concretas de evaluación y 2.2 Lista de chequeo de 7 áreas',
      pagina: '15-16',
      contenido: `• Preguntas concretas de exploración directa en escuela:
  - «¿Ha pensado que sería mejor no estar o no despertar?» / «¿Ha tenido pensamientos de quitarse la vida?»
  - «¿Ha pensado en algún método?» / «¿Tiene acceso a eso ahora, en la casa o en el colegio?»
  - «¿Ha hecho algún intento previo?» / «¿Qué pasó después de ese intento?» / «¿Qué lo ha detenido hasta ahora?»
  - «¿Quién lo acompañaría si las cosas empeoraran esta noche?» / «¿Estaría dispuesto a firmar un plan de seguridad y entregar los medios letales que tenga a mano?»
  - «¿Ha dejado notas, regalado cosas o arreglado asuntos pendientes?»
• Lista de chequeo mínima de 7 áreas obligatorias:
  1. Registro escolar y antecedentes (asistencia, notas, conducta, derivaciones previas).
  2. Clima escolar y relacional (encuesta validada, acoso/ciberacoso, vínculo docente).
  3. Familia y contexto psicosocial (cuidador principal, eventos vitales/duelos, vulnerabilidad SEP).
  4. Salud mental y consumo (antecedentes personales/familiares, sustancias, tratamiento, adherencia).
  5. Escala de riesgo y plan (C-SSRS, plan, medios, intención, NSSI vs. intento previo).
  6. Equipo psicosocial y capacidad instalada (ratio/horas psicólogo y trabajador social, UTP/inspectoría capacitados).
  7. Protocolo 24h y articulación intersectorial (activación efectiva, enlace COSAM/CESFAM/SLEP/DAEM, postvención).
• Regla operativa: Si falta cualquiera de las 7 áreas, el diagnóstico es INCOMPLETO y debe completarse con fuentes colaterales antes de cerrar.`
    },
    {
      id: 'EDU-T17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      titulo: '2.3 Formulación diferencial del riesgo y reglas «si ocurre X, entonces Y»',
      pagina: '16-17',
      contenido: `• Jerarquía de riesgo educacional:
  - Bajo-moderado: ideación pasiva sin plan ni medios, pide ayuda, insight preservado (sube a MODERADO-ALTO si hay duelo por suicidio o negligencia).
  - Moderado: ideación activa no específica (C-SSRS tipo 2).
  - Moderado-alto: ideación activa con método sin plan ni intención (C-SSRS tipo 3).
  - Alto: ideación activa con intención sin plan específico (C-SSRS tipo 4), o NSSI recurrentes + ideación activa.
  - Alto-inminente: crisis aguda (ciberacoso/exclusión) sobre vulnerabilidad crónica (NSSI, consumo, impulsividad).
  - Crítico: ideación activa con plan específico e intención (C-SSRS tipo 5), o ventana post-intento/post-egreso escolar (reingreso sin Plan de Seguridad, gap > 72 h, estresores activos).
• Reglas condicionales «Si ocurre X → entonces Y»:
  - C-SSRS tipo 5 + medios en casa/escuela → riesgo crítico; activar protocolo 24h, retirar medios y derivación inmediata.
  - Intento o suicidio de estudiante → activar protocolo 24h MINSAL/MINEDUC, postvención y comunicación segura.
  - NSSI recurrentes → explorar ideación y plan (predice intento posterior).
  - Protocolo 24h sin responsable ni plazo con COSAM → trámite sin continuidad; riesgo persiste.
  - Estudiante minimiza/evade → convocar informantes colaterales (profesora jefa, inspectoría, psicóloga, cuidadores).
  - Duelo por suicidio en familia/escuela → activar postvención y evaluar pares cercanos (riesgo de contagio).
  - Docente/equipo en burnout → fortalecer red de apoyo institucional antes de exigir rol protector.`
    },
    {
      id: 'EDU-T18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      titulo: '2.4 Instrumentos y fuentes de triangulación educacional',
      pagina: '17-18',
      contenido: `• Entrevista clínica-educacional estructurada (estándar de referencia): C-SSRS adaptada al contexto escolar, módulo de suicidio del MINI-KID y entrevista psicosocial escolar.
• Tamizaje y clima escolar:
  - PHQ-9 ítem 9 y C-SSRS Screener (precisión demostrada en 1.645 adolescentes chilenos de 13–18 años; Núñez et al., 2018).
  - Escala de Suicidalidad de Okasha: único instrumento validado en adolescentes chilenos para pesquisa de ideación y riesgo suicida (Guajardo et al., 2015; MINSAL, 2013).
  - Clima escolar: ENCLICE y ESCE.
• Evaluación dimensional: PHQ-9 completo, RCADS (ansiedad/depresión infanto-juvenil), SDQ (capacidades y dificultades), AUDIT-C y DAST (consumo), y escalas de acoso (Olweus, CIMEI).
• Fuentes colaterales y registros objetivos: Profesora jefa, inspectoría, dupla psicosocial, UTP, cuidadores y pares (con consentimiento); asistencias, notas, partes disciplinarios, denuncias/partes de Carabineros (ciberacoso), licencias médicas parentales e informes COSAM/CESFAM, cruzados con tasas comunales.`
    },
    {
      id: 'EDU-T19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      titulo: '2.5 Los 15 sesgos y errores frecuentes en la lectura educacional',
      pagina: '18',
      contenido: `Errores críticos que invalidan o debilitan el diagnóstico escolar:
1. Minimizar la ideación «pasiva» ante estresores escolares severos (interpretar «quisiera no despertar» como «solo cansancio» sin indagar plan/medios).
2. Confiar en «niega plan» sin verificar acceso real a medios en hogar o escuela.
3. Atribuir el riesgo solo a «problemas familiares» ignorando determinantes escolares independientes (acoso, ciberacoso, exclusión, presión académica; MINSAL, 2019).
4. Subestimar el riesgo en adolescentes de 14–17 años (grupo con alza de 44 % en dos años).
5. Ignorar las NSSI como predictor independiente de intento posterior.
6. No diferenciar deseo de muerte en enfermedad terminal o duelo de la ideación suicida adolescente.
7. Omitir preguntas específicas sobre ciberacoso y exclusión digital.
8. Depender solo de escalas (PHQ-9, C-SSRS Screener) sin entrevista clínica-educacional.
9. No documentar la formulación de riesgo en ficha del estudiante y ficha UTP.
10. No activar Plan de Seguridad Escolar ni red de apoyo ante riesgo moderado-alto.
11. Omitir la evaluación de la ventana post-intento o post-egreso escolar.
12. No retirar o asegurar medios letales en domicilio o establecimiento.
13. No derivar prioritariamente a COSAM/psiquiatría ante riesgo alto o crítico.
14. No triangular con informantes escolares (profesora jefa, inspectoría, dupla, UTP) cuando el estudiante minimiza.
15. No registrar un Plan de Seguridad Escolar escrito, firmado y con contactos 24/7 (*4141, psicóloga, inspectoría, COSAM, urgencia, cuidador).`
    },

    // ==================== CAPÍTULO 3 ====================
    {
      id: 'EDU-T20',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      titulo: '3.1–3.4 Ideación, Plan, Intento y NSSI en contexto educacional',
      pagina: '18-19',
      contenido: `• 3.1 Ideación suicida en contexto educacional: Pensamientos o rumiaciones sobre muerte o autolesión letal vinculados al entorno escolar, desde formas pasivas («preferiría no despertar») hasta activas con planificación. C-SSRS distingue 5 niveles de ideación (1 = deseo de morir; 2 = activa no específica; 3 = con método sin plan/intención; 4 = con intención sin plan; 5 = con plan específico e intención).
  - Frase modelo: «La ideación suicida en la escuela no se presume ni se descarta por la apariencia del estudiante: se explora con preguntas directas sobre deseo de morir, método, plan e intención.»
• 3.2 Plan suicida en contexto educacional: Formulación de método, lugar (escuela, hogar, traslado), momento (clases, recreo, salida), condicionalidad («si repruebo PAES», «si me expulsan») y preparación (ensayos, compras en línea, notas).
  - Frase modelo: «El plan suicida no se descarta porque el estudiante ‘solo’ tenga un plan condicional: la condicionalidad es parte del plan y exige intervención inmediata.»
• 3.3 Intento de suicidio en contexto educacional: Conducta autolesiva no fatal con intención de morir (explícita o inferida); es el predictor individual más fuerte de muerte posterior.
  - Frase modelo: «Todo intento previo debe documentarse con método, letalidad, circunstancias y seguimiento posterior, porque es el factor que más modifica la formulación de riesgo actual.»
• 3.4 Autolesión no suicida (NSSI) en contexto escolar: Daño corporal intencional sin intención de morir (cortes en baño/locker, quemaduras); no equivale a intento, pero predice intento posterior.
  - Frase modelo: «La autolesión no suicida no es un intento, pero obliga a explorar ideación, plan y acceso a medios, porque anticipa un riesgo mayor.»`
    },
    {
      id: 'EDU-T21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      titulo: '3.5–3.7 Factores, Formulación de riesgo y Plan de Seguridad Escolar (SPI)',
      pagina: '19-20',
      contenido: `• 3.5 Factores de riesgo y protección educacionales: Riesgo: acoso/ciberacoso, exclusión, presión académica, docentes sin formación, ratio psicosocial insuficiente, falta de protocolo 24h o Plan de Seguridad, brecha COSAM y ausentismo. Protección: vínculo docente, pares protectores, clima positivo, protocolo activo, dupla presente, familia participativa y espacios seguros.
  - Frase modelo: «La formulación de riesgo educacional no es un recuento de factores: es un juicio que pondera cuáles son proximales, cuáles son distales y cuáles pueden modificarse en las próximas 72 horas dentro y fuera de la escuela.»
• 3.6 Formulación de riesgo educacional: Juicio integrado (no algorítmico) que clasifica el riesgo en bajo, moderado, alto o crítico y guía decisiones inmediatas (protocolo 24h, COSAM, Plan de Seguridad, adecuaciones curriculares, retiro de medios).
  - Frase modelo: «El nivel de riesgo no es una etiqueta estática: se formula con los datos disponibles ahora y se reevalúa en cada consejo de curso, reunión UTP o cambio en el clima de aula.»
• 3.7 Plan de Seguridad Escolar (adaptación de Stanley & Brown): Documento escrito en palabras del estudiante (no es un «contrato de no suicidio») con 6+1 componentes: 1) señales de aviso escolares; 2) afrontamiento interno; 3) contactos sociales distractores; 4) contactos de apoyo (familia, amigos, psicóloga, inspectoría); 5) profesionales y líneas de crisis (*4141, COSAM, urgencia); 6) retiro/aseguramiento de medios en hogar y escuela; 7) razón para vivir vinculada al proyecto escolar. Firmado por estudiante, cuidador, psicóloga e inspectoría. El SPI+ con seguimiento telefónico reduce 45 % las conductas suicidas a 6 meses (OR 0,56) y duplica asistencia a tratamiento (OR 2,06) (Stanley et al., 2018).`
    },
    {
      id: 'EDU-T22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      titulo: '3.8–3.11 Ventana post-intento, Reevaluación, Brecha y Escuela como pesquisa',
      pagina: '20',
      contenido: `• 3.8 Ventana post-intento o post-egreso escolar: Período crítico de máxima vulnerabilidad tras intento, licencia o suspensión (reingreso sin Plan de Seguridad, gap de seguimiento > 72 h, estresores activos). Exige reingreso gradual, adaptaciones de carga (Decreto 83), contacto 24/7 con dupla/inspectoría/UTP, Plan de Seguridad firmado y retiro de medios.
  - Frase modelo: «El reingreso a clases después de un intento no cierra el riesgo: lo reubica en un período de máxima vulnerabilidad que exige seguimiento estructurado antes de las 72 horas.»
• 3.9 Reevaluación continua en contexto educacional: Riesgo dinámico que debe revisarse en cada consejo de curso, reunión UTP o consejo escolar según cambios en ideación, medios, estresores, adherencia y clima de aula.
  - Frase modelo: «La reevaluación no es repetir la escala: es volver a preguntar qué cambió desde la última vez en ideación, medios, red y clima escolar.»
• 3.10 Brecha de tratamiento en población estudiantil: Solo el 38,5 % de las personas con trastorno mental recibe atención en Chile (Vicente et al., 2016); en estudiantes pesan horarios escolares, permisos, estigma y listas de espera en COSAM.
  - Frase modelo: «La brecha de tratamiento en población escolar no es un dato administrativo: es un factor de riesgo que obliga a asegurar derivación efectiva, no solo indicación de derivación.»
• 3.11 La escuela como oportunidad de pesquisa: Tamizaje con PHQ-9 ítem 9 y C-SSRS Screener en tutoría/consejo de curso combinado con observación docente permite detectar señales antes de la crisis.`
    },
    {
      id: 'EDU-T23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      titulo: '3.12–3.15 NSSI, Duelo complicado, Escuela Total y Protocolo 24h',
      pagina: '20-21',
      contenido: `• 3.12 Estudiante con autolesiones no suicidas recurrentes: Predicen intento posterior; nunca minimizar como «llamado de atención», sino evaluar ideación, plan y acceso a medios.
  - Frase modelo: «La autolesión recurrente no es un intento, pero es una señal de alarma que exige evaluación formal de riesgo suicida.»
• 3.13 Estudiante con duelo complicado y vulnerabilidad psicosocial: Duelo no elaborado (pérdida de cuidador, testigo), traumático (suicidio/homicidio familiar) o ambivalente requiere intervención focalizada y postvención escolar por riesgo de contagio.
  - Frase modelo: «En un estudiante que ha perdido a un familiar por suicidio, el duelo no atendido y el contagio son riesgos que la escuela debe nombrar y abordar.»
• 3.14 Escuela Total Multinivel (Whole School Approach; MINEDUC, 2022–2025): Tres niveles: 1) promoción universal de salud mental y convivencia; 2) apoyo focalizado a grupos/estudiantes específicos; 3) derivación acompañada a la red de salud. Desplaza la mirada desde lo individual hacia la responsabilidad colectiva.
  - Frase modelo: «La escuela no puede ser solo un lugar de derivación: debe ser un entorno que promueva, detecte y acompañe.»
• 3.15 Protocolo 24h MINSAL/MINEDUC (Resolución Exenta N° 195, 2025): Articulación intersectorial ante presuntos intentos o suicidios de NNA: derivación prioritaria a salud en ≤ 24 horas, estándares mínimos de activación territorial, postvención escolar y manejo comunicacional seguro.`
    },
    {
      id: 'EDU-T24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      titulo: 'Cierre — Articulación diagnóstica con Clínica, Laboral y Comunitaria',
      pagina: '21-22',
      contenido: `• Síntesis intersectorial: El diagnóstico educacional activa intervenciones coordinadas en los cuatro ámbitos donde el estudiante vive, trabaja, estudia y convive.
• Frases modelo integradoras:
  1. «El diagnóstico educacional aporta la detección temprana y el protocolo 24h; el diagnóstico clínico aporta el nivel de riesgo y las medidas inmediatas.»
  2. «Sin coordinación efectiva con COSAM, el protocolo 24h es un papel; sin escuela, el clínico no tiene dónde detectar.»
  3. «La restricción de medios en el domicilio y en el establecimiento es una intervención educacional y clínica a la vez: ninguna de las dos la sostiene sola.»
  4. «La postvención escolar y la continuidad de cuidados clínicos son dos mitades de la misma respuesta: ninguna funciona sin la otra.»
• Matriz de articulación (roles corregidos por ámbito):
  - Clínica (estudiante en tratamiento / continuidad): Lo educacional aporta detección temprana en aula, protocolo 24h, formación docente, postvención escolar y adaptación de carga académica; necesita de lo clínico informe clínico con consentimiento, nivel de riesgo, indicaciones de manejo y continuidad post-alta.
  - Laboral (docente/trabajador con ideación, licencia o burnout): Lo educacional aporta detección temprana organizacional, adaptaciones del puesto docente (carga, horarios, tareas), autocuidado y prevención psicosocial; necesita de lo laboral/salud ocupacional evaluación clínica, informe de aptitud con restricciones/adaptaciones, licencia médica y retorno gradual.
  - Comunitaria (estudiante y familia en territorio): Lo educacional aporta mapeo de riesgo en entornos escolares, participación familiar, espacios seguros extraescolares y líderes estudiantiles; necesita de lo comunitario mapeo territorial, organizaciones de base, gatekeepers locales, postvención comunitaria y presupuesto municipal.`
    }
  ],

  preguntas: [
    // ==================== APARTADO 1 (10 PREGUNTAS) ====================
    {
      id: 'EDU-Q01',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '2',
      subtema: 'Epidemiología regional de las Américas en niños y jóvenes',
      dificultad: 'media',
      escenario: 'Durante una jornada técnica de convivencia escolar, la dupla psicosocial revisa las tendencias epidemiológicas de mortalidad por suicidio en las Américas reportadas por la OPS en 2026.',
      pregunta: '¿Qué grupo etario y subpoblación registró el incremento más acelerado de mortalidad por suicidio en las Américas?',
      opciones: {
        A: 'Varones adultos mayores de sesenta y cinco años residentes en capitales metropolitanas.',
        B: 'Niñas y adolescentes del tramo de diez a catorce años dentro del alza juvenil.',
        C: 'Jóvenes universitarios varones de veinticinco a veintinueve años en carreras técnicas.',
        D: 'Estudiantes de educación parvularia sin antecedentes familiares ni factores escolares.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1 y Dato 2; OPS, 2026): En las Américas la tasa en 10–24 años subió 38 % en poco más de dos décadas (vs. 17 % general), con incremento más rápido entre las niñas y en el grupo de 10 a 14 años.'
    },
    {
      id: 'EDU-Q02',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '2-3',
      subtema: 'Demanda de salud mental infanto-juvenil en Chile (UNICEF-SITAN 2025)',
      dificultad: 'media',
      escenario: 'Un Servicio Local de Educación Pública (SLEP) analiza el crecimiento de las consultas de salud mental en población escolar dentro del sistema público chileno.',
      pregunta: '¿Cómo evolucionaron las atenciones públicas de salud mental para niños, niñas y adolescentes hasta 19 años entre 2018 y 2023?',
      opciones: {
        A: 'Disminuyeron de sesenta y dos mil a treinta y tres mil por menor demanda en consultorios.',
        B: 'Se mantuvieron constantes en torno al diez por ciento del total de prestaciones médicas.',
        C: 'Aumentaron de treinta y tres mil trescientas setenta y ocho a sesenta y dos mil quinientas noventa y una.',
        D: 'Aumentaron exclusivamente en hospitales psiquiátricos cerrados sin impacto en atención primaria.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.1 y Dato 4; UNICEF-SITAN, 2025): Entre 2018 y 2023, las atenciones de salud mental en ≤ 19 años pasaron de 33.378 a 62.591, subiendo de 14,6 % a 19,3 % del total de atenciones de salud mental del sistema público.'
    },
    {
      id: 'EDU-Q03',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '2-3',
      subtema: 'Tasa adolescente y sintomatología en Chile',
      dificultad: 'media',
      escenario: 'El equipo directivo de un liceo revisa las cifras nacionales de prevalencia sintomática y mortalidad adolescente publicadas por la Defensoría de la Niñez y UNICEF.',
      pregunta: '¿Qué combinación de indicadores caracteriza la situación de los adolescentes chilenos según estos informes?',
      opciones: {
        A: 'Alza de cuarenta y cuatro por ciento en suicidios de catorce a diecisiete años y treinta y cinco coma dos con depresión.',
        B: 'Descenso de cuarenta y cuatro por ciento en intentos suicidas y prevalencia depresiva inferior al cinco por ciento.',
        C: 'Alza de diecisiete por ciento en suicidios adolescentes y ausencia de síntomas ansiosos en enseñanza media.',
        D: 'Estabilidad total en tasas de suicidio juvenil y reducción a la mitad de las consultas por ideación.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.1, Datos 3 y 5; Defensoría de la Niñez, 2024; UNICEF, 2024): En 14–17 años la tasa de suicidio subió 44 % en dos años; 35,2 % presenta síntomas de depresión y 25,9 % ansiedad generalizada.'
    },
    {
      id: 'EDU-Q04',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '3',
      subtema: 'Protocolo 24 horas MINSAL/MINEDUC (Resolución Exenta N° 195)',
      dificultad: 'media',
      escenario: 'Ante un presunto intento de suicidio de un estudiante de enseñanza media, la dirección del establecimiento activa el protocolo intersectorial vigente desde 2025.',
      pregunta: '¿Qué establece centralmente la Resolución Exenta N° 195 del Protocolo 24h MINSAL/MINEDUC?',
      opciones: {
        A: 'Suspensión académica automática por treinta días mientras se tramita evaluación privada externa.',
        B: 'Derivación prioritaria a un servicio de salud dentro de veinticuatro horas para evaluación y contención.',
        C: 'Notificación exclusiva a los apoderados sin contacto ni coordinación directa con la red asistencial.',
        D: 'Aplicación de medidas disciplinarias internas antes de solicitar hora en atención primaria de salud.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.1 y Dato 7; MINSAL/MINEDUC, 2025): El protocolo intersectorial de acción 24 horas (Res. Exenta N° 195, 2025) establece la derivación prioritaria a un servicio de salud en un plazo de 24 horas para evaluación y contención, además de postvención y comunicación segura.'
    },
    {
      id: 'EDU-Q05',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '3',
      subtema: 'Escuela Total Multinivel (Whole School Approach)',
      dificultad: 'media',
      escenario: 'Un establecimiento diseña su Plan de Salud Mental bajo la Estrategia de Salud Mental con Comunidades Educativas del MINEDUC.',
      pregunta: '¿Cómo organiza la respuesta escolar el modelo de Escuela Total Multinivel?',
      opciones: {
        A: 'Evaluación psiquiátrica obligatoria semanal, medicación escolar y segregación por nivel de riesgo.',
        B: 'Charlas informativas anuales aisladas, derivación pasiva por carta y sanciones de convivencia.',
        C: 'Promoción universal, apoyo focalizado y derivación acompañada hacia la red de salud.',
        D: 'Tamizaje digital anónimo sin devolución institucional ni articulación con centros de salud.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.1 y Dato 8; MINEDUC, 2025): La Escuela Total Multinivel (Whole School Approach) estructura la respuesta educativa en tres niveles: promoción universal, apoyo focalizado y derivación acompañada a la red de salud.'
    },
    {
      id: 'EDU-Q06',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '3-4',
      subtema: 'Bienestar docente en Chile (TALIS 2024 e Índice CILED-UDD 2025)',
      dificultad: 'alta',
      escenario: 'Al diagnosticar la capacidad protectora de un liceo, se revisan los datos nacionales de estrés, fatiga y seguridad del profesorado chileno.',
      pregunta: '¿Qué hallazgos reportan TALIS 2024 y el Índice Nacional de Bienestar Docente sobre el profesorado chileno?',
      opciones: {
        A: 'Diecinueve por ciento reporta estrés laboral y menos del diez por ciento experimenta fatiga docente.',
        B: 'Solo el cinco por ciento declara malestar emocional y ninguno reporta agresiones en el establecimiento.',
        C: 'El estrés docente chileno es inferior al promedio OCDE y noventa por ciento se siente plenamente seguro.',
        D: 'Veintisiete por ciento declara mucho estrés, sesenta y cinco fatiga y cuatro de cada diez sufrió agresiones.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.1, Datos 10 y 11; TALIS 2024; CILED-UDD, 2025): 27 % declara mucho estrés (vs. 19 % OCDE), 65 % fatiga y 57 % ansiedad frecuente; > 50 % presenta agotamiento psicológico, 4 de cada 10 sufrió agresiones y 24 % no se siente seguro.'
    },
    {
      id: 'EDU-Q07',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '5-6',
      subtema: 'Instrumentos validados en adolescentes chilenos y Ley Antonia',
      dificultad: 'media',
      escenario: 'Una dupla psicosocial selecciona instrumentos de pesquisa validados en adolescentes chilenos y revisa el marco proyectado por la Ley Antonia.',
      pregunta: '¿Qué característica distingue a la Escala de Suicidalidad de Okasha y qué propone la Ley Antonia?',
      opciones: {
        A: 'Okasha es el único instrumento validado en adolescentes chilenos; Ley Antonia incluye diagnóstico emocional anual.',
        B: 'Okasha solo puede aplicarla un psiquiatra forense; Ley Antonia prohíbe realizar tamizajes en colegios.',
        C: 'Okasha mide clima organizacional docente; Ley Antonia elimina los protocolos de derivación a salud.',
        D: 'Okasha evalúa rendimiento académico matemático; Ley Antonia sustituye los equipos psicosociales escolares.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (Datos 13 y 15; Guajardo et al., 2015; Cámara de Diputados, 2026): La Escala de Suicidalidad de Okasha es el único instrumento de este tipo validado en población adolescente chilena; la Ley Antonia contempla un diagnóstico anual del estado emocional de la comunidad escolar.'
    },
    {
      id: 'EDU-Q08',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '9-11',
      subtema: 'Viñeta 1 (VIN-EDU-001): Liceo urbano y brecha de derivación',
      dificultad: 'alta',
      escenario: 'Una estudiante de 16 años con ciberacoso, exclusión, presión PAES, tres episodios de NSSI y madre con depresión no tratada obtiene PHQ-9 = 16 (ítem 9 = 1), con primera cita en COSAM en tres semanas.',
      pregunta: '¿Por qué el diagnóstico formula riesgo educacional moderado-alto pese a que la estudiante niega plan activo?',
      opciones: {
        A: 'Porque todo puntaje superior a diez en PHQ-9 implica automáticamente hospitalización psiquiátrica cerrada.',
        B: 'Porque combina ideación recurrente, NSSI, ciberacoso, acceso a fármacos en casa y brecha de tres semanas.',
        C: 'Porque la negación de plan activo confirma simulación y exige sanción disciplinaria inmediata.',
        D: 'Porque el taller de música escolar constituye un factor de riesgo que agrava el aislamiento social.'
      },
      correcta: 'B',
      explicacion: 'Cap. 1 (1.6, VIN-EDU-001): El riesgo moderado-alto surge de articular ideación recurrente (C-SSRS tipo 2), NSSI recurrentes, ciberacoso, acceso a medicamentos maternos en el hogar y un gap institucional de 3 semanas hacia COSAM.'
    },
    {
      id: 'EDU-Q09',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '11-12',
      subtema: 'Viñeta 2 (VIN-EDU-002): Escuela rural multigrado y duelo materno',
      dificultad: 'alta',
      escenario: 'En una escuela rural multigrado de Los Ríos (1 docente para 25 alumnos de 6 niveles, 40 km del CESFAM, 60 % mapuche), un niño de 12 años presenta ideación pasiva tras fallecer su madre.',
      pregunta: '¿Qué combinación de acciones institucionales y territoriales exige la resolución de este caso?',
      opciones: {
        A: 'Esperar la visita mensual de la psicóloga itinerante sin involucrar a la abuela ni a la comunidad mapuche.',
        B: 'Trasladar al estudiante a un internado urbano separándolo de su hermana menor y de su abuela materna.',
        C: 'Derivar con plazo a CESFAM/COSAM, articular sanación cultural mapuche, capacitar docente en DAS y seguimiento.',
        D: 'Aplicar sanción por ausentismo escolar de quince días antes de iniciar cualquier conversación de apoyo.'
      },
      correcta: 'C',
      explicacion: 'Cap. 1 (1.6, VIN-EDU-002): Exige derivación definida a CESFAM/COSAM, articulación con la comunidad mapuche para apoyo culturalmente pertinente, capacitación de la docente única en DAS, seguimiento telemático y gestión de equipo itinerante.'
    },
    {
      id: 'EDU-Q10',
      apartado: '1',
      apartadoTitulo: '1. Base epidemiológica y educacional',
      pagina: '12-14',
      subtema: 'Viñetas 3 y 4 (VIN-EDU-003 y VIN-EDU-004): Burnout docente y duelo por suicidio',
      dificultad: 'alta',
      escenario: 'Se comparan el caso del estudiante técnico de 17 años (en liceo con 40 % de licencias docentes) y el niño de 11 años cuyo padre murió por suicidio hace 18 meses.',
      pregunta: '¿Qué elemento transversal comparten ambos casos en la formulación del riesgo educacional?',
      opciones: {
        A: 'En ambos casos la ideación pasiva o condicional carece de gravedad porque existen protocolos escritos en archivo.',
        B: 'En ambos casos la intervención se resuelve exclusivamente mediante talleres grupales sin retiro de medios.',
        C: 'En ambos casos el riesgo proviene únicamente de rasgos individuales sin incidencia institucional ni familiar.',
        D: 'En ambos casos el acceso a medios letales y la falla operativa institucional agravan severamente el riesgo.'
      },
      correcta: 'D',
      explicacion: 'Cap. 1 (1.6, VIN-EDU-003 y VIN-EDU-004): Ambos casos combinan acceso a medios letales (taller/medicamentos/cortantes) con fallas institucionales críticas (burnout docente del 40 % y falta de coordinación COSAM en VIN-003; activación de protocolo 24h sin seguimiento ni postvención en VIN-004).'
    },

    // ==================== APARTADO 2 (10 PREGUNTAS) ====================
    {
      id: 'EDU-Q11',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '6 y 14-15',
      subtema: 'Objeto propio del diagnóstico educacional y datos administrativos',
      dificultad: 'media',
      escenario: 'Al revisar los registros institucionales en el Paso 2 del protocolo, el equipo analiza asistencia, notas, partes disciplinarios y licencias médicas docentes.',
      pregunta: '¿Qué limitación crítica advierte el manual respecto a los registros disciplinarios y las licencias docentes?',
      opciones: {
        A: 'Los registros disciplinarios no capturan el sufrimiento silencioso ni las licencias el burnout no diagnosticado.',
        B: 'Los registros de asistencia y notas tienen validez legal solo cuando son auditados por fuerzas policiales.',
        C: 'Las licencias médicas docentes reflejan siempre la totalidad del desgaste emocional existente en la escuela.',
        D: 'Los partes disciplinarios permiten descartar automáticamente ideación suicida en estudiantes con buen promedio.'
      },
      correcta: 'A',
      explicacion: 'Cap. 1 (1.3, Paso 2): «Los registros disciplinarios no capturan el sufrimiento silencioso; las licencias docentes no capturan el burnout no diagnosticado.» Por ello se triangulan con lectura del clima escolar y observación directa.'
    },
    {
      id: 'EDU-Q12',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '14-15',
      subtema: 'Observación sistemática: lenguaje verbal y conducta observable',
      dificultad: 'media',
      escenario: 'Una profesora jefa observa que un estudiante regaló sus audífonos favoritos, cerró sus redes sociales, bajó sus notas y comentó «ya arreglé todo, no quiero ser carga».',
      pregunta: '¿Cómo clasifica la guía metodológica estas manifestaciones observadas en el entorno escolar?',
      opciones: {
        A: 'Conductas evolutivas esperables de la adolescencia que deben observarse pasivamente durante un semestre.',
        B: 'Señales de alerta de despedida, carga y aislamiento abrupto que exigen evaluación formal inmediata.',
        C: 'Indicadores exclusivos de déficit atencional que requieren únicamente tutoría de hábitos de estudio.',
        D: 'Signos de adaptación positiva al grupo de pares que justifican postergar cualquier entrevista individual.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.1): Entrega de pertenencias, cierre de redes sociales, verbalizaciones de carga («soy carga») y despedida («ya arreglé todo») son señales de alerta que activan evaluación formal inmediata sin postergación.'
    },
    {
      id: 'EDU-Q13',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '15-16',
      subtema: 'Lista de chequeo de siete áreas y regla operativa',
      dificultad: 'media',
      escenario: 'Un informe de diagnóstico educacional documenta seis de las siete áreas exigidas, pero omite información sobre el equipo psicosocial instalado y la articulación COSAM.',
      pregunta: '¿Qué dicta la regla operativa de la lista de chequeo mínima frente a este vacío de información?',
      opciones: {
        A: 'Cerrar el diagnóstico con los datos disponibles y asumir que el establecimiento cuenta con redes suficientes.',
        B: 'Reemplazar los datos institucionales faltantes por una estimación estadística basada en promedios nacionales.',
        C: 'Declarar incompleto el diagnóstico y no cerrarlo sin consultar una fuente que complete el área faltante.',
        D: 'Derivar el caso a inspectoría general para que archive la ficha hasta el próximo año académico.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.2): Si cualquiera de las 7 áreas no está documentada, el diagnóstico educacional es incompleto y no debe cerrarse sin una fuente que la complete (registro escolar, informante colateral o red de salud).'
    },
    {
      id: 'EDU-Q14',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '16-17',
      subtema: 'Formulación diferencial del riesgo: ideación pasiva con duelo o negligencia',
      dificultad: 'alta',
      escenario: 'Un estudiante presenta ideación suicida pasiva («mejor no estar»), sin método ni medios, pero tiene antecedente de duelo familiar por suicidio y negligencia parental.',
      pregunta: '¿Cómo modifica este contexto la clasificación de riesgo educacional respecto a una ideación pasiva simple?',
      opciones: {
        A: 'Mantiene el nivel en riesgo bajo porque la ausencia de plan específico neutraliza los antecedentes familiares.',
        B: 'Reduce el nivel a riesgo mínimo siempre que el estudiante mantenga asistencia regular a clases.',
        C: 'Clasifica el caso como simulación conductual sin necesidad de intervención psicosocial ni familiar.',
        D: 'Eleva la clasificación desde bajo-moderado hasta moderado-alto por el duelo por suicidio y negligencia.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.3): La ideación pasiva sin plan escolar se clasifica como bajo-moderado, pero en estudiantes con duelo por suicidio o negligencia sube a moderado-alto.'
    },
    {
      id: 'EDU-Q15',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '16-17',
      subtema: 'Jerarquía de riesgo: crisis aguda sobre vulnerabilidad crónica vs. C-SSRS tipo 5',
      dificultad: 'alta',
      escenario: 'Un adolescente con historial de autolesiones no suicidas, impulsividad y consumo sufre un episodio agudo de ciberacoso masivo y exclusión grupal repentina.',
      pregunta: '¿En qué categoría de riesgo educacional ubica la guía esta combinación clínica y escolar?',
      opciones: {
        A: 'Alto-inminente por crisis aguda de acoso o exclusión sobre una base de vulnerabilidad crónica.',
        B: 'Bajo-moderado por tratarse de un conflicto reciente entre pares sin planificación escrita.',
        C: 'Moderado estándar equivalente a una ideación activa no específica sin antecedentes de riesgo.',
        D: 'Riesgo residual que solo requiere mediación escolar entre pares sin derivación a salud.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.3): La crisis aguda sobre vulnerabilidad crónica escolar (desencadenante agudo: acoso, ciberacoso o exclusión; historia crónica: autolesiones, consumo, impulsividad) se clasifica como alto-inminente.'
    },
    {
      id: 'EDU-Q16',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '16-17',
      subtema: 'Reglas condicionales «si ocurre X, entonces Y» en escuela',
      dificultad: 'media',
      escenario: 'Tras un episodio reciente de riesgo, un estudiante minimiza lo ocurrido afirmando que «fue una tontera y ya pasó», mientras su profesora jefa reporta llanto y aislamiento.',
      pregunta: '¿Qué prescriben las reglas condicionales del manual cuando el estudiante minimiza o evade el episodio?',
      opciones: {
        A: 'Aceptar el autorreporte verbal del estudiante y cerrar el seguimiento psicosocial para respetar su autonomía.',
        B: 'Convocar informantes colaterales escolares y familiares porque el riesgo real puede estar subestimado.',
        C: 'Aplicar nuevamente el PHQ-9 cada semana hasta que el estudiante reconozca verbalmente el problema.',
        D: 'Suspender la comunicación con los cuidadores para evitar generar tensión en el vínculo pedagógico.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.3): «Si el estudiante minimiza o evade el episodio reciente, entonces el riesgo real puede estar subestimado y deben convocarse informantes colaterales (profesora jefa, inspectoría, psicóloga escolar, cuidadores).»'
    },
    {
      id: 'EDU-Q17',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '17-18',
      subtema: 'Instrumentos de evaluación dimensional y clima escolar',
      dificultad: 'media',
      escenario: 'Para complementar la entrevista clínica-educacional y la C-SSRS, el equipo necesita evaluar clima institucional, sintomatología ansioso-depresiva y acoso escolar.',
      pregunta: '¿Qué conjunto de instrumentos corresponde a esas tres dimensiones según el apartado 2.4?',
      opciones: {
        A: 'WAIS-IV para clima escolar, Rorschach para síntomas depresivos y Raven para ciberacoso.',
        B: 'MMPI-2 para clima de aula, Bender para ansiedad adolescente y WISC-V para consumo de alcohol.',
        C: 'ENCLICE o ESCE para clima escolar, RCADS o SDQ para síntomas y Olweus o CIMEI para acoso.',
        D: 'Okasha para clima institucional, ENCLICE para severidad suicida y AUDIT-C para rendimiento.'
      },
      correcta: 'C',
      explicacion: 'Cap. 2 (2.4): Escalas de clima escolar: ENCLICE y ESCE; evaluación dimensional: PHQ-9 completo, RCADS, SDQ, AUDIT-C y DAST; escalas de acoso: Olweus o CIMEI.'
    },
    {
      id: 'EDU-Q18',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '18',
      subtema: 'Sesgo de atribución exclusiva a problemas familiares',
      dificultad: 'media',
      escenario: 'Ante el intento de suicidio de un estudiante, el consejo escolar concluye que «el colegio no tiene responsabilidad porque el problema viene de su familia».',
      pregunta: '¿Por qué la guía metodológica cataloga esta conclusión como uno de los quince errores diagnósticos frecuentes?',
      opciones: {
        A: 'Porque las familias nunca influyen en la salud mental adolescente cuando existe un buen clima escolar.',
        B: 'Porque la normativa educacional prohíbe entrevistar a padres o cuidadores durante el diagnóstico.',
        C: 'Porque los establecimientos educacionales deben reemplazar legalmente la tutela parental en crisis.',
        D: 'Porque acoso, ciberacoso, exclusión y presión académica son determinantes escolares independientes.'
      },
      correcta: 'D',
      explicacion: 'Cap. 2 (2.5, error 3): Atribuir el riesgo solo a «problemas familiares» ignora los determinantes escolares: acoso, ciberacoso, exclusión y presión académica son determinantes independientes (MINSAL, 2019; DIPRECE).'
    },
    {
      id: 'EDU-Q19',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '18',
      subtema: 'Sesgo de confiar en «niega plan» y dependencia exclusiva de escalas',
      dificultad: 'alta',
      escenario: 'Un profesional descarta riesgo alto únicamente porque el estudiante marcó «no» en la pregunta de plan de la C-SSRS Screener, sin entrevistarlo ni revisar acceso a medios.',
      pregunta: '¿Qué dos errores frecuentes de la lista de quince sesgos incurre esta práctica evaluativa?',
      opciones: {
        A: 'Confiar en «niega plan» sin verificar acceso a medios y depender de escalas sin entrevista clínica.',
        B: 'Sobreestimar el riesgo en adolescentes de catorce a diecisiete años y activar postvención temprana.',
        C: 'Documentar el Plan de Seguridad Escolar en ficha UTP y convocar informantes escolares colaterales.',
        D: 'Evaluar la ventana post-egreso escolar y retirar medicamentos peligrosos del domicilio familiar.'
      },
      correcta: 'A',
      explicacion: 'Cap. 2 (2.5, errores 2 y 8): Confiar en «niega plan» sin verificar acceso a medios en el domicilio o establecimiento, y depender solo de escalas (PHQ-9, C-SSRS Screener) sin entrevista clínica-educacional.'
    },
    {
      id: 'EDU-Q20',
      apartado: '2',
      apartadoTitulo: '2. Guía metodológica para el diagnóstico educacional',
      pagina: '18',
      subtema: 'Documentación y contactos 24/7 del Plan de Seguridad Escolar',
      dificultad: 'media',
      escenario: 'Al cerrar la intervención inicial con un estudiante de riesgo moderado-alto, el equipo acuerda verbalmente «que avise si se siente mal», sin dejar registro escrito.',
      pregunta: '¿Qué exige el manual respecto al registro y contenido mínimo del Plan de Seguridad Escolar?',
      opciones: {
        A: 'Un acuerdo verbal confidencial guardado solo por el estudiante sin conocimiento de cuidadores ni escuela.',
        B: 'Un documento escrito, firmado y con contactos 24/7 como línea *4141, dupla, COSAM, urgencia y cuidador.',
        C: 'Una carta formal de compromiso disciplinario donde el estudiante promete no volver a autolesionarse.',
        D: 'Una notificación administrativa enviada exclusivamente a la Superintendencia de Educación sin firma.'
      },
      correcta: 'B',
      explicacion: 'Cap. 2 (2.5, error 15): Debe registrarse un Plan de Seguridad Escolar escrito, firmado y con contactos 24/7 (línea *4141, psicóloga escolar, inspectoría, COSAM, urgencia, cuidador).'
    },

    // ==================== APARTADO 3 (10 PREGUNTAS) ====================
    {
      id: 'EDU-Q21',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '18-19',
      subtema: 'Condicionalidad en el plan suicida escolar',
      dificultad: 'media',
      escenario: 'Un estudiante de cuarto medio expresa: «si repruebo la PAES o no quedo en la universidad, ya tengo decidido qué hacer y dónde».',
      pregunta: '¿Cómo debe interpretarse la condicionalidad («si repruebo PAES») en la evaluación del plan suicida?',
      opciones: {
        A: 'Como una hipérbole académica inofensiva que solo requiere evaluación después de rendir la prueba.',
        B: 'Como ausencia de plan real, dado que la conducta está supeditada a un evento futuro incierto.',
        C: 'Como parte constitutiva del plan suicida que exige intervención inmediata y restricción de medios.',
        D: 'Como ideación pasiva leve de tipo uno que no amerita informar a cuidadores ni activar apoyo.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.2): «El plan suicida no se descarta porque el estudiante ‘solo’ tenga un plan condicional: la condicionalidad es parte del plan y exige intervención inmediata.»'
    },
    {
      id: 'EDU-Q22',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '19',
      subtema: 'Diferencia clínica y pronóstica entre intento previo y NSSI',
      dificultad: 'alta',
      escenario: 'En una reunión de equipo psicosocial se discute cómo ponderar el antecedente de un intento de suicidio previo frente a cortes superficiales sin intención de morir (NSSI).',
      pregunta: '¿Qué distinción conceptual establece el manual entre ambos fenómenos en contexto escolar?',
      opciones: {
        A: 'Ambos son idénticos en intención letal y deben registrarse indistintamente como llamados de atención.',
        B: 'Las NSSI son más letales que el intento previo y el intento previo no modifica el riesgo actual.',
        C: 'Ninguno de los dos predice conductas futuras una vez que el estudiante retoma la asistencia regular.',
        D: 'El intento previo es el predictor individual más fuerte de muerte; la NSSI no es intento pero lo predice.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.3, 3.4 y 3.12): El intento previo es el predictor individual más fuerte de muerte posterior; la NSSI (daño sin intención de morir) no equivale a intento, pero predice intento posterior y obliga a explorar ideación y plan.'
    },
    {
      id: 'EDU-Q23',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '19-20',
      subtema: 'Naturaleza del Plan de Seguridad Escolar (Stanley & Brown) y evidencia SPI+',
      dificultad: 'alta',
      escenario: 'Un establecimiento propone hacer firmar al estudiante un «contrato de no suicidio» bajo amenaza de expulsión si incumple.',
      pregunta: '¿En qué se diferencia el Plan de Seguridad Escolar (SPI) de un contrato de no suicidio y cuál es su eficacia?',
      opciones: {
        A: 'Es una herramienta operativa con estrategias y contactos que reduce cuarenta y cinco por ciento conductas.',
        B: 'Es un compromiso punitivo de obediencia que sustituye la derivación a salud mental especializada.',
        C: 'Es un cuestionario diagnóstico estandarizado que solo completa el médico psiquiatra en urgencias.',
        D: 'Es una medida disciplinaria preventiva que reduce en cinco por ciento el ausentismo escolar mensual.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.7; Stanley et al., 2018): El Plan de Seguridad Escolar no es un contrato de no suicidio, sino un documento operativo escrito en palabras del estudiante; el SPI+ con seguimiento telefónico reduce 45 % las conductas suicidas a 6 meses (OR 0,56) y duplica asistencia a tratamiento (OR 2,06).'
    },
    {
      id: 'EDU-Q24',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '20',
      subtema: 'Ventana post-intento o post-egreso escolar: medidas requeridas',
      dificultad: 'media',
      escenario: 'Un estudiante retorna al liceo tras una hospitalización breve por intento de suicidio, con evaluaciones pendientes y sin cita de control en COSAM hasta dentro de diez días.',
      pregunta: '¿Qué medidas exige el manejo de la ventana post-intento o post-egreso escolar?',
      opciones: {
        A: 'Reintegro inmediato a jornada completa y rendición de todas las pruebas atrasadas en cuarenta y ocho horas.',
        B: 'Reingreso gradual, adaptaciones de carga, contacto 24/7, Plan de Seguridad firmado y retiro de medios.',
        C: 'Aislamiento del estudiante en biblioteca durante los recreos sin informar a UTP ni a inspectoría.',
        D: 'Esperar diez días sin contacto escolar hasta que el COSAM envíe su primer informe de evolución.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.8): La ventana post-intento o post-egreso (gap > 72 h, estresores activos) es crítica y requiere plan de reingreso gradual, adaptaciones curriculares/carga, contacto 24/7 (psicóloga, inspectoría, UTP), Plan de Seguridad firmado y retiro de medios.'
    },
    {
      id: 'EDU-Q25',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '20',
      subtema: 'Reevaluación continua en contexto educacional',
      dificultad: 'media',
      escenario: 'Un docente pregunta si la reevaluación mensual del riesgo de un estudiante consiste en volver a pasarle exactamente el mismo cuestionario PHQ-9.',
      pregunta: '¿Cómo define el marco conceptual la reevaluación continua en contexto educacional?',
      opciones: {
        A: 'Aplicar mensualmente la misma escala autoadministrada sin conversar con el estudiante ni sus docentes.',
        B: 'Mantener invariable la clasificación inicial durante todo el semestre escolar para evitar cambios administrativos.',
        C: 'Volver a indagar qué cambió en ideación, medios, adherencia, red de apoyo y clima de aula.',
        D: 'Solicitar únicamente el promedio de notas parciales como indicador suficiente de estabilidad emocional.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (3.9): «La reevaluación no es repetir la escala: es volver a preguntar qué cambió desde la última vez en ideación, medios, red y clima escolar» (en cada consejo de curso, reunión UTP o consejo escolar).'
    },
    {
      id: 'EDU-Q26',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '20',
      subtema: 'Brecha de tratamiento en Chile y barreras escolares',
      dificultad: 'media',
      escenario: 'El equipo psicosocial constata que varios estudiantes derivados a atención externa no concretan sus horas médicas por incompatibilidad horaria y temor a sanciones.',
      pregunta: '¿Qué porcentaje de personas con trastorno mental recibe atención en Chile y qué obligación genera este dato?',
      opciones: {
        A: 'Setenta y cinco por ciento recibe atención, por lo que basta con entregar una interconsulta impresa.',
        B: 'Sesenta y uno coma cinco por ciento recibe atención, limitando la intervención escolar al ámbito académico.',
        C: 'Diecinueve coma tres por ciento recibe atención, lo que exime a la escuela de coordinar seguimiento.',
        D: 'Treinta y ocho coma cinco por ciento recibe atención, obligando a asegurar derivación efectiva y acompañada.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (3.10; Vicente et al., 2016): Solo el 38,5 % de las personas con diagnóstico de trastorno mental recibe atención en salud mental en Chile; ello obliga a asegurar derivación efectiva (gestión de horarios, permisos y acompañamiento) y no solo una indicación.'
    },
    {
      id: 'EDU-Q27',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '20-21',
      subtema: 'Duelo complicado por suicidio familiar y postvención escolar',
      dificultad: 'alta',
      escenario: 'Un estudiante de enseñanza básica perdió a su hermano mayor por suicidio hace seis meses; el colegio optó por no hablar del tema para «protegerlo».',
      pregunta: '¿Qué riesgos específicos advierte el manual cuando la escuela omite abordar un duelo por suicidio?',
      opciones: {
        A: 'El duelo traumático no atendido y el contagio elevan el riesgo y deben ser nombrados y abordados.',
        B: 'El silencio institucional acelera la resolución espontánea del duelo sin riesgo de identificación en pares.',
        C: 'El duelo por suicidio en hermanos menores carece de impacto emocional hasta la adultez temprana.',
        D: 'La postvención escolar solo corresponde cuando el fallecimiento ocurre dentro de la sala de clases.'
      },
      correcta: 'A',
      explicacion: 'Cap. 3 (3.13): «En un estudiante que ha perdido a un familiar por suicidio, el duelo no atendido y el contagio son riesgos que la escuela debe nombrar y abordar» mediante evaluación focalizada y postvención escolar.'
    },
    {
      id: 'EDU-Q28',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '20-21',
      subtema: 'Cambio de paradigma de la Escuela Total Multinivel',
      dificultad: 'media',
      escenario: 'Un director sostiene que la función del establecimiento frente a la salud mental se limita a detectar alumnos con problemas y derivarlos al consultorio.',
      pregunta: '¿Cómo cuestiona el enfoque de Escuela Total Multinivel esta visión reduccionista del rol escolar?',
      opciones: {
        A: 'Plantea que la escuela debe reemplazar completamente a los hospitales psiquiátricos y COSAM.',
        B: 'Desplaza la mirada hacia la responsabilidad colectiva de promover, detectar y acompañar en tres niveles.',
        C: 'Propone eliminar la derivación a salud para resolver todas las crisis exclusivamente en inspectoría.',
        D: 'Limita la acción escolar únicamente a estudiantes que ya cuentan con diagnóstico médico previo.'
      },
      correcta: 'B',
      explicacion: 'Cap. 3 (3.14; MINEDUC, 2025): «La escuela no puede ser solo un lugar de derivación: debe ser un entorno que promueva, detecte y acompañe», desplazando la mirada desde lo individual hacia la responsabilidad colectiva.'
    },
    {
      id: 'EDU-Q29',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '21-22',
      subtema: 'Articulación diagnóstica entre Área Educacional y Área Clínica',
      dificultad: 'alta',
      escenario: 'Un adolescente en tratamiento en COSAM por depresión grave con ideación suicida reingresa a clases y requiere coordinación estrecha entre su equipo tratante y el liceo.',
      pregunta: '¿Qué aporta lo educacional y qué necesita del ámbito clínico en esta articulación intersectorial?',
      opciones: {
        A: 'Lo educacional emite recetas farmacológicas y lo clínico redacta el reglamento interno de convivencia.',
        B: 'Lo educacional realiza psicoterapia intensiva y lo clínico califica las asignaturas del semestre.',
        C: 'Lo educacional aporta detección, protocolo 24h y adaptación de carga; necesita informe y continuidad clínica.',
        D: 'Lo educacional otorga licencias médicas parentales y lo clínico financia el presupuesto del SLEP.'
      },
      correcta: 'C',
      explicacion: 'Cap. 3 (Cierre — Articulación intersectorial): Lo educacional aporta detección temprana en aula, protocolo 24h, formación docente, postvención escolar y adaptación de carga académica; del área clínica necesita informe clínico con consentimiento, nivel de riesgo, indicaciones y continuidad post-alta.'
    },
    {
      id: 'EDU-Q30',
      apartado: '3',
      apartadoTitulo: '3. Marco conceptual y manejo educacional del riesgo suicida',
      pagina: '21-22',
      subtema: 'Articulación diagnóstica entre Área Educacional y Área Laboral',
      dificultad: 'alta',
      escenario: 'Una profesora jefa presenta agotamiento severo (burnout) e ideación suicida detectada en vigilancia de salud, requiriendo licencia médica y posterior retorno al aula.',
      pregunta: '¿Cómo se articulan el ámbito educacional (como organización) y el ámbito laboral/salud ocupacional?',
      opciones: {
        A: 'Lo educacional diagnostica patologías médicas y lo laboral aplica la escala de Okasha a los alumnos.',
        B: 'Lo educacional suspende el contrato docente y lo laboral reorganiza los horarios de consejo de curso.',
        C: 'Ambos ámbitos operan por separado sin compartir restricciones de puesto ni planes de retorno gradual.',
        D: 'Lo educacional adapta carga, horarios y prevención psicosocial; necesita aptitud, licencia y retorno gradual.'
      },
      correcta: 'D',
      explicacion: 'Cap. 3 (Cierre — Articulación intersectorial): Ante un docente con riesgo o burnout, el establecimiento aporta detección temprana organizacional, adaptaciones del puesto (carga, horarios, tareas), autocuidado y prevención psicosocial; necesita de salud laboral/ocupacional diagnóstico, tratamiento, informe de aptitud con restricciones/adaptaciones, licencia médica y coordinación del retorno gradual.'
    }
  ],

  verificacion: [
    { pagina: '2', tarjetas: ['EDU-T01'] },
    { pagina: '2-3', tarjetas: ['EDU-T02'] },
    { pagina: '3', tarjetas: ['EDU-T03'] },
    { pagina: '3-4', tarjetas: ['EDU-T04'] },
    { pagina: '4-5', tarjetas: ['EDU-T05'] },
    { pagina: '5-6', tarjetas: ['EDU-T06'] },
    { pagina: '6-7', tarjetas: ['EDU-T07'] },
    { pagina: '7-8', tarjetas: ['EDU-T08'] },
    { pagina: '8-9', tarjetas: ['EDU-T09'] },
    { pagina: '9', tarjetas: ['EDU-T10'] },
    { pagina: '9-11', tarjetas: ['EDU-T11'] },
    { pagina: '11-12', tarjetas: ['EDU-T12'] },
    { pagina: '12-13', tarjetas: ['EDU-T13'] },
    { pagina: '13-14', tarjetas: ['EDU-T14'] },
    { pagina: '14-15', tarjetas: ['EDU-T15'] },
    { pagina: '15-16', tarjetas: ['EDU-T16'] },
    { pagina: '16-17', tarjetas: ['EDU-T17'] },
    { pagina: '17-18', tarjetas: ['EDU-T18'] },
    { pagina: '18', tarjetas: ['EDU-T19'] },
    { pagina: '18-19', tarjetas: ['EDU-T20'] },
    { pagina: '19-20', tarjetas: ['EDU-T21'] },
    { pagina: '20', tarjetas: ['EDU-T22'] },
    { pagina: '20-21', tarjetas: ['EDU-T23'] },
    { pagina: '21-22', tarjetas: ['EDU-T24'] }
  ]
};
